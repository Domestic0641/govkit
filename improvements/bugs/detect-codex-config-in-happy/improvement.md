# Detect Codex configuration when invoked through Happy

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Detect the active Codex model and reasoning level through Happy
- **Classification:** `bug`
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

The Governance Kit configuration helper failed to detect the active Codex
model and reasoning level when a Codex session was run through Happy on a Linux
VPS. The same operating workflow needs a truthful configuration record without
requiring the owner to supply values manually.

## Current understanding and evidence

In the observed Happy session, the environment supplied a Codex thread
identifier but did not supply `CODEX_HOME`. Running the configuration helper in
its normal form returned `missing_codex_home`. Running the same helper with the
active Codex home passed explicitly succeeded and reported `gpt-5.6-sol` with
reasoning level `low`, matching the owner's correction of the current producer
configuration.

The owner reports that direct Codex use on a laptop does not exhibit this
failure. This comparison and the explicit-home result isolate the immediate
failure to home discovery or invocation plumbing in the Happy route; they do
not prove whether Happy or the helper should ultimately own the fix.

## Exploration, ideas, and options

Credible correction points are:

- have the Happy adapter propagate the authoritative Codex home;
- let the helper resolve Codex's supported default home when the variable is
  absent and the active session identity is unambiguous; or
- pass the home explicitly at the Governance Kit invocation boundary.

Any correction should retain the current fail-closed behavior when multiple
homes or sessions are plausible. It should not scan arbitrary user directories
or infer a model or reasoning level from defaults.

## Recommendation and likely value

First define and test one authoritative home-resolution contract for direct
Codex and Happy-launched sessions. Prefer adapter propagation when Happy owns
the missing environment boundary; otherwise add a narrow supported-default
resolution to the helper, with explicit ambiguity failures. Add an integration
case that proves the detected model and reasoning level come from the active
session.

This would remove avoidable owner prompts, prevent incorrect reviewer-profile
selection, and make isolated-agent configuration records truthful across the
Happy VPS route.

## Related proposals and roadmap fit

No active proposal duplicates this defect. The active harness-experiments
proposal is complementary because it covers broader harness portability, but
it does not record or resolve this specific configuration-detection failure.
No active roadmap relationship is established.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

Evidence is limited to one Happy/Linux VPS session plus the owner's comparison
with direct laptop use. Private home paths, thread identifiers, and session
content are intentionally omitted. This packet does not decide component
ownership of the implementation, change Happy or the helper, select a roadmap,
authorize implementation, or grant any push, pull-request, publication, or
deployment effect.
