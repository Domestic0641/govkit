# Abandonment evidence

## Disposition and authority

Abandoned, not implemented or accepted. On 2026-10-20 the owner requested
retirement and approved preservation of the plan, review findings and Git
history, unchecked unfinished tasks, archive with `--skip-specs`, validation,
integration and publication, and retention of the branch and workspace.
Completed delivery, completed tasks, Change Review and Human Acceptance are
**waived solely for abandonment**, not passed. The proposed routing remains
undelivered; no proposed requirement becomes an accepted specification.

The owner separately approved copying the existing “Automatic bounded return”
scenario verbatim into the plan-review delta to satisfy strict validation, and
an isolated temporary rehearsal adaptation that adds `--skip-specs`. No other
plan correction or repository tooling change is authorized or made.

## Scope and retained state

- Lineage anchor A: `7ba8acacd7fbc217e6f9edf20aa21c92d35d931e` (plan/review checkpoint, **not** accepted delivery).
- Qualified published main T: `070746f91f7160906f2ce26e9dda1946ad6158a4`.
- Branch: `change/proportional-fresh-context-review-routing`.
- Workspace: `wks_f0b367bb019e2f19`; exact registered worktree and actual session cwd agree.
- Retain the local branch/workspace and remote topic at `3ba5def26749c7dd45e4fb2a0de72518e3dae857`. The remote topic is a divergent historical lineage; do not force-push, replace or delete it. Its plan/review record remains recoverable there.
- All 19 tasks remain unchecked. Plan Review round 3 findings remain unchanged.
- Published recovery delivery and roadmap reconciliation on main are preserved.
  Item 3b remains indefinitely deferred with its strategic rules/chart/scenarios;
  no Done status or other roadmap write is part of abandonment.
- Planning base `03251620`; the two support packets named in proposal.md are
  unchanged between that base and T. No packet adoption, archive or removal
  occurs. The prospective merge adds only this change's archived record.
- No executable dependency or incoming Markdown destination names the retiring
  active directory. Bare historical mentions remain valid change identities.
- Primary checkout has unrelated untracked `.osgk/` and `dist/`; preserve them.

## Evidence labels from the proposal

- Automated Evidence 1: not established for implementation; abandonment-only
  strict change validation and whitespace checks passed after the exact approved
  scenario restoration. Delivery structure/generator claims are not inferred.
- Automated Evidence 2: not run; implementation abandoned.
- Automated Evidence 3: not run; old routing intentionally remains accepted.
- Manual Check 1: not run; implementation abandoned, no live model or Windows run.
- Later Observation 1: not applicable; proposed routing is not delivered.
- Human Acceptance 1: waived solely for abandonment; no acceptance is claimed.

## Archive rehearsal and links

Initial strict validation failed because the delta omitted the accepted
“Automatic bounded return” scenario. The approved four-line verbatim restoration
made strict validation pass; `git diff --check` passed.

The unadapted temporary rehearsal returned `archive-warning`: it attempted
spec synchronization and reported that governed-work's removed requirement
“Change Review after Execute moves to a planner session only for isolation or
planning consequences” was already absent. That run changed only its disposable
copy. It is not a passing abandonment rehearsal and does not justify spec edits.

The approved adaptation copies the helper outside the repository, resolves its
runtime import to the unchanged repository module, and changes only the
practice archive argv by adding `--skip-specs`. All validation, quarantined-tree,
merge and whitespace checks remain unchanged. Its first abandonment rehearsal
passed against T with both raw whitespace checks returning zero and no findings.
Repeat with the final tracked evidence before the real archive.

Precomputed archive-link changes: proposal.md's two roadmap links and design.md's
standards link gain one `../`. Three relative standard links in the historical
external packet are already broken in the active location; repair their targets
to the same named standards from the archive location without changing findings,
quotes, approval records or plan meaning. All intra-change and fragment-only
links retain their destinations. Validate file destinations and anchors after move.

## Checkpoint binding

Run: owner-approved-abandonment-2026-10-20; workflow: osgk-change-complete.
This record and the approved scenario restoration are one abandonment preparation
successor to A. The archive/checkpoint successor preserves that preparation and
all earlier review commits. No implementation review or acceptance is inferred.

## Actual abandonment archive

Preparation checkpoint P: `056bd622`; final adapted rehearsal against T:
`passed`, raw spec and prospective-integration whitespace statuses both 0,
no findings or corrections. The pinned OpenSpec 1.14.1 transaction ran once:
`archive proportional-fresh-context-review-routing --json --yes --skip-specs`.
It returned the archive at
`openspec/changes/archive/2026-10-20-proportional-fresh-context-review-routing`
with `specsUpdated: false` and no warnings. Immediate `--compare-synced`
against the saved rehearsal returned `passed` before any link/evidence edits.
The active directory is absent. Strict accepted-spec validation passed.
All 27 local Markdown destinations/anchors resolve after exactly the
precomputed link repairs. `tasks.md` is byte-identical to P, all 19 unchecked.
No accepted spec or delivered implementation file changed.

Integration scope is this archived record only. Preserve all roadmap,
improvement, recovery and other main-owned content at T in the prospective
merge. Balanced publication permits one verified no-fast-forward default
publication after final guards. No remote topic update/deletion is authorized;
retain its divergent historical tip. Cleanup has no release/deletion grant.
Final merge/default refs and the session result report publication and retention;
no post-publication evidence successor or second push is planned.
