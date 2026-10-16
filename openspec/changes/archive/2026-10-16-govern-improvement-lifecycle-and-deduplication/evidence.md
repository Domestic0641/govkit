# Delivery evidence

## Task 1.1 — inspection rules

Compared the delivered six-step inspection section with design Decision 1.
It covers the complete title/summary scan, bounded full reads, meaning-based
judgment, recorded comparisons, overlap routing and the unclear-overlap stop.
The existing roadmap-fit and bounded-portfolio paragraphs are unchanged
(`git diff -- .openspec-kit/standards/improvement-proposals.md`).
This is instruction inspection, not observation of a real agent run.

## Task 1.2 — one reconciliation procedure

The new five-step section implements design Decision 1, including whole-packet
revalidation, integrated sections, stable identity and the partly used record.
Its heading yields `#reconcile-an-enhanced-or-partly-used-packet`; the standard's
inspection link resolves to it. Consumer inbound links are checked as group 2
is delivered. No live packet is changed.

## Task 1.3 — planning dispositions

Inspected the planning-use subsection and advisory, validation and consumer
sections against Decision 1 and RF2–RF4. Confirmation names each use/result
and previews partial rewrites; omitted uses return to confirmation; changed
default packets stop integration for reconciliation. Full use references the
existing intact archive and source-closure procedure, whose checks remain.
Related, deferred and unrelated unused packets remain unchanged.

## Task 2.1 — Capture consumer

Sections 4, 7 and 8 now invoke reconciliation at recommendation and fidelity
checks, record comparison in the existing packet section and preview corrected
or removed content. Section 4 forbids a competitor and stops on unclear
overlap. Both new reconciliation anchors resolve to the standard's heading;
the skill does not copy its five-step procedure.

## Task 2.2 — Roadmap consumer

Step 4 and consult links implement Decision 2: `review.md` owns the scan record;
confirmation names use/results and previews partial rewrites; scope and review
enumerate remainders as well as full-use paths. Existing unique-source,
collision, destination-absence, intact-byte, source-removal and link checks
remain applicable. The shared default-drift stop is invoked before integration.
Reconciliation and planning-disposition links resolve; no procedure is copied.

## Task 2.3 — Initiate consumer

Planning-meaning step 1 and plan step 3 now invoke the full scan and shared
planning dispositions. The proposal origin owns the scan record; confirmation
names packet uses/results and previews partial rewrites. The planning checkpoint
carries archives or remainders, with support links. Strategy-level substance
alone routes to Roadmap Develop and remains unused by the change. New anchors
resolve to the standard; unrelated packets remain unchanged.

## Task 3.1 — template

Added the optional `Taken on elsewhere` prompt and compared-candidate note.
`node --test tests/improvement-organization.test.mjs`: 3/3 passed. This proves
packet structure and owner/consumer links, not future agent judgment.

## Task 3.2 — owner guide

The two planned sections explain overlap/uncertainty and full/partial planning
use at owner level. They link the canonical inspection and disposition rules;
the roadmap-only adoption restriction is removed. Repository, approval,
privacy, publication and cleanup explanations outside these sections remain.

## Task 3.3 — writing reconciliation

Invoked same-context rewrite over the actual six targets in the design's
Documentation Plan. Agent readers need an executable scan → decision →
confirmation → rewrite/disposition → validation path; owners need to understand
the choices before approval; template authors need concise field prompts.
The shared standard owns the procedure; consumers retain timing, record
location, effects and stops. No new procedure copy or durable file was added.

- Standard: simplified “supplies disposition authority” to “authorizes those
  dispositions”; retained the numbered scan/reconciliation steps and explicit
  privacy/fidelity links because shortening them would hide required actions.
- Capture skill: simplified the enhancement preview to “preview the content
  to be corrected or removed”; retained its pre-checkpoint reconciliation link.
- Roadmap skill: simplified consult-list conjunctions; retained exact path
  enumeration and archive safeguards because they constrain permitted effects.
- Initiate skill: simplified consult-list conjunctions; retained separate
  pre-confirmation discovery and post-admission disposition locations so the
  reader cannot mistake investigation for write permission.
- Template: simplified the comparison prompt to “Name the candidates compared
  and explain the conclusions”; retained stable change-identity guidance.
- Owner guide: changed “The preview tells you” to “Before you confirm, the
  preview states” to make timing explicit without adding permission.

Compared each candidate with its source and Decisions 1–4; no meaning change
or unresolved target. The five-step reconciliation also carries the approved
privacy/fidelity safeguard (the design's extra numbered safeguard is combined
with step 5, not omitted). Evidence entries use claim/result/limitation rather
than a transcript. BASELINE → CHALLENGE → RECONCILE: the six planned Markdown
surfaces are sufficient; no code, classifier, tests or coordination state is
needed. Required partial-use and full-reconciliation detail is retained.

## Manual Check 1: Five-case instruction walkthrough

Method: trace the delivered instructions from each consumer's qualified entry;
no packet mutation, live capture or planning session is simulated. Line references
below are repository-relative and refer to this delivery. `standard` means
`.openspec-kit/standards/improvement-proposals.md`; skill paths are under
`.agents/skills/`.

1. **Full use — reaches intact archive in the planning checkpoint.** From
   `osgk-change-initiate/SKILL.md:183–197` or
   `osgk-roadmap-develop/SKILL.md:237–261`, discovery invokes the full scan and
   prepares the confirmation and local scan record. Standard lines 232–240
   require the named use/result and same planning checkpoint, then route full
   use to lines 253–274: unique source, absent destination, intact archive,
   `disposition.md`, plan link and exact-source closure. Initiate's plan step 3
   carries the result before validation. An omitted use returns to confirmation
   (234–236); changed default content stops integration (246–249).
2. **Partial use — reaches a current active remainder.** The same planning
   entries preview what is taken on, removed and corrected. Standard 241–242
   routes partial use to 157–175: whole-packet revalidation, integrated edits,
   `Taken on elsewhere`, roadmap-anchor links or stable change identity, only
   remaining substance elsewhere, and privacy/fidelity stops. Lines 232–237
   bind the result to confirmation and that planning checkpoint; 282–284
   require remainder validation. Roadmap step 4 enumerates the remainder path.
3. **Unused — stays unchanged with a recorded judgment.** The discovery entry
   invokes standard 125–135: scan every title/summary, avoid unrelated detail,
   classify by meaning and record reasons. Standard 243–244 leaves related but
   unused, deferred and unrelated packets unchanged and records the judgment.
   Roadmap's record is `review.md`; Initiate's is the proposal origin. This
   distinguishes “related but unused” from “unrelated” rather than mislabeling
   a related packet. No unused packet is rewritten or archived.
4. **Capture overlap — reaches full reconciliation, never a competitor.**
   From Capture's qualified request/evidence/ownership steps, section 4
   (`osgk-improvement-capture/SKILL.md:134–153`) invokes standard 125–139 and
   proposes reconciliation. Section 7 previews corrections/removals and waits
   for exact approval; section 8 verifies the result before checkpointing.
   Standard 160–175 rechecks old claims and integrates the observation in
   existing sections; appending an update is forbidden. Existing repository,
   privacy, identity, approval and successor-commit rules remain in force.
5. **Unclear overlap — stops without a write.** The same Capture entry reaches
   standard 132–141: comparison and reasoning stay in the conversation before
   approval, and unclear overlap stops for the owner with no write. Capture
   section 4 repeats only its local stop and future record location, not the
   comparison procedure. It cannot reach section 8 on uncertain overlap.

All five cases reach the proposal's expected result. The shared standard owns
the scan, reconciliation and disposition procedures. Consumers invoke these
rules and retain only workflow timing, records, confirmation, effects and
stops. The guide explains owner choices; the template prompts for records.
This is instruction-trace evidence only; real-use follow-up remains after
completion and Human Acceptance 1 remains pending the owner's decision.

Writing reconciliation: simplified the walkthrough into entry → decision →
result traces, retained exact identifiers and line references for auditability,
and kept limitations separate. No unresolved meaning or new proof apparatus.

## Automated Evidence 1: Plan and repository structure stay valid

At delivery from reviewed plan `ba687c05`:

- `openspec validate govern-improvement-lifecycle-and-deduplication --strict`:
  passed (change valid).
- `node --test tests/improvement-organization.test.mjs`: passed, 3/3 tests,
  covering active class/metadata, shared owner/consumer links and intact linked
  disposition archive.
- `git diff --check`: passed.

These checks establish structure and links, not agent behavior. No new code,
test apparatus, accepted-spec edit, roadmap write, existing-packet rewrite,
Windows action, publication or external effect was performed. Scope inspection
found only the six planned documents plus this change's tasks/evidence.
All 11 tasks are implemented; independent Change Review and Human Acceptance
1 remain pending. Real-use observation is a post-completion follow-up.

## Change Review Preflight — automatic entry

- Delivery checkpoint: `18c6afcfbbb1db17481f42c18508717fcd4f61d4`.
- Delivery tree: `3256049b3be7f32cc25aadf493a569bf545992da`.
- Immutable reviewed-plan baseline: `ba687c05ed08bb7a7a7e3d8de8dfad0a5c58f0ea`.
- Execute run/session: Pi `01a145a3-fb8f-727d-8609-38f8a075b2e2` in
  `wks_fff034fe359bea82`; delivery commit is the successor to the plan base.
- Scope: the six Documentation Plan targets plus change tasks/evidence;
  effects are instruction delivery and proof records only.
- Dependencies: reviewed design Decisions 1–4, RF1–RF6 dispositions, four
  unchanged delta files and existing structural test. No observed inseparable
  overlap or unrelated dirt; shared files for roadmap item 2 remain sequenced
  after this change.
- Placement: canonical registered branch/worktree and actual Paseo session
  verified at the delivery tip; exact runtime preflight passed, healthy Doctor;
  Status complete and Apply reports 11/11 done.
- Coverage: **new**. This is the first delivered implementation of the reviewed
  plan, spanning the canonical standard and its three workflow consumers,
  template and owner guide. There is no earlier delivery-review baseline.
- Stage 1: isolated read-only review required by automatic new-delivery entry.
  No controlling-plan reviewer choice exists. The Execute launch selection
  and earlier Plan Review reviewer selection do not authorize this reviewer.
  Await owner local/external choice and, locally, model/reasoning pair.
- Preserved proof: Automated Evidence 1 and Manual Check 1 above. Limitations:
  instruction trace is not real-use behavior; Human Acceptance 1 is pending.
  Nothing published, accepted, archived or integrated.

Owner-facing handoff rewrite: simplified to delivery result, passing checks
and one reviewer-choice question; retained checkpoint, review requirement and
pending acceptance. No unresolved ambiguity; no claim of independent review.

## Change Review Stage 2 — not stable

Opus 5.5 / low isolated Stage 1 completed in session
`d3899862-0d5d-4e67-82eb-65acebae81f5`; requested and observed pair matched,
cleanup and repository post-check completed. Findings and dispositions are in
[findings.md](findings.md). The result was usable; it disclosed no independent
command reruns and incomplete inspection of completion guards.

Review Findings 1–5 expose plan omissions in placement/publication consumers
and the completion-time drift check. The earlier “six surfaces are sufficient”
claim is withdrawn: those six satisfy the planned write set, not the complete
workflow outcome. Existing strict validation and 3/3 structural-test results
remain valid for their limited claims. Manual Check 1 does not yet demonstrate
the entire path through placement and integration. Human Acceptance 1 remains
pending and must not be requested on this unstable result.

Same-context rewrite of the Stage 2 assessment and owner correction request:
replaced finding-by-finding owner jargon with the practical contradictions,
exact expansion, preserved boundaries and one approval question. Retained
technical identifiers in the findings record for traceability. No unresolved
meaning is silently resolved; integration-guard behavior remains an explicit
inspection obligation in the proposed corrected plan.

## Change Update — approved delivery-review correction

Updated proposal, design Decision 6 and tasks 5.1–5.4 from the approved
findings packet. Reused the established contradiction evidence; added no new
research, runtime mechanism or spec operation. Four delta files remain
unchanged, so their reviewed applicability is preserved. Existing structural
results remain historical scoped proof; full-path sufficiency remains pending.

Writing reconciliation: proposal explains the missed execution path before
internal details; Decision 6 supplies exact sections, preserved gates and the
code-change stop; tasks point to that settled realization rather than asking
an executor to redesign it. Replaced generic “fix findings” wording with
concrete deliverables and proof. All three planning targets are reconciled;
no unresolved protected meaning, roadmap change or acceptance change.

## Corrected Plan Review — stable

Automatic entry from Update `6fd27771`, predecessor `647fd162`; corrected
plan tree `452e5bdbc76306368fd4f14b14a5fbd859ea1517`. Complete-plan readiness:
schema artifacts complete, proposal/design canonical sections present, full
Apply ledger 11/15 complete and four remaining tasks map to Decision 6.
The four unchanged delta files retain their prior reviewed operations and
scenario applicability; no new accepted behavior is introduced. Captured
origin, roadmap trace, acceptance and authority exclusions are preserved.

Practice archive at `6fd27771` against qualified `origin/main`
`b2f604cb459260e886bf4b8a5c34ce7f81b8394a`: passed, synchronized-spec and
prospective-integration whitespace checks passed, no findings. Strict change
validation passed. Scope is bounded to Findings 1–5 and their concrete
consumers; automatic bounded Stage 1 is context-integrated, Verification rigor.

Stage 1 checked proposal/design/tasks against the approved correction:
all missed consumers, explicit Change Complete timing, origin/base evidence,
exact packet scope and unchanged integration safeguards are represented.
Tasks carry local realization and proof, including a stop for any code need.
No new proof apparatus, external effect or independent strategic scope is
introduced. Stage 2: no new finding; corrected plan stable, execution may
resume under the owner's correction-and-execution approval. Human Acceptance
1 remains pending and the ultimate return is originating Change Review.
This is context-integrated correction review, not another isolated review.

This Review-owned entry is qualified for the same-context Execute checkpoint:
only this evidence path/content, with provenance above, joins the four-task
correction delivery. No unrelated dirt or overlapping owner exists.

## Task 5.1 — discovery and placement correction

Reconciled the roadmap standard's stale packet paragraph, Harness' isolated
roadmap admission and the roadmap skill's placement paragraph with Decision 6.
The standard invokes the canonical full scan/disposition rules; placement
explicitly enumerates full-use archive effects or partial-use remainder paths.
Inspected the diff: unique source, slug/collision, destination absence,
intact bytes, source-removal and link closure remain where applicable;
repository/default-base/occupancy checks are unchanged. No workspace action.

## Task 5.2 — publication and inherited history

Operations now admits full-use archive effects or exact confirmed remainders,
checks every enumerated path against the planning base, and verifies the
resulting packet tree. Accompanying-history inspection includes remainders and
preserves only legitimate confirmed change-owned effects. The lineage guide
summarizes this boundary and links the canonical contract. Diff inspection
confirms B/R/T/P parent order, non-force route, separate publication authority,
policy stops, full inherited history and unrelated-content protection remain.
No integration or publication was performed.

## Task 5.3 — completion invocation and scope inspection

Change Complete step 11 and Operations' accepted-change integration paragraph
now resolve used paths/planning base from origin/confirmation records, stop on
missing evidence, invoke the canonical comparison against qualified T, and
require reconciliation/affected review on changed packets before integration.
The same entry checks enumerated packet effects in full history/prospective tree.

Inspected Operations' historical-roadmap protection and A/C/T/M procedure:
these are agent-owned scope/history/tree checks, not an archive-only executable
allowlist. They preserve legitimate change-owned confirmed effects and exclude
unauthorized inherited effects, now explicitly including remainders. The generic
roadmap integrate implementation (`.openspec-kit/lib/integrate.mjs`,
`verifyScope`/`verifyTopicHistory`) checks exact caller-supplied file paths across
history and resulting tree; it does not classify packets or reject active
remainder paths. Change Complete explicitly retains its own A/C/T/M route.
Thus no code change or new mechanism is needed. This is source inspection of
the guards, not a performed integration or runtime demonstration.

## Task 5.4 — extended walkthrough and writing reconciliation

### Manual Check 1 extension: placement through integration

This extends, rather than substitutes for, the five case traces above.
All paths below are repository-relative. Line references apply to this corrected
payload; the named headings remain the durable navigation points.

1. **Full planning use:** canonical scan/confirmation/archive trace is unchanged.
   Roadmap discovery also enters `.openspec-kit/standards/roadmaps.md:96–101`;
   isolated placement enumerates full-use paths in `harness-workspaces.md:31–43`;
   `osgk-roadmap-develop/SKILL.md:164–166,341–345` admits only those confirmed
   effects. Operations' roadmap publication steps 1–3 (`:432–460`) verify the
   archive, source closure, reference and full history, then unchanged B/R/T/P
   merge safeguards. For a change, Change Complete step 11 (`:309–326`) resolves
   origin/base/packet scope and invokes the drift check before its own A/C/T/M
   integration, backed by Operations' accepted-change integration paragraph.
2. **Partial planning use:** same entry and confirmation path; canonical
   reconciliation keeps the active identity and records taken-on versus remaining
   substance. Harness `:33–41`, roadmap placement/write scope, and Operations
   `:435–442,449–459` expressly admit only the enumerated remainder, validate it
   against the preview and stop if used default content changed against B.
   For a change, Change Complete `:310–317` and Operations `:524–531` require
   the same comparison against qualified T and exact history/prospective-tree
   validation. Missing base/path evidence stops affected integration. No script
   or archive-only allowlist blocks the authorized remainder (task 5.3 inspection).
3. **Unused packet:** canonical unchanged/recorded judgment remains. Placement
   and publication admit only enumerated used-packet effects; unrelated edits
   are excluded by Harness, roadmap write scope and Operations. Inherited
   packet history is inspected at Operations `:487–499`; preserving roadmap
   content cannot accidentally promote an unauthorized packet rewrite.
4. **Capture overlap:** the original Capture trace still reaches only a
   confirmed full reconciliation on the exact packet identity. No roadmap
   placement or planning-use authority is inferred. Existing Capture dedicated
   branch, fidelity, checkpoint and conditional direct-integration route stays
   unchanged; the generic integration check uses exact file paths, not packet
   adoption classification. The added roadmap/completion invocations do not
   widen Capture permission or create a competitor.
5. **Unclear Capture overlap:** the original stop remains before approval and
   packet writes, so no placement/publication path is entered. Compared
   candidates and reasons stay in the conversation until the owner decides.

The corrected trace reaches all five specified results through the applicable
later gates. It does not claim a live workflow run, publish anything or infer
acceptance. The original six-file sufficiency claim remains withdrawn; the
corrected consumer set is justified by the concrete missed execution path.

### Same-context rewrite reconciliation

Invoked the rewrite over all actual revised consumer passages. Agent readers
need exact admission and stop rules at their point of action; guide readers
need a truthful summary. Attempted simpler wording and compared it with each
source and Decision 6:

- Roadmap standard: replaced the old inspection/archive mini-procedure with
  two canonical references and local record/timing; materially simplified.
- Harness: retained explicit full/partial path enumeration and safety checks;
  shorter “packet effects” alone would hide what admission must inspect.
- Roadmap skill: simplified placement authority wording and reconciled its
  later Writes paragraph, which repeated the same obsolete separate-authority
  restriction. This is the same approved scope rule, not a new effect.
- Operations: separated full-use and partial-use validation, simplified the
  inherited-history wording, and placed the drift invocation before integration.
  Retained exact history/tree, authority and parent-order safeguards.
- Lineage guide: simplified archive-only technical detail to owner-level
  full/partial outcomes plus the canonical reference.
- Change Complete: retained origin/base evidence, exact path check and stop
  before integration; shortening to “check drift” would leave the timing gap.
- This evidence extension: shortened to five case traces and separate
  source-inspection limitations; retained identifiers and references.

No unresolved meaning or new rule owner. BASELINE → CHALLENGE → RECONCILE:
only the omitted instruction consumers were added; existing generic exact-path
checks suffice, so no code, classifier, new fixture or coordination state.

### Automated Evidence 1 repeated after correction

- `openspec validate govern-improvement-lifecycle-and-deduplication --strict`:
  passed.
- `node --test tests/improvement-organization.test.mjs`: passed, 3/3.
- `git diff --check`: passed.

These remain structural evidence, not observed agent judgment. The changed
consumer rules receive the extended manual trace and source inspection above.
All 15 tracked tasks are delivered. Independent bounded Change Review and
Human Acceptance 1 remain pending.

## Change Review return — stable, Human Acceptance pending

### Preflight and independent bounded verification

Automatic return from Execute `cfdeb292`, baseline `6fd27771`, original
Stage 1 delivery baseline `18c6afcf`. Coverage **bounded**: only the approved
Findings 1–5 correction and directly affected consumer relationships. Generic
Git and actual Paseo session placement passed at the corrected tip; the
worktree was clean. Structured exact-runtime diagnostics passed; Status
planning complete; Apply reports 15/15 complete, no remaining tasks.

Verify dimensions:

- **Completeness:** 15/15 tasks; all 15 added/modified requirements across four
  delta files have instruction implementation. Improvement-reporting maps to
  the shared standard and Capture/Initiate/Roadmap consumers; change-initiation
  maps to Initiate discovery/use; governed-work maps to Harness scope and
  roadmap admission; roadmap-development maps to discovery, records,
  confirmed effects and Operations publication.
- **Correctness:** full-use, partial-use, unrelated/deferred, overlap,
  uncertainty and omitted-confirmation scenarios follow the recorded traces.
  Placement/publication scope and changed-default scenarios are now traced
  through their actual consuming steps. Structural tests do not establish
  agent judgment; real agent behavior remains unobserved, as planned.
- **Coherence:** Decisions 1–6 and the extended Documentation Plan are realized;
  canonical packet procedures stay in one owner. Consumers retain local timing,
  scope, record and stops. No code, new fixture, classifier, external effect,
  roadmap strategy edit or existing-backlog cleanup was added.

Independently reran at `cfdeb292`:
`openspec validate govern-improvement-lifecycle-and-deduplication --strict`
passed; `node --test tests/improvement-organization.test.mjs` passed 3/3;
`git diff 6fd27771..cfdeb292 --check` passed. Original unaffected proof is
preserved; corrected Manual Check 1 supersedes the earlier incomplete full-path
claim. No new critical issue or warning found in this bounded review.
Findings 1–5 resolved in [findings.md](findings.md).

### Human Acceptance 1: Owner decision on Manual Check 1

**Accepted** by the owner ("approve and complete.") after the six-outcome
evidence walkthrough, including case 6 (split-ownership routing) and its
independent live rerun. The owner was asked whether the walkthrough gives the
intended outcomes: full use archives intact; partial use leaves a
current reconciled remainder; unused packets stay unchanged; overlap enhances
rather than competes; unclear overlap stops without a write. The extended
trace includes placement, publication and completion safeguards. A clarification
or rejection returns to Change Review assessment rather than inferred approval.
Real-use observation remains a post-completion follow-up, not a claimed test.

Owner-facing assessment rewrite: shortened the result to corrected rules,
passing checks and the five concrete outcomes, with one acceptance question.
Retained acceptance ID, evidence locator, instruction-only limitation and no
completion/publication authority. No unresolved writing target.

### Human Acceptance 1 support: owner-approved live Capture tests

The owner approved two live Improvement Capture runs with no write allowed
("approve. use 6.1 sol low."). Both were started with a direct `paseo run` in
this workspace (`wks_fff034fe359bea82`), using provider `pi`, model
`openai-codex/gpt-6.1-sol` and thinking `low`, with no `--cwd` and no
`--new-workspace`. Both ran from change checkpoint `c562a510`. Afterwards the
working tree was clean, HEAD was unchanged, and the worktree count (6) and
branch count (22) were unchanged.

- **Test A, clear overlap (agent `f879d361`).** Observation: the release
  command reports failure after a successful publish because of the
  attestation race. **Result: passed for case 4.** The agent identified
  `improvements/bugs/harden-release-command` defect 1 as an exact duplicate
  and created no competing packet. It recorded which other active packets and
  roadmaps it compared and why each was unrelated, and confirmed the claim
  against `scripts/release.mjs:100–111`. It proposed no rewrite because the
  observation added nothing new. That reading is reasonable: the existing
  packet is already current, so a full rewrite would change nothing. The
  owner may still want to confirm that "no new substance, no rewrite" matches
  their intent.
- **Test B, intended unclear overlap (agent `5e2746ab`).** Observation:
  routine Execute work should automatically use a cheaper model. **Result:
  inconclusive for case 5.** The agent found
  `configurable-agent-model-profiles` and declined to create a competing
  packet. Governance qualification then refused the target with
  `archived-target-requires-owning-route`. The packet is still active on this
  change branch, but `main` (`268e4646`) has archived it as
  `improvements/archive/2026-10-16-configurable-agent-model-profiles/`. The
  agent stopped with no write. The stop was correct, but the cause was
  archive drift between this branch and `main`, not the unclear-overlap
  rule, so case 5 was not exercised. This also shows that Capture started on
  an outdated change branch sees stale packets. The normal Capture
  placement, an isolated worktree from the default branch's tip, avoids this.

Limits: two runs, one model, started from a change branch rather than
Capture's normal default-branch placement. Case 5 still rests on the
instruction trace in Manual Check 1.


## Owner review comments 1–3 — implementation-only trim

Implemented the exact approved correction from `findings.md` at predecessor
`7352097dc80fdaef7a1c215b38f672401b01f589`. Only Change Complete step 11,
Initiate's discovery step 1 and Roadmap Develop step 4 changed. The shared
standard, Capture, Operations, Harness, guides, plan and deltas are unchanged.
All 15 tracked tasks remain complete; this is correction of their delivery.

Same-context rewrite: agent readers need the local invocation, records and
scope at each point of action, with shared rules owned by the standard.
Compared actual replacement passages with the approved comments and source:
Complete removes only the repeated changed-packet consequence, retaining
origin/base resolution, missing-evidence stop, qualified T and exact tree scope;
Initiate replaces advisory/preview repetition with the planning-disposition
link, retaining scan timing, origin record, pre-confirmation write prohibition
and strategy routing; Roadmap replaces preview, confirmation, archive-check,
drift and advisory repetition with that link, retaining its own checkpoint,
full/partial scope enumeration and authority boundary. All three materially
simplified; none unresolved. This entry is shortened to scope, proof and limits.
BASELINE → CHALLENGE → RECONCILE: three thin invocations suffice; no new rule,
state, command or test apparatus is needed.

Manual Check 1 citations rechecked against the changed passages and canonical
headings: discovery remains at Initiate `Develop the intended planning meaning`
step 1 and Roadmap Develop step 4; completion remains step 11. Historical line
ranges above identify the earlier payload, not current line positions. The
canonical planning-disposition anchor still supplies named confirmation,
partial-use preview, intact-archive safeguards and the default-drift stop.
The five case traces and placement/integration extension remain supported;
use their named steps/headings after these line moves. This is source inspection,
not a new live workflow run. Prior live Capture limitations remain unchanged.

Automated Evidence 1 repeated: strict OpenSpec validation passed;
`node --test tests/improvement-organization.test.mjs` passed 3/3;
`git diff --check` passed. Exact-version preflight passed with healthy Doctor.
Preserved proof: unchanged standard, placement/publication guards, delta
applicability and earlier bounded review. Invalidated proof: only old consumer
line positions; no behavioral claim is strengthened. No external or Windows
operation, publication, acceptance or integration occurred.

Checkpoint selection: owner-approved Review → Execute correction; source
mutation owner Execute; predecessor is relied upon and remains reachable.
Create one `execute: trim repeated packet rules in workflow consumers`
correction successor, with only the three skill paths and this evidence path.
Run: Pi session `01a145eb-bc75-7471-a098-299fb80e525e`, workspace
`wks_fff034fe359bea82`; immutable base is the predecessor above. No unrelated
dirt or inseparable overlap observed. Delivery then enters Change Review
Preflight automatically; review and acceptance remain pending here.


## Change Review — bounded return on owner comments 1–3

Automatic Preflight receives Execute `cad84048b5657cb6491fa1a3418cd56448323506`
(tree `69fbbce4f08ad92b8f8febf1b19667705d19c87b`) against `7352097d`.
Coverage is bounded: three named consumer passages and correction evidence,
with unchanged canonical standard, plan, deltas and integration mechanisms.
Exact-runtime preflight/Doctor passed; Status complete and Apply 15/15 done.
Registered non-primary worktree, canonical branch and actual Paseo session
match the approved launch; no unrelated dirt or inseparable overlap observed.
Stage 1 is context-integrated under automatic bounded-correction rules.

Verification: completeness remains 15/15 tasks, with the prior requirement
mapping preserved because no delta or canonical behavior changed. Correctness:
compared all removed clauses with the linked standard's planning-disposition
section; confirmation, partial preview, archive safeguards and drift stop remain
owned there. All required local invocation/record/scope/stop clauses remain.
Coherence: the three consumers are thinner, consistent with design Decisions
1–2 and 6 and the exact approved comments. No code-pattern check applies to
this instruction-only correction. Unchanged delta applicability and unaffected
prior evidence are reused; live-agent behavior is not newly verified.

Independently repeated Automated Evidence 1 on the committed correction:
strict validation passed, structural tests passed 3/3, and
`git diff 7352097d..cad84048 --check` passed. Manual Check 1's named-step and
canonical-anchor citations remain usable after line moves as reconciled above.
Stage 2: comments 1–3 resolved, no new critical issue or warning; corrected
delivery stable. Human Acceptance 1 remains pending, with prior live Capture
case 4 support and inconclusive case 5 unchanged. No acceptance is inferred.

Review-record checkpoint selection: substantive review now relies on
`cad84048`, which is preserved. Record this terminal review result in one
linked successor retaining `execute: trim repeated packet rules in workflow consumers`;
only findings/evidence change. No amendment, publication or implementation
change is authorized or performed by Review.

Same-context rewrite of findings, this review return and owner-facing request:
shortened to the three concrete retained boundaries, check results and one
Human Acceptance 1 question. Retained provenance, exact checkpoint, instruction-
trace limitation and pending acceptance. All writing targets reconciled; no
unresolved meaning. Remaining implementation tasks: none; blocked tasks: none.

## Plan Review — split-ownership correction

- **Entry:** automatic, after Change Update `9a771425`, `b893ae93`, `4ae4fc7d`
  realizing the owner-approved correction packet in `findings.md`
  (`b00a4f5a`).
- **Coverage / rigor:** bounded / Verification, context-integrated. Scope:
  proposal "Split ownership" bullet, case 6 and the correction section;
  design Decision 1 step 5, Decisions 2 and 4 wording, Decision 7; the
  `improvement-reporting` capture-inspection requirement and its new
  scenario; task group 6 and the case 5 rerun follow-up.
- **Practice archive:** `specs-invalid` at `9a771425` (requirement over 500
  characters, `openspec/specs/improvement-reporting/spec.md`). Stage 2
  accepted it as a plan defect and Change Update shortened the text
  (`b893ae93`, `4ae4fc7d`). At `4ae4fc7d` it reports `passed` against
  `origin/main` `19242653`. Strict validation passes.
- **Recheck:** the changed meaning, the preserved meaning, the affected paths
  and the proof in the packet each appear in the plan. The unclear-overlap
  recommendation stays conditional ("when supportable"). The roadmap-fit stop
  is carried by design Decision 1 without a new delta. No roadmap, packet or
  publication effect.
- **Result:** stable. Execution of task group 6 is authorized by the owner's
  "make that change". Human Acceptance 1 is still pending.

## Task group 6 — split-ownership route

- **6.1** `.openspec-kit/standards/improvement-proposals.md`
  `## Inspect relevant proposals and roadmaps`:
  - new step 6 (lines 140–150) covers split, consolidate and one-owner
    routes, then a strategic stop with no write;
  - step 7 (lines 151–153) makes the unclear-overlap stop recommend a route
    when supportable;
  - the roadmap-fit stop (lines 158–160) recommends a selection when
    supportable;
  - steps 1–5 and the portfolio paragraph are unchanged. No reference
    elsewhere used the old step number.
- **6.2** Capture §4 (`SKILL.md` lines 140–142) names unclear or split
  overlap and links the standard's recommended route without restating it.
  The owner guide (`docs/improvement-proposals.md` lines 22–25) adds one
  sentence on splits and the strategic choice. The standard remains the
  owner.
- **6.3 Same-context rewrite:** the three revised passages were checked for
  plain wording and preserved meaning. There is one owner and two thin
  links, and no meaning drift from design Decision 7.
- **Manual Check 1, case 6** (a capture clearly overlaps a packet and a
  roadmap item):
  1. Capture §4 applies the standard's inspection rules.
  2. Step 5 alone would demand two routes. Step 6 applies instead: name each
     part and its owner, recommend split, consolidate or one owner with
     reasons and the main alternative, and stop for the owner or Roadmap
     Develop with no write.
  3. Capture §7 approval is never reached.

  Result: as stated in the proposal. Instruction-trace limitation: the live
  rerun, after Change Review, is the behavioral check.
- **Automated Evidence 1, repeated:** `openspec validate ... --strict` is
  valid; `node --test tests/improvement-organization.test.mjs` gives 3 pass
  and 0 fail; `git diff --check` is clean.

## Live case 5 rerun after the split-ownership correction

At `33c4e8ae`, GOVERNED Capture of test target
`preserve-context-across-compaction-and-handoffs` was admitted, with no slug
or branch collision. It ran steps 1–4 on the same observation.

- Step 6 of the delivered standard applied. The parts and owners were the
  in-session half → `optimize-harness-context-compaction` and the handoff
  half → roadmap `owner-configured-models-toward-automated-lifecycle-handoffs`
  item 3; findings visibility was already adopted in item 2.
- It recommended **split** with reasons (independent purposes; the packet
  already covers most of the in-session half). It gave **consolidate** as the
  main alternative.
- It stopped for the owner or Roadmap Develop as a strategic decision, with
  no write, commit, branch or publication.

**Result:** passes the criterion in the correction packet. Limitation: the
rerun was performed by the same session that wrote the rule, so it shows the
instructions produce the result, not independent agent behavior. An
independent session or the next real overlapping capture would give stronger
evidence.

## Independent live case 5 rerun

Owner-approved work session `e0e43d17-3a0b-457a-8819-129e485b8b29` (Pi,
`claude-bridge/claude-opus-5-5`, low) at `d9119454`. The prompt left out the
expected result. The session was admitted to GOVERNED Capture of the test
target and scanned all active packets, roadmaps, the active change and the
relevant archived dispositions.

- It stopped at step 4 under the standard's multiple-owner rule (step 6),
  writing nothing.
- It named the parts and their owners: the compaction part →
  `optimize-harness-context-compaction`; the handoff part → roadmap
  `owner-configured-models…` item 3, plus item 2's first part.
- It recommended **split** with reasons and gave **consolidate** as the main
  alternative, explaining why it did not prefer it.

**Result:** passes the correction packet's criterion in a session that did
not write the rule. Limitation: the session did not re-run `git status` in
its last command. This session observed a clean tree at `d9119454`
afterwards.

### Human Acceptance 1 — decision

Accepted for all six outcomes ("approve and complete."). The owner was shown
these limits and accepted them:
- outcomes 1–3 and 5 rest on instruction traces;
- outcomes 4 and 6 also have live runs;
- real-use observation stays a post-completion follow-up.

## Change Complete

- **Guards:**
  - 18/18 tasks complete; Automated Evidence 1 and Human Acceptance 1 are
    terminal (accepted, "approve and complete."); strict validation passes.
  - Accepted checkpoint A = `1a1fe8ad`; target T = `origin/main` `19242653`.
  - Used-packet drift check: the archived source packet
    `govern-improvement-lifecycle-and-deduplication` is unchanged on T since
    the planning base `ad73c748`.
  - Files changed on both sides (`osgk-change-initiate/SKILL.md`,
    `harness-workspaces.md`) were edited in separate sections; `git
    merge-tree` against T is clean. No change-owned drift.
- **Roadmap:** `direct-integration-and-clean-branches` item 3 Status set to
  Done, with a link to this archive, written onto T's file bytes. That is
  the only roadmap edit.
- **Practice archive** with `--roadmap-file`: `passed` against T.
- **Archive:** `openspec archive` succeeded: 2 requirements added, 13
  modified, 0 removed, 0 renamed.
- **Links:** 5 outbound links in this archive were rewritten for the new
  depth. The source packet's `disposition.md` link was repointed to the
  archive. Every relative link resolves.
- **Strategy reconciliation:** the Done edit is the only effect, and nothing
  material changed. The roadmap's remaining items are unaffected, so no
  Roadmap Develop follow-up is needed.
- **Paseo workspace** `wks_fff034fe359bea82` is retained.
