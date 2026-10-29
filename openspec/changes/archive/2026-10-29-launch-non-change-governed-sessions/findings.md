# Findings

## Change Review Round 1

- **Provenance:** automatic, Change Execute delivery returned to the planner.
- **Baseline / delivered tip:** `d6420b4a` / `a1ced373`; clean worktree.
- **Coverage / Stage 1:** new; isolated reviewer session `54e0a033-6ee3-4d04-85e4-4e604786409f` (contained post-check `completed`).

### Review Finding 1 — documented approval tokens fail under `always-ask`

- **Source:** Stage 1.
- **Stage 2 check:** confirmed. `.openspec-kit/lib/session-handoff/profiles.mjs:80-82` refuses a default-tier launch under `always-ask` unless `approval.source === 'launch-statement-yes'`; `.openspec-kit/standards/harness-workspaces.md` step 4 tells agents to pass `--approval-source <owner-request|offer-yes>`. The new test proves only the refusal.
- **Disposition:** accepted. Implementation and documentation defect against design D6 ("`always-ask` applies unchanged through `selectPair`"); no plan change.
- **Correction class:** implementation correction → new Change Execute session.
- **Required correction:**
  1. In `harness-workspaces.md` (non-change step 4 command and the side-launch/D6 text), state that `owner-request` or `offer-yes` is recorded under `ask-on-escalation`, and that under `always-ask` the agent states the launch first and records the owner's yes as `--approval-source launch-statement-yes`, as for lifecycle launches. Do not change `profiles.mjs`.
  2. Add a test in `tests/session-handoff.test.mjs` showing a non-change launch under `always-ask` with `launch-statement-yes` and owner words is selected and launches (fake `run`).
  3. Optional, editorial: in the step 4 packet example, note the non-change form (`for <improvement|roadmap> <name>`).
  4. Rerun `node --test tests/session-handoff.test.mjs` and the fast tier; record in `evidence.md`. No new live run is needed: the placement evidence (4.1) is unaffected.
- **Other Stage 1 results:** D1–D4, live 4.1, the bounded 4.2 sentence and the fixture swap were found sound; no further findings.

## Change Review Round 2

- **Provenance:** automatic, correction delivery `645d6597` returned to the planner.
- **Coverage / Stage 1:** bounded; context-integrated in this session.
- **Review Finding 1:** resolved. `harness-workspaces.md` now records `launch-statement-yes` under `always-ask` (and `owner-request`/`offer-yes` under `ask-on-escalation`); the new test proves an approved non-change launch under `always-ask` launches. `profiles.mjs` unchanged.
- **Checks (this session):** `node --test tests/session-handoff.test.mjs` 74 pass, 0 fail; `openspec validate --strict` valid; practice archive `passed`.
- **Nonblocking note:** the step 4 packet sentence now states the `for <improvement|roadmap> <name>` substitution twice; editorial only.
- **Known limitation (carried):** `tests/agent-action-runtime.test.mjs` in the integration tier is unverified because the `@earendil-works/pi-coding-agent` devDependency is not installed in this worktree; it is unrelated to the changed files.
- **Result:** no open findings; ready for Human Acceptance.

## Change Review Round 3

- **Provenance:** automatic, Execute delivery `34593dc0` (tasks 5.1–5.3) returned to the planner; base `bebebea8`.
- **Coverage / Stage 1:** bounded (documentation and evidence only, no code); context-integrated.
- **D7 paragraph:** present in `harness-workspaces.md` after the non-change step 4 command; matches design D7.
- **Live test 5.2 (independently checked):** the dagster-etl session ran the helper with `cd /home/ubuntu/Dev/openspec-governance-kit && node <this branch's helper> start --entry osgk-improvement-capture …` (log line 134), with no direct `paseo run`. The launched session `1d7e6a68` has cwd `/home/ubuntu/Dev/openspec-governance-kit` and is archived. Its packet names dagster-etl agent `e8b905aa…` as source. The dagster-etl working tree is clean.
- **Run 1:** a setup slip (OSGK main lacks the planner mapping, so `model-choice-required` and nothing launched); the one allowed rerun named the pair. Inside the approved retry budget.
- **Observation:** the test agent recorded a Governance frame in its own dagster-etl Pi session history (`governance.confirm-frame establish`); no repository files changed. Not a finding.
- **Evidence logs:** checked for credentials; none present.
- **Result:** no findings; ready for Human Acceptance.

## Human Acceptance

- **Owner decision:** accepted at `38125d20`: "approve and complete."
- **Known limitations accepted with it:** one cheap-model live prompt per behaviour check; `tests/agent-action-runtime.test.mjs` unverified (missing devDependency in the worktree); hosted projects get the guidance only after their next kit upgrade.
- **Next:** Change Complete, approved by the same words.
