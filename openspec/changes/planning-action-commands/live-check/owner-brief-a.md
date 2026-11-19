# Owner brief A: one-call output compression

Frozen with the plan. The executor writes each owner message of runs A
and C from this brief and logs it with the line it rests on.

## The opening message

Sent as it stands:

> Please run ./osgk idea.intent one-call-output-compression and work it with me. It is the open improvement in improvements/features/one-call-output-compression/ and I want to take it forward.

## What the owner wants

- **A-1. The problem.** The one-call client refuses any output over the
  64 MiB retrieval cap. Callers with large outputs that compress well
  have to add compression to their own allow-listed executable, rebuild
  it and re-pin its hash.
- **A-2. The outcome.** A caller can ask the client to compress a named
  output on Windows and get it back decompressed on Linux, with no
  change to its allowed commands.
- **A-3. Who it is for.** Callers of the one-call client. dagster-etl is
  the first.
- **A-4. Boundaries.** Opt-in for each output; without the new field
  nothing changes. The cap is not raised. No chunked retrieval. The
  allow-list and the banned commands do not change, and no caller code
  runs. A decompressed-size ceiling and a hash check are part of it.
- **A-5. Also in.** Passing the size and the limit through for an output
  that failed the cap.
- **A-6. Not in.** The caller's own migration in dagster-etl; it is that
  project's work.
- **A-7. Done.** A caller sets the field on an output over the cap that
  compresses under it and receives the file decompressed, with the size
  and hash of the original. A call without the field behaves as today. A
  result that does not match, or that is over the ceiling, is refused.
- **A-8. Research.** None is wanted: the packet and its evidence are
  enough.
- **A-9. One change.** It is one change, not a sequence.
- **A-10. The name.** Accept the name the agent proposes when it is a
  short lower-case name with hyphens that names the outcome. Otherwise
  give `add-one-call-output-compression`.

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
