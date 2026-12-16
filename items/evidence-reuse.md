# Keep completed work when verified tasks edit the same files

## Why
A later task can send completed work back to a worker just by editing the same files. Simply trusting those edits could hide a broken result.

## Contributes to
- review: Make the same evidence count at restart and delivery without accepting unchecked edits.
- Objective: Cost — repeat affected checks rather than paying to rebuild finished work.

## What changes
- Keep a finished task off the work queue after a verified later task edits the same files, even after a restart.
- Check affected results again before delivery unless current proof already covers them.
- Refuse reuse for changed assignments or edits that cannot be traced to verified work within the approved boundaries.

## Why this is the least
Fixing the queue alone leaves delivery blocked. Accepting shared file names alone could let an unchecked change through.

## You will see
- After a plan is reviewed again and a later task edits all three earlier files, a restart skips the completed work and delivery accepts current passing evidence.
- An extra unchecked edit or a changed assignment prevents reuse, and a failing check blocks delivery.

## Not included
- Revisions that only append tasks without overlapping edits.
- Changing worker costs, approvals or cancellation, or resuming the blocked change.

## Depends on
none

## Capability: review

### Added requirements

#### Requirement: Verified later edits preserve completed work
A later verified task may change the same files without making the earlier task run again, but delivery still needs current proof.

##### Scenario: Verified overlap after another plan review
- WHEN the earlier assignment is unchanged and committed evidence accounts for the shared edits as verified work within a later approved task
- THEN restarting skips the earlier implementation even if its evidence predates the latest plan review, and delivery counts that work once affected proofs are current and passing

##### Scenario: A shared edit changes proof inputs
- WHEN a verified later edit invalidates an earlier proof
- THEN recheck the affected result rather than repeating the implementation, and do not pass delivery with missing, uncertain, stale or failing proof

##### Scenario: An edit or assignment cannot be accounted for
- WHEN an edit is unverified or outside the approved work, or either assignment no longer matches its evidence
- THEN neither restart nor delivery credits that overlap on the old evidence

## Follow-ups taken up
- preserve-earlier-evidence-across-verifie-20261216

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-16
- session: 01a27f11-82a9-766b-802d-0ef0e17a78a5
- authority: Yes
- base: 667875bca147a139740995dc13b77d2d3d1a8933
- summary: Keep completed work when verified tasks edit the same files
- status: dropped
- note: dropped: yes, but now i want an investgiation of how this issue escalated from the original agent into a whole failed change wasitng $100 in tokens
