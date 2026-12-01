#!/bin/sh
# Usage: count-processes.sh <command> [args...]
# Runs the command once with git and paseo wrapped by logging shims, then prints its elapsed time and how many git,
# git cat-file and paseo processes it started. Read-only: the shims only log and pass through.
set -eu
real_git=$(command -v git); real_paseo=$(command -v paseo || echo /bin/false)
dir=$(mktemp -d); log="$dir/log"; : > "$log"
printf '#!/bin/sh\necho "git $*" >> "%s"\nexec "%s" "$@"\n' "$log" "$real_git" > "$dir/git"
printf '#!/bin/sh\necho "paseo $*" >> "%s"\nexec "%s" "$@"\n' "$log" "$real_paseo" > "$dir/paseo"
chmod +x "$dir/git" "$dir/paseo"
start=$(date +%s.%N)
PATH="$dir:$PATH" "$@" > "$dir/out" 2>&1 || echo "exit status $?"
end=$(date +%s.%N)
echo "elapsed: $(echo "$end - $start" | bc) s"
echo "git: $(grep -c '^git ' "$log" || true) (cat-file: $(grep -c '^git .*cat-file' "$log" || true))"
echo "paseo: $(grep -c '^paseo ' "$log" || true)"
rm -rf "$dir"
