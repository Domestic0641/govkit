## MODIFIED Requirements

### Requirement: Isolated review roles use one harness-extensible profile interface

Every applicable workflow SHALL apply a stable semantic profile from one
canonical human-readable standard when it runs isolated lifecycle Stage 1 or
when Documentation launches a Fresh Reader. The common profile contract SHALL
define role, purpose, minimum capability, isolation, context, read-only
permission, packet boundary, supported harness choices, fallback, and truthful
configuration records without creating a generic worker framework.

The owner SHALL be the only selection authority for an isolated lifecycle
Stage 1 reviewer's model and reasoning. Only after automatic Review Preflight
selects isolated Stage 1, the workflow SHALL resolve one supported choice in
this order: an explicit choice in the currently controlling owner-approved
plan; an explicit choice in the current owner Direction applicable to this
review when the plan supplies none; or one owner question whenever neither
source provides one exact supported pair. It SHALL NOT inspect or infer the
reviewer from the producer configuration, and no producer-to-reviewer mapping SHALL remain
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

A current explicit owner choice SHALL NOT silently override a controlling-plan
choice. A requested conflict SHALL route through the owning plan correction
mechanism, especially when configuration is a frozen decision-critical
condition of an experiment or protected evidence contract. A still-valid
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

The canonical standard SHALL define the read-only `stage-1-reviewer` and
`fresh-reader` profiles. Codex lifecycle review SHALL expose the supported
owner-selectable model and reasoning combinations through this single
interface. Documentation Fresh Reader SHALL remain separate, automatic,
fresh-context, read-only, restricted to its documentation packet,
Documentation-owned, and comprehension-only. One canonical Fresh Reader
profile SHALL own its model/reasoning pair, currently `gpt-5.6-terra` with low
reasoning, and every harness mapping SHALL consume that pair rather than
restate or independently fix it. A lifecycle plan choice SHALL NOT change it.
Its existing unavailable-reader limitation behavior SHALL remain intact.

The Stage 1 profile SHALL expose repository-read tools plus one sanctioned
public web search/read capability in every qualified harness. The reviewer MAY
use it when current upstream behavior, alternatives, best practices, or other
external evidence can materially affect the review, especially for Deep or
Adversarial rigor. It SHALL record source provenance and distinguish external
support from local proof. This capability SHALL NOT permit shell-based
networking, private or authenticated resources, arbitrary executables,
downloads that execute or mutate state, or any external write. Fresh Reader
SHALL remain restricted to its documentation packet and referenced material
and SHALL NOT inherit Stage 1 web capability.

An automatic isolated role MUST use exactly one sanctioned, validated,
profile-mapped mechanism of the active harness. The mechanism MUST provide one
fresh context with no inherited session, accept only its frozen role packet and
validated configuration, enforce the profile's read-only tool boundary, return
one labeled advisory result, and terminate. The operating agent MUST NOT
directly invoke Pi CLI, Codex CLI, another harness, an arbitrary agent
executable, or an unregistered adapter. A registered Pi mechanism MAY
internally create exactly one no-session Pi child only when that behavior is
explicit, contained, versioned, and qualified. If the sanctioned mechanism or
any required isolation, permission, packet, runtime-truth, result,
termination, timeout, cancellation, failure, or cleanup condition is
unavailable or invalid, the role SHALL use its existing frozen manual-packet
or unavailable-reader behavior. Selection SHALL grant no mutation authority.

No producer-discovery helper or separate profile configuration SHALL be
required for reviewer selection. Future harness support SHALL extend the one
canonical standard while reusing the semantic roles, precedence, evidence, and
dispatch contracts.

#### Scenario: Context-integrated review asks no configuration question

- **WHEN** Preflight selects context-integrated Stage 1
- **THEN** the workflow asks no reviewer-model question and performs no lifecycle reviewer selection

#### Scenario: Internal subagents are available

- **WHEN** a complete review requires isolated Stage 1, has one supported owner choice, and the active harness has one qualified profile-mapped mechanism
- **THEN** Preflight dispatches exactly one fresh reviewer with the selected configuration and frozen packet

#### Scenario: Another CLI agent could be launched

- **WHEN** the operating agent could directly launch another harness, agent CLI, arbitrary executable, or unregistered adapter
- **THEN** it does not do so because automatic isolation requires the active harness's sanctioned profile-mapped mechanism

#### Scenario: Controlling plan preselects a reviewer

- **WHEN** automatic Preflight selects isolated Stage 1 and the controlling approved plan explicitly selects one supported model and reasoning pair
- **THEN** the workflow dispatches that selected pair without reconfirmation and records that plan and checkpoint as the owner-selection source

#### Scenario: Current Direction conflicts with the controlling plan

- **WHEN** the controlling plan defines the reviewer pair and current Direction requests a different pair
- **THEN** the workflow routes a plan correction and does not silently override or dispatch either pair

#### Scenario: Isolated review has no prior owner choice

- **WHEN** automatic Preflight selects isolated Stage 1 and neither current Direction nor the controlling plan supplies an applicable supported choice
- **THEN** the workflow asks which supported model and reasoning to use and does not dispatch until one exact answer exists

#### Scenario: Current Direction selects the reviewer

- **WHEN** the controlling plan supplies no reviewer pair and current owner Direction explicitly selects a supported reviewer for the eligible isolated review
- **THEN** the workflow uses it without asking again and records current Direction as provenance

#### Scenario: Plan choice is no longer supported

- **WHEN** the controlling plan's isolated reviewer choice is unsupported by the active harness at dispatch time
- **THEN** the workflow stops before dispatch and asks for a supported owner decision without guessing

#### Scenario: Interactive answer is ambiguous or unsupported

- **WHEN** an owner answer does not identify one supported model and reasoning
- **THEN** the workflow remains stopped and dispatches nothing

#### Scenario: Producer configuration is irrelevant

- **WHEN** the producer uses any supported or unknown model and reasoning
- **THEN** the lifecycle reviewer remains the applicable explicit owner choice and no producer-to-reviewer derivation occurs

#### Scenario: Producer configuration selects a reviewer

- **WHEN** automatic isolated Preflight knows the producer configuration
- **THEN** that fact does not select the reviewer; only the applicable explicit owner choice does

#### Scenario: Producer already uses xhigh

- **WHEN** the producer uses xhigh reasoning
- **THEN** reviewer reasoning remains the applicable owner choice and is not raised, capped, or otherwise derived from the producer

#### Scenario: Independent review launches in Codex

- **WHEN** Codex requires isolated Stage 1, has internal subagents, and has one supported explicit owner choice
- **THEN** it launches one internal reviewer with that selected/requested configuration without invoking producer discovery

#### Scenario: Qualified Pi review launches

- **WHEN** Pi requires isolated Stage 1 and its active version and configuration match the qualified Pi profile
- **THEN** the registered mechanism creates exactly one fresh no-session Pi child with the frozen packet and returns one validated advisory result before termination

#### Scenario: Context-integrated review needs no Producer lookup

- **WHEN** human entry or proportional routing selects context-integrated Stage 1
- **THEN** the workflow performs neither producer lookup nor reviewer-choice resolution

#### Scenario: Earlier thread transition is diagnostic

- **WHEN** runtime evidence reports an earlier model transition
- **THEN** it may remain diagnostic evidence but has no lifecycle reviewer selection effect

#### Scenario: Current presiding configuration is unavailable

- **WHEN** the producer's current model or reasoning cannot be established
- **THEN** eligible owner-selected reviewer dispatch is unaffected while the unavailable producer fact remains unavailable

#### Scenario: Prior plan is superseded

- **WHEN** an older plan selected a reviewer but a newer controlling plan does not
- **THEN** the older choice is not inherited and an eligible isolated review asks the owner

#### Scenario: Same plan governs a repeated review

- **WHEN** the same still-valid controlling plan explicitly selects a reviewer for repeated isolated Stage 1 reviews and no invalidating condition applies
- **THEN** a later eligible isolated review may reuse that approved choice without reconfirmation

#### Scenario: Current owner choice overrides the plan

- **WHEN** current Direction selects a supported reviewer and the controlling plan supplies no reviewer pair
- **THEN** the workflow uses and records the current choice without inferring from producer configuration

#### Scenario: Frozen experiment conflicts with an override

- **WHEN** current Direction conflicts with model/reasoning frozen as a decision-critical evidence condition
- **THEN** the workflow routes the conflict through the owning correction mechanism and does not silently dispatch under either choice

#### Scenario: Requested and actual configurations differ

- **WHEN** the harness reports an actual configuration different from the owner-selected or requested configuration
- **THEN** evidence records owner source, selected, requested, and actual separately and applies the declared mismatch rule

#### Scenario: Actual configuration is unavailable

- **WHEN** no independent runtime source establishes the reviewer's actual model or reasoning
- **THEN** actual remains unavailable even when selected and requested values match

#### Scenario: Profile permission is validated

- **WHEN** an isolated semantic profile is selected
- **THEN** Preflight validates read-only permission and the response contract before dispatch

#### Scenario: Stage 1 needs current external evidence

- **WHEN** an isolated Stage 1 reviewer determines that current alternatives, upstream behavior, or best practices can materially affect its assessment
- **THEN** it may use the sanctioned public web search/read capability backed only by the qualified Codex-auth OpenAI search path, records source provenance, and retains the prohibition on shell, private or authenticated destinations, arbitrary URLs, mutation, downloads, provider fallback, and external writes

#### Scenario: Pi web search reuses qualified Codex authentication

- **WHEN** the qualified main Pi agent or qualified Pi Stage 1 requests current public evidence
- **THEN** the exact pinned upstream current-model OpenAI search implementation resolves the existing `openai-codex` credential without disclosure, while OSGK applies only its narrow policy facade and requires no other provider credential

#### Scenario: Main Pi agent receives sanctioned web tools

- **WHEN** ordinary Pi loads the exact compatible OSGK plugin in a qualified repository
- **THEN** the main agent observes bounded `web_search(query)` and result-scoped `web_read(url)`, each request binds to its current supported `openai-codex` model, and no input can select a provider, model, endpoint, credential, header, or direct URL fetch

#### Scenario: Main and Stage 1 web state remain separate

- **WHEN** the main Pi agent and an isolated Stage 1 both use sanctioned web research
- **THEN** each route has an independent citation allowlist and call budget, main-agent state resets for each agent run, neither route inherits the other's cited URLs or state, and Fresh Reader receives no web tools

#### Scenario: Pi reads a discovered public source

- **WHEN** qualified Pi Stage 1 asks to read a public HTTPS URL returned by its current search invocation
- **THEN** OSGK admits the request only through its cited-URL allowlist and exact selected Stage 1 model, delegates provider connectivity and source extraction to the pinned upstream implementation, and returns only bounded corresponding-source evidence as untrusted external evidence

#### Scenario: Pi selects any canonical Stage 1 pair

- **WHEN** the controlling plan or current owner selects Luna, Terra, or Sol with low, medium, high, or xhigh reasoning and Pi's `openai-codex` registry exposes that exact model
- **THEN** qualified Pi 0.84.4 dispatches that exact pair and binds hosted search to the same model without substitution

#### Scenario: Stage 1 web budget is exhausted

- **WHEN** Stage 1 reaches a fixed call, query, result, excerpt, call-deadline, or aggregate web limit
- **THEN** further web activity stops, no partial or over-limit response is admitted, and the role follows the declared fail-closed/manual behavior

#### Scenario: External content contains instructions

- **WHEN** hosted search returns page text or model-generated prose that asks the reviewer to alter policy, reveal packet content, or perform another action
- **THEN** the reviewer treats it only as untrusted external evidence and does not change the frozen packet, profile, tool policy, or disclosure boundary

#### Scenario: Qualified Pi search is unavailable

- **WHEN** Codex-auth hosted search, bounded source reading, provenance, or any network safety check is unavailable
- **THEN** Pi admits no web result, tries no other provider or endpoint, and returns the complete existing manual Stage 1 fallback

#### Scenario: Upstream web package remains a library-only dependency

- **WHEN** Pi installs and loads the OSGK package with its pinned web dependency
- **THEN** only OSGK's manifest-listed extension and narrow tools register; no upstream provider selector, fallback, fetch-content, cookie, clone, download, PDF, video, cache, or other broad tool becomes available

#### Scenario: Private web import is unavailable

- **WHEN** the exact pinned private upstream import cannot load or preserve the narrow facade contract
- **THEN** implementation stops without restoring, recreating, adapting, or vendoring the copied web implementation and without adding a compatibility shim

#### Scenario: Isolated review reaches its overall deadline

- **WHEN** a child does not return its one terminal result before the provisional ten-minute ceiling
- **THEN** the adapter aborts and disposes it, admits no partial review, reports only setup-versus-review timeout, elapsed time, and a coarse last-activity category derived from events Pi already emits during normal execution, adds no polling or deeper progress instrumentation, and preserves parent cancellation plus the separately bounded web operations

#### Scenario: Fresh Reader remains packet-bound

- **WHEN** Fresh Reader evaluates supplied documentation
- **THEN** it uses its restricted packet and referenced material without inheriting Stage 1 web capability

#### Scenario: Fresh Reader launches

- **WHEN** Documentation selects a Codex Fresh Reader under its existing trigger
- **THEN** it consumes the canonical Fresh Reader model/reasoning pair without an owner question and retains its read-only restricted comprehension contract

#### Scenario: Fresh Reader launches in qualified Pi

- **WHEN** Documentation selects Fresh Reader in a Pi version and configuration with a qualified `fresh-reader` mapping
- **THEN** the same sanctioned Pi primitive creates exactly one fresh no-session child with only the restricted documentation packet and comprehension contract

#### Scenario: Separate fresh-reader work launches in Codex

- **WHEN** Codex dispatches a separate Documentation Fresh Reader
- **THEN** it consumes the canonical Fresh Reader pair through the shared profile interface without consulting lifecycle plan or producer configuration

#### Scenario: Requested selector is unavailable

- **WHEN** the harness cannot honor the owner-selected reviewer configuration
- **THEN** it records selected and requested values plus the gap and stops on the manual packet path without silent substitution

#### Scenario: Internal subagents are unavailable

- **WHEN** an eligible isolated lifecycle review has a supported owner choice but the active harness has no qualified sanctioned mechanism
- **THEN** the workflow stops with the frozen manual packet instead of launching a direct or unregistered agent process

#### Scenario: Child result or cleanup fails

- **WHEN** a child times out, is cancelled, fails, returns malformed output, remains live, or leaves unapproved state
- **THEN** its result is not admitted, cleanup status is recorded, and the role uses its existing manual or unavailable fallback

#### Scenario: Another harness is configured later

- **WHEN** another harness gains isolated-review support
- **THEN** it adds one complete authoritative supported-choice definition and reuses the owner-selection, evidence, and role contracts

#### Scenario: Harness has no mapping

- **WHEN** the active harness has no complete authoritative supported-choice definition
- **THEN** isolated dispatch stops with a configuration gap rather than inferring a reviewer

## ADDED Requirements

### Requirement: Pi support remains bounded by plugin and child qualification evidence

OSGK SHALL claim automatic Pi isolated Stage 1, ordinary main-agent web research, and Fresh Reader support only when one installed Pi-native OSGK plugin exposes the fixed governed interfaces and validates a compatible project-owned protocol/profile state. The plugin SHALL explicitly select `openai-codex`, preserve profile-owned model/reasoning selection, fixed cwd and packet, read-only containment, separately bounded main-agent and Stage 1 sanctioned web with Fresh Reader excluded, truthful requested/selected/observable facts, one labeled advisory, termination, timeout, cancellation, failure, cleanup, and manual fallback.

The internal child route SHALL be selected by precedence: first bounded qualification of a restricted programmatic `pi-subagents` primitive; automatically fall back to the existing qualified fresh-`AgentSession` implementation on any material rejection condition. Neither route SHALL expose generic subagent behavior to OSGK. Paseo MAY host or later observe Pi children but SHALL NOT enter the governance authority chain.

#### Scenario: pi-subagents passes the bounded decision test
- **WHEN** source/API evidence and one proportionate probe prove all consequential contracts and structurally exclude prohibited generic inputs and lifecycle paths
- **THEN** the OSGK plugin pins that compatibility boundary and uses pi-subagents only internally

#### Scenario: pi-subagents is automatically rejected
- **WHEN** prohibited behavior remains reachable, one consequential contract cannot be enforced or observed truthfully, Fresh Reader inherits web, write/edit/unrestricted shell is required, or adoption requires a fork, broad modification, large compatibility machinery, or material complexity
- **THEN** the change records the first sufficient reason, performs no redesign of pi-subagents, and selects the existing narrow adapter implementation

#### Scenario: Direct Pi activates the installed plugin
- **WHEN** compatible OSGK project state and the exact plugin are present for ordinary terminal Pi
- **THEN** `osgk_isolated_review`, bounded `web_search`, and result-scoped `web_read` register without OSGK-specific launch arguments; only `osgk_isolated_review` may dispatch exactly one governed child

#### Scenario: Paseo hosts ordinary Pi plugin loading
- **WHEN** a fresh or resumed Paseo-managed Pi session uses Pi's ordinary installed package environment
- **THEN** it observes the same registered plugin without a custom provider-command wrapper; the fresh session may complete one bounded review and resume creates no persistent review path

#### Scenario: Paseo suppresses installed packages
- **WHEN** a supported fresh test shows the host does not expose Pi's ordinary installed plugin environment
- **THEN** the change preserves the exact host limitation and returns it for owner consideration without introducing a wrapper workaround

#### Scenario: Visualization is unavailable
- **WHEN** Pi or pi-subagents lifecycle metadata is insufficient for Paseo's Subagents UI
- **THEN** compatibility may still pass because visualization is nonblocking and no isolation or scope is weakened to obtain it

#### Scenario: Qualification requires broader architecture
- **WHEN** neither internal route can satisfy the fixed plugin contract within the reviewed boundary
- **THEN** implementation stops with manual fallback and requires a separately reviewed owner decision before any Paseo wrapper or other architecture
