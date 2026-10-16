# Owner-configured models roadmap: proportional review routing (item 3b)

Previous review: [context, provenance and transitions revision](review-history/2026-10-16-context-provenance-transitions-revision-review.md), preserved from `review.md` after its stable result at `d2ee29e88f4821298780b2fc914148d525b954f7`, published in `main@1797c048b7b3b383a66f9ed48ed446aedf98d682`. Only its two relative links were adjusted so they resolve from `review-history/`; its text is otherwise unchanged (SHA-256 before the link adjustment `4209f1c3262581d4…`).

## Authority and authoring scope

On 2026-10-16 a Change Review session for `preserve-confirmation-state-and-trust-diagnostics`, launched by the owner to review a delivery, stopped to ask for approval to start a second session for the same Stage 1 review. In a follow-up discussion the owner worked out the review routing rules over several messages, then directed: "Proceed as you originally recommended. Do the roadmap develop update. 3B. Make sure to capture all the detail from our discussion. And then go right into change initiate." The owner confirmed the protected-meaning preview with "Yes".

Confirmed meaning:

- **Why:** Change Review today hands an automatic first delivery to a fresh planner session, which then dispatches a separate Stage 1 reviewer, so one review takes two new sessions. Item 3b aimed at isolated first reviews but did not say how sessions are arranged, and item 4 would build the current routes into actions.
- **Item 3b, before:** "Isolated first reviews. The first Plan Review and the first Change Review of every change run in a fresh, isolated session."
- **Item 3b, after:** "Proportional review routing", seven rules: (1) no returning to old sessions; (2) proportional review, with a new or large change reviewed by one fresh session running both stages and no in-session reviewer dispatch; (3) Plan Review fixes written where the review ran, then re-reviewed in proportion; (4) code fixes to the same Execute context after a same-context review and to a new Execute context after an isolated review, never to the review session; (5) planning problems from an isolated Change Review written by that session, and from a same-context Change Review sent to a fresh planning session; (6) owner-requested reviews always start fresh; (7) owner feedback goes straight to Stage 2 in the current session. Also recorded: what 3b removes, what the change design decides (review roles, mapping of small and large onto coverage and rigor, the inventory of restating artifacts with one owning standard section), and that 3b uses today's session-handoff helper.
- **Other items:** 2c drops the condition that a session which launched an isolated reviewer stays open; 4b becomes a fresh review session launch with no return; 4c narrows to a planning problem from a same-context Change Review going to a fresh planning session; 4d follows rule 4; the sequence puts 3b first.
- **Unchanged:** objective, audience and principles; items 1, 2a, 2b, 3a, 3c, 3d, 4a, 4e and 4f; all authority boundaries and `launch-approval` settings; `cli-agent-actions` is not edited.
- **Simpler alternative shown and not chosen:** rewrite only 3b and leave 2c, 4b and 4c, which would leave the roadmap describing routes 3b removes.
- **Disclosed limitation:** this review still runs under today's rules.

Authorized sequence: fast-forward the roadmap worktree to published `main@1797c048`, author, checkpoint, automatic Review, publish the roadmap-only result to `main` once Review is stable, then Change Initiate for 3b with its own preview and confirmation. No specification, standard, skill, improvement packet or `cli-agent-actions` edit, and no change to the paused change `preserve-confirmation-state-and-trust-diagnostics`, is authorized.

Base: `roadmap/owner-configured-models-toward-automated-lifecycle-handoffs` in `/home/ubuntu/Dev/osgk-roadmap-automated-handoffs` was clean, unoccupied and fully merged into `main`; it was fast-forwarded from `d2ee29e8` to `1797c048` before authoring.

Frozen authoring paths:

- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/roadmap.md`
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review.md`
- `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/review-history/2026-10-16-context-provenance-transitions-revision-review.md` (moved, two relative links adjusted)

Improvement scan (`main@1797c048`): no active packet concerns review routing or session arrangement. `windows-paseo-workspaces-and-session-handoffs` stays deferred under Not included; `add-bounded-cheap-classifier`, `optimize-harness-context-compaction`, `documentation-family-authoring-in-planning`, `cross-platform-line-endings` and the four bug packets are unrelated. No packet effect.

## Authoring result

`roadmap.md` now has a third Source direction block with the owner's review routing direction; item 3b rewritten as proportional review routing with the seven rules, the underlying principle, what it removes, and the design questions left to the change; item 3's outcome, "Why third" and real-use proof updated to match; 2c's reviewer-owes-Stage-2 condition replaced; 4b, 4c and 4d rewritten and item 4's dependencies noting 3b; the order changed to 1 → 3b → 2a → … with a reason; and the completion section naming 3b as the next candidate, then 2a.

Writing pass: the new Source direction block, item 3b and the edited 2c, 4b–4d, sequence and completion text were rewritten in the authoring conversation for the owner and the agents that plan each item. The owner's quoted words, rule numbering, `launch-approval` values, role names, coverage and rigor terms and links were kept exactly as required tokens. No strategy changed.
