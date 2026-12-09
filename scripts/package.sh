#!/usr/bin/env bash
# Builds the ZIP you upload to the shop: dist/biashara-template-v<version>.zip
# Usage: scripts/package.sh [version]   (default 2.0.0)
set -euo pipefail
cd "$(dirname "$0")/.."

VERSION="${1:-2.0.0}"
NAME="biashara-template-v${VERSION}"
OUT="dist/${NAME}"

rm -rf "$OUT" "dist/${NAME}.zip"
mkdir -p "$OUT"
cp -r index.html 404.html assets docs README.md LICENSE.txt CHANGELOG.md "$OUT/"

(cd dist && zip -rq "${NAME}.zip" "$NAME")
rm -rf "$OUT"
echo "Created dist/${NAME}.zip ($(du -h "dist/${NAME}.zip" | cut -f1))"
