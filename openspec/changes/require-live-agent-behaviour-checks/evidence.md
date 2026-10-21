# Delivery evidence

## Task 1.1 — shared live-behaviour rule

Implemented design D1 in the testing standard, with all ten subsections and
the method-order trigger. Existing recovery, Proof Method Gate and Model roles
remain canonical linked owners. `node --test tests/documentation-target-review.test.mjs`:
2 passed. `git diff --check`: passed. Direct comparison with D1 found no
meaning divergence. These checks establish structure and links, not agent behaviour.

### Writing reconciliation

Target: the new standard section and method-list trigger; readers are planners,
executors and reviewers choosing evidence. Rewrote the reviewed D1 outline into
an execution-oriented section: establish claims, prepare realistic conditions,
size and prompt runs, judge and recover, then resolve the model. Compared each
of the ten source items with the delivered section. Simplified the outline into
direct instructions; retained exact verdicts, limits, exceptions and stops for
precision. A second wording attempt changed “First run” to “Run … before the
batch” to make timing explicit. No unresolved meaning.

## Admission

Owner-approved execution at `21dc96c683a10288d8f6fe2c3b747e249004b389`.
Git and actual-session workspace checks passed; clean canonical non-primary
worktree. OpenSpec 1.14.1 exact-version preflight: ready, Doctor healthy,
Status and Apply ready, 0/10 initially complete. Other registered change
worktrees are separate lineages; evidence depends on this pinned plan and
this worktree's delivered files, not their uncommitted state. Publication
policy: balanced; no remote reliance or publication needed for local delivery.

## Task 1.2 — workflow hooks

Added one paragraph to Initiate's evidence-plan gate, one sentence after Plan
Review's proof-method guidance, and one bullet after Change Review's frozen
claims check. Direct diff inspection: 6, 3 and 4 added lines respectively;
no copied shared procedure. Link/anchor tests: 2 passed; diff whitespace passed.
Writing targets: those three hooks, for the corresponding workflow agents.
Rewrote D2 into local actions with canonical references, compared against D2,
and retained all required conditions. The concise “supports its verdict” was
chosen over “its verdict follows from them”; both require state/tool/transcript
support, not the agent's report. All three targets simplified; none unresolved.

## Task 1.3 — role configuration (partial)

Merged profiles load successfully: `live-check` has `workflows: []` and
`openrouter/~deepseek/deepseek-flash-latest` / `low`. Session-handoff tests:
40 passed. Added the reviewed name-read explanation to Model roles without
changing launch mappings. Writing target: that sentence, for standards users
resolving a named role. Rewrote D3 to put the required empty mapping and default
beside the name-read permission; retained the no-launch consequence. Compared
with D3: no meaning change or unresolved text.

**Automated Evidence 2 limitation:** `paseo provider models openrouter` failed:
`Failed to fetch models for openrouter: Unknown provider: openrouter`.
Read-only diagnosis: `pi --list-models deepseek` lists the exact approved
`openrouter/~deepseek/deepseek-flash-latest` alias. No settings changed, model
substituted, or paid run attempted. The plan's exact Paseo inventory check
remains unfulfilled; Pi route availability is separately observable.

## Task 2.2 — repository testing guidance

Added the live-check section and Oversight cross-reference per D4. It covers
scratch setup, script inputs and cleanup, canonical fetch/local push, inherited
trust, normal Pi extension, scenario entry, limits and reconsideration, plus
the complete reviewed surface list. Link/anchor checks: 2 passed. The script
it describes remains pending task 2.1; this is not a claim of usable setup yet.

Writing target: the new guide section and Oversight sentence, for repository
maintainers preparing checks. Rewrote D4's topic list into ordered preparation,
preflight, execution/capture and cleanup steps; kept shared rules at their
canonical link. Compared all D4 topics with the result, then simplified “The
helper proves only setup” to “SETUP-OK proves setup only” to avoid confusing
apparatus success with agent behaviour. Both targets simplified, none unresolved.

## Task 3.1 — Automated Evidence 1

- `openspec validate require-live-agent-behaviour-checks --strict`: passed on
  OpenSpec 1.14.1.
- `node --test` with every `ALL_TEST_FILES` entry from
  `scripts/test-inventory.mjs`: initial run 304 passed, 2 platform skips,
  1 failed file (`agent-action-runtime.test.mjs`) because this new worktree
  lacked its declared `@earendil-works/pi-coding-agent` dependency.
- Recovery cause: no local `node_modules`. Applied README's documented
  `npm install --ignore-scripts --package-lock=false --no-audit --no-fund`
  in this qualified worktree (128 packages, no tracked lockfile/settings
  change). Reran only `node --test tests/agent-action-runtime.test.mjs`:
  114 passed. Other groups' basis and assumptions did not change, so their
  passing results are preserved. No full rerun required.
- Final `node --test tests/documentation-target-review.test.mjs`: 2 passed.
- `git diff --check`: passed. Direct changed-path inventory contains only
  proposal Impact paths and this change's tasks/evidence. No accepted specs,
  generated upstream skills, settings or other change records modified.

These are structural and regression checks on the partial delivery, not live
behaviour proof or final validation of the unimplemented setup script.

## Execution escalation — Plan Review Stage 2 required

### E1 — scratch layout contradicts required placement

Task 2.1 / design D5 steps 1–5 put `change/<fixture>` in the primary clone at
`ROOT/repo`, while requiring that fixture to pass OSGK preflight. The actual
placement owner, `evaluateGitPlacement` in
`.openspec-kit/lib/governed-workspace.mjs`, refuses a target equal to the
repository primary root with `primary-checkout-mutation-refused`. Direct
invocation with D5-shaped primary-clone facts returned that exact blocked
result. The inventory's real preflight regression “generic Git placement
refuses mutation from the primary checkout” also passed.

No scratch or paid session was started; no costly correction was tried.
Changing branch names cannot repair this condition. A linked worktree for the
scenario, with a separate primary clone under the same scratch root, appears
the smallest faithful alternative, but revises D5's explicit reviewed layout
and the guide just delivered from D4. Do not bypass or stub placement.

**Recommendation:** Plan Review assess a bounded Change Update correcting the
scratch layout while preserving normal runtime/placement, the fixture premise,
all five claims, and the existing effect envelope. Reconcile Initiate's
standalone-main starting state with the setup layout before resumption.

### E2 — exact inventory command unsupported

Task 1.3 / Automated Evidence 2 require `paseo provider models openrouter`.
That command returns `Unknown provider: openrouter`. The actual planned
Pi route's read-only `pi --list-models deepseek` lists the exact approved
alias, so model unavailability has not been established. No fallback model,
provider settings change or run was attempted; no retry was justified.

**Recommendation:** Plan Review assess using Pi's own model inventory for the
Pi print-mode route, rather than silently calling the required Paseo check
passed. Otherwise the exact inventory prerequisite remains blocked.

### Scope, remaining work and checkpoint

Completed: 1.1, 1.2, 2.2, 3.1. Partial: 1.3 (configuration and 40 tests done;
exact inventory check blocked). Remaining: 1.3, 2.1, 4.1, 4.2, 4.3, 4.4.
Blocked: 1.3 by E2; 2.1 and 4.1–4.3 by E1. Task 4.4 has no scratch to clean
and no 4.1 trust baseline yet; it remains pending, not falsely completed.
No independent implementation work remains that avoids the unresolved setup
meaning. Five fixtures and all five observations remain unbuilt/unrun.
No scratch root, preflight session, scenario session, trust change, publication,
Windows action or real Paseo test session occurred. The live wall-clock budget
has not started. Keep all owner waivers as waived, never passed.

Plan-relative minimality: the standard is the sole shared rule owner; hooks
are thin references; the role adds no launch mapping. The guide supplies only
repository-specific setup and surfaces. No runner, registry, scoring system
or extra test apparatus was introduced. The script was not partially built
around a known impossible gate.

Checkpoint route: Execute owns this first partial-delivery mutation batch;
there is no prior execute working commit. Preserve reviewed plan checkpoint
`21dc96c683a10288d8f6fe2c3b747e249004b389` and create one `execute:` successor
with only the seven implementation/guidance paths plus this change's tasks
and evidence. A fresh Plan Review recipient needs a durable exact checkpoint;
no amendment, publication or integration. The next owner is Plan Review Stage 2,
not Change Review: delivery is incomplete. This record grants no correction
or scope change by itself.

Writing reconciliation for this evidence record: readers are the receiving
reviewer and resuming executor. Reworked chronological notes into per-task
proof and two cause/options/recommendation entries; retained exact commands,
results, limits and incomplete statuses. Compared with observations above;
no omitted failure or unresolved factual claim. All observations here are
local source/config/test results, not model behaviour or causal evidence.

## Resumed Execute — task 1.3 completed

Admission at `df6e4848`: clean canonical linked worktree; actual Paseo session
placement verified; OpenSpec 1.14.1 preflight ready and Doctor healthy. E1/E2
are closed by the stable reviewed correction. Other worktrees do not overlap
this pinned delivery or its evidence dependencies.

Automated Evidence 2: production `loadProfiles` returned the empty workflow
mapping and `openrouter/~deepseek/deepseek-flash-latest` / `low`.
`pi --list-models deepseek-flash` listed that exact alias; its warning about a
different configured pattern does not remove the listed alias. No model was
substituted. `node --test tests/session-handoff.test.mjs`: 40 passed.
This proves configuration and inventory, not successful paid model execution;
the underlying model build remains unknown.

Writing reconciliation: this resumed evidence entry is for reviewers and the
next executor. Replaced chronological command narration with admission, claim,
result and limitation; retained exact identifiers and warning context. No
protected meaning changed or unresolved wording remains.

## Task 2.1 — scratch setup apparatus

Implemented D5 in `scripts/live-check-setup.mjs`: primary main clone, linked
change worktree, separate auxiliary files and local bare push remote; fixture
commit, drop/forbid checks, launcher refusal, strict validation, preflight and
conditional archive rehearsal, inherited trust/hash checks, exact-route Pi
SETUP-OK and guarded cleanup. No scenario dispatch or scoring is included.
The script is not distributed and has no added dependency.

`node --check scripts/live-check-setup.mjs`: passed. `--help` lists all D5
inputs and cleanup. Invocation without `--commit`: exit 1, `commit-required`.
`git diff --check`: passed. Real fixture/setup proof remains task 4.1, not
claimed by these interface checks.

Plan-relative challenge: retained only the nine reviewed preparation steps;
reused production profile and trust readers, Git and the existing archive
rehearsal rather than introducing a fixture framework or tests of Git itself.
Help/error writing target: maintainers preparing a scratch. Rewrote the draft
help into inputs, layout, responsibility and retained-failure guidance; kept
exact CLI tokens and named failures. No unresolved meaning.
