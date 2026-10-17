# Agent action framework reference

The OSGK agent action framework assembles instructions from their canonical sources,
selects actions using observed facts and reports immediate results.

It provides shared machinery for command routing, facts, rule inclusion, rendering, source integrity, typed results and effect reporting.

The current implementation has one operational command family, `governance.confirm-frame`, with three actions. The shared mechanisms are designed to be reusable without creating a second action engine or assuming that Governance-specific semantics apply to every future command.

This is a maintainer reference.

For the particular working-mode confirmation behavior, including Pi delivery timing, mode/frame qualification and OSGK custom entries in Pi session history, read [Working mode confirmation](governance-confirmation.md).

For an owner's first-use instructions, read [Getting Started](getting-started.md).

## Framework overview

An action invocation follows this general structure:

**Command → observations → route → selected action → instructions and immediate result**

The responsibilities are separated.

| Component | Responsibility |
|---|---|
| Command | Defines operations, required observations, routing predicates and action selection. |
| Action definition | Declares the procedure, requested facts, rule sources and action-specific options. |
| Procedure | Contains the instructions the agent should follow for the selected action. |
| Fact collectors | Produce bounded observations from current source, repository or applicable Pi context. |
| Rule sources | Supply canonical policy sections as included text or references. |
| Renderer | Produces a readable, structured presentation of selected instructions and results. |
| Effect catalog | Identifies possible mechanical effects and provides the vocabulary for reporting outcomes. |
| Source integrity | Validates and binds applicable action, command, procedure, rule and helper sources. |
| Host adapter | When available, connects an action invocation with supported host/session context and recording. |

The command and action sources determine what is served.

A generated review page, CLI catalog or prior observation does not independently define permission or override those sources.

## Current source layout

The principal reusable framework modules are under:

`.openspec-kit/lib/agent-action-runtime/`

Current responsibilities include:

| Source | Responsibility |
|---|---|
| `action.mjs` | Load and serve action sources; establish their applicable source identity. |
| `routes.mjs` | Evaluate the command's declared routing behavior. |
| `facts.mjs` | Collect and reuse bounded invocation observations. |
| `template.mjs` | Resolve source-owned procedures and canonical rules. |
| `render.mjs` | Format instructions and structured results. |
| `contracts.mjs` | Validate machine-readable input, record and result contracts. |
| `interfaces.mjs` | Support qualified transport and input-refusal interfaces. |
| `session.mjs` | Qualify the current implementation's Pi session context. |
| `working-session.mjs` | Handle Governance-family use of prior Pi session records. |
| `targets.mjs` | Provide target-related observation and validation for the current Governance family. |
| `governance-family.mjs` | Render the Governance family's selected state and instructions. |

Not every module is completely family-independent.

In particular, working-state semantics, target eligibility, mode validation and Pi session-history reuse belong to the existing Governance implementation.

Future action families should reuse general mechanisms where suitable rather than treating those Governance-specific behaviors as compulsory features of the framework.

## Command definition and routing

The current Governance command is defined in:

`.openspec-kit/config/agent-actions/governance/command.mjs`

The command definition owns its supported operations and ordered routing entries.

Each entry supplies:
- A route identity.
- An explanation of the route.
- An executable condition or predicate.
- The selected action.

The same route definitions support execution and owner-inspectable projections.

There is no independently maintained YAML family index or second routing registry.

A file's presence in an action folder does not enroll it as an action. The command's finite destinations establish membership, and the loader validates the corresponding sources.

### Current Governance routing example

| Observed condition | Selected result |
|---|---|
| Retrieval without usable current context | `governance.establish-frame` |
| Retrieval with qualified usable state | `governance.continue-frame` |
| Submitted state passes the current checks | `governance.after-validation` |
| Required mode omitted from Establish | Typed input refusal |
| Invalid source, context, route or serving condition | Typed diagnostic and result, without inventing a recovery action |

These are the current Governance command's choices, not a universal routing table for every possible action family.

The complete semantics of determining a working mode and its authority belong to [Working mode confirmation](governance-confirmation.md) and the canonical [Frame Decision Rules](../templates/agents-block.md#frame-decision-rules).

## Action definitions

Each current Governance action has a source YAML definition under:

`.openspec-kit/config/agent-actions/governance/`

The definition names the action's procedure, requested facts and canonical rules.

The selected procedure contains the agent instructions. The runtime assembles those instructions with the requested observations and rules.

### Example: a current Governance action

A simplified illustrative subset is:

```yaml
id: governance.continue-frame
procedure: .openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md
facts:
  - git.branch
rules:
  - path: .openspec-kit/templates/agents-block.md
    anchor: frame-decision-rules
    delivery: reference
```

This is an example of the action-definition format, not a complete replacement for the live action YAML.

The current action must retain its other applicable facts, rules and options,
including its `working-mode-guidance` rule. The three Governance actions have no
dynamic mode parameter: their Command result supplies the current or validated
state. The agent applies only its mode's common/matching obligations from loaded
policy. Intent and permission are not pseudo-input fields. The shared renderer
still validates declared scalar inputs for other procedures that need them.

To change an action's instruction wording, edit its canonical procedure.

To change the requested fact or rule selection, edit the action definition.

To change which action is selected, edit the governing command route.

Do not create a second action selection layer in a generated page or auxiliary index.

## Facts and invocation observations

Fact collectors provide mechanically observed information needed by an action.

The shared invocation context holds the observations collected for that invocation so that multiple consumers can reuse them without independently gathering the same facts.

Current observations include, where applicable:
- Git repository, branch, worktree and checkpoint information.
- Registered local worktrees and available branch references.
- Local target catalog and named selected-source placement information.
- Qualified Pi session context and relevant history.
- Source identities, selected inputs and safety-relevant facts.

The observations are evidence for routing, presentation or validation. They are not owner authority.

### Observation reuse

The framework reuses collected values when the same observation is needed more than once within an invocation.

Where currentness matters, a command or action may explicitly recheck a value at the point of decision.

For example, the Governance family may compare the previously observed target identity with fresh target evidence before accepting a submitted frame.

A fresh recheck should identify the earlier and current values and the purpose of the comparison.

It is not a new persistent working-state store.

### Target-related facts

Pure on-demand target inspection uses:

```sh
./osgk actions facts --fact target.catalog
./osgk actions facts --fact target.catalog --json
```

Use text for concise ordinary discovery and JSON when archive conflicts, source
coverage or provenance matters. The collector creates no determination or session
append and performs no fetch. Exact GOVERNED submission independently validates
and rechecks the selected target; facts never grant workflow admission.


The current Governance family reads target markers only from present qualified
same-repository worktrees. See [local discovery and its limits](governance-confirmation.md#find-an-existing-target-locally).

### Current Governance-family discovery and branch labels

`target.catalog` groups identities, presents one observed local location and
retains full marker/path/worktree/branch/title/archive provenance in its audit.
Confirmed default presence requires an inspected available default checkout.
Unsafe, foreign or unreadable sources are coverage failures; absent registered
roots are noted without automatic cleanup. Unchecked-out refs are not target
sources. Local archive observations restrict qualification, but unseen archives
remain unknown. The sole exception admits Change Complete for an archive-only
change whose archived markers are all observed on `change/<name>`; it grants
entry only, leaving recovery eligibility to Change Complete (see the
[local archive restriction requirement](../../openspec/specs/agent-action-runtime/spec.md#requirement-local-archive-restrictions-preserve-independent-receiving-admission)).
No global absence or atomic cross-worktree snapshot is claimed.

Exact submission uses `target.selected` instead of a catalog. It records the
named identity's active/archive marker digests, canonical worktree paths and
observed branches plus default-branch identity, then rechecks those dependencies
before semantic validation. It does not read titles or enumerate unrelated
active targets. Archive directory names are inspected only to find the selected
identity. Collection is reused within the invocation; there is no persistent cache.
The receiving workflow independently decides readiness and placement admission.

## Canonical procedures and rule sources

An action can assemble instructions from:
- Its own authored procedure.
- Requested observations.
- Canonical rules supplied through an approved source.
- A reference to an already available canonical rule.

The shared renderer supports the current declared inclusion and reference behavior.

**Include** inserts the selected rule section's content.

**Reference** supplies an applicable canonical reference rather than repeating the rule body.

Every declared source remains subject to loading, integrity and applicability checks.

The framework must not silently omit a declared required rule or invent an alternative policy source when a referenced source is missing.

### Source ownership

A canonical rule should have one authored owner.

For example, the Governance family's Frame Decision Rules are maintained in:

`.openspec-kit/templates/agents-block.md`

The template is an authored input, never a generator output. The existing generator copies its block unchanged into root `AGENTS.md`, preserving project-owned content outside the block, and generates the action review views. Installation also copies the block unchanged; its links therefore use effective root-relative paths.

A generated output is not an independent place to edit the rule.

An action procedure should contain the decision or work instruction unique to that action, not unnecessary copies of every common rule.

## Rendering and action results

The current renderer produces a readable action result with the relevant sections:

1. Current working-state or frame summary, when applicable.
2. Command result.
3. Selected action.
4. Agent instructions, including requested facts and rules.

The selected action is the instruction outcome; the command result explains the mechanical determination or validation.

A Pi host adapter may add truthful recording information after it handles the invocation result.

The same source assembly is used for the current Governance family's manual command and automatic Pi preparation. The transport may differ without creating a competing instruction source.

### Inspection versus actual execution

The source catalog can render action descriptions or previews.

Those presentations are useful for reviewing sources, but they are not evidence that a live agent followed the instructions.

Synthetic previews and non-model SDK captures must be labelled according to what they actually observed.

Do not conflate:
- A loaded action source.
- A generated example of selected instructions.
- A qualified Pi-correlated invocation.
- An observed model-bound projection.
- Provider acceptance.
- Agent compliance.
- A completed project effect.

These are different claims and may require different evidence.

## Commands and utilities

From the repository root, the current framework exposes the following inspection operations.

### Inspect the action catalog

```sh
./osgk actions catalog --json
```

This reports the supported command/action sources, route-related information, facts and effect definitions in machine-readable form.

### Inspect one action

```sh
./osgk actions catalog --action governance.continue-frame --json
```

This selects a particular declared action for inspection.

It does not establish a working mode or mutate project state.

### Confirmation command

```sh
./osgk governance.confirm-frame
```

This is the current Governance-family command.

Its selection, typed mode submission and history semantics are explained in [Working mode confirmation](governance-confirmation.md).

### Presentation utility

```sh
./osgk presentation render-footer --frame <path> --disposition <path>
```

This pure formatting helper uses validated input. It does not perform semantic routing, grant permission or create a session record.

On Windows, use the corresponding `osgk.cmd` launcher.

## Effects and outcome reporting

The framework distinguishes what an action is allowed to attempt from what actually happened.

The shared effect catalog presently contains one state-changing capability: `native-action-entry-append` (the current internal identifier for appending a custom OSGK entry to Pi's session history).

Source reads, fact collection and history inspection are observations or inspection IO, not that append effect.

The outcome report distinguishes:
- Whether an effect was attempted.
- Whether it was performed, failed, unavailable or uncertain.
- The reason for the outcome.
- The available durability qualification.

A successful validation result does not automatically mean that a later Pi session-history append succeeded.

An append attempt is not proof of durable disk persistence.

An uncertain outcome must not be silently converted into a successful effect or a safe replay opportunity.

The current Governance-specific Pi append and transport requirements are documented in [Working mode confirmation](governance-confirmation.md#how-osgk-uses-pis-session-history).

### Bounded native verification diagnostics

Pi reports `osgk-confirmation-attempt-unresolved` with a finite diagnostic rather
than private exception text. Fields are `phase`, `cause`, `attemptPresent`,
`completionPresent`, `semanticValidated`, `nativeInterruption`, `historyRecorded`
and `historyDurability`. Presence/validation/recording use `true`, `false` or
`unknown`; interruption is `abort`, `timeout`, `none` or `unknown`. Disk durability
remains `unknown`. A context mismatch can follow semantic validation; validation
alone does not prove that the result belongs to this call.

Phases distinguish discovery, attempt, source, completion, result, append and
preparation (or envelope qualification). Causes distinguish unavailable discovery,
multiple attempts, missing/invalid files or JSON, shape/session/tool/worktree/source
mismatch, loaded-definition mismatch, unavailable source, invalid completion/result
and uncertain append. Only positively observed comparisons name a specific mismatch.
The wrapper captures facts before its existing private-directory cleanup and retains
no arbitrary exception, credential, private transport body or unrelated transcript.
For owner recovery consequences see [source and recording failures](governance-confirmation.md#source-and-recording-failures).

## Structured contracts

JSON Schemas under:

`.openspec-kit/config/agent-actions/schemas/`

describe accepted structural shapes.

The runtime also enforces relationships between fields, Pi identities, timestamps, source references and byte limits.

Current schemas include:

| Contract | Purpose |
|---|---|
| `governed-frame.schema.json` | GOVERNED target and authority structure |
| `working-state.schema.json` | Internal working-state determination |
| `working-state-input.schema.json` | Typed submitted working-state input |
| `working-confirmation-result.schema.json` | Immediate confirmation result and recording qualification |
| `action-invocation.schema.json` | Action invocation identity, facts, effects and source evidence |
| `action-invocation-result.schema.json` | Permitted structured invocation results |
| `action-history-context.schema.json` | Current Governance-family Pi session-history context |

The latter working-mode and frame schemas belong to the current confirmation family. Their presence does not mean the shared engine requires all future action families to use GOVERNED targets or Pi session determinations.

Structural validity never supplies missing owner authority.

## Pi integration

The shared framework assembles and validates action results. The Pi extension connects those results to Pi's session and tool mechanisms, including OSGK's own custom entries within Pi session history.

The integration is part of the extension; it does not require installing a second bridge component.

The `OSGK_PI_ACTION_CONTEXT` environment envelope and `osgk-action-transport/v1` response are part of the current Pi/confirmation transport contract.

They should not be described as a required interface for every future framework consumer.

For Pi identities, source binding, custom OSGK records, private projection and security limitations, see [Working mode confirmation](governance-confirmation.md#how-osgk-uses-pis-session-history).

## Generated inspection views

The existing generator produces source-derived action-family documentation and related catalog views.

Run:

```sh
node .openspec-kit/bin/generate-agent-action-catalog.mjs
```

To check whether outputs are current without rewriting them:

```sh
node .openspec-kit/bin/generate-agent-action-catalog.mjs --check
```

Current generated destinations include:
- `.openspec-kit/docs/action-families/README.md`
- `.openspec-kit/docs/action-families/governance.confirm-frame/`
- `.openspec-kit/docs/generated/governance-actions.html`
- Applicable generated fact/effect catalogs and managed-policy copies.

Start at the [family overview](action-families/README.md), then the
[agent journey](action-families/governance.confirm-frame/agent-journey.review.md)
and command/per-action source views. The
[HTML source view](generated/governance-actions.html) separates Command, Routing,
Actions and Effects, with expandable schema, supplier, provenance/hash and raw JSON
or fixture details. Machine JSON remains comprehensive; sample values are not live
results. The exact generator output inventory remains authoritative for ownership.

Generated Markdown and HTML provide current source inspection. They are not the authored human explanation of confirmation or this framework.

Do not hand-edit them to correct documentation or change action behavior.

If the generated result is inaccurate, correct the relevant canonical source or generator and regenerate.

## Editing an action safely

For an authorized action change:

1. Identify the intended behavior and the exact current action/command source.
2. Determine whether the correction belongs to routing, procedure text, facts, canonical rules, typed input or effects.
3. Edit the canonical owner rather than a generated consumer.
4. Keep other actions and shared source ownership unchanged unless the result genuinely requires a common correction.
5. Regenerate affected views.
6. Check that current-source inspection and generated presentations agree.
7. Execute the smallest relevant source, contract and behavior checks under the receiving workflow's authority.
8. Preserve observed failures and qualify any changed host or source assumptions before reusing previous evidence.

A source change may require a protected-plan correction, separate approval or renewed review. Framework editability does not itself grant those decisions.

## Verification and evidence boundaries

The existing deterministic tests assess routing, serving, source integrity, typed validation, bounded facts, effects and current Pi integration under their stated conditions.

A source-only change does not necessarily require a full host or model experiment.

Use proportionate checks for the affected claims.

For a documentation-only correction, inspect factual fidelity, canonical ownership, link relationships, generated output ownership and actual reader followability.

For a changed runtime contract, select affected deterministic or Pi tests and identify what previous proof remains applicable.

For actual Pi startup or model behavior claims, use separately qualified host evidence when those claims matter.

Do not treat fixed strings in prose or passing link checks as proof that an ordinary reader understands the document.

## Lifecycle and telemetry boundaries

The framework does not own the canonical project plan, acceptance decision or roadmap outcome.

Those remain with their lifecycle artifacts and workflows.

Historical source snapshots and change evidence remain associated with their recorded checkpoints.

The current `telemetryProjection(record)` provides a sanitized `osgk-action-telemetry/v1` representation to a separately authorized consumer.

It performs no network IO and does not change confirmation correctness or runtime authority.

Any telemetry collection, service activation, storage or external transmission belongs to its own authorized integration.

## Current scope and future expansion

The action framework currently supports the Governance family and its three declared actions.

The design provides a shared assembly foundation that can be reused when a future action needs it.

Do not add another command family, persistent state store, dynamic executor, configurable routing language or telemetry controller merely to make this framework reference appear more general.

A new capability belongs to its own justified and authorized change.

## Confirmation sections moved to their authored owner

<a id="generated-stable-rules"></a>

The generated journey's existing link now leads to
[Stable policy and turn-specific instructions](governance-confirmation.md#stable-policy-and-turn-specific-instructions).
This is a compatibility destination, not a second policy explanation.

## Related documentation

- [Working mode confirmation](governance-confirmation.md) — current family behavior and Pi session-history qualification.
- [Generated action-family documentation](action-families/README.md) — current command and action projections.
- [Frame Decision Rules](../templates/agents-block.md#frame-decision-rules) — maintained mode/frame meaning; root AGENTS.md is the effective copy.
- [Shared workflow rules](../standards/workflow-rules.md) — receiving-workflow and permission boundaries.
- [Pi extension](../pi/package/README.md) — extension capabilities and host dependencies.
- [Source repository testing guide](../../docs/testing.md) — local link for source
  checkouts only. Installed users can read the
  [published source guide](https://github.com/Domestic0641/openspec-governance-kit/blob/main/docs/testing.md);
  project test guidance is owned by their project, not this installed reference.
