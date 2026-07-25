# Governance contract

This file is the canonical contract for authority, action boundaries,
continuation, safety, checkpoints, and transitions. Skills define the workflow
for particular actions and reference shared standards where relevant. Shared
standards define reusable quality expectations used by more than one action
context.

## Operating modes

Every coherent piece of work uses one mode:

- **Prompt-driven:** questions, inspections, explanations, and small direct
  edits that do not need durable planning.
- **Change-driven:** one bounded modification that benefits from durable
  requirements, tasks, validation, and review.
- **Roadmap-driven:** a longer objective requiring research, architectural
  decisions, or a sequence of changes.

A single change may require substantial research or architecture decisions.
Roadmap-driven mode is for a tangible functional objective that needs multiple
sequenced OpenSpec changes and durable strategy across them.

Prompt-driven mode is not a shortcut around planning for architectural,
specification, integration, public-contract, or similarly consequential work.
An owner may explicitly require prompt-driven handling for such work by naming
the override and target. The agent explains which planning and evidence
protections are waived, stays within scope, and records the override in its
handoff.

For prompt-driven state-changing work without a wrapper skill, read only the
shared standards relevant to the affected surface. Governed wrapper skills name
the exact standards they require. Do not load every standard in every session.

## Standards directory

Read a standard when the action needs its rules:

- [Architecture and design](standards/architecture-and-design.md): system
  boundaries, ownership, interfaces, dependencies, data flow, or design
  trade-offs.
- [Change boundaries](standards/change-boundaries.md): initiating, updating,
  sequencing, or reviewing the size and coherence of an OpenSpec change.
- [Coding](standards/coding.md): implementing or reviewing code.
- [Testing and evidence](standards/testing-and-evidence.md): choosing proof,
  adding tests or fixtures, recording evidence, or judging completion.
- [Documentation](standards/documentation.md): changing durable knowledge,
  instructions, contracts, workflows, plans, or decision records.
- [Research and decisions](standards/research-and-decisions.md): exploring a
  problem or resolving consequential facts, ambiguity, risks, or competing
  approaches.

This directory routes work; each linked standard owns its detailed rules.

## Action declaration and authority

Before nontrivial state-changing work, state:

- the selected mode and action;
- the exact target;
- the owner instruction or approved artifact that grants authority; and
- the paths or kinds of changes allowed.

Owner approval for one action does not authorize another phase, a larger
target, external side effects, destructive operations, or publication. Do not
switch modes, expand scope, or begin a later governed action automatically.

## Continuation and stops

Continue through the complete approved action while safe, in-scope work
remains. Stop only when:

- the approved action is complete;
- owner authority or a material decision is missing;
- safety, permissions, or external state prevents progress; or
- implementation learning makes a material planning artifact inaccurate.

For a materially inaccurate plan, record the finding and exact proposed
artifact revisions in the active change, then obtain owner approval. A bounded
correction may continue only when the original intent and scope remain intact.

## Safety and scope

Preserve unrelated work. Do not perform destructive Git or filesystem actions,
push, publish, deploy, or make external changes without explicit authority.
Prefer the smallest reversible action. If action-owned and pre-existing edits
overlap in one file and cannot be separated safely, stop for an owner decision.

## Explicit-path checkpoints

Use ordinary, inspectable Git commands:

1. Inspect and report the starting dirty state.
2. Name the exact action-owned paths.
3. Review all changed files and the relevant diff.
4. Run focused validation and `git diff --check`.
5. Stage only explicitly authorized action-owned paths.
6. Inspect staged names and the staged diff.
7. Confirm unrelated pre-existing work is not staged.
8. Commit only with explicit owner authority.
9. Report the commit, evidence, and remaining dirty paths.

Without staging or commit authority, report the prepared paths and evidence and
stop. This procedure requires no controller, lifecycle mutex, hidden phase
state, phase-session file, or default kit-managed worktree.

## Handoff

Report the action and target, completed results, checks and limitations,
project-owned files changed, unresolved decisions, checkpoint state, and
exactly one recommended next governed action with the authority it requires.
Do not invoke that next action automatically.
