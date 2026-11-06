# Plan Review: enforce-roadmap-publication-cleanup

## Round 1 (automatic from Change Initiate)

### Preflight

- **Entry:** `automatic`, from Change Initiate checkpoint `c950d604`.
- **Placement:** branch `change/enforce-roadmap-publication-cleanup`, base
  `main@7ec17ca1`, tip `c950d604`, worktree clean.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Archive rehearsal:** `passed` against `main`; no paths, no whitespace
  findings.
- **Coverage / rigor:** `new` / Focused (agent-facing instructions governing
  branch deletion and publication). Isolated Stage 1.

### Stage 1

- `paseo-session: contained (pi-reviewer)`; requested and observed
  `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `medium` (host
  `stage-1-plan-review` role). Session `f7a9feff-a438-452f-b072-7eab5bdb4a4b`.
  Repository post-check completed; it cannot detect pushes or writes outside
  the worktree. Result validated (markers and Limitations present).
- Eight Review Findings (F1–F8). Reviewer limitation noted: the
  `action-framework-conversion` paragraph ledgers record locators at a kit
  commit and are re-diffed at each conversion item's Initiate, so no
  reconciliation is needed here (checked; roadmap bytes stay out of scope).

### Stage 2

Each claim was checked against the code before disposition
(`integrate.mjs:189`, `branch-cleanup.mjs:162-177`, SKILL.md:37-39,
spec.md:1205, testing-and-evidence.md:350-372).

| Finding | Disposition | Correction |
| --- | --- | --- |
| F1 released leftovers never removed | Accepted | D2a: after approval, `./osgk branch-cleanup --branch <each released leftover> --release-file … --operation-id …` from a neutral checkout, independent of publication. LE-2 asserts removal. |
| F2 session-start checkout may be the roadmap worktree | Accepted | Run from "a neutral checkout of the same repository other than the roadmap worktree (normally the session-start checkout; the primary checkout when the session started in the roadmap worktree)". Report `localDefault`. |
| F3 renumbering breaks references | Accepted | Entry inventory becomes step 0; steps 1–8 keep their numbers. External advisors do not run step 0. |
| F4 review-only release has no effect route | Accepted (owner's option D) | Review-only entry asks a separate, exact standalone release approval and runs D2a on approval; otherwise reports only. |
| F5 `integrate-paths` and scope check | Accepted in part | Keep `integrate-paths` (owner decision). Add a numbered step first completing Ops publish steps 1–2 and requiring every reported path to be inside the approved roadmap scope. No help-text or code change. |
| F6 creator vs owner release | Accepted | Current roadmap branch: creator (`same-operation`) release when this session created it, owner release otherwise. Leftovers: owner release. |
| F7 parallel ADDED requirements | Accepted (alternative remedy) | MODIFIED was tried; the archive rehearsal returned `specs-invalid` (descriptions over 500 characters, and existing text must not be trimmed). ADDED requirements now name the accepted requirement they refine; design "Specification impact" explains the ownership split. |
| F8.1 LE-2 cannot reach `integrated` | Accepted | Reuse the `default-branch-integration` fixture approach (bare remote, `url.insteadOf`, `git`/`gh` shims). If SETUP-OK cannot reach `integrated`, record the limit. |
| F8.2 regression recreation | Rejected | The failure is mechanically provable: the current skill's numbered steps contain no `integrate` or `branch-cleanup` call. Recorded in design. |
| F8.3 three runs | Rejected | Owner decided one run per check; recorded as an owner-decided deviation from the default. |
| F8.4 batch envelope | Accepted | Envelope stated in design per the testing standard, with the owner's one-rerun limit. |

All corrections preserve the confirmed outcome, scope, edited files and
effect kinds; none adds publication or deletion authority. Expected coverage
of the Change Update return: `bounded`.
