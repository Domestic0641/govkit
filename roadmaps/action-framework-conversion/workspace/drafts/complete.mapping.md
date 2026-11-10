# Mapping: complete drafts → groups → rows

Pass 4a (catalogue items, templates and examples) and pass 4b (the action, held items, departures, the pending questions), distiller, Claude Fable 5.2 medium, S2 of change `draft-complete-workflow`, 2026-11-10. For the one action in `drafts/complete.md`: every step, field, record and route, the distillation groups it carries (`conversion/complete/distillation.md`) and the ledger rows behind them (`conversion/complete/ledger.md`). Then the drafted catalogue items, each drafted template and example under `drafts/templates/`, the held items for A4b with their exact text, the renames (none), the 53 rows the other ledgers hold for `change.complete` with the element each now names, the pending questions, the departures with the schema rule each touches and its knock-on, the draft agent wording beside the owner's text, and the open questions. Rows written "frame row 498" are the other ledger's.

## change.complete

| Element | Groups | Rows | Note |
|---|---|---|---|
| Purpose | G1 | R2, R143 | The card's wording, word for word |
| Context same, Profile planner | — | — | The card's (M14: the planner's session) |
| step `owner-acceptance` (judge, Stop always) | G2, G13, G21 | R8b, R9b, R11b, R15b, R16, R30c, R36c, R37a, R69b, R130a, R145c, R148b, R155a, R158a, R160b, R161a, R170b, R195a, R209a, R268; planning rows 1017, 565b; frame rows 498, 1774c, 1807, 1996; review rows 169c, 170, 171, 172a, 179b, 297, 319, 321, 322, 323, 324, 354, 355a, 452c, 485, 743b | The card's sentence, first line, Options, Stop, Ask and Produces kept. Ref adds `planning.outcome-fidelity` (R37b, R158a), `roadmap.relationship` (the realized question), the fact `sequence.item-status` and the helper `sequence-status` (item 34). Text carries item 32 (the one ask, evidence per done item, the owner's observation and the approval), the realized question in the same ask, the owner's four sentences on the `sequence-status` condition, item 7's pair (the `of` reading and the entry's own `of`), and the owner questions routed here (D5) |
| step `ready-to-archive` (observe) and its Blocked if | G3, G32 (H-K2), G29, G34, G42 (H-F1) | R30a, R30e, R31a, R31b, R31c, R34a, R36a, R51a, R51c, R53, R54, R66b, R74d, R117, R145a, R145e, R147a, R149, R152, R154a, R155c, R157a, R167, R168, R171a, R172, R173, R174, R175; R36b, R157b (Blocked if); change row 436; execute row 247 | New (D1). The gate before the archive is here (KM-11). Blocked causes from R51b, R51c, R54, R66e, R66f, R66g, R175, R206a, R215a (the rows themselves stay on `preamble:blocked-route` and the helpers). Remediation R1 (audit AF-1): the first guard ("The review and the tasks: …"), the first two Blocked if causes and the fact `plan.progress` in Ref, from R30a, R31a, R36a, R145a, R157a, R171a, R36b and R157b; draft agent wording |
| step `archive-change` (act), Mutates and Blocked if | G4, G31, G32 (H-K2), G29, G18 | R65, R66d, R66k, R66o, R67b, R67c, R68b, R68c, R68e, R74a, R74h, R92, R95, R96, R105c, R113, R114, R115, R116, R118, R130b, R131a, R169, R176, R190, R200, R203a, R213, R217b; R120a, R163b (Mutates); R68f, R74f, R206b (Blocked if); change rows 438, 444; execute rows 249, 255; frame rows 1481, 1611, 1672, 1711, 1712 | New (D1). The rerun of the check on the integrated tree is here (KM-11). The archived scope is text (D2) |
| step `record-completion` (act) | G5, G39 (H-I2) | R72, R326; R60f, R61a, R66l, R74k, R90d, R164a, R210b, R211b; frame rows 1557, 1558, 1559, 1561, 1694, 1695, 1697, 1698; change rows 438, 444 (both trees recorded) | The card's sentence, Mutates and Produces kept. Ref added (`verification.observable-completion` for the pending measures, `recovery.bounded` for the corrected invocation error). The entry's content is agent wording; nothing after the commit (D3) |
| record `change-ledger › acceptance` | G2, G39 (H-I1) | R325 | The card's line |
| record `change-ledger › completion` · when | G5, G39 (H-I2) | R60f, R61a, R66l, R74k, R90d, R164a, R210b, R211b | The card's line and `when:` |
| route `archived` → archived, Command `integrate` | G6, G27 (H-K3), G25 | R11c, R70a, R74n, R124, R139a, R201c, R327; change rows 439b; execute row 250b | The card's Kind and Information kept. Decided by adds the three steps as preconditions. `Command: integrate` is new on the route (schema §6: an end route's command commits it; `framework.md`'s item already says it is run by this route's command) |
| route `not accepted` → review.dispose | G7 | R324 | The card's, word for word |
| route `blocked` → review.dispose (explicit) | G8, G39 (H-I3), G40 | R66h, R74i, R74l, R101, R102, R103, R104, R105a, R126, R177, R203c, R203d, R212b, R215c, R215d, R217a; change rows 440, 441a, 441c, 442, 446; execute rows 251, 252a, 252c, 253, 257 | The preamble's default repeated (D6, tooling); its Information carries the blocker entry's content |
| Notes | G14 | R90c, R128, R136 | Agent wording; the first paragraph states what the routes do, the second the drafting record. Remediation R1 (audit AF-4): the first paragraph's sentence on the report to the owner ("After `integrate` returns, …"), which `owner.clear-communication` does not carry |

## Catalogue items drafted in `drafts/complete.md`

| Item | Element | Groups | Rows | Note |
|---|---|---|---|---|
| `integration-check` (new, helper) | whole item | G29 | R60d, R74j, R210a, R211a, R214, R216 | Declared by four earlier workflows' additions and drafted by none; drafted here because two steps cite it in `Ref` |
| `openspec-archive` (new, helper) | whole item | G31 | R146 | Declared in `conversion/complete/catalogue-additions.md` |
| `change-ledger` (whole, from `drafts/review.md`) | Acceptance entry sentence; Completion entry sentence; Properties of the two entries; Kit source | G39, G2, G5 | R325, R326, R300, and the rows of G2 and G5 | H-I1 and H-I2 name every difference; everything else is `drafts/review.md`'s text unchanged |

## Drafted templates and examples (`drafts/templates/`)

| File | Held item | Groups | Rows | What changed from the newest copy |
|---|---|---|---|---|
| `change-ledger/acceptance.md` | H-T1 | G2, G39 | R325, R9b, R160b, R69b | From K's copy: properties `of`, `approved`, `realized`; one result per done item; Approval names what a yes covers and any waiver or resolution; new Realized section; the success measures leave this entry |
| `change-ledger/completion.md` | H-T2 | G5, G39 | R326, R72, R60f, R66l, R74k, R90d, R164a | From K's copy: property `pending`; new sections Practice archive and corrections, Pre-integration check, Success measures; Integration narrowed to what the command is given; Publication and Cleanup removed (D3); Recovery reduced to the re-entry record, which `record-completion` and H-I2's Write rule now state (remediation R1, audit AF-5) |
| `examples/change-ledger/acceptance.md` | H-T3 | G2 | as H-T1 | From K's copy: the three properties; evidence entries named; the review's limitation as written; Realized "not asked"; measures moved out |
| `examples/change-ledger/completion.md` | H-T4 | G5 | as H-T2 | From K's copy: written before the route's commit, so no merge or archive commit id and no publication or cleanup result; the archive on the change branch; `pending: 2`; the new sections |
| `examples/change-ledger-run.md` | H-T5 | G2, G5 | as H-T1, H-T2 | From the drafted copy (A1a, A1b): entries 9 and 10 replaced by the two single examples; header comment extended. No entry renumbered |
| `examples/timeline.md` | H-T6 | G6 | R11c, R70a | From the drafted copy (A1b): entry 13 rewritten (the route's one commit on the change branch, then the merge by the route's command); header comment extended. No entry renumbered |
| `idea-ledger/disposition.md`, `examples/idea-ledger/disposition.md`, `examples/idea-ledger-run.md` | — | — | R327 | Checked, not drafted: the template already carries `outcome: realized` and names this action's `archived` route; the example idea is a single change, so no realized entry belongs in the run |

No renumbering: no example entry changed its number, so nothing another example cites moved.

## Held items for A4b (exact text)

Additions to adopted or already drafted items. A4b merges each; this workflow edits none of those items.

- **H-F1 · `plan.progress` and `openspec-apply-instructions` (framework.md; added by remediation R1, audit AF-1).** In the fact's Definition, "by the action commands of `change.execute`, `review.delivery` and, on re-entry, `change.write`" becomes "by the action commands of `change.execute`, `review.delivery`, `change.complete` and, on re-entry, `change.write`", and "by `review.delivery`'s `read-delivery` and by `change.write`'s `read-approved-meaning`" becomes "by `review.delivery`'s `read-delivery`, by `change.complete`'s `ready-to-archive` and by `change.write`'s `read-approved-meaning`". In the helper's Definition, "Run by the action commands of `change.execute` and `review.delivery`" becomes "Run by the action commands of `change.execute`, `review.delivery` and `change.complete`". The fact is `always`, so the action command observes it for the step that cites it (schema invariant 10). The execute mapping's H-F1 changes the same fact's Definition (the nested-checkbox sentence) and is not merged here. Groups and rows: G42; G3's R30a, R31a, R145a, R171a.
- **H-K1 · `admission` (framework.md), add to the Definition.** "A change whose only local folder is its archive is admitted to change.complete only when all of these hold: the archived ledger holds the acceptance entry for the delivery the owner accepted; the tip is a committed blocked-route commit of this action, or, after a pre-integration-check stop, review.delivery's passing commit for the correction that descends from it, with a clean worktree; the delivery commit is unchanged except by that correction; exactly one archive location exists and no active folder; the tip is not an ancestor of the freshly read default (an already integrated change is refused, changing nothing); and the archived ledger's blocker entry names the stop's kind. After a pre-integration-check stop it also requires the correction change.execute recorded and review.delivery's passing entry for it. Admission permits entry, not effects. change.execute and review.delivery are admitted to the same change only under a recorded pre-integration-check stop. A missing, ambiguous or false condition refuses with the exact state and the decision or evidence needed."
- **H-K2 · `openspec-archive-rehearsal` (framework.md).** Replace, in the Definition's first sentence, "and by `change.complete`'s `archived` route command before the real archive" with "and from `change.complete`'s `ready-to-archive` before the archive and `archive-change` after it". Add to the Definition: "At change.complete the helper is called from `ready-to-archive` before the archive and from `archive-change` after it, not run by the route's command. Before the archive it can also run the pre-integration gate, running `integration-check` on the merged tree on top of the real default commit with no commit created; it compares each accepted spec the change touches in the prospective merge with the result of archiving the same delta onto the default's own specs, a difference or a comparison it cannot compute being a failure; and it records digests of the synchronized specs. After the archive it compares the real specs with a saved passing result, reporting a divergence with the paths and the expected and actual digests, and can regenerate the specs from a named pre-archive source into a directory outside the repository for restoration." Knock-on in `plan-readiness`: "`change.complete`'s archive route" becomes "`change.complete`'s `ready-to-archive`".
- **H-K3 · `integrate` (framework.md), add to the Definition.** "Under a policy that permits no remote effect, or with no compatible remote, the command integrates locally: it creates and verifies the same merge on the local default, publishes nothing, claims no remote verification and runs `branch-cleanup` in its local-only mode with the default branch and the merge it was given. It integrates only a completion commit whose completion entry records a passing pre-integration check on the tree it is about to produce, or the owner's recorded waiver for that tree, and stops when the default has moved past the tree that was checked, so that the action runs again. Every integration path is an exact repository-relative string, compared as a string and never passed to Git as a pathspec. A caller-declared branch-family prefix is passed only to the cleanup after publication and changes no integration check."
- **H-K4 · `branch-cleanup` (framework.md).** Add to the Definition: "The eligible branch families are the kit's own and any family the caller declares through a repeatable prefix option; a declared prefix changes no other check." Replace "or by `change.complete`'s local-only route" with "or by `integrate` in its local-only mode" (H-K3).
- **H-I1 · `change-ledger`, the acceptance entry (merged in `drafts/complete.md`).** Replaces "Acceptance entry. Records what the owner accepted, the delivery commit and the approval; no separate acceptance artifact exists." with: "Acceptance entry. Written by change.complete's acceptance stop, one entry per ask: its `of` names the delivery review entry and the evidence entries that review's `outcome-evidenced` line names; it records each done item of the intent by its number with one result (accepted on the evidence; for an item marked for the owner's observation, what the owner observed; not accepted, with what and why; not applicable, with why; waived, with the owner's exact words and the known limitation, never passed), the delivery commit, the owner's answer on completion in their words (`approved` yes or no) and any exact waiver or resolution the owner granted at the stop; for the last item of a sequence not dropped, `realized` and a section record the owner's answer to the realized question (yes, or no with what remains), and `realized` is not asked otherwise. A later ask keeps the results an earlier entry records and repeats only what a correction invalidated. No separate acceptance artifact exists." Entries: the acceptance entry gains "Properties: of, approved, realized".
- **H-I2 · `change-ledger`, the completion entry (merged in `drafts/complete.md`).** Replaces "Completion entry. Records the initial binding, the relied-upon checkpoints, the consequential publication, integration and cleanup results, the archive and synchronization outcome, and the facts needed to recover from an abnormal stop (for dirty, untracked, failed, unmerged, occupied, missing or ambiguous state: repository, worktree, branch, tip, cleanliness, publication, failed operation and recovery owner)." with: "Completion entry. Written by change.complete's `record-completion` and committed by the archived route before integration, so it records what is true at that commit: the initial binding and the relied-upon checkpoints; the practice archive's result and each correction proved mechanical; the archive and synchronization outcome, the link results and the validation results; each pre-integration check record with its checked tree id, or none declared, or waived with the owner's words; the integration the route's command is given (the target and the installed policy's mode); and each success measure of the intent, confirmed with what confirmed it, or pending with what real use will show and when it is read, `pending` naming the pending measures or none. On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed. The integration, publication and cleanup results are not in the entry: nothing is committed after integration, and the command's report and the verified refs establish them. For a sequence item this entry's existence is what makes the item delivered." Entries: the completion entry gains "Properties: pending".
- **H-I3 · `change-ledger`, the blocker entry at change.complete (not merged; joins the execute mapping's held blocker item, whose placement is A4b's).** "After the archive, a blocker entry of change.complete names the stop's kind (archive divergence, a failed validation or formatting check after the archive, an archive warning, an integration stop, or a pre-integration check) and the facts needed to recover (repository, worktree, branch, tip, cleanliness, publication, the failed operation and the recovery owner), which the adopted completion entry rule held."
- **H-D1 · `review.dispose` › `correction-reach` (`drafts/review.md`), add after the sentence on the round limit.** "A line the owner decides to complete past at this stop is recorded on the disposition entry as waived, with the owner's exact words, the risk stated before the answer and the known limitation, never as passed; the review entry's finding and any unresolved outcome stay unchanged, the waiver clears no other guard, and change.complete conveys the finding and the waiver unchanged at its acceptance stop."
- **H-D2 · `review.dispose` › `correction-reach` and Notes (`drafts/review.md`).** Add to `correction-reach`: "A blocker of change.complete whose only need is the owner's decision (an exact waiver of a failed pre-integration check, a resolution of a default-branch conflict that leaves accepted meaning unchanged, a project-configuration fault) reaches no earlier layer: it returns by `resume` to change.complete, whose acceptance stop asks it. Resume's target then is change.complete, as the action that raised the blocker." In the Notes, "Resume goes to the action that raised the lines (review.planning, review.delivery or a producing action's self-check)" gains ", or change.complete for an owner question its blocker raised".
- **H-E1 · `change.execute` › `are-the-tasks-done` (`drafts/execute.md`).** In "the one unit of work is the recorded check failure, read from the archived ledger's evidence entry", "evidence entry" becomes "blocker entry": after the archive the failing result is recorded on the blocker entry change.complete's blocked route writes (G8).
- **H-E2 · `change.execute` Notes (`drafts/execute.md`).** In "The archived correction (KM-11) is a scope condition on `are-the-tasks-done`, `next-tasks` and the tasks done route, pending A1c (departure D4).", "pending A1c" becomes "kept by A1c: the archived-change recovery remains". The review draft's sentences on the archived correction stand unchanged; its "recovery checkpoint" is the commit of change.complete's blocked route.
- **H-T1 to H-T6 · the drafted templates and examples.** The exact text is each file under `drafts/templates/` named in the table above; A4b moves each to the same path under K's `templates/`.
- **H-T7 · `change-ledger/blocker.md` (drafted by A1b; not edited here).** Add the property line "stop: <for change.complete after the archive, the stop's kind: archive divergence, validation after archive, archive warning, integration stop, or pre-integration check; otherwise none>". Add to "What stopped": "For change.complete: the paths and exact differences with the full failing result, whether accepted requirements, behaviour, design, policies or workflow rules are affected and why, and after the archive every completed and incomplete effect with the repository, worktree, branch and tip." Add to "What would unblock it": "For a conflict or failed proof involving the default branch, exactly three options naming the affected paths: keep the default branch's version; keep the change's version; return the work to execution. The first two only when accepted meaning is unaffected, and only on the owner's exact grant."

## Renames

None. The labels the task fixed are kept: step `owner-acceptance`, route `archived`, record `change-ledger.completion`, the `blocked` route. Two steps are new (`ready-to-archive`, `archive-change`); no label of the card was renamed or dropped.

## Rows held for other workflows

Each names an existing step or route, so the strict checker resolves it. None is `out-of-scope:<workflow> set`.

| Rows | Destination | Where it exists |
|---|---|---|
| R243a | `action:change.write/step:write-plan` | `framework.md` (adopted) |
| R9a, R160a | `action:review.delivery/step:outcome-evidenced` | `drafts/review.md` |
| R8c, R30b, R32a, R37c, R38, R39, R139b, R145b, R148c, R155b, R157c, R158b, R161b, R171b | `action:review.dispose/step:correction-reach` | `drafts/review.md`; H-D1 adds the waived record |
| R4a, R4d, R13b, R5, R74b, R140 | `routing-layer:` target, frame, owner-messages, related-targets, entry-action | held for A6 |

No row is marked `review:command:<id>`: the nine `review:command:admission` rows are held as H-K1, and `command:openspec-archive` and `command:integration-check` are declared in `conversion/complete/catalogue-additions.md`.

## The 53 rows held by the other ledgers

Destination cells are unchanged in all 53. Sixteen Note cells gained an `A1c:` Note; the other 37 rows name the element their label already says.

| Ledger | Rows | Label (unchanged) | Element that now carries it | Cited or absorbed | Cells changed |
|---|---|---|---|---|---|
| planning | 1017 | `step:owner-acceptance` | `owner-acceptance` (the realized question) | absorbed, G2 | none |
| planning | 565b | `step:owner-acceptance` | `owner-acceptance` conveys; the decision is review.dispose's (D4) | absorbed, G2, G11 | Note |
| frame | 498, 1774c, 1807, 1996 | `step:owner-acceptance` | `owner-acceptance` | absorbed, G2 | none |
| frame | 1481, 1611, 1672, 1711, 1712 | `route:archived` | `archive-change` (D1); the route's commit carries the result | cited, G4, G6 | Note (5) |
| frame | 1557, 1558, 1559, 1561, 1694, 1695, 1697, 1698 | `record:change-ledger.completion` | `record-completion` and the completion entry | absorbed, G5 | none |
| change | 436 | `route:archived` | `ready-to-archive` (the gate) | absorbed, G3 | Note |
| change | 438, 444 | `route:archived` | `archive-change` (the rerun), `record-completion` (both trees) | absorbed, G4, G5 | Note (2) |
| change | 439b | `route:archived` | route `archived` (only a tree whose runs passed) | absorbed, G6 | none |
| change | 440, 441a, 441c | `route:blocked` | route `blocked` | absorbed, G8 | none |
| change | 442 | `route:blocked` | route `blocked`; the owner's part at `owner-acceptance` (D5) | absorbed, G8, G2 | Note |
| change | 446 | `route:blocked` | route `blocked`; `ready-to-archive`, `archive-change`, H-K1 (D2) | absorbed, G8, G3, G4 | Note |
| review | 169c, 170, 171, 172a, 179b, 297, 319, 321, 322, 323, 324, 354, 355a, 452c, 485, 743b | `step:owner-acceptance` | `owner-acceptance` | absorbed, G2 (297 and 319 cited) | none |
| execute | 247 | `route:archived` | `ready-to-archive` | cited, G3 | Note |
| execute | 249, 255 | `route:archived` | `archive-change`, `record-completion` | cited, G4, G5 | Note (2) |
| execute | 250b | `route:archived` | route `archived` | cited, G6 | none |
| execute | 251, 252a, 252c | `route:blocked` | route `blocked` | cited, G8 | none |
| execute | 253 | `route:blocked` | route `blocked`; `owner-acceptance` (D5) | cited, G8 | Note |
| execute | 257 | `route:blocked` | route `blocked`; D2 | cited, G8 | Note |

## The pending questions

| Question | Where it was open | Settlement | Rows | Held items |
|---|---|---|---|---|
| Archived-change recovery | execute mapping Q6 and departure D4, execute for-owner A2; review mapping departure D5, review for-owner A3 | **It remains.** The check on the integrated tree needs the archive in the tree, so a failure after the archive must be recoverable. No resume step: admission admits the archived own-branch case and the steps carry the scope (D2). The execute and review sentences stand | review rows 96 to 104, 396, 774; complete R66o, R68b, R68f, R74i, R74l, R95, R105a, R112 to R118, R126, R177, R203d, R212b, R217a, R217b | H-K1, H-I3, H-E1, H-E2; for-owner A1 |
| Archived own-branch admission | execute rows 17, 20a, 21, 22, 23, 24, 188a, 435 (`command:admission`) | **One held addition to `admission`**, stating the case once for the three actions. Remediation R1 (audit AF-3): the tip and acceptance conditions admit the corrected change after a pre-integration-check stop | those execute rows; complete R14, R29b, R107, R108, R109, R110, R111, R205, R323 | H-K1 |
| Item 7's acceptance pair | HANDOFF §c item 7 ("acceptance reading evidence per done item") | **Settled.** `owner-acceptance` reads the delivery review's `outcome-evidenced` line and the evidence entries its `of` names; the acceptance entry's `of` names that review entry and those entries | complete R9b, R130a, R148b, R155a, R160b, R170b, R325 | H-I1, H-T1, H-T3 |
| KM-11: a default-only invalid declaration, blocked cause or owner stop | change mapping KM-11 | **A blocked cause**, asked of the owner at the acceptance stop on re-entry (D5; schema §4) | complete R66h, R215d; change row 442; execute row 253 | H-D2; for-owner Q3 |

## Departures

Each was checked against schema §6b (re-entry) and §5 (records).

- **D1. Four steps where the card has two.** `ready-to-archive` (observe) and `archive-change` (act) are added. Reason: the kit's guards, practice archive, archive and proof need judgment and change the working tree; an act step is what changes the working tree and the route's command only commits (schema §1, §3). §6b: on re-entry each step confirms what stands, so the new steps carry the archived scope. §5: no new record; both steps feed the completion entry. Knock-on: H-K2 (the practice archive is called from steps), the `integration-check` item (called from steps), `plan-readiness`'s wording, 11 `A1c:` Notes on other ledgers' rows.
- **D2. No `resume-archived` step.** Reason: schema §6b, every entry runs the whole procedure. §5: none. Knock-on: H-K1; execute departure D4 and review departure D5 stand; H-E2.
- **D3. The completion entry records nothing after the route's commit.** Reason: the entry is an action record the `archived` route commits before `integrate` runs, and nothing is committed after integration (R90d; `integrate` Effects). §5: the record's content changes, not its place. Knock-on: H-I2, H-T2, H-T4; the recovery facts move to the blocker entry (H-I3, H-T7); for-owner Q1.
- **D4. Completing past a recorded review blocker is decided at review.dispose's round-limit stop.** Reason: review.delivery leaves by delivery passed only with no open line (schema invariant 14), and the owner decides open lines at that stop (schema §4). §6b and §5: none here. Knock-on: H-D1; for-owner Q2.
- **D5. An owner need raised by this action's blocker is asked at `owner-acceptance` on re-entry.** Reason: schema §4, the action stops only where a step permits, and review.dispose routes an owner need to the earliest action whose stop can ask it. §6b: this is the stated exception to "an unchanged approval is not re-asked". §5: the acceptance entry records the grant. Knock-on: H-D2; for-owner Q3.
- **D6 (tooling). The blocked route is explicit.** As execute departure D8; A4b drops the repetition.

A seventh departure, a `Blocked if` on `owner-acceptance` for the `sequence-status` condition, was drafted and withdrawn: the schema gives a judge step no `Blocked if`, and a fact that cannot be observed is already a blocked cause of the default route.

## Draft agent wording beside owner text

| Element | Owner text, kept word for word | Draft agent wording |
|---|---|---|
| Purpose | the whole field (the card) | none |
| `owner-acceptance` | the sentence; the first line ("Present the delivery review's evidence per done item; the owner observes the items marked for them; the done items are the intent's."); Options; Stop; Ask; Produces (the card). "Condition: a very easy projection of the latest statuses. One command (a kit helper) shows each sequence's items with their current derived status and the change behind each. It reads the active and archived changes and needs no agent judgment." and "Without the helper the derivation is not accepted." (owner, STATUS decision log 2026-10-25; the label "M5" dropped from the parenthesis on the owner's approval of 2026-11-10, for-owner Q4) | every other sentence of the text, including "Derived statuses are read only through `sequence-status`." and the sentence after the owner's four; the Ref additions |
| `ready-to-archive` | none | the whole step |
| `archive-change` | none | the whole step |
| `record-completion` | the sentence ("Record completion: … what makes the item delivered."), Mutates, Produces (the card) | the text after the sentence; the Ref |
| Records | both lines (the card) | none |
| route `archived` | Kind, both Information lines, `owner-acceptance` → yes and `record-completion` in Decided by (the card) | `ready-to-archive` and `archive-change` in Decided by; `Command: integrate` |
| route `not accepted` | the whole route (the card) | none |
| route `blocked` | none | the whole route |
| Notes | none (the card's Notes are empty) | both paragraphs |
| `integration-check`, `openspec-archive` | none | whole items |
| `change-ledger` | none new | the two replaced sentences and the two Properties lines |
| templates and examples | none | every changed line |

The owner's 2026-10-25 text is copied from the decision log between "**Condition:" and "needs no agent judgment." and the one sentence "Without the helper the derivation is not accepted."; the two sentences between them in the log ("The same helper serves the dependency check … and `review.delivery.dispose`'s `sequence-realized` …") name another action's use and a retired label and are not carried. The log's parenthesis reads "(a kit helper, M5)"; the copied text reads "(a kit helper)": the owner approved dropping the label "M5" on 2026-11-10 (for-owner Q4, option a), and no other word of the four sentences differs from the log.

## Open questions

Each is on `conversion/complete/for-owner.md` with a recommendation; the drafts carry the recommendation.

- **O1 (for-owner A1).** The archived-change recovery remains.
- **O2 (for-owner Q1).** The completion entry holds no integration, publication or cleanup result (D3).
- **O3 (for-owner Q4).** Decided, owner 2026-11-10: "M5" is dropped now, so the owner's copied sentence reads "One command (a kit helper) shows…".
- **O4 (for-owner Q2).** Recorded review blockers are decided at review.dispose's stop (D4).
- **O5 (for-owner Q3).** Owner needs raised by this action's blockers return to the acceptance stop (D5).
- **O6 (for-owner Q5).** A mechanical default update is a merge made before the route's commit.
- **O7 (for-owner Q6).** Decided, owner 2026-11-10: no helper inventories and rewrites archive links, and the steps carry the duty as text. The owner identifies it as a helper candidate for the tooling roadmap item ("ok - but i identify it as a helper candidate when we get to that roadmap item"); an `archive-links` helper is a proposed id, declared in no catalogue.
- **O8 (for-owner Q7).** The acceptance results are worded "accepted on the evidence" and "what the owner observed" where the kit says `delegated` and `passed`.
