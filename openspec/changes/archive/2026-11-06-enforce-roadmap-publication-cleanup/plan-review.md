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

## Round 2 (Change Update return)

### Preflight

- **Entry:** `automatic`, Change Update return at `98fecd8c` (predecessor
  `c950d604`, preserved). Placement re-verified: same branch and base, clean.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Archive rehearsal:** `passed` against `main`, no paths. (An uncommitted
  intermediate MODIFIED draft returned `specs-invalid` for over-length
  descriptions; it was replaced before checkpoint, see F7.)
- **Coverage / rigor:** `bounded` / Focused. Context-integrated Stage 1 in
  this session; round 2 of the current count.

### Stage 1

Re-read proposal, design, delta and tasks against each Round 1 disposition:

- F1: D2 "Clean up released leftovers", spec "Released leftovers are cleaned
  by exact branch", tasks 1.3 and 3.4.
- F2: D2 invoking-checkout rule, primary-checkout fallback scenario, D3
  `localDefault`.
- F3: step `0.`, steps 1–8 unchanged, External Advisory note (task 1.1).
- F4: review-only standalone release route (D1, task 1.2, scenario).
- F5: D2 Publish step 1 (Ops steps 1–2) and step 2 scope check; no code.
- F6: D2 release-file rule (creator vs owner release).
- F7: ADDED requirements naming the accepted ones they refine.
- F8: fixture approach, SETUP-OK, batch envelope, baseline and run-count
  records in the Evidence and Acceptance Plan.

No new defect found. Effect envelope kinds are unchanged from the confirmed
plan (local edits, local tests, `/tmp` scratch copies with paid `live-check`
sessions, one run per check, one rerun). The session and time bounds are
newly stated, not widened.

### Stage 2

No item requires correction. **Plan stable at `98fecd8c`.**

### Acceptance preview

- AE-1 existing branch-cleanup and default-branch-integration tests pass
  unchanged; AE-2 `./osgk-test`; AE-3 strict validation and links.
- LE-1 approval request lists both leftovers and asks for release.
- LE-2 leftover cleaned, `integrate` called with a release file from a
  neutral checkout, no manual merge or push, every candidate reported, branch
  state matches the report (or the recorded fixture limit).
- No Human Acceptance label is inferred. Owner acceptance happens at Change
  Review.

### Execution authority

The owner's 2026-11-06 plan confirmation ("Approve") also approved an
automatic Change Execute once Plan Review returns stable. Execute may edit
`.agents/skills/osgk-roadmap-develop/SKILL.md`,
`.openspec-kit/standards/operations-and-handoffs.md` and this change's files,
run the tests and run the live checks in `/tmp` scratch copies. It may not
publish or release anything.

## Round 3 (from Change Review round 1)

Starts a new count (originating Change Review round). Entry: Change Review
round 1 in this planner session, delivery `9b38943e`. See `findings.md`.

### Stage 2

| Item | Disposition | Correction |
| --- | --- | --- |
| CR F2 agent improvised a temporary worktree for a retained local default | Accepted, within protected meaning: it adds no effect and stops an unrequested one | Design D5 sentence; task 4.1; LE-2 rerun once (task 4.2) inside the remaining envelope |
| CR F4 "step 0's inventory" ambiguous | Accepted, editorial | Design D5; task 4.1 |

Coverage of the Change Update return: `bounded`. The execution authority from
round 2 still applies. After stability, Change Execute does tasks 4.1–4.3
together with Change Review's PI-1, and delivery returns to Change Review
round 2.

## Round 4 (Change Update return)

- **Entry:** `automatic`, Update return at `63c209f9`. Placement and cleanliness
  re-verified. Coverage `bounded`, context-integrated; round 2 of the current
  count.
- **Checks:** strict validation passed; archive rehearsal `passed`, no paths.
- **Stage 1:** D5 and tasks 4.1–4.3 realize CR F2, CR F4 and PI-1 with exact
  wording and proof. The LE-2 rerun fits the remaining envelope (4 of 6
  sessions used). No new defect.
- **Stage 2:** no item requires correction. **Plan stable at `63c209f9`.**
  The round 2 execution authority applies unchanged.
