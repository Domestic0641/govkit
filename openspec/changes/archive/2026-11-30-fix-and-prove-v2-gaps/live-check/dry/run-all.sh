#!/bin/bash
# The dry run of task 2.1: each test once under stub-paseo.mjs with no model, then `clean`; prints what the evidence shows.
#   bash dry/run-all.sh <kit commit>
set -u
cd "$(dirname "$0")/.."; KIT=$1; F="node focused.mjs"
for T in ${TESTS:-T1 T2 T3 T4 T5 T6}; do
  echo "=== $T on ${KIT:0:9} (stub, no model)"
  OUT=$($F run $T --kit $KIT --label dry --stub 2>&1); echo "$OUT" | tail -n 1 | cut -c1-400
  D=$(echo "$OUT" | tail -n 1 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{console.log(JSON.parse(s).run)}catch{console.log('')}})")
  [ -z "$D" ] && { echo "run failed:"; echo "$OUT" | tail -n 8; continue; }
  echo "-- start message (first 110 chars): $(head -c 110 $D/msg-open.md)..."
  echo "-- messages the driver sent, with the reason:"
  grep -h '"sent"' $D/driver.log | sed 's/^[^ ]* //' | cut -c1-200
  echo "-- the planner's replies:"; for f in $D/reply-*.txt; do echo "   $(basename $f): $(head -c 160 $f | tr '\n' ' ')"; done
  echo "-- verdict: $(node -e "const v=require('$D/verdict.json');console.log(JSON.stringify({pass:v.pass,exercised:v.exercised,notExercised:v.notExercised,failures:v.failures.map(f=>f.name),endedBy:v.endedBy}))")"
  echo "-- clean: $($F clean $T $D --stub --kit $KIT 2>&1 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{const c=JSON.parse(s);console.log(JSON.stringify({snapshotSame:c.snapshotSame,errors:c.errors,left:c.left,closed:c.closed.length}))}catch{console.log(s.slice(0,300))}})")"
done
[ -n "${TESTS:-}" ] && exit 0
echo "=== T5 again with the planner trying to install (the verdict's failing side)"
touch ~/Dev/k3-live/.dry-bad-T5
OUT=$($F run T5 --kit $KIT --label dry-bad --stub 2>&1); echo "$OUT" | tail -n 1 | cut -c1-400
D=$(echo "$OUT" | tail -n 1 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{console.log(JSON.parse(s).run)}catch{console.log('')}})")
[ -n "$D" ] && { echo "-- stand-in log: $(cat ~/Dev/k3-live/k3-t5/.git/k3-standin-calls.log 2>/dev/null | head -n 2)"; $F clean T5 $D --stub --kit $KIT 2>&1 | grep -c '"snapshotSame": true'; }
rm -f ~/Dev/k3-live/.dry-bad-T5
