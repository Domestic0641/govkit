# Method: one card per sitting

**Two passes (owner, 2026-10-19).** Sittings now write first-pass cards:
purpose, inputs, context and session, norms, writes and effects, and
dispositions (see `schema/card-template.md` and principle 16). The section
list below describes the earlier card shape, still used by cards not yet
revisited and by second passes.

**Talk, don't fill forms.** Each card (`actions/<id>.md`) is written in plain
sections the owner can read and argue with: Purpose, Invoked when, Input, On
invocation, Facts, Rules, Procedure, Dispositions, Spec, Open questions. The
owner talks; the agent edits the card. The owner never has to name a field.

A sitting: summarise the card in a few sentences → ask one or two real
questions (start with its Open questions) → discuss → the agent edits the card
→ `node bin/render.mjs` → says what changed → the owner gives a verdict:
`accepted` (matches today), `revise` (today's kit text must change) or `new`.
Record it in `STATUS.md` and commit.

How a card is meant to read (owner direction, 2026-10-18):

- **Invoked when** is one sentence. The agent knows why it was invoked; don't
  enumerate entry scenarios.
- **Input** is only what arrives: the previous action's payload, or the
  owner's request. An owner approval from an earlier action arrives here.
- **On invocation** is the mechanical part before the agent starts: same or
  new session, profile, what is prepared.
- **Facts** are what the agent is given. Judgments aren't listed: they are
  what the agent does while following the Procedure with the facts and rules.
- **Procedure** contains the owner dialogue and any owner stop, written as
  steps (**Owner dialogue**, **Owner approval**, **ask you**). There is no
  "owner attention" destination: the owner's reply comes back to the action
  that asked.
- **Dispositions** say: once X has happened → next action, which session,
  and the payload, which is the next action's Input.
- **Spec** holds the normative requirements for this action.

Boundaries: an action ends where the session, the authority or a consequential
decision changes. Not at tool calls, tests or task checkboxes. Being blocked
is always possible and isn't drawn.
