# Delivery evidence

## Scope and dependency reconciliation

Execution started from repository `HEAD` `7b24f31` and the stable corrected
plan at `90a8e2d`. The shared-surface dependency
`make-roadmaps-self-contained` had completed all 17 tasks and passed Change
Review. Its remaining Human Acceptance concerns roadmap filing and lifecycle
use, not the independently reviewed Roadmap Develop text. The later `7b24f31`
lineage correction changes only the active roadmap's review-history index.

The delivered write set is Governance's communication rule, the managed
kernel and synchronized root copy, Documentation's reusable-writing method,
the Roadmap Develop authoring invocation, the owner-facing documentation guide,
focused tests, and this change's records. The pre-existing untracked `dist/`
directory is unrelated and excluded.

Direct inspection found these consumer treatments:

- `.openspec-kit/GOVERNANCE.md`: `UPDATE`, complete universal communication
  owner.
- `.openspec-kit/templates/agents-block.md` and root `AGENTS.md`: `UPDATE`,
  synchronized pre-presentation trigger and canonical reference only.
- `.openspec-kit/standards/documentation.md`: `UPDATE`, complete durable-writing,
  owner/consumer planning, review diagnostic, Fresh Reader, and counterevidence
  owner.
- `.agents/skills/osgk-roadmap-develop/SKILL.md`: `UPDATE`, one local authoring
  trigger and consequence.
- `.openspec-kit/docs/documentation-management.md`: `UPDATE`, because its
  owner-facing explanation otherwise omitted the new direct question and
  affected-consumer task flow.
- Change Initiate, Change Update, Change Execute, Plan Review, Change Review,
  Manage Documentation, and other lifecycle consumers: `NONE`; their existing
  local writing or review duties and canonical references remain accurate.
- Generated `openspec-*` skills and unrelated project documentation: `NONE`;
  they do not own Governance Kit behavior.

## Automated Evidence 1: One complete producer rule and thin consumers

`tests/simple-communication-ownership.test.mjs` establishes that Governance
contains the direct simpler-language question, practical comparison,
project-neutral terminology cases, protected-meaning route, and proportional
no-artifact result. It also establishes that the managed kernel links to the
rule without copying its question, remains synchronized with root `AGENTS.md`,
and stays at the 450-word limit.

## Automated Evidence 2: Canonical-owner decisions become delivery work

The same focused test establishes the Documentation Plan's complete owner,
directly affected consumers, permitted consumer treatments, non-`NONE` task
flow, review diagnostics, and proportional local-edit boundary. Direct
inspection confirms this delivery uses one complete owner for each shared rule
and gives every consumer only its local action and reference.

## Automated Evidence 3: Existing lifecycle hooks remain effective

The focused 50-test run included documentation readability, conditional Fresh
Reader, planning readability, outcome preservation, plan obligations, review
selection, external governed work, roadmap organization, and distribution
contracts. It passed 50/50. Change Initiate, Change Update, Change Execute,
Plan Review, and Change Review required no edit because their current local
duties and canonical links already cover the strengthened owners.

## Automated Evidence 4: Fresh Reader remains conditional and bounded

`tests/fresh-reader-conditional.test.mjs` and the new focused test preserve the
four existing dispatch triggers, stability timing, Terra-low profile, advisory
scope, separate Human Acceptance, practical-comprehension questions, and the
Feedback-versus-Direction counterevidence boundary. The post-stabilization
Fresh Reader result is recorded below.

## Automated Evidence 5: OpenSpec and repository validation

- Exact-version preflight resolved `@fission-ai/openspec@1.8.0`, reported a
  healthy repository-local root, and passed Status, Apply, and Archive
  contracts.
- `openspec show make-communication-simple-and-keep-documentation-with-owner
  --json --deltas-only` reported four `ADDED` requirements across the three
  planned capability paths. Their names do not collide with accepted
  requirements, and the implementation represents each planned behavior.
- `openspec validate make-communication-simple-and-keep-documentation-with-owner
  --strict --json` passed with no issues.
- The focused suite passed 50/50.
- The full `node --test tests/*.test.mjs` suite passed 182/183. The sole failure
  is the pre-existing Pi temporary-fixture inability to load
  `node_modules/jiti/lib/jiti.mjs`; it is unrelated to these documentation and
  workflow changes. Directly affected Pi selection and Fresh Reader contracts
  passed in the focused suite.

## Automated Evidence 6: This delivery's writing evaluation

The in-context producer check reviewed every materially changed durable
passage. Each passage now starts from the practical action, keeps the full rule
with one owner, leaves local consumers concise, explains necessary specialist
terms in context, and preserves authority, safety, and stop boundaries. The
managed kernel was shortened after its first focused run exceeded the existing
450-word guard. No protected meaning changed during that correction.

The stable passages trigger a conditional Fresh Reader because they materially
change universal owner guidance and route-heavy agent instructions. The reader
was requested through the canonical `fresh-reader` profile with
`gpt-5.6-terra`, low reasoning, and a restricted comprehension-only packet.
Requested settings do not prove actual runtime identity.

The reader returned no material comprehension failure. It stated the central
action in ordinary language, preserved the simpler-wording versus protected-
meaning boundary, distinguished mandatory producer evaluation from conditional
Fresh Reader evidence, and correctly assigned complete ownership to Governance
and Documentation while identifying the managed kernel, Roadmap Develop, and
the human guide as consumers with local duties. Actual model and reasoning
identity were not independently exposed by the harness. No rerun is needed
unless Review materially changes the reader task, authority or stop rules,
document relationships, or a substantial passage.

The reconstructable packet was frozen from delivery `cc4a944` after the
passages stabilized. Its intended audience was owners and agents using or
maintaining the Governance Kit. The reader task was to determine whether the
new communication and documentation guidance could be understood and followed
without authoring context. The packet named these exact passages and directly
necessary links:

- `.openspec-kit/GOVERNANCE.md`, `Clear communication`;
- `.openspec-kit/templates/agents-block.md`, the managed block;
- `.openspec-kit/standards/documentation.md`, `Plan documentation during a
  governed change`, `Assess documentation through three lenses`, and
  `Evaluating and correcting writing`;
- `.agents/skills/osgk-roadmap-develop/SKILL.md`, Authoring steps 5–8; and
- `.openspec-kit/docs/documentation-management.md`, its introduction and
  `Manage documentation during an OpenSpec change`.

The reader was asked whether any passage could be materially simpler without
losing necessary meaning; whether it could state the central practical action
in ordinary language; whether important distinctions, consequences, authority
boundaries, and stops were clear; whether specialist, technical, project-
specific, and governance terms were necessary and understandable; and which
document owned each complete rule versus the local action at each consumer.
The packet limited the reader to comprehension and excluded repository-wide
ownership, implementation correctness, governance authority, OpenSpec
artifacts, evidence verification, and Human Acceptance.

The internal Codex subagent harness requested the canonical `fresh-reader`
profile, `gpt-5.6-terra`, low reasoning, with no inherited conversation and
read-only authority. It returned `Fresh Reader Result:` with no material
comprehension failure and the ownership reconstruction summarized above.
Actual runtime identity was unavailable. The result is evidence only for the
named passages and questions under those conditions.

## Human Acceptance 1: A substantial first presentation is understandable

Pending owner observation. Review should present the delivered result through
the normal Governance Kit entry path and ask whether the owner can identify the
problem, result, important reasoning, boundaries, consequential uncertainty,
and requested action without needing a simpler rewrite. Disagreement is not a
failure; needing translation of avoidable abstraction is.

## Human Acceptance 2: Shared documentation has the right owner

Pending owner observation. Review should ask the owner to inspect the
Governance rule plus the managed-kernel consumer and confirm that Governance
contains the complete method, the consumer retains its necessary local
pre-presentation trigger and reference, and no required action, safety rule,
permission, prerequisite, or understanding was lost.

## Limitations

Structural tests establish repository text and representative relationships;
they do not execute arbitrary future agent behavior or prove human
comprehension. Fresh Reader can assess only its restricted packet and cannot
prove repository-wide ownership, technical correctness, lifecycle authority,
or Human Acceptance. Accepted-spec synchronization remains for Change
Complete.

## Owner-directed writing correction

The owner's comprehension feedback invalidated the earlier Fresh Reader result
for the changed passages. The first isolated reread passed Governance and the
Roadmap Develop consumer but found the Documentation review and independent-
reader procedure, plus the documentation-management introduction, too dense
and repetitive. The correction translated internal labels into direct actions,
removed Governance's repeated checklist from its consumers, and preserved the
planning, authority, safety, rerun, and stop rules.

A second isolated reread used the same intended maintainer audience and the
same restricted file set after the passages stabilized. It passed all four
surfaces, found no material confusing text, confirmed that remaining local
orientation was useful rather than duplicative, and returned an overall PASS.
The reader remained read-only and context-isolated; `gpt-5.6-terra` with low
reasoning was requested, while actual runtime identity remained unavailable.

The affected focused suite passed 51/51. Strict OpenSpec validation and
`git diff --check` also passed. The correction changed no approved requirement,
authority boundary, roadmap meaning, or Human Acceptance obligation.

The owner then identified two remaining comprehension defects: the independent-
reader routing prompt was dense and its Governance reference was not prominent,
and the management-guide example relied on internal Governance Kit jargon. The
approved correction names Governance before the reader prompts, replaces the
abstract routing terms with proceed-and-stop examples, and uses a project-
neutral file-change example. A final isolated reread passed both passages with
no blocker. The affected focused suite again passed 51/51.

## Change Review Stage 1

The first-delivery review used one isolated read-only Stage 1 reviewer selected
by the owner as `gpt-5.6-sol`, medium reasoning. The selected and requested
values match; actual runtime identity was not independently exposed. The
reviewer inspected delivery `cc4a944`, its parent and exact diff, the complete
plan and review record, current accepted specifications after the two later
completed changes, all six Automated Evidence labels, roadmap alignment, and
the unrelated Pi limitation.

Stage 1 accepted the implementation mapping, accepted-spec applicability,
roadmap alignment, focused 50/50 result, and full-suite 182/183 limitation. It
reported two proof gaps: the Fresh Reader record omitted its exact packet facts,
and Automated Evidence 2 lacked the planned representative fixtures. Both are
routed as bounded evidence corrections in `findings.md`; no acceptance claim is
made.

## Bounded review correction evidence

- **Review Finding 1:** Resolved. Automated Evidence 6 now preserves the exact
  delivery identity, audience, reader task, passage and link set, five
  comprehension questions, scope exclusions, internal Codex harness, requested
  Terra-low profile, returned result, unavailable actual runtime identity, and
  claim limitations. These facts were reconstructed from the preserved dispatch
  and result. No reader rerun was needed because neither the passages nor the
  reader task changed.
- **Review Finding 2:** Resolved.
  `tests/simple-communication-ownership-fixtures.json` supplies distinct-
  consumer, justified synchronized-copy, and unrelated-local-edit cases.
  `tests/simple-communication-ownership.test.mjs` maps every non-`NONE`
  consumer action to delivery work, requires the synchronized copy's reason
  and maintenance mechanism, and proves that the local edit gains no consumer
  sweep or ceremonial task.
- `node --test tests/simple-communication-ownership.test.mjs
  tests/documentation-human-readability.test.mjs
  tests/fresh-reader-conditional.test.mjs`: 17 passed, 0 failed.
- `openspec validate make-communication-simple-and-keep-documentation-with-owner
  --strict --json`: passed with no issues.
- `git diff --check`: passed.

Only Automated Evidence 2 and 6 changed. The earlier 50/50 focused result,
182/183 full-suite result and unrelated Pi limitation, implementation mapping,
accepted-spec applicability, roadmap alignment, and Human Acceptance
obligations remain valid.
