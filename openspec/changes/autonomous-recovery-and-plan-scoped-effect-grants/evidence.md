# Delivery evidence

## Task 1.1 — Base qualification

Local and published `main` both resolve to `1f19e8915365af5de44aaa5270e8b1d4aee59fed` (`git ls-remote origin refs/heads/main`). This is also the merge base of reviewed checkpoint `877831c10b85ce5d06ba7474dc35fa97f4a5e62d`; no merge or rebase is needed. `openspec validate autonomous-recovery-and-plan-scoped-effect-grants --strict` passed with OpenSpec 1.14.1.

Admission: exact registered non-primary worktree and actual Paseo session placement passed; worktree clean. Other changes remain on separate branches: deferred review-routing has planning-only edits; completion work edits Operations and completion tooling, outside this delivery's write set. Evidence uses this pinned branch, not those unintegrated branches. No remote host or paid call is authorized or needed.

## Task 2.1 — Planning envelope

Applied design Decision 1's three standard edits verbatim apart from blockquote removal. `node --test tests/documentation-target-review.test.mjs`: 2 passed, including the confirmation-grant anchor. Rewrite comparison: candidate “List non-local effects in a bounded envelope” was rejected because it loses the approved definition (local delivery includes building, testing and recording). Retained the reviewed text for that precision; the execution path remains envelope → readiness → owner confirmation. No material divergence.

## Task 2.2 — Initiation confirmation

Applied Decision 1's initiation replacement, preserving the linked confirmation owner and stable-review prerequisite. Removed both contradictory no-execution clauses. Focused link tests: 2 passed; direct inspection confirms the old wording is absent. Rewrite candidate “Confirmation permits later execution” was rejected because it hides the envelope and stable-review condition; retained the precise reviewed sentence.

## Task 3.1 — Execute envelope grant

Applied Decision 2's entry and eligibility wording. The only remaining “is not a grant” sentence excludes checks, frames and prose outside the envelope. Focused documentation tests: 2 passed. Rewrite candidate “Use the approved envelope without asking” was rejected for omitting readiness, retries and outside-envelope routing; retained the exact approved wording and its pre-effect placement.

## Task 3.2 — Execute recovery

Applied Decision 3's stopping-cause bullet, step 4 and Stop and return replacement. Focused documentation tests: 2 passed. The ordered path remains correction → reassessment → safety exception or recorded escalation; existing proof-reset and same-obligation safeguards remain. Rewrite candidate “Retry twice, then escalate” was rejected because the allowance is a ceiling, local loops are different, and early stops remain mandatory. Retained the reviewed paragraphs for these distinctions.

## Task 3.3 — Shared recovery route

Applied Decision 3's shared escalation-route edits; focused documentation tests: 2 passed. Rewrite candidate “Escalate to the right workflow” was rejected because it hides the actual route and incident exception. Retained the reviewed rule naming Execute, Plan Review and the owner. Recovery remains the canonical owner of correction criteria; consumers retain only their routing consequence.

## Task 4.1 — Plan Review intake

Applied Decision 4's escalation intake, Change Review continuation, protected-meaning correction, Stage 1 envelope check and Stop and return edits. Documentation tests: 2 passed. Rewrite candidate “Correct mechanics automatically and start Execute” was rejected because it drops per-blocker history, recovery justification and authority checks; retained the reviewed passages. The extra envelope check sits immediately after recovery checks, before evidence reuse.

## Task 4.2 — Launch routes

Applied Decision 4's approval-source and route replacements. Documentation tests: 2 passed. Helper code and model configuration unchanged. Rewrite candidate “Plan confirmation covers all launches” was rejected because it incorrectly generalizes beyond this plan's Execute/Plan Review transitions. Retained the exact approval scope and the always-ask exception; only wrapping differs from the draft.

## Task 5.1 — Specification coverage

Compared all four delivered delta capabilities with Decisions 1–4: execution entry, per-blocker correction and early-stop rules, safety exception, readiness, escalation record/launch, confirmation authority, Plan Review intake/history/corrections/envelope checks, and fresh-session routes are present in their named owners. Decision 6's unchanged-compatible owners retain reassessment without another agent, same-obligation replacement, exceptional-discovery classification, consolidated authority requests, helper-only launches, finite-recovery checks and Change Review Stage 2 routing. Model-role configuration is unchanged and matches Decision 5. Accepted specs remain untouched; deltas are present (no skip-specs claim).

Minimum sufficient implementation: applied the reviewed procedural text directly; no helper, state, counter, configuration or test apparatus added. Removing the envelope or readiness rule would omit approved behavior. Rewrite targets are reconciled in the individual task entries; preserved draft wording is deliberate, not evidence of behavioral compliance.

## Automated Evidence 1: Structure and no regressions

- `./osgk-test`: 89 passed, none failed or skipped.
- `./osgk-test --integration`: 201 passed, 2 platform skips, one file failed before tests because this worktree lacked `@earendil-works/pi-coding-agent`. All other integration files passed.
- Recovery cause: absent declared local dependencies, not a delivered-rule defect. Installed cached dependencies with `npm install --offline --ignore-scripts --package-lock=false --no-audit --no-fund` (128 packages; no network, scripts or lockfile). New approach: rerun only the affected file after dependency preparation, rather than repeat the whole expensive suite. `node --test tests/agent-action-runtime.test.mjs`: all 114 tests passed. Together these runs cover the integration inventory; no full-suite rerun claimed.
- Strict OpenSpec validation passed (1.14.1); `git diff --check` clean. Scoped `git diff --stat` lists only seven planned instruction files and this change's ledger; new evidence paths checked separately with `git status --short`. No accepted spec, generated skill, helper or configuration edits.

Limitation: structural and fixture checks do not prove agents follow the new rules or quantify reduced owner burden. Human Acceptance 1 remains pending independent Change Review.

## Automated Evidence 2: Replay of the 2026-10-19 control returns

Classified all 173 entries in [the replay](evidence/replay.md): 22 removed, 135 remain (including 75 other/completed-work records), 16 undetermined. No owner replies, original logs, paid calls or remote hosts used. No retry is simulated because checked causes and new approaches cannot be established from reasons alone. Each row names its deciding rule and always-ask consequence. This single-agent desk classification is not causal or behavioral proof.

Rewrite reconciliation for the replay: candidate “22 interruptions eliminated” was rejected because it falsely implies measured outcomes and known grants. Retained conditional “removed” with explicit authority and evidence limitations; table identifiers and quoted recorded reasons remain unchanged.

## Execute checkpoint and frozen handoff

Run: owner-invoked Execute, Paseo session `0859e420-a4af-4a73-a90c-841daaea659c`. Source mutation owner: Change Execute. No working commit existed for this run; selected first exact-path `execute: deliver plan-scoped grants and autonomous recovery` checkpoint, preserving relied-upon reviewed plan `877831c10b85ce5d06ba7474dc35fa97f4a5e62d` and immutable base `1f19e8915365af5de44aaa5270e8b1d4aee59fed`.

Completed labels: 1.1, 2.1, 2.2, 3.1, 3.2, 3.3, 4.1, 4.2, 5.1, 6.1, 6.2. Changed surfaces: the seven instruction paths in design Decisions 1–4, this change's tasks/evidence and replay. Effects: plan-level grants, readiness planning, recovery/escalation and launch routes. No executable implementation, accepted specs, model config, generated skill, roadmap, deployment or host change. Evidence depends on pinned plan/deltas, these instruction bytes, existing test inventory and cached declared dependencies. Earlier plan review remains origin evidence, not delivery review.

Limitations: no live agent-behavior experiment; replay is conditional and single-agent; integration used an initial broad run plus the repaired dependency-specific file rerun, with 2 platform skips. Human Acceptance 1 pending. Remaining delivery tasks: none; blocked delivery tasks: none. Automatic receiving owner: Change Review Preflight, which selects coverage, Stage 1 and reviewer independently. No publication required for local review reliance under balanced policy.

## Change Review continuation

Round 1 Preflight and its permission stop are recorded in [findings.md](findings.md). Isolated first-delivery review is required, but the plan excludes paid model calls. No reviewer was dispatched; no independent review or acceptance is claimed.

Owner-facing rewrite reconciliation: replaced “review authority conflict requires envelope expansion” with “The plan excludes paid model calls; may I run one isolated review?” because the latter states the actual action and limit. Kept the delivery checkpoint, pending review, model pair and no-launch condition intact.

## Change Review Round 1 result

The owner approved one isolated review; it completed with matching requested/observed Opus 5.5 low, clean repository post-check and successful cleanup. [findings.md](findings.md) owns the configuration, result, three findings, limitations and Stage 2 routing. Possible plan defects RF1/RF2 require Plan Review Stage 2; RF3 limits the replay benefit claim. No independent pass or Human Acceptance is claimed. A fresh planner launch remains outside the completed one-review grant.

Owner-facing rewrite reconciliation: changed “two plan defects reached delivery” to “two possible plan defects need Plan Review assessment” to preserve Change Review's routing boundary. Replaced an abstract authority explanation with the concrete choice to approve one planner launch or use the frozen manual handoff. Finding identities, model pair, no-edit boundary and pending acceptance are preserved.
