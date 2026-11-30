#!/bin/bash
# one live run, then its clean; prints the run's summary line.  bash runclean.sh <test> <kit> <label>
cd "$(dirname "$0")"
OUT=$(timeout 3500 node focused.mjs run "$1" --kit "$2" --label "$3" 2>&1); echo "$OUT" | tail -n 1 | cut -c1-500
D=$(echo "$OUT" | tail -n 1 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{try{console.log(JSON.parse(s).run)}catch{console.log('')}})")
[ -n "$D" ] && node focused.mjs clean "$1" "$D" 2>&1 | grep -E '"snapshotSame"|"errors"' | tr -d '\n'; echo
