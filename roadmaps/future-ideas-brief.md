# Future ideas support brief

This project-owned brief preserves research, options, rejected paths, candidate
sequences, and reconsideration conditions for ideas summarized in
[`future-ideas.md`](future-ideas.md). The catalog remains the presentation
document. Nothing in this brief is an approved roadmap commitment.

## Evaluated writing quality for Codex-authored governance documentation

- **Possible value:** Help project owners and coding agents understand and act
  on governance documentation without first translating invented labels,
  process-heavy explanations, or repeated policy language. Turn recurring
  owner feedback into a small, testable editorial system that can improve
  Codex-authored standards, skills, guides, plans, reviews, and handoffs across
  the kit.
- **Why not now:** The active `add-documentation-management` change already
  owns the immediate corrections exposed by the owner's feedback. It has added
  concrete examples, a new-reader check, outcome-first introductions, and
  passage-specific review evidence, but its remediation still needs fresh
  independent review and owner acceptance. A general writing system, benchmark,
  linter, or reusable writing skill would be a separate multi-change outcome
  and would expand that change beyond its approved result.
- **Evidence needed:** Accepted evidence from the current documentation change;
  a representative set of real writing tasks and owner-rated examples; a
  repeatable comparison of baseline and revised workflows; and evidence that
  any added review, multiple-draft, or lint step improves reader understanding
  enough to justify its time, prompt, and maintenance cost.
- **Related objective:** OpenSpec Governance Kit v1 is the source of the
  observed failures and immediate corrections. This idea is not part of its
  active minimum viable sequence.

### Objective to investigate

- **Audience:** Project owners who must understand and approve governed work,
  and coding agents that must follow the kit's instructions without hidden
  context.
- **Possible functional outcome:** The kit can learn durable writing
  preferences from observed failures, apply them at the right instruction
  layer, compare outputs on representative tasks, and require an evidence-based
  editorial review before important documentation is accepted.
- **Why this may need a roadmap:** The useful result likely spans at least two
  independently valuable changes: first establish a trusted benchmark and
  preference contract, then integrate a proven editorial workflow into
  authoring and review. Mechanical assistance or a reusable writing skill
  should be a later, evidence-gated decision rather than part of the initial
  change.

### Observed facts

- Codex task `019fa5e0-7bd9-7e22-a7e7-f82f28f8004e` reviewed the owner's
  detailed feedback on `add-documentation-management`, relevant repository
  history, current kit instructions, OpenAI guidance, writing research, and
  prose-lint tooling. The task made no repository changes.
- The feedback was not mainly about tone. It identified a structural pattern:
  the writing encoded relationships as compound labels and policy abstractions
  before giving the reader a concrete model of the workflow.
- Examples included `context-bounded rule`, `change-local support record`,
  `schema-authoritative artifact`, `approved consequence`, `reusable-kit
  change`, `execution write set`, and `mapped class`. The resulting text saved
  words for the writer while transferring interpretation work to the reader.
- Other repeated failures were process-first introductions, undefined
  distinctions, a rare installed-kit warning presented before ordinary use,
  duplication of one rule across many workflows, and a review claim that did
  not show the writing rules had been applied to actual passages.
- Earlier owner feedback showed that clarity does not authorize Codex to
  redesign established names. Codex correctly identified unexplained `AE` and
  `HA` abbreviations, then invented descriptive identifiers. The owner
  preferred and restored the numbered scheme. The durable lesson is to explain
  an established name when needed and preserve the naming system unless the
  owner asks to change it.
- The independent review of `add-documentation-management` preserved every
  owner-feedback item in
  [`findings.md`](../openspec/changes/archive/2026-07-29-add-documentation-management/findings.md).
  It recorded seven findings: an ambiguous second documentation workflow,
  opaque vocabulary, process-first orientation, mixed classification
  questions, missing proof that the writing check occurred, duplicated
  installed-kit guidance, and a broken `AGENTS.md` reading sequence.
- The bounded remediation recorded in
  [`evidence.md`](../openspec/changes/archive/2026-07-29-add-documentation-management/evidence.md)
  applied four immediate techniques:
  1. lead with the reader's goal or outcome;
  2. replace compressed labels with direct actor-action-next-step sentences;
  3. keep each reusable rule in one owning document and put only the local
     action and a link at secondary locations; and
  4. test actual passages as a new reader and revise the observed failures.
- That remediation deliberately excluded a general writing system, new writing
  skill, global Codex setting, repository-wide prose sweep, linter, and
  automated writing score. Those exclusions define this future idea's
  boundary rather than evidence that the broader need disappeared.
- The current documentation standard already says to use ordinary words,
  explain necessary terms, avoid compressed policy language, and check writing
  as a new reader. The original implementation still violated those rules.
  Principles alone therefore did not provide an effective control.

### Research record

Sources were checked on 2026-07-27 unless another date is stated. The external
evidence supports an approach; it does not prove that the same gains will occur
in this repository.

#### OpenAI and Codex guidance

- [OpenAI model guidance](https://developers.openai.com/api/docs/guides/latest-model)
  recommends lean prompts, stating each instruction once, and retaining
  examples and style guidance when they encode a product requirement or
  correct a measured gap. In a sample of internal coding-agent evaluations,
  leaner system prompts improved scores by roughly 10–15% while reducing total
  tokens by 41–66% and cost by 33–67%. OpenAI explicitly describes these
  figures as directional and recommends rerunning representative evaluations
  after removing one group of instructions at a time.
- The same guidance says broad tone labels such as “friendly” or “empathetic”
  are ambiguous. More reliable prompts describe concrete writing choices:
  where to state the answer, what information to preserve, and what kinds of
  repetition or generic phrasing to omit. This supports a behavior-specific
  rubric instead of another instruction to “write clearly.”
- [How OpenAI uses Codex](https://openai.com/business/guides-and-resources/how-openai-uses-codex/)
  reports that Codex responds better to prompts resembling good GitHub issues:
  name relevant files and components, include excerpts or diffs, and point to
  a representative pattern. It recommends `AGENTS.md` for persistent
  repository context and selective “Best of N” generation for complicated
  work where comparing multiple approaches is worth the cost.
- [Codex best practices](https://learn.chatgpt.com/guides/best-practices)
  recommends giving Codex a goal, relevant context, constraints, and a
  verifiable definition of done. It treats `AGENTS.md` as the place for durable
  repository guidance, favors a short accurate file over vague accumulation,
  and recommends adding a rule after repeated mistakes. It also says review
  works only when Codex knows what “good” looks like and suggests packaging a
  workflow as a skill after it becomes repeatable.
- [OpenAI prompting guidance](https://learn.chatgpt.com/docs/prompting)
  similarly recommends naming the result, source material, audience, output,
  boundaries, and final check while avoiding procedural detail that does not
  change the outcome. Its Codex guidance emphasizes desired behavior, relevant
  code or reproduction steps, preserved constraints, and verification.
- **Applicability and limit:** These sources concern Codex and current OpenAI
  models, so they are directly relevant to instruction design. Their measured
  results are not a documentation-specific evaluation of this kit, and model
  behavior can change. The project must test changes on its own real tasks.

#### Iterative review and user-defined rubrics

- [Self-Refine](https://arxiv.org/abs/2303.17651) evaluated a loop in which an
  LLM generates an output, critiques it, and revises it. Across seven diverse
  tasks, the authors reported about a 20 percentage-point absolute average
  improvement over one-step generation, with human and automatic preferences
  favoring refined outputs.
- **Applicability and limit:** The result supports a deliberate editorial pass
  after a technically correct draft. It used earlier models and varied tasks,
  not Codex writing governance documentation. A same-agent self-check also
  cannot replace this kit's required fresh independent review.
- [iRULER](https://arxiv.org/abs/2602.12779), submitted in February 2026 and
  listed to appear at CHI 2026, found that review organized around specific
  user-defined criteria, reasons for judgments, and actionable revisions was
  perceived as more helpful and aligned than a read-only rubric or
  unstructured LLM feedback.
- **Applicability and limit:** This supports recording why a passage fails and
  how to revise it, rather than returning “clarity checked.” It is one recent
  research result, includes LLM-judged measures, and does not establish the
  right rubric for this repository.

#### Technical-writing guidance and mechanical checks

- The [Google developer documentation style guide](https://developers.google.com/style)
  says project-specific guidance should take precedence and clarity for the
  actual readers matters more than mechanical compliance. Its guidance on
  [global audiences](https://developers.google.com/style/translation) favors
  simple words, shorter sentences, active voice, and no more than two nouns
  modifying another noun. Those points directly match the owner's objections
  to coined compound adjectives and hidden actors.
- [Microsoft's writing guidance](https://learn.microsoft.com/en-us/style-guide/brand-voice-above-all-simple-human)
  recommends leading with the key takeaway, making decisions and next steps
  obvious, using everyday words, avoiding jargon and acronyms, and writing for
  scanning before detailed reading.
- **Applicability and limit:** These are general technical-writing references,
  not Codex evaluation results. They can supply examples and review questions,
  but the owner's project-specific preferences and the kit's technical
  accuracy remain controlling.
- [Vale](https://docs.vale.sh/) provides customizable, markup-aware prose
  linting. It is designed to enforce a chosen style consistently rather than
  teach writing or decide whether an explanation is correct or understandable.
- **Applicability and limit:** Vale could warn about a small set of
  deterministic failures such as disallowed coined terms, unexplained
  abbreviations, vocabulary preferences, or overly long sentences. It cannot
  judge whether the reader has the right workflow model, whether a distinction
  is defined at the right point, or whether the document leads with the useful
  outcome.

### Assumptions and unresolved questions

- The repeated failures are assumed to be important across several kit
  artifacts, not only the documentation-management change. A benchmark must
  test that assumption before the project creates broad new machinery.
- The owner-feedback examples are assumed to be more valuable than a generic
  public style guide because they describe this project's actual failures and
  preferences.
- It is not yet known whether the best durable location is the existing
  documentation standard plus concise `AGENTS.md` routing, a focused review
  reference, or a reusable skill. The benchmark and first integration should
  answer that question.
- It is not yet known whether a separate fresh editorial task materially
  outperforms the existing independent change review, or whether a more
  explicit rubric inside that review is sufficient.
- It is not yet known whether multiple candidate drafts improve whole
  documents enough to justify their cost. The likely first use is only for
  high-leverage introductions, skill descriptions, and difficult explanatory
  passages.
- It is not yet known whether Vale or a smaller repository-native check can
  detect enough recurring mechanical failures without creating noisy
  false positives or encouraging writers to optimize for a score.
- A later roadmap must decide which preferences are personal defaults across
  repositories and which are kit-specific product requirements. It must not
  change global Codex guidance without separate owner authority.

### Options and recommendation

#### Option 1: Add a larger style guide

- **Benefit:** Easy to create and gives reviewers more rules.
- **Cost and risk:** Repeats the failed approach. More principles increase
  prompt length and cognitive load without proving that Codex applies them.
- **Disposition:** Reject as the primary solution. Keep durable guidance small
  and add only examples or rules tied to measured failures.

#### Option 2: Build an example-led evaluation and editorial loop

- **Benefit:** Converts owner preferences into representative examples,
  specific review questions, observable failures, and actionable revisions.
  It supports controlled comparison of prompt and workflow changes.
- **Cost and risk:** Requires careful benchmark design and human judgment.
  A narrow regression set can overfit if it contains only rewritten versions
  of one change.
- **Disposition:** Recommend. Use real tasks, preserve technical correctness
  and established names, and compare changes against the same baseline.

#### Option 3: Add prose linting first

- **Benefit:** Cheap, repeatable detection of a few mechanical patterns.
- **Cost and risk:** Can create false confidence, noisy exceptions, and
  score-driven writing while missing information architecture and reader
  understanding.
- **Disposition:** Reject as the first or controlling step. Evaluate it later
  only for rules the benchmark shows are deterministic and useful.

#### Option 4: Create a general writing skill now

- **Benefit:** Could package prompts, references, and editorial procedure for
  reuse.
- **Cost and risk:** Prematurely freezes an unproved workflow, adds another
  discovery surface, and may duplicate initiation, documentation management,
  and review responsibilities.
- **Disposition:** Defer. Package a skill only if the same proven editorial
  workflow remains necessary across many artifact types or repositories.

### Recommended practices to preserve

1. Build a small accepted example set from real owner feedback. Start with:
   - `context-bounded rule` -> `rules for limiting how much context to load`;
   - `change-local support record` -> `support file stored with the change`;
   - `schema-authoritative artifact` -> `planning file required by the
     selected schema`;
   - `approved consequence` -> `what the approved plan requires`;
   - a process-first human-guide opening -> an overview of what the reader can
     accomplish and when each workflow applies.
2. Add the naming preservation example: explain `AE-1` or `HA-1` when needed,
   but do not invent replacement identifiers unless the owner asks for a new
   naming system.
3. Put personal cross-repository preferences in global Codex guidance only
   with explicit owner authority. Put kit-specific requirements and examples
   in the repository's owning writing guidance. Keep `AGENTS.md` short and
   link to focused detail instead of copying it.
4. Build a regression set from real tasks that covers at least:
   - explaining a lifecycle distinction;
   - opening a human guide;
   - describing a skill by its user outcome;
   - writing one normative requirement; and
   - summarizing a review result.
5. Use a cold-reader rubric that asks whether the passage states its purpose,
   identifies the actor and action, makes the next step clear, defines any
   necessary unfamiliar term, leads with the useful outcome, preserves
   established names, and avoids repeating a rule owned elsewhere.
6. Evaluate prompt and guidance changes on the same tasks. Change one
   instruction group at a time, record reasons and revisions, and compare
   reader understanding, technical fidelity, omissions, token use, and review
   effort. Do not judge a new prompt from one fresh output.
7. Require a distinct editorial pass after technical correctness for important
   writing. Prefer a fresh reviewer or fresh task context. The reviewer should
   identify the failed passage, explain the reader problem, and propose or
   perform an authorized revision rather than merely state that clarity was
   checked.
8. Use multiple candidate drafts selectively for high-leverage passages.
   Comparing three short guide openings or skill descriptions may be worth the
   cost; generating several versions of every paragraph is not.
9. Add Vale or another mechanical check only for rules it can judge reliably.
   Treat its output as a warning and record false positives. Never use a
   readability or lint score as proof that technical documentation is useful.
10. Do not introduce fine-tuning, an external writing service, telemetry, or a
    repository-wide rewrite unless later evidence establishes a need and the
    owner separately approves those effects.

### Possible minimum viable sequence

This is a research-backed candidate sequence, not an approved roadmap.

#### 1. Establish a writing benchmark and preference contract

- **Coherent outcome:** Maintainers can compare a Codex writing change against
  a stable, owner-approved set of examples, real tasks, and cold-reader
  criteria without changing production workflows.
- **Why first:** Later prompt, review, or tooling changes need a common measure
  of improvement and a safeguard against changing established preferences.
- **Dependencies:** Fresh review and owner acceptance evidence from
  `add-documentation-management`; access to the relevant past outputs and
  owner feedback.
- **Primary real-use scenario:** Run the benchmark on actual governance-kit
  passages representing the five task types above. Have a fresh reader apply
  the rubric and show that it identifies the known failures without treating
  stable identifiers or necessary technical terms as defects.
- **Boundaries:** No workflow integration, global Codex edit, prose-lint
  dependency, generated acceptance repository, automated clarity score, or
  repository-wide rewrite.

#### 2. Integrate an evidence-based editorial pass

- **Coherent outcome:** The smallest set of authoring and review workflows
  applies the accepted examples and rubric to actual changed passages, records
  actionable evidence, and revises failures before acceptance.
- **Why second:** Integration should use a proved benchmark rather than add
  more subjective instructions. It can then decide whether existing
  `change-initiate`, `manage-documentation`, and `change-review` responsibilities
  are sufficient.
- **Dependencies:** Accepted benchmark and preference contract.
- **Primary real-use scenario:** Use the integrated workflow on one real
  governance-kit change containing a skill description, an explanatory guide
  passage, and a normative rule. Compare its first draft and reviewed result
  against the benchmark, then obtain owner judgment on clarity, fidelity, and
  review burden.
- **Boundaries:** No new general writing skill unless this change proves one is
  necessary; no self-review presented as independent review; no renaming of
  established identifiers; no duplicated style rules across workflow files.

#### 3. Add only proven mechanical assistance

- **Coherent outcome:** Maintainers receive low-noise warnings for the small
  set of recurring mechanical writing failures that automation can detect
  reliably.
- **Why later:** Tooling must serve the accepted editorial workflow and show
  value beyond the benchmark and human review.
- **Dependencies:** Evidence from at least one real use of the integrated
  editorial pass, including recurring mechanical misses and measured false
  positives.
- **Primary real-use scenario:** Run the candidate checks on the same real
  changed documentation and historical failure examples. Show that the checks
  catch named patterns without blocking valid technical terminology, code,
  stable identifiers, or quoted bad examples.
- **Boundaries:** Warnings do not establish acceptance. No mandatory external
  service, broad grammar correction, opaque score, or rule whose false
  positives require routine suppression.

### Proof and reconsideration

- Use actual kit changes as the primary evidence. Synthetic examples may
  protect a named regression but cannot prove integration or reader
  usefulness.
- Compare baseline and revised outputs without revealing which workflow
  produced each version when practical. Record the reader, passage, criteria,
  result, actionable revision, and limitation.
- Track technical-fidelity regressions, missing constraints, unwanted renames,
  false-positive lint warnings, review time, prompt size, token use, and owner
  satisfaction. Lower token use or fewer warnings counts as improvement only
  when the writing still meets the required quality bar.
- Reconsider this idea if fresh review and several later real changes show the
  bounded documentation rules already produce consistently clear writing.
- Reconsider the sequence if the benchmark cannot distinguish known failures,
  the editorial pass adds substantial burden without reader benefit, or a
  current Codex model reliably applies the preference contract without a
  separate workflow.
- Reconsider a reusable writing skill only after the same accepted procedure
  proves useful across several artifact types or repositories.
- Recheck current OpenAI model and Codex guidance when this idea enters roadmap
  development; the external guidance and measured model behavior are
  time-sensitive.

## Evidence-led CLI assistance for governed workflows

- **Possible value:** Give project owners and coding agents a small operational
  kernel—a CLI helper for deterministic workflow mechanics—that reduces
  repeated discovery, phase-entry ceremony, and wasted context while detecting
  target or phase drift.
- **Why not now:** The V1 roadmap deliberately excludes controllers and
  phase-session state until installation, upgrade, and real consumer use show
  which work is genuinely repetitive. The current repository experience
  suggests high target-qualification overhead, but that observation has not
  yet been measured across representative sessions.
- **Evidence needed:** Owner-selected sessions from this source repository and,
  after installation, a real consumer project; a breakdown of repeated work
  by governed phase; and a before/after comparison for every command later
  proposed.
- **Related objective:** OpenSpec Governance Kit V1 supplies the workflows and
  future consumer evidence. This idea remains outside its active sequence and
  must not delay documentation management, installation, or upgrade.

### Objective to investigate

- **Audience:** Project owners who supervise governed work and coding agents
  that must enter and retain one exact phase and target.
- **Possible functional outcome:** A small CLI compiles deterministic context
  once, keeps an entered phase bound to its exact target, and reports drift
  without choosing a target, supplying permission, replacing judgment, or
  hiding lifecycle state.
- **Why this may need a roadmap:** Read-only target and context qualification
  has standalone value and can be proved before any runtime guard exists. A
  later guard would introduce disposable phase state and enforcement behavior,
  with different risks, accepted-specification effects, and proof.

### Inspect session evidence before activating a roadmap

Use recent session records to decide what the kernel should automate instead
of treating the commands below as predetermined requirements.

1. The owner selects the sessions and repositories in scope. Include real
   work from more than one governed phase and, when available, the same
   installed consumer project used to prove installation and upgrade.
2. Inspect the records locally and read-only. Do not upload them, commit raw
   transcripts, introduce telemetry, or retain secrets and unrelated project
   content in the durable result.
3. For each phase, measure repeated file reads, Git and OpenSpec commands,
   input and output tokens when available, elapsed discovery time, failed
   target deductions, phase or target drift, and owner interventions.
4. Classify each cost as necessary human or agent judgment, a valuable safety
   check, deterministic discovery that software can compile, or accidental
   repetition. Automation candidates must preserve the first two categories.
5. Rank candidates by recurrence, cost, error exposure, and whether a CLI can
   verify them without making a policy decision. Record limitations when
   session tooling does not expose reliable token or timing data.
6. Establish the baseline and acceptance comparison before initiating an
   implementation change. Preserve concise measurements and representative
   redacted examples, not a transcript archive.

The initial analysis should examine exact target qualification, roadmap
linkage, OpenSpec status and artifact discovery, Git baseline and dirty paths,
task and evidence reconciliation, applicable-file discovery, and governance
block construction. It should also identify checks whose repetition is useful
and must remain.

### Qualify once, then guard the bound target

Target overhead spans two different responsibilities:

- `ogk context <phase> <target>` would perform the deterministic entry check
  once for an explicitly named target. It could report eligibility, roadmap
  linkage, OpenSpec status, required context, Git state, task and evidence
  summaries, blockers, and the canonical governance block. If a fresh request
  does not identify a unique target, it may return eligible candidates and
  `TARGET_REQUIRED`, but it must never select one.
- `ogk guard` would run only after formal phase entry. It would cheaply confirm
  that the already-bound phase, target, relevant repository baseline, and
  attempted transition remain consistent. It should rerun only checks affected
  by changed dependencies rather than reconstruct the whole phase on every
  turn.

Direct continuation of a current phase could therefore retain its bound target
without full qualification. A fresh session would still reconstruct authority
from the owner's request and durable repository artifacts; a runtime pin could
never resume or authorize a phase.

### Options and recommendation

1. **Keep prose-only qualification.** This preserves the current architecture
   but leaves all deterministic reconstruction to the agent.
2. **Build a comprehensive controller now.** This could combine context,
   guards, checkpoints, handoffs, installation, repair, and policy decisions,
   but its breadth is unsupported by real consumer evidence.
3. **Measure first, then add context and guard separately.** This preserves the
   current V1 sequence, gives the read-only command independent value, and
   allows the higher-risk guard to proceed only when evidence justifies it.

Recommend option 3. Do not make a reusable session-analysis subsystem part of
the product merely to justify the kernel. If repeated evidence collection
itself later proves costly, assess that as a separate outcome.

### Candidate sequence after the evidence gate

#### 1. Compile read-only workflow context

- **Coherent outcome:** One CLI invocation qualifies an explicitly named phase
  and target and emits a concise, machine-readable and human-readable context
  packet from current Git, OpenSpec, roadmap, task, and evidence state.
- **Why first:** It addresses the most visible repeated discovery cost without
  creating phase state or enforcing transitions.
- **Dependencies:** Completed installation and representative session evidence
  from this source repository and a real installed project.
- **Primary real-use scenario:** Repeat one actual governed phase whose
  baseline session showed substantial target and context discovery. Confirm
  that one command supplies the same accurate facts with fewer reads,
  commands, tokens, and owner interventions while preserving every necessary
  qualification and clarification.
- **Boundaries:** Read-only; no target selection, approval inference, phase
  entry, persistent state, checkpoint, handoff, installation, migration,
  automatic repair, policy decision, or replacement of the visible governance
  block.

#### 2. Guard one entered phase and target

- **Coherent outcome:** A disposable, inspectable runtime pin and guard detect
  wrong-target commands, phase drift, relevant baseline changes, scope drift,
  and unapproved transitions after formal phase entry.
- **Why second:** The guard should reuse the proved context contract and
  proceed only if post-context evidence shows that retaining phase state still
  causes material overhead or errors.
- **Dependencies:** Accepted read-only context command, current session
  evidence showing remaining drift or repeated requalification, and an
  explicit decision to revise accepted specifications that currently prohibit
  controller and phase-session machinery.
- **Primary real-use scenario:** Use the guard during a long real governed
  phase in the installed project. Confirm that valid continuation stays cheap,
  while controlled wrong-target, wrong-phase, stale-dependency, and
  unapproved-transition attempts fail visibly without changing durable
  artifacts or granting authority.
- **Boundaries:** The runtime pin is local, ignored, disposable, and never the
  source of approval or durable lifecycle truth. It cannot select a target,
  resume a fresh-session phase, replace repository artifacts, decide whether a
  correction preserves an outcome, judge evidence or architecture, create a
  global foreground-change lock, or automate checkpoints and handoffs.

### Proof and reconsideration

- Compare baseline and revised sessions using the same kind of real governed
  work. Track commands, files read, tokens when reliable, discovery time,
  target or phase errors, guard false positives, and owner interventions.
- Count a reduction only when the resulting qualification, governance block,
  safeguards, and owner-visible control remain accurate.
- Use focused deterministic tests for parsers, state transitions, and named
  rejection paths, but do not present fixtures as proof of real workflow
  integration or usability.
- Recheck current OpenSpec and Codex interfaces when the idea enters active
  roadmap development. The future CLI should compose their supported
  discovery behavior rather than duplicate it.
- Reconsider the second item if the context command and visible governance
  block already prevent material drift. Reconsider the entire idea if session
  evidence shows that repeated checks primarily provide valuable safety or
  judgment rather than removable ceremony.

### Rejected paths

- choosing an ambiguous target from repository status or candidate ordering;
- treating the runtime pin as approval, durable truth, or fresh-session state;
- removing or substantially weakening the visible governance block;
- a global foreground-change pointer or lifecycle lock;
- uploading session records, retaining raw transcript archives, or adding
  telemetry;
- building checkpoint, handoff, doctor, migration, installation, repair, or
  policy automation into the first context change; and
- implementing a comprehensive controller before representative session
  evidence identifies its consumers and boundaries.

## Explicit fast workflow for small changes

### Disposition

The owner removed `change-fast` from the OpenSpec Governance Kit v1 objective
on 2026-07-27. A working, installable, and improvable production kit does not
need a second composite delivery route before installation. The planned
`add-change-fast-workflow` change was cancelled before implementation. Its
delta specifications were not synchronized, and cancellation does not claim
completion.

OpenSpec 1.6.0 has no first-class cancellation workflow. The owner explicitly
waived this repository's prerequisite for one, authorized deletion of
`openspec/changes/add-change-fast-workflow/`, and required this rationale plus
Git history to preserve the useful thinking. The complete abandoned proposal,
design, delta specifications, and tasks remain available at commit `916e856`
under `openspec/changes/add-change-fast-workflow/`.

### Possible value

A deliberately selected fast workflow could reduce lifecycle ceremony for a
small, already-resolved, specification-bearing change while preserving a
durable plan, implementation checkpoint, fresh independent review, bounded
remediation, and final owner control.

The abandoned plan proposed:

- explicit invocation or approval rather than inference from a vague request;
- a recommendation detailed enough to identify exact targets, current and
  required behavior, exclusions, documentation consequences, and proof;
- a compact `proposal -> specs -> tasks` schema for resolved work;
- composition with upstream OpenSpec Explore, planning, Apply, Update, Verify,
  Sync, and Archive behavior rather than a second artifact engine;
- fresh review pinned to an immutable execution checkpoint;
- bounded remediation followed by new review; and
- one final owner satisfaction and optional synchronization/archive decision.

### Why it is not part of v1

The normal lifecycle is already functional and intentionally supports exact
owner approval, uninterrupted execution, independent review, correction, and
completion. Installation, upgrade, and improvement capture are the remaining
capabilities needed to prove the kit in production repositories.

Adding `change-fast` first would delay that proof and expand the distributed
surface with another governed phase, skill, schema, guide, routing entry,
review path, and installation exception. It would also require substantial
overlap work across governance, documentation, skill enumeration,
distribution, accepted specifications, and owner-satisfaction semantics.
Those costs are not justified by observed production use.

### Decisions worth preserving

- A fast route must be explicitly selected. Small size or vague urgency must
  never activate it automatically.
- Unresolved architecture, fake specifications, non-spec maintenance, and
  ordinary roadmap delivery are poor default candidates.
- The normal lifecycle remains authoritative; a fast route should compose
  upstream OpenSpec behavior rather than call the governed wrappers or
  reimplement their mechanics.
- Independent review must use a fresh read-only context pinned to an immutable
  implementation checkpoint. Parent-owned remediation cannot certify itself.
- A schema exception must have a specific consumer and bounded artifact graph;
  it must not become a general custom-schema framework.
- Leaving a change active, waiving a repository protection, synchronizing
  specifications, and archiving are distinct owner-visible outcomes.

### Rejected paths

- automatic fast-lane inference;
- replacing or weakening the normal lifecycle;
- direct implementation from a vague request;
- self-review or automatic archive;
- fake specifications for work with no behavior contract;
- a controller, hidden phase state, policy engine, or second OpenSpec runtime;
- a general schema framework or distribution of project maintenance state; and
- default eligibility for roadmap-linked changes.

### Evidence needed before reconsideration

Reconsider this idea only after real production-repository use shows that the
normal lifecycle imposes repeated, material cost on resolved small changes.
Evidence should identify:

- several real changes with exact targets and no unresolved design;
- the lifecycle steps that add cost without changing decisions, safety,
  documentation, review quality, or owner control;
- the time and context saved by a composite route;
- failure cases the normal lifecycle caught that a fast route must preserve;
  and
- current OpenSpec and Codex support for compact schemas and fresh pinned
  review.

If that evidence exists, use roadmap development to decide whether one bounded
change has enough present value or whether the idea again requires a
multi-change objective. Do not reactivate the deleted plan automatically:
recheck current upstream behavior, accepted governance and documentation
contracts, distribution boundaries, and production proof needs.
