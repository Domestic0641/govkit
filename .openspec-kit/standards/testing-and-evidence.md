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

## Prepare a worthwhile experiment

Use this method only after the experiment-value decision says an experiment is
worth doing. The method helps produce trustworthy evidence. It does not grant
permission to run the experiment or collect data.

Three terms are useful:

- **Apparatus:** the scripts, tools, permissions, parsers, measurements,
  redaction, and summary steps used for this experiment.
- **Generation:** one complete attempt using one fixed apparatus and protocol.
- **Scored observation:** an observation that counts toward the planned
  comparison. Setup checks and excluded pilots do not count.

### 1. Decide what must be checked

Start with the exact claim and the way evidence will travel from input to final
summary. Identify the parts that could change the result, hide an important
technical failure, expose private information, or break containment.

Check only those parts. They may include formats, runtime settings, tools,
permissions, mounts, cleanup, diagnostics, parsing, scoring, redaction, and the
rule that allows a final summary. There is no universal apparatus, fixed stage
list, or required fault matrix.

Explain an omission when a reader could reasonably think it affects the claim
or an important risk. A smaller canary proves only the route it actually uses.
If direct checks cannot resolve an important live uncertainty, run the smallest
useful pilot, give it its own identity, and exclude its observations from the
scored comparison.

Map every decision-critical response field, terminal criterion, measurement,
comparison rule, and summary-admission rule to the actual response validator,
optional adapter, raw-observation source, derivation, scorer, and admission
path that will produce the result. Name which prerequisites must be resolved
before building the apparatus and which checks need only pass before scoring.
Stop before build when a pre-build fact cannot be satisfied; stop before scored
dispatch when the complete checked route is not qualified.

### 2. Check the setup with answers defined in advance

Use expected answers that were defined independently of the component being
checked. Test the applicable parsers, comparison rules, aggregation, redaction,
assignment records, state changes, and summary-admission rule. Include selected
failures that could invalidate the conclusion or hide a safety problem.

When they affect the result, the known answers must exercise field types and
closed values, exact and malformed responses, missing and extra fields,
contradictions, raw-to-derived calculations, paired outcomes, failure states,
and final admission. An adapter qualifies only the boundary it checks. A
manual assessment may identify a defect, but it cannot become score authority
for a rule omitted from the checked scorer and admission path.

Stop if the required checks and upkeep cost more than the experiment can
justify. Existing apparatus or work already spent does not make the experiment
worth continuing.

### 3. Freeze the setup, then run one generation

After the checks pass, record the exact apparatus, inputs, assignments,
schedule, scoring rules, stop conditions, and recovery rules. Give the setup
and generation clear identities. Record each assignment before dispatch.

Use one authoritative state record, or another mechanism that makes competing
terminal results impossible. The generation ends exactly once:

- `complete`: the planned schedule and required evidence are intact;
- `invalid`: a technical problem prevents interpretation; or
- `failed-safety`: a privacy, permission, containment, or similar boundary
  failed.

Record runtime configuration as three separate facts: what was requested,
what the harness selected, and what the environment independently exposed as
actual. Never describe requested or selected settings as actual without an
independent observation. If actual settings are unavailable and the claim does
not depend on them, record the limitation and continue. If the claim depends
on them, stop until the claim or method changes. Permission helps only when it
enables the planned observation and that observation is then performed; a
waiver does not prove the setting.

Only `complete` may expose the planned comparison. Leave an `invalid` or
`failed-safety` generation unchanged. If broken software already created a
summary, preserve it unchanged but mark it quarantined and inadmissible. Show
only the safe terminal report, not the comparison.

### 4. Keep diagnostics useful and safe

Keep the stage, status, safe error class, and correlation identity needed to
locate a failure. Apply redaction to events, traces, errors, diagnostics, and
final output. Do not retain credentials, private paths, unrelated environment
details, personal data, or unnecessary model content.

When privacy prevents a more exact diagnosis, report the cause as unresolved.
Do not weaken privacy or invent a cause.

Report each evidence claim separately:

- the chosen evidence could answer the practical question;
- important components worked against known answers;
- the complete route was checked;
- the generation ran correctly;
- privacy and containment held; and
- a complete generation supports the planned comparison within its limits.

Proof of an earlier item does not prove a later one. A failed generation does
not erase valid, narrower technical findings.

For each decision-critical derived value, preserve the smallest privacy-safe
authoritative observation, its source class, and an inspectable calculation.
A safe aggregate may replace raw detail only when it can still verify the
derivation and dependent claim. Otherwise mark the measure unqualified, block
its comparison, and retain only narrower valid evidence. Do not retain raw
transcripts, unrelated logs, personal data, private paths, credentials, or
unnecessary model content merely to create provenance.

### 5. Recover only within approved limits

Never repair or reinterpret a scored generation in place. A repair found
before scoring creates a new setup identity and repeats every affected check.
After scoring begins, another attempt must be a new generation.

The reviewed plan may approve no recovery or a limited number of technical
recovery attempts. When it approves none, every failed generation stops before
repair or redispatch. When recovery is approved, every eligible failure must
be paired with its permitted repair and the plan must state:

- which technical failures qualify;
- how many successor generations are allowed;
- which repairs are permitted;
- which checks each repair must repeat;
- the total effort, time, privacy, safety, and other relevant limits;
- which claims, comparisons, subjects, assignments, scoring rules,
  permissions, and other decisions must stay unchanged; and
- what ends the approval.

A successor inside those limits receives a new identity and may proceed without
another owner decision. Stop before another attempt if the repair reacts to an
observed result, changes an approved decision or material risk, uses an
undeclared failure or repair, or exceeds any limit. Continuing then requires a
new owner decision and a reviewed plan.

Common response-contract, serialization, measurement, or telemetry failures
are examples, not a required taxonomy. Containment or safety failure,
unresolved cause, a repair outside an exact pair, or any change to the claim,
measure, comparison, permission, containment boundary, external effect, or
material risk ends the envelope. Never rescore or rewrite an earlier
generation.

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
