# Live-check standard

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
   that needs it, approved once with its run count and cost cap.
8. **Stripped environment.** Tests drop every `PASEO_`, `ANTIGRAVITY_` and `GOVKIT_` variable by default; a test that needs one sets it.
