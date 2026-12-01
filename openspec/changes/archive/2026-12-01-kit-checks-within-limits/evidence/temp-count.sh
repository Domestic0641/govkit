#!/usr/bin/env bash
# Counts the entries of the system temporary folder named by the checkers (osgk-*) before and after one run of the given
# checker groups, and prints both; exits 1 when they differ. Usage: temp-count.sh <check-all arguments...>
set -u
root=$(cd "$(dirname "$0")/../../../.." && pwd)
count() { find "${TMPDIR:-/tmp}" -maxdepth 1 -name 'osgk-*' | wc -l; }
before=$(count)
node "$root/.openspec-kit/bin/check-all.mjs" "$@" > /dev/null 2>&1; rc=$?
after=$(count)
echo "run exit: $rc"; echo "osgk-* entries before: $before"; echo "osgk-* entries after: $after"
[ "$rc" = 0 ] && [ "$before" = "$after" ] && { echo "temp-count: same"; exit 0; }
echo "temp-count: DIFFERENT or run failed"; exit 1
