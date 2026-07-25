# Codex Bootstrap Runbook — OpenSpec Governance Kit

This standalone runbook is extracted from the v4 rebuild brief. The v4 brief remains the controlling product specification.

## 28. Step-by-step Codex bootstrap runbook

This runbook creates the new source repository and reaches the first self-hosted `roadmap-develop` action. It deliberately uses upstream OpenSpec only until the governance core exists.

### Stage A — prerequisites

Confirm:

```bash
git --version
node --version
npm --version
codex --version
```

Requirements:

- Git is available;
- Node satisfies the current OpenSpec minimum;
- Codex can open and edit a local Git repository;
- the two old repositories are accessible for read-only reference;
- the v4 brief is available locally.

From the repository, start Codex and inspect:

```text
/status
/permissions
```

Use permissions that allow file edits, local Git commands, package installation, and cloning the named reference repositories, while keeping push, publication, deployment, destructive Git, and external side effects approval-gated.

### Stage B — create the empty source repository

Create a new empty GitHub repository, recommended name:

```text
openspec-governance-kit
```

Clone it and create the first local structure:

```bash
git clone <NEW_REPOSITORY_URL>
cd openspec-governance-kit
mkdir -p docs
```

Copy this v4 brief to:

```text
docs/openspec-governance-kit-rebuild-brief-v4.md
```

Create `.gitignore` with at least:

```gitignore
.bootstrap/
.openspec-kit/runtime/node_modules/
.openspec-kit/.phase-session.json
.codex-log/
```

Do not copy either old repository into the new repository.

### Stage C — create a minimal bootstrap instruction file

Create a minimal root `README.md`:

```markdown
# OpenSpec Governance Kit

This repository is the source and maintenance project for a self-hosting
governance toolkit.

During bootstrap, read:
- `docs/openspec-governance-kit-rebuild-brief-v4.md`
- `BOOTSTRAP.md`
- `AGENTS.md`

The permanent distributable/maintenance boundary will be created by the first
OpenSpec change.
```

Create root `AGENTS.md`:

```markdown
# Bootstrap instructions

The controlling product specification is:
`docs/openspec-governance-kit-rebuild-brief-v4.md`.

Until `establish-governance-core` is completed and archived:

- use upstream OpenSpec for planning, implementation, verification, and archive;
- build only one bounded bootstrap change;
- treat the two old repositories as read-only evidence, not source templates;
- do not copy their controller, manifest, inventory, lock, compatibility,
  migration, fixture, or prose-validation systems;
- continue through the current approved action until complete or a legitimate
  blocker;
- do not push, publish, deploy, reset, clean, checkout, stash, or rewrite
  history without explicit approval;
- persist all decision-relevant context in repository artifacts before ending a
  session;
- make local scoped commits only when explicitly requested during bootstrap.
```

Create `BOOTSTRAP.md`:

```markdown
# Bootstrap state

## Objective

Build the smallest self-hosting governance core defined by the v4 brief.

## Hard non-goals

- No second vanilla repository.
- No ownership-class system.
- No package-manager controller.
- No compatibility matrix.
- No generic migration system.
- No policy prose tests.
- No fixture ecosystem.
- No lifecycle database.
- No change wrappers beyond roadmap-develop in the first change.

## Reference repositories

- `Domestic0641/openspec-roadmap-kit-maintenance`
- `Domestic0641/openspec-roadmap-kit`

## Current bootstrap phase

Initial repository setup.
```

Commit this checkpoint:

```bash
git add README.md AGENTS.md BOOTSTRAP.md .gitignore docs/
git commit -m "chore: initialize governance kit bootstrap"
```

### Stage D — install and initialize upstream OpenSpec

Resolve the current OpenSpec version before installing it:

```bash
npm view @fission-ai/openspec version
```

Record the returned version in `BOOTSTRAP.md`, then install that exact version:

```bash
npm install -g @fission-ai/openspec@<RESOLVED_VERSION>
```

Initialize for Codex:

```bash
openspec init --tools codex
```

Enable the workflow set required for bootstrap—at minimum Explore, Propose, Apply, Update, Verify, Sync, and Archive. Use the current OpenSpec profile/config command and then:

```bash
openspec update
```

Commit the generated upstream bootstrap state separately:

```bash
git add openspec/ .codex/ .agents/ BOOTSTRAP.md
git commit -m "chore: initialize upstream openspec bootstrap"
```

Stage only paths that actually exist.

### Stage E — verify OpenSpec skill discovery

Restart Codex in the repository so it reloads `AGENTS.md` and skills.

In Codex:

```text
/skills
```

Confirm that the required OpenSpec skills are available.

Current Codex repository skills use `.agents/skills`; current OpenSpec may generate Codex-specific skills under `.codex/skills`. Do not guess that discovery works. Verify it.

If the generated OpenSpec skills are not visible:

1. stop before planning;
2. record the mismatch in `BOOTSTRAP.md`;
3. create the smallest temporary, ignored compatibility bridge needed for Codex to discover the upstream skills;
4. verify `/skills` again;
5. do not turn this bridge into the permanent toolkit architecture.

### Stage F — clone old repositories as ignored read-only references

Open a fresh Codex session and give this prompt:

```text
Read AGENTS.md, BOOTSTRAP.md, and the v4 rebuild brief first.

Create `.bootstrap/reference/`, ensure it remains ignored, and clone these two
repositories there for read-only analysis:

- https://github.com/Domestic0641/openspec-roadmap-kit-maintenance
- https://github.com/Domestic0641/openspec-roadmap-kit

Do not copy files from them into this repository. Report the resolved commit of
each reference checkout. Then inspect their architecture, skills, standards,
roadmap model, controller/sync machinery, tests, fixtures, and archived changes.

Do not propose or implement anything yet. Summarize:
1. concepts worth preserving;
2. machinery that caused runaway complexity;
3. testing patterns that produced false confidence;
4. the smallest plausible self-hosting core;
5. unresolved decisions that materially affect the first change.
```

Review the findings. Give feedback until the product boundary and first-change scope are clear.

Then tell Codex:

```text
Persist only the approved decision-relevant findings in BOOTSTRAP.md. Keep them
concise. Do not copy implementation details or create a general research archive.
Commit the approved bootstrap findings locally and stop.
```

### Stage G — run upstream Explore

Start a fresh Codex session.

Invoke the upstream OpenSpec Explore skill explicitly through `/skills` or `$` selection and provide:

```text
Explore how to deliver only the `establish-governance-core` bootstrap change
defined in the v4 brief.

Read the approved BOOTSTRAP.md findings and inspect the reference repos only as
needed. Determine:
- the exact distributable/maintenance boundary;
- the minimum standards files;
- the minimum roadmap model;
- the smallest useful roadmap-develop skill;
- the narrow responsibilities of phase-control.mjs;
- one real acceptance journey;
- what must be excluded;
- whether the proposed change can remain within ten substantive tasks.

Do not create a change or edit implementation. Surface material decisions for
my review.
```

Discuss the options. When decisions are settled:

```text
Update BOOTSTRAP.md with the approved architecture and scope decisions needed
to propose the first change. Do not include transcript-style notes.
```

### Stage H — propose the first change

Start a fresh Codex session.

Invoke upstream OpenSpec Propose for:

```text
establish-governance-core
```

Then provide this controlling instruction:

```text
Use the v4 brief and approved BOOTSTRAP.md as authoritative.

Generate all apply-ready planning artifacts for
`establish-governance-core`. This change may deliver only:

- the include-only maintenance/distribution boundary;
- repo-scoped custom skills under `.agents/skills`;
- `.openspec-kit/distribution.txt`;
- concise governance, engineering, change-sizing, coding,
  testing/evidence, documentation, and research/decision standards;
- roadmap templates;
- the `roadmap-develop` skill;
- `phase-control.mjs`;
- one real roadmap bootstrap acceptance journey;
- an initial project-owned roadmap for remaining toolkit work.

The plan must:
- contain one coherent outcome;
- define explicit non-goals;
- use ten or fewer substantive tasks;
- define real and human acceptance;
- reject the old package-manager/controller architecture;
- avoid change-initiate, change-update, execute, review, complete,
  project-docs, toolkit-sync, runtime isolation, legacy migration,
  feedback automation, release automation, custom schemas, and a
  second repository.

After generation, review proposal, specs, design, and tasks against the v4
brief. Reconcile inconsistencies. Do not implement.
```

### Stage I — review the generated plan

Review in this order:

1. `proposal.md` — right objective and no hidden expansion;
2. delta specs — concrete behavior and scenarios;
3. `design.md` — smallest credible architecture;
4. `tasks.md` — traceable, bounded, real evidence, and no fixture theatre.

Give feedback in the same initiation session. The agent should update all affected planning artifacts coherently.

Before approval, verify:

- the custom skill path is `.agents/skills`;
- the change contains no toolkit-sync implementation;
- the first acceptance journey actually invokes `roadmap-develop`;
- the test plan uses a real source repository journey rather than a synthetic ecosystem;
- the plan can execute in one governed action;
- `tasks.md` includes Execution Evidence, Review Findings, Approved Plan Updates, and Next Governed Action sections.

When satisfied:

```text
Stage only the first change's planning artifacts and any approved bootstrap
planning updates. Commit locally with:
`plan: establish governance core`
Then stop. Do not implement.
```

### Stage J — execute in a fresh Codex session

Start a new Codex session.

Prompt:

```text
Read AGENTS.md, the v4 brief, BOOTSTRAP.md, and every artifact in the active
`establish-governance-core` change.

Execute only that change using upstream OpenSpec Apply.

Continue through every approved task, documentation update, focused automated
check, and the planned real acceptance preparation. Do not stop after a subset
of tasks. Do not add abstractions, fixtures, validators, configuration, or
compatibility machinery beyond the approved plan.

When implementation learning makes a planning artifact materially inaccurate:
- persist the finding and exact proposed artifact revisions in tasks.md;
- ask me to approve those revisions;
- after approval, update the planning artifacts and continue only if the same
  intent and scope remain intact.

Do not review, archive, push, or begin another change.
```

At the end, inspect the diff and evidence. Commit the execution checkpoint locally.

### Stage K — review in a fresh Codex session

Start another Codex session.

Prompt:

```text
Review only `establish-governance-core`.

Read the roadmap trace, proposal, specs, design, tasks, implementation diff,
standards, execution evidence, and acceptance journey.

Use upstream Verify, then independently assess:
- correctness;
- coherence with the plan;
- simplicity and removable complexity;
- real evidence versus fixture confidence;
- human acceptance;
- documentation accuracy;
- whether the distributable boundary is obvious;
- whether roadmap-develop can be discovered and invoked by Codex.

Record every actionable finding durably in tasks.md. Add or revise remediation
tasks when needed.

If the plan is wrong, present one consolidated exact set of proposed revisions
to proposal/spec/design/tasks/evidence and wait for my approval. After approval,
you may update planning artifacts in this review session, but do not edit
implementation.

End with exactly one outcome:
PASS
IMPLEMENTATION FIXES
PLAN UPDATE REQUIRED
PLAN UPDATED — IMPLEMENTATION REQUIRED
ROADMAP MISMATCH
ACCEPTANCE PENDING
```

If fixes are required, use a new execution session. Re-run review after fixes.

### Stage L — perform the real human acceptance journey

The owner should personally observe:

1. Codex discovers `$roadmap-develop`;
2. the skill reads the brief/bootstrap context;
3. it proposes the minimum viable remaining sequence;
4. it creates or updates the project-owned roadmap only;
5. it does not initiate the next OpenSpec change;
6. it commits and stops at the approval gate;
7. the output is understandable without studying helper code.

Record acceptance facts in `tasks.md`. Do not record only “tests passed.”

### Stage M — complete and archive the bootstrap change

Once review is `PASS` and human acceptance is recorded:

1. run upstream sync/archive as required;
2. ensure the accepted specs are honest;
3. commit the archive/completion state;
4. update `BOOTSTRAP.md` to state that self-hosting is active;
5. do not begin the next roadmap item automatically.

### Stage N — switch to self-hosting

Restart Codex so it loads the new repo skill.

Invoke explicitly:

```text
$roadmap-develop
```

Prompt:

```text
Use the active objective and the v4 brief to reconsider the remaining build
sequence after the real bootstrap evidence.

Read the completed change, review findings, acceptance evidence, and approved
lessons. Produce the minimum viable sequence of bounded changes. Do not assume
the preliminary build order is still correct. Each item must have one coherent
outcome, one primary acceptance journey, and a clear reason for its sequence.

Update and commit the project-owned roadmap. Stop before change initiation.
```

The project is now bootstrapped.

---

## 29. Single-prompt consumer install trigger

Once `toolkit-sync` exists, the recommended user prompt from any target repository is:

```text
Install the latest approved OpenSpec Governance Kit into this repository.

Clone the source toolkit into a temporary clean location. Resolve and report
the exact stable release or source commit you will use. Run that incoming
commit's installer against this target; do not rely on any toolkit, installer,
or governance files already present here.

First perform a read-only assessment of:
- existing agent instructions and skills;
- OpenSpec state;
- roadmap/planning files;
- coding, testing, documentation, Git, and CI rules;
- legacy toolkit files;
- path and ownership conflicts.

Then show me one complete plan describing:
- files to add;
- managed files or blocks to update;
- conflicts and decisions required;
- project-owned files that will remain untouched;
- runtime and OpenSpec setup;
- validation and real acceptance journey;
- exact source provenance.

Do not apply the plan until I approve it.

After approval, apply only the approved plan, validate the installed skills and
runtime in this real repository, record the exact source commit, create one
local scoped commit, and stop. Do not push, deploy, publish, delete ambiguous
project files, or start a roadmap/change phase.
```

