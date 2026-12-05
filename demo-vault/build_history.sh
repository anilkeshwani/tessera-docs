#!/usr/bin/env bash
# Recreates the Git history of the Northlight demo vault.
# Usage: demo-vault/build_history.sh TARGET_DIR
# TARGET_DIR must not exist or must be empty. The script copies the notes from
# demo-vault/northlight into it in steps, committing each step with an invented
# date, so the final tree equals demo-vault/northlight. The identity and config
# apply to these commits only; no global or repository-external config is touched.
set -euo pipefail

SRC="$(cd "$(dirname "$0")/northlight" && pwd)"
DEST="${1:?usage: build_history.sh TARGET_DIR}"
mkdir -p "$DEST"
if [ -n "$(ls -A "$DEST")" ]; then echo "$DEST is not empty" >&2; exit 1; fi
DEST="$(cd "$DEST" && pwd)"

export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME="Northlight Demo" GIT_AUTHOR_EMAIL="demo@example.com"
export GIT_COMMITTER_NAME="Northlight Demo" GIT_COMMITTER_EMAIL="demo@example.com"

cd "$DEST"
git init -q -b main

# put FILE...: copy whole files from the source vault.
put() { for f in "$@"; do mkdir -p "$(dirname "$f")"; cp "$SRC/$f" "$f"; done; }
# head_of N FILE: copy only the first N lines, as an early draft of the note.
head_of() { mkdir -p "$(dirname "$2")"; head -n "$1" "$SRC/$2" > "$2"; }
# commit "ISO date" "message"
commit() {
  git add -A
  GIT_AUTHOR_DATE="$1T10:30:00+00:00" GIT_COMMITTER_DATE="$1T10:30:00+00:00" git commit -q --no-gpg-sign -m "$2"
}

put .gitignore README.md; head_of 9 Northlight.md
commit 2026-09-12 "Start the Northlight home note"

put "Meetings/Supplier call Harbor.md" "Suppliers/Harbor coffee.md"
commit 2026-09-12 "Add the first supplier and call notes"

head_of 14 "Recipes/House blend.md"
commit 2026-09-14 "Draft the house blend recipe"

put "Recipes/Brew ratio.md" "Templates/Daily.md" "Templates/Tasting.md"
commit 2026-09-20 "Add brew ratio reference and templates"

put "Recipes/Cold brew.md" "Suppliers/Valle Verde.md"
sed -i.bak 's/^status: Reviewing$/status: Active/' "Suppliers/Valle Verde.md" && rm "Suppliers/Valle Verde.md.bak"
commit 2026-09-25 "Add cold brew and the Colombian supplier"

put "Recipes/Espresso dial-in.md" "Suppliers/Kettle and Co equipment.md"
commit 2026-10-01 "Add espresso dial-in and equipment supplier"

put "Recipes/V60 pour-over.md" "Recipes/Aeropress.md"
commit 2026-10-08 "Add filter brewing recipes"

put "Suppliers/Sunrise packaging.md" "Templates/Supplier.md"
commit 2026-10-14 "Add packaging supplier and supplier template"

put "Meetings/Packaging kickoff.md" "Suppliers/Lantern labels.md" Attachments/bag-label.png
commit 2026-10-20 "Record the packaging kickoff"

put "Recipes/House blend.md" Attachments/roast-curve.png "Recipes/Kenya AA roast.md" "Recipes/Ethiopia natural roast.md" "Recipes/Colombia washed roast.md"
commit 2026-10-22 "Finish house blend and add single origins"

put "Recipes/Morning pastry.md" "Recipes/Dark chocolate.md" "Suppliers/Highland cooperative.md" "Suppliers/Redwood freight.md" "Suppliers/Meadow dairy.md"
commit 2026-10-30 "Add pairings and remaining suppliers"

put "Recipes/Tasting plan.md" "Reading/Cupping protocol.md" "Reading/Sensory lexicon.md"
commit 2026-11-02 "Plan the next tasting round"

put "Meetings/Holiday planning.md" "Recipes/Holiday blend.md" "Recipes/Decaf blend.md"
commit 2026-11-04 "Plan the holiday season"

put "Reading/Roasting handbook.md" "Reading/Roastery reading list.md" "Reading/Roast calculations.md" "Reading/Water chemistry.md"
commit 2026-11-10 "Add the reading list"

put "Meetings/Tasting review.md"
commit 2026-11-14 "Record the tasting review"

put "Meetings/Tasting presentation.md"
commit 2026-11-21 "Add the tasting presentation outline"

put "Meetings/Weekly sync 2026-11-23.md" "Daily/2026-11-26.md" "Daily/2026-11-27.md"
commit 2026-11-23 "Add weekly sync and daily notes"

put "Supplier register.base" "Recipe library.base"
commit 2026-11-25 "Add supplier and recipe databases"

put "Meetings/Roastery review.md" "Suppliers/Valle Verde.md"
head_of 12 "Roast log.md"
commit 2026-11-28 "Record the review and start the roast log"

put "Daily/2026-11-30.md" "Daily/2026-12-01.md"
commit 2026-12-01 "Add daily notes for the new week"

put "Daily/2026-12-02.md" "Daily/2026-12-03.md" "Roast log.md"
commit 2026-12-03 "Log the holiday roast days"

put Northlight.md "Daily/2026-12-04.md"
commit 2026-12-04 "Finish the home note and add Friday"

# The result must match the source vault exactly.
diff -r -x .git "$SRC" "$DEST" > /dev/null || { echo "history result differs from demo-vault/northlight" >&2; exit 1; }
echo "Built $(git rev-list --count HEAD) commits in $DEST"
