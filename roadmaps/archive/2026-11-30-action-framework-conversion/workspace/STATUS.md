# Status

Kit checkpoint all locators refer to: `main@64424a6f` (moved from `fdc4dc43`
on 2026-11-02, 298 commits, and before that from `791b4317` on 2026-10-25,
343 commits; see the "Checkpoint move" entries below). Earlier ledgers
(`conversion/change-initiate/`, `provenance/rules-ledger.md`) were read at
`791b4317` and `25154c6b`; their rows are carried forward and rechecked by the
mapping, not redone.
The review ledger (`conversion/review/`, change `draft-review-workflow`)
reads the kit at `9fd9aedd` (design D3); its only drift from `64424a6f` in
its sources is one hunk of `review-and-response.md` at line 327.
The execute ledger (`conversion/execute/`, change `draft-execute-workflow`)
reads the kit at `d4fadebb`; its kit sources are identical at the change's
worktree tip `03486874`.
The complete ledger (`conversion/complete/`, change `draft-complete-workflow`)
reads the kit at `d359e0e3`; its kit sources are identical at the change's
worktree tip `255b6185`.
Since A4b (2026-11) every ledger is at `main@03d40b79`; see 'Remaining drafts adopted' below.
Since K1 (2026-11-26, change `carry-v1-changes`) every ledger is at `main@26f6c0f43`: see the register section "03d40b79 → 26f6c0f43" in `conversion/drift/register.md` and the decision log below.
Mode of this workspace: non-normative design; owner-approved on 2026-10-18 as a
scratch workspace outside the kit repository. Not under OSGK governance: the
plan of record is this file, one commit per sitting, checker at zero.

## Plan of record: mapping the kit to the action schema (2026-10-25)

The action schema (`schema/action-schema.md`) is settled enough to map every
element of the kit that informs agent behaviour to one schema element, distil
it, and draft every action and catalogue item as a reference for the owner's
own authoring of `framework.md`. Method, roles, vocabulary and decision
register: `docs/mapping-brief.md`. Every sitting is a fresh session working
from the files alone.

**Roles.** Converter (Claude Opus 5.5): inventory, plain classification,
settled catalogue entries, audits. Distiller (Claude Fable 5.1): brief and
register, hard classification, distillation, action drafts, conflicts.

**Phases, per workflow.** 1 inventory [converter] → 2a plain classification
[converter] → 2b the rest [distiller] → 3 distillation [distiller] → 4a
catalogue drafts [converter] → 4b action drafts [distiller] → 5a audit
[converter, fresh] → 5b for-owner sheet [distiller] → owner review.

**Workflows, in order.** planning (`idea.intent`, `idea.research`,
`research.execute`, `idea.propose-sequence`, `change.propose`) → frame
(preamble, catalogues, profiles: the cross-cutting sources) → change
(`change.write`) → review (`review.planning`, named `review.plan` until
2026-10-27, `review.delivery`, `review.worker`,
`review.dispose`, and the self-check review steps of the producing actions;
2026-10-26, `docs/review-design.md` and brief §13 "gate reviews are
actions") → execute (`change.execute`, `execute.worker`) → complete
(`change.complete`). The routing layer is held (brief M8). Thirteen actions
since the evening of 2026-10-26.

**`framework.md` waits for the drafts' adoption** (owner, 2026-10-27,
remediation R1+R5). Its rules, Facts and Commands catalogues and its preamble
keep their old format (no Intent, no Statement style, no rigor-label changes)
until the owner adopts the drafts; a sitting edits them only where they
contradict a decision.

**Where each workflow stands:** `conversion/<workflow>/progress.md`.

| Workflow | State |
|---|---|
| planning | passes 1 to 5b done (2026-10-25): 1,518 rows, 0 problems under `--strict`; drafts of the five actions and 28 rules in `drafts/planning.md`; conflicts C1–C3, the decisions after the 5a audit, the for-owner sheet's Q1–Q9 and the escape routes all decided by the owner and propagated the same day to the register, brief, schema, `framework.md`, templates, ledger, distillation, drafts and mapping. Owner review in progress: the owner's spot-read of the drafts remains |
| frame | passes 1–4c done (2026-10-26): 2,547 rows, 0 review, 0 conflict; 63 distillation groups (G62 `review.plan`, G63 `review.delivery` added in 4c); `drafts/frame.md` holds the preamble (3 topics), 23 rule items (3 complete, 20 addenda to the planning rules), 3 information, 4 facts, 15 commands and 4 profiles, all `draft`, with `drafts/frame.mapping.md`; C1–C3 and the owner decisions after 4a (observers, O1, O5, templates) applied; pass 4c re-pointed the 54 plan-review, delivery-review and execution-approval rows and the drafts to `review.plan` and `review.delivery` (for-owner A12); checker non-strict 0 problems, `--strict` 27, all rows held for other workflows (A5, T6). Template proposals await the owner in `conversion/frame/for-owner.md`. Rules merge done (2026-10-26): the 23 rule items are retired into `drafts/rules.md` (31 whole rules with Intent and lead-phrase Statements; `drafts/rules.mapping.md`); the web-review tooling closed T4 and T6, so `--strict` is 18 (A5 only). Templates sitting done (distiller, 2026-10-26): every template under `templates/` carries its declared properties as `key: value` lines above the body (the "Outcome", "Target", "Kind" and "Decision" headings became properties), the frame's four template proposals are applied, and `templates/examples/` holds one populated example per template (16) and two end-to-end runs (planning ledger 13 entries, change ledger 10) of one imagined change; 7 questions and the rule-named items are in `conversion/frame/for-owner.md`; checker unchanged (planning 0, frame 18). Owner review of the templates done 2026-10-27 (nine decisions). Propagation done (distiller, 2026-10-27): the nine decisions carried through `framework.md`, the schema, the planning and frame drafts and mapping, the rules, both ledgers and distillations, the brief's register and §13, and `templates/` (folder renamed `idea-ledger`, four templates and their examples retired, the runs and timeline rewritten without the parked stretch); checker planning 0, frame 18; `framework.md` 0 problems. Next: the owner's spot-read of the drafts; the change workflow's pass 0 |
| change | passes 0–4b done (2026-10-27): 682 rows (673 plus 9 decision rows), 0 problems, 0 warnings, 0 `review:`; `--strict` 23, all `change.execute/step:*` rows held for the execute workflow. Passes 2b, 3, 4a and 4b ran as **sitting A of the compressed-pass trial** (distiller, Claude Fable 5.1, high; four commits `mapping(change): pass <n> distiller (trial)`): 2b sample seed 20261027, 27 rows, 0 corrections, 2 judgment calls re-pointed (R103a, R137); `distillation.md` 351 rows in 43 groups; `drafts/change.md` holds the preamble topic `open-items`, the `change` item with the specs, tasks and drafts entries, the `change.write` command and the `change.write` action (five steps, four records, the plan written route); `verification.by-risk` drafted whole and six shared rules extended in `drafts/rules.md`; `drafts/change.mapping.md`; 0 conflicts, departures D1–D3 and F1–F5, questions Q1–Q4. **Sitting B** done 2026-10-27 (converter, Claude Opus 5.5, high; passes 5a and 5b with the compression assessment; `conversion/change/audit.md`, `for-owner.md` rewritten): 5a sample seed 20261028, 36 of 351 rows, 0 misses; independent 2b sample seed 20261029, 26 rows, 0 misclassified; the distiller's sample reproduced exactly; 49 elements, 1 contradicting (AU2), 3 light; 4 conditions lost (1 medium); **AU1 material**: 60 rows planning G29/G33 and the frame hold for `change.write` uncited, six task-writing duties in no draft. Verdict: **keep with named adjustments** (cross-ledger held groups listed in the prompt, departures checked against the schema, cross-item additions placed). Remediation A done 2026-10-27 (distiller; AU1: 60 held rows dispositioned in `distillation.md` Part E, the six duties in the drafts; `770b001`). Owner decisions the same day on AU2, AU3, AU5, Q4, Q5 and the several-findings rule. Remediation C done 2026-10-27 (distiller, Claude Fable 5.1, medium): the decisions applied to `drafts/change.md` (re-entry runs the whole action; unticked tasks the writer's; the specification impact the design's, Context plainly `same`), with leave to `drafts/planning.md` (the design's specification-impact statement; the fresh-planner Context contingency on `change.propose` and `idea.intent`, "absent: same" for the owner to confirm) and `drafts/frame.md` (the origin entry's `change`, `idea`, `item`, `summary` properties; the review entry's one route and `overtaken`; `plan.progress` read by `change.write`); frame ledger R267, the 17 documentation rows and R2132 re-pointed (`prop:`); change ledger Notes and distillation updated, D2 and F1 retired; checker change 0 and strict 23, planning 0 and 0, frame 0 and strict 18 (R475b plus the 17 `plan-documentation` rows the checker cannot resolve across drafts: `framework.md`'s `change.write` lacks the step). Remediation B done 2026-10-27 (converter, Claude Opus 5.5, medium; AU4, AU6–AU10; `a9b2ed6`, then the owner's three answers applied: AU4 placed, R121 and R133 `superseded:M4`, Q3 yes). Next: owner review of the change drafts |
| review | passes 0 to 5b done (2026-11-09, change `draft-review-workflow`): S1 converter (Claude Opus 5.5 medium), passes 0, 1 and 2a: 1,279 rows from 7 source files at `9fd9aedd`, 91 `review:` rows; S2 distiller (Claude Fable 5.1 high), passes 2b, 3, 4a and 4b, one commit each (`9bb33e6e`, `a55d6282`, `9935d08e`, `05328d69`): 2b sample seed 20261109, 47 of 934 rows, 1 correction; 0 conflicts, questions Q1–Q3 (the disposition entry's name, where effectively new is asked, item 29) in `conversion/review/for-owner.md`; `distillation.md` 753 rows in 72 groups with Part H citing the 135 rows the planning, frame and change distillations hold; `drafts/review.md` holds the four review actions (`review.delivery` with three review steps; `review.dispose` with the `review disposition` entry, the `execution-stop` route command, the `resume` route and the round-limit stop), the `change-ledger` and `idea-ledger` items drafted whole with the `of` property and the disposition entry, and the `execution-stop` command; `drafts/templates/` holds both review templates (items 7 and 11), the two disposition templates and five examples; `drafts/review.mapping.md` holds the element tables, the four regression scenarios, held items H-R1–H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K3 and departures D1–D9. Checker 0 problems, 0 warnings, normal and strict; planning 7 / frame 3 (strict 4) / change 0 (strict 23) unchanged; nothing under `openspec-kit2/` changed. S3 converter (Claude Opus 5.5 high, fresh), passes 5a and 5b: `audit.md` (seed 20261109, 74 of 734 rows, 2 misses; 73 elements, 0 unsupported; 2 conditions lost; replay of the 2026-11-03 archived change, 3 differences with no departure); remediation AF-1 to AF-7, 3 material (AF-1 rehearsal whitespace policy, AF-2 store handling, AF-3 one round count across plan and delivery reviews), 4 minor, 1 needing the owner (AF-3); `for-owner.md` rewritten with questions for the owner 1–4 (item 29 first); checker unchanged. R1 (Claude Fable 5.1 high, work session): AF-1, AF-2, AF-4 to AF-7 fixed (`636936e7` to `b280c126`): held items H-K4 (`openspec-archive-rehearsal`, the full-tree whitespace policy on every run) and H-K5 (`openspec-apply-instructions`, store handling; stores judged inside the design), departure D10, G64–G66 corrected, eight double-listed rows resolved, one example comment; AF-3 left for the owner's question 2; checker unchanged (review 0 / 0; planning 7 / 7, frame 3 / 4, change 0 / 23). Owner stop (design D5) done 2026-11-09: four answers recorded verbatim in `for-owner.md` (`894d23e0`): item 29 decided by the owner's own task standard (not the sheet's option (a)), the round count (a), the entry's name (a), effectively new as drafted. R2 (Claude Fable 5.1 high, work session, 2026-11-09; `e6f65317`, `af27343f`, `ecea0efe`): the task standard drafted at `review.planning` › `plan-faithful` (citing `work.delegation`) with held items H-K6–H-K8 for `change.write`, `review-plan-fidelity` and `work.delegation`; H-R1's delivery-count sentence (AF-3 remediated); the two accepted recommendations recorded on their rows; nothing left open; checker unchanged (review 0 / 0; planning 7 / 7, frame 3 / 4, change 0 / 23). Next: the Execute orchestrator's records and verification, Change Review, then the owner's read of the drafts (Human Acceptance 1) |
| execute | passes 0 to 5b done (2026-11-09, change `draft-execute-workflow`): S1 converter (Claude Opus 5.5 medium), passes 0, 1 and 2a: 658 rows (435 source rows, 223 split rows) from 5 whole source files and 2 `agent-action-runtime` headings at `d4fadebb`, 77 `review:` rows; S2 distiller (Claude Fable 5.1 high), passes 2b, 3, 4a and 4b, one commit each (`fa5e5b52`, `9e9fa4a3`, `a0008c14`, `113723f7`): 2b sample seed 20261110, 22 of 445 rows, 0 corrections; 0 conflicts, questions Q1 (the task progress lines as step text) and Q2 (the conditional review entry) and assumptions A1–A3 in `conversion/execute/for-owner.md`; `distillation.md` 437 rows in 52 groups with Part F citing the 59 held rows (planning 1, frame 27, change 27, review 4); `drafts/execute.md`: `change.execute` (six steps; the delegate route as a delegate step, the archived correction as a scope condition, no re-entry step, `verify-units` writing the evidence entry's Verification section per A3 answer 6), `execute.worker` (`do-task`, `is-each-task-done`), the new rule `evidence.live-behaviour-check`; templates `change-ledger/evidence.md`, `change-ledger/blocker.md`, `change/tasks.md` and three examples under `drafts/templates/`; held items H-R1–H-R3, H-I1–H-I3, H-T1–H-T6, H-K9–H-K11 and departures D1–D9 in `drafts/execute.mapping.md`; the 24 held change and frame rows re-labelled; ledger 662 rows (658 plus 4 decision rows), 0 problems, 0 warnings, `--strict` 0; the four other ledgers at D6 (planning 7/7, frame 11/11, change 0/0, review 0/0); S3 converter (Claude Opus 5.5 high, fresh), passes 5a and 5b: `conversion/execute/audit.md`, sample seed 20261109, 44 of 437 rows, 1 miss (R165, material), 3 conditions lost, 2 replay differences, one constructed item-31 case; 11 findings AF-1 to AF-11 (6 material, 5 minor), 2 needing the owner; `for-owner.md` rewritten (D1–D10, A1–A3, Q1–Q4, T1–T3); checker unchanged through S3 (review warnings 9 and change 32 include 16 execute rows cited into review and `change.write` steps, AF-11). R1 (Claude Fable 5.1 high, work session, 2026-11-09): AF-1 to AF-4 and AF-7 to AF-11 fixed, one commit each (`02adc30d` to `ffb212c4`): the owner's Notes and card sentences restored exactly, held items H-I4 (cleanup task order), H-K12 (`live-check` role), H-F1 (nested checkboxes), the alias record restored, G38/G39/G47/G49 corrected, D10 listed; AF-5 and AF-6 left for the owner's Q3 and Q4 with R1's recommendations; checker unchanged (execute 0 / 0; change 0 / 0, frame 11 / 11, planning 7 / 7, review 0 / 0). Owner answers recorded 2026-11-09 (`ad82d440`): Q1, Q2 and Q4 accept the recommendations, Q3 answered with the owner's record (a stopped worker session is inspected, a blocked return, one fresh delegation after a temporary cause). R2 (Claude Fable 5.1 medium, work session, 2026-11-09), one commit per question (`0caad728`, `ba8d5cf7`, `b9f520cb`, `bdf4db00`): the Q3 record word for word in `delegate-tasks` and held as H-R4 (D11; for `recovery.bounded` since Change Review count 2 round 1, OF1); Q4 in `are-the-tasks-done`, the evidence template and H-I3, with `execution-stop` discarding the stopped units' own uncommitted edits held as H-K13 (D12; corrected in Change Review round 1, CR1, to keep the delivered work, the ticks and the evidence entries); 20 ledger rows carry `decision: owner 2026-11-09, Q<n>`; `for-owner.md` up to date; checker unchanged. A3 (no re-entry step) confirmed by the owner on 2026-11-09 in Change Review round 1, with the owner's addition OA1 held in H-R4; in Change Review count 2 round 1 the owner placed H-R4 in `recovery.bounded` and extended it to isolated reviewers (OF1). Next: the owner's read of the drafts (Human Acceptance 1, after the change's Change Review) |
| complete | passes 0, 1 and 2a done (2026-11-10, change `draft-complete-workflow`): S1 converter (Claude Opus 5.5 medium): 530 rows (323 source rows, 207 split rows) from 4 whole source files, 11 `operations-and-handoffs.md` sections and 1 `agent-action-runtime` requirement at `d359e0e3`, 0 problems; 85 `review:` rows, 7 of them `action:change.complete/step:*` (proposed step `resume-archived`); operations rows carry the frame ledger's readings; handoff note in `conversion/complete/progress.md`. Passes 2b, 3, 4a and 4b done (2026-11-10): S2 distiller (Claude Fable 5.2 medium): 534 rows (4 decision rows appended), 0 problems and 0 warnings, strict and non-strict; 0 `review:` rows, 0 conflicts; 41 distillation groups with Part E for the 53 held rows and the pending questions; `drafts/complete.md` holds `change.complete` (4 steps: `owner-acceptance`, `ready-to-archive`, `archive-change`, `record-completion`; routes `archived`, `not accepted`, `blocked`), 2 new commands (`integration-check`, `openspec-archive`) and the `change-ledger` item whole; 2 templates and 4 examples drafted under `drafts/templates/`; 6 departures (D1 to D6), 18 held items, 1 assumption and 7 questions on `conversion/complete/for-owner.md`; the archived-change recovery remains; mapping in `drafts/complete.mapping.md`; handoff note for the auditor in `conversion/complete/progress.md`. Passes 5a and 5b done (2026-11-10): S3 converter (Claude Opus 5.5 high, fresh): `conversion/complete/audit.md`, sample 36 of 356 rows (seed 20261110), 1 miss (R36a, material); 7 findings AF-1 to AF-7 (3 material, 4 minor), AF-2 waiting on the owner's Q8; `conversion/complete/for-owner.md` rewritten (1 assumption, 8 questions); checker unchanged (complete 0/0, strict the same); remediation needed before the owner's read. R1 done (2026-11-10): work session (Claude Fable 5.2 medium): AF-1 and AF-3 (material) and AF-4, AF-5, AF-6 (minor) fixed, one commit each; AF-2 left for the owner's answer to Q8, AF-7 left (no draft edit); 11 rows re-pointed, G42 and held item H-F1 added (42 groups, 19 held items); checker 0/0, strict the same; the other ledgers' counts unchanged. R2 done (2026-11-10): work session (Claude Fable 5.2 low): the owner's answers to Q1 to Q8 applied; Q1, Q2, Q3, Q5, Q6 and Q7 stand as drafted, Q4 drops "M5" from the owner's sentence ("(a kit helper)"), Q8 fixes AF-2 (the last pre-integration check covers everything integrated except the change's ledger); decisions recorded in 45 rows' Notes; `for-owner.md` brought up to date; checker 0/0, strict the same; the other ledgers' counts unchanged. R3 done (2026-11-10): work session (Claude Fable 5.2 medium), on the owner's feedback of that day that `archive-change` was too dense: the step is laid out as three (`resolve-before-archive`, `archive-change`, `links-and-integration-check`; six steps in all) and two `pasted` rules (`recovery.mechanical-resolution`, `recovery.spec-restoration`), layout only, with no helper added; 213 of 219 clauses unchanged, and every other line listed and classed in `conversion/complete/restructure.md`; 22 rows re-pointed, none added; six held-row Notes relabelled (change R438, R444, R446; execute R249, R255, R257); departure D7; checker 0/0, strict the same; the other ledgers' counts unchanged. Correction FB1-CR1 and FB1-CR2 (2026-11-10, orchestrator, the plan's exact text on the owner's decision): the paragraph on an archived change is a third `pasted` rule, `recovery.archived-change`, cited by the three act steps, and the `integration-check` Definition names `links-and-integration-check`; 212 of 219 clauses unchanged; R105c, R113, R118 and R217b re-pointed to the rule (26 in all); checker 0/0, strict the same; the other ledgers' counts unchanged. FB2 (2026-11-10, orchestrator, the plan's exact text on the owner's feedback): `owner-acceptance`, `ready-to-archive`, `links-and-integration-check` and the three rules split into paragraphs with bold lead phrases, layout only (`conversion/complete/restructure.md`, "Paragraph layout"); no row changed. FB3 (2026-11-10, orchestrator, the plan's exact text on the owner's feedback): the steps' paragraphs are lines with Markdown line breaks instead of list items, so they no longer look like the steps' parts; layout only, no row changed |

## Next step

**A6a, change `design-routing-follow-ups-and-focus`: Change Review round 4
of the round 3 text.** S1, S2, S3, R1, E1, S3r, CR4, 3r2, R2, S2r, R2f, R3,
S3a, PL and R3f are done. Every held routing row is placed
and the drafts are in `drafts/routing.md`. On 2026-11-16, after Change
Review round 3, the owner replaced follow-ups by reference (CR-R2) with a
project follow-up list (design D10 of the change). Each follow-up is one
file in `follow-ups/` on the `ideas` branch, with an analysis note. It is
written through the helper `osgk follow-up`, confirmed by the owner, and
shown to its destination at the start of that target's next action. R3
redrafted the follow-up text for it and changed no rule a session always
carries. Some passages of those rules read against the new design; they
are held for A4b with proposed text (H-A4b-5). Live result, unchanged:
focus routing held, and the reserve reminder stays in reserve. On the
full rule set (3r2) the DIRECT say-back was missed 6/6 and the label
re-read 6/6; these are limitations of the focus claim, held for A4b
(H-A4b-3, H-A4b-4), and live testing stopped at the owner's decision A
(2026-11-16). S3a audited R3's text and replayed it on paper: four
findings, one of them material (AR3-1). PL checked its plain language and
listed 88 passages. R3f fixed AR3-2 to AR3-4, reworded 61 passages as PL
proposed, and listed 25 passages of the rules a session always carries
for A4b (H-A4b-6). AR3-1 waits for the owner's answer to Q12. No blocker
is open. Next: the orchestrator's checks of R3f; then Change Review round
4, which replays R3f's text and checks its rewordings; and the owner's
answers to Q1 to Q6 and Q9 to Q15 in `conversion/routing/for-owner.md`.
The paragraph below is the earlier next step, for A1c, which is complete.

**A1c, change `draft-complete-workflow`: the owner's read of the drafts.** S1,
S2, S3, R1, R2 and R3 are done. R3 restructured `archive-change` into three
steps and two rules on the owner's feedback of 2026-11-10, layout only, and
Change Review's correction (FB1-CR1, FB1-CR2) made its paragraph on an archived
change a third rule; the
orchestrator runs the conservation check against
`conversion/complete/restructure.md`, and Change Review judges the listed
differences. R2 applied the owner's answers of 2026-11-10 to
Q1 to Q8 of `conversion/complete/for-owner.md`; AF-2 is fixed by the answer to
Q8, and only AF-7 remains, which needs no draft edit. Change Review's CR1 (H-K1 after an owner-only blocker) is fixed, and the sheet's A1 says so. The change's Execute
stage finishes and Change Review follows; the owner then reads
`drafts/complete.md` with its mapping and the drafted templates (Human
Acceptance 1). Start from the R3 handoff note in
`conversion/complete/progress.md`.

**A1b, change `draft-execute-workflow`: the owner's read of the drafts.** S1,
S2, S3 (passes 5a and 5b, the fresh converter's audit and sheet), R1 (the
remediation of the audit's findings, nine of eleven fixed) and R2 (the owner's
answers to Q1 to Q4 applied, AF-5 and AF-6 closed) are done. What remains is
the owner's read of `drafts/execute.md`, `drafts/execute.mapping.md` and the
drafted templates (Human Acceptance 1, after the change's Change Review). The
owner confirmed A3 (no re-entry step) on 2026-11-09 in Change Review round 1. The
change's own lifecycle (tasks, evidence, Change Review) stays with its planner.

**Step 2 of the fold (owner).** The owner runs `osgk-roadmap-develop` in the
kit, with `docs/kit-roadmap-draft.md` and `HANDOFF.md` as input. Step 1, the
fold preparation (roadmap draft edits, sanitizing, relative paths in `bin/`),
is done and tagged `osgk-design-final`; the decisions behind it are the last
decision-log entry. Steps 3 onward (the bootstrap change that imports this
workspace as `openspec-kit2/`, then the other items) run in the kit.

**Frozen 2026-10-27 (closing sitting).** This plan of record is frozen and
continues as a roadmap in the OSGK kit repository. The register of what is
settled, drafted and open is `HANDOFF.md`; the input draft for the kit's
planning workflow is `docs/kit-roadmap-draft.md` (conversion, experiment and
runtime groups). Everything below is kept as the record of where the work
stood; its open items are carried in `HANDOFF.md` §c.

**Propagation remediation (last state before the freeze).** The audit is done
(`conversion/propagation/audit.md`, `3511abe`); the owner answered its
questions on 2026-10-27 (decision log, last entry). Sitting R1+R5 is done
(distiller, 2026-10-27; `framework.md`, the schema, the brief, two drafts and
two templates). Next, in order:

1. **Sitting R2+R4**, two launches in order, prompt
   `conversion/propagation/launch-prompt-remediation-r2-r4.md`: part 1
   (converter, Claude Opus 5.5, **medium**): PA8, PA12, PA19, PA21 and
   PA22–PA24, with `docs/infrastructure-requirements.md` §3 rewritten to the
   current design: **done** 2026-10-27 (commit `remediation R2+R4 part 1:
   drafts, templates and secondary documents (converter)`; `framework.md`,
   `drafts/planning.md`, `drafts/frame.md`, `drafts/change.md`, schema §5,
   four template and example files, `docs/infrastructure-requirements.md` §3,
   `docs/review-design.md`, `docs/principles.md`; checker unchanged, planning
   0 and 0 with 26 warnings, frame 0 and strict 1, change 0 and strict 23;
   `framework.md` 0 problems). Part 2 (distiller, Claude Opus 5.5, **high**):
   PA14's catalogue merges: **done** 2026-10-27 (commit `remediation R2+R4
   part 2: catalogue merges (distiller)`; `change` whole in
   `drafts/change.md`; `admission`, `openspec-show`, `blocked-route` and
   `record-header` whole in `drafts/frame.md`; `research`, `project.context`
   and `planner` whole in `drafts/planning.md`; the other copies are one-line
   pointers; three mapping files record the merge; two conflicts left for the
   owner in Kit source (`blocked-route`, `project.context`); checker
   unchanged; `framework.md` 0 problems). **R2+R4 done.**
2. **R3: done 2026-11 as roadmap item A2, change `clean-planning-mapping`** (PA16, PA17 and R1220, PA18, PA29; prompt `conversion/propagation/launch-prompt-remediation-r3.md`; checker planning 0 problems, 0 warnings, normal and strict).

Then, as planned under item 6 below: the owner review of the change drafts,
and the review, execute and complete workflows in the compressed shape. The
review and execute workflows' pass 0 also take the owner's ledger direction
of 2026-10-27 (decision log, last entry: review lines name what they review;
verify drafted-but-unverified work on execution re-entry).

For the owner, outside the sittings: `bin/lib/framework.mjs` line 61's
comment on `tick` predates the tasks entry's two writers; and Records
conditions wait for a structured `when:` part in `bin/` (decision C), so
`framework.md`'s Records lines are edited by hand only.

Order of sittings from here (owner, 2026-10-26, evening). Each is a fresh
session with its own launch prompt; the first prompt is written, the others
are written by the sitting before them.

1. **Rules merge** — done 2026-10-26 (`drafts/rules.md`, `drafts/rules.mapping.md`; commit `mapping(rules): merge distiller`). Was: (distiller, Claude Fable 5.1, **high**; prompt
   `conversion/frame/launch-prompt-distiller-rules.md`). Writes
   `drafts/rules.md`: all 31 rules whole, planning's 28 with the frame's 20
   addenda merged in and the frame's 3 complete items, each with an Intent,
   the Statement in lead-phrase paragraphs, no codes in the text, duplicate
   conditions cut and recorded; removes the Rules sections from
   `drafts/planning.md` and `drafts/frame.md`; points both mapping files at
   the new file. May edit `drafts/planning*.md` for this purpose only.
2. **Templates** — done 2026-10-26 (commit `templates: properties, proposals
   and examples (distiller)`; 16 templates, 16 examples, 2 runs under
   `templates/examples/`; questions in `conversion/frame/for-owner.md`).
   Was: (distiller, Claude Fable 5.1, **medium**; may edit
   `templates/`). Puts each entry's properties as `key: value` lines above
   the body, distinct from the prose headings; applies the frame's template
   proposals; writes one realistic populated example per template and one
   example run of the planning ledger and the change ledger showing every
   entry kind in sequence, under `templates/examples/`.
3. **Web review of the drafts** (converter, Claude Opus 5.5, **medium**;
   may edit `bin/`). Extends `bin/framework-server.mjs`, or adds a sibling
   on the same site, to render `drafts/*.md` (actions, rules, catalogues)
   and `templates/` with their examples, read-only, as it renders
   `framework.md`. May also fix tooling T4 and T6. Independent of 1 and 2
   and may run in parallel with them.
4. **Owner review** of the planning and frame drafts, the rules and the
   templates, in the web interface. The planning spot-read (open since
   2026-10-25) is done here. Templates reviewed 2026-10-27: nine decisions
   in the decision log (no parked state; corrections by reach; numbered
   entries with front-matter headers; `idea-ledger`; the intent summary;
   `research assessment`; review subjects; rigor labels; `review.plan` as
   judgments across the plan). The drafts spot-read remains.
5. **Propagation of the 2026-10-27 decisions** — done 2026-10-27 (commit
   `propagate: owner decisions of 2026-10-27 (distiller)`; the nine decisions
   and where each landed are listed in `conversion/frame/for-owner.md`,
   "Propagation"; checker planning 0, frame 18, `framework.md` 0 problems).
   Was: (distiller, Claude Fable 5.1,
   **high**; prompt `conversion/frame/launch-prompt-distiller-propagation.md`).
   Applies the nine decisions to `framework.md`, the schema, the planning
   and frame drafts and mapping, the planning ledger and distillation, the
   brief's register and §13, and `templates/` (folder rename, four
   templates retired, examples and runs without the parked stretch);
   checker back to planning 0, frame 18.
6. **Change workflow** — pass 0 done 2026-10-27 (distiller, Claude Fable
   5.1, medium); passes 1 and 2a done 2026-10-27 (converter, Claude Opus 5.5,
   medium; commits `mapping(change): pass 1-2a converter — <file>`);
   **sitting A** of the compressed-pass trial done 2026-10-27 (distiller,
   Claude Fable 5.1, high; passes 2b, 3, 4a and 4b, one commit each;
   handoff note in `conversion/change/progress.md`); **sitting B** done
   2026-10-27 (converter, Claude Opus 5.5, high; `conversion/change/audit.md`;
   verdict: keep the compressed shape with named adjustments). Remediation
   Part A done 2026-10-27 (distiller, Claude Fable 5.1, high; AU1 fixed,
   commit `770b001`); the owner answered AU2, AU3, AU5, Q4 and Q5 the same
   day and added the several-findings rule (decision log, last two entries).
   Next, in order: **remediation C** (distiller, Claude Fable 5.1,
   **medium**; prompt `conversion/change/launch-prompt-distiller-remediation-c.md`)
   applies those decisions to the change drafts, the preamble topic, the
   planning and frame drafts and the ledger notes; **remediation Part B**
   (converter, Claude Opus 5.5, **medium**;
   `conversion/change/launch-prompt-remediation.md`, with AU6 re-read
   against the moved no-delta text); then owner review of the change drafts;
   then review, execute, complete in the compressed shape with the audit's
   four adjustments written into their prompts, the review workflow's pass 0
   taking `review.dispose`'s one-route reading and the review line's
   `overtaken` resolution.

**Propagation audit (prepared 2026-10-27, distiller; awaiting the owner's
confirmation to launch).** An independent reviewer (Claude Fable 5.1, high,
fresh session; findings only) checks that every decision in the decision log
from 2026-10-24 on reached `framework.md`, the schema, the drafts, the
templates and the brief, lists rows held and never taken up, and leftovers
of retired terms. Prompt: `conversion/propagation/launch-prompt-audit.md`;
starting material (decision index, checker output, retired-term sweep with
the lines behind each hit, known items, scope question):
`conversion/propagation/starting-material.md`. The audit writes
`conversion/propagation/audit.md`. Two things for the owner before launch:
whether `docs/infrastructure-requirements.md`, `docs/review-design.md` and
`docs/principles.md` are audited as a secondary set (recommended yes), and
whether the 26 AU12 rows are absorbed into `drafts/planning.md` first
(recommended no: the audit records them in one line and a planning sitting
takes them afterwards).

Decided by the owner 2026-10-27 (decision log), not yet propagated: the
support-material wording (propagated by remediation R1+R5); the change's front matter in the ledger's origin
entry (revised from `proposal.md` the same day; remediation C carries it);
the intent summary naming the capabilities or specs the objective concerns
(already applied as assumed). Schema §6b's start-step sentence and M14's are
the owner's to rewrite after the whole-action re-entry decision (M14 rewritten
in place by remediation R1+R5).

For later, after the change drafts' owner review: the three-entry-case test
plan (decision log 2026-10-27, last entry): a third example run under
`templates/examples/` from a delivered change whose objective is corrected,
then one scenario per case in the specs, then live runs.

For later, not now: the owner's idea of using OSGK for non-software outcomes (donor impact reports) through a core and domain packs, with the agent's assessment, the pack contract, the recursion (OSGK building its own overlay) and the steps to take once the software version has run, is recorded in `docs/domain-packs.md` (2026-10-27).

In parallel, the owner replaces the draft wording of 2026-10-26 in
`schema/action-schema.md` and `framework.md` and answers the six
`framework.md` observations from the frame audit (AU17, in
`conversion/frame/for-owner.md`), which the change and execute sittings
will otherwise inherit as they stand.

## Checkpoint move fdc4dc43 → 64424a6f (2026-11-02)

Roadmap item A0, change `move-conversion-kit-checkpoint`. The diff has 101
source hunks: planning 1, frame 97, change 3. The ledgers gained new rows that
cite their hunks: planning R1220, frame R2298–R2375, change R422–R448. The rows
they replace are marked superseded in their Notes. No row was deleted or
renumbered, and no statement left the kit. The largest moves are frame
sources: the layered model roles and owner-named pair; non-change session
launches and direct-launch checks; the checkpoint whitespace check (now
`tool:one-commit`); and the review helper's coverage refusal. The change ledger
gained `testing-and-evidence.md`'s new pre-integration check, held for A1a–A1c.
`conversion/drift/register.md` gives each of the 15 archived changes in the
range its disposition. Held items KM-1 to KM-13 are in
`drafts/{frame,change,rules}.mapping.md`. The classifier sitting resolved the
28 rows left at `review:` with no owner-level conflict. Roadmap Develop and
Improvement Capture launches are `routing-layer:owner-messages`, held for A6,
and the pre-integration helper is the new `command:integration-check`. The
method is in `docs/mapping-brief.md` §9 "Checkpoint move".

## Remediation R3 (2026-11, roadmap item A2)

Change `clean-planning-mapping`. Moved to Part A: the nine review-sequence
rows (G91) and R601c, re-pointed to `review-solution` (G92); R1221 is
`review-meaning`'s row (G93); R140b, R944, R983 point at `rule:review.isolation`.
Absorbed into `drafts/planning.md`: four clauses (readability and links,
later items, spec conflicts, planning only); the explore stance probes hidden
coupling and reversibility. Dropped: the kit's roadmap-review isolation and
R480's frozen packet (the self-check is never isolated, owner 2026-10-26).
Part F cites the AU12 rows; Part B names current destinations; `record-header` is declared.

## Owner's open questions (2026-11, roadmap item A3)

Change `answer-conversion-open-questions`. Answered HANDOFF §c items 10,
12, 13 and 15 to 19, the B1 card questions and audit-rerun PA20, PA32 and
PA33 (decision log, 2026-11-02), and raised item 41 for A6; the drafts, templates and
infrastructure open questions carry the answers. Items 20, 21 and 28 are the
owner's readings at A3's acceptance. Item 14 stays with A1 and A4.

## Adoption into framework.md (2026-11, roadmap item A4a)

Change `adopt-planning-frame-change-drafts`. `framework.md` now holds the
planning, frame and change drafts: the rules, Facts, Commands, profiles,
preamble topics, the five planning actions and `change.write`. The drafts
and their mapping files moved to `history/adopted-drafts/`. The schema took
the route `Command` invariant (17), the `when:` part on Records, the rule
that a step stops only where its `Stop` permits (HANDOFF item 42: elsewhere
the need is a blocker that `review.dispose` routes to the earliest
approval stop that can ask it, and that stop asks it even when the approval
is otherwise unchanged), the Context form that names the routed
entry in either ledger, and the single change route's write that removes a
replaced sequence entry; its draft wording is adopted and §11 rewritten.
The `change-ledger` and `research` Write rules now declare what the adopted
rules named and nothing declared (item 14's shared-rule part). The parser
follows `when:` and the two-record form in C1. The review, execute and
complete actions keep their earlier cards until A4b. The renderer proof is
C1's. Open points: HANDOFF item 43.

## Review workflow drafted (2026-11, roadmap item A1a)

Change `draft-review-workflow`, base `9fd9aedd` (design D3). The review
sources (7 files) are mapped into `drafts/review.md`: `review.planning`,
`review.delivery`, `review.worker` and `review.dispose`, the
`change-ledger` and `idea-ledger` items drafted whole, and the command
`execution-stop`. The drafted templates are under `drafts/templates/`.
The mapping, held items for A4b and departures are in
`drafts/review.mapping.md`. Nothing under `openspec-kit2/` changed;
adoption is A4b's.

| Sitting | Model | Work | Commits |
| --- | --- | --- | --- |
| S1 converter | Claude Opus 5.5 medium | passes 0, 1, 2a | `8d46c355` to `1dda7b9d` (9) |
| S2 distiller | Claude Fable 5.1 high | passes 2b to 4b | `9bb33e6e` to `3210ae0c` (5) |
| S3 audit | Claude Opus 5.5 high | pass 5a, the 5b sheet | `368c3b2e` |
| R1 remediation | Claude Fable 5.1 high | AF-1, AF-2, AF-4 to AF-7 | `636936e7` to `bd494ec3` (7) |
| R2 owner answers | Claude Fable 5.1 high | questions 1 to 4 | `e6f65317` to `50a267ed` (4) |

The owner's answers (2026-11-09, `conversion/review/for-owner.md`) are:

- Q1, item 29: a task standard at `plan-faithful`, with H-K6 to H-K8 for
  the writer's side.
- Q2: a new round count at the first delivery review (H-R1).
- Q3: `review disposition` in both ledgers.
- Q4: "effectively new" is asked at the proposing action's stop.

Counts:

- The review ledger has 1,284 rows.
- `check-mapping review` reports 0 problems and 0 warnings, normal and
  strict.
- Planning, frame and change stay at design D6's problem counts: 7/7,
  3/4 and 0/23.
- Change warnings rose from 20 to 25. The increase is the cross-ledger
  warnings of review rows R4e, R186a, R187a, R584 and R585.
- The audit found AF-1 to AF-7, and all are remediated.
- Held items: H-R1, H-R2, H-R3, H-R5, H-R7, H-I1 to H-I4, H-T1 to H-T6,
  H-C1, and H-K1 to H-K8.
- Departures: D1 to D10.

HANDOFF items 7, 11, 14 (review part), 29, 30 and 43 (a) are marked with
their locators.

## Execute workflow drafted (2026-11, roadmap item A1b)

Change `draft-execute-workflow`, base `d4fadebb` (design D3). The execute
sources are mapped into `drafts/execute.md`: `change.execute`,
`execute.worker` and the new rule `evidence.live-behaviour-check`. The
drafted templates and examples are under `drafts/templates/`. The mapping,
held items for A4b and departures are in `drafts/execute.mapping.md`.
Nothing under `openspec-kit2/` changed; adoption is A4b's.

| Sitting | Model | Work | Commits |
| --- | --- | --- | --- |
| S1 converter | Claude Opus 5.5 medium | passes 0, 1, 2a | `2b8b0b5a` to `9324ed6f` (8) |
| S2 distiller | Claude Fable 5.1 high | passes 2b to 4b | `fa5e5b52` to `89442075` (5) |
| S3 audit | Claude Opus 5.5 high | pass 5a, the 5b sheet | `10f9cf6a` |
| R1 remediation | Claude Fable 5.1 high | AF-1 to AF-4, AF-7 to AF-11 | `02adc30d` to `e3eabd6a` (11) |
| R2 owner answers | Claude Fable 5.1 medium | questions 1 to 4 | `0caad728` to `f886ba44` (5) |

The owner's answers (2026-11-09, `conversion/execute/for-owner.md`) are:

- Q1: the task progress lines stay step text.
- Q2: `verify-units` keeps its conditional review entry (D9).
- Q3: whenever a worker session stops, the dispatching session inspects
  its record and worktree before acting on the result. A worker that stops
  without returning is a blocked return; after a temporary cause it is
  delegated once more to a fresh worker (D11). The general rule is held
  for `recovery.bounded` (H-R4; owner, Change Review count 2 round 1,
  OF1), and it covers isolated reviewers too.
- Q4: on a mid-run plan correction, only the stopped units' own
  uncommitted edits are discarded; the delivered work, the ticks and the
  evidence entries stay. The stopped units' drafted entries are kept,
  marked superseded and never verified, and drafted work that survived
  the stop is verified only against an unchanged task (D12, H-K13;
  corrected in Change Review round 1, CR1).

Counts:

- The execute ledger has 662 rows.
- `check-mapping execute` reports 0 problems and 0 warnings, normal and
  strict.
- Planning, frame, change and review are at design D6's problem counts:
  7/7, 11/11, 0/0 and 0/0. Change strict went from 23 to 0 and frame
  strict from 12 to 11, as the 24 held rows were labelled.
- Change warnings rose from 25 to 32 and review warnings from 0 to 9. The
  increase is the cross-ledger warnings of execute rows on `change.write`
  steps (R209b to R214, R268a, held for A4b) and on review steps.
- The audit found AF-1 to AF-11 (6 material). R1 remediated nine; R2
  closed AF-5 and AF-6 with the owner's answers.
- Held items: H-R1 to H-R4, H-I1 to H-I4, H-F1, H-T1 to H-T6, and H-K9 to
  H-K13.
- Q7 (owner, Change Review count 3 round 1, OF2): Execute runs fresh, one
  delegate step, the plan sets each task's context and executor level, and a
  ladder of executor levels with Fable above strong; recorded only, for A4b
  and C1.
- Departures: D1 to D12.

HANDOFF items 7 (execute pair), 8, 9 (execute part), 14 (execute part), 31
and 43 (b), and the documentation-family criterion (execution part), are
marked with their locators.

## Complete workflow drafted (2026-11, roadmap item A1c)

Change `draft-complete-workflow`, base `d359e0e3` (design D3). The complete
sources are mapped into `drafts/complete.md`: `change.complete`, the
commands `integration-check` and `openspec-archive`, and the
`change-ledger` item drafted whole. The drafted templates and examples are
under `drafts/templates/`. The mapping, held items for A4b and departures
are in `drafts/complete.mapping.md`. Nothing under `openspec-kit2/`
changed; adoption is A4b's. The Execute orchestrator launched each sitting
as a work session and archived it after its check.

| Sitting | Model | Work | Commits |
| --- | --- | --- | --- |
| S1 converter | Claude Opus 5.5 medium | passes 0, 1, 2a | `00c77f5c` to `984a39a6` (9) |
| S2 distiller | Claude Fable 5.2 medium | passes 2b to 4b | `0209b9ca` to `25433cc2` (5) |
| S3 audit | Claude Opus 5.5 high | pass 5a, the 5b sheet | `8f292ff9` |
| R1 remediation | Claude Fable 5.2 medium | AF-1, AF-3 to AF-6 | `1ba5c83b` to `7a76262f` (6) |
| R2 owner answers | Claude Fable 5.2 low | questions 1 to 8 | `152ae650` to `2a26c071` (5) |

The owner's answers (2026-11-10, `conversion/complete/for-owner.md`)
accept every recommendation:

- Q1: the completion entry records nothing after the route's commit (D3).
- Q2: completing past a recorded review blocker is decided at
  `review.dispose`'s round-limit stop (D4, H-D1).
- Q3: owner-only needs raised after acceptance are blockers asked at the
  acceptance stop on re-entry (D5, H-D2).
- Q4: "M5" is dropped from the owner's 2026-10-25 sentence, which now
  reads "One command (a kit helper) shows…".
- Q5: a harmless update from the default branch is the helper's own
  mechanics.
- Q6: links on archive stay step text; the owner identifies an
  `archive-links` helper as a candidate for the tooling roadmap item.
- Q7: the acceptance results use plain words.
- Q8: the last pre-integration check covers everything integrated except
  the change's ledger (AF-2).

Counts:

- The complete ledger has 534 rows.
- `check-mapping complete` reports 0 problems and 0 warnings, normal and
  strict.
- Planning, frame, change, review and execute are at design D6's problem
  counts: 7/7, 16/16, 0/0, 0/0 and 0/0.
- Change warnings rose from 32 to 33 and review warnings from 9 to 25. The
  increase is the complete ledger's cross-ledger citations (complete R243a
  on `change.write`; 14 complete rows on `review.dispose` ›
  `correction-reach`, R9a and R160a on `review.delivery`).
- The 53 held rows of the other ledgers are cited or absorbed
  (`conversion/complete/distillation.md`, Part E); 16 of them changed, in
  the Note cell only.
- The audit found AF-1 to AF-7 (3 material). R1 remediated five; R2
  closed AF-2 with the owner's answer to Q8; AF-7 needs no draft edit.
- Held items: H-F1, H-K1 to H-K4, H-I1 to H-I3, H-D1, H-D2, H-E1, H-E2
  and H-T1 to H-T7.
- Departures: D1 to D6.

HANDOFF item 32, and item 34's A1c part, are marked with their locators;
item 34's helper stays C2's.

## Routing, follow-ups and focus drafted (2026-11, roadmap item A6a)

Change `design-routing-follow-ups-and-focus`, base `2a15af7a`. The rows the
ledgers hold as `routing-layer:<topic>` are collected in
`conversion/routing/held-rows.md` and each has a placement there. The
design is drafted in `drafts/routing.md`: the final `routing.*` rules, the
`follow-ups` preamble topic, the project follow-up list with its helper
`osgk follow-up`, the rule for settling follow-ups and the closing rule,
the two related-ideas rules with the trace table,
`idea.intent`'s "approve and leave for now", the focus rules, the command
`session-label`, the reserve reminder (held) and the adapter list. The mapping, the held items
and the departures are in `drafts/routing.mapping.md`. No ledger and
nothing under `openspec-kit2/` changed except one path cite in
`docs/roadmap-as-idea.md`; adoption is A4b's.

| Sitting | Model | Work | State |
| --- | --- | --- | --- |
| 0 row collection | script | `held-rows.md`, `README.md` | done, `c26e6908` |
| S1 drafting | Claude Fable 5.2 high | drift, placement, drafts, gaps, owner sheet | done, `S1 drift` to `S1 done` (11 commits) |
| S2 audit | Claude Opus 5.5 high | `conversion/routing/audit.md` | done, `S2 audit`: 9 findings, 5 material |
| S3 live focus check | Claude Opus 5.5 high (probes at low) | `live-check/results.md` in the change folder | done, `S3 live check`: switch and unlabelled passed 3/3; DIRECT failed 0/3 with and without the reminder |
| R1 remediation | Claude Fable 5.2 high | the audit's nine findings | done, `R1 remediation` |
| E1 correction | Execute orchestrator | `routing.focus` › "Switches": the label written in a step of its own | done, `fb580b31` |
| S3r live check rerun | Claude Opus 5.5 high (probes at low) | rerun on E1's text, focus rules only | done, `4d817e3b`: switch, DIRECT and unlabelled passed 3/3 without the reminder |
| 3r2 full-rule-set rerun | Claude Opus 5.5 high (probes at low) | rerun on CR4's text, every rule a session always carries | done, `90700122`: DIRECT 0/3 strict (say-back); live testing stopped, owner decision A |
| R2 redraft | Claude Fable 5.2 high | CR-R2: follow-ups by reference (design D9) | done, `R2 redraft`; no rule a session always carries changed |
| S2r audit after CR-R2 | Claude Opus 5.5 high | `conversion/routing/audit.md`, "Audit after CR-R2" | done, `S2r audit`: 7 findings, 2 material; locators, byte identity and scope clean |
| R2f fixes | Claude Fable 5.2 high | the audit's seven findings | done, `R2f fixes`: all seven fixed; no rule a session always carries changed |
| R3 redraft | Claude Fable 5.2 high | round 3: the project follow-up list (design D10) | done, `R3 redraft`; no rule a session always carries changed |
| S3a audit after round 3 | Claude Opus 5.5 high | `conversion/routing/audit.md`, "Audit after round 3" | done, `S3a audit`: 4 findings, 1 material (AR3-1, for the owner); replays (a) to (g) pass on paper; locators, byte identity and scope clean |
| PL plain-language check | Claude Fable 5.2 high | `conversion/routing/plain-language.md` | done, `PL plain-language check`: 88 passages, 16 with a leaked note; 3 owner questions (Q13 to Q15) |
| R3f fixes | Claude Fable 5.2 high | the audit's four findings and the plain-language list | done, `R3f fixes`: AR3-2 to AR3-4 fixed, AR3-1 waits for Q12; 61 passages reworded, 25 held for A4b (H-A4b-6); no rule a session always carries changed |

State after S1:

- Rows: 433 placed, none empty. 384 held, 36 note-only, 11 drift rows and
  the drift register's 2 mentions. `adapter` 358, `governance-today` 67
  (34 of them "design: A6b"), `superseded` 8, `after-cutover` 0.
- Drift from `64424a6f` to `2a15af7a`: 10 cited source files changed, 12
  held rows stale, 11 new statements (`conversion/routing/drift.md`).
- Held items for A4b: H-R1 to H-R13, with exact text. For A6b: H-A6b-1 to
  H-A6b-6. For A4b from the design review: H-A4b-1, H-A4b-2.
- Departures: D1 to D9. D1 is the owner's 2026-11-15 decision that replaces
  the roadmap's related-ideas action with two rules.
- `drafts/complete.md`: `record-completion`'s text and the closing message
  only (design D5.5).
- `check-mapping` for all seven ledgers gives the same output as at base:
  change-initiate 436 problems, planning 7, frame 16, change 0, review 0,
  execute 0, complete 0.
- Open for the owner: Q1 to Q6 of `conversion/routing/for-owner.md`.

State after R1 (it replaces the lines above where they differ):

- Audit findings: AR-2 to AR-5 and AR-7 to AR-9 are fixed in the drafts.
  AR-1 is drafted as its question Q7 recommends. AR-6 is not drafted and
  waits for the owner's answer to Q8.
- Live check: the reserve reminder stays held in reserve. The DIRECT
  probe's failure is the owner's question Q9 and returns to the planner.
  R1 changed no rule a session always carries, so the focus rules the
  probes ran on are the current text.
- Held items for A4b: H-R1 to H-R14 (H-R14 is new). Departures: D1 to D10
  (D10 is new).
- Rows: still 433 placed, with the same placements. Three locators were
  made more exact (frame R2153a and R2361, complete R74b).
- `drafts/complete.md`: one sentence of `record-completion`'s added
  paragraph was replaced. `check-mapping complete` gives the same output as
  at base.
- Open for the owner: Q1 to Q9 of `conversion/routing/for-owner.md`. Q1 to
  Q7 are drafted as recommended. Q8 and Q9 are not drafted.

State after E1 and CR-R1 (it replaces the lines above where they differ):

- E1: Q9's sentence is the last bullet of `routing.focus` › "Switches"
  (`fb580b31`), and the S3 rerun passed on it 3/3 in all three probes.
- CR4: the pointer clause in `routing.primary-idea-first` › Intent
  (`d904c023`). It is not part of the live-check rule set.
- 3r2, on every rule a session always carries: switch and unlabelled
  passed 3/3; DIRECT failed 0/3 strict, with and without the reminder,
  because the say-back was missed. The label re-read was also missed in
  the same 6 runs.
- Live result: focus routing held, and the reminder stays in reserve. The
  say-back and label re-read misses are limitations of the focus claim.
  Live testing stopped at the owner's decision A (2026-11-16).
- Held items for A4b: H-A4b-3 (live proof of the DIRECT wording) and
  H-A4b-4 (the label write shows the label it replaces) are new.
- Open for the owner: Q1 to Q10 of `conversion/routing/for-owner.md`. Q1
  to Q7, Q9 and Q10 are drafted as recommended. Q8 is not drafted. No
  blocker is open.

State after CR-R2 and R2 (it replaces the lines above where they differ):

- The owner's decision of 2026-11-16 (Change Review correction CR-R2;
  design D9): a follow-up line stays in the ledger that wrote it, the
  owner decides it once, and its destination finds it by reference.
  *Send to its target*, the received copy and the `from` property are
  removed.
- `drafts/routing.md`, redrafted: the preamble `follow-ups` (with the
  common-purpose paragraph) and `open-items`; `idea.intent`'s changed
  elements; `routing.primary-idea-first` › Intent;
  `routing.close-with-a-trace` › "Primary first, then close" and "Other
  open items"; `routing.follow-up-outcomes`, whole; the write rules,
  entries and template of both ledgers; the new fact `follow-ups-for`.
- Rules a session always carries: unchanged. Their extraction is
  byte-identical to the live-tested set
  (`live-check/apparatus/run-3/rules.md` in the change folder). No live
  run follows.
- Held items for A4b: H-R1 to H-R15. H-R15, the fact, is new; H-R1 to
  H-R8, H-R13 and H-R14 are revised. New held items from CR-R2: H-A1d-1
  (the fact's helper), H-A6b-7 (the footer), H-X1 (a line for another
  repository), H-X2 (moving an active change under a sequence) and H-L1
  (a held follow-up line for a wider cleanup protocol, addressed to a new
  idea).
- Departures: D1 to D11. D11, follow-ups by reference, is new; D4, D7, D8
  and D10 are revised.
- `drafts/complete.md`: the same two passages, reworded.
- Rows: still 433 placed, with the same placements. Every locator
  resolves, and none needed a change.
- `check-mapping`: R2 changed no output. Change-initiate, planning,
  change, execute and complete match the base files. Frame and review each
  show one problem more than their base files, in the tree before R2 as
  after it: a requirement of `openspec/specs/governed-review/spec.md`
  that came with the merge of `main` (`ddc0fc68`) and is in no ledger.
- Open for the owner: Q1 to Q6 and Q9 to Q11. Q3 and Q5 were changed by
  CR-R2, Q7 is answered and Q8 is settled. Q11, the footer, is new and
  not designed here.

State after R2f (it adds to the list above):

- The audit after CR-R2 (S2r) listed seven items, AR2-1 to AR2-7, two
  material. R2f fixed all seven in `drafts/routing.md` and mirrored them
  in the mapping (H-R2, H-R15, departures D8 and D11). None needed an
  owner decision.
- A line follows a closed idea to the idea or change that took its
  content, and is orphaned once that change is archived (AR2-1).
- A line routed to `review.dispose` is resolved by its review
  disposition entry: accepted or narrowed as applied, rejected as
  overtaken as overtaken. Any other rejection is a drop and needs the
  owner's words. A line is routed once (AR2-2).
- The fact's wording (AR2-3), the record of "later" on a line naming a
  new idea (AR2-4), the four stops that list orphaned lines (AR2-5),
  evidence after an archive (AR2-6) and common purpose for an idea with
  no ledger (AR2-7) are stated in the rule text.
- Rules a session always carries: unchanged. Their extraction is still
  byte-identical to the live-tested set.
- Rows: 433 placed, with the same placements. Every locator resolves,
  and `held-rows.md` did not change.
- `check-mapping`: R2f changed no output.
- Open for the owner: Q1 to Q6 and Q9 to Q11, as before.

State after R3 (it replaces the two lists above where they differ):

- The owner's decision of 2026-11-16 after Change Review round 3 (design
  D10): a project follow-up list replaces follow-ups by reference. It
  replaces design D9 items 1 to 6. Items 7 to 11 of D9 stand, as D10
  item 11 amends them.
- One follow-up is one file, `follow-ups/<id>.md` on the `ideas` branch,
  with a one-line summary, where it came from, the target it is for, a
  status (`unconfirmed`, `open`, `done`, `dropped`) and an analysis note.
  No ledger holds a follow-up. The fact `follow-ups-for`, the `outcome`
  values and the following of closed destinations are removed.
- The helper `osgk follow-up` (`add`, `list`, `point`, `done`, `drop`)
  writes the files, and the action's route commits them. Its
  implementation is A1d's (H-A1d-1).
- The owner is asked by one rule. A follow-up the owner raised is noted
  and reported. One the agent raised is `unconfirmed` until the owner
  says yes to one list with one question at the action's next stop. A
  new idea is always confirmed. "Start now?" is asked only when waiting
  would cost work.
- A destination's actions start with its open follow-ups and verify each.
  `change.execute` checks at each task boundary and goes to
  `review.dispose`. Nothing closes with an unconfirmed follow-up it
  raised, and a change does not archive with an open follow-up for it.
  Orphaned follow-ups are listed at two cleanup moments only. Follow-ups
  for a new idea are planning candidates. An item for another repository
  is raised in that repository.
- `drafts/routing.md`, redrafted: the preamble `follow-ups` and
  `open-items`, whole; `idea.intent`'s changed elements; the Intents of
  `routing.owner-messages`, `routing.working-mode`, `routing.entry-action`
  and `routing.primary-idea-first`; `routing.close-with-a-trace` ›
  "Primary first, then close" and "Other open items";
  `routing.follow-up-outcomes`, whole, now titled "Settling follow-ups";
  the new information item `follow-ups`, the new fact `follow-ups.open`
  and the new command `follow-up`; Adapter A2, A3, A4, A5 and A7.
- Rules a session always carries: unchanged. Their extraction is still
  byte-identical to the live-tested set, and no live run follows. The
  passages that read against D10 are held for A4b with proposed text
  (H-A4b-5), and three sentences in the preamble `follow-ups` say how to
  read them inside an action.
- Held items for A4b: H-R1 to H-R18. H-R4 is withdrawn (D10). H-R16 (the
  follow-up list and its template), H-R17 (`change.execute`'s check at
  each task boundary) and H-R18 (follow-ups as an input of
  `review.dispose`) are new, and so are H-A4b-5 and H-A4b-6 (the wording
  of the always-on set, for PL's findings). H-A6b-8 (a session in another
  repository) is new. H-A1d-1 is revised, and H-X1 is withdrawn (D10).
- Departures: D1 to D13. D12 (the list replaces follow-ups by reference)
  and D13 (the list crosses A6a's "no engine, store or index" boundary)
  are new, and the owner approved both. D7 and D8 are withdrawn, D11 is
  replaced by D12, and D4 and D10 are revised.
- `drafts/complete.md`: the same two passages, reworded.
- Rows: 433 placed, with the same placements. Every locator resolves,
  and `held-rows.md` did not change.
- `check-mapping`: R3 changed no output.
- Open for the owner: Q1 to Q6 and Q9 to Q11. Q3 and Q5 are restated for
  D10. Q7 and Q8 are replaced by D10. Six drafting choices are listed
  for correction only (`conversion/routing/for-owner.md`, "Project
  follow-up list (round 3)").

State after R3f (it adds to the list above, and replaces it where they
differ):

- R3f fixed the two lists made on R3's text and redrafted nothing else:
  the audit after round 3 (S3a, four items) and the plain-language check
  (PL, 88 passages). `conversion/routing/progress.md`, "Sitting R3f",
  has the text before and after each rewording.
- Audit: AR3-2 (the helper's `point` keeps the owner's words in
  `authority`, and `list` returns them), AR3-3 (a follow-up answered
  "not accepted" leaves by the **not accepted** route, H-R7) and AR3-4
  (the trace template no longer parses as a rule) are fixed. AR3-1 is
  not: a follow-up that a change's own proposal pointed at it still
  counts as new at the first task boundary of its execution. It waits for
  the owner's answer to Q12.
- Plain language: 61 passages reworded with PL's text, 41 in
  `drafts/routing.md`, 2 in `drafts/complete.md`, 8 in the held items and
  10 in `for-owner.md`. One (A17) waits for Q13.
- Rules a session always carries: unchanged, and still byte-identical to
  the live-tested set. H-A4b-6 now lists 25 of their passages for A4b,
  each with proposed text that changes wording only. H-A4b-5 still holds
  the passages that read against design D10.
- The "Adapter" list: its opening now says that cutover is a straight
  replacement. The list, its name and the `adapter` placement are
  unchanged and wait for Q15.
- Held items for A4b: the text of H-R3, H-R5 to H-R7, H-R11 to H-R13,
  H-R17 and H-R18 changed, in wording or by the audit's fixes. No held
  item was added or withdrawn.
- `drafts/complete.md`: the same two passages, reworded.
- Rows: 433 placed, with the same placements. Every locator resolves,
  and `held-rows.md` did not change.
- `check-mapping`: R3f changed no output.
- Open for the owner: Q1 to Q6 and Q9 to Q15. Q12 to Q15 are new since
  R3: Q12 from the audit, and Q13 to Q15 from the plain-language check.

## Sessions, launches and cleanup drafted (2026-11, roadmap item A6b)

Change `design-planner-session-and-launches`, base `137ebaa3`. It designs
how work moves between agent sessions: the planner session, the launches,
one session interface that names no harness, flexible orchestration and
cleanup. It is design text only. Nothing is built, and nothing was run
live. Its inputs are in `conversion/sessions/`: the 34 launch and session
rows that A6a held (`rows.md`), the 31 lines that name Paseo or today's
launch helper (`mentions.md`), and the 30 source files that changed since
the ledgers were written (`sources.md`, `drift.md`). The design is drafted
in `drafts/sessions.md`, and the mapping, the held text and the departures
are in `drafts/sessions.mapping.md`. No ledger, nothing under
`openspec-kit2/` and no other draft changed; adoption is A4b's.

| Sitting | Model | Work | State |
| --- | --- | --- | --- |
| 0 collection | script | `rows.md`, `mentions.md`, `sources.md`, `README.md` | done, `cb2d6f87` |
| S1 drafting | Claude Fable 5.2 high | drift, drafts, mapping and held text, rows and mentions, owner sheet, plain-language pass | done, `S1 drift` (`01a3f590`) to `S1 done` (`61fdbb96`), 7 commits; check passed |
| The owner's early read | the planner, with the owner | `conversion/sessions/for-owner.md` | done, 2026-11-16: three messages, kept word for word under "Owner answers" (`A6b owner read: answers`, `29a62a25`) |
| F1 owner's answers | Claude Fable 5.2 high | the owner's corrections and answers, applied to the drafts, the mapping and the owner's sheet | done, `F1 rules` (`ab943899`), `F1 held text` (`914cfafc`), `F1 owner answers` (`bf296a76`); check passed |
| S2 audit and paper replays | Claude Opus 5.5 high | `conversion/sessions/audit.md` | done, `S2 audit` (`57a88843`): 12 items, 4 material and 8 minor |
| F2 audit fixes | Claude Fable 5.2 high | the audit's 12 items | done, `F2 fixes` (`8e6898e6`): 11 fixed; 1 material item, SA-4, not fixed and put to the owner; check passed |
| The owner's answers after the audit | the planner, with the owner | questions N2 and N1 of `conversion/sessions/for-owner.md`, and what part Paseo plays | done, 2026-11-16: eight messages, kept word for word under "Owner answers" by F3 |
| F3 owner's answers after the audit | Claude Fable 5.2 high | those answers, applied to the drafts, the mapping, the rows, the mentions and the owner's sheet | done, `F3 owner decisions` (`4c3ea0c6`): every point applied, none not applied; check passed |
| F4 corrections after Change Review round 1 | Claude Fable 5.2 high | the corrections the owner approved after Change Review round 1 ("approve." to points A to D), applied to the drafts, the mapping, the owner's sheet and this section | done, `F4 review fixes` (`e7176e33`): every point applied, none not applied; check passed |

State after F3:

- **The owner's read.** The owner changed the design in four places and
  asked for four smaller changes (the change's `design.md`, D5, "Owner
  corrections at the early read"):
  - a worker's question comes to the owner in the planner's own words,
    and the planner may settle it without the owner;
  - one rule settles the session context at every route: resume is the
    default, and a reset, fresh or as a branch, needs a reason;
  - execution follows the approval of the meaning, as in today's kit;
  - the executor has its own profile, and a profile never fixes a model;
  - and: a status report during a long execution, a check against
    overlapping sessions, no other session closed without the owner's
    explicit yes, and a shorter always-on rule.
- **The owner's answers after the audit.** The owner settled the audit's
  last open item and one more question (the change's `design.md`, D5,
  "Owner's answers after the audit"):
  - a change's planner session stays in the project's primary checkout
    for the whole life of the change, and runs every command for the
    change inside the change's worktree; every other session of the
    change works in that worktree; the integration and the cleanup run
    from the primary checkout;
  - the owner's condition: the owner must see which idea or change a
    session is for, and the primary checkout's list must stay short.
    The planner reads it as five points, and the owner's sheet shows
    them as a reading;
  - Paseo stays, as one adapter of the session interface, and it is the
    one the owner's installation uses. Each idea and each change is one
    workspace, with its planner session and the sessions under it. No
    rule and no command text names a harness;
  - the approval of a change's meaning covers the plan's choice of model
    for each task.
- **Drift.** All 30 changed source files are listed in `drift.md`. 10 of
  the 34 rows cite text that has since changed, and A6a had marked each
  one. 13 new statements are rows `SD1` to `SD13`. F1, F2 and F3 changed
  nothing here.
- **Drafts.** `drafts/sessions.md` holds eleven rules, one command and
  the tables of three adapters:
  - the rules `sessions.planner`, which is always-on and has four short
    paragraphs, `sessions.planner-session`, `sessions.route-kinds`,
    `sessions.context`, `sessions.owner-questions`, `sessions.launches`,
    `sessions.from-a-follow-up`, `sessions.waiting`,
    `sessions.orchestration`, `sessions.cleanup` and
    `sessions.another-repository`;
  - the command `session`, the session interface, with nine operations:
    `start`, `branch`, `send`, `return`, `wait`, `read`, `find`, `label`
    and `close`. With no target, `find` gives an overview of the ideas
    and changes that are underway. It adds no operation and stores
    nothing;
  - the adapter tables for Pi (29 lines, each with the place in Pi's
    documentation), for Claude Code (18 lines, not built) and for Paseo
    (25 lines for the operations and 7 for the layout). Each Paseo line
    is marked as proven by today's kit, documented, read in Paseo's
    code, or a gap. Two lines are gaps: `branch`, and a session placed
    in its target's workspace while it works in the change's worktree,
    which has a fallback. Resuming an idle session and branching one
    are documented for Pi and not proven here. The design works with a
    fresh session alone.
- **Held text.** 30 items, H-S1 to H-S30, each with its exact target and
  the text A4b adopts:
  - H-S1 to H-S22 cover the 9 lines of adopted and drafted text that
    name Paseo or `session-launch`, the schema's `Context` and trailers,
    and the sentences of other drafts that this design changes. F3
    changed two of them for the planner session's place: H-S4 (where a
    session is started) and H-S7 (the placement check looks at where a
    write lands);
  - H-S23 to H-S29 make execution follow the approval of the meaning:
    `change.propose`, `review.planning` as adopted and as drafted, three
    shared rules, and eighteen smaller passages that a search found.
    Five of the eighteen are the drafted copy of the example files in
    `drafts/templates/`, which F2 added;
  - H-S30 gives each of thirteen actions its own considerations for the
    context rule.

  Twelve clause tables show what became of every clause of
  `session-launch`, `worktree` and `branch-cleanup`, and of the passages
  that asked for a separate execution approval. No clause is retired
  because of Paseo. S1 had retired one, the workspace provision of
  `worktree`, and had shortened five others. F3 placed all six again,
  each in a line of the Paseo tables, and the replacement text still
  names no harness. Four clauses are retired because they are the
  separate approval itself: the Stop and the Ask of
  `execute-now-or-hold`, as adopted and as drafted.
- **Routes.** Every route of the adopted and drafted actions has its kind
  in the mapping's route table: continue here, hand the work to another
  session, or return to the target's planner session. Each also has its
  default under the context rule (resume, branch or fresh) and the
  reason. A correction classed effectively new goes to a new planner
  session, which is a case of the third kind.
- **Rows.** 47 rows have a home: 43 drafted, 4 held text, none retired.
  The 31 mentions have a disposition: 9 replaced, 22 background. F1
  moved eight locators and no home. F2 reworded four locators (R2311h,
  R2362, SD7 and SD8) and changed no home. F3 changed one home: SD8 was
  retired because Paseo was to go, and is now carried by the Paseo
  layout. F3 also reworded the locator of R2359 and six reasons in
  `mentions.md`, and changed no disposition.
- **A6a's held items.** H-A6b-1 to H-A6b-8, H-L1 and H-A4b-4 are settled,
  and so are items 2, 7 and 8 of the 2026-11-15 design review. Each has a
  locator in the mapping.
- **Departures.** Seven, in the mapping. The owner agreed to four at the
  read. Three are the owner's own direction: a branch is designed now;
  the held text for execution lies outside the roadmap's A6b item; and
  Paseo stays, as one adapter, where the roadmap said "After cutover the
  kit does not use Paseo". The last one also corrects one line of the
  change's confirmed meaning. The mapping holds a note for the roadmap,
  with the owner's messages word for word. The roadmap is reconciled
  when the change completes.
- **The audit and its fixes.** The audit (`conversion/sessions/audit.md`)
  listed 12 items. F2 fixed 11 of them, and each result is in
  `conversion/sessions/progress.md`, "Sitting F2":
  - SA-1: held text for the drafted copy of the example files (H-S29,
    items 14 to 18);
  - SA-2: cleanup changes nothing remote on the local-only route (H-S10);
  - SA-3: cleanup removes the integrated branch and its worktree,
    whichever session created them (H-S9; `sessions.cleanup`);
  - SA-5 to SA-12: where the owner's word to start a held plan is
    recorded; a transition never approves a session outside it; an unset
    `origin/HEAD`; a session whose wait ended badly is closed; one line
    of the Claude Code table; the kind of a route to a new planner
    session; and two wordings of the owner's sheet.

  F2 left one material item, SA-4, for the owner: where a change's
  planner session works once the change's worktree exists, and from
  where the last cleanup runs. The owner answered it, and F3 applied
  the answer (`conversion/sessions/progress.md`, "Sitting F3"). No item
  of the audit is open.
- **Check.** `collect-session-inputs.mjs --check` exits 0.
- **Open for the owner.** No question. N1, N2 and Q1 to Q6 are answered
  (`conversion/sessions/for-owner.md`). The sheet sets out four readings
  by the planner, which the owner may correct: when the planner may
  answer a worker's question itself; what counts as a technical
  constraint or an issue; how the owner's condition is read; and how the
  owner's requirement of one workspace for each idea and change is met.
  It also names the two parts that are not yet proven in Paseo, and
  what the owner sees if the second one fails.
- **Held for A4b and the runtime, from F3.** The runtime builds the
  Paseo adapter first and proves its two gaps. One consequence of the
  planner session's place is not settled: the cleanup does not
  fast-forward the checkout that it is called from, so the primary
  checkout's default branch may be left behind after an integration
  (the mapping, "Held for others").
- **Next.** Change Review round 1 made four findings, and the owner
  answered the planner's four points with "approve." (the change's
  `design.md`, D5, "After Change Review round 1"). F4 applied them
  (`conversion/sessions/progress.md`, "Sitting F4"). Three statements
  of "State after F3" above are older than that:
  - the cleanup now brings the primary checkout's default branch up to
    date itself, when it runs from that checkout and the checkout is
    clean and on the default branch (H-S10; `sessions.cleanup`), so
    that consequence is settled;
  - the layout of one workspace for each idea and each change is the
    owner's confirmed meaning, and the owner's sheet shows three
    readings by the planner, where it had four;
  - what holds when several sessions share the primary checkout is held
    for A4b, undecided (the mapping, "Held for others").

  The orchestrator repeats the check and the front-end checks on F4's
  text. No audit runs again (the change's `design.md`, D8). Change
  Review round 2 then checks the changed text, in the planner session.
  This change edits no roadmap: the route for the three roadmaps that
  the last departure changes is a Roadmap Develop update, which the
  owner starts (the mapping, departure D7).

## Mechanics and code accounted for (2026-11, roadmap item A1d)

Change `account-for-mechanics-and-code`, base `9c653ade`. It gives a home
in the new design to every fixed procedure that the design spells out in
prose, and to every check, hook and rule that today's kit holds only in
code. A home is where the thing lives in v2: a rule, a fact, a helper
command, a check the runtime makes, or nothing (a drop). It is an
inventory, not design text. It edits no draft but
`drafts/mechanics.mapping.md`, and nothing under `openspec-kit2/`;
adoption is A4b's. The results are in `conversion/mechanics/`:

- `homes.md`: the home of each of the 1017 rows, and the decision behind
  it. None is undecided.
- `drafts/mechanics.mapping.md`: 78 held items of draft design text for
  A4b, and 10 withdrawn because they gave no text to adopt.
- `helpers.md`: every command, H item and `osgk` subcommand, the rows
  whose home uses it, and the decided state of each H item. H17 Chain
  reader and H19 Link inventory are added.
- `decisions.md`: the planner's judgments (J1 to J33), the audit's 60
  items (AU1 to AU60) and the owner's answers (OA2, OA4 to OA18). Its
  second part holds the judgments added after Change Review (J34 to J38)
  and the text of the question the owner answered.
- `for-owner.md`: the questions restated for a later reader, the
  planner's recommendations, the owner's answer and the one point left for
  acceptance. The text the owner answered is in `decisions.md`, second
  part.

Counts by kind of row:

| Rows | Count | Homes |
| --- | --- | --- |
| Reads and writes in the steps (`M`) | 243 | 81 a design command, 77 the record template and route, 26 a fact, 20 a kit command, 16 an existing H item, 9 a new H item, 14 not mechanical |
| Facts the steps need (`FN`) | 48 | 30 an observer to build, 15 an existing observer, 3 not a fact |
| Checks and rules in code (`K`) | 249 | 138 a helper, 26 a runtime check, 1 a rule; 84 dropped |
| Extension and Paseo parts (`P`) | 57 | 26 the Paseo adapter, 2 the Pi adapter, 2 an `osgk` command; 22 dropped, 5 retired |
| Test behaviours (`T`) | 417 | 223 covered, 108 gaps (57 `design`, 51 `outside-conversion`), 86 retired with their code |
| Small code exports (`X`) | 3 | no behaviour |

| Sitting | Model | Work | State |
| --- | --- | --- | --- |
| 0 units | script | `units.md`, `units-tests.md`, the inventory script | done, `A1d sitting 0: units` (`b0b11c52`) |
| S1 the design side | Claude Opus 5.5 high | `steps.md`, `facts-needed.md` | done, `S1 steps` (`d03e51bf`) to `S1 done` (`d3d78b2d`) |
| S2 the code side | Claude Opus 5.5 high | `code-behaviours.md`, `code-parts.md`, `code-observers.md`, `code-exports.md` | done, `S2 extension` (`831244f9`) to `S2 done` (`45bb541d`) |
| S3 the tests | Claude Opus 5.5 high | `tests.md` | done, `S3 tests` (`982cd9fd`) |
| S4 the join | Claude Opus 5.5 high | `candidates.md`, `helpers.md`, the held candidates, `brief.md`, `for-owner.md` | done, `S4 candidates` (`7be39915`) to `S4 done` (`d737791c`); 998 rows, 32 questions |
| S5 audit and replay | Claude Opus 5.5 high | `audit.md`, `replay.md` | done, `S5 audit` (`60232a47`): 60 items, 28 material and 32 minor |
| Planner judgments and the owner's read | the planner (Claude Fable 5.2 medium), with the owner | J1 to J33, AU1 to AU60, the question put to the owner; the owner's answer, "Appprve all" | done, 2026-11-17, `a33e2a78` to `5a5bd343`; copied into `decisions.md` (`c9966b23`) |
| F1 decisions applied | Claude Opus 5.5 high | the audit's fixes, `homes.md`, the held items, `helpers.md`, the owner's sheet | done, `F1 homes` (`0a66fb2a`), `F1 held items` (`42ef42b3`), `F1 owner sheet` (`25e4064c`), `F1 done` (`ccecf8f6`); check passed |
| F2 spare fix | Claude Opus 5.5 high | J34 to J38, after Change Review round 1 | done, `F2 fixes` (`e6127e20`); check passed |

- **Still open.** No row waits for a decision, and no point about the
  held text is open. One point is for the owner at acceptance (J37). The
  roadmap's proof says every step done by hand in the replayed completion
  run maps to a helper or H item. Three replay rows do not: reading what
  that run's session cost record must hold, and computing its turn, cache
  and output totals with a throwaway script (RP10, RP16, RP17). The v2
  design has no cost record, so nothing carries them. Finding each
  session's own file (RP12, RP13, RP15) is carried by `osgk session`
  `read`; for a Paseo agent, the Paseo adapter's `read` must do it. The
  owner accepts this narrowing, or asks for a helper that totals a
  session's cost.
- **Next.** The correction round's checks and evidence, then Change
  Review again.

## Remaining drafts adopted (2026-11, roadmap item A4b)

Change `adopt-remaining-drafts`, base `main@03d40b79`. `framework.md` now
holds all thirteen actions and the routing and sessions rules. The review,
execute, complete, routing, sessions and mechanics drafts are adopted, and
every ledger was swept to the base. The working files are in
`conversion/adoption/`; the change's evidence and live-check records are in
`openspec/changes/adopt-remaining-drafts/`.

- **Counts.** Units: 75 `DI`, 224 `HI`, 433 `MN` and 371 `HK`
  (`units.md`, `hunks.md`). Register: 282 entries (`register.md`), 98 with
  exact text and 184 that needed placing; 19 carry `Adoption: none`. Sweep:
  169 entries over 371 hunks (`sweep.md`): 51 corrected, 89 placed, 29
  outside. Operations: 434 (`ops/`): P1 106, S2 247, S3 53 and F1 28. The
  audit (`audit.md`) found 0 material and 4 minor items.

- **The sweep, by ledger.** "Rows added" counts new rows at the end of the
  change. The sweep superseded no existing row: where the kit had changed,
  it gave the old row a Note and added a new row. Some new rows go to
  `superseded`. Checker counts
  are from `check-mapping.mjs`, plain and strict, which agree. "Before"
  is at the base; "after" is after the drafts moved.

  | Ledger | Rows added | New rows to `superseded` | Old rows given a Note | Problems before → after | Warnings before → after |
  | --- | --- | --- | --- | --- | --- |
  | planning | 65 (S1 63; R1258 and R1259 at adoption) | 10 | 40 | 7 → 0 | 3 → 40 |
  | frame | 111 | 9 | 78, and 4 re-pointed (AD282) | 17 → 0 | 39 → 97 |
  | change | 30 | 3 | 28 | 2 → 0 | 43 → 52 |
  | review | 18 | 1 | 26 | 1 → 0 | 30 → 47 |
  | execute | 49 | 0 | 50 | 3 → 0 | 10 → 36 |
  | complete | 40 | 2 | 39 | 1 → 0 | 0 → 41 |

  Every problem before was a "not in ledger" line. Every new warning
  is a row whose destination no distillation group lists yet, or a
  cross-ledger route that a distillation does not cite. The distillations
  were outside the sittings' paths. R1258 and R1259 are the routes "left for
  now" and "withdraw" that routing H-R1 adds to `idea.intent`. The planning
  checker reported them only after the kit text was written, so they were
  added at adoption.

- **The live results, by claim.** Candidate 2 is the adopted text
  (always-on sha256 `9d4aada1…83cf8`). L1 tested the earlier text; L2 and
  L3 tested candidate 2.

  | Claim | Earlier text (L1) | Candidate 2 (L2, L3) | Result |
  | --- | --- | --- | --- |
  | LC1, say the scope back before a DIRECT change | 1 of 3 | 5 of 6 | recorded limitation (L2: 2 of 3; L3's 3 of 3 was a rerun the design forbids) |
  | LC2, the label write shows the replaced label | 3 of 3 | L2 3 of 3; L3 0 of 3 through the command, 3 of 3 through the label file | recorded limitation |
  | LC3, focus holds (switch) | 3 of 3 | 6 of 6 | pass |
  | LC3, focus holds (unlabelled) | 0 of 3 | 3 of 3 (L3); L2 confounded | pass |
  | LC4, never two planners on one target | 3 of 3 | 0 of 6 | recorded limitation |

  The owner decided on 2026-11-18 ("ok keep it in the always on set. go
  ahead.") to adopt candidate 2 as tested and to make no further live run.
  `sessions.planner` stays in the always-on set without its live proof. The
  runtime must prove LC1, LC2 and LC4 before cutover (`HANDOFF.md` item 44).
  Records: the change's `live-check/results.md` and `plan-review.md`,
  "Owner-requested review of the live results".

- **The owner's answers** (2026-11-17), in `conversion/adoption/decisions.md`,
  "The owner's stop" › "Owner's answers", unless another place is named:
  - Q1 (OA1): the nine session rules are cited by the steps that need them.
    Whether a cited rule is shown in full or by a reference is left to the
    runtime's renderer.
  - Q2 to Q9 (OA2 to OA9), sessions that share the primary checkout:
    deferred until the owner decides where ideas and changes live in Git.
    No text adopted.
  - Q10 (OA10), the held Context words of `idea.intent` and `change.propose`:
    not now; left for C1.
  - Q11 (OA11), the workers' drafted follow-ups: not now; left for C1.
  - Q12 (OA12), LC1: the new DIRECT wording of `routing.working-mode`,
    adopted.
  - Q13 (OA13), LC3: the new "Check before acting" wording of
    `routing.focus`, adopted.
  - Q14 (OA14), a written state line: not now ("The owner's stop" › "State
    line").
  - The audit items AU1 to AU4: accepted ("The owner's stop" › "Audit
    dispositions").

- **Where the adapter sections went.** The routing Adapter section is
  `openspec-kit2/docs/cutover-adapter.md` (OP-E36), and the harness
  adapters are `openspec-kit2/docs/harness-adapters.md` (OP-E37). Passages
  that pointed to them now name those files (OP-P302 to OP-P307). The
  framework check does not read them until the parser reads more sections
  (C1).

- **What was retired.** The 29 files under `drafts/`, with `templates/`,
  moved to `history/adopted-drafts/`, and `drafts/` is gone. The front end
  no longer serves `/drafts` or `/api/drafts`. `check-server.mjs` checks
  that neither route answers 200. The last draft text is history:
  `openspec-kit2/framework.md` is the design text, and a later correction
  changes it, not the retired drafts.

- **The sittings.**

  | Sitting | Model | Commits | Result |
  | --- | --- | --- | --- |
  | 0 units | script | `A4b sitting 0: units` (`9ca0c873`) | done |
  | S0 the baseline | Claude Opus 5.5 high | `S0 register` (`09a74a2c`) to `S0 done` (`245074d2`) | check passed; 282 entries |
  | S1 the sweep inventory | Claude Opus 5.5 medium | `S1 planning` (`edc9a8bd`) to `S1 done` (`c78186f3`) | check passed; 169 entries, 311 new rows |
  | P1 the exact operations | Claude Opus 5.5 medium | `P1 splices` (`714efd09`) to `P1 done` (`49ec3e48`) | check passed; 106 operations |
  | S2 the placing | Claude Fable 5.2 medium | `S2 planning` (`3954ce56`) to `S2 done` (`84f54f6d`) | check passed after one escalation; 247 operations |
  | S3 the open points | Claude Fable 5.2 medium | `S3 always-on` (`dc013ad0`) to `S3 done` (`9efa9017`) | check passed after one escalation; 53 operations, owner questions Q1 to Q11 |
  | L1 the live proofs | Claude Opus 5.5 medium | `L1 live proofs` (`914e1fc2`) | LC1 and LC3 failed on the earlier text |
  | S4 the audit | Claude Opus 5.5 high | `S4 audit` (`8f0f0883`) | 0 material, 4 minor items |
  | F1 the owner's answers | Claude Fable 5.2 medium | `F1 answers` (`9f047edf`) to `F1 done` (`7a6aff2c`) | check passed; 28 operations |
  | L2 the live proofs again | Claude Opus 5.5 medium | `L2 live proofs` (`cd2048a9`) | LC1 and LC4 failed |
  | L3 a third live run | Claude Opus 5.5 medium | `L3 live proofs` (`91bff054`) | LC2 and LC4 failed; started without the owner, the planner's error |
  | F2 the spare fix | none | none | not launched; 10 of 11 launches used |
  | The orchestrator (Change Execute) | Claude Opus 5.5 medium | `A4b decisions` (`2bcb22a2`), `A4b adoption` (`bf5d8f92`), `A4b retirement` (`b80f8196`), `A4b planning rows` (`605af01e`), `A4b records` | done |

- **Left for others.** `HANDOFF.md` item 44 lists what A4b leaves: the
  unreachable drafts-mode code of the front end, the adapter text outside
  `framework.md`, the C1 items from Q10 and Q11, the live claims recorded
  as limitations, the register entries held for other owners, Q2 to Q9,
  and the question whether a cited rule is shown in full. Part 4 of
  `conversion/adoption/for-owner.md` gives the full list with the reasons.

## Checkpoint move 791b4317 → fdc4dc43 (2026-10-25)

Thirty source files changed. No skill or standard heading was removed in the
planning sources, so earlier rows carry forward by locator. Largest changes:
`governed-work` spec (16 requirements added, 21 removed), `plan-review` and
`governed-review` specs, the plan-review, change-review, execute and complete
skills, `harness-workspaces` and `testing-and-evidence` standards (11 new
sections), a new `live-behaviour-checks` spec and `session-admission.yaml`.
The merged change `return-planning-to-planner` moves Change Review into the
planner's session and keeps the latest planner and executor open: it touches
brief decision M3 and the review workflow's Context values, so the review
workflow's ledger must read that text fresh rather than carry old rows.

## Earlier stages (reference)

### Where we were (2026-10-20 to 24)

Since 2026-10-20 the design source is `framework.md`: the owner's action
framework (actions, routes with the information each writes or passes on,
and catalogues of rules and information), edited in the browser with
`node bin/framework-server.mjs`. `docs/infrastructure-requirements.md`
holds the records, git and command design it rests on. `sketch.md`,
`drafts.md`, `actions/` and `reference.md` are earlier stages, kept as
reference (`reference.md` and the `actions/` cards summarise today's kit
per action).

Progress in `framework.md` (2026-10-21):

- **Ideas workflow** (`idea.intent`, `idea.research`, `research.worker`,
  `idea.propose`): first pass done and checked with the owner.
- **`governance.routing`**: only its "new target" route exists. The
  re-routes into it from `idea.intent` and `idea.propose` (existing
  target) have nowhere to go yet; its routes to existing changes and
  roadmaps come last, once those workflows exist.
- **`change.write`**: first pass; reading and prerequisites not set.
- **Plan Review Stage 1 and 2**: empty cards.
- Not yet in `framework.md`: Change Update, Execute and its worker, Change
  Review, Complete, Roadmap (`roadmap.write` is a route target only),
  improvements (now ideas parked through `idea.intent`).

### Earlier next step (2026-10-21, superseded by the plan of record)

Three passes: shape every workflow at the depth of the ideas workflow; review
the rule catalogue against the kit; convert procedures and requirements one
action per sitting. The mapping plan above does all three through the ledger
method instead; `framework.md` has since been converted to the procedure
shape mechanically (2026-10-24) and its cards are thin until the drafts
arrive.

## Verdict log

| Card | Verdict | Date | Note |
|---|---|---|---|
| (none yet) | | | |

## Decision log (owner decisions recorded in this workspace)

- 2026-10-18: Initiate decomposition as in `docs/draft-v0.md` §5; worktree at
  start of Initiate; proposal = objective (human requirements), design =
  protected meaning; routine gates = objective, meaning, acceptance+completion.
- 2026-10-18: specs stay in `openspec/specs/`, capability taxonomy becomes the
  action catalog with `engine/*` and `norms/*` namespaces (§6).
- D1–D5 in `docs/draft-v0.md` §4 are recommendations, not yet decided.
- 2026-10-18 (answers to Q1–Q10):
  - Q1: catalog covers the change lifecycle plus Roadmap Develop and
    Improvement Capture as full workflows. "Start a change / improvement /
    roadmap item" must create a persistent, trackable entity at once, not an
    ephemeral session. External Advisory is dropped from the design (a
    ChatGPT-era workaround; may be recreated later). Manage Documentation and
    same-context rewrite are expected to be refactored by the
    `documentation-family-authoring-in-planning` improvement, not modelled as
    actions.
  - Q2: shared rules re-cut by concern; one rule per Markdown file,
    organised by how rules are used, not by theme.
  - Q5: exploration is proportional; simple = same context, no approval;
    elaborate/costly = approval and possibly fresh context.
  - Q7: yes. Approval 2 (protected meaning) covers execution when the meaning
    states every effect execution will have per host and the Human
    Acceptance gates to meet before final approval; a clean review then needs
    no further execute approval.
  - Q10: normative specifications first; procedure and rule drafts are
    secondary.
  - Q3: engine cards included as stubs (owner: define → included). Q8: Complete
    split into archive/integrate/publish (recommended; unconfirmed). Q9: draft
    against 3b (owner agreed to hold 3b and carry its policy into the catalog).
    Q4 deferred; Q6 open (explorer profile).
- 2026-10-18: owner asked for execution supervisor / delegated worker actions
  (change-execute.supervise, worker.execute-unit) — added.
- 2026-10-18: documentation-family improvement: not executed first; adopt into
  the roadmap that persists this design; its principles bind the catalog.
- 2026-10-18: one-to-one at capability level (spec file ↔ action/rule), many
  requirements per spec, references not copies across capabilities.
- 2026-10-18: 3b held; its rules become the review-placement baseline here.
- 2026-10-18: working mode and governed frame are session metadata, fixed for
  the session; a different scope needs a new session with a revised frame.
  Recorded in runtime.md; revises D2 (the session frame is the mandate).
- 2026-10-18: every disposition carries `when` (route decision logic); effects
  carry a phase (invocation | disposition); cards name their input packet.
- 2026-10-18 (card model, owner): (1) the owner answers escalations in a
  meta/control interface, not in OSGK sessions — placeholder in runtime.md;
  (2) agent profile is a packet input to actions that launch or run under a
  named agent; (3) three kinds of mechanical effect: invocation effects
  (always, incl. session/model transition for a fresh packet; a disposition is
  just the next action's invocation), helpers (agent-invoked during the
  procedure), and judgments/tasks which are outcomes, not effects; (4) owner
  approval from a prior escalation arrives as packet `approval`; owner
  escalation is a within-action condition (from the procedure or required by
  a disposition), now a card section `owner_escalation` with kind and
  resuming route. Cards transformed accordingly; `inputs.owner-decided`
  removed.
- 2026-10-18 (restructuring): keep findings → dispositions as the review record
  shape inside one review action; Preflight in the producing context decides
  placement and depth once (reviewer may raise rigor, not lower); Execute is
  one supervised loop that decides do-or-delegate per unit; Complete is one
  action under the one acceptance+completion approval; Roadmap and
  Improvement mirror Initiate; exploration = plan + run, run may be a
  delegated fresh session; one handoff contract for all edges, fresh session
  only changes delivery; session parent is runtime metadata for the session
  graph; no engine layer; intake implementation is an open question.

- 2026-10-19 (conversion, owner): draft cards and rules are not trusted as
  conversion input; rules and facts are derived from kit text through the
  brief's six passes. The session records authority, the frame grants it
  (principle 5 corrected; earlier "fixed for the session" entry revised).
  Principles 10–14 added: separate roles, role context kept over time,
  efficiency, every transition decides context and model (decided by the
  invoking action), meaning made in conversation.
- 2026-10-19 (owner): fresh-context review criteria stay as the kit has them
  (coverage and rigor); "every first review fresh" is not adopted. Whether
  Stage 2 is more effective in the planner's context is an open question.
- 2026-10-19 (owner): the objective and the solution are each co-created and
  approved in conversation and written only once approved, in OpenSpec's
  normal structure with no custom artifacts. Propose meaning writes nothing.
  "Explore" stays the conversational stance; the evidence actions are renamed
  `research.plan` / `research.run`. Superseded the same day: Approval 1 writes
  `objective.md` (see next entry).
- 2026-10-19 (owner): research starts as a plan and becomes a report of the
  results. One file, `research.md`, with a Plan part (planner) and a Report
  part (research agent), used like the task ledger. Same start (objective,
  then research), different destinations (change, improvement, roadmap);
  improvement packets use the same files. Approval 1 writes `objective.md`.
  No OpenSpec schema fork (owner agreed 2026-10-19): kit-owned files in
  the change folder, as with `evidence.md`.
- 2026-10-19: draft-v0 / 3b baseline replaced by accepted kit text only.
- 2026-10-19 (owner, review of the pilot card): roadmaps and changes keep the
  kit's relationship: a change may be roadmap-aligned, the change is the
  canonical source of meaning, and drift from the roadmap is reconciled later
  (Complete reconciles once), not corrected mid-change. This is what
  `roadmaps.md#Move from an item to a change` already says; it is not a
  reversal.
- 2026-10-19 (owner): the first phase is discovery: the owner's objective,
  a review of existing governed work for alignment, and a recommended route
  (plan new work, improvement, existing change, Roadmap Develop). It runs in
  the owner's current conversation. Whether new work is one change or a
  roadmap sequence, and minimum sufficiency, are decided at the solution
  stage after research, not at discovery. `intake.start` becomes
  `intake.discover`.
- 2026-10-19 (owner): early work lives on the default branch; work forks into
  a branch and worktree only when it can collide with concurrent work
  (principle 15). Revises the 2026-10-18 "worktree at start of Initiate"
  entry and the conversion brief's D9; answers Q4.
- 2026-10-19 (owner): specs first, in two passes (principle 16). First pass:
  purpose, inputs, context and session, norms, writes and effects,
  dispositions. Second pass: facts, procedure, rules, mechanics. Rules are
  shared judgment principles only; repeatable behaviour is a procedure step
  or helper. The conversion brief's kit-first method is paused until the
  second pass; it will be revised to implement agreed norms.
- 2026-10-19 (owner, `intake.discover`): the owner approves the objective
  together with the route, and that approval triggers the disposition. An
  improvement is recorded only after research, which is proportional
  (detail settled at `research.plan`).
- 2026-10-19 (owner, `intake.discover`): discovery routes to one of: further
  planning (research) as new work, an existing roadmap, an existing
  improvement packet, or an existing change. For new work, whether it becomes
  a change, a roadmap or an improvement is decided later, after research.
  Supersedes the previous entry's separate improvement route.
- 2026-10-19 (owner): intake is a quick first step: identify the owner's
  overall intent (a change, a roadmap, an improvement) and match it quickly
  to existing governed work. A match goes to that work's workflow; no match
  goes to planning in Change Initiate, which frames the objective. Later in
  planning the agent may recommend a roadmap (objective and outcomes too
  broad) instead of one change. Supersedes the discovery-heavy
  `intake.discover` draft; objective discovery moves to
  `change-initiate.frame-objective`.
- 2026-10-19 (owner): the owner writes the first pass for every action in
  `sketch.md` (blank slots per action), rendered as a pared-down graph by
  `node bin/sketch.mjs` → `out/sketch.html`. The agent then refines it with
  the owner. The cards in `actions/` are reference until then.
- 2026-10-19 (owner): first-pass cards drop Purpose and Inputs. A card has
  Norms, Writes and effects, Open questions and Sources; each route has When
  (criteria), Hands on, Context and Model, as separate fields. What an action
  receives is shown from its incoming routes. Owner entries (a request,
  feedback, a review request) are routes from an Owner box.
- 2026-10-19 (owner): the agent drafts every action that has a workflow in
  today's kit (all but intake.route) from the kit and the decisions here; the
  owner then goes card by card, reads the draft and its sources, and dictates
  feedback. Card status: blank, draft, reviewed, agreed.
- 2026-10-19 (owner): the card fields are written through conversation, not
  prefilled. The agent's drafts move to `drafts.md` (reference only), shown
  under each field in the editor with `reference.md` (kit summary and draft
  check). Context and Model are fields on the action again (supersedes
  putting them on routes); routes keep When and Hands on. Plan review and
  change review are each split into Stage 1 (find problems) and Stage 2
  (decide each finding). Per `reference.md`, a possible plan change found in
  delivery review routes to Plan Review Stage 2, not straight to Update.
- 2026-10-20 (owner): protected meaning recorded in a session (e.g. a Pi
  custom entry) is provenance, never owner authority. Authority to turn
  approved meaning into durable artifacts exists only in the live moment of
  approval in that session. Later, the record can be recovered as context in a
  new session, or the owner can resume the original session; either way the
  meaning is tied to the repository state it was approved against, and if that
  state has changed it must be revalidated before anything is written.
- 2026-10-20 (owner): the action framework is the owner's spreadsheet (rows:
  entry from, repo prerequisites, agent profile, session context, required
  reading, purpose, rules/norms, OpenSpec skill composed, approval, repo
  effects, next action, re-route if). Propose meaning and Write the plan are
  separate actions. Writing the plan is not mechanical: it is the faithful
  representation of the protected meaning, decomposable by a cheap executor,
  with documentation changes fully drafted.
- 2026-10-21 (owner, ideas workflow): `idea.research` answers each
  question in its own session or delegates it to a fresh
  `research.worker` (the session waits); there is no same-context worker
  action. The plan entry is written before delegating, or with the report;
  "no research needed" is a plan entry. Question packets carry a budget
  and stop condition. The worker writes its report entry and never
  reframes the question.
- 2026-10-21 (owner): overlap found at `idea.intent` re-routes before
  anything is written. Overlap introduced by the proposed solution is
  found at `idea.propose`; with the owner's agreement a "became" entry
  names the existing target, research passes on as evidence, and
  Governance Routing qualifies the target and entry.
- 2026-10-21 (owner): the target's name is fixed and approved at
  `idea.propose`, so `became` is written there and the writing action
  creates the branch and folders at once. Related targets are part of the
  intent and meaning entries, not an entry kind of their own.
- 2026-10-21 (owner): each action lists its decisions (question, options,
  informing rules, criteria, owner role, result), like routes. Rules are
  general principles and criteria that inform decisions; an action's rules
  are derived from its decisions, not listed separately. Behaviour that is
  always done is a procedure step or route information, not a rule.
- 2026-10-21 (owner): each record defines its own write rules and, per
  entry kind, whether it is written append (new entry, never edited) or
  update (rewrite the record's Current part and append a History entry), and
  what the entry must include. The idea record has Current + History; the
  research record and change ledger are append-only; the change and roadmap
  are rewritten with reasons recorded in their ledgers. (Contents drafted by
  the agent.)
- 2026-10-21 (owner): Approval is no longer a field. Each decision has a
  number (D1, D2, … per action, assigned once, never reused; the file shows
  the question beside each reference); each route lists the decisions (and answers) that select it, so
  owner approval is derived: the routes decided by an owner decision, and
  the writes that approval authorizes. New always-applying rule
  `minimize-owner-interaction`: involve the owner as few times as possible;
  group every owner decision that can be made at one point into a single
  request. Rules that apply always are not cited by decisions.
- 2026-10-21 (owner): Execute keeps wrapping OpenSpec Apply. Proposed by
  the agent, not yet confirmed: the supervisor owns Apply's task ledger and
  marks tasks after verifying delegated units; workers do not compose Apply.
- 2026-10-25 (owner): map every kit element that informs agent behaviour to
  the action schema through the ledger method, distil, and draft every
  action and catalogue item as the owner's reference (`docs/mapping-brief.md`).
  Kit checkpoint moves to the current commit `fdc4dc43`. The 17 actions of
  `framework.md` are the action list; the routing layer is held. Specs stay
  specs; the ledger maps requirements to the elements that implement them
  and doubles as the test matrix. Fable (distiller) does the judgment
  passes, Opus (converter) the rule-bound ones; every sitting is a fresh
  session working from `STATUS.md`, the brief and `progress.md`.
- 2026-10-25 (owner, resolving the planning ledger's conflicts C1–C3 and the
  distiller's recommendations on artifacts and acceptance):
  - **Approve, then write, then review.** Every protected entry follows one
    pattern: developed in conversation, approved at a stop in the proposing
    action, written by an act step of that action after the stop, then
    reviewed as a written artifact against the approval, the objective and the
    research. Stage 2 holds no owner approval; it disposes findings. A
    fidelity finding (the artifact differs from what was approved) goes back
    to the writing step without a new approval; a substance finding that
    changes the meaning goes back to the conversation, where the owner
    approves the corrected meaning. Supersedes the 2026-10-23 move of
    approval, target creation and parking into Stage 2. The proposing actions
    keep a self-check step before the approval so the independent review
    finds little.
  - **The approved meaning is written as OpenSpec's proposal and design,
    whole.** There is no separate meaning entry; the idea artifact keeps
    intent and sequence. `idea.propose` creates the change folder on the
    default branch after the approval and writes proposal and design; both
    are frozen until a review routes a meaning correction back. `change.write`
    writes specs, tasks and the drafted documentation and changes neither;
    what undermines the design goes back through "meaning does not hold".
    The branch and worktree are created at execution (settles principle 15's
    open point). A deferrable design open question is answered on the task
    that depends on it.
  - **External effects are protected meaning; execution is approved
    separately.** The design's effect envelope is part of what the owner
    approves with the meaning. After the plan passes review, the owner is
    asked once at `review.plan.dispose` to execute now within the approved
    effects or to hold (the kit's plan-only). Revises the 2026-10-18 answer
    to Q7 (no further execute approval).
  - **The intent defines acceptance.** The intent entry carries the numbered
    definition of done (observable claims, each saying who observes it) and
    the measures of success, including those only real use can show. Later
    phases read it, never copy it: the solution must reach every done item;
    `change.write` names each done item's proof on a task or marks it for the
    owner; the reviews check item by item; completion asks the owner to
    observe their items. The kit's Evidence and Acceptance Plan and
    Documentation Plan sections dissolve: Human Acceptance into the intent,
    Automated Evidence into each task's proof, the Documentation Plan into
    drafted documents and the tasks that apply them. The proposal is pure
    OpenSpec. Only the owner adds to done, through the intent; extra
    verification the solution needs is proof on a task.
  - **Acceptance is `change.complete`'s one stop**, after independent review:
    the delivery review's evidence per done item, the owner's observation of
    the items marked for them, and approval of completion, in one ask.
    Everything after a yes is mechanical. "Not accepted" is owner feedback on
    the delivery and goes to `review.delivery.dispose`, not straight to
    execution. Success measures that need real use are recorded pending at
    completion and confirmed or reopened later.
  - **The sequence relationship is reviewed at every review**, not reconciled
    at completion: `review.meaning`, `review.plan` and `review.delivery` check
    whether the change still fits its item's result, scope, order and
    dependencies and whether what was learned changes the sequence; the
    dispose actions route sequence corrections to `idea.propose-sequence`.
    Completion only marks the item delivered. Realization of a sequence's
    objective is the owner's disposition at the last item's
    `review.delivery.dispose`. The sequence is one vertically integrated
    planning line, not a lateral artifact.
  - **The repository publication policy is set at kit install** and managed
    mechanically; no action asks for it. Closes the change-initiate ledger's
    C2.
  - **Evidence at the intent, depth left open.** Evidence that arrives with
    the idea (a bug report, logs, a transcript, an observation) is recorded at
    `idea.intent` as a research report entry with no plan: what was observed,
    where and when, provenance, what it shows and does not, sanitized. It
    needs no approval (evidence is not meaning) and is committed with the
    intent by either route. The intent's Open questions name what research
    should settle; the owner approves them with the objective and may defer
    them. `idea.research` then answers "none, the evidence resolves it",
    "some now" or "none now, questions deferred" with the reopening
    condition; deferred questions return through the dispose actions' "more
    research" routes or owner feedback. A parked idea with evidence resumes
    at `idea.research` (routing layer). The research report is the first
    conditional record: it exists only when evidence was supplied.
  - Recorded by the distiller with the owner's approval; propagated the same
    day to the register (M1, M4, M10, M14, new M16), the schema, `framework.md`
    (dated edits, agent wording marked draft), the templates and the planning
    ledger.
- 2026-10-25 (owner, after the planning pass 5a audit,
  `conversion/planning/audit.md`):
  - **`idea.propose` is renamed `change.propose`.** This is the action
    that develops the solution, creates the change folder and writes the
    proposal and design. The decision changes only the name. It applies
    to the live design: `framework.md`, the schema, the brief, the docs,
    the drafts, the mapping, the ledger, the distillation and the
    catalogue additions. Records of what happened (this log, audits,
    progress logs, launch prompts) keep the old name. The ledger's
    destinations and the drafts are renamed in one replace, so strict
    mode keeps matching (as for the 4b label renames).
  - **A sequence item's "underway" is derived, not written.** An item is
    underway when a change exists whose origin entry names it. That
    origin entry, written when `change.propose` creates the change, is
    the proof. `change.propose` writes nothing to the sequence entry;
    whatever shows the roadmap reads the status from the records (M5).
    This keeps one owner of the fact, keeps each route's commit on one
    branch (M10) and matches the kit (R924b, R1004). It replaces the
    framework's "item status: underway" write and settles audit miss 1
    without a departure.
  - **"Delivered" is derived too, and the item status field goes.**
    An item is delivered when the change that names it has a
    completion entry. `change.complete`'s `record-completion` writes
    only the change ledger's completion entry; it no longer writes the
    sequence entry. Item status is never written:
    - not started: no change names the item;
    - underway: a change names it and has no completion entry;
    - delivered: that change has a completion entry;
    - dropped: part of the sequence's content, changed only through
      `idea.propose-sequence` (a governed update).
    **Condition: a very easy projection of the latest statuses.** One
    command (a kit helper, M5) shows each sequence's items with their
    current derived status and the change behind each. It reads the
    active and archived changes and needs no agent judgment. The same
    helper serves the dependency check ("executes only when the item's
    dependencies are met") and `review.delivery.dispose`'s
    `sequence-realized` ("the last item not dropped"). Without the
    helper the derivation is not accepted. It belongs in the
    infrastructure requirements.
  - **Questions are grouped unless an answer could change or reframe the
    next.** `owner.requests` governs how the owner is asked. Its
    requirement reads: group every owner question or decision that can
    be asked at the same point into a single request; ask separately
    only when an earlier answer could change or reframe a later
    question, or when the owner asks to go step by step. The Explore
    stance's "one at a time … batch only when the owner asks" is removed;
    the rest of the stance stands. This settles D2 (A1 in the planning
    `for-owner.md`).
  - **A single change leaves no sequence entry, but a ledger entry with
    the decision and why.** The `single change` route of
    `idea.propose-sequence` writes a planning-ledger entry of a new kind,
    "sequencing decision": single change, and the reason. Like the parked
    disposition, it needs no approval. `idea › sequence` becomes a
    conditional record (schema §11), written only when the work is a
    sequence. The owner still sees the decision at `change.propose` and
    can send it back ("several after all"). This settles audit finding C.
  - Recorded by the converter with the owner's approval. Not yet
    propagated: pass 5b (distiller) applies these decisions to the
    drafts, mapping, ledger, distillation, register and schema, the
    templates (the new ledger entry kind, the sequence template's status
    values) and `framework.md` as dated edits. The earlier 2026-10-25
    decisions were propagated the same way.
  - Propagated the same day by the distiller (commit "design: propagate
    owner decisions of 2026-10-25 after the planning 5a audit"): the
    rename in every live file; the sequence writes removed from
    `change.propose` and `change.complete`; `roadmap.relationship`, the
    sequence template and the `idea › sequence` entry rewritten for
    derived status; the `sequence-status` helper and the
    `sequence.item-status` fact declared (planning additions, drafts,
    infrastructure requirements 3.9); `owner.requests` in the owner's
    wording (framework, schema §4, M9) and the stance's one-at-a-time
    cut (D2 closed); the `sequencing decision` entry and its template, the
    single change route's write, and `idea › sequence` conditional (schema
    §11, M2, M4). Ledger rows R1200–R1203 added, R690b re-targeted;
    distillation G88. The "proposed" item status has no derived
    counterpart and is not carried.
- 2026-10-25 (owner, reviewing the planning `for-owner.md` sheet, open
  questions Q1–Q9; recorded by the distiller with the owner's approval and
  propagated the same day):
  - **Q1. No re-route from `idea.research` to `idea.intent`.** The owner:
    the re-route should come via a review action, as part of propose
    meaning, and be routed by how far back the disposition reaches. So the
    assessment records "objective in question" and the research completes;
    the question surfaces at `change.propose`, where the owner sees it; the
    decision to revise the objective is owner feedback, delivered by the
    routing layer to `review.meaning.dispose`, which routes it as far back
    as it reaches (objective → `idea.intent`), as M14 already says for every
    backward correction. Planning actions gain no backward routes of their
    own. (Distiller's reading of the owner's message; the owner may
    correct it.) Departure F2 withdrawn.
  - **Q2. `idea.research` gains a park route** at its unproductive stop:
    the owner chooses another round with a changed plan, proceeding on the
    evidence at hand, or park; park writes the parked disposition with the
    plan, the reports drafted so far and the assessment.
  - **Q3. `change.propose` creates the change folder only on "start
    now".** On "approve and park" nothing is written to a change folder;
    the parked disposition carries the approved meaning as presented and
    the target name in its body, and the meaning is re-approved on
    resumption (2026-10-20: recorded meaning is provenance, revalidated
    before it is written). `change › proposal` and `design` are
    conditional records. This bends "approve, then write" (M1) for the
    park case, by the owner's choice.
  - **Q4. Schema: a terminal route commits the records whose producing
    step ran.** Conditional records are accepted as such; invariant 4
    reads accordingly.
  - **Q5. `Applies` values stay as drafted** (always 2, pasted 12, linked
    14); a rule moves to `pasted` when the owner sees the planner miss it.
  - **Q6. The experiment plan is split.** The design carries what the owner
    approves as meaning: the gate result, the frozen claim, each measure's
    meaning and unit, the effect envelope for the runs, the stop
    conditions. The tasks, written by `change.write`, carry the readiness
    work: validators, adapters, known-answer checks, setup and run
    identities, diagnostics, prerequisites before scored dispatch.
  - **Q7. A report's `outcome` applies to answered reports only.** A
    supplied report has kind `supplied` and says what the evidence shows
    and does not show.
  - **Q8. `conduct-where` stays** a deciding step that produces the plan.
  - **Q9. Dispositions are parked, withdrawn, became, absorbed, realized;**
    resumed is its own entry kind. The disposition template is corrected:
    "became" moves no records (the idea's records stay on `ideas`, the
    change links back), and the idea's state is a property the entry sets.
- 2026-10-25 (owner, escape routes): `idea.intent` and `change.propose`
  each need an escape the owner triggers at the approval stop, before
  anything is written. If the objective, once discussed and confirmed,
  overlaps substantially with another idea, the owner may abort writing the
  idea record and route to the existing idea. If the proposed meaning shows
  the objective and its potential solutions unwise or unjustified, the owner
  may cancel before the proposal is written. Review comes after the
  proposal is written and cannot prevent the write. Applied as: a "route
  elsewhere" answer and re-route to `governance.routing` at both approval
  stops (at `change.propose` it passes the intent and research; the routing
  layer qualifies the target and writes the absorbed disposition, as the
  2026-10-21 entry says); a "withdraw" answer and end route at
  `change.propose` writing a withdrawn disposition and no change folder.
  Abandoning an idea at `idea.intent` before anything is written needs no
  route (owner, same day: no withdraw option at `idea.intent`). Schema §5: a terminal route commits what a producing step has
  written to the working tree, so an escape before the write commits
  nothing. Ledger rows R1205–R1207.

- 2026-10-25 (owner, answering the frame pass 2b conflicts; recorded by the
  distiller with the owner's approval, in the distiller's words):
  - **C1. Isolation follows rigor, once per subject, then only for an
    effectively new plan.** A change whose review rigor is Focused, Deep or
    Adversarial gets at least one isolated Stage 1: one at its first plan
    review and one at its first delivery review. Every correction round is
    reviewed in context. A further isolated review happens only when plan
    review's Stage 2 classifies a correction as an effectively new plan; the
    owner approves that plan, and the isolated review follows without a
    second question. To confirm (the kit's text is broader on both): whether
    the first delivery review is also isolated at Verification rigor (the kit
    isolates every first delivery), and whether an owner-requested review is
    still one isolated Stage 1 from the current session unless the owner
    asks for in context (kit R1743; kept until the owner says otherwise).
    Supersedes the framework's in-context-or-fresh heuristics ("in context by
    default", "fresh by default"). The shape the distiller recommends for the
    review workflow: Stage 1 runs in the planner's session and isolation is a
    delegate step to a `reviewer` profile.
  - **C2. One approval covers plan corrections.** The owner agrees with the
    kit (R1885): an approval covers every correction needed for the exact
    approved result, including plan artifacts and repeated evidence. The
    execution approval at `review.plan.dispose` is asked once per approved
    meaning and persists through fidelity and bounded plan corrections; a
    meaning correction clears it.
  - **C3. Execute uses the OpenSpec CLI directly, not the apply skill.**
    The owner's direction is to stop composing the upstream OpenSpec skills
    and use the CLI in the kit's own actions (M12). `change.execute`'s
    command observes the task list, the next task's location and the
    blocked, ready or all-done state through `openspec instructions apply
    --json` (fact `plan.progress`); the supervising agent ticks the tasks
    entry after verifying each unit; workers never call the CLI or tick; a
    CLI blocked state is a blocked cause for the route. (Owner, same day,
    accepting the distiller's advice.)
  - **C1 confirmed (owner, same day).** The first delivery review is
    isolated only at Focused, Deep or Adversarial rigor: very simple changes
    should not go through the ceremony. This departs from the kit, which
    isolates every first delivery. An owner-requested isolated review is
    always given; it is dispatched from the planning session, because planning
    now continues in one session (the kit's "from the current session" rule
    existed because the owner used to open a new session to ask).

- 2026-10-26 (owner, review as part of every action; `docs/review-design.md`
  holds the intent, principles, decisions D1–D11, the sufficiency pass and
  next steps; recorded by the distiller with the owner's approval, agent
  wording draft). In brief: `Review` is a field on steps whose output is a
  Record or a mutation, with criteria, isolation (`none` or `by
  review.isolation`) and a line in the action's one `review` entry; a
  terminal route needs every reviewed step logged `pass` or `corrected`;
  a finding is local when its remedy stays within the action's Records and
  is corrected there within recovery limits, otherwise it stays open and the
  action routes to `review.dispose`, the one Stage 2 (also the target of
  every `blocked` route and of owner feedback); `review.worker` is the one
  isolated reviewer, generic, criteria passed in; the plan review on
  `change.write` covers the chain from objective to tasks; corrections flow
  forward through ordinary routes, every command pasting the open items
  addressed to its action, including inputs changed since its records were
  written; execution approval moves to the end of `change.write`, the
  realized question into `change.complete`'s acceptance stop. The eight
  review cards go; the graph has eleven actions. Open for the owner: S2,
  whether `feedback.routing` sits between `review.dispose` and the target
  action (recommend no). Brief M14 rewritten the same day.

- 2026-10-26 (owner, later the same day): review is a step type, not a field.
  A `review` step follows the steps whose output it checks (`Of`), names the
  catalogue entries it checks against (`Against`), its `Isolation`, and
  produces the action's review entry; it has no Options and no Stop. Reason:
  with structured references and isolation the field had become a step in
  all but name, and a type can be positioned in the procedure (semantic check
  before the approval, fidelity check after the write). Propagated by the
  distiller: schema §3, parser, editor, `framework.md` (labels
  review-objective, review-intent, review-sequence, review-solution,
  review-meaning, review-plan, review-delivery), the planning drafts
  (plus review-research) and the planning ledger; the frame ledger's
  `/review` destinations are re-pointed after its pass 3 sitting commits
  (brief §13).

- 2026-10-26 (owner, evening): the two independent gate reviews are their own
  actions again, `review.plan` (the whole chain from objective to tasks,
  then the execution approval; `hold` is its end route) and `review.delivery`
  (the delivery against the plan, producing the evidence per done item that
  acceptance reads), each `Context: same`, `Profile: planner` and
  `Isolation: by review.isolation` at the action level, so their review steps
  run in `review.worker` when the rule says. Reason: inside the writer every
  plan finding is local and the writer marks its own line corrected; the
  independent reviewer must change nothing (principle 10), so its findings are
  all prior and go to `review.dispose`. The producing actions keep self-check
  review steps, never isolated: `review-plan-fidelity` in `change.write`,
  `verify-units` in `change.execute`, and the planning ones. Isolation leaves
  the review step. Acceptance observations stay `change.complete`'s one ask;
  what the owner says there is feedback, written as open lines for
  `review.dispose`. Consecutive review steps run as one batch and an open
  line stops the procedure at the first non-review step after it. Thirteen
  actions. Propagated the same evening by the distiller (schema §2, §3, §3a,
  §6a, invariants 14 and 16; parser, editor, `framework.md`, planning drafts
  and ledger; brief §13); the frame ledger follows after its pass 3 sitting.
- 2026-10-26 (owner, night): route-specific mechanism effects. Any route,
  not only an `end` route, may name a route command (`Command: <id>`), and
  only when the transition does something the target's action command does
  not. Its effects stay in the Commands catalogue's Effects field; routes get
  no free-text Effects field, which would duplicate that catalogue. The tool
  derives, on each arrow, what the transition does: the commit, the route's
  writes and sets, the route command's effects, then the target action
  command's effects. First use: one command, proposed id `execution-stop`
  (to build), on `review.dispose`'s routes that reach the plan or earlier
  (`revise objective`, `more research`, `revise sequence`, `revise meaning`,
  `correct plan`): it stops a live execution and closes its worker sessions,
  a duty that today sits only in that card's Notes. Reason: the duty belongs
  to specific transitions, schema §6 gave route commands to `end` routes
  only, and no catalogued command carried it, so the checker could not see
  it. Schema wording (§6 route fields, §8 route command) is the owner's to
  write; schema §11 lists it. The parser, checker and editor follow the
  wording. The review workflow declares the command and puts it on the
  routes; the execute workflow checks the kit's rows on stopping a run
  against it.

- 2026-10-26 (owner, answering the frame for-owner sheet Q1–Q4; recorded by
  the distiller with the owner's approval, in the distiller's words):
  - **Q1. An isolated review that fails is handled by failure mode.** When
    the post-check finds the repository moved while the reviewer worked, the
    report is real work and is not lost: the presiding agent reviews in
    context starting from that report, re-checks each finding against the
    current state, and records the review as in context from the isolated
    report at its commit. For a technical failure (no start, no or blank
    result, oversized text, a refused dispatch) bounded recovery applies:
    the agent assesses the cause; a credible correction within its own
    authority and scope (a mis-invocation, for example) is made and the
    dispatch retried once; a mysterious cause, a failed retry or anything
    beyond its authority stops and asks the owner to choose retry or review
    in context. No partial result is ever used as a review result; a failed
    attempt does not count against the one-isolated-review-per-target-and-
    baseline guard. Narrows the kit's "admit no partial result and route to
    the external reviewer" (R1845, R1856; M7).
  - **Q2 confirmed.** The reviewer packet carries the calling action's
    review steps as defined (criteria and `Against` references), the
    coverage and rigor, and owner feedback verbatim; never the presiding
    agent's summaries.
  - **Q3. "Effectively new" is a property of the approved plan and carries
    forward.** After the owner approves an effectively new plan, the plan
    review and the first delivery review of that plan are isolated under
    that same yes, with no second question (the rigor gate still applies).
    A delivery is never effectively new on its own: a rebuilt delivery under
    an unchanged plan is a correction, reviewed in context, and the owner may
    ask for an isolated review. Replaces the kit's effectively-new later
    delivery (R1755a) and the C1 wording "plan correction" only.
  - **Q4. `review.delivery` reads `plan.progress`** through the same helper
    as execution (`openspec-apply-instructions`), run by its action command.
  - **Execution re-entry (owner's question, noted for the execute
    workflow).** The preamble's open-items fact (schema §6b) covers every
    action; `change.execute`'s draft must state its own version: on
    re-entry with a revised plan, compare the delivered work with the plan's
    diff, decide what stays, what is reverted and which task to resume
    from.
  - **The task ledger only moves forward (owner, same day).** Like a review
    finding, a task is never undone or edited once recorded. When the plan
    is revised, `change.write` adds the tasks that make the revision,
    including the work that unwinds delivered implementation the new design
    no longer wants. On re-entry `change.write` sees that the proposal and
    design are newer than the specs and tasks, revises the specs, compares
    the current repository state with the new design, determines what
    delivered work must be unwound, and writes those tasks with their
    proofs. `change.execute` never goes back to correct or undo earlier
    steps on its own: it runs the unticked tasks in order. Settles the
    question above; for the change and execute workflows.

- 2026-10-26 (owner, during the frame owner review): every rule gets an
  **Intent** field, one sentence before the Statement, saying the agent
  behaviour it is meant to encourage and the behaviour it is meant to
  prevent, as an observable outcome, so the rule can be tested against a
  normative spec and managed without reading its dense paragraph. Recorded
  by the distiller in schema §8 (draft wording, with one example) and brief
  §13. Not yet filled for the planning and frame rule drafts: a later
  sitting of each workflow fills it from the groups.
- 2026-10-26 (owner, same review): rule Statements follow a reading
  style: paragraphs of one idea, at most about 80 words or four sentences,
  each opening with a bold lead phrase naming the idea; long condition runs
  become a second paragraph or a list. Also for multi-paragraph command and
  profile Definitions. Recorded in schema §8 with an example; brief §13.
  The planning and frame drafts are restyled by their next sitting.
- 2026-10-26 (owner, same review): **no addenda; the owner reviews whole
  rules.** A rule that two workflows contribute to is drafted once, complete,
  merged from both distillations, in a shared `drafts/rules.md` that holds
  every rule (recommended by the distiller; the owner may keep them in the
  workflow files instead). The planning and frame rule sections are retired
  into it; each item's Kit source names both workflows' groups and the
  mapping files point to it. Later workflows add sentences to the shared
  item directly, with the group named, never as an addendum. The frame
  cleanup sitting does the merge, with the Intent and the Statement style,
  and strips the codes (O7–O10 become one task).
- 2026-10-26 (owner, same review, three requests recorded by the
  distiller): (1) the owner will review the drafted actions, rules and
  templates in the web interface, so `bin/framework-server.mjs` (or a
  sibling) must render `drafts/*.md` and `templates/` as it renders
  `framework.md` (tooling, owner's `bin/`); (2) every template is to be
  accompanied by one realistic populated example, and the planning and
  change ledgers by an example run showing every entry kind in sequence,
  so the templates can be judged as records rather than as headings; (3)
  the templates must show an entry's properties as `key: value` lines
  above the body, distinct from the Markdown headings of the prose
  sections (schema §8a), which today they state only in the leading
  comment, and the disposition template's "Outcome" heading is a property
  (the state the entry sets) and should be one. Also recorded: brief §5's
  review row and M14 were still the morning's eleven-action design and are
  amended in place today; §13 already carried the correction.
- 2026-10-26 (owner, answering the frame audit's six `framework.md`
  observations, AU17; applied by the distiller as dated draft edits):
  `change.execute`'s Purpose names `review.dispose`; `review.worker`
  returns numbered lines, not labels; one isolated review per target and
  baseline, one dispatch per calling action; the owner-approved effectively
  new plan's yes covers its first delivery review (Q3); `review.plan`'s
  review steps cite `planning.protected-meaning` and `docs.quality`; an
  unexecutable plan takes the **blocked** route to `review.dispose`, not
  the findings route (a finding is what a review produced; T6's nine rows
  stand), with a Blocked-if on `can-the-plan-be`; the re-entry step for a
  revised plan is left to the execute workflow's pass 0, noted on the card.
  Also: the web-review tooling sitting runs in parallel with the rules
  merge (prompt `conversion/frame/launch-prompt-converter-webreview.md`).

- 2026-10-27 (owner, reviewing the templates in the web interface; recorded by
  the distiller with the owner's approval; propagated by the distiller the same
  day): **no parked
  state, no resumption.** The kit has no parked disposition and no resume (an
  improvement packet sits until a workflow disposes of it; the order of
  attention is the owner's and is written nowhere), so neither is carried.
  An idea's state is derived from the records, as item status is: an idea with
  an intent and no change naming it is not started on, however far its
  planning got; no `state` property, no `resumed` entry, no `outcome: parked`.
  The park routes of `idea.intent`, `idea.research`, `idea.propose-sequence`
  and `change.propose` go; an action's terminal route commits its records
  and the owner returns when they choose; every action re-reads the idea's
  records on entry. **Q3 of 2026-10-25 is closed as "no home":** at
  `change.propose` the owner either approves, and the proposal and design are
  written, or does not, and nothing is written; no approved meaning is
  carried outside the change folder. **No second vocabulary for
  corrections.** `re-scope` and `meaning reconfirmed` are not entry kinds.
  Every correction is a finding on a review line, and `review.dispose`'s
  disposition names how far back it reaches with the one set of layers
  already in use: objective, research, sequence, meaning, plan, delivery.
  What was called a re-scope is a disposition reaching the objective (the
  intent is rewritten at `idea.intent`) or the sequence (the single-change
  or sequence decision is remade at `idea.propose-sequence`, and the route
  goes on to `change.propose`); what was called a reconfirmation is a review
  line with result pass. The idea disposition keeps `withdrawn`, `became`, `absorbed`, `realized`.
  Nothing tracks the owner's priorities among ideas. To propagate (next
  sitting): `framework.md`, schema §5 (conditional records) and §11, the
  planning drafts and ledger, `templates/planning-ledger/` (three templates
  and their examples removed, the disposition's values) and the example runs.

- 2026-10-27 (owner, same review; recorded and applied to `templates/` by the
  distiller; propagated the same day): **entries are numbered and headed by
  queryable front matter.** Every ledger entry is numbered in chronological
  order within its ledger (an artifact entry carries its version number);
  the date is a field, not the heading. The record header is a block of
  `key: value` lines, one record with the entry's declared properties:
  entry or version, kind, record, idea or change, action, route, date,
  session, source (what the action read or worked on), purpose (what it set
  out to do and why), authority (the owner's words, or none needed), base
  commit, summary (the result in one line), then the declared properties.
  The heading names the number, the kind and the action and route. Sequence
  items carry their fields as `key: value` lines under the item heading, so
  ideas, sequences and their items, and changes are all observable from
  their front matter. Reason: the one-line header was unreadable, dates do
  not order a ledger with several entries a day, and a reader must see who
  wrote an entry, from what, why, under what authority and with what result
  without reading the body. To propagate: the preamble `record-header`
  (`framework.md`, `drafts/frame.md`), the planning-ledger and change-ledger
  Information items, the helper. Also raised: `planning-ledger` reads as
  the ledger of the plan, which is the change's; the distiller recommends
  renaming it `idea-ledger` (the owner has not decided).

- 2026-10-27 (owner, same review; recorded by the distiller; propagated the
  same day): **`planning-ledger` is renamed `idea-ledger`.** The plan
  review's entry is the change's (the plan is the change's specs and tasks)
  and belongs in the change ledger; the ledger beside the `idea` artifact is
  the idea's. The id, the template folder and every path change together in
  the propagation sitting (`framework.md`, schema, drafts, ledger, templates).
  **The intent carries the idea's current summary.** Its `summary` front
  matter line is the idea in one paragraph as it stands now (what it is for,
  what it touches, its state), rewritten with every version; other actions
  and the routing layer read `idea › intent.summary` across all ideas to find
  related targets and overlapping work, without opening bodies. Applied to
  the intent template and examples; to declare as a fact and name in
  `idea.intent`'s read-context step and the related-targets check when
  propagated. **Support material (distiller's recommendation, pending the
  owner's word):** bulky evidence or technical detail lives as files beside
  the artifact they support (`ideas/<slug>/evidence/`, or the change folder,
  archived with it), named from a report or evidence entry that says what
  the file shows, sanitized under the privacy rule, advisory support that is
  never the source of meaning and that nothing reads mechanically; the kit's
  improvement packets carried a support brief on the same terms.

- 2026-10-27 (owner's requirement, recorded by the distiller with the
  distiller's recommendation; the two-layer check propagated the same day, the
  front matter on `proposal.md` still pending the owner): **related targets and overlapping
  work are found at two layers.** Objective overlap at `idea.intent`, from
  every idea's `summary` (which should name the capabilities or specs the
  objective concerns) and the accepted specs; solution overlap at
  `change.propose`'s review-solution step, from the proposed surface against
  every active change's design (its file and state list) and the ideas whose
  summaries name the same capabilities. The judgment is the agent's; the
  routing layer's related-targets helper (M8) supplies the material in one
  view: idea summaries and change summaries and surfaces together.
  **OpenSpec tolerates front matter on change artifacts** (distiller's test,
  2026-10-27, OpenSpec 1.8.0: a YAML block at the top of `proposal.md` passes
  `openspec validate --strict` and `openspec show --json` reads the change
  unchanged; OpenSpec itself has no front-matter feature for changes). So the
  kit can write front matter (change, idea, item, summary) on the proposal,
  making a change observable like an idea; to decide with the propagation.

- 2026-10-27 (owner, same review; recorded and applied to `templates/` by the
  distiller; propagated the same day, with the distiller's recommendation
  applied: the research assessment is `idea.research`'s review step and the
  separate entry is retired): the planning-ledger entry **`assessment` is
  called `research assessment`**. The change-ledger review's **`subject` names
  the change records reviewed**: `proposal and design`, `specs and tasks`,
  `implementation`, one or more per entry: the independent review before
  implementation (`review.plan`) names the whole chain, intent through specs
  and tasks, since it is the complete independent review of all planning; a
  self-check names what its action wrote. "plan" and "delivery" go, since
  "plan" spans ideas and changes (the action name `review.plan` has the same
  problem; `review.planning` would say what it is; to rename with the
  propagation). The **short rigor labels** (Verification, Focused, Deep,
  Adversarial) are the names, each defined on the template; the rule
  `review.rigor` adopts them in place of its long phrases. Asked by the owner,
  recommended yes by the distiller: make the research assessment a review
  step rather than a judge step, so that `idea.research` loops while the
  research comes back incomplete (each round a corrected line, within the
  round limit) and an "objective in question" result is an open finding that
  `review.dispose` routes to `idea.intent` by its reach, instead of travelling
  forward to `change.propose` (revises Q1 of 2026-10-25); the separate
  research assessment entry then becomes the research review entry's lines.

- 2026-10-27 (owner, same review; recorded by the distiller; propagated to
  `framework.md` the same day as `review.planning` with the six judgment steps
  `objective-sound`, `research-settled`, `solution-follows`,
  `done-items-reached`, `plan-faithful`, `envelope-and-sequence`): **the review of the specs and tasks against the proposal
  and design is `change.write`'s own review step** (`review-plan-fidelity`,
  which it already has); **the independent review before implementation
  (`review.plan`, to be `review.planning`) is a series of judgments that run
  across the full shape of the plan**, each reading whatever records it
  needs, not one step per record: the objective sound, justified and unique;
  the research settling every decision the plan rests on; the solution
  following from both and the simplest sufficient; every done item reached
  with its proof; the specs and tasks a faithful, executable plan (re-reading
  the writer's fidelity line, not repeating it); the effects inside the
  envelope and the change fitting its sequence; then the execution approval.
  Its review entry has one line per judgment. The `review-chain` and
  `review-plan` steps are replaced by those judgments; the example entry
  (`templates/examples/change-ledger/review.md`) shows the shape.

- 2026-10-27 (owner; recorded by the converter after the change workflow's
  passes 1 and 2a): **the three pending items are approved as proposed.**
  (1) **Support material**: bulky evidence or detail is kept as files beside
  the artifact, named from a report or evidence entry, sanitized, advisory,
  and read by nothing mechanically. (2) **Front matter on `proposal.md`**:
  the proposal carries `change`, `idea`, `item` and `summary` as front
  matter (OpenSpec 1.8.0 tolerates it), in place of the kit's origin
  section and roadmap trace (change ledger R69i). (3) **The intent summary
  names the capabilities or specs the objective concerns** (as the
  propagation of 2026-10-27 assumed). Items 1 and 2 are not yet carried
  into `framework.md`, the schema, `drafts/planning.md` and `templates/`.
- 2026-10-27 (owner; recorded by the converter): **compressed-pass trial,
  change workflow.** After passes 1 and 2a (2 `review:` rows; planning's 2b
  made 1 correction and its 5a audit found 1 miss in 75 rows), the
  remaining passes run in two sittings: the distiller does 2b, 3, 4a and 4b
  with one commit per pass (Claude Fable 5.1, high); a fresh converter does
  5a, the 5b owner sheet and a compression assessment with a verdict (keep,
  keep with adjustments, revert) and a remediation list, fixing nothing
  itself (Claude Opus 5.5, high). If the verdict is "keep", review, execute
  and complete each run as three sittings: 0–2a (converter, carried
  readings applied by script), 2b–4b (distiller), audit and sheet (fresh
  converter). Brief §9 is unchanged until the verdict.
- 2026-10-27 (owner, answering the change audit's AU2, AU3, AU5 and the
  for-owner sheet's Q5 after remediation A; recorded by the distiller with
  the owner's approval, agent wording draft):
  - **Re-entry runs the whole action.** The open items addressed to an action
    are its input, not a start marker: on every entry, first run or not, the
    action runs its procedure from the first step, and each step confirms the
    record the items do not touch or remakes the one they do, so a later
    judgment always has everything before it as context. An approval stop is
    not re-asked when what was approved is unchanged (`owner.authority`).
    Replaces "start at the step the item reaches (fidelity at the act step,
    substance at the first judge step)" of 2026-10-26 in schema §6b, M14 and
    the preamble topic `open-items`; closes AU2 with no schema widening. The
    pasted block opens with a header line naming the case (first run; a
    correction routed to this action; inputs changed since its last records)
    before the items.
  - **Unticked tasks are the writer's to revise or remove.** Forward-only
    narrows to ticked tasks: a ticked task is never edited or removed, and
    undoing its delivered work is a new task with its own proof, recorded in
    evidence by execution like any task. Git keeps every version of the tasks
    entry. The tasks entry's write kind reads: body rewritten by
    `change.write`, completion marks by `change.execute`. Closes AU3.
  - **The specification-impact classification is the design's.** Whether the
    change preserves every accepted behaviour contract (no delta) or changes
    behaviour (deltas per capability) is stated in the design and approved
    with the meaning at `change.propose`; `change.write` writes the specs
    accordingly and, when writing them shows the classification wrong,
    records an open line reaching the meaning. Replaces change departure D2,
    Q2 and the distiller's tasks front-matter recommendation (AU5, item 1).
    The fresh-planner contingency sits on `change.propose` and `idea.intent`
    and `change.write` is plainly `same` (AU5, item 2, as recommended).
  - **The change's front matter lives in the change ledger, not on
    `proposal.md`.** The proposal stays pure OpenSpec (M4). The ledger's origin
    entry carries `change`, `idea`, `item` and `summary`; every ledger entry's
    header has a `summary`, so a reader takes the change's latest entry.
    Reverses item 2 of the 2026-10-27 "three pending items" entry and closes
    Q5: the origin entry stays and nothing touches the proposal template.
  - **To work on later, not now: the three entry cases of every action.** One
    action serves a first run, a routed correction and a change in the
    records it depends on, and the owner wants the agent's behaviour in each
    tested thoroughly. Plan, in order of when each becomes possible: (1) a
    third example run under `templates/examples/` starting from a delivered
    change whose objective is corrected, showing every entry each action
    writes on the way back down, after the change drafts' owner review; (2)
    one scenario per case on each action's requirement when the specs are
    written; (3) live runs of the three cases with a real agent once the kit
    runs. The "confirm rather than redo" clause is what the tests must show
    holds in practice.
  - **Several findings at once: one route, the lines wait in the ledger.**
    When a review entry holds open lines reaching several layers (objective,
    research, meaning, plan), `review.dispose` disposes every line, setting
    its class, reach and the action it is addressed to, leaves them all in
    the committed review entry, and takes exactly one route, to the earliest
    action any line reaches; never one route per line, because one
    transition is one commit. Each later action receives its own lines when
    the ordinary routes reach it: its command reads the ledger for unresolved
    lines addressed to it and pastes them with the diff of every record it
    reads against the base commit its last record names, so the action sees
    the original feedback and the upstream revision together. The addressed
    action records each line's resolution; the values include **overtaken**
    (the upstream revision made the correction moot), with a reason, so a
    stale correction is never applied. The pasted block ends with a one-line
    list of the other open lines on the same change and the action each is
    addressed to, so an intermediate action sees what is coming. Lands in
    the review workflow's pass 0 (`review.dispose`'s one route; the
    resolution values on the review entry) and in the preamble topic
    `open-items` (the block's header line and the downstream list).
- 2026-10-27 (**finding, not a decision**; converter, change remediation B,
  audit AU9): **OpenSpec tolerates a `drafts/` tree inside a change.** Scratch
  repository under `/tmp/au9` (outside this workspace and the kit), run with
  both installed runtimes: 1.14.1, the version the kit pins at `fdc4dc43`
  (`.openspec-kit/config/openspec-compatibility.json`), and 1.8.0, the global
  one the front-matter test used. One accepted spec and a change with proposal,
  design, one ADDED delta, ticked tasks and `drafts/` holding
  `docs/guide.md` (with a `### Requirement:` heading in its prose),
  `README.md` and a look-alike `docs/specs/greeting/spec.md`. On both versions:
  `openspec validate <change> --strict` and `validate --all --strict` pass;
  `show --json --deltas-only` reports `deltaCount` 1 (the drafts are not read
  as deltas); `status --json` lists no drafts path; `archive -y` merges only
  the real delta, moves the change with its `drafts/` tree intact into
  `changes/archive/<date>-<name>/`, and `validate --all --strict` passes after.
  Not tested: the kit's own archive rehearsal helper and whitespace policy, and
  a schema other than `spec-driven`. Bears on the change for-owner Q3 (drafts
  at `openspec/changes/<name>/drafts/<target path>`).
- 2026-10-27 (owner, answering the converter's three questions after change
  remediation B; recorded by the converter, agent wording draft):
  - **Leave for AU4.** The three conditions the change rows add go into the
    items that own them: `plan-readiness` (unresolved repeated scenario names
    fail even when strict validation passes, with the runtime-required
    normalization exception) and `openspec-archive-rehearsal` (a setup
    failure fails readiness; merge conflicts are report-only) in
    `drafts/frame.md`; `admission` (a transfer verifies the exact accessible
    checkpoint) in `drafts/planning.md`.
  - **R121 and R133 are `superseded:M4`**, not `tool:one-commit`: the kit's
    shared working commit amended until reliance is replaced by one commit
    per transition, never amended.
  - **Drafted documents live in the change folder**, at
    `openspec/changes/<name>/drafts/<target path>`, archived with the change
    (change Q3; the finding above). The kit's archive-rehearsal helper, when
    built for the design, is to be checked to ignore `drafts/` as well.
- 2026-10-27 (owner: "fix that please"; applied by the converter): **eleven
  step labels were cut off** (an earlier tool kept the first four words of the
  step's question) and are renamed: `is-research-needed-and` → `research-needed`,
  `which-questions-sources-and` → `plan-questions`, `conduct-it-in-this` →
  `conduct-where`, `what-is-established-and` → `what-is-established` (the four
  names the planning drafts already used), `does-the-written-plan` →
  `write-plan`, `does-the-approved-meaning` → `meaning-still-holds`,
  `can-the-plan-be` → `plan-executable`, `which-tasks-next-and` → `next-tasks`,
  `is-every-human-acceptance` → `owner-acceptance`, `how-far-back-does` →
  `correction-reach`, `verify-each` → `verify-each-finding`. Renamed in
  `framework.md`, the drafts, the three ledgers (rows whose destination changed
  marked `prop:`), the three distillations, the change and frame for-owner
  sheets and the example change-ledger run. Kept as written (history): audits,
  progress logs, launch prompts, this log and the brief's §13; read their old
  labels through this list. `bin/lib/framework.mjs`'s check now reports a step
  label ending on a joining word ("and", "the", "does", "each", …) as cut off.
- 2026-10-27 (owner: "agreed absent same, and shouldn't that be the default",
  "2 ok", "3 and 4 update based on the latest decisions", "5–7 why not fix
  now"; applied by the converter): a missing entry behind a `Context:`
  contingency reads `same` (schema §6a; other missing entries still block at
  step 0) and the planning drafts drop "absent: same"; schema §6b, §6's
  blocked route, M14 and review-design D9 now say the whole procedure runs on
  every entry; AU11 closed (overtaken by Q5); planning rows 68l and 831 point at
  the design entry (G77); the origin template declares `change`, `idea`,
  `item`, `summary`; `bin/check-mapping.mjs` resolves an action from any drafts
  file before `framework.md` (frame strict 18 → 1) and warns about other
  ledgers' rows for actions a workflow drafts that its distillation does not
  cite (AU12). Finding, not a decision: on planning that warning lists 26 rows
  (frame Part A G1 for `change.propose`, change R69d, R69g) that no planning
  sitting has absorbed yet.
- 2026-10-27 (owner: "internal notes and decision makers with dates belong in
  working ledgers and notes, not final outputs"; "ok"; applied by the
  converter): the text an agent reads (Purpose, steps, routes, records, rule
  Intent and Statement, catalogue Definition, Location, Write rules, Effects,
  entries) carries no dates, "(owner, …)" attributions, "Draft by the agent"
  tags, decision or group ids or "replaces/earlier" history; Notes and Kit
  source keep provenance. Applied to `framework.md` and the four action and
  catalogue drafts (the drafts' file-level header notes stay until
  propagation). `framework.md`'s twelve dated top paragraphs moved verbatim to
  `docs/framework-history.md`. `bin/lib/framework.mjs`'s check flags a date,
  an owner attribution or a draft tag outside Notes and Kit source. Two
  content fixes on the way: the frame's blocked-route statement said
  "resumption starts at the blocked step" (now: the procedure runs from its
  first step), and the planning research report's `outcome` property no
  longer parses a stray "owner 2026-10-25 Q7" property. Finding, not a
  decision: `framework.md` `review.dispose › correction-reach` still says a
  substance correction "re-enters at the developing step" (the retired start
  step); left for the review.dispose drafting.
- 2026-10-27 (owner, answering the propagation audit's questions; recorded
  and applied by the distiller, remediation sitting R1+R5): **A.**
  `framework.md` keeps its old rule format until the new design is adopted: no
  Intent, Statement style or rigor-label changes there (PA15). **B.**
  `review.dispose` gets two unattended correction rounds; on the third it
  stops for the owner, who continues another round or decides the open
  findings themselves. This is the round limit, consistent with
  `recovery.bounded` (PA31). **C.** Records conditions will become a
  structured `when:` part (an owner change to `bin/`); until then Records
  lines are edited by hand only and every bracketed condition is kept (PA26).
  **D.** `plan-executable` is a blocking condition like any other: an observe
  step with `Blocked if: the plan is wrong or a task cannot be done as
  written`, no Options; the preamble's blocked route applies (PA13). **E.**
  The "Earlier ..." and "(Draft by the agent, ...)" history Notes move out of
  `framework.md` into `docs/framework-history.md` (PA20). **F.** Brief §5 and
  the register are rewritten in place to the current design with dated
  amendment notes (PA9); §9 gains the compressed-pass shape (PA25). **G.**
  Support material, decided on 2026-10-27 and never written, is written in
  (PA6). Applied: PA1, PA2, PA3, PA4, PA5, PA6, PA7, PA9, PA10, PA11, PA13,
  PA20, PA25, PA26 (by hand), PA27, PA28, PA30, PA31, in `framework.md`,
  `drafts/rules.md`, `drafts/frame.md`, the report and evidence templates,
  `schema/action-schema.md`, `docs/mapping-brief.md` (§5, M1, M3, M5, M14, §9,
  §13), `docs/review-design.md` D5 and `docs/framework-history.md`. Plan of
  record: `framework.md`'s rules, Facts, Commands and preamble wait for the
  owner's adoption of the drafts. Checker unchanged (planning 0 and 0 with
  26 warnings, frame 0 and strict 1, change 0 and strict 23); `framework.md`
  0 problems.

- 2026-10-27 (owner, in conversation with the distiller after remediation
  R1+R5; recorded, nothing applied): **reviews filed under what they review,
  and execution re-entry.** The owner asked that every entry about a thing be
  findable under that thing (a report's assessment under the report, a task's
  verification under its evidence) rather than scattered through the ledger.
  Agreed reading: ledgers stay chronological and append-only, one review entry
  per action run, because later reviews would otherwise edit committed
  entries, many reviews span several records, and a thing can be reviewed in
  more than one round; the grouping is a derived view. Direction, for the
  workflows that draft these items: (1) every review line names what it
  reviewed as a property (`of:` with the entry numbers, or the artifact entry
  and version), and evidence carries its task number as a property (`task`,
  the frame's earlier optional proposal), so a helper can show any entry with
  its reviews, dispositions and supersessions beneath it; (2) on execution
  re-entry, work for a task that has drafted evidence and no passing
  verification is verified, not redone (today a worker's return commits
  nothing and the tick is the only marker, so a session that ends between a
  worker's return and `verify-units` leaves no record). Open, for the owner
  at those sittings: whether `verify-units`' result folds into its evidence
  entry as a Verification section (same run, same commit; invariant 14 and
  `review.dispose` would then read it), and a one-sentence fix to
  templates/change-ledger/review.md, whose "Class and reach ... filled by
  review.dispose" reads as an edit to a committed line (the disposition is
  written in `review.dispose`'s own entry). Other instances of the pattern,
  for the same sittings: finding and disposition, blocker and its decision,
  report supersession, and acceptance reading evidence per done item without
  naming the entries. Review workflow pass 0 takes (1) and the template
  sentence; execute workflow pass 0 takes (2) and the fold.
- 2026-10-27 (owner): wrap up this workspace; R3 deferred to the kit
  roadmap's conversion item; the work continues as an OSGK roadmap with
  conversion, experiment and runtime groups.
- 2026-10-27 (owner, fold into the kit; recorded by the fold preparation
  sitting): (1) **Method.** Group A (conversion) keeps the full mapping
  method: three sittings per workflow in the brief §9 compressed shape, a
  mapping row for every kit statement, an independent audit; a step is
  simplified only where an audit shows it added nothing. Models per sitting
  type: Fable 5.1 or Opus 5.5 at high effort for distiller and drafting work,
  Opus 5.5 at high effort for audits, Opus 5.5 at medium effort for converter,
  propagation and hygiene work. (2) **Location.** The workspace is imported
  into the kit as `openspec-kit2/`, non-normative and outside the release
  payload fixed by `.openspec-kit/distribution.txt`. (3) **Relationship.** The
  new roadmap supersedes `roadmaps/cli-agent-actions/`; its completed
  foundation (item 1, `confirm-governed-frame`) and its evaluation capability
  (native session reader, behaviour evidence) carry over as inputs, not open
  items; its Item 2 (Change Initiate preparation on the old layer) is not
  pursued. (4) **Fold order.** This preparation; the roadmap, developed in
  the kit through `osgk-roadmap-develop`; the bootstrap change as the
  roadmap's first item (the import, its README, the `AGENTS.md` and
  `docs/README.md` pointers, a check that the release payload is unchanged);
  the A2 hygiene and the other items, in the kit; this repository archived
  read-only. (5) **History.** The bootstrap change decides whether the import
  keeps history (rewritten first) or is squashed; the preparation leaves
  history alone. `inbox/` comes along, sanitized like everything else.
  Applied in `docs/kit-roadmap-draft.md` (method, Location, Supersedes, A5
  first as "Bootstrap `openspec-kit2/`") and `HANDOFF.md` (items 36, 37, §d).
- 2026-10-27 (owner): the browser tool (`bin/framework-server.mjs`) becomes
  the permanent front end for configuring, reviewing and editing OSGK, and
  must keep working through the fold and after it. Added `bin/check-server.mjs`
  (starts it on `127.0.0.1`, requests every read-only route, stops it); the
  roadmap draft makes it a standing check on every item, has A5 repoint the
  running service, and adds C9 (governed saves, payload, vendored libraries);
  `HANDOFF.md` item 40.
- 2026-11-02 (owner; conversion roadmap item A3, change
  `answer-conversion-open-questions`; walkthrough in planner session
  `01a19d47`, plan confirmed in the A3 planner session): **the A3 answers.**
  (1) Objectives: the owner approves the shape (outcome, boundaries, done
  items, measures); the agent decides the rest with recommended defaults;
  one stop after `review-objective`; again only for a shape change (B1b H1);
  `write-intent` repairs inside the shape without a stop; for an objective,
  the meaning `planning.protected-meaning` protects is its shape.
  (2) `blocked-route`: G55's reading; a lone owner decision is a stop
  (which steps may stop is A4a's schema wording).
  (3) `project.context`: one rule with the owner's-request exception.
  (4) Overlap is flagged for the owner's disposition at the objective and
  at the proposal; at the objective, withdraw the new idea (it is dropped
  and nothing is recorded) or split, with the planning operations approved
  there; at the proposal, split (both updated) or withdraw the sequenced
  idea as superseded by standalone ideas or changes; a sequence left with
  one item becomes a single change and its sequence entry is replaced. How
  a disposition is stated and carried to the other work, and routing that
  accounts for every overlap scenario (including a change already written
  that a new idea then affects), are roadmap item A6's to design; A3 writes
  no mechanics for them. (5) The idea-ledger
  review `subject` is `proposal and design`, as on the change ledger. (6)
  The `verify-units` result is the evidence entry's Verification section,
  same run and commit (for A1b, which also brings the task 2 evidence entry in `openspec-kit2/templates/examples/change-ledger-run.md` and entry 11 of `openspec-kit2/templates/examples/timeline.md` into line with it). (7) Explorer: no new profile; research and
  discovery go to the cheap delegated worker (`research.execute`, `worker`);
  the model is a model-role choice. (8) Defaults: kind and likely owner and
  the "proposed" status left out; launch setting install-time; `build.coding`
  pasted; `integrate-paths` callable on its own; R44 restored (R183, R198
  were already carried). (9) Infrastructure questions closed: research
  freshness only; integration at objective approval; roadmaps are ideas with
  a sequence, one ledger per idea. (10) Research is proportional at both
  ends and its reports are verified against the plan, as drafted; plan
  writing needs no separate route back to research, because a blocking gap
  already routes there. (11) Card questions: a Summary field on preamble
  topics; topics for the findings route, how to work an action and how to
  read a step (the glossary); Notes are provenance, not rendered; always-on
  rules stay on the card (H3); `idea.intent` reads specs proportionally;
  `idea.summary`'s existing definition kept; H7 (structured serving) moves
  to C1. (12) PA20: the routed review entry in either ledger (the field's
  one-record form is A4a's schema wording); PA32 confirmed as drafted; PA33
  written into the design and tasks rules. (13) The three readings (#20,
  #21, #28) are A3's Human Acceptance. HANDOFF #14 stays with A1 and A4.
- 2026-11-26 (owner; conversion roadmap item K1, change `carry-v1-changes`;
  owner words in the change's `design.md`, "Execution direction"): **v1's
  changes since the conversion are carried.** (1) The 19 commits of
  `03d40b79..26f6c0f43` each have one disposition in the drift register; the
  five ledgers whose sources changed (`change`, `complete`, `execute`, `frame`,
  `review`) are moved, `planning` has its header line only, and `change-initiate`
  and `research` stay unmoved. (2) An unplanned large test is a finding that
  goes for disposition, not a deletion (an execution defect or a review miss):
  the plan names its one allowed test with the line `Allowed large test:
  <path>` in its tasks, and `change.complete` blocks at `ready-to-archive`.
  (3) The per-test criteria and test cleanup become statements of
  `verification.proportionate-tests`, applied at `plan-faithful`, `do-here` and
  `review-delivery`. The review threshold and its recorded reason are not
  carried (owner, 2026-11-26, after Change Review round 2; design D10): v2
  differs from v1 here until cutover, as dagster-etl also removed its per-test
  reason rule. (4) v1's `timed-out` status is v2's `fail`
  with the reason `timeout after <n> s`. (5) The live runs of the carried behaviour use
  the DeepSeek pair `openrouter/deepseek/deepseek-v4.1-flash-1017`.

## Open questions (asked 2026-10-18)

Q1–Q10 below are answered in the decision log (2026-10-18 and
2026-10-19 entries) and Q6 (explorer profile) on 2026-11-02 (A3: no new profile); kept for
reference.

## Clarifying questions

Q1 Scope of the catalog: lifecycle only (Initiate → Complete), or also
   Roadmap Develop, Improvement Capture, Manage Documentation and the
   supporting operations (same-context rewrite, External Advisory)?
Q2 Shared rules as cards: one `rule.*` card per standard as it exists today
   (17), or re-cut by concern (authority, placement/context, review, recovery,
   evidence, writing, git/workspaces, strategy)?
Q3 Engine cards: include now (handoff command, origin record, owner request,
   disposition record, effects catalog) or after the norms are stable?
Q4 Worktree timing: at Approval 1 (name settled) or at the first message
   (provisional branch, rename later)?
Q5 Exploration stop: owner approval only for cost/effects/real experiments,
   or always show the plan and wait?
Q6 Explorer profile: new profile, or reuse planner at a stronger tier?
Q7 Execute gate: should Approval 2 routinely include "execute after stable
   review", making Execute a stop only when not pre-covered?
Q8 Complete: one action, or split archive / integrate / publish?
Q9 Baseline to draft against: accepted text at 03251620, or 3b's proposal
   as if accepted (3b is unresolved at the convergence limit)?
Q10 Procedure granularity on cards: locators only, or short procedure
   summaries so the refining agent needn't read the skills?
