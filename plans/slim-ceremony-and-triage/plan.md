# Plan: slim-ceremony-and-triage

Items: slim-ceremony-and-triage
Risk: middle: Scoped approval validation is relaxed, so the guard-removal floor applies; existing check and verdict gates remain.
Openness: low: The committed item fixes the outcomes and preserved proof boundary; explicit record links and short findings use existing seams.
Reach: middle: Several adjacent intake, item and review seams change, but execution, proof, merge, path and session mechanics do not.

## Executive summary

- Phase 1 shows and checks follow-ups named by the request or items, with a count and a way to find the rest.
- Owner asks lose the repeated rationale and contribution blocks, not the scope, alternatives, observable outcomes or proof.
- Reviews keep their checks and record a short verdict and exceptions, with independent command results retained separately.
- A duplicate can join a taken follow-up without changing its status; an incomplete worker follow-up is refused with a reason.
- This leaves the backlog commands, change file format, approval gates and planner workflow alone.

## Parts affected

- `govkit/bin/lib/follow-up-core.mjs`: Own the pure selector: exact existing IDs explicitly named in the request, item follow-up references or the intent linkage list; no inference by capability. Read optional improvement bullets within review Judgment without changing worker evidence syntax. · used by: kit intake, approval or review as named
- `govkit/bin/lib/inputs.mjs`: Gather request and item references and pass the selected IDs to the renderer. · used by: kit intake, approval or review as named
- `govkit/bin/lib/start-inputs.mjs`: Show linked open/offered entries and counts for the rest; keep the explicit full/list view and research scoping. · used by: kit intake, approval or review as named
- `govkit/bin/lib/plan-state.mjs`: Use the shared selector for intent ask proposals and keep the Phase 2 plan-approval trace from enumerating the unrelated backlog. · used by: kit intake, approval or review as named
- `govkit/bin/lib/action.mjs`: Use the shared selection when composing and filling the intent approval; preserve the check-before-yes snapshot. Pass the baseline from the trusted default ref at the intent and plan-check edges. · used by: kit intake, approval or review as named
- `govkit/bin/lib/record-cmd.mjs`: Check answers against the same explicit link set, not capability membership. Align new-item validation and plan scenario coverage with the shared contract; accept already-recorded legacy fields and proof rows. Validate concise new review drafts through the existing route gate without accepting placeholder verdicts or nonterminal delivery proof. · used by: kit intake, approval or review as named
- `govkit/cards/planning.md`: Remove whole-backlog triage from the item-shaping step. · used by: kit intake, approval or review as named
- `govkit/rules/follow-ups.md`: Point planning to the linked records and leave others for separate triage. · used by: kit intake, approval or review as named
- `govkit/records/governance-ledger.md`: Within Follow-ups read, distinguish optional explicit request IDs from the disposition answers. · used by: kit intake, approval or review as named
- `tests/govkit/action-intent.test.mjs`: Prove a linked offered entry must be addressed and appears in the ask, while a same-capability neighbor does not block or appear. Exercise checked and recorded slim intent for simple and beyond-simple use; confirm Not included and You will see survive. · used by: focused regression evidence
- `tests/govkit/start-inputs.test.mjs`: Prove linked-only rendering and the correct omitted count, including no-link start. · used by: focused regression evidence
- `govkit/bin/lib/follow-up.mjs`: Require nonblank why and seen before worker filing, reporting each refusal without discarding valid siblings or task evidence; allow taken as a kept target, preserving its status and item link, owner authority and atomicity. · used by: kit intake, approval or review as named
- `tests/govkit/follow-up.test.mjs`: Exercise the new taken-target and worker-refusal cases using the existing temporary-records fixture. · used by: focused regression evidence
- `govkit/bin/lib/plan.mjs`: Stop requiring the retired item headings, keep legacy reads, show only scenario deltas in new simple asks, retain observable item outcomes, show Not included beside simpler alternatives in the plan ask, and use the same baseline comparison for newly generated proof tables. · used by: kit intake, approval or review as named
- `govkit/bin/lib/action-core.mjs`: Feed the intent ask the current baseline and preserve capability, scope, approval actions and recorded summary. · used by: kit intake, approval or review as named
- `govkit/bin/lib/complete-core.mjs`: Use the standing criteria rows when preparing owner observations and completion evidence; preserve the historical all-scenario behavior for older plans. · used by: acceptance and completion
- `govkit/bin/lib/place-state.mjs`: Seed new plan tables with added/changed/removed scenarios or the existing no-requirement-change path, without rewriting standing plans. · used by: kit intake, approval or review as named
- `govkit/records/items.md`: Remove the two essay prompts; retain Why, including a brief reason it is enough where no separate plan approval is due. · used by: kit intake, approval or review as named
- `tests/govkit/plan.test.mjs`: Pin scenario delta selection and required proof rows, including added, changed, removed, unchanged and previously recorded rows. · used by: focused regression evidence
- `govkit/records/plan-ledger.md`: Replace the review essays with Checked, Judgment and Findings; preserve separate mechanical evidence, short correction records and evidence fields. · used by: kit intake, approval or review as named
- `govkit/cards/plan-review.md`: Keep the same review steps and level gates without per-question required prose. · used by: kit intake, approval or review as named
- `govkit/cards/delivery-review.md`: Keep task, scope, approvals, test/document and scenario checks without per-question required prose. · used by: kit intake, approval or review as named
- `govkit/bin/lib/records-core.mjs`: Validate new brief sections; keep legacy full reviews readable and preserve short correction handling. · used by: kit intake, approval or review as named
- `govkit/bin/lib/hand.mjs`: Use one attributable research view per review: retain the full sources for a fresh plan review; use precise fetch locators for already available sources in delivery or bounded re-review; keep current check evidence and access to all failures. · used by: kit intake, approval or review as named
- `govkit/docs/what-every-record-asks.md`: Replace duplicate instructions for changed item, intent and review entries with links to their authoritative templates. · used by: kit intake, approval or review as named
- `tests/govkit/record.test.mjs`: Prove both compact review shapes can be submitted and a missing judgment or pending delivery result cannot pass. · used by: focused regression evidence
- `tests/govkit/hand-packets.test.mjs`: Prove fresh review still receives attributable sources and a delivery or bounded packet keeps usable locators and current independent proof without repeating full reports. · used by: focused regression evidence
- `govkit/text-limits.txt`: Lower changed source and rendered limits to exact bytes; no raised, added or removed entries are planned. · used by: kit intake, approval or review as named
- Evidence read: committed intent and chosen item, duplicate-merge dispositions, requirement and repository map (#317), backlog and boundary map (#318).

## Actions that need a yes

- none: worker and live proof use Linux scratch repositories only; no live data, Windows, other project, installation, or separate publication.

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| govkit/cards/planning.md | remove | Read open and offered follow-ups on every path; take up fitting ones and bundle keep, merge or drop into the Phase 1 ask. | action step | The scoped command provides the links and ask; the backlog has its own triage. |
| govkit/cards/planning.md | add | Use the linked follow-ups. | action step | Names the narrower input for the item-shaping step. |
| govkit/rules/follow-ups.md | remove | Planning reads open follow-ups as possible work, not approved scope. | shared judgment | Phase 1 no longer reads the backlog. |
| govkit/rules/follow-ups.md | remove | Record which are taken up, left or not applicable; one taken up names the item the owner approves, and one left stays open. | shared judgment | The intent template holds the response shape. |
| govkit/rules/follow-ups.md | add | Planning considers linked follow-ups; leave the rest for separate triage. | shared judgment | Guides what planning considers without approving it. |
| govkit/records/governance-ledger.md | remove | Each open follow-up for these capabilities: taken up (by which item), left, or not applicable; plus any offered, duplicate, or obsolete follow-ups to keep, merge, or drop. | record shape | Capability-wide inventory is not approval evidence. |
| govkit/records/governance-ledger.md | add | List request links as `linked: <id>`; answer only linked follow-ups. | record shape | Keeps explicit links durable before approval. |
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
| govkit/records/plan-ledger.md | add | Offer improvements here only when found. | record shape | Retains offers without a mandatory empty essay. |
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
| govkit/records/plan-ledger.md | add | Offer improvements here only when found. | record shape | Retains offers without a mandatory empty essay. |

## Simpler alternatives considered

- Hide the backlog in the start output only: the approval check would still demand unrelated dispositions.
- Put “none” in the old review questions: it would still duplicate the form, with no clearer verdict; keep the checks and collapse just the writing.
- Remove the design and proof fields as well: the owner could no longer see the scope trade-off or how to recognize success.

## Decisions

### Explicit links and short records
- **Choice:** Scope triage by exact follow-up IDs named by the request, the item or an explicit request link recorded under Follow-ups read. Keep linked owner dispositions in the same checked ask; no link means no backlog entry is due. Compare scenario deltas against the trusted requirement baseline used to check the item, by scenario identity and normalized WHEN/THEN; include removals. Keep recorded criteria rows valid for standing plans and leave full requirement text for acceptance unchanged.
- **Why:** The existing records can carry the link, scope and attribution. Short human reviews can point to actual research and machine output without replacing either.
- **Rejected:** Capability-wide or similarity-based backlog selection, deleting proof sections, or migrating prior items and reviews.

## Risks and assumptions

- Assumes: both intent duplicate decisions are already filed; do not repeat them (checked: their records commits precede the intent route)
- Risk: a linked offer disappears or an unrelated entry still blocks → one shared selector and route-level tests with both families present.
- Risk: less prose conceals an unchecked scenario or an invalid delivery → keep all due checks, verdict and findings; preserve current independently checked results, owner confirmation instructions, historical readers and the in-task red-before-green standard. An omitted unchanged scenario does not waive the existing requirement.
- Risk: intertwined text and validators drift → change each boundary with its tests; ratchet bytes without relaxing limits. No extract-first task: policy belongs in the existing pure owners and validation/template code should shrink rather than grow; keep the queued module splits out.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | Something is noticed | A separate problem is offered, with a warning when a similar one exists. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | The agent is asked | Complete improvement suggestions are offered without adopting them. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | A worker's follow-up omits why or what was seen | An incomplete worker suggestion is reported and is not filed. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | The owner decides | Only agreed offers are kept; owner-raised entries keep their mark. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | New work is planned | Only linked follow-ups need a decision; other open entries are counted. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | A follow-up is taken up | An approved item is named by each follow-up it takes up. | proof |
| slim-ceremony-and-triage | Every opportunity to improve is offered as a follow-up | A follow-up is merged into another | A duplicate points to the kept entry, which remains taken and retains its item link. | proof |
| slim-ceremony-and-triage | An approval is a plain summary | An intent to approve | The brief intent still says why, what changes, what is out and what yes does. | owner |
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
| slim-ceremony-and-triage | An action is shown only what its stage needs | Follow-ups of other capabilities | Only directly linked entries are shown; a count and fetch route remain. | proof |
| slim-ceremony-and-triage | An action is shown only what its stage needs | Research of other work | The research relevant to this work is available without printing unrelated entries. | proof |
| slim-ceremony-and-triage | An action is shown only what its stage needs | An input the stage does not read | Inputs not read at this stage are represented by one short line. | proof |

## Not included

- The queued single change artifact, mechanical gates, and single-session/planner execution changes.
- New periodic triage commands, automatic in-place selection, owner waivers, historical record rewrites, or new approval or reviewer rules.
- A different testing rule, check lane, proof contract or release trial.

## Research relied on

- #317: current requirement, template and command boundaries for the chosen item.
- #318: linked follow-up intake and boundaries with queued work.

## Tasks

### Tests


- `tests/govkit/action-intent.test.mjs`: Prove a linked offered entry must be addressed and appears in the ask, while a same-capability neighbor does not block or appear. · a capability match could hide an unrelated scope requirement · pure renderer plus a minimal real intent lifecycle for scope, ask and validation · task 1.

- `tests/govkit/start-inputs.test.mjs`: Prove linked-only rendering and the correct omitted count, including no-link start. · a capability match could hide an unrelated scope requirement · pure renderer plus a minimal real intent lifecycle for scope, ask and validation · task 1.

- `tests/govkit/follow-up.test.mjs`: Exercise the new taken-target and worker-refusal cases using the existing temporary-records fixture. · a write could lose the taken item link or file placeholders · existing scratch records fixture, the smallest faithful stateful boundary · task 2.

- `tests/govkit/plan.test.mjs`: Pin scenario delta selection and required proof rows, including added, changed, removed, unchanged and previously recorded rows. · the simpler ask could drop a decision, or a delta could omit promised proof · pure baseline comparison plus the existing checked/recorded intent lifecycle · task 3.

- `tests/govkit/action-intent.test.mjs`: Exercise checked and recorded slim intent for simple and beyond-simple use; confirm Not included and You will see survive. · the simpler ask could drop a decision, or a delta could omit promised proof · pure baseline comparison plus the existing checked/recorded intent lifecycle · task 3.

- `tests/govkit/record.test.mjs`: Prove both compact review shapes can be submitted and a missing judgment or pending delivery result cannot pass. · a shorter entry could let a missing verdict, stale proof or absent authority through · existing record and worker-packet fixtures at the owned workflow edges · task 4.

- `tests/govkit/hand-packets.test.mjs`: Prove fresh review still receives attributable sources and a delivery or bounded packet keeps usable locators and current independent proof without repeating full reports. · a shorter entry could let a missing verdict, stale proof or absent authority through · existing record and worker-packet fixtures at the owned workflow edges · task 4.

- Each planned regression is made red in its own task before the fix, then run green unchanged. Existing checks prove unchanged scenarios; the live observation below checks actual agent decisions, not wording.

### Documentation


- `govkit/cards/planning.md` · kit planner or record author · user guidance · Remove whole-backlog triage from the item-shaping step. · task 1.

- `govkit/rules/follow-ups.md` · kit planner or record author · user guidance · Point planning to the linked records and leave others for separate triage. · task 1.

- `govkit/records/governance-ledger.md` · kit planner or record author · user guidance · Within Follow-ups read, distinguish optional explicit request IDs from the disposition answers. · task 1.

- `govkit/records/items.md` · kit planner or record author · user guidance · Remove the two essay prompts; retain Why, including a brief reason it is enough where no separate plan approval is due. · task 3.

- `govkit/records/plan-ledger.md` · kit reviewer or planner · user guidance · Replace the review essays with Checked, Judgment and Findings; preserve separate mechanical evidence, short correction records and evidence fields. · task 4.

- `govkit/cards/plan-review.md` · kit reviewer or planner · user guidance · Keep the same review steps and level gates without per-question required prose. · task 4.

- `govkit/cards/delivery-review.md` · kit reviewer or planner · user guidance · Keep task, scope, approvals, test/document and scenario checks without per-question required prose. · task 4.

- `govkit/docs/what-every-record-asks.md` · kit planner or record author · user guidance · Replace duplicate instructions for changed item, intent and review entries with links to their authoritative templates. · task 4.


### 1. Scope Phase 1 to explicit follow-up links
Realizes: Every opportunity to improve is offered as a follow-up; An action is shown only what its stage needs
Write: `govkit/bin/lib/follow-up-core.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/start-inputs.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/cards/planning.md`, `govkit/rules/follow-ups.md`, `govkit/records/governance-ledger.md`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/follow-up-state.mjs`
Verify: command
Actions: none

- 1.1 govkit/bin/lib/follow-up-core.mjs: Own the pure selector: exact existing IDs explicitly named in the request, item follow-up references or the intent linkage list; no inference by capability.

- 1.2 govkit/bin/lib/inputs.mjs: Gather request and item references and pass the selected IDs to the renderer.

- 1.3 govkit/bin/lib/start-inputs.mjs: Show linked open/offered entries and counts for the rest; keep the explicit full/list view and research scoping.

- 1.4 govkit/bin/lib/plan-state.mjs: Use the shared selector for intent ask proposals and keep the Phase 2 plan-approval trace from enumerating the unrelated backlog.

- 1.5 govkit/bin/lib/action.mjs: Use the shared selection when composing and filling the intent approval; preserve the check-before-yes snapshot.

- 1.6 govkit/bin/lib/record-cmd.mjs: Check answers against the same explicit link set, not capability membership.

- 1.7 govkit/cards/planning.md: Remove whole-backlog triage from the item-shaping step.

- 1.8 govkit/rules/follow-ups.md: Point planning to the linked records and leave others for separate triage.

- 1.9 govkit/records/governance-ledger.md: Within Follow-ups read, distinguish optional explicit request IDs from the disposition answers.

- 1.10 tests/govkit/action-intent.test.mjs: Prove a linked offered entry must be addressed and appears in the ask, while a same-capability neighbor does not block or appear.

- 1.11 tests/govkit/start-inputs.test.mjs: Prove linked-only rendering and the correct omitted count, including no-link start.

Proof: `node --test --test-name-pattern="Phase 1 checks only linked follow-ups" tests/govkit/action-intent.test.mjs` passes and exercises start, checked ask and real approval validation in a scratch repository.
Where: a worker
Profile: strong-architect: judgment across the record, wording or verification boundary.


### 2. Fix follow-up filing and merging
Realizes: Every opportunity to improve is offered as a follow-up
Write: `govkit/bin/lib/follow-up.mjs`, `tests/govkit/follow-up.test.mjs`
Read: `govkit/bin/lib/follow-up-core.mjs`
Verify: command
Actions: none

- 2.1 govkit/bin/lib/follow-up.mjs: Require nonblank why and seen before worker filing, reporting each refusal without discarding valid siblings or task evidence; allow taken as a kept target, preserving its status and item link, owner authority and atomicity.

- 2.2 tests/govkit/follow-up.test.mjs: Exercise the new taken-target and worker-refusal cases using the existing temporary-records fixture.

Proof: `node --test --test-name-pattern="taken target or incomplete worker follow-up" tests/govkit/follow-up.test.mjs` passes: a taken target retains its original disposition, and missing/blank reasons or observations do not file.
Where: a worker
Profile: executor: focused stateful boundary with one command-run proof.


### 3. Slim items and asks while retaining observable proof
Realizes: An approval is a plain summary; The minimum is shown before the approval
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/complete-core.mjs`, `govkit/records/items.md`, `tests/govkit/plan.test.mjs`, `tests/govkit/action-intent.test.mjs`
Read: `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/complete.mjs`
Verify: command
Actions: none

- 3.1 govkit/bin/lib/plan.mjs: Stop requiring the retired item headings, keep legacy reads, show only scenario deltas in new simple asks, retain observable item outcomes, show Not included beside simpler alternatives in the plan ask, and use the same baseline comparison for newly generated proof tables.

- 3.2 govkit/bin/lib/action-core.mjs: Feed the intent ask the current baseline and preserve capability, scope, approval actions and recorded summary.

- 3.3 govkit/bin/lib/action.mjs: Pass the baseline from the trusted default ref at the intent and plan-check edges.

- 3.4 govkit/bin/lib/place-state.mjs: Seed new plan tables with added/changed/removed scenarios or the existing no-requirement-change path, without rewriting standing plans.

- 3.5 govkit/bin/lib/record-cmd.mjs: Align new-item validation and plan scenario coverage with the shared contract; accept already-recorded legacy fields and proof rows.

- 3.6 govkit/bin/lib/complete-core.mjs: Use the approved criteria rows for owner observations and completion evidence without summoning unchanged rows; preserve historical completion behavior.
- 3.7 govkit/records/items.md: Remove the two essay prompts; retain Why, including a brief reason it is enough where no separate plan approval is due.

- 3.8 tests/govkit/plan.test.mjs: Pin scenario delta selection and required proof rows, including added, changed, removed, unchanged and previously recorded rows.

- 3.9 tests/govkit/action-intent.test.mjs: Exercise checked and recorded slim intent for simple and beyond-simple use; confirm Not included and You will see survive.

Proof: `node --test --test-name-pattern="slim item preserves the decision" tests/govkit/action-intent.test.mjs` passes: slim draft is accepted and checked ask equals the recorded ask with scope and observable outcomes intact. The companion comparison check covers the plan ask and criteria, including exclusions, simpler alternatives and carried-forward owner observations.
Where: a worker
Profile: strong-architect: judgment across the record, wording or verification boundary.


### 4. Record review exceptions without dropping checks
Realizes: Every opportunity to improve is offered as a follow-up; A plan beyond the simple path is reviewed by a fresh reviewer; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/records/plan-ledger.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/follow-up-core.mjs`, `govkit/docs/what-every-record-asks.md`, `tests/govkit/record.test.mjs`, `tests/govkit/hand-packets.test.mjs`
Read: `govkit/bin/lib/record-core.mjs`, `govkit/bin/lib/deliver-core.mjs`
Verify: command
Actions: none

- 4.1 govkit/records/plan-ledger.md: Replace the review essays with Checked, Judgment and Findings; preserve separate mechanical evidence, short correction records and evidence fields.

- 4.2 govkit/cards/plan-review.md: Keep the same review steps and level gates without per-question required prose.

- 4.3 govkit/cards/delivery-review.md: Keep task, scope, approvals, test/document and scenario checks without per-question required prose.

- 4.4 govkit/bin/lib/record-cmd.mjs: Validate concise new review drafts through the existing route gate without accepting placeholder verdicts or nonterminal delivery proof.

- 4.5 govkit/bin/lib/records-core.mjs: Validate new brief sections; keep legacy full reviews readable and preserve short correction handling.

- 4.6 govkit/bin/lib/hand.mjs: Use one attributable research view per review: retain the full sources for a fresh plan review; use precise fetch locators for already available sources in delivery or bounded re-review; keep current check evidence and access to all failures.

- 4.7 govkit/bin/lib/follow-up-core.mjs: Read optional improvement bullets within review Judgment without changing worker evidence syntax.

- 4.8 govkit/docs/what-every-record-asks.md: Replace duplicate instructions for changed item, intent and review entries with links to their authoritative templates.

- 4.9 tests/govkit/record.test.mjs: Prove both compact review shapes can be submitted and a missing judgment or pending delivery result cannot pass.

- 4.10 tests/govkit/hand-packets.test.mjs: Prove fresh review still receives attributable sources and a delivery or bounded packet keeps usable locators and current independent proof without repeating full reports.

Proof: `node --test --test-name-pattern="exception-only review records" tests/govkit/record.test.mjs` passes for both review kinds and refuses an incomplete judgment or nonterminal mechanical result.
Where: a worker
Profile: strong-architect: judgment across the record, wording or verification boundary.


### 5. Ratchet kit text and check the change in use
Realizes: Every opportunity to improve is offered as a follow-up; An approval is a plain summary; The minimum is shown before the approval; A plan beyond the simple path is reviewed by a fresh reviewer; The delivery passes only after mechanical checks and review against the plan; An action is shown only what its stage needs
Write: `govkit/text-limits.txt`
Read: `govkit/standards/live-check.md`, `govkit/docs/placement.md`
Verify: structural
Actions: none

- 5.1 govkit/text-limits.txt: Lower changed source and rendered limits to exact bytes; no raised, added or removed entries are planned.

- 5.2 (no file): In a disposable Linux repository, run the changed kit with synthetic records and realistic intake/review prompts. One rehearsal cycle: one intake, one fresh plan review, one delivery review; cap five total real-agent sessions including at most two setup fixes, $2 total, 8 minutes per session. Count only sessions reaching the decision point; retain failures and report n of m from tool calls and resulting records. Pass: linked-only approval, short review records with usable check references, and a deliberate delivery exception recorded as a finding. An unavailable or incomplete run is not a pass.

Proof: `node govkit/bin/text-limits.mjs` reports exact matching file and rendered limits, without increases, new entries or removals relative to baseline. Record the separate live observation in task evidence.
Where: a worker
Profile: strong-architect: judgment across the record, wording or verification boundary.
