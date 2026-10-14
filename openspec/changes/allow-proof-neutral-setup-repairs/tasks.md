# Tasks

Remediation after Change Review round 1: the earlier delivery at `32ebedf2` is superseded. Each file must end up equal to the base `55f36e6d` plus its design diff.

## 1. The recovery standard exists and the standards defer to it

- [ ] 1.1 Apply [design W1](design.md#w1-openspec-kitstandardsworkflow-rulesmd-escalation-stop-and-short-recover-proportionately-summary) to `.openspec-kit/standards/workflow-rules.md` and create `.openspec-kit/standards/recovery.md` from [design N1](design.md#n1-openspec-kitstandardsrecoverymd-new-recovery-standard). Check: `git diff 55f36e6d` for each file against its design diff. Pass: exact match, and nothing else changes.
- [ ] 1.2 Apply [design T1](design.md#t1-openspec-kitstandardstesting-and-evidencemd-defer-the-reset-and-rewrite-experiment-recovery) to `.openspec-kit/standards/testing-and-evidence.md` and [design P1](design.md#p1-openspec-kitstandardsplanning-and-explorationmd-recovery-terms-in-the-effects-paragraph) to `.openspec-kit/standards/planning-and-exploration.md`. Check: `git diff 55f36e6d` for each file against its design diff. Pass: exact matches; "the one repair", "not the exact repair paired", "never numeric quotas" and "effectful" are gone; nothing else changes.
- [ ] 1.3 Apply [design D1](design.md#d1-indexes-openspec-kitreadmemd-and-docsreadmemd) to `.openspec-kit/README.md` and `docs/README.md`. Check: `git diff 55f36e6d` against D1. Pass: exact match.

## 2. Skills link to the recovery standard

- [ ] 2.1 Apply [design X1](design.md#x1-agentsskillsosgk-change-executeskillmd-envelope-recovery-terms-and-step-4) and [R1](design.md#r1-agentsskillsosgk-plan-reviewskillmd-recovery-check) to the Execute and Plan Review skills, and restore `.agents/skills/osgk-change-initiate/SKILL.md` to the base. Check: `git diff 55f36e6d` for each skill. Pass: X1 and R1 match exactly, the Initiate skill has no diff, and nothing else changes.

## 3. The delivered rule is valid and classifies the cases correctly

- [ ] 3.1 Run `./osgk runtime exec -- validate allow-proof-neutral-setup-repairs --strict`, `./osgk runtime exec -- validate --specs --strict` and `git diff --check`. Resolve every new link, including `recovery.md`, `recovery.md#plan-recovery-permissively` and `workflow-rules.md#recover-proportionately`, and the existing inbound links to `#reset-proof-work-when-it-stops-advancing-the-parent-decision` and `#5-recover-only-within-approved-limits`. Pass: all clean. Record output in `evidence.md`.
- [ ] 3.2 Read the delivered recovery standard, its workflow-rules summary and every edited consumer. Record a reasoned classification of the seven corrected cases and these boundary cases in the [case check](design.md#case-check-planned-for-automated-evidence-3): an ordinary authorized implementation fix versus a fixed proof-subject change; setup repair requiring an unapproved effect; cumulative successor and wall-clock exhaustion; a known-cause failure with no smaller faithful confirmation; setup progress without decision-bearing evidence; and a long-running local-only run. Also search the canonical specs for remaining pairing or one-repair wording and confirm each hit is reconciled by a delta or compatible. Pass: each result follows the same shared authority, progress and limit rules, and no consumer or canonical spec contradicts it. Record actor, passages, assumptions, reasoning and limitations in `evidence.md`; do not describe this read-through as an executed automated test.
