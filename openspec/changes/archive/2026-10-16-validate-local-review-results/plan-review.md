# Plan Review

## Round 1: baseline `ed62b7550e6da88699e65d9d5ace75a54260ef87`

- **Entry:** automatic handoff from Change Initiate.
- **Preflight:** branch `change/validate-local-review-results`, base `main` /
  `4aa43e9e`, clean worktree. The plan is complete (`isPlanningComplete: true`).
  Strict validation passed.
- **Archive rehearsal** (`--target-ref main`): the first run on the earlier
  `initiate:` commit returned `specs-invalid`, because three MODIFIED
  requirement texts were over 500 characters. That commit had not been relied
  on. I shortened the texts and amended it to `ed62b755`. A rerun on
  `ed62b755` returned `passed`.
- **Classification:** coverage `new`, rigor Focused, isolated Stage 1.
- **Reviewer:** the owner chose local, Opus 5.5 / low ("Opus 5.5 low").
  - Requested: `pi-reviewer` / `claude-bridge/claude-opus-5-5` / `low`.
  - Observed: the same.
  - Label: `paseo-session: contained (pi-reviewer)`, session
    `f45b25ca-0298-4534-94ea-24e677027e6a`.
  - Post-check `completed` and cleanup `true`. The post-check cannot detect
    pushes or writes outside the worktree.
- **Result:** `completed` / `review-collected`.
- **`skip_specs`:** not set. A `governed-review` delta exists because accepted
  behavior changes. The classification holds.

### Stage 2 dispositions

| Item | Disposition | Correction |
| --- | --- | --- |
| F1: a flagged `completed` result carries no external handoff for the unusable route | Accepted, plan defect | Design Decision 1: `review-collected-with-warnings` carries `manualHandoff` plus the external flags. Task 1.1, task 1.4(b) and the spec scenario updated. |
| F2: a missing packet tail makes the whole log the "reviewer text" | Accepted, plan defect | Refuse with `review-result-unlocated`. Design, spec and task 1.4(f) updated. |
| F3: the Limitations regex matches prose | Accepted | Only section-shaped heading, bold or label lines count. Design, spec and task 1.4(g) updated. |
| F4: `withinLimit` is always true | Accepted, adjusted | Report `bytes` and `limit` instead. This keeps the owner's size information. |
| F5: the shipped Stage 1 contract may say "malformed" | Rejected after verification | `review-and-response.md:299` is in *Freeze a contained packet* (lines 176–320). The Stage 1 contract starts at line 321. Its line 360 ("returns only material findings and limitations") matches the new identity sentence. Task 2.1 already revises line 299. |

The reviewer's limitations are recorded: it did not read the tests, skills,
profile standard or base spec, and ran nothing. Preflight and the verification
below covered those directly.

None of the corrections changes the confirmed outcome. They make the unusable
fallback and the safety refusals exact. The minimum-sufficiency comparison is
unchanged: no work was added beyond the confirmed four-part outcome.

**Route:** the corrections are exact and in scope, so they go through Change
Update to Plan Review, in the same context, as an `update:` successor.

## Round 2: correction successor

- **Coverage:** `bounded` (only design Decision 1, tasks 1.1 and 1.4, and two
  ADDED-spec texts and scenarios changed). Rigor is Verification, with
  context-integrated Stage 1.
- **Verification:**
  - Each accepted finding appears with its decision-bearing detail in the
    design, the tasks and the spec.
  - The tasks name exact reasons, fields and test cases.
  - Strict validation passed. The archive rehearsal against `main` passed.
- **New defects:** none found.

### Acceptance preview

- **Automated evidence:** the focused `node --test tests/session-handoff.test.mjs`
  cases 1.4(a)–(h), including the incident-shaped `**Limitation 1:` regression;
  the full `npm test`; strict OpenSpec validation; and `git diff --check`.
- **Human acceptance:** none required. Live Paseo and model behavior is out of
  scope; the dispatch path is unchanged and already covered.

**Result:** stable. Change Execute needs separate owner authority.


## Round 3: Execute admission correction

### F6: missing-limitations scenario contradicts the frozen fallback

- **Source:** Execute admission at `ca82ca747492f2fdf74c5d69e7cc2092be04a49c`,
  Pi session `01a14503-836a-7398-a6a0-1689d866400a`.
- **Verified concern:** the ADDED requirement's missing-limitations scenario
  forbids the handoff that design Decision 1, task 1.4(b), and accepted F1
  require. This blocks faithful implementation of those interfaces.
- **Disposition:** accept / plan correction. Replace only the scenario's
  no-handoff clause with the frozen handoff for an unusable decision.
- **Authority:** the owner answered “Okay, I approve that” to the request to
  correct this scenario to match the design and tests, then validate and review
  the correction before execution.
- **Scope:** `specs/governed-review/spec.md` and this record in the selected
  change. Preserve all other requirements, design decisions, tasks, safety
  refusals, proof obligations, acceptance, dependencies and non-goals. No
  roadmap, host, publication, security or permission effects.
- **Route:** Change Update → Plan Review → resume the already-authorized
  Change Execute only after stable review.
- **Rewrite reconciliation:** replaced the contradictory clause with a direct
  statement of when the handoff is used; retained exact scenario and interface
  meaning from Decision 1. This record was rewritten to separate evidence,
  disposition, authority and consequences without adding scope.
- **Checkpoint action:** source mutation owner Change Update; preserve the
  substantively reviewed `ca82ca74` predecessor. Create one local `update:`
  successor containing the corrected scenario and this qualified Review-owned
  record. No intermediate record commit or amendment of reviewed history.

### Correction return and bounded review

- **Automatic Preflight:** Update returned `4c39dd6ebca97ded22edef1c6a799f5a88531a6e`
  from immutable run base `ca82ca747492f2fdf74c5d69e7cc2092be04a49c`.
  Only the scenario clause and this record changed. Git and actual-session
  placement passed; the worktree was clean before review. The prior review
  baseline and its approved design/test claims remain reconstructable.
- **Classification:** bounded / Verification / context-integrated Stage 1.
  Scope is one fallback clause; risk is contract inconsistency, complexity and
  uncertainty are low, reversal is a one-line edit, and the change is directly
  comparable with Decision 1 and task 1.4(b). No alternative design or new
  mechanism is warranted. Prior review is retained except for coherence claims
  disproved below; no independent review is claimed for this pass.
- **Checks:** OpenSpec 1.14.1 strict validation passed. Show reports the same
  five delta requirements (two ADDED, three MODIFIED). Direct comparison of all
  three MODIFIED blocks with their accepted counterparts preserves the accepted
  scenarios, changing only the intended format-defect behavior. Practice archive
  against `main` at `4aa43e9e2790789c3fad3844e89b1f9d0eb297bd` passed with
  no paths or detail; synchronized-spec and prospective-integration whitespace
  checks both returned 0. `git diff --check` passed.
- **F6 result:** fixed. The scenario now agrees with Decision 1 and task 1.4(b).
  No implementation, acceptance, publication, host or roadmap effects occurred.

### F7: other accepted rules still reject format defects

- **Source:** context-integrated Stage 1 inspection of accepted
  `openspec/specs/governed-review/spec.md` and the complete delta.
- **Evidence:** the scenario `Child output deadline cancellation or cleanup
  fails` under `Isolated Stage 1 retains one bounded owner-selected profile
  without web` (near line 670) still requires fallback for malformed output.
  The same scenario under `Isolation failures admit no partial result and
  selection grants no authority` (near line 2081), and that requirement's
  broad failure-of-output text, do the same. Neither requirement has a delta.
  Thus the current archive would leave contradictory accepted rules. Task 2.4
  cannot truthfully report that all format-only refusal text is reconciled.
- **Disposition:** accept / plan correction, pending owner approval. Add
  MODIFIED blocks for those two requirements, preserving every unaffected
  scenario and safety boundary. State that format defects use the recorded
  usability decision, while empty, oversized or unlocated output and safety
  failures retain fallback. Do not edit accepted specs directly.
- **Consequence:** blocks plan stability, not a new product outcome. The
  smallest complete correction extends the existing delta to the two live
  owners; adding implementation mechanisms or weakening safety is unnecessary.

### F8: the planned broad test command does not exist

- **Source:** `package.json`, `osgk-test`, `scripts/test-inventory.mjs`, and a
  local `npm test` observation at the corrected checkpoint.
- **Evidence:** `npm test` returned `Missing script: "test"`; `package.json`
  has no scripts. The repository runner is `./osgk-test`, with a separate
  `./osgk-test --integration` tier. No tests ran through npm.
- **Disposition:** accept / plan correction, pending owner approval. Replace
  the nonexistent command in tasks 1.4 and 3.1 and the acceptance preview with
  the existing runner for both tiers. Retain the focused session-handoff test,
  strict OpenSpec validation, whitespace, link and structure obligations. Do
  not add a package script or new test infrastructure.
- **Consequence:** preserves broad proof rather than waiving it. Full-suite
  results remain pending; source inspection and the failed npm invocation
  establish command incompatibility only, not implementation correctness.

### Result and checkpoint

The approved F6 correction is complete, but the plan is not stable while F7
and F8 remain. `skip_specs` remains unset and behavior-changing; automated
implementation evidence and acceptance are pending. All nine Execute tasks
remain unchecked. No implementation work can resume before coherent plan
review; no additional safe correction is authorized by the F6-only approval.

The requested next sequence is one bounded Change Update for F7/F8, then Plan
Review, then the previously authorized Execute after stable review. Proposed
paths are this record, `specs/governed-review/spec.md`, `tasks.md` and only the
corresponding validation references in `design.md`, all in this change.
Preserve interfaces, implementation scope, non-goals, safety, dependencies and
acceptance meaning; no roadmap, host, publication or installation effects.

Checkpoint decision: automatic review record, source mutation owner Change
Update, `update:` prefix. Substantive review relied on `4c39dd6e`, so preserve
it and create a local linked record successor rather than amend it. This
successor records only the review result and pending decisions, authorizing no
further correction. Rewrite reconciliation: the review account was rewritten
into result, evidence, proposed remedy and authority boundaries; exact paths,
commands, identifiers and limitations were retained.

## Round 4: F7/F8 correction

- **Authority:** the owner answered "Okay, approve" to the bounded F7/F8
  Change Update proposal and asked for Change Execute to continue with
  GPT 6.1 Sol / low after stable review.
- **Correction (Change Update):**
  - F7: the delta now MODIFIES `Isolated Stage 1 retains one bounded
    owner-selected profile without web` and `Isolation failures admit no partial
    result and selection grants no authority`. The fallback scenario names
    unlocated, empty or oversized results instead of malformed output, and a new
    scenario sends format-only problems to the presiding usability decision. The
    second requirement's text states that a collected result with only format
    problems is not an output failure. All other scenarios are copied unchanged.
  - F8: tasks 1.4 and 3.1 use `./osgk-test` and `./osgk-test --integration`
    instead of `npm test`. `design.md` had no such reference. The acceptance
    preview below supersedes Round 2's.
- **Preflight:** coverage `bounded`, rigor Verification, context-integrated
  Stage 1. Strict validation passed; `git diff --check` passed. The archive
  rehearsal is run against `main` on the committed successor.
- **Stage 1 result:** the only remaining accepted "malformed" texts sit in the
  packet-contract requirement this change already modifies. No new defects.

### Acceptance preview

- **Automated evidence:** focused `node --test tests/session-handoff.test.mjs`
  cases 1.4(a)–(h); `./osgk-test`; `./osgk-test --integration`; strict
  OpenSpec validation; `git diff --check`.
- **Human acceptance:** none required.

**Result:** stable, subject to the post-commit archive rehearsal. The owner has
authorized Change Execute with GPT 6.1 Sol / low.

## Round 5: CR-L1 supplemental live proof

Owner approval adds one GPT-6.1 Sol / low receiving-agent observation after
Change Review. The correction preserves all requirements and Decisions 1–5;
Decision 6 freezes the claim, seeded malformed input method, result criteria,
limits and one-observation stop. Task 4.1 owns the exact proof and evidence.
This does not introduce a live reviewer-generation claim or implementation work.

Update scope packet: immutable base `b5a713393efc016d6f3ca0ff6bc2ef697e7cef52`;
proposal, design, tasks and qualified incoming Change Review CR-L1 record only,
plus this Plan Review record. Existing deterministic proof is preserved; the
former no-live-proof limit is superseded only for this bounded observation.
No delta specification, accepted behavior, roadmap, security or host change.
The correction returns through Plan Review → Execute → originating Change Review.

Rewrite reconciliation: for the executor, grouped Decision 6 as claim → input →
method → criteria → limits → outcome. Preserved one launch, model/reasoning,
no-retry boundary and injected-input limitation. For the owner and reviewers,
the record distinguishes added proof from a production defect. The task points
to the complete frozen method rather than leaving its design to execution.

### Round 5 bounded review result

- Automatic coverage: bounded; rigor Verification; context-integrated Stage 1.
  The only new obligation is one local, reversible, seeded-input model
  observation. Scope, runtime and input provenance are explicit. Uncertainty
  is agent adherence, which source inspection cannot settle; a live receiver
  is the cheapest faithful remaining method. No new scorer, framework or
  production state is justified.
- Independently compared `845bbddd46c0281ab02bb96f86640fb76c4ba3dc`
  with the preserved reviewed predecessor. Requirement/safety meaning and
  original proof are unchanged. Task 4.1 names Decision 6 as its settled source.
  Setup and exact launch-text approval precede dispatch; one observation ends
  the test whether supported, contradicted or inconclusive. No result may
  retroactively change the frozen criteria.
- OpenSpec 1.14.1 preflight, strict validation, `git diff --check` and archive
  rehearsal against `main` passed. No delta changed; the earlier complete
  scenario comparison remains applicable.
- Result: stable supplemental plan. Return to Execute for 4.1, then the
  originating Change Review. Exact launch-text approval remains a precondition;
  no second model or retry is authorized. No new Human Acceptance test is added.
- Checkpoint: preserve the substantively reviewed `845bbddd` update; record
  this bounded result in one local linked `update:` successor. No publication.
