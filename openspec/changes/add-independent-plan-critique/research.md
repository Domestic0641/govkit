# Plan critique research

## Decision context

The owner asked for a popular agent skill that critiques another agent's
implementation plan, then authorized a standalone Governance Kit change. The
owner later required two constraints:

- simple changes must not receive unnecessary autonomous review; and
- environments without subagents need an honest continuation path.

## Current project behavior

`change-initiate` already performs a complete internal quality review after
creating every Apply-required artifact. It owns all initial plan edits,
reconciles owner feedback, validates strictly, checkpoints the plan, and stops
before implementation.

`change-review` is intentionally different: it independently reviews completed
implementation after `change-execute`. Reusing that phase for pre-execution
plan critique would confuse lifecycle ownership and acceptance evidence.

The documentation standard already establishes a useful isolation precedent
for a fresh-reader check: prefer a read-only subagent with no inherited
conversation, label self-review honestly when isolation is unavailable, keep
the specialist advisory, and leave final responsibility with the governing
agent. Plan critique can compose that pattern without moving its
writing-specific rubric into initiation.

## External references

### gstack `plan-eng-review`

- **Source:** Garry Tan's
  [`plan-eng-review`](https://github.com/garrytan/gstack/blob/main/plan-eng-review/SKILL.md),
  inspected 2026-07-29.
- **Relevant behavior:** Reviews architecture, system boundaries, data flow,
  failure modes, edge cases, performance, and tests before implementation; it
  also uses an optional outside voice for independent challenge.
- **Applicability:** Its engineering review dimensions and fresh-context idea
  are useful references.
- **Limitation:** The current skill is a large, interactive, gstack- and
  Claude-oriented workflow with its own telemetry, persistence, plan editing,
  and reporting conventions. Repository popularity does not establish
  skill-specific adoption, and the full workflow is not a suitable drop-in.

### Superpowers `writing-plans`

- **Source:** Jesse Vincent's
  [`writing-plans`](https://github.com/obra/superpowers/blob/main/skills/writing-plans/SKILL.md),
  inspected 2026-07-29.
- **Relevant behavior:** Checks specification coverage, placeholders, type
  consistency, task decomposition, and executable detail.
- **Applicability:** Its coverage checks help define the minimum critique
  surface.
- **Limitation:** Its main plan check is self-review, so it does not by itself
  establish reviewer independence.

## Recommendation

Extend `change-initiate`; do not add another lifecycle phase or import an
external workflow. Use three proportional outcomes:

1. **Required:** Consequential risk or cross-boundary decisions make an
   independent challenge a prerequisite to Apply readiness.
2. **Recommended:** Independent challenge has material expected value but does
   not meet the required threshold. Run it autonomously when isolation is
   available; otherwise present the limitation and the fresh-task option for
   an owner decision.
3. **Not needed:** The change is small, reversible, familiar, locally bounded,
   and directly provable, with no important new permission, data, public,
   external, or operational consequence.

When required isolation is unavailable, checkpoint and stop. The exact owner
invocation in a fresh task re-establishes permission to continue the unfinished
initial planning. Repository state alone does not resume a phase.

## Rejected paths

- **Always review every plan:** disproportionate for small maintenance and
  conflicts with the kit's evidence-by-risk approach.
- **Let the planner critique itself and call that independent:** misstates the
  evidence and preserves the same-context rationalization risk.
- **Create `plan-critic` as another lifecycle phase:** duplicates initiation
  ownership, adds another approval boundary, and complicates phase routing.
- **Install gstack wholesale:** imports unrelated process, host assumptions,
  persistence, and reporting.
- **Use a fixed one-revision limit:** convergence depends on unresolved
  material findings, not an arbitrary loop count.

## Reconsideration triggers

Reconsider the local review procedure if upstream OpenSpec gains a
context-isolated plan-review mechanism with equivalent classification,
findings, and continuation behavior, or if supported hosts expose a stable
reviewer API that makes the fresh-task fallback unnecessary.
