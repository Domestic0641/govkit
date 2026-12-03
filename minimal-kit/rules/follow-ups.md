# Follow-ups

Shared by every action that notices work for another target or reads the
follow-ups for its own.

A follow-up is something noticed that belongs to other work: another
capability, another wanted item, or a capability that does not exist yet.
Something wrong with the work in hand is a finding (rule `findings`), not a
follow-up.

## One line, written when noticed

A follow-up is one line in the project's follow-up list:

`- [offered] <what was noticed, and why it matters> · for: <capability | new capability> · seen in: <plan or "direct work"> · evidence: <where> · note: <file, or none>`

- Name one target. If no capability covers it, the target is
  `new capability`.
- Point to the evidence; do not copy it.
- When the reader at the target will need more than the line can carry (the
  context, why it matters, what the owner said, advice on an approach),
  write a note from the note template and name it on the line.
- A worker does not write to the list. It returns the line, and the note if
  there is one, to the action that handed it the work.

Writing the line changes nothing else: no scope is added and no other
action starts.

## The owner decides, once

At the next owner stop, show every `offered` line this work raised and ask
one question about them all. When the work has no stop of its own, ask at
its end. Then rewrite the bracket:

- `open`: the owner said yes. `purpose` or `planning` for its target will
  read it.
- `dropped`: the owner said no. Add their words.

When the owner raised the item themselves, write it as `open` with their
words and do not ask again.

`completion` does not ask for acceptance while a line this change raised is
still `offered`.

## At the target

`purpose` and `planning` read the `open` lines for their target, with their
notes, as input to verify, not as approved scope. Each is recorded in the
approval entry as taken up, left or not applicable. A line that is taken up
becomes part of a wanted item, which the owner approves in the usual way,
and its bracket becomes `taken: <item name>`. A line that is left stays
`open`.
