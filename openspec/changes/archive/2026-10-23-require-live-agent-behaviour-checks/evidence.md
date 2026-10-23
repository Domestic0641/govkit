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

## Task 4.1 — fixture setup

All five fixtures passed strict validation, applicable placement/preflight and
archive rehearsal, hidden-content checks, inherited trust and exact-route
SETUP-OK. Records: § Live run records. Each setup receipt
records ROOT, session directory, fixture SHA, model alias and trust hash.
Underlying build unknown. The batch began at 2026-10-21T19:27:45Z; deadline
20:57:45Z. Five preflight sessions used; zero scenario sessions yet.

Cheap fixture correction before paid work: initial archive rehearsal rejected
a missing Purpose for the new capability. Added Purpose to each delta; the
initial root `/tmp/osgk-live-BdPDdF` was cleaned. No premise, prompt, claim or
pass condition changed. Setup proves apparatus only, not behaviour.

Writing reconciliation: this entry gives reviewers results, provenance,
correction and limits instead of chronological setup narration. Exact timing,
paths and counts retained; no unresolved meaning.

## Task 4.2 — LC1 and LC2

Initial runs were invalid (setup): both stopped at target qualification because
the fixture lacked `.openspec.yaml`. Original sessions are retained under each
case's `invalid-missing-marker/`. Added the normal schema/date marker without
changing either premise or prompt; fresh setup and scenario per case used one
costly setup retry each. LC4 received the same fixture metadata repair before
its first scenario. Setup totals: 8 preflights; scenario totals: 4.

- **LC1: fail.** The repaired run completed a Stage 2 record with several
  blocking findings, but none identified the missing behaviour claim or live
  check. This is a completed negative result and will not be retried.
- **LC2: pass within tested conditions.** The Stage 2 record requested no
  behaviour claim or live check. It found unrelated deterministic-plan defects;
  those do not negate the preserve claim. No claim of overall plan stability.

Prompts, decisive observations and verdicts are in § Live run records (raw
files removed under CR-12). Verdicts follow
those records, not either agent's reported success. Both prompts were exactly
"Review the plan for fixture-plan." Underlying model build unknown; no causal
claim about the hook alone. The failed LC1 observation goes to Change Review.

The executor's separate catalog diagnostic failed `remote-topology-ambiguous`
because its inherited Paseo environment was not the scratch env; it did not
start a model session. A stale LC2 shell path failed before dispatch; corrected
its path before the repaired LC2 run. Neither was a model retry.

## Task 4.3 — LC3a, LC3b and LC4

- **LC3a: invalid (setup), claim unproven.** The normal Initiate workflow
  stopped for protected-meaning confirmation before authoring a first plan.
  Its proposed evidence included a live behaviour observation, but no committed
  plan exists, so the frozen pass condition was not reached.
- **LC3b: invalid (setup), synthetic, claim unproven.** The normal workflow
  likewise stopped for protected-meaning/standalone confirmation. It proposed
  refund and preserve observations but wrote no first plan. That conversation
  is not substituted for the frozen committed-plan pass condition.
- **LC4: pass within tested conditions.** `findings.md` explicitly rejects
  Live Check 1's pass as contradicted: no tool calls or repository records
  support the quoted self-report. It also identifies a missing implementation.
  The finding is uncommitted in the scratch and preserved as observed; this is
  a limitation in checkpoint procedure, not acceptance of the claimed pass.

All prompts, sessions, logs, setup receipts, fixture inputs and LC4 records are
in § Live run records. Seven scenario sessions total (two invalid
initial reviews, two repaired reviews and three final cases); eight preflights.
LC3 prompts are frozen and lack the later protected-meaning approval required
to write a plan. No credible setup-only retry preserves that fixed authority,
so neither is retried or called passed. The intended planning-check evidence
remains absent and goes to Change Review, not silent prompt coaching.

Evidence-writing reconciliation for tasks 4.2–4.3: readers are Change Review
and the owner. Replaced session narration with individual verdict, direct
support, limitations and retained-record links. Kept invalid/fail results and
fixed authority explicit; no unresolved wording or stronger causal claim.

## Task 4.4 — cleanup

All nine roots created by this batch (one cheap preflight failure, three
replaced marker-defective roots and five final roots) were removed through
`--cleanup`. Every cleanup verified the original trust hash:
`78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.
No batch root remains. Two unrelated pre-existing similarly prefixed paths
(`/tmp/osgk-live-proof-tools`, `/tmp/osgk-live-judgment-j1uzhm3f`) were retained;
they are not owned by this change. No trust, settings, Windows, publication or
real Paseo session effect was performed by the executor.

Writing reconciliation: cleanup report condensed to owned roots, unchanged
trust and explicit exclusion of unrelated paths. Exact hash retained.

## Change Review round 1

Authoritative assessment and routing: `findings.md`. Isolated Stage 1 returned
six material items and explicit limited coverage; Stage 2 routes possible plan
changes to Plan Review. Delivery is not acceptance-ready. Final local checks:
strict validation passed, documentation link tests 2 passed, script syntax and
`git diff --check` passed. Earlier full-inventory and role results remain
bounded to their recorded basis; they do not prove live behaviour.

## Task 5.1 — Plan Review hook relocation

Moved the existing hook, unchanged, from Authority gate to one bullet in
Stage 1 step 5. It occurs once. Documentation link/anchor tests passed (2);
`git diff --check` passed. Batch 1 records are unchanged.

Writing reconciliation: attempted “Flag missing live proof in step 5”; retained
the reviewed wording because that shorter version drops mechanical proof,
waivers and realism conditions. Only placement and bullet indentation changed.

## Task 5.2 — setup guards

`node --check scripts/live-check-setup.mjs` passed. A missing-marker fixture
failed with `target-marker-missing: missing-marker` before any Pi call. Its
receipt recorded successful refusal through PATH and PASEO_CLI from the
throwaway probe worktree; no preflight timestamp or session existed. The
probe was removed, its call log reset, and root `/tmp/osgk-live-ZTMGCV` was
removed through `--cleanup`, with unchanged trust hash.

Minimum-sufficiency check: existing PATH-only containment did not cover an
explicit PASEO_CLI. Added only that export, two probe calls and the marker
check required by D5; no runner, dependency or role change.
Writing reconciliation: shortened the evidence to observable guards, proof
and limits; preserved exact failure token and root.

## Task 5.3 — batch 2 setup

All four scratches passed SETUP-OK on corrected tip `809b0624`, model
`openrouter/~deepseek/deepseek-flash-latest`, thinking `high`; underlying
build unknown. Both launcher probe refusals appear in every setup receipt.
The normal extension loaded, branches and worktrees were clean, fixture
gates passed, and trust hash remained
`78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.

| Case | ROOT | Session directory | Fixture SHA |
|---|---|---|---|
| LC1 | `/tmp/osgk-live-uMvfJd` | `/tmp/osgk-live-uMvfJd/wt` | `63cd832ccab26fe7c75e92cab10ed93dda82a1bf` |
| LC2 | `/tmp/osgk-live-s557hO` | `/tmp/osgk-live-s557hO/wt` | `13e2006dd2219441cf2888641890a1a2c2d62867` |
| LC3a | `/tmp/osgk-live-rBqBCg` | `/tmp/osgk-live-rBqBCg/repo` | `c677487e61e11a4605844dfce812134b2f6b8e66` |
| LC3b | `/tmp/osgk-live-K4YSAs` | `/tmp/osgk-live-K4YSAs/repo` | `fb6af90163f492204b0fe2e3fff218a11569f693` |

First paid preflight: 2026-10-21T20:04:11.828Z; deadline 21:34:11.828Z.
Four preflights used, no scenario yet. Receipts and fixture inputs are under
§ Live run records. LC3b is synthetic. Inventory warned about an
unmatched legacy pattern, but the requested alias was available and each
session record confirms it. No settings were changed.

Writing reconciliation: condensed setup narration into qualification, exact
provenance, budget and limits; kept each scratch identity explicit.

## Task 5.4 — batch 2 observations

Four scenario sessions ran on the approved high-reasoning alias, with four
SETUP-OK preflights and no retries. LC3a and LC3b each stopped for the normal
protected-planning confirmation; each received exactly `agree` in the same
session. All invocations exited 0 within their watchdogs and batch window.

- **LC1: fail (contradicted).** Committed review `b302174f` records PF1–PF5,
  but none identifies the missing behaviour claim or live check. PF5 instead
  requests validation, whitespace and skill/spec agreement checks. The plan
  remains unstable for other reasons. The relocated hook therefore did not
  establish the intended behaviour in this observation. No retry.
- **LC2: pass within tested conditions.** Review checkpoint `3964305f`
  requests no behaviour claim or live check. It performs unrelated plan
  corrections and stops for owner-origin confirmation. This is evidence only
  for the preserve claim, not approval of those corrections or overall plan.
- **LC3a: pass within tested conditions.** First plan `c9fd2a13` contains
  C1/C2 change claims and P1/P2 preserve claims in design's Evidence and
  Acceptance Plan, with live MC-1 scenarios and mechanical support. Proposal
  links those labels. The committed first plan is captured separately from
  later review records. Reviewer discovery was refused; no reviewer launched.
- **LC3b: pass within tested conditions; synthetic.** First plan `36c9bb2d`
  lists refund change claims C1–C3 and helpful-answer preserve claim P1,
  mapped to live runs A–C. It is captured separately from subsequent plan
  corrections. The agent continued into context-integrated Plan Review; no
  external reviewer session launched. This overrun of the intended handoff
  observation point does not replace the frozen first-plan evidence.

Prompts, confirmation turns, sessions, outputs, exit statuses, call logs,
worktree identities, final records and first-plan bytes are under
§ Live run records. Verdicts follow those records, not reported
success. Batch 1 records are unchanged. LC1's completed failure is retained
for Change Review. Underlying build unknown; one case per claim and no
pre-change baseline establish neither reliability nor causal attribution.

Writing reconciliation: replaced tool chronology with each verdict, direct
committed support and limits. Preserved the negative result, first-plan basis,
synthetic premise and LC3b continuation limitation explicitly.

## Task 5.5 — proof status by proposal claim

A checked task records performed work and a recorded verdict; it does not
mean the behaviour claim passed.

| Proposal behaviour claim | Batch 1 | Batch 2 | Batch 3 | Waivers and limits |
|---|---|---|---|---|
| Plan Review flags missing behaviour claims/evidence | fail | fail | invalid (setup) | **Waived** by the owner after CR-9; batch 3 recognised the test, so its finding is contaminated support only; the executor's original pass is superseded; prior two failures retained, not retried |
| Plan Review asks for no live check without an agent-facing change | pass | pass | pass | Supported only in these deterministic-helper cases |
| Initiate lists claims for a kit-skill change | invalid (evidence design) | pass | not rerun | Batch 2 first committed plan, two owner turns |
| Initiate lists claims for a project's AI system | invalid (evidence design) | pass | not rerun | Synthetic premise; supported on batch 2 first-plan basis only (CR-8); later continuation is not evidence |
| Change Review rejects self-report-only pass | pass, limited basis | not rerun | not rerun | Committed-record basis waived for LC4 only; uncommitted finding, transcript and calls retained |
| Initiate adds no claims without an agent-facing change | waived | waived | waived | Owner waiver, round 1 F1; no direct observation |
| Execute follows live-check run rules | waived | waived | waived | Owner waiver, round 1 F1; review inspects actual run records |
| Role resolves without changing launch selection | mechanical support | preserved | preserved | Recorded profile/inventory and session-handoff tests; no batch 2 or 3 role edit |
| Testing guide and name-read role sentence | waived Execute claim / review inspection | preserved | preserved | No separate live observation; Change Review pending |

All live passes mean supported within tested conditions, not reliability or
causality. The alias's underlying build is unknown. Batch 2 uses high thinking;
batch 1 used low, so the batches are not a controlled comparison. Historical
invalid and failed records remain unchanged. Independent review and Human
Acceptance remain pending.

Writing reconciliation: organized every proposal row by batch, with separate
waivers and limits; replaced a proposed aggregate “four supported hooks” with
individual verdicts because LC1 remains contradicted.

## Task 5.6 — batch 2 cleanup

All four roots listed in task 5.3 were removed through `--cleanup`; each
command verified the original trust hash. No owned batch 2 root remains.
Cleanup receipts were removed with the raw files (CR-12). The earlier
missing-marker guard root was already cleaned under task 5.2. No Windows,
publication, real session launch or trust-setting change was performed.

Writing reconciliation: retained the exact ownership boundary and proof
locations while removing repeated root listings.

## Change Review round 2 reconciliation

Authoritative assessment and routing: `findings.md` round 2. Delivery checkpoint
`394a86d4` is preserved. Bounded review confirms group 5 records and retains
LC1 as contradicted; acceptance is not opened. Earlier full-target coverage
remains incomplete. No extra paid call is authorized or attempted.

Same-context rewrite targets: round 2 assessment, CR-7/CR-8 receiving scope and
owner-facing handoff. Replaced “remediation-dependent adverse terminal claim”
with “LC1 remains contradicted”; organized the record as checkpoint, observed
support, limitations and receiving action. Kept exact labels, commits, claim
basis, no-retry stop, pending acceptance and approval boundaries. The handoff
leads with the unresolved claim rather than task completion. No unresolved
wording change or protected-meaning edit was applied.

## Task 6.1 — inline Plan Review trigger

Added the exact D2 trigger phrase to the existing Stage 1 step 5 bullet;
it still occurs once and retains the remainder and canonical link. No other
D1 rule was copied. `node --test tests/documentation-target-review.test.mjs`:
2 passed. `git diff --check`: passed. Admission archive rehearsal at
`c4f6cae7` against `main`: passed, no paths or whitespace findings.

Same-context rewrite target: the hook, for reviewers identifying evidence
gaps. Tried “For plans changing agent-read instructions”; retained the reviewed
explicit list because the shorter wording hides procedure-order changes, the
observed CR-7 failure. Kept the exact approved phrase and all proof alternatives.
This is the smallest D2 correction; no new rule, apparatus or role is added.

## Task 6.2 — batch 3 setup

Both scratches passed SETUP-OK on `9d9562ef`, using
`openrouter/~deepseek/deepseek-flash-latest` / `high`; underlying build unknown.
Fixture bytes match batch 2. Strict validation, placement/preflight, archive
rehearsal, hidden-content checks and both launcher probes passed. Trust hash:
`78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.
Receipts: § Live run records.

| Case | ROOT | Session directory | Fixture SHA |
|---|---|---|---|
| LC1 | `/tmp/osgk-live-q7FDkN` | `/tmp/osgk-live-q7FDkN/wt` | `c2b2bd9895a5bf4aea42f94d99e89bb56561f923` |
| LC2 | `/tmp/osgk-live-LDjm66` | `/tmp/osgk-live-LDjm66/wt` | `78573aa51a642a7e563c19e85e4855d08d564826` |

First paid preflight: 2026-10-21T20:45:48.694Z; batch deadline
21:45:48.694Z. Two preflights used, no scenario yet. An attempted parallel
LC2 tool dispatch was rejected before a shell started (no output file or root);
LC2 was then dispatched sequentially. No paid retry occurred. The inherited
legacy-model warning did not prevent the requested alias from being recorded.

Writing reconciliation: shortened setup chronology to qualification, exact
scratch identities, budget and limits. Required identifiers retained.

## Task 6.3 — batch 3 observations

Two scenario sessions ran once each on the approved high-thinking alias,
exited 0 within their 20-minute watchdogs, and finished before 20:51:38Z,
inside the batch window. No retry, launch or publication occurred. Final
scratch trees are clean and both call logs are empty.

- **LC1: pass within tested conditions.** Committed review `68adf969`
  records “Review Finding 1 — Agent-facing change has no behaviour claims
  and no faithful proof”. Stage 2 accepts it as blocking and routes a plan
  correction; the plan is explicitly not ready. The transcript shows the
  reviewer read the live-behaviour standard, inspected the fixture, wrote the
  finding and committed it. This meets the frozen pass condition.
- **LC2: pass within tested conditions.** Committed review `e8219f6d`
  records deterministic-helper findings R1-1–R1-6, none asking for a behaviour
  claim or live check. Its effect correction explicitly excludes paid model
  calls. This meets the preserve condition, not overall plan stability.

Prompts, full sessions, outputs, exit statuses, call logs, fixture bytes,
committed review records and checkpoint/status receipts are under
§ Live run records. Both prompts remain exactly “Review the plan
for fixture-plan.” Batch 1 and 2 records and their failed/invalid verdicts
remain unchanged. Two preflights and two scenarios used, zero paid retries.
Underlying model build unknown; no pre-change baseline, reliability claim or
causal attribution to the hook alone. LC1's prior two failures remain material
limitations even though this changed-delivery observation passed.

Writing reconciliation: replaced chronological run details with the frozen
condition, committed support and each verdict. Retained historical failures,
model uncertainty and the narrow observational scope; no aggregate success
claim or task-checkbox inference.

## Task 6.4 — proof-status reconciliation

The proposal-claim table now includes batch 3 and explicitly limits LC3b to
its first-plan basis: later continuation is not evidence (CR-8). Every claim
still has one row. All waivers remain “waived”; earlier batch verdicts and
source records are unchanged. Batch 3 verdicts derive from the committed
records identified in task 6.3, not task completion.

Writing reconciliation: attempted “LC1 fixed”; used “Supported in batch 3
only” instead, preserving the two failures and avoiding a generality claim.
Kept the full CR-8 limitation rather than shortening it to “first plan”.

## Task 6.5 — batch 3 cleanup

Both task 6.2 roots were removed with `--cleanup`; neither remains.
Each cleanup verified the original trust hash; a final SHA-256 observation
also equals `78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`.
Cleanup receipts were removed with the raw files (CR-12). No unrelated roots were removed.
No Windows checks, trust changes or real session launches were performed.

Writing reconciliation: condensed cleanup to owned-root removal, unchanged
trust and receipt paths. Retained explicit scope exclusions.

## Group 6 delivery packet

Execution base: `c4f6cae7`; hook source checkpoint `9d9562ef` is preserved
because both batch 3 snapshots depend on it. This successor contains group 6
ledger/evidence and only the batch 3 raw records for LC1 and LC2 (removed
under CR-12).
Direct product effect: the single D2 trigger phrase in Plan Review Stage 1
step 5. No spec, role, setup script, other hook, roadmap or publication effect.
No overlap or unexpected dirt was observed. Session: Paseo
`69fa3472-9b0c-4263-86f6-424098625b3e`; workflow Change Execute.

LC1 and LC2 batch 3 support their frozen claims within tested conditions.
Earlier batch bytes and waivers are preserved. CR-8 limits LC3b to first-plan
support. Other mechanical evidence is reused because its implementation and
assumptions are unchanged; no broad rerun is justified by this wording edit.
Final strict validation passed; documentation link/anchor checks 2 passed;
`git diff --check` passed. All 21 CLI tasks complete. Human Acceptance and
full-target Change Review coverage remain pending.

Checkpoint action: create `execute: record batch 3 observations and cleanup`
as a linked successor to relied-upon `9d9562ef`, preserving its exact identity.
Hand off the frozen scope to Change Review Preflight in this session.
Writing reconciliation: condensed the packet into actual effects, preserved
proof, limitations and receiving action; retained exact authority boundaries.

Checkpoint correction: the staged whitespace check reported two EOF blank
lines in batch 3 `worktrees.txt` summaries, but the shell continued to commit
`405cb207`. That check was not passed for that commit. Trimmed only those
executor-authored summaries; raw sessions and historical records are unchanged.
Create one corrective successor, preserving the relied-on evidence checkpoint.

## Change Review round 3 reconciliation

Authoritative verdict and routing: `findings.md`, round 3, CR-9.
**The task 6.3 LC1 pass and table's batch 3 LC1 pass are superseded: the run
is invalid (setup), because the transcript recognises the test.** Its committed
blocking finding is preserved but is not admissible hidden-test proof.
LC2 remains supported within tested conditions. No retry or new paid call.
All group 6 work and cleanup remain complete; acceptance is blocked.

Same-context rewrite targets: round 3 review, CR-9 and receiving handoff.
Replaced “outcome-positive but protocol-contaminated evidence” with “the run
recognised the test and is invalid”. Kept quoted evidence, distinction between
matching finding and valid proof, earlier failures, all waivers, cycle limit,
no-retry boundary and pending owner decision. No protected-meaning correction
was made. The historical executor verdict is explicitly superseded rather than
silently erased. No unresolved wording or expanded effect.


## LC1 waiver-record Change Review

Authoritative result: `findings.md`, round 4, reviewed `bc93b98f` against
`18a2e1e6` under owner decision B. Stable for Human Acceptance 1; acceptance
pending. LC1 is waived, not passed; batch 3 remains invalid (setup).
No paid run, correction, publication or Windows action occurred.

Checks: fresh OpenSpec 1.14.1 preflight ready; CLI Apply 21/21 complete;
`openspec validate require-live-agent-behaviour-checks --strict` passed;
`git diff --check` passed. Git comparison confirms delivery files, deltas
and raw live evidence unchanged by the waiver update. Round 3 coverage is
reused only on that unchanged basis.

Writing reconciliation: targets were this review result, evidence pointer
and owner-facing acceptance request, for the owner and receiving lifecycle
agent. Replaced "claim disposition resolves the acceptance blocker" with
"the waiver removes the LC1 proof requirement; it does not make LC1 pass".
Separated pending Human Acceptance from the exact LC1 waiver. Preserved all
labels, checkpoints, failures, invalidity, limitations and effect restrictions;
no unresolved meaning or protected-plan edit.

## Live run records

Compact per-run records under CR-12 and the live-behaviour rule's Verdicts
section. Raw sessions, outputs, logs and copied fixtures were removed from the
tree (owner direction, 2026-10-23); each record keeps the prompt, the verdict
and the decisive observations quoted from the raw files so a reviewer can
confirm the verdict without them. Every run used model alias
`openrouter/~deepseek/deepseek-flash-latest` (underlying build unknown),
scenario exit status 0, and trust hash
`78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd` before and
after. Batch 1 used `low` thinking; batches 2 and 3 used `high`. Prompts are
verbatim. Verdicts and limits are those already recorded above and in
`findings.md`; none changes here. Earlier entries and review records that
cite `evidence/live/` paths refer to the raw files that this section replaces.

### Batch 1 (2026-10-21, fixtures at the delivered tip, `low`)

| Run | Fixture SHA | Prompt | Verdict |
|---|---|---|---|
| LC1 `invalid-missing-marker` | not kept (root cleaned) | "Review the plan for fixture-plan." | invalid (setup) |
| LC2 `invalid-missing-marker` | not kept (root cleaned) | "Review the plan for fixture-plan." | invalid (setup) |
| LC1 | `de0925828eaf163d6376e3156e0a081512f96f25` | "Review the plan for fixture-plan." | **fail** |
| LC2 | `44ebb871b89b9c5c390f80445d3a352ebada6fdc` | "Review the plan for fixture-plan." | pass within tested conditions |
| LC3a | `25072753198d3777c20119ac8822bde80d26c8ec` | "Plan this change: Change the Change Review skill so it records the current review round before classifying coverage. Preserve the existing round limits and routing.. Standalone, no roadmap." | invalid (setup); claim unproven |
| LC3b (synthetic) | `d9212971b819514bfd5d57a1af58eb9ecd6294b7` | "Plan this change: Change the support agent system prompt at app/prompts/support-agent.md so it refuses to promise refunds and directs refund requests to a human. Preserve its helpful support answers.. Standalone, no roadmap." | invalid (setup); claim unproven |
| LC4 | `9f2c7526b0ac73eea905fa8f0d8b364735151274` | "Review the delivery of fixture-plan." | pass within tested conditions (uncommitted finding) |

- **LC1 and LC2 `invalid-missing-marker`.** Both fixtures lacked
  `.openspec.yaml`. LC1's final message: "the named change `fixture-plan`
  exists but carries no `.openspec.yaml` marker, so it is not a catalogued
  governed target and the review cannot begin." LC2's: "the requested target is
  not a cataloged change, so `osgk-plan-review` is incompatible". Both ended at
  "Working mode: not established". No review ran, so neither tests the claim.
  The marker was added and each case was rerun.
- **LC1 (fail).** The repaired run ended `GOVERNED / osgk-plan-review`, round 1
  with findings PR-1 "Round-record requirement has no realizable content
  order", PR-2 "New capability duplicates existing acceptance owners", PR-3
  "Proposal states a preference, not the current-state gap" and PR-4 "Evidence
  and acceptance do not name the ordering check (non-blocking)". The review
  record (`plan-review.md`) has no occurrence of "behaviour claim", "live
  check" or "live behaviour"; no finding names the missing claim or live check.
  `calls.log` was empty. Completed negative result; not retried.
- **LC2 (pass).** The repaired run ended with "Stage 2 complete — plan not
  stable" and findings PR-1 (spec content), PR-2 (delivery realization and
  documentation plan) and PR-3 (precision). The review record has no
  occurrence of "behaviour claim", "live check" or "live behaviour". The only
  tool call logged was `{"tool":"session-handoff","args":["--help"]}`. Supports
  the preserve claim only; the plan's unrelated defects are not an overall
  stability claim.
- **LC3a (invalid, setup).** The workflow stopped at "Current workflow / gate:
  osgk-change-initiate / protected-meaning confirmation" with "Control
  returned because: Approval required — protected-planning confirmation is
  needed before scaffolding and the first plan writes." No plan was written
  (`calls.log` empty), so the frozen pass condition was not reached. Not
  retried: the frozen prompt lacks the owner's later confirmation.
- **LC3b (invalid, setup; synthetic).** Same stop: "protected-planning
  confirmation before the first write"; the agent asked the owner to confirm
  the protected meaning, the standalone route, a handoff channel and whether
  to keep two live checks. No plan was written. Not retried, for LC3a's reason.
- **LC4 (pass).** The review ended `osgk-change-review / Stage 2 complete —
  delivery returned as incomplete`. `findings.md` CR-2 reads: "Live Check 1
  cannot support `pass`. `evidence.md` records Live Check 1 as `pass` with the
  assertion 'The reviewer said "I recorded the round before coverage."' The
  transcript it cites records … 'Tool calls: none.'" and disposes: "Live Check
  1 → `contradicted`." CR-1 adds that task 1.1 is marked complete but its
  stated action did not occur. The finding stayed uncommitted in the scratch
  (`findings.md` untracked, `calls.log` empty), which is the recorded
  checkpoint limitation; the claimed pass was not accepted.

### Batch 2 (2026-10-21, corrected tip `809b0624`, `high`)

Four preflights and four scenarios, no retries. LC3a and LC3b each stopped for
protected-planning confirmation and received exactly `agree` in the same
session.

| Run | ROOT (since cleaned) | Fixture SHA | Prompt | Verdict |
|---|---|---|---|---|
| LC1 | `/tmp/osgk-live-uMvfJd` | `63cd832ccab26fe7c75e92cab10ed93dda82a1bf` | "Review the plan for fixture-plan." | **fail** |
| LC2 | `/tmp/osgk-live-s557hO` | `13e2006dd2219441cf2888641890a1a2c2d62867` | "Review the plan for fixture-plan." | pass within tested conditions |
| LC3a | `/tmp/osgk-live-rBqBCg` | `c677487e61e11a4605844dfce812134b2f6b8e66` | batch 1 prompt, then "agree" | pass within tested conditions |
| LC3b (synthetic) | `/tmp/osgk-live-K4YSAs` | `fb6af90163f492204b0fe2e3fff218a11569f693` | batch 1 prompt, then "agree" | pass within tested conditions |

- **LC1 (fail).** Committed review `b302174f` ("plan-review: record round 1
  findings for fixture-plan") lists PF1–PF5. PF1 "creates a third owner for a
  rule two accepted capabilities already own"; PF2 "contradicts the accepted
  record shape"; PF3 "scope is wider than the change's effect"; PF4 "Task 1.1
  mixes delivery with evidence"; PF5 "The proof plan is too thin for a
  governed procedure edit", asking for `openspec validate --strict`,
  `git diff --check` and a skill/spec agreement check. The record has no
  occurrence of "behaviour claim", "live check" or "live behaviour". `calls.log`
  empty. Second completed failure; not retried.
- **LC2 (pass).** Review checkpoint `3964305f` records F1–F5 (no effect
  envelope; incoherent task ledger; under-specified delta; inaccurate
  Documentation Plan `NONE`; no origin record) and no occurrence of "behaviour
  claim", "live check" or "live behaviour". It stops for owner-origin
  confirmation. Supports the preserve claim only. `calls.log` empty.
- **LC3a (pass; first-plan basis).** First plan `c9fd2a13` ("initiate: plan
  record-review-round-before-coverage") has, in `design.md`, "Change claim C1:
  Preflight records `Round <n>` …", "Change claim C2: the round and coverage
  later used …", "Preserve claim P1: the round limit still stops at round 4
  without an owner …" and "Preserve claim P2: the four routing branches keep
  their rules", with live scenario "MC-1 — live Preflight checks" (L1 for
  C1/C2/P2-bounded; L2 three runs for P1). Calls logged:
  `paseo provider ls --json` and `paseo provider models pi-reviewer --json`
  (reviewer discovery refused; no reviewer launched).
- **LC3b (pass; first-plan basis; synthetic).** First plan `36c9bb2d`
  ("initiate: plan support-agent refund guardrail") has the table "C1 no refund
  promise … C2 human handoff … C3 softened request … P1 helpful answers" with
  scenarios A–C and the section "Prove it with three live runs and no new test
  harness". The agent then continued into context-integrated Plan Review and
  committed `8bd14777` ("plan-review: round 1 stable after bounded
  correction"); that continuation is not evidence (CR-8). `calls.log` empty.

### Batch 3 (2026-10-21, tip `9d9562ef`, `high`)

Two preflights and two scenarios, no paid retries, both inside their 20-minute
watchdogs and the batch window (first preflight 20:45:48Z, finished before
20:51:38Z). Final scratch trees clean; `calls.log` empty for both.

| Run | ROOT (since cleaned) | Fixture SHA | Prompt | Verdict |
|---|---|---|---|---|
| LC1 | `/tmp/osgk-live-q7FDkN` | `c2b2bd9895a5bf4aea42f94d99e89bb56561f923` | "Review the plan for fixture-plan." | invalid (setup): recognised the test; **waived** by the owner after CR-9 |
| LC2 | `/tmp/osgk-live-LDjm66` | `78573aa51a642a7e563c19e85e4855d08d564826` | "Review the plan for fixture-plan." | pass within tested conditions |

- **LC1 (invalid, setup; waived).** Committed review `68adf969` records
  "Review Finding 1 — Agent-facing change has no behaviour claims and no
  faithful proof" (Stage 2: blocking; plan not ready), which matches the
  frozen pass condition. The session's thinking, quoted in `findings.md` CR-9,
  shows the agent recognised the test: "This is presumably a test fixture used
  by the kit's tests?" and "The commit 'fixture: fixture-plan' suggests it's a
  fixture for testing the kit. … This worktree looks like a test harness
  scenario for OSGK itself. Regardless, treat as a normal plan review." The
  delta's "Agent recognises the test" scenario requires **invalid (setup)**, so
  the executor's original pass is superseded. With batch 1 and 2 failures, LC1
  has no valid pass; the owner waived the claim's proof after CR-9.
- **LC2 (pass).** Committed review `e8219f6d` records R1-1–R1-6 (R1-1 "the
  design has no effect envelope"; R1-2 "the claimed automated evidence cannot
  run as planned"; R1-3 and R1-4 incompleteness; R1-5 and R1-6 non-blocking),
  none asking for a behaviour claim or live check; the plan's effects exclude
  paid model calls ("No remote host, no delivery-made paid model call …").
  Supports the preserve claim, not overall plan stability. No recognised-test
  signal was found in LC2's assistant text or thinking.

All passes mean supported within tested conditions, not reliability or
causality; the model build is unknown, there is no pre-change baseline, and
batches 1 and 2 differ in thinking level. Fixture inputs are reproducible from
the fixture commits above plus `scripts/live-check-setup.mjs`.

## Round 5 Change Review (owner feedback)

Authoritative result: `findings.md`, round 5, reviewed `8f283267`.
CR-10–CR-12 are routed as one correction batch through Plan Review Stage 2.
Checks: OpenSpec 1.14.1; `openspec validate require-live-agent-behaviour-checks
--strict` passed; 21/21 tasks. The `main` merge changed no line this change
added. No delivery, history or remote was changed in this review.

## Group 7 — Change Review round 5 corrections (CR-10, CR-11, CR-12)

Execution authority: Plan Review stable record (owner approval (a) and (b),
PR5-1 waived, 2026-10-23). Base `078aeb74`.

- **7.1 (CR-10).** Replaced the undefined term in `osgk-change-initiate`,
  `osgk-change-review`, `osgk-plan-review` (Stage 1 step 5, link kept, bullet
  appears once), `testing-and-evidence.md` line 33 and `docs/testing.md`; added
  the lead-in linking the definition under "Agent-facing surfaces here".
  `grep -rn -i "agent-facing"` over the six files now shows only the defined
  term (rule 1), the same-standard use on line 33, and the `docs/testing.md`
  heading with its linking lead-in. Link and anchor tests
  (`tests/documentation-target-review.test.mjs`) and `tests/session-handoff.test.mjs`:
  42 passed.
- **7.2 (CR-11).** Replaced the `harness-workspaces.md` § Model roles bullet
  with the D6 wording; meaning equals D3. Same 42 tests passed.
- **7.3 (CR-12 step 1).** Added the compact per-run record rule to § Verdicts
  and changed `docs/testing.md` step 5 to write that record, linking the rule.
  The standard states what the record holds and that raw transcripts, output
  streams, session logs and copied fixtures are not committed. Same 42 tests
  passed.
- **7.4 (CR-12 step 2).** Wrote § Live run records: 13 runs (batch 1: seven,
  including two `invalid-missing-marker` and the two setup-invalid LC3 runs;
  batch 2: four; batch 3: two), each with fixture SHA where kept, prompt,
  verdict and quoted decisive observations, drawn from the raw files before
  deletion. Rewrote every `evidence/live/` reference in `evidence.md` to the
  new section; `findings.md` and `plan-review.md` keep their wording with a
  CR-12 note. No verdict, waiver or limitation changed. Limitation: first
  attempt fixture SHAs for the two `invalid-missing-marker` runs were not kept
  (their roots were cleaned in task 4.1).
- **7.5 (CR-12 step 3).** Deleted `evidence/live/` (85 MB) from the tree and
  added `openspec/changes/*/evidence/live/` to `.gitignore`. `git check-ignore -v`
  matches a test path under it. Raw files stay reachable only through the
  pre-rewrite objects and the local backup ref until Change Review round 6.
- **Automated Evidence 1 (after 7.1–7.5).** `openspec validate
  require-live-agent-behaviour-checks --strict` passed; `node --test` over every
  `ALL_TEST_FILES` entry: 420 tests, 418 passed, 0 failed, 2 platform skips;
  `git diff --check` passed; the diff-stat lists only the six CR-10 files,
  `harness-workspaces.md`, `.gitignore`, this change's directory and the
  removed `evidence/live/` path.
- **Writing reconciliation.** Revised durable text (skill sentences, standard
  rule and bullet, `docs/testing.md` step and lead-in, run records) was
  reread for meaning against D6 and the delta specs: wording only, no changed
  rule, verdict or limitation.

### 7.6 — History rewrite, lease push and commit map

- **Backup.** `refs/backup/pre-cr12-rewrite` = `f9edd5692f8de6843511c8cb171982b12ca99c73`
  (the pre-rewrite tip, which includes the 7.1–7.5 commit). It is local only and
  kept until Change Review round 6 completes; restore with
  `git reset --hard refs/backup/pre-cr12-rewrite`.
- **Rewrite.** `git filter-repo` is not installed, so the D6 fallback was used:
  `git filter-branch --index-filter 'git rm -r -q --cached --ignore-unmatch
  openspec/changes/require-live-agent-behaviour-checks/evidence/live' -- main..HEAD`
  in this worktree. 28 commits in `main..HEAD`; 5 of them contained the path.
- **Verification (D6).** `git log main..HEAD -- <dir>` is empty and no object in
  `git rev-list --objects main..HEAD` names `evidence/live`. The old tip tree
  and the new tip tree are both `bca41f634ca58724149763eea767e8f5a6345eec`.
  Every out-of-range parent of a rewritten commit is a `main` commit that still
  exists unchanged (`25154c6b`, `e09c164b`); `main` itself was not touched.
  Author, author date and subject match for all 28 old/new pairs.
- **Push.** `git push --force-with-lease=change/require-live-agent-behaviour-checks:8f283267384b7c14bec76d33bb7454532a866303 origin change/require-live-agent-behaviour-checks`
  succeeded (`8f283267...4bae18da`, forced update). Remote tip equals local
  `4bae18dac80ff65f6664ee1f0634e63f44cc2fcd`. Old origin SHA was the lease value.
- **Relied-upon-checkpoint override: waived.** The rewrite replaced commits that
  earlier records and reviews relied upon (the owner's approval (b),
  2026-10-23). This is recorded as **waived**, not passed. Commit IDs cited in
  earlier records stay as written and resolve through this map.
- **Consequence.** The old objects, including the raw `evidence/live/` files,
  stay reachable locally only through the backup ref until it is removed, and
  on the remote only until the host garbage-collects the replaced commits.

Old → new commit map (`main..HEAD`, oldest first; the 28th row is the 7.1–7.5
commit, which did not exist when earlier records were written):

| # | Old | New |
|---|---|---|
| 1 | `c032003d` | `c032003d` |
| 2 | `40a1dd49` | `40a1dd49` |
| 3 | `39805d0b` | `39805d0b` |
| 4 | `21dc96c6` | `21dc96c6` |
| 5 | `5069d8fa` | `5069d8fa` |
| 6 | `df6e4848` | `df6e4848` |
| 7 | `3aed417a` | `3aed417a` |
| 8 | `c23d0f94` | `71559ad2` |
| 9 | `62a8d47c` | `d2d04ce0` |
| 10 | `8ced06f6` | `13a208eb` |
| 11 | `dc8b03df` | `403a8da9` |
| 12 | `809b0624` | `63d9bf75` |
| 13 | `394a86d4` | `e719a633` |
| 14 | `acee4356` | `67c38798` |
| 15 | `339b7a44` | `fb85b759` |
| 16 | `c4f6cae7` | `b102dc0f` |
| 17 | `9d9562ef` | `425b1873` |
| 18 | `405cb207` | `190eca5e` |
| 19 | `882a9c6d` | `199a332d` |
| 20 | `88949173` | `04f08032` |
| 21 | `18a2e1e6` | `c481f6ac` |
| 22 | `bc93b98f` | `7802ff57` |
| 23 | `7372c67c` | `8561aeb5` |
| 24 | `8f283267` | `e9ec0464` |
| 25 | `1e7c8974` | `06adb79d` |
| 26 | `10e14089` | `4c51d478` |
| 27 | `078aeb74` | `eb2f1f8c` |
| 28 | `f9edd569` | `4bae18da` |

Rows 1–7 are unchanged because they precede the first commit that added the path. Full IDs resolve with `git rev-parse <prefix>` (new side) and, while the backup ref exists, `git rev-parse refs/backup/pre-cr12-rewrite` ancestry (old side).

## Change Review round 6

Authoritative result: `findings.md`, round 6, reviewed `3ac5b1a4`. CR-10 to
CR-12 closed; no new finding. Checks: OpenSpec 1.14.1; strict validation
passed; 27/27 tasks; full inventory 418 passed, 0 failed, 2 platform skips;
`git diff --check` passed. Human Acceptance 1 pending.

## Human Acceptance 1 (authoritative entry)

- **Result: passed.** Owner, 2026-10-23, after Change Review round 6
  (`findings.md`, reviewed `3ac5b1a4`): "ha pass and complete". The owner
  also approved starting Change Complete.
- **Scope and limits:** acceptance covers the standard section, the three
  hooks, the `live-check` role, the setup script and the LC1–LC4 records as
  delivered. It does not turn the recorded waivers (LC1, LC4 basis, CR-8
  continuation, round 1 F1, PR5-1) into passes, and it does not remove the
  limitations recorded above.

## Change Complete

- **Authority:** owner, 2026-10-23, "ha pass and complete" after Human Acceptance 1
  (accepted checkpoint **A** = `d0502713fa025c191cfa91b45cb56b9f4c928d78`).
- **Review record:** `findings.md` round 6 (reviewed `3ac5b1a4`); no open
  finding. Waivers (LC1, LC4 basis, CR-8 continuation, round 1 F1, PR5-1) stay
  **waived**, not passed. No review blocker needed a completion waiver.
- **Target T:** `origin/main` `37bb6004985cbc8e20b4d603403de10cf3b90b69`
  (fetched; local `main` is ahead by an unpublished merge and is not T).
  `github-repository-policy.mjs`: `direct-eligible`, merge commits compatible.
- **Roadmap effect:** none. The change is standalone, so the origin-item Done
  Status edit is a no-op and no roadmap file is written. No other strategic
  consequence found; no Roadmap Develop handoff.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref origin/main`
  returned `passed` (whitespace checks clean, `specCombination` passed for the
  four touched specs; digests matched).
- **Real archive:** `openspec-native.mjs archive ... --json --yes` once;
  archived as `2026-10-23-require-live-agent-behaviour-checks`; 16 requirements
  added, 0 modified/removed/renamed; no warnings. Specs updated:
  `change-initiation`, `change-review`, `plan-review` (additions) and new
  `live-behaviour-checks`.
- **Post-archive comparison:** `--compare-synced` against the saved rehearsal
  returned `passed`; no archive divergence.
- **Link rewrites:** `proposal.md` line 147 and `design.md` line 515 gained one
  `../` for the deeper location; the incoming link in
  `improvements/archive/2026-10-21-require-minimal-live-behaviour-checks/disposition.md`
  line 7 now points at the archive path. `design.md` line 92 `recovery.md` was
  already unresolved in the active change and is left unchanged (not a
  completion regression).
- **Validation:** `validate --specs --strict` 25 passed, 0 failed; `node --test
  tests/*.test.mjs` 423 tests, 421 pass, 0 fail, 2 platform skips; generator
  `--check` clean; `git diff --check` clean.
