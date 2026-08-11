# Evidence

## Automated Evidence

### Automated Evidence 1: Shared rule and authority boundaries

Result: passed.

- The planning standard owns one shared conversational pre-write confirmation
  rule: discuss and recommend the intended durable content in ordinary
  language, distinguish evidence, assumptions, recommendations, and unknowns,
  disclose the exact local owner, path, files, and effects, obtain explicit
  confirmation, write only the disclosed result, and report what changed.
- Protected planning meaning remains the stronger specialization and retains
  its outcome, roadmap or standalone objective, dependency, risk, evidence,
  acceptance, lifecycle-sequence, and no-implementation-authority fields.
- Improvement Capture applies the shared rule while retaining advisory status,
  privacy, ownership, roadmap-fit, non-promotion, and no-implementation
  boundaries.
- The separate exact Governance Kit draft-PR preview and remote-write approval
  gate remain unchanged.
- `node --test tests/first-usable-release.test.mjs` passed 17 of 17 tests.

### Automated Evidence 2: Representative capture flow

Result: passed.

- The disposable-directory canary in
  `tests/first-usable-release.test.mjs` exercised discussion, incomplete local
  effects, absent approval, approved project-local capture, and refused remote
  effects.
- No file was written before explicit approval. After approval, only the
  disclosed Markdown packet path was written and reported. Remote effects
  remained stopped at their separate authorization gate.
- The corresponding fixtures are recorded in
  `tests/first-usable-release-fixtures.json`.

Limitation: the canary validates the documented state model and representative
filesystem effects; it does not by itself prove every future agent response.
The structural assertions, fresh-reader check, and Change Review provide
complementary evidence.

### Automated Evidence 3: Repository validation

Result: passed.

- Focused release tests passed: 17 of 17.
- The supported source suite passed: 89 of 89 tests.
- `openspec validate --all --strict --json` passed all 17 checked items: one
  change and 16 specifications.
- Repository link and structure checks included in the supported source suite
  passed.
- `git diff --check` passed.
- Inspection found no stale requirement to provide a complete local packet
  body merely to obtain capture approval. References that remain either state
  that such reproduction is unnecessary or belong to a separate workflow.

Limitation: these checks establish repository consistency and the modeled
interaction contract, not owner acceptance of the resulting conversational
experience.

### Automated Evidence 4: Documentation fresh-reader check

Result: passed with accepted editorial clarifications.

- Profile: fresh reader, isolated and read-only.
- Harness: Codex.
- Requested model and reasoning: `gpt-5.6-terra`, low.
- Actual model and reasoning: `gpt-5.6-terra`, low; no fallback or override.
- Compatible route: the reader reconstructed that a compatible improvement
  request remains conversational and read-only while the agent recommends the
  exact enhancement and effects, and that no local write occurs until explicit
  approval.
- Incompatible route: the reader treated “Interesting; let’s think about it
  later” as deferral rather than approval and stopped without writing.
- Accepted dispositions: define packet and local effects in the Kit README;
  make the approval threshold explicit; identify the labeled repository as the
  Kit maintenance destination; and clarify that a roadmap-fit recommendation
  never starts Roadmap Develop. Those clarifications are incorporated.

Limitation: the reader assessed only the bounded documentation and skill
surfaces supplied for this change. It did not validate implementation outside
those surfaces or make project-owner decisions.

## Human Acceptance

### Human Acceptance 1: Conversational-first capture interaction

Status: passed.

The owner confirms that the resulting interaction matches the approved intent:
the agent responds to an improvement idea or correction conversationally with
its assessment and recommendation, discloses the exact durable local effects,
and waits for explicit capture approval without reproducing complete proposed
file content merely to obtain that approval.

Owner observation and decision: after independent Change Review, the owner
replied `accept change.` on 2026-08-11, explicitly confirming the reviewed
conversational-first interaction. This accepts Human Acceptance 1 and grants
no push, publication, or other remote authority.

## Delivery

- Immutable base: `ba63b0b22b406f4d1abd495dc98b22db6f856310`.
- Reviewed plan checkpoint: `a3c007bdd485ce20d8271f5c92d75d7fe1bbe0df`.
- Delivery is local only; no push, publication, or other remote effect was
  authorized or performed.

## Change Review

### Preflight

- Entry provenance: automatic handoff from Change Execute.
- Review baseline: reviewed plan checkpoint
  `a3c007bdd485ce20d8271f5c92d75d7fe1bbe0df`.
- Delivery checkpoint: `fb9d505d60005bc33829981bd9ecc21893755bbb`.
- Coverage: `new`. This is the first delivery review for the target; the exact
  paths and direct effects are known, but no earlier delivery review baseline
  exists.
- Rigor: Focused. The behavioral change is bounded and reversible with direct
  structural and representative proof, while its shared rule interacts with
  skill, standard, documentation, and test consumers.
- Overlap: none observed. The review began and ended from the clean,
  dependency-free unpublished `execute:` checkpoint.
- Mode: isolated, read-only Stage 1, followed by presiding Stage 2.

### Isolated Stage 1

Result: no material findings.

- Profile: `stage-1-reviewer`.
- Harness: Codex.
- Producer: actual `gpt-5.6-sol`, low reasoning, resolved immediately before
  packet freeze by `codex-current-config.mjs`.
- Selected and requested reviewer: `gpt-5.6-sol`, medium reasoning.
- Actual reviewer: `gpt-5.6-sol`, medium reasoning; no override or fallback.
- The reviewer found the delivery complete, correct, and coherent with the
  reviewed plan and owner intent. It identified no defect requiring Stage 2
  disposition or correction.
- Reviewer limitations: the representative canary models the documented
  workflow rather than universally predicting future agents; the raw earlier
  fresh-reader exchange is not preserved; remote GitHub effects were not
  exercised; and owner acceptance cannot be inferred.

### Presiding Stage 2

Result: stable and ready for Human Acceptance 1; no correction required.

- Completeness: 10 of 10 nested tasks are complete; both modified requirements
  and their applicable scenarios have corresponding skill, standards,
  documentation, fixture, and test evidence.
- Correctness: the shared rule governs conversational durable-content
  confirmation; Improvement Capture adds its advisory and local-effect
  boundaries; protected planning retains its stronger meaning fields; and the
  remote draft-PR gate remains separate and exact.
- Coherence: the owning standard holds the shared rule, while the skill,
  roadmap consumer, and user-facing documentation link or apply it without
  creating a second authority model.
- OpenSpec 1.8.0 delta archive-applicability comparison found both `MODIFIED`
  requirements retain every applicable accepted scenario. The changes replace
  only the intended local capture and existing-packet interaction wording.
- Review validation passed: the supported source suite passed 89 of 89 tests,
  the focused suite passed 17 of 17, strict OpenSpec validation passed all 17
  items, and `git diff --check` passed.
- No roadmap-layer effect exists because this is a standalone change and the
  delivery creates no roadmap scope or lifecycle transition.

Human Acceptance 1 passed through the owner's explicit post-review decision.
Change Review grants no push or publication authority.

## Completion

Result: passed on 2026-08-11.

- Completion authority: the owner's exact post-review instruction
  `accept change.`, recorded as passed Human Acceptance 1.
- Accepted delivery base:
  `1076d5b157c185bb5b9b67c5bbffe4a9aa99aadc`.
- Runtime: `@fission-ai/openspec` 1.8.0; compatibility preflight and Doctor
  checks passed.
- Transaction: `openspec archive streamline-improvement-capture-approval
  --json --yes` ran exactly once and returned structured success with no
  warnings.
- Specification synchronization: `openspec/specs/improvement-reporting/spec.md`
  received two modified requirements; no requirements were added, removed, or
  renamed and no capability was retired.
- Archive result: the active change was removed and the complete change is at
  `openspec/changes/archive/2026-08-11-streamline-improvement-capture-approval/`.
- Link result: not applicable; the active change contained no Markdown links
  or image destinations requiring an archive-position rewrite.
- Roadmap effect: not applicable; the accepted change was standalone and no
  active roadmap item or objective was linked.
- Final validation: the focused source suite passed 17 of 17 tests, strict
  OpenSpec validation passed all 16 accepted specifications with no active
  changes, archive-state checks passed, and `git diff --check` passed after
  removing one transaction-produced trailing blank line from the synchronized
  specification.
- Remote effects: none. No push, publication, draft pull request, merge,
  release, or deployment was authorized or performed.
