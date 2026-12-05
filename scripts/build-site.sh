#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist
cp -R landing/. dist/
npx quartz build -o dist/docs

# The product page keeps stable links into the released manual.
for section in editing navigating databases git-and-sync appearance reference; do
  if [ ! -f "dist/docs/$section/index.html" ] && [ -f "dist/docs/0.1/$section/index.html" ]; then
    mkdir -p "dist/docs/$section"
    cat > "dist/docs/$section/index.html" <<HTML
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Tessera documentation</title><meta http-equiv="refresh" content="0; url=../0.1/$section/"></head><body><a href="../0.1/$section/">Open the Tessera 0.1.0 manual</a></body></html>
HTML
  fi
done
if [ ! -f dist/docs/getting-started/install-macos.html ] && [ -f dist/docs/0.1/getting-started/install-macos.html ]; then
  mkdir -p dist/docs/getting-started
  cat > dist/docs/getting-started/install-macos.html <<'HTML'
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Install Tessera on macOS</title><meta http-equiv="refresh" content="0; url=../0.1/getting-started/install-macos"></head><body><a href="../0.1/getting-started/install-macos">Open the macOS installation guide</a></body></html>
HTML
fi
