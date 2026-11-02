# Evidence: clean-planning-mapping

W is `roadmaps/action-framework-conversion/workspace/`. Checker runs are from W
unless stated. Captured outputs are under `evidence/`. Governing text:
`drafts/settled-realization.md` (SR) with its Plan Review round 1 corrections
(C1 to C5).

## Execution log

### 1.1 Baseline (before any edit, at 2836b7d1; workspace content equals main@5ecaeea7)

`node bin/check-mapping.mjs <ledger>` and `--strict`, saved to
`evidence/before-<ledger>.txt` and `before-<ledger>-strict.txt`:

| Checker | Normal | Strict |
| --- | --- | --- |
| planning | 0 problems, 27 warnings | 0 problems, 27 warnings |
| frame | 0 problems, 36 warnings | 1 problem, 36 warnings |
| change | 0 problems, 19 warnings | 23 problems, 19 warnings |

All six counts equal design D3. No difference.

### 2.1 Ledger (SR §1.1 to §1.4)

Applied by a scripted exact-cell replacement that asserts each row's old
destination before editing. R140b, R944, R983 → `rule:review.isolation` with
the §1.1 note; R601c → `action:change.propose/step:review-solution` with the
§1.2 note; R1221 appended directly after R1220 (the last row) with SR's text
verbatim; the nine review-sequence rows keep their destination and gain
`; A2: Part A G91`, and R480 gains the §1.4 frozen-packet note after it. SR's
wrapped note lines were joined with single spaces. Check: the task's grep shows
each row with its new destination or note; checker row count 1531 → 1532 (`grep -c "^| R"` also counts the `| Row |` header: 1532 → 1533);
`git diff --stat` 14 lines changed + 1 added; no row deleted or renumbered.

### 2.2 Distillation: G31, Part A groups, Part F, Counts (SR §2.1, §2.2, §2.4 with C1, C4, C5)

Applied by exact single-occurrence replacements. G31: `R1220 (supersedes R75; …)`
inserted after `R800` inside the row list, before the existing "(Declared …)"
parenthetical (the Rows line's list ends there; mechanical placement). G91
after G21's Cut paragraph (C1); G92 then G93 after G26's Cut paragraph (C1);
Part F immediately before `## Awaiting the owner`, after G90 (C4); the A2
paragraph appended after the last Counts paragraph, before `#### G89` (C5).
Group and Part F text is SR's verbatim. Check: `grep -n "^## \|^### \|^#### G9[0123]"`
shows G91 at 191 (inside `### idea.propose-sequence`), G92 at 241 and G93 at 249
(inside `### change.propose`), all before `## Part B` at 257; Part F at 720,
between G90 (714) and `## Awaiting the owner` (733).

### 2.3 Part B headings, G28 move, G86/G87 notes (SR §2.3 with C2, C3)

Applied by exact single-occurrence replacements. Headings G28 (unchanged id),
G34, G35, G36, G37, G38, G39 rewritten to SR's text; the G28 group (heading,
Rows, rewritten parenthetical) moved to immediately before G34 under
`### Held for review` (C3); G34's Rows line split by current destination with
SR's parenthetical; G36 Rows `none.`; G37's Rows regrouped by the five current
destinations SR lists (each confirmed against the ledger's Destination column),
keeping the line's closing "(Execution is approved once here …; C1 decided.)"
parenthetical, which is not a grouping; the Part B intro sentence appended.
G38 and G39 Rows lines kept (SR: "Keep the Rows lines"). Formatting: element ids
with a kind prefix in the new headings (`action:`, `rule:`, `profile:`) are in
code spans, following the file's heading convention, which SR's code-span
notation cannot show; the checker reads only row ids, not headings. C2 notes:
each appended at the end of its group's Surviving statement paragraph, where the
quoted text ("goes to review.sequence", "until a review routes a meaning
correction back") stands (audit-rerun PA35: "prose name retired destinations").
Check: a set comparison of row ids on Part B `**Rows.**` lines at HEAD versus
now. Removed: exactly R140c, R143, R144, R480, R483, R484, R953, R975, R1001 and
R601c. Added: R1220 only (G31, task 2.2). 103 → 94.

### 2.4 Planning checker after ledger and distillation

`node bin/check-mapping.mjs planning` and `--strict`, saved to
`evidence/mid-planning-2.4.txt` and `mid-planning-2.4-strict.txt`: 1532 rows,
0 problems and 0 warnings in both (before: 27 warnings). Matches design D2 step 2.

### 3.1 planning.md (SR §3.1 to §3.5)

Applied by exact single-occurrence replacements anchored on surrounding lines:
`review-sequence` step 5 text and its own Ref line; `review-solution` text and
its own Ref line (the Ref under `Of: what-solution`); the spec-conflict sentence
after "the inventory is only an overview." in `what-solution` (line 259 only;
the fact Definition at line 498 untouched); the `change.propose` Purpose
sentence (line 250 only; line 186 untouched); the two Notes appends, each as a
new last line of its action's Notes. Check: each of the eight NEW strings occurs
exactly once; the replaced OLD strings ("the material differences; alternatives
not considered", "the first item is marked.") occur 0 times; "Nothing here starts
implementation" and "the inventory is only an overview." each still occur twice
(the untouched occurrences, plus the edited occurrences as prefixes of the new text).

### 3.2 Rule edit and provenance lines (SR §4.1 to §4.4)

`drafts/rules.md`: the explore-stance "In a review" probe now ends "trade-offs,
hidden coupling and reversibility."; SR's sentence appended to the end of that
rule's Kit source; under `## review.isolation` only, "No planning group."
replaced with SR §4.2's text. `drafts/rules.mapping.md`: one dated paragraph
under the title recording §4.1 and §4.2. SR gives no verbatim text for it, so it
is composed only from SR §4.1 and §4.2 wording. `drafts/frame.md`: " Planning
G34 (R141) (A2, 2026-11)." appended to profile `reviewer`'s Kit source. Check:
"No planning group." now occurs twice, under `## build.coding` and
`## docs.agent-instructions`, both untouched.

### 3.3 planning.mapping.md (SR §5)

Added SR's eight rows verbatim. SR gives no position within each table, so each
new step row goes directly after the step it reviews (`review-intent` after
`write-intent`, `review-sequence` after `write-sequence`, `review-meaning` after
`write-meaning`), and each `idea-ledger › review` record row goes after that
action's existing record rows. Renamed the "Review on `what-solution`" row to
`step \`review-solution\` (review)`; its Groups are now "G87, G6, G92", its Rows
gain "; R601c", and its Note gains "; Refs minimum-sufficiency and explore-stance;
later-item clause (A2)". The dated A2 paragraph is the first paragraph under the
title. Check: every `| ` table line in the file has 4 columns (78 lines, 3 inner
separators each).

### 3.4 Planning checker after drafts

`evidence/mid-planning-3.4.txt` and `mid-planning-3.4-strict.txt`: 1532 rows, 0
problems and 0 warnings in both.

### 4.1 `command:record-header` declared (SR §6.1 to §6.4, PA29)

SR's text applied verbatim: `## command:record-header` appended to
`W/conversion/frame/catalogue-additions.md`; the `## record-header · Record
header` command entry inserted under `# Commands` between `plan-readiness` and
`reviewer-dispatch`; the preamble Statement now reads "writes through the
`record-header` helper;"; the Commands table row added to `frame.mapping.md`
between the `plan-readiness` and `reviewer-dispatch` rows. Check:
`grep -n "^## record-header" drafts/frame.md` → line 34 (under `# Preamble`, line
5) and line 345 (under `# Commands`, line 156); exactly two hits.

### 4.2 Frame checker after the new command

`evidence/after-frame.txt` and `after-frame-strict.txt` are byte-identical to the
before-runs (`diff` empty): 0 problems and 36 warnings; strict 1 problem (R475b)
and 36 warnings. Equals design D3; no difference to explain.

### 5.1 R3 launch prompt as record (SR §7)

Wrote `W/conversion/propagation/launch-prompt-remediation-r3.md` (new, 144
lines) in the shape of `launch-prompt-remediation-r2-r4.md`. It has a head note
(R3 ran as governed change `clean-planning-mapping`, roadmap A2; the judgments
were settled by the planner, Fable 5.1 medium, and applied by Change Execute,
Opus 5.5 medium, so no session was launched from it); the same working-tree
audit.md warning; and one fenced block with Read only, Apply (SR §1 to §6
condensed), Check (SR §9) and Commit parts. Check: the Apply part names exactly
the nine files SR §1 to §6 write (planning ledger and distillation;
drafts/planning.md, planning.mapping.md, rules.md, rules.mapping.md, frame.md,
frame.mapping.md; conversion/frame/catalogue-additions.md) and no other. The
Commit part names `STATUS.md`, `progress.md` and the prompt file.

Observations for the planner (no edit made): the R3 items PA16, PA17, PA18 and
PA29 as this change uses them are in `audit.md` Part 5 (lines 298 to 302),
identical at `3511abe` and in the working tree. Design's Context names
`audit-rerun.md` rows PA16 to PA35, but there the same numbers name other
items: PA16 there is `review.correction-routing`, and PA29 there is
`infrastructure-requirements.md`. The prompt's Read only part points at
`audit.md`. The working-tree warning is copied as SR §7 requires; in this
worktree, `audit.md` currently has no uncommitted changes.

### 5.2 STATUS.md and progress.md (SR §8)

`W/STATUS.md`: the "R3: deferred …" line in "Next step" replaced with SR's line,
verbatim. A new eight-line section, "## Remediation R3 (2026-11, roadmap item
A2)", sits directly after "## Checkpoint move fdc4dc43 → 64424a6f (2026-11-02)",
summarizing what moved, what was absorbed and what was dropped with its reason.
`W/conversion/planning/progress.md`: one dated A2 entry appended at the end
(the file is chronological). It lists the groups added or moved, the rows
re-pointed, R1221, the draft clauses and the checker counts before (1531 rows,
0/27) and after (1532 rows, 0/0). Check: `grep -n "R3: done 2026-11" W/STATUS.md`
hits once (line 98).

### 6.1 Automated Evidence 1 to 3 (final runs)

- Planning: `evidence/after-planning.txt` and `after-planning-strict.txt`: 1532
  rows, 0 problems and 0 warnings in both.
- Change: `evidence/after-change.txt` and `after-change-strict.txt` are
  byte-identical to the before-runs: 0 problems and 19 warnings; strict 23
  problems and 19 warnings.
- Frame: see 4.2 (byte-identical to before; the frame files were last written
  in 4.1).
- Framework check from `openspec-kit2/` (SR §9 one-line command):
  `evidence/after-framework-check.txt` prints `0` (base also `0`,
  `before-framework-check.txt`).
- `node bin/check-server.mjs` from `openspec-kit2/`: `evidence/after-check-server.txt`
  ends "0 problems". Its `/api/drafts` line reports "6 actions, 1 problems
  reported": a count shown by the drafts view, not a checker failure. A run on an
  extract of the base tree (`git archive 2836b7d1`, run in /tmp) gives byte-identical
  output (`evidence/before-check-server.txt`), so this problem is pre-existing and
  unchanged by this delivery.

### 6.2 Automated Evidence 4 and 5

**4. Ten rows in Part A.** All nine review-sequence rows (R140c, R143, R144,
R480, R483, R484, R953, R975, R1001) are in G91's Rows (Part A), each Note ending
`; A2: Part A G91`; R601c is in G92's Rows (Part A), its Note carrying the A2
re-point. G91's Cut holds R480's frozen-packet clause, as SR requires.

**5. Hygiene grep** over the six edited drafts (`evidence/hygiene-grep.txt`).
Every term's hit count is equal to or lower than at the merge-base, so this
delivery added no hits. The only added lines that match any term are two Kit
source lines: `record-header`'s "schema §8a" and `planning.explore-stance`'s
pre-existing "(owner, 2026-10-25 …" text. Both are provenance, which is allowed.
- Zero hits: "replaces the `check-", ".;", "entry;)", "planning ledger",
  "review.delivery.dispose", "Change Update", "planning-record", and "schema §"
  inside Records lines (planning.md and rules.md: 0 at base and now).
- "Review on `": 1 hit, in `planning.mapping.md` (base 2). It is a mapping row
  naming the historical destination, provenance rather than agent-read text. The
  renamed `review-solution` row removed the other hit.
- "(owner, 2026-": planning.md 3 (Notes, lines 71, 140, 326),
  rules.md 1 (Kit source), rules.mapping.md 1. All are in Notes, Kit source or a
  mapping file, and the counts are unchanged.
- "parked" (planning.mapping.md 11, rules.mapping.md 1), "review.plan.dispose"
  and "review.plan\b" (rules.mapping.md 1 each), "review.sequence" (2) and
  "review.meaning" (4) in planning.mapping.md: all in mapping files, which record
  retired destinations and history; none is in agent-read text; counts unchanged.
- "resum": planning.md:411 (`idea-ledger` Definition, "there is no entry kind
  for a resumption", a legitimate negative); frame.md:422 (a command Definition,
  "rediscovered at entry, resumption, handoff …", about a session resuming, not
  the retired parked-state resumption); planning.md Notes lines and
  planning.mapping.md are history. Counts are unchanged.
- Noted, not in the grep's classes: frame.md:7 (the preamble Statement) contains
  "schema §4's text". It is pre-existing, not in a Records line, and not on a
  line this change edits. It is left for the owner's draft adoption.

No unexplained retired term in agent-read text, so nothing returns to the planner.

### 6.3 Automated Evidence 6

- Boundaries: the merge-base is `5ecaeea7`. `evidence/diff-names.txt` lists the
  tracked diff plus new files: 42 paths. Each one is a SR §10 path (the planning
  ledger, distillation and progress; the six drafts; the frame
  catalogue-additions; the new R3 prompt; STATUS.md) or is inside the change
  folder. A filter for anything else printed nothing.
- `openspec validate clean-planning-mapping --strict`: "Change
  'clean-planning-mapping' is valid" (`evidence/validate.txt`). The run noted
  that `skip_specs` is set, so zero deltas are accepted.
- `git diff --cached --check <merge-base>` after staging: exit 0
  (`evidence/diff-check.txt` is empty). The first run flagged trailing spaces in
  `evidence/hygiene-grep.txt`, a capture of my own whose `cut -c1-200` had ended
  lines on a space. I stripped them, and the re-run exits 0. No delivered file was
  affected.

### 7.1 G38 and G39 Rows lines (SR correction C6, CR-1)

Replaced the two `**Rows.**` lines in `W/conversion/planning/distillation.md`
with C6's text, copied from SR by script. Row-id sets unchanged (asserted by
the script): G38 R602b, R697, R1017; G39 R690b, R565b. Planning checker,
normal and strict: 1532 rows, 0 problems, 0 warnings, byte-identical to
`evidence/after-planning.txt` and `after-planning-strict.txt`.

### 7.2 R3 record working-tree wording (SR correction C7, CR-3)

In `W/conversion/propagation/launch-prompt-remediation-r3.md`, replaced the
head note's two warning sentences and the prompt block's warning sentence with
C7's text verbatim; only those two paragraphs were rewrapped. The model line
is unchanged. `grep -c "has uncommitted changes"` on the file: 0.

### 7.3 CR-2 attribution and final pre-integration run (CR-2, CR-4)

Rerun dispositions below now record PA35's planning part as absorbed,
matching the proposal's Origin. The four items this change resolves are
`audit.md` Part 5 PA16, PA17, PA18 and PA29; `audit-rerun.md` reuses those
numbers for other items. The final pre-integration run is recorded under
"Pre-integration check, final run" below, in this file only.

## Acceptance results (stable labels)

| Label | Claim | Command or observation | Result | Path | Limitation |
| --- | --- | --- | --- | --- | --- |
| Automated Evidence 1 | Planning checker clean | from W, `node bin/check-mapping.mjs planning` and `--strict` | 1532 rows, 0 problems, 0 warnings, both modes (base 1531 rows, 0/27) | `evidence/after-planning.txt`, `after-planning-strict.txt`; before in `before-planning*.txt` | none |
| Automated Evidence 2 | Frame and change unchanged | from W, `frame` and `change`, normal and strict, before and after | byte-identical to before: frame 0/36 (strict 1, R475b); change 0/19 (strict 23); no difference to name | `evidence/{before,after}-{frame,change}{,-strict}.txt` | strict problems are pre-existing step-placeholder findings in ledgers this change does not write (proposal Origin) |
| Automated Evidence 3 | Framework text and server check | from `openspec-kit2/`: SR §9 one-line framework check; `node bin/check-server.mjs` | framework `0`; server "0 problems" | `evidence/after-framework-check.txt`, `after-check-server.txt`; base runs `before-*` | the drafts view's "1 problems reported" is pre-existing, byte-identical on a base-tree extract (see 6.1) |
| Automated Evidence 4 | Ten PA16 rows in Part A | script over distillation G91/G92 Rows and ledger Notes | 9 rows in G91 with `; A2: Part A G91`; R601c in G92 with its A2 note; G91 Cut names R480's frozen packet, R144/R953/R1001's roadmap.md question and Stage 1/2 as phases; G92 Cut names "Plan Review" as the reviewer | `W/conversion/planning/distillation.md`, `ledger.md` (see 6.2) | none |
| Automated Evidence 5 | Draft hygiene | SR §9 grep list over the six edited drafts | every hit explained; no count rose against the merge-base; no retired term in agent-read text | `evidence/hygiene-grep.txt` (see 6.2) | pre-existing "schema §4's text" in the frame preamble Statement is outside the grep's classes; left for draft adoption |
| Automated Evidence 6 | Boundaries, validation, whitespace | `git diff --name-only <merge-base>` plus new files; `openspec validate clean-planning-mapping --strict`; `git diff --cached --check <merge-base>` | only SR §10 paths and the change folder; valid; exit 0 | `evidence/diff-names.txt`, `validate.txt`, `diff-check.txt` | none |
| Human Acceptance 1 | Owner satisfied with the clean planning mapping | owner reads `evidence.md`, G91 to G93, Part F and the four `planning.md` clauses | **passed** (owner 2026-11-02, "Yes, I accept. Please complete."; see Change Review section) | `evidence.md` | the owner decided from the planner's summary and this record |

## Rerun dispositions (proposal Origin; `audit-rerun.md` not edited)

- Absorbed here: PA35's planning part (the three re-points and the held
  headings; CR-2), the R267a citation (Part F) and the G86 and G87 notes (C2).
- Left for A3 or A4a: PA20 (idea.intent contingency wording), PA32 and PA33
  (support-material and deferrable-question homes, which need new text) and
  PA35's frame G62 heading. Also for A4a: Part A G17 and G21 still say
  `review.sequence` in their surviving statements.

## Limitations

- No live agent behaviour check: the workspace is non-normative and no
  installed agent reads it (proposal Evidence and Acceptance Plan).
- Two compositions without verbatim SR text: the `rules.mapping.md` A2 head
  paragraph (composed from SR §4.1 and §4.2, see 3.2) and the R3 prompt's
  condensed Apply part (from SR §1 to §6, see 5.1).
- For the planner: the audit numbering note in 5.1 (`audit-rerun.md` reuses
  PA16 to PA35 for other items; this change follows `audit.md` Part 5).

## Pre-integration check, first run (delivery at 047662f4)

The first run, on the staged initial delivery (before this record was added).
Its tree is not the delivery tip (CR-4); the final run below supersedes it. The full output is in `evidence/pre-integration-check.txt` (519 tests,
517 pass, 0 fail, 2 skipped).

```
pre-integration check: pass
tree: 1a3e492e91d93536a5b08362a6ec16b709c8aeab
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 172330ms
```

## Pre-integration check, final run (remediation, task 7.3)

`./osgk integration-check run` on the staged remediation, as the last step
before the checkpoint and before this record was added (519 tests, 517 pass,
0 fail, 2 skipped). The recorded tree equals the `execute:` successor to
`047662f4` apart from this file. No capture file was added or updated.

```
pre-integration check: pass
tree: 3b4c6cf27bef01690dd4965688118003367a420a
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 177806ms
```

## Change Review

- **Round 1** at delivery `047662f4`: isolated Stage 1 (claude-bridge/claude-fable-5-1,
  high); findings CR-1 to CR-4, all routed and remediated (`findings.md`).
- **Round 2** at `172bd4d4`: context-integrated; all four resolved; no new
  finding; delivery stable and acceptance-ready. Automated Evidence 1, 2 and
  6 re-verified by the planner at `172bd4d4`; 3 to 5 unaffected and reused
  from round 1.
- **Human Acceptance 1:** **passed**. Owner, 2026-11-02, in the planner
  session after the round 2 presentation and a plain-language summary: "Yes,
  I accept. Please complete." The owner's observation was the summary and the
  evidence as presented; the branch content was not yet visible in the
  owner's main checkout, which the planner explained. Completion approved by
  the same words.

## Change Complete

### Completion guard (2026-11-02)

- **A** `59eb7ff5` (accepted; later than Review's `172bd4d4` only in
  `evidence.md` and `findings.md`). **T** `cb2d876f` (`main` = `origin/main`).
  **B** `5ecaeea7`. Policy: balanced.
- `openspec status`: planning complete; apply: 20 of 20 tasks; strict
  validation passes; `skip_specs: true`, no delta files, so no spec sync.
- Links: the change folder has no Markdown links, so there is nothing to
  rewrite. The one incoming reference is the code-span path
  `openspec/changes/clean-planning-mapping/drafts/settled-realization.md` in
  `W/conversion/propagation/launch-prompt-remediation-r3.md` (line 8). It is
  delivered text, not a link, and Completion does not edit it. After archive
  the file is under `openspec/changes/archive/2026-11-02-clean-planning-mapping/`.
- Origin item: roadmap `action-framework-conversion` A2. Read at **T** with
  `git show`. The preparation-entry file equalled **T**'s bytes (sha256
  `3efe2c6b…6b58`, tracked, clean). Edit unit: the one-line Status item
  "Proposed." → "Done; [clean-planning-mapping](../../openspec/changes/archive/2026-11-02-clean-planning-mapping/)."
  No other roadmap text changed.

### Practice archive and pre-integration check

`node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change clean-planning-mapping --target-ref cb2d876f… --run-integration-check --roadmap-file roadmaps/action-framework-conversion/roadmap.md --json`:
status `passed`; whitespace findings none; `specCombination` passed (no
comparisons, no touched specs). One run: the declaration is the same at
**T** and on the branch.

```
pre-integration check: pass
tree: 2423541119346061bc3c7926cd7c8004f6971e1b
target: cb2d876ff085deff60b735d28cbbe5ab6515af3b
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d (from T)
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0 (mode=full; 527 tests, 525 pass, 0 fail, 2 skipped)
duration: 197060ms
```

### Archive

- `node .openspec-kit/bin/openspec-native.mjs archive clean-planning-mapping --json --yes`
  (OpenSpec 1.14.1): archived as `2026-11-02-clean-planning-mapping`,
  `specsUpdated: false`, no warnings. The active folder is gone, and the
  change is only at the archive path.
- `--compare-synced` against the saved rehearsal JSON: `passed`, no paths.
- `openspec validate --specs --strict`: 27 passed, 0 failed.
- Links: none to rewrite (see the completion guard).

### Roadmap reconciliation (once)

The A2 Status change to Done is the only roadmap write in this commit.
Material for Roadmap Develop: the rerun items this delivery left "for A3
or A4a" are PA20, PA32, PA33, PA35's frame G62 heading and the
`review.sequence` wording in Part A G17 and G21. No roadmap item names
them. A2's realized write set also went beyond its boundary sentence, with
owner approval. These go to Roadmap Develop as a separate step after
integration. Completion writes no strategy.

### Pre-integration check on the integrated tree (step 11)

**X** (rehearsal tree) `2423541119346061bc3c7926cd7c8004f6971e1b`; **C**
`2b7f367d`; **T** `cb2d876f`. **T** is not an ancestor of **C**, so **I** =
`git merge-tree --write-tree T C`. Run through `./osgk integration-check run`
on a throwaway commit `c15beff4` (parents **T**, **C**; no ref). One run: the
declaration is the same at **T** and **C**.

```
pre-integration check: pass
tree: b44a6503c6aa9a93534dab31baaebdf60decfd21
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0 (mode=full; 527 tests, 525 pass, 0 fail, 2 skipped)
duration: 201625ms
```

The used-packet drift check does not apply: the plan used no packets
(proposal Packet scan). **T** did not move after the rehearsal, so the spec
paths are unchanged.
