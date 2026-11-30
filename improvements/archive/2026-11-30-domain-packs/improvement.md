# Domain packs: use OSGK for work whose result is not software

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Domain packs: use OSGK for work whose result is not software
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The owner wants to use OSGK to govern projects whose result is not software.
An example is a complex donor impact report. Its work runs from strategy and
planning through:

- stakeholder mapping;
- content gathering and financial reporting;
- writing and design;
- content outline, draft copy and layout;
- many rounds of stakeholder review.

The loop is the same as for software: objective, research, meaning, plan,
tasks, execution and verification, with an iterative correction loop.

The desired outcome is that, once the action framework's software version has
run on real changes, OSGK can adapt to another domain through a **domain
pack**, without the pack requiring edits to the kit.

## Current understanding and evidence

The source is `docs/domain-packs.md` in the `osgk-design` workspace, at tag
`osgk-design-final` (commit `88b464a`). It records the owner's idea from
2026-10-27, with the distiller agent's assessment. The assessment is not
accepted design.

**What transfers unchanged.** These parts of the action framework don't
mention software:

- the action schema: steps, stops, records, routes, the one commit, and
  re-entry by open items;
- the pathway of actions from `idea.intent` to `change.complete`, with
  `review.dispose` routing each correction;
- the ledgers and the record header;
- most rules: protected meaning, minimum sufficiency, owner authority, review
  rigor and isolation, and correction routing.

A report has the same objective, research, approved approach, task plan,
workers, review rounds and acceptance.

**What transfers with substitution.**

- **Artifacts.** The four OpenSpec artifacts become a brief, a strategy and
  content outline, draft copy and layout, and a task list.
- **Accepted specs.** These become the domain's standing body of truth: brand
  and style guides, messaging standards, financial reporting rules and
  templates.
- **Verification.** The software-shaped rules (`verification.by-risk`,
  `verification.proportionate-tests`, `build.coding`) become:
  - fact-checking against sources;
  - financial reconciliation;
  - brand and accessibility compliance;
  - sign-off by the owner of each section.
- **Profiles and commands.** Worker profiles become writer, designer and
  analyst. Commands are whatever validates, renders and tracks the domain's
  artifacts.

**What needs a real extension: authority by surface.** The framework has one
owner. A report has several stakeholders, each with authority over part of it.
For example, finance owns the figures, the program lead owns the impact
narrative, and the executive owns the whole.

Today every non-owner input is feedback for the owner to dispose of, so the
owner becomes a bottleneck. The proposed extension lets a stakeholder's
approval count as the owner's for the parts they own, with `review.dispose`
routing each finding to that person. This is one addition to
`owner.authority` and the record header, not a new schema. Stakeholder
direction resets the round limit.

**Limitations.** No pack has been built or tried. Effort and fit are the
agent's estimates. The action framework's software version is not yet built.

## Exploration, ideas, and options

**Shape: a core plus domain packs.**

- **The core** holds:
  - the schema;
  - the thirteen actions, worded by role ("the meaning artifact", "the
    deliverable", "the standards", "the proof") instead of software nouns;
  - the generic rules, the preamble and the ledgers;
  - the checker;
  - the mapping method.
- **A pack** supplies:
  - its artifact set and the tool that validates and tracks it;
  - its standing standards;
  - its verification rules and what counts as evidence;
  - its profiles, commands, templates and vocabulary for done items.
- **A pack adds and binds, and never edits.** It binds artifact names to the
  roles the actions use and adds rules tagged as domain rules. It cannot
  redefine a core rule or action. The checker enforces that ids resolve and
  that core ids are not redeclared.
- **Building a pack uses the conversion's own method.** Take the domain's
  process documents and standards and map them row by row into the schema,
  with the ledger and the checker.

**OpenSpec.** A custom OpenSpec schema is a sensible first choice for a pack.
The CLI provides artifact dependencies, status, instructions, validation and
task tracking for any schema. The spec delta and archive cycle is worth
keeping if the standards are modelled as specs. In that case, a project that
improves the house style produces a delta to the standard.

The caveat is that the current actions name the four OpenSpec artifacts. A
pack-ready core would refer to them by role and let the pack bind the names.

**OSGK building its own overlay.** This fits how the kit already works, as
three levels, each hosted by the one above:

1. The core and the software pack live in the kit repository, governed by the
   installed accepted version of themselves.
2. A domain pack is an ordinary hosted project of the software kit. The
   pack's content is the deliverable, and the kit is not touched.
3. A domain project installs the core plus its pack and never edits either.

When a pack needs something from the core, that is a kit change, released and
then adopted by the pack. The pack pins a core version, as the kit pins an
OpenSpec version, and a preflight checks the pair. A defect found in a domain
project is an improvement routed to the kit repository.

**Open questions for the owner, when this is picked up:**

- Are a domain's standing standards OpenSpec specs, with deltas and archive,
  or plain documents that the pack's commands check?
- Authority by surface: is it set per entry, per section or per artifact? And
  does a surface owner's yes also count as execution approval for work on
  that surface?
- Should the core and the software pack live in one repository with two
  folders, or in two repositories?

## Recommendation and likely value

Proceed in this order, and only after the action framework's cutover:

1. Run the software version on real changes, so the loop proves itself once
   before it is generalised.
2. Factor the core from the software domain as a review pass. Tag each rule as
   generic or software, and reword action text where a role word serves as
   well as a software noun.
3. Write the pack contract as one governed kit change, before any pack starts.
   It says what a pack supplies and may not do, and includes authority by
   surface, designed once in the core.
4. Pilot one pack, the donor impact report, by mapping an existing
   organisation's process and standards with the ledger method, on a custom
   OpenSpec schema.

**Value.** OSGK would govern non-software work with the same authority,
review and correction discipline, without forking the kit.

**Effort.** The estimated effort for a pack is well under the current
conversion, and closer to mapping the standards layer, because the actions and
rules are kept.

**The main risk.** The risk is not that generalising is hard. It is that the
software version quietly hard-codes software nouns and tests into text that
should stay generic.

**Cheap hygiene meanwhile.** This needs no new scope:

- keep OpenSpec and Git touchpoints inside commands;
- prefer role words in action and rule text where nothing is lost;
- note in each rule's kit source whether it is generic or software-specific.

## Related proposals and roadmap fit

- **Active packets compared:** `add-bounded-cheap-classifier`,
  `cross-platform-line-endings`, `documentation-family-authoring-in-planning`,
  `optimize-harness-context-compaction` and
  `windows-paseo-workspaces-and-session-handoffs`. None overlaps.
- **Roadmap fit:** none yet. The
  [action framework runtime roadmap](../../../roadmaps/archive/2026-11-30-action-framework/roadmap.md)
  ends at cutover, and this work starts after it. The
  [conversion roadmap](../../../roadmaps/archive/2026-11-30-action-framework-conversion/roadmap.md)
  notes domain packs as later work. A roadmap for this would be developed
  after cutover, through Roadmap Develop.

## Optional supporting material

- **Detailed evidence:** inline above.
- **Extended research:** the source document named above, in the
  `osgk-design` workspace. It also covers the OpenSpec skills' absorption into
  the action framework and its upgrade path.
- **Sanitized references:** none.

## Boundaries and limitations

- The donor impact report is a generic example. No organisation is named.
- The assessment is the agent's, not accepted design.
- This packet creates no roadmap, change or scope, and adds nothing to the
  action framework's cutover.
- The cheap hygiene points are suggestions for the conversion's authors, not
  requirements.
