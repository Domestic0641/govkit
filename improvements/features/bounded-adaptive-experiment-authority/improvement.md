# Bounded adaptive experiment authority

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, experiment, or other lifecycle authority.

- **Title:** Allow bounded adaptive experiment execution
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Governed experiments and troubleshooting can require several attempts before
they produce usable evidence. When an owner asks for another attempt after a
technical failure, the current workflow can route each retry through Change
Update and Plan Review even though the experiment's decision question,
evidence meaning, permissions, risks, and intended outcome remain unchanged.
This adds ceremony and interrupts evidence-bearing work that the owner already
approved pursuing to a bounded conclusion.

The desired outcome is for an approved experiment to include a small adaptive
execution envelope. Within that envelope, execution can diagnose one technical
failure, correct the apparatus, and run one successor generation without a
plan update. Further retries require explicit human approval. Every attempt,
observation, limitation, and resulting decision remains attributable in the
owning evidence record.

This applies both to purpose-built experiments and to governed troubleshooting
whose observations establish whether governed functionality can satisfy an
operational requirement. For example, diagnosing whether an ETL workflow can
operate over a VPN may be evidence-bearing governed work when it affects an
active change, accepted claim, or acceptance decision. Ordinary use of an
already accepted capability remains an operation under its project-owned
contract.

## Current understanding and evidence

The Governance Kit already distinguishes ordinary implementation detail from
a material plan correction. It also permits successor generations without a
new owner decision when a reviewed plan predefines eligible failures, repairs,
repeated checks, limits, and invariants. Change Execute can apply a bounded
implementation correction when it preserves the stable plan and existing
authority covers it.

Recent Git-operations CLI experimentation nevertheless required repeated
Change Update and Plan Review cycles around invalid generations, technical
recovery, and successor attempts. The experiment plan used narrow, enumerated
recovery conditions, so failures or repairs outside those exact predictions
were treated as plan-changing even when the practical question remained the
same. This demonstrates a usability gap between finite recovery safety and the
natural result-driven course of technical experimentation.

The owner also reports the same pattern while troubleshooting VPN-dependent
ETL operation in another governed project. That project evidence is not copied
here and its exact lifecycle state has not been independently inspected. The
report still supports the cross-project concern that governed evidence work
needs continuity and a durable record without treating every technical attempt
as a new outcome.

The existing archived experiment-readiness work is related but not a
duplicate. It primarily protects apparatus qualification, immutable generation
results, evidence admission, and finite recovery. This proposal focuses on the
authority and lifecycle boundary for adaptive work inside an already approved
experiment.

## Exploration, ideas, and options

- Requiring every unpredicted retry to update and rereview the plan maximizes
  advance specification but interrupts low-risk diagnosis and encourages plans
  to predict technical failures they cannot know yet.
- Allowing unlimited retries until the agent considers the experiment complete
  is too broad. It can conceal sunk-cost escalation, repeated external effects,
  or result-driven redesign.
- Approving only one exact attempt is simple but does not match the normal
  learning loop of technical investigation.
- A finite adaptive mandate balances continuity and control: approve the
  decision question, invariants, total limits, evidence obligations, and one
  technical-failure successor; require a human decision before any later
  successor.

The authority boundary should distinguish technical observations from outcome
observations. A technical failure may justify a bounded apparatus correction.
An observed treatment result must not be used to change the hypothesis,
subjects, scoring, or interpretation and then be presented as confirmatory
evidence. Such a change creates exploratory learning or a newly qualified
experiment and requires a reviewed decision.

## Recommendation and likely value

Define a bounded adaptive experiment mandate that a reviewed plan can grant as
one coherent execution authority:

1. Freeze the practical decision, claim or hypothesis, evidence meanings,
   scoring and comparison rules, permissions, safety and privacy constraints,
   external effects, total effort limit, and stop conditions.
2. Authorize the initial generation and exactly one successor generation for a
   technical or apparatus failure. The successor receives a new identity,
   preserves the failed attempt unchanged, repairs only the technical cause,
   and repeats every affected readiness check.
3. Allow execution to diagnose and select the smallest repair needed for that
   one successor without enumerating every possible technical failure in the
   plan, provided all frozen decisions and limits remain unchanged.
4. Require explicit human approval before a second successor or any later
   retry. Record why the existing recovery budget was insufficient, the exact
   additional authority, and any revised total limit before proceeding.
5. Require Plan Review and Change Update when learning changes protected
   meaning, including the decision question, hypothesis, outcome measure,
   subjects, scoring, material risk, permissions, external effects, or approved
   effort boundary.
6. Preserve each attempt, technical condition or repair, observations,
   limitations, evidence classification, decisions, remaining uncertainty,
   stop reason, and retry authority in the lifecycle's existing `evidence.md`
   and decision records. Do not create a universal experiment database.
7. Keep evidence-bearing troubleshooting related to an active governed claim
   in its current governed frame. Do not force ordinary use of an accepted
   capability into a development lifecycle solely because it produces logs or
   requires operational retries.

This should let an approved experiment develop to an honest conclusion through
one foreseeable recovery without repeated planning ceremony. The hard human
gate after that successor limits sunk-cost escalation and preserves owner
control. Explicit records should make later review and operational decisions
more reliable.

## Related proposals and roadmap fit

The archived
[`experiment-readiness-and-resilience`](../../archive/2026-08-20-experiment-readiness-and-resilience/improvement.md)
proposal and its accepted implementation own experiment integrity, readiness,
exclusive terminal states, and finite recovery. This proposal would refine how
that recovery authority is granted and routed rather than weakening those
controls.

The archived
[`enhanced-project-exploration`](../../archive/2026-08-20-enhanced-project-exploration/improvement.md)
proposal owns hypothesis development, evidence meaning, experiment selection,
and proportional stopping. Its separation of exploratory and confirmatory
evidence remains intact.

No active proposal duplicates this authority and lifecycle opportunity. No
active roadmap currently applies. Adoption requires separately authorized
Roadmap Develop or Change Initiate work.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references:
  - [Research and decisions](../../../.openspec-kit/standards/research-and-decisions.md)
  - [Testing and evidence](../../../.openspec-kit/standards/testing-and-evidence.md)
  - [Change Execute](../../../.agents/skills/osgk-change-execute/SKILL.md)

## Boundaries and limitations

- Do not authorize more than one successor generation without a new explicit
  human decision.
- Do not repair or reinterpret a completed, invalid, or safety-failed
  generation in place.
- Do not let an apparatus repair change frozen evidence meaning, material risk,
  permissions, external effects, or the approved total effort boundary.
- Do not classify result-driven redesign as technical recovery.
- Do not require every operational retry to enter Governance merely because it
  concerns a capability that was once governed. Use the active claim, intended
  effect, and accepted operational contract to determine the boundary.
- Do not expose private infrastructure, credentials, repository details,
  personal information, or raw VPN and ETL diagnostics in reusable Kit
  records.
- This packet grants no roadmap adoption, Governance Kit edit, experiment run,
  project mutation, acceptance, publication, push, or external effect.
