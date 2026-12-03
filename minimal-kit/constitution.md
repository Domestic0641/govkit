# OSGK constitution

Status: draft 1, not yet approved by the owner.

This document states what the OpenSpec Governance Kit must guarantee. It says
nothing about how. Every card, rule, command, fact and template in the kit
must serve a clause here and cite it. Anything that serves no clause is
removed. Only the owner changes this document.

## Objectives

Every clause serves at least one of three objectives:

- **Governance (G):** the project changes only in ways the owner approved, and
  the records show it.
- **Cost (C):** the work uses the least context, the cheapest capable model
  and the least ceremony that the risk allows.
- **Owner experience (O):** the owner is asked rarely, about decisions only
  they can make, in plain language.

## Definitions

- **Owner:** the person who directs the project and whose decisions are its
  only authority.
- **Protected meaning:** the agreed requirements, behaviour, architecture,
  policies and workflow rules that define what the project does.
- **Intent:** the outcome the owner wants, its boundary and how to tell it is
  done.
- **Change:** one outcome that can be delivered, proved and accepted on its
  own.
- **Sequence:** an ordered list of changes that together achieve one intent.
  It is optional: an intent that one change achieves has none.
- **Meaning:** the proposed protected meaning of the next change, with the
  sequence when there is one. The owner approves both as one thing.
- **Plan:** the written record of an approved meaning (proposal, design,
  specs, tasks), detailed enough for a cheap executor to deliver.
- **Finding:** anything a review, a worker or the owner raises against the
  work. A blocker is a finding that stops the action that raised it.
- **Follow-up:** something noticed that belongs to other work.
- **Independent review:** a review in a separate context that is given the
  products and the evidence, and no summary from whoever produced them.
- **Rigor:** how much review, evidence, research and separation a change
  gets. See clause 12.

## Clauses

### Authority

1. **Only the owner's decision is authority (G).** An approval covers what it
   names and nothing more. Records, repository state, tool output and an
   agent's inference grant nothing.
2. **Three owner stops (G, O).** The owner approves the intent, the meaning
   and the completion. Nothing else stops for the owner, except a finding
   that changes protected meaning (clause 3) or a question only the owner
   can answer.
3. **A change to protected meaning needs approval (G).** This holds whatever
   raised it: owner feedback, a review finding or a blocker. The meaning is
   revised as a whole, approved once, and the plan is then updated to match.
4. **Waivers are recorded as waivers (G).** The owner may waive a
   requirement for a named change. The record says `waived`, never `passed`.
5. **The owner is asked as little as possible (O).** Questions that can be
   asked together are asked together. Only questions whose answer changes
   the outcome are asked.

### Planning

6. **Meaning rests on research (G).** No meaning is recommended without a
   complete understanding of the repository surfaces it touches. The depth
   of research is proportional; the coverage of relevant surfaces is not.
7. **Minimum sufficiency (C, G).** An intent, a meaning and a plan each hold
   what is needed to achieve the outcome and no more.
8. **The plan says what was approved (G).** The owner approves the meaning in
   conversation, before the plan is written. The approval record holds the
   meaning as it was shown and the owner's words. The plan adds no decision
   about the meaning and omits none.

### Review

9. **Every plan line is reviewed (G).** This includes lines added or changed
   later. The whole plan is reviewed at least once, independently unless the
   change is simple.
10. **Every delivered line is reviewed (G).** The review compares the
    delivery with the plan and the evidence. It is independent when the
    change is complex or high-stakes.
11. **Completion is observable (G).** The owner accepts a change against the
    intent's done criteria, on evidence they can observe. Ticked tasks alone
    prove nothing.

### Proportion and cost

12. **Start simple, add only with a reason (C).** The default is: review in
    the same context, the minimum evidence each action requires, research in
    the repository only, execution in the planner's context, and the
    cheapest capable model. Each step beyond the default needs a reason
    drawn from the change's risk, scope, complexity or nuance. The planner
    proposes the rigor at the meaning stop, where the owner sees it and may
    change it.
13. **Separate contexts where they pay (C, G).** Work is delegated to the
    cheapest capable worker. A worker returns a result and its evidence, not
    its working detail, so the planner's context stays small. A plan
    revised so far that it is effectively new is planned again in a fresh
    context.

### Records

14. **Decisions, approvals and evidence are committed (G).** The repository
    is the source of truth. An action reads its inputs from the repository,
    never from memory of the conversation.
15. **Each action proves its work (G).** An action records the proof its
    route requires before it takes the route. If it cannot, it is blocked,
    and it reconstructs and guesses nothing.
16. **Work happens on its own branch (G).** A change is integrated into the
    default branch only after the owner accepts it.
17. **Records are safe to keep (G).** No credentials, personal data or raw
    transcripts.

### Scope

18. **One target per outcome (G, C).** Before new work starts, existing
    ideas and changes are checked. Work that an existing target covers goes
    to that target.
19. **Findings are settled where they are raised (C, G).** The planner
    decides each finding once, on the finding's own record: accept, narrow
    or reject, with the reason. A finding that touches approved meaning
    follows clause 3. Any other is corrected and the work goes on. A worker
    corrects only what is inside its own task and returns everything else
    to the planner.
20. **Noticed work becomes a follow-up (G, O).** A bug or an improvement
    seen during work is offered to the owner as a follow-up for the target
    it belongs to. It never joins the current scope by itself. Planning
    reads the open follow-ups for its target and takes up those that fit.
21. **The kit applies to protected meaning (G, O).** Work that changes
    protected meaning goes through the actions unless the owner chooses
    otherwise for a named scope. A session with no direction from the owner
    writes nothing.

## The action model

Every action is defined by four things and nothing else:

- **Inputs:** what it reads. The command supplies them and records what was
  supplied.
- **Judgments:** the decisions it makes and the work it does.
- **Proof:** what it must record before it may take a route. A command
  checks the proof's shape; a reviewer checks its substance.
- **Routes:** where the work goes next, and the owner stop if there is one.

| Action | Owner stop | Proof before routing |
|---|---|---|
| Intent | approves the intent | sufficient intent; existing targets checked |
| Meaning and plan | approves the meaning | research and surface inventory; then a plan that traces to the approved meaning |
| Plan review | none | a verdict on every plan line; every required input read |
| Execute | none | evidence for every task |
| Change review | none | a verdict on every delivered line, against plan and evidence |
| Completion | accepts the change | done criteria met on observable evidence; then integration |

## How guidance is delivered

A guarantee is enforced in this order of preference: a command that does or
checks it, a fact the command supplies, and prose only where judgment is
needed (C). Prose is stated once and loaded only by the action that uses it.
The rules that are always loaded are the fewest that clauses 1, 14, 20 and
21 need.

## What the kit does not guarantee

- That a plan is right. It guarantees that the owner approved it and that it
  was reviewed.
- Coding, testing and documentation quality. These are standards the kit
  ships and actions load on demand; they are not clauses.
- Rules for maintaining the kit itself. Those belong to the kit's own
  repository.
- The mechanics of sessions, branches and cleanup. Commands own them.
