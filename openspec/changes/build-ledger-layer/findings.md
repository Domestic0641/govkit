# Change Review findings: build-ledger-layer

## Change Review round 1 (2026-11-18): first complete delivery

### Preflight

- **Entry:** automatic, from Change Execute (session `6842aff5`), with its
  delivery scope packet. Placement checked: branch
  `change/build-ledger-layer`, tip `62a4480ba`, tree clean, contains
  `origin/main` `2c949aa19`.
- **Readiness:** `openspec status` and `openspec instructions apply` give
  35 of 35 tasks complete (`all_done`).
- **Round count:** round 1. No earlier Change Review.
- **Coverage:** `new`, the first complete delivery. **Rigor:** Focused.
- **Stage 1 mode:** isolated and read-only, through
  `session-handoff.mjs start --kind change --coverage new --round 1
  --baseline 2c949aa19` (the merge base with the default branch, so the
  whole change is reviewed). Reviewer session `64dc3586`, Opus 5.5 high,
  requested and observed. Post-check `completed`. Validation found no
  problems. The result is usable.

### Stage 1 result (summary)

The reviewer ran no commands, so the presiding session reran the checks
(see `evidence.md`, "Change Review round 1"). Findings:

- **CR1-1.** `follow-up list` replaces a follow-up's committed row with
  any draft of that id from any registered worktree, and every filter
  reads the draft. `listDrafts` counts a leftover copy of an earlier
  committed version as `changed`. So after a follow-up is committed and
  then changed from another checkout, the leftover copy shows as
  uncommitted, with its old status, until someone deletes it by hand.
  - Code: `K/bin/lib/follow-ups.mjs` (`listFollowUps`) and
    `K/bin/lib/git-store.mjs` (`listDrafts`).
  - Section 10 of the check deletes the leftover copies by hand before
    committing ("they would be stale").
- **CR1-2.** Section 10 does not run the planned Automated Evidence 10
  case. The plan says to run from a worktree on `change/y`, with the idea
  draft in the primary checkout and the follow-up draft in the `change/x`
  worktree. The check runs every command from the primary checkout and
  puts the new follow-up draft in a detached worktree. `evidence.md` 10.4
  does not record this as a departure.
- **CR1-3.** Five commands (`follow-up`, `sequence-status`,
  `ledger-query`, `chain-reader`, `idea-state`) run only when
  `` import.meta.url === `file://${process.argv[1]}` ``. When that is
  false (a path with spaces or `#`, a symlink, Windows), they print
  nothing and exit 0. The v1 kit uses `pathToFileURL`.
- **CR1-4.** `state.mjs` `loadChange` reads the ledger of an `unknown`
  change, whereas D6 reads origin and completion entries "only from
  active and archived changes". `ledger.mjs` gives the same change no
  records, so the two tools disagree. No fixture covers this.
- **CR1-5.** Documentation:
  1. The `K/README.md` says `record.mjs` and `sequence-status.mjs` print
     their contract. At W1 they have nothing to print, and only
     `record.mjs write` is an F command.
  2. The README paragraph mixes four subjects and has lines over 300
     characters.
  3. No producer reconciliation pass is recorded for group 11's README
     text.
  4. `evidence.md` 10.7 comes before 10.1.
  5. F's `follow-up` Definition keeps "written in this checkout", and the
     approved sentence that follows says every registered worktree is
     read.

### Stage 2 (presiding, this session)

All five findings were checked against the code at `62a4480ba` and hold.

| Finding | Class | Disposition and route |
|---|---|---|
| CR1-1 | Possible plan change | The plan's D5 compares a file with the tip only, and D9 does not say what the filters read when a draft exists. F says `list` "also gives" the drafts, and that a draft is a file "not yet committed". Route: Plan Review Stage 2 in this session. |
| CR1-2 | Implementation (proof fidelity) | Accepted. Add the planned run. Carried in the same Change Update as a task, so one Execute run delivers everything. |
| CR1-3 | Implementation | Accepted. Use the v1 `pathToFileURL(resolve(process.argv[1])).href` form in all five. |
| CR1-4 | Implementation (fidelity to D6) | Accepted. `loadChange` reads no ledger for an `unknown` change. Add a section 11 fixture. |
| CR1-5.1 to .3 | Implementation (documentation) | Accepted. Correct the sentence, split and wrap the paragraph, and record the reconciliation pass. |
| CR1-5.4 | Nonblocking | Declined. `evidence.md` is kept in the order it was written. Execute #2 wrote 10.7 first. |
| CR1-5.5 | Gap | Accepted as gap G19. Changing F beyond the approved D10 wording needs the owner. It is routed at Human Acceptance 1. |

**Route:** Plan Review Stage 2 → Change Update (bounded, this session) →
Plan Review → Change Execute (group 12) → Change Review round 2, bounded and
in this session.
