# External Governed Work Packet

## Provenance

- **Workflow:** Change Review Stage 1.
- **Repository:** `Domestic0641/openspec-governance-kit`.
- **Exact inspected Git checkpoint:** `fc82e9226b77ab42ad789bb0a252b5f162fe8d28`.
- **Review baseline:** `99d7a8eb0a65c8ca216e3aa3f071a859024b3ed1`.
- **Target:** `confirm-governed-frame`, `openspec/changes/confirm-governed-frame/`; CLI Agent Actions roadmap Item 1.
- **Branch:** `change/confirm-governed-frame`; the read-only GitHub ref inspection returned the requested checkpoint.
- **Mode:** Owner-operated external advisory review.
- **Authority:** Read-only advisory only. No repository mutation, publication, lifecycle transition, review disposition, acceptance, or completion authority.
- **Review date:** September 14, 2026.

## Procedure basis

- **Shared external-advisory procedure:** `.openspec-kit/standards/operations-and-handoffs.md`, “Reuse owner-operated external advisory work.”
- **Governed skill:** `.agents/skills/osgk-change-review/SKILL.md`; substantive verification composed with `.agents/skills/openspec-verify-change/SKILL.md`.
- **Eligible work performed:** Whole-target, adversarial Stage 1 assessment of intent, plan, delivery, canonical instructions, runtime contracts, tests, documentation, evidence, history, and cumulative owner corrections. The known K1–K24 list was treated as hypotheses, not as the review boundary or an authoritative result.

## Responsibility

**Work completed externally.** Inspected the immutable target and baseline through the read-only GitHub connector; reconciled the central plan, three delta specifications, canonical Governance, kernel, action/rule/fact definitions, runtime modules and schemas, principal lifecycle records, directly affected skill integrations, and relevant standards. Inspected the complete 22-commit ancestry sequence and its recorded review/correction history, the changed-file comparison, the central tests and three broader affected test files. Performed independent, disposable-fixture probes against six byte-for-byte, Git-blob-verified source files. Tables below account individually for all 17 former fact fields, all 14 current facts, all 40 checked tasks, all 23 owner requirements, all 24 supplied findings, and all 12 requested comparisons.

**Work remaining locally.** The presiding agent must assess and disposition this advice, establish local applicability and exact authority, preserve the material external evidence through the existing source-preservation procedure, and route any authorized correction. After remediation, run the repository-owned verification appropriate to the affected risks and collect the missing supported-client evidence. Human Acceptance remains an owner decision after review and remediation.

**Local or governed-agent verification required.** The actual checkout, OpenSpec admission/Status/Apply/strict validation, installer and upgrade execution, repository-wide tests, supported Codex/Paseo session, ordinary runtime permissions, actual response placement, and non-exported temporary packet/audit files were not available here. Recorded test results were inspected as claims, not rerun or promoted to independent proof. The local probes ran on Node.js v22.16.0 on a POSIX host; they are not qualification of Node 20, Windows, Codex, Paseo, or Pi.

**Limitations.** This is a whole-target assessment, not a claim to have rerun the complete project or inspected every historical tree. The entire ancestry chain and main review records were inspected, but not every intermediate commit's complete diff or every archived support file line-by-line. Some long peripheral skills/standards and accepted historical specifications were available only in bounded excerpts; no comprehensive archive-simulation or scenario-loss certification is made. Unchanged installer internals and the entire broader test inventory were not independently executed or exhaustively audited. The owner's cumulative list and durable repository records are the feedback basis; no complete private authoring transcript was available or required. No hidden chain-of-thought was requested or recorded. These limitations do not weaken the direct counterexamples identified below, but they prevent an exhaustive “no other defects” claim.

## Evidence and decisions

**Important evidence and assumptions.** Source statements refer to `fc82e9226b77ab42ad789bb0a252b5f162fe8d28` unless expressly marked baseline. Direct behavior is distinguished from static inspection and inference. `probe-results.json`, `probes.mjs`, and `source-verification.json` accompany this packet; their fixtures write only to freshly created disposable locations, not to the reviewed repository. Probe identifiers P01–P09 are stable within this packet; C01 is a positive control.

**Owner decisions or confirmations.** The supplied handoff authorizes this review only. `plan-review.md` records owner approval of material corrections: authority-owned sequences, explicit confirmation outcomes, the Codex/Paseo development adapter, file-only transport, two-stage confirmation, persistent audit, and a separate Pi-production boundary. I do not infer new approval from those records, task checkmarks, schema validity, or this packet. I also do not characterize every architectural correction as unauthorized: several were expressly routed through plan correction and approval.

**Unresolved matters.** Delivery conformity, semantic instruction coverage, operational burden reduction, the exact current checkpoint-frame validity, complete error/audit behavior, and real supported-client acceptance remain unresolved. Stage 2 must determine the correction scope and route. No plan stability, delivery acceptance, Human Acceptance pass, change completion, or roadmap advancement is declared here.

## Workflow result

### Overall assessment

**The implementation at this checkpoint does not completely and faithfully deliver the confirmed outcome.** This is not merely a documentation problem or a matter of adding more headings to the packet. Independent counterexamples expose invalid durable state, a lossy serializer, packet verification that is not bound to the authoritative retrieval, schema/runtime disagreement, and unsafe file-path handling. The central instruction packet omits the procedures needed to interpret the facts and make the very judgment it requests.

There is useful working structure: an explicit CLI, private session binding, compare-and-swap updates, mechanically copied retained sections, working byte-count and digest checks, and deterministic rendering. Those parts do not establish complete instruction delivery, valid unresolved behavior, or lower end-to-end agent burden.

**Recommended direction:** retain the bounded Item 1 approach, but reconcile and repair its interacting contracts as one coherent correction. Do not solve these defects by adding a general workflow engine, importing every skill and standard into every response, introducing another permanent state store, or treating a successful hash check as semantic proof.

### Evidence strength and severity

“High” means the defect defeats a required behavior, permission/containment safeguard, or material conformance claim and should be treated as blocking that claim during local disposition. “Medium” means a substantive operational, documentation, or evidence defect with a narrower immediate consequence. These are advisory severity assessments, not lifecycle dispositions. Every finding below supplies a minimum remedy and its proof obligation; none authorizes implementation.


### ER-01 — The committed governed frame is rejected by its own validator

**Severity:** High. **Category:** Implementation / evidence.

**Sources:** `.osgk/governed-frame.yaml`; `.openspec-kit/lib/agent-action-runtime/contracts.mjs#validateFrame` (lines 38–59); `snapshot.mjs#validateSnapshot`; task 4.1; design “Make the confirmed frame required checkpoint input.”

**Direct evidence:** The exact committed snapshot contains `authority.permission: "bounded-mutation-and-review"`. The exact checkpoint validator permits `read-only`, `bounded-mutation`, `exact-correction`, `none`, or `unresolved`. Probe **P08** parses the exact Git blob `943c7cca248cd6ed9f6597aa4bbc52b0f8762905` and obtains `authority-invalid`.

**Consequence and affected requirement:** A successor cannot rely on this file as a contract-valid checkpoint frame. A committed file and its hash establish content association, not successful governed validation. This contradicts the durable reconstruction and truthful checkpoint evidence obligations, including owner requirements 10, 14, and 22. The probe establishes the first rejection, not that all other fields are valid.

**Smallest complete remedy:** Reconstruct the checkpoint's actual frame under the correct owner and authority, validate it with the production validator, and preserve a corrected successor. Do not merely replace the string with an allowed permission and thereby invent authority. Make the checkpoint path exercise validation of the exact artifact that will be committed.

**Tests and proof:** Add a fixture from the real snapshot and a checkpoint-bound validation test, including refusal before commit and post-commit blob verification. Check the resulting frame's semantic attribution separately. **Confidence:** direct exact-source reproduction; no real owner workspace was modified.


### ER-02 — The YAML codec corrupts valid snapshot values

**Severity:** High. **Category:** Implementation.

**Sources:** `.openspec-kit/lib/agent-action-runtime/yaml.mjs#renderReadableYaml` and `#parseReadableYaml`; `snapshot.mjs#writeSnapshot`; tasks 1.3, 4.1, 6.3, and 7.1.

**Direct evidence:** In **P01**, a valid snapshot containing empty arrays passes `validateSnapshot` before writing. After writing and reading it, `authority.scope`, `authority.sequence`, and `relationships` become `{}`, and validation fails with `authority-scope-invalid`. In **P09**, the valid string array `provenance: ["owner: approved"]` becomes an array containing a mapping because the parser treats the colon inside a quoted scalar as a mapping separator.

**Consequence and affected requirement:** Mechanically copied or checkpointed meaning can be lost or made unreadable. Empty sequences and colon-bearing provenance are ordinary data, not exotic or malicious input. Owner requirements 10–11 and the readable-YAML/recovery contracts are affected.

**Smallest complete remedy:** Correct the declared safe subset so empty collections and quoted scalars round-trip exactly, or use a suitably bounded existing parser/serializer with an explicit supported syntax contract. Reject unsupported syntax rather than silently reinterpreting it. Validate the serialized-and-reparsed snapshot before publication.

**Tests and proof:** Round-trip every supported primitive and nested collection; distinguish empty object, empty array, null, and string; cover quoted colons, punctuation, escaping, and Unicode. Include real frame-shaped values rather than only handpicked nonempty examples. **Confidence:** independently reproduced from blob-verified modules.


### ER-03 — Packet integrity is self-consistency, not authoritative packet binding

**Severity:** High. **Category:** Implementation / evidence.

**Sources:** `.openspec-kit/lib/agent-action-runtime/packet.mjs#verifyPacket` (lines 19–24); `action.mjs#assembleContext`; `.openspec-kit/bin/governance-confirm-frame.mjs`, `submit`; task 8.1; runtime delta requirements for exact transport and submission.

**Direct evidence:** `verifyPacket` reads the path supplied in the judgment and compares it with the byte count, digest, manifest, and marker supplied in that same judgment. **P02** constructs an arbitrary non-action packet outside the private packet directory with an empty order and arbitrary completion marker; verification accepts it. **C01** changes just the byte count and correctly receives `packet-integrity-mismatch`.

The CLI discards the verified text. Its separate recomputed `contextDigest` is not a comparison between that text and the authoritative assembled packet; assembly also does not include every decision-bearing action/procedure/schema field in that digest. Therefore the presence of a fresh context digest does not repair the missing connection to the file that was supposedly verified. This latter whole-submit consequence is a code-path inference, not a reproduced full CLI run.

**Consequence:** A wrong or incomplete file can pass when its contents agree with its own descriptor. The system has not established which exact instruction packet the submitted judgment answers. This is independent of K2's semantic-coverage issue: correct bytes for the wrong file and incomplete content in the right file are different defects.

**Smallest complete remedy:** Resolve the descriptor against the current binding and authoritative retrieval identity; constrain its path; validate the packet's schema, action/version, source revision, canonical context, and required section identities; bind judgment to the exact authoritative packet digest. Do not require a second permanent store or claim to prove that the model read the file.

**Tests and proof:** Reject unissued descriptors, foreign bindings, wrong revisions, arbitrary markers, empty/duplicate/missing sections, and changed procedure/schema/rule content even when all caller-supplied hashes agree. Preserve the positive tamper test. **Confidence:** verifier counterexample reproduced; integration consequences established statically.


### ER-04 — The packet omits the canonical confirmation-and-routing procedure

**Severity:** High. **Category:** Implementation / plan clarification / documentation.

**Sources:** `.openspec-kit/config/agent-actions/rules.yaml`; `governance.confirm-frame.yaml`; `action.mjs` rule extraction and assembly; original/current `.openspec-kit/GOVERNANCE.md`; root `AGENTS.md`; roadmap Item 1; tasks 2.3, 7.2–7.3, 8.2, and 8.7.

**Direct evidence:** The sole rule selects `## Understand the governed frame`. Extraction stops at the next level-two heading. It excludes “Establish the frame once and process later messages within it,” including its ten procedural subsections, plus exact overrides, shared standards, and clear communication. The omitted subjects include input classification, continuity, source precedence, mode, lifecycle eligibility, authority, mutation declaration, execution, stops, and footer/control return.

**Important qualification:** The omitted rules still exist in Governance and are referenced by kernels and skills. This is not a claim that they were deleted from the repository. It is a failure to supply the complete action-local instructions promised by the roadmap, coupled with residual agent retrieval/reconstruction burden. Nor should every downstream skill and standard be embedded before its applicability is known.

**Smallest complete remedy:** Give the complete confirmation/routing instruction unit an exact canonical selection and a bounded, reviewable coverage account. Preserve canonical ownership. Select downstream skill/standard references at their actual invocation boundary, require verified retrieval before relying on them, and keep unrelated instructions out. The coverage account must identify original, relocated, removed, and newly introduced instruction units; removal needs a substantive reason.

**Tests and proof:** An independently specified required-unit inventory should catch the current omission and duplicate/incorrect selections. Scenario tests must then exercise routing, questions without proposed action, authority ambiguity, steering, and stops. Source presence alone is not proof that an agent followed a rule. **Confidence:** direct source and extraction-path inspection; see the detailed instruction and consumer audit below.


### ER-05 — The fact catalog is not an executable, validated fact contract

**Severity:** High. **Category:** Implementation / documentation / evidence.

**Sources:** `.openspec-kit/config/agent-actions/facts.yaml`; `action.mjs` loader; `facts.mjs#observeFrameFacts` and `#observeTargetFacts`; `contracts.mjs#validateObservation`; generated fact guide; tasks 7.1 and 8.4.

**Direct evidence:** `supplierImplementations` contains supplier-category module/export strings. The loader checks their string form, not that the export exists, matches the invoked function, or supplies the declared fact. Runtime imports and per-fact projections are separately coded. Observation validation checks the envelope but not the fact-specific value, allowed failure class, timestamp validity, source agreement, or freshness semantics. For example, the catalog promises compatibility status, a change root, and Apply state that the projections do not return.

**Boundary refinement:** A safe implementation should retain a finite runtime registry and explicit applicability handlers. Runtime code recognizing registered selectors is not intrinsically a defect, and arbitrary dynamic imports or an expression language are not required. The defect is declaring executable/validated catalog ownership while the actual dispatch, values, and enforcement can disagree with it.

**Smallest complete remedy:** Use one bounded registry that binds each admitted fact key to the actual observation/projection function, source selector, value validator, failure mapping, and freshness/applicability handler. Validate catalog references against that registry; expose the full chain in generated documentation. Reject duplicate/unknown identities and unsupported declarations rather than silently collapsing them.

**Tests and proof:** Missing module/export or mismatched registry metadata; an unregistered fact; duplicate IDs; malformed values; invalid timestamps; unsupported freshness/failure declarations; applicability selecting only the intended collector. Tests should change a declaration and demonstrate the intended runtime effect or explicit refusal. **Confidence:** direct static inspection; no claim that all metadata can or should prove semantic truth.


### ER-06 — Mechanically available facts and their failure provenance are lost

**Severity:** High. **Category:** Implementation / migration / evidence.

**Sources:** baseline `.openspec-kit/config/governance-qualification/rules.json`; current `facts.yaml`; `facts.mjs#observeTargetFacts`; `.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction`; design migration inventory; evidence migration discussion; tasks 7.2 and 8.4.

**Direct evidence:** `observeProduction` obtains preflight, Status, and Apply results. `observeTargetFacts` projects only six target facts and drops much of their command/status/error envelope. Current `openspec.schema` actually carries the three names formerly reported as `plan.schema`; the original `openspec.schema` source provenance is absent. Runtime/package requirements, templates, artifact paths, planning-complete state, action context, full task items, Apply state, planning-section locators, and reviewer configuration are not equivalently exposed by the current packet.

The base collector also trims the complete porcelain output before splitting it, which can remove the first line's significant leading worktree-status column. It treats every `git show` failure as snapshot absence, without distinguishing genuine absence from other failures.

**Qualification:** The plan expressly allows facts to remain with a named existing workflow owner. It does not require all 17 former fields in every confirmation. The defect is the absence of an exact, credible field-by-field disposition and the loss of useful already-obtained structure/failure meaning, not failure to preserve the old wire format.

**Smallest complete remedy:** Apply the 17-field disposition below: migrate useful frame facts; identify the actual invocation and source for workflow-owned facts; retire only with a concrete reason. Preserve typed unknown/conflict/diagnostic states. Separate action-specific selection from collecting every target supplier on every operation. Preserve Git status bytes and qualify absence explicitly.

**Tests and proof:** Distinct supplier failures and schema/root/change conflicts; actual field selectors and provenance; task state separate from counts; sparse applicability; whitespace-preserving status; unreadable snapshot versus absent blob. **Confidence:** source-level observation and exact catalog comparison; the current project's live OpenSpec outputs were unavailable.


### ER-07 — Unresolved meaning is discarded, while declared admission contradictions can pass

**Severity:** High. **Category:** Implementation / contract.

**Sources:** `.openspec-kit/bin/governance-confirm-frame.mjs`, `submit`; `contracts.mjs#validateFrame` and `#validateResult`; judgment/result/authority schemas; tasks 8.3 and 7.6; runtime delta unresolved-result scenarios.

**Direct evidence:** Any section marked `unresolved` produces a generic `governed-frame-unresolved` error before a structured result is preserved. The missing owner decision, section rationale, and allowable next route are not returned as the required result. The previous canonical record is left unchanged, which is a useful safeguard, but there is no accepted unresolved record to inspect and no demonstrated non-consequential read-only continuation contract.

Conversely, **P05** supplies an `inherited` result with `currentAction.status: admitted` and `authority.permission: unresolved`; the exact result validator accepts it. The runtime checks five distinct section labels, but a `retain` rationale need only be truthy, and the JSON Schema is not actually used to enforce its stronger string/value constraints.

**Consequence:** The public contract handles uncertainty inconsistently: it drops an explicitly unresolved section yet accepts a directly contradictory admitted declaration. This is a deterministic declaration contradiction, not a demand that software infer the truth of owner permission.

**Smallest complete remedy:** Return a typed non-admitted unresolved result containing the exact section, declared reason, owner decision, permitted read-only continuation, and unchanged prior revision. Prevent unresolved candidates from being silently retained as admitted authority. Enforce the deterministic consistency constraints already implied by the contract; require genuinely typed section decisions and reasons.

**Tests and proof:** Unresolved authority, target, and relationship cases; exact preservation and no state advance; resolution and later explicit reconsideration; harmless read-only continuation when permitted; malformed truthy rationale; admitted/active action with none or unresolved permission. **Confidence:** generic-error path inspected and contradiction reproduced independently.


### ER-08 — Classification and OPERATE exit do not share one coherent submission contract

**Severity:** High. **Category:** Plan clarification / implementation / documentation.

**Sources:** original/current Governance input and mode rules; `AGENTS.md`; action YAML/procedure; `schemas/judgment.schema.json`; CLI `submit`; tasks 8.5 and 8.8.

**Direct evidence:** Governance distinguishes Question, Feedback, and Direction and explicitly allows questions/feedback with no proposed action. The packet narrows classification to OPERATE versus BUILD/CHANGE and does not supply the full canonical rule. The managed kernel asks for classification before action invocation, while the packet describes classification after mechanical discovery. These can be reconciled, but the actual operating boundary must be explicit.

The CLI returns `operate-exit` after packet verification and session retrieval but before validating the full judgment, its source revision/context, its rationale, or its section contract. Its published judgment schema requires development-frame fields even for OPERATE. An unknown or absent classification can fall through the development path instead of failing as an unsupported classification. The exit does not store a development frame, which is correct; its evidence and validation contract remain incomplete.

**Smallest complete remedy:** Define a discriminated, minimal result for OPERATE and a separate development judgment, with one canonical classification rule and clear placement. Represent “no proposed action” explicitly, or keep it clearly outside development submission. State that accepted capability use may change data or call APIs under existing contracts, still requires permission/safety, and becomes BUILD/CHANGE when that contract must change. Classification itself grants no permission.

**Tests and proof:** Schema-valid/runtime-valid agreement for each branch; missing/unknown class rejection; stale/foreign context; ordinary questions; feedback without action; accepted data/API operations; contract-changing requests; no development-state creation on exit; exit audit evidence. **Confidence:** direct code/schema/canonical-rule comparison; semantic classification remains agent-owned.


### ER-09 — Packet, audit, and snapshot writers bypass the promised safe-path boundary

**Severity:** High. **Category:** Implementation / privacy and containment.

**Sources:** `packet.mjs#preservePacket` and `#auditEvent`; `snapshot.mjs#writeSnapshot`; compare the stronger path/ownership handling in `session.mjs`; design private temporary storage boundary.

**Direct evidence:** **P04** creates pre-existing symlinks entirely inside disposable fixtures. Packet output follows a `packets` symlink outside its intended subtree; audit output follows an `audit` symlink; snapshot output follows the project's `.osgk` symlink outside the project. These writers perform mkdir/chmod/write operations without first applying the session store's complete ownership, resolved-path, symlink, and existing-file validation. `writeSnapshot` also writes directly rather than using a validated atomic replacement.

**Consequence:** The advertised private or project-contained effect is not enforced consistently. The result can be disclosure or modification outside the intended location, including changing permissions on a followed target. The demonstrated precondition is an existing local symlink; this is not evidence of a remote exploit or that another user can plant links inside an already secure 0700 directory.

**Smallest complete remedy:** Share the existing safe filesystem boundary with these writers. Validate ancestors and existing targets before chmod/write, constrain resolved paths, reject unsafe ownership and symlinks, and use atomic writes where prior state must survive failure. Validate packet reads as well as writes. Keep any project-owned path exception explicit rather than following it implicitly.

**Tests and proof:** Each path component and final-file symlink; unsafe pre-existing permissions/owner; inaccessible location; write interruption; prior-state preservation; supported operating-system behavior. **Confidence:** all three containment counterexamples reproduced against exact source copies; exploitation severity depends on the local environment.


### ER-10 — Persistent audit and failure reporting do not cover the promised journey

**Severity:** High for claimed complete audit; Medium for individual configuration cases. **Category:** Implementation / documentation / evidence.

**Sources:** `packet.mjs#auditEvent`; CLI `runCore` and `run`; design audit section; runtime guide; audit test; tasks 7.7, 8.6, and 8.8.

**Direct evidence:** **P03** confirms that `confirmFrameAudit: true` with ordinary LF works, but CRLF and a valid inline YAML comment silently disable it. `OSGK_CONFIRM_FRAME_AUDIT=0` does not override a true project setting. The latter needs a declared precedence/disable contract rather than assuming that a force-enable variable promised disabling.

The trace records a successful submission with rationale and section decisions, but a rejected judgment is reduced to an error code; it has no complete attempt/rationale preservation. `operate-exit` has no exit event. Render events do not consistently identify their rendered inputs/outputs or accepted revision. Some failures occur before correlation can be recorded. A failed success-audit write after compare-and-swap can return generic failure after state was already accepted. Configuration read failures and secondary audit failures are swallowed.

**Privacy qualification:** `.osgk/config.yaml` and `.osgk/governed-frame.yaml` are different project-owned paths; their proximity is not itself a defect. Optional configuration need not be created by installation. No automatic raw-chat capture was found. However, stripping only `projectRoot` is not a substantive sanitizer for arbitrary supplied rationale/section values.

**Smallest complete remedy:** Parse and validate the supported setting once through a named configuration owner; define enable/disable precedence. Define a finite event contract with attempt/packet/revision correlation, explicit rejected and OPERATE outcomes, and externally declared rationale only. Distinguish accepted-state-plus-audit-failure from no-state-change. Specify retention, cleanup, and redaction without collecting raw prompts or hidden reasoning.

**Tests and proof:** Actual project configuration, comments/CRLF/false/malformed/unreadable cases; every success and failure branch; post-CAS audit failure; redaction and cleanup; correlation sufficient to reconstruct one full journey. **Confidence:** configuration cases reproduced; event and failure-path gaps inspected statically.


### ER-11 — Recovery and rendered state can be mistaken for current, complete state

**Severity:** Medium to High depending on the affected declaration. **Category:** Implementation / documentation.

**Sources:** CLI `submit`, `recover`, and `render-footer`; `render.mjs`; `contracts.mjs#validateCompatibility` and `#validateObservation`; Governance footer and fresh-observation rules; tasks 3.2 and 4.3.

**Direct evidence:** Retry and recovery render from the stored record's observations even though fresh observations were collected at command entry. That can reproduce the original response, but it is not a fresh current-state declaration. An omitted compatibility projection inherits the whole previous projection after core-frame replacements; only its sequence is mechanically synchronized, leaving phase/gate/scope/checkpoint assertions dependent on unexpressed reconsideration. The footer does not expose the collected remaining-dirt information. Its no-authority guard depends on an optional caller-supplied `activeAction` flag rather than consistently checking the frame's action status. Observation validation does not establish per-fact value or freshness validity.

**Qualification:** Recovering the exact historical result and replaying the same revision/result are useful, intentionally supported behaviors. I do not recommend inventing a host-message tracking protocol or treating a repeated textual message as mechanically distinguishable. The issue is clearly separating historical reconstruction from current qualification and enforcing determinable declaration consistency.

**Smallest complete remedy:** Mark replay/recovery output as historical and require current requalification before present-tense reliance; use fresh observations for a current footer. Mechanically derive projection values where possible and require explicit reconsideration for semantic projection fields affected by changes. Render all required checkpoint/dirt distinctions and check action/permission consistency from the actual record.

**Tests and proof:** Recovery after changed HEAD/branch/dirt; exact historical replay versus fresh current render; changed authority scope with omitted projection; active action without permission; malformed or stale observations. **Confidence:** static path comparison; no supported-client recovery run was available.


### ER-12 — The delivered instructions do not describe one followable current agent journey

**Severity:** High for the promised burden outcome. **Category:** Documentation / implementation / acceptance gap.

**Sources:** `.openspec-kit/docs/agent-action-runtime.md`; action YAML and assembly; generated fact guide; installation/integration guides; Plan Review and Planning references to the retired qualification report; tasks 5.2, 7.3, 7.9, and 8.7.

**Direct evidence:** The runtime guide begins with file-only transport and section-by-section decisions, but later still prescribes threshold/direct-output fallback and whole-frame inheritance. Historical explanations have not been clearly separated from current instructions. The packet's submission description omits the complete executable input contract and an ordinary valid example, forcing schema/code lookup. Action procedure text does not unambiguously reference each selected fact by its stable identity or show the consumer sequence. Some consumers still call the retired Governance Qualification report optional advice.

The requested real journey is not merely retrieve → submit → render. It includes the owner's visible input, exact packet file, canonical rules, prior state, declared classification and section decisions, submission, accepted or unresolved result, visible response, steering, recovery, footer, and correlated audit. Existing evidence does not expose that entire chain at the final checkpoint. Rendering is mechanical; invoking it and placing it in the assistant response remain agent-operated.

**Smallest complete remedy:** Rewrite one canonical guide around the actual current happy path and failure/recovery branches, remove or mark superseded operational guidance, supply one valid small submission example, and keep consumer prerequisites/stop conditions local. Preserve before/after meaning for every material correction. Do not rename manual placement as automatic enforcement.

**Tests and proof:** Follow the guide without undocumented schema/source hunting; test the example; check retired references; inspect exact output files and actual visible response placement in Codex/Paseo. Use the journey audit below to collect only public/declared rationale, not private reasoning. **Confidence:** directly observed contradictions; burden reduction and placement remain unproved, not presumed failures in every session.


### ER-13 — Task completion and evidence claims exceed what the proof establishes

**Severity:** High. **Category:** Evidence / lifecycle-record accuracy.

**Sources:** `tasks.md`; `evidence.md`; `findings.md`; `plan-review.md`; `tests/agent-action-runtime.test.mjs`; `tests/governance-fact-catalog.test.mjs`; broader documentation/release tests; Testing and Evidence standard.

**Direct evidence:** All 40 tasks are checked. At minimum 7.2, 8.2, 8.4, 8.7, and 8.8 are not established by the claimed migration/instruction/registry/audit/journey evidence. Several other tasks have direct counterexamples or partially proved sub-obligations; the full ledger audit below distinguishes them. The rule-assembly test confirms the same selected section the implementation chose, not independently required semantic coverage. Schema tests mainly parse the files and identifiers. The audit test uses the environment override, not the persistent project setting, and checks only a narrow event. Snapshot tests miss both the real checkpoint and valid empty collections.

Historical evidence can remain, but obsolete output-budget and inheritance claims must not serve as current completion evidence. Passing tests only prove their exercised assertions. A title such as “complete” or a matched digest is not a wider claim.

**Important qualification:** The records explicitly leave Human Acceptance pending; I found no basis to say it was actually passed or should be inferred. The overstatement concerns delivery checks, review conclusions, and readiness language—not a proven fabricated owner acceptance.

**Smallest complete remedy:** Reconcile each checked task and stable Automated Evidence label with a specific current result, scope, and limitation. Reopen contradicted or unfinished delivery obligations; mark superseded proof as superseded and preserve genuinely unaffected results. Do not erase prior history or simply uncheck everything.

**Tests and proof:** Add the independent counterexamples and behavioral/source-selection tests above, rerun the affected repository-owned checks, and collect the missing actual-client evidence. **Confidence:** direct task/test/evidence inspection plus reproductions; repository-reported pass counts were not independently rerun.


### ER-14 — Cumulative corrections require a whole-contract baseline, not another narrow closure claim

**Severity:** High for review sufficiency. **Category:** Plan / review-process evidence; conditional roadmap issue.

**Sources:** full branch ancestry; `plan-review.md`; `findings.md`; `evidence.md`; design; Review and Response and Change Boundaries standards; owner requirement 23; K23–K24.

**Direct evidence:** The branch moved through initial delivery, external defect dispositions, legacy-session recovery, simplified journey/recovery planning, audit corrections, and the latest file-only/per-section/catalog changes. The last review concentrated on fact-selection hardcoding while concluding other corrected surfaces conformed. These surfaces interact: packet content, exact binding, schema validation, state persistence, recovery, and audit each depend on the others. Existing records and passing narrow tests did not establish the validity of those shared assumptions.

**Interpretation:** The record supports a pattern of too-narrow proof and unreconciled contract changes. It does not reveal every reviewer's reasoning, prove bad faith, or establish that a particular model caused the misses. Bounded review itself is legitimate; retaining prior evidence without checking whether its assumptions survived is the problem.

**Architecture/authority qualification:** Major changes do have recorded owner approvals. Do not label all cumulative changes unauthorized. Nevertheless, the combined remedy now needs an explicit comparison against the last controlling plan, including responsibility, runtime effects, burden, and proof. A new generic selection engine, new host integration, or Pi production support would require a separate scope decision; restoring this action's existing contracts does not automatically require a new roadmap.

**Smallest complete remedy:** Presiding Stage 2 should establish one reconciled intended operating contract and distinguish implementation repairs from material plan corrections. Use Change Update → Plan Review → Execute → the originating Change Review when plan meaning needs correction and the necessary authority is present. A purely within-plan bug fix may use its existing route. Review the corrected target as effectively new where the shared assumptions were invalidated, while retaining unrelated verified evidence.

**Tests and proof:** One coherent first-use, unchanged-retention, steering, unresolved, OPERATE/no-action, checkpoint, retry/recovery, and control-return set; cross-surface consistency; an explicit preserved-versus-invalidated proof account. **Confidence:** direct chronology and record inspection; causal diagnosis is an evidence-based interpretation, not access to private reviewer reasoning.


## Audit A — The 12 requested comparisons

The findings are grouped by independently remediable defect, not by the supplied K numbering. This table establishes where each requested comparison lands.


| # | Comparison | Assessment and evidence limit |
| --- | --- | --- |
| 1 | Original Governance → current Governance | Most original routing, authority, safety, override, standards, and communication duties remain canonical. New live-state, confirmation-result, checkpoint-input, and rendering mechanisms extend the delivery model. Their presence in Governance is not equivalent to their delivery in the action packet. ER-04, ER-12. |
| 2 | Original Governance → assembled packet | The selected first section does not carry the original operational procedure. Source-precedence, classification, mode, authority, skill admission, stops, footer, overrides, and standard invocation are missing from the selected text. ER-04. |
| 3 | Current Governance → assembled packet | The same omission persists even against the current canonical source. Both original and newly required continuity duties are affected. ER-04, ER-07–08. |
| 4 | Managed AGENTS kernel → current Governance | The kernel is a routing summary with links and retains major boundaries. It is not a complete replacement for Governance. Its classify-before-invocation instruction needs a clear relationship to classify-after-discovery in the packet. No blanket claim that the kernel deleted canonical authority rules. ER-08, ER-12. |
| 5 | Action YAML → runtime assembly | YAML supplies some ordered content and references, but important target selections, section decisions, class behavior, and validation remain separately coded. The actual submission contract is not fully supplied in the packet. ER-03–05, ER-08. |
| 6 | Rules catalog → text/consumers | One broad ID selects one bounded first section; downstream consumers still exist but are not selected/retrieved through a complete action-local relationship. Coverage and applicability need an explicit owner, not indiscriminate document import. ER-04. |
| 7 | Former 17 fields → current facts | Individual mapping below: six current target facts do not equal migration of the 17 fields; a rename masks different schema semantics. Workflow-owned retention is permissible when exact. ER-06. |
| 8 | Current declarations → actual execution | Fourteen fact chains below. Supplier strings, value/failure/freshness contracts, and implementation dispatch are not one validated chain. ER-05–06. |
| 9 | Plan → implementation | Independent counterexamples invalidate serialization, snapshot validation, exact packet binding, unresolved handling, safe paths, and several audit obligations. ER-01–11. |
| 10 | Tasks/evidence → observable proof | All 40 tasks individually assessed below. Preserve narrow positive results, but reopen incomplete proof obligations and mark superseded results. ER-13. |
| 11 | Owner feedback → plan/delivery | All 23 requirements mapped below; many are present in intent but not demonstrably delivered. Do not equate documented intent with success. ER-04–14. |
| 12 | Delivered burden → roadmap objective | The runtime reduces copying and some lookup, but extra schema/source hunting, unresolved recovery, stale guide instructions, and manual placement remain. No defensible quantitative token or burden saving is established by this checkpoint. ER-12–14. |


## Audit B — Original instructions, new instructions, and consumers

### Original canonical instruction units

“Preserved” below means the rule remains in current Governance; it does **not** mean it is present in the actual assembled packet or that an agent complied with it. This is a semantic instruction-unit audit, not a claim that every source sentence is byte-identical.


| Original/current instruction unit | Canonical disposition | Actual packet relationship / consequence |
| --- | --- | --- |
| Understand the governed frame | Preserved and expanded into core frame, compatibility, semantic result, and status partitions. | The selected Governance section is included. Definition alone does not supply the procedure. |
| Establish frame once; process later messages within it | Preserved with new supported-client confirmation duty. | The enclosing procedure is outside the extracted range. |
| Identify message and apparent target | Question/Feedback/Direction remain canonical; action classification includes the no-proposed-action exception. | Not fully supplied. Binary packet class is lossy. |
| Find current visible frame | Current visible source and trusted context remain material. | Absent from selected text; previous record alone is not enough. |
| Preserve, reconstruct, or requalify | Reuse conditions, source precedence, missing/conflicting state, current input, and steering remain canonical. | Absent as the complete operating rule; five section choices do not replace it. |
| Determine mode and lifecycle owner | Prompt/change/roadmap mode and owning lifecycle remain separate from OPERATE/BUILD classification. | Not fully supplied; compatibility values can be retained without an explicit current decision. |
| Prequalify requested skill | Candidate skill is not automatic admission; eligibility/gates remain canonical. | No complete selected-skill relationship in the assembled bundle. |
| Determine authority | Owner Direction, allowed scope/sequence, safety, limits, and ambiguity remain canonical. | Authority object definition is supplied; complete interpretation/admission procedure is not. |
| Declare complete state before mutation | Canonical declaration remains the pre-mutation boundary. | Absent from selected rule text. Header is not automatically a substitute. |
| Perform selected action | Owning skill and applicable shared rules still govern work. | Missing explicit action-to-consumer retrieval/invocation chain. |
| Continue or stop | Conditions, returns, scope changes, and unsafe/ambiguous cases remain canonical. | Not supplied as the complete procedure. |
| Return control with visible frame | Canonical footer and truthful current status remain required, with bounded exceptions. | Definition/rendering machinery is not full procedural delivery; dirt/currentness gaps remain. |
| Apply exact owner overrides | Exactness and limited effects remain canonical; waiver is not success. | Outside extracted text. |
| Use shared standards | Standards remain conditionally applicable, not universally loaded. | Selector/invocation rule is outside extracted text. |
| Clear communication | Ordinary language, material distinctions, and same-context rewrite remain canonical. | Outside extracted text; current guide contradictions remain. |


### New instruction units and why they exist

The new duties can be justified by the confirmed outcome, but every one needs a complete operating contract. A current requirement does not justify duplicating canonical rules in an unmaintained paraphrase.


| New unit | Reason / owner | Delivery assessment |
| --- | --- | --- |
| Explicit supported-client retrieval and submission each governed response | Reduce repeated reconstruction while preserving current semantic judgment; kernel/skills invoke the bounded action. | Mechanism exists, but full canonical packet and actual placement proof are incomplete. |
| Mechanical discovery followed by semantic decisions for five core sections | Reduce retyping without silent carry-forward; action/runtime own transport and shape, agent owns meaning. | Five distinct sections are checked and retained values are copied; unresolved preservation and typed reasons are incomplete. |
| Private session binding and revisions | Keep concurrent/user/worktree/thread state separate and avoid overwriting a newer record. | Core session safeguards exist; adjacent packet/audit writers do not share the full boundary. |
| File-only packet descriptor and integrity checks | Avoid relying on tool-output completeness judgment. | Transport and byte checks exist; authoritative packet binding and semantic coverage do not. |
| Explicit confirmation outcome and rendering | Distinguish inherited/requalified/unresolved outcomes and reduce hand-formatting. | Rendering exists; actual message placement remains agent-operated and historical/current distinctions need work. |
| Durable project-root snapshot at governed checkpoints | Support reconstruction and contribution attribution without extra Git metadata stores. | Current committed snapshot is invalid and the codec is lossy. |
| One shared YAML fact catalog and bounded registered suppliers | Expose available mechanical observations with traceable ownership. | Declarations exist but do not govern/validate the full execution chain. |
| Persistent opt-in temporary audit | Allow evaluation without remembering a flag for each call. | Simple setting works; configuration grammar, complete events, failure reporting, privacy, and cleanup need correction. |
| Development-only adapter and separate Pi production dependency | Avoid falsely generalizing a proved development slice to unsupported hosts. | The boundary is documented; this review does not qualify either host or authorize Pi implementation. |


### Which consumers actually need shared rules?

The shared Governance rules should remain shared because the frame action is not their only consumer. Direct lifecycle entry, unsupported adapters, reconstruction, steering, checkpointing, review, and completion still need them. Moving everything into one action would leave these paths without a canonical owner.

The minimal composition has three boundaries. First, confirmation receives the **complete applicable Governance confirmation/routing unit**, including the selector that says when other sources are needed. Second, the selected lifecycle skill is resolved and retrieved before the agent relies on its eligibility, gate, declaration, work, or stop rules. Third, that skill invokes only triggered shared standards and upstream mechanics. A verified reference can be sufficient at the first boundary only when retrieval before use and its consumer responsibility are explicit; merely listing a path is not invocation.


| Shared owner | When it applies | Minimum consumer treatment |
| --- | --- | --- |
| Architecture and design | A frame judgment or proposed route exposes changed interfaces, structure, dependencies, or responsibilities. | Read the bounded decision rule where needed; detailed design work belongs to Initiate/Update/Review/Execute, not every confirmation. |
| Change boundaries | Choosing whether a correction is within plan, a plan change, another outcome, or a roadmap effect. | Supply the routing-relevant rule when consequential; preserve complete assessment under the owning lifecycle skill. |
| Coding | Implementation or code review. | Invoked by Execute/Change Review; not a universal frame-packet import. |
| Testing and evidence | Assessing proof, retained results, real-use burden, or acceptance claims. | Frame distinguishes facts from judgments; owning review/execution/completion loads the applicable evidence rules. |
| Documentation and map | Changing or reviewing durable instructions, plans, navigation, records, or canonical ownership. | Owning skill invokes applicable requirements; confirmation retains required pre-action and clarity rules. |
| Review and response | Entering review, selecting coverage, handling findings/corrections, or seeking acceptance. | Resolve exact review skill and its Stage 1/Stage 2 boundaries before action; no catalog-derived review authority. |
| Isolated-agent profiles | Actually selecting/configuring an isolated reviewer. | Load after review Preflight requires it; a fact or the frame action does not select a model. |
| Operations and handoffs | Overlap, lineage, checkpoint, publication, preservation, handoff, or recovery effects. | Retrieve exact relevant operation before relying on its permission/safety route; no blanket publication authority. |
| Planning and exploration | Protected meaning, complete-plan readiness, or outcome-preservation decisions. | Invoked by the owning planning/review workflow when applicable. |
| Research and decisions | Evidence-sensitive claims, alternatives, or recommendations. | Apply proportionately to the live decision; no compulsory unrelated browsing or research ceremony. |
| Roadmaps | Roadmap relationship, item boundary, strategic effect, or progression. | Exact item/context selection; later planning remains with Roadmap Develop or the authorized mechanical lifecycle owner. |


## Audit C — Every former fact field

This is the requested field-by-field assessment, not a mandate to restore the retired report. “Retain with workflow” below is a **recommended disposition**, not a claim that the current evidence already documents it completely. Section locators and reviewer eligibility are structural; their substantive sufficiency, selection, and authority remain semantic/owner-controlled.


| Former field | Exact prior inputs | Current delivery | Smallest appropriate disposition |
| --- | --- | --- | --- |
| request.identity | request.change/action/operation/frameRef | Old Plan Review action/operation/frameRef shape retired; selected change survives only partly in current inputs. | Retire the obsolete request wire contract explicitly. Preserve current target/action/session/context identity in the action envelope, not as inferred authority. |
| openspec.runtime | preflight.executable/version/requiredVersion/packageIdentity/repositoryIdentity; root agreement | Only executable/version projected. | Migrate required/detected identity and relevant compatibility/root diagnostics when an OpenSpec target applies; retain exact mutation admission under Operations. |
| openspec.health | preflight.doctor.healthy/status | Doctor object projected, but command failure mapping is lost. | Migrate with typed unavailable/unhealthy/diagnostic state; health is not governance readiness. |
| openspec.schema | preflight.schema.name/source | Current same-named field is actually the former three-way plan.schema comparison; source lost. | Preserve selected schema and source distinctly; document the rename/merge rather than claiming an equivalent migration. |
| openspec.templates | preflight.templates | Not projected. | Retain authoritative resolved templates with integration/planning requalification; expose them when those identities affect the frame/action. Name exact owner and invocation. |
| change.identity | request.change; status.changeName; apply.changeName | Three names projected, but declared root and conflict enforcement are absent. | Migrate identity plus applicable roots and typed conflict. Do not silently select one disagreeing source. |
| plan.schema | preflight.schema.name; status.schemaName; apply.schemaName | Values now under openspec.schema; no enforced conflict result. | Record explicit migration/rename and restore agreement/conflict semantics separately from source provenance. |
| plan.artifactPaths | status.artifactPaths | Not projected. | Migrate schema-resolved navigation paths where the current target requires them; do not make agents guess conventional files. |
| plan.artifacts | status.artifacts | Projected directly; type/failure enforcement weak. | Migrate with preserved upstream structure and typed unknown; done is structural state, not semantic completeness. |
| plan.isPlanningComplete | status.isPlanningComplete | Not projected. | Expose as a bounded upstream planning-state fact where routing needs it; Initiate/Plan Review/Complete remain the semantic gate owners. |
| plan.actionContext | status.actionContext | Not projected. | Migrate root/edit-boundary/action constraints for applicable target qualification; they do not grant permission. |
| tasks.progress | apply.progress | Renamed plan.progress. | Record the rename. Validate counts; do not claim that the same value also includes separate Apply state. |
| tasks.items | apply.tasks | Not projected. | Retain under Apply/Execute and detailed delivery review; include only when the current frame judgment needs task identity. Name the exact source and invocation. |
| tasks.state | apply.state | Not projected, although current plan.progress description promises state. | Preserve separately when upstream action state matters; do not substitute counts or infer lifecycle completion. |
| planning.documentationPlan | schema-reported design path plus exact Documentation Plan heading | No corresponding structured locator. | Retain locator/presence under the planning/documentation owner or migrate on relevant planning actions. Content adequacy remains review judgment. |
| planning.evidenceAcceptancePlan | schema-reported proposal/design path plus exact Evidence and Acceptance Plan heading | No corresponding structured locator. | Retain locator/presence under current proposal-owned Evidence and Acceptance rules; do not preserve obsolete placement tolerance as current approval. |
| reviewer.configuration | schema-reported design Review configuration; supported-value owner | Not projected. | Retain with Review/Isolated-Agent Profiles. Structural presence/eligibility can be observed, but actual selection, precedence, and runtime identity need their existing owner; do not revive obsolete supported-value lists. |


## Audit D — Current fact-to-code execution paths

Common limitations apply to every row: the registry export string is not mechanically resolved; `validateObservation` validates an envelope, not the fact-specific value; freshness is mostly a label plus collection timing, not a per-fact validity check. Source labels are copied from the catalog rather than checked against the collector that actually ran. A limitation is guidance, not a permission gate. These distinctions must be explicit in the maintained catalog.

Base path: CLI `runCore` → `observeFrameFacts` → hardcoded observation map → catalog `baseSelection` → observation envelope. Target path: CLI `runCore` → `observeTargetFacts` → `observeProduction` → `invokeJson` for preflight/Status/Apply → hardcoded field projection → catalog applicability filter → observation envelope. CLI packet selection separately names six target IDs.


| Fact / registry identity | Declared supplier and actual function chain | Command / exact selector and projection | Applicability / freshness | Validation and failure observation |
| --- | --- | --- | --- | --- |
| repository.identity | git / observeFrameFacts | git -C root rev-parse --show-toplevel → trimmed string | always; session-binding | Git errors throw, rather than producing the declared typed unknown. |
| worktree.identity | git / observeFrameFacts | realpath(repository root) | always; session-binding | Canonicalizes the worktree, but the failure contract is not a catalog-driven validator. |
| git.branch | git / observeFrameFacts | git branch --show-current → string or null | always; every-confirmation | Detached HEAD represented as null; value/failure constraints not per-fact validated. |
| git.head | git / observeFrameFacts | git rev-parse HEAD → string | always; every-confirmation | No fact-specific 40-hex value validation at observation admission. |
| git.changes | git / observeFrameFacts | git status --porcelain=v1 --untracked-files=all → trim → split | always; every-confirmation | Whole-output trim can corrupt the first status column; errors are not typed catalog failures. |
| runtime.codex-paseo | environment / observeFrameFacts | CODEX_THREAD_ID or CODEX_THREAD; PASEO_AGENT_ID or PASEO_AGENT | always; every-confirmation | Supported means identifiers are present, not independently qualified host identity. |
| session.binding | caller / observeFrameFacts; then CLI binding() | Repository/worktree and environment IDs; CLI adds user identity | always; every-confirmation | Catalog supplier label caller obscures environment/derived chain. Lookup binding is not authority. |
| checkpoint.frame | git / observeFrameFacts | git show HEAD:.osgk/governed-frame.yaml → UTF-8 text | always; head-bound | Every show failure becomes absent. Snapshot text is not validated by this observation. |
| openspec.runtime | osgk-preflight / observeProduction → observeTargetFacts | preflight.value.executable/version | openspec-target; invocation | requiredVersion/packageIdentity/repositoryIdentity/compatibility and error envelope are discarded. |
| openspec.health | osgk-preflight / observeProduction → observeTargetFacts | preflight.value.doctor | openspec-target; invocation | Null conflates failure/missing value; blocker contract not enforced here. |
| openspec.schema | osgk-preflight / observeProduction → observeTargetFacts | preflight.value.schema.name; status.value.schemaName; apply.value.schemaName | openspec-target; invocation | Former plan.schema values; provenance and typed conflict absent. |
| change.identity | openspec / observeProduction → observeTargetFacts | change argument; status.value.changeName; apply.value.changeName | openspec-change; invocation | Names returned without declared root and without deterministic conflict mapping. |
| plan.artifacts | openspec-status / observeProduction → observeTargetFacts | status.value.artifacts | openspec-change; invocation | Array shape/source failure not enforced as the declared per-fact contract. |
| plan.progress | openspec-apply / observeProduction → observeTargetFacts | apply.value.progress | openspec-change; invocation | Does not include apply.value.state; catalog description overstates value content. |


## Audit E — Every checked delivery task

All entries below are `[x]` in the checkpoint. **Partial** means some useful implementation/proof exists but the full wording is not established. **Contradicted** identifies a direct counterexample. **Recorded / local verification required** is not a new pass. **Superseded** preserves historical work but cannot serve as the current operating contract.


| Task | Advisory proof status | Reason / finding |
| --- | --- | --- |
| 1.1 | Partial | Schema files and partitions exist; runtime validation diverges and declared admission contradictions pass. ER-07–08. |
| 1.2 | Partial | YAML action exists; source selection and executable submission/failure contract incomplete. ER-04–05, ER-12. |
| 1.3 | Contradicted | Codec and schema enforcement do not meet the claimed validation contract. ER-02, ER-05, ER-07–08. |
| 2.1 | Partial | Base observations exist; qualified absence, status bytes, value contracts and freshness have gaps. ER-06. |
| 2.2 | Partial / stale wording | Current plan retires separate Plan Review consumer; task still refers to explicit Plan Review selections. Useful migration lacks an exact field account. ER-06, ER-12. |
| 2.3 | Contradicted | Canonical instruction coverage and structured contradiction return incomplete. ER-03–04, ER-07. |
| 3.1 | Partial | Core private session store has safeguards; packet/audit companions bypass the complete boundary. Host qualification not rerun. ER-09–10. |
| 3.2 | Partial | CAS and retry/recovery code/tests exist; complete error and historical/current behavior not established. ER-10–11. |
| 3.3 | Partial | Explicit CLI/instruction integration exists; end-to-end every-response/steering behavior remains a client observation. ER-12. |
| 4.1 | Contradicted | Real snapshot invalid and codec lossy. ER-01–02. |
| 4.2 | Partial | Checkpoint procedure improved, but actual invalid snapshot contradicts blanket validation proof; event attribution remains semantic. ER-01, ER-13. |
| 4.3 | Partial | Deterministic render exists; observation/projection/dirt/contradiction gaps remain. ER-11. |
| 4.4 | Partial | Affected kernel/skill integration exists; source/classification/consumer coverage not complete. ER-04, ER-08, ER-12. |
| 5.1 | Source coverage supported; execution unverified | Distribution includes new payload paths and launchers; no installer-created frame/session path shown. Actual install/upgrade not rerun. |
| 5.2 | Contradicted | Current guide contains incompatible transport and inheritance procedures. ER-12. |
| 5.3 | Partial / local verification required | Installation guidance changed; complete testing-inventory/upgrade behavior not independently executed. |
| 6.1 | Partial | Focused tests cover useful boundaries, but counterexamples expose uncovered valid data, declarations and error cases. ER-01–11. |
| 6.2 | Contradicted as full proof | Chosen-section/hash presence does not prove complete canonical delivery or the retired consumer contract. ER-04–06, ER-13. |
| 6.3 | Partial | Temporary Git association tests do not establish valid exact current snapshot or all required workflow events. ER-01–02, ER-13. |
| 6.4 | Recorded / local verification required | Existing run results are claims inspected, not independent reruns. Scope and supersession must be reconciled. ER-13. |
| 6.5 | Partial / mixed observations | Earlier real-use observations can remain; the final full journey and burden claim are not established. ER-12–13. |
| 7.1 | Contradicted | Readable YAML exists; value/failure/freshness/source agreement enforcement is incomplete and codec corrupts values. ER-02, ER-05. |
| 7.2 | Incomplete | No exact sufficient 17-field/current-instruction migration account; fields and failure meanings lost. ER-04–06. |
| 7.3 | Incomplete | Selected rule omits most procedure; prior/result duplication and incomplete submission contract leave reconstruction burden. ER-04, ER-12. |
| 7.4 | Superseded in part / recovery still applicable | Direct-output budget/threshold fallback replaced by 8.1 file-only transport. Accepted-result recovery needs its own current proof. ER-03, ER-10–12. |
| 7.5 | Superseded in part / partial | Whole-frame inheritance replaced by 8.3 per-section decisions; single-document submission exists. Retry contract must remain exact and clearly historical. ER-07, ER-11–12. |
| 7.6 | Partial | Intent-based authority guidance exists; unresolved decisions and deterministic admission consistency incomplete. ER-07. |
| 7.7 | Partial | Optional JSONL exists; full events, sanitization, private paths, and failure reporting incomplete. ER-09–10. |
| 7.8 | Partial | Header text is generated; actual omission/alteration/stale reuse and supported-client placement not fully proved. ER-11–12. |
| 7.9 | Incomplete | Contradictory guide and incomplete exact passage/journey evidence remain. ER-12–13. |
| 7.10 | Plan content supported; acceptance pending | Acceptance obligations were extended. This does not mean the owner performed or passed them. |
| 7.11 | Documented boundary supported | Development-only Codex/Paseo and separate Pi production dependency are explicit; no Pi qualification claimed. |
| 8.1 | Contradicted as exact binding | File transport and self-integrity work; authoritative packet/judgment binding does not. ER-03. |
| 8.2 | Incomplete | Complete procedure and applicable canonical selection are not in the delivered packet. ER-04–05, ER-12. |
| 8.3 | Partial / contradicted unresolved contract | Five distinct decisions and mechanical retention exist; unresolved preservation and deterministic admission checks fail. ER-07. |
| 8.4 | Incomplete | Declared registry/value/failure/freshness contract is not actually enforced per fact. ER-05–06. |
| 8.5 | Partial | OPERATE exits without a development frame; classification/schema/no-action contract remains inconsistent. ER-08. |
| 8.6 | Incomplete | Persistent setting works narrowly; complete correlation/rationale/failure/event contract unproved. ER-10. |
| 8.7 | Incomplete | Complete canonical instruction, field-to-code, and exact before/after audit missing; current guide stale. ER-04–06, ER-12. |
| 8.8 | Incomplete | Tests do not cover what the task claims, and no complete final supported-client journey establishes it. ER-13. |


### Stable evidence labels

The proposal's Automated Evidence 1–5 remain the correct label owners, but their current result must be narrowed: contracts/storage (AE1) are contradicted in part; packet/fact/rule assembly (AE2) is incomplete; checkpoint association (AE3) does not establish a valid frame or governed event; rendering (AE4) proves generated text only within tested inputs; distribution (AE5) has source-level support but was not independently installed here. Human Acceptance 1–3 must remain pending until the owner performs the applicable post-remediation observations and decision. Checkmarks, CI status, or this advisory cannot supply those results.


## Audit F — Every owner-feedback requirement


| # | Owner requirement | Assessment |
| --- | --- | --- |
| 1 | Specific before/after changes and why they matter | Required correction/acceptance evidence remains incomplete. ER-12–13; new instruction table explains the material differences. |
| 2 | Real journey, every observable input/output | Full journey not established. ER-12 and Audit H. |
| 3 | What unresolved meaning does | Generic rejection, no complete preserved decision; contradictory admission can pass. ER-07. |
| 4 | How CLI obtains every fact | Full execution paths supplied in Audit D; maintained catalog does not expose/enforce them. ER-05–06. |
| 5 | Why rules shared and how referenced | Multiple real consumers justify shared ownership; current selected unit is too narrow. ER-04 and Audit B. |
| 6 | Other shared-rule consumers | Direct lifecycle entry, reconstruction, unsupported adapters, checkpoints/review/completion remain consumers. Audit B. |
| 7 | Mechanical versus agent-operated header/footer | Generation mechanical; invocation/placement agent-operated. Not host-enforced. ER-11–12. |
| 8 | Persistent audit without per-call flag | Simple project true works; grammar, precedence and coverage incomplete. ER-10. |
| 9 | Genuine two-stage approach | Retrieval plus per-section submission exists; not consistently described/validated across schemas and exits. ER-07–08, ER-12. |
| 10 | Easy reconstruction without unexamined carry-forward | Invalid/loose snapshot and stale projection/recovery issues prevent a complete claim. ER-01–02, ER-11. |
| 11 | Reconsider every frame section; mechanically retain values | Five labels enforced; retain copies values. Typed reasons, unresolved outcomes and affected projection reconsideration incomplete. ER-07, ER-11. |
| 12 | File-only packet transport | Implemented as transport, with stale guide remnants. ER-03, ER-12. |
| 13 | Bytes, digest, manifest, marker mechanically checked | Self-integrity positive control passes; authoritative binding and semantic coverage do not follow. ER-03–04. |
| 14 | Explain OPERATE versus BUILD/CHANGE | Lossy paraphrase/schema/ordering/no-action gaps. ER-08. |
| 15 | Operationally clear instructions | Incomplete submission example, stable fact references and contradictory guide. ER-12. |
| 16 | Original Governance versus packet audit | Audit B establishes omitted instruction units; implementation evidence does not close them. ER-04. |
| 17 | Mechanize reasonably available facts | Useful structure and diagnostics discarded, while collectors are still called. ER-05–06. |
| 18 | Unambiguous fact references/execution paths | Audit D provides the chain; current category strings are insufficient. ER-05. |
| 19 | Disposition every original instruction | Canonical-unit mapping in Audit B; unchanged repository presence is not packet delivery. ER-04. |
| 20 | Justify every new instruction | New-unit reasons and current gaps in Audit B; reconcile canonical ownership rather than retaining paraphrases. ER-04, ER-12, ER-14. |
| 21 | Applicable rules referenced, retrieved, invoked | Current action lacks complete consumer chain; conditional lifecycle composition is the smaller remedy. ER-04. |
| 22 | Never infer Human Acceptance from automation | Preserved as a required boundary; records leave acceptance pending. ER-13 qualifies overstated completion, not a proven HA pass. |
| 23 | Review whole change and cumulative feedback | This assessment includes independent counterexamples, complete supplied-list mapping, and cumulative-plan analysis. Local Stage 2 must preserve the full material result. ER-14. |


## Audit G — K1–K24 independent disposition

These are assessment results, not presiding Stage 2 dispositions. “Qualified” means the concern is real but its broadest suggested remedy or implication is not established.


| Known label | Independent assessment | Finding / qualification |
| --- | --- | --- |
| K1 | Confirmed, with heading-level refinement | ER-04. One next-H2 boundary excludes the entire procedural wrapper and its H3 steps. |
| K2 | Confirmed; independently expanded | ER-03–04. Semantic omission and unbound self-consistent packets are distinct. |
| K3 | Qualified concern confirmed | ER-04 / Audit B. Do not import all standards; supply the selector and exact triggered consumer responsibility. |
| K4 | Qualified concern confirmed | ER-04. Full skill text need not always be embedded; verified reference plus enforced-before-use retrieval can be the smaller boundary. |
| K5 | Confirmed | ER-08. Complete canonical capability-contract/permission/no-action meaning is not preserved by the paraphrase. |
| K6 | Confirmed | ER-08. Q/F/D and no-action branch need an explicit current relationship to action classification. |
| K7 | Confirmed | ER-04, ER-07, ER-11. Continuity and requalification procedure absent from selected bundle. |
| K8 | Confirmed | ER-04, ER-07–08. Definition fields do not supply lifecycle/authority admission procedure. |
| K9 | Confirmed with per-field qualification | ER-06 / Audit C. Workflow retention permitted; old wire compatibility not required. |
| K10 | Confirmed in projection; applicability remains bounded | ER-06. Already-obtained fields and diagnostic envelope dropped; not all should be included every time. |
| K11 | Confirmed | ER-05 / Audit D. Category-level mapping does not expose selectors, projection, validation and failure chain. |
| K12 | Confirmed | ER-05–06. Collector and projection are distinct functions. |
| K13 | Confirmed | ER-05. Strings are not resolved/validated against invoked exports. |
| K14 | Confirmed | ER-05. Metadata is largely descriptive; envelope checks are not per-fact enforcement. |
| K15 | Qualified | ER-05. Finite runtime applicability handlers are appropriate; separate unvalidated declarations/dispatch are the defect. |
| K16 | Partly implemented, not consistently complete | ER-07–08, ER-12. Real two-call/per-section mechanics exist; obsolete guidance and branch contracts remain. |
| K17 | Confirmed, independently expanded | ER-07. Prior state preserved, but missing decision/rationale not returned; unresolved authority can coexist with admitted declaration. |
| K18 | Confirmed with correct negative boundary retained | ER-08. OPERATE creates no development record, but validation/audit/schema contract incomplete. |
| K19 | Partly works; substantive gaps confirmed | ER-09–10. Persistent true works; CRLF/comments fail; disable semantics need explicit decision. Sibling config path is not a collision. |
| K20 | Confirmed limitation, not automatically an implementation defect | ER-12. Agent placement is an explicitly documented boundary. Burden/actual-client acceptance still required. |
| K21 | Confirmed evidence gap | ER-12 / Audit H. No hidden reasoning needed; public inputs, outputs and declared rationale suffice. |
| K22 | Confirmed and extended to full ledger | ER-13 / Audit E. Do not mislabel pending HA as already passed. |
| K23 | Concern supported; causal limits retained | ER-14 / Audit I. Narrow conclusions and shared assumptions explain the risk; reviewer psychology/model causation unknown. |
| K24 | Material cumulative reassessment needed; blanket lack-of-approval claim rejected | ER-14. Several plan corrections explicitly approved. Restore approved contracts; route genuinely new responsibilities/roadmap effects separately. |


## Audit H — Complete observable agent journey

The following is the minimum evidence account for the promised journey, not a request for a permanent transcript service. The owner message may be inspected in the authorized conversation rather than copied into audit storage. Declared rationale is an explicit input/output; hidden reasoning is excluded.


| Observable surface | Required evidence | Checkpoint assessment |
| --- | --- | --- |
| Owner message visible to agent | Exact current authorized input, and whether it is Question, Feedback or Direction. | Not observed in a final real-client run here; repository summaries are not the complete input. |
| Retrieval invocation | Actual command/arguments, target, supported adapter and source session revision. | Command path inspected; live supported adapter not run. |
| Complete retrieval response | Small schema-bearing response and complete file descriptor. | Descriptor code exists; recorded examples are not full final-journey proof. |
| Descriptor and exact packet file | Issued binding/revision, path, bytes, digest, section identities, marker; actual file content. | Self-integrity partly works; authoritative binding and semantic selection fail. ER-03–04. |
| Prior record / checkpoint candidate | Exact source, validity and limits; not automatically authoritative. | Core lookup exists; actual checkpoint invalid and codec lossy. ER-01–02. |
| Facts and sources | Each selected fact, source envelope, selector, failure state and freshness. | Audit D exposes projection/enforcement gaps. ER-05–06. |
| Canonical rules | Complete applicable units and exact lifecycle/standard consumer retrieval. | One incomplete Governance selection. ER-04. |
| Classification decision | Declared Q/F/D and action/no-action class with concise externally supplied reason. | Binary packet and OPERATE branch mismatch. ER-08. |
| Every section decision and rationale | One typed retain/replace/unresolved decision for each of five sections; reason for retained values. | Five labels and mechanical copy exist; validation and unresolved preservation incomplete. ER-07. |
| Submission input | One complete accepted input document, descriptor and source revision/context identity. | No complete followable packet example; schema/runtime disagreement. ER-03, ER-08, ER-12. |
| Submission output | Exact accepted revision or typed non-admitted result, recovery reference and rendering. | Success exists; unresolved/OPERATE/error outcomes incomplete. ER-07–10. |
| Accepted record | Exact stored frame/result/projection/observations/status and revision. | CAS exists; declarations/projections need consistency checks. ER-07, ER-11. |
| Rendered header | Explicit result identity and correct frame/currentness. | Mechanical render exists; replay may show historical observations. ER-11. |
| Agent visible response | Unaltered header placed at beginning of the actual assistant response, with truthful work. | Not host-enforced; final client evidence absent. ER-12. |
| Steering / reconfirmation | New consequential owner input triggers applicable reconsideration before reliance. | Required by instructions; full final journey not observed. |
| Unresolved outcome / permitted continuation | Exact missing decision preserved, no permission-bearing admission, prior state unchanged. | Generic rejection and declared-admission counterexample. ER-07. |
| Recovery and exact retry | Recover accepted revision without duplicate application; distinguish historical replay from current qualification. | Useful mechanism; currentness and failure reporting need correction. ER-10–11. |
| Rendered footer | Latest frame, fresh branch/HEAD/dirt, valid projection, actual return disposition. | Dirt and contradiction/freshness gaps. ER-11. |
| Control return | Visible footer and accurate next route; no implicit continued permission. | Final real-client observation still required. |
| Audit events across all steps | Opt-in correlated packet/revision/attempt events, including rejected, exit and partial-success cases; sanitized rationale only. | Incomplete and inconsistently activated. ER-09–10. |


## Audit I — Cumulative history and why bounded reviews were insufficient

The ancestry inspection found a linear chain of 22 commits after the supplied baseline. The first two establish/review the successor roadmap; their inclusion in the baseline range is not by itself change overreach. The table records chronology, not a claim that every intermediate implementation tree was executed.


| Commit prefix | Recorded purpose |
| --- | --- |
| ae5673a | Roadmap: develop CLI agent actions |
| f176e0 | Roadmap: stabilize review |
| b7a422c | Initiate confirmed-frame plan |
| 7c454af | Update confirmed review corrections |
| 29ee889 | Review second external plan assessment |
| 0828cc3 | Initial implementation |
| a5738fe | Disposition external delivery findings |
| fcd093e | Correct delivery findings |
| d0ffeb8 | Validate observations |
| f9c3313 | Finalize correction review |
| 4c3f3d8 | Recover legacy sessions |
| 609937d | Review legacy recovery correction |
| 5a77962 | Simplify agent journey plan |
| 43388a8 | Review packet recovery |
| f70f73c | Make packet recovery explicit |
| 16df7a4 | Stabilize corrected plan |
| 20ac1f1 | Close frame recovery gaps |
| e98d2cc | Execute frame correction |
| 6afd24f | Add audit failures |
| ec71000 | Correct agent journey plan |
| 20716f8 | Execute mechanical confirmation changes |
| fc82e92 | Bind fact selection to catalog |


The progression supports three specific observations. First, approval and stability conclusions were superseded by later owner corrections; an older conclusion cannot be used without checking its surviving basis. Second, a successful review of one repair—such as legacy-session recovery or selected fact IDs—does not establish an unchanged contract for packet content, schema admission, private-file effects, and the complete user journey. Third, the current evidence repeatedly reuses tests whose expected output follows the implementation's own selected section or schema file existence, so those tests cannot discover the omitted requirement.

The correct response is not an arbitrary rule that every edit requires every test or a fresh full review. It is the existing invalidation rule: inspect shared assumptions and direct effects, and use whole-target coverage when cumulative corrections invalidate the old target boundary. Preserve independent evidence that truly remains applicable. Do not infer model quality, author intent, or private reviewer reasoning from the commit count.

## Areas reviewed without a demonstrated defect in the stated narrow claim

- **Repository identity:** The requested branch ref and checkpoint matched in the read-only inspection; comparison identified the stated baseline and ancestry. No publication was performed.
- **Scope boundary:** Roadmap Item 1 remains one explicit confirmation action; the inspected code did not implement later roadmap actions, a service/daemon, generalized workflow engine, or a Pi adapter.
- **Core session safeguards:** User/repository/worktree/thread/agent binding, restricted session paths, revision checking, and compare-and-swap machinery are real implementation—not merely prose. This does not extend a clean result to packet/audit writers or every crash-recovery case.
- **Data partitions:** Authority owns the sequence; compatibility checks sequence agreement; session status is a separate record partition; relationships distinguish unknown, absent, and qualified. These are sound structural choices, subject to the consistency defects above.
- **Retention mechanics:** Five distinct core-section decisions are checked, and retained values are copied mechanically rather than retyped. This does not establish the truth of a reason or repair unresolved behavior.
- **Transport positive control:** Changing the descriptor's byte count is rejected. File output and SHA-256/marker checks are implemented; semantic completeness and authoritative binding are separate questions.
- **Rendering boundary:** Documentation does acknowledge that the agent places the generated header/footer; there is no basis to call host-enforced placement delivered.
- **Distribution at source level:** The distribution pattern includes `.openspec-kit/`, the affected `osgk-*` skills and launchers. The new runtime falls within it, while project snapshots/audit state do not. The release test checks both launchers route to the same Node dispatcher. No specific omitted payload file was established; installation execution remains unverified.
- **Acceptance boundary:** Formal Human Acceptance is explicitly pending. The inspected completion skill retains independent review, explicit owner acceptance, and guarded archive/integration requirements.

Each positive observation supports only its stated claim, not a pass for the entire subsystem.

## Smallest complete correction and proof sequence — advisory only

1. **Reconcile the operating contract.** Keep the same Item 1 outcome and approved development adapter. Establish the canonical instruction unit, classification/no-action/OPERATE boundary, unresolved result, actual schema enforcement, exact packet identity, and audit/privacy/failure semantics. Separate new owner decisions from already-required implementation repairs. Explain the before/after effect of each material correction.
2. **Repair deterministic invariants together.** Fix YAML round trips and exact snapshot validation; bind submission to issued packet content; align runtime/schema validation; enforce declaration consistency; use the shared safe filesystem boundary; preserve facts and typed diagnostics; correct historical/current rendering and audit outcomes. A bounded static registry is sufficient; dynamic configuration execution is unnecessary.
3. **Update consumers and proof against independent expectations.** Replace stale operational guidance, reconcile the 17-field migration and current fact paths, and add the reproduced counterexamples to the existing focused test group. Use the project's own inventory to select broader tests for actual shared risks; do not create another conformance framework.
4. **Observe the supported journey, then return to review.** Start from the owner-visible request in the real supported client. Cover unchanged retention, steering, unresolved input, no-action/OPERATE, checkpointing, failed/truncated result recovery, and current control return. Preserve allowed visible evidence only. Review all changed interactions before the owner performs Human Acceptance. Production readiness remains outside the unqualified development slice.

Stage 2 decides and records the actual route and authority. Where approved plan meaning is materially inaccurate, the existing Change Update → Plan Review → Execute → originating Change Review sequence applies; a directly within-plan implementation correction may use its narrower existing route. Roadmap Develop is necessary only for a real strategic/item-boundary/dependency effect, not merely because several bugs need fixing.

## Reproduction and evidence files

`probes.mjs` imports only the included exact source copies and Node built-ins. Run it from the extracted evidence directory with `node probes.mjs` on a POSIX host. It creates a unique temporary fixture tree, removes it in `finally`, and overwrites only its adjacent `probe-results.json`. It does not run a repository checkout or issue network requests. The probe intentionally exercises symlinks and is not Windows-qualified. `source-verification.json` records each Git blob ID, calculated ID, SHA-256, and byte length; verify those before relying on the source copies.

The reproduction is diagnostic evidence of bounded defects, not a new maintained product test suite. Integrate the smallest faithful cases into the existing project tests through authorized work.


| Probe | Observed result |
| --- | --- |
| P01 | valid empty-array snapshot round trip — {"equal": false, "scope_after": {}, "sequence_after": {}, "relationships_after": {}, "rejection": "authority-scope-invalid"} |
| P02 | unbound non-action packet outside runtime directory — {"accepted": true} |
| C01 | descriptor byte tampering — {"rejected": "packet-integrity-mismatch"} |
| P03 | persistent audit parsing and precedence — {"plain_project_setting_enabled": true, "env_zero_disables": false, "crlf_enabled": false, "inline_comment_enabled": false} |
| P04 | symlink containment — {"packet_outside_boundary": true, "audit_outside_boundary": true, "snapshot_outside_project": true} |
| P05 | admitted action with unresolved authority labeled inherited — {"validator_accepts": true} |
| P06 | snapshot unknown field rejection — {"validator_accepts": true} |
| P07 | malformed semantic identifiers — {"validator_accepts": true} |
| P08 | exact committed snapshot through exact checkpoint validator — {"blob": "943c7cca248cd6ed9f6597aa4bbc52b0f8762905", "result": "authority-invalid"} |
| P09 | quoted colon-bearing string round trip — {"input": {"provenance": ["owner: approved"]}, "output": {"provenance": [{"\"owner": "approved\""}]}} |


## Source map

All source paths below resolve in `Domestic0641/openspec-governance-kit` at the exact checkpoint in Provenance, except the two explicitly identified baseline sources. Symbols and sections cited in the findings identify the review-relevant passages. The attached six source files carry independent Git-blob verification. Other source evidence was inspected through the read-only GitHub connector; no local full checkout is implied.


| Evidence area | Source locator |
| --- | --- |
| Authority and method | AGENTS.md; .openspec-kit/standards/operations-and-handoffs.md; .agents/skills/osgk-change-review/SKILL.md; .agents/skills/openspec-verify-change/SKILL.md; .openspec-kit/docs/templates/external-governed-work-packet.md |
| Canonical instruction comparison | .openspec-kit/GOVERNANCE.md at the baseline and checkpoint; .openspec-kit/templates/agents-block.md |
| Roadmap | roadmaps/cli-agent-actions/roadmap.md; architecture-brief.md; review.md; recorded ancestry and changed-file comparison |
| Complete central plan | openspec/changes/confirm-governed-frame/proposal.md; design.md; tasks.md; specs/agent-action-runtime/spec.md; specs/governance-action-qualification/spec.md; specs/governed-work/spec.md |
| Lifecycle evidence | openspec/changes/confirm-governed-frame/plan-review.md; findings.md; evidence.md; .osgk/governed-frame.yaml |
| Definitions | .openspec-kit/config/agent-actions/governance.confirm-frame.yaml; rules.yaml; facts.yaml; schemas/{judgment,authority,governed-frame,record,confirmation-result,compatibility,observation,relationship,validity,session-status}.schema.json |
| Runtime | .openspec-kit/bin/governance-confirm-frame.mjs; bin/osgk.mjs; lib/agent-action-runtime/{action,contracts,facts,packet,render,session,snapshot,yaml}.mjs; lib/governance-qualification/suppliers.mjs |
| Former facts | .openspec-kit/config/governance-qualification/rules.json at baseline 99d7a8eb0a65c8ca216e3aa3f071a859024b3ed1 |
| Skills / consumers | .agents/skills/osgk-{change-initiate,change-update,change-execute,change-review,change-complete,plan-review,same-context-rewrite}/SKILL.md; bounded peripheral excerpts as disclosed |
| Standards | .openspec-kit/standards/{architecture-and-design,change-boundaries,coding,documentation,documentation-map,testing-and-evidence,review-and-response,isolated-agent-profiles,operations-and-handoffs,planning-and-exploration,research-and-decisions,roadmaps}.md; bounded peripheral excerpts as disclosed |
| Guides / distribution | .openspec-kit/docs/agent-action-runtime.md; docs/generated/agent-action-facts.md; docs/install-or-upgrade.md; docs/openspec-integration.md; .openspec-kit/distribution.txt |
| Inspected test sources | tests/agent-action-runtime.test.mjs; tests/governance-fact-catalog.test.mjs; tests/documentation-target-review.test.mjs; tests/osgk-release-bundle.test.mjs; tests/roadmap-organization.test.mjs |
| Independent diagnostics | probes.mjs; probe-results.json; source-verification.json; source/*.mjs; source/governed-frame.yaml |



---

**Control return:** Advisory findings returned to the owner and presiding governed agent. Local applicability, source preservation, Stage 2 disposition, correction authority, review stability, Human Acceptance, completion, and roadmap effects remain with their existing owners.

**Reviewed branch:** `change/confirm-governed-frame` · **Checkpoint:** `fc82e9226b77ab42ad789bb0a252b5f162fe8d28` · **Authority:** read-only advisory.
