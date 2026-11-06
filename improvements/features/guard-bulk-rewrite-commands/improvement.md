# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Guard bulk-rewrite commands during governed mutation
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Agents doing governed work sometimes run a command that rewrites far more
than the files they own. Typical examples are a formatter, linter fixer or
code-fix tool pointed at a directory or the repository root. They then
improvise a cleanup, often a blanket `git checkout --` over every changed
file except their own. The owner reports that this happens often.

The blanket revert is the larger risk. It discards any uncommitted work in
the reverted files, whoever made it, and gives no warning.

The desired outcome: governed mutation keeps tool runs to the paths it owns,
recovers from a stray rewrite without touching pre-existing work, and stops
when it can't tell its own changes from someone else's.

## Current understanding and evidence

- Observed case (consumer project, 2026-11-06, Change Execute). The executor
  meant to format two files. It ran the formatter over a wider path, which
  rewrote dozens of unrelated tracked files. It then reverted every changed
  path except its two with `git checkout --`. The worktree had been clean
  beforehand, so nothing was lost this time.
- The Kit already protects the commit. Operations requires staging only exact
  authorized paths and never including unrelated dirt
  (`standards/operations-and-handoffs.md`, checkpoint procedure).
- Nothing protects the period during mutation. No Kit guidance tells an agent
  to:
  - note `git status` before running a command that can rewrite many files;
  - give such tools only the paths the workflow owns; or
  - recover by restoring exact paths that were clean beforehand.
- Project rules that ask for checks "over the affected surface" are vague
  enough that agents pass directories.
- Limitation: this rests on one observed case plus the owner's report. How
  often it happens across harnesses hasn't been measured.

## Exploration, ideas, and options

1. **Mutation rule (shared workflow rules or Operations).** Before any
   command that can rewrite many files, record `git status`. Give
   formatters, fixers and code-fix tools explicit owned file paths, never a
   directory or the repository root. If a stray rewrite happens, restore only
   exact paths that were clean beforehand. If pre-existing dirt was touched,
   stop and report it rather than reverting.
2. **Check against owned paths.** At execute progress points and before the
   checkpoint, compare the changed paths with the workflow's owned paths.
   Changes outside them stop the work for the owner instead of being reverted
   silently.
3. **Harness hook guidance (optional).** Document an optional pre-tool hook
   that refuses a directory-wide formatter or fixer run, and a bare
   `git checkout --` or `git restore` with many paths. Hooks are
   harness-specific and outside the Kit's control.
4. **Project-side measures (not Kit-owned).** A one-time repository-wide
   format commit makes accidental wide runs change nothing. Consumers can
   also add project-specific rules naming their formatter. These belong to
   consumer projects.

## Recommendation and likely value

Adopt option 1 as the smallest complete fix. Add option 2 because it catches
the cases where agents ignore the rule, and it reuses path-ownership facts
the workflows already hold. Offer option 3 as optional guidance.

Likely value: removes a frequent source of noisy diffs and turns a possible
silent loss of uncommitted work into an explicit stop.

## Related proposals and roadmap fit

Compared with the active packets:

- `cross-platform-line-endings`: related to unwanted whole-file rewrites,
  but about line-ending policy, not command scope.
- `area-based-test-selection`: about check selection, not mutation safety.

Neither overlaps. Compared with the Kit roadmaps `action-framework`,
`action-framework-conversion` and
`owner-configured-models-toward-automated-lifecycle-handoffs`: none credibly
owns mutation-scope safety. Record as standalone; roadmap fit: none.

## Optional supporting material

- Detailed evidence: inline above
- Extended research: none
- Optional sanitized references: none

## Boundaries and limitations

- Advisory only. It grants no roadmap, change or implementation authority.
- Consumer-specific formatter rules and one-time format commits are out of
  scope; they belong to consumer projects.
- Harness hooks are optional guidance; the Kit can't enforce them.
- The consumer project, its paths and its file names are omitted.
