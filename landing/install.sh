#!/bin/sh
# Installs Tessera for macOS from the latest GitHub release.
#   curl -fsSL https://keshwani.io/projects/tessera/install.sh | sh
# Set TESSERA_VERSION (for example 0.1.0) to install a specific release and
# TESSERA_APPDIR to install somewhere other than /Applications.
set -eu

REPO="anilkeshwani/tessera"

fail() {
  printf 'install.sh: %s\n' "$1" >&2
  exit 1
}

[ "$(uname -s)" = "Darwin" ] || fail "this installer is for macOS; see https://github.com/$REPO/releases for other builds"

case "$(uname -m)" in
  arm64) ARCH="arm64" ;;
  x86_64) ARCH="x64" ;;
  *) fail "unsupported processor: $(uname -m)" ;;
esac

VERSION="${TESSERA_VERSION:-}"
if [ -z "$VERSION" ]; then
  # The latest-release URL redirects to .../releases/tag/v<version>.
  LATEST="$(curl -fsSLI -o /dev/null -w '%{url_effective}' "https://github.com/$REPO/releases/latest")"
  VERSION="${LATEST##*/v}"
fi
case "$VERSION" in
  [0-9]*.[0-9]*.[0-9]*) ;;
  *) fail "could not determine the latest version (got '$VERSION')" ;;
esac

APPDIR="${TESSERA_APPDIR:-/Applications}"
if [ ! -w "$APPDIR" ]; then
  [ -n "${TESSERA_APPDIR:-}" ] && fail "$APPDIR is not writable"
  APPDIR="$HOME/Applications"
  mkdir -p "$APPDIR"
fi

ZIP="Tessera-$VERSION-$ARCH.zip"
BASE="https://github.com/$REPO/releases/download/v$VERSION"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT INT TERM

printf 'Downloading Tessera %s for %s\n' "$VERSION" "$ARCH"
curl -fL --progress-bar -o "$WORK/$ZIP" "$BASE/$ZIP"
curl -fsSL -o "$WORK/SHA256SUMS.txt" "$BASE/SHA256SUMS.txt" || fail "this release publishes no checksums"

EXPECTED="$(awk -v f="$ZIP" '$2 == f { print $1 }' "$WORK/SHA256SUMS.txt")"
[ -n "$EXPECTED" ] || fail "no checksum listed for $ZIP"
ACTUAL="$(shasum -a 256 "$WORK/$ZIP" | awk '{ print $1 }')"
[ "$EXPECTED" = "$ACTUAL" ] || fail "checksum mismatch for $ZIP: expected $EXPECTED, got $ACTUAL"
printf 'Checksum verified\n'

ditto -x -k "$WORK/$ZIP" "$WORK/app"
[ -d "$WORK/app/Tessera.app" ] || fail "the archive does not contain Tessera.app"

# Tessera is not notarized. curl leaves no quarantine flag, and this clears one
# left by a proxy or security tool so the app opens without a Gatekeeper warning.
xattr -dr com.apple.quarantine "$WORK/app/Tessera.app" 2>/dev/null || true

if [ -e "$APPDIR/Tessera.app" ]; then
  printf 'Replacing %s (quit Tessera first if it is open)\n' "$APPDIR/Tessera.app"
  rm -rf "$APPDIR/Tessera.app"
fi
mv "$WORK/app/Tessera.app" "$APPDIR/Tessera.app"

printf 'Installed Tessera %s to %s\n' "$VERSION" "$APPDIR/Tessera.app"
printf 'Open it with: open -a Tessera\n'
