#!/bin/bash
for role in planner executor; do echo "== $role (labelled)"; paseo ls --all --json --label osgk-change=hello-note --label osgk-role=$role | python3 -c "import sys,json;[print(' ',a['id'][:8],a['name'],a['status']) for a in json.load(sys.stdin)]"; done
echo "== all in hello-note cwd"; paseo ls --all --json | python3 -c "
import sys,json
for a in json.load(sys.stdin):
    if 'hello-note' in a['cwd']: print(' ',a['id'][:8],a['name'],a['status'])"
