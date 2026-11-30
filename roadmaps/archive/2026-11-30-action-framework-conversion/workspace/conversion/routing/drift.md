# Drift for the routing conversion (A6a)

Sitting S1, 2026-11-15, Claude Fable 5.2 high. Range: the ledgers' checkpoint `64424a6f` to this change's base `2a15af7a`. Design D4 of change `design-routing-follow-ups-and-focus` sets the method; this file is its record. `conversion/drift/register.md` and the ledgers are not edited.

## Method

1. Every row of `held-rows.md` (384 held, 36 note-only) was read for its Source cell. The file is the part before `#`. A row's start commit is the `T=` commit in its Note, or `64424a6f` when it has none. All 21 `T=` rows name `64424a6f`, so one start commit covers every row.
2. Each distinct file was compared with `git diff 64424a6f 2a15af7a -- <file>`.
3. For each changed file, every held or note-only row that cites it was matched against the file's text at both commits (six-word windows of the Statement). A row whose Statement is found at `64424a6f` and not at `2a15af7a` is marked **stale** below.
4. The focus baseline was compared the same way: `.openspec-kit/pi/package/extensions/index.ts`, its `README.md`, and the managed block in `AGENTS.md`.
5. A new routing statement found in a diff is a row in the **Drift** section of `held-rows.md` (Kind `drift`, rows `DR1` to `DR11`) and is placed like any other row.
6. One unchanged cited source in five was sampled with a named seed and checked.

The review, execute and complete ledgers read the kit later than `64424a6f` (at `9fd9aedd`, `d4fadebb` and `d359e0e3`; `STATUS.md`). All three commits descend from `64424a6f`, so the diff from `64424a6f` covers everything those ledgers could have missed, and more. Where it matters below, the part of a change that came after a ledger's own base is named.

## Counts

- Distinct source files cited by held or note-only rows: **49**.
- Changed between `64424a6f` and `2a15af7a`: **10**. Unchanged: **39**.
- Focus baseline files changed: **3** (`index.ts`, its `README.md`, `AGENTS.md`). `AGENTS.md`'s block is the rendered copy of `.openspec-kit/templates/agents-block.md`, which 36 held rows cite.
- Kit rule and code files changed in the range (`git diff --stat 64424a6f 2a15af7a -- .openspec-kit .agents AGENTS.md openspec/specs`): **24**. The plan expected about 19 changed files that held rows cite. By exact Source path the count is 10. The other 14 are the three focus baseline files and 11 files that no held row cites by path. All 24 are listed below, so nothing in the range is left unread. The difference from 19 is a difference in counting (cited by path, against cited or supporting a cited source), not a missing file.
- Held rows whose cited text changed (stale): **12**, all in the frame ledger.
- New routing statements: **11** (`DR1` to `DR11`).

## Changed sources that held rows cite (10)

### `.openspec-kit/templates/agents-block.md` (36 rows; 2 hunks)

- **¶2, the reminder sentence.** "continue under the qualified current mode/frame reminder" became "continue under the frame confirmed for that message", and `confirm-frame` is run "only when no applicable Governance instructions were supplied for the current owner message". The within-turn reminder is gone from the rules.
  - Stale: frame **R5a** (the reminder as the thing to continue under) and frame **R5b** (the condition for running `confirm-frame`).
  - New statement: `DR1`.
- **¶6, the session bullet.** The offered direct `paseo run` is removed. Every session starts through the helper; a documented limit is reported with the packet; a session on another host is such a limit; the helper's return routes may send to this change's planner or to a work identity's planner.
  - Stale: frame **R9b** (the offered direct run).
  - New statements: `DR2`, `DR3`.
- The other 33 rows that cite this file are unchanged in the source (the Frame Decision Rules, the working-mode guidance, the footer).

### `.openspec-kit/standards/harness-workspaces.md` (10 rows; 123 insertions, 79 deletions)

- **One approval table** ("Who approves which launch") replaces the list of approval sources; the owner's words go in one `--approval` field; `--approval-source`, `--owner-words` and `--handoff` are retired. A non-change launch needs an owner request, a yes, or a plan that names it.
  - Stale: frame **R2311h** and **R2316** (approval by `owner-request`, `offer-yes` or `launch-statement-yes`; "a plan confirmation … never approves it").
  - New statements: `DR4`, `DR5`.
- **Every session through the helper.** The "Offered direct launch" paragraph is removed; a new "Helper limits" section lists the only conditions that stop a launch.
  - Stale: frame **R274**, **R2311c**, **R2324** (the offered direct run, its workspace argument and its cwd check).
  - New statements: `DR2`, `DR3` (the same duty as the agents-block bullet).
- **Change Initiate launched by name** from any checkout (`start --entry osgk-change-initiate --target <name>`).
  - New statement: `DR6`.
- **Work sessions and work returns**: a work identity (`--work-id`), `mark-planner --work-id`, `return --work-id`; the task text may be the agent's, written from the owner's request and labelled so; `--role` or an owner-named pair; `--workspace` for another registered workspace.
  - New statements: `DR7`, `DR8`, `DR9`.
- **Refused and uncertain starts**: correct and rerun up to three calls; a delayed marker check before any rerun after an uncertain start.
  - New statement: `DR10`.
- **Non-change packet wording**: the routing header's `for <improvement|roadmap> <name>` sentence was shortened.
  - Stale in wording only: frame **R2320** (same duty, shorter sentence).
- Unchanged in the source: frame R2311b, R2314, R2317, R2319.
- `--branch-prefix` for a non-governed caller is provisioning mechanics, not routing; no row.
- After the complete ledger's base `d359e0e3`: only the "another host" sentence in "Helper limits" and its neighbours (17 lines).

### `openspec/specs/governed-work/spec.md` (81 rows; 302 insertions, 73 deletions)

The spec carries the same changes as the standard, as requirements.

- Removed: "Agents use the helper first and offer approved direct launches", "Direct launches name the workspace and verify the cwd", "Work launches and unmapped workflows need an owner-named pair".
  - Stale: frame **R2361** (direct launches).
- Changed: launch approval by one owner act from the table; non-change launches also approved by a confirmed plan that names them; the default workspace is the one `local` workspace whose cwd is the primary checkout.
  - Stale: frame **R2359** (the default-workspace sentence) and **R2362** ("Plan confirmation … SHALL NOT approve it").
- Added: "Every session launches through the helper", "Change Initiate launches name their target from any checkout", "Named Initiate launches keep their guards", "Work launches take an owner-named pair or role", "The helper validates the whole call before any effect", "Agents correct and retry a refused launch up to three attempts", "Only close-source and return address sessions the helper did not start", "Work identities label work sessions and their planner", "Work sessions return to their work identity's planner", "Paseo provisioning accepts a caller branch prefix", and two helper-usage requirements.
  - New statements: `DR2` to `DR10` (the same statements as the standard; each Drift row cites both).
- The other 78 rows that cite this file are unchanged in the source. They are the frame, mode, target and entry requirements; no hunk touches them.
- After `d359e0e3`: 14 lines, the "another host" limit.

### `.openspec-kit/bin/session-handoff.mjs` (1 row; 127 insertions, 34 deletions)

- The usage text gains the named Initiate form, `--approval`, `--note`, `--role`, `--workspace`, `--task-source`, `--work-id`, `mark-planner --work-id` and `return`; the call is validated whole before any Paseo command.
- Frame **R2379b** (the non-change form starts a Roadmap Develop or Improvement Capture session): the form still exists; its approval arguments changed (`--approval` in place of `--approval-source … --owner-words … --handoff`). The row's duty stands.
- New statements: none of its own; the helper implements `DR4` to `DR10`.

### `.openspec-kit/standards/operations-and-handoffs.md` (6 rows; 19 insertions, 4 deletions)

- `--eligible-prefix` on `integrate` and `branch-cleanup`; the roadmap-only publication takes its paths from `integrate-paths`, runs from a neutral checkout with a release file, and never substitutes a manual merge or push.
- No hunk touches "Check duplication before creating a target" (frame R452a, R455a, R457a), "Hand off exact state between agents or environments" (frame R2344, R2344b) or the roadmap-content paragraph complete R290 cites. No row is stale.
- New routing statements: none. Publication and cleanup are `command:integrate` and `command:branch-cleanup` matters for A4b's final sweep.
- Unchanged since `d359e0e3`, so the complete ledger read this text.

### `.openspec-kit/standards/review-and-response.md` (7 rows; 2 insertions, 2 deletions)

- The reviewer-dispatch command line takes `--approval`; "never run it again" became the recovery rule of "Owner-approved session launch" step 4.
- No cited row is touched (review R553, R554b, R563b, R576, R588a, R592, R599). No row is stale.
- New statements: none of its own; `DR10` covers the retry rule. This hunk is the one the review ledger's own base `9fd9aedd` already recorded as its only drift (`STATUS.md`).

### `.agents/skills/osgk-change-execute/SKILL.md` (9 rows; 15 insertions, 15 deletions)

- The task start and completion lines are shorter (under 100 characters; a fixed form).
- No cited row is touched (execute R4a, R4d, R5, R16b, R32b, R33b, R51, R64b, R64d). No row is stale.
- New routing statements: none. The progress-line format belongs to `drafts/execute.md` (`do-task`, `verify-units`) and is A4b's sweep. This change is after the execute ledger's base `d4fadebb`.

### `.agents/skills/osgk-change-initiate/SKILL.md` (16 rows; 4 insertions, 3 deletions)

- After the provisioning helper returns, the continuation is launched by name from the current checkout, and the manual continuation is returned only when the result is not `launched`; the `always-ask` yes is passed as `--approval`.
- No cited row is touched. No row is stale.
- New statement: `DR6`.

### `.agents/skills/osgk-roadmap-develop/SKILL.md` (12 rows; 71 insertions, 2 deletions)

- A step 0 inventories merged `roadmap/*`, `improvement/*` and `change/*` branches and asks the owner to release them by exact branch; a new "Publish and clean up" section runs cleanup and publication only through `branch-cleanup`, `integrate-paths` and `integrate`; the return reports every candidate.
- No cited row is touched. No row is stale.
- New routing statements: none. The workflow itself is not carried (M2), and its cleanup and publication are command mechanics for A4b's sweep. One sentence is close to routing and is recorded here so it is not lost: on a review-only entry the release question is "a standalone cleanup approval, not review authority". It states the limit of an approval, which `owner.authority` already carries (an approval covers only what it names).

### `openspec/specs/roadmap-development/spec.md` (10 rows; 52 insertions)

- Four added requirements state the same step 0, cleanup, publication and return as the skill.
- No cited row is touched. No row is stale.
- New routing statements: none, as above.

## The focus baseline (3 files)

### `.openspec-kit/pi/package/extensions/index.ts` (34 lines)

- The within-turn reminder is removed: `reminderSnapshot` became `sourceSnapshot`, `withinTurnReminder` and the candidate-source notice are deleted, and later model requests in a turn get the messages with no reminder appended.
- What remains is the per-owner-message projection of the Governance procedure, the binding checks at each context boundary (source, session, worktree, ancestry, system prompt, native result and receipt), the failure notices, and the action Bash tool. The file still has no handler that blocks a write, an edit or a commit.
- **Effect on the focus design.** Today's hook already injects nothing after the first request of a turn. So the baseline the drafted focus rules replace is narrower than the 2026-11-15 design review described: one Governance packet per owner message, and the session binding. The reserve one-line reminder in `drafts/routing.md` would be injected per owner message, the same moment today's packet is. It is not a return to the removed within-turn reminder.

### `.openspec-kit/pi/package/README.md` (1 line)

- The sentence on later model requests now says they "receive no injected Governance message while qualification passes". Same effect as above.

### `AGENTS.md` (2 lines in the managed block)

- The rendered copy of the two agents-block hunks above (`DR1`, `DR2`, `DR3`). The project-owned introduction did not change.
- **Effect on the focus design.** The static rules already tell the agent to act under "the frame confirmed for that message" and to run `confirm-frame` only when no instructions were supplied. The drafted rule keeps the same shape with a label in place of the supplied instructions.

## Changed kit files that no held row cites by path (11)

Read so that no routing statement is missed. None adds a statement beyond `DR1` to `DR11`.

| File | Change | Effect |
|---|---|---|
| `openspec/specs/agent-action-runtime/spec.md` | Three within-turn reminder requirements removed; "Later requests in a turn receive no injected Governance reminder" added; candidate-source guidance moves to the next owner message | The requirement behind the `index.ts` change. `DR11` records it for the focus baseline. The frame ledger cites `config/agent-actions/governance/procedures/within-turn-reminder.md` (R380, R384a, R387a), which is unchanged but is now "passive, not delivered" |
| `.openspec-kit/docs/governance-confirmation.md` | The same change, as documentation | None beyond `DR11` |
| `.openspec-kit/docs/generated/governance-actions.html` | Generated from the action sources | None |
| `.openspec-kit/lib/session-handoff/paseo.mjs` | The helper's Paseo side: whole-call validation, named Initiate, work identities, `return`, the approval field | Implements `DR4` to `DR10` |
| `.openspec-kit/lib/session-handoff/index.mjs` | `return` added to the operations | Implements `DR8` |
| `.openspec-kit/lib/session-handoff/profiles.mjs` | Project roles resolved for `--role` | Implements `DR9` |
| `.openspec-kit/bin/paseo-workspace.mjs`, `.openspec-kit/lib/governed-workspace.mjs` | `--branch-prefix` | Provisioning mechanics; no routing statement |
| `.openspec-kit/lib/branch-cleanup.mjs`, `.openspec-kit/lib/integrate.mjs` | `--eligible-prefix`; bracket paths | Publication and cleanup mechanics; no routing statement |
| `openspec/specs/default-branch-integration/spec.md` | The same two options as requirements | None |

## New routing statements (the Drift section of `held-rows.md`)

| Row | Topic | Statement in brief | Makes stale |
|---|---|---|---|
| `DR1` | frame | Continue under the frame confirmed for the message; run `confirm-frame` only when no Governance instructions were supplied for the current owner message | frame R5a, R5b |
| `DR2` | owner-messages | Start every session through the helper, including an owner-requested one; on a documented limit, report it and give the owner the packet; never a direct `paseo run` | frame R9b, R274, R2311c, R2324, R2361 |
| `DR3` | owner-messages | A session on another host is a helper limit: report it with the packet and never reach that host through other tools | — |
| `DR4` | owner-messages | Launch approval comes from one owner act in one table, and each act covers only the launches the table gives it; the owner's words are recorded once | frame R2311h, R2316, R2362 |
| `DR5` | owner-messages | When approval words are missing, pass the existing request or recorded approval; ask the owner only for a session the agent starts on its own outside governed work or an established procedure | — |
| `DR6` | entry-action | A Change Initiate continuation is launched by name from any checkout; the manual continuation is returned only when the result is not `launched` | — |
| `DR7` | owner-messages | A work session's task text is the owner's, approved verbatim, or the agent's under an owner request or confirmed plan that covers the launch, labelled as agent-written; shown before launch only when the owner did not ask for that session | — |
| `DR8` | target | A project's own work sessions use a work identity: the planner labels itself, a worker returns to that identity's planner, and only a missing planner with approval starts one fresh planner | — |
| `DR9` | owner-messages | A work launch takes an owner-named pair or a role; governed workflow launches use the configured role without asking; when the choice is unclear, ask once | — |
| `DR10` | owner-messages | A refused start that launched nothing is corrected and rerun under the same approval, up to three calls; after an uncertain start, rerun only after a delayed marker check finds no session | — |
| `DR11` | frame | Later model requests in an owner turn receive no injected Governance reminder; the checks continue and a failed check still delivers its notice | the delivery behind frame R380, R384a and R387a (`within-turn-reminder.md`, now passive) |

Stale rows keep their place in `held-rows.md`. Each is placed with the Drift row that replaces it named in its locator, so the audit can see both.

## Sample of unchanged cited sources

Seed `20261115` (mulberry32; the 39 unchanged files sorted by path; 8 drawn without replacement, one in five rounded up). For each: the blob id at both commits, and every citing row's Statement searched in the file at `2a15af7a`.

| File | Blob at `64424a6f` = at `2a15af7a` | Citing rows | Statements found |
|---|---|---|---|
| `.agents/skills/openspec-explore/SKILL.md` | `8c5d77bf`, equal | 4 | 4 |
| `.agents/skills/openspec-sync-specs/SKILL.md` | `7675f6a4`, equal | 9 | 9 |
| `.agents/skills/openspec-update-change/SKILL.md` | `7eb9df3a`, equal | 29 | 28; change R346 is a section-heading row with no statement |
| `.agents/skills/osgk-change-complete/SKILL.md` | `a5d0af76`, equal | 6 | 6 |
| `.agents/skills/osgk-improvement-capture/SKILL.md` | `f4967f64`, equal | 9 | 9 |
| `.openspec-kit/standards/workflow-rules.md` | `a1685dc7`, equal | 3 | 3 |
| `openspec/specs/governed-review/spec.md` | `472fee3d`, equal | 11 | 11 |
| `openspec/specs/plan-review/spec.md` | `a124113c`, equal | 2 | 2 |

Result: 8 of 8 files identical; 72 of 73 statements found, the one exception being a heading row. No drift in the sample.

## The drift register's `routing-layer` mention

`conversion/drift/register.md` names `routing-layer` in one row, for the archived change `2026-10-29-launch-non-change-governed-sessions`. Its rows are frame R2311b, R2311c, R2311h, R2314, R2316, R2317, R2319, R2320, R2324, R2344b, R2352b, R2359 to R2362 and R2379b, all in the frame table of `held-rows.md`. Step 2 places the register's mention in its own section of `held-rows.md`.
