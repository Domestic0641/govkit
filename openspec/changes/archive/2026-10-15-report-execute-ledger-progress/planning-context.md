# Confirmed planning context

## Exact approved explanation

# Proposed change: `report-execute-ledger-progress`

## Problem (evidence)

- **An accepted requirement already exists.** `openspec/specs/change-execution/spec.md:1202` ("Execution reports progress from the tracked ledger") requires one short status line each time a task starts or completes, on each pause or reassessment, and when control returns. Counts must come from the Apply `progress` field. The Execute skill carries this rule in step 2 (`SKILL.md:172-175`, commit `8b417de9`). The rule is present at `c468e16e`.
- **Recent Pi Execute transcripts show it is followed rarely.** All of these sessions ran after the rule landed on 2026-10-14:
  - `agent-friendly-calls` (rule text present in the transcript): 488 tool calls, but only 3 status lines. Two gaps went **83 and 163 tool calls** without any text. Completions were batched (`✓ 1.1–1.2 complete`), and some returns gave only prose counts.
  - `offer-paseo-session-handoffs` (22:31): about 13 ledger writes and 127 prose updates, but **no** status lines in the ledger format. Prose such as "Task 1.1 done" left out the counts and the remaining or blocked tasks.
  - `production-cutover-and-handoff` (two sessions): ledger writes happened, and **no** status lines were posted.
- **Likely causes:**
  1. The rule is one sentence at the end of step 2's pause-classification block, so it reads as part of pause handling.
  2. Its triggers ("starts or completes") are not tied to the observable action the agent actually performs: writing `- [x]` and refreshing `openspec instructions apply --json`.
  3. Nothing forbids batching several completions into one line.
- **The archived packet `2026-09-02-pi-progress-visibility` is related but separate.** Its delivered fix is the generic Pi prompt line in `.openspec-kit/pi/package/extensions/index.ts:16`. That line asks for informational updates and does not ask for ledger status. It probably explains the frequent prose updates, but it does not produce the required status lines. That packet stays archived, and this change does not reopen it.

## Proposed outcome

Execute posts the required ledger status line reliably and at the right moments, as the accepted requirement already says. This **restores** the accepted behaviour. It does not create new behaviour.

## Baselines and boundaries

- **Smallest complete outcome:** make the existing requirement observable in practice. No new reporting surface.
- **Smallest complete plan:** edit only the Execute skill:
  - Move the status-line rule out of step 2 into its own short ledger-progress step, next to step 5 (CLI-tracked ledger).
  - Tie each trigger to an action: post the line right after each `- [x]` ledger write and Apply refresh, before starting the next task, on each pause or reassessment, and in the control-return report.
  - Require **one line per task**, with no batched ranges.
  - Keep the existing format and the "counts from `progress`" rule.
- **`skip_specs: true`:** the accepted requirement already covers this behaviour, and batching already violates it. No delta specs.
- **Removed or routed elsewhere:**
  - No change to the Pi extension prompt (it is generic, a separate packet owns it, and this is not a Pi-only defect).
  - No status file, hook, or enforcement script (the spec forbids a separate status file, and a mechanical hook would be oversized).
  - No prose-presence test (the testing standard rejects that as proof).
- **Evidence and acceptance:**
  - One local, live Pi Execute observation on a small throwaway fixture change with about 4 tasks. It checks that each completed task produces exactly one status line, that the counts match Apply `progress`, and that the return report lists the remaining tasks.
  - Repeat the transcript-count analysis above on that session.
  - The observation is exploratory and does not guarantee future compliance.
  - **No Windows host actions.**
- **Roadmap relationship (informed standalone disclosure):** Item 5 of `openspec-and-governed-workflows` (`make-governed-execution-incremental`) is still *Proposed*. It depends on Items 3 and 4 and will rewrite the Execute skill.
  - **Overlap:** this change edits the same file. Item 5 must later keep the restored rule.
  - **Risk:** a merge or rebase conflict when Item 5 starts.
  - **Why separate:** this is a small restoration of an accepted contract, and it should not wait for Items 3 and 4. No roadmap writes, and no lifecycle effect on Item 5.

## Authorized sequence after you approve

1. Run the duplication check and bootstrap preflight for `report-execute-ledger-progress`.
2. Create `change/report-execute-ledger-progress` at `c468e16e`, as you directed. That commit is on `change/offer-paseo-session-handoffs`, not the default branch, so the new change inherits that branch's unmerged work.
3. Run `paseo-workspace.mjs --apply` on the existing branch.
4. Hand off to the plan writer through `session-handoff.mjs`. The fresh session scaffolds, writes the plan, checkpoints it, and hands it to Plan Review.

Approving this grants no implementation authority.

**Please confirm:** approve this meaning, including the standalone route despite the Item 5 overlap and the `c468e16e` base? Or adjust it.


## Confirmation and sequence

The next owner message was exactly “proceed.” The approval covers the explanation and numbered sequence above, not implementation. Source session: `01a14048-2436-7206-ac20-c481d47c75c1`; full source file: `/home/ubuntu/.pi/agent/sessions/--home-ubuntu-.paseo-worktrees-2zzjpg1o-offer-paseo-session-handoffs--/2026-10-15T15-57-12-119Z_01a14048-2436-7206-ac20-c481d47c75c1.jsonl`. No External Governed Work Packet was present in that source conversation.

## Continuation placement

Repository: `/home/ubuntu/Dev/openspec-governance-kit`. Worktree: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/report-execute-ledger-progress`; workspace `wks_8141b65d7489a1bf`; branch `change/report-execute-ledger-progress`; immutable base `c468e16e029949884d8749dd3592b093cef74ac0`. Destination `--verify-session` passed at that exact clean base. Bootstrap and ordinary preflights passed with OpenSpec 1.14.1; schema `spec-driven`, repo-local action context. Publication policy is `balanced`; no remote publication is needed for local planning.

## Producer rewrite reconciliation

Invoked same-context rewrite in this producing conversation before freezing. Targets: proposal.md (owner: outcome, boundaries, proof and decision), design.md (executor/reviewer: reporting sequence, observation, documentation and recovery), tasks.md (executor: deliverables and checks), and this support record's explanatory sections (reviewer: authority, placement and readiness). The exact approved explanation above is immutable source and was retained verbatim, not rewritten.

Actual rewrite: “Move and operationalize the existing rule” became “Put the existing rule at each ledger action” in design and the task reference; “Prompt compliance remains probabilistic” became “Instructions cannot guarantee compliance”. These simplify the action and limitation without changing the reporting contract. Proposal and task bodies were compared with shorter candidates; their conditions, exact proof labels, task references and permission boundaries were substantially retained because removing those details obscured execution or acceptance. The support explanation was retained after comparison because exact identity and approval wording are needed for reconstruction. No unresolved meaning change was found. This is editorial reconciliation, not independent review or acceptance.

## Complete-plan readiness and frozen mutation scope

Result: **ready**. OpenSpec 1.14.1 Status reports schema `spec-driven`, `isPlanningComplete: true`, repo-local action context; proposal.md, design.md and tasks.md are done; `specs/**/*.md` is skipped and absent. Apply tracks all three tasks (1.1–1.3), 0 complete / 3 remaining, with no hidden nested tasks. One Evidence and Acceptance Plan is in proposal.md, with sequential full Automated Evidence 1–2 and Human Acceptance 1 labels; one Documentation Plan is in design.md. Every documentation action and proof maps to tasks 1.1–1.3. The ledger excludes review/acceptance/archive effects.

Delta applicability: no deltas; the unchanged-compatible accepted owners and full relevant scenarios are reconciled in design.md “Preserve the specification boundary”. Strict validation passes with `skip_specs: true`; cheap links/structure and whitespace checks pass. The source's transcript statistics remain attributed exploratory observations, not rerun proof or a claim of causal reliability. No external advisor realization applies. A fresh executor can find the settled sequence, observation boundary, required permissions, evidence claims and cleanup locally; no architectural rediscovery is assigned.

Frozen scope: .openspec.yaml, proposal.md, design.md, tasks.md and planning-context.md under this change only. Effects: planning and support, no skill or roadmap mutation. Immutable base and initial tip: `c468e16e029949884d8749dd3592b093cef74ac0`. Target-specific prior plan-review baseline: none (first plan). Source mutation owner: osgk-change-initiate; run/session label: report-execute-ledger-progress / Initiate continuation. Current commit: none for this run. Selected checkpoint action: first unpublished working commit, `initiate: plan Execute ledger progress restoration`; expected tree is the immutable base plus exactly these five files. Preserve the owner-selected inherited base and all unrelated branch bytes. Publication policy balanced; local review needs no remote publication. Required next transition: automatic Plan Review Preflight; implementation and Human Acceptance remain unauthorized/pending.

## Owner-approved correction superseding the fixture plan

After review, the owner offered a real end-to-end change using the updated kit as live acceptance. The presiding explanation proposed removing disposable fixture/setup/session-launch work, retaining direct inspection, assessing individual reports/counts/blockers/review continuation in that real session, and keeping live acceptance pending until assessed. It retained the proof-first ordering and actual-return distinction, with no installation or other-change execution authority. The owner answered “approve” to this exact correction and Update→Plan Review sequence. This supersedes the historical fixture/Automated Evidence 2 details above; original confirmation is retained as history, not current execution instructions. Current canonical proof: proposal.md Evidence and Acceptance Plan; method: design.md Owner-run live acceptance; two implementing tasks in tasks.md. No fixture admission waiver was approved or is needed.

Correction scope: accepted Review Findings 1–3, with Finding 2 resolved by the owner-selected real-run method rather than a fixture. Prior/new spec classification: skip_specs true → true; accepted reporting, proof and handoff obligations remain unchanged-compatible, no deltas. Original outcome and standalone disclosure remain intact. Smaller complete plan: one skill instruction repair plus direct checks and a prepared owner-run acceptance handoff; remove synthetic lifecycle/test setup and preserve honest pending acceptance. No extra reporting event, infrastructure, host or installation effect.

Producer same-context rewrite invoked over materially revised proposal proof/acceptance, design sequence/observation/Documentation Plan, tasks and this explanatory correction. Reader/purpose: owner understands evidence and pending acceptance; executor follows the exact instruction correction and handoff; reviewer reconstructs decisions. Actual simplifications include “Perform the bounded live local Pi Execute observation” → “Prepare the delivery and owner-run acceptance handoff”, and “On normal return” → “Only when control actually returns to the owner”. Exact accepted-owner references, proof labels and historical quotations are retained for precision. Reconciliation: all revised targets covered; no unresolved meaning ambiguity or new scope introduced. These are editorial changes, not independent review or acceptance.

Updated complete-plan readiness result: **ready**. OpenSpec 1.14.1 Status: proposal/design/tasks done, specs skipped and absent, isPlanningComplete true, unchanged repo-local action context. Full Apply ledger has exactly tasks 1.1–1.2, 0/2 done, no nested tasks. Proposal contains the sole Evidence and Acceptance Plan, Automated Evidence 1 and Human Acceptance 1; design contains the sole Documentation Plan. All delivery actions/checks map to the two tasks; live-run assessment and Human Acceptance remain workflow follow-up, not implementation checkboxes. Both directions of spec reconciliation preserve reporting/proof/return requirements unchanged; no delta applicability exercise is needed. Strict validation, local links/structure and whitespace checks passed. No executor needs to rediscover a fixture method or reporting sequence.

Update return packet: immutable original base c468e16e029949884d8749dd3592b093cef74ac0; correction run base/current predecessor f0327b100a7d8260320e60e458a165b71182498d; prior reviewed plan 33d84aab714469432fec46c1acacf556f5ef57be. Selected action: one update: successor preserving both identities, message “update: use owner-run progress acceptance”. Exact changed paths are proposal.md, design.md, tasks.md, planning-context.md plus qualified incoming Review-owned plan-review.md. Implements Review Findings 1–3 and owner-approved proof replacement; no source skill changed. Invalidated: fixture observation method and Automated Evidence 2 obligation, replaced by Human Acceptance 1 real-run assessment. Preserved: Automated Evidence 1, outcome, requirements, standalone relationship, security/host limits, no installation/execution authority. Remaining limit: no live compliance claim until an applicable real-run transcript and owner acceptance exist. Automatic next action: Plan Review Preflight on the exact successor/tree; Update makes no stability determination.
