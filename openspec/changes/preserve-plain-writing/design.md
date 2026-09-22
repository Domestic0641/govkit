## Context

See [the proposal](proposal.md) for the problem and confirmed scope. The current
kernel links to Governance's communication rule but gives no direct instruction
to write plainly in brief messages. The rewrite skill requires an actual
attempt and permits retention for precision or required tokens; it does not
explicitly recognize clear owner-approved wording as a reason to retain text.

## Goals / Non-Goals

Keep one complete communication rule in Governance and one bounded rewrite
operation in the existing skill. Make the kernel instruction useful on its own
while retaining its canonical links. Plain writing applies to brief messages;
the formal rewrite operation keeps its existing substantial-writing trigger.

Do not turn retention into an exemption from attempting a rewrite. Do not
change authority, confirmation, review, safety, uncertainty handling, required
metadata, or the meaning of immutable quotations. No additional writing
reviewer, service, vocabulary list, score, test harness, or lifecycle is needed.

## Decisions

### Use the existing owners

Governance will state the broad plain-writing duty and source-comparison rule.
The kernel will give a direct reminder and link to that owner. The rewrite
skill will explain how its existing attempt and reconciliation handle a
candidate that is less clear than the source. If no faithful improvement
results, return the source wording with a concrete retention reason. Clear
owner-approved wording is a valid reason; forced synonym changes are not proof
that rewriting helped. Added jargon or abstraction must be rejected when it
adds difficulty without necessary precision.

The Documentation standard remains responsible for durable-document quality.
Its existing requirement for an attempt remains; adjust only its retention
wording if it conflicts with the clarified result. Other workflow consumers
already invoke the same skill and need no edits.

### Keep the smallest complete outcome and plan

The objective is to write clearly and keep that clarity during rewrites. The minimum complete
outcome needs both a direct reminder and preservation during the actual
rewrite; either alone leaves part of the confirmed problem untreated. The
minimum complete plan uses the existing kernel, Governance, and rewrite skill,
keeps the two kernel copies aligned, and checks the three agreed examples.

A credible smaller implementation puts the complete comparison rule only in
Governance and leaves the skill unchanged. It is insufficient because the
skill currently limits substantial-retention reasons to precision or required
tokens. Clarifying the skill removes that conflict. Documentation needs
only a corresponding retention clarification if its wording conflicts, not a
new method. The two specification deltas cover the changed communication duty and rewrite
result. Three source/result pairs answer the
owner's question more faithfully than a prose-presence test; further examples
and automation have no demonstrated current value.

### Use three bounded historical examples

Use the repository at the initiation base recorded in `plan-review.md` for
archived sources. Preserve quotations exactly and write replay results only
in this change's eventual `evidence.md`; do not edit history.

1. **Response:** Use the recorded presentation failure in
   [CR-OWNER-003](../archive/2026-09-21-make-external-advisory-packets-artifact-ready/findings.md#cr-owner-003--execute-direction-was-treated-as-a-redundant-approval-gate).
   Replay a short response that explains the recorded correction in ordinary
   language instead of relying on `CR-OWNER-002`. The record identifies the
   label and missing explanation, not a complete verbatim response. Label the
   input as a reconstruction from that record. Preserve the historical
   authority boundary and distinguish the writing check from proof that the
   original approval-routing defect is fixed.
2. **Proposal:** Use the first `What Changes` bullet in
   `bee092251fa5cac17683b21f7a81768ddecb8180:openspec/changes/simplify-proposed-solutions-and-preserve-parent-objective/proposal.md`,
   beginning “Make Change Boundaries the canonical owner”. Compare a rewrite
   with the source and the intended behavior documented in
   [Review Finding 4](../archive/2026-09-08-simplify-proposed-solutions-and-preserve-parent-objective/findings.md#review-finding-4-the-delivered-rules-use-undefined-and-compressed-language).
   The reader must understand choosing the simplest complete result, keeping
   support tied to its objective, approving a separate objective, and assessing
   several fixes together without losing the canonical ownership distinction.
3. **Clear approved wording:** Use the final archived proposal's `What Changes`
   bullet beginning “If a series of fixes would materially change the approved
   plan” in the
   [same change](../archive/2026-09-08-simplify-proposed-solutions-and-preserve-parent-objective/proposal.md).
   Its [final acceptance record](../archive/2026-09-08-simplify-proposed-solutions-and-preserve-parent-objective/evidence.md#final-human-acceptance)
   establishes owner approval of the corrected result, not owner authorship of
   that sentence. Attempt a rewrite, compare it with the approved source, and
   preserve the source when the attempt adds no clarity. Do not invent a
   defect merely to force a textual change.

For each pair, record the source, intended reader, practical meaning, result,
and any lost condition or added difficulty. Keep metadata and quoted evidence
separate from the prose being rewritten. A result supports only that example
when the point is clear and all necessary meaning survives; lost meaning or
added difficulty contradicts it, and uncertain provenance is inconclusive.
These are historical development examples, not independent measurements or a
claim about a model's general behavior. Prepare them during execution before
requesting the owner's satisfaction decision through Change Review.

The archived
[writing-evaluation evidence](../../../improvements/archive/2026-09-06-strengthen-writing-evaluation-for-human-usability/evidence.md)
supports the need to compare actual wording rather than trust a prior pass.
Its within-case observations do not prove why the checks failed. The Item 5
terminal record reports both acceptance labels accepted; the external-advisory
change's [terminal record](../archive/2026-09-21-make-external-advisory-packets-artifact-ready/evidence.md#human-acceptance-1-completion-disposition)
reports its real-use acceptance waived. Preserve that distinction. No prior
passing test or waiver counts as proof of this correction.

## Documentation Plan

| Surface and reader need | Owner and treatment | Delivery and proof |
| --- | --- | --- |
| Kernel: agents need an immediate plain-writing instruction | Governance owns the full rule; `.openspec-kit/templates/agents-block.md` carries the concise instruction and existing links | Update it and synchronize only the managed block in `AGENTS.md`; compare the two copies and run the existing distribution check |
| Communication: agents need the general duty and fidelity boundary | `.openspec-kit/GOVERNANCE.md#clear-communication` remains the complete owner | Add the plain-writing and source-comparison clarification; inspect scope, safeguards, and existing links |
| Rewrite: producers need to know when to keep source wording | `.agents/skills/osgk-same-context-rewrite/SKILL.md` owns its bounded operation | Clarify attempted rewrite, source comparison, and justified retention; exercise the three examples |
| Durable writing: maintainers need a consistent retention rule | `.openspec-kit/standards/documentation.md` retains its existing ownership and method reference | Reconcile retention wording only if needed; otherwise record `NONE` with the inspected reason |
| Evidence: owner and reviewer need inspectable examples and limits | This change's `evidence.md` during execution | Prepare three source/result pairs and acceptance material; keep historical files unchanged |
| Other skills and guides | `NONE`: existing canonical links and invocation timing remain accurate | Inspect directly affected references; no navigation move or duplicated method |

No new permanent guide or index entry is needed. These are local revisions in
existing locations, and the examples belong to this change's evidence rather
than installed guidance. Use the existing documentation-link check and the
project's [testing guide](../../../docs/testing.md); its group purposes and
triggers remain unchanged, so no testing-guide or inventory edit is planned.

## Risks / Trade-offs

- Retention could become an excuse to skip the attempt. Keep the actual attempt
  and concrete reconciliation, and compare candidate and source.
- Simplification could remove a safeguard. Inspect each result for necessary
  conditions, permissions, uncertainty, precision, and stops; route unresolved
  meaning through the parent workflow.
- Three selected cases may look better without improving future writing. State
  the limited result and do not infer universal compliance or causal benefit.
- Required retention wording in Documentation may be overlooked. Inspect that
  exact consumer before declaring the delivery coherent.

## Migration Plan

After separately authorized execution, deliver the coordinated source edits on
this change branch. Normal kit distribution carries the template and rule
changes; this plan authorizes no installation or publication. Before acceptance,
rollback means restoring only this change's delivery edits to the reviewed
base. No data, runtime, or schema migration is needed.
