## Why

Recent large changes, such as telemetry and the Dagster work, grew while they were being delivered. Their checkboxes bundled many separate jobs, the executor got lost in long sequences, and expensive checks failed before any useful behaviour had been exercised. The owner's temporary planning instructions already work around this. OSGK's own instructions should now say it directly, in plain words, building on the native task rules that OpenSpec 1.14.1 adopted in Item 3.

## What Changes

The change rewrites existing passages in place. It adds no new standard, gate, checklist, parser or schema.

- **Change Boundaries, OBJECTIVE step:** rewritten to start from the underlying need and the first useful complete outcome, including how to show it works and what counts as done.
- **Planning and Exploration:** the dense task-ledger paragraph in "Complete a governed plan" is replaced by a plain "Structure delivery tasks" section. It covers:
  - result-named groups;
  - small checkboxes, each stating what it produces, its check and what a pass looks like;
  - fast-feedback ordering: cheap loops first, slow or costly checks once the parts they cover are ready;
  - required proof rather than incidental methods;
  - anticipated effects and steps that must run on another host;
  - groups are not gates.
  
  The overlapping sentence in "Preserve settled realization in delivery tasks" is removed.
- **Testing and Evidence:** the "Run the narrowest useful check first" bullet is rewritten as the short build–check–fix loop rule.
- **Change Initiate skill:** its existing task-authoring line also links to the new section. No new instructions.
- **`openspec/config.yaml`:** one `rules.tasks` entry points OpenSpec's native task authoring at the new section. This file is project-owned and not distributed.

The change doesn't alter Execute or Apply behaviour (that is Item 5), Roadmap Develop, generated `openspec-*` skills, consumer configuration or the roadmap.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `change-initiation`: the objective comparison names the underlying need and the first useful complete outcome. Task ledgers use result-named groups, small checkable tasks, fast-feedback order and named anticipated effects, including cross-host steps.

## Impact

- Kit-distributed standards: `.openspec-kit/standards/change-boundaries.md`, `planning-and-exploration.md`, `testing-and-evidence.md`.
- Kit skill: `.agents/skills/osgk-change-initiate/SKILL.md` (one line).
- Project-owned: `openspec/config.yaml`.
- Consumers receive the standards on their next kit upgrade. Nothing else in their projects changes.

## Origin and planning authority

- **Roadmap:** `roadmaps/openspec-and-governed-workflows/roadmap.md`, Item 4 (`plan-small-verifiable-changes`), at checkpoint `f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4`.
- **Predecessor:** Item 3 is archived at `openspec/changes/archive/2026-10-14-adopt-qualified-openspec-upgrade/` and merged into `main`. The source requires OpenSpec 1.14.1, and strict accepted-spec validation passes. The roadmap's Item 3 status still reads "Proposed". That is informational and out of scope here.
- **Owner sources:**
  - [Decisions and reasoning ledger](../../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/owner/decisions-and-reasoning-ledger.md), sections 2–5 and 10.
  - [Temporary supplemental planning instructions](../../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/owner/temporary-supplemental-planning-instructions.md).
  - [Item 4 candidate wording](../../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/drafts/item-4-instruction-replacements.md).
  
  All three remain advisory.
- **Confirmation:** the owner confirmed the planning meaning in conversation on 2026-10-14. The owner asked for the plan to:
  - follow their original requests and feedback;
  - edit existing instructions rather than add to them;
  - be clear for people and agents;
  - emphasise cheap, fast loops before expensive suites;
  - name cross-host steps in the plan, with no host-specific remote-access guidance in the kit, and ask to use available remote access during execution.
  
  The owner said everything else looked good. The exact replacement text is in [design.md](design.md#replacement-text). Planning confirmation grants no implementation authority.
- **Publication policy:** `balanced`, as recorded in root `AGENTS.md`.

## Evidence and Acceptance Plan

### Automated Evidence 1: Rewrites replace overlapping instructions and preserve required meaning

Task groups 1–2. Inspect the changed passages and their directly affected consumers. Confirm that the old passages are replaced, the identified duplicate sentence is removed, and accepted requirements and safeguards remain covered. Explain substantive additions by the owner need they serve. Check changed links and directly affected inbound anchors, and run `git diff --check`. Record unrelated pre-existing link defects separately; they do not authorize repair in this change.

### Automated Evidence 2: Specs and existing tests still pass

Task groups 1–3. Strict validation of this change and of all accepted specs passes under OpenSpec 1.14.1. The existing `tests/documentation-target-review.test.mjs` and `tests/distribution-boundary.test.mjs` pass.

### Automated Evidence 3: Native task authoring sees the rule

Task group 3. `openspec instructions tasks --change plan-small-verifiable-changes --json` shows the new `rules.tasks` entry.

### Automated Evidence 4: Three bounded planning observations follow the task guidance

Task group 4. After A1 approval, use three fresh local Pi sessions in separate scratch copies for the telemetry-like, cross-host launcher and routine documentation scenarios in tasks 4.1–4.3. Freeze each prompt and its expected observations before running it. Record any supplied outcome or planning decision.

Inspect the resulting proposal and task ledger for result-named groups, coherent checkable tasks, proportionate checks, cheap-to-expensive ordering, and applicable effects and cross-host steps. Retain the prompts and complete resulting proposals and task ledgers in `evidence.md`, with model, delivered checkpoint, result and limitations.

These observations support only behaviour under the recorded conditions. A supplied first outcome does not prove independent outcome discovery. R1's outcome-clarification meaning is checked directly against its source and accepted specification. The observations do not establish execution speed, reliability or general success rates.

### Human Acceptance 1: The rewritten guidance and sample plans are clear and practical

The owner reads the rewritten passages and all three retained representative plans. The owner judges whether the guidance is clear, replaces overlapping instructions, and produces plans that appear practical to execute. This acceptance concerns clarity and planning usability; it does not establish measured execution speed or reliability. The owner alone supplies this acceptance; a reviewer or executor cannot infer it.

### Proof Method Gate

Direct inspection establishes instruction fidelity and preserved meaning. Existing focused tests and CLI checks cover the affected structural and integration contracts. Three disposable Pi planning observations address the remaining question of whether agents follow the guidance in representative cases. Static inspection alone cannot answer that question; a scored comparison or new harness would exceed it. No claim of causal improvement or execution performance is made. Stop on a substantive failure or an out-of-bounds setup need; preserve narrower valid evidence rather than expanding the apparatus.
