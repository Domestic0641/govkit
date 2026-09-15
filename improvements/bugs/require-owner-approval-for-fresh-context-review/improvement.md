# Require owner approval for fresh-context review

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Require owner approval for fresh-context review
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

The Governance Kit can automatically dispatch an isolated internal reviewer
when review coverage is classified as `new` or `effectively new`. The current
profile step resolves the model and reasoning configuration, but the automatic
route does not first require the owner to choose between an internal subagent
and an owner-operated external reviewer.

Owners should control where fresh-context review occurs. Before any lifecycle
review leaves the presiding context, the owner should explicitly choose either
an internal isolated subagent or an owner-operated external reviewer handoff.

## Current understanding and evidence

- The shared review standard defines both qualified internally isolated review
  and owner-operated external Stage 1 work as supported compositions.
- Automatic Plan Review and Change Review select isolated Stage 1 for `new` or
  `effectively new` coverage.
- Their contained-packet procedure resolves an owner-selected internal review
  profile only after isolation has already been selected. It does not require
  a fresh owner decision between the internal and external routes.
- Automatic lifecycle entry supplies authority to begin review, but the
  current rules do not distinguish that authority from approval of the
  fresh-context routing mechanism.
- One observed result was an internal reviewer dispatch without the owner's
  approval of that route.
- A later Change Review reproduced the defect after the owner had consistently
  used owner-operated external Stage 1 review for the same change. The
  presiding agent described the next step as routing to the external reviewer,
  then dispatched an internal subagent instead. The owner stopped the dispatch
  and clarified that the external reviewer was not a subagent.
- The later incident shows that prior external-review practice and an agent's
  own stated routing intent do not reliably prevent internal dispatch. The
  route must be an explicit, checked owner decision immediately before any
  fresh-context handoff.

The evidence establishes a recurring routing-control defect in the current
instructions. It does not establish that internal review is unsuitable or that
every review requires fresh context. The later incident is preserved as
sanitized workflow evidence; it does not include private transcript content,
session identifiers, or filesystem locations.

## Exploration, ideas, and options

Requiring approval only for the internal model profile would leave the central
route choice unresolved. Making external review the default would invert the
same problem and could stall owners who prefer an internal subagent. Removing
automatic lifecycle review entry would broaden the correction beyond the
reported defect.

The smallest complete correction is a route-selection gate whenever a review
would leave the presiding context. If the owner chooses an internal isolated
subagent, the same decision must also settle the model and reasoning level. An
exact route and profile authorization already recorded in an applicable plan
may satisfy the gate; automatic entry, coverage classification, defaults, and
earlier review choices may not.

## Recommendation and likely value

Update the shared review procedure and the Plan Review and Change Review
consumers so every fresh-context review stops before dispatch and obtains an
explicit owner choice of route. Present the supported alternatives clearly:

1. an internal read-only isolated subagent, with model and reasoning level; or
2. an owner-operated external reviewer handoff under the existing external
   advisory procedure.

Treat an explicit owner direction to use external review as approval of that
route. Permit reuse only of an exact, still-applicable route authorization and,
for internal review, its exact profile. Leave context-integrated review and
automatic authority to enter the review lifecycle unchanged.

Add focused regression coverage for automatic handoffs, route selection,
internal profile selection, valid pre-authorization, and the requirement that
no fresh-context reviewer is dispatched before approval. This should preserve
automatic review continuity while restoring owner control over the reviewer
mechanism.

## Related proposals and roadmap fit

No duplicate active improvement proposal was found. Existing review-agent
selection work governs internal profile resolution, but does not settle the
owner's choice between internal and external fresh-context review. No active
roadmap objective is an unambiguous owner, so a later standalone change is the
smallest likely adoption route unless Roadmap Develop identifies a fit.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

- Do not remove automatic entry into Plan Review or Change Review.
- Do not require a fresh-context route for reviews that remain in the presiding
  context.
- Do not make either an internal subagent or external reviewer the default.
- Do not add a review broker, routing service, registry, or new lifecycle
  phase.
- Do not infer route approval from coverage, defaults, automatic handoff, or a
  prior review whose authorization is not exact and still applicable.
- This packet grants no roadmap adoption, OpenSpec change, implementation,
  reviewer dispatch, publication, pull request, merge, release, or deployment
  authority.
