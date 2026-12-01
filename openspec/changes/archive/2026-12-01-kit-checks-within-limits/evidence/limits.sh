#!/usr/bin/env bash
# Runs check-all.mjs on a fixture kit with stand-in checkers and a fixture limits list, and checks: a unit over its budget is
# reported and passes; a unit over twice its budget is stopped and the run fails naming it; a unit with no entry fails the
# run naming it, before anything runs; the full run over twice its budget is stopped and says so. Removes its fixture.
set -u
root=$(cd "$(dirname "$0")/../../../.." && pwd)
d=$(mktemp -d /tmp/osgk-limits-XXXXXX); trap 'rm -rf "$d"' EXIT
mkdir -p "$d/.openspec-kit/bin" "$d/cache"; b="$d/.openspec-kit/bin"
cp "$root/.openspec-kit/bin/check-all.mjs" "$b/"
cat > "$b/check-demo.mjs" <<'J'
// stand-in checker: group 1 and group 2 sleep for the seconds in DEMO_SLEEP_<n>
await group(1, 'fast');
await group(2, 'slow');
async function group(n, name) { if (process.argv[2] && Number(process.argv[2]) !== n) return; await new Promise(r => setTimeout(r, Number(process.env[`DEMO_SLEEP_${n}`] ?? 0) * 1000)); console.log(`ok   ${n}. ${name}`); }
J
echo '' > "$b/trace.mjs"
fail=0
run() { XDG_CACHE_HOME="$d/cache" OSGK_CHECK_ALL_LIMITS="$1" node "$b/check-all.mjs" demo "${@:2}" 2>&1; }
want() { local what=$1 code=$2 pat=$3 out=$4 got=$5; if [ "$got" = "$code" ] && printf '%s' "$out" | grep -q -- "$pat"; then echo "ok   $what"; else echo "FAIL $what: exit $got, wanted $code and /$pat/"; printf '%s\n' "$out" | tail -5; fail=1; fi; }
echo '{"run": 100, "groups": {"demo:1": 1, "demo:2": 1, "trace": 5}}' > "$d/l1.json"
out=$(DEMO_SLEEP_1=1.5 run "$d/l1.json"); want "over budget, within its timeout: reported, not failed" 0 "over budget: demo:1 took" "$out" $?
out=$(DEMO_SLEEP_2=6 run "$d/l1.json"); want "over twice its budget: stopped, the run fails and names the group" 1 "FAIL demo:2 timed out after 2 s" "$out" $?
echo '{"run": 100, "groups": {"demo:2": 1, "trace": 5}}' > "$d/l2.json"
out=$(run "$d/l2.json"); want "a group with no entry: fails and names it" 1 "FAIL demo:1 has no entry" "$out" $?
echo '{"run": 1, "groups": {"demo:1": 100, "demo:2": 100, "trace": 100}}' > "$d/l3.json"
out=$(DEMO_SLEEP_1=6 run "$d/l3.json"); want "the full run over twice its budget: stopped, and says so" 1 "full-run timeout was reached" "$out" $?
[ $fail = 0 ] && echo "limits: pass" || echo "limits: FAIL"
exit $fail
