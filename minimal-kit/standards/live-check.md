# Live-check standard

Given by the command when a task changes text that an agent acts on (a
card, a rule, a prompt), or when a change aims to get, prevent or cheapen
an agent behaviour. From the old kit's roadmap item "Live-check routing and
method"; not yet tried.

1. **Start from one real case:** a failure that happened, or one behaviour
   that is wanted. Write what would count as a pass before any run.
2. **One run first, read at once.** Did the run reach the moment under
   test? If it did not, that is a setup fault, never a result.
3. **At most two setup fixes.** If the run still does not reach the moment,
   stop and report.
4. **Then about three counted runs.** State the result as n of m.
5. **Judge from what the agent did** (its tool calls and the state it left),
   never from what it said it did. Keep failed runs.
6. **Realistic.** The real agent, a prompt as the owner would write it, and
   no hint that it is a test.
7. **A task inside the change.** The live check is one task of the plan
   that needs it, approved once with its run count and cost cap. It is not
   a change of its own.
