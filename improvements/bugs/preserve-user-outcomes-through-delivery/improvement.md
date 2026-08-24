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

A second project incident shows a different failure mode through the same
general outcome-preservation gap. A governed diagnostic change promised to
assess competing causes and recommend a solution from evidence. A read-only
setup check found an inconsistent recovery prerequisite before any diagnostic
arm ran. The plan allowed that arm-level `incompatible` result to make the
core implementation, observation, and proof tasks `not applicable`; the task
ledger then appeared complete, and review accepted a next-step recommendation
even though the cause remained unresolved and no tested condition supported a
solution.

This second incident does not show that negative or terminal results are
generally unsuitable completion evidence. It shows one way a technically
honest subordinate stop can be mistaken for satisfaction of a broader change
outcome when the plan, task ledger, evidence labels, review, and acceptance do
not keep those meanings separate.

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

### Possible mitigations suggested by the second incident

The second incident suggests additional ideas worth evaluating if this packet
is adopted. They are hypotheses for design and compatibility review, not
generally recommended Kit requirements:

- Distinguish completion of a diagnostic arm, evidence obligation, or task
  branch from satisfaction of the confirmed change outcome.
- Ask planning to state which negative results are useful terminal outcomes
  and which instead leave the promised outcome unresolved.
- Classify a failed prerequisite as safely repairable in scope,
  authority-blocked, intrinsically incompatible, or genuinely irrelevant
  before using it to mark later work `not applicable`.
- Treat a safely repairable prerequisite as unfinished work unless the owner
  confirms a different bounded outcome.
- Have review map each material terminal result back to the confirmed outcome
  before presenting acceptance or completion.
- Compose these checks with experiment-readiness rules that already separate
  setup qualification, a complete run, and an admissible conclusion, rather
  than defining a second experiment-state model.

These ideas require comparison with existing minimum-sufficiency, evidence,
experiment, review, acceptance, and completion rules. The evidence does not
establish that every negative result needs reopening, that every prerequisite
belongs in scope, or that one fixed terminal-result vocabulary should govern
all changes.

### Converge on intent before protecting it

Protected meaning should begin with a short intent-convergence loop rather than
an agent assertion about unspoken user intent:

1. Preserve the user's original expression as input, not as an automatically
   complete requirement.
2. State the agent's interpretation as an observable outcome: what the user can
   accomplish, the starting state, and the burden that should disappear or
   remain absent.
3. Separate the burden boundary into reproducible work owned by the system,
   irreducible user actions, and explicit non-goals.
4. Present representative examples and counterexamples that test the boundary.
5. Ask the owner to confirm or revise that concise interpretation.
6. Adopt the confirmed statement as the **intent invariant** within protected
   meaning and record its confirmation source.

The invariant is not a claim about private thoughts. It is the owner's
confirmed, observable interpretation of the requested outcome. A typical form
is:

> From `<starting state>`, the user can `<observable result>` through
> `<primary interaction>`. The system owns `<reproducible work>`. The user
> supplies only `<irreducible actions>`, and does not need to `<burden that the
> outcome removes>`.

For the observed incident, an adequate invariant would have said that one
guided command discovers and reconstructs reproducible authentication setup
from an existing working or recoverable fresh host; the user supplies only
explicit approval, attended authentication, institutional decisions, or a
secret unavailable from an approved recovery source.

### Keep the invariant active through every lifecycle gate

Each planning, review, execution, evidence, and acceptance handoff should
record one of three results:

- **preserved:** the outcome and burden boundary remain satisfied;
- **refined:** the owner confirmed an exact revision and affected artifacts,
  proof, and acceptance were updated; or
- **contradicted:** work stops and routes the conflict for an owner decision.

Requirements, architecture, safeguards, and implementation convenience may
refine how the invariant is satisfied but cannot silently override it. Review
should apply a cumulative drift check after successive corrections rather than
assessing each correction only in isolation.

The following are reopening triggers even when component tests and validators
pass:

- the first real workflow encounters an unexpected prerequisite;
- a new manual input describes state the system can observe, derive, or restore;
- a workaround that the outcome intended to remove returns;
- a safeguard transfers reproducible work to the user; or
- acceptance can pass without exercising the confirmed primary interaction.

When triggered, the workflow should treat the observation as possible design
counterevidence before classifying it as an operator task.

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

The packet contains two sanitized failure paths from one project. It omits
private hostnames, routes, credentials, configuration values, personal data,
and unrelated operational history. Capture grants no roadmap adoption,
OpenSpec change, implementation, remote submission, publication, or deployment.
