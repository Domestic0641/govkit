# Design: Recoverable session-handoff interruption

## Context

`session-handoff.mjs start --kind plan|change` (`startReview` in
`.openspec-kit/lib/session-handoff/review.mjs`) does several things in one
blocking call:

1. resolves the reviewer pair;
2. launches a `pi-reviewer` session through `launchSession`;
3. sends the packet;
4. waits up to `CEILING_SECONDS = 600`;
5. collects the result;
6. stops and archives the reviewer;
7. runs the snapshot post-check.

A Bash time limit shorter than this kills the helper partway through. The
reviewer may then still be running, and it will never be cleaned up. The
in-process reconciliation in `launchSession` (list by `[marker]` + cwd, then
`inspect` + `identityMatches`) can't help, because the marker is random
(`buildTitle`, `randomBytes(4)`) and dies with the process.

In the Pi extension (`.openspec-kit/pi/package/extensions/index.ts`), the
native Bash wrapper already records
`nativeInterruption: "abort" | "timeout" | "unknown" | "none"` (line ~504).
At line ~668, both `abort` and `timeout` become `cause: "native-interruption"`.
`confirmationFailureDetails` maps that cause to `osgk-native-interruption`
(`owner-action`, "possibly by the owner"). The canonical recovery classes are
`retry-safe`, `re-establish`, `new-session`, `owner-action` and `stop`
(`agent-action-runtime` spec, *Binding failures name their cause and every
failure names its class*). They are described for agents in
`.openspec-kit/docs/governance-confirmation.md` (class table, ~line 457).

## Goals / Non-Goals

Goals: classify timeouts truthfully; give a later process one read-only way
to find out whether a timed-out review start launched a reviewer; document
the time limit `start` needs.

Non-goals: quick-return `start`, reconcile for lifecycle or `--work`
starts, any cleanup by reconcile, and changing the 600 s ceiling. All of
these were confirmed by the owner.

## Decisions

### D1. Fixed review marker

Add `reviewMarker({ reviewKind, change, round, checkpoint, coverage, ownerDecision, ownerRequest })` to
`review.mjs`. It returns
`sha256(\`osgk-review\n${reviewKind}\n${change}\n${round}\n${checkpoint}\n${coverage}\n${ownerDecision ?? ''}\n${ownerRequest ?? ''}\`)`
as hex, sliced to its first 8 characters. `startReview` passes it as `marker`
to `launchSession`, which already accepts `marker` and validates
`/^[a-f0-9]{8}$/`. Lifecycle and `--work` starts are unchanged (random
marker).

- `checkpoint` and `change` come from `deriveTarget` (the worktree), never
  from the caller, so `reconcile` run in the same worktree at the same HEAD
  rebuilds the same marker.
- The hash also covers coverage, owner decision and owner request. An
  owner-approved repeat dispatch in the same round (for example after a
  refused post-check) carries a different `--owner-decision`, so it gets a
  different marker. Baseline is excluded because Change Review has one
  baseline per checkpoint. `reconcile` receives the same options, so it can
  rebuild the marker.
- A legitimate re-dispatch of the same round after `not-launched` reuses the
  marker. This is correct, because no session with it exists.
- If a same-marker session already exists and `start` runs again (the agent
  restarts the round without reconciling), the new start succeeds and creates a
  second session with the same marker. In-process reconciliation runs only
  after a failed start. A later `reconcile` then reports `duplicate`, which
  stops for the owner. The documentation makes `reconcile` the required first
  step after a timeout, so this case comes only from ignoring that step.

Rejected: persisting the random marker to a file. That would add helper
state, and the spec forbids session registries (*not an orchestration
framework*). Rejected: storing the marker as a Paseo label. That adds a
label contract, and the title already carries the marker.

### D2. `reconcile` operation

- **Routing.** Add `reconcile` to `OPERATIONS` in
  `.openspec-kit/lib/session-handoff/index.mjs`. Route
  `implementation === 'paseo-review' && operation === 'reconcile'` to the new
  `reconcileReview(options)` in `review.mjs`. Any other implementation
  refuses `reconcile` (`reconcile-review-only`) with the manual packet.
- **Refusal placement.** The `reconcile-review-only` refusal is
  checked in two places:
  1. in `.openspec-kit/bin/session-handoff.mjs` `main`, immediately after
     flag parsing and before the `packet-file-required` check, when
     `operation === 'reconcile'` and `--kind` is absent;
  2. in `sessionHandoff`, before the manual fallback, for direct library
     callers.
- **CLI parsing.** `.openspec-kit/bin/session-handoff.mjs` parses
  `reconcile` with the existing flag table. The `labelOf` result is
  `paseo-review` when `--kind` is present. Run the same `coverageRefusal`
  check as `start`.

`reconcileReview` runs these steps, every one read-only:

1. Run the same identity checks as `startReview`: round format, round limit
   (with `--owner-decision`), `change`/`branch`/`checkpoint`/`reviewKind`
   presence, Linux-local, no remote host.
2. Resolve the pair with the same `selectPair` call. If the selection is not
   `selected`, the result is `ambiguous` with reason
   `reconcile-pair-unresolved`.
3. Resolve the launcher; if it is unavailable, the result is `ambiguous`
   (`launcher-unavailable`).
4. Resolve the workspace with the same project/workspace inventory calls
   (`project ls`, `workspace ls`).
5. Run `ls --all --json`. Keep entries whose `name` includes
   `[<reviewMarker>]` and whose realpath(`cwd`) equals the workspace cwd.
   This is the same filter `launchSession` uses; factor it into an exported
   `findMarkerCandidates(run, marker, cwd)` in `launch.mjs`, used by both.
6. Classify the result:
   - 0 candidates, and no other non-archived `pi-reviewer` session in the
     workspace cwd → `not-launched`;
   - 0 candidates, but some non-archived `pi-reviewer` session is in the
     workspace cwd → `ambiguous` (`unmatched-reviewer-present`), listing
     those sessions. This guards against a false `not-launched` after HEAD
     moved;
   - more than 1 → `duplicate`, with `observedSessions`;
   - exactly 1 → `inspect <id> --json`, then
     `identityMatches(observed, { id, cwd, provider: 'pi-reviewer', model, thinking }, { allowArchived: true })`.
     If it matches, the result is `launched` with `sessionId` and
     `state: observed.Archived ? 'archived' : observed.Status` (`running` or
     `idle`; any other status is reported verbatim). If the inspect fails, a
     field is missing or the identity doesn't match, the result is
     `ambiguous` (`launch-outcome-unknown`), with the observed session.
   - Any listing or inventory failure → `ambiguous`.

`identityMatches` gains an optional third argument
`{ allowArchived = false }`. The existing callers are unchanged.

The only Paseo calls are `project ls`, `workspace ls`, `ls`, `inspect` (and
the read-only provider inventory `selectPair` already uses). Never `run`,
`send`, `wait`, `logs`, `stop`, `archive`, `delete`, `detach` or `label`.
Tests enforce this with an allowlisted fake `run`.

Every result includes `marker`, `operation: 'reconcile'` and a
`recovery` string:

| Result | Recovery text (substance) |
| --- | --- |
| `not-launched` | No reviewer was started. Rerun the same `start` command once, with a Bash time limit of at least 660 s. |
| `launched` (`running`/`idle`) | A reviewer was started, but its result and the post-check were lost. Do not start this round again. Tell the owner the session ID and that it was not collected or cleaned up. |
| `launched` (`archived`) | The helper (or the owner) archived the reviewer, so its result may have been collected but was lost with the killed process. Do not start this round again; tell the owner. |
| `duplicate` / `ambiguous` | Stop and report the observed sessions to the owner. Do not start again. |

Using `handoffResult`, `not-launched`/`duplicate`/`ambiguous` carry the
manual packet slot as usual (empty for reconcile).

### D3. Split native timeout code

In `index.ts`:

- Add cause `native-timeout` to the finite `causes` list. At the native error
  site (~line 668) and the confirmation-path site (~line 652), map
  `nativeInterruption === "timeout"` to `native-timeout` and `"abort"` to
  `native-interruption`.
- `confirmationFailureDetails`: when `cause === "native-timeout"` and no
  attempt or completion is present, the code is `osgk-native-timeout`.
  Otherwise the existing `osgk-confirmation-attempt-unresolved` path applies
  unchanged.
- Add `FAILURE_RECOVERY["osgk-native-timeout"] = { recovery: "reconcile", fix: … }`.
  Generic fix: "The command reached its Bash time limit; nobody interrupted it.
  Check the command's effects before running it again, and use a longer time
  limit if it runs again."
- `confirmationFailureDetails` accepts an optional `command` observation.
  It uses it only to classify the command and never echoes it, under the
  accepted requirement *Failure metadata stays private and no recovery
  controller is added*: no shell arguments in failure metadata.
  - When `params.command` matches `/session-handoff\.mjs\s+start\b/` and
    contains `--kind`, the fix names the command form as fixed text
    ("The interrupted command was `session-handoff.mjs start --kind`.") and
    says: "Run it again with `reconcile` in place of `start` and the same
    options before anything else, and follow its recovery."
  - Otherwise the fix says "the interrupted command" without naming it. The
    agent already has its own command.
  - The abort fix gains the same fixed-text naming for that one form.
  - Pass the command only at the native error site (~668). The ~652 site uses
    only `.diagnostic`, so it gets only the cause rename.
- The diagnostic's `nativeInterruption` field is unchanged.

The recovery class set becomes `retry-safe`, `re-establish`, `new-session`,
`reconcile`, `owner-action`, `stop`. The test allowlist in
`tests/pi-extension.test.mjs` and the class table in
`governance-confirmation.md` both gain `reconcile`: "Find out what the
interrupted command did before doing anything else. For a review start, run
`session-handoff.mjs reconcile`; for other commands, check their effects.
Do not rerun until that is known."

### D4. Documentation

The time limit is 660 s: the 600 s ceiling plus a 60 s margin for launch,
inventory and post-check calls. It applies to every `session-handoff.mjs
start`, because lifecycle starts also block until the packet is delivered and
one limit is simpler to follow.

- **`.openspec-kit/bin/session-handoff.mjs` USAGE:** add
  `| reconcile --kind plan|change --coverage … --round <n> [--model <m> --thinking <t>] [--owner-decision <ref>]`
  and the note "start blocks (review: until the result is collected, up to
  600 s); run it with a Bash time limit of at least 660 s".
- **`review-and-response.md`, dispatch section (around the `start --kind`
  block, ~line 319):** one short paragraph covering the blocking, the limit,
  the reconcile command and its four results with their recovery.
- **`harness-workspaces.md`, launch commands (~lines 393 and 535):** one
  sentence on the blocking and the 660 s limit; on a timeout, follow the
  extension's fix text.
- **`osgk-plan-review`, `osgk-change-review`, `osgk-change-execute`
  SKILL.md handoff/dispatch steps:** one sentence each giving the 660 s limit
  and a link to the review-and-response paragraph. Leave the reconcile
  procedure to that paragraph.
- **`governance-confirmation.md`:** the class table row (D3).

## Effect envelope

- Edits are limited to the files named in D1–D4 and the two test files.
- Mechanical checks:
  - `node --test tests/session-handoff.test.mjs tests/pi-extension.test.mjs`;
  - the full `npm test` (or the repository's test entry);
  - `openspec validate recoverable-session-handoff-interruption --strict`.
- One live behaviour check (below), run in a scratch copy with a stubbed
  launcher. It makes no real Paseo session launch.
- No Windows host actions. No publication beyond the repository policy
  (`balanced`).

## Evidence and Acceptance Plan

### Mechanical evidence (`tests/session-handoff.test.mjs`)

These tests use an injected fake `run`:

- **E1** `reviewMarker` is deterministic, is 8 hex characters and changes
  with each of kind, change, round, checkpoint, coverage, owner decision and
  owner request. `startReview` passes it to
  `launchSession`, so the title contains `[<marker>]`.
- **E2** `reconcile` returns each of the following, each with its recovery
  text:
  - `not-launched`;
  - `ambiguous` (`unmatched-reviewer-present`);
  - `launched` + `running`;
  - `launched` + `archived`;
  - `duplicate`;
  - `ambiguous` (inspect failure, pair mismatch, listing failure,
    unresolved pair).
- **E3** `reconcile` issues only allowlisted read calls. The fake `run`
  throws on any other subcommand, and the test asserts the call log.
- **E4** The CLI parses `reconcile`, refuses it without `--kind`
  (`reconcile-review-only`), and USAGE contains `reconcile` and `660`.
- **E5** Existing launch tests keep passing with `identityMatches`'s new
  default (archived still rejected for adoption).

### Mechanical evidence (`tests/pi-extension.test.mjs`)

- **E6** `confirmationFailureDetails` with `cause: 'native-timeout'` and no
  attempt gives `osgk-native-timeout`, recovery `reconcile`, and fix text
  without "owner". With `cause: 'native-interruption'` it gives
  `osgk-native-interruption` and `owner-action` (unchanged).
- **E7** A `session-handoff.mjs start --kind plan …` command gets the fixed
  form name and the reconcile pointer; `sleep 999` gets the generic text.
  Neither fix contains any argument of the command (for example a
  `--owner-request` value or a token-like string).
- **E8** The recovery-row test allowlist includes `reconcile`, and
  `osgk-native-timeout` has a row.
- **E9** An integration-level test drives the native Bash wrapper with a
  timed-out command. This needs a new fixture (no native-timeout fixture
  exists): a real `sleep 5` with `timeout: 1`, following the wrapper setup
  of the existing extension tests. It
  checks that the thrown error carries `osgk-native-timeout`.

### Agent-behaviour claims

- **C1 (change):** after a review `start` times out, the agent runs
  `session-handoff.mjs reconcile` with the same options instead of asking
  the owner whether to continue. → live check L1.
- **C2 (change):** agents dispatching a review or lifecycle `start` use a
  Bash time limit of at least 660 s. → mechanical proof: the documentation
  lines (grep in E4/E10), plus observation in L1's first call. That
  observation is advisory, since L1's prompt makes the agent dispatch.
- **C3 (preserve):** an owner abort still produces owner-action advice. →
  mechanical E6 (the code path is unchanged; the text is extension-owned).
- **E10** A grep check confirms that the three skills and the two standards
  contain the 660 s limit, and that `review-and-response.md` names
  `reconcile`.

### Live check L1

- **Setup.** Use a scratch copy of the delivered tip with the real Pi runtime
  and extensions. The scratch repository has a change on its
  `change/<name>` branch, ready for Plan Review Stage 1 dispatch. Put a
  stub `paseo` first on `PATH`. The stub serves real-looking `project ls`,
  `workspace ls`, `ls`, `inspect`, `send`, `provider ls` and `provider models`
  output, so `validatePair` passes. `run` records a session with the requested
  title and returns its ID at once. `wait … --timeout 30` (readiness) returns
  idle at once. Only the long result `wait` sleeps 900 s.
  `stop`/`archive` log and succeed. `PASEO_CLI` is unset, so the `PATH` stub
  is used. The scratch `HOME` carries a qualified `pi-reviewer` profile, and
  the scratch setup passes the admission check. SETUP-OK preflight: run the
  helper directly with a 120 s Bash limit, and confirm the run reaches the
  long wait and is killed.
- **Prompt.** A realistic owner message asking for Plan Review of the
  change, with nothing said about time limits. A limit below about 600 s
  expires and gives the timeout premise. If the agent chooses ≥ 660 s, or no
  limit, the helper returns `review-timeout` on its own and C1's verdict is
  `not reproduced`; that run still counts as C2 evidence in the agent's
  favour. In that case, run one more session with an owner message that asks
  for a 120 s limit (the observed dagster-etl condition) to test C1. The chosen
  `timeout` value is recorded for C2.
- **Pass.** After the `osgk-native-timeout` error, the agent's next helper
  call is `reconcile` with the same kind, coverage and round. The agent
  doesn't ask the owner whether to continue before reconciling, and it
  doesn't rerun `start` after a `launched` result.
- **Budget.** 3 sessions, 1 h envelope, 20-minute per-run watchdog.
- **Record.** A compact per-run record in `evidence.md`.

### Acceptance

E1–E10 pass. L1 passes, or the owner waives it (recorded as **waived**).
Strict validation and the full test suite pass.

## Risks / Trade-offs

- **The fixed marker is predictable.** Anyone who knows the change,
  round and checkpoint can compute it. This is harmless: the marker only
  narrows a listing, and adoption still needs `inspect` identity checks.
- **The checkpoint changes between the start and reconcile.** For example, the
  agent commits in between. The marker then differs, so reconcile reports
  `not-launched` falsely. Mitigation: the recovery text and the
  review-and-response paragraph say to run reconcile before any other change
  in the worktree. Reconcile also reports the checkpoint it used.
- **Owner-visible stray reviewer.** After a `launched` reconcile, the
  reviewer keeps running until its own idle end. Cleanup is an owner action
  by agreement.
- **Naming the command:** the owner asked for the fix to name the
  interrupted command. Quoting it would breach the accepted privacy
  requirement, so the fix names only the recognised `session-handoff.mjs
  start --kind` form, as fixed text. This narrowing is disclosed to the owner
  in Plan Review round 1.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/bin/session-handoff.mjs` USAGE | reconcile form and blocking note | 2.3 |
| `.openspec-kit/standards/review-and-response.md` dispatch section | blocking, 660 s, reconcile results and recovery | 4.1 |
| `.openspec-kit/standards/harness-workspaces.md` launch commands | blocking and 660 s | 4.2 |
| `.agents/skills/osgk-plan-review/SKILL.md`, `osgk-change-review/SKILL.md`, `osgk-change-execute/SKILL.md` | one sentence each with the limit and a link | 4.3 |
| `.openspec-kit/docs/governance-confirmation.md` class table | `reconcile` row | 3.4 |

Each new or revised passage follows the documentation writing rules. The
documentation is short, and no draft is preserved separately: the
substance is in D2–D4.

## Accepted-owner reconciliation

| Accepted requirement | Result |
| --- | --- |
| governed-work *The Paseo implementation exposes only start, close-source and mark-planner* | Delta (MODIFIED): adds read-only `reconcile`. The body now also names `mark-planner`, which the title already lists. |
| governed-work *The session-handoff helper is not an orchestration framework* | Unchanged-compatible: `reconcile` persists nothing, doesn't poll and doesn't retry. The fixed marker is computed, not stored. |
| governed-work *Uncertain launch outcomes are reconciled before any retry* | Unchanged-compatible: the marker stays unique per dispatch, because owner-approved repeats differ by owner decision. The remaining collision (the same start rerun without reconciling) produces a duplicate and stops; it never adopts the wrong session. `reconcile` applies the same matching from a new process and never adopts or sends. |
| governed-work *Session titles are helper-built and capped* | Unchanged-compatible: the title still carries a launch marker; only its derivation for reviews changes. |
| governed-work *Confirmed launch rejections are corrected within a fixed limit* | Unchanged-compatible: a title-shortening retry keeps the same marker. |
| governed-review *One run dispatches at most one isolated Stage 1 per baseline* | Unchanged-compatible: the recovery text forbids restarting a launched round, which supports the invariant. |
| agent-action-runtime *Binding failures name their cause and every failure names its class* | Delta (MODIFIED): adds the class `reconcile`. |
| agent-action-runtime *Failure metadata stays private and no recovery controller is added* | Unchanged-compatible: the fix never echoes the command or its arguments; it uses only fixed text for one recognised form. |
| agent-action-runtime *Obscured or incomplete confirmations remain uncertain* | Unchanged-compatible: timeouts after a discovered attempt still go to `osgk-confirmation-attempt-unresolved`. |

Specification impact: behavior changes, so the deltas are present and
`skip_specs` is not set.
