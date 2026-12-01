#!/usr/bin/env bash
# Proof for task 1.2: no check group reaches a `paseo` found on PATH. A trap `paseo` is put first on PATH; it appends one line
# (the checker and group that ran it, then its arguments) to a log and exits 1. The script runs the four checkers task 1.2 changed
# and prints the log's line count, which must be 0, and the log's lines when it is not. Usage: no-live-paseo.sh [<check-all arguments>]
set -u
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../../../.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
mkdir "$work/bin"
cat > "$work/bin/paseo" <<'T'
#!/usr/bin/env bash
unit=-
p=$PPID
while [ "$p" -gt 1 ] 2>/dev/null; do
  cmd="$(tr '\0' ' ' < /proc/$p/cmdline 2>/dev/null)"
  if [[ "$cmd" =~ check-([a-z]+)\.mjs[[:space:]]*(--only=|--section=)?([0-9]*) ]]; then unit="${BASH_REMATCH[1]}:${BASH_REMATCH[3]}"; break; fi
  p="$(awk '{print $4}' /proc/$p/stat 2>/dev/null)"; [ -n "$p" ] || break
done
printf '%s\t%s\n' "$unit" "$*" >> "$PASEO_TRAP_LOG"
exit 1
T
chmod +x "$work/bin/paseo"
export PASEO_TRAP_LOG="$work/calls.log"
: > "$PASEO_TRAP_LOG"
args=("$@"); [ "${#args[@]}" -gt 0 ] || args=(complete interface execute actions)
cd "$repo"
PATH="$work/bin:$PATH" node .openspec-kit/bin/check-all.mjs "${args[@]}"
status=$?
count="$(wc -l < "$PASEO_TRAP_LOG")"
echo "paseo-trap lines: $count"
[ "$count" = 0 ] || cut -f1,2 "$PASEO_TRAP_LOG" | sort | uniq -c | sort -rn | head -40
echo "check-all exit: $status"
[ "$status" = 0 ] && [ "$count" = 0 ]
