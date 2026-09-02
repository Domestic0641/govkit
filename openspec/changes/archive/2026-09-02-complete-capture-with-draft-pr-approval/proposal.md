## Why

Improvement Capture can currently describe a Governance Kit packet intake as complete after its local checkpoint even though the required draft-pull-request publication decision remains undisclosed and unresolved. This can strand an approved packet on a local branch and obscures the owner's exact remaining action.

## What Changes

- Make the local packet checkpoint an explicit intermediate state in the Governance Kit capture journey.
- Require Capture to proceed directly to the existing exact remote preview and request publication approval instead of returning `Complete` while publication remains undecided.
- Make one exact authorization sufficient for the already-previewed ordered branch-push and draft-pull-request create-or-update sequence.
- Preserve separate gates for local capture, changed remote details, maintainer edits, cleanup, merge, and lifecycle effects.
- Extend only the nearest existing focused contract tests and owner guidance; introduce no new command, configuration, state model, publication mechanism, or test harness.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `improvement-reporting`: Require a truthful intermediate handoff after local capture, immediate presentation of the exact remote preview, and one approval boundary for the unchanged ordered push-and-draft-PR publication sequence.
- `governed-review`: Require Improvement Capture to return `Approval required`, rather than `Complete`, while the exact remote publication decision remains outstanding.

## Impact

- Affects the Improvement Capture skill, the shared improvement-proposal procedure, and the owner-facing improvement proposal guide.
- Modifies the accepted `improvement-reporting` and `governed-review` behavior contracts.
- Extends existing focused tests for capture handoff and publication authorization; no new proof infrastructure is planned.
- Uses the unmerged intake packet at commit `368a1cc21db038e051a1efceb3555fb7273ceaab` only as advisory evidence; this change does not adopt, disposition, merge, or otherwise alter that packet or its intake route.
- Does not authorize implementation, push, pull-request mutation, merge, roadmap effects, acceptance, or completion.

## Evidence and Acceptance Plan

### Automated Evidence 1: Focused capture handoff contract

Extend the nearest existing tests to show that a successful local Governance Kit packet checkpoint proceeds to the exact remote preview and reports `Approval required` while publication authority is absent.

### Automated Evidence 2: Bounded publication authorization

Extend the same focused test surface to show that one exact approval covers only the unchanged previewed push followed by draft-pull-request creation or update, while changed details and separately governed effects continue to fail closed or retain their own approval.

### Automated Evidence 3: Existing contract coherence

Run strict OpenSpec validation, the directly affected improvement workflow and documentation contract tests, and `git diff --check`. Broader suites are required only if implementation changes a contract those focused checks cannot faithfully exercise.

### Human Acceptance 1: Owner-visible two-decision journey

After independent Change Review, the owner confirms that the documented and exercised workflow makes local capture and remote publication two clear decisions, makes the outstanding publication action unmistakable, and introduces no extra framework or approval round trip.
