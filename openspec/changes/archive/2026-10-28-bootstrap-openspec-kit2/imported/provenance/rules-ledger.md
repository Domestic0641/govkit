# Rules ledger: kit sections → framework

Kit `openspec-governance-kit`, read at commit `25154c6b`: every section of `.openspec-kit/standards/` (18 files) and of `.openspec-kit/templates/agents-block.md`, in file order. See `README.md` for the columns and the disposition values. Generated from one mapping with the revised rule catalogue (`docs/rule-catalogue-draft.md`), so the two cannot disagree.

## Counts

| Disposition | Rows |
|---|---|
| kept as rule | 32 |
| merged into rule | 68 |
| moved to action | 22 |
| moved to template or record | 11 |
| mechanized | 55 |
| superseded | 39 |
| dropped | 20 |
| left to project | 6 |
| **total** | **253** |

| Decided | Rows |
|---|---|
| owner 2026-10-21 | 157 |
| owner 2026-10-22 | 38 |
| proposed | 34 |
| conversion-brief D7 | 19 |
| — | 4 |
| owner 2026-10-20 | 1 |


## `standards/architecture-and-design.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L1 | `architecture-and-design.md` | merged into rule | `planning.minimum-sufficiency` | Minimum sufficiency applied to design | owner 2026-10-22 |
| L2 | `architecture-and-design.md#Compose upstream behavior` | kept as rule | `planning.compose-existing` | Generalized from upstream workflows to any existing tool, library or module | owner 2026-10-22 |

## `standards/change-boundaries.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L3 | `change-boundaries.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L4 | `change-boundaries.md#Choose the minimum sufficient result` | kept as rule | `planning.minimum-sufficiency` | Core planning judgment | owner 2026-10-21 |
| L5 | ↳ `change-boundaries.md#Apply the rule where each decision is made` | merged into rule | `planning.minimum-sufficiency` | Where the procedure applies; the decisions that cite the rule now say this | owner 2026-10-21 |
| L6 | ↳ `change-boundaries.md#Keep supporting work tied to the objective that needs it` | merged into rule | `planning.outcome-fidelity` | Merged with alignment and preserve-outcome | owner 2026-10-21 |
| L7 | ↳ `change-boundaries.md#Keep proof tied to the decision it supports` | merged into rule | `planning.outcome-fidelity` | Merged with alignment and preserve-outcome | owner 2026-10-21 |
| L8 | `change-boundaries.md#A sufficient change` | kept as rule | `planning.change-boundaries` | Core boundary judgment | owner 2026-10-21 |
| L9 | `change-boundaries.md#Combine work that is too small` | merged into rule | `planning.change-boundaries` |  | owner 2026-10-21 |
| L10 | `change-boundaries.md#Split work that is too large` | merged into rule | `planning.change-boundaries` |  | owner 2026-10-21 |
| L11 | `change-boundaries.md#Decide whether a correction stays in this change` | merged into rule | `review.correction-routing` |  | owner 2026-10-21 |
| L12 | `change-boundaries.md#Decide when a correction needs a new decision` | merged into rule | `review.correction-routing` |  | owner 2026-10-21 |
| L13 | `change-boundaries.md#Change versus roadmap` | merged into rule | `planning.change-boundaries` | change-or-roadmap merged into change-boundaries | owner 2026-10-21 |

## `standards/coding.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L14 | `coding.md` | kept as rule | `build.coding` | Shared coding judgment; missing from the first catalogue draft | owner 2026-10-22 |

## `standards/documentation-map.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L15 | `documentation-map.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L16 | `documentation-map.md#Project-owned documentation` | left to project | — | Reference table; locations are left to each project | owner 2026-10-22 |
| L17 | ↳ `` documentation-map.md#Choose a useful location under `docs/` `` | left to project | — | Reference table; locations are left to each project | owner 2026-10-22 |
| L18 | `documentation-map.md#OpenSpec and roadmap records` | superseded | Information catalogue: Location of each artifact and record | The framework names where each record lives | owner 2026-10-22 |
| L19 | `documentation-map.md#When a project needs its own map` | left to project | project documentation | Project choice | proposed |
| L20 | `documentation-map.md#Installed kit reference` | left to project | — | Reference table; locations are left to each project | owner 2026-10-22 |

## `standards/documentation.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L21 | `documentation.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L22 | `documentation.md#Decide documentation responsibility` | merged into rule | `docs.one-owner` |  | owner 2026-10-21 |
| L23 | ↳ `documentation.md#Decide what knowledge needs durable documentation` | merged into rule | `docs.one-owner` | Part of the responsibility decision | owner 2026-10-21 |
| L24 | ↳ `documentation.md#Identify the audience and purpose` | merged into rule | `docs.one-owner` | Part of the responsibility decision | owner 2026-10-21 |
| L25 | ↳ `documentation.md#Choose the documentation owner and location` | merged into rule | `docs.one-owner` | Part of the responsibility decision | owner 2026-10-21 |
| L26 | ↳ `documentation.md#Decide how affected consumers must change` | merged into rule | `docs.one-owner` | Part of the responsibility decision | owner 2026-10-21 |
| L27 | `documentation.md#Documentation requirements` | kept as rule | `docs.quality` | Writing quality, kept separate from `docs.one-owner` (organization and thin references) | owner 2026-10-22 |
| L28 | ↳ `documentation.md#Keep documentation complete, accurate, and current` | merged into rule | `docs.quality` |  | owner 2026-10-22 |
| L29 | ↳ `documentation.md#Make documentation effective for its reader` | merged into rule | `docs.quality` |  | owner 2026-10-22 |
| L30 | ↳ `documentation.md#Organize documentation and relationships` | merged into rule | `docs.quality` |  | owner 2026-10-22 |
| L31 | ↳ `documentation.md#Keep reusable knowledge with one owner` | kept as rule | `docs.one-owner` |  | owner 2026-10-21 |
| L32 | ↳ `documentation.md#Write procedures so they can be followed` | merged into rule | `docs.agent-instructions` |  | owner 2026-10-21 |
| L33 | ↳ `documentation.md#Write agent instructions around decisions` | kept as rule | `docs.agent-instructions` | Also the shape of this framework's action cards | owner 2026-10-21 |
| L34 | `documentation.md#Draft procedural and technical documents from the execution path` | moved to action | `change.write` documentation decision; execution (planned) | No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal) | owner 2026-10-22 |
| L35 | `documentation.md#Preserve substantial drafts through delivery` | moved to action | `change.write` Purpose | Documentation changes in the plan are fully drafted, so the executor does not write them | owner 2026-10-20 |
| L36 | `documentation.md#Plan, produce, and rewrite documentation` | moved to action | `change.write` documentation decision; execution (planned) | No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal) | owner 2026-10-22 |
| L37 | ↳ `documentation.md#Record the Documentation Plan` | moved to template or record | change design template (Documentation Plan); presence checked by helper H2 | Fixed section of the plan | owner 2026-10-21 |
| L38 | ↳ `documentation.md#Inspect the related-document set` | moved to action | `change.write` documentation decision; execution (planned) | No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal) | owner 2026-10-22 |
| L39 | ↳ `documentation.md#Produce and rewrite the documentation` | moved to action | `change.write` documentation decision; execution (planned) | No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal) | owner 2026-10-22 |
| L40 | ↳ `documentation.md#Verify and disposition the final result` | moved to action | `change.write` documentation decision; execution (planned) | No separate documentation action: planning decides structure and drafts settled wording, execution applies it (documentation family proposal) | owner 2026-10-22 |

## `standards/external-advisory.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L41 | `external-advisory.md` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L42 | `external-advisory.md#When to use external advisory work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L43 | `external-advisory.md#Understand the composition` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L44 | `external-advisory.md#Start external advisory work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L45 | ↳ `external-advisory.md#Governed agent starts` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L46 | ↳ `external-advisory.md#Advisor starts` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L47 | ↳ `external-advisory.md#Establish the advisory assignment` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L48 | `external-advisory.md#Perform advisory work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L49 | `external-advisory.md#Draft significant documents when useful` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L50 | `external-advisory.md#Return advisory work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L51 | `external-advisory.md#Receive returned advisory work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L52 | `external-advisory.md#Preserve advisory realization through downstream work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L53 | `external-advisory.md#Authority boundary` | dropped | — | External Advisory is dropped | conversion-brief D7 |

## `standards/governed-routing.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L54 | `governed-routing.md#Frame Decision Rules` | superseded | see `templates/agents-block.md` rows | Pointer only | — |
| L55 | `governed-routing.md#Working mode guidance` | superseded | see `templates/agents-block.md` rows | Pointer only | — |
| L56 | `governed-routing.md#Native and workflow ownership` | mechanized | `osgk targets show` (admission facts); "facts never supply authority" merged into `owner.authority` | Target existence and entry compatibility become computed admission facts | proposed |
| L57 | `governed-routing.md#Check duplication before creating a target` | merged into rule | `routing.target`; the scan itself is kit helper `target-creation-check` | Moved from planning.unique-meaning: it chooses the target | owner 2026-10-22 |

## `standards/harness-workspaces.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L58 | `harness-workspaces.md` | mechanized | kit helper `paseo-workspace` | Placement checks are mechanical | owner 2026-10-21 |
| L59 | `harness-workspaces.md#Classify target placement` | mechanized | kit helper `paseo-workspace`; transition command (planned) |  | owner 2026-10-21 |
| L60 | `harness-workspaces.md#Isolated roadmap workspace` | mechanized | kit helper `paseo-workspace`; "strategy goes to a roadmap" is in `routing.target` |  | owner 2026-10-21 |
| L61 | `harness-workspaces.md#Paseo workspace provisioning` | mechanized | kit helper `paseo-workspace` |  | owner 2026-10-21 |
| L62 | ↳ `harness-workspaces.md#One project, one change workspace` | mechanized | kit helper `paseo-workspace` |  | owner 2026-10-21 |
| L63 | ↳ ↳ `harness-workspaces.md#Resolve project membership` | mechanized | kit helper `paseo-workspace` | Part of workspace provisioning | owner 2026-10-21 |
| L64 | ↳ ↳ `harness-workspaces.md#Select the provisioning route` | mechanized | kit helper `paseo-workspace` | Part of workspace provisioning | owner 2026-10-21 |
| L65 | ↳ ↳ `harness-workspaces.md#Run and verify the transition` | mechanized | kit helper `paseo-workspace` | Part of workspace provisioning | owner 2026-10-21 |
| L66 | ↳ ↳ `harness-workspaces.md#Return a manual continuation` | mechanized | kit helper `paseo-workspace` | Part of workspace provisioning | owner 2026-10-21 |
| L67 | `harness-workspaces.md#Model roles` | superseded | Profiles catalogue (Model) | model-profiles replaced by Profiles and routes | owner 2026-10-21 |
| L68 | ↳ `harness-workspaces.md#Configure and resolve a role` | superseded | Profiles catalogue; kit helper `session-handoff profile` reads it | model-profiles replaced by Profiles and routes | owner 2026-10-21 |
| L69 | ↳ `harness-workspaces.md#Confirm the launch` | mechanized | kit helper `session-handoff` (`launch-approval` setting in config) |  | owner 2026-10-21 |
| L70 | ↳ `harness-workspaces.md#Bounded launch recovery` | mechanized | kit helper `session-handoff` |  | owner 2026-10-21 |
| L71 | `harness-workspaces.md#Owner-approved session launch` | mechanized | kit helper `session-handoff` |  | owner 2026-10-21 |
| L72 | ↳ `harness-workspaces.md#Work transitions inside a stage` | kept as rule | `work.delegation`; launch by kit helper `session-handoff start --work` | Delegation judgment; launch is mechanical | owner 2026-10-21 |
| L73 | `harness-workspaces.md#Workspace naming and duplicate primary records` | mechanized | kit helper `paseo-workspace` |  | owner 2026-10-21 |
| L74 | `harness-workspaces.md#Completion and retained workspaces` | mechanized | kit helpers `paseo-workspace`, `branch-cleanup` |  | owner 2026-10-21 |
| L75 | `harness-workspaces.md#Supported observations and limits` | mechanized | kit helper compatibility notes | Tool compatibility, not a rule | proposed |

## `standards/improvement-proposals.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L76 | `improvement-proposals.md` | superseded | ideas workflow | Ideas replace improvement packets (infrastructure requirements 3.2) | owner 2026-10-21 |
| L77 | `improvement-proposals.md#Classify the proposal and likely owner` | superseded | idea intent (kind proposed at meaning); repository choice merged into `routing.target` | Ideas replace improvement packets (infrastructure requirements 3.2); feature/bug classes are not used | owner 2026-10-22 |
| L78 | `improvement-proposals.md#Choose the repository before capture` | merged into rule | `routing.target` | Which repository owns the work is target judgment | proposed |
| L79 | ↳ `improvement-proposals.md#Manual external capture handoff` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L80 | `improvement-proposals.md#Gather evidence and research proportionally` | superseded | `idea.research`; `research.sources-and-depth` | Ideas replace improvement packets (infrastructure requirements 3.2) | owner 2026-10-21 |
| L81 | `improvement-proposals.md#Use one active identity and topology` | superseded | planning-record Location (`ideas/<slug>/`); kit helper `target-creation-check` | Ideas replace improvement packets (infrastructure requirements 3.2) | owner 2026-10-21 |
| L82 | `improvement-proposals.md#Protect sensitive information and keep packets proportional` | dropped | — | Not needed: the owner's repositories are all private | owner 2026-10-22 |
| L83 | `improvement-proposals.md#Inspect relevant proposals and roadmaps` | merged into rule | `planning.unique-meaning`; the scan is `osgk targets list` (was H4) | Inventory mechanical, overlap judgment kept | owner 2026-10-21 |
| L84 | `improvement-proposals.md#Reconcile an enhanced or partly used packet` | superseded | planning-record update entries (Current rewritten, History appended) | Ideas replace improvement packets (infrastructure requirements 3.2) | owner 2026-10-22 |
| L85 | `improvement-proposals.md#Preserve advisory state and non-promotion` | superseded | planning-record Definition ("provenance, not authority") | Ideas replace improvement packets (infrastructure requirements 3.2) | owner 2026-10-22 |
| L86 | `improvement-proposals.md#Confirm and checkpoint a capture` | superseded | `idea.intent` Owner stop; transition command (planned) | Ideas replace improvement packets (infrastructure requirements 3.2) | owner 2026-10-22 |
| L87 | `improvement-proposals.md#Verify fidelity and contain external effects` | mechanized | transition command (planned) | Reviewed-to-written comparison is mechanical | proposed |
| L88 | `improvement-proposals.md#Adopt or disposition a packet intact` | moved to template or record | planning-record disposition entry (became, absorbed); drift check by helper H5 | Ideas replace improvement packets (infrastructure requirements 3.2); nothing is moved or archived | owner 2026-10-21 |
| L89 | ↳ `improvement-proposals.md#Disposition packets used in planning` | moved to template or record | planning-record disposition entry (became, absorbed); drift check by helper H5 | Ideas replace improvement packets (infrastructure requirements 3.2); nothing is moved or archived | owner 2026-10-21 |
| L90 | ↳ `improvement-proposals.md#Archive an intact packet` | moved to template or record | planning-record disposition entry (became, absorbed); drift check by helper H5 | Ideas replace improvement packets (infrastructure requirements 3.2); nothing is moved or archived | owner 2026-10-21 |
| L91 | ↳ `improvement-proposals.md#Close and verify the exact active source` | moved to template or record | planning-record disposition entry (became, absorbed); drift check by helper H5 | Ideas replace improvement packets (infrastructure requirements 3.2); nothing is moved or archived | owner 2026-10-21 |
| L92 | `improvement-proposals.md#Validate the result` | mechanized | transition command (planned) |  | proposed |
| L93 | `improvement-proposals.md#Consumer responsibilities` | superseded | action cards | Each action states its own responsibilities | owner 2026-10-22 |

## `standards/isolated-agent-profiles.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L94 | `isolated-agent-profiles.md` | superseded | Profiles catalogue | model-profiles replaced by Profiles and routes | owner 2026-10-21 |
| L95 | `isolated-agent-profiles.md#Required semantic profiles` | superseded | Profiles catalogue | model-profiles replaced by Profiles and routes | owner 2026-10-21 |
| L96 | `isolated-agent-profiles.md#Select an isolated lifecycle reviewer` | moved to action | `plan.review.stage1` decision (isolated or integrated) | Isolated vs integrated is an action decision | owner 2026-10-21 |
| L97 | ↳ `isolated-agent-profiles.md#Optional complete-plan choice` | moved to action | `plan.review.stage1` decision input | Owner's reviewer choice feeds that decision | proposed |
| L98 | `isolated-agent-profiles.md#Review configuration` | moved to action | `plan.review.stage1` decision input | Owner's reviewer choice feeds that decision | proposed |
| L99 | ↳ `isolated-agent-profiles.md#Local reviewer profile` | mechanized | kit helper `session-handoff` (`pi-reviewer`) |  | owner 2026-10-21 |
| L100 | `isolated-agent-profiles.md#Validate and record runtime truth` | moved to template or record | change-ledger plan-review entry (Reviewer) |  | owner 2026-10-21 |
| L101 | `isolated-agent-profiles.md#Keep role-specific behavior with its owner` | superseded | action cards | Each action owns its own behavior | owner 2026-10-22 |

## `standards/operations-and-handoffs.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L102 | `operations-and-handoffs.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L103 | `operations-and-handoffs.md#Keep durable records in their owning location` | superseded | Information catalogue (Location, Write rules) | owning-location replaced by record Location and Write rules | owner 2026-10-21 |
| L104 | `operations-and-handoffs.md#Resolve overlap proportionally` | kept as rule | `planning.unique-meaning`; write-set comparison by helper H3 |  | owner 2026-10-21 |
| L105 | `operations-and-handoffs.md#Check duplication before creating a target` | merged into rule | `routing.target`; the scan is kit helper `target-creation-check` | The creation check is mechanical; the overlap judgment stays | owner 2026-10-21 |
| L106 | ↳ `operations-and-handoffs.md#Qualified checkout route` | mechanized | kit helper `target-creation-check` |  | owner 2026-10-21 |
| L107 | ↳ `operations-and-handoffs.md#GitHub-only Improvement Capture route` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L108 | `operations-and-handoffs.md#Keep one governed Git lineage` | mechanized | kit helper `paseo-workspace` | owning-location going away | owner 2026-10-21 |
| L109 | `operations-and-handoffs.md#Preserve relied-upon checkpoints and correct with successors` | mechanized | transition command (planned: only adds commits); otherwise helper H15 |  | owner 2026-10-21 |
| L110 | `operations-and-handoffs.md#Compose two changes without moving either lineage` | merged into rule | `planning.unique-meaning` (sequence or test together); the combined test is an option of helper H3 | Follows the overlap check (L104) | owner 2026-10-22 |
| L111 | `operations-and-handoffs.md#Publish, integrate, and close deliberately` | mechanized | kit helpers `github-repository-policy`, `integrate`, `branch-cleanup` | publish-deliberately mechanized | owner 2026-10-21 |
| L112 | ↳ `operations-and-handoffs.md#Select a repository publication policy` | left to project | project config (publication policy setting) | The setting moves from AGENTS.md prose to config | owner 2026-10-21 |
| L113 | ↳ `operations-and-handoffs.md#Resolve one publishing destination` | mechanized | kit helper `integrate` |  | owner 2026-10-21 |
| L114 | ↳ `operations-and-handoffs.md#Integrate approved work directly` | mechanized | kit helper `integrate` |  | owner 2026-10-21 |
| L115 | ↳ `operations-and-handoffs.md#Assess and clean integrated residue` | mechanized | kit helper `branch-cleanup` |  | owner 2026-10-21 |
| L116 | ↳ `operations-and-handoffs.md#Publish reviewed roadmap-only work` | mechanized | kit helper `integrate` |  | owner 2026-10-21 |
| L117 | ↳ `operations-and-handoffs.md#Protect historical roadmap content in change integration` | mechanized | helper H16 |  | owner 2026-10-21 |
| L118 | ↳ `operations-and-handoffs.md#Integrate accepted change checkpoints` | mechanized | kit helper `integrate` |  | owner 2026-10-21 |
| L119 | ↳ `operations-and-handoffs.md#Clean integrated local state` | mechanized | kit helper `integrate` |  | owner 2026-10-21 |
| L120 | ↳ `operations-and-handoffs.md#Retain and report recovery state` | mechanized | kit helpers `integrate`, `branch-cleanup`; automatic status (planned) |  | owner 2026-10-21 |
| L121 | ↳ `operations-and-handoffs.md#Maintain historical containers explicitly` | mechanized | kit helper `branch-cleanup` (maintenance) | Separately invoked maintenance, not a lifecycle rule | proposed |
| L122 | `operations-and-handoffs.md#External advisory work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L123 | ↳ `operations-and-handoffs.md#Return an external advisory packet through an Issue` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L124 | ↳ `operations-and-handoffs.md#Read a complete advisory return Issue` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L125 | `operations-and-handoffs.md#Apply bounded completion whitespace checks` | mechanized | completion procedure (whitespace check) | Listed under "Left out on purpose" | owner 2026-10-21 |
| L126 | `operations-and-handoffs.md#Use structured OpenSpec diagnostics` | mechanized | kit helper `openspec-preflight` |  | owner 2026-10-21 |
| L127 | `operations-and-handoffs.md#Verify delta archive applicability` | mechanized | kit helper `openspec-archive-rehearsal`; helper H2 | The reverse check stays judgment in review | owner 2026-10-21 |
| L128 | `operations-and-handoffs.md#Checkpoint one governed workflow run` | mechanized | transition command (planned) | Git checkpoint procedure | owner 2026-10-21 |
| L129 | ↳ `operations-and-handoffs.md#Choose the checkpoint action` | mechanized | transition command (planned) | Git checkpoint procedure | owner 2026-10-21 |
| L130 | ↳ `operations-and-handoffs.md#Establish current publication evidence before amendment` | mechanized | transition command (planned) | Git checkpoint procedure | owner 2026-10-21 |
| L131 | ↳ `operations-and-handoffs.md#Use the ordinary, inspectable Git procedure` | mechanized | transition command (planned) | Git checkpoint procedure | owner 2026-10-21 |
| L132 | `operations-and-handoffs.md#Hand off exact state between agents or environments` | superseded | framework design: routes pass context through records (route Information) | context-from-repository survives only as a route design rule | owner 2026-10-21 |
| L133 | ↳ `operations-and-handoffs.md#Choose how the receiving agent can access the state` | mechanized | kit helpers `session-handoff`, `paseo-workspace` |  | owner 2026-10-21 |
| L134 | ↳ ↳ `operations-and-handoffs.md#Supported same-environment or session transfer` | mechanized | kit helpers `session-handoff`, `paseo-workspace` |  | owner 2026-10-21 |
| L135 | ↳ ↳ `operations-and-handoffs.md#Shared local repository or workspace` | mechanized | kit helpers `session-handoff`, `paseo-workspace` |  | owner 2026-10-21 |
| L136 | ↳ ↳ `operations-and-handoffs.md#Different machine or environment without access` | mechanized | helper H14 |  | owner 2026-10-21 |
| L137 | ↳ `operations-and-handoffs.md#Make a committed checkpoint remotely inspectable` | mechanized | helper H14 |  | owner 2026-10-21 |
| L138 | ↳ `operations-and-handoffs.md#Receive an exact published checkpoint` | mechanized | helper H14 |  | owner 2026-10-21 |
| L139 | ↳ `operations-and-handoffs.md#Report the handoff` | superseded | route Information; automatic status (planned) |  | owner 2026-10-21 |

## `standards/planning-and-exploration.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L140 | `planning-and-exploration.md` | superseded | action Informed by; OpenSpec skill composed | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L141 | `planning-and-exploration.md#Apply research, evidence, and decision rules throughout Explore` | superseded | "OpenSpec skill composed" field; `research.*` and `evidence.*` rules | explore-stance dropped | owner 2026-10-21 |
| L142 | `planning-and-exploration.md#Use upstream OpenSpec Explore` | superseded | "OpenSpec skill composed" field | explore-stance dropped | owner 2026-10-21 |
| L143 | `planning-and-exploration.md#Compose read-only Explore for Deep and Adversarial review` | moved to action | `plan.review.stage1` | Review method goes to the action cards | owner 2026-10-21 |
| L144 | `planning-and-exploration.md#Confirm meaning before a durable write` | kept as rule | `planning.protected-meaning` |  | owner 2026-10-21 |
| L145 | ↳ `planning-and-exploration.md#Add requirements for protected planning meaning` | merged into rule | `planning.protected-meaning` |  | owner 2026-10-21 |
| L146 | ↳ `planning-and-exploration.md#Make planning artifacts understandable to their owner` | merged into rule | `planning.protected-meaning` |  | owner 2026-10-21 |
| L147 | `planning-and-exploration.md#Complete a governed plan` | mechanized | helper H2 (plan readiness check); kit helper `openspec-preflight` | complete-plan becomes H2 plus the tasks template | owner 2026-10-21 |
| L148 | ↳ `planning-and-exploration.md#Structure delivery tasks` | moved to template or record | change tasks template | complete-plan becomes H2 plus the tasks template | owner 2026-10-21 |
| L149 | ↳ `planning-and-exploration.md#Preserve settled realization in delivery tasks` | moved to template or record | change tasks template; `change.write` D1 | complete-plan becomes H2 plus the tasks template | owner 2026-10-21 |
| L150 | `planning-and-exploration.md#Preserve the confirmed outcome through delivery` | kept as rule | `planning.outcome-fidelity` | Merged with alignment | owner 2026-10-21 |
| L151 | ↳ `planning-and-exploration.md#Preserve the outcome of every change` | merged into rule | `planning.outcome-fidelity` |  | owner 2026-10-21 |
| L152 | ↳ `planning-and-exploration.md#When the user's workflow or burden matters` | merged into rule | `planning.outcome-fidelity` |  | owner 2026-10-21 |
| L153 | ↳ `planning-and-exploration.md#Finish necessary work or route the discovery` | merged into rule | `planning.outcome-fidelity` |  | owner 2026-10-21 |
| L154 | ↳ `planning-and-exploration.md#Treat unexpected real-use problems as evidence` | merged into rule | `planning.outcome-fidelity` |  | owner 2026-10-21 |

## `standards/recovery.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L155 | `recovery.md` | merged into rule | `recovery.bounded` | States the rule's principle | owner 2026-10-21 |
| L156 | `recovery.md#Correct when the result is unchanged` | merged into rule | `recovery.bounded` | Not cited by the first draft; same rule | proposed |
| L157 | `recovery.md#Give each retry a new reason` | kept as rule | `recovery.bounded` |  | owner 2026-10-21 |
| L158 | `recovery.md#Prefer fast loops` | merged into rule | `recovery.bounded` | Not cited by the first draft; same rule | proposed |
| L159 | `recovery.md#Stop when correction stops working` | merged into rule | `recovery.bounded` |  | owner 2026-10-21 |
| L160 | `recovery.md#Limit retries where cost, time or effects are real` | merged into rule | `recovery.bounded` | A counter (H13) only if paid runs become common | owner 2026-10-21 |
| L161 | `recovery.md#Escalate anything else` | merged into rule | `recovery.bounded` |  | owner 2026-10-21 |
| L162 | `recovery.md#Plan recovery permissively` | merged into rule | `recovery.bounded` | Not cited by the first draft; same rule, applied when planning | proposed |

## `standards/research-and-decisions.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L163 | `research-and-decisions.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L164 | `research-and-decisions.md#Research proportionally` | kept as rule | `research.sources-and-depth` | Merged with project evidence | owner 2026-10-21 |
| L165 | `research-and-decisions.md#Develop credible choices from evidence` | kept as rule | `research.credible-choices` |  | owner 2026-10-21 |
| L166 | `research-and-decisions.md#Validate evidence relative to its claim` | kept as rule | `evidence.validate-relative-to-claim` | Shared evidence quality | owner 2026-10-21 |
| L167 | `research-and-decisions.md#Preserve exploratory and confirmatory meaning` | kept as rule | `evidence.exploratory-vs-confirmatory` | Shared evidence method | owner 2026-10-21 |
| L168 | `research-and-decisions.md#Stop evidence when the decision is resolved` | merged into rule | `research.sources-and-depth` | The owner's budget and stop condition already cover it | owner 2026-10-22 |
| L169 | `research-and-decisions.md#Move a worthwhile experiment into readiness` | kept as rule | `evidence.experiments` | Experiments are controlled, not observational | owner 2026-10-21 |
| L170 | `research-and-decisions.md#Preserve research and evidence in the owning record` | superseded | Information catalogue (research-record, planning-record) | The destination table is replaced by the records each route writes | owner 2026-10-22 |
| L171 | `research-and-decisions.md#Consult project evidence when it can change the decision` | merged into rule | `research.sources-and-depth` | Which sources are authorized is project-owned | owner 2026-10-21 |

## `standards/review-and-response.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L172 | `review-and-response.md` | moved to action | plan.review actions; review entry merged into `routing.entry-action` | Review method goes to the action cards | proposed |
| L173 | ↳ `review-and-response.md#Compose owner-operated external Stage 1 work` | dropped | — | External Advisory is dropped | conversion-brief D7 |
| L174 | `review-and-response.md#Key terms` | moved to action | plan.review actions | Review method goes to the action cards | owner 2026-10-21 |
| L175 | `review-and-response.md#Enter the owning review` | merged into rule | `routing.entry-action`; review admission evidence (routing table) | Owner feedback on a roadmap, plan or delivery enters Review Stage 2, as in the kit (owner, 2026-10-21) | owner 2026-10-21 |
| L176 | `review-and-response.md#Preflight — scope the review` | moved to action | `plan.review.stage1`; facts by helper H12 | Review method goes to the action cards | owner 2026-10-21 |
| L177 | ↳ `review-and-response.md#Classify the review scope and choose Stage 1` | kept as rule | `review.rigor` | Absorbs the placement assessment | owner 2026-10-21 |
| L178 | ↳ `review-and-response.md#Calibrate Roadmap and Plan Review rigor` | merged into rule | `review.rigor` |  | owner 2026-10-21 |
| L179 | ↳ `review-and-response.md#Freeze a contained packet` | mechanized | kit helper `session-handoff start --kind plan` or `change` |  | owner 2026-10-21 |
| L180 | `review-and-response.md#Stage 1 — inspect and challenge` | moved to action | `plan.review.stage1` | Review method goes to the action cards | owner 2026-10-21 |
| L181 | ↳ `review-and-response.md#Apply Documentation according to the review target` | moved to action | `plan.review.stage1` | Review method goes to the action cards | proposed |
| L182 | ↳ ↳ `review-and-response.md#For a planning target` | moved to action | `plan.review.stage1` (and the change review action) | Review method goes to the action cards | proposed |
| L183 | ↳ ↳ `review-and-response.md#For a delivered target` | moved to action | `plan.review.stage1` (and the change review action) | Review method goes to the action cards | proposed |
| L184 | ↳ ↳ `review-and-response.md#Keep lifecycle review in its role` | moved to action | `plan.review.stage1` (and the change review action) | Review method goes to the action cards | proposed |
| L185 | ↳ `review-and-response.md#Preserve lifecycle review inputs and routes` | moved to action | `plan.review.stage1` | Review method goes to the action cards | owner 2026-10-21 |
| L186 | `review-and-response.md#Stage 2 — assess, decide, and route` | moved to action | `plan.review.stage2` | Review method goes to the action cards | owner 2026-10-21 |
| L187 | `review-and-response.md#Decide authority and route corrections` | kept as rule | `review.correction-routing` |  | owner 2026-10-21 |
| L188 | `review-and-response.md#Scope proof and acceptance to the target` | merged into rule | `review.rigor` | Coverage of earlier proof is part of review scope | proposed |
| L189 | `review-and-response.md#Preserve workflow history` | moved to template or record | change-ledger (append-only) | review.record-items becomes change-ledger entries | owner 2026-10-21 |
| L190 | `review-and-response.md#Record review items and decisions` | moved to template or record | change-ledger finding and plan-review templates | review.record-items becomes change-ledger entries | owner 2026-10-21 |
| L191 | ↳ `review-and-response.md#Reconstruct an evidence trace without creating another record format` | mechanized | helper H9 (ledger query) | One ledger makes the trace a query | proposed |
| L192 | ↳ ↳ `review-and-response.md#Connect the owning records` | mechanized | helper H9 (ledger query) | One ledger makes the trace a query | proposed |
| L193 | ↳ ↳ `review-and-response.md#Choose the proportional form` | mechanized | helper H9 (ledger query) | One ledger makes the trace a query | proposed |
| L194 | ↳ ↳ `review-and-response.md#Bound causal interpretation` | merged into rule | `evidence.validate-relative-to-claim` | A plausible cause is not evidence; same evidence-quality judgment | proposed |
| L195 | `review-and-response.md#Limit repeated correction and review` | moved to action | review actions parameter: 3 rounds, counted across sessions (under `recovery.bounded`) |  | owner 2026-10-21 |

## `standards/roadmaps.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L196 | `roadmaps.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L197 | `roadmaps.md#Approve the complete conditional journey` | merged into rule | `roadmap.sequencing`; residue inventory by kit helper `branch-cleanup` |  | owner 2026-10-21 |
| L198 | `roadmaps.md#Choose a roadmap` | merged into rule | `planning.change-boundaries` | Same judgment as change versus roadmap | proposed |
| L199 | `roadmaps.md#Define bounded items` | kept as rule | `roadmap.sequencing` | bounded-items renamed sequencing | owner 2026-10-21 |
| L200 | `roadmaps.md#Sequence real dependencies` | merged into rule | `roadmap.sequencing` |  | owner 2026-10-21 |
| L201 | `roadmaps.md#Preserve important reasoning` | moved to action | `roadmap.write` (support brief decision) | A decision of the roadmap action | proposed |
| L202 | `roadmaps.md#Read current published strategy` | mechanized | `osgk targets` (was H7); commit recorded in the intent entry | Reading at the verified remote default is mechanical | proposed |
| L203 | `roadmaps.md#Own and preserve roadmap files` | moved to template or record | roadmap artifact (Location, Write rules) |  | proposed |
| L204 | ↳ `roadmaps.md#Archive one roadmap collection intact` | mechanized | roadmap archive procedure (helper not yet listed) |  | proposed |
| L205 | `roadmaps.md#Move from an item to a change` | kept as rule | `roadmap.relationship` |  | owner 2026-10-21 |
| L206 | `roadmaps.md#When a roadmap item may start and what happens to the next item` | merged into rule | `roadmap.relationship` |  | owner 2026-10-21 |
| L207 | `roadmaps.md#Develop strategy separately` | merged into rule | `routing.target` | develop-separately folded into routing.target | owner 2026-10-21 |
| L208 | `roadmaps.md#Reconcile completion once` | merged into rule | `roadmap.relationship` | Already a source of the framework rule | owner 2026-10-21 |
| L209 | `roadmaps.md#Decide whether a review response changes the roadmap` | merged into rule | `routing.target` | develop-separately folded into routing.target | owner 2026-10-21 |

## `standards/testing-and-evidence.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L210 | `testing-and-evidence.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L211 | `testing-and-evidence.md#Choose evidence by risk` | kept as rule | `verification.by-risk` |  | owner 2026-10-21 |
| L212 | ↳ `testing-and-evidence.md#Select the least elaborate faithful method` | kept as rule | `evidence.least-elaborate-method` | Shared evidence method | owner 2026-10-21 |
| L213 | ↳ `testing-and-evidence.md#Reset proof work when it stops advancing the parent decision` | merged into rule | `evidence.least-elaborate-method` | Same method decision, revisited | proposed |
| L214 | `testing-and-evidence.md#Keep tests and verification proportionate over time` | kept as rule | `verification.proportionate-tests` |  | owner 2026-10-21 |
| L215 | ↳ `testing-and-evidence.md#Choose verification that earns its cost` | merged into rule | `verification.proportionate-tests` |  | owner 2026-10-21 |
| L216 | ↳ `testing-and-evidence.md#Keep expensive groups of tests only when justified` | merged into rule | `verification.proportionate-tests` |  | owner 2026-10-21 |
| L217 | ↳ `testing-and-evidence.md#Run broader checks only when needed` | merged into rule | `verification.proportionate-tests` |  | owner 2026-10-21 |
| L218 | ↳ `testing-and-evidence.md#Maintain useful project testing guidance` | left to project | project testing guidance (`docs/testing.md`) |  | owner 2026-10-21 |
| L219 | ↳ `testing-and-evidence.md#Keep fixtures and exact-text checks focused` | merged into rule | `verification.proportionate-tests` |  | owner 2026-10-21 |
| L220 | `testing-and-evidence.md#Automated checks` | merged into rule | `verification.by-risk` | Not cited by the first draft | proposed |
| L221 | `testing-and-evidence.md#Fixtures` | merged into rule | `verification.proportionate-tests` | Not cited by the first draft | proposed |
| L222 | `testing-and-evidence.md#Prepare a worthwhile experiment` | merged into rule | `evidence.experiments` |  | owner 2026-10-21 |
| L223 | ↳ `testing-and-evidence.md#1. Decide what must be checked` | merged into rule | `evidence.experiments` |  | owner 2026-10-21 |
| L224 | ↳ `testing-and-evidence.md#2. Check the setup with answers defined in advance` | merged into rule | `evidence.experiments` |  | owner 2026-10-21 |
| L225 | ↳ `testing-and-evidence.md#3. Freeze the setup, then run one generation` | mechanized | helper H11 (experiment run record); freezing judgment in `evidence.experiments` |  | owner 2026-10-21 |
| L226 | ↳ `testing-and-evidence.md#4. Keep diagnostics useful and safe` | mechanized | helper H11 |  | proposed |
| L227 | ↳ `testing-and-evidence.md#5. Recover only within approved limits` | merged into rule | `recovery.bounded` | Experiment recovery follows the recovery rule | owner 2026-10-21 |
| L228 | `testing-and-evidence.md#Reuse earlier governed evidence truthfully` | kept as rule | `evidence.reuse-truthfully`; lookup by helper H9 |  | owner 2026-10-21 |
| L229 | `testing-and-evidence.md#Observable evidence and completion` | kept as rule | `verification.observable-completion` |  | owner 2026-10-21 |

## `standards/workflow-rules.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L230 | `workflow-rules.md` | superseded | action Informed by | Actions name the rules they use (Informed by), so a "use this standard when" scope note is not needed | owner 2026-10-22 |
| L231 | `workflow-rules.md#Declare the complete state before mutation` | superseded | automatic status (planned); kit helper `paseo-workspace --verify-session` | declare-state replaced by automatic status | owner 2026-10-21 |
| L232 | `workflow-rules.md#Continuation reminder` | merged into rule | `owner.continue-or-stop` |  | owner 2026-10-21 |
| L233 | `workflow-rules.md#Continue or stop` | kept as rule | `owner.continue-or-stop`; part merged into `owner.requests` |  | owner 2026-10-21 |
| L234 | `workflow-rules.md#Recover proportionately` | merged into rule | `recovery.bounded` | Summary of the recovery standard | owner 2026-10-21 |
| L235 | `workflow-rules.md#Handoff and final footer` | superseded | automatic status (planned) | declare-state replaced by automatic status | owner 2026-10-21 |
| L236 | `workflow-rules.md#Apply exact owner overrides` | kept as rule | `owner.authority` |  | owner 2026-10-21 |
| L237 | `workflow-rules.md#Clear communication` | kept as rule | `owner.clear-communication` |  | owner 2026-10-21 |
| L238 | `workflow-rules.md#Use shared standards` | superseded | action Informed by | Actions name the rules they use | owner 2026-10-22 |

## `templates/agents-block.md`

| Row | Source | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| L239 | `agents-block.md#OpenSpec Governance Kit` | superseded | a short generated AGENTS.md section for the rules that must always be loaded (e.g. `owner.authority`, `owner.continue-or-stop`); automatic status (planned); kit helper `session-handoff` | A link does not load its content, so always-needed rules stay in a short section loaded every session | owner 2026-10-22 |
| L240 | ↳ `agents-block.md#Control return and footer` | superseded | automatic status (planned) | declare-state replaced by automatic status | owner 2026-10-21 |
| L241 | `agents-block.md#Frame Decision Rules` | superseded | see its subsections | Heading only | — |
| L242 | ↳ `agents-block.md#Working mode` | kept as rule | `routing.working-mode` |  | owner 2026-10-21 |
| L243 | ↳ `agents-block.md#GOVERNED frame` | superseded | see its subsections | Heading and one sentence | — |
| L244 | ↳ ↳ `agents-block.md#Target` | kept as rule | `routing.target` |  | owner 2026-10-21 |
| L245 | ↳ ↳ `agents-block.md#Authorized entry` | kept as rule | `routing.entry-action` |  | owner 2026-10-21 |
| L246 | ↳ ↳ ↳ `agents-block.md#Entry routes` | superseded | Admission field on each action (`docs/routing-table-draft.md`) | Owner: route by the repository evidence that admits each action; enter the latest admitted | owner 2026-10-21 |
| L247 | ↳ ↳ `agents-block.md#Authority provenance` | merged into rule | `owner.authority`; approval in each entry header | Facts are not authority; the approval an entry rests on is in its header | proposed |
| L248 | ↳ `agents-block.md#Submission` | mechanized | kit helper `governance-confirm-frame` | Pending the frame's future once actions carry admission | proposed |
| L249 | `agents-block.md#Working mode guidance` | merged into rule | `routing.working-mode` |  | owner 2026-10-21 |
| L250 | ↳ `agents-block.md#GOVERNED working mode` | merged into rule | `routing.entry-action` | "Resume the actual workflow" is the latest admitted action | proposed |
| L251 | ↳ `agents-block.md#OPERATE working mode` | merged into rule | `routing.working-mode` |  | owner 2026-10-21 |
| L252 | ↳ `agents-block.md#DIRECT working mode` | merged into rule | `routing.working-mode` |  | owner 2026-10-21 |
| L253 | ↳ `agents-block.md#READ-ONLY working mode` | merged into rule | `routing.working-mode` |  | owner 2026-10-21 |

## Later sources

Proposals newer than the kit baseline. `improvements/features/documentation-family-authoring-in-planning/improvement.md` (kit, 2026-10-15/16; advisory, left unchanged in the kit).

| Row | Part | Disposition | Destination | Reason | Decided |
|---|---|---|---|---|---|
| P1 | One set of principles, plus an agent overlay | merged into rule | `docs.one-owner`, `docs.quality`, `docs.agent-instructions` (kit maintenance only) |  | owner 2026-10-22 |
| P2 | Plan the affected documents as a family | merged into rule | `docs.one-owner`; `change.write` documentation decision (upcoming D1) | Plan only the affected documents | owner 2026-10-22 |
| P3 | Planning drafts settled wording | merged into rule | `docs.one-owner`; `change.write` decision and tasks-template Documentation section (upcoming D1, D2) | Threshold: policy, user promise, multi-step procedure, major restructuring | owner 2026-10-22 |
| P4 | Placement: no narration in user documents; instructions where loaded | merged into rule | `docs.quality`, `docs.agent-instructions` |  | owner 2026-10-22 |
| P5 | Enforcement in delivery, tests and review | moved to action | `verification.proportionate-tests`; Execute and Review criteria (upcoming D5) | Tests protect links and needed context, never copied text | owner 2026-10-22 |
| P6 | Clean up the kit's own shared instructions | superseded | skill generator (upcoming E5) | Instructions are generated from the framework; research lessons go to the generator | owner 2026-10-22 |
| P7 | Retire the standalone documentation skill | superseded | no documentation action | Owner decision 2026-10-22 | owner 2026-10-22 |

## Earlier names

Where each earlier rule name went. The kit-section rows above are the authority; these tables only translate names.

### `framework.md` Rules (current)

| Current id | Becomes |
|---|---|
| `protected-meaning` | planning.protected-meaning |
| `minimum-sufficiency` | planning.minimum-sufficiency |
| `proportionality` | research.sources-and-depth |
| `evidence` | research.sources-and-depth, research.credible-choices, evidence.validate-relative-to-claim, verification.by-risk |
| `strategic-delegation` | work.delegation |
| `alignment` | planning.outcome-fidelity |
| `change-boundaries` | planning.change-boundaries |
| `unique-meaning` | planning.unique-meaning |
| `governance-routing` | routing.working-mode, routing.target, routing.entry-action |
| `bounded.recovery` | recovery.bounded |
| `roadmap-relationship` | roadmap.relationship |
| `minimize-owner-interaction` | owner.requests |

### Change Initiate rule candidates (`conversion/change-initiate/rule-candidates.md`)

| Candidate | Becomes |
|---|---|
| `rule.explore-stance` | dropped: "OpenSpec skill composed" field |
| `rule.confirm-before-durable-write` | planning.protected-meaning |
| `rule.explain-protected-meaning` | planning.protected-meaning |
| `rule.minimum-sufficiency` | planning.minimum-sufficiency |
| `rule.sufficient-change` | planning.change-boundaries |
| `rule.supporting-work-tied-to-objective` | planning.outcome-fidelity |
| `rule.change-versus-roadmap` | planning.change-boundaries |
| `rule.read-current-strategy` | mechanized: `osgk targets` (was H7, mechanics candidate R273) |
| `rule.roadmap-item-to-change` | roadmap.relationship |
| `rule.inspect-packets-and-roadmaps` | planning.unique-meaning + `osgk targets list` |
| `rule.packets-are-advisory` | superseded: planning-record is provenance, not authority |
| `rule.disposition-used-packets` | planning-record disposition entry |
| `rule.check-duplication` | planning.unique-meaning + kit helper `target-creation-check` |
| `rule.resolve-overlap` | planning.unique-meaning + helper H3 |
| `rule.develop-credible-alternatives` | research.credible-choices |
| `rule.preserve-confirmed-outcome` | planning.outcome-fidelity |

### Extracted rules (`rules/`, kit `03251620`)

| File | Becomes |
|---|---|
| `rules/rule.authority.md` | owner.authority; routing.working-mode (part) |
| `rules/rule.context-handoff.md` | superseded: route design rule |
| `rules/rule.continue-or-stop.md` | owner.continue-or-stop |
| `rules/rule.correction-routing.md` | review.correction-routing |
| `rules/rule.delegation.md` | work.delegation |
| `rules/rule.documentation.md` | docs.one-owner, docs.quality |
| `rules/rule.duplication-and-overlap.md` | planning.unique-meaning |
| `rules/rule.evidence.md` | evidence.least-elaborate-method, evidence.reuse-truthfully, verification.* |
| `rules/rule.experiments.md` | evidence.experiments |
| `rules/rule.git-lineage.md` | mechanized: kit helper `paseo-workspace`, transition command |
| `rules/rule.intake-and-tracking.md` | superseded: every governed target starts as an idea |
| `rules/rule.integration-publication.md` | mechanized: kit helpers; policy in project config |
| `rules/rule.minimum-sufficiency.md` | planning.minimum-sufficiency |
| `rules/rule.model-profiles-and-escalation.md` | superseded: Profiles catalogue and routes |
| `rules/rule.owner-requests.md` | owner.requests |
| `rules/rule.recovery.md` | recovery.bounded |
| `rules/rule.research.md` | research.*, evidence.validate-relative-to-claim, evidence.exploratory-vs-confirmatory |
| `rules/rule.review-method.md` | moved to action: plan.review cards; round limit to the review parameter |
| `rules/rule.review-placement.md` | review.rigor |
| `rules/rule.roadmap-items.md` | roadmap.relationship, roadmap.sequencing |
| `rules/rule.state-declaration.md` | superseded: automatic status |
| `rules/rule.writing.md` | owner.clear-communication |
