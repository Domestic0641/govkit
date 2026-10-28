# Conversion brief: kit text → action cards

Read this whole brief before starting. Follow it exactly. When something here
is unclear, make the narrowest reasonable assumption, record it in
`for-owner.md` under **Assumptions**, and continue.

## 1. What this work is

The OpenSpec Governance Kit (the "kit") has built up its behaviour over many
changes. That text holds the project's accumulated reasoning. The owner is
redesigning the kit as a graph of **actions**. Each action is described by one
readable card in this workspace.

Your job is **semantic translation**: read the kit's accepted text, understand
what each statement is for, and carry that meaning into the new structure,
condensed and adapted. You are not designing. The structure is set by the
principles and by sections 5 and 6 of this brief; the content must come from
the kit or from an owner decision in section 6.

Earlier drafts of the cards and shared rules exist in this workspace. The
owner considers them unreliable: they were written from summaries, and some of
their content is made up. **Do not read them or start from them.** Every rule
and fact you write is derived from the kit's text through the passes in
section 8, and the ledger proves it.

Every normative statement in your source set ends up in exactly one place: a
card, a shared rule, a mechanics candidate, or dropped for a stated reason.
The ledger records which, so the owner can trust the result without reading
the sources.

## 2. Your assignment

Your launch prompt names:

- the **workflow** whose sources you inventory (here: Change Initiate);
- the **card** you write in full (here: `change-initiate.frame-objective`).

You inventory the **whole source set** for the workflow, but write only the
named card. Statements that belong to other actions are classified to them in
the ledger and left for their own runs.

## 3. Read first, in this order

1. `docs/principles.md`: the owner's principles. Every choice must fit them.
   Principle 9 describes this task. Principles 10–14 are recent and matter
   most here: roles, context, efficiency, transitions, and meaning made in
   conversation.
2. `docs/kit-map.md`: how the kit's skills, standards, specs and runtime fit
   together. Use it to find where a statement's owning text is, and to tell
   accepted text from prior art.
3. `docs/artifacts.md`: the files the proposing workflows write, and when.
4. `docs/context-transitions.md`: the current answers on context and model at
   each transition. Rows marked *kit* or *owner* are settled; rows marked
   *open* are not yours to decide.
5. `schema/card-template.md`: the card's sections and what each holds.
6. `docs/method.md`, section "How a card is meant to read".
7. `conversion/<workflow>/sources.txt`: your source set, in the kit.

The kit is at `<kit>`, commit `791b4317`
(`main`). Read it; never modify it.

**Use accepted kit text only.** Active or paused kit changes, roadmap items and
other projects' changes are prior art (see the kit map); don't treat them as
the kit's behaviour.

## 4. Names

The kit's text comes in three kinds: **skills** (one per workflow, telling the
agent what to do), **standards** (shared guidance that several skills cite)
and OpenSpec **specs** (requirements). In the new design these become
**procedures** (on cards), **shared rules** (in `rules/`, one rule per file)
and **specs** (on cards, and for rules). The mapping is not one to one: a
skill paragraph may become a shared rule, and a standard's sentence may be a
duty of only one action. Classify by what the statement does, not by the kind
of file it came from.

Write in the new names. Use kit file names only in the ledger's Source column
and the card's "Sources in today's kit".

## 5. The Change Initiate actions

The kit's single Change Initiate skill becomes these actions. Assign each
statement to the action where the work it describes happens. This sequence is
the owner's own description; follow it even where today's skill orders things
differently.

| Action | What happens there |
|---|---|
| `intake.start` | The owner's request becomes a tracked matter at once (D9). How is still open. |
| `change-initiate.frame-objective` | In conversation with the owner, find the smallest objective worth doing on its own and what "done" means: the definition of done, how it will be measured, and what is essential. Establish the relationship to roadmaps and improvement packets; check duplication and overlap; challenge the objective for minimum sufficiency. Ends at **Approval 1**: the owner approves the objective in the conversation, and it is written to `objective.md` (D1). |
| `research.plan` | Decide what must be learned before a solution can be chosen: which sources, how deep, and whether in this session or by a fresh explorer (section 7). Write it as the Plan part of `research.md`. Ask the owner only if the research has a cost or effects. |
| `research.run` | Carry out that research without changing anything else. Write the Report part of `research.md`: findings, credible alternatives and limits for the planner. |
| `change-initiate.propose-meaning` | In conversation, turn the approved objective and the findings into a solution: credible alternatives and the recommendation, the design, effects on each host, acceptance gates, architecture, agents and launches, and whether to proceed to execution after a clean review. Challenge the solution against the objective for minimum sufficiency. The owner asks questions and the two of you shape the final solution together. Ends at **Approval 2**: the owner approves the solution in the conversation. |
| `change-initiate.author` | Complete the OpenSpec plan from what was approved, check it, commit it and hand it to Plan Review. It makes no new decisions; anything it can't write from the approvals goes back to the owner. |

Other actions may receive statements too, for example `plan-review.preflight`
(review placement and rigor) or `change-update.revise` (editing a plan that
already exists). The action ids are the file names in `actions/`; read only
their front matter (`title`), not their bodies.

## 6. Owner decisions that override today's kit

When the kit's text conflicts with one of these, the decision wins. Classify
the statement `superseded:D<n>`; don't raise it as a conflict. Raise a
conflict only when a decision leaves the kit's intent genuinely unresolved, or
when two kit statements conflict with each other.

- **D1. Meaning is made in conversation and written once approved.** The
  files are described in `docs/artifacts.md`.
  - The objective is co-created with the owner in `frame-objective` and
    approved there (**Approval 1**). Only then is it written, to
    `objective.md`: objective, definition of done, measures of success,
    essentials and non-goals, origin and relationships.
  - `research.md` is one file in two parts, used like the task ledger:
    `research.plan` writes the Plan (numbered questions), and the research
    agent in `research.run` writes the Report (an answer under each number).
  - The solution is co-created in `propose-meaning` and approved there
    (**Approval 2**). `propose-meaning` writes nothing. `author` then writes
    the OpenSpec plan in its normal structure (proposal, specs, design,
    tasks); the proposal's Why points to `objective.md`.
  - Conversation that hasn't been approved stays in the session. The session
    can be resumed or forked, but it is not a source of truth.
  - The kit's single pre-write confirmation of protected planning meaning is
    replaced by these two approvals. Acceptance and completion is a third
    approval, in Change Review.
  - The same start (objective, then research) is shared with Improvement
    Capture and Roadmap Develop; only the destination differs.
- **D2. One shape for proposing workflows:** frame → research.plan →
  research.run → propose → author. **Explore** names the conversational stance
  of the upstream `openspec-explore` skill: curious, visual, questioning,
  following the thread. Use that stance in the owner dialogues of
  `frame-objective` and `propose-meaning`. **Research** names gathering
  evidence; it is its own pair of actions.
- **D3. The frame is the authority; a session records it** (principle 5).
  Once set with the owner, work continues across sessions and governed
  transitions until a boundary: a different target, a transition the frame
  doesn't permit, a change of mode, or a decision reserved to the owner. Each
  session records its parent, the frame it inherited (including the session
  where it was first authorized) and the action it started at. A handoff is the
  same contract on every edge.
- **D4. Owner dialogue and approvals are procedure steps.** An approval travels
  forward as the next action's input. The owner's reply returns to the action
  that asked.
- **D5. The invoking action decides the next context and model** (principle
  13). Each disposition says whether the next action continues in this
  session, starts fresh, or forks an earlier session, and which model role it
  needs, with the reason. When a review gets a fresh context follows the kit's
  current criteria (coverage and rigor), which the owner keeps for now. Change
  Initiate doesn't review or calibrate review; Plan Review's preflight does.
- **D6. Sequences go to Roadmap Develop.** A sequence of objectives, or
  strategy-level substance, routes there.
- **D7. External Advisory is dropped.**
- **D8. Same-context rewrite and Manage Documentation are out of scope.** They
  belong to a separate documentation improvement. Statements whose only duty is
  invoking the rewrite go `superseded:D8`. The plan's own documentation duty
  (which docs the change must update) still belongs to `author`.
- **D9. Nothing gets lost.** What the owner starts is tracked at once; the
  mechanism is open (`intake.start`). The worktree is created as soon as
  Change Initiate starts.
- **D10. Specs lead.** The owner manages specs; procedures and rules implement
  them and are tested against them.
- **D11. Mechanics are not judgment.** State declarations, footers,
  `confirm-frame` commands, helper invocations, schema-reported paths and
  similar machinery go to `mechanics:` (section 8, pass 2) unless the card must
  tell the agent to decide something with them. A procedure step still names a
  helper it calls.
- **D12. Roles are separate** (principle 10). The planner never implements;
  the executor never changes the plan; reviewers and explorers change nothing.

## 7. Research: sources and boundary

Needed to classify research statements correctly, and by `frame-objective`
when it says what comes next.

Research draws on three kinds of evidence: the repository (code, specs,
records, history), external evidence (documentation, sources outside the
project) and experimental observation. Its depth is proportional (principle
8): none, repository reading, external research, or a bounded experiment, and
it stops once the decision is resolved.

An explorer may read, research externally, run read-only commands, and run a
bounded experiment in scratch space only when the approved research plan names
it (with any cost the owner approved). These belong in the change's own plan
instead: anything that changes project files, hosts, services or data; an
experiment that needs readiness work first; and checks that prove delivery.
Choosing an experiment doesn't authorize running it.

## 8. Method: six passes

Do the passes in order. Each pass works over the whole source set before the
next starts, except that pass 4 writes only your card.

### Pass 1. Inventory, near-verbatim

Make one ledger row per **duty**: something the agent must do, must not do,
must check, or a condition or exception that changes what it does.

- **Spec:** one row per `### Requirement:`, its scenarios included. Split it
  only when it holds separate duties going to different destinations; split
  rows share the source.
- **Skill and standard sections:** one row per paragraph or bullet that carries
  a duty, numbered `¶<n>` within the section (`#Required context ¶2`). A
  section with no duty (navigation, links) gets one row, `out-of-scope:no
  duty`.
- Structural headings (`## Purpose`, `## Requirements`) get one row each,
  `out-of-scope:structural heading`.
- **Statement** is near-verbatim: the kit's own words, shortened only by
  cutting, not by rewording. Keep every condition, exception and limit. The
  meaning is interpreted in pass 2, not here.
- The same duty often appears in the skill, the spec and a standard. Give each
  source its own row; pass 2 points them at the same item. That is how merging
  stays visible.

### Pass 2. Classify

Read each row in its source context and decide what the statement is **for**:
what goes wrong for the owner if the agent ignores it. Then give it exactly
one destination:

| Destination | Use for |
|---|---|
| `card:<action>/spec` | What must hold for that action. |
| `card:<action>/procedure` | How the action does its work: steps, owner dialogue, owner stops. |
| `card:<action>/facts` | What the agent is given at invocation. |
| `card:<action>/input` | What arrives with the invocation. |
| `card:<action>/on-invocation` | What is prepared before the agent starts. |
| `card:<action>/dispositions` | Where the action routes next: context, model and payload. |
| `rule:rule.<name>` | A duty that applies in more than one action (pass 3). |
| `mechanics:invocation` | Done by the runtime when an action is invoked (session, state, delivery). |
| `mechanics:helper` | Done by a helper command the procedure calls. |
| `mechanics:record` | A record format or field (frames, packets, footers, receipts). |
| `superseded:D<n>` | Replaced by owner decision D<n>. |
| `out-of-scope:<reason>` | Not part of the action design; say why in a few words. |
| `conflict:C<n>` | Needs the owner; describe it in `for-owner.md`. |

For rows going to your card's procedure, facts or spec, fill **Step** with the
procedure step that uses it. You may number steps provisionally and renumber
in pass 4. Use `-` where no step applies.

A statement that is both a shared rule and a requirement of this card goes to
the rule. The card references the rule; it never copies it. Put a card
requirement only where this action needs something beyond the rule.

### Pass 3. Derive the shared rules

No rule ids are given in advance. Propose a rule when the rows show a duty
that applies in more than one action: rows routed to different actions say
the same thing, or the owning text is a standard cited by several workflows.

- One rule per `## rule.<name>` heading in `rule-candidates.md`. Name it by
  how it is used (`rule.check-duplication`, not `rule.operations-section-4`).
- Under each heading: the rule in plain condensed prose, keeping every
  condition and exception; the actions that apply it; why it matters to the
  agent's judgment; and the ids of every row it comes from.
- Don't edit `rules/`. A later pass merges candidates from all workflows.

Rows going to `mechanics:` are listed in `mechanics-candidates.md`, grouped by
mechanism, with one line each on what the runtime or helper must do.

### Pass 4. Write the card

Write `actions/<card>.md` from scratch, from the rows that go to it, in the
template's sections. Replace the whole file.

- **Order:** everything follows the order of the procedure. Facts and rules
  are listed in order of first use, and each one names the step that uses it
  and why the agent needs it there. A fact or rule no step uses is removed.
  Requirements follow the order of the steps they govern.
- **Condense:** merge statements that say the same thing, use plain words, and
  drop machinery the owner doesn't need to see. **Keep** every condition,
  exception and limit, and keep a reason wherever it guides judgment. Don't
  paraphrase a condition away.
- **Adapt:** express the kit's intent in the new structure: owner dialogue and
  approvals as procedure steps, approvals as the next action's input, routes as
  dispositions with their context and model (D5). Where a decision in section
  6 changes the intent, follow the decision.
- **Procedure:** numbered steps. Each step names the facts and rules it uses
  and the helpers it calls. The ledger's Card item is `Procedure <n>`.
- **Spec:** `### Requirement: <name>` blocks, each with at least one
  `#### Scenario:` block that is a **test condition**:
  - **WHEN**: the setup and what the owner says or does;
  - **THEN**: the observable result: what the agent says, asks, writes, or
    does not do;
  - **Checked by:** `mechanical check`, `evaluator reading the transcript`, or
    `owner`.

  Carry over the kit's own scenarios where they apply, adapted. The kit's
  guidance evaluations (`tests/guidance-evaluation-*.json`) show the shape of
  an evaluator-checked case. Every requirement must be named by a ledger row's
  **Card item**; a requirement that comes only from an owner decision gets a
  row with source `decision:D<n>`.
- **Sources in today's kit:** at the bottom, `path#exact heading` locators for
  the main sources. They must resolve.
- Keep the front matter (`owner:` labels, `routes:` with `context: same |
  fresh | fork`) consistent with the Procedure and Dispositions. Every route id
  appears in bold under Dispositions.
- No source citations in the card's body; traceability lives in the ledger.

There is no length target. A good card is as short as it can be while keeping
every duty its rows carry.

**Replay case.** The owner will test this card by replaying a real request.
`reliable-long-runs` (in the `paseo-remote-exec` project) began in pi session
`01a14f51` (`~/.pi/agent/sessions/--home-ubuntu-Dev-paseo-remote-exec--/`).
You may read the start of that session to check that your procedure would have
framed that request well, and add a scenario from it. Don't run anything from
it.

### Pass 5. Self-audit

Re-read every source section against its rows and the card:

- every condition, exception and limit in the source survives somewhere;
- every card step, fact, rule and requirement traces to rows;
- the card reads in procedure order and a fact or rule appears only where used;
- the classification would make sense to someone who has read only the source.

List what you corrected, in one line each, in `for-owner.md`.

### Pass 6. Independent audit (not yours)

After you finish, a fresh reviewer audits the conversion against the sources.
It reviews and recommends; it changes nothing. Then the owner spot-reads. You
don't launch or perform this pass.

## 9. Outputs

All under `~/Dev/osgk-design`:

1. `conversion/<workflow>/ledger.md`: one Markdown table with the header
   `| Row | Source | Statement | Destination | Step | Card item | Note |`.
   - **Row:** `R1`, `R2`, … in source order.
   - **Source:** `` `<kit path>#<exact heading>` ``, plus ` ¶<n>` for skill and
     standard paragraphs, or `` `decision:D<n>` ``.
   - **Statement:** near-verbatim (pass 1).
   - **Destination:** from pass 2, in backticks.
   - **Step:** the procedure step number, or `-`.
   - **Card item:** for rows going to your card, `Requirement: <name>`,
     `Procedure <n>`, or the section name; several separated by `; `. For other
     actions, a short suggested item or blank.
   - **Note:** what a reviewer needs, such as how rows were merged or why a
     row was read the way it was.
2. `actions/<card>.md`: the new card.
3. `conversion/<workflow>/rule-candidates.md` (pass 3).
4. `conversion/<workflow>/mechanics-candidates.md` (pass 3).
5. `conversion/<workflow>/for-owner.md`, at most about one page, in procedure
   order where it refers to the card:
   - **Conflicts:** `C<n>`, the kit text in brief, the options, your
     recommendation.
   - **Material drops:** `out-of-scope` or `superseded` rows the owner might
     reasonably want to keep, one line each.
   - **Self-audit corrections** (pass 5).
   - **Assumptions** you made about this brief.
   - **Counts:** rows by destination (copy the checker's summary).

## 10. Checks before you finish

Both must report 0 problems:

```
node bin/check-ledger.mjs <workflow> <card>
node bin/render.mjs
```

The ledger checker verifies that:

- every heading in the source set has a row;
- every destination uses the vocabulary, and card rows name a step;
- every `rule:` row is listed under its heading in `rule-candidates.md`, every
  `mechanics:` row in `mechanics-candidates.md`, and every conflict in
  `for-owner.md`;
- every requirement on the card is named by a row, and every scenario has a
  Checked by line;
- facts and rules name existing steps, in order of first use, and every listed
  rule is used by a step.

It can't check your judgment. The independent audit spot-reads rows against
the sources.

## 11. Do not

- Modify the kit, `rules/`, `docs/`, `schema/`, `bin/` or any card other than
  the one assigned.
- Read or reuse the earlier draft cards' bodies or `rules/`.
- Add requirements without a source row or a decision.
- Add sections, fields, tags or concepts beyond the template.
- Rewrite the boundaries in section 5. If one seems wrong, say so in
  `for-owner.md` and follow it anyway.
- Launch other agents, start services, or publish anything.

## 12. Finish

Commit your outputs only, with the message given in your prompt. Then reply
with:

- the checker's row counts;
- the conflicts list;
- anything in this brief that was unclear or that you had to assume.
