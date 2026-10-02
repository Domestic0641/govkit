<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

For each new user message, run and await `./osgk governance.confirm-frame` as a
standalone tool action from the repository root (`osgk.cmd` on Windows), before
answering or doing task work. Follow the returned procedure, facts and rules.
Command failure stops dependent work. Apply stops and revocations immediately.

If you ask a question to finish frame confirmation, continue that confirmation
when the user answers it. Confirm again if their message also introduces a new
request. See [Questions during confirmation](.openspec-kit/standards/governed-routing.md#questions-during-confirmation).
Answers to workflow questions confirm normally.

After confirmation, apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md)
for mutation safeguards, declarations, clear communication and control return.

Remote-only advisory agents follow [External advisory work](.openspec-kit/standards/external-advisory.md).
Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
Install or upgrade only with repository-root `osgk` from a qualified canonical
checkout.
<!-- END OPENSPEC GOVERNANCE KIT -->
