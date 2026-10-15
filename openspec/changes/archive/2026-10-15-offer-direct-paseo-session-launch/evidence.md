# Evidence

## Task 1.1: Plan base current

`origin/main` = `8cff3d59`, the plan base. `git log 8cff3d59..origin/main` shows no commits touching the four target files. OpenSpec preflight: `ok: true`.

## Tasks 1.2 and 1.3: Edits

- **`.openspec-kit/standards/harness-workspaces.md`:** the "Never start…" paragraph and the "Owner-requested exception" were replaced with the helper-first and **Offered direct launch** wording from `design.md` › *Standard wording*. The text is unchanged apart from wrapping.
- **`.openspec-kit/templates/agents-block.md`:** the third shared-workflow bullet was replaced verbatim from `design.md` › *Managed-block wording*.
- **`node .openspec-kit/bin/generate-agent-action-catalog.mjs`:** regenerated the `AGENTS.md` block (one line) and `.openspec-kit/docs/generated/governance-actions.html`. In the HTML, only the four `sourceIdentity` hashes changed. `AGENTS.md` was not edited by hand.
- **Side effect observed:** after the `AGENTS.md` change, automatic Governance context reported `osgk-context-projection-unavailable`. The frame was re-established with the same owner authority. This is the known kit-source reset behavior, not a defect in this change.

## Automated Evidence 1: Text and generated-copy consistency

| Check | Result |
| --- | --- |
| `openspec validate offer-direct-paseo-session-launch --strict` | valid |
| `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` | exit 0 |
| `node --test tests/agent-action-runtime.test.mjs` | 103 pass, 0 fail, including the test that the `AGENTS.md` block equals the template |
| `git diff --check` | clean |

The worktree has no `node_modules`. For the test run only, a temporary symlink pointed at the main checkout's `node_modules`, and it was removed afterwards. The first run without it failed with `ERR_MODULE_NOT_FOUND`, which is an environment issue.

**Consistency read.** The spec delta, standard and managed bullet were compared, and all three state the same rule:

- the helper is used first and never bypassed;
- an offer is made in both cases (the owner asks for a session the helper can't start, or a session would help the owner's request) without waiting to be asked;
- the offer states what the session will do, its full prompt, and the provider, model and thinking level, then asks for approval;
- only approved launches run;
- if the owner declines or doesn't answer, the agent returns the prompt instead;
- `paseo send` stays prohibited.

The standard adds the procedural details: the raw command is optional, one offer may list several sessions, a recommendation is included, and the launched session gets no inherited authority. The spec scenarios carry the same details. No text that requires the owner to ask first or to approve an exact command remains in any of the three.

## Human Acceptance 1: Unprompted offer in a real session (pending)

After delivery, the owner should use a fresh session on the updated kit where a new session would help and no helper launch fits. Look for these:

1. The agent offers the session without being asked.
2. The offer states the session's purpose and location, the full prompt, and the provider, model and thinking level.
3. Nothing runs before approval.
4. A declined offer produces the prompt instead.

Record the session locator and a short excerpt here. Status: **pending**, not passed.

## Change Review — Round 1

Reviewer session `2bc0cde9-ce73-4206-ad7b-2318b76ccc50` returned no material findings. Selected/requested/observed model: `openai-codex/gpt-6.1-sol`, medium. Cleanup and repository post-check completed. See `findings.md` for provenance, limitations and Stage 2 disposition.

Presiding rechecks at `7f8e4118`: strict validation valid; generator `--check` exit 0; archive rehearsal against `origin/main` passed with no paths; `git diff --check` clean. The 103-test Execute result remains supported within its recorded conditions, not independently rerun here. Human Acceptance 1 remains pending.

## Human Acceptance 1 — owner accepted

Owner supplied Pi session `01a141a5-813f-751e-a22d-48b7c67c7d2e`, inspected from its local session transcript. The agent proactively offered three direct sessions after identifying that the helper did not fit standalone improvement assessments. It supplied the purposes/location, all three full prompts and provider/model/thinking, asked for approval and did not launch.

Limitation: the offer named `openai/gpt-5.4` without first validating availability; it explicitly conditioned launch on availability and refused silent substitution. The presiding assessment disclosed this to the owner. Decline and approved-launch paths were not observed. This observation supports the proactive-offer and approval-wait behavior only, not universal compliance.

After that assessment, the owner explicitly confirmed **“Ha passes”**. Human Acceptance 1: **passed by owner**, within these stated observation limits. No checks were waived and no further session launch or integration was authorized. This result supersedes earlier pending status for Human Acceptance 1.

## Completion preparation

Owner directed “Complete”. Accepted checkpoint A: `00b509fe`; target T: `af1f49c2f947c05d7b0ee2a3dba1d4828ea92e4e` (`origin/main`). Balanced publication policy applies. Main protection reports unprotected and branch rules are empty; direct no-fast-forward integration is eligible. Main checkout is clean.

Preflight ready; strict validation valid; all five Apply tasks complete; independent review and owner Human Acceptance are terminal. Archive rehearsal against T passed with no paths. No incoming repository links or executable dependencies name the active change path. Internal document links are sibling/fragment links and remain valid after archive. No external link rewrite is required.

Standalone origin: roadmap Status edit is not applicable. Published strategy adds only the unrelated direct-integration-and-clean-branches roadmap since the plan base. No roadmap or improvement-packet bytes are contributed by this change; preserve T strategy unchanged. No material strategy consequence from this delivery was identified. Paseo workspace `wks_5dbd83eaa114cdb4` and its branch/worktree are retained by default.

## Completion transaction

`openspec archive offer-direct-paseo-session-launch --json --yes` succeeded once: archived as `2026-10-15-offer-direct-paseo-session-launch`, specsUpdated true, one requirement added and one removed. Verified the accepted replacement and all four scenarios in `openspec/specs/governed-work/spec.md`; the active directory is absent. Sibling/fragment links remain valid; no rewrites required. Strict specs validation: 23 passed, 0 failed; whitespace check clean.

Fresh GitHub policy inspection reports direct-eligible, merge commits compatible, no rules or protection. T remains `af1f49c2`. Completion C is this record's enclosing commit; intended M has T first and C second. Final integration identities and publication are reported by verified Git refs and the owner-facing completion report, with no post-merge evidence successor. Remote topic ref was absent before integration. Retain the Paseo workspace, local topic branch and worktree; no workspace teardown or branch deletion is authorized while it remains active.
