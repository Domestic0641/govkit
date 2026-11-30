<!-- Draft (change governed-cutover, task 7.1, 2026-11-30), on openspec-kit2/templates/idea/intent.md; left at its intent. Not yet a record: after the owner approves it (task 7.5) and after cutover, v2's own commands write it to the `ideas` branch (design D8); the fields marked "set when written" are filled then. Sources: improvements/archive/2026-11-30-guard-bulk-rewrite-commands/improvement.md and disposition.md; openspec/changes/governed-cutover/proposal.md (packet scan); roadmaps/action-framework/roadmap.md (item C7b, "After the merge, before the go"). -->

version: 1
kind: intent
record: idea
idea: guard-bulk-rewrite-commands
action: idea.intent
route: left for now
date: set when written (drafted 2026-11-30)
session: set when written
source: the packet `guard-bulk-rewrite-commands`, archived at `improvements/archive/2026-11-30-guard-bulk-rewrite-commands/`
purpose: keep the packet as a v2 idea at its intent; it is the first real change run on v2 after cutover
authority: owner, 2026-11-30: kept the packet (every packet cut except domain-packs, guard-bulk-rewrite-commands and optimize-harness-context-compaction); the confirmed meaning of change `governed-cutover`, "Appprve"
base: set when written (drafted at d20d4ff7b)
summary: Governed mutation keeps tool runs such as formatters, linter fixers and code-fix tools to the paths it owns. It recovers from a stray rewrite without touching existing work, and it stops when it can't tell its own changes from someone else's. Concerns the kit's rules and checks for governed mutation during execution. Left at its intent; chosen as the first real change run on v2 after C7b's merge.

## Objective
Agents doing governed work sometimes run a command that rewrites far more than the files they own. They then clean up with a blanket `git checkout --`, which silently discards any uncommitted work in those files. The owner wants governed mutation to keep such tool runs to the paths it owns, to recover from a stray rewrite without touching existing work, and to stop when it can't tell its own changes from someone else's. It is for the owner and anyone whose uncommitted work shares a checkout with an agent.

## Boundaries
Out:
- consumer projects' own formatter rules and one-time format commits, which belong to those projects;
- enforcing harness hooks, which are harness-specific and outside the kit's control.

Constraint: the kit already protects the commit by staging only exact authorized paths; this idea covers the period during mutation.

Assumption: it rests on one observed case (a consumer project, 2026-11-06) and the owner's report that it happens often. How often it happens across harnesses has not been measured.

## Definition of done
1. Done 1 (must-have): before a command that can rewrite many files, the agent records `git status`. It gives formatters, fixers and code-fix tools explicit owned file paths, never a directory or the repository root. After a stray rewrite it restores only exact paths that were clean beforehand. It stops and reports when existing uncommitted changes were touched — observed by: check
2. Done 2 (must-have): at execution's progress points and before the checkpoint, changed paths outside the work's owned paths stop the work for the owner instead of being reverted — observed by: check
3. Done 3 (nice-to-have): optional guidance documents a pre-tool hook that refuses a directory-wide formatter or fixer run, and a bare `git checkout --` or `git restore` with many paths — observed by: owner

## Measures of success
1. Success 1: no silent loss of uncommitted work from a stray rewrite in governed work; each case becomes an explicit stop — confirmed: in real use
2. Success 2: fewer noisy diffs from directory-wide tool runs in governed changes — confirmed: in real use

## Open questions
1. Question 1: where in v2 do the mutation rule and the owned-path check belong? The packet named v1's shared workflow rules and Operations standard, which retire at cutover — now

## Evidence at hand
The archived packet, `improvements/archive/2026-11-30-guard-bulk-rewrite-commands/improvement.md`: the observed case, the existing commit protection, the four options and its recommendation.

## Owner answers
none

## Self-check
Checked: the list "A sound objective".
- (a) The outcome and audience are stated.
- (b) Boundaries and the assumption are stated.
- (c) Each done item is observable, with its observer and must-have or nice-to-have.
- (d) The smallest complete fix: the packet's options 1 and 2 as must-have and option 3 as nice-to-have, following its recommendation.
- (e) Overlap: none with the other ideas. The packet compared `cross-platform-line-endings` (now cut) and `area-based-test-selection` (now cut) and found no overlap. In the action-framework idea it is the real change after item 1, not an item.
- (f) Evidence limits are stated.
- (g) The open question is marked.
- (h) Readable without the kit.

Uncertain: the done items come from the packet's recommendation, not from the owner's own words; the owner confirms or changes them at approval.

Differs from the approval: not yet approved. The owner approves this draft at task 7.5.
