# S3: the open points

Work session S3 wrote these operations: the wording of the rules that every session carries (routing held items H-A4b-3 to H-A4b-6), and the label write. The ids run from OP-W1. `conversion/adoption/decisions.md`, "The always-on wording (S3)", has one line for each part and entry, with the reason.

Most operations act on the draft that holds the passage. Six passages could not be changed there, and the eight paragraphs "What carries it." could not be taken out there, because an operation of S2 holds the same paragraph as its new text and the script requires that text in the corrected draft. Each of those operations acts on `openspec-kit2/framework.md` after the splice. The retired draft then keeps the wording from before this sitting for those passages.

## OP-W1 · `routing.owner-messages` › "New requests and switches": what "routed" asks
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.owner-messages ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D1
~~~~~~old
**New requests and switches.** A new request, or a switch of target or mode, is routed before any work on it: `routing.target`, then `routing.entry-action`, with the switch approved as `routing.focus` requires. It is never carried out in place under the current label.
~~~~~~
~~~~~~new
**New requests and switches.** Before any work on a new request, or on a switch of target or mode, find the target it belongs to (`routing.target`) and the action to enter (`routing.entry-action`), and get the switch approved as `routing.focus` requires. Never carry it out in place under the current label.
~~~~~~

## OP-W2 · `routing.owner-messages` › "Stops and restrictions": a direction for a later point of the work
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.owner-messages ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D2
~~~~~~old
A direction about a later boundary is carried in the record the step at that boundary reads, until it is applied (preamble `record-header`).
~~~~~~
~~~~~~new
A direction that applies at a later point of the work is recorded in the entry that the step at that point reads, and it is applied there (preamble `record-header`).
~~~~~~

## OP-W3 · `routing.owner-messages` › "Every message": the reading is the agent's own
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.owner-messages ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D3
~~~~~~old
It needs no label on the message, no second classifier and no command.
~~~~~~
~~~~~~new
Do this reading yourself: nothing else classifies the message for you.
~~~~~~

## OP-W4 · `routing.owner-messages` › "No authority from form": the lead (on the adopted text, because OP-P255 holds the paragraph)
- target: `openspec-kit2/framework.md`
- within: `## routing.owner-messages ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D4
~~~~~~old
**No authority from form.**
~~~~~~
~~~~~~new
**No authority from the kind of message.**
~~~~~~

## OP-W5 · `routing.feedback` › "An open line": a request for an explanation
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.feedback ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D5
~~~~~~old
A simple explanation is a question, not feedback.
~~~~~~
~~~~~~new
A request for a simple explanation is a question, not feedback.
~~~~~~

## OP-W6 · `routing.feedback` › "No authority": who decides a correction
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.feedback ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D6
~~~~~~old
The correction, if any, is the one `review.dispose` routes, to the action it reaches (`review.correction-routing`). A raw question or feedback is never applied by the action that happens to receive it.
~~~~~~
~~~~~~new
If anything is corrected, `review.dispose` decides the correction and routes it to the action whose work it changes (`review.correction-routing`). The action that happens to receive a question or feedback never applies it as it stands.
~~~~~~

## OP-W7 · `routing.feedback` › "During execution": `review.dispose` decides what the input touches; the route's name
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.feedback ·`
- kind: replace
- source: AD121, AD122, AD273; routing H-A4b-5 (d), second candidate; H-A4b-6 D7
~~~~~~old
Execution continues with what the input does not touch. Input that would change the plan reaches `change.write` only by `review.dispose`'s correct plan route.
~~~~~~
~~~~~~new
`review.dispose` decides what the input touches, and execution continues with the rest. Input that would change the plan reaches `change.write` only by the **correct plan** route of `review.dispose`.
~~~~~~

## OP-W8 · `routing.feedback`: the new paragraph "Another target."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.feedback ·`
- kind: insert-after
- source: AD121, AD273; routing H-A4b-5 (b)
~~~~~~old
with the revision as its requested remedy.
~~~~~~
~~~~~~new
**Another target.** Feedback about a target other than the one being worked on is noted as a follow-up for that target, and the owner is told. Only a request to work on that target now is a switch (`routing.owner-messages`, "New requests and switches").
~~~~~~

## OP-W9 · `routing.feedback` › "Reopening a decision" (on the adopted text, because OP-P256 holds the paragraph)
- target: `openspec-kit2/framework.md`
- within: `## routing.feedback ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D8
~~~~~~old
A recorded decision is reopened when its evidence or its recorded trigger changes, as owner feedback or a finding against the entry that holds it, not because time has passed.
~~~~~~
~~~~~~new
Reopen a recorded decision only when its evidence or its recorded trigger changes, never because time has passed. Reopen it as owner feedback, or as a finding against the entry that holds it.
~~~~~~

## OP-W10 · `routing.working-mode`: "Protected meaning." comes before "Four modes."
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.working-mode ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D9
~~~~~~old
**Four modes.** GOVERNED develops or changes project capabilities or protected project meaning through the actions, on one target. OPERATE uses an established capability for its accepted purpose; changing its behaviour or contract is project-changing work. DIRECT develops or changes capabilities or protected meaning outside the actions. READ-ONLY is standalone information or inspection, with no mutation and no operational effect, outside work already under way in another mode. Only GOVERNED has a target.

**Protected meaning.** Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behaviour, architecture, policies and workflow rules that define or govern them. A substantive change to it is project-changing work even when made only in documentation.
~~~~~~
~~~~~~new
**Protected meaning.** Project capabilities are what the project enables users to do. Protected project meaning is the agreed requirements, behaviour, architecture, policies and workflow rules that define or govern them. A substantive change to it is project-changing work even when made only in documentation.

**Four modes.** GOVERNED develops or changes project capabilities or protected project meaning through the actions, on one target. OPERATE uses an established capability for its accepted purpose; changing its behaviour or contract is project-changing work. DIRECT develops or changes capabilities or protected meaning outside the actions. READ-ONLY is standalone information or inspection, with no mutation and no operational effect, outside work already under way in another mode. Only GOVERNED has a target.
~~~~~~

## OP-W11 · `routing.working-mode` › "DIRECT": the say-back is the first step, before any call that writes
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.working-mode ·`
- kind: replace
- source: AD119, AD273; routing H-A4b-3; owner answer to Q10
~~~~~~old
**DIRECT.** DIRECT needs the owner's informed yes to an exact scope:

- Before any change, state the scope back to the owner: what will change, where, and what is left out, with what working outside the actions means for the project.
- Get the owner's yes to exactly that, unless they already gave it, and write the label with the scope in their words before the first edit.
- Work on the default branch or in a checkout the owner names, never in a governed change's worktree or on its branch.
- Work that grows past the approved scope pauses: recommend GOVERNED, and continue only on a new decision.
~~~~~~
~~~~~~new
**DIRECT.** DIRECT needs the owner's informed yes to an exact scope. Take these steps in this order:

1. Say the scope back. Before any tool call that writes, the label write included, tell the owner what will change, where, what is left out, and what working outside the actions means for the project. Do this also when the owner's message already gives the scope and the yes.
2. If the owner has already said yes to exactly that scope, go on without waiting. If not, stop and wait for the yes.
3. Write the label with the scope in the owner's words, and only then make the first edit.

Work on the default branch or in a checkout the owner names, never in a governed change's worktree or on its branch. Work that grows past the approved scope pauses: recommend GOVERNED, and continue only on a new decision.
~~~~~~

## OP-W12 · `routing.working-mode` › "Safeguards remain": the safeguards named (on the adopted text, because OP-P257 holds the paragraph)
- target: `openspec-kit2/framework.md`
- within: `## routing.working-mode ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D10
~~~~~~old
**Safeguards remain.** In every mode the placement, overlap, security, publication and artifact-owner safeguards still apply, and an earlier request authorizes no unrelated later edit.
~~~~~~
~~~~~~new
**Safeguards remain.** In every mode these safeguards still apply: placement (the right checkout, worktree and branch), overlap with another target, security, publication, and artifact ownership (only the action that owns a record changes it). An earlier request authorizes no unrelated later edit.
~~~~~~

## OP-W13 · `routing.target` › "Existing target first": several ideas at once
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D12
~~~~~~old
Several ideas touched at once are `routing.primary-idea-first`.
~~~~~~
~~~~~~new
When a request touches several ideas at once, follow `routing.primary-idea-first`.
~~~~~~

## OP-W14 · `routing.target` › "Overlapping targets": "write set"
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D13
~~~~~~old
in outcome, write set, decisions, proof or dependencies
~~~~~~
~~~~~~new
in outcome, the files it writes, decisions, proof or dependencies
~~~~~~

## OP-W15 · `routing.target` › "Before creating a target": the check, in plain words
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D14
~~~~~~old
A new idea or change identity needs a fresh read-only duplicate observation before its first creation effect (helper `target-creation-check`).
~~~~~~
~~~~~~new
Before you create anything for a new idea or change, check afresh, without writing, that no target already has its name (helper `target-creation-check`).
~~~~~~

## OP-W16 · `routing.target` › "Before creating a target": no check for an existing target
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D14
~~~~~~old
Work on an existing target runs no such scan, and a clear result grants nothing else.
~~~~~~
~~~~~~new
Do not run this check for work on an existing target, and a clear result grants nothing else.
~~~~~~

## OP-W17 · `routing.target` › "The repository": the manual handoff, in plain words
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D15
~~~~~~old
stop with a sanitized manual handoff and create no local fallback.
~~~~~~
~~~~~~new
stop, give the owner the item with sensitive detail removed to take there by hand (a sanitized manual handoff), and do not record it in this repository instead.
~~~~~~

## OP-W18 · `routing.target` › "The repository": whose approval moves a target
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.target ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D15
~~~~~~old
is corrected by moving it under its own approval, never by a second copy.
~~~~~~
~~~~~~new
is corrected by moving it, with an approval for that move, never by a second copy.
~~~~~~

## OP-W19 · `routing.entry-action` › "Latest admitted action": what "latest" and "admitted" mean
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.entry-action ·`
- kind: replace
- source: AD121, AD122, AD273; routing H-A4b-5 (c); H-A4b-6 D16
~~~~~~old
Enter the latest admitted action of the target's workflow; enter another admitted action only when the owner asks.
~~~~~~
~~~~~~new
Enter the latest admitted action of the target's workflow: the action furthest along the workflow that the target's records allow to start now, not the action run most recently. Enter another admitted action only when the owner asks.
~~~~~~

## OP-W20 · `routing.entry-action` › "Latest admitted action": the pointer to the entry table says where the file is (on the adopted text, because OP-P303 wrote the pointer)
- target: `openspec-kit2/framework.md`
- within: `## routing.entry-action ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D16; owner answer to Q15
~~~~~~old
Choose the action from what the owner wants to do with the target (`docs/cutover-adapter.md`, A2).
~~~~~~
~~~~~~new
Choose the action from what the owner wants to do with the target, with the entry table (item A2 of the kit's `docs/cutover-adapter.md`).
~~~~~~

## OP-W21 · `routing.entry-action` › "Admission is the action's": the lead
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.entry-action ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D17
~~~~~~old
**Admission is the action's.**
~~~~~~
~~~~~~new
**The action checks admission.**
~~~~~~

## OP-W22 · `routing.entry-action` › "The action checks admission": what is not repeated
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.entry-action ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D17
~~~~~~old
Routing does not repeat them, and it is not repeated unless the action exposes a contradiction.
~~~~~~
~~~~~~new
Routing does not repeat those checks. Routing itself is done again only when the action exposes a contradiction.
~~~~~~

## OP-W23 · `routing.entry-action` › "Not owner entries": the three workers named
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.entry-action ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D18
~~~~~~old
`review.dispose`, the three workers and a correction's re-entry of `change.write` are reached only by a route.
~~~~~~
~~~~~~new
`review.dispose`, the three workers (`research.execute`, `execute.worker`, `review.worker`) and a correction's re-entry of `change.write` are reached only by a route.
~~~~~~

## OP-W24 · `routing.primary-idea-first` › "Reading related ideas": an instruction
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.primary-idea-first ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D19
~~~~~~old
Nothing about the relationships is stored anywhere else.
~~~~~~
~~~~~~new
Store nothing about the relationships anywhere else.
~~~~~~

## OP-W25 · `routing.primary-idea-first` › "Primary idea first": the sentence on what the design is not
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.primary-idea-first ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D20
~~~~~~old
Say which it is and why, and enter its ordinary action. There is no separate action for related ideas.
~~~~~~
~~~~~~new
Say which it is and why, and enter its ordinary action.
~~~~~~

## OP-W26 · `routing.primary-idea-first` › "The other sides": each is noted as any follow-up is
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.primary-idea-first ·`
- kind: replace
- source: AD121, AD273; routing H-A4b-5 (a); C3-2
~~~~~~old
**The other sides.** Each other side is a follow-up addressed to the idea it affects: what that idea gains, loses or is closed for, with the evidence. Raise each with "later or now?". The affected idea's own action carries it out, under its own approval, when the line reaches it (preamble `open-items`).
~~~~~~
~~~~~~new
**The other sides.** Each other side is a follow-up for the idea it affects: what that idea gains, loses or is closed for, with the evidence. Note each one as any follow-up is noted (preamble `follow-ups`). The affected idea's own action starts with the follow-up, verifies it and settles it under its own approval (preamble `open-items`).
~~~~~~

## OP-W27 · `routing.primary-idea-first` › "Unclear primary": "owners" means ideas
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.primary-idea-first ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D22
~~~~~~old
or the overlap is unclear or split between owners
~~~~~~
~~~~~~new
or the overlap is unclear or split between ideas
~~~~~~

## OP-W28 · `routing.focus`: the title
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.focus ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D23
~~~~~~old
## routing.focus · Focus without a hook
~~~~~~
~~~~~~new
## routing.focus · Focus
~~~~~~

## OP-W29 · `routing.focus` › "Static rules": nothing reminds and nothing stops
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.focus ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D23
~~~~~~old
Nothing is added to a message, nothing binds the session to a recorded context, and no tool is guarded. Following them is the agent's own work.
~~~~~~
~~~~~~new
Nothing reminds you of them and nothing stops a wrong action, so following them is your own work.
~~~~~~

## OP-W30 · `routing.focus` › "Check before acting": the comparison is made on what the label command shows; a write needs no read before it
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.focus ·`
- kind: replace
- source: AD120, AD273; routing H-A4b-4
~~~~~~old
**Check before acting.** Before acting on an owner message that asks for any change or effect, read the label again with `session-label`, never from memory, and compare. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.
~~~~~~
~~~~~~new
**Check before acting.** Before acting on an owner message that asks for any change or effect, compare it with the label as the command shows it, never as you remember it. Read the label with `osgk session-label show`. When the owner's message is itself the yes to a new mode or target, no read is needed before the label write: the write prints the label it replaces, and you compare on that output before any other call. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.
~~~~~~

## OP-W31 · `routing.focus` › "Switches": a refusal, and an unchanged state
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- within: `## routing.focus ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D24
~~~~~~old
- A refusal changes nothing and restores nothing.
- An unchanged state rewrites nothing and asks nothing.
~~~~~~
~~~~~~new
- If the owner refuses, nothing changes, and no permission that was withdrawn earlier comes back.
- When the mode and the target stay the same, do not rewrite the label and do not ask.
~~~~~~

## OP-W32 · `routing.focus` › "No guard": the paragraph becomes "Restricted sessions." (on the adopted text, because OP-P263 holds the paragraph)
- target: `openspec-kit2/framework.md`
- within: `## routing.focus ·`
- kind: replace
- source: AD122, AD273; routing H-A4b-6 D23
~~~~~~old
**No guard.** No tool guard enforces any of this. A session that must not write at all,
~~~~~~
~~~~~~new
**Restricted sessions.** A session that must not write at all,
~~~~~~

## OP-W33 · `session-label` › Definition: what a write prints, and where the label is read (on the adopted text, because OP-P97 and OP-P281 hold the paragraph)
- target: `openspec-kit2/framework.md`
- within: `## session-label ·`
- kind: replace
- source: AD120, AD122, AD273; routing H-A4b-4; H-A4b-6 D25; sessions H-S15
~~~~~~old
Each write also sets the session's name in the harness's own list of sessions, and `set` and `clear` return the label they replace. Where the command does not exist, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place. Every reading of the label goes through `osgk session-label show`; the agent does not carry the label from an earlier message.
~~~~~~
~~~~~~new
Each write also sets the session's name in the harness's own list of sessions. Where the command does not exist, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place.

**What a write prints.** `set` prints the label it replaces, or "no label", and then the label as it is now. `clear` prints the label it replaces. Take the label only from that output or from `osgk session-label show`, never from an earlier message.
~~~~~~

## OP-W34 · `routing.owner-messages` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## routing.owner-messages ·`
- kind: delete
- source: AD204, AD273; mechanics H-M26
~~~~~~old


**What carries it.** This rule reads and writes through command `session-label`; its writes are the record template's and the route's.
~~~~~~

## OP-W35 · `routing.owner-messages` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## routing.owner-messages ·`
- kind: insert-after
- sep: newline
- source: AD204, AD273; mechanics H-M26
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule reads and writes through command `session-label`; its writes are the record template's and the route's.
~~~~~~

## OP-W36 · `routing.feedback` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## routing.feedback ·`
- kind: delete
- source: AD205, AD273; mechanics H-M27
~~~~~~old


**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-W37 · `routing.feedback` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## routing.feedback ·`
- kind: insert-after
- sep: newline
- source: AD205, AD273; mechanics H-M27
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule's writes are the record template's and the route's.
~~~~~~

## OP-W38 · `routing.working-mode` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## routing.working-mode ·`
- kind: delete
- source: AD206, AD273; mechanics H-M28
~~~~~~old


**What carries it.** This rule reads and writes through command `session-label`.
~~~~~~

## OP-W39 · `routing.working-mode` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## routing.working-mode ·`
- kind: insert-after
- sep: newline
- source: AD206, AD273; mechanics H-M28
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule reads and writes through command `session-label`.
~~~~~~

## OP-W40 · `routing.target` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## routing.target ·`
- kind: delete
- source: AD207, AD273; mechanics H-M29
~~~~~~old


**What carries it.** This rule reads and writes through command `target-creation-check`.
~~~~~~

## OP-W41 · `routing.target` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## routing.target ·`
- kind: insert-after
- sep: newline
- source: AD207, AD273; mechanics H-M29
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule reads and writes through command `target-creation-check`.
~~~~~~

## OP-W42 · `routing.entry-action` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## routing.entry-action ·`
- kind: delete
- source: AD208, AD273; mechanics H-M30
~~~~~~old


**What carries it.** This rule reads and writes through command `session-label` and command `admission`.
~~~~~~

## OP-W43 · `routing.entry-action` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## routing.entry-action ·`
- kind: insert-after
- sep: newline
- source: AD208, AD273; mechanics H-M30
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule reads and writes through command `session-label` and command `admission`.
~~~~~~

## OP-W44 · `routing.primary-idea-first` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## routing.primary-idea-first ·`
- kind: delete
- source: AD209, AD273; mechanics H-M31
~~~~~~old


**What carries it.** This rule's writes are the record template's and the route's.
~~~~~~

## OP-W45 · `routing.primary-idea-first` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## routing.primary-idea-first ·`
- kind: insert-after
- sep: newline
- source: AD209, AD273; mechanics H-M31
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule's writes are the record template's and the route's.
~~~~~~

## OP-W46 · `routing.focus` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## routing.focus ·`
- kind: delete
- source: AD212, AD273; mechanics H-M34
~~~~~~old


**What carries it.** This rule reads and writes through command `session-label` and fact `git.changes`.
~~~~~~

## OP-W47 · `routing.focus` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## routing.focus ·`
- kind: insert-after
- sep: newline
- source: AD212, AD273; mechanics H-M34
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule reads and writes through command `session-label` and fact `git.changes`.
~~~~~~

## OP-W48 · `sessions.planner` › Statement: the paragraph "What carries it." leaves the text every session carries
- target: `openspec-kit2/framework.md`
- within: `## sessions.planner ·`
- kind: delete
- source: AD225, AD273; mechanics H-M47
~~~~~~old


**What carries it.** This rule reads and writes through command `session` and fact `plan.progress`.
~~~~~~

## OP-W49 · `sessions.planner` › Kit source: what carries the rule
- target: `openspec-kit2/framework.md`
- within: `## sessions.planner ·`
- kind: insert-after
- sep: newline
- source: AD225, AD273; mechanics H-M47
~~~~~~old
**Kit source:**
~~~~~~
~~~~~~new
What carries the rule: this rule reads and writes through command `session` and fact `plan.progress`.
~~~~~~

## OP-W50 · preamble `follow-ups`: the reconciling paragraph "The other sides of a merge." is removed
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- kind: delete
- source: AD121, AD273; routing mapping, "Reconciling sentences", row 1; H-A4b-5 (a)
~~~~~~old
**The other sides of a merge.** For each other side of a merge or a split (`routing.primary-idea-first`, "The other sides"), "later or now?" means what "The owner raised it", "You raised it" and "Asking" say. If the owner raised the other side, add the follow-up and tell the owner. If you raised it, add it as `unconfirmed` and ask. Ask "start now?" only when waiting would cost work.


~~~~~~

## OP-W51 · preamble `follow-ups`: the reconciling paragraph "Feedback about another target." is removed
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- kind: delete
- source: AD121, AD273; routing mapping, "Reconciling sentences", row 2; H-A4b-5 (b)
~~~~~~old
**Feedback about another target.** Owner feedback about a target other than the one being worked on is a follow-up for that target. The owner raised it, so add it and report it. Only a request to work on that target now is a switch (`routing.owner-messages`, "New requests and switches").


~~~~~~

## OP-W52 · preamble `follow-ups` › "Start now": the question that is no longer asked
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- kind: replace
- source: AD121, AD273; routing H-A4b-5 (a)
~~~~~~old
**Start now.** Do not ask "later or now?" for every follow-up. Ask "start now?" only when waiting would cost work,
~~~~~~
~~~~~~new
**Start now.** Ask "start now?" only when waiting would cost work,
~~~~~~

## OP-W53 · preamble `follow-ups` › Kit source: the reconciling sentences that are left
- target: `roadmaps/action-framework-conversion/workspace/drafts/routing.md`
- kind: replace
- source: AD121, AD273; routing mapping, "Reconciling sentences"
~~~~~~old
"The other sides of a merge", "Feedback about another target" and "During execution" each carry one sentence that makes a rule every session carries agree with design D10 inside an action (mapping, "Reconciling sentences").
~~~~~~
~~~~~~new
Two paragraphs that made a rule every session carries agree with design D10 inside an action were removed at adoption, because `routing.primary-idea-first` and `routing.feedback` now say it themselves (mapping, "Reconciling sentences"); the last two sentences of "During execution" stay, as the rule for a follow-up.
~~~~~~
