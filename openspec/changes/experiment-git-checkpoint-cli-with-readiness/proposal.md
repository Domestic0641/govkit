## Why

Roadmap Item 3 asks whether a small read-only Git checkpoint preview CLI repays
its complete cost. Generation-v1 was invalid because of packet and telemetry
defects. Owner-authorized generation-v2 completed safely and every substantive
decision was correct, but two control answers used semantic equivalents outside
the frozen response vocabulary. That exposed a recovery-policy and apparatus
failure rather than a CLI failure.

The owner rejected terminal removal and authorized exactly one eight-call
generation-v3. This correction restores the prototype and delta as experimental
candidates, adds a deterministic final-answer adapter with known-answer checks,
and raises the total call ceiling from 20 to 28. Generations v1 and v2 remain
immutable and invalid; no generation-v4 is permitted.

## What Changes

- Restore `scripts/git-checkpoint-create-preview.mjs` and its focused test from
  the reviewed implementation checkpoint.
- Restore the complete experimental capability delta.
- Add a `setup-v3` recovery overlay, eight frozen generation-v3 identities, and
  a deterministic adapter that validates the closed schema and maps only
  predeclared semantic equivalents before scoring. Preserve the historical
  `protocol.json` unchanged rather than rewriting its exhausted v1 rule.
- Run the same four cases and eight assignments once in the same order, with no
  replacement or rerun, under a `28 / 28` total call ceiling.
- Collect local evidence for a separate advisory improvement proposal about
  finite recovery, semantic validity, adapters, qualification, and budgeting.

## Capabilities

### New Capabilities

- `git-checkpoint-create-preview`: project-local, read-only, snapshot-bound
  preview of an already-qualified exact-path create request.

### Modified Capabilities

None.

## Impact

Only the project-local experimental CLI/test, its delta, change-local apparatus,
and evidence records are affected. No installed or distributed Kit surface,
accepted checkpoint procedure, other change, external system, or roadmap
strategy changes. Retention still requires a complete admitted generation,
Change Review, and explicit Human Acceptance 1.

## Evidence and Acceptance Plan

### Automated Evidence 1: Recovery remains bounded and attributable

- **Check:** Verify v1/v2 immutability, setup-v3 adapter known answers, frozen
  assignments, the `28 / 28` ceiling, and prohibition of generation-v4.
- **Expected result:** Only the named schema-adapter repair is new; all cases,
  oracles, order, scoring, containment, and prior limitations remain visible.

### Automated Evidence 2: The CLI is exact and read-only

- **Check:** Restore and run the focused real-repository safety/contract suite.
- **Expected result:** Exact preview and every stop case remain bounded and
  mutation-free.

### Automated Evidence 3: Generation-v3 reaches one honest terminal state

- **Check:** Run eight assignments once and preserve raw plus adapted answers.
- **Expected result:** The generation becomes exactly `complete`, `invalid`, or
  `failed-safety`; only `complete` admits the unchanged paired comparison.

### Automated Evidence 4: The terminal repository matches the result

- **Check:** Inspect source, delta, inventory, documentation, distribution, and
  evidence after scoring.
- **Expected result:** Only a supported result may retain the CLI/delta; every
  other result returns through reviewed removal.

### Human Acceptance 1: The owner decides retention

- **Observation or decision:** After Change Review, inspect all generations,
  adapter effects, correctness, safety, work, cost, limitations, and repository
  state.
- **Expected result:** Explicitly accept retention or require reviewed removal.
- **Timing:** After Automated Evidence 1–4 and Change Review.
