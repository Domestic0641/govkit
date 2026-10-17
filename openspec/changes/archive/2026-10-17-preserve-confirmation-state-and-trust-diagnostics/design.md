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
without Pi correlation; detecting trust from `--approve`, extensions or
session-only choices, which leave no saved record.

## Decisions

### D1. Named target refusals are non-invalidating

A *target refusal* is a confirmation failure whose code is one of:
`archived-target-requires-owning-route`, `frame-target-invalid`,
`target-entry-incompatible`, `establishment-entry-invalid`,
`foreign-target-worktree`. These are raised by
`lib/agent-action-runtime/targets.mjs` (and `command.mjs` for
`frame-target-invalid`) before any state is produced. Export the set once, as
`TARGET_REFUSALS` in `lib/agent-action-runtime/interfaces.mjs`.

In the extension's confirmation `tool_result` handler, when the transport
carries an invocation whose `result.kind` is `error` and whose `result.code`
is in `TARGET_REFUSALS`, and session, tool call, worktree and source identity
all match:

- append no `osgk.action` entry, mirroring rejected argv. This matters because
  `projectHistory` treats any later same-source `error` record as uncertain
  and returns no state (`working-session.mjs:38`); the accepted history rule
  stays unchanged;
- do not call `markProjectionFailure`, and do not clear `currentDelivery` or
  `retainedBinding`;
- rethrow the refusal as the tool error with its `fix`, setting a distinct
  `targetRefusal` flag so the outer catch does not mark failure.

Every other failure code (including `current-facts-changed`,
`working-source-context-changed`, `selected-target-source-*`,
`required-fact-unavailable`, `internal-error`) and every transport, mismatch,
append, interruption or cleanup uncertainty keeps today's behaviour. The
`invocation === null` path is unchanged: it is reached only by a valid
determination too large to record, which must keep invalidating reuse.

Rejected alternatives: filtering markers in `envelopeFor` (keeps misleading
history); a new non-error result kind skipped by `projectHistory` (larger, and
changes the accepted history contract).

### D2. A successful establish supersedes earlier markers

First reproduce the observed sequence (refusal, then valid establish, then
next owner message) in the fixture and record which check throws
`osgk-context-binding-changed`. Candidates are `qualifiedKernel` (line ~148),
the prior-determination check (~175) and the retained-binding check (~259).
Fix at the cause. The fix must keep `failedDelivery` scoped to markers after
the last determination (already true) and must clear `historyUncertain` and
`forceFresh` for a recorded determination (already done at the append path).
An unrecorded determination, including the `invocation === null` path, must
keep disabling reuse (D1). If the root cause requires changing
confirmation behaviour beyond these two bugs, stop and return to planning.

### D3. Read-only Pi trust lookup

New `.openspec-kit/lib/pi-trust.mjs` exports
`piTrustCoverage(path, {env, readFile, realpath})` returning
`{status, path, decisionPath, suggestedFolder}` where `status` is one of
`trusted`, `declined`, `default-trusted`, `no-saved-decision` or `unknown`:

- agent directory: `$PI_CODING_AGENT_DIR` when set, else `~/.pi/agent`
  (Pi's documented override);
- canonicalize `path` with `realpath`; walk it and its parents in
  `trust.json`; skip `null` values as Pi does; the closest boolean wins:
  `true` → `trusted`, `false` → `declined`;
- a missing `trust.json` is an empty store, as in Pi;
- with no saved decision, read `defaultProjectTrust` from
  `<agent dir>/settings.json`: `"always"` → `default-trusted`; otherwise
  `no-saved-decision`;
- unreadable or malformed files → `unknown`;
- `suggestedFolder` is the immediate parent of the canonical path, matching
  Pi's "Trust parent folder" option.

Trust granted by `--approve`, an extension or session-only trust leaves no
saved record; it is reported as `no-saved-decision`, and the wording below
never asserts the path is untrusted. The module never writes and exposes no
file content beyond the matched key.

### D4. Cause-naming in `nativeContext`

When `OSGK_PI_ACTION_CONTEXT` is absent in `session.mjs`:

- `PI_SESSION_ID` unset → existing message, unchanged;
- `declined` → "Pi's saved trust decision declines `<decisionPath>`, so the
  OSGK extension did not load. Ask the owner whether to trust it with Pi's
  `/trust`, then start a new session. Do not edit `trust.json`.";
- `no-saved-decision` → "No saved Pi trust decision covers `<root>`, so the
  OSGK extension probably did not load. Ask the owner to run Pi's `/trust` in
  this session and choose this folder or `<suggestedFolder>`, then start a
  new session. Do not edit `trust.json`.";
- `trusted` or `default-trusted` → "Pi trust covers `<root>` but the OSGK
  extension did not load or bind. Restart the session.";
- `unknown` → existing message plus "Pi trust could not be checked."

Confirm-frame renders this reason on its `History recorded: false` line.
Task 3.2 verifies that the Change Execute admission path shows the same line;
if it does not, extend the task to carry it there.

### D5. Handoff and creation report trust

`bin/paseo-workspace.mjs` adds `piTrust: piTrustCoverage(<worktree>)` to the
`--verify-session` result and to the `--apply` result once the worktree path
is known. It never changes `status` or blocks.

The Paseo workspace provisioning section of `harness-workspaces.md` adds:

- After `--apply`, when `piTrust.status` is `no-saved-decision`, tell the owner
  once per provisioning run that the new worktree is not covered. Name
  `piTrust.suggestedFolder` (the Paseo workspace root). Say that when the
  destination session starts, Pi will offer trust; choosing "Trust parent
  folder" covers later worktrees there. Pi offers only the session's own
  folder or its immediate parent, so the choice is made in the destination
  session, not the source session.
- When `declined`, report it and do not ask again.
- When `unknown`, report that trust could not be checked.
- The handoff or launch does not wait for trust; `--verify-session` in the
  destination reports it again, and the D4 message names the fix if the
  extension did not load.
- Never write `trust.json`.

## Risks / Trade-offs

- Pi's trust file format may change → `unknown`, falling back to the existing
  message. Revisit if Pi exposes trust status.
- Marking a refusal non-invalidating could hide a real failure → limited to
  five named target-refusal codes with fully verified correlation; controls
  cover the other codes and every uncertainty path.
- A refusal leaves no history record → the tool result still shows it, as
  with rejected argv.

## Specification impact

Behaviour changes, so deltas are required: `agent-action-runtime` (refusal and
diagnostics) and `change-initiation` (trust reporting at provisioning and
verification). Accepted requirements "Recording failures are disclosed without
invalidating valid determinations" and "Unavailable history disables reuse"
remain compatible: the `invocation === null` path still invalidates, and a
named target refusal adds no history and produces no determination. The
history rule that a later `error` record makes history uncertain is unchanged.
