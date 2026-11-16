# Mentions of Paseo and of today's launch helper

Collected by `openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs` at `1aaac999cc125f8c5cededf395aa47a45c7b2e97` (base `137ebaa3`). One row for each line that names Paseo, `session-launch` or `session-handoff`. Line numbers are those at the base; the files are not edited. Fill **Disposition** and **Locator or reason** (design D5).

## Adopted and drafted text

| File | Line | Item | Names | Excerpt | Disposition | Locator or reason |
|---|---|---|---|---|---|---|
| `openspec-kit2/framework.md` | 2411 | branch-cleanup · Branch cleanup | paseo | …ifacts, no other workspace needing the branch, no unresolved Git operation. Human-managed Paseo workspaces, their worktrees and held branches are reported and preserved, never archived to satisfy cleanup. Historical cleanup of other branche… | | |
| `openspec-kit2/framework.md` | 2514 | model-roles · Model roles | session-launch | Run read-only by `session-launch` and `reviewer-dispatch`, and by the presiding agent to compose a launch statement. Resolves the model and reasoning pair for a profile… | | |
| `openspec-kit2/framework.md` | 2675 | session-launch · Session launch | session-launch | ## session-launch · Session launch | | |
| `openspec-kit2/framework.md` | 2684 | session-launch · Session launch | paseo | …ans the approval does not apply. Never a direct send to an existing session; never direct Paseo commands around the helper. | | |
| `openspec-kit2/framework.md` | 2690 | session-launch · Session launch | session-launch | …1, R2243, R2256, R2265, R2266, R2282); `conversion/frame/catalogue-additions.md` `command:session-launch`; the launch confirmation setting is assumption A1. | | |
| `openspec-kit2/framework.md` | 2718 | worktree · Worktree | paseo, session-launch | …ns and corrections; no second branch or nested worktree. Transfer precedes mutation for a Paseo-bound session outside the canonical workspace: the helper provisions or reuses, verifies id, title, path, branch and checkpoint, returns one com… | | |
| `openspec-kit2/framework.md` | 2721 | worktree · Worktree | paseo | At execution entry, creates or reuses the change's one branch and worktree (for a Paseo-bound session, provisions or reuses its workspace). Otherwise refuses a wrong placement before any change-relative mutation. | | |
| `roadmaps/action-framework-conversion/workspace/drafts/review.mapping.md` | 24 | review.planning | session-launch | …view.worker, the item 29 decision (owner 2026-11-09, question 1) and its held items, the `session-launch` route command \| | | |
| `roadmaps/action-framework-conversion/workspace/drafts/review.md` | 102 | review.planning · Review the planning | session-launch | …t pass here is a bounded correction review, in context. The plan passed route's command (`session-launch`) starts execution; the branch and worktree are execution's. Hold is the kit's plan-only choice, an unmet recorded dependency or a decl… | | |

## Background documents

Listed and given a disposition; not redrafted in this change.

| File | Line | Item | Names | Excerpt | Disposition | Locator or reason |
|---|---|---|---|---|---|---|
| `openspec-kit2/docs/infrastructure-requirements.md` | 53 | 2. Project control panel | paseo | panel shows it. (decided, roadmap item 2: "Paseo is only a display") | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 544 | How they could be built (assessed 2026-10-20) | paseo | of three things that already exist on this host: Pi extensions, Paseo | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 545 | How they could be built (assessed 2026-10-20) | paseo | plugins and git. The risk is in effort and in how young the Paseo plugin API | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 550 | How they could be built (assessed 2026-10-20) | paseo, session-handoff | …custom entries, and the kit's extension already records `osgk.action` entries this way. `paseo run` takes `--label key=value`, and `paseo ls` filters by label. Paseo agents have a `parentAgentId`. The kit has `model-roles.yaml` and `sessio… | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 552 | How they could be built (assessed 2026-10-20) | paseo | \| 2 + 4. Control panel with interaction \| Paseo plugins can add their own screens and sidebar items, and run server code. That code receives lifecycle events (agent created, turn ended, permis… | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 560 | How they could be built (assessed 2026-10-20) | paseo | - **A Paseo plugin** builds the control panel. It indexes sessions by target | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 576 | Feasibility spike before investing further (proposed) | paseo | 2. **Paseo:** a plugin screen lists sessions grouped by a `target` label | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 582 | Feasibility spike before investing further (proposed) | paseo | is a standalone control panel on this host that links into Paseo. That is | | |
| `openspec-kit2/docs/infrastructure-requirements.md` | 585 | Feasibility spike before investing further (proposed) | paseo | Installing a Paseo plugin runs trusted, unsandboxed code in the Paseo | | |
| `openspec-kit2/docs/kit-map.md` | 131 | The action framework and how it renders | session-handoff | `.openspec-kit/bin/session-handoff.mjs` (lifecycle and work launches through | | |
| `openspec-kit2/docs/kit-map.md` | 132 | The action framework and how it renders | paseo | Paseo; the packet only routes the session). Pi itself can fork or clone a | | |
| `openspec-kit2/docs/kit-map.md` | 142 | Not accepted: prior art only | paseo | `~/.paseo/worktrees/2zzjpg1o/proportional-fresh-context-review-routing`. Its | | |
| `openspec-kit2/docs/kit-map.md` | 150 | Not accepted: prior art only | paseo | - **`paseo-remote-exec` change `reliable-long-runs`.** Not a kit change. A | | |
| `openspec-kit2/docs/rule-mechanics.md` | 36 | By rule | paseo | …er \| Framework (planned): transition command, calling the kit's `openspec-preflight` and `paseo-workspace --verify-session` \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 60 | By rule | paseo | …roadmap.develop-separately \| Roadmap-only workspace; roadmap publication \| Kit helpers: `paseo-workspace`, `./osgk integrate` \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 73 | By rule | session-handoff | …eze the three-part packet, write the diff file, dispatch, refuse round > 3 \| Kit helper: `session-handoff.mjs start --kind plan\|change` \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 79 | By rule | session-handoff | …n one cumulative time and spend limit \| Mostly judgment; launch retries are in the kit's `session-handoff`. A counter (H13) only if paid runs become common \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 82 | By rule | session-handoff | …ion \| Launch a work session with owner-approved task text and a model pair \| Kit helper: `session-handoff.mjs start --work`; Framework (built): route to the worker action and its Profile \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 83 | By rule | session-handoff | …l-profiles \| Merge and validate `model-roles.yaml`, inspect live model ids \| Kit helper (`session-handoff profile`), which would read Profiles instead \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 84 | By rule | paseo | \| work.declare-state \| Verify branch, worktree and `PASEO_AGENT_CWD` before mutation \| Kit helpers: `paseo-workspace --verify-session`, `openspec-preflight` \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 86 | By rule | paseo, session-handoff | …ecipient's access: registered worktree, branch, checkpoint present \| Kit helper in part (`session-handoff`, `paseo-workspace`) \| | | |
| `openspec-kit2/docs/rule-mechanics.md` | 90 | By rule | paseo | \| \| One branch `change/<name>`; worktree inspection and reuse rules \| Kit helper: `paseo-workspace` \| | | |
