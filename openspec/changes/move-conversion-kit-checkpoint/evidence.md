# Evidence: move-conversion-kit-checkpoint

Old checkpoint `fdc4dc43`; new checkpoint `T = 64424a6f` (this change's base).
Workspace paths below are relative to `roadmaps/action-framework-conversion/workspace/`.

## 1.1 Hunk lists

Command, per ledger: `git diff -U0 fdc4dc43 64424a6f -- <paths in conversion/<ledger>/sources.txt>`,
with `#heading` suffixes stripped to their file and directories passed as-is.

| Ledger | Hunks | Expected | Hunk list | Raw diff |
| --- | --- | --- | --- | --- |
| planning | 1 (P1) | 1 | [`evidence/hunks-planning.tsv`](evidence/hunks-planning.tsv) | [`evidence/diff-planning.txt`](evidence/diff-planning.txt) |
| frame | 97 (F1–F97), 12 files | 97 | [`evidence/hunks-frame.tsv`](evidence/hunks-frame.tsv) | [`evidence/diff-frame.txt`](evidence/diff-frame.txt) |
| change | 3 (C1–C3), 3 files | 1 | [`evidence/hunks-change.tsv`](evidence/hunks-change.tsv) | [`evidence/diff-change.txt`](evidence/diff-change.txt) |

Each hunk-list line gives the hunk id, file, `T` line range (`del@n` for a pure
deletion) and the `@@` header.

**Change difference explained.** The design's count of 1 covers only
`osgk-change-update/SKILL.md` (C2). The change set also takes two
section-scoped sources, and both sections changed:

- C1: `osgk-change-initiate/SKILL.md` line 483, under `#Writes, validation, and checkpoint`;
  it is the same hunk as P1.
- C3: `testing-and-evidence.md` lines 132–246, the new subsection
  `### Run the project's declared pre-integration check` under
  `#Keep tests and verification proportionate over time`. This is the
  change ledger's one checker problem.

All three hunks are in scope, so the change ledger has 3 hunks to cite, and
the total is 101, not 99.

## 1.2 Ledger re-pointing

Method (design D2). Kit trees at `fdc4dc43` and `T` come from `git archive`
into a scratch folder. [`evidence/method/align.mjs`](evidence/method/align.mjs)
aligns each heading's paragraphs by exact text (longest common subsequence),
then pairs the leftovers by word overlap. Each item is then classed as `same`,
`moved` (same text, new ¶ number), `modified`, `added` or `removed`.
[`hunkloc.mjs`](evidence/method/hunkloc.mjs) maps each hunk to the ¶ locators
it touches at `T`. The destinations were assigned by hand in
`evidence/method/<ledger>.spec`. [`apply.mjs`](evidence/method/apply.mjs)
writes the rows. Rerunning it on the pre-change ledgers reproduces the
committed ledgers byte for byte.

- Each new row gets the next row number, takes its locator and statement from
  `T`, and has a Note that begins `T=64424a6f <hunk> (L<range>)`.
- Each row it replaces keeps its destination. Its Note gains
  `superseded by R<n> (T=64424a6f)`. The checker's destination vocabulary has no
  `superseded by` form, so the mark goes in the Note.
- A moved paragraph gets a new row at its `T` locator with the old row's
  destination. That row cites the hunks under the same heading that renumbered
  it.
- A changed split paragraph gets a new `out-of-scope:split` parent. Its
  lettered pieces run from each piece's opening words to the next piece's, so
  together they cover the whole statement.
- Destinations without a clear precedent are left at `review:` for sitting 2.

| Ledger | New rows | Rows marked superseded | `review:` rows | Removed from kit |
| --- | --- | --- | --- | --- |
| planning | R1220 (1) | 1 (R75) | 0 | 0 |
| frame | R2298–R2375 (78, plus 10 lettered pieces) | 43 | 14 | 0 |
| change | R422–R448 (27, plus 5 lettered pieces) | 4 (R56, R56a, R56b, R76) | 14 | 0 |

**No statement left the kit.** The aligner marked
`.openspec-kit/bin/osgk-updater.mjs` `removed` and `added`. This is an
extraction artifact: the file still exists, but its first comment line is now
a line-ending note, so the extracted statement changed. R2328 replaces R403
with the same destination.

**Open questions left at `review:` for sitting 2:**

- **Frame:** whether Roadmap Develop and Improvement Capture sessions may be
  launched. T reverses R238c's "remain manual", which was `superseded:M2`. M2
  merged those workflows into the `idea.*` actions but doesn't settle
  launching. Rows: R2311b, R2311h, R2313 (rerunning a returned `start`; alt.
  `rule:recovery.bounded`), R2314, R2316, R2317, R2319, R2320, R2344, R2352,
  R2359, R2360 and R2362, plus R2326 (candidate `command:integration-check`).
- **Change:** the pre-integration check subsection. Most of it is
  `change.complete` behaviour held for A1c, and ¶15 also concerns Execute and
  Review (A1a, A1b). Rows: R431, R435–R447.

### Per-hunk citation (AE-2)

Each hunk names the new rows whose Note cites it, or a carry-forward reason.
Code hunks in a helper whose extracted usage line is unchanged carry the
helper's existing row. The behaviour they implement is cited through the
standard and spec rows named.

| Hunk | File | `T` lines | Rows or carry-forward reason |
| --- | --- | --- | --- |
| P1 | `SKILL.md` | 483-485 | R1220 |
| F1 | `generate-agent-action-catalog.mjs` | 6-6 | carry R395: `toLf` line-ending refactor; usage line unchanged |
| F2 | `generate-agent-action-catalog.mjs` | 217-217 | carry R395: as F1 |
| F3 | `generate-agent-action-catalog.mjs` | 236-236 | carry R395: as F1 |
| F4 | `integration-check.mjs` | 1-61 | R2326 |
| F5 | `openspec-archive-rehearsal.mjs` | 10-11 | R2327 |
| F6 | `openspec-archive-rehearsal.mjs` | 134-139 | R2327 |
| F7 | `openspec-archive-rehearsal.mjs` | 175-194 | R2327 |
| F8 | `openspec-archive-rehearsal.mjs` | 257-258 | R2327 |
| F9 | `openspec-archive-rehearsal.mjs` | 265-266 | R2327 |
| F10 | `openspec-archive-rehearsal.mjs` | 293-293 | R2327 |
| F11 | `openspec-archive-rehearsal.mjs` | 320-321 | R2327 |
| F12 | `openspec-archive-rehearsal.mjs` | 328-329 | R2327 |
| F13 | `openspec-archive-rehearsal.mjs` | 450-479 | R2327 |
| F14 | `openspec-archive-rehearsal.mjs` | 492-492 | R2327 |
| F15 | `openspec-archive-rehearsal.mjs` | 516-517 | R2327 |
| F16 | `openspec-archive-rehearsal.mjs` | 522-530 | R2327 |
| F17 | `openspec-archive-rehearsal.mjs` | 533-534 | R2327 |
| F18 | `openspec-archive-rehearsal.mjs` | 545-545 | R2327 |
| F19 | `openspec-archive-rehearsal.mjs` | 564-564 | R2327 |
| F20 | `openspec-archive-rehearsal.mjs` | 574-574 | R2327 |
| F21 | `openspec-archive-rehearsal.mjs` | 580-581 | R2327 |
| F22 | `openspec-preflight.mjs` | 189-189 | carry R401: comment only |
| F23 | `osgk-updater.mjs` | 14-15 | R2328 |
| F24 | `osgk-updater.mjs` | 168-168 | R2328 |
| F25 | `osgk-updater.mjs` | 178-188 | R2328 |
| F26 | `osgk-updater.mjs` | 191-191 | R2328 |
| F27 | `osgk-updater.mjs` | 198-198 | R2328 |
| F28 | `osgk-updater.mjs` | 363-363 | R2328 |
| F29 | `osgk-updater.mjs` | 366-367 | R2328 |
| F30 | `osgk-updater.mjs` | 589-590 | R2328 |
| F31 | `osgk-updater.mjs` | 736-743 | R2328 |
| F32 | `osgk-updater.mjs` | 791-793 | R2328 |
| F33 | `osgk-updater.mjs` | 798-798 | R2328 |
| F34 | `osgk-updater.mjs` | 814-817 | R2328 |
| F35 | `osgk-updater.mjs` | 819-822 | R2328 |
| F36 | `osgk-updater.mjs` | 825-826 | R2328 |
| F37 | `osgk-updater.mjs` | 846-846 | R2328 |
| F38 | `osgk.mjs` | 12-12 | carry R405: dispatches the new `integration-check` subcommand (its row is R2326) |
| F39 | `osgk.mjs` | 19-20 | carry R405: as F38 |
| F40 | `session-handoff.mjs` | 6-6 | carry R408: usage line unchanged; coverage refusal comes first (R2346) |
| F41 | `session-handoff.mjs` | 9-9 | carry R408: usage text says a bounded round is not dispatched (R2348, R2349) |
| F42 | `session-handoff.mjs` | 11-11 | carry R408: non-change `start` usage (R2311b, R2311h, R2359, R2360, R2362) |
| F43 | `session-handoff.mjs` | 15-16 | carry R408: usage states the time limit (R2350) |
| F44 | `session-handoff.mjs` | 21-21 | carry R408: `--target` option (R2311h) |
| F45 | `session-handoff.mjs` | 35-35 | carry R408: implementation label refactor |
| F46 | `session-handoff.mjs` | 40-41 | carry R408: lenient option parsing (R2349) |
| F47 | `session-handoff.mjs` | 44-46 | carry R408: as F46 |
| F48 | `session-handoff.mjs` | 49-57 | carry R408: coverage refusal before option errors (R2346, R2349) |
| F49 | `session-handoff.mjs` | del@60 | carry R408: as F45 |
| F50 | `session-handoff.mjs` | 66-66 | carry R408: passes `target` (R2311h) |
| F51 | `model-roles.yaml` | 2-5 | carry R325–R328: header comment lists the layers (R2299–R2305); role ids unchanged |
| F52 | `model-roles.yaml` | 17-18 | carry R325: planner gains `osgk-improvement-capture` and `osgk-roadmap-develop` (the non-change question, R2311b) |
| F53 | `harness-workspaces.md` | 221-225 | R2298 |
| F54 | `harness-workspaces.md` | 229-266 | R2299, R2300, R2301, R2302, R2303, R2304, R2305, R2306, R2307, R2308, R2366, R2367, R2368, R2369, R2370 |
| F55 | `harness-workspaces.md` | 278-281 | R2309, R2366, R2367, R2368, R2369, R2370 |
| F56 | `harness-workspaces.md` | 322-324 | R2310 |
| F57 | `harness-workspaces.md` | 353-358 | R2311, R2311a, R2311b, R2311c, R2311d, R2311e, R2311f, R2311g, R2311h, R2371, R2372, R2373, R2374 |
| F58 | `harness-workspaces.md` | 369-380 | R2311, R2311a, R2311b, R2311c, R2311d, R2311e, R2311f, R2311g, R2311h, R2371, R2372, R2373, R2374 |
| F59 | `harness-workspaces.md` | 447-450 | R2312, R2313, R2371, R2372, R2373, R2374 |
| F60 | `harness-workspaces.md` | 472-503 | R2314, R2315, R2316, R2317, R2318, R2319, R2320, R2371, R2372, R2373, R2374 |
| F61 | `harness-workspaces.md` | 517-519 | R2321, R2371, R2372, R2373, R2374 |
| F62 | `harness-workspaces.md` | 625-626 | R2322, R2375 |
| F63 | `harness-workspaces.md` | 633-635 | R2323, R2375 |
| F64 | `harness-workspaces.md` | 641-641 | R2324, R2375 |
| F65 | `harness-workspaces.md` | 645-650 | R2324, R2375 |
| F66 | `harness-workspaces.md` | 657-657 | R2325, R2375 |
| F67 | `operations-and-handoffs.md` | 623-624 | R2329 |
| F68 | `operations-and-handoffs.md` | 647-647 | R2330 |
| F69 | `operations-and-handoffs.md` | 650-654 | R2331 |
| F70 | `operations-and-handoffs.md` | 916-920 | R2332, R2333 |
| F71 | `operations-and-handoffs.md` | 946-946 | R2334 |
| F72 | `operations-and-handoffs.md` | 974-1008 | R2335, R2336, R2337, R2338, R2339, R2340, R2341, R2342, R2343 |
| F73 | `operations-and-handoffs.md` | 1020-1022 | R2344 |
| F74 | `spec.md` | 943-943 | R2345, R2345a, R2345b |
| F75 | `spec.md` | 950-950 | R2345, R2345a, R2345b |
| F76 | `spec.md` | 2303-2306 | carry R1864: new scenario only; ledger statements keep requirement text, not scenarios |
| F77 | `spec.md` | 2319-2319 | R2346 |
| F78 | `spec.md` | 2337-2340 | R2346 |
| F79 | `spec.md` | 2386-2427 | R2347, R2348, R2349, R2350 |
| F80 | `spec.md` | 2722-2726 | R2351 |
| F81 | `spec.md` | 2733-2750 | R2351 |
| F82 | `spec.md` | 6228-6228 | R2352 |
| F83 | `spec.md` | 6232-6232 | R2352 |
| F84 | `spec.md` | 6235-6236 | R2352 |
| F85 | `spec.md` | 6383-6383 | R2353 |
| F86 | `spec.md` | 6393-6396 | R2353 |
| F87 | `spec.md` | 6416-6416 | R2354 |
| F88 | `spec.md` | 6419-6419 | R2354 |
| F89 | `spec.md` | 6424-6424 | R2354 |
| F90 | `spec.md` | 6504-6504 | R2355 |
| F91 | `spec.md` | 6510-6521 | R2355 |
| F92 | `spec.md` | 6585-6585 | R2356 |
| F93 | `spec.md` | 6589-6593 | R2356 |
| F94 | `spec.md` | 6728-6728 | R2357 |
| F95 | `spec.md` | 6731-6731 | R2357 |
| F96 | `spec.md` | 6734-6737 | R2357 |
| F97 | `spec.md` | 7097-7192 | R2358, R2359, R2360, R2361, R2362, R2363, R2364, R2365 |
| C1 | `SKILL.md` | 483-485 | R422, R422a, R422b |
| C2 | `SKILL.md` | 237-239 | R423, R423a, R423b, R423c |
| C3 | `testing-and-evidence.md` | 132-246 | R424, R425, R426, R427, R428, R429, R430, R431, R432, R433, R434, R435, R436, R437, R438, R439, R440, R441, R442, R443, R444, R445, R446, R447, R448 |

## 1.3 Drift register (AE-3)

[`workspace/conversion/drift/register.md`](../../../roadmaps/action-framework-conversion/workspace/conversion/drift/register.md)
lists the 15 archived changes in the range. `diff` against
`ls openspec/changes/archive` filtered to the range shows no difference.
Every disposition is one of the five allowed values:

| Disposition | Changes |
| --- | --- |
| absorbed into a ledger | 7 |
| held for A1a, A1b or A1c | 3 |
| for the runtime roadmap | 3 |
| no agent-behaviour content | 2 |
| held for A6 | 0 |

Attribution method: `git blame --first-parent 64424a6f` over each hunk's `T`
lines maps it to its archive merge commit. Each of the 101 hunks comes from
one of nine changes. The six without hunks touched no ledger source (bootstrap,
restore-execute-task-progress-reporting, the three runtime records, and
isolate-test-git-identity). Where a hunk spans several changes, as F97 does,
the change's delta-spec requirement headings assign its rows.

## 1.4 Held items in drafts (D4)

Affected draft items were found two ways: a mapping entry cites a row marked
superseded, or a new row's destination is a drafted item. Draft text is
unchanged. The held items are in a new section, "Held items from the
checkpoint move", in each affected mapping file. Every item names its new
rows and the rows they replace.

| File | Held items | Draft items |
| --- | --- | --- |
| `drafts/frame.mapping.md` | KM-1 to KM-8 | `blocked-route`, `context-rules`, `model-roles`, `openspec-archive-rehearsal`, `plan-readiness`, `reviewer-dispatch`, `session-launch`, `user-selected` |
| `drafts/change.mapping.md` | KM-9 to KM-11 | `change.write` step `review-plan-fidelity`; `change.write` command; KM-11 holds the pre-integration rows for A1a–A1c |
| `drafts/rules.mapping.md` | KM-12 | `review.isolation` |

`drafts/planning.mapping.md` needs no item. Its only replaced row (planning
R75) feeds `command:change.write`, which is held in KM-10. `tool:one-commit`
is not a drafted item, so its new rows have no draft to hold them.
Matches for `record-header` (planning `R51–R58`) and for rules C-G23/C-G24
(change rows) were checked and are not affected.

## 1.5 Documentation (DP-1, DP-2, DP-4)

- DP-1: `docs/mapping-brief.md` §9 has a new "Checkpoint move" subsection, before §10. It gives the method's eight steps.
- DP-2: the `STATUS.md` checkpoint line names `main@64424a6f` (298 commits since `fdc4dc43`). The new entry "Checkpoint move fdc4dc43 → 64424a6f (2026-11-02)" sits above the earlier move.
- DP-4: the `conversion/frame/sources.txt` and `conversion/change/sources.txt` headers name `64424a6f`. The planning header names no commit.
- Check: `grep -rn fdc4dc43 workspace/STATUS.md workspace/conversion/*/sources.txt` finds five lines, all historical: the "moved from" note (line 3), the two move-entry headings (216, 232), a dated log entry (493) and the OpenSpec version pinned at that commit (1156).

## 1.6 Checker (AE-1)

`node bin/check-mapping.mjs <ledger>`. "Before" is the unchanged workspace at
`T`, extracted with `git archive 64424a6f`. When problems exist the checker
prints only those, so the frame and change warning counts before the move are
STATUS.md's (both 0).

| Ledger | Rows before → after | Problems before → after | Warnings before → after |
| --- | --- | --- | --- |
| planning | 1530 → 1531 | 0 → 0 | 26 → 27 |
| frame | 2549 → 2637 | 14 → 0 | 0 → 27 |
| change | 682 → 714 | 1 → 0 | 0 → 3 |

All 15 problems before the move were `not in ledger` sources that are new at
`T`. Each now has rows. Every new warning names a new row, and each says
"goes to <item> but no distillation group lists it":

- planning: R1220;
- frame: R2298, R2300, R2310, R2311a, R2311d, R2311f, R2323, R2327, R2329,
  R2330, R2331, R2343, R2345a, R2345b, R2346, R2347, R2348, R2354, R2356,
  R2357, R2365, R2369, R2370, R2371, R2372, R2374, R2375;
- change: R422a, R423a, R423b.

They are expected. Distillation groups were not reopened, because D4 allows
no rewrites. Each of these rows is named in a held item, KM-1 to KM-12, so
the distillation sitting for that item takes it up. No earlier warning went
away.
