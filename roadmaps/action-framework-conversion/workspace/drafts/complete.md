# Drafts: complete

Drafts for the complete workflow, in `framework.md`'s format: the catalogue items (pass 4a, done by the distiller in the compressed shape, Claude Fable 5.2 medium, S2 of change `draft-complete-workflow`, 2026-11-10) and the one action, `change.complete` (pass 4b, the same sitting). The element-to-row mapping is `drafts/complete.mapping.md`. Drafted only from the distillation groups named in each item's `Kit source` (`conversion/complete/distillation.md`) and the ids declared in `conversion/complete/catalogue-additions.md`. Nothing here is accepted design; every item is `draft`. Pass 4a drafts two new commands (`integration-check`, `openspec-archive`) and, whole, the `change-ledger` item, because the drafted acceptance and completion templates must resolve against new properties of those two entries (design D4); it starts from `drafts/review.md`'s whole draft and merges two additions in place (held items H-I1 and H-I2 of the mapping). Three rules are drafted, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, by the restructure R3 on the owner's feedback of 2026-11-10 and its correction of the same day (layout only; departure D7 of the mapping): each Statement is text the step `archive-change` carried, moved word for word, with one reference rewritten in `recovery.archived-change`. No other rule and no fact or profile is drafted: every complete group with such a destination adds nothing to the item already in `framework.md` or `drafts/execute.md` (distillation Parts C and D). The additions to `admission`, `openspec-archive-rehearsal`, `integrate` and `branch-cleanup` (H-K1 to H-K4), to the fact `plan.progress` and its helper (H-F1), to `review.dispose` in `drafts/review.md` (H-D1, H-D2) and to the blocker entry (H-I3) are held items in the mapping with their exact text, as are the drafted templates and examples under `drafts/templates/` (H-T1 to H-T7). The `idea-ledger` item and its disposition template are not drafted: the realized disposition needs no change to either.

# Actions

The one complete action, drafted in pass 4b from `conversion/complete/distillation.md` Part A, starting from `framework.md`'s card (the card's wording is kept where it is the owner's). The default `findings` route is the preamble's and is not repeated; the `blocked` route is stated so its Information can carry the blocker's content. Every departure from the card is recorded in `drafts/complete.mapping.md` with the schema rule it touches.

## change.complete · Complete the change

**Workflow:**
Change

**Purpose:**
Present the delivery review's evidence against the intent's done items, ask the owner to observe the items only they can and to approve completion, in one stop after independent review; then integrate and archive the change. Measures of success that need real use are recorded pending.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. judge `owner-acceptance` · Is every done item the intent marks for the owner's observation accepted, and completion approved?\
   Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's.\
   **What to read:** Read the delivery review's entry at the delivery commit and take the evidence for each done item from the evidence entries its `outcome-evidenced` line names in `of`; read the intent's done items and success measures, and the open items addressed here.\
   **The review as it stands:** Give the review's result as it stands, with the limitations, risks and waivers it recorded: do not reassess it, supply a judgment it left out or demand a separate statement of success, and never infer success from ticked tasks, passing tests, a waiver or an earlier stop.\
   **Presenting the items:** Present the remaining items together, each with its claim, the evidence, the observation or decision asked, the expected result and the safe alternatives; take one combined answer, or go item by item when the owner asks.\
   **One result per item:** Each done item gets one result, recorded once: accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed. A delivered document gains no owner observation the intent does not mark.\
   **Earlier acceptance:** Keep the results an earlier acceptance entry records and ask again only for an observation a later correction invalidated; when nothing accepted has changed, the stop is not asked again.\
   **The owner's answer:** Acceptance is the owner's answer here and is never inferred. The same ask says what a yes sets going, as one sequence: the archive, the one commit, integration into the default branch, and publication and cleanup under the installed policy; a local-only policy stays local.\
   **Last item of a sequence:** When the change is the last item of its sequence that is not dropped, the realized question goes in the same ask.\
   **Derived statuses:** Derived statuses are read only through `sequence-status`. Condition: a very easy projection of the latest statuses. One command (a kit helper) shows each sequence's items with their current derived status and the change behind each. It reads the active and archived changes and needs no agent judgment. Without the helper the derivation is not accepted. So when `sequence-status` cannot show them, the statuses are never worked out by reading the records: the fact cannot be observed and the action is blocked.\
   **The sequence:** The accepted delivery is evidence for the owner's answer, never the answer; a sequence impact the delivery review recorded is presented with the evidence, and nothing is written to the sequence.\
   **Routed owner questions:** An owner question that a blocker of this action raised and review.dispose routed here is asked in this stop, with the blocker's options, recommendation and risk: an exact waiver of a failed pre-integration check, which names the change, the failing result, the checked tree id and the risk and is recorded `pre-integration check: waived`, never passed; a resolution of a default-branch conflict that leaves accepted meaning unchanged (keep the default branch's version, or keep the change's, for the named paths); or a project-configuration fault only the owner can clear.\
   **The acceptance entry:** The acceptance entry names in `of` the delivery review entry and the evidence entries read, and records each item's result, the delivery commit, the owner's answer in their words and, when asked, the realized answer.
   - Options: yes / no
   - Ref: rules `owner.authority`, `verification.observable-completion`, `planning.outcome-fidelity`, `roadmap.relationship`; facts `sequence.item-status`; helpers `sequence-status`
   - Stop: always
   - Ask: confirm each done item marked for the owner's observation, and approve completion (integration and publication under the installed policy); for the last item of a sequence not dropped, read against the derived statuses (`sequence-status`), confirm that the sequence's objective is realized or say what remains
   - Produces: `change-ledger` › acceptance
2. observe `ready-to-archive` · Check, before anything is written, that the accepted change can be archived and integrated. No spec, archive or link changes until every guard here passes or the owner has exactly waived it.\
   **The review and the tasks:** the delivery review entry passed the delivery commit, and the branch differs from that commit only in records, or, for a change already archived on its own branch, only in records and in what this action's earlier run applied; a later commit that changes only records does not make the review stale; every tracked task, nested ones included, is done as `plan.progress` reports.\
   **The specs:** compare every delta with its accepted specification, each modified requirement's whole accepted scenario set and never titles or a passing validator alone; for a capability migration, map every removed requirement and scenario to its verified new owner before an empty superseded capability is deleted; the design's specification-impact statement still matches the delivery and the accepted behaviour, and a change without spec deltas is satisfied only by valid metadata and no conflicting delta files;\
   **Spec retirement, notes and warnings:** a capability is retired only for a planned and accepted retirement with migration or deletion proof, recovery evidence and the owner's exact authority; note-bearing content is preserved and every possible note loss or archive warning is dispositioned; use focused direct comparison when a warning, a changed runtime contract, a planned retirement or an unresolved applicability fact prevents relying on the structured inventory and strict validation.\
   **The links:** inventory every inline and reference-style Markdown link and image destination in the change's folder, classing each as a repository-local relative path, fragment-only, external or protocol-relative, root-relative, or unsupported or ambiguous;\
   **Link resolution and rewrites:** for each repository-local relative path record the source, the literal destination, the resolved target, the expected archived source and target and any rewrite needed after the archive (a target inside the change's folder resolves to its archived location, a target outside it to the same target); keep encoding, angle brackets, titles, queries, fragments and link text; leave external, protocol-relative and fragment-only destinations unchanged and root-relative destinations and inline HTML attributes outside the rewrite; never guess.\
   **Incoming links:** Inspect the incoming links and executable dependencies on the active change path, including owning records and tests expected to run after the archive, and precompute only durable replacements.\
   **The practice archive:** run `openspec-archive-rehearsal` against the default branch with the pre-integration gate, which runs `integration-check` on the merged tree from the default branch's declaration and, when they differ, from the change's; every run must pass or be exactly waived; keep the passing result outside the repository for the comparison after the archive. A first formatting failure that a passing retry already handled is not a cause; the unresolved retry result is.\
   **Drift:** a default update that changed only sequence or strategy content is no veto; change-owned drift (a dependency, requirement, compatibility, effect, evidence premise or accepted result) requalifies only what it affects.\
   **After a recorded stop:** For an archived change admitted under a recorded stop, establish what the earlier run already applied and what remains: a link rewrite that already resolves to the archive and a result already recorded are skipped; after a pre-integration-check stop the correction's reviewed descendant is what completes, and nothing archived is reopened.
   - Ref: rules `review.rigor`, `roadmap.relationship`, `owner.authority`; facts `plan.progress`; helpers `openspec-archive-rehearsal`, `integration-check`, `openspec-show`
   - Blocked if: no delivery review entry for this change, or one whose delivery commit the branch has changed since outside the records and this action's own earlier effects; a tracked task not done; the specification-impact statement, the delivered behaviour, the metadata or the delta inventory contradict one another, a plan defect never repaired here; a strict scenario loss; an unresolved or ambiguous link target, an archive-path collision, an unapproved rewrite, unsupported syntax the move could affect, or an overlap that cannot be separated; an incoming dependency with no durable replacement; a practice archive that fails for a cause no script proves mechanical, or that cannot be set up, the practice archive never being bypassed; a difference between the specs the practice archive produces on the merged tree and on the default branch's own specs, or a comparison that cannot be computed; a pre-integration gate result of `fail` or `invalid-declaration` that the owner has not exactly waived; change-owned drift that cannot be requalified within the accepted plan
3. act `resolve-before-archive` · Before the archive, resolve a problem only as `recovery.mechanical-resolution` allows.
   For an archived change, as `recovery.archived-change` requires.
   - Ref: rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`; helpers `openspec-archive-rehearsal`, `integration-check`
   - Mutates: the formatting corrections proved mechanical; at most one default update before the archive and one after it
   - Blocked if: a conflict or failed proof involving the default branch that is not mechanical; a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here
4. act `archive-change` · Archive the change exactly as the guards qualified it, and prove the result.
   Call `openspec-archive` once, after every guard and the gate have passed or been exactly waived; skip the spec update only on an exact authorized decision, and never skip validation without the owner's exact override naming that prerequisite and its risk; never parse an interactive prompt or retry with broader flags.
   Immediately after the archive succeeds, before any correction, link rewrite or record, compare the real specs with the practice archive's saved result. On a divergence, restore as `recovery.spec-restoration` requires.
   Only after a passing comparison: verify every accepted-spec addition, modification, removal, rename, migration and retirement, and that the change exists only at its archive location; disposition every warning before any link effect; apply the plan's exact normalization of duplicate scenarios where the plan has one, removing only those duplicates.
   For an archived change, as `recovery.archived-change` requires.
   - Ref: rules `recovery.spec-restoration`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`; helpers `openspec-archive`, `openspec-archive-rehearsal`
   - Mutates: the accepted specs the deltas update; the change's folder, moved to its archive location
   - Blocked if: the archive returns a warning, a blocked or an error result, or rolled back (the exact result and the rerun command are recorded, the reported state is kept, and no link effect begins); a divergence whose restoration fails or is unavailable, or a comparison that cannot be set up, never treated as a pass; a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here
5. act `links-and-integration-check` · Apply the link rewrites, check the archived result and run the pre-integration check on the tree integration will produce.\
   **After the comparison:** Only after `archive-change`'s passing comparison: apply only the precomputed link rewrites and verify the inventory from the archived locations, with incoming links and executable dependencies on durable sources; apply the formatting corrections the helper proves meaning-preserving and nothing else; run strict validation and the focused document checks, inspect the whole diff this action made, and check the final tree against the default branch.\
   **A moved default branch:** If the default branch moved and a conflict appears, check the final tree, never a raw merge; when it is mechanical and the accepted truth is unaffected, take one default update at this stage, verified as `recovery.mechanical-resolution` requires.\
   **The pre-integration check:** Then run `integration-check` on the tree integration will produce, as it stands before the completion entry is written: the default branch's declaration and, when the change holds a different or a new one, the change's. The check covers everything that will be integrated except the change's ledger; after it only that ledger changes before the route's commit, and any other change means the check is run again. Every run must pass on its own; a pass or a waiver before the archive does not carry over.\
   **Already archived:** For an archived change, as `recovery.archived-change` requires.
   - Ref: rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority`; helpers `openspec-archive-rehearsal`, `integration-check`
   - Mutates: the precomputed link rewrites; the formatting corrections proved mechanical; at most one default update before the archive and one after it
   - Blocked if: a failed validation or final-tree check after the archive that no proved formatting correction clears; a link rewrite or link verification that fails after the archive; a conflict or failed proof involving the default branch that is not mechanical; a spec path the change touched that changed on the default branch since the practice archive, which the practice archive cannot prove after the archive; a pre-integration check on the integrated tree that fails or has an invalid declaration; a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here
6. act `record-completion` · Record completion: the completion entry, with success measures that need real use marked pending. Nothing is written to the sequence entry: for a sequence item, this completion entry is what makes the item delivered.
   The entry records what is true when the route's commit is made: the binding and the checkpoints relied on (the delivery commit accepted, the default branch's tip read for the practice archive and for the last check); the practice archive's result with its raw diagnostics, byte proofs and dispositions, a policy pass never written as a clean raw check; each correction proved mechanical, with its class, exact differences and verification; the archive location and what the synchronization did to each capability (requirements added, modified, removed or renamed; a capability retired, with its recovery guidance); the link results; each validation result and its limitation; each pre-integration check record with its checked tree id, the tree checked before the archive and the integrated tree each with every run's result, or `pre-integration check: none declared` once, or `pre-integration check: waived` with the tree id and the owner's words; both results of an invocation error that was corrected; what integration is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, to be confirmed or reopened later. The integrated tree's record is the last check's, made before this entry was written: it covers everything that is integrated except the change's ledger, and this step changes nothing else. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. Nothing is recorded after the commit: the integration, publication and cleanup results are the command's report and the verified refs.
   The entry also records the decision for every follow-up line of the change that was still undecided at the acceptance stop, the `follow-up` entries of its ledger that no later entry decides (preamble `follow-ups`, `drafts/routing.md`), each with its decision as rule `routing.follow-up-outcomes` defines them: for its destination, naming the idea or the change that will find the line; start after closing; create idea, with the working name of the idea to be created right after the close; or dropped, with the owner's yes in their words. Each decision is the owner's answer to the list the agent put to them with the acceptance, with one recommendation each, for its destination as the default where the destination exists and "create idea X for these?" for the lines that name a new idea, so that one yes settles the list. A line the owner decided earlier keeps the entry that recorded it and is not listed again, and nothing is written in any other target's ledger. `ready-to-archive` has checked, before anything was written, that every follow-up then in the ledger was decided and that no line addressed to the change was still open. A follow-up first written after that check is undecided when this step is reached. The archived route is then not taken: the action leaves by the blocked route, which commits the archived state as it is, and the missing decision is an owner question for the acceptance stop on re-entry, under `recovery.archived-change`.
   - Ref: rules `verification.observable-completion`, `recovery.bounded`
   - Mutates: the change ledger's completion entry
   - Produces: `change-ledger` › completion

**Records:**
- `change-ledger` › acceptance — `owner-acceptance`
- `change-ledger` › completion — `record-completion` · when: completion is approved

**Routes:**
- **archived** → archived
  - Kind: end
  - Decided by:
    - `owner-acceptance` → yes
    - `ready-to-archive`
    - `resolve-before-archive`
    - `archive-change`
    - `links-and-integration-check`
    - `record-completion`
  - Command: `integrate`
  - Information:
    - writes `change`: archived
    - writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized
- **not accepted** → review.dispose
  - Kind: re-route
  - Decided by:
    - `owner-acceptance` → no
  - Information:
    - writes `change-ledger`: review entry: an open line with what the owner did not accept and why (owner feedback on the delivery, routed as far back as it reaches)
- **blocked** → review.dispose
  - Kind: blocked
  - Decided by:
    - `ready-to-archive`
    - `resolve-before-archive`
    - `archive-change`
    - `links-and-integration-check`
  - Information:
    - writes `change-ledger`: blocker entry: what stopped at which step; the paths and exact differences with the full failing result; the agent's judgment of whether accepted requirements, behaviour, design, policies or workflow rules are affected, and why; what would unblock it, the options and one recommendation; for a conflict or failed proof involving the default branch, exactly three options naming the affected paths (keep the default branch's version; keep the change's version; return the work to execution), the first two open only when accepted meaning is unaffected and only on the owner's exact grant; a failing or invalid pre-integration check held by the change is named a delivery defect, and an invalid declaration held only by the default branch a project-configuration fault for the owner; any owner question is named as what would unblock it. Before the archive the change stays active and nothing is archived, linked, synchronized or integrated. After the archive the route's one commit carries the archived state exactly as it is, with the blocker entry naming the stop's kind (archive divergence; a failed validation or formatting check after the archive; an archive warning; an integration stop; a pre-integration check) and every completed and incomplete effect; nothing is moved back, archived again or claimed complete

**Notes:**
The `archived` route is taken only when every guard and operation is satisfied or exactly waived and the resulting state is coherent, and only for a tree whose pre-integration runs all passed or are covered by a recorded waiver. Its one commit carries the archived change, the synchronized specs, the link rewrites and the action's Records; its command, `integrate`, then merges that commit into the default branch under the installed policy, publishing or local-only, and cleans up, before any other work; the action ends there. After `integrate` returns, the report to the owner leads with the practical result and states every completed and incomplete effect, the archive and spec paths, the validation result, the completion commit and the merge, the remote state and what remains. It then gives the change's follow-ups, numbered: first the next steps, each line decided start after closing with the action that would take it, and before them any new idea the owner said yes to creating, which is created first, in the same session; then each line left for its destination, with the idea or change whose next action will find it; then each one dropped. The owner's reply is an ordinary owner message, and each step taken enters its ordinary action (`routing.follow-up-outcomes`). The `idea-ledger` disposition is written only for a sequence whose objective the owner confirmed realized at the stop. A `not accepted` answer is owner feedback: review.dispose routes it as far back as it reaches, never straight to execution. The blocked route repeats the preamble's default only so its Information can carry the blocker's content and the drafts render clean while the tool reads topics from `framework.md` alone (tooling T4 of the review mapping); A4b drops the repetition at adoption. Like every action, change.complete runs its whole procedure on re-entry: there is no resume point, each step confirms what stands and remakes what an open item touches, and for a change already archived on its own branch the archived state is a scope condition on `ready-to-archive`, `resolve-before-archive`, `archive-change` and `links-and-integration-check`.
Drafted in pass 4b (distiller, 2026-11-10, change `draft-complete-workflow`) from G1 to G8 of `conversion/complete/distillation.md`. The card's two steps are six (departures D1 and D7): the observe step `ready-to-archive` and the act steps `resolve-before-archive`, `archive-change` and `links-and-integration-check` carry the kit's guards, practice archive, archive and proof, which need the agent's judgment and change the working tree before the route's commit (schema §1, §3); the practice archive and the pre-integration check are called from those steps, the second run "before choosing the route" as the kit has it; that last check covers everything integrated except the change's ledger, which `record-completion` writes after it (owner, 2026-11-10). The three act steps and the three `pasted` rules they cite, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are the restructure R3 of 2026-11-10 on the owner's feedback, with its correction of the same day: layout only, every clause kept word for word (D7; `conversion/complete/restructure.md`). No `resume-archived` step (D2; schema §6b): the archived-change recovery remains, as the execute and review drafts already carry it (execute departure D4, review departure D5). The completion entry records nothing after the route's commit (D3). The owner's decision to complete past a recorded review blocker is review.dispose's round-limit stop (D4), and an owner need a blocker of this action raises is asked at `owner-acceptance` on re-entry (D5; schema §4). `owner-acceptance` states the `sequence-status` condition as step text: a judge step carries no `Blocked if`, and a fact that cannot be observed is already a blocked cause of the preamble's default route (schema §6; HANDOFF item 34: building the helper is C2's). The card's wording is kept word for word in the Purpose, in `owner-acceptance`'s sentence, first line, Options, Stop, Ask and Produces, in `record-completion`'s sentence, Mutates and Produces, in the Records, and in the `archived` and `not accepted` routes; so are the four sentences of the owner's decision of 2026-10-25 on the `sequence-status` condition in `owner-acceptance` (STATUS decision log; "Condition: … Without the helper the derivation is not accepted."; the label "M5" is dropped from their parenthesis on the owner's approval of 2026-11-10). The rest is agent wording, marked draft in `drafts/complete.mapping.md`.

# Rules

## recovery.mechanical-resolution · Mechanical resolution

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a problem is resolved without the owner only when a script proves it mechanical, with the class, the exact differences and the verification recorded. Prevent: a rebase, a merge taken on the classifier's authority, or any other merge.

**Statement:**
**Mechanical only.** Before the archive, resolve a problem without the owner only when a script proves it mechanical, recording the class, the exact differences and the verification:

- trim only the surplus terminal blank lines the practice archive labels correctable in the change's own Markdown, check that they are the only bytes removed, and rerun the practice archive;
- when the practice archive reports a merge conflict it marks mechanical (every conflict formatting-only or generated output, every other path merging cleanly) and the changed default branch has no effect on the change's accepted truth, take the default update by merge, never rebase, resolving only by the reported classes, at most once before the archive, then verify strict validation, `git diff --check`, the declared check where one is declared and a repeated practice archive.

**The classifier.** The classifier only classifies; it never authorizes a merge, and no other merge is added.

**Kit source:**
`conversion/complete/distillation.md` G4 (R65, R66d, R66k, R92, R96, R200, R213); `conversion/complete/catalogue-additions.md` `rule:recovery.mechanical-resolution` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day). The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`resolve-before-archive`, and `links-and-integration-check` for the verification of the one default update after the archive).

## recovery.spec-restoration · Spec restoration

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: a divergence is recorded and restored in the same run from the regenerated specs, with both comparisons passing. Prevent: an edit to a requirement's meaning or to another path, or a divergence called a formatting failure.

**Statement:**
**Restore in the same run.** On a divergence, record the paths and the expected and actual digests and restore in this run: regenerate the specs from the pre-archive source with the helper, replace only each divergent accepted-spec path with its regenerated bytes, restore a missing expected file, remove an unexpected one only when the regenerated set lacks it, and edit no requirement's meaning and no other path; the comparison against the regenerated result and against the saved result must both pass.

**Not a formatting failure.** A divergence is never called a formatting failure.

**Kit source:**
`conversion/complete/distillation.md` G4 (R68b, R95, R114, R115, R116); `conversion/complete/catalogue-additions.md` `rule:recovery.spec-restoration` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day). The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`archive-change`).

## recovery.archived-change · Archived change

**Status:**
draft

**Applies:**
pasted

**Intent:**
Encourage: for an archived change, a step applies only what remains of its work, or the owner's exact resolution recorded with the owner's words. Prevent: archiving again or unarchiving, implementing the correction of a failed check, or editing acceptance or review records.

**Statement:**
**Archived change limits.** For an archived change:

- never archive again or unarchive;
- apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks;
- never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery;
- never edit acceptance or review records.

**Kit source:**
`conversion/complete/distillation.md` G4 (R105c, R113, R118, R217b); `conversion/complete/catalogue-additions.md` `rule:recovery.archived-change` (new, correction FB1-CR1 of change `draft-complete-workflow`, 2026-11-10, on the owner's decision of that day). The Statement is the paragraph that closed `change.complete` › `archive-change` before the restructure, moved whole and word for word, with "the above" rewritten as "the citing step's work" (departure D7 of `drafts/complete.mapping.md`; `conversion/complete/restructure.md`). Cited by `change.complete` (`resolve-before-archive`, `archive-change` and `links-and-integration-check`).

# Information

## change-ledger · Change ledger

**Category:**
record

**Status:**
draft

**Definition:**
One timeline per change: reviews (one entry per action run, with a line per reviewed step and per incoming finding), evidence, acceptance and completion. Its first entry, origin, is written by change.propose's route and links the idea and, for a sequence item, the item at the sequence commit read; its properties (the change, the idea, the item or none, the summary) make the change observable like an idea, and the proposal stays pure OpenSpec. Every entry's header carries a summary, so a reader takes the change's latest entry for its current state.
The one durable home of actual results from execution on; the ledger stays with the change after archive.

**Location:**
default branch, `openspec/changes/<name>/ledger.md`

**Write rules:**
Append only, newest last; entries are never edited. The canonical meaning lives in the change artifacts; the ledger records how it was reviewed, delivered, accepted and completed.
Every number given to a done item, a task's proof or a review line stays unchanged from its first durable record through tasks, evidence, review, acceptance, completion and archive. Each material item is a readable section with headings and lists, never a Markdown table.
Origin entry. Written by change.propose's meaning written route, once per change. It records the idea and the commit of its records the change was created from; for a sequence item, the item at the sequence commit read, the decisions, the genuine constraints and dependencies and the predecessor evidence the change inherits, and the sequence's actual review state as recorded; and any planning-only exception: the owner's planning-only authority under which the change was planned ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further, or none. The entry is attribution, never a second lifecycle cursor.
Review entry. One `review` entry per action run, drafted as the procedure runs and committed in its final state by the terminal route. Its `subject` property names the records reviewed, one or more of intent, research, proposal and design, specs and tasks, implementation: the independent review before implementation (`review.planning`) names the whole chain, a self-check names what its action wrote. Its `rigor` is Verification, Focused, Deep or Adversarial, as `review.rigor` defines them; its `result` pass, corrected or open; `execution-approved` yes or held, set by `review.planning`'s execution approval only. Its first section records, before any check, the reviewed commit and baseline, the coverage and rigor with their evidence, the round number within the current count, whether the action's review steps were isolated (only `review.planning` and `review.delivery` can be; a self-check entry says none) and, when they were, the reviewer's selection: the owner's selection source (an owner-named pair, or the role and tier through `model-roles`), the selected pair after validation, the requested pair sent to the harness, and the actual pair the harness independently reported or observed, left unknown when no independent source exposes it, since neither the selection nor matching selected and requested values establish the actual value; overrides, frozen-condition conflicts, unsupported choices, request mismatches, the returned validation report and, for a flagged result, the usable-or-unusable decision and its reason; and the containment limits disclosed. Then one line per reviewed step and per incoming item, in step order, as the template says, each a readable section and never a Markdown table: the product and commit checked, the reference, the result (pass; corrected with what was found, what changed and the attempt count; open with the finding's claim, evidence, confidence or limitation, smallest remedy and affected surface) each opening with `of:`, what that line checked. An open line ends in this entry: its class, reach, disposition and the action addressed are written by `review.dispose` in its own review disposition entry, which names this entry and line; nothing is added to a committed line. When several open lines reach several layers, `review.dispose` disposes every line and takes one route, to the earliest action any line reaches; the other lines wait in the committed entry, and each later action receives its own when the ordinary routes reach it. The action a line is addressed to records its resolution in its own review entry's line for the incoming item: applied, or overtaken with the reason when the upstream revision made the correction moot, so a stale correction is never applied. Every review entry names what it reviewed in `of` (entry numbers of this ledger or the idea ledger, or an artifact entry and its version), so a helper can show any entry with its reviews, dispositions and supersessions beneath it. Owner feedback and the review's own findings are kept apart by source. The entry never transcribes the conversation, copies tasks or evidence, or becomes a parallel task system; a round that follows a correction is a new entry, and a reset by owner direction removes or renumbers nothing.
Evidence entries. Record actual automated checks and real-use observations per task proof: command or observation, result, path or commit, limitation. Each proof's result is one terminal result: passed; delegated, naming the accepted source and its result; not applicable, with why; or waived, recording the exact owner waiver and the known limitation, never passed. An applicable check whose evidence is missing or unusable is not verified, with the specific reason, and is kept apart from not applicable. A claim's evidence is reported as supported within tested conditions, contradicted, inconclusive or superseded, with its limitation, never as a score. A permitted correction during execution is recorded in the entry of the proof it affected, as the change and the reason, with the failed run preserved unchanged. The verification of a task's result against its task and proof (`verify-units`) is the Verification section of that task's evidence entry, written in the same run and the same commit as the evidence.
Review disposition entry. Written by `review.dispose`, one entry per run, committed by the one route it takes: its `of` names the review entries and line numbers, and any blocker, it disposes; one section per line records the disposition (accepted, narrowed or rejected) with the reason, the class (fidelity or substance), the layer reached (objective, research, sequence, meaning, plan, delivery), the action addressed, the affected surfaces and the authority the correction rests on, apart from the reviewer's advice, which stays on the review entry; the entry's `reach` is the earliest layer any accepted line reaches, or `none` when every line was rejected or overtaken; the entry records the round number within the current count, the coverage set for the correction (bounded, or effectively new as proposed, which takes effect on the owner's yes at the proposing action), whether a live execution was stopped and at which commit, the one route taken and the other open lines still waiting. The review entry it disposes is never edited.
Acceptance entry. Written by change.complete's acceptance stop, one entry per ask: its `of` names the delivery review entry and the evidence entries that review's `outcome-evidenced` line names; it records each done item of the intent by its number with one result (accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed), the delivery commit, the owner's answer on completion in their words (`approved` yes or no) and any exact waiver or resolution the owner granted at the stop; for the last item of a sequence not dropped, `realized` and a section record the owner's answer to the realized question (yes, or no with what remains), and `realized` is not asked otherwise. A later ask keeps the results an earlier entry records and repeats only what a correction invalidated. No separate acceptance artifact exists.
Completion entry. Written by change.complete's `record-completion` and committed by the archived route before integration, so it records what is true at that commit: the initial binding and the relied-upon checkpoints; the practice archive's result and each correction proved mechanical; the archive and synchronization outcome, the link results and the validation results; each pre-integration check record with its checked tree id, or none declared, or waived with the owner's words, the last check covering everything integrated except this ledger, which is written after it; the integration the route's command is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, `pending` naming the pending measures or none. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. The integration, publication and cleanup results are not in the entry: nothing is committed after integration, and the command's report and the verified refs establish them. For a sequence item this entry's existence is what makes the item delivered.
Every entry starts with the record header (preamble `record-header`): a block of `key: value` lines, one record carrying the entry number (chronological within this ledger), kind, record, change, action, route, date, session, source, purpose, authority (the owner's words, or none needed), base commit and summary, followed by the entry's declared properties; the heading names the number, the kind, the action and the route.

**Entries:**
- **origin**
  - Write: append
  - Template: `templates/change-ledger/origin.md`
  - Properties: change, idea, item, summary
- **review**
  - Write: append
  - Template: `templates/change-ledger/review.md`
  - Properties: subject, coverage, rigor, result, execution-approved, of
- **review disposition**
  - Write: append
  - Properties: of, reach, coverage, round, route
- **evidence**
  - Write: append
  - Template: `templates/change-ledger/evidence.md`
- **acceptance**
  - Write: append
  - Template: `templates/change-ledger/acceptance.md`
  - Properties: of, approved, realized
- **completion**
  - Write: append
  - Template: `templates/change-ledger/completion.md`
  - Properties: pending

**Kit source:**
`drafts/review.md`'s whole draft of this item, copied whole (design D4 of change `draft-complete-workflow`); the additions are the complete workflow's: `conversion/complete/distillation.md` G39 with G2 and G5 (the acceptance entry: R9b, R30c, R130a, R148b, R155a, R160b, R170b, R325; the completion entry: R60f, R61a, R66l, R72, R74k, R90d, R164a, R210b, R211b, R300, R326); HANDOFF §c items 7 (the acceptance pair), 32 and 34; STATUS decision log 2026-10-25. Held items H-I1 and H-I2 in `drafts/complete.mapping.md` name every difference from `drafts/review.md`'s text: the Acceptance entry and Completion entry sentences of the Write rules and the Properties lines of those two entries, nothing else. Not merged here: the execute mapping's held additions to this item (its H-I1 to H-I3) and this workflow's H-I3 (the blocker entry at change.complete), which A4b merges with the review draft's own held items. The review draft's Kit source, kept: The adopted item of `framework.md`, copied whole (design D4 of change `draft-review-workflow`); the additions are the review workflow's: `conversion/review/distillation.md` G31, G56 (R66c, R67c, R285b; R165b; R53g, R146n, R184, R169a, R389, R543, R771a; R698a, R703a, R752a, R757–R760); the owner's direction of 2026-10-27 (reviews filed under what they review; the review template's "filled by review.dispose" sentence); HANDOFF §c items 7, 11, 14 (review part), 30; `conversion/review/catalogue-additions.md`. Held item H-I1 and H-I2 in `drafts/review.mapping.md` name every difference from the adopted text; the Template field of the review disposition entry is added by A4b when it moves `drafts/templates/change-ledger/review-disposition.md` into `templates/`. Adopted text: `conversion/frame/distillation.md` G52 (review entry: R316, R317, R318, R319, R320, R321, R444, R1724, R1843, R1865, R1941b, R1942, R1943, R1995a), G53 (evidence, acceptance and completion entries; write rules: R445a, R536, R1891, R1944b, R1994, R1995b; departure D3: the kit's label classes are not carried, the numbers' stability is). Definition, origin entry and the header line: `framework.md`. Remediation C of the change workflow (distiller, 2026-10-27; owner decisions of 2026-10-27, Q5 and the several-findings rule, leave Q4): the origin entry's four properties (change row R69i; reverses the proposal front-matter decision of the same day), the one-route rule and the `overtaken` resolution on the review entry's lines. The ledger replaces the kit's plan-review.md, findings.md and evidence.md (the clause moved here from the Definition, remediation R2+R4 part 1, audit PA19).

# Commands

## integration-check · Integration check

**Kind:**
helper

**Status:**
draft

**Definition:**
Run by `change.execute`'s tasks done route command on the staged delivery, and called from `change.complete`'s steps. Runs the project's declared pre-integration check, when the project declares one, in a clean checkout of one given tree, and returns one result record: the status (`pass`, `fail`, `invalid-declaration` or `none-declared`), the checked tree id, the commit and digest of the declaration used, the command, the exit code, the duration and a sanitized tail of the output. The status is `pass` only on exit 0 within the timeout; a non-zero exit, a timeout, a start failure or a dirty checkout is `fail`. At `change.complete` it runs twice: before the archive, through the practice archive's gate (`openspec-archive-rehearsal`, from `ready-to-archive`), on the default merged with the change; and after the archive, from `links-and-integration-check`, on the tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two) as it stands before the completion entry is written, built without creating a commit that any ref names. That last check covers everything that will be integrated except the change's ledger: the completion entry is written after it, so the integrated tree differs from the checked tree in that ledger and in nothing else. Each time it runs the default's declaration and, when the change holds a different or a new one, the change's as well, and every run must pass. A result stands for the tree it checked and no other, the change's ledger excluded: a pass or a waiver before the archive is never reused after it. `review.delivery` reads the recorded result and compares its tree id with the delivery commit, the ledger itself excluded, and never reruns the check. A project-specific command runs only through the declaration.

**Effects:**
Read-only on the repository: the check runs in a temporary checkout that is removed afterward, and no commit, ref or record is written. The caller records the result.

**Kit source:**
`conversion/complete/catalogue-additions.md` `command:integration-check` (redeclared; first declared by the frame, change, review and execute additions); `conversion/complete/distillation.md` G29 (R60d, R74j, R210a, R211a, R214, R216). The execute side (the tasks done route) is `conversion/execute/distillation.md` G45 and the change mapping's KM-11. Departure D1 of `drafts/complete.mapping.md`: at `change.complete` the helper is called from steps, not run by the route's command.

## openspec-archive · OpenSpec archive

**Kind:**
helper

**Status:**
draft

**Definition:**
Called from `change.complete` › `archive-change`, once, after every guard and the pre-integration gate have passed or been exactly waived. Runs the pinned OpenSpec archive transaction for one named change through the kit's exact-version runtime entry, non-interactive and with a structured result: it merges the change's deltas into the accepted specs, retires a capability only under valid retirement metadata, validates the rebuilt specs, moves the change's folder to its dated archive location, and rolls back on failure. A change whose specs artifact is validly skipped archives without delta files. Skipping the spec update, or skipping validation, is an option the step passes only on the exact decision its text names. The result is success, success with warnings, blocked or error, with the archive location and the specs it touched. The transaction's own behaviour is OpenSpec's; the kit pins the version and the entry. The practice run in a temporary copy is `openspec-archive-rehearsal`.

**Effects:**
Changes the working tree only: the accepted specs the deltas update, and the change's folder, moved to its archive location. Commits nothing. A failed transaction rolls back and leaves the change active.

**Kit source:**
`conversion/complete/catalogue-additions.md` `command:openspec-archive`; `conversion/complete/distillation.md` G31 (R146). The step's conditions on the call are G4's (R67b, R67c); the transaction's internals are `left-to:openspec`.
