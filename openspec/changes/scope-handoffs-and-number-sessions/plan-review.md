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
