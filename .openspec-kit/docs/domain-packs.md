# Domain packs: OSGK beyond software

Recorded 2026-10-27 by the distiller (Claude Fable 5.1) from a conversation with the owner after the change workflow's sitting A. The idea is the owner's; the assessment and recommendations are the agent's and are not accepted design. Nothing here changes the current conversion. It is a note to return to once the software version of the framework has run on real changes.

## The idea

Use OSGK to govern hosted projects whose outcome is not software: for example a complex donor impact report, from strategy and planning through stakeholder mapping, content gathering, financial reporting, creative development (writing and design), content outline, draft copy, layout and many rounds of stakeholder review. The same loop: objective, research, meaning, plan, tasks, execution, verification, with a flexible and iterative correction loop. The question: how hard is it, once the software version exists, to make OSGK a tool that adapts itself to other areas, what would that look like, and how does OSGK stay the framework used to build its own domain-specific overlay without the overlay requiring changes to the kit.

## What transfers and what does not

**Transfers unchanged.** The action schema (observe, judge, act, delegate and review steps; stops; records; routes; the one commit; re-entry by open items), the pathway (`idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`, `change.write`, `review.planning`, `change.execute`, `review.delivery`, `change.complete`, with `review.dispose` routing each correction back to the layer it reaches), the ledgers and the record header, and most rules: protected meaning, minimum sufficiency, owner authority, one request per moment, credible choices, validate relative to the claim, bounded recovery, review rigor and isolation, correction routing, one documentation owner. None of these mention software. A report has an objective with done items and measures, needs research (stakeholder mapping, content gathering, financial data), a proposed approach to approve, a plan of tasks, workers, review rounds and acceptance.

**Transfers with substitution.** The artifact set is OpenSpec's (proposal, design, specs as capability deltas, tasks). For a report the equivalents are a brief, a strategy and content outline, the draft copy and layout, and the task list; the project's "accepted specs" are its standing body of truth: brand and style guides, donor messaging standards, financial reporting rules, templates. The verification rules are the most software-shaped part (`verification.by-risk`, `verification.proportionate-tests`, `build.coding`); their domain versions are fact-checking against sources, financial reconciliation, brand and accessibility compliance, and sign-off by the stakeholder who owns a section. Worker profiles become writer, designer, analyst. The commands are whatever validates, renders and tracks the domain's artifacts.

**Needs a real extension.** The framework has one owner. A report has several stakeholders with authority over different surfaces: finance owns the figures, the program lead the impact narrative, the executive the whole. Today every non-owner input is feedback the owner disposes, which works but makes the owner a bottleneck across many rounds. The extension is **authority by surface**: a stakeholder whose approval counts as the owner's for the entries or sections they own, with `review.dispose` routing each finding to that authority. One addition to `owner.authority` and the record header, not a new schema. The round limit stands: stakeholder direction resets it.

## What the tool would look like

A **core** and **domain packs**.

- The core: the schema, the thirteen actions with their text in role words (the meaning artifact, the deliverable, the standards, the proof) rather than software nouns, the generic rules, the preamble, the ledgers, the checker and the mapping method.
- A pack supplies what a domain needs: its artifact set and the tool that validates and tracks it; its standing standards; its verification rules and what counts as evidence; its profiles and commands; its templates; its vocabulary for done items. A pack **adds and binds, never edits**: it binds artifact names to the roles the actions use, adds rules tagged as domain rules, supplies commands, templates and profiles; it cannot redefine a core rule or action, and the checker enforces that ids resolve and core ids are not redeclared.
- Building a pack is the method used for the current conversion: take the organisation's own process documents and standards and map them row by row into the schema, with the ledger and the checker. The method is a reusable asset as much as the actions are.

**OpenSpec.** A custom OpenSpec schema is a sensible first choice for a pack: the CLI gives artifact dependencies, status, instructions, validation and task tracking for any schema, and tolerates front matter. The spec delta and archive cycle is worth keeping only if the standards are modelled as specs, which is attractive (a project that improves the house style produces a delta to the standard; most projects produce only a deliverable). Caveat: the current actions name the four OpenSpec artifacts; a pack-ready core references them by role and lets the pack bind the names.

## OSGK building its own overlay

Not a problem: the kit already works this way. The kit repository is governed by the kit, under the accepted version at a named checkpoint, never under the working tree being edited (the mechanics specs on release readiness and the distribution boundary exist for this). The overlay fits the same pattern one level down, three levels each hosted by the one above:

1. The core and the software pack live in the kit repository, governed by the installed accepted version of themselves.
2. The impact reporting pack is a hosted project of the software kit. Building a pack is ordinary software work (files: bindings, a schema, rules, validators and commands, templates, profiles), so the kit's loop governs it as it governs any project; the pack's content is the deliverable and the kit is not touched.
3. A report project installs the core plus the impact pack and is governed by them; it never edits either.

When the pack needs something from the core (the authority-by-surface extension, for example), that is a change to the kit, made in the kit repository under its own governance, released, and adopted by the pack at the new version: the ordinary dependency pattern. The pack pins a core version, as the kit pins an OpenSpec version, and a preflight checks the pair. A defect found while running a report project is an improvement idea routed to the kit repository (the improvement flow and the routing layer's "another target"). The frame already forbids the alternative: kit documentation belongs in the kit source, never in an installed copy (`docs.one-owner`, "Classify the target").

**The boundary to draw first.** Design the pack contract in the core, as one governed change, before the first pack is started; every gap found later becomes a core release cycle instead of a pack edit. The kit repository today holds core and software pack together; separating them into two folders is the factoring step. Early on, core releases will be frequent while the contract settles; that is normal and bounded.

## How to proceed, later

1. Finish the software version and run it on real changes; the loop proves itself once before it is generalised.
2. Factor core from domain as a review pass: tag each rule generic or software; keep tool touchpoints inside commands (already the case); reword action text where a role name serves as well as a software noun.
3. Write the pack contract (the list above of what a pack supplies and what it may not do), with the authority-by-surface extension designed once in the core.
4. Pilot one pack, the donor impact report, by mapping the organisation's existing process and standards with the ledger method, on an OpenSpec custom schema.
5. Two repositories eventually (core with the software pack; the impact pack), or one repository with two folders at first; the governance is the same.

Effort estimate for a pack: well under the current conversion, closer to the standards layer being mapped now than to the actions, because the actions and rules are kept. The risk to watch is the opposite of the obvious one: not that generalising is hard, but that the software version quietly hard-codes software nouns and tests into text that should stay generic. Worth one line in `docs/principles.md` when it is next edited.

## Cheap hygiene during the current conversion

- Keep the OpenSpec and Git touchpoints inside commands (preflight, plan readiness, archive rehearsal, apply instructions, show; worktree, integrate, branch cleanup); the actions never name a CLI flag.
- Prefer role words in action and rule text where they lose nothing.
- Note in each rule's Kit source whether it is generic or software-specific (a tag, not a rewrite).

## Related: the OpenSpec skills (same conversation)

The mapping absorbed OpenSpec's workflow skills (explore, propose, new, continue, ff, apply, verify, archive, sync, update) into rules, step text, facts and five commands, and dropped what the design replaces (per-artifact confirmations, skill-to-skill handoffs, change and store selection). What is lost: upstream refinements to the skills' prompts no longer arrive by themselves; custom OpenSpec schemas are effectively unsupported while the actions name the four artifacts; a plain "just use OpenSpec" path outside governance needs the routing layer. Upgrading is bounded: only the five commands know the CLI's contracts, and the ledger gives the upgrade procedure (preflight against the pinned contract; diff the new upstream skills against the old, every sentence of which has a ledger row naming the element to revisit; update the affected commands or rules). OpenSpec still earns its place for the living specs and the delta-then-archive cycle, strict validation of a format we did not have to design, and machine-readable plan state; what it no longer supplies is agent judgment, which it only ever did thinly. Watch for OpenSpec moving workflow logic into the CLI, which would thin the commands and may make some rule text redundant.

## Open questions for the owner, when this is picked up

- Are the standing standards of a domain modelled as OpenSpec specs (with deltas and archive) or as plain documents the pack's commands check?
- Authority by surface: per entry, per section, or per artifact; and does a surface owner's yes also count for the execution approval of work on that surface?
- One repository with two folders, or two repositories, for core and the software pack?
