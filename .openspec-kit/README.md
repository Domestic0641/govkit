# OpenSpec Governance Kit

The kit helps an owner and agent keep one visible governance context while they
plan, deliver, review, and complete bounded project work. The owner sees the
current gate and supplies only decisions or authority that require human
judgment.

Installing or upgrading? Start with [the single-command three-path
quickstart](docs/getting-started.md). It uses a verified local package tarball;
this release is not published to an npm registry.

The first usable product state is V0.1; the package identity is
`@domestic0641/osgk@0.3.0`. Candidate preparation never implies a `0.1.0` tag,
push, publication, or deployment.

The distributable payload has two roots:

- `.openspec-kit/` contains Governance, standards, owner guidance,
  configuration, and blank templates.
- `.agents/skills/osgk-*/` contains the ten kit-delivered workflows. Generated
  `openspec-*` and other project-owned skills are outside the kit payload.

Everything else belongs to the project. The kit does not own project source,
documentation, roadmaps, OpenSpec records, or root instructions outside the
managed `AGENTS.md` block.

OpenSpec is a global prerequisite rather than bundled payload. The current
contract requires the bare `openspec` command to resolve exact
`@fission-ai/openspec@1.8.0`. Read [Use OpenSpec with the Governance
Kit](docs/openspec-integration.md) for preflight, generated-workflow ownership,
project configuration, diagnostics, feature policy, archive, troubleshooting,
and rollback.

## Keep one governed frame visible

The managed kernel carries a reliable frame across related Questions,
Feedback, authorized active-phase work, exact owner decisions, and the recorded
next lifecycle action. It loads full [Governance](GOVERNANCE.md) when target,
protected meaning, authority, scope, risk, evidence, checkpoint, or route needs
requalification. Repository state is evidence; it never activates a phase.

## Use the primary actions

1. [Roadmap Develop](../.agents/skills/osgk-roadmap-develop/SKILL.md) develops and
   internally reviews strategy for an objective needing several changes.
2. [Change Initiate](../.agents/skills/osgk-change-initiate/SKILL.md) creates the
   first complete plan and hands it to Plan Review Preflight.
3. [Change Execute](../.agents/skills/osgk-change-execute/SKILL.md) implements one
   stable approved plan and hands delivery to Change Review Preflight.
4. [Change Review](../.agents/skills/osgk-change-review/SKILL.md) verifies delivery,
   dispositions findings, and guides remaining Human Acceptance.
5. [Change Complete](../.agents/skills/osgk-change-complete/SKILL.md) synchronizes
   accepted specs, archives, and applies authorized roadmap effects only after
   stable review and explicit acceptance.

For a new change, Change Initiate runs bootstrap admission, creates only the
upstream scaffold, runs ordinary admission, and then follows Propose's
complete-plan artifact cadence by default. It uses Continue for an existing
incomplete artifact set. Item-by-item continuation after the admitted scaffold
is exceptional: use it only when the owner requests it or confirms it after
the agent explains why material uncertainty makes intermediate review useful.

Supporting actions:

- [Plan Review](../.agents/skills/osgk-plan-review/SKILL.md) owns every complete-plan
  review gate and never edits the plan or authorizes execution.
- [Change Update](../.agents/skills/osgk-change-update/SKILL.md) applies one
  qualified complete-plan correction and returns it to Plan Review; it does not
  duplicate Stage 2 assessment or decide that its own correction is stable.
- [Manage Documentation](../.agents/skills/osgk-manage-documentation/SKILL.md)
  assesses documentation and applies only exact approved documentation-only
  updates that preserve behavior and governed decisions.
- [Toolkit Sync](../.agents/skills/osgk-toolkit-sync/SKILL.md) assesses one
  named target read-only, obtains exact effect-specific approvals, and installs
  or upgrades the trusted payload without granting product or global-package
  authority.
- [Improvement Capture](../.agents/skills/osgk-improvement-capture/SKILL.md)
  prepares a sanitized, issue-ready product-learning packet and stops before
  any file or GitHub write. See the
  [reporting guide](docs/improvement-reporting.md) and
  [template](docs/templates/improvement-report.md).

## Distinguish BUILD/CHANGE from OPERATE

Use governance for BUILD/CHANGE work that alters source, architecture,
governed behavior, defining configuration, specifications, workflows,
governing policy, or deployment contract. Ordinary use of an accepted project
capability is OPERATE even when it changes data, calls an API, sends an
intended notification, or produces output. This classification grants no
authority and never weakens project-owned permission or safety rules.

Start with [exact commands for the three supported pathways](docs/getting-started.md):
create a local Git project and install, install into an existing clean project,
or upgrade a recognized current installation. Read [Install the Governance
Kit](docs/toolkit-installation.md) for the shared source, classifier, plans,
runtime, canary, approval, generated integration, checkpoint, and recovery
contracts. Read [Upgrade a recognized current
installation](docs/toolkit-upgrade.md) for predecessor recognition and upgrade
replay.

## Understand the review procedure

Every roadmap, complete-plan, and completed-delivery mutation enters its owning
review before stability. Human Feedback, Direction, comments, or a review
request about an eligible roadmap, complete plan, or completed delivery enters
the owning review's Stage 2 directly without granting mutation authority.
Human input remains human input; it is not converted into a Stage 1 finding.

Automatic entry is continuous: the mutation workflow checkpoints and freezes
its scope packet, ends only its mutation phase, and the presiding agent enters
the owning review's Preflight before responding. No second owner prompt is
required. Preflight—not the mutation workflow—chooses isolated or context-integrated
Stage 1 and dispatches an isolated reviewer only when that selection requires
one.

The presiding review owner uses one common procedure:

1. **Preflight — scope the review** verifies the target-specific review
   baseline, changed and preserved coverage, rigor, packet, and limitations,
   then chooses isolated or context-integrated Stage 1.
2. **Stage 1 — inspect and challenge** inspects the scoped target and primary
   evidence. Human entry always stays in the presiding context; a user seeking
   fresh context opens a fresh session and invokes review there without
   redispatch. Automatic Roadmap and
   Plan Verification also stays context-integrated; higher-rigor automatic
   `new`/`effectively new` planning and automatic `new`/`effectively new`
   delivery may use isolated read-only Stage 1. Supplied human input goes
   directly to Stage 2 rather than being turned into a reviewer finding.
3. **Stage 2 — assess, decide, and route** verifies every item, states what a
   response would change, assigns `no change`, `local correction`, `plan
   correction`, `strategic correction`, or `separate outcome`, owns review
   records and checkpoints, and routes corrections.

A review baseline names the exact earlier roadmap, plan, or delivery checkpoint
and consequential claims covered by independent judgment. Later review becomes
isolated again only for replacement-level reframing, extensive interacting
modifications, or cumulative effects that cannot be bounded reliably.

The scope packet names immutable base/current working commit, prior/current
checkpoints, implemented findings or completed tasks, exact changed paths,
direct effects, invalidated/preserved claims, limits, and uncertainty. Bounded
review checks every changed surface and repeats earlier proof only when its
evidence or assumptions changed.

The mutation workflow supplies those facts but does not label its own review
mode. Preflight records `automatic` or `human` provenance, factor evidence,
`new`, `bounded`, `effectively new`, or `unbounded` coverage, and applicable
rigor. Those results control context-integrated Stage 1, isolated Stage 1, or
Governance requalification.

If Stage 1 returns no item requiring disposition or correction, Stage 2 records
supplied nonblocking items, performs scoped validation and the applicable
evidence or acceptance step, and returns stable.

The documentation fresh-reader check is separate editorial evidence. It keeps
its own rubric, restricted packet, timing, and comment handling and is never
Roadmap, Plan, or Change Review Stage 1.

## Distinguish isolation from rigor

Roadmap and Plan Review select Verification, Focused, Deep, or Adversarial
rigor from consequence, uncertainty, reversibility, invalidated claims, and
credible alternatives. Deep and Adversarial Stage 1 require read-only OpenSpec
Explore. Isolation answers whose context Stage 1 uses; rigor answers how deeply
it challenges.

The neutral [isolated-agent profile standard](standards/isolated-agent-profiles.md)
defines the read-only `stage-1-reviewer` and `fresh-reader` profiles and owns
harness discovery, exact model mapping, validation, and fallback. The
[review standard](standards/review-and-response.md#freeze-a-contained-packet)
owns conditional lookup and dispatch: only automatic Preflight that selects
isolated Stage 1 resolves the presiding configuration and freezes a reviewer
packet. Human and context-integrated review perform no Producer lookup.

## Group one authorized workflow as one commit

Each lifecycle workflow and the review or same-workflow corrections it owns
produce one durable commit. While that commit is unpublished and safe to
amend, its review records and authorized same-workflow corrections can be
added to it.

The [operations checkpoint](standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run)
owns exact staging and amend-safety mechanics. When correction moves to another
lifecycle workflow—such as Execute handing a plan correction to Update—finish
the current checkpoint first. The next workflow starts from it and does not
rewrite it.

## Keep authority and acceptance explicit

Findings and recommendations are advice. Stage 2 routes a bounded correction
automatically only when exact already-qualified authority covers it and no
consequential choice remains. Otherwise it returns the exact decision or
authority required.

A stable Plan Review result does not start execution. Change Execute begins
only in a separately qualified owner session when the plan or retained gate
requires that fresh-session boundary.

Plan Review previews planned Automated Evidence and Human Acceptance without
accepting. Change Review verifies delivered Automated Evidence, dispositions
proof gaps, and presents remaining Human Acceptance only when stable. It never
infers acceptance.

For roadmap-driven work, the roadmap is the sole canonical roadmap-layer
state. Briefs and manually maintained flowcharts are noncanonical snapshots.
After initiation, detailed change-layer meaning stays canonical in OpenSpec;
the roadmap retains objective, item identity/link, sequence, dependencies,
status, inter-item boundaries, and later-item relationships. Plan Review Stage
1 identifies current alignment issues from the complete plan. For each issue,
Stage 2 assesses the proposed response's roadmap impact as `no roadmap change`
or a `roadmap-layer effect`. Initiate supplies the first
plan and trace; Update applies an already-dispositioned correction and returns
the complete plan. Neither mutation workflow independently assesses roadmap
consequences. When a response has roadmap impact, Stage 2
offers `update now` through Roadmap Develop or `defer/skip` with recorded
standalone divergence and no roadmap lifecycle effect. An update-now
roadmap-and-plan correction routes Roadmap Develop -> Change Update -> Plan
Review -> Change Execute -> Change Review; missing execution authority stops
the route before Change Execute. Change Update never mirrors plan detail into
the roadmap.

## Follow the canonical contracts

- [Governance](GOVERNANCE.md): frame, input meaning, authority, scope,
  lifecycle routing, declarations, transitions, stops, footer.
- [Review and response](standards/review-and-response.md): Preflight, stages,
  rigor, protected meaning, dispositions, corrections, acceptance, convergence.
- [Change boundaries](standards/change-boundaries.md): coherent change scope
  and whether a proposed correction remains in the current change.
- [Roadmaps](standards/roadmaps.md): functional items, canonical roadmap state,
  support snapshots, and the roadmap-impact taxonomy.
- [Isolated-agent profiles](standards/isolated-agent-profiles.md): semantic
  profiles, mappings, validation, fallback.
- [Operations and handoffs](standards/operations-and-handoffs.md): records,
  overlap, working commits, handoffs.
- [OpenSpec integration](docs/openspec-integration.md): exact runtime and tool
  contract, generated workflows, guidance evaluation, diagnostics, feature
  policy, and transactional archive.
- [Planning and exploration](standards/planning-and-exploration.md): ordinary
  and review-specific Explore composition.
- [Documentation](standards/documentation.md) and
  [documentation map](standards/documentation-map.md): quality, placement,
  relationships, fresh-reader checks.

Delivery tasks contain implementation, documentation, cleanup, validation, and
evidence preparation. Review, Human Acceptance, completion, archive, and
roadmap transition belong to lifecycle records, not unfinished tasks.
