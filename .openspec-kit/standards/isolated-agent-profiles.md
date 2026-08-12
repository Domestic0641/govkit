# Isolated-agent profiles

Use this standard when a governed workflow needs a fresh-context, read-only
agent for lifecycle Stage 1 or documentation comprehension. It owns semantic
profile fields, harness configuration discovery and mapping, validation,
escalation, fallback, and truthful configuration records. The consuming
workflow owns the task, packet, result, and lifecycle decisions.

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

This standard is the sole model-selection authority. Workflow prose and
structured profile data must not implement a second ladder or override one
table row. For lifecycle review, the review standard owns the condition and
timing: only automatic Preflight that has selected isolated Stage 1 resolves
the current presiding configuration and supplies it as Producer.

In Codex, run `node .openspec-kit/bin/codex-current-config.mjs` at that point,
immediately before profile mapping and packet freeze. Use its unambiguous
current effective model and reasoning for the table row. Earlier transitions
are diagnostic and do not replace the current value or create a mixed row.
Missing thread identity, no unique rollout, malformed or unsupported state,
missing fields, or conflicting latest context fail closed without inference
or silent static-configuration fallback. Preserve that diagnostic, then accept
only an explicit owner answer that identifies exactly one supported model and
reasoning row in the active harness table. Record it as owner-provided,
selected-only, and non-actual; do not claim it as recovered current state.
Missing, ambiguous, or unsupported answers remain stopped. Human and
context-integrated review do not run this discovery procedure or request this
fallback for reviewer selection.

### Codex selection table

| Producer model | Independent reviewer | Fresh reader |
|---|---|---|
| Luna low | Luna medium | Terra low |
| Luna medium | Luna high | Terra low |
| Luna high | Luna xhigh | Terra low |
| Luna xhigh | Luna xhigh | Terra low |
| Terra low | Terra medium | Terra low |
| Terra medium | Terra high | Terra low |
| Terra high | Terra xhigh | Terra low |
| Terra xhigh | Terra xhigh | Terra low |
| Sol low | Sol medium | Terra low |
| Sol medium | Sol high | Terra low |
| Sol high | Sol xhigh | Terra low |
| Sol xhigh | Sol xhigh | Terra low |

Codex requests the row's reviewer for isolated lifecycle Stage 1 and always
requests `gpt-5.6-terra` with low reasoning for a fresh reader. Selection never
requests `max` and never moves between model families. A future harness must
add one complete authoritative table before automated selection is enabled;
an unsupported or incomplete harness fails closed instead of inferring a row.

The review standard owns lifecycle dispatch, the one-shot internal-subagent
boundary, and the frozen manual-packet route. This standard only supplies and
validates the selected configuration.

## Validate and record the actual configuration

Unknown required profiles, missing common fields, incomplete harness tables,
unsupported producer rows or reasoning values, non-read-only permissions, or
empty fallback values fail closed.

Record profile, producer, harness, selected, requested, and actual
model/reasoning when known, override, fallback source, findings, and
limitations. For an owner-selected Producer fallback, record the helper
failure separately and mark the supplied Producer row owner-provided,
selected-only, and non-actual before recording the mapped reviewer as selected
and requested. If the isolated reviewer selector is unavailable, use only the
manual reviewer packet path. If no suitable isolated Fresh Reader is available,
Documentation records a skipped independent check and limitation. Never claim
a requested configuration ran when the host does not expose or honor it.
Profile selection grants no mutation authority.

## Keep role-specific behavior with its owner

The review standard owns Stage 1 triggers, scope packets, finding labels, and
the advisory return. Documentation owns the writing criteria, restricted
packet, trigger, comment handling, and unavailable-reader skip. This standard
does not create a generic worker framework, runtime broker, or lifecycle
controller.
