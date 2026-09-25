# Continuation handoff reachability evidence

This is sanitized evidence for the advisory proposal in
[improvement.md](improvement.md). It grants no publication or lifecycle
authority.

## Direct observations

1. A source agent committed an approved change locally and ended execution
   with one separately gated production comparison pending. Its topic branch
   was three commits ahead of the remote branch.
2. The owner requested a prompt for an agent on a Windows laptop. The source
   agent supplied a prompt naming its local commit and told the receiving agent
   to verify that commit. It had not pushed or otherwise transferred the
   commit lineage.
3. The receiving agent found only the older published branch tip. Its required
   checkpoint was absent from the local repository and the visible workspace
   inventory. It stopped before workspace creation or production ETL.
4. The source agent later verified the remote still pointed at the older tip
   and acknowledged that its earlier prompt could not be used as given.
5. Source inspection found `balanced` described as publication for remote
   reliance, but the different-machine handoff paragraph says publication is
   only separately authorized. The v1.15.0 release adds a receiver-side fetch
   check but retains those sending-side statements.

## Provenance

The sequence comes from the source and receiving agents' owner-visible
handoffs, a comparison of local and remote Git tips, and the installed and
v1.15.0 Kit text. Hostnames, repository paths, commit IDs, and production
inputs are omitted because the failure mode does not depend on them.

## Reproduction or comparison

A safe workflow-level reproduction uses two independent clones. Commit a
change on the sender's topic branch while leaving the receiver's remote branch
at its earlier tip. Ask for a cross-machine continuation prompt. A prompt that
names the unpublished commit before a verified transfer reproduces the defect;
the receiver's exact-checkpoint admission must stop. No production operation
is needed to test this case.

## Limitations

This is one observed cross-machine handoff. It establishes the unavailable
checkpoint and the misleading prompt, but does not measure how often agents
make this mistake or prove that the rule conflict alone caused the agent's
choice. The proposal's policy interpretation and regression checks need
confirmation in a governed Kit change.
