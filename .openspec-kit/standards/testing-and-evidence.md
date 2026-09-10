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

### Select the least elaborate faithful method

Select evidence by the parent decision it must resolve. Use this as the default
escalation order. Choose the least elaborate safe method that can answer the
claim faithfully:

1. accepted evidence or current-state inspection;
2. a focused deterministic or static check;
3. a bounded real-use or operator smoke observation;
4. an affected integration check;
5. a synthetic fixture or harness; and
6. a controlled scored experiment.

This order never permits omission of prerequisite safety, permission, privacy,
correctness, recovery, release, or integration checks. A named shared-runtime,
release, destructive-recovery, migration, security, or permission risk still
receives the broader proof required by its contract. Controlled scoring is
appropriate only when a practical decision requires comparison or causal
attribution that cheaper faithful methods cannot answer. Uncertainty, agent
involvement, reproducibility, available apparatus, or the ability to write a
scorer does not independently justify it.

When a plan proposes material proof machinery—a fixture system, validator or
scorer infrastructure, controlled protocol, dedicated proof venue, broad
integration or release validation, or an evidence-specific persistent,
configuration, privileged, build, backup, or recovery surface—its existing
Evidence and Acceptance Plan includes a **Proof Method Gate**. Record:

- the decision-bearing claim and selected method;
- cheaper faithful alternatives considered;
- proof-owned surfaces introduced;
- prior evidence and assumptions actually invalidated; and
- the condition to stop or reframe the method.

Ordinary focused tests do not require this expanded explanation, and the gate
is not a new artifact or lifecycle phase.

### Reset proof work when it stops advancing the parent decision

Before further hardening, reassess the method when material evidence shows
that proof has become a workstream without producing new decision-bearing
evidence. Warning evidence includes repeated setup-only corrections, repeated
failure before the decision-bearing action, material proof-specific code or
fixtures, durable proof support, broad reruns without a newly exposed shared
risk, review findings that keep enlarging the mechanism, substantial effort
without new evidence, or owner feedback that proof displaced the outcome.

Identify the unresolved parent decision, evidence actually gained, whether the
next correction directly approaches the decision-bearing action, whether a
cheaper direct, sequential, diagnostic, or integration observation is now more
faithful, and whether to continue, simplify, stop, split, or seek explicit
promotion. These are semantic warning signals, never numeric quotas. Sunk
effort supplies no authority to continue.

Reuse broader evidence while its code basis, assumptions, and covered claims
remain unchanged. Rerun it only for a named affected shared risk or an
invalidated assumption, and record the reuse or invalidation rationale in the
ordinary evidence record; do not create an evidence-lease system.

### Keep tests and verification proportionate from proposal through retention

Apply this rule to tests and their supporting apparatus, including unit and
integration tests, fixtures, mocks, snapshots, harnesses, and temporary or
canary repositories. For proposed or materially revised verification, record
the accepted behavior, credible regression risk, and cheapest faithful method.
Size the explanation and implementation to the behavior's importance and its
combined construction, setup, execution, failure-diagnosis, cleanup, and
maintenance burden. Fast runtime alone does not make a check or its apparatus
cheap. Ordinary cheap focused checks need only a brief risk-and-method
explanation.

Keep a materially expensive verification family only when its distinct
protection still earns its cost; its existence and prior construction cost do
not make it permanent. Before retaining such a family or promoting
decision-investigation apparatus into durable verification, also record its
accepted claim, credible recurring regression risk, distinct value beyond
other evidence, cheapest faithful level, total lifecycle burden, intentional
execution trigger, and condition for narrowing, consolidation, slower
placement, or retirement.

Decision apparatus is disposable by default. Retain it only when that complete
account ties it to accepted behavior and recurring risk. One successful
investigation, apparent rigor, or a higher test count is not justification.
Keep the smallest focused check that protects any promoted durable contract
instead of retaining a synthetic runtime or test-management system by default.

Run broad verification only when a named changed shared assumption, component,
integration or release boundary, migration risk, test-infrastructure surface,
or comparable risk makes narrower evidence insufficient. Otherwise reuse
unaffected evidence whose basis, assumptions, and claims still apply, and
record why that reuse remains valid. Family assessment is proportionate: it
does not require a registry, score, quota, per-test form, universal tier, or
that every family change.

Create or reuse discoverable project-owned test-family guidance when the
project retains materially expensive families or repository-shaped apparatus,
or when several families need durable explanation for safe maintenance. A
project with only a few straightforward cheap tests may omit a separate guide.
Use an existing suitable testing document when one already serves the purpose;
`docs/testing.md` is a default location, not a required filename.

Before proposing or changing tests, consult that guidance and any executable
inventory. Name the accepted behavior and credible risk, decide whether an
existing family faithfully covers it, select the cheapest faithful method, and
justify any new family or materially heavier apparatus by its distinct value
and intentional trigger. Do not treat family membership as justification for
a redundant case. Keep current purpose, risk, apparatus, trigger, limitations,
and reconsideration conditions in the project guide. Keep file and tier
membership in the executable inventory rather than duplicating it. Update the
guide when family meaning changes, not for every ordinary case added within an
unchanged family.

Retain a fixture tree or temporary or canary repository only when a named
behavior genuinely depends on repository shape or lifecycle and a direct
check, inline input, or existing bounded environment is not faithful. Examples
include discovery, installation, upgrade, migration, and recovery. Keep its
contents and lifetime to the minimum needed for that behavior and count
authoring, synchronization, diagnosis, and cleanup in its burden.

An exact-text assertion is appropriate only when a machine consumes the exact
token, marker, command, field, link, or syntax as a stable interface. Finding
prescribed words or phrases in ordinary human-authored prose proves only their
presence. It does not prove writing quality, procedural compliance, sound
judgment, or that a governed event occurred. Verify those claims by inspecting
the actual artifact or record, exercising the behavior, or performing the
required review; do not replace the prose search with a semantic classifier or
another proof harness.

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
a smaller inline example, focused real invocation, or existing bounded
environment. A canary repository is fixture apparatus and follows the same
rule.

- Use the smallest faithful input and record non-obvious provenance.
- Do not build a fake ecosystem or duplicate production decision logic; keep
  the fixture cheaper than the risk it protects.
- Treat a pass as proof only of the represented contract, never of integration,
  deployment, discovery, communication quality, or usability.

## Prepare a worthwhile experiment

Use this specialist method only after evidence selection establishes a
practical comparison or causal-attribution need that cheaper faithful evidence
cannot answer and the experiment-value decision says the experiment is worth
doing. The method helps produce trustworthy evidence. It does not grant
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

Show how each response becomes a result that the team is allowed to report.
Name the real parts that do the work:

- the **validator**, which rejects a response with the wrong structure or
  values;
- any **adapter**, which converts one known response format into another;
- the source information used for each measure;
- the calculation that turns that information into a result;
- the **scorer**, which applies the agreed decision rule; and
- the final check that keeps incomplete or invalid results out of the summary.

For every response field, result, comparison rule, and final status rule that
could change the decision, state which part checks or produces it. Include the
rule that decides whether a result enters the summary. Also make two clear
lists: what must exist before building the test, and what must pass before
scoring begins. Stop before building when an item on the first list is missing.
Stop before scoring when the complete checking path has not passed its tests.

### 2. Check the setup with answers defined in advance

Use expected answers that were defined independently of the component being
checked. Test the applicable parsers, comparison rules, aggregation, redaction,
assignment records, state changes, and summary-admission rule. Include selected
failures that could invalidate the conclusion or hide a safety problem.

Use the known answers to test every case that could change or wrongly admit the
result. As applicable, include:

- a correct response and malformed data;
- wrong value types or values outside an allowed list;
- missing and unexpected fields;
- fields that contradict one another;
- a wrong calculation from source information;
- a comparison missing either the baseline result or the result from the new
  approach;
- failed run states; and
- the final decision to include or exclude the result from the summary.

If an adapter checks only one field, it proves only that field. A person may
notice that the scorer omitted a rule, but they may not apply that rule by hand
and call the result valid. Correct the checked scorer and repeat the required
checks instead.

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

Record three different facts about the runtime:

- **Requested:** what the caller asked to use.
- **Selected:** what the test system says it selected.
- **Observed:** what a source separate from the test system's own selection
  message shows actually ran—for example, a service audit record.

Do not call a requested or selected setting “actual” without that independent
observation. If the actual setting is unknown, ask whether the claim depends on
it. If it does not, state the limitation and continue. If it does, stop until
the team changes the claim or can observe the setting. Permission to observe is
not proof by itself, and neither is a waiver. The planned observation must
actually happen.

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

Keep enough source information to check every calculated result that affects a
decision. Record the smallest privacy-safe observation, where it came from, and
the calculation that produced the result. A safe total or summary may replace
the detailed source only when it still lets a reviewer check the calculation
and the claim. Otherwise, do not use that result in the comparison. Keep any
narrower evidence that is still valid.

Do not keep raw transcripts, unrelated logs, personal information, private
paths, credentials, or unnecessary model content merely to show where a number
came from.

### 5. Recover only within approved limits

For an experiment, find every path that can try again after failure or
invalidity. Apply this section even when the plan calls the path a repair,
correction, rerun, replacement, continuation, redrive, or successor. A plan may
instead make the failure terminal and allow no recovery.

Never repair or reinterpret a scored generation in place. A repair found
before scoring creates a new setup identity and repeats every affected check.
After scoring begins, another attempt must be a new generation.

The reviewed plan may allow no retry or a small number of technical retries. If
it allows none, stop after a failed generation. Do not repair or send it again.
If it allows a retry, the plan must pair each named failure with the one repair
allowed for that failure. It must also state:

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

Lists of common response, formatting, measurement, or monitoring failures are
examples only. They do not authorize a repair. Stop and ask for a new owner
decision and reviewed plan when:

- the cause is unknown;
- the proposed repair is not the exact repair paired with that failure;
- privacy, permission, or safety failed;
- the experiment could affect systems or data outside its approved limits; or
- the repair would change the claim, measure, comparison, permission, external
  effect, or material risk.

Never rescore or rewrite an earlier generation.

## Reuse earlier governed evidence truthfully

When a plan relies on evidence from an earlier change:

1. Start with the cited change's `evidence.md`.
2. Follow only its direct links to findings, review, completion or archive
   records, and supplements that can change the cited claim.
3. Keep the terminal result from the authorized owning record unless another
   authorized owning record explicitly changes it. A newer date alone does not
   make a record authoritative.
4. Keep each waiver and supplement within its stated scope. Archive does not
   turn a failure or waiver into a pass.
5. Record a current owner decision separately. Permission to proceed now does
   not rewrite what happened before.
6. Stop with a clear limitation or blocker when links, ownership, chronology,
   or precedence cannot be resolved.

Do not search unrelated repository history without a concrete contradiction
that could change the cited claim.

## Observable evidence and completion

- When user or operator workflow or burden is material—including setup,
  automation, migration, recovery, simplification, reduced burden, or another
  important interaction outcome—obtain the cheapest authorized
  early check starting where the real user or operator starts. A minimal
  read-only end-to-end check may be enough. Record whether missing requirements,
  work ownership, and the important interaction preserve the confirmed
  outcome. Treat an unexpected requirement or work shifted back to the user as
  a warning that the design may not meet the confirmed
  outcome under [Preserve the confirmed
  outcome through delivery](planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery),
  without weakening evidence about individual parts or the experiment-readiness method.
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
