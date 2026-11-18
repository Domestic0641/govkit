# Evidence

Run from this worktree. K is `openspec-kit2/`.

## 1.1 The hold is lifted

- `git ls-tree --name-only main openspec/changes/archive/ | grep build-ledger` prints `openspec/changes/archive/2026-11-18-build-ledger-layer`.
- `git merge-base --is-ancestor main HEAD` succeeds; the archive folder is in this worktree.

## 1.2 Start state (after C2)

- Branch `change/lighter-design-tooling`, HEAD `2165809c386d0c081292ae5ad02898564b516ad8`; `git status --short openspec-kit2` empty (clean K).
- From K: `node bin/check-framework.mjs` prints 41 `ok` lines and nothing else; `node bin/check-server.mjs` prints `0 problems`.
- `evidence/text-digest.mjs` (reads F; one sha256 over each topic's and rule's Statement, each rule's Intent/Summary, each rule's Applies; writes nothing): **`1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`**.
- W1 projection (`project-cards.mjs openspec-kit2`): always=11 pasted=46 linked=0 other=1 of 58 rules; facts 45; commands 37; static rule text 47,749 bytes (as CW). Per card (today / full / repeat), against CW's table: `idea.intent` today 149,037 (CW 148,452), full 92,748 (CW 92,743), repeat 34,663 (CW 34,658). Reference small change: today 1,326,668 (CW 1,325,837), designed 650,282 (CW 650,277), full 956,242 (CW 956,237).
- The differences (+5 bytes on the full/designed figures, +585 on `idea.intent` today, +831 on the reference total today) come from C2's edits to F (`git diff 2c949aa19 HEAD -- openspec-kit2/framework.md`: 12 insertions, 24 deletions) and are within the margins. Static text is unchanged at 47,749.

## 1.3 The plan fits the merged text

- Every "from" text of `design-text-drafts.md` sections 1, 2 and 4 is found exactly once (`grep -cF` / exact multi-line count): both Context lines, the two anchor lines for the follow-up drafts, the two `Expects` lines (steps `delegate-tasks`, `delegate-research`), S §6a's sentence, the seven S sentences of the §2 table (rows at S lines 458, 463, 465, 580, 582, 593, 598), CW's one, S §8b's "Once per session is conditional" paragraph, CW's provisional paragraph and row label. `grep -c '^\*\*Intent:\*\*' framework.md` prints 58.
- Uses of the field in code (`grep -n Intent -r openspec-kit2/bin`): `lib/framework.mjs` lines 68, 71 (comment, field list); `lib/render.mjs` lines 15, 39; `framework-server.mjs` lines 518, 519, 557. These are the places design D8 names. C2 added none. The other matches (`hasIntent` in `check-records.mjs`, `lib/state.mjs`) belong to the idea's intent entry, not the rule field, and stay: task 3.1's "the word `Intent` appears nowhere under `K/bin/`" is read as the rule field, checked with the field's own patterns.
- No return condition applies.

## 2.1 Entry name may hold a space

- `parseContingent` entry pattern is now `([^.]+?)\s*\.` (text between `›` and the first `.`, trimmed); format comment updated. The "two-record contingency" line gained the case `review disposition.coverage` (entry `review disposition`, property `coverage`).
- Checkers on the unedited F: `check-framework` 41 `ok`, no other line; `check-server` `0 problems`.

## 2.2 A return route may draft a preamble topic's record

- Invariant 6's "no caller commits it" test in `lib/framework.mjs` now skips a draft whose id is a preamble topic's id (design D5, second paragraph). S §9 is not reworded.
- Two examples added to `check-framework`, both `ok`: a return route (`execute.worker`) that drafts `follow-ups` raises no problem mentioning it; one that drafts `no-such-record` is reported as "drafts `no-such-record`, but no caller commits it".
- Checkers on the unedited F: 43 `ok` lines, nothing else; `check-server` `0 problems`.

## 2.3 The `linked` rule's command

- `lib/framework.mjs` gains `paragraphs`, the derived view `deliveredBy(doc)` (rule id → commands whose Definition has a `**Delivers.**` paragraph naming that rule's id in backticks) and, in `check()`, the three checks of D5: exactly one delivering command per `linked` rule; its Statement has a `**What carries it.**` paragraph naming that command; a `Delivers.` paragraph names only `linked` rules. F has no `linked` rule, so the checks pass on it by finding none.
- Four examples added to `check-framework` (each makes `owner.requests` `linked` in a copy and uses command `rule`), all `ok`: all three parts right (no problem); no command delivers it; "What carries it." does not name the command; a `Delivers.` paragraph names a rule that is not linked.
- Checkers: 47 `ok` lines, nothing else; `check-server` `0 problems`.

## 2.4 The held words are adopted (Automated Evidence 5)

Applied `design-text-drafts.md` section 1 to F (1.1, 1.2) and S (1.3), copying each line.

- `grep -cF` in F, new `idea.intent`/`idea-ledger or change-ledger` Context line: 1; new `change.propose` Context line: 1; the former `change.propose` Context line (`by \`change-ledger\` › review.coverage →`): 0; the former two-ledger Context line as a field value: 0. The string `by \`idea-ledger\` or \`change-ledger\` › review.coverage` still occurs once, in prose inside `idea.intent`'s Notes (line 322, "…the schema's form … by `idea-ledger` or `change-ledger` › review.coverage (schema §6a …"). That Notes passage is the stale text the design lists as accepted for the Roadmap Develop lane; it is not a Context field and is not edited here.
- Follow-up draft lines: `change.execute adds them with \`osgk follow-up add\`, as unconfirmed` 1 (on `execute.worker`'s return, after the `change-ledger` drafts line); `idea.research adds them …` 1 (on `research.execute`'s return, after the `research` drafts line). The `; \`follow-ups\`: the follow-ups the worker drafted, if any` addition: 2, at F lines 365 (step `delegate-research`) and 696 (step `delegate-tasks`), each at the end of that step's `Expects:` line.
- S: `git diff -U0` shows three hunks, all in §6a: the two example Context lines and the one sentence (reflowed over the same lines as the draft's "To" text). The fact `review.coverage` in F is untouched.
- Checkers: 47 `ok` lines, nothing else (the round trip keeps every word); `check-server` `0 problems`. No problem the design did not predict.

## 3.1 The field is `Summary` (Automated Evidence 6)

- Code: `lib/framework.mjs` (field list now `Summary`; the field leaves `optional`; comment gives the present form), `lib/render.mjs` (reads `fields.Summary`; the Statement-first-sentence fallback and `firstSentence` are removed), `framework-server.mjs` (three lines; hint "No Summary yet."; CSS class `intent` kept). C2 added no file that reads the field. New check in `check()`: a rule whose Summary is empty is reported, with one failing example (`invariant D8 … owner.requests: Summary is empty`), `ok`.
- Text: 58 field labels in F, the seven sentences in S (rows at §8, §8b), the one in CW, per `design-text-drafts.md` section 2.
- `grep -c '^\*\*Intent:\*\*' framework.md` → 0; `grep -c '^\*\*Summary:\*\*' framework.md` → 66 (58 rules + 8 preamble topics); `grep -n Intent schema/action-schema.md docs/card-weight.md` → only S line 464 (the new §8 lead, "was named Intent") and S line 737 (history); `grep -rn Intent bin` → no hit.
- One addition beyond the drafts, to meet the literal expected result of Automated Evidence 6 ("no hit in `bin`"): the local parameter `hasIntent` (the idea has an intent entry; not the rule field) in `bin/lib/state.mjs` and `bin/check-records.mjs` (6 occurrences) is renamed `intentEntered`. No behaviour change: `node bin/check-records.mjs` result lines still all `ok`.
- `node evidence/text-digest.mjs` prints `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`, the digest of task 1.2 (Statements, Summary texts and Applies unchanged by the rename).
- Checkers: 48 `ok` lines, nothing else; `check-server` `0 problems`.
