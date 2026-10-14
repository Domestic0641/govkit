# Tasks

## 1. Planning starts from the first useful outcome

- [x] 1.1 Replace Change Boundaries step 1 with [design R1](design.md#r1-openspec-kitstandardschange-boundariesmd-replace-step-1), leaving BASELINE, CHALLENGE and RECONCILE unchanged. Check: the diff of `.openspec-kit/standards/change-boundaries.md`. Pass: only step 1 changed, and the old step-1 text is gone.

## 2. Task-ledger and loop rules are rewritten in place

- [x] 2.1 Replace the task-ledger paragraph in Planning's "Complete a governed plan" with the `### Structure delivery tasks` subsection and the one-sentence pointer from [design R2](design.md#r2-openspec-kitstandardsplanning-and-explorationmd-replace-the-paragraph-beginning-reconcile-every-cli-reported-tracked-checkbox). Remove "Split materially independent work." from "Preserve settled realization in delivery tasks". Check: the diff, then read the section start to finish. Pass: the old paragraph is replaced, the new section appears once, the identified duplicate sentence is removed, and the preserved task and lifecycle meanings match design R2.
- [x] 2.2 Replace the "Run the narrowest useful check first" bullet with [design R3](design.md#r3-openspec-kitstandardstesting-and-evidencemd-replace-the-run-the-narrowest-useful-check-first-bullet-in-automated-checks). Check: the diff of `.openspec-kit/standards/testing-and-evidence.md`. Pass: one bullet replaced, nothing else changed.
- [x] 2.3 Verify the rewritten standards against Automated Evidence 1. Check: inspect the affected passages and consumers, resolve changed links and directly affected inbound anchors, and run `git diff --check`. Pass: required meaning remains covered, identified overlap is removed, affected links resolve and the diff check is clean. Record results and any unrelated pre-existing defect (such as Planning's existing link to `external-advisory.md#adopt-validated-advisory-substance`) in `evidence.md` without repairing it.

## 3. Agents are pointed at the new section

- [x] 3.1 Extend the Change Initiate task-authoring line as in [design R4](design.md#r4-agentsskillsosgk-change-initiateskillmd-extend-the-existing-task-authoring-line). Check: the diff and the link resolving. Pass: one line changed, and the link reaches `#structure-delivery-tasks`.
- [x] 3.2 Add the `rules.tasks` entry from [design R5](design.md#r5-openspecconfigyaml-add) and the one-sentence note from the Documentation Plan to `.openspec-kit/docs/openspec-integration.md`. Check: `./osgk runtime exec -- instructions tasks --change plan-small-verifiable-changes --json`, and read the integration-guide sentence. Pass: the output's rules include the new entry, and the sentence says the entry is project-owned and not distributed.
- [x] 3.3 Run strict validation and the existing focused tests. Check: `./osgk runtime exec -- validate plan-small-verifiable-changes --strict`, `./osgk runtime exec -- validate --specs --strict`, and `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs`. Pass: all pass. Record the output in `evidence.md`.

## 4. Representative plans show the guidance is followed

These tasks use bounded authorization [A1](design.md#bounded-execution-authorization-a1-proposed-for-approval-at-execute-entry) and Automated Evidence 4. Do not start them until the owner approves A1. Each session task is complete only when its prompt and generated proposal and `tasks.md` are retained in `evidence.md`.

- [x] 4.1 In a scratch copy of the delivered source, a fresh Pi session plans a telemetry-like ambition: "record agent session observations and later correlate them with governed changes, commits and outcomes". Check: read its proposal and `tasks.md`. Pass: result-named groups, small checkable tasks, cheap loops before expensive checks, and listed effects. A supplied first outcome is recorded and not counted as independent discovery.
- [x] 4.2 In a separate scratch copy, a fresh Pi session plans a Dagster-like launcher fix whose regression test must also run on a Windows host. The Windows step is a planned step only; no Windows action is taken. Check: read its proposal and `tasks.md`. Pass: the same points as 4.1, plus the Windows step is named with its purpose, limits, safeguards and stop conditions, and the plan says to ask before using remote access.
- [x] 4.3 In a separate scratch copy, a fresh Pi session plans a routine small change: a one-paragraph documentation correction. Check: read its `tasks.md`. Pass: one small group or task, with no unnecessary hierarchy, gates or disproportionate checks.
- [x] 4.4 Reconcile the three retained results, any retries and their reasons, gaps and limitations against Automated Evidence 4, then remove only the scratch copies created for them. Check: reread `evidence.md`. Pass: complete and truthful accounting; not every observation needs to have passed.
