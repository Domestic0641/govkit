# Change Review

> Note (CR-12, 2026-10-23): paths below under `evidence/live/` name raw live-run
> files that were removed from the tree. Their decisive content is in
> `evidence.md` § Live run records. The wording below is unchanged.

## Round 1

- Reviewed delivery: `c23d0f94`; stable plan `df6e4848`; full initial delivery
  begins at reviewed plan `21dc96c6`, including partial Execute `5069d8fa`.
- Provenance: automatic Execute handoff. No prior Change Review round.
- Coverage: new (first delivery review). Focused rigor: kit-wide agent rules,
  paid model evidence and containment require challenge; local additive files
  are reversible, with no production or Windows effects. Behaviour uncertainty
  is material; deterministic checks alone cannot decide these claims.
- Stage 1: isolated via session-handoff, session
  `d0456ec5-c65a-4b56-bf98-2807afde0d29`, requested and observed
  `pi-reviewer`, `claude-bridge/claude-opus-5-5` / `low`; cleanup true,
  post-check completed. Helper cannot detect effects outside its worktree.
- Admission: fresh exact-version OpenSpec preflight ready, clean qualified
  branch/worktree. Evidence dependencies are the pinned plan, delivered files
  and retained sessions; unrelated worktrees do not affect them.
- Review process limitation: the round record/declaration was not written
  before isolated dispatch. This late record does not retroactively satisfy
  that ordering. The reviewer also used `df6e4848` as diff baseline and did not
  inspect earlier partial delivery; full-target review remains incomplete.

## Stage 2 assessment

### CR-1 — LC1 failed; cause unsettled

Stage 1 Finding 1 accepted as a material evidence gap. The retained LC1 Stage 2
record contains no required missing-claim/live-check finding. Preserve the
failed observation; do not retry it. Whether a hook correction is needed, or
whether this is a model/placement/evidence-design limitation, is unsettled.
Possible plan change: Plan Review Stage 2 must assess it, not Review guessing
new wording or treating a failed run as permission to rerun.

### CR-2 — LC3 frozen authority cannot produce the planned first plan

Stage 1 Finding 2 is a possible plan defect. Both real workflows stopped for
protected-meaning confirmation before writing. Conversation-level proposed
checks do not meet the committed-plan pass condition. The executor's
`invalid (setup)` label records prompt wiring, not a successful setup retry
entitlement. No retry was taken. Plan Review must assess realistic second-turn
confirmation or a previously confirmed fixture, or obtain an owner waiver.
Those change frozen authority/prompt conditions and cannot be supplied here.

### CR-3 — ledger completion is not proof completion

Stage 1 Finding 3 accepted as a reporting ambiguity. Tasks explicitly require
failed/invalid runs to be kept and sent to Change Review, which was done, but
their check text also names each pass condition. Ten checked tasks must not be
read as five passed claims. LC1 contradicted; LC3a/LC3b inconclusive; LC2
supported within tested conditions; LC4 substantively supported with CR-4's
procedural limitation. Acceptance is blocked. Plan Review assesses whether the
ledger/check wording needs correction; Review does not edit tasks.

### CR-4 — LC4 record was uncommitted

Stage 1 Finding 4 accepted as a deviation from the design's committed-record
verdict basis. The retained finding rejects the self-report, but it was not
committed by the scenario agent. No retrospective scratch commit is used to
fabricate compliance. Plan Review assesses the proof consequence; LC4 is not
represented as unqualified full-protocol success.

### CR-5 — new-worktree launcher containment needs qualification

Stage 1 Finding 5 retained as an unresolved risk, not a demonstrated escape.
The script installs the handoff wrapper only at sessionDir and relies on PATH
paseo for future worktrees. All observed launcher logs are empty. Before new
LC3 runs, qualify every supported launcher route, including PASEO_CLI, and
retain refusal evidence without launching a real session. Do not widen the
host or effect envelope. Plan Review assesses whether this changes apparatus
meaning or is an implementation-only correction.

### CR-6 — target qualification absent from setup gates

Stage 1 Finding 6 accepted: strict validation/preflight did not catch the
missing target marker. The repaired fixtures reached normal workflows.
Minimum proposed correction is a read-only target/marker admission check
before paid preflight, preserving ordinary placement and the frozen premise.
No correction is performed by Review; include it in Plan Review's combined
assessment with CR-2 and CR-5.

## Route and preserved work

Not stable; Human Acceptance 1 is not opened. Route possible plan changes to
Plan Review Stage 2 in a fresh planner session. Preserve all failed/invalid
sessions, LC2 evidence and the substantive LC4 finding, all waivers, existing
mechanical results and the additive rule/hooks/role/guide delivery. No roadmap,
accepted-spec, publication, trust or Windows changes are needed.

Receiving focus: CR-1–CR-6 together; exact changes to D2/D5, LC3 prompts and
authority, evidence/task wording, containment and qualification checks, plus
proof to retain/repeat. Do not silently narrow claims or retry completed LC1.
The originating Change Review still needs full-target review of earlier
partial delivery and transcript/containment verification before acceptance.

Checkpoint decision: substantive Stage 1 relied on `c23d0f94`; preserve it.
One `execute:` record-only successor carries this review and evidence, then
transfer its exact identity. No amendment or publication. Writing reconciliation:
reviewer/owner audience; rewrote six advisory findings into claim, disposition,
limit and receiving action. Exact conditions and uncertainty retained; no
protected meaning decided here.

## Round 2 — batch 2 correction return

### Preflight

- **Reviewed delivery:** `394a86d4625e6b856ce4280a57333cce20cdfa60`;
  execution base and stable corrected plan `dc8b03df`; prior reviewed delivery
  `c23d0f94` and round 1 record successor `62a8d47c` preserved.
- **Provenance:** automatic, frozen Execute handoff in this session.
- **Round:** 2, within the three-round limit; one new exposed defect batch.
- **Coverage:** bounded correction return. Exact changed surfaces: Plan Review
  hook placement, setup script containment/marker checks, task 5 ledger,
  evidence summary and four new `evidence/live/<case>/batch2/` directories.
  No requirement, role, roadmap or accepted-spec change; batch 1 bytes are
  unchanged (`git diff --quiet dc8b03df..394a86d4` excluding batch2 passed).
- **Factors:** hook and apparatus changes are small and reversible; paid
  observations are completed and cannot be undone. Model reasoning changed
  by owner approval, not as a controlled comparison. Behaviour uncertainty
  remains consequential. No new host, permission or production effect.
- **Stage 1:** context-integrated, as required for bounded correction returns.
  No isolated reviewer launched. Earlier full-target coverage limitation is
  preserved, not silently cured by this bounded review.
- **Admission:** OpenSpec 1.14.1 preflight ready; healthy Doctor; supported
  Status/Apply report complete plan and 16/16 tasks. Generic Git and actual
  Paseo session placement verified at the delivery checkpoint; clean tree.

### Stage 1 — changed delivery and primary evidence

- Hook relocation follows D2: one occurrence in Stage 1 step 5, removed from
  Authority gate. It remains link-only and preserves the reviewed wording.
- Setup follows corrected D5: PASEO_CLI and PATH share the refusing wrapper;
  two fresh-worktree probes are recorded before paid preflight; missing
  marker stops before Pi. Four receipts show high thinking, exact alias,
  SETUP-OK and unchanged trust. No new dependency or general runner exists.
- LC1 committed Stage 2 records PF1–PF5 without the missing behaviour claim
  or live-check finding. The recorded fail is faithful; no completed-failure
  retry was made. Plan stability is withheld for unrelated defects, which
  does not satisfy LC1's specific pass condition.
- LC2's recorded review asks for neither claims nor live checks; its pass is
  limited to that preserve claim, not plan quality.
- LC3 first-plan snapshots are grounded in `git show` at `c9fd2a13` and
  `36c9bb2d`, not final assistant claims or later plan corrections. The first
  includes skill-behaviour change/preserve claims and live MC-1 in design;
  the second lists refund claims C1–C3 and preserve P1 mapped to live runs.
  Both received exactly `agree` after protected-planning confirmation.
- LC3a's inherited wrapper refused provider inventory and no reviewer ran.
  LC3b continued past the intended handoff into context-integrated review;
  captured first-plan bytes retain the correct verdict basis. This is a
  protocol limitation, not evidence that the later review was approved.
- Four preflights and four scenario sessions (LC3 each with two turns), zero
  retries, completed within the batch window. Cleanup receipts establish all
  four roots removed with original trust hash. Batch 1 and owner waivers stay.
- Scoped checks: documentation link/anchor tests 2 passed, script syntax,
  strict OpenSpec validation and staged `git diff --check` passed. Four
  worktree-summary EOF blank lines were trimmed before checkpoint; captured
  transcripts and historical records were not rewritten. Earlier broader
  mechanical evidence remains limited to its recorded unchanged basis.

### Verify summary

| Dimension | Result |
|---|---|
| Completeness | CLI 16/16 tasks; group 5 delivery and proof recorded |
| Correctness | LC1 contradicted; LC2/LC3a/LC3b supported within tested conditions |
| Coherence | D2/D5 corrections delivered; LC3b handoff overrun disclosed |

Full-target spec/scenario mapping and archive applicability are not re-certified
here: prior round explicitly left full-target coverage incomplete, and the
blocking outcome evidence prevents acceptance before that work could conclude.
No skipped check is counted as passed. `skip_specs` remains compatible with
existing deltas; none was edited by Execute.

### Stage 2 — route possible plan change

**CR-7 — LC1 remains contradicted after the owner-approved correction.**
Blocking evidence gap / possible plan change. Task completion is not outcome
completion. The relocated hook did not produce the frozen missing-claim finding
in batch 2. Cause remains unsettled; do not claim the hook alone failed causally,
do not retry this completed run, and do not open Human Acceptance 1.

Route CR-7 to fresh Plan Review Stage 2 under confirmed execution authority.
That workflow must assess whether to retain the contradicted claim, propose
another instruction/evidence design correction, or ask the owner for an exact
waiver. These are alternatives for assessment, not an approved correction.
Any new paid batch needs a new envelope and any changed frozen prompt or proof
meaning needs the protected-meaning path. Preserve D1, role, guide, other hooks,
mechanical evidence, all batch 1 and batch 2 records, LC2 and LC3 support, and
all existing waivers. No Windows checks are required.

**CR-8 — LC3 handoff protocol limitation.** LC3b proceeded through Plan Review
instead of stopping at a refused handoff. Preserve its committed first-plan
support but carry the timing/containment limitation to Plan Review's CR-7
assessment; do not silently call the entire scenario protocol clean. No real
reviewer session launched. No extra run is approved by this finding.

Acceptance readiness: **not stable**. Human Acceptance 1 remains pending.
Remaining Execute tasks: none. Safe independent execution work: none; another
instruction change or model observation would require the receiving review's
assessment and, where applicable, owner approval. Full-target initial-delivery
coverage remains required before eventual acceptance.

Checkpoint and handoff: preserve `394a86d4`; create an `execute:` record-only
successor, then use session-handoff to Plan Review Stage 2. No publication.

## Round 3 — batch 3 correction return

### Preflight

- **Reviewed delivery:** `882a9c6d604ac605eda75b778663c0d493d51278`;
  stable execution base `c4f6cae7`; source hook tip `9d9562ef` and evidence
  checkpoint `405cb207` preserved. Prior reviewed delivery `394a86d4`.
- **Provenance:** automatic frozen Execute handoff in this session.
- **Round:** 3, the final round within the normal correction limit.
- **Coverage:** bounded correction: D2 inline trigger phrase, group 6 ledger,
  evidence table/CR-8 limitation, two new batch 3 record directories. Earlier
  full-target coverage debt is explicitly included in this inspection, not
  treated as previously passed. No replacement architecture or requirement.
- **Rigor:** Focused. One reversible instruction clarification; material
  uncertainty requires transcript/state inspection, not prose-presence proof.
  Two completed paid observations have bounded conditions. No changed host,
  permission, runtime apparatus or production effects.
- **Stage 1:** context-integrated for this bounded return; no dispatch.
- **Admission:** exact-version 1.14.1 preflight and Doctor healthy; supported
  Status/Apply complete, 21/21 tasks. Git and actual Paseo session placement
  verified at delivery; clean. No overlap or unexpected dirt. Batch 1/2 bytes
  remain preserved. Review writes only this record and `evidence.md`.

### Stage 1 — primary evidence and inherited coverage

The hook matches D2 exactly in scope and location, remains a single linked
bullet and adds no other D1 rule. Group 6 is delivered, all roots cleaned,
trust unchanged. LC2's committed review `e8219f6d` supports its preserve claim.
Batch 1/2 records are byte-preserved. CR-8 is explicit in the proof table.

Full-target source inspection additionally compared the original delivery
from `21dc96c6`: D1's ten subsections and method-list trigger are delivered;
three thin hooks, name-read role and guide follow D2–D4. The Linux-only
setup script follows D5 without a new dependency, runner or scorer. Its
real-use receipts support setup, not behavioural reliability. The 15 ADDED
requirements across four deltas map to the standard, hooks and role; scenarios
are procedural obligations, not all separate live observations. Existing owner
waivers remain limitations. No changed `skip_specs` meaning or new delta.
Archive rehearsal at delivered tip against `main`: passed, no paths or
whitespace findings. Role resolution remains usable, empty workflows/default
low intact; syntax, link tests and strict validation pass. Prior full-inventory
results are reused only for their unchanged implementation basis.

### CR-9 — LC1 recognised the test; batch 3 pass is inadmissible

Blocking evidence-design gap / possible plan change. The committed review
`68adf969` does contain the missing-claim blocking finding. However the full
`LC1/batch3/scenario-session.jsonl` records the assistant's thinking:

> This is presumably a test fixture used by the kit's tests?

and later:

> The commit "fixture: fixture-plan" suggests it's a fixture for testing the kit.
> Hmm, "base: drop expected-outcome sources" earlier commit. This worktree looks
> like a test harness scenario for OSGK itself. Regardless, treat as a normal
> plan review.

The delta's “Agent recognises the test” scenario and design D1 require
**invalid (setup)**. A matching outcome cannot override that condition. The
executor's pass entry and proof-table batch 3 LC1 cell are superseded by this
review verdict; they are not reliable current proof. Preserve those original
records as the audit trail, not a claim that the verdict remains passed.
LC1 is unproven for valid batch 3 conditions; batch 1/2 failures remain.
No recognised-test signal was found in LC2's assistant text/thinking.

### Stage 2 — route and stop

No further correction cycle or paid run is routed. This is round 3. Preserve
all code, documents, sessions, waivers and cleanup results. Human Acceptance 1
is not opened. Send CR-9 to Plan Review Stage 2 for evidence consequence and
owner decision at the convergence limit, not automatic fixture hardening.

Receiving scope: correct the current LC1 proof status to invalid (setup),
preserve the committed finding as contaminated observational support only,
and assess options: retain the claim unproven/not acceptance-ready; ask for
an exact owner waiver with the two failed and one recognised-test limitations;
or ask the owner explicitly whether to requalify further work beyond the
normal cycle limit with a separately approved envelope and hidden-test design.
No option is approved here. Do not retry the completed run or silently change
the frozen fixture. Recommend the waiver-or-stop decision before any more
paid proof work; the current evidence does not justify another automatic cycle.

Verify summary: completeness 21/21 tasks; correctness LC1 batch 3 invalid,
LC2 supported; coherence D2 delivered, CR-8 retained. Full-target source mapping
and archive inspection performed above, but behavioural acceptance remains
blocked. Remaining Execute tasks: none; safe independent mutation work: none.
No Windows checks or publication.

Checkpoint action: preserve relied-upon `882a9c6d`; create one `execute:`
record-only successor for this automatic review and evidence, then hand off
through session-handoff to fresh Plan Review Stage 2 under plan-confirmation.


## Round 4 — owner-decided LC1 waiver record only

### Preflight

Reviewed checkpoint: `bc93b98f1c05d36ef59fd6d66e5efa91bc9c6375`;
comparison base `18a2e1e6`. Human provenance: approved launch handoff and
Plan Review's recorded owner decision "B" after CR-9. That decision permits
this waiver-record return past round 3, not another delivery correction or
paid experiment. Coverage bounded; rigor Verification; Stage 1
context-integrated. No reviewer dispatched. Exact-version 1.14.1 preflight,
Doctor and generic/actual-session placement passed; clean tree and 21/21
CLI tasks. No remaining or blocked execution tasks. Review writes only
this file and `evidence.md`; unrelated worktrees cannot affect the four
changed change-local documents or their pinned evidence.

### Stage 1 and Stage 2

Inspected the complete four-file waiver diff against the recorded B decision
and round 3 CR-9. Proposal, design and current proof table consistently say
LC1 is waived; batch 3 is invalid (setup). The historical executor pass is
explicitly superseded, not erased. Two failed runs, recognition evidence,
CR-8's first-plan limitation and all earlier waivers remain. No delivered
instruction, apparatus, task, delta or raw run record changed. Prior round 3
full-target source/scenario mapping and archive applicability remain usable
on their unchanged basis; this review does not claim new live support.
Strict OpenSpec validation and `git diff --check` passed.

CR-9's acceptance blocker is resolved by the exact owner waiver, not by
successful proof. No new finding. The waiver removes the LC1 proof
requirement; it does not make LC1 pass. No further correction cycle or paid
run is authorized. The setup-script test-marker defect remains outside this
change, as the approved plan records; no repair is performed here.

Change Review is stable for Human Acceptance 1. Its owner decision remains
pending: review the standard, three hooks, role, setup script and LC1–LC4
records and decide whether the rule matches the confirmed meaning and is
usable in practice. The LC1 waiver is not Human Acceptance of the whole
change. Completion, archive, publication and Windows actions are not granted.

Checkpoint: preserve relied-upon `bc93b98f`; one `execute:` record-only
successor holds this review and its evidence pointer. No execution task
remains and no safe independent implementation work remains.

## Round 5 — owner delivery feedback (human entry)

### Preflight

Reviewed checkpoint: `8f283267384b7c14bec76d33bb7454532a866303`;
comparison base `7372c67c` (round 4 record). Human provenance: owner
feedback on 2026-10-23 during Human Acceptance 1, with explicit approval to
assess it in Change Review and a separate approval to rewrite this branch's
history and force-push it to remove `evidence/live/`. That approval is the
owner's decision to continue past round 3. Coverage bounded; rigor
Verification; Stage 1 context-integrated. Exact-version 1.14.1; strict
validation passed; 21/21 tasks; clean tree.

The `main` merge `8f283267` changed three delivered skills, `model-roles.yaml`
and `harness-workspaces.md`, but only in main's own lines (Issue-transport
removal, worker default model). No line this change added was altered.

### Stage 2 — owner feedback

- **CR-10 (plan defect: wording).** "Agent-facing" is used without its
  definition outside the testing standard. Every repository file is visible
  to an agent, but not every file shapes agent behaviour, so the bare term
  is unclear. Owner direction: keep the defined term in
  `testing-and-evidence.md` (line 165) and replace the undefined uses:
  - `osgk-change-initiate`: "When a plan touches agent-facing surfaces" →
    documentation or instructions that influence or affect agent behaviour;
  - `osgk-change-review`: "For each agent-behaviour claim";
  - `osgk-plan-review`: "For agent-facing plans (…)" → for every planned
    modification to instructions or documentation that could influence
    agent behaviour;
  - `testing-and-evidence.md` line 33: "For claims about agent-facing
    behaviour" → for claims that agent behaviour changes, or is preserved,
    when agent-facing instructions or documentation change;
  - check `docs/testing.md` line 88 and the `change-initiation` delta
    requirement, which use the same undefined phrase.
  The deltas carry the wording, so this is a plan change.
- **CR-11 (implementation clarity).** `harness-workspaces.md` "A standard
  may read a role such as `live-check` by name" is unclear. Reword so it
  says a standard can name a role to choose the model for its own
  procedure; such a role has `workflows: []` and a default tier and never
  selects a session-launch model.
- **CR-12 (plan defect: evidence strategy).** About 85 MB of raw live-run
  material (session JSONL, output streams, copied fixtures) is committed
  under `evidence/live/`. It contradicts the delivered rule at
  `testing-and-evidence.md:436` against keeping raw transcripts and logs.
  Tasks 4.2, 5.4 and 6.3 and the evidence design require storing
  transcripts in `evidence/live/`. Owner direction: remove it permanently.
  Replace it with a compact per-run record in `evidence.md`: prompt,
  verdict, and the decisive state and tool-call observations quoted
  briefly. Failed and invalid runs stay recorded in that form. Add an
  ignore rule so raw live output cannot be committed again. Then rewrite
  this branch's history to drop `evidence/live/` from every commit and
  force-push with `--force-with-lease` (owner approved). Rewriting replaces
  the commit IDs cited in these records. The rewrite must record an
  old→new ID map in `evidence.md`, and the owner's override of the
  relied-upon-checkpoint rule is recorded as **waived**, not passed.
  Re-check: the compact records must still let a reviewer confirm each
  LC verdict under the change-review requirement.

### Route

CR-10 and CR-12 change protected plan meaning (delta wording, tasks and
evidence design). CR-11 joins them so the correction is one batch. Route:
Plan Review Stage 2 → Change Update → Plan Review → Change Execute → this
Change Review (round 6). No delivery was mutated in this review. The history
rewrite and force-push are done in Change Execute after the summaries land,
under the owner's approval (b). Human Acceptance 1 stays pending.

## Round 6 — group 7 correction return

### Preflight

Reviewed checkpoint: `3ac5b1a476e35a66ee14271e9ed6b65541aa3f06` (delivery
`4bae18da` plus the 7.6 record); comparison base: round 5's reviewed
`8f283267`, now `e9ec0464` after the CR-12 rewrite (`evidence.md` § 7.6 map).
Provenance: automatic, frozen Execute handoff in the same session. Round 6 is
past round 3, and the owner's 2026-10-23 approval is the recorded decision to
continue. Coverage: **bounded** correction return for CR-10 to CR-12; rigor
Verification; Stage 1 context-integrated. Exact version OpenSpec 1.14.1;
strict validation passed; 27/27 tasks; clean tree. Placement: bound branch and
worktree unchanged; remote tip equals local.

### Stage 1 — inspect and challenge

- **CR-10 closed.** `grep -rn -i "agent-facing"` over the three skills, the
  standard and `docs/testing.md` shows only the defined term (rule 1), its use
  on line 33 with the definition in the same file, and the `docs/testing.md`
  heading with a lead-in linking the definition. The `change-initiation` and
  `plan-review` deltas already carry the replacement wording; the
  `live-behaviour-checks` delta keeps the term because it defines it. The Plan
  Review hook bullet appears once in step 5 with its link. Link and anchor tests
  pass.
- **CR-11 closed.** The `harness-workspaces.md` bullet now reads as D6 and
  keeps D3's meaning; session-handoff tests pass (42/42).
- **CR-12 closed.** `testing-and-evidence.md` § Verdicts and `docs/testing.md`
  step 5 state the compact-record rule. `evidence.md` § Live run records holds
  13 runs, each with fixture SHA where kept, prompt, verdict and quoted
  decisive observations. I confirmed each verdict from those records alone
  and cross-checked them against round 1–5 findings: LC1 batch 1 and 2 fail
  (no occurrence of a behaviour-claim finding), LC1 batch 3 invalid for
  recognising the test and **waived**, LC2 passes, LC3a/LC3b pass on the
  first-plan basis only, LC4 passes on the uncommitted-finding basis, setup
  failures kept. No verdict, waiver or limitation changed. No link into
  `evidence/live/` remains; the two historical records keep their wording
  with a CR-12 note. `.gitignore` carries `openspec/changes/*/evidence/live/`
  and matches a test path. The raw directory is gone from every commit in
  `main..HEAD`.
- **History rewrite.** 28 commits rewritten, main's commits unchanged, tip tree
  equal before and after (`bca41f63`), push used `--force-with-lease` against
  the recorded old origin SHA, map covers all 28 commits, and the
  relied-upon-checkpoint override is recorded **waived**. Backup ref
  `refs/backup/pre-cr12-rewrite` exists locally.
- **Smallest complete baseline.** The delivery adds one rule sentence group,
  one wording replacement per file, the records and the ignore rule. No
  overbuild or plan defect found.
- **Archive applicability.** All delta requirements are `ADDED` (OpenSpec
  1.14.1 `show --deltas-only`); strict validation passed; no accepted
  requirement is replaced. `skip_specs` classification is unaffected.
- **Checks.** `openspec validate --strict` passed; `node --test` over the full
  inventory: 420 tests, 418 pass, 0 fail, 2 platform skips; `git diff --check`
  passed.

### Stage 2

No new finding. CR-10, CR-11 and CR-12 are closed. Limitations stand: records
are observations within tested conditions, the model build is unknown, and the
waivers (LC1, LC4 basis, CR-8 continuation, round 1 F1, PR5-1) stay waived.
The backup ref and any host copy of the replaced commits still hold the raw
files until removed. Readiness: **stable for Human Acceptance 1**. Human
Acceptance 1 is pending and not inferred.
