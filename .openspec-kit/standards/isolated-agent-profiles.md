# Isolated-agent profiles

Use this standard when a governed workflow needs a fresh-context, read-only
agent for lifecycle Stage 1 or documentation comprehension. It owns semantic
profile fields, supported harness choices, owner selection, validation,
fallback, and truthful configuration records. The consuming workflow owns the
task, packet, result, and lifecycle decisions.

## Required semantic profiles

This standard defines `stage-1-reviewer` for lifecycle challenge and
`fresh-reader` for documentation comprehension. Both are fresh-context and
exactly `read-only`. Neither may mutate reviewed meaning, implementation,
review records, dispositions, routes, staging, or checkpoints.

## Select an isolated lifecycle reviewer

The owner chooses the model for an isolated lifecycle review. They can choose
it in the approved plan so review runs automatically later, or choose it when
the review is about to run.

This standard is the sole model-selection authority. Workflow prose and
structured profile data must not implement another procedure or a second
model ladder. Only after automatic Review Preflight selects isolated Stage 1,
resolve one model and reasoning choice in this order:

1. Use an explicit supported choice in the current owner Direction when it
   applies to this review. Record current Direction as its source and do not
   ask again.
2. Otherwise inspect the currently controlling approved plan. Use an explicit
   supported `Isolated Stage 1 reviewer` choice when it applies to this review.
   Record the plan path and checkpoint and do not reconfirm it.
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
predicts whether isolation will occur nor configures a Fresh Reader or
producer.

The choice applies only while that plan and checkpoint control the reviewed
work. Do not inherit it from superseded plans, archived or unrelated changes,
previous changes, another review target, producer configuration, or an earlier
interactive choice for different work. The same still-valid plan choice may
serve repeated eligible isolated reviews unless the plan limits it to one
review, a later exact owner instruction replaces it, harness support changes,
or decision-critical evidence comparability invalidates it.

A current explicit owner choice normally overrides the plan and the record
names the override. When model or reasoning is frozen by an experiment or
another protected evidence contract, do not silently override it. Route the
conflict through the plan or evidence correction mechanism that owns the
frozen condition.

### Supported Codex choices

Codex accepts every pairing of the supported models and reasoning levels listed
here. The current supported models are
`gpt-5.6-luna`, `gpt-5.6-terra`, and `gpt-5.6-sol`; the supported reasoning
levels are `low`, `medium`, `high`, and `xhigh`. Selection does not request
`max`. An absent or incomplete harness definition, an unsupported plan choice,
or an ambiguous or unsupported interactive answer stops before dispatch
without guessing or substitution.

Review owns lifecycle triggers, the contained packet, one-shot internal-agent
dispatch, and the frozen manual-packet route. This standard only supplies and
validates the owner-selected configuration.

### Qualified Pi choices

Pi 0.84.4 is qualified only in a trusted repository with ready
`openai-codex` OAuth and the managed `.pi/extensions/osgk-isolated-review.ts`
projection. `stage-1-reviewer` requests `gpt-5.6-sol` with medium reasoning.
The registered tool fixes provider, cwd, read-only tools, one in-memory fresh
session, timeout, cancellation, output validation, and cleanup; callers may
provide only the frozen packet, profile, exact model, and exact reasoning.
Another Pi version, provider, model, reasoning level, extension identity, trust
state, or tool boundary is unsupported until requalified. Missing or
mismatched configuration uses the frozen manual packet without substitution.

## Keep Fresh Reader separate and automatic

Documentation owns Fresh Reader triggers, restricted packets, comprehension
questions, findings, and unavailable-reader limitations. Codex always requests
`gpt-5.6-terra` with low reasoning for `fresh-reader`. Do not ask the owner
to select it, read a lifecycle plan choice, or derive it from the producer.

Fresh Reader remains fresh-context, read-only, Documentation-owned, restricted
to the documentation packet, and comprehension-only. If no suitable isolated
reader is available, Documentation records a skipped independent check and its
limitation under the existing role-owned behavior.

For qualified Pi 0.84.4, Fresh Reader uses the same registered mechanism with
`openai-codex/gpt-5.6-terra`, low reasoning, its separate restricted
documentation packet, and the `Fresh Reader Result:` label. Failure records the
unavailable-reader limitation; it does not substitute Stage 1, another model,
another provider, or another mechanism.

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
Documentation owns its Fresh Reader procedure. This standard does not create a
generic worker framework, runtime broker, or lifecycle controller. Future
harness support belongs in this standard and reuses these semantic,
precedence, evidence, and role boundaries.
