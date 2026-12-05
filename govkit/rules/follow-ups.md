# Follow-ups

Applies: pasted
Summary: Work noticed for another target is written as one follow-up file, offered to the owner once, and read by planning for its target. It never joins the work in hand.

Shared by every action that notices work for another target or reads the
follow-ups for its own.

A follow-up is something noticed that belongs to other work: another
capability, another wanted item, or a capability that does not exist yet.
Something wrong with the work in hand is a finding (rule `findings`), not a
follow-up.

## One file, written when noticed

A follow-up is one small file, written from the follow-up template through
the `follow-up` command. It starts with the follow-up in one line. Its body
says why it matters, what was seen, what the owner said and, where it
helps, a possible approach. Its header, which names one target, is at the
foot, under `## Record`.

- Name one target. If no capability covers it, the target is
  `new` (`--for new`).
- Point to the evidence; do not copy it.
- Write what the reader at the target will need and no more. A section
  that does not apply says "none".
- A worker does not run the command. It returns the follow-up's text to the
  action that handed it the work, which adds it.

Writing the file changes nothing else: no scope is added and no other
action starts.

## A defect in the kit

A defect in the kit itself, found during other work, is a follow-up like
any other, for the kit. Do not fix it inside the work in hand, and do not
work round it silently: the follow-up says what you did instead.

If it blocks the work, take the route `blocked` and name the follow-up. The
defect is corrected in a small change of its own, which is merged first; the
blocked work then goes on with the corrected kit.

## The owner decides, once

At the next owner stop, show every `offered` follow-up this work raised and ask
one question about them all. When the work has no stop of its own, ask at
its end. Then set its status:

- `open`: the owner said yes. `planning` will
  read it.
- `dropped`: the owner said no. Add their words.

At completion the order is: the check (`accepted --check`, which lists the
offered follow-ups), one ask that lists every offered follow-up, then each
set `open` with the owner's words, then the route. One yes accepts, merges
and keeps them all.

When the owner raised the item themselves, write it as `open` with their
words and do not ask again.

`completion` does not ask for acceptance while a follow-up this change raised
is still `offered`.

## At the target

`planning` reads the `open` follow-ups as input to verify, not as approved scope. Each is recorded in the
approval entry as taken up, left or not applicable. One that is taken up becomes part of a wanted item, which the owner
approves in the usual way, and its status becomes `taken`, naming the item.
One that is left stays `open`.
