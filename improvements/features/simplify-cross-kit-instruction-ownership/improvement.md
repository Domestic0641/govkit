# Simplify cross-kit instruction ownership

This is one advisory Improvement Capture packet. Capture grants no roadmap,
change, implementation, acceptance or external authority.

- **Title:** Simplify cross-kit instruction ownership
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active
- **Adoption:** deliberately deferred by the owner
- **Priority:** unassigned; future prioritization remains governed
- **External review baseline:** `36be2cb52ea233d5fc286bd31a3e8a33a58a45b3`
- **External findings:** WR-S1-03 through WR-S1-08
- **Capture date:** 2026-10-06

## Observation and desired outcome

The external Plan Review advisor found generally sound behavior distributed
across too many overlapping instruction owners. Shared workflow rules combined
confirmation, mutation declarations, continuation, response presentation,
writing and resource navigation. The owner could not easily identify where a
rule belonged or distinguish a short always-on rule from workflow mechanics.

The remaining opportunity is a smaller cross-kit instruction architecture:
managed AGENTS supplies always-on behavior; skills own admission/work/scope and
handoffs; Operations owns mechanical mutation/transfer contracts; Documentation
owns durable writing; the rewrite skill owns its method; workflow-rules retains
one concise reusable Continue or stop policy.

## Evidence and recommendation

The owner manually returned an external read-only advisory against the exact
[review checkpoint](https://github.com/Domestic0641/openspec-governance-kit/tree/36be2cb52ea233d5fc286bd31a3e8a33a58a45b3).
The advisor inspected source writing, procedures and consumers. No runtime,
live model, Human Acceptance or telemetry comparison was performed.

| Finding | Preserved recommendation |
| --- | --- |
| WR-S1-03 | Delete duplicated Continuation reminder; shorten Continue or stop and place a deliberate concise summary in AGENTS. Keep automatic mutation-to-review mechanics with their actual workflow owners. |
| WR-S1-04 | Move the detailed common mutation declaration to Operations; preserve workflow-specific values, non-Git effects and authority-versus-evidence distinctions. |
| WR-S1-05 | Separate detailed handoffs from ordinary control-return status. Use a four-line normal AGENTS footer; retain exclusive envelopes with their owners and actual Pi response-placement proof. |
| WR-S1-06 | Move exact owner-waiver scope and prohibitions into managed AGENTS; preserve waived versus passed and local skill consequences. |
| WR-S1-07 | Put universal plain writing in AGENTS, durable writing in Documentation and the sole rewrite algorithm in its skill. Keep workflow-specific rewrite triggers. |
| WR-S1-08 | Delete the shared standards inventory without another table. Route key resources from AGENTS; read other standards at skill/action triggers. |

The [supporting brief](support-brief.md) preserves the advisor's replacement
text, destinations, alternatives, affected consumers and proof consequences so
future governance need not reopen the investigation from chat history. Its
verbatim supplement includes all Scope B wording drafts and the complete
proposed eventual managed AGENTS block; the surrounding rationale remains
separate from those exact quotations.

## Owner decision and boundaries

The owner explicitly directed capture **after** implementing the CGF-specific
Scope A correction and deliberately deferred adoption of this broader batch.
WR-S1-01/02 confirmation consolidation and non-null entry correctness are CGF
work; they are not proposed again by this packet. Scope A was implemented at
`18b916f2b14539cdca290f3384cac024d9f45408`, with evidence freeze `5075f53d`.
Those successor facts do not change the external review baseline.

This packet is **not a CGF completion task or prerequisite**, a roadmap item,
an approved requirement or a new OpenSpec change. Do not keep CGF Task 50.2 open
because this cleanup is deferred. No implementation, model/live testing,
Human Acceptance, telemetry, push, PR, merge, archive or promotion is authorized
by capture. Deferral leaves this single packet active.

Future prioritization, refinement or adoption belongs to normal Improvement
Capture, Roadmap Develop and Change Initiate governance with its exact owner
and authority gates. Revalidate sources and consumers when revisited.

## Options, value and scope

Retaining the current arrangement avoids migration but leaves overlapping rule
owners. Folding the whole cleanup into CGF would expand Item 1 with work that is
independently useful across all workflows. Piecemeal deletion risks losing
unique conditions or leaving broken references. The recommended smallest
complete future batch reconciles the six findings together, without a new
framework, registry, rule engine, state store, service or standards table.

This is a feature classification because the intended result improves reusable
instruction architecture and owner manageability. It does not claim a newly
proven runtime correctness defect. The stale nullable-entry defect was handled
separately in CGF.

## Related work and review

Inspection of active local/canonical proposal identities and open intakes found
no matching packet for this outcome. Existing context-compaction work concerns
host context behavior, not this rule-ownership distribution. The cli-agent-actions
roadmap supplies discovery context but no adoption or new roadmap item. The
external advisor found no new strategic objective necessary; future governance
may select a bounded standalone change only when explicitly authorized.

A context-integrated capture review checked ownership, one active identity,
source attribution, alternatives, minimum sufficiency, privacy, deferral and
non-promotion. This is local fidelity review, not independent assurance or HA.
No private host/session identifiers, credentials, unrelated logs or personal
information are included. Explanatory writing was rewritten around the owner's
problem and future decision; exact finding IDs and proposed conditions were
preserved.
