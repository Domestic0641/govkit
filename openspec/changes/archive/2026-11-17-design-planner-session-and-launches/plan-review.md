# Plan Review: design-planner-session-and-launches

Short names: W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder.

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in this planner session
  (checkpoint `00a57a2c`, `initiate: design-planner-session-and-launches
  first plan`).
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3` (merge base with `main`); tip `00a57a2c`; worktree clean.
  `main` and `origin/main` are at `b6a4ecc3`, one roadmap publication for
  `test-suite-standards` ahead of the base. It touches none of this
  change's inputs. Governance frame: GOVERNED, target
  `design-planner-session-and-launches`, entry `osgk-change-initiate`.
- **Planner mark:** `session-handoff.mjs mark-planner` returned `marked`
  for agent `d31c2ea8-54f0-4eb8-8a3c-50cf4444836e`.
- **Readiness:** `ready`.
  - `openspec status`: `isPlanningComplete: true` (proposal, design and
    tasks done; specs skipped).
  - `skip_specs: true`, with no delta files.
  - `openspec validate --strict` passes.
  - The CLI tracks 15 tasks.
  - One Evidence and Acceptance Plan, in the proposal, with labels
    Automated Evidence 1 to 8 and Human Acceptance 1 in order. One
    Documentation Plan and one Effect envelope, in the design.
  - Delta applicability: no delta. Accepted owners checked in the other
    direction: none is affected, because the outcome is workspace draft
    text.
- **Practice archive:** `passed`; no paths; spec combination `passed`
  (source `00a57a2c`, target `main`).
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Focused.
  - *Scope:* non-normative draft text in the conversion workspace, plus
    change-local records.
  - *Risk and reversibility:* no runtime, permission or distributed-kit
    effect. Every write can be reverted.
  - *Complexity:* the sitting dispatch, a planned stop for the owner's
    read, and a change-local script.
  - *Uncertainty:* what Pi provides beyond session creation. The plan
    records it as a limit.
  - *Alternatives:* the owner settled the consequential ones in the eight
    decisions.
- **Stage 1:** isolated and read-only, on the change overlay's
  `plan-reviewer` pair.

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `af6ed7e1-a1c3-4e66-a89e-eb4b144111bf`.
- **Selection:** role `plan-reviewer`, tier default, source `model-role`,
  layer `change`. Requested and observed: `pi-reviewer`,
  `claude-bridge/claude-opus-5-5`, thinking `high`. One attempt, `started`.
- **Helper result:** `completed` (`review-collected`); cleanup done;
  repository post-check `completed`. Validation: markers and limitations
  found, 13,726 bytes, no problems. The post-check cannot detect pushes,
  writes outside the reviewed worktree, or changes to other branches,
  worktrees or the stash.
- **Usability:** usable. The result has no flags. Its limitations (nothing
  was run, no diff was read) are covered by the local checks below.
- **Findings:** five (Review Findings 1 to 5; RF1 to RF5 below). The
  result is kept word for word at the end of this round.

### Local checks (Stage 2)

- **RF1.** The kit has no route named for a planned owner read. It does
  have the parts:
  - Change Execute stops the affected tasks for "a missing prerequisite
    that no in-envelope readiness work can supply", and escalates to Plan
    Review Stage 2 when no safe work remains
    (`.agents/skills/osgk-change-execute/SKILL.md`, steps 3 and 4).
  - Plan Review receives an Execute escalation in the planner session,
    adds a section naming it, and may return "one exact owner decision".
    When the plan is stable and its confirmed execution authority covers
    it, Plan Review launches Change Execute without another owner question
    (`.agents/skills/osgk-plan-review/SKILL.md`, "Stage 2" and "Stop and
    return").
  - Execute escalation sections are outside the round count (the same
    skill, Preflight step 3).
- **RF2.** In the script, a line in adopted or drafted text must be
  `replaced` only when it names Paseo. All 9 such lines name Paseo or
  `session-launch`:
  - `K/framework.md`: 2411 (`branch-cleanup`, Paseo), 2514 (`model-roles`,
    `session-launch`), 2675 (the `session-launch` heading), 2684
    (`session-launch` Definition, Paseo), 2690 (its Kit source line), 2718
    and 2721 (`worktree`, Paseo);
  - `W/drafts/review.md:102` and `W/drafts/review.mapping.md:24`
    (`session-launch`).

  The confirmed meaning says "every adopted or drafted passage that names
  Paseo or `session-launch`". The plan is narrower than that.
- **RF3.** Diffs between `64424a6f` and `137ebaa3`, which the reviewer
  could not run:
  - 37 non-test files changed under `.openspec-kit/`, `.agents/skills/`,
    `openspec/specs/`, `.pi/` and `AGENTS.md`.
  - 27 of them have a diff line that names a launch, session or cleanup
    word (`paseo`, `session-handoff`, `planner session`, `work session`,
    `launch`, `review-poll`, `branch-cleanup`, `close-source`,
    `mark-planner`, `paseo wait` or `worktree`).
  - 18 of the 27 are in the plan's list. Nine are not:

    | File | Lines added / removed |
    |---|---|
    | `openspec/specs/governed-review/spec.md` | 58 / 8 |
    | `.openspec-kit/standards/review-and-response.md` | 8 / 5 |
    | `AGENTS.md` | 2 / 2 |
    | `.openspec-kit/lib/integrate.mjs` | 11 / 6 |
    | `openspec/specs/agent-action-runtime/spec.md` | 46 / 66 |
    | `.openspec-kit/docs/governance-confirmation.md` | 18 / 14 |
    | `.agents/skills/osgk-change-execute/SKILL.md` | 16 / 16 |
    | `.agents/skills/osgk-plan-review/SKILL.md` | 1 / 1 |
    | `.agents/skills/osgk-change-review/SKILL.md` | 1 / 1 |

  - The other files the reviewer names are unchanged in the range: the
    `change-execution`, `plan-review`, `change-review`,
    `toolkit-installation` and `toolkit-upgrade` specs. The ledgers
    already read them at `64424a6f`, so they carry no drift.
- **RF4.** Change Execute step 7 asks for the same-context rewrite over
  every materially new or revised durable writing target, with its
  reconciliation recorded. In the plan, S1 writes the owner's sheet (step
  6) after the plain-language pass (step 5), and no task records the
  reconciliation.
- **RF5.**
  - (a) The script's `neutral` section skips every line before the second
    `# ` heading. The existing drafts keep every item under a `# ` section
    (`W/drafts/routing.md`: `# Preamble`, `# Rules`, `# Commands`, `#
    Adapter`), but the plan does not require that of the new draft.
  - (c) The archived A6a `evidence.md` has §10.2 (the failed sitting),
    §10.3 (the escalation) and §11 "Resume after E2 (owner decision A)".
  - (e), (g) Confirmed in the design and in the script's header.
- **Reviewer limitations.** `start --work` without `--workspace` or
  `--work-id`, observed with `paseo wait` under a 3,400 s Bash limit, is
  how A6a's 14 sittings ran (the archived A6a `evidence.md`). Both
  `claude-bridge` models appear in `paseo provider models pi`. The
  planning figures the reviewer could not verify come from the script's
  `--dry-run` at the base.

### Stage 2 dispositions

Each item is a Plan Review finding, routed to Change Update in this
session. Expected coverage: `bounded`, because no correction replaces the
result or its framing. No correction changes protected meaning: RF2 and
RF3 restore it, and the others keep it. No owner question is needed.

**RF1 — the owner's read needs a kit route (material; accepted; within
meaning).** The owner confirmed the read itself (decision 7, and "How it
runs" step 3). The plan must carry it on existing kit rules, with no rule
of its own. Correction:
- **Execute side** (design D6, tasks 3.1 and 3.2). After S1 passes, the
  next tasks need the owner's answers, which the confirmed plan requires
  before the audit and which Change Execute may not ask for. That is a
  missing prerequisite under Change Execute step 3. No independent work
  remains, because the audit follows the read. The orchestrator records
  the escalation in `C/evidence.md` ("Execute escalation: owner's read
  (design D6)"), with the unmet condition, the sheet's path and its
  commit. It checkpoints and escalates under step 4 with
  `--entry osgk-plan-review`.
- **Plan Review side** (design D6). The planner handles it as an Execute
  escalation under Plan Review Stage 2. It adds a section "Execute
  escalation: owner's read (design D6)" to `C/plan-review.md` with:
  1. its Preflight;
  2. the question put to the owner, which is parts 1 to 3 of the sheet.
     This is the one exact owner decision that Plan Review returns;
  3. the owner's answers, word for word;
  4. the disposition of each answer: no change, text change or meaning
     change;
  5. the result.
- **Result and restart.**
  - With no meaning change, the result is "prerequisite supplied; plan
    unchanged and stable at `<commit>`". Plan Review then launches Change
    Execute under its "Stop and return" rule, on the plan's confirmed
    execution authority.
  - A meaning change goes through the protected-planning confirmation,
    Change Update and Plan Review before that launch.
- **Counting.** The design no longer states an exemption of its own. An
  Execute escalation section is outside the round count by the kit's
  rule. The escalation uses no correction cycle, because the plan is not
  corrected.
- **Affected:** design D6, D8 and Risks; tasks 3.1 and 3.2.

**RF2 — `session-launch` mentions (material; accepted; restores confirmed
meaning).** Correction:
- The script's `mentions` section fails when a line in adopted or drafted
  text names Paseo or `session-launch` and is not `replaced`.
- Every one of the 9 lines gets a held item `H-S<n>`. Design D5 drops "if
  they change" for the two mentions in `W/drafts/review.md` and
  `W/drafts/review.mapping.md`, and adds the heading and Kit source line
  of `session-launch` (lines 2675 and 2690) to its held item.
- When a passage stays correct word for word, because the name it uses
  survives, its held item gives the passage as it stands after adoption
  and says what the name now refers to.
- `kept` is never used for a line that names Paseo or `session-launch` in
  adopted or drafted text.
- **Affected:** the script (the check and the README vocabulary); design
  D3 and D5; Automated Evidence 3; `s1-drafting.md` steps 3 and 4.

**RF3 — source list (material; accepted in part; restores confirmed
meaning).** The confirmed outcome covers "every statement the source
changes add". Correction:
- **Criterion** (design D4). The list holds every source that one of the
  34 rows cites; the cleanup helpers; and every non-test kit file that
  changed between `64424a6f` and the base and whose diff names a launch,
  session or cleanup word. The kit files are those under `.openspec-kit/`,
  `.agents/skills/`, `openspec/specs/` and `.pi/`, and `AGENTS.md`. The
  words are those of the local check above.
- **Nine files are added** (the table above). The list then has 37 files.
- **The script repeats the scan** and reports any changed kit file that
  matches the words and is not in the list: in `--dry-run`, in
  `sources.md`, and in the `drift` section of `--check`, where a match is
  a failure. It reports none at the base.
- **Not accepted:** adding the five unchanged specs. They have no drift,
  and the ledgers already carry their statements. Design D4 says so.
- **Counts refreshed** from `--dry-run` in design D3, the proposal
  ("Facts refined at planning") and Automated Evidence 2.
- **Affected:** the script; design D3, D4 and D7 part 3; the proposal;
  task 1.4; `s2-audit.md` part 3.

**RF4 — rewrite coverage (material; accepted; within meaning).**
Correction:
- **S1.** The owner's sheet and the STATUS section are written before the
  plain-language pass, which becomes the last drafting step. The pass
  covers every rule and command text, every held replacement text, the
  mapping's prose, the owner's sheet and the A6b section of
  `W/STATUS.md`. S1 records a "Rewrite coverage" table in `progress.md`:
  each target, and whether it was simplified or kept as written, with the
  reason.
- **F1 and F2** re-read every passage they change in any of those
  targets, and add their rows to the table.
- **S2** re-reads part 10 of `audit.md` and the questions it adds to the
  sheet, and says so in its handoff note.
- **The orchestrator** records the execution-owned reconciliation in
  `C/evidence.md` (new task 6.2): for each durable writing target, the
  sitting that ran the pass and its coverage rows. The rows it adds to
  the STATUS sitting table are facts in a table, with no prose.
- **Affected:** design D5, D7 and the Documentation Plan; tasks 2.2 and
  6.2 (new; the later tasks are renumbered); all four sitting files.

**RF5 — minor gaps (minor; all accepted; within meaning).**
- **(a)** The `neutral` section also fails when an item heading (`## `)
  comes before the first section heading, so no rule can sit in the
  skipped opening note. Design D3 and S1 say that every item sits under a
  `# ` section, as in the other drafts.
- **(b)** The audit samples one in ten of the ledger rows of each
  replaced command: `session-launch` (85), `worktree` (57) and
  `branch-cleanup` (39). Design D7 part 6; `s2-audit.md` part 6.
- **(c)** Replay (a) cites §10.2, §10.3 and §11 of the archived A6a
  `evidence.md`. Design D7 part 4; `s2-audit.md` part 4.
- **(d)** Human Acceptance 1 names its inputs: the sheet, part 10 of
  `W/conversion/sessions/audit.md`, and the fix sitting's handoff note in
  `progress.md`.
- **(e)** Design D2's whitespace normalization also covers `W/STATUS.md`.
- **(f)** Replay (e) records only the sessions whose working directory is
  this repository or one of its worktrees. For others it gives a count
  only, with no title, path or id. Design D7 part 4; `s2-audit.md` part 4.
- **(g)** The script's header cites design D3 for `--check`.

### Roadmap impact

None. No finding changes the A6b item, its sequence or its dependencies.

### Checkpoint action

- **Entry and owner:** automatic entry; the plan is Change Initiate's
  mutation, at `00a57a2c` (`initiate:`).
- **Identity:** reviewed. The isolated Stage 1 used `00a57a2c` as its
  target, so that commit is preserved and not amended.
- **Action:** this record is a successor commit with the `review:`
  prefix. The corrections follow as one `update:` successor, and round 2
  as a further `review:` successor.

### Correction packet (to Change Update, this session, bounded)

- **Target and authority:** change `design-planner-session-and-launches`;
  Stage 2 dispositions RF1 to RF5 above, under the owner's confirmed
  protected meaning (`C/confirmed-meaning.md`).
- **Protected-meaning effect:** none changed. RF2 and RF3 restore the
  confirmed wording ("names Paseo or `session-launch`"; "every statement
  the source changes add"). The effect envelope is unchanged: the same
  four sittings, pairs and paths.
- **Affected paths:** `C/proposal.md`, `C/design.md`, `C/tasks.md`,
  `C/sittings/{s1-drafting,f1-owner-answers,s2-audit,f2-audit-fixes}.md`
  and `C/bin/collect-session-inputs.mjs`. `C/confirmed-meaning.md` and
  `C/model-roles.yaml` are not edited.
- **Validation:** `openspec validate --strict`; the script's `--dry-run`
  for the refreshed counts; the changed checks run on made-up files in a
  scratch clone; whitespace against the merge base; `skip_specs`
  reassessed.
- **Return:** Plan Review round 2, `bounded`, context-integrated in this
  session.

### Stage 1 result as returned

~~~~text
# Plan Review Stage 1: design-planner-session-and-launches

**Target and checkpoint:** `change/design-planner-session-and-launches@00a57a2c`, change folder `openspec/changes/design-planner-session-and-launches/`. The review read the proposal, design, tasks, confirmed meaning, model overlay, all four sitting task files and the collection script. It also read their primary sources: the A6b roadmap item, A6a's held rows and mapping, `K/framework.md`, the kit's model-roles defaults and loader, the session-handoff CLI, the Change Execute and Plan Review skills, the A6a archive and the accepted specs.

**Supplied human input:** none beyond the review instruction. There are no Feedback Items.

**What checked out:**
- **Origin and authority.** The origin, the roadmap trace, the protected meaning kept word for word, and the authority for execution after a stable Plan Review are all coherent.
- **Model overlay.** The overlay is valid under the loader in `profiles.mjs`:
  - no workflow appears twice;
  - `plan-reviewer` inherits `stage-1-plan-review` from the kit;
  - `stage-1-change-review` moves cleanly from the planner role to `change-reviewer`.
- **CLI forms.** The launch forms in D2 and task 3.1 match `session-handoff.mjs`: `--task-source`, `--note`, and the approval rule under `ask-on-escalation`.
- **Counts checked by hand:**
  - 34 rows: frame 21, planning 2, drift 9, register 2;
  - 7 lines in `K/framework.md` that name Paseo, `session-launch` or `session-handoff`, 4 of them Paseo at lines 2411, 2684, 2718 and 2721;
  - 2 mentions in the drafts;
  - 10 improvement packets.
- **Front-end check.** The server that `--drafts-problems` starts accepts `--kit` and excludes `*.mapping.md`.

The material findings and limitations follow.

---

## Review Finding 1: The planned owner read uses the escalation route, and nothing in the kit sanctions that use

- **Source:** Stage 1.
- **Target:** design D6; tasks 3.1 and 3.2; design "Risks"; proposal "Outcome and burden".
- **Claim:** The early read is carried as a Change Execute → Plan Review handoff with the note "planned owner read". Plan Review then records an "Owner read" section "not counted as a review round or an escalation cycle". The planner then starts a fresh Change Execute "under the execution authority the plan already has". The kit defines neither this entry nor this exemption:
  - **Change Execute** (`.agents/skills/osgk-change-execute/SKILL.md` step 4) enters Plan Review only "when recovery stops, or a fix would go outside the plan or its envelope".
  - **Plan Review** (`.agents/skills/osgk-plan-review/SKILL.md`, the "Change Execute escalations only" bullet and "Stop and return") defines its entries from Execute as escalations and Change Review findings. Its round and cycle rules and its stable-plan relaunch are tied to those entries.
  - **No precedent:** no archived change uses a planned mid-execution owner read through this route.

  The owner's decision 7 approves the read itself, but not this route, its counting exemption, or the restart of Execute without a recorded Plan Review result.
- **Affected surfaces:** D6, tasks 3.1 and 3.2, D8 (stops), and `C/plan-review.md` (its future format).
- **Evidence:** the skill passages above, and `confirmed-meaning.md` decision 7 and "How it runs" step 3.
- **Confidence:** medium. The kit may tolerate this as "one exact owner decision", but the plan cites no rule for it.
- **Suggested remedy:** the plan should do one of two things:
  - name the kit rule that allows a plan-defined owner stop through this route, with the exact `plan-review.md` record and checkpoint, and how the second Execute launch states its approval source;
  - or frame the handoff as an ordinary Execute escalation, dispositioned under Plan Review's existing rules.

  Either way, say what Plan Review records as its result before Execute resumes.
- **Permission supplied or preserved:** none new. The plan's authority stays as confirmed.

## Review Finding 2: The mechanical check narrows "every passage that names Paseo or `session-launch`" to Paseo only

- **Source:** Stage 1.
- **Target:** the protected meaning against D3 (`--check` › `mentions`), D5 item 4 (disposition `kept`), D5 item 2 ("if they change"), and Automated Evidence 3.
- **Claim:** The confirmed meaning promises "replacement text for every adopted or drafted passage that names Paseo or `session-launch`". The plan forces `replaced` only for lines that name Paseo. A line that names only `session-launch` may be `kept`, and the script only enforces `replaced` when the patterns include Paseo. At least 5 of the 9 adopted or drafted lines name `session-launch` without Paseo:
  - `K/framework.md` lines 2514, 2675 and 2690;
  - `W/drafts/review.md:102`;
  - `W/drafts/review.mapping.md:24`.

  This narrowing is not listed in "Facts refined at planning" and is not given to the owner as an interpretation.
- **Affected surfaces:** the `mentions` check in the script, D5 items 2 and 4, Automated Evidence 3, and S1 step 4.
- **Evidence:** in the script, `check()` › `mentions` applies `/paseo/.test(m.patterns) && disposition !== 'replaced'`. The grep results are listed above.
- **Confidence:** medium-high that the plan narrows the wording. Whether that narrowing is what the owner meant is undetermined.
- **Suggested remedy:** do one of two things:
  - require `replaced` (or a recorded owner-approved exception) for every adopted or drafted line that names `session-launch`, and enforce it in `--check`;
  - or record the narrower reading in "Facts refined at planning" as an interpretation for the owner to confirm.
- **Permission supplied or preserved:** none. A narrower reading of protected meaning needs the owner's confirmation.

## Review Finding 3: The drift and baseline source list leaves out launch, wait and return sources that changed in the range

- **Source:** Stage 1.
- **Target:** D4's fixed source list (the `SOURCES` array in the script); proposal "Facts refined at planning"; Automated Evidence 2.
- **Claim:** The list is built from what the 34 rows cite plus some cleanup sources. The claim "drift for every source A6b reads" holds only for that list. Launch, session and wait behaviour that changed after `64424a6f` also lives in files outside it:
  - **Changed inside the range:** archived change `2026-11-16-poll-long-running-isolated-reviews` changed the isolated reviewer's wait: a 60-minute overall limit, `review-poll` and a stall rule. It touched:
    - `openspec/specs/governed-review/spec.md`;
    - `.openspec-kit/standards/review-and-response.md`;
    - the review-dispatch notes in the skills `osgk-plan-review`, `osgk-change-review` and `osgk-change-execute`.

    None of these is in the list. Only the code files (`review.mjs`, `index.mjs`, `session-handoff.mjs`) are.
  - **Not checked against the range:** other specs carry lifecycle launch and cleanup statements:
    - `change-execution`, `plan-review` and `change-review` (helper handoffs);
    - `toolkit-installation` and `toolkit-upgrade` (branch-cleanup after integration).

  The interface's "wait for or read a result" operation, replay (b) and the "cleanup at every integration" point all depend on these. The script's `citedOutsideList` check can only catch sources that rows cite, so it cannot find these gaps.
- **Affected surfaces:** D4, the script's `SOURCES` and `drift` check, S1's "Read first" item 9 (the baseline), D7 part 3, and Automated Evidence 2.
- **Evidence:**
  - `openspec/changes/archive/2026-11-16-poll-long-running-isolated-reviews/proposal.md` "Impact";
  - `openspec/specs/governed-review/spec.md` around line 2161;
  - `toolkit-installation/spec.md:351` and `toolkit-upgrade/spec.md:239`.
- **Confidence:** medium. Exact diffs between `64424a6f` and `137ebaa3` could not be run.
- **Suggested remedy:** do one of two things:
  - add the launch, wait, return and cleanup sources the design reads to `SOURCES`, at minimum the governed-review spec, `review-and-response.md`, the three lifecycle skills, and the toolkit-installation and toolkit-upgrade specs;
  - or state the exclusion criterion and record the omitted files as limits.

  Then refresh the counts.
- **Permission supplied or preserved:** stays inside the confirmed outcome ("every statement the source changes add").

## Review Finding 4: No complete same-context rewrite covers the new durable writing, including the owner's sheet

- **Source:** Stage 1.
- **Target:** the Documentation Plan; D5 "The plain-language pass"; S1 steps 5 and 6; `tasks.md`.
- **Claim:** The Documentation Plan says the documentation requirements apply to the two draft files and the owner's sheet, and that "S1's plain-language pass is their rewrite". That claim fails in three ways:
  - **Order:** the pass runs at S1 step 5, but the owner's sheet (`for-owner.md`) is written afterwards, at step 6. The sheet is the artifact for the early read and for Human Acceptance 1.
  - **Coverage:** the pass covers only rule, command and held replacement text. It does not cover the mapping's other content, the sheet, or the STATUS section.
  - **Reconciliation:** Change Execute step 7 requires the same-context rewrite for every materially new durable writing target, with "execution-owned target reconciliation" recorded. No task records that reconciliation, and the orchestrator "writes no draft wording".

  F1 and F2 re-read only the passages they change.
- **Affected surfaces:** the Documentation Plan, S1 steps 5 and 6, F1 and F2 steps 4 and 5, and tasks 2.2 and 6.2.
- **Evidence:** `.agents/skills/osgk-change-execute/SKILL.md` step 7; the S1 task file's step order.
- **Confidence:** high.
- **Suggested remedy:**
  - have the producing sitting run the rewrite over the sheet (and the mapping's reader-facing parts) after writing them, recording passage coverage;
  - add a task that records the execution-owned reconciliation in `C/evidence.md`;
  - or narrow the Documentation Plan's claim and state why each excluded surface needs no rewrite.
- **Permission supplied or preserved:** stays within the plan's writes.

## Review Finding 5: Minor proof and precision gaps

- **Source:** Stage 1. **Confidence:** high for each; each is minor on its own.
- **(a) The `neutral` check exempts more than it claims.** It exempts every line before the second `# ` heading, not just "the opening note". If S1 puts rules before a second H1, Automated Evidence 4 passes without checking them. S1's task doesn't mention this structural dependence. *Remedy:* exempt only the paragraph(s) after the title, or fail when the rule and command sections are not separate H1 sections.
- **(b) Ledger rows are sampled for only one of the three replaced commands.** Only the 85 `command:session-launch` ledger rows are sampled (D7 part 6). The Definitions of `worktree` (57 rows) and `branch-cleanup` (39 rows) are also replaced but get no ledger sample. *Remedy:* sample those too, or state why the clause tables are enough.
- **(c) Replay (a) cites the wrong section.** D7 part 4(a) cites `evidence.md` §10.2. The record of decision A reaching the next worker is §11 ("Resume after E2"), which neither D7 nor S2 cites.
- **(d) Human Acceptance 1 relies on an undefined artifact.** It says "with the audit's summary", but no summary artifact or location is defined.
- **(e) Whitespace normalization misses `W/STATUS.md`.** D2's normalization covers only `W/conversion/sessions/` and the two drafts. A whitespace defect in `W/STATUS.md`, which the orchestrator writes in task 6.1, becomes a stop.
- **(f) Replay (e) may commit foreign session details.** It writes the output of `paseo ls --all --json` into the committed `audit.md`, and that output can include sessions of other repositories. Decision 3's "sensitive detail removed" principle suggests limiting the record to this repository's leftovers.
- **(g) Wrong reference in the script.** The header comment of `collect-session-inputs.mjs` cites "design D6" for `--check`; it should be D3.
- **Permission supplied or preserved:** none needed.

---

## Limitations

- **Read-only review; nothing was run.** Not run:
  - the collection script (any mode);
  - `check-framework.mjs` and `check-server.mjs`;
  - `openspec validate`;
  - `session-handoff.mjs profile`;
  - any `git diff` or `git log`.

  So these planning figures are unverified:
  - 41 `ok` lines from `check-framework.mjs`;
  - 8 actions and 5 problems at base;
  - 31 mentions in total, 22 of them background (only the 9 adopted or drafted lines were counted by hand);
  - 28 sources, of which 21 changed and 7 changed since `2a15af7a`;
  - 26 archived changes;
  - 85, 57 and 39 ledger rows;
  - the claim that `citedOutsideList` is empty.
- **Drift not established.** No diff between `64424a6f`, `2a15af7a` and `137ebaa3` could be read, so Review Finding 3 is based on archived change records, not on actual diffs.
- **Not opened:**
  - the bodies of the harness-workspaces "Work sessions" and "Return to the planner" sections;
  - the Pi documentation directory and the B3 spike report;
  - A6a's design D1 sitting table;
  - `W/STATUS.md`;
  - the owner-configured-models roadmap.
- **Planning-time claims taken on the plan's word:**
  - the scratch-clone run of the script;
  - that `start --work` without `--workspace` or `--work-id` lands in this worktree and can be observed with `paseo wait`.
- **Host environment not checked:** whether the `claude-bridge` models are available, and whether a Bash time limit of 3400 s is permitted.
- **Out of scope for Stage 1:** whether the owner meant the narrower reading in Review Finding 2, and whether the kit tolerates the route in Review Finding 1, are judgments for Stage 2 or the owner.
~~~~

## Round 2

### Preflight

- **Entry:** Change Update return in this session (`0d8816dc`, `update:
  … plan review round 1 corrections (RF1-RF5)`). Predecessor `7f04ee25`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `0d8816dc`; worktree clean.
- **Readiness:** `ready`. `isPlanningComplete: true`; `openspec validate
  --strict` passes; the CLI tracks 16 tasks (6.2 added). `skip_specs:
  true` holds: the outcome is still workspace draft text, with no delta
  files. The evidence labels and the two required sections are unchanged
  in number and place.
- **Practice archive:** `passed`; no paths; spec combination `passed`.
- **Script:** `--dry-run` at `0d8816dc`: 34 rows; 31 mentions; 37 sources,
  30 changed and 12 changed since `2a15af7a`; no changed kit file outside
  the list; 26 archived changes. In a scratch clone, on made-up files,
  the changed checks failed where they should:
  - `mentions`: all 9 adopted or drafted lines failed when marked `kept`;
  - `neutral`: an item heading before the first section heading failed,
    and so did a harness name in a rule;
  - `drift`: a file taken out of the list was reported by the scan.
- **Count:** round 2 of the current count. **Coverage:** `bounded`: the
  corrections keep the result and its framing. **Rigor:** Focused.
  **Stage 1:** context-integrated, in this session.

### Stage 1 (context-integrated)

Each finding was checked against the corrected files:

- **RF1:** design D6 (the five steps, each resting on a kit rule), D8
  (the stop when the section is missing or has no result) and Risks;
  tasks 3.1 and 3.2; `f1-owner-answers.md` reads the new section.
- **RF2:** the script's `mentions` check and README vocabulary; design D3
  and D5 (held items for all 9 lines; `kept` excluded); Automated
  Evidence 3; the proposal's refined facts; `s1-drafting.md` steps 3
  and 4.
- **RF3:** the script's list (37 files), scan and `drift` check; design D3
  and D4 (the criterion, and why unchanged files carry no drift); D7
  part 3; the proposal's refined facts and Automated Evidence 2; task
  1.4; `s2-audit.md` part 3.
- **RF4:** design D5 "The plain-language pass" and the Documentation
  Plan; `s1-drafting.md` steps 5 to 7; F1 and F2 step lists; tasks 2.2,
  3.3, 5.1 and 6.2.
- **RF5:** (a) the script and design D3 and D5; (b) design D7 part 6 and
  `s2-audit.md` part 6; (c) and (f) design D7 part 4 and `s2-audit.md`
  part 4; (d) Human Acceptance 1; (e) design D2; (g) the script's header.

All are realized at execution fidelity. One newly exposed defect:

**RF6 — S2's re-read is recorded in a different place from the others
(minor; accepted; within meaning).** Task 6.2 reads each sitting's pass
from the "Rewrite coverage" table in `progress.md`, and stops when a
target changed after its last recorded pass. S2 changes two targets
(part 10 of `audit.md`, and the questions it appends to `for-owner.md`)
but records its re-read only in its handoff note. Task 6.2 would then
find no row for either. Correction:
- S2 adds two rows to the "Rewrite coverage" table, with S2 as the
  sitting: one for part 10 of `audit.md` and one for the questions it
  added to `for-owner.md`. Its permitted write to `progress.md` becomes
  one handoff note and those rows.
- **Affected:** design D5 ("The plain-language pass") and D7 (closing
  paragraph); task 4.2; `s2-audit.md` (its limits and its last step).
- **Coverage of the correction:** `bounded`; it stays in this session.

### Stage 2

RF6 routes to Change Update in this session. It keeps the confirmed
meaning, so no owner question is needed. Round 3 then reviews the result.

## Round 3

### Preflight

- **Entry:** Change Update return in this session (`78031551`, `update:
  … plan review round 2 correction (RF6: S2 rewrite rows)`). Predecessor
  `0abd71cc`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `78031551`; worktree clean.
- **Readiness:** `ready`. `isPlanningComplete: true`; `openspec validate
  --strict` passes; 16 tasks; `skip_specs: true` holds.
- **Practice archive:** `passed`; no paths; spec combination `passed`.
- **Model profiles:** `session-handoff.mjs profile` resolves, all from the
  change layer and all on `claude-bridge`:
  - `--entry osgk-change-execute` to `worker`, Opus 5.5 medium;
  - `--entry osgk-change-complete` to `completer`, Opus 5.5 medium;
  - `--kind change` to `change-reviewer`, Opus 5.5 high;
  - `--entry osgk-change-review` to `planner`, Fable 5.2 high.

  No `anthropic/` model is named in the change.
- **Count:** round 3 of the current count (the limit). **Coverage:**
  `bounded`. **Rigor:** Focused. **Stage 1:** context-integrated.

### Stage 1 (context-integrated)

RF6 is realized in design D5 ("The plain-language pass") and D7 (closing
paragraph), task 4.2, and `s2-audit.md` (its limits and its last step).
The correction touched nothing else. No new defect.

### Stage 2

No item needs disposition. **The plan is stable** at `78031551`.

### Acceptance preview

| Label (proposal, "Evidence and Acceptance Plan") | Preview |
|---|---|
| Automated Evidence 1: Every row has a home | `--check` › `rows` on the final text, for 34 rows and every `SD<n>` row; the audit's parts 1 and 2 |
| Automated Evidence 2: The drift is accounted for | `--check` › `drift`: 30 changed sources named, and no changed kit file outside the list; the audit's part 3 |
| Automated Evidence 3: Every mention has a disposition and every replaced passage a clause table | `--check` › `mentions`: 31 lines, the 9 adopted or drafted ones `replaced`; the audit's part 6, with ledger samples for three commands |
| Automated Evidence 4: The interface is harness-neutral and the adapter table is complete | `--check` › `neutral`; the audit's part 7, with each Pi locator opened |
| Automated Evidence 5: The design works on paper for real cases | The audit's part 4, replays (a) to (e) on the named cases |
| Automated Evidence 6: The confirmed meaning and the held items are covered | The audit's parts 5 and 8 |
| Automated Evidence 7: Scope held and the front end works | `--check` › `scope`; `check-framework.mjs` (41 `ok`); `check-server.mjs` (`0 problems`); the draft list gains no problem |
| Automated Evidence 8: Each sitting is recorded and the plan is valid | `C/evidence.md` per sitting; `openspec validate --strict` |
| Human Acceptance 1: The owner accepts the session design | After Change Review. The owner reads `for-owner.md`, part 10 of `audit.md` and the last fix note. Acceptance is not inferred. The early read (design D6) is input to the drafts, not acceptance |

### Execution authority

**Given with the protected meaning.** The owner's "approve" of 2026-11-16
answered a message that says: "Change Execute starts automatically once
Plan Review returns the plan stable, unless you say 'plan only'"
(`C/confirmed-meaning.md`, "What 'approve' starts"). The owner did not
say "plan only". The message also names the sittings, their models and
the paths execution may write.

- **Reviewed commit:** `78031551`.
- **Task files** at that commit: `C/sittings/s1-drafting.md`,
  `f1-owner-answers.md`, `s2-audit.md` and `f2-audit-fixes.md`. The
  planner wrote them from the confirmed meaning, and each launch declares
  them as agent-written (design D2).
- **Model pairs:** design D1.
- **Per-launch question:** none is asked. The launch setting is
  `ask-on-escalation`, and the confirmed plan names every launch.
- **No unmet dependency:** A6a is archived.
- **Next:** the planner starts Change Execute in a new session through
  the helper. The owner's early read returns to this planner as an
  Execute escalation (design D6).

## Execute escalation: owner's read (design D6)

### Preflight

- **Entry:** automatic. The helper returned Change Execute's packet to
  this planner session, with the note "Execute escalation: owner's read
  (design D6)", at `18543715`. The escalation is recorded in
  `C/evidence.md`, section 3.
- **Kind:** the planned stop of design D6, not a failure. Change Execute
  needs the owner's answers before the audit and may not ask for them.
  This section is outside the round count, and it uses no correction
  cycle, because the plan is not corrected.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `18543715`; worktree clean. Governance frame unchanged:
  GOVERNED, target `design-planner-session-and-launches`, entry
  `osgk-change-initiate`.
- **`main` has moved** to `46212c59` (the `host-test-lock` change and two
  `test-suite-standards` roadmap publications). It touched `scripts/`,
  `tests/`, `docs/`, the `repository-test-limits` specification and that
  change's archive. None is an input or a write path of this change.
- **Plan:** unchanged since `78031551`. `openspec validate --strict`
  passes. The CLI shows 7 of 16 tasks done (1.1 to 1.4, 2.1, 2.2 and
  3.1).
- **Delivery so far** (from `C/evidence.md`, sections 1 and 2):
  - Sitting 0 collected the inputs with the planned counts.
  - S1 ran once on `claude-bridge/claude-fable-5-2` at high, made its
    seven commits, wrote only permitted paths, and is archived.
  - The script's `--check` exits 0 in all five sections.
    `check-framework.mjs` gives 41 `ok`, `check-server.mjs` gives
    `0 problems`, and the draft list is the same as at base.
  - S1 placed 47 rows (the 34 collected and 13 drift rows) and wrote 22
    held items and six clause tables.
- **Practice archive:** `whitespace-failed`, with one finding:
  `W/conversion/sessions/for-owner.md:118: new blank line at EOF`. This
  is a defect in S1's delivered text, not in the plan. Change Execute
  recorded it (`C/evidence.md`, 2.2), and design D2's whitespace
  normalization removes it before the delivery checks. Task 3.2 appends
  the owner's answers at the end of that file, so its own commit check
  will meet the same line first. The practice archive must pass at task
  6.4. It is recorded here as not passed at this commit, and it is not
  waived.
- **One wrong sentence in S1's `progress.md`,** which S1 disclosed itself
  (step 7 says two check runs differed; they did not). It is left for the
  audit and Change Review, as `C/evidence.md` says.

### The question put to the owner

Parts 1 to 3 of `W/conversion/sessions/for-owner.md`, as written at
`3ae36663` and unchanged at `18543715`, presented in full on 2026-11-16:

1. "How it works for you": eight scenarios.
2. "What you no longer do by hand", and what the design still asks of
   the owner.
3. "Questions for the owner": Q1 to Q6, each drafted as recommended, and
   the two departures that need no answer unless one is wrong (D3, D4).

The planner added one note of its own, on Q5. The rule
`sessions.planner` would add ten short paragraphs to the text that every
session always carries. A shorter alternative keeps always-on only the
parts that apply outside any action, and shows the rest with the actions
that need them. Choosing it would be a text change for F1.

### Owner's answers

The owner answered on 2026-11-16, in this planner session. The message is
kept word for word. Two trailing spaces at line ends were removed, and
nothing else.

~~~~text
It quotes the question word for word, says which session asked, and gives its own recommendation after the quotation.=> we dont need to be so strict. teh planner is free to paraphrase and editorialize. it is accountable  and can use judgment in how to manage up on bhealf of its subagents. of course priority would be to preserve accurate effective communication.
The worker that asked does not resume: a new one takes over and reads the records.=> Is this always the best practice. The decision about contex freshness should be about what context does the executor to be most efective and token efficient. if the executor is reay to rpoceed pending a small question then starting fresh culd be hugely wasteful. but if the executor was going on a tangent and was off base, maybe fresh context makes sense.
An execution takes hours=> would be great to be able to see status update (task ledger update that the executor is supposed to be emitteing anyway).

FUTURE IDEA- I will want to develop a planner capability to assess the nuance and complexity of a task to assign the right model... eg tasks requirement highly nuananced judgment + but low detail/compelxity may be fable low. OR tasks requiring nuanced judgment + average detail /complexity may be opus medium.... tasks with nuanced ugment and extremy detail - opus high ,,, thats a future idea that i want to impleemnt but will come later.,

i actually liketo seee execution happen automatically after meaning approval as slong as plan review findings can be impleemnted within the scope of approved meaning. i want to revert that to reflect current kit behaviour.Yeah, so we need, regarding question one, I think we need to decouple the profiles from the model selection because, and context, because what if, like normally I would want the executor to be like a Sonnet medium, and maybe it will delegate to either delegate within context to itself, like as the execution worker, or it could delegate to a fresh context haiku worker. But if it's an exceptionally complex change, and I ask it to use Opus low for execution and Opus medium or high for planning, like that should be possible. So, and that kind of speaks to my idea of separating the model selection criteria from the profile. But I really don't want to overcomplicate things out of the gate. I think that can be a later addition. So tell me how to. So what maybe just tell me more about your recommendation. I don't know what A4B is, or Q7 and so on. You're just using codes. Agree Q2, agree with recommendation Q3. And by the way, Q2, like we should have some safeguards so that we don't have multiple overlapping sessions doing the same things, which I've seen happen. Q3, I agree, yes. Q4, agree with the recommendation. We should only close other sessions very cautiously with explicit approval. Q5, Q5, I agree that we should... Focus the always on on only what's essential and the rest should be only shown when needed. Q6, fine. D3, agree. D4, fine.
~~~~

### Sorting of the answers

Each answer is sorted as design D6 says: no change, text change, or
meaning change. The labels A1 to A12 are this record's.

| | The owner's point | Sorted as | Why |
|---|---|---|---|
| A1 | The planner need not quote a worker's question word for word. It may paraphrase and add its own view, and it is accountable for accurate communication | **Meaning change** | Outcome part 3 of the confirmed meaning is "questions quoted through the planner", and design D5 point 3 settles the quotation |
| A2 | Whether the worker that asked resumes, or a fresh one takes over, is a judgment about what makes the work most effective and cheapest in tokens | **Meaning change** | Design D5 point 3 settles that the worker "does not wait" and that the answer reaches "the next worker". The interface then also needs a way to send the answer to a session that is still open |
| A3 | During a long execution the owner wants to see a status update from the task ledger | Text change | Inside decision 5. The planner session can report progress from what the executor has committed, at the owner's message |
| A4 | Future idea: the planner assesses how much judgment and detail a task needs, and assigns the model | No change | The owner says it comes later. It is recorded here and is not part of this change. Nothing in the drafts blocks it |
| A5 | Execution should start by itself after the meaning approval, provided Plan Review's findings can be fixed inside the approved meaning. Revert to the current kit's behaviour | **Meaning change** | The adopted text of the new framework asks for a separate execution approval (`K/framework.md`: `change.propose` step 5, "execution is approved separately"; `review.planning` step 8, `execute-now-or-hold`). Reversing it needs held replacement text for passages that the confirmed outcome does not cover, and it goes beyond the roadmap's A6b item |
| A6 | Q1 (an `executor` profile): the owner asks for a plainer explanation, and wants profiles kept apart from model choice, as a later addition | **Open** | Not answered yet. The planner explains and asks again |
| A7 | Q2: agreed | No change | |
| A8 | With Q2: safeguards so that several sessions do not do the same work at once | Text change | Inside outcome part 4. The start operation and the launch rule gain a check for an open session with the same target, action and profile |
| A9 | Q3: agreed | No change | |
| A10 | Q4: agreed. Other sessions are closed only cautiously, with explicit approval | Text change | Inside decision 2, which removes without asking only a session's own finished workers. Taking over from another planner session asks for an explicit yes to close it, and so does replacing an older planner session |
| A11 | Q5: keep always-on only what is essential, and show the rest when needed | Text change | The shorter option of the planner's note |
| A12 | Q6, D3 and D4: agreed | No change | |

### Result

**Not yet stable for execution.** Three answers are meaning changes (A1,
A2 and A5), and Q1 is open (A6). Under design D6 step 4, the meaning
changes go through the protected-planning confirmation, Change Update
and Plan Review before Change Execute is launched again. The text
changes (A3, A8, A10 and A11) are F1's work once execution resumes.

### Proposed correction (pending the owner)

Presented to the owner on 2026-11-16 for confirmation, with a plain
explanation of Q1.

**C1. Questions come through the planner, in the planner's words (A1).**
- *Before:* the planner quotes the worker's question word for word,
  names the session that asked, and puts its recommendation after the
  quotation. The answer is never retold to the worker.
- *After:* the worker still writes its exact question into the records.
  The planner presents it in its own words. It may combine questions,
  add context and give its view, and it is accountable for giving the
  owner an accurate picture. The owner's answer is still recorded in the
  owner's words. The planner may brief the worker in its own words, and
  the recorded answer stays the authority.

**C2. Resume or fresh is a judgment (A2).**
- *Before:* the worker that asked never resumes. A new one takes over
  and reads the records.
- *After:* the session that started the worker decides, by what makes
  the work most effective for the fewest tokens. It resumes the same
  session with the answer when that session was on track and needed only
  the answer. It starts a fresh one when the session was off track, when
  its context is spent, or when the answer changes the task. It records
  the choice and the reason in one line. A worker still never asks the
  owner directly. The interface gains sending a message to a session
  that its caller started. Delivering a message into an idle session is
  unproven in Pi, as waking a planner session is. When it cannot be
  done, a fresh session reads the records.

**C3. Execution follows the meaning approval (A5).**
- *Before* (adopted text of the new framework): after the plan passes
  review, the owner is asked once more to approve execution or to hold.
- *After* (as in today's kit): the owner's approval of the meaning also
  approves execution inside the approved effects. Execution starts by
  itself once the plan passes review, when every review finding was
  fixed inside the approved meaning. The owner can say "plan only" at
  the approval to hold. A finding that needs a meaning change comes back
  to the owner, and that approval again covers execution.
- *How:* held replacement text for A4b, each with its clause table, for
  `change.propose` step 5, `review.planning` step 8 and its routes, the
  rule text at `K/framework.md` that says a passed plan stops before
  execution, the "spanning correction" sentence, step 8 as drafted in
  `W/drafts/review.md`, and the launch table of `sessions.launches`.
  This goes beyond the roadmap's A6b item and is recorded as a
  departure.

**What stays.** The other outcome parts, the eight decisions, the
boundaries, the write paths, the models and the effect envelope. No
sitting is added. F1 was conditional and now runs. The audit checks the
corrected design, and its replay (a) follows C1 and C2.

**Affected plan surfaces:** `C/proposal.md` (a section recording the
correction, "What Changes" and "Outcome and burden"); `C/design.md` D5
(points 3, 4 and 6, and a new point for C3), D6, D7 (part 4(a), part 5
and part 6) and D8; `C/sittings/f1-owner-answers.md` and
`C/sittings/s2-audit.md`. `C/confirmed-meaning.md` keeps the owner's
first confirmation word for word.

**Sequence after the owner's yes:** Change Update in this session
(coverage `bounded`: the result and its framing stay), Plan Review in
this session, then Change Execute resumes at task 3.2 without another
question.

### Owner's reply to the proposed correction

The owner replied on 2026-11-16, in this planner session. The message is
kept word for word. Two trailing spaces at line ends were removed, and
nothing else. It ends at "3." with no text, and it does not mention Q1.

~~~~text
1. I like the "after" version but also adding some additional thinoughts:  yes becuase the planner has context and perspective tha the woker may lack that is important to share with the owner in order to help them understand what is being asked, its implications, and practical meaning; it may also be in a posiiton to recommend or correct assumptions from the source agent. the core issue, facts should not be modified by the planner; but should be presented by the planner in the most complete, clearest, accurate and actionble way.

2- yes we need some rules around when to start a session fresh vs resume. for actions that have this dilemma a rule will be important. i imagaine a shared rule with a action-specific considerations. also, alternative mechanism to explore is "branching" an existing idle session.  that is possible in pi for sure.
also noting that "branching" allows me to change models partway through a session. for example, what if i decide in the future that for "idea objective, and propsoe meaning" i want fable, but for research and paln writing i want opus. that oculd enable that.

3.
~~~~

**Reading of the reply.**

- **C1:** accepted ("I like the 'after' version"), with additions.
- **C2:** accepted in direction ("yes we need some rules"), with a wider
  shape: one shared rule with considerations for each action, and
  branching an idle session as a further mechanism.
- **C3:** no answer. The message stops at "3.".
- **Q1:** no answer.

**Facts checked for C2** (read-only):

- Pi's documentation gives `--fork <path|id>`: it "forks a session …
  into a new session in the current directory", and the original stays
  unchanged (`cli.md`, "Sessions"; `sessions.md`, "Choose how to
  branch", which also gives `/fork`, `/clone` and `/tree`). `--model` is
  set at start. A fork on another model therefore uses documented
  options. It has not been run here.
- The schema already has the value: `Context: fork`, "a new session
  carrying the invoking one's context" (`K/schema/action-schema.md`
  §6a).
- The roadmap's A6b item, design D5 point 5 and S1's mapping ("Inputs
  read and not taken") say a fork is added only if a real case shows
  that the conversation was the needed input. The owner's reply
  reverses that line.

### Proposed correction, as refined (pending the owner)

**C1, refined.** The planner presents a worker's question in its own
words. It adds the context and perspective that the worker may lack:
what is being asked, what it implies and what it means in practice. It
may recommend, and it may correct an assumption of the worker's, saying
that it does. It never changes the core issue or the facts. It presents
them in the most complete, clear, accurate and actionable way. The
worker's exact question and the owner's exact answer stay in the
records.

**C2, refined.**
- **One shared rule** settles how work continues after a stop, with
  three options:
  1. *resume:* the same session continues, with the answer;
  2. *branch:* a new session starts from a copy of the idle session's
     conversation. The original is untouched, and the new session may
     run on another model;
  3. *fresh:* a new session starts from the records alone.
- **Shared considerations:** whether the session was on track; how much
  of its context is left; whether the conversation itself is needed, or
  the records are enough; the cost in tokens; and whether the task or
  the model changes. The choice and its reason are recorded in one
  line.
- **Considerations for each action.** Each action that faces the choice
  adds its own short considerations to the shared rule. They are held
  text for A4b where the action is adopted or already drafted.
- **Changing the model partway.** Branching makes it possible to carry
  a conversation on with another model, for example the objective and
  the meaning on one model and the research and the plan on another.
  This change designs the mechanism. Which model does which step stays
  with the default pattern and the agreed orchestration, and is not
  decided here.
- **The interface** gains two things: sending a message to a session
  that its caller started, and starting a session as a branch of
  another.
- **Limits.** Branching and resuming are documented for Pi and not
  proven here. When neither can be done, a fresh session reads the
  records. A worker still never asks the owner directly.
- **Departure.** This reverses "a fork only if a real case shows the
  need" of the roadmap's A6b item, and is recorded as a departure.

**C3 and Q1:** as proposed above, and still awaiting the owner.

**Effect on the sittings.** No sitting is added. F1 carries more than
first planned: a new rule, two interface additions with their adapter
entries, and held text for the actions concerned. The audit checks all
of it.

### Owner's confirmation

The owner replied on 2026-11-16, in this planner session, to the refined
correction and its closing line ("Reply 'approve' to accept 1 and 2 as
written here, and 3 and Q1 as recommended"). The message is kept word
for word. One trailing space at a line end was removed, and nothing
else.

~~~~text
1 also the planner may dispose of the question itself without consultation with the owner. thats a KEY pathway as well.
2 - this is not just after a stop. this is any time there is a routing between actions where there is a decision related to session context reset.  i imagine resuming is better in general, unless there is a technical cosntraint or issue . generally we dont need to fork one session in to mulitples.
3. yes
approve.
~~~~

**What it confirms.**

- **C1,** as refined, with one addition: the planner may settle a
  worker's question itself, without the owner.
- **C2,** as refined, with three changes: the rule covers every route
  between actions where the session context could be reset, not only
  the moment after a stop; resuming is the default, and a reset needs a
  technical constraint or an issue; and a branch is not for turning one
  session into several.
- **C3:** "yes".
- **Q1:** yes, by "approve" to the closing line.
- **Execution:** the confirmation of a protected-meaning correction also
  confirms execution of the corrected plan once Plan Review returns it
  stable. The owner did not withhold it.

**Two readings by the planner,** which the owner's words do not spell
out. Each is drafted as read, is shown again on the owner's sheet, and
is open to the owner at Human Acceptance:

1. *When the planner may answer itself.* It may when the answer lies
   inside what the owner has already approved and inside the planner's
   own authority. A question that needs the owner's authority still goes
   to the owner: an approval, a change of meaning, an effect outside the
   approved envelope, or a choice that is the owner's to make. This is
   how today's kit lets Plan Review settle an Execute escalation.
2. *What counts as a technical constraint or an issue.* The target
   action needs another profile or other permissions; the action must be
   independent of the earlier conversation, as an isolated review is;
   another model is named; the session is closed, or cannot be reached;
   its context is spent; it was off track; or several units run at once.
   The owner's earlier decisions that fix a context stay, with these as
   their reasons: execution runs in its own session (owner, 2026-11-09),
   and an isolated review is fresh.

### Confirmed correction

The full text is design D5, "Owner corrections at the early read". In
short:

- **C1.** A worker never asks the owner. It writes its exact question
  into the records. The planner settles the question itself when it may
  (reading 1), and records that it did. Otherwise it brings the question
  to the owner in its own words, with the context, implications and
  practical meaning, its recommendation, and any correction of the
  worker's assumptions. It never changes the core issue or the facts.
  The owner's exact answer is recorded.
- **C2.** One shared rule settles the session context at every route
  between actions where it could be reset. Resume is the default. A
  reset needs a technical constraint or an issue (reading 2). A reset is
  fresh from the records, or a branch when the conversation is needed
  and the same session cannot continue, for example on another model. A
  branch carries the work on and does not multiply a session. Each
  action that faces the choice adds its own considerations. The
  interface gains a message to a session its caller started, and a start
  as a branch.
- **C3.** The owner's approval of the meaning also approves execution,
  which starts by itself once the plan passes review, when every finding
  was fixed inside the approved meaning. "Plan only" holds it.
- **Q1.** The executor has its own profile. A profile never fixes a
  model.
- **Text changes:** A3, A8, A10 and A11 of the sorting table.

**Minimum sufficiency, reapplied.**

- *Baseline:* the plan as reviewed at `78031551`, with F1 applying text
  changes only.
- *Added:* one rule (the context choice), two additions to the
  interface with their adapter entries, held text for the actions that
  face the choice, and held text for six passages so that execution
  follows the meaning approval. Each is the owner's direction of
  2026-11-16.
- *Why here:* F1 runs now in any case, and the audit that follows checks
  the additions with the rest. A separate change for C3 would cost a
  second lifecycle, and would leave the launch rules of this draft
  disagreeing with the planning actions.
- *Routed elsewhere:* the owner's future idea of assigning models by
  judgment and detail (A4), and which model runs which planning step.
  Neither is designed here.
- *Unchanged:* the sittings, their models, the write paths and the
  effect envelope.

**Roadmap impact.** Two departures from the words of the roadmap's A6b
item: a branch is designed now, not "only if a real case shows the
need"; and the held text of C3 lies outside the item. Both are the
owner's direction. They are recorded in the proposal and in the
mapping's "Departures", and the roadmap is reconciled at Change
Complete, in its own lane. No roadmap file is edited here.

### Correction packet (to Change Update, this session, bounded)

- **Target and authority:** change `design-planner-session-and-launches`;
  the owner's answers, reply and "approve" above.
- **Protected-meaning effect:** outcome part 3 is restated (C1); a
  context rule and its two interface additions are added, and the "fork
  only if" line is reversed (C2); held text for the execution approval
  is added to the outcome (C3); the executor profile is accepted (Q1).
  The eight decisions, the boundaries, the write paths, the models and
  the effect envelope are unchanged.
- **Affected paths:** `C/proposal.md`, `C/design.md`, `C/tasks.md`,
  `C/sittings/f1-owner-answers.md` and `C/sittings/s2-audit.md`.
  `C/confirmed-meaning.md` keeps the first confirmation word for word.
- **Validation:** `openspec validate --strict`; the script's `--check`
  (it must still exit 0 on S1's text); whitespace against the merge
  base; `skip_specs` reassessed.
- **Coverage:** `bounded`. The result (one session design in the
  conversion workspace) and its framing stay.
- **Return:** Plan Review in this session, then Change Execute resumes
  at task 3.2.

### Plan Review of the correction (bounded, context-integrated)

**Preflight**

- **Entry:** Change Update return in this session (`41a9751c`, `update:
  … owner corrections at the early read (C1-C3, Q1; A3, A8, A10, A11)`).
  Predecessor `387f7b2d`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `41a9751c`; worktree clean.
- **Readiness:** `ready`. `isPlanningComplete: true`; `openspec validate
  --strict` passes; 16 tasks, 7 done. `skip_specs: true` holds: the
  outcome is still workspace draft text and held text, with no delta
  files and no accepted requirement changed. The evidence labels are
  unchanged in number and order.
- **Script:** `--check` at `41a9751c` exits 0 in all five sections, on
  S1's text.
- **Practice archive:** `whitespace-failed`, with the same one finding as
  in this section's first Preflight (the blank line that ends S1's
  `for-owner.md`). It is a defect of delivered text, not of the plan.
  Task 3.2 appends to that file, and the practice archive must pass at
  task 6.4. It is not waived.
- **Count:** this section is an Execute escalation and is outside the
  round count. The correction is the owner's, so it uses none of the
  blocker's correction cycles.
- **Coverage:** `bounded`. The correction adds to the design and
  restates one part of it. The result and its framing stay. **Rigor:**
  Focused. **Stage 1:** context-integrated.

**Stage 1 (context-integrated).** Each confirmed item was checked
against the corrected files:

- **C1:** design D5, "Owner corrections", C1 items 1 to 6, with the
  owner's words on settling a question without the owner and on never
  changing the core issue or the facts; the proposal's correction
  section, "What Changes" and "Outcome and burden"; F1 step 1; the
  audit's replay (a), which adds A6a's escalation E1 as the real case of
  a question the planner settled itself.
- **C2:** design D5, C2 items 1 to 11: every route where the context
  could be reset, resume as the default, the reset list, fresh or
  branch, the one-line record, the considerations of each action, the
  two earlier decisions that stay, the reworded second route kind, the
  two interface additions and the fallback. F1 steps 1 and 2; the
  audit's replays (a), (b), (c) and (g), and its part 8.
- **C3:** design D5, C3 items 1 to 5, with the six passages named; F1
  steps 1 and 2; the audit's replay (f) and its part 6, which searches
  for a passage that still depends on a separate approval.
- **Q1:** design D5; F1 steps 1 and 2.
- **A3, A8, A10 and A11:** design D5, "Text changes"; F1 step 1; the
  audit's part 9, which judges the always-on part.
- **The plan around them:** design D6 records what happened at the
  read; D7 part 5 reads the confirmed meaning as corrected; D8's stops
  and the Risks are brought into line; tasks 3.2 and 3.3 name the
  owner's three messages, F1's three commits and its checks; Automated
  Evidence 5 lists replays (a) to (g), and Automated Evidence 6 covers
  the corrections.
- **Unchanged, as confirmed:** the eight decisions, the boundaries, the
  write paths, the sittings and their models, and the effect envelope.
  `C/confirmed-meaning.md`, `C/model-roles.yaml`, the script and the
  task files of S1 and F2 are not edited.

No defect was found.

**Stage 2.** No item needs disposition. **The corrected plan is stable**
at `41a9751c`.

**Acceptance preview** (the labels that changed; the others are as in
round 3):

| Label | Preview |
|---|---|
| Automated Evidence 5: The design works on paper for real cases | The audit's part 4, replays (a) to (g) |
| Automated Evidence 6: The confirmed meaning and the held items are covered | The audit's parts 5 and 8, read with the owner's corrections, with each item of C1 to C3, Q1 and the four text changes |
| Human Acceptance 1: The owner accepts the session design | After Change Review. The owner's sheet then also shows "What changed after your read" and the planner's two readings |

**Execution authority.** Given. The owner's "approve" of 2026-11-16
confirmed the correction, and that confirmation also covers execution of
the corrected plan once Plan Review returns it stable. The owner did not
withhold it.

- **Reviewed commit:** `41a9751c`.
- **Task files** at that commit: `C/sittings/f1-owner-answers.md` and
  `s2-audit.md` as corrected; `s1-drafting.md` and `f2-audit-fixes.md`
  unchanged since `78031551`. S1 has run.
- **Model pairs:** design D1, unchanged.

### Result

**Prerequisite supplied; plan corrected and stable at `41a9751c`.** The
owner's read is done. Its three messages are in "Owner's answers",
"Owner's reply to the proposed correction" and "Owner's confirmation"
above, word for word. Every answer is sorted, and no meaning change is
left open: C1, C2 and C3 are confirmed and written into the plan, and
Q1 is answered. Change Execute resumes at task 3.2 in a fresh session.

## Execute escalation: SA-4 not fixed (design D8)

Outside the round count. Per-blocker count: **SA-4, cycle 1** (a new
blocker; the earlier escalation in `C/evidence.md` was the planned
owner's read).

### Preflight

- **Entry:** automatic. The helper returned Change Execute's packet to
  this planner session, with the note "Execute escalation: SA-4 not
  fixed (design D8)", at `c99b2570`. The escalation is recorded in
  `C/evidence.md`, section 5.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `c99b2570`; worktree clean. Governance frame unchanged.
  `main` is at `818866f4`, ahead of the base through other work that
  touches none of this change's paths.
- **Plan:** unchanged since `41a9751c`. `openspec validate --strict`
  passes. 12 of 16 tasks are done; 6.1 to 6.4 remain.
- **Delivery so far** (from `C/evidence.md`, sections 3 to 5):
  - The owner's three messages were copied into the sheet (`29a62a25`).
  - F1 ran once on Fable 5.2 high and made its three commits.
  - S2, a fresh session on Opus 5.5 high, wrote the audit in one commit.
    Its part 10 lists 12 items: 4 material (SA-1 to SA-4) and 8 minor.
  - F2 ran once on Fable 5.2 high. It fixed 11 items and found the audit
    wrong on none. It did not fix SA-4, and put it to the owner as
    question N2.
  - On F2's text: the script's `--check` exits 0 in all five sections;
    `check-framework.mjs` gives 41 `ok`; `check-server.mjs` gives
    `0 problems`; the draft list is the same as at base.
- **Practice archive:** `passed`, with no paths. The earlier whitespace
  finding is gone.

### Assessment

**The item.** SA-4 (material, a gap that replays (c) and (e) exposed).
The draft keeps one planner session for a change: the session in which
the owner discussed the idea carries on, in the project's main checkout.
The change's worktree is made when execution starts, and from then on
the change's records may be written only inside it. The planner's later
actions (reviewing the delivery, settling findings, completing the
change) write those records. The draft does not say how the planner
session works in the worktree, nor what becomes of a session in a
worktree that the integration removes.

**Why it is the owner's.** Design D8 sends a material item that F2 did
not fix to the owner, and no further sitting runs without the owner's
decision. The plan has no sitting left to apply an answer: its four
work sessions have run. A fifth changes the effect envelope, which is
protected meaning. So the planner does not settle this one itself.

**The two answers,** as S2 and F2 set them out, checked against the
drafts and the adopted text:

1. *The planner session stays in the main checkout* and runs each
   command for the change inside the change's worktree. Nothing moves,
   and no second session starts. The placement check then looks at where
   a write lands, not at where the session sits. The integration and the
   final cleanup run from the main checkout, so removing the worktree
   stops no session's work. It changes four texts:
   `sessions.planner-session` › "Where planner actions run";
   `sessions.launches` › "Where a session runs"; `sessions.cleanup`; and
   held item H-S7.
2. *A branch of the planner session starts in the worktree* when
   execution starts, and takes over. The old session must then be
   closed, which under the owner's rule (A10) needs a yes that names it,
   at every change, unless this case is excepted. The new session's
   worktree is removed at the integration, so the closing steps must run
   from somewhere else. It changes the same rules and the launch table.

**The planner's view.** Answer 1 follows what the owner already decided:
one planner session per target, resume unless a technical constraint
forces a reset, and no planner session closed without an explicit yes.
The worktree is not such a constraint when commands can run inside it.
Its risk is a write that lands in the main checkout by mistake. The
guard is the placement check on every write to the change, and A4b's
live test before cutover covers it. If that test fails, it comes back as
a correction.

**N1 is also open** on the owner's sheet (what covers the plan's choice
of model for each task, now that execution follows the meaning
approval). The draft follows the recommendation. It is put to the owner
with N2, so that one sitting can close both.

### Proposed correction (pending the owner)

- **N2:** answer 1, as recommended.
- **N1:** as recommended: the approval of the meaning covers the plan's
  model marks, Plan Review checks them, and the preview at the start of
  execution shows them. A stronger model than the one named still needs
  the owner's approval.
- **One more fix sitting, F3,** on `claude-bridge/claude-fable-5-2` at
  high, to apply the two answers to the texts named above and bring the
  owner's sheet up to date. It writes only the paths F2 may write.
  - *Effect envelope:* "up to four work sessions" becomes "up to five".
    Nothing else in the envelope changes.
  - *After it:* the audit does not run again. The orchestrator repeats
    the mechanical checks, and Change Review checks the final text.
  - *If F3 reports the item not fixed, or a check fails:* it comes back
    to the owner, and no further sitting runs.
- **Coverage of the correction:** `bounded`.
- **Sequence after the owner's yes:** Change Update in this session
  (design D1, D8 and the Effect envelope; tasks; one new task file),
  Plan Review in this session, then Change Execute resumes with F3.

### Owner's answer (2026-11-16)

Word for word:

~~~~text
ok 1 - as long we can visually see wich changes/ideas a given session relates to. and its not just a huge list of items in main checkout. this is a big change from teh paseo system though.
approve second question.
~~~~

### What it settles

- **N2 (audit item SA-4):** answer 1, with a condition. The change's
  planner session stays in the project's main checkout and runs each
  command for the change inside the change's worktree. The condition, in
  the owner's words: "as long we can visually see wich changes/ideas a
  given session relates to. and its not just a huge list of items in
  main checkout."
- **The owner's remark** "this is a big change from teh paseo system
  though" is recorded. Today each change's sessions are grouped under
  the change's worktree. In the design, planner sessions sit in the
  main checkout and are told apart by name.
- **N1:** approved as recommended ("approve second question").
- **The fifth work session (F3):** the reply does not mention it. It is
  an effect outside the approved envelope ("up to four work sessions"),
  so the planner does not read a yes into the two answers. It is asked
  once more, alone. Nothing is launched before the owner's yes.

### The planner's reading of the condition

The owner's condition is short. This is how the planner reads it, to be
drafted as read, shown on the owner's sheet as a reading, and open to
the owner at Human Acceptance:

1. **The name says what a session is for.** Every session's name in the
   harness's own list starts with its target (the idea or the change),
   then the action and the profile. S1 drafted this (command `session`,
   `label`). The fix sitting checks that it holds from an idea's first
   step, that the name follows when an idea becomes a change, and that
   two planner sessions in the main checkout are told apart by the name
   alone.
2. **The main checkout's list stays short.** Only planner sessions sit
   there, one for each open idea or change. A change's other sessions
   run in the change's worktree, as drafted. When a target is finished,
   its planner session leaves the open list: the completion's question
   on leftovers names it and proposes to close it, and on the owner's
   yes it is marked closed. No planner session is closed without that
   yes (the owner's earlier answer, A10).
3. **One view by target.** `osgk session find` with no target lists the
   open sessions grouped by target. It reads labels and commits and
   keeps no list of its own. For each adapter, the draft says what the
   harness's own list can show (search, sorting, named sessions only)
   and what is documented but not proven.
4. **Said plainly where it falls short.** If a harness's own list cannot
   meet the condition, the sheet says so and names what is missing. It
   is not claimed as met.

### Confirmed correction

- **N2:** answer 1 with the condition, read as above.
- **N1:** the approval of the meaning covers the plan's choice of model
  for each task. Plan Review checks the marks, and the preview at the
  start of execution shows them. A stronger model than the one the
  meaning names still needs the owner's approval. The draft already
  follows this; the sitting moves N1 to the answered questions.
- **Pending the owner's yes:** one more fix sitting, F3, on
  `claude-bridge/claude-fable-5-2` at high, and the envelope's "up to
  four work sessions" becoming "up to five".

**Minimum sufficiency.** The answers change four passages and the
owner's sheet. The plan's four sittings have run, and the orchestrator
writes no draft wording, so one sitting is the least that applies them.
The alternative, leaving N2 open on the sheet for Human Acceptance,
would carry a material audit item into Change Review unfixed, against
design D8. **Roadmap impact:** none beyond the two departures already
recorded.

### Correction packet (to Change Update, this session, bounded)

- `C/design.md`: D1 (one row for F3); D5 (a subsection for the answers
  after the audit, with the reading of the condition); D8 (F3 and its
  stops); the Effect envelope (four becomes five, marked as pending the
  owner's yes); the Documentation Plan's sitting names.
- `C/proposal.md`: the correction section and "Impact".
- `C/tasks.md`: one new task, 5.2, for F3.
- `C/sittings/f3-owner-decisions.md`: new, on F2's frame and paths.
- Unchanged: the eight decisions, the boundaries, the write paths, the
  evidence labels, the audit, and every other sitting file.
- **Return:** Plan Review in this session. Execution authority for F3 is
  given only by the owner's yes to the fifth work session.

### Plan Review of the correction (bounded, context-integrated)

**Preflight**

- **Entry:** Change Update return in this session (`7ed7ad84`, `update:
  … owner's answers after the audit (N2 with its condition, N1); fix
  sitting F3`). Predecessor `d6fdda8b`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `7ed7ad84`; worktree clean.
- **Readiness:** `ready`. `openspec validate --strict` passes; 17 tasks,
  12 done (task 5.2 is new). `skip_specs: true` holds. The evidence
  labels are unchanged in number and order.
- **Script:** `--check` exits 0 in all five sections, on F2's text.
- **Practice archive:** `passed`, with no paths.
- **Count:** SA-4, cycle 1. **Coverage:** `bounded`. **Rigor:** Focused.
  **Stage 1:** context-integrated.

**Stage 1 (context-integrated).** Each point was checked against the
corrected files:

- **N2:** design D5, "Owner's answers after the audit", items 1 to 6;
  the proposal's "Answers after the audit"; F3 step 1, which also checks
  the audit's replays (c) and (e) against the new text. Item 5 was
  checked against the drafted cleanup (`W/drafts/sessions.md`,
  `sessions.cleanup`) and agrees with it.
- **The owner's condition:** design D5 quotes it and gives the four
  points as the planner's reading; F3 step 2 drafts them, and step 5
  shows them on the owner's sheet as a reading. Point 2 keeps the
  owner's earlier answer that a planner session is closed only on a yes
  that names it.
- **N1:** design D5; F3 steps 3 and 5.
- **F3:** design D1 (one row), D8 (its limits and its stop), the Effect
  envelope (five work sessions, the fifth only on the owner's yes),
  task 5.2 (launch only when that yes is recorded here, and what is
  expected from F3), and the task file `C/sittings/f3-owner-decisions.md`
  (F2's frame and write paths; one commit).
- **The closing tasks** 6.1 to 6.4 need no change: they already cover
  each sitting that ran and the final text.
- **Unchanged:** the eight decisions, the boundaries, the write paths,
  the audit, and the other sitting files.

No defect was found.

**Stage 2.** No item needs disposition. **The corrected plan is stable**
at `7ed7ad84`.

**Acceptance preview.** The labels are as in the last preview. Human
Acceptance 1 will also show the answers after the audit, and the
planner's reading of the owner's condition as a reading.

**Execution authority.** **Withheld for F3.** The owner answered N2 and
N1. The owner has not yet said yes to the fifth work session, which
lies outside the approved effects. Change Execute is not relaunched
until that yes is recorded in this section.

- **Reviewed commit:** `7ed7ad84`.
- **Task file** at that commit: `C/sittings/f3-owner-decisions.md`.
- **Model pair:** `claude-bridge/claude-fable-5-2`, high (design D1).

### Owner's further direction (2026-11-16)

Two messages, in reply to the planner's reading of the condition. Word
for word:

~~~~text
ideally i just see a list of the ideas/changes underway, with its current satus, and the agent's attus/latest state, and then i can click into any one that i want to interact with.. i also want to be able to see the underlying sessions/agents as well if i want.
~~~~

~~~~text
to be clear: this would be a paseo plugin or something to provide this control panel.
~~~~

### What they settle

- **The owner's ideal is a control panel:** one list of the ideas and
  changes underway, each with its current status and its agent's latest
  state; a click opens the one the owner wants to work in; and the
  sessions underneath can be seen on request.
- **The panel is a separate thing,** "a paseo plugin or something". It
  is not asked of this change. The roadmap already places the project
  control panel after cutover, in the owner-configured models roadmap,
  and this change's confirmed meaning says "There is no multi-session
  panel until the after-cutover item." Both stay as they are.
- **What this change owes the panel** is the planner's reading, below:
  the read that such a panel is built from, and the same list as text
  until the panel exists.
- **The fifth work session (F3):** neither message mentions it. It is
  still not approved, and nothing is launched.

### The planner's reading, revised

Points 1, 2 and 4 of the reading above stand. Point 3 is replaced, and
point 5 is new:

3. **One overview, by idea and change.** `osgk session find` with no
   target returns one entry for each idea or change underway: its name
   and kind; its current status, which is the step it has reached, read
   from its records; and its planner session's name, state and last
   reply, with the reference that opens it. With a target, it returns
   the sessions underneath, as S1 drafted. It reads labels, commits and
   records, and keeps no list of its own. Until a panel exists, this is
   the owner's list, as text, and a session is opened from the harness's
   own list by its name.
5. **The panel is recorded for its own item, and not designed here.**
   The mapping's "Held for others" records the owner's two messages word
   for word for the after-cutover panel item, with two notes. First, a
   panel needs nothing beyond the overview read of point 3 and the
   interface's `read` and `find`. Second, the owner names a Paseo plugin
   as one way to provide it, while the confirmed meaning has the kit use
   no Paseo after cutover; the panel's own item decides whether a viewer
   outside the kit may be a Paseo plugin. The rules and the command text
   of this change still name no harness.

**Minimum sufficiency.** The overview adds no store and no new
operation: it is `find` without a target, composed from what `find` and
`read` already return and from the change's records. The panel itself
is left to its item. **Roadmap impact:** none; the panel stays where
the roadmap puts it.

### Correction packet (to Change Update, this session, bounded)

- `C/design.md`, D5, "The owner's condition on N2": point 3 replaced,
  point 5 added, the owner's two messages cited.
- `C/proposal.md`, "Answers after the audit": one sentence.
- `C/sittings/f3-owner-decisions.md`: steps 2, 5 and 9.
- `C/tasks.md`, task 5.2: the count of points.
- Unchanged: everything else, including the Effect envelope as written
  at `7ed7ad84` (five work sessions, the fifth only on the owner's yes).
- **Return:** Plan Review in this session.

### Owner's third message on the panel (2026-11-16)

It arrived while the section above was being recorded. Word for word:

~~~~text
and this would be organized by REPO - > TARGET -> Planner session + drillthrough to other sessions.
~~~~

**What it adds.** The panel has three levels: the repository, then the
idea or change, then that target's planner session, with the other
sessions reached from it. It does not mention the fifth work session.

**Its place in the reading.** Point 3's overview already gives the two
lower levels: one entry per idea or change with its planner session,
and the sessions underneath on request. The repository level is the
panel's: the kit's commands run in one repository, and a panel puts
several side by side. So two things are added:

- to point 3: each entry of the overview names its repository, so that
  a panel can group by it without reading anything else;
- to point 5: the held note for the panel's item records this message
  too, with the three levels.

The correction packet above stands, with these two additions.

### Plan Review of the second correction (bounded, context-integrated)

**Preflight**

- **Entry:** Change Update return in this session (`3fb7ff71`, `update:
  … the overview by idea and change; the control panel held for its own
  item`). Predecessor `6fe4f5b3`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `3fb7ff71`; worktree clean.
- **Readiness:** `ready`. `openspec validate --strict` passes; 17 tasks,
  12 done. `skip_specs: true` holds. The evidence labels are unchanged.
- **Script:** `--check` exits 0 in all five sections, on F2's text.
- **Practice archive:** `passed`, with no paths.
- **Count:** SA-4, cycle 1 (the same correction, widened by the owner
  before any sitting ran on it). **Coverage:** `bounded`. **Rigor:**
  Focused. **Stage 1:** context-integrated.

**Stage 1 (context-integrated).**

- **The overview (point 3):** design D5, "The owner's condition on N2",
  point 3, with each field of an entry and its source; F3 step 2, which
  drafts it in the command `session` and both adapter tables, with no
  new operation and no stored list. It agrees with the drafted rule
  "No list of sessions" (`W/drafts/sessions.md`, command `session`).
- **The panel (point 5):** design D5, point 5. The roadmap's placement
  of the control panel and the confirmed meaning's line on it both
  stay. F3 step 2 writes the held note with the owner's three messages
  and the three notes, and designs no panel. Paseo is named only in
  that note and on the owner's sheet, so the script's `neutral` and
  `mentions` sections are not affected.
- **The owner's sheet:** F3 step 5 says what the owner has until a panel
  exists, and that the panel is not part of this change.
- **Counts:** "five points" in design D5, task 5.2 and F3 steps 2 and 9.
- **Unchanged since `7ed7ad84`:** N2 items 1 to 6, N1, points 1, 2 and
  4, design D1 and D8, the Effect envelope and every other file.

No defect was found.

**Stage 2.** No item needs disposition. **The corrected plan is stable**
at `3fb7ff71`. It replaces `7ed7ad84` as the reviewed commit.

**Execution authority.** **Still withheld for F3.** None of the owner's
messages in this section says yes to the fifth work session. Change
Execute is not relaunched until that yes is recorded here.

- **Reviewed commit:** `3fb7ff71`.
- **Task file** at that commit: `C/sittings/f3-owner-decisions.md`.
- **Model pair:** `claude-bridge/claude-fable-5-2`, high (design D1).

### Owner's fourth message: Paseo is how the owner works (2026-11-16)

Word for word:

~~~~text
but i can't use this tool without some kind of control panel. i dont use CLI tools directly. i use paseo so i would need at least to see the sessions in paseo workspaces.
~~~~

### What it means

It does not say yes to the fifth work session. It says something larger:
the owner does not use command-line tools directly, works through Paseo,
and needs at least to see the sessions in Paseo workspaces. A text
overview and "open it from the harness's own list" do not meet that.

**It conflicts with the direction this change was planned on.** The
planner does not settle this by itself.

- The roadmap's source direction (owner, 2026-11-16,
  `roadmaps/action-framework-conversion/roadmap.md`): "we can keep using
  the Passio Harness, but once we cut over it to the new version I don't
  wanna use it anymore. I wanna have a Harness Neutral session
  interface." The roadmap's principle follows it: "After cutover the kit
  does not use Paseo."
- This change's confirmed meaning (`C/confirmed-meaning.md`): "After
  cutover you open sessions from the harness's own list, by label. There
  is no multi-session panel until the after-cutover item."

### Facts checked (Paseo 0.11.2, from its own help text; nothing was run against a session)

- Paseo shows three levels: a project (the repository), its workspaces,
  and the agents in each workspace. `paseo workspace ls` lists 16
  workspaces here, each with its project.
- `paseo run` starts a session in a workspace with a title and labels.
  Today's kit starts every session this way.
- `paseo import <id> --provider <provider>` imports an existing provider
  session as a Paseo agent. It is documented, and not proven here.
- `paseo workspace create --isolation local --path <path> --title
  <title>` makes a workspace on an existing folder.
- `paseo plugin` manages plugins, so a panel as a Paseo plugin has a
  place to live. No plugin is installed here.
- The script's `neutral` check reads the rules and the command text
  only. A third adapter table that names Paseo does not fail it.

### Proposed correction (pending the owner)

**One change of meaning: Paseo stays as the owner's display after
cutover, as an adapter of the session interface.**

- *Before:* after cutover the kit does not use Paseo. Sessions are
  started by the harness itself (Pi first), and the owner opens them
  from that harness's own list.
- *After:* the rules and the command text still name no harness, and
  everything still goes through the one session interface. Paseo
  becomes a third adapter beside Pi and Claude Code, and it is the one
  the owner's installation uses. Every session the kit starts is then a
  Paseo agent in a Paseo workspace, as today. The kit's records never
  depend on Paseo: what a session did is still found from the commits
  and the change's records.
- *What stays from the owner's direction:* the harness-neutral
  interface; no rule that names Paseo; and a kit that also runs without
  Paseo, through the Pi adapter.
- *What is reversed:* "After cutover the kit does not use Paseo." It is
  a departure from the roadmap, recorded like the two earlier ones and
  reconciled in the roadmap's own lane. The runtime roadmap's check
  that no launch uses Paseo is affected. Nothing has been built on it.

**The owner's answer on N2 is kept** (the planner session stays in the
main checkout). The planner does not reopen it. In Paseo it looks like
this:

- the repository's main workspace holds one planner session for each
  open idea or change, and each one's title starts with its target;
- each change's own workspace (its worktree) holds the change's other
  sessions: the executor, the reviewers and the workers;
- a finished change's planner session is archived on the owner's yes,
  and its workspace goes with the worktree.

This gives the three levels only in part: a change's planner session
sits in the main workspace, not beside the change's other sessions.
The alternative that gives all three levels in Paseo as it is today is
answer 2 (the planner's conversation moves into the change's workspace
when the worktree is made). It is named for the owner, and not
recommended against the owner's own answer.

**What the fix sitting (F3) then does, besides what the plan already
gives it:**

- adds the Paseo adapter table, from the commands today's kit already
  runs (`.openspec-kit/lib/session-handoff/paseo.mjs`), marking each
  line as proven by today's kit, documented, or a gap;
- places again every row whose home is `retired` or `replaced` only
  because Paseo was to go;
- says in the rule on where a session runs which Paseo workspace each
  kind of session appears in;
- records the panel for its own item, now with Paseo plugins as a
  place it can live.

The nine replaced lines of adopted text stay replaced: the rules name no
harness either way.

**Still needed as well:** the owner's yes to the fifth work session.
The audit does not run again; the mechanical checks and Change Review
check the new text.

**Coverage of the correction:** `bounded`. **Sequence after the owner's
yes:** Change Update in this session, Plan Review in this session, then
Change Execute resumes with F3.

### Owner's direction on Paseo (2026-11-16)

In reply to the proposed correction above. Word for word (dictated):

~~~~text
No, my direction, that's not my direction, um or that set of context. My direction is actually that um. To the passio is not the driver of session orchestration like it currently is, where we use passio CLI to orchestrate sessions, but we use The underlying harness to orchestrate the sessions, but then there would be a passio projection or controller. layer on top that the user uses to interact with the underlying session orchestration engine which is adapted for Py and Claude.
~~~~

### What it settles

- **The proposed correction is withdrawn.** The planner proposed Paseo
  as a third adapter that starts the sessions. The owner rejected that
  reading: "that's not my direction".
- **The owner's direction, restated by the planner:**
  1. Paseo does not drive the sessions. Today the kit starts and steers
     sessions through the Paseo command line; after cutover it does not.
  2. The harness itself runs the sessions, through the session
     interface, which has adapters for Pi and Claude Code. This is the
     engine, and it is what this change designs.
  3. On top of the engine sits a Paseo layer that shows the sessions
     (a projection) and lets the owner steer them (a controller). The
     owner works through that layer, and not through command-line
     tools.
- **What it corrects.** The engine of this change stays as drafted. Two
  sentences were read too far from the owner's earlier words ("once we
  cut over it to the new version I don't wanna use it anymore. I wanna
  have a Harness Neutral session interface"):
  - the roadmap's "After cutover the kit does not use Paseo"; and
  - this change's confirmed meaning, "After cutover you open sessions
    from the harness's own list, by label. There is no multi-session
    panel until the after-cutover item."

  The owner's direction is that Paseo stops being the driver, not that
  it disappears.
- **The fifth work session (F3):** the message does not mention it. It
  is still not approved, and nothing is launched.

### The planner's reading, revised again

Points 1, 2 and 4 stand. Point 3 keeps its content: the overview is what
the layer shows, and it is a list as text only where there is no layer.
Point 5 is replaced:

5. **Paseo is a layer on top, and not the driver.**
   - *The engine* is the session interface with its adapters, as
     drafted. It never calls the layer, and nothing it records depends
     on the layer. No Paseo adapter is added.
   - *The layer* shows the engine's sessions and carries the owner's
     messages to them. It reads through the interface (the overview,
     `find` and `read`). It groups by repository, then target, then the
     planner session with the other sessions reached from it. It takes
     the target from a session's label and not from its folder, so a
     planner session that works from the main checkout is still shown
     with its change. That reconciles the owner's answer on N2 with the
     three levels.
   - *What this change drafts:* in words that name no harness, what a
     layer on top may rely on; and one table in the adapters section,
     "Paseo, as a layer on top", with what Paseo offers for each need
     and what is a gap.
   - *What this change does not do:* build the layer, or design the
     full control panel.
   - *For the roadmap:* a held note with the owner's five messages on
     this, word for word. The least the owner needs before cutover is
     every session shown in a Paseo workspace and open to the owner's
     messages there. The roadmap now places the panel after cutover and
     says the kit uses no Paseo after cutover. Both need the roadmap's
     own update.

**The line of the confirmed meaning, before and after.**

- *Before:* "After cutover you open sessions from the harness's own
  list, by label. There is no multi-session panel until the
  after-cutover item."
- *After:* after cutover the owner sees and steers the sessions through
  a Paseo layer on top of the engine. The engine does not depend on it,
  and the harness's own list remains as the fallback. The layer is
  built outside this change, and its least form is needed before
  cutover.

**Minimum sufficiency.** The engine is unchanged. The addition is one
short harness-neutral passage, one table and one held note. Leaving the
layer out entirely would hand A4b and the runtime a design that the
owner has said they cannot use. **Roadmap impact:** a third departure,
and the largest: the layer's least form must come before cutover, and
one roadmap sentence is corrected. It is reconciled in the roadmap's
lane, and the planner recommends a roadmap update soon after this
change, before the runtime builds its session work.

### Correction packet (to Change Update, this session, bounded)

- `C/design.md`: D5, "The owner's condition on N2" (the opening
  paragraph, point 3's last sentences, point 5); Risks (the line on how
  the owner opens sessions after cutover).
- `C/proposal.md`, "Answers after the audit": the panel sentence.
- `C/sittings/f3-owner-decisions.md`: "Read first" items 2 and 6; steps
  2 and 5.
- Unchanged: N2 items 1 to 6, N1, points 1, 2 and 4, design D1 and D8,
  the Effect envelope (five work sessions, the fifth only on the
  owner's yes), tasks, and every other file.
- **Return:** Plan Review in this session.

### Plan Review of the third correction (bounded, context-integrated)

**Preflight**

- **Entry:** Change Update return in this session (`ec97178d`, `update:
  … Paseo as a layer on top of the engine; no Paseo adapter`).
  Predecessor `0a0474eb`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `ec97178d`; worktree clean.
- **Readiness:** `ready`. `openspec validate --strict` passes; 17 tasks,
  12 done. `skip_specs: true` holds. The evidence labels are unchanged.
- **Script:** `--check` exits 0 in all five sections, on F2's text.
- **Practice archive:** `passed`, with no paths.
- **Count:** SA-4, cycle 1 (the same correction, redirected by the owner
  before any sitting ran on it). **Coverage:** `bounded`. **Rigor:**
  Focused. **Stage 1:** context-integrated.

**Stage 1 (context-integrated).**

- **The owner's direction** is quoted in design D5, point 5, and each of
  its three parts has a place: the engine unchanged with no Paseo
  adapter; the layer on top, reading through the interface and grouping
  by the label; and the owner working through the layer.
- **What F3 drafts:** a harness-neutral passage in the command
  `session`, one table in the adapters section, a held note and a
  departure (F3 "Read first" 2 and 6; steps 2 and 5). The withdrawn
  proposal is named in F3 as not to be drafted.
- **The script:** its `neutral` section exempts the adapters section, so
  the new table does not fail it; its `mentions` section reads the
  collected files only. Both were checked in the script's source.
- **The confirmed meaning:** `C/confirmed-meaning.md` is not edited. The
  corrected line is shown before and after in design D5 and named in
  the proposal.
- **Risks:** the line on how the owner opens sessions after cutover now
  says that the kit after cutover is not usable for the owner until the
  layer's least form exists, and that the roadmap must place it.
- **Unchanged since `3fb7ff71`:** N2 items 1 to 6, N1, points 1, 2 and
  4, design D1 and D8, the Effect envelope, the tasks.

No defect was found.

**Stage 2.** No item needs disposition. **The corrected plan is stable**
at `ec97178d`. It replaces `3fb7ff71` as the reviewed commit.

**Execution authority.** **Still withheld for F3.** None of the owner's
messages in this section says yes to the fifth work session. Change
Execute is not relaunched until that yes is recorded here.

- **Reviewed commit:** `ec97178d`.
- **Task file** at that commit: `C/sittings/f3-owner-decisions.md`.
- **Model pair:** `claude-bridge/claude-fable-5-2`, high (design D1).

### Owner's question: keep Paseo as the engine? (2026-11-16)

Word for word:

~~~~text
OR is it better to keep paseo as the orchestration engine? but optimize it to work as per the specs? My concern is that i rely on paseo as my development environment and i dont want to lose functionality. for example i use paseo plugin as mcp server for remote command execution on windows hosts.
~~~~

**What it is.** A question to the planner, not a decision and not a yes
to the fifth work session. It reopens the direction recorded just above
("Paseo is a layer on top, and not the driver"). The plan stays as
reviewed at `ec97178d` until the owner chooses. Nothing is launched.

### Facts checked for the answer (read-only)

- **A correction to "Facts checked" above.** That list says "No plugin
  is installed here". It is true only of this Linux host's own list
  (`paseo plugin ls` returns none). The owner's remote Windows commands
  do use a Paseo plugin, on the Windows side: the project
  `~/Dev/paseo-remote-exec` runs Windows commands "over the existing
  encrypted Paseo relay", and its README pins the Paseo client, plugin
  and protocol at 0.11.2. On Linux its tools reach a session through a
  Pi extension (`~/.pi/agent/extensions/windows-approval.ts`), which
  asks the owner for approval in the session's own display.
- **So that tool needs two things from Paseo:** the daemon and its
  relay, and a display in which the session can ask the owner. It does
  not need Paseo to be the one that starts the kit's sessions.
- **What else Paseo gives the owner today,** from its configuration and
  commands: the live view of each session, messages to a session,
  workspaces by project, permission requests, dictation and voice (the
  owner's last messages were dictated), the paired app, schedules, and
  the provider settings under which every Pi session here runs.
- **How Paseo shows a session:** it runs the harness process itself.
  `paseo import` turns an existing harness session into a Paseo agent,
  which Paseo then runs. Paseo's help text shows no way to watch or
  steer a session that another process is running. So the layer of the
  last reading would need new software, and its two named gaps sit at
  its centre.
- **What the interface needs, against Paseo's commands:** start (`run`),
  wait (`wait`), read (`inspect`, `logs`), find (`ls --label`), label
  (title and labels), send (`send`) and close (`archive`) are all run
  by today's kit or documented. The gap is `branch`, a copy of a
  conversation as a new session.

### The planner's answer and recommendation

**Yes: for the owner's installation it is better to keep Paseo as what
runs the sessions, and make it follow the design.**

- **The design already allows it.** The engine is one interface with
  adapters, and no rule names a harness. Which adapter an installation
  uses is a setting, and not part of the design. Paseo becomes a third
  adapter beside Pi and Claude Code, and the one the owner uses.
- **Nothing the owner relies on is lost:** the live view, the
  workspaces, approvals, voice, the app, and the relay that the Windows
  tool rides on.
- **It is the proven path.** Today's kit runs every one of these
  commands daily. For the Pi adapter, most operations are documented
  and not proven here.
- **What "follow the design" changes from today's use of Paseo:**
  - the record of what a session did is in the commits and the change's
    records, never in Paseo, whose labels and titles only mirror it;
  - no rule or command text names Paseo, only its adapter table does;
  - one planner session per target, the three route kinds, the rule on
    resuming or resetting context, and execution following the approval
    of the meaning all apply unchanged;
  - `branch` is a named gap for Paseo until it is proven.
- **What stays possible:** the Pi and Claude Code adapters remain in
  the design, so the kit can run without Paseo, for another user or
  later.
- **The cost:** the owner's installation keeps depending on Paseo's
  command line and its versions, which is the dependence the earlier
  direction wanted to end. The roadmap's "After cutover the kit does not
  use Paseo" is then replaced by "no rule depends on Paseo; it is one
  adapter".
- **The layout in Paseo** is as recorded under "Owner's fourth message":
  a change's planner session shows in the main workspace under the
  owner's answer on N2. The full repo, target, planner layout needs
  either the other answer on N2 or a small view later.

**The alternative** is the plan as it stands at `ec97178d`: the harness
runs the sessions and a Paseo layer is built on top. It ends the
dependence on Paseo's command line. It needs new software that does not
exist, and the kit after cutover is not usable for the owner until that
software works.

**What the planner asks the owner:** A (Paseo runs the sessions, as an
adapter) or B (the plan as it stands). The planner tells the owner that
the choice also starts the one fix sitting that applies it, the fifth
work session, unless the owner says "hold".

### Owner's choice: A, with a requirement (2026-11-16)

Word for word:

~~~~text
my requierment is that each idea/change is listed in a workspace and i can click and see the planning agent and its underlying sessions/subagents, to track everyhting happening. hoping we can adapt paseo to meet this requirement. sounds like A is the best option. I do find paseo orhcestratino clunky and error prone but maybe thats just the current implementaiton, although it has improved slowly as we worked on it.
~~~~

### What it settles

- **The choice is A:** Paseo runs the sessions for the owner, as one
  adapter of the session interface ("sounds like A is the best option").
  The reading "Paseo is a layer on top, and not the driver", reviewed at
  `ec97178d`, is replaced.
- **The fifth work session (F3) is approved.** The planner's question
  said: "Your choice also starts the one fix session that applies it
  (Fable 5.2 high). That is the fifth work session, where you approved
  four. Add 'hold' if you don't want it started yet." The owner chose A
  and did not say "hold". That is the owner's yes to the fifth work
  session, for the fix sitting F3 on `claude-bridge/claude-fable-5-2` at
  high.
- **The requirement,** in the owner's words: "each idea/change is listed
  in a workspace and i can click and see the planning agent and its
  underlying sessions/subagents, to track everyhting happening."
- **The owner's remark** on Paseo's orchestration ("clunky and error
  prone but maybe thats just the current implementaiton, although it has
  improved slowly") is recorded for the runtime, which builds the
  adapter.

### Facts checked for the requirement (read-only; nothing was run against a session)

- **Many titled workspaces on one folder exist already.** Paseo's own
  list of workspaces here has 120 entries on this repository's main
  checkout, each with its own title, and 61 on another repository's.
  So one workspace for each idea or change, on the main checkout, is
  the owner's present practice and needs nothing new.
- **A session's workspace and its folder are given separately.** In
  Paseo 0.11.2's server code (`create-agent/intent.js` and `create.js`),
  a session started with a named workspace is placed in that workspace
  with the folder it asked for. `paseo run` has both `--workspace` and
  `--cwd`. This was read in the code, and not proven by a run.
- **A session started by another session is recorded as its child,** and
  by default goes into its parent's workspace (the same code;
  `paseo inspect` shows `ParentAgentId`).

### The planner's reading: how the requirement is met

This is a reading. The owner's sheet shows it as one, and the owner may
change it at acceptance. It keeps the owner's answer on N2 (the planner
session works from the main checkout).

1. **One workspace for each idea and each change,** in the project of
   its repository, titled with the target. That is the owner's list of
   what is underway.
2. **The planner session is in that workspace for the target's whole
   life.** One planner session per target, as confirmed.
3. **Every other session of the target is shown in the same workspace,
   under the session that started it,** while it works in the change's
   worktree. A click on the workspace shows the planner session and the
   sessions under it.
4. **If point 3 fails its live proof,** the other sessions show in the
   change's worktree workspace, as today, and the planner's workspace
   names that workspace. The owner is told which holds.
5. **The requirement is written in words that name no harness,** as a
   requirement on the owner's display. The Paseo table says how Paseo
   meets it.

### Confirmed correction

- **Paseo is a third adapter,** beside Pi and Claude Code, and the one
  the owner's installation uses. Which adapter an installation uses is
  a setting. No rule and no command text names a harness.
- **The record is never in Paseo.** What a session did is found from
  the commits and the change's records. Paseo's titles and labels only
  mirror the label.
- **The layout** of the reading above.
- **The line of the confirmed meaning, before and after.** *Before:*
  "After cutover you open sessions from the harness's own list, by
  label. There is no multi-session panel until the after-cutover item."
  *After:* after cutover the owner sees and works in the sessions in
  Paseo, one workspace for each idea and each change. Paseo is one
  adapter of the engine, and no rule depends on it.
- **Departures for the roadmap,** reconciled in its own lane: "After
  cutover the kit does not use Paseo" becomes "no rule depends on
  Paseo; it is one adapter"; the A6b item's "no dependence on any
  harness display" and "Pi as the only adapter designed in full" are
  widened by a Paseo table; the runtime builds the Paseo adapter from
  today's helper. The full control panel stays with its later item.

**Minimum sufficiency.** The engine and its operations are unchanged.
The addition is one adapter table from commands today's kit already
runs, one harness-neutral requirement on the display, and the rows that
were retired only because Paseo was to go. It needs no new software
before cutover, where the layer on top did.

### Correction packet (to Change Update, this session, bounded)

- `C/design.md`: D5, "The owner's condition on N2" (the opening
  paragraph, point 3's last sentences, point 5); Risks.
- `C/proposal.md`, "Answers after the audit".
- `C/sittings/f3-owner-decisions.md`: "Read first" items 2 and 6; steps
  2 and 5.
- Unchanged: N2 items 1 to 6, N1, points 1, 2 and 4, design D1 and D8,
  the Effect envelope, the tasks, and every other file.
- **Return:** Plan Review in this session, then Change Execute resumes
  at task 5.2.

### Plan Review of the fourth correction (bounded, context-integrated)

**Preflight**

- **Entry:** Change Update return in this session (`aef93267`, `update:
  … Paseo as one adapter of the session interface; one workspace for
  each idea and change`). Predecessor `aced3ff4`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `aef93267`; worktree clean.
- **Readiness:** `ready`. `openspec validate --strict` passes; 17 tasks,
  12 done. `skip_specs: true` holds. The evidence labels are unchanged.
- **Script:** `--check` exits 0 in all five sections, on F2's text.
- **Practice archive:** `passed`, with no paths.
- **Count:** SA-4, cycle 1 (the same correction, settled by the owner
  before any sitting ran on it). **Coverage:** `bounded`. **Rigor:**
  Focused. **Stage 1:** context-integrated.

**Stage 1 (context-integrated).**

- **The owner's choice and requirement** are quoted in design D5, "The
  owner's condition on N2", point 5, and each part of "Confirmed
  correction" above has a place there: Paseo as a third adapter chosen
  by a setting; the record never in Paseo; the layout as a requirement
  that names no harness; how Paseo meets it; the two named gaps and the
  fallback for the second; the rows placed again; the held note and the
  departure.
- **Agreement with the owner's answer on N2:** the planner session works
  from the main checkout (items 1 to 4), and every other session works
  in the change's worktree (item 5). Point 5 changes only where each is
  shown.
- **Two earlier sentences of the design** that said the opposite are
  annotated as corrected: the Context's source direction, and the rule
  that a clause existing only because of Paseo is retired.
- **F3:** "Read first" 2 names the last word of this section and says
  that the replaced reading is not to be drafted; item 6 names the
  sources for the Paseo table; step 2 lists the seven things point 5
  asks for; step 5 says it to the owner in the owner's terms.
- **The script:** `neutral` exempts the adapters section, so the Paseo
  table does not fail it. The home vocabulary allows a retired row to
  be placed again.
- **Risks:** two lines, on the dependence that stays and on a table
  written after the audit.
- **Unchanged since `ec97178d`:** N2 items 1 to 6, N1, points 1, 2 and
  4, design D1 and D8, the Effect envelope, the tasks.

No defect was found.

**Stage 2.** No item needs disposition. **The corrected plan is stable**
at `aef93267`. It replaces `ec97178d` as the reviewed commit.

**Acceptance preview.** The labels are as in the last preview. Human
Acceptance 1 will also show: where the planner session works; Paseo as
the adapter the owner uses; one workspace for each idea and change; the
two parts not yet proven; and the planner's readings, as readings.

**Execution authority.** **Given.** The owner's yes to the fifth work
session is recorded in "Owner's choice: A, with a requirement" above.

- **Reviewed commit:** `aef93267`.
- **Task file** at that commit: `C/sittings/f3-owner-decisions.md`.
- **Model pair:** `claude-bridge/claude-fable-5-2`, high (design D1).

### Result

**Prerequisite supplied; plan corrected and stable at `aef93267`.** The
owner answered N2 and N1, chose Paseo as one adapter of the session
interface with one workspace for each idea and change, and said yes to
the fifth work session. Every message is recorded above, word for word.
No meaning change is left open. Change Execute resumes at task 5.2 in a
fresh session.

## Change Review round 1: possible plan change

Outside the round count of Plan Review: it continues Change Review
round 1 (`C/findings.md`, "Round 1", "Route"). Per-blocker count: the
four review findings, cycle 1.

### Preflight

- **Entry:** Change Review Stage 2 in this session, at `d141cde7`, with
  its record committed after it.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; worktree clean.
- **Plan:** stable at `aef93267`; delivered in full (17 of 17 tasks).

### Assessment

The findings are assessed in `C/findings.md`. What they need from the
plan and from the owner:

1. **Two confirmations that were owed and not asked plainly** (Review
   Finding 1): the meaning as corrected after the audit, with the
   planner's readings; and the fifth work session, which ran.
2. **One decision** (Review Finding 2 (a)): how the main checkout is
   brought up to date after an integration that runs from it.
3. **Text that only a sitting may write** (Review Findings 2 and 3): the
   decision of point 2 as held text with its clause; a held item for
   sessions that share the main checkout; the corrected list on the
   owner's sheet; the route in the held note; and two small stale
   lines.
4. **Plan text** (Review Findings 3 and 4): before-and-after notes in
   the proposal, and the roadmap route in its "Impact".

### Proposed correction (pending the owner; nothing is written into the plan before the owner's explicit answer)

**A. The meaning as corrected after the audit, for an explicit yes or a
revision.**

- *Where the planner session works.* The session in which the owner
  discussed an idea stays the change's planner session, in the main
  checkout, for the whole life of the change. It runs the change's
  commands inside the change's worktree. The integration and the
  cleanup run from the main checkout.
- *Paseo.* Before: "After cutover you open sessions from the harness's
  own list, by label. There is no multi-session panel until the
  after-cutover item." After: the owner sees and works in the sessions
  in Paseo. Paseo is one adapter of the session interface, beside Pi
  and Claude Code, and the one the owner's installation uses. No rule
  or command text names it, and the record of what a session did is
  never in Paseo.
- *The layout* (the planner's reading of the owner's requirement). One
  workspace for each idea and each change, titled with it. Its planner
  session is in it. Every other session of the target is shown in the
  same workspace, under the session that started it. If that last part
  fails its live test, the other sessions show in the change's worktree
  workspace, as today.
- *Models for tasks.* The approval of the meaning covers the plan's
  choice of model for each task. A stronger model than the one named
  still needs the owner.

**B. The fifth work session,** which ran on the owner's choice of A
without "hold": the owner's explicit confirmation.

**C. The main checkout after an integration.** Recommended: when the
integration and the cleanup run from the main checkout, the cleanup
brings that checkout's default branch up to date itself, if the
checkout is clean and on the default branch. If it is not, the checkout
is kept as it is and the closing message says so, as for any other
checkout today. The alternative is to leave today's clause as it is, so
that the owner or the planner session updates the main checkout after
each integration.

**D. One more fix sitting, F4,** on `claude-bridge/claude-fable-5-2` at
high. It is the sixth work session, where the envelope says five. It
writes only the paths the earlier fix sittings may write:

- C as held text, with its clause in the clause table;
- a held item for A4b on sessions that share the main checkout: two
  sessions staging or committing there at once, and an integration that
  finds another session's unsaved work;
- the owner's sheet: the list of what the design still asks of the
  owner, the line "No question is open", and the confirmations of A
  and B;
- the route for the roadmaps in the held note;
- the two small stale lines.

Change Review round 2 then runs in this session, `bounded`, with no new
reviewer. If F4 reports a point as not applied or a check fails, it
comes back to the owner and no further sitting runs.

**E. Plan text,** by Change Update in this session: before-and-after
notes in the proposal ("Why", "What Changes" item 4, "Outcome and
burden", "Pending real-use proof"); the roadmap route in "Impact";
design D1, D5, D8 and the Effect envelope for F4; one task; one task
file.

**Roadmaps.** Not part of this change: the planner recommends that the
owner start a Roadmap Develop update after it, for this roadmap, the
runtime roadmap and item 7 of the owner-configured models roadmap.

**Coverage of the correction:** `bounded`.

### Owner's answer (2026-11-16)

The planner asked: "Reply 'approve' to say yes to A, B, C as recommended
and D. Otherwise tell me which to change. I will not start anything on
a partial or unclear answer this time." Word for word:

~~~~text
approve.
~~~~

### What it confirms

One explicit word, to the four lettered points above as the planner put
them:

- **A. The meaning as corrected after the audit:** confirmed, in its
  four parts (where the planner session works; Paseo as one adapter;
  the layout, as the planner's reading; the models for tasks).
- **B. The fifth work session (F3):** confirmed. The record "taken from
  an opt-out; confirmation asked" (`C/findings.md`, Review Finding 1)
  now reads: confirmed by the owner after it ran.
- **C. The main checkout after an integration:** as recommended. The
  cleanup brings the main checkout's default branch up to date itself
  when it runs from that checkout and the checkout is clean and on the
  default branch. Otherwise the checkout is kept as it is and the
  closing message says so.
- **D. The sixth work session (F4):** approved, on
  `claude-bridge/claude-fable-5-2` at high, for the five things listed
  under D.

Nothing is read into the answer beyond those four points. The roadmap
update stays a recommendation, for the owner to start separately.

**Minimum sufficiency.** One short sitting inside the paths of the
earlier fix sittings, and plan notes. No operation, rule or adapter is
added. C changes one adopted safety clause, as held text with its
clause shown, and only for the caller's own clean checkout.
**Roadmap impact:** none new.

### Correction packet (to Change Update, this session, bounded)

- `C/design.md`: D1 (one row for F4); D5 (a subsection for the owner's
  confirmations and decision after Change Review round 1); D8 (F4 and
  its stop); the Effect envelope (five becomes six); the sitting names
  in "The plain-language pass", the Documentation Plan and Risks.
- `C/proposal.md`: before-and-after notes in "Why", "What Changes"
  item 4, "Outcome and burden" and "Pending real-use proof"; "Impact"
  (six work sessions, and the roadmap route); "Answers after the audit".
- `C/tasks.md`: a new section 7, for F4 and the closing checks on its
  text.
- `C/sittings/f4-review-fixes.md`: new, on F3's frame and paths.
- Unchanged: the eight decisions, the boundaries, the write paths, the
  evidence labels, the audit, and every other sitting file.
- **Return:** Plan Review in this session, then Change Execute resumes
  at task 7.1, and its delivery returns to Change Review as round 2,
  `bounded`.

### Plan Review of the correction (bounded, context-integrated)

**Preflight**

- **Entry:** Change Update return in this session (`ac74e31a`, `update: …
  corrections after Change Review round 1 (owner approve to A-D); fix
  sitting F4`). Predecessor `dfcf6cb2`.
- **Placement:** branch `change/design-planner-session-and-launches`; base
  `137ebaa3`; tip `ac74e31a`; worktree clean.
- **Readiness:** `ready`. `openspec validate --strict` passes; 20 tasks,
  17 done (section 7 is new). `skip_specs: true` holds. The evidence
  labels are unchanged.
- **Script:** `--check` exits 0 in all five sections, on F3's text.
- **Practice archive:** `passed`, with no paths.
- **Count:** the four review findings, cycle 1. **Coverage:** `bounded`:
  the correction adds one decided clause, one held item and plan notes,
  and corrects the owner's sheet. It replaces neither the result nor its
  framing. **Rigor:** Focused. **Stage 1:** context-integrated.

**Stage 1 (context-integrated).** Each accepted response of
`C/findings.md`, "Round 1", was checked against the corrected plan:

- **Review Finding 1:** the owner's explicit "approve." is recorded word
  for word with the question it answers. Design D5, "After Change Review
  round 1", A and B, state what it confirms; the proposal says the
  same; F4 step 5 records it on the owner's sheet and stops calling the
  layout a reading.
- **Review Finding 2 (a):** D5, C items 1 to 4; F4 step 1 (H-S10, its
  clause 2 shown before and after, the cleanup rule, and the held row
  closed as decided).
- **Review Finding 2 (b):** D5, D item 1; F4 step 2, which names the two
  cases, decides nothing and adds no rule.
- **Review Finding 3:** the proposal carries four dated notes ("Why",
  "What Changes" item 4, "Outcome and burden", "Pending real-use
  proof"); F4 step 5 makes the sheet's list complete and checks it
  against "What you no longer do by hand".
- **Review Finding 4:** the proposal's "Impact" names the three roadmaps
  and the route; F4 step 3 writes the route in the held note and the
  departure. No roadmap is edited.
- **The two small lines:** F4 step 4. S1's record is annotated, and not
  rewritten.
- **The plan around them:** design D1 (one row), D8 (F4 and its stop),
  the Effect envelope (six work sessions, with the provenance of the
  fifth and the sixth); tasks 7.1 to 7.3; the task file on F3's frame
  and write paths.
- **Unchanged:** the eight decisions, the boundaries, the write paths,
  the audit, `C/confirmed-meaning.md`, the script and the other sitting
  files.

No defect was found.

**Stage 2.** No item needs disposition. **The corrected plan is stable**
at `ac74e31a`.

**Acceptance preview.** The labels are unchanged. Human Acceptance 1
follows Change Review round 2, on the sheet as F4 leaves it.

**Execution authority.** **Given,** explicitly: the owner's "approve."
of 2026-11-16 to points A to D, of which D is the sixth work session.

- **Reviewed commit:** `ac74e31a`.
- **Task file** at that commit: `C/sittings/f4-review-fixes.md`.
- **Model pair:** `claude-bridge/claude-fable-5-2`, high (design D1).

### Result

**Plan corrected and stable at `ac74e31a`.** Change Execute resumes at task
7.1 in a fresh session. Its delivery returns to Change Review as round
2, `bounded`, in this planner session.
