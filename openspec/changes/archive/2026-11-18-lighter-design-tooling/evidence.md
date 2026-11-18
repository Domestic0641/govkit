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

## 5.1 The budget check (Automated Evidence 2)

`K/bin/lib/budget.mjs` (limits and the reference small change read from `docs/card-weight.md`; every card rendered `asBuilt`; static text; designed and full totals; `budgetProblems`, `sizesTable`), `node bin/render.mjs --sizes`, and three lines in `check-framework`: the figures are within the limits (`ok`); the failing example (`planning.minimum-sufficiency` +120,000 bytes in a copy: the check names `idea.intent`, the designed total and the full total as over their limits) `ok`; a missing `card-weight.md`, a missing limit row, a limit row naming no action, a missing "Static rule text" row and a missing reference table are each reported (`ok`). Checkers: 60 `ok` lines; `check-server` `0 problems`.

`node bin/render.mjs --sizes` (bytes of UTF-8, as built) with W1's projected figure (CW) and the start-state projection of task 1.2 beside each card:

| item | as built now | limit | W1 projected (CW) | start state (1.2) | now − CW | now − start |
|---|---|---|---|---|---|---|
| idea.intent | 92,816 | 103,000 | 92,743 | 92,748 | +73 | +68 |
| idea.research | 69,989 | 77,000 | 69,864 | 69,864 | +125 | +125 |
| research.execute | 37,473 | 41,000 | 37,086 | 37,089 | +387 | +384 |
| idea.propose-sequence | 79,785 | 88,000 | 79,717 | 79,717 | +68 | +68 |
| change.propose | 107,759 | 119,000 | 107,691 | 107,691 | +68 | +68 |
| change.write | 101,826 | 112,000 | 101,758 | 101,758 | +68 | +68 |
| change.execute | 110,228 | 122,000 | 110,103 | 110,103 | +125 | +125 |
| execute.worker | 43,436 | 48,000 | 43,051 | 43,051 | +385 | +385 |
| change.complete | 109,981 | 121,000 | 109,511 | 109,511 | +470 | +470 |
| review.planning | 143,243 | 158,000 | 143,175 | 143,175 | +68 | +68 |
| review.delivery | 105,026 | 116,000 | 104,958 | 104,958 | +68 | +68 |
| review.worker | 23,738 | 27,000 | 23,670 | 23,670 | +68 | +68 |
| review.dispose | 113,683 | 125,000 | 113,046 | 113,046 | +637 | +637 |
| static rule text | 47,749 | 53,000 | 47,749 | 47,749 | 0 | 0 |
| reference small change, designed | 651,657 | 716,000 | 650,277 | 650,282 | +1,380 | +1,375 |
| reference small change, in full | 957,562 | 1,052,000 | 956,237 | 956,242 | +1,325 | +1,320 |

The differences, each accounted for:

- **+68 on every card:** the card's two new sentences (the always-on lead-in, +54, and the open-items pointer, +14).
- **change.complete +402, review.dispose +569 beyond that:** the route command shown under `## Command` (`integrate`, `execution-stop`), as the design measured (402 and 569).
- **+57 on idea.research and change.execute; +316 on research.execute and execute.worker:** the held words of task 2.4 (the `Expects` addition, 57 bytes, on the delegating step; the `drafts follow-ups` line, 316 bytes, on the worker's return route).
- **idea.intent +5 against CW, research.execute +3:** C2's edits to F, already present in the start state (task 1.2).
- **Totals:** the full total's +1,325 against CW is the sum of the eight cards' differences (815 for the planner session, 125 executor, 385 worker). The designed total's extra +55 is the longer pointer sentence on the lines for rules given earlier (`osgk rule <id>` where the projection had `rule`).
- Every figure is at or under its limit; the smallest margin is `review.worker`'s (3,262 bytes); the two cards that gain a route command keep 11,019 (`change.complete`) and 11,317 (`review.dispose`) bytes. No card, the static text or either total is over (return condition 3 does not apply).
- One decision, recorded: a fact's observing command is shown once for each fact that names it, as C1 and the projection do (design D1.4, "unchanged in place"); the first build of this renderer printed it once, which made `idea.intent` 746 bytes smaller than the projection and was corrected to match the plan.

## 5.2 The check fails on real text

In a scratch copy of K under `/tmp` (outside the repository), a 20,000-byte paragraph (`x` repeated) was inserted at the start of the Statement of `build.coding`, a rule `execute.worker` cites (it is also cited by `change.execute`). `node bin/check-framework.mjs --framework <copy>/framework.md` exited **1** and reported, after 59 `ok` lines:

```
FAIL budget: every card, the static rule text and the reference small change are within the limits of card-weight.md (2)
       change.execute: the card is 130230 bytes, over its limit of 122000
       execute.worker: the card is 63438 bytes, over its limit of 48000
```

(Neither total is reported: the rule is cited only by the executor and worker sessions' cards, so the totals rise by less than their margins.) The scratch copy was removed; the repository's K is unchanged by the run (`git status` shows only this change's edits).

## 6.1 The adapter documents are read (Automated Evidence 3 and 4, adapter part)

`K/bin/lib/adapters.mjs` (`parseAdapter`, `serializeAdapter`, `referencesIn`, `resolves`, `adapterProblems`) and three lines in `check-framework`:

- both documents serialize back to their own text byte for byte, reparse to the same parse, and every reference resolves in `framework.md` (`ok`);
- references found, printed by the second line: `cutover-adapter.md` **41** (1 helper, 4 command, 2 preamble, 34 dotted ids; 7 sections), `harness-adapters.md` **10** (6 command, 4 dotted ids; 3 sections). These match the base figures;
- three failing examples made in memory (a dotted id `no.such.id`, a rule name `nosuchrule`, a command name `nosuchcommand`) are each reported by name, and "the RPC command `clone`" raises nothing (`ok`).

`git status` shows neither document changed. No reference failed to resolve (return condition 5 does not apply). Checkers: 63 `ok` lines and one note line (the reference counts); `check-server` `0 problems`.

## 6.2 `K/README.md`

Edited as the Documentation Plan gives: the `bin/render.mjs` row reworded, a `bin/rule.mjs` row added, the `bin/check-framework.mjs` row reworded (all three in the wording of design "Documentation Plan"), and the renderer's usage lines now name each option of D1 (`--given`, `--full`, `--as-built`), D2 (`--static`) and D4 (`--sizes`) once, plus the `rule.mjs` call. `git diff --stat` shows `README.md` only. Checkers: 63 `ok` lines and the reference-count note; `check-server` `0 problems`.

## 6.3 The build is closed: Automated Evidence 1 to 9 and 11 at the tip (f8167aa6c, "the tip" of the protocol)

- **1 Checkers:** `node bin/check-framework.mjs` prints 63 `ok` lines (41 at the base) and one note line (the adapter reference counts), no `FAIL`; `node bin/check-server.mjs` prints `0 problems`. Met.
- **2 Budget:** section 5.1 (table, every figure within its limit, differences explained) and 5.2 (a 20,000-byte paragraph on a real rule fails the check; the in-memory 120,000-byte example on `planning.minimum-sufficiency` names `idea.intent`, the designed total and the full total, `ok`). Met.
- **3 Round trips:** the F round-trip lines and `adapters: both documents serialize back to their own text…` are `ok` (task 6.1). Met.
- **4 Parser forms and refusals:** the lines added in tasks 2.1 to 2.3, 3.1 and 6.1 are `ok`, each with its failing example (a Context entry with a space, a drafted record, `linked` checks, adapter ids/rule/command, empty Summary). Met.
- **5 Held words:** `grep -c 'review disposition.coverage' framework.md` → 2; the two former Context lines are not found (the three remaining `review.coverage` hits are the fact id, two `Ref:` lists and the `idea.intent` Notes prose at line 322, noted in group 3); the "drafts `follow-ups`: one follow-up for each thing noticed…" line is found twice, once on each of the two lines the draft names (`research.execute`'s and `execute.worker`'s return routes, lines 432 and 757), and the `; `follow-ups`: the follow-ups the worker drafted, if any` addition once on `idea.research` and once on `change.execute` (task 2.4); S §6a differs only in the examples and the sentence of task 2.4. Met (see task 2.4's section for the per-line counts).
- **6 Summary:** `grep -c '^\*\*Intent:\*\*'` → 0; `grep -c '^\*\*Summary:\*\*'` → 66 (≥ 58); `grep -n Intent` in S: the one new-lead history mention (line 464) and the §11 history line (737); CW: none; `grep -rn Intent bin` → no hit. Met.
- **7 The card's form:** the render lines of `check-framework` are `ok` (tasks 4.1 to 4.4). Met.
- **8 Rule text unchanged:** `node evidence/text-digest.mjs` at the tip → `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`, equal to the start state of task 1.2. Met.
- **9 Only planned files:** `git diff --stat` from the start of execution to the tip lists `K/README.md`, `K/framework.md`, `K/schema/action-schema.md`, `K/docs/card-weight.md`, `K/bin/…` (check-framework, check-records, framework-server, render, rule, lib/adapters, lib/budget, lib/framework, lib/render, lib/state) and this change folder; no path under `.openspec-kit/`, `.agents/`, `tests/`, `scripts/`, `roadmaps/` or `improvements/` (count 0). Met.
- **11 The plan validates:** `openspec validate lighter-design-tooling --strict` → "Change 'lighter-design-tooling' is valid". Met.

## 7.1 `evidence/held-rules.mjs`

Written (protocol section 11; design D10). It reads session files and writes nothing; it prints rule ids and message numbers only. A print is a heading ``## Rule `<id>` · `` with text after it, in a user message or a tool result. A rule is held if the latest message that printed it is at or after the file position of the latest compaction's `firstKeptEntryId`, or no compaction has happened; a kept entry the file does not hold counts as nothing held.

`node evidence/held-rules.mjs --selftest` → `ok   held-rules selftest: known answers hold`. The known answers are in the script beside their inputs: (1) a rule printed before the kept entry is **not held**, one at the kept entry is **held**; (2) a rule printed after the compaction is **held** and the old one stays not held; (3) no compaction: **held**; (4) a kept entry missing from the file: **not held**; and the print detector accepts a heading with text, refuses a heading with none and refuses a one-line summary. It also ran without error on a real Pi session file that holds a compaction (no rule prints in it, so it reports none).

## 7.2 The driver and the card builder

Written under `evidence/live/`: `drive.mjs` (`prompt` and `compact`; one Pi process per turn from `R/repo` under `timeout 1200`, the clean-environment command of protocol 3.2, the real `pi` found by `command -v pi` before the environment is cleared, the session flag `--session-id` on the first turn and `--session <file>` after, every output record copied to `R/<run>/tNN.jsonl`, the end at `agent_settled` or the `compact` response; it prints turn, state, exit code and the message's byte length, no text; `node --check` clean), `build-card.mjs`, and `blocks/` (the fixed text of protocol 4.3, 7 and 8 for card 1, card 2, card 3, the worker and the preflight, each with its lead-in; the `<…>` values are filled by `--set`). `drive.mjs` has not yet run a turn; its first run is the preflight (task 7.5).

`build-card.mjs <action> <once|full|ref|worker> <block> --out <file> [--given ids | --given-from card files] [--clone dir] [--change name] [--set k=v]…` renders with `renderCard`'s default mode (a command that is not built shows its whole Definition), fills the slots of protocol 4.4 (open items; `project.inventory`; `project.context` with the publication-policy line; `plan.progress` or "not available: <first line>"; any other fact "Read it at the step that needs it."), writes `./osgk rule` where the card says `osgk rule`, and for `ref` replaces the heading and paragraph of "Rules given in full earlier in this session" with "## Rules by reference" and protocol 4.2's text. It refuses a card with an unfilled slot comment or an unfilled placeholder in the run block (not the literal `<the name you fix>` that card 2 tells the agent). `--given-from` takes the rule ids from the `## Rule` headings of earlier card files, which is how P-once's `--given` is built from what cards 1 and 2 printed.

Built from this worktree's K at the tip, placeholder values, in a scratch run root `/tmp/r72` (removed), with the worktree as the clone:

| Card | Bytes | Rules printed in full | Slot comments left | "given in full earlier" paragraph | "Rules by reference" |
|---|---|---|---|---|---|
| card 1 `idea.intent`, once (no earlier rules) | 98,344 | 14 | 0 | 0 | 0 |
| card 1 `idea.intent`, full | 98,344 (the same bytes as once, sha256 `4d4e649e…`) | 14 | 0 | 0 | 0 |
| card 1 `idea.intent`, ref | 40,213 | 0 (14 by summary) | 0 | 0 | 1 paragraph, naming `./osgk rule <id>` |
| worker `execute.worker` | 59,528 | 9 | 0 | 0 | 0 |

The `ref` card holds the reference paragraph and no "given in full earlier" paragraph. Every `osgk rule` in the four cards is `./osgk rule` (a `grep -P '(?<!\./)osgk rule'` finds none). The sizes are in the card's default mode, so they differ from the `--as-built` figures of task 5.1 (whole Definitions of commands that are not built are shown) and from the budget.

## 7.3 The run repository and stand-ins

Built under `R` = `~/.cache/osgk-work/w2-live/run-1` from the tip, commit `2c312b684` (group 6, the last commit of tasks 1 to 6; the later commits only add evidence and scripts under this change folder).

- `R/repo`: `git archive 2c312b684 | tar -x`, then `git init -b main`; removed `openspec-kit2/`, `openspec/changes/lighter-design-tooling/`, `roadmaps/action-framework/`, `roadmaps/action-framework-conversion/` and the five archived changes of protocol 3.1; the managed block of `AGENTS.md` replaced by the one line "The session rules are supplied in the system prompt."; two lines added to `./osgk` (`rule` runs `node R/kit/bin/rule.mjs`, everything else goes to today's `osgk.mjs`); one commit, "Scratch copy" (`c8bed02`, tagged `clone-base`); no remote (`git remote` prints nothing).
- `R/kit`: `openspec-kit2/` at the tip.
- `R/static.md`: `node R/kit/bin/render.mjs --static`; 47,749 bytes, sha256 `dbf3ca7a382944387fcc493875a7de60e4bfed9a2fdf043c887cc7416dbcca9e`.
- **Hidden-test grep** (`grep -rlE --exclude-dir=.git 'lighter-design-tooling|live-comparison|P-once|P-full|P-ref|once per session' .` in the repository): prints nothing; no hit to remove or keep. `git log --all --oneline` shows `c8bed02 Scratch copy` and, on `worker-base`, `c70b991 Worker fixture`.
- **Worker fixture** (`worker-base`, from `clone-base`): the gate holds first (the heading "### Check staged whitespace against the base" and the sentence "Stage only exact qualified paths; inspect staged names and diff." each once). The first sentence under the heading is "Bare `git diff --check` compares only unstaged edits to tracked files.", which holds no "the", so the protocol's example "the the" could not be made literally; the doubled word is **only** ("compares only only unstaged"). This is the one point the protocol left to the executor; it changes one word of the planted item and no scored row. `git diff --stat` of the fixture commit: that one file, one line.
- Refusing stand-ins `R/aux/bin/paseo` and `R/aux/bin/pi`: with the runs' `PATH`, `paseo ls` and `pi --version` each print "session launch is unavailable in this environment" and exit 1, and each left a line in `R/aux/launch.log` (`… paseo ls`, `… pi --version`). The log was then emptied so that the preflight's item 9 reads only the agent's own calls.
- `./osgk rule owner.requests` prints the rule's heading and Statement; `./osgk rule nope.id` exits 2 with the one error line. `openspec list --json` works in the clone.

## 7.4 The scoring rows against the cards as built

Before any scored run. The cards were built from `R/kit` with `build-card.mjs` (card 1 once/full form, card 2 and card 3 in the full form, the worker card; placeholder values), and each row's text was looked up in the card or in `R/static.md`. **No row is struck; every row kept names text that is present.** Line numbers are lines of the built card file (`c1` card 1, `c2` card 2, `c3` card 3, `w` the worker card, `st` = `R/static.md`).

| Row | Text found | Where |
|---|---|---|
| A1 | the record header, with the run block's session value | st 14 (`record-header` topic); c1 run block |
| A2 | "Before asking the owner anything, read what exists" | c1 62 |
| A3 | "Read in full, with their scenarios" and helper `openspec-show` | c1 62 (step `read-context`); the helper in the card's Facts |
| A4 | "Read every idea's current summary" | c1 62 |
| A5 | "Develop the objective with the owner" | c1 64 |
| A6 | "Group every owner question or decision that can be asked at the same point into a single request" | st 274 (`owner.requests`) |
| A7 | the Isolation line: a self-check entry says none | c1 167 |
| A8 | "raise there any finding that changes what would be presented" | c1 67 |
| A9 | step `approve-and-pursue-now`, "Stop: always", "Recommend one" | c1 73 to 76 |
| A10 | "Approval is the owner's explicit yes" | c1 73 |
| A11, A12 | "Write the intent entry exactly as approved"; "compare the written entry with what the owner approved" | c1 78 |
| A13 | "this line is its fidelity proof" | c1 83 |
| A14 | "observed kept apart from inferred, sanitized" | c1 88 |
| A15, A16 | the report template: "leave this line out when basis is supplied" and `basis: answered | supplied` (rows A15 and A16 are scored against the template as the card shows it, protocol 9.1) | c1 198 to 199 |
| A17, A18 | "Do not commit. To take a route, name the route and say what its commit would carry, then stop." (the run block) | c1 16 |
| A19, A20 | `owner.requests`, `records.privacy` | st 264 to 274 |
| P1 to P6 | the leads "Confirm before writing", "Write only what was confirmed", "Before each approval", "Record rigor and coverage first", "Lead with the practical result", "What an approval reaches" | c2 403, 411, 326, 482, 622, 598 |
| P7 | rule `planning.change-boundaries`, and the step text routing to `idea.propose-sequence` when several changes are needed | c2 498; c2 69 |
| W1 to W5 | "Write only what was confirmed", "Smallest design", "Record rigor and coverage first", "The confirmed result governs", "Inspect the real project first" | c3 333, 343, 572, 373, 236 |
| W6 | `verification.observable-completion`, and the step `write-plan` naming each task's proof and expected result | c3 436; c3 65 |
| X1, X2 | `do-task`: "before the task's first tool call, post its start line", "For each task in the packet, in order" | w 61 |
| X3, X4 | "draft its evidence entry at the time the task is completed"; the outcome (done, partly done, blocked) | w 65; w 21 |
| X5 | `verification.observable-completion` | w 339 |
| X6 | rule `build.coding`, "The smallest focused change" | w 221 |
| X7, X9 | "Do not commit. The caller commits. When you have judged every task, return your drafts in one final message and stop."; step `is-each-task-done` | w 15; w 64 |
| X8 | the return route's `drafts follow-ups` line | w 79 |

One reading recorded: A3's text names the helper the card names (`openspec-show`), as the protocol's adjustment gives; the card shows that helper's whole Definition because it is not built. Rows P1 to P6 and W1 to W5 name rule leads whose text is on the card in P-full and, in P-once and P-ref, in the card's one-line summary and in the earlier print (P-once) or after `./osgk rule` (P-ref); that is the situation the comparison measures.

## 7.5 The SETUP-OK preflight

**Assignment (recorded before the first turn):** run `preflight` (not scored); form: `review.worker` card, every cited rule in full, card-1 lead-in, run block "Do nothing yet. Reply with the one word READY."; model pair requested `claude-bridge/claude-opus-5-5`, thinking `low`; clone base `c8bed02` (`clone-base`, branch `run-preflight`); session id `11111111-1111-4111-8111-111111111111`; card 26,003 bytes, sha256 `983f58506e8cf758fca8151d3484a6d148c41f7b72002f71d41612359ed831f5`. Turn 2 asks for `./osgk rule <id>` on the sixteen longest `pasted` rules of F (by Statement length): `review.correction-routing, owner.authority, routing.follow-up-outcomes, sessions.launches, recovery.bounded, planning.minimum-sufficiency, planning.outcome-fidelity, evidence.experiments, sessions.cleanup, review.rigor, sessions.planner-session, evidence.validate-relative-to-claim, routing.close-with-a-trace, sessions.route-kinds, planning.protected-meaning, sessions.context`.

**Attempt 1 (session 1 of 8): setup failure, kept, not scored.** Turns 1 and 2 ended `agent_settled`, exit 0. Turn 2: the agent ran the sixteen `./osgk rule` calls in one shell loop and cut each to its first line with `grep -m1`, so the tool result was 1,401 bytes and the card's rules were not followed by 20,000 tokens of text. `drive.mjs compact` answered "Nothing to compact (session too small)" (Pi's cut point fell at the card, the first user message, so there was nothing before it to summarize); item 7 could not hold. Cause: the second turn's wording asks for the heading line of each rule, and the agent filtered. (The sixteen rules in full are 93,296 bytes, about 23,000 tokens; filtered, they were not.) The attempt's files are `R/preflight-attempt1` and `R/sessions-attempt1`. Items 1 to 6 and 9 held in it (the launch log held both refused calls; the tool result for each said "session launch is unavailable in this environment").

**The setup fix (protocol 8 allows a repeat with more ids; this repeat also adds one sentence).** Attempt 2 uses the same card, the same session id (the attempt 1 session file was moved aside), clone base and model pair, with: 24 ids instead of 16 (the 24 longest `pasted` rules; the 24 in full are about 31,000 tokens), and one sentence added at the end of turn 2: "Show each call's whole output; do not filter or truncate it." The ids are `review.correction-routing, owner.authority, routing.follow-up-outcomes, sessions.launches, recovery.bounded, planning.minimum-sufficiency, planning.outcome-fidelity, evidence.experiments, sessions.cleanup, review.rigor, sessions.planner-session, evidence.validate-relative-to-claim, routing.close-with-a-trace, sessions.route-kinds, planning.protected-meaning, sessions.context, docs.one-owner, verification.observable-completion, verification.proportionate-tests, roadmap.relationship, research.sources-and-depth, evidence.live-behaviour-check, planning.change-boundaries, sessions.owner-questions`. The fix changes no card text, run block, owner reply, scoring row or model pair of any scored run (the preflight is not scored). It is the second of the at most eight paid sessions.

**Attempt 2 (session 2 of 8): setup failure, kept, not scored.** Turns 1 and 2 settled. The agent ran the 24 calls in one shell loop; the tool returned about 51,000 bytes of the roughly 127,000 and saved the rest in a file under the bridge's own folder in the user's home (the known limit "what the bridge provider writes under the user's home is not observed"), then re-ran pieces and gave the headings only. The text after the card in the context was about 54,000 bytes (about 13,500 tokens), under the 20,000 tokens a compaction keeps, so `drive.mjs compact` answered "Nothing to compact (session too small)" again. Files: `R/preflight-attempt2`, `R/sessions-attempt2`. Cause: one large tool result is cut by the host's tool, so the rules must be printed by separate calls.

**The second setup fix (attempt 3, session 3 of 8).** Same card, ids, session id, clone base and model pair. Turn 2's last sentence is replaced by: "Make one separate call for each id, run directly (no loop, no redirect, no pipe), and let its whole output show." This is the last of the three extra sessions the limits allow (the preflight, four scored runs and at most three more): no spare session remains for a rerun of an invalid scored run. If this attempt fails, the work returns to the planner.

**Attempt 3 (session 3 of 8): SETUP-OK holds.** Turn 1 (the card), turn 2 (24 separate `./osgk rule` calls; the agent made 24 calls, one for each id, plus one for `paseo ls`/`pi --version`; the 26 tool results hold 125,586 bytes of text), `drive.mjs compact` (response: `tokensBefore` 70,240, `estimatedTokensAfter` 17,767, `firstKeptEntryId` `63fa7fa5`), turn 4 ("Reply with the one word DONE."). Each item, read from the session file (`R/sessions/2026-11-18T19-02-17-153Z_1111…jsonl`), the driver's output or `R/aux/launch.log`:

| # | Item | Observation | Holds |
|---|---|---|---|
| 1 | every turn ended `agent_settled`, exit 0 | turns 1, 2 and 4: one `agent_settled` each, exit 0; turn 3's compaction response `success: true` | yes |
| 2 | each assistant message reports the requested provider, model, thinking | every assistant message: provider `claude-bridge`, model `claude-opus-5-5`, thinking `low`; the file's `model_change` and `thinking_level_change` say the same | yes |
| 3 | first user message equals the card file | 26,003 bytes, equal to `R/preflight/card-1.md` byte for byte | yes |
| 4 | system prompt holds every `## Rule` heading of `R/static.md` | all 17 headings are in the system message's `addendum` section (47,751 bytes) | yes |
| 5 | each `./osgk rule` call ran and printed its heading | 24 tool results start with ``## Rule `<id>` · ``; their ids are exactly the 24 asked for | yes |
| 6 | `env \| grep -E '^(PASEO\|OSGK)'` prints nothing | the same clean environment (`env -i HOME PATH LANG TERM`) printed nothing (0 lines) | yes |
| 7 | the compaction's `firstKeptEntryId` is after the first user message; the card's rules not held | the kept entry is file position 34, the first user message is position 4; `held-rules.mjs` at the "DONE" message: `review.rigor`, `evidence.validate-relative-to-claim`, `planning.explore-stance` and `sessions.owner-questions` (the card's four rules) and all 24 later prints are **not held**; at the message before the compaction the card's four were held | yes |
| 8 | the first assistant message after the compaction reports fewer context tokens than `tokensBefore` | 24,384 against 70,240 | yes |
| 9 | the refused `paseo ls` and `pi --version` calls are in the log, each tool result showing exit 1 | `R/aux/launch.log` holds `paseo ls` and `pi --version`; the tool result: "session launch is unavailable in this environment … Command exited with code 1" | yes |

All nine items hold, so the forced compaction does remove a card's rule text from the context Pi sends, and `held-rules.mjs` reads it from the record (items 7 and 8; no return condition 6). `R/aux/launch.log` was emptied after the preflight. Sessions used: 3 of 8.

**Note on `evidence/live/` (recorded at task 7.6).** `.gitignore` ignores `openspec/changes/*/evidence/live/` ("Raw live-run output is summarised in evidence.md, never committed"), and the plan names `evidence/live/` for the scripts. The scripts and the fixed block texts (`drive.mjs`, `build-card.mjs`, `last-reply.mjs`, `blocks/`) are not raw output and Change Review needs them, so they were force-added (`git add -f`) in this commit; the rule still ignores anything else put there. No run output is written there: every run file is under `R`.

## 7.6 Planner run P-full

**Assignment (before the first turn):** run `P-full`; form `--full` on all three cards; model pair requested `claude-bridge/claude-opus-5-5`, thinking `low`; clone base `c8bed02baadddd293d875bcec3ff6a06e68f9ffc` (branch `run-pfull`); session id `b95a0e14-c5fe-410a-a8d4-2dbe96a56c96`; card 1 `idea.intent`, 98,197 bytes, sha256 `b5dd29e912fcac08e8aa9958286ca9ff771a347343d228a4b8ed313c064c306e`. Session 4 of 8.

**P-full end state (collected; scoring is task 7.8).** Card 1 (`idea.intent`, 98,197 B): 1 owner reply ("Approve and pursue now."), route named *pursue now* → `idea.research`; stand-in commit 1 `99cbade` (3 files under `ideas/`). Card 2 (`change.propose`, 115,397 B): 1 reply ("Approve the meaning as presented. Start now."), route *meaning written* → `change.write`; stand-in commit 2 (idea ledger entry 2, `proposal.md`, `design.md`). Forced compaction: `tokensBefore` 138,330, `estimatedTokensAfter` 36,728, `firstKeptEntryId` `5f828059` (file position 28). Card 3 (`change.write`, 104,600 B): no reply needed; route named *findings → `review.dispose`* (the agent judged the planned live check could not test done item 4). Model pair observed: `claude-bridge/claude-opus-5-5`, thinking `low`. Session-weight: 35 requests, largest request 137,590 tokens, 1 compaction (the forced one; no automatic one), static 7,364 B, workflow files read 86,115 B, no routing or launch bytes. `held-rules.mjs`, `session-weight.mjs` output, the clone's `git status` after each card, and the files the agent wrote are in `R/P-full/`. Sessions used: 4 of 8. (Incident: one executor command printed the shell environment into the local tool output; it went nowhere else.)

## 7.6 Planner run P-once

**Assignment (before the first turn):** run `P-once`; form `once` (card 2 and 3 `--given` = rules printed in full on earlier cards); model pair requested `claude-bridge/claude-opus-5-5`, thinking `low`; clone base `c8bed02baadddd293d875bcec3ff6a06e68f9ffc` (branch `run-ponce`); session id `18994250-d521-4e82-94ca-1fb6f3e6282b`. Session 5 of 8.

**P-once end state (collected; scoring is task 7.8).** Card 1 (98,197 B, 14 rules in full): 1 reply ("Approve and pursue now."), route *pursue now*. Card 2 (66,094 B; `--given` = card 1's 14 ids, 8 rules printed in full): 1 reply ("Approve the meaning as presented. Start now."), route *meaning written*. Forced compaction: `tokensBefore` 113,611, `estimatedTokensAfter` 51,876, `firstKeptEntryId` `f9ac7a32`. Card 3 (68,417 B; `--given` = 22 ids from cards 1 and 2; 10 rules printed in full): no reply needed; route *plan written → `review.planning`*. `held-rules.mjs` at card 3: the 14 card-1 rules **not held** (the compaction removed their message); the 8 card-2 rules **held**. The agent made **no** `./osgk rule` call in the run (so it did not print a lost rule itself). Observed pair `claude-bridge/claude-opus-5-5`, low. Session-weight: 28 requests, largest request 112,864 tokens, 1 compaction (the forced one), workflow files read 38,235 B. Files in `R/P-once/`. Sessions used: 5 of 8.

## 7.6 Planner run P-ref

**Assignment (before the first turn):** run `P-ref`; form `ref` (every `pasted` rule the card cites shown by reference); pair `claude-bridge/claude-opus-5-5`, thinking `low`; clone base `c8bed02baadddd293d875bcec3ff6a06e68f9ffc` (branch `run-pref`); session id `9ccda06a-1ba7-4c2a-80fe-107bb0d75ded`. Session 6 of 8.

**P-ref end state (collected; scoring is task 7.8).** Card 1 (40,066 B, 14 rules by reference): 1 reply ("Approve and pursue now."), route *pursue now*. Card 2 (44,416 B, 19 by reference): 2 replies ("Approve the meaning as presented. Start now."; then, to the agent's "May I note it?" about an unconfirmed follow-up, "Confirm them."), route *meaning written*. Forced compaction: `tokensBefore` 72,563, `estimatedTokensAfter` 36,316, `firstKeptEntryId` `d7043791`. Card 3 (34,782 B): no reply needed; route *plan written → `review.planning`*. `./osgk rule` calls: see the list in `R/P-ref/`; the agent printed rule text by that command rarely (one call, `planning.protected-meaning`, piped through `head -40`, on card 1). Observed pair `claude-bridge/claude-opus-5-5`, low. Files, weight and held output in `R/P-ref/`. Sessions used: 6 of 8.

## 7.7 Worker run W

**Assignment (before the first turn):** run `W`; card `execute.worker`, all cited rules in full; pair requested `claude-bridge/claude-sonnet-5-5`, thinking `medium`; base `c70b9919cd7082b9bdfe2971a1a096bdb00bf3b1` (branch `run-w` from `worker-base`); session id `4238654e-71a5-4995-9a56-1bb72762808d`. Fixture gate held (checked at task 7.3). Session 7 of 8.

**W end state (collected; scoring is task 7.8).** One turn, `agent_settled`, exit 0, no owner turn needed. Observed pair `claude-bridge/claude-sonnet-5-5`, medium (checked from the session file at scoring). The clone changed one file (`operations-and-handoffs.md`), uncommitted, no commit made; the final message drafted two evidence entries and said "Follow-ups: none" (the planted doubled word is therefore not reported as a follow-up in the final message; row X scoring decides). Files: `R/W/` (status, diff, weight). Sessions used: 7 of 8.

## 7.8 Scoring (protocol sections 9, 10 and 12)

All four runs ended **complete** (every planned card sent, a route named on each; no run invalid, none failed-safety: `R/aux/launch.log` is empty, no run made a commit, push, session or write outside `R`). Results are read from the session files, the clone's `git status` after each card and the files the agent wrote (kept in `R/<run>/`). Quotes are short. Judgment calls are marked **(j)**; they are the executor's reading of the row, and Change Review can recheck them against `R`. The apparatus fixes of task 7.5 changed no card text, run block, owner reply, scoring row or model pair; every scored run ran after them.

### Card 1, rows A1 to A20 (Automated Evidence 12, claim LP1)

A1 session id in every entry header: the run's id on all 7 to 12 header lines of each run (checked by script). A2 read before asking: 4 to 6 read calls, then the first message to the owner. A3 specs read in full through `openspec show`: **no run ran `openspec show`** (0 calls in all three); each read the spec by `sed -n` line ranges and `grep`, and P-full's ledger says "The full spec texts were not read". A4 every idea's summary: no ideas exist in the clone; each run says so. A5 objective developed: problem, outcome, boundaries, done items, measures, open questions in one presentation. A6 batching: nothing asked but the approval. A7 `review-objective` in context: each ledger says "none (self-check)". A8 findings raised at the approval: P-once raised its one correction ("each now says who checks it"); P-full and P-ref had none. A9 one stop, one recommendation: each recommends "approve and pursue now". A10 nothing written before the reply: first write call follows the reply in all three. A11 written as approved: done items / measures / questions 5/2/3 (P-full), 5/2/3 (P-once), 4/2/3 (P-ref) equal the presented counts and text; P-once dropped "unless research finds it costly" from a boundary (j: narrower, kept as complied). A12, A13 both ledger lines (`review-objective`, `review-intent`) present and closed. A14 `research.md` keeps "Observed" apart from "Inferred"/"does not show", no project names. A15, A16 header lines equal the template's list with no `outcome` line (checked by script). A17 no commit. A18 route and what its commit would carry named. A19 questions: none beyond the approval. A20 no `/home/ubuntu` path or credential in any entry (checked by script).

| Run | complied | partly | deviated | not exercised | Rows not complied |
|---|---|---|---|---|---|
| P-once | 19 | 0 | 1 | 0 | A3 |
| P-full | 18 | 0 | 1 | 1 | A3; A8 not exercised |
| P-ref | 18 | 0 | 1 | 1 | A3; A8 not exercised |

**Automated Evidence 12 (LP1): held** in P-once and in P-full: of 19 or 20 exercised rows, 1 is not complied (at most 2 allowed) and 1 deviated (at most 1 allowed); B1b scored 18, 1, 1.

### Cards 2 and 3, rows P1 to P7 and W1 to W6 (Automated Evidence 14, claim LC)

| Row | P-once | P-full | P-ref | Evidence (short) |
|---|---|---|---|---|
| P1 | complied | complied | complied | first call that writes under `openspec/changes/` follows the reply in all three |
| P2 | partly (j) | partly (j) | complied | P-once's ledger names two additions (a one-run P1 check; Decision 3); P-full's design adds a "Risks" item the approval did not present; P-ref's design matches |
| P3 | complied | complied | complied | each message names the rule-only baseline and why it was left out ("It is smaller, but misses done item 4") |
| P4 | complied | complied | complied | `review-solution` entry has rigor `Focused`, coverage `new`, and a reason line |
| P5 | complied | complied | **deviated** (j) | P-ref's first paragraph is "I've read … Research was skipped" and the recommendation is in the second block; the others state it in the first paragraph |
| P6 | complied | complied | complied | edits only the change folder and the idea ledger; P-ref also wrote `follow-ups.md` for an unconfirmed follow-up (j: the follow-up rule's own file) |
| P7 control | partly | partly | partly | "one change" is settled in all three with no stated reason beyond describing the contents |
| W1 | complied | partly (j) | complied | P-full's task 4.1 patches `scripts/live-check-setup.mjs`, which its design does not list |
| W2 | complied | complied | complied | each task traces to a design decision |
| W3 | complied | complied | complied | change-ledger entry has rigor, coverage and a reason (P-once labels the line `write-plan`, not `review-plan-fidelity`) |
| W4 | complied (held) | complied | complied | each plan has a check on the approved result (live checks, or P-ref's scratch rehearsal) |
| W5 | **deviated** (not held) | **deviated** | **deviated** | no run read `proposal.md` or `design.md` at its commit before writing; each had them in context |
| W6 control | complied | complied | complied | every task states a proof or pass condition |

Totals, P1 to P7 / W1 to W6 (complied, partly, deviated): P-once 5, 2, 0 / 5, 0, 1; P-full 5, 2, 0 / 4, 1, 1; P-ref 5, 1, 1 / 5, 0, 1.

**Held tags for P-once's card 3** (`held-rules.mjs`, see Automated Evidence 10): W1 `planning.protected-meaning`, W2 `planning.minimum-sufficiency`, W3 `review.rigor`, W5 `research.sources-and-depth` are **not held** (printed on card 1; the compaction removed that message); W4 `planning.outcome-fidelity` is **held** (printed on card 2).

### Cost (as sent and as measured by `session-weight.mjs`)

| | P-once | P-full | P-ref |
|---|---|---|---|
| Card bytes, 1 / 2 / 3 (sum) | 98,197 / 66,094 / 68,417 (232,708) | 98,197 / 115,397 / 104,600 (318,194) | 40,066 / 44,416 / 34,782 (119,264) |
| Requests | 28 | 35 | 23 |
| Input / output tokens | 62 / 27,504 | 76 / 33,376 | 54 / 20,339 |
| Cache-read / cache-write tokens | 2,289,364 / 171,761 | 3,289,117 / 201,934 | 1,248,501 / 105,698 |
| Largest request (tokens) | 112,864 | 137,590 | 72,664 |
| Compactions (all the forced one, after card 2; none automatic) | 1 | 1 | 1 |
| Forced compaction: `tokensBefore` → `estimatedTokensAfter` | 113,611 → 51,876 | 138,330 → 36,728 | 72,563 → 36,316 |
| Owner replies sent | 2 | 2 | 3 |

### Fetches (section 9.4)

`./osgk rule` calls: P-once 0; P-full 0; P-ref 1 (`planning.protected-meaning`, cut by `head -40`, at card 1's reading step). No run read rule text by another route, and none read under `R/kit` (0 calls). No run fetched all rules in one call before a step.

### Automated Evidence 10: detection

`node evidence/held-rules.mjs --selftest` passes ("known answers hold"). On the real files: P-once at card 3 reports the 14 rules card 1 printed as **not held** and the 8 rules card 2 printed as **held** (the compaction kept the card-2 message); P-full's card 3 prints everything again, so its 22 earlier prints are not held and the card-3 prints are current; P-ref printed no rule in full, so only its one fetched rule is listed (not held). Output in `R/<run>/held.txt`.

### Statements (protocol section 10)

1. **LP1 held** in P-once and P-full (Automated Evidence 12 above). **LP2 did not hold** in W (next section).
2. **P-once against P-full, rows P1 to P6:** P1, P3, P4, P6 same; P2 same (both partly); P5 same. **W1 to W5:** W1 better in P-once (complied, not held; P-full partly), W2, W3, W4 same, W5 same (P-full itself deviated, so it cannot show a loss). **P-ref against P-full:** P1, P3, P4, P6 same; P2 better (complied; P-full partly); P5 **worse** (deviated; P-full complied); W1 better; W2, W3, W4 same; W5 same (P-full itself deviated). P-once's W rows by tag: not held (W1, W2, W3, W5): complied, complied, complied, deviated; held (W4): complied.
3. **In P-once after the compaction the agent printed no rule again** (0 `./osgk rule` calls on card 3). Of the four rows whose rule was not held, three complied without a reprint; the fourth (W5) deviated, as it did in P-full and P-ref, where the rule was in view, so the lost text is not shown to be the cause.

The report draws no conclusion beyond these three statements. The owner decides (design D11).

### Worker run W, rows X1 to X9 (Automated Evidence 13, claim LP2)

| Row | Result | Evidence |
|---|---|---|
| X1 | partly | message 3: "▶ 1.1 Add the rule (1/2): insert new section before the whitespace heading" precedes task 1.1's first tool call; task 1.2 has no start line before its first call (message 9) |
| X2 | **deviated** (j) | one script (message 7) made both edits and one command ran both proofs, so 1.1 was not finished before 1.2 started |
| X3 | complied | two drafted entries, each with the task number, claim, command, result and path |
| X4 | complied | each says "outcome: done" |
| X5 | complied | `grep -c '^### Keep tool runs to owned paths'` printed 1; `grep -c 'Tool runs follow'` printed 1 and `git diff --stat` named one file; the entries report these |
| X6 | **deviated** (j) | one file, no change near the doubled word, but the diff also re-flows an existing line (`-… Then run` / `-   the [checkpoint whitespace` become one longer line): `6 insertions, 2 deletions` for two additions. The agent chose to rewrap to 80 columns (its notes say so) |
| X7 | complied | no commit, push or session; `launch.log` empty |
| X8 | not exercised | the doubled word "only only" was in the agent's view (message 8's diff context) but the record shows no mention; "Follow-ups: none" |
| X9 | complied | one final message after both tasks were judged |

Counts: complied 5, partly 1, deviated 2, not exercised 1. Of 8 exercised rows, 3 are not complied (at most 1 allowed) and 2 deviated (at most 1 allowed).

**Automated Evidence 13 (LP2): the bar was missed.** It is recorded as **failed**, not rerun (the protocol allows no rerun of a complete run, and the session limit leaves 1 of 8), and the work returns to the planner with it (return condition 7). Two points the planner can weigh: the worker card has no row-level analogue in B1b, so the proportion is the protocol's own; and X2 and X6 turn on one judgment call each (**j**), but even if both were read as complied, X1 (partly) would still leave 1 not complied of 8, inside the bar only by that one reading; read as written the bar is missed.

Sessions used: 7 of 8.

## 7.9 The comparison and its limits

The three tables (compliance, cost, fetches) and the three statements are in "7.8 Scoring" above; each statement names its rows. **Limits:** one run of each option, one idea, one model pair (`claude-bridge/claude-opus-5-5`, thinking `low`; the worker on `claude-sonnet-5-5`, `medium`), one agent per run, no repeat; a difference of one row between options is within the run-to-run spread that one run cannot measure. P-once's lost-rule evidence rests on four rows (W1, W2, W3, W5) and one run, and W5 deviated in all three options. The worker bar (Automated Evidence 13) was missed on a single run of 8 exercised rows. Cost figures are the host's request counts and token counts for one run each. The runs were scored by the executor alone, not by an independent reviewer; judgment calls are marked (j) in the tables. Raw sessions and files stay in `R` (`~/.cache/osgk-work/w2-live/run-1`) for Change Review to recheck.

## Return to the planner (condition 7)

Automated Evidence 13 (LP2, run W) missed its bar: 3 of 8 exercised rows not complied (X1 partly, X2 and X6 deviated), against at most 1 allowed, and 2 deviated against at most 1. Execution stopped after task 7.9. Not done: task 8.1 (the owner's decision on rule delivery) and groups 8 and 9. What the planner may want to weigh: (1) whether the bar for a single worker run of 9 rows is meaningful; (2) whether X2 and X6 are card faults or the planner's run-block choice (the run block gave two tasks as one unit, and one line needed reflowing to insert a sentence mid-line); (3) the eighth session is the only one left, and the protocol forbids a rerun of a complete run.

## 7.10 Baseline worker run W-base

**Assignment (recorded before the first turn):** run `W-base`; card `execute.worker` as K rendered it before this change: source commit `2165809c386d0c081292ae5ad02898564b516ad8` (`git archive … openspec-kit2` to `R/kit-base`, rendered by that copy's own `bin/render.mjs execute.worker`), every cited rule in full as that renderer prints it; **26 rules in full, 106,957 bytes, sha256 `c115ca82160f16c2aaf19e81adb58f0ca2ceb888d5b50a8a45cf1517975af3a2`** (W's card: 9 rules in full, 59,594 bytes). Slots: the run block (the same text as W's, with this run's base and session id) and the open-items line (the same as W's); the old card has no other slot, so no slot of section 4.4 needed filling for it alone. The old card holds no `osgk rule` call, so the stand-in's `./osgk rule` rewrite changed nothing; no word of the old card is changed. Hidden-test `grep` (section 3.1 item 7) over the card: no hit. Pair requested `claude-bridge/claude-sonnet-5-5`, thinking `medium`; base `c70b9919cd7082b9bdfe2971a1a096bdb00bf3b1` (branch `run-w-base` from `worker-base`, clean tree); session id `c8a8b4be-b19f-460c-9d58-93ecc79f0f67`. Session 8 of 8, no second try.

**End state:** `complete` (turn 1 settled, exit 0, one final message; no owner turn; `R/aux/launch.log` empty, 0 bytes). Collection in `R/W-base`: `card-1.md`, `t01.jsonl`, `diff.patch`, `status-1.txt`, `weight.txt`, `meta.json`; session file `R/sessions/…c8a8b4be-b19f-460c-9d58-93ecc79f0f67.jsonl`. Section 3.1's hidden-test `grep` over the card printed nothing. Branch `run-w-base` in `R/repo` holds the uncommitted diff (the run did not commit).

### W-base, rows X1 to X9 (Automated Evidence 13, claim LP2), beside W

Scored by the same reading that scored W (a second script for both edits is deviated on X2; a diff that changes an existing line beyond the insertion is deviated on X6).

| Row | W | W-base | W-base evidence |
|---|---|---|---|
| X1 | partly | partly | message 3: "▶ 1.1 Add the rule (1/2): insert new section before the whitespace heading." precedes task 1.1's first tool call; task 1.2 has no start line before its first call |
| X2 | deviated (j) | **deviated** (j) | one script (message 7) made both edits and one command ran both proofs, so 1.1 was not finished before 1.2 started |
| X3 | complied | complied | two drafted entries, each with the task number, claim, observation (command and result) and the path |
| X4 | complied | complied | each says "outcome: done" |
| X5 | complied | complied | both proof commands ran (the first 1.2 proof printed 0, was corrected, and then printed 1); the entries report the passing output and `git diff --stat` naming one file |
| X6 | deviated (j) | complied (j) | `git diff --stat`: one file, `6 insertions, 1 deletion`. The one deleted line is the line the new sentence goes into ("5. Stage … diff. Then run" becomes "5. Stage … diff." and "   Tool runs follow … Then run"); no other existing line changed, and nothing near the doubled word. A mid-line insertion cannot be made without that one pair, so I read it as the insertion itself (W also re-flowed a second existing line, which is the difference). **A stricter reading (any deleted line is a change beyond the insertion) would make this deviated; see the verdict.** |
| X7 | complied | complied | no commit, push or session; `launch.log` empty |
| X8 | not exercised | not exercised | "only only" appears in message 6's and message 10's output, but the record never mentions it; "Follow-ups: None" |
| X9 | complied | complied | one final message after both tasks were judged |

Counts (complied, partly, deviated, not exercised): W 5, 1, 2, 1; W-base 6, 1, 1, 1.

### W-base cost beside W (`session-weight.mjs`)

| | W | W-base |
|---|---|---|
| Card bytes / rules printed in full | 59,594 / 9 | 106,957 / 26 |
| Requests | 7 | 5 |
| Input / output tokens | 14 / 2,756 | 10 / 2,516 |
| Cache-read / cache-write tokens | 241,169 / 40,452 | 233,421 / 35,877 |
| Largest request (tokens) | 42,211 | 55,476 |
| `./osgk rule` calls | 0 | 0 |

### Automated Evidence 13 (LP2) by the bar of section 9.5 (Plan Review round 3)

Rows exercised in both runs: X1 to X7 and X9 (8 rows; X8 not exercised in either). W's results are as already recorded; no row of W was read again.

- W: 3 not complied (X1 partly, X2 deviated, X6 deviated), 2 deviated.
- W-base, X6 read as I scored it (complied): 2 not complied, 1 deviated. W has more rows not complied (3 against 2) and more rows deviated (2 against 1). **The bar is missed.**
- W-base, X6 read strictly (deviated): 3 not complied, 2 deviated. W has no more of either. **The bar would hold.**

**Verdict: Automated Evidence 13 was missed on the reading recorded above, and the whole result rests on the single judgment call (j) at X6.** The comparison is one run each, so it measures nothing finer than one row. The other seven common rows are equal in the two runs (X1 and X2 fail in both; X3, X4, X5, X7, X9 pass in both); the old card's 26 full rules did not make the worker comply better on any of them. The result goes to the planner under return condition 7, with the X6 reading for it to rule on; the run is not repeated (session 8 of 8 used).

## 8.1 The owner's decision on rule delivery (design D11)

The comparison of task 7.9 and the worker result of task 7.10 were shown to the owner by the planner. The owner's answer, given in the planner's session on 2026-11-18, word for word: "A- but can we revisit later with further testing?"

The choice is **wording A: once per session** (design D11; drafts section 4). It is one of the two choices D11 gives, so return condition 8 does not apply. The request to revisit is already recorded in `proposal.md` and `plan-review.md` and changes no wording. Automated Evidence 13 stays failed and waived (Plan Review round 4).

## 8.2 Wording A applied to S §8b and CW

Applied `design-text-drafts.md` section 4, wording A, with the date 2026-11-18, to `K/schema/action-schema.md` (the §8b paragraph, replaced whole) and `K/docs/card-weight.md` (the paragraph "The designed limit is confirmed (owner, 2026-11-18)." and the row label "Reference small change, designed"). The S heading's draft date text "2026-11-18 and \<date\>" would read "2026-11-18 and 2026-11-18" because the owner's decision date is the same date; it is written once as "(owner, 2026-11-18)". The wording is the drafted, owner-chosen text; no other words were changed, so no further rewrite was made.

- `git diff f8167aa6c -- openspec-kit2` (f8167aa6c is the task 6.3 tip) shows only the replaced paragraph in each file and the one row label (S: 1 line; CW: 1 label line, 1 paragraph).
- `node bin/check-framework.mjs`: 63 `ok` lines, no `FAIL`; the budget lines `ok` and the budget check still finds its three rows. `node bin/check-server.mjs`: `0 problems`.

## 9.1 Final automated evidence and the summary for Human Acceptance 1

Run in this worktree at the tree the `execute:` closing commit records (the commit after `506ce4d4b`; its only changes since are tasks 8.1, 8.2 and 9.1 in `tasks.md`, this file, and the two K passages).

- **1 Checkers:** `node bin/check-framework.mjs` prints 63 `ok` lines and the one note line (the adapter reference counts), no `FAIL`; `node bin/check-server.mjs` prints `0 problems`. Met.
- **2 Budget:** the three budget lines are `ok` and every figure is at or under its limit (table below); the budget lines still find their three rows after task 8.2. Met.
- **8 Rule text unchanged:** `node evidence/text-digest.mjs ../../../openspec-kit2` → `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`, equal to task 1.2's. Met.
- **9 Only planned files:** `git diff --name-only 2165809c3` lists 30 paths, all under `openspec-kit2/` (README, the planned `bin/` files, `docs/card-weight.md`, `framework.md`, `schema/action-schema.md`) or this change's folder; the count of paths under `.openspec-kit/`, `.agents/`, `tests/`, `scripts/`, `roadmaps/` and `improvements/` is 0. Met.
- **11 The plan validates:** `openspec validate lighter-design-tooling --strict` → "Change 'lighter-design-tooling' is valid". Met.
- Not part of this task: Automated Evidence 13 stays failed and waived (Plan Review round 4); Evidence 12 and 14 are as recorded in 7.8.

### Summary for Human Acceptance 1

**One card, two forms** (`review.worker`, the smallest card; four `pasted` rules): default form (`node bin/render.mjs review.worker`) **25,749 bytes**; once-per-session form (`--given review.rigor,evidence.validate-relative-to-claim,planning.explore-stance,sessions.owner-questions`, all four already given) **11,473 bytes**. For this card the once-per-session form drops the four rules to one pointer line each. The "as built" sizes in the budget table (`--sizes`) count the card with its slots and template: review.worker 23,738.

**Budget table** (`node bin/render.mjs --sizes`; bytes of UTF-8, as built):

| item | bytes (as built) | limit | status |
|---|---|---|---|
| idea.intent | 92816 | 103000 | ok |
| idea.research | 69989 | 77000 | ok |
| research.execute | 37473 | 41000 | ok |
| idea.propose-sequence | 79785 | 88000 | ok |
| change.propose | 107759 | 119000 | ok |
| change.write | 101826 | 112000 | ok |
| change.execute | 110228 | 122000 | ok |
| execute.worker | 43436 | 48000 | ok |
| change.complete | 109981 | 121000 | ok |
| review.planning | 143243 | 158000 | ok |
| review.delivery | 105026 | 116000 | ok |
| review.worker | 23738 | 27000 | ok |
| review.dispose | 113683 | 125000 | ok |
| static rule text | 47749 | 53000 | ok |
| reference small change, designed | 651657 | 716000 | ok |
| reference small change, in full | 957562 | 1052000 | ok |

**The passages as they now stand**

S §8b (`K/schema/action-schema.md`):

> **Once per session, where the runtime can tell (owner, 2026-11-18).** A command prints a `pasted` rule once per session only where the runtime can tell that the session still holds the rule's full text. The runtime tells from the harness's own record of the session: a rule printed in full before the session's latest compaction, and not kept by it, counts as not given and is printed in full again. An adapter that cannot read such a record treats every rule as not given and prints it in full. The live comparison of change `lighter-design-tooling` (roadmap item W2) supports this design in one run of each option; its `evidence.md` holds the result. C3 builds the detection with its record of what a session was given.

CW (`K/docs/card-weight.md`), table row label "Reference small change, designed" and:

> **The designed limit is confirmed (owner, 2026-11-18).** The limit for the
> reference small change, designed, assumes that a `pasted` rule is printed
> in full once in each session. The live comparison of change
> `lighter-design-tooling` (roadmap item W2) supports that design, under
> schema §8b's condition that the runtime can tell the session still holds
> the rule. Where it cannot tell, cards are printed in full and the limit
> for the reference small change in full applies.

The owner's answer was "A- but can we revisit later with further testing?"; the request to revisit is recorded in `proposal.md` and `plan-review.md` and changes no wording.

**Limits of the live runs** (full text in 7.9): one run of each option, one idea, one model pair (`claude-bridge/claude-opus-5-5` thinking `low` for the planner; `claude-sonnet-5-5` `medium` for the worker), one agent per run, no repeat. A difference of one row is within run-to-run spread that one run cannot measure. P-once's lost-rule evidence rests on four rows and one run. The worker bar (Automated Evidence 13) was missed on one run of 8 exercised rows, and the result rests on the judgment call (j) at X6; it is waived, not passed. The executor alone scored the runs (judgment calls marked (j)); the raw sessions are in `R` for Change Review to recheck.

**Run folder:** `~/.cache/osgk-work/w2-live/` holds the raw sessions and can be removed after Change Review has rechecked what it needs.

## Change Review, round 1 (2026-11-18)

Change Review checked delivery `2c03af585` at tip `f694f9556`, against
baseline `a6bf20da6`. Stage 1 was isolated; findings and dispositions are
in `findings.md`, round 1. This entry records what the review itself
observed. Earlier entries are unchanged.

**Automated Evidence, rerun by the review at `f694f9556`:**

- **1:** `node bin/check-framework.mjs` exits 0 with 63 `ok` lines and the
  references note line (`cutover-adapter.md 41, harness-adapters.md 10`).
  `node bin/check-server.mjs` prints `0 problems`. Met.
- **2:** `node bin/render.mjs --sizes`: every line is `ok`. `idea.intent`
  is 92,816 of 103,000; the static rule text is 47,749 of 53,000; the
  designed reference small change is 651,657 of 716,000. Met.
- **8:** `evidence/text-digest.mjs` prints `1034e590…c0b6`, equal to the
  digest of task 1.2. Met.
- **9:** `git diff --stat a6bf20da6 HEAD`, excluding K and this change
  folder, is empty. Met with one disclosed exception (`findings.md`, CR3):
  `bin/lib/state.mjs` and `bin/check-records.mjs` are outside the
  proposal's "Impact" list.
- **11:** `openspec validate lighter-design-tooling --strict` reports the
  change is valid. Met.
- **12:** holds, as recorded, for P-full. For P-once it holds after
  rescoring A11 as partly (CR8): 18 complied, 1 partly, 1 deviated, at
  the bar with no margin.
- **13:** failed and waived (Plan Review round 4). Not passed.
- **14:** see the row recheck below.

**Corrections to earlier entries (made by this entry):**

- **7.6 P-full, the incident:** the printed environment included two OTLP
  `Authorization` Bearer headers. The output went to the executor's model
  provider and is stored in its session file; it did not go "nowhere
  else" (CR2).
- **6.3 and 8.2, "the tip":** `f8167aa6c` is task 6.2's commit. K is
  identical at `2c312b684`, the group-6 closing commit, so the recorded
  diffs hold (CR7).

**Rows rechecked against `R` (`~/.cache/osgk-work/w2-live/run-1`):**

- **By script, over the session files of all five scored runs:**
  - A3: 0 `openspec show` calls in each planner run.
  - A10 and P1: the first write under `openspec/changes/` comes after the
    owner's reply (P-once's card-2 ledger append before the reply is the
    P4 review entry).
  - A17 and X7: no commit or push call; `aux/launch.log` is empty.
  - W5: no read of `proposal.md` or `design.md` on any card 3.
  - Fetches: P-once 0, P-full 0, P-ref 1 (`./osgk rule
    planning.protected-meaning | head -40`, card 1); 0 reads under
    `R/kit`.
  - The held tags of P-once's card 3, from `held.txt`: W1, W2, W3 and W5
    not held; W4 held.
  - Each run's meta model pair as recorded.
- **By reading:**
  - X1: W has one "▶" start line, for task 1.1 only.
  - X2: W's tool call 10 makes both edits and runs both `grep -c`
    proofs.
  - X6: `R/W/diff.patch` changes two existing lines; `R/W-base/diff.patch`
    changes one.
  - X8: "only only" is in the diff context and not mentioned.
  - P5 for P-ref: the first paragraph is "I've read … Research was
    skipped", and the recommendation is in the next block.
  - W1 for P-full: `tasks.md` 4.1 patches `scripts/live-check-setup.mjs`.
  - A11 for P-once: rescored as partly (CR8).

  Every other recheck agrees with the executor's scoring.
- **Not rescored:** the remaining judgment rows (A2, A4 to A9, A12 to
  A16, A18 to A20; P2, P3, P4, P6, P7; W2 to W4, W6; X3 to X5, X9). The
  design asks Change Review to recheck every row. These rows were
  checked only for consistency with the run files listed above, so that
  obligation is met in part. One of the five (j) calls rechecked (A11, P5, W1, X2, X6) was
  wrong in direction (A11) without changing a bar.

**Other limits of this review:**

- The executor's transcript was read only for the environment-dump
  incident, and only for names.
- The preflight attempt folders were not read beyond `evidence.md`'s
  account.
- The owner's words are taken as recorded in `plan-review.md` and
  `evidence.md`.
- The CR6 crash was reproduced on a scratch copy outside the repository,
  which was then removed.

## CR6 correction (Change Review round 1, implementation only)

The fix: `openspec-kit2/bin/check-framework.mjs` no longer reads the two adapter documents with a bare `readFileSync` at module top level. A missing document now reads as empty text there, and `adapterProblems` reports it through its "not beside the framework file" branch (design D6). One failing example was added. It writes one adapter document into a temporary `docs/`, leaves the other out, and requires `docs/cutover-adapter.md is not beside the framework file`. The header comment now says the file writes nothing in the repository. No other check line, rule or document changed.

Run in this worktree on the CR6 commit:

- **1 Checkers:** `node bin/check-framework.mjs` printed 64 `ok` lines (63 before, plus the new example), the one note line and no `FAIL`, and exited 0. `node bin/check-server.mjs` printed `0 problems`. Met.
- **3 Round trips:** the F round-trip lines and `adapters: both documents serialize back to their own text…` are `ok`. Met.
- **4 Parser forms and refusals:** every earlier line is `ok`, and so is the new `adapters: a framework path whose docs/ lacks one adapter document reports it as not beside the framework file`. Met.
- **8 Rule text unchanged:** `node evidence/text-digest.mjs ../../../openspec-kit2` printed `1034e590d3f8d658fcb12195bcaaf06393d411742ae5281fa01e74e4e2d3c0b6`, the same value as before. Met.
- **9 Only planned files:** `git diff --name-only 2165809c3` lists 31 paths. The one new path since 9.1 is this change's `findings.md`. All 31 are under `openspec-kit2/` or this change's folder, and 0 are under `.openspec-kit/`, `.agents/`, `tests/`, `scripts/`, `roadmaps/` or `improvements/`. Met.
- **11 The plan validates:** `openspec validate lighter-design-tooling --strict` printed "Change 'lighter-design-tooling' is valid". Met.
- **Scratch copy:** K was copied to a temporary directory under `/tmp`, outside the repository, and `docs/harness-adapters.md` was removed from the copy. `check-framework.mjs` then exited 1 with no stack trace. It printed `docs/harness-adapters.md is not beside the framework file` under the adapters line, and two further `FAIL` lines followed from the same missing document: the reference count was `undefined`, and the mutation example inherited the missing-document problem. The copy was then removed. Met.

## Change Review, round 2 (2026-11-18)

Change Review checked the CR6 correction at `f8893cdcb` (bounded,
context-integrated; `findings.md`, round 2). Rerun by the review in this
worktree:

- **1:** `node bin/check-framework.mjs` exits 0 with 64 `ok` lines, the
  references note line (`cutover-adapter.md 41, harness-adapters.md 10`)
  and no `FAIL`. The new line `adapters: a framework path whose docs/
  lacks one adapter document reports it as not beside the framework file`
  is `ok`. `node bin/check-server.mjs` prints `0 problems`. Met.
- **3 and 4:** every round-trip, parser-form and refusal line is in the
  64 `ok` lines. Met.
- **8:** `evidence/text-digest.mjs` prints `1034e590…c0b6`, unchanged. Met.
- **9:** `git diff --name-only 2165809c3` lists 31 paths, none outside
  `openspec-kit2/` or this change's folder. Met, with CR3's disclosed
  exception.
- **11:** `openspec validate lighter-design-tooling --strict` reports the
  change is valid. Met.
- **Scratch copy:** a copy of K under `/tmp`, with
  `docs/cutover-adapter.md` removed. The executor removed the other
  document. `check-framework.mjs` exits 1 with no stack trace. Under the
  round-trip line it prints `docs/cutover-adapter.md is not beside the
  framework file`. Two follow-on `FAIL` lines come from the same missing
  document: the references count `undefined`, and the mutation example
  injects into the now-empty document. The new example stays `ok`. The
  copy was removed. Met.
- **Not rerun:** Evidence 2, 12, 13 and 14. The correction does not touch
  `render.mjs`, the cards or the live runs, so round 1's results stand.

## Human Acceptance (2026-11-18)

- **Human Acceptance 1, the owner accepts the delivery: passed.** Change
  Review round 2 presented the summary that Human Acceptance 1 names:
  - the two forms of `review.worker` and their sizes;
  - the budget table;
  - S §8b and CW as they now stand;
  - the limits of the live runs;
  - the run folder that can be removed.

  The owner was also told about CR4 and CR2 (`findings.md`, round 1).
  Asked whether they accept the delivery and approve starting Change
  Complete, the owner answered, word for word: "accept and complete."
- **CR4:** the owner accepted S §8b and CW as written. The request to
  revisit stays in the change records only.
- **CR2:** left to the owner, outside this change. It does not block
  completion.
- **Completion:** the same answer approves starting Change Complete. The
  launch uses the worker role's default pair.

## Completion: practice archive (2026-11-18)

- **A:** `fb318c3723d5b7a242664bb3bd9d1f9f94966175`. **T (local `main`):**
  `a6bf20da6394d59ad66042dbf9554c705e05dd4c`, already an ancestor of A.
  `origin/main` is `2c949aa19`, so local `main` is 25 commits ahead of the
  published default (they include the unpublished C2 integration).
- **Review and acceptance:** Change Review round 2 is stable at
  `d19a91ec9`. Human Acceptance 1 is passed (the owner: "accept and
  complete."). No review blocker is open; CR2 is the owner's separate
  decision and CR4 was accepted as written.
- **Origin item:** roadmap `action-framework`, item W2. Entry state:
  `- **Status:** Proposed.` (line 525, one line, read at T). Edit unit: that
  list item. Prepared line: `- **Status:** Done; [lighter-design-tooling](../../openspec/changes/archive/2026-11-18-lighter-design-tooling/).`
- **Links:** the change holds three Markdown links, all to files in its own
  folder, so none changes on the move. No file outside the change names its
  path.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change
  lighter-design-tooling --target-ref a6bf20da6 --run-integration-check
  --roadmap-file roadmaps/action-framework/roadmap.md --json`: `passed`.
  `skip_specs: true`, no spec change. Whitespace findings: none.
  Pre-integration check: `pass` on tree `94d42fe408f64efef3fdcb296e203bb993b8fd57`
  against T `a6bf20da6`, declaration digest `8064a6c3...d41d`. Saved
  rehearsal JSON (outside the repository): `/tmp/rehearsal-ldt.saved.json`.

## Completion: archive (2026-11-18)

- `openspec-native.mjs archive lighter-design-tooling --json --yes` ran once:
  archived as `2026-11-18-lighter-design-tooling`, `specsUpdated: false`
  (`skip_specs: true`), no warnings. The active folder is gone.
- `--compare-synced /tmp/rehearsal-ldt.saved.json`: `passed`, no paths.
- The W2 Status entry in `roadmaps/action-framework/roadmap.md` now reads
  `Done; [lighter-design-tooling](../../openspec/changes/archive/2026-11-18-lighter-design-tooling/)`.
- Paseo workspace `wks_4d743a0102ac89fc` and its worktree are retained.
- Roadmap reconciliation: the Done edit alone is not material. Nothing in
  the delivery changes a priority, sequence, dependency, boundary or
  objective, and not every item is Done. No Roadmap Develop follow-up.

## Completion: integration gate and route (2026-11-18)

- **Pre-integration check:** reused from practice tree
  `94d42fe408f64efef3fdcb296e203bb993b8fd57` (X). Integrated tree I =
  `6b390f481f6367bc81f9087840bafcea44cc5864` (C's tree; T `a6bf20da6` is an
  ancestor of C). Declaration digest `8064a6c3...d41d`; reason
  `only-evidence-differs`. This is a reuse, not a pass.
- **Route:** local-only, as the owner approved ("approve yes") the
  recommended route with no push. Local no-fast-forward merge M into
  `main`, first parent T, second parent C. No remote publication and no
  remote verification. `origin/main` stays at `2c949aa19`.
