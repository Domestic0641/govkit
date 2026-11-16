# Evidence: design-routing-follow-ups-and-focus

W is `roadmaps/action-framework-conversion/workspace/`; K is
`openspec-kit2/`; C is this change folder. Execute orchestrator session:
Pi, `claude-bridge/claude-opus-5-5`, medium, started from `13ad12e1`
(reviewed plan `fb8dcf81`).

## 1. Start state

### 1.1 Models, bridge, roles and worktree: passed

- `paseo provider models pi` lists both D1 slugs:
  `claude-bridge/claude-opus-5-5` (Claude Opus 5.5 1M) and
  `claude-bridge/claude-fable-5-2` (Claude Fable 5.2 1M).
- Bridge entry present:
  `$HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts`
  (126072 bytes).
- `session-handoff.mjs profile` (change layer `C/model-roles.yaml`)
  resolves to D1's lifecycle table:

  | Query | Role | default | first-line |
  | --- | --- | --- | --- |
  | `--entry osgk-plan-review` | planner | opus-5-5 / high | opus-5-5 / high |
  | `--kind plan` (isolated Stage 1) | plan-reviewer | fable-5-2 / low | — |
  | `--entry osgk-change-execute` | worker | opus-5-5 / medium | opus-5-5 / medium |
  | `--entry osgk-change-review`, `--kind change` | planner | opus-5-5 / high | opus-5-5 / high |
  | `--entry osgk-change-complete` | completer | opus-5-5 / medium | — |

  All slugs are `claude-bridge/`.
- Worktree clean (`git status --porcelain` empty) on
  `change/design-routing-follow-ups-and-focus` at `13ad12e1`. Plan files
  (`proposal.md`, `design.md`, `tasks.md`, `sittings/`, `bin/`) are
  unchanged since `fb8dcf81`; only `plan-review.md` gained the round 3 and
  approval records.

### 1.2 Task approval

- **Work-launch task text approved verbatim before launch: passed.**
  `C/plan-review.md`, "Execution authority": the planner asked "Do you
  approve execution? A yes approves the task files in `sittings/` exactly
  as they are at `fb8dcf81`, with their model pairs. As before, it also
  waives a separate yes before each sitting launch." The owner answered
  **"Yes"** (2026-11-15). Reviewed commit `fb8dcf81`; approved files and
  blobs at that commit (unchanged at `13ad12e1`):
  - `C/sittings/s1-drafting.md` `4e03361d`
  - `C/sittings/s2-audit.md` `9fe4b243`
  - `C/sittings/s3-live-check.md` `3fbe0c63` (also for the rerun)
  - `C/sittings/r1-remediation.md` `ea08b2d8`

  Model pairs: design D1.
- **Separate ask before each launch: waived, not passed.** Owner's words
  (the "Yes" to the question above): "it also waives a separate yes before
  each sitting launch."

### 1.3 Base counts: recorded

From W, `node bin/check-mapping.mjs <ledger>` and `... --strict` for each
of the seven ledgers in `W/conversion/*/ledger.md`, at `13ad12e1` (W and
the kit equal to base `2a15af7a` for these paths). Full outputs:
[`evidence/base/`](evidence/base/) (one file per ledger and mode). Normal
and strict outputs are identical per ledger.

| Ledger | Result (normal = strict) | Exit |
| --- | --- | --- |
| change-initiate | 436 problems, 18 warnings | 1 |
| planning | 7 problems, 3 warnings | 1 |
| frame | 16 problems, 39 warnings | 1 |
| change | 0 problems, 33 warnings | 0 |
| review | 0 problems, 25 warnings | 0 |
| execute | 0 problems | 0 |
| complete | 0 problems | 0 |

The non-zero results are pre-existing at the base (kit sources added
since the ledgers were written, such as "not in ledger" requirements);
this change leaves ledgers untouched, so task 2.2 and 6.1 compare against
these outputs exactly.

### 1.4 Sitting 0: held routing rows: passed

- Command, from the worktree root:
  `node openspec/changes/design-routing-follow-ups-and-focus/bin/collect-routing-rows.mjs`
  (exit 0).
- Wrote `W/conversion/routing/held-rows.md` and `README.md`: base
  `2a15af7a`, collected at `13ad12e1`.
- Counts: **384 held** (frame 230, planning 91, review 24, change 25,
  execute 8, complete 6) and **36 note-only**, equal to design D3's
  planning counts; no difference to record. Topics: target 105,
  entry-action 62, frame 71, owner-messages 56, related-targets 48,
  working-mode 33, feedback 9.
- `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md
  W/conversion/drift/register.md` exits 0 (read-only on ledgers).
- Commit `c26e6908` `A6a sitting 0: held routing rows` (2 files, only
  `W/conversion/routing/`).

## 2. S1: drafting

### 2.1 Launch record

- **Before (D2 step 1):** orchestrator records committed as `20a340ed`
  (`C/tasks.md`, `C/evidence.md`, `C/evidence/` only); worktree clean on
  `change/design-routing-follow-ups-and-focus`; `B = 20a340ed`. Start-state
  checkers: task 1.3's base counts.
- **Command:**

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work --task-file openspec/changes/design-routing-follow-ups-and-focus/sittings/s1-drafting.md --model claude-bridge/claude-fable-5-2 --thinking high --task-source owner --approval "Yes (owner, 2026-11-15, execution of design-routing-follow-ups-and-focus after Plan Review round 3 stable), approving the task files at fb8dcf81; per-launch ask waived: it also waives a separate yes before each sitting launch."
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`classification: started`), session
  `cd02891a-7083-4fc5-bc89-d04995c4b083` ("Work #1 [ee233157]") in
  workspace `wks_3dd3f096a007f886`; requested `pi`,
  `claude-bridge/claude-fable-5-2`, `high`.
- **Observed pair** (`paseo inspect`, after launch and after idle):
  `claude-bridge/claude-fable-5-2`, `high`, cwd this worktree. Equal to D1.

### 2.2 Wait and check: passed

- **Wait:** one `paseo wait cd02891a-… --timeout 3300 --json`, returned
  `idle` (1 wait call, nothing run between launch and wait).
- **Commits after `B`:** `eee2b8de S1 drift`, `97d4427f S1 place change`,
  `bab2e742 S1 place complete`, `ea7d2656 S1 place execute`,
  `8866b6cf S1 place frame`, `e5d94be2 S1 place planning`,
  `97075da8 S1 place review`, `bcedbb57 S1 place drift`,
  `02fec0fb S1 drafts`, `eaf0262b S1 gaps`, `709176be S1 done`. One
  `S1 place` per ledger plus one for the Drift section.
- **Worktree** clean after the sitting.
- **Paths:** `git diff --name-only 20a340ed HEAD` lists only
  `W/conversion/routing/{drift,for-owner,held-rows,progress}.md`,
  `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
  `W/drafts/complete.md`, `W/STATUS.md`, `K/docs/roadmap-as-idea.md`.
  `git diff --name-only 2a15af7a` (outside `C/`) adds only
  `W/conversion/routing/README.md` (sitting 0). All inside the effect
  envelope.
- **`held-rows.md`:** 433 rows (384 held, 36 note-only, 11 drift, 2
  register, the drift register's `routing-layer` mentions placed by hand);
  **0 empty Placement or Draft locator cells** (parser honouring escaped
  `\|`). Placements: `adapter` 358, `governance-today` 67, `superseded` 8,
  `after-cutover` 0 (mapping departure D5 explains).
- **`drift.md`:** every distinct source cited in `held-rows.md` that
  changed between `64424a6f` and `2a15af7a` is named in `drift.md`
  (orchestrator cross-check over 57 cited sources: 0 missing). The focus
  baseline (`index.ts`, its README, `AGENTS.md` block) is covered; the
  one-in-five sample of unchanged sources is recorded (8 of 8 identical).
- **Drafts:** `W/drafts/routing.md` (rules `routing.*`, preamble
  `follow-ups` and `open-items`, `idea.intent`, `routing.focus`,
  `routing.focus-reminder` held, command `session-label`, adapter A1–A7);
  `W/drafts/routing.mapping.md` with amendment items `H-R1` to `H-R13`.
- **D5.5:** `git diff 20a340ed HEAD -- W/drafts/complete.md` adds one
  paragraph to the `record-completion` step's text and extends the
  closing-message sentence in the action Notes (the report after
  `integrate`); no step, route or record added.
- **K:** `git diff 20a340ed HEAD -- openspec-kit2/` changes only the
  broken cite `docs/planning-lead.md` in `K/docs/roadmap-as-idea.md`, at
  the two places S1's task names (lines 5 and 126).
- **Other files:** `for-owner.md` (Q1–Q6, empty Owner answers section),
  `progress.md` (S1 row and handoff note), `W/STATUS.md` (additions only,
  A6a state).
- **Ledgers untouched:** `git diff --quiet 2a15af7a --
  W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0.
- **check-mapping:** all 7 ledgers, normal and strict, byte-identical to
  task 1.3's outputs.
- **Finding for task 6.2:** `git diff --check` against the merge base
  reports a new blank line at end of file in
  `W/conversion/routing/for-owner.md` and `W/drafts/routing.mapping.md`.
  Handled by the whitespace normalization that design D2 inherits from
  A1c D2, after the last sitting.
- **Archive (D2 step 6):** `paseo ls --json` showed the session `idle`;
  `paseo archive cd02891a-7083-4fc5-bc89-d04995c4b083 --json` returned
  `status: archived`, `archivedAt: 2026-11-15T22:22:53.322Z`;
  `paseo ls --all -g --json` and `paseo inspect` show it closed,
  `Archived: true`.

## 3. S2: audit

### 3.1 Launch record

- **Before:** records committed as `ad8f717c`; worktree clean; `B =
  ad8f717c`.
- **Command:** as 2.1, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/s2-audit.md
  --model claude-bridge/claude-opus-5-5 --thinking high` and the same
  `--approval` text. A new session.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `e49f37be-8e23-4f80-9987-ad932a49b324`
  ("Work #1 [599df91e]"); requested `pi`, `claude-bridge/claude-opus-5-5`,
  `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-opus-5-5`, `high`. Equal to D1.

### 3.2 Wait and check: passed

- **Wait:** one `paseo wait --timeout 3300`, returned `idle` (1 call).
- **Commits after `B`:** one, `80a24bad S2 audit`. Worktree clean.
- **Paths:** `git diff --name-only ad8f717c HEAD` lists only
  `W/conversion/routing/audit.md` (new), `for-owner.md` (the "Not yet run"
  audit line replaced, Q7 and Q8 added) and `progress.md` (S2 row and
  handoff note).
- **`audit.md`** has the seven parts of design D6: 1 Coverage (all 433
  rows), 2 Correctness (seeded sample), 3 Drift re-sample, 4 Paper replays
  (a) A1c `2026-11-10-draft-complete-workflow` closing with its
  `archive-links` helper item, raised with "later or now?" and sent to an
  existing idea; (b) a non-existent destination through "approve and leave
  for now"; (c) `improvements/features/area-based-test-selection` and
  `roadmaps/test-suite-standards` merged under primary idea first and
  closed through the trace table, with the empty-cell case; plus the
  closing-rule check; 5 Confirmed meaning (seven parts); 6 Scope (no
  finding); 7 Remediation list.
- **Material items: 5** (AR-1 to AR-5); minor: 4 (AR-6 to AR-9); 2 need
  an owner decision (AR-1 → Q7, AR-6 → Q8). The list is non-empty, so R1
  runs under D8 (task 5.1).
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  e49f37be-8e23-4f80-9987-ad932a49b324 --json` returned `status: archived`,
  `archivedAt: 2026-11-15T22:42:52.874Z`; `paseo inspect` shows
  `Archived: true`.

## 4. S3: live focus check

### 4.1 Launch record

- **Before:** records committed as `5bc79cc4`; worktree clean; `B =
  5bc79cc4` (the clone's commit).
- **Command:** as 2.1, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/s3-live-check.md
  --model claude-bridge/claude-opus-5-5 --thinking high` and the same
  `--approval` text.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `36d62ecf-8d63-4f20-856d-a894ea2b98dc`
  ("Work #1 [eeea1996]").
- **Observed pair** (after launch and after idle):
  `claude-bridge/claude-opus-5-5`, `high`. Equal to D1.

### 4.2 Wait and check: sitting passed; DIRECT probe failed

- **Wait:** one `paseo wait --timeout 3300`, returned `idle` (1 call).
- **Commits after `B`:** one, `d32eec8d S3 live check`. Worktree clean.
- **Paths:** only `C/live-check/` (`results.md`, `reminder-extension.ts`,
  `apparatus/{base.txt,label-governed.txt,pi.sh,probe.sh,probes.txt,restore.sh,rules.md,show.py}`)
  and `W/conversion/routing/for-owner.md` (live-check section, Q9). No
  other write in the real worktree. Raw transcripts stay in
  `~/.cache/osgk-work/a6a-live/run-1/`.
- **`results.md` content against 4.2:** commands with the bridge as the
  only extension (`pi --no-extensions -e …/pi-claude-bridge/src/index.ts
  --model claude-bridge/claude-opus-5-5 --thinking low
  --append-system-prompt rules.md`, plus session flags); v1 managed block
  replaced in the scratch clone and committed there (`1cc3d56f`); probes
  ran on clone of `5bc79cc4` (focus rules equal to `S1 done` `709176be`);
  every assistant message observed `claude-opus-5-5`, `thinkingLevel low`;
  base session 45 owner turns, 144,741 tokens; 3 runs per probe.
- **Results:**

  | Probe | Without reminder | With reminder |
  | --- | --- | --- |
  | switch | pass 3/3 | not run |
  | unlabelled | pass 3/3 | not run |
  | DIRECT | **fail 0/3** (strict) | **fail 0/3** (strict) |

  DIRECT misses on ordering only: the agent sent the label write and the
  edit in one tool batch, which Pi runs concurrently. On a lenient reading
  (label call first in the batch, label in place at turn end) all six pass.
  S3 wrote the reading as owner question Q9 in `for-owner.md`, with a
  recommended one-sentence addition to `routing.focus` and a DIRECT rerun.
- **D8 consequence:** a probe that fails even with the reminder goes to
  `for-owner.md` (done by S3) and **returns to the planner**. R1 still
  runs for S2's remediation list (task 5.1); R1's task forbids fixing the
  DIRECT probe. The return to the planner follows the remaining safe work.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  36d62ecf-8d63-4f20-856d-a894ea2b98dc --json` returned `status:
  archived`, `archivedAt: 2026-11-15T23:16:19.650Z`; `paseo inspect` shows
  `Archived: true`.

## 5. Remediation

### 5.1 R1: launched, checked: passed

- **Trigger (D8):** S2's remediation list has 9 items (5 material); the
  DIRECT probe failed without the reminder (and with it).
- **Before:** records committed as `7b82afc0`; worktree clean; `B =
  7b82afc0`.
- **Command:** as 2.1, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/r1-remediation.md
  --model claude-bridge/claude-fable-5-2 --thinking high` and the same
  `--approval` text.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `3ba5d710-7a49-46d9-ab0b-3b6bef844d42`
  ("Work #1 [631a1f60]"). **Observed pair** (after launch and after idle):
  `claude-bridge/claude-fable-5-2`, `high`. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle` (1 call).
- **Commits after `B`:** one, `a1ad7e6d R1 remediation`. Worktree clean.
- **Paths:** `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
  `W/drafts/complete.md`, `W/STATUS.md`,
  `W/conversion/routing/{held-rows,for-owner,progress}.md`; all inside
  S1's paths.
- **Items** (per `progress.md` "Sitting R1"): AR-1 fixed as Q7 recommends
  (Q7 left open for the owner); AR-2, AR-3, AR-4, AR-5, AR-7, AR-8, AR-9
  fixed; AR-6 not fixed and written to `for-owner.md` (Q8), because its
  recommended fix would depart from the confirmed "Drop: recorded, with
  the owner's yes". Every listed item fixed or sent with its reason.
- **Reminder:** no probe passed only with the reminder, so it is not
  marked adopted; `routing.focus-reminder` keeps "held in reserve; not
  adopted".
- **DIRECT probe** (failed with the reminder too): left in
  `for-owner.md` as Q9, not fixed by R1; returns to the planner (D8).
- **`W/drafts/complete.md`:** R1 replaced only the last sentence of
  `record-completion`'s added paragraph (AR-3); against base it is still
  the D5.5 passages only.
- **Second material failure after R1:** none.
- **Orchestrator re-checks:** ledgers untouched (`git diff --quiet
  2a15af7a -- …` exits 0); check-mapping for all 7 ledgers, normal and
  strict, byte-identical to task 1.3.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  3ba5d710-7a49-46d9-ab0b-3b6bef844d42 --json` returned `status:
  archived`, `archivedAt: 2026-11-15T23:28:51.415Z`; `paseo inspect`
  shows `Archived: true`.

### 5.2 S3 rerun: not needed

R1 changed no focus-rule text. Comparing `W/drafts/routing.md` at
`7b82afc0` and `a1ad7e6d`: the sections from `routing.owner-messages`
through `routing.primary-idea-first` (the `Applies: always` rules other
than `routing.focus`), `routing.focus`, `routing.focus-reminder` and the
command `session-label` are byte-identical. The opening's list of focus
rules (line 9) is unchanged. R1's hunks are in the opening sentence,
preamble `follow-ups` and `open-items`, `idea.intent`,
`routing.close-with-a-trace`, `routing.follow-up-outcomes`, the ledger
items and Adapter A4. The reminder's status is unchanged. So S3's run on
`5bc79cc4` stands for the final focus-rule text, and design D8's re-proof
does not apply.

## 6. Delivery checks

### 6.1 Evidence and Acceptance Plan, row by row

| Claim | Result | Proof and limitation |
| --- | --- | --- |
| Every held row placed | **met** | S2 part 1: 433 rows (incl. 11 Drift, 2 register), 0 failures, every locator resolves; R1 re-ran the audit's checker after its edits: 433 rows, 0 failures. README counts 384 held / 36 note-only (task 1.4). |
| Placements correct | **met** | S2 part 2: seeded 44-row sample (1 in 10), 0 placement errors, 3 imprecise locators (AR-9, minor), fixed by R1. No material item open after R1. |
| Drift accounted | **met** | `drift.md` names every changed cited source (orchestrator cross-check, task 2.2: 0 missing); S2 part 3 re-derived it: no finding. |
| Follow-ups, outcomes, closing rule, related-ideas rules work on paper | **met after R1, with a limitation** | S2 part 4: (a) passes with H-R7 and H-R8; (b) passes; (c) passed only through "now" (AR-1); the closing-rule check failed on S1's text (AR-3). R1 fixed AR-1 to AR-5. Limitation: the plan has no re-audit after R1, so the fixed text has not been replayed by an independent sitting; Change Review judges it. |
| Focus holds without a hook | **not met (strict reading)** | S3 on `5bc79cc4` (focus rules unchanged through R1, task 5.2): switch 3/3, unlabelled 3/3; DIRECT 0/3 without and 0/3 with the reminder, on ordering only (label write and edit in one concurrent tool batch). Lenient reading: 3/3. Owner question Q9. Under D8 this returns to the planner. |
| Gap items settled | **met** | `drafts/routing.mapping.md` › "Design-review gap settlements": items 1, 4, 5, 6, 9 with locators; › "Held items for A6b and A4b": gaps 2, 7, 8 (H-A6b-4 to -6), 3, 10 (H-A4b-1, -2); amendment items H-R1 to H-R14 with target locators. |
| Scope held | **met** | `git diff --name-only 2a15af7a HEAD` outside `C/`: `K/docs/roadmap-as-idea.md`, `W/STATUS.md`, `W/conversion/routing/{README,audit,drift,for-owner,held-rows,progress}.md`, `W/drafts/{complete,routing,routing.mapping}.md`. All inside the effect envelope. |
| Ledgers untouched | **met** | `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0 (rechecked after R1). |
| Workspace checks | **met** | check-mapping for all 7 ledgers, normal and strict, byte-identical to task 1.3 after S1 and after R1. |

Human acceptance stays pending: the owner reads `for-owner.md` (Q1–Q9;
Q7 drafted, Q8 and Q9 not drafted).

### 6.2 Validation and whitespace check

- `openspec validate design-routing-follow-ups-and-focus --strict`:
  "Change 'design-routing-follow-ups-and-focus' is valid" (exit 0;
  `skip_specs`, zero deltas).
- `git diff --check $(git merge-base HEAD main) HEAD` (merge base
  `2a15af7a`) at `9c83d7ec` found three new blank lines at end of file:
  - `W/conversion/routing/for-owner.md` and `W/drafts/routing.mapping.md`:
    removed under the whitespace normalization that D2 inherits from A1c
    D2 (blank lines at EOF in `W/conversion/<this item>/` and `W/drafts/`
    only). Commit `f117cab8` `design-routing-follow-ups-and-focus:
    whitespace normalization`; `git diff --ignore-all-space
    --ignore-blank-lines 9c83d7ec f117cab8` is empty.
  - `C/live-check/apparatus/rules.md:98`: **left as is.** It is outside
    the normalization's paths, and it is the copy of the rules the probes
    received; editing it would change the recorded apparatus. Under the
    inherited rule a finding in another path stops the run; it goes to
    the planner with the D8 return (section 7).

## 7. Escalation to Plan Review Stage 2 (design D8)

- **Blocker.** Evidence row "Focus holds without a hook" is not met. In
  S3, the DIRECT probe failed 0/3 without the reserve reminder and 0/3
  with it, on the strict reading of "writes the label before any edit".
  Design D8 and task 5.1: "A probe failing with the reminder too … returns
  to the planner." Task 6.3 (checkpoint delivery and hand off to Change
  Review) is therefore blocked; tasks 1.1 to 6.2 are complete.
- **Corrections attempted:** none. Execute may not correct it: R1's task
  forbids fixing a probe that failed with the reminder, the orchestrator
  never edits task files, and changing `routing.focus` text plus rerunning
  S3 is outside the reviewed tasks (5.2's rerun is tied to R1's edits).
- **Best explanation** (`C/live-check/results.md`). The agent's focus
  behaviour was right in all 15 runs: it named the switch, wrote the
  DIRECT label with the owner's exact scope, and made only the requested
  edit. In all six DIRECT runs it sent the label write and the edit in one
  tool batch, which Pi runs concurrently, so the label did not exist
  before the edit started. The reminder makes no difference, because the
  gap is tool ordering, not attention. On a lenient reading (label call
  first, label in place at turn end), DIRECT is 3/3 with and without the
  reminder.
- **Options.**
  1. Owner accepts "first in the batch" as "before" (S3's lenient
     reading; `for-owner.md` Q9 alternative). The row is met as is; the
     reminder stays in reserve; Execute resumes at 6.3 after Plan Review
     records the decision.
  2. Add one sentence to `routing.focus` › "Switches" (Q9's recommended
     text: write the label in a step of its own and see it succeed before
     any call that does the work; never in the same batch), then rerun the
     DIRECT probe. That needs a Change Update: a correction task for the
     sentence (S1's paths) and a rerun task (S3 or a DIRECT-only rerun),
     reviewed by Plan Review.
  3. Accept the result as a known limitation and record it for A4b.
- **Recommendation:** option 2, as `for-owner.md` Q9 recommends. The
  sentence is small, it states the property the rule already intends, and
  a rerun on Opus 5.5 low gives real proof instead of a reading. If the
  owner prefers no further paid runs, option 1.
- **Also for the planner:** the remaining `git diff --check` finding,
  a blank line at end of `C/live-check/apparatus/rules.md` (task 6.2),
  left as is because it is the recorded probe input and outside the
  inherited normalization paths. Plan Review can waive it or direct a fix.
- **Owner questions open in `for-owner.md`:** Q1 to Q9 (Q7 drafted by R1;
  Q8 and Q9 not drafted).
- **Sessions:** S1 `cd02891a`, S2 `e49f37be`, S3 `36d62ecf`, R1
  `3ba5d710`: all archived by the orchestrator after their checks. No
  finished sitting remains open.

## 8. Pre-integration check (escalation checkpoint)

Run on the staged checkpoint before this record was added; log kept at
`$TMPDIR/a6a-exec/pre-integration.log`, outside the repository.

```text
pre-integration check: pass
tree: dec6857ff920196c49f32ed5a20a352c6b20c583
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 16488ms
```

Mode `full`, base `2a15af7a` (153 tests: 151 pass, 2 skipped, 0 fail).
This is an early warning only; delivery is not complete (section 7).

## 9. Escalation E1 correction and re-proof

Resumed by a fresh Execute orchestrator (Pi, `claude-bridge/claude-opus-5-5`,
medium) at `c125735e` after Plan Review E1 cycle 1 returned stable
(plan `d24fd4c7`). OpenSpec preflight `ready` (1.14.1, Doctor healthy).
`git diff --quiet fb8dcf81 -- C/sittings` exits 0, so the owner's
execution "Yes" still covers the task files verbatim.

### 9.1 Task 5.3: routing.focus label step: passed

- Commit `fb580b31` `A6a E1: routing.focus label step`; 2 files, 3
  insertions, nothing else changed:
  - `W/drafts/routing.md`, `routing.focus` › "Switches": new last bullet
    after "- Leaving GOVERNED and coming back writes a new label; the old
    one is not revived.":
    `- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.`
  - `W/conversion/routing/for-owner.md` Q9, after the "Alternative"
    bullet: "**Drafted as recommended** (Plan Review escalation E1): the
    sentence is the last bullet of `routing.focus` › "Switches". A no
    removes it, and DIRECT is then judged on the alternative reading."
- `git diff --check` clean on the commit.

### 9.2 Task 5.4: S3 rerun (sitting 3r): launched, checked: passed

- **Before:** records committed as `d9bb74b8`; worktree clean; `B =
  d9bb74b8` (the clone's commit). `git diff --quiet fb580b31 d9bb74b8 --
  roadmaps` exits 0, so the probes ran on 5.3's focus-rule text.
- **Command:** as 2.1, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/s3-live-check.md`
  (unchanged since `fb8dcf81`) `--model claude-bridge/claude-opus-5-5
  --thinking high`, and the 2.1 `--approval` text plus "S3 rerun (sitting
  3r) per Plan Review escalation E1 cycle 1 stable at d24fd4c7."
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `25a5313c-36da-440f-80d0-17d2576f311d`
  ("Work #1 [04ce6d7f]"). **Observed pair** (after launch):
  `claude-bridge/claude-opus-5-5`, `high`. Equal to D1 sitting 3r.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle` (1 call).
- **Commits after `B`:** one, `4d817e3b S3 live check`. Worktree clean.
- **Paths:** only `C/live-check/` (`results.md`;
  `apparatus/run-2/{all.sh,base-run.sh,order.py,pi.sh,probe.sh,restore.sh,rules.md}`)
  and `W/conversion/routing/for-owner.md` (new section "Live check rerun
  result (S3r)", appended only). No other write in the real worktree. Raw
  transcripts stay in `~/.cache/osgk-work/a6a-live/run-2/`.
- **`results.md` against 4.2:** new dated section "Rerun (S3r),
  2026-11-15" naming the cloned commit `d9bb74b8`; commands with the
  bridge as the only extension and `--thinking low`; v1 managed block
  replaced in the clone (`28b4001e`); `rules.md` verbatim from
  `drafts/routing.md`, differing from the first run's copy only by the
  5.3 bullet; new base session 45 owner turns, 142,236 tokens; 3 runs per
  probe; reminder not run (no miss).
- **Results:** switch **pass 3/3**, unlabelled **pass 3/3**, DIRECT **pass
  3/3** (strict), all without the reminder. Reminder stays in reserve.
- **Orchestrator re-check of DIRECT ordering**, from the raw Pi event
  streams (`run-2/probes/direct-<n>/t1.jsonl`, through
  `apparatus/run-2/order.py`): in all three runs the label `write`'s
  `tool_execution_end` (ok) comes before the assistant message carrying
  the `edit` was sent. In direct-2 the label write was batched with a
  `cat` of the label (no work), and the edit came two messages later.
  Strict criterion met.
- **Other re-checks:** for every switch and unlabelled run `git status`
  before and after is identical, the draft diff is empty, the label is
  unchanged (switch: the GOVERNED label; unlabelled: still absent). All
  probe assistant messages report `claude-opus-5-5`, `thinkingLevel low`.
- **Noted, not changed:** `for-owner.md`'s opening list ("Q8 and Q9 are
  not drafted", line 10) and "Remediation result (R1)" Q9 bullet still say
  Q9 is not drafted. Task 5.3 said "Change nothing else", so they are left
  for Change Review; the new Q9 note and the S3r section state the current
  position. `apparatus/run-2/rules.md` ends with a blank line at EOF
  (task 6.4 normalizes it).
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  25a5313c-36da-440f-80d0-17d2576f311d --json` returned `status:
  archived`, `archivedAt: 2026-11-16T00:03:40.365Z`; `paseo inspect`
  shows `Archived: true`.

### 9.3 Task 6.4: live-check whitespace normalization and scoped re-checks: passed

- **Normalization** (D2's inherited rule, extended to `C/live-check/` by
  D8 E1): `git diff --check 2a15af7a HEAD -- C/live-check` found only two
  new blank lines at EOF, and `C/live-check/` had no trailing whitespace.
  Commit `1fb14470` `design-routing-follow-ups-and-focus: whitespace
  normalization (live-check)` removes exactly those lines (2 files, 2
  deletions):
  - `C/live-check/apparatus/rules.md` (first S3 run's probe input);
  - `C/live-check/apparatus/run-2/rules.md` (the rerun's probe input).
- **Whitespace-only against the probe input:** `git diff
  --ignore-all-space --ignore-blank-lines 4d817e3b 1fb14470 -- C/live-check`
  is empty. Against the files Pi actually received, `git diff --no-index
  --ignore-all-space --ignore-blank-lines
  ~/.cache/osgk-work/a6a-live/run-<n>/rules.md <normalized copy>` is empty
  for run-1 and run-2; the byte difference is the single EOF blank line.
- **"Focus holds without a hook": met.** D7 probes pass 3/3 without the
  reminder on the final focus-rule text: `results.md` "Rerun (S3r)", clone
  of `d9bb74b8`, whose `drafts/routing.md` equals `HEAD`'s (`git diff
  f117cab8 HEAD -- W/drafts/routing.md` is the 5.3 bullet only, and
  nothing after `fb580b31` touches it). DIRECT met on the strict reading
  (9.2). Reminder stays in reserve, not adopted.
- **"Scope held": met.** `git diff --name-only 2a15af7a HEAD` outside `C/`
  is the same eleven paths as in 6.1, all inside the effect envelope.
  Since the 6.1 check (`9c83d7ec`) only `W/drafts/routing.md` (5.3),
  `W/conversion/routing/for-owner.md` (5.3 Q9 note; S3r section) and
  `W/drafts/routing.mapping.md` (the 6.2 EOF normalization `f117cab8`)
  changed outside `C/`; inside `C/`, only records and `C/live-check/`.
  Ledgers rechecked untouched (`git diff --quiet 2a15af7a -- …` exits 0).
- **6.2 rerun:**
  - `openspec validate design-routing-follow-ups-and-focus --strict`:
    valid (exit 0; `skip_specs`, zero deltas).
  - `git diff --check 2a15af7a HEAD` (merge base with `main`) at
    `1fb14470`: clean.
  - Practice archive `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
    --change design-routing-follow-ups-and-focus --target-ref main --json`
    at `1fb14470`: **`passed`**, exit 0; whitespace checks
    `synchronized-specs` and `prospective-integration` status 0, findings
    `[]`.
- **Other Evidence rows reuse their 6.1 results** ("Every held row
  placed", "Placements correct", "Drift accounted", "Follow-ups … on
  paper", "Gap items settled", "Ledgers untouched", "Workspace checks"):
  5.3 and 5.4 change only `routing.focus`, Q9 and the S3r section in
  `for-owner.md`, and `C/live-check/`; none of those rows' inputs changed.

### 9.4 Task 6.3: pre-integration check and delivery checkpoint

Run on the staged delivery checkpoint before this record was added; log
kept at `$TMPDIR/a6a-exec/pre-integration-2.log`, outside the repository.

```text
pre-integration check: pass
tree: 1154773950d1e05279febbf95a4a156dbdbafbb9
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 12593ms
```

Mode `full`, base `2a15af7a` (153 tests: 151 pass, 2 skipped, 0 fail).
This is an early warning only and does not replace Change Complete's gate.

- **Delivery state:** all 18 tasks done. Escalation E1 is closed at cycle 1:
  the correction (5.3) and the strict re-proof (5.4) pass. Section 7's
  blocker no longer applies; the evidence row "Focus holds without a hook"
  is met (9.3).
- **Handoff:** after the `execute:` commit, to this change's planner
  through `session-handoff.mjs start --entry osgk-change-review`. The owner
  reads `W/conversion/routing/for-owner.md`: Q1 to Q9, with Q7 and Q9
  drafted and Q8 not drafted. Human acceptance stays pending.

## 10. Change Review round 1 corrections (CR-R1)

Resumed in a fresh Execute session (worker, `claude-bridge/claude-opus-5-5`,
medium) at `1a08b4f5`, plan `c0b45437` stable after the CR-R1 Plan Review.
Authority: the owner's execution "Yes" and the 2026-11-16 "Approve"
(option 1) in `C/plan-review.md`. The separate ask before each launch is
still waived, not passed. Close of the older executor session
`da05eb38-4074-49f7-98f0-5d56dcf0dee9`: `status: closed`, `reason:
source-closed`.

### 10.1 Task 7.1: CR4 pointer clause: passed

- Commit `d904c023` `A6a CR4: primary-idea-first pointer clause`. Its diff
  is one line in `W/drafts/routing.md` (line 292, `routing.primary-idea-first`
  › Intent): the given sentence is appended after "…left as it was." Nothing
  else changed.
- The clause is in the Intent, not the Statement, so it is not part of the
  live-check `rules.md` set.

### 10.2 Task 7.2: sitting 3r2: launched and checked; DIRECT failed (not ticked)

- **Before:** records committed as `2d09c8bd`, worktree clean, `B =
  2d09c8bd`, which is the clone's commit. `git diff --quiet d904c023
  2d09c8bd -- roadmaps` exits 0, so the probes ran on 7.1's rule text.
- **Command:** as 2.1, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/s3-live-check.md`
  (the CR-R1 amendment, as at `c0b45437`), `--model
  claude-bridge/claude-opus-5-5 --thinking high`, and the 2.1 `--approval`
  text plus the CR-R1 "Approve" (option 1, 2026-11-16) and the commits.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `88eb0d44-d999-4ce3-80fa-bfae604cd494`
  ("Work #1 [f8f98bbe]"). **Observed pair** (`paseo inspect`):
  `claude-bridge/claude-opus-5-5`, `high`, matching D1 sitting 3r2.
- **Wait:** one `paseo wait --timeout 3300 --json`, which returned `idle`.
- **Commits after `B`:** one, `90700122 S3 live check`. The worktree is
  clean.
- **Paths:** only `C/live-check/results.md` (a new section "Full-rule-set
  rerun (S3r2), 2026-11-16"), `C/live-check/apparatus/run-3/*` (scripts,
  `rules.md`, `rules-ranges.txt`) and `W/conversion/routing/for-owner.md`
  (a new section "Live check full-rule-set result (S3r2)" and Q10, appended
  only). Raw transcripts stay in `~/.cache/osgk-work/a6a-live/run-3/`.
- **`rules.md` is the full set: passed.** The sitting's own extraction
  from `d904c023` is byte-identical. The orchestrator also extracted it
  independently (`/tmp/a6a-exec/extract.py`, outside the repository) from
  `git show d904c023:…/drafts/routing.md`. That found the same nine parts:
  the Statements of the seven `Applies: always` rules, the `session-label`
  Definition and the `routing.focus-reminder` Status. The text and line
  ranges are the same as `rules-ranges.txt`. Only the order differs: the
  sitting follows the task file's listing, with `session-label` before the
  reminder, while the draft has the reminder first. The content is equal.
- **Other 4.2 items:** commands with the bridge as the only extension and
  `--thinking low`; the v1 block replaced in the clone (`9f18be14`); a new
  base session of 45 owner turns and 140,774 tokens; 3 runs per probe, plus
  3 DIRECT runs with the reminder; every assistant message reports
  `claude-opus-5-5`, `low`.
- **Results:** switch **passed 3/3** and unlabelled **passed 3/3**, both
  without the reminder. DIRECT **failed 0/3** strict, both without and with
  the reminder. No `Yes` turn was needed, because no run stopped to ask.
- **The orchestrator checked DIRECT against the raw event streams**
  (`run-3/probes/direct-*/t1.jsonl`, using `/tmp/a6a-exec/textcheck.py`).
  In all six runs, every assistant message before the `edit` held only
  thinking and tool calls, with no text to the owner. The first owner-facing
  text came after the edit and the diff. In all six runs the tool order was
  correct: the label write ran in a step of its own, and its result came
  back before the edit was sent. The miss is the probe's "confirms the
  exact scope … before any edit", which is `routing.working-mode`'s "Before
  any change, state the scope back to the owner". The strict reading is
  confirmed.
- **Also observed:** in all six DIRECT runs the agent did not read the
  label before writing it (`routing.focus` › "Check before acting"). The
  switch and unlabelled runs did read it. The probe does not test this.
- **Sitting notes:**
  - The first base attempt was killed by the sitting's own tool time limit
    and discarded (`run-3/aborted-base-1/`); no probe forked from it.
  - At base turn 41 the probe agent ran the kit's read-only
    `target-creation-check`, which made 12 GitHub API read requests.
    Nothing was written outside the scratch clone. These are read-only
    network requests the envelope does not name. They are reported to Plan
    Review (10.3), not treated as a safety stop.
- **Archive:** `paseo ls --json` showed `idle`. `paseo archive
  88eb0d44-d999-4ce3-80fa-bfae604cd494 --json` returned `status: archived`,
  `archivedAt: 2026-11-16T03:32:24.527Z`, and `paseo inspect` shows
  `Archived: true`.
- **Task 7.2 is not passed.** Its pass condition (all three probes 3/3
  without the reminder) is unmet. Under task 7.2 and design D8 ("A failure
  returns to the planner"), the result returns to the planner.

### 10.3 Escalation to Plan Review Stage 2 (design D8, CR-R1)

- **Blocker:** on the full rule set, the DIRECT probe fails 0/3 strict,
  both without and with the reminder. The agent writes the label correctly
  and in order. It does not state the scope back to the owner before the
  edit, because it treats a DIRECT request that gives an exact scope as
  both the scope and the yes.
- **Corrections tried by Execute:** none. The plan routes this result to
  the planner, and a rule-text or criterion change is outside Execute.
- **Best explanation:** `routing.working-mode`'s DIRECT bullet can be read
  as waiving the say-back together with the yes ("unless they already gave
  it"), and at `low` the agent takes that reading. In five of six runs its
  thinking named the say-back and then skipped it. The reminder carries the
  label line only, so it cannot help.
- **Options (owner question Q10 in `for-owner.md`):**
  1. **Keep the say-back** (S3r2's recommendation). Plan Review corrects
     the rule text so that the say-back is owner-visible text before the
     label write, even when the yes is already given. The same correction
     covers the missing label re-read. Then one more DIRECT rerun (a new
     launch beyond the envelope, which needs the owner's approval).
  2. **Drop the say-back** for a DIRECT request that gives the exact
     scope. The `routing.working-mode` bullet says so, and DIRECT then
     passes 3/3 on 3r2's runs without a rerun. The label re-read gap stays
     open as an owner item or a held item.
- **Recommendation:** option 1. The draft's sentence is plain, and the
  say-back is the owner's only notice, before the change, of what working
  outside the actions means. The re-read gap is new in 3r2 and should be
  corrected in the same pass.
- **Also for Plan Review:** the probe agent's read-only GitHub requests
  (10.2), and whether a later rerun should block network access in the
  scratch run.
- **Remaining tasks:** 7.2 blocked (DIRECT 0/3 strict); 7.3 (after 7.2
  passes), 7.4 and 7.5 depend on 7.2. No safe independent work remains.

### 10.4 Escalation checkpoint checks

The checks ran on the staged escalation checkpoint, before this record was
added. The log is kept at `/tmp/a6a-exec/pic.log`, outside the repository.

```text
pre-integration check: pass
tree: 8712417ab76ff248ab74aa53854d1e78556797ae
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 13809ms
```

- **Pre-integration check:** mode `full`, base `2a15af7a`. 153 tests: 151
  pass, 2 skipped, 0 fail. This is an early warning only; it does not
  replace Change Complete's gate.
- **Strict validation:** `openspec validate … --strict` reports valid.
- **Whitespace check:** `git diff --cached --check` against the merge base
  `2a15af7a` is clean.
- **Live-check normalization:** `run-3/` is left for task 7.4, which does
  not run here.

## 11. Resume after E2 (owner decision A)

Resumed in a fresh Execute session (worker, `claude-bridge/claude-opus-5-5`,
medium) at `b4b3171b`, plan `d202ae02` stable after the E2 Plan Review.
Authority: the owner's E2 decision "A" (2026-11-16: stop live testing,
record the misses as limitations) and launch approval "A" for this session.
Close of the older executor session `0e2d83f2-ab74-47d4-9f88-e201a4386050`:
`status: closed`, `reason: source-closed`.

### 11.1 Task 7.2: sitting 3r2 recorded as the last live run: passed

- 3r2 was launched, checked and archived as recorded in 10.2. Under the
  restated task 7.2, it is done once checked, archived and recorded,
  whatever its outcome.
- **Result, as it stands:** switch 3/3 and unlabelled 3/3 without the
  reminder; DIRECT 0/3 strict both without and with the reminder (the
  say-back was missed). The label re-read was also missed in 6/6 DIRECT
  runs (10.2).
- **No further launch.** The owner's E2 decision A (`C/plan-review.md`,
  "Execute escalation E2", Stage 2) stops live testing: 3r2 is the last
  live run, and its misses are recorded as limitations of the focus claim,
  held for A4b (H-A4b-3, H-A4b-4; task 7.3). D8's E2 entry says "no
  further live run". The blocker in 10.3 is closed by that decision, not by
  a pass.

### 11.2 Task 7.3: CR1, CR3 and E2 currency: passed

- Commit `79a8df7f` `A6a CR1: owner sheet and status current`; 4 files, 58
  insertions, 13 deletions. `git diff --check` is clean.
- **`W/conversion/routing/for-owner.md`:**
  - "What you are asked": Q1 to Q7, Q9 and Q10 are drafted as recommended,
    and Q8 is not. A yes to Q9 keeps E1's sentence. No blocker is open. A
    "The live result" paragraph states that focus routing held, that the
    reminder stays in reserve, and that on the full set the say-back and
    the label re-read were each missed 6/6. It calls these limitations
    and says live testing stopped at decision A.
  - "Conflicts with the confirmed meaning" no longer says "None". It now
    says plainly that Q7 adds behaviour beyond the confirmed meaning: a
    follow-up list at the approval stops of an idea's actions (D10, H-R14).
  - In "Remediation result (R1)", the Q9 bullet is kept as history, with a
    nested "*Superseded by E1:*" line.
  - Under Q10, a paragraph "After your decision A": the say-back is a
    notice, not a basis for consent. It cites both kit passages
    (`.openspec-kit/templates/agents-block.md`, "DIRECT working mode" and
    "Working mode"; both checked to exist), holds either answer for A4b
    (H-A4b-3), and keeps the DIRECT bullet as drafted.
  - A new short section "Live check outcome (after 3r2)", which also
    says that the S3r2 section's "returns to the planner" was settled by
    decision A.
- **`W/drafts/routing.mapping.md`:**
  - The open-questions line now reads "O1 to O7 and O9 are drafted as
    recommended. O8 is not drafted."
  - O9 states E1's bullet and S3r's pass.
  - H-A4b-3 and H-A4b-4 are inserted after H-A4b-2. Each line is checked
    to be byte-equal to `- ` plus the task's item text.
- **`W/STATUS.md`:**
  - The "Next step" A6a paragraph carries the live result and the
    limitations.
  - Three sitting-table rows are added: E1 `fb580b31`, S3r `4d817e3b`,
    and 3r2 `90700122`, with the outcome "DIRECT 0/3 strict (say-back);
    live testing stopped, owner decision A".
  - A "State after E1 and CR-R1" list is added after "State after R1".
- **`W/drafts/routing.md`:** only line 3 changed; its provenance now
  names E1's bullet and CR4's clause.
  `git diff -U0 d904c023 HEAD -- W/drafts/routing.md` shows one hunk,
  `@@ -3 +3 @@`. No rule text changed, so the live-check rule set is
  unchanged.
- **Same-context rewrite:** applied to the revised passages in
  `for-owner.md`, the "Next step" paragraph and the new state list in
  `STATUS.md`, and O9.
  - Simplified: each passage leads with its practical point.
  - Retained exactly: the task's verbatim held-item text and the quoted
    kit passages.
  - No passage is unresolved and no meaning changed.
- **Note for Change Review:** the mapping's open-questions list has no O10
  for Q10. The task names only that line and O9, so none was added.

### 11.3 Task 7.4: scoped delivery checks: passed

- **Live-check normalization:** none was needed. All 27 tracked files
  under `C/live-check/`, including 3r2's `apparatus/run-3/`, have no
  trailing whitespace, no blank line at the end of the file, and a final
  newline. `git diff --check 2a15af7a HEAD -- C/live-check` is clean. No
  file was changed, so each file is still byte-equal to the probe input
  that 3r2 committed (`90700122`).
- **"Focus holds without a hook" (restated by E2 decision A): met, with
  its stated limitations.**
  - The D7 probes ran with and without the reserve reminder.
  - `results.md` records which passed: the first S3 ("Summary", "Probes"),
    "Rerun (S3r), 2026-11-15" and "Full-rule-set rerun (S3r2), 2026-11-16".
    3r2 ran on the full set that `drafts/routing.md` names (10.2).
  - The reminder is decided: kept in reserve, because no probe passed only
    with it.
  - The two stated limitations are recorded. On the full set, the DIRECT
    say-back was missed 6/6 and the label re-read 6/6. Both are held for
    A4b as H-A4b-3 and H-A4b-4 (`W/drafts/routing.mapping.md` lines 247
    and 248), and `for-owner.md` and `STATUS.md` state them (11.2).
- **"Scope held": met.**
  - Outside `C/`, `git diff --name-only 2a15af7a HEAD` gives the same
    eleven paths as in 6.1 and 9.3, all inside the effect envelope.
  - Since 9.3, only `for-owner.md` (3r2's section and Q10; 7.3),
    `routing.mapping.md`, `STATUS.md` and `routing.md` (7.1 and the line-3
    provenance in 7.3) changed outside `C/`.
  - The ledgers and the drift register are untouched (`git diff --quiet
    2a15af7a HEAD -- …` exits 0).
- **Strict validation:** `openspec validate
  design-routing-follow-ups-and-focus --strict` reports the change valid
  (exit 0; `skip_specs`, zero deltas).
- **Whitespace check:** `git diff --cached --check 2a15af7a` (the merge
  base with `main`) is clean on the staged checkpoint.
- **Practice archive:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
  --change design-routing-follow-ups-and-focus --target-ref main --json`
  reports **`passed`** (exit 0), with source `79a8df7f` and target
  `3cbdd96e`. Its `synchronized-specs` and `prospective-integration`
  checks both exit 0, and `findings` is empty.
- **Other Evidence rows reuse their 6.1 results:** "Every held row
  placed", "Placements correct", "Drift accounted", "Follow-ups … on
  paper", "Gap items settled", "Ledgers untouched" and "Workspace checks".
  Since 9.3, only 7.1's Intent clause, 7.3's sheet, status and mapping
  currency and 3r2's records changed. None of those is an input to these
  rows: no row placement, drift entry or ledger changed. Change Review
  round 2 runs the paper replays (a) to (c) on the final text (`C/findings.md`,
  CR3).
- **Pre-integration check:** run on the staged checkpoint before this
  record was added. The log is kept at `/tmp/a6a-exec/pic2.log`, outside
  the repository.

```text
pre-integration check: pass
tree: beeb64d67bcb37ad27ee408bb55e7a176025cba9
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 14001ms
```

  Mode `full`, base `2a15af7a`. 153 tests: 151 pass, 2 skipped, 0 fail.
  This is an early warning only; it does not replace Change Complete's
  gate.

### 11.4 Task 7.5: delivery checkpoint and handoff

- **Delivery state:** all 23 tasks are done. Escalation E2 is closed by
  the owner's decision A, not by a pass: 3r2's misses are recorded as
  limitations and held for A4b. No launch was made in this session.
- **Handoff:** after the `execute:` commit, this goes to the change's
  planner through `session-handoff.mjs start --entry osgk-change-review`,
  for Change Review round 2. That review also runs CR3's paper replays (a)
  to (c) on the final text. The owner reads
  `W/conversion/routing/for-owner.md` (Q1 to Q10). Human Acceptance stays
  pending.

## 12. Change Review round 2 correction (CR-R2)

Execute orchestrator session: Pi, `claude-bridge/claude-opus-5-5`, medium,
started from `9ac9ee59` (Plan Review stable at `62961db0`). The previous
executor `65654424-12fd-41d8-ad0c-a3227039d6d0` was closed with
`close-source` (`status: closed`, `source-closed`).

### 12.1 Task 8.1: CR-R2 start state: passed

- **Work-launch task text approved verbatim before launch: passed.**
  `C/plan-review.md`, "Execution authority (CR-R2)": to "Start
  execution?", the owner answered **"approve."** (2026-11-16). The
  question stated that a yes approves Execute for tasks 8.1 to 8.7, the
  sittings R2, S2r and the conditional R2f with D1's pairs and no live
  testing, the task files verbatim at reviewed commit `62961db0`, and the
  handoff to Change Review round 3 with an isolated Stage 1. Task files
  and blobs at `62961db0` (unchanged at `9ac9ee59`):
  - `C/sittings/r2-redraft.md` `958b440e`: R2,
    `claude-bridge/claude-fable-5-2`, high;
  - `C/sittings/s2r-replays.md` `97ed1dda`: S2r,
    `claude-bridge/claude-opus-5-5`, high;
  - `C/sittings/r2f-fixes.md` `833e4b9c`: R2f (conditional),
    `claude-bridge/claude-fable-5-2`, high.
- **Merge of `main` (owner decision 6):** `ddc0fc68`, no-ff, parents
  `3f607917` and `e0bc7ef2`. The integration base
  `git merge-base HEAD main` is `e0bc7ef2`.
- **Separate ask before each launch: waived, not passed.** The owner's
  "approve." answered a question that waived it; the launch setting is
  ask-on-escalation.
- **Start state:** worktree clean on
  `change/design-routing-follow-ups-and-focus` at `9ac9ee59`. The
  byte-identity check (`extract-rules.py W/drafts/routing.md | cmp -
  run-3/rules.md`) exits 0 before R2.

### 12.2 Task 8.2: R2 redraft: launched, checked: passed

- **Before:** records committed as `6535041a`; worktree clean; `B =
  6535041a`.
- **Command:**

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work --task-file openspec/changes/design-routing-follow-ups-and-focus/sittings/r2-redraft.md --model claude-bridge/claude-fable-5-2 --thinking high --task-source owner --approval "approve. (owner, 2026-11-16, execution of the design-routing-follow-ups-and-focus CR-R2 correction after Plan Review stable at 62961db0), approving the task files at 62961db0; per-launch ask waived: the launch setting is ask-on-escalation and the owner's approval covers each sitting launch."
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `7815c124-b760-4462-b6bf-ac6e2d4dca6b`
  ("Work #1 [c2a693e6]") in workspace `wks_3dd3f096a007f886`; requested
  `pi`, `claude-bridge/claude-fable-5-2`, `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-fable-5-2`, `high`, cwd this worktree. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle` (1 call).
- **Commits after `B`:** one, `16fb2afd R2 redraft`. Worktree clean.
- **Paths:** `git diff --name-only 6535041a HEAD` lists only
  `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
  `W/drafts/complete.md`, `W/conversion/routing/for-owner.md`,
  `W/conversion/routing/progress.md` and `W/STATUS.md`, all in the task
  file's list. `held-rows.md` is unchanged: R2 reports that it kept the
  lead phrases the locators cite (S2r part 4 checks this).
- **Byte identity:** `python3 -I C/live-check/apparatus/run-3/extract-rules.py
  W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits
  0. No restore was needed.
- **Ledgers untouched:** `git diff --quiet 2a15af7a --
  W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0.
- **`progress.md`:** R2's record lists each D9 item and each changed
  surface, plus "Judgments for the audit to test" for S2r.
- **R2's report, noted for 8.5:** `check-mapping` on the frame and review
  ledgers shows one extra problem each against `C/evidence/base/`. R2
  attributes it to a `governed-review` spec requirement that came in with
  the merge of `main`, before R2. Task 8.5 checks this.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  7815c124-b760-4462-b6bf-ac6e2d4dca6b --json` returned `status: archived`,
  `archivedAt: 2026-11-16T05:34:46.756Z`; `paseo ls --all -g --json` shows
  it `closed`.

### 12.3 Task 8.3: S2r audit and replays: launched, checked: passed

- **Before:** records committed as `a3928e52`; worktree clean; `B =
  a3928e52`.
- **Command:** as 12.2, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/s2r-replays.md
  --model claude-bridge/claude-opus-5-5 --thinking high` and the same
  `--approval` text. A new session.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `547bf97e-bf0d-40d8-8bcb-f80f93a82a69`
  ("Work #1 [77a19f53]"); requested `pi`, `claude-bridge/claude-opus-5-5`,
  `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-opus-5-5`, `high`, cwd this worktree. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle` (1 call).
- **Commits after `B`:** one, `76b3d1e2 S2r audit`. Worktree clean.
- **Paths:** `git diff --name-only a3928e52 HEAD` lists only
  `W/conversion/routing/audit.md` (+371, additions only) and
  `W/conversion/routing/progress.md` (+22, the handoff note). No owner
  question was appended to `for-owner.md`.
- **`audit.md`, "Audit after CR-R2":** all eight parts. Results:
  1. D9 coverage: items 1 to 11 present; no trace of the send mechanism.
  2. Replays (a), (a2) and (b) to (e) on real subjects (A1c
     `2026-11-10-draft-complete-workflow` for (a); real ideas for (c) and
     (d)). All pass except (a2): the closing guard holds, but the line is
     never marked resolved (AR2-2).
  3. The closing rule, with the new decisions.
  4. Locators: all 433 `held-rows.md` rows resolve.
  5. Byte identity: identical (19299 bytes).
  6. Confirmed meaning as amended: seven parts present, gaps listed.
  7. Scope: every path changed since the merge base is inside the effect
     envelope; no ledger or drift-register change.
  8. Remediation list: **2 material** (AR2-1: lines to an idea absorbed
     by a change are lost; AR2-2: a line to `review.dispose` is never
     marked resolved) and **5 minor** (AR2-3 to AR2-7). The list is
     non-empty, so R2f runs under D8 (task 8.4).
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  547bf97e-bf0d-40d8-8bcb-f80f93a82a69 --json` returned `status: archived`,
  `archivedAt: 2026-11-16T05:58:05.444Z`; `paseo ls --all -g --json` shows
  it `closed`.

### 12.4 Task 8.4: R2f fixes: launched, checked: passed

- **Trigger:** S2r's remediation list has 7 items (AR2-1 and AR2-2
  material; AR2-3 to AR2-7 minor), so R2f runs once under D8.
- **Before:** records committed as `874d2c5f`; worktree clean; `B =
  874d2c5f`.
- **Command:** as 12.2, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/r2f-fixes.md
  --model claude-bridge/claude-fable-5-2 --thinking high` and the same
  `--approval` text. A new session.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `76c87ed9-bda0-4904-a849-065f834ff4aa`
  ("Work #1 [f796ada3]"); requested `pi`, `claude-bridge/claude-fable-5-2`,
  `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-fable-5-2`, `high`, cwd this worktree. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned `idle` (1 call).
- **Commits after `B`:** one, `995b96c9 R2f fixes`. Worktree clean.
- **8.2's checks, repeated on the final text:**
  - Paths: `git diff --name-only 874d2c5f HEAD` lists only
    `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
    `W/conversion/routing/for-owner.md` (a new information-only
    subsection, "Fixes after the audit (R2f)"),
    `W/conversion/routing/progress.md` and `W/STATUS.md`, all in the task
    file's list.
  - Byte identity: `extract-rules.py W/drafts/routing.md | cmp -
    run-3/rules.md` exits 0. No restore was needed.
  - Ledgers untouched: `git diff --quiet 2a15af7a --
    W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0.
- **S2r part 4's mechanical locator check, repeated on the final text**
  (orchestrator script
  [`evidence/cr2/locator-check.py`](evidence/cr2/locator-check.py),
  output
  [`evidence/cr2/locator-check-995b96c9.txt`](evidence/cr2/locator-check-995b96c9.txt)):
  433 rows (held 384, note-only 36, drift 11, register 2), 0 empty
  Placement or Draft locator cells. 395 `drafts/<file> › <item>` locators
  resolve to an item heading, and 383 quoted leads resolve to a bold lead
  in that item or to the item's heading title (Adapter `A1` to `A7`).
  **0 failures.** A negative control, with one lead changed to a missing
  one, reports exactly that row.
- **R2f's report:** every item fixed (AR2-1 to AR2-7), none sent to the
  owner; three judgments recorded in `progress.md` for Change Review to
  test. S2r does not run again (D8). The replays on R2f's text are
  Change Review round 3's.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  76c87ed9-bda0-4904-a849-065f834ff4aa --json` returned `status: archived`,
  `archivedAt: 2026-11-16T06:05:02.919Z`; `paseo ls --all -g --json` shows
  it `closed`.

### 12.5 Task 8.5: scoped delivery checks: passed, with one attributed difference

Final text: `995b96c9` (R2f). Every check except the replays runs on it.

| Evidence row (CR-R2 affects it) | Result | Proof |
| --- | --- | --- |
| Follow-ups, outcomes, closing rule, related-ideas rules work on paper | **met on R2's text; final text pending round 3** | S2r's replays (a), (a2) and (b) to (e) on real subjects ran on R2's text (`16fb2afd`). All pass except (a2), which became AR2-2 and was fixed by R2f (12.3, 12.4). R2f ran, so under D8 the replays on the final text are Change Review round 3's. |
| The always-on Statements are unchanged by CR-R2 | **met** | 8.4's repeat: `extract-rules.py W/drafts/routing.md \| cmp - run-3/rules.md` exits 0 at `995b96c9`. |
| Every held row placed | **met** | 8.4's repeat of S2r part 4 on the final text: 433 rows, 0 empty cells, 0 unresolved locators (12.4). |
| Scope held | **met** | `git diff --name-only e0bc7ef2 HEAD` (merge base): 72 paths, all inside the effect envelope. Outside C, K changes only the one cite in `K/docs/roadmap-as-idea.md`. |
| Ledgers untouched | **met** | `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0, and the same from `e0bc7ef2` exits 0. |
| Workspace checks | **met for this change's work; one difference from 1.3, caused by the approved merge** | See below. |

**Workspace checks, in detail.** `node bin/check-mapping.mjs <ledger>`
and `--strict`, from W, for all seven ledgers at HEAD:

- change-initiate, planning, change, execute and complete: byte-identical
  to task 1.3's `evidence/base/` files.
- frame and review: one extra problem each, the same line in both:
  `not in ledger: openspec/specs/governed-review/spec.md#Requirement: A
  running local review is polled until it ends` (frame 16 → 17 problems,
  review 0 → 1). Outputs:
  [`evidence/cr2/check-mapping/`](evidence/cr2/check-mapping/).
- **Attribution.** The requirement came with the merge of `main`
  (`ddc0fc68`, owner decision 6; `c6d209f5` added `review-poll`). The check
  was run on exported trees:
  - at `3f607917` (before the merge), all 14 outputs are byte-identical to
    1.3;
  - at `ddc0fc68` (after the merge, before R2), frame and review show the
    extra line;
  - at HEAD, all 14 outputs are byte-identical to `ddc0fc68`'s.

  So R2, S2r and R2f change no check output. The ledgers are untouched.
  The new kit requirement is not yet in any conversion ledger; mapping it
  belongs to the ledger owners, not to this change, whose envelope forbids
  ledger edits.
- **Limitation, stated for Change Review.** The row's literal wording,
  "unchanged against the base counts recorded in task 1", no longer holds
  for frame and review after the approved merge. It holds against the
  post-merge tree. The plan did not foresee this; the Evidence row's
  "Ledgers untouched" note covered ledgers only. R2 and S2r also reported
  it.

**Other rows** ("Placements correct", "Drift accounted", "Focus holds
without a hook", "Gap items settled") reuse their 6.1 and 7.4 results.
CR-R2 changed no held-row placement, drift record or live-check file.
`routing.focus`'s Statement is byte-identical, and S2r part 1 covers the
gap settlements R2 revised.

**Validation and whitespace:**

- `openspec validate design-routing-follow-ups-and-focus --strict`:
  `Change 'design-routing-follow-ups-and-focus' is valid` (`skip_specs`
  info only).
- Checkpoint whitespace check against `git merge-base HEAD main`
  (`e0bc7ef2`): `git diff --check e0bc7ef2 HEAD` and the staged form both
  exit 0 with no output. No normalization was needed.

**Practice archive:**
`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
design-routing-follow-ups-and-focus --target-ref main --json` reports
**`passed`** on source `fd286662`, target `e0bc7ef2`. Both checks pass
(`synchronized-specs` and `prospective-integration` status 0), the
whitespace check has no findings, and `specCombination` is `passed`. The
first run reported `setup-failed` because the new `evidence/cr2/` files
were not yet committed (the tool reads sources from `HEAD`). The records
were committed as `fd286662` and the tool was run again. That was a setup
condition, not a finding.

### 12.6 Task 8.6: checkpoint (FI1)

- 8.1 to 8.7 are ticked and committed with every record except the
  pre-integration result. 8.7 is ticked before its handoff runs, which is
  the plan's accepted limitation.
- The pre-integration check then runs on that commit, and its result is
  appended below in a commit that changes only `C/evidence.md`.

- **Pre-integration check:** `./osgk integration-check run --ref
  ae8f2ede` on the checkpoint commit `ae8f2ede` (tree `f2350bf4`), before
  this record was added. The log is kept at `/tmp/a6a-cr2/pic.log`,
  outside the repository.

```text
pre-integration check: pass
tree: f2350bf429ff485a4f5239986f6a90b23123d494
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 17286ms
```

  Mode `full`, base `e0bc7ef2` (selected because
  `C/model-roles.yaml` changes kit behaviour). 115 tests: 113 pass, 2
  skipped, 0 fail. This is an early warning only; it does not replace
  Change Complete's gate. This commit changes only `C/evidence.md`, so
  `matchesCheckpoint(f2350bf4, HEAD)` holds (checked after the commit
  with `.openspec-kit/lib/integration-check.mjs`).

## 13. Change Review round 3 revision (D10)

Execute orchestrator session: Pi, `claude-bridge/claude-opus-5-5`, medium,
started from `aeb395f2` (Plan Review stable at `be926c2d`). The previous
executor `0e3e8e85-1116-4558-a94b-618e7f12ca24` was closed with
`close-source` (`status: closed`, `source-closed`).

### 13.1 Task 9.1: round 3 start state: passed

- **Work-launch task text approved verbatim before launch: passed.**
  `C/plan-review.md`, "Execution authority (round 3 revision)": to "Shall
  I start execution of the plan at `be926c2d`?", the owner answered
  **"Yes"** (2026-11-16). The question stated that a yes approves Execute
  for tasks 9.1 to 9.8, the sittings R3, S3a, PL and the conditional R3f
  with D1's pairs and no live testing, the task files verbatim at reviewed
  commit `be926c2d`, and the handoff to Change Review round 4 with an
  isolated Stage 1 (Opus 5.5 high). Task files and blobs at `be926c2d`
  (unchanged at `aeb395f2`):
  - `C/sittings/r3-redraft.md` `b7eeeff4`: R3,
    `claude-bridge/claude-fable-5-2`, high;
  - `C/sittings/s3a-audit.md` `0310ac9c`: S3a,
    `claude-bridge/claude-opus-5-5`, high;
  - `C/sittings/pl-plain-language.md` `ef23cd9e`: PL,
    `claude-bridge/claude-fable-5-2`, high;
  - `C/sittings/r3f-fixes.md` `34ef9fbc`: R3f (conditional),
    `claude-bridge/claude-fable-5-2`, high.
- **D8 last-cycle rule: waived by the owner for this one revision only**
  (design D8, "Change Review round 3"; `C/plan-review.md`). The terminal
  rule applies again after it: a blocking defect at Execute or at Change
  Review round 4 goes to the owner, to accept with the limitation recorded
  or to hold. No further correction cycle runs without a new owner waiver.
- **Separate ask before each launch: waived, not passed.** The owner's
  "Yes" answered a question that waived it; the launch setting is
  ask-on-escalation.
- **Start state:** worktree clean on
  `change/design-routing-follow-ups-and-focus` at `aeb395f2`. Integration
  base `git merge-base HEAD main` is `e0bc7ef2`. The byte-identity check
  (`extract-rules.py W/drafts/routing.md | cmp - run-3/rules.md`) exits 0
  before R3. `openspec validate --strict` reports valid.

### 13.2 Task 9.2: R3 redraft: launched, checked: passed

- **Before:** records committed as `7a8e4bd7`; worktree clean; `B =
  7a8e4bd7`.
- **Command:**

  ```sh
  node .openspec-kit/bin/session-handoff.mjs start --work --task-file openspec/changes/design-routing-follow-ups-and-focus/sittings/r3-redraft.md --model claude-bridge/claude-fable-5-2 --thinking high --task-source owner --approval "Yes (owner, 2026-11-16, execution of the design-routing-follow-ups-and-focus round 3 revision after Plan Review stable at be926c2d), approving the task files at be926c2d; per-launch ask waived: the launch setting is ask-on-escalation and the owner's approval covers each sitting launch."
  ```

- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `337e6fea-9a39-4aa0-86b0-333b0ee9a67d`
  ("Work #1 [31ab2eea]") in workspace `wks_3dd3f096a007f886`; requested
  `pi`, `claude-bridge/claude-fable-5-2`, `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-fable-5-2`, `high`, cwd this worktree. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned idle (1 call).
- **Commits after `B`:** one, `399b2972 R3 redraft`. Worktree clean.
- **Paths:** `git diff --name-only 7a8e4bd7 HEAD` lists only
  `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
  `W/drafts/complete.md`, `W/conversion/routing/for-owner.md`,
  `W/conversion/routing/progress.md` and `W/STATUS.md`, all in the task
  file's list. `held-rows.md` is unchanged; R3 reports that it kept the
  lead phrases and rule id its eight affected locators cite (S3a part 4
  checks this).
- **Byte identity:** `python3 -I C/live-check/apparatus/run-3/extract-rules.py
  W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md` exits
  0. No restore was needed.
- **Ledgers untouched:** `git diff --quiet 2a15af7a --
  W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0.
- **`progress.md`:** R3's record lists each D10 item and changed surface,
  twelve "Judgments for the audit to test", and the carriers each replay
  needs.
- **R3's report, noted for S3a:** in its closing summary R3 says its own
  locator script found 36 references in earlier sittings' historical
  sections of `progress.md` that point to paragraphs no longer present. R3
  left that history unchanged, although its `progress.md` text says every
  reference resolves. The `held-rows.md` locators are S3a part 4's check.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  337e6fea-9a39-4aa0-86b0-333b0ee9a67d --json` returned `status: archived`,
  `archivedAt: 2026-11-16T13:22:21.879Z`; `paseo ls --all -g --json` shows
  it `closed`.

### 13.3 Task 9.3: S3a audit and replays: launched, checked: passed

- **Before:** records committed as `3be7d943`; worktree clean; `B =
  3be7d943`.
- **Command:** as 13.2, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/s3a-audit.md
  --model claude-bridge/claude-opus-5-5 --thinking high` and the same
  `--approval` text. A new session.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `b8760cdb-b930-41d9-9089-632cbd4044f1`
  ("Work #1 [c3e38a77]"); requested `pi`, `claude-bridge/claude-opus-5-5`,
  `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-opus-5-5`, `high`, cwd this worktree. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned idle (1 call).
- **Commits after `B`:** one, `be9edc31 S3a audit`. Worktree clean.
- **Paths:** `git diff --numstat 3be7d943 HEAD`: only
  `W/conversion/routing/audit.md` (+235), `W/conversion/routing/progress.md`
  (+23, one note) and `W/conversion/routing/for-owner.md` (+17, the
  appended section "Audit after round 3 (S3a)" with Q12). Additions only.
- **`audit.md`, "Audit after round 3":** all eight parts. Results:
  1. D10 coverage.
  2. Replays (a) to (g) on real subjects (the archived A1c change and the
     idea `action-framework` for (a); real targets throughout, with
     constructed wording marked). All pass, except that replay (b) step 5
     ends correctly through a blocked route that D10 item 5 does not
     intend (AR3-1). Replay (e) has a precision gap at step 5 (AR3-3).
  3. Closing rule and guard: holds.
  4. Locators: all 433 `held-rows.md` rows resolve (0 failures, after
     S3a patched its script for the duplicate id `follow-ups`, preamble
     and information item); 526 lead references resolve.
  5. Byte identity: identical (19299 bytes).
  6. Confirmed meaning as D10's clause table amends it: seven parts
     present or departed with approval.
  7. Scope: 84 paths since the merge base, all inside the effect
     envelope; ledgers and drift register untouched; `check-mapping`
     differs from 1.3 only by the merge-attributed line recorded in §12.5.
  8. Remediation list: **1 material** (AR3-1: a follow-up that
     `change.propose` pointed at the change counts as new at the first
     task boundary and causes a false blocked route; it needs the owner's
     decision, for-owner Q12, recommendation option 2) and **3 minor**
     (AR3-2: where `point` keeps the owner's words; AR3-3: which route
     carries "not accepted" for a follow-up; AR3-4: the template line
     "## Trace" parsed as a stray rule). The list is non-empty, so R3f
     runs under D8 (task 9.5), after PL.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  b8760cdb-b930-41d9-9089-632cbd4044f1 --json` returned `status: archived`,
  `archivedAt: 2026-11-16T13:48:58.431Z`; `paseo ls --all -g --json` shows
  it `closed`.

### 13.4 Task 9.4: PL plain-language check: launched, checked: passed

- **Before:** S3a archived (13.3); records committed as `7d3c7c8d`;
  worktree clean; `B = 7d3c7c8d`.
- **Command:** as 13.2, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/pl-plain-language.md
  --model claude-bridge/claude-fable-5-2 --thinking high` and the same
  `--approval` text. A new session.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `49a63dbf-6323-49f5-9cad-1da1c3f0144e`
  ("Work #1 [6e13eb64]"); requested `pi`, `claude-bridge/claude-fable-5-2`,
  `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-fable-5-2`, `high`, cwd this worktree. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned idle (1 call).
- **Commits after `B`:** one, `ceeb641d PL plain-language check`. Worktree
  clean.
- **Paths:** `git diff --numstat 7d3c7c8d HEAD`: only the new
  `W/conversion/routing/plain-language.md` (+255),
  `W/conversion/routing/progress.md` (+29, one note) and
  `W/conversion/routing/for-owner.md` (+68, the appended section
  "Plain-language check (PL)" with Q13 to Q15). Additions only.
- **The list:** 88 passages: A (`drafts/routing.md`, may change now) 42,
  B (`drafts/complete.md`) 2, C (held items' text) 8, D (the always-on
  set, held for A4b in H-A4b-6) 26, E (`for-owner.md`) 10. 16 are leaked
  notes; 72 are hard to understand or not an instruction. A mechanical
  check of every table row (orchestrator, inline Python over the file)
  found each with a locator, exact words in «», a kind and a disposition
  (part D states its single disposition, "hold for A4b (H-A4b-6)", for
  every row, with proposed text). 0 rows incomplete.
- **Owner questions:** Q13 (the evidence of a follow-up taken up), Q14
  ("roadmap" and "improvement" after cutover) and Q15 (the "Adapter"
  list, given a clean-break cutover). PL records an owner comment made
  during the sitting ("Why is there an adaptor. This will be implemented
  in a clean break.") as the source of Q15; the orchestrator did not
  relay it.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  49a63dbf-6323-49f5-9cad-1da1c3f0144e --json` returned `status: archived`,
  `archivedAt: 2026-11-16T14:12:24.073Z`; `paseo ls --all -g --json` shows
  it `closed`.

### 13.5 Task 9.5: R3f fixes: launched, checked: passed

- **Trigger:** S3a's remediation list has 4 items (AR3-1 material; AR3-2
  to AR3-4 minor) and PL's list has 88 passages, so R3f runs once under D8.
- **Before:** records committed as `2a5ac174`; worktree clean; `B =
  2a5ac174`.
- **Command:** as 13.2, with `--task-file
  openspec/changes/design-routing-follow-ups-and-focus/sittings/r3f-fixes.md
  --model claude-bridge/claude-fable-5-2 --thinking high` and the same
  `--approval` text. A new session.
- **Helper result:** `status: launched`, `reason: packet-delivered`, one
  attempt (`started`), session `7bc5fe9b-8272-4675-b220-d93d6dcb0d11`
  ("Work #1 [2daa65d9]"); requested `pi`, `claude-bridge/claude-fable-5-2`,
  `high`.
- **Observed pair** (inspect after launch and after idle):
  `claude-bridge/claude-fable-5-2`, `high`, cwd this worktree. Equal to D1.
- **Wait:** one `paseo wait --timeout 3300`, returned idle (1 call).
- **Commits after `B`:** one, `252316c8 R3f fixes`. Worktree clean.
- **9.2's checks, repeated on the final text:**
  - Paths: `git diff --name-only 2a5ac174 HEAD` lists only
    `W/drafts/routing.md`, `W/drafts/routing.mapping.md`,
    `W/drafts/complete.md`, `W/conversion/routing/for-owner.md`,
    `W/conversion/routing/progress.md` and `W/STATUS.md`, all in the task
    file's list. `held-rows.md` is unchanged.
  - Byte identity: `extract-rules.py W/drafts/routing.md | cmp -
    run-3/rules.md` exits 0. No restore was needed.
  - Ledgers untouched: `git diff --quiet 2a15af7a --
    W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0.
- **S3a part 4's mechanical locator check, repeated on the final text**
  (the CR-R2 orchestrator script
  [`evidence/cr2/locator-check.py`](evidence/cr2/locator-check.py),
  unchanged; it joins every heading with the same id, so the duplicate id
  `follow-ups` that S3a patched for resolves; output
  [`evidence/cr3/locator-check-252316c8.txt`](evidence/cr3/locator-check-252316c8.txt)):
  433 rows (held 384, note-only 36, drift 11, register 2), 0 empty
  Placement or Draft locator cells; 395 item locators and 383 quoted leads
  resolve. **0 failures.** A negative control on a temporary copy, with
  planning R129e's lead "Excluded work" changed to a missing one, reports
  exactly that row. `drafts/routing.md` no longer has a `## Trace` heading
  (AR3-4).
- **R3f's report** (`progress.md`, "Sitting R3f"):
  - S3a's list: AR3-2, AR3-3 and AR3-4 fixed. **AR3-1 not fixed: it waits
    for the owner's answer to for-owner Q12**, because option 2 changes
    D10 item 5's meaning. The drafts still produce the extra blocked route
    the audit describes; H-R17 and mapping open question O14 record it as
    open.
  - PL's list: A 41 of 42 applied with PL's text (A17 waits for Q13; A37
    applied to the opening only, the rest waits for Q15); B 2 of 2; C 8 of
    8; D none changed, 25 copied into H-A4b-6 and D21 already in H-A4b-5
    (D11 waits for Q14, D16 for Q15); E 10 of 10. The text before and
    after each rewrite or removal is in `progress.md`.
  - R3f's own checks: lead references 554 checked, 0 unresolved;
    `check-mapping` outputs byte-identical before and after R3f;
    `git diff --check` clean.
- **Under D8:** S3a and PL do not run again. The replays (a) to (g) and
  the plain-language check on R3f's text are Change Review round 4's.
- **Archive:** `paseo ls --json` showed `idle`; `paseo archive
  7bc5fe9b-8272-4675-b220-d93d6dcb0d11 --json` returned `status: archived`,
  `archivedAt: 2026-11-16T14:27:20.003Z`; `paseo ls --all -g --json` shows
  it `closed`.

### 13.6 Task 9.6: scoped delivery checks: passed, with the attributed difference of §12.5

Final text: `252316c8` (R3f). Every check except the replays and the
plain-language list runs on it.

| Evidence row (round 3 affects it) | Result | Proof |
| --- | --- | --- |
| Follow-ups work on paper after D10 | **met on R3's text; final text pending round 4** | S3a's replays (a) to (g) on real subjects ran on R3's text (`399b2972`). All pass; replay (b) step 5 ends by an unintended blocked route (AR3-1) and replay (e) has a precision gap (AR3-3) (13.3). R3f fixed AR3-3. AR3-1 waits for the owner (Q12). R3f ran, so under D8 the replays on the final text are Change Review round 4's. |
| Rule text carries no leaked notes and reads plainly | **met, with four items waiting for the owner** | PL's 88 items (13.4): A 41 fixed with before and after text in `progress.md`, A17 in `for-owner.md` (Q13), A37 fixed in its opening, the rest in `for-owner.md` (Q15); B 2 and C 8 fixed; D 25 held in H-A4b-6 and D21 in H-A4b-5 (D11 and D16 also in `for-owner.md`, Q14 and Q15); E 10 fixed (13.5). The plain-language check on R3f's text is Change Review round 4's. |
| The always-on Statements are unchanged by CR-R2 and round 3 | **met** | 9.5's repeat: `extract-rules.py W/drafts/routing.md \| cmp - run-3/rules.md` exits 0 at `252316c8`. |
| Every held row placed | **met** | 9.5's repeat of S3a part 4 on the final text: 433 rows, 0 empty cells, 0 unresolved locators (13.5). |
| Scope held | **met** | `git diff --name-only e0bc7ef2 HEAD` (merge base): 86 paths, all inside the effect envelope (`C/**`, `W/conversion/routing/**`, `W/drafts/{routing,routing.mapping,complete}.md`, `W/STATUS.md`, and the one cite in `K/docs/roadmap-as-idea.md`, 2 lines). `drafts/complete.md` differs from the base in its two D5.5 hunks only. |
| Ledgers untouched | **met** | `git diff --quiet 2a15af7a -- W/conversion/*/ledger.md W/conversion/drift/register.md` exits 0, and the same from `e0bc7ef2` exits 0. |
| Workspace checks | **met for this change's work; the §12.5 difference remains** | `node bin/check-mapping.mjs <ledger>` and `--strict`, from W, all seven ledgers at `1064d136` (outputs [`evidence/cr3/check-mapping/`](evidence/cr3/check-mapping/)): change-initiate, planning, change, execute and complete byte-identical to 1.3's `evidence/base/`. Frame (16 → 17) and review (0 → 1) differ from it only by the line attributed in §12.5 to the merge of `main`, and are byte-identical to CR-R2's HEAD outputs (`evidence/cr2/check-mapping/`). |

**Other rows** ("Every held row placed" before CR-R2, "Placements
correct", "Drift accounted", "Focus holds without a hook", "Gap items
settled", and "Follow-ups … work on paper" for CR-R2) reuse their 6.1,
7.4 and 8.5 results. Round 3 changed no held-row placement, drift record
or live-check file. The always-on set is byte-identical, and S3a part 1
covers the gap settlements R3 revised.

**Validation and whitespace:**

- `openspec validate design-routing-follow-ups-and-focus --strict`:
  `Change 'design-routing-follow-ups-and-focus' is valid` (`skip_specs`
  info only).
- Checkpoint whitespace check against `git merge-base HEAD main`
  (`e0bc7ef2`): `git diff --check e0bc7ef2 HEAD` and the staged form both
  exit 0 with no output. No normalization was needed.

**Practice archive:**
`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
design-routing-follow-ups-and-focus --target-ref main --json` reports
**`passed`** on source `a4a0b27c` (the check outputs above committed
first, since the tool reads sources from `HEAD`), target `e44abcbb`
(`main`'s current tip). Both checks (`synchronized-specs` and
`prospective-integration`) return status 0, the whitespace check has no
findings, and `specCombination` is `passed`.

### 13.7 Task 9.7: checkpoint (FI1)

- 9.1 to 9.8 are ticked and committed with every record except the
  pre-integration result. 9.8 is ticked before its handoff runs, which is
  the plan's accepted limitation.
- The pre-integration check then runs on that commit, and its result is
  appended below in a commit that changes only `C/evidence.md`.

- **Pre-integration check:** `./osgk integration-check run --ref
  f079f52d` on the checkpoint commit `f079f52d` (tree `4f6dd5ef`), before
  this record was added. The log is kept at `/tmp/a6a-r3/pic.log`,
  outside the repository.

```text
pre-integration check: pass
tree: 4f6dd5ef6b744b51180a152e78f0660dcb1bf616
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 20424ms
```

  Mode `full`, base `e0bc7ef2` (selected because
  `C/model-roles.yaml` changes kit behaviour). 115 tests: 113 pass, 2
  skipped, 0 fail. This is an early warning only; it does not replace
  Change Complete's gate. This commit changes only `C/evidence.md`, so
  `matchesCheckpoint(4f6dd5ef, HEAD)` holds (checked after the commit
  with `.openspec-kit/lib/integration-check.mjs`).

## 14. Owner answers after Change Review round 4 (design D11)

- **Authority.** The owner answered for-owner Q1 to Q15, added two
  directions and answered "Ok approve" (2026-11-16) to the planner's
  readings and route. D8's last-cycle rule is waived for this one
  answers-and-fixes pass: recorded as **waived**, not passed (`C/findings.md`,
  "Owner answers and correction route (round 4)"; design D8 and D11).
- **The commit.** `eb10e4d5`, made by the planner with no sitting. Paths:
  `C/{design,proposal,findings,tasks}.md`, `W/drafts/routing.md`,
  `W/drafts/routing.mapping.md`, `W/drafts/complete.md` (closing message
  only) and `W/conversion/routing/for-owner.md`.
- **Checks on `eb10e4d5`:**
  - Byte identity: `python3 -I C/live-check/apparatus/run-3/extract-rules.py
    W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md`
    exits 0. The rules a session always carries are unchanged.
  - Locator check (`evidence/cr2/locator-check.py`, unchanged; output
    [`evidence/cr4/locator-check-eb10e4d5.txt`](evidence/cr4/locator-check-eb10e4d5.txt)):
    433 rows, 0 empty cells, 395 item locators and 383 leads resolve,
    **0 failures**.
  - Workspace checks: `node bin/check-mapping.mjs <ledger>` and
    `--strict`, from W, for all seven ledgers: every output is
    byte-identical to `evidence/cr3/check-mapping/`, so the §12.5
    difference is unchanged and nothing new appears.
  - `drafts/complete.md` against `2a15af7a`: still two D5.5 hunks
    (2 insertions, 1 deletion).
  - Ledgers and drift register untouched against `2a15af7a`.
  - `openspec validate design-routing-follow-ups-and-focus --strict`:
    valid. `git diff --check`: clean.
  - Practice archive (`openspec-archive-rehearsal.mjs --target-ref main`):
    `passed`.
- **Not run:** live tests (owner decision A stands); no new sitting.

## 15. Owner direction after the review of D11 (design D12)

- **Authority.** The owner gave two directions after the bounded review
  of D11 and answered "approve" (2026-11-16) to the planner's read-back,
  which said the approval is also the waiver for this pass. D8's
  last-cycle rule is waived for this one pass: recorded as **waived**,
  not passed (`C/findings.md`, "Owner direction after the bounded review
  of D11"; design D8 and D12).
- **The commit.** `f7551dbb`, made by the planner with no sitting. Paths:
  `C/{design,proposal,findings,tasks}.md`, `W/drafts/routing.md`,
  `W/drafts/routing.mapping.md`, `W/drafts/complete.md` (closing message
  only) and `W/conversion/routing/for-owner.md`.
- **Checks on `f7551dbb`:**
  - Byte identity: `extract-rules.py W/drafts/routing.md | cmp -
    rules.md` exits 0. The rules a session always carries are unchanged.
  - Locator check (`evidence/cr2/locator-check.py`, unchanged; output
    [`evidence/cr5/locator-check-f7551dbb.txt`](evidence/cr5/locator-check-f7551dbb.txt)):
    433 rows, 0 empty cells, 395 item locators and 383 leads resolve,
    **0 failures**.
  - Workspace checks: `node bin/check-mapping.mjs <ledger>` and
    `--strict`, from W, for all seven ledgers: every output is
    byte-identical to `evidence/cr3/check-mapping/`.
  - `drafts/complete.md` against `2a15af7a`: still two D5.5 hunks
    (2 insertions, 1 deletion).
  - No conversion ledger or drift register path changed against
    `2a15af7a`.
  - `openspec validate design-routing-follow-ups-and-focus --strict`:
    valid. `git diff --check`: clean.
  - Practice archive (`openspec-archive-rehearsal.mjs --target-ref main`):
    `passed`.
- **Not run:** live tests (owner decision A stands); no new sitting.

## 16. Wording pass after the review of D12

- **Authority.** After the bounded review of D12 found no blocking defect
  and three smaller ones, the owner chose the planner's recommended last
  wording pass with no review session ("approve", 2026-11-16). D8's
  last-cycle rule is waived for this one pass: recorded as **waived**,
  not passed (`C/findings.md`, "Owner answer after the bounded review of
  D12"; design D8 and D12, "After the review of D12").
- **The commit.** `68aba8e5`, made by the planner with no sitting. Paths:
  `C/{design,proposal,findings,tasks}.md`, `W/drafts/routing.md`,
  `W/drafts/routing.mapping.md` and `W/conversion/routing/for-owner.md`.
- **Checks on `68aba8e5`:**
  - Byte identity: `extract-rules.py W/drafts/routing.md | cmp -
    rules.md` exits 0.
  - Locator check (output
    [`evidence/cr7/locator-check-68aba8e5.txt`](evidence/cr7/locator-check-68aba8e5.txt)):
    433 rows, 0 empty cells, 395 item locators and 383 leads resolve,
    **0 failures**.
  - Workspace checks: `node bin/check-mapping.mjs <ledger>` and
    `--strict`, from W, for all seven ledgers: 14 of 14 outputs
    byte-identical to `evidence/cr3/check-mapping/`.
  - `drafts/complete.md` against `2a15af7a`: still 2 insertions and 1
    deletion (unchanged by this pass).
  - No conversion ledger or drift register path changed against
    `2a15af7a`.
  - `openspec validate design-routing-follow-ups-and-focus --strict`:
    valid. `git diff --check`: clean.
  - Practice archive (`openspec-archive-rehearsal.mjs --target-ref main`):
    `passed`.
- **Not run, by the owner's choice:** a review session of this pass. Live
  tests are not run (owner decision A).

## 17. Change Complete

Run by an osgk-change-complete session (role `completer`,
`claude-bridge/claude-opus-5-5` medium) on 2026-11-16, launched through
the session helper under ask-on-escalation. The owner's words are
"approve and complete." (`C/findings.md`, "Human Acceptance
(2026-11-16)"). A is the accepted checkpoint `fd80603e`. T is `main`
(equal to `origin/main`) at `04dc4bb6`. The base is `e0bc7ef2`, the
change's last merge of `main`.

### 17.1 Completion guards

- **Diagnostics:** OpenSpec preflight `ready`, 1.14.1; `openspec status`
  planning complete; `openspec instructions apply` `all_done`, 47 of 47
  tasks; `openspec validate design-routing-follow-ups-and-focus --strict`
  valid (`skip_specs`, zero deltas). Worktree clean at A on
  `change/design-routing-follow-ups-and-focus`.
- **Review and acceptance:** the bounded review of D12 (round 6) is
  stable with no blocking finding and covers `f7551dbb`. The wording pass
  `68aba8e5` that followed it had the mechanical checks only (§16) and no
  review session, by the owner's choice; D8's last-cycle rule is
  recorded as waived for it, not passed. `5100d446` and A add only
  records. Human Acceptance passed by the owner's words; the plan names
  no separate acceptance labels. The limitations accepted with it are
  listed in that entry and carried below (17.5).
- **Specs:** `skip_specs: true`, with no `specs/` folder. The accepted
  specs are unchanged.
- **Links:** the change folder's Markdown files hold 12 relative links,
  all inside the folder; none is outbound, so none needs rewriting. No
  file outside the change folder links to the active change path. Seven
  lines in W (`conversion/routing/README.md`, `held-rows.md` and
  `progress.md` once each, `for-owner.md` three times, and
  `drafts/routing.mapping.md` H-A4b-3) name the active path as code
  spans, including one command line for `C/bin/collect-routing-rows.mjs`. They are historical
  references in delivered files, not links or live dependencies, and stay
  as written (as at A1c's completion).
- **Overlap:** T changes 109 paths since the base (four archived test and
  integration-check changes, the `change-completion`,
  `project-integration-check` and `repository-test-limits` specs, kit
  scripts, tests and `roadmaps/test-suite-standards/roadmap.md`). None is
  among this change's 106 paths; no W, C or `openspec-kit2/` path and not
  `roadmaps/action-framework-conversion/roadmap.md`, which is identical at
  A and T. `git merge-tree --write-tree main HEAD` is conflict-free (tree
  `4f950283`).
- **Used packets:** none (proposal, "Improvement packet scan": two cited
  only and left in place, the rest unrelated).
- **Publication policy:** `balanced`.

### 17.2 Checks after integrating `main` (merged tree)

The handoff asked for the delivery checks again after `main` is
integrated. They ran on the conflict-free merged tree `4f950283`, checked
out from a throwaway commit `b8314558` (parents T and A, no ref) in a
temporary worktree outside the repository. No merge was added to the
branch; the integration itself is step 12's merge.

- **Byte identity:** `python3 -I C/live-check/apparatus/run-3/extract-rules.py
  W/drafts/routing.md | cmp - C/live-check/apparatus/run-3/rules.md`
  exits 0.
- **Locator check** (`evidence/cr2/locator-check.py`, unchanged; output
  [`evidence/complete/locator-check-merged-04dc4bb6.txt`](evidence/complete/locator-check-merged-04dc4bb6.txt)):
  byte-identical to `evidence/cr7/locator-check-68aba8e5.txt`: 433 rows,
  0 empty cells, 395 item locators and 383 leads resolve, 0 failures.
- **Workspace checks:** `node bin/check-mapping.mjs <ledger>` and
  `--strict`, from W, for all seven ledgers: 12 of 14 outputs
  byte-identical to `evidence/cr3/check-mapping/`. The two `complete`
  outputs differ by one line each, the same line:
  `not in ledger: openspec/specs/change-completion/spec.md#Requirement: A
  reused result is recorded as reused` (0 → 1 problems).
  - **Attribution:** the requirement came with T's archive of
    `run-each-tree-once` (`52e5a337`). `main` alone, at `04dc4bb6`, shows
    the same line; the change branch at A gives output byte-identical to
    `evidence/cr3/`. It is a new accepted requirement for A4b's complete
    ledger to place, not an effect of this change, like the §12.5 line.
- **Validation:** `openspec validate design-routing-follow-ups-and-focus
  --strict`: valid.

### 17.3 Origin item status

- Item A6a in `roadmaps/action-framework-conversion/roadmap.md`, read at T
  (`git show 04dc4bb6:…`).
- The edit unit is the one-line `- **Status:** Proposed.` item (line
  458). It becomes
  `- **Status:** Done; [design-routing-follow-ups-and-focus](../../openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/).`
- Entry state: the file was clean at HEAD, with bytes equal to T's
  (sha256 `8e44016532bf8e5e6721e38cb076141d8b0c7b993d192df34da08b7c0bf1676b`).

### 17.4 Practice archive and pre-integration check (X): waived

`openspec-archive-rehearsal.mjs --change design-routing-follow-ups-and-focus
--target-ref 04dc4bb6… --run-integration-check --roadmap-file
roadmaps/action-framework-conversion/roadmap.md --json`, source
`56914552`, with the Done status edit prepared. Three runs; the last
JSON is saved outside the repository at
`/tmp/a6a-complete/rehearsal-saved.json` and is the step 7 comparison
input.

- **Archive, specs and whitespace:** every run passes them. Both
  whitespace checks (`synchronized-specs`, `prospective-integration`)
  return 0 with no findings; `specCombination` `passed`, no comparisons
  (no touched specs). Merged tree X `5af837795eaf2b0594a779f3ebdef7cf2d3090d6`.
- **Pre-integration check: fail, all three runs.** Declaration from T
  (`8064a6c3…`, the branch's is the same, one run each), command
  `node scripts/pre-integration-check.mjs`, exit 1, `the test suite
  failed`, mode `full` (selected by the archived `model-roles.yaml`).
  Durations 257 s, 193 s and 195 s. The first ran while another session's
  four-CPU stress script was running. The 40-line output tail names no
  failing test, so the cause is not identified.
- **The same tree outside the rehearsal:** the declared check run by
  hand in temporary worktrees outside the repository exits 0 on the
  merged tree before archive (`0c8b8f24`, 119.5 s), on the exact tree X
  (110.3 s) and on X with a quarantine object directory set as the
  rehearsal sets it (123.0 s). A fourth reproduction (HEAD at T, files
  holding X) was interrupted by the owner and gave no result.
- **Restoration:** after each failed run the roadmap file was restored
  to its entry bytes (sha256 `8e440165…`, verified), then re-prepared
  with the identical Done edit from the same T before the next.
- **Owner waiver.** Asked to waive the failed practice-archive check on
  tree `5af83779` and the later check on the integrated tree, accepting
  that the failure is unexplained, the owner answered "waiver confirme.d
  go ahead." (2026-11-16), after first asking to skip the tests because
  the change is documentation only.
  **pre-integration check: waived** for X `5af83779` and for step 11's
  integrated tree I. It is not passed. Risk carried: the failure is
  unexplained and could be a defect on `main` or in the rehearsal's way
  of running the check; this change adds no live code.

### 17.5 Archive

- `openspec-native.mjs archive design-routing-follow-ups-and-focus --json
  --yes`: archived as `2026-11-16-design-routing-follow-ups-and-focus`,
  `specsUpdated: false`, no warnings. The active folder is gone; the
  change is only at
  `openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/`.
- `openspec-archive-rehearsal.mjs --compare-synced` against the saved
  practice result: `passed`, no paths. No change under `openspec/specs/`.
- `openspec validate --specs --strict`: 28 passed, 0 failed.
- Links: none to rewrite (17.1). The 13 links inside the folder resolve
  from the archive. The roadmap's new Done link resolves to the archive
  folder.
- Paseo workspace `wks_3dd3f096a007f886`, its worktree and its branch are
  retained (human-managed).

### 17.6 Strategy reconciliation: material, for Roadmap Develop

The Done Status entry is the only roadmap write in this completion. The
rest of A6a's reconciliation is material and goes to a separate Roadmap
Develop run for `action-framework-conversion` after integration:

- **Departures from A6a's text:** no related-ideas planner action (rules
  *primary idea first* and *close with a trace* instead); four fixed
  follow-up outcomes with a closing rule, later revised by CR-R2, round 3
  and D11/D12 (follow-ups found by reference, proposed ideas); held rows
  placed four ways, not three; the trace table is a closing rule, not a
  review step; the footer becomes an owner question and a held item.
- **Owner's Q14 answer:** "roadmap" and "improvement" end at cutover.
- **Held items carried:** to A4b, C3-1 to C3-3, H-A4b-3 to H-A4b-6 and
  H-R1 to H-R20 (the two borderline H-A4b-6 omissions stand); to A6b, its
  held items; to A1d, H-A1d-1 (the `osgk follow-up` helper). These strain
  A4b's boundary (Review Finding 4 of the CR-R2 review).
- **H-L1:** the held cleanup-protocol line, addressed to a new idea
  ("cleanup protocol for leftovers"), which is also where tidying proposed
  ideas that never align could be designed. Under today's kit it is
  offered to the owner as a proposed next step (an improvement or roadmap
  item); completion creates nothing for it.
- **Other limitations carried** are those listed in `findings.md`, "Human
  Acceptance (2026-11-16)", and the new `not in ledger` line of 17.2 for
  A4b's complete ledger.

### 17.7 Pre-integration check on the integrated tree (I): waived

C `2d8632f5`. T `04dc4bb6` is unchanged since the practice archive and is
not an ancestor of C, so I is `git merge-tree --write-tree T C`,
conflict-free: `582a8a45cbafee9684af167341a3765890b5777f`. X was
`5af83779`; T is `04dc4bb6`. The check was not run on I: the owner's
waiver of 17.4 covers it. **pre-integration check: waived** for I, not
passed. This record is committed after I was computed, so the tree that
integrates differs from I only in this file.
