# Drift register: fdc4dc43 → 64424a6f

This register covers every change archived between the old kit checkpoint
`fdc4dc43` and the new one, `T = 64424a6f`. The range runs from
`2026-10-28-bootstrap-openspec-kit2` to
`2026-10-31-check-integration-before-archive` (roadmap item A0; design D3 of
`openspec/changes/move-conversion-kit-checkpoint`).

Each change has exactly one of five dispositions:

- **absorbed into a ledger**;
- **held for A1a, A1b or A1c**;
- **held for A6**;
- **for the runtime roadmap**;
- **no agent-behaviour content**, with the reason.

The rows are the ones added in the checkpoint move. The change's evidence
(`evidence.md`, sections 1.1 and 1.2) maps each source hunk to its rows. Each
hunk is attributed to a change by `git blame --first-parent` of its `T` lines
and that change's delta spec headings.

The review, execute and complete workflows have no ledgers yet. Edits a change
made to their skills, or to specs outside the three source sets, are listed in
the reason. They are registered for A1a, A1b and A1c's pass 0 and get no rows
here.

| Change | Files it touched (outside `openspec/changes/`) | Disposition | Reason, rows or held item |
| --- | --- | --- | --- |
| `2026-10-28-bootstrap-openspec-kit2` | `openspec-kit2/` (51 files), this roadmap's `workspace/`, `roadmap.md` and `conversion-process.md`, `roadmaps/action-framework/roadmap.md`, `AGENTS.md`, `docs/` | no agent-behaviour content | It moved the non-normative design and the conversion workspace into the repository. Nothing in the release payload changed, and no installed agent reads these files. No source hunk comes from it. |
| `2026-10-28-cross-platform-line-endings` | `.openspec-kit/bin/` (generate-agent-action-catalog, openspec-archive-rehearsal, openspec-preflight, osgk-updater), `.openspec-kit/lib/` (line-endings, agent-action-runtime, governed-workspace, pi-bundled-source), `openspec/specs/line-ending-tolerance/`, tests | absorbed into a ledger | Frame: helper internals only. R2327 and R2328 (left-to:kit-mechanics and the rehearsal command, destinations unchanged) are new rows because the rehearsal usage line and the updater's first comment line changed. R395 and R401 carry forward (hunks F1–F3, F22). `line-ending-tolerance` is not a source of any ledger. |
| `2026-10-28-enforce-whitespace-at-checkpoint` | `.agents/skills/` (change-initiate, change-update, change-execute, change-review, change-complete, plan-review, manage-documentation), `operations-and-handoffs.md`, `openspec-archive-rehearsal.mjs`, `governed-work` and `change-completion` specs, `docs/testing.md`, tests | absorbed into a ledger | Planning R1220. Frame R2327, R2329–R2343 and R2351. Change R422–R423c. The checkpoint whitespace check is `tool:one-commit`. Registered for pass 0: the same check in the execute, review, plan-review and complete skills (A1a–A1c), and the `change-completion` requirement "Completion corrects only proven meaning-preserving formatting" (A1c). |
| `2026-10-28-guide-review-dispatch-refusals` | `session-handoff.mjs`, `.openspec-kit/lib/session-handoff/`, `review-and-response.md`, change-review and plan-review skills, `governed-review` spec, tests | absorbed into a ledger | Frame R2345–R2345b, R2346, R2347, R2348 and R2349 (coverage guard order, the explicit owner question for `effectively new`, and helper option errors). R408 and R1864 carry forward (the helper's usage line and a scenario-only hunk). Registered for A1a's pass 0: the `review-and-response.md` and review-skill wording. |
| `2026-10-28-restore-execute-task-progress-reporting` | `.agents/skills/osgk-change-execute/SKILL.md` only | held for A1a, A1b or A1c | Held for A1b. It touched only the Execute skill, which no ledger has yet. A1b's pass 0 takes up the task start and completion lines. |
| `2026-10-28-runtime-git-pi-spike` | `roadmaps/action-framework/roadmap.md` only | for the runtime roadmap | It is a runtime spike recorded in that roadmap. No kit source changed. |
| `2026-10-28-runtime-hand-rendered-card-run` | `roadmaps/action-framework/roadmap.md` only | for the runtime roadmap | It is a runtime card run recorded in that roadmap. No kit source changed. |
| `2026-10-29-guard-repeated-session-launch` | `.openspec-kit/lib/session-handoff/`, `harness-workspaces.md`, `review-and-response.md`, `governed-work` spec, tests | absorbed into a ledger | Frame R2313 (never rerun a returned `start`; at `review:`, alt. `rule:recovery.bounded`) and R2358 (the helper keeps Paseo stderr off its output). Registered for A1a's pass 0: the `review-and-response.md` wording. |
| `2026-10-29-isolate-test-git-identity` | `osgk-test`, `scripts/test-inventory.mjs`, `docs/testing.md`, tests (16 files) | no agent-behaviour content | It isolates the Git identity used by the kit's own test suite. No source in any ledger changed, and no agent instruction changed. |
| `2026-10-29-launch-non-change-governed-sessions` | `session-handoff.mjs`, `.openspec-kit/lib/session-handoff/`, `config/model-roles.yaml`, `harness-workspaces.md`, `operations-and-handoffs.md`, `governed-work` spec, tests | absorbed into a ledger | Frame R2311–R2311h, R2314–R2321, R2324, R2325, R2344, R2352–R2354, R2359–R2362, and the renumbered R2371–R2375. Direct launches name their workspace (R2311c, R2324, R2361: routing-layer:owner-messages). Open: whether Roadmap Develop and Improvement Capture sessions may be launched. T reverses R238c, which was `superseded:M2`. Rows R2311b, R2311h, R2314, R2316, R2317, R2319, R2320, R2344, R2352, R2359, R2360 and R2362 are at `review:` for sitting 2. Any owner-level conflict goes to A3, and route launches are A6's to design. |
| `2026-10-29-recoverable-session-handoff-interruption` | `session-handoff.mjs`, `harness-workspaces.md`, `review-and-response.md`, change-execute, change-review and plan-review skills, `.openspec-kit/pi/package/extensions/index.ts`, `governed-review` and `agent-action-runtime` specs, tests | absorbed into a ledger | Frame R2312, R2322 and R2350: the 660 s Bash time limit for `session-handoff.mjs start`, a harness mechanic (left-to:kit-mechanics). Not in any source set: the Pi extension's rule that a native Bash timeout is not an owner interruption (`agent-action-runtime` spec). Registered for A1a and A1b's pass 0: the skill and `review-and-response.md` wording. |
| `2026-10-29-runtime-card-efficiency` | `roadmaps/action-framework/roadmap.md` only | for the runtime roadmap | It is a runtime card measurement recorded in that roadmap. No kit source changed. |
| `2026-10-30-host-model-role-defaults` | `osgk-updater.mjs`, `config/model-roles.yaml`, `.openspec-kit/lib/session-handoff/`, `harness-workspaces.md`, `install-or-upgrade.md`, `governed-work` spec, tests | absorbed into a ledger | Frame R2298–R2310, R2328, R2355–R2357, R2363–R2365, and the renumbered R2366–R2370: the layered role profiles (host file and change overlay) and the owner-named pair as the top layer (profile:user-selected). R325–R328 carry forward. |
| `2026-10-30-project-declared-pre-integration-check` | `.openspec-kit/bin/integration-check.mjs`, `osgk.mjs`, `.openspec-kit/lib/integration-check.mjs`, `testing-and-evidence.md`, `pre-integration-check.md`, `.osgk/integration-check.yaml`, change-execute, change-review and change-complete skills, `change-execution`, `change-review`, `change-completion` and `project-integration-check` specs, tests | held for A1a, A1b or A1c | The declared pre-integration check is Execute, Review and Complete behaviour. Its rows are change R424–R448 and frame R2326: `review:` where an action owns the duty, `left-to:` for the helper and the declaration format. They are held for A1c (the gate), A1b (Execute's run) and A1a (Review's record check). Candidate catalogue entry: `command:integration-check`. |
| `2026-10-31-check-integration-before-archive` | `openspec-archive-rehearsal.mjs`, `.openspec-kit/lib/integration-check.mjs` and `agent-action-runtime`, `testing-and-evidence.md`, `pre-integration-check.md`, change-execute, change-review and change-complete skills, `change-execution`, `change-review`, `change-completion`, `project-integration-check` and `agent-action-runtime` specs, tests | held for A1a, A1b or A1c | It moves the check before the archive. Frame R2327 (`--run-integration-check`). Change R436–R438, R444 and R446 (gate position, rerun and recovery) are held for A1c. R445 (the waiver) is at `review:rule:owner.authority`. |
