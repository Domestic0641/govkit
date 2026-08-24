## Why

A completed experiment passed readiness checks even though its recorded
measurements did not match the underlying observations and its executable
scorer did not implement the full planned comparison. The Kit needs a clearer,
testable link from an experiment's question and raw observations to its final
result so a manual assessment cannot silently replace an unqualified evidence
path.

## What Changes

- Require each decision-critical measure to define its unit, observation
  boundary, authoritative source, derivation, and ambiguity handling before it
  can support experiment selection or readiness.
- Require the plan to show that at least one plausible measured result could
  change the practical decision.
- Distinguish requested, selected, and independently observed runtime settings.
  When actual settings cannot be observed, record a limitation unless the claim
  depends on them; in that case, stop.
- Require the complete response-to-comparison path to map planned fields and
  decision rules to the actual validator, adapter, measurement derivation,
  scorer, and summary-admission rule.
- Require independent known answers for important types, values, missing and
  extra fields, contradictions, derived measures, paired outcomes, and final
  result admission.
- Preserve safe raw observations with calculated values and make the
  calculation inspectable. A later manual assessment cannot become scoring
  authority when it uses rules outside the checked path.
- Make Change Initiate, Plan Review, Change Execute, and Change Review enforce
  the shared rule at their existing lifecycle boundaries.
- For any planned recovery, pair each eligible failure with its permitted
  repair, repeated checks, finite limits, unchanged decisions, and stop without
  changing or rescoring an earlier generation. Common fault types remain
  examples rather than a required universal taxonomy.

This change strengthens the existing proportional method. It does not create a
universal experiment or telemetry platform, require raw transcript retention,
repair historical generations, decide a replacement result for the completed
Git experiment, restore its removed CLI, or authorize an experiment.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `evidence-driven-exploration`: Require experiment selection to identify
  decision-critical measures and show that plausible measured results can
  change action.
- `experiment-readiness`: Require a qualified, inspectable path from typed raw
  observations through derived measures and executable scoring to the admitted
  comparison.
- `change-initiation`: Require experiment plans to define measurement sources,
  pre-build prerequisites, complete executable coverage, runtime-setting
  claims, and any optional bounded recovery pairs.
- `plan-review`: Require review to challenge measurement usefulness,
  prerequisite feasibility, complete executable coverage, and proportional
  recovery.
- `change-execution`: Require execution to check pre-build gates, use only the
  qualified evidence path, preserve raw-to-derived trace, and stop when a
  required fact or checked route is missing.
- `change-review`: Require review to compare derived values with their raw
  provenance and reject an unqualified or manually substituted comparison.

## Impact

Implementation will update the shared research and testing standards, the
installed experiment walkthrough, and thin Change Initiate, Plan Review,
Change Execute, and Change Review guidance. Source and distributable skill
copies will remain identical. Focused fixtures and tests will cover
measurement provenance, complete response contracts, scorer qualification,
runtime-setting limits, pre-build stops, exact recovery pairs, and the
absence of a universal platform or transcript-retention rule.

This is a standalone, change-driven outcome. The completed evidence-driven
experimentation roadmap supplies background only and receives no lifecycle
change. The active `make-planning-artifacts-owner-readable` change may edit
Change Initiate and Plan Review, so execution of these two changes must be
sequenced rather than run concurrently. The existing owner-readability change
goes first unless later qualified evidence requires a different order.

The owner confirmed this protected planning meaning, standalone route, packet
adoption, and Plan Review sequence on 2026-08-24. That confirmation authorizes
planning and adoption only. It does not authorize implementation, historical
evidence correction, an experiment, acceptance, completion, publication, or
external effects.

This change adopts the preserved
[experiment evidence qualification improvement packet](../../../improvements/archive/2026-08-24-experiment-recovery-and-schema-qualification/improvement.md)
as advisory evidence. This plan, not the packet or archived roadmap, is
canonical for the detailed requirements, design, tasks, and proof.

## Evidence and Acceptance Plan

### Automated Evidence 1: Decision-critical measures are useful and traceable

- **Check:** Inspect the shared standards, six changed capabilities, lifecycle
  guidance, and focused fixtures for measurement units, sources, derivations,
  ambiguity, and decision sensitivity.
- **Expected result:** The normative contract and representative fixtures
  reject undefined or decision-insensitive measures. Every admitted fixture
  value has safe, inspectable provenance without requiring transcript
  retention; these checks do not prove universal future agent behavior.

### Automated Evidence 2: The checked path and final result use one contract

- **Check:** Exercise representative exact, malformed, contradictory, missing,
  extra, mistyped, and incorrectly derived responses through the actual test
  validator, measurement, scorer, and summary-admission route.
- **Expected result:** The maintenance fixture admits only responses and
  comparisons accepted by its complete checked path and rejects manual rules
  outside that path as score authority. This proves the represented contract,
  not every project apparatus.

### Automated Evidence 3: Lifecycle enforcement stays proportional

- **Check:** Inspect and test pre-build stops, requested/selected/observed
  runtime settings, failure-kind recovery, source/distributable skill parity,
  installed guidance, distribution boundaries, OpenSpec structure, and the
  full project suite.
- **Expected result:** Each lifecycle contract contains its small local duty;
  representative cases handle unavailable actual settings honestly and keep
  recovery finite; and structural checks find no platform, raw-transcript rule,
  historical rewrite, or new authority. These checks do not certify universal
  agent compliance.

### Human Acceptance 1: An owner can apply the evidence boundary

- **Observation or decision:** After delivery review, the owner follows the
  revised walkthrough and one example from raw observation to final result.
- **Expected result:** The owner can explain what must be defined before build
  and scoring, how raw and derived evidence connect, when missing runtime facts
  are only a limitation, when they require a stop, and why an unchecked manual
  comparison is rejected. Uncertainty or a negative judgment remains pending
  and requires correction before acceptance.
- **Timing:** After Automated Evidence 1–3 pass and before acceptance or
  completion.
