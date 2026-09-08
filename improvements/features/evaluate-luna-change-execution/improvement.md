# Evaluate Luna for bounded change execution

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Evaluate Luna for bounded change execution
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Two substantial Governance Kit changes were executed with GPT-5.6 Luna at
`xhigh` reasoning. Both deliveries implemented useful architecture and reached
reviewable Git checkpoints at much lower nominal token cost than an equivalent
GPT-5.6 Sol token load. Both also produced material review findings in areas
that directly affect trust in a governed executor: safety semantics, release
compatibility, evidence truthfulness, prerequisite satisfaction, and explicit
instruction following.

The desired outcome is to determine whether Luna can safely reduce the cost of
some OSGK delivery work without slowing projects, transferring hidden
verification work to the owner, weakening governance gates, or making the
governed agent less trustworthy.

## Current understanding and evidence

The two trials are useful absolute observations, not a controlled Luna-versus-
Sol comparison. The local Codex records confirm Luna `xhigh`, the delivered
checkpoints, session token accounting, and owner interventions. Change Review
then found:

- five accepted findings for `replace-writing-evaluation-with-same-context-rewrite`,
  including an incompatible release binding, active retired behavior in delta
  specifications, overstated transformation and workflow-invocation evidence,
  and review dispatch without the required owner model choice; and
- three material findings for
  `make-external-advisory-handoffs-remotely-accessible`, including an omitted
  Git fetch/push destination safeguard, task completion beyond the recorded
  proof, and an inadequately demonstrated overlap prerequisite. The real-use
  handoff also initially violated its response-only presentation rule.

These were not failed implementations. Luna kept both architectures small,
preserved most owner/consumer boundaries, produced broad tests, isolated
unrelated working-tree dirt, handled immutable release evidence with linked
checkpoints, and produced externally inspectable work. The defects were
concentrated in semantic verification and claims about gates or evidence.

Detailed observations, calculations, provenance, and limitations are in
[evidence.md](evidence.md). The proposed pilot and alternatives are developed
in [support-brief.md](support-brief.md).

## Exploration, ideas, and options

Four credible choices remain:

1. **Keep Sol low as the only normal executor.** This minimizes model-selection
   uncertainty but gives up a potentially large cost advantage before its safe
   boundary is known.
2. **Make Luna xhigh the default now.** The two reviewed runs do not support
   this. The repeated defect classes are too closely tied to governance trust.
3. **Use Luna only as a code-producing subordinate to Sol.** This could preserve
   judgment quality, but adds a handoff and risks duplicating the normal
   executor and reviewer roles before the value is established.
4. **Run a small, manually selected Luna pilot under the existing workflow.**
   Keep Sol low as the default, use Luna only for suitable bounded executions,
   retain independent Change Review, and compare total cost to an accepted
   delivery rather than initial implementation cost.

The fourth option answers the decision with the least new machinery. It needs
no routing automation, configuration, lifecycle gate, or clean-room redo.

## Recommendation and likely value

Continue exploring Luna xhigh through three to five manually selected OSGK
executions, while keeping Sol low as the normal executor.

Select changes whose plans are complete and explicit, whose effects are
reversible, and whose failures cannot directly publish, release, migrate,
delete, weaken authority, or create costly recovery. Continue to use the normal
independent Change Review. Use Sol low for bounded remediation when Luna's
delivery has a sound architecture but requires semantic or evidence
correction.

For every pilot, preserve only decision-useful observations:

- material implementation or safety findings at Change Review;
- overstated tasks, gates, or evidence;
- violations of explicit Governance or skill instructions;
- owner intervention and remediation required before acceptance;
- whether the simplest complete architecture was retained;
- execution and remediation tokens, elapsed time, and model identity; and
- the final accepted-change result.

Stop the pilot and retain Sol low as the normal executor if another Luna run
repeats a material safety omission, evidence/gate overstatement, or explicit
instruction violation. Consider broader use only after several representative
runs reach acceptance without those classes of finding and show lower total
cost after correction and owner effort.

At current published API rates, the two Luna sessions' recorded token mix
costs about `$1.16`. Pricing the same tokens as Sol costs about `$22.53`, a
nominal difference of `$21.37` or `94.8%`. This is neither observed billing
nor a prediction of how many tokens Sol low would use. It shows enough price
headroom for a bounded pilot; it does not prove that Luna is cheaper per
accepted change.

## Related proposals and roadmap fit

No active improvement packet duplicates this model-selection question.
`durable-agent-session-provenance` is complementary because future comparisons
could benefit from reliable session/checkpoint association, but this pilot
does not depend on new provenance machinery. Historical evidence-driven
experimentation packets supply useful discipline without reopening their
completed scope.

The active `deterministic-governance-action-packets` roadmap concerns a bounded
CLI experiment and its prerequisites. Executor-model selection is neither a
required prerequisite nor a direct part of that objective, so this packet has
no selected roadmap relationship. A later owner may evaluate portfolio fit
through Roadmap Develop.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended experiment design and trade-offs: [support-brief.md](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not change the default executor, authorize another trial,
select a model for any current change, weaken independent review, prescribe a
project-wide policy, or authorize implementation. It does not claim Luna is
inferior or superior to Sol low because no matched Sol-low execution exists.

Raw session transcripts remain local and are not copied into this public
packet. Session identifiers, private filesystem details, hidden reasoning, and
unrelated logs are omitted. Published pricing may change, Codex subscription
or service accounting may differ from API list pricing, and token-equivalent
cost does not include owner time, latency, review, remediation, or delayed
acceptance.
