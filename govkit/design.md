# How govkit is built

This document explains govkit: the words it uses, its parts and what each
is for, and where each kind of text goes. What govkit must guarantee is stated as the requirements of its capabilities, in
`capabilities/`, each with scenarios that show it holds. Every card, rule,
command, fact and template in the kit must serve one of those requirements;
anything that serves none is removed.

The definitions bind: they fix the meaning of words the requirements use,
so only the owner changes them. The rest explains, and changes with the
kit.

## Definitions

- **Owner:** the person who directs the project and whose decisions are its
  only authority.
- **Capability:** one area of what the project does, with a purpose and
  requirements of its own. A project has as many as keep each one short
  enough to read whole.
- **Capability record:** the one record of a capability, kept up to date.
  Its **purpose** says why the capability exists, its scope, its intended
  use and what success means for it at the highest level. Its
  **requirements** state what the owner has accepted as true of it. The
  requirements are kept on the default branch, beside what they govern; the
  purpose is kept apart from the code. Earlier versions are in the history.
- **Requirement:** one thing that is true of a capability: a name, a plain
  statement, and the scenarios that show it holds. It says what, not how.
- **Wanted item:** one outcome the owner wants: its boundary, the items it
  depends on, and the requirements it will add, change or remove in each
  capability it touches, written out with their scenarios. The wanted items
  of a project are one set. Their dependencies give the order in which they
  can be delivered.
- **Intent:** what the owner wants, worked out with the owner in
  conversation and recorded as capability purposes and wanted items.
- **Change:** the work that delivers one wanted item, or several when the
  owner chooses, and that is proved and accepted as a whole.
- **Plan:** the one record of a change. It has two parts. The **meaning**
  says how the items' requirements will be made true: the decisions that
  shape how it is built, how each scenario will be measured and whether it
  is a small, bounded, low-risk edit. The **tasks** deliver the meaning, each with the
  proof it needs, in enough detail for a cheap executor. The evidence, the
  reviews and the acceptance are recorded in the plan's ledger.
- **Proposed meaning:** the meaning part of a plan, as the agent puts it to
  the owner for approval.
- **Protected meaning:** meaning the owner has approved. It covers the
  requirements, behaviour, architecture, policies and workflow rules that
  govern what the project does. A proposed meaning becomes protected when
  the owner has approved it and the approval is recorded. A capability's purpose and requirements, and the
  wanted items, are protected meaning too.
- **Review:** a check of written work against what it must match, recorded
  in the ledger. Who makes it follows the work's ratings for risk, openness
  and reach. A plan beyond the simple path is reviewed by a **fresh
  reviewer**: a separate context that receives the work and its evidence,
  and no summary from whoever produced them. On an open problem (openness
  middle or high) that reviewer also judges whether the research is enough
  and whether a better way exists. A delivery is reviewed by the planning
  session in its own context, and by a fresh reviewer when the work's risk
  is rated high, when the planning session carried out the tasks itself,
  when the mechanical check raises a doubt, or when the change is too large
  to read in the planning session's context.
- **Simple path:** the path of work rated low for risk, low for openness
  and low or middle for reach, and of work the owner says takes it. The
  owner is asked once, about what is wanted. The plan and its tasks are
  written after that yes and are neither put to the owner nor reviewed; the
  delivery is checked, and the work is merged on that one yes and ends with
  a report to the owner. All other work is beyond the simple path: the
  owner approves what is wanted and the plan, a fresh reviewer reviews the
  plan, and the owner accepts the change. "The four ways", below, says how
  each path divides in two.
- **Record:** what an action commits. Its template names the judgments the
  action must make and the proof it must give. A complete record is what
  lets the action take a route. An **artifact** holds meaning as it stands
  now and is rewritten in place. A **ledger** holds what happened and is
  append-only.
- **Research record:** the project's one growing record of research: the
  questions asked, each with the decision it serves and the capabilities it
  concerns, and the reports that answer them.
- **Finding:** anything a review, a worker or the owner raises against the
  work. A blocker is a finding that stops the action that raised it.
- **Follow-up:** something noticed that belongs to other work.
- **Profile:** a provider, a model and an effort, in one of eight fixed
  slots: three difficulty tiers (`low`, `medium`, `high`), each naming a
  `planner` and a `reviewer` pair, alongside two worker profiles
  (`cheap-executor` and `executor`). Openness and reach pick the
  difficulty tier (`low` when unrated), giving the planner and a fresh
  delivery reviewer `<tier>.planner` and a fresh plan reviewer
  `<tier>.reviewer`; tasks run on `executor` by default, `cheap-executor`
  when mechanical with a command-run proof, or a named tier slot with a
  reason. A settings file may change a slot's provider, model or effort,
  and may not add or remove one. A **role** is what a session does in a
  change (planner, plan reviewer, delivery reviewer, worker); a card names
  its role, and a role runs on a profile.
- **Small, bounded, low-risk edit:** work small enough to do and check
  in one pass, confined to named lines or files, whose mistake would be
  easy to see and undo and would reach no data, money, security or
  outside people.

## Capabilities

| Capability | What it is |
|---|---|
| `authority` | What only the owner decides, what the agent may do without asking, and when the kit applies. |
| `owner-approvals` | When the owner is stopped, how they are asked, and what is recorded as their answer. |
| `planning` | How the project's work is planned: the wanted items and their order, the follow-ups that feed them, and the plan that delivers an item. |
| `proportion` | How much process a piece of work gets: how it is rated for risk, openness and reach, and what the ratings decide. Its requirements come with the wanted item `work-is-rated`. |
| `research` | What the planner finds out before it recommends anything, and where that is kept. |
| `review` | How written work is checked before it is relied on: the plan before it is built, and the delivery before the owner is asked to accept it. |
| `execution` | How the tasks of a change are carried out: by whom, in which context, and where the work is kept. |
| `records` | What the kit writes down as a change goes through its actions, and how it makes sure each record is complete before the work goes on. |
| `completion` | How a change ends: the owner's acceptance, the merge, and the update of the requirements. |
| `sessions` | Which sessions exist for a piece of work, where each sits and what it is called, how work passes from one to another and comes back, and when each is closed. Its first requirements come with the wanted item `sessions-run-themselves`. |
| `distribution` | How govkit gets into a project and is kept current there: cutting a release, installing it, updating it, and the one-time move of a project from the old kit. |
| `project-processes` | How a project adds its own repeatable, governed process on top of the kit, such as a data change that follows fixed steps. It has no requirements yet; its wanted item is `project-defined-processes`. |

## The parts and what each is for

- **Cards** tell an agent what to do in an action and in what order, when
  to stop for the owner's approval or input, and what work to delegate.
- **Records** say what judgments and evidence must be recorded, and for
  each one how to judge the answer.
- **Helpers** are commands that take actions and provide observations. They
  create the records and check them when they are submitted.
- **Routes** end an action. A route validates and commits the records and
  the work, takes the mechanical actions that follow, opens the next card,
  creates its records and gives its instructions and observations. A route
  commits the records and the work of an action, and a route that records
  the owner's decision carries the owner's words.
- **Rules** state once what several actions judge by.
- **Settings** hold what a project chooses for itself.

A command checks that an action's records are complete; a review checks
that they are true.

## The actions

| Action | Owner stop | A complete record shows |
|---|---|---|
| Planning | approves what is wanted, then the plan: before its review where it has a design choice, after it where it has none; simple work and work done in place are asked once, about what is wanted | the research and repository scan; each capability's purpose written or changed; each item's outcome, dependencies, and requirements with their scenarios; what to work on next; the approved meaning; tasks that deliver it |
| Plan review | none | that the capabilities and their requirements, the wanted items, the research, the meaning and the tasks were read together; the judgments made; the findings |
| Execute | none | the evidence for each task |
| Delivery review | none | the mechanical check; each task's delivery compared with the plan and the evidence; the findings |
| Completion | accepts the change; none for simple work, which is merged on its one yes and reported; work done in place does not come here | each scenario met on observable evidence; then integration, and the requirements changed as the items say |

A sixth card, the worker, does a unit that one of the five hands over and
returns it. It has no owner stop and no route of its own.

Each step of a card and each section of a record says when it is due, and
an agent is shown only what the work's ratings call for.

## The four ways

Not every piece of work takes all five actions. Its ratings give it one of
four ways, which say who plans it, who checks it and where the owner is
asked. Every way starts with Phase 1: context, clarification, proportionate research,
shaping and ordering items, then rating what starts now with a reason for
each factor before the ask about what is wanted. Phase 2 shows only the
steps and records for the resulting way; research remains available in both phases. The requirement is in `capabilities/proportion.md`, the
rule an agent follows is `rules/ratings.md`, "Who reviews", and the reasons
are in `docs/ratings-policy.md`.

- **Work done in place** (all three ratings low): an edit to wording or to
  the value of a setting, in one or two files on the project's list of
  files safe to edit in place, that changes no requirement. After the
  owner's yes the session that took the request makes the edit. Planning's
  own route checks the edit against the list, runs the project's check,
  merges and reports. No other action runs and no other session is started.
- **Simple work** (risk and openness low, reach low or middle): a planner
  is started at the owner's yes. It writes the plan and its tasks under
  that yes, with no second ask, and planning's route goes to execute. There
  is no plan review. The delivery review reads the result against the item,
  and completion merges and reports without asking.
- **A plan with a design choice** (beyond simple, openness middle or high):
  the planner asks the owner on the plan, with the decisions that are
  theirs first. The tasks are written after that yes, and all five actions
  follow in order.
- **A plan with no design choice** (beyond simple, openness low): the
  planner writes the plan and its tasks and the plan review comes first.
  The owner is then asked once, on the reviewed plan, and nothing is built
  before that yes. The other actions follow as for any plan.

Work that outgrows its way takes the next one: work done in place goes to a
planner as simple work, and simple work whose rating rises has its plan
reviewed and put to the owner before more is built.

## Who owns a piece of work

Each piece of work has one session that owns it and one place where the
owner finds it. The requirements are in `capabilities/sessions.md`, the
rule an agent follows is `rules/always.md`, 6, and the reasons for how it
is built are in `docs/hand-over.md`, "The planner of a change".

- **A main session** is a session in the project's main workspace. It
  takes in a request, has the facts gathered by a research worker, and
  shows the owner the item: what is wanted. It owns the request until the
  owner's yes to it.
- **One planner for each change.** The kit starts the planner at that
  yes, for simple work as for work beyond it, in a workspace of the
  change's own, on the profile the ratings call for. The planner writes the
  plan and owns the change to its end, and the owner hears from it there.
  The main session writes nothing more for the change.
- **Why two sessions and not one.** The session the owner talks to stays
  small and free for the next request, the plan is written on the profile
  the work calls for without a session being asked to switch, and the owner
  knows where to go for each change. A running session cannot be moved to
  another workspace, so the planner is started where it belongs.
- **Work done in place has no planner:** the main session makes the edit
  and owns the work to its end. A second session would cost more than a
  two-line edit does.
- **A session is named for what it is:** `main · <topic>`, `<role> ·
  <change>`, and `done · <change>` for the planner of an accepted change.

**A session that plans reads little of the repository itself**
(`capabilities/research.md`; `rules/research.md`). It hands fact-finding
to a research worker and works from the report; before that it reads at
most three files, or the number the project sets (`planning.read_limit`),
and rates the starting work at the end of Phase 1. Planners read a median
of 18 files before research (research entry 48), and each one stays in the
session's context for every later turn of a long change.

The limit is stated and not counted. No command counts what a session
reads: the kit sees its own commands, not the host's reading tool, and
the owner left counting out of the item. So this is guidance, on the
planning card and in the research rule, with the number printed at the
start of planning; a command enforces nothing here, and a plan's research
shows afterwards what was handed on.

## How guidance is delivered

A policy has no place of its own. A guarantee, which the owner would want
to approve before it changes, is a requirement of a capability. A value
that another project might choose differently is a setting. Advice on how
to make a judgment is guidance.

Where a sentence of guidance lives, and how much of it there may be, is
bound by the two requirements of the capability `kit-text`
(`capabilities/kit-text.md`): "Kit text is placed by its principles" and
"Kit text cannot grow without the owner's yes". The principles are stated
there and nowhere else. `govkit/docs/placement.md` holds the test that
applies them and says how the size limits are kept. What follows explains
them and binds nothing.

- **Why text is kept small.** Every session pays to read its guidance, and
  an agent follows a text it can hold whole. A command cannot be skipped or
  misread, so a guarantee held by one does not rest on a reader.
- **What "a command" covers.** A command holds a sentence when it does or
  checks the thing, and also when it supplies the fact to the agent that
  needs it.
- **Which rules are always loaded.** Those that stand above every action
  and govern the kit as a whole. They are the fewest that these
  requirements need: only the owner's words are authority and work that
  changes the project goes through the kit (`authority`), the owner is
  spoken to in plain words (`owner-approvals`), decisions are committed
  (`records`), and noticed work becomes a follow-up (`planning`).

## What the kit does not guarantee

- That a plan is right. It guarantees that the owner approved it and that it
  was reviewed.
- Coding, testing and documentation quality. These are standards the kit
  ships and actions load on demand; they are not requirements.
- Rules for maintaining the kit itself. Those belong to the kit's own
  repository.
- The mechanics of sessions, worktrees and the cleanup of drafts. Commands
  own them.
