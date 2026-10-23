# Plan Review

## Round 1 — first complete plan at 8a28803b

- **Entry provenance:** automatic session handoff from Change Initiate. The
  owner approved the launch: "I'm gonna confirm the meaning and standalone
  route, and then you can please route this to Opus 5 Low."
- **Placement:** branch `change/scope-handoffs-and-number-sessions`, tip
  `8a28803bcc72debac5b5d3c4c43464289a013546`, clean. Trusted base `main` at
  `da8ed0e52058ccea714efb4d26afd8e13df73664` (merge base).
- **Readiness:** `openspec status` reports `isPlanningComplete: true` with all
  four artifacts done. `openspec validate --strict` passes.
- **Coverage / rigor:** `new`, Verification, context-integrated. Factor
  evidence: three wording insertions whose meaning the owner settled, plus one
  bounded title function with unit tests. No security, data or publication
  effect. Item 3 loosens a stop, but only within the existing Recover
  proportionately rule.
- **Practice archive:** `specs-invalid` against `main`. Paths:
  `openspec/specs/change-completion/spec.md` and
  `openspec/specs/governed-work/spec.md`. Detail: strict validation warns
  "Requirement text is very long (>500 characters)" for the merged
  "Completion resolves mechanical problems and reports judged stops" and
  "Session titles are helper-built and capped" requirements. `main` validates
  clean, so this change introduces both warnings.

### Findings

- **PR1-F1 (blocking, plan defect):** both MODIFIED requirement bodies exceed
  500 characters, so the archive would leave strict-validation warnings.
  - **Disposition:** accepted. Correction class: within protected meaning
    (structure only).
  - **Route:** Change Update in this session, then return to Plan Review.
  - **Correction packet:**
    - `specs/change-completion/spec.md`: shorten the MODIFIED body so it only
      excepts Completion's own invocation errors. Move the invocation-recovery
      rule into a new ADDED requirement, "Completion corrects its own
      invocation errors", with the two invocation scenarios.
    - `specs/governed-work/spec.md`: keep the title format, exclusions and cap
      in the MODIFIED body. Move the counting rule, the listing-failure
      fallback and "no counter file or registry" into a new ADDED
      requirement, "Session numbers come from the workspace session listing",
      with the counting and listing-failure scenarios.
    - Proposal, design, tasks and the evidence plan are unchanged. The meaning
      is preserved word for word.
- **PR1-N1 (nonblocking):** the accepted requirement "A launch packet only
  routes the session" still says free caller text is refused, though the
  helper passes `--handoff` through. Design D1 records that the owner left
  this gap open on purpose. No action.

### Acceptance preview

- Automated Evidence 1–3: deterministic. They can be planned as written.
- Automated Evidence 4: observed at the Execute-to-Review launch.
- Human Acceptance 1: owner judgment at Change Review. Not to be inferred.

## Round 2 — after Change Update at de29c63e

- **Coverage / rigor:** `bounded` (a split of two requirements' structure
  only, with the meaning preserved), Verification, context-integrated.
- **Placement:** same branch, tip
  `de29c63e21ce898bdb16135dd4a3467163839b14`, clean. Trusted base unchanged.
- **Readiness:** planning is complete. `openspec validate --strict` passes.
- **Practice archive:** `passed` against `main` (`da8ed0e5`), with no
  whitespace findings.
- **PR1-F1:** resolved. The new ADDED requirements carry the moved rules and
  scenarios unchanged, and the MODIFIED bodies keep the rest.
- **No new findings.** PR1-N1 stays recorded as nonblocking.
- **Result: stable.** The proposal records the owner's confirmation of Change
  Execute after a stable Plan Review.

## Round 1 — from Change Review round 1 at c7f06ae9

- **Entry provenance:** automatic. Change Review handed off Review Findings
  1–2 from `findings.md`. The owner approved the launch: "approve."
- **Placement:** branch `change/scope-handoffs-and-number-sessions`, tip
  `c7f06ae9ce879cd278725789fbdab3bcc6864ed8`, clean. Merge base with `main`
  is `dcd9b07b`. `main` is now at `262e77af`.
- **Readiness:** planning complete; `openspec validate --strict` passes.
- **Coverage / rigor:** `bounded` (one fallback condition in D3, task 2.2,
  one test case and one documentation sentence). Verification,
  context-integrated. No security, data or publication factor.
- **Practice archive:** `merge-conflict` against `main` (`262e77af`). Path:
  `openspec/specs/governed-work/spec.md`. This is reported only; the outcome
  depends on when other work lands, and Change Complete still stops on it.

### Findings

- **Review Finding 1 (accepted, plan defect within protected meaning):** D3
  and task 2.2 treat an entry that can't be resolved as a listing failure.
  One stale cwd would then remove numbering for every later launch. The
  accepted requirement counts sessions "listed for the target workspace's
  cwd" and falls back only when "the session listing fails or cannot be
  read". An entry whose cwd no longer exists can't match an existing
  workspace cwd, so counting it as a non-match is what the spec already
  says. The spec, proposal and evidence plan don't change.
  - **Route:** Change Update, then Plan Review.
  - **Correction packet:**
    - `design.md` D3: replace "If the listing fails, isn't an array or an
      entry can't be resolved, the launch proceeds without a number." with
      "An entry whose `cwd` is missing or can't be resolved is not counted.
      If the listing fails or isn't an array, the launch proceeds without a
      number."
    - `tasks.md` 2.2: replace "On any listing or resolution failure, pass no
      number and continue." with "Resolve each entry separately; an entry
      whose `cwd` is missing or can't be resolved doesn't match. If the
      listing fails or isn't an array, pass no number and continue." Reopen
      2.2.
    - `tasks.md` 2.3: in the listing-failure case, keep throw and non-array
      as unnumbered cases. Add a case where one entry has an unresolvable cwd
      and still gives the correct count. Reopen 2.3.
    - `tasks.md` 4.1: reopen it to rerun Automated Evidence 1–3. Evidence 4
      and the Human Acceptance 1 preview can be reused, because neither
      depends on the fallback condition.
- **Review Finding 2 (accepted, with Finding 1):** `harness-workspaces.md`
  Bounded launch recovery gives "if the listing fails" as the only fallback.
  - **Correction packet:** `tasks.md` 3.1, reopened. Change the sentence to
    say that sessions whose cwd can't be resolved are not counted, and that
    the title is `<workflow> [<marker>]` when the listing fails or can't be
    read. The design's Documentation Plan stays as it is.
- **Minimum sufficiency:** this is a narrower fallback inside an unchanged
  requirement. No work is added beyond one test case, and no complexity is
  kept.

## Round 2 — after Change Update at 240a157f

- **Coverage / rigor:** `bounded`, Verification, context-integrated.
- **Placement:** same branch, clean. Trusted base unchanged.
- **Readiness:** planning complete; `openspec validate --strict` passes;
  `git diff --check` clean.
- **Practice archive:** `merge-conflict` again, on
  `openspec/specs/governed-work/spec.md` only. Reported, not a plan defect.
- **Review Findings 1–2:** resolved. D3 and tasks 2.2, 2.3 and 3.1 now carry
  the fallback conditions word for word. Tasks 2.2, 2.3, 3.1 and 4.1 are
  reopened for Change Execute. A fresh executor can work from the repository
  alone.
- **No new findings.**
- **Acceptance preview:** Automated Evidence 1–3 must be rerun. Automated
  Evidence 4 and the Human Acceptance 1 preview are reused. Human Acceptance 1
  is still decided by the owner at Change Review.
- **Result: stable.** The correction keeps protected meaning, so the owner's
  recorded confirmation of Change Execute still applies.
