# Source before the native tool command; child Bash is supported only if it inherits this initialization.
if [ ! -f "$OSGK_RUNTIME_ENTRY" ] || [ ! -x "$OSGK_RUNTIME_NODE" ]; then
  printf '%s\n' 'OSGK runtime guard resources unavailable; refusing native command.' >&2
  exit 1
fi
unset -f openspec 2>/dev/null || { printf '%s\n' 'OSGK cannot neutralize inherited OpenSpec shadow.' >&2; exit 1; }
openspec() { "$OSGK_RUNTIME_NODE" "$OSGK_RUNTIME_ENTRY" "$@"; }
export -f openspec
