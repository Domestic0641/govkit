## 1. Confirm What This Change May Affect

- [ ] 1.1 Re-read the approved plan, roadmap item 4, current governance and
  standards, lifecycle skills, accepted specifications, active changes, Git
  baseline, and archived transition-recovery findings. Record changed
  assumptions or blockers in a concise `evidence.md`.
- [ ] 1.2 List the files this change may edit and the files or state its
  evidence relies on. Include its relationship with
  `add-documentation-management`, then choose a safe order before editing any
  shared lifecycle file.
- [ ] 1.3 Make a short checklist showing where each shared rule is defined and
  which workflows use it: owner waivers, approval coverage, overlap checks,
  evidence records, roadmap transitions, task ownership, and acceptance
  results. Do not create a second policy list.

## 2. Update the Shared Governance Rules

- [ ] 2.1 Update `.openspec-kit/GOVERNANCE.md` to define exact owner waivers,
  including a waiver of all remaining repository checks for one named result.
  Require honest `waived` reporting, let approval cover corrections needed for
  the same result, state when a new owner decision is required, and preserve
  platform, truthfulness, and external-authority limits.
- [ ] 2.2 Update `.openspec-kit/standards/operations-and-handoffs.md` to check
  both edited files and evidence dependencies for overlap. Require one
  change-local `evidence.md` once execution begins and map automated evidence,
  review, human acceptance, completion, archive, and roadmap-transition
  results into it. Keep `findings.md` optional and keep later lifecycle work
  outside `tasks.md`; do not add `acceptance.md`.
- [ ] 2.3 Update `.openspec-kit/standards/change-boundaries.md` to separate
  corrections needed for the approved result from changes that introduce a new
  result, important effect, or risk.
- [ ] 2.4 Update `.openspec-kit/standards/testing-and-evidence.md` to size human
  acceptance by visible risk and to record `passed`, `delegated`,
  `not applicable`, or `waived`. Distinguish planned proof in planning
  artifacts from actual machine and human results in `evidence.md`.
- [ ] 2.5 Read governance and the operations, change-boundary,
  testing/evidence, and roadmap standards together. Remove repeated
  definitions, unclear waiver language, fixed acceptance ceremony, and any
  wording that presents a waiver as passing evidence.

## 3. Update the Workflows That Use the Rules

- [ ] 3.1 Update `change-initiate` so Apply-ready tasks contain delivery work
  only. Plans must list the minimum files or state their evidence relies on and
  say what must be rechecked if concurrent work changes them during execution.
  Replace the long Proposed-target recovery test in **Check the target** and
  related repeated wording with a short reference to the roadmap standard and
  only the planning-specific consequence.
- [ ] 3.2 Update `change-execute` and `change-update` so existing approval
  covers implementation and plan-consistency corrections needed for the same
  result. Execution creates and updates `evidence.md` with automated checks,
  real-use observations, relevant paths or commits, and limitations. Continue
  to stop for a new result or an important new effect or risk.
- [ ] 3.3 Update `change-review` so existing approval covers corrections for
  findings within the approved result and files. Keep fresh independent review
  as the default, record the review result and remaining human observations in
  `evidence.md`, use `findings.md` only for actionable findings, match
  acceptance to visible risk, and use one final satisfaction/completion
  question to record honest results.
- [ ] 3.4 Update `change-complete` so an exact named waiver, or an exact waiver
  of all remaining repository checks for one target, proceeds without another
  confirmation. Require the reviewed `evidence.md`, append the actual
  completion, archive, and roadmap-transition results, and record every waived
  check honestly. Replace the long successor test in **Check every guard** and
  repeated ordered-work wording with the shared roadmap rule and only the
  completion-specific consequence.
- [ ] 3.5 Update the roadmap standard with one concise readiness, recovery,
  early-planning, and successor-transition classification used by
  `change-initiate` and `change-complete`. Inspect `roadmap-develop` and the
  other governed entry points for contradictions, making only small links or
  workflow-specific edits.
- [ ] 3.6 Preserve the documentation responsibilities planned by
  `add-documentation-management`. Do not implement that change, and leave a
  clear accepted base for it to use next.

## 4. Keep Guidance Consistent and Easy to Find

- [ ] 4.1 Add only the short owner-waiver trigger needed before workflow entry
  to the managed root instruction template and this repository's managed
  `AGENTS.md` block. Link to governance for the full rule.
- [ ] 4.2 Update the kit's human guidance only where needed to explain default
  checks, exact waivers, delivery tasks versus later lifecycle status, and
  acceptance matched to visible risk. Do not copy the full shared rules.
- [ ] 4.3 Search distributed and project-owned guidance for old rules that
  always block completion, require repeated approval, put review or archive in
  `tasks.md`, split acceptance from `evidence.md`, check only edited files for
  overlap, repeat owner-waiver or transition qualification, or treat a waiver
  as a pass. Update only authoritative files and necessary references.

## 5. Prove the Delivered Behavior

- [ ] 5.1 Exercise focused examples for one named waiver, a waiver of all
  remaining checks for one target, a vague finish request, an impossible or
  failed operation, a correction needed for the same result, and a change that
  creates an important new effect or risk.
- [ ] 5.2 Exercise focused workflow examples for delivery-only task
  completion, overlap that changes only evidence, the resulting focused
  recheck, all four acceptance results, and one satisfaction/completion
  decision matched to visible risk. Confirm `evidence.md` preserves automated
  evidence, review, acceptance, completion, archive, and transition results
  without becoming a task list or transcript.
- [ ] 5.3 Run strict OpenSpec validation, compare the deltas with accepted
  specifications, check repository links and the distribution boundary,
  confirm skill discovery, review the changed kit files for clarity, compare
  the shortened transition sections with every accepted recovery scenario,
  search for repeated waiver and transition rules or `acceptance.md`, and run
  `git diff --check`. Record each command, result, relevant path, and
  limitation.
- [ ] 5.4 Review every implementation diff against the proposal, design, six
  delta specifications, roadmap item 4, the accepted transition-recovery
  result, and the downstream documentation and fast-workflow boundaries. Leave
  one coherent execution checkpoint ready for independent review.
