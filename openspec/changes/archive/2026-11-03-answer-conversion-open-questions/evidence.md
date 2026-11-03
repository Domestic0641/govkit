# Evidence: answer-conversion-open-questions

Delivery of `drafts/settled-realization.md` (SR) per `tasks.md`, from the
stable reviewed plan at `e2e2d685` (base `81a1ffe6`). W is
`roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`.
Checker output is saved under `evidence/`.

## Task 1.1: Baseline recorded

- **Command:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame and change, before any edit, at `e2e2d685`.
- **Result:** equal to design D3. planning: 0 problems, 0 warnings (normal
  and strict). frame: 0 problems, 36 warnings; strict 1 problem (R475b
  `*`), 36 warnings. change: 0 problems, 19 warnings; strict 23 problems,
  19 warnings.
- **Path:** `evidence/before-<ledger>[-strict].txt`.

## Task 2.1: `idea.intent` and `change.propose` (SR §1, §2, §3.1, §3.2)

- **Method:** each REPLACE and APPEND was applied by a script that refuses
  any OLD anchor not occurring exactly once. Every anchor matched once.
  `change.propose`'s new last Notes line was inserted after the A2 line.
  The §1.1 `planning.protected-meaning` Kit source sentence goes in
  `rules.md` under task 4.2.
- **Check:** each NEW string occurs once and is placed directly after its
  anchor for an APPEND. Each REPLACEd OLD string occurs 0 times. There are
  14 operations plus the Notes line.
- **Result:** all pass.
- **Path:** `W/drafts/planning.md`.

## Task 2.2: `idea`, `idea-ledger`, `project.context`, `research` (SR §3.3, §4, §5, §10.2)

- **Method:** the same exact-once script was used. The `project.context`
  Kit source pair, from "Conflict, for the owner: the planning text forbids
  copying" to "is the owner's to settle.", was replaced as one span. The
  `idea.propose-sequence` Notes line was inserted as the new last line,
  directly before `## change.propose`. The `research` Kit source sentence was
  appended to the end of that Kit source line ("carried so the draft is
  whole.").
- **Check:** NEW strings occur once and OLD strings occur 0 times (5
  operations plus the Notes line).
- **Result:** all pass.
- **Path:** `W/drafts/planning.md`.

## Task 2.3: Planning checker

- **Command:** from W, `node bin/check-mapping.mjs planning` and `--strict`.
- **Result:** both exit 0 with 0 problems and 0 warnings. The output is
  identical to the baseline.

## Task 3.1: `blocked-route`, `worker`, `change-ledger` (SR §6, §7, §8 frame and mapping)

- **Method:** the exact-once script was used. The `blocked-route` Kit source
  pair, from "Conflict, for the owner: G80 returns through the blocked
  route" to "is the owner's to settle.", was replaced as one span. The
  Statement-row note was inserted directly after the cell's last text,
  "(owner 2026-10-26, Q1)", with SR's leading `; `. The `change-ledger`
  evidence row note was appended to its last cell, after "Departure D3",
  with one space, under SR's APPEND convention, since SR gives no other
  separator.
- **Check:** NEW strings occur once and REPLACEd OLD strings occur 0 times
  (8 operations).
- **Result:** all pass.
- **Path:** `W/drafts/frame.md`, `W/drafts/frame.mapping.md`.

## Task 3.2: `integrate-paths` command (SR §9.1)

- **Method:** the command block was inserted directly before
  `## model-roles · Model roles` in `frame.md`, and the catalogue entry
  directly before `## command:branch-cleanup`, the item after
  `command:integrate`. The mapping Commands row was inserted after the
  `integrate` row. The `integrate` note was replaced, and the whole Q2
  bullet was replaced as one line.
- **Check:** `grep -n "^## integrate-paths" drafts/frame.md` gives one hit,
  at line 318, between `# Commands` (231) and `# Profiles` (522), after
  `## integrate` (301) and before `## model-roles` (335). These are the
  final checkpoint's line numbers (corrected under task 8.2). The catalogue has
  `## command:integrate-paths` once. The 3 new mapping strings occur once
  each, and the old "kept as text (confirmed" and "(confirmed as text)"
  occur 0 times.
- **Result:** pass.
- **Path:** `W/drafts/frame.md`, `W/conversion/frame/catalogue-additions.md`,
  `W/drafts/frame.mapping.md`.

## Task 3.3: Frame preamble topics (SR §11.1 to §11.4, frame)

- **Method:** a script edited only the `# Preamble` span of `frame.md`
  (exact-once anchors). It made the two intro REPLACEs, appended the Summary
  sentence to the end of the intro paragraph, and inserted a Summary after
  each existing topic's `**Status:**` value. The SR §11.3 block was taken
  verbatim from SR and appended at the end of `# Preamble`, before `# Rules`.
  The `blocked-route` layout row in the mapping was replaced, and four rows
  were added after the last Preamble row, `(batching)`.
- **Placement choices (SR gives no Field cell):** each new topic row's Field
  is the topic layout from §11.1, "Status, Summary, Statement, Kit source".
  The `Summary (all topics)` row has Field "Summary". `check-mapping.mjs`
  does not parse these tables (Plan Review record), so the choice has no
  checker effect.
- **Check:** `grep -n "^## \|^# "` shows the six topics (`blocked-route` 9,
  `context-rules` 26, `record-header` 40, `findings-route` 56, `how-to-work`
  70, `how-to-read-a-step` 87) between `# Preamble` (5) and `# Rules` (122).
  `grep -c "^\*\*Summary:\*\*"` gives 6: lines 14, 31, 45, 61, 75 and 92, all
  in the preamble. The Commands `## record-header` (line 437) has none.
- **Result:** pass.
- **Path:** `W/drafts/frame.md`, `W/drafts/frame.mapping.md`.

## Task 3.4: Frame checker

- **Command:** from W, `node bin/check-mapping.mjs frame` and `--strict`.
- **Result:** normal exits 0 with 0 problems and 36 warnings. Strict exits
  1 with 1 problem (R475b `*`) and 36 warnings. Both are equal to D3, and
  both outputs are byte-identical to the baseline, so no warning count
  changed.

## Task 4.1: `change` drafts: R44, PA33, preamble (SR §9.3, §10.1, §11.1, §11.2)

- **Method:** the exact-once script was used. The R44 sentence was appended
  in the specs paragraph, and the two PA33 sentences were appended in the
  proposal and design entry and in the tasks entry. The PA33 Kit source was
  appended to the `change` item's Kit source line. The preamble intro was
  REPLACEd twice, and the `open-items` Summary was inserted after its
  `**Status:**` value. The R44 ledger note was appended inside the row's
  last cell, before the closing ` |`.
- **Check:** NEW strings occur once and REPLACEd OLD strings occur 0 times
  (7 operations, plus the ledger note once).
- **Result:** pass.
- **Path:** `W/drafts/change.md`, `W/conversion/change/ledger.md`.

## Task 4.2: `rules.md` Kit sources (SR §10.2, §1.1)

- **Method:** the `records.privacy` OLD string occurred once and was
  REPLACEd, so SR's fallback was not used. The `planning.protected-meaning`
  sentence was appended to its Kit source line (line 166, as at the base).
- **Check:** the NEW strings occur once, and the OLD string occurs 0 times.
- **Result:** pass.
- **Path:** `W/drafts/rules.md`.

## Task 4.3: Change checker

- **Command:** from W, `node bin/check-mapping.mjs change` and `--strict`.
- **Result:** normal exits 0 with 0 problems and 19 warnings. Strict exits
  1 with 23 problems and 19 warnings. Both are equal to D3 and
  byte-identical to the baseline. No difference to explain.

## Task 4.4: Mapping notes (SR §12a)

- **Method:** the planning note was inserted after the A2 line, separated by
  a blank line. The change note was inserted directly before
  `## change.write`, followed by a blank line.
- **Check:** each note occurs once. The planning and change checkers, normal
  and strict, are byte-identical to the baseline, so they are unchanged
  from 2.3 and 4.3.
- **Result:** pass.
- **Path:** `W/drafts/planning.mapping.md`, `W/drafts/change.mapping.md`.

## Task 5.1: Templates and examples (SR §3.3a, §4, §8)

- **Method:** the exact-once script applied 7 REPLACEs: three sequence
  passages, the template `subject` line and its leading comment, and two
  example `subject` lines. It also inserted the comment sentence before
  "Replace each instruction line with the content." The verifier reports
  OLD=1 for that insertion, as expected, since the anchor stays. The
  Verification sections were added at the two files' ends, each after a
  blank line.
- **Check:** `grep -rn "subject: meaning\|sequence | meaning)" K/templates`
  and `grep -rn "superseded sequence entry is an open question"
  K/templates` both return nothing (exit 1). `## Verification` occurs once
  in `K/templates/change-ledger/evidence.md` and once in
  `K/templates/examples/change-ledger/evidence.md`.
- **Result:** pass. The reach-layer lists that end in `meaning | plan |
  delivery` are unchanged, as SR §4 requires.
- **Path:** `K/templates/idea-ledger/review.md`,
  `K/templates/change-ledger/evidence.md`, and
  `K/templates/examples/{idea-run.md,timeline.md,idea/sequence.md,idea-ledger-run.md,idea-ledger/review.md,change-ledger/evidence.md}`.

## Task 5.2: Infrastructure and context-transitions docs (SR §12, §12b)

- **Method:** SR's code blocks were extracted verbatim from SR. The §12b
  block is indented inside an SR list item, so its indent was removed
  first. The first attempt's extractor missed that block and failed an
  assertion before any write, and was then corrected. The three numbered
  questions were replaced as one span. The overlap bullet was inserted
  after the "Overlap is checked at two layers" bullet. Line 25 and the two
  `context-transitions.md` strings were REPLACEd exactly once.
- **Check:** `## Open questions` is unchanged (line 588). It is followed by
  the "All three were answered" line and answers 1 to 3. The overlap bullet
  occurs once, line 25 reads `reviewer, worker`, and both
  `context-transitions.md` NEW strings occur once.
- **Result:** pass.
- **Path:** `K/docs/infrastructure-requirements.md`,
  `K/docs/context-transitions.md`.

## Task 6.1: STATUS records (SR §13.1)

- **Method:** SR's two code blocks were inserted verbatim. The
  decision-log entry went directly before `## Open questions (asked
  2026-10-18)`, after the 2026-10-27 browser-tool entry, with no blank
  line, following the log's contiguous layout. The A3 section went after
  the Remediation R3 paragraph, before `## Checkpoint move 791b4317`. The Q6
  line was REPLACEd once.
- **Check:** the entry, the section and the Q6 NEW string occur once each,
  and the Q6 OLD string occurs 0 times. The entry starts at line 1346
  inside `## Decision log` (309) and before `## Open questions` (1388). The
  section is at line 246.
- **Result:** pass.
- **Path:** `W/STATUS.md`.

## Task 6.2: HANDOFF and for-owner records (SR §13.2, §13.3)

- **Method:** each mark was appended to the end of the single line holding
  its item or anchor, and the script required exactly one matching line
  for each. The two §b Frame REPLACEs were exact-once. Item 41 was taken
  verbatim from SR and inserted after item 40, before `## d.`.
- **Check:** "Answered" occurs on 8 items (10, 12, 13, 15 to 19) and
  "Human Acceptance readings" on 3 (20, 21, 28). The diff against the
  pre-edit HANDOFF changes only the Frame line and those 11 items, and adds
  item 41. Items 11 and 14 are byte-identical to before. The "Decided"
  marks are 2 in planning for-owner (kind, "Proposed"), 4 in frame
  for-owner (A1, templates Q2, propagation 7, Pending you), 3 in change
  for-owner (R44, R183, R198) and 1 in frame mapping Q6. In the Pending you
  paragraph, the `proposal.md` front matter clause was left unchanged.
- **Result:** pass.
- **Path:** `W/HANDOFF.md`, `W/conversion/{planning,frame,change}/for-owner.md`,
  `W/drafts/frame.mapping.md`.

## Task 7.1: Automated Evidence 1 to 4

### Automated Evidence 1: The mapping checkers show no new problems

- **Claim:** after delivery, the problem counts equal design D3, and every
  changed warning count is explained.
- **Command:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame and change.
- **Result:** pass. All six after runs are byte-identical to the before
  runs (`cmp`): planning 0/0 and 0/0; frame 0 problems, 36 warnings, and
  strict 1 problem (R475b), 36 warnings; change 0 problems, 19 warnings,
  and strict 23 problems, 19 warnings. No warning count changed, so none
  needs explaining. The new topics and the `integrate-paths` command raise
  no warning, because the checker does not require mapping rows for
  catalogue items.
- **Path:** `evidence/before-*.txt`, `evidence/after-*.txt`.
- **Limitation:** the checker proves row and destination coverage, not
  whether the wording is faithful. That is covered by Automated Evidence 3
  and Human Acceptance 1.

### Automated Evidence 2: The framework text and the server still check

- **Command:** from `openspec-kit2/`, `node --input-type=module -e "…
  check(parse(readFileSync('framework.md','utf8'))).length"` (the
  HANDOFF §d form), and `node bin/check-server.mjs`.
- **Result:** pass. The `framework.md` check prints 0. `check-server` exits
  0 with "0 problems". Its `/api/drafts` route line reports "1 problems
  reported". The same line appears when `check-server` runs on a `git
  archive` of base `e2e2d685` (in `/tmp`, with `--kit` pointing there), so
  that problem predates this change.
- **Path:** `evidence/after-framework-check.txt`,
  `evidence/after-check-server.txt`.
- **Limitation:** `framework.md` is not edited by this change (boundary),
  so its check is a regression guard only.

### Automated Evidence 3: Every SR edit landed exactly once

- **Command:** `python3 evidence/scripts/landing.py`. It counts, with
  Python's `str.count`, which is equivalent to `grep -cF`:
  - every one-line NEW string from the task operation lists
    (`evidence/scripts/ops*.json`; 1 each);
  - every REPLACEd OLD string (0 each);
  - the Notes, Kit source, ledger and mapping lines and the first lines of
    the §12, §12b and §13.1 blocks (1 each);
  - the heading counts `^## integrate-paths` (1), `^## command:integrate-paths`
    (1), `^## (findings-route|how-to-work|how-to-read-a-step) ` (3), and
    `**Summary:**` in `frame.md` (6, all between `# Preamble` and `# Rules`)
    and in `change.md` (1);
  - the two template greps (0 hits each);
  - `## Verification` in the evidence template and the evidence example
    (1 each);
  - the per-item HANDOFF marks, items 11 and 14 left unmarked, and the
    for-owner "Decided" marks.
  The Summary label and the provenance tag, which SR repeats on purpose,
  are counted only with their surrounding text.
- **Result:** pass. 128 checks, 0 exceptions.
- **Path:** `evidence/after-landing.txt`; scripts in `evidence/scripts/`.
- **Limitation:** for the comment sentence inserted before "Replace each
  instruction line with the content." in the evidence template, only the
  NEW count applies, because that anchor stays.

### Automated Evidence 4: Agent-read text hygiene

- **Command:** `python3 evidence/scripts/hygiene.py`. It greps for
  `2026-|owner,|A3|PA[0-9]|H[0-9]` in 36 NEW agent-read strings: the
  steps, Asks, the Statement, Definitions and Write rules of SR §1 to §8
  (including the §3.3a example passages, the §4 template line and the §8
  Verification bodies), §9.1's Definition, §9.3's sentence, §10.1's two
  sentences, the four §11.2 Summaries, and the three §11.3 Summaries and
  Statements. Notes, Kit source, mapping rows and the §11.1 intro line are
  excluded, as the plan specifies.
- **Result:** pass. 0 strings with hits.
- **Path:** `evidence/after-hygiene.txt`.
- **Limitation:** the §8 example Verification body names commit
  `d8e4f21`. That is example content, not a date or attribution, and the
  pattern does not match it.

## Task 7.2: Automated Evidence 5

### Automated Evidence 5: Boundaries held and validation passes

- **Claim:** only the paths listed under Boundaries changed, strict
  validation passes, and the staged whitespace check exits 0.
- **Command:** `git diff --cached --name-only $(git merge-base HEAD main)`
  after `git add -A` (base `81a1ffe6`); `openspec validate
  answer-conversion-open-questions --strict`; `git diff --cached --check
  81a1ffe6`, run over every staged path with no exclusions, which is
  stricter than the standard's form that excludes captured outputs.
- **Result:** pass.
  - Changed outside the change folder: the 7 W drafts files, plus W
    `conversion/frame/catalogue-additions.md`, `conversion/change/ledger.md`,
    the three `conversion/*/for-owner.md`, `STATUS.md` and `HANDOFF.md`; the
    10 K template and example files listed in the proposal; and K
    `docs/context-transitions.md` (2 lines: row 3 and Q3) and
    `docs/infrastructure-requirements.md`.
  - Nothing under `openspec-kit2/framework.md`, `openspec-kit2/schema/`,
    `W/bin/`, `K/bin/`, the roadmap files, the audit files, `.openspec-kit/`
    or `.agents/` changed.
  - Validation reports "Change 'answer-conversion-open-questions' is
    valid" (exit 0). The whitespace check exits 0. It is rerun on the final
    staged checkpoint under task 7.3.
- **Limitation:** none.

## Task 8.1: Change Review round 1 corrections (SR §15.1 to §15.4)

- **Method:** `evidence/scripts/sr15.py` reads each OLD and NEW string from
  SR §15 and refuses any OLD string that does not occur exactly once. Its
  operations are saved in `evidence/scripts/ops81.json`. Every OLD string
  matched once. The §15.4 NEW text replaces the end of a wrapped line in
  decision-log item (6), so that source line is now longer. The rendered
  text is the same.
- **Check:** each NEW string occurs once and each OLD string 0 times, in
  `W/drafts/frame.mapping.md` (§15.1, §15.3), `W/drafts/planning.mapping.md`
  (§15.2) and `W/STATUS.md` (§15.4). From W, `node bin/check-mapping.mjs`
  normal and `--strict` for planning and frame.
- **Result:** pass. All four checker outputs are byte-identical (`cmp`) to
  the round 1 `evidence/after-{planning,frame}[-strict].txt`: planning 0/0
  and 0/0; frame 0 problems, 36 warnings, and strict 1 problem (R475b), 36
  warnings.
- **Path:** `W/drafts/frame.mapping.md`, `W/drafts/planning.mapping.md`,
  `W/STATUS.md`.

## Task 8.2: Evidence corrections and §15 results

- **Line numbers (Review Finding 4):** task 3.2's numbers were measured
  before task 3.3 added the preamble topics. They now give the final
  checkpoint's lines, from `grep -n` on `W/drafts/frame.md` after task 8.1
  (round 2 does not edit `frame.md`).
- **Landing (Automated Evidence 3, §15):** the §15 counts are recorded under
  task 8.1: 4 NEW strings once each, 4 OLD strings 0 times. Rerunning
  `evidence/scripts/landing.py` gives output identical to
  `evidence/after-landing.txt` (128 checks, 0 exceptions), so no round 1
  edit was disturbed.
- **Hygiene (Automated Evidence 4):** the §15 edits are two mapping cells,
  one mapping-cell separator and one decision-log record. They add no
  agent-read text, so they add no hygiene strings. Rerunning
  `evidence/scripts/hygiene.py` gives output byte-identical to
  `evidence/after-hygiene.txt` (0 strings with hits).
- **Checkers (Automated Evidence 1):** as task 8.1 records, the planning and
  frame outputs are byte-identical to the round 1 after runs. The change
  ledger's files are not touched in round 2.
- **Result:** pass.

## Task 8.3: Automated Evidence 5 rerun and pre-integration check

- **Command:** after `git add -A`, `git diff --cached --name-only` against
  the base `81a1ffe6`; `openspec validate answer-conversion-open-questions
  --strict`; `git diff --cached --check 81a1ffe6` over every staged path.
- **Result:** pass. Round 2 changes `W/STATUS.md`,
  `W/drafts/frame.mapping.md` and `W/drafts/planning.mapping.md`, plus files
  in this change folder. Outside the change folder, the full diff against
  the base still holds the same 24 Boundaries paths as task 7.2. Nothing
  under the do-not-touch paths changed. Validation reports "Change
  'answer-conversion-open-questions' is valid", and the whitespace check
  exits 0.
- **Ordering (CR-1):** tasks 8.1 to 8.3 were ticked and staged before the
  pre-integration check ran, so the recorded tree differs from the
  checkpoint only in this file.

## Human Acceptance (pending)

- **Human Acceptance 1: The answers are carried as given.** Pending the
  owner's reading of this record and the A3 decision-log entry.
- **Human Acceptance 2: Spot-read of the planning drafts (HANDOFF #20).**
  Pending. Last, after Human Acceptance 1.
- **Human Acceptance 3: Review of the change drafts (HANDOFF #21).**
  Pending. Last.
- **Human Acceptance 4: Read the infrastructure §3 rewrite (HANDOFF #28).**
  Pending. Last.

## Pre-integration check (round 1, superseded)

Tree `4f014b81` predates the task 7.3 tick (Change Review CR-1).

```text
pre-integration check: pass
tree: 4f014b81da0e0946ef0ca6aa2e6f13402050c137
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 198142ms
summary: tests 527, pass 525, fail 0, skipped 2; mode=full base=81a1ffe6e9c7af23507214d5fe4050ea268df140
```

## Pre-integration check (round 2)

```text
pre-integration check: pass
tree: bc6a86428a92cc376775fce597b9d6f8b779d409
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 171907ms
summary: tests 527, pass 525, fail 0, skipped 2; mode=full base=81a1ffe6e9c7af23507214d5fe4050ea268df140
```

## Human Acceptance: new work raised at acceptance

- **HANDOFF §c item 42** (owner, 2026-11-02): stops only where a step's
  `Stop` field permits one. Any other owner decision is re-routed to
  `review.dispose` for disposition, with upstream corrections when it bears
  on protected meaning. The owner kept A3's landed `blocked-route` text ("we
  can leave it"), and A4a reconciles the two. Recorded under Human
  Acceptance 2 to 4's new-work rule. It is not an A3 defect.

## Change Complete

- **Acceptance:** the authoritative Human Acceptance entry is
  `findings.md` § "Human Acceptance (authoritative entry)": Human
  Acceptance 1 to 4 passed, and completion was approved with the owner's
  "Accept and complete" (2026-11-03). It supersedes the "Human Acceptance
  (pending)" section above, which is kept as written.
- **Checkpoints:** accepted **A** `6b5cb8f232122a5e949fe6c4b24ef31734d7f25f`;
  target **T** `main` = `origin/main` =
  `81a1ffe6e9c7af23507214d5fe4050ea268df140`, the change's base.
- **Specs:** `skip_specs: true`, no delta files. Nothing to synchronize.
- **Links:** the change folder has no Markdown links or images, and nothing
  outside it refers to the active path. No rewrites. The scripts under
  `evidence/scripts/` name the active path. They are preserved delivery
  evidence and are not rerun after archive, so they are left unchanged.
- **Roadmap:** origin `roadmaps/action-framework-conversion/roadmap.md` item
  "A3. The owner's open questions", read at **T**. The edit unit is its
  one-line `- **Status:** Proposed.`, replaced with the Done entry that links
  the archive. Entry state: the file existed with bytes equal to **T**
  (sha256 `697511aa59bb48d265a55bf18208307436e47c548cd55ea92227cd2cdcfb8ff1`).
- **Rehearsal:** `openspec-archive-rehearsal.mjs --target-ref <T>
  --run-integration-check --roadmap-file <roadmap>`: `passed`. Whitespace
  checks `synchronized-specs` and `prospective-integration` exit 0 with no
  findings. `specCombination` passed with no comparisons.

```text
pre-integration check: pass
tree: 7c571f78ecdb62d061b38105f982b573d858db58
target: 81a1ffe6e9c7af23507214d5fe4050ea268df140
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d (from T; the change branch's declaration is identical)
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 175218ms
summary: tests 527, pass 525, fail 0, skipped 2; mode=full base=81a1ffe6e9c7af23507214d5fe4050ea268df140
```

### Archive and validation

- **Archive:** `openspec-native.mjs archive answer-conversion-open-questions
  --json --yes`: exit 0, archived as
  `2026-11-03-answer-conversion-open-questions`, `specsUpdated: false`, no
  warnings. The active path no longer exists.
- **Comparison:** `--compare-synced` against the saved passing rehearsal:
  `passed`, no divergent paths.
- **Specs:** `openspec/specs/` is unchanged from **T**, and `validate --specs
  --strict` passes.
- **Roadmap link:** the A3 Done entry's link resolves to the archive
  directory.
- **Strategy:** the accepted delivery differs from the A3 item in three
  places, so the roadmap gets a separate Roadmap Develop reconciliation
  after integration. HANDOFF #14 stays with A1 and A4, though the A3 outcome
  lists items 12 to 21. H7 moves to C1. HANDOFF §c item 42 is new input for
  A4a. None of these is written here.

### Pre-integration check on the integrated tree (step 11)

**X** (rehearsal tree) `7c571f78ecdb62d061b38105f982b573d858db58`; **C**
`608e7f7f`; **T** `81a1ffe6`. **T** is an ancestor of **C**, so **I** is
**C**'s tree. The check ran through `./osgk integration-check run` on a
throwaway commit `42eaa0ac` (parents **T** and **C**, no ref). There was one
run, because the declaration is the same at **T** and **C**.

```text
pre-integration check: pass
tree: 17a8460df83ada88f85cad6a13ac7ee32ab899d2
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0 (mode=full; 527 tests, 525 pass, 0 fail, 2 skipped)
duration: about 171s
```

The used-packet drift check does not apply, because the plan used no
improvement packets. **T** did not move after the rehearsal, so the spec
paths are unchanged.
