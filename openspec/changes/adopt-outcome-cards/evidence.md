# Evidence: adopt-outcome-cards (item M3)

Short names as in [`design.md`](design.md). Results are in the order of [`tasks.md`](tasks.md), each under the number of its Automated Evidence item. Independent review and Human Acceptance are pending.

## Execution record

- **Entry:** Change Execute, started by Plan Review's automatic launch on 2026-11-20 under the owner's "Approve" of the plan; reviewed plan at `3c69c3597`. OpenSpec preflight: ready, 1.14.1.

## Task group 1: the originals and the tool

### Automated Evidence 1: the originals are whole

Task 1.1. Each copy was written with `git show 46e1b8689:<path>` or `cp` and compared with `cmp` (and `diff -r` for M1's table). No difference was reported.

| Copy | Source | sha256 |
|---|---|---|
| `K/reference/framework-before-m3.md` | `git show 46e1b8689:openspec-kit2/framework.md` | `183d381438c03c1979e27267648ff7f13998464bede8fc322f1d7841f82d061d` |
| `K/reference/templates-before-m3/idea/intent.md` | the template at the base | `5e2ea51828ffffa82b1db86cac4f4deb3303b4e33fd269c165a2624060bf2ff3` |
| `K/reference/templates-before-m3/idea/sequence.md` | the template at the base | `983a077d04222a2526900b46c0c6753ffd343e63854d7dde5a9adc6eb0060b1f` |
| `K/reference/templates-before-m3/research/plan.md` | the template at the base | `64e09da08196808b807063c91080e754140671f4137e0e20d5273c102bb2e604` |
| `K/reference/templates-before-m3/research/report.md` | the template at the base | `439c9b80a3bedfbb89dd2beffa7490db383598a8b109c4db1e8c574e8237ccfe` |
| `K/reference/templates-before-m3/idea-ledger/sequencing-decision.md` | the template at the base | `c9e20ca040017be2b9bf144d3a8ca52722df984e28686a40fd5254e650c2cb74` |
| `K/trace/m1/moves.md` | M1's `slimming/moves.md` | `47d46ce061edbc3c6257a5110fa356465d2f308d2bf33233330da7bb40327730` |
| `K/trace/m1/table/01-topics.md` | M1's `slimming/table/` | `0b30005f45dbad3709656fc91e8a1060fc072ede0d0749a2c42f86ab45f1cf11` |
| `K/trace/m1/table/02-always-on.md` | same | `111adc628b40213e250dab8473843a840fcd745dbc728da98cd2edcd358047ee` |
| `K/trace/m1/table/03-routing-pasted.md` | same | `9c063fba5fdfaa9e901d8bc69e134c2baa707ffe8a14f4075803921f700e4d0b` |
| `K/trace/m1/table/04-sessions.md` | same | `9c3eef4339ccd4135d60539c043cb0f9fa07ebaa943082a97035167735d400ab` |
| `K/trace/m1/table/05-planning.md` | same | `a8ec4d68d9a91cb4773c976cbe7e2d02de11a801a12f4868c19c2cfa9c03ee6d` |
| `K/trace/m1/table/06-evidence.md` | same | `f70d8a18099c077b897fbdfe861a6c5962841bc55fc05871f3311ba34d28e823` |
| `K/trace/m1/table/07-review-recovery.md` | same | `74ca81e15a9c342c098624a446b8fb778450bda39715d24da538f12fdfc4232b` |
| `K/trace/m1/table/08-owner-docs.md` | same | `097d26d1b346aafeeabf34db69e75bdaad09abdede8d99916440fdfcf651772c` |

`K/reference/rules-before-m1.md` is unchanged (`23a0caf5…dee3b`).

### Task 1.2: `trace.mjs split`

- `node K/bin/trace.mjs split` totals: 13 actions, 383 sentences; 58 rules, 997; 8 topics, 153; 45 facts, 121. These are the totals of `adoption/groups.md`.
- For the four trial actions and the 29 rules of the trial, the numbered sentences equal those of `<M2>/trial/tools/split.mjs openspec-kit2` at the base (`diff` of the two outputs without the heading brackets: identical; 688 sentences in 33 elements).

### Task 1.3: `trace.mjs rows` and `trace.mjs original`

- `node K/bin/trace.mjs rows planning R294 R1214` prints both rows with the original kit's source (`.agents/skills/openspec-explore/SKILL.md#Check for context ¶1`; `decision:M4`), statement and destination.
- `node K/bin/trace.mjs original owner.authority` prints the rule's section as at the base (compared with the section of `git show 46e1b8689:openspec-kit2/framework.md`: the same but for the trailing blank line). `--m1` prints it from `rules-before-m1.md`.
- An id that names two elements (`record-header`: a topic and a command) prints both, each under a comment that names its part; `topic:record-header` picks one.

### Task 1.4: `trace.mjs check`

- `node K/bin/trace.mjs check --through G1 --groups <C>/adoption/groups.md`, with the four tables started and no section: 33 problems, each "`<id>`: no section in the tables", one for each element of G1 (4 actions, 29 rules). Every other element is listed on a line "not started (G`n`, …)": 19 in G2, 45 in G3, 1 in G4, 11 in G5, 4 in G6, 8 in G7, 3 in G8.
- The eleven checks are listed at the head of `K/trace/lib/check.mjs`. Four points of design D2 had to be made exact in code; each is the strictest reading under which the plan's own example rows pass:
  - **Check 5 (code).** The four built action commands are not in the Commands catalogue. A `code` row passes when it names a catalogue command that is built, or when it rests on the start or route command and every card the sentence was on at the base is one of the four built actions. Otherwise it fails: the boundary would rest on a command that is not built.
  - **Check 6 ("quoted by a shortened or restored row").** The example rows quote parts of a new sentence, not the whole (example D, `sessions.context` 9.1). A sentence of a rule, topic or fact now passes when, after the "New text" lines and the kept sentences are taken out, every word left is in the base sentences or the reason cell of one row that places text in that element.
  - **Check 6, actions.** A "New text" line of an action begins with the step it is in (`` `<step>`: ``), so that the check can look in that step.
  - **Check 10 (marks).** A mark may name an action, as example D does (`Mark: research.execute (Sb)`): an action's command carries the action's id.
- `K/trace/README.md` holds the sha256 table from this task on, because check 11 reads it; task 3.2 writes the rest of the page.

### Automated Evidence 2: the table check finds what it should

Task 1.5. `node K/trace/lib/known-answers.mjs` builds a small kit in a scratch folder under the system's temporary folder (one action, one rule that is split, one topic, one fact, a built and an unbuilt command), runs the check on it, then plants one defect for each of the eleven checks and runs it again. It removes the folder when it ends.

- Without a defect: `0 problems`.
- Each of the eleven defects is reported by a message that names its row or element: `12 of 12 known answers hold`. The output is in [`evidence/known-answers-task-1.5.txt`](evidence/known-answers-task-1.5.txt).
- The cases stay as a script that can be run again. Task 11.5 runs them from `check-framework`.
- **Limit.** The scratch kit is small and written for the check. It shows that each kind of defect is reported, not that every form of it is.

### Task 1.6: the six checkers after task group 1 (Automated Evidence 4)

`check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface` and `check-server`, run from `K`: each exits 0 (`0 problems`, or every line `ok`). F is unchanged in this group.

## Task group 2: the parser, the renderer and the checker read the new values

### Task 2.1: the nested-list patch

`git apply <M2>/trial/patch/00-nested-lists.patch` applied cleanly. A step with an item and two nested items under it parses with the nested lines kept (`"Opening line.\n- **Lead.** Item.\n  - (a) nested one\n  - (b) nested two"`), `serialize` writes them back with five spaces of indentation, and a second parse gives the same text. The six checkers each exit 0.

### Task 2.2: sections 1, 3 and 5 of `schema-changes.md` in S

- Section 1 (a rule the agent fetches): §2 row "Rules", §8 row "Rules", the row for `fetched` in §8b's delivery table, the paragraph "Every card shows the summary", the three paragraphs on `fetched` after "How a `linked` rule names its command", invariant 9 and the new invariant 18. **Not yet in S:** the one paragraph on the always-on list (§8b, "The card does not repeat the always-on list"), which task 4.2 adds with the trial's patch `01`.
- Section 3 (the text of a step): the paragraph "The layout of a step's text" in §3, and the three sentences at the end of "Two kinds of review step".
- Section 5 (work handed on): `delegate` in §3, the value `either` and the three paragraphs in §6a, the paragraph on `Osgk-Context` in §7, and invariants 7 and 13.
- §11 has three new lines, dated 2026-11-20, that name this change.
- **Numbering, as the file permits:** the list of valid contexts stands in invariant 12 of S, not in 13. Both now name `either`: 12 where it lists the valid contexts of a contingency, and 13 for a fixed `Context`.

### Task 2.3: the parser and the checker (Automated Evidence 4)

- `K/bin/lib/framework.mjs`: `Applies: fetched` and `Context: either` are valid values. Invariant 7 reports a `delegate` step that invokes an action whose Context is not `fresh` or `either`. Invariant 9 reports a `fetched` rule in a step's `Ref`. Invariant 18 reports a `fetched` rule that no reaching text names in a call of `osgk rule`, and a call that names no catalogued rule or topic.
- `K/bin/lib/action-admission.mjs`, `resolveContext`: `either` is read as `same` by a line of its own, which says that no command hands work on yet (Sb, C5). `check-actions`, group 1, has the case.
- `check-framework` has four new cases with a planted defect, each reported: a `fetched` rule in a step's `Ref` (invariant 9); a `fetched` rule that no text names (18); a call of `osgk rule` that names no catalogued id (18); a `delegate` step that invokes an action whose Context is `same` (7). A fifth case shows the accepting side: `Context: either` on the invoked action and a `fetched` rule that a step names raise no problem.
- K itself reports no failure: `check() reports no problem on framework.md` is `ok`. K has no fetched rule yet.

### Task 2.4: the renderer

`K/bin/lib/render.mjs` skips a rule with `Applies: fetched` when it writes "Rules in full", whether a step's `Ref` or a template brought the id. The case in `check-framework` ("render: a fetched rule is pasted on no card, also when a template names it") makes `review.isolation` fetched in a copy of F, names it in a line of a step of `idea.intent`, and renders all thirteen cards: none holds its Statement or its heading, and the `idea.intent` card holds the line. Result: `ok`.

### Task 2.5: the reference copies and the install lists

`check-framework` now checks both reference copies: `reference/rules-before-m1.md` as before, and `reference/framework-before-m3.md`, which must be beside the framework file and must hold a section for every item whose Kit source or Notes names it (the actions' Notes name it from task 11.2 on). It reports an install list (`K/install-manifest.txt`, `.openspec-kit/distribution.txt`) with a line that names `reference/`, `trace/` or `bin/trace.mjs`. The planted cases are each reported: a removed section, a missing copy of each, an action whose section is gone from the M3 copy, and a manifest line for each of the three names. Both runs are `ok`. The table check is not run from `check-framework` until task 11.5.

### Task 2.6: the six checkers and the sizes after task group 2 (Automated Evidence 4 and 6)

- The six checkers each exit 0.
- `node K/bin/render.mjs --sizes`: every figure equals the base's (`diff` against the same command run on `git archive 46e1b8689 openspec-kit2`: no difference), and every line is `ok`.

| Item | Bytes at the base | Limit at the base |
|---|---|---|
| `idea.intent` | 72,510 | 80,000 |
| `idea.research` | 53,058 | 59,000 |
| `research.execute` | 29,323 | 33,000 |
| `idea.propose-sequence` | 63,647 | 71,000 |
| `change.propose` | 86,264 | 95,000 |
| `change.write` | 78,720 | 87,000 |
| `change.execute` | 88,353 | 98,000 |
| `execute.worker` | 33,741 | 38,000 |
| `change.complete` | 93,505 | 103,000 |
| `review.planning` | 107,456 | 119,000 |
| `review.delivery` | 81,151 | 90,000 |
| `review.worker` | 18,497 | 21,000 |
| `review.dispose` | 90,491 | 100,000 |
| Static rule text | 38,133 | 42,000 |
| Reference small change, designed | 547,353 | 603,000 |
| Reference small change, in full | 756,099 | 832,000 |

## Task group 3: the documents a maintainer needs

### Task 3.1: `K/docs/placement-model.md`

Delivered from `adoption/placement-model.md`. `diff` of the two shows one difference: the draft note (two lines) is gone. Its one link, `../trace/README.md`, resolves from `K/docs/`; the two paths it names in backticks exist.

### Task 3.3: `K/README.md`

The table "What is here" has rows for `docs/placement-model.md`, `trace/` and `bin/trace.mjs`, the row for `reference/` names the three kinds of copy, and the rows for `docs/` and `bin/check-framework.mjs` are brought up to date. The group's commit follows. Task 3.2 (the page `K/trace/README.md`) is written in the same commit and is ticked after task 4.3, because its worked example walks rows that example A adds there.
