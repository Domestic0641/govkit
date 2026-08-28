## MODIFIED Requirements

### Requirement: Isolated review roles use one harness-extensible profile interface

Every applicable workflow SHALL select a stable semantic profile from one
declarative configuration surface when it runs isolated lifecycle Stage 1 or
when Documentation launches a Fresh Reader. The common profile contract SHALL
define role, purpose, minimum capability, isolation, context, read-only
permission, packet boundary, supported harness choices, fallback, and truthful
configuration records without creating a generic worker framework.

The owner SHALL be the only selection authority for an isolated lifecycle
Stage 1 reviewer's model and reasoning. Only after automatic Review Preflight
selects isolated Stage 1, the workflow SHALL resolve one supported choice in
this order: an explicit choice in the current owner Direction applicable to
this review; an explicit choice in the currently controlling owner-approved
plan; or one owner question. It SHALL NOT inspect or infer the reviewer from
the producer configuration, and no producer-to-reviewer mapping SHALL remain
active or available as fallback selection behavior. Human and
context-integrated Stage 1 SHALL NOT ask for reviewer configuration.

A complete plan MAY contain an optional owner-readable model and reasoning
choice scoped only to isolated lifecycle Stage 1. The choice SHALL be
validated against the active harness's supported choices before the plan is
stable and again before dispatch. Its authority SHALL last only while that
plan and checkpoint control the reviewed work. It SHALL NOT be inherited from
a superseded plan, archived or unrelated change, earlier review target,
producer configuration, or Fresh Reader configuration. A missing choice SHALL
mean ask the owner if isolation is later selected, not choose a default.

A current explicit owner choice SHALL normally override a controlling-plan
choice and the workflow SHALL record the override. If the configuration is a
frozen decision-critical condition of an experiment or protected evidence
contract, the workflow SHALL route the conflict through the owning plan or
evidence correction mechanism instead of silently overriding it. A still-valid
plan choice MAY apply to repeated eligible isolated reviews governed by the
same plan unless the plan limits its lifetime, a later exact owner instruction
replaces it, harness support changes, or decision-critical comparability makes
it invalid.

For every isolated lifecycle reviewer, the record SHALL distinguish owner
selection source, selected model/reasoning, requested model/reasoning sent to
the harness, and actual model/reasoning independently reported or observed.
Plan provenance SHALL include the controlling plan and checkpoint. A plan or
owner choice SHALL NOT establish actual runtime identity; unavailable actual
values SHALL remain unavailable. An ambiguous or unsupported owner answer, an
unsupported controlling-plan choice, or an unhonorable request SHALL stop
before dispatch without guessing or silent substitution.

The initial configuration SHALL define the read-only `stage-1-reviewer` and
`fresh-reader` profiles. Codex lifecycle review SHALL expose the supported
owner-selectable model and reasoning combinations through this single
interface. Documentation Fresh Reader SHALL remain separate, automatic,
fresh-context, read-only, restricted to its documentation packet,
Documentation-owned, and comprehension-only. It SHALL request
`gpt-5.6-terra` with medium reasoning without asking the owner, and a lifecycle
plan choice SHALL NOT change it. Its existing unavailable-reader limitation
behavior SHALL remain intact.

An automatic isolated reviewer MUST be exactly one terminal, read-only internal
subagent of the active harness. The workflow MUST NOT launch another harness,
CLI agent, or external session. If internal dispatch is unavailable, it SHALL
stop with the frozen manual packet. The reviewer SHALL write nothing and SHALL
return only its labeled advisory packet. Selection SHALL grant no mutation
authority.

The current-configuration helper MAY remain available for independently useful
runtime evidence, experiment qualification, and diagnostics, but lifecycle
reviewer selection SHALL NOT call or depend on it. Future harness support SHALL
add one complete authoritative supported-choice definition while reusing the
semantic roles, precedence, evidence, and dispatch contracts.

#### Scenario: Context-integrated review asks no configuration question

- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** the workflow asks no reviewer-model question and performs no
  lifecycle reviewer selection

#### Scenario: Internal subagents are available

- **WHEN** a complete review requires isolated Stage 1, has one supported
  owner choice, and the active harness supports internal subagents
- **THEN** Preflight dispatches exactly one internal reviewer with the selected
  configuration and frozen packet

#### Scenario: Another CLI agent could be launched

- **WHEN** the active harness could launch another harness or agent CLI for
  independent review
- **THEN** it does not do so because automatic isolation requires an internal
  subagent

#### Scenario: Controlling plan preselects a reviewer

- **WHEN** automatic Preflight selects isolated Stage 1 and the controlling
  approved plan explicitly selects supported Terra medium
- **THEN** the workflow dispatches Terra medium without reconfirmation and
  records that plan and checkpoint as the owner-selection source

#### Scenario: Isolated review has no prior owner choice

- **WHEN** automatic Preflight selects isolated Stage 1 and neither current
  Direction nor the controlling plan supplies an applicable supported choice
- **THEN** the workflow asks which supported model and reasoning to use and
  does not dispatch until one exact answer exists

#### Scenario: Current Direction selects the reviewer

- **WHEN** current owner Direction explicitly selects a supported reviewer for
  the eligible isolated review
- **THEN** the workflow uses it without asking again and records current
  Direction as provenance

#### Scenario: Plan choice is no longer supported

- **WHEN** the controlling plan's isolated reviewer choice is unsupported by
  the active harness at dispatch time
- **THEN** the workflow stops before dispatch and asks for a supported owner
  decision without guessing

#### Scenario: Interactive answer is ambiguous or unsupported

- **WHEN** an owner answer does not identify one supported model and reasoning
- **THEN** the workflow remains stopped and dispatches nothing

#### Scenario: Producer configuration is irrelevant

- **WHEN** the producer uses any supported or unknown model and reasoning
- **THEN** the lifecycle reviewer remains the applicable explicit owner choice
  and no producer-to-reviewer derivation occurs

#### Scenario: Producer configuration selects a reviewer

- **WHEN** automatic isolated Preflight knows the producer configuration
- **THEN** that fact does not select the reviewer; only the applicable explicit
  owner choice does

#### Scenario: Producer already uses xhigh

- **WHEN** the producer uses xhigh reasoning
- **THEN** reviewer reasoning remains the applicable owner choice and is not
  raised, capped, or otherwise derived from the producer

#### Scenario: Independent review launches in Codex

- **WHEN** Codex requires isolated Stage 1, has internal subagents, and has one
  supported explicit owner choice
- **THEN** it launches one internal reviewer with that selected/requested
  configuration without invoking producer discovery

#### Scenario: Context-integrated review needs no Producer lookup

- **WHEN** human entry or proportional routing selects context-integrated
  Stage 1
- **THEN** the workflow performs neither producer lookup nor reviewer-choice
  resolution

#### Scenario: Earlier thread transition is diagnostic

- **WHEN** runtime evidence reports an earlier model transition
- **THEN** it may remain diagnostic evidence but has no lifecycle reviewer
  selection effect

#### Scenario: Current presiding configuration is unavailable

- **WHEN** the producer's current model or reasoning cannot be established
- **THEN** eligible owner-selected reviewer dispatch is unaffected while the
  unavailable producer fact remains unavailable

#### Scenario: Prior plan is superseded

- **WHEN** an older plan selected a reviewer but a newer controlling plan does
  not
- **THEN** the older choice is not inherited and an eligible isolated review
  asks the owner

#### Scenario: Same plan governs a repeated review

- **WHEN** the same still-valid controlling plan explicitly selects a reviewer
  for repeated isolated Stage 1 reviews and no invalidating condition applies
- **THEN** a later eligible isolated review may reuse that approved choice
  without reconfirmation

#### Scenario: Current owner choice overrides the plan

- **WHEN** current Direction selects a different supported reviewer and no
  frozen evidence contract prevents the change
- **THEN** the workflow uses and records the current choice as an override

#### Scenario: Frozen experiment conflicts with an override

- **WHEN** current Direction conflicts with model/reasoning frozen as a
  decision-critical evidence condition
- **THEN** the workflow routes the conflict through the owning correction
  mechanism and does not silently dispatch under either choice

#### Scenario: Requested and actual configurations differ

- **WHEN** the harness reports an actual configuration different from the
  owner-selected or requested configuration
- **THEN** evidence records owner source, selected, requested, and actual
  separately and applies the declared mismatch rule

#### Scenario: Actual configuration is unavailable

- **WHEN** no independent runtime source establishes the reviewer's actual
  model or reasoning
- **THEN** actual remains unavailable even when selected and requested values
  match

#### Scenario: Profile permission is validated

- **WHEN** an isolated semantic profile is selected
- **THEN** Preflight validates read-only permission and the response contract
  before dispatch

#### Scenario: Fresh Reader launches

- **WHEN** Documentation selects a Codex Fresh Reader under its existing
  trigger
- **THEN** it requests `gpt-5.6-terra` medium without an owner question and
  retains its read-only restricted comprehension contract

#### Scenario: Separate fresh-reader work launches in Codex

- **WHEN** Codex dispatches a separate Documentation Fresh Reader
- **THEN** it requests Terra medium through the shared profile interface
  without consulting lifecycle plan or producer configuration

#### Scenario: Requested selector is unavailable

- **WHEN** the harness cannot honor the owner-selected reviewer configuration
- **THEN** it records selected and requested values plus the gap and stops on
  the manual packet path without silent substitution

#### Scenario: Internal subagents are unavailable

- **WHEN** an eligible isolated lifecycle review has a supported owner choice
  but the active harness cannot dispatch an internal subagent
- **THEN** the workflow stops with the frozen manual packet instead of
  launching another harness or agent CLI

#### Scenario: Another harness is configured later

- **WHEN** another harness gains isolated-review support
- **THEN** it adds one complete authoritative supported-choice definition and
  reuses the owner-selection, evidence, and role contracts

#### Scenario: Harness has no mapping

- **WHEN** the active harness has no complete authoritative supported-choice
  definition
- **THEN** isolated dispatch stops with a configuration gap rather than
  inferring a reviewer
