# Owner-configured models roadmap: review routing scenarios and placement chart (item 3b follow-up)

Previous review: [proportional review routing (item 3b)](review-history/2026-10-16-proportional-review-routing-revision-review.md), preserved from `review.md` after its stable result at `336f8d8bf67b1cfebf58b91feeefcea4902fb63f`, published in `main@a359baeae13812cbf2e8f25c024f491a47a8541d`. Only its one relative link was adjusted so it resolves from `review-history/`; its text is otherwise unchanged (SHA-256 before the link adjustment `9b7be4d94efcdeb3…`).

## Authority and authoring scope

While previewing Change Initiate for 3b (`proportional-fresh-context-review-routing`), the owner gave feedback that changes 3b's protected meaning and asked whether every scenario from the earlier discussion had been kept. Two scenarios were missing from the published text and two decisions were new. The owner chose same context for bounded Focused reviews, accepted moving role configuration to 3c, and approved this bounded update: "Okay, I approve those updates and then I want you to route to a fresh context. GPT Astra Medium for a roadmap review focused on this item. But also ensuring alignment with the overall roadmap."

Confirmed meaning:

- **Placement chart in 3b:** coverage and rigor together decide where a review runs. New or effectively new: fresh at every rigor. Bounded: same context at Verification and Focused, fresh at Deep and Adversarial. Unbounded: stop and rescope. Rule 2 now refers to the chart.
- **Scenario table in 3b:** rows 1–16, adding re-review of code fixes in the new Execute context (row 6), a new Execute context for a corrected plan (row 8), owner-requested general versus targeted reviews (rows 13–14), and Deep or Adversarial rigor on a bounded change (row 16).
- **Rule 6:** owner-requested reviews follow coverage; a general review of the whole plan or implementation is fresh, a question about one area is assessed in the current context by the chart. This replaces "always start in a fresh session".
- **Policy standard:** 3b names a new `.openspec-kit/standards/context-and-handoffs.md` as the single owner of when a fresh context is needed and what handoffs carry; `harness-workspaces.md` and `operations-and-handoffs.md` keep the mechanics and link to it.
- **Roles out of 3b:** 3b does not change model roles or `model-roles.yaml`; fresh review sessions use existing workflow mappings until 3c.
- **3c configuration model:** capability profiles (planner, deep planner, architect, worker) independent of lifecycle phase; a profile-to-model section and a workflow-to-profile section; a repository overlay mirroring the Kit default's structure; a plan overlay with only workflow-to-profile assignments; plans reference profile names; 3c decides how lifecycle-named entries migrate.
- **Source direction:** the owner's coverage refinement and the lifecycle-independent profiles are quoted.
- **Unchanged:** objective, audience, principles, every other item, the sequence, authority boundaries and `launch-approval` settings.

Authorized sequence: fast-forward the roadmap worktree to `main@a359baea`, author, checkpoint, Review in a fresh session as the owner directed, publish the roadmap-only result to `main` once Review is stable, then resume the Change Initiate preview for 3b. No specification, standard, skill, improvement packet, `cli-agent-actions` or paused-change edit is authorized.

Base: the roadmap worktree `/home/ubuntu/Dev/osgk-roadmap-automated-handoffs` was clean and fast-forwarded from `336f8d8b` to `a359baea` before authoring.

Frozen authoring paths:

- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review.md`
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review-history/2026-10-16-proportional-review-routing-revision-review.md` (moved, one relative link adjusted)

Improvement scan: unchanged since `main@1797c048`; no packet effect.

## Authoring result

`roadmap.md`: two Source direction bullets added; 3b rule 2 refers to the placement chart; rule 6 follows coverage; 3b gains the placement chart, the sixteen-row scenario table and the policy standard paragraph; 3b's open design points no longer include role choice and state that 3b leaves model roles alone; 3c records the owner's configuration model.

## Review

### Preflight

Entry: human, in the fresh review context requested by the owner (GPT Astra,
medium thinking). Stage 1 runs in this presiding context without another
reviewer dispatch, under the currently installed review rules—not the proposed
3b rules. The owner's receiving instruction explicitly ends at publication and
control return; it does not authorize starting Change Initiate.

Review target: authoring checkpoint `4c6c3101956a41bd2dc0b8870b1f9fab9c450e64`.
Published base B: `a359baeae13812cbf2e8f25c024f491a47a8541d`. Prior independently
reviewed strategy: `336f8d8bf67b1cfebf58b91feeefcea4902fb63f`, preserved in the
linked historical review and published at B. The exact three frozen paths
above are the complete B-to-authoring diff; no packet or implementation effects.
The registered roadmap worktree is clean at entry, on the named roadmap branch,
sharing `/home/ubuntu/Dev/openspec-governance-kit/.git`. Other worktrees and their
work remain untouched. No branch/worktree deletion is authorized.

Coverage: **bounded**. The approved revisions replace the earlier size-only
routing shorthand with coverage plus rigor, refine owner-requested review
placement, assign policy ownership, and define 3c's configuration structure.
The prior objective, authority boundaries and sequence remain applicable.

Rigor: **Focused**. Factor evidence:

- Scope: 3b and 3c plus their direct relationships across the whole roadmap;
  every changed surface and earlier claim affected by them is identifiable.
- Risk: ambiguous routing could send a correction to the wrong context or
  reintroduce a second review launch; this is consequential guidance, not yet
  an implemented route.
- Complexity: check the chart against seven rules, sixteen scenarios and
  items 2c, 3a/3d and 4a–4f. The owner has settled the strategic choices.
- Uncertainty: runtime feasibility and exact migration are deferred explicitly
  to the relevant changes; this review does not claim delivery proof.
- Reversibility: roadmap-only text is reversible; no runtime or configuration
  is changed here.
- Invalidated claims: unconditional small/same-context routing and always-fresh
  owner reviews no longer apply. Earlier sequence and authority claims survive.
- Alternatives: retain the chart as controlling rather than add separate
  exceptions to each scenario; retain existing mappings until 3c rather than
  pull configuration migration into 3b. Both follow the confirmed meaning.
- Direct provability: source comparison, chart/scenario cross-checking, whole-
  roadmap reading and link checks suffice for this bounded strategy review.

### Stage 1 — inspect and challenge

1. **Routing summaries omit the chart's exceptions.** Rule 3, the underlying
   principle, scenario 3, scenario 6 and item 3's proof still imply that small
   fixes stay in context. Scenario 6 also assumes every code-fix return is
   bounded. That contradicts fresh Deep/Adversarial review and reassessment
   of coverage. The chart and confirmed meaning already settle the answer;
   these summaries should defer to it rather than define a competing rule.
2. **Removed planner hop is described too broadly.** Saying 3b removes “the
   move from Execute to a planner session” could also remove rule 5 and 4c's
   required route for planning problems. The removed hop is the extra planner
   session used solely to dispatch a reviewer, not the planning-problem route.

Whole-roadmap assessment:

- The objective still balances fewer routine owner interventions with correct
  context and models. Fresh review does not grant publication, acceptance or
  protected-meaning authority; all launch settings retain that boundary.
- All sixteen scenarios are present, including fresh execution after isolated
  code review and corrected plans, targeted versus general owner requests,
  and bounded Deep/Adversarial reviews. Feedback still enters Stage 2; it is
  not an unconditional exemption for subsequent review placement.
- 3b's proposed policy standard has one owner for routing and handoff content;
  Harness and Operations retain mechanics. This is a future change result,
  not permission to create or edit standards during this review. The existing
  roadmap-review procedure is not silently replaced by the proposed Plan and
  Change Review routing.
- 3c faithfully separates capability profiles from lifecycle assignments:
  model mapping and workflow mapping in defaults and the repository overlay;
  only workflow-to-profile assignments in plans. Existing lifecycle-named
  entries are migration inputs, not additional mandated profiles. Capability
  names do not grant workflow authority. The current `model-roles.yaml` confirms
  why migration is needed; it remains unchanged by 3b and this review.
- The principles' worker/planner descriptions are intended responsibilities,
  not a ban on 3c's explicit cross-workflow assignments. Plans still name
  profiles rather than model IDs; runtime escalation remains 3d's work.
- 2c's source-session closure agrees with no reviewer return. 3a preserves
  accepted findings for 3d. 3b can precede item 2 because it uses the existing
  helper, while 3c/3d depend on provenance. 4a precedes plan overlays and can
  use existing mappings/settings; later transitions depend on 3c/3d. Rules 4/5
  match 4c/4d, and 4b replaces helper launches with transition actions.
- The sequence, simpler alternative and completion condition remain coherent:
  3b next, provenance before new transition machinery, 3a before 3d, and
  `never-ask` only after 3d. Each item retains a useful outcome and real-use
  proof; no new support item or prerequisite is needed.
- The linked `cli-agent-actions` roadmap supplies the accepted action runtime,
  not a model router. Its retained post-review-routing exclusion does not
  transfer ownership of these transitions. No related roadmap or packet needs
  editing for this result.
- Canonical strategy stays in `roadmap.md`; review history remains linked.
  No separate support document is needed. Relative link destinations in all
  three frozen files resolve. Historical owner quotations remain attributed;
  the later coverage refinement explicitly supersedes the older quotation.

Limitations: this is a strategy/documentation review, not an implementation,
launch, Pi feasibility or migration test. No external research or remote-host
operation is needed to resolve these local consistency questions.

### Stage 2 — assess, decide, and route

1. **Accept / local correction:** make the summaries in finding 1 defer to the
   placement chart. Keep code-fix assessment in the new Execute context, with
   same-context review only when coverage and rigor permit it. Add one scenario
   preamble explaining that fixes are not automatically bounded or low-rigor.
   This corrects a current routing contradiction within already confirmed
   meaning; it adds no new strategic decision.
2. **Accept / local correction:** qualify the removed planner hop as solely
   for reviewer dispatch and retain rule 5 explicitly. This resolves finding 2
   without changing any route, dependency or role.

Both corrections return to Authoring in this same context under the owner's
explicit wording/consistency authority. The chart, scenario numbering, 3c
configuration model, quotations, objective, principles, sequence and completion
condition are retained. The same-context writing pass replaces size-only
shorthand with direct chart references and makes the retained planning route
explicit; required identifiers and conditions are preserved.

Validation: relative link destinations resolve in the three frozen files;
all sixteen scenario rows remain. The first row-count check missed Markdown
indentation; an indentation-aware check passed. Exact comparison confirms the
objective, principles, 3c, item 4, sequence and completion are unchanged.
`git diff --check` passes. No OpenSpec artifact is mutated, so the OpenSpec
runtime preflight is not triggered.

Checkpoint decision: preserve the substantively reviewed authoring checkpoint
`4c6c3101` and its `roadmap: add 3b placement chart and scenarios; record 3c
configuration model` identity. This owner-invoked review/correction run uses
one linked `roadmap:` successor for the two corrected files and this review
record; no amendment or separate record-only commit. The historical review
file remains unchanged from the authoring checkpoint.

The current episode remains in `review.md`: moving it to a new history file
would exceed the owner's frozen paths. Do not overwrite the older historical
review to satisfy rollover. Preserve this episode intact for a later expressly
scoped rollover.

Bounded recheck of correction checkpoint `f3d7f3b5`: both accepted findings
are resolved. Rule 3 and scenarios 3/6 now defer to the unchanged chart; the
scenario preamble preserves coverage reassessment, including unbounded stops.
Rule 5's planning route remains intact, and item 3's proof follows the chart.
No new defect or strategic choice was exposed. The committed diff contains only
the two authorized files and passes `git diff --check`.

Result: **stable**. Preserve the reviewed correction checkpoint and add this
terminal result in one record-only `roadmap:` successor; do not amend a reviewed
identity. Publication authority remains the owner's confirmed sequence.

Publication inputs: B and freshly observed T are both
`a359baeae13812cbf2e8f25c024f491a47a8541d`; R is the terminal-result successor
containing this record. The unique destination is origin's `refs/heads/main`
at `Domestic0641/openspec-governance-kit`, verified through its symbolic HEAD
and matching fetch/push URL. GitHub policy reports direct-eligible, merge-commit
compatible, no active rules and an unprotected default. Local `main` is behind
published B; it is not used as the publication baseline or advanced here.
The full B-to-R history is restricted to the three frozen roadmap files.
No packet effect, cleanup release or change-file edit is included. Keep this
roadmap workspace and all other worktrees. The integration command must verify
P's parents T then R and read back publication; report its result to the owner.
No Change Initiate follows in this session.
