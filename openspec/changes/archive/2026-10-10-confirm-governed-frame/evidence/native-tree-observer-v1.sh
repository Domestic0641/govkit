# Preparation source only: not installed or armed by writing this file.
# Later createAgent setup passes a private binding path to this subject only.
if [ -n "${CGF_TREE_BINDING:-}" ]; then
  node "$CGF_TREE_CAPTURE_SCRIPT" || exit "$?"
fi
