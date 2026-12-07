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
is shaped by the template's sections. Its header, which names one target, is at the
foot, under `## Record`.

- Name one target. If no capability covers it, the target is
  `new` (`--for new`).
- Each evidence entry and each review entry asks "What could be improved":
  every answer is offered as a follow-up and named there by its id, or "none".
- A worker does not run the command. It writes one bullet for each under
  "What could be improved": `- <summary> · why: … · seen: … · for: <capability>`. When the
  result is taken, the command files each one as an `offered` follow-up (for
  the capability the text names, else `new`) and lists them.

Writing the file changes nothing else: no scope is added and no other
action starts.

## A defect in the kit

A defect in the kit itself, found during other work, is a follow-up like
any other, for the kit. Do not fix it inside the work in hand, and do not
work round it silently: the follow-up says what you did instead.

In a project that has the kit installed, file it in the kit, not in the
project: `bin/govkit follow-up add --kit …` finds the kit's repository on
this host (under `~/Dev` or among Paseo's projects; only the one whose origin is the install record's source), files the follow-up on
the kit's records branch as `offered`, seen in `direct work` and naming the
project, and writes nothing in the project. If it finds no kit it refuses
and says where it looked. In the kit, `--project <name>` does the same.
The kit's planning puts every offered follow-up that no open plan
will ask about to the owner at its intent stop.

`direct work` is the label a follow-up stores when it was noticed in work
that had no plan: operational or read-only work, or a project's agent filing
for the kit. It names no way of working; work that changes the project has
a plan, and its follow-ups name it.

If it blocks the work, take the route `blocked` and name the follow-up. The
defect is corrected in a small change of its own, which is merged first; the
blocked work then goes on with the corrected kit.

## The owner decides, once

At the next owner stop, show every `offered` follow-up this work raised and ask
about them in that stop, with a recommendation for them. Simple work is asked
once and does not stop again: a follow-up it offers is named in its report and
put to the owner at the next ask about what is wanted, as is one offered by
work that had no plan. Then set its status:

- `open`: the owner said yes. `planning` will
  read it.
- `dropped`: the owner said no. Add their words.
- `done`: the work is done, or was overtaken. Add how, with the owner's
  words: `govkit follow-up set <id> done --owner "<words>"`. It is not a no.

At the completion of work beyond the simple path the order is: the check (`accepted --check`, which lists the
offered follow-ups), one ask that lists every offered follow-up, then each
set `open` with the owner's words, then the route. One yes accepts, merges
and keeps them all.

When the owner raised the item themselves, write it as `open` with their
words and do not ask again.

`completion` does not ask for acceptance while a follow-up this change raised
is still `offered`. Simple work has no acceptance ask, and a follow-up it
offered does not hold its merge.

## At the target

`planning` reads the `open` follow-ups as input to verify, not as approved scope. Each is recorded in the
approval entry as taken up, left or not applicable. One that is taken up becomes part of a wanted item, which the owner
approves in the usual way, and its status becomes `taken`, naming the item.
One that is left stays `open`.
