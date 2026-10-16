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

Pending. The owner directed a fresh-context Review on GPT Astra at medium thinking, focused on item 3b and its alignment with the whole roadmap.
