# Settled realization: clean-planning-mapping (roadmap action-framework-conversion, item A2)

Written by the source planner session (Claude Fable 5.1, medium) on 2026-11-02 after the owner's
"Approve" on the protected-meaning preview. The destination planner copies this file verbatim to
`openspec/changes/clean-planning-mapping/drafts/settled-realization.md`, names it in the Documentation
Plan, and writes the proposal, design and tasks from it. Every text below is settled: the executor
applies it mechanically and returns any judgment it cannot apply to the planner.

All workspace paths are under `roadmaps/action-framework-conversion/workspace/` (W). Base: `main@5ecaeea7`.
Planning ledger commit: 64424a6f. Drift 64424a6f..5ecaeea7 on the planning source set: none; one change
archived in range (move-conversion-kit-checkpoint, A0; no planning-source content); one improvement
capture commit (area-based-test-selection; unrelated).

## 0. Owner decisions and run outline (authority)

- Owner, 2026-11-02, "Ok I approve this": launch of Change Initiate for new change clean-planning-mapping,
  roadmap A2, from current main; run outline: planner Fable 5.1 medium (develops the PA16 judgments for
  the owner to confirm); Plan Review automatic, this planner presiding, isolated Stage 1 at host default;
  Change Execute on claude-bridge/claude-opus-5-5 medium (change overlay worker default), mechanical only,
  returning unsettled judgment to the planner; Change Review isolated Stage 1 on claude-bridge/claude-fable-5-1
  high (the plan names this pair), planner presiding Stage 2; Change Complete on Opus 5.5 medium. No work
  sittings; Sonnet 5.5 never used. Owner asked twice: confirm the plan; accept the delivery and approve completion.
- Owner, 2026-11-02, "Approve": the protected-meaning preview (ten PA16 judgments, three re-points, R601c
  re-point with decision row R1221, the text additions, the one rule edit, PA17/PA18/PA29 mechanics, launch
  prompt as record, rerun dispositions, boundaries, proof, models) and the continuation launch on
  claude-bridge/claude-fable-5-1 medium.
- Publication policy: balanced (root AGENTS.md). skip_specs: true (workspace is non-normative; no accepted
  behaviour contract changes).

## 1. Ledger edits (W/conversion/planning/ledger.md)

Rows are never deleted or renumbered. Each edited row's Note gets a `prop:` suffix.

1.1 Re-point three rows from `action:idea.propose-sequence/step:write-sequence/isolation` to `rule:review.isolation`:
  R140b, R944, R983. Append to each Note:
  `; prop: A2 (clean-planning-mapping, 2026-11): re-pointed from write-sequence/isolation (a retired step field);
  the sequence self-check is never isolated (owner 2026-10-26: only review.planning and review.delivery carry
  Isolation), so the kit's roadmap-review isolation condition is dropped by that decision; G34`

1.2 Re-point R601c from `action:change.propose/step:review-meaning` to `action:change.propose/step:review-solution`.
  Append to Note: `; prop: A2: re-pointed to review-solution, the pre-approval check where the outcome comparison
  is challenged; review-meaning is the post-write fidelity check; G92`

1.3 Append one decision row (next number after R1220):
  | R1221 | `decision:M14` | After the write, a review step checks that the written proposal and design say exactly what the owner approved, no more and no less: the proposal pure OpenSpec; the design with its decisions, the specification impact, the files and state it may change, the documentation result and the effect envelope; the change folder under the approved name. | `action:change.propose/step:review-meaning` | owner 2026-10-26, review as a step type (schema §3), as R1213 for `review-intent`; appended by A2 (clean-planning-mapping) when R601c was re-pointed to `review-solution`; G93 |

1.4 The nine review-sequence rows (R140c, R143, R144, R480, R483, R484, R953, R975, R1001) keep their destination.
  Append to each Note: `; A2: Part A G91` and, where the row below says so, the dropped-condition note:
  - R480: `; A2: the frozen-packet clause is dropped for the self-check (runs in the producing action's session,
    owner 2026-10-26); it holds for the gate reviews through review.isolation and reviewer-dispatch`

## 2. Distillation edits (W/conversion/planning/distillation.md)

2.1 G31 Rows line: append `, R1220 (supersedes R75; the checkpoint whitespace check, 2026-11-02 checkpoint move)`.

2.2 New Part A groups, appended after G90 (before "## Awaiting the owner" is fine; numbering continues):

#### G91 · `action:idea.propose-sequence/step:review-sequence` (moved from Part B G34 by A2, 2026-11)

**Surviving statement.** The review step on the written sequence Refs `review.rigor`, `planning.explore-stance`, `planning.protected-meaning` and `docs.one-owner`, and its text adds: the entry is readable to the owner, and material that another record owns is linked, not copied. Covered without new text: read-only inspection with findings that carry claim, evidence, remedy and surface (the review step type; `review.rigor`); the probe returns only evidence, options, uncertainty and limitations (`review.rigor`, the review entry's line shape); noncanonical snapshots excluded (the Against field names only canonical records); the configuration record (the review entry template's Isolation section; a self-check says none); every changed surface inspected (`review.rigor`); the actual artifact read, not the conversation (preamble `context-rules`; Of and Against); style preference and necessary terminology are not findings (`review.rigor`). At Deep or Adversarial rigor the review applies the Explore stance read-only (`planning.explore-stance`, "In a review"), whose probe now names hidden coupling and reversibility (R483).

**Rows.** R140c, R143, R144, R480, R483, R484, R953, R975, R1001.

**Cut.** R480's "frozen packet, not the authoring conversation": dropped for the self-check, which runs in the producing action's session (owner 2026-10-26); it holds for the gate reviews (`review.isolation`, `reviewer-dispatch`). R144/R953/R1001's roadmap.md-versus-support question (M2: the sequence is one entry of the idea artifact). "Stage 1" and "Stage 2" as phases (M14).

#### G92 · `action:change.propose/step:review-solution` (adds to G87; R601c moved from Part B G36 by A2)

**Surviving statement.** `review-solution` Refs `planning.minimum-sufficiency` and `planning.explore-stance` in addition to `review.rigor`, and its text adds "and no work absorbed from a later sequence item". The rule carries the other rejections: a bare minimality claim ("a bare claim that the comparison ran or that the result is minimal does not count"), an incomplete or obviously oversized baseline (BASELINE), and retained complexity without a concrete current reason (RECONCILE).

**Rows.** R601c.

**Cut.** "Plan Review" as the reviewer: the plan comparison is `review.planning`'s (R601d); the outcome comparison is challenged here, before approval.

#### G93 · `action:change.propose/step:review-meaning` (decision row, A2)

**Surviving statement.** The post-write fidelity check on the proposal and design, as drafted; the step text is R1221's.

**Rows.** R1221.

**Cut.** Nothing.

2.3 Part B heading and parenthetical rewrites (PA18). Keep the Rows lines; replace headings/parentheticals:
  - G28: heading `#### G28 · action:review.planning/route:plan-passed`; parenthetical: "(Automatic handoff of the complete plan to `review.planning`; the plan writer decides neither stability nor execution; later edits re-enter the writing action as open items through `review.dispose`, M14.)" Move G28 under "### Held for review".
  - G34: heading `#### G34 · rule:review.isolation and profile:reviewer (the kit's sequence-review context rows; drafted by the frame workflow)`; Rows: `rule:review.isolation`: R139, R140b, R943, R944, R970, R973, R983, R986. `profile:reviewer`: R141. Parenthetical: "(Where the kit's roadmap review ran and when it isolated. The sequence self-check is never isolated, owner 2026-10-26; the conditions are dropped by that decision and recorded in the rule's Kit source. The nine review-sequence rows moved to Part A G91, A2.)"
  - G35: heading `#### G35 · action:review.dispose/step:verify-each-finding`.
  - G36: heading `#### G36 · (empty since A2: R601c moved to Part A G92)`; Rows line: "none".
  - G37: heading `#### G37 · review.planning: steps plan-faithful, envelope-and-sequence, execute-now-or-hold; route plan-passed; rule:review.isolation (R847)`; Rows regrouped by those current destinations (R847 → `rule:review.isolation`; R530b, R538b → `step:plan-faithful`; R601d → `step:envelope-and-sequence`; R802a, R835 → `route:plan-passed`; R45f, R525b, R802b → `step:execute-now-or-hold`).
  - G38: heading `#### G38 · review.delivery/step:review-delivery (R602b, R697); change.complete/step:owner-acceptance (R1017)`.
  - G39: heading `#### G39 · change.complete/step:owner-acceptance (R565b); rule:roadmap.relationship (R690b)`.
  - G86 and G87: append a dated parenthetical "(A2, 2026-11: 'goes to review.sequence' / 'review.meaning' name retired actions; the sequence review is the `review-sequence` step and the meaning review the `review-meaning` step, owner 2026-10-26.)"
  - Part B intro sentence: append "Groups whose rows now point at planning's own elements were moved to Part A (G91, G92; A2)."

2.4 New Part F, appended at the end of the file (exact lines; bare numbers after the workflow name are what the checker reads):

## Part F. Rows other ledgers hold for the planning actions (AU12; A2, 2026-11)

Each line names the other ledger and its rows, as `check-mapping` reads them. Absorbed into `drafts/planning.md` where the text says so; otherwise already covered by the draft and cited only.

- `action:change.propose/purpose`: frame rows 819a, 912a. Absorbed: Purpose gains "a request that asks to build or fix authorizes planning only, and no project code is edited".
- `action:change.propose/context`: frame row 267. Covered: the Context contingency (change remediation C).
- `action:change.propose/route:meaning-written`: frame rows 897, 898, 899, 950, 1111, 1112, 1113; change row 69d. Covered: the disposition entry names the new change and its commit; the origin entry carries decisions, constraints, dependencies and predecessor evidence. The skipped-conditional-artifact clause belongs to change.write's artifacts, where the design's specification-impact statement records it (G77).
- `action:change.propose/step:target-name`: frame rows 839, 936, 1068. Covered: the name names the outcome; its kebab-case form is `left-to:openspec`.
- `action:change.propose/step:what-solution`: frame rows 841b, 875, 876, 877, 1089, 1090, 1091, 2010a. Absorbed (877, 1091): "A conflict between what the project does and what an accepted spec says is surfaced for the owner, never settled silently." Covered: inspect the project read-only before asking (`planning.explore-stance`, "Ground it in the project"); missing source stated and asked only when material (same rule); minor assumptions recorded in the entry (same rule, "Understand before writing"); prerequisites the outcome needs (`planning.outcome-fidelity`, "The confirmed result governs").
- `action:change.propose/step:write-meaning/blocked`: frame rows 916, 959, 1129. Covered: "Blocked if: a change folder of the approved name already exists"; continue-or-new is the routing layer's.
- `action:idea.propose-sequence/step:single-change-or-sequence`: change row 69g. Covered: the step's text.
- `information:idea`: change row 267a. Covered: the kit's Evidence and Acceptance Plan dissolved; done items are the intent's and each task carries its proof (G74, G33).

## 3. Draft edits (W/drafts/planning.md)

3.1 idea.propose-sequence step 5, replace the step text and Ref line:
  OLD: `5. review \`review-sequence\` · the written entry says what the owner approved, no more and no less; every item has a result, scope, real-use scenario and dependencies and at least one key research finding; the order follows real dependencies; the simplest credible sequence was considered; the first item is marked.`
  NEW: `5. review \`review-sequence\` · the written entry says what the owner approved, no more and no less; every item has a result, scope, real-use scenario and dependencies and at least one key research finding; the order follows real dependencies; the simplest credible sequence was considered; the first item is marked; the entry is readable to the owner, and material that another record owns is linked, not copied.`
  OLD Ref: `   - Ref: rules \`review.rigor\``  (the one under review-sequence)
  NEW Ref: `   - Ref: rules \`review.rigor\`, \`planning.explore-stance\`, \`planning.protected-meaning\`, \`docs.one-owner\``

3.2 change.propose step 2 `review-solution`:
  In the text, replace `a simpler solution considered, with the credible baseline and the material differences; alternatives not considered;`
  with `a simpler solution considered, with the credible baseline and the material differences, and no work absorbed from a later sequence item; alternatives not considered;`
  Ref line (the one under review-solution): `   - Ref: rules \`review.rigor\`, \`planning.minimum-sufficiency\`, \`planning.explore-stance\``

3.3 change.propose step 1 `what-solution`: after `the inventory is only an overview.` insert ` A conflict between what the project does and what an accepted spec says is surfaced for the owner, never settled silently.`

3.4 change.propose Purpose: replace `Nothing here starts implementation.` (the one in change.propose's Purpose only) with `Nothing here starts implementation: a request that asks to build or fix authorizes planning only, and no project code is edited.`

3.5 change.propose Notes, append: `A2 (2026-11): \`review-solution\` gained Refs \`planning.minimum-sufficiency\` and \`planning.explore-stance\` and the later-item clause (R601c); \`what-solution\` the spec-conflict sentence (frame rows 877, 1091); the Purpose the planning-only sentence (frame rows 819a, 912a); \`review-meaning\` rests on decision row R1221.`
  idea.propose-sequence Notes, append: `A2 (2026-11): \`review-sequence\` gained the readability and link clause and Refs \`planning.explore-stance\`, \`planning.protected-meaning\`, \`docs.one-owner\` (G91: R140c, R143, R144, R480, R483, R484, R953, R975, R1001).`

## 4. Rule edit (W/drafts/rules.md) and provenance lines

4.1 `planning.explore-stance`, paragraph "In a review": replace `to probe premises, counterexamples, alternatives and trade-offs.` with `to probe premises, counterexamples, alternatives, trade-offs, hidden coupling and reversibility.` Kit source: append ` A2 (2026-11): "hidden coupling and reversibility" from planning G91 (R483).`
4.2 `review.isolation` Kit source: replace `No planning group.` with `Planning G34 (R139, R140b, R943, R944, R970, R973, R983, R986): the kit's roadmap-review context and isolation conditions, dropped by the owner's decision of 2026-10-26 that only the gate actions carry Isolation (A2, 2026-11).`
4.3 W/drafts/rules.mapping.md: add a dated line at the head recording 4.1 and 4.2.
4.4 W/drafts/frame.md, profile `reviewer` Kit source: append ` Planning G34 (R141) (A2, 2026-11).`

## 5. Mapping edits (W/drafts/planning.mapping.md)

Add rows (same table shape as the existing ones):
- idea.intent: `| step \`review-intent\` (review) | G89 | R1213 | The intent's fidelity proof; no later review covers the intent |` and `| record \`idea-ledger › review\` | G89 | R1208 | One entry per run; lines review-objective, review-intent |`
- idea.research: `| record \`idea-ledger › review\` | G89 | R1209 | Only when research was conducted |`
- idea.propose-sequence: `| step \`review-sequence\` (review) | G91, G89 | R140c, R143, R144, R480, R483, R484, R953, R975, R1001; R1210 | Readability and link clause (R144, R953, R1001); Explore read-only at Deep or Adversarial rigor (R140c, R480, R483); R480's packet clause dropped for the self-check (A2) |` and `| record \`idea-ledger › review\` (conditional) | G89 | R1210 | Only when the work is a sequence |`
- change.propose: rename the "Review on `what-solution`" row to `step \`review-solution\` (review)`, Groups add G92, Rows add R601c, Note add "Refs minimum-sufficiency and explore-stance; later-item clause (A2)"; add `| step \`review-meaning\` (review) | G93, G89 | R1221; R1211 | Post-write fidelity (A2 decision row) |` and `| record \`idea-ledger › review\` | G89 | R1211 | Lines review-solution, review-meaning |`.
- Head of file: a dated paragraph "A2 (clean-planning-mapping, 2026-11): PA16 rows moved to Part A (G91–G93), the review steps and review records traced, Part F cites the AU12 rows."

## 6. PA29: the record-header command

6.1 W/conversion/frame/catalogue-additions.md, append:

## command:record-header

**Kind:** helper (run by every action command and route command that writes an entry, before the agent writes the body). Declared by A2 (clean-planning-mapping, 2026-11) under audit PA29.

**Definition.** Writes the record header the `record-header` preamble topic describes, from the structured fields the command holds: the entry number or version, the kind, the record, the idea or change, the action, the route, the date, the session, the source, the purpose, the authority, the base commit observed at entry and the summary, followed by the entry's declared properties in the same block; numbers ledger entries chronologically within their ledger. The agent never composes the header by hand. Writes the block in the working tree; the route commits the entry.

**Rows.** R336, R622, R1814a (planning: R45d, R50c, R51–R58, R113–R121, R133c, R506b, R1216).

6.2 W/drafts/frame.md, insert under `# Commands` in alphabetical position (after `plan-readiness`, before `reviewer-dispatch`):

## record-header · Record header

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by every action command and route command that writes an entry, before the agent writes the body. Writes the record header, the block of `key: value` lines the `record-header` preamble topic describes, from structured fields the command holds: the entry number or version, the kind, the record, the idea or change, the action, the route, the date, the session, the source, the purpose, the authority, the base commit observed at entry and the summary, followed by the entry's declared properties in the same block. Numbers ledger entries chronologically within their ledger. The agent never composes the header by hand.

**Effects:**
Writes the header block of one entry in the working tree; commits nothing (the route commits the entry).

**Kit source:**
`conversion/frame/catalogue-additions.md` `command:record-header`; the `record-header` preamble topic and its Kit source (frame G57, planning G81); schema §8a "the helper". Declared by A2 (clean-planning-mapping, 2026-11), audit PA29.

6.3 W/drafts/frame.md, preamble `record-header` Statement: replace `which the command writes through its helper;` with `which the command writes through the \`record-header\` helper;`.
6.4 W/drafts/frame.mapping.md Commands table: add `| \`record-header\` | Kind, Definition, Effects | G57; planning G81 | R336, R622, R1814a (planning R1216 for the shape) | Declared by A2 (PA29) |`.

## 7. Launch prompt as record (item 5)

Write W/conversion/propagation/launch-prompt-remediation-r3.md in the shape of launch-prompt-remediation-r2-r4.md: a head note that R3 ran as governed change clean-planning-mapping (roadmap A2) with the PA16 judgments settled at planning by the planner (Fable 5.1, medium) and applied by Change Execute (Opus 5.5, medium), so no session was launched from this prompt; the same working-tree audit.md warning; then one fenced prompt block whose "Read only", "Apply" (sections 1 to 6 above, condensed to the same instructions), "Check" (section 9) and "Commit" parts match this plan. It is the sitting's self-contained record.

## 8. Records

- W/STATUS.md line `2. **R3: deferred to the kit roadmap (see closing sitting).**` becomes `2. **R3: done 2026-11 as roadmap item A2, change \`clean-planning-mapping\`** (PA16, PA17 and R1220, PA18, PA29; prompt \`conversion/propagation/launch-prompt-remediation-r3.md\`; checker planning 0 problems, 0 warnings, normal and strict).` Add a short section after "## Checkpoint move fdc4dc43 → 64424a6f (2026-11-02)" titled "## Remediation R3 (2026-11, roadmap item A2)" summarizing what moved, what was absorbed and what was dropped with reason, in five to eight lines.
- W/conversion/planning/progress.md: append a dated entry (A2, converter Opus 5.5 medium under the planner's settled text) listing the groups added, the rows re-pointed, R1221, the draft clauses, the checker results before and after.
- Rerun dispositions, recorded in the proposal's Origin: absorbed R267a citation and the G86/G87 notes; left for A3/A4a: PA20 (idea.intent contingency wording), PA32 and PA33 (support-material and deferrable-question homes: new text), PA35's frame G62 heading. audit-rerun.md itself is not edited.

## 9. Verification (design's Evidence and Acceptance Plan; tasks' proof)

Before and after, from W, each saved with 2>&1 into the change's evidence/ folder:
- `node bin/check-mapping.mjs planning` and `--strict`: after, 0 problems and 0 warnings in both.
- `node bin/check-mapping.mjs frame` and `change`, normal and strict: 0 problems; warnings 36 (frame) and 19 (change) unchanged, or each difference explained by name (the new command may change what the frame checker resolves).
- From openspec-kit2/: the framework.md check prints 0 (`node --input-type=module -e "import {readFileSync} from 'fs'; import {parse,check} from './bin/lib/framework.mjs'; console.log(check(parse(readFileSync('framework.md','utf8'))).length)"`).
- From openspec-kit2/: `node bin/check-server.mjs` reports 0 problems (the drafts view reads the edited drafts).
- grep hygiene over the edited drafts for the r2-r4 list: "replaces the `check-", ".;", "entry;)", "planning ledger", "Review on `", "schema §" inside Records lines, "(owner, 2026-" outside Notes/Kit source/HTML comments, "review.delivery.dispose", "Change Update", "parked", "resum", "planning-record", "review.plan\b", "review.plan.dispose", "review.sequence", "review.meaning" in agent-read text; report every hit and why it stays.
- `git diff --check` against the base (merge-base with main).
- Scratch dry-run evidence from planning (source session, 2026-11-02): the Part F citation lines plus the G31 fix alone reach 0 warnings; with the draft edits, the ledger re-points and R1221 the planning checker reports 0 problems and the only remaining warning was R1221 ungrouped, which G93 resolves; frame 36 warnings and change 19 warnings unchanged; framework.md 0.

## 10. Boundaries

Write only: W/conversion/planning/{ledger,distillation,progress}.md; W/drafts/{planning.md,planning.mapping.md,rules.md,rules.mapping.md,frame.md,frame.mapping.md}; W/conversion/frame/catalogue-additions.md; W/conversion/propagation/launch-prompt-remediation-r3.md (new); W/STATUS.md; the change folder. No roadmap files, no openspec-kit2/framework.md, no kit normative text, no bin/, no audit files. No new design: any row whose condition cannot be placed by this text returns to the planner.

## 11. Models (design D-models; change overlay)

openspec/changes/clean-planning-mapping/model-roles.yaml: version 1; roles.worker.default = claude-bridge/claude-opus-5-5, thinking medium; roles.worker.first-line = claude-bridge/claude-opus-5-5, thinking high (escalation only with owner approval). The plan names, as the controlling plan for isolated review: Plan Review Stage 1 = host default (plan-reviewer role); Change Review Stage 1 = claude-bridge/claude-fable-5-1, thinking high. Planner and presiding Stage 2: this change's planner session (Fable 5.1, medium). Complete: worker default (Opus 5.5 medium). No work sittings. Sonnet 5.5 never.

## Corrections settled at Plan Review round 1 (planner, 2026-11-02)

The text above is the owner-approved realization, unchanged. The five points
below override the lines they name; where they conflict with the text above,
these win. They settle placement and wording only; the approved meaning is
unchanged.

C1. §2.2 placement. G91, G92 and G93 are Part A groups and go inside
`## Part A. Planning actions`, not after G90 (which is in Part E):
  - G91 at the end of `### idea.propose-sequence`, after G21's Cut paragraph;
  - G92 and G93, in that order, at the end of `### change.propose`, after
    G26's Cut paragraph.
  Group numbers are out of order there; that is accepted (G89 and G90 already
  are). All "Part A G91" and "moved to Part A" wordings in §1.4 and §2.3 stay
  as written.

C2. §2.3, G86 and G87 notes. Replace the shared parenthetical with one per
group:
  - G86, append this text:

        (A2, 2026-11: "goes to review.sequence" names a retired action; the sequence review is the `review-sequence` step, owner 2026-10-26.)

  - G87, append this text:

        (A2, 2026-11: "until a review routes a meaning correction back" is the `review-meaning` step (G93), owner 2026-10-26; the park route is already marked superseded in this heading.)

C3. §2.3, G28. Move the whole G28 group (heading, Rows line, rewritten
parenthetical) to immediately before `#### G34` under `### Held for review`.
The numbering gap left in "Held for change" (G27, G29 to G33) stays.

C4. §2.4 placement. Insert Part F immediately before `## Awaiting the owner`
(after G90), not at the end of the file. G89 stays where it is.

C5. §2 addition, Counts. Append one paragraph to `## Counts`, after the last
existing paragraph (before `#### G89`):

    A2 (clean-planning-mapping, 2026-11): 1 decision row added (R1221; G93); R140b, R944, R983 re-pointed to `rule:review.isolation` and R601c to `action:change.propose/step:review-solution`; the nine review-sequence rows and R601c moved from Part B (G34, G36) to Part A (G91, G92); R1220 cited by G31; Part F cites the 26 AU12 rows other ledgers hold. Checker: 0 problems, 0 warnings, normal and strict.

## Corrections settled at Change Review round 1 (planner, 2026-11-02)

C6. §2.3, G38 and G39 Rows lines. "Keep the Rows lines" keeps the row ids;
the sub-labels are relabelled by each row's current ledger destination, as G37
was. Replace the two Rows lines with:

    **Rows.** `action:review.delivery/step:review-delivery`: R602b, R697. `action:change.complete/step:owner-acceptance`: R1017. (The kit's list of material sequence consequences becomes the delivery review's sequence check; realization is the owner's disposition at the last item; C2 decided.)

    **Rows.** `rule:roadmap.relationship`: R690b. `action:change.complete/step:owner-acceptance`: R565b. (Completion writes only the origin item's delivered status; it conveys the review's finding and reassesses nothing.)

C7. §7, the working-tree warning. In
`conversion/propagation/launch-prompt-remediation-r3.md`, replace the head
note's sentences "The working-tree copy of that file has uncommitted changes
that are not part of this work. Do not read it, edit it or commit it." with:
"The R2+R4 prompts warned that the working-tree copy of that file carried
uncommitted changes; at R3 (2026-11) the working tree was clean, and the
warning is kept only as the pattern's history." In the prompt block, replace
"That file has uncommitted changes that are not yours; leave it as it is and
keep it out of your commit." with "Read it as committed, as the earlier
sittings did." The model line stays as written.
