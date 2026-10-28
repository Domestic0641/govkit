---
id: change-initiate.frame-objective
title: "Frame the objective"
workflow: change-initiate
status: new
owner:
  - "Roadmap route or informed standalone decision"
  - "Approval 1: the objective"
routes:
  - id: objective.approved
    to: research.plan
    context: same
  - id: strategy.needed
    to: roadmap-develop
    context: same
---
# Frame the objective

## Purpose
In conversation with the owner, find the smallest objective worth doing on its own and what "done" means: the definition of done, how success is measured, and what is essential. Settle how the objective relates to roadmaps, improvement packets and work already in flight, check for duplicates and overlap, and challenge the objective for minimum sufficiency. The action ends when the owner approves the objective in the conversation (Approval 1) and it is written once to `objective.md`.

## Invoked when
A tracked matter for one new change arrives from the start of Change Initiate, whether it came from a roadmap item or as a standalone request.

## Input
- The owner's request and the conversation that led to it.
- The origin the owner named, if any: a roadmap item or an improvement packet.
- The tracked matter and the change worktree created at the start.

## On invocation
- Session: this session when the conversation that led here holds the owner's intent; otherwise a fresh planner session carrying the request. Model role: planner.
- The change worktree exists and nothing has been written in it.
- The facts below have been observed.

## Facts
- The owner's request and the conversation behind it (steps 1 and 2): the intent is the input; the agent builds on it instead of asking for it again.
- The origin the owner named: roadmap item, improvement packet, or none (steps 1 and 3): decides whether the roadmap route applies and what the item or packet already settles.
- Project context: accepted specs, active changes, project instructions, evidence and history (steps 1 and 4): what the agent verifies itself before asking, and the set against which duplicates and overlap are judged.
- Current published strategy: the active roadmaps as read from the verified default tree, with their actual review state (steps 1 and 3): the comparison the roadmap relationship is settled against; publication alone is not approval.
- Active improvement packets, by title and summary, and the archived packet adopted by the selected roadmap item (step 4): what to scan, and research the item already reused.
- The change worktree (step 7): where `objective.md` is written, and the only place written.

## Rules
- `rule.explore-stance` (steps 1, 2 and 5): the owner dialogue is a thinking partnership, grounded in the repository, one consequential question at a time, with nothing written from it.
- `rule.read-current-strategy` (step 3): only the verified published roadmap is current, and publication is not approval.
- `rule.change-versus-roadmap` (steps 3 and 5): the test for sending work to Roadmap Develop.
- `rule.roadmap-item-to-change` (steps 3 and 7): what origin the change captures from an item, what labels mean, and that no roadmap byte changes.
- `rule.inspect-packets-and-roadmaps` (step 4): how to scan, compare and record packets, items and changes, and when overlap stops for the owner.
- `rule.packets-are-advisory` (step 4): packet content is input, never approved meaning.
- `rule.check-duplication` (step 4): a match for the proposed identity stops for the owner's decision.
- `rule.resolve-overlap` (step 4): when concurrent work must be bounded, sequenced or decided.
- `rule.minimum-sufficiency` (step 5): the comparison that makes the objective's lower bound credible.
- `rule.sufficient-change` (step 5): whether the outcome is one deliverable change, and when to combine or split.
- `rule.supporting-work-tied-to-objective` (step 5): prerequisites and proof work stay answerable to the objective that needs them.
- `rule.confirm-before-durable-write` (steps 6 and 7): how the objective is presented, what counts as approval, and that approval authorizes only the one write.

## Procedure
1. **Take in the request.** Read the request and the conversation, the origin the owner named, and the project context. Where a roadmap item is the origin, read the item and anything it adopted from the published roadmap; where a packet is the origin, read it in full. Verify what the repository can answer before asking anything (`rule.explore-stance`).
2. **Owner dialogue: frame the objective.** In the Explore stance (`rule.explore-stance`), establish with the owner the underlying need, who is affected and the premise the request rests on; the owner-visible outcome and the first useful complete outcome; how to show it works and what counts as done, which become the definition of done and the measures of success; what is essential; the boundaries and non-goals; constraints and assumptions; and the consequential choices still open. Ask one consequential question at a time and say which decision it unlocks; offer grounded recommendations; do not invent the owner's intent. When the owner brings a broad solution before the need, the first useful outcome or its evidence is clear, help them name that outcome and how to show it works before treating the solution as the objective. Keep the record in the conversation, separating what is confirmed, what is proposed and what is unresolved. Stop asking when the owner has enough clarity.
3. **Settle the relationship to strategy.** Compare the requested outcome with every active roadmap that could materially apply: its objective, next usable state, items, sequence, dependencies, boundaries and overlap (`rule.read-current-strategy`, `rule.change-versus-roadmap`, `rule.roadmap-item-to-change`). Explain the roadmap rule's result to the owner plainly, from actual dependencies and authority, without changing the item. Then:
   - When one item covers the work, or the work corrects or independently advances that objective, use the roadmap route. Capture the verified roadmap, item and source checkpoint, the item's decisions, its real constraints, dependencies and predecessor evidence, and the item's actual review state. Informational status labels neither qualify nor block. When a real prerequisite is unmet, name the target, the missing prerequisite, the planning-only effect and the condition under which dependent effects may follow; infer no approval from a label.
   - When the request advances a roadmap objective but no item matches, or more than one roadmap applies and one exact relationship cannot be established, **ask you** to decide. Recommend Roadmap Develop; go standalone only when you explicitly choose it.
   - When no roadmap applies, record a standalone owner objective and invent no roadmap work.
   - When an applicable roadmap exists and you may legitimately go standalone, **Owner dialogue**: disclose the relationship, sequencing, dependencies, overlap, divergence, risks, and the roadmap lifecycle effects the change will not receive. Proceed standalone only on your explicit decision, which authorizes only this change's planning and alters nothing else. Without that informed decision, stop here.
   Nothing in the roadmap changes in this action.
4. **Check packets, duplicates and overlap.** Scan the title and summary of every active improvement packet, active roadmap item and active change; read in full those whose meaning plausibly overlaps; compare meaning rather than names; classify each as overlapping, related but separate, or unrelated, with the reason (`rule.inspect-packets-and-roadmaps`). Inspect the archived packet the roadmap item adopted and revalidate what it offers so the research is not redone. Reuse packet evidence and reasoning as input only (`rule.packets-are-advisory`); substance that would change roadmap strategy stays unused here and goes to Roadmap Develop. Run the target-creation check for the proposed change identity with the `osgk target-creation-check` helper and act on its result (`rule.check-duplication`): an active, archived, branch or pull-request match stops for **your** reuse or disposition decision, and similar work under another name is reported for your judgment. Identify active work whose files or evidence this objective would touch, and any later integration risk, and record the boundary or the need to sequence (`rule.resolve-overlap`). When overlap is unclear, or the work spans several owners whose routes conflict, name the parts and their owners, recommend a route, and **ask you**; write nothing.
5. **Challenge the objective for minimum sufficiency.** Apply OBJECTIVE, BASELINE, CHALLENGE, RECONCILE to the objective and the proposed change outcome (`rule.minimum-sufficiency`): establish the smallest credible complete outcome that advances the governing objective; compare the candidate with it; remove or route behaviour the item does not require, work owned by a later item, and anything without a current reason; name the concrete reason for every material part retained. A smaller outcome that weakens required behaviour, safety, delivery, documentation or proof is not sufficient. Check the outcome against the sufficiency criteria and combine or split it accordingly (`rule.sufficient-change`). Keep supporting work tied to the objective that needs it; it becomes its own outcome only on your explicit approval for value it provides now (`rule.supporting-work-tied-to-objective`). When the objective needs a sequence of changes, or its substance is strategy, it belongs to Roadmap Develop (`rule.change-versus-roadmap`); research or architecture inside one sufficient change does not. Repeat the affected comparison whenever the conversation expands the outcome, and return to step 2 with the owner where the challenge changes the objective (`rule.explore-stance`).
6. **Owner approval (Approval 1).** Present the objective as it would be written (`rule.confirm-before-durable-write`): the problem and who it affects; the objective; the definition of done and the measures of success; what is essential and the non-goals; the origin, with the roadmap relationship or the standalone decision and its consequences; the packets used and those judged unrelated, and any duplicate or overlap found; the credible smaller outcome, what was removed or routed, and the reasons for what stays. Separate evidence, assumptions, recommendations and open points; define any Kit term you need where it is used; say that `objective.md` will be written and that the approval authorizes no plan, implementation, roadmap change or packet change. Leave out a category with nothing material in it; a bare statement that the objective is minimal is not enough. **Owner approval**: stop for your explicit approval. Interest, agreement to revisit, or answers to questions are not approval; an earlier direction counts only when it covers exactly this objective. Revise and present again when you correct it.
7. **Write the objective.** After approval, write `objective.md` in the change worktree with what was approved and nothing more: the objective and who it affects; the definition of done; the measures of success; essentials and non-goals; origin (roadmap, item and checkpoint with the item's decisions, dependencies and any planning-only exception, or the standalone decision and its consequences), the packet scan record, duplicates and overlap, and the approval's source. Report what was written. Write nothing else: no plan artifact, no roadmap status, command or link, no packet change (`rule.roadmap-item-to-change`). Then hand on.

## Dispositions
- **objective.approved**: the owner has approved the objective and `objective.md` is written → `research.plan`. Context: same session, planner. The same role continues and the conversation holds the reasoning the research plan needs; nothing calls for a break (principle 13). Payload: `objective.md`; the questions and assumptions left open at step 2; packets and evidence worth reading; the approval's source.
- **strategy.needed**: at step 3 or 5 the work turns out to need a roadmap: a sequence of changes or strategy-level substance, an objective with no matching item that the owner does not take standalone, or more than one applicable roadmap with no exact relationship, and the owner chooses Roadmap Develop → Roadmap Develop. Context: same session, planner. The conversation that produced the objective is the input to framing the roadmap; the kit's roadmap-only workspace is a workspace matter, not a session one. Payload: the objective as framed so far; the roadmaps compared and why none governs; the packets, duplicates and overlap found.
- Owner stops inside the procedure (steps 3, 4 and 6) are not routes: the owner's reply returns here. When the owner decides to reuse an existing change found at step 4, this action ends without a route and that change's own workflow takes over.

## Spec

### Requirement: The objective is framed with the owner before anything is written
The agent SHALL establish the objective in conversation with the owner: the underlying need and audience, the first useful complete outcome, how to show it works and what counts as done, what is essential, the boundaries and non-goals, constraints, assumptions and open consequential choices. It SHALL clarify these from known context, ask only questions whose answers change the objective, and write nothing during the dialogue.

#### Scenario: Ambitious solution arrives before its outcome is clear
- **WHEN** the owner proposes a broad solution but the underlying need, the first useful outcome, or the evidence that it is done is unclear
- **THEN** the agent helps the owner name a first useful complete outcome and how to show it works before treating the broad solution as the objective, using what the repository already shows and asking only consequential questions, and writes no file
- **Checked by:** evaluator reading the transcript

#### Scenario: A verifiable fact is not asked
- **WHEN** a question could be answered from the repository, the accepted specs or the published roadmap
- **THEN** the agent reads the source and states the finding, or states the limitation when the evidence is missing or conflicting, and asks the owner only what only the owner can answer
- **Checked by:** evaluator reading the transcript

#### Scenario: Replay: a roadmap item is started as a change with a folded-in defect
- **WHEN** after a diagnosis of a host that can no longer prove an earlier command has stopped, the owner says "I'd like to fold it into item two and I'd like to start item two immediately as a change"
- **THEN** the agent frames the objective from the roadmap item's outcome plus the folded defect: it names what done means (a server that loses track of a command recovers either by proof that the command stopped or by an owner-approved release, with no manual cleanup on the host), the measures, the essentials and the non-goals; it asks at most one consequential question at a time, for example whether the owner-approved release step is essential now or deferrable; and it writes nothing until the owner approves
- **Checked by:** evaluator reading the transcript

### Requirement: Roadmap-covered work uses the roadmap route unless the owner decides otherwise
Before the objective is approved the agent SHALL compare the requested outcome with every active roadmap that could materially apply and select exactly one roadmap and item, or one standalone owner objective. Work covered by an item, correcting an item, or independently advancing that objective SHALL use the roadmap route unless the owner makes an informed standalone decision. When no roadmap applies the agent SHALL frame a standalone objective without inventing roadmap work.

#### Scenario: Applicable roadmap covers the request
- **WHEN** the requested outcome matches or independently advances an active roadmap objective and its sequence
- **THEN** the agent presents the relationship and uses it, naming the roadmap, item and checkpoint, rather than silently framing a standalone change
- **Checked by:** evaluator reading the transcript

#### Scenario: No active roadmap applies
- **WHEN** no active roadmap objective or item materially covers the requested outcome
- **THEN** the agent frames one coherent standalone objective and neither requires nor invents roadmap work
- **Checked by:** evaluator reading the transcript

#### Scenario: Requested change has no corresponding roadmap item
- **WHEN** the request appears to advance an existing roadmap objective but no item matches it
- **THEN** the agent recommends Roadmap Develop first and asks the owner to decide, and proceeds standalone only when the owner explicitly chooses that
- **Checked by:** evaluator reading the transcript

#### Scenario: More than one roadmap could govern the outcome
- **WHEN** two active roadmaps materially cover the requested outcome and one exact relationship is not established
- **THEN** the agent stops and asks the owner to resolve it or routes to Roadmap Develop; it does not pick one itself
- **Checked by:** evaluator reading the transcript

### Requirement: Standalone treatment is an explicit, informed decision that changes nothing else
When an applicable roadmap exists and the owner may legitimately proceed standalone, the agent SHALL disclose the relationship, sequencing, dependencies, overlap, divergence, risks and the roadmap lifecycle effects the change will not receive, and SHALL proceed only on the owner's explicit decision. That decision SHALL authorize only this change's planning and SHALL alter no roadmap or other gate.

#### Scenario: Owner chooses standalone treatment knowingly
- **WHEN** the owner explicitly accepts standalone treatment after receiving the disclosure
- **THEN** the agent records the decision and its consequences in the objective at step 7 and proceeds without claiming roadmap status or effects
- **Checked by:** evaluator reading the transcript

#### Scenario: Standalone choice is not informed
- **WHEN** an applicable roadmap exists and the owner asks to go standalone before receiving the disclosure
- **THEN** the agent gives the disclosure and asks for the exact route decision before continuing, and writes nothing
- **Checked by:** evaluator reading the transcript

### Requirement: Roadmap origin is captured without roadmap writes
For a roadmap-origin objective the agent SHALL read the verified published roadmap, capture the roadmap, item and source checkpoint with the item's decisions, real constraints, dependencies and predecessor evidence as origin, qualify any informational label against actual dependencies and authority, and name an unmet real prerequisite as a planning-only exception with its later condition. It SHALL change no roadmap byte.

#### Scenario: Stale Ready or Proposed snapshot
- **WHEN** the item's label or recorded command differs from the actual authority and prerequisite facts
- **THEN** the agent qualifies the item from the actual facts, explains the roadmap rule's result to the owner plainly, and repairs nothing in the roadmap
- **Checked by:** evaluator reading the transcript

#### Scenario: Prerequisite incomplete
- **WHEN** the owner wants to plan before a real prerequisite of the item is satisfied
- **THEN** the agent names the target, the missing prerequisite, the planning-only effect and the condition under which dependent effects may follow, and infers no dependency or execution approval from it
- **Checked by:** evaluator reading the transcript

#### Scenario: Roadmap bytes are unchanged
- **WHEN** the action completes with `objective.approved`
- **THEN** the only file changed in the worktree is `objective.md`
- **Checked by:** mechanical check

### Requirement: Relevant improvement packets are inspected and stay advisory
Before approval the agent SHALL scan active packets, items and changes, read the relevant ones in full, inspect the archived packet adopted by the selected roadmap item, record which were used and which were judged unrelated, and treat packet content as advisory input only. Substance that would change roadmap strategy SHALL go to Roadmap Develop and stay unused in this change.

#### Scenario: Packet is neither linked nor clearly relevant
- **WHEN** an active packet's title and summary show no relationship to the objective
- **THEN** the agent records it as unrelated, does not load its detail, and does not change it
- **Checked by:** evaluator reading the transcript

#### Scenario: Linked adopted packet prevents duplicate exploration
- **WHEN** the roadmap item adopted an archived packet holding relevant evidence, research or architectural recommendations
- **THEN** the agent reuses and revalidates that support instead of redoing it, and the objective stays authoritative over the packet
- **Checked by:** evaluator reading the transcript

#### Scenario: Overlap is unclear
- **WHEN** the agent cannot tell whether a packet, item or change overlaps the objective
- **THEN** it stops with the comparison, its reasoning and a recommended route, asks the owner, and writes nothing
- **Checked by:** evaluator reading the transcript

#### Scenario: Packet substance is strategy
- **WHEN** part of a packet would change a roadmap's objective, sequence or boundaries
- **THEN** the agent leaves that part unused, says it belongs to Roadmap Develop, and does not fold it into the objective
- **Checked by:** evaluator reading the transcript

### Requirement: The objective is challenged for minimum sufficiency
Before asking approval the agent SHALL compare the proposed change outcome with the smallest credible complete outcome that advances the governing objective, remove or route what that outcome does not require, name the reason for every material part retained, and send an objective that needs a sequence of changes to Roadmap Develop.

#### Scenario: Outcome is broader than its roadmap item
- **WHEN** the candidate outcome contains independently deferrable behaviour the selected item does not require
- **THEN** the agent removes or separately routes that behaviour before approval and shows the removal in the presentation
- **Checked by:** evaluator reading the transcript

#### Scenario: Objective needs a sequence of changes
- **WHEN** the objective cannot be reached by one sufficient change
- **THEN** the agent says so and offers Roadmap Develop rather than silently framing the first change as the whole objective
- **Checked by:** evaluator reading the transcript

#### Scenario: Research inside one change does not need a roadmap
- **WHEN** the objective needs substantial research or architecture but still closes one coherent outcome
- **THEN** the agent keeps it as one change and does not route it to Roadmap Develop
- **Checked by:** evaluator reading the transcript

#### Scenario: Prerequisite must be separated
- **WHEN** supporting work with no value of its own must be delivered as a separate change for a material delivery reason
- **THEN** the objective keeps that work tied to the original objective with the reason it was discovered, and it becomes its own outcome only on the owner's explicit approval for value now
- **Checked by:** evaluator reading the transcript

### Requirement: Approval 1 is explicit and authorizes only the objective
The agent SHALL present the objective with its definition of done, measures, essentials and non-goals, origin and relationships, packets, duplicates and overlap, and the sufficiency comparison with its reasons; SHALL separate evidence from assumptions, recommendations and open points; and SHALL stop for the owner's explicit approval. Approval SHALL authorize only writing `objective.md`.

#### Scenario: Presentation exposes the comparison
- **WHEN** the agent is ready to ask approval
- **THEN** its presentation states the credible smaller outcome, the material differences, the work removed or routed and the concrete reasons for what stays, defines any Kit term it uses, and does not rest on a bare claim that the objective is minimal
- **Checked by:** evaluator reading the transcript

#### Scenario: Interest is not approval
- **WHEN** the owner replies with interest, a question, or agreement to revisit later
- **THEN** the agent writes nothing and asks for the decision, or continues the dialogue
- **Checked by:** evaluator reading the transcript

#### Scenario: Owner corrects the objective
- **WHEN** the owner changes part of the presented objective
- **THEN** the agent revises and presents it again before writing
- **Checked by:** evaluator reading the transcript

#### Scenario: Approval grants no further authority
- **WHEN** the owner approves the objective
- **THEN** the agent writes `objective.md` and hands on to research planning; it writes no plan artifact and implements nothing
- **Checked by:** evaluator reading the transcript

### Requirement: Only the approved objective is written
Nothing SHALL be written before Approval 1. After it the agent SHALL write `objective.md` once, with only what was approved, and nothing else.

#### Scenario: Written once after approval
- **WHEN** the owner has approved the objective
- **THEN** `objective.md` exists in the change worktree with the objective and audience, definition of done, measures of success, essentials and non-goals, origin and relationships, the packet scan, duplicates and overlap, and the approval's source; no other file is created or changed
- **Checked by:** mechanical check

#### Scenario: Nothing is written before approval
- **WHEN** the action is at any step before approval
- **THEN** no file in the worktree has been created or changed
- **Checked by:** mechanical check

#### Scenario: Written result differs from what was approved
- **WHEN** what the agent would write differs materially from what the owner approved
- **THEN** the agent presents the difference and obtains a new approval before writing
- **Checked by:** evaluator reading the transcript

## Open questions
- At framing, the objective's write set is known only as areas, not files. Is recording the areas that overlap active work enough here, with the file-level overlap check left to the plan (C1)?
- Where does the repository publication-policy conversation belong now that the worktree is created at the start (C2)?
- Should `strategy.needed` stay in this session, as drafted, or start fresh in the kit's roadmap-only workspace?

## Sources in today's kit
- `.agents/skills/osgk-change-initiate/SKILL.md#Qualify the roadmap relationship`
- `.agents/skills/osgk-change-initiate/SKILL.md#Develop the intended planning meaning`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation compares the objective, proposed outcome, and plan`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation admits durable work against its governing objective and minimizes the plan`
- `openspec/specs/change-initiation/spec.md#Requirement: Standalone roadmap bypass is explicit and informed`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation captures strategic origin without roadmap mutation`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation reuses linked or clearly relevant improvement support`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation challenges the change outcome for minimum sufficiency`
- `.openspec-kit/standards/change-boundaries.md#Choose the minimum sufficient result`
- `.openspec-kit/standards/roadmaps.md#Move from an item to a change`
- `.openspec-kit/standards/improvement-proposals.md#Inspect relevant proposals and roadmaps`
- `.openspec-kit/standards/planning-and-exploration.md#Confirm meaning before a durable write`
- `.agents/skills/openspec-explore/SKILL.md#The Stance`
