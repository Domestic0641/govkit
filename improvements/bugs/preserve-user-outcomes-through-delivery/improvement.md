# Preserve user outcomes through delivery

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Preserve user outcomes through delivery
- **Classification:** `bug`
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

A governed change can preserve detailed technical constraints while losing the
user-visible outcome that justified the work. Planning, review, implementation,
and automated evidence may all pass even though the delivered workflow shifts
reproducible setup work back to the user.

The Governance Kit should keep one concise outcome invariant visible and
testable throughout planning, corrections, review, execution, and acceptance.
Safeguards must not silently convert automation into manual configuration.

## Current understanding and evidence

A project change intended to simplify and automate a proven host setup. A late
plan correction correctly added executable reconstruction, bounded privilege,
recovery, rollback, and refusal requirements. Review found the plan stable,
and implementation plus synthetic tests passed.

The first real operator-journey attempt then stopped because a second private
configuration file did not exist. Creating it required the user to discover
and transcribe machine identity, network, installed-client, resolver, recovery,
and evidence details already available from the working host or approved
recovery sources. The mechanism was deterministic and safe, but it did not
satisfy the simplification outcome.

The durable change records show four contributing conditions:

- “reproducible” was interpreted as consuming complete configuration rather
  than discovering and recreating working state;
- private state outside version control was treated as manually supplied state;
- review compared documentation-only setup with broad provisioning but did not
  challenge the bounded self-discovering middle option; and
- synthetic fixtures started after the hardest usability problem had already
  been solved manually.

Detailed sanitized evidence is recorded in `evidence.md`. The evidence comes
from one project and cannot establish prevalence across all Governance Kit
users, but it demonstrates a complete failure path through existing gates.

## Exploration, ideas, and options

Three credible responses were considered:

1. Add more documentation or configuration templates. This preserves the
   burden transfer and does not address the defect.
2. Require broad end-to-end acceptance for every change. This is costly and
   disproportionate for changes without a human workflow.
3. Add proportional outcome-preservation checks and require an early user-path
   proof when the change promises simplification, automation, setup, recovery,
   or reduced operational burden.

The third option is the smallest complete response. It should build on existing
protected meaning, review, evidence, and acceptance concepts rather than add a
parallel lifecycle system.

## Recommendation and likely value

Update the Governance Kit's planning, review, execution, and evidence guidance
to require the following when user workflow or operational burden is material:

- Record one concise **outcome invariant** stating what the user can accomplish
  and which burden must disappear or remain absent.
- Record **irreducible user actions** separately from reproducible work the
  system owns. Approval, authentication, secret entry, and institutional
  decisions may remain user-owned; observable or derivable setup details may
  not silently become user inputs.
- During correction review, compare every new safeguard and ownership boundary
  with the outcome invariant and identify burden transferred to the user.
- Challenge a credible bounded middle option between manual procedure and broad
  automation before declaring a solution the smallest complete result.
- Require an early **operator-journey walking skeleton** when a change promises
  setup, automation, recovery, migration, or simplification. It should begin at
  the real entry point before lower-level components are marked complete.
- Treat synthetic fixtures as component evidence, not sole proof of usability
  or reduced burden.
- Treat the first real-use missing prerequisite as possible design
  counterevidence, not automatically as an operator task.
- Preview acceptance using user-visible outcomes and burden, not only internal
  behavior, artifact completion, security, and validation gates.

This would catch locally coherent solutions that are globally misaligned,
reduce late rework, and make safety constraints easier to evaluate without
weakening them.

## Related proposals and roadmap fit

No active project improvement duplicates this proposal. A project proposal
about production runtime and CLI gaps concerns product capability rather than
Governance Kit lifecycle behavior.

Likely ownership is the Governance Kit because the failure involves reusable
planning, review, evidence, and acceptance procedures. No current project
roadmap relationship is proposed. Adoption and prioritization remain future
Governance Kit decisions.

## Optional supporting material

- Detailed evidence: `evidence.md`
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not recommend weakening security, permission, redaction,
recovery, or refusal requirements. It does not require full live acceptance for
every change or authorize agents to infer secrets, institutional decisions, or
privileged effects.

The packet contains sanitized evidence from one project. It omits private
hostnames, routes, credentials, configuration values, personal data, and
unrelated operational history. Capture grants no roadmap adoption, OpenSpec
change, implementation, remote submission, publication, or deployment.
