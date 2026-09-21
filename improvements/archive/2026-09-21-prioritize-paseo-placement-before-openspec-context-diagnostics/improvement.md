# Prioritize Paseo placement before OpenSpec context diagnostics

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prioritize Paseo placement before OpenSpec context diagnostics
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

A Paseo-hosted Pi session started in a repository Local checkout and attempted
to resume an established governed change. The required OpenSpec preflight
stopped on `context_unresolved` before reporting the Paseo placement defect.
The agent then incorrectly treated the session as native Pi and attached the
change branch to the Local checkout instead of returning the required Paseo
workspace correction.

A Paseo-hosted change-mutation request should receive its workspace correction
before an independent OpenSpec context failure can hide it. The Local checkout
must remain unavailable for governed change mutation even when both checks
fail.

## Current understanding and evidence

Detailed sanitized observations are preserved in [evidence.md](evidence.md).
They establish that:

- `PASEO_AGENT_ID`, `PASEO_AGENT_CWD`, and `PASEO_CLI` identified an active
  Paseo-hosted Pi session in the repository Local checkout;
- the governed change branch and checkpoint were available, clean, and already
  published;
- OpenSpec preflight returned `context_unresolved` without a Paseo placement
  result;
- the preflight implementation performs OpenSpec context reconciliation before
  its Paseo placement check; and
- the project carried an older installed Kit whose admission CLI lacked the
  documented `--probe` interface, while current canonical Kit source contains
  the probe implementation; and
- a later run of that installed adapter used aggregate `paseo status --json`,
  received degraded daemon details that omitted Pi, and reported every required
  capability unavailable even though the active session was Pi and a separate
  public Paseo status call reported Pi available.

The earlier completed improvement, “Prevent Paseo change mutation in the Local
checkout,” established the applicability probe, Local refusal, and preflight
gate. This observation does not reopen that architecture. It exposes ordering
and diagnostic precedence that can prevent the gate from returning its required
placement result.

## Exploration, ideas, and options

Three bounded options were considered:

1. **Rely on agent inspection of `PASEO_*`.** Rejected because the existing
   tripwire was introduced specifically to avoid relying on agent memory and
   prose compliance.
2. **Report only the OpenSpec context failure.** Rejected because it leaves the
   session in prohibited Local placement and withholds the actionable workspace
   correction.
3. **Evaluate Paseo applicability and placement before terminating on
   change-scoped OpenSpec context diagnostics.** Recommended because it reuses
   the existing probe and placement machinery and changes only diagnostic and
   gate ordering.

## Recommendation and likely value

Run the existing fail-safe Paseo probe before OpenSpec context reconciliation
can end preflight. When a change-mutation request starts in the repository Local
checkout, return the exact Paseo workspace correction first. Preserve the
OpenSpec context failure as secondary diagnostic evidence, but do not report it
as the only blocker.

Add focused regression coverage for the combined condition:

- Paseo evidence is active;
- the current directory is the repository Local checkout;
- an established change branch and checkpoint are available; and
- OpenSpec context resolution would independently fail.

The expected result is a fail-closed Paseo placement outcome with the exact
workspace correction, with the context failure retained as a secondary
limitation rather than replacing placement. When an installed adapter predates
the canonical public-command admission behavior, diagnostics should identify
that installed-Kit drift rather than presenting degraded aggregate status as a
genuine unavailable-provider result. Also cover native operation so the
ordering change does not require Paseo or alter ordinary OpenSpec diagnostics
when the probe reports `not-paseo`.

This is the smallest complete correction because it reorders and composes
existing gates. It adds no new workspace state, registry, service, or admission
model.

## Related proposals and roadmap fit

The completed and archived improvement
`prevent-paseo-change-mutation-in-the-local-checkout` is the direct
predecessor. Its architecture remains applicable; this packet records a newly
observed combined-failure case rather than duplicating its original missing-gate
problem.

No active packet with this slug or an open matching draft pull request was
found. No credible active-roadmap relationship was identified. This should
remain standalone advisory input unless an owning workflow later adopts it.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not redesign Paseo, OpenSpec context discovery, governed Git
lineage, or session transfer. It does not create automatic agent migration,
change daemon behavior, modify project repositories, repair stale Kit
installations, or authorize implementation.

The observations come from one Windows host with Paseo CLI 0.8.0 and
Paseo-hosted Pi sessions. The later admission failure exercised a stale
project-installed Kit, not current canonical admission code; it therefore does
not establish a regression in canonical OSGK. The agent also failed to inspect
explicit `PASEO_*` evidence before acting; this proposal does not claim that
preflight ordering was the sole cause of that judgment error. It claims that
mandatory diagnostics should surface the applicable placement correction and
should not misrepresent stale aggregate-status evidence as provider absence.
