# Controlled-experiment infrastructure support brief

## Decision question

Should controlled scored experiment support remain a central section of the
Governance Kit's general evidence infrastructure after the proof-first
strategy was superseded, or should it become an optional specialist layer?

The direct evidence supports the specialist-layer hypothesis, but not wholesale
deletion. Historical failures demonstrate that a controlled experiment needs
strong evidence-path and terminal-state safeguards. Current strategy and
surface inspection show that those safeguards no longer need to dominate
ordinary deterministic-product validation.

A later remote-feasibility trace strengthens that conclusion. A question about
connecting to an existing Windows environment and starting an existing ETL
launcher was treated as a controlled scored experiment even though its first
decision-bearing result was sequential and binary. The specialist method then
made apparatus identity, generation identity, scoring, admission, recovery,
and their fixtures part of the critical path before the launcher was reached.

## Surface inventory and classification

### Installed and user-facing

- `.openspec-kit/standards/research-and-decisions.md` owns experiment-value
  selection, prospective measure meaning, stopping, and the transition into
  readiness. Its cheapest-faithful-method, provenance, confirmatory/exploratory
  distinction, stopping, and honest-limitation rules have broad value. Its
  controlled-experiment transition is conditional.
- `.openspec-kit/standards/testing-and-evidence.md` combines general testing,
  fixtures, observable evidence, completion, and a long controlled-experiment
  method. General sections are routinely applicable. Apparatus, generation,
  scored admission, frozen comparison, and successor rules are specialist.
- `.openspec-kit/docs/experiment-readiness.md` is optional human guidance but
  is part of the installed surface and linked from the Kit README. It is a
  useful walkthrough; its complete parallel explanation can become a second
  quasi-standard if maintained as normative coverage rather than audience
  guidance.
- Change Initiate, Plan Review, Change Execute, and Change Review are routinely
  used lifecycle skills. Their experiment paragraphs are conditionally
  triggered, but the text remains in each loaded instruction file.
- `.openspec-kit/distribution.txt` installs the complete `.openspec-kit/`
  tree and `osgk-*` skills, making these surfaces part of normal Kit delivery.

### Repository-maintenance-only

- `openspec/specs/experiment-readiness/spec.md` is the accepted behavioral
  contract. It is a legitimate canonical requirements owner, not installed
  operating guidance. Its many scenarios reflect accumulated failure history.
- `tests/experiment-readiness.test.mjs` and
  `tests/experiment-readiness-fixtures.json` build and exercise a generic fake
  experiment. They also assert lifecycle wiring, distribution, and phrases in
  the standard and walkthrough.
- Archived experiment changes, apparatus, results, and evidence are historical
  records. They are not current operating machinery and should remain intact.

### A. General evidence-integrity rules

Retain broadly:

- claim/risk proportionality and cheapest faithful evidence;
- tests and fixtures earning their recurring cost;
- independently defined known answers for deterministic checks;
- prospective claim and decision criteria before confirmatory use;
- source and derivation provenance for decision-critical facts;
- no overclaiming partial, missing, waived, exploratory, or inconclusive
  evidence;
- privacy, permission, containment, and honest limitations;
- outcome preservation and no waiver represented as proof; and
- stopping when proof machinery costs more than the decision is worth.

The prohibition on manual judgment silently completing an executable contract
also has cross-domain value. A reviewer may find that deterministic software
omitted a rule, but cannot represent a post-hoc manual application as proof
that the software contract passed.

### B. Useful but experiment-specific capability

Retain behind an explicit controlled-experiment trigger:

- apparatus, setup, assignment, and generation identities;
- treatment/control or other comparison assignment freeze;
- complete executable path and scored-comparison admission;
- `complete`, `invalid`, and `failed-safety` exclusive terminal semantics;
- immutable failed generations and quarantined premature summaries;
- finite technical successors with frozen scientific decisions;
- requested/selected/observed runtime separation when causal attribution
  depends on actual runtime; and
- scorer/manual authority separation for the frozen comparison.

### Activation boundary

Before applying category B, planning should establish that the practical
decision requires controlled comparison or causal attribution and that this is
the cheapest faithful method. Direct validation, sequential feasibility, and
diagnostic investigation may still need privacy, permission, containment,
provenance, and honest terminal results, but they do not presumptively need the
complete controlled scored-experiment stack.

This boundary should remain a decision rule rather than a mandatory taxonomy
or new artifact. If a real path can answer the question by connecting,
performing the smallest representative action, and observing its result, the
plan should explain why that route is insufficient before introducing scored
generations and comparison machinery.

### C. Duplicated representation

The same substantive rules appear across several layers:

- the accepted specification states normative requirements and scenarios;
- the testing standard explains the complete operational method;
- the walkthrough explains much of the method again for owners;
- four lifecycle skills restate selected parts of qualification, scoring,
  provenance, runtime truth, terminal states, and recovery; and
- tests mechanically require phrases or concepts across several consumers.

Separate representation is justified when it protects a distinct contract:
accepted requirements, one complete procedural owner, audience-appropriate
guidance, lifecycle-specific timing, and wiring checks are not interchangeable.
The simplification opportunity is to remove substantive restatement that has
no unique consumer duty, not to force every layer into one file or reduce line
count mechanically.

A future design should name one complete controlled-experiment procedure owner.
The accepted specification remains the behavior contract. Lifecycle consumers
should retain only their trigger, local timing, required stop or consequence,
and link. The walkthrough should explain use without becoming another complete
normative procedure.

### D. Maintenance apparatus with weak current value

The test file's generic apparatus is the primary candidate for forensic
challenge:

- `qualifyResponse` defines an invented response schema;
- `admitPair` implements a made-up one-point scorer;
- `selectMeasure`, `applyAdapter`, `qualifyDerived`, and `observeRuntime`
  model generic readiness concepts;
- `Generation` implements assignments, dispatch, aggregation, exclusive
  terminal state, quarantine, diagnostics, and redaction;
- `proposeSuccessor` implements a generic recovery decision; and
- fixtures define hypothetical triage measures, scores, events, runtime
  labels, failures, repairs, and limits.

These checks usefully demonstrate the rules, but the fake behavior is not an
installed experiment runner or production contract. For each test, later
planning should ask: what named Governance regression does this detect that a
smaller pure rule test, accepted-contract structural check, lifecycle wiring
check, or representative direct scenario cannot?

Likely retain/narrow candidates include malformed response rejection,
raw/derived mismatch, partial-adapter boundaries, missing scorer-rule
admission, exclusive terminal state, immutable predecessor recovery, and
runtime-waiver rejection. Likely consolidation candidates include the broad
generic state machine, invented aggregation, redundant phrase assertions, and
tests that prove the walkthrough restates the complete standard. These are
hypotheses, not pre-approved deletions.

The observed 15-test runtime was about 0.15 seconds. There is no runtime case
for removal. The case is reduced maintenance, duplicated logic, fixture
coupling, and false confidence about real apparatus.

### E. Unresolved strategic opportunity

`bounded-adaptive-experiment-authority` remains active advisory input. The
static-packet history shows repeated setup and recovery friction, but also
shows that increasingly generous recovery did not reach the proof-first
question. The current roadmap explicitly says to defer it unless a later
worthwhile experiment exposes a bounded authority gap.

Improvement Capture cannot disposition it under this Direction. If later
authorized, the likely choices are to narrow it to a dormant specialist
extension, defer it explicitly, or archive it as not currently justified while
preserving its historical evidence. Retaining it as an active near-term
capability merely because future experiments are possible is not supported.

## Historical evidence and retained meaning

The `strengthen-experiment-evidence-qualification` change directly records why
the safeguards exist. Its predecessor experiment admitted readiness despite
gaps in the complete response contract, raw-to-derived path, scorer coverage,
runtime truth, timing of prerequisites, and recovery definition. The accepted
repair explicitly avoided creating a universal schema, scorer, telemetry
system, or experiment platform.

The historical Git-checkpoint CLI experiment then demonstrated both success
and limits. Invalid generations remained immutable, a later separately
authorized generation produced a valid result, and the unearned CLI was
removed. Requested runtime remained unverified actual runtime, and waivers
remained limitations rather than passes.

The later static-packet experiment accumulated selectors, calibration,
apparatus plans, recovery envelopes, review cycles, and cost boundaries but
never produced a scored packet-value observation. Its final `Setup invalid`
result supports the cost and proportionality concern without contradicting or
supporting deterministic automation value. The refreshed roadmap correctly
preserves that distinction and supersedes the proof-first route.

## Ordinary-work overhead versus dormant overhead

The evidence supports a calibrated claim:

- **Ordinary overhead:** general standards and lifecycle skills are loaded in
  ordinary planning, execution, and review. Experiment sections therefore add
  navigation, context, and possible terminology leakage. There is no measured
  token, comprehension, or failure-rate estimate.
- **Conditional overhead:** lifecycle duties are expressly introduced with
  language such as “when the plan includes an experiment” or “for an
  experiment.” They do not require every change to build an apparatus.
- **Dormant/optional overhead:** the walkthrough is followed only when useful;
  the accepted specification and synthetic harness matter mainly during
  maintenance; archived experiment apparatus is historical evidence rather
  than active infrastructure.

The improvement should therefore isolate and thin, not claim that every
ordinary workflow currently executes experiment readiness.

## Smallest credible target architecture

### Core testing and evidence standard

Own broadly applicable rules: evidence by risk, cost-earning tests and
fixtures, deterministic contract checks, observable real-use evidence,
evidence and acceptance planning, provenance, privacy, honest limitations,
completion evidence, and outcome preservation. Include a short conditional
link: when a controlled scored experiment is explicitly selected, apply the
dedicated readiness capability.

### Dedicated controlled-experiment owner

Own frozen claims and comparisons, apparatus qualification, assignments,
response/scoring/admission, identities, terminal semantics, technical
successors, and claim-dependent runtime equivalence. This may be a focused
standard section or dedicated standard; exact placement is a planning decision
that must respect distribution and accepted-spec compatibility.

### Thin lifecycle consumers

- Change Initiate plans the explicit experiment choice, prerequisites,
  apparatus/evidence contract, stops, and acceptance obligations.
- Plan Review challenges value, cheaper methods, readiness completeness,
  authority, and claimed comparison integrity.
- Change Execute uses the frozen setup, records identities and assignments,
  enforces gates, and stops outside reviewed recovery.
- Change Review verifies admission, provenance, terminal truth, and honest
  limitations without manually supplying missing scoring.

Each should link to the canonical owner and state only its unique duty.

### Concise installed guidance

Keep one short owner-facing explanation of when controlled experiments are
warranted, the response-to-result path, runtime truth, terminal meaning,
recovery, and stops. Do not require it to duplicate every normative scenario.

### Minimum maintenance checks

Test the accepted contract and lifecycle wiring at the smallest faithful
boundary. Keep synthetic behavior only where it uniquely detects a named
regression. Do not make prose duplication a success condition unless exact
wording is itself contractual.

## Options and trade-offs

### No change

This preserves maximum local visibility and avoids migration mistakes. It also
retains central experiment detail and coordinated maintenance after the
strategy that justified frequent use ended.

### Enhance only proportional test architecture

This is sufficient if investigation finds the only excess is the synthetic
test family. Current evidence shows a broader installed ownership question, so
test-only treatment would leave the standard, guide, and lifecycle duplication
unresolved.

### Enhance only operational documentation architecture

This can establish one owner and thin consumers, but may overlook accepted
behavior and the fake test implementation. Documentation-only simplification
could reduce words without reducing machinery or could accidentally remove a
tested safety contract.

### Bounded cross-surface simplification

This is recommended. It coordinates the existing proportional-test and
documentation principles for one narrow specialist capability. Its main risk
is turning simplification into another architecture project. A minimum plan
should avoid new registries, schemas, runners, phases, taxonomies, or
compatibility layers and stop if the migration machinery exceeds the saved
burden.

## Review challenge and limitations

The same-context focused challenge tested the proposal against five concerns:

1. **Is overhead proven?** Substantial representation and duplicated logic are
   direct observations. Routine cognitive cost is plausible but unmeasured;
   focused runtime is negligible. Claims are limited accordingly.
2. **Is machinery routinely invoked?** Experiment execution is conditional,
   not universal. General standards and skills are routinely loaded; the
   walkthrough, spec, and harness are mostly optional or dormant.
3. **Would simplification lose demonstrated contracts?** It could, unless
   planning maps every candidate removal to a named failure and cheaper
   replacement. The proposal makes that a boundary rather than pre-deciding
   deletions.
4. **Is this duplicate?** Proportional-test architecture owns the forensic
   method; operational-documentation architecture owns general owner/consumer
   rules. Neither alone owns the controlled-experiment specialist-layer
   boundary across installed procedure, lifecycle wiring, accepted behavior,
   and repository apparatus.
5. **Could simplification create more machinery?** Yes. The recommended result
   prohibits a new platform or framework and requires the smallest ownership
   graph and proof portfolio.

The proposal is therefore sufficiently bounded for advisory capture, but not
for implementation without a separately reviewed plan.

## Reconsideration conditions

Revisit or expand controlled-experiment capability only when a real decision:

- genuinely needs controlled comparison or causal attribution;
- cannot be answered by ordinary contract checks, safe real use, or cheaper
  observational evidence;
- has enough expected value to repay design, apparatus, scoring, diagnosis,
  review, privacy, and maintenance cost; and
- can prospectively define a comparison whose plausible results change action.

Reconsider this simplification if inspection shows that the synthetic harness
uniquely protects installed behavior that no smaller check can cover, if
installed consumers require more local safety context than a thin link can
provide, or if a future experiment reveals that specialist isolation causes
material readiness errors.

Also reconsider the selected methodology during execution when successive
setup corrections grow apparatus, privilege, fixtures, tests, recovery, or
operator ceremony without reaching the decision-bearing action. More complete
apparatus is not evidence that controlled experimentation remains the right
method.
