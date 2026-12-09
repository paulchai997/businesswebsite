#!/usr/bin/env bash
# Builds the ZIPs you upload to the shop:
#   dist/biashara-business-v<version>.zip   Business edition (IT / services demo)
#   dist/biashara-salon-v<version>.zip      Salon & beauty edition
#   dist/biashara-bundle-v<version>.zip     Both editions together
# Usage: scripts/package.sh [version]   (default 2.1.0)
set -euo pipefail
cd "$(dirname "$0")/.."

VERSION="${1:-2.1.0}"
DOCS=(docs README.md LICENSE.txt CHANGELOG.md)
mkdir -p dist

zipit() {  # zipit <folder-name>
  (cd dist && rm -f "$1.zip" && zip -rq "$1.zip" "$1" && rm -rf "$1")
  echo "Created dist/$1.zip ($(du -h "dist/$1.zip" | cut -f1))"
}

# --- Business edition ---------------------------------------------------
N="biashara-business-v${VERSION}"; O="dist/$N"; rm -rf "$O"
mkdir -p "$O/assets/css" "$O/assets/img"
cp index.html 404.html "$O/"
cp assets/css/style.css "$O/assets/css/"
cp -r assets/js "$O/assets/"
cp assets/img/*.svg "$O/assets/img/"
cp -r "${DOCS[@]}" "$O/"
zipit "$N"

# --- Salon edition (salon page becomes the site's home page) ------------
N="biashara-salon-v${VERSION}"; O="dist/$N"; rm -rf "$O"
mkdir -p "$O/assets/css" "$O/assets/img"
sed 's#\.\./assets/#assets/#g' salon/index.html > "$O/index.html"
cp salon/404.html "$O/404.html"
cp assets/css/style.css assets/css/theme-salon.css "$O/assets/css/"
cp -r assets/js "$O/assets/"
cp -r assets/img/salon "$O/assets/img/"
cp -r "${DOCS[@]}" "$O/"
zipit "$N"

# --- Bundle: both editions, same layout as this repository ---------------
N="biashara-bundle-v${VERSION}"; O="dist/$N"; rm -rf "$O"
mkdir -p "$O"
cp -r index.html 404.html assets salon "${DOCS[@]}" "$O/"
zipit "$N"
