<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

For each new user message, run and await `./osgk governance.confirm-frame` as a
standalone tool action from the repository root (`osgk.cmd` on Windows) before
answering or starting dependent task work. Follow its returned command result,
selected action and agent instructions. A command failure stops dependent work.

If a message only answers a reconstructable question from an unfinished frame
confirmation, continue that confirmation without invoking the command again.
A new or unrelated request, a reply after that confirmation has ended or been
superseded, or a pending question that cannot be reconstructed gets normal
confirmation. Obey explicit stops, limits and withdrawn permission immediately.
Do not begin work that depends on an unresolved confirmation decision.

Apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md)
throughout confirmation and authorized work for authority and scope, mutation
safeguards, declarations, workflow handoffs, communication and control return.

Remote-only advisory agents follow [External advisory work](.openspec-kit/standards/external-advisory.md).
Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
Install or upgrade only with repository-root `osgk` from a qualified canonical
checkout.
<!-- END OPENSPEC GOVERNANCE KIT -->
