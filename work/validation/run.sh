#!/bin/sh
set -eu
for file in work/validation/validate.cjs work/validation/open.cjs work/validation/tabs.cjs work/checks/check.cjs work/validation/browser.cjs; do
 logfile="work/validation/$(basename "$file").log"
 if node "$file" > "$logfile" 2>&1; then echo "$file passed"; tail -1 "$logfile" |cut -c1-210; else head -c 700 "$logfile"; exit 1; fi
done
