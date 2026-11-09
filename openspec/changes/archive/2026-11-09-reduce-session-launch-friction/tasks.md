# Tasks

Settled realization lives in `design.md` (D1–D8, Evidence and Acceptance
Plan, Documentation Plan). Each task names its decision; do not re-decide it.
Return to planning if a task would change a requirement in
`specs/governed-work/spec.md` or an authority boundary.

## 1. Helper CLI (`.openspec-kit/bin/session-handoff.mjs`)

- [x] 1.1 D5: return `{ status: 'help', usage }` with exit 0 when `--help` or `-h` appears anywhere, before every other check; rewrite `USAGE` for the D1–D3 forms (`--approval`, `--note`, `--role`, `--workspace`).
- [x] 1.2 D1: add `--approval`, `--note`, `--role`, `--workspace`, `--task-source` to `FLAGS`; refuse `--approval-source`, `--owner-words`, `--handoff` as `option-retired` naming `--approval`; pass `approval: { ownerWords, note }` to the library.
- [x] 1.3 D4: collect every parse and form-level problem as `{ field, code, fix }` (unknown, retired, missing value, duplicate, missing `--approval` (lifecycle, non-change and work; review only under `always-ask`; `launch-confirmation-required` or `approval-missing`), model choice, task file, target, `--role`/`--workspace` outside `--work`, review coverage, round and owner-decision problems with no placeholder fix and their values kept in `correctedCommand`); refuse with the first problem's code as `reason`, plus `problems`, `correctedCommand`, `usage`, `attempts: []`, before any Paseo command.

## 2. Library (`.openspec-kit/lib/session-handoff/`)

- [x] 2.1 D1: in `paseo.mjs`, change all four packet headers to `Launch approval: "<words>"[ (<note>)]` (and the return/work equivalents); require `approval.ownerWords` instead of source/handoff; derive the recorded handoff identity from entry, target, branch and checkpoint; add `--task-source owner|agent` (default `agent`) selecting `## Owner-approved task` or `## Task (written by the agent from the owner's request)`; merge `startLifecycle`'s local identity checks into the D4 problem list.
- [x] 2.2 D1: in `profiles.mjs` `selectPair`, make `always-ask` require non-empty `approval.ownerWords` instead of `source === 'launch-statement-yes'`; keep escalation rules; apply the same in `returnToPlanner` and `review.mjs`.
- [x] 2.3 D2: resolve `--role` for work launches to the role's default tier through `role:` references from the merged profile; refuse both/neither/unknown as `model-choice-required` listing both fixes; record `selection.source: 'owner-role'`.
- [x] 2.4 D3: for work launches with `--workspace`, resolve the workspace by realpath `cwd` in `paseo workspace ls --json` (one match; else `workspace-not-registered` or `workspace-ambiguous` with candidates); skip the change-branch requirement; launch through `launchSession` so identity and cwd are inspected before the packet is sent; build the D3 work header from the target workspace's ID, cwd and, for a Git checkout, repository, branch and commit, with the caller only under *Source session*.
- [x] 2.5 D6: expand `--baseline` with `git rev-parse --verify <v>^{commit}`; refuse unknown/ambiguous into the problem list.
- [x] 2.6 D6: in `defaultBranchOf`, when `origin/HEAD` is unset run `git remote set-head origin --auto` once in the primary checkout and read `origin/HEAD` again; if it still fails refuse `default-branch-unknown` with that command as the fix.
- [x] 2.7 D6: in `placeDefault`, drop the `title === 'default'` check (keep `isolation === 'local'` and primary-checkout cwd); in `place`/`placeDefault`, on `duplicate-workspaces` keep records of the change's project and use exactly one, else refuse listing every record's ID and project with the archive fix. Leave `governed-workspace.mjs` unchanged.

## 3. Unit tests (`tests/session-handoff.test.mjs`)

- [x] 3.1 Add the unit cases listed in design.md *Evidence and Acceptance Plan* (help, multi-problem refusal, retired flags, approval forms, review without approval, role, workspace and its header, task-source headings, review values kept in `correctedCommand`, refusal→corrected-command recovery sequence, baseline, default branch via `set-head`, default-workspace title, duplicates, always-ask, packet header).
- [x] 3.2 Update existing tests only for the new flags and headers; keep reconciliation, title-retry, admission, return-to-planner and close-source coverage; run `node --test tests/session-handoff.test.mjs` and the full `npm test`, both passing.

## 4. Agent-facing documentation

- [x] 4.1 `harness-workspaces.md`: add the D8 approval table and *Helper limits* section; replace launch commands with the new forms; replace the once-only retry rule with D7 (including the 60 s marker check after uncertain results and the memory-retry condition); set the work-launch model rule from D2; delete *Offered direct launch*, the hold-message rule and the "ask for the pair before every work launch" text; remove repeated approval prose; result is shorter than at base `9fd9aedd`.
- [x] 4.2 `review-and-response.md`: update the dispatch command to `--approval`; point the retry rule to harness-workspaces D7 recovery; no other change.
- [x] 4.3 Managed block in `AGENTS.md` and `.openspec-kit/templates/agents-block.md` (identical text): replace the direct-`paseo run` offer with "start every session through the helper; when a documented limit stops it, report the limit and give the packet. Never use `paseo send` …".
- [x] 4.4 `osgk-change-initiate` and `osgk-change-execute` skills: update `always-ask`/launch-statement wording to `--approval`; no other change.
- [x] 4.5 `docs/testing.md` `session-handoff` row: add validation, help, derivation and retry-boundary coverage.
- [x] 4.6 Confirm no remaining reference to `--approval-source`, `--owner-words`, `--handoff`, `launch-statement-yes`, "Offered direct launch" or "hold message" in `.openspec-kit/`, `.agents/`, `AGENTS.md`, `docs/`, `tests/` and `openspec/specs/` (`grep -rn`; `roadmaps/` and archives are excluded), and run the suite's link and distribution-boundary checks.

## 5. Live launches and evidence

- [x] 5.1 Run live launches L1–L4 from design.md on this host at the delivered tip on `claude-bridge/claude-opus-5-5` / `low`, one owner-style request per fresh session (L4's message carries the earlier refusal, and the evidence says the error was induced); close launched sessions afterwards or report them for the owner.
- [x] 5.2 Record each run in `evidence.md` (prompt, verdict, decisive tool calls and state) against claims C1–C6; keep failed or invalid runs; do not retry a completed failed run.
- [x] 5.3 Run `openspec validate reduce-session-launch-friction --strict` and the staged whitespace check against `git merge-base HEAD main`; checkpoint delivery and hand off to Change Review.

## 6. Standard live checks (Change Review round 3 correction)

- [x] 6.1 Build the scratch fixtures, the `paseo` shim and the bare remote from design.md *Live checks*; prove the shim with a probe per run.
- [x] 6.2 Run S1–S6 before (base `9fd9aedd`, S1–S4 and S6) and after (tip, S1–S6) on the `live-check` role through the helper; keep failed and invalid runs.
- [x] 6.3 Record each run in `evidence.md` against C1–C8, label the earlier L-runs off-standard, archive the scratch workspaces and remove the clones; checkpoint and hand delivery to the planner.
- [x] 6.4 CR4-2 rerun: run S1, S2 and S3, before and after (6 runs), with each test agent started as a plain Pi session in the scratch (the prompt is its first owner message) per design.md *Live checks*; same model, shim, fixtures and probes; record each run in `evidence.md`, correct the S1 verdict as `findings.md` round 4 states, keep the earlier S1–S3 runs as invalid; checkpoint and hand delivery to the planner.
