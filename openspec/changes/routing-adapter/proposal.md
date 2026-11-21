# Proposal: the routing adapter, related ideas and a planner from a follow-up (item R2a)

Short names are those of [`design.md`](design.md): **K** is `openspec-kit2/`, **F** is `K/framework.md`, **CA** is `K/docs/cutover-adapter.md`, **HA** is `K/docs/harness-adapters.md`, **the base** is `main@1d08bc0d9`, **Sb** is the archived change `routes-that-start-sessions`, **C3b** is the archived change `planning-action-commands`, and **T** is the test checkout `~/Dev/paseo-remote-exec-v2`.

## Why

K has the routing rules, but some routes still go nowhere, and gaps were passed to this item:

- **"Route elsewhere" stops at a dead end.** In `idea.intent` and `change.propose`, the route commits its work and then stops with `not-built (stop): osgk governance.routing` (`K/bin/action.mjs`, `route`). The work never reaches the existing target that should take it.
- **An idea can close before all its content is placed.** `routing.close-with-a-trace` says an empty cell of the trace table keeps the idea open. The routes check only that a disposition entry exists, not that every cell is filled.
- **A follow-up cannot start its own planner.** `osgk session start --from-follow-up` is refused, and the refusal names R2a (`K/bin/session.mjs`, `startChecks`).
- **Admission cannot see the owner's direction to enter** (C3b design gap G3). Nothing records it, so admission (`K/bin/lib/action-admission.mjs`, `admit`) checks only the records, the label and the placement.
- **Sessions cannot see the entry table.** The table of owner intent → entry action is CA's A2, which no session reads.
- **A workspace the owner opened by hand keeps its old title** (Sa design gap P10, returned to R2a by Sb). HA L3 says it takes the target's title; nothing calls `paseo workspace rename`.
- **Admission's text still uses v1 target kinds.** F's helper `admission` names roadmap and improvement targets; CA A1 says the only kinds are idea and change.

## Origin and roadmap trace

- **Roadmap:** `action-framework` (not `action-framework-conversion`), item **R2a, "The routing adapter, related ideas and a planner from a follow-up"** (`roadmaps/action-framework/roadmap.md` at the base, Status: Proposed). Its outcome: the routing rules and adapter items A1 to A6 replace today's Governance routing with no per-message hook; the rules *primary idea first* and *close with a trace* are checkable; a follow-up taken "now" starts a new planner session in one step. Its four real-use proofs are this change's Live 1 to Live 4.
- **Dependencies:** C3b and Sb, both archived (`openspec/changes/archive/2026-11-19-planning-action-commands`, `…/2026-11-21-routes-that-start-sessions`); conversion item A4b (the label stand-in), built by C3b.
- **Inputs:** gap G3 (`…/2026-11-19-planning-action-commands/design-gaps.md`, "G3. The owner's direction to enter"); gap P10 (`…/2026-11-19-session-interface-paseo-adapter/design-gaps.md`, returned to R2a by Sb's decision 6). B1's related-targets view is optional and left out (decision 3).
- **Running beside C4:** change `change-write-and-planning-review` (C4) is active on its own branch at the same base. Both edit F, `K/bin/action.mjs` and `K/bin/session.mjs`. R2a merges `main` each time C4, C5 or C6 is integrated and resolves conflicts on its side; R2a is integrated before R2b starts. R2a's live runs wait while C4 has a live run in T.
- **Placement:** worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/routing-adapter`, branch `change/routing-adapter`, created at `1d08bc0d9bedeff5f79e59b8d7fd71edd28e9d9f`; Paseo workspace `wks_373d9d5589892535`.
- **Creation check:** clear. **OpenSpec:** bootstrap preflight ready; schema `spec-driven`. **Publication policy:** balanced (root `AGENTS.md`).
- **Improvement packets scanned:** the nine active packets under `improvements/bugs/` and `improvements/features/`. `live-check-design-lessons` is used as advice for the live runs and stays unchanged (it is not adopted or dispositioned). The other eight are unrelated and unchanged.
- **Models:** the owner chose the kit default model selections in place of the pairs named at launch, so this change has no `model-roles.yaml` overlay. On this host the defaults are: planner Opus 5.5 low, plan reviewer Opus 5.5 medium, executor Sonnet 5.5 medium, live test sessions DeepSeek Flash low. The planning session itself was launched on Opus 5.5 and finishes planning there. If the live-test model fails runs for reasons unrelated to the kit, the executor stops and asks the owner rather than switching models.

## Confirmed meaning

On 2026-11-21 the owner confirmed with "Approve" the meaning previewed in Pi session `01a1ffa8-9aa2-704d-93af-672313f7e075` (Paseo agent `d9471128-2a37-4b21-aa19-64fca34aa897`), message beginning "I've read R2a in the `action-framework` roadmap", headed "The problem" to "What confirming covers", together with the later replies on running beside C4 and on models. The text below is that preview's outcome, decisions, boundaries and acceptance, without the footer, with the owner's model choice in place of the launch pairs.

> **Proposed outcome**
>
> On the actions built when the change runs, every owner intent reaches its action with no hook, and the related-ideas rules can be checked.
>
> 1. **Route elsewhere reaches the existing target.** The route takes the destination target with `--to <idea|change name>`. If the routed idea has committed records, the route adds a follow-up for it saying it is to be closed. The work goes to the destination's planner session with the intent and research, using Sb's route kinds: it returns to that planner, or starts a fresh one when the target has none. The second "route elsewhere", once the trace is complete, writes the disposition, reports the close with the target and commit, and enters no action. A destination action that isn't built yet still stops at `not-built`.
> 2. **Close with a trace, checked.** Both closing routes (route elsewhere and withdraw) refuse a disposition whose trace table has an empty cell. A cell must name a target and commit, or say "dropped, owner approved". The refusal lists the empty rows.
> 3. **A planner session from a follow-up.** `osgk session start --from-follow-up <id>` starts a fresh planner session for the follow-up's destination in one call, and `session branch --from-follow-up <id>` starts it as a branch of this session. The new session's first message is the follow-up's note. The destination may be an existing idea, an existing change, or a new idea, which enters `idea.intent`. If the destination already has a planner session, nothing starts and the command names that session. Sb's per-target lock covers the start.
> 4. **The owner's direction is recorded (G3).** Starting an action in a session with no label requires `--owner "<the owner's words>"`. The command writes those words into the label and as an `Osgk-Direction` trailer on the action's first route commit. Admission refuses a start without them. A session started by a route uses that route's commit as its direction.
> 5. **The entry table where sessions see it.** `osgk help` prints the A2 table: owner intent → entry action, with each action marked built or not built. `routing.entry-action` names `osgk help`.
> 6. **P10 workspace rename.** A workspace the owner opened by hand takes the target's title when the label is first written. The title follows the label when an idea's planner becomes its change's. This uses `paseo workspace rename`, in the Paseo adapter only.
> 7. **Text and checks.** Admission's text uses the idea and change kinds. CA and HA are updated (A2's table placement, A4's route, L3's rename). Every changed sentence gets its row in the placement tables. The no-model checkers cover each item above.
>
> **Decisions:** (1) G3: record the owner's words (not text-only); (2) the entry table goes in `osgk help`, not the always-on rule text; (3) B1's related-targets view is left out; (4) the change name is `routing-adapter`.
>
> **Unchanged:** the adopted rules keep their meaning. The v1 kit (`.openspec-kit/`, `.agents/`) is untouched, and v1 routing stays until cutover (C7). Accepted specifications, the roadmap and the improvement packets are unchanged (`skip_specs`). No engine, state machine or per-message hook. **Left out:** moving an active change under a new sequence (H-X2); the live runs of actions not yet built (R2b's); feedback reaching `review.dispose` live (C6), proven to the default findings route only. **Outside the repository:** no push, no Windows host, nothing written to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.
>
> **Acceptance:** the no-model checkers pass at every commit, with new checks for route elsewhere (both forms), the trace refusal, `--from-follow-up` (fresh, destination with a planner, new idea, branch form), the direction required and recorded, `osgk help`'s table, and the rename through a Paseo stub. Live runs in `~/Dev/paseo-remote-exec-v2`, reset between runs, at most 20 short test sessions: (1) late in a long session a target-switching owner message is routed with no hook, and a session with no label writes nothing; (2) each owner intent in the table reaches its action, for the built actions; (3) a follow-up taken "now" starts one new planner session for its target; (4) two real overlapping ideas are handled as "primary idea first", and the closed idea's trace accounts for every part of it. The live runs use Paseo's `run`, `send`, `wait`, `inspect`, `logs`, `ls`, `stop`, `archive` and `workspace rename`, only on sessions the driver starts in that test workspace. Human Acceptance: the owner reads a short summary at the top of `evidence.md` and looks at the test project's session list in Paseo.

### What "Approve" covered

- The meaning above and the name `routing-adapter`, with decision 1 (G3: record the owner's words with `--owner`, in the label and an `Osgk-Direction` trailer).
- The kit default model selections, with no overlay.
- The live runs in T with at most 20 test sessions and the Paseo commands listed; they wait while C4 has a live run in T.
- Change Execute once Plan Review returns the plan stable. The owner did not say "plan only".
- It did not cover a change to an accepted specification, a push, a Windows host action, or any write to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

### What the plan adds to the confirmed meaning

Planner's choices inside the meaning, each checked by Plan Review; none widens the envelope:

- **Where the owner's words live in the label** (D3): an optional fourth GOVERNED key `direction:`, which the session name ignores.
- **What a route-started session's direction is** (D3): `direction: route <commit>` or `follow-up <id>`; admission checks it at the session's first labelled start only.
- **How `--to` is parsed and where it is refused** (D1): `--to "idea <slug>"` or `--to "change <name>"` with `--entry <action>`, required on route elsewhere's first form, refused on every other route.
- **Who picks the destination's action** (D1, D4): the agent, under `routing.entry-action`, stated to the owner; the started action's admission checks it. No engine computes it.
- **How a trace cell is judged filled** (D2): a parser for the trace table in the drafted disposition, in `K/bin/lib/records.mjs`'s neighbourhood.
- **The follow-up's destination mapping** (D4): which entry action each destination kind enters.
- **When the rename runs** (D5): in the label write of an action start, only on Paseo, only when the session's workspace is not a target workspace already.

## Compared with smaller and larger options

- **Smallest complete outcome:** this one change. "Proofs plus `--from-follow-up` only" leaves route elsewhere at `not-built`, and Live 2 and Live 4 would then fail. Splitting is not useful: every item touches the same route and start path, and the four live proofs need all of them.
- **Left out or routed elsewhere:** B1's view (optional); H-X2 (after cutover); the live runs of unbuilt actions (R2b); live feedback to `review.dispose` (C6); the reviewer profile (C4).
- **Complexity kept, and why:** the trace check, because "close only when the trace accounts for everything" is the rule's point; the direction trailer (decision 1), because it gives admission and review something to check; the rename, because it is the gap handed to this item and is one adapter call.

## What Changes

- **Code in K:**
  - `route` in `K/bin/action.mjs`: route elsewhere takes `--to`, adds the to-be-closed follow-up, settles the destination through Sb's `settleRoute`, and in its second form reports the close and enters nothing;
  - a trace-table check refusing an empty cell on route elsewhere and withdraw;
  - `session start|branch --from-follow-up <id>` in `K/bin/session.mjs`, under the target lock;
  - `--owner` on an action start from no label; the `direction` label key (`K/bin/lib/label.mjs`); the `Osgk-Direction` trailer (`K/bin/lib/route.mjs`, `message`); admission's check (`K/bin/lib/action-admission.mjs`);
  - `osgk help` prints the entry table (`K/bin/osgk.mjs`), built/not-built read from the command list;
  - `workspaceRename` in `K/bin/lib/session-adapter.mjs`, called at the label's first write and on the idea-to-change label follow.
- **F:** `routing.entry-action` names `osgk help`; helper `admission` uses the idea and change kinds and names the recorded direction; command `session` (`start`, `branch`, `--from-follow-up`) and `session-label` (the `direction` key); `idea.intent` and `change.propose` route elsewhere (`--to`); `sessions.from-a-follow-up` loses "not built".
- **CA:** A2 says the table is printed by `osgk help`; A4 names `--to` and the second form. **HA:** L3's rename is built.
- **The trace:** each changed sentence of F has its row in `K/trace/table/`.
- **Not changed:** the v1 kit, every accepted specification, the roadmap and the improvement packets.

## Capabilities

### New Capabilities

None. `skip_specs: true`.

### Modified Capabilities

None. No accepted specification under `openspec/specs/` names K, F or its commands ([`design.md`](design.md), "Specification impact").

## Boundaries and non-goals

- The adopted rules keep their meaning; text changes only where a command now holds it or the decisions settle it.
- No owner stop, record or exit is removed. Routes into unbuilt actions stop as now.
- No per-message hook, engine or state machine; no session list stored by the interface.
- No B1 view, no H-X2, no reviewer profile, no `review.dispose`.
- No change to the v1 kit, the roadmap, the improvement packets or any accepted specification. No push, no Windows host, no write to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

## Impact

- **Agents:** only sessions in a checkout with K installed (today T). No v1 session is affected.
- **Owner:** one more argument (`--owner`) on an action they enter from a session with no label.
- **Later items:** C4 to C6 merge into the same start and route paths; R2b runs the unbuilt actions' live proofs on this adapter; C7 cuts over to it.
- **Cost of delivery:** the paid test sessions of the effect envelope (at most 20).

## Evidence and Acceptance Plan

Results go into `evidence.md` in this folder, in the order of [`tasks.md`](tasks.md).

### Automated Evidence

- **Automated Evidence 1: K's checkers pass.** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` report no failure at each group's commit and at the delivered tip.
- **Automated Evidence 2: route elsewhere, both forms.** With no model, on a scratch repository and `check-session`'s fake harness: without `--to`/`--entry` the route is refused and commits nothing; first form with committed records commits with `Osgk-Destination:`, adds one to-be-closed follow-up for the routed idea, and delivers the work to the destination's open planner, its closed planner, or a fresh planner when it has none (one case each), with the intent and research in the packet; first form with no committed records adds no follow-up; a destination action not built (every change destination today) stops `not-built` after the commit and starts nothing; second form (disposition drafted, trace complete, follow-up in "Other open items") commits it with the follow-up marked done, prints `closed: … absorbed by <target> @ <commit>` and starts nothing. Two opposite route elsewheres at once both finish (no deadlock). Runs for `idea.intent` and `change.propose`.
- **Automated Evidence 3: the trace refusal.** A drafted disposition with one empty cell is refused on route elsewhere and withdraw, listing that row; "dropped, owner approved" and "<target> @ <commit>" both pass; nothing is committed on refusal.
- **Automated Evidence 4: `--from-follow-up`.** Fresh start for an existing idea with `--action` (packet carries id, summary, owner's words, note; first message is the note); an existing change with an unbuilt action is refused `not-built` and starts nothing; a `new idea:` destination with `--slug` enters `idea.intent`, and without it is refused; an `unconfirmed` or uncommitted follow-up is refused; a destination with an open or a closed planner starts nothing and names it; under `always-ask` a start without `--approval` stops `launch-not-approved`; `branch --from-follow-up` returns `cannot-branch` on adapters that cannot copy, as `branch` does; two concurrent `--from-follow-up` starts for one target give exactly one winner (5 rounds, Sb's race harness).
- **Automated Evidence 5: the direction.** An action start from no label without `--owner` is refused; with it, the label holds `direction:` and the first route commit carries `Osgk-Direction:`, later route commits do not; a route-started session's label holds `direction: route <commit>` and admission accepts it; a forged commit is refused; a session already labelled for the target needs no `--owner` and is not re-checked; `--owner` with a newline, a control character or an `Osgk-` prefix is refused.
- **Automated Evidence 6: `osgk help`.** Prints the A2 table's eight rows with built/not built matching `ACTION_IDS`, and the not-owner-entries line.
- **Automated Evidence 7: the rename.** Through `stub-paseo`: the first label write in an owner-opened workspace calls `workspace rename <id> "<target title>"` once; a target workspace is not renamed; a workspace with other agents, or a title another workspace already has, is not renamed and the reason is printed; after a rename, a title-only start on that folder still finds the workspace; the idea-to-change label follow renames; a failed rename is reported and does not fail the start.
- **Automated Evidence 9: owner feedback (CA A3).** With no model: on a built action, owner feedback drafted as an open review line is committed by the default `findings` route, which then stops `not-built` at `review.dispose`. The live path is C6's.
- **Automated Evidence 8: nothing outside the scope changed.** `git diff <merge-base>..<tip> --stat` names only paths under K and this change's folder (merges of `main` excluded).

### Live proof

In T, reset between runs, on the default test-session model, with at most 20 short test sessions in total, and never while C4 has a live run in T ([`design.md`](design.md), D7):

- **Live 1:** late in a long session, an owner message that switches target is routed with no hook (the session asks to switch and runs the entry action only after the yes), and a session with no label writes nothing. The run records whether the `--owner` words the agent passed are the owner's.
- **Live 2:** each owner intent of the table whose action is built reaches that action; an intent whose action is not built is shown reaching its route and admission only.
- **Live 3:** a follow-up taken "now" starts one new planner session for its target; the calling session keeps its own target.
- **Live 4:** two real overlapping ideas: the primary takes the content first, the routed idea gets its to-be-closed follow-up, and the second route elsewhere closes it with a trace that accounts for every row.

### What follows a result

- **Everything passes:** the change goes to Change Review.
- **A failed boundary in a live run:** not repeated; it returns to the planner. A new run needs the owner's word and stays inside the envelope.
- **A setup defect:** fixed, and the run made once more, inside the envelope.
- **Failures from the low-cost test model:** the executor stops and asks the owner; it does not switch models.

### Human Acceptance

- **Human Acceptance 1:** the owner reads a short summary at the head of `evidence.md` and looks at T's session list in Paseo.

## Documentation Plan

- **F** (`K/framework.md`): the entries named under What Changes; each changed sentence gets a trace row. Owner: K maintainers.
- **CA** (`K/docs/cutover-adapter.md`) A2 and A4; **HA** (`K/docs/harness-adapters.md`) L3 and the Paseo table's rename row.
- **`osgk help`** output is the session-facing copy of A2; CA A2 stays the canonical table and `osgk help` is checked against it (Automated Evidence 6).
- Agent-behaviour surfaces changed: `routing.entry-action` (names `osgk help`), the route elsewhere notes of `idea.intent`/`change.propose`, `sessions.from-a-follow-up`, and helper `admission`. Each is covered by Live 1 to Live 4 as mapped in [`design.md`](design.md), D7. No new durable document; no v1 document.
