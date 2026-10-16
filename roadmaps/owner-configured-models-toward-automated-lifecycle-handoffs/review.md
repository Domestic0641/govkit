# Owner-configured models roadmap: one-approval revision review

Earlier review: [initial review](review-history/2026-10-16-initial-review.md),
closed stable at `3602f8df2c934be46fd9693686627cc876693f5f`.

## Authority and scope

In Paseo agent 087fa87e (2026-10-16), the owner asked that, when protected
meaning is proposed for approval, the agent also ask any needed model choice
in the same request, "so I just have to say yes once", and to add that detail
to the automated-handoffs item. The owner approved the exact bullet, this write
set, review in the same session, and pushing the roadmap branch if stable
("All right, I approve that."). Merging into `main` remains a separate
decision. No change initiation or implementation is authorized.

Base: roadmap branch at `3602f8df`, equal to its `origin` ref. `main` has moved
on (`4aa43e9e`); that drift doesn't change this roadmap's strategy or the
earlier review's claims.

Frozen paths: this collection's `roadmap.md`, `review.md` and
`review-history/2026-10-16-initial-review.md` (moved unchanged).

## Change

Item 3 gains one bullet, "One approval per decision point". Sequence,
dependencies, boundaries, proof and items 1–2 are unchanged. A separate item or
improvement packet was considered and rejected as heavier than one detail
inside a planned item needs.

## Review

Preflight: entry automatic from Authoring; coverage bounded to the item 3
addition and the review-record move; rigor Verification; context-integrated.

Stage 1:

- The bullet keeps item 3's boundary: protected decisions stay with the owner;
  it only combines the questions.
- It relies on item 1's configured roles, which item 3 already depends on.
- It doesn't conflict with item 2: the proposed model is the configured role's
  choice, and stepping up still follows item 2.
- The moved initial review is byte-identical; links from it resolve from the
  new location or point outside the collection unchanged.

Stage 2: no correction findings. Result: stable for push of the roadmap branch.
