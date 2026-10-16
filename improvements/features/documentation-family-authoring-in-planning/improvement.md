# Plan documentation families, draft settled wording in planning, and enforce one maintained source for each piece of content

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Plan documentation families, draft settled wording in planning, and enforce one maintained source for each piece of content
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active
- **Capture date:** 2026-10-15; consolidated and researched 2026-10-15
- **Inspected checkpoints:** Kit `7479aa28`; Dagster ETL `57f41fde`
- **Consolidates:** [prevent-thin-consumer-false-passes](../../archive/2026-10-15-prevent-thin-consumer-false-passes/improvement.md) and [simplify-cross-kit-instruction-ownership](../../archive/2026-10-15-simplify-cross-kit-instruction-ownership/improvement.md)

## Observation and desired outcome

OSGK is moving toward a model where planning agents do the reasoning and
judgment, and execution agents do bounded work. Writing does not fit that
model yet. The execution agent often decides how documentation is structured
and worded, and the results are poor:

- agents add new material to the end of existing documents instead of
  reorganizing them around a clear structure;
- agents do not treat related documents as one family, with each document
  owning a defined audience and topic;
- user and operator documents collect internal agent narrative;
- a plan can give a rule one home, yet delivery copies the rule into the
  documents that use it, and tests and review still pass; and
- OSGK's own shared instructions repeat the same rules in several places,
  which makes them hard to follow.

The owner should not have to read every document line by line to get good
results.

The desired outcome is one coherent arrangement:

1. Planning, not execution, decides documentation structure and writes the
   wording that carries a decision. Execution checks the draft against
   actual behavior and applies it.
2. Planning first looks at the affected documents as a family: which audience
   and task each one serves, where each piece of content lives, how readers
   move between them, and the target outline where the structure changes.
3. Each reusable piece of content, such as a fact, definition, procedure,
   rule, decision or example, has one maintained source. Other documents
   refer to it with a thin reference: a link, plus only the context the reader
   needs at that point. That context is either how the content applies there
   or a short summary of what matters there, and it always includes any
   condition the reader must know before acting. This is progressive disclosure: the reader
   gets what they need where they are, and the link leads to the complete
   version.
4. Delivery and review enforce this. Execution checks each referring document
   against the treatment the plan chose for it. Review compares the delivered
   result with the Documentation Plan. Tests protect links and local
   conditions but never require copied text.
5. One set of documentation principles applies everywhere, to hosted-project
   documents and Kit instructions alike. A Kit-specific overlay explains how
   those principles apply to the Kit and adds the rules that only agent
   instructions need.
6. OSGK's own shared instructions follow the same principles.

## Current understanding and evidence

Local evidence, with line references, is in [evidence.md](evidence.md). The
re-check of the earlier external instruction findings and the external
best-practice research are in [support-brief.md](support-brief.md).

### Local evidence

- **Full drafts are only required of external advisors.** The External
  Advisory standard and Change Initiate's advisor task ask for complete drafts.
  The general Documentation Plan rule says "Do not prewrite the documentation".
  The rules that preserve drafts through delivery apply only after a draft
  exists. An agent running Change Initiate locally is not required to produce
  drafts.
- **Writing quality depends on one same-context pass.** Fresh Reader was
  retired on 2026-09-08 and replaced by `osgk-same-context-rewrite`. By its
  own text, that skill does not decide placement, navigation, canonical
  ownership or completeness. It cannot stop content being appended to the
  wrong document.
- **Documents grow by appending.** In Dagster ETL,
  `docs/managed-runtime-operations.md` grew from 305 to 1,635 lines between
  2026-09-01 and 2026-10-15. It mixes developer, staff, operator,
  internal-helper and commissioning content, and covers developer testing in
  two places. Kit `osgk-change-initiate/SKILL.md` grew from 246 to 474 lines
  over the same period.
- **The one-home rule exists but is not enforced.** In change
  `make-first-plans-review-ready`, the reviewed Documentation Plan put the
  complete-plan rule in `planning-and-exploration.md` and told Change Initiate
  and Plan Review to keep only short links and their local steps. Delivery
  copied the rule into both skills and passed. The focused test checked that
  the links existed. Another test required the copied phrases. Change Review
  did not catch the mismatch, although its procedure already required
  comparing delivered documentation with the Documentation Plan. The owner
  found the copies afterwards.
- **What has changed since then.** The Testing standard has since limited
  exact-text tests to machine-consumed tokens (2026-09-10), and the Item 5C
  tests no longer exist. The Change Review requirement to compare delivered
  documentation with its plan already existed before the failure. Two gaps
  remain:
  - Change Execute's documentation step runs the rewrite and the
    Documentation requirements. It does not check each referring document
    against the treatment the plan chose for it.
  - No rule says how a test of a source-and-reference relationship should
    treat copied text.
- **The general principles exist but are not organized as a base layer.**
  The distributed Documentation standard already keeps reusable knowledge
  with one owner. It asks planning to inspect the smallest complete set of
  related documents, and its Documentation Plan records audience, owner and
  consumer treatment. It lists the treatments a referring document may use,
  including a link, local action and consequence, or an audience-specific
  summary. What it lacks is a target outline and a check that added content
  fits the receiving document. But it mixes those
  general principles with Kit-specific rules about CLI instructions, facts
  and wrappers that hosted projects do not need. It applies progressive
  disclosure to organizing a single document, not to how one document refers
  to another. It does not say that Kit instructions are subject to the same
  principles as any other documentation.
- **Kit shared instructions repeat their owners.** In `workflow-rules.md`:
  - a "Continuation reminder" repeats "Continue or stop";
  - the rewrite method appears in `workflow-rules.md`, `documentation.md` and
    the rewrite skill;
  - the ordinary footer is written out in full in both `AGENTS.md` and
    `workflow-rules.md`; and
  - a "Use shared standards" list is incomplete and no document links to it.
- **`osgk-manage-documentation` shows no recent use.** It is a standalone,
  mostly read-only assessment outside the lifecycle, so it is not on the path
  where documents actually change. No recent Kit commit names it, but that is
  a weak usage signal, not proof that it has no value.
- **Harness Workspaces is hard to maintain.** At owner Human Acceptance 1 of
  change `configurable-recoverable-session-handoffs`, the owner found
  `.openspec-kit/standards/harness-workspaces.md` (about 3,600 words) hard to
  maintain:
  - about 1,100 words restate internals that `paseo-workspace.mjs` and
    `session-handoff.mjs` already enforce, such as the provisioning route
    table, launch verification, bounded launch recovery and the launch
    command and packet template;
  - its "Offered direct launch" paragraph repeats the managed AGENTS block
    almost word for word;
  - two sections have no inbound links; and
  - no section says which spec requirement it puts into practice.

  This is one example of the general problem, not the whole scope. Details
  are in [evidence.md](evidence.md#harness-workspaces-maintainability).

Limitations: the growth figures are line counts, not quality measurements.
The judgment that the content is poorly organized comes from owner experience
and inspection of section structure. The copied-rule failure was reproduced
once; its frequency elsewhere is unknown.

### What other projects do

The research covered documentation frameworks, single-sourcing, progressive
disclosure, agent-instruction systems, planning documents and documentation
checks. Sources and decisions are in the
[support brief](support-brief.md#external-practice-research). Most sources are
documented practice or vendor guidance, not measured outcomes. The main
findings:

- **Planning a family works when it is bounded.** Google's technical-writing
  course and Kubernetes' content types support defining audience, scope and
  page purpose. Diátaxis explicitly discourages top-down planning in favor of
  small iterations. So plan the documents a change actually affects, not the
  whole documentation set.
- **Full drafts at planning time have support, but not for everything.**
  README-driven development and AWS's working-backwards guidance support
  drafting user-facing text early. README-driven development itself warns
  against "lengthy or overprecise specification". No source supports
  freezing every document before implementation.
- **One maintained source matters more than one visible copy.** Google says
  to link to a common guide rather than write your own. GitLab's
  single-source-of-truth rule explicitly allows duplicated content. DITA's
  content references separate the editable source from where it is shown. So
  the principle is "one source that is maintained", not "the text appears
  once".
- **For agents, a link does not load the content.** Cursor documents that
  referenced files "are not inlined into the prompt" and says to put anything
  that must always be in context in the rule itself. Claude Code says its
  imports "don't reduce its context cost". This is the agent form of a
  general point: a thin reference must keep, at the point of use, any
  condition the reader needs before acting.
- **Shorter instructions are not proven to be better.** A 2026 study of
  AGENTS.md files found they did not generally improve task success and
  raised cost by over 20%, although agents followed them well. Instruction
  changes need to be tried on real tasks, not judged by length.
- **Mechanical checks only prove mechanical things.** Link checkers, Vale and
  markdownlint check links and style. They cannot tell whether a rule has one
  source or whether a reference kept what the reader needs. Phrase-presence
  and phrase-absence tests have the same limit.
- **Shared principles fit both humans and agents; the mechanics differ.**
  Human guidance and agent systems agree on clear ownership, audience fit and
  local prerequisites. Agent systems add loading, activation and precedence
  rules, and each tool handles these differently.

## Exploration, ideas, and options

- **Add only the drafting duty.** Closes the External Advisory gap but not
  appending or mixed audiences, because a planner can still draft an append.
- **Add only enforcement.** Catches copied rules but not poor structure,
  because nothing plans the family.
- **Strengthen the same-context rewrite.** It cannot judge structure across a
  family from inside the passages it is given, and it shares the producing
  agent's blind spots.
- **Add an isolated reviewer for documentation.** Earlier evidence showed low
  recall and many false positives when the reader received only the target
  passages. It would also add a new reviewer role. Not recommended.
- **Write a large style guide, prose linter or duplication detector.** Adds
  maintenance burden without addressing structure or ownership, and the
  research found no check that detects semantic copies reliably.
- **Require full drafts of every material document.** Rejected after
  research: drafts written before implementation facts are known go stale or
  block discoveries. Use a threshold instead (part 3).
- **Reduce every referring document to a bare link.** Rejected after
  research: a link does not load the content, so a bare link can drop a
  condition the reader needs before acting.
- **Plan the whole documentation set up front.** Rejected after research:
  Diátaxis and GitLab practice argue against top-down master plans. Plan the
  affected documents only (part 2).
- **Write separate rule sets for hosted projects and for the Kit.** Keeps Kit
  internals out of project rules, but the two sets would drift, and the Kit
  would not be held to the principles it distributes. Not recommended; use
  one set of principles with a Kit overlay instead.
- **Adopt every earlier external instruction finding as written.** Several
  have been overtaken by later changes; see the support brief.
- **Combine planning, one maintained source per piece of content, and
  enforcement into one outcome** (recommended below). Each part closes a gap the others leave
  open, and all of them extend rules that already exist.

## Recommendation and likely value

1. **One set of principles, with a Kit overlay.**
   - *Shared documentation principles* are general, distributed, and apply to
     every document, including Kit instructions:
     - each document serves a defined audience and task;
     - each reusable piece of content (a fact, definition, procedure, rule,
       decision or example) has one maintained source;
     - other documents use thin references: a link, plus only the justified
       context for that place, such as how the content applies there or a
       short summary of what matters there (progressive disclosure). Any
       condition the reader must know before acting stays at the point of
       use;
     - link text says what the destination provides;
     - a summary or deliberate copy is allowed when it helps the reader act,
       names its source, and is updated in the same change as the source;
     - restructure instead of appending when new content does not fit the
       document's outline; and
     - draft settled wording in planning (part 3).
   - *The Kit overlay* applies the same principles to OSGK and adds rules that
     only agent instructions need:
     - which content belongs in AGENTS, skills, standards and generated CLI
       instructions, based on when each is loaded;
     - how the thin-reference principle applies to agents: a link is not
       loaded context. At a mandatory reference, name when to follow it,
       where it goes and what must be learned there, and stop the dependent
       action if the destination cannot be read;
     - how agent instructions are written, rendered and organized, including
       stating facts, rules and stops at the step that uses them, and making
       precedence explicit; and
     - not scripting judgment the agent should make; and
     - not restating what a helper already enforces. Helper internals belong
       in a maintainer reference, not in the agent-facing rules.
   - A candidate for the overlay, for the change to decide: each section of a
     Kit standard leads with its "when X, the agent shall Y" rules and cites
     the spec requirements it puts into practice.
   - The overlay adds to the principles and never contradicts them. The
     change decides where the overlay lives and whether it is distributed.
2. **Planning looks at the affected family first.** Most of this already
   exists. The Documentation standard asks planning to inspect the smallest
   complete set of related documents and widen it only on evidence, and the
   Documentation Plan already records each affected element's audience and
   need, canonical owner, consumer treatment, and whether content is added,
   moved, split or summarized. Add the two missing pieces:
   - a target outline for each document whose structure changes; and
   - a fit check before content is added: does it fit the receiving
     document's outline and audience, or should the document be
     restructured or the content placed elsewhere? Appending is fine when
     the content fits.
3. **Planning writes the settled wording.** Replace "Do not prewrite the
   documentation" with a threshold rule:
   - draft complete sections when the wording or organization settles a
     policy, an interface promise, a multi-actor procedure or a major
     restructuring, and the facts are known;
   - where the content depends on what implementation discovers, plan the
     structure, constraints and open questions, and mark the content as
     provisional; and
   - for mixed cases, draft the settled sections and mark the provisional
     ones.

   Execution checks commands and examples against actual behavior, may make
   editorial adjustments, and sends any change of meaning through the
   existing Change Update and Plan Review path. The planned draft is the
   baseline; the delivered document becomes the live source.
4. **Add concrete placement rules.**
   - No agent process narration, lifecycle narrative or delivery history in
     user or operator documents. Keep agent-related behavior there only when
     users need to understand it.
   - Put agent instructions where the supported harnesses discover and load
     them, with one maintained source and a clear audience. This is wider
     than skills and standards: AGENTS.md and generated instructions are also
     valid places.
5. **Enforce one source and thin references in delivery and review.**
   - Change Execute checks each referring document against the treatment the
     plan chose for it before claiming documentation work complete, using the
     existing deletion challenge in the Documentation standard.
   - The Testing standard states that a test of a source-and-reference
     relationship protects the link and the justified local context, and
     must not require copied text. Do not add a general rule that tests must
     reject copied text: phrase-absence tests can reject an allowed summary
     and miss a paraphrase. A narrow absence check is acceptable only for a
     stable generated fragment.
   - Change Review's procedure names the source-and-reference comparison it
     already owns, so a checked task, a present link or a passing test is not
     taken as proof.
   - Add a small set of scenarios to existing verification, based on Item 5C.
     Each scenario judges the delivered documents and decisions, not matching
     prose:
     1. a correct link plus a duplicated procedure fails;
     2. a thin link that drops a safety condition fails;
     3. a justified local summary passes; and
     4. a required synchronized copy passes.
6. **Apply the principles to Kit shared instructions.** This is the first
   real use of the principles and the overlay. Treat the retained findings as
   candidates to re-check when the change is planned:
   - delete the "Continuation reminder" section;
   - delete the "Use shared standards" list;
   - keep the rewrite method only in `osgk-same-context-rewrite`, leaving the
     general plain-writing rule and each trigger with its current owner;
   - keep the ordinary footer in one place, with `workflow-rules.md` keeping
     only the whole-response exceptions and question handling; and
   - replace placement detail in "Declare the complete state before mutation"
     with links to the Operations and Harness Workspaces rules that own it;
     and
   - reorganize `harness-workspaces.md` by purpose in lifecycle order: where
     work belongs, getting a workspace, choosing a model, moving to a new
     session, after completion, and a maintainer reference. Each section
     leads with its rules and cites its source requirements. Helper
     internals move to the reference section or a maintainer document, and
     "Offered direct launch" keeps one maintained source shared with the
     managed AGENTS block.

   Keep every unique condition, update every inbound anchor, and keep the
   managed AGENTS block and its template identical.
7. **Settle `osgk-manage-documentation`.** Planning must not depend on a
   separate sweep. The change decides whether the skill has a distinct,
   owner-invoked use, such as a bounded audit after confusion, conflicting
   rules or a large restructuring. Retire it only if that use is redundant;
   otherwise narrow it to that audit.

### How it would be implemented

This map is advisory. The change decides exact placement, such as whether the
overlay is a section of the Documentation standard or a separate file. Every
row changes an existing standard, skill step or test; none adds a tool, role
or lifecycle stage. Line references are at Kit `7479aa28`.

| Part | Mechanism (existing owner) | Applied at | Caught by |
|---|---|---|---|
| 1. Principles and overlay | Split `documentation.md` into shared principles and a Kit overlay. The current "Write agent instructions around decisions" section (`:158`) becomes the core of the overlay. | Every documentation task | Plan Review; Change Review |
| 2. Family planning | Add to "Record the Documentation Plan" (`:210`): a target outline where structure changes, and the fit check for added content. The existing fields and "Inspect the related-document set" (`:239`) stay as they are. | Change Initiate, "Create the OpenSpec plan" | Plan Review's Documentation Plan step (`osgk-plan-review/SKILL.md:272`) |
| 3. Drafting threshold | Replace "Do not prewrite the documentation" with the threshold rule, and make drafting a local Change Initiate duty, not only an advisor one. | Change Initiate | Plan Review checks that drafts exist where the threshold applies |
| 3. Draft to delivery | Existing "Preserve substantial drafts through delivery" (`documentation.md:198`); a change of meaning goes through Change Update. | Change Execute | Change Review |
| 5. Consumer check | Add to Change Execute step 7 (`osgk-change-execute/SKILL.md:245`): compare each referring document with its planned treatment, using the deletion challenge. | Change Execute | Change Review |
| 5. Test rule | Add to "Keep fixtures and exact-text checks focused" (`testing-and-evidence.md:144`): relationship tests protect links and local conditions and never require copied text. | Test writing in Change Execute | Plan Review; Change Review |
| 5. Review comparison | Name the source-and-reference comparison in Change Review (`osgk-change-review/SKILL.md:233`); the spec already requires it (`change-review/spec.md:496`). | Change Review | Regression scenarios |
| 5. Regression scenarios | Add the four scenarios to the existing Change Review spec and tests. | Verification | Test suite |
| 6. Kit cleanup | A delivery increment that applies the principles to `workflow-rules.md` and its referring documents. | Change Execute | Proof checks in the support brief |
| 7. Manage-documentation | Retire the skill, or narrow it to an owner-invoked audit. | Decided in the change | — |

Likely value: better documentation without line-by-line owner review; less
complex writing left to execution agents; fewer copies that drift; one set of
principles for hosted projects and the Kit, with Kit internals kept out of
project rules; and shared Kit instructions that are easier to follow. These
benefits are expected, not proven; the later change should test them.

### Minimum sufficiency

- **Smallest complete baseline:** add the drafting threshold (part 3) and the
  delivery and test enforcement (part 5). This closes the drafting gap and
  the copied-rule false pass.
- **Retained beyond the baseline:**
  - parts 1, 2 and 4, because the baseline still lets a planner draft an
    append or mix audiences, and part 1 gives the Kit and hosted projects one
    set of principles instead of two that drift;
  - part 6, because Kit's own instructions are the clearest current example
    of copied rules and the cheapest place to prove the principles; and
  - part 7, because a skill that overlaps the new planning duty leaves two
    owners unless its purpose is settled.
- **Removed or routed:**
  - the isolated family-level reviewer pilot and narrowing the rewrite to
    chat (from the original packet);
  - separate Kit and project rule sets (replaced by one set of principles
    with an overlay);
  - a duplication detector, registry, checklist artifact or new lifecycle
    stage (from the thin-consumer packet);
  - a general rule that tests reject copied text (from the thin-consumer
    packet; replaced by part 5's scenarios);
  - universal full drafting, bare-link thinness and whole-set planning
    (after research); and
  - three of the six external findings, wholly or in part (see the support
    brief).
- **No new framework, tool or reviewer role.** Every part extends an existing
  standard, skill step or test rule. The research found no tool whose
  maintenance cost is justified by a demonstrated gap.

Suggested proof for a later change:

- re-plan one recent Dagster documentation change under the new rules and
  compare its structure and size with the delivered result;
- run the four scenarios in part 5, including the two that must pass;
- give an execution agent a task whose decisive exception sits only in a
  linked source, and check that it finds and applies the exception;
- after part 6, confirm the shortened shared instructions still produce
  correct permission stops and control-return behavior on the supported
  harnesses;
- show `workflow-rules.md` and its referring documents after part 6, with
  every removed anchor's references updated; and
- for `harness-workspaces.md`, compare before and after: every requirement it
  puts into practice still has a home, and every live inbound anchor
  (`rg 'harness-workspaces.md#'`) still resolves.

Judge the results by outcomes, missed conditions and effort, not by fewer
lines or more passing assertions.

## Related proposals and roadmap fit

- **Roadmap `openspec-and-governed-workflows`, Item 4 "Plan the smallest
  useful change with executable increments":** the closest strategic fit. It
  changes planning instructions and its boundaries already name "minimal
  canonical instruction changes and thin consumers". The roadmap lists Item 4
  as Proposed, while the change `plan-small-verifiable-changes` was archived
  on 2026-10-14. A later Roadmap Develop should decide whether this packet
  joins Item 4, becomes a sibling item, or proceeds as a standalone change.
  Capture creates no roadmap link.
- **Consolidated packets:** `prevent-thin-consumer-false-passes` supplies the
  enforcement half. `simplify-cross-kit-instruction-ownership` supplies part 6
  and informs the Kit overlay in part 1. Both are archived intact with a
  disposition pointing here.
- **Archived `evaluated-writing-quality` and the changes
  `make-fresh-reader-conditional` and
  `replace-writing-evaluation-with-same-context-rewrite`:** prior history; the
  isolated-reader evidence is why a new reviewer role is not recommended.

## Optional supporting material

- Local evidence: [evidence.md](evidence.md)
- Re-checked external instruction findings, external best-practice research, migration order and proof checks: [support-brief.md](support-brief.md)
- External references: listed in the [support brief](support-brief.md#sources)

## Boundaries and limitations

- No Dagster ETL change is proposed. Dagster is used only as evidence.
- The shared principles and Kit overlay decide where each piece of content lives and who
  it applies to. They do not require a comprehensive style guide.
- A thin reference may carry a short summary where the reader needs it.
  Avoiding copies does not justify hiding information the reader needs before
  following the link.
- Do not turn examples of copied wording into a universal phrase blacklist.
  Preserve necessary local prerequisites, permissions, safety conditions,
  recovery steps, consequences and stops in referring documents.
- The external research is mostly documented practice and vendor guidance.
  No source tested these rules in a governed multi-agent kit, so the change
  must trial them.
- The change may deliver the parts in ordered increments, but they serve one
  outcome and should not be split into competing packets.
- This packet grants no roadmap, change, implementation, acceptance or
  external authority.
