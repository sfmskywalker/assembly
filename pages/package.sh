#!/bin/sh
set -eu

destination=${1:?Pass an output directory}
mkdir -p "$destination/outputs" "$destination/assets"

cp pages/index.html pages/style.css "$destination/"
cp outputs/autonomous-organizations.html outputs/platform-walkthrough.html "$destination/outputs/"
cp work/brochure/coast.webp work/product/paper-skies.webp "$destination/assets/"
cp work/brochure/dm-sans-latin-wght-normal.woff2 \
  work/brochure/newsreader-latin-standard-normal.woff2 \
  work/brochure/dm-license.txt work/brochure/news-license.txt "$destination/assets/"
