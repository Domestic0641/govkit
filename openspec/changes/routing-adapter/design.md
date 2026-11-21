# Design: the routing adapter (item R2a)

Short names: **K** `openspec-kit2/`; **F** `K/framework.md`; **CA** `K/docs/cutover-adapter.md`; **HA** `K/docs/harness-adapters.md`; **T** `~/Dev/paseo-remote-exec-v2`; **the base** `main@1d08bc0d9`; **Sb** archived change `routes-that-start-sessions`; **C3b** archived change `planning-action-commands`; **C4** active change `change-write-and-planning-review`.

## Context

The routing layer is not an action: it is the agent applying the `routing.*` rules in whatever session a message arrives (F, opening "What the routing layer is"). Focus already comes from the static scope rule, the session label and admission at each action start (C3a, C3b). What is missing is the mechanics that let a route reach another target, let the trace rule be checked, let a follow-up start a planner, and let admission see the owner's direction. Sb built the pieces this change reuses: `settleRoute` (route kinds: here, hand-on, return to planner, fresh), `claimPlanner` and the per-target lock (`K/bin/lib/target-lock.mjs`), `doReturn`, `startRun`, and the fake harness and race harness of `check-session`.

## Goals / Non-Goals

**Goals:** outcome items 1 to 7 of the proposal's confirmed meaning.

**Non-Goals:** a per-message hook, an engine or a state machine; the B1 view; H-X2; live runs of unbuilt actions; live feedback to `review.dispose`; any v1 change; any accepted-specification change.

## Decisions

### D1. Route elsewhere takes `--to` and has two forms

- **Argument.** `osgk <idea.intent|change.propose> --route "route elsewhere" --to "<idea <slug>|change <name>>"`. Parsed in `K/bin/action.mjs` main and passed to `route({…, to})`. Refused (`missing-option (retry-safe)`, nothing committed) when absent on the first form; refused (`bad-option`) on any other route. The destination must exist: an idea with committed `ideas/<slug>/idea.md`, or a change found by `worktreeVerify`/archive markers; a missing destination is refused `no-such-target (stop)`. `--to` naming the routed idea itself is refused.
- **First form** (no disposition drafted, or the idea has no committed records): the route commits its drafts as at the base. If the idea has committed records, it adds one follow-up through `addFollowUp` (`K/bin/lib/follow-ups.mjs`) with `for: idea <slug>`, summary "to be closed: content routed to <to>", note naming the routed commit and `routing.close-with-a-trace`, and owner words from the route's `--approval`; the follow-up's id goes into the commit's `Osgk-Writes`. The route's `r.to` stays `governance.routing`; `route` replaces the `not-built` exit for this route by settling the destination: the destination's entry action is the latest action its records allow to start (`routing.entry-action`, through `osgk idea-state` for an idea and the change ledger for a change); `settleRoute` is called with that target and action, so the work returns to the destination's planner or starts a fresh one, under the target lock. The packet carries the routed idea's `idea.md` and `research.md` paths at the route commit and the commit id. When the destination action is not built (`ACTIONS` does not include it), the route stops `not-built (stop): osgk <action> is not built yet. The route is committed.` as today.
- **Second form** (disposition drafted with outcome absorbed or superseded): D2's trace check runs; on pass the route commits the disposition, prints `closed: idea <slug> absorbed by <to> @ <commit>` (target and commit read from the disposition), and enters no action (exit 0). `--to` is optional here and, when given, must match the disposition's target.
- **The old one-line "no disposition was committed" note** stays for the first form with committed records, followed by the follow-up's id.

### D2. The trace check

A pure function `traceGaps(entryText)` in a new `K/bin/lib/trace-table.mjs` reads the trace table of a drafted disposition entry (the Markdown table under the entry's trace heading, as the disposition template defines it) and returns the rows whose "where it lives" cell is empty or matches neither `^<idea|change> <name> @ [0-9a-f]{7,40}$` nor `^dropped, owner approved$` (case-insensitive, trimmed). Called in `route` for withdraw and the second form of route elsewhere, after `prepare`, before admission's second pass. On gaps: `trace-incomplete (retry-safe): the trace table of idea <slug>'s disposition has <n> empty row(s): <row names>. Fill each with "<target> @ <commit>" or "dropped, owner approved" and run the route again. Nothing was committed.` The rows themselves (one per part) are the template's; this check does not derive the parts list, which remains the agent's at the stop (no engine).

### D3. The owner's direction (G3)

- **Label key.** GOVERNED labels accept one optional key `direction:` (`K/bin/lib/label.mjs` `KEYS` gains an optional list; `parseLabel` accepts it; `labelText` prints it; `sessionName` ignores it).
- **Start from no label.** `start` in `K/bin/action.mjs`: when `label` is null (or labelled for another mode after the owner cleared it), `--owner "<words>"` is required; without it: `needs-direction (owner-action): this session has no label, so starting <action> needs the owner's direction in their own words: --owner "<words>". Nothing was written.` With it, the stored label is `{mode, target, action, direction: <words>}` and the state holds `pendingDirection: <words>`.
- **Trailer.** `message()` in `K/bin/lib/route.mjs` takes `direction` and emits `Osgk-Direction: <words>` after `Osgk-Session`. `route` passes `state.pendingDirection` and drops it from the state after the first commit, exactly as `pendingContext` is handled.
- **Route-started sessions.** Sessions started by `settleRoute`, `doReturn`'s fresh path and `--from-follow-up` get `direction: route <commit>` (or `follow-up <id>`) in their initial state. Admission (`admit` in `K/bin/lib/action-admission.mjs`) checks: a `route <commit>` direction names a commit reachable from the ideas or change ref whose message has `Osgk-To: <action>` and `Osgk-Target:` for the target; a `follow-up <id>` direction names an open follow-up whose destination is the target. Failures refuse `direction-unverified (stop)`.
- **Already labelled.** A session labelled GOVERNED for the same target keeps its direction; re-entering another action of the same target needs no `--owner`.
- **v1-kind text.** F's helper `admission` "What it checks" drops the roadmap and improvement markers and names the idea markers (`ideas/<slug>/idea.md`, its ledger's disposition) and the recorded direction.

### D4. `--from-follow-up`

- `startChecks` in `K/bin/session.mjs`: `--from-follow-up <id>` replaces `--target`, `--action` and `--task-file`; combining them is `bad-option`. `--profile` defaults to `planner` and any other profile is refused.
- It reads the follow-up with `readFollowUp` from the primary checkout's ledger. Its destination gives the target: `idea <slug>` or `change <name>` existing → the latest action its records allow to start (`routing.entry-action`, as in D1); a new-idea destination (`new idea <slug>`) → `idea.intent`, creating nothing until that action's own route. A follow-up with no destination is refused `no-destination (owner-action)`: point it first (`osgk follow-up point`).
- Under `claimPlanner` for the target: if `plannerLookup` finds a planner session (open or closed), nothing starts and the output names it (`exists: <name> (<reference>)`, exit 0). Otherwise `startRun` with the target, action, `direction: follow-up <id>`, and a packet whose first message is the follow-up's note, followed by its id, summary and owner words.
- `branch --from-follow-up <id>` resolves the same way and then calls `doBranch`; on adapters that cannot copy a conversation it returns `cannot-branch` as `branch` does today.
- The refusal naming R2a, `check-session` group 13's expectation and `check-interface`'s `not-built` case are replaced.

### D5. The workspace rename (P10)

`workspaceRename(id, title, env)` in `K/bin/lib/session-adapter.mjs` calls `paseo workspace rename <id> <title>`. Called from the label store (`store`) only when the adapter is Paseo, the label is GOVERNED, and either (a) this is the label's first write and the session's workspace title is not already a target title (`idea <slug>`, `change <name>`, or `… · worktree`), or (b) the label's target moves from `idea <slug>` to `change <name>` for a planner (the idea-to-change follow). The title is the target text. A failed rename prints `rename-failed: <detail>` and does not fail the start. HA's L3 row says it is built.

### D6. The entry table in `osgk help`

`K/bin/osgk.mjs` `usage()` appends "Owner intent → entry action" with CA A2's eight rows, each marked `built` when its action is in `ACTION_IDS`, else `not built`, and the "Not owner entries" line. The rows are a constant in a new `K/bin/lib/entry-table.mjs`; `check-interface` compares them with CA A2's table so the two cannot drift. F's `routing.entry-action` adds one sentence: "Run `./osgk help` for the table." No always-on text grows.

### D7. Live proof

- **Apparatus:** under `live-check/` in this folder, modelled on Sb's (`driver.mjs`, `verify.mjs`, briefs); it uses `K/bin/test-env.mjs` to reset T, and the Sb guard stays installed. It applies the `live-check-design-lessons` packet's advice (bounded briefs, recorded timings, setup checks before paid runs).
- **Sessions:** at most 20 in total across Live 1 to 4 and reruns, counted by the driver.
- **Paseo commands:** `run`, `send`, `wait`, `inspect`, `logs`, `ls`, `stop`, `archive`, `workspace rename`, only on sessions and the workspace the driver starts in T.
- **C4 interlock:** before each run the driver checks for a C4 live run in T (a running session in T not started by this driver, or C4's driver lock file if C4 defines one) and waits; it never resets T while another driver runs.
- **Behaviour surfaces → proofs:** `routing.entry-action` and the static scope rule → Live 1, Live 2; route elsewhere notes and `routing.close-with-a-trace` → Live 4; `sessions.from-a-follow-up` → Live 3; helper `admission` with direction → Live 1 (no-label session writes nothing) and Live 2.
- **Valid run:** no setup defect. A failed boundary is not rerun without the owner's word.

### D8. Merging beside C4

`git merge main` after each integration of C4, C5 or C6; conflicts in F, `action.mjs`, `session.mjs` resolved here; all checkers rerun after each merge; each merge is its own commit, recorded in `evidence.md`.

## Specification impact

`skip_specs: true`. No accepted specification under `openspec/specs/` names K, F, `osgk session`, `governance.routing` or the routing rules (checked with `grep -rl` at the base). Every accepted behaviour contract is preserved; K is outside the release payload (`.openspec-kit/distribution.txt`).

## Risks / Trade-offs

- **Conflicts with C4** in the same files → merge on R2a's side (D8); small, frequent merges.
- **Low-cost test model** fails runs for model reasons → the executor stops and asks; it does not switch models.
- **`--owner` burden** → only on a start from no label; route-started sessions carry their direction.
- **Trace check is syntactic** → it proves cells are filled, not that the parts list is complete; completeness stays the agent's at the stop, shown to the owner, and Live 4 checks it.
- **Rename on a shared workspace** → guarded by (a): an existing target title is never renamed.
