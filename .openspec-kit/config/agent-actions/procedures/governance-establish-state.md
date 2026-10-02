### Governance: establish current working state

Follow this procedure to determine the working mode from the user's intent and,
if GOVERNED applies, identify its target and authorized workflow.

1. Read the latest message in the context of the whole conversation, including
   relevant earlier direction, to understand the user's current intent.

2. Determine whether GOVERNED is intended or recommended using the mode rules.
   A referenced target, lifecycle workflow or change branch supports governed
   intent but is neither required nor conclusive. Assess earlier mode direction
   in the full conversation and follow it when it still applies to the current
   request. If unclear, ask and stop here. If GOVERNED applies, continue at
   step 3; otherwise go to step 6.

3. Identify one new or existing roadmap, change or improvement using the
   conversation, current branch and Facts → `target.catalog`. Follow Governed
   target below; resolve missing coverage with a narrow read before claiming an identity is new.
   If the intended target is unclear, ask and stop here.

4. Identify the workflow authorized by the user using Entry routes below and
   record supporting direction. Use `null` only for clear discussion/inspection
   without workflow authorization. If authority is unclear, ask and stop here.
   Inspect target status only when needed to distinguish plausible intent:
   `openspec status --change <identity> --json` and, for task progress,
   `openspec instructions apply --change <identity> --json`, following the
   [diagnostic guidance](../../../docs/openspec-integration.md#use-structured-diagnostics-and-feature-policy).
   Read the relevant target records; task checkmarks do not prove acceptance.
   Leave workflow readiness checks to the receiving skill.

5. Establish the complete governed state using:

     ./osgk governance.confirm-frame establish --state -

   Send the complete JSON object below on standard input. `frame.target.kind` is
   roadmap, change or improvement; `frame.target.identity` names it. Optional
   `frame.target.roadmap` records an already-qualified roadmap relationship; its absence
   does not prove no relationship exists. New/existing status is not stored.

   {"workingMode":"governed","frame":{"target":{"kind":"change","identity":"example-change"},"authority":{"authorizedEntry":null,"provenance":["User requested discussion of example-change."]}}}

   Read the complete result. On success, follow its completion and mode
   instructions. STOP THIS PROCEDURE HERE; do not continue to step 6.
   On failure, follow recovery and stop dependent work; do not claim establishment.

6. Select OPERATE, DIRECT or READ-ONLY using the mode rules and the user's intent.
   Respect an informed bounded DIRECT choice. If intent is unclear, ask and stop
   here. Initial establishment needs no additional mode approval; any pending
   change from a previously established mode or target still needs user approval.

7. Establish the selected state using the same command, sending exactly one of:

     {"workingMode":"operate"}
     {"workingMode":"direct"}
     {"workingMode":"read-only"}

   Read the complete result. On success, stop this procedure and follow its
   completion and mode instructions. On failure, follow recovery and stop
   dependent work. The mode itself supplies no effect permission.

Canonical references: [Determine the current working mode and governed frame](../../../standards/governed-routing.md#determine-the-current-working-mode-and-governed-frame), [Establish a governed frame](../../../standards/governed-routing.md#establish-a-governed-frame).
