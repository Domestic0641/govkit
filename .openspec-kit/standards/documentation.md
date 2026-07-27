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

- **Reusable kit behavior:** governance, standards, workflows, guides, and
  templates shared by installed consumers.
- **Project knowledge:** setup, usage, architecture, operations, and
  troubleshooting for one project.
- **Lifecycle records:** normative behavior, change work, evidence, and
  multi-change strategy.

The [documentation map](documentation-map.md) owns the concrete default paths
and any project-owned overlay.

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
- Governance owns shared state, approval and scope rules, modes, communication,
  continuation, stops, safety, and footer semantics.
- The operations and handoffs standard owns support-record, checkpoint, and
  detailed handoff procedure.
- Standards own reusable classification and quality rules.
- Skills own target checks and ordered workflow procedure.
- READMEs orient humans; specifications define normative behavior; OpenSpec
  changes preserve active work; roadmaps preserve strategy.

Other surfaces state only their local trigger, value, or consequence and link
to the canonical definition. Use templates for structures consumers copy or
instantiate, not merely to store shared policy syntax.

When a shared instruction changes, identify the canonical owner, enumerate
every consumer, remove obsolete restatements, and verify intentional
synchronized copies.

## Write

Apply the [governance communication rules](../GOVERNANCE.md#clear-communication).

- Write for the least familiar intended reader, not for someone who already
  knows the kit's internal vocabulary.
- Prefer direct statements about who acts, what they do, and what happens
  next. Avoid compressed policy phrases and long chains of abstract nouns.
- Use a heading that names the practical question or action. For example,
  prefer “When a roadmap item may start” over “Entry qualification.”
- If an internal term is necessary, define it where the reader first sees it
  and give a concrete example.
- Prefer short labeled sections or lists for records people read one item at a
  time. Use a table only when comparing the same fields across several items
  is materially easier in rows and columns.
- Give a concrete placement or behavior example when a rule could be
  misunderstood.
- Distinguish facts, assumptions, recommendations, decisions, rejected paths,
  and unresolved items.
- Explain why a consequential question matters and what its answer can change.
- Put each concept in one canonical location and link to it elsewhere.
- Do not assume an agent discovers an unlinked hidden file.
- Before handing off an owner-facing instruction, read it as an owner who has
  not opened the surrounding artifacts. Rewrite any passage that still needs
  hidden context or an internal paraphrase to make sense.

## Use progressive disclosure

Start with purpose, audience, entry point, and the next decision or action.
Place focused detail at the point of need and link to it from orientation.
Keep essential safety, approval, scope, and stop rules on the path where an
action begins.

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
