# Evidence: adopt-planning-frame-change-drafts

W is `roadmaps/action-framework-conversion/workspace/`; K is `openspec-kit2/`;
T is `tools/assemble.mjs`; SR is `drafts/settled-realization.md`. Command
outputs are under `evidence/`. Execution started from the stable plan at
`6e97f8c2` (base `f5900359`).

## Summary

Every task is done. All five Automated Evidence checks passed with the
expected counts, and nothing returned to the planner. Human Acceptance 1
and 2 wait for the owner after Change Review. The renderer proof belongs to
C1.

## Automated Evidence

### Automated Evidence 1: The framework text checks clean — passed

- **Claim:** the assembled `framework.md` and the framework server report
  no problems.
- **Check:** from K, `check()` on `framework.md` (task 4.3) and
  `node bin/check-server.mjs` (task 5.3).
- **Result:** `check()` 0 problems (13 actions); `check-server` 0 problems;
  `/api/data` 0 problems; `/api/drafts` 0 actions and 0 problems (base: 6
  actions, 1 problem, the Template value SR §2 removed).
- **Paths:** `evidence/after-framework-check.txt`,
  `evidence/after-check-server.txt`.
- **Limitation:** `check()` checks structure and references, not meaning.
  It reads the forms the current parser knows, so `when:` and the
  two-record Context form are not parsed until C1.

### Automated Evidence 2: Every draft item was adopted, verbatim — passed

- **Claim:** every `##` item of the four drafts, as they stood just before
  assembly, is in `framework.md` exactly once, unchanged apart from SR §9's
  pointer rewrite.
- **Check:** T's report (task 4.2) and `evidence/ae2.mjs` against the
  scratch copy of the drafts (task 4.4).
- **Result:** T reported no errors; 82 of 82 items were found once. The
  status changes are exactly the ten rules the proposal names, each
  `owner` -> `draft`. The 12 items no draft carries are byte-identical to
  base.
- **Paths:** `evidence/assembly.txt`, `evidence/adoption-map.txt`.
- **Reproducible:** the scratch copy in `/tmp/a4a-scratch/` is not kept,
  but the four moved drafts in `W/history/adopted-drafts/` are
  byte-identical to it (`cmp`). The check can be rerun against them, with
  `framework.before.md` taken from `git show 6e97f8c2:openspec-kit2/framework.md`.

### Automated Evidence 3: The mapping checkers are no worse — passed

- **Claim:** problem counts are no higher than design D6, and no warning
  count changed without an SR reason.
- **Check:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame and change: before any edit (1.1), with the edited
  drafts still in place (2.4), and after the move (5.3).
- **Result:** all 18 outputs are byte-identical across the three runs, so
  every count equals D6 and no warning changed.
- **Traceability proof:** the task 2.4 run, made after every SR edit with
  the drafts still in `drafts/`, is the traceability proof of the adopted
  text. The after run reads `framework.md` and skips the checker's
  drafts-only checks (strict step and route resolution, tracing to ledger
  rows, cross-ledger citation warnings), as design D3 states.
- **Paths:** `evidence/before-*.txt`, `evidence/drafts-*.txt`,
  `evidence/after-{planning,frame,change}*.txt`.
- **Limitation:** later edits to adopted items are not traced by any tool
  until C1 or the mapping tool's next owner takes it up (HANDOFF item 43
  (e)).

### Automated Evidence 4: The settled text landed — passed

- **Claim:** each SR NEW string is in its target, each replaced OLD string
  is gone, and no escaped backtick was inserted.
- **Check:** `python3 -I openspec/changes/adopt-planning-frame-change-drafts/evidence/ae4.py`
  (task 7.1).
- **Result:** 112 checks, 0 failed, covering every grep the proposal lists.
- **Path:** `evidence/after-landing.txt`.
- **Limitation:** the greps prove placement and absence, not that the
  wording says what the owner decided; that is Human Acceptance 1.

### Automated Evidence 5: Boundaries held and validation passes — passed

- **Claim:** only the proposal's Boundaries paths changed, the change
  validates strictly, and the staged tree is whitespace-clean against the
  base.
- **Check:** boundary diff against `git merge-base HEAD main`
  (`f5900359`), `openspec validate adopt-planning-frame-change-drafts --strict`,
  and the staged whitespace check (task 7.2, rerun before the checkpoint).
- **Result:** paths within Boundaries only; valid; whitespace check exit 0.
  The captured outputs `evidence/*.txt` are excluded from the whitespace
  check as the standard directs, and there were no findings in unstaged
  paths.
- **Path:** `evidence/after-boundary.txt`.

## Human Acceptance

### Human Acceptance 1: The new wording says what was decided — passed

For the owner after independent review. Read SR §3 to §8 as they landed in
`K/schema/action-schema.md` (§4 "Where a step may stop", §5 "The `when:`
part", §6a's two-record form, §6b, invariants 4, 5a, 12 and 17, §11) and in
`K/framework.md` (`blocked-route`, `findings-route`, `open-items`,
`recovery.bounded`, the `change-ledger` and `research` Write rules,
`idea.intent` Notes, and `idea.propose-sequence`'s single change route and
Notes). Three points need an explicit yes:

- `review.dispose` routes an owner need to the earliest approval stop that
  can ask it and has no stop of its own for it, and that stop asks even when
  the approval is otherwise unchanged, which narrows AU2;
- items 5 and 6, written on the authority the proposal's Origin names;
- the ten rules that changed from `owner` to `draft`: accept the merged
  wording, or name the rules to restore as `owner` in a later change.

Nothing here is inferred as accepted.

**Owner decision (2026-11-03, after the blocker correction and a guided
walkthrough on the tailnet preview of `a7743cb2`):**

- Item 2, as corrected by SR §13: "yes". The re-asking rule stays as written
  (the owner: "I agree with your version, keep it").
- Items 5 and 6: accepted without separate reading. The planner offered them
  as accepted on the evidence unless the owner wanted to look, and the owner
  raised no objection.
- The ten rules: they stay `draft`. The owner: "i looked at them they seem
  right. but approval depends on achievement of the intended behavioural
  outcomes." Their `owner` status waits for measured behavioural outcomes;
  that is not claimed here.

### Human Acceptance 2: Spot-check of the front end — passed

For the owner after independent review: open `/` and `/drafts` and
spot-check a rule, a command, a preamble topic and `idea.intent`. Before
integration this needs a local server run. `check-server` already shows
`/drafts` serving with no drafts and 0 problems; that is support, not the
owner's observation.

**Owner decision (2026-11-03):** "yes", after viewing the tailnet preview
of this branch (`http://100.81.11.57:8766/`).

## Pending real-use proof

C1's renderer rendering `idea.intent` from the adopted text and
reproducing B1's card is C1's proof. It is pending and not claimed here.

## Execution notes

- **Writing:** the adopted and record text is SR's reviewed wording,
  applied verbatim and kept verbatim because the plan requires it and AE2
  and AE4 prove it. The rewrite attempt therefore retained it; rewording
  would change owner-confirmed text. This summary was written plainly and
  checked against the task log below.
- **Method:** edits were made by an exact-match helper that refused any
  anchor not found exactly once. SR's fenced NEW blocks were extracted
  programmatically rather than retyped. No anchor failed, and no T error or
  checker difference occurred, so nothing returned to the planner
  (design D5).
- **Out of SR's scope, left as written:** G86's surviving statement in the
  planning distillation still says "goes to review.sequence", with A2's
  note that the name is retired.

## Task log

### 1.1 Baseline

- **Command:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame and change; from K, `node bin/check-server.mjs`.
- **Result:** equal to design D6. planning 0 problems, 0 warnings (normal
  and strict); frame 0 problems, 36 warnings, and strict 1 problem (R475b),
  36 warnings; change 0 problems, 19 warnings, and strict 23 problems, 19
  warnings. `check-server`: 0 problems; `/api/data` 13 actions, 0 problems;
  `/api/drafts` 6 actions, 1 problem.
- **Outputs:** `evidence/before-*.txt`.

### 2.1 SR §1, retired names in the distillations

- **Result:** each of the four NEW strings occurs once and each OLD string
  returns 0 (exact-match helper; it refuses any anchor not found exactly
  once). The G17 and G21 surviving statements no longer name
  `review.sequence`.
- **Limitation:** G86's surviving statement still says "goes to
  review.sequence". SR §1 does not cover it, and the statement already
  carries A2's note that the name is retired. It is left as written.

### 2.2 SR §2, the `change › drafts` Template line

- **Result:** `grep -c "the target document's own form" W/drafts/change.md`
  is 0, and the entry keeps `  - Write: rewrite`. Only that one line was
  deleted.

### 2.3 SR §4.2 to §4.5, §5, §7, §8.2, §8.3 on the drafts

- **Result:** 17 edits applied in SR order to `W/drafts/frame.md`,
  `change.md`, `planning.md` and `rules.md`. Each NEW string occurs once
  and each REPLACEd OLD string returns 0. `grep -c '\\`'` is 0 on every
  draft and mapping file, so no backslash was inserted.

### 2.4 Mapping checkers with the drafts in place (traceability proof)

- **Command:** from W, `node bin/check-mapping.mjs <ledger>` and `--strict`
  for planning, frame and change, after every SR edit to the drafts and
  before assembly.
- **Result:** every output is byte-identical to its 1.1 baseline: problems
  equal design D6, and no warning count changed. This run is the
  traceability proof of the adopted text (design D3). It is the last run
  with the drafts present, so the strict step and route resolution, the
  tracing to ledger rows and the cross-ledger citation warnings all ran.
- **Outputs:** `evidence/drafts-*.txt`.

### 3.1 Schema wording in `K/schema/action-schema.md`

- **Method:** SR §3.1, §3.2, §4.1, §4.4 (§6b), §6.1 to §6.4 and §8.1, in
  order. The multi-line NEW blocks were extracted programmatically from
  SR's fenced blocks, so they are copied exactly. Inline strings were
  transcribed with SR's `` \` `` read as one literal backtick.
- **Result:** each NEW occurs once and each OLD returns 0;
  `grep -c "draft wording"` is 0; invariants 4, 5a and 12 carry their
  appended sentences, and invariant 17 follows 15; §11 is replaced whole;
  `grep -n "A4a's\|for A4a"` returns nothing; `grep -c '\\`'` is 1, as at
  base.

### 4.1 Assembly dry run

- **Command:** from the repository root, `node openspec/changes/adopt-planning-frame-change-drafts/tools/assemble.mjs --check`.
- **Result:** exit 0, no `ERROR` line. 6 actions replaced; 32 rules
  placed (30 replaced, 2 added) after the four `routing.*` rules, with
  `work.delegation` kept; 5 Information, 1 Fact and 4 Profiles replaced and
  7 Facts added; 20 commands; 7 preamble topics; 8 draft-file pointers
  rewritten.
- **Output:** `evidence/assembly-check.txt`.

### 4.2 Assembly

- **Scratch copy:** the four drafts as they stood just before assembly,
  and the pre-assembly `framework.md`, were copied to `/tmp/a4a-scratch/`
  (outside the worktree) for Automated Evidence 2.
- **Command:** T without `--check`.
- **Result:** exit 0. The report is identical to the 4.1 dry run, and
  `K/framework.md` was written (1722 insertions, 514 deletions).
- **Output:** `evidence/assembly.txt`.

### 4.3 `check()` on the assembled `framework.md`

- **Command:** from K, `parse()` then `check()` from `bin/lib/framework.mjs`
  on `framework.md` (inline Node module).
- **Result:** 13 actions, 0 problems.
- **Output:** `evidence/after-framework-check.txt`.

### 4.4 Automated Evidence 2, verbatim adoption

- **Command:** `node evidence/ae2.mjs /tmp/a4a-scratch openspec-kit2/framework.md`.
  It splits each pre-assembly draft into `##` items as T does, applies SR
  §9's pointer rewrite, and requires each item's text to occur exactly once
  in `framework.md` as a whole item.
- **Result:** 82 draft items; 82 found once; 0 not. The status changes are
  exactly the ten rules the proposal names, each `owner` -> `draft`:
  `planning.protected-meaning`, `planning.minimum-sufficiency`,
  `planning.unique-meaning`, `planning.compose-existing`,
  `research.sources-and-depth`, `recovery.bounded`, `owner.requests`,
  `docs.one-owner`, `docs.quality`, `docs.agent-instructions`.
- **Additional check:** the 12 `framework.md` items that no draft carries
  (the review, execute and complete cards, the four `routing.*` rules and
  `work.delegation`) are byte-identical to base.
- **Output:** `evidence/adoption-map.txt` (one line per item with the
  `framework.md` section and id it went to).

### 5.1 Mapping notes, move and history README

- **Result:** one A4a line in each of the four mapping files, inserted at
  SR §10.1's anchors (each block taken from SR's fenced block; each occurs
  once). `git mv` moved the eight files to `W/history/adopted-drafts/`;
  `W/drafts/` holds no file (the empty directory was removed, as git does
  not track it); `W/history/adopted-drafts/` holds nine files, the eight
  plus the SR §10.3 `README.md`, whose `framework.md` link resolves.
  `W/drafts.md` stays.

### 5.2 Pointers to the drafts folder

- **Result:** SR §10.4 applied to `W/README.md` (row replaced; the
  `history/adopted-drafts/` row inserted after it) and `K/README.md` (the
  `/drafts` bullet). SR §10.5 applied to the three lines of
  `K/docs/infrastructure-requirements.md`. Each NEW occurs once, and
  `grep -c "drafts/change.md\|drafts/frame.md"` on that file is 0.

### 5.3 Checks after the move

- **Command:** as in 1.1, with the drafts retired and `W/drafts/` absent.
- **Result:** every mapping-checker output is byte-identical to its 1.1
  baseline. Problems equal D6 and no warning count changed, so no SR item
  needs to explain a difference. `check-server` reports 0 problems: `/` and
  `/drafts` return 200; `/api/data` 13 actions, 0 problems; `/api/drafts`
  0 actions, 0 problems.
- **Outputs:** `evidence/after-*.txt`.

### 6.1 `W/HANDOFF.md`

- **Result:** SR §11.1's three replacements are in place, with each OLD
  returning 0. The six §c marks are appended, each once, on its own item's
  line; items 26 and 27 carry the same text, `*Done 2026-11 (A4a).*`, so
  that string occurs twice in the file, once per item. The count reads
  "43 items", and item 43 (from SR §11.2a's fenced block) follows item 42.

### 6.2 `W/STATUS.md`

- **Result:** SR §11.3's section (from its fenced block) inserted once,
  between the A3 section and `## Checkpoint move 791b4317 → fdc4dc43`.

### 7.1 Automated Evidence 4, landing and residue

- **Command:** `python3 -I openspec/changes/adopt-planning-frame-change-drafts/evidence/ae4.py`.
- **Result:** 112 checks, 0 failed. Each SR NEW string occurs once in its
  final target: the draft edits once in the moved draft and once in
  `framework.md`, and multi-line blocks by their first line. Each OLD
  string returns 0; the HANDOFF marks are on their items' lines, with item
  43 after item 42. The residue greps return their expected counts: G17
  and G21 surviving statements 0, `review-chain`'s and `review-plan` leave
  0, `A4a's|for A4a` nothing, the old stop wording 0, the infrastructure
  draft pointers 0. Escaped backticks: 1 in the schema (as at base) and 0
  in every other target, including the nine files in
  `history/adopted-drafts/`.
- **Output:** `evidence/after-landing.txt`.

### 7.2 Automated Evidence 5, boundaries and validation

- **Boundary:** `git diff --cached --name-only $(git merge-base HEAD main)`
  (base `f5900359`, everything staged) lists only paths under the
  proposal's Boundaries: `K/framework.md`, `K/schema/action-schema.md`,
  `K/README.md` and `K/docs/infrastructure-requirements.md`; the two
  distillations; `W/README.md`, `W/HANDOFF.md` and `W/STATUS.md`;
  `W/history/adopted-drafts/` (the eight moved files and the README); and
  this change folder. No `bin/`, template, roadmap-file, `.openspec-kit/`
  or `.agents/` path appears.
- **Validation:** `openspec validate adopt-planning-frame-change-drafts --strict`
  reports the change valid, exit 0 (`skip_specs`, zero deltas).
- **Whitespace:** `git diff --cached --check <base>` over the staged paths,
  excluding the captured outputs `evidence/*.txt`, exits 0. The check over
  paths this run did not stage also exits 0, with no findings. It is
  rerun on the final staged tree before the checkpoint.
- **Output:** `evidence/after-boundary.txt`.

### 7.3 Evidence and checkpoint

- **Result:** the summary, Automated Evidence 1 to 5, Human Acceptance 1
  and 2 (pending) and the pending real-use proof (C1's) are written above.
  The pre-integration check result follows; the `execute:` commit and the
  handoff to Change Review complete the task.

## Pre-integration check

Run on the staged delivery before this record was added (`./osgk integration-check run`). The first attempt was cut off by the Bash tool's default 120 s limit, before the check reported; no process or output remained. The rerun, with a 1000 s limit, is the result below. It ran the full suite, because the change's `model-roles.yaml` counts as kit-behaviour input.

```text
pre-integration check: pass
tree: f10954032d0693e91c686a9bf360cc7eb10165e0
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 197114ms
output tail:
ok 499 - truncation, inaccessible fork heads, malformed coverage and page limits never clear absence
  ---
  duration_ms: 4.694747
  type: 'test'
  ...
# Subtest: a changed branch or PR membership/head invalidates retained creation evidence
ok 500 - a changed branch or PR membership/head invalidates retained creation evidence
  ---
  duration_ms: 2.437534
  type: 'test'
  ...
# Subtest: normal gh authentication is used only for bounded GET calls and safe errors
ok 501 - normal gh authentication is used only for bounded GET calls and safe errors
  ---
  duration_ms: 1.83465
  type: 'test'
  ...
# Subtest: cached equal-head classification still obeys time and retained-evidence bounds
ok 502 - cached equal-head classification still obeys time and retained-evidence bounds
  ---
  duration_ms: 82.407738
  type: 'test'
  ...
# Subtest: root creation front door returns clear/collision/incomplete without credential or Git effects
ok 503 - root creation front door returns clear/collision/incomplete without credential or Git effects
  ---
  duration_ms: 920.499433
  type: 'test'
  ...
1..503
# tests 527
# suites 0
# pass 525
# fail 0
# cancelled 0
# skipped 2
# todo 0
# duration_ms 196832.07133
pre-integration check: mode=full base=f5900359a5a0efad07d8187614f684e71910d296 (openspec/changes/adopt-planning-frame-change-drafts/model-roles.yaml changes kit behaviour)
```

## Change Review round 1 corrections

Change Review round 1 found CR1 to CR3 and a cosmetic line break
(`findings.md`), and the practice archive found CR4 (`plan-review.md`).
Change Update put them in SR §12 and tasks 8.1 to 8.4. This section records
the corrective execution from plan checkpoint `102e090b`. The delivery's
results above stay valid except where this section replaces them (design
D5a).

### 8.1 SR §12.1 to §12.4

- **Method:** a scratch script took each OLD and NEW string from SR §12's
  fenced blocks, after removing the list indentation, and asserted that each
  OLD anchor occurred once before replacing it. §12.1's Kit source APPEND
  follows SR's convention (same line, one space). §12.2 replaced the span
  from `**Where a step may stop.**` through `governed path; it is not a stop
  in disposition.` with the SR block. §12.4 appended the paragraph to the
  history README after one blank line.
- **Result:** each NEW string occurs once in its target. The replaced OLD
  strings (`Otherwise stop only when a required decision or permission is
  missing (a stop)`, `approval required (one named owner permission`) return
  0. `grep -c "governed path; it is not a stop"` and `grep -c "stops there,
  asks, and continues with the answer. A step whose own"` on
  `K/schema/action-schema.md` each return 1. A word-level diff of schema §4
  shows only the new sentence pair, and the dangling "A" line break is gone.

### 8.2 Checks on the corrected text

- **Commands:** from K, `parse()` and `check()` on `framework.md` (as in
  4.3) and `node bin/check-server.mjs`; from W, `node bin/check-mapping.mjs
  <ledger>` and `--strict` for planning, frame and change.
- **Result:** `check()` reports 13 actions and 0 problems, identical to
  `E/after-framework-check.txt`. `check-server` reports 0 problems and its
  output is identical to `E/after-check-server.txt`. All six mapping outputs
  are byte-identical to `E/after-*`, so the counts are unchanged (strict:
  frame 1 problem, change 23 problems, as in D6).
- **Outputs:** `evidence/cr1-framework-check.txt`,
  `evidence/cr1-check-server.txt`, `evidence/cr1-<ledger>[-strict].txt`.

### 8.3 Automated Evidence 2, 4 and 5 rerun

- **Automated Evidence 2:** a scratch folder outside the worktree held the
  four frozen drafts from `W/history/adopted-drafts/`, byte-identical to the
  delivery's pre-assembly scratch, with SR §12.1 applied to `rules.md` and
  §12.3 to `planning.md` (where `change.propose` is drafted), and
  `framework.before.md` from base `f5900359`. `node evidence/ae2.mjs
  <scratch> openspec-kit2/framework.md` reports 82 draft items, 82 found
  once and 0 not. The ten status changes are the same as at delivery. An
  item-by-item comparison of the frozen and corrected drafts finds exactly
  two changed items, `change.propose` and `owner.continue-or-stop`, as the
  proposal expects. Output: `evidence/cr1-adoption-map.txt`.
- **CR4, `ae4.py`:** line 83 now ends the printed snippet with
  `s.strip()[:70].rstrip()`, so a 70-character cut no longer leaves a
  trailing space.
- **Automated Evidence 4:** `ae4.py` gains the SR §12 rows: each §12 NEW
  string once in its target; the replaced §12.1 and §12.3 OLD strings 0 in
  `framework.md`; the same OLD strings still once in the frozen `rules.md`
  and `planning.md` (design D5a); and the §12.4 paragraph once in the
  history README. `python3 -I evidence/ae4.py` reports 126 checks, 0 failed,
  and no output line ends in whitespace. Output: `evidence/after-landing.txt`,
  replacing the delivery's run.
- **Automated Evidence 5:** the boundary since base `f5900359` lists the
  same paths as at delivery, and the round adds none. `openspec validate
  adopt-planning-frame-change-drafts --strict` passes. `git diff --cached
  --check <base>` over every staged path, the captured `evidence/*.txt`
  included, exits 0. No `evidence/cr1-*.txt` line ends in whitespace.
  Output: `evidence/cr1-boundary.txt`.

### 8.4 Record, checkpoint and practice archive

- **Human Acceptance 1 and 2:** still pending. Human Acceptance 1 now also
  covers the SR §12.2 reading under item 2.
- **Pre-integration check:** run on the staged correction; the result
  follows.

#### Pre-integration check (Change Review round 1 corrections)

Run on the staged correction before this record was added (`./osgk integration-check run`). It ran the full suite, as at delivery.

```text
pre-integration check: pass
tree: c099819643bb2ecb07406972d2b03a1a89287577
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 181756ms
output tail:
ok 499 - truncation, inaccessible fork heads, malformed coverage and page limits never clear absence
  ---
  duration_ms: 4.672946
  type: 'test'
  ...
# Subtest: a changed branch or PR membership/head invalidates retained creation evidence
ok 500 - a changed branch or PR membership/head invalidates retained creation evidence
  ---
  duration_ms: 2.076771
  type: 'test'
  ...
# Subtest: normal gh authentication is used only for bounded GET calls and safe errors
ok 501 - normal gh authentication is used only for bounded GET calls and safe errors
  ---
  duration_ms: 1.874011
  type: 'test'
  ...
# Subtest: cached equal-head classification still obeys time and retained-evidence bounds
ok 502 - cached equal-head classification still obeys time and retained-evidence bounds
  ---
  duration_ms: 125.59349
  type: 'test'
  ...
# Subtest: root creation front door returns clear/collision/incomplete without credential or Git effects
ok 503 - root creation front door returns clear/collision/incomplete without credential or Git effects
  ---
  duration_ms: 1043.628575
  type: 'test'
  ...
1..503
# tests 527
# suites 0
# pass 525
# fail 0
# cancelled 0
# skipped 2
# todo 0
# duration_ms 181454.240665
pre-integration check: mode=full base=f5900359a5a0efad07d8187614f684e71910d296 (openspec/changes/adopt-planning-frame-change-drafts/model-roles.yaml changes kit behaviour)
```

#### Practice archive (CR4)

- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
  --change adopt-planning-frame-change-drafts --target-ref main --json`, on
  checkpoint `b0f739de`, without `--preserved-evidence`.
- **Result:** `passed`; `paths` empty; whitespace source `b0f739de`,
  target `f5900359`, `synchronized-specs` and `prospective-integration`
  checks both exit 0, with no findings. The CR4 finding on
  `evidence/after-landing.txt` is gone.
- **Checkpoint:** this record was then amended into that `execute:`
  commit. The amended commit differs from `b0f739de` only in this
  `evidence.md` record.

## Owner blocker correction

The owner directed, at Change Review round 2, that an owner need at a step
that cannot stop is a blocker on the `blocked` route (`findings.md` OF1,
"Yes, to all three"). Change Update put it in SR §13 and tasks 9.1 to 9.4.
This section records the corrective execution from plan checkpoint
`b772ba02`. Earlier results stay valid except where this section replaces
them (design D5a).

### 9.1 SR §13.1 to §13.6

- **Method:** a scratch script took each OLD and NEW string from SR §13's
  fenced blocks and asserted that each OLD anchor occurred once before
  replacing it. §13.1 replaced the span from `**Where a step may stop.**`
  through `governed path; it is not a stop in disposition.` with the SR
  block. §13.6 appended the README paragraph after one blank line.
- **Result:** 20 checks, 0 failed: each NEW string occurs once in its
  target, and each replaced OLD string returns 0. `grep -c "records the
  need as an\|recorded as an open line\|becomes an open line"` returns 0 on
  `K/schema/action-schema.md` and on `K/framework.md`. A word-level diff of
  schema §4 shows only the open-line text giving way to the blocker text.

### 9.2 Checks on the corrected text

- **Commands:** as in 8.2.
- **Result:** `check()` reports 13 actions and 0 problems. `check-server`
  exits 0 with 0 problems. Both outputs are byte-identical to `E/cr1-*`.
  All six mapping outputs are byte-identical to `E/after-*`, so the counts
  are unchanged.
- **Outputs:** `evidence/of1-framework-check.txt`,
  `evidence/of1-check-server.txt`, `evidence/of1-<ledger>[-strict].txt`.

### 9.3 Automated Evidence 2, 4 and 5 rerun

- **Automated Evidence 2:** a scratch folder outside the worktree held the
  four frozen drafts from `W/history/adopted-drafts/` and
  `framework.before.md` from base `f5900359`. SR §12.1 and §13.5 were
  applied to `rules.md`, §12.3 to `planning.md`, and §13.3 and §13.4 to
  `frame.md`, each OLD anchor asserted once. `node evidence/ae2.mjs
  <scratch> openspec-kit2/framework.md` reports 82 draft items, 82 found
  once and 0 not. The ten status changes are the same as at delivery. An
  item-by-item comparison of the frozen and corrected drafts finds exactly
  four changed items: `change.propose`, `owner.continue-or-stop`,
  `blocked-route` and `findings-route`, as the plan expects. Output:
  `evidence/of1-adoption-map.txt`.
- **Automated Evidence 4:** `ae4.py` gains the SR §13 rows:
  - the §13.1 and §13.2 NEW strings occur once in the schema, and the §13.2
    OLD string returns 0;
  - each §13.3 to §13.5 NEW string occurs once in `framework.md`, and each
    OLD string returns 0;
  - the §13.3 and §13.4 OLD strings still occur once in the frozen
    `frame.md` (design D5a);
  - the three open-line greps return 0 on the schema and on `framework.md`;
  - the STATUS line and the README paragraph from §13.6 occur once each.

  The rows that §13 supersedes now expect 0 in `framework.md`: the five
  `frame` draft strings, and §12.1's "Why control returns" NEW text, which
  §13.5 replaces. The item 42 mark takes its §13.6 text. §13.5's OLD string
  is §12.1's post-adoption text, so it has no frozen-copy row: the frozen
  `rules.md` keeps the adopted wording, which the §12.1 frozen rows already
  check. `python3 -I evidence/ae4.py` reports 155 checks, 0 failed, and no
  output line ends in whitespace. Output: `evidence/after-landing.txt`,
  replacing round 1's run.
- **Automated Evidence 5:** since base `f5900359`, the boundary lists round
  1's paths plus only this change's own evidence files (`cr1-boundary.txt`
  and the `of1-*` outputs). `openspec validate
  adopt-planning-frame-change-drafts --strict` passes. `git diff --cached
  --check <base>` over every staged path, the captured outputs included,
  exits 0. Output: `evidence/of1-boundary.txt`.

### 9.4 Record, checkpoint and practice archive

- **Human Acceptance 1 and 2:** still pending. The walkthrough runs on the
  corrected text, including the blocker reading of SR §13 under item 2.
- **Pre-integration check:** run on the staged correction; the result
  follows.

#### Pre-integration check (owner blocker correction)

Run on the staged correction before this record was added (`./osgk integration-check run`). It ran the full suite, as before.

```text
pre-integration check: pass
tree: 720b0544a7ff98f80d995beaf32d54495ff4bc0b
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 169509ms
output tail:
ok 499 - truncation, inaccessible fork heads, malformed coverage and page limits never clear absence
  ---
  duration_ms: 4.698026
  type: 'test'
  ...
# Subtest: a changed branch or PR membership/head invalidates retained creation evidence
ok 500 - a changed branch or PR membership/head invalidates retained creation evidence
  ---
  duration_ms: 2.170332
  type: 'test'
  ...
# Subtest: normal gh authentication is used only for bounded GET calls and safe errors
ok 501 - normal gh authentication is used only for bounded GET calls and safe errors
  ---
  duration_ms: 1.79701
  type: 'test'
  ...
# Subtest: cached equal-head classification still obeys time and retained-evidence bounds
ok 502 - cached equal-head classification still obeys time and retained-evidence bounds
  ---
  duration_ms: 91.3003
  type: 'test'
  ...
# Subtest: root creation front door returns clear/collision/incomplete without credential or Git effects
ok 503 - root creation front door returns clear/collision/incomplete without credential or Git effects
  ---
  duration_ms: 947.811199
  type: 'test'
  ...
1..503
# tests 527
# suites 0
# pass 525
# fail 0
# cancelled 0
# skipped 2
# todo 0
# duration_ms 169243.869455
pre-integration check: mode=full base=f5900359a5a0efad07d8187614f684e71910d296 (openspec/changes/adopt-planning-frame-change-drafts/model-roles.yaml changes kit behaviour)
```

#### Practice archive (owner blocker correction)

- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs
  --change adopt-planning-frame-change-drafts --target-ref main --json`, on
  checkpoint `133d3847`, without `--preserved-evidence`.
- **Result:** `passed`; `paths` empty; whitespace source `133d3847`,
  target `f5900359`; the `synchronized-specs` and `prospective-integration`
  checks both exit 0, with no findings.
- **Checkpoint:** this record was then amended into that `execute:`
  commit. The amended commit differs from `133d3847` only in this
  `evidence.md` record.

## Change Complete

The owner approved completion ("complete and yes"): archive and integrate
into `main`. Accepted checkpoint A is `0809df46`; integration target T is
`main` at `f5900359` (equal to `origin/main`); publication policy is
`balanced`.

### Guards

- **Tasks and validation:** `openspec instructions apply` reports 26 of 26
  tasks complete; `openspec validate adopt-planning-frame-change-drafts
  --strict` passes; status `isPlanningComplete: true`.
- **Specs:** `skip_specs: true`, and the change has no delta files. Delivery
  touches only non-normative `openspec-kit2/` and workspace files, so the
  reviewed conclusion still holds. No accepted specification changes.
- **Review coverage:** `findings.md` round 1 (new count, bounded) reviewed
  delivery `a7743cb2` with no findings. `97cf3d56` and `0809df46` change only
  `evidence.md` and `findings.md`.
- **Acceptance:** Human Acceptance 1 and 2 are `passed` above, with the owner's
  words. Automated Evidence 1 to 5 are `passed`.
- **Links:** one repository-relative link in the change, `proposal.md`'s link to
  the archived improvement disposition, gains one `../` for the archived
  location. The `openspec-kit2/framework.md` link in
  `drafts/settled-realization.md` §10.3 sits inside a fenced block of text
  for another file and stays unchanged. No path outside the change links to
  or depends on the active change path.

### Roadmap status

- **Item:** `action-framework-conversion` A4a, read at T with `git show`. It
  has exactly one Status line, `- **Status:** Proposed.`, and the branch's file
  matches T's.
- **Entry state:** the file existed, sha256
  `1abb9ce561f96c0882b8d4e82f34e03ff98caee6b9516650ec09d9fe5fc47705`.
- **Edit:** that line became `Done;` followed by a link named
  `adopt-planning-frame-change-drafts` to this archived change, relative to the
  roadmap file. Nothing else in the file changed.

### Practice archive and pre-integration check

- **Command:** `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change
  adopt-planning-frame-change-drafts --target-ref f5900359
  --run-integration-check --roadmap-file
  roadmaps/action-framework-conversion/roadmap.md --json`, run with the Status
  edit uncommitted on top of A.
- **Result:** `passed`; `paths` empty; whitespace source `0809df46`, target
  `f5900359`, `synchronized-specs` and `prospective-integration` exit 0, no
  findings; `specCombination` passed with no comparisons.
- **Pre-integration check:** `pass` on merged tree X =
  `dce763747230ad70776a850f5b51c3b3472248f1`, target `f5900359`. One run,
  declaration from `f5900359` (digest `8064a6c3…d41d`), because the branch's
  declaration is the same.

### Archive

- **Command:** `node .openspec-kit/bin/openspec-native.mjs archive
  adopt-planning-frame-change-drafts --json --yes`, run once.
- **Result:** archived as `2026-11-03-adopt-planning-frame-change-drafts`,
  `specsUpdated: false` (as `skip_specs` requires), no warnings. The active
  path no longer exists.
- **Comparison:** `--compare-synced` against the saved practice JSON returned
  `passed` with no paths.
- **Links:** `proposal.md`'s improvement link now resolves from the archive.
  The roadmap's A4a link resolves to this folder. `validate --specs --strict`
  and `validate --all --strict` pass with 27 of 27 items.
- **Paseo workspace:** `wks_cbdcff7185b61aab` and its worktree are retained.

### Roadmap reconciliation

The A4a Done Status is the only roadmap write in this completion. Compared
with the roadmap at T, the delivery differs in ways that are material roadmap
input for a separate Roadmap Develop run:

- **Tasks template:** A4a's "Adopted improvement" line says the tasks template
  lands here. The delivery lands that part as `change.write`'s documentation
  duties and records a template for C1's template work (HANDOFF §c item 43).
- **Ten merged rules:** they stay `draft`. The owner made their `owner` status
  depend on achieving the intended behavioural outcomes (Human Acceptance 1).
- **Open points:** HANDOFF §c item 43 assigns the sitting's open points to
  A1a, A1b, C1 and A4b.

Strategy is not changed here.

### Pre-integration check on the integrated tree (step 11)

**X** (rehearsal tree) `dce763747230ad70776a850f5b51c3b3472248f1`; **C**
`8d7cc2aa`; **T** `f5900359`, unchanged since the rehearsal and equal to
`origin/main`. **T** is an ancestor of **C**, so **I** is **C**'s tree. The
check ran through `./osgk integration-check run` on a throwaway commit
`a8be4041` (parents **T** and **C**, no ref). There was one run, because the
declaration is the same at **T** and **C**.

```text
pre-integration check: pass
tree: 10bb0bb26639cb9449f32584f808a5761eea59bd
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0 (mode=full; 527 tests, 525 pass, 0 fail, 2 skipped)
duration: about 181s
```

The used-packet drift check passes. The plan used one packet, the archived
`documentation-family-authoring-in-planning` disposition, and `improvements/`
is unchanged between the planning base and **T**, which are the same commit.
**T** has not moved since the rehearsal, so no touched spec path changed.
