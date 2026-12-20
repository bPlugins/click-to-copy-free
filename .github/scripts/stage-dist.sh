#!/usr/bin/env bash
# Copy only the files that ship to users (matches the release zip layout) into $1/click-to-copy.
# Used by CI for PHP lint, PHPCS and Plugin Check, so dev files (src, node_modules, zips) are not scanned.
set -euo pipefail

OUT="${1:?usage: stage-dist.sh <out-dir>}/click-to-copy"
SRC="$(cd "$(dirname "$0")/../.." && pwd)"

rm -rf "$OUT"
mkdir -p "$OUT"

for item in click-to-copy-block.php readme.txt assets build inc includes languages vendor; do
	if [ -e "$SRC/$item" ]; then
		cp -R "$SRC/$item" "$OUT/"
	else
		echo "::warning::stage-dist: $item not found"
	fi
done

echo "Staged dist at $OUT"
find "$OUT" -maxdepth 1 | sort
