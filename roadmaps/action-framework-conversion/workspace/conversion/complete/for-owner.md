# For the owner: complete

Written by the distiller (S2 of change `draft-complete-workflow`, Claude Fable 5.2 medium, 2026-11-10), passes 2b and 4b. The audit sitting (S3) rewrites this sheet as pass 5b. Nothing here stopped the work: each point is drafted as recommended, so a yes changes nothing and a no names what to change.

## Conflicts

None. No row is `conflict:`. The two places where kit statements pull against each other, or where a kit duty changes its home, are Q1 and Q2 below; each has one reading that fits the design, and the drafts carry it.

## Assumption

**A1. A change that is already archived when something fails can still be finished.**
The last check before integration has to run on the tree that integration will produce, and that tree contains the archive. So a failure can only be found after the archive, and the change must be recoverable from there. The drafts keep the kit's recovery, in the design's shape:
- there is no separate "resume" step; `change.complete` runs whole again, and its steps skip what the earlier run already did;
- the blocked route's commit holds the archived state, with a blocker entry saying what kind of stop it was;
- `admission` admits the archived change only under that recorded stop (held addition H-K1);
- a failed check is corrected by `change.execute` and reviewed by `review.delivery`, as their drafts already say.

This answers execute's A2 and review's A3: their sentences on the archived correction stay.
*If no:* the archive would have to move after integration, which the kit forbids (one integration, no second publication).

## Questions

**Q1. The completion entry cannot record the merge, the push or the cleanup. Is that acceptable?**
The completion entry is written before the route's one commit. Integration happens after that commit, and the kit forbids a second commit afterwards. The adopted `change-ledger` rule says the entry records "the consequential publication, integration and cleanup results", and the kit's example shows a merge id in it. Both cannot hold.
*Recommended, and drafted:* the entry records everything up to the commit, what integration is given (the target and the policy's mode), and the pending success measures. The merge, push and cleanup results are the command's report and the refs themselves. The template loses its Publication and Cleanup sections (departure D3; held items H-I2, H-T2, H-T4).
*Alternative:* allow one extra commit on the default branch after integration to record the results. That reverses the kit's "no post-merge evidence successor" rule.

**Q2. Where does the owner decide to complete despite a blocker the review recorded?**
The kit asks at Complete. In the design `review.delivery` passes only when no line is open, and open lines go to `review.dispose`, whose round-limit stop lets the owner decide them.
*Recommended, and drafted:* the owner decides there. The line is recorded as waived, never passed, and `change.complete` shows the finding and the waiver unchanged in its acceptance ask (departure D4; held item H-D1, an addition to `review.dispose`).
*Alternative:* let `review.delivery` pass with a recorded blocker and ask in the acceptance stop. That needs a change to `review.delivery`'s route rule.

**Q3. How do owner-only decisions that arise after acceptance reach the owner?**
Three can arise: waiving a failed pre-integration check, choosing which version to keep in a harmless conflict with the default branch, and fixing a check declaration that is broken on the default branch itself. The kit stops and asks from inside Complete. The design lets an action stop only at a step that permits it.
*Recommended, and drafted:* each is a blocker. `review.dispose` sends it back to `change.complete`, whose acceptance stop asks it, with the options, a recommendation and the risk (departure D5; held item H-D2). This also closes the point KM-11 left open.
*Alternative:* give `archive-change` a stop of its own. That makes two stops in an action the owner defined as having one.

**Q4. The owner's sentence on `sequence-status` carries an internal reference.**
The step copies the 2026-10-25 decision word for word, including "(a kit helper, M5)". "M5" means nothing to the agent reading the step.
*Recommended:* keep it until adoption, then let A4b drop the parenthesis with the owner's leave. *Alternative:* drop it now.

**Q5. A harmless update from the default branch is a merge made before the route's commit.**
The kit lets Complete take one mechanical update from the default branch before the archive and one after. The design says steps never commit. A merge is a commit.
*Recommended, and drafted:* treat the update as the helper's own mechanics, as the execute draft already does ("after the branch has taken a qualified default update"); it is not a transition and writes no record. *Alternative:* carry the update inside the route's commit as a merge commit; that is tooling work for C-items.

**Q6. No helper handles links when a change is archived.**
The kit has the agent inventory every link in the change, work out where each points after the move, and rewrite only those. The steps carry this as text.
*Recommended:* leave it as text now and let the tooling items consider an `archive-links` helper; this is mechanics, not judgment. No draft changes either way.

**Q7. Acceptance results use plain words.**
The kit's four results are `passed`, `delegated`, `not applicable` and `waived`. The drafted entry says "accepted on the evidence" for `delegated` and "what the owner observed" for `passed`, and adds "not accepted".
*Recommended, and drafted:* the plain words. *Alternative:* the kit's four labels, with "not accepted" added.

## For the audit

- The 53 rows the other ledgers hold: all cited or absorbed (distillation Part E); 16 Note cells changed, no destination.
- Departures D1 to D6 are in `drafts/complete.mapping.md` with their knock-on.
- Held items: H-K1 to H-K4, H-I1 to H-I3, H-D1, H-D2, H-E1, H-E2, H-T1 to H-T7.
