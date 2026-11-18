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

## 4.1 The card's options and layout

- `lib/render.mjs`: `renderCard(doc, id, templatesDir, {given, full, asBuilt})`; `commandText` (the command rule, exported); `staticItems` (exported); the sentences of `design-text-drafts.md` section 3 copied exactly (always-on lead-in, open-items pointer, `## Command` heading, `## Rules delivered by a command` and its line, `## Rules given in full earlier in this session`, its paragraph and line); route commands shown once in route order after the route lines; no static item under "Rules in full". An id in `given` that is no rule throws (`--given: no rule <id>`); an id the card does not show is ignored. `bin/render.mjs` takes `--given <id>,<id>…`, `--full`, `--as-built`.
- `node bin/render.mjs idea.intent`: 92,404 bytes by default (92,002 with `--as-built`); no `## Rule` heading for `owner.requests`, `follow-ups`, `open-items` or `routing.target` (count 0).
- `node bin/render.mjs change.complete --as-built` shows `## Command \`integrate\` · Integrate` followed by one paragraph ("What it is for. …").
- `--given planning.minimum-sufficiency,review.rigor` turns those two into lines under the "given earlier" heading; `--given …,nosuch` exits 1 with `--given: no rule nosuch`.
- The render checks that replace C1's layout (task 4.2) were written in the same pass; see 4.2.

## 4.2 Render checks for the new layout (Automated Evidence 7)

C1's checks of the layout (every static item's heading under "Rules in full", the open-items Statement and pointer, the always-on lead-in) are replaced. Present and `ok` in `node bin/check-framework.mjs`, for every action unless noted: each cited `pasted` rule has its heading once; no Statement of a static item is on the card; every static item has its line in the always-on list (open-items sits under "How to work this action" with its slot, Summary and the new pointer, and its Statement is not on the card); each rule a template names that is not static has its heading once; with `--given`, a given pasted rule is one line under "Rules given in full earlier in this session" and has no heading, and `given`+`full` and an empty `given` equal the default card; `--given` refuses an id that is no rule and ignores a rule the card does not show; a linked rule (made in a copy) is one line under "Rules delivered by a command" naming its command; each route command is shown once under its `## Command` heading, in route order; a built command (`follow-up`) shows its first paragraph, a command not built (`integrate`) its whole Definition, and with `asBuilt` the paragraph after the mark (the mark's paragraph when it is alone). Kept unchanged: no comment outside a slot, balanced fences, no Profile/Context/Kit source, no Notes text, run-block and fact slots, template fields, openspec templates, `--json`.
Checkers: 55 `ok` lines, nothing else; `check-server` `0 problems`.

## 4.3 The static rule text

- `renderStatic(doc)` in `lib/render.mjs` and `node bin/render.mjs --static` (design D2). Output: 17 `## Rule` headings (`grep -c '^## Rule'` → 17), the six topics in F's order then the eleven `always` rules in catalogue order, each followed by its Statement only.
- Size: **47,749 bytes** (`node bin/render.mjs --static | wc -c`), equal to CW's 47,749 and 5,251 under its limit of 53,000.
- A check line ("the static text holds the seventeen static items once each…") is added to `check-framework`, `ok` (56 `ok` lines).

## 4.4 Helper `rule`

`K/bin/rule.mjs` (design D3). Observed:

- `node bin/rule.mjs owner.requests open-items` prints both under ``## Rule `<id>` · <Title>`` headings (a rule and a topic, in the order given) and exits 0.
- `node bin/rule.mjs no.such.rule` prints nothing to standard output and exits 2; its one error line is `unknown-rule-id (retry-safe): "no.such.rule" names no rule or topic; name a rule or topic id of framework.md`.
- With no id it prints `usage: node bin/rule.mjs <id>… [--framework <path>]   (osgk rule <id>…)` and the Definition's two paragraphs ("What it is for", "What it prints"); the "Not built yet" paragraph is not printed (`grep -c 'Not built yet'` → 0); exit 2 (the design gives no code for this case; 2 follows `follow-up`'s usage case).
- `git status` after the runs shows only the files this task edits plus the new `bin/rule.mjs`: the tool wrote nothing. `git diff` of `framework.md` since group 3: empty, so F's entry for `rule` (with its "Not built yet" paragraph) is unchanged.
- One `check-framework` line covers the three cases (`ok`). Checkers: 57 `ok` lines, nothing else; `check-server` `0 problems`.
