# Map of today's kit

A guide for anyone converting the kit into action cards. It says where the
kit's reasoning lives, how its pieces relate, and how the action runtime turns
definitions into what an agent reads. It is a map, not a source: convert from
the files it points to.

Kit: `<kit>`, `main@fdc4dc43` (moved from
`791b4317` on 2026-10-25; the differences are listed in `STATUS.md`,
"Checkpoint move"). Line counts below are from `791b4317` and are indicative.

## How the kit's text fits together

| Kind | Where | What it holds | Size |
|---|---|---|---|
| Skills | `.agents/skills/osgk-*/SKILL.md` | One per lifecycle workflow: the procedure an agent follows once the workflow is entered. Shared duties are mostly linked to standard sections, not restated. | 10 skills, about 3,500 lines |
| Standards | `.openspec-kit/standards/*.md` | Shared rules and shared procedures, grouped by theme. Each opens with "Use this standard when…". A skill's link to a heading is what brings that section into the work. | 18 files, about 5,600 lines |
| Specs | `openspec/specs/<capability>/spec.md` | Normative requirements with scenarios. Skills and standards implement them. | 24 capabilities, about 29,000 lines |
| Frame rules | `.openspec-kit/templates/agents-block.md` (generated into `AGENTS.md`) | Working modes, the governed frame (target, authorized entry, provenance), entry routes, submission. | |
| Upstream OpenSpec skills | `.agents/skills/openspec-*` | `openspec-explore` (the conversational stance), `openspec-propose`, and others. Owned upstream; kit skills compose them. Not converted. | |
| Model roles | `.openspec-kit/config/model-roles.yaml` | Which model and reasoning level each role uses: `planner`, `plan-reviewer`, `worker`. | |

**Old names and new names.** Skills, standards and specs are the kit's file
types, so they are the *sources*. Procedures, shared rules and specs are the new
design's *destinations*. The mapping is not one-to-one: a skill holds procedure,
rule, fact and mechanical material; a standard holds shared rules and also
shared procedures; a spec's requirements may belong to a card or to a rule.

## Workflows

| Skill | Lines | Spec (requirements) | Standards it cites most | In the new design |
|---|---|---|---|---|
| `osgk-change-initiate` | 480 | `change-initiation` (131) | planning-and-exploration, improvement-proposals, operations-and-handoffs | Change Initiate: intake, frame objective, research plan and run, propose meaning, author |
| `osgk-plan-review` | 418 | `plan-review` (101) | planning-and-exploration, operations-and-handoffs, review-and-response | Plan Review: preflight, review |
| `osgk-change-update` | 246 | `change-update` (48) | operations-and-handoffs, planning-and-exploration | Change Update |
| `osgk-change-execute` | 393 | `change-execution` (72) | operations-and-handoffs, testing-and-evidence | Execute loop and worker |
| `osgk-change-review` | 405 | `change-review` (95) | operations-and-handoffs, review-and-response | Change Review: preflight, review (acceptance folded in) |
| `osgk-change-complete` | 593 | `change-completion` (61) | operations-and-handoffs | Complete |
| `osgk-roadmap-develop` | 351 | `roadmap-development` (86) | planning-and-exploration, operations-and-handoffs, improvement-proposals | Roadmap Develop |
| `osgk-improvement-capture` | 294 | `improvement-reporting` (62) | improvement-proposals | Improvement Capture |
| `osgk-manage-documentation` | 201 | `documentation-management` (54) | documentation | Out of scope (documentation-family improvement) |
| `osgk-same-context-rewrite` | 91 | `same-context-rewrite` (8) | documentation | Out of scope (documentation-family improvement) |

**Cross-cutting specs** that every workflow relies on: `governed-work` (430
requirements: modes, frame, routing, shared workflow behaviour),
`governed-review` (144: review stages, preflight, rigor),
`evidence-driven-exploration` (25) and `experiment-readiness` (22).

**Mechanics specs**, describing the runtime and release machinery rather than
agent behaviour: `agent-action-runtime`, `governance-action-qualification`,
`openspec-runtime-integration`, `toolkit-installation`, `toolkit-upgrade`,
`release-readiness`, `private-release-acquisition`, `distribution-boundary`,
`project-runtime-selection`, `default-branch-integration`.

## Standards

| Standard | Lines | Use it when (its own words, shortened) |
|---|---|---|
| `architecture-and-design` | 46 | work can change system structure, ownership, interfaces, dependencies or data flow |
| `change-boundaries` | 235 | shaping, updating or reviewing a change (minimum sufficiency, split, combine, change versus roadmap) |
| `coding` | 29 | implementing or reviewing code |
| `documentation` | 301 | writing durable documentation, agent instructions and lifecycle records |
| `documentation-map` | 103 | deciding where documentation belongs |
| `external-advisory` | 137 | an external agent advises (dropped by owner decision) |
| `governed-routing` | 23 | pointers to the frame rules and duplication check |
| `harness-workspaces` | 472 | placing work in workspaces, model roles, launching sessions |
| `improvement-proposals` | 315 | rules shared by Improvement Capture, Roadmap Develop and Change Initiate |
| `isolated-agent-profiles` | 168 | a fresh-context, read-only reviewer is needed |
| `operations-and-handoffs` | 1,169 | support records, Git checkpoints, handoffs, publication |
| `planning-and-exploration` | 482 | using Explore, confirming meaning before a write, completing a plan |
| `recovery` | 111 | an attempt fails during authorized work |
| `research-and-decisions` | 268 | facts, ambiguity, risks or competing approaches can change a decision |
| `review-and-response` | 766 | any lifecycle review: entry, preflight, stages, dispositions, convergence |
| `roadmaps` | 276 | deciding whether work needs a roadmap, or creating and revising one |
| `testing-and-evidence` | 442 | planning validation, tests, evidence, completion |
| `workflow-rules` | 258 | throughout governed work: state declaration, continue or stop, footer, communication |

## Where proportionality, roles and context live today

- **Review depth:** `review-and-response.md`, "Classify the review scope and
  choose Stage 1" (coverage: new, bounded, effectively new, unbounded) and
  "Calibrate Roadmap and Plan Review rigor" (verification, focused, deep,
  adversarial).
- **Research depth:** `research-and-decisions.md`, "Research proportionally"
  and "Stop evidence when the decision is resolved"; spec
  `evidence-driven-exploration`.
- **Minimum sufficiency:** `change-boundaries.md`.
- **Session moves:** `harness-workspaces.md`, "Owner-approved session launch":
  which transitions offer a fresh session and which stay.
- **Intelligence per role:** `harness-workspaces.md`, "Model roles", and
  `config/model-roles.yaml`.
- **Reviewer role:** `isolated-agent-profiles.md` (fresh context, read-only).
- **Role separation:** no single statement. Pieces: planning confirmation grants
  no implementation authority (`osgk-change-initiate`); the Stage 1 reviewer may
  not change anything (`isolated-agent-profiles.md`); Execute routes
  plan-changing problems to Change Update through Plan Review
  (`osgk-change-execute`).

## The action framework and how it renders

The kit already has the runtime the new design targets. Today it serves only
the Governance actions; the lifecycle workflows are still skills invoked by
name.

1. **Command.** `./osgk <action>` runs `.openspec-kit/bin/osgk.mjs`.
2. **Action definition.** A YAML file under
   `.openspec-kit/config/agent-actions/<family>/`, for example
   `governance/establish-frame.yaml`. It names the action's procedure (a
   Markdown file), the facts it needs (ids from the fact catalog) and the rules
   it uses (file and heading, delivered in full or by reference).
3. **Fact catalog** (`facts.yaml`). Each fact says how it is observed, how fresh
   it must be and what happens when it can't be observed.
4. **Effects catalog** (`effects.yaml`). Every mechanical effect, with its owner
   and the evidence it leaves.
5. **Invocation.** The runtime (`.openspec-kit/lib/agent-action-runtime/`)
   validates the definition, observes the declared facts, selects the route
   and renders one **materialization**: the complete procedure, only the
   selected facts, each referenced rule once, and safe links (spec
   `agent-action-runtime`, "Instructions contain only referenced facts and
   rules"). Previewing a definition has no effects; an invocation records
   itself in the Pi session.
6. **Delivery.** The Pi extension (`.openspec-kit/pi/`) puts the
   materialization into the model's context once per owner message.

**How a card becomes an action:** the card's Procedure becomes the procedure
file, its Facts become fact-catalog entries, its Rules become rule files
rendered in full, its On invocation becomes declared effects, and its Spec
becomes OpenSpec requirements that the procedure and rules are tested against.

**Session launch** is a separate helper,
`.openspec-kit/bin/session-handoff.mjs` (lifecycle and work launches through
Paseo; the packet only routes the session). Pi itself can fork or clone a
session (`pi --fork <session>`); the kit doesn't use that today.

## Not accepted: prior art only

These are useful reasoning, but they are not kit behaviour. Do not convert them
as if accepted.

- **Change `proportional-fresh-context-review-routing` (roadmap item 3b).**
  Paused at Plan Review round 3, in
  `~/.paseo/worktrees/2zzjpg1o/proportional-fresh-context-review-routing`. Its
  seven rules and placement chart are proposals. Two of them conflict with
  owner direction of 2026-10-19 (see `docs/context-transitions.md`): it has the
  fresh review session run Stage 2, and it forbids returning to earlier
  sessions.
- **Roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`**, in
  `~/Dev/osgk-roadmap-automated-handoffs`: item 3 (agent profiles, review
  independence, escalation).
- **`paseo-remote-exec` change `reliable-long-runs`.** Not a kit change. A
  worked example of a current governed change: its proposal records origin
  session, confirmation and sequence; its evidence plan ties outcomes to named
  checks.
