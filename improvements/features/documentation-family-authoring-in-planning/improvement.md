# Separate Kit and project writing rules, and plan documentation as families with full drafts

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Separate Kit and project writing rules, and plan documentation as families with full drafts
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active
- **Capture date:** 2026-10-15
- **Inspected checkpoints:** Kit `fdd14fabe9b5fd1a7057345ce517f2cfb1bb92f5`; Dagster ETL `57f41fde`

## Observation and desired outcome

OSGK is moving toward a model where planning agents do the reasoning and
judgment, and execution agents do bounded work. Writing does not fit that
model yet. Today the execution agent often decides how documentation is
structured and worded, and the results are poor:

- agents add new material to the end of existing documents instead of
  reorganizing them around a clear structure;
- agents do not treat related documents as one family, with each surface
  owning a defined audience and topic;
- user and operator documents collect internal agent narrative; and
- OSGK's own instructions are hard to follow.

The owner should not have to read every document and comment line by line to
get good results.

The desired outcome:

1. Planning, not execution, produces the complete wording of significant
   documentation changes.
2. Documentation is planned as a family before it is drafted.
3. Concrete rules keep each kind of content on the right surface.
4. Kit instruction-authoring rules are kept separate from the general writing
   rules distributed to hosted projects.

## Current understanding and evidence

Full detail and line references are in [evidence.md](evidence.md).

- **Full drafts are only required of external advisors.** The External
  Advisory standard and Change Initiate's advisor task ask for complete drafts.
  The general Documentation Plan rule says "Do not prewrite the documentation".
  The rules that preserve drafts through delivery apply only after a draft
  exists. So an agent running Change Initiate locally, even with an isolated
  local reviewer, is not required to produce drafts. Moving away from External
  Advisory therefore removes this duty.
- **Writing quality now depends on one same-context pass.** Fresh Reader was
  retired on 2026-09-08 and replaced by `osgk-same-context-rewrite`. That skill
  rewrites the passages it is given and, by its own text, does not decide
  placement, navigation, canonical ownership or completeness. It cannot stop
  content being appended to the wrong document.
- **Documents grow by appending.** In Dagster ETL, `docs/managed-runtime-operations.md`
  grew from 305 to 1,635 lines between 2026-09-01 and 2026-10-15. It mixes
  developer, staff, operator, internal-helper and commissioning content, and
  covers developer testing in two separate places.
- **Kit instructions grow the same way.** `osgk-change-initiate/SKILL.md` grew
  from 246 to 468 lines over the same period.
- **Kit and project writing rules are mixed.** The distributed Documentation
  standard covers "project and Kit guidance, agent-facing instructions,
  reference material, and governed lifecycle records" together. It contains
  Kit-specific instruction-design rules about CLI instructions, facts and
  wrappers, which hosted projects receive along with the general rules.
- **`osgk-manage-documentation` is effectively unused.** It is a standalone,
  mostly read-only assessment outside the lifecycle, so it is not on the path
  where documents actually change.

Limitations: the growth figures are line counts, not quality measurements.
The judgment that the content is poorly organized comes from owner experience
and inspection of section structure, not from a formal assessment.

## Exploration, ideas, and options

- **Add only the drafting duty.** This is the smallest fix and closes the
  External Advisory gap. It does not stop appending or mixed audiences, because
  a planner can still draft an append.
- **Strengthen the same-context rewrite.** It cannot judge structure across a
  family from inside the passages it is given, and it shares the producing
  agent's blind spots.
- **Bring back an isolated reader for every document.** Earlier evidence showed
  low recall and many false positives when the reader received only the target
  passages. A family-level packet with a fixed rubric has not been tested and
  may behave differently.
- **Write a large style guide or prose linter.** This adds maintenance burden
  without addressing structure or ownership.
- **Split the writing rules into two layers** (recommended below). This gives
  each audience rules suited to it and stops Kit internals leaking into hosted
  projects.

## Recommendation and likely value

0. **Separate the two layers of writing rules.**
   - *Hosted-project documentation rules* are general and distributed. They
     cover audience and surface ownership, family organization, restructuring
     instead of appending, procedures readers can follow, and planning-owned
     drafts. They assume nothing about Kit internals.
   - *OSGK instruction-authoring rules* are Kit-specific. They govern how
     shared rules, instructions and facts are composed into the context in which
     agents apply judgment and choose actions. This covers boundaries between
     AGENTS, skills, standards and generated CLI instructions; one owner per
     rule; stating facts, rules and stops at the step that uses them; and not
     scripting judgment the agent should make.
   - The later change decides where the Kit layer lives and whether it is
     distributed, in coordination with `simplify-cross-kit-instruction-ownership`.
   - Placement rules, review and the planning duty apply each layer only to its
     own targets.
1. **Planning owns significant writing.** For a material documentation change,
   Change Initiate produces a complete draft or replacement section in the plan.
   Replace "do not prewrite" with a threshold rule. Execution applies the draft
   under the existing preservation and divergence rules.
2. **Plan documentation as a family first.** Before drafting, record the
   audience of each affected surface, the canonical owner of each topic, the
   target outline, and whether new content is integrated or appended, with a
   reason for any append.
3. **Add concrete audience-placement rules.** For example, no agent process or
   lifecycle narrative in user or operator documents, and agent instructions
   only in skills and standards.
4. **Review drafts against the plan.** Plan Review checks drafts against the
   family outline and placement rules. Pilot an isolated family-level reviewer
   with a fixed rubric before adopting it.
5. **Repurpose `osgk-manage-documentation`** as the family-structure step that
   planning calls, plus an occasional documentation-debt sweep of size,
   duplication and audience mix. Narrow the same-context rewrite to chat
   handoffs and short passages.

Likely value: better documentation without line-by-line owner review; less
complex writing left to execution agents; and Kit internals kept out of hosted
project rules.

Minimum sufficiency: part 1 alone closes the drafting gap but leaves the
appending and audience problems. Parts 0, 2 and 3 address those directly.
Parts 4 and 5 should be proven by a pilot before they are committed to.

Suggested proof for a later change: re-plan one recent Dagster documentation
change under the new rules and compare the resulting structure and size with
the delivered result.

## Related proposals and roadmap fit

- **Roadmap `openspec-and-governed-workflows`, Item 4
  `plan-small-verifiable-changes`:** the closest strategic fit, because it
  changes planning instructions. A later Roadmap Develop should decide whether
  this becomes part of Item 4, a sibling item, or separate work. Capture
  creates no roadmap link.
- **`simplify-cross-kit-instruction-ownership`:** complementary. It covers Kit
  instruction architecture. Part 0's Kit layer overlaps with it and should be
  coordinated, not duplicated.
- **Archived `evaluated-writing-quality` and the changes
  `make-fresh-reader-conditional` and
  `replace-writing-evaluation-with-same-context-rewrite`:** prior history; the
  isolated-reader evidence informs part 4.
- No duplicate was found. The creation check returned `clear`.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research: none
- References: none

## Boundaries and limitations

- No Dagster ETL change is proposed here. Dagster is used only as evidence.
- The two-layer split decides who each rule applies to. It does not require a
  comprehensive style guide.
- The isolated-reviewer pilot is optional and needs separate evidence.
- This packet grants no roadmap, change, implementation, acceptance or
  external authority.
