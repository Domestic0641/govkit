# Plan: slim-ceremony-and-triage

Items: slim-ceremony-and-triage
Risk: middle: Scoped approval validation is relaxed, so the guard-removal floor applies; existing check and verdict gates remain.
Openness: low: The committed item fixes the outcomes and preserved proof boundary; explicit record links and short findings use existing seams.
Reach: middle: Several adjacent intake, item and review seams change, but execution, proof, merge, path and session mechanics do not.

## Executive summary

- A new request gets a short, owner-first list of related open follow-ups; work already scoped to an item or named follow-ups shows only those records.
- The planner links only follow-ups the item will resolve; ignored matches need no accounting or owner decision.
- Owner asks lose the repeated rationale and contribution blocks, not the scope, alternatives, observable outcomes or proof.
- Reviews keep their checks and record a short verdict and exceptions, with independent command results retained separately.
- A duplicate can join a taken follow-up without changing its status; an incomplete worker follow-up is refused with a reason.
- This leaves the backlog commands, change file format, approval gates and planner workflow alone.

## Parts affected

- `govkit/bin/lib/follow-up-state.mjs`: Provide searchable observation text from the existing read-only record boundary for discovery; pre-scoped rendering needs only named records and the open count. · used by: Phase 1 lookup.
- `govkit/bin/lib/follow-up-core.mjs`: Own pure mode selection, path and normalized-term matching, deterministic owner-first ranking, and the discovery cap. Restrict candidates to open records; explicit links are not candidate matches. · used by: the affected kit workflow
- `govkit/bin/lib/inputs.mjs`: Gather touched capabilities, request paths/terms and the searchable summary and observation, using the existing records view; do not inspect nonlinked bodies in pre-scoped mode. · used by: the affected kit workflow
- `govkit/bin/lib/start-inputs.mjs`: Show only the bounded shortlist or explicit links, the omitted-open count and list command. Do not spill ignored offers or candidates into Phase 1, even on repeat starts; preserve other stages and the separate list command. · used by: the affected kit workflow
- `govkit/bin/lib/plan-state.mjs`: Resolve existing wanted-item take-up links, pass explicit item take-ups to the ask, and keep Phase 2 trace item-scoped. Remove the Phase 1 disposition projection without changing completion handling. · used by: the affected kit workflow
- `govkit/bin/lib/action.mjs`: Use known wanted-item selection (including an explicit `Item: <id>` in the request), or a request consisting of an exact ID list or declaring `Follow-ups: <ids>` as complete scope. Resolve and validate all IDs, fail clearly for invalid explicit scope instead of falling back, and carry explicit scope over re-entry without retaining the request text. Keep the check-before-yes snapshot and existing take-up transition; remove Phase 1 backlog disposition application only. · used by: the affected kit workflow
- `govkit/bin/lib/record-cmd.mjs`: Remove capability-wide Phase 1 follow-up accounting; validate actual take-up references by the existing item and status rules. Do not ask for dispositions for other records. · used by: the affected kit workflow
- `govkit/cards/planning.md`: Delete the capability-backlog triage instruction; the command supplies the scoped inputs. · used by: the affected kit workflow
- `govkit/rules/follow-ups.md`: Keep the duty to offer newly noticed work, but not as backlog business at a later intent ask. Leave completion offers unchanged. Retain the judgment that an item takes up only what it resolves. · used by: the affected kit workflow
- `govkit/records/governance-ledger.md`: Remove the Phase 1 Follow-ups read section from new drafts; leave historical records readable. · used by: the affected kit workflow
- `tests/govkit/action-intent.test.mjs`: Prove the checked intent names and takes up only a selected follow-up; ignored matches and offers do not change or require an answer. · used by: the intent approval regression.
- `tests/govkit/start-inputs.test.mjs`: Prove both discovery modes, owner-first ranking, cap, omitted count and scoped re-entry. · used by: the start regression.
- `tests/govkit/action-corrections.test.mjs`: Adapt the existing Phase 1 workflow assertion that previously expected unrelated project, direct and finished-change offers; assert their omission and keep completion behavior unchanged. · used by: the start contract.
- `govkit/text-limits.txt`: Lower the changed source and rendered card limits to their exact sizes in this task. · used by: the affected kit workflow
- `govkit/bin/lib/follow-up.mjs`: Require nonblank why and seen before worker filing, reporting each refusal without discarding valid siblings or task evidence; allow taken as a kept target, preserving its status and item link, owner authority and atomicity. · used by: the affected kit workflow
- `tests/govkit/follow-up.test.mjs`: Exercise the new taken-target and worker-refusal cases using the existing temporary-records fixture. · used by: focused regression evidence
- `govkit/bin/lib/plan.mjs`: Print item take-ups in the Phase 1 ask, not optional discoveries, unrelated offers or disposition prompts. Keep the checked ask and actual approval aligned. · used by: the affected kit workflow
- `govkit/bin/lib/action-core.mjs`: Stop filling Phase 1 `Follow-ups read` and remove old disposition wiring without rewriting historical approvals. Compose the shortlist-free approval from item take-ups. · used by: the affected kit workflow
- `govkit/records/items.md`: Remove the two essay prompts; retain Why, including a brief reason it is enough where no separate plan approval is due. · used by: the affected kit workflow
- `tests/govkit/check-route.test.mjs`: Adapt the existing checked-to-recorded owner route fixture and add one focused regression for an item without the retired fields, an unchanged scenario omitted from the simple ask, and design scope/outcomes kept in the checked and recorded summary. · used by: focused regression evidence
- `tests/govkit/plan.test.mjs`: Align existing formatter/form tests with the stable field contract; the workflow delta regression belongs to the checked-route proof, not a second planned test here. · used by: focused regression evidence
- `govkit/bin/lib/place-state.mjs`: Seed authored rows for additions, changes and removals only, with a locator to the complete criteria; do not rewrite standing plans. · used by: the affected kit workflow
- `govkit/bin/lib/complete.mjs`: Pass full criteria and pinned old text to both owner-facing confirmation paths and the simple completion path. · used by: the affected kit workflow
- `govkit/bin/lib/complete-core.mjs`: Enumerate full criteria including unchanged cases and removed WHEN/THEN text; preserve explicit owner-confirmed rows. For simple work with no table, derive all cases from item and baseline without inventing owner observations. Do not treat absence of a row as proof or lack of requirement change. · used by: the affected kit workflow
- `govkit/records/plan.md`: Clarify that only delta rows are authored and unchanged cases still have to be evidenced. · used by: the affected kit workflow
- `tests/govkit/complete-merge.test.mjs`: One bounded completion workflow exercises a requirement with unchanged, changed and removed scenarios, verifying retained proof and that owner confirmation includes the removed case and original promised text; exercise the existing simple no-table path with the same fixture facts. · used by: focused regression evidence
- `govkit/records/plan-ledger.md`: Replace reviewer essays with Checked, Judgment and Findings; retain machine proof and existing correction shape. Judgment may contain an optional `### Improvements` block with the existing structured offer format. · used by: the affected kit workflow
- `govkit/cards/plan-review.md`: Keep the same review steps and level gates without per-question required prose. · used by: the affected kit workflow
- `govkit/cards/delivery-review.md`: Keep the same checks; explicitly judge unchanged cases on named still-valid evidence and derived simple cases even without a table. Missing or stale evidence is a finding, not a shorter verdict. · used by: the affected kit workflow
- `govkit/bin/lib/records-core.mjs`: Preserve verbose historical readers and short correction validation; a present new Judgment must carry a verdict, not merely an optional Improvements block. Retain all due gates and offer-format guidance. · used by: the affected kit workflow
- `govkit/docs/what-every-record-asks.md`: Remove the retired Phase 1 accounting instruction and link to the authoritative template; do not change the completion guidance. · used by: the affected kit workflow
- `tests/govkit/records.test.mjs`: Replace the older essay-heading and conditional-subset fixtures. Add one named form-contract case for short reviews with preserved mechanical fields; a bare offer block, no verdict or nonterminal result does not stand in for completed review. · used by: focused regression evidence
- `tests/govkit/record.test.mjs`: Update the existing simple/beyond intent form contract for removal of Follow-ups read and separately update the review-form fixtures; retain both route gates and historical readers. · used by: focused regression evidence
- `govkit/bin/lib/hand.mjs`: Pass full criteria to independent delivery review; give fresh plan review full cited sources once, and give delivery or bounded re-review stable locators for already available research. Preserve current independent check and granular failures. Use existing result taking and filing path for an optional review offer. · used by: the affected kit workflow
- `tests/govkit/hand-packets.test.mjs`: One named review hand/return workflow observes retained evidence locators and current results, returns a structured offer alongside ordinary bullets and proves taking the result twice files exactly one follow-up. Preserve fresh plan packet coverage of full sources. · used by: focused regression evidence
- `govkit/start-limits.txt`: Lower any smaller measured start-output limit to its exact size; do not raise the limit to accommodate the shortlist. · used by: Phase 1 lookup and approval.
- `tests/govkit/delivery-gates.test.mjs`: Align repeat delivery packet test with stable research locators. · used by: suite verification
- `tests/govkit/open.test.mjs`: Align plan opening tests with delta scenario table and refusal wording. · used by: suite verification
- `tests/govkit/code-limits.txt`: Update ratcheted JS line limits for the 11 modified kit modules. · used by: code-boundaries test
- Evidence read: committed intent and chosen item, duplicate-merge dispositions, requirement and repository map (#317), backlog and boundary map (#318), and the owner’s targeted-discovery clarification checked against the three current main requirements.

## Actions that need a yes

- none: worker and live proof use Linux scratch repositories only; no live data, Windows, other project, installation, or separate publication.

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| govkit/cards/planning.md | remove | Read open and offered follow-ups on every path; take up fitting ones and bundle keep, merge or drop into the Phase 1 ask. | action step | The scoped command provides the links and ask; the backlog has its own triage. |
| govkit/rules/follow-ups.md | remove | Planning reads open follow-ups as possible work, not approved scope. | shared judgment | Phase 1 no longer reads the backlog. |
| govkit/rules/follow-ups.md | remove | Record which are taken up, left or not applicable; one taken up names the item the owner approves, and one left stays open. | shared judgment | The intent template holds the response shape. |
| govkit/rules/follow-ups.md | add | Take up only follow-ups the item will resolve; leave other matches alone. | shared judgment | Similarity is a lead, never authority or a reason to triage. |
| govkit/rules/follow-ups.md | remove | At the next owner stop, offer every follow-up due, with a recommendation. | shared judgment | An intent stop is no longer a backlog offer round. |
| govkit/rules/follow-ups.md | remove | In simple or plan-free work, put it to the owner at the next ask about what is wanted. | shared judgment | Do not carry earlier offers into a later Phase 1 ask. |
| govkit/rules/follow-ups.md | add | Keep completion offers as they are; offer newly noticed work outside a change separately from intent. | shared judgment | Preserves the duty to offer new work without reopening earlier offers at intake. |
| govkit/records/governance-ledger.md | remove | Each open follow-up for these capabilities: taken up (by which item), left, or not applicable; plus any offered, duplicate, or obsolete follow-ups to keep, merge, or drop. | record shape | Capability-wide inventory is not approval evidence. |
| govkit/records/items.md | remove | ## Contributes to | record shape | Capability sections and Why carry the useful material. |
| govkit/records/items.md | remove | One bullet per touched capability: `- <capability>: <how this serves its purpose, one sentence>`. | record shape | Capability sections name the capabilities. |
| govkit/records/items.md | remove | Then `- Objective: <project objective from AGENTS.md or the owner's words, and how this serves it>`. | record shape | Why states the useful result. |
| govkit/records/items.md | remove | ## Why this is the least | record shape | The intent records exclusions; the plan records simpler alternatives. |
| govkit/records/items.md | remove | One or two plain sentences: why this is the least that delivers what is wanted, and what a smaller version would leave undone. | record shape | Minimum-sufficient judgment remains without another essay. |
| govkit/records/items.md | add | For simple or in-place work, say briefly why this is enough. | record shape | Keeps the proportion trace in Why without requiring a second section. |
| govkit/cards/plan-review.md | remove | - Ask: do the tasks carry the whole meaning and nothing more | action step | The review step remains; no separate essay section is due. |
| govkit/cards/plan-review.md | remove | - Ask: are the Tests and Documentation sections sound | action step | The review step remains; no separate essay section is due. |
| govkit/cards/plan-review.md | remove | - Ask: are the stated risks true, and what was left out | action step | The review step remains; no separate essay section is due. |
| govkit/cards/plan-review.md | remove | - Ask: can the tasks deliver the meaning and serve the purposes | action step | The review step remains; no separate essay section is due. |
| govkit/cards/plan-review.md | remove | - Ask: is the research enough to judge the approach | action step | The review step remains; no separate essay section is due. |
| govkit/cards/plan-review.md | remove | - Ask: is there a better way the plan did not list | action step | The review step remains; no separate essay section is due. |
| govkit/cards/plan-review.md | remove | - Ask: is the plan's level right | action step | The review step remains; no separate essay section is due. |
| govkit/cards/delivery-review.md | remove | - Ask: what was read and what the check flagged | action step | The review step remains; no separate essay section is due. |
| govkit/cards/delivery-review.md | remove | - Ask: is each task delivered as planned | action step | The review step remains; no separate essay section is due. |
| govkit/cards/delivery-review.md | remove | - Ask: did anything unplanned change | action step | The review step remains; no separate essay section is due. |
| govkit/cards/delivery-review.md | remove | - Ask: was every action taken covered by an approval | action step | The review step remains; no separate essay section is due. |
| govkit/cards/delivery-review.md | remove | - Ask: does the result stay within its listed parts, its ratings and every requirement the item did not name | action step | The review step remains; no separate essay section is due. |
| govkit/cards/delivery-review.md | remove | - Ask: were the planned tests and documents made | action step | The review step remains; no separate essay section is due. |
| govkit/cards/delivery-review.md | remove | - Ask: is each scenario shown by evidence | action step | The review step remains; no separate essay section is due. |
| govkit/records/plan-ledger.md | remove | ## Read | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Commit and sources read (capabilities, purposes, items, research, Meaning, Tasks); add what you read beyond the printed inputs. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Read nothing unapproved as approved. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Do the tasks carry the whole meaning and nothing more? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Each scenario of the items has a task that delivers it. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Each proof shows what it claims and is one named test or short check (a suite or long job is a finding). | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Each `Where: here` is a small, bounded, low-risk edit. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | State what you checked and what it showed, or point to a finding. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Are the Tests and Documentation sections sound? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Tests and Documentation are sound; each document names its file, reader and point. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | When code or tests change, check planned boundaries and tests against the code-design and testing standards. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | State what you checked and what it showed. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Are the stated risks true, and what was left out? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Level review. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Test each risk and assumption the plan states (is it true, is damage limited as claimed?). | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Check against the repository itself that research covers every surface the Meaning touches. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Can the tasks deliver the meaning and serve the purposes? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | The tasks deliver the Meaning, the Meaning delivers its items and serves their purposes, and untouched requirements of touched capabilities stay true. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | State what you read and what it showed. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Is the research enough to judge the approach? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | When: open Say whether the research is enough to judge the approach and alternatives: every decision and claim in the Meaning rests on a report, with no key question unasked. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Is there a better way the plan did not list? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | When: open Test "Simpler alternatives considered": find a simpler or better unlisted way or say why none exists, state what would make the approach fail, and say what you read. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Is the plan's level right? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Rate risk, openness and reach yourself by rule `ratings`; state what you weighed and whether you agree (or judge the `Review` line and `Why`). | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | A rating or level that is too low is a finding touching the meaning. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## What could be improved | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Follow-ups worth offering, or "none". | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | add | ## Checked | record shape | One short review trace. |
| govkit/records/plan-ledger.md | add | Name the commit and sources checked. | record shape | Preserves evidence attribution. |
| govkit/records/plan-ledger.md | add | ## Judgment | record shape | One short reviewer verdict. |
| govkit/records/plan-ledger.md | add | Give the verdict; detail exceptions only. | record shape | Records judgment without repeating the evidence. |
| govkit/records/plan-ledger.md | add | Check scope, proof, standards, risk, ratings and any research or alternatives due. | record shape | Preserves the previous plan review checks in brief. |
| govkit/records/plan-ledger.md | remove | ## What was read and what the check flagged? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | State what you read (mechanical check, plan, evidence, changed files) and what the check flagged. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Is each task delivered as planned? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Read the diff task by task against the mechanical check's proof of record (run no test; evidence is the worker's account, not proof). | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | A failing or timed-out proof is a finding; judge an observation proof by what it names. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Did anything unplanned change? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Every changed file no task names is explained, and each other change is inside its task. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Was every action taken covered by an approval? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Compare evidence "Actions that needed a yes" against tasks' `Actions:`, plan "Actions that need a yes", and later owner yeses; any uncovered action is a finding. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | State what you compared, or "none taken". | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Does the result stay within its listed parts, its ratings and every requirement the item did not name? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | When: simple Judge in order, stating what you checked for each: 1. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Result matches only the item (nothing unlisted or excluded), even if a    task asked for it. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | 2. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Tasks and Parts affected stayed inside the item. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | 3. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Every changed file is in Parts affected, ratings still hold, and no    unnamed requirement is made untrue. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Were the planned tests and documents made? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Each planned test was written and run. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | Each document makes its planned point to its reader and is true of what was built. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | When code or tests changed, check the diff against the code-design and testing standards. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## Is each scenario shown by evidence? | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | When: beyond or requirement-text Each added or changed scenario is shown by evidence and the proposed Delivered text is true. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | For each `owner`-confirmed scenario, add `To check: <what to look at or run, and what they should see>`. | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | remove | ## What could be improved | record shape | Fold this question into the existing checks and short judgment. |
| govkit/records/plan-ledger.md | remove | Follow-ups worth offering, or "none". | record shape | Record what passed briefly and write detail only where it matters; retain the check. |
| govkit/records/plan-ledger.md | add | ## Checked | record shape | One short review trace. |
| govkit/records/plan-ledger.md | add | Name the commit and sources checked. | record shape | Preserves evidence attribution. |
| govkit/records/plan-ledger.md | add | ## Judgment | record shape | One short reviewer verdict. |
| govkit/records/plan-ledger.md | add | Give the verdict; detail exceptions only. | record shape | Records judgment without repeating the evidence. |
| govkit/records/plan-ledger.md | add | Check scope, approvals, standards, proof and scenarios due; keep owner observation instructions. | record shape | Preserves the previous delivery review checks in brief. |
| govkit/records/governance-ledger.md | remove | ## Follow-ups read | record shape | Item take-up references are sufficient; unabsorbed matches require no accounting. |
| govkit/rules/follow-ups.md | remove | A worker does not file it; return it in “What could be improved”. | shared judgment | The evidence and review now have different sections. |
| govkit/rules/follow-ups.md | add | Workers return it under the record’s improvement prompt. | shared judgment | Keeps filing policy while letting each template supply its own field. |
| govkit/records/plan-ledger.md | add | If needed, use `### Improvements` here: `- <what> · why: <why> · seen: <where> · for: <capability>`. | record shape | Gives an unambiguous optional location and format for actual offers. |
| govkit/records/plan-ledger.md | add | If needed, use `### Improvements` here: `- <what> · why: <why> · seen: <where> · for: <capability>`. | record shape | Gives an unambiguous optional location and format for actual offers. |
| govkit/records/plan-ledger.md | add | Name valid evidence for unchanged scenarios too. | record judgment | A concise verdict does not waive evidence when an authored row is omitted. |
| govkit/cards/delivery-review.md | remove | Check each scenario against the evidence. | action step | Replace with the full derived-criteria check. |
| govkit/cards/delivery-review.md | add | Check all criteria against evidence, with or without a plan table. | action step | Prevents treating omitted authored rows as an omitted check. |
| govkit/records/plan.md | remove | Fill the last two cells of each row: "What the owner will see" in the owner's terms (no test, file or command), and "Confirmed by": `owner` (the owner would notice it in practice) or `proof` (a test or check shows it). | record shape | Pay for the delta instruction by shortening the unchanged field guidance. |
| govkit/records/plan.md | add | For changed, added or removed scenarios, say what the owner sees and who confirms: `owner` or `proof`. | record shape | Keeps observable criteria and separates authored rows from evidence scope. |

## Simpler alternatives considered

- Show only named IDs in all cases: new requests could miss relevant follow-ups that existed before the item. Showing every match instead would bring back routine backlog triage.
- Put “none” in the old review questions: it would still duplicate the form, with no clearer verdict; keep the checks and collapse just the writing.
- Remove the design and proof fields as well: the owner could no longer see the scope trade-off or how to recognize success.

## Decisions

### Targeted discovery, explicit take-up and short records
- **Choice:** Use the existing selected-item context or an explicit complete list of valid follow-up IDs in the request to select pre-scoped mode; otherwise use ad-hoc discovery. Use a small default cap of eight for discovery, not a requirement value or a new setting. Match only open records by touched capability, exact repository-relative file path named in the request and found in the follow-up observation or summary, or normalized significant request terms matched against the follow-up summary using the existing lexical similarity rule. Sort owner-raised matches first, then exact path, term, capability, newest date and ID as deterministic tie-breaks. Pre-scoped mode does not run the matcher or cap explicit links. Show selected records, omitted-open count and the existing list command. The planner checks direct overlap before recording a take-up; a shortlist match never becomes scope or changes status by itself. Delete the Phase 1 `Follow-ups read` requirement and generated disposition prompts. The checked ask records only item take-ups; unselected records are untouched. Completion follow-up handling stays as is. Only added, changed or removed scenarios are repeated in new asks and authored proof rows. The command derives the complete criteria from the item and the pinned pre-change requirement text, including removed scenarios and the unchanged cases. Evidence for unchanged cases can use a named existing test or human observation if still valid; otherwise plan and produce proof. A missing row is not proof. Simple work has no table: its delivery review judges the full derived criteria before merge, without inventing an owner observation. Standing rows and full requirement text remain authoritative.
- **Why:** Deterministic matches are leads, not decisions; the item stores what was actually taken up. The existing start record keeps explicit scope IDs over re-entry and the item base preserves evidence attribution; presentation does not remove acceptance coverage. Short human reviews can point to actual research and machine output without replacing either.
- **Rejected:** A full backlog review, automatic take-up, deleting proof sections, or migrating prior items and reviews.

## Risks and assumptions

- Assumes: both intent duplicate decisions are already filed; do not repeat them (checked: their records commits precede the intent route)
- Risk: a plausible match is missed or a noisy match is mistaken for approved scope → match across three signals, count what was omitted, and require the planner to check direct overlap. A route test proves a candidate does not block approval or get changed unless explicitly taken up.
- Risk: less prose conceals an unchecked scenario or an invalid delivery → keep the full evidence set and current independently checked results, owner confirmation instructions, historical readers and the in-task red-before-green standard. Require a finding for any scenario, including an unchanged case, without attributable still-valid proof.
- Risk: intertwined text and validators drift → change each boundary with its tests; ratchet bytes without relaxing limits. No extract-first task: policy belongs in the existing pure owners and validation/template code should shrink rather than grow; keep the queued module splits out.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | Something is noticed | A separate problem is offered, with a warning when a similar one exists. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | The agent is asked | Complete improvement suggestions are offered without adopting them. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | A worker's follow-up omits why or what was seen | An incomplete worker suggestion is reported and is not filed. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | The owner decides | Only agreed offers are kept; owner-raised entries keep their mark. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | An ad-hoc request is planned | A short owner-first list helps find relevant open follow-ups; skipped matches do not need a decision. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | Pre-scoped work is planned | Only follow-ups linked to the selected item or explicitly named are shown. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | A follow-up is taken up | An approved item is named by each follow-up it takes up. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | A follow-up is merged into another | A duplicate points to the kept entry, which remains taken and retains its item link. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | An intent to approve | The brief intent shows what the item takes up, not a list of skipped follow-ups, and still shows scope and what yes does. | owner |
| slim-ceremony-and-triage | An approval is a plain summary | A new capability | A new capability is explained once. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | A meaning to approve | The plan shows its design check, risks, ratings and effect of yes. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | The decisions that are the owner's | Any owner decision appears first with a recommendation. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | A reviewed plan to approve | The ask explains review findings and corrections before the choice. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | One small item with its plan | A small joint ask repeats neither the item nor its yes. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | Simple work to approve | The simple ask shows only changed scenarios and does not add a plan stop. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | The actions that need a yes | The ask lists the actions requiring a yes or says there are none. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | The choice at the end | The recommended choice is last, with hold, revise and withdraw available. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | No record names in the ask | The ask uses plain headings rather than internal filenames. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | A summary written by hand | The recorded approval is the same summary that was shown. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | The full text is not shown | The short summary is recorded and the full record remains available. | proof |
| slim-ceremony-and-triage | The minimum is shown before the approval | An intent or meaning put to the owner | You can see what is out and which simpler designs were not enough. | owner |
| slim-ceremony-and-triage | A plan beyond the simple path is reviewed by a fresh reviewer | What every plan review reads | The fresh reviewer names what was checked and records a short verdict. | proof |
| slim-ceremony-and-triage | A plan beyond the simple path is reviewed by a fresh reviewer | What the review judges | The reviewer checks the whole plan and expands only on exceptions. | proof |
| slim-ceremony-and-triage | A plan beyond the simple path is reviewed by a fresh reviewer | An open problem | An open problem still gets a challenge to the research and approach. | proof |
| slim-ceremony-and-triage | A plan beyond the simple path is reviewed by a fresh reviewer | A revised meaning | A revision gets the same level of independent or in-context checking as before. | proof |
| slim-ceremony-and-triage | A plan beyond the simple path is reviewed by a fresh reviewer | The ask for a revised meaning | The revision ask says who will check it again and why. | proof |
| slim-ceremony-and-triage | A plan beyond the simple path is reviewed by a fresh reviewer | A plan corrected before the owner's yes | The ask records what review found and what was corrected. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | The mechanical check | The review keeps current independent results without repeat prose. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | A proof that fails | A failed proof is visible against its task and becomes a finding. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | A proof or a check that runs long | A slow check or hang remains visible with its disposition. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | One check at a time | Concurrent project checks still wait their turn. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | A worker's account of a proof | A worker account is distinguishable from independently checked evidence. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | A correction is checked again | Only invalidated or changed checks are repeated after a correction. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | The project's check runs once | A current valid project check is reused at acceptance. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | Who reviews the delivery | The same rules still decide when delivery review must be independent. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | A reviewed delivery is corrected | A corrected delivery is checked with its affected conclusions. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | What the review judges | The reviewer compares tasks with evidence and records a short verdict and exceptions. | owner |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | The owner overrides who reviews | Your explicit reviewer choice is preserved. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | All failures remain visible | Individual failures and incomplete output remain available. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | A proof states an expected result | Unexpected results do not pass, and human observations still need verification. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | Review overlaps a check | No verdict passes before current required evidence is available. | proof |
| slim-ceremony-and-triage | The delivery passes only after mechanical checks and review against the plan | Trustworthy cumulative checks | Proof reuse still depends on trustworthy matching inputs. | proof |
| slim-ceremony-and-triage | An action is shown only what its stage needs | Other open follow-ups | Other open follow-ups are counted and can be listed when needed. | proof |
| slim-ceremony-and-triage | An action is shown only what its stage needs | Research of other work | The research relevant to this work is available without printing unrelated entries. | proof |
| slim-ceremony-and-triage | An action is shown only what its stage needs | An input the stage does not read | Inputs not read at this stage are represented by one short line. | proof |

## Not included

- The queued single change artifact, mechanical gates, and single-session/planner execution changes.
- Full backlog auditing, deduplication and prioritization; periodic triage commands; or any change to settling new follow-ups at completion.
- Automatic in-place selection, owner waivers, historical record rewrites, or new approval or reviewer rules.
- A different testing rule, check lane, proof contract or release trial.

## Research relied on

- #317: current requirement, template and command boundaries for the chosen item.
- #318: linked follow-up intake and boundaries with queued work.

## Tasks

### Tests

- `tests/govkit/start-inputs.test.mjs`: One named regression covers open-only matching by capability, exact path and significant terms, owner-first stable ranking with overflow/count, no unrelated candidates, and both pre-scoped starts (including no broader lookup on re-entry). Update existing formatting fixtures without prose snapshots. · Use the start boundary with deterministic fixtures and no agent. · task 1.
- `tests/govkit/action-intent.test.mjs`: One named route test shows and records only an item’s explicit take-up, refuses invalid take-up identities, and proves an ignored open match and an offered follow-up stay unchanged without a Follow-ups read answer. Preserve approval guard and no-build behavior. · Approval and status side effects need the existing real-records fixture. · task 4.
- `tests/govkit/follow-up.test.mjs`: Exercise the new taken-target and worker-refusal cases using the existing temporary-records fixture. · A scratch records fixture is necessary for status, atomicity and filing. · task 5.
- `tests/govkit/check-route.test.mjs`: Adapt the existing checked-to-recorded owner route fixture and add one focused regression for an item without the retired fields, an unchanged scenario omitted from the simple ask, and design scope/outcomes kept in the checked and recorded summary. · One checked route proves the composed and persisted decision without prose snapshots. · task 6.
- `tests/govkit/complete-merge.test.mjs`: One bounded completion workflow exercises a requirement with unchanged, changed and removed scenarios, verifying retained proof and that owner confirmation includes the removed case and original promised text; exercise the existing simple no-table path with the same fixture facts. · Only a workflow reaching completion proves call-site coverage; reuse existing completion fixtures. · task 8.
- `tests/govkit/records.test.mjs`: Replace the older essay-heading and conditional-subset fixtures. Add one named form-contract case for short reviews with preserved mechanical fields; a bare offer block, no verdict or nonterminal result does not stand in for completed review. · Use the form-validation boundary and existing fixtures, no real agent. · task 9.
- `tests/govkit/hand-packets.test.mjs`: One named review hand/return workflow observes retained evidence locators and current results, returns a structured offer alongside ordinary bullets and proves taking the result twice files exactly one follow-up. Preserve fresh plan packet coverage of full sources. · A fake launcher and scratch records are the minimum needed to exercise packet assembly and taking a result. · task 10.
- `tests/govkit/record.test.mjs`: Check authored scenario coverage against a pinned baseline and reject an unclassifiable omission. · Reuse the plan submission fixture to exercise real base lookup, not owner confirmation. · task 7.
- Each named regression is run red before its task fix and green unchanged afterward, using only that task’s single proof file. Other listed test changes update existing contracts for the changed surface; the independent project check remains the suite of record.

- `tests/govkit/start-inputs.test.mjs`: Strengthen the same shortlist regression to distinguish the approved cap, signals and ranking without another fixture. · A passing weak check missed the difference. · task 2.
- `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/plan.test.mjs`: Align existing assertions with the approved take-up, owner-first ranking, taken merge target, short review form, and item template contracts, plus prove offered follow-ups pass `analyseItem` validation. · Existing suite tests pin the changed contracts. · task 12.
- `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/code-boundaries.test.mjs`: Align repeat delivery packet and plan opening assertions with research locators and delta scenario rows, and update `tests/govkit/code-limits.txt` for the modified JS modules. · Existing suite tests pin the changed contracts and JS line limits. · task 13.

### Documentation

- `govkit/docs/what-every-record-asks.md` · intent author · user guidance · Remove the retired Phase 1 accounting prompt and link to the source template. · task 3.
- `govkit/cards/planning.md` · kit planner or intent author · user guidance · Delete the capability-backlog triage instruction; the command supplies the scoped inputs. · task 3.
- `govkit/rules/follow-ups.md` · kit planner or intent author · user guidance · Keep the duty to offer newly noticed work, but not as backlog business at a later intent ask. Leave completion offers unchanged. Retain the judgment that an item takes up only what it resolves. · task 3.
- `govkit/records/governance-ledger.md` · kit planner or intent author · user guidance · Remove the Phase 1 Follow-ups read section from new drafts; leave historical records readable. · task 3.
- `govkit/records/items.md` · kit planner, reviewer or record author · user guidance · Remove the two essay prompts; retain Why, including a brief reason it is enough where no separate plan approval is due. · task 3.
- `govkit/records/plan.md` · kit planner, reviewer or record author · user guidance · Clarify that only delta rows are authored and unchanged cases still have to be evidenced. · task 3.
- `govkit/records/plan-ledger.md` · kit planner, reviewer or record author · user guidance · Replace reviewer essays with Checked, Judgment and Findings; retain machine proof and existing correction shape. Judgment may contain an optional `### Improvements` block with the existing structured offer format. · task 3.
- `govkit/cards/plan-review.md` · kit planner, reviewer or record author · user guidance · Keep the same review steps and level gates without per-question required prose. · task 3.
- `govkit/cards/delivery-review.md` · kit planner, reviewer or record author · user guidance · Keep the same checks; explicitly judge unchanged cases on named still-valid evidence and derived simple cases even without a table. Missing or stale evidence is a finding, not a shorter verdict. · task 3.
- `govkit/docs/what-every-record-asks.md` · kit planner, reviewer or record author · user guidance · Replace remaining duplicate instructions for changed item and review entries with links to their authoritative templates. · task 3.
- `govkit/rules/follow-ups.md` · kit planner, reviewer or record author · user guidance · Point workers and reviewers to the improvement prompt in their current template; retain the distinction between findings and other work. · task 3.

### 1. Find a short list for new requests
Realizes: Every opportunity to improve is offered as a follow-up; An action is shown only what its stage needs
Write: `govkit/bin/lib/follow-up-core.mjs`, `govkit/bin/lib/follow-up-state.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/start-inputs.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan-state.mjs`, `tests/govkit/start-inputs.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`
Read: `govkit/bin/lib/text-size.mjs`
Verify: command
Actions: none
- 1.1 govkit/bin/lib/follow-up-core.mjs: Code is already committed on the branch (entry 6 plus Task 2's 8-cap/order fix and Tasks 3–7); do NOT rewrite or revert existing changes — run the proof command and file the refreshed evidence, editing only if the proof fails. Own pure mode selection, path and normalized-term matching, deterministic owner-first ranking, and the discovery cap. Restrict candidates to open records; explicit links are not candidate matches.
- 1.2 govkit/bin/lib/follow-up-state.mjs: Provide searchable observation text from the existing read-only record boundary for discovery; pre-scoped rendering needs only named records and the open count.
- 1.3 govkit/bin/lib/inputs.mjs: Gather touched capabilities, request paths/terms and the searchable summary and observation, using the existing records view; do not inspect nonlinked bodies in pre-scoped mode.
- 1.4 govkit/bin/lib/start-inputs.mjs: Show only the bounded shortlist or explicit links, the omitted-open count and list command. Do not spill ignored offers or candidates into Phase 1, even on repeat starts; preserve other stages and the separate list command.
- 1.5 govkit/bin/lib/action.mjs: Use known wanted-item selection (including an explicit `Item: <id>` in the request), or a request consisting of an exact ID list or declaring `Follow-ups: <ids>` as complete scope. Resolve and validate all IDs, fail clearly for invalid explicit scope instead of falling back, and carry explicit scope over re-entry without retaining the request text.
- 1.6 govkit/bin/lib/plan-state.mjs: Resolve take-up links from the existing wanted item for the selected start mode; discovery never creates an item link.
- 1.7 tests/govkit/start-inputs.test.mjs: One named regression covers open-only matching by capability, exact path and significant terms, owner-first stable ranking with overflow/count, no unrelated candidates, and both pre-scoped starts (including no broader lookup on re-entry). Update existing formatting fixtures without prose snapshots.
- 1.8 tests/govkit/action-corrections.test.mjs: Adapt the existing Phase 1 workflow assertion to omit unrelated project, direct and finished-change offers, without pinning prose or changing completion assertions.
- 1.9 govkit/text-limits.txt: Lower any changed source and rendered-card limit to its exact size in this task without a raise.
- 1.10 govkit/start-limits.txt: Measure the rendered starts and lower any smaller limit to its exact size. If a start would grow, trim the rendered input rather than raising a limit.
Proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
Where: a worker
Profile: cheap-executor: implementation is already committed; run the existing proof command and file refreshed evidence without rewriting code.

### 2. Match the approved discovery order and bound
Realizes: Every opportunity to improve is offered as a follow-up; An action is shown only what its stage needs
Write: `tests/govkit/start-inputs.test.mjs`, `govkit/bin/lib/follow-up-core.mjs`
Read: none
Verify: command
Actions: none
- 2.1 tests/govkit/start-inputs.test.mjs: Extend Phase 1 shortlists open follow-ups red first with more than eight matches, competing signals, ties and an unrelated record. Keep both scoped cases, the omitted count and the no-unrelated-read check. Do not rebuild existing discovery.
- 2.2 govkit/bin/lib/follow-up-core.mjs: Limit changes to shortlist and its signals. Open only, owner first, then exact repo path in summary/observation, significant summary terms using existing similarOf semantics, capability, newest date and ID. Cap eight; no matcher or cap for explicit scope. Use the same test unchanged for green.
Proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes. Require eight in approved order with the correct remainder.
Where: a worker
Profile: executor: resolve ties and keep path and lexical matches distinct in one existing fixture.

### 3. Apply the approved wording and its exact limits together
Realizes: Every opportunity to improve is offered as a follow-up; An approval is a plain summary; The minimum is shown before the approval; A plan beyond the simple path is reviewed by a fresh reviewer; The delivery passes only after mechanical checks and review against the plan; An action is shown only what its stage needs
Write: `govkit/cards/planning.md`, `govkit/rules/follow-ups.md`, `govkit/records/governance-ledger.md`, `govkit/docs/what-every-record-asks.md`, `govkit/records/items.md`, `govkit/records/plan.md`, `govkit/records/plan-ledger.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`
Read: `plans/slim-ceremony-and-triage/plan.md`, `govkit/docs/placement.md`, `tests/govkit/text-limits.test.mjs`
Verify: command
Actions: none
- 3.1 govkit/cards/planning.md: Delete the capability-backlog triage instruction; the command supplies the scoped inputs. Use only the approved Kit text proof rows for these targets (plan from ## Kit text proof to ## Simpler alternatives considered); no new policy. Coordinate all form edits here, without changing validators or historical records.
- 3.2 govkit/rules/follow-ups.md: Keep the duty to offer newly noticed work, but not as backlog business at a later intent ask. Leave completion offers unchanged. Retain the judgment that an item takes up only what it resolves. Point workers and reviewers to the improvement prompt in their current template; retain the distinction between findings and other work.
- 3.3 govkit/records/governance-ledger.md: Remove the Phase 1 Follow-ups read section from new drafts; leave historical records readable.
- 3.4 govkit/docs/what-every-record-asks.md: Remove the retired Phase 1 accounting instruction and link to the authoritative template; do not change the completion guidance. Replace remaining duplicate instructions for changed item and review entries with links to their authoritative templates.
- 3.5 govkit/records/items.md: Remove the two essay prompts; retain Why, including a brief reason it is enough where no separate plan approval is due.
- 3.6 govkit/records/plan.md: Clarify that only delta rows are authored and unchanged cases still have to be evidenced.
- 3.7 govkit/records/plan-ledger.md: Replace reviewer essays with Checked, Judgment and Findings; retain machine proof and existing correction shape. Judgment may contain an optional `### Improvements` block with the existing structured offer format.
- 3.8 govkit/cards/plan-review.md: Keep the same review steps and level gates without per-question required prose.
- 3.9 govkit/cards/delivery-review.md: Keep the same checks; explicitly judge unchanged cases on named still-valid evidence and derived simple cases even without a table. Missing or stale evidence is a finding, not a shorter verdict.
- 3.10 govkit/text-limits.txt: Lower exact source and rendered limits with node govkit/bin/text-limits.mjs --lower. No raises, additions or removals.
- 3.11 govkit/start-limits.txt: Measure and lower affected starts; trim text if needed. Confirm no limit grows.
Proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
Where: a worker
Profile: strong-architect: one final wording pass across interdependent cards, rules and forms; share the exact ratchet instead of four authoring sessions.

### 4. Record take-ups without backlog accounting
Realizes: Every opportunity to improve is offered as a follow-up; An action is shown only what its stage needs; An approval is a plain summary
Write: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/follow-up-core.mjs`
Verify: command
Actions: none
- 4.1 govkit/bin/lib/plan-state.mjs: Pass only item take-ups to the ask and keep the Phase 2 trace item-scoped. Remove Phase 1 disposition projection without changing completion. Start at the preserved Phase 1 records only actual take-ups test, not a fresh fixture. The interrupted edit has no credit. Inspect takeUpLinks, followUpsSpec, fillIntentApproval and their immediate callers only. Keep approval and filing together: the same checked selection must commit. Locate symbols first, read only matching functions and fixture blocks. Run the named regression red before fixing, then green unchanged. Report missing inputs or nonconvergence rather than repeat discovery.
- 4.2 govkit/bin/lib/action.mjs: Keep the check-before-yes snapshot and existing approved item take-up transition. Remove Phase 1 backlog disposition application only; completion handling is untouched.
- 4.3 govkit/bin/lib/action-core.mjs: Stop filling Phase 1 `Follow-ups read` and remove old disposition wiring without rewriting historical approvals. Compose the shortlist-free approval from item take-ups.
- 4.4 govkit/bin/lib/plan.mjs: In `followUpsShown` and `intentParts`, print item take-ups in the Phase 1 ask, not optional discoveries, unrelated offers or disposition prompts. Keep the checked ask and actual approval aligned.
- 4.5 govkit/bin/lib/record-cmd.mjs: In `followUpsStatus` and approval validation, remove capability-wide Phase 1 follow-up accounting; validate actual take-up references by the existing item and status rules. Do not ask for dispositions for other records.
- 4.6 tests/govkit/action-intent.test.mjs: One named route test shows and records only an item’s explicit take-up, refuses invalid take-up identities, and proves an ignored open match and an offered follow-up stay unchanged without a Follow-ups read answer. Preserve approval guard and no-build behavior.
- 4.7 tests/govkit/record.test.mjs: Adapt the existing simple and beyond intent form contract for removal of Follow-ups read; keep the rest of the submission gate and legacy readers.
Proof: `node --test --test-name-pattern="Phase 1 records only actual take-ups" tests/govkit/action-intent.test.mjs` exits 0: only the selected take-up is shown and marked taken; skipped items and offers require no answer.
Where: a worker
Profile: executor: stateful approval transaction and refusal paths require one checked fixture.

### 5. Fix follow-up filing and merging
Realizes: Every opportunity to improve is offered as a follow-up
Write: `govkit/bin/lib/follow-up.mjs`, `tests/govkit/follow-up.test.mjs`
Read: `govkit/bin/lib/follow-up-core.mjs`
Verify: command
Actions: none
- 5.1 govkit/bin/lib/follow-up.mjs: Require nonblank why and seen before worker filing, reporting each refusal without discarding valid siblings or task evidence; allow taken as a kept target, preserving its status and item link, owner authority and atomicity. Use only the existing kept-status branch and worker filing loop with their scratch fixture. Locate symbols first, read only matching functions and fixture blocks. Run the named regression red before fixing, then green unchanged. Report missing inputs or nonconvergence rather than repeat discovery.
- 5.2 tests/govkit/follow-up.test.mjs: Exercise the new taken-target and worker-refusal cases using the existing temporary-records fixture.
Proof: `node --test --test-name-pattern="taken target or incomplete worker follow-up" tests/govkit/follow-up.test.mjs` passes: a taken target retains its original disposition, and missing/blank reasons or observations do not file.
Where: a worker
Profile: executor: atomic state transitions and sibling preservation need fixture judgment.

### 6. Slim items and asks while retaining observable proof
Realizes: An approval is a plain summary; The minimum is shown before the approval
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/complete.mjs`
Verify: command
Actions: none
- 6.1 govkit/bin/lib/plan.mjs: Keep old records readable; slim new asks and item validation (`parseItem`, `checkItem`, `planShown`, `askShown`, `intentParts`), and show exclusions with simpler alternatives in the plan ask. Own the pure scenario difference by requirement identity and normalized scenario name and WHEN/THEN (including deleted text) for consumers in the next task. Start with item validation and the simple ask formatter; trace only the checked-to-recorded call chain. Keep comparison pure for later reuse. Locate symbols first, read only matching functions and fixture blocks. Run the named regression red before fixing, then green unchanged. Report missing inputs or nonconvergence rather than repeat discovery.
- 6.2 govkit/bin/lib/action-core.mjs: In `specItem` and `shownBlock`, compose simple asks with only the scenario delta and the item’s scope, observable outcome and approval actions; non-simple intent keeps its concise item block.
- 6.3 govkit/bin/lib/action.mjs: Supply the trusted pre-change requirement baseline to the ask and bind the same checked text to approval.
- 6.4 govkit/bin/lib/record-cmd.mjs: Stop requiring retired headings without erasing old recorded fields; retain Why, You will see and Not included.
- 6.5 tests/govkit/check-route.test.mjs: Adapt the existing checked-to-recorded owner route fixture and add one focused regression for an item without the retired fields, an unchanged scenario omitted from the simple ask, and design scope/outcomes kept in the checked and recorded summary.
- 6.6 tests/govkit/action-intent.test.mjs: Adjust existing item-form and intent assertions to stop requiring the retired heading blocks; keep workflow and approval assertions.
- 6.7 tests/govkit/plan.test.mjs: Align existing formatter/form tests with the stable field contract; the workflow delta regression belongs to the checked-route proof, not a second planned test here.
Proof: `node --test --test-name-pattern="slim item preserves the decision" tests/govkit/check-route.test.mjs` exits 0: the checked and recorded ask match, scope and outcomes survive, and unchanged scenarios do not repeat in the simple ask.
Where: a worker
Profile: executor: checked/recorded equivalence depends on baseline identity and formatter wiring.

### 7. Check only the rows authors must supply
Realizes: An approval is a plain summary; The minimum is shown before the approval; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/items.mjs`
Verify: command
Actions: none
- 7.1 govkit/bin/lib/plan.mjs: In `scenariosOf` and `checkPlan`, use the shared scenario comparison for new authored rows and explicitly separate omitted unchanged scenarios from uncovered changed/deleted scenarios; keep historical rows and full-text acceptance. Locate scenario comparison and coverage checks only; trace stored item base through draft creation and submission. Do not change owner confirmation here.
- 7.2 govkit/bin/lib/plan-state.mjs: Load the pre-change requirements at the stored item base already used for staleness; pass original scenario identity and text through criteria generation and completion instead of recomputing from proposed text alone.
- 7.3 govkit/bin/lib/place-state.mjs: In `draftPlanRun`, seed authored rows for additions, changes and removals only, with a locator to the complete criteria; do not rewrite standing plans.
- 7.4 govkit/bin/lib/inputs.mjs: In `planItemsData`, show the same authored delta and retrievable full criteria to planning and both reviews.
- 7.5 govkit/bin/lib/action.mjs: Supply the same baseline at plan write/check, and expose full review criteria on the local delivery start.
- 7.6 govkit/bin/lib/record-cmd.mjs: Check delta coverage in newly authored tables, preserve explicit legacy rows and refuse a missing baseline rather than dropping an unclassifiable case.
- 7.7 tests/govkit/record.test.mjs: Before the change prove red at plan submission with additions, changed, removed and unchanged cases. Check omitted changed/removed rows and absent base fail, unchanged may be omitted, full legacy rows remain valid. Use only the existing submission fixture.
Proof: `node --test --test-name-pattern="authored scenario coverage" tests/govkit/record.test.mjs` exits 0: delta-only and legacy pass, lost changed or removed rows and missing baseline fail.
Where: a worker
Profile: executor: share one pinned baseline across draft, displayed criteria and validation.

### 8. Keep every criterion at completion
Realizes: An approval is a plain summary; The minimum is shown before the approval; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/complete-core.mjs`, `tests/govkit/complete-merge.test.mjs`
Read: `capabilities/completion.md`, `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/items.mjs`, `govkit/bin/lib/plan-state.mjs`
Verify: command
Actions: none
- 8.1 govkit/bin/lib/complete.mjs: Pass full criteria and pinned old text to both owner-facing confirmation paths and the simple completion path. Read only criteria generation in plan-state and confirmation callers. Run the named completion regression red before changing either confirmation path and green unchanged after.
- 8.2 govkit/bin/lib/complete-core.mjs: Enumerate full criteria including unchanged cases and removed WHEN/THEN text; preserve explicit owner-confirmed rows. For simple work with no table, derive all cases from item and baseline without inventing owner observations. Do not treat absence of a row as proof or lack of requirement change.
- 8.3 tests/govkit/complete-merge.test.mjs: One bounded completion workflow exercises a requirement with unchanged, changed and removed scenarios, verifying retained proof and that owner confirmation includes the removed case and original promised text; exercise the existing simple no-table path with the same fixture facts.
Proof: `node --test --test-name-pattern="completion keeps unchanged and removed scenarios" tests/govkit/complete-merge.test.mjs` exits 0: a retained regression proof is named, the removed case is still confirmable, and the simple no-table path does not lose any criterion.
Where: a worker
Profile: executor: derive old and new criteria consistently through simple and full confirmation.

### 9. Record review exceptions without dropping checks
Realizes: Every opportunity to improve is offered as a follow-up; A plan beyond the simple path is reviewed by a fresh reviewer; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/records-core.mjs`, `tests/govkit/records.test.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/deliver-core.mjs`
Verify: command
Actions: none
- 9.1 govkit/bin/lib/record-cmd.mjs: Validate concise new review drafts through the existing route gate without accepting placeholder verdicts or nonterminal delivery proof. Limit reads to review section selection, submission gate and corresponding fixtures. Use the revised forms; do not re-author them. Locate symbols first, read only matching functions and fixture blocks. Run the named regression red before fixing, then green unchanged. Report missing inputs or nonconvergence rather than repeat discovery.
- 9.2 govkit/bin/lib/records-core.mjs: Preserve verbose historical readers and short correction validation; a present new Judgment must carry a verdict, not merely an optional Improvements block. Retain all due gates and offer-format guidance.
- 9.3 tests/govkit/records.test.mjs: Replace the older essay-heading and conditional-subset fixtures. Add one named form-contract case for short reviews with preserved mechanical fields; a bare offer block, no verdict or nonterminal result does not stand in for completed review.
- 9.4 tests/govkit/record.test.mjs: Update existing review form/gate fixtures where they assume essay sections; retain the submission and route-gate assertions and explicit legacy fixture coverage.
Proof: `node --test --test-name-pattern="exception-only review records" tests/govkit/records.test.mjs` exits 0: both short forms validate, while absent judgment or nonterminal required mechanical evidence does not.
Where: a worker
Profile: executor: distinguish old and new forms without weakening terminal check gates.

### 10. Keep review evidence reachable and file structured review offers
Realizes: Every opportunity to improve is offered as a follow-up; A plan beyond the simple path is reviewed by a fresh reviewer; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/follow-up-core.mjs`, `tests/govkit/hand-packets.test.mjs`
Read: `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/deliver-core.mjs`
Verify: command
Actions: none
- 10.1 govkit/bin/lib/hand.mjs: Pass full criteria to independent delivery review; give fresh plan review full cited sources once, and give delivery or bounded re-review stable locators for already available research. Preserve current independent check and granular failures. Use existing result taking and filing path for an optional review offer. Limit reads to review packet assembly and returned offer parsing/filing. Keep these together to prove exactly-once behavior through the hand boundary. Locate symbols first, read only matching functions and fixture blocks. Run the named regression red before fixing, then green unchanged. Report missing inputs or nonconvergence rather than repeat discovery.
- 10.2 govkit/bin/lib/follow-up-core.mjs: Accept review offers only under the explicitly delimited Judgment Improvements subheading; continue reading worker evidence in What could be improved. Ordinary verdict bullets are never offers.
- 10.3 tests/govkit/hand-packets.test.mjs: One named review hand/return workflow observes retained evidence locators and current results, returns a structured offer alongside ordinary bullets and proves taking the result twice files exactly one follow-up. Preserve fresh plan packet coverage of full sources.
Proof: `node --test --test-name-pattern="review keeps evidence and offers once" tests/govkit/hand-packets.test.mjs` exits 0: the review can fetch the sources, sees independent check results, and only the explicit offer is filed once.
Where: a worker
Profile: executor: exercise packet reachability and idempotent filing with a simulated launcher.

### 11. Verify cumulative limits and rehearse the change
Realizes: Every opportunity to improve is offered as a follow-up; An approval is a plain summary; The minimum is shown before the approval; A plan beyond the simple path is reviewed by a fresh reviewer; The delivery passes only after mechanical checks and review against the plan; An action is shown only what its stage needs
Write: none
Read: `govkit/text-limits.txt`, `govkit/start-limits.txt`, `govkit/standards/live-check.md`, `govkit/docs/placement.md`, `tests/govkit/text-limits.test.mjs`
Verify: structural
Actions: none
- 11.1 (no file): Compare the limit list to the change base and require no raised, added or removed lines. In a disposable Linux repository, run the changed kit with synthetic records and realistic intake/review prompts using `pi -p --mode json --no-session --model deepseek/deepseek-flash:low` (owner approved: "Run the live test with deepseek flash low on pi"). One rehearsal cycle: one intake, one fresh plan review, one delivery review; cap five total real-agent sessions including at most two setup fixes and 8 minutes per session (no CLI dollar-cap flag required on `pi` with `deepseek/deepseek-flash:low`). Count only sessions reaching the decision point; retain failures and report n of m from tool calls and resulting records. Pass: ad-hoc discovery with approval limited to the actual take-up, short review records with usable check references, and a deliberate delivery exception recorded as a finding. An unavailable or incomplete run is not a pass. No new tooling.
Proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits. Record the live observation separately.
Where: a worker
Profile: executor: follow the fixed scratch protocol and report observations, not final approval or policy judgment.

### 12. Fix offered follow-up take-up validation and align in-scope test contracts
Realizes: Every opportunity to improve is offered as a follow-up; An approval is a plain summary; The minimum is shown before the approval; A plan beyond the simple path is reviewed by a fresh reviewer
Write: `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/follow-up-core.mjs`, `govkit/records/items.md`
Verify: command
Actions: none
- 12.1 govkit/bin/lib/record-cmd.mjs: In `analyseItem`, accept both `open` and `offered` follow-ups listed in `Follow-ups taken up` (matching the error message and `action.mjs`'s owner-approved take-up transition) instead of rejecting `offered` via `MOVES.offered`.
- 12.2 tests/govkit/action-corrections.test.mjs: Update line 178 (`intent approved sets taken...`) to reflect strict take-up validation refusing dropped/unknown IDs while keeping the `offered` take-up test at line 194 passing.
- 12.3 tests/govkit/action-intent.test.mjs: Update line 448 (`start planning labels an owner-raised open follow-up...`) to assert owner-first ranking rather than newest-first over owner-first.
- 12.4 tests/govkit/follow-up.test.mjs: Update line 346/355 (`merge refuses...`) to reflect that `taken` is now a valid kept merge target while keeping self-merge, dropped/done/merged target, unmovable source, and no-owner refusals.
- 12.5 tests/govkit/hand-packets.test.mjs: Update the two tests at line 411 (openness `middle` and `low`) to assert the short `plan-review` form (`## Checked`, `## Judgment`, `## Findings`) instead of retired essay headings.
- 12.6 tests/govkit/plan.test.mjs: Fix line 681/685 to assert `'Capability: <name>'` matching `govkit/records/items.md`.
Proof: `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/plan.test.mjs` exits 0 with all 5 test files passing.
Where: a worker
Profile: executor: narrow 1-line validation fix and six targeted test contract updates from delivery review findings 20.1 and 20.2.

### 13. Align remaining suite tests and JS code-limit ratchet
Realizes: Every opportunity to improve is offered as a follow-up; An approval is a plain summary; The delivery passes only after mechanical checks and review against the plan
Write: `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/code-limits.txt`
Read: `tests/govkit/code-boundaries.test.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/place-state.mjs`
Verify: command
Actions: none
- 13.1 tests/govkit/delivery-gates.test.mjs: Update line 107 (`packet: a repeat delivery packet...`) to assert Task 10's stable `records:research.md` locator instead of inlined full cited research text.
- 13.2 tests/govkit/open.test.mjs: Update lines 72/85 and 244/256 to match Task 7's delta scenario table with criteria locator and refusal wording including ` (added)`.
- 13.3 tests/govkit/code-limits.txt: Update the ratcheted line limits for the 11 modified JS modules (`action.mjs`, `complete-core.mjs`, `complete.mjs`, `follow-up-core.mjs`, `follow-up.mjs`, `hand.mjs`, `inputs.mjs`, `plan.mjs`, `record-cmd.mjs`, `records-core.mjs`, `start-inputs.mjs`) to their exact current line counts so `code-boundaries.test.mjs` passes.
Proof: `node --test tests/govkit/delivery-gates.test.mjs tests/govkit/open.test.mjs tests/govkit/code-boundaries.test.mjs` exits 0 with all 3 test files passing.
Where: a worker
Profile: executor: mechanical test alignment and code-limits update from delivery review findings 20.3 and 20.4.
