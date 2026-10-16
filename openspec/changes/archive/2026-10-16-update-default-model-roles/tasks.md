## 1. Per-kind isolated review lookup

- [x] 1.1 In `.openspec-kit/lib/session-handoff/profiles.mjs`, export `reviewWorkflow(kind)` returning `` `stage-1-${kind}-review` `` (design D1) and use it in `inspectProfiles` in place of the literal `'stage-1-review'`.
- [x] 1.2 In `.openspec-kit/lib/session-handoff/review.mjs`, import `reviewWorkflow` and pass `workflow: reviewWorkflow(reviewKind)` to `selectPair` in place of `'stage-1-review'`. Do not add a fallback to the old key.

## 2. Shipped defaults

- [x] 2.1 Update `.openspec-kit/config/model-roles.yaml` to exactly the roles, workflows, pairs and setting in design D2. Keep the block YAML style and the existing header and `extraordinary` comments, and leave the planner `first-line` and worker `first-line`/`extraordinary` tiers unchanged. `plan-reviewer` has a `default` tier only.

## 3. Specs and guidance (location, not values; review-role wording)

- [x] 3.1 `.openspec-kit/docs/install-or-upgrade.md` Step 6: replace "defaults with `launch-approval: always-ask`" with wording that says the defaults, including `launch-approval`, are set in the managed `.openspec-kit/config/model-roles.yaml`. Name no values. Add a short upgrade note: an overlay that maps `stage-1-review` should delete that key and rely on the Kit's per-kind mappings; to map `stage-1-plan-review` or `stage-1-change-review` to a different role, the overlay must also clear the shipped role that covers it (for example `plan-reviewer: { workflows: [] }`), because a duplicate mapping makes the whole profile invalid (design Risks; Plan Review finding 1).
- [x] 3.2 `.openspec-kit/standards/harness-workspaces.md` Model roles: replace "`stage-1-review` maps to planner. Its extraordinary tier is deliberately absent, so ask the owner for that pair." with a sentence that says isolated Stage 1 looks up `stage-1-plan-review` or `stage-1-change-review` by review kind, the shipped mappings are in the managed file, and an absent tier means the owner names the pair. In the isolated-review precedence (`… → planner role under this setting → …`) and launch step 1 ("configured planner role"), say "review role" instead.
- [x] 3.3 `.openspec-kit/standards/isolated-agent-profiles.md` (lines ~19, ~30, ~56): replace "planner role" with "the role covering the review kind's Stage 1 key" on first use and "review role" afterwards. Change nothing else.
- [x] 3.4 `.agents/skills/osgk-plan-review/SKILL.md:333`: replace "planner role" with "review role (`stage-1-plan-review`)".

## 4. Tests (shape, not values)

- [x] 4.1 In `tests/session-handoff.test.mjs`, switch the `profileBase` fixture and every test reference from `stage-1-review` to `stage-1-plan-review` (keep the planner fixture semantics), and keep each existing assertion's intent.
- [x] 4.2 Replace the body of `shipped model roles load through the production YAML reader` with the shape-only checks in design D5, covering the five lifecycle entries named there plus both review keys. Assert no model names, role names or setting value.
- [x] 4.3 Add one test: with injected `profiles` mapping `stage-1-plan-review` and `stage-1-change-review` to different roles and a stub `run` that returns the provider inventory, `inspectProfiles({ reviewKind: 'plan' })` and `({ reviewKind: 'change' })` report the two different roles. Also assert `reviewWorkflow('plan') === 'stage-1-plan-review'`.

## 5. Verification and evidence

- [x] 5.1 Run `node --test tests/session-handoff.test.mjs`; all pass.
- [x] 5.2 For each lifecycle entry and `--kind plan` / `--kind change`, run `node .openspec-kit/bin/session-handoff.mjs profile` and record setting, role, default pair and inventory validation in `openspec/changes/update-default-model-roles/evidence.md`. Each must match design D2.
- [x] 5.3 Confirm `grep -rnw "stage-1-review" .openspec-kit tests .agents/skills/osgk-*` returns only the task 3.1 migration note in `.openspec-kit/docs/install-or-upgrade.md`. Canonical `openspec/specs` lines change at archive through the deltas.
- [x] 5.4 Run `openspec validate update-default-model-roles --strict`, `node --test tests/distribution-boundary.test.mjs` and `git diff --check`; all pass.
