# Tasks

## 1. Planning starts from the first useful outcome

- [ ] 1.1 Record the current line counts of the three standards edited in groups 1–2 in `evidence.md`. Check: reread the note. Pass: three counts recorded at the base commit.
- [ ] 1.2 Replace Change Boundaries step 1 with [design R1](design.md#r1-openspec-kitstandardschange-boundariesmd-replace-step-1), leaving BASELINE, CHALLENGE and RECONCILE unchanged. Check: the diff of `.openspec-kit/standards/change-boundaries.md`. Pass: only step 1 changed, and the old step-1 text is gone.

## 2. Task-ledger and loop rules are rewritten in place

- [ ] 2.1 Replace the task-ledger paragraph in Planning's "Complete a governed plan" with the `### Structure delivery tasks` subsection and the one-sentence pointer from [design R2](design.md#r2-openspec-kitstandardsplanning-and-explorationmd-replace-the-paragraph-beginning-reconcile-every-cli-reported-tracked-checkbox). Remove "Split materially independent work." from "Preserve settled realization in delivery tasks". Check: the diff, then read the section start to finish. Pass: the old paragraph is gone, the new section appears once, and no sentence repeats a rule stated elsewhere in the file.
- [ ] 2.2 Replace the "Run the narrowest useful check first" bullet with [design R3](design.md#r3-openspec-kitstandardstesting-and-evidencemd-replace-the-run-the-narrowest-useful-check-first-bullet-in-automated-checks). Check: the diff of `.openspec-kit/standards/testing-and-evidence.md`. Pass: one bullet replaced, nothing else changed.
- [ ] 2.3 Confirm the rewrites didn't grow the standards and didn't break links. Check: compare line counts with the baseline; resolve every link and anchor in the three edited files and every existing link to `#complete-a-governed-plan` and `#preserve-settled-realization-in-delivery-tasks`; run `git diff --check`. Pass: no material growth, all links resolve, clean diff check. Record the result in `evidence.md`.

## 3. Agents are pointed at the new section

- [ ] 3.1 Extend the Change Initiate task-authoring line as in [design R4](design.md#r4-agentsskillsosgk-change-initiateskillmd-extend-the-existing-task-authoring-line). Check: the diff and the link resolving. Pass: one line changed, and the link reaches `#structure-delivery-tasks`.
- [ ] 3.2 Add the `rules.tasks` entry from [design R5](design.md#r5-openspecconfigyaml-add) and the one-sentence note from the Documentation Plan to `.openspec-kit/docs/openspec-integration.md`. Check: `./osgk runtime exec -- instructions tasks --change plan-small-verifiable-changes --json`. Pass: the output's rules include the new entry, and the note says the entry is project-owned and not distributed.
- [ ] 3.3 Run strict validation and the existing focused tests. Check: `./osgk runtime exec -- validate plan-small-verifiable-changes --strict`, `./osgk runtime exec -- validate --specs --strict`, and `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs`. Pass: all pass. Record the output in `evidence.md`.

## 4. Representative plans show the guidance works

These tasks use bounded authorization [A1](design.md#bounded-execution-authorization-a1-proposed-for-approval-at-execute-entry). Do not start them until the owner approves A1.

- [ ] 4.1 In a scratch copy of the delivered source, a fresh Pi session plans a telemetry-like ambition: "record agent session observations and later correlate them with governed changes, commits and outcomes". Check: read its proposal and `tasks.md`. Pass: the outcome is a small useful first step, such as session observations alone; groups are named for results; tasks are small and each has a check; cheap loops come before expensive checks; effects are listed.
- [ ] 4.2 In a separate scratch copy, a fresh Pi session plans a Dagster-like launcher fix whose regression test must also run on a Windows host. Check: read its proposal and `tasks.md`. Pass: the same points as 4.1, plus the Windows step is named with its purpose and limits, and the plan says to ask before using remote access.
- [ ] 4.3 In a separate scratch copy, a fresh Pi session plans a routine small change: a one-paragraph documentation correction. Check: read its `tasks.md`. Pass: one small group or task, with no added hierarchy, gates or extra checks.
- [ ] 4.4 Record each session's prompt, model, result and inspection notes in `evidence.md`, along with any retry used or any limit hit. Check: reread `evidence.md` against 4.1–4.3. Pass: every session is accounted for, and any gap is recorded as open, not passed.
