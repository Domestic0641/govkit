# Documentation

Use this standard when work changes durable project knowledge, user workflows,
public contracts, architecture decisions, planning artifacts, or agent
guidance.

## Decide

Document knowledge that humans or future agents need to understand, use,
operate, review, or safely change the project:

- **Why:** decisions, trade-offs, constraints, and architecture rationale.
- **How:** setup, usage, workflows, operations, and troubleshooting.
- **What:** public interfaces, contracts, configuration, CLI or API behavior.
- **Evidence:** concise commands, observations, results, and limitations needed
  to support a decision or completion claim.

Do not create durable documentation for line-by-line code mechanics, generated
or bulky local artifacts, or one-off notes with no future value.

## Place

- Keep human orientation and usage in the project's normal README and
  documentation surfaces.
- Keep startup routing and high-priority instructions concise in `AGENTS.md`.
- Keep reusable kit governance, standards, guides, and templates under
  `.openspec-kit/`.
- Keep workflow instructions in skills, behavioral requirements in OpenSpec
  specs, active plans and evidence in OpenSpec changes, and strategic
  multi-change context in project-owned roadmaps.
- Put each concept in one canonical location and link to it elsewhere.
- Do not assume an agent discovers an unlinked hidden file.

## Write

- Use ordinary words, define necessary terms, and give a concrete example when
  a rule could be misunderstood.
- Distinguish facts, assumptions, recommendations, decisions, rejected paths,
  and unresolved items.
- When asking a consequential question, explain why it matters and what its
  answer can change.
- Public code surfaces should explain how callers use them without requiring
  readers to inspect internals. Inline comments explain why non-obvious logic
  exists, not what each line does.
- Keep kit-owned documents concise enough to review and maintain. Split a file
  when it mixes audiences or responsibilities, not merely because it crosses
  an arbitrary line count.

## Progressive disclosure

- Start with the smallest useful orientation: purpose, audience, entry point,
  and the next decision or action.
- Put focused detail at the point of need and link to it from the orientation.
  Do not force every reader or agent to load every rule, example, or history.
- Keep essential safety, authority, and stop rules on the path where the action
  begins; do not hide them behind optional reading.
- Prefer a clear path from overview to detail over one large document or many
  unlinked fragments.

For kit-owned files, these approximate lengths trigger a cohesion review:

- managed root `AGENTS.md` block: 25 lines;
- kit README or one shared standard: 200 lines;
- skill or focused human guide: 500 lines.

Crossing a trigger is not a failure or an instruction to split mechanically.
Review the audience, cohesion, duplication, navigation, and whether some detail
belongs in a linked guide. Do not automate these thresholds or apply them to a
consumer's complete root `AGENTS.md`, README, or documentation.

## Maintain

- Update documentation in the same change that alters the documented behavior,
  interface, workflow, or convention.
- Check links and search for stale references after moving or renaming
  commands, files, skills, schemas, roadmap items, or public concepts.
- Remove or archive contradictory guidance rather than leaving multiple
  apparent sources of truth.
- Summarize logs, screenshots, generated data, or bulky evidence instead of
  committing sensitive or low-value artifacts.
- Record documentation deferrals with the reason, remaining risk, and follow-up
  surface.

The project owns its documentation map, filenames, generators, and stricter
local rules. The kit does not take ownership of the project's root `README.md`
or `docs/`.
