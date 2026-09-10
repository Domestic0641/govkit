## Review Finding 1 — planned regression proof was incomplete

- **Source:** Isolated Change Review Stage 1 at delivery checkpoint `dc8620a`.
- **Finding:** The initial fixture proved the happy completion path but not the
  manual no-effect and authorized-update boundary, non-force refusal after a
  remote advance, or clean-versus-dirty historical-cleanup predicates. The
  ledger therefore overstated completion of tasks 4.1–4.4.
- **Disposition:** Accepted as a bounded implementation and evidence correction
  under the existing execution authority. It preserves the reviewed plan,
  documentation result, and happy-path evidence; it adds focused disposable
  fixture cases only.
- **Correction result:** `tests/governed-publication-policy.test.mjs` now proves
  local manual state before an exact publication, current-base containment,
  separately authorized exact publication, a non-force refusal after a remote
  advance, and clean versus dirty worktree predicates plus prune dry run.
- **Remaining limitations:** The fixture cannot prove agent reporting behavior,
  live Paseo UI behavior, a credentialed remote, occupied/missing containers,
  or every remote-deletion failure mode. The governing guidance retains those
  stops; this result does not overclaim them.

## Review Finding 2 — GitHub repository settings did not compose with completion

- **Source:** Owner feedback during Change Review after delivery checkpoint `7e23835`.
- **Finding:** The plan called pull requests independent but did not define how OSGK discovers effective GitHub rules or how a required-PR rule governs the initial integration and later evidence publication. It also treated automatic remote cleanup only as a verified result, without accounting for GitHub deleting the head branch during the merge before OSGK can apply post-merge recovery checks.
- **Disposition:** Accepted as a plan-changing correction. GitHub rules constrain the integration route without granting OSGK authority; `delete_branch_on_merge` is optional observable automation; recovery eligibility is checked before merge; actual post-merge refs are independently verified; and a protected default branch receives no bypassing direct push.
- **Invalidated evidence:** The existing static guidance and disposable Git fixture do not prove GitHub policy discovery, required-PR routing, automatic-deletion timing, or protected-route completion. The earlier acceptance-ready result is withdrawn pending corrected implementation and review.
- **Return route:** Change Update -> Plan Review -> Change Execute remediation -> originating Change Review.
- **Resolution:** The remediated delivery adds the read-only resolver and CLI, direct/ruleset/classic/incompatible/unresolved fixtures, pre-merge recovery checks, post-merge cleanup decisions, canonical workflow guidance, and owner-facing GitHub settings instructions. Final acceptance readiness remains owned by the originating Change Review.

## Review Finding 3 — corrected plan retained a transitional readiness label

- **Source:** Automatic bounded Plan Review Preflight at checkpoint `4f7580e`.
- **Finding:** The corrected artifacts, tasks, deltas, and validation were complete enough for review, but `proposal.md` still reported `correction in progress`, which made its required complete-plan readiness result contradict the actual handoff.
- **Disposition:** Exact record correction within the authorized Update-to-Plan-Review sequence. Replace the transitional label with a review-ready result and preserve implementation, acceptance, and completion as outstanding.
- **Return route:** Change Update -> automatic bounded Plan Review recheck.
- **Resolution:** Resolved in the consolidated `update:` checkpoint. The proposal now records `ready for Plan Review`, names all schema artifacts, and leaves the six remediation tasks and later gates outstanding.

## Review Finding 4 — resolver omitted merge-method settings

- **Source:** Automatic bounded Plan Review Stage 1 at the corrected plan checkpoint.
- **Finding:** The plan required merge-commit PR integration but its resolver inputs named required-PR rules and automatic deletion without explicitly reading repository-level enabled merge strategies and rule-level allowed merge methods.
- **Disposition:** Exact within-plan correction. Add both inputs, stop on incompatibility, and add the focused fixture case. Publication cadence, authority, cleanup, and roadmap meaning remain unchanged.
- **Return route:** Change Update -> automatic bounded Plan Review recheck.
- **Resolution:** Resolved in the consolidated `update:` checkpoint. The design, governed-work and completion deltas, and tasks now require repository merge-strategy settings, effective allowed merge methods, incompatibility stops, and matching fixture proof.

## Review Finding 5 — active GitHub rules were read from only one page

- **Source:** Automatic bounded Change Review at delivery checkpoint `3e60d70`.
- **Finding:** The production resolver requested GitHub's active-rules endpoint once. Because that endpoint is paginated, a later page could contain a required-PR or linear-history rule and make a reported direct route unsafe.
- **Disposition:** Accepted as a blocking implementation-only correction within task 6.1 and existing execution authority. Paginate and flatten the active-rule response and prove the command and combined result with an injected subprocess fixture.
- **Resolution:** The GitHub reader now invokes `gh api --paginate --slurp` for active rules, flattens all pages, and leaves non-paginated repository and branch requests unchanged. The focused and fast reruns cover the correction.

## Review Finding 6 — outbound handoff ignored the no-upstream fallback

- **Source:** Owner direction after preparing the external Change Review handoff from published checkpoint `2d5834c`.
- **Finding:** Operations required a branch-specific push remote for the outbound handoff even though the accepted change requirement already says first publication must automatically use the sole compatible repository remote and same-named remote branch when no upstream exists.
- **Disposition:** Accepted as an implementation-only correction within the existing plan. It changes no publication authority or ambiguity stop.
- **Resolution:** Outbound handoff and amendment-safety instructions now apply the plan's sole-compatible-remote fallback and ask the owner only when no unique compatible destination can be established. Focused structural proof covers both the automatic selection and same-named destination.
