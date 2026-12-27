#!/bin/sh
# Regenerate the LIF snapshot from staged public files only.
set -eu
root=$(git rev-parse --show-toplevel)
cd "$root"
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT
git archive --mtime="$(git log -1 --format=%cI -- public)" "$(git write-tree)" public > "$temp/public.tar"
cd "$temp"
tar -xf public.tar
node "$root/scripts/searchIndex.js"
node "$root/scripts/preloadIcons.js"
node "$root/scripts/cacheShortcuts.js"
node "$root/scripts/fs2json.js" --exclude .index,private --out public/.index/fs.9p.json ./public
cp public/.index/*.json "$root/scripts/lif/index/"
