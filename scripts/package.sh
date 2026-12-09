#!/usr/bin/env bash
# Builds the ZIPs you upload to the shop:
#   dist/biashara-business-v<version>.zip     Business edition (IT / services demo)
#   dist/biashara-salon-v<version>.zip        Salon & beauty edition
#   dist/biashara-restaurant-v<version>.zip   Restaurant & cafe edition
#   dist/biashara-clinic-v<version>.zip       Clinic & medical edition
#   dist/biashara-realestate-v<version>.zip   Real estate edition
#   dist/biashara-hotel-v<version>.zip        Hotel & lodge edition
#   dist/biashara-bundle-v<version>.zip       All editions together
# Usage: scripts/package.sh [version]   (default 2.5.0)
set -euo pipefail
cd "$(dirname "$0")/.."

VERSION="${1:-2.5.0}"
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

# --- Themed editions: <folder>/index.html becomes the site's home page ---
themed() {  # themed <edition>   e.g. salon, restaurant
  local E="$1" N="biashara-$1-v${VERSION}" O="dist/biashara-$1-v${VERSION}"
  rm -rf "$O"; mkdir -p "$O/assets/css" "$O/assets/img"
  sed 's#\.\./assets/#assets/#g' "$E/index.html" > "$O/index.html"
  cp "$E/404.html" "$O/404.html"
  cp assets/css/style.css "assets/css/theme-$E.css" "$O/assets/css/"
  cp -r assets/js "$O/assets/"
  cp -r "assets/img/$E" "$O/assets/img/"
  cp -r "${DOCS[@]}" "$O/"
  zipit "$N"
}
themed salon
themed restaurant
themed clinic
themed realestate
themed hotel

# --- Bundle: every edition, same layout as this repository ---------------
N="biashara-bundle-v${VERSION}"; O="dist/$N"; rm -rf "$O"
mkdir -p "$O"
cp -r index.html 404.html assets salon restaurant clinic realestate hotel "${DOCS[@]}" "$O/"
zipit "$N"
