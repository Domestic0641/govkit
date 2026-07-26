# Documentation

Use this standard when work changes durable knowledge, user workflows, public
contracts, architecture decisions, planning artifacts, or agent guidance.

## Decide

Document knowledge that humans or future agents need to understand, use,
operate, review, or safely change the project:

- **Why:** decisions, trade-offs, constraints, and architecture rationale.
- **How:** setup, usage, workflows, operations, and troubleshooting.
- **What:** public interfaces, contracts, configuration, CLI or API behavior.
- **Evidence:** concise observations, results, and limitations needed to
  support a decision or completion claim.

Do not create durable documentation for line-by-line code mechanics, generated
or bulky local artifacts, or one-off notes with no future value. Public code
surfaces should explain how callers use them; inline comments explain why
non-obvious logic exists rather than narrating each line.

## Route by owner

Classify the subject, audience, and owner before choosing a path:

- **Distributable kit:** reusable governance, standards, installed-user guides,
  and blank templates belong under `.openspec-kit/`.
- **Project knowledge:** project-specific setup, usage, architecture,
  operations, and troubleshooting follow the default
  [documentation map](documentation-map.md) and any project-owned
  `docs/documentation-map.md` overlay.
- **Normative, planning, and strategy records:** accepted behavior, active and
  archived changes, and active and archived roadmaps use the exact lifecycle
  locations in the documentation map.

The kit supplies the map but never owns the project's root `README.md`,
`docs/`, OpenSpec records, or roadmaps. In a self-hosting repository, classify
by what the document explains and who maintains it—not merely by filename.

When behavior affects both kit and project audiences, update both canonical
surfaces deliberately and link between them. Keep the reusable rule in the
kit and the project-specific setup or operation in the project surface. Do not
combine audiences into one ambiguously owned file or copy the complete rule.

## Own shared instructions

Each instruction contract has one narrow canonical owner:

- `AGENTS.md` owns concise routing and safety triggers needed before workflow
  selection.
- Governance owns shared state, authority, modes, continuation, stops, safety,
  and footer semantics.
- The operations and handoffs standard owns support-record, checkpoint, and
  detailed handoff procedure.
- Standards own reusable classification and quality rules.
- Skills own target qualification and ordered workflow procedure.
- READMEs and guides orient humans; specifications define normative behavior;
  OpenSpec changes preserve active work; roadmaps preserve strategy.

Other surfaces state only their local trigger, value, or consequence and link
to the canonical definition. Use templates for structures consumers copy or
instantiate, not merely to store shared policy syntax.

When a shared instruction changes, identify the canonical owner, enumerate
every consumer, remove obsolete restatements, and verify intentional
synchronized copies.

## Write

- Use ordinary words and define necessary terms.
- Give a concrete placement or behavior example when a rule could be
  misunderstood.
- Distinguish facts, assumptions, recommendations, decisions, rejected paths,
  and unresolved items.
- Explain why a consequential question matters and what its answer can change.
- Put each concept in one canonical location and link to it elsewhere.
- Do not assume an agent discovers an unlinked hidden file.

## Use progressive disclosure

Start with purpose, audience, entry point, and the next decision or action.
Place focused detail at the point of need and link to it from orientation.
Keep essential safety, authority, and stop rules on the path where an action
begins.

Split a file when it mixes audiences or responsibilities, not merely because
it crosses an arbitrary line count. For kit-owned surfaces, use these cohesion
review triggers:

- managed root `AGENTS.md` block: 25 lines;
- kit README or one shared standard: 200 lines; and
- skill or focused human guide: 500 lines.

Crossing a trigger requires a cohesion review, not a mechanical split. Do not
apply these thresholds to a consumer project's complete root `AGENTS.md`,
README, or documentation.

## Maintain

- Update documentation in the same change that alters the documented behavior,
  interface, workflow, or convention.
- Check links and stale references after moving or renaming commands, files,
  skills, schemas, roadmap items, or public concepts.
- Remove or archive contradictory guidance rather than leaving multiple
  apparent sources of truth.
- Summarize logs, screenshots, generated data, or bulky evidence instead of
  committing sensitive or low-value artifacts.
- Record documentation deferrals with the reason, remaining risk, and
  follow-up surface.

Project-specific language, framework, docstring, API-reference, generator, and
formatting rules belong in project-owned guidance.
