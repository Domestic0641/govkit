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

Workflows select a semantic profile and supply the producer harness, model,
and reasoning from the canonical declaration or frozen handoff packet. This
standard is the sole model-selection authority. Workflow prose and structured
profile data must not implement a second ladder or override one table row.

For Codex, Governance's current-configuration helper supplies a boundary
snapshot before mutation. Reviewer selection consumes the snapshot carried by
the result under review, not a new lookup in the reviewer context. If the
mutation record contains multiple effective producer configurations, preserve
that mixed record and fail closed because the single-producer table below does
not define a reduction rule.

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

Automatic isolated lifecycle review uses exactly one internal subagent of the
active harness. It must not launch another harness, an agent CLI, or an
external session. If the internal facility or selected configuration is
unavailable, freeze and return the exact manual reviewer packet for use in a
fresh owner-opened session. Validate the returned packet identity and output
contract before Stage 2 and never launch a second reviewer.

## Validate and record the actual configuration

Unknown required profiles, missing common fields, incomplete harness tables,
unsupported producer rows or reasoning values, non-read-only permissions, or
empty fallback values fail closed.

Record profile, producer, harness, selected, requested, and actual
model/reasoning when known, override, fallback, findings, and limitations. If
the isolated reviewer selector is unavailable, use only the manual reviewer
packet path. A fresh reader may use Documentation's labeled simulated-reader
fallback. Never claim a requested configuration ran when the host does not
expose or honor it. Profile selection grants no mutation authority.

## Keep role-specific behavior with its owner

The review standard owns Stage 1 triggers, scope packets, finding labels, and
the advisory return. Documentation owns the fresh-reader rubric, restricted
packet, trigger, comment handling, and simulated-reader fallback. This standard
does not create a generic worker framework, runtime broker, or lifecycle
controller.
