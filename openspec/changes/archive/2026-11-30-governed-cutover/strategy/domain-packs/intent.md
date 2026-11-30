<!-- Draft (change governed-cutover, task 7.1, 2026-11-30), on openspec-kit2/templates/idea/intent.md; left at its intent. Not yet a record: after the owner approves it (task 7.5) and after cutover, v2's own commands write it to the `ideas` branch (design D8); the fields marked "set when written" are filled then. Sources: improvements/archive/2026-11-30-domain-packs/improvement.md and disposition.md; openspec/changes/governed-cutover/proposal.md (packet scan); roadmaps/action-framework-conversion/roadmap.md (the cutover line, "Also after cutover"). -->

version: 1
kind: intent
record: idea
idea: domain-packs
action: idea.intent
route: left for now
date: set when written (drafted 2026-11-30)
session: set when written
source: the packet `domain-packs`, archived at `improvements/archive/2026-11-30-domain-packs/`
purpose: keep the packet as a v2 idea at its intent
authority: owner, 2026-11-30: kept the packet (every packet cut except domain-packs, guard-bulk-rewrite-commands and optimize-harness-context-compaction); the confirmed meaning of change `governed-cutover`, "Appprve"
base: set when written (drafted at d20d4ff7b)
summary: Let OSGK govern a project in its own domain, such as dagster-etl's data processing and reporting or a complex donor impact report, through a domain pack that binds its own artifacts, standards, verification and profiles to the action framework's core and never edits the kit. Concerns the action framework's core (actions worded by role, generic and software rules), a pack contract including authority by surface, and one pilot pack, dagster-etl's. Design may start after cutover; the build follows the action framework's planning and execution step (O2). Left at its intent.

## Objective
The owner wants to use OSGK to govern projects whose result is not software. An example is a complex donor impact report, which runs through the same loop: objective, research, meaning, plan, tasks, execution and verification, with many rounds of stakeholder review. Once the action framework's software version has run on real changes, OSGK adapts to another domain through a domain pack, and the pack needs no edits to the kit. A pack may also adapt the framework's parts for its domain: its own cards, tooling, and session and routing rules, which dagster-etl needs (owner, 2026-11-30: "Domain packs is exactly this situation"; dagster-etl is "applying that to an ETL domain, data reporting and data manipulation"). It is for the owner and for anyone governing domain work with OSGK.

## Boundaries
Out: any edit to the kit by a pack. A pack adds and binds; it never redefines a core rule or action. No organisation is named; the donor impact report is a generic example.

Constraint: research and the contract's design may start after the action framework's cutover; the contract and the pilot are built after the action framework's planning and execution step (O2), so the pack binds to settled cards and commands.

Assumption: the packet's assessment is the agent's, not accepted design. No pack has been built or tried, and effort and fit are estimates.

## Definition of done
1. Done 1 (must-have): the core is factored from the software domain: each rule is tagged generic or software, and action text uses role words where a role word serves as well as a software noun — observed by: check
2. Done 2 (must-have): a pack contract, written as one governed kit change before any pack starts, says what a pack supplies and may not do, including its own cards, tooling, and session and routing rules, and includes authority by surface (a stakeholder's approval counts as the owner's for the parts they own) — observed by: owner
3. Done 3 (must-have): the checker enforces that a pack's ids resolve and that it redeclares no core id — observed by: check
4. Done 4 (must-have): one pilot pack, dagster-etl's data processing and reporting domain, maps that project's process, standards, controller and routing with the ledger method, and dagster-etl's next governed work runs on v2 through it. The donor impact report (for which the packet suggests a custom OpenSpec schema) is a later pack — observed by: owner

## Measures of success
1. Success 1: OSGK governs one non-software project with the same authority, review and correction discipline, without forking the kit — confirmed: in real use

## Open questions
1. Question 1: are a domain's standing standards OpenSpec specs, with deltas and archive, or plain documents that the pack's commands check? — now
2. Question 2: is authority by surface set per entry, per section or per artifact, and does a surface owner's yes also count as execution approval for work on that surface? — now
3. Question 3: should the core and the software pack live in one repository with two folders, or in two repositories? — now

## Evidence at hand
The archived packet, `improvements/archive/2026-11-30-domain-packs/improvement.md`, from `docs/domain-packs.md` in the `osgk-design` workspace at tag `osgk-design-final` (commit `88b464a`): what transfers unchanged, what transfers with substitution, the authority-by-surface extension, the core-plus-pack shape and the main risk (software nouns hard-coded into text that should stay generic).

The ledger method that Done 4 names is the conversion's mapping method: "Conversion maps every element that informs or drives agent behaviour to exactly one element of the action schema." It is kept in `roadmaps/archive/2026-11-30-action-framework-conversion/conversion-process.md` and `mapping-brief.md`, with its checkers in that folder's `workspace/bin/`.

## Owner answers
none

## Self-check
Checked: the list "A sound objective".
- (a) The outcome and audience are stated.
- (b) Boundaries, the constraint and the assumption are stated.
- (c) Each done item is observable, with its observer, and marked must-have. They follow steps 2 to 4 of the packet's recommended order; step 1 is the constraint in Boundaries.
- (d) The smallest complete objective: one contract and one pilot.
- (e) Overlap: it builds on the core that the action-framework idea delivers, and starts after it. None with the other two ideas.
- (f) The evidence and its limits are stated.
- (g) The open questions are the packet's three questions for the owner. The packet's suggestion of a custom OpenSpec schema for the pilot is in the evidence, not decided here.
- (h) Readable without the kit, apart from "ledger method", which the packet names.

Uncertain: whether the owner wants all four done items in one idea. The packet gives them as an order, not as the owner's list.

Differs from the approval: not yet approved. The owner approves this draft at task 7.5.
