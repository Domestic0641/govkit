# Findings

Applies: pasted
Summary: A finding is one line in the ledger entry of the action that raised it, settled once by whoever may settle it. After two rounds of findings the owner is asked.

Shared by every action that raises or settles a finding.

A finding is anything a review, a worker or the owner raises against the
work. A blocker is a finding that stops the action that raised it. Owner
feedback on written work is a finding in the owner's words.

## One line, settled once

A finding is one line in the ledger entry of the action that raised it:

`- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`

Whoever settles it rewrites the bracket and adds the reason on the same
line: `accepted`, `narrowed` (say to what), `rejected` or `corrected`. No
second record is written.

## Who settles it

- **A worker** corrects only what is inside its own unit and marks it
  `corrected`. It returns everything else as `open`.
- **The planner** settles every other finding. It decides what each one
  touches (the meaning, the tasks or the delivery) and writes why on the
  line, saying so where it differs from the reviewer:
  - **purpose, wanted items or meaning:** protected meaning. Revise it as a
    whole in `planning`; a meaning change stops for the owner, who is asked
    once. Then update the tasks.
  - **tasks:** correct the plan in `planning`, then review the changed
    tasks. A correction of the planning record that leaves the meaning
    unchanged needs no owner stop; a Meaning changed only in wording goes
    with `plan written --unchanged "<why>"`.
  - **delivery:** a finding that needs only the delivery corrected takes the
    route `delivery corrected` to `execute`, then the correction is reviewed.
- A re-review is made in the planner's context. A plan with over half its
  meaning replaced starts again, with a first review.
- Something that belongs to other work is not a finding. It is a follow-up
  (rule `follow-ups`).

No route but `findings` is taken while a line is `open`.

## Two rounds, then the owner

A plan, or a delivery, that has been sent back with findings twice is not
sent back a third time. Stop and show the owner what keeps failing and why,
and ask how to go on.
