# govkit constitution

This document states what govkit is for, the words it uses and how it is
built. What govkit must guarantee is stated as the requirements of its
capabilities, in `capabilities/`, each with scenarios that show it holds.
Every card, rule, command, fact and template in the kit must serve one of
those requirements; anything that serves none is removed. Only the owner
changes this document and those requirements.

## Objectives

Every requirement serves at least one of three objectives:

- **Outcome:** the agent builds what the owner wants, only that, and in a
  way that achieves the owner's objective.
- **Cost:** results are delivered as cheaply and as quickly as the risk
  allows.
- **Owner's time:** the owner is asked as little as possible and does not
  have to watch the agent to keep it on course.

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
  the owner has approved it and the approval is recorded. From then on only
  the owner changes it. A capability's purpose and requirements, and the
  wanted items, are protected meaning too.
- **Review:** a check of written work against what it must match, recorded
  in the ledger. It is made at one of three levels. A **check** is made by
  the planner in its own context. A **review** and a **challenge** are made
  by a fresh reviewer: a separate context that receives the work and its
  evidence, and no summary from whoever produced them.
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
- **Small, bounded, low-risk edit:** work small enough to do and check
  in one pass, confined to named lines or files, whose mistake would be
  easy to see and undo and would reach no data, money, security or
  outside people. Such work may be done in the planner's own context. See
  the capability `work-contexts`.

## Capabilities

| Capability | What it guarantees |
|---|---|
| `owner-approvals` | Only the owner's words are authority; when the owner is stopped; how an ask is put; what is recorded as approved; waivers; when the kit applies. |
| `wanted-items` | What a wanted item is; the fewest items; their order; where a requirement lives; follow-ups. |
| `research` | Every recommendation rests on research, kept in one record. |
| `review` | Everything written is checked; the three levels of plan review; proportion; the mechanical check and review of a delivery; findings. |
| `work-contexts` | Who carries out the tasks, and how far back a correction goes. |
| `records` | What is committed; how a record is created, filled and checked; what may not be recorded. |
| `completion` | A change's own branch; the owner's acceptance on what they can observe; the requirements changed as the items say. |

## The parts and what each is for

- **Cards** tell an agent what to do in an action and in what order, when
  to stop for the owner's approval or input, and what work to delegate.
- **Records** say what judgments and evidence must be recorded, and for
  each one how to judge the answer.
- **Helpers** are commands that take actions and provide observations. They
  create the records and check them when they are submitted.
- **Routes** end an action. A route validates and commits the records and
  the work, takes the mechanical actions that follow, opens the next card,
  creates its records and gives its instructions and observations. Only a
  route commits, and a route that records the owner's decision carries the
  owner's words.
- **Rules** state once what several actions judge by.
- **Settings** hold what a project chooses for itself.

A command checks that an action's records are complete; a review checks
that they are true.

## The actions

| Action | Owner stop | A complete record shows |
|---|---|---|
| Intent | approves what is wanted | the research and repository scan; each capability's purpose written or changed; each item's outcome, dependencies, and requirements with their scenarios; what to work on next |
| Planning | approves the proposed meaning (in one stop with the intent, for one small item) | the research; the approved meaning; tasks that deliver it |
| Plan review | none | that the purposes, wanted items, research, meaning and tasks were read together; the judgments made; the findings |
| Execute | none | the evidence for each task |
| Delivery review | none | each task's delivery compared with the plan and the evidence; the findings |
| Completion | accepts the change | each scenario met on observable evidence; then integration, and the requirements changed as the items say |

A seventh card, the worker, does a unit that one of the six hands over and
returns it. It has no owner stop and no route of its own.

## How guidance is delivered

A policy has no place of its own. A guarantee, which the owner would want
to approve before it changes, is a requirement of a capability. A value
that another project might choose differently is a setting. Advice on how
to make a judgment is guidance: it goes in the instruction of the record
section where the judgment is written, or in a rule when several actions
judge by it.

A guarantee is enforced in this order of preference: a command that does or
checks it, a fact the command supplies, and prose only where judgment is
needed (cost).

An action's judgments and proofs are stated in its record template, not in a
rule. A rule exists only in two cases:

- two or more actions must judge by the same policy or criteria, which is
  then stated once and loaded by the actions that use it; or
- it stands above every action and governs the kit as a whole. These rules
  are always loaded, and they are the fewest that these requirements need:
  only the owner's words are authority and the kit governs changes to what
  the project must do (`owner-approvals`), decisions are committed
  (`records`), and noticed work becomes a follow-up (`wanted-items`).

## What the kit does not guarantee

- That a plan is right. It guarantees that the owner approved it and that it
  was reviewed.
- Coding, testing and documentation quality. These are standards the kit
  ships and actions load on demand; they are not requirements.
- Rules for maintaining the kit itself. Those belong to the kit's own
  repository.
- The mechanics of sessions, branches and cleanup. Commands own them.
