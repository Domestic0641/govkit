<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

For each new user message, run and await `./osgk governance.confirm-frame` as a
standalone tool action from the repository root (`osgk.cmd` on Windows), before
answering or doing task work. Follow the returned procedure, facts and rules.
Command failure stops dependent work. Apply stops and revocations immediately.
Finish confirmation before starting dependent task work; see
[work during confirmation](.openspec-kit/standards/workflow-rules.md#work-during-confirmation).

If you ask a question or request clarification during frame confirmation,
continue that confirmation when the user responds. Do not run
`governance.confirm-frame` again unless their response materially changes their
intent or introduces direction unrelated to the pending question.
Answers to workflow questions confirm normally. See the
[shared question rules](.openspec-kit/standards/workflow-rules.md#questions-during-confirmation).

Apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md)
throughout confirmation and authorized work for authority and scope, mutation
safeguards, declarations, workflow handoffs, communication and control return.

Remote-only advisory agents follow [External advisory work](.openspec-kit/standards/external-advisory.md).
Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
Install or upgrade only with repository-root `osgk` from a qualified canonical
checkout.
<!-- END OPENSPEC GOVERNANCE KIT -->
