## 1. Confirm What This Change May Affect

- [x] 1.1 Re-read the approved plan, roadmap item 4, current governance and
  standards, lifecycle skills, accepted specifications, active changes, Git
  baseline, and archived transition-recovery findings. Record changed
  assumptions or blockers in a concise `evidence.md`.
- [x] 1.2 List the files this change may edit and the files or state its
  evidence relies on. Include its relationship with
  `add-documentation-management`, then choose a safe order before editing any
  shared lifecycle file.
- [x] 1.3 Make a short checklist showing where each shared rule is defined and
  which workflows use it: owner waivers, approval coverage, overlap checks,
  evidence records, roadmap transitions, task ownership, and acceptance
  results. Do not create a second policy list.

## 2. Update the Shared Governance Rules

- [x] 2.1 Update `.openspec-kit/GOVERNANCE.md` to define exact owner waivers,
  including a waiver of all remaining repository-required prerequisites for
  one named result.
  Require honest `waived` reporting, let approval cover corrections needed for
  the same result, state when a new owner decision is required, and preserve
  platform, truthfulness, and external-authority limits.
- [x] 2.2 Update `.openspec-kit/standards/operations-and-handoffs.md` to check
  both edited files and evidence dependencies for overlap. Require one
  change-local `evidence.md` once execution begins and map automated evidence,
  review, human acceptance, completion, archive, and roadmap-transition
  results into it. Keep `findings.md` optional and keep later lifecycle work
  outside `tasks.md`; do not add `acceptance.md`.
- [x] 2.3 Update `.openspec-kit/standards/change-boundaries.md` to separate
  corrections needed for the approved result from changes that introduce a new
  result, important effect, or risk.
- [x] 2.4 Update `.openspec-kit/standards/testing-and-evidence.md` to size human
  acceptance by visible risk and to record `passed`, `delegated`,
  `not applicable`, or `waived`. Distinguish planned proof in planning
  artifacts from actual machine and human results in `evidence.md`. Require
  every proposal to include an **Evidence and Acceptance Plan** with stable
  IDs and define the fields needed for automated evidence and human
  acceptance. Add one distributed kit-owned proposal template fragment for
  that section at
  `.openspec-kit/templates/evidence-and-acceptance-plan.md` without forking the
  upstream `spec-driven` schema.
- [x] 2.5 Read governance and the operations, change-boundary,
  testing/evidence, and roadmap standards together. Remove repeated
  definitions, unclear waiver language, fixed acceptance ceremony, and any
  wording that presents a waiver as passing evidence.

## 3. Update the Workflows That Use the Rules

- [x] 3.1 Update `change-initiate` so Apply-ready tasks contain delivery work
  only. Require the proposal's **Evidence and Acceptance Plan**, including
  stable IDs for every automated check and human acceptance claim. Have the
  skill use the kit-owned template fragment in addition to the selected
  upstream schema instructions and verify the section before approval. Plans
  must list the minimum files or state their evidence relies on and say what
  must be rechecked if concurrent work changes them during execution.
  Replace the long Proposed-target recovery test in **Check the target** and
  related repeated wording with a short reference to the roadmap standard and
  only the planning-specific consequence.
- [x] 3.2 Update `change-execute` and `change-update` so existing approval
  covers implementation and plan-consistency corrections needed for the same
  result. Execution creates and updates `evidence.md` with automated checks,
  real-use observations, relevant paths or commits, and limitations, keyed to
  the proposal's stable IDs. Adding or removing a planned claim requires
  explicit plan reconciliation. Continue to stop for a new result or an
  important new effect or risk.
- [x] 3.3 Update `change-review` so existing approval covers corrections for
  findings within the approved result and files. Keep fresh independent review
  as the default, preserve the proposal's stable acceptance IDs, and record the
  review result and remaining human observations in `evidence.md`. Review may
  refine how an observation is performed but may not silently add or remove a
  planned claim. Use `findings.md` only for actionable findings, match
  acceptance to visible risk, and use one final satisfaction/completion
  question to record honest results.
- [x] 3.4 Update `change-complete` so an exact named waiver, or an exact waiver
  of all remaining repository-required prerequisites for one target, proceeds
  without another confirmation. Require the reviewed `evidence.md`, append the actual
  completion, archive, and roadmap-transition results, and record every waived
  check honestly. Block completion when any proposal evidence or acceptance ID
  lacks an actual terminal result; require a reason for `not applicable` and
  the exact owner instruction for `waived`. Replace the long successor test in
  **Check every guard** and repeated ordered-work wording with the shared
  roadmap rule and only the completion-specific consequence.
- [x] 3.5 Update the roadmap standard with one concise readiness, recovery,
  early-planning, and successor-transition classification used by
  `change-initiate` and `change-complete`. Inspect `roadmap-develop` and the
  other governed entry points for contradictions, making only small links or
  workflow-specific edits.
- [x] 3.6 Preserve the documentation responsibilities planned by
  `add-documentation-management`. Do not implement that change, and leave a
  clear accepted base for it to use next.

## 4. Keep Guidance Consistent and Easy to Find

- [x] 4.1 Add only the short owner-waiver trigger needed before workflow entry
  to the managed root instruction template and this repository's managed
  `AGENTS.md` block. Link to governance for the full rule.
- [x] 4.2 Update the kit's human guidance only where needed to explain default
  checks, exact waivers, delivery tasks versus later lifecycle status, and
  acceptance matched to visible risk. Do not copy the full shared rules.
- [x] 4.3 Search distributed and project-owned guidance for old rules that
  always block completion, require repeated approval, put review or archive in
  `tasks.md`, split acceptance from `evidence.md`, check only edited files for
  overlap, repeat owner-waiver or transition qualification, or treat a waiver
  as a pass. Update only authoritative files and necessary references.

## 5. Prove the Delivered Behavior

- [x] 5.1 Exercise focused examples for one named waiver, a waiver of all
  remaining checks for one target, a vague finish request, an impossible or
  failed operation, a correction needed for the same result, and a change that
  creates an important new effect or risk.
- [x] 5.2 Exercise focused workflow examples for delivery-only task
  completion, overlap that changes only evidence, the resulting focused
  recheck, a missing planned ID, a reasoned `not applicable`, an exact waiver,
  all four acceptance results, and one satisfaction/completion decision
  matched to visible risk. Confirm `evidence.md` preserves every planned ID
  plus review, completion, archive, and transition results without becoming a
  task list or transcript.
- [x] 5.3 Run strict OpenSpec validation, compare the deltas with accepted
  specifications, check repository links and the distribution boundary,
  confirm skill discovery and proposal-template use, review the changed kit
  files for clarity, compare the shortened transition sections with every
  accepted recovery scenario, search for repeated waiver and transition rules
  or `acceptance.md`, and run `git diff --check`. Record each command, result,
  relevant path, and limitation.
- [x] 5.4 Review every implementation diff against the proposal, design, six
  delta specifications, roadmap item 4, the accepted transition-recovery
  result, and the downstream documentation and fast-workflow boundaries. Leave
  one coherent execution checkpoint ready for independent review.
- [x] 5.5 Correct the post-review acceptance guidance so the owner can choose
  a guided one-requirement-at-a-time walkthrough or a combined response.
  In guided mode, bring each stable ID's claim, relevant artifact evidence,
  requested observation or decision, expected result, and safe alternatives
  into the conversation without requiring the owner to open the artifacts.
  Validate the revised plan and skill, record R1's remediation evidence, and
  return for fresh independent review.
- [x] 5.6 Apply R2's plain-language correction across governance,
  change-boundary, operations, roadmap, documentation, proposal-template,
  agents-block, lifecycle-skill, README, and matching planning surfaces.
  Replace abstract override and plan-consistency terms, state known override
  risks before acting without adding a second confirmation, use readable
  per-ID evidence-plan sections, and preserve the same controls and stable
  evidence IDs. Run strict validation, focused wording and behavior checks,
  link and distribution checks, managed-block synchronization, and
  `git diff --check`; record the result and return for fresh review.
- [x] 5.7 Update `change-review` so passing review opens acceptance with a
  concise combined overview of every outstanding ID, including its claim,
  high-level relevant evidence, expected result, and safe alternatives. Let
  the owner answer together immediately or request the existing guided route.
  Preserve all stable IDs and results, validate the focused procedure, record
  R3's remediation evidence, and return for fresh independent review.
