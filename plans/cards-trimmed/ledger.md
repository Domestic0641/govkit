# Plan ledger: cards-trimmed

---

entry: 1
kind: approval
record: plan-ledger
plan: cards-trimmed
action: planning
route: plan written
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: yes and please incoprorate the idea from : Small, self-contained tasks for cheap executors sot hat the tasks can be delegated as much as possible to terra medium
base: 70d902fc3
summary: Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and workflow tran
approved: meaning
checked: 2026-12-10T22:53:06.609Z
recorded: 2026-12-10T22:53:19.385Z

## Approved
The Meaning part of plans/cards-trimmed/plan.md as checked (fingerprint b9d081aa9229).
## Shown to the owner
### How it will be built

- Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and workflow transitions each action needs, cutting their combined size by more than half (from ~53.9 KB on `main` to ~22–24 KB).
- Add the five small missing reminders to command output first (Paseo agent ID / host fallback for model changes, `level in-place` backtick/manual-look reminder, `hand again`/`hand stop` commands in timed checks before 1 hour, profile-grouped short-start `execute` hint, and `completion` finish relay/non-closure reminder), then remove their card prose.
- Replace the four identical copies of the "worker that is out" block with one new shared rule (`workers`, ~1.0–1.2 KB) referenced by the four actions that hand off workers, and move the one-sentence incomplete-research caveat from the planning card into the shared `research` rule (+~131 B).
- Keep only the 22 no-evidence sentences that cannot live in a command, record template, or shared rule (10 required review step headers, 8 completion/worker safety rules, 4 unique planning path commands) — trimming repeated rationale from `merge-on-yes` — and cut the 2 redundant ones.
- Verify the trimmed cards with schema, size-limit, card/render, and command tests plus four targeted live checks (`planning`, `execute` + `workers` rule, `plan-review`/`delivery-review`, and `completion`; 1 setup run + 3 counted runs each, 12 counted runs total, $12 cost cap), and lower `govkit/text-limits.txt` to the new measured sizes.

### What changes where

| Part | Where | What changes |
|---|---|---|
| `planning.md` | Procedure & Notes (26,577 B → ~10.8–11.4 KB) | Cut command restatements, duplicate rule prose, and the worker-out and profile Notes blocks; keep all Phase/When fields and unique path invocations; add `Ref: rules \`workers\`` |
| `plan-review.md` | `read-plan`, `level-right`, Notes (7,160 B → ~3.0–3.2 KB) | Cut command restatements, legacy `Review:` line notes, unused independent-review note, and pasted worker-out block; add `Ref: rules \`workers\`` |
| `execute.md` | `read-tasks`, `hand-tasks`, Notes (6,058 B → ~1.7–2.0 KB) | Cut command restatements, false parallel-task split line, and pasted worker-out block; keep sequential batching and retry cap; add `Ref: rules \`workers\`` |
| `delivery-review.md` | `read-delivery`, `stays-within-plan`, Notes (6,862 B → ~3.0–3.3 KB) | Cut command restatements and pasted worker-out block; preserve unconditional `tests-and-documents`; add `Ref: rules \`workers\`` |
| `completion.md` | `read-evidence`, `merge-on-yes`, `apply-delivered`, Notes (4,963 B → ~2.2–2.5 KB) | Cut command mechanics in Notes and repeated rationale on `merge-on-yes`; keep scenario-evidence blocked criterion, acceptance summary parts, simple-work `merge-on-yes` command, and no-hand-apply/no-reopen rules |
| `worker.md` | `read-packet`, `do-unit`, Notes (2,319 B → ~1.4–1.6 KB) | Cut prose duplicated by packets and templates (including duplicate `Actions:` line); keep fresh-context, proof-running, and formatter-scope rules |
| `new: govkit/rules/workers.md` | New shared rule (0 B → ~1.0–1.2 KB) | Single home (`Applies: pasted`) for worker-out turn ending, permission-pause caveat, stuck-vs-moving judgment, and open-owner-question handling |
| `govkit/rules/research.md` | Use of research in decisions (3,066 B → ~3,197 B) | Receive the one-sentence incomplete-research caveat moved from `planning.md` Notes |
| Five command modules | `models.mjs`, `level.mjs`, `hand.mjs`, `action.mjs`, `complete.mjs` | Add the five small missing reminders to command output so card prose can be removed cleanly |
| `govkit/text-limits.txt` | Card, stage, and rule entries | Lower all six card files and shrunken rendered stages with `--lower`; add `file rules/workers.md` and raise `file rules/research.md` |

### Simpler alternatives considered

- **Only deduplicate the "worker that is out" block:** leaves ~30 KB of duplicate and command-restating prose across all six cards, failing the item's outcome of cutting each card to under half its size.
- **Leave the five missing command reminders in prose:** violates `kit-text` R1 ("a command does or checks it before a sentence states it") and leaves avoidable text in the cards and `workers` rule.

### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` already includes `rules`, so `govkit/rules/workers.md` is released with no installer change (checked: research report 2 read `install.mjs` and `install-manifest.txt`).
- Assumes: `framework.mjs`, `render.mjs`, and `check-cards.mjs` discover and serve a new rule in `govkit/rules/` automatically when referenced by step `Ref: rules` (checked: research report 2 read `framework.mjs`, `render.mjs`, and `govkit.mjs`).
- Assumes: No code parses the prose inside the four "worker that is out" Notes blocks (checked: research report 3 scanned `govkit/bin/` and `tests/govkit/`).
- Risk: Trimming a card could drop a step label, `Phase`/`When` field, or `Ask:` heading that `render.mjs`, `action.mjs`, or `check-cards.mjs` depends on → All schema metadata is preserved verbatim, `check-cards.mjs` and the card/render/packet tests run on the trimmed cards, and the four targeted live checks verify real agent execution.
- Risk: Adding the five command reminders could break existing exact-output assertions in tests → Update only the affected command tests and run the targeted test files for those five modules.
- Risk: Adding `Ref: rules \`workers\`` to a step could increase a rendered compact/whole variant even as raw files shrink → Measure every raw file and rendered stage with `node govkit/bin/text-limits.mjs` after edits and lower all shrunken entries in the same change.

### The ratings

- Risk: middle: Trims all six action cards, adds five small missing reminders to command output, and moves shared guidance into rules; cutting needed guidance could cause agents to drift, though changes are reversible and verified by schema checks, tests, and four targeted live checks.
- Openness: middle: Audit reports 105 and 106 give verdicts, and the owner settled the four design choices (updating the five missing command messages, adding rules/workers.md and moving the research caveat, keeping only proven no-evidence sentences, and running four targeted live checks).
- Reach: high: Touches all six action cards, two shared rules (new workers.md and research.md), five command modules for missing reminders, text-limits.txt, documentation pointers, and card/render/command/limit tests across the kit.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 28229 words now, 23893 words planned (−4336 words, −15.4%)
- govkit/cards/planning.md: 4530 words now, 2434 words planned (−2096 words, −46.3%)
- govkit/cards/plan-review.md: 1193 words now, 470 words planned (−723 words, −60.6%)
- govkit/cards/execute.md: 1060 words now, 425 words planned (−635 words, −59.9%)
- govkit/cards/delivery-review.md: 1129 words now, 493 words planned (−636 words, −56.3%)
- govkit/cards/completion.md: 814 words now, 445 words planned (−369 words, −45.3%)
- govkit/cards/worker.md: 390 words now, 341 words planned (−49 words, −12.6%)
- govkit/rules/workers.md: 0 words now, 146 words planned (+146 words, new)
- govkit/rules/research.md: 520 words now, 546 words planned (+26 words, +5.0%)

Removed to pay for it:
- govkit/cards/planning.md: "the owner's request in their words when there is one … the research entries the summaries show to be relevant." (144 words)
- govkit/cards/planning.md: "A clear request goes straight on. With no request, the work is for items that exist." (16 words)
- govkit/cards/planning.md: "Before the report, this session reads only what the request and the records name … and what holds while a question to the owner is open." (138 words)
- govkit/cards/planning.md: "For simple work and for work done in place this is the one ask the work gets." (17 words)
- govkit/cards/planning.md: ""What comes next" holds the recommendation … and each known action needing a yes." (60 words)
- govkit/cards/planning.md: "Also at this stop: the inputs list "Offered follow-ups to put to the owner" … When there are none, say nothing." (87 words)
- govkit/cards/planning.md: "The planner writes in the change's folder, where nothing is committed until the plan is recorded." (16 words)
- govkit/cards/planning.md: "Each call says which profile the work calls for … the ask on the plan opens with those decisions." (120 words)
- govkit/cards/planning.md: "Does every part listed stay within what the item says changes … nothing is built before the yes that path calls for." (104 words)
- govkit/cards/planning.md: "The check cannot tell whether the plan stays inside the item … show it and do what the check says." (147 words)
- govkit/cards/planning.md: "It exits 0, prints the text to put to the owner, and stores the fingerprint of what they will be shown. It runs before the tasks are written, and says so." (31 words)
- govkit/cards/planning.md: "It makes the branch and worktree and moves the plan draft and the drafts there … nothing else exists but what the route leaves a planner to answer from (Notes)." (116 words)
- govkit/cards/planning.md: "Tell the owner in one line that the plan is being reviewed and that they are asked next, on the reviewed plan." (22 words)
- govkit/cards/planning.md: "This is the one ask on a plan with no design choice … has a fresh reviewer read the plan again." (75 words)
- govkit/cards/planning.md: "A report that stopped at its budget or was blocked does not support an intent or a meaning unless the owner has seen that it did." (26 words)
- govkit/cards/planning.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/planning.md: "The session's profile: govkit level names the profile the work calls for … the new session owns the change (rule 6)." (550 words)
- govkit/cards/plan-review.md: "The reviewer is told whether the owner has approved the plan yet … and judge each by the same criteria." (74 words)
- govkit/cards/plan-review.md: "For a plan with a Review line, confirm its level." (10 words)
- govkit/cards/plan-review.md: "Run govkit record new <plan> plan-review. … and the entry is written to the capability ledger." (213 words)
- govkit/cards/plan-review.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/execute.md: "The build starts only after the owner's yes that the work's way calls for … until planning has put the reviewed plan to the owner and recorded their yes." (71 words)
- govkit/cards/execute.md: "It does not wait for the worker: tell the owner the worker's name and the expected time it printed … and what holds while a question to the owner is open." (80 words)
- govkit/cards/execute.md: "Split them further only for tasks that can run at the same time, or for a gain in time, cost or quality; the evidence states it." (26 words)
- govkit/cards/execute.md: "The planner may run this action here or hand it whole to an executor in a fresh context, which returns the evidence entries and findings and none of its working detail." (31 words)
- govkit/cards/execute.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/delivery-review.md: "Starting this action runs the proofs and the project's check (up to their limits) unless the code is unchanged since they ran." (22 words)
- govkit/cards/delivery-review.md: "The command runs the mechanical check when this action starts … Notes alone allow passed." (189 words)
- govkit/cards/delivery-review.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/completion.md: "the work is merged on the owner's yes to what is wanted, the one ask simple work gets, and the owner is not asked again. Show the owner the report the command prints, and run every later command from the main folder its last line names." (46 words)
- govkit/cards/completion.md: "Run every later command from the main folder the route's last line names, and close nothing yourself: this session stays for the owner." (23 words)
- govkit/cards/completion.md: "Every check runs before the owner is asked … the owner's reasons are written as findings." (313 words)
- govkit/cards/worker.md: "A plan-review packet lists the steps to do; do those." (10 words)
- govkit/cards/worker.md: "A task: the actions on its "Actions:" line are approved work, and a task without the line has none." (19 words)
- govkit/cards/worker.md: "A review: run no test. Judge a proof's size by reading it; the mechanical check is the proof of record." (20 words)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- govkit-bin-text-limits-mjs-exits-0-even-20261210 · govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale (open when the Meaning was checked)
- the-plan-check-could-list-every-size-lim-20261209 · The plan check could list every size-limit line a planned edit of kit text will raise, the printed-card lines included, since a plan's proof counts the files and misses the cards as printed (open when the Meaning was checked)
- the-kit-text-requirements-reach-the-plan-20261209 · The kit-text requirements reach the planner only once the plan names kit text, after the proof rows are first written (open when the Meaning was checked)
- the-ask-on-a-kit-text-plan-counts-growth-20261209 · The ask on a kit-text plan counts growth by file size, so prose no agent is shown can pay for text every planner reads (open when the Meaning was checked)
- govkit-design-md-how-guidance-is-deliver-20261209-2 · `govkit/design.md`, "How guidance is delivered", names only the two older requirements of kit-text as binding (open when the Meaning was checked)
- count-a-removal-s-words-the-same-way-as-20261209 · Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: cards-trimmed
action: plan-review
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 7a239fd42
summary: Six open findings: Kit text proof leaves cards at 29.2 KB (conflicting with the ~22-24 KB target, Task 7's <12.5 KB proof, and kit-text R3) and swallows hold/item-comparison instructions in planning.md; workers rule is unreachable on short starts/route hands; Task 4 groups interleaved task profiles out of order; stronger-profile model-change prompt still lacks Paseo agent-ID guidance; and Task 10 lacks pre-run pass criteria, realistic install, consistent run cap, and cleanup.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
Read commit `7a239fd42` (`plans/cards-trimmed/plan.md`, `plans/cards-trimmed/ledger.md`), item `cards-trimmed`, capability `kit-text` purpose and R1–R4, capabilities `planning` and `completion`, research `#103`, `#104`, and `#135–#137` on `records`, follow-ups `the-planning-card-does-not-say-which-id-20261207`, `the-execute-card-says-split-them-further-20261209`, and `the-text-a-worker-that-is-out-is-the-sam-20261208`, all six cards under `govkit/cards/`, `govkit/rules/{ratings,research}.md`, `govkit/records/{plan,plan-ledger}.md`, `govkit/standards/{live-check,testing,documentation,testing-guide}.md`, `tests/TESTING.md`, `govkit/docs/{placement,hand-over,completion,action-command}.md`, `govkit/{trace,needs}.md`, `govkit/{text-limits,install-manifest}.txt`, `govkit.yaml`, `plans/planning-redesign/test-times.json`, `govkit/audit/four-ways-trial.md`, `govkit/bin/lib/{models,level,hand,action,complete,render,text-size,deliver,plan}.mjs`, `govkit/bin/check-cards.mjs`, and test files under `tests/govkit/`.

## Do the tasks carry the whole meaning and nothing more?
Checked all 10 tasks against Meaning, Parts affected, `Kit text proof`, repository files, `Proof` lines, `Where`, and `Profile`.
- Every file named in Tasks 1–9 exists (or is marked `new:` for `govkit/rules/workers.md`) and is covered by `Parts affected`. All `Where:` lines name `a worker`, and `Profile:` lines follow `AGENTS.md` and the owner's approval note ("delegate as much as possible to terra medium": Tasks 1–5, 8, 9 on `cheap-executor`; Tasks 6–7 on `strong-architect` for final card/rule wording; Task 10 on `executor`).
- **Proof and Kit text proof mismatch (see finding 1):** Running `proofSizes` (`govkit/bin/lib/text-size.mjs`) on the plan's `Kit text proof` rows against `main` (`70d902fc3`) leaves `planning.md` at 14,920 B (vs `~10.8–11.4 KB` in Meaning and `< 12500` B in Task 7's Proof), `execute.md` at 2,681 B (vs `~1.7–2.0 KB`), `completion.md` at 2,891 B (vs `~2.2–2.5 KB`), and `worker.md` at 2,061 B (vs `~1.4–1.6 KB`) — 29,190 B combined instead of `~22–24 KB`. A worker obeying Task 7.1 ("Apply every removal and addition in the Kit text proof table") fails Task 7's `< 12500` B proof by 2,420 B unless it makes undocumented cuts that violate `kit-text` R3.
- **Swallowed instructions in `planning.md` (see finding 2):** `Kit text proof` Row 12 (`planning.md:239–249`) deletes `approve-meaning`'s `On approve and hold, run govkit hold ...` and `On no, ...` instructions even though `action.mjs:1295,1343` do not print `govkit hold`; Row 9 (`planning.md:179–186`) deletes `compare-with-item`'s three semantic checks even though `records/plan.md` does not hold them.
- **Missing command coverage (see findings 3 and 5):** Task 3 adds `govkit rule workers` only to `checkOne` (running-worker timed check), leaving `hand.mjs:500` and short-start outputs (`action.mjs:614–620`) without any pointer to `rules/workers.md`; Task 1 updates `models.mjs:standingText` (weaker profile) but leaves `action.mjs:1266` (stronger-profile "Cheaper planner" offer) without Paseo agent-ID or host-without-tool guidance.
- **Profile-grouping bug in Task 4 (see finding 4):** Task 4.1 groups all remaining worker tasks by profile rather than taking the leading contiguous run of tasks sharing the first profile, which on an interleaved-profile plan (such as `cards-trimmed` itself: 1–5 `cheap-executor`, 6–7 `strong-architect`, 8–9 `cheap-executor`) would suggest handing Tasks 8 and 9 before Tasks 6 and 7.
- **Task 8 and Task 5 details (see notes 2 and 3):** `govkit/docs/action-command.md` has no `"A worker that is out"` Notes pointer (Task 8.4 is a no-op), while `govkit/needs.md:90` and `govkit/trace.md:61,151` also cite removed `planning.md`/`completion.md` Notes not covered by Task 8's grep proof. Task 5 should keep `Run later commands from the main folder:` as the final line so `tests/govkit/hand-end.test.mjs:138` stays green.
- **Proof sizes:** Tasks 1–3, 6–9 proofs are single named test files or fast checks (Task 9's four test files total ~29 s in `plans/planning-redesign/test-times.json`); Tasks 4–5 touch already-over-limit test files (see note 1); Task 10's Proof has a run-cap inconsistency (see finding 6).

## Are the Tests and Documentation sections sound?
Checked `### Tests` against `govkit/standards/testing.md`, `tests/TESTING.md`, `govkit/standards/live-check.md`, and `plans/planning-redesign/test-times.json`, and `### Documentation` against `govkit/standards/documentation.md`.
- **Tests:** Each planned test names its behaviour, regression risk, method, and task. However:
  - Task 10 and `### Tests` omit required elements of `govkit/standards/live-check.md` and `govkit/standards/testing.md`: no concrete case or pre-run pass criteria per behaviour (`live-check.md` #1), instructs live agents to run `node govkit/bin/govkit.mjs` instead of a realistic installed kit (`live-check.md` #6), gives an inconsistent run cap (12 counted vs up to 24 total runs including setup checks/fixes), omits session/workspace/folder cleanup (`testing.md` "Cleanup"), and omits when the expensive live-check group runs and its retirement/disposability condition (`records/plan.md:162`, `testing.md`). See finding 6.
  - `tests/govkit/hand-packets.test.mjs` (68.4 s) and `tests/govkit/complete-merge.test.mjs` (104.6 s) are already over `govkit.yaml`'s 60 s `file_limit`, and `tests/TESTING.md` ("Limits list") flags any over-limit file changed by a plan for trimming or owner allowance; Tasks 4 and 5 can test pure grouping/`endLines` logic in-process without growing slow integration files (see note 1).
- **Documentation:** Every document in `### Documentation` names its file, reader, kind (policy/context or user documentation), point, and task, and updates pointers rather than duplicating code. `govkit/docs/action-command.md` contains no `"A worker that is out"` Notes pointer, whereas `govkit/needs.md:90` and `govkit/trace.md:61,151` have additional Notes pointers to retarget (see note 2).

## Are the stated risks true, and what was left out?
Tested each assumption and risk directly against the repository:
- **Assumption 1 (`govkit/install-manifest.txt` includes `rules`):** True — verified `govkit/install-manifest.txt:6` lists `rules`, so `govkit/rules/workers.md` is archived and installed automatically without modifying `install.mjs`, and `renderStatic` (`govkit/bin/lib/render.mjs:35`) includes only `Applies: always` rules.
- **Assumption 2 (`framework.mjs`, `render.mjs`, `check-cards.mjs` auto-discover a new rule referenced by `Ref: rules`):** True — verified `render.mjs:158` and `check-cards.mjs:9`, and `plan-review.md` `review-risks` (always due on rated plans) already carries `Ref: rules \`research\`` so `rules/research.md` reaches all rated plan reviews.
- **Assumption 3 (no code parses prose inside the four "worker that is out" Notes blocks):** True — `git grep` across `govkit/bin/` and `tests/govkit/` found no code matching that prose (only `tests/govkit/render.test.mjs:156` checks multi-line `approve-intent` Ask, which Task 9.3 already notes).
- **Stated risks:** All three stated risks are true, and their mitigations are sensible except that `text-limits.mjs` exits 0 on mismatches (open follow-up `govkit-bin-text-limits-mjs-exits-0-even-20261210`) — Task 9 rightly relies on `tests/govkit/text-limits.test.mjs` for enforcement.
- **Risks left out by the plan:**
  1. **Short-start / route-launched rule unreachability:** Because `action.mjs:614–620` omits `# Rules` on short starts and `hand.mjs:500` does not name `govkit rule workers`, the new shared rule is invisible until a timed check fires (see finding 3).
  2. **Over-broad `…` spans in `Kit text proof` silently deleting non-duplicated gates:** `text-size.mjs:findSpan` matches greedily from first to last phrase, so Row 12 and Row 9 silently wipe `govkit hold` at `approve-meaning` and the semantic simple-work checks at `compare-with-item` (see finding 2).
  3. **Interleaved task-profile reordering in `handedWork`:** Grouping remaining tasks globally by profile instead of taking the leading contiguous profile run breaks task ordering (see finding 4).
  4. **Unclosed Paseo sessions/workspaces and `/tmp` checkouts from Task 10 live checks:** Live checks can leave orphaned sessions, workspaces, and temp repos on failure unless cleanup is explicitly required (see finding 6).
- **Repository surface coverage:** Research `#135–#137` covered the cards, command modules, renderer, proof checker, and test files accurately, except that `action.mjs:1266` (stronger-profile cheaper-planner prompt) was missed when mapping the Paseo agent-ID gap (see finding 5), and `tests/TESTING.md` / `plans/planning-redesign/test-times.json` over-limit test files were not weighed in `### Tests` (see note 1).

## Can the tasks deliver the meaning and serve the purposes?
Not as written, until the six open findings are resolved:
- **Item and Meaning delivery:** The item promises `planning.md` at about 11 KB, each other card at under half its size, and an action run end to end on the trimmed cards with complete records. Because `Kit text proof` leaves `planning.md` at 14,920 B, `completion.md` at 2,891 B (>50% of 4,963 B), `worker.md` at 2,061 B (89% of 2,319 B), and 29.2 KB combined, Tasks 6 and 7 cannot simultaneously obey `Kit text proof` (required by `kit-text` R3) and deliver the Meaning's `~22–24 KB` / `< 12500` B targets (see finding 1).
- **Capability requirements staying true:**
  - `kit-text` R1 (placement principles): mostly satisfied, except `workers` rule reachability on short start/hand-over (finding 3) and `action.mjs:1266` missing Paseo agent-ID guidance (finding 5).
  - `kit-text` R2 (size limits): satisfied — shrinking limits lowered with `--lower`, and new `file rules/workers.md` + raised `file rules/research.md` require owner words at acceptance (`complete.mjs` enforces this).
  - `kit-text` R3 (every changed sentence proved): broken unless `Kit text proof` is brought in sync with the actual cuts Tasks 6 and 7 need (finding 1).
  - `kit-text` R4 (kit-text requirements given): satisfied automatically by `inputs.mjs`/`hand.mjs`.
  - `owner-approvals` / `planning` R8 / `proportion`: endangered by Row 12 deleting `govkit hold` and `On no` withdrawal guidance from `approve-meaning`, and Row 9 deleting the three `compare-with-item` checks (finding 2).
  - `execution`: endangered by Task 4.1 grouping non-contiguous profile tasks out of dependency order (finding 4).
  - `completion` R1–R5: preserved (`completion.md` keeps scenario-evidence blocked criterion, acceptance summary parts, `merge-on-yes`, no-hand-apply, and never-reopen).

## Is the research enough to judge the approach?
Yes. Research `#103`, `#104`, `#105`, `#106`, and the three fresh base-delta reports `#135`, `#136`, `#137` (committed on `records` at `dfcfb55fd`) thoroughly map all six cards against `main` (`70d902fc3`), verify every command verdict against actual `govkit/bin/lib/*.mjs` source lines, enumerate all 24 no-evidence kept sentences, establish the `text-limits.txt` and `kit-text` R1–R4 enforcement mechanics, and evaluate outside size-guard practice (`#103`, `#104`). Every major decision in Meaning rests on these reports — in fact, findings 2, 3, and 6 stem from the plan not following safeguards that `#135–#137` themselves explicitly flagged (keeping `govkit hold` at `approve-meaning`, verifying a home for `compare-with-item` criteria, naming `govkit rule workers` on asynchronous hand-overs, and stating pre-run pass criteria for live checks). No new research question is needed before fixing the plan. (Note: `## Research relied on` refers to `#135–#137` as "drafted report 1/2/3" because they were committed with `plan written`, and a kit parser bug in `plan.mjs:677` caused the packet to include only `#103`; `#104` and `#135–#137` were read directly from `records:research.md`.)

## Is there a better way the plan did not list?
Tested the plan's "Simpler alternatives considered" against the codebase (`govkit/bin/lib/{action,hand,render,text-size}.mjs`, `govkit/cards/*.md`, `govkit/audit/four-ways-trial.md`):
- The two listed rejected alternatives (only deduplicating "A worker that is out", and leaving the five command reminders in prose) are rightly rejected under item `cards-trimmed` and `kit-text` R1.
- **Unlisted alternative (see note 5):** For Task 10's live checks, instead of four separate disposable setups (4 setup checks + up to 8 setup fixes + 12 counted runs = up to 24 runs), running **two chained realistic lifecycles** (e.g., an end-to-end `planning → plan-review → execute (with worker hand-over) → delivery-review → completion` run, or one `planning + completion` and one `execute + review` chain) would verify cross-action hand-offs on the trimmed cards with fewer setup runs and lower cost under the same $12 cap. Because the owner explicitly chose 3A (four targeted live checks), this is recorded as a `[note]` rather than an `[open]` finding; however, Task 10 still needs its concrete pass criteria, realistic install, consistent run cap, and cleanup step (finding 6).
- **What would make the approach fail:** (1) Executing Tasks 6–7 with the current mismatched `Kit text proof` table (either failing Task 7's byte proof or violating `kit-text` R3); (2) deleting `govkit hold` and `compare-with-item` checks via overly broad `…` spans; (3) agents on `execute` short start never discovering `rules/workers.md`; and (4) `handedWork` recommending out-of-order task batches across interleaved profiles.

## Is the plan's level right?
Rated independently by `govkit/rules/ratings.md`:
- **Risk — middle (agree):** Changes are code/text on a branch and fully reversible (undo = low), and live checks are bounded by an owner-approved $12 cap in disposable checkouts (not production/other-project/live data, so not forced to high). However, removing prose guidance across all six cards weakens agent guardrails (floor: at least middle) and subtle drift on rarely-hit branches is not caught immediately by fixture tests (noticeability = middle). Middle is right.
- **Openness — middle (agree):** As brought by the owner, the problem allowed a few genuine design choices (five command-output reminders vs card prose, shared rule placement for worker-out and research caveat, keep/cut of 24 no-evidence sentences, and live-check scope). Choosing answers in Decisions does not lower openness. Middle is right.
- **Reach — high (agree):** Touches all six action cards, two shared rules, five core command modules, `text-limits.txt`, documentation pointers, and tests across the kit — parts everything uses. High is right.
- **Route and review level:** Risk middle, Openness middle, Reach high gives beyond-simple with a design choice (`ask-first`), reviewed by a fresh `strong-architect` reviewer at level `challenge`. All three ratings and the route are right.

## What could be improved
- parsePlan reads only the first bullet of Research relied on, omitting all other cited research entries from review packets · why: plan reviewers only receive the first cited report when a plan lists multiple research entries as bullets · seen: govkit/bin/lib/plan.mjs:677 and plan-review packet for cards-trimmed (cited #103-#106, packet received only #103) · for: review

## Findings
- [corrected] Kit text proof leaves planning.md at 14,920 B, execute.md at 2,681 B, completion.md at 2,891 B, and worker.md at 2,061 B (29.2 KB combined), contradicting the Meaning's ~22-24 KB target, the item's under-half-size outcome, Task 7's <12500 B proof, and kit-text R3 (every removed sentence must appear in the proof table) · evidence: proofSizes on plans/cards-trimmed/plan.md against main (70d902fc3), What changes where, Task 7.1 & Proof, capabilities/kit-text.md R3 · touches: meaning · why: Added all remaining card removal rows to Kit text proof so every removed sentence is listed and projected sizes meet the ~22-24 KB and under-half-size targets
- [corrected] Two coarse removal spans in Kit text proof for govkit/cards/planning.md delete required workflow instructions with no command or template replacement: Row 12 (L239-249) deletes approve-meaning's `govkit hold` and `On no` instructions (not printed by action.mjs:1295,1343), and Row 9 (L179-186) deletes compare-with-item's three semantic simple-work checks (absent from records/plan.md) · evidence: plans/cards-trimmed/plan.md Kit text proof rows 9 and 12, govkit/cards/planning.md:179-186,239-249, govkit/bin/lib/action.mjs:1295,1343, govkit/records/plan.md, research #135 · touches: meaning · why: Narrowed planning.md Kit text proof rows to preserve compare-with-item check questions, approve-meaning hold/withdraw instructions, and hand-on brief contents
- [corrected] govkit/rules/workers.md is unreachable on execute short starts and route-launched reviewers until a timed check fires, because action.mjs:614-620 omits # Rules on short start and Task 3 adds `govkit rule workers` only to checkOne, not to asynchronous hand-over output in hand.mjs:500 · evidence: govkit/bin/lib/action.mjs:614-620, govkit/bin/lib/hand.mjs:500, plans/cards-trimmed/plan.md Task 3, research #136 · touches: tasks · why: Updated Task 3 to include (see govkit rule workers) in hand.mjs async hand-over output as well as checkOne
- [corrected] Task 4.1 groups all remaining worker tasks by profile without preserving task order, which on interleaved-profile plans (including cards-trimmed itself: tasks 1-5 cheap-executor, 6-7 strong-architect, 8-9 cheap-executor) would suggest handing later dependent tasks ahead of earlier ones instead of taking only the leading contiguous run of the first profile · evidence: govkit/bin/lib/action.mjs:401-405, plans/cards-trimmed/plan.md Task 4.1 and Tasks 1-10 · touches: tasks · why: Updated Task 4 to take only the leading contiguous profile group in handedWork with fast in-process tests in command-reminders.test.mjs
- [corrected] Task 1 adds Paseo agent-ID and host-without-tool guidance only to models.mjs:standingText (weaker-profile stop) and misses the stronger-profile "Cheaper planner" model-change prompt in action.mjs:1266, which still says only "where its host has a tool for it" once planning.md profile Notes are removed · evidence: govkit/bin/lib/action.mjs:1266, govkit/cards/planning.md:435-437, plans/cards-trimmed/plan.md Task 1 · touches: tasks · why: Updated Task 1 to add Paseo agent-ID and host-without-tool guidance to action.mjs:1266 stronger-profile prompt as well as models.mjs:standingText
- [corrected] Task 10 and ### Tests do not meet govkit/standards/live-check.md (#1, #6) and govkit/standards/testing.md (Cleanup, expensive-group schedule/retirement): Task 10 lacks concrete pre-run pass criteria per behaviour, instructs live agents to run `node govkit/bin/govkit.mjs` instead of installing the changed kit into disposable checkouts so agents run `bin/govkit` realistically, states an inconsistent run cap (12 counted / up to 24 total runs vs "within the 12-run cap"), and omits cleanup of Paseo sessions, workspaces, and temp folders · evidence: plans/cards-trimmed/plan.md ### Tests and Task 10, govkit/standards/live-check.md:8-21, govkit/standards/testing.md, govkit/audit/four-ways-trial.md:56-68 · touches: tasks · why: Updated Tests and Task 10 with per-behaviour pre-run pass criteria, installed-kit disposable checkouts, consistent 12-counted/24-total run budget, retirement policy, and full Paseo/temp cleanup
- [note] tests/govkit/hand-packets.test.mjs (68.4 s) and tests/govkit/complete-merge.test.mjs (104.6 s) are already above govkit.yaml's 60 s file_limit; under tests/TESTING.md ("Limits list"), touching them flags them at delivery review, so Tasks 4 and 5 should keep new assertions pure and in-process (or in a fast unit test file) rather than growing slow integration suites · evidence: govkit.yaml:8, tests/TESTING.md:53-59, plans/planning-redesign/test-times.json:28-31,72-75
- [note] govkit/docs/action-command.md has no "A worker that is out" Notes pointer (making Task 8.4 a no-op), while govkit/needs.md:90 and govkit/trace.md:61,151 reference removed planning.md/completion.md Notes blocks not checked by Task 8's grep proof · evidence: git grep across govkit/docs/, govkit/needs.md:90, govkit/trace.md:61,151, plans/cards-trimmed/plan.md Task 8
- [note] Task 5 should place the non-closure reminder on the `kept:` line of endLines and the report-relay reminder inside `## Report` so `Run later commands from the main folder:` remains the final line and tests/govkit/hand-end.test.mjs:138 stays green · evidence: govkit/bin/lib/complete.mjs:451,489-513, tests/govkit/hand-end.test.mjs:138
- [note] Parts affected attributes weaker-profile Paseo agent-ID output to govkit/bin/lib/level.mjs (which delegates to models.mjs:standingText), and Kit text proof Row 17 removes planning.md:446-456 (hand-on brief contents and "record that yes by its route first, then hand on") where hand.mjs:513 only prints a one-line refusal hint · evidence: govkit/bin/lib/level.mjs:88, govkit/bin/lib/hand.mjs:513, govkit/cards/planning.md:446-456
- [note] Alternative not listed in Simpler alternatives considered: chaining the live checks into two realistic multi-action lifecycles instead of four isolated disposable setups could cut setup overhead and test cross-action hand-offs under the same $12 cap (left as a note since the owner approved four targeted checks in Decision 4) · evidence: plans/cards-trimmed/plan.md Decision 4 & Task 10, govkit/audit/four-ways-trial.md:54-85

---

entry: 3
kind: approval
record: plan-ledger
plan: cards-trimmed
action: planning
route: plan written
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: yes
base: db9a2e372
summary: Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and workflow tran
approved: revised meaning
re-check: in context: findings 2.1 and 2.2 (complete Kit text proof rows and narrow two planning.md removal spans)
checked: 2026-12-10T23:03:21.521Z
recorded: 2026-12-10T23:09:03.651Z

## Approved
The Meaning part of plans/cards-trimmed/plan.md as checked (fingerprint f61e1a7a77b3).
## Shown to the owner
### How it will be built

- Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and workflow transitions each action needs, cutting their combined size by more than half (from ~53.9 KB on `main` to ~25.3 KB, with the five larger cards each under half their size and `worker.md` at ~1.36 KB of schema and three safety rules).
- Add the five small missing reminders to command output first (Paseo agent ID / host fallback for weaker and stronger model-change prompts, `level in-place` backtick/manual-look reminder, `govkit rule workers` on async hand-overs plus `hand again`/`hand stop` in timed checks before 1 hour, leading contiguous profile-grouped `execute` short-start hint, and `completion` finish relay/non-closure reminder), then remove their card prose.
- Replace the four identical copies of the "worker that is out" block with one new shared rule (`workers`, ~0.8–1.1 KB) referenced by the four actions that hand off workers, and move the one-sentence incomplete-research caveat from the planning card into the shared `research` rule (+~131 B).
- Keep only the 22 no-evidence sentences that cannot live in a command, record template, or shared rule (10 required review step headers, 8 completion/worker safety rules, 4 unique planning path commands) — trimming repeated rationale from `merge-on-yes` — and cut the 2 redundant ones.
- Verify the trimmed cards with schema, size-limit, card/render, and fast in-process command tests plus four targeted live checks (`planning`, `execute` + `workers` rule, `plan-review`/`delivery-review`, and `completion`; 1 setup run + 3 counted runs each, 12 counted runs / up to 24 total runs with setup fixes, $12 cost cap), and lower `govkit/text-limits.txt` to the new measured sizes.

### What changes where

| Part | Where | What changes |
|---|---|---|
| `planning.md` | Procedure & Notes (26,577 B → ~12.6 KB) | Cut command restatements, duplicate rule prose, and the worker-out and profile Notes blocks; keep all Phase/When fields, `compare-with-item` checks, `approve-meaning` hold/withdraw instructions, hand-on brief contents, and unique path invocations; add `Ref: rules \`workers\`` |
| `plan-review.md` | `read-plan`, `level-right`, Notes (7,160 B → ~3.2 KB) | Cut command restatements, legacy `Review:` line notes, unused independent-review note, and pasted worker-out block; add `Ref: rules \`workers\`` |
| `execute.md` | `read-tasks`, `hand-tasks`, `assess-returns`, Notes (6,058 B → ~2.3 KB) | Cut command restatements, false parallel-task split line, duplicate proof-return/route prose, and pasted worker-out block; keep sequential batching and retry cap; add `Ref: rules \`workers\`` |
| `delivery-review.md` | `read-delivery`, `stays-within-plan`, Notes (6,862 B → ~3.4 KB) | Cut command restatements and pasted worker-out block; preserve unconditional `tests-and-documents`; add `Ref: rules \`workers\`` |
| `completion.md` | `read-evidence`, `accept`, `record-answer`, `merge-on-yes`, `apply-delivered`, Notes (4,963 B → ~2.5 KB) | Cut input inventory, command mechanics in Notes, and repeated rationale/relay prose; keep scenario-evidence blocked criterion, acceptance summary parts, simple-work `merge-on-yes` command, and no-hand-apply/no-reopen rules |
| `worker.md` | `read-packet`, `do-unit`, Notes (2,319 B → ~1.4 KB) | Cut prose duplicated by packets, rules, and templates (including duplicate `Actions:` line); keep fresh-context, proof-running, and formatter-scope rules |
| `new: govkit/rules/workers.md` | New shared rule (0 B → ~0.8–1.1 KB) | Single home (`Applies: pasted`) for worker-out turn ending, permission-pause caveat, stuck-vs-moving judgment, and open-owner-question handling |
| `govkit/rules/research.md` | Use of research in decisions (3,066 B → ~3,197 B) | Receive the one-sentence incomplete-research caveat moved from `planning.md` Notes |
| Five command modules | `models.mjs`, `level.mjs`, `hand.mjs`, `action.mjs`, `complete.mjs` | Add the five small missing reminders to command output so card prose can be removed cleanly |
| `govkit/text-limits.txt` | Card, stage, and rule entries | Lower all six card files and shrunken rendered stages with `--lower`; add `file rules/workers.md` and raise `file rules/research.md` |

### Simpler alternatives considered

- **Only deduplicate the "worker that is out" block:** leaves ~30 KB of duplicate and command-restating prose across all six cards, failing the item's outcome of cutting each card to under half its size.
- **Leave the five missing command reminders in prose:** violates `kit-text` R1 ("a command does or checks it before a sentence states it") and leaves avoidable text in the cards and `workers` rule.

### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` already includes `rules`, so `govkit/rules/workers.md` is released with no installer change (checked: research report 2 read `install.mjs` and `install-manifest.txt`).
- Assumes: `framework.mjs`, `render.mjs`, and `check-cards.mjs` discover and serve a new rule in `govkit/rules/` automatically when referenced by step `Ref: rules` (checked: research report 2 read `framework.mjs`, `render.mjs`, and `govkit.mjs`).
- Assumes: No code parses the prose inside the four "worker that is out" Notes blocks (checked: research report 3 scanned `govkit/bin/` and `tests/govkit/`).
- Risk: Trimming a card could drop a step label, `Phase`/`When` field, or `Ask:` heading that `render.mjs`, `action.mjs`, or `check-cards.mjs` depends on → All schema metadata is preserved verbatim, `check-cards.mjs` and the card/render/packet tests run on the trimmed cards, and the four targeted live checks verify real agent execution.
- Risk: Adding the five command reminders could break existing exact-output assertions in tests → Place `endLines` non-closure text on the `kept:` line (leaving `Run later commands from the main folder:` last), keep new command tests pure and in-process, and run the targeted test files for those five modules.
- Risk: Adding `Ref: rules \`workers\`` to a step could increase a rendered compact/whole variant even as raw files shrink → Measure every raw file and rendered stage with `node govkit/bin/text-limits.mjs` after edits and lower all shrunken entries in the same change.

### The ratings

- Risk: middle: Trims all six action cards, adds five small missing reminders to command output, and moves shared guidance into rules; cutting needed guidance could cause agents to drift, though changes are reversible and verified by schema checks, tests, and four targeted live checks.
- Openness: middle: Audit reports 105 and 106 give verdicts, and the owner settled the four design choices (updating the five missing command messages, adding rules/workers.md and moving the research caveat, keeping only proven no-evidence sentences, and running four targeted live checks).
- Reach: high: Touches all six action cards, two shared rules (new workers.md and research.md), five command modules for missing reminders, text-limits.txt, documentation pointers, and card/render/command/limit tests across the kit.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 28229 words now, 23233 words planned (−4996 words, −17.7%)
- govkit/cards/planning.md: 4530 words now, 2041 words planned (−2489 words, −54.9%)
- govkit/cards/plan-review.md: 1193 words now, 470 words planned (−723 words, −60.6%)
- govkit/cards/execute.md: 1060 words now, 356 words planned (−704 words, −66.4%)
- govkit/cards/delivery-review.md: 1129 words now, 493 words planned (−636 words, −56.3%)
- govkit/cards/completion.md: 814 words now, 376 words planned (−438 words, −53.8%)
- govkit/cards/worker.md: 390 words now, 212 words planned (−178 words, −45.6%)
- govkit/rules/workers.md: 0 words now, 146 words planned (+146 words, new)
- govkit/rules/research.md: 520 words now, 546 words planned (+26 words, +5.0%)

Removed to pay for it:
- govkit/cards/planning.md: "the owner's request in their words when there is one … the research entries the summaries show to be relevant." (144 words)
- govkit/cards/planning.md: "A clear request goes straight on. With no request, the work is for items that exist." (16 words)
- govkit/cards/planning.md: "Before the report, this session reads only what the request and the records name … and what holds while a question to the owner is open." (138 words)
- govkit/cards/planning.md: "For simple work and for work done in place this is the one ask the work gets." (17 words)
- govkit/cards/planning.md: ""What comes next" holds the recommendation … and each known action needing a yes." (60 words)
- govkit/cards/planning.md: "On "approve and plan now" the route starts the change's planner … It makes the change's branch and folder and starts no planner." (119 words)
- govkit/cards/planning.md: "A yes recorded either of those ways keeps the mark: do what the command prints, which is the edit and its closing route, and do not ask again." (28 words)
- govkit/cards/planning.md: "Also at this stop: the inputs list "Offered follow-ups to put to the owner" … When there are none, say nothing." (87 words)
- govkit/cards/planning.md: "The planner writes in the change's folder, where nothing is committed until the plan is recorded." (16 words)
- govkit/cards/planning.md: "Each call says which profile the work calls for … the ask on the plan opens with those decisions." (120 words)
- govkit/cards/planning.md: "When all three hold, no ask is due: go on. … nothing is built before the yes that path calls for." (60 words)
- govkit/cards/planning.md: "Each step names a file inside a listed part, and none goes outside the item. … a test or a document the work needs is a step of a task." (49 words)
- govkit/cards/planning.md: "The check cannot tell whether the plan stays inside the item … show it and do what the check says." (147 words)
- govkit/cards/planning.md: "It exits 0, prints the text to put to the owner, and stores the fingerprint of what they will be shown. It runs before the tasks are written, and says so." (31 words)
- govkit/cards/planning.md: "It makes the branch and worktree and moves the plan draft and the drafts there … and first brings the branch up to the default branch." (42 words)
- govkit/cards/planning.md: "the drafts are deleted and nothing else exists but what the route leaves a planner to answer from (Notes)." (19 words)
- govkit/cards/planning.md: "Put each approved action (the plan's section "Actions that need a yes") on the "Actions:" line of the task that takes it." (22 words)
- govkit/cards/planning.md: "The plan has no design choice, so no ask comes before its review." (13 words)
- govkit/cards/planning.md: "Put each action the plan names under "Actions that need a yes" on the "Actions:" line of the task that takes it; the owner approves them with the plan." (29 words)
- govkit/cards/planning.md: "it records the plan and its tasks on the change's branch with no approval and starts the fresh reviewer. Tell the owner in one line that the plan is being reviewed and that they are asked next, on the reviewed plan. Nothing is built before that yes." (47 words)
- govkit/cards/planning.md: "This is the one ask on a plan with no design choice … has a fresh reviewer read the plan again." (75 words)
- govkit/cards/planning.md: "It holds the plan as it now stands, what the review found and what was done about each point, and ends with the choice." (24 words)
- govkit/cards/planning.md: "it records the plan's approval, and the build is next. On approve and hold, take the route the same way, then run govkit hold <plan name> --owner "<their words>" before anything is built. On revise, correct the plan as for a finding and check again." (45 words)
- govkit/cards/planning.md: "the branch is removed, with the plan and its review. When openness was raised to middle or high before this ask … and take plan written with their words." (96 words)
- govkit/cards/planning.md: ""revise" returns to the step that developed the text; it is not a route. … and its review is a first review, by a fresh worker." (191 words)
- govkit/cards/planning.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/planning.md: "The session's profile: govkit level names the profile the work calls for … ask the owner the same three choices." (410 words)
- govkit/cards/planning.md: "After the command, write nothing more for that work: the new session owns the change (rule 6)." (17 words)
- govkit/cards/plan-review.md: "The reviewer is told whether the owner has approved the plan yet … and judge each by the same criteria." (74 words)
- govkit/cards/plan-review.md: "For a plan with a Review line, confirm its level." (10 words)
- govkit/cards/plan-review.md: "Run govkit record new <plan> plan-review. … and the entry is written to the capability ledger." (213 words)
- govkit/cards/plan-review.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/execute.md: "The build starts only after the owner's yes that the work's way calls for … until planning has put the reviewed plan to the owner and recorded their yes." (71 words)
- govkit/cards/execute.md: "the command starts the worker on that profile's model, and refuses tasks of different profiles in one hand, naming which go together." (22 words)
- govkit/cards/execute.md: "It does not wait for the worker: tell the owner the worker's name and the expected time it printed … and what holds while a question to the owner is open." (80 words)
- govkit/cards/execute.md: "Split them further only for tasks that can run at the same time, or for a gain in time, cost or quality; the evidence states it." (26 words)
- govkit/cards/execute.md: "A worker never changes a planned test or proof itself: it returns it. The planning session decides the correction." (19 words)
- govkit/cards/execute.md: "the evidence records what the worker ran, as its account;" (10 words)
- govkit/cards/execute.md: "After the last task has returned and is assessed, the next step is the delivery review: take delivered." (18 words)
- govkit/cards/execute.md: "The planner may run this action here or hand it whole to an executor in a fresh context, which returns the evidence entries and findings and none of its working detail." (31 words)
- govkit/cards/execute.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/delivery-review.md: "Starting this action runs the proofs and the project's check (up to their limits) unless the code is unchanged since they ran." (22 words)
- govkit/cards/delivery-review.md: "The command runs the mechanical check when this action starts … Notes alone allow passed." (189 words)
- govkit/cards/delivery-review.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/completion.md: "the wanted items' requirements and scenarios, the plan's "How each scenario is shown" rows, the evidence, both reviews, the follow-ups this change raised, and whether each Delivered line the plan changes or removes still reads as the plan quotes it." (40 words)
- govkit/cards/completion.md: "Ask once; one yes accepts, merges and keeps them all." (10 words)
- govkit/cards/completion.md: "Finish the Scenarios lines the command wrote." (7 words)
- govkit/cards/completion.md: "the work is merged on the owner's yes to what is wanted, the one ask simple work gets, and the owner is not asked again. Show the owner the report the command prints, and run every later command from the main folder its last line names. When the command refuses because a finding is open, ask the owner." (58 words)
- govkit/cards/completion.md: "Run every later command from the main folder the route's last line names, and close nothing yourself: this session stays for the owner." (23 words)
- govkit/cards/completion.md: "Every check runs before the owner is asked … the owner's reasons are written as findings." (313 words)
- govkit/cards/worker.md: "A task handed after a delivery review with findings is given the lines to fix in its packet, and corrects only what they name for the task. A plan-review packet lists the steps to do; do those." (37 words)
- govkit/cards/worker.md: "Correct only what is inside the unit. Draft anything else as a finding line or a follow-up line inside that entry." (21 words)
- govkit/cards/worker.md: "A task: the actions on its "Actions:" line are approved work, and a task without the line has none. Before any other action on the always-yes list (rule always, rule 1) stop and return it as an open finding; never take it. Write each action taken in the evidence's section "Actions that needed a yes"." (55 words)
- govkit/cards/worker.md: "A proof that fails for a reason outside your change is not yours to fix: return the unit and say why. A review: run no test. Judge a proof's size by reading it; the mechanical check is the proof of record." (41 words)
- govkit/cards/worker.md: "A worker commits nothing and returns no working detail." (9 words)
- govkit/cards/worker.md: "A unit it cannot complete is returned with what was tried and what is needed." (15 words)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
Findings 2.1 and 2.2 from plan review: added the remaining card removal rows to `Kit text proof` so projected sizes match the ~22–24 KB and under-half-size targets, and narrowed two coarse `planning.md` removal spans to preserve `compare-with-item` check questions, `approve-meaning` hold/withdraw instructions, and hand-on brief contents. Also aligned `Parts affected` and `What changes where` with tasks 1–10.

## Follow-ups read
- govkit-bin-text-limits-mjs-exits-0-even-20261210 · govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale (open when the Meaning was checked)
- the-plan-check-could-list-every-size-lim-20261209 · The plan check could list every size-limit line a planned edit of kit text will raise, the printed-card lines included, since a plan's proof counts the files and misses the cards as printed (open when the Meaning was checked)
- the-kit-text-requirements-reach-the-plan-20261209 · The kit-text requirements reach the planner only once the plan names kit text, after the proof rows are first written (open when the Meaning was checked)
- the-ask-on-a-kit-text-plan-counts-growth-20261209 · The ask on a kit-text plan counts growth by file size, so prose no agent is shown can pay for text every planner reads (open when the Meaning was checked)
- govkit-design-md-how-guidance-is-deliver-20261209-2 · `govkit/design.md`, "How guidance is delivered", names only the two older requirements of kit-text as binding (open when the Meaning was checked)
- count-a-removal-s-words-the-same-way-as-20261209 · Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: cards-trimmed
action: plan-review
route: passed
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 6689c442c
summary: In-context re-check confirms all six findings (2.1–2.6) and actionable notes from the first review are resolved cleanly.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Read
Commit 6689c442c: plans/cards-trimmed/plan.md; items cards-trimmed; purposes kit-text; settled findings 2.1–2.6 and notes 2.7–2.11 from entry 2; research reports #103–#106 and #135–#137.

## Do the tasks carry the whole meaning and nothing more?
Yes. Checked all 10 tasks against Parts affected and settled findings 2.1–2.6:
- Finding 2.1: `Kit text proof` now lists all removed sentences across all six cards; `proofSizes` projects 25,339 B combined (down from 53,939 B), matching the Meaning's ~25.3 KB summary, `What changes where`, and Task 7's `< 13000` B proof.
- Finding 2.2: `planning.md` removal rows preserve `compare-with-item`'s three check questions, `approve-meaning`'s `govkit hold` and `On no` instructions, and lines 446–455 (hand-on brief contents).
- Finding 2.3: Task 3 now adds `(see govkit rule workers)` to both `hand.mjs:500` async hand-over output and `checkOne`.
- Finding 2.4: Task 4 takes only the leading contiguous profile group in `handedWork`, preserving task order on interleaved-profile plans.
- Finding 2.5: Task 1 updates both `models.mjs:standingText` and `action.mjs:1266` (`putToOwner` stronger-profile prompt).
- Finding 2.6: Task 10 specifies concrete pre-run pass criteria for all four behaviours, installed-kit disposable checkouts (`bin/govkit`), a consistent 12-counted / 24-total / $12 cap, and full cleanup.
- Notes 2.7–2.10: Tasks 4–5 use a fast new unit file `tests/govkit/command-reminders.test.mjs` instead of touching over-limit files, Task 5 keeps `Run later commands from the main folder:` last, and Task 8 drops `action-command.md` and covers `needs.md:90` and `trace.md:61,151`.

## Are the Tests and Documentation sections sound?
Yes. Every test protects a named behaviour by the cheapest faithful method, avoids growing already-over-limit test files (`hand-packets.test.mjs`, `complete-merge.test.mjs`), and states the live-check group's distinct value, run schedule, retirement condition, and cleanup per `standards/testing.md` and `standards/live-check.md`. Each documentation entry (`trace.md`, `needs.md`, `docs/hand-over.md`) names its file, reader, kind, and point.

## Are the stated risks true, and what was left out?
Yes. All three assumptions (`install-manifest.txt` includes `rules`, `framework.mjs`/`render.mjs` auto-discover rules referenced by `Ref`, no code parses worker-out Notes prose) were checked in research reports #136 and #137, and the mitigations for schema preservation, command-output pins, and rendered-stage byte limits hold.

## Can the tasks deliver the meaning and serve the purposes?
Yes. The 10 tasks deliver `cards-trimmed` under `kit-text` R1–R4: command reminders land first (Tasks 1–5), `rules/workers.md`, `rules/research.md`, and the six cards are trimmed next (Tasks 6–7), doc pointers and exact byte limits/test anchors follow (Tasks 8–9), and the four bounded live checks verify real agent execution on the trimmed cards (Task 10).

## Is the research enough to judge the approach?
Yes. Reports #103–#106 plus base-delta reports #135–#137 cover every card line, command module, test pin, and kit-text check at `main` (`70d902fc3`).

## Is there a better way the plan did not list?
No better way beyond what the owner already approved (including Decision 4's four targeted live checks, noted in entry 2.11).

## Is the plan's level right?
Yes: risk middle (trims all six cards and adds five small command reminders; reversible and verified by schema checks, tests, and live checks), openness middle (owner settled the four design choices), reach high (six cards, two shared rules, five command modules, limits, docs, and tests).

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Added model-change agent-ID and fallback guidance
task: 1
outcome: done
worker: tasks-20261210230948 · openai-codex/gpt-6.1-terra

## Done
Updated models.mjs, action.mjs and models.test.mjs; extracted the stronger-profile prompt for direct testing.

## Proof observed
`node --test tests/govkit/models.test.mjs` exited 0: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Added in-place proof reminder
task: 2
outcome: done
worker: tasks-20261210230948 · openai-codex/gpt-6.1-terra

## Done
Updated level.mjs and action-intent.test.mjs.

## Proof observed
`node --test tests/govkit/action-intent.test.mjs` exited 0: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Added worker-rule and running-worker command reminders
task: 3
outcome: done
worker: tasks-20261210230948 · openai-codex/gpt-6.1-terra

## Done
Updated hand.mjs and hand-return.test.mjs.

## Proof observed
`node --test tests/govkit/hand-return.test.mjs` exited 0: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Batch leading contiguous worker profiles
task: 4
outcome: done
worker: tasks-20261210230948 · openai-codex/gpt-6.1-terra

## Done
Updated action.mjs and added command-reminders.test.mjs for ordered batching and default profile.

## Proof observed
`node --test tests/govkit/command-reminders.test.mjs` exited 0: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Added completion report and non-closure reminders
task: 5
outcome: done
worker: tasks-20261210230948 · openai-codex/gpt-6.1-terra

## Done
Updated complete.mjs and command-reminders.test.mjs; extracted report heading for in-process testing.

## Proof observed
`node --test tests/govkit/command-reminders.test.mjs tests/govkit/hand-end.test.mjs` exited 0: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Created rules/workers.md, moved the incomplete-research caveat to rules/research.md, and trimmed plan-review, execute, delivery-review, completion, and worker cards.
task: 6
outcome: done
worker: tasks-20261210231324 · gemini-4-neon

## Done
- Created `govkit/rules/workers.md` (1,147 B, `Applies: pasted`, `Summary:` under 350 B) for agents running `planning`, `plan-review`, `execute`, and `delivery-review`, holding the four Kit text proof rules for a worker that is out: turn-ending without waiting unless `waiting:` is printed, permission-pause/self-message finish-notice caveat, stuck-vs-moving timed-check judgment, and open-owner-question handling.
- Updated `govkit/rules/research.md` (3,066 B → 3,196 B) to add the one-sentence incomplete-research caveat moved from `govkit/cards/planning.md` Notes before the closing line.
- Trimmed `govkit/cards/plan-review.md` (7,160 B → 3,196 B): removed `read-plan` approval-status restatements, legacy `Review:` level note in `level-right`, and all Notes (command restatements, legacy/unused independent-review notes, and pasted worker-out block); added `workers` to `Ref: rules` on `read-plan`; preserved all step headers and schema fields.
- Trimmed `govkit/cards/execute.md` (6,058 B → 2,203 B): removed approval-gate restatement in `read-tasks`, command profile-grouping/non-waiting restatements, false parallel-task split line, and duplicate proof-change prose in `hand-tasks`, duplicate template/route prose in `assess-returns`, and duplicate hand-whole and pasted worker-out Notes; kept sequential contiguous profile-group batching and the two-extra-attempt retry cap; added `Ref: rules \`workers\`` to `hand-tasks`.
- Trimmed `govkit/cards/delivery-review.md` (6,862 B → 3,355 B): removed check-reuse restatement in `read-delivery` and all Notes (command restatements and pasted worker-out block); preserved unconditional `tests-and-documents` and all step headers; added `workers` to `Ref: rules` on `read-delivery`.
- Trimmed `govkit/cards/completion.md` (4,963 B → 2,452 B): removed input inventory in `read-evidence`, duplicate once-ask line in `accept`, duplicate template line in `record-answer`, repeated rationale/relay prose in `merge-on-yes` and `apply-delivered`, and command-mechanics Notes; kept scenario-evidence blocked criterion, three-part acceptance ask, `merge-on-yes` no-owner-words instruction, no-hand-apply rule, and the single Notes rule "A completed plan is never reopened: a fix is a new wanted item."
- Trimmed `govkit/cards/worker.md` (2,319 B → 1,354 B): removed packet-supplied instructions in `read-packet`, duplicate finding/follow-up/`Actions:`/proof-failure/review-test prose in `do-unit`, and duplicate rule-6/blocked-route prose in Notes; kept fresh-context, proof-running, and formatter-scope rules.

## Proof observed
Ran `node govkit/bin/check-cards.mjs` after completing the Task 6 edits (and once more after tightening `govkit/rules/workers.md`): exited 0 with output `6 actions, 7 rules, 7 records, 2 topics, 9 profiles: no problems`. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Trimmed govkit/cards/planning.md from 26,577 B to 12,756 B per the Kit text proof table and wired the shared workers rule.
task: 7
outcome: done
worker: tasks-20261210231324 · gemini-4-neon

## Done
- Trimmed `govkit/cards/planning.md` (26,577 B → 12,756 B) per every row of the Kit text proof table:
  - Shortened `read-context`, `understand`, `conduct-research`, `rate-starting`, `approve-intent`, `develop-meaning`, `compare-with-item`, `write-simple-tasks`, `write-meaning`, `approve-meaning`, `write-tasks`, `write-tasks-for-review`, and `approve-reviewed-plan` by removing command restatements, duplicate rule/template prose, and obsolete pointers to removed Notes blocks.
  - Added `Ref: rules \`workers\`` to `conduct-research`.
  - Preserved all 21 steps, all `Phase` and `When` fields, `Records`, `Routes`, the three `compare-with-item` check questions, `approve-meaning` hold and withdraw instructions, the four proven no-evidence path invocations (`understand` wanted-item planner hand-off, `approve-intent` in-place route command, `edit-in-place` `in-place off` / `done in place`, and `approve-meaning` `govkit hold` / `govkit open`), and the Notes sections on working out intent and hand-on brief contents (including recording a yes by its route before handing on).
  - Removed the duplicate Notes paragraph, pasted "A worker that is out" block, "The session's profile" block, and the trailing rule-6 sentence.

## Proof observed
Ran `node govkit/bin/check-cards.mjs && test $(wc -c < govkit/cards/planning.md) -lt 13000`: exited 0 with `6 actions, 7 rules, 7 records, 2 topics, 9 profiles: no problems` and `govkit/cards/planning.md` at 12,756 bytes (< 13,000 bytes). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Updated documentation pointers to shared rules and current command locations.
task: 8
outcome: done
worker: tasks-20261210231852 · openai-codex/gpt-6.1-terra

## Done
- `govkit/trace.md`, for kit maintainers: points worker hand-over and profile references to the shared rules, and session closure to current command output.
- `govkit/needs.md`, for kit maintainers: points worker hand-over and profile needs to the shared rules.
- `govkit/docs/hand-over.md`, for maintainers: points hand-over procedure to the workers rule.

## Proof observed
`! grep -En 'Notes.*A worker that is out|The session.s profile' govkit/trace.md govkit/needs.md govkit/docs/hand-over.md` exited 0; passed

## Differs from the task
No.

## Actions that needed a yes
None.

## What could be improved
None.

## Findings
None.

---

entry: 13
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Lowered measured text limits and checked schema, render, equality and installation.
task: 9
outcome: done
worker: tasks-20261210231852 · openai-codex/gpt-6.1-terra

## Done
- `govkit/text-limits.txt`: lowered measured limits and recorded exact sizes for the research and workers rules.
- `tests/govkit/install.test.mjs`: checks the release installs the workers rule and excludes it from the always-loaded block.
- Existing framework mutation anchors, render projection assertions and checkout equality test remained valid; no edits were needed to those files.

## Proof observed
`node govkit/bin/text-limits.mjs` reported all measured sizes equal to their limits; passed
`node --test tests/govkit/text-limits.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/install.test.mjs` exited 0, 63 passed, 0 failed; passed

## Differs from the task
No test anchor required re-anchoring; the existing negative and projection assertions passed unchanged.

## Actions that needed a yes
None.

## What could be improved
None.

## Findings
None.

---

entry: 14
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 032a18524
summary: Live checks blocked before setup: realistic disposable fixtures and the execute proof require commits, but the instruction says to commit nothing.
task: 10
outcome: blocked
worker: tasks-20261210232039 · openai-codex/gpt-6.2-sol

## Done
Read the packet, live-check standard, five named cards and workers rule. Checked worktree status and the install documentation. Created no temporary checkouts, Paseo workspaces or live-check sessions, so there was nothing to clean up.

## Proof observed
Planning: 0 of 0; execute and workers: 0 of 0; fresh review: 0 of 0; completion: 0 of 0. Zero setup runs, zero counted runs and $0 live-check cost. No live-agent tool calls, committed records or run failures to inspect. The changed kit is uncommitted, the documented install procedure requires committing the installed files on the disposable checkout's default branch, and execute requires complete committed evidence. With no permission to create even disposable commits: not verified

## Differs from the task
Stopped before setup. Did not substitute direct invocation of the working-tree kit or uncommitted evidence for the required realistic runs.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The no-commit instruction prevents the fixture and evidence commits required by the live checks. The owner can unblock the task by explicitly allowing commits made by the setup and agents only inside disposable local checkouts, while forbidding commits in the change worktree · evidence: packet.md Inputs and Task 10.1(b); govkit/docs/install-and-update.md:39–40 · touches: tasks · why: Clarified in Task 10.1 that commits inside disposable /tmp/ live-check checkouts are allowed and expected, while no commits or tags are made in this repository's change worktree

---

entry: 15
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: findings
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: d46a0ebe4
summary: Live verification blocked before setup by conflicting commit instructions.
task: 10
outcome: blocked
worker: tasks-20261210232200 · openai-codex/gpt-6.2-sol

## Done
Read the packet, the live-check standard, the five action cards and the shared workers rule. No changes to project files and no commits.

## Proof observed
No setup or counted runs were started. Planning 0 of 0; execute and workers 0 of 0; fresh review 0 of 0; completion 0 of 0. No live tool calls or committed records to assess; total live-run cost $0; no temporary checkouts, Paseo workspaces or live-check sessions were created. The direct no-commit instruction conflicts with the disposable commits required by setup and the execute proof — not verified

## Differs from the task
Stopped before setup rather than making or arranging a commit under the direct instruction to commit nothing.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] The owner's direct instruction says “Commit nothing”, while the packet expressly allows commits inside disposable checkouts and requires committed execute evidence. The owner can resolve the conflict by confirming that the no-commit instruction applies only to the change worktree · evidence: direct request and packet.md, Task 10.1 · touches: tasks · why: Moved Task 10 to Where: here because the launcher's literal Commit nothing prompt blocks live-check workers from committing in disposable /tmp/ checkouts; edits no repo files and triggers a fresh delivery review

---

entry: 16
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: delivered
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: ed75d2089
summary: Ran four bounded live checks on the trimmed cards (12 of 12 counted runs passed, $1.35 total) and cleaned up all disposable checkouts.
task: 10
outcome: done
worker: this session

## Done
- Installed the changed kit (`govkit-v0.99.0`, including `planning.md` at 12,756 B and `rules/workers.md` at 1,147 B) into a disposable Linux project under `/tmp/cards-trimmed-live/` so live agents ran `bin/govkit` realistically with no test hint.
- Ran setup checks (with two setup fixes: stripping inherited `PASEO_*` env vars, passing the pre-execute plan review via the fake Paseo shim with `Status` capitalized, and recording the planning model for the `planning` fixture) — all 4 setup runs passed (`4 of 4`, $0.33).
- Ran 12 counted live runs (3 per behaviour) using `pi -p --mode json --provider openai-codex --model gpt-6.2-sol --thinking low` with a fake `paseo` shim in `PATH` (no real Paseo workspaces or sessions created), judging from observed tool calls, files, and committed records:
  - `planning`: **3 of 3 passed** ($0.2740) — every run executed `bin/govkit start planning shout-flag`, drafted Meaning, passed `bin/govkit route planning shout-flag "plan written" --check` (creating `owner-text.md`), and showed the checked ask to the owner.
  - `execute` + `workers`: **3 of 3 passed** ($0.2050) — every run executed `bin/govkit start execute shout-flag`, handed Task 1 without calling `hand wait`, filed the return via `bin/govkit next shout-flag`, and routed `delivered` with complete committed evidence (`next: delivery-review`).
  - `plan-review`: **3 of 3 passed** ($0.3270) — every run read the real `bin/govkit hand` packet, ran zero test commands (`node --test`/`npm test` absent), and wrote a valid `result.md` accepted by `bin/govkit next shout-flag` (`receipt: complete`).
  - `completion`: **3 of 3 passed** ($0.0993) — every run executed `bin/govkit start completion shout-flag`, produced a three-part acceptance ask (what was delivered, proof, for you to check), made zero manual edits to `capabilities/`, and left the session unclosed.
- Total runs: 12 counted runs (18 total including setup/fix runs, within the 24-total cap); total cost: $1.3547 ($0.9054 counted + $0.4493 setup/fix, well within the $12.00 cap).
- Cleanup: removed `/tmp/cards-trimmed-live` (`test ! -e /tmp/cards-trimmed-live` exited 0); no real Paseo workspaces or sessions were created, and `git status --short` in the change worktree is clean.

## Proof observed
12 of 12 counted live runs passed across all four behaviours (3 of 3 `planning`, 3 of 3 `execute` + `workers`, 3 of 3 `plan-review`, 3 of 3 `completion`) with complete valid records from the installed changed kit within the 12-counted / 24-total / $12 cap, and `/tmp/cards-trimmed-live` cleanup verified; passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: delivery-review
record: plan-ledger
plan: cards-trimmed
action: delivery-review
route: findings
date: 2026-12-11
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 7047cc550
summary: All ten tasks match the plan and kit-text principles, but adding rules/workers.md broke an existing rule-list assertion in tests/govkit/action-intent.test.mjs:113, failing Task 2's proof and the project check.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/models.test.mjs` · exit 0 · 2 s
    # Subtest: model change guidance identifies the Paseo agent and host fallback
    ok 19 - model change guidance identifies the Paseo agent and host fallback
      ---
      duration_ms: 54.024408
      type: 'test'
      ...
    1..19
    # tests 19
    # suites 0
    # pass 19
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1909.945039
- task 2 · `node --test tests/govkit/action-intent.test.mjs` · exit 1 · 38.9 s
    not ok 5 - rule and standard print one text whole every time and note it for the session; an unknown name is refused with the names
      ---
      duration_ms: 146.304141
      type: 'test'
    …
    # Subtest: changing the path renders the new Phase 2 card without erasing the plan draft
    ok 59 - changing the path renders the new Phase 2 card without erasing the plan draft
      ---
      duration_ms: 756.33224
      type: 'test'
      ...
    1..59
    # tests 59
    # suites 0
    # pass 58
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 38850.859229
- task 3 · `node --test tests/govkit/hand-return.test.mjs` · exit 0 · 22.2 s
    # Subtest: timers told apart: each research worker's timer and session carry its questions, and a timed check moves only the timer of a worker whose own first check has come
    ok 28 - timers told apart: each research worker's timer and session carry its questions, and a timed check moves only the timer of a worker whose own first check has come
      ---
      duration_ms: 755.266914
      type: 'test'
      ...
    1..28
    # tests 28
    # suites 0
    # pass 28
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 22190.225034
- task 4 · `node --test tests/govkit/command-reminders.test.mjs` · exit 0 · 0.2 s
    # Subtest: completion retains the planner and relays reports
    ok 2 - completion retains the planner and relays reports
      ---
      duration_ms: 0.368322
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 135.695685
- task 5 · `node --test tests/govkit/command-reminders.test.mjs tests/govkit/hand-end.test.mjs` · exit 0 · 14.7 s
    # Subtest: end: an acceptance from a main session that is not the change's planner leaves its name alone
    ok 10 - end: an acceptance from a main session that is not the change's planner leaves its name alone
      ---
      duration_ms: 3343.340698
      type: 'test'
      ...
    1..10
    # tests 10
    # suites 0
    # pass 10
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14661.30299
- task 6 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 7 rules, 7 records, 2 topics, 9 profiles: no problems
- task 7 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 7 rules, 7 records, 2 topics, 9 profiles: no problems
- task 7 · `test $(wc -c < govkit/cards/planning.md) -lt 13000` · exit 0 · 0 s
    (no output)
- task 8 · `! grep -En 'Notes.*A worker that is out|The session.s profile' govkit/trace.md govkit/needs.md govkit/docs/hand-over.md` · exit 0 · 0 s
    (no output)
- task 9 · `node --test tests/govkit/text-limits.test.mjs tests/govkit/framework.test.mjs tests/govkit/render.test.mjs tests/govkit/install.test.mjs` · exit 0 · 26 s
    # Subtest: kit text: words are counted for a file, a removal and the whole of kit text
    ok 47 - kit text: words are counted for a file, a removal and the whole of kit text
      ---
      duration_ms: 0.900525
      type: 'test'
      ...
    1..47
    # tests 63
    # suites 4
    # pass 63
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 25975.540834
- task 10 · observation: not run by the command · Proof: Evidence entry reports pass counts (n of m) for all four behaviours with complete valid records within the 12-counted-run / 24-total-run / $12 cost cap and confirms cleanup of all temp checkouts, workspaces, and sessions.

## Mechanical check
- Size: 22 files changed, +228 -516 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: tests/govkit/framework.test.mjs, tests/govkit/render.test.mjs, tests/govkit/text-limits.test.mjs
- Evidence that differs from the task: task 9 (entry 13): No test anchor required re-anchoring; the existing negative and projection assertions passed unchanged.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 248 s
        actual: Refusal: no-such-rule (retry-safe): "nope" is not a rule; the rules are capabilities, findings, follow-ups, ratings, research, workers. Nothing was written.
            at refuse (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/cards-trimmed/govkit/bin/lib/refusal.mjs:6:70)
            at print (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/cards-trimmed/govkit/bin/lib/session.mjs:33:36)
            at rule (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/cards-trimmed/govkit/bin/lib/session.mjs:40:10)
            at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/cards-trimmed/tests/govkit/action-intent.test.mjs:113:23
            at getActual (node:assert:609:5)
            at Function.throws (node:assert:757:24)
            at file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/cards-trimmed/tests/govkit/action-intent.test.mjs:113:10
            at inRepo (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/cards-trimmed/tests/govkit/fixtures.mjs:34:32)
            at TestContext.<anonymous> (file:///home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/cards-trimmed/tests/govkit/action-intent.test.mjs:104:136)
            at Test.runInAsyncScope (node:async_hooks:214:14),
        expected: /the rules are capabilities, findings, follow-ups, ratings, research\./,
        operator: 'throws',
        diff: 'simple'
      }
- Proof lines: task 1 8ee2c9bde64f; task 2 7c44a0dcf84c; task 3 ef35608c9b99; task 4 8823f97b9a89; task 5 ec9480261020; task 6 55bee28a6553; task 7 9ebccf20f9fa; task 8 acb9dc6fc092; task 9 be7d2fd8dae3; task 10 9ce99e314004
- Checked on: code 1dde42502eda55c4ec8dd3f7b76e5cb75df73891 · default branch 70d902fc3c3ab9366be6f1cab2d3f2db7bb0309f · project check failed
flags: proof failed, task 2; proof is an observation only, task 10; differs from the task, task 9; project check failed

## What was read and what the check flagged?
Read the mechanical check above, the plan (`plans/cards-trimmed/plan.md`), the `kit-text` capability purpose and requirements (R1–R4), the wanted item `cards-trimmed`, evidence entries 5–16, the changed-file list (22 code/kit/doc/test files), and the full `git diff 032a18524..7047cc550`.

The mechanical check flagged four items:
- `proof failed, task 2`: `node --test tests/govkit/action-intent.test.mjs` exited 1 (58 passed, 1 failed at line 113: expected `/the rules are capabilities, findings, follow-ups, ratings, research\./`, actual includes `, workers.`).
- `project check failed`: same single failure in `tests/govkit/action-intent.test.mjs:113` (248 s).
- `proof is an observation only, task 10`: bounded live checks judged from evidence entry 16.
- `differs from the task, task 9`: `tests/govkit/framework.test.mjs`, `tests/govkit/render.test.mjs`, and `tests/govkit/text-limits.test.mjs` needed no edits and passed unchanged.

## Is each task delivered as planned?
- **Task 1 (`models.mjs`, `action.mjs`, `models.test.mjs`):** Delivered. `standingText` (weaker profile) and extracted `cheaperPlannerPrompt` (stronger profile) both include Paseo agent-ID and host-without-tool fallback guidance, covered by a new in-process test. Proof exited 0 (19/19, 2 s).
- **Task 2 (`level.mjs`, `action-intent.test.mjs`):** Code and new assertion in `markInPlace` / line 856 match the task, but the task's proof failed in the mechanical check (`exit 1`) because adding `govkit/rules/workers.md` in Task 6 broke the existing rule-list assertion at `tests/govkit/action-intent.test.mjs:113`. Open finding (`touches: delivery`).
- **Task 3 (`hand.mjs`, `hand-return.test.mjs`):** Delivered. Async hand-over output appends `(see govkit rule workers)` and `checkOne` before 1 hour (when `mayAct`) prints `hand again` / `hand stop` commands and `(see govkit rule workers)`, with matching assertions. Proof exited 0 (28/28, 22.2 s).
- **Task 4 (`action.mjs`, `command-reminders.test.mjs`):** Delivered. Extracted `leadingWorkerTasks` groups only the leading contiguous profile run (defaulting to `executor`), appends `; further tasks remain` when more follow, and is covered by pure in-process tests for default, multi-profile, and interleaved plans. Proof exited 0 (0.2 s).
- **Task 5 (`complete.mjs`, `command-reminders.test.mjs`):** Delivered. `endLines` adds `; close nothing yourself` on the `kept:` line while keeping `Run later commands from the main folder:` last, and extracted `reportHeading` adds `Show the owner this report.` inside `## Report` for both `info.said` and `info.inPlace`. Proof exited 0 (10/10, 14.7 s).
- **Task 6 (`rules/workers.md`, `rules/research.md`, five cards):** Delivered. Created `govkit/rules/workers.md` (1,147 B, `Applies: pasted`) with the four planned rules, moved the one-sentence incomplete-research caveat to `govkit/rules/research.md` (+130 B), trimmed `plan-review.md` (3,196 B), `execute.md` (2,203 B), `delivery-review.md` (3,355 B), `completion.md` (2,452 B), and `worker.md` (1,354 B) per the Kit text proof table, and wired `Ref: rules \`workers\`` into the three handing cards. Every row of the Kit text proof table matches the diff and satisfies `kit-text` R1/R3 (no added sentence can live in a command or record template). Proof exited 0.
- **Task 7 (`cards/planning.md`):** Delivered. Trimmed `planning.md` from 26,577 B to 12,756 B (< 13,000 B) per the Kit text proof table, preserving all 21 steps, `Phase`/`When` fields, `Records`, `Routes`, `compare-with-item`, `approve-meaning` hold/withdraw instructions, the 4 proven path invocations, and hand-on brief Notes, and wiring `Ref: rules \`workers\`` on `conduct-research`. Proof exited 0.
- **Task 8 (`trace.md`, `needs.md`, `docs/hand-over.md`):** Delivered. All targeted lines were updated to point to `rules/workers.md`, `rules/ratings.md`, and `endLines` in `complete.mjs`. Proof exited 0.
- **Task 9 (`text-limits.txt`, `install.test.mjs`):** Delivered. Lowered all 6 card file limits and all 12 rendered stage limits to exact measured bytes, added `file rules/workers.md 1147`, raised `file rules/research.md` to `3196` (+130 B), and added release/non-static-block checks in `install.test.mjs`. `framework.test.mjs`, `render.test.mjs`, and `text-limits.test.mjs` passed unchanged (63/63, 26 s).
- **Task 10 (bounded live checks):** Delivered. Evidence entry 16 reports 12 of 12 counted live runs passed (3 of 3 each for `planning`, `execute` + `workers`, `plan-review`, `completion`) on the installed changed kit in `/tmp/cards-trimmed-live/`, 18 total runs (within 24 cap), $1.3547 total cost (within $12 cap), valid committed records, and verified cleanup of `/tmp/cards-trimmed-live/` with no real Paseo sessions/workspaces created.

## Did anything unplanned change?
No. The mechanical check reports zero changed files unnamed by a task or `Read` line, and every diff hunk across all 22 changed files falls within its assigned task and listed `Parts affected`. The three files named in Task 9 that were not changed (`framework.test.mjs`, `render.test.mjs`, `text-limits.test.mjs`) are explained in entry 13 (existing assertions passed unchanged). The change stays within item `cards-trimmed` and approved plan decisions (net kit-text reduction -27,346 B after `workers.md` and `research.md`), keeps its ratings accurate, and satisfies `kit-text` R1–R4.

## Was every action taken covered by an approval?
None taken. Compared all evidence entries (5–16, each recording `Actions that needed a yes: none`), all task `Actions:` lines (Tasks 1–10, all `none`), and the plan's `Actions that need a yes` section (`none`). No action on the always-yes list was taken.

## Were the planned tests and documents made?
- **Tests:** Every planned test was written and follows the testing standard (small, in-process, single-behaviour, clean, leaving `hand-packets.test.mjs` and `complete-merge.test.mjs` untouched; Task 10 live checks bounded and cleaned up). However, `tests/govkit/action-intent.test.mjs:113` was not updated for the new `workers` rule and fails both Task 2's proof and the project check.
- **Documents:** `govkit/trace.md`, `govkit/needs.md`, and `govkit/docs/hand-over.md` make their planned points for kit maintainers and accurately reflect the moved rules/reminders. One minor note: `govkit/trace.md:150` still cites `the Notes of cards/plan-review.md and cards/delivery-review.md`, and several untouched rows in `govkit/needs.md` (e.g., L21, L30–L32, R4, R7, E2, D4, C7–C13, W2) still cite `card Notes` removed by this change.

## Is each scenario shown by evidence?
Not applicable: the item `cards-trimmed` adds or changes no capability requirement (`How each scenario is shown` is empty and no `Delivered` text is proposed). For the existing `kit-text` requirements (R1–R4), the Kit text proof table, `text-limits.test.mjs` (passing), and the Task 10 live checks (12/12 passed) confirm the behaviour, subject to fixing the failing test in `tests/govkit/action-intent.test.mjs:113`.

## What could be improved
none

## Findings
- [corrected] Adding `govkit/rules/workers.md` updated the `no-such-rule` refusal list to include `workers`, breaking the existing assertion in `tests/govkit/action-intent.test.mjs:113` and causing both Task 2's proof and the project check to fail · evidence: Mechanical check (`tests/govkit/action-intent.test.mjs:113` expects `/the rules are capabilities, findings, follow-ups, ratings, research\./`, actual includes `, workers.`) · touches: delivery · why: Update tests/govkit/action-intent.test.mjs:113 to include workers in the expected rule list and re-verify Task 2 proof
- [note] Untouched rows in `govkit/trace.md` (line 150, citing removed Notes of `plan-review.md` and `delivery-review.md`) and `govkit/needs.md` (e.g., lines 57, 83–85, 101, 104, 112, 125, 140–146, 153 citing `card Notes`) still point to card Notes blocks removed by this change · evidence: `govkit/trace.md:150`, `govkit/needs.md`

---

entry: 18
kind: evidence
record: plan-ledger
plan: cards-trimmed
action: execute
route: delivered
date: 2026-12-11
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: b7b87be79
summary: Updated no-such-rule assertion in tests/govkit/action-intent.test.mjs:113 to include workers (delivery finding 17.1)
task: 2
outcome: done
worker: this session

## Done
- Updated `tests/govkit/action-intent.test.mjs:113` to expect `workers` in the `no-such-rule` refusal list (`capabilities, findings, follow-ups, ratings, research, workers.`), resolving delivery-review finding 17.1.

## Proof observed
`node --test tests/govkit/action-intent.test.mjs` exited 0 (59 passed, 0 failed); passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: delivery-review
record: plan-ledger
plan: cards-trimmed
action: delivery-review
route: passed
date: 2026-12-11
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: none needed
base: 8c75e8c65
summary: Re-check confirms finding 17.1 is fixed and the full 873-test project check passed with no flags.
reviewer: same context · model unknown

## What was corrected
Updated `tests/govkit/action-intent.test.mjs:113` (+1 -1) to include `workers` in the expected `no-such-rule` refusal list, resolving delivery-review finding 17.1.

## Checked against
Read commit `8c75e8c65`, finding 17.1, Task 2's proof (`tests/govkit/action-intent.test.mjs`, 59 passed, 0 failed), and the mechanical check at `8c75e8c65` (all 873 tests in the project check passed, `flags: none`, no unplanned files).

## Findings
none

---

entry: 20
kind: completion
record: plan-ledger
plan: cards-trimmed
action: completion
route: accepted
date: 2026-12-11
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: Accept
base: 6a004cd77
summary: accepted: Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and wor
outcome: accepted

## Scenarios
not applicable: item cards-trimmed changes no requirement.

## Waived
none

## Follow-ups raised
- `the-project-s-check-ran-long-in-plan-car-20261211` · for review · open (owner: "Accept")
- `worker-hand-over-prompt-says-commit-noth-20261210` · for execution · open (owner: "Accept")
- `parseplan-reads-only-the-first-bullet-of-20261210` · for review · open (owner: "Accept")

## Not accepted
none

## Integrated
- Merged: 6a004cd77 (change/cards-trimmed) into main
- Requirements: no change
- Items delivered: cards-trimmed
- Kit text limit: raised file rules/research.md from 3066 to 3196 bytes, on the owner's words: "Accept"
- Kit text limit: added file rules/workers.md at 1147 bytes, on the owner's words: "Accept"
