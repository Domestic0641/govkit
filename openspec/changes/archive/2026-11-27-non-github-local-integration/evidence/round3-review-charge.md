# Plan Review round 3: the owner's audit charge for Stage 1

The owner's words (2026-11-26): "be sure to have fable low review the propsoed chnage to the card and agent instructions. this is delicate and there should be audit back to the original kit conversation ledger to ensure that we are CORRECTING and not INVENTING> and any divergences are intentional and approved."

Review design D9 of `openspec/changes/non-github-local-integration/design.md` and its tasks (group 2b, 3.3b), and also the plan as a whole for coherence after the change. In particular:

1. **Check the audit table.** Open each locator in D9's "Audit" table: v1's `.agents/skills/osgk-change-review/SKILL.md`, `.openspec-kit/standards/harness-workspaces.md`, and under `roadmaps/action-framework-conversion/workspace/` the files `conversion/frame/ledger.md`, `history/adopted-drafts/complete.md`, `history/adopted-drafts/sessions.mapping.md`, `conversion/sessions/audit.md`, `conversion/sessions/for-owner.md` and `conversion/complete/*`. Say whether each row is quoted and read correctly.
2. **Search for what the table missed.** Look for any owner decision, ledger row, departure or question that chose `same` for completion's context, or that addressed v1's fresh completer, anywhere in `roadmaps/action-framework-conversion/` and `openspec/changes/archive/` (for example the archived changes `draft-complete-workflow` and `design-planner-session-and-launches`, and their `plan-review.md`). A missed owner decision is a blocking finding.
3. **Classify each element of D9's design (items 1–6):** *restores v1* (cite it), *follows an existing v2 pattern or rule* (name it, for example `execute.worker`, `sessions.owner-questions`), or *new*. Every *new* element must be in D9's divergence list. An unlisted invention is a finding.
4. **Check the design against `openspec-kit2/framework.md`** (`change.complete`, `execute.worker`, `change.execute`'s delegate step, `sessions.context`, `sessions.owner-questions`, `work.handed-on`) and `openspec-kit2/bin/action.mjs`: is it buildable as written, does it break route A (D1–D4b), and are the tasks enough to build and prove it?
5. **Check the live-run effect** (`u-l2`, the budget, the frozen rows).

Report findings with locators and severity. Do not edit anything.
