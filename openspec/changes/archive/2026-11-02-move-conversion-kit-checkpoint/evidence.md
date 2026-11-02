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
| F38 | `osgk.mjs` | 12-12 | R2378 |
| F39 | `osgk.mjs` | 19-20 | R2378 |
| F40 | `session-handoff.mjs` | 6-6 | carry R2379 (supersedes R408; audit AF-5): usage line unchanged; coverage refusal comes first (R2346) |
| F41 | `session-handoff.mjs` | 9-9 | carry R2379 (supersedes R408; audit AF-5): usage text says a bounded round is not dispatched (R2348, R2349) |
| F42 | `session-handoff.mjs` | 11-11 | R2379, R2379a, R2379b, R2379c |
| F43 | `session-handoff.mjs` | 15-16 | R2379, R2379a, R2379b, R2379c |
| F44 | `session-handoff.mjs` | 21-21 | R2379, R2379a, R2379b, R2379c |
| F45 | `session-handoff.mjs` | 35-35 | carry R2379 (supersedes R408; audit AF-5): implementation label refactor |
| F46 | `session-handoff.mjs` | 40-41 | carry R2379 (supersedes R408; audit AF-5): lenient option parsing (R2349) |
| F47 | `session-handoff.mjs` | 44-46 | carry R2379 (supersedes R408; audit AF-5): as F46 |
| F48 | `session-handoff.mjs` | 49-57 | carry R2379 (supersedes R408; audit AF-5): coverage refusal before option errors (R2346, R2349) |
| F49 | `session-handoff.mjs` | del@60 | carry R2379 (supersedes R408; audit AF-5): as F45 |
| F50 | `session-handoff.mjs` | 66-66 | R2379, R2379a, R2379b, R2379c |
| F51 | `model-roles.yaml` | 2-5 | R2377, R2377a, R2377b, R2377c |
| F52 | `model-roles.yaml` | 17-18 | R2376, R2376a, R2376b, R2376c |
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
| F73 | `operations-and-handoffs.md` | 1020-1022 | R2344, R2344a, R2344b, R2344c, R2344d |
| F74 | `spec.md` | 943-943 | R2345, R2345a, R2345b |
| F75 | `spec.md` | 950-950 | R2345, R2345a, R2345b |
| F76 | `spec.md` | 2303-2306 | carry R1864: new scenario only; ledger statements keep requirement text, not scenarios |
| F77 | `spec.md` | 2319-2319 | R2346 |
| F78 | `spec.md` | 2337-2340 | R2346 |
| F79 | `spec.md` | 2386-2427 | R2347, R2348, R2349, R2350 |
| F80 | `spec.md` | 2722-2726 | R2351 |
| F81 | `spec.md` | 2733-2750 | R2351 |
| F82 | `spec.md` | 6228-6228 | R2352, R2352a, R2352b |
| F83 | `spec.md` | 6232-6232 | R2352, R2352a, R2352b |
| F84 | `spec.md` | 6235-6236 | R2352, R2352a, R2352b |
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
| C3 | `testing-and-evidence.md` | 132-246 | R424, R425, R426, R427, R428, R429, R430, R431, R432, R433, R434, R435, R436, R437, R438, R439, R439a, R439b, R439c, R440, R441, R441a, R441b, R441c, R442, R443, R444, R445, R446, R447, R448 |

## 1.3 Drift register (AE-3)

[`workspace/conversion/drift/register.md`](../../../../roadmaps/action-framework-conversion/workspace/conversion/drift/register.md)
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

## 2.1 Classifier

The classifier sitting is an owner-approved work session (`launch-statement-yes`,
Opus 5.5 high), started from checkpoint `e37f8d24`. It set a §7 destination on
each of the 28 rows left at `review:`. Each row's Note gains
`2.1 (was review:<guess>): <reason>`. No row was deleted or renumbered. R439
held three duties for three workflows, so it was split by the pass 1 rule into
R439a–R439c. The parent is `out-of-scope:split`, and each piece's Note cites C3,
which the AE-2 table above now lists.
[`evidence/method/classify.mjs`](evidence/method/classify.mjs) makes the
edits. It refuses any row whose current destination is not the expected
`review:` value.

| Rows | Destination | Reason |
| --- | --- | --- |
| frame R2311b, R2311h, R2314, R2316, R2317, R2319, R2320, R2359, R2360, R2362 | `routing-layer:owner-messages` | A Roadmap Develop or Improvement Capture launch is a session outside any route, started on an owner request for another target. That is R9b's and R274's precedent. The drafted `session-launch` runs only from a route command into the change worktree. R238c stays `superseded:M2`. Held for A6, which also places planning sessions under M10. |
| frame R2313, R2344, R2352 | `command:session-launch` | A returned launch is never repeated (not a retry under `recovery.bounded`). R2344 and R2352 keep R621's and R2236's lifecycle reading, and their Roadmap Develop and Improvement Capture parts go with the rows above. |
| frame R2326; change R431, R435, R447 | `command:integration-check` (new) | Execute and Complete call the helper and record its result. The status vocabulary, including `none-declared`, is the command's. |
| change R436, R438, R439b, R444 | `action:change.complete/route:archived` | The archive and integration happen only after the check passes on the merged and integrated trees, as the spec sync does (frame R1672). |
| change R440, R441, R442, R446 | `action:change.complete/route:blocked` | A failing check is a blocked cause, an observation and not a finding. R442 was at `route:not-accepted`, which is the owner's acceptance answer. Restoring a prepared roadmap file (R441) is `superseded:M4`. |
| change R437 | `command:openspec-archive-rehearsal` | The rehearsal's `--run-integration-check` (frame R2327). |
| change R439a | `action:change.execute/route:tasks-done` | Execute runs the check on the staged delivery before the route's commit and records the result. |
| change R439c | `action:review.delivery/step:review-delivery` | Review checks Execute's record and does not rerun the check. |
| change R445 | `rule:owner.authority` | The drafted rule's exact override, recorded `waived` and never `passed`. |
| change R443 | `out-of-scope:pointer` | A pointer to R446. |

**Threshold (design D1).** The sitting found no new owner-level conflict and
needed one new catalogue entry, against a limit of about five, so no Fable 5.1
rerun is needed.

- **Launch question.** "Whether Roadmap Develop and Improvement Capture
  launches belong in `command:session-launch`" is settled by M8 and the R9b and
  R274 precedent: they do not. That sends no item to A3.
- **Waiting on an existing A3 item.** R442's T-only invalid declaration waits
  on A3's existing `blocked-route` conflict (`HANDOFF.md` §c item 18): is it a
  blocked cause or an owner stop?
- **For A1c.** Whether R446's archived-change recovery remains depends on where
  A1c places the archive relative to the rerun. That is A1c's design, not an
  owner question.
- **New catalogue entry.** `command:integration-check` is declared in
  `conversion/frame/catalogue-additions.md`. It is repeated in
  `conversion/change/catalogue-additions.md`, because the checker resolves ids
  only from its own workflow's additions.

**Held items, register and STATUS.** These were updated to the new
destinations:

- `drafts/frame.mapping.md`:
  - KM-4 gains change R437.
  - KM-7 lists R2313, R2344 and R2352. It says the Roadmap Develop and
    Improvement Capture launch rows are not its own.
- `drafts/change.mapping.md` KM-11 lists each row's destination and the two
  open points above.
- `drafts/rules.mapping.md` has a new KM-13 (`owner.authority`, change R445).
- `conversion/drift/register.md`: the reasons for
  `guard-repeated-session-launch`, `launch-non-change-governed-sessions`,
  `project-declared-pre-integration-check` and
  `check-integration-before-archive` now give the destinations. No disposition
  changed.
- `STATUS.md`: the move entry says the classifier resolved the rows, and
  KM-13 is added.

**Checks.**

- **`review:` rows.** None left. Selecting rows whose Destination cell starts
  with `` `review: `` in the three ledgers returns 0 rows, and each checker
  summary has no `review:` count.
- **AE-1.** `node bin/check-mapping.mjs <ledger>`:

  | Ledger | Rows | Problems | Warnings before → after 2.1 |
  | --- | --- | --- | --- |
  | planning | 1531 | 0 | 27 → 27 |
  | frame | 2637 | 0 | 27 → 31 |
  | change | 714 → 717 | 0 | 3 → 18 |

  Each new warning names a row added in this change and says "goes to <item>
  but no distillation group lists it". A `review:` row is not counted as a
  distilled destination, which is why these warnings appear only now:
  - frame: R2313, R2326, R2344, R2352;
  - change: R431, R435–R438, R439a–R439c, R440–R442 and R444–R447. R439, now
    a split parent, and R443, a pointer, are `out-of-scope` and raise no
    warning.

  No earlier warning went away.
- **AE-6.**
  - `openspec validate move-conversion-kit-checkpoint --strict` reports
    "Change 'move-conversion-kit-checkpoint' is valid".
  - `git diff --cached --check`, and the same against
    `git merge-base HEAD main`, report nothing (exit 0).
- **Boundary.** Every staged path is under
  `roadmaps/action-framework-conversion/workspace/` or this change folder.

## 3.1 Audit (AE-4)

The audit sitting is an owner-approved work session (`launch-statement-yes`,
Opus 5.5 high), started from checkpoint `80a194e5`. It audited sittings 1 and
2 against the raw diffs and fixed nothing. The report is
[`workspace/conversion/drift/audit.md`](../../../../roadmaps/action-framework-conversion/workspace/conversion/drift/audit.md).

- **Method and sample sizes.**
  - All 15 register entries, checked against each merge's touched files and
    `git blame --first-parent 64424a6f` of every hunk.
  - All 101 AE-2 hunks and the 124 rows citing `T`, checked by script. Every
    carry-forward reason was read against its diff.
  - 49 of the 124 new rows (40%) checked by hand against the source text at
    `T` and against brief §6 and §7. The sample covers all ten destinations
    that sitting 2 set, including the Roadmap Develop and Improvement Capture
    launch rows.
  - Scripted searches for missed statements and stale rows, every
    `superseded by` mark, and every held item KM-1 to KM-13.
- **Findings.** There are six, AF-1 to AF-6. None needs an owner decision,
  so none is marked for A3.
  - **AF-1:** frame R2323 is in no register entry.
  - **AF-2:** change R439b, R439c and R440–R443 are missing from the
    check-integration-before-archive entry.
  - **AF-3:** register file lists and reasons are incomplete.
  - **AF-4:** the model-roles.yaml carry-forwards leave R325 and R329 stale.
  - **AF-5:** the `osgk.mjs` and `session-handoff.mjs` carry-forwards leave
    R405 and R408 incomplete.
  - **AF-6:** R2344, R2352 and change R441 hold parts with different
    destinations but are not split.

  No disposition or decided destination changes. Task 4.1 (remediation) is
  needed.
- **AE-1 rerun.** `node bin/check-mapping.mjs <ledger>` exits 0 for each
  ledger. The counts are unchanged from 2.1:

  | Ledger | Rows | Problems | Warnings |
  | --- | --- | --- | --- |
  | planning | 1531 | 0 | 27 |
  | frame | 2637 | 0 | 31 |
  | change | 717 | 0 | 18 |

- **AE-4.** The audit report exists. Its findings are open until task 4.1.
- **Boundary.** This sitting changed only `audit.md`, this entry and the 3.1
  tick in `tasks.md`.

## 4.1 Remediation (audit AF-1 to AF-6)

Owner-approved sitting 4, worker at Opus 5.5 medium, from the audit commit
`1988dc94`. Each finding was fixed as its "Recommended fix" says and is
marked remediated in `workspace/conversion/drift/audit.md`. No disposition or
decided destination changed, and no A3 item was added.

- **AF-1 to AF-3 (register):**
  - R2323 is added to launch-non-change-governed-sessions;
  - R439b, R439c and R440–R443 are added to check-integration-before-archive,
    with R439a noted as mixed;
  - four file lists are completed;
  - the M7 note is added for `osgk-manage-documentation`;
  - the archived own-branch entry for Execute and Review is registered for
    A1a's and A1b's pass 0;
  - the superseding rows are named where the carried rows were.
- **AF-4 and AF-5 (new frame rows):**
  - R2376–R2376c (F52) supersede R325;
  - R2377–R2377c (F51) supersede R329;
  - R2378 (F38–F39) supersedes R405;
  - R2379–R2379c (F42–F44, F50) supersede R408.

  Each non-change piece (R2376b, R2379b) goes to
  `routing-layer:owner-messages` with R2311b. The time-limit piece (R2379c)
  goes to `left-to:kit-mechanics`, as R2350 does. The four replaced rows carry
  `superseded by` marks.
- **AF-6 (splits):**
  - R2344 becomes R2344a–R2344d;
  - R2352 becomes R2352a–R2352b;
  - change R441 becomes R441a–R441c.

  Each parent is now `out-of-scope:split`. Each split needed one more piece
  than the audit proposed, so that the pieces cover the statement in order:
  R2344d (the closing limit sentence) and R441c ("records … and stops").
- **AE-2 cells:**
  - F38, F39, F42–F44, F50, F51, F52, F73, F82–F84 and C3 now name the new
    rows;
  - F40, F41 and F45–F49 carry R2379.

  A script compared all 101 cells with the hunks each ledger row's Note
  cites, and found no mismatch.
- **Held items:**
  - KM-7 (lifecycle pieces R2344a, R2344d, R2352a, R2379a; non-change pieces
    named);
  - KM-8 (R2377b);
  - KM-11 (R441a and R441c; R441b superseded:M4);
  - new KM-14 in `drafts/planning.mapping.md`, because `planner` was merged
    into `drafts/planning.md` (R2376a, R2376c).

  Every new row that feeds a drafted item is named in a held item.

**AE-1 rerun.** `node bin/check-mapping.mjs planning|frame|change`:

| Ledger | Rows (audit → now) | Problems | Warnings (audit → now) |
| --- | --- | --- | --- |
| planning | 1531 → 1531 | 0 | 27 → 27 |
| frame | 2637 → 2656 | 0 | 31 → 36 |
| change | 717 → 720 | 0 | 18 → 19 |

The warnings were diffed against the `1988dc94` ledgers in a copy of the
workspace. In the frame ledger, R2344 and R2352 dropped out as split parents.
Seven new pieces were added: R2344a, R2344d, R2352a, R2376a, R2376c, R2377b
and R2379a. In the change ledger, R441 dropped out and R441a and R441c were
added. Every warning names a new row of this move. Every one of them is
"no distillation group lists it" and is named in a held item.

## 5.1 Final verification

Run at `875f31ef` with a clean tree.

| Check | Command | Result |
| --- | --- | --- |
| AE-1 | `node bin/check-mapping.mjs planning\|frame\|change` | 0 problems in each ledger. Rows and warnings: planning 1531 and 27, frame 2656 and 36, change 720 and 19. Each warning names a new row of this move, as 1.6 and 4.1 explain. No row is left at `review:` (0, 0, 0). |
| AE-2 | the 4.1 script over all 101 hunk cells | Every cell matches the rows whose Notes cite that hunk; carry-forward cells have none (4.1). |
| AE-3 | register names against the archive | 15 names, each with one allowed disposition (1.3); unchanged by sittings 2 and 4. |
| AE-4 | `workspace/conversion/drift/audit.md` | Six findings, AF-1 to AF-6, all marked remediated and rechecked (4.1). |
| AE-5 | `git diff --name-only 64424a6f` | 21 paths under this change folder and 15 under `roadmaps/action-framework-conversion/workspace/`. No other path, and no roadmap file (`roadmap.md` and `conversion-process.md` untouched). |
| AE-6 | `openspec validate move-conversion-kit-checkpoint --strict`; `git diff --check 64424a6f` | Valid; no whitespace errors. |
| BE-1 | n/a | No behaviour change expected: the workspace is non-normative and no installed agent reads it. AE-5 confirms that no kit, skill, spec or payload path changed. |

## Pre-integration check (Execute step 11)

`./osgk integration-check run` on the staged delivery, before this record was added. Full result record:

```text
pre-integration check: pass
tree: 295196b355efcb5cd42e0ff42278989699d8d2d5
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 177001ms
output tail:
# Subtest: truncation, inaccessible fork heads, malformed coverage and page limits never clear absence
ok 491 - truncation, inaccessible fork heads, malformed coverage and page limits never clear absence
  ---
  duration_ms: 4.701585
  type: 'test'
  ...
# Subtest: a changed branch or PR membership/head invalidates retained creation evidence
ok 492 - a changed branch or PR membership/head invalidates retained creation evidence
  ---
  duration_ms: 2.188932
  type: 'test'
  ...
# Subtest: normal gh authentication is used only for bounded GET calls and safe errors
ok 493 - normal gh authentication is used only for bounded GET calls and safe errors
  ---
  duration_ms: 1.847489
  type: 'test'
  ...
# Subtest: cached equal-head classification still obeys time and retained-evidence bounds
ok 494 - cached equal-head classification still obeys time and retained-evidence bounds
  ---
  duration_ms: 81.390476
  type: 'test'
  ...
# Subtest: root creation front door returns clear/collision/incomplete without credential or Git effects
ok 495 - root creation front door returns clear/collision/incomplete without credential or Git effects
  ---
  duration_ms: 955.148201
  type: 'test'
  ...
1..495
# tests 519
# suites 0
# pass 517
# fail 0
# cancelled 0
# skipped 2
# todo 0
# duration_ms 172567.525367

```

## Change Complete

### Completion guard and practice archive

- **A:** `9f0cfb2a` (accepted delivery `da8a1fe6`; later commits change only
  `findings.md`). **T:** `origin/main` = `64424a6f`, the planning base.
- **Origin item:** A0 in `roadmaps/action-framework-conversion/roadmap.md`.
  The file's bytes at entry matched **T** (sha256 `2624c58d…`). The edit
  replaces only the Status list item with a Done entry linking the archive.
- **Links:** two outbound links in this file (`drift/register.md`,
  `drift/audit.md`) gain one `../` for the archive depth. The `evidence/`
  links are unchanged. Incoming mentions of the active path in the workspace
  (`audit.md`, `register.md`, four drafts) are code-span history, not links,
  and stay unchanged.
- **Practice archive:**
  `openspec-archive-rehearsal.mjs --target-ref 64424a6f --run-integration-check --roadmap-file roadmaps/action-framework-conversion/roadmap.md`
  returned `passed`. Whitespace: no findings (synchronized-specs and
  prospective-integration checks exit 0). Spec combination: `passed`, no
  comparisons (`skip_specs: true`).
- **Integration check:** `pass` on tree `90c6b048f741892a3d796dc6945db00cedcf992a`,
  T commit `64424a6f`, one run (declaration from **T**, digest `8064a6c3…`;
  the change branch's declaration is the same).

### Archive and validation

- **Archive:** `openspec-native.mjs archive move-conversion-kit-checkpoint --json --yes`
  succeeded with no warnings: archived as
  `openspec/changes/archive/2026-11-02-move-conversion-kit-checkpoint`,
  `specsUpdated: false`. No active change folder remains.
- **Compare-synced** against the saved practice-archive result: `passed`, no
  paths.
- **Links:** the two outbound drift links were rewritten for the archive
  depth. Every internal link in this file resolves from the archived
  location. The roadmap's A0 Done link resolves to the archive.
- **Roadmap reconciliation:** the A0 Done Status entry is the only roadmap
  write. The delivery matches the A0 outcome; priority, sequence,
  dependencies, boundaries and the objective are unchanged, and other items
  remain Proposed. There is no material strategic follow-up.

### Pre-integration gate (Complete step 11)

- **X** (practice-archive tree): `90c6b048f741892a3d796dc6945db00cedcf992a`.
- **I** (integrated tree; **T** `64424a6f` is an ancestor, so **I** is the
  tree of archive commit `458241cb`): `231df5b375fd6d64f057be92b2c9863d27ee3242`.
- `./osgk integration-check run --ref <throwaway T+458241cb merge commit>`:

```text
pre-integration check: pass
tree: 231df5b375fd6d64f057be92b2c9863d27ee3242
declaration: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d
command: ["node","scripts/pre-integration-check.mjs"]
exit: 0
duration: 181314ms
```

One run: the declaration in **T** and in the change branch is the same. This
record is the only change after **I**.
