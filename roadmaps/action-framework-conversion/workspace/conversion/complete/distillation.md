# Distillation: complete

Pass 3 (distiller, Claude Fable 5.2 medium, S2 of change `draft-complete-workflow`, 2026-11-10, after the pass 2b commit `0209b9ca`), under brief §8, in the execute distillation's format. Every ledger row whose destination is an action, rule, fact, information, command, profile or preamble element is in exactly one group below; the `routing-layer:` rows are grouped as held in Part B. Each group names its destination, the surviving statement the draft will carry, the rows absorbed, what was cut and why, and any departure from the kit or the card (`departure:`). Rows classified to actions of other workflows (`change.write`, `review.delivery`, `review.dispose`) are grouped in Part B with no surviving statement. A group that adds to an item already in `framework.md`, `drafts/review.md` or `drafts/execute.md` names the item and states only what the item does not already say, as a **held item** for A4b (design D4); a group whose rows the item already states says so and adds nothing. Part E cites or absorbs the 53 rows the planning, frame, change, review and execute ledgers hold for `change.complete`, and the rows of the three pending questions. The groups were written from the rows, read after the pass 2b commit, not from `framework.md`'s card; the card is cited only where its wording is the owner's. In this pass five rows were re-pointed (`3:` in the Note: R74k, R210b, R211b, R74f, R206b) and four decision rows appended (R324 to R327).

Vocabulary: the surviving statements use the framework's names only. The plan is the specs, the tasks and the drafted documents; the meaning is the proposal and design; the default is the project's default branch; the practice archive is the `openspec-archive-rehearsal` helper's run in a temporary copy and the archive is the real one; the delivery commit is the commit the delivery review passed; a blocker is the entry the blocked route writes. The kit's **A**, **C**, **T** and **M**, `evidence.md`, Human Acceptance labels, the judged stop, the recovery checkpoint and Resume after the real archive appear only in the ledger and in the Cut lines.

Dedup rules applied (§8): one place per duty; two actions make a rule, one action makes step text; enforced is not stated; conditions survive, prose does not; specs inform wording and are not copied; every statement says who observes, judges, does or asks.

## Part A. `change.complete`

#### G1 · `action:change.complete/purpose`

**Surviving statement.** Present the delivery review's evidence against the intent's done items, ask the owner to observe the items only they can and to approve completion, in one stop after independent review; then integrate and archive the change. Measures of success that need real use are recorded pending.

**Rows.** R2, R143. The card's Purpose is the owner's wording and is kept word for word; the rows add nothing.

**Cut.** "Guard, synchronize" (the steps G3 and G4); "reconcile strategy separately" and "roadmap transition" (`superseded:M14`: the sequence relationship is reviewed at every review, and the item's delivered status follows from the completion entry; R69a, R70b); "final checkpoint" (the route's one commit).

#### G2 · `action:change.complete/step:owner-acceptance` (judge, the one stop) and `record:change-ledger.acceptance`

**Surviving statement.** Is every done item the intent marks for the owner's observation accepted, and completion approved? Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's. Read the delivery review's entry at the delivery commit and take the evidence for each done item from the evidence entries its `outcome-evidenced` line names in `of`; read the intent's done items and success measures, and the open items addressed here. Convey the review's result as it stands, with its recorded limitations, risks and waivers: no reassessment, no judgment supplied where the review left none, no separate statement of success demanded, and success never inferred from ticked tasks, passing tests, a waiver or an earlier stop. Each done item gets one result, recorded once in the acceptance entry: accepted on the evidence, or, for an item marked for the owner's observation, what the owner observed; not applicable states why; waived records the owner's exact words and the known limitation and is never a pass. A delivered document gains no owner observation the intent does not mark. Present the remaining items together, each with its claim, the evidence, the observation or decision asked, the expected result and the safe alternatives; take one combined answer, or go item by item when the owner asks; keep earlier results an entry already records and ask again only for an observation a later correction invalidated. Acceptance is the owner's answer here and is never inferred. The same ask previews what a yes sets going, as one sequence: the archive, the one commit, integration into the default, and publication and cleanup under the installed policy; a local-only policy stays local. When the change is the last item of its sequence that is not dropped, the realized question goes in the same ask: is the sequence's objective realized, or what remains. Derived statuses are read only through `sequence-status`. Condition: a very easy projection of the latest statuses. One command (a kit helper) shows each sequence's items with their current derived status and the change behind each. It reads the active and archived changes and needs no agent judgment. Without the helper the derivation is not accepted. So when `sequence-status` cannot show them, the statuses are never worked out by reading the records: the fact cannot be observed and the action is blocked. The accepted delivery is evidence for the answer, never the answer; a sequence impact the delivery review recorded is presented with the evidence, and nothing is written to the sequence. On re-entry the stop is not asked again while what was accepted is unchanged. An owner question a blocker of this action raised and review.dispose routed here is asked in this stop, with the blocker's options, recommendation and risk: an exact waiver of a failed pre-integration check (naming the change, the failing result, the checked tree id and the risk; recorded `pre-integration check: waived`, never passed), a resolution of a default-branch conflict that leaves accepted meaning unchanged (keep the default's version or keep the change's, for the named paths), or a project-configuration fault only the owner can clear. The acceptance entry names in `of` the delivery review entry and the evidence entries read; it records each item's result, the delivery commit, the approval in the owner's words and, when asked, the realized answer.

**Rows.** `step:owner-acceptance`: R8b, R9b, R11b, R15b, R16, R30c, R36c, R37a, R69b, R130a, R145c, R148b, R155a, R158a, R160b, R161a, R170b, R195a, R209a, R268. `record:change-ledger.acceptance`: R325 (decision row).

**Cut.** "Human Acceptance labels" and "Automated Evidence labels" (`superseded:M4`: the done items are the intent's and each task names its proof; R9a and R160a are the delivery review's, G10); "dependencies, accepted specifications, deltas, roadmap relationship, Git checkpoint, and exact completion paths" from R16's reading list (the guards read them, G3; the facts are the command's); "Consult the latest verified published strategy once … changed priority, sequence, dependency, boundary" (R69b, R195a: `superseded:M14`, the sequence relationship is reviewed at every review; only "every item now Done" survives, as the realized question, and the sequence impact the review recorded is presented, not re-derived); "a missing/ambiguous origin item or rehearsed status conflict" (`superseded:M4`: no status is written; the origin entry is admission's); "Change Complete SHALL start only after the change's planner has asked the owner" (R209a: the ask is this action's own first step); "historical cleanup release/deletion … for exact inventoried candidates" (R268: `branch-cleanup` states that historical cleanup is a separately invoked maintenance operation, never part of this action).

**departure:** the kit takes acceptance in Change Review and the completion approval between the two workflows; the card joins them in this step (owner, STATUS decision log 2026-10-25). Item 34's condition is step text: when `sequence-status` cannot show the statuses they are never worked out by reading the records, the fact cannot be observed, and the action is blocked by the preamble's default (schema §6); a judge step carries no `Blocked if`.

**Owner answer (2026-11-10, Q4).** The owner's 2026-10-25 sentence is carried as "One command (a kit helper) shows…": the label "M5" in the decision log's parenthesis is dropped on the owner's approval, and nothing else in the four sentences changes.

#### G3 · `action:change.complete/step:ready-to-archive` (observe) and its Blocked if

**Surviving statement.** Check, before anything is written, that the accepted change can be archived and integrated. No spec, archive or link changes until every guard here passes or the owner has exactly waived it.
The review and the tasks: the delivery review entry passed the delivery commit, and the branch differs from that commit only in records, or, for a change already archived on its own branch, only in records and in what this action's earlier run applied; a later commit that changes only records does not make the review stale; every tracked task, nested ones included, is done as `plan.progress` reports.
The specs: compare every delta with its accepted specification, each modified requirement's whole accepted scenario set and never titles or a passing validator alone; for a capability migration, map every removed requirement and scenario to its verified new owner before an empty superseded capability is deleted; the design's specification-impact statement still matches the delivery and the accepted behaviour, and a change without spec deltas is satisfied only by valid metadata and no conflicting delta files; a capability is retired only for a planned and accepted retirement with migration or deletion proof, recovery evidence and the owner's exact authority; note-bearing content is preserved and every possible note loss or archive warning is dispositioned; use focused direct comparison when a warning, a changed runtime contract, a planned retirement or an unresolved applicability fact prevents relying on the structured inventory and strict validation.
The links: inventory every inline and reference-style Markdown link and image destination in the change's folder, classing each as a repository-local relative path, fragment-only, external or protocol-relative, root-relative, or unsupported or ambiguous; for each repository-local relative path record the source, the literal destination, the resolved target, the expected archived source and target and any rewrite needed after the archive (a target inside the change's folder resolves to its archived location, a target outside it to the same target); keep encoding, angle brackets, titles, queries, fragments and link text; leave external, protocol-relative and fragment-only destinations unchanged and root-relative destinations and inline HTML attributes outside the rewrite; never guess. Inspect the incoming links and executable dependencies on the active change path, including owning records and tests expected to run after the archive, and precompute only durable replacements.
The practice archive: run `openspec-archive-rehearsal` against the default with the pre-integration gate, which runs `integration-check` on the merged tree from the default's declaration and, when they differ, from the change's; every run must pass or be exactly waived; keep the passing result outside the repository for the comparison after the archive. A first formatting failure that a passing retry already handled is not a cause; the unresolved retry result is.
Drift: a default update that changed only sequence or strategy content is no veto; change-owned drift (a dependency, requirement, compatibility, effect, evidence premise or accepted result) requalifies only what it affects.
For an archived change admitted under a recorded stop, establish what the earlier run already applied and what remains: a link rewrite that already resolves to the archive and a result already recorded are skipped; after a pre-integration-check stop the correction's reviewed descendant is what completes, and nothing archived is reopened.
Blocked if: no delivery review entry for this change, or one whose delivery commit the branch has changed since outside the records and this action's own earlier effects; a tracked task not done; the specification-impact statement, the delivered behaviour, the metadata or the delta inventory contradict one another (a plan defect, never repaired here); a strict scenario loss; an unresolved or ambiguous link target, an archive-path collision, an unapproved rewrite, unsupported syntax the move could affect, or an overlap that cannot be separated; an incoming dependency with no durable replacement; a practice archive that fails for any cause no script proves mechanical, or cannot be set up (the practice archive is never bypassed); a difference between the specs the practice archive produces on the merged tree and on the default's own specs, or a comparison that cannot be computed; a pre-integration gate result of `fail` or `invalid-declaration` not exactly waived; change-owned drift that cannot be requalified within the accepted plan.

**Rows.** `step:ready-to-archive`: R30a, R30e, R31a, R31b, R31c, R34a, R36a, R51a, R51c, R53, R54, R66b, R74d, R117, R145a, R145e, R147a, R149, R152, R154a, R155c, R157a, R167, R168, R171a, R172, R173, R174, R175. `step:ready-to-archive/blocked`: R36b, R157b.

**Cut.** "Git state is safe … authority are exact" and "exact permission to update specifications, archive …, integrate it, and clean only conclusively safe local state" (R30e, R145e: `admission`, `worktree` and `integrate` check them; the permission is the acceptance stop's yes); "reconcile every completion-journey recovery tip into **C** or retain it explicitly" (R54: `integrate`, "recovery checkpoints the result needs must be contained first"); "skip steps 8–10 and resume at step 11, then re-enter step 12's … route selection" (R117: no resume point, the whole procedure runs and each step confirms what stands, schema §6b; the route selection is `integrate`'s, G27); "prepare separately owned strategic reconciliation" (`superseded:M14`); "SHALL retain … explicit Human Acceptance, independent review" (R154a: G2 and this step's first guard); "every stable evidence label has a valid terminal result" (R30a: review.delivery's `outcome-evidenced` line and G2's one result per done item); "Status reports `isPlanningComplete`" and "all schema-reported paths and action context remain consistent" (R31a: `admission`, identity and root from OpenSpec status and apply instructions; `plan.progress` carries the CLI's state and criteria); "unless an already sufficient exact owner override applies" (R36b: `owner.authority`, "Exact overrides"; the step's opening sentence admits the exact waiver); "SHALL NOT require a separate outcome-success statement or duplicate record" (R157a: G2).

**Remediation R1 (audit AF-1, 2026-11-10).** The first guard, its two Blocked if causes and the eight rows (R30a, R31a, R36a, R145a, R157a, R171a from G24; R36b, R157b from G40) were added here: pass 3 had them as already stated by `admission` and the blocked-route topic, and neither states them. The archived clause is this pass's: after the archive the branch necessarily differs from the delivery commit by the archive itself. The fact's readers gain this action (held item H-F1).

**departure:** the card has no such step; the guards and the practice archive need the agent's judgment and must run before the archive, which is itself a step (D1). The practice archive is called from this step, where `framework.md`'s item says the `archived` route's command runs it (held item H-K2, G32).

#### G4 · `action:change.complete/step:archive-change` (act), its Mutates and its Blocked if

**Surviving statement.** Archive the change exactly as the guards qualified it, and prove the result.
Before the archive, resolve a problem without the owner only when a script proves it mechanical, recording the class, the exact differences and the verification: trim only the surplus terminal blank lines the practice archive labels correctable in the change's own Markdown, check they are the only bytes removed, and rerun the practice archive; when the practice archive reports a merge conflict it marks mechanical (every conflict formatting-only or generated output, every other path merging cleanly) and the changed default has no effect on the change's accepted truth, take the default update by merge, never rebase, resolving only by the reported classes, at most once before the archive, then verify strict validation, `git diff --check`, the declared check where one is declared and a repeated practice archive. The classifier only classifies; it never authorizes a merge. No other merge is added.
Call `openspec-archive` once, after every guard and the gate have passed or been exactly waived; skip the spec update only on an exact authorized decision, and never skip validation without the owner's exact override naming that prerequisite and its risk; never parse an interactive prompt or retry with broader flags.
Immediately after the archive succeeds, before any correction, link rewrite or record, compare the real specs with the practice archive's saved result. On a divergence record the paths and the expected and actual digests and restore in this run: regenerate the specs from the pre-archive source with the helper, replace only each divergent accepted-spec path with its regenerated bytes, restore a missing expected file, remove an unexpected one only when the regenerated set lacks it, and edit no requirement's meaning or other path; the comparison against the regenerated result and against the saved result must both pass. A divergence is never called a formatting failure.
Only after a passing comparison: verify every accepted-spec addition, modification, removal, rename, migration and retirement, and that the change exists only at its archive location; disposition every warning before any link effect; apply the plan's exact normalization of duplicate scenarios where the plan has one, removing only those duplicates; apply only the precomputed link rewrites and verify the inventory from the archived locations, with incoming links and executable dependencies on durable sources; apply the formatting corrections the helper proves meaning-preserving and nothing else; run strict validation and the focused document checks, inspect the whole diff this action made, and check the final tree against the default. If the default moved and a conflict appears, check the final tree, never a raw merge; when it is mechanical and the accepted truth is unaffected, take one default update at this stage, verified as before the archive.
Then run `integration-check` on the tree integration will produce (the completion tree when the default is its ancestor, otherwise the conflict-free merge of the two), as it stands before the completion entry is written: the default's declaration and, when the change holds a different or new one, the change's. The check covers everything that will be integrated except the change's ledger; after it only that ledger changes before the route's commit, and any other change means the check is run again. Every run must pass on its own; a pass or waiver before the archive does not carry over.
For an archived change: never archive again or unarchive; apply only what remains of the above, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words (not a review pass; the delivery commit unchanged; acceptance not reopened unless the owner asks); never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery, and never edit acceptance or review records.
Mutates: the accepted specs the deltas update; the change folder, moved to its archive location; the precomputed link rewrites; the formatting corrections proved mechanical; at most one default update before the archive and one after it.
Blocked if: the archive returns a warning, a blocked or an error result, or rolled back (the exact result and the rerun command are recorded, the reported state kept, and no link effect begins); a divergence whose restoration fails or is unavailable, or a comparison that cannot be set up (never treated as a pass); a failed validation or final-tree check after the archive that no proved formatting correction clears; a link rewrite or link verification that fails after the archive; a conflict or failed proof involving the default that is not mechanical; a spec path the change touched that changed on the default since the practice archive, which the practice archive cannot prove after the archive; a pre-integration check on the integrated tree that fails or has an invalid declaration; a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here.

**Rows.** `step:archive-change`: R65, R66d, R66k, R66o, R67b, R67c, R68b, R68c, R68e, R74a, R74h, R92, R95, R96, R105c, R113, R114, R115, R116, R118, R130b, R131a, R169, R176, R190, R200, R203a, R213, R217b. `step:archive-change/mutates`: R120a, R163b. `step:archive-change/blocked`: R68f, R74f, R206b.

**Cut.** The command lines and flags (the helpers' own: G31, G32); "Commit the actual archive result and that evidence on `change/<name>` as `complete: recovery checkpoint after archive divergence`" and "Verify that this recovery checkpoint descends from unchanged **A**" (R68b: no commit is made inside a step; a divergence restored in the run is recorded in the completion entry, and one that is not restored leaves by the blocked route, whose commit is the checkpoint, G8); "Choose an empty or absent directory outside the repository and save the JSON outside it" (R114: the helper's mechanics); "preparing separate roadmap reconciliation" and "roadmap checks" (R169, R131a: `superseded:M4`, `superseded:M14`); "evidence, validation-support, checkpoint, integration, and cleanup paths or effects" from the write set (R120a, R163b: the entry is G5's, the commit, integration and cleanup the route command's); "invoke or follow the installed upstream OpenSpec Archive workflow" (R176: `superseded:M12`; the transaction is `left-to:openspec` through `openspec-archive`); "Change Execute and Change Review enter the archived change through their own archived-correction modes" (R118: stated in their own drafts, Part E); "Completion's own invocation error that recovery resolves" (R203a: `recovery.bounded`, G18).

**departure:** the card has no act step for the archive and gives the `archived` route "writes `change`: archived". An act step is what changes the working tree (schema §3) and the route's command commits (schema §1), so the archive, its proof and the last pre-integration check are this step, and the route keeps its write line for what its commit carries (D1). There is no `resume-archived` step: an archived change re-enters the whole procedure and the archived state is a scope condition here, in G3 and in admission (D2; schema §6b; as execute departure D4 and review departure D5). The mechanical default update is a merge the helper makes before the route's commit (for-owner Q5).

#### G5 · `action:change.complete/step:record-completion` (act) and `record:change-ledger.completion`

**Surviving statement.** Record completion: the completion entry, with success measures that need real use marked pending. Nothing is written to the sequence entry: for a sequence item, this completion entry is what makes the item delivered. The entry records what is true when the route's commit is made: the binding and the checkpoints relied on (the delivery commit accepted, the default's tip read for the practice archive and for the last check); the practice archive's result with its raw diagnostics, byte proofs and dispositions, a policy pass never written as a clean raw check; each correction proved mechanical, with its class, exact differences and verification; the archive location and what the synchronization did to each capability (requirements added, modified, removed or renamed; a capability retired, with its recovery guidance); the link results; each validation result and its limitation; each pre-integration check record with its checked tree id, the tree checked before the archive and the integrated tree each with every run's result, or `pre-integration check: none declared` once, or `pre-integration check: waived` with the tree id and the owner's words; both results of an invocation error the agent corrected; and each success measure, confirmed with what confirmed it, or pending with what real use will show and when it is read, to be confirmed or reopened later. The integrated tree's record is the last check's, made before this entry was written: it covers everything that is integrated except the change's ledger, and this step changes nothing else. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. Nothing is recorded after the commit: the integration, publication and cleanup results are the command's report and the verified refs.
Mutates: the change ledger's completion entry.

**Rows.** `step:record-completion`: R72, R326 (decision row). `record:change-ledger.completion`: R60f, R61a, R66l, R74k, R90d, R164a, R210b, R211b.

**Cut.** "separate strategy reconciliation" (R164a: `superseded:M14`); "checkpoint, integration, and cleanup result" appended "after each successful or failed completion operation" (R164a against R90d's "report later command results without creating a post-merge evidence successor": the entry is committed by the route before integration, so those results cannot be in it, D3; a failed operation is the blocker entry's, G8); "active or archived path" (the ledger moves with the change).

**departure:** `framework.md`'s `change-ledger` Write rule has the completion entry record "the consequential publication, integration and cleanup results"; the entry is written before the route's commit and nothing is committed after integration (R90d; `integrate` Effects, "no extra evidence commit"), so the draft records the intended integration and leaves the results to the command's report (D3; held item H-I2, G39; for-owner Q1).

#### G6 · `action:change.complete/route:archived`

**Surviving statement.** archived → archived, Kind end, decided by `owner-acceptance` → yes with `ready-to-archive`, `archive-change` and `record-completion` done; Command `integrate`. Writes `change`: archived; writes `idea-ledger`: disposition entry (realized), when the owner confirms the sequence's objective is realized. The route is taken only when every prerequisite and operation is satisfied or exactly waived and the resulting state is coherent, and only for a tree whose pre-integration runs all passed or are covered by a recorded waiver. Its one commit carries the archived change, the synchronized specs, the link rewrites and the action's Records; its command then integrates that commit into the default under the installed policy, publishing or local-only, and cleans up, before any other work, and the action ends there.

**Rows.** `route:archived`: R11c, R70a, R74n, R124, R139a, R201c, R327 (decision row).

**Cut.** "roadmap safeguards" (R201c: `superseded:M4`; the historical-roadmap guard that survives is `integrate`'s, G27); "retained-recovery result" (R139a: `integrate` and `branch-cleanup` Effects).

#### G7 · `action:change.complete/route:not-accepted`

**Surviving statement.** not accepted → review.dispose, Kind re-route, decided by `owner-acceptance` → no. Writes `change-ledger`: review entry: an open line with what the owner did not accept and why (owner feedback on the delivery, routed as far back as it reaches).

**Rows.** R324 (decision row). The card's route, kept word for word.

**Cut.** Nothing.

#### G8 · `action:change.complete/route:blocked` (the default route, explicit in the draft)

**Surviving statement.** blocked → review.dispose, Kind blocked, decided by `ready-to-archive` and `archive-change`. Writes `change-ledger`: blocker entry: what stopped at which step, the paths and exact differences with the full failing result, the agent's judgment of whether accepted requirements, behaviour, design, policies or workflow rules are affected and why, what would unblock it, the options and one recommendation; for a conflict or failed proof involving the default, exactly three options naming the affected paths (keep the default's version; keep the change's version; return the work to execution), the first two open only when accepted meaning is unaffected and only on the owner's exact grant; a failing or invalid pre-integration check held by the change is a delivery defect, and an invalid declaration held only by the default is a project-configuration fault for the owner; any owner question named as what would unblock it. Before the archive the change stays active and nothing is archived, linked, synchronized or integrated. After the archive the route's one commit carries the archived state exactly as it is with the blocker entry, which names the stop's kind (archive divergence, a failed validation or formatting check after the archive, an archive warning, an integration stop, or a pre-integration check); nothing is moved back, archived again or claimed complete, and the entry reports every completed and incomplete effect.

**Rows.** `route:blocked`: R66h, R74i, R74l, R101, R102, R103, R104, R105a, R126, R177, R203c, R203d, R212b, R215c, R215d, R217a.

**Cut.** "commit `complete: recovery checkpoint after <stop> for <name>`" and "a recovery checkpoint descending from **C**" (the blocked route's one commit, schema §1 and §7; its message is the command's); "Name Resume after the real archive as the route" and "the archived-correction route" (R74i, R74l, R217a: review.dispose routes the blocker, and the re-entry is the whole procedure, D2); "is a project-configuration stop for the owner" as a stop taken here (R66h, R215d: no step here but the acceptance stop may ask, so the need is a blocker that review.dispose returns to that stop, D5; schema §4); "report repository, worktree, branch, checkpoint" (the record header and `owner.clear-communication`, G14).

**departure:** the draft states the blocked route explicitly, repeating the preamble's default so its Information can carry the blocker's content (tooling, as execute departure D8); A4b drops the repetition at adoption (D6). The kit's judged stop asks the owner from Completion; here the choices are the blocker entry's options, review.dispose disposes them, and an owner grant is asked at the acceptance stop on re-entry (D5; held item H-D2, G11).

## Part B. Held for other workflows and the routing layer

No surviving statement. The named workflow's distillation distils these rows; pass 4b of this workflow drafts nothing from them. Each names an existing step or route of `framework.md` or `drafts/review.md`, so the strict checker resolves them; they are listed as held items in `drafts/complete.mapping.md`. Part B rows: 23.

#### G9 · `change.write` (adopted)

**Rows.** `step:write-plan`: R243a (each affected agent behaviour listed in the plan as a change claim or a preserve claim; the same source statement as execute row 268a and change row 191a, which `framework.md`'s `evidence.least-elaborate-method` already states). Nothing is added.

#### G10 · `review.delivery` (A1a, drafted)

**Rows.** `step:outcome-evidenced`: R9a, R160a (every proof a task names has one actual terminal result in an evidence entry, checked item by item by the delivery review; this action reads that line and does not repeat the check). `drafts/review.md` carries it.

#### G11 · `review.dispose` (A1a, drafted; adds: held items H-D1, H-D2)

**Rows.** `step:correction-reach`: R8c, R30b, R32a, R37c, R38, R39, R139b, R145b, R148c, R155b, R157c, R158b, R161b, R171b (a blocker the delivery review recorded is never completed past automatically: the owner is advised, a resolution is recommended, and only the owner's explicit, exact decision proceeds past it, recorded as waived, with the finding and any unresolved outcome unchanged). `drafts/review.md` carries the route: review.delivery leaves by delivery passed only with no open line, an open line goes to review.dispose, and its round-limit stop is where the owner decides the open lines themselves.

**Surviving statement (H-D1, held for `review.dispose` › `correction-reach`).** A line the owner decides to complete past at this stop is recorded on the disposition entry as waived, with the owner's exact words, the risk stated before the answer and the known limitation, never as passed; the review entry's finding and any unresolved outcome stay unchanged, the waiver clears no other guard, and change.complete conveys the finding and the waiver unchanged at its acceptance stop.

**Surviving statement (H-D2, held for `review.dispose` › `correction-reach` and its Notes).** A blocker of change.complete whose only need is the owner's decision (an exact waiver of a failed pre-integration check, a resolution of a default-branch conflict that leaves accepted meaning unchanged, a project-configuration fault) reaches no earlier layer: it returns by `resume` to change.complete, whose acceptance stop asks it. Resume's target then is change.complete, as the action that raised the blocker.

**departure:** the kit has Completion ask the owner whether to complete despite a recorded review blocker (R38); the design takes that decision where open lines are decided, at review.dispose's round-limit stop (D4; for-owner Q2).

#### G12 · Routing layer (M8, A6)

**Rows.** `routing-layer:target`: R4a (the confirmed change identity). `routing-layer:frame`: R4d, R13b (no rewrite of the frame for a phase; the frame consulted when stale). `routing-layer:owner-messages`: R5 (the owner's messages, including answers to this action's own ask). `routing-layer:entry-action`: R140 (the next governed action is recommended only when separately authorized work remains). `routing-layer:related-targets`: R74b (substance another idea's packet supplied is checked against the default before integration; using another idea's substance is a merge, M8). Held for A6.

## Part C. Rules

Every rule here is already in `framework.md` or `drafts/execute.md`; no group adds to one.

#### G13 · `rule:owner.authority` (adds nothing)

**Already stated** by `framework.md`'s rule, "Exact overrides", "Evidence and settings grant no permission" and "Stops and limits apply at once": an exact override may mark one named prerequisite waived after its risk is stated, is disclosed once and not asked again, never makes a failed operation or a false claim successful, reaches only what it names and clears no other guard; platform and safety controls are never bypassed; authority comes only from the owner's words, recorded approvals and repository policy, and project context, guidance or launch text grants and restricts nothing; a waived check or claim is recorded waived, never passed (R6b, R10, R28, R33, R40, R66j, R74m, R156, R159, R163c, R178, R207, R212c, R244b). What the waiver of a failed pre-integration check must name (the change, the failing result, the checked tree id, the risk) is the ask's content, G2.

#### G14 · `rule:owner.clear-communication` (adds: one sentence in `change.complete`'s Notes)

**Already stated** by `framework.md`'s rule, "Lead with the practical result": a request that follows a failure leads with the practical failure, the proposed resolution, what is preserved, the validation and cleanup that follow and any material risk or irreversible effect; commit ids, parent order, refs and checkpoint labels are supporting detail unless the owner must act on one (R191a, R191b).

**Surviving statement (`action:change.complete/notes`; remediation R1, audit AF-4, 2026-11-10).** After `integrate` returns, the report to the owner leads with the practical result and states every completed and incomplete effect, the archive and spec paths, the validation result, the completion commit and the merge, the remote state and what remains. The rule has no completion-report content ("end with a clear summary of what happened" only), so the list is text on the one action that reports it.

**Rows.** `action:change.complete/notes`: R90c, R128, R136.

**Cut.** "roadmap effect, objective status", "separate strategy-reconciliation output" (`superseded:M4`, `superseded:M14`); "**A**, **C**, **T**, **M**" as labels (R90c: the completion commit and the merge; the rule's "supporting detail"); "link state", "synchronized capabilities, migration proof" and "bounded recovery authority needed" (R128, R136: among the completed and incomplete effects and what remains; a failure's recovery is the blocker entry's, G8); "remaining dirt" (R136: what remains).

#### G15 · `rule:owner.requests` (adds nothing)

**Already stated**: the owner's approval, rejection or clarification returns to the step that asked (R6a; schema §4).

#### G16 · `rule:planning.outcome-fidelity` (adds nothing)

**Already stated**: the outcome is preserved as the review judged it; completion changes no judgment (R37b).

#### G17 · `rule:planning.protected-meaning` (adds nothing)

**Already stated** by "What an approved plan protects": a resolution is serious when it affects accepted requirements, behaviour, design, policies or workflow rules (R100); the blocker entry carries the agent's judgment of it, G8.

#### G18 · `rule:recovery.bounded` (adds nothing)

**Already stated**: a failure caused by the action's own invocation (a wrong ref, argument or path) is corrected when the cause is known and the correction stays within scope and authority, both results recorded, and is a blocked cause only when recovery fails or the result is substantive (R97, R208); a test defect gets at most two retries, each with a new specific fix (R252b; as execute row 287).

#### G19 · `rule:review.correction-routing` (adds nothing)

**Already stated**: when validator behaviour and archive applicability disagree, fail closed, record the version and the mismatch, and route the plan defect (R321b; frame row 564b).

#### G20 · `rule:review.rigor` (adds nothing)

**Already stated**: focused judgment is kept for notes, warnings, migration or retirement meaning, authority, recovery and unresolved applicability, which Show does not establish (R320; frame row 563).

#### G21 · `rule:roadmap.relationship` (adds nothing)

**Already stated** by "Dependencies and planning ahead" and "Statuses neither qualify nor block": the change executes only when its item's real dependencies are met, read from the derived statuses (R30d, R145d).

**Cut.** "dependencies are closed" as a completion guard: the dependency check is made before execution (change.propose, review.planning) and statuses neither qualify nor block completion.

#### G22 · `rule:evidence.least-elaborate-method` (adds nothing)

**Already stated** by "Agent behaviour claims": each behaviour claim gets a live check unless a mechanical check faithfully proves it or the owner waives it (R244a; as execute row 268b).

#### G23 · `rule:evidence.live-behaviour-check` (adds nothing; drafted in `drafts/execute.md`, redeclared in `catalogue-additions.md`)

**Already stated** by the execute draft's rule: when a live check is needed and how it is designed, prompted, judged, budgeted and recorded (R241, R245, R246, R247, R248, R249, R250, R252a, R253, R254; the same source statements as execute rows 271 to 293). change.complete runs no live check; review.delivery reads the entries.

## Part D. Facts, commands, information, preamble

#### G24 · `command:admission` (adds: held item H-K1)

**Already stated** by `framework.md`'s item: routing admits nothing and no stored mode supplies admission; the action is entered for one change, with its identity, root, paths and action context consistent (R4b, R6c, R8a, R29a, R148a; "target existence, archive conflicts, entry compatibility, worktree and ancestry" are the facts it reads). The item does not state that the delivery review entry covers the current delivery or that every tracked task is done: those rows (R30a, R31a, R36a, R145a, R157a, R171a) are `ready-to-archive`'s first guard, G3 (remediation R1, audit AF-1).

**Surviving statement (H-K1, the archived own-branch case).** A change whose only local folder is its archive is admitted to change.complete only when all of these hold: the archived ledger holds the acceptance entry for the delivery the owner accepted; the tip is a committed blocked-route commit of this action; or, after a blocker whose only need is the owner's decision (H-D2), review.dispose's disposition commit with reach none whose `of` names that blocker entry and whose parent is that blocked-route commit; or, after a pre-integration-check stop, review.delivery's passing commit for the correction that descends from it; in each case with a clean worktree; the delivery commit is unchanged except by that correction; exactly one archive location exists and no active folder; the tip is not an ancestor of the freshly read default (an already integrated change is refused, changing nothing); and the archived ledger's blocker entry names the stop's kind. After a pre-integration-check stop it also requires the correction change.execute recorded and review.delivery's passing entry for it. Admission permits entry, not effects. change.execute and review.delivery are admitted to the same change only under a recorded pre-integration-check stop. A missing, ambiguous or false condition refuses with the exact state and the decision or evidence needed.

**Rows (held).** H-K1: R14, R29b, R107, R108, R109, R110, R111, R205, R323.

**Remediation R1 (audit AF-3, 2026-11-10).** H-K1's tip and acceptance conditions were corrected: as first written they refused the change after the correction of a failed pre-integration check, when the tip is review.delivery's passing commit and the delivery has changed by that correction.

**Cut.** "Resolve **A**, **C**, **T**, **M**, integration and cleanup authority through Operations, then emit the canonical declaration" (R112's second half: `integrate` and the record header, G41).

#### G25 · `command:branch-cleanup` (adds: held item H-K4)

**Already stated** by `framework.md`'s item: run by `integrate` after verified publication or in the local-only case; acts only after verified integration; Paseo workspaces, their worktrees and held branches reported and preserved, never archived to satisfy cleanup; the plain-Git worktree and merged local branch removed without force; an idle clean primary checkout fast-forwarded; failure or uncertainty retained and reported; historical cleanup separate (R27b, R67a, R90b, R120b, R153, R181, R194, R202, R225, R226, R228, R230, R231, R233, R234, R235, R286, R287, R297, R298).

**Surviving statement (H-K4).** The eligible branch families are the kit's own and any family the caller declares through a repeatable prefix option; a declared prefix changes no other check.

**Rows (held).** H-K4: R224.

#### G26 · `command:github-repository-policy` (adds nothing)

**Already stated** by `framework.md`'s item: the read-only report, its four results, a 404 or empty ruleset never proving protection absent, a required pull request or unresolved result never direct-eligible, settings constraining the route and granting nothing (R182, R183, R263, R265).

#### G27 · `command:integrate` (adds: held item H-K3)

**Already stated** by `framework.md`'s item: run by the `archived` route's command after the acceptance stop; the verified no-fast-forward merge with the target then the completion commit as parents; every relied-upon checkpoint preserved and needed recovery checkpoints contained; one publishing destination from Git configuration; a direct-eligible policy re-read immediately before integration, any other result stopping with no pull-request fallback, bypass or settings change; the three roles of a remote-aware view; fetch and compare before merging, parents and tree scope verified, one push without force, read back; the paths from `integrate-paths`; `branch-cleanup` once after verified publication; `stopped` or `partial` not success, a possibly completed push never retried, a conflicted or unverified worktree retained and reported, nothing rolled back; no extra evidence commit; publication cadences the install-time policy (R30g, R52a, R73b, R74c, R74e, R74g, R75, R76, R83, R84, R85, R86, R87, R88, R89, R90a, R151a, R162, R164b, R179, R184, R185, R186, R187, R188, R189, R201a, R219, R221, R222, R223, R227, R229, R232, R236, R259, R261, R262, R267, R269, R274, R275, R276, R291, R292, R294, R296).

**Surviving statement (H-K3).** Under a policy that permits no remote effect, or with no compatible remote, the command integrates locally: it creates and verifies the same merge on the local default, publishes nothing, claims no remote verification and runs `branch-cleanup` in its local-only mode with the default branch and the merge it was given. It integrates only a completion commit whose completion entry records a passing pre-integration check on the tree it is about to produce, the change's ledger excluded, or the owner's recorded waiver for that tree, and stops when the default has moved past the tree that was checked, or when the tree it is about to produce differs from the checked tree outside that ledger, so that the action runs again. Every integration path is an exact repository-relative string, compared as a string and never passed to Git as a pathspec. A caller-declared branch-family prefix is passed only to the cleanup after publication and changes no integration check.

**Rows (held).** H-K3: R77, R180, R201b, R238, R239, R272.

**Cut.** The command lines (R83); "A moved default returns to step 11 once" (R87: the stop sends the action round again, whole, schema §6b); "the historical-roadmap prospective-tree guard" as a step of this action (R52a, R189: the command's own check, stated by the frame's rows the item cites).

#### G28 · `command:integrate-paths` (adds nothing)

**Already stated** by `framework.md`'s item: the read-only report of the literal paths integration checks; the caller passes every reported path unchanged and computes none itself; any status but ok stops before integration (R79, R80, R81, R82, R237).

#### G29 · `command:integration-check` (new item, drafted in pass 4a; redeclared in `catalogue-additions.md`)

**Surviving statement.** A helper. Runs the project's declared pre-integration check, if one is declared, in a clean checkout of a given tree and returns one result record: the status (`pass`, `fail`, `invalid-declaration` or `none-declared`), the checked tree id, the declaration's commit and digest, the command, exit code, duration and a sanitized output tail. `pass` only on exit 0 within the timeout. Run by change.execute's tasks done route command on the staged delivery; called at change.complete through the practice archive's gate on the merged tree before the archive (`ready-to-archive`), and from `archive-change` on the integrated tree after it, as it stands before the completion entry is written, built with a throwaway merge that gets no ref, so that the last check covers everything integrated except the change's ledger; at change.complete it runs the default's declaration and, when the change holds a different or new one, the change's, and every run must pass. A result stands for its own tree only, the change's ledger excluded. review.delivery reads the record and never reruns the check. A project-specific command runs only through the declaration.

**Rows.** R60d, R74j, R210a, R211a, R214, R216.

**departure:** the redeclaration S1 copied says the check is run by "change.complete's `archived` route"; the kit runs it "before choosing the route" (R74j), so the draft calls it from the steps (D1).

**Owner answer (2026-11-10, Q8; audit AF-2).** The kit reruns the check on the exact integrated tree after the completion commit (R74j, R216; change rows 438 and 444). The draft's check runs before the completion entry is written, and the one-commit route allows no commit to record a later result. The owner accepted the recommendation: the last check covers everything that will be integrated except the change's ledger, as `review.delivery` already reads the check. It is stated here, in G4, G5, G39 (H-I2) and G27 (H-K3), and is D1's knock-on.

#### G30 · `command:model-roles` (adds nothing here)

**Already held** by the execute mapping's item for `model-roles` (the `live-check` role): R255a is the same source statement as execute row 295.

#### G31 · `command:openspec-archive` (new item, drafted in pass 4a; declared in `catalogue-additions.md`)

**Surviving statement.** A helper, called from `change.complete` › `archive-change`. Runs the pinned OpenSpec archive transaction for one named change through the kit's exact-version runtime entry, non-interactive and with a structured result: it merges the change's deltas into the accepted specs, validates the rebuilt specs, moves the change's folder to its dated archive location and rolls back on failure. A change whose specs artifact is validly skipped archives without delta files. The transaction's own behaviour is OpenSpec's; the kit pins the version and the entry. Effects: the accepted specs and the change's location in the working tree; nothing is committed.

**Rows.** R146.

#### G32 · `command:openspec-archive-rehearsal` (adds: held item H-K2)

**Already stated** by `framework.md`'s item: the pinned archive rehearsed in a temporary copy, strict validation, the prospective tree and merge checked against the target, fail closed when validator and archive guards disagree, a rehearsal that cannot be set up failing; at completion the bounded whitespace policy (preserved captured evidence proven byte-identical non-blocking, the synchronized-spec end-of-file correction rehearsed first, the final prepared commit checked against the target with the accepted checkpoint as baseline, whitespace never ignored globally, labelled findings never review findings and never the owner's); the active change and accepted specs never mutated (R60a, R60c, R60e, R64a, R66n, R93, R131c, R197, R198, R199, R305, R306, R307, R308, R309, R310, R311, R313, R321a).

**Surviving statement (H-K2).** At change.complete the helper is called from `ready-to-archive` before the archive and from `archive-change` after it, not run by the route's command. Before the archive it can also run the pre-integration gate, running `integration-check` on the merged tree on top of the real default commit with no commit created; it compares each accepted spec the change touches in the prospective merge with the result of archiving the same delta onto the default's own specs, a difference or a comparison it cannot compute being a failure; and it records digests of the synchronized specs. After the archive it compares the real specs with a saved passing result, reporting a divergence with the paths and the expected and actual digests, and can regenerate the specs from a named pre-archive source into a directory outside the repository for restoration.

**Rows (held).** H-K2: R66e, R66m, R68a, R204, R206a.

**Cut.** The command lines and flags; "Record the full helper result in the change evidence" (R307: the completion entry, G5).

#### G33 · `command:openspec-preflight` (adds nothing)

**Already stated**: run by the action command before the write; the exact runtime, its health and the schema-reported paths and contexts are the command's (R15a, R150).

#### G34 · `command:openspec-show` (adds nothing)

**Already stated**: the delta inventory with the exact CLI version (R317; frame row 560).

#### G35 · `command:plan-readiness` (adds nothing)

**Already stated**: "`review.delivery` and `change.complete`'s archive route re-run the archive rehearsal rather than the whole readiness check; an upstream pass waives neither" (R316, R322; frame rows 559, 565). The item's "archive route" becomes `ready-to-archive` with H-K2.

#### G36 · `command:session-launch` (adds nothing)

**Already stated**: a separately authorized handoff goes through the launch helper, which verifies placement (R138, R193). Holds by absence: no command's Effects closes a session (R209b); the item has no such sentence (remediation R1, audit AF-6).

#### G37 · `command:worktree` (adds nothing)

**Already stated**: the placement check before any change-relative mutation and the transfer before placement for a Paseo-bound session (R27a, R192).

#### G38 · `information:change` (adds nothing)

**Already stated** by `framework.md`'s item (frame rows 558, 561, 562): what archive applicability means for a delta spec, the comparison of each modified requirement's whole accepted scenario set, and explicit replacement operations instead of omission (R315, R318, R319).

#### G39 · `information:change-ledger` (adds: held items H-I1, H-I2, H-I3; drafted whole in pass 4a from `drafts/review.md`'s text)

**Already stated** by the item's Evidence entries rule: one terminal result per proof (passed; delegated, naming the accepted source and its result; not applicable, with why; waived, with the exact owner waiver and the known limitation, never passed); the per-run record of a live check and the model alias used are the execute mapping's held additions (R132, R160c, R170a, R251, R255b).

**Surviving statement (H-I1, the acceptance entry).** Acceptance entry. Written by change.complete's acceptance stop, one entry per ask: its `of` names the delivery review entry and the evidence entries that review's `outcome-evidenced` line names; it records each done item of the intent by its number with one result (accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed), the delivery commit, the owner's answer on completion in their words (`approved` yes or no) and any exact waiver or resolution the owner granted at the stop; for the last item of a sequence not dropped, `realized` and a section record the owner's answer to the realized question (yes, or no with what remains), and `realized` is not asked otherwise. A later ask keeps the results an earlier entry records and repeats only what a correction invalidated. No separate acceptance artifact exists. Properties: of, approved, realized.

**Surviving statement (H-I2, the completion entry).** Completion entry. Written by change.complete's `record-completion` and committed by the archived route before integration, so it records what is true at that commit: the initial binding and the relied-upon checkpoints; the practice archive's result and each correction proved mechanical; the archive and synchronization outcome, the link results and the validation results; each pre-integration check record with its checked tree id, or none declared, or waived with the owner's words, the last check covering everything integrated except this ledger, which is written after it; the integration the route's command is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, `pending` naming the pending measures or none. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. The integration, publication and cleanup results are not in the entry: nothing is committed after integration, and the command's report and the verified refs establish them. For a sequence item this entry's existence is what makes the item delivered. Properties: pending.

**Surviving statement (H-I3, the blocker entry at change.complete).** After the archive, a blocker entry of change.complete names the stop's kind (archive divergence, a failed validation or formatting check after the archive, an archive warning, an integration stop, or a pre-integration check) and the facts needed to recover (repository, worktree, branch, tip, cleanliness, publication, the failed operation and the recovery owner), which the adopted completion entry rule held.

**Rows (held).** H-I1: the acceptance rows are G2's. H-I2: R300, and G5's rows. H-I3: G8's rows.

**Remediation R1 (audit AF-5, 2026-11-10).** H-I2 and G5 gained the re-entry sentence ("On re-entry after a blocked stop …"), so the completion template's Recovery section has a Write rule and step text behind it; the support is G3's R117 (a resumed run's evidence appends and what it skips) and G8's R126 (the recovery evidence a partial failure records); no row moved.

#### G40 · `preamble:blocked-route` (adds nothing; the stale-review cause is `ready-to-archive`'s, G3)

**Already stated** by `framework.md`'s topic and schema §6: a target or authority contradiction, an unsafe, unauthorized, overlapping or untruthful operation, a missing prerequisite entry, a plan defect, a missing fact, a failed check or a partial failure is a blocked cause; the action writes its blocker entry and goes to review.dispose, which routes each cause to the earliest action it reaches (missing work to change.execute, a plan defect to change.write, the sequence to idea.propose-sequence, an owner need to the stop that can ask it); nothing is mutated while a cause is unresolved, the partial state is preserved exactly, nothing is moved back and no success is fabricated (R4c, R32b, R34b, R51b, R66f, R66g, R66i, R98, R99, R105b, R105d, R112, R123, R125, R127, R147b, R163d, R203b, R212a, R215a). The causes particular to this action are named on its steps (G3, G4) and the entry's content on its route (G8). The topic covers a missing entry, not a stale one: a missing or stale delivery review (R36b, R157b) is a Blocked if cause of `ready-to-archive`, G3 (remediation R1, audit AF-1).

#### G41 · `preamble:record-header` (adds nothing)

**Already stated** by `framework.md`'s topic: the state declaration's fields are the record header's (the writing action, the target, the authority, the base commit, the branch) on every entry the action writes (R41, R42, R43, R44, R45, R46, R47, R48, R49; M4).

**Cut.** "Approved scope: exact sync, archive, link, evidence, checkpoint, integration and cleanup paths/effects" (the step's Mutates, G4); "only the qualified origin-item Done Status entry" (`superseded:M4`).

#### G42 · `fact:plan.progress` (adds: held item H-F1; added by remediation R1, audit AF-1)

**Already stated** by `framework.md`'s item: the task ledger's totals and state as the CLI reports them, observed by the action command through `openspec-apply-instructions` and pasted with the action; task state is not proof, review or acceptance.

**Surviving statement (H-F1).** The fact's observers and readers gain change.complete: its action command observes and pastes the fact, and `ready-to-archive` reads it.

**Rows (held).** H-F1: no row of its own; the reading is G3's (R30a, R31a, R145a, R171a).

## Part E. Rows the other ledgers hold for `change.complete`, and the pending questions

Each of the 53 held rows is cited (its reading is already in a group above and the draft carries it) or absorbed (a sentence of the surviving statement comes from it). The rows are the other ledger's and carry that ledger's numbers. Pass 4b changes only their destination and Note cells, and only where a label changed or an `A1c:` Note is due.

- **planning G38** (planning row 1017, `step:owner-acceptance`): **absorbed** into G2: the accepted delivery is evidence for the realized question, never the answer; abandonment never claims realization.
- **planning G39** (planning row 565b, `step:owner-acceptance`): **absorbed** into G2 and G11: this step conveys the review's recorded finding without reassessing it, and a waiver leaves the finding and any unresolved outcome unchanged and clears no other guard.
- **frame G5, `step:owner-acceptance`** (frame rows 498, 1774c, 1807, 1996): **absorbed** into G2: the one conditional sequence previewed and approved before any effect, local-only staying local (498); acceptance presented only after the independent review, with evidence, expected result and safe alternatives, one combined answer or item by item, never inferred (1774c, 1807); one honest result per obligation, a waiver with the exact owner words and limitation (1996).
- **frame G5, `route:archived`** (frame rows 1481, 1611, 1672, 1711, 1712): **cited** by G4 and G6: the deltas reach the accepted specs through the archive transaction (`openspec-archive`), run in this session, never in the background, with the specs verified before anything further moves; the route's commit carries the archived change.
- **frame G5, `record:change-ledger.completion`** (frame rows 1557, 1558, 1559, 1561, 1694, 1695, 1697, 1698): **absorbed** into G5: the entry names the change, the archive location, whether and how the specs were synchronized, the capabilities updated with the requirements added, modified, removed or renamed, and any capability retired with its recovery guidance.
- **change KM-11, `route:archived`** (change rows 436, 438, 439b, 444): **absorbed** into G3, G4 and G6: the archive is gated on the check, run through the practice archive while the change is still active (436, G3); after the archive the check is rerun on the tree integration will produce, the change's ledger excluded (owner 2026-11-10, Q8), the earlier result never reused, and both trees recorded with every run's result (438, 444, G4 and G5); every run must pass, and only such a tree or one under a recorded waiver is integrated (439b, G6).
- **change KM-11, `route:blocked`** (change rows 440, 441a, 441c, 442, 446): **absorbed** into G8, G3 and G4: a failing or invalid result makes no archive, link, spec or integration effect and is recorded in full (440, 441c); before the archive the change stays active (441a); a change-side failure is a delivery defect that review.dispose returns to change.execute, and an invalid declaration held only by the default is the owner's, asked at the acceptance stop (442, D5); for a change already archived on its own branch nothing further is archived, linked or integrated and nothing implemented, the blocked route's commit holds the state, and the correction is change.execute's (446, D2).
- **review G32, `step:owner-acceptance`** (review rows 169c, 170, 171, 172a, 179b, 297, 319, 321, 322, 323, 324, 354, 355a, 452c, 485, 743b): **absorbed** into G2: the review entry read without reassessment (169c); one honest result per item in one acceptance entry, a waiver never a pass (170, 324); the remaining items presented only after the review passes, each with claim, evidence, observation or decision asked, expected result and safe alternatives (171, 321, 354, 452c, 485, 743b); one question that also approves completion (172a, 323); explicit acceptance before anything else (179b); the combined answer or the guided item-by-item form, earlier results kept and only invalidated observations repeated (322, 355a). **Cited**: the observations are the ones the intent marks, a claim added or removed being a plan correction (297, 319: the done items are the intent's, `superseded:M4`).
- **execute G16, `route:archived`** (execute rows 247, 249, 250b, 255): **cited** by G3, G4 and G6 through the change ledger's rows 436, 438, 439b and 444, of which they are carried copies.
- **execute G16, `route:blocked`** (execute rows 251, 252a, 252c, 253, 257): **cited** by G8, G3 and G4 through the change ledger's rows 440, 441a, 441c, 442 and 446, of which they are carried copies.

**The pending questions.**

- **Archived-change recovery: it remains** (for-owner A1). The check on the integrated tree can only run once the archive is in the tree, so a failure after the archive must be recoverable. The execute mapping's Q6 and departure D4 with execute for-owner A2, and the review mapping's departure D5 with review for-owner A3, therefore keep their sentences: the review ledger's rows 96 to 104, 396 and 774 (the bounded review of an archived own-branch correction) stay as `drafts/review.md` carries them. This workflow's side is G3, G4, G8 and H-K1.
- **Archived own-branch admission: one held addition to `admission`** (H-K1, G24). The execute ledger's rows 17, 20a, 21, 22, 23, 24, 188a and 435 (`command:admission`) and this ledger's R14, R29b, R107 to R111, R205 and R323 state the same case from the three actions' sides; H-K1 states it once for the three.
- **Item 7's acceptance pair: settled** (H-I1, G39; G2). `change.complete` › `owner-acceptance` reads the delivery review's `outcome-evidenced` line and its `of`; the acceptance entry's own `of` names that review entry and those evidence entries.

## Awaiting the owner

Nothing stops the work. `for-owner.md` raises no conflict; its assumption A1 and questions are drafted as recommended, so a yes changes nothing.

## Departures recorded in this pass

- **D1.** The card's two steps become four: the observe step `ready-to-archive` (the guards and the practice archive) and the act step `archive-change` (the archive, its proof and the pre-integration check on the integrated tree) sit between `owner-acceptance` and `record-completion`. The `archived` route keeps its label and its write line; its command commits and integrates. The practice archive and the check are called from steps, not run by the route's command (H-K2, G29). Knock-on, decided by the owner on 2026-11-10 (Q8): the last check runs before the completion entry is written, so it covers everything integrated except the change's ledger (G29, G4, G5, H-I2, H-K3). G3, G4.
- **D2.** No `resume-archived` step. The archived-change recovery remains, as a scope condition on `ready-to-archive` and `archive-change` and one held addition to `admission` (schema §6b). G3, G4, G24.
- **D3.** The completion entry records nothing after the route's commit: the integration, publication and cleanup results are the command's report and the verified refs (H-I2). G5.
- **D4.** The owner's decision to complete past a recorded review blocker is taken at review.dispose's round-limit stop, not in this action (H-D1). G11.
- **D5.** An owner need raised by a blocker of this action (a waiver of a failed check, a non-serious resolution, a project-configuration fault) is asked at the acceptance stop on re-entry, routed by review.dispose's `resume` (schema §4; H-D2). G2, G8, G11.
- **D6 (tooling).** The draft states the blocked route explicitly so its Information can carry the blocker's content; A4b drops the repetition. G8.

## Counts

Rows grouped: 356 with an action, rule, fact, information, command, profile or preamble destination (352 after pass 2b, plus the four decision rows R324 to R327), of which 17 are held for other workflows' actions in Part B, plus 6 `routing-layer:` rows in G12. Groups: G1 to G42 (G42 added by remediation R1). Held items for A4b: H-F1 (`plan.progress`, added by remediation R1); H-K1 (`admission`), H-K2 (`openspec-archive-rehearsal`), H-K3 (`integrate`), H-K4 (`branch-cleanup`); H-I1, H-I2, H-I3 (`change-ledger`); H-D1, H-D2 (`review.dispose`, in `drafts/review.md`); added in pass 4b by the consistency cross-check: H-E1, H-E2 (`drafts/execute.md`) and H-T7 (the drafted blocker template); the drafted templates and examples (H-T1 to H-T6) are listed in `drafts/complete.mapping.md`. Part E cites or absorbs 53 held rows: planning 2, frame 17, change 9, review 16, execute 9; and names the 19 rows of the pending questions (review 11, execute 8).
