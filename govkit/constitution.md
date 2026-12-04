# OSGK constitution

Status: draft 10. The wording changes from draft 9 were approved by the owner;
the constitution as a whole is not yet approved as final.

This document states what the OpenSpec Governance Kit must guarantee. It says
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
- **Capability:** one area of what the project does, which the owner
  directs as a whole. A simple project normally has one capability; a
  complex project may have several. A capability is broad enough that no
  change belongs to two.
- **Capability record:** the one record of a capability, kept up to date.
  It has three parts. **Purpose** says why the capability exists, its scope,
  its intended use and what success means for it at the highest level.
  **Delivered** states the requirements and policies that govern what
  exists and the owner has accepted. **Wanted** lists the items the owner
  wants and that are not yet delivered, each with the items it depends on.
  They have no other order. The Delivered part is kept on the default
  branch, beside what it governs; the rest is kept apart from the code.
  Earlier versions are in the history.
- **Wanted item:** one outcome the owner wants added to the capability or
  changed in it, its boundary and how to tell it is delivered. It says what
  is wanted, not how it will be built. One item is delivered by one change.
- **Change:** the work that delivers one wanted item, and that can be
  proved and accepted on its own.
- **Plan:** the one record of a change. It has two parts. The **meaning**
  says what the change will make true (the Delivered part before and after
  the change), the decisions that shape how it is built, how its delivery
  will be measured and whether it needs independent review. The **tasks** deliver
  the meaning, each with the proof it needs, in enough detail for a cheap
  executor. The evidence, the reviews and the acceptance are recorded in
  the plan's ledger.
- **Proposed meaning:** the meaning part of a plan, as the agent puts it to
  the owner for approval. It may come with a revision of the wanted items,
  and the owner then approves both as one thing.
- **Protected meaning:** meaning the owner has approved. It covers the
  requirements, behaviour, architecture, policies and workflow rules that
  govern what the project does. A proposed meaning becomes protected when
  the owner has approved it and the approval is recorded. From then on only
  the owner changes it. A capability's purpose, its delivered part and its
  wanted items are protected meaning too.
- **Review:** a reading of written work against what it must match, by
  someone other than the step that wrote it. An **independent** review is
  one made in a separate context that receives the work and its evidence,
  and no summary from whoever produced them.
- **Record:** what an action commits. Its template names the judgments the
  action must make and the proof it must give. A complete record is what
  lets the action take a route. An **artifact** holds meaning as it stands
  now and is rewritten in place. A **ledger** holds what happened and is
  append-only.
- **Research record:** the one growing record of a capability's research:
  the questions asked, each with the decision it serves, and the reports
  that answer them.
- **Finding:** anything a review, a worker or the owner raises against the
  work. A blocker is a finding that stops the action that raised it.
- **Follow-up:** something noticed that belongs to other work.
- **Independent review needed:** a change needs one when its stakes are
  high (a mistake would be hard to undo, or reach data, money, security or
  outside people) or when it depends on judgment (highly ambiguous or
  complex, so a second opinion is valuable). See clause 13.

## Clauses

### Authority

1. **Only the owner's decision is authority (outcome).** An approval covers
   what it names and nothing more. Records, repository state, tool output
   and an agent's inference grant nothing.
2. **Four owner stops (outcome, owner's time).** The owner approves a
   capability's purpose, its wanted items, the proposed meaning of the next
   item's plan, and the completion of each change. When one item delivers
   what is wanted and no independent review is needed, the items and the
   meaning are approved in one stop. Nothing else stops for the owner, except a finding
   that changes protected meaning (clause 3) or a question only the owner
   can answer.
3. **A change to protected meaning needs approval (outcome).** This holds
   whatever raised it: owner feedback, a review finding or a blocker. The
   meaning is revised as a whole and approved once, and the plan is then
   updated to match.
4. **Waivers are recorded as waivers (outcome).** The owner may waive a
   requirement for a named change. The record says `waived`, never `passed`.
5. **The owner is asked as little as possible (owner's time).** Questions
   that can be asked together are asked together. Only questions whose
   answer changes the outcome are asked.

### Planning

6. **Every recommendation rests on research (outcome).** A purpose, a set of
   wanted items and a meaning are each recommended only after research that
   includes a scan of the repository. The research is kept in the
   capability's research record, and each recommendation cites the entries
   it rests on. A report lists every related repository surface it found.
   The depth of research is proportional; the coverage of the surfaces the
   recommendation touches is complete.
7. **Minimum sufficiency (cost, outcome).** A purpose, a wanted item, a
   meaning and a task list each hold what is needed to achieve the owner's
   objective and no more. The wanted items are the fewest that deliver what
   the owner wants.
8. **One change, one wanted item (outcome, cost).** A wanted item is one
   outcome that can be delivered, proved and accepted on its own. It is not
   a bundle of outcomes joined by timing, and the items together leave no
   part of what the owner wants undelivered.
9. **The owner approves what is recorded (outcome, owner's time).** The
   owner approves the meaning in conversation, before the plan is written.
   The meaning is shown as the Delivered part of the capability record
   before and after the change, and the plan records it unchanged. The rest
   of the plan adds detail under it, makes no new decision about the meaning
   and omits none. The plan delivers its wanted item.

### Review

10. **Everything written is reviewed at least once (outcome).** This covers
    every part of a plan and every part of a delivery, including parts added
    or changed later.
11. **The plan is reviewed as a whole (outcome).** The review reads the
    wanted item, the research and the repository surfaces it lists, the
    approved meaning and the tasks together, and its record shows that it
    did. It judges whether the research is enough to support the meaning. It
    is independent when the stakes are high or the plan depends on
    judgment.
12. **The delivery is reviewed against the plan (outcome).** The review
    compares what was delivered with the plan and the evidence, task by
    task. It is independent when the stakes are high or the plan depends on
    judgment.

### Proportion and cost

13. **Start simple, add only with a reason (cost).** The default is: review
    in the same context, the minimum evidence each record requires, research
    in the repository only, and for each role a default model, set once for
    the project. Each step beyond
    the default needs a reason drawn from the change's risk, scope,
    complexity or nuance. The planner proposes, with the meaning, whether
    independent review is needed, where the owner sees it and may change
    it.
14. **Separate contexts where they save (cost).** Execution runs in a
    separate context, on the cheapest capable worker, whenever that saves
    tokens or keeps the planner's context clear. It runs in the planner's
    context only for a very small change, or for one or two small edits
    after a review. A worker returns its result and evidence, not its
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
    the done criterion it serves.
17. **Work happens on its own branch (outcome).** A change is integrated
    into the default branch only after the owner accepts it.
18. **Completion is observable (outcome).** The owner accepts a change
    against the wanted item's done criteria, on evidence they can observe.
    Ticked tasks alone prove nothing. On acceptance the Delivered part is
    changed exactly as the approved meaning shows, and the item leaves the
    Wanted part. If the Delivered part has changed underneath, the change is
    not completed until the meaning is approved again.
19. **Records are safe to keep (outcome).** No credentials, personal data or
    raw transcripts.
20. **Document what governs, not what the code already says (cost,
    outcome).** The requirements and policies that govern the project are
    written once, in the capability record they belong to. What the code
    itself shows is not documented again.

### Scope

21. **One capability per area, one capability per change (outcome,
    cost).** A new request becomes wanted items on the capability that
    covers its area; a new capability is created only when none covers it. When a
    change would cut across two capabilities, they are merged or the change
    is split, as the owner decides.
22. **Findings are settled where they are raised (cost, outcome).** The
    planner decides each finding once, on the finding's own record: accept,
    narrow or reject, with the reason. A finding that touches protected
    meaning follows clause 3. Any other is corrected and the work goes on. A
    worker corrects only what is inside its own task and returns everything
    else to the planner.
23. **Noticed work becomes a follow-up (outcome, owner's time).** A bug or
    an improvement seen during work is offered to the owner as a follow-up
    for the target it belongs to. It never joins the current scope by
    itself. Planning reads the open follow-ups for its target and takes up
    those that fit.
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
| Purpose | approves the purpose | why the capability exists, its scope, its use and what success means; the research behind it |
| Planning | approves the wanted items, then the proposed meaning (one stop for a single item that needs no independent review) | the research and repository scan; each item's outcome, done criteria and contribution to the purpose; the approved meaning; tasks that deliver it |
| Plan review | none | that the purpose, wanted item, research, meaning and tasks were read together; the judgments made; the findings |
| Execute | none | the evidence for each task |
| Delivery review | none | each task's delivery compared with the plan and the evidence; the findings |
| Completion | accepts the change | each done criterion met on observable evidence; then integration and the move to delivered |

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
