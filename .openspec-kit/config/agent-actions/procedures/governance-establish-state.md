### Governance: establish current working state

Current stored state: none.
No governed frame is current.

1. Read the latest user message in its conversational context, including
   the original request and a direct answer when resuming a pending decision.

2. Determine whether GOVERNED is the intended or recommended mode.
   Use Rules referenced → Determine the current working mode and governed
   frame → GOVERNED working mode.
   A target or lifecycle entry need not yet be known.
   Honor an already-approved informed mode choice. If the route is only
   inferred and would redirect the requested activity, recommend it and
   obtain the missing decision. If GOVERNED applies, go to step 3;
   otherwise go to step 6. If materially unresolved, ask and stop here.

3. Identify the governed target.
   Use Rules referenced → GOVERNED working mode → Governed target and
   Facts referenced → Target acquisition.
   Treat current branch/worktree as candidate evidence, not owner selection.
   Resolve one new or existing roadmap, change, or improvement.
   If governed work is clear but the target is not, ask for the missing
   distinction and stop here; do not fall through to a non-governed mode.

4. Determine owner-authorized lifecycle entry and minimum provenance.
   Use Rules referenced → GOVERNED working mode → Owner-authorized
   lifecycle entry and Facts referenced → Selected-target evidence.
   Use null only when the target is clear and no lifecycle entry is granted.
   If consequential lifecycle authority is ambiguous, ask and stop here.
   Do not perform the receiving workflow's readiness checks here.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the governed JSON shape shown below on standard input.
   Read the complete result. On success, terminate this confirmation and
   follow the shared [Initial authorized-entry handoff](../../../standards/governed-routing.md#initial-authorized-entry-handoff):
   non-null entry reads and enters the selected skill's admission path now;
   null entry answers or inspects the governed target without entering a
   lifecycle workflow. On failure, follow its exact recovery instruction;
   do not claim establishment or proceed with dependent effects.

6. Determine the non-governed mode.
   Use Rules referenced → OPERATE working mode, DIRECT working mode,
   and READ-ONLY working mode, in that order, together with current context
   and any already-approved mode choice. Obtain missing DIRECT-scope or
   transition approval before effects; the clear current request may already
   supply it. Do not repeat definitions here.

7. Establish the selected non-governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send exactly one of:
     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the result. On success, terminate this procedure and continue under
   the selected capability, direct-action procedure, or informational request.
   The mode itself supplies no effect permission.

At every pending question asked by this unfinished frame-confirmation procedure: exact approval continues the named next step through independent gates; rejection preserves current state and forbids the proposed effect; unclear answers preserve state and the pending decision and ask the missing clarification; new or mixed scope, target, request or restriction requires ordinary confirmation of the whole message. Apply holds and revocations immediately. Unknown, consumed or superseded pending context cannot use the procedural-response exception.

Standard input means pass the complete JSON object to --state -. Governed example: {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["Current owner requests discussion of this change."]}}}

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame).
