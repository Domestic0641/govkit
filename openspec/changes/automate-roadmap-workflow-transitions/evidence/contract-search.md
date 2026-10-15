# Contract consistency search

Final execution scan across `.openspec-kit/`, `.agents/skills/osgk-*`,
`openspec/specs/` and this change’s deltas: 58 individually dispositioned hits.
Accepted-spec leftovers are assessed against the reviewed post-archive deltas.
This is source consistency inspection, not live-agent compliance or acceptance.
B1 now has separate mechanical evidence in `evidence.md`.

- `openspec/changes/automate-roadmap-workflow-transitions/specs/roadmap-development/spec.md:16` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `- **THEN** the roadmap records their satisfied or absent dependencies so either may be initiated, without a Ready or Active label`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/roadmap-development/spec.md:34` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `- **WHEN** an existing roadmap still shows a `Ready` or `Active` label`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/roadmap-development/spec.md:63` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `- **THEN** the roadmap records their satisfied or absent dependencies so either may be initiated, without a Ready or Active label`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/change-completion/spec.md:13` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `- **THEN** completion records no strategic follow-up and makes no roadmap write other than the origin item's Done status line`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/change-completion/spec.md:21` — Replaced by the two completion reconciliation MODIFIED blocks; standalone no-op remains valid.
  - Match: `- **THEN** completion records no-op and makes no roadmap write`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/change-completion/spec.md:53` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `without a manual owner start. Roadmap Develop keeps its own approvals.`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/change-completion/spec.md:57` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `- **THEN** completion records no strategic follow-up and makes no roadmap write other than that status line`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/governed-work/spec.md:5` — Replaced by governed-work MODIFIED destination-session requirement; change-only checks retained.
  - Match: `checkpoint and lifecycle cleanliness checks plus actual session/startup cwd`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/governed-work/spec.md:6` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `and canonical `PASEO_AGENT_CWD` equality before change lifecycle mutation;`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/governed-work/spec.md:13` — Replaced by governed-work MODIFIED destination-session requirement; change-only checks retained.
  - Match: `- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/governed-work/spec.md:21` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `- **THEN** the session authors in that worktree by command working directory without a startup-cwd or PASEO_AGENT_CWD handoff and without restarting on the default branch`

- `openspec/changes/automate-roadmap-workflow-transitions/specs/governed-work/spec.md:95` — Compatible delta: current exception, legacy compatibility, standalone no-op or change-only placement.
  - Match: `- **THEN** creating that qualified worktree is the roadmap lane, not a change placement substitute, and the session authors there by command working directory without a startup-cwd or PASEO_AGENT_CWD handoff and without restarting on the default branch`

- `openspec/specs/change-initiation/spec.md:21` — Compatible legacy informational snapshot, as recorded in design; does not offer admission or require new statuses.
  - Match: `- **WHEN** the owner authorizes one identifiable roadmap-origin outcome, regardless of its informational Proposed/Ready/Active snapshot, and actual planning prerequisites and authority qualify`

- `openspec/specs/change-initiation/spec.md:589` — Replaced by change-initiation MODIFIED status-presentation and documentation-responsibility scenarios.
  - Match: `- **WHEN** initiation explains whether a `Proposed`, `Ready`, or `Active` roadmap item may enter planning`

- `openspec/specs/change-initiation/spec.md:752` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree`

- `openspec/specs/change-initiation/spec.md:760` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree`

- `openspec/specs/change-initiation/spec.md:1679` — Replaced by change-initiation MODIFIED status-presentation and documentation-responsibility scenarios.
  - Match: `- **WHEN** initiation explains whether a `Proposed`, `Ready`, or `Active` roadmap item may enter planning`

- `openspec/specs/change-initiation/spec.md:1993` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `generic Git placement and require canonical `PASEO_AGENT_CWD` to equal the`

- `openspec/specs/change-initiation/spec.md:1998` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree`

- `openspec/specs/change-initiation/spec.md:2002` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree`

- `openspec/specs/change-initiation/spec.md:2009` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: ``PASEO_AGENT_CWD`.`

- `openspec/specs/change-initiation/spec.md:2012` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree`

- `openspec/specs/change-initiation/spec.md:2016` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `When generic Git placement and canonical `PASEO_AGENT_CWD` checks pass, the destination Change Initiate continuation MAY invoke the supported OpenSpec scaffold exactly once and SHALL immediately run ordinary existing-change preflight before any proposal, specification, design, task, or other protected planning write.`

- `openspec/specs/change-initiation/spec.md:2019` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree`

- `openspec/specs/change-execution/spec.md:493` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **THEN** Execute stops the affected effect regardless of any Ready or Active roadmap label`

- `openspec/specs/change-execution/spec.md:1076` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `verifies actual startup cwd plus canonical `PASEO_AGENT_CWD` before mutation.`

- `openspec/specs/change-execution/spec.md:1107` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `- **THEN** Execute stops the affected effect regardless of any Ready or Active roadmap label`

- `openspec/specs/change-review/spec.md:1490` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `actual startup cwd and canonical `PASEO_AGENT_CWD` before review-record`

- `openspec/specs/change-review/spec.md:1493` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `version, inventory, workspace, agent identifier, or startup-cwd evidence.`

- `openspec/specs/roadmap-development/spec.md:63` — Replaced by this change’s roadmap-development MODIFIED blocks; assess post-archive result, not current accepted text.
  - Match: `- **THEN** every item can record the `Proposed`, `Ready`, `Active`, or `Done` informational planning status without gating later governed actions`

- `openspec/specs/roadmap-development/spec.md:710` — Replaced by this change’s roadmap-development MODIFIED blocks; assess post-archive result, not current accepted text.
  - Match: `recording `Proposed`, `Ready`, `Active`, or `Done` as informational strategic`

- `openspec/specs/roadmap-development/spec.md:715` — Replaced by this change’s roadmap-development MODIFIED blocks; assess post-archive result, not current accepted text.
  - Match: `- **THEN** every item can record the `Proposed`, `Ready`, `Active`, or `Done` informational planning status without gating later governed actions`

- `openspec/specs/roadmap-development/spec.md:1273` — Replaced by this change’s roadmap-development MODIFIED blocks; assess post-archive result, not current accepted text.
  - Match: `Proposed, Ready, Active and Done MAY remain informational planning snapshots,`

- `openspec/specs/plan-review/spec.md:1561` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `cwd, same-branch ambiguity, active operations, actual startup cwd and`

- `openspec/specs/plan-review/spec.md:1562` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `canonical `PASEO_AGENT_CWD` before review-record mutation. For native`

- `openspec/specs/plan-review/spec.md:1565` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `workspace, agent identifier, or startup-cwd evidence.`

- `openspec/specs/change-completion/spec.md:340` — Replaced by the two completion reconciliation MODIFIED blocks; standalone no-op remains valid.
  - Match: `- **THEN** completion records no-op and makes no roadmap write`

- `openspec/specs/change-completion/spec.md:919` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `startup cwd and canonical `PASEO_AGENT_CWD` before completion mutation. An`

- `openspec/specs/change-completion/spec.md:956` — Replaced by the two completion reconciliation MODIFIED blocks; standalone no-op remains valid.
  - Match: `- **THEN** completion records no-op and makes no roadmap write`

- `openspec/specs/governed-work/spec.md:1654` — Unchanged-compatible: change lifecycle placement or non-gating legacy labels; no roadmap command-cwd restriction.
  - Match: `identifier, or startup-cwd environment variables.`

- `openspec/specs/governed-work/spec.md:1674` — Replaced by governed-work MODIFIED destination-session requirement; change-only checks retained.
  - Match: `- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks`

- `openspec/specs/governed-work/spec.md:5495` — Replaced by governed-work MODIFIED destination-session requirement; change-only checks retained.
  - Match: `checkpoint and lifecycle cleanliness checks plus actual session/startup cwd`

- `openspec/specs/governed-work/spec.md:5496` — Replaced by governed-work MODIFIED destination-session requirement; change-only checks retained.
  - Match: `and canonical `PASEO_AGENT_CWD` equality before mutation; changing a command`

- `openspec/specs/governed-work/spec.md:5501` — Replaced by governed-work MODIFIED destination-session requirement; change-only checks retained.
  - Match: `- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks`

- `.openspec-kit/standards/operations-and-handoffs.md:887` — New-session launches remain manual; same-session completion continuation expressly excepted.
  - Match: `handoff. New-session roadmap and improvement handoffs stay manual; Change`

- `.agents/skills/osgk-roadmap-develop/SKILL.md:170` — Explicit new command-cwd/automatic-continuation rule; no contradictory restriction.
  - Match: `startup-cwd and `PASEO_AGENT_CWD` equality do not apply.`

- `.openspec-kit/standards/harness-workspaces.md:61` — Intentional step-5 fresh-session fallback only; current roadmap session otherwise uses command cwd.
  - Match: `cwd and `PASEO_AGENT_CWD` identify the separately qualified roadmap workspace.`

- `.openspec-kit/standards/harness-workspaces.md:154` — Revised change-only placement or informational legacy compatibility; not a roadmap restriction.
  - Match: `actual startup cwd and canonical `PASEO_AGENT_CWD` must equal the exact governed`

- `.agents/skills/osgk-change-update/SKILL.md:117` — Change-only placement/no-write rule or compatibility summary; unchanged scope is correct.
  - Match: `cwd and `PASEO_AGENT_CWD` in the canonical workspace. Native operation uses`

- `.agents/skills/osgk-change-initiate/SKILL.md:246` — Change-only placement/no-write rule or compatibility summary; unchanged scope is correct.
  - Match: `implementation authority. Informational Proposed/Done snapshots and legacy Ready/Active labels do not`

- `.agents/skills/osgk-change-initiate/SKILL.md:296` — Change-only placement/no-write rule or compatibility summary; unchanged scope is correct.
  - Match: `- **Approved scope:** `<exact first-plan and support-record paths; no roadmap writes>``

- `.agents/skills/osgk-change-initiate/SKILL.md:339` — Change-only placement/no-write rule or compatibility summary; unchanged scope is correct.
  - Match: ``PASEO_AGENT_CWD` equality with the current governed worktree. It makes no`

- `.agents/skills/osgk-change-complete/SKILL.md:260` — Explicit new command-cwd/automatic-continuation rule; no contradictory restriction.
  - Match: `do not ask the owner to start it manually. Before any Roadmap Develop work,`

- `.openspec-kit/standards/workflow-rules.md:15` — Revised change-only placement or informational legacy compatibility; not a roadmap restriction.
  - Match: `current agent is Paseo-bound, its actual startup cwd and `PASEO_AGENT_CWD` must`

- `.openspec-kit/standards/roadmaps.md:181` — Revised change-only placement or informational legacy compatibility; not a roadmap restriction.
  - Match: `Proposed and Done are informational snapshots. Legacy Ready/Active labels and`

- `.openspec-kit/bin/paseo-workspace.mjs:39` — Change-only placement/no-write rule or compatibility summary; unchanged scope is correct.
  - Match: `const hostedCwd = process.env.PASEO_AGENT_CWD;`

- `.openspec-kit/docs/governed-git-lineage.md:180` — Revised change-only placement or informational legacy compatibility; not a roadmap restriction.
  - Match: `startup cwd and `PASEO_AGENT_CWD` must identify the exact workspace. Changing`

- `.openspec-kit/docs/openspec-integration.md:79` — Revised change-only placement or informational legacy compatibility; not a roadmap restriction.
  - Match: `must separately pass Harness Workspaces' startup-cwd and `PASEO_AGENT_CWD``
