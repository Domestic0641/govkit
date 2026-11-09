# Findings: draft-execute-workflow

W is `roadmaps/action-framework-conversion/workspace/`, K is
`openspec-kit2/`, C is this change folder.

## Change Review round 1

### Preflight

- **Entry:** automatic, the Change Execute return (delivery checkpoint
  `e813c413`, `execute:`; 19 of 19 tasks). Provenance: `automatic`.
- **Placement:** branch `change/draft-execute-workflow`, merge base
  `d4fadebb`, tip `e813c413`, worktree clean; this planner session.
  `main` is at `3fff00c5`: three roadmap commits since the base (the S2
  model comparison) touch `conversion-process.md`, `review.md` and
  `evidence/`, none of which the delivery touches (no common path).
- **Diagnostics:** `openspec status` planning complete; `openspec
  instructions apply` `all_done`, 19 of 19; `openspec validate --strict`
  valid; `git diff --check d4fadebb e813c413` clean.
- **Pre-integration record:** `pass`, tree `9af173ea`;
  `matchesCheckpoint(9af173ea…, e813c413…, {change})` returns `true`.
  `.osgk/integration-check.yaml` unchanged from base.
- **`skip_specs`:** `true`, as Plan Review approved. Delivery writes only
  the conversion workspace and this change folder; no accepted
  requirement or scenario is affected.
- **Count and coverage:** round 1 of the first count (no earlier
  `findings.md`); coverage `new` (first complete delivery); rigor Focused.
- **Stage 1:** isolated, read-only. `session-handoff.mjs start --kind
  change --coverage new --round 1 --baseline 9657d093`, first call
  `started`. Session `e398c39d-ccc4-40dd-8c24-44ff8b2044e9`, `pi-reviewer`,
  `claude-bridge/claude-opus-5-5` high, requested equal to observed
  (planner role, change layer). Validation: markers and Limitations found,
  11,054 bytes, no problems. Cleanup `true`, post-check `completed`.

### Stage 1 result (summary)

The reviewer confirmed the write limits, the 24 held rows against drafted
steps, and the plan items at their locators (the `verify-units` fold, `task`
and `outcome`, the result vocabulary, the tasks template's Documentation
section, the blocker's `of:` line, the documentation-family scenarios). It
raised four findings. Limitations: no shell or git (counts, commits and the
pre-integration tree taken from records), no session access, and the ledger,
distillation, catalogue additions, mapping brief, K cards and the
documentation-family packet not read in full.

- **CR1 (material).** H-K13 and `are-the-tasks-done` say `execution-stop`
  leaves "the worktree at its last commit". Under the one-commit invariant
  (K `schema/action-schema.md:38-46`), every task ticked and verified in a
  live run is uncommitted, so this discards delivered work. It contradicts
  A1a's `execution-stop` ("a ticked task is never undone here",
  `W/drafts/review.md:392`) and what the owner was told at Q4 ("ticked
  tasks are untouched"). "Drafted work is verified only against an
  unchanged task" then refers to work that no longer exists.
- **CR2 (material for Human Acceptance 1).** `for-owner.md`'s introduction
  says Q3 was answered "with your own wording" (the record says "the
  orchestrator's words, approved as written") and "Nothing on this sheet
  waits for a decision", while A3 is "still awaiting your word". HANDOFF
  item 31 is marked done with no mention of A3. A3 was not presented at
  the D5 owner stop.
- **CR3 (minor).** `progress.md` names neither its own closing commits nor
  S1's pass 0 commit `2b8b0b5a`; Automated Evidence 6's `progress.md` part
  is met only in part.
- **CR4 (minor).** The mapping introduction says the appended decision rows
  are R436–R438 (R439 is also appended); the mapping's Open questions use
  Q3 and Q4 twice (owner and C1 tooling); STATUS's execute row says the 59
  rows came from the change and frame ledgers (they also include 1
  planning and 4 review rows); `distillation.md`'s "Awaiting the owner"
  still reads as before the owner stop; `delegate-tasks` carries the
  owner's "(a)" label with no "(b)" and a general-scope sentence.

### Planner checks (this session)

Run on `e813c413` to cover Stage 1's no-shell limitation:

- `W/bin/check-mapping.mjs`, normal and strict: planning 7 and 7, frame
  11 and 11, change 0 and 0, review 0 and 0, execute 0 and 0 problems
  (equal to design D6's expected counts).
- K: `check-framework.mjs` 41 `ok`; `check-server.mjs` 0 problems,
  `/api/drafts` 6 actions; `git diff --quiet d4fadebb e813c413 --
  openspec-kit2/` exit 0.

### Stage 2 (presiding planner)

Each finding was checked against the files at `e813c413`.

| Label | Disposition | Class and reach | Evidence |
|---|---|---|---|
| CR1 | Accept. Confirmed: H-K13's definition sentence ("It leaves the worktree at its last commit, so a stopped unit's uncommitted …") and `are-the-tasks-done` (line 23) reset the whole worktree; K's one-commit invariant leaves this run's ticked and verified tasks uncommitted until the route's commit; A1a's definition keeps them. The owner accepted Q4 on the explanation "every running worker's uncommitted work is discarded … ticked tasks are untouched; the drafted evidence entries stay, marked superseded" (`for-owner.md`, Owner answers). Not a plan defect: the plan's meaning is the owner's answer, and R2's wording goes beyond it. Remedy within that answer: the discard covers only the stopped units' own uncommitted edits; the delivered work, ticks and evidence entries stay and are recorded by the transition commit, as A1a's definition says; "drafted work is verified only against an unchanged task" applies to drafted work that survives (a unit that returned before the stop), and a stopped unit's drafted entry is kept as superseded and never verified, since its edits are gone. | fidelity; delivery | `W/drafts/execute.md` line 23; `W/drafts/execute.mapping.md` H-K13 (line 73), D12 (line 144), the R151/R132 stop row (line 124), H-I3; the evidence template's stopped-unit line; `for-owner.md` D12 (line 47), Q4 Applied (line 71), Owner answers summary 4 (line 176); HANDOFF items 9 and 31; STATUS lines 361-362 |
| CR2 | Accept. Confirmed at `for-owner.md` lines 14 and 53 and the Owner answers record. At the D5 stop (sheet at `ffb212c4`, line 49) A3 read "AF-1 keeps that sentence in your Note until you confirm": a pending confirmation, not raised as a question, so the stop presented Q1–Q4 only. A process miss in the orchestrator's stop, not a draft defect; remedied by putting A3 to the owner now (below). Remedy: the introduction says Q3's record is the orchestrator's wording, approved as written; "nothing waits" agrees with A3's state after the owner's answer; A3, HANDOFF item 31 and STATUS record that answer. | fidelity; record; owner decision | `for-owner.md` lines 14, 53, 112-185; `evidence.md` 6.1, 7.2 |
| CR3 | Accept, narrowed. The pass 0 commit `2b8b0b5a` is an omission: add it to `progress.md`'s pass 0 row. A file cannot name the commit that contains it, so the closing commits part of Automated Evidence 6 was impossible as written: recorded here as a limitation of the plan's wording (the closing commits are listed in `evidence.md`), not a correction. | record; delivery (one row) | `evidence.md` 7.5; `W/conversion/execute/progress.md` |
| CR4 | Accept the first four as mechanical corrections: R436–R439 in the mapping introduction; distinct labels for the C1 tooling questions (with every reference updated); STATUS's 59 rows named by ledger (planning 1, frame 27, change 27, review 4); a line under `distillation.md`'s "Awaiting the owner" saying the owner stop and the Owner answers in `for-owner.md` supersede it. Not corrected: `delegate-tasks` carries the owner's approved Q3 record word for word, "(a)" and its general scope included (lesson CR1 of A1a: exact owner wording); the mapping already holds its general form for `work.delegation` at A4b. Nonblocking note for A4b. | fidelity; delivery | mapping introduction and Open questions (lines 146-155); STATUS line 62; `distillation.md` line 352; `drafts/execute.md` line 39 |

- **Roadmap:** none.
- **Plan:** no plan defect in the drafts' meaning. As in A1a, the plan gives
  Change Review corrections no writer: drafts are written only by
  sittings from approved task files, and both remediation sessions (R1,
  R2) were used.
- **Owner decision needed:**
  1. **A3:** confirm that `change.execute` has no `re-entry` step, so the
     2026-10-26 Note's open sentence ("Open for the execute workflow's
     pass 0 …") is resolved by D3. Recommended: confirm. Every entry
     already runs the whole procedure, and `are-the-tasks-done` reads what
     stays and what is reverted from the revised tasks entry; item 31's
     constructed case checks it (Automated Evidence 7). On a yes the
     correction removes that sentence from the drafted Note in
     `W/drafts/execute.md` (the K card keeps it until A4b adopts the
     draft) and records the confirmation. On a no, A3 stays open and is
     recorded as open on HANDOFF item 31 and as a point of Human
     Acceptance 1.
  2. **Who makes the corrections** for CR1 to CR4. Recommended: a new
     Change Execute session (worker role, `claude-bridge/claude-opus-5-5`
     high) makes these text corrections itself, inside the change's
     Boundaries, launching no sitting; it reruns the checkers, the K
     checks, validation and the pre-integration check, then returns here
     for a bounded round 2. Alternative: a correction sitting with its own
     task file, through Change Update and Plan Review first.
- **Acceptance:** not ready; Human Acceptance 1 stays pending. Automated
  Evidence 9 stays Change Complete's.

### Owner decision (2026-11-09)

- **Owner's words:** "That's ok sounds good. And can you [confirm] that
  worker delegate rule applies to [change] execute itself being dispatched
  by the planner in addition [to] execute worker and research worker? Any
  session that is lost mid way and doesn't report back should be examined
  so we don't lose work" (typing slips shown in brackets; the second
  sentence is quoted exactly).
- **A3:** confirmed, as recommended: `change.execute` has no `re-entry`
  step; D3 resolves the 2026-10-26 Note's open sentence.
- **Corrections:** approved as recommended. A new Change Execute session
  (worker role, `claude-bridge/claude-opus-5-5` high) makes the CR1 to CR4
  corrections itself, inside the change's Boundaries, launching no sitting.
- **OA1 (owner addition).** Planner's answer: H-R4 reaches delegate steps
  only (`delegate-tasks`, `idea.research`'s `delegate-research`, the
  review drafts' delegate steps). The planner starting `change.execute` is
  a route into another action in a fresh session, not a delegate step, so
  the drafted rule does not cover it. The owner's direction extends the
  held rule to that case; the correction records it in H-R4, using the
  owner's words.

### Correction handoff to Change Execute

Delivery baseline `e813c413`; review record `2598df90` and this entry.
Implementation-only; no plan, task file, design or proposal changes; no
edit under `openspec-kit2/`.

- **CR1.** Make the stop discard only what the owner accepted at Q4:
  - `W/drafts/execute.mapping.md` H-K13 (line 73): the definition
    sentence says `execution-stop` discards only the stopped units' own
    uncommitted edits; the delivered work, the ticks and the evidence
    entries stay as they stand and are recorded by the ordinary
    transition commit, as A1a's definition already says ("a ticked task
    is never undone here"). The Effects column agrees.
  - `W/drafts/execute.md` › `are-the-tasks-done` (line 23): the same
    meaning. "Drafted work is verified only against an unchanged task"
    applies to drafted work that survives the stop (a unit that returned
    before it); a stopped unit's drafted entry is kept, superseded, and
    never verified, since its edits are gone.
  - Bring into agreement: D12 (mapping line 144), the R151/R132 stop row
    (line 124), H-I3, the evidence template's stopped-unit line
    (`W/drafts/templates/change-ledger/evidence.md`), `for-owner.md` D12
    (line 47), Q4's Applied line (line 71) and the Owner answers summary
    4 (line 176; keep the quoted owner messages and the bracketed
    record of what the owner was told unchanged), HANDOFF items 9 and 31,
    and STATUS lines 361-362.
- **CR2 and A3.** In `W/conversion/execute/for-owner.md`:
  - the introduction (line 14): Q3 was answered by approving the
    orchestrator's record as written, not in the owner's own wording;
  - A3 (line 53): confirmed by the owner on 2026-11-09 in Change Review
    round 1 (`C/findings.md`, Owner decision); then "Nothing on this
    sheet waits for a decision" is true; keep it;
  - add the Change Review round 1 answers (A3 and OA1) under **Owner
    answers**, with the owner's words as quoted above.
  - `W/drafts/execute.md` line 72, the drafted 2026-10-26 Note: remove
    only the sentence "Open for the execute workflow's pass 0 (owner
    2026-10-26, AU17): a re-entry step … the completion marks are this
    action's)."; keep the rest of the Note. The drafting note (line 74)
    says the owner confirmed A3 on 2026-11-09 and the sentence was
    removed; the K card keeps it until A4b adopts the draft.
  - HANDOFF item 31 and STATUS's execute row and Next step: A3 confirmed.
- **CR3.** `W/conversion/execute/progress.md`: add S1's pass 0 commit
  `2b8b0b5a` to the pass 0 row. The closing commits stay listed in
  `evidence.md` only (Stage 2 limitation).
- **CR4.**
  - `W/drafts/execute.mapping.md` introduction: "R436–R438" becomes
    "R436–R439".
  - Mapping Open questions (lines 151, 153): give the two C1 tooling
    questions labels not already used (for example `T1`, `T2`) and update
    every reference to them in W and C.
  - STATUS line 62: name the 59 held rows by ledger (planning 1, frame
    27, change 27, review 4).
  - `W/conversion/execute/distillation.md` under "Awaiting the owner"
    (line 352): one line saying the owner stop and the Owner answers in
    `for-owner.md` supersede this section.
  - Not changed: `delegate-tasks`' text (the owner's approved Q3 record,
    word for word).
- **OA1.** `W/drafts/execute.mapping.md` H-R4 (line 62):
  - in the placement column, add that the rule also applies when a route
    starts another action in a fresh session and that session stops or
    is lost without returning (the planner starting `change.execute` is
    the named case), next to the delegate steps already listed;
  - in the held text, add as item 4, verbatim and attributed (owner,
    2026-11-09, Change Review round 1): "Any session that is lost mid way
    and doesn't report back should be examined so we don't lose work".
    State in the same item, without other new wording, that it covers
    the planner starting `change.execute` as well as `execute.worker` and
    the research workers;
  - note on D11 that A4b places this part for route-started sessions,
    possibly outside `work.delegation`.
- **Preserved:** everything else in the delivery.
- **Checks after:** `W/bin/check-mapping.mjs` normal and strict: planning
  7/7, frame 11/11, change 0/0, review 0/0, execute 0/0; `git diff --quiet
  d4fadebb -- openspec-kit2/` exit 0; `check-framework.mjs` 41 `ok`;
  `check-server.mjs` 0 problems, 6 draft actions; `openspec validate
  --strict`; whitespace against the merge base; a grep that no "worktree
  at its last commit" sentence remains; a fresh pre-integration check
  recorded in `evidence.md` (log outside the repository); a new
  `evidence.md` section "Change Review round 1 corrections" listing each
  item, its files and the checks. Commit with the `execute:` prefix and
  return to this planner with `start --entry osgk-change-review`.

## Change Review round 2

### Preflight

- **Entry:** automatic, the Change Execute correction return (checkpoint
  `c727d0bf`, `execute:`, from `60fd04f3`). Provenance: `automatic`.
- **Placement:** branch `change/draft-execute-workflow`, merge base
  `d4fadebb`, tip `c727d0bf`, worktree clean; this planner session.
- **Diagnostics:** `openspec instructions apply` 19 of 19; `openspec
  validate --strict` valid; `git diff --check d4fadebb c727d0bf` clean.
- **Pre-integration record:** `pass`, tree `279e8393`;
  `matchesCheckpoint(279e8393…, c727d0bf…, {change})` returns `true`.
  `openspec-kit2/` and `.osgk/` unchanged from base.
- **Count and coverage:** round 2 of the first count; coverage `bounded`
  (a returned review correction); rigor Focused. Stage 1 context-
  integrated, in this session; no helper call.

### Stage 1 (context-integrated)

Read the diff `60fd04f3..c727d0bf` (10 files) against the round 1
correction handoff.

- **CR1.** H-K13, `are-the-tasks-done` (line 23), D12, H-I3, the R151/R132
  stop row, the evidence template, `for-owner.md` D12 and Q4's Applied
  line now say the stop discards only the stopped units' own uncommitted
  edits; the delivered work, ticks and evidence entries stay for the
  transition commit; a stopped unit's drafted entry is kept, superseded and
  never verified; drafted work that survived the stop is verified only
  against an unchanged task. This agrees with K's one-commit invariant,
  A1a's `execution-stop` and what the owner was told at Q4. The same
  sentence in the execute ledger's R64d and R151 Notes was corrected too
  (inside the Boundaries). The remaining "at its last commit" wording is
  in historical records of what R1, R2 and the audit did (`progress.md`
  lines 134 and 147, `for-owner.md` line 70, `audit.md` line 244); the
  first three point to CR1. Resolved.
- **CR2 and A3.** The introduction attributes Q3 correctly and records A3
  as confirmed; "Nothing on this sheet waits for a decision" is now true;
  A3 is marked confirmed; the round 1 answers are under Owner answers; the
  drafted Note drops only the open sentence and the drafting note says why.
  Resolved.
- **CR3.** `2b8b0b5a` is in `progress.md`'s pass 0 row. Resolved; the
  closing-commit limitation stands as recorded in round 1.
- **CR4.** R436–R439; tooling questions T1 and T2 matching `for-owner.md`;
  STATUS's 59 rows by ledger; the superseded line in `distillation.md`;
  `delegate-tasks` unchanged. Resolved.
- **OA1.** H-R4's placement column adds route-started sessions with the
  planner starting `change.execute` named; item 4 quotes the owner
  verbatim and adds only the coverage sentence the handoff asked for; D11
  notes that A4b places this part. Resolved.
- **Checks rerun here:** `check-mapping.mjs` planning 7/7, frame 11/11,
  change 0/0, review 0/0, execute 0/0; `check-framework.mjs` 41 `ok`;
  `check-server.mjs` `/api/drafts` 6 actions, 0 problems.
- No new finding.

### Stage 2 (presiding planner)

- **Findings:** CR1 to CR4 and OA1 resolved as dispositioned; no new
  item.
- **Nonblocking note:** `audit.md` line 244 (AF-6's remediation line)
  keeps R2's reset wording without a CR1 pointer. It is S3's historical
  audit record; `for-owner.md`, which Human Acceptance 1 reads, carries
  the correction.
- **Outcome:** the drafts of `change.execute` and `execute.worker`, their
  mapping, the held items for A4b and the owner sheet deliver item A1b's
  confirmed outcome: the execute workflow drafted from the kit and the
  owner's decisions, every held row placed, and nothing under K changed.
  Automated Evidence 1 to 8: supported (Execute's records, rechecked here
  for the counts, K, validation, whitespace and the pre-integration
  record). Automated Evidence 9 stays Change Complete's.
- **Result:** stable at `c727d0bf`. Ready for Human Acceptance 1.

## Change Review count 2, round 1 (owner feedback)

### Preflight

- **Entry:** owner feedback on completed delivery after round 2 (stable at
  `2bf9d876`), given to the Change Execute session and returned here by
  it with no edits. Provenance: `human`. Owner's words, exact: "It's a
  genrnal rule applies to isolated reviewers as well. It's part of
  recovery."
- **Placement:** branch `change/draft-execute-workflow`, merge base
  `d4fadebb`, tip `2bf9d876`, worktree clean; this planner session.
- **Count and coverage:** owner direction after control returned starts a
  new count: round 1 of count 2. The feedback enters Stage 2 directly; a
  correction from it is `bounded`.

### Stage 2 (presiding planner)

| Label | Disposition | Class and reach | Evidence |
|---|---|---|---|
| OF1 | Accept as owner direction. Two parts. (1) Isolated reviewers: H-R4 item 1 already says "execution, review and any other delegated work", and the placement names the review drafts' delegate steps, but item 4's coverage sentence names only the planner starting `change.execute`, `execute.worker` and the research workers; an isolated reviewer (`review.worker`, `W/drafts/review.md` line 163; the isolated Stage 1 reviewer) is not named. (2) "Part of recovery": H-R4 is held for `work.delegation` and D11 leaves the route-started part's home open, while K's `recovery.bounded` (draft, `framework.md` line 1757) covers failing attempts and a worker returning its blocker but no session that stops or is lost without returning. The owner's direction settles the home: the stopped-session rule is part of recovery. Remedy: H-R4 is retargeted to `recovery.bounded`, item 4 names isolated reviewers, and D11, STATUS and the owner sheet say so. No plan change: the plan holds additions as named items for A4b, and which rule holds this one is the owner's decision recorded here. | owner direction; delivery | `W/drafts/execute.mapping.md` H-R4 (line 62), D11 (line 143); `framework.md` `recovery.bounded`, `work.delegation`; STATUS line 359 |

- **Roadmap:** none.
- **Correction route:** the round 1 route the owner approved ("That's ok
  sounds good"): a new Change Execute session (worker role,
  `claude-bridge/claude-opus-5-5` high) makes the correction itself,
  launching no sitting, then returns here for a bounded round 2 of this
  count. The owner's feedback is the direction for the content.
- **Acceptance:** not ready; Human Acceptance 1 waits for round 2.

### Correction handoff to Change Execute

Delivery baseline `2bf9d876` (delivery `c727d0bf`); this entry.
Implementation-only; no plan, task file, design or proposal changes; no
edit under `openspec-kit2/`.

- **H-R4** (`W/drafts/execute.mapping.md` line 62):
  - Target column: rule `recovery.bounded` (draft), not `work.delegation`
    (owner, 2026-11-09, count 2 round 1, OF1: "It's part of recovery.").
    Placement: a paragraph on a session that stops or is lost without
    returning, after "How to escalate"; it applies to every session one
    action or step starts: delegated workers (`execute.worker`, the
    research workers, the review drafts' delegate steps), isolated
    reviewers (`review.worker`) and sessions a route starts (the planner
    starting `change.execute`). `work.delegation` gains nothing; A4b may
    link it.
  - Held text: keep items 1 to 4 word for word. Extend only item 4's
    coverage sentence to name isolated reviewers: "This covers the
    planner starting `change.execute`, `execute.worker`, the research
    workers and isolated reviewers." Add after item 4, attributed (owner,
    2026-11-09, Change Review count 2 round 1, OF1), the owner's words
    verbatim: "It's a genrnal rule applies to isolated reviewers as well.
    It's part of recovery." (typing slip kept, marked `[sic]`).
- **D11** (line 143): the general rule is held for `recovery.bounded`
  (OF1), not `work.delegation`; replace the note that A4b places the
  route-started part "possibly outside `work.delegation`" with the
  owner's placement; A4b applies it to every delegating and isolating
  action, the review drafts included.
- **Other references:** STATUS line 359 and any other W or C current-state
  line naming H-R4 as `work.delegation`'s addition. Keep historical lines
  (the owner's approved Q3 record at `for-owner.md` line 149 and the
  quoted messages) unchanged.
- **Owner sheet:** add under **Owner answers** a "Change Review count 2,
  round 1" entry with the owner's words and what was applied; update D11's
  line (line 46) and Q3's Applied line (line 67) where they name
  `work.delegation` as the rule's home.
- **Not changed:** `delegate-tasks`' text (the owner's Q3 record word for
  word); `drafts/execute.md` line 34's `Ref: rules work.delegation`
  (it refers to the delegation rule the step follows, not to H-R4).
- **Checks after:** as round 1's correction: `check-mapping.mjs` planning
  7/7, frame 11/11, change 0/0, review 0/0, execute 0/0; K unchanged;
  `check-framework.mjs` 41 `ok`; `check-server.mjs` 0 problems, 6 draft
  actions; `openspec validate --strict`; whitespace against the merge
  base; a fresh pre-integration check (log outside the repository);
  `evidence.md` section "Change Review count 2 round 1 correction".
  Commit with the `execute:` prefix and return with `start --entry
  osgk-change-review`.

## Change Review count 2, round 2

### Preflight

- **Entry:** automatic, the Change Execute correction return (checkpoint
  `3e0cf09e`, `execute:`, from `740a2787`). Provenance: `automatic`.
- **Placement:** branch `change/draft-execute-workflow`, merge base
  `d4fadebb`, tip `3e0cf09e`, worktree clean; this planner session.
- **Pre-integration record:** `pass`, tree `a9040cf9`;
  `matchesCheckpoint(a9040cf9…, 3e0cf09e…, {change})` returns `true`.
  `openspec-kit2/` and `.osgk/` unchanged from base; whitespace against
  the merge base clean.
- **Count and coverage:** round 2 of count 2; `bounded`; Stage 1
  context-integrated, no helper call.

### Stage 1 (context-integrated)

Read the diff `740a2787..3e0cf09e` (8 files) against the count 2 round 1
handoff.

- H-R4 targets `recovery.bounded` (draft), with the paragraph "When a
  session stops or is lost." after "How to escalate". It applies to
  delegated workers, isolated reviewers (`review.worker`) and
  route-started sessions; `work.delegation` gains nothing. Items 1 to 3
  are unchanged; item 4's coverage sentence names isolated reviewers;
  item 5 quotes the owner verbatim with `[sic]`.
- D11, the `drafts/execute.md` introduction and drafting note, STATUS,
  `distillation.md` G5 and D11, the R436 Note, `progress.md` and
  `for-owner.md` (D11, Q3's Applied line, the new Owner answers entry)
  agree. The historical records and `delegate-tasks` are unchanged.
- Checks rerun here: `check-mapping.mjs` planning 7/7, frame 11/11,
  change 0/0, review 0/0, execute 0/0; `check-framework.mjs` 41 `ok`;
  `check-server.mjs` `/api/drafts` 6 actions, 0 problems; `openspec
  validate --strict` valid.
- No new finding.

### Stage 2 (presiding planner)

- **Findings:** OF1 resolved as dispositioned; no new item.
- **Outcome:** unchanged from count 1 round 2. Automated Evidence 1 to 8
  supported; Automated Evidence 9 stays Change Complete's.
- **Result:** stable at `3e0cf09e`. Ready for Human Acceptance 1.

## Change Review count 3, round 1 (owner direction)

### Preflight

- **Entry:** owner questions and direction after count 2 round 2 (stable
  at `0b8c9b71`), while Human Acceptance 1 was pending. Provenance:
  `human`. The owner's words, exact (typing slips kept):
  1. "Can u walk em through how the execute action works . How does it
     decide to do in context or delegated ? I see each option is a
     separate step but how does the agent know which step to follow"
  2. "Yeah, I'm wondering if delegate, if it's always delegating, because
     isn't it the work is always done by the executor? It's just a
     question of whether it's fresh context or in context. And then I'm
     wondering if identifying. The next task includes a decision that it
     has to record about whether it's going to be in context or fresh
     context. And then the delegation. it takes that input and it invokes
     the delegated worker either in whatever context condition is was
     decided. And I'm wondering if that can be tightened up a little bit.
     And I'm also wondering whether, because I currently use the
     executor, I use Sonnet 1.5.5 low for execution in my current kit
     with the delegated isolated context. I am hoping that I can actually
     delegate that to like an haiku level model sometimes. So I'm curious
     if you can comment on that."
  3. "But I'm also wondering, so is the execute action itself should also
     be fresh context, but it just maintains one. Context window
     throughout the action, throughout the tasks until it's blocked. In
     that it delegates the worker, receives The work, evaluates it, and
     then assesses the next step, and then delegates again. So, but I
     think that's also fresh context, correct? And then should the
     planner decide whether the tasks belong should be delegated in a
     fresh context or not? Is that more planning level work? And
     likewise, should the planner decide what model If I could have a
     several levels of executor, could the planner decide that somehow?"
  4. "Is model and reasoning one dimension to choose from or are there
     different factors tagt influence reasoning level choice … like would
     there be value in having light low , light high, worker low , owner
     high etc"
  5. The approval of the four points below: "Agree. Except fable should
     be an option for extremely complex , ambiguous work requiring
     extraordinary discernment and judgment and nuance"
- **Placement:** branch `change/draft-execute-workflow`, merge base
  `d4fadebb`, tip `0b8c9b71`, worktree clean; this planner session.
- **Count and coverage:** owner direction after control returned starts a
  new count: round 1 of count 3. It enters Stage 2 directly; a correction
  from it is `bounded`.

### Stage 2 (presiding planner)

| Label | Disposition | Class and reach | Evidence |
|---|---|---|---|
| OF2 | Accept as owner direction for A4b and C1, recorded, not applied. The planner's answers found: (a) `do-here` and `delegate-tasks` both run on every pass, each on the units `next-tasks` gave it, but neither step says so and the schema links no option to a step; the loop back to `next-tasks` is a sentence; (b) K contradicts itself on the orchestrator's context: the card (`framework.md` `change.execute`, M14) says `Context: same`, `Profile: planner`, while `docs/context-transitions.md` row 11 says "Plan accepted → Execute: fresh executor session"; the draft followed the card; (c) a per-unit context chosen by `next-tasks` cannot be passed today, since a contingent `Context` reads only a field an earlier action committed (schema §6a); (d) K's principle 13 says the invoking action decides the next one's context and model. The owner approved four points (below), with Fable added. Remedy: record them in the mapping's Open questions and the owner sheet; the drafts' steps, K and `model-roles` are unchanged, since applying them needs schema and `model-roles` changes that A4b and C1 own. No plan change: the plan holds additions as named items for A4b. | owner direction; delivery (record only) | `W/drafts/execute.md` steps 3 to 6; `framework.md` `change.execute` Context; `K/docs/context-transitions.md` rows 11 and 12; `K/schema/action-schema.md` §3 (delegate), §6a; `K/docs/principles.md` 13 |

The four points the owner approved, with the owner's amendment:

1. **Execute runs fresh.** One orchestrator context per entry: it
   delegates, receives, verifies, decides the next units and delegates
   again, until the tasks are done or the action is blocked; after a stop
   and a revised plan it starts fresh again. This settles the conflict
   between K's card (`Context: same`, planner) and K's transitions table
   (row 11, fresh). Its profile stays strong enough to verify the work.
2. **One delegate step.** The work is always `execute.worker`'s; one
   delegate step invokes it for every unit, in the context the plan set
   (in context, or a fresh worker, several in parallel when independent),
   replacing the `do-here` and `delegate-tasks` pair; `verify-units`
   checks every unit the same way, and the stopped-session rule (H-R4)
   covers every unit. Needs a schema rule (C1): a delegate step may set
   each unit's `Context` from the plan or from its own deciding step. The
   same change applies to `idea.research`'s `conduct-here` and
   `delegate-research`.
3. **The plan sets each task's context and executor level.** Planning
   work, under principle 13: `change.write` marks each task or group with
   its context and level, Plan Review checks the marks, and the owner's
   execution approval covers them. The orchestrator follows them and
   changes one only to recover from a failure, recording why, never to a
   cheaper choice than the plan's. "In context" means the orchestrator's
   model, so it is kept for tiny tasks.
4. **Executor levels are a short ladder of named model and reasoning
   pairs**, mapped per host in `model-roles`; the plan names a level per
   task, escalation moves one rung once under `recovery.bounded`, and a
   Haiku trial (rework rate and weighted cost against the standard level)
   settles the light level before it becomes a default. The example
   ladder for this host: light (Haiku 5.5, low or medium) for mechanical
   tasks with a written expected result; standard (Sonnet 5.5 low, the
   worker today) for ordinary, clearly specified implementation; careful
   (Sonnet 5.5 high, or Opus 5.5 low) for many connected steps, diagnosis
   or judgement-heavy documents; strong (Opus 5.5 medium or high) for
   orchestration, verification and anything close to design. **Owner's
   amendment:** Fable (Fable 5.1) is a level above strong, for extremely
   complex, ambiguous work requiring extraordinary discernment, judgement
   and nuance. Open for C1: whether escalation may reach it or only the
   plan names it.

- **Roadmap:** none now. A4b applies points 1 to 3 to the drafts at
  adoption; C1 owns the schema rule (point 2) and the `model-roles` levels
  (point 4). The light level is also a feature for the current kit, to be
  captured separately as an improvement after completion (the planner's
  recommendation; not yet approved).
- **Correction route:** the round 1 route the owner approved ("That's ok
  sounds good"), as in count 2: a new Change Execute session (worker role,
  `claude-bridge/claude-opus-5-5` high) records the direction, launching
  no sitting, then returns here for a bounded round 2 of this count.
- **Acceptance:** not ready; Human Acceptance 1 waits for round 2.

### Correction handoff to Change Execute

Delivery baseline `0b8c9b71` (delivery `3e0cf09e`); this entry.
Record-only and implementation-only: no plan, task file, design or
proposal change; no edit under `openspec-kit2/`; no change to the drafted
steps in `W/drafts/execute.md` or to `model-roles`.

- **`W/drafts/execute.mapping.md`, Open questions:** add **Q7 (owner;
  A4b and C1)**, attributed (owner, 2026-11-09, Change Review count 3
  round 1, OF2), holding the four points above and the owner's amendment
  in substance, with the approval quoted verbatim ("Agree. Except fable
  should be an option for extremely complex , ambiguous work requiring
  extraordinary discernment and judgment and nuance", typing slips kept,
  marked `[sic]`). Name its owners: A4b (points 1 to 3 at adoption, and
  the same pair in `idea.research`), C1 (the schema rule of point 2; the
  plan's marks in the tasks template, H-T3; the `model-roles` levels of
  point 4). Point to `findings.md` count 3 for the owner's full words.
- **D1** (line 133): one sentence at the end: the owner has since
  directed that the pair become one delegate step (Q7, point 2), for A4b
  and C1; the draft keeps the pair until the schema rule exists.
- **`change.execute` Context row** (mapping line 10): add to its note that
  the card's `same` conflicts with K's transitions table row 11 and the
  owner directed fresh (Q7, point 1), for A4b.
- **Owner sheet** (`W/conversion/execute/for-owner.md`, Owner answers):
  add a "Change Review count 3, round 1 (2026-11-09)" entry in the form
  of count 2's: the approval words verbatim, then the four points in
  plain words and what was applied (recorded as Q7; nothing in the
  drafts' steps changed).
- **STATUS** (`W/STATUS.md`): one line beside the A1b held-items line
  (about line 381) naming Q7 and its owners.
- **Checks after:** as count 2's correction: `check-mapping.mjs` planning
  7/7, frame 11/11, change 0/0, review 0/0, execute 0/0; K unchanged;
  `check-framework.mjs` 41 `ok`; `check-server.mjs` 0 problems, 6 draft
  actions; `openspec validate --strict`; whitespace against the merge
  base; a fresh pre-integration check (log outside the repository);
  `evidence.md` section "Change Review count 3 round 1 correction".
  Commit with the `execute:` prefix and return with `start --entry
  osgk-change-review`.

## Change Review count 3, round 2

### Preflight

- **Entry:** automatic, the Change Execute correction return (session
  `b7c2a827`, checkpoint `cdc4a23a`, `execute:`, from `0640da37`).
  Provenance: `automatic`.
- **Placement:** branch `change/draft-execute-workflow`, merge base
  `d4fadebb`, tip `cdc4a23a`, worktree clean; this planner session.
- **Pre-integration record:** `pass`, tree `05f88586` (556 tests, 554
  pass, 2 skipped; log outside the repository);
  `matchesCheckpoint(05f88586…, cdc4a23a…, {change})` returns `true`.
  `openspec-kit2/` and `.osgk/` unchanged from base; whitespace against
  the merge base clean.
- **Count and coverage:** round 2 of count 3; `bounded`; Stage 1
  context-integrated, no helper call.

### Stage 1 (context-integrated)

Read the diff `0640da37..cdc4a23a` (4 files) against the count 3 round 1
handoff.

- `drafts/execute.mapping.md`: Q7 (owner; A4b and C1) holds the four
  points and the Fable amendment as dispositioned, the approval verbatim
  with `[sic]` marks, the pointer to this file for the full words, and
  the owners (A4b points 1 to 3 and `idea.research`; C1 the schema rule,
  the tasks template marks and the `model-roles` levels). D1's closing
  sentence and the `change.execute` Context row note (K transitions row
  11) are as briefed.
- `for-owner.md`: the count 3 entry quotes the approval exactly, states
  the four points plainly and what was applied. STATUS: one Q7 line after
  the held-items line.
- No drafted step, no K file, no `model-roles`, no plan, task, design or
  proposal file changed.
- Checks rerun here: `check-mapping.mjs` planning 7/7, frame 11/11,
  change 0/0, review 0/0, execute 0/0; `check-framework.mjs` 41 `ok`;
  `check-server.mjs` `/api/drafts` 6 actions, 0 problems; `openspec
  validate --strict` valid.
- No new finding.

### Stage 2 (presiding planner)

- **Findings:** OF2 resolved as dispositioned; no new item.
- **Outcome:** unchanged from count 1 round 2. Automated Evidence 1 to 8
  supported; Automated Evidence 9 stays Change Complete's.
- **Result:** stable at `cdc4a23a`. Ready for Human Acceptance 1.

## Human Acceptance 1 and completion approval (2026-11-09)

- **Presented:** after count 3 round 2 (stable at `cdc4a23a`, record
  `8776f50f`), at the owner's request ("Walk me through the exact times
  you need my judgment on … excerpt the relevent information"), with the
  drafts' exact text for the three named points: item 9's verify-not-redo
  and item 31's revised-plan re-entry with the audit's labelled
  constructed case (audit §10); the `verify-units` fold in the evidence
  template and example; the documentation-family criteria in
  `verify-units` and the mapping's four scenarios. The owner was told
  that accepting also approves completion.
- **Owner's words, exact:** "That all sounds good . I think the feedback
  will come in actual live testing"
- **Human Acceptance 1:** accepted by the owner on the excerpts presented
  (not waived, not delegated). The owner's expectation that feedback will
  come from live use matches the proposal's pending real-use proof (A4b's
  adoption, C1's renderer and C2's grouped view); nothing is added to
  this change.
- **Completion:** approved by the same words, as presented. Change
  Complete runs in a new session, role `completer` from the change
  overlay (`claude-bridge/claude-opus-5-5` medium), and records Automated
  Evidence 9 (the cost record) before the archive.
