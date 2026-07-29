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

- Use the smallest faithful input and record non-obvious provenance.
- Do not build a fake ecosystem or duplicate production decision logic; keep
  the fixture cheaper than the risk it protects.
- Treat a pass as proof only of the represented contract, never of integration,
  deployment, discovery, communication quality, or usability.

## Observable evidence and completion

- For integrated, runtime, workflow, or user-facing claims, exercise the real
  path or the closest safe representative and record observable facts.
- Every proposal contains an **Evidence and Acceptance Plan**. Use full stable
  labels in readable sections: `Automated Evidence <number>: <claim>` and
  `Human Acceptance <number>: <claim>`. Automated evidence sections state the
  planned check and expected result. Human acceptance sections state the
  required observation or decision, expected result, and timing. Use the
  [Evidence and Acceptance Plan template](../templates/evidence-and-acceptance-plan.md)
  and do not fork an upstream schema solely to add this governance section.
- Planning artifacts define the obligations. Once execution begins,
  `evidence.md` preserves every stable ID and records actual commands,
  observations, results, actors or sources, relevant paths or commits, and
  limitations. It also records later review, acceptance, completion, archive,
  and roadmap-transition results. Planned proof is not an observed result.
- Every nontrivial user-facing or workflow outcome states one primary real-use
  scenario as an anchor and plans the minimum risk-justified set of real-world
  observations needed to cover its distinct claims, roles, environments,
  material risks, and important failure behavior. Do not impose a universal
  task count.
- Size human acceptance to the visible claims and risks that automation and
  independent review cannot establish. Internal or documentation-only work may
  need only a clear evidence summary and one satisfaction decision.
  User-interface, installation, workflow, or integration behavior needs the
  smallest real-use actions that cover its distinct owner-visible claims and
  risks. A plan with no useful hands-on action still names the human
  satisfaction decision.
- Execution may collect supporting observations, but formal human acceptance
  follows independent review and any remediation. Preserve an earlier
  observation when a later revision leaves its claim, behavior, evidence,
  risk, and owner-visible consequence unchanged; repeat only invalidated
  observations.
- Give every applicable review or acceptance obligation one honest terminal
  result: `passed`, `delegated`, `not applicable`, or `waived`. `Delegated`
  names the accepted source and its result. `Not applicable` states why.
  `Waived` records the exact owner waiver and known limitation. Never treat a
  waiver as a pass.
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
