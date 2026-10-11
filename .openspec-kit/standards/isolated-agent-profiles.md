# Isolated-agent profiles

Use this standard when a governed workflow needs a fresh-context, read-only
agent for lifecycle Stage 1. It owns semantic profile fields, supported harness
choices, owner selection, validation, fallback, and truthful configuration
records. The consuming workflow owns the task, packet, result, and lifecycle
decisions.

## Required semantic profiles

This standard defines `stage-1-reviewer` for lifecycle challenge. It is
fresh-context and exactly `read-only`; it may not mutate reviewed meaning,
implementation, review records, dispositions, routes, staging, or checkpoints.

## Select an isolated lifecycle reviewer

The owner chooses the model for an isolated lifecycle review. They can choose
it in the approved plan so review runs automatically later, or choose it when
the review is about to run.

This standard is the sole model-selection authority. Workflow prose and
structured profile data must not implement another procedure or a second
model ladder. Only after automatic Review Preflight selects isolated Stage 1,
resolve one model and reasoning choice in this order:

1. Inspect the currently controlling approved plan. Use an explicit
   supported `Isolated Stage 1 reviewer` choice when it applies to this review.
   Record the plan path and checkpoint and do not reconfirm it.
2. Only when the plan supplies no choice, use an explicit supported choice in
   the current owner Direction when it applies to this review. Record current
   Direction as its source and do not ask again.
3. Otherwise ask: `Which model and reasoning level should I use for the
   isolated Stage 1 review?` Present supported choices compactly when useful.
   Do not dispatch until the answer identifies exactly one supported choice.

Human entry and context-integrated Stage 1 perform none of these steps and ask
no reviewer-model question. Producer model or reasoning may be recorded when
independently useful, but never selects the lifecycle reviewer. Do not infer a
choice from the producer, defaults, prior reviews, or another model
relationship.

### Optional complete-plan choice

A complete plan may add this owner-readable section to `design.md`:

```md
## Review configuration

- **Isolated Stage 1 reviewer:** `<supported-model>`, reasoning `<supported-level>`
```

The section is optional and scoped only to isolated lifecycle Stage 1. Plan
Review validates that the label is unambiguous and that its model/reasoning
pair appears under Supported Codex choices below. Missing means ask
later if isolation is selected, not choose a default. The field neither
predicts whether isolation will occur nor configures a producer.

The choice applies only while that plan and checkpoint control the reviewed
work. Do not inherit it from superseded plans, archived or unrelated changes,
previous changes, another review target, producer configuration, or an earlier
interactive choice for different work. The same still-valid plan choice may
serve repeated eligible isolated reviews unless the plan limits it to one
review, a later exact owner instruction replaces it, harness support changes,
or decision-critical evidence comparability invalidates it.

A current explicit owner choice does not silently override a controlling-plan
choice. Route a conflict through the plan or evidence correction mechanism
that owns the frozen condition. When the plan is silent, the current exact
choice governs and the record names its source.

### Supported Codex choices

Use the exact models exposed by the active sanctioned Codex harness. OSGK
maintains no separate model-name allowlist. Validate the owner-selected model
against that harness before dispatch and record its current support evidence.
Qualified reasoning levels remain `low`, `medium`, `high`, and `xhigh`;
selection does not request `max`. An absent or incomplete harness definition,
an unavailable or unhonorable pair, or an ambiguous answer stops before dispatch
without guessing or substitution.

Review owns lifecycle triggers, the contained packet, one-shot internal-agent
dispatch, and the frozen manual-packet route. This standard only supplies and
validates the owner-selected configuration.

### Qualified Pi choices

Pi 0.84.4 is qualified only in a trusted repository with ready
`openai-codex` OAuth and one actually loaded compatible project-bundled OSGK
extension. Consumer managed-state integrity or the documented exact
[source-development route](https://github.com/Domestic0641/openspec-governance-kit/blob/main/README.md#source-pi-extension-development)
qualifies intended source; files alone do not qualify loading. Follow the
[canonical installation guide](../docs/pi-integration-agent.md)
for setup and legacy transition. `stage-1-reviewer` accepts an exact model ID
available from the installed Pi ModelRuntime for `openai-codex`, with a qualified
low, medium, high, or xhigh reasoning level. OSGK imposes no separate model-name
allowlist. The existing native runtime lookup refuses an unavailable exact ID;
authentication and the complete isolated-child contract remain required.
Resolve the controlling plan first, use current exact owner choice only when
the plan is silent, and ask when neither supplies one. Never infer or substitute
a pair.
The registered tool fixes provider, cwd, read-only tools, one in-memory fresh
session, timeout, cancellation, output validation, and cleanup; callers may
provide only the frozen packet, profile, exact model, and exact reasoning.
A Pi runtime with incompatible interfaces, another provider, an unavailable or
unhonorable model/reasoning pair, incompatible extension source/protocol,
unqualified trust, or a different tool boundary requires requalification. Missing or
mismatched configuration uses the frozen manual packet without substitution.

### Pi Stage 1 evidence boundary

The child exposes only `read`, `grep`, `find` and `ls`. It disables inherited
extensions, skills, prompt templates, themes and context-file discovery. A
project's independently selected web tools are not inherited. Provider
authentication is still required to execute the selected model.

If the frozen packet and permitted repository evidence cannot establish a
material external fact, the reviewer reports that limitation. Presiding review
then uses an eligible manual or external advisory route; it does not invent
research results, widen the child's tools or create a research worker.
Credentials never enter packets, results, logs or evidence. The fixed fresh
in-memory session, ten-minute ceiling, parent cancellation, runtime/output
validation and disposal requirements remain binding. Failure admits no partial
result and uses the existing frozen manual packet.

## Validate and record runtime truth

For every isolated lifecycle reviewer record separately:

- owner selection source: current explicit Direction or controlling approved
  plan and checkpoint;
- selected model and reasoning after validation;
- requested model and reasoning sent to the harness; and
- actual model and reasoning independently reported or observed by the harness
  when available.

An owner or plan selection does not establish actual runtime identity. Matching
selected and requested values do not establish actual values. Leave actual
unavailable when no independent source exposes it. Record overrides, frozen-
condition conflicts, unsupported choices, request mismatches, fallback,
findings, and limitations without silently substituting another selector.

If the active harness cannot honor one of these listed choices, stop before
dispatch and obtain a new supported owner choice. If internal review dispatch
is unavailable, use only the manual frozen-packet path. Reviewer selection
grants no mutation authority.

## Keep role-specific behavior with its owner

Review owns Stage 1 triggers, packets, finding labels, and advisory return.
This standard does not create a generic worker framework, runtime broker, or
lifecycle controller. Future harness support belongs here and reuses these
semantic, precedence, evidence, and role boundaries.
