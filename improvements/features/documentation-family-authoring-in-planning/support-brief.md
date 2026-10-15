# Support brief: re-checked Kit instruction findings and external practice research

This brief has two parts. The first carries forward the still-accurate parts
of the archived
[simplify-cross-kit-instruction-ownership](../../archive/2026-10-15-simplify-cross-kit-instruction-ownership/support-brief.md)
packet. It supports part 6, and informs the Kit overlay in part 1, of
[improvement.md](improvement.md). The second part,
[External practice research](#external-practice-research), records what other
projects do and how it changed the recommendation. Nothing here is current
policy or approved scope.

## Source and re-check

- **Source:** an external read-only Plan Review advisor, returned manually by
  the owner. Findings WR-S1-03 to WR-S1-08 were made against Kit checkpoint
  `36be2cb52ea233d5fc286bd31a3e8a33a58a45b3`. No runtime, live model, Human
  Acceptance or telemetry comparison was performed.
- **Why re-check:** since that checkpoint, `AGENTS.md`, `workflow-rules.md`
  and frame handling changed through `confirm-governed-frame`,
  `retain-qualified-frames-within-workflows`, `clarify-governed-target-identity`,
  `allow-proof-neutral-setup-repairs` and related work. `AGENTS.md` now
  carries short always-on summaries that link to the detailed sections in
  `workflow-rules.md`, plus the complete ordinary footer.
- **Re-checked at:** Kit `7479aa28` on 2026-10-15. Line references are in
  [evidence.md](evidence.md#shared-kit-instructions-repeat-their-owners).
- The Operations standard is `.openspec-kit/standards/operations-and-handoffs.md`.
  There is no `operations.md`.

## Findings

| Finding | Original recommendation | Result | Reason |
|---|---|---|---|
| WR-S1-03 | Delete "Continuation reminder", put a short summary in AGENTS, shorten "Continue or stop", and move the mutation-to-review paragraph to the workflows. | **Narrowed: delete the reminder only.** | The reminder still repeats "Continue or stop". AGENTS already has the summary (`AGENTS.md:50`). The advisor's shorter "Continue or stop" body is stale: the section has since gained the recovery escalation and the Complete / Approval required / Blocked definitions that the footer uses. The mutation-to-review rule is shared by Change Initiate, Change Update and Change Execute, so it belongs in the shared section. |
| WR-S1-04 | Move the mutation declaration to Operations and update every consumer. | **Narrowed: remove repeated placement detail only.** | The declaration already has one owner, eight skills link to it, and AGENTS carries a short summary. Moving it would change eight links without removing a copy. Its opening paragraph restates Git placement owned by Operations and Paseo session placement owned by Harness Workspaces; replace that with links after confirming no unique clause is lost. |
| WR-S1-05 | Replace the footer with a four-line footer and separate handoffs from control return. | **Narrowed: keep one footer owner.** | The four-line footer contradicts the eight-field footer that the later frame-confirmation work kept and wrote into `AGENTS.md`. What still holds is that the ordinary footer, renderer note and placement rule are written out in both `AGENTS.md` and `workflow-rules.md`. Keep them in one place, keep only the whole-response exceptions and question handling in `workflow-rules.md`, and update its two skill consumers. Which file owns the footer is for the change to decide; AGENTS is the likely owner because it is always loaded. |
| WR-S1-06 | Move the owner-waiver rule into AGENTS and delete the workflow-rules section. | **Dropped.** | Superseded. AGENTS now carries a short waiver summary (`AGENTS.md:51`) that points to the full rule, which has one owner. Moving the full rule would lengthen the always-loaded block without removing a copy. |
| WR-S1-07 | Put plain writing in AGENTS, durable writing in Documentation, and the rewrite method only in its skill. | **Holds, narrowed.** | AGENTS already summarizes plain writing (`AGENTS.md:52`), so no new AGENTS text is needed. The rewrite method is now copied in three places: `workflow-rules.md`, `documentation.md` and the skill. Keep the method only in the skill. `workflow-rules.md` keeps the general plain-writing rule and its trigger; `documentation.md` keeps durable-writing requirements and its trigger. |
| WR-S1-08 | Delete "Use shared standards" and add resource routing to AGENTS. | **Narrowed: delete the list only.** | The list is incomplete (four standards missing) and no document links to it. Skills already link the standards they need at the step that uses them, so no AGENTS routing is needed. |

The verbatim drafts in the archived support brief are kept for history. Do not
apply them as written: the WR-S1-03 body, the WR-S1-05 footer and the
eventual AGENTS block conflict with the current instructions.

## Migration order

These principles from the original brief still apply:

1. Confirm the owner already holds the complete rule, or create it first.
2. Update every consumer of a removed section or anchor.
3. Then delete the copy. Leave no forwarding shells.
4. If a section contains a unique live clause, move that clause intact to its
   proper owner. Do not keep a whole obsolete section for one clause.
5. Root `AGENTS.md` and `.openspec-kit/templates/agents-block.md` stay one
   synchronized managed instruction, not two owners.
6. Do not rename `workflow-rules.md` merely because it becomes shorter.

## Proof checks when adopted

- Managed root block and template remain identical.
- Every consumer of a removed anchor is updated, including
  `#handoff-and-final-footer` and `#clear-communication`.
- The rewrite method appears only in the rewrite skill; each trigger remains
  with its workflow.
- Exactly one complete ordinary footer exists; the whole-response exceptions
  stay footer-free.
- No unique condition is lost from a deleted section: waived versus passed,
  READ-ONLY permits no mutation, the declaration grants no authority, and
  control-return reasons stay intact.
- Distribution and source integrity checks pass.

No rule engine, response harness, standards registry or model evaluation is
needed.

## Reconsideration conditions

- Re-check each retained finding against current source when the change is
  planned; drop any that later work has resolved.
- Reopen a dropped finding only if later work reintroduces the copy it
  targeted.

## External practice research

### Method and limits

- **When and how:** a separate read-only research session on 2026-10-15
  searched public sources with public terms only. The capture agent then
  checked the four quotations that changed the recommendation most (S1, S10,
  S11, S17) against the live pages.
- **Evidence strength:** most sources are documented practice or vendor
  guidance. Three are measured studies (S15 to S17), on tasks that differ
  from OSGK's governed workflows. No source tested these rules in a governed
  multi-agent kit.
- **Not verified:** the "Every Page is Page One" topic-characteristics page
  could not be fetched, so its stand-alone-page claims are not used. Good
  Docs Project, Microsoft Learn, minimalist documentation, RFC processes,
  CODEOWNERS and semantic duplicate detectors were not checked in depth.
- Living pages are dated by access date (2026-10-15) where no publication
  date was shown.

### Findings and decisions

| Area | What practice shows | Decision for OSGK | Changed part |
|---|---|---|---|
| Documentation families | Define audience, scope and page purpose (S2, S4). Pages may mix topic types (S3). Diátaxis "discourages planning and top-down workflows" (S1). | **Adapt.** Plan the smallest complete set of affected documents, not the whole documentation set; the Documentation standard already says this. No mandatory taxonomy, inventory or size cap. | 2 |
| One source and references | Link to a common guide instead of writing another (S5). Single source of truth "does not mean that content cannot be duplicated" (S3). DITA content references show one source in many places (S8). Task pages keep local prerequisites and link the background (S4). | **Adapt.** One maintained source for each reusable piece of content. Summaries and deliberate copies are allowed when they help the reader, name their source and change with it. No DITA or new build pipeline. | 1, 5 |
| Progressive disclosure | Show frequently needed information up front, with links that set clear expectations (S12). Agent Skills loads metadata, then the skill, then resources, with references one level deep (S9). | **Adopt the layering.** Mandatory rules are not optional detail: a condition needed before acting stays at the point of use. | 1 |
| Links and loading in agent tools | Cursor: referenced file contents "are not inlined into the prompt" (S10). Claude Code: imports "don't reduce its context cost", and contradictory instructions may be picked "arbitrarily" (S11). Codex caps combined instruction size (S13). Copilot scopes instructions by path (S14). | **Adopt in the Kit overlay.** For agents, a link is not loaded context. At a mandatory reference, name the trigger, the destination and what to learn; stop if it cannot be read. Place instructions by each tool's loading rules. | 1, 4 |
| Instruction length and compliance | Relevant information in the middle of long contexts is used less well (S15). Constraint-following can be benchmarked but has no safe universal count (S16). AGENTS.md files "do not generally improve task success" and add over 20% cost, though agents follow them (S17). Prefer "the smallest set of high-signal tokens" (S18). | **Adapt.** Remove copies and keep instructions scoped, but treat shorter instructions as a hypothesis to test on real tasks. | 6, proof |
| Planning documentation first | "Write your Readme first", but avoid "lengthy or overprecise specification" (S6). Draft user guides before development with a feedback loop (S7). Implemented design docs become archives, not "half-correct docs" (S5). | **Change.** Draft settled wording in planning; plan structure and mark provisional content where implementation facts are unknown. The delivered document becomes the live source. | 3 |
| Checks and enforcement | GitLab runs Vale, markdownlint and link checks (S19). Vale checks style, not correctness (S24). Promptfoo offers exact-string and rubric checks (S21). Combine metrics with human judgment (S20). | **Adapt.** Mechanical checks for links, anchors and generated copies only. Judge ownership and thinness with scenarios that include cases that must pass. No new linter or detector. | 5 |
| Keeping documentation healthy | Change documentation in the same change as the code; trim gradually (S5). Review instruction files for conflicts periodically (S11). | **Adapt.** Change-triggered updates first; an occasional owner-requested audit when a real problem appears. No scheduled sweep or freshness metadata. | 7 |
| Humans versus agents | Human and agent guidance share ownership, audience fit and local prerequisites. Agent tools add activation, loading and precedence rules that differ by tool (S9 to S14, S23, S25). | **Confirm.** One set of shared principles plus an agent-instruction overlay. | 1 |

### Effect on the recommendation

| Part | Result | Change |
|---|---|---|
| 1. Shared principles and Kit overlay | Changed | "One home" became "one maintained source" for each reusable piece of content; summaries and copies allowed with conditions. The overlay applies thin references to agents (a link is not loaded context) and adds precedence. |
| 2. Plan the family first | Changed | Bounded to the smallest complete set of affected documents, which the existing standard already requires. The part narrows to two additions: a target outline and a fit check for added content. |
| 3. Planning writes full wording | Changed | Threshold: draft settled wording; mark provisional content; execution verifies against behavior. Universal full drafting rejected. |
| 4. Placement rules | Changed | "Agent instructions only in skills and standards" widened to wherever supported tools load them. |
| 5. Enforcement | Changed | "Tests reject copied text" rejected as a general rule; replaced by four scenarios, two of which must pass. |
| 6. Kit shared instructions | Confirmed | Findings treated as candidates to re-check; added proof that permission stops and control return still work. |
| 7. `osgk-manage-documentation` | Changed | Left to the change: retire only if no distinct owner-invoked audit use exists. |

### Questions only the change can settle by trial

1. Which documentation changes benefit from full planning drafts, and how
   much reconciliation work do they add?
2. Can an execution agent find and apply a decisive exception in a linked
   source without copying the procedure locally?
3. Do shorter shared instructions keep permission stops and control-return
   behavior on every supported harness?
4. Can review tell an unjustified copy from a useful local safety reminder
   without too many false failures?
5. Does planning the affected documents improve a mixed-audience document,
   such as the Dagster operations guide, without adding much process?
6. Does `osgk-manage-documentation` have a real owner-invoked use?

## Sources

All accessed 2026-10-15. "Undated" means no publication date was shown.

| ID | Source | Date | Used for |
|---|---|---|---|
| S1 | Diátaxis, [Diátaxis as a guide to work](https://diataxis.fr/how-to-use-diataxis/) | Undated | Counter-evidence to top-down planning |
| S2 | Google, [Technical Writing: Documents](https://developers.google.com/tech-writing/one/documents) | Updated 2025-07-07 | Audience, scope, outlines |
| S3 | GitLab, [Documentation Style Guide](https://docs.gitlab.com/development/documentation/styleguide/) | Undated | Single source of truth allows duplication; mixed topic types |
| S4 | Kubernetes, [Page content types](https://kubernetes.io/docs/contribute/style/page-content-types/) | Undated | Task/concept separation; local prerequisites |
| S5 | Google, [Documentation Best Practices](https://google.github.io/styleguide/docguide/best_practices.html) | Undated | Link instead of duplicating; same-change updates; design docs as archives |
| S6 | Tom Preston-Werner, [Readme Driven Development](https://tom.preston-werner.com/2010/08/23/readme-driven-development.html) | 2010-08-23 | Early drafting and its limits (opinion) |
| S7 | AWS, [DevOps Guidance OA.TI.6](https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/oa.ti.6-prioritize-customer-needs-to-deliver-optimal-business-outcomes.html) | Undated | Working-backwards drafts with feedback |
| S8 | OASIS, [DITA 1.1 content inclusion (conref)](https://docs.oasis-open.org/dita/v1.1/CS01/archspec/conref.html) | DITA 1.1 CS01 | Source versus presentation |
| S9 | [Agent Skills specification](https://agentskills.io/specification) | Undated | Staged loading; shallow references |
| S10 | Cursor, [Rules](https://cursor.com/docs/context/rules) | Undated | Referenced files are not inlined |
| S11 | Anthropic, [How Claude remembers your project](https://code.claude.com/docs/en/memory) | Undated | Imports keep their context cost; contradictions |
| S12 | Nielsen Norman Group, [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) | Undated | Essentials up front; clear link labels |
| S13 | OpenAI, [Custom instructions with AGENTS.md](https://developers.openai.com/codex/guides/agents-md) | Undated | Instruction chain and size cap |
| S14 | GitHub, [Repository custom instructions for Copilot](https://docs.github.com/en/copilot/customizing-copilot/adding-repository-custom-instructions-for-github-copilot) | Undated | Path-specific instructions |
| S15 | Liu et al., [Lost in the Middle](https://arxiv.org/abs/2307.03172) | v3, 2023-11-20 | Position sensitivity (measured) |
| S16 | Jiang et al., [FollowBench](https://arxiv.org/abs/2310.20410) | v3, 2024-06-05 | Constraint-following benchmark (measured) |
| S17 | Gloaguen et al., [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988) | v3, 2026-09-29 | Context files and task success (measured preprint) |
| S18 | Anthropic, [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | Undated | Smallest high-signal context |
| S19 | GitLab, [Documentation testing](https://docs.gitlab.com/development/documentation/testing/) | Undated | Scope of documentation CI |
| S20 | OpenAI, [Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | Undated | Task-specific evals with human judgment |
| S21 | Promptfoo, [Assertions and metrics](https://www.promptfoo.dev/docs/configuration/expected-outputs/) | Undated | Literal versus rubric checks |
| S22 | XML Press, [Every Page is Page One](https://xmlpress.net/publications/eppo/) | Undated | Lead only; claims not used |
| S23 | Aider, [Specifying coding conventions](https://aider.chat/docs/usage/conventions.html) | Undated | Explicitly loaded conventions (anecdotal) |
| S24 | Vale, [Documentation](https://vale.sh/docs); lychee, [link checker](https://lychee.cli.rs/) | Undated | Limits of prose linting and link checks |
| S25 | Cline, [Rules](https://docs.cline.bot/customization/cline-rules); Windsurf, [Memories and rules](https://docs.windsurf.com/windsurf/cascade/memories) | Undated | Scoped, activated instruction practice |
