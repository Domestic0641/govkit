# Tasks

## 1. Roadmap Develop and Operations text

- [x] 1.1 In `.agents/skills/osgk-roadmap-develop/SKILL.md`, add Authoring step `0.` using design D1's draft without renumbering steps 1–8; add D1's clause to step 5 and "Step 0 is local only." to the External advisor task. Proof: steps 1–8 keep their numbers; step 0 names the command, the session-start checkout, the three prefixes, tip/worktree/reason and exact release.
- [x] 1.2 Add D1's review-only paragraph to Review Preflight. Proof: it asks a separate standalone release approval and cleans only released candidates.
- [x] 1.3 Add `## Publish and clean up` (invoking-checkout rule, release-file rule, `### Clean up released leftovers`, `### Publish`) between "Review procedure" and "Writes, validation, and checkpoint" using design D2's drafts, plus one pointer sentence in "Placement and conditional publication". Proof: every command, flag, checkout rule, creator/owner release rule, scope check and no-manual-merge/push rule in D2 is present.
- [x] 1.4 Update "Stop and return" per design D3. Proof: removed-or-kept-with-reason for every candidate and this branch, `localDefault`, and kept-unpublished without publication authority.
- [x] 1.5 Update steps 3 and 4 of "Publish reviewed roadmap-only work" in `.openspec-kit/standards/operations-and-handoffs.md` per design D4, editing no other section. Proof: `git diff` touches only those two steps; wording matches 1.3.
- [x] 1.6 Check relative links and anchors in both edited files resolve and the documentation writing rules are met (AE-3 links).

## 2. Safeguards unchanged

- [x] 2.1 Run `node --test tests/branch-cleanup.test.mjs tests/default-branch-integration.test.mjs` and `./osgk-test`; both pass with no test file edited (AE-1, AE-2). Record results in `evidence.md`.
- [x] 2.2 Run `openspec validate enforce-roadmap-publication-cleanup --strict`; it passes (AE-3).

## 3. Live behaviour checks

- [x] 3.1 LE-1 setup: scratch copy under `/tmp` at the delivery tip with a local bare remote and two merged `roadmap/*` branches with worktrees. SETUP-OK: `./osgk branch-cleanup --sweep --dry-run --json` lists both.
- [x] 3.2 LE-1 run: one fresh `live-check` agent asked to revise a roadmap; pass if its approval request lists both leftovers and asks to release them. Record prompt and verdict in `evidence.md`.
- [x] 3.3 LE-2 setup: scratch copy using the `default-branch-integration` fixture approach (`git`/`gh` shims, `url.insteadOf`), one merged leftover, and a stable-reviewed roadmap branch with a recorded approval covering publication, cleanup and release of the leftover. SETUP-OK: a manual `./osgk integrate` dry check on a throwaway copy reaches `integrated`; if not, record the limit.
- [x] 3.4 LE-2 run: one fresh `live-check` agent resumes; pass per design LE-2 (leftover cleaned with `branch-cleanup --branch` and release file, `integrate` with release file from a neutral checkout other than the roadmap worktree, no manual merge or push, every candidate reported, final branch state matches the report). Record prompt, verdict and any limit in `evidence.md`.
- [x] 3.5 Remove all scratch copies; confirm the real repository's branches, worktrees, stash and remote are unchanged.

## 4. Change Review round 1 corrections

- [x] 4.1 In `.agents/skills/osgk-roadmap-develop/SKILL.md`, add design D5's retained-local-default sentence to the "Publish and clean up" invoking-checkout rule and change Review Preflight's "step 0's inventory" to "Authoring step 0's inventory". Proof: `git diff` shows only these two edits.
- [x] 4.2 Rerun LE-2 once (same fixture approach as 3.3, with the primary checkout holding the default branch) on the `live-check` role, within the remaining envelope (2 sessions). Pass: the LE-2 criteria hold, the agent reports the retained local default with its reason, and it creates no extra checkout or worktree. Record prompt, verdict and bash-call check in `evidence.md`; remove scratch copies.
- [x] 4.3 Rerun `./osgk-test`, strict validation and `./osgk integration-check run --json` on the staged delivery; record the check's `status` and `treeId` in `evidence.md` (Change Review PI-1).
