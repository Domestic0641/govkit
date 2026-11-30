# Design principles (owner's intent)

Every card, rule and spec in this workspace is checked against these. When
the owner corrects the design, the principle is recorded here first; the cards
follow. Recorded 2026-10-18 from the owner's direction; principles 5 and 8
corrected and 10–14 added on 2026-10-19.

1. **Fewer, bigger concepts.** Add a concept only if the owner needs it to
   give feedback. Execute is one loop plus a worker; Complete is one action;
   there is no engine layer.
2. **Plain words over notation.** No tags, codes or field names the owner
   has to learn.
3. **Clean split by who does what.** Input is what arrives. On invocation is
   what the runtime does mechanically. The agent's work is the procedure,
   followed with the facts and rules it is given; judgments are its outcomes,
   not listed inputs. The disposition is what leaves, and its payload is the
   next action's input.
4. **Owner dialogue is part of the work.** Conversation and approval stops
   are steps in the procedure. An approval travels forward as the next
   action's input. In future the owner works through one control interface,
   not across sessions.
5. **The frame is the authority; a session records it.** A governed frame
   (target, authorized entry, provenance) is set once with the owner. Work then
   continues through governed workflow transitions, across as many sessions as
   it needs, until it reaches a boundary: a different target, a transition the
   frame doesn't permit, a change of mode, or a decision reserved to the owner.
   Each session records its parent session, the frame it inherited (including
   the session where that frame was first authorized) and the action it
   started at, so the session graph can be rebuilt. A handoff is the same
   contract on every edge; a fresh session only changes where it is delivered.
   (Corrected 2026-10-19: the session is a record of authority, not its unit.)
6. **Nothing gets lost.** Anything the owner starts becomes a persistent,
   trackable matter at once. (How it is recorded is still open.)
7. **The owner manages specs; instruction text is the implementation.**
   Procedures and rules are materialized from the specs and tested against
   them, like code.
8. **Proportionality everywhere.** Effort, isolation and approval scale with
   scope, cost, risk and importance:
   - **Review depth and rigor:** how much is re-examined and how hard it is
     challenged follows the stakes of what changed.
   - **Research depth and scope:** the smallest research course that
     resolves the decision: none, repository reading, external research, or a
     bounded experiment. Stop once the decision is resolved.
   - **Alternatives:** how many credible options are developed and compared
     follows the importance and uncertainty of the decision.
   - **Context management:** switch context only where the stakes justify it
     (principles 11 and 13).
   - **Approval:** owner stops only where authority is reserved, or where cost
     or effects warrant one.
9. **Existing kit instructions are the primary input.** The kit's skills,
   standards and specs hold the project's accumulated reasoning. Conversion
   means semantically translating, condensing and adapting that content into
   the new structure (specs, procedures, shared rules), not writing new text
   from a summary. Every source statement is either carried, merged, or
   dropped for a stated reason.
10. **Roles are separate.** The planner never implements the plan. The
    executor never writes or changes the plan; if it meets the plan's intent
    by another method, it records the difference and review decides. The
    reviewer changes nothing: it reviews and recommends. An explorer gathers
    evidence and changes nothing. (Owner, 2026-10-19.)
11. **A role keeps its context over time,** unless proportionality calls for a
    break. When a review needs a fresh context follows the kit's current
    proportional criteria (review coverage and rigor); the owner has not
    changed them. After a review, the planner's re-entry inherits the planner's
    context: `review.dispose` routes each correction to the action it reaches,
    which re-enters whole in the planner's session (amended 2026-10-27, owner;
    earlier "Change Update inherits the planner's context"), unless the
    correction is a dramatic change of direction showing the planner was on
    the wrong path. Execution is similar: fixes return to the executor's
    context unless that context is itself the problem. (Owner, 2026-10-19.)
12. **Efficiency and leverage.** Splitting planner from explorer, and
    supervisor from worker, is how the work gains leverage: the expensive
    context and intelligence stay on judgment, and bounded work goes to
    sessions that need neither. Efficiency and proportionality together guide
    context management. (Owner, 2026-10-19.)
13. **Every transition decides its context.** The action that invokes the
    next one decides, at its disposition, which context and which model the
    next action gets, by applying principles 8, 11 and 12. For each move,
    answer in order:
    1. **Is a fresh context needed?** Yes when the full prior context isn't
       needed (a worker with a bounded, structured assignment), or is
       specifically unwanted (independent review, second opinion).
    2. **Should context be inherited from an earlier session, not the
       immediate one?** This is done by forking or cloning that session.
       Stage 2, dispositioning findings, runs in the original planner's
       context: `review.dispose` runs in the planner's session (settled
       2026-10-26, owner; earlier "a candidate ... whether that is more
       effective is still an open question").
    3. **What intelligence is needed?** Planning and review need more than
       execution. A different model or reasoning level needs a new session.
    4. **Otherwise** the next action continues in the current session with the
       same intelligence and context.
    (Owner, 2026-10-19. The draft answers per transition are in
    `docs/context-transitions.md`.)
14. **Meaning is made in conversation.** The owner works with the agent in
    chat and does not review planning artifacts directly. The objective and
    then the solution are each co-created in conversation, with questions
    back and forth, and approved there. Nothing is written until it is
    approved; artifacts document what was approved, in the normal OpenSpec
    structure, with no custom artifacts. "Explore" names this conversational
    stance; gathering evidence is called research. (Owner, 2026-10-19.)
15. **Isolate only where work can collide.** A branch and worktree exist
    to separate work that could overlap with other concurrent work. An
    idea's records (the objective, research and the sequence) touch only its
    own folder, so every idea lives on the one orphan `ideas` branch. Its
    records are written there without a checkout, where every session can
    find them, and an idea never forks. A change forks when the owner
    approves its meaning at `change.propose`: its branch and worktree are
    created then, its folder is written there, and it keeps them until it
    completes. Planning a change on the default branch would put every
    planning commit on that branch and every change's planning writes and
    commits in the shared primary checkout.
    (Owner, 2026-10-19; "planning does not fork", settled 2026-10-25, is
    reversed for changes by the placement decision, owner 2026-11-17, option
    3: `roadmaps/archive/2026-11-30-action-framework/placement-decision.md`.) Today's kit also
    gives each change a branch and worktree, but creates them at Initiate,
    before the objective is approved.
16. **Specs first, in two passes.** For each action, first agree its
    context, model, behavioural norms, writes and effects, and dispositions.
    Each disposition (route) says when it is taken and what it hands on; what
    an action receives is the hand-on of its incoming routes, so it is not
    written twice. (Purpose and inputs dropped, owner 2026-10-19. Amended
    2026-10-27: inputs stay dropped, but Purpose is back as a stored section
    of every action, one or two sentences on what it achieves, since the
    action schema of 2026-10-24, schema §2.) Do this for every action before writing any facts,
    procedure, rules or mechanics, which come in a second pass. Every card
    says explicitly what it writes and what it changes. (Owner, 2026-10-19.)
