# Restructure R3: `archive-change` split, and three rules

The restructure of `change.complete` on the owner's feedback of 2026-11-10 (Plan Review, "Owner feedback FB1"; mapping departure D7). It was done by a distiller work session (R3, Claude Fable 5.2 medium, 2026-11-10) of change `draft-complete-workflow`. It changes layout only: no duty, condition, limit, exception or order of the action changed its words.

Change Review's FB1-CR1 found that R3 had left two clauses of the paragraph "For an archived change: …" on one step each, where that paragraph had governed the whole old step. On the owner's decision of 2026-11-10 the orchestrator applied the plan's exact correction: the paragraph is now the rule `recovery.archived-change`, whole, and each of the three steps cites it. FB1-CR2 relabelled the `integration-check` Definition. This file describes the corrected text.

This file lists every clause of the old `change.complete` text that no longer appears word for word, and every new clause. Each has a counterpart and one class. A reader who wants to know whether the meaning moved needs to read only these lines.

## How the clauses were compared

As design D4 of the change says ("Restructure on owner feedback (R3)", the conservation check):

- **Old text:** `change.complete` in `drafts/complete.md` at commit `ca511dbf`, from its heading to `# Information`.
- **New text:** the same span at the corrected commit. It now includes the `# Rules` section, so the three rules are compared too.
- **Clauses:** per line, a leading list number or dash and a field label are dropped. The line is split at `; `, and at a `.` or `:` followed by a space and a capital letter, a backtick, `*` or `(`. Whitespace is collapsed and trailing `.;:,` trimmed.
- **Comparison:** as multisets. A clause that is repeated counts once per copy.

The old text has 219 clauses and the new text 286. Seven old clauses no longer appear word for word, and 74 clauses are new. The other 212 are unchanged, wherever they now sit. The correction removed entries N2 to N7, N16 and N27 and added O7 and N60 to N82.

## Classes

- **a, layout line:** a step header, a field line, or a citation of a rule.
- **b, reference:** a reference rewritten to name the step or rule that now holds its text.
- **c, provenance:** the Notes, the opening paragraph, or a rule's Intent or Kit source.

| | a | b | c | Total |
|---|---|---|---|---|
| Old clauses gone | 2 | 3 | 2 | 7 |
| New clauses | 46 | 3 | 25 | 74 |

One entry needs a reviewer's eye: **O7 and N78 (class b).** In the paragraph "For an archived change: …", "apply only what remains of the above" meant the one old step's text. In the rule it reads "apply only what remains of the citing step's work". Each of the three steps cites the rule, so together they cover what the one clause covered. The paragraph's other three clauses appear word for word in the rule.

The opening paragraph of `drafts/complete.md` is outside the compared span. Its one changed sentence is class c: "No rule, fact or profile is drafted: …" now says that three rules are drafted by this restructure and its correction, and that no other rule, fact or profile is. The `integration-check` item's Definition, also outside the span, now names `links-and-integration-check` (FB1-CR2).

## Where the old step's text went

The old `archive-change` had twelve sentences. None was split inside a clause.

| Old text | Now in |
|---|---|
| Header sentence: "Archive the change exactly as the guards qualified it, and prove the result." | `archive-change`, header, unchanged |
| "Before the archive, resolve a problem without the owner … a repeated practice archive." | `recovery.mechanical-resolution`, Statement, first paragraph |
| "The classifier only classifies; it never authorizes a merge, and no other merge is added." | `recovery.mechanical-resolution`, Statement, second paragraph |
| "Call `openspec-archive` once, … or retry with broader flags." | `archive-change` |
| "Immediately after the archive succeeds, … compare the real specs with the practice archive's saved result." | `archive-change` |
| "On a divergence, record the paths … must both pass." | `recovery.spec-restoration`, Statement, first paragraph |
| "A divergence is never called a formatting failure." | `recovery.spec-restoration`, Statement, second paragraph |
| "Only after a passing comparison: verify …; disposition every warning …; apply the plan's exact normalization …" (first three clauses) | `archive-change` |
| "apply only the precomputed link rewrites …; apply the formatting corrections …; run strict validation … against the default branch." (last three clauses) | `links-and-integration-check` (O1, N19) |
| "If the default branch moved and a conflict appears, … verified as before the archive." | `links-and-integration-check` (O2, N20) |
| "Then run `integration-check` …", "The check covers everything …", "Every run must pass on its own; …" | `links-and-integration-check`, whole and word for word |
| "For an archived change: never archive again or unarchive" | `recovery.archived-change`, Statement, cited by the three steps |
| "apply only what remains of the above, … unless the owner asks" | `recovery.archived-change`, Statement (O7, N78) |
| "never implement the correction of a failed check here, which is change.execute's, reviewed by review.delivery" | `recovery.archived-change`, Statement |
| "never edit acceptance or review records" | `recovery.archived-change`, Statement |

When each rule applies, and how often, stays in the steps:

- **Before the archive, at most once:** `resolve-before-archive`'s header says "Before the archive", and its `Mutates` keeps "at most one default update before the archive and one after it". The rule's own text also says both.
- **Immediately after the archive, before any correction, link rewrite or record:** `archive-change` keeps that sentence, and cites `recovery.spec-restoration` straight after it.
- **One default update after the archive:** `links-and-integration-check` keeps "take one default update at this stage".

`Ref`, `Mutates` and `Blocked if`: every entry of the old step is on the step it applies to. An entry that applies to more than one step is repeated in each. Every step keeps the three rules the old step cited. No entry was dropped or reworded.

## Old clauses that no longer appear word for word

| # | Old clause | Class | Counterpart |
|---|---|---|---|
| O1 | apply only the precomputed link rewrites and verify the inventory from the archived locations, with incoming links and executable dependencies on durable sources | b | new: "Only after `archive-change`'s passing comparison: apply only the precomputed link rewrites …" in `links-and-integration-check`. The sentence's opening words went with its first clause to `archive-change`; here they are kept and name the step that holds the comparison |
| O2 | when it is mechanical and the accepted truth is unaffected, take one default update at this stage, verified as before the archive | b | new: the same clause ending "verified as `recovery.mechanical-resolution` requires", in `links-and-integration-check`. The verification it referred to is now the rule's |
| O3 | rules `recovery.bounded`, `planning.protected-meaning`, `owner.authority` | a | new: the `Ref` rule lists of the three steps, each with these three rules and the rule it cites |
| O4 | helpers `openspec-archive`, `openspec-archive-rehearsal`, `integration-check` | a | new: the `Ref` helper lists of the three steps, each with the helpers its text calls |
| O5 | Like every action, change.complete runs its whole procedure on re-entry: there is no resume point, each step confirms what stands and remakes what an open item touches, and for a change already archived on its own branch the archived state is a scope condition on `ready-to-archive` and `archive-change` | c | new: the same Notes sentence, naming the three steps for the archived-change scope |
| O6 | The card's two steps are four (departure D1): the observe step `ready-to-archive` and the act step `archive-change` carry the kit's guards, practice archive, archive and proof, which need the agent's judgment and change the working tree before the route's commit (schema §1, §3) | c | new: the same Notes sentence, "six (departures D1 and D7)", naming the three act steps |
| O7 | apply only what remains of the above, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks | b | new: N78, the same clause in `recovery.archived-change`'s Statement with "the above" rewritten as "the citing step's work". The clause closed the one step `archive-change`, so "the above" was that step's text; the rule is cited by each of the three steps that replace it, so it now names the citing step's |

## New clauses

| # | New clause | Class | Counterpart |
|---|---|---|---|
| N1 | act `resolve-before-archive` · Before the archive, resolve a problem only as `recovery.mechanical-resolution` allows | a | none: the new step's header line; its sentence cites the rule (the citation stands where the rule's text was) |
| N8 | helpers `openspec-archive-rehearsal`, `integration-check` | a | old: the `Ref` helper list; `resolve-before-archive`'s |
| N9 | helpers `openspec-archive-rehearsal`, `integration-check` | a | old: the `Ref` helper list; `links-and-integration-check`'s |
| N10 | the formatting corrections proved mechanical | a | old: the same `Mutates` entry; it applies to `resolve-before-archive` and `links-and-integration-check` and is repeated in each |
| N11 | at most one default update before the archive and one after it | a | old: the same `Mutates` entry; it applies to `resolve-before-archive` and `links-and-integration-check` and is repeated in each |
| N12 | a conflict or failed proof involving the default branch that is not mechanical | a | old: the same `Blocked if` entry; it applies to `resolve-before-archive` and `links-and-integration-check` and is repeated in each |
| N13 | a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here | a | old: the same `Blocked if` entry; it applies to the three steps and is repeated in each |
| N14 | a resolution that would change accepted requirements, behaviour, design, policies or workflow rules, which is never applied here | a | old: the same `Blocked if` entry; it applies to the three steps and is repeated in each |
| N15 | On a divergence, restore as `recovery.spec-restoration` requires | a | none: the citation of `recovery.spec-restoration`, where its text was in `archive-change` |
| N17 | helpers `openspec-archive`, `openspec-archive-rehearsal` | a | old: the `Ref` helper list; `archive-change`'s |
| N18 | act `links-and-integration-check` · Apply the link rewrites, check the archived result and run the pre-integration check on the tree integration will produce | a | none: the new step's header line |
| N19 | Only after `archive-change`'s passing comparison: apply only the precomputed link rewrites and verify the inventory from the archived locations, with incoming links and executable dependencies on durable sources | b | old: "apply only the precomputed link rewrites …" (first table) |
| N20 | when it is mechanical and the accepted truth is unaffected, take one default update at this stage, verified as `recovery.mechanical-resolution` requires | b | old: the same clause ending "verified as before the archive" (first table) |
| N21 | `resolve-before-archive` | a | none: a "Decided by" line of the `archived` route |
| N22 | `resolve-before-archive` | a | none: a "Decided by" line of the `blocked` route |
| N23 | `links-and-integration-check` | a | none: a "Decided by" line of the `archived` route |
| N24 | `links-and-integration-check` | a | none: a "Decided by" line of the `blocked` route |
| N25 | Like every action, change.complete runs its whole procedure on re-entry: there is no resume point, each step confirms what stands and remakes what an open item touches, and for a change already archived on its own branch the archived state is a scope condition on `ready-to-archive`, `resolve-before-archive`, `archive-change` and `links-and-integration-check` | c | old: the same Notes sentence (first table) |
| N26 | The card's two steps are six (departures D1 and D7): the observe step `ready-to-archive` and the act steps `resolve-before-archive`, `archive-change` and `links-and-integration-check` carry the kit's guards, practice archive, archive and proof, which need the agent's judgment and change the working tree before the route's commit (schema §1, §3) | c | old: the same Notes sentence (first table) |
| N28 | `conversion/complete/restructure.md`) | c | none: Notes, the end of the restructure's record |
| N29 | `conversion/complete/restructure.md`) | c | none: Kit source of `recovery.mechanical-resolution` |
| N30 | `conversion/complete/restructure.md`) | c | none: Kit source of `recovery.spec-restoration` |
| N31 | # Rules | a | none: the new section heading |
| N32 | ## recovery.mechanical-resolution · Mechanical resolution | a | none: the rule's heading |
| N33 | **Status:** | a | none: a field line of `recovery.mechanical-resolution` |
| N34 | **Status:** | a | none: a field line of `recovery.spec-restoration` |
| N35 | draft | a | none: a field line of `recovery.mechanical-resolution` |
| N36 | draft | a | none: a field line of `recovery.spec-restoration` |
| N37 | **Applies:** | a | none: a field line of `recovery.mechanical-resolution` |
| N38 | **Applies:** | a | none: a field line of `recovery.spec-restoration` |
| N39 | pasted | a | none: a field line of `recovery.mechanical-resolution` |
| N40 | pasted | a | none: a field line of `recovery.spec-restoration` |
| N41 | **Intent:** | a | none: a field line of `recovery.mechanical-resolution` |
| N42 | **Intent:** | a | none: a field line of `recovery.spec-restoration` |
| N43 | Encourage: a problem is resolved without the owner only when a script proves it mechanical, with the class, the exact differences and the verification recorded | c | none: the rule's Intent; it says only what the Statement says |
| N44 | Prevent: a rebase, a merge taken on the classifier's authority, or any other merge | c | none: the rule's Intent; it says only what the Statement says |
| N45 | **Statement:** | a | none: a field line of `recovery.mechanical-resolution` |
| N46 | **Statement:** | a | none: a field line of `recovery.spec-restoration` |
| N47 | **Kit source:** | a | none: a field line of `recovery.mechanical-resolution` |
| N48 | **Kit source:** | a | none: a field line of `recovery.spec-restoration` |
| N49 | `conversion/complete/distillation.md` G4 (R65, R66d, R66k, R92, R96, R200, R213) | c | none: the rule's Kit source |
| N50 | `conversion/complete/catalogue-additions.md` `rule:recovery.mechanical-resolution` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day) | c | none: the rule's Kit source |
| N51 | The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `drafts/complete.mapping.md` | c | none: the rule's Kit source |
| N52 | The Statement is text that `change.complete` › `archive-change` carried before the restructure, moved word for word and split into two paragraphs at a sentence boundary (departure D7 of `drafts/complete.mapping.md` | c | none: the rule's Kit source |
| N53 | Cited by `change.complete` (`resolve-before-archive`, and `links-and-integration-check` for the verification of the one default update after the archive) | c | none: the rule's Kit source |
| N54 | ## recovery.spec-restoration · Spec restoration | a | none: the rule's heading |
| N55 | Encourage: a divergence is recorded and restored in the same run from the regenerated specs, with both comparisons passing | c | none: the rule's Intent; it says only what the Statement says |
| N56 | Prevent: an edit to a requirement's meaning or to another path, or a divergence called a formatting failure | c | none: the rule's Intent; it says only what the Statement says |
| N57 | `conversion/complete/distillation.md` G4 (R68b, R95, R114, R115, R116) | c | none: the rule's Kit source |
| N58 | `conversion/complete/catalogue-additions.md` `rule:recovery.spec-restoration` (new, restructure R3 of change `draft-complete-workflow`, 2026-11-10, on the owner's feedback of that day) | c | none: the rule's Kit source |
| N59 | Cited by `change.complete` (`archive-change`) | c | none: the rule's Kit source |
| N60 | For an archived change, as `recovery.archived-change` requires | a | none: the citation of `recovery.archived-change` in `resolve-before-archive`, where the paragraph "For an archived change: …" was (correction FB1-CR1) |
| N61 | For an archived change, as `recovery.archived-change` requires | a | none: the citation of `recovery.archived-change` in `archive-change`, where the paragraph closed the old step |
| N62 | For an archived change, as `recovery.archived-change` requires | a | none: the citation of `recovery.archived-change` in `links-and-integration-check` |
| N63 | rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority` | a | old: the `Ref` rule list; `resolve-before-archive`'s, with the two rules it cites |
| N64 | rules `recovery.mechanical-resolution`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority` | a | old: the `Ref` rule list; `links-and-integration-check`'s, with the two rules it cites |
| N65 | rules `recovery.spec-restoration`, `recovery.archived-change`, `recovery.bounded`, `planning.protected-meaning`, `owner.authority` | a | old: the `Ref` rule list; `archive-change`'s, with the two rules it cites |
| N66 | The three act steps and the three `pasted` rules they cite, `recovery.mechanical-resolution`, `recovery.spec-restoration` and `recovery.archived-change`, are the restructure R3 of 2026-11-10 on the owner's feedback, with its correction of the same day: layout only, every clause kept word for word (D7 | c | none: Notes, the restructure's record, naming the three rules |
| N67 | `conversion/complete/restructure.md`) | c | none: Kit source of `recovery.archived-change` |
| N68 | **Status:** | a | a field line of `recovery.archived-change` |
| N69 | draft | a | a field line of `recovery.archived-change` |
| N70 | **Applies:** | a | a field line of `recovery.archived-change` |
| N71 | pasted | a | a field line of `recovery.archived-change` |
| N72 | **Intent:** | a | a field line of `recovery.archived-change` |
| N73 | **Statement:** | a | a field line of `recovery.archived-change` |
| N74 | **Kit source:** | a | a field line of `recovery.archived-change` |
| N75 | ## recovery.archived-change · Archived change | a | none: the rule's heading |
| N76 | Encourage: for an archived change, a step applies only what remains of its work, or the owner's exact resolution recorded with the owner's words | c | none: the rule's Intent; it says only what the Statement says |
| N77 | Prevent: archiving again or unarchiving, implementing the correction of a failed check, or editing acceptance or review records | c | none: the rule's Intent; it says only what the Statement says |
| N78 | apply only what remains of the citing step's work, or the exact resolution the owner granted at the acceptance stop, and only it, recorded with the owner's words, which is not a review pass, leaves the delivery commit unchanged and does not reopen acceptance unless the owner asks | b | old: O7, the same clause with "the above" |
| N79 | `conversion/complete/distillation.md` G4 (R105c, R113, R118, R217b) | c | none: the rule's Kit source |
| N80 | `conversion/complete/catalogue-additions.md` `rule:recovery.archived-change` (new, correction FB1-CR1 of change `draft-complete-workflow`, 2026-11-10, on the owner's decision of that day) | c | none: the rule's Kit source |
| N81 | The Statement is the paragraph that closed `change.complete` › `archive-change` before the restructure, moved whole and word for word, with "the above" rewritten as "the citing step's work" (departure D7 of `drafts/complete.mapping.md` | c | none: the rule's Kit source |
| N82 | Cited by `change.complete` (`resolve-before-archive`, `archive-change` and `links-and-integration-check`) | c | none: the rule's Kit source |

## Procedure words per step

Counted as the orchestrator's feedback counted them: the words of every line of the step, its header and field lines included. "Body" is the step's text after its header line.

| Step | Before | After | Body before | Body after | Blocked if before | Blocked if after |
|---|---|---|---|---|---|---|
| `owner-acceptance` | 627 | 627 | 537 | 537 | — | — |
| `ready-to-archive` | 712 | 712 | 497 | 497 | 167 | 167 |
| `resolve-before-archive` | — | 85 | — | 7 | — | 34 |
| `archive-change` | 825 | 254 | 608 | 135 | 153 | 75 |
| `links-and-integration-check` | — | 350 | — | 194 | — | 99 |
| `record-completion` | 326 | 326 | 271 | 271 | — | — |
| **Average per step** | **622** (4 steps) | **392** (6 steps) | | | | |

The three steps that replace `archive-change` hold 689 words where it held 825. Of the old step's words, 304 moved into the rules. The 168 added are the two new header lines, the citations of the rules (one of `recovery.archived-change` in each step), and the two further sets of `Ref`, `Mutates` and `Blocked if` lines with their repeated entries.

The three rules' Statements hold 144 words (`recovery.mechanical-resolution`), 84 words (`recovery.spec-restoration`) and 78 words (`recovery.archived-change`). All are `Applies: pasted`, so a card shows a rule in full under each step that cites it. An agent reading `resolve-before-archive` or `links-and-integration-check` therefore still reads the first rule, one reading `archive-change` the second, and one reading any of the three the third.

## Not placed

Nothing was left in the old step for want of a place. R3 left one label outside the compared span out of date, because it could not change it: the `integration-check` item's Definition said the last check is called "from `archive-change`". The correction FB1-CR2 relabelled it `links-and-integration-check`.

## Paragraph layout (FB2, 2026-11-10)

On the owner's feedback of 2026-11-10 that `owner-acceptance` and `ready-to-archive` were long unbroken paragraphs, the change's plan wrote a layout as exact text, which the orchestrator applied (`openspec/changes/draft-complete-workflow/findings.md`, "Owner feedback FB2"). It changes layout only. No sentence is added, removed, reworded or moved to another step, and the clause comparison above still describes the text.

- **Steps.** In `owner-acceptance`, `ready-to-archive` and `links-and-integration-check`, each paragraph is its own line that opens with a bold lead phrase and a colon. Every line of these steps' text but the last, the header line included, ends with a backslash, Markdown's line break: the drafts viewer and Markdown previews join plain lines into one block, and the break keeps the paragraphs apart there. The paragraphs are not list items, so they do not look like the step's parts (`Options`, `Ref`, `Blocked if` and the rest), which are (FB3, the owner's feedback of 2026-11-10; FB2 had made them list items). `owner-acceptance` keeps its first sentence, the card's own, as an opening line without a lead.
  - New leads: `owner-acceptance` What to read, The review as it stands, Presenting the items, One result per item, Earlier acceptance, The owner's answer, Last item of a sequence, Derived statuses, The sequence, Routed owner questions, The acceptance entry; `ready-to-archive` Spec retirement, notes and warnings, Link resolution and rewrites, Incoming links, After a recorded stop; `links-and-integration-check` After the comparison, A moved default branch, The pre-integration check, Already archived.
  - Leads the text already had, now bold: The review and the tasks, The specs, The links, The practice archive, Drift.
- **Rules.** Each Statement paragraph opens with a bold lead phrase and a full stop, as the schema's Statement style asks: Mechanical only, The classifier (`recovery.mechanical-resolution`); Restore in the same run, Not a formatting failure (`recovery.spec-restoration`); Archived change limits (`recovery.archived-change`). The two conditions of `recovery.mechanical-resolution`'s first sentence and the four clauses of `recovery.archived-change` are list items, split at their semicolons.
- **Kept whole.** The owner's sentences of 2026-10-25 are one paragraph ("Derived statuses"), and the Q8 sentences one ("The pre-integration check"). A paragraph that opens with a condition keeps every clause the condition governs ("After the comparison"; the list items of the two rules stay under their opening sentence). `archive-change`, `resolve-before-archive`, `record-completion` and the `Blocked if` parts are unchanged.
- **Checked against the kit source.** Each lead and split point was compared with the complete ledger rows its paragraph carries (`openspec/changes/draft-complete-workflow/plan-review.md`, "FB2 meaning check against the kit source").
- **Proof.** For FB3, `openspec/changes/draft-complete-workflow/corrections/fb3/layout-check.mjs` removes the line breaks, restores the list markers and finds the file otherwise identical to FB2's, byte for byte. For FB2, `openspec/changes/draft-complete-workflow/corrections/fb2/layout-check.mjs` removes exactly the listed leads and list markers and finds the file otherwise identical, with every step part and catalogue field but the rules' Statements unchanged. The leads add 78 words, which name paragraphs and carry no duty; the word counts above leave them out.
