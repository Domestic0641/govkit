# Delivery evidence

## Delivery scope and ownership

The complete outcome-preservation method lives in
`.openspec-kit/standards/planning-and-exploration.md`. The change-boundary and
testing/evidence standards state only their local actions, and the five
Governance Kit lifecycle skills link directly to that canonical section. The
generated `openspec-*` skills are unchanged. Distribution still includes only
`.openspec-kit/` and `.agents/skills/osgk-*/`.

The implementation write set is the canonical standard, its two standard
consumers, five lifecycle consumers, the focused fixture and test, and the test
inventory. Delivery records are this file, `findings.md`, and `tasks.md`; the
roadmap effect is limited to Item 1's next-action pointer.

## Walking-skeleton observations

The read-only walking skeleton used sanitized fixtures and performed no
private, privileged, destructive, or experimental action.

### Setup and transferred observable state

- Confirmed start: one guided setup action should require no manual
  transcription of host state the system can observe.
- Observed branch: the route asks the user to transcribe that observable state.
- Parent mapping: setup has not satisfied the promised automation outcome. The
  transferred derivable work is design counterevidence, not an irreducible user
  action or completion proof.
- Route: preserve the parent outcome and return the counterevidence through the
  owning review/correction route before changing protected meaning.

### Diagnostic arm stops before observation

- Confirmed start: the user requests evidence that identifies a supported
  solution, and the diagnostic has more than one evidence arm.
- Observed branch: one subordinate arm stops before observation.
- Parent mapping: the stop does not establish the requested evidence and leaves
  the parent outcome unfinished.
- Route: continue separable authorized system work; otherwise preserve the
  exact blocker or owner decision. Do not report the stop as the promised
  result.

These observations demonstrate only the represented sanitized routes.

## Writing evaluation

The in-context evaluation checked purpose, audience, ownership, input,
criterion, local action, route, stop, and link usefulness while preserving the
reviewed meaning.

- Canonical standard: its opening identifies confirmation and later
  preservation as its purpose while leaving lifecycle operations with their
  owners. The invariant, mapping, prerequisite classification, proof trigger,
  counterevidence, and safeguards appear in decision order.
- Change-boundary consumer: it states only the minimum-sufficiency mapping and
  unfinished-work action, then links to the method.
- Testing/evidence consumer: it states only the proportional real-entry
  observation and counterevidence action without weakening component or
  experiment evidence.
- Change Initiate: it records the invariant, branches, unfinished repairable
  work, and proof plan. The Fresh Reader correction makes unsafe or
  unauthorized repair use the exact existing safety stop or owner decision.
- Plan Review: it challenges burden, alternatives, mappings, prerequisites,
  and proof timing. The correction explicitly blocks stability and assigns
  disposition of unsafe or unauthorized repair to Stage 2's existing route.
- Change Execute: it preserves the invariant, performs only the planned
  authorized observation, prohibits returned derivable work, and sends
  possible protected-meaning counterevidence to Plan Review Stage 2.
- Change Review: it maps delivered terminal results and checks applicable
  real-entry evidence before acceptance readiness.
- Change Complete: it stops on missing mapping, unresolved counterevidence, or
  unfinished safely repairable work and keeps waivers truthful.

No separate guide or lifecycle record was needed.

## Fresh Reader comprehension evidence

The route-, permission-, and stop-heavy five-skill packet required an isolated
Fresh Reader. The first context-isolated reader passed overall but found one
material ambiguity: Initiate and Plan Review did not state their local unsafe
or unauthorized prerequisite routes clearly enough. The bounded correction
preserved protected meaning and is dispositioned in `findings.md`.

Because routing and stops materially changed, a second context-isolated Fresh
Reader inspected only the corrected passages, canonical section, and writing
rules. Questions covered ownership, safe repair, unsafe or unauthorized
repair, stability, next route or stop, authority, safety, burden transfer, and
residual ambiguity.

- Profile: `fresh-reader`, read-only, fresh context, bounded packet.
- Harness and request: Codex subagent; `gpt-5.6-terra`, low reasoning.
- Actual configuration: the host exposed no independent actual-value
  attestation, so requested settings are not claimed as runtime observations.
- Result: Pass; no material findings. The reader reconstructed the canonical
  owner and both local actions, including Plan Review's stability block and
  Stage 2 disposition.
- Limitation: passage-only evidence; no repository-wide or universal
  future-agent claim. Elapsed effort was not exposed.

No further rerun is required because the final packet received no material
comprehension correction after this pass.

## Automated Evidence 1: Representative routes preserve the parent outcome

Passed after bounded Change Review remediation. `node --test
tests/outcome-preservation.test.mjs` passed 4/4. Nine sanitized fixtures
separate six-element invariant inputs and route facts from expected results;
the executable test derives each route from those facts rather than reading a
preassigned route label. They cover preserved automation, transferred derivable state, a
subordinate stop, safely repairable and authority-blocked prerequisites, an
exact waiver, an irreducible user action, and applicable and non-applicable
real-entry observations. The test rejects parent satisfaction from the
subordinate stop and exact waiver.

## Change Review Stage 1 and bounded remediation

The automatic isolated Stage 1 reviewer reported two Warnings and no Critical
findings. Warning 1 found that the initial focused test compared fixture route
labels to literals instead of deriving routes from fixture facts. Stage 2
accepted it as an in-plan implementation/evidence defect. The bounded
correction now separates invariant inputs, route facts, and expected results
and derives the represented route while asserting all six invariant elements.

Warning 2 found that roadmap Item 1's canonical next-action pointer named
Change Review while its status sentence still said the plan awaited Execute.
Stage 2 accepted this as the same mechanical lifecycle synchronization already
owned by Execute. The sentence now states that delivery is complete and awaits
Change Review; Active status, objective, sequence, dependencies, scope, and
later-item relationships are unchanged.

Reviewer configuration used owner-provided Producer `Sol low`, selected-only
and non-actual after `missing_codex_home`; the requested mapped reviewer was
`Sol medium`. The harness did not independently expose actual model or
reasoning. The reviewer was one-shot and read-only. Human Acceptance remains
pending.

The automatic bounded return was reclassified from the five-path correction
packet and reviewed context-integrated, with no second reviewer dispatch.
Warning 1 is resolved: the focused route test passed 4/4, the affected
planning/documentation/distribution selection passed 36/36, and the full fast
suite passed 133/133. Warning 2 is resolved: direct roadmap inspection shows
Item 1 remains Active and both its status sentence and canonical next-action
pointer consistently await Change Review. Strict OpenSpec validation passed
1/1, and `git diff --check` passed. No new finding appeared.

Stage 2 therefore finds the delivered result stable and ready for Human
Acceptance 1. This readiness does not record or infer the owner's acceptance.

## Automated Evidence 2: One canonical owner and thin consumers stay coherent

Passed. The focused test verifies the canonical section, links from all seven
thin consumers, distribution roots, generated-skill exclusion, lifecycle
ownership, and absence of planned parallel mechanisms.
`scripts/test-inventory.mjs` schedules it in the fast tier.

## Automated Evidence 3: Accepted behavior and safeguards remain valid

Passed under the tested repository conditions.

- Focused outcome, planning, evidence, experiment-readiness, governance,
  lifecycle, documentation, and distribution selection: 63/63.
- Full fast suite: `./osgk-test`, 133/133.
- Full integration suite: `./osgk-test --integration`, 39/39.
- Focused link, distribution, feature-policy, rollback, and documentation
  selection: 35/35.
- Runtime admission: `@fission-ai/openspec@1.8.0`; Doctor healthy; selected
  `spec-driven` package schema and templates matched.
- Strict validation: `openspec validate
  preserve-user-outcomes-through-delivery --strict --json`, 1/1 valid.
- Direct delta comparison: all six MODIFIED requirements retained every
  accepted scenario. Counts: change-completion 11/11 plus 3;
  change-execution 6/6 plus 2; change-initiation 5/5 plus 1; change-review 4/4
  plus 3; governed-work 5/5 plus 6; plan-review 3/3 plus 2.
- `git diff --check`: passed before record creation and is repeated at the
  checkpoint boundary.

`skip_specs` is not enabled. Generated integration files remain unchanged.
Before acceptance, rollback remains ordinary Git restoration to reviewed-plan
base `f0667a03a78cd3cbbcf22f8dd94056dc773404eb`.

## Automated Evidence 4: Changed agent instructions remain understandable

Passed within the bounded packet. In-context checks and the repeated Fresh
Reader show that a fresh reader can reconstruct the relevant inputs, criteria,
local actions, owner, routes, and stops. This is not proof of all future agent
behavior.

## Human Acceptance 1: Owner applies the invariant to a representative change

Pending owner decision after stable Change Review. The acceptance packet is the
canonical section, the two-standard/five-lifecycle consumer trace, and the two
walking skeletons above. The owner still needs to confirm preservation of the
starting state, observable result, primary interaction, system-owned work,
irreducible user actions, prohibited returned burden, terminal mapping, and
applicable early real-entry proof without weakened safeguards or a parallel
lifecycle system.

## Limitations

Fixtures and walking skeletons are sanitized representative cases. They do not
access private infrastructure, run an experiment, establish prevalence, prove
production outcomes, or guarantee universal future-agent compliance. Human
Acceptance remains pending.

## Human Acceptance 1 result — rejected pending correction

The owner did not accept the reviewed delivery. The owner found the canonical
rule materially too dense for a human maintainer and found that its opening
sentence incorrectly narrowed the universal outcome-preservation obligation to
workflow and burden examples. This direct Human Acceptance observation
supersedes the earlier acceptance-readiness claim for the old wording without
erasing the narrower facts that agents could reconstruct it and its structural
checks passed. The two feedback items and authorized correction sequence are
preserved in `findings.md`. Human Acceptance remains pending and will not be
inferred after remediation.

## Bounded readability and applicability remediation

### Delivered wording and ownership

The canonical section now presents four practical decisions in reader order:

1. preserve the outcome of every change;
2. add an explicit burden boundary only when user or operator workflow or
   burden is material;
3. keep safely repairable necessary work unfinished; and
4. treat unexpected real-use problems as evidence before shifting work or
   claiming completion.

It includes one diagnostic-arm example and says directly that a small change
may need one sentence rather than a new artifact or fixed fields. The two
standard and five lifecycle consumers state only their local action and link to
this complete rule. Generated `openspec-*` skills and distribution roots are
unchanged.

### In-context writing evaluation

The producing context evaluated the canonical rule, two standard consumers,
and five lifecycle consumers against the documentation standard. The practical
result appears before internal mechanism; the universal and conditional duties
are separate; each repair or evidence criterion sits with its action; the
diagnostic example explains partial-result mapping; and the remaining terms
are necessary route or authority language. A materially simpler explanation
would omit repair, burden, evidence, or safety meaning. Human ease of
comprehension was assessed separately from logical completeness.

### Fresh Reader result

- **Trigger:** Materially rewritten owner guidance plus route-heavy agent
  instructions.
- **Profile / request:** `fresh-reader`; Codex internal subagent;
  `gpt-5.6-terra`, low reasoning; read-only bounded packet.
- **Actual settings:** The host did not expose an independent model/reasoning
  attestation, so requested settings are not claimed as actual observations.
- **Human comprehension:** Pass. After one read, the reader stated the central
  rule in ordinary language without first translating governance machinery.
- **Logical reconstruction:** Pass. The reader correctly distinguished the
  universal outcome and repair duties from the conditional burden boundary and
  early real-entry proof, reconstructed routes and stops, and found no copied
  complete method among consumers.
- **Findings:** No material findings. Two non-material wording suggestions were
  applied: “contains the complete shared rule” and plain warning language for
  work shifted back to the user. They changed no reader task, route, authority,
  safety rule, or stop, so no rerun was required.
- **Limitation:** Passage-only evidence. It does not prove repository-wide
  discoverability, all future-agent behavior, actual production outcomes, or
  owner Human Acceptance.

### Invalidated proof rerun

- Focused outcome/ownership test: 4/4 passed across ten cases, including a
  non-workflow partial result, a proportional non-workflow success, and the
  conditional workflow/burden cases.
- Full fast suite: 133/133 passed.
- Full integration suite: 39/39 passed.
- Exact OpenSpec 1.8.0 preflight: passed; Doctor healthy.
- Strict OpenSpec validation: 1/1 passed.
- Direct archive applicability: all six MODIFIED requirements preserve all 34
  accepted predecessor scenarios. Current delta totals are change-completion
  14, change-execution 9, change-initiation 7, change-review 8, governed-work
  13, and plan-review 6.
- Structural ownership/distribution checks and generated-skill absence: passed.
- `git diff --check`: passed at the validation boundary.

## Revised Human Acceptance 1 packet

Human Acceptance remains pending. On one ordinary read, the owner is asked to
confirm that the canonical rule clearly says:

- every governed change must prove its confirmed result rather than infer it
  from completed parts;
- a result that does not achieve that outcome leaves the change unfinished;
- safely repairable necessary work remains unfinished system work;
- only changes with material user/operator workflow or burden need an explicit
  burden boundary and proportional early real-entry proof;
- unexpected real-use problems are evidence before they become user work or
  completion proof; and
- safety, permission, privacy, recovery, refusal, experiment integrity, owner
  authority, lifecycle boundaries, one canonical owner, and thin consumers are
  unchanged.

The owner should reject acceptance again if the central rule is not clear on a
first ordinary read, the universal/conditional distinction is unclear, a
consumer copies the complete method, or any safeguard or proof limitation is
misstated. No acceptance is inferred from the writing checks or Fresh Reader.

## Human Acceptance Feedback 3 plan correction

The owner confirmed that active-execution plan-changing discoveries retain
Governance's current Plan Review Stage 2, Change Update, and re-review route.
The bounded correction therefore changes no lifecycle route. It removes
remaining specialist shorthand, separates unfinished work already required by
the plan from discoveries that may require the plan to change, and assigns one
plain local responsibility to Initiate, Execute, Change Review, and Complete.

Change Initiate now plans all known requirements and prerequisites and returns
multi-change sequencing questions to Roadmap Develop. Execute completes work
already required by the approved plan, carries out approved workflow checks,
and uses the existing route only when a discovery may change the plan, scope,
or authority. Change Review owns the substantive outcome and evidence
assessment. Complete checks the resolved Change Review result and does not
repeat that assessment.

This correction invalidates the affected comprehension evidence, fixture and
wording assertions, and Human Acceptance packet. It preserves universal
outcome applicability, the conditional workflow/burden extension, current
safety and authority owners, current execution routing, roadmap meaning,
distribution boundaries, generated-skill absence, and unrelated proof.
