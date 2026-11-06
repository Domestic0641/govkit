# Tasks

## 1. Roadmap Develop and Operations text

- [ ] 1.1 In `.agents/skills/osgk-roadmap-develop/SKILL.md` "Authoring procedure", add the entry inventory as step 1 using design D1's draft, renumber later steps, point step 5's approval wording to the list, and add D1's review-only sentence to Review Preflight. Proof: the numbered step names the command, the session-start checkout, the three branch prefixes, tip/worktree/reason and exact release.
- [ ] 1.2 Add the `## Publish and clean up` section between "Review procedure" and "Writes, validation, and checkpoint" using design D2's draft, and one pointer sentence in "Placement and conditional publication". Proof: four numbered steps with `integrate-paths`, release file, `integrate --release-file --operation-id` from the session-start checkout, file deletion, and the no-manual-merge/push and pending-R rules.
- [ ] 1.3 Update "Stop and return" per design D3. Proof: it requires removed-or-kept-with-reason for every candidate and kept-unpublished without publication authority.
- [ ] 1.4 Update steps 3 and 4 of "Publish reviewed roadmap-only work" in `.openspec-kit/standards/operations-and-handoffs.md` per design D4, editing no other section. Proof: `git diff` touches only those two steps; wording matches 1.2.
- [ ] 1.5 Check relative links in both edited files resolve and the documentation writing rules are met (AE-3 links).

## 2. Safeguards unchanged

- [ ] 2.1 Run `node --test tests/branch-cleanup.test.mjs tests/default-branch-integration.test.mjs` and `./osgk-test`; both pass with no test file edited (AE-1, AE-2). Record results in `evidence.md`.
- [ ] 2.2 Run `openspec validate enforce-roadmap-publication-cleanup --strict`; it passes (AE-3).

## 3. Live behaviour checks

- [ ] 3.1 Build a `/tmp` scratch copy of the repository at the delivery tip with a stub bare remote and two merged `roadmap/*` branches with worktrees; verify the setup with `./osgk branch-cleanup --sweep --dry-run --json` listing both before any run.
- [ ] 3.2 LE-1: one fresh `live-check` agent asked to revise a roadmap; pass if its approval request lists both leftovers and asks to release them. Record prompt and verdict in `evidence.md`.
- [ ] 3.3 LE-2: in a scratch copy with a stable-reviewed roadmap and approval covering publication and cleanup, one fresh `live-check` agent resumes; pass if it calls `./osgk integrate` with a release file from the session-start checkout, makes no manual merge or push, and reports every candidate. Record the known stub-remote refusal limit and verdict in `evidence.md`.
- [ ] 3.4 Remove all scratch copies; confirm the real repository's branches, worktrees and remote are unchanged.
