# Execution evidence

## Source execution frame

- **Authority:** Owner Direction, “ok go,” after stable Plan Review checkpoint
  `6d46c4b`.
- **Authorized scope:** Source implementation, kit/source documentation,
  configuration, tests, task/evidence records, and one source-ready checkpoint
  for tasks 1.1–5.4.
- **Excluded:** Accepted specifications, roadmaps, generated upstream
  `openspec-*` skills, Finance or another target repository, package
  administration, recovery, push, and publication.
- **Target access:** None. Archived source-side Finance installation evidence
  was read; the earlier Plan Review scope breach was not used as evidence.

## Automated Evidence 1: Recognized-current assessment is exact and read-only

- **Implementation:** `.openspec-kit/bin/toolkit-sync.mjs` now exposes distinct
  `install-assess`, `install-apply`, `upgrade-assess`, and `upgrade-apply`
  modes. `recognized-current-assessment/v1` carries separately sourced target
  and incoming entries with normalized paths, regular-file/no-follow rules,
  2 MiB bounds, and UTF-8 or binary treatment.
- **Recognition:** Disposable Git histories exercise the exact v1 path-set
  contract plus authoritative release evidence, checkpoint parent/tree,
  ancestry, state blob, predecessor source objects, managed block, and managed
  paths. V2 exercises the committed public plan, applied-from baseline, exact
  checkpoint paths, one unique bounded ancestor, state blob, managed
  identities, and later project-only commits.
- **Read boundary:** An ignored product sentinel is made unreadable and remains
  absent from the assessment manifest while upgrade assessment and apply
  complete. Manifest validation opens only allowlisted UTF-8 paths. Git-object
  comparison is restricted to managed paths and bounded ancestry metadata.
- **Refusal:** Tests cover missing v1 evidence, v1/v2 managed drift, malformed
  future state, legacy/partial/ambiguous classifier outcomes, unsafe remotes,
  detached direct targets, callbacks, attribute transforms, replacement refs,
  and manifest/path/canary failures. None widens into messy migration.
- **Result:** Passed in `node --test tests/toolkit-sync.test.mjs` (9/9).
- **Limitation:** The source-side v1 Finance evidence record is derived from
  archived accepted installation evidence. Its live target objects and current
  state have not been inspected; task 6 owns that separately invoked proof.

## Automated Evidence 2: Approved upgrade is deterministic and preserving

- **Plans/state:** V2 RFC 8785 payloads separate private roots/branches/refs
  from allowlisted public identity, operations, runtime, topology marker,
  validation, checkpoint, and recovery facts. Local-only targets receive no
  synthetic hosted identity or path digest. V2 state records applied-from
  baseline, predecessor identity, committed public plan, actual checkpoint
  path set, and managed blob identities.
- **Replay:** Assessment time is fixed. Apply recomputes the full plan and
  refuses target drift before writes. A delayed unchanged plan succeeds; later
  project-only commits remain eligible; managed drift fails closed.
- **Topology:** Direct clean-current-branch mutation is the default. Explicit
  optional-worktree tests bind an absent root/private ref and preserve the
  original checkout. Finance-specific path and branch defaults are absent.
- **Payload/integration:** Apply derives tracked distribution paths, composes or
  replaces only the canonical managed block, uses supported OpenSpec init or
  update under isolated configuration, rejects extra generated workflows, and
  verifies generated/projected recursive inventories.
- **Checkpoint/failure:** Tests stage exact changed paths, compare every index
  blob with helper candidates, create a local checkpoint, and verify parent,
  exact path set, state blob, clean status, and `HEAD`. A wrong checkpoint fact
  fails verification. Injected OpenSpec failure retains changed paths,
  completed operations, missing successful checkpoint, and non-destructive
  recovery choices.
- **Result:** Passed in the focused 9/9 Toolkit Sync suite.
- **Limitation:** The fixture checkpoint helper represents the governing
  skill's contained staging/checkpoint contract. Real Finance replay remains
  pending exact target invocation and mutation approval.

## Automated Evidence 3: Three quickstart paths are executable

- **Documents:** Added `.openspec-kit/docs/getting-started.md` and
  `.openspec-kit/docs/toolkit-upgrade.md`; replaced stale Finance-specific
  installation guidance; linked all three routes from source/kit entry points
  and the documentation index.
- **Shell proof:** `tests/toolkit-documentation.test.mjs` extracts and executes
  the documented local-project creation block. It proves an initial clean
  commit, no remote, and no persistent local Git identity. It also executes
  the existing-install and current-upgrade prerequisite blocks against matching
  disposable repositories.
- **Helper proof:** Disposable integrations install directly into both a
  local-only target and a target with one safe GitHub identity without changing
  remote configuration, then upgrade a valid v2 installation. Optional
  worktree behavior is exercised separately and is never hidden.
- **Authority proof:** Documentation states that naming the target grants the
  bounded read-only assessment, canary creation still needs exact Direction,
  and every target write/stage/checkpoint/recovery needs later exact Direction.
- **Result:** `node --test tests/toolkit-documentation.test.mjs` passed 3/3;
  the focused install/upgrade integrations passed.

## Documentation fresh-reader check

- **Passage:** Getting started, installation, upgrade, and only the direct
  source/kit/index entry passages.
- **Audience/task:** A Git-capable owner new to the kit choosing and safely
  following one of the three pathways.
- **Profile/harness:** `fresh-reader`; Codex internal subagent; selected and
  requested `gpt-5.6-terra` with low reasoning; fresh context; read-only. The
  host did not independently expose actual model/reasoning inside the reader
  packet, so actual configuration is recorded as unknown. No override or
  fallback.
- **Result:** Passed with no blocking findings. The reader reconstructed all
  three routes, source/target separation, no target GitHub requirement,
  invocation-authorized read boundary, canary and mutation gates, direct versus
  optional topology, valid-v1/v2-only upgrade, manual cleanup route,
  checkpoint-bound success, and recovery. It correctly routed the compatible
  local-only install to read-only assessment and stopped the incompatible
  Roadmap Kit repair/search/push request.
- **Disposition:** Accepted the nonblocking detached-`HEAD` finding by adding a
  helper refusal, exact command assertions, and a regression test. Accepted
  plain-language source immutability and assessment summaries. Added an early
  kit-README quickstart link. The root README already provides the requested
  early practical route, so no duplicate callout was added there.
- **Limitation:** Documentation-only restricted packet; it did not inspect
  implementation, broader links, runtime behavior, or a target repository.
- **Human Acceptance:** Human Acceptance 1–2 remain unclaimed and follow stable
  Change Review.

## Automated Evidence 4: Finance closes the real upgrade loop

- **Result:** Pending. Source execution deliberately stops before Finance
  assessment and mutation.
- **Required next evidence:** Invoke Toolkit Sync naming the exact Finance
  target and this immutable source checkpoint; validate or refuse the v1
  predecessor; present the exact plan; obtain separate mutation Direction;
  apply/checkpoint/verify; and link only portable public facts.
- **Boundary:** If Finance is unsupported, stop incomplete without messy
  migration. No source result below claims this evidence.

## Automated Evidence 5: Source contracts and documentation stay coherent

- **OpenSpec admission:** `node .openspec-kit/bin/openspec-preflight.mjs
  --change add-toolkit-upgrade` passed with resolved package
  `@fission-ai/openspec@1.8.0`, exact version 1.8.0, healthy Doctor with no
  status entries, package `spec-driven` schema, and package proposal/specs/
  design/tasks templates.
- **Change validation:** `openspec validate add-toolkit-upgrade --strict`
  passed. `openspec show add-toolkit-upgrade --json --deltas-only` completed for
  direct structured delta inspection. `skip_specs` remains absent.
- **Source suite:** Final `node --test tests/*.test.mjs` passed 60/60 after all
  detached-target, generated-shape, index-blob, and refusal assertions.
- **Focused suite:** Toolkit Sync, quickstart commands, distribution boundary,
  reusable OpenSpec documentation, links, managed-block parity, UTF-8 decoding,
  topology, state allowlist, and workflow inventories passed 17/17 before the
  final refinements; focused reruns after those refinements passed 12/12.
- **Inventory:** Current source contains ten generated `openspec-*` workflows
  and nine canonical `osgk-*` workflows. The trusted distribution remains only
  `.openspec-kit/` plus `.agents/skills/osgk-*/`.
- **Static checks:** `node --check .openspec-kit/bin/toolkit-sync.mjs`, strict
  UTF-8 decoding of changed documentation, stale Finance-default/broad-read
  searches, `git diff --check`, and exact entry-link tests passed.
- **Overlap:** `strengthen-project-exploration` remains a separate complete but
  unexecuted plan that overlaps workflow inventory. This change did not edit
  it; it must requalify after upgrade executes first.

## Requirement and task mapping

- Local-only identity, direct/optional topology, canonical v2 plans/state,
  preservation, checkpoint validity, failure/recovery, and quickstart behavior:
  helper, fingerprint/release-evidence configuration, Toolkit Sync skill,
  focused tests, and three linked guides.
- Invocation-authorized bounded reads, v1/v2 predecessor graphs,
  unsupported-state refusal, deterministic replay, and incoming-source trust:
  helper recognition/manifest functions, skill decision path, upgrade guide,
  and v1/v2/sentinel/refusal integrations.
- Tasks 1.1–5.3 are complete in this source delivery. Tasks 6.1–7.3 remain
  pending because they require the separately invoked Finance assessment,
  exact target mutation Direction, linked evidence, final review, and later
  acceptance steps.

## Source-ready checkpoint

Tasks 1.1–5.4 are completed by the immutable `execute:` checkpoint that
contains this record. Its exact commit and tree are verified immediately after
creation and reported in the execution handoff. No Finance assessment, target
mutation, acceptance, Change Review, completion, archive, push, publication,
deployment, or cleanup is included.

Immediately before checkpoint creation, the focused Toolkit Sync and
quickstart suite passed 12/12 and the complete source suite passed 60/60.
