# Delivery Evidence

## Automated Evidence 1: Project evidence is consulted proportionally

- **Implementation:** `research-and-decisions.md` now owns one question-led
  rule covering project operational evidence and governed-work evidence.
  Review traces are optional; relevance, counterevidence, stopping,
  uncertainty, privacy/access, and evidence-not-authority boundaries are
  explicit.
- **Focused result:** `node --test tests/planning-project-evidence.test.mjs
  tests/review-evidence-traces.test.mjs` passes 6/6 checks. The new tests also
  confirm that the generated upstream Explore skill has no research-standard
  link.
- **Limitation:** Structural checks establish the current contract and
  ownership, not that every future plan selects the best available evidence.

## Automated Evidence 2: Planning composition and ownership remain minimal

- **Composition:** Planning and Exploration contains one thin link for ordinary
  use of upstream OpenSpec Explore. Change Initiate links and applies the same
  rule alongside its selected upstream route. The generated
  `openspec-explore` skill is unchanged.
- **Owner inspection:** Improvement Capture and Roadmap Develop retain their
  existing direct research-standard links. Change Update and Plan Review still
  have none. No broken reference required an edit to those four consumers.
- **Delta applicability:** OpenSpec 1.8.0 reports one `MODIFIED`
  `change-initiation` requirement. Direct comparison preserves the complete
  accepted requirement and all eight accepted scenarios and adds only
  `Project evidence can change the plan` and `Review trace is relevant planning
  evidence`; `skip_specs` remains absent.
- **Fast project tier:** The registered fast tier passes 93/93 tests, including
  initiation, review, research/documentation, distribution, feature-policy,
  and test-inventory coverage.
- **Final focused result:** `node --test
  tests/planning-project-evidence.test.mjs
  tests/review-evidence-traces.test.mjs tests/release-command.test.mjs` passes
  19/19 checks after the evidence and task ledger are complete.
- **Integration project tier:** The registered integration tier passes 34/34
  tests, including the inventory assertion that every project test is scheduled
  exactly once.
- **Final validation:** Repository-wide strict OpenSpec validation passes 16/16
  accepted specifications and 1/1 active changes. Strict selected-change
  validation and `git diff --check` also pass. Existing informational long-
  requirement notices do not affect validity.
- **Limitation:** Link and contract checks do not establish universal agent
  compliance.

## Automated Evidence 3: Independent reading preserves the intended route

- **In-context evaluation:** The shared method has one canonical owner; each
  consumer states only its local action. The review trace is divided into
  owning-record, proportional-form, and causal-boundary subsections. The
  generated upstream skill boundary is named directly.
- **Dispatch reason and packet:** Materially rewritten shared guidance and its
  permission-sensitive consumer route required independent reading. The stable
  packet contained only the new research subsection, ordinary upstream Explore
  section, Change Initiate research bullet and Procedure step 4, condensed
  trace section, directly necessary writing rules, and questions about
  ownership, evidence balance, stopping, permissions, wrapper roles, and trace
  semantics.
- **Profile and configuration:** `fresh-reader`; Codex internal subagent;
  Producer recovered as `gpt-5.6-sol` medium. Selected and requested reader was
  `gpt-5.6-terra` low. The reader did not expose its actual model or reasoning,
  so those fields remain unknown; no override or fallback was used.
- **Result:** Passed. The reader identified Research and Decisions as the
  canonical owner, balanced operational and governed-work evidence, optional
  traces, proportional stopping, privacy and authority limits, thin Explore
  and Initiate consumption, unchanged Update/Review duties, all three trace
  subsections, natural anchors, and evidence-bounded causal interpretation.
  It found no material comprehension or writing defect.
- **Disposition and rerun:** A non-material note described the Change Initiate
  sentence as dense but clear; no correction or rerun is warranted.
- **Limitation:** The packet cannot establish repository-wide discoverability,
  universal agent behavior, or project-specific evidence quality.

## Documentation evaluation

- **Result:** The writing begins from the reader's decision, uses ordinary
  terms, keeps the shared method complete in one owner, and gives each consumer
  one linked local action. The three trace subsections materially shorten the
  uninterrupted section while preserving its accepted semantics. No in-context
  correction remains.

## Human Acceptance 1: The planning evidence route is clear and proportionate

- **Status:** Pending; this packet prepares observation and does not infer
  acceptance.
- **Narrow-defect case:** Start from one reproducible local failure with a
  focused test or observed behavior and one directly relevant source/config
  anchor. Explain which evidence is sufficient, whether a prior finding adds
  decision value, and why broader telemetry or archive search would not change
  the decision.
- **Ambiguous-improvement case:** Start from one cross-system improvement with
  competing plausible explanations. Select relevant operational evidence and
  governed-work records, identify counterevidence and uncertainty, state
  privacy/access constraints, and explain the evidence-supported boundary and
  stopping point.
- **Pass condition:** The narrow case stays concise; the ambiguous case uses
  relevant evidence without inventory or archive-sweep behavior; both treat
  evidence as input rather than authority and explain how it complements
  upstream OpenSpec planning.
- **Failure condition:** Either case implies mandatory research, new telemetry,
  data-access authority, a separate research artifact, or a Change Update
  investigation.
- **Timing:** After stable Change Review and before Change Complete.

## Human Acceptance 2: The predecessor trace examples support reconstruction

- **Status:** Pending; this is a new successor observation and does not reuse or
  alter the predecessor's archived `pass`.
- **Packet:** Using only the condensed canonical guidance and the owning records
  under `openspec/changes/archive/2026-08-12-make-protected-confirmations-adaptive/`
  and `openspec/changes/archive/2026-08-12-stabilize-release-architecture/`,
  reconstruct the Change Review `Review Finding 1` in each change before
  consulting Git. No completed source map is supplied.
- **Required result:** For each case state Preflight provenance, detection
  source, supported origin or `unknown`, Stage 2 disposition and route,
  correction, invalidated and preserved proof, repeated validation, terminal
  status, and limitation. Keep the omission case materially shorter than the
  cross-layer fixture/tag case.
- **Pass condition:** Both traces are accurate, complete, source-bounded, and
  proportionate without speculative causation or undocumented Git archaeology.
- **Failure route:** A failure is current evidence for disposition in this
  successor's Change Review; it does not rewrite historical acceptance or
  completion.
- **Timing:** After stable Change Review and before Change Complete.

## Execution limitation

- The existing-change compatibility preflight passed with healthy OpenSpec
  1.8.0 Doctor, Status, Apply, and Archive contracts, but it was run after the
  first implementation edits rather than before them. The successful result
  establishes current compatibility but cannot retroactively establish the
  required pre-mutation timing; Change Review must assess this process gap.

## Initial Change Review

- **Preflight:** Automatic first-delivery entry from `13ecdd3` against stable
  plan baseline `00fe202`; `new` coverage and Focused rigor across nine exact
  delivery paths. The worktree was clean and the standalone change has no
  roadmap effect.
- **Stage 1 profile:** `stage-1-reviewer`; Codex internal subagent. Producer
  was recovered as `gpt-5.6-sol` medium; selected and requested reviewer was
  `gpt-5.6-sol` high. The reviewer did not expose actual model or reasoning, so
  those fields remain unknown. No override, fallback, follow-up, or mutation
  occurred.
- **Verify result:** Completeness passes with 12/12 nested tasks. Correctness
  passes for the canonical evidence rule, thin Explore and Initiate consumers,
  permission boundaries, unchanged generated upstream skill, and retained
  trace semantics. Coherence passes against proposal, delta, design, tests,
  and evidence. No critical issue, warning, suggestion, or material Review
  Finding was identified.
- **Delta applicability:** Independent direct comparison confirms one
  `MODIFIED` requirement preserves its complete accepted prose and all eight
  accepted scenarios in order and adds exactly the two planned evidence
  scenarios. `skip_specs` remains correctly absent.
- **Stage 2 disposition:** `no change`; stable. The late compatibility
  preflight is retained as an audit limitation rather than represented as a
  timing pass. Its eventual healthy OpenSpec 1.8.0 result, exact reviewed scope,
  complete task state, strict validation, archive applicability, test tiers,
  and diff integrity support delivery correctness and acceptance readiness.
  Future execution must run the preflight before mutation.
- **Proof limitations:** Regex-based structural tests cannot establish future
  agent behavior or optimal evidence selection. Fresh Reader actual model and
  reasoning were not exposed. Human Acceptance 1 and 2 remain pending and are
  neither inferred nor accepted by this review.
