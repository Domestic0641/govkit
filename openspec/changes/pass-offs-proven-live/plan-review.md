# Plan Review: pass-offs-proven-live

## Round 1 (count 1): first complete plan

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `45f8a2fb`).
- **Baseline:** `7afa506feddbe9d6524632736975eda8666e6df3` on `change/pass-offs-proven-live`, base `47a98d9b738c7d43236c336b0ef9342da9f98ba2` (merge base with `main`). Worktree clean.
- **Readiness:** OpenSpec preflight `ready` (runtime 1.14.1); `openspec validate --strict` passes; `isPlanningComplete` true (proposal, design, tasks; specs skipped).
- **`skip_specs`:** true. The change alters K (`openspec-kit2/`), which is non-normative and outside the release payload, and no accepted requirement or scenario changes. No delta artifact exists. The classification holds.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change pass-offs-proven-live --target-ref main` returned `passed`; no paths, no findings; both whitespace checks (synchronized-specs, prospective-integration) exit 0; tree `0dc2e17b`.
- **Coverage and rigor:** `new` coverage (first plan). Focused rigor: the plan changes agent-read cards and route admission and spends about 25 live sessions, but each fix is reversible and directly provable by no-model cases.
- **Stage 1:** isolated, read-only, through `session-handoff.mjs start --kind plan --coverage new --round 1`. Selection from model roles (change overlay): plan-reviewer `claude-bridge/claude-fable-5-2` low; requested and observed the same pair (provider `pi-reviewer`). Session `37da3529`. Post-check `completed`; the helper's limitation applies (it cannot detect pushes or writes outside the worktree). The result is usable; no format problems.

### Stage 1 result

Nine Review Findings; no Feedback Items. The reviewer confirmed the roadmap fit, the K code citations, the d-l2 figures and the like-for-like baseline. Limitations: no Git commands, nothing run, K read only at the cited passages, the source planner session not visible.

### Stage 2 dispositions

All nine are accepted. Each is a correction inside protected meaning: none changes the outcome, the owner's bar, the boundaries, the acceptance or the effect envelope. Expected coverage of the return: `bounded`; Stage 1 of the next round runs in this session.

- **Review Finding 1 (the bar and the three deferred patterns): accepted, clarification.** Checked: C6 `evidence.md` 15.8 classes all three patterns "card or text unclear"; d-l2 hit two of them (`60d67d2a#94`, `#169`). The owner's bar stays as stated: a hit on any of the three counts as recurring. The fixed list stays as the roadmap gives it, so none of the three is fixed before round 1. Between rounds, a round-1 hit on any pattern may be fixed within the approved kinds (messages, usage, templates, card wording); that already covers the card-wording fix for "rework-lines-open" and a card line showing the not-accepted line form. A fix that needs a new option (`--line`) is not allowed; its hit stays a shortfall. The plan states that a round-1 shortfall on these patterns is likely. Route: Change Update (D2, D7, proposal Limits, Risks).
- **Review Finding 2 (D4's admission rule): accepted.** Checked: `execute.mjs` `renderPacket` and `unitReturn` already separate `here` (ledger) and `apart` (unit file) per unit. Correction: the rule is per unit. `tasks done` admits a `change.execute` evidence entry for a task whose unit the run block notes `here`; `apart` units keep the worker ritual unchanged. Worker sessions of earlier executions do not matter. F's `do-here` text states the same condition. A mixed-execution `check-execute` case is added. Route: Change Update (D4, D11, task 3.2).
- **Review Finding 3 (template and heading check): accepted.** Checked: the review template's sections are level-2 headings and K reads the reviewed commit inside "Coverage and rigor". Correction: D3 compares only level-2 headings; the `reviewed commit:` placeholder goes under "Coverage and rigor"; the per-item lines are a placeholder instruction inside "Lines": one `### <step label>` section per review step the card names, in card order, each with its `of:` and Result lines (no table). Route: Change Update (D2.4, D3, tasks 2.4, 3.1).
- **Review Finding 4 (F passages D4 and D5 contradict): accepted.** Correction: D4, D5, the Documentation Plan and tasks 3.2 and 3.3 name `framework.md` at the `follow-ups` preamble (about line 185), the task-boundary note (about 853), `execute.worker`'s "Session context" (about 904), step 3's "The packet" and `renderPacket`'s text; a sweep of F for "task boundary" and the in-session `execute.worker` start is part of task 3.3. Route: Change Update.
- **Review Finding 5 (two items not in the roadmap's fixed list): accepted, restores confirmed meaning.** The confirmed meaning is the roadmap's fixed list. D2.10 ("refusals that name the way on") and the space-separated `--unit` parse are removed from the fixes and go on the deferred list; D2.2 keeps only the value forms in usage lines. Either may still be made between rounds if a round hit calls for it, within the approved kinds; the `--unit` parse change is not a message change, so it stays deferred. Route: Change Update.
- **Review Finding 6 (run o's models): accepted; open question closed.** Roadmap R2b's owner text (lines 509–515) lists the orchestrated sequence apart from the DeepSeek live-test sessions and asks for several models, with Opus, Sonnet and a cheaper worker as the example. The plan's reading (planner on the live-check pair, executor Sonnet 5.5 low, worker Haiku 5.5 low, all through `claude-bridge`) applies that owner text and stays inside the effect envelope. No owner question is needed. Route: Change Update (remove the open question; state the source).
- **Review Finding 7 (run s's stop point): accepted.** Correction: run s keeps d-l2's header unchanged except the run name: `stop: archived`, `keep: planner`, `follow-ups: required`. Route: Change Update (D7, task 4.3).
- **Review Finding 8 (run u's idea; run x's saved state): accepted.** Corrections: run u's idea is named: `reserved-zero-ports`. T's `admitRelative` (`mcp/paths.ts`) admits `COM0` and `LPT0`, which Windows' file-naming rules reserve, and `docs/contract.md` lists `COM1`–`COM9` and `LPT1`–`LPT9`. Two task groups: the refusal with `node` checks, and the contract line. Run x's states are made after run u ends, not during it: for each of the four route commits run u's change branch recorded, the driver rebuilds T and sets the change branch and its worktree at that commit, with no session or label records for the change. This removes the race. Route: Change Update (D9, tasks 6.2, 6.3).
- **Review Finding 9 (minor accuracy): accepted.** Corrections: `header-from-label` also in `bin/follow-up.mjs:48`, and its cases are in `check-actions` and `check-session` (D2.7, D11, task 2.6); the default-branch fallback uses the primary checkout's branch only when it is not a `change/*` branch, else refuses naming `--default`, with that case added (D2.9, task 2.7); task 7.3 uses `node .openspec-kit/bin/openspec-native.mjs validate … --strict`. The budget point is already a disclosed risk with the 30-session hard stop; no change. Route: Change Update.

### Minimum sufficiency

No accepted item changes protected meaning, so no reapplication is needed. Finding 5 removes two planner additions; Findings 2 and 8 replace a broken rule and an underspecified method with ones of the same size; the rest are clarifications.

### Change Update

Applied in this session as one bounded correction batch on top of the reviewed baseline `7afa506fe` (preserved): Review Findings 1 to 9 as dispositioned above, in `proposal.md`, `design.md` and `tasks.md`. Task 2.8 ("refusals that name the way on") is removed and the group's commit task renumbered 2.8; Automated Evidence 9 is kept as a withdrawn number. No proof already obtained is invalidated (none exists yet). Strict validation passes.

## Round 2 (count 1): Change Update return

### Preflight

- **Entry:** automatic, the Change Update return in this session.
- **Baseline:** `59c1b7804` on `change/pass-offs-proven-live`, base `47a98d9b7`; predecessor `7afa506fe` preserved. Worktree clean.
- **Readiness:** strict validation passes; planning complete; `skip_specs` unchanged and still correct.
- **Practice archive:** `passed`; no paths, no findings; tree `b863a85a`.
- **Coverage and rigor:** `bounded` (the corrections clarify or restore confirmed meaning and replace no result or framing). Verification rigor. Stage 1 context-integrated, in this session; no helper call.

### Stage 1

Checked each correction against its finding and the passages it touches: the fixed list in the proposal, D2 and the tasks now match roadmap R2b's list; D4's per-unit rule is the same in the K bullet, the F bullet, D11 and task 3.2; D3's level-2 rule matches the template's sections and task 3.1's cases; the Documentation Plan, D5 and task 3.3 name the F passages Review Finding 4 found; D7 and task 4.3 keep d-l2's header; D9 and tasks 6.2 and 6.3 name run u's idea and take run x's states after run u ends; D11 and tasks 2.6, 2.7 and 7.3 carry Review Finding 9's points. Task numbering and Depends-on lines are consistent (2.8 is the group 2 commit; 3.1 depends on it). No new defect found.

### Stage 2

- **Result:** stable. No item needs disposition or correction.
- **Acceptance preview:** Automated Evidence 1 to 8 and 10 to 12 each map to a task's no-model cases (9 withdrawn, on the deferred list). The live proof maps to groups 5 and 6 and their rows. Human Acceptance 1 is the owner reading the summary at the head of `evidence.md`; it is not inferred.
- **Execution authority:** the owner's confirmation of the change ("Approve the balanced version and the roadmap edit first; Please proceed; Roadmap is updated"), which under Change Initiate's confirmation grant approves the effect envelope and Change Execute of the stable reviewed plan. No owner question is pending.
- **Next:** start Change Execute in a fresh session (executor `claude-bridge/claude-opus-5-5` low, from `model-roles.yaml`).

## Round 3 (new count 1): Change Review round 1 finding and owner decision

### Entry

A finding passed from Change Review round 1 (`findings.md`, Review Finding 2) and the owner's decision on the round 1 packet ("I choose A"), in the change's planner session. The owner direction starts a new count.

### Stage 2

- **Review Finding 2 (run u cannot produce pass-offs):** accepted as a plan defect. D9 assumed a default pattern with separate sessions, but F lets a simple change run in one session, and the idea was simple. Correction inside protected meaning: the proof's obligation stays; run u's brief adds the owner's request for an independent plan review, which makes the change not simple under `review.isolation`.
- **The budget:** a change to protected meaning (the owner's "about 25", hard stop 30). The owner approved it: hard stop 36 for the repeats of runs u, c and q.
- **Minimum sufficiency:** the obligations are unchanged and the approach is the same. Group 8 adds only the corrections Change Review found and one repeat of each failed proof. Run x is not repeated: its rows passed, and the record states which K it ran on (Review Finding 9).
- **Change Update:** applied in this session. Changes: proposal (budget), design D9 (run u, "Not a simple change") and D10 (budget), tasks (budget rule and group 8). Expected coverage of the return: `bounded`.
