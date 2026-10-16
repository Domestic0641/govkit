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
