# Persona contexts and memory-aware sessions revision

Previous closed review record: [Review isolation completion reconciliation](2026-10-23-pre-session-memory-revision-review.md), preserved from `review.md` at published base `773609176ebe005634d91a2f9976d636f6d0d76f`. Only its relative links were adjusted for the history directory.

## Authority and exact scope

On 2026-10-23 the host repeatedly ran out of memory. The owner first asked for Change Initiate of planner-session reuse and memory-aware admission. That change, `session-reuse-and-memory-admission`, was stopped before any write, because it contradicted this roadmap's accepted "no returning to old sessions" rule. The owner then chose to revise this roadmap first ("ok proceed with option 1") and chose an interim `paseo send` return route ("i choose option b"). They asked for "the minimum necessary sequence", with Pi-native session work deferred until the `osgk-design` action framework is planned. They approved the presented revision with "approve.".

Approved strategy:

- the persona principle: one long-lived planner per change and a fresh executor every time;
- new item A, memory-aware session admission, next;
- new item B, return planning work to the change's planner through interim `paseo send`, after A;
- 3a optional;
- 2, 3c, 3d and 4 deferred until the `osgk-design` action framework is planned;
- 3b's session rules superseded for planning sessions.

Exact write set: this collection's `roadmap.md`, `review.md` and `review-history/2026-10-23-pre-session-memory-revision-review.md`. Approved sequence: isolated placement → Authoring → Review. No change, packet, other-roadmap or `osgk-design` edit. Publication was not requested in this approval.

Published base B is `773609176ebe005634d91a2f9976d636f6d0d76f` (origin/main). Local `main` is one unpublished commit ahead (`e09c164b`, model-role default), which is outside this scope. The existing registered roadmap worktree had no commits of its own, was clean, and sat at `e09c164b`; it was reset to B before writing.

## Evidence, alternatives and portfolio

Evidence:

- The previous boot of the host had 39 kernel OOM kills.
- Each Pi session costs about 0.7–1 GB at rest, including three per-session MCP servers.
- Recent changes show repeated Execute → Plan Review rounds, each in a fresh planner session.
- Accepted standalone deliveries already provide plan-scoped recovery and enforced review isolation.
- `~/Dev/osgk-design` (non-normative; `framework.md`, 2026-10-21 to 2026-10-23) designs agent profiles, context-transition decisions, worker delegation and routing per action, overlapping items 2, 3c, 3d and 4.

Alternatives:

- A only: smaller, but every escalation round keeps creating a new planner until the framework lands.
- Waiting for Pi-native return (option a): rejected by the owner in favour of an earlier interim route.
- Keeping the earlier full sequence: rejected as not minimal, and liable to be redone under the framework.

Packet scan, six active packets:

- Harness context compaction is related to keeping a planner's long context affordable, but is not used.
- Live-behaviour checks are related evidence-method context.
- Windows support remains excluded.
- Cheap classifier, line endings and documentation-family authoring are unrelated.

No packet is adopted or changed. The sibling `paseo-remote-exec` change `lazy-windows-mcp-connect` (per-session MCP cost) is separate repository work, not an item here.

## Authoring return for Review

Changed content in `roadmap.md`:

- a new 2026-10-23 source-direction block;
- two new principles;
- a new "Current sequence" section with items A and B;
- status notes on items 2, 3 and 4;
- a pointer from the historical sequence;
- the completion paragraph's next-item sentence.

Preserved: objective, audience, item 1, 3a–3d substance, the 3b chart and scenarios (as historical intent with the stated supersession), the item 4 shape, later direction and exclusions.

Review should check:

- that the supersession is stated exactly once and is confined to planning sessions;
- that A and B match the owner's approved wording and boundaries;
- that the deferral wording does not cancel items;
- links;
- historical bytes.

Working checkpoint message: `roadmap: persona contexts and memory-aware session sequence`.

## Review result

Entry: automatic, from the frozen Authoring return. Coverage: bounded. Rigor: Focused. The review was context-integrated in the presiding session.

Stage 1 findings, all wording only, with no strategy effect:

1. Item 3's status repeated the superseded-rule list. It now points to "Current sequence".
2. In item 2's status, the sentence about keeping the planner open had an unclear subject.
3. One reflowed line in the completion paragraph was too long.

One correction batch was applied at `05f52e44`, and a bounded recheck passed: one statement of supersession, the persona principle as its owner, and no new defects.

Checks:

- objective, audience, item sufficiency, A → B dependency, boundaries, real-use proofs, deferral wording (items retained, not cancelled), and links resolve;
- `git diff --check` is clean;
- the preserved history differs only in its links.

Result: **stable**. Reviewed Authoring checkpoint `05f52e44`, on published base `773609176ebe005634d91a2f9976d636f6d0d76f`. Publication was not approved in this run. No change, packet or implementation is authorized.
