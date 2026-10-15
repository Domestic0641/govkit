# Evidence: documentation-family-authoring-in-planning

Inspected on 2026-10-15. Kit checkpoint
`fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5`; Dagster ETL checkpoint `57f41fde`.
Line numbers refer to those checkpoints.

## Drafting duty exists only in External Advisory

| Location | What it says |
|---|---|
| `.openspec-kit/standards/external-advisory.md:70-72` | Advisors should produce a complete replacement document, a coherent replacement section, or detailed draft text, not an outline. |
| `.agents/skills/osgk-change-initiate/SKILL.md:55-61` | The external advisor task includes "significant drafts where evidence permits". |
| `.agents/skills/osgk-plan-review/SKILL.md:62-66` | Only the external reviewer task mentions "document drafts". |
| `.openspec-kit/standards/documentation.md:210-227` | The general Documentation Plan rule ends: "Do not prewrite the documentation." |
| `.openspec-kit/standards/documentation.md:198-202` | Draft preservation applies "When planning, review, or advisory work produces" a draft. It does not require one. |
| `.openspec-kit/standards/planning-and-exploration.md:363-375` | The settled-realization task rule is triggered by "substantial advisory or review realization". |
| `.agents/skills/osgk-change-initiate/SKILL.md:300-454` | The ordinary "Create the OpenSpec plan" section contains no drafting instruction. |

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

## Growth by appending

| File | 2026-06-15 | 2026-09-01 | 2026-10-15 |
|---|---|---|---|
| Dagster `docs/managed-runtime-operations.md` | 246 | 305 | 1,635 |
| Kit `.agents/skills/osgk-change-initiate/SKILL.md` | n/a | 246 | 468 |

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

## Limitations

Line counts show growth and structure, not quality. The quality judgment comes
from owner experience and section inspection.
