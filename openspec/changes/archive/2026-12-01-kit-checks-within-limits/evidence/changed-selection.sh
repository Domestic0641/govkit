#!/usr/bin/env bash
# One scratch clone of the kit's bin folder and map, one change per scenario, and what `check-all.mjs --changed --list` prints.
# Exits 0 only when every scenario prints the expected selection; removes its clone.
set -u
root=$(cd "$(dirname "$0")/../../../.." && pwd)
d=$(mktemp -d /tmp/osgk-changed-sel-XXXXXX); trap 'rm -rf "$d"' EXIT
mkdir -p "$d/.openspec-kit" && cp -a "$root/.openspec-kit/bin" "$d/.openspec-kit/bin" && echo '# docs' > "$d/README.md"
git -C "$d" init -q -b main && git -C "$d" add -A && git -C "$d" -c user.name=t -c user.email=t@t commit -qm base
git -C "$d" checkout -q -b work
fail=0
sel() { node "$d/.openspec-kit/bin/check-all.mjs" --changed --list 2>&1 | grep -v '^check-all: every checker is selected' | tr '\n' ' ' | sed 's/ $//'; }
expect() { local what=$1 want=$2 got; got=$(sel); if [ "$got" = "$want" ]; then echo "ok   $what: $got"; else echo "FAIL $what: wanted [$want] got [$got]"; fail=1; fi; }
reset() { git -C "$d" checkout -q -- . ; git -C "$d" clean -qfd; }
all=$(cd "$d/.openspec-kit/bin" && ls check-*.mjs | grep -v check-all.mjs | sed 's/check-\(.*\)\.mjs/\1/' | sort | tr '\n' ' ')
all="$all trace"; all=$(echo $all | tr ' ' '\n' | sort | tr '\n' ' ' | sed 's/ $//')
map() { python3 -I -c "import json,sys;print(' '.join(json.load(open('$d/.openspec-kit/bin/check-map.json'))['$1']))"; }
expect "no change" "check-all: no group is selected: no changed file under .openspec-kit/ is covered (base main)"
echo x > "$d/notes.txt"; expect "a file outside .openspec-kit/" "check-all: no group is selected: no changed file under .openspec-kit/ is covered (base main)"; reset
echo '// c' >> "$d/.openspec-kit/bin/git-changes.mjs"; expect "a mapped file (bin/git-changes.mjs)" "$(map bin/git-changes.mjs | tr ' ' '\n' | sort | tr '\n' ' ' | sed 's/ $//')"; reset
echo '// c' > "$d/.openspec-kit/bin/not-in-the-map.mjs"; expect "an unmapped file under bin/" "$all"; reset
echo '// c' >> "$d/.openspec-kit/bin/check-all.mjs"; expect "check-all.mjs" "$all"; reset
echo '// c' >> "$d/.openspec-kit/bin/check-lib/scratch.mjs"; expect "a file under check-lib/" "$all"; reset
echo ' ' >> "$d/.openspec-kit/bin/check-map.json"; expect "check-map.json itself" "$all"; reset
echo '{}' > "$d/.openspec-kit/bin/check-limits.json"; expect "check-limits.json" "$all"; reset
echo '// c' >> "$d/.openspec-kit/bin/check-session.mjs"; expect "a checker's own file" "session"; reset
[ $fail = 0 ] && echo "changed-selection: pass" || echo "changed-selection: FAIL"
exit $fail
