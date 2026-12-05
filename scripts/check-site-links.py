"""Check generated HTML links and resource paths against the output folder."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else "public").resolve()
errors = []
external_hosts = set()

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()
        self.resources = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if attrs.get("href"):
            self.links.append(attrs["href"])
        if tag in {"script", "img", "iframe", "source", "audio", "video"}:
            for attribute in ("src", "data-src", "poster"):
                if attrs.get(attribute):
                    self.resources.append(attrs[attribute])
        if tag == "link" and attrs.get("rel") in {"stylesheet", "preconnect", "preload", "icon"}:
            self.resources.append(attrs.get("href", ""))

pages = {}
for file in root.rglob("*.html"):
    parser = Page()
    parser.feed(file.read_text())
    pages[file] = parser

for file, page in pages.items():
    for href in set(page.links + page.resources):
        parsed = urlsplit(href)
        if parsed.scheme or parsed.netloc:
            if parsed.hostname:
                external_hosts.add(parsed.hostname)
            continue
        if any(segment in {"0.1", "next"} for segment in parsed.path.split("/")):
            errors.append(f"{file.relative_to(root)}: retired version path {href}")
        if not parsed.path:
            target = file
        else:
            if parsed.path.startswith("/"):
                errors.append(f"{file.relative_to(root)}: root-absolute path {href}")
                continue
            target = (file.parent / unquote(parsed.path)).resolve()
            if target.is_dir():
                target /= "index.html"
            elif not target.exists() and not target.suffix:
                if target.with_suffix(".html").exists():
                    target = target.with_suffix(".html")
                else:
                    target /= "index.html"
        if not target.exists():
            errors.append(f"{file.relative_to(root)}: missing {href}")
        elif not target.is_relative_to(root):
            errors.append(f"{file.relative_to(root)}: target outside output folder {href}")
        elif parsed.fragment and target in pages and unquote(parsed.fragment) not in pages[target].ids:
            errors.append(f"{file.relative_to(root)}: missing anchor {href}")
    for resource in page.resources:
        if urlsplit(resource).netloc:
            errors.append(f"{file.relative_to(root)}: external resource {resource}")

print(f"Checked {len(pages)} HTML pages.")
print("External link hosts: " + ", ".join(sorted(external_hosts)))
for error in sorted(errors):
    print(error)
print(f"{len(errors)} broken links or external resources.")
sys.exit(bool(errors))
