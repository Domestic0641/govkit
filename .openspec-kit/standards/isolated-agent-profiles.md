# Isolated-agent profiles

Use this standard when a governed workflow needs a fresh-context, read-only
agent for lifecycle Stage 1 or documentation comprehension. It owns semantic
profile fields, harness mapping, validation, escalation, fallback, and truthful
configuration records. The consuming workflow owns the task, packet, result,
and lifecycle decisions.

## Required semantic profiles

The declarative configuration at
[`../config/isolated-agent-profiles.json`](../config/isolated-agent-profiles.json)
defines:

- `stage-1-reviewer`: independently challenges a frozen roadmap, plan, or
  delivery and returns labeled advisory findings; and
- `fresh-reader`: tests comprehension of a restricted documentation packet.

Each profile declares role, purpose, minimum capability, fresh-context
isolation, bounded packet, permission, record fields, escalation, and fallback.
Both permissions are exactly `read-only`. Neither profile may mutate reviewed
meaning, implementation, review records, dispositions, routes, staging, or
checkpoints.

## Map semantics to the active harness

Workflows select a semantic profile, never a model name. Each enabled harness
must map every required profile. The initial Codex mapping requests:

- `gpt-5.6-sol` with medium reasoning for `stage-1-reviewer`, escalating to
  high for Deep, Adversarial, or equivalent high-risk review; and
- `gpt-5.6-terra` with low reasoning for `fresh-reader`, escalating to medium
  for consequential routing, permission, safety, or document relationships and
  to the Stage 1 capability floor only when complexity requires it.

A future harness may add a complete compatible mapping. Its presence does not
claim that an adapter is installed or enabled.

## Validate and record the actual configuration

Unknown required profiles, missing common fields, incomplete enabled-harness
mappings, unsupported reasoning values, non-read-only permissions, or empty
fallback values fail closed.

Record profile, harness, requested and actual model/reasoning when known,
escalation or override, fallback, findings, and limitations. If selectors are
unavailable, use the best suitable isolated fallback or the role-owned manual
path. Never claim a requested configuration ran when the host does not expose
or honor it. Profile selection grants no mutation authority.

## Keep role-specific behavior with its owner

The review standard owns Stage 1 triggers, scope packets, finding labels, and
the advisory return. Documentation owns the fresh-reader rubric, restricted
packet, trigger, comment handling, and simulated-reader fallback. This standard
does not create a generic worker framework, runtime broker, or lifecycle
controller.
