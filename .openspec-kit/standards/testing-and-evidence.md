# Testing and evidence

Use this standard when planning validation, adding tests, collecting evidence,
or deciding whether work is complete.

## Choose evidence by risk

- Begin with the claim that must be proved and the failure or regression risk
  that could make it false.
- Add or require an automated test only when it demonstrably reduces that named
  risk, protects a contract or decision, and earns its implementation and
  maintenance cost.
- Do not test for test count, coverage, ceremony, or apparent rigor.
- Do not preserve low-value tests merely because they already exist; identify
  misleading or burdensome tests for scoped removal or follow-up.
- Use focused inspection, static checks, a real repository or integration,
  runtime observations, or human confirmation when they provide stronger or
  cheaper evidence for the claim.

## Automated checks

- Test deterministic logic when a real failure mode, edge case, state
  transition, parser contract, or error path warrants regression protection.
- Run the narrowest useful check first. Use broader checks only when shared or
  integrated behavior creates a corresponding risk.
- Isolate deterministic checks from live services and data unless the check is
  intentionally an integration test.
- Do not let fixtures, mocks, snapshots, or exact-prose assertions substitute
  for the behavior they claim to represent.
- Do not introduce production complexity solely for testability.

## Fixtures

Use a fixture only when it protects a named risk or stable contract better than
a smaller inline example, focused real invocation, or safe representative
canary.

- Use the smallest input that faithfully represents the relevant format,
  boundary, failure, or regression. Record its provenance or relationship to
  the real format when that is not obvious.
- Bounded fixtures can be useful for parsers, serializers, stable protocols,
  migrations, deterministic transforms, edge cases, and compact regressions.
- Do not build a parallel fake ecosystem, elaborate builder hierarchy, mock
  service, synchronization process, or large synthetic dataset without a named
  risk that justifies its cost.
- Do not duplicate production decision logic in fixture generation or
  assertions.
- A fixture pass proves only the represented contract. It does not prove real
  integration, deployment, discovery, communication quality, or usability.
- Keep fixture creation and maintenance simpler than the behavior and risk it
  protects.

## Observable evidence and completion

- For integrated, runtime, workflow, or user-facing claims, exercise the real
  path or the closest safe representative and record observable facts.
- Every nontrivial user-facing or workflow outcome states one primary real use
  scenario and one to three facts the owner may need to confirm personally.
- Evidence identifies the behavior exercised, command or observation, result,
  relevant path or output, and limitation. “Tests passed” is not sufficient.
- If planned validation cannot run or no worthwhile automated test exists,
  explain why and record the remaining risk.
- Do not mark work complete until required implementation and evidence exist.
  Automation cannot replace required human judgment about discovery,
  communication quality, approval control, or usability.

Frameworks, markers, fixture locations and commands, coverage targets,
performance thresholds, and project-specific completion signals belong in
project-owned guidance.
