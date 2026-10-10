# Planning basis

This record preserves planning decisions, sources and limits; it is not delivery evidence or collection authority. The original Langfuse/Codex-only investigation below is historical. The current owner decision is Phoenix preferred, MLflow fallback and both Pi and Codex, with conditional qualification during execution; the current proposal/design supersede the earlier architecture and Pi deferral. See [candidate research](#candidate-research-for-the-revised-plan) and [Review's decision](plan-review.md#owner-direction-2--conditional-phoenix-selection-and-both-agents).

## Owner-confirmed planning scope

The 2026-10-02 owner-provided continuation carries the earlier “yes” quoted in [proposal](proposal.md#confirmed-outcome-and-authority). Its confirmed explanation is:

> The approved outcome is **Langfuse on the owner’s VPS, capturing full observable session detail for opted-in projects, with views tailored to their purpose**. Initial support is **Codex through Paseo; Pi is deferred**.
>
> Preserve these confirmed requirements:
>
> - Capture observable messages, tool inputs/results, failures, session and delegated-agent relationships, available model settings, token usage and timing. Mark missing or incomplete capture explicitly.
> - Preserve source records so summaries and assessments remain checkable against exact evidence.
> - Provide operational views of usage by change, model and agent role, including retries, review and remediation.
> - Provide review views of selected turns and call/result pairs, linked to source records and checkpoints.
> - Produce concise summaries with links to their supporting evidence.
> - Exclude credentials; sanitize evidence separately before external sharing.
> - Let other projects choose whether to collect telemetry and how much content to retain. The owner’s full-detail preference is not a mandatory kit default.
> - Include early VPS capacity qualification, retention and backup arrangements, and verification of Langfuse’s Codex integration through Paseo.
> - Measure total effort through accepted outcomes. Lower execution cost alone does not establish an improvement if review, remediation or owner intervention increases.
>
> Write planning artifacts and support only under `openspec/changes/collect-agent-session-telemetry/`. The current roadmap’s sequence and prerequisites remain unchanged. Existing improvement packets remain intact and advisory. Implementation, deployment, live collection, historical-log upload, paid experiments and publication are not authorized by this planning approval.
>
> The source investigation found a credible smaller alternative in manual exports, but recurring comparison and reconciliation justify a bounded reusable integration. Prefer existing Langfuse capabilities; add only the missing OSGK correlation, preservation and evidence-export behavior. Do not build a new observability service or semantic scoring platform.

At initial planning, no independent external advisor packet was supplied. The continuation is owner Direction preserving prior investigation and approval, not an implementation approval or an isolated review result.

## Local evidence and advisory influence

- [Cross-agent observability/provenance packet](../../../improvements/features/establish-cross-agent-observability-and-provenance/improvement.md), including its [support brief](../../../improvements/features/establish-cross-agent-observability-and-provenance/support-brief.md): informs optional collection, many-to-many checkpoint/session relationships, descriptive usage and failure semantics. Narrowed to Langfuse and Codex through Paseo. Its wider backend/harness architecture is not adopted; metadata-by-default does not override the owner's project-specific full-detail request.
- [Session-evidence/review packet](../../../improvements/features/standardize-agent-session-evidence-and-review/improvement.md), including its [support brief](../../../improvements/features/standardize-agent-session-evidence-and-review/support-brief.md): informs frozen prefixes, readable exports, source ordinals, byte equivalence, sanitization and independent interpretation. This plan does not adopt its broader observation-dispatch method, canary library, semantic review platform or experiment program.
- [Active roadmap](../../../roadmaps/cli-agent-actions/roadmap.md): its governed-action objective, active frame work, placement foundation and later Initiate/review items remain separate. The roadmap explicitly does not make active improvement packets prerequisites without a concrete blocker. The owner approved this standalone route with unchanged roadmap sequence, prerequisites, and no lifecycle effects. Shared use of evidence is not a dependency on unfinished roadmap delivery.

Both improvement packets remain active, intact and advisory. There is no archive, adoption disposition, closure, or roadmap edit in this change's planning scope.

## Historical evidence at an exact checkpoint

Read the shared Git objects at `7c9876a36179aacbe2c1cfa4034622e872b9dd45`, beginning with `openspec/changes/confirm-governed-frame/evidence.md`, then its directly relevant records:

- `openspec/changes/confirm-governed-frame/evidence/task25-direct-review.md`;
- `openspec/changes/confirm-governed-frame/evidence/session-transcripts/external-review-20260926/README.md`;
- `scripts/confirm-frame-paired-run.mjs` (entry-point inspection only); and
- `evaluation/confirm-governed-frame/counted-1.jsonl.gz` (bounded in-memory inspection; no copied transcript).

Recover them with `git show <checkpoint>:<path>` in this shared repository. Do not read a moving branch tip as a substitute or import that branch's implementation.

The counted file has 93 exported records. Its `ordinal: 156` occurs at export line 66 and contains the successful authority-amendment output. The direct-review record explains that the historical checker misclassified it. This verifies that specific source observation, not a reliability rate or the proposed integration. The historical counted checker result remains invalid; the paired result remains inconclusive. Failed trial observations remain failures under their original contract. Later supplemental interpretation does not rewrite them.

The external-review README records an active-turn cutoff, absent result at that cutoff, filtered source rows, hashes and readable-part equivalence. It also records that later sanitization corrected current files but could not erase private records from earlier Git history. These facts motivate retaining exact cutoffs and sanitizing before any publication. They do not authorize upload or reuse of historical session content in Langfuse. No raw logs, private reports, credential values or historical transcript payloads are copied into this plan.

## Upstream research and limits

The following primary sources were opened on 2026-10-02. They establish documented upstream behavior, not tested local compatibility. Pages are mutable and must be checked against pinned versions during delivery.

| Source and role | Planning influence | Limit |
| --- | --- | --- |
| [Langfuse Codex integration](https://langfuse.com/integrations/developer-tools/codex), documented collection path | Prefer the transcript-based integration; qualify hook execution, resume, filtering and final-turn delivery. | Its documented coverage and configuration do not prove operation through this Paseo session route. |
| [Plugin repository](https://github.com/langfuse/codex-observability-plugin), implementation locator | Inspect and pin a supported composition seam before custom code. | Repository overview was inspected; no local source/API compatibility or safe filtering seam is claimed. |
| [Self-hosted architecture](https://langfuse.com/self-hosting), service boundary | Reuse the upstream service stack and native UI. | This is a multi-service system; local fit remains unproved. |
| [Sizing guidance](https://langfuse.com/self-hosting/configuration/scaling), capacity counterevidence | Requires an early whole-stack budget and stop before unsafe deployment. The inspected page identifies v4 and lists component memory needs above the available-host snapshot. | Published minima are not a measured small-host deployment profile; no claim that the current VPS qualifies. |
| [License boundary](https://langfuse.com/self-hosting/license-key), feature constraints | Do not rely on licensed server-side masking or retention-policy features. | Recheck the selected release and actual FOSS behavior. |
| [Data deletion](https://langfuse.com/docs/administration/data-deletion), public deletion route | Candidate FOSS retention uses public trace deletion with verification. | Must establish asynchronous completion and actual coverage of stores/media on the selected release. |
| [Retention](https://langfuse.com/docs/administration/data-retention), limits/counterevidence | Explicitly handle backup copies, object versions, and expiry; no indefinite default. | The licensed feature is not the FOSS solution; lifecycle rules alone do not establish whole-store deletion. |

The owner supplied a source-session VPS snapshot: 2 ARM64 CPU cores, about 11 GiB RAM with 3.7 GiB available, no swap, and 98 GiB free disk. Docker and Compose were installed, the local daemon had no containers, and Paseo/agent processes already used memory. This destination session did not repeat a host inspection or change services. The figures only justify early qualification.

## Original alternatives and retained complexity — superseded

Manual exports remain a credible low-frequency route that can meet the outcome with manual preservation, reconciliation and views. The owner chose bounded reuse because the work recurs. An upstream-only installation is smaller but does not yet prove project isolation, credential exclusion, OSGK correlation, source cutoffs or FOSS retention. Add only demonstrated missing behavior in those areas. A new trace service, database, semantic scoring platform or adapter framework adds ownership without a current requirement and is excluded.

Source copies are retained because summaries and dashboards alone cannot prove exact calls/results. The sharing derivative is separate because private opt-in does not authorize external disclosure. A bounded retention job is retained only because FOSS cannot be assumed to provide the licensed policy feature. Restore proof is retained because backup existence does not establish recoverability. Reuse upstream implementations and retire local helpers when equivalent qualified support exists.

## Original claims — superseded for candidate-specific proof

- **Capture claim:** the pinned integration preserves the permitted source prefix and explicitly labels gaps. Support requires comparison with source records through actual Paseo; missing final turns, unsafe filtering or invented relationships contradict the claim. A unavailable runtime leaves it inconclusive.
- **Operating claim:** the selected FOSS deployment meets its declared host, retention and recovery contract. Support requires the bounded operational checks in design; resource failure, residue beyond policy, or failed restore contradict it. The historical snapshot proves none of it.
- **Usefulness claim:** the operational/review views and summaries answer the owner's stated questions with checkable evidence. Automated reconciliation supports factual accuracy; owner observation after independent review establishes usefulness. No causal improvement or reliability-rate claim is frozen.

Prior history generated these risks and checks; it is not confirmatory evidence for this implementation. No paid experiment or model-comparison run is proposed. Only later qualified execution/deployment/collection authority permits the planned observations. A changed backend, host, privacy boundary, parser ownership, proof program, or promised outcome returns to planning before affected work continues.

## Initial lineage and overlap

- Repository: `/home/ubuntu/Dev/openspec-governance-kit`.
- Canonical branch: `change/collect-agent-session-telemetry`.
- Qualified base and initial tip: `c65df4a241a78afecd335fd1c64ca107ac39a939` (`refs/heads/main`).
- Worktree and actual startup cwd: `/home/ubuntu/.paseo/worktrees/2zzjpg1o/collect-agent-session-telemetry`; `PASEO_AGENT_CWD` matches.
- Paseo workspace: `wks_807b3c9af30a8a81`; title `change/collect-agent-session-telemetry`.
- Publication policy: `balanced`; current approval explicitly excludes publication.
- Run: `collect-agent-session-telemetry-initiate-20261002`; workflow `osgk-change-initiate`; session label: fresh destination planning continuation.

Read-only helper verification reported `ready-for-scaffold` at the exact base, clean. Bootstrap and immediate post-scaffold ordinary preflight passed with OpenSpec 1.8.0, healthy Doctor and `spec-driven`. Other registered worktrees have distinct branches; this plan mutates only its change directory. Evidence dependencies are the base's instructions/specs/roadmap/packets and the exact historical Git objects above. Concurrent movement of another branch does not change those objects; changes to this worktree's inputs require requalification.

## Candidate research for the revised plan

Current Direction on 2026-10-02 replaces the product choice and Pi deferral, while retaining the full observable-evidence outcome and minimum-sufficiency constraint. Phoenix is conditionally preferred, MLflow is the only fallback, and both actual agent integrations must pass. The later comparative advice is human Feedback; [Review's assessment](plan-review.md#feedback-item-3--otel-portability-and-phoenix-architectural-fit) accepts portable evidence/standard attributes and defers a new semantic governance-event hierarchy. No imported advice grants implementation or service authority.

Primary sources inspected on 2026-10-02:

| Source | Decision influence and limitation |
| --- | --- |
| [Phoenix architecture](https://arize.com/docs/phoenix/self-hosting/architecture) and [terminal deployment](https://arize.com/docs/phoenix/self-hosting/deployment-options/terminal) | One application with SQLite is documented for single-user use; native Python operation is supported. This makes a smaller trial plausible, not a measured 1.5 GiB footprint or VPS qualification. PostgreSQL production guidance does not authorize adding it automatically. |
| [Phoenix Codex integration](https://arize.com/docs/phoenix/integrations/coding-agents/codex) and [collector README](https://github.com/Arize-ai/coding-harness-tracing/blob/0275668163a266fd25397c1c2e9561a3e4bf2b93/tracing/codex/README.md) | Existing hook/notify capture supports reuse. The pinned README distinguishes trusted hooks from a fallback lacking tool spans. Full actual Paseo-mode capture, filtering and child/source containment remain unproved. |
| [Phoenix retention](https://arize.com/docs/phoenix/settings/data-retention) | Native per-project time/count expiry can reduce custom cleanup. Whole-copy deletion, source files and backup expiry still require local proof. |
| [Phoenix LICENSE](https://github.com/Arize-ai/phoenix/blob/main/LICENSE) | ELv2 permits the intended own-instance use with restrictions; the owner explicitly accepts self-hosting Phoenix. It is source-available, not described as FOSS. No paid feature or service redistribution is planned. |
| [Pi Phoenix extension](https://github.com/madanlalit/pi-phoenix-otel), [npm package metadata](https://registry.npmjs.org/pi-phoenix-otel/latest) | Inspected package 0.2.0, MIT, one extension with no declared dependencies. Direct Pi events to OTLP are a plausible reuse path. README documents full-content defaults, metadata-mode prompt previews, global/env precedence and failure behavior that do not meet our policy without qualification. Its existence is not acceptance; no package was installed or executed. |
| Installed Pi package manifest and bundled `docs/extensions.md` under `/home/ubuntu/.hermes/node/lib/node_modules/@earendil-works/pi-coding-agent/` | Read-only inspection identifies actual package `@earendil-works/pi-coding-agent` 0.84.4 and public session/message/tool/finalization events. This is API evidence, not exporter/runtime proof. Reinspect the pinned version during execution; never read credential stores. |
| [Phoenix Oh My Pi page](https://arize.com/docs/phoenix/integrations/coding-agents/oh-my-pi) | Covers a distinct product; it does not establish support for the installed Pi distribution. |
| [MLflow self-hosting](https://mlflow.org/docs/latest/self-hosting/) and [Codex integration](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/codex/) | One server with SQLite/local files is documented, and the Codex collector can read transcripts after notify events. Supports fallback credibility, not exact final-turn/child/privacy behavior. Pi needs separately qualified public OTLP composition. |
| [MLflow archival](https://mlflow.org/docs/latest/genai/tracing/observe-with-traces/archive-traces/) and [client deletion API](https://mlflow.org/docs/latest/api_reference/python_api/mlflow.client.html) | Archival moves payloads and retains access, with search limits; it is not deletion. Prefer ordinary expiry and leave optional archival disabled unless necessary. |
| [OpenInference conventions](https://arize-ai.github.io/openinference/) and [MLflow tracing](https://mlflow.org/docs/latest/genai/tracing/) | Prefer existing standard observation fields. Transport compatibility does not establish equal semantics, authentication, views, history migration or retention; no endpoint-only migration promise. |
| [MLflow lightweight SDK](https://mlflow.org/docs/latest/genai/tracing/lightweight-sdk/) | The advertised smaller footprint applies to the tracing client package. It is not evidence of a similarly reduced hosted server footprint. |

The public Arize collector main revision inspected was `0275668163a266fd25397c1c2e9561a3e4bf2b93`; the MLflow main revision inspected was `0b1e3700e9ecdc88890791c2a9a549e4eea51053`. These source-inspection anchors are not approved deployment pins. The implementation must qualify exact release artifacts/dependencies before running them. No backend, integration, live collection or historical upload has been tested here.

### Current minimum-sufficiency reconciliation

The unchanged information objective needs full permitted evidence for the actual Pi/Codex workflow, checkable review and whole-outcome usage. Manual export/archive/report work is a smaller complete route at low frequency, but leaves recurring reconciliation with the owner. The chosen bounded reuse baseline is one application/SQLite, qualified existing agent integrations, one retained evidence store for retry/export, native views and one operating routine. Two native integration paths are required now; a generic adapter matrix is not. A third-party extension requiring a maintained fork can outweigh the lighter server and therefore fails the current qualification boundary.

Retain source manifests because trace transformations alone cannot prove exact ordinals/cutoffs; retain separate sharing sanitization because private opt-in grants no publication; retain restore proof because backup existence cannot prove recovery. Reuse native delivery/retention state rather than copying it. Remove Langfuse's multi-service topology and the assumed custom FOSS retention machinery. Do not add semantic scoring, model comparisons, governance instrumentation, live multi-store coordination, a permanent relay or a new UI.

### Current claims and conditional approval

Design Decision 1a owns G1–G6, the pre-observation workload, one repair batch per candidate, and the Phoenix → MLflow → stop sequence. Claims are capture fidelity for both agents, safe finite operation within the specified host envelope, checkable evidence/views and manageable recurring work. Passing observations support only their pins and tested envelope; failures remain failures, and inconclusive results cannot approve a product. Product choice is conditionally authorized by the owner after all gates pass. Formal Change Review and Human Acceptance remain separate and cannot be inferred.

The host figures above remain an owner-provided historical snapshot. The 1.5 GiB added-telemetry ceiling, 2 GiB available-memory margin and 20% free-disk floor are conservative plan limits, not performance predictions. An independently backed-up, sequential-restore operating profile avoids a second simultaneous stack, but the exact destination and recovery objectives must be established before authorized operation. Planning now records these tests; it does not execute them.


## External collector inspection and configuration correction

The owner supplied an external Plan Review Stage 1 packet on 2026-10-02, inspecting exact checkpoint `31ac29856ecbe38e5a858be62a363157f476d496`. [Stage 2 dispositions](plan-review.md#external-stage-1-dispositions-and-approved-correction) preserve its authority, limitations and owner-approved realization. Earlier README-based source rows remain historical; the following source-level counterevidence supersedes contrary coverage/replay assumptions, without erasing prior research.

| Immutable source / access basis | Finding and effect on the plan |
| --- | --- |
| External inspection of [Pi extension source](https://github.com/madanlalit/pi-phoenix-otel/blob/8644df2bc48163d9a7ed8f20e9a84415039d4cf4/extensions/phoenix-otel.ts), commit `8644df2bc48163d9a7ed8f20e9a84415039d4cf4`, returned blob `dac61711f50f7dc836a5883c59d39d72e0ab47ed`, 2026-10-02 | Global configuration is read first and first-readable wins; config loads at module initialization. Text/tool content caps are 8,192/4,096 bytes; metadata mode still constructs content-bearing span names. Batch removal precedes send, one retry then drop; awaited flush lacks explicit fetch timeout. OTLP status is always OK although a tool-error attribute may be true. Stock policy, full-detail, durable replay, bounded interference and native error views cannot be assumed. |
| External inspection of [pinned Arize Codex implementation](https://github.com/Arize-ai/coding-harness-tracing/tree/0275668163a266fd25397c1c2e9561a3e4bf2b93/tracing/codex) and [shared source](https://github.com/Arize-ai/coding-harness-tracing/tree/0275668163a266fd25397c1c2e9561a3e4bf2b93/tracing), 2026-10-02 | Handler assembles new trace/span IDs per send using shared `os.urandom`; deterministic conversion/replay is not supplied unchanged. `redact_content` is all-or-nothing suppression, not credential filtering; conditional debug writes can persist raw notify/extracted data before content controls. Handler reads rollout transcripts and builds tool spans; missing source/turn falls back to one span. The pinned README's notify-only description is not executable proof. |
| [Official Codex advanced configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), accessed externally and fetched locally 2026-10-02 | Project-local `notify` and `otel` settings are ignored with startup warnings; trusted project lifecycle hooks are a separate mechanism. This contradicts reliance on [MLflow's project-local notify setup example](https://mlflow.org/docs/latest/genai/tracing/integrations/listing/codex/), inspected by the external advisor. Qualify installed version, packaged entry point and actual direct/Paseo callback route; do not change global settings or overwrite a notifier to make the example work. |
| [MLflow OTLP ingestion](https://mlflow.org/docs/latest/genai/tracing/opentelemetry/ingest-shared/), inspected externally 2026-10-02 | Fallback has experiment routing/header requirements. A shared filtering/Pi/source failure does not become backend-specific simply by changing endpoint. Qualify the actual composition only where it can address the failure. |

These are external source observations, not local installed-package tests. Local receipt confirmed exact Git applicability, CLI readiness, policy boundaries and the official Codex configuration statement; no agent, collector, server, source-copy path, VPS or recovery was run. Later exact-version mismatch or failed authorized host check reopens only the affected conclusion. Do not spend runtime calls rediscovering established source counterexamples.

### Approved maintenance interpretation and Git requirement

The advisor proposed hard maintenance limits and a finite implementation/diagnosis budget. The owner instead said: “thats a good wokring target, but i need to make a qualitative assessment based on the facts that we ascertain.” The approved correction uses 30 minutes/month routine hands-on maintenance and one hour/normal upgrade-rollback as working targets, separates actual hands-on and machine elapsed work, and discloses custom ownership and anticipated implementation effort before substantial integration. No implementation-hour budget was selected. Existing finite attempt/repair limits still apply; material new collector responsibility requires a concrete decision. This is an explicit Stage 2 divergence, not permission to repair indefinitely.

The packet carries the owner's added requirement that every successful Git commit created through an observed permitted agent session retain exact repository/worktree/session/source-interval provenance independently of later governance meaning. [Design's factual Git model](design.md#factual-git-provenance-and-later-governance-meaning) preserves unknown initial status, separate creation/contribution relations, later authoritative evidence and superseded events. This reuses source IDs, retained manifests and observed Git results, without polling, new services or semantic classification. “Raw” denotes factual provenance after credential filtering; immutability prevents interpretation from rewriting observations and does not remove finite retention.

Full permitted evidence may be retained in the archive with labelled product previews and existing authenticated access to the complete record. The source-access journey and useful ordinary report must be demonstrated early, not replaced with an all-unknown report or new evidence web service. The accepted operator-guide section draft is [preserved locally](plan-review.md#accepted-operating-boundaries-section-draft), with task 5.1 responsible for verified commands and faithful delivery.
