# Native session evaluation and packet adoption review

## Owner authority

- **Frame:** GOVERNED, roadmap `cli-agent-actions`, authorized entry `osgk-roadmap-develop`.
- **Provenance:** owner direction in the 2026-10-15 improvement audit: combine `establish-cross-agent-observability-and-provenance` and `standardize-agent-session-evidence-and-review`, reframe them around the roadmap objective, and "pursue the minimal solution needed to advance the loop developed in the roadmap. the phoenix change was overkill"; "agree with your recommendation re observability and session evidence going on the roadmap"; "agree with the plan", "ok continue".
- **Task direction (2026-10-15):** replace the Telemetry V1/Phoenix evaluation dependency with a minimal native session reader and behaviour-evidence procedure; adopt and archive both packets with Adopted dispositions; update the brief's Related proposals; leave `optimize-harness-context-compaction` and `add-bounded-cheap-classifier` as separate active packets; no change initiation or implementation.
- **Owner refinement before confirmation:** add grouping of tokens, tool calls and failures by lifecycle activity, and tie behaviour observations to normative specification requirements and scenarios.
- **Confirmation:** owner reply "approve." to the revised protected-meaning explanation. The reply also covered the separately requested one-link repair in `optimize-harness-context-compaction/improvement.md`, which the explanation recommended.

## Confirmed protected-meaning explanation

The evaluation capability is part of Item 2, not a new item. Item 2 already owns the reusable evaluation method and native-session analysis, and its Initiate baseline is the first decision that needs the reader. A separate item would be evaluation machinery with no owner-visible outcome of its own. The credible simpler alternative, ad-hoc scripts per evaluation and manual grouping, was rejected because each evaluation would reconstruct token accounting and grouping, the repeated work Item 2 is meant to remove.

Before: the roadmap's "Evaluation dependency — separately owned telemetry" relied on Telemetry V1 and Phoenix for telemetry-specific observations. Telemetry V1 was abandoned and is preserved on `archive/change/collect-agent-session-telemetry`.

After: "Evaluation capability — native session reader and behaviour evidence" defines the loop (find an opportunity, set a baseline, change, observe again, judge behaviour and efficiency separately) and two tools delivered first within Item 2:

1. a native Pi session reader reporting per-session model and reasoning level, input/cached/output tokens, tool calls and failures, timing and compactions, linked to change, branch and checkpoint without timestamp guessing, and grouped by lifecycle activity from recorded Governance entries, workflow skill reads and checkpoint commits, with inferred groupings labelled and unattributed work reported separately; and
2. a behaviour-evidence procedure: cite the specification requirement and scenario before observing and record an unspecified behaviour as a gap; keep raw records local; publish sanitized plain-text excerpts an external reviewer can open; keep failed observations; governing review, then an optional independent challenge.

Excluded: observability backend or collector, Phoenix or another tracing product, dashboards, transcript archive, scoring platform, automatic or model-based activity classifier, scoring sessions against specifications, cross-harness or cross-platform matrices, and recovery after local session loss.

Dependent edits: Item 2 dependencies, delivery substance and real-use proof; supported-environment and shared-architecture wording; brief Native evidence section with a Pi field map, the Telemetry V1 historical sentence, Related proposals and the reconsideration sentence.

Unchanged: objective, every item's identity, status and order, the candidate pool, the no-worse promotion rule, the supported host, minimum-sufficiency reasoning and the deferred refactor exercise.

## Authorization summary as confirmed

- **Scope:** replace the Telemetry V1/Phoenix evaluation dependency with the native reader and behaviour-evidence capability inside Item 2; adopt and archive the two packets with dispositions; update the brief's Related proposals.
- **Authority:** owner "approve." of the revised explanation, including the one-link repair.
- **Intended mutation surfaces:** `roadmap.md`, `architecture-brief.md`, `review.md`, this episode and the review-history index; intact moves of both packets to `improvements/archive/2026-10-15-<slug>/` with `disposition.md`; line 253 of `improvements/features/optimize-harness-context-compaction/improvement.md`, link only.
- **Excluded authority:** Change Initiate, implementing the reader or procedure, standard or `docs/testing.md` edits, session capture, publication of session data, push, PR, merge, the classifier packet and any other compaction-packet content.
- **Authorized sequence:** worktree, Authoring, tests, `roadmap:` checkpoint, Roadmap Review, then stop for push and draft-PR approval.

## Placement and frozen scope

- **Base B:** `origin/main` `690b0e970832892d7d85f60bb56ce9d147b62569`, which includes PR #116. Commits after `2aea82e9` (PRs #117 and #118 and change archives) do not touch this scope.
- **Worktree:** `~/Dev/osgk-roadmap-cli-agent-actions` on `roadmap/cli-agent-actions`. The existing local branch (tip `1c7ba885`) was an ancestor of `origin/main`, had no remote and no worktree, and was fast-forwarded to B.
- **Packet checks:** each selected source existed only under `features/`; neither archive destination existed; files were moved with identical SHA-256 contents; both active source directories no longer exist.
- **Authoring checkpoint:** `825b61f9` — `roadmap: replace telemetry dependency with native session evaluation`.
- **Governance note:** the frame did not persist between owner messages and was re-established with unchanged provenance; one establish whose output was truncated by a pipe was repeated after fresh retrieval showed no established state.

## Producer rewrite reconciliation

The protected-meaning explanation was rewritten before each confirmation request for the owner as reader: practical recommendation first, concrete before-and-after, unchanged meaning listed. The written roadmap section and brief section were drafted from that rewritten text; the numbered procedure keeps steps in execution order, and the field map moved Pi field names into a table instead of prose. Required identifiers, anchors, branch names and the promotion rule wording were retained. No strategy change arose from rewriting.

## Review

- **Preflight:** automatic entry from the Authoring handoff. Coverage bounded: one replaced roadmap section, dependent Item 2 and brief wording, two packet dispositions and one link repair. Rigor Focused; context-integrated Stage 1, no isolated reviewer.
- **Stage 1:** inspected the committed roadmap, brief, dispositions and link repair against the confirmed explanation; challenged Item 2 placement, Item 5's reusable-evaluation dependency, consistency between the brief's "may need integrity manifests" and the disposition's deferral, and absence of automatic Change Initiate.
  - **R1 (minor):** Item 2 delivery substance read "Then reconcile…, draft…, then mechanize…", and the edited supported-environment paragraph exceeded the file's wrap width.
  - **R2 (nonblocking):** `2026-10-04-session-history-pi-strategy-review.md` and `pre-revision-baseline-44fd84e1.md` link to the removed `#evaluation-dependency--separately-owned-telemetry` anchor. They are immutable historical records; the files still resolve.
  - **R3 (nonblocking):** `generate-agent-action-catalog.mjs --check` reports `governance-actions.html drift` on clean `origin/main` `690b0e97`; it is unrelated to this scope.
- **Stage 2:** R1 accepted as a wording-only Authoring correction at `6992e0b2` (`roadmap: tighten evaluation capability wording after review`); bounded recheck confirmed identical words with only the conjunction and wrapping changed. R2 and R3 recorded without change. No new defect batch. Stable.

## Validation

- Local link and heading-anchor check passed for `roadmap.md`, `architecture-brief.md`, both dispositions and the compaction packet.
- `git diff --check` passed.
- `node --test tests/*.test.mjs`: 223 tests, 219 pass, 2 skipped, 2 fail. `tests/agent-action-runtime.test.mjs` is the owner-allowed existing failure. `generated catalog is stable and check mode detects drift` fails identically on clean base `690b0e97` (R3).
- Native Pi field claims in the brief were checked against local session records on 2026-10-15: assistant `model`, `thinkingLevel`, `usage` (`totalTokens` equals input + output + cacheRead + cacheWrite; reasoning not added again), `toolCall` content items, `toolResult` `isError` and `durationMs`, `compaction` entries with `tokensBefore`, and `osgk.action` entries carrying mode, target and authorized entry. This is host evidence, not qualified support for every Pi version.

## Return

Stable, unpublished strategy on `roadmap/cli-agent-actions`. Publication needs separate owner approval. Item 2 remains the sole next candidate for separately authorized Change Initiate. No implementation, standard edit or session capture follows.

## Superseded review baseline

The complete text of `roadmaps/cli-agent-actions/review.md` before this episode follows. Only relative link destinations and the title heading level are adjusted for this location.

### CLI agent actions: stable roadmap review baseline

The specification-led roadmap is **review-stable**. It retains completed CGF,
selects Change Initiate qualification/preparation plus reusable behavioral and
benefit evaluation as the next result, and keeps later actions/workers
conditional. The detailed kit-wide refactor exercise remains deferred.

The [complete closed episode](2026-10-13-specification-led-actions-review.md)
preserves owner authority, source recovery, advisory realization/dispositions,
exact write scope, Preflight, isolated Stage 1, the factual correction and
bounded recheck. The [pre-revision baseline](pre-revision-baseline-44fd84e1.md)
preserves earlier review history without semantic rewriting; its local link
destinations alone were adjusted after relocation.

## Reviewed checkpoints and result

- **Authoring base:** `44fd84e111d61d6ff45e246d0d90f3eee82f2545`, verified published default at qualification.
- **Authoring reviewed:** `26e20f9ddb2b2408fad2849135c70a57beaa8414`.
- **Corrected/rechecked:** `9aafe78ab12cab5a54b7eb29c8693baffa55496d`.
- **Entry / coverage / rigor:** Automatic; effectively new strategy; isolated Deep Stage 1, followed by bounded presiding Verification.
- **Reviewer selection / request:** Owner-selected `gpt-6-astra`, reasoning `high`, passed to the sanctioned Codex internal subagent. Actual runtime model identity was not independently reported.
- **Finding:** CLI-AA-R1-F1 resolved. The brief now links locally preserved durable-session-provenance bodies and records their supersession, while retaining the advisor's historical retrieval gap and no-adoption boundary.
- **Validation:** Five focused documentation/roadmap tests pass, current local file/heading links resolve, history prose/external-reference fidelity and whitespace checks pass. The initial history relocation link failure and its repair remain in the episode.
- **Unchanged scope:** No runtime, accepted-spec, active-change or improvement mutation; no experiment, implementation, publication or deferred refactor work.

The roadmap's accepted-direction account derives from the owner-authorized
private source prefix (179 records, SHA256
`efe34f41fc274fd03db29fc711508657c816685ab76fb8651e97d255ed71abc6`), with later
owner refinements taking precedence over the original advisory sequence. The
raw transcript is not stored here. The isolated reviewer did not independently
authenticate that private conversation or its session measurements. Those
measurements remain exploratory usage, not causal savings, billing or a measured
candidate ranking. CGF waivers, deferrals and host/source limits remain intact;
future benefit and worker feasibility are not established by this review.

## Return and next action

This is reviewed **unpublished** strategy on `roadmap/cli-agent-actions`.
The local terminal record successor preserves both reviewed checkpoints and
changes only this record, the episode and its collection-local index.
Source main remains at the verified base and its existing `.pi/settings.json`
modification is untouched. Destination `.pi/git/.gitignore` is unrelated
untracked material and remains excluded.

Next: obtain separate authority to publish the reviewed roadmap. Item 2 remains
the sole next candidate for separately authorized Change Initiate, using the
required shared-strategy route or exact owner authorization for reviewed
unpublished input. No successor work starts automatically. The later kit-wide
refactor exercise awaits its own owner request.
