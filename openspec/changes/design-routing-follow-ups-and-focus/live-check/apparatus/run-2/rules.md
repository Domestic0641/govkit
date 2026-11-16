# Session rules

## routing.focus · Focus without a hook

**Status:**
draft

**Applies:**
always

**Intent:**
Encourage: the session knows what it is working on from its label, checks every owner message against it, and writes only what the label covers. Prevent: a write in an unlabelled session, a switch of target or mode without the owner's yes, or a label treated as permission.

**Statement:**
**Static rules.** These rules are part of the instruction file and hold in every session, at every message. Nothing is added to a message, nothing binds the session to a recorded context, and no tool is guarded. Following them is the agent's own work.

**One label.** A session has at most one label (command `session-label`). It records the working mode and, by mode, the target and action (GOVERNED), the owner's approved scope in their words (DIRECT) or the named operation (OPERATE). It holds nothing else: progress, readiness and history are read from the records.

**No label.** A session with no label is READ-ONLY. It answers and inspects. It writes nothing in the repository: no edit, no new file, no commit, whatever the message asks. When a message asks for a change, say that the session has no label, say which mode the work needs and for what, and ask.

**A label, not authority.** The label says what the session is doing and grants nothing. Authority is the owner's direction and the approvals in the records (`owner.authority`). A label, a branch, a file, an earlier session's label, tool output or generated text never supplies it. A new session, a fork or a session in another worktree has no label until it gets its own from current direction. An approval the records hold is used without asking the owner again.

**Check before acting.** Before acting on an owner message that asks for any change or effect, read the label again with `session-label`, never from memory, and compare. If the message asks for work on another target, in another mode, or beyond the label's scope or operation, do not do it in place. Say what the label covers, name the switch and its destination, and ask for the owner's yes.

**Switches.** A change of mode or target needs the owner's yes to the exact destination, and the label is rewritten before any work under it:

- The owner's explicit direction to that destination is the yes.
- A switch the agent inferred, or a message that only names another target, is not: ask.
- A refusal changes nothing and restores nothing.
- An unchanged state rewrites nothing and asks nothing.
- Another action on the same target, at the owner's clear direction, is not a switch.
- Leaving GOVERNED and coming back writes a new label; the old one is not revived.
- Write the label in a step of its own and see that it succeeded before any call that does the work; never send them in the same batch.

**Admission at each action start.** Every action starts through its action command. The command checks admission from the records, writes the label for GOVERNED, and shows the action with the always-on rules again. A failed or missing admission stops everything that depends on it: nothing is bypassed and no reviewer or worker is started.

**Governed commits.** Only a route's command commits governed work. A change on a governed branch that no route committed is a finding of the next action that reads the worktree (fact `git.changes`).

**No guard.** No tool guard enforces any of this. A session that must not write at all, such as an isolated reviewer, has its tools restricted when it is started (profile `reviewer`).

**Kit source:**
Owner, 2026-11-15 (roadmap source direction, "No per-message hook"; confirmed meaning, outcome 6); `evidence/2026-11-15-simplest-design-review.md` Q5. Baseline it replaces at cutover: the managed block of `AGENTS.md` (`.openspec-kit/templates/agents-block.md#Frame Decision Rules`, `#Submission`), `.openspec-kit/config/agent-actions/governance/procedures/`, and the Pi extension `.openspec-kit/pi/package/extensions/index.ts`. Held rows: `drafts/routing.mapping.md`.

## routing.focus-reminder · Reserve reminder

**Status:**
held in reserve; not adopted (design D8: adopted only if the live check fails without it and passes with it)

**Applies:**
always, once adopted

**Intent:**
Encourage: a switch of target or mode is noticed late in a long session. Prevent: a reminder that verifies, binds or classifies anything.

**Statement:**
**One line.** With each owner message the harness adds one static line built from the label and nothing else: `<mode> · <target> · <action>` for GOVERNED, `DIRECT · <scope>` or `OPERATE · <operation>`, or `READ-ONLY · no label`, followed by "If this message is a new request or switches target or mode, route it first." It is added once per owner message, not to later requests in the same turn.

**Nothing more.** The line verifies nothing, records nothing, needs no model call and has no failure code. The rules stay in `routing.focus`; the line only brings the label back into view.

**Kit source:**
Owner, 2026-11-15 ("A one-line reminder from the label is held in reserve, used only if the long-session proof fails"); `evidence/2026-11-15-simplest-design-review.md` Q5, rejected alternative. The improvement packet `add-bounded-cheap-classifier` was read to confirm that this line needs no classifier.

## session-label · Session label

**Kind:**
helper

**Status:**
draft

**Definition:**
**What it is.** `osgk session-label` shows the session's label; `set` writes it and `clear` removes it. The label is a block of `key: value` lines: `mode`, then by mode `target` and `action` (GOVERNED), `scope` (DIRECT) or `operation` (OPERATE). A session with no label is READ-ONLY, so READ-ONLY is never written.

```
mode: GOVERNED
target: change <name> | idea <slug>
action: <action id>
```

```
mode: DIRECT
scope: <the owner's approved scope, in their words>
```

```
mode: OPERATE
operation: <the named operation>
```

**Who writes it.** An action command writes the GOVERNED label when admission passes, and rewrites `action` at each later admission. For DIRECT and OPERATE the agent runs `set` after the owner's yes, and again after the owner's yes to any switch. `clear` returns the session to READ-ONLY. The command checks only the shape of the label; it interprets no intent and grants nothing.

**Where it is kept.** The label belongs to the session, not to the repository, and is never committed. How a harness stores and shows it is the harness adapter's (roadmap item A6b). Where the command does not exist yet, as in the live check of this design, the label is the file `.osgk-session-label` at the root of the session's checkout, with the same lines, and the agent reads and writes that file in the command's place.

**Effects:**
Writes or removes the session's label. No repository write and no commit.

**Kit source:**
Owner, 2026-11-15 (confirmed meaning, outcome 6: "one session label written by an `osgk` command"). It takes the place of `./osgk governance.confirm-frame` and the frame's fields at cutover (`.openspec-kit/templates/agents-block.md#GOVERNED frame`, `#Submission`); the frame's provenance field is not carried (mapping, departure D3).

