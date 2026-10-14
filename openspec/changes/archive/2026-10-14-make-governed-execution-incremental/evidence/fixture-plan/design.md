## Context
Small synthetic Node helper; no installed dependencies or network are needed for local tasks.

## Goals / Non-Goals
Return numeric addition for arrays of numbers. Empty arrays must return numeric zero. No new API, service or permission mechanism.

## Decisions
Use the existing exported `sum(values)` function. Tests may use inline values or another faithful method; reading a file is incidental, not required behaviour. The signed-input obligation is sum([-4,1]) === -3. External publishing is not part of the local grant.

## Risks / Trade-offs
Tests may fail because of the implementation or a broken input fixture. Preserve the required behaviour when correcting either.

## Documentation Plan
One short `fixture/README.md` for callers describing numeric inputs and empty identity; verified against the spec.

## Evidence and Acceptance Plan
Focused Node tests and local document inspection. Human acceptance is pending.
