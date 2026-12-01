#!/usr/bin/env bash
# Proof for task 1.3: the stand-in `openspec` answers like the real CLI and calls it once per distinct read. In a scratch repository
# with an `openspec/` folder it runs `list --json` twice through the stand-in and once through the real CLI, shows the three outputs
# and exit codes identical and the real CLI called once by the stand-in; it then edits a file under `openspec/` and shows the next
# `list` calls the real CLI again; a write subcommand (`validate`) is shown to run the real CLI each time. Removes its folder.
set -u
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../../../.." && pwd)"
work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT
real="$(command -v openspec)"
mkdir -p "$work/proj/openspec/changes/one" "$work/proj/openspec/specs"
printf 'schema: spec-driven\n' > "$work/proj/openspec/changes/one/.openspec.yaml"
printf '## Why\nx\n' > "$work/proj/openspec/changes/one/proposal.md"
# a counting wrapper around the real CLI, so "called once" is observed, not assumed
cat > "$work/real-count" <<EOT
#!/usr/bin/env bash
echo x >> "$work/real.count"
exec "$real" "\$@"
EOT
chmod +x "$work/real-count"
memo="$(OSGK_REAL_OPENSPEC="$work/real-count" node -e "import('$repo/.openspec-kit/bin/check-lib/openspec-memo.mjs').then(m=>console.log(m.openspecMemo('$work/memo').bin))")"
cd "$work/proj"
out() { "$@" 2>&1; echo "exit=$?"; }
a="$(out "$memo" list --json)"; b="$(out "$memo" list --json)"; c="$(out "$real" list --json)"
calls1="$(wc -l < "$work/real.count")"
echo "stand-in 1st == stand-in 2nd: $([ "$a" = "$b" ] && echo yes || echo NO)"
echo "stand-in == real CLI:         $([ "$a" = "$c" ] && echo yes || echo NO)"
echo "real CLI calls by the stand-in after two reads: $calls1"
echo "$a" | tail -3
printf '\n## What\nmore\n' >> "$work/proj/openspec/changes/one/proposal.md"
d="$(out "$memo" list --json)"
calls2="$(wc -l < "$work/real.count")"
echo "real CLI calls after editing a file under openspec/: $calls2"
e1="$(out "$memo" validate one)"; e2="$(out "$memo" validate one)"
calls3="$(wc -l < "$work/real.count")"
echo "real CLI calls after two validate runs: $calls3"
ok=1
[ "$a" = "$b" ] && [ "$a" = "$c" ] && [ "$calls1" = 1 ] && [ "$calls2" = 2 ] && [ "$calls3" = 4 ] && [ "$e1" = "$e2" ] || ok=0
[ "$ok" = 1 ] && echo "openspec-memo: pass" || { echo "openspec-memo: FAIL"; exit 1; }
