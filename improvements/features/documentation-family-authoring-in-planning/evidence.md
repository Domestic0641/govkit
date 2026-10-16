# Evidence: documentation-family-authoring-in-planning

Inspected on 2026-10-15. Kit checkpoint
`fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5`; Dagster ETL checkpoint `57f41fde`.
Re-checked on 2026-10-15 at Kit `7479aa28`. Kit line references below are
at that checkpoint; the growth figures keep their original dates. The sections
on thin consumers and shared Kit instructions were added at consolidation.

## Drafting duty exists only in External Advisory

| Location | What it says |
|---|---|
| `.openspec-kit/standards/external-advisory.md:70-72` | Advisors should produce a complete replacement document, a coherent replacement section, or detailed draft text, not an outline. |
| `.agents/skills/osgk-change-initiate/SKILL.md:53-65` | The external advisor task includes "significant drafts where evidence permits". |
| `.agents/skills/osgk-plan-review/SKILL.md:61-68` | Only the external reviewer task mentions "document drafts". |
| `.openspec-kit/standards/documentation.md:210-227` | The general Documentation Plan rule ends: "Do not prewrite the documentation." |
| `.openspec-kit/standards/documentation.md:198-202` | Draft preservation applies "When planning, review, or advisory work produces" a draft. It does not require one. |
| `.openspec-kit/standards/planning-and-exploration.md:363-375` | The settled-realization task rule is triggered by "substantial advisory or review realization". |
| `.agents/skills/osgk-change-initiate/SKILL.md:300-459` | The ordinary "Create the OpenSpec plan" section contains no drafting instruction. |

## Same-context rewrite works on passages

- `.agents/skills/osgk-same-context-rewrite/SKILL.md:20-31` begins by listing
  "every passage supplied".
- The same skill states that it "does not decide completeness, factual
  accuracy, placement, navigation, canonical ownership, or readiness".
- `openspec/changes/archive/2026-09-08-replace-writing-evaluation-with-same-context-rewrite/proposal.md`
  retired Fresh Reader and introduced this operation.
- `improvements/archive/2026-08-12-evaluated-writing-quality/` records that an
  isolated reader given only target passages missed both seeded defects and
  produced at least seven material false positives. A broader packet found the
  defects but failed both known-good controls.

## Kit and project writing rules are mixed

- `.openspec-kit/standards/documentation.md:3-4` covers "project and Kit
  guidance, agent-facing instructions, reference material, and governed
  lifecycle records".
- `.openspec-kit/standards/documentation.md:158-175` ("Write agent
  instructions around decisions") contains Kit-specific rules about CLI
  instructions, facts, wrappers, YAML and renderer code.
- The standard is part of the distributed `.openspec-kit/` payload.
- `.openspec-kit/standards/documentation.md:118-130` applies progressive
  disclosure to organizing a document and asks related documents to "work as
  one system". `documentation.md:60-78` lists the treatments a referring
  document may use, including canonical reference only, local action and
  consequence, and audience-specific orientation or summary. Neither section
  connects progressive disclosure to references between documents, and the
  standard does not say Kit instructions follow the same principles.
- `.openspec-kit/standards/documentation.md:132-142` ("Keep reusable knowledge
  with one owner") already states the one-source principle in general terms.
  `documentation.md:239-245` ("Inspect the related-document set") already
  asks planning to inspect the smallest complete related-document set and
  widen it only on evidence.
- `.openspec-kit/standards/documentation.md:210-227` ("Record the
  Documentation Plan") already records, for each affected scope element, the
  audience and need, canonical owner and location, consumer treatment, and
  whether content is added, moved, split, combined, removed, summarized,
  linked or synchronized. It does not ask for a target outline when the
  structure changes, or for a check that new content fits the receiving
  document's outline and audience before it is added. It ends: "Do not
  prewrite the documentation or turn the plan into a repository inventory."

## Growth by appending

| File | 2026-06-15 | 2026-09-01 | 2026-10-15 |
|---|---|---|---|
| Dagster `docs/managed-runtime-operations.md` | 246 | 305 | 1,635 |
| Kit `.agents/skills/osgk-change-initiate/SKILL.md` | n/a | 246 | 474 |

Dagster `docs/managed-runtime-operations.md` at `57f41fde`:

- 129 commits touch the file.
- Top-level sections include developer metadata recording, staff bootstrap,
  runtime surfaces, staff launchers, common jobs, recovery, developer testing,
  operator inputs, cache behavior, internal helpers, failures, commissioning
  and component release commands.
- Developer testing appears at line 886 ("Developer Testing And Diagnostics")
  and again at line 1534 ("Exact acquired developer Test execution").
- The first content section after the title is developer metadata recording,
  in a document titled for operations.

Other non-archive Dagster documents over 800 lines: `docs/guides/vps-browser-prerequisites.md`
(1,223), `docs/testing.md` (1,089), `docs/perf-optimization-log.md` (982),
`docs/power-bi-runbook.md` (809). The non-archive `docs/` total is about
10,060 lines.

## Manage Documentation usage

- `.agents/skills/osgk-manage-documentation/SKILL.md:8-18` limits initial use
  to read-only assessment, with optional standalone edit batches.
- No commit in the most recent 300 Kit commits references the skill by name.
  This is a weak usage signal: the skill can be used without a commit naming it.

## Thin consumers pass delivery and review

Source: the archived
[prevent-thin-consumer-false-passes](../../archive/2026-10-15-prevent-thin-consumer-false-passes/improvement.md)
packet, which records the Item 5C change
`openspec/changes/archive/2026-09-09-make-first-plans-review-ready/`.

- The reviewed Documentation Plan assigned the complete-plan rule to
  `.openspec-kit/standards/planning-and-exploration.md` and told Change
  Initiate and Plan Review to keep only timing, action and stop links. Tasks
  2.3 and 7.1 separately required canonical ownership and thin consumers.
- Delivery repeated label syntax, delta comparison factors and
  task-decomposition policy in both skills.
- The focused test `one shared rule owns plan-section checks while lifecycle
  consumers stay thin` checked the owner and links but did not reject copied
  content. Another assertion in the same file required several copied
  phrases.
- Change Review found other defects but not this one. Owner inspection found
  it afterwards. Removing the copied procedure left each skill's local
  timing, blocking consequence and failure route intact.

State at `7479aa28`:

| Location | What it shows |
|---|---|
| `openspec/specs/change-review/spec.md:496-506` | Change Review must verify every planned owner-consumer relationship; a checked task does not prove conformity. The scenario "Checked tasks leave duplicated consumer procedure" fails delivery. This requirement dates from 2026-09-06, before the Item 5C failure. |
| `.agents/skills/osgk-change-review/SKILL.md:233-238` | The skill says to establish conformity with the Documentation Plan but does not name the owner-consumer comparison. |
| `.agents/skills/osgk-change-execute/SKILL.md:245-249` | Step 7, the documentation step, runs the rewrite and the Documentation requirements. It does not check each consumer against the plan's chosen treatment. |
| `.openspec-kit/standards/documentation.md:60-78` | The plan chooses one treatment per affected consumer. "A correct link does not justify repeating most of the complete rule." |
| `.openspec-kit/standards/documentation.md:132-142` | One owner per rule, plus the deletion challenge used in review. |
| `.openspec-kit/standards/testing-and-evidence.md:152-156` | Added 2026-09-10: exact-text assertions only for machine-consumed tokens; prose presence proves nothing. Nothing says how a test of a source-and-reference relationship should treat copied rule text. |
| `tests/` | The Item 5C test names no longer occur. |

## Shared Kit instructions repeat their owners

All at `7479aa28`.

| Location | Repeats |
|---|---|
| `.openspec-kit/standards/workflow-rules.md:47-53` "Continuation reminder" | `workflow-rules.md:55-93` "Continue or stop" and the `AGENTS.md:50` summary. Its only link points to the section below it. |
| `.openspec-kit/standards/workflow-rules.md:211-221` | The rewrite method (actual attempt, source comparison, reconciliation, no worksheet or score). |
| `.openspec-kit/standards/documentation.md:252-263` | The same rewrite method. |
| `.agents/skills/osgk-same-context-rewrite/SKILL.md:41-90` | The rewrite method's owner. |
| `.openspec-kit/standards/workflow-rules.md:111-157` | The full ordinary footer, renderer note and placement rule, also written out in `AGENTS.md:55-76` and `.openspec-kit/templates/agents-block.md`. Linked by `AGENTS.md:76`, `osgk-change-complete/SKILL.md:327` and `osgk-manage-documentation/SKILL.md:201`. |
| `.openspec-kit/standards/workflow-rules.md:9-18` | Git placement owned by `operations-and-handoffs.md:162-168` and Paseo session placement owned by `harness-workspaces.md:154-156`. |
| `.openspec-kit/standards/workflow-rules.md:226-245` "Use shared standards" | Lists 13 standards; omits `governed-routing.md`, `harness-workspaces.md`, `improvement-proposals.md` and `recovery.md`. No document links to this section. |

"Declare the complete state before mutation" (`workflow-rules.md:7-45`) has
one owner. Eight skills link to it, and `AGENTS.md:48` carries a short
summary.

## Harness Workspaces maintainability

Source: owner review at Human Acceptance 1 of change
`configurable-recoverable-session-handoffs` (checkpoint `74df50fb`).
Measured at that change's branch tip `57216984`, where the file has 3,638
words; `main` at `ad73c748` had 2,851.

| Section of `.openspec-kit/standards/harness-workspaces.md` | Words |
|---|---|
| Select the provisioning route | 212 |
| Run and verify the transition | 421 |
| Bounded launch recovery | 150 |
| Owner-approved session launch (includes the launch command and packet template) | 781 |

The owner estimates that about 1,100 of these words restate behavior that
`paseo-workspace.mjs` and `session-handoff.mjs` already enforce. This capture
did not check the helper code.

- "Offered direct launch" (branch lines 395-404) repeats the managed AGENTS
  bullet about offering a direct `paseo run`: the same conditions, disclosure
  fields, approval and fallback.
- Live inbound links by anchor: `#paseo-workspace-provisioning` 184,
  `#owner-approved-session-launch` 15, `#model-roles` 9,
  `#isolated-roadmap-workspace` 5, `#bounded-launch-recovery` 2,
  `#completion-and-retained-workspaces` 1. "Workspace naming and duplicate
  primary records" and "Supported observations and limits" have none. Three
  links to the retired `#completion-and-later-archive` remain only in
  archived and roadmap history.
- No section names the spec requirement it puts into practice.

## Limitations

Line counts show growth and structure, not quality. The quality judgment comes
from owner experience and section inspection. The thin-consumer failure was
reproduced once; its frequency elsewhere is unknown. The Harness Workspaces
word counts measure size, not maintainability; that judgment is the owner's.
