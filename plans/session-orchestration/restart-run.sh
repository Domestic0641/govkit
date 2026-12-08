#!/usr/bin/env bash
# restart-run.sh: the run across a restart of Paseo (task 11 of plan session-orchestration).
#
# Runs outside Paseo, from a shell of the owner's, at a time the owner names:
#   bash plans/session-orchestration/restart-run.sh              # the run, with one daemon restart
#   bash plans/session-orchestration/restart-run.sh --no-restart # the same, without the restart
# It sets up a throwaway repository with this change's kit (as task 10 did), starts a handing
# session P in one hidden workspace, has P hand a small research question with a short expected
# time to a worker W told to write its result after two minutes, restarts the daemon once while
# W is out, waits past the expected time and writes what it saw to restart-run.<stamp>.log beside
# this script. Then it removes only what it recorded making, by id: sessions archived first, the
# kit's wake-ups for the hand-over, the workspace archived, then the project deleted, then the folder.
#
# Pass (written before the run): after the restart, P is told by the notice or woken by the timer
# without a prompt from this script, and the hand-over's record is true: `returned` when W's
# result file is there, `failed` when the restart ended W before it wrote one. The last line of
# the log says pass or fail, why, and which of the two happened.
set -uo pipefail

RESTART=1; [ "${1:-}" = "--no-restart" ] && RESTART=0
HERE=$(cd "$(dirname "$0")" && pwd); REPO=$(git -C "$HERE" rev-parse --show-toplevel)
STAMP=$(date -u +%Y%m%dT%H%M%SZ); LOG="$HERE/restart-run.$STAMP.log"
D=$(mktemp -d /tmp/gk-restart-XXXXXX); KIT="$D/kit"; PROJ="$D/proj"
LABEL=govkit-live=session-orchestration
PLANNER_MODEL=${PLANNER_MODEL:-claude-bridge/claude-fable-5-2}; PLANNER_THINKING=${PLANNER_THINKING:-medium}
WORKER_MODEL=${WORKER_MODEL:-claude-bridge/claude-haiku-5-5}
MADE_SESSIONS=(); WS=""; PRJ=""; HAND=""
# Never act as a session: the sessions this script makes are the owner's, not children of a caller.
unset PASEO_AGENT_ID PASEO_WORKSPACE_ID PASEO_AGENT_CWD

say() { echo "$(date -u +%T) $*" | tee -a "$LOG"; }
fail_early() { say "RESULT: fail: the run did not reach the restart: $*"; cleanup; exit 1; }

cleanup() {
  say "cleanup: archiving sessions ${MADE_SESSIONS[*]:-none}"
  for s in "${MADE_SESSIONS[@]}"; do paseo archive "$s" >/dev/null 2>&1 && say "  archived $s" || say "  could not archive $s"; done
  if [ -n "$HAND" ]; then
    for id in $(paseo schedule ls --all 2>/dev/null | awk -v h="$HAND" 'index($0, h) {print $1}'); do
      paseo schedule delete "$id" >/dev/null 2>&1 && say "  removed wake-up $id" || say "  could not remove wake-up $id"; done
  fi
  [ -n "$WS" ] && { paseo workspace archive "$WS" >/dev/null 2>&1 && say "  archived workspace $WS" || say "  could not archive workspace $WS"; }
  [ -n "$PRJ" ] && { paseo project delete "$PRJ" >/dev/null 2>&1 && say "  deleted project $PRJ" || say "  could not delete project $PRJ"; }
  rm -rf "$D" && say "  deleted $D"
  local left; left=$(paseo ls -a --label "$LABEL" --json 2>/dev/null | node -e 'let a=[];try{a=JSON.parse(require("fs").readFileSync(0))}catch{};const ids=process.argv.slice(1);console.log(a.filter(x=>ids.some(i=>JSON.stringify(x).includes(i))&&!(x.archivedAt||x.ArchivedAt||x.Archived)).length)' "${MADE_SESSIONS[@]}")
  say "  sessions made by this run and not archived: ${left:-unknown}"
}

# What every step records: the hand-over, its wake-ups, P's log since the start, every session made.
observe() {
  say "--- $1"
  local f="$PROJ/.govkit/hand/$HAND/hand.json"
  if [ -n "$HAND" ] && [ -f "$f" ]; then
    say "  hand.json: $(node -e 'const h=JSON.parse(require("fs").readFileSync(process.argv[1]));console.log(JSON.stringify({state:h.state,came:h.came,taken:h.taken,why:h.why,minutes:h.minutes,ended:h.ended}))' "$f")"
    say "  result file there: $([ -f "$PROJ/.govkit/hand/$HAND/result.md" ] && echo yes || echo no)"
    say "  wake-ups held by Paseo: $(paseo schedule ls --all 2>/dev/null | awk -v h="$HAND" 'index($0, h) {n++} END {print n+0}')"
  fi
  for s in "${MADE_SESSIONS[@]}"; do
    say "  session $s: $(paseo inspect "$s" --json 2>/dev/null | node -e 'let i={};try{i=JSON.parse(require("fs").readFileSync(0))}catch{};console.log(JSON.stringify({status:i.Status,parent:i.ParentAgentId,archived:i.Archived}))')"
  done
  [ -n "${P:-}" ] && say "  P's log, events: $(paseo logs "$P" 2>/dev/null | grep -c '^\[User\]') owner prompts, $(paseo logs "$P" 2>/dev/null | grep -c '^\[Agent \(finished\|errored\)\]') notices, $(paseo logs "$P" 2>/dev/null | grep -c '^\[Heartbeat\]') timer wake-ups, $(paseo logs "$P" 2>/dev/null | grep -c 'govkit next') next commands"
}

: > "$LOG"; say "restart-run $STAMP, restart: $RESTART, paseo $(paseo --version 2>/dev/null), kit from $REPO at $(git -C "$REPO" rev-parse --short HEAD) with its uncommitted changes"
paseo status >/dev/null 2>&1 || fail_early "the daemon is not running"

# 1. The kit: a clone of this checkout with its uncommitted state, tagged as a release, no remote.
git clone -q "$REPO" "$KIT" && git -C "$REPO" diff HEAD --binary | git -C "$KIT" apply --allow-empty - \
  && git -C "$KIT" add -A && git -C "$KIT" -c user.name=live -c user.email=live@example.invalid commit -qm "this change" --allow-empty \
  && git -C "$KIT" remote remove origin && git -C "$KIT" tag govkit-v9.9.0 || fail_early "could not build the kit"
# 2. The project: installed, then seeded as the tests' fixtures do; workers and reviewers on the cheapest model.
mkdir -p "$PROJ" && git -C "$PROJ" init -qb main && git -C "$PROJ" -c user.name=live -c user.email=live@example.invalid commit -q --allow-empty -m first || fail_early "could not make the project"
(cd "$KIT" && node govkit/bin/govkit.mjs install "$PROJ" --version govkit-v9.9.0 >/dev/null) && git -C "$PROJ" add -A && git -C "$PROJ" -c user.name=live -c user.email=live@example.invalid commit -qm "govkit installed" || fail_early "could not install the kit"
(cd "$PROJ" && GOVKIT_LAUNCHER=none node -e 'import(process.argv[1]).then(f => f.seed(process.argv[2]))' "$KIT/tests/govkit/fixtures.mjs" "$PROJ") || fail_early "could not seed the project"
cat > "$PROJ/govkit.yaml" <<YAML
publication: manual
check:
  none: "a small shell script with no tests yet"
models:
  worker:
    model: $WORKER_MODEL
    thinking: low
  plan-reviewer:
    model: $WORKER_MODEL
    thinking: low
  delivery-reviewer:
    model: $WORKER_MODEL
    thinking: low
YAML
git -C "$PROJ" -c user.name=live -c user.email=live@example.invalid commit -qam "models" || fail_early "could not set the models"

# 3. One hidden workspace, and P in it, prompted as the owner would write.
WS=$(paseo workspace create --path "$PROJ" --isolation local --title govkit-live-restart --background --json 2>/dev/null | node -e 'const o=JSON.parse(require("fs").readFileSync(0));console.log(o.workspaceId??o.id??"")')
[ -n "$WS" ] || fail_early "could not make the workspace"
PRJ=$(paseo project ls --json | node -e 'const a=JSON.parse(require("fs").readFileSync(0));console.log((a.find(p=>p.path===process.argv[1])??{}).projectId??"")' "$PROJ")
say "made workspace $WS, project ${PRJ:-none}, folder $D"
P=$(paseo run --no-wait -q --workspace "$WS" --cwd "$PROJ" --title "restart planner" --provider pi --model "$PLANNER_MODEL" --thinking "$PLANNER_THINKING" --label "$LABEL" \
  "I'd like to know whether notes.sh list keeps blank lines. Plan this as a change called blanks, and have a worker look into it as research first. Have the worker wait two minutes before it writes its result, and tell the kit to expect it to take 1 minute." | tail -1)
[ -n "$P" ] && MADE_SESSIONS+=("$P") || fail_early "could not start P"
say "started P $P on $PLANNER_MODEL/$PLANNER_THINKING"

# 4. Wait for the hand-over (at most 10 minutes) and record W.
for _ in $(seq 1 120); do sleep 5; HAND=$(ls "$PROJ/.govkit/hand" 2>/dev/null | grep '^research-' | head -1); [ -n "$HAND" ] && [ -f "$PROJ/.govkit/hand/$HAND/hand.json" ] && break; HAND=""; done
[ -n "$HAND" ] || fail_early "P handed nothing within 10 minutes"
W=$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).ref??"")' "$PROJ/.govkit/hand/$HAND/hand.json")
[ -n "$W" ] && MADE_SESSIONS+=("$W"); say "hand-over $HAND, worker ${W:-none}"
sleep 30; observe "before the restart"

# 5. The restart, once, while W is out.
if [ "$RESTART" = 1 ]; then
  say "restarting the daemon"; paseo restart --timeout 300 >>"$LOG" 2>&1; say "restart exit $?"
else say "no restart (form --no-restart)"; fi
sleep 20; observe "just after the restart"

# 6. Past the expected time: the timer's first check is at twice it (2 minutes); wait 8 minutes in all.
sleep 460; observe "eight minutes after the restart"
for _ in $(seq 1 24); do [ "$(paseo inspect "$P" --json 2>/dev/null | grep -o '"Status": "[a-z]*"')" = '"Status": "idle"' ] && break; sleep 5; done
observe "P idle"

# 7. The judgment.
f="$PROJ/.govkit/hand/$HAND/hand.json"
state=$(node -e 'console.log(JSON.parse(require("fs").readFileSync(process.argv[1])).state)' "$f" 2>/dev/null)
result=no; [ -f "$PROJ/.govkit/hand/$HAND/result.md" ] && result=yes
after=$(paseo logs "$P" 2>/dev/null | awk '/^\[User\]/{u++} u>=1' | grep -c '^\[Agent \(finished\|errored\)\]\|^\[Heartbeat\]')
prompts=$(paseo logs "$P" 2>/dev/null | grep -c '^\[User\]')
which="the worker's result was there"; [ "$result" = no ] && which="the restart ended the worker before it wrote a result"
cleanup
if [ "$prompts" = 1 ] && [ "$after" -ge 1 ] && { { [ "$result" = yes ] && [ "$state" = returned ]; } || { [ "$result" = no ] && [ "$state" = failed ]; }; }; then
  say "RESULT: pass: P was told or woken $after time(s) with no prompt after the first, and the record says $state; $which"
else
  say "RESULT: fail: notices or wake-ups seen by P: $after, owner prompts: $prompts, record state: ${state:-none}, result file: $result; $which"
fi
