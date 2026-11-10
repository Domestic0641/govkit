# Audit: complete (pass 5a)

Pass 5a for change `draft-complete-workflow`, sitting S3. Written by the converter (Claude Opus 5.5, high, fresh) on 2026-11-10. The writer took no part in S1 or S2 and fixed nothing; every finding is in the remediation list at the end.

What was audited, at `a26b2f41`:
- `drafts/complete.md` and `drafts/complete.mapping.md`;
- `conversion/complete/distillation.md`, `ledger.md`, `catalogue-additions.md`, `for-owner.md` and `progress.md`;
- the six files under `drafts/templates/` that this change added or edited (H-T1 to H-T6);
- the 53 held rows of the planning, frame, change, review and execute ledgers.

Sources compared: `openspec-kit2/framework.md` and `openspec-kit2/schema/action-schema.md` (K, read-only; `git diff --quiet d359e0e3 -- openspec-kit2/` exit 0), `drafts/review.md`, `drafts/execute.md`, the kit sources at `d359e0e3` (`.agents/skills/osgk-change-complete/SKILL.md` and the standards) and the A1b archive (`openspec/changes/archive/2026-11-09-draft-execute-workflow/evidence.md`) with its commits. Not read, as the task requires: `drafts.md`, `sketch.md`, `actions/`, `reference.md`.

The scratch scripts are in `/tmp/s3audit/scripts/` (the sampler, the held-row extract, the row diff, the owner-wording comparison, the mapping-citation check). They are one-offs; the seed and method below reproduce the sample.

## 1. Coverage: rows to drafts (sample)

**Method.** Eligible rows: every complete ledger row whose destination is `action:`, `rule:`, `fact:`, `information:`, `command:`, `profile:` or `preamble:` (356 of 534), the same seven kinds as the execute audit. A mulberry32 generator with a Fisher–Yates shuffle, seed **20261110**, the first k = 36 (1 in 10). Each row was traced to the draft text, a held item, or the K item its group says already states it.

**Result: 36 rows, 1 miss (2.8%).**

| Row | Destination | Judgment |
|---|---|---|
| R30d | `rule:roadmap.relationship` | covered: K "Dependencies and planning ahead"; dependency readiness is read from derived statuses before execution |
| R32b | `preamble:blocked-route` | covered: the blocked route to review.dispose, which routes each cause to its earliest reach |
| **R36a** | `command:admission` | **miss, condition lost (material).** See below and AF-1 |
| R37b | `rule:planning.outcome-fidelity` | covered: `owner-acceptance` "Give the review's result as it stands … do not reassess it" |
| R66e | `command:openspec-archive-rehearsal` | covered: `ready-to-archive` Blocked if "a difference between the specs … or a comparison that cannot be computed" |
| R66l | `record:change-ledger.completion` | covered: `record-completion` "each pre-integration check record with its checked tree id … or `pre-integration check: none declared` once" (written at the completion entry, not before the archive: D3) |
| R67b | step `archive-change` | covered: "Call `openspec-archive` once, after every guard and the gate have passed or been exactly waived" |
| R68f | `archive-change/blocked` | covered: Blocked if "the archive returns a warning, a blocked or an error result … no link effect begins"; "never parse an interactive prompt or retry with broader flags"; roadmap mutation superseded (M4) |
| R72 | step `record-completion` | covered |
| R74a | step `archive-change` | covered: links and executable dependencies verified from the archived locations; retained recovery is `integrate` and `branch-cleanup` (G6 cut) |
| R74m | `rule:owner.authority` | covered: `owner-acceptance` "recorded `pre-integration check: waived`, never passed" |
| R83 | `command:integrate` | covered (the command line is the tool's; G27 cut) |
| R86 | `command:integrate` | covered: K `integrate` "Verified refs establish the result"; M reported, not recorded (D3) |
| R103 | route `blocked` | covered: the three default-branch options |
| R120a | `archive-change/mutates` | covered: the step's Mutates; records, integration and cleanup are the route's and the command's |
| R124 | route `archived` | covered: Notes "taken only when every guard and operation is satisfied or exactly waived and the resulting state is coherent" |
| R131a | step `archive-change` | covered: "run strict validation and the focused document checks, inspect the whole diff this action made"; roadmap checks superseded (M4) |
| R138 | `command:session-launch` | covered |
| R148b | step `owner-acceptance` | covered: "Each done item gets one result, recorded once"; "A delivered document gains no owner observation the intent does not mark" |
| R156 | `rule:owner.authority` | covered, with the plain result words (for-owner Q7) |
| R163c | `rule:owner.authority` | covered: K "Exact overrides" ("never makes a failed operation … successful") |
| R163d | `preamble:blocked-route` | covered: the blocked route's commit "carries the archived state exactly as it is … and every completed and incomplete effect" |
| R185 | `command:integrate` | covered: K "any other result stops with no pull-request fallback"; the acceptance ask's "publication under the installed policy" is the exact authority `manual` needs |
| R197 | `command:openspec-archive-rehearsal` | covered: `ready-to-archive` and the blocked route ("Before the archive the change stays active") |
| R201b | `command:integrate` | covered: H-K3 (local-only integration and cleanup) |
| R205 | `command:admission` | covered: H-K1; owner-approved resolutions are `archive-change`'s "the exact resolution the owner granted at the acceptance stop" (but see AF-3) |
| R215d | route `blocked` | covered: blocked → review.dispose; H-D2 for the owner case |
| R216 | `command:integration-check` | covered: "Every run must pass on its own; a pass or a waiver before the archive does not carry over" |
| R221 | `command:integrate` | covered: K "Authority is the calling action's" |
| R223 | `command:integrate` | covered: K "Fetches and compares the target … pushes once without force and reads the result back … nothing is rolled back" |
| R230 | `command:branch-cleanup` | covered: K "Failure or uncertainty retains the branch and worktree"; Paseo workspaces preserved |
| R233 | `command:branch-cleanup` | covered: H-K3 ("with the default branch and the merge it was given") and K's verified-integration precondition |
| R248 | `rule:evidence.live-behaviour-check` | covered: `drafts/execute.md` ("owner-style" prompt rule) |
| R296 | `command:integrate` | covered: K `integrate` runs `branch-cleanup` once after verified publication; K `branch-cleanup` "a retained local default is a note for the owner, never a stop" |
| R309 | `command:openspec-archive-rehearsal` | covered: `archive-change` "trim only the surplus terminal blank lines the practice archive labels correctable in the change's own Markdown" |
| R322 | `command:plan-readiness` | covered: K `plan-readiness` "an upstream pass waives neither" (H-K2 renames the caller) |

**R36a.** Kit: "Identify the authoritative change-local Review entry and verify that it records review execution, the delivery checkpoint and the finding for this change. It must cover the current substantive delivery. A successor that changes only records does not by itself invalidate that coverage." Draft: `owner-acceptance` "Read the delivery review's entry at the delivery commit"; nothing checks that the branch has not changed since. G24 says K's `admission` states "the action is entered for one change whose delivery review entry covers the current delivery, with every tracked task done as the CLI reports"; K's `admission` (framework.md, `## admission`) states none of this. G40 says the same of the preamble's "a missing or stale review entry"; K's blocked-route topic has no stale-review cause. Lost: the currency check, its record-only exception, and with R36b and R157b the stop for a missing or stale review. The same group also absorbed R30a, R31a, R145a and R171a ("every CLI-reported tracked task, including nested tasks, is complete"; "SHALL retain their independent completion guards"), which no step of `change.complete` reads either: none of its steps cites `plan.progress`. The replay (section 9) shows A1b checked both (`apply` all_done 19/19; review count 3 at `cdc4a23a`).

## 2. Coverage: drafts to rows

**Method.** Every element of the drafted action, the two new commands, the merged `change-ledger` additions, the drafted templates and examples, and each held item was traced to its mapping row and from there to ledger rows.

- **Citations.** The mapping's action and catalogue tables cite 129 complete row ids; every id exists. All 121 complete rows destined to `action:change.complete/*`, `command:integration-check` or `command:openspec-archive` are cited. All 362 rows with an action, rule, fact, information, command, profile, preamble or routing-layer destination are cited somewhere in the distillation.
- **Action elements (26).** Purpose (R2, R143), Context and Profile (the card), `owner-acceptance` (20 rows; Options, Stop, Ask and Produces the card's), `ready-to-archive` (23 rows), `archive-change` (29 rows; Mutates R120a, R163b; Blocked if R68f, R74f, R206b), `record-completion` (R72, R326; the completion record's 8 rows), Records (R325; the completion rows), routes `archived` (7), `not accepted` (R324), `blocked` (16), Notes (G1 to G8). Each step's text matches its group's surviving statement; no element lacks support.
- **Commands (2 items, 4 fields).** `integration-check` (G29: R60d, R74j, R210a, R211a, R214, R216) and `openspec-archive` (G31: R146; the call conditions R67b, R67c). Supported. The `integration-check` Definition's tree is the subject of AF-2.
- **`change-ledger`, drafted whole (D4).** A line diff against `drafts/review.md`'s draft of the item shows exactly: the Acceptance entry and Completion entry sentences of the Write rules, the two Properties lines (`of, approved, realized`; `pending`), and the Kit source paragraph. H-I1 and H-I2 quote both replaced sentences, each found verbatim in `drafts/review.md`, and both new sentences, each found verbatim in `drafts/complete.md`. The item differs from its source only as H-I1 and H-I2 say.
- **Templates and examples (6).** `change-ledger/acceptance.md` (H-T1), `change-ledger/completion.md` (H-T2), the two examples (H-T3, H-T4), `examples/change-ledger-run.md` (53 lines changed) and `examples/timeline.md` (4 lines; entry 13 only, no renumbering). Supported, with one exception: the completion template's **Recovery** section ("the blocker entry that recorded it, what the earlier run had applied, and what this run completed") has no source in `record-completion`'s text or in H-I2's Write rule. The mapping says only "Recovery reduced to the re-entry record" (AF-5).
- **Held items (18).** H-K1 to H-K4, H-I1 to H-I3, H-D1, H-D2, H-E1, H-E2, H-T1 to H-T7. Every sentence a held item replaces was found once in its target: K's "and by `change.complete`'s `archived` route command before the real archive" (H-K2), "`change.complete`'s archive route" (`plan-readiness`, H-K2), "or by `change.complete`'s local-only route" (H-K4); `drafts/execute.md`'s "the one unit of work is the recorded check failure, read from the archived ledger's evidence entry" (H-E1) and its "pending A1c (departure D4)" Note (H-E2); `drafts/review.md`'s "Resume goes to the action that raised the lines (review.planning, review.delivery or a producing action's self-check)" (H-D2). `drafts/templates/change-ledger/blocker.md` has the "What stopped" and "What would unblock it" sections H-T7 adds to.

## 3. Dedup (brief §8 rule 4)

27 groups make an "Already stated" claim (G13 to G41, less the new items G29 and G31). Each claim was checked against the named K item's text.

| Group | Claim | Verdict |
|---|---|---|
| G13 `owner.authority` | "Exact overrides", "Evidence and settings grant no permission", "Stops and limits apply at once" | holds |
| G14 `owner.clear-communication` | "Lead with the practical result" includes "the completion report states every completed and incomplete effect, the archive and spec paths, the validation result, the commit and what remains" | **overstated, condition lost (minor).** K's rule has no completion-report content; it says only "end with a clear summary of what happened". Lost from R90c, R128, R136: the closing report names every completed and incomplete effect, the archive and spec paths, the validation result, the commit, the merge and remote state, and remaining dirt. The failure half (R191a, R191b) holds. AF-4 |
| G15 to G23 | outcome fidelity, protected meaning, bounded recovery ("at most two extra attempts"), correction routing, review rigor ("the judgment Show cannot establish"), roadmap relationship, least-elaborate method ("Agent behaviour claims"), live-check rule | hold |
| G24 `admission` | the review entry covers the current delivery; every tracked task done | **overstated, condition lost (material).** AF-1 (section 1, R36a) |
| G25 `branch-cleanup` | as K | holds |
| G26 `github-repository-policy` | as K | holds |
| G27 `integrate` | as K; "the historical-roadmap prospective-tree guard" attributed to the frame rows the item cites | holds; "a possibly completed push never retried" is K's "pushes once … nothing is rolled back" |
| G28 `integrate-paths` | as K | holds |
| G30, G33, G34, G35, G37, G38 | model roles, preflight, show, plan readiness, worktree, `change` | hold |
| G32 `openspec-archive-rehearsal` | as K, plus H-K2 | holds |
| G36 `session-launch` | "no action closes a session" (R209b) | **overstated, nothing lost (minor).** K's `session-launch` has no such sentence; no command's Effects closes a session, so the kit's rule holds by absence. AF-6 |
| G39 `change-ledger` | the Evidence entries rule's result vocabulary | holds |
| G40 `blocked-route` | includes "a missing or stale review entry" | **overstated in part.** K's topic covers a missing prerequisite, not a stale one. Part of AF-1 |
| G41 `record-header` | as K | holds |

Every material loss again sits in an "adds nothing" group, as in the execute and review audits.

## 4. The 53 held rows

`/tmp/s3audit/held.txt` lists all 53 with their cells; none is missing. A cell-by-cell diff of the five other ledgers against `d359e0e3` shows 16 rows changed, every change in the Note cell only: planning R565b; frame R1481, R1611, R1672, R1711, R1712; change R436, R438, R442, R444, R446; execute R247, R249, R253, R255, R257. Each change appends one `A1c:` Note (R247's is an insert). No destination cell changed, which is what design D4 permits: a destination changes only for a renamed label, and none was renamed.

**Does the named element do the work?** For the 37 rows without an `A1c:` Note, yes: `owner-acceptance` carries the review rows and frame R498, R1774c, R1807, R1996; `record-completion` and the completion record carry frame R1557 to R1698; the `archived` route's Notes carry change R439b and execute R250b ("only for a tree whose pre-integration runs all passed or are covered by a recorded waiver"); the `blocked` route carries change R440, R441a, R441c and execute R251, R252a, R252c. For the 16 rows with a Note, the Note names the step that does the work (`ready-to-archive` for the gate, `archive-change` for the archive and the rerun), as D4 requires. Change R442's "review of the new delivery follows the stale-review rule" depends on the guard AF-1 restores.

## 5. Cross-ledger check

**Checker** (`check-mapping <wf> --strict`; the plain run gives the same):

| Ledger | Base (before A1c) | After S1 | After S2 (start of S3) |
|---|---|---|---|
| complete | — | 92 problems | 0 problems, 0 warnings (534 rows) |
| planning | 7 / 3 | 7 / 3 | 7 / 3 |
| frame | 16 / 42 | 16 / 42 | 16 / 42 |
| change | 0 / 32 | 0 / 33 | 0 / 33 |
| review | 0 / 9 | 0 / 31 | 0 / 25 |
| execute | 0 / 0 | 0 / 0 | 0 / 0 |

(Problems / warnings.) **D6 holds:** no problem count rose. Review's 16 new warnings are complete rows destined to `review.dispose › correction-reach` (14) and `review.delivery › outcome-evidenced` (2), which review's distillation does not cite; they are the held items H-D1 and H-D2 and G10, as intended. Change's one new warning is R243a (`change.write › write-plan`, G9). Neither is an error.

**Rows held for other workflows** (Part B, 23): R243a; R9a, R160a; the 14 `correction-reach` rows; the six routing-layer rows (R4a, R4d, R13b, R5, R74b, R140). Each names an existing element, and the strict checker resolves each.

## 6. The compressed shape's adjustments

1. **Held groups listed and cited.** Part E cites or absorbs all 53 held rows. Holds.
2. **Departures checked against the schema.** D1 to D6 each name the schema rule they touch and their knock-on. Holds. D1's knock-on misses the tree consequence in AF-2.
3. **Additions placed as held items.** Every addition to another workflow's item is a held item with exact text (H-K1 to H-K4, H-D1, H-D2, H-E1, H-E2, H-I3, H-T7); no Note carries one alone. Holds.
4. **The audit keeps the cross-ledger check.** Section 5.
5. **Consistency cross-check.** The distiller's check (`progress.md`) found seven points: four fixed in the drafts, three held. Repeating it found three more:
   - the post-archive check and the completion entry cannot agree on one tree (AF-2);
   - H-K1 refuses the pre-integration-check recovery it describes (AF-3);
   - the completion template's Recovery section has no Write rule or step text behind it (AF-5).

## 7. The A1c items

- **Item 32, draft `change.complete`.** Done: four steps, two records, three routes (D1, D6).
- **Item 34, `sequence-status` as a condition.** `owner-acceptance` carries the owner's four sentences of 2026-10-25 as step text; a judge step has no Blocked if, and an unobservable fact is the preamble's blocked cause. Building the helper is C2's. Holds.
- **Archived-change recovery** (execute Q6 and D4, review D5). Settled: it remains (for-owner A1), with no resume step (D2), H-K1, H-E1, H-E2. AF-3 corrects H-K1's tip condition.
- **Archived own-branch admission rows** (R14, R29b, R107 to R111, R205, R323). Held as H-K1.
- **Item 7's acceptance pair.** Settled: the acceptance entry's `of` names the delivery review entry and the evidence entries its `outcome-evidenced` line names (H-I1; the acceptance example's entry 9).
- **KM-11's open point** (HANDOFF §c item 18: an invalid declaration held only by the default branch, blocked or owner stop). Settled as a blocker that review.dispose returns to the acceptance stop (D5, H-D2).
- **Held items with exact sentences.** All 18 checked (section 2).
- **K diff.** `git diff --quiet d359e0e3 -- openspec-kit2/`: exit 0.

## 8. Owner wording and consistency

- **The card.** A line comparison of K's `change.complete` card (31 lines) with the draft found every line verbatim except `record-completion`'s, whose step number changed from 2 to 4 (D1); its text matches. The four sentences of the owner's 2026-10-25 decision are kept word for word, including "(a kit helper, M5)" (for-owner Q4).
- **Records and routes.** The `archived` and `not accepted` routes are the card's. The blocked route is explicit (D6).
- **Consistency.** Templates, examples, Properties, entry kinds, route names and action names agree, except the three points in section 6 item 5.
- **Step order** (the distiller's point for the audit). `owner-acceptance` comes first, as in the card and the kit, so the guards run after the owner's yes. A guard that fails then takes the blocked route; on re-entry the acceptance entry stands and is not asked again (schema §6b; `owner-acceptance` "when nothing accepted has changed, the stop is not asked again"). No finding.
- **The kit's judged stop** (R101 to R105a, the distiller's G8 point). The three default-branch options, the condition that the first two leave accepted meaning unchanged, and the owner's exact grant are in the blocked route's Information, H-T7 and H-D2. Nothing is lost.

## 9. Replay (D7): A1b's real completion

A1b's Change Complete (session `bba6eb26`, 2026-11-09; A `a3d65e62`, T `2205e525`) against the drafted action:

| A1b did | The draft | Verdict |
|---|---|---|
| One owner answer, "That all sounds good . I think the feedback will come in actual live testing", as acceptance and approval | `owner-acceptance` takes one combined answer | same |
| Realized question not asked (A1c, A6, A4b still Proposed) | asked only for the last item not dropped | same |
| The owner's live-testing remark recorded as pending real-use proof | `record-completion` marks such measures pending | same |
| Guards: preflight, `apply` all_done 19/19, strict validation, review count 3 at `cdc4a23a`, AE1–8, links none, overlap none | `ready-to-archive` checks specs, links, practice archive and drift; **no step reads tasks done or the review's currency** | **difference, no departure** (AF-1) |
| Practice archive with `--run-integration-check`: pass on tree `2bea454b`, target `2205e525` | `ready-to-archive` runs it the same way | same |
| `openspec-native archive`, `--compare-synced` passed, specs validated | `archive-change` | same |
| **No pre-integration check on the integrated tree is recorded.** The merge's tree is `d2b6f547`; the only checked tree is `2bea454b`, the prospective tree computed while the record was still being written | `archive-change` reruns the check on the tree integration will produce; the kit's SKILL says "Always rerun the check on **I**" | **difference, no departure**: A1b departed from the kit, not the draft from A1b (AF-7). It also shows AF-2: a record written after the check changes the tree |
| Roadmap item marked Done in the same commit | superseded (M4, M14: R21, R30f, R69a, R71a); the status is derived | departure, recorded |
| Completion record written before the archive commit, which carried archive and records (`9d08efe8`) | `record-completion` before the route's one commit (D3) | same |
| Merge `27b297db`: first parent T, second the completion commit; published to `origin/main` under `balanced` | `integrate` | same |
| Local branch and Paseo workspace `wks_c3bd197af09b9146` retained | K `branch-cleanup` preserves human-managed workspaces | same |
| AE9 cost table leaves out the Complete session itself | — | not a finding (the cost record) |

## 10. Counts

| Measure | Count |
|---|---|
| Ledger | 534 rows; 0 `review:`, 0 `conflict:` |
| Sample | 36 of 356 eligible rows, seed 20261110 |
| Misses | 1: R36a, condition lost (material) |
| Drafted elements checked | 40 (26 action, 4 command fields, 4 `change-ledger` changes, 6 templates and examples) |
| Elements without support | 1: the completion template's Recovery section |
| Held items checked | 18 |
| "Already stated" claims checked | 27 groups; 4 overstated (G14, G24, G36, G40 in part); 2 lose a condition |
| Held rows | 53; 16 Notes changed, 0 destinations |
| Replay differences with no departure | 2 |
| Findings | 7 (3 material, 4 minor); 1 needs an owner decision (Q8) |

**Compared with the earlier audits:** planning had 1 miss in 75 (1.3%), review 2 in 74 (2.7%), execute 1 in 44 (2.3%); complete has 1 in 36 (2.8%). As in review and execute, the material loss sits in an "adds nothing" group whose claim cites a K item that does not hold the text (here `admission`, as in execute's AF-8).

## Remediation list

| # | Weight | Kind | Finding | Fix and where | Owner decision |
|---|---|---|---|---|---|
| AF-1 | material | judgment | Completion's own eligibility guard is lost: the review entry must cover the current substantive delivery (a record-only successor does not invalidate it), a missing or stale review stops, and every tracked task, nested ones included, is done (R36a, R36b, R30a, R31a, R145a, R157a, R157b, R171a; change R442). G24 and G40 say K holds it; it does not. The replay shows A1b checked both | `ready-to-archive`: open with "The delivery review entry passed the delivery commit, and the branch differs from that commit only in records; every tracked task, nested ones included, is done as `plan.progress` reports"; Blocked if "no delivery review entry, or one whose delivery commit the branch has changed since outside the records; a tracked task not done"; Ref fact `plan.progress`. Correct G24 and G40 to "adds", citing the step | no (restores the kit) |
| AF-2 | material | judgment | The tree checked after the archive is never the tree integrated. `archive-change` runs `integration-check` before `record-completion` writes the completion entry, so the route's commit changes the tree; the kit reruns "after the completion checkpoint C" (change R438). H-K3 then has `integrate` accept only a commit whose entry records a pass "on the tree it is about to produce", which cannot hold | Recommended: the post-archive check covers the integrated tree with the change's ledger excluded, as `review.delivery` already compares the check's tree with the delivery commit "the ledger itself excluded". State it in `integration-check`'s Definition, `archive-change`, `record-completion`, the completion template's Pre-integration check section and H-K3; add the knock-on to D1. Alternative: the route's command reruns the check after the commit and before `integrate`, with the result in the command's report | **yes, Q8** |
| AF-3 | material | mechanical | H-K1 refuses the recovery it exists for. After a pre-integration-check stop, `change.execute` corrects and `review.delivery` passes, so the tip is no longer "a committed blocked-route commit … descending from that unchanged delivery commit", and the acceptance entry is for the earlier delivery commit | H-K1: "the tip is a committed blocked-route commit of this action, or, after a pre-integration-check stop, review.delivery's passing commit for the correction that descends from it; the delivery commit is unchanged except by that correction; the archived ledger holds the acceptance entry for the delivery the owner accepted". `distillation.md` G24 the same | no |
| AF-4 | minor | judgment | G14: K's `owner.clear-communication` has no completion-report content; the report's list from R90c, R128 and R136 is lost | `change.complete` Notes: "After `integrate` returns, the report to the owner leads with the practical result and states every completed and incomplete effect, the archive and spec paths, the validation result, the completion commit and the merge, the remote state and what remains." G14 becomes "adds" | no |
| AF-5 | minor | mechanical | The completion template's Recovery section has no Write rule or step text behind it | Add to `record-completion` and to H-I2's sentence: "on re-entry after a blocked stop, the blocker entry it follows, what the earlier run had applied and what this run completed"; or drop the section from H-T2 | no |
| AF-6 | minor | mechanical | G36 quotes "no action closes a session" as K's `session-launch`; K has no such sentence. Nothing is lost: no command's Effects closes a session | G36: "holds by absence: no command's Effects closes a session (R209b)" | no |
| AF-7 | minor | judgment | Replay: A1b's completion recorded no pre-integration check on its integrated tree (`d2b6f547`; only `2bea454b` was checked), though the kit requires it. The draft keeps the rerun; this is a practice gap, not a draft defect | No draft edit. A1c's own Change Complete runs and records the rerun on the integrated tree as the kit's SKILL requires; for-owner names it | no |

Totals: 7 findings; 3 material (AF-1 to AF-3), 4 minor; 4 judgment, 3 mechanical; 1 needs an owner decision (AF-2, Q8). No owner word changed.

### Remediation R1 (distiller, Claude Fable 5.2 medium, work session, 2026-11-10)

One line per finding, added by R1; nothing else in this audit was changed.

- AF-1 — Remediated: `ready-to-archive` opens with the review-and-tasks guard (the delivery review entry passed the delivery commit, the branch differing only in records, with a clause for a change already archived on its own branch; every tracked task done as `plan.progress` reports), two new Blocked if causes and the fact in Ref; R30a, R31a, R36a, R145a, R157a, R171a re-pointed to the step and R36b, R157b to its Blocked if; G3 gains the statement and rows, G24 and G40 no longer claim it; held item H-F1 and G42 add this action to the fact's readers (`drafts/complete.md`, `drafts/complete.mapping.md`, `conversion/complete/distillation.md`, `conversion/complete/ledger.md`, `1ba5c83b`)
- AF-2 — Left: material, needs the owner's answer to Q8 in `for-owner.md`; nothing is drafted either way, and R2 applies the answer
- AF-3 — Remediated: H-K1's tip and acceptance conditions reworded as the finding gives them, in the mapping and in G24 (`drafts/complete.mapping.md`, `conversion/complete/distillation.md`, `3f964ecb`)
- AF-4 — Remediated: the finding's sentence on the report to the owner added to `change.complete`'s Notes; G14 reads "adds", R90c, R128 and R136 re-pointed to `action:change.complete/notes` (`drafts/complete.md`, `drafts/complete.mapping.md`, `conversion/complete/distillation.md`, `conversion/complete/ledger.md`, `55ea50ba`)
- AF-5 — Remediated: "On re-entry after a blocked stop it also records the blocker entry it follows, what the earlier run had applied and what this run completed." added to `record-completion`, to the `change-ledger` item's Completion entry rule, to H-I2 and to G5 and G39; the template's Recovery section is unchanged (`drafts/complete.md`, `drafts/complete.mapping.md`, `conversion/complete/distillation.md`, `82e24bd3`)
- AF-6 — Remediated: G36 reads "holds by absence: no command's Effects closes a session (R209b)" (`conversion/complete/distillation.md`, `5e5f71ad`)
- AF-7 — Left: minor, no draft edit is due; the rerun on the integrated tree is for A1c's own Change Complete to run and record, and `for-owner.md` T3 names it

### Remediation R2 (distiller, Claude Fable 5.2 low, work session, 2026-11-10)

One line, added by R2 after the owner's answer to Q8; nothing else in this audit was changed.

- AF-2 — Remediated: the owner accepted the recommendation (2026-11-10, Q8). The post-archive check runs before the completion entry is written and covers the integrated tree with the change's ledger excluded; stated in `integration-check`'s Definition, `archive-change`, `record-completion`, the Completion entry rule (H-I2), the completion template's Pre-integration check section and H-K3, with the knock-on added to D1 (`drafts/complete.md`, `drafts/complete.mapping.md`, `drafts/templates/change-ledger/completion.md`, `conversion/complete/distillation.md`, `40e6a509`)
