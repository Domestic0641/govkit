# Audit: checkpoint move fdc4dc43 → 64424a6f

Auditor, Claude Opus 5.5 at high, 2026-11-02, a fresh owner-approved work
session (task 3.1 of `openspec/changes/move-conversion-kit-checkpoint`). It
started at `80a194e5` with a clean tree. It changed only this file, the 3.1
entry in that change's `evidence.md` and the 3.1 tick in its `tasks.md`. It
fixed nothing.

Result: six findings, AF-1 to AF-6. None needs an owner decision, so none is
marked for A3. Every finding can be fixed in sitting 4 without changing a
disposition or a decided destination.

## Method

All checks used the raw diffs, not the converter's summaries.
`git diff -U0 fdc4dc43 64424a6f` over each ledger's `sources.txt` paths
(`#heading` suffixes stripped) was regenerated. It is byte-identical to
`evidence/diff-planning.txt`, `diff-frame.txt` and `diff-change.txt`: 1, 97
and 3 hunks. The scripts were kept outside the repository in `/tmp/audit31/`.

1. **Register.** `git rev-list --first-parent fdc4dc43..64424a6f` has 29
   commits. The 15 that add an archive folder are the 15 register entries.
   For each one, the audit compared the files its merge touched outside
   `openspec/changes/` with the register's file list. It then compared the
   rows each entry names with `git blame --first-parent 64424a6f` of every
   hunk's `T` lines. Mixed hunks were split line by line: F59, F79, F97, C3,
   and the rehearsal and updater hunks.
2. **Hunks (AE-2).** A script read the evidence table. It confirmed that
   every cited row exists and cites that hunk in its Note, and that every
   `T=64424a6f` row's cited hunk lists that row. That covers 101 hunks and
   124 rows: planning 1, frame 88 and change 35, parents and pieces
   included. Each carry-forward reason (F1–F3, F22, F38–F52, F76) was checked
   against its diff and the carried row's statement.
3. **Rows.** 49 of the 124 new rows (40%) were checked by hand. That is
   above the 1 in 10 required. Each row's statement was checked against the
   source text at `64424a6f`, and its destination against brief §6 and §7.
   The sample covers all ten destinations that sitting 2 set (evidence 2.1),
   including the Roadmap Develop and Improvement Capture launch rows sent to
   `routing-layer:owner-messages`:
   - frame R2311 and R2311a–R2311h, R2313–R2325, R2326, R2344, R2345,
     R2345a, R2345b, R2346, R2351, R2352, R2359, R2361 and R2375;
   - change R422, R422a, R422b, R423, R423a–R423c, R439, R439a–R439c and
     R440–R444;
   - planning R1220.
4. **Missed statements.** Two scripts ran over the raw diffs:
   - the first looked for any changed source statement with no row: every
     added fragment of 20 characters or more that no ledger statement
     contains;
   - the second looked for any old row whose statement no longer appears at
     `T` but that has no `superseded by` mark.

   Each hit was then checked by hand. Code and YAML rows can't be
   text-matched, so they were compared with their diffs by hand.
5. **Supersession and held items.** For every `superseded by R<n> (T=…)`
   mark, the audit checked that the named row exists, has the same heading
   and lists the old row under `supersedes`, and the reverse. For every
   held item KM-1 to KM-13, it checked that each named row exists and is a
   `T` row, that its destination feeds the named draft item, and that each
   replaced row carries a `superseded by` mark. It also checked that every
   new row feeding a drafted item has a held item.
6. **Checker (AE-1).** `node bin/check-mapping.mjs planning|frame|change`
   was run from the workspace.

## What holds

- **Hunk lists.** The ledgers have 1, 97 and 3 hunks. The change ledger's
  difference from the expected 1 is explained in evidence 1.1: C1 is the
  same text as P1 under the change ledger's sources, and C2 and C3 are
  real.
- **AE-2.** No problems. Every cited row exists and cites its hunk, and
  every new row's hunk lists it.
- **Register dispositions.** All 15 hold. The changes with no kit-source
  hunk are exactly the six that the register marks as runtime roadmap, no
  agent-behaviour content, or held for A1b (task progress reporting).
  - **Blame:** every hunk's blamed merge is among the changes whose entry
    cites that hunk's rows, except as AF-1 to AF-3 describe.
- **Rows.** Every sampled statement matches its source text at `T`, and
  each split's pieces cover their parent in order.
  - **Destinations:** every sampled destination matches §6 and §7 and the
    2.1 reasons, except for the unsplit parts that AF-6 describes. The
    Roadmap Develop and Improvement Capture rows going to
    `routing-layer:owner-messages`, as R9b and R274 do, is consistent with
    M8 and with drafted `session-launch` running only from a route.
- **Missed statements.** No changed Markdown statement lacks a row. The
  first script's 31 hits were all:
  - escaped `\|` in code-block rows (R2315, R2318, R2320);
  - link text split across lines (R2333, R2337, R2344);
  - requirement headings carried in the Source column; or
  - scenario titles and wrapped scenario bullets, which ledgers don't carry.

  The second script found no unmarked stale Markdown row. The code and
  YAML rows it could not match are covered by AF-4 and AF-5.
- **Supersession.** There are 47 marks: planning 1, frame 42 and change 4.
  Each names a real row on the same heading, and that row's `supersedes`
  lists it back. R219 names all seven of R2299–R2305.
- **Held items.** Every row that KM-1 to KM-13 names exists, and each
  replaced row carries its mark. Every new row whose destination is a
  drafted item is in a held item:
  - `model-roles`, `session-launch`, `openspec-archive-rehearsal`,
    `reviewer-dispatch`, `plan-readiness`, `user-selected`,
    `blocked-route`, `context-rules`, `change.write`, `review.isolation`
    and `owner.authority`.
  - `tool:one-commit`, `command:integration-check` and
    `routing-layer:owner-messages` have no draft item. KM-11 and KM-7 name
    the last two.
- **AE-1.** The counts match the 2.1 record. Each command exits 0.

  | Ledger | Rows | Problems | Warnings |
  | --- | --- | --- | --- |
  | planning | 1531 | 0 | 27 |
  | frame | 2637 | 0 | 31 |
  | change | 717 | 0 | 18 |

Observations, not findings:

- **F76.** The hunk adds the scenario "Bounded correction later found to
  replace the plan's framing" (governed-review L2303–2306). In that
  scenario, Preflight records the wrong expected coverage and stops for the
  owner, which the requirement text (R1864) does not say. The carry-forward
  reason holds under the ledger convention that statements keep requirement
  text. A1a's pass 0 should still read the scenario.
- **R2321.** The row adds the brief report after a non-change launch. The
  row stays at `left-to:kit-mechanics` with R2253's precedent, so it is not
  part of AF-6.
- **R442.** The T-only invalid declaration already waits on A3's existing
  `blocked-route` item (`HANDOFF.md` §c item 18), as evidence 2.1 records.
  No new A3 item is needed.

## Findings

### AF-1: R2323 is in no register entry

- **Row or hunk:** frame R2323, hunk F63 (`harness-workspaces.md` L633–635).
- **What is wrong:** all three lines blame to `f872d59b`
  (`2026-10-29-launch-non-change-governed-sessions`). That entry lists
  "R2311–R2311h, R2314–R2321, R2324, R2325, …", which skips R2323. No other
  entry names it. It is the only new row missing from the register.
- **Recommended fix:** add R2323 to that entry's rows: helper first for
  non-change launches, `command:session-launch`.
- **Remediated (sitting 4, task 4.1):** R2323 added to the launch-non-change-governed-sessions entry (helper first for non-change launches, `command:session-launch`).

### AF-2: the check-integration-before-archive entry misses six of its rows

- **Row or hunk:** change R439b, R439c and R440–R443, hunk C3
  (`testing-and-evidence.md` L189–207).
- **What is wrong:** `git blame --first-parent` attributes L169–186, L189–215 and
  L218–237 to `37586baa` (`2026-10-31-check-integration-before-archive`).
  Only L187–188, the opening of R439a, and the rest of the subsection blame
  to `d60d7033` (project-declared-pre-integration-check). The
  check-integration-before-archive entry lists only R436–R438, R444, R445
  and R446. Six of the rows whose text it wrote are missing: R439b and
  R439c (Complete gates, Review confirms), R440 (failure makes no effect),
  R441, R442 (routing) and R443. They appear only through the earlier
  entry's blanket "change R424–R448". Both entries are held for A1a, A1b or
  A1c, so no disposition changes.
- **Recommended fix:** add R439b, R439c and R440–R443 to the
  check-integration-before-archive entry. Note that R439a is mixed.
- **Remediated (sitting 4, task 4.1):** R439b, R439c and R440–R443 added to the check-integration-before-archive entry, with R441 as R441a–R441c after AF-6. R439a is noted as mixed.

### AF-3: register file lists and reasons are incomplete

- **Row or hunk:** register entries for cross-platform-line-endings,
  enforce-whitespace-at-checkpoint, recoverable-session-handoff-interruption,
  project-declared-pre-integration-check and check-integration-before-archive.
- **What is wrong:** the "Files it touched" column leaves out files the
  merges changed:
  - **cross-platform-line-endings:**
    `.openspec-kit/docs/generated/governance-actions.html`,
    `scripts/test-inventory.mjs` and two `improvements/` files.
  - **recoverable-session-handoff-interruption** and
    **check-integration-before-archive:** `governance-actions.html`.
  - **project-declared-pre-integration-check:** `.openspec-kit/README.md`
    (a link to the pre-integration-check doc),
    `scripts/pre-integration-check.mjs` and `package-lock.json`.

  Two reasons are also incomplete:
  - **enforce-whitespace-at-checkpoint** lists the `osgk-manage-documentation`
    skill but doesn't say that it is out of every source set by decision
    (brief §5, M7).
  - **check-integration-before-archive** lists the `agent-action-runtime`
    spec but doesn't give its content: Change Execute and Change Review may
    now also enter an archived change on its own branch (also
    `lib/agent-action-runtime/targets.mjs`). The register's preamble says
    edits to specs outside the source sets are "listed in the reason" and
    registered for pass 0. The recoverable-session-handoff-interruption
    entry does that for its `agent-action-runtime` edit. This one matters to
    A1a and A1b, because R446's recovery route depends on it.

  The carried rows are also not named on every change that touched them:
  - R405 (`osgk.mjs`, F38–F39) under project-declared-pre-integration-check;
  - R408 (F40–F50) under launch-non-change-governed-sessions and
    recoverable-session-handoff-interruption;
  - R325 (F52) under launch-non-change-governed-sessions.

  No disposition changes.
- **Recommended fix:**
  - complete the file lists;
  - add the M7 note for manage-documentation;
  - register the archived own-branch entry for Execute and Review for A1a's
    and A1b's pass 0;
  - name the carried rows on each change that touched them, or the
    superseding rows once AF-4 and AF-5 are fixed.
- **Remediated (sitting 4, task 4.1):** File lists completed for cross-platform-line-endings, recoverable-session-handoff-interruption, project-declared-pre-integration-check and check-integration-before-archive. The M7 note was added to enforce-whitespace-at-checkpoint. The archived own-branch entry for Execute and Review (`agent-action-runtime` spec, `targets.mjs`) is registered for A1a's and A1b's pass 0. The superseding rows are named where the carried rows were: R2378 under project-declared-pre-integration-check; R2379 under guide-review-dispatch-refusals, launch-non-change-governed-sessions and recoverable-session-handoff-interruption; R2376 under launch-non-change-governed-sessions; R2377 under host-model-role-defaults.

### AF-4: model-roles.yaml carry-forwards leave R325 and R329 stale

- **Row or hunk:** frame R325 (hunk F52) and R329 (hunk F51),
  `.openspec-kit/config/model-roles.yaml`.
- **What is wrong:**
  - **R325:** F52 adds `osgk-improvement-capture` and
    `osgk-roadmap-develop` to the planner role's `workflows`. R325's
    statement lists that role's workflows and still omits both. The
    carry-forward reason states the change itself, but brief §9 step 3 and
    design D2 give a modified item a new row and mark the old one
    `superseded by`.
  - **R329:** F51 replaces the comment "Project overrides:
    .osgk/model-roles.yaml; replace each named role tier, not its fields"
    with the five-layer list. R329 carries that sentence ("project overrides
    in `.osgk/model-roles.yaml` replace each named role tier, not its
    fields"), so it is stale too. The AE-2 reason names R325–R328 and not
    R329.
- **Recommended fix:**
  - **R325:** add a new row citing F52 and mark R325 superseded. Its
    destination stays `profile:planner`. Split off the two new workflows,
    because they belong to the non-change launches that sitting 2 sent to
    `routing-layer:owner-messages` (with R2311b).
  - **R329:** add a new row citing F51 and mark R329 superseded. Use R329's
    destinations, with the layers part as in R2299–R2305.
  - Update the AE-2 cells for F51 and F52 and the register entries for
    host-model-role-defaults and launch-non-change-governed-sessions.
- **Remediated (sitting 4, task 4.1):** R2376 (F52) supersedes R325 and is split: R2376a and R2376c are `profile:planner`, and R2376b (the two workflows) is `routing-layer:owner-messages`. R2377 (F51) supersedes R329 and is split: R2377a is `left-to:kit-mechanics` as R329, R2377b is `profile:user-selected` as R2300, and R2377c is `left-to:kit-mechanics` as R2299 and R2301–R2305. The AE-2 cells for F51 and F52 are updated, and the register is too (AF-3). The new held item KM-14 (`planner`, planning mapping) and KM-8 name the pieces.

### AF-5: osgk.mjs and session-handoff.mjs carry-forwards leave R405 and R408 incomplete

- **Row or hunk:** frame R405 (hunks F38–F39) and R408 (hunks F42–F44 and
  F50).
- **What is wrong:**
  - **R405:** its statement enumerates what `./osgk` dispatches. F38–F39
    add `integration-check`, so the list is now incomplete.
  - **R408:** its statement says the helper "starts a review, lifecycle or
    work session". At `T` its usage text also has a non-change
    `start --entry osgk-improvement-capture|osgk-roadmap-develop --target
    <name>` form (F42, F44 and F50) and states the 660 s time limit (F43).

  The AE-2 preamble carries a helper's row only when its "extracted usage
  line is unchanged". Here the usage changed, and the same move gave the
  rehearsal (R399 → R2327) and the updater (R403 → R2328) new rows when
  their lines changed. The behaviour itself has rows elsewhere (R2326,
  R2311h, R2350), so this is a ledger-accuracy gap, not a lost duty.
- **Recommended fix:**
  - **R405:** supersede it with a row citing F38–F39 that adds
    `integration-check`.
  - **R408:** supersede it with a row citing F42–F44 and F50 that adds the
    non-change form. Split off the non-change part to go with R2311b.
  - Update the AE-2 cells.
- **Remediated (sitting 4, task 4.1):** R2378 (F38–F39) supersedes R405 and adds `integration-check`. R2379 (F42–F44, F50) supersedes R408 and is split: R2379a is `command:session-launch` as R408, R2379b (the non-change form) is `routing-layer:owner-messages` with R2311b, and R2379c (the time limit) is `left-to:kit-mechanics` as R2312 and R2350. The AE-2 cells are updated: F38, F39, F42–F44 and F50 cite the new rows, and F40, F41 and F45–F49 carry R2379.

### AF-6: three rows hold parts with different destinations but are not split

- **Row or hunk:**
  - frame R2344 (F73);
  - frame R2352 (F82–F84);
  - change R441 (C3).
- **What is wrong:** each row's 2.1 Note gives part of its statement a
  different destination from the row's own:
  - **R2344:** the Roadmap Develop and Improvement Capture sentence goes
    with R2311b to `routing-layer:owner-messages`, and Complete's same-session
    Roadmap Develop continuation is `superseded:M2`. The row stays at
    `command:session-launch`.
  - **R2352:** the Roadmap Develop and Improvement Capture part goes to
    `routing-layer:owner-messages`. The row stays at
    `command:session-launch`.
  - **R441:** restoring a prepared roadmap file is `superseded:M4`. The row
    stays at `action:change.complete/route:blocked`.

  The pass 1 rule (brief: "A paragraph holding separate duties going to
  different destinations is split") and §9 step 3 call for lettered pieces.
  The same move split R2311, R2345 and R439 for this reason. The checker
  can't see the parts held only in a Note, so its counts and warnings omit
  them. The replaced rows R621 and R2236 used the same Note-only form, which
  probably explains the carry-over.
- **Recommended fix:**
  - **R2344:** split into R2344a (lifecycle, `command:session-launch`),
    R2344b (Roadmap Develop and Improvement Capture,
    `routing-layer:owner-messages`) and R2344c (Complete's continuation,
    `superseded:M2`).
  - **R2352:** split into R2352a (lifecycle) and R2352b (Roadmap Develop and
    Improvement Capture, `routing-layer:owner-messages`).
  - **R441:** split into R441a (stays active, records and stops,
    `route:blocked`) and R441b (restores the prepared roadmap file,
    `superseded:M4`).
  - Mark each parent `out-of-scope:split`, update KM-7 and KM-11 and the
    AE-2 cells, and rerun AE-1.
- **Remediated (sitting 4, task 4.1):** R2344 is split into R2344a (lifecycle, `command:session-launch`), R2344b (`routing-layer:owner-messages`), R2344c (`superseded:M2`) and R2344d. R2344d is a fourth piece for the closing sentence, which limits the lifecycle handoff and goes to `command:session-launch`, so the pieces cover the statement in order. R2352 is split into R2352a (lifecycle) and R2352b (`routing-layer:owner-messages`). R441 is split into R441a, R441b (`superseded:M4`) and R441c. The restore clause sits mid-sentence, so "records and stops" is its own piece, R441c, with R441a's destination. Each parent is `out-of-scope:split`. KM-7, KM-11 and the AE-2 cells for F73, F82–F84 and C3 are updated.
