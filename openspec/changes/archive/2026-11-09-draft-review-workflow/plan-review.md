# Plan Review: draft-review-workflow

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate (checkpoint `27ed7f14`,
  `initiate: draft-review-workflow first plan`).
- **Placement:** branch `change/draft-review-workflow`, base `9fd9aedd`
  (merge base with `main`, equal to `main`), tip `27ed7f14`, worktree clean,
  `PASEO_AGENT_CWD` is this worktree.
- **Readiness:** `openspec status` reports `isPlanningComplete: true`
  (proposal, design and tasks done; specs skipped). `skip_specs: true`, no
  delta files. `openspec validate --strict` passes. Automated Evidence 1 to
  7 and Human Acceptance 1 are present.
- **Practice archive:** `passed`; no paths; no whitespace findings.
- **Count:** round 1 of the current count.
- **Coverage and rigor:** `new`; Focused. The drafts are non-normative
  workspace text and reversible. The material risks are bounded: the
  sitting dispatch, the boundary on kit text and the coverage of the named
  items. There is no runtime, permission or distributed-kit effect.
- **Stage 1:** isolated and read-only, from the plan-reviewer role in the
  change overlay.

### Stage 1 (isolated)

- **Session:** `paseo-session: contained (pi-reviewer)`,
  `9f0252c6-829d-492f-acf0-8ece965876c3`.
- **Selection:** role `plan-reviewer`, tier default, source `model-role`,
  layer `change`. Requested and observed: `pi-reviewer`,
  `claude-bridge/claude-opus-5-5`, thinking `medium`.
- **Helper result:** completed with an `intake` line; cleanup done;
  repository post-check completed. The post-check cannot detect pushes,
  writes outside the worktree, or changes to other branches, worktrees or
  the stash.
- **Usability:** usable; the result is unflagged.
- **Result:** seven Review Findings (RF1 to RF7), no Feedback Items. The
  full text was the helper output, kept at `/tmp/pr1-review.md` for this
  session only. The summaries below are the record.
- **Reviewer limitations:** it ran no commands, so the base counts (D6),
  the drift hunk, the model list and validation were unverified by it. It
  did not read the host model file, the full mapping brief, the earlier
  distillations or the documentation-family regression scenarios. It relied
  on the proposal's account of the owner's words.

### Stage 2 (presiding planner)

Each finding was checked against the files before it was disposed.

| Label | Finding | Planner check | Disposition | Class |
|---|---|---|---|---|
| RF1 | The plan edits `K/templates/change-ledger/review.md` and adds `disposition.md` in place, ahead of A4b; the adopted `change-ledger` item (Properties without `of`, the Write rule's "once `review.dispose` has decided" reading, no disposition entry) would contradict them. | Confirmed: `framework.md:2214`, `2228-2229`. Worse than reported: mapping brief §12 forbids sittings modifying the kit, and its 2026-10-25 note lets the distiller edit templates only for an owner decision made in the sitting. The confirmed meaning says sittings never modify kit normative text. | Accept. Template changes are drafted whole under `W/drafts/templates/<record>/<entry>.md` (the server reads only top-level `drafts/*.md`, so these are not parsed as actions). Each is a held item in `W/drafts/review.mapping.md`, with the matching `change-ledger` and `idea-ledger` Properties, Write-rule and Entries text, for A4b to adopt. No sitting writes under `openspec-kit2/`. A new check: `git diff --quiet 9fd9aedd -- openspec-kit2/` after every sitting. | correction restoring confirmed meaning |
| RF2 | `review.dispose` records to both ledgers; the plan handles only the change ledger, keeps the idea-ledger copy of the item-11 sentence, and models the new template on the idea-ledger outcome disposition, colliding names. | Confirmed: `framework.md:877-879`, the routes setting `idea-ledger` lines; `templates/idea-ledger/review.md:32` holds the same sentence; `idea-ledger` › disposition is an outcome (withdrawn, became, absorbed, realized). | Accept. Item 11's fix is drafted for both review templates. S2 decides, for each layer, where `review.dispose`'s disposition record is written and what the entry is called, names the collision with `idea-ledger` › disposition and does not model on it. If the choice needs the owner, it goes to the for-owner sheet. Automated Evidence 5's check for the old sentence covers both drafted templates. | correction within protected meaning (item 11, 14, 30 intent) |
| RF3 | D3 says every registered review source is already in the review set; the register names sources "Not in any source set" for A1a's pass 0, and S1 has no permitted way to add them. | Confirmed, and two entries, not one: `2026-10-29-recoverable-session-handoff-interruption` (the Pi extension's rule that a native Bash timeout is not an owner interruption, `agent-action-runtime` spec) and `2026-10-31-check-integration-before-archive` (Change Review may enter an archived change on its own branch, `agent-action-runtime` spec, `targets.mjs`). The roadmap Boundaries say pass 0 takes A0's held entries. | Accept. Correct D3. S1 adds each register-named source outside the six files to `sources.txt` with a reason comment naming the register entry, or names in that entry's Note the workflow that takes it. | correction within protected meaning |
| RF4 | The documentation-family enforcement criterion the roadmap places in A1a (review compares delivered documents with the plan) is missing. | Confirmed: `roadmap.md:321`; the archived packet's disposition, Part 5; `W/docs/upcoming-tasks.md` D5. | Accept as an authority record, not a scope change. The authority is the roadmap's A1a assignment, which the confirmed outcome realizes. It is added to what the drafts must settle, with a locator in Automated Evidence 5. S2 reads the packet's four regression scenarios; S3 checks `review.delivery` against them. Human Acceptance 1 names it so the owner sees it. | correction within protected meaning, disclosed |
| RF5 | Item 7 is narrowed to review lines; the disposition entry created here gets no reference to what it disposes. | Confirmed: HANDOFF item 7 names "finding and disposition" among the pairs; C2 waits on the shape A1a sets. | Accept. The drafted disposition template and its held entry text name the review entries and lines they dispose (and, for a blocker `review.dispose` decides, the blocker). The plan states the other pairs left to later items: the execute blocker and its decision (A1b), acceptance reading evidence per done item (A1c), and report supersession with the grouped view (C2; the research report is already adopted). | correction within protected meaning (item 7) |
| RF6 | Template edits are not checked against adopted cards until task 7.2, where a failure has no remediation path. | Confirmed: `check-framework.mjs:114-160` reads `K/templates/`. After RF1 no sitting writes there, so the risk becomes an accidental write. | Accept, narrowed. The orchestrator's completion check after S1, S2, S3 and each remediation sitting runs the `openspec-kit2/` diff check, `check-framework.mjs` (exit 0, 41 `ok`) and `check-server.mjs` (0 problems). A failure stops the run under D5. | correction to test method and order |
| RF7 | The verbatim-task-text requirement is recorded as "waived" though it can be met; `--approval-source plan-approval` is not a value the standard defines; nothing makes the Plan Review presentation show the five files. | Confirmed: `governed-work` spec, requirement "Work transitions launch with owner-approved task text"; `harness-workspaces.md:422` defines `plan-confirmation` for the plan's confirmed execution authority. | Accept. Plan Review's return presents the five task files at the reviewed commit; the owner's execution yes approves them verbatim, so that requirement is recorded as passed, citing the commit and the files. What the owner waived is a separate ask before each launch, including the model pair ask; that stays "waived", with the owner's words. The launch uses `--approval-source plan-confirmation`. | correction within protected meaning (record and presentation) |

- **Roadmap:** no roadmap consequence. RF4 realizes an assignment the
  roadmap already makes.
- **Owner:** no owner decision is required now. The owner's execution yes
  comes at the stable return, with RF2's two-layer template fix, RF4's
  criterion and RF7's recording disclosed there and in Human Acceptance 1.
- **Route:** Change Update in this session. Expected coverage is `bounded`
  (no correction replaces the result or its framing), so round 2 is a
  context-integrated Stage 1.

**Correction packet.**

- **Base:** `9fd9aedd`. **Reviewed checkpoint:** `27ed7f14` (preserved).
- **Changed paths:** this change's `proposal.md`, `design.md`, `tasks.md`,
  `sittings/s1-converter.md`, `sittings/s2-distiller.md`,
  `sittings/s3-audit.md`, `sittings/r1-audit-remediation.md`,
  `sittings/r2-owner-answers.md` and `plan-review.md`.
- **Preserved:** the outcome and the confirmed items; the no-adoption
  boundary (now stricter: nothing under `openspec-kit2/`); the sittings,
  their order and models (D1); the stops (D5) apart from the added checks;
  the base counts (D6); Automated Evidence 1 to 4, 6 and 7 apart from the
  added checks; `skip_specs: true`; the overlay.

### Change Update (this session)

- **Applied:** RF1 to RF7 as dispositioned, in `proposal.md` (What
  Changes, Origin, Boundaries, Impact, Automated Evidence 3 and 5, Human
  Acceptance 1), `design.md` (Goals, D2 approval, launch command and step
  5, D3, D4, D5, Risks, DP-3), `tasks.md` (new 1.3; 2.2, 3.2, 7.1, 7.2) and
  all five task files (Governance bullet and the `openspec-kit2/` limit in
  each; S1 pass 0 and register Notes; S2 reading, pass 4a, pass 4b and
  permissions; S3 reading and audit part 6; R1 and R2 permissions).
- **`skip_specs`:** kept (`true` before and after). The corrected plan
  still changes no accepted behaviour contract; its writes narrowed to the
  conversion workspace and this change folder.
- **Proof:** Automated Evidence 3 gains the `openspec-kit2/` diff check;
  Automated Evidence 5 gains the documentation-family locator and both
  drafted review templates; the others are preserved. Human Acceptance 1
  names three points for the owner.
- **Validation:** `openspec validate draft-review-workflow --strict`
  passes.

## Round 2

### Preflight

- **Entry:** automatic, the Change Update return from round 1 (checkpoint
  `263a2960`, `update: draft-review-workflow plan review round 1
  corrections (RF1-RF7)`; predecessor `27ed7f14`, preserved).
- **Placement:** branch `change/draft-review-workflow`, base `9fd9aedd`,
  tip `263a2960`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; `openspec validate --strict`
  passes.
- **Practice archive:** `passed`; no paths; no whitespace findings.
- **Count:** round 2 of the current count.
- **Coverage and rigor:** `bounded` (the corrections replace neither the
  result nor its framing); Focused, as in round 1.
- **Stage 1:** context-integrated, in this session. No helper call.

### Stage 1 (context-integrated)

Inspected the corrected surfaces against the checker and server code at
`9fd9aedd`: `W/bin/check-mapping.mjs` (lines 60-75, 140-155),
`K/bin/lib/framework.mjs` `check()` (lines 264-360) and
`K/bin/framework-server.mjs` (`readTemplates`, `/api/drafts`).

- **PR2-1.** RF1 moved templates to `W/drafts/templates/`, and D4 says
  adopted items are "not edited and not copied whole", with additions as
  held text in the mapping. But `review.dispose`'s draft must record to,
  or produce, the new disposition entry. `check-mapping` runs `check()`
  over the drafts merged with `framework.md`, and `check()` reports
  "record … is not an entry in the catalogue" (`framework.mjs:281,301`)
  for an entry that exists only as held text. `/api/drafts` also reports a
  drafted entry whose Template path is not inside `openspec-kit2/` as
  "not found". Either way the review checker or `check-server` is
  non-zero, which D5 makes a stop. The plan gives S2 no permitted way
  through. Confidence high. Precedent: the change workflow's drafts
  carried the whole `change` Information item beside planning's
  (`W/history/adopted-drafts/change.md`), and the server shows a drafted
  item beside the `framework.md` item of the same id. `check()` does not
  require an entry to have a Template.
- Nothing else found. The round 1 corrections are coherent across the
  proposal, design, tasks and task files; no stale `plan-approval`,
  K-template write or old waiver wording remains.

### Stage 2 (presiding planner)

| Label | Disposition | Class |
|---|---|---|
| PR2-1 | Accept. D4 and S2 gain one exception: an adopted Information item that a drafted step, record or route must resolve against (a new entry or property) is drafted whole in `W/drafts/review.md` under its own id, with the addition merged in place. Its new entry carries no Template field while its template is drafted under `W/drafts/templates/`. The mapping's held item names exactly what differs from `framework.md`, and the Template field A4b adds when it moves the template into K. Every other addition stays held text in the mapping. The audit (S3 part 2) checks each whole-drafted item against `framework.md` for differences the mapping does not name. | correction within protected meaning (method realization) |

- **Roadmap:** none. **Owner:** no decision needed; the drafted item is
  still a draft for A4b.
- **Route:** Change Update in this session; expected coverage `bounded`;
  round 3 context-integrated. This is the count's one exposed-defect
  batch.

**Correction packet.** Base `9fd9aedd`; reviewed checkpoint `263a2960`
(preserved). Changed paths: `design.md` (D4), `sittings/s2-distiller.md`
(pass 4a held items, permissions unchanged), `sittings/s3-audit.md` (part
2), `plan-review.md`. Preserved: everything else from round 1.

### Change Update (this session)

- **Applied:** PR2-1 in `design.md` (D4's exception paragraph),
  `sittings/s2-distiller.md` (pass 4a, "Whole-drafted items"),
  `sittings/s3-audit.md` (part 2) and one sentence of `proposal.md`'s What
  Changes.
- **`skip_specs`:** kept (`true`); no accepted behaviour contract changes.
- **Proof:** unchanged; S3's audit part 2 gains the whole-drafted item
  check.
- **Validation:** `openspec validate draft-review-workflow --strict`
  passes.

## Round 3

### Preflight

- **Entry:** automatic, the Change Update return from round 2 (checkpoint
  `d3692844`; predecessors `263a2960` and `27ed7f14`, preserved).
- **Placement:** branch `change/draft-review-workflow`, base `9fd9aedd`,
  tip `d3692844`, worktree clean.
- **Practice archive:** `passed`; no paths; no whitespace findings.
- **Count:** round 3; the count's one exposed-defect batch was round 2.
- **Coverage and rigor:** `bounded`; Focused. Context-integrated Stage 1.

### Stage 1 (context-integrated)

Checked PR2-1's correction against `W/bin/check-mapping.mjs` (row checks
at lines 108 and 113 resolve entries through `entryOf`, drafts first) and
the `/api/drafts` merge (first item of an id wins, template check only on
entries that carry a Template). A whole-drafted item is a superset of the
`framework.md` item, so other workflows' checks, which also load
`drafts/review.md`, keep D6's counts; any difference is already a D5 stop.
The design, S2 and S3 agree on the exception and its audit. No findings.

### Stage 2 (presiding planner)

- **Result:** stable. No open findings, no Feedback Items, no roadmap
  consequence, no owner decision outstanding before execution.
- **Reviewed commit:** `d3692844`. The five task files in `C/sittings/` at
  that commit are the texts the owner's execution yes approves.
- **Execution approval:** pending the owner, recorded on receipt with the
  owner's words as `plan-confirmation`.

### Execution approval

- **Owner's words:** "Approve" (2026-11-09), in answer to the stable return
  asking for Change Execute on the five task files at `d3692844`.
- **Covers:** execution of this plan, and the five task files in
  `C/sittings/` verbatim at `d3692844` with their model pairs (design D1,
  D2). Recorded as `plan-confirmation`.
