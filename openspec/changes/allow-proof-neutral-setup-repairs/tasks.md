# Tasks

## 1. The shared rule exists and the standards defer to it

- [ ] 1.1 Apply [design W1](design.md#w1-openspec-kitstandardsworkflow-rulesmd-link-from-continue-or-stop-add-recover-proportionately) to `.openspec-kit/standards/workflow-rules.md`. Check: compare `git diff` for that file with W1. Pass: exact match, and nothing else changes.
- [ ] 1.2 Apply [design T1](design.md#t1-openspec-kitstandardstesting-and-evidencemd-defer-the-reset-and-rewrite-experiment-recovery) to `.openspec-kit/standards/testing-and-evidence.md` and [design P1](design.md#p1-openspec-kitstandardsplanning-and-explorationmd-recovery-terms-in-the-effects-paragraph) to `.openspec-kit/standards/planning-and-exploration.md`. Check: compare `git diff` for each file with its design diff. Pass: exact matches; "the one repair", "not the exact repair paired" and "never numeric quotas" are gone; nothing else changes.

## 2. Skills link to the shared rule

- [ ] 2.1 Apply [design X1](design.md#x1-agentsskillsosgk-change-executeskillmd-envelope-recovery-terms-and-step-4), [I1](design.md#i1-agentsskillsosgk-change-initiateskillmd-recovery-terms-where-proof-is-planned) and [R1](design.md#r1-agentsskillsosgk-plan-reviewskillmd-recovery-check) to the Execute, Initiate and Plan Review skills. Check: compare `git diff` for each skill with its design diff. Pass: exact matches, and nothing else changes.

## 3. The delivered rule is valid and classifies the cases correctly

- [ ] 3.1 Run `./osgk runtime exec -- validate allow-proof-neutral-setup-repairs --strict`, `./osgk runtime exec -- validate --specs --strict` and `git diff --check`. Resolve every new link and the existing inbound links to `#reset-proof-work-when-it-stops-advancing-the-parent-decision` and `#5-recover-only-within-approved-limits`. Pass: all clean. Record output in `evidence.md`.
- [ ] 3.2 Read the delivered shared rule and every edited consumer. Record a reasoned classification of the seven corrected cases and these boundary cases in the [case check](design.md#case-check-planned-for-automated-evidence-3): an ordinary authorized implementation fix versus a fixed proof-subject change; setup repair requiring an unapproved effect; cumulative successor and wall-clock exhaustion; a known-cause failure with no smaller faithful confirmation; setup progress without decision-bearing evidence; and a long-running local-only run. Pass: each result follows the same shared authority, progress and limit rules, and no consumer contradicts it. Record actor, passages, assumptions, reasoning and limitations in `evidence.md`; do not describe this read-through as an executed automated test.
