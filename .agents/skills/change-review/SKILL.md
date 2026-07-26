---
name: change-review
description: Independently verify one completed OpenSpec change against its plan, applicable standards, evidence, and acceptance needs without editing planning or implementation.
---

# Review a change

Use this skill only after `change-execute` has completed and checkpointed one
change. Review is a fresh independent action. It may write only review-owned
findings, review evidence, review status, task notes that record those results,
and its exact checkpoint. It never edits approved planning or implementation.

The installed `openspec-verify-change` skill owns completeness, correctness,
and coherence assessment. This skill adds independent qualification,
applicable standards, durable finding classification, correction routing,
human-acceptance readiness, checkpoint, and handoff.

## Check the target

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, and the
   [architecture](../../../.openspec-kit/standards/architecture-and-design.md),
   [coding](../../../.openspec-kit/standards/coding.md),
   [testing/evidence](../../../.openspec-kit/standards/testing-and-evidence.md),
   [documentation](../../../.openspec-kit/standards/documentation.md),
   [documentation map](../../../.openspec-kit/standards/documentation-map.md),
   [change-boundary](../../../.openspec-kit/standards/change-boundaries.md),
   and [operations](../../../.openspec-kit/standards/operations-and-handoffs.md)
   standards plus applicable project-owned rules.
2. Name exactly one change. Run `openspec status --change <name> --json` and
   `openspec instructions apply --change <name> --json`; read every reported
   context file.
3. Reconstruct the approved plan and roadmap trace, completed tasks and
   implementation, execution evidence and limitations, existing findings,
   execution checkpoint, current Git scope, planned acceptance tasks, and
   exact review-owned paths.
4. If required execution work is incomplete or the execution checkpoint is unsafe,
   redirect to `change-execute` without pretending to review a complete result.
   Repository status alone never activates review.
5. When eligible, emit the governance state block with `Phase: review`,
   the exact owner invocation, mode, selected change and roadmap item,
   review-only paths, and starting checkpoint.

Review inherits no implementation or planning mutation authority.

## Compose upstream Verify

Invoke or follow the installed `openspec-verify-change` skill for the selected
change. Use its completeness, correctness, and coherence assessment rather
than recreating the task, requirement, scenario, or design heuristics.

Then assess the broader governed delivery contract:

- roadmap and proposal outcome fidelity;
- every requirement and scenario;
- architecture, upstream composition, and removable complexity;
- coding and project conventions;
- failure, safety, permission, and operational behavior;
- documentation accuracy, ownership, links, and communication quality;
- validation strength, real-use evidence, and limitations;
- findings, acceptance readiness, and Git scope; and
- every other applicable mandatory standard.

Distinguish a material violation or proof gap from optional preference.
Preference alone is not blocking.

## Record and route findings

Record each actionable finding with severity, affected requirement, standard,
or path, evidence, consequence, classification, and exact disposition.
Blocking findings prevent a pass. Review itself does not fix them.

Consolidate related findings into the smallest route:

- implementation-only remediation against an adequate plan;
- a read-only `change-update` proposal for material planning defects;
- one plan-and-remediate proposal when both are required;
- `roadmap-develop` for strategy; or
- a separate change for an independent outcome.

Present one exact approval request. Approved Update and/or execution
remediation returns for a new independent review; the remediating context and
its validation do not certify their own result.

## Assess acceptance and return

After review passes, assess whether the planned real-world acceptance tasks are
the minimum sufficient set for distinct user-visible claims and material
risks. Preserve earlier observations only when later changes leave the claim,
behavior, evidence, risk, and owner-visible consequence unchanged.

Guide the owner through only the remaining observations, one at a time. For
each observation:

1. state the user-visible claim or material risk being tested;
2. give the exact real-world actions the owner should take;
3. state the expected result;
4. ask for the precise evidence, observation, or answer to return;
5. explain what the agent can verify from that response or repository state;
   and
6. offer a safe alternative when the preferred action or environment is
   unavailable.

Help interpret the returned result before advancing to the next observation.
After all remaining observations are understood, ask directly whether the
owner wants to record acceptance when satisfied and run
`change-complete <change>`. Do not infer acceptance from guidance, observations
collected before review, or a request to complete.

Review every review-owned diff, run applicable focused checks and
`git diff --check`, and use the operations standard for its exact-path local
checkpoint and handoff. Report the Verify result, standards assessment,
findings and dispositions, limitations, acceptance readiness, commit SHA, and
remaining unrelated dirt.

Use the canonical governance footer. End without editing planning or
implementation, recording acceptance on the owner's behalf, invoking
completion, archiving, changing a roadmap, pushing, or publishing.
