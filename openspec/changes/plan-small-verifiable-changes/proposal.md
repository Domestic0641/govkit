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
  - [Decisions and reasoning ledger](../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/owner/decisions-and-reasoning-ledger.md), sections 2–5 and 10.
  - [Temporary supplemental planning instructions](../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/owner/temporary-supplemental-planning-instructions.md).
  - [Item 4 candidate wording](../../../roadmaps/openspec-and-governed-workflows/references/initial-advisory/drafts/item-4-instruction-replacements.md).
  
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

### Automated Evidence 1: Rewritten passages are in place and the standards did not grow

Task groups 1–3. A diff of each edited file shows that the old passage was replaced, not kept alongside the new one. A line count of `change-boundaries.md`, `planning-and-exploration.md` and `testing-and-evidence.md` before and after shows no material growth. Every changed link and anchor resolves. `git diff --check` is clean.

### Automated Evidence 2: Specs and existing tests still pass

Task groups 1–3. Strict validation of this change and of all accepted specs passes under OpenSpec 1.14.1. The existing `tests/documentation-target-review.test.mjs` and `tests/distribution-boundary.test.mjs` pass.

### Automated Evidence 3: Native task authoring sees the rule

Task group 3. `openspec instructions tasks --change plan-small-verifiable-changes --json` shows the new `rules.tasks` entry.

### Automated Evidence 4: Representative plans follow the new guidance

Task group 4. Three fresh local Pi sessions, each in its own scratch copy of the delivered source, produce plans for:

- a telemetry-like ambition;
- a Dagster-like launcher fix that needs a test on another host;
- a routine small change.

Each resulting `tasks.md` and proposal is inspected for:

- a small useful outcome;
- result-named groups;
- small checkable tasks;
- cheap loops before expensive suites;
- named effects and a cross-host step where one applies;
- the routine change staying simple, with no added groups or ceremony.

This change's own `tasks.md` follows the same structure.

### Human Acceptance 1

The owner reads the rewritten passages and the three representative plans. The owner accepts that the instructions are clear and easy to follow, that they replace rather than add to the old text, and that the plans are built for efficient, reliable execution.

### Proof Method Gate

Use direct inspection, existing tests and real Pi sessions. No scored experiment, evaluation harness, new test or fixture.
