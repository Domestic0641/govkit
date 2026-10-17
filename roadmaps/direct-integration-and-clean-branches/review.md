# Direct integration and clean branches roadmap: completion reconciliation review

Earlier review: [2026-10-15 initial review](review-history/2026-10-15-initial-review.md),
closed at `fa6eb03588d691cc1c88bf3b5c7cc7e59ad59b85`.

## Authority and scope

On 2026-10-17 Change Complete for `fix-governance-command-worktree-checkout-mismatch`
stopped twice on conflicts with a newer `main` and routed the work back to
Change Execute. The owner asked that completion merge the latest default
branch itself, resolve obvious low-risk conflicts and escalate only complex
ones. They approved revising this roadmap ("Ok please do that now"), then
approved the previewed strategy: widen item 5, run it next (5 → 2 → 4), and
the sequence Authoring → Review → publication to `main` → worktree cleanup.
They asked that the roadmap include evidence of the failure ("Yes. Sure, to
include any evidence for the failure mode that led to this change").

No change initiation or implementation is authorized.

Base B: published `main` `fa6eb03588d691cc1c88bf3b5c7cc7e59ad59b85`, verified
by fetch. Destination: new branch `roadmap/direct-integration-and-clean-branches`
in the registered worktree `/home/ubuntu/Dev/osgk-roadmap-direct-integration`,
created clean from B. The session's originating change worktree is unchanged.

Frozen paths: this collection's `roadmap.md`, `review.md` and
`review-history/2026-10-15-initial-review.md` (the previous `review.md`,
moved intact).

Packets: full scan of `improvements/bugs` and `improvements/features`. None
covers completion reconciliation; none is used or changed.
`resume-completion-after-unrehearsed-archive` concerns the real archive
diverging from its rehearsal and stays separate.
`cross-platform-line-endings` is unrelated.

## Authoring

Item 5 now has completion merge the default branch, auto-resolve low-risk
conflicts, prove the result and escalate only complex conflicts, while still
moving merge and push onto `./osgk integrate`. Its boundary changed from "no
change to completion acceptance or archive meaning" to "acceptance keeps its
meaning: automatic resolution may only combine accepted work with the default
branch". The sequence note records 5 → 2 → 4. A new evidence bullet records the
2026-10-17 failure and links the archived change evidence.

Evidence found while authoring: before this roadmap was written, the blocked
change was completed through the old route (Execute merge `c55f66dc`, bounded
review, archive `a349aa7d`, merge `fa6eb035`). That run showed the only textual
conflict was the generated HTML and the spec merge was additive. This
supports the strategy and changes none of it.

Writing reconciliation: the confirmed preview and `roadmap.md` agree. The
roadmap adds a concrete real-use scenario and drops item 5's old "last" rationale.

## Review

Preflight: automatic entry from Authoring checkpoint `6148f5c7`; bounded
coverage (item 5, sequence note, one evidence bullet); Focused rigor;
context-integrated Stage 1.

Stage 1 checks:

- Item 5 carries every confirmed point: completion merges the default branch
  itself, low-risk classes resolve automatically, proof gates the
  resolution, only complex conflicts escalate with options, evidence is
  recorded, and merge and push still move onto `./osgk integrate`.
- The real-use scenario reproduces the 2026-10-17 failure and includes one
  negative case.
- The boundary keeps acceptance meaning. It is consistent with item 1, whose
  `./osgk integrate` still stops on conflict, and with the no-rebase decision.
- The sequence (5 → 2 → 4) is recorded with its friction rationale. Item 5
  depends only on item 1, which is done.
- The evidence link resolves to the archived change's
  `## Completion rehearsal blocked by current default` section.
- Link check over the collection found one stale link from before this
  revision: item 3 still pointed at its packet's former active path. It now
  points to the archived packet. This is a locator fix; meaning is unchanged.
- The moved initial review is byte-identical to the former `review.md`.

Stage 2: no correction findings. Nonblocking: generated
`governance-actions.html` on `main` may be stale after the 2026-10-17 keep-main
resolution; regenerating it is outside this roadmap's scope.

Result: stable. Publication to `main` and worktree cleanup are covered by
the owner's approved sequence.
