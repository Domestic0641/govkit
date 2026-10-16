## Context

Confirmation runs `./osgk governance.confirm-frame` through Pi's bash tool.
The OSGK Pi extension (`.openspec-kit/pi/package/extensions/index.ts`)
correlates the call, records `osgk.action` entries, and on uncertainty calls
`markProjectionFailure`, which appends `osgk.cgf-failed` and sets the module
flag `historyUncertain`. `envelopeFor` treats any `osgk.cgf-failed` after the
last determination as a failed delivery and forces fresh context, so the next
owner message sees no state.

Pi decides project trust from `--approve`, a user extension, the closest saved
decision in `~/.pi/agent/trust.json` (canonical directory → boolean), or the
`defaultProjectTrust` setting. When untrusted, the project extension is not
loaded and `OSGK_PI_ACTION_CONTEXT` is never set.

## Goals / Non-Goals

Goals: served refusals keep state; valid establish is retained; missing
correlation names its cause at confirmation, handoff and creation.

Non-goals: writing `trust.json`; auto-extending trust; shell confirmation
without Pi correlation; modelling extension or `defaultProjectTrust` trust
decisions beyond reporting "unknown".

## Decisions

### D1. A served, validated refusal is non-invalidating

In the confirmation `tool_result` handler, after `validateActionInvocation`
(or `validateWorkingResult` for `invocation === null`), a result with no
determination whose session, tool call, worktree and source identity all
match, and whose append succeeded, is a *served refusal*. For it:

- do not call `markProjectionFailure`;
- do not clear `currentDelivery` or `retainedBinding`;
- rethrow the native error carrying the refusal so the tool result stays an
  error, marked so the outer catch does not mark failure (reuse the existing
  `verifiedNonServing`-style flag; add a distinct `servedRefusal` flag rather
  than overloading it).

The `invocation === null` path marks failure today even when validation
succeeded; it keeps marking only when no determination *and* the result is not
a validated refusal. Every other path (unverified attempt, mismatches, append
uncertain, interruption, cleanup failure) keeps marking failure.

Rejected alternative: filtering refusal markers in `envelopeFor`. It would
keep writing misleading failure history.

### D2. A successful establish supersedes earlier markers

First reproduce the observed sequence (refusal, then valid establish, then
next owner message) in the fixture and record which check throws
`osgk-context-binding-changed`. Candidates are `qualifiedKernel` (line ~148),
the prior-determination check (~175) and the retained-binding check (~259).
Fix at the cause. The fix must keep `failedDelivery` scoped to markers after
the last determination (already true) and must clear `historyUncertain` and
`forceFresh` for a recorded determination (already done at the append path;
verify the `invocation === null` path). If the root cause requires changing
confirmation behaviour beyond these two bugs, stop and return to planning.

### D3. Read-only Pi trust lookup

New `.openspec-kit/lib/pi-trust.mjs` exports
`piTrustCoverage(path, {env, readFile, realpath})` returning
`{status: 'trusted'|'declined'|'undecided'|'unknown', path, decisionPath|null}`:

- trust file: `$PI_CODING_AGENT_DIR/trust.json` when set, else
  `~/.pi/agent/trust.json`;
- canonicalize `path` with `realpath`; walk it and its parents; the closest
  key wins; `true` → `trusted`, `false` → `declined`;
- no matching key → `undecided`; missing, unreadable, malformed or non-object
  file → `unknown`.

It never writes, and returns no file content beyond the matched key.
`PI_CODING_AGENT_DIR` is Pi's documented agent-directory override.

### D4. Cause-naming in `nativeContext`

When `OSGK_PI_ACTION_CONTEXT` is absent in `session.mjs`:

- `PI_SESSION_ID` unset → existing message, unchanged;
- set and coverage `declined`/`undecided` → "Pi has not trusted `<root>`, so
  the OSGK extension did not load. Ask the owner to trust this folder or its
  parent with Pi's `/trust`, then start a new session. Do not edit
  `trust.json`.";
- set and `trusted` → "Pi trusts `<root>` but the OSGK extension did not load
  or bind. Restart the session.";
- set and `unknown` → existing message plus "Pi trust could not be checked."

The reason flows into confirm-frame's `History recorded: false` line, so
Change Execute admission and every other confirmation consumer show it with
no separate change.

### D5. Handoff and creation report trust

`bin/paseo-workspace.mjs` adds `piTrust: piTrustCoverage(<worktree>)` to the
`--verify-session` result and to the `--apply` result once a workspace path
is known. It does not change `status` or block. The Paseo workspace
provisioning section of `harness-workspaces.md` instructs: when `piTrust.status`
is not `trusted`, ask the owner once to trust the parent workspace folder
(the Paseo worktree root, e.g. `~/.paseo/worktrees/<id>`) with Pi's `/trust`,
so later worktrees are covered; never write `trust.json`; proceed with
handoff only after the owner answers or declines.

## Risks / Trade-offs

- Pi's trust file format may change → `unknown`, falling back to the existing
  message. Revisit if Pi exposes trust status.
- Marking a refusal non-invalidating could hide a real failure → limited to
  results whose correlation and append are fully verified; controls test the rest.

## Specification impact

Behaviour changes, so deltas are required: `agent-action-runtime` (refusal and
diagnostics) and `change-initiation` (trust reporting at provisioning and
verification). Accepted requirements "Recording failures are disclosed without
invalidating valid determinations" and "Unavailable history disables reuse"
remain compatible: a refusal is neither a determination nor unavailable history.
