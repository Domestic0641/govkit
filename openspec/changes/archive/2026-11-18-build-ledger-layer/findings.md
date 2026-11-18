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

## Change Review round 2 (2026-11-18): group 12 corrections

### Preflight

- **Entry:** automatic, from Change Execute (session `f5275d49`), which
  delivered group 12 at `fb56ead0f`. Placement checked: branch
  `change/build-ledger-layer`, tree clean, contains `origin/main`
  `2c949aa19`. Tasks: 41 of 41 complete.
- **Round count:** round 2 of the count that round 1 started.
- **Coverage:** `bounded`. The delivery corrects round 1's findings and
  replaces neither the result nor its framing. Stage 1 runs in this
  session. **Rigor:** Focused.
- **Scope:** the diff `40491ed38..fb56ead0f` (the six code files, five
  entry guards, `check-records.mjs`, the README and `evidence.md`), and
  the proof that depends on it.

### Stage 1 (context-integrated)

- **CR1-1, fixed.**
  - `listDrafts` returns `stale` for a changed file whose content equals
    an earlier committed version of its path. When the two `ideas` tips
    have diverged, it searches the history of both.
  - `record.mjs drafts` prints `stale copy:` lines and gives `stale` in
    its JSON.
  - `listFollowUps` always lists the committed row, lists each draft
    beside it, and filters each row by its own header lines.
  - `draftFor` treats a stale copy in the current checkout as no draft.
  - Section 10 now leaves the leftover copies in place and asserts all
    four points from design D12 §10.
- **CR1-2, fixed.** Section 10 runs the planned case from a `change/y`
  worktree: the idea draft in the primary checkout and the follow-up
  draft in the `change/x` worktree, before and after the commit.
- **CR1-3, fixed.** All five commands compare `import.meta.url` with
  `pathToFileURL(realpathSync(resolve(process.argv[1]))).href`. Section
  12 runs each command through a symlinked folder, and through a symlink
  that sits in a folder whose name has a space.
- **CR1-4, fixed.** `loadChange` reads no ledger for an `unknown` change.
  The section 11 fixture covers it.
- **CR1-5.1 to .3, fixed.** The README is split by subject and wrapped.
  It names the commands that print a contract. `evidence.md` 12.5
  records the reconciliation pass.
- **New, nonblocking:**
  - **CR2-1.** The README ends with "only `write` is an F command …
    so only it prints a contract". At W1, `record-header` has nothing
    after its first paragraph (G16), so `write` prints nothing either.
    The sentence before it states the general rule correctly. Only this
    sentence's ending overstates.
  - **CR2-2.** The entry-guard test reaches a folder whose name has a
    space only through a symlink. Node resolves the symlink, so the
    real script path has no space. The `pathToFileURL` form handles
    such a path by construction. Limitation recorded, no correction.
- **Reruns** (presiding session, at `fb56ead0f`): see `evidence.md`,
  "Change Review round 2".

### Stage 2

- Every round 1 correction is delivered and proved. CR2-1 and CR2-2 are
  nonblocking. CR2-1 is offered to the owner at acceptance as an
  optional one-line fix. No plan change.
- **Result:** stable. Ready for Human Acceptance 1. Automated Evidence 1
  to 12 pass on the final tree: task 11.10 and 12.6, plus this round's
  reruns.

## Human Acceptance (2026-11-18)

- **Question asked:** may the change be finished with the suggested
  destination for each open gap, or with destinations the owner names?
  The options offered were "Yes", "Yes, but…" and "Fix the README line
  first".
- **Owner's answer:** "ok approve". This chooses "Yes": the suggested
  destinations are accepted as they are, and the change may be finished.
- **Human Acceptance 1, the gaps are routed: `passed`.** Each open gap
  keeps its interim behaviour, and the suggested destination in
  `design-gaps.md` becomes the owner's destination:

  | Gaps | Destination |
  |---|---|
  | G1, G2, G5, G6, G7, G11, G12 | F (G2 also the origin template) |
  | G3, G8, G9, G14, G15, G17 | C3 |
  | G16 | W2's card budget check, or the next F edit |
  | G18, G19 | the next F edit |

  G4, G10 and G13 were already closed. Accepting a destination starts no
  work there.
- **CR2-1** (the README sentence): not fixed. The owner did not choose
  the fix. It stays a recorded nonblocking finding.
- **Completion approved:** the same answer approves Change Complete,
  which archives the change and integrates it without pushing.
