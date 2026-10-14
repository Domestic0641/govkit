# Tasks

## 1. The testing standard separates proof-neutral setup repairs

- [ ] 1.1 Apply [design E1](design.md#e1-openspec-kitstandardstesting-and-evidencemd-add-the-canonical-rule-after-the-proof-method-gate), [E2](design.md#e2-openspec-kitstandardstesting-and-evidencemd-replace-the-one-repair-pairing-in-5-recover-only-within-approved-limits) and [E3](design.md#e3-openspec-kitstandardstesting-and-evidencemd-tighten-the-exact-pairing-stop-condition-in-the-same-section) to `.openspec-kit/standards/testing-and-evidence.md` byte for byte. Check: compare `git diff` for that file with the three design diffs. Pass: they match exactly, the old "one repair" and "not the exact repair paired" text is gone, and nothing else changes.

## 2. Initiate and Plan Review point at the rule

- [ ] 2.1 Apply [design E4](design.md#e4-agentsskillsosgk-change-initiateskillmd-revise-the-proof-planning-line-in-create-the-openspec-plan-step-3) to `.agents/skills/osgk-change-initiate/SKILL.md` and [E5](design.md#e5-agentsskillsosgk-plan-reviewskillmd-revise-the-recovery-check-in-stage-1) to `.agents/skills/osgk-plan-review/SKILL.md`. Check: compare `git diff` for each file with its design diff. Pass: both match exactly and nothing else changes.

## 3. The delivered rule is valid and classifies both incidents correctly

- [ ] 3.1 Run `./osgk runtime exec -- validate allow-proof-neutral-setup-repairs --strict`, `./osgk runtime exec -- validate --specs --strict` and `git diff --check`. Confirm that the three new links resolve to the E1 heading anchor and that inbound links to `#5-recover-only-within-approved-limits` and `#select-the-least-elaborate-faithful-method` still resolve. Pass: all clean. Record output in `evidence.md`.
- [ ] 3.2 Read E1–E5 as delivered and classify the three cases in the design's [incident check](design.md#incident-check-planned-for-automated-evidence-3) under each passage. Pass: both incidents are proof-neutral, the counterexample escalates, and no passage contradicts another. Record the reasoning in `evidence.md`.
