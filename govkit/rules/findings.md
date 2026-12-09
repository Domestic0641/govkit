# Findings

Applies: pasted
Summary: A finding is one line in the ledger entry of the action that raised it, settled once by whoever may settle it. A finding on the meaning of a plan the owner has not approved yet is corrected by the planner, and the one ask on the reviewed plan follows. After two rounds of findings since the owner last answered, the owner is asked.

Shared by every action that raises or settles a finding.

A finding is anything a review, a worker or the owner raises against the
work. A blocker is a finding that stops the action that raised it. Owner
feedback on written work is a finding in the owner's words.

## One line, settled once

A finding is one line in the ledger entry of the action that raised it:

`- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`

Whoever settles it rewrites the bracket and adds the reason on the same
line: `accepted`, `narrowed` (say to what), `rejected`, `dropped` or `corrected`.
`govkit finding settle` does it for the planner. No second record is written.

## Who settles it

- **A worker** corrects only what is inside its own unit and marks it
  `corrected`. It returns everything else as `open`.
- **The planner** settles every other finding. It decides what each one
  touches (the meaning, the tasks or the delivery) and writes why on the
  line, saying so where it differs from the reviewer:
  - **purpose, wanted items or meaning:** protected meaning. Revise it as a
    whole in `planning`; a meaning change stops for the owner, who is asked
    once. Then update the tasks.
  - **the meaning of a plan the owner has not approved yet** (a plan with no
    design choice, reviewed before the owner is asked): there is no approved
    meaning to protect, so it needs no stop of its own. The planner corrects
    the plan, its Meaning too, and takes the route `corrected`. The one ask
    on the reviewed plan follows, and tells the owner what the review found
    and what was corrected. A finding that touches a purpose or a wanted
    item still goes to the owner, who approved those.
  - **tasks:** correct the plan in `planning` and take the route
    `corrected`: no owner stop, no new plan review. A Meaning changed only
    in wording goes with `plan written --unchanged "<why>"`.
  - **delivery:** a finding that needs only the delivery corrected takes the
    route `delivery corrected` to `execute`; the planner then re-checks the
    correction.
- A plan with over half its meaning replaced starts again, with a first
  review.
- Something that belongs to other work is not a finding. It is a follow-up
  (rule `follow-ups`).

A finding that does not touch the meaning and is harmless if left to the
executor is a note: `- [note] <the claim> · evidence: <where>`. A review
with notes and no `open` line takes the route `passed`; no review round
follows notes. The `findings` route is for `open` lines.

No route but `findings` is taken while a line is `open`. `corrected`,
`delivery corrected`, `delivered` and `accepted` are refused until each is
settled (`govkit finding settle`).

## Two rounds, then the owner

Work that has been sent back twice since the owner last answered on this
change is not sent back a third time. Every retry that no one supervised
counts, and all count together: a plan review or a delivery review that took
the route `findings`, and an execute that returned findings or was blocked.
The command holds this: it counts, in the plan's ledger, the entries with the
route `findings` or `blocked` since the last approval, completion or
owner-answer entry holding the owner's words, and at three it refuses `plan
written` without a new approval, `corrected` and `delivery corrected`. `start planning`
prints the count. Other words from the owner mid-change do not restart it;
only their answer at a stop does. A plan the owner has not approved yet is
counted in the same way: its corrections before the ask are rounds like any
other.

Then stop, show the owner what keeps failing and why, and ask how to go on.
Pass their answer with `--owner "<their words>"` on the route; the command
records it in the plan's ledger, and the count starts again from it.
