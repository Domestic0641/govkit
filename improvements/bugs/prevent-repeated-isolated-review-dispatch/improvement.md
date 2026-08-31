# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent repeated isolated review dispatch
- **Classification:** `bug`
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

An automatic governed workflow repeatedly sent bounded plan corrections back
to isolated Stage 1 reviewers. It also resumed completed reviewers and supplied
full conversation history when initially creating them. This increases cost,
weakens the intended fresh-context boundary, and can create review loops in
which findings cause corrections that trigger the same reviewer again.

The desired result is for every review invocation to translate the established
provenance, coverage, rigor, target, and baseline rules into unambiguous
collaboration-tool behavior. Bounded revisions should remain in the presiding
context, while eligible isolated review should receive one contained packet in
one terminal turn.

## Current understanding and evidence

Sanitized local session evidence directly showed:

- five initial review agents created with full-history context;
- one completed change reviewer resumed once;
- one completed plan reviewer resumed four times;
- a correction recorded as an `automatic bounded Plan Review` immediately
  followed by another turn for the completed isolated reviewer; and
- findings followed by corrections and additional isolated review turns.

The installed shared review standard already requires bounded Stage 1 to run
in the presiding context, limits a workflow to at most one isolated Stage 1 for
the same target and baseline, prohibits findings from launching reviewers, and
requires an isolated reviewer to terminate without resumption or follow-up. It
also excludes authoring conversation, private reasoning, and full history from
the contained review packet.

The Plan Review skill summarizes isolated review as `exactly one` and
`one-shot`, but it does not translate those constraints into direct tool-level
instructions. In particular, it does not explicitly prohibit reviewer tools
for bounded coverage, require a no-history agent fork, forbid follow-up of a
completed reviewer, or require a dispatch-identity check immediately before
dispatch.

This diagnosis is based on recorded tool calls and installed Governance Kit
contracts. It does not establish behavior across every supported harness, and
the current installation exposes no deterministic runtime dispatcher that
could independently enforce the policy.

## Exploration, ideas, and options

The smallest credible correction is to make the existing policy operationally
explicit in the shared review standard and every isolation-capable lifecycle
skill:

1. Permit dispatch only for automatic entry with `new` or `effectively new`
   coverage, Focused/Deep/Adversarial rigor, and no prior isolated dispatch for
   the workflow target and baseline.
2. State directly that `bounded` coverage prohibits isolated-review tool calls
   and always runs Stage 1 in the presiding context.
3. Require a new internal reviewer with no inherited conversation history and
   place the complete frozen review packet in its initial task.
4. Treat reviewer return as terminal: never resume it, never use follow-up on
   it, and route its findings only to presiding Stage 2.
5. Require a new reviewer identity only when a later Preflight independently
   establishes another eligible target and baseline.
6. Add conformance checks for bounded review, Verification rigor, duplicate
   target/baseline dispatch, full-history forks, completed-reviewer follow-up,
   and correction loops.

A prompt-only wording adjustment is cheaper but remains vulnerable to future
misinterpretation. A centralized runtime dispatcher could enforce the matrix
more strongly, but no such accepted capability is currently present and
introducing one would be a larger architectural decision. The recommended
first correction therefore combines explicit tool rules with conformance
tests, leaving runtime centralization as separately justified future work.

## Recommendation and likely value

Update the shared review contract and rendered lifecycle skills with a compact
dispatch decision table and literal collaboration-tool constraints. Validate
that the same rules are present in every isolation-capable workflow and add
regression coverage for the prohibited traces above.

This should reduce unnecessary reviewer turns, preserve true context
isolation, prevent self-reinforcing correction loops, and make review routing
auditable without changing the intended review model.

## Related proposals and roadmap fit

No active proposal with the same identity or subject was found. The active
project roadmaps concern Power BI production work and do not credibly own this
Governance Kit behavior. Any adoption should therefore be evaluated through a
Governance Kit-owned change rather than a project roadmap.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet intentionally omits session identifiers, thread identifiers,
private reasoning, encrypted task payloads, user-specific paths, and unrelated
workflow content. It proposes no change to when independent review is
valuable, no new reviewer budget, and no universal runtime controller.

Capture is advisory only. It grants no roadmap adoption, specification or
skill edit, implementation, test mutation, publication, branch, push, pull
request, release, or deployment authority.
