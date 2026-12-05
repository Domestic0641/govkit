# govkit constitution

Status: draft 11. It applies the owner's direction of 2026-12-04:
capabilities as specs, requirements with scenarios, one set of wanted items
for the project, and an intent action that works out with the owner what is
wanted. The wording of this draft is the planner's and awaits the owner's
read; the constitution as a whole is not yet approved as final.

This document states what govkit must guarantee. It says
nothing about how. Every card, rule, command, fact and template in the kit
must serve a clause here; the kit keeps one table that shows which.
Anything that serves no clause is removed. Only the owner changes this document.

## Objectives

Every clause serves at least one of three objectives:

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
  clause 14.

## Clauses

### Authority

1. **Only the owner's decision is authority (outcome).** An approval covers
   what it names and nothing more. Records, repository state, tool output
   and an agent's inference grant nothing.
2. **Three owner stops (outcome, owner's time).** The owner approves the
   intent (the purposes and wanted items a conversation wrote), the proposed
   meaning of a plan, and the completion of each change. When the intent is
   one small item, the intent and the meaning are approved in one stop.
   Nothing else stops for the owner, except a finding that changes protected
   meaning (clause 3) or a question only the owner can answer.
3. **A change to protected meaning needs approval (outcome).** This holds
   whatever raised it: owner feedback, a review finding or a blocker. The
   meaning is revised as a whole and approved once, and the plan is then
   updated to match.
4. **Waivers are recorded as waivers (outcome).** The owner may waive a
   requirement for a named change. The record says `waived`, never `passed`.
5. **The owner is asked as little as possible (owner's time).** Questions
   that can be asked together are asked together. Only questions whose
   answer changes the outcome are asked. The one exception is the intent,
   which is worked out with the owner in conversation and approved once at
   its end.

### Planning

6. **Every recommendation rests on research (outcome).** A purpose, a wanted
   item and a meaning are each recommended only after research that
   includes a scan of the repository. The research is kept in the project's
   research record, and each recommendation cites the entries
   it rests on. A report lists every related repository surface it found.
   The depth of research is proportional; the coverage of the surfaces the
   recommendation touches is complete.
7. **Minimum sufficiency (cost, outcome).** A purpose, a wanted item, a
   meaning and a task list each hold what is needed to achieve the owner's
   objective and no more. The wanted items are the fewest that deliver what
   the owner wants.
8. **A wanted item is one outcome (outcome, cost).** It can be delivered,
   proved and accepted on its own. It is not a bundle of outcomes joined by
   timing, and the items together leave no part of what the owner wants
   undelivered. A change delivers one item unless the owner chooses to
   deliver several together.
9. **The owner approves a plain summary of what is recorded (outcome,
   owner's time).** The owner approves the wanted items and the
   meaning from a plain summary: what each item adds and to which
   capability, what it does in practice, what was left out, and what a
   yes sets going. The records are written to match the summary, the
   summary is recorded with the approval, and the owner may ask to see
   the full text. The rest of the plan adds detail under the meaning,
   makes no new decision about it and omits none. The plan delivers its
   items.
9a. **The intent says what can be done next (outcome, owner's time).** It
   names every item the request needs and what each depends on, or says
   that there are no dependencies. It ends by recommending what to work on
   next, from the dependencies and from what the owner says matters most,
   and records the owner's choice.

### Review

10. **Everything written is checked at least once, and the ledger attests
    to it (outcome).** This covers every part of a plan and every part of a
    delivery, including parts added or changed later. A correction is
    checked again by the planner, who records what it checked. A fresh
    reviewer reads it again only when the work is substantially new.
11. **The plan is reviewed as hard as the change deserves (outcome).** The
    review reads the capabilities the change touches and their requirements,
    the wanted items, the research and the repository surfaces it lists, the
    approved meaning and the tasks together, and its record shows that it
    did. At the level check, it judges whether the tasks carry the whole
    meaning and nothing more. At the level review, it also tests the plan's
    risks and assumptions and whether the tasks can deliver the meaning and
    keep the capabilities' requirements true. At the level challenge, it
    also judges whether the research is enough and whether a better way
    exists. The planner proposes the level with the plan and gives its
    reason; the owner sees it.
12. **The delivery is checked mechanically, then reviewed against the plan
    (outcome).** A command runs each task's proof, compares what changed
    with what was planned, and runs the project's check. The review then
    compares what was delivered with the plan and the evidence, task by
    task. A fresh reviewer makes it when the mechanical check raises a doubt
    or when a fresh reviewer reviewed the plan; otherwise the planner makes
    it.

### Proportion and cost

13. **Review in proportion (cost).** The level is chosen by weighing:
    - what could break;
    - how hard a mistake would be to notice and to undo;
    - how new the work is;
    - whether the author is judging its own design;
    - how many files it touches;
    - how much judgment it needs;
    - what already checks it;
    - what a second opinion is worth against its cost and time.

    Cost is one factor and never the only one. The owner may raise or lower
    the level with a word. The agent may raise it and never lowers it.
    Beyond review, the default stays: the minimum evidence each record
    requires, research in the repository only, and for each role a default
    model set once for the project. Each step beyond the default needs a
    reason.
14. **Separate contexts where they save (cost).** Execution runs in a
    separate context, on the cheapest capable worker. It runs in the
    planner's context only for a small, bounded, low-risk edit, such as a
    single correction after a review. A worker returns its result and evidence, not its
    working detail. When more than half of an approved meaning is replaced,
    planning starts again in a fresh context.

### Records

15. **Decisions, approvals and evidence are committed (outcome).** The
    repository is the source of truth. An action reads its inputs from the
    repository, never from memory of the conversation.
16. **A complete record is the proof (outcome, cost).** Every action has a
    record template, and the template names every judgment and proof its
    routes require. The action's work is to fill it truthfully, and it takes
    a route only when the record is complete. If it cannot complete the
    record, it is blocked, and it reconstructs and guesses nothing. Each
    delivered task traces through its record to the meaning it realizes and
    the scenario it serves.
17. **Work happens on its own branch (outcome).** A change is integrated
    into the default branch only after the owner accepts it.
18. **Completion is observable (outcome).** The owner accepts a change
    against the scenarios of the requirements its items add or change, on
    evidence they can observe. Ticked tasks alone prove nothing. On
    acceptance the capabilities' requirements are changed exactly as the
    items say, and the items are delivered. If a requirement an item changes
    has changed underneath, the change is not completed until the item is
    approved again.
19. **Records are safe to keep (outcome).** No credentials, personal data or
    raw transcripts.
20. **Document what governs, not what the code already says (cost,
    outcome).** The requirements and policies that govern the project are
    written once, in the capability record they belong to. What the code
    itself shows is not documented again.

### Scope

21. **A requirement lives in one capability (outcome, cost).** A new
    request becomes wanted items. Each requirement it adds goes to the
    capability that covers its area, and a new capability is created only
    when none does. An item may touch several capabilities.
22. **Findings are settled where they are raised (cost, outcome).** The
    planner decides each finding once, on the finding's own record: accept,
    narrow or reject, with the reason. A finding that touches protected
    meaning follows clause 3. Any other is corrected and the work goes on. A
    worker corrects only what is inside its own task and returns everything
    else to the planner.
23. **Noticed work becomes a follow-up (outcome, owner's time).** A bug or
    an improvement seen during work is offered to the owner as a follow-up
    for the target it belongs to. It never joins the current scope by
    itself. The intent reads the open follow-ups and takes up those that
    fit.
24. **The kit applies to protected meaning (outcome, owner's time).** Work
    that changes protected meaning goes through the actions unless the owner
    chooses otherwise for a named scope. A session with no direction from
    the owner writes nothing.

## The action model

Every action is defined as the action schema says: a purpose, the context
and profile it runs in, a procedure of typed steps (observe, judge, act,
delegate, review), its records and its routes. A command checks that an
action's records are complete; a review checks that they are true.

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

A guarantee is enforced in this order of preference: a command that does or
checks it, a fact the command supplies, and prose only where judgment is
needed (cost).

An action's judgments and proofs are stated in its record template, not in a
rule. A rule exists only in two cases:

- two or more actions must judge by the same policy or criteria, which is
  then stated once and loaded by the actions that use it; or
- it stands above every action and governs the kit as a whole. These rules
  are always loaded, and they are the fewest that clauses 1, 15, 23 and 24
  need.

## What the kit does not guarantee

- That a plan is right. It guarantees that the owner approved it and that it
  was reviewed.
- Coding, testing and documentation quality. These are standards the kit
  ships and actions load on demand; they are not clauses.
- Rules for maintaining the kit itself. Those belong to the kit's own
  repository.
- The mechanics of sessions, branches and cleanup. Commands own them.
