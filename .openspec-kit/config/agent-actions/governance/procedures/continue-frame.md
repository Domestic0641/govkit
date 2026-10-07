**Continue or change the working state**

Use this procedure when a reusable current determination is available. Apply the supplied compact frame-assessment rules to the user's latest direction, conversation context and current state.

1. Read the user's latest message in context and obey stops, limits and withdrawn permission immediately.
2. If the current mode and, for GOVERNED, target and authorized entry still apply, retain the current determination. Do not submit a new determination merely because a new message arrived. Questions, including questions about another target, do not themselves change the current frame.
3. If the owner explicitly directs a different complete mode, target or entry and the compact rules resolve the changed state and any required approval, submit the complete determination using `./osgk governance.confirm-frame establish --state -`. Do not load full Resolve instructions solely because the working state changed.
4. If applicability, target identity, entry, required permission or another material condition is unclear or conflicting, run `./osgk governance.confirm-frame establish` without `--state` and follow its complete Resolve Frame instructions before dependent work.
5. For GOVERNED work, continue with the actual current workflow and its own scope and approval checks. authorizedEntry records how the work was entered, not its current position; do not restart that entry after a permitted handoff. Resolve uncertainty about progress or readiness with the owning workflow.
6. For OPERATE or DIRECT, action-scope permission remains separate from the recorded mode. Use sufficient approval already given and ask only when scope or permission is missing or unclear. For DIRECT, retain applicable placement, overlap, security, publication and artifact-owner safeguards. Stored mode grants no permission.
7. For READ-ONLY, continue the standalone answer or permitted inspection without mutation or operational effects. Reuse relevant understanding from the discussion. A different standalone topic does not by itself require a different mode.
