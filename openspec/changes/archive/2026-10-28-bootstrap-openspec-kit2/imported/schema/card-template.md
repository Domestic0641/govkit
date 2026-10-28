**Superseded (agent draft, 2026-10-24):** the action schema is now `action-schema.md` in this folder, pending the owner's review.

**Superseded for first passes (owner, 2026-10-19):** first passes are now
written in `sketch.md` (format in `bin/lib/sketch.mjs`): Norms, Writes and
effects, Open questions, Sources, and routes with When, Hands on, Context and
Model. No Purpose or Inputs. The shape below remains the reference for the
`actions/` cards and for second passes.

Cards are written in two passes (owner direction, 2026-10-19). The first pass
fixes what the action is for and how it must behave; the second implements
it. A card carries `pass: 1` in its front matter until its second pass is
written. Do the first pass for every action before starting second passes, so
the cross-cutting questions (where files live, when work forks into a
worktree, which rules are shared) are answered once with the whole picture in
view.

## First pass

---
id: <workflow>.<action>
title: "<plain title>"
workflow: <workflow>
status: accepted | 3b | new
pass: 1
owner:                     # owner stops: short labels shown as markers on the graph
  - "<what the owner decides>"
routes:                    # graph edges; one per disposition target
  - id: <disposition>
    to: <next action id | done | roadmap-develop>
    context: same | fresh | fork
---
# <plain title>

## Purpose
One or two sentences: what this action achieves and when it runs.

## Inputs
- **Structured:** what arrives as data (the previous action's payload, a named origin, an owner approval).
- **From the conversation:** the context the agent relies on that exists only in the session.

## Context and session
Which session the action runs in, what context it inherits and from where, which model, and the conditions that change any of these (principle 13).

## Norms
The owner's behavioural norms for this action: as few as will drive the instructions and test them. Each is a requirement with one or two scenarios that are test conditions.

### Requirement: <name>
<The agent SHALL ...>

#### Scenario: <name>
- **WHEN** <setup and what the owner says or does>
- **THEN** <observable result: what the agent says, asks, writes, or does not do>
- **Checked by:** mechanical check | evaluator reading the transcript | owner

## Writes and effects
Everything the action writes or changes, and when (before or after which approval): files and records created or edited, commits, branches and worktrees, anything outside the repository. Then what it must not change. Say "nothing" explicitly where it writes nothing. Exact paths and helpers can stay provisional until the second pass, but every mutation is named here.

## Outcomes and dispositions
The decisions that end the action, in plain terms.
- **<id>**: when → next action. Context and model, with the reason. What the next action receives.

## Open questions
- ...

## Second pass

Added once the first pass is agreed across the actions. Sections, in order:
**Facts** (mechanical observations the runtime makes at invocation and hands
to the agent: the test is "could the runtime fetch it without judgment?"),
**Procedure** (short numbered steps with sub-bullets; owner dialogue and stops
are steps), **Rules** (shared judgment principles only, shared only when they
carry meaning of their own that would be cumbersome to repeat; repeatable
behaviour is a procedure step or a helper, not a rule), and **Mechanics**
(artifact names and locations, commits, worktrees, helpers). Then **Sources
in today's kit**: `path#heading` locators, checked by the validator.

## Earlier cards

Cards without `pass: 1` still use the earlier ten sections (Purpose, Invoked
when, Input, On invocation, Facts, Rules, Procedure, Dispositions, Spec, Open
questions). Each is rewritten as a first-pass card when the sittings reach it.
