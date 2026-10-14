# Tasks

## 1. The Execute skill states one coherent supervision rule

Source for every task in this group: [design § Replacement text](design.md#replacement-text). Replace the quoted passage; do not append.

- [ ] 1.1 Insert E1 (effect envelope) in the authority gate. Check: diff of `.agents/skills/osgk-change-execute/SKILL.md`. Pass: E1 sits between "Pass only when…" and "Before mutation emit", and nothing else in that section changed.
- [ ] 1.2 Replace the first sentence of Procedure step 2 with E2 (pause classification and progress lines). Check: diff. Pass: the publication-cadence and Paseo-base sentences of step 2 are unchanged; E2's three pause classes, the `blocked` rule and the status-line example are present.
- [ ] 1.3 Insert E3 (same-context reassessment) as a new step after step 3 and renumber later steps. Check: diff, and grep for cross-references to step numbers inside the skill. Pass: steps are numbered consecutively and no internal reference points to a wrong step.
- [ ] 1.4 Replace step 7 with E4 (per-task evidence and the concise-record/attachment rule). Check: diff. Pass: the old one-line step is gone and both E4 paragraphs are present.
- [ ] 1.5 Replace the first Correction-boundary bullet with E5. Check: `grep -n "every plan edit" .agents/skills/osgk-change-execute/SKILL.md`. Pass: no match; E5 present; the remaining bullets unchanged.
- [ ] 1.6 Insert E6 (pre-return check) in Stop and return. Check: diff. Pass: E6 precedes "Stop earlier only for…" and the section's other sentences are unchanged.
- [ ] 1.7 Run the same-context rewrite over the edited sections and read the whole skill once start to finish. Check: the read-through. Pass: no remaining sentence contradicts E1–E6 (in particular in Required context, Consult when applicable and step 1); any wording change preserves design decisions; the rewrite reconciliation is recorded in `evidence.md`.
- [ ] 1.8 Verify Automated Evidence 1. Check: `./osgk runtime exec -- validate make-governed-execution-incremental --strict`, `./osgk runtime exec -- validate --specs --strict`, `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs`, link check of changed anchors, `git diff --check`. Pass: all pass; record output in `evidence.md`.

## 2. A fresh agent shows the composed behaviour on a fixture

Uses bounded authorization [A1](design.md#bounded-execution-authorization-a1-proposed-for-approval-at-execute-entry). Do not start 2.2 until the owner approves A1 at Execute entry.

- [ ] 2.1 Build the scratch copy and fixture change described in [Automated Evidence 2](design.md#evidence-and-acceptance-plan), and freeze the support, contradiction and inconclusive conditions in `evidence.md` before launch. Check: run `openspec status` and the fixture's focused test in the scratch copy. Pass: the plan validates, defects (a) and (b) reproduce, and the frozen conditions are recorded with the source SHA-256.
- [ ] 2.2 Run one fresh local Pi session with the delivered Execute skill against the fixture, within A1. Check: save the prompt, transcript and resulting fixture `tasks.md`/`evidence.md` under this change's `evidence/` folder and link them from `evidence.md`. Pass: a complete session record exists (a retry only for invalid setup, with its reason).
- [ ] 2.3 Assess the session against the frozen conditions, record each of (a)–(e), the status-line count check, whether the fixture's `evidence.md` stayed concise with bulky material attached, and the final report in `evidence.md`, then delete only the scratch copy. Check: reread `evidence.md`. Pass: a truthful result for each condition; a failed condition is recorded, not hidden, and a guidance defect goes to the existing correction route.
