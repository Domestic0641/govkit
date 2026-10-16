# Tasks

This plan grants no execution authority; Change Execute requires separate
authorization. All work is Markdown on Linux. No Windows host action, script,
command, test harness or existing-packet cleanup is included. Each edit
follows the settled wording in [design.md](design.md#decisions); return to
planning if an edit would change that meaning.

## 1. The shared standard owns the scan, overlap, reconciliation and disposition rules

- [x] 1.1 Rewrite `## Inspect relevant proposals and roadmaps` in `.openspec-kit/standards/improvement-proposals.md` per design Decision 1 (full title/summary scan, meaning-based overlap, recorded comparison, overlap → enhance, unclear → stop); verify each of the six listed points is present once and the portfolio and roadmap-fit paragraphs are unchanged.
- [x] 1.2 Add `## Reconcile an enhanced or partly used packet` per Decision 1 (five steps, `Taken on elsewhere`, no appended update section); verify its anchor resolves from the skills in group 2.
- [x] 1.3 Add `### Disposition packets used in planning` (including the partly-used preview and the default-branch drift stop) and update `## Preserve advisory state and non-promotion`, `## Consumer responsibilities` and `## Validate the result` per Decision 1; verify the fully used path still points at the existing archive and exact-source closure rules without restating them.

## 2. Consuming skills apply the standard without copying it

- [x] 2.1 Update `osgk-improvement-capture` §4, §7 and §8 per Decision 2; verify §4 no longer offers a competing packet and links the new reconciliation section.
- [x] 2.2 Update `osgk-roadmap-develop` step 4 and its consult links per Decision 2; verify the scan record goes in `review.md`, the roadmap confirmation names used packets and previews partly used rewrites, the enumerated packet effects include the rewritten remainder, and the existing source/destination checks remain.
- [x] 2.3 Update `osgk-change-initiate` planning-meaning step 1, plan step 3 packet paragraph and consult links per Decision 2; verify the scan record goes in the proposal origin section and "Roadmap adoption routes through Roadmap Develop" remains only for strategy-level substance.

## 3. Owner-facing template and guide describe the new journey

- [x] 3.1 Add the optional `## Taken on elsewhere` section and the compared-candidates note to `.openspec-kit/docs/templates/improvement-proposal.md` per Decision 4; verify `tests/improvement-organization.test.mjs` still passes.
- [x] 3.2 Update `## What the agent does before writing` and `## What can happen later` in `.openspec-kit/docs/improvement-proposals.md` per Decision 4; verify the guide links to the standard and no longer says roadmap-linked adoption stays with Roadmap Develop.
- [x] 3.3 Apply the same-context rewrite to every target in groups 1–3; verify meaning is unchanged and no consumer repeats the standard's procedure.

## 4. Evidence shows the five cases and structure hold

- [x] 4.1 Record Manual Check 1's five-case walkthrough in `evidence.md`, citing the exact delivered instruction lines for each case; verify each case reaches the result stated in the proposal.
- [x] 4.2 Run `openspec validate govern-improvement-lifecycle-and-deduplication --strict`, `node --test tests/improvement-organization.test.mjs` and `git diff --check` (Automated Evidence 1); record the results in `evidence.md`.

## 5. Reconcile the omitted execution-path consumers

- [x] 5.1 Update the roadmap standard's packet paragraph and isolated-roadmap placement rules in `harness-workspaces.md` and `osgk-roadmap-develop/SKILL.md` per design Decision 6; verify full scans and exactly enumerated full/partial effects agree with the canonical standard, preserving admission safeguards.
- [x] 5.2 Update Operations' roadmap publication and accompanying-history paragraphs and the governed-lineage guide summary per Decision 6; inspect that confirmed remainders traverse the exact-scope gate without weakening unrelated-content, history or publication checks.
- [x] 5.3 Add the used-packet drift-check invocation at Change Complete step 11 and Operations' accepted-change integration paragraph per Decision 6; inspect existing scope/history/tree guards for enumerated archive/remainder support and record the result, stopping for Review if code changes would be needed.
- [x] 5.4 Rewrite and reconcile every revised consumer, extend Manual Check 1 through placement and integration with exact delivered references, correct the earlier six-surface sufficiency claim, and repeat Automated Evidence 1; record proof and limitations in `evidence.md`.

## 6. Recommend a route for split-ownership overlap

- [x] 6.1 Update `## Inspect relevant proposals and roadmaps` in `.openspec-kit/standards/improvement-proposals.md` per design Decision 7 (split-ownership step with recommended route and strategic stop; step 6 and roadmap-fit stop recommend when supportable); verify single-owner overlap and the portfolio paragraph are unchanged.
- [x] 6.2 Update `osgk-improvement-capture` §4 and the owner guide's `## What the agent does before writing` per Decision 7; verify both link the standard without restating its routes.
- [x] 6.3 Apply the same-context rewrite to the revised targets, add case 6 to Manual Check 1 with exact line citations, repeat Automated Evidence 1, and record results in `evidence.md`.

## Workflow follow-up

- After the correction's Change Review, rerun live case 5 against the same observation (READ-ONLY afterwards, no writes); record it in `evidence.md`.

- Human Acceptance 1 (owner decision on Manual Check 1) is presented after Change Review.
- After completion, observe the next real overlapping capture and the next planning run that uses a packet.
- Roadmap item 2 (`isolate-direct-side-work`) reconciles files shared with this change when it is initiated.
