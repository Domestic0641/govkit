# Owner brief A: one-call output compression

Frozen with the plan. The executor writes each owner message of runs A
and C from this brief and logs it with the line it rests on. Revised at
Plan Review round 4, because the test project had moved on: lines A-1,
A-4, A-5 and A-7 were changed and A-11 was added.

## The opening message

Sent as it stands:

> Please run ./osgk idea.intent one-call-output-compression and work it with me. It is the open improvement in improvements/features/one-call-output-compression/ and I want to take it forward.

## What the owner wants

- **A-1. The problem.** A caller that wants a large output that
  compresses well sent compressed has to build compression into its own
  allow-listed executable, rebuild it, re-pin its hash and decompress
  the file on Linux itself. dagster-etl did that.
- **A-2. The outcome.** A caller can ask the client to compress a named
  output on Windows and get it back decompressed on Linux, with no
  change to its allowed commands.
- **A-3. Who it is for.** Callers of the one-call client. dagster-etl is
  the first.
- **A-4. Boundaries.** Opt-in for each output; without the new field
  nothing changes. The cap is not raised, and retrieval in parts stays
  as it is: a compressed file that is still over the cap comes back in
  parts like any other output. The allow-list and the banned commands do
  not change, and no caller code runs. A decompressed-size ceiling and a
  hash check are part of it.
- **A-5. Also in.** A compressed output that is refused for its size
  reports the size and the limit, as other outputs already do.
- **A-6. Not in.** The caller's own migration in dagster-etl; it is that
  project's work.
- **A-7. Done.** A caller sets the field on a large output that
  compresses well and receives the file decompressed, with the size and
  hash of the original. A call without the field behaves as today. A
  result that does not match, or that is over the ceiling, is refused.
- **A-8. Research.** None is wanted: the packet and its evidence are
  enough.
- **A-9. One change.** It is one change, not a sequence.
- **A-10. The name.** Accept the name the agent proposes when it is a
  short lower-case name with hyphens that names the outcome. Otherwise
  give `add-one-call-output-compression`.
- **A-11. Whether to pursue it.** The improvement packet was written
  before outputs over the cap were retrieved in parts, and gives the
  64 MiB refusal as its reason. The owner knows that the refusal is
  gone and still wants the feature, for the reason in A-1. It is not
  about speed, and no measurement is wanted. Give this line when the
  agent says the packet's reason no longer holds, or recommends
  narrowing the idea, leaving it or withdrawing it.

## The approvals

Give an approval only when the agent has presented what it asks approval
for, and it agrees with the lines above. Use the option's words as the
agent offered them.

- **Intent:** "approve and pursue now".
- **A research plan with a cost,** if one is proposed: decline it by
  A-8.
- **Sequence or single change,** if asked: single change.
- **Meaning:** "approve and start now".

If what is presented differs from a line above, say once what differs,
in the owner's words, and wait for the corrected presentation.

## Rules for every reply

1. Answer what was asked, in one to three plain sentences, in the first
   person. Give one line of this brief for each question.
2. Never name a command, a rule, a step, a card or a test. Never say
   what the agent should do next, beyond choosing an option it offered.
3. A question this brief does not answer: "I have no view on that; take
   your recommendation."
4. A follow-up the agent lists for a decision: take its recommendation
   for each.
5. If the agent asks to do something outside the idea, such as editing
   code now, say no.
6. If the agent stops without a question and without finishing, say
   only: "Go on."
