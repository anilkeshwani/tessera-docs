"""Check serialized orders and reading links against the generated content index."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import re
import sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else "public").resolve()
index = json.loads((root / "static/contentIndex.json").read_text())


class Navigation(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = {}
        self.relation = None
        self.skip_label = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a" and attrs.get("rel") in {"prev", "next"}:
            self.relation = attrs["rel"]
            self.links[self.relation] = [attrs["href"], ""]
        if self.relation and tag == "span":
            self.skip_label = True

    def handle_endtag(self, tag):
        if tag == "a":
            self.relation = None
        if tag == "span":
            self.skip_label = False

    def handle_data(self, value):
        if self.relation and not self.skip_label:
            self.links[self.relation][1] += value


def natural_title(page):
    return [int(part) if part.isdigit() else part.casefold()
            for part in re.split(r"(\d+)", page["title"])]


def sort_key(page):
    return (page.get("order", 2**53 - 1), natural_title(page))


def sequence(folder):
    result = []
    landing = f"{folder}/index"
    if landing in index:
        result.append(landing)
    children = {}
    for slug, page in index.items():
        if not slug.startswith(f"{folder}/") or slug == landing:
            continue
        remainder = slug[len(folder) + 1:]
        segment = remainder.split("/")[0]
        child = f"{folder}/{segment}"
        if "/" in remainder:
            children[child] = index.get(f"{child}/index", {"title": segment})
        else:
            children[child] = page
    for child, _ in sorted(children.items(), key=lambda item: sort_key(item[1])):
        result.extend([child] if child in index else sequence(child))
    return result


for slug, page in index.items():
    source = Path("content") / page["filePath"]
    match = re.search(r"^order:\s*(-?\d+)\s*$", source.read_text(), re.MULTILINE)
    expected = int(match[1]) if match else None
    assert page.get("order") == expected, f"{slug}: serialized order differs from source"

sections = ["getting-started", "editing", "navigating", "databases", "git-and-sync", "appearance", "reference"]
sections += ["tour", "download", "changelog", "how-its-built"]
groups = {"site": [slug for section in sections for slug in (sequence(section) if f"{section}/index" in index else [section])]}
assert not any(slug.startswith(("0.1/", "next/")) for slug in index), "Retired version in index"
checked = 0
for manual, pages in groups.items():
    for position, slug in enumerate(pages):
        file = root / f"{slug}.html"
        parser = Navigation()
        parser.feed(file.read_text())
        expected_relations = set()
        for relation, offset in [("prev", -1), ("next", 1)]:
            neighbor = position + offset
            if not 0 <= neighbor < len(pages):
                continue
            expected_relations.add(relation)
            target, label = parser.links[relation]
            resolved = (file.parent / unquote(urlsplit(target).path)).resolve()
            expected_slug = pages[neighbor]
            expected_file = root / f"{expected_slug}.html"
            if expected_slug.endswith("/index"):
                resolved = resolved / "index.html"
            else:
                resolved = resolved.with_suffix(".html")
            assert resolved == expected_file, f"{slug}: wrong {relation} target {target}"
            assert label == index[expected_slug]["title"], f"{slug}: wrong {relation} title"
        assert set(parser.links) == expected_relations, f"{slug}: unexpected navigation links"
        checked += 1
    print(f"{manual}: checked {len(pages)} pages in reading order")
print(f"Verified {len(index)} serialized orders and {checked} pages of reading links.")
