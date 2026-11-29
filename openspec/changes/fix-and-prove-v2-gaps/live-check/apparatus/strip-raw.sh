#!/bin/sh
# strip-raw.sh: lists and removes the raw run data that design D13 moves out of Git.
#
# Usage (run from the repository root; reads the index of the current repo, or the
# one named by GIT_INDEX_FILE):
#   strip-raw.sh list    print every moved path, one per line
#   strip-raw.sh units   print every archive unit: <path><TAB><kind>
#                        (kind: run-folder, data-folder or file)
#   strip-raw.sh strip   remove the moved paths from the index only
#                        (used by `git filter-branch --index-filter`)
#
# Rules (design D13):
#  - A run folder is a folder under live-check/results/ or live-check/superseded/
#    that holds run.json or verdict.json. Only the files named in KEEP stay in it.
#  - live-check/results/budget.json and live-check/results/README.md also stay.
#  - Everything else under live-check/results/ and live-check/superseded/ moves.
#  - Every transcripts/ and sessions/ folder elsewhere in the change moves, as do
#    evidence/rebuild/bundles/ and evidence/2.4-notes/T4-before-1-apparatus-early-end/.
set -eu
mode=${1:-}
C=openspec/changes/fix-and-prove-v2-gaps
KEEP="run.json verdict.json measure.json messages.jsonl owner-decisions.jsonl passoffs.json outputs.diff ceremony.json verify.json verdict.keyword.json"

paths() {
  git -c core.quotepath=off ls-files | awk '/^"/ { bad = 1 } END { exit bad }' ||
    { echo "strip-raw.sh: a path needs quoting; stopping" >&2; exit 1; }
  git -c core.quotepath=off ls-files
}

classify() { # $1 = list | units
  awk -v C="$C" -v KEEP="$KEEP" -v OUT="$1" '
    BEGIN { n = split(KEEP, k, " "); for (i = 1; i <= n; i++) keep[k[i]] = 1
            R = C "/"; LR = R "live-check/results/"; LS = R "live-check/superseded/" }
    { p[NR] = $0
      if ($0 ~ /\/(run|verdict)\.json$/ && (index($0, LR) == 1 || index($0, LS) == 1)) {
        d = $0; sub(/\/[^\/]*$/, "", d); rd[d] = 1 } }
    function emit(path, unit, kind) {
      if (OUT == "list") print path
      else if (!(unit in seen)) { seen[unit] = 1; print unit "\t" kind } }
    END {
      for (i = 1; i <= NR; i++) {
        f = p[i]
        if (index(f, R) != 1) continue
        if (index(f, R "evidence/rebuild/bundles/") == 1) { emit(f, R "evidence/rebuild/bundles", "data-folder"); continue }
        b = R "evidence/2.4-notes/T4-before-1-apparatus-early-end"
        if (index(f, b "/") == 1) { emit(f, b, "data-folder"); continue }
        if (index(f, LR) == 1 || index(f, LS) == 1) {
          d = f; found = ""
          while (sub(/\/[^\/]*$/, "", d) && length(d) > length(R)) { if (d in rd) { found = d; break } }
          if (found != "") {
            name = substr(f, length(found) + 2)
            if (!(name in keep) || index(name, "/") > 0) emit(f, found, "run-folder")
          } else if (f != LR "budget.json" && f != LR "README.md") emit(f, f, "file")
          continue }
        m = f; u = ""
        while (sub(/\/[^\/]*$/, "", m) && length(m) > length(R)) {
          last = m; sub(/^.*\//, "", last)
          if (last == "transcripts" || last == "sessions") u = m }
        if (u != "") emit(f, u, "data-folder")
      } }'
}

case "$mode" in
  list)  paths | classify list ;;
  units) paths | classify units ;;
  strip) paths | classify list | git update-index --force-remove --stdin ;;
  *) echo "usage: strip-raw.sh list|units|strip" >&2; exit 2 ;;
esac
