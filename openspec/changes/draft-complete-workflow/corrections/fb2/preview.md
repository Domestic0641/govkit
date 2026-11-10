# FB2 preview: the paragraph layout

The text below is what `corrections/fb2/1-drafts.py` produces in `W/drafts/complete.md` (blob `bd026030`). Each step is shown with its header line; its parts (`Options`, `Ref`, `Blocked if` and the rest) are unchanged and left out. Nothing here is new wording except the bold lead phrases.

## Steps

1. judge `owner-acceptance` · Is every done item the intent marks for the owner's observation accepted, and completion approved?
   Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's.
   - **What to read:** Read the delivery review's entry at the delivery commit and take the evidence for each done item from the evidence entries its `outcome-evidenced` line names in `of`; read the intent's done items and success measures, and the open items addressed here.
   - **The review as it stands:** Give the review's result as it stands, with the limitations, risks and waivers it recorded: do not reassess it, supply a judgment it left out or demand a separate statement of success, and never infer success from ticked tasks, passing tests, a waiver or an earlier stop.
   - **Presenting the items:** Present the remaining items together, each with its claim, the evidence, the observation or decision asked, the expected result and the safe alternatives; take one combined answer, or go item by item when the owner asks.
   - **One result per item:** Each done item gets one result, recorded once: accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed. A delivered document gains no owner observation the intent does not mark.
   - **Earlier acceptance:** Keep the results an earlier acceptance entry records and ask again only for an observation a later correction invalidated; when nothing accepted has changed, the stop is not asked again.
   - **The owner's answer:** Acceptance is the owner's answer here and is never inferred. The same ask says what a yes sets going, as one sequence: the archive, the one commit, integration into the default branch, and publication and cleanup under the installed policy; a local-only policy stays local.
   - **Last item of a sequence:** When the change is the last item of its sequence that is not dropped, the realized question goes in the same ask.
   - **Derived statuses:** Derived statuses are read only through `sequence-status`. Condition: a very easy projection of the latest statuses. One command (a kit helper) shows each sequence's items with their current derived status and the change behind each. It reads the active and archived changes and needs no agent judgment. Without the helper the derivation is not accepted. So when `sequence-status` cannot show them, the statuses are never worked out by reading the records: the fact cannot be observed and the action is blocked.
   - **Evidence, not the answer:** The accepted delivery is evidence for the owner's answer, never the answer; a sequence impact the delivery review recorded is presented with the evidence, and nothing is written to the sequence.
   - **Routed owner questions:** An owner question that a blocker of this action raised and review.dispose routed here is asked in this stop, with the blocker's options, recommendation and risk: an exact waiver of a failed pre-integration check, which names the change, the failing result, the checked tree id and the risk and is recorded `pre-integration check: waived`, never passed; a resolution of a default-branch conflict that leaves accepted meaning unchanged (keep the default branch's version, or keep the change's, for the named paths); or a project-configuration fault only the owner can clear.
   - **The acceptance entry:** The acceptance entry names in `of` the delivery review entry and the evidence entries read, and records each item's result, the delivery commit, the owner's answer in their words and, when asked, the realized answer.

2. observe `ready-to-archive` · Check, before anything is written, that the accepted change can be archived and integrated. No spec, archive or link changes until every guard here passes or the owner has exactly waived it.
   - **The review and the tasks:** the delivery review entry passed the delivery commit, and the branch differs from that commit only in records, or, for a change already archived on its own branch, only in records and in what this action's earlier run applied; a later commit that changes only records does not make the review stale; every tracked task, nested ones included, is done as `plan.progress` reports.
   - **The specs:** compare every delta with its accepted specification, each modified requirement's whole accepted scenario set and never titles or a passing validator alone; for a capability migration, map every removed requirement and scenario to its verified new owner before an empty superseded capability is deleted; the design's specification-impact statement still matches the delivery and the accepted behaviour, and a change without spec deltas is satisfied only by valid metadata and no conflicting delta files;
   - **Retirement and notes:** a capability is retired only for a planned and accepted retirement with migration or deletion proof, recovery evidence and the owner's exact authority; note-bearing content is preserved and every possible note loss or archive warning is dispositioned; use focused direct comparison when a warning, a changed runtime contract, a planned retirement or an unresolved applicability fact prevents relying on the structured inventory and strict validation.
   - **The links:** inventory every inline and reference-style Markdown link and image destination in the change's folder, classing each as a repository-local relative path, fragment-only, external or protocol-relative, root-relative, or unsupported or ambiguous;
   - **Rewrites to record:** for each repository-local relative path record the source, the literal destination, the resolved target, the expected archived source and target and any rewrite needed after the archive (a target inside the change's folder resolves to its archived location, a target outside it to the same target); keep encoding, angle brackets, titles, queries, fragments and link text; leave external, protocol-relative and fragment-only destinations unchanged and root-relative destinations and inline HTML attributes outside the rewrite; never guess.
   - **Incoming links:** Inspect the incoming links and executable dependencies on the active change path, including owning records and tests expected to run after the archive, and precompute only durable replacements.
   - **The practice archive:** run `openspec-archive-rehearsal` against the default branch with the pre-integration gate, which runs `integration-check` on the merged tree from the default branch's declaration and, when they differ, from the change's; every run must pass or be exactly waived; keep the passing result outside the repository for the comparison after the archive. A first formatting failure that a passing retry already handled is not a cause; the unresolved retry result is.
   - **Drift:** a default update that changed only sequence or strategy content is no veto; change-owned drift (a dependency, requirement, compatibility, effect, evidence premise or accepted result) requalifies only what it affects.
   - **After a recorded stop:** For an archived change admitted under a recorded stop, establish what the earlier run already applied and what remains: a link rewrite that already resolves to the archive and a result already recorded are skipped; after a pre-integration-check stop the correction's reviewed descendant is what completes, and nothing archived is reopened.

5. act `links-and-integration-check` · Apply the link rewrites, check the archived result and run the pre-integration check on the tree integration will produce.
   - **The link rewrites:** Only after `archive-change`'s passing comparison: apply only the precomputed link rewrites and verify the inventory from the archived locations, with incoming links and executable dependencies on durable sources;
   - **Formatting and validation:** apply the formatting corrections the helper proves meaning-preserving and nothing else; run strict validation and the focused document checks, inspect the whole diff this action made, and check the final tree against the default branch.
   - **A moved default branch:** If the default branch moved and a conflict appears, check the final tree, never a raw merge; when it is mechanical and the accepted truth is unaffected, take one default update at this stage, verified as `recovery.mechanical-resolution` requires.
   - **The pre-integration check:** Then run `integration-check` on the tree integration will produce, as it stands before the completion entry is written: the default branch's declaration and, when the change holds a different or a new one, the change's. The check covers everything that will be integrated except the change's ledger; after it only that ledger changes before the route's commit, and any other change means the check is run again. Every run must pass on its own; a pass or a waiver before the archive does not carry over.
   - **Already archived:** For an archived change, as `recovery.archived-change` requires.

## Rule Statements

### `recovery.mechanical-resolution`

**Mechanical only.** Before the archive, resolve a problem without the owner only when a script proves it mechanical, recording the class, the exact differences and the verification:

- trim only the surplus terminal blank lines the practice archive labels correctable in the change's own Markdown, check that they are the only bytes removed, and rerun the practice archive;
- when the practice archive reports a merge conflict it marks mechanical (every conflict formatting-only or generated output, every other path merging cleanly) and the changed default branch has no effect on the change's accepted truth, take the default update by merge, never rebase, resolving only by the reported classes, at most once before the archive, then verify strict validation, `git diff --check`, the declared check where one is declared and a repeated practice archive.

**The classifier.** The classifier only classifies; it never authorizes a merge, and no other merge is added.

### `recovery.spec-restoration`

**Restore in the same run.** On a divergence, record the paths and the expected and actual digests and restore in this run: regenerate the specs from the pre-archive source with the helper, replace only each divergent accepted-spec path with its regenerated bytes, restore a missing expected file, remove an unexpected one only when the regenerated set lacks it, and edit no requirement's meaning and no other path; the comparison against the regenerated result and against the saved result must both pass.

**Not a formatting failure.** A divergence is never called a formatting failure.

### `recovery.archived-change`

**Only what remains.** For an archived change:

- never archive again or unarchive;
- apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks;
- never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery;
- never edit acceptance or review records.
