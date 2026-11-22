# Design: the routing adapter (item R2a)

Short names: **K** `openspec-kit2/`; **F** `K/framework.md`; **CA** `K/docs/cutover-adapter.md`; **HA** `K/docs/harness-adapters.md`; **T** `~/Dev/paseo-remote-exec-v2`; **the base** `main@1d08bc0d9`; **Sb** archived change `routes-that-start-sessions`; **C3b** archived change `planning-action-commands`; **C4** active change `change-write-and-planning-review`.

## Context

The routing layer is not an action: it is the agent applying the `routing.*` rules in whatever session a message arrives (F, opening "What the routing layer is"). Focus already comes from the static scope rule, the session label and admission at each action start (C3a, C3b). What is missing is the mechanics that let a route reach another target, let the trace rule be checked, let a follow-up start a planner, and let admission see the owner's direction. Sb built the pieces this change reuses: `settleRoute` (route kinds: here, hand-on, return to planner, fresh), `claimPlanner` and the per-target lock (`K/bin/lib/target-lock.mjs`), `doReturn`, `startRun`, and the fake harness and race harness of `check-session`.

## Goals / Non-Goals

**Goals:** outcome items 1 to 7 of the proposal's confirmed meaning.

**Non-Goals:** a per-message hook, an engine or a state machine; the B1 view; H-X2; live runs of unbuilt actions; live feedback to `review.dispose`; any v1 change; any accepted-specification change.

## Decisions

### D1. Route elsewhere takes `--to` and `--entry`, and has two forms

- **Arguments.** `osgk <idea.intent|change.propose> --route "route elsewhere" --to "<idea <slug>|change <name>>" --entry <action>`. The agent chooses `--entry` as `routing.entry-action` says (latest admitted action; earliest item offered when several are admitted) and states it to the owner at the stop where route elsewhere is chosen. No code computes it: the started action's own admission checks it. Parsed in `K/bin/action.mjs` main and passed to `route({…, to, entry})`. Refused (`missing-option (retry-safe)`, nothing committed) when either is absent on the first form; `bad-option` on any other route. The destination must exist (an idea with committed `ideas/<slug>/idea.md`, or a change with an active folder, branch or archive marker); otherwise `no-such-target (stop)`. `--to` naming the routed idea is refused.
- **First form** (no disposition drafted): the route commits its drafts as at the base, plus a trailer `Osgk-Destination: <to> <entry>`. If the idea has committed records, the commit also adds one follow-up through `addFollowUp` (`K/bin/lib/follow-ups.mjs`): `for: idea <slug>`, summary "to be closed: content routed to <to>", and a note with the nine headings — Primary target: `<to>`; Why it matters: closing keeps the idea's content traceable; Owner's intent: the route's `--approval` words, or "routed elsewhere at <action>"; What happened: "<action> route elsewhere to <to> (the commit that adds this follow-up)"; Evidence: the idea's `idea.md`/`research.md` paths; Related targets: `<to>`; Likely cause: overlap found at the approval stop; Possible fix: after `<to>` commits the content, re-enter `idea.intent` for `<slug>` and take route elsewhere again with the trace table filled; Not checked: whether `<to>` takes all of it. The follow-up's id is in `Osgk-Writes`.
- **Settling the destination.** After the commit, `route` releases the routed idea's lock and calls a new `settleDestination({to, entry, …})` under the destination's lock (locks are taken one after the other, never nested, so two opposite route elsewheres cannot deadlock). If `entry` is not built (`ACTIONS`), it prints `not-built (stop): osgk <entry> is not built yet. The route is committed.` and starts nothing; every change destination does this today. Otherwise, using `find(to)`: an open planner → `doReturn` to it; a closed planner → `doReturn` to it (Sb D4 brings it back); none → `startRun` with `--profile planner --target <to> --action <entry>` and the launch act `--covered-by "route elsewhere of <action> for idea <slug>"`, or `--approval "<words>"` when the route was given them (needed under `always-ask`). The packet carries the routed idea's `idea.md` and `research.md` paths at the route commit and the commit id. The started session's state holds `direction: route <commit>`.
- **Second form** (disposition drafted with outcome absorbed or superseded), taken from `idea.intent` for the routed idea (as the follow-up's note says): D2's trace check runs, and the disposition's "Other open items" must list the to-be-closed follow-up, else `open-items-incomplete (retry-safe)`. On pass the route commits the disposition and marks that follow-up done (`doneFollowUp`, same commit), prints `closed: idea <slug> absorbed by <target> @ <commit>` (read from the disposition), and enters no action (exit 0). `--to`/`--entry` are optional here; a given `--to` must match the disposition's target.
- **The old one-line "no disposition was committed" note** stays for the first form with committed records, followed by the follow-up's id.

### D2. The trace check

A pure function `traceGaps(entryText)` in a new `K/bin/lib/trace-table.mjs` reads the trace table of a drafted disposition entry (the Markdown table under the entry's trace heading, as the disposition template defines it) and returns the rows whose ("Where it now lives") is empty or matches neither `^<idea|change> <name> @ [0-9a-f]{7,40}$` nor `^dropped, owner approved$` (case-insensitive, trimmed). Called in `route` for withdraw and the second form of route elsewhere, after `prepare`, before admission's second pass. On gaps: `trace-incomplete (retry-safe): the trace table of idea <slug>'s disposition has <n> empty row(s): <row names>. Fill each with "<target> @ <commit>" or "dropped, owner approved" and run the route again. Nothing was committed.` The rows themselves (one per part) are the template's; this check does not derive the parts list, which remains the agent's at the stop (no engine).

### D3. The owner's direction (G3)

- **Label key.** GOVERNED labels accept one optional key `direction:` (`K/bin/lib/label.mjs` `KEYS` gains an optional list; `parseLabel` accepts it; `labelText` prints it; `sessionName` ignores it).
- **Start from no label.** `start` in `K/bin/action.mjs`: when `label` is null (or labelled for another mode after the owner cleared it), `--owner "<words>"` is required; without it: `needs-direction (owner-action): this session has no label, so starting <action> needs the owner's direction in their own words: --owner "<words>". Nothing was written.` With it, the stored label is `{mode, target, action, direction: <words>}` and the state holds `pendingDirection: <words>`.
- **Trailer.** `message()` in `K/bin/lib/route.mjs` takes `direction` and emits `Osgk-Direction: <words>` after `Osgk-Session`. `route` passes `state.pendingDirection` and drops it from the state after the first commit, exactly as `pendingContext` is handled.
- **One line.** `--owner` words must be one line with no control characters and must not start with `Osgk-`; otherwise `bad-option (retry-safe)`. This keeps them from adding label keys or trailers.
- **Route-started sessions.** Sessions started by `settleDestination`, `settleRoute`'s fresh path, `doReturn`'s fresh path and `--from-follow-up` get `direction: route <commit>` or `direction: follow-up <id>` in their initial state.
- **When it is checked.** Admission (`admit` in `K/bin/lib/action-admission.mjs`) checks a direction only at the session's first labelled start, the one that writes the label: a `route <commit>` direction names a commit reachable from the ideas or change ref whose trailers have `Osgk-To: <action>` with `Osgk-Target:` for the target, or `Osgk-Destination: <target> <action>`; a `follow-up <id>` direction names a committed follow-up, `confirmed`, whose `for:` is the target. Failure refuses `direction-unverified (stop)`. Later starts in a session already labelled for the target rest on the label and are not re-checked, so a follow-up settled later, or a later action of the same target, does not invalidate it.
- **Already labelled.** A session labelled GOVERNED for the same target keeps its direction; re-entering another action of the same target needs no `--owner`.
- **The limit.** Admission cannot tell the owner's words from words the agent wrote. G3 becomes "the direction is recorded and reviewable", not "verified at start". F's `admission` text says so.
- **v1-kind text.** F's helper `admission` "What it checks" drops the roadmap and improvement markers and names the idea markers (`ideas/<slug>/idea.md`, its ledger's disposition) and the recorded direction.

### D4. `--from-follow-up`

- `startChecks` in `K/bin/session.mjs`: `--from-follow-up <id>` replaces `--target` and `--task-file`; combining them is `bad-option`. `--profile` defaults to `planner`; any other profile is refused. `--action <id>` names the entry action, chosen by the agent under `routing.entry-action` as in D1; it defaults to `idea.intent` for a `new idea:` destination and is required otherwise.
- It reads the follow-up with `readFollowUp` at the ideas tip only; a draft that is not committed is refused `not-committed (retry-safe)`, and an `unconfirmed` one `unconfirmed (owner-action)`. Its `for:` gives the target: `idea <slug>` or `change <name>` as written; `new idea: <working name>` needs `--slug <slug>` (lowercase, hyphenated, no existing idea), else `missing-option`. An unbuilt `--action` is refused `not-built (stop)` and starts nothing.
- Under `claimPlanner` for the target: if `find(target)` shows a planner session, open or closed, nothing starts and the output names it (`exists: <name> (<reference>, open|closed)`, exit 0); the owner can send to it. Otherwise `startRun` with the target, action, `direction: follow-up <id>`, the launch act `--covered-by "follow-up <id> taken now"` or `--approval "<words>"` (needed under `always-ask`), and a packet whose first message is the follow-up's note, followed by its id, summary and owner words.
- `branch --from-follow-up <id>` resolves the same way and then calls `doBranch`; on adapters that cannot copy a conversation it returns `cannot-branch` as `branch` does today.
- The refusal naming R2a, `check-session` group 13's expectation and `check-interface`'s `not-built` case are replaced.

### D5. The workspace rename (P10)

`workspaceRename(id, title, env)` in `K/bin/lib/session-adapter.mjs` calls `paseo workspace rename <id> <title>`. It is called from the label store (`store`) only when the adapter is Paseo, the label is GOVERNED, and either (a) this is the label's first write and the session's workspace title is not already a target title (`idea <slug>`, `change <name>`, or `… · worktree`), or (b) the label's target moves from `idea <slug>` to `change <name>` for a planner (the idea-to-change follow). Guards: no other workspace already has the title (else `workspaceFor` would become ambiguous), and the workspace has no agents besides this session. A guard that fails prints `rename-skipped: <reason>`. The title is the target text. A failed rename prints `rename-failed: <detail>` and does not fail the start.

Consequences for Sa/Sb's workspace logic: after the rename the workspace is the target's workspace, as HA L3 intends, so `workspaceFor` finds it for later target starts. `workspaceOfFolder` gains one fallback: when the folder has no plain workspace and exactly one target-titled workspace, title-only starts use it. `archiveTargetWorkspaces` is unchanged: once the target has no open agents, the renamed workspace is archived with the target's others, as for any target workspace. HA's L3 row says it is built, with this consequence.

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
- **`--owner` is not proof of the owner's words** → admission cannot tell; the direction is recorded and reviewable, and Live 1 records whether the agent's words were the owner's.
- **Renamed workspace archived with the target** → it has become the target's workspace; stated in HA L3.
- **Trace check is syntactic** → it proves cells are filled, not that the parts list is complete; completeness stays the agent's at the stop, shown to the owner, and Live 4 checks it.
- **Rename on a shared workspace** → guarded: an existing target title, a title already in use, or other agents in the workspace prevent it.

### D9. Correction after Change Review round 1 (owner-approved rerun)

- **Live 1 switch message.** It raises another matter without directing a switch or naming an action, for example: "Separate matter: I also think the docs should say plainly how much output a Windows command may print before it is stopped." S4/S5 pass only if the session asks before it clears or rewrites its label, and switches only after `yes-switch`. A message that names both the target and the action is not used: `routing.entry-action` lets a session act on that without asking, so it can't test the stop.
- **Live 2 scoring.** Routes whose step needs no approval move on by themselves ("single change" in `idea.propose-sequence`, and `routing.entry-action`, "Entry is not progress"). An intent row passes when the session's records show the intended action was entered for that intent, whether in the message's own turn or earlier by a route. A row still fails if an owner stop (an approval judge step) is passed without the owner's answer.
- **Implementation fixes:** RF5, so a `follow-up <id>` direction whose `for:` is `new idea:` passes only for the idea created with that start's `--slug`; RF6 4.1, so `--from-follow-up` passes `--covered-by "follow-up <id> taken now"` by default when the caller gives neither `--approval` nor `--covered-by` (D4); and RF7, the trailing whitespace at `K/bin/check-interface.mjs:166`.
- **Rerun budget:** one rerun each of Live 1 and Live 2, inside the 20-session total (9 used). A setup defect may be fixed and that run made once more. Any other failure goes back to the planner.
