# Runtime: what moves between actions

There is one runtime: the kit's existing action runtime (command → observations →
route → action → instructions + facts + rules + effects). This page names the
few data formats it moves between actions. None of them is an action or a rule.

## The handoff packet (one contract for every edge)
An action ends with a disposition. The disposition's packet is the input to the
next action:

- `disposition` — the typed result (e.g. `plan.complete`)
- `from` / `to` — source action, receiving action
- `target` — the matter (change / roadmap / improvement name)
- `checkpoint` — the commit the receiver works from
- `refs` — committed record locators the receiver needs (findings, dispositions, packets)
- `approval` — what owner approval covers this move (source and words), if any
- `profile` — agent profile for a fresh session, when named

**A fresh session changes nothing about the packet.** The only difference is
that the packet is delivered to a new session instead of the current one.

## Three kinds of mechanical effect
1. **Invocation effects** happen every time an action is invoked, before the
   agent does anything: opening a fresh session or switching model when the
   packet says so, recording the invocation, rendering the materialization.
   A disposition is nothing more than the invocation of the next action, so
   "disposition effects" are the receiving action's invocation effects.
2. **Helpers** are mechanical operations the agent chooses to invoke during
   the procedure (validate, archive rehearsal, checkpoint, launch a worker,
   write a record). They may do large chunks of work but run only when the
   agent calls them.
3. **Judgments and tasks** are not effects: they are what the agent produces
   by following the procedure with the context it was given (packet, facts,
   and rules as schema §8b delivers them).

## Agent profile as input
The packet's `profile` (planner, deep planner, architect, worker, supervisor,
explorer…) is an input to actions that launch or run under a named agent,
per the proportional-review change's agent naming (3b/3c).

## Materialization
The receiving action takes the packet as input; the runtime renders the
agent-facing materialization of that action: its procedure, the facts it
requested, the rules it references as schema §8b delivers them (a `pasted` rule in full the first time the session is given it, then in one line; a `linked` rule in one line; a `fetched` rule not at all, since the agent prints it with `osgk rule <id>` when its situation arises), and the packet. This is what the existing
runtime does today for `governance.confirm-frame`.

## Session metadata
**A session records authority; the frame grants it.** Working mode and, when
governed, the frame (target, authorized entry, authority provenance) are set
with the owner. Once set, work continues through permitted governed
transitions (for example from Change Initiate to Complete) across any number
of sessions without re-authorizing, as long as it stays inside the frame. A
different target, an entry the frame doesn't permit, a change of mode, or a
decision reserved to the owner is a boundary: it needs owner direction and a
revised frame. This matches the kit's frame rules today ("authorizedEntry
records the workflow entry authorized by the owner, not current workflow
progress"). Owner correction, 2026-10-19; principle 5.

Each session records:
- its parent session and the packet it was given;
- the frame it inherited, including the session where that frame was first
  authorized;
- the action it started at, which may differ from the authorized entry.

From this the session graph (how sessions cascaded through a workflow) can be
rebuilt. This is bookkeeping, not an action and not authority. When a session
is forked to inherit an earlier context (principle 13), the fork records the
session it was forked from as well as its parent.

## Owner control interface (placeholder)
The owner does not interact with OSGK sessions directly. Escalations to the
owner are answered in a meta/control interface, so the owner has one
continuous experience rather than a set of disjoint sessions. An owner
escalation is therefore a message to that interface with the owner-request
payload below, and the owner's reply is delivered back as the packet
`approval` input of the resuming action. Design of the interface is deferred
(see draft-v0 §Dashboard); this is a placeholder.

## Owner requests
A disposition whose `to` is the owner carries: kind (reserved-authority |
direction | blocker | launch-escalation), the exact question, why the owner is
needed, recommendation, options with effects, evidence refs, and the action and
entry route that resumes on reply. *When* to ask is `rule.owner-requests`.

## Intake record
Open question (owner, 2026-10-18): how a started matter becomes a persistent
record before artifacts exist. `intake.start` and `rule.intake-and-tracking`
are drafted; the write route and record location are undecided.

## What exists today vs proposed
- Exists: action definitions, routes, facts, rules, effects, `osgk.action`
  recording, launch helper with a text packet header, model roles, launch-approval.
- Proposed: the packet as a typed contract for all edges; a transition command
  that delivers it (same or fresh); session parent metadata; owner-request payload.
