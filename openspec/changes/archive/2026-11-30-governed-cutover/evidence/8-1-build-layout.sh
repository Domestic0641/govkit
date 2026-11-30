#!/bin/sh
# Task 8.1: builds the D14 layout under $L from the change branch tip of the repository at $R, then records the swap. Nothing leaves $L.
# usage: 8-1-build-layout.sh <real repository> <layout folder>
set -eu
R=$1; L=$2; rm -rf "$L"; mkdir -p "$L"; cd "$L"
git clone -q --bare --no-local "$R" origin.git
git -C origin.git for-each-ref --format='%(refname)' refs/heads | grep -v -E '^refs/heads/(main|change/governed-cutover)$' | xargs -n1 git -C origin.git update-ref -d
git -C origin.git tag -l | xargs -r git -C origin.git tag -d >/dev/null
git -C origin.git fetch -q "$R" 'refs/tags/*:refs/tags/*'          # the kept bundle test reads the v1.* tags
git -C origin.git symbolic-ref HEAD refs/heads/main
git clone -q origin.git primary
git -C primary config user.name rehearsal; git -C primary config user.email r@example.invalid
git -C primary worktree add -q -b change/governed-cutover ../wt origin/change/governed-cutover
cd wt
node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change governed-cutover --target-ref origin/main --json > ../practice.json || true
openspec archive governed-cutover --yes > ../archive.out 2>&1
git add -A && git commit -qm "complete: archive governed-cutover (rehearsal)"
PRE=$(git rev-parse HEAD)
S=openspec/changes/archive/2026-11-30-governed-cutover/swap
node scripts/cutover-swap.mjs --staged $S/files --lists $S --write-expect ../expect.json > ../swap.json
git reset -q --hard "$PRE"
cp ../expect.json $S/expect.json && git add $S/expect.json && git commit -qm "record swap/expect.json (rehearsal)"
echo "pre-swap=$PRE recorded-tip=$(git rev-parse HEAD)"
