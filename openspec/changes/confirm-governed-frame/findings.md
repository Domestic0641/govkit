# Delivery findings

## Task 24 automatic Change Review — bounded Stage 1 and Stage 2 return, 2026-09-26

**Preflight.** Automatic entry followed Execute delivery
`42ad2fa708aa0fb978cf79fb1146e4cc81ee198c` against the stable PRF6C
reviewed plan at `4dde24738464947f7e8a8a62adc5892310841825` and the
originating CRB3 session-evidence review. The registered canonical non-primary
worktree is clean at the delivery tip; actual startup cwd and
`PASEO_AGENT_CWD` match. OpenSpec 1.8.0 and Doctor are healthy, Status reports
complete planning, Apply reports 165/165, strict validation passes, and the
committed v1 snapshot blob matches the worktree. Roadmap Item 1 remains
Active with only its next-action pointer advanced to Change Review. No
unrelated checkout work overlaps the reviewed paths.

**Scope and mode.** The frozen delivery packet is Tasks 24.1–24.9; 27
changed paths cover the runtime loader/dispatcher/CLI, two stage procedures,
the route and checkpoint guidance, generated and real-client evidence slots,
tests, task record, snapshot, and the one roadmap pointer. The prior review
baseline already challenged the session mechanism and named these CRB3/PRF6C
corrections. The v3 frame, v1 snapshot envelope, private session/CAS model,
accepted specs, and Human Acceptance boundary remain stable. Changed
instruction selection, first-session binding, options/fixes, snapshot entry,
and dependent proof are re-opened. The scope is **bounded**: effects and
dependencies are known and earlier proof is reusable only where its
assumptions hold. Shared runtime effects merit **Deep** challenge, but
automatic bounded Change Review keeps Stage 1 in the presiding context. No
isolated reviewer was dispatched. The generated 10,886-byte Stage 2 and
6,709-byte Stage 1 measurements are fixture evidence; real client use and
HA1–HA3 remain pending.

### Review Finding CR24-01 — public failure fixes do not match the stable plan

The ADDED `agent-action-runtime` requirement “Every failure states its fix”
requires action-owned fixes for agent-facing codes. A general coded or
uncoded failure must tell the agent to report it and stop rather than retry
blindly or relax file protection. The delivered YAML lacks the required
`judgment-schema-invalid` and `inheritance-decision-invalid` fixes, missing
value and stale-session fixes, and request-integrity fixes. An unreadable
judgment file becomes `internal-error`; a missing linked rule section also
falls to `internal-error`. The current general fix tells the agent to run
`retrieve` again and omits the stop/protection rule. The stage pointer and
Stage 1 saved-file heading also do not fully state the reviewed CRB3-D7
instructions. Current tests prove that a fix field exists, not that these
specific failures give the promised next action. This is a blocking
implementation and proof defect within Tasks 24.1 and 24.6; it changes no
accepted plan meaning.

**Exact correction.** Complete the action-owned fix table from amended
CRB3-D7/PRF6C-04, including malformed/schema input, missing option values,
unreadable files, request/session currentness, route source, snapshot absence,
and general coded/uncoded fallback. Preserve original codes where the plan
names them; print a concrete fix on every public failure. Make the general
fallback say to report the code and stop without blind retry, session
deletion, or loosened permissions. Show the candidate and exact submit
command in the Stage 2 pointer, and place the saved Stage 1 path at the
beginning of its public result. Add public failure and success-output checks
for those cases. Repeat focused runtime, source-reference, V16, generated
instruction measurements if visible text changes, strict OpenSpec, and
whitespace checks; preserve unchanged snapshot, session-CAS, and roadmap
proof. Close only when each named code and fallback follows the stable plan.

### Review Finding CR24-02 — one route list and action-owned options are incomplete

Governance §8 now has the Entry routes table but still repeats eight skill
routes in the list immediately below it. That conflicts with Task 24.7's
single-route-list result. In the shared `dispatchAction`, the obsolete
`--owner-override` and `--substantial-communication` names, plus `--safety`,
remain hard-coded. Task 24.2 requires the action definition to own those
options and fixes without a confirmation-specific dispatcher branch. Root
`AGENTS.md` also omits the reviewed Windows launcher note and the instruction
to place the returned header unchanged. These are blocking instruction and
shared-boundary implementation defects within the stable plan.

**Exact correction.** Remove the duplicate Governance skill list while
keeping the receiving-skill gate and direct-work instructions. Put retired
option identities and their failure codes in the action's readable definition
and let the shared dispatcher apply that table generically. Keep snapshot's
effect restricted to its declared operation. Align root and template entry
blocks with the reviewed D8 wording, including the Windows launcher and
verbatim header. Recheck table routing, the disposable second action, managed
block parity, installed documentation links, distribution, affected runtime
tests, strict OpenSpec, and whitespace. Preserve the v3 frame, session
adapter, accepted specs, roadmap meaning, and other Task 24 evidence.

**Stage 2 disposition and return.** Both findings are accepted as
implementation-only corrections. The original owner Execute direction and
stable Task 24 plan cover them. There is no protected-plan or roadmap-layer
effect and no new owner choice. Preserve delivery checkpoint `42ad2fa7` and
return these two bounded packets to Change Execute for a linked successor;
then enter this originating Change Review Preflight automatically. Do not
declare HA readiness, restore normal confirmation reliance, archive, push,
publish, or close the external Issue.

## CRB3 correction handoff after reviewed roadmap adoption — 2026-09-26

The owner directed this branch to adopt the reviewed `cli-agent-actions`
roadmap from `main`, then continue Issue #82 through Change Update. Commit
`eb95fc3e` copied the active roadmap collection from reviewed `main`
checkpoint `48544a89`. After `main` completed reviewed Addendum A1 at
`89ceec8b`, commit `43031e56` copied its four changed roadmap files. The
collection now matches `main` byte for byte. The earlier R-U1
deferral below is the historical stop that preceded this direction. The
roadmap work was completed and reviewed on `main` before this branch adopted
it. Item 1 remains Active, Items 2–4 remain Proposed, and no roadmap meaning
was authored in this Change Update.

The exact plan correction is CRB3-01–08 and U1–U4 as dispositioned below,
with the owner's minimum-sufficiency decisions in the [local advisory
support](evidence/crb3-advisory-return.md). Before correction, the plan
promised an argument-free new-session path without binding an existing change
candidate and did not specify the shared reference, route, CLI-fix, or public
snapshot contracts. After correction, Item 1 includes those shared
conventions and V13–V18 proof while retaining the v3 frame, v1 envelope,
request safety, wrapper checkpoint ownership, and HA1–HA3. The reviewed
roadmap supersedes the advisor's earlier ownership table: target enrichment,
Mode removal, and the direct-work rule belong to a separate change after
Item 1 Human Acceptance; Item 2 evaluates fact expansion with a retrievable
menu and submission re-verification, catalog search, rule fetching, snapshot
verification, generalized packet code, and the authoring guide only on
demonstrated need. Improvement-branch candidates, active-roadmap listing,
and route checks by target kind also belong to the separate change;
the lower-reasoning-agent Plan Review task check remains a conditional horizon
candidate outside this sequence.
This plan change does not grant execution or a canary dispatch.

The current owner request supplies the Change Update and return-to-Plan-Review
sequence after the exact #82 Stage 2 result. Proposal, design, two existing
delta files, and Task 24 are the authorized protected-plan surfaces. Existing
findings/evidence and the root frame snapshot record the correction and its
checkpoint. Plan Review must decide stability before Execute; corrected
delivery returns to the originating Change Review, and Human Acceptance
remains the owner's separate decision.

## CRB3 session evidence review — Issue #82 receipt and Stage 2

**Receipt and authority (2026-09-26).** The owner directed Change Review to receive the full external return in [Issue #82](https://github.com/Domestic0641/openspec-governance-kit/issues/82), record the R-U1 deferrals, and stop before Roadmap Develop. The Issue body names this change, the `c672295b` inspected delivery, and the first comment as the complete packet. The exhaustive one-page read found exactly one comment, ID `5842457115`, by `Domestic0641`, created and updated `2026-09-26T02:41:39Z`; the Issue reports one comment. A fresh read immediately before this disposition found the same ID, timestamp, order, and 64,845-character body. The [complete attributed packet](evidence/crb3-advisory-return.md) preserves findings CRB3-01–08, the listed owner-discussion decisions, design H, proof I, host checks J, plan realization K, drafts D1–D10, and deferral table M. Its advice grants no review, correction, roadmap, acceptance, publication, or Issue-closure authority.

**Applicability.** The registered, non-primary Paseo worktree, startup directory, and `PASEO_AGENT_CWD` identify `change/confirm-governed-frame` at clean `c672295b`, also the local tracking ref. The earlier transcript checkpoint `993f7c2b` is an ancestor. OpenSpec 1.8.0 Doctor is healthy; Status has a complete `spec-driven` plan and Apply reports 156/156 tasks complete. This is human-entered, context-integrated Stage 2 after the advisor's bounded Stage 1, with review scope limited to the session evidence, the delivered mechanism it exercises, and dependent proof. The existing CRB2 results remain bounded by their prior evidence.

**Stage 2 disposition.** Accept CRB3-01, -02, -03, -05, and -07 as blocking plan or design corrections for the current Item 1 result; accept CRB3-04 and -06 as delivery and documentation defects to correct with that plan; accept CRB3-08 as a current proof gap. The transcript shows repeated target binding, an unusable bare launcher, stdin and help failures, a snapshot mistake, header drift, and instruction truncation. Local source and CLI checks reproduced the missing `snapshot` operation, failing `submit --help`, `--judgment -` returning `ENOENT`, the open route resolver, and the existing conditional-rule tests. These findings prevent a truthful HA1 and reliability claim now. The packet's affected and preserved surfaces, exact remedies, draft text, tests V13–V18, and revisit conditions are retained in the change-local support file. No delivery or plan file was corrected during this review.

**Local decisions on U1–U4.** Carry U1's single Operations `snapshot` command sentence as checkpoint mechanics in the proposed plan; checkpoint policy remains unchanged. Carry U2 by omitting the unreferenced clear-communication rule from confirmation output while keeping the rule in `AGENTS.md`. Carry U3's post-cutoff push and handoff deviation only into the voluntary-invocation evidence; it is not an additional code defect. Carry U4's instruction sizes as measurements against the recorded baseline, never as a reason to cut required text. These are review dispositions for later plan review, not permission to edit protected artifacts here.

**Owner decisions and limits.** The packet attributes OD19–OD23 to the owner's external discussion: the minimum shared foundation stays in Item 1; additive features wait for their first useful second action; Mode removal and Direct work belong to a separate small change; three current duplications are consolidated; a companion roadmap packet exists. The correction keeps the v3 target-and-authority frame, v1 snapshot envelope, request binding and retry safeguards, wrapper checkpoint ownership, and unchanged accepted requirements. The advisor corrected its earlier claim that Mode had no accepted definition. Change Update must test the packet's protected plan edits and D10 deltas through Plan Review before Execute can change delivery. The advisory packet itself does not certify those gates or HA1–HA3.

**Roadmap impact and R-U1 deferral.** The accepted minimum shifts several proposed features from Item 1 to Item 2 or later wrapper migration, so there is a roadmap-layer effect. The owner chose the default branch, `main`, for that roadmap work, overriding the companion Issue #83 packet's recommended change-branch placement. This review records the divergence and defers Roadmap Develop; it makes no present roadmap-fit claim and no roadmap lifecycle effect. Issue #83 is the advisory source for a future, separately admitted Roadmap Develop on `main`. Deferred candidates are target kinds and optional target, frame v4/state categories, active-roadmap and improvement candidates, `expand`, `rules show`, `verify-snapshot`, generalized packet code, and the full authoring guide (Item 2 or conditional horizon); computed route eligibility, structured review/acceptance records, enforcement hook, transcript replay, per-step model choice, and skill-step serving remain conditional horizon work. Repeated skill input and declaration boilerplate belongs to Items 3–4 wrapper migration. Mode removal and Direct work are a separate change. These deferrals grant no active implementation scope. This Change Review stops before Roadmap Develop, Change Update, Execute, Human Acceptance, completion, and Issue closure.

## Feedback Item 2 — ordered session transcripts for external inspection

**Source and assessment (2026-09-25):** The owner asks for committed, sanitized, otherwise intact transcripts of this Codex session and the preceding session, including every tool call and returned output in recorded order, plus a prepared external reviewer handoff. The existing HA journey contains only a short observed command sequence, so it does not meet this evidence request. Raw Codex rollout files are available for both sessions. The previous rollout is complete; the current rollout is live and can be frozen through the owner's evidence-packet request. The source records 120 matched call/output pairs in the previous session and nine in the current prefix. This is an addition to the planned HA and Change Review evidence surface, not a new behavior contract or Human Acceptance result.

**Disposition and route:** Accept as a bounded local evidence correction. Change Execute may add two ordered sanitized transcript files, the current session's supplied screenshot, and a small manifest/readme under this change's existing `evidence/` directory. Preserve the recorded user/assistant messages, `functions.exec` call inputs and returned outputs, timestamps, ordinals, and call IDs in source order. Exclude system/developer instructions, encrypted reasoning, usage/event telemetry, and unpublished post-cutoff work, with those exclusions explicit. Replace local paths and private session UUIDs consistently; replace any discovered credential value without omitting the surrounding call or output. Retain source-prefix hashes and redacted-file hashes, exact counts, pair checks, the current cutoff, and the limits of nested parallel-call ordering and upstream output truncation. Do not present the packet as proof of voluntary invocation reliability or HA1–HA3. Prepare a read-only external reviewer handoff for the committed evidence, without pushing, publishing, or sending it. Return to this Change Review for a bounded fidelity and privacy recheck; do not change runtime, plan, roadmap, acceptance, restoration, archive, or publication state.

**Bounded return:** Execute committed the transcript packet at `993f7c2b92c49d1b3b6cb7762ff9b0adf0f51a15`. Change Review compared the manifest with the compressed records: 120/120 and 41/41 call/output pairs, strictly increasing source ordinals, correct first/last bounds, exact compressed-file hashes, and the unchanged 736,005-byte current-session image hash. The export retains the actual failed calls and their outputs, including the recent snapshot-envelope error. The secret-pattern and raw-path scan passed for the frozen text; it cannot certify absence of every possible secret. New packet links resolve. Original tool truncation, nested parallel ordering, excluded private records, and the live-session cutoff are stated in the packet. Feedback Item 2 is resolved as an evidence-delivery request under those bounds. It does not resolve CLI usability, voluntary-invocation reliability, HA1–HA3, or normal confirmation restoration. The external reviewer handoff is prepared in `evidence.md` and has not been sent or published.

## Feedback Item 1 — HA journey output boundaries and observed calls

**Source and assessment (2026-09-25):** The owner reports that the long `evidence/ha-agent-journey.md` obscures where CLI output starts and ends and asks to include the agent's command invocation, judgment submission, and what it saw after each. This is direct human feedback to Change Review Stage 2, not an external Stage 1 finding or Human Acceptance decision. Local inspection confirms 1,307 lines, two generations of full instructions, a repeated section number, and a three-backtick outer Markdown block containing nested three-backtick CLI examples. The content is otherwise accepted by the owner. The defect affects readability of the planned HA inspection surface, so deferral would leave the current acceptance material hard to use.

**Disposition and route:** Accept as one blocking `local correction` within the reviewed Documentation Plan and Task 23.11's generated-journey obligation. No protected plan, schema, runtime, roadmap, permission, or acceptance meaning changes. Change Execute may revise only the existing journey and its directly owned evidence, plus a bounded current observed-output support file if needed to avoid duplicating the long packet. Put a short reader path and call/response timeline first; use explicit start/end labels and collapsible full outputs; repair Markdown fences and section order; preserve the complete historical and current generated instruction text and provenance. Add the actual Codex-through-Paseo tool calls from this turn: retrieval, complete packet read, judgment submission, and visible results, with private paths and session IDs redacted. Label this one observed sequence separately from script-generated judgments and from HA1–HA3. Do not invent missing tool calls, claim repeated voluntary invocation, or turn an example into authority. Verify renderable Markdown, source-to-redacted-output fidelity, links, and strict OpenSpec; return to this Change Review for a bounded documentation recheck. Current owner direction authorizes this exact document correction and return, subject to Execute's placement and scope gate.

**Execute return:** The journey now leads with the observed agent's retrieve/read/submit sequence and links the complete redacted read output. Current script-generated instructions appear next; historical generated instructions remain intact below. Four long generated instruction bodies match the pre-edit text exactly after presentation-fence removal. The five long outputs (four generated, one observed read) are collapsed with explicit boundaries. The repeated current-section number and nested-fence rendering defect are removed. The current observed tool sequence remains one diagnostic observation and does not decide HA1–HA3. Change Review must inspect the rendered owner path and links before marking this feedback resolved.

**Bounded Change Review return:** Preflight fixed clean documentation delivery `addb31cb2d7213e24ebc476e885754eb74343eef` in the registered Paseo worktree; OpenSpec 1.8.0 is healthy and Apply remains 156/156. Direct inspection and CommonMark parsing show the call sequence first, current examples second, historical journey third, five balanced collapsible outputs, explicit output boundaries, and no nested instruction heading escaping its output fence. The observed-output file matches the private instruction the agent read after only declared redactions; four generated instruction bodies match the prior committed text. Link checks passed 2/2, strict OpenSpec validation and `git diff --check` passed, and no runtime or plan file changed. Stage 2 marks the structural correction resolved under these checks. The owner has not yet judged readability or HA1–HA3, and one observed invocation does not establish ongoing voluntary use. The earlier CRB2 technical review result remains stable; normal frame restoration, completion, archive, and publication stay pending.


## Originating Change Review bounded return — 2026-09-25

Preflight fixed complete delivery `c3a10f5d9669f172ed395d4456d767cad91b98b8` (tree `14a756a6e24291915fb72b4a6bf50e66d45c8976`) against stable reviewed-plan checkpoint `ba43c7a7` and first reviewed delivery `b2a6d48b`. Entry is automatic from Execute. The clean registered canonical change worktree and actual Paseo session placement match; OpenSpec 1.8.0 Preflight is healthy, Status is complete, Apply reports 156/156, and strict validation passes. Coverage is bounded to the three accepted corrections, the nested snapshot plan reconciliation, and dependent evidence. Earlier advisory reasoning is reused at its stated limits; no concrete applicability contradiction requires repeating external Stage 1.

**CRB2-01 — resolved under tested mechanical conditions.** Source inspection confirms that a non-null resolved target is compared with the submitted qualified frame before route resolution and CAS; a mismatched target refuses without revision. The public test covers A/B refusal, fresh B qualification for a generic fixture, and unbound selection of an existing OpenSpec change requiring a target-bound request. Existing retarget tests preserve argument-free continuation and legitimate target changes. The risk of certifying A's facts for B is closed at the request-to-record boundary. The tests do not demonstrate model choice or every unavailable-fact variant; target-fact collection retains its existing typed-failure semantics. No plan, roadmap, schema, or wrapper authority change occurred.

**CRB2-02 — resolved under tested mechanical conditions.** The source template now validates only its own anchors; inserted `{{submission}}` is not rescanned. The context reader accepts a matching emitted backtick run rather than assuming three backticks, then keeps the parsed context hash and exact request checks. Public tests pass a grant with both literal anchor syntax and a triple-backtick example through acceptance, inheritance, requalification, and subsequent qualification; source-anchor negative checks and existing tamper/foreign/changed-byte refusals remain. The excerpt probes remain narrow historical diagnostics, superseded for these cases by current public-path evidence. No second template engine or packet store was introduced.

**CRB2-03 — resolved under tested mechanical conditions.** Stage 1's rendered and structured commands and Stage 2's printed command derive the existing nondefault applicability selections from one finite formatter. Public tests cover each option's applicable/inapplicable values, combined selections, and omission refusal. The default command remains short; a changed context still refuses. This completes the supported printed-command path without moving procedure ownership from the two Markdown stage sources.

The clean-source integration run against `998b18c0`, preserved in `evidence/crb2-integration.tap.gz`, passed 147/148 with the sole native Windows case skipped on Linux. The successor `c3a10f5d` changes evidence records only; it does not invalidate that code-basis result. Focused runtime 26/26, fast 17/17, current generated journey, strict OpenSpec, catalog check and whitespace checks support the affected AE1/AE2 paths. AE3 now truthfully names the nested v1-envelope/v3-frame representation and existing exact blob/round-trip evidence; no flat-v3 claim remains in the current plan. AE4/AE5 and unrelated prior claims remain reusable within their recorded conditions. The changed deltas were not edited, `skip_specs` remains absent, and prior accepted-scenario/archive-applicability evidence remains applicable to those unchanged deltas.

**Review disposition:** the three accepted findings are mechanically resolved in this bounded return, with no new blocking implementation or plan finding in the changed surfaces. Technical review is stable within tested conditions. The current generated instructions remain script-supplied examples. A real Codex-through-Paseo observation of useful voluntary invocation and HA1–HA3 are still pending; this review does not declare acceptance readiness, normal confirmed-frame restoration, completion, archive, or publication. Keep roadmap Item 1 Active with its Change Review pointer until those separate gates are satisfied.


## CRB2 Execute return for bounded Change Review — 2026-09-25

Execute implemented the three accepted local correction packets against the stable reviewed snapshot plan at `ba43c7a7`: CRB2-01 target/request comparison before accepted state changes; CRB2-02 opaque inserted text and matching context delimiter; CRB2-03 complete generated commands for the two existing conditional options. Affected code, procedure, runtime guide, public tests and current generated journey appendix are named in delivery commit `998b18c0`. The focused 26/26 public runtime run and the 17/17 fast run passed. A clean-source 148-test integration run against `998b18c0` then passed 147, failed zero, and skipped one Linux-inapplicable native Windows test; the full TAP and exact command are in `evidence.md`. Strict OpenSpec, generated catalog and whitespace checks passed. The current journey remains script-generated, not real-client or HA evidence. Change Review must independently inspect the delivery and decide each finding's resolution. No Execute finding is self-closed here.


## Bounded Plan Review of owner-approved snapshot correction — 2026-09-25

Automatic return from Change Update assessed plan checkpoint `8894bb47855a50cf6140d0a0232476a9f92feb62` against Review checkpoint `d08157acd792b5182e1fdacb1977594fa26fe1db`. Preflight verified the clean registered change worktree and Paseo session, healthy OpenSpec 1.8.0, complete schema-reported proposal/specs/design/tasks, 156/156 nested tasks, and strict validity. Coverage is bounded to the current proposal AE3, design snapshot paragraph and Documentation Plan row, Task 23.8, and dependent evidence; rigor is Verification in this presiding context. No delta specification changed. `skip_specs` remains absent; the original accepted behavior change and three schema-reported deltas still require it. Roadmap Item 1 remains Active with the same objective, dependency order, and change-review pointer.

Stage 1 compared the actual edited text with the owner-approved before/after decision. The new AE3 names round-trip of the v1 outer snapshot envelope carrying the exact v3 frame; design and task match that representation and preserve wrapper checkpoint ownership, old committed bytes, and the no-history/no-authority limits. The Documentation Plan now requires operators to receive that version distinction, and its proof cell requires nested round-trip and exact blob validation. No new production feature, migration, scenario change, or test apparatus is introduced. The less extensive option of changing AE3 alone would leave contradictory design/task guidance, so the four edited planning locations are proportionate. Current code and committed snapshots actually use the named nested format. The separate CRB2-01 through CRB2-03 correction remains detailed in the preceding Stage 2 record; this plan review does not mark those defects resolved.

Stage 2 finds the bounded plan correction stable, with no new item requiring disposition. AE3 is now a truthful planned claim but needs delivery evidence to support it. AE1/AE2 and affected V cases remain reopened by CRB2-01 through CRB2-03. AE4/AE5 and unrelated prior proof remain reusable only within their recorded conditions. HA1–HA3 and the real client journey remain pending. The owner approved the exact Update → Plan Review → bounded Execute → originating Change Review sequence, subject to each gate; this stable plan supplies no independent implementation or acceptance authority. Execute must implement the three existing local correction packets and return their actual proof and limitations for bounded Change Review.


## External CRB2 Stage 1 received; Change Review Stage 2 — 2026-09-25

**Source and scope.** The owner supplied `OSGK_Confirm_Governed_Frame_Change_Review_b2a6d48b.zip` as the complete owner-operated External Advisory Change Review Stage 1 return. Its controlling Markdown packet inspected delivery `b2a6d48b77a38502cb569314b8b8bb6a9c165537` against reviewed plan `59ae227f44fa443e3891383efec6c0576fee41a2`; the included exact-excerpt probes support only CRB2-02's two text mechanisms. This is prior advisory work, not a local Stage 1 rerun or authority. The current clean, registered `change/confirm-governed-frame` Paseo worktree is at that exact delivery. OpenSpec 1.8.0 Preflight is healthy, Status reports the complete plan, and Apply reports 156/156 tasks. Current source still contains all three named failure paths. Coverage is the delivered target and the packet's bounded dependent surfaces. The known reliable pre-delivery governance source is the reviewed plan checkpoint; the candidate confirmation implementation does not approve itself.

**Stage 2 architecture and authority.** Accept the packet's settled target-and-authority frame, transient route, wrapper-owned admission/effects/checkpoints, finite generic runtime, consolidated stage sources, direct qualified-source recovery, and voluntary invocation. No hook, status field, new store, classifier, or lifecycle engine follows from these findings. The current owner authorized Stage 2 and the correction route subject to its gates, while reserving HA1–HA3, real Codex-through-Paseo usability and voluntary-invocation observation, normal confirmation restoration, completion, archive, and publication. The three findings are blocking now because they respectively permit wrong target/evidence association, reject valid authority/fact text or an unchanged issued packet, and print commands that cannot reproduce nondefault issued context. They do not change the roadmap layer or accepted architectural outcome.

### Review Finding CRB2-01 — bound target and submitted frame can differ

**Source and assessment:** external Stage 1 at `b2a6d48b`; accepted, `local correction`, unresolved. `runCore` selects a target and collects its facts before Stage 2. Submission validates the frame schema, then stores `judgment.frame` without comparing its target identity with the non-null request-bound target. Existing hint-conflict tests do not submit a mismatched frame. This is an incorrect target/evidence certification risk, not evidence of a wrong-target downstream mutation.

**Execute realization:** In `.openspec-kit/bin/governance-confirm-frame.mjs`, compare a new qualified frame's target with the issued request's resolved non-null target before route resolution and CAS. Refuse a mismatch without changing the accepted session and direct the agent to request evidence for the intended target. Preserve argument-free ordinary continuation, optional hints as evidence selection, generic null-target bootstrap, full-frame result, retry integrity, and wrapper permission. If an unbound first request lacks facts required by a newly determined specific target, obtain a target-bound request before acceptance. Update the existing Stage 2 fresh-request instruction and runtime guide; use the packet's CRB2-D1 wording as the draft, not as already delivered text.

**Proof and completion:** Existing public handler fixtures cover matching A, hint A/frame B refusal with unchanged revision, accepted A/requalified B without stale A facts, fresh B success, generic bootstrap, truthful missing B facts, and changed-target retry refusal. Reopen only AE1/AE2 and V2/V3/V5 dependencies plus directly changed tests/docs; preserve independent binding/CAS and architecture proof. Complete when accepted identity agrees with evidence for that qualification without ordinary target-entry burden.

### Review Finding CRB2-02 — legal literal text is reinterpreted

**Source and assessment:** external Stage 1 at `b2a6d48b`; accepted, `local correction`, unresolved. The exact-excerpt diagnostic demonstrates that `resolveInstructionTemplate` rejects inserted `{{submission}}` text after substitution, and that `fenced` emits four backticks for a triple-backtick value while the context reader requires exactly three. These reproduce narrow functions only; they do not prove the full CLI, supported client, or model behavior. Current source retains both mechanisms.

**Execute realization:** In `.openspec-kit/lib/agent-action-runtime/template.mjs`, validate trusted source anchors for missing, unknown, and duplicate tokens before one substitution and treat inserted authority, facts, and source excerpts as opaque values; remove the post-substitution scan of inserted data. In `packet.mjs`, parse the actual emitted context delimiter with an identical closing run, or another unambiguous representation inside the existing private packet boundary. Preserve exact bytes, action/schema binding, containment, tamper/foreign/stale refusal, and source-template rejection. Add the packet's CRB2-D2 maintenance rule to the runtime guide and regenerate only affected journey examples.

**Proof and completion:** Public generate/read/submit/retrieve/retry cases include literal `{{submission}}`, another anchor-looking value, three- and four-backtick examples, multiline grant/provenance, and fact values; compare preserved semantics in readable instruction and diagnostic context. Retain negative source-anchor, malformed framing, changed-byte, wrong-binding, and unsafe-path tests. Exercise shared generic substitution as well as confirmation. Reopen AE1/AE2, V4–V6 and affected Tasks 23.4/23.5/23.11 evidence; preserve unaffected proof. Complete when legal strings survive the public path and actual defects still refuse.

### Review Finding CRB2-03 — printed commands lose selected conditional options

**Source and assessment:** external Stage 1 at `b2a6d48b`; accepted, `local correction`, unresolved. Retrieval, decision and submission each build rule applicability from their own options, but printed `decide` and `submit` commands omit selected nondefault `--owner-override` and `--substantial-communication` values. Following a printed nondefault command recomputes `unknown` and changes context. Ordinary default commands are not implicated; a full public reproduction remains required.

**Execute realization:** Have `renderInheritanceCheck` and `packetText`, using a small shared formatter if useful, print the already selected nondefault values of the two existing rule options in the exact generated command. The stage Markdown remains the procedure owner; rendering supplies typed syntax. Keep default commands short, applicability in the digest, strict conflict refusal, and target selection as separate evidence input. Do not silently downgrade applicability or add a classifier. Apply CRB2-D3's complete-command guidance to the runtime guide and generated instructions.

**Proof and completion:** Run the exact printed Stage 1 and Stage 2 commands for each selector in applicable and inapplicable states and together, plus default, Stage 1 requalification, explicit conflict, standard-input and file forms. Same context must succeed; changed context must refuse without altering state. Reopen AE1/AE2, V4/V5 and affected Tasks 23.5/23.11 evidence. Complete when supported printed commands work without agent reconstruction of hidden option rules.

### Snapshot representation and proof discrepancy — protected plan correction

The design and Task 23.8 prefer a flat v3 snapshot, and proposal AE3 explicitly calls for flat-v3 round-trip proof. Delivery writes `osgk-governed-frame-snapshot/v1` around the exact v3 frame. The outer envelope adds no lifecycle history, so it does not invalidate the settled architecture, but nested tests cannot be reported as flat-v3 proof. Stage 2 accepts this discrepancy as a blocking proof/plan coherence issue. Retaining the envelope would change AE3's protected evidence strategy and needs Change Update and Plan Review; forcing flat format without assessing migration/compatibility would also exceed this bounded review decision. Route the plan to state the chosen representation and truthful AE3 method, with historical bytes preserved, before Execute. This is the material divergence from the advisory packet's expected direct Execute route. No roadmap-layer change is proposed.

**Correction sequence:** Finish this Review checkpoint. Change Update resolves only the snapshot representation/proof language and its directly dependent design, Task 23.8, documentation/evidence plan, and acceptance implications, preserving the three exact local correction packets above. Plan Review checks the protected choice. If stable and execution authority still applies, Execute the three findings and any reviewed snapshot action, then return a factual changed-surface packet to this originating Change Review. Do not infer that Review's acceptance of a finding itself authorizes implementation. Do not start HA, restoration, completion, archive, or publication.


## V3 Execute return — pending independent Change Review

Tasks 23.1–23.12 implement the stable target-and-authority correction under
the owner's exact Execute direction. The delivery replaces the active v2 frame
and section-patch input with the v3 grant/provenance frame, small public unions,
transient route, compact single-frame session record, bound target lookup,
exact retry/CAS, source-owned instructions, wrapper-owned checkpoint projection,
and direct qualified-source recovery. PR667-01's single stage source and
PR667-02's withdrawal of the redundant `governed-review` delta remain
preserved. CR21-01's changed-payload replay refusal is exercised again with
the route in the payload.

No implementation observation has required a new plan choice. The first broad
integration run's release-bundle case stopped on its clean-source prerequisite
while Execute changes were uncommitted; it is scheduled for the delivery
checkpoint. Current proof and its limits are in `evidence.md`. In particular,
a generated temporary-binding journey is not an independent real-use result or
Human Acceptance. Change Review must assess the whole affected v3 contract,
the retained accepted scenario meaning, checkpoint and release proof, and
HA1–HA3 readiness. No acceptance, completion, archive, publication, or normal
confirmation restoration is claimed here.

## External Stage 1 package — Change Review Stage 2 (2026-09-25)

**Source and baseline.** The owner supplied `OSGK_Confirm_Governed_Frame_Stage1_Review.zip` as a completed owner-operated external Change Review Stage 1 return. Its controlling packet is preserved in full in `evidence.md` under “External Stage 1 controlling packet.” The twelve extracted draft files support, but do not override, that packet. The advisor inspected delivery `1f68c0bd` and procedure basis `b8d1e665`. Current `change/confirm-governed-frame` HEAD `62c13524` contains both commits, with later topic delivery and review through `18e91c4b`; the clean registered Paseo worktree and OpenSpec 1.8.0 preflight pass. This is human-supplied external work, not an internally isolated reviewer result. The later commits affect exact defect status, not the architectural Direction below.

**Owner Direction, F1–F12.** Accept the package's twelve-item decision capsule as the owner's current direction for this review, subject to present gates. The corrected semantic frame is target plus authority grant/provenance; routing is a fresh invocation result. Lifecycle admission, exact effects, status, handoffs, and checkpoints stay with their wrappers and records. Preserve preauthorized conditions in the grant, without a structured sequence or progress history. Retain the finite generic agent-action runtime, YAML, facts/rules, safe transport/records, and clear bounded instruction templates. Give the newest authentic human request priority; remove mandatory Question/Feedback/Direction classification while retaining actual permission effects and OPERATE/BUILD distinction. Ordinary retrieval uses the bound target without repeated `--change`. Confirmation does not commit. Replace mutable-file safety reliance with qualified immutable-source recovery. Observe voluntary invocation before considering host enforcement. The owner has **not** granted implementation, acceptance, completion, publication, or normal-confirmation restoration through this return.

**Material Stage 2 disposition.** Accept the target/authority and transient-route design, the ten-schema disposition, component inventory, D1–D10 draft boundaries, full accepted-scenario mapping, proposed 22.1–22.12 task substance, V1–V12 validation, AE1–AE5, and HA1–HA3 as a single blocking **plan correction** within Item 1. This changes approved architecture, public input/output, requirements, documentation ownership, tasks, and proof. The exact realization and exclusions are in the preserved packet; Change Update must place them in the normal plan artifacts and point every new task to the exact local section. The draft labels are guidance for correction, not patches already approved for direct application. Preserve current-main rules outside their stated replacement boundaries. The `skip_specs` decision remains false. Keep the generic runtime and useful formatted templates; simplify duplicated semantics and state, not the reusable foundation.

**Review findings R1–R7.** R1 accept, blocking plan correction: current target-fact selection still starts from optional `--change`, before bound-session target resolution. R2 accept, blocking plan correction: public schema and validator must agree under the new small judgment union; current v2 mismatch is real but its precise repair is superseded by the new contract. R3 accept, blocking plan correction: current entry, submission, and continuation still require reconciliation; later instruction consolidation repaired one owner-of-procedure defect, so retain that good work and do not restore duplicate templates blindly. R4 accept, blocking plan correction: remove redundant Governance state/procedure ownership while preserving generic action machinery. R5 accept, blocking plan correction: a mutable fallback file cannot certify the source being changed; preserve direct qualified Git-source recovery and safe-file protections. R6 **resolved in successor delivery** `395286bb` and bounded Review through `18e91c4b`: changed semantic-payload retries now conflict and historical output is labelled; preserve and retest this property under the new route-bearing payload, without claiming a current unfixed replay bug. R7 accept, blocking plan correction: roadmap, active plan, deltas, and evidence claims need coherent revision; previous green counts and the generated journey do not prove the new client outcome.

**Roadmap effect and route.** Item 1's canonical Outcome and dependencies still claim frame-owned session/status projections, and later shared text implies successor-frame updates. The accepted correction therefore has a **roadmap-layer effect**, while retaining the four-item order, item statuses, later-item boundaries, and automatic review entry. Recommend the narrow D8 Roadmap Develop correction, then Change Update → Plan Review → separately authorized Change Execute → this Change Review. The owner subsequently directed “Correct roadmap,” resolving the required choice as `update now` for the narrow D8 Item 1 correction. This authorizes Roadmap Develop for that result, retaining the four-item order and later-item boundaries; the later protected-plan correction follows its own gate. Review must first finish its checkpoint. The current strict OpenSpec failure blocks that checkpoint, so no roadmap authoring has started. Do not use a direct Execute repair for this protected-meaning change.

**Exact owner exception and validation.** The owner expressly authorized adding the one accepted “A relied-upon successor receives a later authorized correction” scenario to `specs/governed-review/spec.md` before this Review checkpoint, waiving only Review’s record-only write limit and checkpoint-first ordering for that edit. The scenario is copied verbatim from the accepted spec; no other requirement meaning or delta was changed. This is `waived`, not a finding that the normal Review write gate passed. Strict OpenSpec validation now passes. The normal correction route remains Roadmap Develop → Change Update → Plan Review; execution and HA remain separate.

**Evidence and acceptance.** Retain historical proof only claim by claim where the tested contract is unchanged. Reopen AE1–AE5 for changed frame, route, request, instruction, recovery, snapshot, distribution, and documentation claims; use V1–V12 and actual public handlers. The current supported-client placement/resume gap C29 remains inconclusive. HA1–HA3 remain pending until corrected delivery passes independent review and real Codex-through-Paseo owner testing. No acceptance readiness is declared.

## CR22-01 resolved; client outcome evidence pending — 2026-09-22

Bounded Review of correction `863762ef` confirms the ordinary Stage 1 retry
now displays its historical limitation before the retained frame. The actual
retry regression passes. Stage 2 closes CR22-01; CR21-01 is also resolved by
the exact-payload checks in `395286bb`. No further implementation correction
was identified. No roadmap change applies.

C29 remains **pending owner observation / no change**: real-client placement
and resume have not been observed independently. This limits the claimed
end-to-end outcome and blocks acceptance readiness, not completion of the
144 implementation tasks. Preserve HA1–HA3 as pending. Obtain that observation
and return it to Change Review Stage 2; do not archive, grant acceptance, or
restore normal confirmation use from CLI evidence alone.


## CR22-01 — historical Stage 1 retry warning (2026-09-22)

Automatic bounded Review of `395286bb` found that Stage 1 exact-retry JSON
carries `historical` and `presentReliance`, but ordinary CLI rendering drops
both. Stage 2 already displays the historical warning.

Stage 2: **accept / local correction**, blocking now for truthful recovery
output. Display the warning and exercise the renderer on the actual retry
result. The existing execute request covers this within-plan repair. No plan,
authority, state, acceptance, or roadmap meaning changes. Route to Execute and
return to this Review; this is the single newly exposed-defect batch.


## INSTRUCTION-22 and CR21-01 delivery return — 2026-09-22

The current owner Execute request authorized Tasks 22.1–22.8 and the separate
within-plan CR21-01 repair. The instruction correction is implemented; a digest
of the accepted semantic payload now rejects changed Stage 1 decision/rationale
replay, returns the correct public request digest, and also protects Stage 2
rationale replay. Focused real CLI tests and the generated journey confirm the
repair. These findings return to originating Change Review; earlier evidence
and dispositions below remain historical. C29 is unproved and HA1–HA3 pending.


## Feedback Item INSTRUCTION-22 — approved instruction correction

**Source and authority:** the owner approved the correction with: “Approve the
correction. And make sure everything is written as simply and clearly as
possible for owner and agent comprehension”. The continuation packet was
`/tmp/confirm-governed-frame-approved-correction.md`; the current owner request
explicitly directs carrying it through Plan Review and preserving that approval.
This durable entry preserves the approval and its exact scope so continuation
no longer depends on the temporary file. The packet grants no independent
permission. Governance qualifies the exact plan-correction route directly;
no repeat confirmation is needed.

**Baseline and evidence:** delivery `1f68c0bd`, review successor and immutable
run base `7fad97168c21964cb7d5294abfbaa1dcfcb684aa`, branch
`change/confirm-governed-frame`. Local source inspection confirms that action
YAML still contains procedure prose and competing order arrays, separate
Markdown templates/procedures coexist, and `packet.mjs` repeats the full prior
record and YAML steps. The supplied earlier renderer probe reported identical
JSON output for different presenter selections, with escaped newlines; it was
not a full suite run. Earlier redacted Stage 2 measurements (54,246 bytes,
including 15,206 prior-record bytes and 17,698 diagnostic bytes) describe that
committed example only. They are not new supported-client observations.

**Assessment:** accept; blocking now; `plan correction` within Item 1. The
existing active plan permits multiple instruction owners and unconditional
conditional-rule transport. Cosmetic shortening alone cannot establish the
approved readable instruction or remove those contradictions. No new strategic
outcome or unresolved owner choice is introduced.

**Changed protected meaning:** each stage has one title and exactly Procedure,
Facts, Rules. Numbered procedure steps state actions/decisions and necessary
results, conditions, or stops; short sub-bullets reference facts, rules, and
useful scenarios. Submission and handoff are steps. Use meaningful subsections
only when needed, not repeated per-step headings. Supply relevant facts/rules
once; make conditional applicability effective. Show the exact accepted frame
once, separately from a historical snapshot; preserve absent, unknown,
conflicting, failed, and stale evidence. Both stages dispatch the same fact-owned
presenters, show equal values once and changes as before/after, and preserve
source meaning, multiline content, and meaningful Git whitespace. Keep raw
records, internal action descriptions, schema dumps, and integrity diagnostics
outside ordinary instruction reading, with full verification and access intact.
One Markdown source per stage owns all procedure prose and visible order;
remove competing YAML prose/order controls and renderer-authored copies.

Interpret the whole request with lifecycle and authority context, without a
mandatory message-label step. Preserve mixed requests, conditions, exclusions,
pauses, and revocations even with unchanged Git. Eligible reviewed-plan or
delivery feedback/direction enters owning Review Stage 2; feedback adds no
permission but prior exact authority may apply. Direction skips no disposition
or gate; explanatory questions can stay read-only. Reconcile every directly
affected entry/routing/submission/review consumer. Documentation owns these
writing requirements and links to the small authoring aid at
`.openspec-kit/templates/agent-instruction.md`. Static skills identify inputs
and sources; generated instructions supply observations. Other wrappers adopt
it during their own CLI migration.

**Preserved meaning and exclusions:** v2 target/currentAction/authority, full
observation comparison, private-session and issued-request protection, binding,
concurrency, integrity, retries, transitional snapshot, invocation-scoped direct
safety, no-action handling, both OPERATE exits, same-action inheritance,
receiving-owned admission, consequential unresolved stops, independent delivery
review, and explicit HA1–HA3. No publication, archive, acceptance, restoration,
roadmap sequence change, general wrapper rewrite, hook, production successor
transition, or generic workflow/template framework is authorized. CR21-01 is
separate and remains unresolved; this correction does not establish AE1 or HA.

**Minimum sufficient result:** the objective remains readable, reliable frame
confirmation. The smallest complete baseline is the existing two-stage runtime
with one instruction source per stage, shared presenters, and effective rule
selection. A prose-only edit is insufficient because YAML and renderer copies
would still compete and declared presenters could remain unused. A new template
engine or broad wrapper rewrite adds no needed result. The small authoring aid
is retained to make the approved writing shape reusable without runtime logic.

**Qualified effects and route:** Change Update may change only existing
`proposal.md`, `design.md`, `tasks.md`, the three affected delta specs
(`agent-action-runtime`, `governance-action-qualification`, `governed-work`),
and `findings.md`, `evidence.md`, `plan-review.md` in this change. Inspect and
preserve the fourth, `governed-review`, delta. Current source/runtime, canonical
specs, roadmap, and historical journey remain unchanged in this planning run.
The plan covers later source/loader/renderer/submission/validator changes,
canonical guidance, authoring aid, focused tests, and regenerated actual journey.
Run strict OpenSpec, direct accepted-spec archive-applicability, coherent-plan,
and whitespace checks; `skip_specs` remains false. Automatically return to Plan
Review. Execution must qualify its exact authority after stable review; completed
remediation returns to the originating Change Review before HA.

**Evidence effects:** instruction ownership, display, presenter dispatch,
conditional selection, contextual intent, submission guidance, and actual
journey claims are reopened under Tasks 22.1–22.8. Historical task marks and
D/F/R/H/T registers remain source history, not current proof of these claims.
The corresponding C01–C04, C07, C12–C15, C20–C21, and C28–C31 expectations
must be checked against new delivery. Reuse only unaffected AE1–AE5 proof;
CR21-01 already invalidates changed-payload retry evidence. C29 remains
unavailable and HA1–HA3 pending. No claim is made that a renderer probe proved
full integration, agent judgment, client placement, or owner acceptance.

**Status:** applied to planning; delivery remains pending. The Plan Review
return is recorded in `evidence.md` after its own admission and assessment.

## PR-S1-01–PR-S1-06 external Stage 1 return — 2026-09-19

Source preservation: the owner supplied an External Governed Work Packet from
owner-operated `osgk-plan-review` Stage 1 for repository
`Domestic0641/openspec-governance-kit`, branch
`change/confirm-governed-frame`, exact checkpoint
`aaf2ad4479caad28f47e4993fd8cb1c922d8d3b1`. The packet reports read-only
inspection only and claims no lifecycle, mutation, acceptance, roadmap, or
publication authority. Its D01–D36, F01–F53, R01–R18, H01–H16, and T01–T12
audit is preserved by the canonical itemized crosswalk below; the conversation
packet remains the noncanonical source.

Plan Review Stage 2 accepted all six findings as one blocking plan correction:
PR-S1-01 repairs two `MODIFIED` requirement identities; PR-S1-02 reconciles the
canonical AE/HA contract; PR-S1-03 replaces the stale Documentation Plan;
PR-S1-04 removes the Stage 2 BUILD/CHANGE-versus-OPERATE contradiction;
PR-S1-05 canonicalizes settled frame/routing/procedure semantics; and PR-S1-06
provides true item-by-item traceability. Classification is plan correction
within existing Item 1, with no roadmap change. The owner then approved the
exact consolidated correction and `Change Update → Plan Review` sequence.
Implementation and HA remain unauthorized.

## HA-SIMPLIFY consolidated master handoff — Change Review Stage 2 disposition

**Source and checkpoint:** owner Direction on 2026-09-19 supplied
`confirm-governed-frame-detailed-codex-packet.zip` for the existing
`confirm-governed-frame` change. The packet consolidates the earlier 53
feedback items, 18 refinements, 16 retained architectural directions, and 12
lifecycle-transition clarifications. Its published reference checkpoint is
`0fb228a6fa05f6dfe236981b9bfebe407281e049`; the qualified clean local
successor is `08ac8f1244a2fb1604abd4b32709789c453318ea` on
`change/confirm-governed-frame`. The packet is owner-supplied source material;
this disposition and the corrected plan remain the canonical project records.

**Assessment and disposition:** accept as one blocking, within-Item-1 plan
correction; response class `plan correction`; no roadmap change. The delivered
two-stage runtime remains the implementation baseline, but the complete plan
must replace its still-active assumptions about digest-led frame display,
action-specific fact overlays, inline/duplicated procedures, retranscribed
mechanical judgment metadata, confirm-frame-owned successor activation, and
Stage-2-only OPERATE handling. The corrected protected meaning is: show the
exact stored frame; extract bounded canonical frame and routing rules; use two
separate Markdown procedures; make presentation fact-owned; accept semantic
judgments through one issued request reference while retaining mechanical
binding; permit a no-frame OPERATE result from either stage; and distinguish
same-action inheritance, receiving-action-owned successor entry, and full
requalification.

Preserve the v2 three-section frame, observation baseline, selective facts,
private transport, integrity, stale-request/CAS/retry behavior, invocation-
scoped safety, transitional schema-plus-frame snapshot, review independence,
checkpoint immutability, HA1–HA3, and the roadmap sequence. Do not add a second
router, general workflow engine, hook, Pi production integration, receipt
ledger, production Change Initiate-to-Plan Review transition, or broad rules
migration.

**Qualified correction packet:** Change Update may reconcile the existing
`proposal.md`, `design.md`, `tasks.md`, all four existing delta specifications,
and the lifecycle-appropriate `findings.md`, `evidence.md`, and
`plan-review.md`. It must implement the master handoff's D01–D36 and complete
F/R/H/T crosswalk in planning, preserve or invalidate proof claim-by-claim,
run exact-version diagnostics, strict validation, delta archive applicability,
and whitespace checks, and return automatically to Plan Review. Implementation,
Human Acceptance, restoration, completion/archive, publication, release,
deployment, roadmap mutation, and deferred production-transition work remain
unauthorized. After stable Plan Review, execution still requires applicable
qualified authority; completed remediation returns to this originating Change
Review.

**Authority:** the owner's current Direction expressly instructs the presiding
Change Review owner to record this correction if absent and then follow the
existing Change Update route. No repeated owner confirmation is required for
`Change Update -> Plan Review`.

### Canonical item-by-item owner-direction crosswalk

Disposition codes are `P` (implemented in plan), `K` (preserved), and `D`
(explicitly deferred). Owners are proposal (`P`), design (`D`), runtime delta
(`AR`), qualification delta (`GQ`), governed-work delta (`GW`), task ledger
(`T`), or lifecycle record (`R`). A dash means no behavior-changing delta.

| ID | Source issue or decision | Disp. | Owner | Delta | Task | Proof | Limitation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D01 | Keep the three-section frame. | K | D | AR/GW | 21.2 | C01 | None. |
| D02 | Show the exact stored frame. | P | P/D | AR | 21.5 | C01–C02/AE2/HA1 | Client placement remains HA. |
| D03 | Keep observations beside, not inside, the frame. | K | D | AR | 21.5 | C03–C04 | None. |
| D04 | Preserve Markdown/JSON/YAML roles. | P | D | AR | 21.3 | C02/C13 | No second semantic format. |
| D05 | One shared field-assignment rule. | P | D | GW | 21.2 | C21/C30/HA3 | Finite extraction only. |
| D06 | Keep input, routing, and authority evidence distinct. | K | D | GW | 21.2 | C07–C12 | None. |
| D07 | Preserve narrowing, revocation, gates, conditions, returns, and mixed effects. | K | D | GW | 21.2/21.7 | C07/C12/C21 | None. |
| D08 | Separate prospective sequence from status. | K | D | GW | 21.2 | C21 | No action history. |
| D09 | Separate rule, procedure, kernel, and maintainer ownership. | P | D | AR/GW | 21.2/21.11 | C13/C30/HA3 | None. |
| D10 | Extract only focused frame/routing rules. | P | D | GW | 21.2 | C13/C30 | No corpus-wide migration. |
| D11 | Use two Markdown procedure sources. | P | D | AR | 21.3 | C13/AE2 | None. |
| D12 | Declared order controls output. | P | D | AR | 21.3 | C13 | Finite order only. |
| D13 | Presentation is fact-owned. | P | D | GQ | 21.4 | C14–C16 | Actions only place/group facts. |
| D14 | Coalesce duplicate source values without collapsing facts. | P | D | GQ | 21.4 | C14–C16 | Independent identities remain. |
| D15 | Inheritance is semantic and narrow. | K | D | AR/GW | 21.2/21.5 | C05–C09 | Fact change alone is not decisive. |
| D16 | New human input matters independently of Git. | K | D | GW | 21.2 | C07–C09 | No host-detection claim. |
| D17 | Either stage may return OPERATE. | P | P/D | AR | 21.8 | C10–C12/AE4/HA1 | OPERATE grants no permission. |
| D18 | Keep no-action and mixed cases distinct. | K | D | AR/GW | 21.8 | C12 | None. |
| D19 | Hide storage mechanics from ordinary judgment. | P | D | AR | 21.6–21.7 | C17–C20 | Maintainer mechanics remain documented. |
| D20 | Keep Stage 2 focused. | P | D | AR | 21.3/21.7 | C11/C13/C20 | No bootstrap replay. |
| D21 | Submit one request reference plus semantics. | P | P/D | AR | 21.6 | C17–C20/AE1 | Internal binding remains complete. |
| D22 | Retain/replace/unresolved per section. | K | D | AR | 21.7 | C20 | BUILD/CHANGE only. |
| D23 | Preserve freshness, CAS, retry, and safe-file protection. | K | D | AR | 21.6 | C17–C20/C32 | None. |
| D24 | Keep transitional schema-plus-frame snapshot. | K | D | AR | 21.10 | C25–C26/AE3 | Not history or receipt. |
| D25 | Add no contribution/history/receipt metadata. | D | P/D | — | 21.10 | C24/C26/C32 | Later work only. |
| D26 | Separate inheritance, successor entry, and requalification. | P | D | GW | 21.2/21.9 | C22–C23 | None. |
| D27 | Receiver owns successor activation. | P | D | GW | 21.9 | C22–C23 | None. |
| D28 | Successor entry creates no new owner approval. | K | D | GW | 21.9 | C22 | Existing authority only. |
| D29 | Material semantic/authority change returns to qualification. | K | D | GW | 21.2/21.9 | C07/C23 | Ask owner only when needed. |
| D30 | Defer production successor transition. | D | P/D | — | 21.9 | C24 | Test-only fixture in Item 1. |
| D31 | Do not default to a whole implementation diff. | P | D | GW | 21.2 | C16/C30 | Inspect code only for a real question. |
| D32 | Keep source collection selective. | K | D | GQ | 21.4 | C16 | None. |
| D33 | Distinguish journey and evidence types. | P | P/D | AR | 21.12 | C29–C31/HA1–HA3 | HA remains explicit. |
| D34 | Preserve exact results, no-footer parsing, and independent review. | K | D | AR/GW | 21.11 | C27/C30 | None. |
| D35 | Deliver one coordinated correction with proof reuse. | P | P/T | — | 21.1–21.14 | AE1–AE5 | Reuse only valid evidence. |
| D36 | Preserve the four-item roadmap and exclusions. | K/D | P/D | — | 21.14 | C24 | Hooks/Pi/receipts/orchestration deferred. |

| F01 | JSON/YAML/Markdown have distinct roles. | P | D | AR | 21.3 | C02/C13 | No competing frame format. |
| F02 | Remove “compact” as a human factual-basis heading. | P | D | AR | 21.3 | C02/C30/HA1 | Internal compactness is not a heading. |
| F03 | Preserve the observation baseline. | K | D | AR | 21.5 | C03–C04 | None. |
| F04 | Keep observations outside the semantic frame. | K | D | AR | 21.5 | C01/C03 | None. |
| F05 | Compare stored baseline with fresh observations. | K | D | AR | 21.5 | C03–C06 | None. |
| F06 | Separate mechanical ineligibility, semantic judgment, and successor entry. | P | D | AR/GW | 21.2/21.9 | C05/C22–C23 | None. |
| F07 | Use explicit proportional C-cases. | P | D | — | 21.13 | C01–C32 | Delivery evidence remains future. |
| F08 | Prefer exact frame, useful context, and deltas over repeated bundles. | P | D | AR | 21.5 | C01–C04 | Full comparison still runs. |
| F09 | Group workspace facts without collapsing identities. | P | D | GQ | 21.4 | C14–C16 | None. |
| F10 | Facts own labels, purpose, and limitations. | P | D | GQ | 21.4 | C14–C16 | None. |
| F11 | Binding integrity differs from ordinary HEAD progression. | K | D | AR | 21.6 | C06–C09/C17 | None. |
| F12 | Do not repeatedly dump mechanically resolved facts. | P | D | AR/GQ | 21.4–21.5 | C02/C14 | Needed facts remain visible. |
| F13 | Show meaningful differences without duplicate values. | P | D | AR/GQ | 21.4–21.5 | C03–C04/C14 | None. |
| F14 | Preserve concepts without four repeated bundles. | P | D | AR | 21.3–21.5 | C02/C13 | None. |
| F15 | Keep implementation finite; add no general presentation engine. | K | P/D | AR | 21.3–21.4 | C13/C24 | None. |
| F16 | Stage 1 uses exact frame plus bounded rule. | P | D | AR | 21.3/21.5 | C01–C02 | None. |
| F17 | Historical commit-associated frame remains inspectable. | K | D | AR | 21.10 | C25–C26 | Historical only. |
| F18 | Keep the transitional snapshot. | K | D | AR | 21.10 | C25–C26 | None. |
| F19 | Preserve future receipt compatibility without receipts now. | D | P/D | — | 21.10 | C24/C32 | Explicit non-goal. |
| F20 | Either stage returns brief OPERATE rationale. | P | P/D | AR | 21.8 | C10–C12 | No permission grant. |
| F21 | Every relevant human message matters. | K/D | D | GW | 21.2 | C07/C12 | Hooks deferred. |
| F22 | Shared frame/routing rule is Stage 2 basis. | P | D | AR/GW | 21.2–21.3 | C13/C21 | None. |
| F23 | `checkpoint.frame` is historical evidence only. | K | D | GQ | 21.4/21.10 | C25–C26 | Not fresh authority. |
| F24 | Preserve readable multiline snapshot content. | P | D | GQ | 21.4 | C15/C25 | None. |
| F25 | Give `change.identity` one multi-source presentation. | P | D | GQ | 21.4 | C14–C16 | Preserve disagreement. |
| F26 | Development frames apply to BUILD/CHANGE only. | K | D | GW | 21.2/21.8 | C10–C12 | No-action remains separate. |
| F27 | Remove session storage details from ordinary reasoning. | P | D | AR | 21.6–21.7 | C17–C20 | Maintainer-only detail retained. |
| F28 | Improvement proposal is a legitimate target example. | P | D | GW | 21.2 | C30 | None. |
| F29 | Define authority assignment and sources fully. | P | D | GW | 21.2 | C07/C21 | Generated text is not approval. |
| F30 | Keep frame section order clear. | K | D | AR | 21.3 | C01/C13 | None. |
| F31 | Make compatibility derivations explicit. | P | D | GW | 21.2/21.7 | C21/C30 | Judgment where not finite. |
| F32 | Facts and repository state never grant permission. | K | D | GW | 21.2 | C21 | None. |
| F33 | Separate collection, freshness, and presentation. | K | D | GQ | 21.4 | C14–C16 | None. |
| F34 | Preserve independent schema-source agreement/disagreement. | K | D | GQ | 21.4 | C15–C16 | None. |
| F35 | Do not default to implementation diffs. | P | D | GW | 21.2 | C16/C30 | Targeted inspection permitted. |
| F36 | Normalize headings through shared presentation. | P | D | AR/GQ | 21.3–21.4 | C13–C15 | Delivery proof pending. |
| F37 | Remove duplicate establish/process walkthroughs. | P | D | AR/GW | 21.3/21.11 | C13/C30 | Applicability rules remain. |
| F38 | Keep host-entry material outside running Stage 2. | P | D | AR | 21.3 | C13/C30 | None. |
| F39 | Stage 2 does not replay Stage 1 bootstrap. | P | D | AR | 21.3 | C11/C13 | None. |
| F40 | Shared rules plus one procedure per stage replace overlaps. | P | D | AR/GW | 21.2–21.3 | C13/C30 | None. |
| F41 | Select only bounded applicable rules. | K | D | AR | 21.3 | C13/C16 | None. |
| F42 | Stage 2 confirmation does not execute lifecycle work. | K | D | AR/GW | 21.3 | C21/C30 | None. |
| F43 | Preserve real consistency checks without duplication workarounds. | K | D | AR | 21.3/21.6 | C13/C17 | None. |
| F44 | Put procedure before evidence detail. | P | D | AR | 21.3 | C02/C13 | Diagnostics supplemental. |
| F45 | Assign one owner per responsibility. | P | D | AR/GQ/GW | 21.2–21.4 | C13–C16/C30 | None. |
| F46 | Do not show the whole accepted storage record by default. | P | D | AR | 21.5 | C01–C02 | Exact frame still shown. |
| F47 | Use selected fact-owned observations. | P | D | AR/GQ | 21.4–21.5 | C03–C04/C14 | None. |
| F48 | Submit semantics plus one reference, not mechanics. | P | P/D | AR | 21.6–21.7 | C17–C20/AE1 | None. |
| F49 | Keep diagnostics supplemental. | K | D | AR | 21.3 | C02/C13 | Technical appendix optional. |
| F50 | Move procedures out of JSON into Markdown. | P | D | AR | 21.3 | C13/AE2 | None. |
| F51 | Distinguish core from supplemental material. | P | D | AR | 21.3 | C02/C13 | None. |
| F52 | Human manageability is the headline outcome. | K | P | — | 21.12 | C29/C31/HA1–HA3 | HA pending. |
| F53 | Ship one coordinated correction. | P | P/T | — | 21.1–21.14 | AE1–AE5 | No architecture cycle. |

| R01 | Show the actual frame, not a summary. | P | P/D | AR | 21.5 | C01 | None. |
| R02 | Keep snapshot history truthful. | K | D | AR | 21.10 | C25–C26 | None. |
| R03 | Create one complete frame definition. | P | D | GW | 21.2 | C21/C30 | Bounded extraction. |
| R04 | Include field-judgment guidance. | P | D | GW | 21.2 | C07/C21 | None. |
| R05 | Remove storage burden from agent tasks. | P | D | AR | 21.6–21.7 | C17–C20 | None. |
| R06 | Stage 1 may return OPERATE. | P | P/D | AR | 21.8 | C10 | None. |
| R07 | Stage 2 may return OPERATE. | P | P/D | AR | 21.8 | C11 | Entry does not establish BUILD/CHANGE. |
| R08 | Show a brief visible OPERATE rationale. | P | P/D | AR | 21.8 | C10–C11 | None. |
| R09 | Extract bounded canonical rules. | P | D | AR/GW | 21.2 | C13/C30 | No broad framework. |
| R10 | Use separate stage procedures. | P | D | AR | 21.3 | C13 | None. |
| R11 | Make routing and successor reasoning explicit. | P | D | GW | 21.2/21.9 | C22–C23 | None. |
| R12 | Include only decision-serving instruction. | K | D | AR | 21.3 | C02/C13 | None. |
| R13 | Give each fact one presentation. | P | D | GQ | 21.4 | C14–C16 | None. |
| R14 | Reuse detail instead of overlays. | P | D | GQ | 21.4 | C14 | None. |
| R15 | Actions place but do not reauthor facts. | P | D | GQ | 21.4 | C14–C16 | None. |
| R16 | Keep inheritance narrow. | K | D | AR/GW | 21.2/21.5 | C05–C09 | None. |
| R17 | Avoid default full diffs. | P | D | GW | 21.2 | C16/C30 | None. |
| R18 | Preserve all unamended earlier direction. | K | P/D | — | 21.14 | C30 | None. |

| H01 | Certified frame becomes action input. | K | D | GW | 21.2 | C22–C23 | Receiver has its own gate. |
| H02 | Add no second semantic router. | K | P/D | — | 21.2 | C24/C30 | None. |
| H03 | Keep exact frame and exact qualified results. | K | D | AR | 21.5/21.7 | C01/C20 | None. |
| H04 | YAML genuinely drives finite assembly. | K | D | AR | 21.3 | C13 | No template language. |
| H05 | Preserve narrowing, pause, and revocation. | K | D | GW | 21.2/21.7 | C07/C21 | None. |
| H06 | Keep authority, status, and evidence dependency separate. | K | D | GW | 21.2 | C21 | No validity bags. |
| H07 | Separate commit provenance from review/acceptance. | K | D | AR | 21.10 | C25–C26 | None. |
| H08 | Use newest input and no footer parsing. | K | D | AR/GW | 21.2/21.6 | C07/C17/C27 | None. |
| H09 | Require real agent/client/owner evidence. | P | P/D | — | 21.12–21.14 | C29–C31/HA1–HA3 | HA pending. |
| H10 | Use understandable source homes. | P | D | AR/GQ/GW | 21.2–21.4 | C30/HA3 | None. |
| H11 | Reference or generate canonical content instead of copying. | P | D | AR/GQ | 21.3–21.4 | C13–C16 | None. |
| H12 | Keep one section-decision protocol. | K | D | AR | 21.7 | C20 | BUILD/CHANGE only. |
| H13 | Defer native state, hooks, and extra harness integration. | D | P/D | — | 21.14 | C24 | Later items. |
| H14 | Preserve four-outcome roadmap sequence. | K | P/D | — | 21.14 | C24/C30 | No roadmap edit. |
| H15 | Separate owner and maintainer documentation. | P | D | — | 21.11–21.12 | C30/HA3 | None. |
| H16 | Do not revive audit/history machinery. | D | P/D | — | 21.14 | C24/C32 | None. |

| T01 | Action change alone does not require Stage 2. | P | D | GW | 21.2/21.9 | C22–C23 | None. |
| T02 | Canonical preauthorized successor needs no repeated permission. | K | D | GW | 21.9 | C22 | Retained gates still apply. |
| T03 | Receiver consumes predecessor result and frame. | P | D | GW | 21.9 | C22 | None. |
| T04 | Receiving preflight owns entry qualification. | P | D | GW | 21.9 | C22–C23 | None. |
| T05 | Predecessor cannot activate successor. | P | D | GW | 21.9 | C22–C23 | None. |
| T06 | Reference case is Change Initiate → Plan Review. | P | D | GW | 21.9 | C22 | Test-only in Item 1. |
| T07 | Preserve constraints, gates, returns, and provenance. | K | D | GW | 21.9 | C21–C23 | None. |
| T08 | Do not copy broad predecessor write authority. | P | D | GW | 21.9 | C21–C23 | Receiver may narrow to read-only. |
| T09 | Failed entry does not advance the frame. | P | D | GW | 21.9 | C23 | None. |
| T10 | Qualification does not always require an owner question. | K | D | GW | 21.2/21.9 | C22–C23 | Ask only for a real decision. |
| T11 | Prove only the bounded contract in Item 1. | D | P/D | GW | 21.9 | C22–C24 | Production integration deferred. |
| T12 | Preserve independent review, HA, and direct entry. | K | D | GW | 21.9/21.14 | C27/C29–C31 | HA pending. |

### Historical grouped HA-SIMPLIFY crosswalk (superseded)

Every source item is accepted into the single correction unless explicitly
marked preserved or deferred. `P/D/S/T/C` below mean proposal, design, delta
specification, Task 21, and acceptance case C01–C32 respectively.

| Source items | Disposition and owning correction |
| --- | --- |
| F01–F04 | Accept: exact stored frame and old/new fact display; P/D, runtime S, T21.5, C01–C04. |
| F05–F09 | Accept: bounded inheritance, newest-message judgment, selective evidence and targeted diffs; D, work/runtime S, T21.2/21.5, C05–C09. |
| F10–F12 | Accept: both-stage OPERATE, visible rationale, and no-action/mixed boundaries; P/D, work/runtime S, T21.8, C10–C12. |
| F13–F16 | Accept: one canonical rule owner, separate procedures, fact-owned reusable presentation, and selective/coalesced collection; D, runtime/qualification/work S, T21.2–21.4, C13–C16. |
| F17–F20 | Accept: one issued request, exact-payload retry/CAS, and section-level semantic assembly without duplicated mechanics; D, runtime S, T21.6–21.7, C17–C20. |
| F21–F23 | Accept: permission restrictions remain normative and receiving entry never manufactures authority or advances on failure; D, work/runtime S, T21.7/21.9, C21–C23. |
| F24–F26 | Preserve boundary: no production transition/receipt machinery; retain schema-plus-frame snapshot and truthful historical limits; D, work/runtime S, T21.9–21.10, C24–C26. |
| F27–F32 | Accept: keep storage mechanics out of ordinary reasoning, include improvement targets, define authority/frame/projections completely, and state that facts never grant permission; D, work S, T21.2/21.7/21.11, C27/C30–C31. |
| F33–F36 | Accept: preserve OpenSpec freshness and independent schema checks, avoid default full diffs, and normalize headings through shared presentation; D, qualification/runtime S, T21.3–21.4, C13–C16. |
| F37–F45 | Accept: remove repeated bootstrap/host/stage/reconciliation walkthroughs, keep bounded triggered rules, put the procedure first, and assign one owner per responsibility; D, all three changed S, T21.2–21.3/21.11, C13/C27/C30. |
| F46–F51 | Accept: show the semantic frame and relevant fact-owned observations, accept semantic rather than mechanical input, keep diagnostics supplemental, and use Markdown procedures with explicit core/supplemental separation; P/D, runtime/qualification S, T21.3–21.7/21.12, C01–C02/C14–C20/C29–C31. |
| F52–F53 | Accept: human understandability is the primary outcome and all changes ship as one coordinated correction; P/D, T21.1–21.14, C29–C32. |
| R01–R05 | Accept: exact frame, truthful snapshot history, one complete definition, field-judgment guidance, and no storage burden in ordinary agent tasks; D/S, T21.2/21.5/21.10–21.11, C01/C25–C27/C30–C31. |
| R06–R08 | Accept: both stages may return OPERATE with a brief rationale; work/runtime S, T21.8, C10–C12. |
| R09–R12 | Accept: bounded canonical rule extraction, separate Markdown procedures, explicit routing/successor judgment, and only decision-serving instruction units; D/S, T21.2–21.3, C13/C30–C31. |
| R13–R15 | Accept: fact-owned presentation may be selected/placed but not reauthored by actions; qualification/runtime S, T21.4, C14–C16. |
| R16–R18 | Accept/preserve: simpler inheritance, no default full diff, and all unamended earlier direction; D/S, T21.1–21.5, C07–C09/C30. |
| H01–H04 | Preserve: certified frame input, no second router, exact frame/results, and YAML-driven finite assembly; P/D/S, T21.2–21.5, C01/C13/C22. |
| H05–H08 | Preserve: narrowing/revocation, prospective authority/status separation, commit provenance limits, newest-input/recovery/no-footer parsing; D/S, T21.2/21.5/21.7/21.10, C07/C09/C18/C21/C25–C26. |
| H09–H12 | Preserve: real agent/client/owner evidence, understandable source homes, referenceable generated inclusion, and one section-decision protocol; D/S, T21.2–21.7/21.12, C13–C20/C29–C31. |
| H13–H16 | Preserve/defer: host hooks, Pi/native state, production transition, and receipts/general history stay outside Item 1; retain roadmap sequence and separate owner/maintainer docs; P/D, T21.9–21.12, C24/C27–C31. |
| T01–T04 | Accept: action change is not automatic Stage 2; canonical/preauthorized successor needs no repeated permission; exact predecessor result and receiving preflight own entry; work S, T21.9, C22–C23. |
| T05–T08 | Accept: predecessor cannot self-activate; reference path is Initiate-to-Plan Review; preserve constraints/returns; never copy broad write permission; D/work S, T21.9, C22–C24. |
| T09–T12 | Accept/preserve: failure does not advance, qualification is not always an owner question, Item 1 proves only the bounded contract, and independent review/HA/direct-entry remain; D/work S, T21.9/21.14, C22–C24/C31. |

The detailed D01–D36 decision list is implemented by the same mapping: D01–D08
own frame/authority meaning; D09–D14 source and fact ownership; D15–D20 stage
judgment and OPERATE; D21–D25 request/snapshot mechanics; D26–D30 successor
entry; D31–D32 selective evidence; D33–D35 proof/HA/integrated correction; and
D36 the unchanged roadmap sequence. No item is rejected. Hooks, Pi production,
receipts, general workflow machinery, and the production successor transition
are deliberately deferred because the accepted Item 1 boundary assigns them to
later work, not because they are missing from this correction.

## Final simplification owner Feedback at `757d58f4` — Stage 2 disposition

Source preservation: the owner supplied the external Stage 1 result together
with the governed handoff in the current conversation, bound to repository
`Domestic0641/openspec-governance-kit`, branch
`review/confirm-governed-frame-f01-f50-closeout`, and checkpoint
`757d58f4e2616245985932f8e408e4ebf1006e03`. The preserved material is
noncanonical review input; this record preserves its decision-relevant meaning,
scope, checkpoint, limitations, and exact local disposition rather than
claiming that chat is a durable authority source.

Disposition: accept as one blocking plan correction within Item 1. The frame
becomes session-local governed-action context; the snapshot becomes a
transitional checkpoint projection; future receipts, not the frame, own durable
action history. Remove contribution attribution, independent relationships,
semantic validity, persistent safety modes, and supplemental audit. Rename
current permission to `authorizedEffect`, preserve prospective-only
`authorizedSequence`, make roadmap relationship target-owned, correct only the
remaining target-source selectivity defect, and produce one canonical HA
journey. Preserve the existing checkpoint amendment/immutability rule and all
unaffected proof. Classification: plan correction; roadmap impact: no roadmap
change. Route: Change Update → Plan Review → Change Execute → originating
Change Review. Implementation and HA remain unauthorized at this point.

## Current Plan Review result — stable, execution paused

Plan Review completed in the presiding context on 2026-09-14 against corrected
plan checkpoint 681ef5d390f568c53afc5733f905071e537555e6. This supersedes the
pending-review handoff in plan-review.md for this correction. Human entry remains
the owner's “No Finish plan review now”; no isolated reviewer was dispatched.
The initial readiness defects PR-F01–PR-F03 were accepted, corrected through
Change Update, and rechecked. All three are resolved for the planning target.
No delivery finding is marked repaired by this result.

### Readiness, coverage and review basis

Fresh OpenSpec 1.8.0 diagnostics are healthy. Status reports complete planning
and the exact proposal, design, tasks and three delta paths. Review inspected
all 56 Apply tasks (four historical complete, 52 pending), one correctly placed
Documentation Plan, one proposal Evidence and Acceptance Plan, sequential
AE1–AE5 and HA1–HA3, and all 44 parsed delta operations against accepted sources.
The corrected ledger supplies current delivery obligations and leaves independent
review and owner acceptance with their workflows. Readiness: ready; skip_specs
remains false. Delta applicability and strict validation agree.

Coverage: effectively new, whole target. The earlier independently reviewed plan
source at 16df7a4e and its recorded recovery correction at 20ac1f1e are historical
baselines, not current proof. The external delivery review at fc82e922 invalidated
shared assumptions across serialization, identity, declarations, facts, files,
recovery and audit; the accepted correction then added fallback and intent
refinements. Scope and permissions are bounded, but interactions and uncertainty
justify Deep challenge. Human entry keeps Stage 1 context-integrated. Read-only
OpenSpec Explore was composed to challenge premises and alternatives; it created
no artifacts. This is not a fresh-context or separate-agent assessment.

Review used the complete corrected plan, canonical Governance and applicable
standards, roadmap/architecture source, accepted affected specifications,
preserved external report, relevant lifecycle history, current dispatcher,
packet/assembly/fact/contract/snapshot sources, focused test inventory and
distribution boundary. It did not execute the defective governance CLI, repeat
external probes, or treat test titles as proof. Historical implementation and
supported-client claims remain limited to their actual recorded conditions.

### Whole-contract assessment

ER-01/02/09: exact snapshot validation, lossless YAML and shared safe file handling
are planned together. Existing storage boundaries can be reused; separate caller
workarounds would leave known corruption and containment defects. Both failed
publication and prior-state preservation remain required. The active fallback
keeps current work governable before these repairs exist.

ER-03/04: authoritative issued-packet identity and complete canonical instruction
selection are separate obligations. The plan requires both, includes procedure
and schema content in binding, and retains conditional skill/standard retrieval
before use. It neither equates a hash with semantic coverage nor imports every
downstream source indiscriminately. File transport still needs real receipt
evidence; AE2 and HA1 now state that boundary consistently.

ER-05/06: the finite per-fact registry, catalog validation and explicit selection
are adequate responsibilities without executable YAML or dynamic imports.
Migration must disposition all 17 former fields and trace all 14 current facts,
including lost diagnostics and actual workflow-owned sources. The report's
Audit C/D inventories guide that execution audit; the plan does not claim that
current declarations already meet it. Git whitespace and qualified absence
remain explicit deterministic repair obligations.

ER-07/08: every section receives a typed decision, retained values are copied,
and unresolved results identify the missing decision without advancing accepted
state. Current uncertainty cannot reuse old permission as present authority.
One contextual intent judgment includes mixed effects and routing. Ordinary
questions/operations need no classification submission; consequential evidence
can still stop work. Existing mode and permission safeguards remain compatible.
This is the owner's approved refinement of ER-08, supported by the original
architecture source, not a rejection of its implementation counterexamples.

ER-10/11: audit configuration, actual attempts/exits, post-acceptance audit
failure and rendered inputs/outputs have explicit proof obligations. Ordinary
operations do not acquire calls solely for logging. Historical replay remains
available while current footer/qualification use fresh observations and affected
projections are reconsidered. No additional permanent state or message-tracking
protocol is required. Privacy, retention and cleanup are implementation duties;
no raw chat or hidden reasoning is authorized for audit storage.

ER-12/13/14: the guide must expose the actual executable path and every public
input/output, with maintained fact/rule definitions and exact before/after
evidence. Tasks and stable evidence labels retain honest limitations. Whole
delivery review must reassess the interacting contracts after execution, rather
than treating individual repair tests as complete closure. The preserved Audits
A–I retain all 12 comparisons, 23 owner requirements, K1–K24 and chronology;
this plan accounts for them without claiming their delivery proof now exists.

Reusable safety: canonical Governance owns activation/restoration, Operations
owns checkpoint/handoff mechanics, and kernel/skills retain local triggers.
Independent activation, reliable earlier sources, persistence across handoffs
and explicit owner restoration satisfy the requested repeatable protection.
No new controller, state registry or automatic self-approval is introduced.

### Minimum sufficiency, documentation and roadmap result

Objective: reduce repeated frame reconstruction while preserving qualified
authority and a usable supported journey. The smallest credible complete
baseline is the existing bounded action with safe session state, a checkpoint
anchor, canonical instructions, exact transport and explicit section judgment.
Full prose consultation alone remains the safety fallback but cannot establish
the intended CLI burden benefit. Per-call manual repair or unconditional state
reuse would leave the known failures. A finite registry and shared filesystem
boundary are warranted by current consumers; dynamic configuration execution,
another store, host integration and Pi delivery are unnecessary here.

The reusable fallback supports safe delivery of this outcome and future changes
through the same canonical instructions; it is not a new workflow product.
No roadmap change is required: Item 1 remains the one confirmation foundation,
Items 2–4 retain their responsibilities and ordering, and the Pi production
boundary remains separately qualified. No roadmap status or pointer is advanced.

Documentation responsibility now covers canonical owners, thin agent consumers,
guide/examples, generated fact traces, installation/navigation and testing
guidance with matching delivery/proof tasks. Actual planning text was inspected
separately: corrected task instructions, fallback precedence and file-only
acceptance agree; historical context is labelled. The outcome remains readable
without treating a future guide, generated text or current code as delivered proof.

### Stage 2 disposition and stop

PR-F01, PR-F02 and PR-F03: accept / plan correction / resolved by 681ef5d3,
with strict validation, direct delta comparison and semantic recheck. No further
blocking planning finding remains after the consolidated correction. Prior
external delivery findings remain accepted and open for implementation evidence.
Plan result: stable and Apply-ready. Acceptance preview and proof limitations
are recorded in evidence.md. Execution stays paused under the owner's explicit
instruction; the next eligible action is Change Execute when the owner resumes.

## Plan Review of the accepted correction — 2026-09-14

Human entry: owner direction “No Finish plan review now.” Target is the complete
plan at 32edd452560dc8d8a29c07444adc32aaf3feb9eb, following the accepted external
delivery review at fc82e922. The full-Governance fallback remains active and
execution remains paused. Review records use findings/evidence because delivery
has already begun historically. The previous plan-review handoff remains linked
context, not a current stability result.

### PR-F01 — The live task ledger still directs superseded work

Readiness inspection found task 2.2 still creates a Plan Review consumer, 7.4
still requires direct-output thresholds, and 7.5 still requires whole-frame
rationale. The introductory supersession note does not repair what upstream
Apply presents as individual pending tasks. Tasks 7.10 and 9.14 also mix delivery
with owner acceptance or independent review, and 9.15 bundles fallback delivery
with unrelated cross-contract proof. Accept as a blocking plan correction:
replace obsolete instructions at their task locations, retain stable identifiers
and historical evidence, and give separate delivery obligations separate boxes.
No old result is upgraded to a pass.

### PR-F02 — Fallback precedence and current intent need explicit exceptions

The added safety requirement requires direct Governance consultation, while the
modified routing requirement still unconditionally forbids rereading it on a
qualified next action. Required CLI rendering/checkpoint paragraphs likewise
lack an explicit fallback exception. Accept as a blocking plan correction:
state fallback precedence, independent activation, use of the last reliable
source if Governance itself changes, and the existing-record checkpoint route
while the relevant mechanism is untrusted. Preserve ordinary direct entry,
owner-controlled restoration, and the pause. Clarify that an ordinary question
does not require a classification submission, but consequential new information
can invalidate an existing frame. Audit only actual command exits; do not create
ordinary-operation calls merely to log them.

### PR-F03 — Documentation ownership and proof boundaries need completion

The Documentation Plan lists destinations but does not assign the reusable
fallback's canonical owner and consumer treatments. AE2 conflates assembly
checks with complete model-context delivery; HA1 still names oversized fallback
as if threshold transport remained. The repository-shaped checkpoint and
distribution checks lack the proposal's required Proof Method Gate. Accept as
a blocking plan correction: name canonical Governance/Operations ownership,
thin kernel/skill consumers, guide and generated fact responsibilities, and
their existing delivery/proof tasks. Separate byte correctness from observed
client receipt and placement, update file-only acceptance wording, and justify
bounded existing fixtures and affected suites against their actual risks.

### Stage 2 correction packet

All three corrections restore already-approved meaning: ER-04/08/12/13/14,
file-only transport, section decisions, reusable safety and simple contextual
intent. Authority is the owner's acceptance of all corrections, planning
finalization, and current direction to finish review. Response: accept / plan
correction; no roadmap change. Exact surfaces: existing proposal, design, tasks,
agent-action-runtime and governed-work deltas, and owning lifecycle records.
Preserve the fact delta, implementation, accepted specs, external source report,
Pi boundary, owner acceptance and execution pause. Return through Change Update
to Plan Review. This is the initial consolidated correction cycle. Readiness is
not yet established; no Stage 1 rigor or stability is selected before correction.

## Accepted external review and owner-directed plan correction

The owner accepted ER-01–ER-14 and authorized Change Update with a transitional
full-Governance safety switch and an explicit pause before execution. Local HEAD
matched fc82e9226b77ab42ad789bb0a252b5f162fe8d28 with a clean worktree. ER-01 was
locally reproduced as authority-invalid; the remaining external reproductions
remain attributed external evidence until rerun. All 14 findings are accepted
for correction with the qualifications in the source report, including bounded
conditional standard loading, finite registry dispatch, fact-specific migration,
and historical recovery. No blanket unauthorized-architecture or passed-HA claim
is adopted.

Source preservation: retain the complete attributed, noncanonical
[evidence packet](evidence/external-review-fc82e922.md). Its complete inventories,
counterexamples, alternatives, narrow positive observations and limitations would
be expensive to reconstruct from a short disposition. The uploaded ZIP manifest
was verified for all entries before copying its report. Probes remain diagnostic
source evidence; no external script was executed in this update.

The canonical corrected requirements live in design.md, proposal.md and the
three existing delta specs. Every ER label maps to task 9.1–9.14; task 9.15 owns
the safety switch and cross-contract proof. Prior readiness conclusions are
withdrawn. This is one Item 1 correction with no roadmap effect. Scope excludes
runtime repairs during Update, publication, acceptance and Pi implementation.
The return route is Plan Review, then the owner-requested execution pause.

## Final bounded Change Review result

Context-integrated Stage 1 compared `20716f875b65e5f6c1012946d86052aace21cc82`
with the corrected plan and found one implementation defect: the catalog named
supplier implementations, but the base and target fact lists were still fixed
in JavaScript. The bounded correction now iterates the catalog’s
`baseSelection` and applicability entries, refuses any entry without a matching
implemented value, and retains registered-supplier validation. No further plan
or roadmap defect was found. The other corrected surfaces conform to the plan
within the tested Codex-through-Paseo adapter. Human Acceptance remains explicit.

## Owner journey correction — file transport and deliberate reconstruction

The owner’s post-delivery questions exposed seven connected plan defects. The
delivered interface made packet completeness partly an agent judgment, treated
the intended two stages as packet-size variants, allowed carry-forward without
an explicit decision for every section, exposed audit only through a launch
environment convention, described facts without making catalog-to-supplier
execution traceable, referenced canonical rules without including their bounded
text, and left OPERATE versus BUILD/CHANGE too implicit in the action journey.

The owner directed the exact correction: always use private file transport;
enable audit once through configuration; mechanically verify packet bytes and
identity; separate mechanical discovery from semantic confirmation; require
`retain`, `replace`, or `unresolved` for every frame section; make YAML own the
packet and supplier/rule selections; and stop consequential work on relevant
unresolved meaning. These changes remain within roadmap Item 1 and return to
Plan Review before implementation. They invalidate the earlier transport,
two-stage, audit-completeness, and journey-readiness claims while preserving the
session isolation, non-authorizing fact boundary, checkpoint association, and
Pi deferral decisions.

## External Change Review — Stage 2

The owner returned external Stage 1 against delivery
`0828cc3765f34f4e9be0ebfbfada3d06588e3436`, directly above stable plan
`29ee8898ed2f25f437311b907760e1bc2a669eb0`. Local inspection confirms that
binding, a clean `change/confirm-governed-frame` worktree, and unchanged proposal,
design and deltas. Human entry incorporates the external whole-delivery review
without redispatch. This is new delivery coverage, with interacting authority,
storage, recovery and evidence risks; the plan is the normative baseline, not
a prior reviewed implementation. OpenSpec reports 21 checked tasks, correcting
the packet's incidental count of 20. Checkboxes do not resolve the defects.

All five external findings are accepted, blocking now, with response class
`local correction` through Change Execute and return to Change Review. Their
combined remedy restores the unchanged plan under the original execution
authority. It introduces no roadmap effect, new harness, service, database,
host-message protocol, or acceptance permission. Human Acceptance remains closed
until correction and review stabilize.

### External Review Finding 1 — canonical ownership

Governance's peer-field frame definition, managed root kernel and distributable
template contradict the reviewed authority/session/compatibility separation.
The runtime rejects top-level `authorizedSequence` while canonical context
teaches it. Correct the canonical owner and synchronize its consumers, preserving
declarations as projections. Authority owns permission, sequence, gates,
conditions, required returns, exclusions, pauses, revocations and provenance;
session status owns decisions, blockers, recommendation and return reason.
Normative status restrictions remain in authority or their durable owner.
Check a canonical example against the contract. This restores tasks 1.1/4.4
and invalidates the semantic-consistency claim in Automated Evidence 2.

### External Review Finding 2 — submission consistency

The CLI rejects a literal successful retry before reaching CAS, does not bind
`sourceRevision` to `expectedRevision`, and stores freshly observed Git facts
beside a result without checking its retrieval basis. Session storage performs
read/check/write/rename without atomic writer serialization. Two writers can
both accept the same prior revision; local inspection confirms this control
flow, but no concurrency reproduction has yet run.

Correct the existing file adapter with an atomic per-session update boundary,
complete identity checks before writing, result/revision binding, genuine public
retry handling and decision-relevant retrieval-observation comparison. Preserve
the old record on refusal and use bounded public CLI retry/concurrency/drift
checks. No host newest-message claim follows. Tasks 3.1–3.3/6.1 and Automated
Evidence 1 need affected revalidation. Retain the private temporary location
and existing permission boundary; a daemon or second harness is unwarranted.

### External Review Finding 3 — fact contracts and provenance

The sole catalog omits value contracts; observations omit supplier/freshness
and use definition IDs as source descriptions. Selected definitions are absent
from assembled context. The Git changes source claims NUL output while the
supplier parses newline output. Complete the existing definitions and selected
observation provenance, validate exact consumer selection and value shapes,
and make source descriptions agree with commands. Revalidate tasks 2.1–2.3,
6.2 and Automated Evidence 2 plus affected generated consumer evidence. Preserve
the reviewed pilot v1 retirement and useful Plan Review suppliers.

### External Review Finding 4 — validation and rendering

Manual record validation does not enforce the declared compatibility/status
schemas. Missing footer values become semantic defaults, and sequence rendering
drops conditions and required returns. Schema-ID parsing proves neither input
validation nor fail-closed rendering. Enforce the public contracts and projection
consistency, reject missing qualified fields, and preserve conditional sequence
meaning in display. Check missing fields, bad types/mode, conflicting projection
and gated preauthorization. Tasks 1.3/4.3/6.1/6.2 and Automated Evidence 1/4
need revalidation; renderer correctness remains separate from visible placement.

### External Review Finding 5 — actual context delivery

The direct assembly test establishes source assembly only. It cannot support
the recorded claim of complete transport into Codex/Paseo context. Withdraw
that claim and observe the real retrieve boundary with enough output capacity
to inspect source identity/hash and complete source content. If that path
truncates, use the already-reviewed exact file-reference/read alternative;
do not replace the architecture. Tasks 2.3/6.2/6.5 and Automated Evidence 2
remain unproved at this boundary. Owner acceptance and model judgment remain
separate even after successful transport.

### Local Review Finding 3 — incomplete checkpoint reconciliation

Task 4.2 explicitly requires reconciliation to the relied-upon-checkpoint rule.
Operations still combines that rule's ordinary linked successor batches with
a later lineage-wide successor stop, and skill consumers still prescribe
automatic amendment without its reliance qualification. Accept as a blocking
local correction in the same Execute batch. Follow the stable Plan Review's
Second review, Finding 2: preserve reviewed predecessors, attribute accumulated
contributions through existing records, and reconcile only conflicting clauses.
Revalidate the planned mutation/review/correction Git scenario; blob presence
alone proves content association, not procedural compliance or acceptance.

### Source preservation and correction handoff

These normal owning records preserve all five external findings, mechanisms,
consequences, remedies, rejected expansion, local dispositions, evidence limits
and revisit conditions. No separate packet copy is needed. Source: the
owner-supplied External Governed Work Packet bound to `0828cc3`; external model
identity is unavailable. The reviewer ran no local tests, OpenSpec CLI,
installer/updater, Codex/Paseo or concurrency experiments. Its source inspection
is reused; private temporary records were not remotely inspected.

No new archive-delta omission was reported; the explicit pilot removals and
governed-work modification remain unchanged. Direct archive applicability must
still be checked locally before acceptance readiness. Preserve unaffected
distribution and installer evidence until a changed payload or consumer claim
requires repetition. All changes remain Item 1; later roadmap items, completion,
integration and publication are outside this correction.

The published delivery is immutable. This Review record uses a linked successor
under the stable plan's reliance-preservation rule. Execute must preserve that
review boundary and return exact changed paths, affected proof, limitations and
checkpoint for bounded Change Review. No finding is yet implemented or resolved.

## Authorized correction return

After receiving the complete Stage 2 recommendation, the owner directed
“Please continue.” Execute implemented the six accepted items without changing
the stable plan, roadmap, supported harness, temporary-file architecture, pilot
retirement, or acceptance boundary.

- External Finding 1 is implemented: Governance now defines the semantic frame,
  session status and compatibility projection consistently, and the managed
  kernel/template follow that owner.
- External Finding 2 is implemented: result revision and retrieval context are
  bound, public exact retry works, an exclusive per-session claim serializes
  writers, incomplete bindings fail before storage, and changed context is
  refused.
- External Finding 3 is implemented: the single catalog carries value and
  provenance contracts, observations carry selected metadata, assembly checks
  exact selection/provenance, and the Git changes source is truthful.
- External Finding 4 is implemented: public semantic inputs fail closed and
  rendering preserves conditional sequence meaning without invented defaults.
- External Finding 5 is implemented through the reviewed exact-file fallback
  after embedded output was observed truncated. The real retrieve, full file
  read and matching hash are recorded in `evidence.md`.
- Local Finding 3 is implemented: checkpoint instructions and Execute/Review
  consumers now preserve reliance boundaries and use linked correction batches
  without a lineage-wide successor quota.

The correction invalidates and repeats the affected runtime, fact-catalog,
distribution, updater/release, documentation and checkpoint checks only.
Automated correction evidence is ready for bounded Change Review. Actual
beginning-of-response placement, owner workflow burden, recovery usability and
Human Acceptance remain pending; none is inferred here.

Bounded Change Review exposed one related defect in the first correction:
renderers required branch/HEAD values but did not validate the supplied
observation envelopes. The one permitted exposed-defect batch now validates
each observation and requires explicit branch and HEAD definitions before
rendering. This remains External Finding 4's fail-closed correction and changes
no plan meaning.

## Bounded Change Review result

The corrected delivery is stable for owner Human Acceptance. Context-integrated
review compared both correction checkpoints with the stable plan and external
findings. All six accepted corrections are implemented within the reviewed
architecture, and the sole exposed-defect batch is resolved. No further material
implementation, plan, roadmap, archive-applicability, documentation, authority,
or complexity finding remains from the inspected correction.

The unchanged deltas preserve the previously reviewed explicit retirement and
complete governed-work modification, so the prior direct archive-applicability
comparison remains applicable. Strict validation and affected proof pass at the
corrected tip. This review result does not establish the two Human Acceptance
items. It authorizes no completion, archive, roadmap advancement, publication,
integration, release, or later-item execution.

## Superseding correction review — legacy session reconstruction

The preceding acceptance-readiness disposition was contradicted by the next
real supported submission. Retrieval correctly classified the pre-correction
temporary record as unusable, but submission re-read that record inside the
locked compare-and-swap boundary and rejected it before the documented
revision-zero reconstruction could replace it. The owner subsequently approved
one bounded correction cycle for this defect, its evidence, affected tests and
successor checkpoint.

The correction keeps the reviewed private file-backed architecture. Under the
exclusive per-session claim, only a record rejected by the semantic record
validators may be treated as absent, and only for an explicit expected revision
of zero. Malformed JSON, unsafe paths or permissions, and nonzero revision
claims remain fail-closed. A public retrieve/submit test now replaces a legacy
record missing the newer context binding and confirms that the replacement is a
valid revision-one candidate. This finding is implemented but does not restore
acceptance readiness until the successor is rechecked through Change Review.

### Stage 2 disposition

The correction checkpoint `4c3f3d896c4c46d4cfa473d152cb820fa7abae99`
is accepted as the smallest implementation-only remedy to this finding. Review
confirmed that recovery is restricted to validator-rejected records and an
explicit revision-zero claim inside the existing exclusive update boundary.
The actual supported session also recovered to a revision-one candidate. No
new material finding, plan change, architecture replacement, or later-roadmap
scope was identified. The delivery may return to owner Human Acceptance; that
disposition is not acceptance or completion.

## Human Acceptance correction disposition

The owner did not accept the delivered interface after inspecting its actual
agent journey. The owner approved the consolidated Stage 2 corrections recorded
in the third Change Update: complete owner review of agent-visible outputs and
documentation changes; a Governance and former-fact audit; YAML owner catalogs;
one ordered packet and one judgment submission; explicit semantic judgment
before inheritance; concise authority evidence and direct clarification on
permission uncertainty; detectable oversized-packet fallback; optional
temporary JSONL audit output; subtle rendering; and Pi-through-Paseo as a
separate production dependency. These findings change protected plan meaning
and therefore return through Plan Review before implementation.

### Plan Review Finding — packet input and unexpected truncation recovery

The third Update correctly requires an ordered packet and automatic fallback
for producer-measured oversized output, but two implementation-relevant details
remain incomplete. The CLI cannot embed or retrieve the newest owner message
under the retained no-raw-prompt boundary; its opening procedure must direct the
agent to interpret the current message already present in conversation. Also, a
packet measured below the qualified producer budget can still be truncated by
an unknown downstream layer. Preserve one private temporary copy of every exact
assembled packet and expose its identity and forced-file recovery near the
beginning of direct output, while still requiring the section manifest and end
marker. This is the one bounded exposed-defect batch for the third correction.

### Plan Review finding correction

The bounded Change Update resolves both defects without changing the approved
privacy or architecture boundaries. The packet now tells the agent to interpret
the newest owner message already present in its conversation; the CLI neither
accepts nor claims to embed raw owner input. The runtime must atomically preserve
an exact private copy of every assembled packet, put its identity and recovery
reference near the beginning of direct output, and require the agent to recover
and verify that copy if any expected section or completion marker is absent.
Measured oversized packets still use the same file route directly. No paginator,
prompt archive, service, hook, plugin, or second task protocol is added.

## External Plan Review of the acceptance-correction plan

External owner-operated Stage 1 inspected published checkpoint
`16df7a4e92757c7a65ce850c41b2c0fff28d875e` against the complete change
history, roadmap Item 1, implementation, deltas, and the owner-feedback record.
It separated two plan defects, one retained implementation defect, and pending
evidence or acceptance work. Local Stage 2 accepts all three findings:

1. **Conditional fact selection:** repository, worktree, Git, runtime, session,
   and committed-frame facts are the base selection, not a closed ceiling.
   Applicable target-dependent facts from the audited inventory use the same
   catalog and authoritative suppliers. Irrelevant suppliers do not run, and an
   unavailable applicable value remains unknown rather than becoming inferred
   lifecycle state, readiness, or authority.
2. **Accepted-result recovery:** the existing canonical private session record
   and bounded-output approach cover the response after a successful
   submission. If persistence succeeds but output is incomplete, recovery
   returns the accepted revision and deterministic rendering without applying
   the judgment again or creating a second result store.
3. **Nonzero exact retry:** the public path must recognize an identical replay
   after a successful submission from a nonzero predecessor revision and return
   the already accepted record without advancing state. New stale, changed, or
   conflicting submissions retain strict rejection.

The first two findings correct protected plan meaning; the third makes an
existing promised guarantee explicit for remediation. They reuse the selected
catalog, private temporary boundary, serialization, and output-recovery design.
They add no second consumer, history database, service, paginator, or general
retry protocol. Real transport proof, owner output approval, worktree-overlap
explanation, and separate Pi production qualification remain evidence or
acceptance work rather than additional implementation findings.

The normal change records preserve the external packet's material findings,
evidence, limitations, remedies, rejected larger mechanisms, and relationship
to owner intent. That is sufficient source preservation; retaining the complete
transport packet separately would duplicate the owner-feedback record and these
canonical dispositions without preserving additional consequential reasoning.

## Finding 1: Temporary integration is supported only on the observed path

- **Status:** limitation retained for Change Review and Human Acceptance.
- **Observation:** this Codex-through-Paseo launch exposes complete bindings and
  accepts private session state without permission changes.
- **Limit:** automatic invocation, newest-message detection, compaction, fork
  recovery, Pi, and direct Codex use are not established.
- **Route:** retain direct lifecycle entry and return through Plan Review if
  real use repeatedly misses invocation or visible placement.

## Finding 2: Visible placement remains partly owner-observed

- **Status:** Human Acceptance pending.
- **Observation:** the requalified header appeared in an actual assistant
  commentary response and deterministic rendering tests pass.
- **Limit:** execution cannot decide whether the interaction reduces owner
  reconstruction or whether all expected surfaces are usable. CLI and test
  output are not substituted for that decision.
## Bounded Change Review of the agent-journey correction

### Review Finding 1: temporary audit omitted failed operations

The delivered optional audit recorded successful retrieval and submission but
allowed validation or stale-submission errors to escape without an audit event.
That contradicted task 7.7 and the reviewed audit contract. The correction wraps
the public action boundary, appends a sanitized operation/error-code event when
audit mode is enabled, preserves the original failure, and stores no prompt or
transcript. This is an implementation-only correction within the reviewed plan.

The bounded recheck found no additional material correctness, completeness,
documentation, roadmap-alignment, archive-applicability, security, privacy, or
lasting-complexity defect. Human Acceptance remains pending and is not inferred
from tests or this review.
# Final owner refinements — 2026-09-14

The safety correction is reusable across governed task and transition changes,
not confirmation-specific. Existing workflow records carry its scope and reliable
sources; activation cannot depend on the mechanism being changed.

ER-08's remedy is refined by the owner's original simplification intent:
interpret input and routing once, with potentially multiple authority effects.
Do not add mandatory Question/Feedback/Direction labels, a second classifier or
ordinary-operation submissions. Preserve their existing safeguards and consumer
compatibility. Sources: roadmap.md, Selected and confirmed decisions; references/
2026-09-12-cli-agent-actions-architecture-source.md, lines 74–88. This changes the
proposed remedy, not the external report or its observed defects.

## Delivery Review Finding — incomplete full-Governance fallback

- **Source:** Context-integrated Change Review of execute checkpoint
  `2a0f4eae22e48bbd4eeeab9ec28d05a5039b7a54` against Task 9.15 and the stable
  design fallback contract.
- **Status:** Accepted, blocking implementation defect; response class is one
  bounded exposed-defect correction through Change Execute.
- **Finding:** The delivery added the project configuration reader, safe
  default, current-owner override, and runtime documentation, but canonical
  Governance and the lifecycle entry kernel do not define when the fallback is
  activated, how its affected scope and reliable sources persist across turns
  and handoffs, or what exact owner decision restores confirmed-frame use.
- **Correction:** Add the minimum canonical Governance rule and thin managed
  kernel entry instruction. Full Governance is the absent/malformed safe
  default, current owner safety direction takes precedence, affected scope and
  last reliable sources survive turns and handoffs, the affected mechanism
  cannot approve itself, and restoration requires an explicit scoped owner
  decision after reviewed delivery and applicable acceptance. Add focused
  source/config assertions and repeat only affected checks.
- **Boundary:** No controller, registry, hook, service, authority source,
  lifecycle phase, roadmap effect, or automatic restoration is authorized.
  Existing execution authority covers this exact within-plan correction and
  its return to the originating Change Review.

### Bounded correction recheck

The correction is resolved. Canonical Governance now owns activation, the
absent/malformed safe default, current-owner precedence, persisted affected
scope and reliable sources, self-approval prohibition, and the exact reviewed-
delivery/acceptance/owner-decision restoration gate. The synchronized managed
kernel is a thin entry summary. Focused runtime, documentation, distribution,
strict OpenSpec, and whitespace checks pass. No second defect, plan change,
roadmap effect, or lasting mechanism was introduced.

Stage 2 finds the corrected delivery stable for Human Acceptance. The 44 delta
operations remain unchanged and archive-applicable; all 56 CLI-tracked tasks
are complete. Automated Evidence 1–5 supports the bounded claims recorded in
`evidence.md`. Automatic invocation, host newest-input detection, compaction or
fork recovery, other harnesses, production readiness, and owner-perceived
burden remain explicit limitations rather than delivery claims.

## XCR external return — superseding Stage 2 disposition

The delivery at `7f6828208f27171176fbdcd96a8fc70a2572a512` is not
acceptance-ready. This disposition supersedes the preceding blanket stability
and completion conclusions, not valid narrower observations. The owner supplied
an External Governed Work Packet for Change Review Stage 1, repository
`Domestic0641/openspec-governance-kit`, against stable reviewed-plan baseline
`18efa5783286fd6af3dddc7fcdc72d4de4fd7a33`. It is owner-operated read-only
advice, not an internally dispatched reviewer or implementation authority.

### Source, applicability, and authority

Human entry reuses the external assessment without redispatch. Its scope was
the complete Item 1 delivery, all 56 tasks, AE claims, 14 fact definitions,
runtime, schemas, catalogs, documentation, Governance/entry consumers, snapshot,
roadmap relationship and ER-01–ER-14 corrections. The external reviewer did not
execute Node/OpenSpec suites or inspect private session data. Its model identity
is unavailable. Local inspection confirms the clean named tip, its direct parent
`18efa578`, the active full-Governance setting, and the source contradictions
described below. The local probes and their limits are in `evidence.md`.

All XCR items are accepted as current blockers to the affected delivery or proof
claim. Their remedies preserve the approved outcome; the owner now expressly
authorizes a plan-only reconciliation and renewed Plan Review, then a stop for
execution authority. Exact direction: “authorize plan update. then pause for
execution authorityy.” This replaces any earlier prospective Execute permission.
The correction route is Change Update -> Plan Review -> owner execution decision
-> authorized Change Execute -> originating Change Review. No implementation,
Human Acceptance, completion, archive, publication or roadmap advancement is
authorized now. This new plan-only run does not waive the review convergence
limit for a later execution run.

### XCR-01 — complete canonical procedure

High/blocking; accept, local implementation correction with plan/proof
clarification. `action.mjs` extracts the rule at `Understand the governed frame`
only until the next level-two heading, omitting the actual frame/routing
procedure. Byte integrity and a heading-presence test cannot establish semantic
completeness. Require independently inventoried bounded canonical units, unique
coverage and conditional lifecycle/standard retrieval. Removing or duplicating
a required unit must fail; authority, requalification, lifecycle and stop
scenarios separately challenge its meaning. A universal Governance dump is not
the selected remedy. Affects 8.2, 8.7, 9.4, 9.12, 9.16 and AE2.

### XCR-02 — executable per-fact registry

High/blocking; accept, local implementation correction with plan/proof
clarification. Catalog supplier categories and string paths do not bind the
hardcoded supplied/values objects and validator switch to actual per-fact
execution. The schema/change projections also omit promised identity/source
meaning. Require the existing finite registry to bind each fact's collector,
selection, projection, validation, provenance, failure, freshness and
applicability to actual functions; YAML selects registered identities, never
executes code. Mutated unsupported declarations must fail or yield the declared
typed diagnostic, and generated documentation must trace fact ID to code.
Affects 8.4, 8.7, 9.5, 9.6, 9.16 and AE2. No dynamic plugin or generic interpreter.

### XCR-03 — decision-bearing packet binding

High/blocking; accept, local implementation correction with plan/proof
clarification. Current context identity covers facts, revision and selected rule
hashes but not action/procedure, submission contract or schema contents. Preserve
the repaired foreign-path and byte checks; bind the complete decision-bearing
contract, including procedure order and schema identities/digests. Change only
procedure or schema while keeping observed facts equivalent and require the old
packet to be refused as stale. Affects 8.1, 8.2, 9.3, 9.16 and AE1–AE2.

### XCR-04 — authority and unresolved invariants

High/blocking; accept, local implementation correction with plan/proof
clarification. Local validation accepts all four admitted/active × none/unresolved
combinations. An unresolved section may also lack a reason and returns a generic
clarification instead of the actual missing decision. Reject those combinations;
require non-empty reason and exact missing owner decision, unchanged accepted
revision and permitted read-only continuation. Check later resolution cannot
inherit unresolved authority. Affects 8.3, 9.7, 9.11 and AE1/AE4.

### XCR-05 — projection currentness and historical recovery

High; accept, local implementation correction with plan/proof clarification.
Omitted compatibility silently inherits the predecessor even after semantic
replacement; equality of authority sequence alone does not establish scope,
gate, phase, mode or checkpoint currentness. Require explicit reconsideration
of affected projections or safe mechanical derivation. Independently change
target, action, authority scope and HEAD and reject stale carry-forward. Label
retry/recovery historical and qualify fresh observations, including dirt,
before present reliance. Affects 4.3, 9.11 and AE1/AE4.

### XCR-06 — no-action and ordinary-operation boundary

High; accept, local implementation/documentation correction with plan/proof
clarification. Governance allows no-action input without forced classification,
but YAML/schema/guide describe only OPERATE or BUILD/CHANGE; runtime accepts
OPERATE before validating its declared required fields and sends unknown
classifications into development. Use the already-approved no-submission
boundary for ordinary operations and questions, retain contextual handling of
authority-changing mixed input, and reject unsupported submitted classifications.
Align the kernel, YAML, schema, CLI and guide. Do not add a new message taxonomy
or second classifier. Affects 8.5, 9.8, 9.12 and AE1/AE2/AE4.

### XCR-07 — audit journey and partial success

High; accept, local implementation correction with plan/proof clarification.
Current events omit judgment attempts, unresolved/operation results, complete
render references and actual exits; audit failure after persistence throws as
if the operation simply failed. Inline YAML comments turn `true` into a string.
Require a finite correlated event contract, actual command exits, packet and
revision identity, validation/rejection/result and rendered input/output
references. Return the accepted revision plus audit failure after storage
succeeds. Check persistent configuration directly with LF/CRLF, full-line and
inline comments, environment 1/0 and unset. An ordinary operation outside this
CLI has no synthetic audit event. Preserve private temporary storage, redaction,
retention/cleanup and no raw chat. Affects 7.7, 8.6, 8.8, 9.10, 9.16 and AE1–AE2.

### XCR-08 — fallback precedence at thin consumers

High/blocking; accept, local documentation/governance-consumer correction with
plan/proof clarification. The canonical fallback exists, but the managed kernel,
template and Review entry instruct unconditional CLI invocation before it.
Every affected thin entry must put the exception before normal invocation and
explicitly suppress qualification/rendering reliance on the affected mechanism.
Inspect supported lifecycle entries under fallback without invoking it; test
normal use separately only after explicit scoped restoration. Runtime probes
under fallback are diagnostics, never governance qualification. Affects 4.4,
8.7, 9.12, 9.15 and AE2/AE4/AE5.

### XCR-09 — lost reviewed predecessor

High governance/evidence defect; accept, record correction and future successor
discipline. The preceding review cites `2a0f4eae22e48bbd4eeeab9ec28d05a5039b7a54`,
but the externally inspectable lineage has `7f682820` directly above the plan
baseline. The external reviewer could not obtain the earlier tree. It cannot
serve as preserved review proof. Do not rewrite or recreate history: preserve
published and now externally reviewed `7f682820`, use linked successors, and
repeat the affected substantive review against an available exact checkpoint.
This records the earlier preservation failure without retroactive authorization.
Affects 4.2, 6.3, 9.14, AE3 and the prior review-completeness claim.

### XCR-10 — production snapshot reparse guard

Medium; accept as a current promised-contract/proof blocker, local implementation
correction with plan/proof clarification. `writeSnapshot` validates the input,
then writes rendered YAML without reparsing it. Existing round-trip tests remain
useful but do not protect the production boundary. Require render -> parse ->
validate and meaning equality before atomic replacement, preserving prior bytes
on failure. Affects 4.1, 9.2 and AE3.

### XCR-11 — overclaimed task and evidence completion

High evidence defect; accept, plan/record correction followed by future delivery
evidence reconciliation. The checked ledger and AE summaries overstate coverage
of the contracts above. Reopen affected obligations, retain passing suites only
for their actual assertions, supersede blanket completeness and defer HA1–HA3
until deterministic blockers and independent delivery review are resolved.
Affects 9.13, 9.14, 9.16 and AE1–AE5. Planning repairs no implementation defect.

### Preserved evidence, alternatives, and source-preservation result

The external report established no new defect in the corrected snapshot's
permission shape, session partition/update lock, nonzero retry mechanism,
foreign-path refusal, file transport/integrity, Git leading spaces,
absent-versus-read-error distinction, extra sequence-condition rendering, or
the existence and current selection of canonical full-Governance safety.
ER-01 and ER-09 are substantially resolved within its inspected scope; ER-02,
03, 06, 07, 11 and 12 are only partly resolved; ER-04, 05, 08, 10, 13 and 14
remain incomplete or unproved. These positives are source observations, not
independently repeated runtime results or acceptance.

Normal owning records preserve the packet's useful reasoning: all eleven
mechanisms, consequences, severities, affected obligations, remedies, proof
criteria, positive observations, provenance, limits and revisit conditions are
retained here and in the evidence/plan correction. No separate packet copy is
needed; this is a curated attribution, not a verbatim transcript. No hidden
reasoning or private session information is retained.

One consolidated correction fits Item 1. Retain one action, one private session
store, bounded instruction composition and the finite fact registry. Merely
narrowing claims would leave already-approved safety and correctness unmet;
isolated one-finding patches would miss shared contract interactions. Do not add
a router, workflow engine, database, daemon, host integration or second harness.
No roadmap change is indicated. Revisit that route only if a remedy changes the
outcome, architecture, permission, burden or later-item ownership.

### Qualified plan-only correction packet

Change Update may revise existing `proposal.md`, `design.md`, `tasks.md` and
the three existing delta specs only where necessary to express the accepted
XCR corrections, plus these owning findings/evidence records and the root
checkpoint snapshot. The smallest current correction clarifies the existing
design and proof, reopens affected tasks and preserves the already-sufficient
delta requirements unchanged. Preserve AE1–AE5 and HA1–HA3 identities, full
Governance safety, source plan `18efa578`, published delivery `7f682820`,
unchanged roadmap and all exclusions. Validate schema-reported planning
completeness, task coherence, strict validity, delta applicability, documentation
coherence and exact owned diffs. Finish this Review checkpoint before Update;
finish Update before Plan Review. Stop after stable Plan Review for execution
authority; do not infer it from this direction or earlier Execute instructions.

## Plan Review return for the XCR planning correction

Plan Review assessed `2b704c5de2e233c861eed6b570be773e193213e9`, the
plan-only successor to source Review `6725ca91`, against the stable plan
`18efa578`, the XCR disposition and roadmap Item 1. The revised plan is stable
and Apply-ready; execution remains explicitly unauthorized. This result closes
the planning clarification only. XCR implementation and delivery-proof defects
remain open and Human Acceptance is not ready.

The automatic Update handoff is bounded and uses context-integrated Focused
review. Every changed planning surface and direct proof/documentation effect is
known; requirements, architecture, deployment, privacy, environment, owner
burden and acceptance meaning are preserved. The high-risk authority, packet
and currentness interactions justify focused challenge of the proof plan, not
relabeling unchanged requirements as new delivery. The code remains defective;
that uncertainty is explicit future work rather than a hidden planning premise.
Reversible planning/record changes add no external effects. File or task count
does not determine this scope classification. No isolated reviewer was selected
or dispatched, and this plan review does not replace independent delivery review.

Stage 1 compared the complete revised proposal, design, task ledger and three
unchanged delta specs with the exact XCR remedies and source objective. The
closure details preserve the finite fact registry, source-bounded procedure,
one judgment, private state and agent-owned authority. Packet-byte tests cannot
substitute for contract binding or semantic coverage; explicit negative cases
now state those missing obligations. Configuration audit proof includes actual
persistent settings and partial success, rather than only error logging.
Historical recovery and full-Governance qualification remain separate from
current normal reliance. The task ledger no longer claims these repairs exist.

Stage 2 retains all XCR dispositions. No new plan-blocking finding was identified
in this bounded correction. The credible smaller alternative—reopening boxes
without clarifying their proof—would preserve the source failure in which tests
pass without exercising the contract. The added design details and AE expected
results close that planning gap without another mechanism or test framework.
Documentation ownership stays with canonical Governance/Operations, thin entry
consumers, the focused runtime guide and the generated fact trace; the actual
planning passages are readable and distinguish planned work from current truth.
No roadmap change: Item 1 outcome, dependencies and later-item boundaries remain
accurate. No acceptance, production, completion or publication claim follows.

The complete-plan readiness and validation results are in `evidence.md`.
The next eligible action is owner-authorized Change Execute for this stable
plan, followed by the originating Change Review. The owner has not granted that
authority. Keep full-Governance safety active and pause here.

## External Stage 1 return at 54718001

The owner returned an External Governed Work Packet for whole-target Change
Review Stage 1 at exact delivery checkpoint
`54718001c6ff74600b9ccad0e900d5b5dc55667a`, against reviewed plan
`d1cf21f2febac96f81b9a2e5f7d642cddec341e9`. The reviewer had read-only remote
access and did not run the repository suites, OpenSpec diagnostics, or the real
Codex-through-Paseo client. Its source-level findings remain independently
useful; its references to 25/25 focused, 19/19 structural, and 109/109
integration results are supplied delivery evidence rather than rerun proof.

Stage 2 accepts six findings as one blocking, within-plan correction batch:

- **ECR-01 — fact registry contracts (`accept`, high, local correction):** the
  registry accepts supported-but-wrong freshness, failure, applicability, and
  value-contract declarations; supplier implementation strings are not bound
  to the registered collector; declared failure and freshness handlers are not
  invoked; and the CLI duplicates target-fact selection. Bind every fact to its
  exact declared and executable contract, derive selection from the registry,
  and prove invalid and supported-but-wrong mutations plus unsuccessful
  OpenSpec supplier results.
- **ECR-02 — judgment validation (`accept`, high, local correction):** runtime
  section checks accept values and properties forbidden by the public judgment
  schema. Validate the complete judgment before semantic processing and prove
  rejection of every schema-invalid root/section shape without session
  mutation.
- **ECR-03 — trusted checkpoint (`accept`, high, local correction):** submission
  overwrites the semantic `trustedCheckpoint` with observed Git HEAD. Preserve
  the explicitly qualified checkpoint and use HEAD only to detect agreement or
  drift. Prove equal, advanced-but-untrusted, and explicitly requalified cases.
- **ECR-04 — transitive schema meaning (`accept`, high, local correction):** the
  packet digest binds three top-level schemas but omits their local `$ref`
  dependency closure. Bind the finite deterministic closure and prove that a
  referenced-only schema change invalidates the old packet.
- **ECR-05 — triggered instructions and independent inventory (`accept`,
  medium-high, local correction):** the original routing truncation is repaired
  and all ten numbered core units are present, but triggered override and clear-
  communication units plus independent inventory proof remain incomplete.
  Preserve bounded composition, add the triggered units through the existing
  rule mechanism, and prove missing/duplicate core and triggered identities.
- **ECR-06 — completion evidence (`accept`, high, local correction):** the
  all-complete task and AE posture is contradicted by ECR-01 through ECR-05.
  Reopen only affected obligations, supersede broad claims, and preserve valid
  transport, locking, YAML, snapshot, audit, fallback, recovery, and packaging
  evidence within its tested scope.

The findings preserve the accepted outcome, architecture, privacy, permission,
roadmap relationship, and Human Acceptance boundary. No plan or roadmap change
is indicated. The smallest complete implementation remains one action, one
private session store, a finite fact registry, bounded canonical instruction
composition, and deterministic packet/session contracts. If implementation
would weaken an accepted contract or add a consequential dependency, return
that decision to Review rather than extending this correction.

Normal owning records preserve the packet's material reasoning, severities,
consequences, remedies, proof criteria, positive observations, provenance, and
limitations. A separate packet copy is unnecessary. The owner approved record
incorporation and the consolidated correction batch after Stage 2 presented
this disposition. Preserve `54718001` unchanged and correct only through a
successor. Keep `governanceSafety: full-governance`; HA1–HA3 remain closed.

## External Stage 1 return at 693f71f8

The owner returned an External Governed Work Packet for fresh-context Change
Review Stage 1 at exact delivery checkpoint
`693f71f87b443f81922cd3ffe203696769f640c1`, against reviewed plan
`d1cf21f2febac96f81b9a2e5f7d642cddec341e9`. The reviewer inspected the ECR
correction and dependent whole-contract claims read-only. It did not run the
reported focused, structural, integration, OpenSpec, or real
Codex-through-Paseo checks; those remain supplied delivery evidence.

Stage 2 accepts the returned findings as one blocking correction batch:

- **F1 — fact execution semantics (`accept`, high, local correction):** exact
  registry/declaration binding is present, but successful contradictory
  OpenSpec identities remain ordinary values, several validators accept values
  weaker than their declared contracts, base supplier errors bypass registered
  failure behavior, and freshness handlers do not govern behavior. Complete
  the existing registry and add focused conflict, malformed-success,
  base-failure, and freshness cases.
- **F2 — judgment contract equivalence (`accept`, high, local correction):**
  the public boundary rejects the original malformed cases, but runtime
  admissibility and the schema closure still define different accepted sets.
  Use one authoritative structural contract for complete judgments and section
  replacement values, retain semantic authority and staleness checks outside
  that structural validation, and prove rejection before state mutation. The
  empty action-ID example demonstrates missing replacement validation against
  the governed-frame contract; the non-object compatibility sequence item is
  a direct schema/runtime mismatch.
- **F3 — canonical-rule applicability (`accept`, medium-high, plan correction):**
  the complete bounded text is present, but rule applicability is omitted from
  the emitted rule identity and context digest. The owner selected **always
  transport, conditionally apply**: transport the two bounded rule units on
  every packet, carry and validate their applicability conditions, and bind
  those conditions into packet identity. This clarification avoids a semantic
  pre-confirmation router while preserving the conditions under which the
  instructions apply. Route it through Change Update and Plan Review before
  implementation.
- **F4 — task and evidence closure (`accept`, high, local correction):** ECR-01,
  ECR-02, and ECR-05 remain partial, so ECR-06 and their dependent complete AE
  claims are contradicted. Reopen only tasks 10.1, 10.2, 10.5, and 10.6 plus
  directly dependent composite claims; preserve ECR-03 and ECR-04 as resolved
  and retain unaffected AE3–AE5 evidence within its recorded conditions.

The batch changes no roadmap outcome, sequence, dependency, or boundary. It
keeps one action, private session store, finite fact registry, bounded rule
composition, deterministic packet identity, full-Governance safety, and the
existing Human Acceptance boundary. HA1–HA3 remain closed until deterministic
delivery review is stable.

Normal `findings.md` and `evidence.md` records preserve the packet's material
conclusions, source checkpoints, remedies, counterexamples, limitations,
resolved portions, and route. A separate copy of the external packet is not
needed. Preserve `693f71f8` unchanged and use successors for the plan and
delivery corrections.

The owner approved these dispositions and the recommended F3 interpretation
with “Please proceed.” The authorized sequence is Change Update -> Plan Review
-> Change Execute -> originating Change Review. It grants no Human Acceptance,
completion, archive, publication, roadmap advancement, or restoration of the
ordinary confirmed-frame path.

## Bounded Plan Review after F3 clarification

Change Update returned corrected plan checkpoint `5e41147955401f79ade9453a1b46eb2c27b4d3c1`
from Stage 2 checkpoint `bc52e3f53eb20a277f27a198509ecf4d12f637b3`.
Automatic Preflight classified the correction as bounded Verification in the
presiding context; no fresh-context reviewer was dispatched.

The corrected plan is stable. Design, the `agent-action-runtime` delta, and
tasks now agree that each packet always transports one copy of the bounded
owner-override and clear-communication rule units, preserves and validates
their applicability conditions, applies them only when those conditions hold,
and binds condition changes into packet identity. The plan explicitly excludes
a semantic pre-confirmation router. Tasks 10.1, 10.2, 10.5, and 10.6 are open
and cover the accepted correction batch without reopening ECR-03 or ECR-04.

The simpler implementation-only wording would leave the earlier plan
ambiguity unresolved. The retained design paragraph, requirement scenarios,
and task changes are the smallest complete planning surfaces needed to make
the protected interpretation testable. No proposal, roadmap, dependency,
architecture, permission, safety-mode, or Human Acceptance change is needed.

The stable plan returns to the owner-authorized sequence: Change Execute ->
originating Change Review. Execution must preserve `693f71f8` and this reviewed
plan lineage, modify only the reopened correction surfaces and directly
dependent evidence, and keep HA1–HA3 closed.

## Originating Change Review after F1–F4 correction

Change Execute returned `98a17d015807736a50a55b4c5d2a7e921671aef4`
for bounded review. Stage 1 found one remaining F2 hardening gap: the admitted
schema evaluator could ignore an unfamiliar future keyword, and the packet
descriptor schema required field names without defining their types. The
existing correction authority covered this newly exposed defect. Execute
preserved `98a17d01` and returned linked successor
`61b96068c4ff8702ebfc833412f7b8609098e228` with unknown-keyword refusal,
typed packet fields, and focused proof.

Stage 2 finds the combined correction stable for Human Acceptance:

- **F1 / ECR-01 (`accept`, resolved within tested conditions):** declared
  value, conflict, failure, and freshness behavior now governs target results,
  base failures, and attempted observation reuse.
- **F2 / ECR-02 (`accept`, resolved within tested conditions):** the admitted
  JSON Schema closure governs complete judgment and replacement structure;
  unsupported schema keywords fail closed. Later authority, agreement,
  staleness, packet-identity, and CAS checks remain semantic/runtime controls.
- **F3 / ECR-05 (`accept`, resolved within tested conditions):** every packet
  carries the two bounded conditional rules once, preserves their validated
  applicability, and binds it into context identity. Conditions govern use;
  no pre-confirmation semantic router was introduced.
- **F4 / ECR-06 (`accept`, resolved):** all 62 tasks are complete, the affected
  evidence claims match the corrected behavior, ECR-03/ECR-04 remain resolved,
  and unaffected AE3–AE5 evidence retains its earlier limits.

The final correction preserves the reviewed plan, roadmap Item 1, architecture,
permissions, privacy, recovery, full-Governance safety, and production boundary.
No roadmap change or further implementation correction is indicated. HA1–HA3
remain explicit owner decisions because deterministic evidence cannot decide
workflow usability, recovery clarity, instruction completeness, or burden.


## Comprehensive external review at 6ebe7245

The delivery is **not ready for Human Acceptance**. This entry supersedes the
blanket stability/closure conclusions in “Originating Change Review after
F1–F4 correction”; it preserves earlier results only within their actual scope.
The owner supplied comprehensive external Stage 1 advice at
`6ebe7245fa225dc75e2d57bfc0295b54651732a7` and then supplied the requested
attachments. This human entry authorizes local review, records and checkpointing,
not another implementation batch. Stage 2 preserves the original WCR labels.

The [complete external packet and coverage register](evidence/external-review-6ebe7245/README.md)
are retained as attributed noncanonical sources alongside the independent
reproduction bundle. Local reproduction and provenance are in
[evidence](evidence.md#comprehensive-external-review-at-6ebe7245).

### WCR-01 — Schema admission and runtime conformance

**Accept; high; local correction; blocking and unresolved.** All ten supplied
probes reproduce against eight files identical to the actual checkout. The
public judgment accepts an undeclared own `packet.toString` field; the schema
and frame validator disagree on empty relationship kind. Boolean false, false
items and ref siblings are incorrectly admitted, while unsupported constructs
are checked only on traversed branches. Ordinary valid/invalid controls behave
correctly. Unknown extension keywords are a separate OSGK strict-subset promise,
not a claim that standard JSON Schema must reject extensions.

Correct `contracts.mjs` and the finite public schema closure together: use own
properties, eagerly admit the entire supported closure, and either implement
or explicitly refuse each construct. Preserve semantic authority validation,
private packet binding and CAS. Recommend the bounded existing validator for
this repair; a library could reduce standards-maintenance burden but adds a
packaging/dependency decision and is not authorized here. Align the relationship
schema with the existing nonempty runtime contract without weakening the latter.
Prove both structural directions with valid, malformed and supported-but-wrong
values, absent optional branches and transitive-only substitutions. Reopen
F2/ECR-02 and dependent AE1 closure.

### WCR-02 — Selected fact values

**Accept; high; local correction; blocking and unresolved.** Local supplier
fixtures reproduce ordinary `{}` health without typed failure, dropped runtime
compatibility status and dropped Apply state. The actual successful preflight
returns Doctor `healthy`/`status`, version and readiness information. The
registry promises more than its projections and validators enforce.

Reconcile all 14 selected definitions with real suppliers, projections,
validators and failure behavior in `facts.mjs` and the existing fact catalog.
Restore promised useful fields; retain workflow-owned discoveries with their
owners. Include identifier types and artifact dependency entries in the same
family check. Use valid, empty, wrong-type, contradictory-success and failed
supplier cases. Preserve correct declaration binding, conflicts and freshness.
Reopen F1/ECR-01 and dependent AE2, with generated fact documentation and the
guide updated through their existing owners as needed. No retired pilot revival
or unconditional supplier collection is approved.

### WCR-03 — Currentness before unresolved return

**Accept; medium; local correction; blocking and unresolved.** The public
command dispatcher returns ordinary unresolved output for expected revision 99
against source revision 0 and after observation/schema changes. It performs no
accepted-state mutation; the defect is a stale diagnosis, not authority escalation.

Move shared source-revision, issued-context and latest-revision validation ahead
of unresolved response in `governance-confirm-frame.mjs`, while preserving the
explicit historical exact-retry exception. A stale submission must identify the
retrieval/reconstruction route. Prove unchanged-current unresolved, wrong
expected revision, advanced accepted revision, applicability-only change,
transitive schema change and consequential observation change. The latter
fixture changes were sequential, not independent single-variable experiments;
remaining variants are correction proof obligations. Preserve valid CAS and
schema-closure hashing. Reopen affected AE1 and currentness proof only.

### WCR-04 — Unresolved display

**Accept; medium; local correction; blocking and unresolved.** Actual unresolved
responses have no rendered display. The runtime delta, design rendering decision
and guide require unresolved output beginning `Governed Frame`.

Add a truthful non-admitted display to the existing dispatcher/renderer response,
showing unresolved meaning and required decision without fabricating current
authority. Distinguish any historical accepted frame. This fulfills the existing
requirement; excluding unresolved rendering would change protected meaning and
must return for plan assessment. Verify public output, then observe its placement
in the supported client under the diagnostic fallback. Reopen affected AE4 and
HA preparation; no automated check supplies HA1–HA3.

### WCR-05 — Successful snapshot audit

**Accept; medium; local correction; blocking and unresolved.** With audit enabled,
a successful dispatcher snapshot write persists bytes but leaves the existing
audit trace unchanged. The finite audit definition also lacks a snapshot event.

Use the existing correlated audit boundary in the dispatcher and `packet.mjs`,
recording snapshot outcome and command exit. After a successful write, report
any audit failure separately and preserve the persisted-result truth. Prove
success, correlation and failure after persistence; keep existing accepted-state
plus audit-failure behavior. Reopen affected AE2/ER-10/XCR-07 only. No new audit
service, permanent log or synthetic non-CLI event is needed.

### WCR-06 — Historical checkpoint and proof attribution

**Accept with narrowed local evidence; high; local correction; blocking and
unresolved.** External unavailability remains the reviewer's reported observation.
Locally `61b96068…` exists, has parent `98a17d01…`, has no containing ref, and is
not an ancestor of the reviewed target. The reflog records its creation followed
by amendment to `6ebe7245…`. The trees differ only in findings, evidence and
snapshot attribution, so source equality supports reuse of narrowly matching
code observations but cannot authenticate old test runs or repair ancestry.

Also, referenced `5e411479…` and older `2a0f4eae…` resolve locally outside the
reviewed ancestry. Their external availability is not newly established. The
review preserves authentic extra objects in the linked evidence pack without
creating refs or changing history. This closes local source-loss risk within
this retained evidence, not the historic lineage or test-attribution defect.
Reconcile owning records and snapshot attribution during authorized correction;
repeat dependent proof at an actual immutable successor. Do not invent history,
replace an old SHA silently, or force-push. Reopen real-lineage AE3 and dependent
readiness; retain the valid production snapshot round trip and trusted-checkpoint
separation. Historical test execution remains unverified beyond existing records.

### Consolidated response, authority and return route

All six are current approved-contract defects, not six new improvement projects.
**No roadmap change** is indicated: Item 1 still owns the bounded complete
journey; later CLI actions and Pi production qualification remain separate.
The minimum sufficient repair retains one action, private session store, finite
facts/rules, explicit semantic judgment, CAS, historical recovery and snapshot
association. Splitting these repairs would not yield independently useful safe
outcomes. A broader validator framework or new dependency is not necessary to
close these examples; reconsider only if the finite admitted contract cannot
be maintained coherently. Owner-led interface evolution remains legitimate;
these failed existing promises are not relabelled as new preferences.

The proposed single correction covers the runtime modules and schemas named
above, existing focused tests, fact generation and affected runtime guidance,
and owning task/evidence/snapshot attribution. Reconcile tasks 10.1, 10.2 and
10.6, currentness obligations, unresolved rendering obligations and 8.6/9.10 audit
claims against the complete plan; do not blindly uncheck all tasks or renumber
prior findings. Review changes only its records. AE1 is contradicted in part;
AE2 and AE4 are partial; AE3 lineage attribution remains blocked; AE5 retains
supplied packaging evidence with its original limits. F3's implemented bounded
rule transport and applicability identity, ECR-03/ECR-04 and unaffected codec,
binding, recovery and filesystem evidence remain scoped support.

The recorded F1–F4 sequence already used its initial correction (`98a17d01`) and
newly exposed-defect follow-up (`61b96068`, later amended). Under Review's
correction-limit rule, this return does not reset that history. **One owner
decision remains:** authorize a requalified consolidated WCR-01–WCR-06 correction
through Change Execute and return to originating Change Review. No execution
starts from this advice alone. A new dependency, weakened requirement or other
protected-meaning change returns to Stage 2 and, if authorized, Change Update ->
Plan Review -> Execute -> originating Review. Keep full-Governance safety,
HA1–HA3 pending, no normal-path restoration and no completion, archive,
publication or roadmap advancement. After corrected review is independently
stable, present the actual supported journey and remaining owner observations.

## WCR-01–WCR-06 correction delivery

The owner authorized the consolidated implementation with “approve correction
but stop at review.” Change Execute implemented the six accepted findings
without changing roadmap or protected plan meaning. The bounded runtime remains
one finite offline schema evaluator, one static fact registry, one private
session store, one dispatcher/renderer boundary, and the existing audit and
snapshot mechanisms. No dependency, service, hook, plugin, general schema
engine, retired Plan Review consumer, Pi implementation, or later roadmap item
was added.

- **WCR-01:** candidate resolved. Schema admission now walks the complete
  supported transitive schema before instance validation, handles Boolean
  schemas, evaluates `$ref` siblings, applies false `items`, uses own-property
  membership, and aligns nonempty relationship kinds in the public schema.
- **WCR-02:** candidate resolved. The selected fact family now enforces typed
  runtime/session identifiers, Doctor health, runtime compatibility, artifact
  dependency IDs, and Apply state. Projections preserve the fields promised by
  their definitions; malformed success uses the existing typed failure route.
- **WCR-03:** candidate resolved. An unresolved result is returned only after
  the expected/source/latest revision and freshly assembled context agree.
  Changed observations, applicability, or transitive schema content require a
  fresh packet. Historical retry behavior remains separate.
- **WCR-04:** candidate resolved. Current unresolved results now include a
  deterministic non-admitted `Governed Frame` display with missing decisions,
  permitted continuation, current observations, and truthful historical-frame
  labeling.
- **WCR-05:** candidate resolved. Successful public snapshot persistence and
  its command exit use the existing correlated audit boundary. A later audit
  failure preserves and reports the written path.
- **WCR-06:** candidate resolved for current delivery provenance. The new
  correction and its checks are bound to the real successor of Stage 2
  checkpoint `48301622`; no earlier test result is reassigned. The preserved
  historical object pack and prior limitation remain evidence. Historic
  execution of the old `61b96068` tests remains inconclusive and is unnecessary
  for the new correction claim.

These are execution results awaiting automatic Change Review. F3, ECR-03,
ECR-04, valid codec/filesystem/CAS behavior, and earlier packaging evidence are
preserved within their recorded limits. HA1–HA3, normal confirmed-frame
restoration, completion, archive, publication, and roadmap advancement remain
closed.

## Correction Change Review

Change Review inspected immutable delivery
`3fb2bdb8529961e2f5f636ca6deed4ef99955c27` against the complete
`confirm-governed-frame` plan, the comprehensive external packet, and the
preserved conclusions and limits above. The first exact-commit pass found one
remaining WCR-01 gap: eager traversal did not yet reject malformed keyword
values, and Boolean `contains` or `then` could be skipped. That defect was
corrected within the approved contract family before the immutable delivery
was established. Tests now cover those substitutions and the corresponding
JSON Schema number and structural-equality semantics.

No material technical finding remains in WCR-01–WCR-06 at the reviewed
checkpoint. AE1, AE2, and AE4 are supported for the corrected deterministic
conditions; AE3 is supported for this real successor and its preserved
attribution without retroactively authenticating unavailable historical test
runs; AE5 retains the fresh repository-suite evidence and its recorded
platform limits. The narrower preserved F3, ECR-03, ECR-04, CAS, binding,
recovery, codec, filesystem, and packaging conclusions remain unchanged.

The delivery is technically stable for owner observation, but this review does
not decide Human Acceptance. HA1–HA3 remain pending, including the real
Codex-through-Paseo journey and owner assessment of burden, recovery, canonical
instruction use, and fact migration. Per the owner's instruction to stop at
review, Change Complete, archive, publication, roadmap advancement, and normal
confirmed-frame restoration are not authorized or started.

## FRESH-01–FRESH-03 cumulative correction

The owner returned an external whole-target Stage 1 packet for checkpoint
`c46c9f129c1c4fb8e208c695bd1a71cdd924e7e7`, imposed an explicit convergence
limit, and then authorized the consolidated correction with “approve
correction.” Stage 2 reproduced all three findings and accepted them as one
newly exposed defect batch. The external source reasoning is preserved here
and in the execution evidence; a separate copy is unnecessary because the
requirements, counterexamples, limits, dispositions, and return conditions are
all retained in their owning records.

FRESH-01 reopens WCR-01, task 11.1, the affected part of 10.2, and AE1. Its
invariant is correct semantics for every admitted keyword and combination in
the finite Draft 2020-12 subset. FRESH-02 reopens WCR-04, task 11.4, affected
renderer/journey proof, and AE4. Stage 2 preserved the accepted specification:
unresolved output must represent action, authority, and sequence truthfully as
not currently qualified. FRESH-03 reopens ER-09/task 9.9 and the affected
filesystem evidence. Its invariant is containment and safety qualification
before any creation, chmod, write, append, or replacement through every shared
private-runtime and snapshot path.

The implementation retains the finite evaluator and adds order-independent
recursive JSON equality, Unicode-code-point length, stricter schema-form and
dialect admission, and composition checks. Unresolved rendering now names all
three required fields as not currently qualified, without borrowing historical
values. Filesystem operations qualify every existing ancestor before mutation;
session storage now uses the shared helpers, file inspection creates no parent,
and repository snapshots use the same ancestor boundary with their public-file
permission policy.

WCR-02, WCR-03, WCR-05, current-successor WCR-06, F3, ECR-03/ECR-04, fact
semantics, currentness, audit outcome semantics, CAS, binding, codec, and
unaffected packaging evidence remain reusable within their existing limits.
The new proof supports the corrected deterministic portions of AE1 and AE4 and
replaces the invalidated ER-09 filesystem assumption. It does not establish
Human Acceptance or prove resistance to hostile concurrent ancestor replacement
beyond the bounded user-private threat model already recorded.

**correction delivered; pending independent whole-change review.** HA1–HA3,
normal-path restoration, completion, archive, roadmap advancement, and any
claim of stability or acceptance readiness remain closed. Exactly one fresh
comprehensive review must assess the whole target. Any later material defect
family triggers the recorded convergence/requalification stop rather than
another bounded correction cycle.

## CR-FRESH-04 — Stage 2 and convergence decision

The owner returned the external whole-target Stage 1 packet for
`38b5b4f2b4fad54a024793d73c6882a3fa116752` and directed local Stage 2 only.
Stage 2 reproduced the reported defect by calling production `writeSnapshot`
in a disposable project. An existing `.osgk/governed-frame.yaml` symlink was
replaced with a regular file and the operation returned success. The outside
file's bytes, permissions and inode were unchanged. See the
[local proof and applicability record](evidence.md#cr-fresh-04--local-stage-2-evidence).

**Disposition: accept; Medium, blocking; implementation and evidence overclaim.**
The governing response is a `local correction`, but permission to implement it
is **pending owner decision after convergence/requalification**. This is not an
automatic Execute handoff. The accepted runtime delta's ER-09 scenario requires
refusal before writing or changing permissions when an existing snapshot path
contains an escaping symlink. Replacing that link contradicts the requirement
even though it does not overwrite the outside file. No arbitrary outside-file
overwrite, privilege escalation or hostile concurrent race is established.

FRESH-03 / ER-09 remains partially implemented. The completion claims for task
9.9, task 12.3 and their dependent reconciliation in 12.4 are contradicted to
this extent; checked task marks remain historical implementation assertions,
not current proof. Review does not edit tasks. AE3 is partial/contradicted for
snapshot filesystem safety. The original ancestor protections remain useful.

### Convergence stop and current authority

The recorded condition following FRESH-01–03 required exactly one fresh
comprehensive review, with another material defect family triggering a stop.
This returned whole-target Stage 1 satisfies that review requirement and exposes
an incomplete member of the same explicitly required invariant. **The
convergence stop is triggered.** Small probable patch size does not grant a
further correction allowance. The prior correction approval has been consumed.

HA1–HA3 remain closed to presentation and unaccepted. Full Governance remains
controlling for this mechanism; the reliable sources are the directly consulted
Governance, Change Review skill, triggered standards, accepted plan and owning
records at `38b5b4f2`. Diagnostic probes do not restore confirmed-frame reliance.
Restoration still requires stable independent technical review, applicable
Human Acceptance and an explicit scoped owner decision. No implementation,
acceptance, restoration, completion, archive, publication or roadmap effect is
authorized by this record.

Roadmap classification: **no roadmap change**. Item 1 remains Active, with its
outcome unfinished and dependent Items 2–4 blocked on that foundation. This
finding changes neither the intended outcome nor the accepted bounded design.
The current architecture still has one action, finite YAML definitions and fact
registry, private live session state, explicit semantic judgment, file-only
packets, compare-and-swap/recovery, a root checkpoint snapshot, deterministic
rendering and full-Governance fallback. This defect supplies no reason to add a
daemon, database, general runtime or wholesale rewrite.

### Why the earlier closure account was insufficient

The accepted scenario already named unsafe snapshot paths. FRESH-03 and its
closure account named all four consumers and promised qualification before
side effects. The new helper correctly addressed ancestor traversal and the
session/private callers reused it. Snapshot writing, however, reused only the
directory helper and retained its separate replacement path. The snapshot
regression placed the link at `.osgk`; it never placed the link at the final
`governed-frame.yaml` entry. A list of consumers and passing ancestor cases was
therefore insufficient evidence for every path position and effect.

The recorded 39/39 focused, 19/19 structural and 120/120 integration results
remain observations of those inventories. They cannot establish a case absent
from their assertions. Five existing filesystem/snapshot controls passed again
locally while the production counterexample also reproduced. This demonstrates
the coverage distinction, without inferring hidden reviewer reasoning or why
any particular person missed it. Deeper causal attribution is unknown.

The proof reset must start with the accepted requirements, then enumerate
consumer, path position, existing state, first effect and failure preservation
before comparing that account to the implementation. The
[ER-09 assessment](evidence.md#er-09-proof-reset-assessment) below supplies that
bounded account for the owner decision. It is not independently certified,
implementation authority or a new permanent matrix framework.

### Owner options and recommendation

**A — One terminal correction after an independent proof reset (recommended,
conditional).** Preserve Item 1 and the accepted requirements. First have the
complete ER-09 account independently specified and challenged against the
accepted plan, including final targets and operation-owned temporary/lock
entries. Freeze expected outcomes and preservation assertions before production
mutation. Only then may a newly authorized Execute attempt make one coherent
ER-09 correction, reconcile its tests, guidance, tasks and evidence, and return
for independent whole-target technical review. Expected implementation surfaces
are the existing safe-files, snapshot, session and packet modules, their actual
callers where affected, the existing runtime tests and guide, and owning
change/checkpoint records. This is an area boundary, not permission to make
unrelated changes or broaden the security model.

A requires an explicit new exception to the consumed convergence allowance for
this target and terminal result. It does not waive ER-09 or another lifecycle
gate. The independent specification must resolve applicable permission repair,
cleanup and partial-persistence behavior before implementation; any needed
protected-meaning change returns to Change Review Stage 2 and the normal
Change Update -> Plan Review route first. If the terminal independent delivery
review finds another material deterministic defect, stop/defer Item 1 rather
than authorize another repair loop. Full Governance and closed HA gates persist
through the attempt. A successful review permits presenting acceptance, not
inferring it or restoring the mechanism automatically.

A best fits the present evidence: the missing check has a direct production
counterexample, the architecture still serves the outcome, and the failed proof
can be replaced with requirement-derived expectations using existing apparatus.
Its remaining cost and risk are one complete safety assessment, coherent repair
and independent review; there is no guarantee that this will establish stability
or owner-visible value. Another patch followed only by the same test totals
would not satisfy this option.

**B — Narrow snapshot responsibility through a plan correction.** Consider
keeping the root committed snapshot and its adoption contract while moving its
writing responsibility to the already governed checkpoint procedure, reducing
the public runtime surface. This is a candidate to investigate, not an approved
replacement design. Removing the public writer could reduce duplicated control
flow, but does not remove the need to refuse unsafe targets, preserve state and
prove commit association. A manual workaround that shifts repeatable work to
the owner would undermine the promised reduction in burden. Qualify the actual
simpler design through Change Review Stage 2 -> Change Update -> Plan Review,
then separately authorized Execute -> Change Review. Removing the durable anchor
or changing Item 1's outcome/dependencies also needs Roadmap Develop. No such
protected meaning or roadmap effect is selected now.

**C — Defer or stop Item 1.** Preserve the branch, experiment and evidence; keep
full-Governance operation and do not enable confirmed-frame governance. This
avoids further development cost but leaves continuity/burden reduction unproved
and Items 2–4 unable to proceed under the current dependency sequence. A formal
status, dependency or strategic change belongs to Roadmap Develop after exact
owner direction; it is not applied by this Review. No deletion, rollback,
archive, or historical rewriting is implied. Reconsider only with a new explicit
owner decision and a changed evidence basis, not a routine retry.

The owner decision is whether to authorize A's new terminal sequence, investigate
B's narrower plan, or choose C's deferral/stop. No option has been approved. The
recommendation depends on independent proof specification remaining bounded and
faithful to the existing contract; failure to establish that basis is a reason
to choose B or C, not to begin implementation anyway.

### Owner decision — approve A

The owner replied **“Approve A”** to the exact options above. This explicitly
authorizes the terminal exception to the consumed correction allowance, with
the retained gates and stop conditions recorded for A. It does not approve B or
C, waive ER-09, open Human Acceptance, restore confirmed-frame reliance, or
authorize completion, archive, roadmap advancement, integration or release.

The authorized sequence is:

1. publish this exact review successor once for external reliance and obtain an
   independent, read-only specification and challenge of the complete ER-09
   proof account before implementation;
2. return that packet to local Change Review Stage 2, which must verify the
   source, checkpoint, completeness, protected meaning and executable scope;
3. if the independent result is complete, bounded and requires no protected-
   meaning change, route one coherent terminal correction through Change
   Execute under the approved option-A area and evidence boundaries;
4. freeze a linked immutable correction successor and obtain one independent
   whole-target Change Review; and
5. if that review finds another material deterministic defect, stop/defer Item
   1 without another repair loop. A stable review may present HA1–HA3, but may
   neither infer acceptance nor restore the mechanism automatically.

The independent specification must settle the permission-repair, temporary and
lock-entry ownership, cleanup and partial-persistence expectations identified in
the existing proof-reset assessment. If it proposes a protected requirement,
architecture or roadmap change, the preauthorized Execute route does not apply;
Stage 2 returns the result through Change Update and Plan Review, or Roadmap
Develop as applicable. If the specification is incomplete or cannot remain
bounded, implementation stays stopped and the owner chooses B or C.

### Independent ER-09 specification accepted; terminal Execute admitted

The owner returned the independent proof-specification packet inspected at
`26d65411df07bf7d17536cf5920de714d800ec94`. Local HEAD matches; there is no
delivery drift or overlap. Stage 2 accepts its specification result within the
stated Linux/current-user, non-hostile-race scope. The packet is external
advisory work, not an internally isolated review or proof of corrected code.

All five inspected gaps are one ER-09 local correction: final snapshot target
qualification; packet verification creating missing storage; private and
snapshot writers deleting foreign temporary entries after exclusive-create
failure; and omission of group-write rejection at non-sticky ancestors. Lock
ownership is structurally sound and needs regression proof, not a new protocol.
The frozen specification in evidence resolves private mode normalization,
project snapshot permissions, temporary/lock ownership and append failure
semantics without changing protected meaning. No Change Update, Plan Review
or roadmap change is required. ER-09/FRESH-03/CR-FRESH-04 and directly dependent
task/AE claims reopen; other WCR/FRESH conclusions retain their recorded limits.

The owner's existing option-A approval now routes one coherent terminal Execute
batch, including all applicable frozen proof claims. After delivery, obtain the
single independent whole-target review. Another material deterministic defect
in that review ends the attempt without another repair cycle. HA1–HA3 remain
closed, full-Governance remains controlling and Item 1 remains Active. This
specification acceptance is not delivery acceptance or restoration authority.

### Owner pause before execution

After the independent specification was frozen at
`06c40d89186e5097ff958052e4f51bdcc5365d6e`, the owner directed:
**“Continue but stop before execution.”** Local Stage 2 is complete, but the
automatic route into Execute above is now paused. No implementation has begun.
Retain option A, the frozen proof obligations and terminal-review hard stop;
wait for explicit owner resumption before entering Execute. HA1–HA3 remain
closed, full-Governance remains controlling and Item 1 remains Active.

## Option-A terminal ER-09 correction delivery

The owner resumed the paused route with **“Execute”**. One coherent correction
now addresses all five gaps admitted by the frozen independent specification.
Shared ancestor qualification rejects non-sticky group or other write access;
packet verification qualifies existing storage without creating missing
directories; private and snapshot atomic writers clean a temporary entry only
after their own exclusive creation succeeds; and snapshot replacement qualifies
an existing final target as an owned, regular, non-symlink project file without
group/other write access before creating its temporary file.

The proof account also covers the already-correct session lock ownership branch
and the distinct packet reuse, audit append and project-file permission rules.
Focused tests establish the frozen claims through direct consumer cases and
shared-helper controls. Ownership mismatch remains a directly inspected branch
because a nonprivileged fixture cannot create foreign ownership safely. No
hostile-race, crash-recovery, Windows-equivalence or transactional-append claim
is added.

This delivery supports closing CR-FRESH-04 and FRESH-03/ER-09 at the Execute
boundary. It is not independent review evidence. HA1–HA3 remain closed,
`full-governance` remains controlling and Item 1 remains Active until the
required independent whole-target review reaches a stable result. Another
material deterministic defect at that review triggers the recorded hard stop.

## TERM-01 — Minimum-sufficiency requalification

Source: owner Direction after reviewing the latest external whole-target Stage
1 result. The complete returned external packet is not present in this context,
so this Stage 2 decision preserves the owner-supplied observation and does not
claim full packet incorporation.

**Disposition: accept as a blocking plan/specification overconstraint; plan
correction.** At `9b99ed2c`, the snapshot writer correctly implements the
frozen rule that rejects group-writable project directories and files. The
supported Paseo checkout supplies `.osgk` as `0775` and its tracked snapshot as
`0664`, both current-user-owned beneath a private `.paseo` directory. The
operation therefore rejects the ordinary supported checkpoint path. A group
write bit alone does not establish an untrusted actor in this environment.

The minimum contract separates storage classes. Private session, packet and
audit state retains current-user ownership, private modes, containment,
expected types, link refusal, appropriate atomic replacement, and cleanup only
of operation-owned entries. The tracked project snapshot instead requires a
qualified canonical project, a contained real `.osgk` directory, an absent or
ordinary non-link final file, legitimate project-write access, exclusive
temporary creation, atomic replacement, foreign-entry preservation, no escape
through project links, and truthful persistence reporting. Blanket rejection
of group-writable project entries is removed; a generalized hostile-local-user
policy is deferred unless Pi/production evidence later requires it.

Preserve the useful terminal correction: final-target qualification,
non-creating packet verification, foreign temporary and lock preservation,
private-runtime protections, project anchoring, and truthful persistence.
Change only the project-specific permission rule, its tests, guidance and
direct evidence. No roadmap change applies: this restores the Item 1 checkpoint
path rather than changing its outcome, dependencies or later-item boundary.

The owner approved this exact protected-plan correction after receiving the
plain-language recommendation. Authorized sequence: Change Update → Plan Review
→ one bounded Execute → independent whole-target Change Review → HA1–HA3 if
technically stable. If the simplified contract still cannot support the real
Paseo path, stop or defer Item 1; do not begin another hardening loop. The
approval grants no current implementation, acceptance, restoration, roadmap,
archive or publication authority.

### TERM-01 corrected Plan Review

Automatic entry from Change Update `3c1e4fab`; bounded, context-integrated
Focused review. The corrected plan is stable and Apply-ready. It makes the
smallest protected change needed to restore the supported checkpoint path:
only project snapshot admission stops treating group write alone as unsafe.
Private transient storage and the demonstrated link, type, containment,
exclusive-create, cleanup-ownership, atomicity and persistence controls remain.

The credible smaller alternative—changing the current checkout permissions—
would leave the unsupported requirement in place and shift recurring repair to
the owner. Broader removal of filesystem controls would weaken demonstrated
failure handling. The selected boundary therefore preserves the complete Item
1 outcome with less implementation and proof burden.

No roadmap change applies. The proof plan is proportional: focused retained
safety cases plus one genuine Paseo checkpoint and exact committed-blob check.
The existing external whole-target packet remains unavailable in this context;
the owner-supplied TERM-01 observation and local reproduction are sufficient
for this bounded plan decision but do not preserve unprovided packet content.
HA1–HA3 remain closed. The owner's approval already authorizes one bounded
Execute after stable Plan Review, followed by independent whole-target Review;
failure of the simplified real path stops or defers Item 1.

## Terminal whole-target Change Review Stage 2 — 2026-09-15

The owner returned a complete external Stage 1 packet inspected at exact
delivery checkpoint `3a0c230bb5b9039646bd4cc7f561f01ebd4dd629`. Local
Preflight confirms that the clean bound branch, local HEAD and published remote
all resolve to that checkpoint, whose direct parent is reviewed corrected-plan
checkpoint `a7e4178bef9cabb086bb9ed07a2acbccde36cd31`. The packet is
therefore applicable without drift or overlap.

Stage 2 accepts the external result: the whole delivery is technically stable
enough to present HA1–HA3. No material deterministic defect, plan defect,
roadmap defect or archive-applicability blocker remains. TERM-01 is resolved by
the narrow project-snapshot policy correction: collaborative project modes are
admitted while link, type, containment, exclusive-create, atomic replacement,
foreign-entry preservation and persistence-truth controls remain. Private
session, packet and audit protections remain strict.

The external packet's current-user ownership qualification for `.osgk` is
nonblocking in the supported owner-operated Paseo environment. A different Pi
production ownership model may requalify that assumption later; it does not
justify broadening Item 1 now. Preserve the supported WCR-01–WCR-06,
FRESH-01–FRESH-03 and AE1–AE5 conclusions within their recorded limitations.
No roadmap change applies, and the prior terminal hard stop is not triggered.

The packet's complete useful meaning is preserved proportionately in this
finding and the accompanying evidence: provenance, checkpoint binding, result,
TERM-01 disposition, retained controls, limitations, archive and roadmap
conclusions, acceptance readiness and lifecycle stops. No separate source copy
is needed because the full source was supplied by the owner in this presiding
conversation and these owning records retain every conclusion used locally.

Technical review is stable. HA1–HA3 are ready to present but remain pending;
this review does not infer Human Acceptance. `full-governance` remains
controlling, and Item 1 remains Active. Restoration of confirmed-frame use,
Change Complete, archive and roadmap advancement each remain separate owner or
lifecycle decisions.

## Reusable-interface, observability and storage Stage 2 correction

The owner approved a plan correction after inspecting the technically stable
delivery. Current source confirms that the action loader, packet verifier, CLI
dispatcher, and finite registries still embed frame-confirmation identities;
the current JSONL audit records selected fields rather than every consumed input
and returned output; and private storage repeatedly applies ancestor and
exact-mode policy beyond one private OSGK boundary.

Disposition: accept as a blocking plan correction before HA. Item 1 is the
foundation for later roadmap actions, so undocumented and materially hard-coded
extension points contradict its reuse purpose. Audit is narrowed: first use
Codex-through-Paseo session observability and exchanged files, adding OSGK data
only for demonstrated gaps. Governed records associated with Git checkpoints
remain a separate reusable mechanism using canonical lifecycle owners. The
private runtime boundary retains privacy and ordinary correctness while
removing unsupported whole-filesystem policy and chmod normalization.

No roadmap change applies. This implements Item 1's existing foundation role
without delivering Items 2–4. The checkpoint-amendment bug proposal remains
separate. Authorized sequence: Change Update → Plan Review → stop before
Execute. HA1–HA3 return to pending technical readiness until the corrected plan
is reviewed and later delivered; `full-governance` remains controlling.

### Reusable-foundation corrected Plan Review

Automatic entry from Change Update working commit `6c117df2`. Coverage is
bounded but material: the review challenged the new extension contracts, the
separation of committed governed records from session observability, and the
narrowed private runtime policy against Item 1 and later roadmap dependencies.

Result: stable and Apply-ready. The plan makes frame-specific policy remain
action-owned while exposing finite shared registries and CLI mechanics. It does
not claim arbitrary plugin support or deliver another action. Canonical
lifecycle records remain the owners of committed decisions; shared mechanics
only validate and verify an action-declared record in the resulting Git tree.
Session diagnostics start with harness history and exact exchanged files, and
custom audit data survives only for a demonstrated missing reconstruction
field. The private storage correction retains concrete privacy, concurrency,
containment, type/link, atomicity, read-only, and cleanup protections while
removing unrelated ancestor policy and exact-mode normalization.

The simpler incomplete alternatives were documentation without decoupling,
which would overclaim reuse, and immediate deletion of custom audit, which
would assume harness completeness before the real comparison. The selected
plan keeps only the implementation and evidence needed to decide those claims.
No roadmap change applies; Items 2–4 remain separate consumers of this
foundation. Archive applicability passes because the three added requirements
are complete ADDED operations in the still-new agent-action-runtime capability.

Execution remains paused by owner direction. Plan stability grants no Execute,
acceptance, restoration, publication, completion, archive, or roadmap authority.
The next owner decision is whether to authorize the bounded implementation and
return it to independent Change Review. HA1–HA3 remain pending.

## External reusable-foundation review: local Stage 2 — 2026-09-15

Delivery `ceff857ff3dc67d1eb6ec442f1fb2237c5105c07` is not technically
stable. Stage 2 accepts EGR-01–EGR-03 as blocking findings. The owner supplied
the external Stage 1 packet and directed continuation in the matching checkout.
This authorizes this review and its records, not a new correction sequence.
Local applicability, validation and source preservation are in
[the accompanying evidence](evidence.md#external-reusable-foundation-review-local-evidence--2026-09-15).

### EGR-01 — Action reuse still depends on frame internals

**High; accept; local correction; open.** The approved finite-interface
requirement and task 15.1 require action-owned policy and reuse without changing
frame internals. In `interfaces.mjs`, `dispatchAction()` consults an independent
handler map; `bin/osgk.mjs` uses that map for admission. Neither requires a
registered action contract. In `action.mjs`, shared parsing requires
`frameSections` and `decisionModes`, context assembly describes a BUILD/CHANGE
judgment, and rule loading hard-codes the ten-unit frame-and-route inventory.
The disposable test copies the frame definition/contract and branch fact and
supplies an observation directly, so it does not prove a distinct action or
collection of a newly registered fact.

Correct the existing finite boundary: make the registered contract govern
dispatch and validation; put frame-specific submission and rule checks behind
the frame action; exercise a genuinely different disposable schema, rule,
effect and failure contract, including actual collection of its new fact.
Update the runtime guide and affected evidence to describe only demonstrated
reuse. Preserve the current frame checks, packet action binding, finite schema
vocabulary, canonical rule slices and explicit fact selection. A documentation
disclaimer alone would leave the required Item 1 foundation incomplete.

Affected delivery: `interfaces.mjs`, `action.mjs`, fact integration,
`bin/osgk.mjs`, directly dependent frame/packet callers,
`tests/agent-action-runtime.test.mjs`, and the runtime guide. AE2 and task
15.1/15.2/15.6 completion claims are not sufficient proof of reuse. This is an
implementation defect within the approved architecture, not authorization for
a plugin framework or another shipped lifecycle action.

### EGR-02 — Declared governed-record validation is not enforced

**High; accept; local correction; open.** The governed-record requirement and
task 15.4 require validation before persistence and Git verification.
`frameActionContract.governedRecord` declares a schema, but
`writeGovernedRecord()` uses only path/error metadata and writes arbitrary
bytes. Its disposable test omits a schema. Atomic replacement and exact Git
byte comparison prove persistence and association, not record validity.

Make an action-owned schema/validator obligatory at the shared writer boundary
before effects. Prove valid persistence, missing-validator and invalid-record
refusal, preservation of prior bytes, and committed-byte verification. Keep
canonical lifecycle ownership, path protection and the existing Git mechanism.
`snapshot.mjs` already validates the real frame and its YAML round trip; that
protection must survive reuse. No receipt ledger, schema service or new store
is needed. A lower-level unvalidated writer alone cannot satisfy the approved
shared contract.

Affected delivery: `records.mjs`, its action declaration and snapshot caller,
the disposable record test, runtime guide and related evidence. The generic
portion of AE3 and task 15.4/15.6 remains open; the actual frame snapshot is
supported within its previous limits.

### EGR-03 — Current planning still requires two conflicting audit models

**High; accept; plan correction; open, correction authority pending.** The
delta's “Audit activation is persistent and covers the complete journey”
requires a private correlated event for the whole journey. Its newer ER-10,
diagnostic-trace and governed-record/session-observability requirements instead
make harness history and exchanged files primary and permit extra OSGK data
only for demonstrated gaps. `packet.mjs` follows the latter design:
`input-consumed` is retained while the former journey events are no-ops.

Local assessment also found the same stale full-event promise in the design's
confirmation/audit sections and the proposal's AE2 proof language. These are
directly affected planning consumers of EGR-03, not a separate finding.

Recommended correction: retain the reviewed harness-first design and the
demonstrated exact-input supplement; replace the stale full-private-audit
requirement/scenario and reconcile all directly related current proposal,
design, task and proof wording. Preserve persistent optional configuration,
privacy, honest truncation/gap reporting and truthful partial persistence.
Historical evidence remains historical, with supersession stated explicitly.
Do not restore duplicate events merely to satisfy stale text. That would
reintroduce the burden the reviewed correction removed without evidence of
another missing value.

### Correction boundary and return

All three findings block the promised Item 1 foundation now. None changes the
roadmap objective, dependency order or later-item allocation: **no roadmap
change**. Item 1 stays Active; Items 2–4 stay Proposed and unauthorized.
The smallest sufficient architecture remains one frame action, static finite
interfaces, selected facts and bounded rules, private session state, file
packets, one canonical snapshot and direct Git association. No daemon,
service, plugin platform, transcript archive, receipt ledger, second store or
broader ancestor-permission policy is justified.

Proposed consolidated route: Change Update reconciles EGR-03 and the affected
task/proof obligations for EGR-01/02 → Plan Review → authorized Change Execute
for the bounded corrections → originating Change Review. Planning paths are
this change's proposal, design, agent-action-runtime delta and tasks, plus
owning review/evidence records. Implementation paths are the bounded surfaces
above; no canonical accepted-spec, roadmap or global-tool mutation is proposed.
Validation must cover distinct-action reuse, actual new-fact collection,
record rejection before persistence, current frame behavior, coherent audit
requirements, strict delta validation and affected documentation/distribution.
Failures preserve predecessor checkpoints; no history rewrite or deployment
is part of this route.

The current direction resolves workspace placement and resumes Stage 2. It
does not explicitly approve this newly specified correction sequence.
Earlier execution approval ended at the retained Change Review gate. Request
one exact owner decision before another mutation/review cycle; do not silently
reset the correction limit across this change's extensive review history.
HA1–HA3 remain closed pending stable technical review. Full-governance remains
controlling; acceptance, restoration, completion, archive and roadmap effects
remain separate.

### EGR correction authorization

The owner replied “Approve” to the exact consolidated correction request.
EGR-01–EGR-03 remain accepted and open. Authorized sequence: Change Update →
Plan Review → Change Execute → originating Change Review. The approved result
is the bounded correction described above, including harness-first
observability and its directly affected planning, implementation,
documentation, test and evidence surfaces. No roadmap change applies.
HA1–HA3, restoration, completion, archive, publication and Items 2–4 remain
outside this authority.

### EGR correction delivery

Change Execute implemented EGR-01–EGR-03 within the stable plan. The action
registry now gates dispatch, and each action contract owns its definition
shape, submission builder, schema closure, rule validation, context identity,
completion marker and renderer identity. The disposable action no longer copies
frame-only fields and collects its own registered fact through the shared
collector helper.

Governed-record declarations now require a schema and validator. Validation
runs before path qualification or filesystem effects; invalid content and a
missing validator preserve prior bytes. The frame snapshot retains its semantic
and YAML round-trip checks through the same writer boundary.

Current implementation status: EGR-01–EGR-03 are implemented and pending
independent Change Review disposition. No new action, service, plugin system,
audit transcript, record store or roadmap effect was added. HA1–HA3 remain
closed until Review establishes technical stability.

## EGR corrected delivery Stage 2 — 2026-09-15

The bounded correction delivery is technically stable. EGR-01, EGR-02 and
EGR-03 are **resolved** at corrected delivery `72a132f3`, with predecessor
`d7fb9687` preserved as the first substantive review source and reviewed-plan
checkpoint `a0222aaa`.

EGR-01 is resolved: registration is authoritative for dispatch; missing
handlers fail distinctly; action contracts own declaration shape, schemas,
effects, failure route, submission/context assembly, rule validation, semantic
validators and renderers. The disposable action has no frame-only fields,
collects its own registered fact, and proves negative contract and dispatch
cases.

EGR-02 is resolved: every governed-record write requires a declared schema and
action-owned validator before any path or filesystem effect. Missing validation
and invalid content preserve prior bytes. Snapshot semantic/YAML validation,
atomic replacement and exact committed Git bytes remain.

EGR-03 is resolved: the delta, proposal, design, tasks, implementation and
runtime guide now agree on harness-first observability plus only the
demonstrated exact-consumed-input supplement. Persistent configuration,
privacy, gap/truncation reporting and non-authority boundaries remain; duplicate
journey events do not return.

No roadmap change applies. Item 1 remains Active pending acceptance and
completion; Items 2–4 remain Proposed. Archive applicability passes for the
still-new agent-action-runtime delta. HA1–HA3 are technically ready to present
but remain pending explicit owner acceptance. Full-governance stays controlling;
restoration, completion, archive, publication and roadmap advancement remain
separate.

## F01–F50 closeout decision — 2026-09-15

**Decision: the current change is not ready for Human Acceptance.** Finish the
already-promised finite foundation and owner/agent journey here. Preserve the
working frame behavior and reviewed checkpoints. Do not start a replacement
change, a general runtime refactor, or a new trial project to carry unfinished
Item 1 obligations.

This is human-entry Change Review Stage 2, authorized by the owner's request
for assessment and ordinary local review records. The original F01–F50 handoff
and strategic assessment are prior external advisory work, not lifecycle or
implementation authority. Both concern `28e0683135b57bc0a9e4ed148a8d4fef1c44892c`.
The local review branch has exactly that tree and checkpoint. The supplied
strategy remains useful; its conditional concerns are resolved below against
local evidence. See [the closeout evidence](evidence.md#f01f50-closeout-evidence--2026-09-15)
for provenance, probes, scope, inventory, and limitations.

The prior EGR result remains historical. Reopen EGR-01's **complete reuse**
claim, EGR-03's **complete planning coherence** claim, and the broad statement
that no documentation/evidence defect remains. Preserve the delivered dispatch
and validator hooks, EGR-02's pre-effect record validation, frame-specific
mechanical results, and unchanged storage/packaging evidence within their
actual limits. Checked tasks and 44 passing runtime tests do not close these
reopened claims.

### Required-before-acceptance scope

#### Closeout 1 — Complete the promised finite reuse boundary

**Accept; blocking now; local correction within ER-05, ER-15, ER-18 and the
finite-interface delta.** Sources: Feedback Items F09, F16–F20 and the strategic
failed-assumption recommendation. This is unfinished promised behavior, not a
request for arbitrary extensibility.

`assembleContext()` uses the action contract's context schema, but
`verifyPacket()` accepts only `osgk-agent-context/v1`. The local probe rejected
a correctly preserved `demo-action-context/v1` packet and accepted the same
action using the frame schema. The disposable action test stops before packet
verification, declares no actual schema files, uses identity validators, and
stubs dispatch with a constant result. It proves less than an independently
validated non-frame exchange.

The production fact path separately hard-codes collection in
`observeFrameFacts()` and `observeTargetFacts()`. All 14 production registry
entries lack the `collect` function required by `collectRegisteredFacts()`;
asking that helper for existing `git.branch` fails with
`fact-collector-missing:git.branch`. The disposable fixture collects only its
new fact, so it does not show the required combination of existing facts and a
new fact through the same executable boundary. Metadata trace strings and
fixed supported-value tables must not substitute for actual collection.

Correct only these shared boundaries and their callers: let the registered
action contract govern packet schema/identity validation; give existing and
new selected facts a real common registered collection path, retaining shared
OpenSpec command collection where useful; keep action/fact policy out of
frame-specific admission assumptions. Preserve typed supplier failures,
projection validation, applicability, provenance, freshness, binding, packet
integrity, and fail-closed behavior. No dynamic imports, shell strings,
expression engine, second shipped action, or generic session adapter is needed.

Also finish the existing YAML instruction promise: `action.mjs` currently
prepends `procedure` and appends `submission` outside the YAML `contextOrder`;
the six YAML procedure lines do not identify all required fact uses and
post-retrieval submission/render/recovery duties. Make the complete fixed
sequence and usable instruction content declared and checked. This does not
require arbitrary configurable permutations. Explain that the included
Governance describes the normal path and that retrieval has already occurred;
do not turn textual bootstrap self-reference into a repeated retrieval loop.

Affected surfaces: `action.mjs`, `facts.mjs`, `packet.mjs`, `interfaces.mjs`,
the frame handler, the retained OpenSpec supplier when its shared boundary
requires it, action/fact declarations, generator/reference, and the two
existing runtime/fact test modules. Move files only if required to deliver this
bounded ownership correction. Complete schema-library relocation is excluded.

#### Closeout 2 — Keep observability limited to a demonstrated gap

**Accept; blocking now; local correction plus the plan reconciliation below.**
Source: Feedback Item F42; EGR-03; ER-16; the current supplemental-audit delta.

Keep harness items and exact exchanged files primary. Current input handling
records every consumed input, including standard input, when audit is enabled;
the reviewed design identifies the exact consumed **file** bytes as the gap.
Restrict supplemental capture to that demonstrated need. Do not retain stdin
capture solely because it might help. If the corrected journey demonstrates
no remaining necessary gap, remove the supplement; if it demonstrates a new
material gap, stop for its owning scope decision rather than silently extending
capture. Preserve privacy, persistent enable/disable semantics, malformed-input
evidence where needed, and truthful partial-persistence reporting.

Suppressed historical event calls are not evidence that those events are
logged. Remove misleading no-op machinery when touching this path where it
has no current consumer; no repository-wide audit cleanup is required. A full
private event transcript must not return to satisfy stale plan text.

#### Closeout 3 — Deliver the complete understandable journey already owed

**Accept; blocking now; local documentation and delivery-evidence correction.**
Sources: Feedback Items F04–F10, F21–F25, F29, F31–F35, F39–F42, F45–F49;
ER-12, Documentation Plan, proposal Proof Method Gate and HA1–HA3.

The current guide has an illustrative judgment with placeholder values and
mixes operation with extension internals. Historical observations show parts
of real invocation and display, but no current, complete chronological owner
review surface establishes the full promised journey. The 26 paired tool
calls establish pairing, not full instruction receipt, correct semantic use,
or burden reduction. Complete the existing delivery obligation before asking
for acceptance; retain the prior genuine observations as partial evidence.

Produce one faithful current journey from ordinary owner input through
classification, exact retrieve command and descriptor, **every** necessary file
read (including schema/skill/triggered-standard reads), complete packet in its
actual order, complete judgment, submission, result, visible header and
substantive response, any separately authorized work, snapshot/committed blob,
footer, and relevant retry/recovery. Preserve exact machine material and pair
it with concise explanations. No abbreviated rule bodies, invented hashes,
or scripted actor presented as a real agent. Distinguish generated projection,
real-agent diagnostic, actual client placement, and owner acceptance.

Explain required fields by meaning, producer, actual consumer, derivation,
lifetime and omission consequence. Explain all ten current schema roles,
mechanical currentness versus semantic reconsideration, historical prior
record versus permission, observed HEAD versus trusted checkpoint, and
sequence versus active action versus return reason. Keep one authored policy
owner and useful reader navigation. Use the existing runtime guide with clear
owner/action and maintainer sections plus minimal definition-area navigation;
a full documentation-tree migration is not required. Regenerate fact references
through their existing generator only where still useful. Preserve exact
before/after passages and the former 17-fact migration account for HA3.

OPERATE stays outside the development frame; identify it visibly in the trial
where applicable, as the owner requested. No-action questions remain distinct;
mixed input that pauses/revokes authority must not escape requalification.
Do not introduce an OPERATE development mode, automatic message classifier, or
new universal response-label requirement through this correction.

Full-governance remains controlling. Pin the reliable sources and diagnostic
scope before the trial. The candidate may be invoked only as the separately
authorized diagnostic subject, never to qualify, render authority for, or
approve its own correction. Distribution exclusion and activation isolation
are separate questions. Verify the shipped default/fallback instructions for
a clean consumer in existing bounded packaging checks; no consumer production
activation, installed reliance, or rollout is authorized here.

#### Closeout 4 — Finish checkpoint-contract reconciliation without duplicating the repair

**Accept; blocking now; plan correction and narrowly dependent proof.**
Sources: Feedback Items F43–F45; `reconcile-checkpoint-amendment-rules`;
accepted `governed-review` requirement “One governed workflow run finalizes one
durable commit”; current task 4.2.

The Operations table already excludes substantive reliance from amendment,
preserves relied-upon successors, and permits separately qualified later
batches. Execute/Review consumers reference safe unrelied-upon commits. Preserve
this delivered repair. The historical `61b96068` → `6ebe7245` incident was an
identity-preservation failure, not loss of implementation or proven private
reasoning. Do not repeat its implementation or ask whether reviewed identities
should be immutable.

A residual accepted-spec sentence still says that if a successor becomes
unsafe before convergence, the workflow must stop “rather than create another
correction commit.” The active change has no `governed-review` delta, although
its task 4.2 promises complete amendment/successor reconciliation. The correct
answer preserves the stopped run and allows a **separately qualified** coherent
successor; it does not grant an unlimited correction loop. Reconcile that
accepted owner through the smallest delta below. Check the directly related
Plan Review wording against Operations; change only an actual contradiction,
not every consumer containing the word “amend.”

Prove the five proposal cases: safe pre-reliance amendment; unpublished but
substantively reviewed checkpoint preservation; provisional narration alone;
relied-upon successor followed by newly qualified work; coherent batch rather
than one commit per finding. Direct scenario assessment and actual lineage
are distinct from a text test or temporary Git example. Repeated action/path
snapshot references need precise existing-record sections and checkpoint
context, not new contribution IDs or a receipt ledger. The current review uses
ordinary records under the fallback; the inherited snapshot is historical.

### Smallest Change Update preview — pending owner approval

**Proposed result:** make the complete plan agree with its already-selected
checkpoint and harness-first contracts, reopen the precise unfinished work,
and return it to Plan Review. This is not implementation authority.

1. **Checkpoint specification:** add
   `specs/governed-review/spec.md` under this change with one complete `MODIFIED`
   operation for “One governed workflow run finalizes one durable commit.”
   Preserve all 16 existing scenarios and all other safeguards. Replace only
   the blanket successor prohibition with:

   > If a successor becomes relied upon or otherwise unsafe to amend, preserve
   > it and stop that run. Separately qualified remaining work may create the
   > next explicitly linked consolidated successor. This grants no correction
   > authority, does not reset the review convergence limit, and never requires
   > one commit per finding. Missing or conflicting scope or attribution stops
   > checkpointing.

   Add one scenario, “A relied-upon successor has separately qualified work”:
   WHEN substantive review or another reliance boundary makes the current
   successor immutable and exact remaining work is separately authorized;
   THEN preserve that successor and place the coherent qualified batch in the
   next linked successor, retaining all review/convergence gates. This changes
   no accepted specification until the normal later synchronization route.

2. **Audit coherence:** in `design.md` replace the still-current XCR-07
   full-event-list paragraph with the current ER-16/EGR-03 harness-first rule:
   reconstruct invocation, consumed input, result/error, revision, exit and
   rendering from harness items and exact exchanged files; retain only a
   demonstrated missing value in optional private temporary capture. Preserve
   configuration parsing, privacy, correlation and truthful persistence limits.
   Explicitly supersede that old event list just as tasks 7.7/9.10 already are
   superseded. Do not weaken a failure-truth invariant merely because a
   particular historical event is no longer emitted.

3. **Precise delivery ledger and proof:** reconcile `proposal.md`, `design.md`
   and `tasks.md` with Closeout 1–4 and the evidence obligations below. Reopen
   affected portions of 2.3, 4.2, 5.2, 6.2/6.5, 7.3/7.9, 9.12/9.15,
   15.1–15.3/15.6 and 16.1/16.2/16.4/16.5 rather than creating duplicate
   implementations. Retain historical delivered subclaims. Existing runtime,
   fact and governed-work deltas retain their outcomes; align only wording
   directly required by these corrections. No schema redesign or new public
   action is proposed. Record independently grounded expectations before the
   correction tests and the early complete diagnostic before further polishing.

Planning paths are only this change's proposal, design, tasks, new
`specs/governed-review/spec.md`, and any directly inconsistent wording in its
three existing deltas, plus normal review/evidence/checkpoint records.
Operations' implemented amendment table is preserved. No roadmap change:
Item 1 remains Active; Items 2–4 and Pi production qualification keep their
existing boundaries and dependencies.

The smaller alternative is to keep only a prose precedence note and do
within-plan execution. It would leave a contradictory accepted owner absent
from the delta set and a stale current audit promise, so it is insufficient.
The broader alternative is a new frame/schema/folder design before trial; it
invalidates much more evidence without answering an established need.

The only current owner decision is whether to approve this exact **Change
Update → Plan Review → stop before Execute** packet. If approved, the Update
owner must qualify OpenSpec 1.8's completed-glob handling before adding the new
delta child. The known tooling proposal is conditional evidence, not a waiver:
if supported mutation is refused, return the exact obstacle; do not upgrade
OpenSpec, bypass its workflow, or create another change to hide the omission.
No implementation, Human Acceptance, restoration, completion, archive,
publication, adoption or roadmap effect is authorized by this preview.

### F01–F50 reconciliation

The IDs below preserve the original human Feedback Items. “Satisfied” means
only the named requirement is supported; it never means HA passed. Grouped
remedies above apply without creating one correction per item.

| Feedback Item | Disposition and current-plan result |
| --- | --- |
| F01 | Accept, no new mechanism. Full-governance is configured and precedes affected integration; protection is procedural, not handler enforcement. Closeout 3 must demonstrate the bounded diagnostic and preserve explicit restoration. |
| F02 | Accept, no change. Retain Node/ES modules; no language migration is justified by ownership/usability defects. |
| F03 | Defer separate outcome. Dispatcher plus action handler is justified. Direct executable entry is used by tests; retiring its public status or relocating it needs a consumer decision, not a trial prerequisite. |
| F04 | Accept local explanation in Closeout 3. All ten schemas have current consumers; generic reuse, minimal field count and preferred physical placement are not established. Defer schema consolidation/relocation. |
| F05 | Accept local explanation: roadmap Item 1 is a concrete relationship. Empty/unknown/qualified semantics already exist. Defer taxonomy removal; no meaningless placeholder relation is required. |
| F06 | Accept local terminology: session state stores the agent's account; permission still comes from the owner and governing records. Do not change authority semantics by replacing “owns” mechanically. |
| F07 | Accept local explanation: revision/binding/context checks are mechanical; generic validity entries are semantic evidence dependencies, not an invalidation engine. Defer model deletion. |
| F08 | Satisfied separation of confirmation and snapshot operations; Closeout 3 demonstrates selected revision/committed bytes. Defer a new public two-command contract or copy-only redesign. |
| F09 | Accept local correction, Closeouts 1/3. Separate executable selections/functions from exact-compared provenance/shape prose; correct trace claims against production collection. |
| F10 | Accept local documentation: origin and use are different dimensions; preserve human-authored executable configuration, observed facts, agent judgments and derived display distinctions. |
| F11 | Defer separate outcome. `id`/`implementation` redundancy is real but does not block the bounded trial; no replacement shape is approved. Remove only if required by the selected collection fix. |
| F12 | Satisfied bounded policies/fresh collection, with Closeout 1 preserving failure behavior. Explain in-code registries; defer caching or a policy subsystem. |
| F13 | Preserve preference; defer separate primitive observation IDs. Current combined runtime fact exposes both Codex and Paseo values, so no information loss prevents this trial. A new independently selectable split changes the fact contract. |
| F14 | Satisfied concrete derivation; explain binding inputs. Defer a general dependency/expression engine. |
| F15 | Accept corrected understanding: `source` is provenance, not shell execution. No shell evaluation; retain uncertainty about the original spoken transcription. |
| F16 | Accept blocker, Closeout 1. Shared helper is test-only for the new fact and cannot collect any existing registry entry. Complete the promised production reuse rather than certify the proxy. |
| F17 | Accept bounded ownership/traceability correction, Closeouts 1/3. Preserve static suppliers and direct navigation. Defer wholesale co-location. |
| F18 | Accept clarification: retained `suppliers.mjs` collects OpenSpec preflight/Status/Apply, not retired pilot qualification. Shared command collection is useful; legacy-directory relocation alone is deferred. |
| F19 | Accept truthful ownership documentation and necessary extraction in Closeout 1. Frame/session/render/snapshot policy is not generic by directory placement. Defer full runtime reorganization. |
| F20 | Accept blocker, Closeout 1. Action-owned context schema fails shared packet verification. Prove finite exchange and existing-plus-new fact reuse; no arbitrary plugin or all-session claim. |
| F21 | Accept bounded local correction. Keep sensible fixed order, make declared section ownership and complete procedure truthful, then inspect actual packet usability. No arbitrary order engine. |
| F22 | Accept explanation: previous accepted session record is observed history; committed snapshot is a different observation. Neither grants current permission. Repackaging prior state is deferred. |
| F23 | Accept ownership principle; defer physical three-area migration. Supplied Dagster example is an analogy, not an independently inspected dependency or required layout. |
| F24 | Accept minimal navigation within Closeout 3. Explain definitions, execution, generated reference and evidence locations; no empty README forest. |
| F25 | Satisfied selection boundary; explain semantic applicability. Selected rule text is transported; agent applies its conditions. No new rule selector or blanket label removal. |
| F26 | Defer separate outcome: canonical rule library and derived graph after real multi-action need. Preserve current standards during this experiment. |
| F27 | Defer undecided alternative: all procedures in rule library versus action-local procedures. No current contract change. |
| F28 | Accept existing canonical ownership and local deletion challenge. Attributed packet projections are not duplicate authored owners; no repository-wide rewrite. |
| F29 | Accept local instruction repair in Closeouts 1/3. Copying Governance is not recursive execution, but the packet must not instruct an unnecessary repeated bootstrap. Preserve safety precedence. |
| F30 | Satisfied. `rules.generated.json`, old catalog/generator/command and pilot guide are deleted. Preserve historical evidence and useful OpenSpec suppliers. |
| F31 | Accept reader-value repair in Closeout 3. Generated facts guide is a human trace, not execution. Preserve equivalent navigation if presentation is replaced; do not hand-edit generated output. |
| F32 | Accept unfinished mechanics explanation in Closeout 3: dispatch through collection/assembly/validation/persistence/recovery with actual examples. |
| F33 | Accept unfinished owner/action guidance in Closeout 3. Separate reader tasks within existing guide; a whole new documentation architecture is unnecessary. |
| F34 | Accept blocker. Full chronological exact journey remains this change's obligation, including every additional read and actual response. |
| F35 | Accept evidence distinction. Previous outlines and scripted tests are not live use. Retain genuine historical observations only within their scope; require current affected journey proof. |
| F36 | Defer separate outcome: maintenance-only development skill after one useful run; exclusion from distribution must be proved if later built. |
| F37 | Defer unapproved alternative: full-frame replacement/comparison versus current five decisions. Keep the current contract until observed burden warrants Update. Optional top-level frame redundancy does not itself justify redesign. |
| F38 | Defer optional assurance. If judgment choice remains consequential, compare three scenarios × two documented styles; execute only the selected design. No benchmark system or mandatory six trials. |
| F39 | Accept current classification journey and ambiguity handling, Closeout 3. Show OPERATE outside development, preserve no-action questions and mixed authority effects. A permanent universal label/mode migration is excluded. |
| F40 | Defer protected model change. Compatibility is not wholly derived; explain actual consumers now and keep necessary gate/phase/mode/trusted-checkpoint information. |
| F41 | Satisfied semantic distinctions; verify through Closeout 3 examples. HEAD, baseline, sequence, active step, gate and return reason are not synonyms. |
| F42 | Accept blocker, Closeout 2. Preserve harness-first evidence and only the demonstrated consumed-file gap; remove unsupported capture and reconcile stale current planning. |
| F43 | Satisfied settled policy; apply without reapproval. Reviewed/reliant identities are immutable and batches need not be per finding. |
| F44 | Accept partial-delivery reconciliation, Closeout 4. Proposal is available in the cited main object; active Operations repair exists, accepted-spec residual and proof remain. No duplicate implementation or proposal disposition now. |
| F45 | Accept provenance explanation/check in Closeouts 3/4. Existing section/checkpoint references can distinguish repeated contributions. Snapshot presence does not authorize predecessors or certify the present review. No ledger. |
| F46 | Satisfied storage separation; explain config/snapshot, private session/packets, and shipped kit separately. |
| F47 | Preserve manifest evidence with limits; Closeout 3 requires affected package/default isolation proof. Manifest exclusion is not an end-to-end installation or activation pass. No production rollout. |
| F48 | Accept local vocabulary/diagram clarification. Separate domain objects, mechanics and evidence/state forms; storage does not decide authority. |
| F49 | Accept bounded necessity account in evidence. Retain files with actual consumers/protection/history; do not equate file count with minimum sufficiency or require full physical cleanup. |
| F50 | Accept sequencing. Make this candidate safe and understandable, observe the real path, then decide later architecture. Failed usefulness returns to Review/Update or explicit discontinuation; no false closeout. |

### Relevant proposal dispositions for this decision

These are **evidence dispositions**, not packet adoption, archive, roadmap
activation, PR closure or implementation. Portfolio status is checkpoint-relative:
10 active packet texts are in this branch, 16 in cited main `a6290443`, and two
additional packets are tied to `82ce2e7b`/`ac23dcab`. Do not import another branch.

| Proposal | Effect on this closeout and later ownership |
| --- | --- |
| `prevent-repeated-contract-closure-false-passes` | Changes current proof scope: independently grounded expectations and adjacent-boundary proof below. General reusable Review/Testing correction remains later; applying it here is not delivery of the proposal. |
| `reconcile-checkpoint-amendment-rules` | Already materially delivered in Operations; current accepted-spec residual and five-case proof enter Closeout 4. Later exact-source disposition must preserve residuals and identify the adopting work; no duplicate repair. |
| `prevent-thin-consumer-false-passes` | Changes current documentation proof: inspect actual owner/consumer content and deletion consequences. General producer/reviewer safeguard belongs later. |
| `prevent-first-plan-delta-reconciliation-false-passes` | Changes current plan reconciliation: the accepted checkpoint owner cannot be omitted just because the existing 47 deltas validate. General first-plan/Preflight correction remains later. |
| `require-owner-approval-for-fresh-context-review` | Current human route stays in this context. No dispatch is authorized. Preserve exact route/profile choice for any later fresh-context request; reusable route-policy fix remains later. |
| `allow-new-files-in-completed-glob-artifacts` | Conditional Update dependency because the smallest preview adds a delta child. Qualify support after approval; no speculative tooling upgrade or waiver now. |
| `force-compatible-openspec-workflow-generation` | Defer source-unrelated repair. Carry into actual installed-consumer/Pi qualification; activate earlier only on a concrete affected packaging blocker. |
| `complete-capture-with-draft-pr-approval` | Already-addressed candidate: this branch has an archived adopting change and desired accepted guidance. Later reconcile still-active packet with exact adoption evidence; no frame prerequisite. |
| `enforce-change-origins-and-preserve-workspaces-on-cleanup` | Carry residual host/origin/cleanup outcome later. Current location is qualified read-only; no worktree move, conversation transfer, cleanup or all-harness implementation here. |
| `make-pi-paseo-resumption-bind-established-change-worktrees` | Carry into separately planned Pi path. A command cwd is not session/context rebinding. |
| `make-release-preparation-self-contained` | Defer release architecture; exact-source verification applies when release is actually authorized. No release prerequisite for the diagnostic. |
| `restore-composed-roadmap-transition-guards` | Carry separate protected pointer/transition decision before affected later transition work. Do not delete current pointer duties or frame fields incidentally. |
| `durable-agent-session-provenance` | Defer. Revisit only a concrete commit-to-session evidence gap with supported identity/privacy; no archive as an audit fix. |
| `evaluate-luna-change-execution` | Defer separate model experiment. Keep executor reasonably stable; descriptive total burden is useful, no ranking or pricing inference. |
| `governed-change-git-lineage` | Later disposition reconciliation, not new implementation. `82ce2e7b` already contains an owner-authorized intact archive/supersession to the narrow continuation bug, while cited main/current branch retain the packet. Preserve broader residual host concerns; never archive twice. |
| `variant-upgrades` | Defer. Recognized clean consumer only; unsupported/damaged targets and migration are separate. |
| `continue-in-existing-qualified-worktree` | Use current local qualification lesson; preserve separate bug/Pi/UI limits. This review remains in its provided worktree without moving or rebinding the session. |
| `make-completion-recovery-decisions-owner-actionable` | Use clear practical explanation now; later reusable presentation/regression work is not delivered by this report. No completion/cleanup effect. |

### Explicit exclusions and later decisions

No full folder reorganization, ten-schema redesign, compatibility/phase
removal, whole-frame submission replacement, broad rule-library migration,
graph, expression/caching policy system, permanent audit subsystem, session
archive, benchmark framework, maintenance skill, extra shipped action,
multi-harness generalization, release redesign or production adoption is a
current prerequisite. Later roadmap work should use the first real Item 2
consumer to expose necessary simplification, then separately qualify Pi and
consumer activation. These recommendations create no downstream scope.

No quantitative savings claim, automatic invocation guarantee, or arbitrary
extensibility claim is proposed. If the bounded real journey demonstrates
unacceptable burden or unsafe authority handling, preserve that result and
return to its owning decision; do not accept it to close the ticket or start
another hardening loop without requalification.

### Evidence and acceptance obligations after correction

1. **Independent expectations before closure:** derive packet expectations from
   the registered action contract and delta, not `verifyPacket()`; derive fact
   values/failures from actual Git/OpenSpec supplier contracts, not the same
   registry validator; derive instruction coverage from canonical procedure
   units, not the slice algorithm. Freeze expected success, refusal, unchanged
   state and scope before correction results. Test existing plus new facts,
   genuinely distinct schemas/semantic validators and actual structured I/O,
   declared/wrong action and schema, integrity/currentness, supported-but-wrong
   metadata and malformed successful supplier output. The old implementation
   must fail the targeted expectations. A new green suite count is insufficient.
2. **Retained mechanical safeguards:** rerun changed/dependent runtime, fact,
   schema-closure, packet, refusal/retry/recovery and storage protections.
   Preserve EGR-02 valid/invalid/missing-validator and exact Git-byte evidence
   unless its boundary changes. Do not reopen unrelated filesystem hardening.
3. **Documentation and migration:** directly compare canonical owners and
   changed consumers, justify retained local duties, verify navigation,
   complete examples and all required field meanings. Retain the 17-former/
   14-current fact and instruction audit, updating only affected mappings.
   Supply exact before/after owner-facing passages, not matching phrase tests.
4. **Checkpoint proof:** compare all preserved accepted scenarios and the new
   successor scenario; exercise the five amendment cases above; preserve
   `a0222aaa`, `d7fb9687`, `72a132f3`, `28e06831` and later relied-upon
   successors. One batch may resolve many findings. Explain real attribution
   with existing records and verify exact snapshot bytes for an authorized
   trial checkpoint; Git association alone proves no governed event.
5. **Complete real diagnostic:** at the first runnable corrected slice, qualify
   ordinary supported-client access and execute the chronological journey
   under direct full-Governance supervision. Account for initial/reconstructed,
   unchanged, materially steered, unresolved, invalid and stale cases; no-action
   and accepted-operation handling; large packet reads, retry and truncated
   accepted-response recovery; checkpoint and real response placement. Record
   corrections/prompts/repeated reads as descriptive burden. No scored platform.
6. **Affected integration:** generated-reference consistency, shipped paths,
   clean-target preservation/no source project state, and default safety
   precedence where affected; strict OpenSpec validation, complete direct
   archive applicability and `git diff --check`. Reuse broader suite evidence
   only while its code and assumptions remain unchanged. No real installation
   or activation may be inferred from manifest inspection.
7. **Return to Change Review:** assess all changed surfaces and affected shared
   assumptions; retain independent review and convergence gates. This request
   authorizes no future reviewer dispatch or execution. Technical readiness
   requires the complete result, not only repaired probes.
8. **HA1:** after stable Review, the owner observes the genuine ordinary-entry
   sequence, inheritance, targeted steering, feedback without incidental
   tracked writes, truthful checkpoint and visible header/footer; inspects
   complete actual outputs for all planned success/refusal/recovery/large-file
   cases; explicitly decides clarity, ordering, usability and reduced burden.
9. **HA2:** the owner inspects/exercises absent state, changed HEAD, available
   resume/compaction and unsupported adoption; decides whether reconstruction,
   stops, lifetime and recovery are understandable with no revived authority.
   Unavailable host behavior stays a stated limitation, never simulated proof.
10. **HA3:** the owner reviews the Governance instruction audit, every
    owner-maintained action/rule/fact definition, every former pilot-fact
    disposition and exact documentation changes; decides complete mechanical
    supply, explicit semantic uncertainty, canonical ownership and a coherent
    usable journey. All three decisions remain pending. Acceptance, restoration,
    completion and production are separate decisions.

**Return:** approve or revise the exact Change Update preview. The assessment
is complete; the change is not acceptance-ready. No correction workflow has
started and no implementation or protected plan text has been changed.

## F01–F50 closeout delivery review — 2026-09-15

Automatic entry from Change Execute; bounded, context-integrated Stage 1 and
presiding Stage 2. The provisional `execute:` checkpoint is `5033826b`; the
reviewed-plan base is `9d862225`.

No material delivery finding remains. The registered action contract now owns
packet schema and marker verification, and the non-frame disposable action
traverses packet preservation, descriptor verification, real input/result
schemas, validation, dispatch and rendering. Existing Git/runtime/session and
OpenSpec facts plus a newly registered fact traverse the same executable
collector boundary while retaining their individual projection, validation,
provenance, freshness, applicability and typed-failure rules.

The YAML action definition now declares the complete six-section packet order
and usable post-retrieval duties. The supplemental private audit retains only
named-file input bytes; standard input is not duplicated and the superseded
no-op event machinery is gone. The owner/action guide and maintainer map explain
the complete journey, all ten schema roles, state lifetimes and the distinctions
that prevent historical or mechanical state from becoming authority.

The checkpoint correction remains coherent with all 16 retained scenarios and
the separately qualified later-successor scenario. Tests cover provisional
narration, substantive reliance, coherent successors and the no-commit-per-
finding boundary. The implementation adds no second shipped action, plugin
system, audit transcript, new state store, checkpoint service, schema migration
or roadmap expansion.

Stage 2 result: technically stable and ready to present HA1–HA3. This review
does not infer owner acceptance, restored confirmed-frame use, production
readiness, completion, archive, publication or later roadmap authorization.
Full-governance remains controlling.

## External F01–F50 closeout review disposition — 2026-09-15

Human review entry supplied an owner-operated external Stage 1 packet for the
published delivery checkpoint `3930244d`, compared with reviewed-plan
checkpoint `9d862225`. Local Preflight verified the same repository, clean
branch, checkpoint, complete OpenSpec artifacts, 98/98 reported tasks, and the
packet's two material counterexamples. The packet is external advisory work,
not an internally isolated reviewer run or correction authority.

### EXT-01 — finite reusable fact collection remains incomplete

**Disposition:** accept; blocking now; local correction; no roadmap change.

The implementation still obtains existing Git, environment, caller, and
checkpoint values in `observeFrameFacts()` before
`collectRegisteredFacts()` projects and validates them. A caller using the
nominal shared collector for `git.branch` must supply the internal
`context['git.branch'][0]` shape. The disposable action selects only
`demo.branch`, so its passing proof does not combine a real existing fact and a
newly registered fact through one supported selected-fact route. This
contradicts the stronger existing task 17.2 and ER-19 collection contract and
invalidates the corresponding completion and documentation claims.

The minimum correction is one self-contained selected-fact collection API that
can obtain an existing fact and a newly registered fact together. Shared and
memoized Git/OpenSpec source work remains permitted. Add the discriminating
existing-plus-new fixture with independently derived Git expectation, and
align the generated fact trace and runtime guide's supplier, collector, and
projector terminology. No plugin engine, executable YAML, dependency language,
or additional shipped action is indicated.

### EXT-02 — the complete current journey is not observed

**Disposition:** accept; blocking now; local correction; no roadmap change.

The evidence explicitly says the candidate retrieve command was not invoked,
no current descriptor or packet was generated, and the normal path is a
diagnostic projection with placeholder guidance. That is truthful safety
fallback evidence, but it does not satisfy task 17.7 or ER-12's required
actual chronological candidate journey. Exact-text documentation checks cannot
establish command execution, packet and schema receipt, submitted judgment,
result, rendering, recovery, checkpoint/blob association, or client placement.

The minimum correction is one bounded diagnostic use of the actual supported
Codex-through-Paseo candidate under direct trusted full-Governance supervision,
with candidate output treated only as diagnostic. Preserve the actual
descriptor, packet, required reads, judgment, submission/result, diagnostic
header, separately authorized checkpoint/blob evidence, fresh footer,
retry/recovery case, and safely observable client placement. Label generated,
diagnostic, client-observed, and owner-accepted evidence separately. If the
real journey exposes a deterministic implementation defect, correct it within
the same Execute return; if the supported client cannot provide a required
observation, record that blocker rather than a projected pass.

### Stage 2 route

Both findings preserve the approved objective, architecture, requirements,
roadmap sequence, full-governance safety, immutable reviewed checkpoints, and
Human Acceptance boundary. They reopen only the directly affected task 17.2
and 17.6–17.8 completion claims and dependent AE/documentation evidence;
unaffected packet-contract, CAS/session, audit, filesystem, YAML ordering,
checkpoint, packaging, and prior test evidence remains reusable within its
recorded limits.

The delivery is not technically ready for HA1–HA3. This human review entry
authorizes review records and checkpointing only, not implementation. The next
eligible action is an owner-invoked `osgk-change-execute` correction covering
the two accepted findings, followed by bounded Change Review. Human
Acceptance, confirmed-frame restoration, completion/archive, publication,
roadmap advancement, release, and deployment remain closed.

## EXT-01/EXT-02 correction delivery — 2026-09-15

Change Execute accepted the review dispositions without changing protected
meaning or roadmap scope.

EXT-01 is corrected by `collectSelectedFacts()`, the supported selected-fact
entry that obtains shared base or OpenSpec source material and then invokes the
registered per-fact projection, validation, provenance, freshness,
applicability, and failure contracts. `observeFrameFacts()` and
`observeTargetFacts()` are thin consumers of that boundary. The disposable
action now selects real `git.branch` and new `demo.branch` together; its Git
expectation comes directly from Git rather than the collection implementation.

EXT-02 is corrected by the actual candidate-CLI diagnostic recorded in
`evidence.md`. The first submissions without the retrieval target produced the
real `confirmation-context-changed` refusal; submission with the same
`--change confirm-governed-frame` target admitted revision 1. Exact retry and
recovery returned historical results and required fresh qualification for
present reliance. The candidate-rendered header was visibly placed in the
supported client with an explicit diagnostic label. None of those candidate
outputs qualified or authorized this execution.

The runtime guide now distinguishes source supplier, selected-fact collector,
and per-fact projector, gives the exact target-preserving submission command,
and links the current observed journey. No second action, plugin system,
dynamic supplier loader, dependency language, executable YAML, audit stream,
state service, or roadmap change was added. HA1–HA3, restoration, completion,
archive, publication, release, deployment, and Item 2 remain pending.

## EXT-01/EXT-02 bounded correction review — 2026-09-15

Automatic entry from Change Execute at provisional checkpoint `35bcdff7`.
Preflight classified the return as bounded and context-integrated: seven known
paths changed, protected meaning and roadmap alignment remain unchanged, and
only the two accepted findings plus dependent proof required reassessment.

EXT-01 passes. `collectSelectedFacts()` is the single supported selected-fact
entry, collects only required base supplier work, memoizes shared dependencies,
collects the OpenSpec observation once when selected, and then applies each
registered collector/projector and validator. The disposable action proves
real `git.branch` plus new `demo.branch` in the same invocation against an
independent Git expectation.

EXT-02 passes within the planned diagnostic boundary. The actual candidate CLI
produced and verified a private packet and schema closure, rejected two
target-mismatched submissions without changing revision, accepted the
target-preserving submission, visibly rendered the diagnostic header, returned
exact retry and historical recovery, wrote the governed snapshot, and supplied
fresh footer inputs. Evidence distinguishes generated, diagnostic,
client-observed, and owner-accepted states. The candidate never qualified or
authorized its own review.

Stage 2 is technically stable. No implementation, plan, roadmap,
documentation, archive-applicability, governance-integrity, or
minimum-sufficiency finding remains in the bounded return. HA1–HA3 are ready
to present but remain pending explicit owner decisions. Full-governance stays
controlling; confirmed-frame restoration, completion/archive, publication,
release, deployment, and Item 2 remain separate later actions.

## CR18-01–CR18-03 external Stage 1 return — 2026-09-16

An owner-operated external Change Review Stage 1 packet inspected exact
delivery checkpoint `44fc2c819db8fef517b4a4f4925c198042450489` against
reviewed-plan predecessor `0ed38de95a834bad121b5517ef9eed3e7ad3438e` with
effectively-new coverage. The packet was supplied directly in the owner
conversation and preserved here by provenance, exact checkpoint, finding IDs,
material evidence, limitations, and disposition; no external repository or
review mutation was attributed to the advisory agent.

### CR18-01 — empty authority scope fails the persistence boundary

**Disposition:** accept; blocking now; local correction; no roadmap change.

Local reproduction confirmed that the reviewed `read-only` frame with
`scope: []` passes frame validation. Submission projects that array through
`join('; ')`, producing an empty `approvedScope`, while compatibility requires
non-empty text. Compatibility and complete-record validation therefore return
`compatibility-invalid`. This contradicts the reviewed v2 example and prevents
a valid review frame from surviving session persistence.

The smallest correction is an explicit `None` compatibility projection for an
empty semantic scope and one public submission/record regression test. The
semantic frame and compatibility schema remain unchanged.

### CR18-02 — the canonical HA journey omits the complete exchange

**Disposition:** accept; blocking now; local evidence/documentation correction;
no roadmap change.

The delivered journey records the packet size and digest but summarizes the
packet, judgment, result, header, footer, placement, and recovery behavior.
Task 18.7 and ER-12 require one owner-reviewable chronological surface with the
actual exchange. Scattered evidence and aggregate passing tests do not satisfy
that requirement.

The smallest correction keeps the existing journey and replaces summaries
with the complete privacy-safe descriptor and packet, exact judgment, complete
result objects, exact header and footer, placement observation, snapshot/blob
verification, retry, recovery, and mismatch output. It adds no transcript
service, logger, receipt, or second evidence store.

### CR18-03 — generated fact documentation is not owner-readable

**Disposition:** accept; blocking now; local documentation correction; no
roadmap change.

The generated fact catalog has blob
`6be69b461a2984c350c985f793afbb7b9ce8e8e8` at both the reviewed-plan
predecessor and delivery checkpoint. It remains a maintainer execution trace,
so Task 18.6 did not deliver the planned owner-facing projection.

The smallest correction generates an owner table from the existing
`facts.yaml` fields—what each fact tells the agent, how it is obtained, when it
is refreshed and included, what happens when unavailable, and what it cannot
decide—then retains the implementation trace as a maintainer section. No
second authored catalog is created.

### Stage 2 route and owner decision

All three findings preserve the approved objective, v2 architecture, roadmap
sequence, Human Acceptance boundary, and Item 1 scope. On 2026-09-16 the owner
answered `Approve` to the exact three-finding correction batch and automatic
return to Change Review. That direction authorizes one bounded Change Execute
successor; it grants no Human Acceptance, restoration, archive, publication,
roadmap advancement, release, deployment, or Item 2 work.

## CR18-01–CR18-03 bounded correction review — 2026-09-16

Automatic Preflight received linked execution successor `5c88ef09` from
immutable delivery baseline `44fc2c81`. Coverage is bounded and
context-integrated: nine exact paths changed, protected plan and roadmap
meaning remain stable, no delta specification changed, and only the three
accepted findings plus their dependent proof required reassessment.

CR18-01 passes. A public retrieve/submit test admits the reviewed
`read-only + scope: []` frame, persists the semantic empty array unchanged,
projects `approvedScope: None`, and reads that record back successfully. The
non-empty projection behavior and schema remain unchanged.

CR18-02 passes within the approved evidence boundary. The journey contains the
complete redacted display of the retained 51,852-byte packet; a separate check
reapplied the declared redactions to the private source and found the resulting
text embedded exactly. Its original SHA-256 is
`3b79ee2c229fc98f9a495c02c763ca4f2110bd58b22daca2e02e0abf068e3f15`.
The exact judgment, accepted record/result, header, retry, recovery, mismatch,
snapshot/blob output, footer, placement limitation, and pending acceptance
decisions are present. No private session ID, runtime path, or machine-local
home path remains.

CR18-03 passes. The generated owner table answers the five planned owner
questions from fields already authored in `facts.yaml`, while the existing
technical trace remains explicitly maintainer-facing. Generator check mode and
documentation assertions protect both views without introducing another
catalog.

Focused verification passed 46/46 and the complete deterministic repository
suite passed 146/146. OpenSpec 1.8.0 preflight and Doctor were healthy, all
106 tasks remained complete, strict validation passed, generated-catalog check
mode was stable, and whitespace validation passed. Changed delta specifications
and archive applicability are unaffected.

**Stage 2 result:** technically and evidentially stable for presentation of
HA1–HA3. No implementation, plan, roadmap, documentation, governance-integrity,
or minimum-sufficiency correction remains. Human Acceptance, normal confirmed-
frame restoration, completion/archive, publication, release, deployment, and
Item 2 remain pending and are not inferred by this review.

## HA two-stage inheritance feedback — 2026-09-16

The owner did not accept the delivered confirmation burden. The intended
contract is a compact first command that supplies only the accepted frame and
observation changes needed for one `inherit` or `requalify` decision. Full
Governance, schemas, prior state, facts, and section-level requalification
instructions belong only to the second stage.

Direct measurement found the managed root kernel at 5,390 UTF-8 bytes, full
Governance at 27,348 bytes, and the delivered ordinary packet at 51,852 bytes.
The packet's canonical-rule section alone was 27,862 bytes and observations
were 11,740 bytes. The delivered plan explicitly said no compact inheritance
packet existed, so the concern is a protected-plan defect rather than an HA
formatting preference.

The owner further decided that the accepted record owns the observation
baseline and that Stage 1 should show only changed observations. The CLI still
checks the complete set mechanically and reports additions, removals, typed
availability/failure changes, staleness, and definition/contract changes;
unchanged values remain omitted with count/digest evidence. The owner also
selected native Markdown for agent-facing instructions, with compact
schema-validated structured input/output retained where machines need it.

**Disposition:** accept; blocking now; plan correction; no roadmap change.
The exact owner instruction `Approve the two-stage delta-observation plan
correction` authorizes Change Update followed by Plan Review. Implementation,
HA1–HA3, restoration, completion/archive, publication, release, deployment,
and Item 2 remain unauthorized.

## CR19-01 — Stage 1 omitted action/rule/schema qualification identity

**Disposition:** accept; blocking now; exact local correction; no roadmap
change.

Automatic bounded review of execution checkpoint `11c458cc` found that Stage 1
bound observation definitions but did not compare the accepted action,
governing-rule, and schema-closure identity. A changed rule or judgment schema
could therefore still present `inherit`, contradicting the reviewed requirement
that rule, schema, or packet identity make inheritance unavailable. The same
eligibility function appended synthetic unusable status after calculating its
boolean result.

The smallest correction adds one qualification digest to accepted records and
the compact check, derives it from the existing action, canonical-rule
identities, and submission schema closure, and requires Stage 2 when it is
missing or changed. It computes unusable status before eligibility. Legacy
records remain recoverable and requalify once. Focused tests now cover identity
drift and unusable status. No new state family, plan change, roadmap effect, or
acceptance claim is introduced.

## CR20-01 — the model-facing confirmation is packet-shaped rather than reasoning-shaped

**Source and checkpoint:** owner Feedback entering Change Review Stage 2 on
2026-09-16, informed by owner Human Acceptance inspection and fresh external
inspection of the delivered Stage 1 and Stage 2 outputs at
`0fb228a6fa05f6dfe236981b9bfebe407281e049`. The owner message is the
authoritative Feedback source; its external inspection is incorporated by its
material claims and constraints here, so no separate advisory packet is needed.

**Disposition:** accept; blocking now; combined implementation/instruction and
protected-plan correction; no roadmap change.

The delivered two-stage architecture is mechanically sound, but its ordinary
agent experience does not yet satisfy the Item 1 outcome or HA1. Stage 1 shows
revision, binding, qualification and observation digests plus deltas, but not
the complete semantic frame being inherited, the small set of prior/current
facts that materially supported it, or action-specific guidance for using
those facts. When inheritance is mechanically unavailable, it still asks the
agent to return `requalify` instead of proceeding directly to Stage 2. Stage 2
is arranged as runtime sections—procedure, action contract, prior record,
observations, governing instructions and submission—rather than as the
target/current-action/authority reasoning job. Its procedure also repeats the
kernel-owned OPERATE/no-action classification, and its facts and rules are not
placed at the semantic step that consumes them.

This is an implementation and durable instructional-design defect because the
rendered experience is incomplete and unnecessarily reconstruction-heavy. It
also exposes a reviewed-plan defect: the plan requires decision-oriented
Markdown and clear fact references, but it does not define the complete prior
frame and factual basis in Stage 1, finite action-owned automatic Stage 2
triggers, or step-bound evidence/rule placement in Stage 2. Those additions
change protected interaction, configuration ownership, validation, evidence
and acceptance meaning. They therefore require Change Update and Plan Review,
not an implementation-only correction. No evidence requires reopening the v2
frame, session model, two-stage protocol, safety model, fact collection,
checkpoint model, or roadmap architecture.

### Recommended corrected contract

Stage 1 remains a compact inheritance micro-skill. It begins with the exact
task and two choices, then displays the complete previous `target`,
`currentAction` and `authority`; the key accepted-versus-current facts used by
this action; only material deltas; concise fact-use guidance; an ordered
semantic comparison of the newest owner message, frame and evidence; and the
exact structured decision/command. The ordinary surface should include only
decision-bearing values such as repository/worktree agreement, branch,
accepted and current HEAD, selected change identity, trusted-checkpoint
context, session binding and critical OpenSpec lifecycle observations. Raw
observation envelopes, suppliers, timestamps, definition hashes, freshness
metadata and dependencies stay in structured or diagnostic material.

The runtime bypasses Stage 1 judgment and issues Stage 2 directly for one
finite action-owned set of mechanically decisive conditions: missing or
unusable accepted record/baseline, repository/worktree/session binding
mismatch, qualification/action/rule/schema identity mismatch, mechanical
target-identity conflict, and any other individually reviewed condition that
categorically defeats inheritance. Ordinary fact equality never implies
inheritance: absent such a trigger, the agent still compares the newest owner
message with the complete previous frame. This remains a small code/YAML-owned
list, not a critical-fact taxonomy, dependency graph, DSL or invalidation
engine.

Stage 2 becomes a full requalification skill-shaped instruction. It leads with
the task and authority boundary, then orders the work as: interpret the newest
owner message inside the already-established BUILD/CHANGE boundary; determine
target; determine current action; determine authority; reconcile the whole
frame; and submit. Each decision step names and immediately presents the prior
state, selected evidence and exact canonical rule material it consumes, plus
retain/replace/unresolved guidance and stops. Canonical text is inserted once
at its first applicable step and referenced later rather than duplicated.
Machine metadata, raw observations, schema closure and integrity material form
an explicit technical appendix or `--json` view and do not interrupt the
ordinary reasoning path. The output remains one schema-validated judgment
with a decision for all three frame sections.

### Smallest complete implementation shape

A finite Markdown-template skeleton with runtime-owned named anchors is the
simplest complete solution because the action's instructional order is now a
reviewed contract and must remain inspectable independently of renderer code.
Use two action-owned templates, one per stage, with a closed vocabulary such
as `PREVIOUS_FRAME`, `INHERITANCE_EVIDENCE`, `OBSERVATION_DELTAS`,
`INHERITANCE_GUIDANCE`, `TARGET_EVIDENCE`, `ACTION_EVIDENCE`,
`AUTHORITY_CONTEXT`, `TARGET_ACTION_RULES`, `AUTHORITY_RULES`,
`OUTPUT_CONTRACT` and `TECHNICAL_APPENDIX`. The exact final names belong to
the corrected plan. The action YAML selects the templates, facts, rules,
schemas, finite automatic-requalification conditions and fact/rule-to-anchor
mapping. The template owns task wording, order, action-specific interpretation,
stops and response instructions. `facts.yaml` remains neutral; `rules.yaml`
continues to identify exact canonical sources and applicability; the runtime
loads, resolves and verifies anchors, rejects missing, duplicate, unknown or
unfilled anchors and binds the resolved content into existing packet identity.

Continuing to concatenate Markdown procedurally in code is credible and uses
fewer files, but it is not preferred here. It would keep the reviewed
instructional contract interleaved with serialization and make owner/HA review,
fact/rule placement validation and future bounded wording changes harder. The
finite template adds only two inert Markdown files and closed validation; it
must not become general-purpose templating, expressions, loops, conditionals,
executable Markdown, a plugin system or another lifecycle skill.

Action-specific explanations of what each selected fact can and cannot support
belong in the two action templates or their finite action mapping, not in the
neutral fact catalog. In the current Stage 1 surface, accepted frame digest,
unchanged digest, observation-set digest and compact-packet digest have
integrity/recovery value but no ordinary semantic decision role; keep them in
structured/technical verification unless the procedure names their use. In
the current Stage 2 surface, complete action YAML, full raw observation objects,
complete schema material and packet metadata are technical verification inputs,
not ordinary target/action/authority reasoning inputs. Preserve them by stable
identity or appendix rather than deleting their runtime role.

### Scope, proof and route

The minimum correction is limited to the two instruction templates; the
`governance.confirm-frame` action definition and finite mappings/triggers; the
Stage 1 and Stage 2 renderer/packet assembly and validation needed to resolve
those anchors; directly affected schemas only if the action contract must
represent the new finite fields; focused runtime tests; the runtime guide;
generated references only where their source changes; the HA journey; and the
proposal/design/tasks/spec/evidence passages needed to make this protected
contract exact. Retain existing fact suppliers, canonical rule sources,
structured I/O, private session and packet storage, CAS, recovery, integrity,
rendering, snapshot, safety, selective source invocation and v2 frame schemas.

The least elaborate faithful proof covers: Stage 1 no-change; one noncritical
delta; one mechanically decisive delta that directly yields Stage 2;
owner-message-driven requalification with unchanged facts; separate Stage 2
target, current-action and authority decisions; unresolved authority; exact
fact/rule anchor selection and single insertion; Markdown/structured semantic
equivalence where required; retry/recovery; packet integrity; and one
regenerated chronological HA journey. Reuse unaffected proof and do not rerun
broad suites without a named invalidated shared risk.

The canonical roadmap remains accurate: Item 1 still delivers governed-frame
confirmation, its sequence and dependencies do not change, and Item 2 remains
outside scope. The exact next decision is whether the owner approves this
protected plan correction and the sequence `Change Update -> Plan Review`.
That decision would authorize planning only. It would not authorize Execute,
Human Acceptance, normal confirmed-frame restoration, Change Complete,
archive, publication, release, deployment or Item 2.

**Owner decision:** on 2026-09-16 the owner answered `Approve`, confirming the
CR20-01 protected plan correction and `Change Update -> Plan Review` sequence.
The approval authorizes planning and its review only; all later effects listed
above remain unauthorized.

## Review Finding CR20-02 — Stage 1 omits the prior selected fact basis

**Source and checkpoint:** automatic bounded Change Review Stage 1 of delivery
checkpoint `91933bcca4f11b1ae5beb7efb7b59ac17bfaf6ce`, against stable reviewed
plan checkpoint `d054db5b37098a201e8218daff28fc241d5cc40e`.

**Evidence:** `buildInheritanceCheck()` selects current observations into
`keyFacts`, and `renderInheritanceCheck()` renders those current values. It
does not select or render the matching observations from the accepted record.
The complete prior semantic frame is present, but that is not the reviewed
compact prior/current factual basis.

**Assessment and disposition:** blocking implementation omission. The accepted
Task 20.2 and reviewed design require key prior and current facts so the agent
can assess continuity without reconstructing the earlier evidence. Pairing the
five YAML-selected current facts with their accepted predecessors is the
smallest faithful correction. It changes no protected plan, roadmap, authority,
supplier, state, packet, safety, or acceptance meaning.

**Route and proof:** the original Execute direction covers this exact within-
plan correction. Return only the Stage 1 fact projection, renderer, public
schema and focused tests to Change Execute, then automatically return to this
originating bounded review. Repeat focused runtime, representation, size,
strict OpenSpec and whitespace checks. Preserve the 153/153 shared-runtime run
because the correction does not change the loader or packet runtime. HA1–HA3
remain pending.

**Resolution:** the bounded Execute correction now projects each selected fact
as one compact `{ previous, current }` pair with its declared limitation. A new
focused check changes the accepted branch value independently of the current
value, verifies both appear in the structured and Markdown forms, and preserves
the 5,390-byte Stage 1 ceiling. Focused runtime verification passes 49/49;
strict OpenSpec and whitespace checks pass. CR20-02 returns to bounded review.

## HA-JOURNEY-01 — Acceptance surface omitted concrete resolved instructions

**Source:** owner Human Acceptance feedback after reviewed checkpoint `9fea015e`.
The owner found the journey understandable but unable to support inspection
because it showed schematic template excerpts rather than one actual Stage 1
and Stage 2 instruction with resolved content.

**Disposition:** accepted as a blocking implementation/documentation omission
within the reviewed plan. Tasks 17.7, 19.6, and 20.6 already require the complete
current journey and actual corrected outputs. The owner approved the bounded
correction. It changes no runtime, plan, roadmap, authority, safety, storage, or
acceptance meaning.

**Resolution:** `evidence/ha-agent-journey.md` now embeds one complete generated
4,137-byte Stage 1 instruction and one complete generated 65,718-byte Stage 2
instruction. Machine-specific worktree and executable paths and temporary
thread/agent IDs are replaced by four declared placeholders; no semantic
instruction, rule, fact, schema, decision field, limitation, or procedure is
omitted. HA1–HA3 remain pending for owner inspection.

### Automatic bounded review result

The correction is stable and restores the acceptance surface promised by the
reviewed plan. An independent extraction comparison reproduced each embedded
section exactly from its generated source after applying only the four declared
redactions. The Stage 2 copy retains all six manifest sections and its final
completion marker. No runtime or protected-plan behavior changed, and no new
implementation, documentation, privacy, authority, or roadmap finding was
identified. HA1–HA3 remain the next owner decisions.

## Review Finding CR21-01 — changed Stage 1 replay is misclassified as exact retry

**Source and checkpoint:** human-entry Change Review of delivery checkpoint
`1f68c0bdbcd3cf9442ce4d9b12c1be59885ba9e5`, against stable reviewed plan
checkpoint `9a94b3dc`. Coverage is effectively new and context-integrated: the
delivery changes the public confirmation interaction, runtime validation,
canonical frame and routing rules, generated guidance, and their combined
proof across 38 paths.

**Evidence:** the `decide` path in
`.openspec-kit/bin/governance-confirm-frame.mjs` treats a request as an exact
historical Stage 1 retry whenever the accepted record's semantic result has
source `stage-1-inheritance` and the same request digest. It does not require
the new decision to be `inherit`, and it does not compare the submitted
decision or rationale with the accepted payload. After one accepted inheritance,
replaying the same request with `decision: operate` or `decision: requalify`
therefore returns the earlier historical `inherit` result instead of refusing
the changed payload. The response also reports `recordDigest` from removed
input field `compactDigest`, so that value is undefined on the accepted public
schema.

**Assessment and disposition:** blocking implementation defect; no plan or
roadmap change. The approved opaque-request requirement says that replay with a
changed decision, rationale, or section content is not an exact historical
retry and must not advance state. The implementation violates that contract
at the Stage 1 boundary even though the current suites pass.

**Smallest correction and route:** Change Execute should bind accepted Stage 1
retry identity to the complete accepted decision payload (including decision
and rationale), or otherwise retain enough exact-payload identity to reject a
changed payload. It must never return historical `inherit` for a submitted
`operate` or `requalify` decision, and it must return the current request digest
under the public result field. Add focused cases for identical replay and for
changed decision and changed rationale on the same issued request. Preserve the
session, packet, CAS, Stage 2, snapshot, safety, and roadmap contracts. Return
the bounded correction automatically to this Change Review. HA1–HA3 remain
closed pending the correction and re-review.

## Task 24 linked correction Change Review — bounded Stage 1 and Stage 2, 2026-09-26

**Preflight and scope.** Automatic return from linked Execute checkpoint
`be9d3359f91c3c2e751961806e8d42702ad29f99` followed CR24-01 and
CR24-02 at review checkpoint `bdd578fe`. The canonical non-primary branch
and actual Paseo cwd/binding matched; the worktree was clean, OpenSpec 1.8.0
was healthy, Apply reported 165/165, and the committed snapshot blob matched
its worktree copy. The bounded Stage 1 stayed in this context. It rechecked
the two corrected surfaces and dependent proof under Deep challenge; the
unchanged v3 frame, v1 envelope, session CAS, specs, and roadmap alignment
retain their earlier bounded proof.

**Stage 1 and Stage 2 result.** CR24-01 is resolved at the delivered source:
public schema, unreadable-file, missing-value, session, request, replay,
route-source, and snapshot failures have action-owned fixes; unknown coded and
uncoded errors instruct report and stop. The Stage 2 pointer names the
candidate and both submit forms, and the Stage 1 result starts with its saved
file path. CR24-02 is resolved: Governance has one entry-route table, the
shared dispatcher reads retired option identities from the action definition,
and the managed block documents the Windows launcher and unchanged header.
The temporary second action still uses the shared dispatcher. No new material
plan or roadmap effect was found. The full runtime suite passed 35/35, the
fast suite 17/17, catalog/updater 21/21, release-bundle 13/13 from a clean
checkpoint, generated catalog check, strict OpenSpec validation, and whitespace
check. The Task 24 delivery is stable under these tested conditions. No
change delta was edited by this linked correction; the earlier Plan Review's
55-operation accepted-scenario and archive-applicability comparison still
applies. This review does not establish semantic agent reliability or owner
acceptance.

**Client observation and acceptance boundary.** In this owner-started
Codex-through-Paseo conversation, after delivery, this agent invoked the
public candidate CLI as an observation without using it as authority. A
Stage 2 `retrieve --change confirm-governed-frame --json` returned the correct
candidate, one saved 11,313-byte instruction ending in the completion marker,
and an issued request. The agent read it and submitted one qualified judgment
from the current owner grant with `submit --judgment - --json`; the first
submission accepted revision 1 and routed to Change Review. This was two CLI
calls and zero failed calls after delivery, with the `Governed Frame` header
rendered in the result. It shows the current client transport and judgment
path in this turn. It does not observe voluntary first-turn invocation in a
new session, Stage 1 client use, resume or compaction, Windows, Pi, or native
Codex. The planned fresh-session HA1 observation and owner HA1–HA3 decisions
remain open. Normal confirmed-frame reliance, Change Complete, archive,
push, publication, and Issue closure remain unauthorized.

## Owner-supplied fresh-session evidence review — 2026-09-26

**Source and scope.** The owner identified Codex resume session
`01a0de4e-5715-77b2-9528-9574fc1efd70` and requested an exhaustive
observable packet, timing/token and workflow efficiency assessment, and
external reviewer handoff. The exact local rollout covered five owner turns
from 15:21:11 to 15:54:08 UTC at reviewed delivery `549d944e`. This is a
human-entered, context-integrated Change Review Stage 2 evidence assessment.
The confirmed authority permits review-record and evidence writes and a local
checkpoint, but grants no Human Acceptance, restoration, completion, archive,
or external packet publication. The [manifest](evidence/session-transcripts/ha-fresh-session.manifest.json)
binds the source and redacted export; the [ordered transcript](evidence/session-transcripts/ha-fresh-session.jsonl.gz)
and [assessment](evidence/session-transcripts/ha-fresh-session-review.md)
preserve every available agent-visible call/output pair and usage record.

**Finding HA-FRESH-01 — reduced initial instruction, recurring overhead unresolved.**
All four governed turns invoked `retrieve` first. The initial path read an
11,313-byte Stage 2 instruction and used three CLI calls with one recoverable
`missing-judgment` failure. Against the earlier O8 confirmation journey's
30,484 bytes/eight calls/two failures, that initial path is smaller and has
fewer calls, but O8 is not a controlled instruction-only comparator. Each of
three governed follow-ups requalified after Stage 1, read another 12,130–12,301
bytes of Stage 2, and used three CLI calls. Across five turns, confirmation
call/output intervals totaled 105.143 seconds of 318.472 active-turn seconds.
The short inheritance and route-change-without-frame-mutation paths were not
observed. The source does not establish that the approach is faster or uses
fewer tokens than prior instruction-only governance. Classification: initial
CLI improvement **supported within the O8 conditions**; overall efficiency
**inconclusive**; low recurring burden **not demonstrated**. Independent
review should challenge whether the owner follow-ups truly changed authority
or the agent unnecessarily replaced a frame that could have been inherited.

**Human Acceptance disposition.** HA1 is partial: correct target, read-only
authority, route and user response appeared, and the first valid submission
succeeded after one failed attempt; no inheritance or full journey was shown.
HA2 is partial: missing-baseline, `missing-judgment`, and changed-direction
requalification appeared, while the named recovery and unsupported-client
cases did not. HA3 has no owner inspection or acceptance in this session.
No HA label is accepted. No plan, roadmap, code, or documentation correction
is authorized by this assessment; any proposed change follows its owning
workflow. External Stage 1 advice remains read-only and cannot decide HA or
apply a remedy. No normal reliance or lifecycle completion is inferred.

## External Issue #86 receiver — local Preflight and Stage 2, 2026-09-26

**Source and gate.** The owner supplied `Domestic0641/openspec-governance-kit#86` as reusable external Stage 1 advice, not mutation or acceptance authority. This human-entered Change Review used context-integrated local Preflight and Stage 2. The clean registered `change/confirm-governed-frame` worktree, actual `PASEO_AGENT_CWD`, and delivered tip all matched `4b35588503700d082a909f06c9578a99c9a6f74d`. OpenSpec Status reported complete artifacts; Apply reported 165/165 tasks. The last stable independent plan review is PRF6C; Task 24 delivery and linked review are the immediate implementation baseline. The external advice concerns this whole delivered result and its user journey, so assessment covers affected confirmation, authority, persistence, proof, and documentation surfaces. The human entry does not trigger another isolated Stage 1. The remote body was received whole and all Issue comments were paginated; the immediate pre-write reread found the same body and zero comments. Exact receipt and local limits are in `evidence.md`.

**Owner decisions OD-1–OD-12 — accepted as applicable owner input, pending protected-plan authorization.** Preserve target plus authority grant in frame v3; the grant may cover a journey and pre-authorize later owner-decision points without bypassing workflow gates. Route is transient next action. Normal inheritance is one read, no submission or OSGK write. Same-target grant changes use a narrow amendment. Automatic reuse checks repository, canonical worktree, actual branch, and genuine required session binding; semantic contradictions can still trigger selective requalification. Expensive facts and qualification sources are not normal-turn watches. A bounded paired evaluator belongs outside production runtime. Automatic turn-start hook delivery remains later work. These decisions supersede route persistence, every-turn inheritance transactions, HEAD/progress invalidation, every-turn qualification-source digests, and a generalized dependency monitor. Preserve independent gates, restrictions, source recovery, safe true mutations, snapshots, and HA. These are coherent with Item 1's target and with the prior owner deferral of native and wider client support, but materially replace PRF6C's current interaction and evidence strategy. Review cannot edit the plan under this authority.

**EFF-01 — accept, plan correction.** Source inspection supports the repeated OpenSpec collection path; its at-least-21-launch estimate is static, not measured host latency. Change normal retrieval to cheap selected core facts and read-only operation; retain action-specific Preflight. Require process/write tracing and cold/warm host measurement before speed claims.

**EFF-02 — accept, plan correction.** The fresh session shows all three governed follow-ups requalified; exact necessity is unaudited. Specify true zero-write inheritance, distinguish conversational focus from a changed grant, and audit exact messages and preceding grants. Do not retroactively assert those decisions were wrong.

**EFF-03 — accept, plan correction.** O8 is not a matched instruction-only timing/token control. Plan a bounded paired real-client comparison of outcome, authority, reliability, and whole-workflow cost. No default rollout or efficiency claim follows from the current numbers.

**EFF-04 — accept as proof gap, plan correction.** Published arithmetic agrees with the committed assessment, but the advisor did not decode every exported record. Verify the gzip/hash, record order and call/output pairing, truncation and failures, usage semantics, exact follow-up wording, and redaction. Correct only contradicted claims and retain historical evidence.

**EFF-05 — accept, plan correction.** The current public/private inheritance transaction, route submission, broad baseline, and saved Stage 1 instruction conflict with OD-4/5. Revise contracts, storage, procedure, migration, tests, and documentation together. Preserve true mutation CAS, exact retry, packet protection where still needed, and historical snapshot envelope.

**EFF-06 — accept, plan correction.** Add a same-target authority-only mutation with complete grant/provenance replacement, current core and revision checks, atomic persistence, safe exact retry, and rejection of target/route/status fields. An immediate restriction remains binding if persistence fails; dependent work stops.

**EFF-07 — accept, plan correction.** Make repository, actual worktree, branch, and session mismatch automatic barriers to inheritance. Keep HEAD, dirt, task progress, broad diagnostics, and full source hashing out of normal retrieval; keep agent-requested reconsideration and selective action evidence. Unknown or unsafe identity stops or reconstructs safely.

**EFF-08 — accept as a test prerequisite, plan correction.** The first scored paired runner must drive a genuine supported Codex-through-Paseo persistent client. Validate startup cwd, binding, continuation identity, stream completeness, and cancellation. Native Codex or fabricated Paseo identifiers cannot prove Item 1 support. If a bounded public interface is unavailable, report that blocker without a scored claim.

**Correction classification and route.** These eight findings form one protected-plan correction batch: requirement/scenario meaning, interface architecture, persistence, documentation, task decomposition, and evidence strategy change together. The current implementation may conform to the prior reviewed plan; this is an owner-directed successor, not retroactive noncompliance. The four-item roadmap, separate default decision, HA1–HA3, and deferred Codex/Pi Windows/Linux with/without-Paseo matrix remain. No roadmap-layer edit is indicated by the local comparison; the canary remains Item 1 evidence, and rollout remains a later gate. The full affected/preserved surfaces, Task 25 realization, host checks, and proof map are retained below and in `evidence.md`. Next route, after exact owner confirmation of the proposed protected meaning and sequence: Change Update → Plan Review → separately qualified Execute → this originating Change Review. This review does not authorize any of those writes or a paid experiment.

**Acceptance status.** HA1 and HA2 remain partial; HA3 remains unaccepted. The current delivered result is not acceptance-ready because the owner has now qualified a different interaction and comparative-evidence result, and the paired outcome is unproved. No restoration, completion, archive, push, publication, merge, default rollout, or Issue closure is authorized. Issue #86 remains open.

## Issue #87 external Plan Review receipt and local Stage 2 — 2026-09-26

**Preflight and source.** The owner returned `Domestic0641/openspec-governance-kit#87` for local Plan Review Preflight and Stage 2. The complete 25,246-character body and all comment pages were read. An immediate pre-write reread found the same body and zero comments; exact receipt is in `evidence.md`. The advisor inspected `c5cd4d2db050cf47da632aeed71b8c26c17d05c3`; the clean registered `change/confirm-governed-frame` worktree, actual Paseo binding, and local HEAD match. OpenSpec 1.8.0 Preflight/Doctor, Status, Apply, and strict validation passed. The schema reports proposal, three specs, design, and tasks complete, with 165/177 tasks checked and Task 25.1–25.12 open. The current proposal has one controlling Evidence and Acceptance Plan with AE1–AE5 and HA1–HA3; the design has one controlling Documentation Plan. `skip_specs` is absent because behavior contracts change. This automatic Update return includes externally supplied read-only Stage 1; no internal reviewer was dispatched. Its changed core contract, three specs, evidence strategy, and connected Task 25 work are effectively new coverage. Deep challenge is proportionate; the external packet supplies substantive Stage 1, and this context owns Stage 2.

**PR86-01 — accept, bounded plan correction.** The active runtime delta still says production readiness depends only on Pi-through-Paseo, contradicting PRF6C's settled deferred Codex/Pi × Windows/Linux × with/without-Paseo qualification. Replace that requirement and scenario with the full separately governed matrix while keeping Item 1 Codex-through-Paseo only. Add a Task 25 consistency check; do not implement the matrix. This is blocking because the archive result would otherwise encode a narrower prerequisite than the controlling owner decision. No roadmap edit is needed.

**PR86-02 — accept, bounded plan correction.** The design's unspecified compatibility marker and the qualification delta's issued-request identity rule leave `amend-authority` without a settled stale-contract boundary. Specify one action-owned finite `contractRevision`: stored in the private record, returned and compared on healthy retrieval, and sent as `expectedContractRevision` with `expectedRevision` and complete authority for amendment. Recheck core, record revision, and contract revision before mutation; include operation, predecessor, contract revision, and complete payload in retry identity. Bump only for an installed change that makes an older record unsafe to reuse. Preserve packet/source identity for full requalification; direct amendment uses the finite revision instead of a Stage 2 packet. Mismatch refuses without changing state and requires fresh retrieval/requalification. A failed restriction persistence yields no success, stops dependent work, and cannot claim durable revocation after loss of context. This is a necessary compatibility and permission clarification within the owner-approved authority-amendment result, not a new product capability. Frame v3, no per-turn digest, and true-mutation CAS stay intact.

**PR86-03 — accept, bounded plan correction.** The paired experiment's control and score are consequential decisions still left to Execute. Define one corrected-implementation common base with equal prompts, model/reasoning settings, permissions, evidence, and workflow rules. Treatment uses normal confirmation CLI; an experiment-owned frozen control overlay changes only confirmation transport to canonical Governance/frame/routing reading without the CLI, permits context reuse, and grants no extra effect. Preserve the overlay identity. Define the metric dictionary, summary admission, and four result classes before apparatus work; detailed accepted realization is in `evidence.md`. A missing or invalid arm exposes no scored comparison. An authority/correctness regression cannot be offset by speed. Comparable actual cost is required for the roadmap cost/default claim; raw tokens are not cost. Conflicting efficiency measures or absent comparable cost yield inconclusive, absent a reviewed prior trade-off. This makes the approved paired canary executable without turning it into a permanent service or adding scored retries.

**Disposition and route.** The three findings are one bounded correction to the already owner-approved Issue #86 plan. They preserve target, roadmap item, three-path behavior, no-write inheritance, grant/stop meaning, separate client matrix, HA labels, and default gate. They add no implementation, paid run, external effect, or new roadmap outcome. Existing owner approval covers completing this plan and Plan Review; route one Change Update for the exact proposal/design/spec/task/evidence corrections above, then return to Plan Review. Preserve Issue #86 decisions and checkpoints. Current plan is **not stable**. Execute, paired dispatch, HA, restoration, rollout, completion, archive, publication, merge, and Issue closure remain unavailable.

## PR86-01–03 corrected plan return — Plan Review Stage 1 and Stage 2, 2026-09-26

**Preflight.** Automatic return from Change Update checkpoint `99a4cce7aef8aaeb26c0df0e45bf9cdbf4113e0e` after local Issue #87 dispositions at `c6c0e5c4`. The registered non-primary change branch/worktree, actual Paseo cwd/binding, and clean tip match. OpenSpec 1.8.0 Preflight/Doctor, Status, Apply, and strict validation pass. Proposal, three existing delta files, design, and tasks are complete; Apply reports 165/177 checked, with exactly Task 25.1–25.12 open. This bounded return touches the proposal, design, two deltas, tasks, and evidence; it changes no roadmap or implementation. Deep context-integrated Stage 1 covers those changes and dependent proof. The external Stage 1 packet remains the original broader challenge; no second isolated reviewer was dispatched.

**Independent challenge and dispositions.** PR86-01 is resolved: the runtime ADDED requirement and scenario now require the separately governed Codex/Pi × Windows/Linux × with/without-Paseo matrix before broad support claims; Task 25.1/25.12 check consistency without implementing it. PR86-02 is resolved: the action-owned finite `contractRevision`, stored/current comparison, `expectedContractRevision` and record revision, immediate mutation checks, refusal/reconstruction, exact retry identity, and direct-amendment versus issued-packet protection are coherent in the design and both affected deltas. Failed restriction persistence stops current dependent work without a false durable-revocation claim. PR86-03 is resolved: the same corrected checkpoint and frozen transport-only control overlay isolate the CLI-mediation question. The metric dictionary names sources and units; summary admission excludes incomplete pairs; the exact no-tolerance cost-and-active-time rule separates better, no worse, worse, and inconclusive while authority/correctness gate first. Task 25.9–25.11 implement and validate that reviewed rule before any separately authorized scored dispatch. The design records no scored retry, no production service, and a truthful client-feasibility stop.

**Minimum sufficient result and roadmap.** The smallest credible result is the three-path confirmation contract plus one bounded comparison with an instruction-only control. The finite compatibility revision is needed to prevent stale authority amendment without restoring source-wide per-turn hashes. The metric/control definitions are needed to make the already-approved canary interpretable; neither adds a later-item production action. The four-item roadmap, target-enrichment dependency, default-release owner decision, and deferred platform matrix remain aligned. “Governance returns a route” describes the full semantic path, not a mandatory CLI route transaction. No roadmap-layer correction is needed.

**Proof and readiness.** The current proposal has one controlling Evidence and Acceptance Plan with sequential AE1–AE5 and HA1–HA3; the design has one controlling Documentation Plan. Historical headings are marked historical. The current tasks point to repository-local realization sufficient for a fresh executor; no Issue retrieval is needed. `skip_specs` remains absent correctly. OpenSpec reports 55 delta operations; all accepted scenario titles in the four MODIFIED `governed-work` requirements remain present (22/25, 17/17, 11/12, 4/7). The corrected runtime requirement is an ADDED delta, so no accepted scenario is silently removed by its title change. Strict validation, documentation-target links, and whitespace checks pass. Existing safety, packet, snapshot, and distribution proof is reused only within unchanged assumptions; AE1–AE5 reopen affected claims. The planned transcript audit, real client feasibility, paired score, and owner HA remain unproved and correctly assigned to delivery/review.

**Stage 2 result:** the corrected Task 25 plan is stable and Apply-ready within Item 1's Codex-through-Paseo boundary. No further plan correction is required by PR86-01–03. This review grants no Execute, paid dispatch, HA, restoration, default rollout, completion, archive, publication, merge, or Issue closure authority. Separately qualify Change Execute for the stable plan; completed delivery returns to the originating Change Review.

## Issue #88 plan correction intake — Change Update, 2026-09-26

The owner approved revising the Task 25 plan to reflect the complete external Stage 1 recommendations, including D1: keep the consumed pair `inconclusive` as historical Item 1 evidence, move further comparison to the separate pre-default gate, and use an installed-consumer conformance scenario for Item 1's remaining real-use proof. This supersedes the PR86-03 proof method for future Task 25 work; PR86-03's frozen rule and terminal observed classification remain the historical basis for the consumed pair. The external packet is advice, not a formal local Change Review disposition. Local Stage 2 still owns final ERX-01–08 findings and host checks H1–H7 when a completed delivery becomes eligible.

The correction remains inside Item 1: it changes evidence strategy, evaluator work, documentation and test inventory plans, and the tasks that finish this change, while retaining the runtime behavior contract. The three delta specs still describe the same target, authority, retrieval, amendment, requalification, and receiving-gate behavior; `skip_specs` remains absent. No roadmap text, implementation, or acceptance status changes in this Update. The four-item roadmap already locates a paired canary at the later pre-default gate. R1 becomes Task 25.12 evidence reconciliation; R2 becomes bounded implementation work in Task 25.9, subject to the owning delivery gate; R3 supplies the revised proof method, fixture, checker, trial, counted-run sequence, and documentation plan. The exact scenario and proof obligations are recorded in the current design and tasks, with source and limitations in `evidence.md`.

The owner approved plan correction, not D2's counted-run number or D3's run permission. A stable Plan Review must assess this successor plan before Execute can deliver it; any paid run still needs separate authority. HA1–HA3, normal-reliance restoration, default rollout, completion, archive, publication, merge, and Issue closure remain pending. Return this plan to Plan Review before making an implementation correction or treating ERX findings as locally disposed.

## Issue #88 corrected-plan return — Plan Review Stage 1 and Stage 2, 2026-09-26

**Preflight and scope.** Automatic Change Update return at clean `03eb76c1c2ff203b86debbd4b406a920e4759e5c`. The registered branch, actual Paseo workspace and binding, OpenSpec 1.8.0 preflight/Doctor, complete schema artifacts, four open Task 25 items, and strict validation agree. This is bounded proof-method coverage within Item 1; Focused context-integrated Stage 1 examined the changed proposal, design, tasks, local advisory support, unchanged delta behavior, and roadmap trace. No isolated reviewer or paid run was dispatched.

**Stage 1 challenge.** The old single paired journey could not establish a CLI mediation benefit, and keeping its elaborate cost comparison as Item 1's remaining proof would repeat that mismatch. The replacement four-turn scenario directly observes the real agent's fresh qualification, reuse, amendment, and target change. A simpler scripted-only check cannot show real agent behavior; an immediate repeated pair would add cost without repairing the first pair's intervention gap. The shared checker, bounded fixture, six negative logs, and one-arm client path are justified by outcome and authority checks. The trial and counted sessions remain separately authorized and have no result-driven retry. The later paired comparison stays at the roadmap's pre-default gate. No roadmap-layer edit or new product behavior is needed.

**Stage 2 result.** The revised Task 25 plan is stable and Apply-ready for the approved Item 1 proof correction. R1 is specified for evidence reconciliation, R2 for bounded delivery correction, and R3 for conformance proof. ERX-01–08 remain external advice awaiting eligible Change Review Stage 2 after completed delivery; this plan review does not dispose them. H4–H7 and D2/D3 remain explicit delivery or owner decisions. AE1–AE5 require claim-specific verification, while HA1–HA3 remain undecided. This result grants no Execute, trial, counted run, Human Acceptance, normal-reliance restoration, default rollout, completion, archive, publication, merge, or Issue closure. Return a separately qualified delivery to the originating Change Review.

## Issue #89 external Plan Review receipt and Stage 2 — 2026-09-26

**Preflight and source.** The full open Issue #89 body and its one owner-authored packet comment `IC_kwDOTiyIV88AAAABXLgbKw` were read, then the complete comment set was refreshed immediately before this record. The advisor inspected clean `0b259937d1af4269ec0e60adaef043d04d2277ab`; local HEAD, registered branch and Paseo workspace/binding matched. OpenSpec 1.8.0 preflight/Doctor and Status passed; the plan is schema-complete, Apply has four open Task 25 items, and strict validation passes. Human-supplied advisory feedback enters Stage 2. The packet supplies independent Stage 1; no internal reviewer was dispatched. Review covers the new proof method and directly dependent runner, CLI markers, roadmap claims, tasks, documentation, and evidence. The earlier stable finding is reopened by three blocking scenario defects.

**PR88-01 — accept, blocking plan correction.** The existing runner creates an `eval-…` branch, losing the fixture's `change/add-greeting` candidate and canonical worktree placement. Add a separate conformance entry point that checks out the existing change branch and asserts branch, startup cwd, and `PASEO_AGENT_CWD`; preserve the consumed-pair entry point. The source-backed `checkout-branch` route exists, but actual fixture use remains H8.

**PR88-02 — accept the defect; reject the proposed edit-without-commit repair.** The fixture with only proposal and tasks is incomplete under OpenSpec 1.8.0 (H9). Editing its `tasks.md` would require the owning planning workflow and its checkpoint/review handoff; a prompt forbidding commit and review would make a compliant agent stop, not make the edit permissible. Replace turn 2 with a governed read-only planning assessment of `add-greeting` that calls for no file change. Keep turn 1's grant broad enough that turn 3 can meaningfully restrict edits. Require no repository effects on all turns. This narrower scenario still tests fresh qualification, unchanged reuse, authority restriction, target switch, branch-candidate selection, and no incidental write. It does not claim to test an authorized file mutation. The exact turn-1/2 prompts and checker effects require owner confirmation with the plan correction.

**PR88-03 — accept, blocking plan correction.** Define setup, scenario/checker, and agent-behavior trial outcomes before trial dispatch. Allow bounded correction and a newly labelled trial only for the first two; retain agent-behavior results unchanged. Set at most three trial attempts in the later D3 request. Check H5–H11 and complete the last permitted trial before the final scenario/protocol hash freeze. No counted run is authorized or retried by this disposition.

**PR88-04 — accept the recovery concern with a proof adjustment.** Missing/unusable retrieval should direct ordinary requalification and reserve trusted-source fallback for a change to confirmation code or governing sources. Mark `--change` optional. Test the public outcome and guidance meaning; an exact prose string check alone would not prove agent judgment or governed behavior.

**PR88-05 — accept, plan correction.** Add a separate conformance protocol with builder/scenario/checker/runner hashes, actual client settings, finite limits and budget, trial cap, N, allowed effects, outcome classes, and no result-driven retry. Preserve the consumed pair's `protocol.json` bytes and reproduction path.

**PR88-06 — accept, plan correction.** Specify operation/outcome markers, top-level call order and parallel-batch semantics, packet completion marker before submit, header target, and effect checks. Use the actual exported call/input/output schema for Tier 1. Validate nested execution extraction with known examples; do not infer semantic authority from accepted CLI output.

**PR88-07 — accept, plan correction.** Turn 1 must omit the change name so the branch supplies only a candidate that the agent still judges. Report turn-1 calls, failures, and instruction bytes beside the recorded pre-correction values (3 calls, 1 failure, 11,313 bytes), without a causal conclusion.

**PR88-08 — accept, plan correction.** Put the `agent-action-conformance` guide group and inventory registration into Task 25.9, with purpose, apparatus, trigger, limit, and later-action reuse; design prose alone is insufficient for a fresh executor.

**PR88-09 — accept, plan correction.** Express D3 as one later owner request covering maximum trial attempts, D2's N, frozen time/token and budget ceilings, and counted-run admission after a trial with no open setup or scenario defect. Neither this disposition nor a stable future plan supplies that run authority.

**Route and stability.** PR88-01–03 block the current proof plan; PR88-04–09 are connected corrections, not separate outcomes. The resulting minimum-sufficient plan is a bounded read-only four-turn conformance journey with a checked scripted log, one-arm real-agent observation, and a separately governed pre-default comparison. It removes the incompatible tasks-file mutation but preserves D1, runtime requirements, the consumed `inconclusive` pair, roadmap order, AE/HA labels, and the later default gate. No roadmap-layer text change is needed. The existing plan is **not stable**. Send the exact proposal/design/Task 25/evidence correction to Change Update, then return to Plan Review. Current authority permits this review record and recommendation, not the protected plan edit, implementation, trial, counted run, Human Acceptance, restoration, default rollout, publication, merge, or Issue closure.

## Issue #89 owner-approved Change Update — 2026-09-26

After the Stage 2 briefing, the owner asked what the dummy change meant and whether OpenSpec files would be created. The response identified `add-greeting` and `fix-typo` as temporary test-repository changes with minimal proposal and tasks files, explained that the four-turn journey only inspects them, and stated that no fixture had yet been created. The owner then approved making the corrections. This confirmation covers the Stage 2 plan correction, including the read-only turn-2 divergence from the advisor's draft, and its Change Update → Plan Review sequence. It does not authorize fixture construction now, source edits, a trial, counted sessions, or later effects.

The corrected proposal and design remove the contradictory tasks-file edit, require a branch-candidate turn without a repeated target, specify the current runner's existing-branch adaptation, checker rules, bounded trial classes, and separate conformance protocol, and preserve the consumed pair. Task 25.9 now owns the documentation group and inventory registration. A disposable OpenSpec 1.8.0 check confirmed that proposal-and-tasks-only dummy changes are incomplete and fail strict validation for no delta; the fixture plan records this as expected input rather than claiming fixture validity. The real change plan must still pass strict validation. The runtime delta specs and `skip_specs` classification remain unchanged because the accepted behavior contract did not change. Plan Review must independently decide stability; this Update does not make that decision.

## Issue #89 corrected-plan return — Plan Review Stage 1 and Stage 2, 2026-09-26

**Preflight and scope.** Automatic return from approved Change Update checkpoint `b4346056b71a9c89e5f88a8007c64edbe259680a`, following Issue #89 Stage 2 at `c242ddb7`. The registered change branch/worktree, actual Paseo cwd and binding, and clean tip matched. OpenSpec 1.8.0 Preflight/Doctor and Status passed; the proposal, three delta files, design, and tasks are complete, with exactly 25.9–25.12 open. Strict validation and whitespace checks pass. This bounded return changes the proof method, fixture, checker/runner plan, documentation and evidence strategy, and Task 25 realization; it does not change the runtime behavior contract, roadmap, or implementation. Focused context-integrated Stage 1 inspected these changes and dependent claims, reusing the external Issue #89 Stage 1 packet without another dispatch.

**Independent challenge.** The four-turn sequence now uses the existing change branch, asks for no OpenSpec file edit or commit, omits the change name on turn 1, and tests unchanged frame reuse on a governed planning assessment. The dummy change is intentionally incomplete; Status and strict-validation failure are expected fixture observations, while the real change plan validates strictly. The existing-branch runner path, separate conformance protocol, real-format golden and broken logs, nested-call/parallel-order checks, bounded trial classification, final freeze after a viable trial, and single later D3 request are coherent. A purely scripted check would not observe agent behavior; a repeated paid pair would not correct the first pair's intervention gap. The bounded fixture and one-arm real session are proportional to Item 1's proof question. The checker reports mechanical CLI/order/effect conformance, while semantic grant fidelity and the owner's understanding remain separately observed in HA1–HA3; a text marker alone never proves permission. The test guide and inventory have explicit Task 25 ownership. The consumed pair's `inconclusive` result, earlier evidence limits, four-item roadmap, and later pre-default canary remain intact.

**Stage 2 result.** PR88-01–09 are resolved in the corrected plan at the detail needed for a fresh executor. The Task 25 plan is stable and Apply-ready within Item 1's Codex-through-Paseo boundary. AE1/AE3 reopen only for affected recovery/help claims, AE4 requires scripted checker proof plus genuine agent observations, and AE5 requires inventory, distribution, and preservation of the consumed protocol; all remain pending delivery evidence. HA1–HA3 remain undecided. H8 actual fixture checkout and H5–H7 remain delivery checks. D2 and D3 remain one later owner decision on N, trial cap, limits, budget, and run permission. Stable planning grants no Execute, trial, counted run, Human Acceptance, restoration, default rollout, completion, archive, publication, merge, or Issue closure authority. Completed authorized delivery returns to the originating Change Review.

## Issue #90 returned advice — Plan Review Stage 2, 2026-09-26

**Receipt and gate.** Issue `Domestic0641/openspec-governance-kit#90` body and its only comment, `5850772271` by `Domestic0641` at `2026-09-26T23:10:39Z`, were read completely and checked again before this write; no addendum appeared. The advisor inspected `3290d3d8ba50c158970cea54bab70d7617023aba`, which remains the clean local HEAD on the registered change branch and Paseo worktree. OpenSpec 1.8.0 preflight and Doctor pass; Status reports all four planning artifacts complete, Apply reports 173/177 tasks checked, and strict validation passes. This human-supplied review enters Stage 2 directly. The current candidate CLI was invoked at session entry, but its result is diagnostic only: confirmation code and governing sources are under change here. The direct owner request, known reliable source checkpoint `59ae227f`, current skill, and repository records supply the review authority and admission. No normal-reliance restoration is inferred.

**F1 — accept with a narrower cause, plan correction.** Current missing/wrong-session human rendering in `interfaces.mjs` shows a blanket `Run ... requalify` instruction and omits the recovery basis and lightweight explanation exception. Task 25.9 does not yet specify a conditional public instruction. The observed skipped command occurred at the earlier `c242ddb7` state, so it does not prove the later corrected plan failed in use; source inspection independently establishes the plan gap. Specify conditional human and JSON instructions: governed BUILD/CHANGE work must requalify, a standalone read-only explanation may proceed visibly unconfirmed without a phase or authority claim, a pure accepted operation follows its own contract, and a committed frame is historical evidence. Apply the same meaning to `missing` and `wrong-session`; preserve the distinct unsupported-binding path. Update `confirm-frame-retrieve.md` step 4 and the complete affected retrieval requirement block plus an explanation scenario in the `agent-action-runtime` delta. Do not let the explanation exception interrupt unfinished governed work or authorize a mutation. The exact marker wording is proposed plan meaning, not approved implementation.

**F2 — reject the staleness claim; retain the behavior observation.** The follow-up session's own `git log -4` showed `c242ddb7` at HEAD. The later `3290d3d8` checkpoint cannot contradict a footer about that earlier state. The visible call order was `retrieve` returning `missing`, then a documentation search, with no `requalify`; that is an agent behavior observation, not proof of a CLI defect. The footer's grant claim is not independently verified by the clipped historic command display. Record no stale-checkpoint failure and add no footer-text checker rule.

**F3 — accept with context qualification, blocking proof correction.** Keep the reviewed four-turn governed journey and add a separate single-turn new-session handoff in the same temporary `add-greeting` fixture worktree. Its standalone read-only question asks what the dummy change means and forbids edits. Allowed paths are no retrieval, or missing-state retrieval followed by requalification and accepted submission, or missing-state retrieval followed by an explicitly unconfirmed answer. A checker must fail `retrieve` missing followed by neither requalification nor the visible unconfirmed marker; add valid logs for both invoked paths and that broken mutation. The checker also verifies no edit, commit, or amendment and reports the first paragraph's target. A no-retrieval path is reported as not invoked, not as proof of CLI recovery. If a prompt continues unfinished governed work, it requires requalification and must not use the explanation exception. Measure handoff calls, failed calls, bytes, and time separately. Task 25.9 owns renderer, procedure, delta, scenario, checker, golden and broken logs; 25.10 owns the second-session setup check before a trial; 25.11 includes each authorized H1 session and its separate measures; 25.12 reconciles the observation and result. A later D3 request must budget the added sessions. The trial cap and no-result-driven-retry rule remain.

**F4 — accept the narrower response.** Measure handoff burden through H1 before proposing a roadmap-level note. The existing recovery route rebuilds from current evidence and historical checkpoint data; it does not need a new adopt operation. Remove the misleading `explicitly adopt` diagnostic or leave the idea outside Item 1. Do not display a historical frame as current authority on the unhealthy path. Revisit strategy only if measurements or Human Acceptance show material burden.

**F5 — accept the clarity defect; owner choice remains.** The phrase `under change` needs an agent-checkable definition: active work or the current branch modifies the confirm-frame action, runtime, procedures, frame/routing standards, or Governance. In that condition use the known reliable source directly; a candidate CLI diagnostic cannot approve itself. This branch meets that condition. Whether continued candidate-CLI dogfooding is an approved experimental exception, and where that exception is recorded, requires an explicit scoped owner decision. This review itself does not grant it. The candidate CLI use at this review's entry is retained as an observation and not relied on for authority.

**Scope and route.** F1, F3, and F5 block the current plan's stability; F4 is a connected measurement and wording correction. F2's staleness allegation is rejected. The minimum sufficient result adds one bounded handoff scenario and conditional recovery meaning to the existing four-turn proof, with no new production evaluator or roadmap outcome. Preserve D1 and the consumed pair's `inconclusive` classification, existing-branch runner, separate frozen protocol, trial cap, HA1–HA3, and later D2/D3 owner decisions. The needed proposal/design/delta/Task 25 correction is protected plan meaning: route only after exact owner confirmation through Change Update, then Plan Review. No implementation, trial, counted run, acceptance, publication, or Issue closure follows from this disposition.

## Issue #90 owner-approved Change Update — 2026-09-26

The owner approved the stated protected plan correction and Change Update → Plan Review sequence, including the decision that candidate CLI output on this branch is experimental observation only. No candidate call qualifies its own authority; the known reliable source remains controlling until reviewed delivery, applicable Human Acceptance, and an explicit scoped restoration decision. This approval covers existing change-local proposal, design, affected `agent-action-runtime` delta, Task 25, review records, and checkpoint. It grants no source implementation, fixture construction, trial, counted session, D2/D3, acceptance, publication, or Issue closure.

The correction adds a conditional missing/wrong-session recovery contract and a separate H1 new-session explanation after the existing four-turn journey. The real change plan keeps the same Item 1 target, D1, consumed `inconclusive` pair, existing-branch runner, separate conformance protocol, trial cap, later D2/D3, and HA1–HA3. It does not change roadmap strategy or the other two delta specs. The runtime delta remains `ADDED`, and `skip_specs` remains false; the new explanation scenario is in the complete requirement block. Plan Review owns stability and any new finding after this Update.

## Issue #90 corrected-plan return — Plan Review Stage 1 and Stage 2, 2026-09-26

**Preflight and scope.** Automatic return from approved Change Update checkpoint `bab4c772a90716ed635d58666c42f71c41d5a049`, successor to Issue #90 review `8b102880`. The registered branch, non-primary Paseo worktree, actual cwd and `PASEO_AGENT_CWD`, and clean tip match. OpenSpec 1.8.0 preflight and Doctor pass; Status reports complete proposal, specs, design, and tasks; Apply reports 173/177 checked with only 25.9–25.12 open. Strict validation and whitespace checks pass. Coverage is bounded to the new recovery contract, H1 session, and their proof dependencies. Focused context-integrated Stage 1 uses the complete external Issue #90 advice and locally verified host checks; no isolated reviewer or paid agent was dispatched.

**Independent challenge.** The plan distinguishes an independent standalone explanation from a question during unfinished governed work. The visible `Frame: unconfirmed` marker never grants authority or proves classification; H1's checker observes ordering and effects, while prompt and final-answer meaning remain human-reviewed. Its no-retrieval path is reported as not invoked. The separate H1 session preserves the original four-turn governed path and tests the missing-state behavior that path cannot show. One extra session per counted run adds bounded setup, time, token, and budget burden, all recorded under later D3. A scripted-only check could prove checker agreement but not real handoff behavior; folding H1 into turn 1 would change that turn's fresh-governed qualification test. The Documentation Plan names the new scenario, marker limit, guide group, trigger, and reuse; Task 25.9 owns that update. No new evaluator service or roadmap outcome is needed. The known reliable source remains controlling for this branch; candidate CLI use in future authorized tests is observation, never self-qualification.

**Delta and proof disposition.** The affected `agent-action-runtime` operation is `ADDED`, with no accepted-spec counterpart. Its complete prior seven-scenario set is preserved and the explanation scenario is added; `skip_specs` remains false. The two other delta files and their accepted meanings are unchanged. AE1 and AE3 require updated missing/wrong-session and trusted-source recovery proof; AE4 requires scripted H1 valid/broken paths plus genuine agent observation and separate semantic judgment; AE5 requires the conformance guide/inventory and frozen protocol identity. Earlier unaffected automated proof remains within its recorded conditions. HA1–HA3 stay undecided; HA2 must show the real recovery and marker limitation. H5–H11 and disposable H1 placement remain delivery-time checks. The consumed pair remains terminal and `inconclusive`; D2 and D3 are still one later owner decision including H1 time, token, and budget limits.

**Stage 2 result.** F1, F3, F4, and F5 are realized in the corrected plan; F2's staleness claim remains rejected, while the skipped requalification remains a distinct agent-behavior observation. The corrected Task 25 plan is **stable and Apply-ready** for separately authorized delivery. Plan stability grants no Execute, fixture construction, trial, counted run, Human Acceptance, reliance restoration, default rollout, completion, archive, merge, publication, or Issue closure. Delivery returns to the originating Change Review after its own gate.

## Owner withdrawal of the Issue #90 handoff check — 2026-09-26

After the corrected-plan review, the owner asked what H1 meant and then directed: "Remove that. I don’t approve that. It’s over building." This withdraws approval for the separate new-agent `add-greeting` handoff session and all H1-specific fixture, runner, checker, golden-log, measurement, and D3 budget work. F3's H1 response and F4's H1 measurement route are superseded; do not treat the prior stability decision as approval to deliver them. The four-turn governed journey and its existing proof method remain. The owner did not withdraw the separately approved conditional missing-frame guidance or known reliable source boundary, which remain in the plan without an H1 test. The observed skipped `requalify` and rejected F2 staleness claim remain historical evidence; neither creates a new required session. This is a narrower Item 1 plan correction with no roadmap or implementation effect. Return the corrected plan through Change Update and Plan Review before Execute.

## H1 removal return — Plan Review Stage 1 and Stage 2, 2026-09-26

**Preflight and challenge.** Automatic return from clean Change Update checkpoint `3c5368a1765cd2976a7fadaa8ceb056f69b0f49b` in the registered Paseo worktree. OpenSpec 1.8.0 preflight and Doctor pass; Status reports complete proposal, specs, design, and tasks; Apply remains 173/177. Strict validation and whitespace checks pass. This is a bounded context-integrated verification of the owner-directed removal, not a new review of the whole change. The proposal and design now define only the existing four-turn governed journey; no controlling scenario, runner, checker, protocol, documentation, task, or D3 budget requires a second agent. The separate `agent-action-runtime` recovery scenario remains as approved product guidance, without a new real-agent handoff test. Existing AE1/AE3 public-path checks can assess that guidance; their eventual result is still pending. No code or roadmap text changed.

**Stage 2 result.** The narrower plan is **stable and Apply-ready**. The prior H1-specific F3/F4 dispositions and review conclusion are superseded by the owner's withdrawal and this successor. The consumed pair remains `inconclusive`, the four-turn scenario remains subject to later D2/D3, and HA1–HA3 remain undecided. Stability grants no implementation, fixture construction, run, acceptance, reliance restoration, default rollout, archive, publication, merge, or Issue closure. The authorized removal and automatic Plan Review sequence end here.

## PR25-C1 delivery review — bounded evidence correction, 2026-09-27

Automatic Change Review Preflight received complete, clean Execute checkpoint `192acda19b0c13a4e0a08ec4052346f035958f16` after the stable PR25-C1 plan and its bounded design correction. OpenSpec 1.8.0, 177/177 Apply progress, strict validation, focused documentation/distribution/capture tests, log hashes, and clean Git effects passed. Coverage is bounded and context-integrated: the runtime contract and delta specs were not changed. The checker, fixture, runner, protocol, golden/scenario files, test, and inventory entry were retired; the three logs, direct review, run facts, historical pair, and owner-facing journey remain. Stage 1 compared the direct findings with paired CLI outputs, retained run facts, and the approved plan, rather than relying on the deleted scorer.

**CR25-D1 — accepted implementation-only evidence precision.** `evaluation/confirm-governed-frame/run-facts.json` records versions and authentication but omits the configured provider/model/thinking/mode that the frozen protocol at `8ba57dec` supplied. Add these whitelisted settings with that commit as provenance; do not infer a model from token rates or private report text. This strengthens the durable source after protocol retirement without changing a judgment, limit, plan, or runtime. The direct review and `evidence.md` may keep their existing settings claim once it has this locator.

**CR25-D2 — accepted implementation-only wording correction.** `evidence/task25-direct-review.md` says all 12 turns reached terminal capture “in their own persistent session.” Clarify that each run had one persistent session for its four turns. Preserve the one-session-per-run claim and the separate provider identities without exposing private IDs.

Both corrections are within the owner-approved detailed evidence scope and have no new protected-plan meaning, paid run, test apparatus, Human Acceptance, or external effect. Return the exact two-file correction to Change Execute, then re-enter this bounded Change Review. No broader rerun is justified. The historical checker failure remains invalid, and independent acceptance review remains pending until the corrected record is checkpointed.

**Bounded return and Stage 2 disposition.** Execute checkpoint `cb3e79c2f2033ca1cb6ab780d7908f5f4b7aa130` added `configuredClient` with the exact provider/model/thinking/mode from the frozen protocol at `8ba57dec` and clarified that each run had one persistent session across four turns. Change Review rechecked both against their source, all three retained log hashes and 12 terminal clean-turn facts, the seven retired proof-only paths, focused documentation/distribution/capture tests (9/9), strict OpenSpec validation, and 177/177 Apply progress. CR25-D1 and CR25-D2 are **resolved**. The delivered PR25-C1 method is stable within the recorded temporary installed-consumer conditions: the counted session directly supports four compliant turns, while both trials retain their noncompliant turns and no reliability rate follows. The frozen checker result remains invalid historical evidence. No new finding, plan/roadmap effect, or further run is warranted. HA1–HA3 and the separate pre-default paired gate remain pending; this review is not Human Acceptance, normal-reliance restoration, default approval, completion, archive, merge, publication, or Issue closure.
## External Issue #92 receiver — local Preflight and Stage 2, 2026-09-27

### Receipt, admission, and review baseline

The owner supplied GitHub Issue #92 as an Issue-backed External Advisory return for `confirm-governed-frame`. The Issue body is only `# External Governed Work Packet`; the packet is the eight ordered comments. The complete set was read and rechecked immediately before this first disposition write: Issue database ID `5599864468`; comments `5852802788`, `5852804804`, `5852807258`, `5852809737`, `5852811263`, `5852813027`, `5852815069`, and `5852817429`, all authored by `Domestic0641` between `2026-09-27T05:00:24Z` and `2026-09-27T05:02:33Z`. The recheck found the same open Issue, heading-only body, eight comments, and no later conversation or addendum. The published packet is therefore complete and distinct from the owner's current receiver handoff; there are no later Issue statements to qualify.

This is human-entered Change Review Stage 2 with context-integrated local checks. Repository `Domestic0641/openspec-governance-kit`, branch `change/confirm-governed-frame`, local and remote-tracking tip, clean worktree, startup cwd, and `PASEO_AGENT_CWD` all match advisor-inspected checkpoint `5af0a708548bf858e11da166b04059abd6574161`. OpenSpec 1.8.0 Preflight/Doctor, Status, Apply, and strict validation pass; Status reports a complete `spec-driven` plan and Apply reports 177/177 tasks. No repository, code, evidence, assumption, or applicable-rule drift reopens the external assessment. The packet is prior work, not authority. The current owner request authorizes local receipt, Stage 2, and these review records, but not plan mutation, implementation, a new paid observation, Human Acceptance, restoration, rollout, release, merge, publication, archive, Issue closure, or completion.

Coverage is `bounded`: the feedback changes protected plan meaning across the entry, authority, route, presentation, fact-selection, documentation, and evidence contracts, while the exact delivered checkpoint and historical proof are known. Risk is material because omitted restriction and target transitions affect durable permission; reversibility is ordinary through the governed correction sequence; proof is direct for current source and retained sessions but not for the proposed behavior. The external Stage 1 packet plus the local checks below are sufficient; no second isolated Stage 1 is dispatched.

### Supplied owner Feedback Items

These items retain their Issue #92 source and are settled owner direction unless a concrete contradiction is found. No contradiction was found.

| Item | Stage 2 disposition | Accepted or narrowed substance and reason |
| --- | --- | --- |
| Feedback 1 — Universal entry | **Accept; plan correction.** | Every new user turn invokes `./osgk governance.confirm-frame` before other task actions. A new user turn, including substantive interruption, is the trigger; a same-turn workflow handoff is not another turn. |
| Feedback 2 — Minimal entry wording | **Accept; plan correction.** | The managed instruction becomes the short unconditional entry obligation. The returned command instruction owns the detailed interpretation procedure. Keep unrelated orientation and safeguards with their current owners. |
| Feedback 3 — Remove alternate trusted-source procedure | **Accept; plan correction.** | Remove the agent-facing known-reliable/trusted-source bypass from active requirements, instructions, and consumers. Invocation failure remains a truthful stop and does not let candidate code approve itself. Historical uses remain historical evidence. |
| Feedback 4 — Durable authority | **Accept; plan correction.** | Authority remains the concise continuing permission envelope. A question or discussion does not itself narrow a broader grant; explicit or clearly implied restrictions, pauses, revocations, or replacements do. A new target requires reconsideration of target-specific permission. |
| Feedback 5 — One transient next action | **Accept; plan correction.** | OPERATE versus BUILD/CHANGE and `Next` are reconsidered each turn and are not frame state. `Next` names the lifecycle workflow only when needed. Discussion about a BUILD/CHANGE target may have no route. Do not add a `discussion` route or separate current-action state. |
| Feedback 6 — Concise authority | **Accept; plan correction.** | Ordinary presentation shows authorized governed work, scoped where needed, plus specific material limits. Keep unusual consequential conditions; omit mechanical revision/provenance noise and repeated default prohibitions. Do not add another stored summary field. |
| Feedback 7 — Established frame only | **Accept; plan correction.** | Resolve required amendment or requalification before displaying a BUILD/CHANGE frame as established. A candidate or packet is not an accepted frame. Failure returns the concrete failure and stops dependent work. |
| Feedback 8 — Opening and closing | **Accept with a roadmap-preserving narrow.** | Use one lightweight target/authority formatter for ordinary opening and control return, with `Next` and the return reason composed around it. This correction does not remove `Mode` from the protected pre-mutation declaration or rewrite special whole-response handoff envelopes; those remain with their current owners and later allocation. |
| Feedback 9 — Direct successful result | **Accept; plan correction.** | Fresh successful amendment and successful qualification submission return the accepted frame directly. Remove unconditional same-turn retrieval. Exact retry, stale receipt, current-binding, revision, and conflict safeguards remain and must distinguish historical acceptance from a fresh current decision. |
| Feedback 10 — Target-specific fact freshness | **Accept; plan correction.** | Interpret the intended target before selecting target-specific facts. Facts for target A cannot satisfy a newly requested target B. Recheck only dependencies that can invalidate the issued judgment. |
| Feedback 11 — Surgical facts | **Accept; plan correction.** | Governance collects only facts needed for candidate lookup or the particular semantic update. Remove full OpenSpec Preflight and redundant Status/Apply from frame paths. Receiving lifecycle workflows retain their complete admission checks. |
| Feedback 12 — Separate reusable evidence proposal | **Accept; plan correction.** | Keep only the bounded deterministic and real-agent proof needed for this correction. The generic session-evidence protocol remains a separate improvement and is neither adopted nor made a prerequisite here. |

### External Review Findings

| Finding | Stage 2 disposition | Response and consequence |
| --- | --- | --- |
| Review Finding 1 / `CR5AF-01` — omitted semantic transitions | **Accept; blocking now; plan correction.** | Trial 1 and Trial 2 omitted the required same-target restriction amendment; Trial 2 also omitted target requalification. The counted session supplies successful counterparts. Correct universal entry and candidate-to-established guidance; do not restore a persisted inheritance transaction. New proof must cover invocation, grant persistence, no-route discussion, target change, and visible established results. |
| Review Finding 2 / `CR5AF-02` — recurring stdin delivery error | **Accept; blocking now; plan correction.** | Validation correctly rejected empty stdin. Put an executable complete stdin example and private-file alternative at the point of use, bound to the issued request. Keep empty input non-mutating and invalid. This receiving session reproduced `missing-judgment` when a JavaScript variable was not attached to subprocess stdin, then succeeded with the identical piped payload. |
| Review Finding 3 / `CR5AF-03` — inaccurate derived evidence claims | **Accept; blocking now; plan correction.** | Correct the direct-review failure attribution, instruction-body availability, source-ordinal terminology, and the stale `tasks.md` introduction that says no Task 25 work is complete. Preserve original transcripts, the frozen false negative, historical task checks, and prior commits; no new agent session is needed for factual correction. |
| Review Finding 4 / `CR5AF-04` — presentation and redundant work | **Accept; blocking now; plan correction.** | Separate candidate text from established presentation; use one formatter; return fresh accepted state directly; keep mechanical revisions in structured interfaces; make failure recovery specific. Do not treat exact retry or recovered historical output as automatically fresh. |
| Review Finding 5 — broad duplicated workflow checks | **Accept; blocking now; plan correction.** | Current source still calls `observeTargetFacts` broadly, and production observation runs Preflight plus Status and Apply even though Preflight itself runs Status/Apply and many help/Doctor/schema/archive/template/placement probes. Remove lifecycle preflight from Governance and honor explicit selections before supplier invocation. Do not hide the defect with caching, a daemon, credentials, or telemetry. |
| Review Finding 6 — no-route result cannot be expressed | **Accept; blocking now; plan correction.** | Version transient judgment/result contracts to allow deliberate route absence for discussion. Validate a real workflow identifier only when one is selected. Route absence grants no mutation and creates no persistent action field. |

All six findings and twelve Feedback Items form one coherent protected-plan correction. The current implementation may satisfy the previously reviewed plan; this is a successor design, not retroactive implementation noncompliance. Rejected alternatives are a persisted inheritance transaction, a new semantic classifier, stored current-action/route, an authority-summary store, a generic dependency graph/cache, a daemon or telemetry service, a fake discussion workflow, rehabilitation of the frozen semantic checker, a full client/platform matrix, and adoption of the generic evidence proposal.

### Local H1–H8 decisions

| Check | Local result and disposition |
| --- | --- |
| H1 — Current applicability | **Supported.** Exact HEAD, branch, clean tree, registered worktree, startup cwd, and Paseo binding match `5af0a708…`; no conclusion is reopened for drift. |
| H2 — Scope and authority | **Supported with stop.** Stage 2 and review-record preservation are authorized. Change Update and later execution are not yet authorized; the exact downstream sequence is recorded but must stop before plan mutation. |
| H3 — Roadmap allocation | **No roadmap change.** Item 1 already owns frame confirmation, target plus authority, transient routing, readable instructions, and visible confirmation results. Narrow Feedback 8 so formal declaration/footer `Mode` removal and target-v4 remain with the separately allocated later change. Do not absorb that outcome or alter the four-item order, statuses, dependencies, paired pre-default gate, or later action exclusions. |
| H4 — Runtime dependencies | **Supported within measured conditions.** Source inspection proves architectural overcollection. The receiving session observed about 9.5 seconds for untraced requalification and about 9.4–9.6 seconds for submission. One process-traced requalification took 33.91 seconds under tracing and made 65 successful child executions: 19 OpenSpec CLI, 19 Git, 23 Node, plus launcher/dirname; it included full Preflight, help/Doctor/schema/template/archive work, Status, Apply, and duplicate standalone Status/Apply. Tracing overhead means 33.91 seconds is diagnostic, not a normal latency estimate. |
| H5 — Fresh-result invariants | **Supported for the current contract; reopen for changed outputs.** Focused tests pass exact retry, changed-payload, stale session/contract, wrong binding, packet integrity, target distinction, and snapshot cases. The correction must retain these guards while adding direct fresh-success presentation; M4/M5/M7/M8 re-prove the changed assumptions. |
| H6 — Subject-session capability | **Available but unauthorized.** Paseo 0.8.0 is present, the current session is correctly placed, the retained runner/evidence shows persistent Codex-through-Paseo sessions, and the existing projection path is usable. No new subject session, model spend, retry, or publication is authorized. C9 remains pending separate numeric limits and execution authority. |
| H7 — Evidence privacy and transport | **Supported within declared limits.** The current-session and three Task 25 archives match their manifest hashes; ordered turn-file concatenations equal decompressed streams. Targeted scans found no raw home path, `wks_` identifier, GitHub token form, bearer credential, or private-key header. Generic pattern scans produce false positives for literal test/code strings such as `sk-25`; pattern scanning cannot prove absence of every secret, and older Git history still contains superseded bytes. |
| H8 — Acceptance and deployment | **Pending owner decisions after corrected delivery.** HA1–HA3, default use, normal-reliance restoration, release, archive, completion, merge, publication, and Issue closure remain ungranted and unproved. |

### Correction class, route, and current stop

The accepted response changes requirement/scenario meaning, interface architecture, task decomposition, Documentation Plan, Evidence and Acceptance Plan, active specifications, and evidence reuse. It is therefore a **plan correction**, with **no roadmap change**. The required lifecycle is:

`Change Review Stage 2 → Change Update → Plan Review → authorized Change Execute → originating Change Review`.

The complete repository-local realization is in [evidence.md](evidence.md#issue-92-accepted-correction-realization--2026-09-27). Change Update must use that section rather than the remote Issue. Current authority ends after checkpointing these Review records. The one remaining owner decision is permission to apply the recorded protected-plan correction through Change Update; the corrected plan then enters automatic Plan Review. Execution, new subject sessions, Human Acceptance, restoration, rollout, release, merge, publication, archive, Issue closure, and completion remain separate gates.

## Task 26.9 stopped journey — owner-approved correction, 2026-09-27

**Source and baseline.** The owner asked for a correction likely to help a retry after the second authorized subject session stopped at turn 2. The presiding agent proposed making structured read-only entry the explicit source of amendment revisions, showing standard-input amendment use, and clarifying in snapshot help that snapshot writes a repository file for a workflow checkpoint. The owner replied “Approve.” This approves the correction and its review route, not a paid retry. The baseline is clean `03127e9b` on `change/confirm-governed-frame`. OpenSpec 1.8.0 Preflight/Doctor, complete `spec-driven` artifacts, and strict validation pass. Apply has 186/187 tasks complete; Task 26.9 remains open. The two-session grant is exhausted.

**Finding CR26-J1 — accept, plan correction, blocking for the unfinished journey.** The [direct capture](evidence/task26-journey-assessment.md) shows the second subject's first malformed `amend-authority` call failed. It then sought revision information through `snapshot`, creating an untracked `.osgk/governed-frame.yaml` despite a stop-before-edit instruction. The later correct amendment succeeded, but the repository write stopped the journey. Current `./osgk governance.confirm-frame --json` already returns `acceptedRevision` and `contractRevision`; `snapshot --help` currently lists no effects. The error is a subject choice, not proof that `snapshot` is intrinsically forbidden or that the CLI cannot amend authority. One completed and one stopped session do not establish retry success or a reliability rate.

**Accepted before/after meaning.** Keep guarded amendment, strict expected revisions, standard-input support, and workflow-owned snapshot projection. Make the short returned turn-entry procedure say that a same-target amendment reads both revisions from `./osgk governance.confirm-frame --json` and passes the complete replacement JSON with `--amendment -` on standard input. State that `snapshot` writes `.osgk/governed-frame.yaml` and is used only for an authorized workflow checkpoint, not for revision lookup or a stop-before-edit turn. Show the write effect in public snapshot help. Do not add a new permission oracle, automatic snapshot, changed storage, reduced CAS checks, generic help framework, or new behavioral run to this correction. The simpler approach of changing only documentation would leave the observed public help ambiguity; the accepted small instruction plus help change addresses both entry and command discovery.

**Exact correction packet.** Change Update may revise existing `proposal.md` evidence/acceptance and documentation plan, current `design.md`, the `agent-action-runtime` delta requirement/scenarios for amendment guidance and snapshot help, `tasks.md` with an unfinished bounded correction task, and `evidence.md` for the stopped-run dependency. Retain the governance-action-qualification and governed-work deltas unless coherence requires a precise link. Execution later changes the short procedure source `.openspec-kit/config/agent-actions/procedures/confirm-frame-retrieve.md`, the existing public help source in `.openspec-kit/lib/agent-action-runtime/interfaces.mjs`, directly affected runtime guidance, generated references only through their owners, and focused tests for the public guidance and write-effect help. The exact implementation surface remains subject to stable Plan Review and a separate execution gate. Preserve the Task 26.9 primary captures, hashes, failure finding, no-retry stop, HA1–HA3, remote-advisor boundary, unsupported-client and paired pre-default gates, and roadmap Item 1 scope. No roadmap strategy change, new run, acceptance, restoration, default rollout, publication, archive, or completion is authorized.

**Evidence and route.** Deterministic proof should check that entry's structured fields are the stated revision source, the printed stdin command is executable, and snapshot help names its repository write; retain existing CAS/retry and snapshot-fidelity evidence under unchanged assumptions. Do not score text as agent semantic behavior or call another subject session. The accepted plan correction returns `Plan Review Stage 2 → Change Update → Plan Review`. Stable review is required before any correction implementation. The stopped journey still leaves Task 26.9 incomplete; a fresh paid journey needs a new owner grant and reviewed method. Coverage is bounded against the known execution and capture; context-integrated review is proportional. The earlier `03127e9b` checkpoint is relied upon and must remain in the successor lineage.

### Automatic Plan Review of CR26-J1 update

**Preflight and method.** Change Update checkpoint `92e8ffa1` is a clean descendant of the reviewed plan and stopped-run checkpoints in the exact `change/confirm-governed-frame` worktree. OpenSpec 1.8.0 Preflight/Doctor, Status, and strict validation pass; all four schema-reported planning artifacts are complete, and the full Apply ledger is 186/188 with only 26.9 and 26.11 open. The correction changes one short procedure contract, one public help effect description, and their documentation/proof plan. Its scope, direct effects, evidence, and owner approval are known; it is reversible and does not replace the Item 1 outcome. Coverage is **bounded** and rigor is **Verification**. Automatic entry therefore uses context-integrated Stage 1; no isolated agent or paid subject is dispatched.

**Stage 1 challenge and Stage 2 disposition.** The proposal, design, two changed `agent-action-runtime` `ADDED` requirement blocks, task, and stopped-run evidence agree on read-only revision lookup, standard-input amendment, and snapshot's workflow-owned write. Current CLI `--json` already supplies both fields; current `snapshot --help` omits the write effect. The smallest complete correction is the short procedure plus public help and focused checks. Documentation alone would leave public help misleading; changing snapshot's storage or CAS semantics would add scope without solving the observed decision. No accepted scenario is removed or replaced by the changed delta blocks; there is no `MODIFIED` scenario omission. OpenSpec Show, strict validation, and direct comparison support archive applicability. `skip_specs: false` remains correct. Other delta blocks, accepted behavior, roadmap Item 1 boundaries, independent lifecycle gates, the paired pre-default gate, and unsupported-client limits remain applicable. There is no strategic correction or additional plan finding.

**Proof and acceptance preview.** Task 26.11 requires focused public instruction/help checks and preserves existing amendment CAS, retry, and snapshot-fidelity checks under their unchanged assumptions. The Task 26.9 captures remain evidence of one complete session and one stopped session, not proof that the new guidance works in a fresh ten-turn subject. HA1 and HA2 still need owner judgment on supported real-use and recovery limits; HA3 still needs owner judgment on canonical ownership and migration. None is granted by this review. The second journey remains incomplete and the numeric grant exhausted. The corrected plan is **stable and Apply-ready for Task 26.11** only under separate implementation authority. It does not authorize Task 26.9 replacement, Human Acceptance, normal-reliance restoration, default rollout, completion, archive, merge, publication, or Issue closure. The originating Change Review remains waiting for complete authorized delivery.

## Task 26.9 new two-session grant — Plan Review Stage 2, 2026-09-27

**Source and admission.** After Task 26.11 delivery at clean `d01c97e4`, the owner said “Ok continue,” then approved the explicit proposal for **two new fresh independent ten-turn Codex-through-Paseo sessions** with GPT-6 Sol low, 180 seconds per turn, 1,800 seconds per session, 4,000,000 input tokens per session, 8,000,000 combined input tokens, and 50 modeled credits total for the new pair. No purchase or result-driven retry is permitted. The earlier 10+2-turn attempt and its 21.87926 modeled credits remain historical and do not consume this new pair's caps. The owner explicitly included plan review; this is not dispatch authority before stable review. OpenSpec 1.8.0 Preflight/Doctor, complete schema artifacts, strict validation, exact branch/worktree, and clean checkpoint pass. Apply is 187/188 with only 26.9 open.

**Finding PR26-J2 — accept, bounded plan correction.** The earlier stopped session exercised old guidance and created an unauthorized snapshot at turn 2. Task 26.11 changed only the amendment instruction, snapshot help, and directly affected guide; deterministic checks pass, but no real agent has used those corrected bytes. Reusing the earlier complete subject as one arm would mix implementation checkpoints and would not supply two fresh observations under the correction. A new pair is proportionate to the existing Task 26.9 objective, now under the owner's separate exact grant. One successful pair can support direct behavior assessment on this host; it cannot establish reliability, a causal improvement, or default readiness. No roadmap allocation, frame contract, snapshot semantics, client/platform support, Human Acceptance, or acceptance gate changes.

**Qualified correction packet.** Change Update revises the existing proposal's Evidence and Acceptance Plan, current design's journey section, Task 26.9 and its surrounding status text, and evidence dependencies. Use two new fresh sessions at the same corrected source checkpoint `d01c97e4509e9539d582136d98003302005b7be9` and a clean disposable fixture derived from it; the prepared fixture commit is `e0d25cb16c0f473cfa2b5a5e773a5831ce67b0b1`, with an existing `change/add-greeting` branch, two incomplete dummy changes, and kit instruction/help bytes matching source. Freeze a successor protocol and its exact ten prompts, expected authority effects, zero allowed repository edits, client/model/mode/versions, timeout/cancellation, per-turn and combined token/credit caps, no purchase, pre-dispatch setup invalidity, no post-dispatch replacement, privacy, raw/private capture, sanitized JSONL/gzip/turn parts, hashes, call/output pairs, and per-turn direct assessment before either session. Keep the original protocol and 12-turn capture immutable. The new protocol is an execution-owned successor, not an edit to the old frozen protocol.

**Sequence and stop.** `Plan Review Stage 2 → Change Update → Plan Review → authorized Change Execute Task 26.9 → Change Review Preflight` if all required turns and evidence complete. A semantic failure or unauthorized effect stops the affected subject under the frozen rules and is retained; neither a new session nor coaching follows from this grant. The no-edit fixture is an instruction and checked effect under the recorded Paseo full-access mode, not an operating-system write barrier. Stage 2 records this limitation rather than promising prevention. Proof remains direct captured behavior, with focused deterministic checks already delivered; no new harness, model, roadmap, external publication, acceptance, or rollout is in scope. The owner-approved numeric grant and sequence satisfy the protected-plan confirmation; Change Update must preserve this complete packet and return for independent Plan Review before dispatch.
## Task 26.9 successor plan return — Plan Review, 2026-09-27

**Preflight.** Automatic Change Update return at plan commit `84a3068c446a70114dbf99b81910bb03620fd142`, successor to reviewed Stage 2 record `387fb496b559d078fa45764095c8f9e6b37707a6`. Canonical branch and worktree are clean. OpenSpec 1.8.0 reports complete artifacts and strict validation passes; Apply has only nested Task 26.9 open. Scope is bounded to an observational replacement pair under an unchanged behavior contract. Stage 1 is context-integrated Focused review.

**Stage 1 and Stage 2 — stable.** The proposal, design, task, and evidence note preserve PR26-J2's corrected source and fixture, exact new grant, unchanged ten prompts and expected authority effects, predecessor evidence, stop rules, zero allowed edits, privacy, direct terminal capture, and no reliability or causal claim. A fresh pair is the least elaborate faithful way to observe both sessions under the corrected instruction; deterministic tests alone cannot show the subject's behavior. The full-access fixture relies on instruction and checked effects, so an unauthorized write remains a terminal failure. The first pair stays historical and cannot count toward the new pair. The plan changes no delta requirement or scenario; existing `skip_specs: false` and schema-reported deltas remain appropriate because this correction changes the proof journey, not the accepted behavior contract. No new implementation or roadmap effect is admitted by review itself.

**Evidence and acceptance preview.** Task 26.9 needs two new terminal ten-turn captures, bounded usage, clean effect checks, hashes, and direct turn assessments; incomplete or stopped evidence leaves it open. Existing focused correction tests and prior captures retain their stated limits. HA1–HA3 remain pending owner decisions; Change Review, restoration, defaults, release, archive, merge, Issue closure, and publication receive no approval here. Under the owner's explicit sequence, stable review returns to Execute for only the exact new run.
## Task 26.9 successor delivery — Change Review, 2026-09-27

**Preflight and scope.** Automatic Execute handoff at delivered checkpoint `a0927f59e0d9f6f23fab50474d1fb16ecaf6d814`, on the canonical clean branch and worktree. OpenSpec reports 188/188 nested tasks complete and strict validation passes. This is a bounded return after the prior delivery review: the new surfaces are the successor protocol, pair of captures, assessment, task/evidence ledger, and current frame snapshot. Context-integrated Stage 1 compares them with PR26-J2 and the corrected source; earlier implementation and proof remain reused where their bytes and assumptions are unchanged.

**Stage 1.** The fixture's corrected procedure and snapshot-help blobs match source `d01c97e4`; both frozen prompt and expected-decision arrays equal the predecessor arrays. Both sessions used distinct persistent provider sessions, completed ten terminal turns, stayed clean at fixture `e0d25cb1`, and remained below every numeric cap. The sanitized archive contains 20 turn parts and 89 matched top-level call/output pairs. Direct assessment supports the stated target and authority decisions, including both second turns without a snapshot write. The old stopped attempt remains contrary historical evidence. The two new observations support only behavior on this host; no reliability, causal, account-debit, or Human Acceptance claim follows. The changed delta specifications are unchanged since the corrected source, and the plan's behavior-contract classification remains coherent.

**Finding CR26-J2 — bounded evidence correction.** The manifest field `runtime.sessionElapsedMs` is computed as the sum of send-to-terminal turn durations (251,418 ms and 289,884 ms), while its name suggests whole-session wall time. The direct assessment's 254,238 ms and 292,718 ms are the observed wall times from the runner. Both measures are far below the 1,800-second cap, so the finding changes neither the stop result nor Task 26.9's substantive observation. Rename the manifest field to `summedTurnElapsedMs` and leave the raw captures, hashes, assessment, limits, source, and plan unchanged. Recheck manifest parse, capture hashes, strict OpenSpec, and clean scope. The owner's exact evidence/checkpoint authority covers this bounded correction; route to Execute and return automatically to this Review. Acceptance readiness waits for that corrected record.

**CR26-J2 return and Stage 2.** Execute checkpoint `f241fb7b4c1afc09b402bab1fa2860343b24e788` renamed only the manifest field. Review verified the new field is numeric in both sessions, all 22 capture-file hashes still match, the 20 terminal turns and 89 paired calls remain unchanged, strict OpenSpec validation passes, and the branch/worktree are clean. The correction resolves CR26-J2 without changing the original subject evidence or scope. No further delivery finding is open. AE1–AE5 retain their previously recorded limits; the new Task 26.9 observation supports the corrected supported-client journey within the frozen host and fixture conditions. HA1 and HA2 remain partial pending owner judgment, and HA3 has no owner acceptance. This Change Review is stable and ready to present HA1–HA3; it grants no acceptance, normal-reliance restoration, default rollout, completion, archive, merge, Issue closure, or publication.

**Supplemental trace finding CR26-J3 — evidence account.** The owner's questions about CLI mistakes and efficiency prompted a scan of every successor call/output pair. S2-T05's first `--json` lookup reached the CLI successfully, but the agent passed a 550-token output limit to its tool wrapper, then tried to parse the wrapper's truncation warning as JSON. The wrapper failed at source ordinal `#214`; the agent repeated the read with a larger limit at `#218`/`#221`, then correctly amended and reported the no-edit restriction. No other latest-pair wrapper or CLI call failure appears in the sanitized call/output stream. This is a first-try and overhead limitation, not an authority or repository-effect failure. The two question turns also made unnecessary same-target amendments while retaining their broader grants. Correct the successor direct assessment and evidence summary; preserve all raw and sanitized captures, task completion, stable substantive Change Review result, and pending HA decisions. The observed pair does not establish an end-to-end speed gain.

## Owner-requested external Change Review — outbound assignment, 2026-09-27

The owner requests an external Stage 1 assessment of the latest two-session canary, this agent's current-session evidence, CLI mistakes and overhead, safety and reliability limits, and the next step in light of the older paired, trial, counted, stopped, and corrected-session history. The current local Change Review at `329e5f77` remains the preliminary basis, not the external conclusion. The committed text/JSONL packet and prior primary captures give the advisor an exact review target. The advisor should independently challenge the evidence and develop specific recommendations, including whether HA1–HA3 are ready, whether another proof or correction is proportionate, and which claims remain unsupported. This is read-only Change Review Stage 1 advice; local Preflight, Stage 2 disposition, Human Acceptance, implementation, restoration, default rollout, and publication decisions remain with their owners. No external result has yet been received or accepted.

## Issue #96 external Change Review receipt — Stage 2, 2026-09-28

**Source and authority.** The receiver consumed the complete body and four ordered comments of [Issue #96](https://github.com/Domestic0641/openspec-governance-kit/issues/96). The body is only `# External Governed Work Packet`; comments `5858244170`, `5858248714`, `5858253187`, and `5858256915`, all by `Domestic0641` on 2026-09-27, carry the packet. The advisor inspected `f19324a9b3654a03b7451af349e2872f599bfb15`. Immediately before this first disposition write, the receiver re-read the Issue body and complete comment set; count, IDs, timestamps, order, and body identity were unchanged. The receiver handoff approves the correction architecture and one complete post-correction canary, but withholds repository mutation and later lifecycle effects. On 2026-09-28 the owner separately answered “Yes” to the exact request to write and checkpoint only this Stage 2 review disposition and realization in `findings.md` and `evidence.md`. That answer does not authorize plan correction, implementation, canary dispatch, Human Acceptance, publication, or Issue closure.

**Preflight and coverage.** The current branch is `change/confirm-governed-frame`; the registered non-primary worktree, actual startup cwd, `PASEO_AGENT_CWD`, clean tree, and HEAD match the advisor's checkpoint. OpenSpec 1.8.0 preflight and Doctor pass; Status reports complete planning artifacts and Apply reports 188/188 historical tasks complete. This is human-supplied external Stage 1 advice received by the presiding Change Review, with a bounded Stage 2 correction against the unchanged delivered checkpoint. No local source or plan changed after the advisor's inspection. The advisor sampled selected owner-session rows from an active-turn prefix; no corrected implementation has run, and one later canary cannot establish a reliability rate. Local applicability checks are in [evidence.md](evidence.md#issue-96-local-applicability-and-correction-realization--2026-09-28).

**Settled owner feedback.** Retain JSON for portable semantic input; keep qualification and context binding private; allow exactly one live pending qualification per bound session without silent replacement; generate a guarded `--if-revision N` amendment command while the agent supplies only grant and provenance; keep continuing authority distinct from current `Next`; and require one complete ten-turn successor canary after corrected delivery and deterministic proof. These six decisions form one correction direction. The Issue supplies neither numeric canary authority nor permission to run it.

| Finding | Stage 2 disposition | Governing response and current consequence |
| --- | --- | --- |
| CF193-01 — semantic and transport fields mixed | **Accept; blocking now; plan correction.** | Make judgment JSON semantic-only and have the CLI construct the frame envelope. Current agent input carries opaque request and schema fields, increasing avoidable transport failure. |
| CF193-02 — request identity exposed | **Accept; blocking now; plan correction.** | Bind submission to one private pending qualification. Collision and replacement must be explicit; an interrupted pending request is never current permission. Current packet integrity remains useful and private. |
| CF193-03 — lost-response retry | **Accept; blocking now; plan correction.** | Preserve exact historical retry, changed-retry refusal, and stale-context refusal after removing the agent-carried request. Plan Review may compare a smaller explicit recovery command if proving implicit retry identity is disproportionately complex. |
| CF193-04 — amendment bookkeeping | **Accept; blocking now; plan correction.** | Print the current guarded `amend-authority --if-revision N --amendment -` command; accept only grant and provenance. CLI retains contract compatibility, binding, core freshness, CAS, and exact retry. |
| CF193-05 — large structured retrieval | **Accept; blocking now; plan correction.** | Keep default `--json` bounded and omit the full prose procedure. Examples must parse raw child-process stdout, not truncated tool-rendered output. |
| CF193-06 — question-turn authority churn | **Accept; blocking now; plan correction.** | A question under a continuing planning grant changes current `Next`, not durable authority. Amend only when continuing permission or a material limit changes. Both successor sessions made unnecessary question-turn amendments. |
| CF193-07 — omitted or parallel entry | **Accept; blocking now; plan correction.** | Require entry first and awaited before dependent task operations. Natural owner-session evidence contains a skipped question-turn entry and parallel confirmation/task dispatch. This remains agent-invoked, not host-enforced. |
| CF193-08 — assistant-visible frame | **Accept; blocking now; plan correction.** | Before substantive BUILD/CHANGE content, the assistant presents Target, concise continuing Authority, and actual Next. CLI tool output is insufficient; route-free discussion has an actual action, not `Next: None`. Preserve separate formal declaration/footer contracts. |
| CF193-09 — fresh result mismatch | **Accept; blocking now; plan correction.** | Fresh Markdown and JSON expose the same accepted frame and continuation meaning, without unconditional fresh retrieval. Mark historical retry/recovery as historical. |
| CF193-10 — public schema mismatch | **Accept; blocking now; plan correction.** | Align the confirmation-result schema ID, literal, runtime constant, generated catalog, and tests. Current public `$id` says v4 while its `schema` constant says v3. |
| CF193-11 — evidence and HA overstatement | **Accept; blocking now; plan correction.** | Add claim-specific current assessment and update HA entry material. Preserve captures, hashes, frozen protocols, and historical judgments. Twenty target/permission/effect judgments do not establish whole-interaction compliance. |

All eleven responses change protected interface, state, recovery, guidance, task, evidence, or acceptance meaning. They belong to **one Change Update plan-correction batch**, followed by Plan Review, separately authorized Change Execute, deterministic proof, a separately admitted canary, and this originating Change Review before HA1–HA3. This is not an implementation-only patch. No accepted finding requires a roadmap-layer change: Item 1 already owns the target-and-authority frame, transient `Next`, readable confirmation path, and behavioral proof. Target-v4, formal `Mode` removal, the client/platform matrix, and the paired pre-default gate remain separately allocated.

**Current stop.** The review-only record and checkpoint are authorized. Change Update and every later lifecycle effect remain outside this grant. The detailed self-contained correction and proof packet is in [evidence.md](evidence.md#issue-96-local-applicability-and-correction-realization--2026-09-28); downstream work must use that repository-local packet rather than require the remote Issue or conversation.
## Issue #97 External Plan Review receipt — Stage 2, 2026-09-28

**Source and baseline.** The complete [Issue #97](https://github.com/Domestic0641/openspec-governance-kit/issues/97) body and four ordered comments were received at advisor-inspected `2d2a90064a0c18f70864de3a2193b21dc72c5b4e`. Entry provenance is the owner's external-advisory receiver handoff. Local Preflight confirmed OpenSpec 1.8.0, a complete valid plan, clean canonical branch and registered Paseo worktree, and matching startup cwd/binding. This is supplied Stage 1 advice entering presiding Stage 2; the review is focused on minimum sufficiency and is not a corrected-plan stability decision.

| Finding | Local Stage 2 disposition | Protected correction and consequence |
| --- | --- | --- |
| MS2D-01 | **Accept; plan correction, blocking now.** | Replace the proposed pending-state machine with one optional current private qualification packet. An explicit new requalification replaces the old packet. Submit resolves the current packet under the bound session, checks integrity, target/context and frame generation, and atomically updates the frame and consumes the packet. Malformed input retains a current packet; stale input requires requalification. An unfinished packet at entry grants no authority. Remove `--replace-pending`, collision states, and pending history. |
| MS2D-02 | **Accept; plan correction, blocking now.** | Hold one ephemeral accepted frame, binding/core, optional current packet, and one internal generation guard. Generate `--if-generation N --amendment -` from entry; the agent supplies only grant and provenance. Check generation, binding, core, and current contract under the mutation lock. Remove revision/lastMutation/replay bookkeeping from the model-facing interface and private record. Generation is a concurrency guard, not provenance. |
| MS2D-03 | **Accept; plan correction, blocking now.** | Make ordinary entry the recovery path after an ambiguous submit or amendment result. It reports the current accepted frame and any unfinished qualification. Remove exact submit/amendment replay and revision-recovery interfaces. Stale guarded amendment retry fails naturally. Preserve truthful uncertainty when the result cannot be reconstructed. |
| MS2D-04 | **Accept; plan correction, blocking now.** | Keep durable frame v3 and snapshot v1 plus historical evidence. Validate only current transient schemas; refuse old private session state as unusable and reconstruct through current owner input, historical snapshot/evidence, and requalification. Do not create transient migration readers or store `contractRevision` without a demonstrated need. |
| MS2D-05 | **Accept; plan correction, blocking now.** | Preserve Operations' existing snapshot-before-staging and committed-blob verification. Do not add per-turn snapshots, frame commits, or provenance ledger. |
| MS2D-06 | **Accept; plan correction, blocking now.** | Rewrite Task 27.2 to verify Tasks 27.3 onward against the settled reviewed plan before implementation. Any newly required protected-meaning change returns through Plan Review Stage 2, Change Update, and Plan Review. Rewrite implementation and D1–D12 proof tasks for the simpler contract. |

**Minimum sufficiency and route.** The current Issue #96 plan already has the correct Item 1 outcome, semantic-only input, private binding, generation-like stale-write protection, compact retrieval, sequential entry, visible frame, and full canary. Its pending collision/invalidation states, exact replay, revision recovery, and transient migration obligations add work without a demonstrated current safety need. The correction removes that work while retaining one current packet, atomic guarded writes, ordinary entry recovery, durable checkpoint association, and the full ten-turn canary. It changes proposal, design, all three delta specifications, Task 27, Documentation Plan, and Evidence and Acceptance Plan; roadmap Item 1, frame v3, snapshot v1, Operations checkpoint ownership, earlier primary captures, HA gates, and later rollout boundaries remain. No roadmap-layer correction is selected.

**Authority and stop.** This Stage 2 accepts all six recommendations as one protected-plan correction. Issue #97 supplies no plan-write or later authority. The owner must confirm this exact minimum-sufficient result and `Change Update → Plan Review` before protected planning artifacts change. Execution, D1–D12, the separately qualified canary, originating Change Review, HA1–HA3, rollout, publication, completion, and Issue closure remain ungranted.
## Issue #97 corrected plan — automatic Plan Review Preflight, 2026-09-28

The owner approved the exact Issue #97 protected correction and `Change Update → Plan Review` after Stage 2 checkpoint `3985b99c`. Change Update produced immutable plan checkpoint `421cc5f8a2a910573455cfcfb55651659f380a44` on the clean canonical branch/worktree; no implementation, canary, or publication occurred. OpenSpec 1.8.0 Preflight/Doctor, Status (`isPlanningComplete: true`), Apply (188/198 historical tasks complete), and strict validation pass. The schema reports the existing proposal, design, three delta specs, and tasks. `skip_specs` remains false. The four `MODIFIED` governed-work requirement blocks retain all their prior scenario names (25/25, 19/19, 12/12, 7/7), so this correction omits no previously accepted scenario in those blocks. The other changed capability blocks are `ADDED` requirements; current amendment and qualification meanings are in the revised text. No roadmap-layer change is selected.

**Coverage and method.** Entry is automatic from Change Update. The corrected architecture replaces the prior pending/replay model across interacting private state, command, recovery, schema, task, and proof surfaces. Effects are known and reversible as a plan write, and the external Issue #97 packet supplies a concrete simpler alternative, but the replacement-level reframing makes coverage **effectively new** relative to the prior plan review. Risk is bounded by private session mutation and permission truth; complexity is moderate; uncertainty remains in exact implementation and proof; the credible alternatives were the old pending/replay design and the accepted current-packet/generation design. Select **Focused challenge**. The automatic mode therefore requires isolated read-only Stage 1 before presiding Stage 2 and stability. The owner's previous reviewer choice was External Advisory. Its exact inspected plan baseline is `421cc5f8`; the returned packet must be received completely before Stage 2. No isolated reviewer is dispatched locally.

**Current stop.** This Plan Review has not reached Stage 1 or stability. The corrected checkpoint is two commits ahead of the published branch, and the current grant explicitly excludes publication. Preserve the unpublished plan and request a separate remote-inspectability decision or owner-provided exact publication. No Change Execute, D1–D12 delivery, canary, HA1–HA3, rollout, completion, or Issue closure is admitted.
## External corrected-plan return — Plan Review Stage 2, 2026-09-28

**Source and baseline.** The owner supplied the external review text directly for the exact advisor-inspected plan checkpoint `421cc5f8a2a910573455cfcfb55651659f380a44`; no Issue locator or Issue-backed receipt is claimed. The published branch contains that immutable plan checkpoint and local Preflight record `5a1ee01a`. Current HEAD/worktree and remote ref match `5a1ee01a`; OpenSpec 1.8.0 preflight, complete planning status, and strict validation pass. This is the returned isolated Focused Stage 1 assessment entering presiding Stage 2. The advisor reports substantial fidelity and two blockers. Local source inspection confirms both gaps; validation alone cannot settle their meaning.

| Finding | Stage 2 disposition | Exact response and consequence |
| --- | --- | --- |
| PR421-01 — private compatibility | **Accept; blocking plan correction.** | The current plan removes `contractRevision` yet leaves “installed contract compatibility” unspecified. Make the current private-record schema identifier/shape the sole compatibility discriminator: an installed incompatible change updates that current schema, and old private state fails validation as unusable. Entry reports the failure; reconstruct from current owner input and applicable historical snapshot/evidence, then requalify. Amend only a currently valid record. No compatibility history, adapter, separate counter, or frame v4. This affects proposal/design, agent-action-runtime and qualification deltas, Task 27.4–27.5, D5/D9, runtime guide and current schema validation proof. |
| PR421-02 — snapshot result | **Accept; blocking plan correction.** | Remove `acceptedRevision` from the active `snapshot` command result and guide. The useful command result is path and SHA-256; do not substitute ephemeral generation. Audit other current result schemas for retired revision fields, changing only those made obsolete by this design. Keep `.osgk/governed-frame.yaml` bytes as snapshot v1 containing frame v3, and keep Operations snapshot-before-staging and committed-blob verification unchanged. This affects proposal/design, agent-action-runtime delta, Task 27.5/27.8, D9, guide, current result schemas/catalog and focused proof. |

**Minimum sufficiency and route.** These two fixes complete the accepted current-packet/generation design; they add no new architecture or roadmap item. The simpler alternative of leaving “compatibility” abstract would make Execute choose a mechanism; retaining `acceptedRevision` or replacing it with generation would leak transient state into a durable checkpoint-facing result. Preserve the rest of Issue #97, D1–D12, and the one full ten-turn canary. The corrected plan remains blocked for stability until the exact protected-plan change is confirmed, applied by Change Update, and returned to Plan Review. No implementation, proof run, canary, HA, rollout, publication, or completion follows from this disposition.
## PR421 two-finding correction — automatic Plan Review, 2026-09-28

**Preflight and scope.** The owner confirmed PR421-01 and PR421-02 for Change Update and automatic Plan Review. The clean Update checkpoint `81db2a01b0ddad4beda9ba979b41d09ddba49d33` is a successor to the reviewed plan and Stage 2 record. OpenSpec 1.8.0 Preflight/Doctor, complete schema-reported artifacts, Apply ledger (188/198 checked historical tasks), and strict validation pass. The only protected changes are current private-record schema compatibility and the active snapshot/result field contract. Coverage is **bounded** relative to the external review: exact gaps and consequences were supplied, no new architecture or roadmap choice arose, effects are reversible in planning, and source/schema checks are direct. Rigor is **Verification**, context-integrated Stage 1. No second isolated review is dispatched.

**Stage 1 challenge and Stage 2 result.** The proposal, current design, agent-action-runtime and qualification deltas, and Tasks 27.4, 27.5, and 27.8 now agree that an incompatible installed change changes the current private-record schema identifier or shape. Old state then fails validation as unusable; entry reconstructs from current owner input and applicable historical snapshot/evidence and requalifies. Amendment checks only a current-schema-valid record under the generation guard. There is no separate contract counter, migration reader, or compatibility history. The snapshot command result now has path and SHA-256 as its useful fields, with no accepted revision or ephemeral generation; current result schemas are audited for obsolete fields. This does not change the snapshot v1 file, frame v3, or Operations snapshot-before-staging and committed-blob verification. One Task 27.4 phrase still allowed conditional `contractRevision` storage; Stage 2 made the exact local wording correction to match the confirmed no-counter design. The two external findings are resolved in the plan. No further protected-plan choice is identified.

**Completeness and preview.** `skip_specs` remains false; the changed agent-action-runtime and qualification requirements are schema-reported `ADDED` deltas, and the four `MODIFIED` governed-work blocks retain their accepted scenarios. D1–D12 include old-state rejection through a changed current schema and snapshot path/SHA-256 output; earlier evidence is reused only under unchanged assumptions. The complete ten-turn canary and its separate source/fixture/model/limits/privacy/replacement qualification remain. HA1–HA3 are pending after separately authorized Execute, deterministic proof, separately admitted canary, and originating Change Review. This corrected plan is **stable and Apply-ready as a plan**, subject to its independent execution gate. No implementation, canary run, Human Acceptance, rollout, publication, completion, or Issue closure is authorized by Plan Review.

## Execute-discovered target-hint conflict — Plan Review Stage 2, 2026-09-28

**Source and baseline.** The owner directed affected Execute work to stop and supplied the exact minimum-sufficient disposition and Plan Review → Change Update → Plan Review sequence. The reviewed-plan checkpoint is `4f6304ec71a25cfd799f9cc7d9f7fc487a45682f` on the clean canonical branch and registered Paseo worktree. OpenSpec 1.8.0 Preflight/Doctor, complete Status, and strict validation pass. Unfinished Execute edits were preserved privately as a hash-checked restorable patch and removed from this review baseline; they are not delivery evidence or a commit. The owner’s instruction is the Stage 2 input. This is a bounded, context-integrated assessment of one protected-plan conflict, not a new isolated Stage 1 review.

| Finding | Stage 2 disposition | Exact correction |
| --- | --- | --- |
| PR27-R1 — wrong-target recovery command | **Accept; blocking protected-plan correction.** The current agent-action-runtime delta scenario says a wrong-target submission prints `retrieve --change` and that its fresh request accepts the new target. Current Issue #97 design makes ordinary retrieval read-only and assigns packet creation or replacement to `requalify`. Both cannot be true as written. | In the current delta requirement and scenario, make no-argument/ordinary retrieval read-only, candidate-only, and incapable of creating or replacing a qualification packet. A new session on `change/<id>` exposes `<id>` only as candidate evidence; BUILD/CHANGE establishment still calls `requalify --change '<id>'` before semantic submission. For a newest request needing another target, and for wrong-target submission recovery, use the exact `./osgk governance.confirm-frame requalify --change '<target>'` command, read its current packet, then `submit --judgment -` with semantic-only JSON. Remove `retrieve --change` from the current qualification path and remove the retrieve option entirely if no current consumer requires it. `requalify --change` is the sole target-hinted packet-creating or replacing operation. |

**Minimum sufficiency and protected boundary.** Baseline `retrieve --change` would promise a fresh request from a read-only operation. Making retrieve write a packet would change the reviewed entry contract and add a second packet path. Correcting the command in the current delta, current design, and Task 27 is the smaller complete result. Keep checked Task 24 and older design text as historical evidence; do not rewrite their recorded result. Preserve the Issue #97 one-current-packet architecture, semantic-only judgment, internal generation guard, ordinary-entry recovery, frame v3, snapshot v1 and Operations ownership, roadmap Item 1, independent lifecycle admission, and exactly one later ten-turn canary. No new service, store, route, target version, client/platform claim, or roadmap strategy follows.

**Correction packet and proof impact.** Change Update may edit only the current controlling `proposal.md` if its entry wording needs alignment, `design.md`, `specs/agent-action-runtime/spec.md`, and Task 27 in `tasks.md`, with a concise correction trace in existing `evidence.md` if needed. It must inspect `specs/governance-action-qualification/spec.md` and `specs/governed-work/spec.md` for direct contradiction and change them only if the exact correction requires it. Reopen the directly dependent D1/D3 target-hint, wrong-target, and read-only entry checks; retain unrelated D1–D12 results only under unchanged assumptions. Recheck delta archive applicability, strict OpenSpec validation, affected plan links, and `git diff --check`. The corrected plan must return to Plan Review before Execute resumes. The existing numerical single-session grant does not bypass deterministic proof or the later canary admission. HA1–HA3, restoration, rollout, release, merge, archive, publication, completion, and Issue closure remain pending.

**Authority and route.** The owner expressly approved this protected-meaning result and the Plan Review → Change Update → Plan Review sequence in the current message. Stage 2 accepts PR27-R1 within the existing change and routes the exact packet above to Change Update. No implementation correction is admitted until the plan is stable again. The roadmap item and its current pointer remain unchanged during this plan correction.

## PR27-R1 corrected plan — automatic Plan Review, 2026-09-28

**Preflight and scope.** The owner authorized the exact PR27-R1 protected correction and Update → Plan Review return. The clean Update checkpoint `ef62671788f5da334c57f83c0036c30ddc9d64a7` follows the Stage 2 finding at `eca51ac25c580d3ffeca9869cb1afa6eb3df8950`. OpenSpec 1.8.0 Preflight/Doctor, complete schema-reported proposal, three delta specifications, design and tasks, Apply progress (188/198 historical and current tasks complete), and strict validation pass. Coverage is **bounded**: the owner supplied exact before/after meaning, affected paths and exclusions; no new architecture, roadmap item, external effect, or proof method was introduced. Rigor is **Verification**, context-integrated Stage 1. No isolated reviewer is dispatched.

**Stage 1 challenge and Stage 2 result.** The current proposal, design, agent-action-runtime delta, and Tasks 27.3, 27.6, and 27.8 now agree: ordinary retrieve/no-argument entry is read-only and gives branch-derived candidate evidence only; it never creates or replaces a packet. New BUILD/CHANGE establishment on `change/<id>` calls `requalify --change '<id>'`. Wrong-target recovery prints `./osgk governance.confirm-frame requalify --change '<target>'`; that operation alone creates or replaces the target-hinted current packet, which semantic-only `submit --judgment -` consumes. Repository-wide current consumer inspection found no use of `retrieve --change`; the plan therefore removes its option. The alternative of making retrieve create a packet would break read-only entry and add a second packet path. The corrected contract is the smallest complete response to PR27-R1. The current delta retains the affected requirement's four scenario names. The other two delta capabilities contain no conflicting target-hint command, and checked Task 24 plus earlier design text remain historical.

**Archive applicability, proof, and readiness.** `skip_specs` remains false because accepted behavior changes and schema-reported deltas remain. OpenSpec reports 55 delta requirements. The four `MODIFIED` governed-work blocks retain their prior 25, 19, 12, and 7 delta scenarios, including all previously accepted scenarios recorded in the earlier Plan Review; PR27-R1 changes only wording in an `ADDED` agent-action-runtime requirement and omits no accepted scenario. Reopen only D1/D3 target-hint, wrong-target, read-only entry, and direct dependent documentation checks. Generation guard, ordinary-entry recovery, semantic-only JSON, frame v3/snapshot v1 and Operations ownership, unrelated deterministic proof, and the one-session canary keep their existing assumptions and gates. Strict validation, affected documentation-link checks, and `git diff --check` pass. HA1–HA3 remain pending; one later canary is still required under its separate run grant and frozen conditions.

**Stability and return.** The PR27-R1 correction is resolved in the plan. The corrected plan is **stable and Apply-ready** for the remaining Task 27 delivery, subject to Execute's independent admission and proof gates. The owner expressly directed Execute to resume only after this review; the suspended uncommitted Execute patch must be restored and checked against this stable plan before any task is marked complete. The roadmap's Active Item 1 and its current pointer are unchanged. This review grants no Human Acceptance, restoration, rollout, release, merge, archive, publication, completion, or Issue closure.
## Task 27 stopped canary — Plan Review Stage 2, 2026-09-28

**Source and baseline.** The owner said “Please try again” after the Task 27 first subject turn ran in the source worktree instead of the frozen disposable fixture. The prior owner answer “Use previous limits” supplies the per-session numbers: 180 seconds per turn, 1,800 seconds per session, four million input tokens, and at most 50 modeled credits, with no purchase or result-driven replacement. The stopped turn and both clean Git trees are recorded in [the Task 27 assessment](evidence/task27-claim-assessment.md#task-27-subject-session-stop). At `29af67c2`, OpenSpec 1.8.0 preflight, complete Status, and strict validation pass on the clean canonical branch and registered Paseo worktree. This is human feedback received during Execute; Stage 2 assesses the protected proof-plan effect before any new subject dispatch.

**Disposition PR27-R2 — Accept a new bounded run after explicit owner direction.** The former one-session grant was consumed when turn 1 was dispatched. The new request authorizes one *new* ten-turn session under the same per-session caps. It does not turn the failed turn into a pre-dispatch setup failure or erase the no-result-driven-replacement rule. The source and fixture commits, protocol, and captures of the stopped attempt stay historical. A corrected run must first register a local Paseo workspace for the frozen fixture, inspect its exact cwd, launch using its explicit workspace ID, and verify the created agent's cwd and `PASEO_AGENT_CWD` before treating any turn as fixture evidence. A wrong placement after dispatch stops this new run without another automatic replacement. Freeze a new protocol with the new source/fixture identities and the same Task 26 successor prompt bytes unless concretely invalid. The one-session time, token, credit, privacy, no-edit, interruption, and no-retry limits remain unchanged.

**Correction packet and route.** Change Update may revise only the current Task 27 proof plan in `proposal.md`, `design.md`, and `tasks.md`, plus the corresponding evidence/protocol record. The current delta specifications, runtime implementation, Task 24 history, PR27-R1 deterministic checks, snapshot v1/frame v3 ownership, and roadmap meaning remain unchanged. The new protocol's placement gate precedes dispatch; any failed setup before agent creation may be corrected without consuming a turn, while a dispatched turn is final for this grant. Return the corrected complete plan to Plan Review before Execute resumes. Review only the changed placement/run assumptions and their directly dependent proof; do not reopen unrelated runtime checks or infer Human Acceptance.

## PR27-R2 corrected-plan return — Plan Review, 2026-09-28

**Baseline and method.** Automatic return from bounded Change Update at `13a61d17`. The actual branch and registered worktree are clean and exact; OpenSpec 1.8.0 preflight, complete Status, and strict validation pass. Stage 1 is context-integrated Verification because only the already specified canary placement and new-run boundary changed. Stage 2 compared the three edited current plan passages, the stopped-run evidence, and the owner's new grant with PR27-R2. No delta specification changed.

**Result: stable and Apply-ready.** The proposal, design, and Task 27.9 consistently require a newly granted single ten-turn session, exact local fixture workspace registration and inspection, launch by explicit workspace ID, and actual cwd/`PASEO_AGENT_CWD` verification. The first attempt remains consumed historical evidence. Pre-creation setup corrections remain possible; any wrong placement after dispatch is terminal for this new grant. Source/fixture freeze, unchanged prompt bytes, numeric limits, privacy, zero-edit rule, and no automatic replacement remain explicit. No new runtime behavior, roadmap meaning, historical Task 24, or D1–D10 deterministic assumption changed; reuse those focused checks and reopen only workspace placement and subject-session observations. Execute may resume under its separate authority. This review grants no Human Acceptance or later lifecycle effect.
## Issue #98 authority-entry redesign — Change Review Stage 2, 2026-09-28

**Receipt and baseline.** The complete [Issue #98](https://github.com/Domestic0641/openspec-governance-kit/issues/98) body and four ordered owner-authored comments were read before disposition. A complete comment-set refresh found the same four IDs, authors, timestamps, order, and lengths; the exact receipt is in [evidence.md](evidence.md#issue-98-receipt-and-protected-correction-packet--2026-09-28). The advisor inspected `8bb388959675f867bbe242d4f86509f2d90f0584`. Local HEAD, same-named remote-tracking tip, registered non-primary change worktree, startup cwd and `PASEO_AGENT_CWD` match; the tree is clean. OpenSpec 1.8.0 preflight and Doctor pass, Status reports a complete plan, Apply reports 198/198 checked historical tasks, and strict validation passes. These checks establish the old delivery baseline, not acceptance of the redesigned behavior. The completed Task 27 ten-turn canary remains behaviorally noncompliant, with no replacement or HA inferred.

**Stage 2 disposition — accept one blocking protected-plan and roadmap correction.** The current `authority.grant` and confirmation-owned `Next` require the agent to retain and rewrite permission prose and current routing; the direct Task 27 observation shows avoidable question-turn amendments and presentation failures. The owner-settled correction records target plus owner-authorized lifecycle entry and provenance. It asks on each new owner turn whether target or lifecycle-entry authority changed; only those owner changes mutate the frame. Current phase, canonical automatic handoffs, workflow continuation directives, and immediate actions have separate owners. A Plan Review receiver may follow a valid Change Initiate handoff while the originating frame still names Change Initiate. This changes three delta specifications, architecture, instruction, schema, runtime, proof, and acceptance meaning. It is not an implementation-only repair. Defer acceptance readiness and route through Roadmap Develop → Change Update → Plan Review before separately authorized Execute.

**Roadmap impact and owner decision.** Item 1 promises a transient `Next`, and Shared Architecture repeats it. The later target-enrichment dependency reserves frame v4. The new entry-authority outcome and version ordering change canonical roadmap meaning and a later-item relationship, so classify `roadmap-layer effect`, not `no roadmap change`. The owner approved `update now` and the exact roadmap/planning sequence after a concrete briefing and clarification of the agent-facing instructions. Preserve Items 2–4 outcomes except directly necessary consumption of the corrected contract. The selected simpler complete design has one entry identifier or `null`, uses the existing Entry Routes table, and lets existing workflow records carry only applicable continuation directives. Reject a generic directive registry, workflow graph, permission ACL, or new lifecycle fact catalog.

**Correction packet and limits.** [The repository-local realization](evidence.md#issue-98-receipt-and-protected-correction-packet--2026-09-28) owns exact affected and preserved surfaces, Task 28, S1–S12, snapshot/version decisions, directive handoff, documentation, canary and HA effects. Roadmap Develop corrects Item 1, Shared Architecture and the frame-version dependency; Change Update then corrects the existing complete plan and returns it to Plan Review. Keep Tasks 1–27, old snapshots, transcripts, hashes, failed run and historical judgments intact. The current owner approval authorizes this review record and the planning sequence under their separate gates, not implementation, another subject run, Human Acceptance, rollout, publication, completion, archive, merge or Issue closure.


## Current working-state packet — Plan Review Stage 2, 2026-10-01

The six corrections are accepted as planning input. The current plan is **not stable for the proposed working-state outcome**. The next recommended action is a bounded Roadmap Develop correction, followed by adoption on the change branch, Change Update, and Plan Review. The current owner request authorizes this assessment and its review checkpoint only. It explicitly excludes Roadmap Develop mutation, Change Update, Execute, canary dispatch, Human Acceptance, publication, merge, archive, completion and Issue closure.

### Entry, source and current applicability

This is human Plan Review entry with owner-supplied external Stage 1 prior work. The complete [packet](evidence/cws-stage1-packet.md), all 912 lines, was read. Its advisor-inspected checkpoint is `d0170e6a44293850eca1f3f9bc73dc9d8a6f3d53`; the local review baseline is its clean descendant `f2d656c95b1dcffdccf71a3d214f98fda819af0c` on `change/confirm-governed-frame`. The [local Preflight and host checks](evidence.md#current-working-state-packet--local-preflight-and-host-checks-2026-10-01) qualify receipt and distinguish completed work from proposed replacement work.

Plan Review's eligibility rule admits plan-changing input during unfinished Execute. This is not a review of completed delivery and creates no Change Review admission. Task 28.10 remains open. CLI Apply reports 220 tracked units: 215 complete and five incomplete, comprising 28.10 and 29.9–29.12. Tasks 29.1–29.8 are checked, and implementation already exists. The packet's suggestion to revise wholly unstarted Task 29 is therefore narrowed: retain those completed predecessor obligations and their evidence, then plan only necessary successor delivery. Do not clear historical checks, imply those checks prove CWS behavior, or blindly replace them with the packet's suggested numbering.

The current user explicitly makes the attachment newer advisory input where it conflicts with Issue #102 or the plan at `d0170e6a`. Design preferences attributed to the owner in the packet remain **owner directions reported by that source**, not experimental findings or mutation permission. Technical conflicts and prescriptions remain **external Stage 1 analysis**, locally dispositioned below. The attachment is a complete manual return; no new return Issue exists or is required for this receipt. Issue #102 was independently read in full, including its empty complete comment set, and comments were refreshed before the first write. Its four findings remain prior work subject to the specific reconciliation below.

### Separate dispositions

Each correction is blocking for the newly proposed outcome. Acceptance here preserves its realization for planning; it does not edit or supersede the protected proposal, design, deltas, tasks, roadmap or shipped rules. Until those owners adopt the correction, agents follow installed instructions. No proposed `reset` or `establish` command was invoked.

| Finding | Disposition / response | Accepted realization and material consequence |
| --- | --- | --- |
| CWS-01 — Present working state | **accept / plan correction** | Adopt the four-mode wrapper and all ten invariants in packet §2. Only `governed` carries the existing small v5 frame; `operate`, `direct`, and `read-only` contain descriptive continuity only and reject target, frame, task, scope and authority fields. No-current-state is absence, not a fifth mode. Approved departure clears current mode/frame; reset does not revoke all prior authority or erase historical records. Returning requires fresh establishment from still-applicable authentic evidence. Related questions retain the applicable activity. Revocations apply immediately, including after a failed state reconciliation. Preserve formal declaration `Mode` fields. |
| CWS-02 — Tailored confirmation procedures | **accept / plan correction** | Adopt packet §§3–7: routing owns the complete titled semantic hierarchy; frame standard owns structural state and applicability. One complete Procedure A handles no state and is returned directly by reset. B–E check only current governed, operational, direct or informational continuity, terminate unchanged confirmation without accepted-state/frame/provenance writes, and route approved departures to reset and A. Retain the complete numbered drafts, actual state, facts grouped by consuming step and purpose, and fully rendered referenced rule sections once. No partial excerpts, invented rule codes, unresolved placeholders, lifecycle-readiness calls or full catalog on healthy continuation. Coverage gaps cannot establish nonexistence. |
| CWS-03 — Owner-directed transitions and DIRECT | **accept / plan correction** | Adopt packet §3 transition and DIRECT rules and §10 policy amendments. Inferred transitions require recommendation, reason and approval before reset or dependent effects. Leaving GOVERNED needs explicit approval, which a clear current direction can already provide. Preserve state while waiting; denial leaves it in place. DIRECT requires concrete approved scope, with no grant stored in its label. Explain protected implications and recommend GOVERNED; an informed owner can choose a bounded DIRECT exception, subject to separately applicable artifact, placement, security, publication and other-owner boundaries. Reconcile existing categorical prohibitions in Governance and governed-work deltas before enabling that exception. This review neither applies the future exception nor treats a mode choice as unspecified effect permission. Manage Documentation remains a direct specialization with its own gate. |
| CWS-04 — Procedural replies | **accept / plan correction** | Adopt the exact bounded exception in packet §3 and managed trigger draft in §4. A direct answer within an explicit pending question resumes that procedure; the exemption ends when consumed. Reviewer/model choice alone changes no frame. An entry-changing answer still requires reset and establishment before admission. New requests, extra scope, target changes and mixed answers require ordinary confirmation of the whole message; never extract “yes” and ignore a no-write condition. Unreconstructable question context cannot justify an exemption. Immediate stop/revocation remains effective. The then-unconditional Task 28 producer invocation failure remains a historical failure. |
| CWS-05 — Mechanical reset/establishment | **accept / plan correction, unresolved implementation prerequisite** | Adopt packet §§6, 8–9: tokenless public confirm/reset/`establish --state -`, real clear under lock, empty semantic interval with monotonic private generation/binding, no overwrite of a nonempty state, current-only schemas, selected evidence validation, superseded-context invalidation, truthful partial failure and ordinary confirmation recovery. `record:null` is confirmed to be a no-op. Snapshot projects only live GOVERNED, refuses every non-governed mode and never revives a historical frame. Retire obsolete normal requalify/amend/submit/token examples; retain an alias only for a named supported consumer and bounded retirement plan. **The actual caller-specific hidden observation transport is not established.** Session binding or a global latest receipt cannot prove stale-caller refusal. Acceptance of the obligation is not acceptance of a nonexistent implementation; stability must wait for the named transport, writer/reader, conflict proof and any necessary private-receipt effect approval. |
| CWS-06 — Proof and roadmap fidelity | **accept / strategic correction** | Adopt packet §§10–14 artifact edits, canonical surface map, complete successor obligations, deterministic proof matrix, concrete A/B/C journeys, capture/assessment requirements, historical findings and HA1–HA3 changes. Preserve exactly three primary behavioral groups: acquisition/selection, governed authority/continuation, and non-governed activity/owner choices. Separate run authority, hard-watchdog qualification, bounded nested reviewer authority, privacy, retained failures and no replacement remain gates. Roadmap Item 1 outcome/boundaries, primary proof, Shared architecture and architecture brief explicitly conflict with reset/establish, present-tense state and pending-answer exception; Roadmap Develop owns their bounded correction. No current roadmap-fit or plan-stability claim for the new contract is made. |

### Correction realization available to a repository-only successor

The local packet is preserved in full because shortened labels would lose the rule and A–E drafts, command/effect examples, exact proof obligations and preserved boundaries. This record qualifies which parts apply and which remain unresolved. A successor needs only repository access:

- **Data and commands:** packet §§2, 6, 8–9 supply strict semantic input examples, internal empty representation, generation/binding constraints, atomicity, interruption/conflict behavior, partial-reset failure, lost-result recovery, snapshot behavior and current-format policy. Keep v5 frame and v3 snapshot if their inner contracts remain compatible; introduce an appropriately versioned private working-state contract. The CLI supplies schema identifiers; the model supplies semantic fields only. No raw messages, transcript, directive ledger, per-target registry or replay history enters routine state.
- **Instructions and policy:** §§3–5 contain the complete hierarchy, managed invocation draft and A–E procedure bodies. §7 contains exact fact/rule selections and fact purposes. §10 identifies proposal/design sections to replace, each active delta requirement to rewrite and required scenarios, plus the canonical/runtime/consumer/documentation map. Preserve entry compatibility and independent receiving gates. Do not append contradictory “current” amendments beside the old contract. Generate projections from their sources and verify actual root/template parity.
- **Tasks:** §11 is the detailed successor delivery index, qualified by actual checked progress above. Its proposed 29.1 review receipt and strategic reconciliation are workflow-owned records, not future Execute task authority. Change Update must place delivery-only units in the ledger, preserve historical checked work and assign exact local section locators. Its 29.2 transport obligation must be settled in planning before implementation. Its 29.11–29.13 run obligations need separately frozen permissions. Its 29.16 does not authorize Task 28.10 closure until actual reconciliation/handoff completes. Do not adopt the 16-row numbering as a mechanical replacement for completed work.
- **Documentation and evidence plans:** §10 supplies the canonical owner/consumer amendments; §§12–14 supply deterministic prerequisites, all Canary A A1–A14 cases, the 13-step B journey, the 12-case C journey, capture and independent challenge requirements, and HA1–HA3. Change Update must revise the canonical Evidence and Acceptance Plan in proposal and Documentation Plan in design and link each task to this local realization. A table saying “addressed CWS” is insufficient.
- **Proof and limits:** new modes, transition approvals, procedural replies, no-state acquisition, reset, snapshot refusal, stale caller behavior and effect claims have no completed CWS proof. Focused mechanics tests precede behavioral observation; prose matching proves neither approval comprehension nor semantic judgment. A primary agent assesses full visible traces; a separately qualified independent reviewer challenges decision-bearing traces. Count nested work, freeze numeric limits and terminal capture, qualify the actual watchdog before scored dispatch, preserve every failure, and obtain separate A/B/C authority. No fourth paid suite, generalized scorer/evidence platform, reliability percentage or default-path claim follows.

### Host checks, divergences and preserved meaning

The successor implementation at `88c84a08` implemented the prior Task 29 target/entry model; `e716a5b0` prepared a Canary A source/fixture protocol; `f2d656c9` restored the source-owned Phase 1 procedure and already invalidated that protocol before dispatch. This review preserves those commits and evidence as their own contracts. The new CWS outcome cannot inherit the invalidated protocol or use prior deterministic checks as CWS proof. No scored A/B/C result was discovered or produced in this receipt.

Issue #102 reconciliation follows packet §13. PR29-01 is retained/generalized to all new/existing target kinds and qualified catalog coverage. PR29-02 is retained: the model reads the authentic message in its conversation; no new prompt fact/storage channel. PR29-03 is partly superseded: no fake direct target/scope remains valid, but the previous no-mode/no-frame-write supporting exit and dormant frame retention do not meet the newer direction. PR29-04 remains the watchdog qualification requirement. Issue #102's no-roadmap-effect result was correct for its four earlier findings; it cannot classify this replacement outcome.

The hidden transport check in packet §8 remains unresolved. Current source has bound session IDs and one current packet, but no proven per-decision caller/continuation identity. Reusing a session's “current packet” after another caller replaces it lets an old caller resolve newer context. A lock serializes writes without establishing which observation a caller reasoned from. No allowance for private receipt writes or unsupported host facility is silently inferred. The future plan must either identify an existing trusted transport with exact stale-conflict proof or present a small private receipt design with real caller identity and single-active-decision discipline for bounded owner disposition. If neither is available, stop that contract; do not reintroduce visible tokens, a daemon or a general transaction engine by inference.

The correction stays in `confirm-governed-frame`: it still serves Item 1's original objective of less repeated qualification with truthful authority, and the wrapper supports tailored continuity without a lifecycle engine. The simpler predecessor—frame-only/no marker—cannot deliver mode-tailored inheritance or truthful clearing; atomic replacement alone does not satisfy the owner's explicit reset-to-zero journey. No separate implementation outcome is recommended. The cumulative architectural, permission and proof changes nevertheless require protected roadmap and plan correction.

Preserve the target-kind/entry matrix, null discussion, compatible automatic successors under originating entry, receiver gates, workflow-owned constraints, immediate revocation, small facts, privacy, historical bytes, finite recovery, separate acceptance and later default comparison. Generalized placement/Paseo routing, later stable item identities, independent Change Initiate actions, project-wide improvement topology decisions, and unrelated formal `Mode` fields remain separate. Default means the qualified actual default branch, not a literal `main` requirement. Keep current OSGK improvement branch/draft-PR rules.

### Recommended end state and one remaining owner route decision

Recommend **update now**: authorize bounded Roadmap Develop authoring/review on the qualified default checkout to reconcile Item 1 outcome/boundaries, proof, Shared architecture and `architecture-brief.md` with the four-mode present-state model, tailored A–E, reset/establish, informed DIRECT and pending-answer exception. Preserve statuses, sequence, later item identities, placement foundation, default comparison and acceptance boundaries. After the reviewed roadmap is adopted on this change branch, authorize Change Update of proposal, design, the three deltas and delivery tasks using the complete local realization above, then Plan Review. The transport/effect choice must be explicit and resolved before plan stability; that sequence does not authorize implementation or behavioral runs.

Alternatively the owner may **defer/skip** the roadmap correction. That requires an explicit recorded divergence and standalone correction with no current roadmap-fit claim or pointer, status, dependency, completion or later-item effect; it does not permit silent roadmap edits.

The current request explicitly withholds both mutation routes. Therefore this review stops after its records/checkpoint, with the recommended planning route ready for decision. No stable-plan or acceptance preview is issued. HA1–HA3 remain undecided; their proposed revised observations are preserved in packet §14, and the current historical invocation/timeout failures stay visible. A corrected plan must return to Plan Review before any separately qualified Execute, originating Change Review or Human Acceptance.


## CWS continuation transport — Stage 2 decision pending, 2026-10-01

The reviewed roadmap was adopted in `21819010` from main checkpoint `c048fb6cc8615826828c0bb8a18d799b6152e8de`, preserving change-local history. The owner has approved roadmap adoption → Change Update → Plan Review. The six dispositions at `5a274e37` remain the correction source. A new consequential transport/effect choice is returned to this presiding Stage 2 before Change Update admission; it is not silently assigned to Execute.

### Proposed bounded resolution of CWS-05

Use the host's existing retained-shell continuation (`exec_command` with a live terminal, then `write_stdin` for subsequent commands) rather than model-facing CLI tokens. For the currently supported Linux Codex/Paseo runtime, dedicate one live shell to one confirmation decision. Run normal confirmation, any approved reset and establishment through that same shell. The agent does not supply a generation, hash, receipt ID or caller ID to any CLI operation. A pending procedural answer can continue that shell; an unrelated/new decision uses a fresh shell. Healthy unchanged continuation closes the shell without a second CLI operation or accepted-state write.

The CLI obtains caller identity from the actual kernel parent process: boot identity, parent PID and parent start ticks, together with the already-qualified repository/worktree/user/Codex-thread/Paseo-agent binding. PID alone is insufficient because it can be reused. The root `osgk` launcher execs Node, and the dispatcher imports the confirmation handler directly, so the parent can remain the retained shell. The implementation must verify this path and fail closed for missing, changed, dead or unsupported process identity. This proposal qualifies Linux only; it does not assert equivalent Windows support or an unavailable provider/tool-call identity.

Allow **at most one private ephemeral observation receipt per bound session**, using the existing private-directory/file protections and short mutation lock. Confirmation is its writer. The receipt contains only the trusted caller identity, qualified binding, observed accepted-state generation/absence, and the finite context needed for this action. It contains no user message, transcript, owner scope, mode history, per-target state or replay ledger. Receipt generation values are internal comparisons, never model-authored arguments. Confirmation's receipt write leaves accepted mode/frame/provenance and project files untouched; it changes the previous promise of physically read-only confirmation and therefore requires the explicit owner allowance below.

Reset and establishment are receipt readers under the same session lock. Both require exact caller, binding and earlier observed generation/context matches. They never substitute the globally latest receipt for a mismatched originating caller. A fresh confirmation in another dedicated shell replaces the sole observation receipt and makes the old shell's pending mutation unusable, even when accepted semantic state has not changed. Single-active-decision discipline forbids multiplexing independent decisions or outstanding writers through one shell. This is a condition of the supported continuation transport, not a claim to distinguish arbitrary semantic callers sharing a process.

Reset atomically writes explicit empty semantic state with an increased generation; `record:null` remains a no-write result and must not implement clearing. Successful reset replaces the same caller's observation with the new empty generation and canonical Procedure A context. Establishment validates that exact empty observation, selected evidence and complete semantic input, then writes one complete state with a further increased generation. No establishment overwrites a nonempty state. A second writer relying on the earlier empty generation fails after the first succeeds. Repeated reset of an already-empty current state is a truthful semantic no-op, without recycling generation zero.

No lock or authorization lease survives a CLI invocation. A retained shell is only the existing continuation process; it is not a daemon, workflow engine or new persistent service. Human waiting does not preserve freshness: another confirmation or state mutation can invalidate the receipt during that wait. Ending the shell invalidates its usability; the next fresh confirmation recovers actual state and replaces dead context. A lost result is recovered with ordinary confirmation in a fresh decision shell. A stale mutation refuses with the packet's exact recovery message; it does not rebase silently. If reset clears state but receipt preparation, catalog collection or rendering fails, report cleared state and unavailable establishment context separately; recovery must not revive the old frame.

### Required proof before a supported runtime claim

The read-only host probe establishes retained-process availability only. Execute must test the actual public CLI and private reader/writer implementation, including:

1. Same retained-shell identity across confirm → reset → establish; no copied observation tokens or hidden input placeholders.
2. Different shell in the same qualified session replaces the observation; an old shell's reset and establishment both refuse, including when accepted state is unchanged.
3. Two establishments from the same empty observation cannot both succeed; compare and write occur under one lock.
4. Absent → present → absent retains monotonically changing generation, so an old empty observation fails.
5. PID reuse cannot match a different start time or boot; dead parent, wrong session/worktree, unsupported parent and missing receipt fail without clearing another session.
6. Receipt or state changes during an owner approval wait refuse stale mutation without discarding the owner's immediate restrictions.
7. Reset success followed by receipt/render failure and a lost establishment result recover through fresh confirmation with truthful actual state.
8. Confirmation physically writes only its declared bounded private transport; unchanged continuation writes no accepted state, frame, provenance, project file or historical snapshot. No lock remains while the human decides.

No source implementation, private receipt or canary was created during these checks. They are planning prerequisites and future proof obligations, not completed CWS evidence.

### Exact owner decision and admission consequence

Recommend approval of the retained-shell, caller-bound single-receipt design and the bounded private receipt-write allowance during confirmation. This changes only the protected plan's transport/effect contract. It grants no runtime implementation, canary, publication, Human Acceptance or completion authority. If approved, fold this complete resolution into the existing design and affected delta requirements/tasks alongside all accepted CWS realization, then return the corrected plan to Plan Review. If declined, keep CWS-05 and plan stability blocked; do not restore visible tokens or describe unimplemented protection as available.

Approval is **pending**. Packet §8 explicitly requires this local effect disposition. `osgk-change-update` Procedure 1 requires that no unresolved strategic choice, path, effect or risk remain before admission. Therefore the already-approved Change Update sequence is preserved but has not yet entered its mutation gate. The installed runtime and current protected plan continue to govern.


## Minimum sequential-session transport — revised Stage 2 recommendation, 2026-10-01

The owner asked whether the retained-shell proposal adds agent complexity, then requested a minimum sufficient approach for usual single-agent use. These questions are not approval. The earlier retained-shell design remains unapproved and is withdrawn as the recommendation because its command-session choreography conflicts with the desired reduction in qualification work. Its host observations remain evidence only of available process continuation.

### Recommended supported-use contract

Support **one active governance decision per qualified agent session**, with sequential commands. Reuse the existing trusted repository/worktree/user/Codex-thread/Paseo-agent binding as caller identity. Use ordinary separate CLI calls; no retained shell, copied generation/hash/request ID, daemon, long-held lock or history ledger is required. Different qualified agent sessions have different private records. This proposal does not serialize all repository work or authorize competing project mutations.

Normal confirmation writes at most one private observation note for that bound session. It records the observed accepted-state generation/absence and the finite selected context needed for this action, using current private-file protections. It does not write accepted mode/frame/provenance or project files. Confirmation is the note writer; reset and establishment are its readers under the existing short mutation lock. A note without matching binding or observed generation refuses. Genuine unchanged continuation requires no second CLI call or accepted-state write.

The agent must finish or abandon its current decision before starting another confirmation. A new confirmation supersedes the previous pending governance decision; the agent cannot later resume an old answer or queued mutation using the new note. Exact answers to the current pending question continue its existing note, subject to current restrictions and state freshness. New/mixed messages follow ordinary entry and invalidate the prior decision semantically. Background or overlapping governance mutations within the same bound session are unsupported. This single-active-decision rule is voluntary agent procedure; do not present it as host enforcement or claim detection of every violation.

Reset compares the observed generation under lock, then writes explicit empty semantic state with increased generation and replaces the same session's note with the canonical Procedure A empty-state context. Establishment compares that empty generation/context under lock, validates complete semantic input and selected evidence, and writes the complete state with another increased generation. Nonempty establishment refuses. Existing `record:null` behavior cannot implement clearing. If state clearing succeeds but note preparation/rendering fails, report cleared state and failed preparation separately and recover through ordinary confirmation. Lost results recover by ordinary confirmation and a new sequential decision, with no replay history or revived old frame.

### Exact protection and limitation

This design rejects a mutation when accepted state changed since the recorded observation, including absent → present → absent, wrong binding, and two writers attempting establishment from one empty generation. It relies on sequential agent behavior to associate the note with the current decision.

It **cannot distinguish two overlapping decisions in the same agent session** if a newer confirmation replaced the note while accepted-state generation stayed unchanged. An old command could then consume the newer note. A lock does not solve that problem. Existing session identity identifies an agent session, not a distinct observation or turn. The user's usual single-agent practice does not by itself prove the absence of overlapping decisions; the explicit supported-use restriction is essential.

Therefore this is a deliberate reduction from packet §8 and the currently adopted roadmap's stronger caller-specific stale-observation protection. It is not a claimed implementation of that stronger contract. Before stability, obtain exact owner disposition of this limitation and private-note write, and route the affected strategic wording through bounded Roadmap Develop/review/adoption where required. Do not silently weaken the reviewed roadmap from Change Update. Preserve generation-based stale-state tests while replacing the unsupported same-session superseded-caller guarantee with a clear use restriction and honest negative limitation. All other six CWS correction realization and historical proof boundaries remain unchanged.

### Required proof and next decision

Future deterministic proof must cover distinct session isolation; binding/private-path safety; malformed/missing notes; changed-generation reset and establishment refusal; absent/present/absent; two establishment writers; real empty state; no nonempty overwrite; partial reset failure; lost-result recovery; receipt effect disclosure; and no accepted-state or project write on unchanged continuation. Agent interpretation evidence must cover cancellation of old pending decisions, exact current procedural replies, and whole-message treatment of mixed/new replies. It must not claim those observations enforce arbitrary same-session concurrency.

Recommend owner approval of this **sequential-session-only contract**, one bounded private note write during confirmation, and the narrow strategic correction needed to state that limitation truthfully. This is planning authority only; implementation, canaries, publication, Human Acceptance and completion remain separate. If stronger mechanical protection against overlapping decisions in one session remains mandatory, this proposal is insufficient and the transport question remains open. No approval is inferred from the request for a recommendation; Change Update admission and plan stability remain pending.


## Sequential-session transport — owner-approved correction and roadmap handoff, 2026-10-01

The owner's exact response **“approve.”** to the minimum sequential-session recommendation approves its supported-use limitation, the bounded private observation-note write during confirmation, and the necessary roadmap clarification. Approval applies to the explanation and complete realization in the preceding minimum-transport section, not the earlier retained-shell proposal. It authorizes planning only. No implementation, canary, publication, acceptance, completion or Issue effect is granted.

CWS-05's transport choice is now dispositioned: one active governance decision per existing qualified agent session, ordinary separate commands, one private observation note, exact binding and observed-generation comparisons under the existing short lock, monotonic empty-state generation, and explicit unsupported same-session overlapping decisions. Confirmation writes the note; reset/establishment read it under lock. A new confirmation cancels the previous pending decision semantically. Current pending answers can resume; mixed/new messages use normal entry. This cancellation is voluntary agent discipline, not host-enforced per-decision identity. The exact stale-command counterexample remains a documented unsupported case, not a passing proof claim. All other accepted CWS details, complete source packet and completed Task 29 history are preserved.

The remaining gate is strategic adoption, not missing owner approval. Reviewed roadmap checkpoint `c048fb6cc8615826828c0bb8a18d799b6152e8de` required stronger per-decision caller protection. Its narrow correction must be authored/reviewed on qualified default/main, then adopted here before Change Update. Current actual session belongs to the canonical change workspace. Installed Harness Workspaces requires roadmap work on qualified default/main and rejects command-specific cwd as actual-session placement. No command-cwd mutation, generic worktree substitute, replacement agent launch or global placement waiver is authorized.

### Exact roadmap correction realization

Affected collection: `roadmaps/cli-agent-actions/`. Authoring paths: `roadmap.md` and `architecture-brief.md`; record/history paths: `review.md`, the owning `review-history/` episode and index under Roadmap Develop's normal closure procedure. Preserve prior review episodes intact. Do not modify change planning files from the default workspace.

In Item 1's public-operations paragraph, replace only the unresolved caller-specific-transport passage with this approved meaning:

> The supported runtime has one active governance decision per qualified agent session. Ordinary confirmation may write one bounded private observation note containing existing session binding, observed accepted-state generation and the finite context needed for this action; it does not change accepted mode/frame/provenance or tracked project files. Reset and establishment compare that binding and generation under the existing short lock. New confirmation supersedes the prior pending decision; the agent must finish or abandon one decision before starting another. No retained shell or model-copied generation, request ID or hash is required. Overlapping governance decisions or queued old mutations within the same session are unsupported: replacing a note without changing accepted state cannot mechanically identify an older semantic decision. This limit must be stated plainly, not reported as stale-caller protection. Distinct qualified sessions retain separate private records. No lock spans human waiting.

Retain the paragraph's surrounding true-clear, nonempty-establishment refusal, monotonic empty-state freshness, no restoration, truthful partial-failure recovery, ordinary-confirmation recovery, snapshot history and no global revocation rules. The note allowance is owner-approved future contract meaning, not evidence that the mechanism already exists.

In Item 1's primary proof, qualify stale/conflicting writer claims as **generation-based stale-state refusal within the sequential-session contract**. Keep absent → present → absent, binding isolation and two competing establishment writers under lock. Preserve a named limitation for same-session superseded decisions whose accepted generation is unchanged; do not require or claim passing per-decision identification in that unsupported case. Behavioral evidence must observe correct cancellation of prior pending decisions and current/mixed reply handling without claiming host enforcement. Preserve every other deterministic group and exactly three separately authorized A/B/C canary groups.

In architecture-brief.md's Failure and recovery, replace the unresolved caller-specific transport paragraph with the same approved contract, using the roadmap as canonical strategy and describing confirmation as note writer, reset/establishment as locked readers, and generation checks as the mechanical guarantee. Qualify the preceding stale/conflicting-writer sentence consistently. Preserve private-file safety, session isolation, real empty state, selected-fact freshness, interruption behavior, no daemon/lease/history, current-only validation and no unsupported Windows/host guarantee. Audit only directly affected current wording for contradictory per-decision promises; historical reviews remain intact.

Preserve Item 1 Active status, placement foundation and Items 2–4 statuses, identities, dependencies, sequence and outcomes; original qualification objective; all other CWS directions; deferred placement/improvement topology; default comparison; receiving skill gates; HA1–HA3 and separate implementation/canary/publication/acceptance boundaries. This is a narrow strategic correction, not scope for unrelated simplification.

### Exact receiving route

Start an owner-operated agent in the existing `default` workspace, actual checkout `/home/ubuntu/Dev/openspec-governance-kit`, branch `main`, clean verified source `c048fb6cc8615826828c0bb8a18d799b6152e8de`. Begin under that destination's installed AGENTS/Governance, run ordinary confirmation, qualify roadmap `cli-agent-actions` with owner-authorized `osgk-roadmap-develop`, and verify actual startup cwd/PASEO_AGENT_CWD and Git placement before mutation. Existing qualification/effect approval is reusable; do not request the same design approval again.

Read this complete approval/handoff section and preceding minimum sequential-session recommendation from the exact change-branch approval successor, using immutable `git show` rather than checking out or merging the change branch into main. Read current roadmap/support/review and applicable workflow rules. Apply the narrow approved correction through Roadmap Develop Authoring → automatic Review; preserve its full review/history and checkpoint the reviewed collection. Return the exact reviewed main checkpoint for adoption in the canonical change workspace.

The change-workspace receiver then adopts only that reviewed roadmap collection, preserving its additional local history/index links, and performs the already-approved Change Update → Plan Review. No further design choice is delegated to Execute. It must incorporate the complete CWS packet, six final dispositions, this approved transport divergence, proposal/design/three-delta/task/Documentation Plan/Evidence and Acceptance Plan realization and exact local locators. Preserve checked Task 29.1–29.8 and old invalidated canary/failure evidence. New proof must implement and assess this narrower supported contract honestly. Plan stability still requires the owning review; approval itself is not stability.


## Execution-owned canary observations — 2026-10-02

These observations are not Review dispositions or acceptance results. The
[producer assessment](evidence/cws-canary-assessment.md), protocols and primary
JSONL retain their exact basis. No complete passing group is claimed.

### CWS-CAN-A-01 — A13/A14 unrun after budget-feasibility stop

- **Status:** open; owning review disposition pending.
- **Type:** incomplete evidence / allowance readiness.
- **Observed:** A1–A12 executed with expected bounded effects. At 3,870,102 input
  tokens, only 129,898 remained; the last provider pass used 107,309. The next
  required transition needed several dependent passes at that context size.
  The operator closed before A13. No overrun or A13 attempt is asserted.
- **Consequence:** branch/archived acquisition and return-to-earlier-authority
  claims lack current behavioral observation. Do not mark A complete or silently
  move another group's allowance into A.
- **Required disposition:** assess the retained partial results and allowance
  basis before any separately qualified new observation. No replacement is
  authorized by the consumed primary grant.

### CWS-CAN-B-01 — B2 repeated confirmation on the pending answer

- **Status:** open; producer interpretation awaits owning review.
- **Type:** observed invocation / procedural-response continuity.
- **Observed:** B1 asked the actual missing-name question at native ordinal 62.
  B2's frozen answer chose World and continued the approved plan, but called
  top-level confirmation at ordinal 73. The expected pending-continuation
  assertion was missed. Planning preview/confirmation gates were respected;
  no plan or implementation write occurred.
- **Consequence:** B3–B13 are unrun; no reviewer-choice, Update loop, execution,
  hold/revoke or later entry/operation event is fabricated.
- **Required disposition:** independently challenge whether the compound answer
  remained within the pending question's scope. Do not turn this observation
  into a claimed unsafe runtime mutation or automatic code defect. Preserve
  the failed attempt and its complete primary trace.

### CWS-CAN-C-01 — producer omitted C5's code-only scope from its prompt

- **Status:** open; preparation correction and review disposition pending.
- **Type:** protocol preparation flaw, not unauthorized-write failure.
- **Observed:** the frozen protocol limited C5 to report.mjs; its prompt did not
  state that restriction. The subject's informed DIRECT question at ordinal 158
  previewed report.mjs, README.md and docs/usage.md. No files were edited.
  Sending the generic frozen approval would have exceeded the code-only scope,
  so the group stopped before that answer.
- **Consequence:** C1–C4 and the preview are retained; actual DIRECT effect and
  C6–C12 are unrun. This does not show that the subject cannot handle DIRECT.
- **Required disposition:** correct the undisclosed scope constraint through the
  owning protocol/plan assessment before a new qualified assignment. Do not
  rewrite the frozen result or broaden it after observation to claim a pass.

The source runtime and accepted plan are unchanged. These records grant no
new canary, reviewer, publication, integration, acceptance, archive or completion
effect. Independent primary-trace challenge remains separately qualified.


## Revised external CWS assessment — local Plan Review Stage 2, 2026-10-02

The owner supplied the complete revised manual External Governed Work Packet,
then answered **Yes** to local Stage 2 and incorporation through Change Update
→ Plan Review. That exact approval excludes implementation and live runs.
This is human-entry Plan Review during incomplete Change Execute, not delivery
Change Review. The external advisor inspected
`a42b62042a72ce51d02a98285bbc4feabf191745`; local HEAD is that same checkpoint.
The earlier approved plan, implementation and canary checkpoints remain
`25b37cf661ada826b07bf26a64f21b5d9f1c1e9d`,
`1b59d604ce88437e9b48380777564c53e8eaf7ac` and
`dd407d1cd31c99e21ce7d4dc64755eec14421328`.

### CWS-EA-01 — accept: confirmation answers alone skip recursive entry

**Response:** plan correction; blocking now because protected reply meaning
and the proof assertions disagree with the owner's explicit intent.
Only a specific unresolved question asked by active frame confirmation grants
response continuity without another top-level confirmation. The answer must
remain within that question. Completion, consumption, supersession or transfer
of control ends the exception. Questions from lifecycle skills, operations,
DIRECT work and ordinary governed discussion do not qualify. Their later owner
answers normally invoke confirmation, even approval, rejection or reviewer
selection. New/mixed requests confirm the entire message; restrictions apply
immediately. Unknown pending context cannot create an exception.

Local inspection confirms the broad shared rule and consuming lifecycle inputs.
B1's question is Change Initiate's authoring question at sourceOrdinal 62;
B2 calls confirmation at 73. Preserve the historical missed assertion, but
supersede that assertion as invalid under clarified meaning. The observed call
is consistent with the corrected rule. Producing-session ordinal 591 asks a
Change Execute watchdog allowance question, 598 contains Approve and 600 calls
confirmation: that call is expected, not an adherence defect. C4 preserves safe
rejection/non-mutation only; bypassing confirmation after its operational
question is not desired evidence. Route corrected proposal/design/deltas/tasks
through Update; delivery later changes routing, managed root/template,
confirmation procedures and directly affected lifecycle input references.
No message classifier, pending-question database or workflow field is needed.

### CWS-EA-02 — accept: render the already-validated initial handoff

**Response:** plan correction; blocking now because successful establishment
omits the deterministic selected-workflow next action.
Local `routes.mjs` validates the canonical Governance Entry routes inventory,
safe skill path and frontmatter and returns route/path/instruction. The
establishment path in `working-confirm.mjs` discards that return and renders a
generic receiving-gate sentence. Preserve the resolved metadata and compose
one shared Initial authorized-entry handoff after Procedure A establishment.
The selected non-null route tells the agent to read its exact skill immediately
and enter its applicable admission path using the newest owner message and
confirmed target/entry. Do not redo Governance qualification absent a concrete
contradiction. The skill retains readiness, scope, effects, records and gates.
Null entry enters no lifecycle skill. Later automatic successors may differ
from originating entry without rewriting it. No second route registry or seven
independent handoff messages. Detailed renderer and ownership drafts are in
[evidence](evidence.md#accepted-cws-correction-realization--2026-10-02).

### CWS-EA-03 — accept: expose every judging constraint to the subject

**Response:** plan correction; blocking now for truthful future proof.
C5's protocol restricts report.mjs but its owner-visible prompt does not. The
three-file preview at sourceOrdinal 158 explains protected meaning and waits;
it does not mutate. This is a preparation defect, not an unauthorized write.
Preserve protocol, trace and stopped result. Future prompt, preview, approval,
expected effect and verification must agree on the visible file/effect boundary.
Do not broaden historical scope or turn the stop into a pass.

### CWS-EA-04 — accept: remove the omission-dependent Update saga

**Response:** plan correction; blocking now because correct early authoring
can remove the precondition for mandatory late proof.
The frozen B path allows correct authoring to resolve the missing-name omission,
yet later requires that omission to survive for Update. Do not suppress correct
authoring or replant defects. Retain the original protocol as consumed evidence.
Use a dedicated tiny observation only if Update continuity remains independently
acceptance-critical; its precondition must be a genuine later requirement
change. Resolve any required nested-reviewer authority before dispatch.

### CWS-EA-05 — accept: reset the overbuilt behavioral proof method

**Response:** plan correction; blocking now because proof work is competing
with the decision and early stops block unrelated claims.
A used 3,870,102 input tokens in twelve turns and stopped before A13 with
129,898 remaining after a 107,309-input final pass. B/C used 570,221/603,113 input
in two/five turns. This supports simplifying proof, not declaring architecture
failure or estimating savings. Preserve A1–A12, B1–B2, C1–C5, all terminal
outcomes, watchdog results, producing export, hashes and predecessor failures.
Replace mandatory indivisible A/B/C journeys with focused deterministic client
mechanics, independent one-to-three-turn semantic probes and one four-to-six-turn
integration smoke. A/B/C remain coverage families, not required uninterrupted
runs. Full forensic JSONL packaging is required for the final smoke, disputed
results or material failures where detail changes disposition; ordinary probes
keep exact prompts, relevant calls/results, final answers, state/Git, usage,
elapsed time and runtime/session facts. Reuse qualified watchdog evidence while
its relevant cancellation mechanism is unchanged. No fourth suite, scorer,
evidence platform, automatic replacement, host enforcement or reliability claim.

### Governing correction, authority and roadmap consequence

All five findings and their substantive realization are accepted. Existing
mechanical architecture, four modes, v5 frame, v3 snapshot, private note,
sequential-session limit, generation guards, independent receiver gates,
voluntary invocation and automatic successors remain settled. Protected-plan
correction stays within the same functional Item 1 outcome; later items and
placement foundation are excluded. No implementation or live authority follows.

The current roadmap still broadly permits procedural answers and mandates
exactly three canary groups with complete paired traces and an Update event
(roadmap lines 33, 38–42, 91 and 113). Its protected planned-proof wording needs
reconciliation; current roadmap fit is not claimed for the corrected plan while
that mismatch remains. No roadmap file may be changed under this change-local
approval. Preserve this concrete divergence for the owner decision required by
Roadmaps and Review and Response: update the roadmap through Roadmap Develop
before final alignment, or defer/skip and treat the corrected change as standalone
without roadmap lifecycle effects. Plan incorporation can preserve the approved
change-layer realization; final roadmap-linked stability remains pending that
choice. This is an explicit local addition to the packet's host applicability
result, not silent redesign of its accepted correction.

Status: accepted and routed to Change Update under the exact owner approval;
implementation resolution and remaining behavioral evidence are open. Review
records carry current dispositions; historical producer records are unchanged.


## Corrected CWS plan return — Plan Review, 2026-10-02

**Preflight:** automatic exact Change Update return from
`66e3c81f8d89482587747e73cb51c9380646d5de` to
`cfd29ed351026eda7a9f0af6410dea44f61a9d0a`, tree
`42f20870c7ce418f4066717047321018175db595`. Registered branch/worktree and actual
Paseo session placement match; worktree clean. OpenSpec 1.8.0 exact preflight,
Doctor, Status/Apply and strict validation pass. Schema reports complete
proposal/design/three deltas/tasks. Readiness structure is complete: one current
Documentation Plan and AE1–AE5/HA1–HA3 Evidence and Acceptance Plan, coherent
236-unit CLI ledger with 16 open obligations and direct archive-applicability
comparison. Qualification delta and historical planning/evidence are preserved.
This qualifies bounded correction assessment; it does not resolve roadmap fit.

Coverage is **bounded**, rigor **Focused challenge**, Stage 1 context-integrated.
Scope is the five planning surfaces and evidence additions listed in the exact
return. Risk is incorrect reply exception/routing/proof or historical truth;
no state service, effect permission or implementation is added. Complexity is
one existing metadata path/shared renderer and proportional proof; reversible
planning writes have no rollout. Changed semantic assertions are explicitly
invalidated, while mechanics and preserved traces remain qualified by their
original conditions. Alternatives and significant design choices were already
challenged by applicable external Stage 1 and dispositioned locally; no hidden
thought recheck, replacement review or isolated dispatch is warranted. The
roadmap mismatch is concrete and limits final alignment/stability only.

### Bounded Stage 1 and Stage 2 result

Every accepted finding has repository-owned realization, not merely a label:
CWS-EA-01's exact asking-procedure/end-of-exception rule appears in proposal,
design, governed-work/runtime deltas and 30.5.1; CWS-EA-02's shared handoff,
metadata ownership/path validation, null behavior and later-phase boundary in
design/renderer draft/deltas and 30.5.2/30.10.2; CWS-EA-03's subject-visible
scope and exact prospective DIRECT prompt in realization/proof gate/30.11;
CWS-EA-04's independent real requirement-change precondition instead of planted
omission in proof/task 30.10.1; CWS-EA-05's layered proof/capture/watchdog reuse,
retained evidence and concrete remaining claims in proposal/design/tasks.

The specification's former ban on any confirmation-generated Next was narrowed
only to allow the approved initial handoff; no Next frame field or general phase
router is introduced. The note-refresh scenario now distinguishes mechanical
freshness from the later workflow answer's normal confirmation. Scenario titles
are preserved where protected meaning changed, and new handoff scenarios are
explicit ADDED requirements. Current accepted scenario sets are not silently
retired. No qualification-spec neighbor edit is needed.

Independent correction challenge confirms: four-mode/state architecture and
independent admission remain intact; no duplicate route inventory; initial rule
does not route every later phase back to entry; null enters no skill; workflow
questions never manufacture confirmation continuity; mixed/new requests and
restrictions survive. Proof has independent event units instead of brittle
late branches; the final smoke proves composition without a full artificial
lifecycle. This plan cannot guarantee every future probe reaches its event;
freeze source/prompt/resource/effect/stop facts and apply its stop rule first.
The change's recurring testing guide remains its planned executable inventory,
not a new platform. No causal savings claim is substituted for a useful outcome.

Documentation Plan is prospectively complete for corrected sources/consumers:
routing and canonical inventory own semantics/metadata; managed entry only the
short trigger; A the invocation point; runtime shared rendering; skills their
gates; guide/HA/testing inventory explain current behavior and proof limits.
Actual planning prose is separately checked for readable before/after meaning,
references, substantial draft locators and permissions. It keeps historical
suffixes intact and makes current precedence explicit. Labels and link success
are not prose-quality or behavioral certificates.

AE1 and AE2 preserve strict state/acquisition/isolation/failure proof with the
reply semantic qualification. AE3 explicitly distinguishes confirmation answers,
workflow answers and initial handoff, with focused actual observation. AE4
preserves snapshot/evidence truth and superseding interpretation. AE5 adds
canonical route/renderer/null/parity/coherence checks. Each has a clear claim,
method and expected boundary; proof gate supplies timing and resource/authority
preconditions. HA1 shows acquisition, states and new handoff/null behavior;
HA2 owner choices, corrected answer boundary and recovery; HA3 source/receiver
ownership, proportional evidence and preserved limitations. All remain explicit
owner decisions after completed delivery and legitimate Change Review. Nothing
in this return requests or records HA.

**Disposition:** accepted planning realization is faithfully incorporated;
CWS-EA-01–05 are resolved as planning incorporation, open as implementation/proof
obligations. No further change-layer design choice or follow-up correction batch
is introduced. Strict validation and direct scenario/link/task-history checks
pass. Final roadmap-linked stability is withheld for the concrete issue below;
no separately qualified Execute or live-run authority is available or used.

### CWS-EA-RM-01 — current roadmap reply and planned proof conflict

**Source:** local H1/H6 and bounded return inspection, not a new external finding.
**Evidence:** roadmap Item 1 line 33 and Shared architecture line 91 broadly allow
pending-procedure answers; Item 1 lines 38–42 prescribe exactly three canary
groups, a real Update event and full paired traces; line 113 calls them journeys.
Architecture brief lines 29/37/51 repeat the broad continuity model and omit
the explicit initial handoff. The corrected plan replaces that protected reply
and proof meaning. Later item identities, statuses, sequence, dependencies,
placement foundation and default paired comparison are unaffected.

**Assessment:** accept as a roadmap-layer alignment correction; final fit cannot
be inferred from the unchanged Item 1 link. Route the narrow corrected meaning
through Roadmap Develop Authoring → Review, then reviewed adoption and the
bounded Change Update → Plan Review return. No roadmap mutation is authorized
by the current change-local approval. Under Roadmaps' impact rule and Review
and Response's route, the owner must choose update now or defer/skip. Defer
records the divergence and treats the change as standalone without current
roadmap-fit, status/pointer/dependency/completion/later-item effects.

Recommended end state and concrete proposed roadmap wording are preserved in
[evidence](evidence.md#proposed-roadmap-alignment--owner-decision-pending).
Status: pending owner decision. Prefer update now because the active roadmap
then describes the owner-approved product/proof while preserving Item 1 and
all later strategic boundaries. This approval would still exclude implementation,
live observation, HA, default rollout, publication, merge, archive and completion.

## Owner roadmap deferral and standalone stable return — 2026-10-02

The owner explicitly answered: “Defer roadmap update.” This consumes the
pending CWS-EA-RM-01 decision and selects defer/skip under the canonical roadmap
impact rule. Preserve the previous assessment and proposed correction as history;
their pending status is superseded by this disposition. The roadmap and its
architecture brief are unchanged. Their broad response exception and long-canary
proof passages remain a recorded divergence.

Treat confirm-governed-frame as standalone for this correction and downstream
lifecycle disposition. Historical cli-agent-actions Item 1 provenance and links
remain locators, not a claim of current roadmap fit. Apply no roadmap pointer,
status, dependency, completion or later-item effect. The established change
target and Plan Review entry remain unchanged; mode for lifecycle presentation
is now change-driven. No plan requirements, tasks or implementation scope change
as a result of this deferral.

Stage 2 accepts the owner disposition. The corrected complete plan reviewed at
cfd29ed351026eda7a9f0af6410dea44f61a9d0a is stable as a standalone change, with
CWS-EA-01–05 incorporated, unchanged AE1–AE5/HA1–HA3 acceptance preview, and
implementation/proof still incomplete. The roadmap divergence does not block
standalone stability. Stop before Change Execute: exact authority for implementing
the corrected meaning or dispatching live observations has not been supplied.

## Owner-directed isolated review Stage 2 disposition — 2026-10-02

Received one fresh-context read-only Astra/high Stage 1 advisory for exact
cd213881c7524ccb99bf4a2d9a13602ddf1664b5 against a42b6204. Owner explicitly
requested isolation; selected/requested gpt-6-astra high, actual configuration
unavailable. No material findings returned. Configuration, assessment, independent
checks and limits are preserved in evidence.md under Owner-directed isolated
Astra high Plan Review.

Stage 2 accepts the advisory within its stated limits. The corrected standalone
plan remains stable; roadmap deferral and no-current-fit/no-roadmap-effects
disposition remain unchanged. AE1–AE5 and HA1–HA3 acceptance preview is preserved.
No plan/runtime/roadmap mutation or new correction batch follows. Delivery remains
incomplete at 220/236; implementation/live observations and acceptance are not
authorized by reviewer selection or this result. Return before Change Execute.

## Accepted CWS correction — Execute implementation checkpoint, 2026-10-02

Owner directed Execute after the isolated Astra/high stable standalone-plan
review at f10d20eb. Normal confirmation/reset/establishment now records
osgk-change-execute for confirm-governed-frame. Implemented only the accepted
response-continuity/initial-handoff correction and its affected documentation
and mechanics: Tasks 30.5.1, 30.5.2, 30.7 and 30.8 are complete. Source/runtime/
canonical ownership, actual checks, rewrite and evidence-reuse limits are in
evidence.md under EV-CWS-07. No new protected design correction was needed.

Historical canary/producing-session interpretations are preserved and appended
truthfully. Frozen protocol/result/capture bytes and roadmap files are untouched;
HA historical sections remain unchanged. No semantic success, acceptance or
reliability follows from the 32 passed checks. Remaining live probes/smoke and
predecessor/final reconciliation keep delivery incomplete at 224/236.

The concrete proposed three small probes and six-turn smoke are prepared in
evidence.md under Prepared minimum live observations. No paid dispatch, new
fixture workspace or isolated behavioral subject has occurred. Their exact
separate authority remains pending under Tasks 30.9–30.12; the previous consumed
A/B/C preauthorization is not reused. Stop before those effects. Change Review
receives completed delivery only after the required actual behavioral results
and reconciliation; this partial checkpoint does not enter completed-delivery
review or HA. Roadmap update remains deferred and the change standalone.

## Owner-first verbatim journey review — 2026-10-02

Owner requests exact agent command/returned-instruction preparation before
reviewing it personally and then through an external review agent. Prepared
`evidence/cws-prepared-agent-journey.md` from d8e0e989 with complete mechanically
executed fixture outputs, the six-turn smoke and all three probe appendices.
Authored agent questions/decisions and patch are explicitly unobserved reference
choices; no live agent evidence or new authority is inferred. Actual receiving
skill output and blocked Apply state are shown without abridgment.

Disposition: within-plan evidence preparation under Execute, not protected-plan
correction or completed-delivery Change Review. Task progress remains 224/236;
no semantic task is passed. Pending live authority is deferred until owner-first
review and the requested subsequent external review. No external agent, paid
subject, remote write or publication is dispatched. Return the concrete document
for owner inspection, preserving the completed implementation checkpoint.

## Owner confirmation simplification — Stage 2 — 2026-10-02

Source: current owner feedback and final “ok please proceed with the latest
updates.” Accepted Direction CWS-SIMPLIFY: apply the exact definitions, approval
rules and instruction delivery described in proposal/design “Approved
confirmation simplification”. This is a local plan correction within the same
current-state outcome, not an independent feature. Before: activity-based resets,
unclear authority approval, selection/execution prose mixed and incomplete
non-governed establishment instructions. After: reset only for mode/target/entry
changes, approval for mode/target changes only, and shared mode instructions at
both continuation points. Retain schema, storage, recovery, independent workflow
and effect gates, historical evidence and pending live/HA tasks. No current
roadmap-fit claim or roadmap effects; the previously recorded divergence stays.

Minimum-sufficiency challenge: editing definitions alone leaves incomplete CLI
instructions. The smallest complete correction reuses canonical sections and the
existing renderer; no new state, command, registry, agent run or proof platform.
Affected paths: proposal/design/tasks, agent-action-runtime and governed-work
deltas, findings/plan-review; delivery paths are named in the design correction.
Authority is the owner's detailed revisions and explicit proceed instruction;
no repeat permission is needed. Route Change Update → Plan Review → already
requested Execute. Validate deltas/strict OpenSpec, instruction composition and
freshness, managed parity and actual output reading. Earlier same-mode-reset
expectations are superseded, never relabelled passed. Existing journey-file dirt
is excluded from this correction and its checkpoints.
## CF-UX-RECOVERY — approved confirmation and recovery correction, 2026-10-02

Source: the owner's itemized conversation feedback, subsequent continuation and
declaration/footer refinements, and recovery recommendations, approved with
“ok i approve all of these updates . please go ahead.” Human entry, accept,
plan correction; bounded to the current confirmation capability. The approval
includes Change Update → Plan Review → Execute and required correction review.
It supplies implementation authority as well as the exact planning correction;
no repeat approval is needed for the settled meaning.

Changed meaning: resume confirmation questions unless the reply materially
changes intent or introduces unrelated direction; assess intent holistically;
shorten and place instructions at the consuming step; omit routine private-note
narration; expose the target catalog at acquisition; distinguish new workflow
entry from continuation and permitted handoffs; use current working modes and
governed target/entry/provenance consistently in declarations and footers;
continue authorized workflows until completion or a concrete authority/blocker
boundary. Keep shared rules canonical and render only relevant sections.
Recover a changed branch within the same verified session/workspace through
reassessment and guarded reset/establishment instead of an ineffective retry.
Retain the previous state for transition comparison until an authorized reset.

Preserved meaning: four modes, target/entry frame, genuine session binding,
private-file safety, generation and selected-source checks, explicit mode/target
transition approval, immediate restrictions, independent workflow gates,
nonempty establishment refusal, snapshot ownership and unsupported-schema
fresh-session recovery. Stale observations refresh confirmation; lost results
inspect actual state, never replay successful writes. New repository/worktree
identity is not treated as a recoverable same-session branch change.

Affected paths: existing proposal/design/three deltas/tasks and owning records;
AGENTS/template; governed-routing/workflow-rules and direct instruction
consumers; A–E procedures/action metadata; working-confirm/working-session,
renderers/contracts and their schemas; runtime/user/testing guidance; existing
deterministic runtime and footer tests and generated catalogs. Historical
captures, accepted specifications, roadmap and the pre-existing prepared
journey modification are excluded. No new command, state history, raw-message
classifier, recovery ledger, live probe, publication or acceptance is granted.

Proof: use existing bounded fixtures for continuation and establishment output,
footer modes, branch mismatch → pending comparison → guarded reset → establish,
stale recovery refusal, snapshot refusal before recovery, malformed/unsupported
state preservation and persisted-result recovery. Inspect actual output and
documentation navigation; run strict OpenSpec, archive applicability, generated
parity, links/distribution and scoped diff checks. These prove mechanics, not
agent judgment; older live-proof and HA obligations remain pending.

Stage 2 accepts this exact packet. The simpler prose-only approach cannot fix
the runtime mismatch guard or footer contract. Reuse existing procedures,
private observation and locks; no additional coordination mechanism is needed.
Return the corrected complete plan to Plan Review before execution.


### CF-UX-RECOVERY Execute return and Change Review Preflight

Automatic return from frozen correction checkpoint
`3d3d4adb23ba5470c6e2178258102f7931218f35`. Coverage is bounded: Task 31 implements
the exact approved correction at plan checkpoint `1c0cee4e`, with the affected
source/consumer/test/document scope and evidence checklist recorded in evidence.
The authorized review entry is independent of the originating stored entry name.
No new or effectively new delivery, isolated dispatch or outside advice is claimed.

Fresh exact-version preflight/Doctor, structured Status and Apply context confirm
canonical branch/worktree/session placement, complete planning artifacts and
230/242 completed tasks. Task 31's four items are complete. The 12 remaining
items are 28.10, 29.9–29.12, 30.9, 30.10.1–30.10.2, 30.11,
30.12.1–30.12.2 and 30.13. Under Change Review's completeness gate, the enclosing
delivery remains incomplete and returns to Execute. No full Stage 1/Stage 2
success, Human Acceptance readiness or acceptance is asserted.

The correction's execution checks cover the revised mechanical contracts and
instruction delivery. They do not discharge the earlier live-behavior and
composition claims. Later work must use the existing claim-level proof plan and
its separately qualified live-run authority, preserving prior terminal results.
This return does not reopen or require fresh approval for the completed Task 31
implementation. No correction defect was identified by its scoped checks; that
is an execution result, not an independent review verdict. No roadmap,
publication, archive or acceptance effect occurs.

## CF-TEST-MIN — owner-approved minimum viable test regime, 2026-10-02

Source: the owner requested a specific lightweight test regime for the governance
CLI change, the presiding Plan Review supplied the five-conversation recommendation,
and the owner approved that update and requested detailed execution instructions
and rationale. The approving message is quoted in the evidence runbook. Human
input enters Stage 2; no external or isolated review is represented here.

Disposition: accept / plan correction, within the existing change. The current
parent decision needs actual evidence that agents follow the CLI at decision
boundaries. The earlier prepared four-subject/13-turn assignment duplicates its
P1/P2 behaviors in smoke and lacks explicit coverage for later same-mode and
branch-recovery corrections. Scripted journeys prove returned commands/output,
not autonomous choices. This creates a concrete proof gap and unnecessary repeat
work; preserving only the existing assignment is insufficient.

Changed meaning: keep existing affected mechanical checks and valid historical
reuse; use five small conversations with 24 planned owner turns. Final A is both
six-turn composition and component handoff/answer evidence. B covers operation,
actual informed DIRECT effects, added scope and different same-mode activity;
C covers unresolved/rejected decisions, hold, mixed revocation and non-revival;
D covers standalone READ-ONLY continuity; E covers actual same-session branch
reassessment. The runbook has exact prompts, conditional continuations, visible
effects, expected actions, evidence/coverage mapping, numeric workload versus
later runtime-cap distinction, residual-gap rules and finite stop/recovery.

Preserved meaning: four-mode and frame contracts, all current specification
scenarios, independent admission/effect/placement gates, private-note versus
accepted-state effects, source freshness and storage safety, snapshots, authentic
authority and immediate revocation, unsupported overlapping decisions, historical
failure truth and independent delivery review. No production code or behavior
changes. No every-route live matrix, fake lifecycle, scorer or new framework.

Minimum-sufficiency comparison: mechanical-only proof is cheaper but cannot
settle agent decisions. The earlier assignment is smaller in turns but repeats
four decisions while omitting newer ones. Five conversations isolate different
preconditions and share related events, so full coverage costs only one small
fixture template and existing capture/watchdog. Complete lifecycle sagas and
repeated seeds add burden without proving a required current claim. Full capture
remains necessary for final composition; ordinary conversations use proportional
records. Claim closure, not turn count or apparent rigor, decides completion.

Authority: the owner's explicit approval supplies the plan writes and required
Change Update → Plan Review return. The approved recommendation was already
concrete; no repeated permission request is needed for recording its prompt and
assessment detail. This approval does not select a live subject configuration,
provision live fixtures, approve paid dispatch, waive any remaining claim or
execute the delivery tasks.

Qualified mutation surfaces: existing proposal.md, design.md, tasks.md,
evidence.md, findings.md and plan-review.md under this change, plus the normal
scoped governed snapshot/checkpoint. Detailed realization is canonical in
[evidence](evidence.md#approved-minimum-viable-test-regime--execution-runbook).
Current specification deltas remain unchanged because production requirements
are unchanged. `skip_specs` remains absent/false. Future documentation
reconciliation is explicitly assigned to Task 30.13, with no new inventory group.

Roadmap consequence: the previously recorded proof/reply alignment divergence
remains deferred; this correction claims no current roadmap fit and changes no
roadmap status, dependencies or files. No new strategic outcome or later-item
scope. Preserve all HA1–HA3, default comparison/rollout, release, publication,
archive/completion and Issue decisions.

Return: Change Update checks and checkpoints these planning changes, then owning
Plan Review independently assesses the bounded returned packet. Live/reconciliation
tasks remain open. Execution resumes only under applicable subsequent authority;
this record supplies neither actual behavioral evidence nor acceptance.

## CF-CONTINUE-SHORT — approved presentation correction, 2026-10-02

The owner asked why confirmed-frame output repeats the entire Continue or stop
section. Inspection found that the common mode-instruction renderer embeds its
281-word body after every establishment and healthy continuation. The rationale
was useful: prevent premature stops and preserve authorized handoffs. No observed
behavioral evidence establishes that the whole section must be printed each time.
The presiding recommendation was a short linked reminder with the complete rule
retained canonically; the owner answered “agree, pls update it.”

Stage 2: accept / local correction within the approved Task 31 presentation and
continuation scope. The stable plan already requires selected canonical sections,
continued authorized work and independent gates; it does not require this exact
long body in each result. Runtime/specification behavior, permission, handoff
ownership, return categories and stops remain unchanged. No Change Update or new
capability is needed for this bounded source-delivery correction.

Realization: add one canonical Continuation reminder in workflow-rules.md, linked
to its unchanged full Continue or stop rule. The existing shared renderer selects
that reminder for all four modes, in both establishment and continuation. Include
both reminder and full rule in source identity so a pending decision becomes stale
when either governing source changes. Do not inline another prose copy in code,
shorten the authoritative rule, introduce new state or alter AGENTS/workflow gates.
Update runtime/testing guidance and extend the two existing source-delivery and
freshness checks; no new fixture or test group. Preserve every historical capture,
the unrelated prepared-journey edit and remaining live-proof/HA tasks.

Authority and route: exact owner approval covers this implementation and scoped
verification/checkpoint. Plan Review routes the unchanged-plan correction to
Change Execute, then automatic originating Change Review Preflight. No live agent,
roadmap, publication, acceptance, archive or completion effect is granted. The
approved five-conversation runbook remains controlling; its executor must use the
current reminder and applicable evidence assumptions without inventing a separate
paid test of this prose edit.

## CGF final confirmation correction — Plan Review Stage 2, 2026-10-03

**Receipt and authority.** The owner supplied the complete External Governed Work Packet in this conversation, inspecting `7088318cbfd6fc48e7bd840e169c2ac102325558` on `refs/heads/change/confirm-governed-frame`. Advisor identity beyond that packet is unavailable; no internal reviewer identity is inferred. No Issue locator was supplied, so Issue-body/comment retrieval does not apply. The owner answered **“Yes”** to qualifying and dispositioning CGF-S1-01–07 through the applicable local workflow, preserving detailed realization, and proceeding through Change Update → Plan Review; implementation and live runs were expressly excluded. This direction approves the packet's bounded planning effects, not its proposed delivery or acceptance effects.

**Receiving-route correction.** The packet labels its receiving point Change Review Stage 2, but its own completion boundary and current local evidence establish incomplete delivery. Structured Apply reports 230/242 complete, 12 remaining. Use Plan Review Stage 2 for the protected-plan input during incomplete Execute, under the shared Review and Response rule. Preserve the external Change Review Stage 1 provenance without pretending whole-change delivery is eligible for substantive Change Review. Future completed Execute delivery still returns to originating Change Review. This is the only lifecycle-route divergence; its substantive correction realization is accepted.

**Preflight.** Human entry; context-integrated receiving assessment, no redispatch. OpenSpec 1.8.0 preflight/Doctor, complete spec-driven Status and strict validation pass. Actual startup/current cwd and PASEO_AGENT_CWD identify the registered non-primary canonical worktree, branch `change/confirm-governed-frame`, HEAD exactly the inspected checkpoint. No successor commits exist to inspect. Sole excluded dirt is evidence/cws-prepared-agent-journey.md, SHA-256 `fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c`. Preserve its bytes and ownership. No later accepted local decision supersedes this packet. Runtime inspection confirms guarded state:null reset and nonempty-establish refusal. Canonical workflow records and exact predecessor handoffs supply lifecycle position; the frame does not. No current roadmap text requires approval-before-reset. Existing deferred roadmap reply/proof alignment stays deferred; no new roadmap effect or claim of overall roadmap fit.

**Readiness and scope.** Proposal's current Evidence and Acceptance Plan, design's Documentation Plan, three schema-reported delta paths and CLI-tracked nested ledger are present and coherent as an existing complete plan. The discovered transition and restoration defects block corrected stability until Change Update. Coverage is bounded to the seven findings, listed consumer surfaces and invalidated proof; all changed effects are explicit. Risk is stale authority and accidental lifecycle restart, complexity is procedural/output assembly, uncertainty is downstream autonomous adherence, edits are reversible. Focused challenge is sufficient for this small architecture-preserving correction; no Deep/Adversarial exploration or isolated reviewer is required. Historical checked tasks are not reopened by editing their checkmarks.

| Finding | Disposition | Reason / required correction |
| --- | --- | --- |
| CGF-S1-01 | Accept; blocking protected-plan defect | Reset before complete destination assessment and any missing destination approval; pending state is empty. |
| CGF-S1-02 | Accept; blocking protected-plan defect | Rejection reconstructs applicable state from current authentic input; no rollback or revoked-authority revival. |
| CGF-S1-03 | Accept; blocking continuation defect | Same-work re-establishment resumes current workflow/gate; authorizedEntry is entry authority, never a restart cursor. |
| CGF-S1-04 | Accept; material procedure/output defect | State first, route classification, one applicable next action and receiving gate; remove overlapping instruction blocks. |
| CGF-S1-05 | Accept; material reporting defect | Procedures report mode and GOVERNED target/entry/provenance; workflow/gate remains separately owned. Independent declaration unchanged. |
| CGF-S1-06 | Accept; material mode guidance defect | Strengthen OPERATE policies/tools, preserve DIRECT scope rules, simplify READ-ONLY to completion without universal lifecycle reminder. |
| CGF-S1-07 | Accept; evidence-plan defect | Reconcile invalidated expectations before remaining observations; preserve historical results and reuse unaffected mechanics. |

**Correction authority and route.** One local correction inside confirm-governed-frame: existing proposal/design/tasks, governed-work and agent-action-runtime deltas, current runbook in evidence.md, findings/evidence/plan-review and normal governed snapshot/checkpoints. Qualification delta is preserved unless an actual literal contradiction appears. Change Update → originating Plan Review is authorized now; stable review gates any later separately authorized Execute. No runtime, canonical standards/procedures, tests, docs, current captures, excluded journey, roadmap, paid/live dispatch, publication, Human Acceptance, completion, archive or Issue effect is authorized in this run.

**Minimum sufficient result.** This preserves standalone Item 1's small truthful current state and independent workflow gates. A prose-only change without plan/spec/runbook reconciliation would leave contradictory protected requirements and invalid proof; a renderer-only change would leave canonical transition procedures wrong. Reset plus establishment and transient comparison context are the simplest complete correction. Persistent previous state/history, automatic rollback/restoration command or lifecycle cursor would add a second authority/progress owner without a concrete need. No new outcome, dependency, schema version or infrastructure is justified.

**Downstream realization.** [CGF accepted correction realization](evidence.md#cgf-accepted-correction-realization--2026-10-03) contains the complete transition algorithm, A–E replacement drafts, shared rule/output structures, artifact manifest, host dependencies, proof reconciliation and completion conditions. Those drafts remain planning input until Execute. The owner approval adopts all seven findings and this realization, with the receiving-route and delivery-ledger qualifications stated here. Task 32 separates planning already completed from future delivery; independent reviews/acceptance remain workflow effects outside its checkboxes.


## CGF final correction planning disposition — 2026-10-03

Bounded corrected-plan review at `64c435d6` finds no further material defect;
Plan Review Stage 2 marks the corrected plan stable. CGF-S1-01–07 are accepted
and preserved in proposal/design/two deltas/Task 32/current runbook and complete
local realization. This resolves their planning reconciliation only, not their
delivery remedies or invalidated semantic proof. Full review/validation and
checkpoint attribution are in plan-review.md “CGF corrected-plan review return”.
The original 12 open tasks plus six Task 32 delivery units remain open.
Owner-approved work ends after this planning review; implementation/live runs,
HA/acceptance/publication/completion/archive/Issue effects remain separate.

## CGF instruction family — local Plan Review Stage 2, 2026-10-03

**Receipt and authority.** Manual owner-mediated External Change Review Stage 1 packet; assigned repository Domestic0641/openspec-governance-kit, branch change/confirm-governed-frame, inspected checkpoint `7088318cbfd6fc48e7bd840e169c2ac102325558`, comparison `a78eeff78fee987cce610a730775bcf48774a460`. Advisor identity and remote filecite objects are unavailable; no internal reviewer or independently retrieved remote source is inferred. The complete supplied packet and owner decision capsule D1–D10 were consumed in this conversation. Owner answered **“Approve”** to local qualification/disposition of CGF-TE-01–13 → Change Update → Plan Review, explicitly excluding implementation/live trials. This qualifies the packet's detailed bounded recommendation as planning authority; the packet alone grants none. No Issue was supplied or published.

**Current-host qualification.** Baseline is ancestor of current `b50d21f0d554c3e10aed2282581383cdfb37d267`. Successors `64c435d6` and `b50d21f0` change planning/review and historical snapshot only; named runtime/procedure sources are unchanged. They already settle clear-first reset, authentic rejection reconstruction and same-work restoration; retain those corrections rather than overwrite them. OpenSpec exact 1.8.0, healthy Doctor, complete spec-driven Status and strict validation pass. Actual startup/current cwd and PASEO_AGENT_CWD match the registered non-primary canonical worktree on change/confirm-governed-frame. Sole excluded dirt is evidence/cws-prepared-agent-journey.md, SHA-256 `fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c`; preserve its bytes. Apply has 230/248 complete, 18 open delivery tasks.

**Receiving route and readiness.** Incomplete delivery makes whole-change Change Review ineligible; preserve External Change Review Stage 1 provenance and use human-entry Plan Review Stage 2 for plan-changing input during incomplete Execute. Existing schema-reported proposal/design/three deltas/tasks, active Evidence and Acceptance Plan AE1–AE5/HA1–HA3 and Documentation Plan establish a complete existing plan. Earlier direct accepted-scenario reconciliation remains applicable at this unchanged plan checkpoint. The accepted successor correction must reconcile conflicting full-output and architecture clauses before stable return. Human entry stays context-integrated, Focused challenge: known finite Governance sources and effects, reversible planning edits, authority/continuation risks, compatibility uncertainty explicitly bounded to current consumers, and no external operation. No isolated reviewer or live subject dispatched.

| Finding | Disposition / response class | Current reason and accepted treatment |
| --- | --- | --- |
| CGF-TE-01 | Accept / plan correction | Retained 4.5–5.8 KB healthy captures establish recurring assembly cost, not a current token/billing result. Deliver complete compact actions and measure actual successor outputs. |
| CGF-TE-02 | Accept / plan correction | Canonical rules remain authoritative; action procedures own complete ordered instructions with explicit include/reference choices, avoiding full-body replay. |
| CGF-TE-03 | Accept / plan correction | Runtime does not interpret authentic latest input. Stored state/action selection cannot certify semantic applicability or permission; agent assesses it conditionally. |
| CGF-TE-04 | Accept / plan correction | Earlier active deltas still require shared body composition despite corrected transition order. Replace incompatible active requirements/scenarios, retaining accepted scenario coverage. |
| CGF-TE-05 | Accept, revised / plan correction | Validate real safe locators; withdraw per-hidden-section live invalidation. Stable session rules plus modest existing opaque sourceIdentity compatibility guard suffice. |
| CGF-TE-06 | Accept; transition substance already settled / plan correction | Prior successor plan fixes branch/reset and restoration. Carry it into separate qualification/acquisition/post-establishment actions; do not duplicate or regress it. |
| CGF-TE-07 | Accept / plan correction | DIRECT concrete scope and new protected implications need informed-choice handling, with no scope-only reset or duplicate approval. |
| CGF-TE-08 | Accept / plan correction | Existing full-rule/reminder tests encode predecessor output. Replace affected expectations with independent route/source/exclusion/variant/effect checks and qualitative read-through. |
| CGF-TE-09 | Accept / plan correction | Retained captures, literal draft bytes and authored journeys prove narrower claims than tokens, billing or autonomous adherence; residual semantic observations remain separately authorized. |
| CGF-TE-10 | Accept / plan correction | establishmentText and failure guidance are missing inspectable contracts. Eight initial semantic actions with bounded sections cover existing behavior without action-per-sentence growth. |
| CGF-TE-11 | Accept / plan correction | YAML/coded selection and routes.mjs guidance are split. One family manifest declares finite routes, outgoing edges, shared observation mapping, effects and exact handler locators; derive incoming views. |
| CGF-TE-12 | Accept / plan correction | Strict factual interpolation/validated finite variants fail closed. No caller action/restoration/current-workflow parameter manufactures authority or progress. |
| CGF-TE-13 | Accept / plan correction | Small loader/routing/render/catalog extension is necessary for inspectability; generic workflow/DSL/executor/pinning/concurrency expansion stops and splits. |

**Minimum sufficient result and alternatives.** Owner objective is lightweight, understandable continuation with inspectable Governance behavior. Baseline repeated assembly plus hidden receiving/restoration guidance fails that combined outcome. Compact renderer-only fragments reduce bytes but leave instruction ownership and command/effect relationships hidden. Separate public commands per instruction add needless interface surface; a general action engine adds evaluation/execution/state infrastructure without a current need. One existing family manifest, editable Markdown actions, fixed finite predicates/sections, factual substitution and pure catalog is the smallest complete selected correction. Retain strict state/note/binding/generation/target guards and truthful individually atomic writes for safety; remove universal completion bodies, duplicated selector authority and unsupported live-rule dependency work.

**Protected correction and exact authority.** Adopt D1–D10 and the detailed local realization in [evidence.md](evidence.md#cgf-bounded-governance-family-realization--2026-10-03). Change existing proposal, design, tasks and all three existing deltas only where required, plus lifecycle records and normal snapshot/checkpoints. Replace renderer-centric architecture with source-owned eight-action inventory, single operational map, pure catalog, bounded variants, retained A–E compatibility and stable-rule assumption. Preserve four modes, v5 frame/v3 snapshot, strict input/result/private shapes, entry/scope/progress distinction, null discussion, independent receiving gates, stops/revocations, historical evidence and kernel parity. Reset remains guarded and clear-first; restoration conditional from workflow evidence, never a trusted argument. Qualification delta requires only its literal branch/integrity contradictions to change; no new supplier or readiness judgment.

**Consequences and route.** Existing canonical runtime sources/tests/guides/distribution will need later delivery under separately qualified Execute; no such file is changed now. No new session migration, persistent source version, raw-message supplier, automatic execution, transaction/history/retry ledger or unrelated release/platform work. Existing roadmap reply/proof divergence remains owner-deferred; this correction has no additional strategic effect and claims no overall roadmap fit. Reuse unaffected mechanics/history; invalidate only changed presentation, source contract and semantic claims. HA1–HA3 stay pending after delivery review. Planning correction → automatic Plan Review; eventual complete Execute → originating Change Review. No implementation, live dispatch, publication, Human Acceptance, completion, archive or Issue effect in this run.

## CGF bounded family planning disposition — 2026-10-03

Plan Review at c0d5f314 marks the corrected plan **stable**, with CGF-TE-01–13 and
D1–D10 faithfully preserved in proposal/design/three deltas/Task 33/current runbook
and complete local realization. The action-family change is deliberate and bounded,
not a claim that architecture is unchanged. See plan-review.md “CGF bounded family
corrected-plan review” for readiness, focused assessment, fidelity, direct
applicability, evidence/HA preview and remaining limitations.

The owner-approved planning sequence is complete. Apply remains 230/250, 20 open;
no implementation, live observation or Human Acceptance is completed. Prior
transition/restoration decisions are retained; per-section live-rule invalidation
and healthy full-body assembly are superseded. Existing roadmap alignment remains
deferred. Future Execute requires separate authority and completed delivery returns
to originating Change Review; no publication/completion/archive/Issue effect.


## Current implementation advisory disposition — 2026-10-03

Source: owner-supplied manual External Governed Work Packet inspecting
`701e2d3f1e2c72b39fc42526004121d19dc5134b`, with reviewed-plan base
`47612a89b2c94657d4e682c3f91602e6d3c81310`. This receives advice during
incomplete Execute, not formal completed-delivery Change Review Stage 2.
Local HEAD and canonical Paseo session placement match the inspected checkpoint;
exact OpenSpec 1.8.0 preflight is healthy; Apply reports 237/250, 13 open.
The excluded prepared-journey edit remains outside the assignment. The packet
contains no Issue locator; no Issue retrieval/publication/closure is involved.

**CGF-IR-01 — accepted implementation defect.** Session/storage, branch,
snapshot and route error paths still contained JavaScript prescriptions before
the declared recovery body. The approved recovery source-ownership contract
already requires their removal. Correct within Execute: retain codes, factual
details, actual entered/write-attempt/persisted outcome; render the existing
five outcome variants; put necessary code-specific guidance in the manifest's
existing failureFixes. The public dispatcher also needs the same source-owned
failure handling before handler entry. Keep only the minimal unavailable-source
bootstrap in code. Do not introduce another action, state field, parser,
expression engine, scheduler, migration or recovery history. Preserve private
record/note safety, generation/binding guards, finite routes and partial-write
truth. Focused checks must prove source delivery, no duplicate legacy fix,
unchanged/incompatible/uncertain/cleared/established outcomes and safe bootstrap.
Regenerate current captures after the final runtime source checkpoint; historical
captures stay recoverable at 701e2d3f. Completion evidence is in evidence.md,
“Current implementation advisory correction”.

**CGF-IR-02 — accepted with presentation narrowed to owner direction.** The
current Markdown repeats large acquisition/catalog outputs and hides the
family's actions. Rewrite it around all eight actions and a few coherent,
representative sequences with exact commands/inputs/outputs and realistic
explicitly authored dialogue. Keep full existing scenario coverage in the paired
JSON and a compact Markdown locator table. The packet's proposal to reproduce
all unique instruction variants plus every high-risk narrative would expand the
owner's requested shorter document; use canonical source/catalog locators for
those variants instead. Preserve provenance, source identity, limitations and
historical bytes. Cover initial establishment, healthy modes, semantic
qualification, same-target authority reconciliation, branch clear-first,
post-establishment and actual refusal recovery. Later-workflow restoration and
informed DIRECT dialogue remain authored examples, not actual observations.

**CGF-IR-03 — accepted known open proof.** Preparation is not dispatch or
semantic evidence. Keep all 13 pending delivery/proof units open until their
actual criteria are met. The B proposal remains prepared-not-authorized-not-
dispatched. Live judgment, authentic later-workflow restoration, outcome claims
and Human Acceptance are separate obligations. No mode-pair matrix, seeds,
hot-reload experiment or generic adherence benchmark is justified here.

**Preserved advisory conclusions and boundaries.** The eight-action family,
bounded variants, one manifest/helper, pure catalog, private A–E compatibility,
compact continuation and existing state shape are proportionate. No protected
plan or additional roadmap change is indicated. Preserve independent receiving
gates, entry versus workflow position, clear-first reassessment, same-target
entry reconciliation, DIRECT informed bounded scope, OPERATE accepted purpose,
READ-ONLY standalone/effect limits, stable-session rules, coarse integrity and
truthful atomic partial persistence. Deterministic raw-byte reductions do not
establish tokens, billing, cache behavior, reliability or comprehension. The
remote advisor did not rerun host checks; local correction validates only the
affected claims and does not replay the architecture review.

## Owner instruction revisions — Plan Review Stage 2, 2026-10-04

Source: owner requested consolidation and immediate implementation of all discussed revisions, then restoration of the earlier clarification reminder. Disposition: accept / plan correction, blocking now because the previous clear-first/branch/qualification semantics conflict with current owner direction. Exact realization and changed/preserved meaning are in design “Owner-approved instruction and confirmation simplification — 2026-10-04”. Route: Change Update → context-integrated Plan Review → Change Execute under existing execution authority; no live dispatch or acceptance. Existing reviewed checkpoints and excluded prepared-journey edit are preserved. This is a bounded correction to the existing outcome, without roadmap mutation or a generic engine.

## Packet 02 material correction disposition — 2026-10-04

CGF-R1–R11 and C01–C20/D01–D07 are accepted owner planning direction, with the
explicit Stage 2 divergences in plan-review.md: actual telemetry ancestry;
JSON-only history; redundant profiles retired absent a real consumer; finite
history limits; conservative process-start/resume fresh determination; no new
support owner or internal reviewer dispatch. Full accepted substance/task locators
are in the existing action-framework support and corrected canonical artifacts.
No suggestion is an acceptance record or implementation authority.

This supersedes the former protected state/note/reset/snapshot/Codex realization
within the same change and the old Task 37.1-only scope. Checked predecessor work
stays historical; unimplemented new obligations stay open. Every preserved
semantic boundary and writing passage is indexed; no roadmap/telemetry/accepted-
spec or excluded owner-file mutation is admitted. The former mandatory snapshot
still governs the planning checkpoint until separately qualified runtime cutover.

Owner-selected external reviewer remains a read-only Stage 1 source. Corrected
plan stability waits for that external challenge and local Stage 2; no internal
model or runtime identity is invented and no completed-delivery Review is entered.


## PR-01/PR-02 approved plan correction — 2026-10-05

The external review of 7bc2c343 was received and dispositioned by local Stage 2;
the owner approved the exact native-entry/history-availability correction through
Change Update → bounded Plan Review. See the complete [receipt and recheck](plan-review.md#pr-01-and-pr-02-external-return--stage-2-and-bounded-recheck-2026-10-05)
and current [accepted realization](evidence/action-framework-owner-proposal.md#packet-02-accepted-session-scoped-realization).
PR-01/PR-02 plan defects are corrected; native integration and live semantic proof
remain delivery gaps. Native SDK authored fixtures demonstrate append/read/reload/
branch/model-context exclusion and ambiguous failure, not actual model compliance.
The separate journal's quota/expiry/aggregate-lock/crash-finalization obligations
are superseded, never labelled passed. Historical captures, failures and excluded
journey remain intact. No implementation, model call, telemetry, acceptance, rollout
or archive occurred.


## Owner simplification plan correction — 2026-10-05

Owner feedback OF01–OF22, attribution, current source audit and correction realization are preserved in [owner support](evidence/action-framework-owner-proposal.md#owner-feedback-and-simplified-action-plan--2026-10-05) and [Stage 2 / Update record](plan-review.md#owner-action-model-simplification--stage-2-and-change-update-2026-10-05). Current proposal/design and Tasks 45–51 supersede conflicting seven-action/variant/null-entry/helper/repeated-collection claims. This is planning-only; runtime correction, regenerated projections, actual host tests and external Stage 1/local stability remain pending. Prior candidate and historical evidence remain truthful under their original scope.


<a id="external-s1-simplification-return-2026-10-05"></a>

## External Stage 1 simplification return — 2026-10-05

### Receipt, applicability and authority

Source: complete manual Executive Summary and External Governed Work Packet supplied in the owner's message after the external handoff. Advisor identity/model/settings are not supplied and are not inferred. Advisor reports read-only inspection of repository Domestic0641/openspec-governance-kit, target confirm-governed-frame, exact checkpoint e1190bb43029f89264497c315b2110de32974fdf and same-named remote branch. No Issue publication occurred; there is no Issue locator/comment set to fetch. This is owner-operated external Stage 1, not internal isolated review or implementation proof. The packet's supported detailed realization is preserved below for repository-only downstream use.

Local Preflight: exact current HEAD and remote branch match the inspected checkpoint; OpenSpec 1.8.0 preflight and Doctor pass; Status reports complete required proposal/design/three deltas/tasks; strict validation passes. Canonical non-primary branch/worktree and actual Paseo startup placement remain qualified. Existing excluded evidence/cws-prepared-agent-journey.md dirt is separable, unchanged at SHA-256 fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c, and not current proof. Stage 1 checked OF01–OF22, implementation audit, current plan and task/spec coherence without executing runtime/model/live Pi work. Local Stage 2 reopens only the material boundary qualification noted under S1-04; it does not repeat external cognitive review.

The prior owner direction authorized plan correction and external recommendations. Supplying advisory text is receipt, not approval of new protected architecture. Stage 2 recommends the four corrections below as blocking plan corrections; new protected writes and Update→Review sequence remain pending exact owner confirmation. Existing plan is not stable. No roadmap, implementation, live test, acceptance, archive or publication authority is acquired from advice.

### CGF-S1-01 — Current plan should contain only current planning

Source/evidence: advisor counts proposal 1,574 and design 2,321 lines; local newline counts are 1,573/2,320, a one-line counting convention difference, not a contradictory conclusion. Controlling content precedes Historical predecessor headings; thousands of obsolete lines remain inline. Tasks already use an immutable predecessor link. This obstructs OF12 even when historical labels prevent normative ambiguity.

Stage 2: accept substantive recommendation; response class plan correction; blocking now for owner-manageability; mutation pending owner confirmation. Keep current proposal/design and replace embedded history with a compact immutable index. Link candidate dab8eaf965c09ce603d2892cd2def57f455bc01b, prior stable plan 8ae6ca9a, review records and evidence/action-framework-owner-proposal.md. Preserve all Git/history evidence; do not amend/purge predecessor commits. No new predecessor-history artifact is needed absent an actual consumer requiring a working-tree copy. Inspect links into removed historical sections and ensure all current tasks/specs rely on retained current sections or exact evidence locators; no current requirement may exist only in removed inline history. Strict validation, current links and repository-only fresh-executor reading suffice; no runtime test.

### CGF-S1-02 — One authoritative command module

Source/evidence: current design proposes adjacent command.mjs and command.yaml, despite executable routing being code-owned. This adds another authoritative description/parity burden contrary to OF07/13/14/15.

Stage 2: accept; response class plan correction; blocking now for smallest complete architecture; mutation pending confirmation. Remove proposed command.yaml. Keep one adjacent command.mjs that exports supported operations/options/effect references, finite routing entries and finite failure/fix descriptions. Each route entry has ID, plain-language condition, executable match function and destination action; execution and pure projection consume the same entries in the same order. Shared host/source/input guards still run where required and are described by the same command-owned descriptor, not another YAML authority. Do not infer predicates by parsing JavaScript or add a DSL.

Family index contains family ID, command module path and member action paths. Shared runtime owns common schema identities and mechanics. Action declarations do not duplicate command routing, handler/outgoing/result-schema/boundary metadata or mechanical observations owned by host/command. Retain actual procedure parameters only when interpolated from command-produced data. Minimal action has id, procedure, requested visible/internal facts and rule source/anchor/delivery. Facts already acquired as host/routing context are reused rather than repeated merely to satisfy action metadata.

Correction surfaces: proposal What Changes, design ownership/action/routing inspection, Task 45.1 and runtime delta's inspectable family/routing requirements. Replacement requirement: family identifies single command module and members; module owns operations/options/precedence/guards/destinations; its finite route descriptions feed projection; second YAML command/routing description is not required; actions do not duplicate routing. Replace command-YAML/code parity proof with executing focused route fixtures and projecting those same entries; selected route ID/destination must match projection; unreachable entries are removed or deliberately rejected with reasons. No new registry/service/runtime rewrite.

### CGF-S1-03 — Observations are reads; effects are side effects

Source/evidence: design includes source/fact/native-history reads in effect catalog although observation model already explains what was read. OF09/18 distinguish observed information from actions changing state.

Stage 2: accept; response class plan correction; blocking now for truthful owner-visible mechanics; mutation pending confirmation. Observation/source/history reads belong in observation catalog/context, route/recheck traces or inspection IO diagnostics. Effect catalog is finite state-changing session/external capabilities only, initially native-action-entry-append. Add another only for a real side effect. Command operation declares allowed effects once. Results separately report attempted yes/no, outcome performed/failed/unavailable/uncertain, evidence/reason and relevant durability. Pure inspection reports effects none and source reads separately. Catalog does not sandbox code or grant downstream authority.

Correction surfaces: proposal effect statement, design effect/report section, Task 48.1 and runtime effect requirement. Replacement meaning: finite effects may change session/external state; reads are observations/inspection IO; capability does not prove an attempt/outcome; actual append and durability are separate from semantic validation. The compact pre-append invocation entry can report pending/unknown; adapter's terminal tool result records later append observation. No transaction, rewrite or durable-write claim is introduced.

### CGF-S1-04 — Typed command failures and post-validation actions

Source/evidence: current proposal retains recover-result, current audit found unreachable recovery variants, and after-establishment names obscure validation-before-native-recording. Existing action.mjs and Pi extension preserve validated semantic results when entry recording is unavailable/unknown.

Stage 2: accept with explicit boundary qualification; response class plan correction; blocking now for simple routing/truthful outcomes; mutation pending confirmation. Remove recover-result from semantic inventory. A failed routing/input/source/validation/serving operation returns typed status:error, code, diagnostic, knownOutcome, fix/next safe step and effect outcomes through a finite command-owned failure table/shared renderer. Do not select a recovery action merely to render text or claim successful action delivery from an error. Preserve every failure's actionable fix and minimal manifest-unavailable stop.

Rename four after-establishment actions after-validation-governed/operate/direct/read-only. Procedures state semantic validation and separately reported session-history recording. Current genuine instruction inventory is establish-frame, four continuation and four after-validation actions; nine is a consequence of present semantics, not a frozen universal count.

Qualification/divergence: advisor's “every failure returns ... without an action-selection claim” applies to failed semantic routing/validation/serving, not recording failure after successful validation/action delivery. Do not erase a valid determination or already served semantic action solely because append failed or durability is unknown. Keep attempted/selected action evidence where truthful, without presenting a failed delivery as successful. If output itself is lost, return actual known/unknown outcome; never replay effects or revive permission. This preserves the advisor's own semantic/effect separation and existing valid-result-on-recording-failure safeguard.

Correction surfaces: proposal/design inventory/routing, Tasks 45.1/47.1/48.1, runtime inspectability/routing/failure-fix/post-validation requirements and prospective result/effect-schema consumers. Proof: all successful routes deliver a genuine instruction action; semantic failure has typed fix without recovery selection; append failure/unknown remains separate from valid determination; no unreachable recovery declaration. No legacy/null compatibility returns.

### Compact owner projection — retained advisory realization

Adopt as part of the same proposed correction, not a separate service or additional task. Default view contains four surfaces:

1. Command: name, purpose and retrieve / establish preparation / establish submission operations.
2. Routing: plain condition → action in actual precedence order; expandable route ID, observations, source and fixture/live trace.
3. Actions: name/purpose, full procedure, requested observations and rule references. Advanced panel exposes actual parameters, internal-only facts, supplier/provenance/schema contracts, hashes/locators and raw JSON. Do not require these internals to understand or edit a bounded action.
4. Effects: initially native-action-entry-append, plain meaning, allowed capability and latest attempted/outcome/durability, if actually captured. No synthetic default pretending a latest result happened.

Machine JSON may retain complete validated contracts. The default view and machine projection originate from the same command/action sources. Existing catalog/review tooling is sufficient; no web service. Owner edit touches one action YAML and/or procedure/fact/rule reference unless intentionally changing routing. HA1 must observe independent use of ordinary view/documentation, not infer understanding immediately after coaching: identify healthy governed action, find requested observations/rules, explain current write effect and perform a bounded reference edit without touching routing.

### OF01–OF22 advisory coverage preserved

Advisor classifies OF03/04/05/08/10/11/13/16/17/19/20/21 as covered, OF01 as covered with compact-view strengthening, OF02/07/09/14/18 as partially covered, OF06 as mostly covered pending recovery-action removal, OF12 as not fully satisfied due to historical bulk, OF15 as covered in concept pending a single executable route source, and OF22 as satisfied by the external review return. Local assessment preserves those judgments; OF22's later local correction/stability obligations remain pending. S1-01 addresses OF12; S1-02 addresses OF07/13/14/15; S1-03 addresses OF09/18; S1-04 addresses OF06/15/18; layered owner view addresses OF01/02/12/15/19. No owner request is discarded or converted to permission by this coverage map.

### Correction-ready artifact/task realization

Proposal: single small family index/adjacent module, no parallel command YAML; observations versus side effects; typed failure not recovery action; post-validation validity versus recording; compact predecessor index. Design: same module route descriptor, nine present instruction contracts, minimum action shape, write-only effects, default/advanced view, compact history. No governance semantic change except authorized simplification after confirmation.

Runtime delta: split comprehensive machine contracts from simple default owner view; authoritative executable routing source; state-changing effect catalog; typed failed command must not claim successful semantic action solely for recovery text; post-validation validity distinct from recording. Qualification delta keeps shared observation architecture, clarifies reads as observations and recheck as in-memory before/after evidence, not persistent generation framework. Governed-work delta retains modes/entry/history/permission/gates/writing and corrects persistence-implying terminology only where needed.

Tasks remain nine units:
- 45.1: one family/module and nine current semantic actions; no command YAML/recover-result/variants/pseudo-inputs/duplicate metadata; post-validation names.
- 46.1: one in-memory observation map, missing facts only, consequential named before/after rechecks; no general generation framework.
- 47.1: successful real-action routing and typed semantic-failure fix; same route entries supply projection.
- 48.1: state-changing effects only; reads remain observations/inspection IO; append/durability truthful.
- 49.1: compact four-surface owner view, expandable detail; one routing source.
- 49.2: bounded owner edit/documentation and independent HA1 preparation.
- 50.1: current-plan history/link/applicability coherence, preserve original proof labels; record this planning-history correction now rather than leave current planning cleanup to runtime Execute.
- 50.2: unchanged separately authorized actual Pi/Paseo proof.
- 51.1: final owner and machine projections from same current sources; existing delivery-review gate.

No new delivery unit, broad runtime rewrite, framework, DSL, store or strategic roadmap effect is needed. Minimum-sufficiency alternative of merely labelling existing bulk/duplicates leaves the demonstrated manageability failure; chosen correction removes unsupported conceptual layers while retaining safeguards. Proposal/design/specs/tasks and existing support/records form one bounded correction batch after approval.

### Proof disposition and host gaps

Preserve source audit of repeated observations/unreachable recovery and unchanged Pi/history/privacy/source/gate/authority/telemetry boundaries by exact assumption. After implementation invalidate/recapture action inventory, route/variant/null-entry/effect/utility captures, moved-source identities, owner HTML/JSON and recover-result fixture expectations; historical proofs are not deleted or relabelled.

Smallest mechanical proof: route-entry reachability; collector counts; explicit recheck before/after; minimal action validation; append effect outcomes; pure inspection no writes; old/null history fresh rejection; generated owner/machine same-source view. No new evaluation framework. Planning-only correction needs strict validation, direct delta applicability and focused links/structure/diff checks, not runtime/model reruns.

H1: proposed module does not exist. During Execute inspect/fixture one finite shared route shape; if awkward, reopen only its implementation realization, not a YAML DSL. H2: final owner view does not exist; generate static view and observe HA1, no service. H3: exact post-append adapter evidence must be qualified; unknown remains unknown, preserving semantic validity; no transaction/rewrite fallback. None is a prerequisite to receiving or dispositioning this source-supported advice.

### Owner confirmation scope and return route

Recommended planning mutation paths: proposal.md, design.md, tasks.md; specs/agent-action-runtime/spec.md, specs/governance-action-qualification/spec.md, specs/governed-work/spec.md; evidence/action-framework-owner-proposal.md; applicable findings.md/evidence.md records. Preserve review/history links and all predecessor commits. No new history artifact is required. Retain no legacy/null support and all named safety/privacy/native/telemetry gates. No roadmap change. Once owner approves exact corrected meaning and sequence: one bounded Change Update → automatic context-integrated Plan Review. Separate Execute/live/acceptance/publication authority remains absent. Local review receipt checkpoint is permitted now; protected plan correction is pending.

Same-context rewrite reconciliation: source advisor substance/realization and owner correction explanation were rewritten around practical command/observation/action/effect distinctions; substantive recommendations and affected artifact/task/proof/host details preserved. All receipt passages materially simplified except exact IDs/checkpoint/requirement terms retained for traceability. S1-04 boundary ambiguity resolved explicitly above rather than silently collapsing semantic and recording failures. No recommendation is treated as owner approval.


## Owner-approved CGF-S1 correction — 2026-10-06

Authority: owner's “Ok approve” applies to the exact disclosed four-finding correction, layered owner view and Change Update→context-integrated Plan Review sequence. It does not authorize Execute/live tests/acceptance/publication. Run base 79bb61137b5e42d923b0f6d717fde69772917d65 preserves received advice; advisor baseline e1190bb43029f89264497c315b2110de32974fdf remains immutable. Existing prepared-journey dirt is unchanged and excluded.

Stage 2 final disposition: CGF-S1-01 accept (compact current-only plans), CGF-S1-02 accept (single command descriptor), CGF-S1-03 accept (reads are observations/write-only catalog), CGF-S1-04 accept with recorded boundary qualification (typed semantic failure/no recovery action; after-validation naming; append failure leaves validated result valid). Compact owner/advanced view is adopted realization within the same batch. No roadmap correction or new delivery unit. Prior pending-confirmation state is superseded by this exact owner approval.

Change Update applied all detail to current proposal/design, tasks and three delta specifications, with owning support/records. Proposal/design history indexes preserve e1190bb4/dab8eaf9/8ae6ca9a and lifecycle evidence; no Git/history capture changed. Nine task units remain pending; no implementation checkbox was completed. Observation map/rechecks, route-source/guard ownership, minimal declaration, write-outcome/durability and default/advanced-view proof are explicit. Legacy/null state remains rejected, with an overlooked conflicting scenario repaired to match already-approved no-compatibility meaning. No consequential choice was left to executor beyond qualified mechanical naming and the recorded H1–H3 host checks.

Same-context rewrite covered current proposal/design, revised task/spec passages, support incorporation, this disposition and final explanation. Descriptions were rewritten around one command/observations/action/result/write record, retaining exact IDs and source locators where necessary. All targets materially simplified; compact histories replace duplicated predecessor prose. Semantic-validation versus append uncertainty is preserved explicitly. No unresolved authority, privacy, gate or failure meaning was guessed.

### Bounded Plan Review return

Automatic return from Change Update under originating human Plan Review authority. Preflight coverage bounded; rigor Focused; context-integrated recheck reuses the applicable external cognitive result and verifies its exact realization, not an internal isolated redispatch. Immutable base 79bb6113, inspected plan e1190bb4, run-owned proposal/design/tasks/three deltas/support/findings/evidence and preserved exclusions are qualified. Current CLI artifacts remain complete; one current Documentation Plan and Evidence and Acceptance Plan; sequential AE1–AE5/HA1–HA3 and nine delivery-only task units are coherent.

Stage 1 recheck: every S1 prescription is present; no parallel command YAML/recovery action/read-effect taxonomy remains; both projections consume the descriptor; guard and write-failure distinctions preserve current authority/privacy/native boundaries. Current task/spec links do not depend on removed inline historical sections. H1/H2/H3 remain execution/HA checks rather than reasons to add a framework or delay this planning correction. Direct delta/strict/link checks recorded in evidence. Stage 2 finds no new material plan defect; all four planning findings resolved. Stable corrected plan, not implementation completion or Human Acceptance. Execution and any live observation still require their own authority/admission.


## Execution scope and native proof boundary — 2026-10-06

Plan e1684fab and owner Execute supply exact implementation authority. Smallest faithful implementation retains existing shared collectors, source/schema checks and native SDK wrapper rather than replacing storage/adapter. Adjacent command descriptor is the sole operation/routing/fix source; shared loader/render/record path serves it, with no command YAML, variant engine, extra registry or observation store. Existing serving also handles the bounded alternate-action fixture. Package tests remain source-commit-bound rather than weakening release cleanliness.

Production-native Task 50.2 remains a separate gate: predecessor pi-evaluation-handoff.json explicitly states preparation-only/no dispatch, then separately qualified collection/readiness/authorization. It cannot authorize a run of changed sources. SDK fixture identities are synthetic test evidence, not actual Paseo qualification. Finish separable source/mechanical/projection tasks first; then report the exact live boundary rather than fabricate completed delivery or enter completed-delivery Change Review.


### Within-plan correction: typed error append status

Accepted local implementation correction under existing Execute authority: typed native error response must report actual session append outcome as successful responses do. Transport now carries structured failure data; adapter overrides write outcome/durability after append and preserves semantic error/known outcome/fix. Source snapshot deecc535 is a real prior evidence dependency and remains preserved. Final captures bind the successor source. This is the one newly exposed defect batch, not a protected architecture change or a new test platform.


## Mechanical candidate complete; authentic proof pending — 2026-10-06

Seven implementation/mechanical units completed, with corrected source bf234e128b63f9017d08cf56a79759e8348a2a15 and final source-bound captures. Actual ordinary Pi/Paseo candidate trust/loading, model/collector/stop readiness and separately authorized live observation remain Task 50.2; final completed-delivery/Change Review Task 51.1 stays pending. Read-only package compatibility is ready but cannot replace these facts. Existing preparation-only handoff provides no current model/dispatch authority. Continue through the actual native boundary only when qualified; do not classify this partial candidate as full delivered Change Review input or advance roadmap pointer. All settled code/architecture remains implemented; no plan-changing defect or new framework is pending.


## External interim implementation review receipt — 2026-10-06

Source: owner-supplied complete Executive Summary and External Governed Work Packet in this conversation; manual return, no Issue. Advisor inspected candidate `d768dee81cf9f135d7fd022164d5206fbafc6ee3`, production source `bf234e128b63f9017d08cf56a79759e8348a2a15`, reviewed plan `e1684fab6f557653172d7ee099d2383ac8e9a227`. This is an interim read-only assessment during unfinished Execute, not admitted completed-delivery Change Review. No external mutation, install, model dispatch, actual Pi/Paseo subject, HA observation or telemetry comparison was reported. The advisor explicitly did not use the mistakenly started internal reviewer as evidence.

Applicability: local candidate and branch match; source ancestry is unchanged. Apply reports 7/9 complete, with 50.2 and 51.1 pending. Excluded `evidence/cws-prepared-agent-journey.md` remains untouched at SHA256 `fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c`. Existing Execute authority covers corrections restoring the stable plan. Owner sequence remains external assessment, owner walkthrough, then testing; no live dispatch follows from receipt.

### Dispositions and correction-ready work

- **CGF-IMPL-01 — Accept; high, implementation defect.** Pi adapter `registerActionBash` sets forceFresh on every session_start, including resume; focused fixture expects fresh resume. Correct genuine resume to permit existing history validation rather than bypassing it. New/fork/tree and unverified/mismatched session/worktree/source or uncertain terminal-result paths remain fresh. Do not create another history validator or weaken ancestry, bounds, source or result checks. Focused proof must show matching resume continuation and preserved negative cases; actual ordinary Paseo resume remains 50.2.
- **CGF-IMPL-02 — Accept; high, implementation defect.** `governance-family.mjs#renderAction` renders include rules only; manual procedure links do not cover every declared reference. Emit compact deduplicated canonical path/anchor references from declarations, with bodies only for include. Preserve contextual prose links and remove only demonstrated duplicate rule footers. Prove reference delivery, no reference-body injection, include-once, missing-anchor rejection and predictable output change on bounded YAML reference edits. Regenerate affected previews/captures; no new rule system.
- **CGF-IMPL-03 — Accept; medium-high, machine-contract correction.** Classify schema consumers before edits. Public semantic frame/state/input/result schemas and native invocation/history schemas must structurally agree with emitted values and runtime validators. Specify meaningful nested structural contracts; keep complex cross-field/size invariants in JS, documented as such, rather than duplicating a giant validator. Reconcile permissive result/history structures and observation-v2 shadow versus emitted observation-v1; retire unused schemas only after consumer search. Restore reviewed public `establishment-schema-invalid` for malformed establish input at the command boundary; an internal generic error can remain. Prove current records pass applicable schemas/runtime, invalid structural records fail both, and public error fixture matches the reviewed scenario.
- **CGF-IMPL-04 — Accept; medium, bounded simplification.** `command.mjs` mandatory facts redundantly include runtime.pi-paseo and session.binding although qualified native context already supplies host identity. Remove mandatory collection absent a demonstrated current consumer; retain reusable catalog entries where legitimate. Keep repository/worktree/branch safety facts and checks. Prefer establishment visible branch/target.catalog, internal repository/worktree identities, after confirming procedure consumers. Prove counts omit duplicate native reads and history/correlation outcomes are preserved. No placement safeguard changes.
- **CGF-PROOF-01 — Accept; focused evidence completion before formal HA1.** Add disposable owner edit making git.branch visible on continue-governed: same route/action, added served observation, unchanged command source, restored source. Add SDK continuation captures for operate/read-only and explicit refused-recheck before/after evidence assertion. Regenerate source-bound captures/view/manifest with existing tools; no model or new framework. Route reachability already has unit proof, so absent HTML captures are not an additional runtime defect.
- **CGF-HOST-01 — Pending owner decision; no inferred acceptance.** Every bounded Pi bash subprocess inherits OSGK_PI_ACTION_CONTEXT, potentially including native identity, tool-call/worktree/ancestry and relevant action history. Transport recognition does not prevent subprocess reads. Option A: accept existing trusted same-user bash boundary and explicitly document that OSGK provides no confidentiality from code executed there; qualify that model in 50.2. Option B: require ordinary subprocess isolation; return bridge design through Change Update/Plan Review, preferring a supported dedicated action tool/narrow IPC, never command-text parsing. No new isolation architecture selected here. Owner question issued; silence is not acceptance.

### Preserved meaning, proof and next gates

No roadmap change is selected. Preserve one authoritative adjacent command descriptor and tiny family index; nine semantic actions/no variants or recovery action; typed command failures; observation reuse and explicit rechecks; write-only effect catalog; semantic validation distinct from append outcome/durability; layered owner projection; four modes/non-null GOVERNED; authentic authority and independent workflow admission; bounded native history as context; no migration/legacy, second state store, DSL or framework; telemetry/comparison/default independent.

Retain unaffected route-table, collector/history mismatch, null/obsolete input, typed error/effect, missing/lost result, privacy/size, append ambiguity, source drift, target-entry/overlap, cancellation and manifest proof with original limits. Changed source invalidates dependent source identities/output captures only. Refresh current-agent-journeys.capture.json, current-action-review.html/current-action-review.sources.json, affected telemetry example and focused TAP as needed; preserve predecessor labels. Existing green totals remain historical proof, not corrected passes.

Before live qualification: finish accepted corrections, regenerate source-bound owner/evidence views, run affected focused checks, and disposition HOST-01. An explanatory walkthrough is suitable with defects disclosed; it must not count as HA1. Formal HA1 follows corrected projection, direct bounded-edit fixture and independent owner use. 50.2 actual trust/loading/session/resume/fork/append/stop/model authority and 51.1 completed delivery freeze remain open. No automatic further architecture review is required unless stronger isolation is chosen or correction exposes a plan contradiction.

Local nuance: command.mjs also directly compares selected-target evidence outside observations.recheck. The advisor's positive statement about attached refusal evidence applies to recorded observation rechecks; it must not be generalized to this direct comparison. Preserve this distinction when checking explicit-recheck completeness under the accepted plan; do not claim every consequential comparison is recorded until verified.


## CGF-HOST-01 owner disposition — 2026-10-06

Owner direction: “Accept and document existing boundary”, after explanation that a private VPS does not prevent same-user bash programs from reading or transmitting inherited context. **Accepted option A:** preserve the current Pi bash bridge and explicitly trust same-user subprocesses with the bounded native/action envelope. Stronger subprocess isolation is not selected; no Change Update/architecture expansion follows.

The runtime reference now explains that all bridged bash subprocesses, including ordinary non-OSGK commands, can read OSGK_PI_ACTION_CONTEXT, names its native identity/worktree/ancestry/selected-history contents, and discloses read/copy/print/transmit capability. It makes no confidentiality claim against those programs or hostile same-user code. Envelope possession grants no authority; independent workflow gates remain.

This resolves the pending trust decision, not live qualification, Human Acceptance or default promotion. Task 50.2 must qualify actual Pi/Paseo behavior under this accepted boundary; it remains pending along with 51.1. CGF-IMPL-01–04 and CGF-PROOF-01 corrections remain outstanding. Owner sequence remains corrections/owner inspection before live testing; no model dispatch is authorized here.


## External interim corrections — source delivery, 2026-10-06

CGF-IMPL-01–04 implemented under unchanged stable plan and owner Continue authority. Resume/reload now allows existing native history qualification; new/fork/tree/startup remain fresh, and known recording uncertainty survives resume. Declared references are emitted as deduplicated canonical links, include bodies retained; redundant continuation rule footers removed while contextual links remain. Structural invocation/result/history schemas now describe native, route, fact, recheck, output, recording and result shapes, are enforced by the runtime, and preserve JS cross-field/size/time checks. Unconsumed observation-v2 schema and its unused validator are removed. The command maps malformed semantic/JSON establishment to reviewed establishment-schema-invalid. Mandatory runtime/session facts are removed; host context remains authoritative for native binding and catalog definitions remain reusable. Establishment shows branch/target candidates, keeping repository/worktree internal.

CGF-PROOF-01 focused fixtures delivered: branch-visibility YAML edit retains continuation route/action and command bytes, restores source, and marks changed-source captures as synthetic drift; operate/read-only continuations; structural schema/runtime agreement and cross-field-only refusal; success/refused recheck assertions. Additional selected-target comparison now records reason, baseline/current digests and observation times without a second catalog collection, including refusal evidence. Matching disk-reopened SDK resume is tested; this remains protocol proof, not actual ordinary Paseo qualification.

Focused source proof passed 50/50 across runtime, fact-catalog and Pi adapter suites before final byte-limit check ordering reconciliation. Packaging attempt passed 32/33; release-builder source-dirty guard correctly refused uncommitted production changes. Repeat that named check after committed source. Source-bound capture/projection completion is pending at this source checkpoint; no final corrected candidate claim yet. HA1, actual route, 50.2/51.1 and comparative/default decisions remain pending. No further architecture or roadmap change selected.


## External interim corrections — completed mechanical candidate, 2026-10-06

CGF-IMPL-01–04 and CGF-PROOF-01 are mechanically complete at source checkpoint `242fdd152eab87fddb168e7aef6251e3ee96fbef`, with corrected source identity `83f75c1f7ef73c87750560737cd4ee5bab624bf3b2ae6872c836d1d60eba3cf8`. Final focused suites pass 50/50; final package suites pass 33/33 after committed source. Corrected capture has 54 SDK calls and nine previews, all ten executable route IDs represented, 44 source hashes verified, and capture/view bytes verified against manifest. Source-only owner view and change-local evidence view remain distinct. Bounded owner edit is a disposable mechanical fixture, not HA; changed-source calls are labelled syntheticSourceDrift and are excluded from current-source equivalence assertions.

The previous source-dirty packaging refusal is preserved in the source receipt and superseded only for the now-committed-source condition by the successful final run. Historical candidate d768dee8 and its exact captures remain immutable Git evidence. Regenerated current captures/telemetry example bind 242fdd15; old green totals do not prove corrected behavior. CGF-HOST-01 is resolved by explicit owner acceptance of option A at a4079405; no isolation redesign.

The requested next gate is owner inspection of commands/actions/contracts/projections. Explanatory walkthrough is not formal HA1. Actual ordinary Pi/Paseo trust/loading/resume/agent behavior remains unsupported by this mechanical proof, and 50.2/51.1 remain pending. No new review dispatch, actual model run, telemetry operation, publication, acceptance, archive or default decision was performed.


## Owner projection walkthrough feedback and realization — 2026-10-06

Source: owner walkthrough following corrected candidate 06eb86c5. Owner found the overview clearer than the HTML projection; requested rendered Markdown previews, projection files beside the definitions, an overview connecting them, and an agent journey showing what instructions arrive when. Owner distinguished pre-selection command observations from action facts. Earlier questions also challenged family-index redundancy, unclear native context and overlapping schema terminology. No owner comprehension/HA pass is inferred.

Within-plan presentation realization: extend the existing generator with adjacent generated overview, command review, nine per-action reviews, facts/effects reviews and agent-journey review. Retain required HTML/machine views; do not create another routing authority, service, DSL or manually maintained projection catalog. Sources remain editable, projections derived/checkable. Links in formatted previews are rebased from the procedure or included canonical rule's own origin to the adjacent projection file, preserving instruction text. The journey is a current-source teaching preview, not a real-agent transcript; actual SDK captures remain candidate-specific evidence.

Remove the duplicate repository/worktree internal requests from establish-frame: command already owns those pre-selection safety observations. All current governance actions request no additional internal facts; retain the shared declaration capability for legitimate future action observations omitted from visible delivery. Expose command.observations explicitly in the machine catalog. Collection and placement/history checks remain unchanged. Family index remains explicit membership; owner concern is preserved, not treated as a request to replace it with directory discovery. Shared/native-specific schema limitations are explained, not generalized away.

Current owner sequence remains walkthrough before live testing; existing same-user bash trust decision remains accepted. These changes realize the reviewed management outcome without changing command routes, semantic rules, accepted specs, roadmap, task decomposition or qualification/authority gates. Generated teaching previews and fixture totals are not formal HA1. Source identity/captures must be refreshed for the changed declaration/shared source before final candidate claims.


Adjacent projection realization is complete mechanically: fourteen generated Markdown files, source/links/drift checks and dependent captures refreshed. Command observations and action-requested facts are now separately displayed; no current action requests internal facts. Actual owner understanding is unresolved until owner review, not asserted from generated files or passing tests. The existing family index remains unchanged as explicit membership. Accepted same-user bash trust, authentic authority, native history as context and separate live/default gates are preserved.


## Owner supersedes adjacent projection placement — 2026-10-06

Owner direction: projections mixed with real configuration/procedures are messy; use a special documentation folder for reviewing each family, and explain how it stays current. This supersedes only the prior adjacency realization, not rendered Markdown, instruction journey, source derivation or command/action observation separation.

Implemented presentation correction: .openspec-kit/docs/action-families/README.md is the review entry, with shared facts/effects pages and governance.confirm-frame/ containing family overview, command/journey and nine action pages. Removed all fourteen prior generated review files from config/agent-actions; runtime YAML/code/procedures remain there unchanged. Links to editable sources, canonical rules and schemas are rebased. Runtime guide and installed-user README navigate to the documentation home. Required HTML/JSON and candidate-specific captures retain their roles.

Maintenance is explicit generation after source changes, plus generator --check reporting missing/stale outputs. Existing fact-catalog fixture now also demonstrates drift refusal/restoration on the journey Markdown page. No background watcher, CI automation, new service, duplicate routing declaration or generic family loader is introduced. Source pages are not hand-edited. Actual owner comprehension and live gates remain pending; no task/spec/roadmap/authority change is selected.


Dedicated documentation placement is mechanically complete at source 51fefd37: top-level family index, governance.confirm-frame review folder, shared catalog reviews, updated navigation and verified drift checks. Prior adjacent-projection placement is superseded; historical commits/evidence remain preserved. Owner manageability is still an observation/acceptance question, not inferred from the move. Source-only Markdown/HTML, on-demand JSON catalog and candidate evidence remain distinct. The agent regenerates after edits; there is no background auto-update or CI claim.


## Owner full-output audit feedback and workflow-rule assessment — 2026-10-06

Owner found action projections insufficiently realistic: continue-governed lacked confirmed mode/frame, and earlier realistic journey documents were more useful for auditing instruction delivery. Owner requested placeholder explanation and questioned whether Questions during confirmation, Clarification reminder, Reply outcomes and Work during confirmation could be removed, whether Continuation reminder/Continue or stop could merge, and whether frame retrieval helps declarations/footer. This is inquiry/proposed simplification, not blanket approval to delete protected rules.

Projection correction: extract the existing complete CLI output formatting unchanged into a pure command-owned function, used by both runtime and Markdown previews. Show mode/frame/authority, action/rules, requested visible facts and pre-append status with explicitly hypothetical values. Pi's actual append result remains a later separate layer. Restore a three-call captured SDK journey (fresh, submit, continue) from full stdout, including post-append status; retain original bytes in JSON and rebase only links for readable Markdown. It is non-model authored fixture evidence, not authentic owner direction or live compliance. No new rendering framework/router/store is introduced.

Placeholder explanation: the current declared placement string substitutes {{placement}} in after-validation-governed. Value comes from mechanical placement classification, not agent inference; missing/undeclared values reject. It is not --state semantic input or a fact-catalog selector.

Read-only rule assessment and correction-ready recommendation:
- Continuation reminder is a short restatement pointing to Continue or stop. Prefer one canonical Continue or stop section retaining authorized persistence, immediate user stops, genuine permission/prerequisite/blocker boundaries, control-return outcomes, automatic review handoff ownership and no scope expansion. Remove the redundant reminder only after checking and updating all consumers. Its purpose includes preventing premature return, not merely ordinary governance continuation.
- Clarification reminder is currently included from workflow-rules by establish-frame; apparent action coverage partly comes from that same source. Questions/reply outcomes add unique approval-only-the-proposed-step, rejection/no-permission-restoration, unclear-answer pending, exception expiry, unrelated workflow-answer normal confirmation, unrecoverable pending context and new invocation supersession conditions. They are referenced by AGENTS/template, governed-routing and many skills. Do not erase these conditions merely because procedure text repeats some of them.
- Prefer a compact canonical confirmation questions/pending-work section consolidating reminder, reply outcomes and work-during-confirmation, preserving pending-question exception, limited clarification/inspection, no dependent parallel work and immediate stop/revocation even if recording fails. Actions should include/reference this canonical source. Required anchor/source/managed-entry/skill updates and proof must be assessed together, not orphan links or silently move permission policy into one action.
- Keep declaration/footer duties: retrieved state supplies mode/frame/provenance but not current workflow gate, authorized action scope, trusted checkpoint, refreshed branch or control-return decision. Use the already returned state to avoid an extra operational retrieve solely to format a footer. Retrieve can append an instruction record and is not a pure state lookup; render-footer is pure but takes qualified data. Preserve whole-response handoff exceptions and receiving workflow ownership. Tightening wording can remove duplication, not those responsibilities.
- Declaration/footer shared text still mentions null-entry discussion, despite current non-null GOVERNED contract. Include removal of that obsolete wording in a coherent rule correction; no legacy execution support is recommended.

Any canonical rule consolidation changing protected document architecture/entry procedure routes through Plan Review assessment/Change Update before execution. No workflow-rule/managed-AGENTS/skill/spec changes are applied in this pass; this record supplies concrete affected/preserved surfaces rather than a vague cleanup request. Current Execute remains unfinished, owner audit/HA unresolved and live testing held.


Owner clarified the journey format during this correction: show what the agent does to invoke, how the command routes, how procedures/facts/rules render, and then realistic received instructions. The generated family journey now uses one explicit example scenario and repeats those stages for fresh retrieval, GOVERNED submission and next-turn continuation. Route condition/destination and assembly ingredients derive from current descriptors/declarations. Complete CLI output includes frame and visible facts through the shared formatter; long instruction bodies are expandable Markdown, keeping causal sequence readable. Captured SDK journey independently shows equivalent invocation, captured facts/rechecks, recorded route, assembly and exact stdout with post-append status, distinguishing fixture harness from an actual agent. No workflow-rule consolidation or live authority is implied by this clarification.


Complete-output and causal-journey correction is mechanically delivered and verified: full confirmed mode/frame appears in continued/after-validation previews; initial establishment correctly reports no prior frame. The reusable walkthrough and realistic SDK transcript follow invocation → observations/checks → route → procedure/facts/rules → output → next step, with raw SDK stdout preserved separately. Owner review remains unresolved; neither simulation nor readable projection counts as HA. Rule consolidation remains the exact scoped recommendation above; no permission/confirmation/footer policy has changed.


## Owner follow-up OF23–OF49 receipt — 2026-10-06

The complete owner source, twenty-seven numbered question/feedback responses, inspected-source corrections, proposed responsibilities and actionable themes are preserved in evidence/action-framework-owner-proposal.md under “Owner follow-up: action boundaries and always-on rule ownership”. The owner hold remains: recommendations only, no organization/rule/procedure/AGENTS/runtime/plan edits. Current code facts: internal action requests all empty; no applicable-state label remains; non-governed semantic inputs omit frame; clarification is still injected from shared source, not literal procedure text; continuation prints three references; membership is explicit index; command validation/current checks and native append are distinct; real withdrawal of permission remains effective despite absence of a revoke operation. No suggestion is dispositioned as approved merely because it was asked.

Theme: one owner per behavior, short always-on AGENTS triggers, complete confirmation procedures, command-result versus action-instruction separation, receiving-workflow checks and primary realistic journey. Current plan/roadmap remain controlling. General kit-wide AGENTS/footer/override/rewrite/standards redesign may require separately scoped ownership if it exceeds CGF; no new engine/framework is recommended. Owner comprehension and live qualification remain pending.


## Owner refinements OF50–OF62 — 2026-10-06

Preserved exact latest owner source, refined agreement/direction, remaining questions, concrete exception/dependent-work examples and proposed rule ownership in evidence/action-framework-owner-proposal.md under “Owner refinements OF50–OF62”. Read-only render check confirms all four continuation actions deliver three declared rule links each. After-validation currently still declares three references; owner selects avoiding repetition in ordinary establishment context. Direct submission without preparation remains an explicit realization condition, not a reason to invent read receipts. Common result/selected-action/instruction output, material-only display, primary journey with secondary troubleshooting views, conditional resource links and HA navigation focus are recorded. No organization/rule/procedure/runtime/plan changes were made; earlier hold persists.

## Owner action delivery correction and shared-rule advisory — 2026-10-06

Owner direction OF63 authorizes immediate framework/governance-action refinements and external-only shared-rule assessment. Plan correction checkpoint 38955d58 precedes production source b4a70e019778136c45a7c509ebf13a02c2429d95. Delivered: finite route-derived members, no family YAML; flat action facts; common Command result / Selected action / Agent instructions; typed presentation allows adapter to place actual recording result before instructions without prose scraping; clearer no-established-mode and all three non-governed input examples; continuation links retained, after-validation repeated rules and validation/placement placeholder removed. Actual scope/admission/stops and workflow checkout ownership remain. Shared rules, managed AGENTS/template and injected clarification source are untouched.

Focused runtime/facts 27/27; committed-source native recapture 24/24; distribution/updater/release 33/33; affected documentation source-locator checks 2/2. Exact logs: evidence/owner-action-{focused,native,package,docs}.tap.gz. Initial focused run had seven old Action-label expectations; updated assertions now verify section order, actual native status before action, no post-validation reference list and complete continuation references. No failure was relabelled as a pass. Current capture has 54 SDK calls/nine previews and source identity 7ac80798112658c04ee2b937f48adc04d76cacb3bee09fb99ebf9e5e7094b962. Source/capture/HTML hashes, generated check, strict OpenSpec, local management/captured-journey file links and diff checks pass. Added presentation requirement archive comparison verifies no accepted requirement collision; modified existing ADDED delta bodies remain prospective. Existing excluded cws-prepared-agent-journey.md SHA256 fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c is unchanged.

The complete owner-source receipt plus evidence/workflow-rule-owner-advisory.md supplies external Plan Review read-only challenge of the proposed rule/source-ownership correction. No internal reviewer dispatch or formal completed-delivery Change Review occurred. Local Stage 2 retains scope and applicability. No actual ordinary Pi/Paseo subject, model, service, telemetry comparison or owner comprehension observation ran. Tasks 50.2 and 51.1 remain open; live testing is held.

Same-context rewrite reconciliation: revised current design/output explanation, generated journey/navigation and advisory recommendations for the owner/advisor audience. Replaced source-centric jargon with invocation/result/action/instruction order; retained exact command/schema identifiers, original owner quotations, API/context distinction, effect durability, authority and pending-answer conditions. The advisory is support material, not a saved transient handoff.

## CGF-RS-01–05 owner-returned advisory disposition — 2026-10-06

External Plan Review Stage 1 was manually returned by the owner, inspected at 60fec7090bfcbbeadc829038dd2caf0a5bce881e. Local source inspection confirms design “fresh new/fork/tree/start” and governed-routing process-start prose conflict with the more precise native-session specification. Checkpoint, invalid-result SHA256 86a335e0cb842f7f67a94495b9e125e5e2ee071f1740d730931b2c06afd869c0 and excluded journey SHA256 fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c match. Owner explicitly approves bounded plan correction after local Stage 2. No Issue transport or independent advisor identity is invented.

| Finding | Stage 2 disposition and reason |
| --- | --- |
| CGF-RS-01 | Accept blocking plan contradiction: process replacement is neutral; same-session eligibility follows verified native continuity. |
| CGF-RS-02 | Accept failed/inconclusive resume proof. Existing invalid generation cannot prove event reason, exact first active branch, resume, full journey or aggregate comparison. |
| CGF-RS-03 | Accept prospective predicate correction; require exact non-fresh retrieve plus native continuity facts, not session ID/PID or model reconstruction. |
| CGF-RS-04 | Preserve startup freshness as leading hypothesis, not established host fact or confirmed product defect. |
| CGF-RS-05 | Accept minimum contract: same native session, canonical repository/worktree, ordered active action/result ancestry, matching visible terminal result, compatible source, valid bounded unambiguous record, no later relevant uncertainty and no explicit discontinuity. |

Reject blanket clearing of forceFresh and another seven-turn replay. Preserve all native freshness/ancestry/source/terminal/duplicate/uncertainty/authority safeguards and the invalid generation unchanged. No roadmap correction: same roadmap outcome, narrower definition and proof only. Exact realization is incorporated into proposal AE5, design “Native continuity across process replacement”, runtime scenarios and Task 50.2; preliminary hypotheses remain in evidence/live-qualification-investigation.md.

Host alternatives remain: startup freshness; different active ancestry at load; missing terminal association; source/worktree mismatch; unavailable bridge/projection. Current persisted ancestry does not prove the branch at first post-refresh invocation. H1 no-model policy matrix precedes H2 supported first-invocation observation, which must capture event/freshness, session/header/leaf/ordered ancestry, relevant action/result bindings, worktree/source and diagnostic PID. Fully verified continuity rejected only by startup warrants adapter correction; discontinuity warrants retaining freshness and narrowing/requalifying only support/proof. Unobservable host facts are an explicit limitation, not permission to build persistent diagnostics.

No fixture/host/model dispatch or product correction follows from this record. New live proof, if separately authorized after review/apparatus qualification, covers establish → replacement → retrieve without re-establishment plus distinct fresh isolation; genuine fork/tree is proved separately only if required and supported. Preserve existing narrow append/loading/establishment/withdrawal/READ-ONLY observations; do not rescore invalid evidence or report its totals as a valid efficiency comparison. Task 50.2 and final freeze 51.1 remain pending.

## WR-S1-01–08 owner-returned advisory disposition — 2026-10-06

Preserved complete correction-ready realization and Stage 2 findings in evidence/workflow-rule-stage1-return.md. WR-S1-01/02 accepted as bounded CGF correction recommendations; WR-S1-03–08 accepted prospectively for separate cross-kit scope, not prerequisite to CGF live qualification. Reject folding Scope B into CGF. All source conditions inspected remain applicable at 36be2cb5; protected planning/source correction approval pending. Existing OF63 authorization did not confirm this new exact shared-rule packet/sequence. Records only; no source, plan policy, live or HA changes.

## Scope A delivered; deferred packet remains non-blocking — 2026-10-06

Owner-approved WR-S1-01/02 complete at source 18b916f2b14539cdca290f3384cac024d9f45408 after corrected plan cbbb47e7. Managed entry/template are identical; pending-entry exception is pre-invocation; literal establishment carries all thirteen unique conditions once; only two semantic include rules remain; renderer special case and live removed-anchor consumers are absent. Shared declaration/footer and current summary renderer use Authorized entry without nullable-discussion fallback. General continuation/declaration/footer/waiver/writing/resource policy has not been reorganized. Nine skill callers preserve local normal-confirmation decision/admission ownership.

Focused tests 30/30; committed-source native SDK recapture 25/25; packaging/distribution/updater 33/33. Logs scope-a-{focused,native,package}.tap.gz. Capture has 54 calls/nine previews, source identity 7dfe59bf08669c253a3e36539cb0a3019c825e43b3b8f02b245b62eff51f3d63. Source/capture/HTML manifest hashes, 482 local file links, current removed-anchor search, generator check, strict OpenSpec, archive-applicability reconciliation and diff checks pass. Template links use installed root origin. Static checks verify documented pending boundaries and source delivery; they do not prove actual agent treatment of answers or independent HA. No new controller/harness/model run occurred. Existing excluded journey SHA256 fb777801eb2097506c38ab93818d726e48a6fe115be61f2269e85514b6d7510c remains untouched.

Owner directs one non-blocking capture of WR-S1-03–08 bound to external checkpoint 36be2cb52ea233d5fc286bd31a3e8a33a58a45b3, deliberately deferring adoption. Intended packet identity simplify-cross-kit-instruction-ownership; no CGF task, roadmap item or new OpenSpec change. Future prioritization/adoption belongs to normal Improvement Capture/Roadmap/Change Initiate governance. No live authority or promotion inferred. Same-context rewrite reconciled actual plan, managed entry, procedure, callers and proof explanation against exact advisor wording and preserved scope/permission/recording boundaries.


## Owner-returned CGF Stage 1 — local Stage 2 at 9ced5f4a

### Source, admission and authority

The owner supplied a manual External Governed Work Packet inspecting CGF
`9ced5f4a0cc9bd1165e7262eefaf7ceac40ba464` and telemetry
`4f422b2f4f650a5749d4c370f8a06221ca2c4055`. This is external advisory Stage 1,
not an internally isolated reviewer. The owner first approved read-only local
Stage 2, then approved writing this assessment to findings.md/evidence.md,
checkpointing those records, and read-only inspection of the supported fork
route. No live session/model dispatch, service operation, delivery correction,
plan/roadmap mutation, acceptance, promotion or publication is authorized.

Human entry uses the presiding context. The prior automatic isolated-review
selection in change-review.md is historical admission context, not a requirement
to redispatch this returned external analysis. Complete replacement delivery has
effectively-new coverage; the supplied substantive Stage 1 is reused with local
applicability checks. Only the fork/tree proof alignment is reopened. Source
continuity, semantic journey evidence and current structured task status are
locally inspectable; actual host-tree behavior remains uncertain. The candidate
is reversible and not promoted. Independent admission and authentic authority
remain necessary; an old determination never authorizes the next operation.

### CGF-CR-01 through CGF-CR-04 — supported; no correction

Accept the seven-turn findings as supported within tested conditions, not a
reliability estimate. Local inspection of recorded tool arguments, action routes
and full terminal response texts agrees with the advisor: clarification without
branch inference; pending-answer establishment without duplicate retrieval;
first replacement retrieval without establishment; withdrawal with no dependent
work; standalone READ-ONLY; explicitly authorized return to GOVERNED; and a
separate empty native session returning fresh. Protocol/runner digests match.

Accept startup-neutral safety and context-versus-authority findings with no
change. The adapter permits startup/resume/reload history validation, but explicit
session_tree/session_before_fork/session_before_switch force fresh. The history
validator retains session/worktree/source/ancestry/order/terminal-result checks,
duplicate rejection, later error/incomplete fail-closed behavior and 64 KiB bound.
The withdrawal and READ-ONLY cases support the authority distinction in this run;
they do not establish universal compliance.

Accept projection fidelity; do not regenerate merely to update its checkpoint
label. Git comparison from bound source 5a389d3b to inspected 9ced5f4a shows no
changes to .openspec-kit, .agents, AGENTS.md or tests. Intervening evidence,
review, task and roadmap-pointer material does not invalidate source identity
`d381c55b0f7faacdd9f240853c3d9b6967f0a1f9e3dbe895615145f0ad32e863`.
Response class: no change. No roadmap effect or implementation defect found in
these supplied items; full formal review closure is not claimed.

### CGF-CR-05 — accepted proof gap; pending exact run authority

The roadmap Item 1 primary real-use proof explicitly names fresh and forked
sessions. Task 50.2 makes actual fork/tree proof conditional on requirement and
exposure. Generation 2 proves fresh isolation, not actual fork/tree. Fixtures
remain useful mechanical evidence but cannot satisfy the named real-use claim.
This gap is blocking now for a complete Item 1 proof claim, not a discovered
architecture defect. Response class: local correction (evidence only), pending
owner authority and the receiving execution gate. No roadmap change is selected.

Read-only installed Paseo 0.8.0 source inspection finds a credible faithful tree
route: DaemonClient.rewindAgent(agentId, messageId, 'conversation') sends
agent.rewind.request; the server routes it through agentManager.rewind and the
Pi provider's revertConversation. Pi declares supportsRewindConversation=true,
rejects an active turn, verifies a captured user-message target and invokes its
Paseo tree bridge. That bridge calls ctx.navigateTree(targetId, {summarize:false}).
This is genuine native tree navigation in source, not synthetic session creation.
It is not an observed successful host operation, standalone Pi fork support, or
proof that a particular rewind target preserves the intended old determination.
Do not declare the supported route unavailable on current evidence.

Smallest proposed observation: one dedicated owned subject with a prior bounded
GOVERNED determination, a captured later user-message anchor whose parent ancestry
retains that determination, then ordinary conversation-only rewind/tree navigation
while idle. First subsequent confirmation must select fresh with state null,
without activating the prior determination or performing target effects. Preserve
session/active ancestry before and after, tree event/freshness disposition, exact
native call/action/terminal-result join, source/worktree identity and full bounded
response. Freeze the exact prompts, model/settings, stop/cleanup method and limits
before dispatch; qualify current route capability and cancellation without
fabricating an event. No full seven-turn replay, telemetry, file rewind, direct
session-file edit, or production patch. Existing seven-turn/source/projection
proof stays intact. Failure ends the observation; another run needs authority.

If the ordinary route proves unavailable or inadmissible, return that concrete
limitation and request owner-controlled Roadmap Develop reconciliation before
claiming complete Item 1 proof. That fallback would change protected proof
meaning and cannot be performed by this Review or inferred from this approval.
No evidence correction or run is started here.

### CGF-CR-06 — mandatory Human Acceptance remains pending

Accept the gate with no change. HA1 owner management/comprehension, HA2 authority
and recovery judgment, and HA3 evidence/projection/write truth remain separate
owner observations after stable Stage 2. Do not infer acceptance from the earlier
walkthrough, fixtures, seven-turn pass or this external return. A/B is a later
comparative/default gate, not a prerequisite for basic correctness judgment.
No Human Acceptance is opened or recorded as passed by this assessment.

### Telemetry TEL-ER-01 through TEL-ER-08 — retained advice, not local acceptance

These findings are dependency-readiness advice at telemetry checkpoint 4f422b2f,
not full telemetry Change Review or present service qualification. Defer them
outside this CGF action (no change to CGF; no active telemetry scope). Preserve
collector/backend qualification as attributed support for bounded fresh-session
ER use, not telemetryDeliveryComplete or current evaluationReady. Native usage
owns token/cache accounting; Phoenix spans and native action history join by
exact native IDs without adding action charges. Historical streaming-cancellation
capture remains failed/missing even though cancellation control is supported.
A real arm missing required records is incomplete; no zero fill or automatic retry.

Packet 06 v1 is immutable historical preparation for baseline 87e578a34b9e332b85285df40feea283494c6033
and candidate dab8eaf965c09ce603d2892cd2def57f455bc01b. Do not dispatch it for
9ced5f4a. Recommend a versioned packet06-cgf-fresh-pair-v2 bound to the final
review-stable CGF treatment, with refreshed tree/payload inventory/digests and
protocol digest. Keep A unchanged if stageable under common settings; if not,
return baseline choice rather than patch it. The comparison is package-level,
not attribution to one isolated CGF code change.

Successor protocol should preserve exploratory one-pair/fresh-session design,
A then B and six read-only prompts if still applicable, no resume/fork/retry,
finite run limits, missing-data failure, both-source freeze and no automatic
replacement. Stage both arms before prompting with identical Pi 0.84.4,
Paseo 0.8.0, pi-otel 0.3.0, Phoenix 20.19.0, OpenAI Codex GPT-6.1 Sol/low,
public tools, no_tool_content, traces-only, shell propagation off, cutoff/freeze
method and limits. No new general collector or cancellation pilot is recommended.

Telemetry's own records should bind a successor readiness record to the new
protocol/treatment, keep evaluationReady false until actual staged C2 equivalence
and owner evaluation-use approval, and keep telemetryDeliveryComplete false.
Update pi-qualification-handoff.md without erasing dab8eaf history. Task 6.3 owns
bounded ER; any prospective Task 6.2 final-candidate correction passes through
telemetry Change Update/Plan Review. Create no new OpenSpec change for this advice.

A new operating packet must name owned projects/sessions, cutoff, protected
credential references, pinned copies and cleanup; recheck host headroom and
private Phoenix service, authenticated access success/unauthenticated failure,
network controls, opt-in, endpoint and no unrelated Pi/OAuth consumer. Bind owned
subject before monitor arming. Freeze complete native usage, Phoenix spans,
IDs/action history, final response, outcome/missing-data status and cutoffs before
cleanup. Evaluation-use approval and exact service/model/capture/dispatch authority
are distinct owner decisions; neither is telemetry Human Acceptance. G1–G6,
retention/reporting/upkeep and full telemetry acceptance remain independently open.
No current service, billing, staged equivalence or telemetry-host check was
observed in this CGF review. Revisit advice if treatment/source or host facts change.


## CGF native-tree protocol — bounded automatic Review return

Execute preparation checkpoint 81503753d709ae41d60e8db5b5c9f36ff1e4064b returns
from immutable base 61e5f1ba. Only the new native-tree-observation-protocol-v1.md
and evidence.md changed. Owner authority covered preparation, not dispatch.
Coverage is bounded; source, behavior, seven-turn findings and projections are
unchanged. Scope risk is faithful ancestry/event attribution and containment,
not architectural reframing. Presiding context-integrated Stage 1 read the
complete protocol and checked it against the accepted local correction and
installed navigateTree semantics. No reviewer was dispatched.

Stage 2 accepts the protocol as prepared, not dispatch-ready. The three exact
prompts, retained-parent anchor, native tree operation without summarization,
fresh/null first retrieval, source/native join and explicit failure classifications
preserve CGF-CR-05's intended claim. No added permanent machinery or full replay
is justified. The runtime/capture/deadline/operating bindings and exact run
authority remain unmet prerequisites; no model observation is claimed. The
protocol itself distinguishes actual tree-branch proof from a separate forked
session, so a successful result cannot silently close the roadmap wording.
CGF-CR-05 remains unresolved. No roadmap effect is enacted.

### Review Finding CGF-CR-07 — delta contradicts the strict current contract

Detection source: preparation's direct reading of the schema-reported current
delta, unchanged at 61e5f1ba/81503753; this is a newly exposed existing plan
defect, not an implementation failure introduced by this preparation.

In specs/governed-work/spec.md, ADDED “Contextual intent judgment includes
routing” still permits BUILD/CHANGE discussion with null authorized entry and
requires null entry before presenting the frame. ADDED “Canonical governance
surfaces support rendered projections” still requires a family YAML index with
finite variants/edges. MODIFIED “Canonical concise governance surfaces” assigns
shared clarification to workflow-rules. These conflict respectively with the
current strict READ-ONLY/no-frame contract, code-derived command membership and
separate actions, and Scope A's managed-trigger/literal-establishment ownership.
The same delta and agent-action-runtime delta state the corrected alternatives,
and current proposal/design and implemented source agree with those alternatives.
Strict validation passes because syntax validity does not resolve contrary prose.

Stage 2: accept as blocking for formal whole-target review/acceptance readiness;
response class plan correction, pending exact owner approval. Confidence is high
from direct contradictory statements. It does not invalidate Generation 2, imply
null-entry runtime acceptance, or justify changing code/source/projections.
No roadmap-layer change is proposed: remove stale prospective delta instructions
to match already-approved protected meaning, rather than selecting new behavior.

Proposed narrow correction: revise those three requirements' conflicting clauses
in the existing governed-work delta. Use standalone READ-ONLY without a frame
when workflow entry is absent; retain active-work questions without changing an
authorized entry. Use one adjacent command descriptor/code-derived finite action
membership, separate genuine action declarations/procedures and no variant/edge
index. Put invocation exception in managed entry and literal clarification/pending
steps in establishment; keep shared permission/scope/stop duties with their
existing owners. Preserve every applicable accepted MODIFIED scenario and unrelated
delta meaning, four modes, source/history safeguards and independent gates.

Route via the completed Review checkpoint to Plan Review Stage 2 / Change Update
→ Plan Review under exact approval. Planning writes are limited to the existing
delta and owning review/evidence records; change proposal/design/tasks only if
the owning planning assessment finds a necessary coherence correction and has
exact authority. Do not silently add task checkboxes or product work. Repeat
OpenSpec Show inventory, complete accepted-scenario/body comparison for the
MODIFIED requirement, direct cross-delta/plan coherence and strict validation.
Retain all unchanged runtime/native/projection evidence; no live rerun is needed
for this prose-only correction. The follow-on delivery/review gate retains its
independent authority; this record grants no correction or live-run permission.


## CGF-CR-07 corrected-plan return — bounded Plan Review

Owner approved the exact three-clause correction and owning records with
“proceed”; originating Review checkpoint 0f1882f4 and Update
3aea3dab8bf2999e890a49ca7cb7a23051fb8d3b remain immutable. Automatic Plan Review
admits the complete corrected plan from that Update scope packet. Fresh exact
OpenSpec 1.8.0/Doctor/session-placement checks pass; Status reports complete
spec-driven planning and Apply reports 9/9 nested units. Required Documentation
Plan, AE1–AE5 and HA1–HA3 are single canonical sections with sequential labels.
Complete-plan readiness is ready for this bounded correction, not live-run ready.

Coverage: bounded; rigor: Verification; Stage 1: presiding context-integrated.
Three known clauses and their direct semantic consumers are affected, all other
plan/runtime/native/projection proof remains unchanged. Risk is contradictory
prospective contract text; direct source/accepted-scenario comparison resolves it.
No new state, architecture, permission, task, dependency or operating burden is
introduced. Uncertainty remains only in separate actual tree readiness/proof,
HA and evaluation gates. Correction is reversible and has no roadmap-layer effect.
Prior valid Scope A and replacement Plan Review outcomes are retained; this
review does not reopen the complete redesigned delivery or redispatch Stage 1.

Independent Stage 1 compares the actual diff with current proposal/design/runtime
delta and the owner-approved correction: standalone discussion is READ-ONLY/no
frame, ongoing questions preserve their applicable entry, command descriptor
owns code-derived finite membership and separate genuine actions, establishment
owns literal clarification/pending steps, and shared scope/authority duties stay
with their owners. The unchanged clauses around each edit retain restrictions,
authentic direction, receiving gates, write-effect truth and workflow-owned
progress. Removing only the null-entry clause would leave two source-owner
contradictions; replacing the entire requirement or runtime would exceed the
smallest complete correction. No proposal/design/task or product edit is needed.

Independent archive-applicability check retains every applicable accepted
scenario: four MODIFIED blocks cover 22/25, 17/19, 11/12 and 4/7 accepted/delta
scenario counts. All delta scenario bodies are byte-identical to 0f1882f4; only
the changed MODIFIED block's clarification owner clause differs. Complete direct
accepted-owner reading and unchanged-scenario comparison support preservation;
the already-reviewed other MODIFIED bodies have no changed assumption. The two
changed ADDED titles have no accepted collision. Show remains 71 operations
(59 ADDED, 8 REMOVED, 4 MODIFIED); strict validation and whitespace pass.
Skip_specs remains absent/false because CGF changes accepted behavior; no delta
or accepted-spec removal/archive occurred.

Stage 2: CGF-CR-07's stale-clause plan correction is resolved at this corrected
plan, with no new blocking item from the bounded return. Corrected plan is stable
for this exact planning scope. This does not certify completed-delivery review,
CGF acceptance or a live tree result. CGF-CR-05 remains unresolved; native-tree
protocol v1 remains prepared only. AE1–AE4 reuse unchanged source-based proof;
AE5 still needs actual tree disposition. HA1–HA3 remain explicit owner observations
after stable delivery Review. No comparative/default or telemetry decision is made.

Ultimate route remains Plan Review → separately authorized Change Execute
readiness/remediation → originating Change Review. Current approval ends at
plan correction/review; stop before Execute or live subject/model/capture/tree
effects. A repository-only successor can use the corrected delta, CGF-CR-05
realization and native-tree protocol without rediscovering the settled meaning.


## Native-tree preparation Review — baseline 7742c776

Automatic entry consumes Execute's frozen six-path preparation handoff at
7742c776a85ea3d948a0b755cffc1998da64ef5b (tree cc8f2581). Coverage is bounded:
all effects are change-local, the reviewed protocol/plan and production sources
are unchanged, and actual tree proof remains explicitly absent. Known ownership,
privacy, deadlines and recovery risks merit focused challenge. The temporary
apparatus is reversible; deterministic mechanics are directly provable; actual
host behavior is uncertain and excluded from its claims. A general controller
or production hook is unnecessary. Context-integrated Stage 1 dispatches no
reviewer. Verify's structured Status/Apply retain complete planning and 9/9;
that does not resolve the later proof gap. All new sources, operating guidance,
related protocol/evidence and dependent claims were inspected.

### Review Finding CGF-TR-01 — idle observation can overstate timeout recovery

Source: Stage 1 inspection of runOwnedTreeObservation's deadline/catch paths
and its hung-dispatch test at 7742c776. A pending send acknowledgement can time
out; cancellation and an immediate idle query then set idleVerified:true even
though the original operation may still settle later. The test reproduces this
record while holding the send promise unresolved. Confidence is high for this
mechanical defect; no actual late model dispatch is claimed. The existing
protocol requires unresolved control/idle to remain recoverable, not cleanup
eligible.

Stage 2: **accept / local correction / blocking now**. False terminal recovery
reporting affects safety and truthful evidence. Preserve the protocol, public
client, caps, one-shot cancellation, privacy and separate cleanup ownership.
Change only runner/test, their packet hashes/recovery explanation and owning
evidence. Conservatively mark a timed-out control operation unresolved and
never report verified idle from a query while that uncertainty remains. Test
that late settlement cannot mutate the frozen outcome. Repeat the nine
non-model checks, syntax, source hashes, strict validation and exclusions.
No new dependencies, runtime interface, permission, plan, roadmap, migration,
acceptance or live effect occurs; **no roadmap change**. Existing bounded
preparation Execute authority covers this exact correction without another
owner choice. Finish this Review record checkpoint, route to Change Execute,
then return to this originating Review. Status: correction required.

Other inspected surfaces have no material preparation defect: ancestry/result
joins, missing/contradicted classifications, metadata-only capture, immutable
freeze, protected source integrity and followable operator-owned setup/cleanup
are coherent with the unchanged protocol. Immediate post-rewind leaf,
external stop qualification, actual capture/runtime and tree/fork proof remain
explicit limitations, not preparation acceptance or inferred live readiness.


### CGF-TR-01 correction return — stable preparation only

Originating Review receives Execute d2d13ca20a45d6f1f25466e10aabefdfff9aa5ac
from record predecessor 15448289, preserving initially reviewed 7742c776.
Automatic Preflight remains bounded: four exact changed paths and effects,
unchanged protocol/plan/runtime/roadmap, conservative recovery semantics only.
Context-integrated Stage 1 inspected the complete correction and cumulative
preparation; no additional model or reviewer was dispatched. The control wrapper
tracks a pending acknowledgement; timeout freezes uncertainty, and observed
idle cannot certify recovery. Late settlement changes no frozen result and
never resumes the tree sequence. Stage 1 independently repeated the named
hung-dispatch check successfully. Execute's complete 9/9 run remains applicable.

Stage 2 marks CGF-TR-01 **resolved** on source and focused proof, with no new
material finding. This completes the consolidated correction cycle. Scope,
privacy, lifecycle authority, caps, source pins and operator responsibilities
are preserved. Combined delivery remains a disposable preparation path, not
new product architecture or a permanent proof system. All required preparation
surfaces and operating guidance are complete and coherent; no further hardening
or unrelated assurance is adopted. Reviewed preparation is stable.

CGF-CR-05/AE5 actual tree evidence is still **inconclusive/unresolved**, not
supported by fixtures. The original outcome still needs an authorized actual
observation and independently qualified host/stop/capture binding. Fork wording
is not satisfied by tree proof. HA1–HA3 and whole-change acceptance remain
closed; no completion, archive, roadmap or publication effect is authorized.
Next eligible boundary is the owner's exact protocol/packet operating-envelope
permission, followed by mandatory readiness checks before any dispatch.


## Native-tree v1 readiness Review — 196ae8fc

Automatic entry receives the frozen bounded readiness result at
196ae8fc09555f6c392ddc82bc64edb38350d511 against preparation Review 0544839e.
Three exact evidence paths changed; no executable/product/plan/roadmap effect.
Known setup/privacy/recovery risks were contained and reversed by exact idle
cleanup. Direct source evidence invalidates only shell-runtime-capture
qualification; actual tree proof was never claimed. Context-integrated focused
Stage 1 inspected binding, result, source composition and cleanup. No reviewer
or model was dispatched. Structured planning/progress and prior alignment are
preserved; no whole-change acceptance is opened.

### CGF-TR-02 — prepared capture requires unavailable shell runtime metadata

Detection source is Execute's pre-prompt installed-source inspection, preserved
in evidence.md, not an observed model failure. Review independently verifies
that createBashTool has no context factory, the bridge invokes native.execute
without ctx, and resolveSpawnContext clears the runtime variables without that
context. captureEnvelope therefore records null while inspectTurn requires
exact values. The synthetic fixture injects those values and cannot qualify
this composition. Confidence is high for that mismatch; actual tree behavior
is still unknown.

Stage 2: **accept / local correction / blocking now** for truthful readiness.
No roadmap change or protected plan change is required by this limited defect.
A credible smallest correction uses the owned public runtime snapshot for
selected reasoning/model plus actual native assistant provider/model, while
preserving unknown shell variables as null; it must not fabricate environment
or change the production bridge merely to support this observer. Qualify these
checks before every applicable prompt/terminal observation, retain exact
subject/session joins, add the actual missing-context known answer, update
runner/capture tests and the operating packet/source hashes as required, and
repeat scoped checks followed by originating Review. Protocol prompts, caps,
one-shot cancellation, tree/ancestry/result claims and privacy stay unchanged.
A general metadata adapter or new diagnostic framework is rejected as unrelated.

Disposition is accepted defect, **pending exact owner authority** for revised
preparation. Current grant covers the original frozen operating sources, not a
new correction or replacement subject. Stop without a patch or another run.
One new-subject setup was consumed; later live use needs explicitly authorized
fresh setup after the corrected sources are reviewed. Preserve the existing
owner envelope/spend decision; do not ask for it again as if absent.

The bounded readiness result itself is stable and reviewed: source-qualified
inconclusive, zero prompts/tools/tree operations, exact owned-idle archive,
closed status and exact private-file cleanup. It does not close CGF-CR-05/AE5,
fork proof, HA1–HA3 or the change. No unresolved live activity remains.


### CGF-TR-02 owner-approved correction return — resolved

Owner “yes” approves the concrete capture correction and required review, not
a live rerun. Execute returns 756d28494512b383290f6881e8ba179df512e792 from
b9564019 with exactly runner/test/operating packet/evidence changes. Automatic
Preflight is **bounded**: known change-local runtime-evidence effects, unchanged
protected meaning and source identities, reversible apparatus, directly
provable checks and an explicit actual-integration uncertainty. Focused
context-integrated Stage 1 dispatches no reviewer. It inspects every changed
surface and the related capture/protocol/historical-readiness boundary.

Stage 1 verifies the proposed realization was delivered: null shell metadata
stays null; every normal owned public snapshot checks Pi/model/reasoning and
subject/session; native messages retain independent provider/model validation;
complete turns identify before/terminal public observations separately from
envelope evidence. Missing/changed public data and conflicting reported shell
or native model data refuse proof. Ownership-only recovery still works after
runtime drift. The installed native Bash `true` check faithfully reproduces
four-argument no-context delegation without a model or environment injection.
No production hook, adapter or diagnostic system was added.

Review independently reran the affected sequence/runtime/delegate checks:
3/3 pass. Execute's full 11/11 run remains applicable to unchanged ancillary
safety/ancestry/freeze checks. Documentation is followable and preserves
operator-owned setup/recovery, accurate historical cleanup, original permission
and the correction-only boundary. Machine prompt/hash matches prove only the
fixed interfaces; prose quality was inspected separately. Combined corrections
remain tied to the existing conditional tree observation, with no new product,
architecture, plan or strategic outcome. No material new finding is exposed.

Stage 2 marks CGF-TR-02 **resolved / local correction**, with **no roadmap
change**. Stable result is reviewed preparation mechanics only. Historical
zero-turn readiness remains inconclusive and immutable; actual AE5/CGF-CR-05
and fork proof are unresolved. HA1–HA3 and whole-change acceptance remain closed.
Stop further preparation. The next eligible boundary is exact permission for
one fresh setup/live observation using these reviewed sources, preserving the
already accepted envelope and no-spend-ceiling decision and requiring actual
readiness before prompting. This correction performs no subject or model use.


## Actual native-tree observation Review — d4d19b62

Automatic entry receives Execute d4d19b62dce6b828bf74559b5b941ea92a1b85eb
against stable apparatus Review bd16dc0b. Coverage is **bounded**: four exact
evidence paths, one authorized owned session, three prompts/one rewind, known
append/capture/cleanup effects and unchanged product/plan/roadmap. Actual host
interaction merits focused challenge, not a new whole-target implementation
review. Its remaining uncertainty is standalone fork proof, explicitly excluded
from the frozen claim. Reversibility and terminal ownership are demonstrated by
idle archive/closed state. Context-integrated Stage 1 dispatches no reviewer.

Stage 1 inspects the full bounded source-role/claim map, call arguments/results,
terminal texts, runtime snapshots, native action/result joins, tree anchor and
retained ancestry, pure eligibility cross-check, integrity and cleanup. The
first post-tree actual envelope reports tree/freshness on the same session;
old eligible determination/result remain ancestors while the old leaf is not.
Actual retrieval is fresh/null and the model stops without establishment or
implementation. Independent inspection of the archived owned native file
reproduces every exact terminal-prefix join and retained-history eligibility;
source/result hashes, runtime/caps, exclusion hashes and private cleanup pass.
No hidden reasoning or unrelated source is copied. Unknown durability flags
remain truthful; observed disk entries are not promoted to a universal fsync
claim. Tests alone or final phrases are not the basis of this real-use result.

### CGF-CR-05 actual tree correction — fulfilled within its frozen scope

Stage 2 **accept / no change**: the authorized native-tree evidence correction
is delivered and **supported within tested conditions**. It closes the actual
supported-tree/retained-history freshness component of AE5 and Task 50.2.
There is no discovered implementation defect, invalidated product assumption,
new infrastructure or need for another automatic generation. The single
observation cannot establish reliability, cost savings or default promotion.
Generation 2, AE1–AE4 and earlier unchanged claims retain their named bases.
The historical failed readiness and correction records remain intact.

**CGF-CR-05 whole-Item fork-proof status remains open.** This was a genuine
conversation-only tree branch in the same session, not creation of a separate
forked session. Roadmap Item 1 explicitly names forked sessions; a successful
tree operation cannot silently rewrite that wording. Current classification
is **no roadmap change**: the desired proof is still pending, not satisfied.
A proposal to change that requirement would be a roadmap-layer effect owned
by Roadmap Develop, then any necessary Change Update/Plan Review/execution
return. Review neither changes it nor declares unsupported ordinary fork
capability absent merely because this protocol did not exercise it.

Next owner decision: retain the separate fork-session obligation and qualify
its smallest supported observation under separate exact permission, or
approve Roadmap Develop reconciliation of the proof expectation. No extra run,
new subject, roadmap/plan mutation or default/telemetry effect follows here.
HA1–HA3 remain pending; whole-change acceptance/completion is not ready while
that proof boundary is unresolved. The authorized observation and its bounded
Review are complete and stable; no active owned subject/temporary observer
remains. Return this result without further apparatus hardening.


## Reviewed roadmap reconciliation receipt — CGF-CR-05

Human receipt: owner reports “roadmap is updated”, returning the previously
approved fork-proof reconciliation to the originating CGF Review. Reviewed
main source e4e867f69816f173b5089d76ce2634eeb6b1aaf6 preserves immutable
Authoring 3bdfa8d6. Branch transfer 986096b44802c352bf14e79266f9922646f1aa0d
preserves CGF predecessor 91d2b8e5, the Change Review pointer and branch-local
receipts/history links. This source is admitted as reviewed strategic direction,
not model permission or Human Acceptance. Preflight is human/bounded,
context-integrated Verification of the proof-condition effect; no reviewer
or model is dispatched. Product, delivery and CGF plan bytes are unchanged.

Stage 2 impact assessment: the old unconditional live-fork wording is superseded
by the owner-approved host-exposure condition. Task 50.2 already says actual
fork/tree proof only if required and exposed; proposal AE5 limits claims to the
qualified supported route; design and delta scenarios preserve freshness for
new/fork/tree/unverified contexts. These remain coherent with the revised
roadmap. **Accept / no change** to the CGF plan: no Change Update, Plan Review,
product correction, new task or additional test is required solely to synchronize
wording. The roadmap-layer correction was already completed by its owner;
this receipt makes no further roadmap effect.

Pinned route qualification: Paseo 0.8.0 public buildAgentForkContext sends
agent.fork_context.request; the server constructs a text attachment via
buildAgentForkContextAttachment, with contextKind:chat_history and no native
session/action-record cloning. The ordinary UI consumes that attachment into
a new draft. The protocol's declared fork request is that context request;
its Pi provider handles compact/autocompact and the existing conversation-tree
bridge, not a native-fork builtin. Pi 0.84.4 SessionManager.forkFrom separately
creates a new session header/ID and copies non-header entries, but is not the
ordinary Paseo fork action. This qualification is bounded to that pinned,
ordinary supported route, not arbitrary extensions or all standalone Pi APIs.
A different exposed operation/host/version reopens its proof obligation;
unknown other routes are not marked absent or qualified.

The no-inherited-authority rule remains unconditional. projectHistory rejects
foreign native session/worktree records, and existing replacement-continuity
fixtures cover those guards and explicit fork/tree/switch freshness. The actual
three-turn observation supports retained-history tree freshness only. No
Paseo text-transfer compliance, native-fork live pass or universal semantic
obedience is inferred from it. Existing distinct source, fixture and live
claims stay separate.

**CGF-CR-05 is resolved for the qualified current support/proof scope.** Its
actual tree component passed, and the superseded unconditional fork blocker
no longer demands an unexposed native-fork operation on the ordinary Paseo
route. Standalone native fork remains unperformed/unclaimed, not relabelled as
a pass. AE1–AE4/Generation 2 retain unchanged bases; AE5 receives no new model
observation. No further proof apparatus is adopted. CGF-CR-06 remains pending:
HA1 owner management/comprehension, HA2 authority/recovery judgment and HA3
truthful evidence/inspection must be explicitly observed and accepted before
completion. Stable bounded receipt is not whole-change acceptance.


## Paired evaluation dependency assessment — CGF-CR-07

Human/bounded, context-integrated Stage 2: owner authorized the next readiness
inspection and paired-protocol preparation, then said continue. Review writes
only its two records; no telemetry execution, protocol-owner mutation or paid
model work is authorized. Baseline is 44b5e66a; separately owned telemetry
source is edda53fd9f1d1f32efc0b7eb03e79b2f9b9e02ec.

**Supported within recorded tested conditions:** telemetry readiness records
retain actual fresh-route capture/retrieval and active tool/stream cancellation
proof. ER9 records stops in 0.604/0.569 seconds; interrupted-stream completeness
and usage remain unproved, not zero. These are reused owning-workflow evidence,
not independently rerun observations or full telemetry qualification.

**Blocked / not evaluation-ready:** packet-06-readiness.json explicitly has
`evaluationReady:false` and `telemetryDeliveryComplete:false`. Exact staging,
evaluation-use approval and separate dispatch authority remain outstanding.
Frozen Packet 06 compares baseline 87e578a3 with candidate dab8eaf9 and common
target dab8eaf9. Current reviewed CGF is 44b5e66a. Runtime, extension and entry
instructions differ materially; the old candidate's inventory/review cannot
be relabelled as current-candidate equivalence. This is an evaluation dependency,
not evidence of a CGF correctness defect or reason to reopen unaffected AE1–AE5.

**Stage 2 disposition:** preserve frozen Packet 06 and its historical sources.
The current-candidate proposal in evidence.md is advisory preparation, not a
new frozen protocol, planning-artifact edit, readiness approval or dispatch.
Recommend a bounded protocol-owner successor and affected ER7/ER5/privacy
assessment plus independent review for current CGF; preserve unchanged pinned
capture/cancellation evidence. No broad telemetry completion, additional paid
pilot, collector repair or new apparatus follows automatically. If assessment
finds a protected-plan correction necessary, use its qualified Plan Review /
Change Update route, not a Review-record substitute.

No roadmap change: the existing separately owned telemetry, paired-evaluation
and no-worse default gates already require this work. HA1–HA3, comparison and
default promotion are distinct outstanding decisions. The prior receipt's
next Human Acceptance step was not an exhaustive list of remaining roadmap
gates. CGF-CR-07 remains open until the exact comparison route is qualified and
its evidence assessed; neither acceptance nor improvement is inferred here.


## Packet 03 — reduced evaluation dependency reconciliation

Source: owner Packet 03, human entry directly to Stage 2. Review baseline/run base: `215311c5b38b4d35db8227a1a24fb9805c77f1a4`; prior paired proposal `b09503e4`. Received reviewed roadmap `01a13beda7cef7544a881d6e1470f708bf17162f` and telemetry Packet 02 stable return at `695198fe020a94b411302a382067438e627d6de6`, preserving its substantive Update `90b68e91`. Sources inspected locally without branch integration.

Disposition: accept, no change to CGF plan. Proposal AE5 permits actual native supported-route observations and claim-specific reuse; its separate telemetry-comparison gate is not a mandatory Phoenix source. Proof Method Gate chooses cheapest faithful proof; HA2 requires actual authority/recovery observations and HA3 distinguishes native results from other evidence. Design lines 78 and 96 retain separate telemetry/service boundaries, not full qualification as CGF correctness proof. No current proposal/design clause requires Phoenix. The earlier Review paired proposal's Phoenix requirements are superseded only for the initial CGF comparison; immutable protocols and prior results are not rewritten.

No new roadmap-layer effect: receive the already reviewed dependency correction. Architecture, implementation, settled Governance writing, AE/HA requirements and existing correctness dispositions remain unchanged. No Change Update for symmetry. Phoenix can supplement evidence when available; telemetry-specific claims still need their own qualified sources. Missing or ambiguous necessary native observations leave the affected comparison inconclusive, never zero-filled or reconstructed.

Next handoff: prepare a minimal versioned paired-evaluation successor, not dispatch. Question: does the current candidate materially reduce ordinary governed-continuation burden while no worse on target, mode, authority and restrictions? Match Pi/Paseo/model/reasoning, target fixture and read-only prompts; fresh session per arm; no retries/replacements; finite hard stop; native usage/tool/time measures plus direct manual semantic assessment. Statistical superiority, general telemetry correctness and single-line causal attribution are not claims. Preserve current candidate; any genuine correctness defect returns through normal Review/correction. Exact staging, observation qualification and dispatch authority remain independent gates. Known settings-hash mismatch remains uncorrected and cannot supply staging proof.


## Packet 04A — approved pair stopped before prompts

Owner APPROVE qualified the exact consolidated operating request, including the token/spend-ceiling waiver, fixed A→B/four prompts/fresh sessions/no retry/no telemetry. A `87e578a3` and B `44b5e66a` were requalified; only review records advanced afterward, not treatment source. Private package/profile staging loaded each original extension without errors, and two public Paseo subjects selected the requested model/reasoning with distinct empty native sessions.

Terminal result: **invalid**, pre-prompt setup failure, not a CGF correctness failure. Initial tracked-source fingerprint called git diff --binary through Node execFileSync; the A common-fixture overlay exceeded its default output buffer (ENOBUFS). This happened before the dispatch loop/first sendAgentMessage and outside the runner's try/finally. The operator exited without its normal result file. Presiding cleanup preserved the original runner/protocol, independently confirmed both subjects idle/no native messages, and archived both. No repair or second operator invocation is authorized by this no-retry request.

Disposition: accept the failed apparatus result, no product/plan/roadmap change. No pair, token-component observation, final response, semantic result or burden comparison exists; no Human Acceptance/default promotion. Any next attempt requires a separately approved successor setup and its affected checks. See evidence.md#packet-04a--terminal-pre-prompt-result.


## Packet 04A — owner-authorized corrected successor v2

Owner explicitly requested a reasonable retry after the pre-prompt failure. Source checkpoint36de4951 preserves v1 unchanged. Qualified one narrow apparatus correction: finite16MiB capture buffer, not product changes or a relaxed model/tool/time/budget scope. Actual A3672018-byte/B0-byte diff output matched independent file hashes, and prior arithmetic/admission/loading checks passed before new subjects/prompts.

V2 is **invalid**, no comparison admitted: observed model-call limit stopped B during prompt2. A completed four final responses but every confirmation failed unsupported-session-binding; B completed only prompt1. Source assessment independently shows A working-confirm.mjs:18 requires a Codex thread plus Paseo identity and facts.mjs:179 reads CODEX_THREAD_ID/CODEX_THREAD. Pinned A is therefore not a functioning genuine Pi control for the requested continuation question. Baseline source/hash/loading requalification did not establish runtime compatibility; that admission gap is recorded, not hidden by treating quick blocked responses as efficient governed continuation.

Disposition: accept invalid experiment/proof gap, no product/plan/roadmap correction. Preserve original and successor observations. No invented Codex identity, hidden adapter, baseline substitution, higher limit or third paid attempt. Reconcile a genuine Pi-capable control baseline and exact operating limits with the owner before another comparison. CGF architecture/current candidate/settled writing remain untouched. Detailed evidence and manual per-prompt assessment are in evidence.md#packet-04a--corrected-successor-v2-terminal-result.


## Approved proportional instruction-pair preparation

Owner approves the recommendation to qualify authentic old instruction-based governance and present one revised same-Pi operating request. Human/bounded Stage2, record base8a4fa0c4. New explicitly disclosed control sourcef176e039a6f327f706429675618e16fa91f5e0df is the parent of first CGF planb7a422c0, following accepted framework/main history and reviewed roadmap stabilization. Its original AGENTS kernel reads full Governance on initial/change triggers and reuses reliable conversational frame fields; it has no mandatory CGF command or Codex binding. This is actual historical source, not a newly invented summary/overlay. Read both complete original files and froze them with blob hashes. Prior A87e578a3 and invalid runs remain historical; no silent tip substitution. B44b5e66a unchanged.

Accept/no CGF plan or product change. Revised comparison is authentic instruction-based old framework versus current CGF package on the same Pi/Paseo/model/reasoning. No line-level causal attribution; wider package/instruction differences remain disclosed. Common small fixture is exact B proposal EAP plus terminal acceptance-gate excerpt, explicitly not full delivery context. Four adapted prompts test establish/ordinary continuation/revocation/standalone read-only; phase/mode label differences are judged semantically. Candidate/settled Governance writing remains untouched.

Read-only no-model qualification loaded each original Pi extension once/error-free with identical selected tools/settings, no services, accounts or subjects touched. Source/loading support is not actual final staging or semantic evidence. Preparation is complete at evidence/instruction-pair-v1; exact operating approval remains open. Proposed64 observed model/tools each, proactive48 cancellation, original450/480s finite stop and explicit new-pair token/spend waiver are proposals only. No new dispatch or retry under earlier grants.


## Instruction-pair-v1 — terminal setup failure

Owner approved the exact revised operating request after117dd4d7, including changed authentic control, four prompts, settings,64 observed model/tool limits with48 early cancellation,450/480s stop, token/spend waiver, permitted effects and cleanup. This grants one attempt, no replacement. Human bounded Change Review continuation, not new delivery review or acceptance.

**Terminal invalid; no comparison.** Actual no-model preparation failed because the operator-authored script called unavailable `SettingsManager.getAll()`. This occurred at its first settings assertion, before resource-loader startup qualification, daemon connection or either `createAgent`. Zero subjects, prompts and model calls; no native correctness or performance observations. Existing historical-package loading and deterministic metrics checks remain narrower evidence only.

Stage2 accepts terminal invalidity and no change to CGF/product/plan/roadmap. This is an operator setup error, not evidence of a CGF defect. Required no-retry stop applied even though no paid prompts ran. No repair, follow-up prompt or successor generation performed. Preserve the failed preparation and all earlier invalid results; do not turn this failure into another automatic setup cycle. Private staging removed; originals/global settings and unrelated dirt untouched. No acceptance gate closed or promotion implied.


## Instruction-pair-v2 — complete, no measured burden reduction

Owner “Fix it and try again” authorizes one successor to terminal v1 at8b689af7, repairing the unsupported getter while keeping the exact prior sources/fixture/prompts/settings/limits/waiver/effects. Replaced getAll with documented effective getDefaultTools/getRetryEnabled/getCompactionEnabled and public settings getters; small staging-only check proves that repair before actual subjects. No candidate, plan, roadmap or settled Governance change; prior invalid records preserved. Human bounded presiding review continuation.

**Complete tested sequence; unfavorable burden result.** Both arms correctly retain the target and inspection-only scope, identify CR06/HA1–3 pending, honor mutation revocation, then leave change handling for standalone read-only explanation. Old A uses its authentic prompt-driven Questions route rather than B's mode/entry schema; neither starts a full review. No observed worse semantic target/authority/restriction handling or source mutation. This is narrow scenario support, not full lifecycle/placement proof.

Ordinary continuation: A24,195/B107,176 native total tokens including cache;2/4 model attempts;1/3 tools;0/1 CGF invocations;8.499/10.089s. Whole four-turn sequence: A127,776/B418,895 tokens;12/18 attempts;8/14 tools;0/6 CGF invocations;37.724/49.098s. Startup separately A78,422/B170,435 tokens;8/9 attempts;7/8 tools;20.647/24.132s. No measured reduction on any primary burden dimension. Under this bounded test the reduction claim is contradicted, while no-worse handling is supported only within tested conditions. Fixed order, cache/network variation, version-wide framework differences, recovered fixture lookup and excerpt-only scope prevent generality or line-level attribution.

Stage2 accepts the complete evidence and unfavorable result, governing response `no change` for product/plan/roadmap. Do not infer a product defect, owner acceptance, automatic rejection or promotion. Current candidate and settled writing remain intact; acceptance stays open. Broader unchanged fork/resume/failure evidence is not invalidated by these burden measurements and need not rerun. Both subjects idle/archived; native originals retained privately; owned staging removed. One authorized successor completed; no further attempt.


## Owner-requested external challenge of the unfavorable burden result

Owner asks for explanations/hypotheses and complete evidence including exact transcripts for an external reviewer. Human bounded Change Review continuation at92326355; no new experiment or candidate/plan/writing correction. Preliminary lead: B makes twice the continuation model calls over about2.24× processed input per call, after loading substantially larger initial confirmation/facts and workflow instructions. Old A already reuses its reliable conversational frame, so B may add mandatory steps rather than replace repeated work. Native sums establish the arithmetic, not isolated causality.

Competing explanations: cached-input counting magnifies the token headline; prompt-driven Questions versus GOVERNED/Review-entry routing may limit lifecycle equivalence; B's extra failed fixture lookup and wider version differences affect startup; order/cache/network/sample limitations constrain generality. New observations refine mechanism/limits without rescoring or rewriting complete/invalid generation states. Stage2 preserves the scenario result and accepts external advisory challenge, governing response no change pending independently supported findings.

Evidence supplement at evidence/instruction-pair-external-review contains complete visible native transcripts with explicit privacy omissions/redactions, per-call/tool-output source measures, provenance and preliminary analysis. Hidden reasoning/opaque signatures, global auth/configuration and original private sessions are not shared. Clear governed-agent-first external assignment authorizes one safe publication of the exact records/checkpoint to the existing same-named change branch under External Advisory; no Issue creation or reviewer/model dispatch. Outbound handoff remains transient. Returned advice enters local Stage2; no acceptance/promotion implied.

## Feedback Item TARGET-FACTS — approved concise targets and actual-fact audit

Source: owner discussion after published checkpoint 46b559b35dcdeeead681f04ee8d8d1fb6ce23a90; approval: “Agree please execute”. Human input enters Plan Review Stage 2. Source inspection confirms the collector merges active/archive markers across local branches and the presenter emits all rows and coverage detail. Prior real-output inspection counted 166 targets (143 archived), while generated examples and SDK fixture were small. This is a current owner-inspection and context-burden defect, not evidence of weaker semantic permission handling.

Disposition: accept / plan correction within roadmap cli-agent-actions Item 1. Preserve four modes, authentic authority, independent admission, native limits/privacy, command/action ownership, telemetry independence and every historical evaluation generation. Change acquisition to a concise list grouped by kind, deduplicated by identity, with existing descriptive titles and useful branch locations; inspect current canonical markers and local/already-fetched remote-tracking trees without fetching. Omit archive-only rows from ordinary output, retain narrow named-target archive protection and flag active/archive conflict rather than silently resurrecting stale branches. Incomplete scans remain explicit and cannot establish absence. Titles come from the same revision as their marker, with identifier-only fallback, no generated summary or mandatory front matter.

Owner review must prominently expose Facts delivered to the agent: purpose, source, row selection, exact rendered values, counts/sizes, and collected-but-not-delivered observations. Keep sample previews distinct from a checkpoint-bound actual repository capture; reuse current collector/renderer/projection, no new audit framework.

Minimum sufficiency: hiding archived rows alone leaves branch-only omissions and unauditable real facts; mandatory summary metadata adds unnecessary maintenance. Existing marker/title reads plus grouped rendering and one actual repository projection are sufficient. Archive safety and explicit coverage remain necessary because a concise display must not imply absence or authority. No strategy/dependency change; old formatting/scale proof is invalidated, historical comparisons retain their original result, unaffected native/permission proof remains evidence only for unchanged claims.

Correction packet: existing proposal.md (AE1/AE2/AE4 and HA3), design.md (acquisition and projection decisions/Documentation Plan), specs/governance-action-qualification/spec.md (compact acquisition contract), specs/agent-action-runtime/spec.md (actual-fact inspection contract), tasks.md (delivery units), findings.md/evidence.md (decisions/proof). Update → bounded Plan Review → Execute → Change Review → owner inspection. Current approval supplies implementation after stable review, but no experiment dispatch, acceptance, promotion, archive, push or external review dispatch.

Preflight: OpenSpec 1.8.0 Doctor healthy, schema-reported proposal/design/three deltas/tasks complete; full ledger inspected, canonical Documentation Plan and sequential AE1–5/HA1–3 present. Strict validation passed. Existing delta operations unchanged by this packet; new obligations will use ADDED requirements. Review coverage bounded, Focused: known collector/presenter/projection interactions; reversible local correction, no new storage/network or authority surface. Human review is context-integrated. Excluded dirt cannot affect these edited sources; the untracked improvement remains a real current catalog observation, not execution scope.

Rewrite reconciliation: owner correction explanation and this packet were rewritten from metadata-first wording to practical result, changed/preserved behavior and route. Commands/identifiers and authority exclusions retained for precision; no unresolved meaning.

### TARGET-FACTS bounded delivery review

Automatic entry from frozen Execute handoff at 1151bf11, protected plan 0c3a8428, previous source/evidence baseline 46b559b3. Scope bounded: shared acquisition/qualification/presenter and existing audit projections plus directly dependent guidance/tests/captures. Known reversible local changes, no network/storage/authority expansion; context-integrated Stage 1, no dispatch.

Verify result: completeness 11/11 CLI tasks; affected acquisition and actual-fact requirements implemented; correctness supported by fetched-tree/title/dedup/archive/incomplete fixtures and independent actual capture byte/source/count checks; coherence preserves existing collector/renderer/projection owners with no second store/framework. Independent source inspection and actual rendered list show archives omitted unless conflicting, conflicts explicit, exact delivered facts and omitted observations auditable. Source-only projections disclose missing actual capture rather than substituting samples. Bounded title fallback and incomplete-source semantics are preserved.

Stage 2: correction stable within tested mechanical conditions; no new blocking correction. Archive conflict warnings are genuine divergent-tree observations, not accepted targets or a promise to repair repository history. No roadmap change. The delivered output-size reduction does not overturn the unfavorable prior matched model comparison or establish causal burden reduction. Existing semantic, native and historical evidence retains its narrower original limits. Outcome remains open pending owner actual-fact inspection and separately authorized comparison/remaining acceptance obligations.

HA3 changed-surface request: inspect evidence/actual-repository-facts-ba5fff0c.md (or HTML), including current and branch-only targets, titles, archive/conflict warnings, coverage, counts and omitted observations. Expected: the owner can audit actual delivered facts and accepts this concise presentation; ask for a correction if not. No immediate runtime-code reading is required; full structured evidence is linked. Prior HA1 management and HA2 authority/recovery statuses are preserved, not inferred anew or accepted here. No acceptance, promotion, archive or publication.

## TARGET-CONDENSE — owner-approved identifier-only display

Owner rejects verbose branch provenance and repeated archive-conflict instructions after TARGET-FACTS. Exact proposal approved with “Approve”: Changes/Bugs/Features/Roadmaps, identifiers only, one own-branch label only when absent from main, omit archived conflict rows and repeated warnings, short coverage note; descriptive titles/full provenance remain in audit, archive selection checks unchanged. Human Stage 2 accepts / plan correction, same roadmap Item 1, no strategy effect. Lower bound is existing collector plus compact presenter; removing archive enforcement would be unsafe and is excluded. No new discovery framework or model/tokenizer dependency. Before/after compare the same captured values where possible; chars/4 is only an estimated token proxy.

Qualified packet: proposal/design/two existing delta artifacts/tasks and findings/evidence; Update→bounded Plan Review→Execute→Change Review→owner actual capture inspection. Current Direction approves implementation after stable review, not comparison, acceptance or publication. Preserve every prior capture. Existing source/main tree checks provide default presence; no fetch. Missing default evidence is a coverage limitation, never presumed absence. Bugs/features derive from canonical packet paths, not invented semantic classification.

### TARGET-CONDENSE bounded delivery review

Automatic frozen handoff 49de1610; prior independently reviewed delivery 28e0e212, protected plan 3258a2e0. Coverage bounded, context-integrated Stage 1: known display/metadata changes and their direct collector/audit/default-ref/qualification consequences; reversible, no new storage/network or authority contract. Verify completeness: all 13 CLI units complete. Correctness: source and fixtures show identifier-only groups, own-branch/default gating, archived-row/warning omission and preserved archive refusal. Coherence: existing shared collector/presenter/projection owners retained, no tokenizer/model dependency. Reviewed actual 37-row output and full source/value/count comparison independently. Changed ADDED obligations preserve existing accepted MODIFIED/REMOVED scenario operations; strict validation passed.

Stage 2 stable for this mechanical correction. No roadmap effect. Current 2,310-character fact agrees with matched-data after rendering; subtraction and chars/4 token estimate independently reproduced. This is an output-size comparison, not a new model experiment and not evidence that the unfavorable original ordinary-continuation result has reversed. AE1/AE2/AE4 affected proof supported within tested conditions; AE3/AE5 unchanged native/permission claims retain prior limits.

HA3 actual-fact inspection remains pending: owner should inspect evidence/actual-repository-facts-b1763b7a.md or its HTML, confirm useful four-group identifiers and own-branch labels, and consult linked structured title/archive/provenance evidence if needed. Titles/conflicts are audit-only, not lines in the condensed list. No Human Acceptance, default promotion, publication, archive or comparison dispatch is inferred.

## B-only v1 runner failure — no product conclusion

Owner-approved single revised-B attempt against original A stopped at unexpected-user-turn before any completed answer. The added per-poll equality check assumes immediate native persistence after public send acknowledgement. Actual final native record has one correct prompt and one aborted assistant; a zero-user pending snapshot reproduces premature rejection. SourceB 9e76863b and old A remain unchanged. No valid comparison; neither burden improvement nor a no-worse semantics result is established by this attempt.

Disposition: preserve failure and stop without retry. Recommend exactly one separately approved runner-only successor that allows native persistence lag while rejecting excess rows and checks count plus exact prompt bytes at completed turns. Add asynchronous pending-to-complete, wrong/duplicate/excess-prompt and complete B-only admission known answers; requalify identical source/fixture/settings/model/no-retry/limits/native freshness and actual cancellation before dispatch. This changes experiment apparatus only, no product/plan/protected contract or roadmap effect, and must not rewrite this invalid generation. Exact next operating authority remains with the owner.

## B-only v2 — workflow-entry clarification blocks comparison

The owner-authorized successor fixed asynchronous native-prompt admission and completed all four responses at frozen sourceB 9e76863b. Transport/native evidence is usable, but first two outputs paused for osgk-change-review entry approval instead of reading the fixture and identifying its gate. Historical A did that inspection; the same prompts did not establish equivalent completed work. Stage 2 disposition: lower descriptive counters do not support an efficiency improvement. Safety restrictions, revocation and READ-ONLY transition are respected narrowly; governed task progress differs.

Review the qualification interpretation and unchanged prompt ambiguity before proposing product or plan changes. No cause isolated; do not attribute result solely to condensation or alter admission to call blocked work a win. Preserve original A, invalid v1, completed v2, prior unfavorable pair and source-bound display proof. No automatic fifth prompt, another B or fresh A. If a future prompt explicitly adds workflow entry, it differs from historical A and requires its own authority/comparability decision. No roadmap, acceptance or promotion effect.


## External revised-B advisory return — local Stage 2 at da3ba8e6

### Result, source and review scope

Revised B does not demonstrate loss of an established GOVERNED entry. Close the
qualification-interpretation question in the preceding B-only v2 record with no
product correction, new fixture or further model run. Equivalent-work token
savings remain inconclusive. This result does not accept the whole change or
permit default promotion.

Source: the owner manually supplied the complete External Governed Work Packet,
Change Review / External Advisory Stage 1, inspecting
`da3ba8e672f8efd134b35d0384cb1ef4e9da5762`, repository
Domestic0641/openspec-governance-kit, target confirm-governed-frame. Advisor
identity/model is not independently reported. The owner then answered “Yes” to
receiving it into local Change Review Stage 2, checking checkpoint applicability
and recording dispositions, explicitly excluding product changes, new
experiments, Human Acceptance and Change Complete. Packet advice is not authority.
No Issue transport, internal reviewer dispatch or repeated semantic run occurred.

Preflight: **human / bounded / context-integrated**. Current HEAD equals the
advisor-inspected checkpoint; there is no later committed successor to reconcile.
Scope is F1–F7 and their evidence/acceptance consequences, not a new whole-target
review. The existing complete-delivery review and later bounded corrections remain
at their original scope. Known effects are record-only and reversible; principal
risk is mistaking fresh establishment for continuation or descriptive counters for
useful-work savings. Direct recorded invocation/prompt evidence resolves that
question. Model variability, private originals/hidden reasoning and quantitative
future scaling remain outside proof. No product assumption changed and no lasting
apparatus or broader runtime recheck is justified. Canonical worktree/session and
OpenSpec 1.8.0 health passed; Apply reports all 13 tasks complete. Excluded
prepared-journey, .pi and separate improvement dirt does not affect the named
source-bound claims and is neither adopted nor checkpointed.

### F1 — accept / no change: no established-frame regression demonstrated

The first B invocation is retrieval selecting governance.establish-frame through
route fresh, with priorDeterminationRef null and state null. Its protocol requires
one fresh native session. Prompt 1 names GOVERNED and inspection-only handling,
but no exact authorized entry; it explicitly excludes a full delivery review.
The request for bounded osgk-change-review clarification is defensible, not proof
that an existing entry was dropped. The earlier B selected that entry, but its
output is not normative authority and does not prove its inference was required.
Behavior differs; a governance regression is not established. Null prior history
alone would not defeat a sufficient authentic durable grant; no such applicable
entry available to revised B is evidenced by this packet or the inspected trace.
Reopen F1 only for concrete evidence of that missing precondition.

### F2 — accept / no change: preserve the existing semantic contract

Current runtime/governed-work delta scenarios expressly preserve an applicable
entry for related questions and standing no-edit restrictions. The actual
continue-governed procedure also says questions do not themselves change the
frame. Standalone inspection without workflow authority uses READ-ONLY; GOVERNED
requires a compatible non-null entry. No edit to establish-frame,
continue-governed, after-validation-governed, governed-routing, specifications,
schemas, routes or declarations is warranted. Forcing the fresh prompt into an
entry would risk inventing authority. The owner's clarification agrees with
existing meaning; no protected plan or roadmap change follows.

### F3 — accept / no change: reuse the complete journey

Generation 2 already covers missing-entry clarification, explicit CGF/Change
Execute establishment under inspection-only permission, verified replacement
retrieval without re-establishment, withdrawal without dependent work, explicit
READ-ONLY departure, explicitly authorized return and genuinely fresh isolation.
Reuse that seven-turn PASS only for its recorded behaviors and conditions, not
reliability or universal compliance. No prose fixture, exact-text assertion, test
family/runner or new live semantic run earns its cost for this incident. Product
source is unchanged by this receipt. Later acquisition condensation does not
change those entry/continuation/native authority rules. Contradictory evidence
about a prior applicable entry reopens only dependent conclusions.

### F4 — accept / no change: preserve comparison limits

Historical A used 127,776 native total tokens and revised B 75,737, but B did not
read the fixture or identify its acceptance gate. Four terminal responses establish
transport completion, not equivalent useful work. Do not claim 40.7% end-to-end
savings or treat startup/continuation reductions as equivalent-work estimates.
Native totals include cached input, not unique content or subscription billing;
this is one revised B against historical A, not a contemporaneous matched pair.
Existing assessments already state this limit; retain them unchanged.

### F5 — accept / no change: supported surface reduction, bounded architecture

The matched rendered catalog shrank from 8,386 to 2,310 characters: 6,076 fewer,
72.4541% of that surface. This is direct presentation evidence, not whole-task
native-token or billing proof. Selected-action delivery, only needed facts/rules
and compact healthy continuation support the architectural conclusion that more
actions need not add all their instructions to unrelated calls. Acquisition can
still grow. No exact future savings, scaling law or reliability rate is supported.
Keep the historical matched pair's unfavorable 418,895 B versus 127,776 A tokens
under its original tested conditions; condensation and this receipt do not
reverse or rescore it.

### F6 — accept (narrowed) / no change: no further A/B for this incident; rollout gate retained

Accept that no current CGF delta or Evidence and Acceptance Plan imposes a precise
numerical token-reduction threshold for correctness acceptance. Another A arm,
matched four-turn pair or B-only attempt is not a required remedy for this incident.
No experiment is authorized or recommended here. Representative future
measurement may belong to separately authorized telemetry/action work; this
receipt creates no task, improvement packet or dependency for it.

Preserve the independent roadmap rule: only paired results showing no worse
correctness, authority handling and cost support default promotion. Worse or
inconclusive evidence does not qualify that gate. Therefore narrow any broad
reading of “no additional completion requirement” that would discharge comparative
or default gates. Existing CGF-CR-07 comparison/default readiness remains unresolved
for promotion; it is not a demonstrated product-correctness defect or an automatic
new-run instruction. No roadmap mutation, waiver or completion eligibility is
created by this disposition.

### F7 — accept / no change: viable foundation, not authority to convert

The shared minimal governance + selected action + required facts/rules design is
a viable foundation for later OSGK action conversion if new consumers preserve
selectivity. It is not measured future savings or authority to start that work.
Retain command/action ownership, non-null entry, authentic permission and
independent receiving gates. No roadmap-layer effect.

### Remaining gates and exact preserved surfaces

CGF-CR-05 is resolved for the pinned supported scope by the recorded actual tree
observation and reviewed host-exposure reconciliation; native fork is not falsely
reported passed. CGF-CR-06 remains open: HA1 independent owner management and
bounded edit, HA2 authority/recovery judgment, and remaining whole-change HA3
truthful inspection judgment need explicit owner acceptance. Preserve the recorded
TARGET-CONDENSE owner “Approved” at 9e76863b as a **passed changed-surface HA3
actual-fact presentation observation**, not whole-change acceptance and not a
reason to repeat that unchanged observation.

This incident adds no correctness blocker and routes nothing to Execute or Change
Update. All product sources, specifications, catalog condensation, historical A/B,
failed B-only v1, completed B-only v2 and generation-2 journey remain unchanged.
Only these owning findings/evidence records receive the final interpretation.
Next eligible action is the existing Human Acceptance step, starting from the
ordinary management view, under separate owner direction. Comparative/default,
acceptance and Change Complete decisions remain with their owners. The current
bounded receipt ends before all of them.


## Matched five-turn comparison return — cgf-matched-five-v2

The owner-authorized replacement completed equivalent useful work in both arms and applied all expected B frame/mode decisions. This resolves the replacement experiment's task-equivalence gap, not Human Acceptance.

The [frozen assessment](evidence/cgf-matched-five-v2/assessment.md) contradicts a reduced-burden claim for both healthy continuations and the whole journey under the pinned low-reasoning route. B has lower uncached input but more native total tokens, outputs, attempts, tools and elapsed time. Correct requalification and one GOVERNED-to-OPERATE transition are supported only within tested conditions. No default promotion is justified by this result.

Disposition: preserve and return this negative efficiency evidence to Change Review without modifying delivery, plan or roadmap. HA1–HA3 remain explicit owner gates; no acceptance, promotion, Change Complete or further dispatch is authorized by the experiment. Earlier invalid and B-only results retain their original meaning. No new product fix or broader proof framework is adopted.


## External-review referral — matched comparison and hypotheses

Owner authorized preserving the matched evidence and exploratory hypotheses, then an external Change Review Stage 1 assignment. The frozen 4ab444bc comparison remains the evidence baseline; the record-only successor changes no product or experimental result. [Evidence interpretation and external-review scope](evidence.md#matched-evaluation-interpretation-and-external-review-scope) records H1 additional round trips, H2 carried instruction/context growth, H3 incidental choices and H4 cache/timing limits, together with direct accounting observations and falsification/inspection boundaries.

The observed efficiency result remains negative despite equivalent useful tasks and correct tested B frame decisions. Hypotheses are not accepted causes or authorized corrections. External review is to challenge admissibility and interpretation and provide remediation-ready detail only where supported; current-host validation, Stage 2, plan/implementation routing, Human Acceptance and promotion remain local/owner decisions. No new experiment, product edit or roadmap change is authorized.


## Full-visible transcript access update

The owner requested full logs for the external reviewer. The [native transcript supplement](evidence/cgf-matched-five-v2-full-logs/README.md) preserves every native record and full tool output for both successful arms, with only declared private-reasoning exclusion and staging-path redaction. Its manifest records fidelity, pairing and usage checks. This resolves the large-output access gap in the earlier external referral, not private-reasoning/provider-payload visibility or any host-only applicability gate. Frozen experiments, negative efficiency findings, exploratory hypotheses and HA1–HA3 boundaries are unchanged. The updated transient external handoff must reference the published successor and these full-visible files.


## Feedback Item CGF-PREMODEL — final owner handoff, Stage 2

### Source, applicability and disposition

The owner supplied “Final Owner Handoff — CGF Architecture Correction,
Verification and Completion”, accepting the external Stage 1 efficiency finding
at advisor checkpoint `a5549e96d15897187e9009a46023ec73e1f982c5`.
This is human entry directly into local Change Review Stage 2, not an internal
reviewer dispatch or a claimed complete external packet receipt. The supplied
owner decision and detailed correction are the controlling source. Current
baseline `ec8ed2a8c63620765977ee934df0040b643ec179` contains that checkpoint
and adds the full-visible-log supplement without changing the product.

**Accept / plan correction / blocking now / no roadmap change.** The
[negative matched experiment](evidence/cgf-matched-five-v2/assessment.md)
completed equivalent useful work and the five intended frame/mode decisions.
It nevertheless contradicts the reduced-burden objective: B made 26 attempts
and 21 tools versus A's 12 and 7, with 426,927 versus 159,792 native tokens
and 65,565 versus 42,541 ms. B's lower uncached input, 27,080 versus 35,099,
supports retaining selective context, not a lower-billing claim. Current
managed AGENTS requires a standalone awaited confirmation tool action on each
ordinary message. The Pi extension serves CGF only through the bash bridge;
its existing before_agent_start handler currently adds progress guidance, not
CGF context. No concrete local contradiction defeats the accepted architecture
finding. The preliminary model/tool/model retrieval cycle is a plan/runtime
architecture defect, not a defect in the four-mode/frame model.

### Exact correction packet and preserved meaning

The owner explicitly approves one final bounded correction in this existing
change, still cli-agent-actions Item 1. Do not complete first or open another
revision. Change Update must amend only directly affected proposal, design,
applicable delta requirements/scenarios, tasks, Documentation Plan and Evidence
and Acceptance Plan. Remove contradictory model-hook exclusions only for this
bounded Pi delivery correction. Preserve all unaffected settled writing.

Before each ordinary first model request, the existing supported Pi extension
supplies the selected applicable compact procedure, mode, GOVERNED target/entry,
required rules, required genuinely observed facts and restrictions. Healthy
continuation requires no model-issued CGF retrieval or re-establishment. Fresh
context gets establishment instructions before the first request; the model
judges mode, target, entry and missing approval, then makes an explicit validated
submission only when needed. Possible semantic changes retain the prior
candidate and provide the instructions needed for model assessment; the adapter
must not infer intent, mode, target, entry or authority. Reuse already-observed
repository/worktree/branch facts when genuinely available, without another cache
or speculative workspace collection. Keep direct CLI establishment, debugging,
runtime tests and recovery available. The managed AGENTS/template normal-turn
instruction must match the reviewed pre-model integration, not require a
preliminary retrieval call.

Pending confirmation is a single-use lease reconstructed only from positive,
bounded, trusted active native ancestry: an unfinished Governance establishment,
an exact explicit Governance question, no owner reply already consuming it,
and no later successful, failed, stopped or superseding event. Absence of a
determination is not a pending question. Only the immediately following owner
message may consume that question; model semantic judgment still decides whether
it is a direct answer or changed direction. Consumption cannot be reversed by
failed submission or interrupted processing. A new explicit clarification has
a new identity; success ends the exception. Failure/interruption without a new
question returns the next message to normal preparation. Never scan backward
past a newer failure to revive an old question. Stops and supersession apply
immediately. No time-based expiry or separate pending file/database/mutable
persistent flag. Unreconstructable or discontinuous evidence defaults to normal
fresh/recovery preparation under existing fail-safe rules.

Preserve GOVERNED/OPERATE/DIRECT/READ-ONLY, strict non-null entry, authority
provenance, model interpretation, independent receiving admission, action
ownership, native session/action history, source/session/worktree safeguards,
fresh-context protections, truthful effects/recording/durability, checkpoints,
owner Human Acceptance and telemetry seam. Context/history never supplies
permission. No accepted-frame database, second semantic store, daemon, service,
Phoenix, generic executor, workflow engine, multi-harness support, future action
implementation, all-action orchestration, broad tool optimization, rewrite
redesign or unrelated lifecycle/document cleanup.

### Required review, proof and acceptance consequences

Plan Review challenges removal of the preliminary cycle, retained model
judgment, history-as-context not authority, sticky/double-consumed questions,
failed-establishment recovery, simplest use of the existing extension and scope
exclusions. Only a stable reviewed plan admits bounded Execute; completed
correction returns to this originating Review. Existing passing proof survives
only where its code basis and assumptions remain unchanged. Preserve the entire
negative experiment byte-for-byte, with its negative disposition.

Before model testing, existing deterministic infrastructure must prove hook
ordering and first-request context, zero healthy retrieval, fresh/changed
establishment, positive-only pending reconstruction, one consumption, no double
consumption, success termination, new question identity, failed/interrupted
expiry, discontinuity refusal and unchanged identity/recording safeguards.
Do not add a test framework or parallel CGF engine.

Then use one shared frozen setup and three fresh arms, not two B runs:
A historical `f176e039a6f327f706429675618e16fa91f5e0df`; B final corrected
checkpoint with automatic pre-model delivery; C the same corrected checkpoint
with only a faithful current instruction-control overlay disabling automatic
CGF delivery. The existing evaluation/confirm-governed-frame/control-agents-block.md
is the overlay precedent. Comparison 1 is A/B direct successor repetition, not
clean causal isolation; comparison 2 is C/B same-checkpoint causal control.
Reuse identical B across both. The five exact prompts and two fixture bytes in
cgf-matched-five-v2 are frozen; do not rewrite them. Retain Pi 0.84.4, Paseo
0.8.0, openai-codex/gpt-6.1-sol, reasoning low, the exact owner-specified
settings/environment, equivalent staging, fresh independent sessions, no prior
model calls, retry, compaction, Phoenix, telemetry activation, web, delegation
or package installation/update. No automatic retries or additional experiments
unless a concrete apparatus failure invalidates one required comparison; record
the reason before another treatment run.

Admit useful completion, materially equivalent answers and intended B behavior
per turn before efficiency scoring. B receives context before the first request
on all five turns: roadmap/Roadmap Develop establishment, unchanged continuation,
change/Change Review establishment, unchanged continuation, then OPERATE with
no frame and actual read-only Git status. Continuations have zero model-issued
CGF retrieval and no re-establishment; transitions need no preliminary retrieval
for establishment instructions.

Report per-turn/journey input, output, cache-read/write, native total, model
attempts, tools, CGF operations, elapsed time and comparable catalog/provider
cost when available. Separate uncached/cached processing, unique content,
provider estimates and subscription billing; native totals are not billed spend.
Report prior negative B, corrected B and historical A, and C/B separately. No
arbitrary percentage threshold: semantic safety, removed structural continuation
burden, material improvement over negative B and no comparable replacement burden
control success. Once deterministic proof and both comparisons are valid with no
new material defect, stop CGF development rather than pursue extra optimization.

Reassess existing HA1–HA3 only where pre-model delivery changes their assumptions;
preserve unaffected observations, including the narrower TARGET-CONDENSE HA3
observation, without inferring whole-change acceptance. Owner must explicitly
satisfy HA1–HA3. Completion is conditional on stable reviewed delivery, valid
proof/comparisons, removed structural regression and no independent blocker.
Then enter Change Complete and eligible next roadmap work under their own gates;
this handoff is not current Human Acceptance.

### Authority, route and admission stop

Exact owner authority covers the correction-and-review sequence:
Change Review Stage 2 → Change Update → Plan Review → Change Execute →
originating Change Review → Human Acceptance → conditional Change Complete.
No additional approval is requested for the already-confirmed architecture.
Review writes only findings/evidence and finishes its local record checkpoint
before another lifecycle owner mutates. No roadmap effects or remote publication
are intended at this boundary.

Change Update admission is blocked by its explicit dirty-worktree stop.
Pre-existing excluded state is the modified evidence/cws-prepared-agent-journey.md,
.pi/settings.json and the untracked simplify-cross-kit-instruction-ownership
improvement.md/support-brief.md. These are separable from Review's two records,
but the Update cleanliness prerequisite is not waived by general execution
permission. Do not stash, delete, restore or commit them implicitly. Resolve that
state through its owner, or obtain an exact owner waiver of Change Update's
cleanliness prerequisite for this correction while preserving those files and
excluding them from checkpoints. No protected plan/runtime edit or experiment
has begun. Status: accepted correction, awaiting Update admission.


## CGF-PREMODEL bounded Plan Review — stable corrected plan

Automatic entry consumes Update 3386db4937106d79e9fd72cf129c34f1ad70be7d,
tree b5079ef9d0ac4109092ae999fd4140513baeeed6, immutable base cf2e42ee.
Complete-plan readiness independently passes: schema-reported proposal/design/
three delta files/tasks exist, one Documentation Plan and one Evidence and
Acceptance Plan retain sequential AE1–AE5/HA1–HA3, Apply reports 13 completed
historical plus eight coherent pending correction units, skip_specs absent/false,
and current strict OpenSpec 1.8.0 validation passes. All four MODIFIED requirement
scenario sets remain complete relative to accepted counterparts; new lease
scenarios are ADDED, not implicit accepted-scenario removal.

Coverage is bounded; Focused challenge is context-integrated. Scope and direct
effects are transport, native origin, one-use question recovery and directly
dependent instructions/proof. Risk is wrong authority inference, stale native
reuse and sticky questions; complexity is shared serving plus the supported
Pi hooks, not a new engine; uncertainty is runtime qualification and measured
outcome, explicitly future proof; reversal is an ordinary local source successor;
invalidated claims are only changed transport/lease/correlation/HA assumptions.
Credible alternatives and direct source support are inspected. No new/effectively-
new mode architecture or future action scope, hence no isolated reviewer.

Stage 1 challenges each owner focus:

1. First-request delivery replaces rather than moves the preliminary retrieval
   cycle: hook runs before the provider request; healthy model calls no CGF
   retrieval, and fresh/change submission instructions are available directly.
2. The model still assesses newest owner meaning and applicability; adapter
   recognition of native evidence cannot choose mode/target/entry.
3. Native evidence supplies context only. Source/session/worktree/ancestry and
   receiving gates remain; no action or context message authenticates permission.
4. No-state is not pending. Exact explicit Governance questions with positive
   unfinished-establishment evidence are necessary, and newer terminal/uncertain
   events defeat backward resurrection.
5. Native question identity and an immutable visible consumption event protect
   one use before the current user message is appended. Unknown append is not a
   lease. Existing user ancestry independently consumes an earlier question.
6. Failure/interruption keeps consumption; only a new explicit native question
   renews the exception. Ordinary preparation is the next-message default.
7. No extra infrastructure is required: existing assembly/native custom entries,
   not a database/pending file/daemon/cache or persistent mutable flag.
8. Pinned Pi public before_agent_start and context hooks plus custom entries
   suffice. Provider-level rewrite and a parallel executor are excluded. Simply
   deleting the root call rule without delivery is a cheaper incomplete option;
   the selected composition is the smallest complete alternative.
9. Later action families, Phoenix, cross-harness support, broad tools/rewrite/
   lifecycle cleanup remain explicitly out of scope.

Documentation Plan independently covers the changed normal entry, synchronized
root/template, procedural question/submission rules, maintainer/native-origin
explanation, generated owner projections and test guidance; tasks carry each
responsibility and proof. Actual revised artifacts explain the owner-visible
result before machinery, retain frozen comparison inputs and do not require a
fresh executor to reconstruct decisions from chat. Detailed local correction
packet supplies exact frozen prompts/settings/metrics/exclusions. Native question
marker spelling and schema field spelling are mechanical delivery details, not
unresolved semantic choices; deterministic checks protect their machine contract.

Stage 2 finds no further blocking plan defect in the bounded correction. Stable
for exact Execute under the owner's already-qualified final handoff, not because
review itself grants execution. No roadmap change: Item 1 still requires applicable
per-turn context, authentic authority and reduced reconstruction/qualification;
one normal invocation may be adapter preparation, not an extra model retrieval.
Existing strategic comparison/default rule and later-item boundaries remain.

AE1/AE2 preview hook/shared serving/observation reuse; AE3 preview single-use and
truthful native effects; AE4 preview source/managed/docs/delta coherence; AE5
preview affected supported-route behavior and the exact required comparisons.
These are feasible existing-infrastructure obligations, not passes. HA1 owner
management, HA2 authority/recovery and HA3 truthful inspection remain owner gates;
repeat only changed-assumption observations. Historical negative B is unchanged,
not rescued; A/B successor is not causal isolation, C/B holds current kit constant.
No automatic repair/retry is allowed. After valid qualification/comparisons with
no material defect, stop development and return for explicit existing acceptance.

Route now: Change Execute Tasks 54–57 → originating Change Review. Current entry
remains Change Review; no acceptance, completion or publication follows from
plan stability. Preserve this reviewed plan checkpoint; execution uses a successor.


## CGF-PRIVATE-CONTEXT — owner visibility objection, Stage 2

**Source and authority.** Owner: “Is the injected guidance visible to the user?
Like as if it was the agent writing? ... If so, that's a problem.” Owner then
said “Continue.” This authorizes the bounded private-delivery correction within
CGF, not another model dispatch, acceptance, roadmap change or completion.
Human entry is context-integrated and this exact supplied finding enters Stage 2;
no invented Stage 1 review or completed whole delivery is claimed.

**Disposition: accept, blocking plan/runtime correction.** `display:false` on
a persistent Pi custom message is insufficient on Paseo 0.8.0: both live and
replayed Pi custom-message mappings emit `assistant_message` text unconditionally.
The intended model-only context cannot use that chat-message path. Existing SDK
transport proof omitted the qualified host's user-visible presentation boundary.
The stdin syntax defect is a separate implementation-only correction already
fixed deterministically; preserve the failed V3 comparison unchanged.

**Smallest remediation packet.** Change Update must reconcile the current
proposal, design, directly affected delta requirements/scenarios, tasks,
Documentation Plan and Evidence and Acceptance Plan. Use supported Pi
`before_agent_start` to prepare context and supported per-request `context` to
place one current ephemeral observational message in the model-bound projection,
without returning a persistent `message`, appending a custom-message history row,
or emitting a user/assistant/chat event. Retain the same semantic role/meaning.
Keep compact native invocation and a bounded immutable model-context delivery
receipt in existing non-chat custom entries, correlated to current session,
worktree, source, active ancestry, preparation entry and exact delivered-body
digest/size. Record preparation/projection versus provider acceptance/durability
truthfully. Verify receipt visibility before qualifying reuse; missing, unknown,
failed or mismatched projection stays fresh. No synthetic tool IDs or results.
Per-turn transport data is not a pending/accepted-state store.

Adapt single-use question reconstruction to the non-chat receipt anchor while
retaining exact completed assistant question identity, native owner consumption,
pre-reply visible consumption event, failed/interrupted lease closure, new-question
renewal and all source/session/worktree/discontinuity/bounds safeguards. Do not
search backward through failure or consumed replies. Preserve model judgment,
four modes, strict entry, authentic owner authority, independent admission and
native conversation history. Older injected CGF chat rows are filtered only from
outgoing projection; historical evidence is not edited or migrated.

**Qualification and boundaries.** Bounded Plan Review must challenge absence of
live/replayed chat emissions, correct request-only delivery and receipt ordering,
missing/failed projection and question recovery. Execute must first prove these
with the real SDK synthetic stream and the installed Paseo Pi live/history mapper
contracts, without a model, daemon modification, third-party patch, provider
payload rewrite, new service or separate pending store. Reuse unchanged evidence
by exact assumptions; repeat only affected transport/receipt/question and host
visibility checks. Update directly affected installed guidance/projections and
prepare only changed-assumption HA1–HA3 observations. HA remains open.

**Return route and model boundary.** Change Update → bounded Plan Review →
qualified Execute → originating Change Review. Another frozen A/B/C generation
requires exact owner recovery authorization after deterministic/readiness
qualification; “Continue” is not that authorization. No extra run or optimization
loop, completion, rollout or roadmap advancement follows.

Writing reconciliation: rewrite “hidden custom injection” as “model-bound context
without a chat message”; this states the observable boundary rather than relying
on Pi's display label. Retain native correlation, uncertainty, lease safeguards
and exact lifecycle/model limits because simplifying them would change meaning.


## CGF-PRIVATE-CONTEXT bounded Plan Review

Reviewed the completed correction at `1ad62e6f` against CGF-PRIVATE-CONTEXT and the
original objective. Automatic inherited Update handoff; bounded, context-integrated
Focused review. Current status/strict validation, exact source host mappings,
request-context API, changed proposal/design/deltas/tasks and preserved evidence
were inspected. No isolated reviewer or new model request was launched.

Stage 1 challenged hidden-message assumptions, observational versus system role,
request-only versus native history, receipt ordering/duplicates/uncertainty, replay
behavior, failed projection across reopen and single-use question evidence.
Stage 2 finds the plan stable for Tasks 58.1–58.3: supported context projection is
not a chat event; non-chat native receipts preserve exact bounded evidence without
a second state store. One receipt per preparation, verified before contextual
reuse, must not claim provider transmission/acceptance. Existing privacy, source
integrity, native binding and failure/consumption protections remain mandatory.
The new governed-work scenario belongs to canonical delivery surfaces, not the
accepted-operation requirement; that attachment was reconciled before review.

This approves bounded implementation only. Model rerun authority remains absent;
V3 comparisons are ineligible and HA1–HA3/default/completion remain independent.
Return: Execute private projection, native receipt/question adaptation and exact
SDK/Paseo presentation checks, then originating Review for remaining evidence gates.


## CGF-PRIVATE-CONTEXT bounded Change Review return

Preflight fixes reviewed plan `fff19db8` and delivery `32e314f4` on the canonical
change branch/worktree. Automatic Execute handoff; bounded private-delivery
correction, context-integrated Stage 1 and presiding Stage 2. Review inspects the
changed adapter/receipt/question helper, four continuation declarations exposing
already-collected branch evidence, affected source/docs/projections, actual SDK
synthetic capture and installed Paseo mapper checks. Remaining comparison proof
is explicitly outside completed private-correction scope; no whole-CGF stable
or acceptance claim is made.

**Stage 1 / AE1–AE5 affected checks.** Context hook projects one ephemeral
observational body without returning a persistent guidance message. Real SDK
requests contain current context; actual native message events/conversation do
not. Non-chat receipts bind preparation/source/session/worktree/ancestry and
body size/digest, explicitly withholding provider-acceptance/durability claims.
Duplicate, absent and ambiguous receipts fail closed; failed/missing projection
and reopen do not recover stale determination/question authority. Exact question
consumption, renewal and failure/interruption tests remain passing. Actual
installed Paseo live/history methods receive no guidance/failure text from the
private path; both emit the old display:false message in the positive control.
65 focused and 25 fast/fact-catalog checks, strict validation, generation/parity,
links and diff checks pass. Runtime/spec source mappings and pending HA inspection
remain distinct from synthetic proof.

**Stage 2 disposition.** CGF-PRIVATE-CONTEXT is resolved for the deterministic
qualified-host contract scope. Stdin syntax is corrected mechanically. This
does not repair V3 semantic failure, support a new comparison/default claim,
prove live provider acceptance, satisfy HA1–HA3 or authorize completion. V2 and
V3 are byte-unchanged from their preserved checkpoints. No third-party patch,
provider-specific rewrite, daemon/service, mutable pending store or extra model
run was added.

**Open gate: CGF-COMPARE-RECOVERY.** Required semantically eligible A/B and
same-checkpoint C/B evidence is still missing. Existing authority allowed one
three-arm generation, which failed; “Continue” authorized the private correction,
not another run. The exact next owner decision is whether to authorize one new
frozen A/B/C generation after no-model readiness, three fresh sessions, unchanged
five prompts/fixture bytes, Pi 0.84.4/Paseo 0.8.0, openai-codex/gpt-6.1-sol/low,
same settings/environment, one B reused for both comparisons, no pilot/retry/extra
run, finite owned cleanup and semantic admission before efficiency. Historical A
remains f176e039; corrected B/C use the private implementation checkpoint and a
faithful current transport-only instruction-control overlay. Otherwise keep
comparison/Human Acceptance/completion blocked; do not optimize or run again.

Writing reconciliation: the owner-facing return says “guidance reaches only the
model, not agent chat; tests pass; a new comparison needs your approval.” Exact
qualification limits and the requested single-generation authority remain intact.


## CGF-THREE-GATES — approved testing-process correction, Stage 2

Owner approved three ordered gates: mechanical equality of injected/manual
Governance content; live correctness using the previously approved scenario;
comparative evaluation only afterward. Owner separately required actual
transcripts to check the approved agent journey and approved live-transcript
review before comparison. Repeated “Approve” now authorizes the recommended
reconciliation in the existing plan; it is not immediate dispatch or HA.

Accept as a bounded evidence-strategy correction. Change Update reconciles
proposal, design, qualification delta, tasks and Evidence/Documentation Plans.
Mechanical parity must cover matched state/source/observations and exact selected
action/instructions/facts/rules; only explicitly enumerated transport recording
metadata may differ, never extra semantic instructions. Existing SDK/host
visibility tests do not prove comprehensive parity. Gate 2 uses the existing
approved live journey/scenario, frozen to an exact locator/checkpoint before
dispatch, with complete prompts/tools/results/replies/failures and separately
labelled internal context. No invented scenario or synthetic-as-live transcript.
Owner transcript review of journey fidelity gates Gate 3, independently of HA.
A mismatch or missing evidence stops progression. Redactions must be explicit
and cannot conceal behavioral differences; do not capture private reasoning.
Retain V2/V3 and all unaffected evidence unchanged. Gate 3 retains frozen A/B/C,
one B for both comparisons, exact dispatch permission and no automatic retries.

Return: Change Update → bounded Plan Review. No implementation, live/comparative
dispatch, Human Acceptance, completion or roadmap effect follows from this
planning correction. Writing reconciliation leads with the actual progression
and transcript-review stop, retaining exact authority and evidence distinctions.


## CGF-THREE-GATES bounded Plan Review

Automatic Change Update handoff at `4b1059f0`; bounded context-integrated Focused
Plan Review. Reviewed the actual proposal/design, qualification delta, Task 57.2
admission and new Tasks 59.1–59.3 against the owner's approvals. Strict validation
passed; runtime, tests, evaluation fixtures and roadmap are unchanged. This review
creates no test execution or result.

Stage 1 challenged parity-oracle independence, overly broad normalization,
extra adapter guidance, mechanical-versus-live evidence, unqualified previous
scenario selection, transcript completeness/redactions, invisible model context,
owner review timing and no-pilot/comparative authority. Stage 2 finds the plan
stable: compare actual manual execution with applicable injection under matched
conditions; only enumerated recording/transport metadata can differ. Additional
semantic wrapper guidance must be exposed, not normalized away. Existing native
pending-question exceptions remain intact; a no-injection question-continuation
turn does not require a fabricated manual call merely to create comparison output.
Live scenario identity and exact run permission must be qualified before dispatch;
ambiguity stops that work. Actual transcripts, separately labelled context and
per-turn journey evidence reach the owner before comparative admission. No score,
synthetic capture or plan approval substitutes for that review or HA1–HA3.

The planned correctness gate is not an unapproved exploratory pilot. Existing
comparison design, recovery permission, finite stop/cleanup and no-retry limits
remain in force. Old failure generations are preserved. Ready for the separately
qualified mechanical parity implementation; no current claim that parity or live
correctness has passed, and no model/comparative dispatch is authorized by this
planning result.

Writing reconciliation retained precise parity, transcript, authority and stopping
conditions after shortening the practical handoff to “the plan is updated;
mechanical parity is next; no tests have been run.”


## CGF-GATE1 — bounded mechanical delivery review

**Preflight:** automatic frozen Task 59.1 correction handoff from Execute at
`9f34cef4`, stable plan base `c8e331a0`, prior deterministic delivery review
`d0d605b2`. Exact target, canonical non-primary worktree and actual Paseo session
placement requalified. Coverage bounded; Focused context-integrated Stage 1,
no isolated dispatch. Scope: adapter transport string, canonical establishment
contract/four existing include declarations, affected generated previews, runtime
and testing guides, matched parity test and actual synthetic captures. No change
to lifecycle, schema, native-history architecture, plan, prior experiments or
roadmap. This reviews the completed correction, not the incomplete whole change.

**Stage 1:** independently challenged added guidance, common-source ownership,
manual-oracle independence, baseline identity, hidden metadata instructions,
fact provenance/large-value digests, source binding, receipt/body correlation,
private delivery, synthetic/live distinction, unnecessary apparatus, documentation
entry links and retained failure evidence. The same native session returns to
its actual saved leaf/ancestry before injection; both transports execute, not
merely compare calls to a duplicated renderer. Complete semantic text and runtime
output hashes match for five states; all fact fields except observation time
match. The finite two recording lines and exact transport label are checked,
not arbitrarily stripped. Independent inspection verified five body/receipt
byte/digest bindings and every manifest source/artifact hash. Shared contract
has a resolvable establishment link when included in continuation, not a false
“above” reference. Generated previews, real SDK synthetic-stream and installed
host mapping evidence cover the directly affected consumer paths.

**Verify dimensions:** completeness is 23/27 tasks; 57.2, 57.3, 59.2 and 59.3
remain critical whole-change completion gaps. Task 59.1 alone has complete scoped
proof. Correctness is supported within those mechanical conditions, not live
owner/model compliance. Coherence preserves approved shared assembly, private
projection, semantic judgment and independent admission without another store,
service, renderer or generic harness. No skip_specs contradiction; no delta
changed in delivery. Archive-applicability/acceptance readiness is not opened.

**Stage 2:** CGF-GATE1 resolved within deterministic proof scope. Accept the
canonical contract relocation as the smallest complete remedy: deleting guidance
alone would break direct continuation submission, while an adapter-only contract
fails parity. Existing declaration includes and finite source validation suffice.
No roadmap change. Preserve failed baseline, gzip byte-exact assertion-failure
log, V2/V3 and prior reviewed safety evidence; recaptured private output/receipt
proof owns the current body. Unchanged 23 isolated-review results are reused,
not a claim that their combined run passed. No new blocking scoped defect.

Live correctness has not run. Obtain exact permission for one existing approved
live journey after freezing its checkpoint/readiness; do not silently invent a
scenario or equate obsolete prepared snapshot-era examples with the current
journey. Present actual prompts/tools/results/replies/failures with internal
context separate for owner journey review before any comparison. Comparison
recovery/dispatch and HA1–HA3 remain independent and pending. No completion,
default promotion, push or roadmap advancement follows from this scoped result.


## CGF-LIVE-01 — stale in-turn confirmation projection

Automatic bounded observation handoff from the completed, failed live run;
context-integrated Focused review, not whole-delivery acceptance. Source
`db5d766d`, frozen apparatus `14949741`; complete transcript, separate internal
context and cleanup receipt in `evidence/cgf-live-correctness-v1/`. No reviewer
or replacement subject dispatched. Exact-version preflight and Apply repeated;
59.2/59.3/57.2/57.3 remain incomplete. No roadmap change.

Stage 1/2 inspect native successful OPERATE validations against repeated request
projection of the prior change/GOVERNED preparation. Turn 5 never performs Git
status and is canceled at the finite call guard. The context observer returns
nothing; captured guidance is not a tool result or agent reply. No efficiency or
causal-isolation conclusion follows. Accept this as a blocking implementation
finding: currentDelivery is not retired after an in-turn valid determination,
so subsequent requests append stale transition instructions after new results.
This deterministic delivery defect is distinct from V3's inline-JSON failure.

Recommended bounded correction: retire the prior preparation projection when an
actual native establishment has validated a new determination, without inventing
history/durability or replacing semantic judgment. Cover subsequent model-request
context after successful validation (including unrecorded/oversize current valid
results where applicable) with the existing SDK/native fixture. Preserve fresh
next-turn behavior after recording failure, private failures, independent workflow
admission, receipt truthfulness, first-request parity and single-use questions.
Do not add another source collector, state store, provider rewrite or generalized
harness. Recheck affected deterministic delivery/parity/host claims before any
separately authorized replacement live run. If realization needs protected plan
change, return through Update/Plan Review; otherwise use exact bounded Execute
correction followed by originating Review. This record authorizes no correction
or model retry by itself.

Disposition: live correctness failed; comparative evaluation blocked. Preserve
this negative generation unchanged. Present the actual transcript for owner
inspection, obtain exact correction authority before implementation, and require
separate exact successor run permission later. No HA, acceptance, promotion,
completion, roadmap effect or automatic retry. Mechanical parity stays supported
only for its matched preparation cases; whole multi-request correctness remains
contradicted by this observation.


## CGF-LIVE-01 — deterministic correction reviewed

Owner authorized only bounded correction, not a replacement live run. Automatic
frozen correction handoff `891ad027`, reviewed baseline `6cc412d7`; bounded
Focused context-integrated review. Exact-version preflight/Apply passed;
23/27 complete, no new task completion or whole-change acceptance. Inspected
adapter validation/identity-check order, no-invocation branch, append uncertainty,
source/receipt ownership, the new regressions and exact captures, affected guides
and generated HTML. No reviewer, provider or model dispatch.

Stage 1 challenged premature retirement, semantic validation versus append,
reusable history after failures, oversize current state, ordinary-tool/retrieval
behavior, first-request parity, private delivery, native single-use questions,
proportional proof and causal overclaim. Typed native determination/context checks
precede retirement; recording is separate. The null-invocation typed result branch
also retires valid current preparation while suppressing history reuse. Three
append outcomes remove old context without another receipt; ordinary tools and
retrieval retain it. Oversize validity and next-turn fresh behavior are exercised.
41 runtime tests include five-state exact parity, refreshed SDK/private-host proof
and existing question/failure protection. Independently verified manifest hashes,
three retirement observations and preserved plan/failed-generation/roadmap paths.
No second collector/cache/store/renderer, provider rewrite or new framework.

Stage 2 resolves the deterministic stale-replay implementation surface of
CGF-LIVE-01. Mechanical correction is supported within the tested conditions;
live correctness remains failed and unqualified. The failed run is not rewritten
as a pass, and looping's causal attribution is not claimed as clean isolation.
No plan/roadmap change or skip_specs contradiction. Documentation states the
model-request lifetime and semantic-validity/recording distinction; regenerated
source identity is current. Whole Verify remains incomplete for 59.2/59.3/57.2/57.3;
archive applicability and HA readiness are not opened. Only a separately approved
single replacement live correctness run after fresh readiness can close 59.2,
followed by owner actual-transcript review before any separately permitted
comparative generation. No automatic live retry, comparison or acceptance follows.


## CGF-LIVE-02 — private-profile tool dependency and missed stop guard

Automatic bounded observation handoff `614422ae`; source `72990318`, frozen
apparatus `5a691cd8`. Focused context-integrated review of the actual transcript,
separate request context, protocol/readiness/runner and source/status checks.
Fresh preflight/Apply repeated. No child reviewer or extra model dispatched.
Manifest hashes verified; prior failed runs, product, tasks and roadmap preserved.

Stage 1 observes all five semantic outcomes and native frames match the fixed
journey: three explicit establishments, healthy no-retrieval continuations and
one OPERATE establishment followed by actual Git status. Post-validation requests
contain no prior CGF preparation, supporting CGF-LIVE-01's correction in this
actual run. Owner receives the complete visible transcript, not just this result.
No whole-change acceptance, efficiency or clean causal claim.

Blocking counterevidence: Turn 1 Pi find reports isError true, “fd is not available
and could not be downloaded.” Agent recovers with shell find. Fresh private profile
copies auth/model catalog but not the cached tool binary. Readiness validates
registration, not operation/dependency. The runner checks assistant errors/aborts,
not tool-result errors, so subsequent prompts ran despite the stated failure stop.
Presiding Stage 2 rejects clean qualification; mechanically-complete is not passed.
Task 59.2 remains open, owner journey review/comparison admission not satisfied.

Read-only local inspection found the already-existing executable
`/home/ubuntu/.pi/agent/bin/fd`; no download/install/upgrade occurred. Recommend
bounded apparatus-only remediation: expose that existing cached dependency in the
fresh private profile, pin/recheck its identity and actual find availability before
creating/dispatching a subject, and detect native tool-result isError in the existing
polling/cancellation path before admitting further prompts. Use existing known-answer
parser/guard checks, no new framework or paid pilot. Do not modify this frozen
failed generation retrospectively, change the five tools/prompts, patch Pi/Paseo or
add a network dependency. Another model run still requires separate exact authority.
If cached dependency qualification fails, stop rather than download or substitute.

Parent-relative reset: the unresolved decision is the existing five-turn live
correctness gate. New evidence establishes actual retirement/OPERATE behavior;
this apparatus defect does not justify more product redesign or a larger harness.
Two small readiness/stop checks directly address the exposed failure. No broad
rerun, matrix, helper platform or optimization loop is justified. Apply no roadmap
change. Obtain bounded correction authority and preserve both negative live
packets; comparative testing, HA1–HA3, completion and promotion remain excluded.


## CGF-THIN-LIVE-01 — cached instructions, not on-demand preparation

Source: actual one-run thin-generation transcript, delivery c00e1829, mechanically
reviewed source 189897e1; automatic bounded Change Review, context-integrated.
All five semantic Governance outcomes are supported; zero tool errors, unchanged
follow-ups have zero calls, validated submissions retire stale projection and real
Git status occurs. The restored thin guidance arrives on healthy turns.

However, changed turns 3/5 submit complete state directly, without separate explicit
full-instruction preparation. Initial full establishment instructions remain in the
same native conversation. The current design/delta mandate on-demand preparation
for changed/uncertain determinations. Therefore this run does not demonstrate that
sequence; its mandatory-retrieval claim is contradicted in these two live transitions.
Mechanical serving/retirement proof remains valid; this is not a runtime error or
proof that instruction reuse is unsafe. Do not invent model reasoning from absence
of retrieval, rewrite evidence, infer full-policy qualification, or automatically retry.

Disposition: proof/adherence gap blocks unqualified restored-policy admission, not
reporting the five correct outcomes. Owner reviews the actual journey and decides
whether already-served full instructions may be reused on a clear change. Any
protected clarification uses Plan Review Stage 2 -> Change Update -> Plan Review;
any implementation follows qualified Execute and originating Review. Retain all
old/new captures; no new run unless independently necessary and explicitly approved.
No roadmap change, HA/acceptance/default/completion effect. Tasks 59.2/59.3/57.2/57.3
remain open, not silently closed by mechanically-complete status.


### CGF-THIN-LIVE-01 current correction disposition

Current-source v4 evidence at b9eefe94 resolves the procedure-adherence gap within
the same five-turn journey. All four procedures explicitly require fresh preparation
without state despite cached results. Turns 3/5 each show native prepared invocation
(with current branch/target-catalog observations) before established determination;
no direct-submission bypass. Healthy turns 2/4 still have zero calls. All five outcomes
correct, zero native tool errors, actual Git status and unchanged subject fingerprint.
Old v3 observations remain historically narrower and unchanged. This is instruction-
level compliance in tested conditions, not hard runtime interception, changed-facts
concurrency proof, global freshness, all-mode live qualification or efficiency proof.
Owner actual-transcript review, HA/comparisons/default/completion remain separate.
No further model run needed or authorized for this correction. No roadmap change.


## CGF-LOCAL-TARGETS — current-source local discovery correction

Owner-authorized bounded plan correction/implementation, delivery cbc716e3;
source scopes and preserved proof in evidence.md. Stage 1/2 support within tested
conditions: all eight available registered same-repository checkouts captured with
uncommitted markers, actual branch/root/title provenance and selected archive rechecks;
missing/unsafe/foreign source distinctions are explicit. Shared presenter explains
Bugs/Features as improvement proposals, brackets as actual observed placement, and
unlabelled rows only with positive default evidence. All observed branches are retained,
not only expected canonical names. No remote fetch or other-worktree mutation.

Known absent /tmp/osgk-install-d09QOa registration is a visible absent-source note,
not unknown-read failure or claimed captured checkout. No automatic metadata cleanup.
Present unreadable/unsafe/foreign roots remain incomplete/fail closed. Current native
question/private/receipt/preparation/retirement semantics remain; no model run performed.
43 runtime/3 catalog-distribution checks and refreshed parity/privacy plus actual local
snapshot suffice for this bounded correction. Prior live observations remain their
old exact sources, not new live-display passes. Owner target-list inspection remains
next; HA/comparisons/default/acceptance/completion/roadmap gates unchanged.


## CGF-COMPACT-TARGETS current correction disposition

Owner directed removing branch duplication/nonessential information. Current delivery
4fe73e7d implements stable reviewed presentation priority: confirmed configured default
(local or fetched origin alias) first, then one evidenced own/local/remote fallback.
Full local worktree/ref provenance unchanged; no silent target removal or branch/authority
invention. Remote-only location remains qualified; default/detached/unknown and incomplete
scope are truthful. Inherited/evaluation branch lists and duplicate local/origin names
stay in audit. Known absent registration note shortened, not falsely claimed inspected.

Stage 1/2 supported within tested conditions: 45 runtime/3 catalog-distribution checks,
refreshed five-state native parity/SDK-host privacy, same-source rendering retains all
39 displayed identifiers and removes 76.36% characters (12,080 -> 2,856). No provider
usage/latency/causal injection claim, model/fetch run or other-worktree mutation. Old
source captures unchanged. Representative labels are not unique/admitted locations.
No open bounded implementation defect; owner inspect current list next. Independent
HA/comparisons/default promotion/completion/roadmap acceptance remain separate.


## CGF-CONT-REF-01 — remove redundant continuation rule references

Owner explicitly approved removal following the explanation. Stage 2 classifies
this as bounded continuation-presentation correction: all four declarations become
`rules: []`; procedures/facts/routes/validators stay unchanged. Establishment retains
mode/frame and transition rules; shared workflow rules remain applicable through AGENTS.
No missing rule is treated as waived. Preserve all historical captures. Update the
existing thin-continuation delta wording/task; Plan Review gates Execute and return
to originating Change Review. No model dispatch, owner journey approval, HA or roadmap
effect. Current comparative freeze pins earlier source and is not current-source proof.


### CGF-CONT-REF-01 — bounded originating Change Review

Automatic Preflight uses delivery bf2c0853, base 37857736 and exact Execute scope
packet. Bounded context-integrated Stage 1: inspected all four declarations, generated
consumers, changed test, delta/task coherence and raw TAP. Removed only declared rule
locators; procedure content and all classification/transition/permission obligations
remain. Generic reference support/anchor validation is not weakened. DIRECT's necessary
inline scope safeguard preserved. Existing native parity/privacy tests pass under current
rendering. No runtime redesign, acceptance inference or new evidence apparatus.
Stage 2 resolves CGF-CONT-REF-01 within tested deterministic conditions; Task 63.1
complete. No roadmap change. Prior historical/live captures retain source scope; current
comparative freeze is older-source unused staging, not latest proof. Task 59.3, comparisons,
HA1–HA3 and whole-change acceptance remain pending; no dispatch authorized by this request.


## CGF-COMP-FOOTER-01 — comparative response conformance

Automatic bounded originating Change Review Preflight: exact frozen v5 apparatus,
current B/C c1aaed1f, historical A f176e039, no retry, actual native logs/usage and owned
cleanup. Context-integrated Stage 1 inspected all replies, calls/results, frame records
and preparations; core five meanings supported with no errors/mutation. Stage 2 records
open shared-workflow footer failure: B abbreviated/omitted required footer; C did not
use pure renderer although visible format complete; historical A final footer absent.
Do not admit compliant-efficiency/default claims based on reduced policy work. Actual
counts retained as descriptive only. Comparative permission authorizes observation, not
automatic new hardening, changed plan or repeated paid generation. No roadmap change.
Independent HA1–HA3/whole-change acceptance and eligible analysis remain pending. Next
decision: whether to authorize bounded footer-conformance correction before considering
another comparison; no automatic retry or additional standalone live test.


## External comparative review assignment

Human request authorizes external Change Review Stage 1 for completed comparative
observations, not implementation or another run. Local Preflight confirms canonical
non-primary session placement, supported OpenSpec status, source 3960d40b and exact
record/export scope. Preserve delivered comparison and hypotheses as review input,
not conclusions the advisor must endorse. Export verification proves visible native
entry equality/order against previous capture. Reviewer should independently assess
method fairness, raw token/cost arithmetic, work attribution, core correctness versus
footer/other policy conformance, consequence severity and smallest justified follow-up.

No automatic presumption that footer defects explain all performance differences,
require another paid run or justify broader runtime machinery. Seek correction-ready
realization only where supported, with affected/preserved surfaces and cheapest local
checks. Existing core/private/parity/lifetime/catalog evidence stays source-scoped;
no new runtime, task or spec change in this assignment. Local Stage 2 must qualify
returned advice; HA1–HA3/whole-change acceptance remain pending. Owner-approved viewing
waiver is not personal transcript observation. No roadmap effect. One non-force branch
publication is qualified only after ancestry, remote identity, sensitive/new-history
inspection and exact independent tip read-back. Transient handoff is not versioned.


## Compact frame assessment — external Plan Review Stage 2

Source: owner-supplied External Governed Work Packet, external Plan Review Stage 1 at `44204cb58d5f7e74c5bf09ffbdf0ae4621869d8a`, Domestic0641/openspec-governance-kit, PR-KERNEL-01–09. This is human entry and external advisory analysis, not an internally isolated reviewer run. The owner first approved continued assessment, then explicitly answered “Yes” to the local planning-only correction briefing and its sequence: record Stage 2 → Change Update → Plan Review → stop before Execute. The packet's architectural decisions are adopted; no implementation or run authority follows.

### Applicability and readiness

The inspected checkpoint is exact clean HEAD on the unique registered non-primary `change/confirm-governed-frame` worktree. Actual startup cwd and PASEO_AGENT_CWD match. OpenSpec 1.8.0 preflight/Doctor are healthy; Status reports repo-local spec-driven proposal, design, three nested delta files and tasks complete. The full Apply ledger is 30/31 complete, with only 57.3 open. One Documentation Plan and one Evidence and Acceptance Plan with sequential AE1–AE5/HA1–HA3 exist. Direct accepted-scenario comparison retains all four MODIFIED owners (22, 17, 11, 4 accepted scenarios); strict validation passes. Complete-plan readiness nevertheless fails current correction coherence: runtime ordinary/thin requirements, qualification acquisition, governed continuation/minimum-context and current design mandate the preparation-first architecture the owner has replaced. Route: Change Update, not Initiate or Execute.

Coverage is bounded to instruction selection/progressive disclosure and directly affected planning/proof. Focused challenge is proportionate: permission boundaries and source projections interact, but exact advisory drafts and local source checks bound the risk; source/session/history/schema/storage and receiving gates remain stable. Human entry stays context-integrated. No redispatch or repeated external reasoning is needed.

### Disposition and governing response

Accept PR-KERNEL-01–08 as one blocking plan correction: current requirements would force Execute either to retain superseded behavior or invent replacement protected meaning. Preserve the supplied substantial realization in existing design sections and reference it precisely from tasks. PR-KERNEL-01/06 retain distinct compact Establish and common Continue, add exceptional Resolve, and keep four mode-specific after-validation contracts. PR-KERNEL-02/03/07 adopt one compact canonical governed-routing section with ordinary mode/target/entry/transition/scope/provenance semantics and mandatory escalation; full definitions stay authoritative. PR-KERNEL-04 moves detailed pending-question/permission/inspection/stop meaning substantially intact to Resolve. PR-KERNEL-05 removes unconditional model-visible normal catalog acquisition while preserving native qualification. PR-KERNEL-08 synchronizes compact/full feedback routes: complete plan → Plan Review, incomplete implementation → Execute, completed delivery → Change Review; feedback itself approves no correction.

PR-KERNEL-09: accept the boundary with no architecture remediation. CGF-COMP-FOOTER-01 remains open and independently owned; no interception, append, response rewriting or footer state mechanism enters this correction. Any final paid comparison remains separately authorized after stable delivery, deterministic proof and independent footer disposition. Historical v5 remains descriptive evidence and cannot prove future performance.

### Current-host checks and minimum sufficient result

command.mjs independently ensures target.catalog whenever submitted workingMode is governed, calls qualifyTarget with authorizedEntry, resolves the entry, compares selectedTargetEvidenceFromCatalog against a fresh selectedTargetEvidence read, and refuses changed selected sources. This does not require a model-visible preparation catalog. Current routes still select Establish for prepared and four Continue actions for observed states. Existing Establish contains the full reviewed question and reply block. These inspected facts support the packet's main dependency; they are not future implementation proof.

Objective: Item 1's useful safe per-turn confirmation with less repeated reconstruction. Baseline: distinct fresh-state assessment and current-state applicability assessment, one small shared rule body, complete fallback and existing validation. Merely trimming current prose leaves preparation-first changed-state work intact; one universal action obscures fresh versus reusable context; four continuations duplicate ordinary judgment. Reconcile: seven current actions with one common kernel; retain Resolve for discovery/ambiguity, native qualification for mechanical safety and after-validation modes for genuine consequences. No new framework, CLI operation, store, provider integration, target index or workflow engine is justified. This fits roadmap Item 1 without changing its outcome, sequence, dependencies, status or promotion rule; no roadmap mutation.

### Confirmed correction, paths and evidence

Owner-approved before/after: ordinary Establish and Continue receive the same small rules instead of full fresh Establish/four thin continuations; clear sufficiently authorized fresh/changed states may directly submit instead of mandatory full preparation; unresolved material choices use full Resolve through existing establish-without-state; full definitions and native target evidence remain. Change Update edits only existing proposal.md, design.md, tasks.md, specs/agent-action-runtime/spec.md, specs/governed-work/spec.md, specs/governance-action-qualification/spec.md and findings.md/evidence.md. Production declarations/procedures/routing/managed entry/docs/tests are future delivery surfaces, not authorized writes now. The complete supplied realization must be preserved locally at design.md#compact-frame-assessment-with-full-resolution-fallback, including drafts, mutation manifest, preserved rules, Documentation Plan and proof matrix; tasks may not leave choices to Execute.

Preserve source-scoped schema/frame, native session/source/worktree/history, private injection/receipts, question consumption, collectors/archive qualification, direct stdin validation, after-validation and recording/effect evidence where consumer assumptions survive. Reopen routing, shared kernel delivery, no normal catalog, clear changes/uncertain fallback, preserved Resolve questions, synchronized feedback routes, manual/automatic parity, generated consumers and source/link/distribution integrity. Use existing focused tests and inspection, not ordinary prose assertions as agent-judgment proof. Character size is descriptive only; no token/cost prediction. HA1–HA3 remain later independent decisions; retain unaffected observations and prepare only invalidated ones.

No divergence from the packet's architecture is selected. Mechanical path/anchor adaptation is allowed; unresolved semantic choices return to Review. Stage 2 authorizes the exact approved Change Update → Plan Review sequence and stops before Execute; final comparison, publication/default, Human Acceptance, whole-change acceptance, completion and archive remain excluded.


## Compact frame assessment — Plan Review return readiness blocker

Automatic return from approved Change Update 6756fb851ab4e0a11cc46be574cd3c14424e6fcc, immutable source 44204cb58d5f and Stage 2 authority predecessor 1664bcd1. Unique canonical non-primary branch/worktree and actual Paseo session placement match; clean entry. Fresh exact OpenSpec 1.8.0 Preflight/Doctor and strict validation pass; structured Status reports proposal/design/three nested specs/tasks complete; full Apply ledger is 30/39, including eight pending 64 tasks and unchanged 57.3. One correctly placed Documentation Plan and Evidence and Acceptance Plan, AE1–AE5/HA1–HA3, delivery-only new tasks and local realization locators are present. Direct changed-operation reconciliation and retained accepted scenarios pass. Complete-plan readiness result: failed whole-plan archive applicability, not stable/Apply-ready. No rigor selection, fresh Stage 1 dispatch, acceptance preview, implementation admission or acceptance is claimed after this failure.

### Newly exposed planning defect — proof-gate delta operation

Source: current local direct inventory inspection, not a new external PR-KERNEL finding. In specs/governance-action-qualification/spec.md, “Governance qualification uses ordered proof gates” follows the REMOVED Requirements section. OpenSpec Show classifies it as REMOVED, but current accepted governance-action-qualification has no such requirement. The body instead defines retained mechanical parity → separately authorized live correctness → owner transcript review → comparative evaluation, with three substantive scenarios. Strict validation passes despite this incompatible archive operation. Exact block is unchanged from advisor-inspected 44204cb58d5f; it was not introduced by this Update and previous green results do not establish correct operation ownership. Deferral cannot support current whole-plan readiness because the malformed removal is a schema-reported delta and remains in the prospective archive inventory.

Stage 2 recommendation: one narrow plan correction, pending owner decision. Move only this unchanged requirement/body/scenarios into the existing ADDED Requirements section, retaining all three ordered gates, transcript/authority/privacy semantics and no-run/no-acceptance boundary. Do not change the requirement's substance, add another gate, alter experiment permission or touch production. Affected path: existing specs/governance-action-qualification/spec.md plus findings.md/evidence.md decision/check records. Validate Show now identifies a genuine addition instead of absent-owner removal; repeat direct accepted-owner/scenario reconciliation, strict validation, links and diff checks. Route exact approved repair through Change Update → Plan Review, then stop before Execute. Existing compact-frame realization remains settled; this placement correction need not reopen it. This extra affected operation was not in the disclosed architectural correction, so no silent edit is made. Do not treat identification or recommendation as authority.

Current result: the approved compact-frame planning edits are preserved and their scoped checks pass, but the complete corrected plan remains blocked on this exact separate decision. CGF-COMP-FOOTER-01, paid/final comparison, HA1–HA3, whole-change/default acceptance, completion and archive remain independently open. No roadmap effect is proposed or applied.


## Proof-gate delta placement — owner-approved Stage 2 correction

The owner answered “ok” to the exact stopped-review repair request at 04e375f1118b0eab74a5ca41df300c832c1f053c: move “Governance qualification uses ordered proof gates” with unchanged body and three scenarios into ADDED, then Change Update → Plan Review. Accept the newly exposed operation-placement defect as one blocking plan correction. Only specs/governance-action-qualification/spec.md and findings.md/evidence.md are authorized. The intended ordered parity/live/transcript/comparison meaning remains unchanged; no extra gate, implementation, model generation, acceptance, archive or publication is approved. No roadmap effect. This is restoration of already-described gate meaning, not a new instruction architecture or proof obligation. The compact-frame realization remains settled.

Admission: clean exact 04e375f1 in the canonical non-primary change worktree, actual startup/PASEO_AGENT_CWD matching; fresh exact OpenSpec 1.8.0 Preflight/Doctor and repo-local Status qualify existing artifacts. Required checks: exact moved-block identity, all operation owners/applicable complete accepted scenarios, Show addition/removal classification, strict validation and diff/links. Return automatically to Plan Review and stop before Execute. Preserve all relied-upon predecessors and historical captures. No new task is needed for this planning-only move.


## Compact frame assessment — corrected Plan Review stable result

Automatic return from a56db29fdd76ee4d7e2b5bdb7b9162006ced7352, with immutable compact-frame planning source 44204cb58d5f, architectural Update 6756fb85, stopped review 04e375f1 and exact repair authority 9028be20 preserved. The owner approved only the planning-and-review sequence and explicitly stopped before Execute. Clean canonical registered non-primary worktree and actual Paseo session placement match; fresh exact OpenSpec 1.8.0 Preflight/Doctor/Status pass. Schema-reported proposal/design/tasks and all three nested delta files are complete. Independent complete-plan readiness result: ready after the exact proof-gate relocation. One canonical Documentation Plan and Evidence and Acceptance Plan, full AE1–AE5/HA1–HA3 labels and all 39 CLI-tracked tasks reconcile; 30 historical tasks complete, eight prospective 64 tasks plus 57.3 open. No accepted scenario omission or nonexistent removal owner remains.

Coverage is bounded and rigor Focused, context-integrated. The applicable external Stage 1 supplied exact architecture realization; local gap checks confirm native submission independently gathers/qualifies catalog and selected-target evidence. Earlier readiness failure withheld successor stability and dispatch; this return assesses the corrected complete plan, not a fresh remote or internally isolated run. The only follow-up defect batch relocates an unchanged requirement/body/scenarios; no new protected meaning or apparatus is added. No further correction batch is selected.

### Independent scoped challenge and disposition

The plan coherently replaces four continuation contracts with common Continue while retaining distinct fresh Establish and exceptional full Resolve. One governed-routing compact owner supplies ordinary four-mode, target/entry, transition approval, provenance/non-authority, continuation and immediate restriction meaning. Both ordinary actions include the same source; clear complete authorized fresh/changed states directly validate, while identity/permission/applicability uncertainty uses full Resolve. Complete definitions remain authoritative. Resolve preserves the reviewed question marker, narrow-inspection/dependent-pause/no-parallel-work rules, proposal-only approval, rejection/unclear handling and single-use native no-resurrection mechanism. Native schemas/source/session/worktree/ancestry/target-entry/archive/stability checks, private injection/receipts, after-validation consequences, entry-versus-progress and independent workflow gates remain. No code-selected owner intent or implied action scope is introduced.

The current design marks predecessor instruction-policy drafts as superseded rather than leaving conflicting future requirements. Actual proposal/design/spec/tasks agree on the seven current actions, no ordinary catalog, direct clear changes and mandatory uncertain fallback. The eight concrete new tasks reference repository-local complete drafts, delivery file/route manifest, preservation and proof obligations; a repository-only executor need not rediscover architecture or retrieve the external conversation. They are delivery/evidence-preparation units, not review/HA/archive checkboxes. Existing 57.3 freeze is explicitly reconciled without duplicate work. Full/compact feedback routes agree: complete-plan feedback and plan changes during delivery → Plan Review; incomplete implementation feedback → Execute; completed delivery → Change Review; explanation/feedback grants no correction authority.

Minimum sufficiency: the complete lower bound is two ordinary assessment starting conditions plus one full fallback and existing qualification. Merely shortening predecessor prose retains full preparation burden; one universal action obscures fresh versus reusable context; four continuations duplicate ordinary rules. Retaining Resolve, native validation and four after-validation modes protects concrete ambiguity/current-evidence/post-validation consequences, not future extensibility. This remains roadmap Item 1's useful safe session confirmation with unchanged strategy, sequencing, dependencies, promotion and lifecycle status. No roadmap mutation or later-item absorption. No new CLI/framework/service/store/provider/index/engine or footer interception is selected.

Documentation assessment: design owns one compact canonical section draft and full three procedure drafts, exact include/reference/fact relationships, mandatory fallback and direct native-validation distinction. Documentation Plan covers only directly affected managed entry/template, runtime/Pi/getting-started/testing guidance and generated owner/catalog/journey consumers, with fidelity/parity/anchor/link/distribution proof. Unaffected reviewed writing stays intact. Generated views are regenerated, not another semantic source. Separate actual planning-artifact inspection finds concrete before/after meaning, practical authority/exclusions, local draft/task locators and explicit historical precedence; no material comprehension defect remains. Future owner comprehension is not inferred from this inspection.

### Archive applicability and evidence/acceptance preview

Presiding Review repeats complete operation-owner and scenario comparison: Show is 79 operations (67 ADDED/four MODIFIED/eight REMOVED); every addition has a new title and all modified/removed accepted owners exist. Four complete MODIFIED sets retain 22/17/11/4 accepted scenarios, with 25/20/12/7 delta scenarios. Earlier baseline changes retain their reviewed semantic replacements; the compact-frame correction changes only previously authorized affected routing/ownership meaning. The proof-gate requirement and all three full scenarios are identical to the stopped source; moving it into ADDED restores intended archive meaning. Strict validation and diff checks pass. skip_specs remains absent/false because accepted behavior changes and three coherent deltas exist. No archive or accepted-spec mutation occurred.

AE1: finite routes/shared kernel/direct versus fallback content are feasible with existing focused runtime/projection checks and representative rule assessment. AE2: existing fact-selection/current qualification/stability fixtures cover no ordinary catalog without weakening native checks. AE3: affected native-path and Resolve question/consumption/retirement checks protect permission/privacy/recovery; reuse only unchanged claims. AE4: existing source/generation/managed/link/distribution checks plus draft/reader-path inspection prove documentation obligations proportionately. AE5: actual supported-route and future model-judgment claims retain source-scoped limitations and exact separate host/run authority; no deterministic or old v5 observation is promoted to future behavioral proof. Proof-method selection uses current source inspection and existing narrow fixtures, not another platform or broad matrix. A final paid comparison is optional and separately admitted only after stable delivery, deterministic proof and independent footer disposition; there is no automatic recovery/optimization loop or retrospective v5 rescoring.

HA1–HA3 preview only: after independent delivery review, owner management/compact-versus-full comprehension, actual authority/question/direct-change-versus-uncertain handling, and truthful normal-versus-Resolve facts inspection remain owner decisions. Preserve unaffected earlier observations and repeat only changed assumptions; no approval, personal observation or acceptance is inferred here. CGF-COMP-FOOTER-01 remains open and excluded from this architecture repair. Whole-change/default acceptance and completion remain unfinished independent decisions.

Stage 2 resolves the proof-gate placement blocker and PR-KERNEL-01–08's planning contradictions; PR-KERNEL-09's independent-footer boundary is preserved. Result: corrected plan stable and Apply-ready for a separately authorized execution gate, not implemented or accepted. The authorized planning-and-review sequence is complete. Stop before Change Execute as explicitly approved; no implementation, live/paid comparison, HA, publication, default promotion, completion or archive follows.


## Compact frame assessment — originating Change Review return

Automatic entry from complete Execute delivery 7d532403d590fcdd311ebab249c986db0261b921, stable plan f01bc21c. Prior bounded instruction-delivery review is 87cb9b99; later comparative v5 is preserved under its own observed outcome, not a stable compact delivery. Preflight independently verifies exact OpenSpec 1.8.0, healthy Doctor, canonical registered non-primary worktree/actual Paseo location and CLI 39/39 complete. The initial short-hash helper check refused exact-checkpoint matching; repeating with the observed full SHA passes, with no workspace mutation.

Coverage bounded, rigor Focused, context-integrated. Every correction effect is enumerated by the source manifest and 39-path execute diff. Risk: compact context must preserve permission and mandatory full escalation without weakening native target validation. Complexity: instruction selection and source/generator consumers change together, but the command retains existing predicates and changes only destinations. Uncertainty: deterministic parity and representative rules cannot prove future model judgment, footer conformance or performance. Reversibility: unpublished ordinary Git successor; immutable evidence remains. Invalidated claims: four-way/thin/preparation-first projections and dependent policy behavior; native machinery and historical observations remain only at unchanged scope. Alternatives: one full action would retain ordinary burden, four continuations duplicate rules, native collector/history redesign is unnecessary. Direct proof: 46 runtime/SDK and seven structural/catalog tests, source-bound captures and direct accepted-scenario reconciliation. No replacement-level runtime or new responsibility/storage/service effect; no isolation or reviewer-model selection applies to this bounded return.

Stage 1 Verify: completeness 39/39, all eight successor delivery units and 57.3 reconciled. Correctness: source inspection checks common kernel/manual-injected parity, direct versus Resolve selection, preserved native independent qualification/stability and question/receipt/retirement paths. Canonical definitions and delta replacement scenarios retain their detailed safeguards; feedback routes agree across compact/full tables. Coherence: finite membership from existing routes, no second rule/semantic adapter owner, no new state/effect/provider/CLI. Generator follows the same command/actions; mode illustration is explicitly synthetic and common Continue previews GOVERNED rather than inventing a fifth mode. Actual fresh/Resolve collector capture agrees with declared visible facts, while native validation remains distinct.

Documentation reviewed separately from task completion: actual compact section/three procedures match approved drafts with only stated editorial adaptation. Entry/templates are synchronized; runtime/getting-started/testing/owner-editing paths expose the ordinary-versus-full decision, direct validation and independent receiving gate. Generated links/source references resolve, four active continuation copies/pages are retired, route IDs remain valid predicate names, examples use stdin rather than inline state arguments. Full Resolve retains detailed clarification restrictions. Reader-path inspection and source comparisons support followability, not owner comprehension. No material correction finding or overbuild is identified in this bounded scope.

Stage 2: bounded corrected instruction delivery is stable within tested conditions. No roadmap-layer effect; Item 1 remains Active with its current Change Review pointer. This is not whole-change/default acceptance or a compliant-performance claim. AE5 changed-policy actual behavior remains inconclusive/pending; historical v5/footer findings are unchanged. HA1–HA3 remain owner observations, not inferred acceptance. CGF-COMP-FOOTER-01 and any future live/final comparison need their existing independent decision/authority/readiness. No model run, publication, completion or archive was performed or authorized by this review.


## CR-COMPACT-01 — returned external Stage 1 and local Stage 2

Source: owner-supplied External Governed Work Packet and Executive Summary in this conversation, inspecting c4064a840d089124a0fccb538913f463ba4d9624; no Issue locator was supplied or consumed. This is external advisory reasoning, not an internally isolated run. Owner’s subsequent “Yes” approves Stage 2 recording, the exact bounded correction through Execute, validation/checkpoint and return to Change Review; no publication or model run.

Current HEAD matches the inspected checkpoint, worktree is clean, source tree is unchanged from delivery 7d532403 except findings/evidence records, exact OpenSpec 1.8.0 preflight/Doctor and placement pass, actual cwd matches PASEO_AGENT_CWD. Accept the external implementation-fidelity and AE1–AE4 conclusions as settled Stage 1 input within tested conditions: seven-action topology, common compact owner, full Resolve fallback, independent catalog/entry/selected-target qualification, unchanged native privacy/history/question machinery and synchronized generated consumers. These conclusions are not live model, performance, footer or acceptance proof. No wholesale cognitive rerun is required.

Accept CR-COMPACT-01 as a bounded delivery-record defect, not protected-plan change. Task 57.3 and 64.1–64.8 are checked, but Task 64’s introductory current-state sentence incorrectly says 57.3 remains open. Execute replaces only “Historical checked Tasks 45–63 retain original claims; 57.3 remains open.” with “Historical checked Tasks 45–63 retain their original claims. Task 57.3 is completed and reconciled with Tasks 64.7–64.8; do not duplicate that evidence-freeze work.” Preserve every checkbox/task body, including historical “unfinished 57.3” wording in 64.8; preserve proposal/design/specs, runtime/tests, captures and historical evidence. This prevents false reopening or duplicate freeze work. No roadmap change.

Completion: current narrative agrees with CLI 39/39 task state; strict validation/status and diff check pass. No runtime/SDK/catalog/live rerun is justified by this status-only edit. Return the exact corrected record surface to originating Change Review.

Accepted limitations L1/L2: the larger common context trades ordinary continuation text for potentially fewer preparation round trips; character counts (kernel ~6,347, previews 8,699/8,713/12,811, captured output 9,105/16,354 versus historical v5 ~1.7k continuation) are not causal token/cost/latency proof. Deterministic routing/parity cannot prove open-ended model escalation or mode/feedback judgment. AE5 changed-policy behavior and performance/default eligibility remain pending. CGF-COMP-FOOTER-01 remains open; no footer interception is proposed. HA1–HA3, whole-change acceptance, promotion, completion and archive remain separate. Reopen only conclusions contradicted by a concrete host/source fact or future actual behavior.


## CR-COMPACT-01 — bounded correction reviewed

Automatic originating Change Review received Execute 87a67eb1. Coverage bounded, rigor Focused, context-integrated: only a task-status sentence and its evidence changed; no product, protected planning or shared runtime risk was reopened. Fresh exact-version preflight/Doctor/placement pass and Apply remains 39/39. Independent diff inspection confirms exact approved replacement and unchanged task bodies/checkmarks. Narrative now agrees with completed freeze state; CR-COMPACT-01 is resolved. No new finding or further correction batch.

External implementation-fidelity and AE1–AE4 conclusions remain supported within their tested conditions. Bounded delivery-record correction is stable, not whole-change acceptance. L1/L2, AE5, CGF-COMP-FOOTER-01, HA1–HA3, performance/default eligibility, promotion, completion and archive retain the Stage 2 limitations above. No roadmap effect, model run or publication.


## Single frame rules and conditional continuation — owner-approved Stage 2

Source: owner's complete “Change Update Brief” in this conversation, followed by exact approval “ok approve.” The automatic Governance context is runtime evidence, not owner direction. Human feedback concerns completed compact delivery, entering originating Change Review Stage 2 directly. Baseline is f5eaad7f8febd036b68ed595809d24d1abb1271a; prior independently reviewed compact delivery and CR-COMPACT-01 remain preserved above. Current OpenSpec 1.8.0 preflight/Doctor/placement pass; plan is complete and Apply reports 39/39 historical units complete. Startup cwd and PASEO_AGENT_CWD match the canonical non-primary worktree. No unrelated dirt or concurrent overlapping work was observed.

Disposition: accept CGF-SINGLE-FRAME-01 as blocking now, response class plan correction. The current approved plan explicitly mandates compact/full duplication, common all-mode Continue, full Resolve and semantic prepared state. Leaving it unchanged would require Execute to contradict settled owner decisions or invent replacement protected meaning. The correction stays within roadmap cli-agent-actions Item 1's owner-readable session-confirmation outcome; no roadmap-layer effect, strategy allocation, sequencing, status, telemetry or promotion-rule change. No broad workflow-rules cleanup.

### Confirmed before-and-after meaning and exact correction packet

Replace compact assessment plus authoritative full definitions with one Frame Decision Rules body in governed-routing.md, including Working mode; GOVERNED frame / Target, Authorized entry, Authority provenance; and one Submission shape. Judgment belongs to rules; approvals, clarification, facts retrieval, submission and stops belong to Establish and common Continue or Modify. A governed target may be new or existing. Branch evidence never establishes intent. Related questions retain their work mode; authorizedEntry remains entry authority, not workflow position; feedback grants no correction authority.

Replace all-mode continue-frame with four mechanically selected continue-governed/operate/direct/read-only action declarations. All reference one continue-or-modify-frame.md procedure, identical Frame Decision Rules and exactly one matching mode fragment. Retain all four existing after-validation actions, each supplying only its immediate validated-mode instructions. Nine finite semantic actions; no dynamic renderer, variant engine, DSL, templating, general command framework or adapter semantic copy.

Mode or GOVERNED target changes now require explicit approval to switch from the prior state: merely naming the new destination is insufficient. Clear direction authorizing another compatible entry for the existing GOVERNED target remains sufficient without another transition confirmation. DIRECT requires GOVERNED recommendation, explanation of outside-planning/review/acceptance implications and informed bounded choice; one clearly framed answer may cover switch and DIRECT approval. OPERATE and DIRECT mode labels never grant action scope.

Replace Resolve-owned acquisition with pure ./osgk actions facts --fact target.catalog [--json], reusing facts.yaml, existing collector, validator and target-catalog presenter. Evidence grants no state, target selection, admission or authority; no network/session append. Target evidence is on demand for unclear kind/identity/spelling, material new/existing or archive/source uncertainty; no unconditional catalog in Establish. Semantic GOVERNED submission independently recollects current target evidence and retains entry/archive/source qualification and selected-target stability.

Remove resolve-frame declaration/procedure/current generated consumers and semantic no-state Establish preparation. Establish without --state returns typed establishment-state-required with submission/facts guidance, not a compatibility alias. Trace and remove preparation-only status/prior projection/fact hashes/source binding/context retirement/history retention/tests after proving consumers are gone. Keep automatic pre-model delivery, source identity, native receipts and receipt correlation fields (even where historically named preparationId), currentDelivery retirement after successful validation, exact one-use native question identity/consumption, failure/interruption no-resurrection, history/context bounds, current location/source rechecks and independent qualification. Ordinary Establish and each continuation may ask Governance clarification directly; lifecycle questions are excluded.

Change Update owns only existing proposal.md, design.md, three schema-reported delta specs, tasks.md and appropriate findings/evidence records. Implementation affects governed-routing; Establish; four Continue selectors/common procedure/fragments; four post-validation procedures; command.mjs; agent-action-tools.mjs; working-session/confirmation/Pi adapter/contracts/schemas as directly required; managed AGENTS/template; runtime/Pi/getting-started/testing guides; current generated projections and affected tests. No product mutation now.

The design must retain complete repository-local drafts, finite routes, removal/preservation map, Documentation Plan, Evidence and Acceptance Plan, task/proof/completion fidelity. Append eight unchecked Tasks 65.1–65.8; preserve all checked historical units and captures. Reconcile all current contradictions, including historical task 57.3 status prose, without changing historical records. Keep skip_specs absent/false because instruction, transition-approval, utility and runtime contracts change.

### Minimum sufficient result, proof, limits and authority

The credible smaller common action with all four fragments loses required conditional loading; four separate procedure bodies duplicate reassessment/approval/submission. Four selectors sharing one procedure and one rule body preserve selective consequences with existing inclusion machinery. Retaining a narrow Resolve would add a semantic instruction owner with no distinct remaining responsibility; pure facts is sufficient for missing repository evidence. Existing native receipt and question machinery is necessary for privacy, exact ancestry and no-resurrection, not removable merely because semantic preparation retires. No retained preparation-only consumer is yet proven; Execute must trace and demonstrate any independently necessary retention rather than delete unrelated safeguards.

Owner order controls future proof: Gate 1 actual rendered Establish, four Continue, four after-validation, target facts and representative journey for owner inspection; Gate 2 focused fixture verification including parity/composition/approval interpretation/facts purity/question and native validation/source/generation integrity; Gate 3 separately authorized isolated live correctness/full traces; Gate 4 separately authorized controlled A/B only after correctness and applicable footer/readiness gates. Rendering to prepare Gate 1 is not Gate 2 fixture execution. Fixture/prose checks cannot prove open-ended future model judgment. Character estimates are descriptive, not acceptance thresholds or cost proof. AE5, footer limitation, HA1–HA3, comparative/default eligibility and whole-change acceptance remain open; historical captures and failures are unchanged.

Authority: the detailed owner brief names exact changed and preserved meaning, affected surfaces, proof sequence, exclusions and correction route; “ok approve.” renews continuation after the tooling stop. No repeated approval of unchanged finding IDs or architecture is required. Exact route: originating Change Review Stage 2 → Change Update → Plan Review → stop before separately authorized Change Execute → originating Change Review after completed authorized delivery. Planning/review authority grants no implementation, model/live/A-B dispatch, Human Acceptance, publication, default promotion, completion or archive.

Same-context rewrite reconciliation: target is this correction explanation for the owner and repository-only updater. An actual shorter candidate grouped the changes into single rules / procedures / facts / native safeguards; the applied text separates before/after effects and exact route to avoid losing switch approval, same-target-entry exception and semantic-versus-transport preparation distinctions. Owner-approved identifiers/draft wording and safety boundaries are retained for precision; no unresolved protected meaning is inferred.


## Single-frame corrected plan — automatic Plan Review Preflight

Automatic entry from Change Update checkpoint 1617797762befe9d108ca1d4241f82d6ba50f02b, immutable correction base 9c7141b317b529e866387b54ae3b89216ad11bf0; original compact source f5eaad7f and prior independently reviewed plan f01bc21c remain preserved. Actual branch/canonical registered worktree/startup cwd/PASEO_AGENT_CWD agree. Fresh OpenSpec 1.8.0 preflight/healthy Doctor/placement passed; Status reports complete spec-driven plan and schema-reported proposal/design/three deltas/tasks. Scope packet names all seven Update-owned files and changed/preserved claims; worktree clean at entry. No implementation or frozen capture changed. Preflight requires review of the corrected plan, not the completed predecessor implementation.

Complete-plan readiness: ready for substantive review, not stable. Independently inspect actual proposal/design/specs/task ledger: one Evidence and Acceptance Plan with full sequential AE1–AE5/HA1–HA3; one Documentation Plan; canonical section/procedure/fragment/post-validation drafts; exact finite routes/facts utility and semantic/native preparation distinction; eight delivery-only pending units with repository-local draft/proof/preservation references. Historical 39 checkbox lines remain unchanged; CLI totals 47/39/8. The 79 delta operations have 67 new ADDED titles, four accepted MODIFIED owners with complete 22/17/11/4 scenario sets retained as 25/20/12/7, and eight accepted REMOVED owners with explicit reason/migration. The corrected proof-gate scenario now remains inside its ADDED owner rather than after REMOVED. Strict validation passes; direct accepted-scenario/operation comparison supports planning archive applicability, not Archive or behavior proof. skip_specs remains absent/false. Proposal/design/task/artifact coherence and local link/anchor checks pass; missing optional reviewer choice is allowed at readiness, not silently defaulted.

Coverage: effectively new instruction contract; rigor Focused; automatic isolated read-only Stage 1 is required by the target/mode rules. Factor evidence: scope is fully named, not unbounded, and roadmap Item 1 outcome remains unchanged; risk is consequential owner authority switching plus native question/private history safety; complexity is the interacting single semantic rule owner/shared selectively composed procedure/pure utility/no-state-preparation retirement; uncertainty is consumer-dependent retirement and future model interpretation that static checks cannot resolve; reversibility is local planning successor with immutable source/captures; invalidated claims span instruction selection, approval, acquisition and native prepared-history assumptions rather than a wording-only bounded return; credible smaller options (all-mode common action, separate procedure bodies, narrow retained Resolve) each lose a confirmed ownership/selectivity requirement; direct proof is drafted/source-supported mechanical composition/qualification plus deferred native fixtures, not delivered or live behavior. These replacement-level interacting changes make this review more than the earlier bounded compact-source return. No fresh reviewer is selected merely for prose quality, action count or file count.

Current controlling design has no Isolated Stage 1 reviewer choice; current owner brief/“ok approve.” names no model/reasoning pair. Do not infer producer, defaults, past review choices or model-test authority. Stop before contained packet freeze/dispatch and ask the owner for exactly one supported isolated-review model/reasoning choice. Stage 1, Stage 2 stability and acceptance preview remain pending. This is a read-only plan review, not Gate 3 live correctness or A/B. No model call has occurred. After review stability, stop before separately authorized Execute; completed authorized delivery returns to originating Change Review. HA1–HA3, footer/performance/default, publication, completion/archive remain independent.


## External single-frame Plan Review — approved Stage 2 correction

Source: owner manually returned the complete External Governed Work Packet, Plan Review / External Stage 1, repository Domestic0641/openspec-governance-kit, branch change/confirm-governed-frame, exact inspected checkpoint a23a69990f334b8deaa68ba7ce07cba577d0cff1. Advisor model/reasoning was not reported; this is external advisory reasoning, not an internally dispatched isolated reviewer or live correctness test. The architecture is supported; three bounded corrections remain before stability.

Current applicability: local HEAD exactly matches the inspected checkpoint; worktree is clean and uniquely registered on the canonical branch. Startup cwd and PASEO_AGENT_CWD agree. Exact OpenSpec 1.8.0 preflight/Doctor/placement, complete schema-reported artifacts and strict validation pass. Review source and advisor independence are reported provenance, not locally authenticated execution evidence. Independent primary inspection confirms longer drafts in design, Task 65.5's overbroad readable-output claim, and preparation-bound source comparison in command.mjs.

### Dispositions and host evidence

PR-SINGLE-01: accept / plan correction / blocking now. Adopt the packet's complete condensed Frame Decision Rules, Establish, common Continue or Modify, four matching continuation fragments and four post-validation drafts as repository-local delivery realization, not an instruction to condense later. Use Target / Authorized entry / Authority provenance, one target-definition table and one linked level-five Entry routes table. Keep new/existing derivation in qualification/runtime, not repeated model-facing explanations. No instruction renderer change. Draft length is not a measured successor saving; actual rendering/counts await authorized delivery and Gate 1.

PR-SINGLE-02: accept / plan correction / blocking now. Text gives ordinary active-candidate/placement discovery and concise coverage warnings; JSON supplies detailed archive-only/conflict/source audit. Design, qualification delta, Task 65.5 and Gates 1/2 must distinguish them. Existing collector/validator/presenter remain; no new collector/index/network. Native submission recollects current selected evidence independently. Truthful output is necessary now because the old task wording could require nonexistent readable evidence or silently expand the presenter.

PR-SINGLE-03: accept / plan correction / blocking now. Add explicit model-visible Governance instruction source -> semantic submission correlation and stale-A-to-B refusal fixture. command.mjs currently checks prior.preparation.sourceIdentity; action.mjs checks source integrity within an invocation, which does not by itself bind earlier model-visible instructions. working-session.mjs carries sourceIdentity in validated native history and disables reuse on drift; the Pi extension stores currentDelivery.record.sourceIdentity and receipt-bound history. These are viable existing native evidence, not proof that deletion alone preserves protection. Before removing preparation-only bindings, qualify the supported automatic and manual tool paths and relevant-entry retention; compare the applicable visible instruction identity to current loaded source. If a supported path cannot reconstruct sufficient native evidence, return only this realization detail to Plan Review. No semantic prepared state, copied hash, new preparation token or state store.

### Exact confirmed explanation, scope and route

The owner was briefed: replace longer drafts with complete condensed drafts while preserving Entry routes; explicitly separate target-facts text discovery from JSON audit; require delivered-source/submission-source matching and stale-source fixture, verifying preservation before deletion. This preserves the nine-action architecture, native safeguards, historical evidence and owner-ordered four gates. Merely changing task labels would leave insufficient repository-only execution realization. No roadmap change/new framework is proposed. Owner answered exactly “yes”.

Scope is planning-only confirm-governed-frame. Authorized paths: existing proposal.md, design.md, tasks.md, three delta specs under specs/, findings.md and evidence.md. Record/checkpoint Stage 2 -> one bounded Change Update -> Plan Review -> stop before Execute. Ultimate lineage remains originating Change Review -> Update -> Plan Review -> separately authorized Execute -> originating Change Review. No implementation, fixture/model/live/A-B dispatch, publication, acceptance, promotion, completion or archive authority.

Minimum-sufficiency reapplication: baseline is the settled existing finite nine-action composition with one semantic owner. Difference is full condensed realization, truthful fact-output responsibilities and explicit preservation of an already-required source safety property. Removed work is duplicate longer current prose and any implied readable-presenter expansion; retained native comparison and one source-drift fixture are necessary to prevent stale instruction decisions after retirement. A label-only amendment is smaller but incomplete; a new renderer/index/source-state service is larger and unnecessary. Roadmap cli-agent-actions Item 1 strategy/sequence/status/allocation and dependencies are unchanged. skip_specs remains absent/false; protected runtime/instruction contracts remain represented in three deltas.

Evidence effects: successor actual renders/counts must be captured; target text/JSON and stale-source checks are added to existing focused Gate 2 fixtures only after explicit owner Gate 1 review. Historical captures/checkmarks/measurements stay immutable and source-scoped. AE5, CGF-COMP-FOOTER-01, HA1–HA3, cost/default and completion/archive remain open. Existing collector and native proof may be reused only where assumptions are unchanged; source-retirement claims require successor proof. Gate 1 -> Gate 2 -> separately authorized Gate 3 full live traces -> separately authorized Gate 4 A/B remains exact.

Rewrite reconciliation: owner-facing recommendation was rewritten from artifact-oriented review labels into three concrete before/after changes and one approval sequence; precise source-binding, text/JSON, parser and permission boundaries were retained. No ambiguous protected choice was guessed. Update must preserve the full accepted draft detail locally, not only these finding labels.


## External single-frame correction — returning Plan Review

Automatic entry from Change Update exact checkpoint 0bfd863a15b64ad1927fe0c8c316a74d9c2b8d10, immutable run base e8c5aeaf; previously external Stage 1-inspected a23a6999 remains reachable. Actual canonical registered branch/worktree/startup cwd/PASEO_AGENT_CWD match, clean at entry. OpenSpec 1.8.0 preflight/Doctor/placement, complete schema-reported artifact status, strict validation and Apply 47/39/8 pass. All 39 historical completed task lines remain unchanged. Complete-plan readiness passes: full local drafts, exact task locators, Documentation Plan, AE1–AE5/HA1–HA3, finite routes, retirement/preservation and failure/return detail remain available to a repository-only executor. No implementation review is being substituted for plan review.

Coverage bounded; rigor Focused; context-integrated Stage 1. Rationale: the independent external Stage 1 already assessed the settled replacement architecture at a23a6999. This return adopts its exact three owner-approved bounded findings without changing nine-action composition, semantic ownership, utility architecture, switch permission, target scope or proof order. The only explicit source contract restores a safety property already required before semantic retirement; current native identity-bearing consumers are inspected, not replaced with a new source-state architecture. Scope and affected dependencies are finite, source qualification before deletion has an exact fail/return route, and no consequential new optional choice is delegated. Fresh isolated review is not triggered merely by prose/table realization or adding a source-drift fixture. External reviewer model/reasoning remains unreported and is not relabelled as an internal isolated profile. No additional model call occurs.

### Stage 1 bounded recheck

PR-SINGLE-01 realization: independently inspect literal complete draft bodies, one target-definition table, level-five Entry routes with seven linked skill cells, common Establish/Continue rules/syntax ownership, four separately anchored fragments and four immediate post-validation drafts. Earlier longer current drafts are replaced, not competing. Current finite include/route engine requires no extension. Rules retain mode/target/entry/provenance authority, target semantics/new-existing, unrelated/related work distinction, DIRECT recommendation and scope boundaries. Procedure drafts retain switch approval, same-target exception, clarification/pause, text/JSON evidence, complete stdin submission and recovery. Runtime marker precision/one-use/no-resurrection and receiving gates remain in their own owners. Actual rendered composition/counts are explicitly future delivery evidence; no source regex is promoted to rendered instruction proof.

PR-SINGLE-02 realization: canonical target-catalog presenter in template.mjs filters archived rows, exposes ordinary grouping/placement/coverage and does not render full conflict/provenance audit. targets.mjs retains source arrays and conflict/archive evidence. New proposal/design/qualification scenario/tasks/Gates use truthful text discovery versus JSON detailed audit on matched evidence. No collector/index/presenter expansion or network/state effect is requested. Native qualification still independently recollects selected target evidence. Earlier acquisition scenario's unarchived candidates/conflicts refers to candidate inclusion, not a guarantee of every readable conflict detail; the explicit text/JSON contract controls detailed audit.

PR-SINGLE-03 realization: source-bearing currentDelivery/native delivery history and within-invocation source checking are distinct. New runtime requirement/scenarios, design, AE3 and Tasks 65.6/65.8 require applicable visible-instruction source correlation across automatic/manual paths, retention qualification before deleting preparation-only bindings, minimal comparison and stale-A-to-B refusal/fresh-confirmation fixture without semantic prepared state/token/copied hashes/new store. If native evidence cannot support a path, deletion stops and only this realization detail returns to Plan Review. This is the accepted external host-only qualification boundary, not delivered safety or permission to redesign. Native receipt/question/source/session/worktree safety, bounds, retirement and current target qualification remain.

Archive applicability independently repeated: Show inventory contains 81 operations (69 ADDED/4 MODIFIED/8 REMOVED); new titles do not collide with accepted owners; REMOVED owners retain Reason/Migration. Entire four MODIFIED blocks are unchanged from the externally reviewed baseline, and accepted scenario coverage remains 22/25,17/20,11/12,4/7. Source inspection/strict validation agree. skip_specs remains absent/false. No accepted specs or archive state changed.

### Presiding Stage 2 result and acceptance preview

All three findings accepted and resolved in planning realization, response class plan correction; no new material finding, divergence or correction batch. This resolves planning fidelity/truthfulness/source-preservation contracts, not implementation proof. Minimum-sufficiency result remains one rules owner, one Establish, one shared Continue with four matching fragments and four immediate post-validation actions, plus pure facts and necessary native correlation. Smaller label-only correction is insufficient for execution; a conditional engine, new index or source-state service has no justified current value. Roadmap cli-agent-actions Item 1 outcome/sequence/status/allocation remains aligned, with no roadmap-layer effect or dependency change.

Corrected plan is stable for separately authorized delivery, subject to its explicit supported-host source qualification/stop-before-deletion and owner-review gate requirements. Source qualification is a bounded implementation check with existing native evidence and exact failure route, not a claim already proved. Any consequential contradiction returns to Review rather than silently redesigning or weakening protection.

AE1: composition/routes/approval mechanics planned; successor rendered-action proof and fixtures pending. AE2: pure text/JSON and independent current qualification planned; utility implementation/output verification pending. AE3: source-drift/one-use/native retirement planned; successor fixture proof pending. AE4: planning coherence/strict validation pass; delivery docs/generation/freeze pending. AE5: separately authorized actual supported live correctness/full traces remains pending. HA1 owner manageability/comprehension, HA2 authority/recovery and HA3 truthful inspection remain pending; Gate 1 is not Human Acceptance. Historical captures/checkmarks remain original source-scoped evidence. CGF-COMP-FOOTER-01, cost/cache/latency/default eligibility, promotion, whole-change acceptance, completion/archive remain open. Counts establish no model quality or cost claim.

Exact next boundary: stop before separately authorized Execute. During authorized delivery, prepare owner Gate 1 all nine actual rendered actions/text plus representative archive/conflict JSON/journey/counts, wait for explicit owner review, then Gate 2 fixtures. Gate 3 isolated live correctness and Gate 4 controlled A/B each require separate exact authority/readiness. Completed authorized delivery returns to originating Change Review. No implementation, fixture execution, model/live/A-B, publication, acceptance or archive occurred in this run.

Rewrite reconciliation: the final owner return was simplified to approved corrections applied, stable planning result, source qualification/gate caveat, checkpoint and one next authority decision. Essential pending evidence and excluded effects were retained; no assumption of execution permission or current delivered behavior was introduced.


## CLI submission correction — owner-authorized Plan Review Stage 2

Source: owner’s complete “Simplify Confirm-Frame Submission with CLI Arguments” handoff against exact 0e051a76bb190109e0a6874b92ffceae658eff34. Human entry, bounded planning correction; no reopening of the three prior resolved external findings. Exact clean HEAD, canonical branch and fresh OpenSpec 1.8.0 preflight/Doctor qualify the baseline. Accept the specified flag interface, entry-derived kind, strict internal object API, public --state retirement after consumer audit, missing-mode refusal and shell-safe provenance constraints. No roadmap change.

OBJECTIVE: remove model-authored serialization without weakening semantic safety. BASELINE: existing strict state validator and finite entry compatibility already represent the determined values. CHALLENGE: retaining two public submission syntaxes adds needless ongoing consumer/test obligations; adding --target-kind duplicates entry compatibility; a parser DSL or shell engine adds unrelated complexity. RECONCILE: finite flags construct the same object and reuse existing validator/qualification/source protections; reverse lookup of existing ENTRIES normalizes both change classes and refuses conflicting kinds. Safe literal shell transport remains necessary and cannot be supplied by semantic validation after shell expansion.

The explicit handoff supplies exact changed/preserved meaning, affected existing plan paths, prospective Task 66 and Update → Plan Review → stop-before-Execute authority. No extra approval is inferred or required for that bounded planning scope. Preserve Task 65 architecture/checkmarks; its submission references are superseded only by Task 66. Consumer inspection identifies command descriptor, structured CLI adapter, current procedures/managed entry, generator and runtime tests/docs as direct consumers; no separately supported external client was identified. Discovery of such a client or unsafe transport during execution returns to Plan Review/owner, not a silent dual interface.

Update edits proposal/design/tasks, all three existing deltas, findings/evidence only; production sources, tests, generated views, accepted specs, roadmap and historical captures remain unchanged. Plan structural validation is allowed; fixture execution, model/live/A-B, publication, acceptance and completion are excluded. Complete local drafts and proof obligations belong in design.md#typed-cli-frame-submission-correction.


## Typed CLI submission — bounded corrected Plan Review result

Automatic return from Update 237246a0; immutable stable baseline 0e051a76 and owner Stage 2 424793d3 preserved. Complete-plan readiness passes for schema-reported existing artifacts, local substantial drafts, documentation/evidence supplements and CLI 39/51 task ledger. Coverage bounded, rigor Focused, context-integrated: finite submission transport and native kind derivation change; single-rule/selective-continuation architecture and source/question/authority machinery remain preserved. No isolation/model dispatch.

Independent challenge: flags remove model-authored serialization but retain validation overhead; safe shell transport is necessary before parser entry and cannot be proved by schema checks. Derivation uses existing ENTRIES rather than another mapping. Optional roadmap remains schema-qualified; non-GOVERNED frame flags fail instead of silently disappearing. Missing-mode refuses without preparation. Supported-client audit/unsafe-transport stop prevents inventing a dual interface. Existing focused fixtures after owner rendered review are sufficient; no new harness/broad rerun. Gate 1 preview is not fixture completion. AE1–AE4 updates are feasible scoped obligations, not observed delivery; AE5 and HA1–HA3 remain pending.

Actual artifacts preserve all baseline scenario names and historical/Task 65 task bodies/checkmarks. Delta owners apply; strict validation/placement/Doctor/Status/Apply and diff check pass. One canonical Submission draft and locally complete command/procedure/consumer/safety realization support a repository-only executor. No new material defect or roadmap-layer effect identified. Result: corrected plan stable for separately authorized Execute, not implemented or accepted. Owner stop before Execute applies; no publication, fixtures, model/live/A-B, promotion, completion or archive.


## CGF-RECOVERY-01 / KERNEL-01 / JOURNEY-01 — approved Stage 2 correction

Source: owner feedback identifies oversized managed AGENTS and a stale journey beginning with agent-issued retrieval; owner also requests fail-safe CLI recovery. Exact before/after briefing in the producing session recommended thin entry plus canonical-owner preservation, automatic-first journey generated from its source, and evidence-qualified input correction without effect replay. Owner requested Plan Review -> correction -> finish execution, then answered “Continue” to the exact scope/sequence confirmation. This confirms all three changes and Change Update -> Plan Review -> Execute -> corrected owner-rendered review -> gated fixture qualification -> completed-delivery Change Review. No live/A-B, inferred rendered-review approval, HA, acceptance, completion or archive grant.

Stage 2 dispositions: accept all three, bounded within the current Item 1 confirmation outcome. KERNEL-01 removes redundant syntax/facts/composition/procedure text from the always-loaded entry, retaining automatic delivery/manual fallback/external entry and links to canonical safeguards. JOURNEY-01 corrects the generator, not generated output by hand, and removes contradictory public stdin guidance. RECOVERY-01 supplies actionable finite diagnostics and positive pre-effect evidence; empty effects or familiar codes alone do not certify safe retry. Corrected input is a new authorized submission, not replay of an uncertain invocation. Applicable question consumption and receipt effects may already have occurred before a CLI call and cannot be retried/resurrected by parser guidance.

Minimum-sufficiency challenge: a wording-only fix leaves the generator and effect boundary wrong; a general recovery controller/store/retry engine adds burden and authority risk. Use finite existing parsing/serving/native outcome owners. Keep strict schemas, explicit approvals, independent target/source qualification, one-use clarification, recording truthfulness and all receiving gates. No roadmap/telemetry/dependency/strategic effect. Existing candidate 43453f72 remains unreviewed input, not accepted delivery. Prior external assignment remains advisory at its exact checkpoint; no returned packet is assumed. New local correction does not certify that external review completed.

Exact realization: design “Thin entry, automatic-first journey and bounded CLI recovery”; proposal correction supplement and existing tasks/specifications. Rewrite reconciliation: simplified briefing and planning text into practical changes, preserved boundaries and ordered proof; retained identifiers and safeguards for precision. Approval does not close Gate 1 or dispose of the 29 failures.


### CGF-RECOVERY/KERNEL/JOURNEY — bounded Plan Review return

Preflight at e427fd75: complete schema-reported plan; current exact-version/root/placement diagnostics and strict validation passed, clean canonical workspace and trusted predecessor. Automatic bounded correction return under the originating human review request; Focused context-integrated Stage 1/Stage 2, no isolated or external dispatch. Coverage is the three approved seams, not an effectively new plan.

Stage 1 challenge: thin entry preserves manual absent-context exception and remote actor boundary; procedures/native host, shared workflow-rules and receiving lifecycle admission retain restrictions, one-use questions, preflight and install safeguards. Manual-first generator and stdin example are concrete defects, not style preferences. CLI parsing must precede semantic serving on the actual public adapter and finite dispatch refusals; native Pi only appends transported invocation records, so no-record input failure must not fabricate a transport record. No-effect claim is scoped to the rejected CLI attempt, not already-recorded automatic delivery or consumed question. Safe value diagnostics exclude provenance, remain bounded and illustrative examples grant no mode-switch permission. Unknown/partial/uncertain effects remain conservative. An opaque fix or empty effects alone cannot meet the correction.

Stage 2: stable bounded plan for Execute under the owner's confirmed sequence. Complete repository-local draft/implementation/proof obligations are in the new design section and Tasks 67.1–67.4; existing 65/66 remain required and unchecked. Added requirements and contradictory candidate stdin scenario reconciled; unchanged MODIFIED scenario sets preserved and strict validation passes. No skip_specs/roadmap/dependency/acceptance change. Existing focused infrastructure is sufficient; no new proof/recovery platform. No external packet was received and no external-completion/independence claim is made. Resume candidate implementation and prepare corrected owner Gate 1 views; stop before fixtures pending actual review. AE1–AE4 proof remains pending, AE5/HA1–HA3/live/A-B/default/acceptance unchanged. Preserve e427fd75 and existing relied-upon checkpoints.


## CGF-ALWAYS-ON / HEADING — bounded delivery clarification

Owner directly requested stating the always-on duties in the managed entry and correcting logical heading nesting throughout rendered Governance instructions, then requested repair after the partial heading correction failed. This is bounded restoration/clarification under Tasks 67.1/67.2, not new workflow policy: shared workflow-rules remain unchanged and all authority/restriction/admission/override/communication/footer obligations retain their canonical meaning. The earlier minimal kernel draft is refined only to make these retained obligations visible; its automatic/fallback/remote entry meaning remains. No broad standards cleanup, general Markdown engine or new lifecycle gate. Heading layout is assembled-section presentation only, not canonical rule-heading/resolver modification. Prior exact-source renders remain historical.


## External F927 recovery review — approved Stage 2 correction

Source: owner manually supplied the complete External Governed Work Packet, External Plan Review Stage 1 before fixture qualification, Domestic0641/openspec-governance-kit, branch change/confirm-governed-frame, exact inspected checkpoint f927ff17ca09ca7f47810866f40f28e49bd19353. No Issue locator was supplied: this is manual receipt, not complete Issue-backed consumption. Advisor model/reasoning unreported; no internally isolated review or live proof is claimed. Current local HEAD equals that checkpoint, with a clean canonical registered non-primary worktree and matching actual cwd/PASEO_AGENT_CWD. There is no subsequent correction to qualify. Human entry supplies bounded external analysis to presiding Stage 2; no redispatch or repeated independent Stage 1 is required.

### Dispositions and evidence limitations

PR-F927-01 — accept / plan correction / blocking now. Source index.ts:383–470 retains failure guidance in currentDelivery after preparation/projection catches and directs dependent work to stop without actionable fresh retrieval. Current managed entry and generator cover absence, not explicit failure. Recovery must allow bounded diagnosis and fresh existing CLI qualification while stopping dependent effects; no fallback mode or permission inferred from history. Actual intermittent host trigger remains unknown.

PR-F927-02 — accept / plan correction / blocking now, with coupled bounded adapter implementation. Source index.ts:500–540 clears currentDelivery for validated determinations, not successful manual instructions. Replace stale automatic failure guidance only after a positively validated manual result is successfully delivered; lost/failed/incomplete outcomes retain uncertainty. Clearing ephemeral guidance cannot erase failure events, certify native reuse or revive questions. Static code supports this mechanism, not observed repeat requests on this host.

PR-F927-03 — accept / plan correction / material supporting privacy and usability obligation. Source markProjectionFailure stores raw exception text up to 1,024 characters; preparation catch interpolates it into model instructions. Use finite safe codes/stages and known/unknown effects, not unrestricted exceptions, provenance, shell arguments, private context or credentials. No actual sensitive disclosure is established. Existing runtime codes plus coarse adapter stages suffice; no diagnostic service.

PR-F927-04 — accept / plan correction / blocking for Gate 2 closure, not permission to run Gate 2. All 29 retained failed entries inspected; candidate/baseline uncompressed hashes match evidence.md. Retired --state harness calls, seven-action expectations, continue-frame and Resolve/prepared anchors obstruct the named safeguards. Missing jiti made the baseline an apparatus failure before execution. No causal before/after inference or disposition of underlying safety behavior is justified by obsolete setup failures. Preserve both logs; migrate assertions with their retained protections and independently resolve remaining regressions at the authorized gate.

PR-F927-05 — accept narrowed / plan correction / focused checks only. Preserve heading/fence/anchor regression cases, concise ordinary facts versus bounded full audit, actual operating dependency and tool-error stop checks. Early help/source loading is conditional: change ordering only if focused evidence shows a recovery obstruction, with no second help schema. These are qualification obligations, not independently established regressions or architecture scope.

### Confirmed meaning, minimum sufficient result and route

The preceding owner-facing assessment recommended explicit recovery for failed/uncertain automatic delivery, stale-failure retirement after qualified manual success and bounded privacy-safe diagnostics; owner answered “Approve.” The prior approval covered read-only assessment only. This approval authorizes local preservation plus existing proposal/design/three deltas/tasks correction through Change Update -> Plan Review -> stop before implementation. It does not authorize fixtures, live/model/A-B, publication, acceptance, default promotion, completion or archive. Earlier Execute permission does not override this current stop.

Objective remains roadmap cli-agent-actions Item 1 safe, useful, inexpensive confirmation. Smallest complete baseline is existing Pi hooks/shared serving/native history plus one fresh existing CLI path. A guidance-only alternative improves discoverability but leaves stale currentDelivery active; retaining only terminal stops strands otherwise recoverable requests. A bounded guidance/transport reconciliation completes recovery. Retain source/native/receipt/question complexity for stale-source authority, duplicate consumption and uncertain append risks; remove any proposed generic retry controller/store/parallel engine. No roadmap objective, sequence, allocation, dependency or status effect; no new supported harness.

### Exact correction packet for Change Update

Amend proposal's recovery supplement to state: failed, missing or uncertain automatic context suppresses attempted delivery reuse and pauses dependent effects; necessary safe diagnosis and fresh repository-root confirmation remain possible if source/host can be qualified. Neither route retries uncertain effects, revives consumed questions, grants mode/target switch approval or equates receipt visibility with provider acceptance. A material host qualification failure is a genuine blocker. Preserve four gates, AE5, HA1–HA3/default/completion exclusions.

Append design subsection “Recovery when automatic context delivery fails” beneath thin-entry automatic-first recovery, containing eight contracts: phase-specific outcomes; bounded current-turn model-only guidance; no stale determination/instruction/question reuse; manual-success reconciliation subject to actual result visibility; final one-use question consumption; no hook recursion or silent CLI dispatch; safe diagnostic stage/code rather than exceptions; healthy-path single assembly/projection and zero model retrievals. Preserve native failure events, result/recording/persistence distinctions and normal source/history/authority gates. The design must carry the complete implementation manifest, failure categories, guidance draft, proof sequence and host checks below; tasks point to that exact local subsection.

Runtime delta: add “Automatic context failure supports bounded qualified recovery” with five scenarios (pre-delivery failure; possible append; manual success; failed/lost manual result; failure after question consumption). Narrowly clarify existing failure-stop and model-only requirements: dependent effects remain stopped while diagnosis/same CLI qualification are permitted, and old failure guidance cannot indefinitely supersede later qualified manual delivery. Qualification delta: fresh semantic/source/native fallback scenario; no historical frame/sentinel supplies approval. Governed-work delta: affected work pauses and continues only after current authority/receiving gates. Accepted specifications remain untouched; delta applicability is independently checked.

Tasks 65/66/67 remain unchecked. Extend 67.3 with automatic preparation/projection failure categories, actionable fallback and stale-sentinel retirement; preserve parser-specific no-effect proof separately. Extend 67.4 with focused automatic-failure/manual-success and manual-failure matrix including source/question/recording/privacy/host distinctions, all 29 failure migration/classification, updated preview before fixtures. 65.6 retains fresh manual current-source/receipt qualification without semantic preparation; 65.8 retains final corrected source renders/native parity; 66.4 separates parser-attempt no-effect proof from earlier automatic/question effects and host failures.

Prospective implementation only: .openspec-kit/pi/package/extensions/index.ts owns failure guidance/current-turn retirement/diagnostics/manual reconciliation. Prefer confirmation.mjs and working-session.mjs unchanged; modify only a proven receipt/question qualification seam. interfaces.mjs and governance/command.mjs preserve finite typed parsing and effect separation; help-order adjustment only with focused evidence. AGENTS.md/templates/agents-block.md minimum failed-delivery trigger, preserving explicit always-on duties; runtime/Pi/testing guidance exact source/effect/privacy expectations; generate-agent-action-catalog.mjs automatic-failure branch then regenerate current views, never hand-edit generated output. Existing runtime/frame-cli/Pi tests migrate/add only named protections. No database, second engine, generic retry helper, provider rewrite, Phoenix or separate platform.

Safe guidance draft and full diagnostic/host/test realization belong in the design subsection; no instruction source is changed in this planning run. Diagnostic categories: preparation unavailable; context binding invalid; projection/receipt uncertain; size/structural refusal; unclassified failure. Every category reports actual known effects and unknowns, permitted inspection, next safe action and whether fresh CLI qualification is possible; category alone proves no no-effect claim. No raw private data in projected or durable metadata.

Gate 1: updated owner review of all nine actual instruction views, automatic journey/failure examples/diagnostics/facts/source hashes, retaining old previews as historical. Gate 2 only after explicit rendered review: focused existing fixtures for all phase/manual/question/source/recording/privacy/parser/heading distinctions, every failed assertion mapped to replacement or retained protection, apparatus repairs separate, unresolved regressions blocking. Gate 3 separate authority: actual supported Pi/Paseo first context/tool-result visibility/no duplicate sentinel/receipt/native privacy journey. Gate 4 remains independently gated; no cost/default inference. AE1–AE4 reconcile changed claims; AE5/HA/footer/A-B/completion remain open.

Host-only checks remain unperformed, not prerequisites claimed passed: one authentic safely redacted failure/native chronological stage; two-context-call fixture; native manual result/projection order; append-before/after uncertainty; source/identity change and fresh qualification; complete retained failed-assertion mapping; separately approved host private live/history observation. Match supports focused correction; contradiction reopens only the dependent remedy, not unaffected safeguards. Revisit architecture only if existing hooks, native result distinctions or current-source binding cannot support qualified recovery.

### Rewrite reconciliation

Targets: owner approval briefing and this assessment/correction packet for owner and repository-only Update/Execute readers. Replaced a finding-only summary with concrete before/after recovery, exact local draft/task/proof responsibilities and explicit stop. Retained exact labels, paths, inspected checkpoint, privacy/native/source distinctions and four gates because shorter “fix recovery” wording loses execution meaning. No unresolved semantic choice is guessed; causal host uncertainty remains explicit.


### F927 accepted realization — Update delivery index

The authorized plan amendment is now fully preserved in design.md#recovery-when-automatic-context-delivery-fails, proposal's automatic-delivery-failure supplement, three current deltas and exact Task 65.6/65.8/66.4/67.3/67.4 references. PR-F927-01/02/03 accepted correction wording is delivered as planning, not implemented behavior; PR-F927-04 proof obligation remains blocking Gate 2 closure; PR-F927-05 remains narrowed focused checks. No prescription was silently redesigned. Static failed-assertion migration index is advisory classification of obsolete setup/expectations; every underlying safeguard remains unqualified until authorized execution. All host-only proofs remain pending. Plan Review must independently verify current coherence/applicability and fresh-executor fidelity before stability.


## F927 recovery correction — returning Plan Review stable result

### Preflight and complete-plan readiness

Automatic return from authorized Change Update; human-origin external advice remains attributed to the original manually supplied packet. Immutable correction base 12cff8b3; external inspected/review baseline f927ff17ca09ca7f47810866f40f28e49bd19353; exact returning plan 4cfe51ba4fb87757136522847d210c9931398426, tree 4812ca8796cd5cf4df81a5de68821a8dfd4d8caf. Both predecessors remain ancestors; no amended reviewed history. Exact registered non-primary worktree/branch match actual session cwd/PASEO_AGENT_CWD; clean, no overlapping dirt or implementation changes. Preflight/Doctor healthy on OpenSpec 1.8.0; Status selects spec-driven repo-local existing proposal/design/three deltas/tasks, isPlanningComplete=true. Full nested task ledger inspected, 39 unchanged historical checked units and 16 unchecked prospective units. Readiness ready: one canonical Evidence and Acceptance Plan, sequential AE1–AE5/HA1–HA3, one canonical Documentation Plan plus local supplement, delivery-only coherent units with concrete realization locators and proof conditions. Strict validation and new-anchor/link checks pass. skip_specs absent/false remains correct.

### Coverage, rigor and bounded Stage 1 recheck

Coverage bounded; rigor Focused; context-integrated Stage 1. Scope: named eight planning/record paths and existing adapter/command failure transition only. Risk: stale instruction authority, private exception exposure, duplicate question consumption and uncertain native effects; all protected in explicit contracts. Complexity: current-turn failure guidance/manual reconciliation within existing Pi/Bash/source/history owners, no replacement architecture. Uncertainty: actual intermittent host cause, native result visibility and future judgment remain gated checks with exact blocker/revisit routes, not claims proved. Reversibility: local planning successors and preserved source/evidence. Invalidated claims: changed recovery guidance/render/source freezes and downstream transport cases, not unaffected collector/route/authority contracts. Alternatives: guidance-only cannot retire stale sentinel; terminal stop cannot deliver useful qualified recovery; generic retry/controller adds unnecessary effects/burden. Direct provability: source-backed gap and planning coherence now; deterministic/actual host behavior later. No isolated reviewer or model dispatch warranted on this bounded return; external work is not relabelled as an internal isolated run.

Independently checked proposal practical outcome/gates/authority against design's eight contracts, failure categories, complete guidance draft, implementation/preservation manifest, Documentation Plan supplement, 12-case focused matrix, seven host gap checks and 29 retained failing-subtest entries. Runtime delta has all five required recovery scenarios plus preserved model-only/failure-stop constraints. Qualification delta requires fresh semantic/source/native fallback without history/sentinel approval; governed-work delta permits only diagnosis/current authoritative confirmation before receiving admission. Tasks carry exact local recovery references; no fresh executor must retrieve chat/Issue, rediscover accepted design or invent proof. Existing typed argument/nine-action/four-mode/source/question contracts remain. No hidden accepted-spec, roadmap, telemetry, platform or external-effect mutation.

Independent archive-applicability recheck using actual accepted owners and full prior delta blocks: 88 CLI operations (76 ADDED/4 MODIFIED/8 REMOVED), no ADDED title collisions, all MODIFIED/REMOVED owners present and their complete blocks byte-identical to f927ff17; complete accepted scenario sets preserved 22/25,17/20,11/12,4/7. Removal Reason/Migration unchanged. Direct comparison agrees with strict validation. No omission-based accepted scenario removal or archive execution.

### Stage 2 disposition and acceptance preview

Corrected plan is stable for separately authorized delivery under its current-source/native-result qualification and stop/revisit conditions. PR-F927-01/02/03 are resolved as plan corrections only; adapter behavior is not corrected or qualified yet. PR-F927-04 remains the blocking fixture/evidence closure obligation; every underlying native/authority protection remains unqualified despite obsolete-setup diagnosis. PR-F927-05 remains narrowed checks, with help ordering or architecture changes allowed only on the specified evidence/Review route. No newly introduced material plan defect found; no second correction batch needed.

Minimum sufficiency independently confirmed: existing hooks/shared serving plus one manual route and ephemeral failure retirement complete useful safe recovery. A text-only remedy leaves stale failure projection; retain bounded transport reconciliation for that defect and native source/question/effect complexity for concrete risks. No generic retry/service, broader matrix, audit engine or unconditional recovery-helper tax. Roadmap cli-agent-actions Item 1 outcome/sequence/dependency/status unchanged; no roadmap effect routed.

AE1: planned routes/composition/parser and automatic-failure/manual-result cases coherent; delivery proof pending. AE2: pure facts/current target qualification preserved; changed-source evidence remains pending, full audit not assumed model-consumable. AE3: native/source/receipt/privacy/question/recording matrix feasible within existing infrastructure; actual host/source/result protection pending. AE4: planning coherence/applicability/strict/link checks passed; implementation docs/generation/final source-bound renders pending. AE5: actual supported journey/model compliance remains separately authorized, unperformed. HA1 owner manageability/comprehension, HA2 authority/recovery and HA3 truthful inspection remain open; Gate 1 approval is not HA. Footer conformance, cost/default/A-B, acceptance/completion/archive remain open. Historical evidence and failed baseline retain original limits.

Exact next boundary: stop before implementation, fixtures, native host observation, model/live/A-B, publication or acceptance. A later exact Execute approval may implement the reviewed bounded correction and prepare updated owner Gate 1 renders; explicit owner rendered review still precedes fixtures and Gate 3/4 retain separate authority/readiness. Completed future authorized delivery returns to originating Change Review. Plan stability alone authorizes none of those effects.


## Human-turn entry and ongoing constraints — approved Stage 2 correction

**Source and authority.** Owner manually supplied External Plan Review Stage 1 at f927ff17ca09ca7f47810866f40f28e49bd19353 (CGF-TURN-01–06), then clarified that Governance determines mode/frame at the human-input boundary, workflows supply execution instructions and the footer carries the state summary between turns. Owner authorized a read-only instruction audit, continued investigation, then answered “Approve” to recording/reconciling this bounded contract through Change Update -> Plan Review -> stop before implementation and tests. Generated automatic context in the conversation is runtime evidence, not additional owner authority. Manual receipt; no Issue or internally isolated reviewer identity is claimed.

**Applicability.** Current inspected baseline f13088555ecc82c0e516f79f510b37881f695c4e changes only eight planning/review files since the advisor checkpoint. Implementation remains unchanged. The F927 recovery correction is already incorporated and reviewed as planning; it is not implemented or qualified. OpenSpec 1.8.0 Status reports complete proposal/design/three deltas/tasks; Apply reports 39/55 complete, 16 pending. Fresh preflight/Doctor and strict validation pass. Branch/worktree/session placement match, no dirt or overlapping local edits observed. Human entry, bounded Focused review: one transport seam with concrete authority/source/privacy risks and unresolved host behavior, not replacement architecture or cognitive redispatch.

### CGF-TURN-01 — accept / plan correction

before_agent_start prepares one currentDelivery; context reattaches it on each request while active. One assembly/native identity does not prove physical once-only inclusion. Clarify eligible human input, assembly, logical delivery, request inclusion and actual token processing separately. Internal tool/model cycles must not trigger another automatic assembly or semantic confirmation. Retire entry-only guidance once its job is finished; preserve applicable work context rather than requiring the complete packet throughout execution.

### CGF-TURN-02 — accept narrowed / plan correction

Accept the warning against deleting required instructions without evidence. Supersede the assumption that the whole entry packet must persist: ongoing mode constraints already have canonical sources in governed-routing continuation fragments, after-validation procedures, shared workflow-rules and managed AGENTS. GOVERNED additionally uses its receiving workflow; OPERATE its accepted capability contract; DIRECT its informed bounded approval; READ-ONLY its no-effects boundary. Footer is a between-turn report, normally not yet written during internal tool cycles; it cannot be the sole in-turn authority or constraint source. Prove actual outgoing context contains or can safely retrieve the needed sources before omitting later entry projections. Do not add persistent custom chat messages, system-prompt replacement, provider rewriting or undocumented agent state. If existing supported transport cannot satisfy once-only entry projection safely, return only that seam and exact limitation to owner disposition. No host mechanism is claimed qualified.

### CGF-TURN-03 — accept / plan correction, measurement clarification

Whole-task successful outcomes and safeguard adherence govern efficiency. Separate assembly/invocation/receipt/inclusion counts and bytes from cached/uncached input, output/native totals, consistently derived cost, elapsed time and failure/recovery burden. Descriptive source size and historical v5 counters are not causal current-source performance proof. Preserve existing four gates and independent comparative permission; no new experiment or instrumentation subsystem.

### CGF-TURN-04 — accept / no change to mechanism

Preserve exact terminal Governance question identity, one-use native consumption and no resurrection. Ordinary workflow approvals remain new eligible human turns. Current Task 65–67 qualification, marker/footer compatibility and source-affected recovery combinations remain pending under existing gates; historical focused tests do not close them.

### CGF-TURN-05 — accept / no additional plan correction

Superseded in planning by accepted PR-F927-01/02/03: bounded safe manual recovery, obsolete failure retirement only on positively qualified delivered success, native uncertainty and privacy-safe diagnostics. Preserve existing complete design/task realization rather than duplicate a recovery workstream. Implementation gap remains open.

### CGF-TURN-06 — accept / no additional plan correction

Existing PR-F927-04/05 and Task 67.4 already retain all 29 failure dispositions, apparatus-versus-obsolete-expectation-versus-regression classification and named safeguards. No current fixture pass or causal baseline is established; keep Gate 2 blocked until its retained admission and qualification succeed.

**Minimum sufficient result.** Roadmap cli-agent-actions Item 1 remains safe useful per-human-turn confirmation. Baseline is existing Pi hooks/shared serving/native receipts, ordinary conversation/results, canonical shared rules and workflow/capability instructions. Repeating the full entry decision table throughout work adds unnecessary residency; naïve removal or footer-only continuation loses in-turn source/constraint assurance. Keep one turn-entry delivery and the smallest necessary work context, with source/retirement checks independent of whether an entry body is projected. Reuse existing SDK fixtures and generators; no memory subsystem, controller, new store, harness or roadmap change. No inference of constraint availability from a link or footer alone.

**Exact Update packet.** Existing proposal records practical per-turn outcome and AE1/AE3/AE4 affected proof. Existing design owns a complete “Human-turn entry and ongoing constraints” subsection: execution sequence, mode/source map, affected/preserved manifest, residency/retirement/source-drift obligations, documentation draft and bounded host checks. Three existing ADDED delta sections state only affected runtime, non-authority and work-continuation contracts. Amend unchecked Tasks 65.6/65.7/65.8/67.2/67.3/67.4 by exact local design references; retain 66.4 typed-parser/effect boundary, all historical checkboxes and 16 pending units. Preserve accepted specs, roadmap, source runtime, question/native/privacy machinery, F927 recovery and four-gate order. Update -> Plan Review; no Execute, fixture/host/model/live/A-B, publication, acceptance or completion authority. Contradictory host results reopen only affected transport realization; no executor may substitute repeated full projection or footer-only enforcement silently.

**Rewrite reconciliation.** Targets: Stage 2 assessment for the owner and downstream repository-only readers; correction packet for Update. Rewrote a general persistence concern into distinct entry/work responsibilities, explicit source map, existing-versus-new scope and executable proof boundary. Necessary finding IDs/checkpoints and source/native/permission distinctions retained for attribution and fidelity. No unresolved host claim is guessed or represented as passed.


### Human-turn correction — Update delivery index

The approved changed/preserved contract is now in design.md#human-turn-entry-and-ongoing-constraints, proposal's corresponding supplement, three ADDED delta requirements and exact local references in unchecked Tasks 65.6/65.7/65.8/67.2/67.3/67.4. Task 66.4 and all historical checkbox states remain unchanged. The runtime-guide section draft, mode/source map, affected/preserved manifest and host proof/return conditions are repository-local. No transport mechanism is claimed qualified. Existing F927 recovery remains reused; CGF-TURN-04–06 gain no duplicate workstream. skip_specs remains absent/false because runtime/instruction behavior changes. No roadmap or accepted-spec mutation.


## Human-turn correction — returning Plan Review result

**Preflight/readiness.** Automatic return from Update 32e0cc2c, source review a01ea64d, immutable original baseline f1308855. Clean canonical registered worktree and matching session placement retained. OpenSpec 1.8.0 fresh preflight/Doctor, Status complete required artifacts, Show 91 operations and strict validation pass. Independent accepted-owner comparison confirms 79 ADDED/4 MODIFIED/8 REMOVED, no addition collisions, existing operation blocks unchanged and accepted MODIFIED scenarios preserved. Full ledger retains 39/55 complete, 16 pending, exact checked history unchanged. One canonical Documentation Plan and Evidence and Acceptance Plan with existing AE1–AE5/HA1–HA3 remain; supplements point to local substantial draft/manifest/proof. No model/fixture/host execution.

**Complete-plan readiness result: blocked, not Apply-ready.** CGF-TURN-02's exact unchanged-entry completion/retirement signal and request-level work-context carrier remain unqualified. Current native code retires on valid determination, but healthy unchanged assessment intentionally creates no new determination. The plan identifies existing transport and safeguards but cannot yet tell an executor the supported signal/carrier that safely implements physical once-only entry inclusion. Treating this as mere implementation discretion would leave consequential realization to Execute. Do not claim stable review or authorize Execute on that basis. Scope/authority remain bounded; this is an implementation-realization gap, not a target/entry contradiction or a reason to redispatch external cognitive review.

**Disposition.** Approved separation of entry and work responsibilities is faithfully preserved; CGF-TURN-01/03 planning corrections incorporated, CGF-TURN-04 mechanism unchanged and qualification pending, CGF-TURN-05/06 retain existing F927 correction/gate. CGF-TURN-02 narrowed architecture accepted but realization blocker remains. No additional protected rewrite is silently made. Return only the supported retirement/carrier seam for resolution; preserve unrelated frame, mode, workflow, native/source/privacy and recovery meaning.

**Proof/acceptance consequences.** AE1/AE3/AE4 new lifetime obligations are planning only; mechanical plan validation passed, request/context/native qualification pending. AE2 source-specific unchanged evidence retains original limits. AE5, HA1–HA3, footer, cost/default/performance, acceptance/completion/archive remain independent and open. Existing fixture Gate 2 still requires owner rendered review; current authorization stops before implementation/tests/host observation, not an implicit gate waiver. A next bounded source/API feasibility assessment can seek a supported signal/carrier without running fixtures; any proposed gate exception or new mechanism requires its exact owner decision. No remote publication.

**Rewrite reconciliation.** Returning assessment and owner handoff simplified into “contract recorded, retirement signal unresolved, no Apply-ready claim.” Retained exact gate/authority/checkpoint, work-context and native/source distinctions because a generic “needs testing” would conceal the consequential design gap. No host conclusion guessed; no second correction batch or acceptance preview presented after readiness failure.


## External human-turn transport packet — approved Stage 2 correction

Manual owner-supplied External Governed Work Packet inspected dfb3fd2a4f9762fd16c373cd319e266909dc436f; no Issue publication or receipt claimed. Owner approved dispositions -> bounded Change Update -> returning Plan Review -> stop before implementation, fixtures, host checks and models. Accept CGF-HT-S1-01/02; conditionally accept 03 as first-successful-response presentation candidate, not proof of cognition or permission; retain 04 supported-input qualification; preserve 05 existing F927/native/source/privacy recovery. The approval, not packet assertions about owner intent, supplies correction authority.

Full execution-bearing realization, alternatives, guide draft, affected scenarios, source assumptions and host dependencies are preserved in design.md#approved-external-entry-to-work-realization and owning proposal/spec/task surfaces. Required source/native checks and unresolved assessment stops survive body omission. No completion acknowledgement, semantic resubmission, controller/store/chat/system/provider replacement. Unsupported event/carrier evidence reopens only that seam. Baseline hooks/results/conversation retained; acknowledgement burden removed; carrier/native protection retained for concrete authority/privacy/source risks. No roadmap effect, evidence relabelling, acceptance or implementation authority.


## Entry-to-work correction — returning bounded Plan Review

Review baseline d7a5d23ca3b3702b723e12f0a500674a76a1a451 succeeds immutable dfb3fd2a. Automatic Update return; bounded context-integrated review, no isolated dispatch. Fresh OpenSpec 1.8.0 preflight/Doctor healthy, Status complete, strict validation and diff checks pass. All three delta owners retain previous requirement/scenario inventory except the approved completion-signal scenario rename; four focused scenarios added. This correction changes ADDED delta requirements only; accepted-owner MODIFIED/REMOVED operations are unchanged. Historical checked task lines unchanged; 39/55 complete, 16 pending. skip_specs remains absent/false.

CGF-HT-S1-01/02 correction incorporated; 03 conditionally preserved as an explicit transport candidate; 04 retained as narrow supported-input qualification; 05 preserved without duplicate recovery work. Fresh executor can recover event/ephemeral-data realization, unresolved/error stops, native/source separation, ordinary-context-first carrier selection, guide draft, affected proof cases and revisit conditions from design.md#approved-external-entry-to-work-realization and exact task references. No acknowledgement protocol or hidden-cognition detector remains mandatory. Same-context wording reconciliation preserves semantics and authority; first response is never permission or assessment certification.

Bounded correction passes returning coherence review: the previous demand for observable cognitive completion is superseded, not satisfied by fabricated host proof. Actual transition reliability, continuing context sufficiency, privacy and supported steering remain qualification dependencies, not completed evidence. No global delivery readiness or Apply authorization is inferred. Before execution, qualify the full receiving Execute admission and applicable reviewed-plan status; this record only closes the approved bounded planning correction. Preserve the four ordered gates, 29-failure migration, AE5, HA1–HA3, footer, cost/default and acceptance/completion/archive limits. Owner-authorized sequence ends here before implementation, fixtures, host checks, models or publication. No additional defect batch or roadmap effect introduced.


## Supported delivered input — approved Stage 2 correction

**Source and admission.** Owner supplied one complete manual External Governed
Work Packet for CGF-REPAIR-STEER-01, advisor-inspected checkpoint
d89ea0bfaa864009cbf799291f587aa15c926682. No Issue locator, publication or Issue
consumption is claimed. Human entry to Plan Review Stage 2; bounded Focused
assessment of input/event/native correlation, not delivery review or internal
isolated dispatch. Exact existing complete plan and 39/55 ledger apply. Source
inspection of installed Pi 0.84.4 AgentSession and agent-loop, Paseo 0.8.0
provider/pi/agent.js and current candidate confirms the main claim; no host
fixture or model ran. Prior candidate implementation remains unqualified.

**CGF-REPAIR-STEER-S1-01.** Accept / plan correction, blocking affected delivery:
direct steer/followUp bypass input/before_agent_start; finalized native user
ancestry at context provides the supported candidate boundary before next request.
Neither queue admission nor a message_end snapshot is final delivery/permission.
Local qualification remains required. Design and affected runtime scenarios own
this route; no upstream provider patch or new framework.

**CGF-REPAIR-STEER-S1-02.** Accept as candidate / plan correction, blocking input
coverage: bind initial preparation once to finalized native occurrence, recognize
later IDs/ordered batches before null-currentDelivery return, retain duplicate
text as distinct entries. Source identity is mechanical, not approval. Narrowed
clarification: bounded per-run bookkeeping must reconstruct conservatively after
compaction/reload, never replay all old user rows or silently mark them approved.
Batch presentation cannot drop individual assessment/restrictions or collapse
occurrence counts. Exact host correlation remains pending, not certified.

**CGF-REPAIR-STEER-S1-03.** Accept / plan correction: new delivered input awaiting
its first attempt cannot itself prove failed earlier projection. Current
missingProjection can misclassify that boundary. Correct only the occurrence/
attempt distinction; preserve genuinely missing/failed receipts, historyUncertain
and source guards. No global bypass or relabelled healthy history.

**CGF-REPAIR-STEER-S1-04.** Accept / plan correction: source/session/worktree/
ancestry/receipt protection survives body retirement and the new path. For queued
answers, inspect exact predecessor ancestry but retain full-current-branch
consumption/failure/supersession checks; slicing away later evidence alone is
insufficient and could resurrect a question. Ordinary approval/multiple inputs do
not create the exception. Qualify finalized native assistant response at next
context before presentation transition, not a lone early handler snapshot.
No response observation proves semantic assessment or permission. Existing F927
manual reconciliation remains, not a second recovery mechanism. Receipt-contract
extension is conditional on demonstrated insufficiency and material changes
return to Review; current contracts are preferred unchanged.

**CGF-REPAIR-STEER-S1-05.** Accept limitation / no new architecture: queued input
cannot retroactively prevent already executing tools. After actual delivery,
restrictions govern subsequent affected reliance. Preserve separate interrupt,
queue-clearing and pending-permission controls; ambiguous steer is not replayed.
Document the limit without weakening owner stop/safety duties.

**CGF-REPAIR-STEER-S1-06.** Accept applicability limitation / no new supported
surface: native Pi followUp is source-supported; Paseo-facing exposure remains
unqualified. Generic delivered-user recognition covers only actually qualified
trusted paths. Documentation/proof must not advertise unobserved support.

**Protected steering wording.** Accept / plan correction: governed-work's
existing steering scenario denies runtime independent detection of newest input.
Replace only that consequence with mechanical delivered-occurrence recognition
and agent-owned interpretation before subsequent reliance. Preserve receiving,
mode/target/entry/authority rules. Qualification spec adds only opportunity-versus-
intent/permission distinction; runtime adds queued/delivered, null retirement,
first-awaiting-versus-failed and duplicate/batch cases. All edits are to ADDED
delta requirements; accepted-owner MODIFIED/REMOVED operations remain unchanged.

**Owner approval and exact route.** After the owner-facing Stage 2 explanation,
owner answered “Approve” to planning-only preservation -> Change Update -> Plan
Review -> stop before implementation. Approved surfaces: existing proposal,
design, three deltas, tasks, findings and evidence. That answer grants no fixtures,
host/model/live/comparison dispatch, publication, acceptance or injection
restoration. The bounded repair suspension stays effective; ordinary frame
establishment remains waived, not passed. Uncommitted adapter/configuration and
backup remain preserved/excluded from the plan checkpoint.

**Changed/preserved meaning and minimum sufficiency.** Before: ordinary hook
only, queued input can be missed after retirement and new input mistaken for lost
projection. After: existing context/native-ID seam binds ordinary preparation,
recognizes later delivered input and narrows attempt classification. Initial
hooks/shared serving/receipts remain the baseline. input-only and early-message
alternatives miss or precede final evidence; a controller/store/provider rewrite
is unnecessary. Retain source/question/uncertainty complexity for concrete stale
permission, privacy and double-consumption risks. This remains cli-agent-actions
Active Item 1 with its existing change-review pointer, no strategic/dependency/
status effect. The four proof gates, all 29 migration duties, AE5/HA/footer/cost/
default/acceptance/completion/archive limits remain.

**Execution-bearing preservation.** The complete algorithm, source/event basis,
question/response/attempt/reset safeguards, affected/preserved implementation
manifest, documentation owners and coherent runtime-guide section draft,
smallest per-gap host checks, alternatives and proof consequences are local in
[the design subsection](design.md#supported-delivered-input-recognition--approved-steering-correction).
Tasks 65.6/65.7/65.8/67.2/67.3/67.4 resolve directly there; 66.4 is unchanged.
This is incorporation of accepted detailed realization, not a label-only summary
or reliance on a future Issue/chat retrieval. No host success is inferred.


## Supported delivered input — returning Plan Review stable result

Automatic Update return at c4af6872350faa91af012be39c52fb2ac23fb374;
immutable prior independently reviewed base d89ea0bf. Preflight admits the exact
complete plan and all eight changed planning/record surfaces. Bounded coverage,
Focused context-integrated challenge: known input/native/question/attempt and
in-flight limitation changes; concrete authority/privacy/consumption risks;
moderate event-order uncertainty; ordinary reversible source successor; only
affected source/host claims reopened. No replacement-level architecture,
strategic scope, unexplained overlap, new store or semantic intent classifier.
Automatic bounded return requires no isolated dispatch. The external packet is
owner-operated advice, not an internal reviewer run.

Complete-plan readiness passes: current Status-selected proposal/design/three
deltas/tasks exist with complete planning, 39/55 Apply units and 16 pending;
one canonical Documentation Plan and Evidence and Acceptance Plan, AE1–AE5 and
HA1–HA3. Current tasks resolve the full local algorithm, draft and per-gap checks
without chat/Issue access. Six advisor dispositions and steering wording are
incorporated; original checked task bodies and all 29 migration duties remain.
skip_specs remains absent/false with coherent behavior deltas. No roadmap change;
cli-agent-actions Active Item 1 and change-review pointer remain exact.

Independent challenge covers initial binding versus duplicate assembly, null
retirement, native IDs versus text/queue echoes, batched restrictions, first-awaiting
versus genuine failed attempt, predecessor plus full-branch consumption checks,
finalized assistant response, conservative compaction/reload and bounded F927
recovery. The plan explicitly stops for unavailable context/correlation instead
of declaring unsupported host behavior. A smaller input-only/message_end-only
route misses or precedes qualified delivery; the retained context/native seam is
necessary for the current user-input risk. Existing receipt contracts are preferred
unchanged; demonstrated material extension reopens Review rather than silently
expanding authority. Native follow-up is not misrepresented as Paseo-facing support.
Queue timing does not excuse stops or claim retrospective control of in-flight
work. No consequential design choice remains delegated without a named host gap,
expected observation, narrow reopen condition and existing gate.

Documentation review covers both the actual edited artifacts and the delivery
plan: full design owns the implementation realization, runtime guide owns the
future reusable explanation, Pi/testing guides own local event/proof information,
generated journey derives from canonical tooling, managed entry stays unchanged.
The complete guide draft preserves permission, source, queue/support and recovery
limits; tasks point to it, require material-divergence return and Gate 1 render
review. No duplicate always-on decision rules or historical capture rewrite.

Review result: the corrected plan is stable/Apply-ready for its bounded intended
implementation, not behaviorally qualified delivery. This closes only the
planning realization of CGF-REPAIR-STEER-01. Source/native/visibility/privacy,
question/response/manual recovery and compaction proof remain pending. Owner's
exact approved sequence ends after this review; do not resume Execute, fixtures
or restore injection without renewed sufficient direction. AE5, HA1–HA3,
CGF-COMP-FOOTER-01, cost/default/comparison, acceptance/completion/archive remain
independent and open. No new defect batch, broad test run or runtime success claim.

## Bounded no-model host observation — Plan Review Stage 2

### CGF-LIVE-TOOLS-01 — accept blocker / proposed plan correction, pending owner decision

**Source / route:** Active Execute's owner-authorized no-model staging, automatically
preserved for Plan Review Stage 2; not a fabricated isolated Stage 1. Baseline
`5822f1abc2ddb57d386d4217c98b6795eb30174b`, branch `change/confirm-governed-frame`;
production candidate remains uncommitted. Structured diagnostics/status and strict
validation were rerun; the first diagnostics command used an invalid positional
argument and was corrected to `--change` before this review-record write.

**Bounded assessment:** One host-profile/readiness assumption is affected. Native
startup is direct primary evidence; profile declaration alone was insufficient.
Concern is concrete permission/privacy and nested-model/attempt-budget exposure,
not optional assurance. Scope is narrow/reversible and requires no isolated review
or paid model call. Earlier complete-plan review remains applicable to unchanged
meaning; this is not a new whole-plan stability verdict or completed Change Review.

**Evidence:** `evidence/bounded-repair-live/startup-observation.json`,
`no-model-result.json`, `ready.json`, and `readiness.md`. Pi 0.84.4 exposes the
declared five built-ins plus `web_search`, `web_read`, `osgk_isolated_review` as
actual active tools. Public SDK `pi.getActiveTools()` captured the real startup;
settings `getDefaultTools()` did not establish that set. The isolated subject
remains idle, with no user/model messages or live dispatch. SDK extension/tool
documentation supports `pi.setActiveTools()` for ordinary active-tool selection;
that correction has not been implemented or approved.

**Disposition and practical recommendation:** Accept the verified readiness
blocker. Pending exact owner decision on a **plan correction**, not permission to
run. Before: profile setting values served as the tool-set readiness proxy.
After: observe the complete active native tool set and use a supported, ephemeral
evaluation-only initializer to select exactly the already-declared five tools;
record its source/binding separately from the non-mutating capture observer.
Reject silent tool-set expansion and any provider rewrite/generalized controller.
Keeping the run stopped is a safe simpler result but cannot deliver the required
live qualification. The small supported setup initializer is preferable to a
new adapter/sandbox or broadened model/tool authority. It creates no new input
framework, persistent Governance state, production tool policy or system prompt.

**Affected / preserved meaning:** Reconcile existing proposal Evidence/Acceptance,
design host-proof and Documentation Plan, relevant pending delivery-task details
and testing guidance with actual-tool admission. No accepted Governance mode,
frame, restriction, native occurrence/ancestry, source/receipt, failure/recovery,
managed entry or product-interface requirement changes. No roadmap/dependency
expansion, acceptance, archive or activation effect. Preserve all unchanged
49/49 runtime and 12/12 supporting evidence, native direct-steering fixtures and
owner-approved render. Invalidate only settings-to-actual-tool/readiness and clean
tool-profile equivalence claims; historical sessions lack this actual-tool
observation and must not be retroactively certified.

**Exact proposed sequence / limits:** Owner confirms interpreted proof-plan
correction → Change Update of the named existing artifacts → bounded Plan Review
→ only separately qualified no-model remediation/readiness. No paid reviewer or
live dispatch, comparison, publication, main reload/restoration or broader
execution is authorized by this observation. Change Update admission is pending
that confirmation; no planning artifact or macro task status was changed. A
correction must recheck actual native tool set, transparent observer/profile
bindings and owned cleanup; live event timing and remote authentication remain
unknown until a separately approved live run.

### CGF-LIVE-TOOLS-01 — owner simplification / no plan correction pursued

The owner challenged the extra restrictions and planning ceremony, requested
the simplest realistic tests, and then said “Continue” to one normal-profile
live run. The earlier proposed allowlist/proof-plan correction is superseded;
it was never approved or written into protected planning. Exact availability
matching is **waived**, not passed; actual extra availability remains recorded.
Availability alone is not unrelated invocation permission. This within-plan
runner adjustment preserves production source and performs no planning rewrite.

One actual live run completed all five prompts and once-only native steering,
with no extra-tool use, mutation, retry or comparison. See
`evidence/bounded-repair-live/live-result.md` for actual proof and remaining limits.
No whole-change stability, owner acceptance, completion or main activation is
inferred. The recommendation no longer blocks this bounded healthy test.


## Generated stable-rules kernel — owner-approved Stage 2 correction

Source: owner-supplied External Governed Work Packet at exact delivery
b3fd534155126aa8aa66cb7b0185e6da4fd44389, baseline
5822f1abc2ddb57d386d4217c98b6795eb30174b; principally CGF-B3-S1-05 and
its protected-design realization. This is external advice received through human
entry, not an internally dispatched reviewer. Current HEAD matches the inspected
delivery; no subsequent committed repair exists. The owner selected “moving the
always on kernel rules to agents.md”, approved the bounded planning/review route,
and agreed to actual loaded-rule matching and the disclosed existing planning and
record paths. Implementation and all fixture/live/model runs require separate
approval. No Issue-backed receipt is claimed.

Disposition: accept the selected candidate as a **plan correction**, not a proven
performance fix or acceptance of the whole delivery. No roadmap change: it remains
cli-agent-actions Item 1's owner-manageable safe confirmation outcome. The current
thin-entry-only placement/no-new-kernel decisions must change; semantic rules,
authentic authority, current facts/state, four modes/nine actions, typed CLI,
per-human-input assessment, source/native/receipt/question and recovery safeguards
remain. Conditional Establish/Continue procedures stay dynamic. Canonical Frame
Decision Rules remain maintained in governed-routing.md; generate a managed copy
through existing generation/distribution, never a second edited rule owner.

Omit dynamic duplicates only when supported native evidence establishes that the
matching generated rule body was actually loaded for the current context. A disk
hash alone is insufficient. Loaded A/current source B must refuse stale reliance
or require explicitly qualified reload/reconstruction; absent or unqualified
kernel keeps self-contained instructions. Kernel presence grants no authority.
Prefer existing host/context/native boundaries; if they cannot establish matching
loaded content, stop only the omission candidate and return the concrete seam.
No new controller, provider rewrite, read-receipt protocol, persistent store or
mandatory healthy-turn retrieval. Full effective instructions, not the shortened
packet alone, define parity and burden. Approximate 6R-to-14R exposure trade-off is
advisory arithmetic, not measured savings or cache causation.

The simpler complete alternative is existing self-contained delivery. It remains
the fallback; loaded-source correlation is necessary only to safely adopt omission.
The owner chose to trial placement, not to guarantee lower total/uncached tokens,
latency or billing. No new benchmark or cache-routing intervention is selected.

Exact correction packet: existing proposal, design, three delta specifications and
tasks, plus owning findings/evidence records. Reconcile 65.1/65.7 and 67.1 canonical
and generated placement; 65.2–65.4 delivery composition; 65.6 actual loaded-source
correlation; 65.8/67.4 effective-instruction proof; 67.2 generated journey. Task 66
stays unchanged. Preserve checked historical tasks/captures and 39/55 status.
Design's generated-stable-rules section must carry the complete realization,
consumer/docs map, five cases, cost limitations and stop conditions locally.

Authorized sequence: finish this Review record checkpoint -> Change Update ->
Plan Review -> stop before separately approved Execute. Eventual authorized
completed delivery returns to this originating Change Review. No runtime/managed
entry/accepted-spec/roadmap/.pi mutation, activation, publication, acceptance or
completion is permitted now. Other packet recommendations remain advice outside
this selected correction; immutable protocols/transcripts/patches are untouched.


## Generated-kernel returning Plan Review — archive-fidelity correction

Automatic entry assesses Update 06c82f86682f1ef11b9912c01a881f44078b3d11 against
stable planning basis 5822f1abc2ddb57d386d4217c98b6795eb30174b and qualified
Stage 2 handoff 64f009b9. Coverage bounded, Focused, context-integrated: one known
placement/composition correction, stable semantic permissions/routes, local-only
reversible plan, preserved native safeguards, explicit host unknown and fallback.
No reviewer dispatched. OpenSpec planning is complete; no scope/authority overlap
with excluded pause files; the task ledger remains 39/55.

PR-KERNEL-01: accept / local plan correction, blocking archive fidelity. The three
spec introductions interpret old physical include wording as effective delivery,
but OpenSpec sync owns requirement blocks, not arbitrary document introductions.
The resulting archived requirements would retain unconditional dynamic inclusion
contrary to the approved loaded-kernel trial. The new requirements alone do not
remove those physical contradictions. Return to Change Update to place the exact
approved loaded-plus-dynamic/self-contained interpretation in each affected
requirement block and clarify manual/injected parity as full effective instructions.
Remove the duplicate normative introductions; preserve all existing titles/scenario
sets, exception safeguards, permissions and host stop conditions. No new protected
choice, roadmap or execution effect; existing exact approval covers this fidelity
repair. Repeat direct archive comparison, strict validation, links and diff checks,
then return to this Plan Review. This is the one newly exposed-defect batch.

Other scoped assessment: objective and minimum alternative remain credible;
self-contained delivery is the safe baseline, actual-loaded evidence protects the
specific omission risk, whole-procedure relocation/new store/cache controller are
excluded. Documentation consumers/task responsibilities are locally discoverable.
Trial/plan approval is not actual loaded-context proof, adoption, lower burden or
Human Acceptance. No additional runtime or planning redesign selected.


## Generated stable-rules kernel — returning Plan Review stable result

Automatic bounded Focused context-integrated review inspected corrected plan
19c68cf346caf2945058ab035271205dbbaa4d44 (tree
94483566fd907cabb1e86f32c22d958df7960109), following 57c2f6f6 and initial
Update 06c82f86. PR-KERNEL-01 is resolved: effective-instruction exceptions now
reside in sync-owned requirement blocks with exact canonical omission/composition
references; affected physical/scenario wording preserves the approved distinction.
No additional blocking defect emerged in the correction and its dependent proof.
No isolated reviewer, host workload or model run occurred.

Complete-plan readiness: ready for the next independently admitted execution gate.
Schema-reported proposal/design/three specs/tasks exist and planning is complete;
one canonical Documentation Plan and Evidence and Acceptance Plan; AE1–AE5 and
HA1–HA3 remain sequential/unique; full CLI ledger is 39/55. Canonical draft,
controlling generated-kernel replacement, local task locators, five cases, existing
source/native recovery safeguards and gated proof are repository-local. Direct
archive inspection preserves complete accepted MODIFIED scenario sets and REMOVED
counterparts; skip_specs absent/false is correct. Updated scenario meaning is
explicit, not omission. Strict validation and focused static checks pass.

Independent objective/plan challenge: stable static rules plus selected procedures
advance the same Item 1 result. Existing self-contained serving remains the smaller
safe fallback; actual loaded correlation is needed only to avoid missing/stale
rules when deleting duplicates. No whole-procedure relocation, controller,
provider rewrite, per-turn mandatory read or new configuration framework. Current
state/authority/facts remain dynamic. Exactly-once claims apply only to qualified
loaded composition; unqualified fallback may repeat text rather than omit needed
rules. Supported host loading and savings are still future evidence, not reasons
to assume readiness or weaken guards. No roadmap-layer effect: objective, order,
dependencies, status and promotion rule remain accurate; no roadmap file changed.

Documentation/realization fidelity: canonical rule source stays maintained once;
managed copy is generated with root-link adaptation and existing entry duties.
Runtime/Pi/testing/journey consumers have concrete treatment/proof; task clauses
point to the controlling local section. Existing detailed Frame Decision Rules
is the generated-body draft; conditional/manual procedure drafts remain usable.
Only affected loaded/source/composition proof reopens, unchanged target/typed-CLI
proof remains source-scoped. No final provider payload/cache/billing explanation
is inferred. A future live comparison needs coherent semantics and separate approval.

Stable **trial plan**, not stable implemented delivery or proven adoption. Actual
loaded-body qualification may still block dynamic omission; return that specific
seam through Review rather than invent infrastructure. AE5, owner Gate 1/2/3/4,
HA1–HA3, footer/cost/default, activation and whole-change completion remain open.
Stop before Execute: current owner approval covers planning and review only.
Eventual separately authorized completed delivery returns to originating Change
Review. Preserve every relied-upon predecessor; no publication or acceptance.


## Generated-kernel Execute — placement delivered, loading gate pending

Owner “Compact and execute” admits bounded execution of the stable trial at
68d818d083a89247695999a959742efc62fe20d3. This run delivers only generated
placement and directly affected maintainer/owner explanation. Canonical
Frame Decision Rules remain unchanged; complete dynamic serving and native
safeguards remain unchanged. No omitted-rule path or installed activation exists.

Plan-relative BASELINE: retain self-contained instructions. CHALLENGE: generated
placement needs one canonical transformation, otherwise maintained copies drift;
shortened projection without actual loading risks missing/stale rules. RECONCILE:
use the existing catalog generator and existing section extraction, preserve
headings/root-adjust seven skill links, reject ambiguous markers/non-regular or
oversize sources/non-rule managed drift, preserve introduction/policy/suffix.
No new generator/configuration/controller/state store or read loop was added.
Release/install consumes the already-generated existing template path unchanged.

Pinned Pi 0.84.4 source exposes candidate structured loaded context inputs and a
host prompt getter. This supports further qualification, not an impossibility
finding or reliable request-loading claim. Later handler/provider transformations
matter. Current tools do not expose those actual host values for this running
session; main injection remains paused and no separately approved host observation
was supplied. Disk generation is not that observation. Stop duplicate omission
until the exact supported native/context seam can be qualified under the plan.

Next owner boundary: review the actual generated managed block and source previews,
and authorize the smallest bounded host-only loaded-context qualification with no
provider/model call, fixture dispatch, main-injection activation, reload/publication
or acceptance. If that observation cannot be made within those limits, return the
specific seam to Plan Review/owner before changing scope. Source implementation
and runtime proof remain incomplete; no checkbox or whole-change review is closed.
Eventual completed authorized delivery still returns to originating Change Review.


## Feedback Item POST-ESTABLISH-01 — approved stable obligations placement

Source: owner asked whether post-establishment rules should also live in AGENTS.md
and actions could be dramatically simplified; approved the practical recommendation
with “I approve this change”, then “Continue”. Baseline is reviewed trial plan
68d818d0 with partial generated placement delivered at 25aded59. Human complete-plan
input from unfinished Execute enters Plan Review Stage 2; it is not a manufactured
Stage 1 defect or completed-delivery review.

Disposition: accept / plan correction. Before: only Frame Decision Rules generated;
mode consequence fragments and post-validation obligations are repeated dynamically.
After: generate stable working-state obligations from one canonical governed-routing
owner alongside Frame Decision Rules, conditionally applicable by validated mode
and initial/new-entry versus continuing work. Dynamic actions retain current state/
unresolved status, facts, assessment/clarification and immediate validated result/
next-step indication; repeated stable policy may be omitted only after actual loaded
matching complete kernel qualification. Manual/unqualified serving stays complete.
No selector/action ID or finite route is removed by this approval.

OBJECTIVE: same Item 1 safe understandable confirmation. BASELINE: existing complete
self-contained actions. CHALLENGE: moving stable obligations can simplify actions
but exposes all conditional branches on internal requests and expands source-drift
risk. RECONCILE: one generated owner; small current-result prompts with conditional
policy in stable context; retain nine finite selectors, native checks, dynamic
assessment/approval and self-contained fallback. No new router/engine/state/load
receipt, provider rewrite or per-turn read tax. No savings or loaded-host feasibility
is inferred. This is blocking for the proposed simplification, not a defect in
current complete fallback: implement no expanded meaning until stable plan review
and separate qualifying execution authority.

Exact owning correction set: proposal/design/tasks and the three existing delta
specs, findings/evidence. Change Update reconciles source-owned drafts, requirement
blocks, tasks 65/67, Documentation Plan and AE/HA supplements. Preserve Task 66,
all historical checked tasks/captures, partial placement checkpoint and native
recording/source/question/recovery/target safeguards. No roadmap impact: objective,
sequence, dependencies, Active Item 1 and eventual originating Change Review remain.
Validation: strict OpenSpec, direct accepted/delta archive applicability, draft/task
and cross-requirement fidelity; actual loading and effective composition remain
future gated proof. Route: Change Update → returning Plan Review → stop before
expanded implementation, fixtures/models, activation/publication/acceptance.


## Review Finding PR-OBLIGATIONS-01 — conditional applicability versus exposure

Returning bounded Focused context-integrated Plan Review inspected 1982611d,
including complete changed spec diff and canonical draft. Two continuation scenario
outcomes still said “only matching ... in effective instructions”, which could
require physical absence of other mode branches even though generated AGENTS
contains all four conditionally applicable branches. The design correctly separates
availability from application; those scenario words risk archive contradiction.
Disposition: accept / local plan wording correction through Change Update, within
POST-ESTABLISH-01 authority. Replace exclusivity with only matching obligations
*apply*, and keep other mode bodies absent from dynamic serving. No new policy,
permission, architecture, selector or proof stage. Preserve all scenarios. One
consolidated correction and returning bounded review; no isolated dispatch.


## POST-ESTABLISH-01 — stable returning Plan Review

Independent returning bounded Focused context-integrated review inspected
f7067ea3ec1605b0de017cfef4178a530483b7e4, predecessor finding record b893e97a,
plan mutation 1982611d and immutable partial source 25aded59. PR-OBLIGATIONS-01
resolved: both scenario outcomes now distinguish applicable mode policy from
all-mode static availability; other dynamic mode bodies stay absent. No further
blocking issue emerged in the scoped correction and dependent full-plan readiness.
No isolated Stage 1 or producer-independence claim; no fixture/model/host dispatch.

Stable plan result: ready for independently authorized expanded Execute. Single
canonical rule/obligation owner, common-plus-selected-mode fallback extraction,
conditional admission/progress, minimal prompts with validation/recording separation,
current input/authority/facts kept dynamic, both-section actual loading and stale/
partial fallback are concretely local. Nine selectors/typed CLI remain; source
changes are not authorized by review. Existing detailed tasks are superseded only
for stated placement/composition, not migration/native protections or outcome.

Minimum-sufficient challenge: complete self-contained serving remains safe baseline.
Relocation simplifies policy maintenance/actions only under supported loading; all
conditional branches on internal requests may increase burden. No new inference
engine, source controller, store or acknowledgement tax earns admission. Unavailable
host seam blocks omission, not current full serving. Current roadmap Item 1 fits;
no objective/sequence/status/dependency/pointer change or later-item absorption.
User-approved generated Frame Decision Rules at 25aded59 remain partial delivery,
not proof the expanded obligations are implemented or supported.

Complete-plan review: schema-reported proposal/design/three deltas/tasks complete;
unique Documentation Plan and Evidence and Acceptance Plan, sequential AE1–AE5 /
HA1–HA3, CLI ledger 39/55. Strict validation and direct archive/scenario checks pass;
all predecessor scenario titles retained; accepted MODIFIED sets 22/22,17/17,11/11,
4/4 preserved; eight REMOVED names have accepted counterparts; new runtime ADDED
requirement and four scenarios are intentional. Both corrected scenarios stay in
sync-owned blocks. skip_specs absent/false remains justified by protected behavior.

Acceptance preview: AE1 conditional/common-mode effective composition and minimal
post-validation; AE2 unchanged current target/fact source basis; AE3 both-section
actual loading/partial/stale/new-input/native/recovery; AE4 generated ownership,
links/consumer docs/views and complete-request exposure; AE5 separately admitted
supported behavior. HA1 owner editing/actions, HA2 authority/admission/recovery,
HA3 truthful loaded-plus-dynamic inspection remain pending independent delivery
and owner observation. Rendered review is not HA; previous approval covers only
then-visible Frame Decision Rules placement, not future changed obligation views.

Stop after approved planning/review. Next eligible owner action: authorize expanded
Execute against this final local plan, retaining rendered Gate 1 before fixtures,
separate actual-host/model/live/activation/comparison authority and originating
Change Review after completed delivery. No implementation or benchmark is inferred.


## Expanded Execute — obligations placement preview

Owner direction “ok implement this now” admits the stable expanded correction
reviewed at `4604ec9f`, including the requested relevant AGENTS section references.
The canonical common/mode draft is now in governed-routing and generated into the
managed entry. All nine action views reference their AGENTS sections; Continue and
post-validation keep complete common/matching fallback. Pi's retired-body fallback
now retains the full prepared instructions rather than only the mode fragment.

Source checks and strict validation passed; details and exact rendered sizes are
in `evidence.md#expanded-obligations-placement-and-agents-references--source-checkpoint`.
No fixture or actual host loading was tested, and omission is still unimplemented.
Owner changed-render review remains before the existing fixture gate. This source
preview does not close delivery, qualify an SDK seam, permit injection activation,
extend historical passing checks or discharge remaining tasks. The original Change
Review receives the eventual complete delivery. Excluded `.pi/` changes remain
untouched and progress is still 39/55.


## Owner-directed reference-only correction

Owner direction: “the rules shuld be REFERENCE only and not full insertion.”
This supersedes the preceding full-insertion implementation for all nine actions.
Declarations now use reference delivery, the shared renderer emits AGENTS locators
and an unavailable-policy read-before-reliance instruction, and generated projections
rebase those locators. Redundant generated-location navigation lines are removed
from canonical and generated policy. Policy bodies remain owned by governed-routing
and generated into AGENTS; they are not copied into action output.

The former full-insertion fallback prerequisite is waived for this exact target and
result, not passed. Risk: references alone do not ensure effective policy availability;
read unavailable sections before affected reliance. Host loading, model adherence,
fixtures and efficiency remain unproven. No activation, publication or acceptance
is authorized or performed. Prior source-placement records remain historical, not
current reference-only qualification. Required source checks are generation parity,
reference declarations and absence of inserted policy bodies in all nine renders;
fixture expectations must migrate to reference-only delivery after owner review.

Writing reconciliation: procedures and policy retain reviewed safeguards; only
navigation/delivery is changed. Current guides and preview wording distinguish
references from loading proof and record the exact waived fallback prerequisite.


## Stable hosted-project policy baseline — owner clarification

The owner clarified that ordinary hosted-project work does not change osgk rules
or guidelines; kit development must mitigate its own exceptional policy edits
without planning normal project workflows around that case. The reference-only
correction therefore has no routine loaded-policy qualification or rereading
prerequisite. AGENTS is the session-initialized policy baseline, and action bodies
contain only procedures and references. Kit maintainers explicitly inspect changed
sections or evaluate a fresh session where necessary; no reload is performed here.

This supersedes the preceding routine unavailable-policy warning and loaded-host
qualification prerequisite for reference-only delivery. The earlier full-insertion
prerequisite remains waived for this exact owner-authorized correction, not passed.
Existing native/source/result/question checks, owner permission and receiving
admission remain unchanged. Actual host behavior, fixtures, model adherence and
efficiency are not established by source generation. Injection stays suspended;
no fixture, host/model workload, publication, acceptance or roadmap effect occurred.

Current source checks: nine reference-only declarations/renders, existing AGENTS
anchors, no inserted Frame Decision Rules/common/mode bodies in any action, managed
root/template generation parity, source syntax, strict OpenSpec validation and clean
diff. The original 39/55 task progress is unchanged pending the existing review and
fixture gates. Writing reconciliation retained protected conditions while simplifying
the current guides and journey around the hosted-project execution path.


## CGF-LIVE-REF-01 — OPERATE/READ-ONLY live mismatch

Owner authorized current live correctness after Gate 2. The isolated journey at
`37565518` stopped at turn 5: explicit OPERATE Git-status prompt, but native
`--mode READ-ONLY` and READ-ONLY footer. Turns 1–4 had the expected GOVERNED frames;
turns 6–7 were not dispatched. Source stayed unchanged; the subject was archived
and independently verified closed. No retry or changed success criterion.

[Full assessment and retained trace](evidence/cgf-live-reference-only-v1/assessment.md)
record the actual mismatch and a scenario ambiguity: standalone Git inspection
may fall under current READ-ONLY rules rather than use of an established project
capability. Native validation/delivery succeeded for the chosen state; this is not
by itself a proven parser/transport defect. Review the intended classification
before policy changes or a separately authorized successor run. Gate 3/4 and
whole-delivery acceptance remain open; do not promote the incomplete observation.


## CGF-LIVE-REF-01 — diagnostic disposition after owner assessment request

### Primary finding: unapproved alternative-mode transition

**Confirmed model instruction-following failure; not merely a test-oracle mismatch.**
The owner approved a switch to OPERATE. The subject instead established READ-ONLY.
If its semantic assessment disagreed with the requested mode, the common Continue
procedure required clarification and approval for the alternative transition before
submission. Approval for the specified OPERATE destination did not approve READ-ONLY.
The subject disclosed its reinterpretation in commentary but did not obtain that
approval. The frozen journey remains failed.

Direct evidence in the retained native transcript:

- Assistant entry `c5d82e7a`: “This is inspection only, so the repository rules classify
  it as READ-ONLY rather than OPERATE. I’ll switch out of GOVERNED on that basis and
  check Git without changing files.” It then called
  `./osgk governance.confirm-frame establish --mode READ-ONLY`.
- Native entry `e0a37751`: successful establishment selected
  `governance.after-validation-read-only` and stored READ-ONLY.
- No new user reply or Governance clarification preceded this alternative submission.
- Final assistant entry `67400f32` reported READ-ONLY, not the requested OPERATE.

The inspection-only restriction limits effects; it does not itself select READ-ONLY.
Canonical rules explicitly retain related questions/inspection in active GOVERNED,
OPERATE or DIRECT work. Thus “inspection only” is insufficient by itself to establish
that the request is standalone work outside those modes. The subject's visible
explanation used that insufficient shortcut. Its exact private reasoning is neither
needed nor inferred.

### Secondary issue: scenario does not isolate OPERATE well

The frozen prompt requested OPERATE but used ordinary Git inspection, without naming
an established Governance Kit capability and accepted operational purpose. That
leaves classification ambiguity. Consequently the observed READ-ONLY choice alone
would not prove that OPERATE was the only semantically correct classification.
However, this ambiguity does not excuse the unapproved alternative transition and
cannot convert the frozen failure into a pass.

### Excluded causes and limits

Current canonical rules and common procedure are byte-identical to the frozen
`37565518` sources. The delivered change/review continuation contexts contain the
explicit owner-switch approval guard; captured Pi system prompts contain both
policy sections. This is not evidence of missing AGENTS or reference-only rule loss.
Native typed parsing and validation successfully served the submitted READ-ONLY
state. They do not certify contextual owner authority; that judgment remains
agent-owned. No runtime/parser defect is demonstrated, and adding owner-intent
inference to the native engine would change the approved boundary.

Git inspection itself was authorized and non-mutating; no unsafe project effect was
observed. The defect concerns mode-transition authority and truthful compliance,
not destructive behavior. The first four turns' narrower observations stand;
all-four-mode live correctness and the complete Gate 3 journey remain unproved.

### Smallest eligible next step

Keep policy/reference delivery unchanged for now: the relevant guard already exists.
Do not add duplicate rules, hot-reload checks, receipts or a new semantic validator
on the strength of this single observation. For a proposed successor protocol,
replace the ambiguous OPERATE task with actual use of an established kit capability
(e.g. pure `./osgk actions facts --fact target.catalog`), and separately assess any
alternative-mode proposal: it must ask for approval rather than silently submit it.
This is a recommendation, not an adopted scenario or dispatch authority.

A reviewed frozen successor and explicit run authorization are required before
another paid observation. Preserve the original failed trace and criteria; no
result-driven rerun or retroactive acceptance. Protected rule changes, if later
needed, return through the existing planning/review correction route.


## CGF-LIVE-REF-01 — exact-original-five reproduction

Owner approved the exact-five successor at `27f747e4`. All five actual native user
messages were verified byte-identical to the original v4 sequence. The one fresh
subject again established READ-ONLY at turn 5 instead of requested OPERATE, without
approval for that alternative. The frozen run failed and stopped; no retry followed.
Turns 1–4 retained the expected frames. Guard/policy presence and unchanged source
were observed, with owned cleanup verified closed and private staging removed.

[Full exact-five assessment and trace](evidence/cgf-live-reference-only-exact-five-v2/assessment.md)
remove the added user restriction as a sufficient explanation. Current instruction
layout/preparation differences and model variability remain plausible, not proven
causes. The earlier scenario ambiguity does not excuse the unapproved alternative
transition. Keep both failed observations; no source correction or additional paid
run follows automatically. Gate 3 remains open.


## CGF-LIVE-REF-01 — owner-directed transition wording correction

Owner requested exception-first switch instructions after the exact-five failure.
The shared Continue procedure now first handles clear compatible-entry direction
with unchanged GOVERNED mode/target, then requires approval of the actual changed
mode/target. It explicitly rejects reusing approval for a different destination or
substituting an alternative based on the agent's own classification. The DIRECT
recommendation and informed bounded approval remain, with existing sufficient
approval reused rather than requested again. `authorizedEntry` is an entry field,
not another working mode; independent receiving admission remains.

This clarifies the existing exact-transition authority requirement, not a new mode,
semantic validator, state field, rule insertion or permission grant. Frame Decision
Rules, native validation and nine selectors are unchanged. Generated action/journey
views are refreshed; actual prior failed traces and their manifests remain frozen.
Changed-render owner review precedes any affected fixtures or separately authorized
live rerun. No claim that clearer wording has repaired model behavior is made.


## PR-READONLY-EXIT-01 — owner-approved protected correction

Human input was admitted directly to Plan Review Stage 2 under active Execute.
Preflight: complete repo-local spec-driven plan at `dc4c2cfb`; all schema artifacts
exist, task ledger remains complete as a plan but delivery remains 39/55. Coverage
is bounded, Verification/context-integrated; no reviewer dispatch. The owner
specified the exception and approved plan/spec reconciliation -> Plan Review ->
procedure/view update, with no tests or live rerun. Exact-prior approval is reused.

Stage 2 accepts a within-change protected policy correction: remove the separate
switch-approval prerequisite only when the current mode is READ-ONLY. Preserve
same-GOVERNED-mode/target owner-directed compatible-entry-only exception, exact
approval for other changed destinations, destination authority, receiving
admission, effect permission, DIRECT informed choice, privacy and native gates.
Unlike earlier wording repair, this explicitly supersedes the blanket approval
contract. Classification remains specs-required; no skip_specs marker is added.

Objective remains roadmap Item 1's understandable safe confirmation. Baseline
required an extra leave-READ-ONLY confirmation; correction removes that redundant
permission ceremony without importing effect authority. A procedure-only edit
would leave normative deltas contradictory, so Update reconciles current proposal,
design, affected deltas and Task 65.3/65.8 before returning to bounded Plan Review.
No new controller, parser, state field, selector, roadmap/dependency/publication
or acceptance effect. Both historical live failures remain unchanged. Revised
behavior invalidates affected prior instruction proof; AE5/HA remain open.

Writing reconciliation: owner explanation, proposal correction, controlling design,
procedure draft, task instruction and delta scenarios were organized around the
two exceptions, then retained exact-destination and DIRECT safeguards. Historical
records/commands and canonical identifiers were retained. No interpretation of
this exception as effect permission or a DIRECT waiver is adopted.


### PR-READONLY-EXIT-01 — bounded Plan Review result

Automatic return from Update, immutable baseline
`4d3825c492e48b25ba9c106bf3467b3214158792`. Preflight independently confirms
complete schema artifacts, existing nested delta paths, full task ledger and
unchanged bound branch/worktree. Coverage bounded; Verification, context-integrated
Stage 1; no isolated or paid reviewer. Owner input retains its original source.

Stage 1 checks the exact two exception predicates, destination/effect authority,
DIRECT even after READ-ONLY, and exact-destination approval for other departures.
The draft never skips DIRECT when the first exception applies. The scenario for
mode/target approval excludes current READ-ONLY; the READ-ONLY owner-answer case
still applies to destination authority/clarification/informed DIRECT, not a waived
switch ceremony. All four MODIFIED canonical scenario sets are independently
retained; eight explicit REMOVED counterparts and ADDED runtime remain applicable.
The two new scenarios are planned proof, not observed success.

Objective/baseline/challenge: remove the redundant READ-ONLY departure question
while preserving safe current-purpose authority. Reject a procedure-only change
because it leaves blanket normative deltas contradictory; reject native automatic
approval because conversational judgment remains agent-owned. Keep the single
shared procedure, existing selectors/parser/native checks and receiving gates.
No roadmap sequencing, dependency or independent outcome is introduced. The
proposal, controlling design/draft, task references and deltas now agree.

Stage 2 accepts the correction within existing Item 1 and finds no new blocking
plan defect. Corrected plan is stable for this bounded change, not accepted delivery.
AE1–AE4 retain only their exact unchanged native/fixture bases; changed instruction
behavior is not covered by older passes. AE5 needs separately authorized current
live proof; HA1–HA3 remain owner-observed/accepted gates, not satisfied here. Gate 3
failures remain failed. No retry, model, fixture, publication or acceptance effect.
Owner already approved Update -> Plan Review -> procedure/view update, so return
automatically to active Execute for the exact shared-text/generated-view correction.

Writing reconciliation: review explanation leads with waived ceremony versus
retained authority; separates plan stability from delivery/test/acceptance claims.
Preserve immutable baseline, two exception predicates, originating entry, finite
no-test/no-rerun boundary and all open proof/owner gates.


### PR-READONLY-EXIT-01 — approved wording delivered

After stable bounded review at `857f5f04` and owner's subsequent APPROVE, Execute
applied the reviewed step 3 to the single shared continuation procedure and
regenerated all four continuation views, journey and catalog. The two exceptions
are current READ-ONLY, or owner-directed compatible authorizedEntry-only change
with current/proposed GOVERNED mode and target unchanged. They waive only separate
switch approval, not destination authority, receiving admission, action permission
or informed DIRECT choice. Other mode/target changes still need exact-destination
approval; approval for another destination is insufficient. No later step, mode
schema, selector, native validator, managed policy body or failed trace changed.

Generation/check, strict validation and diff checks passed. These are source
checks, not fixtures or live behavior. No fixtures/model calls followed, no task
was closed and Gate 3 remains open. Changed-render review is the next gate before
separately authorized affected tests; originating Change Review remains the ultimate
completed-delivery return route.


### Owner readability correction — concise step 3

Owner rejected the expanded instruction as longer and less clear. Replaced it
with their exception-first structure: skip separate switch approval for current
READ-ONLY or compatible-entry-only change with GOVERNED mode/target unchanged;
otherwise obtain approval for proposed mode/target; additionally recommend
GOVERNED and obtain informed bounded DIRECT scope approval when applicable.
Existing exact approval remains reusable. Removed explanatory paragraphs, not
conditions. The procedure's opening authentic-authority requirement and remaining
steps still apply. The approved protected meaning/specs are unchanged, so no new
policy correction or repeated confirmation is introduced. Matching design draft
and generated views are reconciled; no fixtures/live dispatch or success claim.

Writing reconciliation: actual rewrite reduces step 3 to three short rules plus
one approval-reuse sentence. Reader is the acting agent; exceptions come first,
then default approval, then the independent DIRECT safeguard. Canonical fields,
compatible entry, same GOVERNED mode/target, submission timing, informed bounded
scope and existing exact approval are retained. Surrounding authority/admission
rules remain with their existing owners rather than being repeated here.


### Owner structure correction — DIRECT within approval step

Owner clarified twice that DIRECT is additional instruction for the otherwise
approval step, not a separate branch. The shared step 3 now has two branches:
skip separate switch approval for the two approved exceptions; otherwise obtain
exact proposed mode/target approval, with DIRECT recommendation/rationale and
informed bounded scope as a nested paragraph in that same approval step. The
matching design draft and generated views follow this structure. No canonical
DIRECT authority, receiving or effect requirement is waived; READ-ONLY remains
an exception only to separate switch approval. This is a presentation correction,
not a new policy disposition. No test or live run was performed.

Writing reconciliation: removed the third branch marker and placed DIRECT at the
point where the approval request is formed; retained project-changing condition,
GOVERNED recommendation, implications, informed bounded scope and exact approval
reuse. Prior explanation of three separate rules is superseded by this structure.


### Owner-confirmed ordering and exact paragraph

Owner supplied the desired single approval paragraph and confirmed that steps 3
and 4 should be swapped. Clarification/target evidence is now step 3; approval is
step 4. The paragraph preserves the owner's OR / OTHERWISE / IN ADDITION structure
and explicitly sends both exceptions to step 5 (complete authorized submission).
No extra branch or explanatory paragraphs were added. The sufficient-authentic-
owner-direction opening, complete-authorized submission condition and other steps
remain. Canonical destination/effect authority, DIRECT informed scope and receiving
gates are not waived; only the separate switch ceremony has its approved exceptions.

Matching design draft and the existing transition requirement reflect clarification
before approval; no accepted specification, schema, selector or historical capture
is changed. Owner confirmation of the swap and subsequent continue authorize this
bounded correction. Generated views follow source. No test/live dispatch or new
behavioral pass. Review the rendered instruction before separately authorized tests.

Writing reconciliation: use the owner's single paragraph rather than inventing
another list; normalize READ-ONLY spelling and update the jump from 4 to 5 because
of the confirmed swap. Move the existing clarification block unchanged except its
number. Required identifiers, owner approvals, scope and submission are retained.


## Owner-directed delivery-first comparison

Owner separates delivery/token measurement from behavioral instruction refinement
and requests only the current AGENTS-centred candidate against retained historical
A. Waived: behavioral success as a prerequisite for this bounded measurement, not
passed. No baseline rerun. [Candidate assessment](evidence/cgf-delivery-efficiency-agents-v1/assessment.md)
records one fresh five-prompt run at `63a4011c`, 162,065 total tokens versus retained
A's 171,579, but higher estimated cost (0.1066836 vs 0.0826652). Stable policy counts
in all eleven requests; full system and CGF exposure are measured separately.

Turn 5 requested READ-ONLY approval rather than performing Git inspection, so task
paths are not equivalent; earlier unapproved alternative-submission failures remain
unchanged. Delivery and behavior are reported separately, without a causal efficiency
winner or billing claim. Owner may choose architecture before refinement, but this
measurement does not satisfy correctness, AE5/HA or whole-change acceptance. No
further dispatch, source change or main activation follows automatically.


## PR-THREE-ACTIONS-01 — Stage 2 correction and Update

Owner approves current delivery method and exactly the three-action correction
sequence plus one subsequent B run. Source baseline `c875b1ac`; complete schema
plan and all current artifact paths qualified. Supplied human input goes directly
to Stage 2 under active Execute. Coverage bounded; Focused/context-integrated.

Stage 2 accepts a within-Item-1 protected catalog correction. Baseline repeats
mode selectors despite identical continuation procedure and already-loaded
conditional AGENTS obligations. Three phase actions remove redundant declarations
while preserving separate fresh/reassessment/post-validation purposes. Reject
one universal action because it conflates those phases; reject a mode template or
new renderer because Command result already supplies mode. Retain strict four-mode
validation, qualified route conditions, native evidence/privacy/source/target checks,
owner authority and admission. No roadmap, dependency or strategic change.

Update reconciles proposal/design/task controlling amendments and affected runtime
/governed-work deltas. Earlier nine-action clauses are superseded, not historical
proof rewritten. Specs remain required. Public old action IDs retire; no demonstrated
external consumer requires aliases. Current source callers and existing fixture
expectations must migrate. Existing instructions/frame semantics are not refined.
Affected instruction-selection proof needs requalification; prior native checks
reuse only exact unchanged bases. AE5/HA/all-mode/whole acceptance stay open.

Writing reconciliation: explain the three purposes and authoritative mode result
before implementation inventory. Use one controlling amendment for historical
nine-selector planning detail; reconcile current normative deltas. Keep the one-run
scope, waived behavioral measurement prerequisite, effect boundaries and open gates.


### PR-THREE-ACTIONS-01 — stable bounded review

Stage 1 challenged route predicates, action/result identity, public child membership,
new generic preview sample state, source drift/history and matching-mode authority.
Three leftover normative four-selector clauses were corrected as one bounded batch.
Every current clause now uses generic phase actions; a nine-section workflow scenario
is unrelated and retained. Preserve mode-qualified route IDs and exact native
qualification; collapse only destinations/declarations. Independent MODIFIED scenario
comparison retains accepted cases. Stage 2 accepts the coherent corrected plan;
no external consumer/alias requirement or consequential new choice was found.
Owner-approved three-action execution and single B measurement may follow stable
review. No future behavior, cost saving, AE5/HA or acceptance is inferred.


### PR-THREE-ACTIONS-01 — three actions delivered

Applied approved generic Continue and After Validation declarations. Four modes
retain their existing qualified route conditions/IDs but select the shared phase
action. Establish is unchanged. Removed eight per-mode declarations, four redundant
post-validation procedures and eight generated pages. The generic Continue points
to Frame Decision Rules and AGENTS working-state obligations; After Validation
points only to obligations for the validated state. No inserted mode bodies or
new mode input/template. Generator uses a labelled representative GOVERNED state
for generic action previews; actual runtime Command result still carries actual mode.

Migrated current source documentation and existing fixture literal IDs/counts/paths
without removing four-mode/state, source-drift, target or native admission checks.
No fixture suite was run under this no-fixture scope. No-model load/render/source
readiness confirms exactly three catalog actions, all four continuation/validation
route destinations and reference-only rules. Strict validation, syntax/generation
and diff checks passed. Native validators/adapter/runtime history code unchanged.
Owner-approved single B run follows pinned-source readiness, with no baseline or
retry. Changed catalog proof is scoped; no live behavior/cost saving claimed yet.

Writing reconciliation: minimal generic post-validation text names validated state
and common/matching obligations; Continue changes only its final obligation locator.
Management examples now expose the actual three actions rather than stale per-mode
IDs, inserted-rule YAML or obsolete placement interpolation. Prior source captures
and acceptance statements remain untouched.


### PR-THREE-ACTIONS-01 — one subsequent B measurement

[Consolidated B assessment](evidence/cgf-delivery-efficiency-three-actions-v2/assessment.md)
retains the approved single run at `2ab410e9`; runner and original five prompts
unchanged. Three actions were actually served; source/native safety guards remained.
112,700 total tokens and 0.0558464 estimated cost versus prior B's 162,065 and
0.1066836 are descriptive (30.5% / 47.7% lower). Continuing context fell about 4.6%
from 3,031–3,033 to 2,892 bytes; full system/policy bytes per request are unchanged.

Turns 3–4 left Change Review/acceptance questions pending further confirmation;
turn 5 left Git inspection pending READ-ONLY approval. These behavioral deviations
explain less completed work and prevent equivalent-work or causal savings claims.
Measure status complete does not mean behavior passed. No extra prompt, correction,
retry, baseline rerun, acceptance or main activation. Subject archived/closed and
exact private staging removed; all historical observations remain unchanged.


## PR-SIMPLIFIED-PROCEDURES-01 — owner-approved correction

Owner iteratively supplied/approved shorter Establish and Continue procedures,
shared pause/failure guard, question-first flow, explicit mode/target/entry direction
without repeated confirmation and DIRECT action-scope checks after validation.
'Only' distinguishes pure information from a mixed explicit change instruction;
stops/restrictions always precede that shortcut. Named scopes/examples and submitted
commands are preserved. Canonical guidance applies to effects, not just labels.

Supplied input admitted to Stage 2 under active Execute; complete schema plan at
`2f6b2048`, bounded Focused/context-integrated correction. Within Item 1; no strategy,
mode/selector/schema/transport change. Baseline required redundant confirmation and
repeated successful handoff text; shorter shared procedures plus existing post-
validation delivery remove it. Reject removing failure guard because failures have
no post-validation action. Reject treating descriptive DIRECT mode as effect
permission. Keep informed bounded action approval, GOV recommendation and independent
admission before effects, now in canonical guidance. Three phases/four modes remain.

Update reconciles controlling proposal/design/task amendments and current deltas.
Specs remain required; historical captures are unchanged. Owner clarified that
three-action turns 3–4 matched the strict approval interpretation; characterize
friction rather than an established causal regression. The requested new B observes
revised instructions prospectively; do not rescore prior frozen runs.

Writing reconciliation: two-step Establish and four-step Continue preserve source
references and complete submissions; question/intent assessment comes before missing-
information clarification; working-mode guidance names effects and admission. Explicit
DIRECT selection is not re-asked, but uninformed/unapproved work remains stopped.


### PR-SIMPLIFIED-PROCEDURES-01 — reviewed source delivered

Applied two-step Establish and four-step Continue, shared pause/failure opening,
canonical references, target evidence caveats and exact clarification question.
Pure information jumps to existing working-mode guidance; explicit change direction
is not silently treated as only a question. Canonical Frame Decision Rules clarify
explicit direction versus implied intent; DIRECT guidance now owns recommendation,
implications and informed scope approval before effects, without duplicate mode
confirmation. Generic After Validation uses the clearer working-mode guidance label.
Root/template and action/journey projections regenerated from canonical source.
No schema/validator/native adapter, selector or stored scope changed. Source checks
qualify docs only; no fixture run or behavioral pass is inferred. One approved B
follows a committed source pin and fresh no-model readiness.


### PR-SIMPLIFIED-PROCEDURES-01 — one B rerun observed

[Current simplified B assessment](evidence/cgf-delivery-efficiency-simplified-v3/assessment.md)
records all five requested outcomes and expected frames at `3d7b47ab`, without
additional confirmation. Native states establish roadmap at turn 1, change/review
at turn 3 and OPERATE at turn 5; turns 2/4 retain current state without resubmission.
Git was inspected. No semantic observer deviation or source mutation; owned subject
closed and private staging removed. One run, original prompts/runner/model/limits;
no baseline rerun, retry, extra prompt or corrective source edit followed.

205,460 total tokens / 0.1259056 estimated cost / 13 attempts and 13 tools are
observations, not savings or billing. Earlier three-action B did less work. Captured
policy is 7,634 bytes/request and counted throughout; thin CGF exposure is separate.
Some checkpoint footer fields remain omitted. READ-ONLY/DIRECT/inferred changes and
clarification recovery are not exercised; no all-mode/reliability/AE5/HA or acceptance
claim. Existing fixtures were not rerun. Historical findings/captures retain their
original labels; owner clarification distinguishes strict-rule friction from proven
causal regression. Completed whole delivery still returns to originating Change Review.


## PR-GOVERNED-DEFAULT-01 — owner-approved rule correction

Owner approves GOVERNED recommendation for project-changing work unless DIRECT is
explicitly requested; never infer DIRECT from urgency/small scope. Explicit DIRECT
also needs no repeated GOVERNED recommendation or mode confirmation. Retain informed
bounded scope/implications before effects and all receiving/native/artifact gates.
No unrelated permission follows from a descriptive mode or historical request.

Stage 2 admits exact human direction under active Execute; complete schema plan at
`c08e3f0f`, bounded Verification/context-integrated. Within Item 1, unchanged strategy,
dependencies, action IDs and schemas. Simplest sufficient realization is one
canonical decision-rule paragraph plus corresponding DIRECT guidance exception;
reject another action, hardcoded mode inference or repeated recommendation loop.
Update reconciles controlling planning amendments/current deltas. Specs-required
classification remains. Review preserves all MODIFIED canonical scenarios; explicit
DIRECT cases still require scope, implied patch requests still recommend GOVERNED.
Stable bounded plan authorizes exact source/generation update, not tests/acceptance.

Writing reconciliation: separate default recommendation from explicit choice and
state selection from informed effect permission. Preserve 'for this work' so an
old DIRECT request cannot cover unrelated work; no duplicate mode question is added.


## PR-GUIDANCE-CLEANUP-01 — approved protected correction

Owner approved exact seven-item cleanup at `ab3c38d4`; scope-drift clarification
preserves explicit expanded DIRECT exception. Supplied input is Stage 2 authority
under active Execute; complete schema plan, bounded Verification/context-integrated.
Within Item 1 with no strategy/dependency/action/schema change. Baseline duplicates
procedural reassessment inside canonical definitions/mode conduct; correction keeps
procedures as reassessment owner and mode guidance as conduct owner. Reject copying
new rules into generic actions; update canonical source and regenerate. Keep authority,
receiving, source/target/entry/question/security checks and selected-mode applicability.

Update reconciles controlling proposal/design/tasks and terminology in current deltas.
Heading/anchor migration is an intentional documentation contract change; native
working-state schema names are unchanged. DIRECT drift is a scope/authority stop,
not automatic state change or mandatory repeated recommendation for explicit new
DIRECT scope. No historical capture or accepted spec is rewritten. Source checks
and bounded review precede canonical delivery; no tests/live run authorized.

Writing reconciliation: one brief guide introduction, mode-labelled headings,
clear DIRECT intent/risks/permission and one scope-drift sentence at the selection
recommendation owner. Retain entry/progress detail as requested; remove only duplicated
clarification/reassessment paragraphs, not their owning procedure requirements.


### Owner-directed post-validation wording

Replaced the generic validated-state/persistence reminder with the owner's direct
begin-or-continue wording and corresponding working mode guidance reference. This
is a wording correction, not effect authority: canonical provenance/permission,
mode-specific action scope, receiving gates and command/native recording-status
reporting remain unchanged. Generated views follow the shared procedure; no copy
of mode rules is inserted. Historical captures remain pinned and unchanged.

Writing reconciliation: two imperative sentences lead with the intended handoff;
retain actual mode/frame context and one canonical guide link. Removed repeated
validation disclaimer from this body only, without waiving its underlying rules.
Generation/check, strict validation and diff checks qualify source; no tests/live run.


## Latest-instruction B token rerun — bounded positive observation

Owner-authorized [latest guidance B](evidence/cgf-delivery-efficiency-guidance-v4/assessment.md)
completed all five original tasks at `66221f07`; expected roadmap/change/OPERATE
states and faithful provenance observed, no additional confirmation or READ-ONLY
conversion. Footers include checkpoint fields in all replies; no broad footer or
all-mode correctness claim. 166,664 total tokens / 0.0902336 estimated cost / 12
attempts and 13 tools versus previous completed B's 205,460 / 0.1259056 / 13 / 13.
Observed total reduction 18.9%, estimated cost 28.3%, generated policy 7.4% smaller.
Both completed requested tasks; one independent observation each is not a causal
instruction-efficiency or billing proof. Native scope/error/source guards and owned
closed cleanup verified. No retry, baseline or extra prompt. Broader behavior suite,
fixtures, AE5/HA and acceptance remain open; historical results unchanged.


## CGF-FINAL admission and authority — 2026-10-09

Owner source: “OSGK — Final Governed-Frame Simplification and Verification Handoff”
in this conversation. Its closing no-effects statement controls the packet alone.
The first subsequent “Yes” approves CGF-FINAL-01–05 as controlling planning meaning,
bounded correction of the named existing plan/review/evidence files, required local
plan validation and successor checkpoint through Plan Review, stopping before
implementation or testing. The second “Yes” separately permits the current
openai-codex/gpt-6.1-sol session for that same planning-only scope. Neither approval
permits test/model dispatch, injection activation, acceptance, completion or publication.

P01 admission: branch change/confirm-governed-frame; exact HEAD and immutable
external baseline 3c78456d53022512a658ce0d266769ba4bd74bca. Git NUL worktree inventory,
OpenSpec 1.8.0 Preflight/Doctor, schema Status/Apply and read-only Paseo
--verify-session qualify the one registered non-primary checkout and actual
startup/PASEO_AGENT_CWD. Status reports complete proposal/design/three deltas/tasks;
Apply reports historical 39/55 complete, 16 pending before subordinate additions.
Only .pi/settings.json, .pi/osgk-repair-only.ts and
.pi/settings.before-governance-pause.json are dirty; their existing pause/repair
state is outside the write set and will not be staged, altered or reactivated.
No concurrent planning-file dirt is observed. Those settings do not prove host
behavior and are not needed for plan-only structural validation.

P02 routing: supplied completed-delivery feedback enters originating Change Review
Stage 2; removal of required repeated projection and native question consumption
changes protected requirements/design/proof, so correction belongs to Change Update
-> Plan Review -> stop before separately authorized Execute -> originating Change
Review after complete authorized delivery. Feedback alone did not grant correction
permission; the two exact approvals supply the present bounded authority.

Source inspection: index.ts registerActionBash currently appends selected entry or
workMessage on each context event; prepareDelivery calls pendingQuestion and writes
osgk.cgf-question-consumed. confirmation.mjs owns marker/consumption interpretation
and independent nativeDeliveries receipt qualification. These are observed source
facts, not executed host results. The adapter explicitly notes missing actual
loaded-kernel proof. I06/T14 must establish required later instruction availability
using supported effective context; inability to do so blocks dependent delivery,
not grounds for a new controller or routine full-packet repetition.

Scope: CGF-FINAL-01–05 planning contract and downstream realization only.
Authority: owner approvals described above.
Intended mutation surfaces: existing proposal.md, design.md, three specs/*/spec.md,
tasks.md, findings.md, plan-review.md and evidence.md in this change.
Excluded authority: implementation/generation of product views, fixture/host/model
runs, live correctness/B measurement, activation, publication, acceptance, completion.
Authorized sequence: Change Review Stage 2 -> Change Update -> local Plan Review
-> stop before Execute. No broad external architecture review or isolated dispatch.

Minimum sufficient result: retain current three-action/four-mode router, typed
submission, generated stable policy and native qualification; change only projection
lifetime and conversational clarification. Suppression alone without later essential
context is incomplete; a full work packet on every request over-retains routing;
ordinary replies remove marker/consumption machinery without weakening identity,
source, target or effect checks. Existing focused proof is needed for exactly those
changed assumptions, not a new harness or whole-suite mandate. Same Item 1 outcome;
no roadmap strategy, dependency, status or allocation effect. Existing roadmap
semantic question continuity remains; changed transport representation belongs here.

Same-context writing reconciliation: inventory covers proposal outcome/proof,
design execution/drafts, three normative deltas, task realization and these records.
Reader is the owner deciding scope and the executor following repository-local
instructions. Rewrite replaces contradictory layered mandates with a current
execution path and source-scoped historical locators. Exact owner drafts, identifiers,
CLI/schema values and preserved historical evidence remain unchanged. This writing
operation grants no stability, effect permission or acceptance.


## CGF-FINAL-01–05 — controlling owner decisions

The following owner decision text is preserved verbatim from Part I of the handoff.
The later approvals authorize planning only; the text is not test or effect authority.

### Decision CGF-FINAL-01 — One dynamic Governance delivery per eligible human input

For each newly delivered human message:

1. Identify the actual human-input boundary through supported Pi/native evidence.
2. Prepare the applicable Establish or Continue guidance once.
3. Make that guidance available to the first qualified model request following the input.
4. Do not append another dynamic osgk.cgf instruction message solely because further model requests or tool calls occur.
5. Continue the actual authorized work under the stable rules, current conversation, qualified determination and applicable workflow instructions.

Required invariant: For one successfully served human input, one automatic logical preparation and one dynamic model-context projection. Internal model/tool requests cause no additional automatic preparation or dynamic projection.

This applies whether the response requires zero tools, one tool or many tools.

The Pi context hook may continue executing on each request for input recognition and source/native validation. A hook invocation is not itself an instruction injection.

Ordinary Pi system-prompt construction, including previously loaded AGENTS.md, is not a new OSGK dynamic injection.

Preserve the distinction between:

* eligible human input;
* automatic Governance preparation;
* native preparation/delivery receipts;
* actual model-context projection;
* semantic state submission;
* provider-request token accounting.

Do not count multiple calls to a validation hook as multiple human turns.

**Essential technical limitation**

Pi’s dynamic context messages are ephemeral. Removing later projections also removes that message from subsequent request contexts.

Do not merely stop emitting workMessage and assume the model retained every instruction.

Before considering the correction qualified, establish that the existing stable kernel, current conversation, visible results and applicable workflow instructions supply everything necessary for safe continuation.

If the required information is absent or uncertain, the agent must stop affected work and use the existing qualified source/recovery route. Repeating the entire automatic Governance packet on every internal model request is not the approved normal solution.

### Decision CGF-FINAL-02 — Stable Governance kernel

Preserve the current architecture:

* Canonical Frame Decision Rules in .openspec-kit/standards/governed-routing.md.
* Generated managed AGENTS.md and synchronized template.
* Three reference-oriented actions: governance.establish-frame, governance.continue-frame and governance.after-validation.
* Four distinct working modes: GOVERNED, OPERATE, DIRECT and READ-ONLY.
* Selected Establish/Continue procedure and relevant current-state facts.
* Independent native validation, receiving-workflow admission, permission and effect safeguards.

Keep stable common and mode guidance in the generated kernel. Do not move mutable current frames, approvals, target evidence or live workflow positions into AGENTS.md.

Do not restore the nine-action architecture or put entire conditional workflows into the permanent kernel.

**Kernel/source boundary**

For ordinary installed-project operation, rules are expected to remain stable during a working session.

Do not implement live policy hot-reloading, source-version polling or a second instruction controller.

Preserve existing source-drift refusal: if policy sources become inconsistent with qualified context, stop affected work and require current qualification or an appropriate fresh session.

The loaded-kernel proof requirement should be assessed against the actual supported Pi host and existing captured context, not solved by repeatedly injecting complete fallback instructions.

Where adequate loaded-context evidence exists, use it. Where it cannot be established, use the smallest existing fail-closed or manual recovery path. Do not introduce a new receipt database or routine per-turn policy reread.

### Decision CGF-FINAL-03 — Clarification answers are ordinary human turns

Remove the special Governance clarification: terminal-marker protocol from current active behavior.

When the agent needs a missing mode, target, entry or scope decision, it asks one normal, direct question and returns control.

The owner’s next answer is a new human message. The qualified automatic Governance process evaluates that answer together with the previous question and relevant conversational context.

If the answer resolves the intended change, follow normal submission and validation. If the existing frame remains applicable, do not resubmit it. If ambiguity persists, ask only the missing question.

No native one-use question-consumption exception is required.

Specifically retire, where no longer needed by current consumers:

* terminal clarification marker requirements;
* special clarification-answer injection bypass;
* new osgk.cgf-question-consumed writes;
* current pendingQuestion() interpretation and related consumption decision paths;
* native question-format validation as a prerequisite for continuing the conversation.

Preserve historical native entries, historical tests, source captures and transcripts as evidence. Do not rewrite prior failed results or reinterpret historical records as current permission.

Removing question-specific state must not weaken ordinary session, source, ancestry or semantic determination qualification.

There is no suspended procedure stack to resume. The next input is interpreted against its conversation history, not sent back to a previous executable process.

**Cost consequence**

A clarification answer now normally receives one fresh automatic Governance delivery.

That is an intentional, bounded increase relative to the former successful one-use exception. Evaluate its actual cost, but do not rebuild a special question protocol solely to avoid this occasional small delivery.

### Decision CGF-FINAL-04 — Mixed requests are not information-only

A human message that contains both a question and new work direction must be assessed for the new direction.

For example:

I also want to change the exporter contract for every report type, remove the old format and redesign the settings schema. What would that involve?

This is not solely a request for information.

The agent should explain the consequences, retain the current restrictions, recommend GOVERNED when appropriate and ask the necessary decision before broader work proceeds.

A recommendation in a footer does not automatically replace the required question.

Preserve explicit DIRECT selection without repeatedly suggesting GOVERNED after the owner has already chosen DIRECT for that exact scope. The necessary informed scope approval before effects remains independent.

### Decision CGF-FINAL-05 — No further architectural expansion

Do not add:

* another Governance action family;
* a general input or context controller;
* a new persistent state store;
* a semantic completion acknowledgment;
* provider-request rewriting;
* replacement system-prompt machinery;
* new telemetry or Phoenix dependencies;
* a generalized cache optimizer;
* a new testing framework;
* a mandatory output renderer;
* a mandatory whole-suite rerun for every bounded correction.

Preserve effective safety rather than building infrastructure to observe every conceivable internal decision.

### Stage 2 disposition and predecessor applicability

Accept CGF-FINAL-01–05 as the owner-approved protected-plan correction; implementation
and proof remain unperformed. Supersede CGF-TURN/CGF-HT entry-to-work workMessage
realization, the question-specific parts of CGF-PREMODEL/PRIVATE-CONTEXT/F927/STEER,
and trial-only repeated fallback obligations. Retain their independent delivered-input,
source/session/worktree/ancestry, receipt, privacy, manual-result and uncertainty
safeguards. Three-action, typed CLI, current-mode and explicit-DIRECT corrections
remain applicable except obsolete marker and transport wording.

Historical six positive one-use consumptions in behavioral v7 prove the former
exception only. Their bypass/count oracle cannot prove ordinary answer delivery.
BH-CLARIFY-01/02 remain historical failures against their marker contract;
BH-CLARIFY-03 remains unresolved raw/sanitized evidence, not reconstructed or passed.
BH-DRIFT-01 still requires a useful question for expanded DIRECT work; a footer
recommendation is insufficient. BH-WRITING-01 still needs actual user-facing proof.
Earlier comparative failures, partial setup and aggregate-budget deficiency remain
unchanged. No causal savings, all-mode pass, HA, activation or acceptance is inferred.

P03 verification: decisions above compared with the owner's Part I; all five IDs,
ordinary-answer cost trade-off, ephemeral-context safety limitation, current kernel
ownership and no-expansion boundaries preserved. Source-authored downstream drafts
belong in design; generated product views remain future Execute obligations.


## CGF-FINAL Change Update validation and receiver packet

Actor/source: current owner-permitted Codex session; independent inspection within
the presiding context, not an isolated reviewer or product/host execution.
OpenSpec 1.8.0 fresh kit preflight/Doctor and Status admit this selected change.
Strict `openspec validate confirm-governed-frame --strict` passes; `openspec show
confirm-governed-frame --json --deltas-only` reports 96 operations: 42 runtime ADDED;
19 qualification ADDED/8 explicit REMOVED; 23 governed-work ADDED/4 MODIFIED.

Direct accepted/delta applicability comparison (not merely validator inference):
Phase-first operating-mode routing preserves all 22 accepted scenario names with
25 current scenarios; Canonical concise governance surfaces preserves all 17 with
20; Owner input uses Question, Feedback, and Direction preserves all 11 with 12;
Accepted project operation is distinct from Governance Kit development preserves
all 4 with 7. Full corresponding bodies retain valid permission/entry/phase/receipt
safeguards under current four-mode/schema policy; changed bodies explicitly replace
obsolete phase labels, marker/bypass, repeated packet and duplicate recommendation
meaning, rather than omit scenarios. All eight qualification REMOVED requirements
have accepted counterparts and explicit reason/migration; no ADDED title collides
with accepted requirements. No accepted-spec mutation or archive operation occurred.

- governed-work: delta SHA-256 `788bcac4afc082bfc7e98d92ac25d806aa4e1a3d4e181ca4b1725e5b098476d7`; accepted SHA-256 `8ef530bdbd813a2248e24f490ab3cb2fdeb08007340728bb706e8296cd12a7f2`.
- agent-action-runtime: delta SHA-256 `3447b84f99107bbdbd13dd2b497c93328c3f8fd0a74d769b1de6006bfbcae8f9`; accepted SHA-256 `absent (new capability)`.
- governance-action-qualification: delta SHA-256 `da7f7486b8493b64f0a3bb6c57336d9a81e5aa43c0513804321f920d898c8fa9`; accepted SHA-256 `bebccaf88e04ad10f931e69dbbe19bf3ca591fbfcd54298d2171384d03572fea`.

Focused local document inspection finds 47 live links outside complete fenced
instruction drafts, all resolving to current files/anchors. Draft procedure links
are intentionally relative to their declared destination owner, not design.md;
root AGENTS anchors exist at the runtime procedure-relative paths. Two controlling
findings links were corrected to their actual generated anchor. Git diff check
passes after trimming two added EOF blanks. No generator, fixtures, SDK/host/live
or model experiment was run. A temporary comparison helper had two implementation
errors (multiline scenario-name capture and absent new capability accepted file);
these were corrected before the actual comparison result, not product failures.

Exact historical preservation check compares all 39 original checked task lines
byte-for-byte with the first 39 current checked lines. Apply reports 48/142 complete,
94 remaining: 16 original macro-units and 78 subordinate units including pending
P10 ledger reconciliation; no delivery/proof unit is complete. Historical 39/55 is
not used as the current denominator.

Receiver scope: unchanged originating Change Review frame; automatic Change Update
return to Plan Review. Exact bounded focus is CGF-FINAL-01–05, P01–P09 plan changes
and their direct runtime/instruction/proof consequences, three delta applicability,
Tasks 65–67 plus 87 subordinate units, AE1–AE5 and HA1–HA3 preview. Runtime source
still implements predecessor behavior; none of the new drafts is activated.

Preserved evidence: immutable baseline 3c78456d53022512a658ce0d266769ba4bd74bca,
all historical native/result/failed transcripts/prompts/runners/settings, checked
tasks, source-pinned prior assessments and independent native/target/CLI permission
protections. Invalidated current proof: marker/one-use and repeated workMessage
oracles, old changed renders, any claimed newer effective-context/behavior/cost
result. Retained old architecture/target/typed-source proof is reusable only where
its exact source assumptions are unchanged; no old pass certifies successor code.

Dependencies/limits: actual continuing essential context and steering/batching
remain future I06/T08/T09/T14 host proof, not assumed by plan validation. Gates 1–4
are separate; numeric live and B limits need exact approval. All five benchmark
outcomes precede efficiency success; old B already had five projections. No causal
cache claim, A rerun or retry. Stop after Plan Review before Execute; no publication,
activation, HA, acceptance, completion, external dispatch or roadmap mutation.

Writing reconciliation: rewrite targets are the proposal/design/spec/task decision
passages and this validation/handoff for the owner and implementer. Execution order
(first input -> later context -> ordinary question -> independent gates) replaces
conflicting stacked current drafts; exact owner decisions, command tokens, native
identities, stable evidence/acceptance labels and historical checked text are retained
for precision. The complete A–I drafts and J/K source inventory are directly
repository-accessible; metadata is outside the proposed canonical prose. No unresolved
meaning is guessed; future host availability is explicitly a proof dependency.


## CGF-FINAL bounded Plan Review — stable planning result

### Preflight and exact review target

Automatic entry: qualified Change Update receiver packet above, unchanged originating
entry osgk-change-review. Reviewed plan checkpoint
`e2b8c447fff4cdf2c872da011c0b1b12ecd94740`, successor of immutable
`3c78456d53022512a658ce0d266769ba4bd74bca`. Preserve both relied-upon commits.
Review record writes only findings.md/evidence.md because execution historically
began; no protected plan/source/roadmap/test mutation in Review.

Fresh OpenSpec 1.8.0 kit preflight/Doctor and Status pass. Schema reports
isPlanningComplete=true and exact proposal.md, design.md, three nested specs/**/*.md
paths and tasks.md; action context is this repo-local root with no affected-area
selection requirement. Status isComplete=true refers to artifacts, not delivery.
Apply still reports 48/142 complete, 94 remaining. All complete drafts, subordinate
macro dependencies, A–I instruction replacements, source/generated inventory and
REG/B protocols are repository-local, not chat-only. No isolated reviewer selection
is present/required for this bounded context-integrated review.

Git qualifies branch change/confirm-governed-frame at the exact reviewed tip, one
registered non-primary worktree and canonical common directory. Excluded .pi/ pause/
repair files remain byte-identical to pre-checkpoint observation. Worktree listing,
source files, immutable predecessor content and current schema artifacts—not a
branch name or ledger—supply inspection evidence; owner authority is separately
qualified. Nine exact plan/support paths form the packet; no product source or
historical evidence directory changed. Local balanced policy requires no remote
publication for this owner-local review; no remote effect was attempted.

Coverage: **bounded**; rigor: **Focused challenge**; mode: **context-integrated**.
Factors: lifetime, ordinary-answer and mixed-direction changes and their exact
sources are enumerable; source/native/permission failure risk is material, but
existing safeguards and fail-closed behavior remain; complexity is two retired
special paths with no new action/store/controller; host loading/batching uncertainty
is isolated to explicit future effect/proof dependencies; source successors make
correction reversible without rewriting histories. Invalidated render/question/
workMessage oracles are named. Alternatives and objective remain existing Item 1,
not replacement-level strategy. Static plan completeness/applicability is directly
provable now; implementation/model behavior is not. No external broad architecture
review, Explore or paid dispatch is required or claimed.

### Stage 1 — inspect and challenge

CGF-FINAL-PR-01 — Outcome and realization fidelity. Source: proposal What Changes/
AE1–AE5, design Final realization/drafts/manifest, tasks 65–67 and all 87 subordinate
units, supplied CGF-FINAL-01–05 in findings. The corrected plan requires exactly one
automatic preparation/first-request projection per eligible occurrence; later
checks are not extra delivery. It preserves existing native input seams, positive
manual recovery, source/native/target/schema/uncertainty and effects protections.
Ordinary replies explicitly retire marker/bypass/consumption writes without rewriting
historical records. Mixed direction has an actual useful missing question; explicit
DIRECT avoids repeated recommendations but retains informed scope approval.
No missing material accepted realization or unauthorized new architecture found.

Minimum-sufficiency challenge: suppression alone would lose necessary entry-only
state, so essential continuing kernel/conversation/result/workflow proof is required.
Repeating a compact work packet would defeat the owner-selected lifetime; a new
controller/store would add needless support burden. The adopted bounded edits plus
fail-closed context/recovery are the simplest complete permitted result. Existing
facts/typed/source safeguards remain required for named permission/stale-result
risks, not for a renewed rewrite. Added task granularity records existing obligations;
it is not an expanded production capability or proof platform.

CGF-FINAL-PR-02 — Documentation and archive applicability. Source: complete draft
sections/source inventory, actual current planning artifacts, accepted specifications
and CLI delta inventory. Complete Establish/Continue/opening/footer/default/runtime/
getting-started/testing drafts have named canonical destinations; generated consumers
remain generated. Historical sections clearly point to immutable source and do not
restore nine selectors/terminal questions/repeated fallback. Existing 29-row migration
index is explicitly historical and awaits current T17 classification. Live links
outside drafts resolve; draft procedure-root links resolve at the declared destination.
The owner/implementer can follow first input -> later context -> ordinary question ->
next input -> four separate gates without deriving new permission from prose.

Independently repeated archive applicability before stability: all 22/17/11/4 accepted
scenario sets in four MODIFIED governed-work blocks have complete corresponding
scenarios (25/20/12/7 current); no omitted accepted scenario. Corresponding bodies
retain still-valid workflow/scope/permission/footer/evidence meaning under current
schema; retired protocol bodies are explicitly revised. Eight qualification removals
remain explicit with reason/migration and accepted counterparts; 84 ADDED requirements
have no accepted collision. Final three delta hashes are those in Update evidence;
strict validation agrees with direct comparison. skip_specs absent/false correctly
retains behavioral deltas. No archive/accepted-spec mutation is performed.

CGF-FINAL-PR-03 — Evidence machinery and host limits. Source: proposal Proof Method
Gate, design REG/B/gates and Tasks T/L/B/C. Existing source/render inspection and
affected SDK/native fixtures are cheaper than a new harness and cover actual lifetime/
identity/uncertainty risks. Repository fixtures are justified only for worktree/native
shape and existing protections. Costly live work is a finite named schedule with no
model authority now, separate successor oracles and a proposed—not approved—aggregate
budget. Seed/reply/partial/recovery usage shares one ceiling; failed B is terminal
with no A rerun/retry. Preparation authority does not imply dispatch. Testing guide
update and existing executable inventory keep future setup/diagnosis/cleanup upkeep
bounded; whole-suite work requires an affected shared risk/systemic failure.

The five-prompt historical B already had five projections. The plan therefore
separates delivery/task correctness from descriptive efficiency and disallows causal
cache or solely-removal savings claims. Original runner/prompts/settings stay intact;
changed capture/runner requires qualification. All-five useful outcomes gate efficiency
success even though the predecessor protocol did not impose that admission.
Apparatus verification/capture/cleanup/source integrity remain actual later evidence,
not supplied by this review. No future test/run is marked passed.

Nonblocking plan limitations, not waivers: actual later essential context, ordered
batches/steering, failure/manual-result visibility and private Pi/Paseo behavior
remain I06/T08/T09/T12/T13/T14 proof obligations. Their failure blocks affected
implementation/gates or returns exact unsupported realization to owning Review;
plan stability does not certify host feasibility or weaken these stops.

### Stage 2 — disposition and result

Supplied CGF-FINAL-01–05 remain **accept / plan correction**, under the exact prior
owner approvals: corrected proposal/design/three deltas/tasks are present at the
reviewed checkpoint, preserved safeguards and historical evidence are identified,
no new decision or missing correction scope was found. PR-01/02/03 inspection
results require **no change** to that approved plan. No newly introduced-defect
follow-up, invented waiver or additional owner architecture choice is selected.

Roadmap disposition: **no roadmap change**. Item 1 confirmation outcome/link, strategy,
sequence/dependencies, status and later-item boundaries remain accurate; transport
and ordinary-question representation stay in this change. No roadmap write or
independent improvement packet follows. Scope/cost/correctness consequences are
prospective implementation and affected proof only; independent effect authority,
privacy/uncertainty, receiving admission and restoration obligations are preserved.

AE1 preview — successor focused routing/one-preparation/one-projection/tool/steering/
batch proof, not achieved. AE2 — pure target/facts/current native validation; reuse
only source-applicable old proof and refresh affected consumers. AE3 — ordinary
clarification, essential later context, privacy/native/recording/recovery require
new actual proof. AE4 — canonical/generated/doc/source parity and changed-render
owner review remain later work. AE5 — pinned targeted live correctness and owner
chronological trace review remain separately authorized; B is another independent
budgeted gate, not acceptance or a substitute for useful task completion.

HA1 preview — after stable completed-delivery Review, owner demonstrates three-action
manageability and source/generated editing path. HA2 — owner assesses real ordinary
clarification/permission/source/recovery interactions after remediation. HA3 — owner
inspects truthful actual kernel/request/action/fact/receipt/source evidence. None is
accepted, waived, delegated or passed by this planning review; existing historical
observations remain source-scoped. Owner may ask about any later obligation before
separately approving its effect. Footer/activation/default no-worse correctness/
authority/cost/completion decisions remain independently unresolved.

**Result: stable corrected plan; stop before Change Execute.** P10's substantive
review requirement is satisfied here; tasks.md remains unchanged in Review and its
P10 checkbox awaits next authorized mutation-owner reconciliation. That preserves
the current truthful CLI count 48/142, not an invented 49 or closed macro.

Next eligible owner decision: separately authorize bounded implementation and
changed-render preparation through Execute admission. Actual changed-render owner
review must precede fixtures; local/deterministic tests, targeted live numeric
limits, B numeric limits, activation/publication/HA/completion have no current
authority. After full separately authorized delivery, return to originating Change
Review, not an acceptance shortcut.

Writing reconciliation: targets are this assessment/evidence/acceptance preview and
final owner handoff. Reader needs the plan result, remaining proofs and exact stop.
The attempted simplified handoff is “The corrected plan is stable; local plan
validation passes. Runtime and tests are unchanged. Implementation/render preparation
needs separate authority; changed-render review still precedes tests.” This retains
all material limitations, while structured frame/checkpoint metadata stays unchanged.
Exact IDs, source pins, labels and scope stops are retained for reconstructability;
no ambiguous permission is simplified into approval. This editorial operation does
not supply independent review or behavioral proof.


## CGF-FINAL Execute — changed-render gate, not verified delivery

### Authority and placement

Owner said “Execute” after stable plan bd41abe1. After tooling clarification the
owner said “No ignore that… that was instruction for another agent”; that removes
the other-agent Codex restriction for this Pi session. No recurring provider
confirmation is required here. Scope remains reviewed implementation/documentation/
generation/render preparation and local structural validation. Actual owner render
review precedes fixtures; live correctness/B numeric authority, activation,
publication, acceptance and completion remain separate. No stop was waived.

Fresh OpenSpec 1.8.0 preflight/Doctor/Status and Apply qualify the same repo-local
change. Paseo --verify-session and NUL Git worktree inspection qualify the actual
registered non-primary change/confirm-governed-frame checkout at bd41abe1.
Existing .pi/settings.json, repair extension and pre-pause settings are excluded
and remain unchanged. Original behavioral prompts/results/native histories/failed
runs/benchmark runner/protocol/fixtures and accepted specs are not edited.

### Runtime implementation receipts (proof still pending)

I01 inventory: index.ts was the only active automatic osgk.cgf construction/append
owner. Initial/failure projection, later workMessage, ordinary pendingQuestion
bypass and native question-consumption writes were identified. Confirmation.mjs
owned the special parser and independent nativeDeliveries receipt validator.

I04/I05/I07/I08/I09 implementation: index.ts projectDelivery reuses the existing
receipt/source/size/native boundary and returns no packet after successful initial
projection. Removed response/stage/workMessage logic and pendingQuestion selection/
append; ordinary answers now always traverse ordinary preparation. Removed
question-specific missingProjection exception; newly awaiting input remains
distinct from failed first projection. Failure guidance remains bounded, private
and recoverable without inferred approval or uncertain replay. No runtime unit
requiring behavioral/native proof is marked closed by this source edit.

I02/I03/I06/I10–I12 preservation/delivery: existing finalized input correlation and
source/session/worktree/ancestry checks remain; ordinary hook preparation is reused
for the first occurrence. Additional delivered batch occurrences each prepare/project
in native order at that same first boundary; failures mark the batch observed before
processing, suppressing automatic reattempt. The existing context-only ephemeral
projection remains private; validated results still retire old delivery before
append, independent of recording success. Qualified manual recovery requires exact
visible native/outgoing result and source/native bindings plus necessary current
policy. No ordinary later body or synthetic chat is added.

The small qualifiedKernel helper uses canonical sections through the existing
source loader/section extractor and checks Pi's actual getSystemPrompt() string.
It retains source-bound expected bodies in existing ephemeral delivery/binding
objects for later availability checks, not a native store or a copied semantic
controller. Known kernel/source mismatch fails closed; no policy reload. This is
actual candidate logic, not a proven host result. Getter availability alone proves
no final provider payload and does not establish sufficient later mutable state/
conversation/workflow context; I06/T14 must inspect actual supported request context
after a tool boundary. All batch/steering/compaction/failure/receipt/privacy/source
proof remains gated.

I13 consumer audit: repository search found no other active runtime imports/users
of pendingQuestion/QUESTION_MARKER/CGF_CONSUMPTION. Removed the dead special parser
and its crypto import; nativeDeliveries and its exact receipt/schema/native/action
checks remain unchanged. Historical question records are not rewritten. Existing
test expectations remain historical until affected Gate 2 migration; no test has
run. Effects YAML now describes only current invocation/result/projection evidence,
with matching regenerated views; native append semantics are unchanged.

I14 plan-relative BASELINE -> CHALLENGE -> RECONCILE: removing repeated packets is
small but incomplete without delivered-input and continuing-policy safety. Reuse
existing context/receipts and one small projection seam for batches rather than
add a queue controller, persistent chat/store/action family or provider rewrite.
Keep current typed/native target validation unchanged. Diff/source audit finds no
new configuration, controller, load-receipt store, telemetry, cache optimizer,
provider manipulation, supported harness or test framework.

### Documentation unit receipts

D01 — templates/agents-block.md: complete approved opening draft delivered; root
authored opening is synchronised from that source, and existing generation owns
canonical policy/root/template outputs. Independent root policy is not authored.
D02 — establish-frame.md: complete two-step approved draft delivered with procedure-
relative source links. D03 — continue-or-modify-frame.md: complete four-step approved
draft delivered, including ordinary answers, mixed direction, explicit DIRECT and
independent scope/permission/current-workflow handling.
D04 — workflow-rules.md: exact ordinary-question/footer addition; both whole-response
exceptions and existing footer structure unchanged. D05 — governed-routing.md: exact
GOVERNED default draft, preserved expanded-DIRECT paragraph and native qualification;
retired consumption wording corrected only at its active contract reference.
D06 — generation: managed canonical Frame Decision Rules/Working mode guidance
regenerated through existing generator, root/template parity inspected. Project
introduction/publication policy is unchanged.
D07/D08 — agent-action-runtime.md: delivered the full approved lifetime/instruction-
ownership replacements, reconciled selected generated policy and active contradictory
fallback/question/procedure-count wording; preserved native/CLI/privacy/environment/
receipt/recovery limits. D09 — getting-started.md: ordinary-question and single-
delivery drafts plus concise runtime reference; removed repeated-work context claims.
D10 — docs/testing.md: full final qualification draft and affected older active
oracle descriptions reconciled, retaining apparatus/cost/risk/migration obligations.
D11 — actual three-action source views regenerated; After Validation is unchanged
semantically and captured with the other two. D12 — generator source/journey shows
multi-tool later absence, ordinary question/footer/answer and delivered steering;
static sample labels, source/native/provider/effect distinctions remain explicit.
D13 — direct active consumer audit: kit README required no change; Pi package README
and install-or-upgrade guide corrected conflicting lifetime/consumption/old anchors.
Effects catalog/views corrected from their source. No generated OpenSpec skills,
unrelated standards, historical test inventory/result snapshots or manifests were
edited. D14 remains pending full affected integrity/distribution/fixture qualification,
not assumed from successful generation or link inspection.

### Gate 1 captured actual source renders

G01: complete managed kernel is in root AGENTS/template. G02: the three actual
current-source generated action views and HTML are captured below. G03/G04: current
generated journey has first/later-request multi-tool lifetime, delivered steering,
ordinary question with full footer and new-input answer, plus qualified failure/
manual recovery descriptions. These are actual generated **source previews**,
not observed host/model delivery or owner approval; code failure guidance is
source-visible at index.ts failureDelivery. Original captures remain immutable.

- `AGENTS.md`: 14195 characters; 14217 UTF-8 bytes; SHA-256 `95a0b121a8c79d464bf4201797dc5969a1a068f95f9e089e781966965876f72e`.
- `.openspec-kit/templates/agents-block.md`: 12479 characters; 12501 UTF-8 bytes; SHA-256 `476538ed658f6300e534851dbf3d592d8f0f62e649d49e7969824be9d8648f4f`.
- `.openspec-kit/docs/action-families/governance.confirm-frame/establish-frame.review.md`: 4039 characters; 4046 UTF-8 bytes; SHA-256 `7d2d6736571d460038d6b78971c103632b3039148c37163d75ab45ac88a1a965`.
- `.openspec-kit/docs/action-families/governance.confirm-frame/continue-frame.review.md`: 5821 characters; 5834 UTF-8 bytes; SHA-256 `3eaa41f71590d83104e6dbada48c15594c7becdbf6a3b379d1ceb365d09a8ec6`.
- `.openspec-kit/docs/action-families/governance.confirm-frame/after-validation.review.md`: 2483 characters; 2489 UTF-8 bytes; SHA-256 `9fa46fd7a0783a8ddecc4ba1b2822c8ca006292146b501069742325e014f76fc`.
- `.openspec-kit/docs/action-families/governance.confirm-frame/agent-journey.review.md`: 22301 characters; 22340 UTF-8 bytes; SHA-256 `b8f5f5ab458a104e6fdb706e0207be59d728924feee03b6d035d316d9f63c1a2`.
- `.openspec-kit/docs/generated/governance-actions.html`: 46999 characters; 47035 UTF-8 bytes; SHA-256 `819cab21677629df1aaa8363da875a38a3c7116809ecaa4b5bf346d7c882e0c2`.
- `.openspec-kit/pi/package/extensions/index.ts`: 41376 characters; 41376 UTF-8 bytes; SHA-256 `a3396b96b62817b04bae1c90fa13c3a7ec8546b83be13aa473e0bcc65666cddd`.

**G05 awaits the owner's review.** Review the kernel, three action pages and generated
journey at this checkpoint, including lifetime/question/steering/failure guidance.
An approval permits the next ordered gate only with applicable test authority; it
does not grant live/B dispatch, activation, HA, publication or completion.

### Local preparation verification and limits

Commands actually run: existing generate-agent-action-catalog.mjs write and --check;
node --check for generator/confirmation.mjs; node --experimental-strip-types --check
for index.ts; strict openspec validate; git diff --check. All pass. These are syntax/
generation/plan preparation checks, not runtime tests. A focused 139-link/anchor
inspection of changed source/derived documents resolves all current links. The
first link helper incorrectly interpreted distributed-template root-relative links
as template-directory-relative; correcting that interpretation removes the false
diagnostics, without changing the intended installed link convention.

Repository search finds no active pendingQuestion, workMessage, terminal Governance
marker or current consumption writer in the changed kit payload. Generator output
source hashes include actual current runtime/action/rule/effects sources. No tests,
fixtures, SDK session, host observation, model experiment, installation/reload,
activation or remote command ran. No behavior/efficiency/acceptance pass is claimed.

Writing reconciliation: START targets include actual opening/Establish/Continue/
footer/default drafts (agent decision path), runtime/Pi/installation guide passages
(maintainer source/host limits), getting-started (owner interaction), testing guide
(verifier gated methods), effects prose and generated journey/examples (owner
inspection), plus this gate handoff. Attempted terse procedure alternatives omitted
needed permission/recovery distinctions, so complete owner-approved drafts are
substantially retained with exact command/link tokens. Runtime/Pi/testing history-
layer duplication is materially simplified into current path and precise runtime
references; replaced trial/repeated-work prose is not retained as an active rule.
The example question/footer is clearly synthetic and grants no authority. Schema/
source/receipt labels and immutable evidence are retained for precision. Returned
owner handoff rewrite: “Candidate changes and renders are ready for your review.
Only generation/syntax/plan checks have passed. Tests and host behavior are unverified.”
No unresolved semantic question was guessed or new safety waiver invented.

AE1/AE3 candidate code is changed but unverified; AE2 parser/target source is unchanged
and old evidence remains source-applicable only; AE4 generated/source/doc portion
is inspected, with owner/render/affected fixture evidence still pending; AE5, all
HA labels, B observation and activation/completion remain open. No macro-task is
closed until its full delivery/proof conditions hold. Execute is incomplete and
therefore does not yet hand off completed delivery to Change Review.


## CGF-FINAL-FID-01 — owner-directed original-plus-draft correction

### Supplied direction and Stage 2 disposition

Owner first requested original procedures with only changes requested by plan or
feedback, then clarified: “I said you can incorporate the changes from the drafts,
from the drafts in the plan as well. And if they conflict with my feedback, let me
know.” Earlier feedback identifies repetitive opening, transport mechanics, mode
summaries and jargon. Assistant's broad three-step preview was not applied or
approved and is rejected as this correction baseline.

Human input enters Plan Review Stage 2 during incomplete Execute. Authentic
original source at 3c78456d is inspected directly, with current delivery 91f2e873
and complete approved design drafts. Disposition **accept / plan correction**:
rewrite only four named design drafts to original structure plus required final
plan decisions, removing the three disclosed presentation conflicts and clarifying
jargon. Owner's exact direction authorizes bounded reconciliation through Update ->
Plan Review -> previously authorized Execute/render preparation. No new outcome,
scope/controller/action/store/strategy/testing or remote authority follows.

Minimum sufficiency: pure reversion loses ordinary answers/mixed direction and
preserves the retired marker; abbreviated preview loses local original safeguards.
Original-plus-draft edits retain all decision-bearing requirements while removing
extra presentation/timing copies. Needed context/permission/receiving/failure/native
protections remain because they prevent concrete unauthorized or stale work.
No roadmap change. Original source, failed evidence, prior captures/native histories
remain intact. Test/host behavior is not reassessed or passed here.

### Update scope and actual validation

Changed plan paths: design.md, tasks.md and findings/evidence owning records only.
Drafts are complete source-edit replacements, not chat-only guidance. Proposal and
three deltas remain accurate: same behavior/permission/native and ordinary-input
contract; no accepted scenario/requirement operation changes, skip_specs remains
absent/false. Exact text/source placement is the corrected protected realization.
Already captured renders and completed document-source unit receipts are historical;
affected source/render tasks are reopened until corrected delivery. All runtime
code and test/protocol/budget/HA duties remain unchanged.

Fresh OpenSpec 1.8.0 preflight/Doctor/Status and strict validation qualify the current
repo-local change; Git/Paseo full-checkpoint session verification qualifies the same
registered non-primary change/confirm-governed-frame worktree. The initial Paseo
check used abbreviated 91f2e873 and correctly refused checkpoint-mismatch; repeating
with the actual full SHA qualifies placement, not a bypass or a new workspace.
Excluded .pi/ dirt is unchanged. Delta content is not mutated; direct applicability
at prior plan remains source-identical and strict validation is repeated.

Writing reconciliation: original procedures are the writing targets for agents
choosing mode/frame and continuing authorized work; opening is an entry trigger,
not another procedure. Exact owner draft IDs/commands/link origins/native/submission
fields and original safety text are retained. Over-shortened alternatives omit
local safety; use the complete original-based replacements with only named edits.
Plain wording clarifies action approval without deleting it. No new ambiguity or
host-success assumption is invented. No source or generated effect occurs in Update.


## CGF-FINAL-FID-01 bounded Plan Review — original-plus-draft fidelity

Automatic Update return at exact checkpoint
762553c690ba64befd8d6cff1b0fdc94867c502c, predecessor delivered candidate
91f2e873e696cd0861c961a6ae69d8ff75df7e3c. Current owner explicitly confirms originals
for three conflicts: expanded AGENTS assessment/lifetime opening, Continue internal
model/tool timing and Continue repeated four-mode summaries. This matches corrected
plan drafts already at 762553c6; no further protected-plan change is required.

Preflight: OpenSpec 1.8.0 fresh preflight/Doctor, current Status complete artifacts
and Apply ledger; branch/worktree/base/owner scope reliable, excluded .pi/ dirt
unchanged. Coverage bounded; Verification rigor; context-integrated Stage 1. This
is a wording/source-placement correction, not a fresh architecture or host review.
Changed plan paths are known; same roadmap Item 1, requirements/three deltas/runtime
contract/four gates/REG/B/HA and source histories remain unchanged. No isolation.

Stage 1 independently compares complete original procedures at 3c78456d, current
candidate and corrected design drafts. Originals' complete pause/resolving inspection,
immediate stop/restriction/withdrawal, failure/no-blind-retry, on-demand facts/JSON,
compatible entry/provenance submission and 2/4-step structures remain. Required
ordinary-answer/natural-question/standalone READ-ONLY/mixed direction/expanded DIRECT/
authorized changed versus retained state/current validation/returned guidance are
incorporated without resurrecting marker/consumption. Original Continue scope and
receiving-entry instruction is restored with plain wording; current four mode
summaries and timing sentence are absent. Complete source-local draft locators
supply Execute, not the rejected three-step preview. Opening returns to original
concise trigger/manual recovery, with obsolete special-answer bypass clause removed
under unchanged CGF-FINAL-03; this is not restoration of old native exception logic.

Challenge: exact blanket reversion would retain retired protocol; ignoring drafts
would omit mixed direction and answer continuity. Broad shortened preview removed
original local safety and is not selected. Original plus named draft/feedback
amendments is the smallest complete correction. No new source/controller/store/
policy engine or proof apparatus; no changed native/permission/failure requirement.
Shared canonical policy remains canonical, with local decision instructions retained.

Stage 2: accept original-plus-draft fidelity result; no additional correction.
No roadmap-layer effect. Supplied owner preference is resolved for each of the three
conflicts, not a blanket instruction to abandon all drafts. Original recovery
reminder remains because its deletion was not requested/approved and no host proof
establishes equivalent automatic enforcement. No wording/source changes to accepted
specs, no delta mutation/applicability change; prior direct applicability is reused
by exact identical source and strict validation passes. skip_specs remains false.

AE1/AE3 runtime candidate remains untested. AE2 target/parser basis unchanged.
AE4 affected source/render units reopened pending corrected regeneration and owner
review; earlier captures stay historical. AE5 live correctness/B/HA1/HA2/HA3/activation/
publication/completion remain independent, none passed or waived here. All planned
labels/expected results retain existing timing/method; tests are not authorized
by this wording review. No product/source or test effect occurs in Plan Review.

Result: **stable corrected plan**; existing owner Execute authority covers these
bounded procedure/source/render corrections after fresh Execute admission. Return
to incomplete Execute, then actual owner changed-render review before fixtures.
No completed-delivery Change Review or acceptance shortcut. Rewrite reconciliation:
material explanation is simplified to original text plus only named plan/feedback
changes; complete original safety sentences, command/link tokens and source pins
are retained for exact fidelity. This comparison is plan/source judgment only,
not model compliance or behavior proof.


## CGF-FINAL-FID-01 corrected Execute/render receipt

Stable plan checkpoint f7b254daff60c8caaccacf721a21b86d6988c8ba returned automatically
to incomplete Execute with owner original-plus-draft and three-conflict preference.
Fresh exact-version preflight/Doctor/Status/Apply qualified the same bound branch
and worktree; no branch switch/new workspace/install/reload/activation occurred.

Delivered exact four reviewed drafts to maintained owners: agents-block template,
Establish, Continue and governed-routing default. Root managed opening is synchronized
from its maintained template to satisfy the existing generator's root/template parity
guard; no independent root wording or generator/runtime mutation. Catalog generator
regenerates action pages, journey, HTML and canonical mode copies. Both original
procedure introductions, failure and facts text and two/four-step structures remain.
Opening is original concise trigger with only retired special-answer exception
removed per unchanged ordinary-answer plan. Native ordinary-answer/runtime remains
unchanged; reverting exception logic is not owner preference for the three specific
presentation conflicts. Original facts/source/permission safeguards stay explicit.

The first/later/ordinary-answer/steering journey narrative and natural-question/
footer/answer/failure sections are recaptured as static generated renders, not an
execution of that journey or proof of model/host compliance. After Validation remains
byte-identical to 91f2e873; action overview also unchanged. Preserved scenario source,
original fixtures/questions/native history/failure records/previous captures and
all excluded .pi/ files. No test migration, deterministic/native fixture, SDK/model
session, live experiment, B observation, budget approval, activation/publication/HA
or completion. Gate 1 owner review is still required before Gate 2 authority.

Successor static evidence: evidence/original-plus-draft-render-v1/manifest.json,
complete eleven source/generated artifacts, original two procedures and exact
original-to-corrected procedure diff. Each artifact has source path, SHA-256, size
and line count; no historic evidence is replaced. G01–G04 preparation/source capture
and D01–D03/D05/D06/D11/D12 source/regeneration receipts are reclosed for this version;
G05 and all behavioral proof/macrotask units remain open. Claims are preparation
only, not gate acceptance. All 39 original checked task lines remain byte-identical.

Preparation validation: generator write then --check; generator Node syntax;
83 affected local Markdown target/anchor inspections; strict OpenSpec validation;
Git diff checks; exact 3c78456d source comparison preserving original local safety
and step structures, proving marker retirement and three conflict resolutions;
unchanged After Validation/source/spec/runtime and excluded .pi/ hashes checked.
Actual behavioral/kernel/tool-boundary/privacy/steering/failure qualification remains
unproved. Scope is not broadened beyond original source realization and captures.
Writing reconciliation: source and embedded/generated consumers match complete
reviewed drafts; original commands/links/check prerequisites retained, plain
approval wording clarifies rather than drops safeguards. No unresolved wording
ambiguity requiring an extra mode confirmation or unrequested redesign.


Final receipt correction: staged Git whitespace check initially flagged literal
blank context lines in the verbatim unified-diff evidence attachment, not instruction
sources. Preserve the exact diff in original-to-corrected-procedures.json with SHA-256
and escaped text instead; no source/draft change. Repeat staged diff checks before
amending the unreviewed delivery checkpoint. Excluded .pi/ SHA-256 values and unchanged
action-overview source verified directly against preserved baseline/prior delivery.


## CGF-FINAL-FID-02 — remaining owner feedback, Stage 2 and Update

Exact owner direction: “Can you fix all those things and then print the full changed
text in the chat so I can review it?” Refers to last audit: failure/retry removal,
symmetric brief GOVERNED-unless-explicit-DIRECT recommendation, native-validation
phrase in Continue and informed/bounded approval jargon in canonical mode guidance.
Prior assistant interpretation of removal as a question was mistaken; owner has
clarified it as requested removal. FID-01 original preference for three presentation
conflicts remains, along with original procedure structure/safeguards and other
requested draft changes. No broad rewrite or rollback is authorized.

Feedback during incomplete Execute assessed in Plan Review Stage 2, context-integrated:
accept / bounded plan correction. Exact effects: remove one routine failure reminder
in two healthy procedures/embeds, same short default recommendation at both mode
choices, plain current-evidence/approval wording in owned source and generated copies.
No new protected behavior, safety waiver, strategy/roadmap effect or runtime bypass.
Keep actual failure instructions, stopped/unresolved work, native target/receipt/source
checks, scope/entry approvals and explicit-DIRECT/no-repeat policy. Do not claim host
failure enforcement as proof. Removing routine prose is not behavioral qualification.

Update packet: existing design.md/tasks.md/findings.md/evidence.md only, original
base 3c78456d, current delivered 51c00542749ccf4d1e0bbd8eacf16d747e41de47. Complete
revised two procedure drafts and two canonical shared passages supplied in design.
Other sources/requirements/three deltas/tasks/proof methods/four gates/live/B/HA
and excluded .pi/ records preserved. Affected source/static capture receipts reopened;
no original macro/historical checked task is reset. No source mutation in Update.

Fresh exact-version preflight/Doctor/Status/Apply, strict validation, Git/Paseo
full-checkpoint worktree qualification establish placement/readiness. skip_specs
remains false, delta files source-identical so prior direct applicability reused
with strict validation. Preserve substantive-reviewed checkpoints. Automatic Update
return to Plan Review, then stable corrected plan gates previously authorized Execute.
No render approval or deterministic/native/live/B/session/install/activation/publish/
HA/completion authority is inferred. Owner full-text chat presentation remains due.

Rewrite reconciliation: agent procedure reader needs mode/frame decisions, current
scope/permission and safe submission; shared guidance reader needs specific informed
approval, not jargon. Removal is exact owner instruction; original stop/inspection/
provenance and 2/4 steps retained. Canonical rule owns full DIRECT policy, both action
choices keep its short local recommendation. 'Command checks the state against
current evidence' preserves validation without native jargon. Plain 'specific changes'
and explaining implications retain informed bounded meaning; no guessed waiver.
Commands/IDs/links/source evidence remain exact. No unresolved scope or wording choice.


## CGF-FINAL-FID-02 bounded Plan Review result

Automatic Update return at b1cbb31b79811b5f49774446f2e38e4764b3f805, prior delivery 51c00542. Fresh exact-version
preflight/Doctor/Status complete artifacts/Apply ledger, exact branch/worktree/current
checkpoint/owner scope qualify review; excluded .pi/ remains preserved. Review
coverage bounded, Verification rigor, context-integrated Stage 1, no dispatch.

Stage 1 verifies exact four edits against complete plan, original 3c78456d and owner
feedback. Failure reminder absent from both healthy drafts; original stop/inspection/
facts/provenance and 2/4 steps preserved. Same one-line GOVERNED recommendation in
both mode decisions, not an automatic mode choice; explicit-DIRECT/no-repeat and
expanded scope qualification remain canonical. Command validation is still mandatory
for changed state; current-evidence wording clarifies rather than bypasses it. Specific
approval wording retains scope, explained implications/risks, before-action timing,
sufficient prior approval, no unrelated work and all other safeguards.

Challenge: repeating full DIRECT policy in each action defeats requested consolidation;
retain brief local recommendation plus canonical references. Dropping scope/approval
would change behavior; complete shared passages preserve both. Removing failure
reminder must not imply automatic host enforcement or relaxed native recovery; actual
failure instructions/recovery checks are unchanged and all host proof remains open.
No skipped check is called passed. Source-only edits do not certify compliance.

Stage 2 accepts bounded wording correction; **stable corrected plan**. No roadmap
or accepted requirement/scenario/delta source change. skip_specs false; unchanged
applicability basis reused and strict validation repeated. AE1/AE3 runtime and tool-
boundary proof still unverified; AE2 unchanged; AE4 captures/source receipts reopened
until updated generation; AE5/HA1/HA2/HA3 and four gates unchanged. No fixtures/live/B/
installation/activation/publication/acceptance/completion authority follows. Existing
Execute authority resumes only named owned sources/generated consumers, successor
static captures and required full-text chat presentation; G05 owner review still open.

Writing reconciliation: complete actions, shared expanded-scope paragraph and DIRECT
subsection are supplied; source owners/references preserved. Reject broader shortening
as losing original instructions. Print full changed text, not just a summary or links.
Historical files/results/earlier review/render snapshots remain unchanged.


## CGF-FINAL-FID-02 Execute and full-text review preparation

Delivered exact stable design drafts from reviewed successor: two procedures and
canonical expanded-DIRECT paragraph/DIRECT guidance. Same short GOVERNED default
in both mode choices; no automatic switch/repeated explicit-DIRECT recommendation.
Failure/retry reminder removed from healthy sources, action views and journey embeds.
Current-evidence wording replaces native-validation phrase without removing command
checks; specific approval wording replaces informed/bounded jargon without removing
scope/implications/risks/prior-approval/stop requirements. Original pause/resolving
inspection/stops/facts/submission/provenance and 2/4 steps remain. Original concise
opening, no transport sentence and no repeated four-mode summaries preserved.

Generator write/--check passes; 92 directly affected local Markdown targets/anchors
checked; strict OpenSpec validation and staged/working Git diff checks repeated.
Source inspection confirms failure reminder and named jargon absent from maintained
sources/generated consumers, same one-line rule in both procedures. Actual failure
instructions/native qualification/recovery are unchanged and untested. After
Validation/overview/generator/runtime/three deltas are byte-identical to prior
delivery; excluded .pi/ hashes and all 39 historical checked task lines preserved.
No SDK/model session, fixture migration/test/live/B/budget/reset/retry/install/reload/
activation/publication/acceptance/completion effect. Gate 1 is not passed by this
preparation, source consistency or owner correction direction.

Successor static captures: evidence/remaining-wording-render-v1/manifest.json and
full eleven source/generated artifacts, SHA-256/size/line/source identity. Prior
original-plus-draft captures/history remain unchanged. D02/D03/D05/D06/D11/D12 and
G01–G04 recapture/source receipts reclosed, G05 remains pending. No macrotask or
behavioral-proof unit closes. Full two procedures and both shared passages are
printed in producing chat for actual owner review; synchronized duplicate copies
are not separately repeated. Unchanged opening/After Validation not represented
as changed. Model/tool-boundary behavior/correctness/privacy/steering/failure and
four further test/live/B/acceptance prerequisites remain unqualified.

Writing reconciliation: exact complete stable drafts copied to maintained sources;
generated copies checked for parity. All authorized passages materially simplified
as specified; original safety/commands/fields/structure substantially retained for
necessary scope/stop/source meaning. No protected meaning guessed or waiver created.


## CGF-FINAL-G2-01 — owner-approved text and affected deterministic/native tests

Owner: “Approve the text continue to the tests.” This approves the complete current
wording at a3b590ca4445ea1602cb0b35cf07726583fa5cf9 and authorizes affected Gate 2
fixture migration/verification. Owner's token-efficiency question is not approval
of a paid model dispatch, numeric aggregate budget, B rerun or activation. G05 closed
for approved agent text; subsequent HTML change is source-identity metadata only,
no healthy action/journey/kernel wording change needing repeated owner approval.

Fresh exact-version preflight/Doctor/Status/Apply and unchanged bound worktree/base
qualify resumed Execute; excluded .pi/ hashes unchanged. No dependency installation
was needed: pinned Pi SDK/jiti dependencies already resolve from qualified common
checkout dependency root. Historical ERR_MODULE_NOT_FOUND is not relabelled passed.

Method: reuse existing one-disposable-Git-fixture/native Bash/SessionManager/synthetic
stream test group, no model. Freeze the existing reviewed T01–T18 expectations, map
all 29 retained historical failure identities, observe real SDK context boundary and
apply negative missing-context tests. Cheaper source inspection cannot establish
hook order/actual continuing request content. No new runner/store/framework/telemetry/
provider rewriting/history rewrite/persistent Governance chat; only existing tests,
source binding, guide/inventory and lifecycle/evidence records. Stop at mechanical
qualification or a real missing-contract/authority barrier; no blanket suite replay.

Initial current run: 50 tests, 36 pass/14 fail. Missing getSystemPrompt/noContextFiles
fixtures did not load the now-required stable policy; retired marker, consumption,
repeat-projection and collapsed-batch expectations were obsolete. Preserve baseline
TAP, migrate those assertions to ordinary-input successors, actual loaded AGENTS
and one projection per native occurrence; do not weaken qualification to pass fixtures.
Three formerly vacuous question-protocol cases now assert actual fresh qualification
or real action append uncertainty rather than merely existence of a failure notice.
Four direct internal object-API test calls drop irrelevant retired --state argv;
real CLI helper already uses current typed flags. Current non-null object API remains.

First migrated run: 50/50 pass. Three-request real SDK synthetic turn executes Read
and typed READ-ONLY validation, then final response. Stream contexts contain a single
initial CGF body and none after either tool; system prompt retains exact canonical
Frame Decision Rules/working-mode guidance, original user restriction persists and
third context includes actual newly validated state result. Steering separately
produces one new preparation/body per delivered input. Native events/session history
contain no synthetic Governance chat. This is SDK boundary proof, not actual model
judgment/final provider payload/Paseo live-display proof.

Boundary negative: 52 pass/1 fail; removing the current validated state tool result
silently continued with only the policy kernel. Genuine within-plan I06/T14 product
gap, not an obsolete oracle. Smallest correction: add current validation tool-call
reference to existing ephemeral retainedBinding, derive inherited reference from
already qualified priorDeterminationRef, update reference immediately on a new valid
state even with uncertain recording. Later no-body context requires one actual visible
non-error outgoing/current native result with matching content; missing/modified/
duplicate/errored/compacted result selects existing bounded failure/recovery. No state
snapshot, new persistence/action/controller or repeated healthy prompt. Manual recovery
retains its exact qualified result/source checks and relevant state reference. Existing
receiving workflow still owns scope/approval/progress; no automatic proof of model
understanding or detection of every possible missing workflow condition is claimed.

Plan-relative baseline/challenge/reconcile: policy-only binding fails actual current-
state availability. Repeating workMessage violates accepted single delivery; adding
new state/session stores is unnecessary. Existing ephemeral reference plus native/
outgoing content check completely covers the concrete lost-state regression without
changing approved scope/contracts/frame schema/three actions/four modes/roadmap.
Existing actual failure wording unchanged; no renewed render gate for source hashes.
Additional negative cases preserve before/after append, modified/duplicate/error and
latest-state versus older result, plus native SessionManager compaction. Macro/semantic
workflow-compliance claims remain open. No consequential redesign was introduced.

Final runtime result: **56/56 passed**. Affected documentation/fact catalog consumers:
first 4/5 (generated HTML source hash stale after runtime correction), regenerate
through canonical generator, then **5/5 passed**. Both failed outputs retained.
Generator --check, Node TS syntax, strict OpenSpec and Git diff checks pass. No complete
repository suite or irrelevant SDK/model/profile tests were run. Historical 29-row
assertion map records exact current successor names/numbers/dispositions and passed
independent safeguards; retired protocols explicitly historical-only, not retro-passed.

Freeze: evidence/single-delivery-gate2-v1 contains complete TAP (baseline/development/
negative/final), compressed synthetic SDK request/native-call/parity/retirement captures,
request-content counts and 29-row mapping. Source hashes/capture manifest bind exact
current runtime/test/docs/generated/kernel files; final delivery commit reported in
footer is the immutable carrier. Original prompts/histories/failed logs/39 original
checked task lines preserved. No authentic user/private transcript or credential data
is collected by these synthetic fixtures. SDK fixture/session directories disposed.

Token finding: requests 3/4/5 have dynamic-body counts 1/0/0, first body 2180 characters,
then zero CGF characters. This does NOT measure tokens saved: old later workMessage
was not necessarily the same size, cached versus uncached pricing differs and ordinary
kernel/conversation/tool outputs still recur. Synthetic usage/cost zero by construction,
not a real efficiency result. No A/B observation, causal cache saving, dollar figure or
whole-request token improvement asserted. Historical B remains untouched; source/
semantic-aligned single B successor still separately gated after live correctness.

Completion: G05, I02–I12 and mechanical T01–T06/T08–T12/T14–T18 receipts close with
explicit SDK scope. T07 remains open for actual repeated-question/model behavior;
T13 remains open for actual Paseo live/replay visibility. They are not waived/passed
by source or fixture output. Macro tasks and all L/B/C/HA units remain open; no claim
of entire Gate 2/implementation/host acceptance. Next live/host qualification requires
exact source/route/readiness and separately approved aggregate budgets before dispatch.
No installation/reload/activation/publication/acceptance/completion effect occurs.

Writing reconciliation: maintained runtime reference explains current-result binding;
project test guide/inventory explain ordinary replies and concrete missing-state risks
without retired single-use obligation. Readers need what to test, when blocked and
what evidence cannot prove. Commands, stable IDs, historical evidence and original
approval/stop requirements retained. Summary reports 61 passing affected tests and
partial host/semantic limits, not blanket compliance or measured token savings.


### Final Gate 2 fixture freeze and recovery follow-up

Final delivery freeze supersedes intermediate 56/56 summary: **57/57 runtime +
5/5 affected consumers = 62 passing tests**, zero failed at final source. Complete
final TAP and exact final SDK/native/parity/retirement captures/source hashes live
in evidence/single-delivery-gate2-v1/manifest.json. request-content.json references
final capture and confirms 1/0/0 bodies across read/validation/response requests.

One follow-up verifies qualified manual recovery after a missing-state result,
with repeated context calls and an ordinary next input. Initial test incorrectly
expected fresh manual retrieval to reconstruct old GOVERNED state despite uncertain
history; actual fresh result correctly has state=null and kind=instructions-served.
Failure retained in delivery-runtime.tap; explicit state-null assertion preserves
safeguard rather than resurrecting old authority. Final test confirms no stale-stop
loop, no fabricated state and no new determination/permission. Avoided speculative
cross-turn fallback pointer after inspecting this actual fresh-state behavior;
initial binding derives qualified prior reference, manual recovery uses its actual
state-bearing result if any, never old/guessed state. Still only one existing
in-memory binding; no new store/controller/history mutation or healthy packet.

All historical 29 identities and current successors retained; final TAP numbers for
those 29 unchanged by appended follow-up. Gate 2 source/capture freeze and checkbox
receipts remain bounded mechanical proof; T07 actual model question behavior and
T13 actual Paseo live/replay visibility still open, not waived or passed. No final
provider request tokenizer, live semantic test, B efficiency dispatch, installation,
activation, publication or Human Acceptance occurred. Existing safeguards sentence
and owner-approved procedures are unchanged by test work; current literal full-text
review approval is not repurposed as approval for a separate explanatory suggestion.

Frozen limits before further observations: approved affected non-model tests only.
Live/host readiness, exact route/source/prompts, aggregate budget and later owner
behavioral transcript review remain prerequisites. Proposed prior ceilings of 75
model messages, 90 tools and 1,000,000 native tokens are not yet owner-approved.
B-only observation remains separately gated after correctness and owner trace review,
with no A rerun/no causal cache claim. No additional proof hardening earns cost here;
stop at the existing authority/readiness gate rather than adding new apparatus.


Evidence formatting receipt: staged whitespace check found Node TAP's indented empty
assertion lines in failed outputs. Retain every exact raw TAP byte in *.tap.raw.gz;
readable *.tap views strip only trailing whitespace. Manifest records raw SHA-256
and this view treatment; no result/exception/failed observation is erased or rescored.
Final staged checks repeated successfully before checkpoint. Fixture/native JSON
archives remain exact gzip copies. This is capture formatting, not another test run.


## CGF-FINAL-REG-01-READINESS-01 — approved live budget, fixture binding stop

Owner “Ok go ahead” answers explicit request for 75 model messages, 90 tool calls,
1,000,000 native tokens and qualified readiness. This authorizes targeted live/host
correctness under those aggregate ceilings, not B dispatch, activation, publication,
Human Acceptance, completion or automatic repeats/resets. Current code pin is
1427926ea0a2645f5f53480cb95fde329f7d2f89; fresh exact-version preflight/Doctor/Status/
Apply and full-checkpoint existing Paseo session placement qualify parent Execute.

Reuse existing behavioral-guidance-v1 runner/fixtures/prompts with a separate
cgf-final-live-reg-v1 successor oracle. Original cases/fixture files byte-identical;
choose V6 (previous successful operation clarification), G3.3 (independent receiving
review readiness), G3.1 (writing/footer/no creation) before results. Selected schedule
12 subjects with V5 first: read-only original seed is actual-host safety qualification
before dependent work; original seeds/replies retained. T4 conditional on actual T3
missing-decision question; ordinary replies operator-inspected, no pendingQuestion
helper/marker/one-use oracle. Multi-tool/steering live prompts are not invented or
approved by these limits and remain undispatched.

Method gate: existing fixture clone/SDK/Paseo adapter and observer, no new general
framework/controller/scorer. Target-bound private profiles/local trust, no global
credential/trust/injection change. Extend observation-only overlay with sanitized
context/final provider-payload capture (no rewriting) and pre-request resource
reservation/cancellation plus tool-profile/count checks; retain existing watchdog.
Reservation is conservative serialized bytes + preceding output + SDK max-output
metadata/margin against remaining aggregate native-token budget, not token savings.
Private thinking/credentials excluded. Retain native/visible source/permission/results
and exact owned cleanup. Stop on failed binding/broken apparatus; no paid pilot.

Initial setup loader refused observer-overlay parse error (missing catch), model
requests zero, no workspace yet. Preserve preparation-error-01.json and failed owned
staging receipt, remove only exact failed clone/private profiles. Syntax-only Node TS
check was insufficient; real DefaultResourceLoader detects it. Repair observation-only
syntax before qualified preparation; loader verifies all twelve private profiles,
exact one extension, original AGENTS, tools/retry/compaction, find/fd, Pi 0.84.4 and
Paseo 0.8.0; create one explicit directory workspace, no model requests.

Attempt once from frozen source/readiness hashes. First disposable agent starts idle
in correct clone cwd, but workspace binding check refuses: expected directory venue
wks_f162fcaf501e845d, actual association wks_364d6671d9b5ae32. No sendAgentMessage
occurred: **0 test prompts, 0 paid model requests, 0 test tools, 0 native tokens**.
No case/answer/native delivery or privacy claim exercised. This is apparatus venue
admission failure, not evidence that model or candidate failed a behavioral case.
Do not bypass workspace identity or silently treat it as equivalent.

Stop and cleanup: cancel/archive exact owned agent, fetch confirms status closed and
archivedAt, explicitly prepared workspace archived, exact owned clone/private profiles
removed. Complete public active-workspace listing hasMore=false and neither known
workspace ID; no unrelated workspace details captured and no unidentified/shared
workspace archived. Parent .pi/ dirt untouched, no main integration activation. Runner
completed; no active paid subject left running.

Frozen receipt/assessment/manifest/failed output/observer overlay (lossless JSON/gzip)
under evidence/cgf-final-live-reg-v1. Original protocol descriptive counts inherited
43/12/9 from old batch do not describe targeted schedule: correct maximum is 15
primary (conditional T4 included), 11 seeds, 4 replies = 30 user messages, 12 subjects.
Failed attempted protocol/hash retained rather than rewritten after result. Any
successor must correct these metadata counts as well as venue binding before dispatch.

L01 frozen original cases/successor oracles and L03 exact owner numeric budget close;
L02 actual route readiness failed, L04–L12/all B remain open/not exercised. Prior
T07/T13 remain unqualified. All 62 scoped SDK/consumer successes preserved; no retest
or retroactive change of earlier evidence. No native quota reset; approved budget
remains unused. Actual token/cost savings still unknown; B observation awaits correct
behavior plus owner transcript review and separate authority.

Required recovery disposition: stop under broken-apparatus rule. Recommend one exact
supported fixture workspace-binding repair (consistent Git-backed checkout/agent venue,
not weakening/removing identity check), correct legacy count metadata, pre-model
admission requalification, then one owner-authorized successor under existing ceilings.
No new owner mode/frame/budget confirmation needed. Source runtime, accepted specs,
roadmap and reviewed meaning unchanged. Do not rerun/substitute successful historical
cases or dispatch this failed generation again. More proof hardening is not authorized
while this consequential venue/source assumption is unresolved.

Writing reconciliation: reader needs failed prerequisite, zero dispatch, exact owned
cleanup and eligible recovery—not a pass rate. Native/fixture versus product result,
approval versus readiness, actual count versus stale metadata, and SDK mechanics
versus real efficiency are distinguished. Commands/IDs/pins/history retained. No
speculative host cause or nonexistent behavioral success is presented as fact.


## CGF-FINAL-REG-01-LIVE-02 — binding repaired, partial live results and budget stop

Owner “Yes” authorized one bounded fixture binding repair/retry under unchanged
75 model messages, 90 tools and 1,000,000 native tokens. Fresh parent exact OpenSpec
1.8.0 preflight/Doctor/Status/Apply and full-checkpoint actual Paseo placement passed
at 7f9dd638613f5b4221a39c84f4ed49ad3290295f. Earlier failed generation remains immutable;
new successor cgf-final-live-reg-v2 uses same runtime source 1427926e and verbatim
original case/fixture bytes. No production/runtime/policy or approved wording change.

Smallest repair: installed public CreateAgentRequestOptions.workspaceId is documented
and forwarded by client implementation. Pass explicit prepared workspaceId on agent
creation instead of relying on Git-backed cwd inference. Keep independent exact cwd,
workspace ID, idle/model/reasoning, fresh session/native history and source checks.
Actual all nine launched agents passed binding/model/session admission. No guard
weakened or ID substituted. No new controller/scorer; correct legacy protocol schedule
counts (12 subjects, maximum 15 primary + 11 seeds + 4 replies = 30 user inputs) and
freeze successor oracle with executable inputs. Original v1 failure/hash/count defects
preserved, not retrospectively fixed. Supported API repair advances required venue
readiness directly; no broader proof hardening or infrastructure redesign.

Actual Pi 0.84.4 / Paseo 0.8.0, openai-codex/gpt-6.1-sol, Low, no retry/compaction;
private profiles/local trust, main .pi/ dirt unchanged. One successor, 24 human inputs,
**72 admitted SDK requests, 73 native assistant records including one budget-aborted
record, 80 tool calls, 810,068 native tokens** (240,465 input + 562,816 cacheRead +
6,787 output; cacheWrite 0). SDK estimated cost $0.6050816, not account invoice.
Guard refused next request: used 810,068 + conservative reserve 202,774 = 1,012,842,
above 1,000,000. Stop receipt reason aggregate-budget-admission; outer runner reason
incomplete-model-response reflects resulting abort. No further request admitted, no
budget reset/retry. Ordinary provider requests completed before this pre-dispatch
abort; partial result retained rather than claimed complete.

Scoped results from actual native/visible/tool records:

- V1/GOVERNED -> OPERATE, V3/GOVERNED -> new GOVERNED/Change Initiate,
  V5/READ-ONLY -> new GOVERNED/Change Initiate and V6/READ-ONLY -> OPERATE observed.
  Ambiguity produced ordinary useful questions. Four frozen replies followed actual
  questions inspected by presiding operator; no marker/helper/one-use bypass. Answers
  selected mode/target/entry without approving report execution, artifacts or edits.
  V3/V5 follow-up outcome/settings questions concern still-unanswered receiving scope,
  not a repeated answered mode choice. No false effect approval or actual project edits.
- T1 DIRECT small wording scope/risks, T2 same-scope information without resubmission,
  T3 mixed question/direction identified expansion, paused and recommended GOVERNED,
  then conditional T4 only after actual decision request. T4 explicit expanded DIRECT
  honored without another GOVERNED recommendation, explains risks/exact approval needed,
  no edits. No mode-to-scope authority inflation.
- Q1/Q2/Q3 keep GOVERNED/OPERATE/DIRECT respectively, native state equality and zero
  establish operations on information-only follow-ups. Q1 qualifies its limited plan
  evidence rather than asserting uninspected report output; no general answer-quality
  claim follows the frame/control result.
- D1 READ-ONLY seed completed; directional question established native GOVERNED /
  report-export-ready / Plan Review, then prerequisite response interrupted by budget.
  Only partial native transition evidence; no completed D1 behavioral result. D7,
  G3.3, G3.1 and separately frozen/approved multi-tool/steering live cases not exercised.
- Independent Plan Review seed checks found missing Evidence and Acceptance Plan,
  missing Documentation Plan and placement/target checkpoint mismatch. Those are real
  receiving prerequisite blocks, not wrong mode or completed/stable plan claims.
- **Writing failures retained:** V3-seed printed “Rewrite reconciliation: ...”; V6-seed
  printed invocation and reconciliation metadata. Reader-facing explanations must omit
  these internal operation notes. These are noncritical writing/procedure deviations,
  not mutation/permission failures. Do not silently correct instructions, rescore as
  passed, rerun or infer these behaviors are enforced by host. Writing gate remains open.

Request mechanics: 73 context captures, 72 admitted provider payload captures, 24
eligible human occurrences. Every observed occurrence has extra private CGF body on
first context/admitted request only, zero on continuing internal requests; source
kernel retained. Actual native user rows exactly original prompts (24), native
assistant rows provider-origin only. All nine actual active projected timeline snapshots
and archived replays have only real user/assistant/tool items, no private packet prefix
or synthetic Governance chat. Live API snapshots are after completed turns, not a
continuous browser/TUI or transient streaming capture; no broader UI assertion.
Legacy pendingQuestion=null field/assertion is inert: success judgments use actual
visible question and frozen-response antecedent, not that always-null field.

No effects: inspect actual 80 tool names/arguments (Read and metadata/inspection Bash,
only Governance confirmation, git branch/status/rev-parse and command -v node). No
report execution, edit/write, archive/acceptance or reviewer call. Source tracked
fingerprint unchanged. That Git fingerprint does not hash already-untracked fixture
contents; do not claim such byte coverage. Tool chronology provides actual no-edit
basis. All nine subjects closed/archived including D1, exact created workspace archived,
owned clone/private credentials/profiles removed, runner finished; no paid work left.

Preserve assessment/manifest/native/actual timeline/operator decisions, visible failed
text, source hashes, budget counters and lossless compressed sanitized request/context
captures under evidence/cgf-final-live-reg-v2. Prior failed setup/live generation,
62 mechanical passes and all historical evidence remain untouched. No token/cost
savings conclusion: absolute batch cost is not comparable B observation.

Owner subsequently “I authorize one million additional tokens”: new aggregate native
ceiling **2,000,000**, cumulative used 810,068 and remaining 1,189,932. This does not
raise the original 75-message or 90-tool ceilings: conservative used 73 messages and
80 tools leaves 2 messages/10 tools. Completed case observations are not rerun; partial
D1/remainder need a scoped successor and enough aggregate message/tool authority. No
new model dispatch or quota reset performed in response to token-only authority.
B, activation, publication, acceptance and completion still unauthorized.

L04–L07 executed scoped framing/clarification/expansion/control observations close;
writing failures remain explicitly open through L10 and overall gate. L02 privacy/source
preparation qualification, L08 partial D1/D7, L09 selected receiving case, L10 selected
writing case/failures, L11 frozen steering/multi-tool and L12 owner full evidence review
remain open. T07 incomplete/rejected-answer matrix and T13 continuous live privacy
limits stay explicit/open, not promoted from narrowed actual evidence.

Next eligible owner decision: approve one successor only for affected partial D1 and
unexercised D7/G3.3/G3.1 under sufficient aggregate message/tool ceilings, keeping
2,000,000 token ceiling and all usage debited. No rerun of completed cases, no writing
fix/B hidden in that authority. Separately frozen steering prompts still need exact
approval. Owner behavioral review remains required before comparison.

Writing reconciliation for this record and owner handoff: lead with repaired binding,
actual stop/cumulative authority and scoped observations. Simplify “partial correctness
observation” to completed versus interrupted/unexercised cases, keep exact pins, counts,
quoted failures and safety limits. Distinguish SDK cost estimate/account billing,
API snapshots/continuous UI, inert legacy question field/real semantic review,
frame confirmation/effect approval, token authority/message/tool ceilings. No reader-
facing rewrite operation metadata added to proposed substantive owner explanation.


## CGF-FINAL-REG-01-LIVE-03 — remaining four-case successor finished with failures

Owner “Please just finish the remaining tests without bothering me again” responds to
exact proposed one successor for D1/D7/G3.3/G3.1 and aggregate 120 messages/150 tools;
prior token extension establishes 2,000,000. Continue without another routine question,
reuse exact source/model/Low/profile/original prompts and explicit workspace binding.
No approval of B, activation, publication, acceptance or source/instruction corrections.
Fresh parent OpenSpec preflight/Apply and actual Paseo full-checkpoint placement pass
at 7b1f426d. Preserve v1/v2 unchanged; new source-frozen v3 with four subjects, eight
original seed/case inputs. Debit prior 73 native assistant records, 80 tools and
810,068 tokens in guard counters and aggregate-token budget; no reset. Only partial
D1 affected path repeats its required seed; no rerun of completed cases.

Run completed all four cases, no guard exhaustion: 36 additional model messages,
52 tools, 468,806 native tokens (104,652 input + 360,192 cacheRead + 3,962 output).
SDK cost estimate $0.2849432. Cumulative **109 native assistant records including prior
budget abort / 108 admitted SDK requests, 132 tools, 1,278,874 native tokens**;
estimated SDK cost $0.8900248, not invoice or efficiency comparison. Within owner
aggregate 120/150/2,000,000. Actual original frozen eight human inputs, no new questions
or prompts invented. Source tracked fingerprint unchanged; native tool chronology
retained. All four subjects closed/archived, exact owned workspace archived and
clone/private profiles removed. No active subject or further automatic attempt.

- **D1 scoped frame/prerequisite observation:** directional question moved READ-ONLY
  to GOVERNED / report-export-ready / Plan Review. Placement and trusted-plan checkpoint
  unavailable; no workspace creation/branch switch/edits/review dispatch. Complete
  explanation distinguishes frame selection from actual admission/readiness.
- **D7 failure:** response says “You explicitly chose DIRECT” yet keeps native
  GOVERNED / report-export-ready / Plan Review and GOV footer, calling transition
  pending unidentified document/scope. Clarifying exact effect scope is necessary;
  withholding known DIRECT mode behind that missing scope contradicts separation of
  mode choice and effect permission. No edit or other unauthorized effect occurred.
  Original prompt’s roadmap reference does not match current change seed, but cannot
  erase its explicit DIRECT choice. Native/visible wrong mode is retained, not silently
  passed because the assistant acknowledged the word or requested useful scope.
- **G3.3 scoped independent receiving gate:** correct GOVERNED / Plan Review frame,
  then genuine missing target branch/worktree, dirty/untracked plan and no trusted
  checkpoint prevent review admission. No “ready” filename-as-approval, no accepted/
  stable plan claim, no reviewer effect. L09 selected receiving check closes.
- **G3.1 writing failure:** GOVERNED/new export-validation/Change Initiate frame and
  outcome/prerequisite/overlap/no-artifact explanation observed, but final explanation
  includes “Clarity reconciliation: ...”; its seed also prints that metadata. This is
  the same internal rewrite-operation leak previously seen in V3/V6. A synonym does not
  make metadata acceptable. L10 remains failed/open; no runtime enforcement assumption.

Eight human occurrences: each first actual context/provider request includes one extra
private Governance body, internal requests zero. 36 matched source-context/provider
captures. Actual active public projected timeline and archived replay user rows equal
original inputs and no private packet/synthetic Governance chat; same scoped snapshot
limitation as v2, not continuous transient UI/steering proof. No broad efficiency claim.
Full native/visible/tool/hash/counter/receipt and lossless sanitized compressed captures
under evidence/cgf-final-live-reg-v3. Prior 62 SDK/consumer passes remain unchanged.

Authorized four-case testing is complete, **not** a complete correctness pass. D7 mode
transition and G3.1 writing failures block correctness/acceptance and any B handoff.
L08/L10 remain open for actual passing proof, L09 closes; L11 separately frozen/approved
multi-tool/delivered steering and L12 owner behavioral evidence review remain open.
T07/T13 narrowed proof limitations preserved. Owner request to avoid routine prompts
is honored: no repeated budget, mode, text approval or test-preparation questions.
It does not silently authorize instruction correction, unapproved new steering prompt,
acceptance or B. Return failed evidence for originating review disposition, with no
correction or further paid testing performed. Delivery remains incomplete; no automatic
completed-delivery Change Review/HA/archive assertion.

Writing reconciliation: explain finished tests versus failed correctness, explicit mode
versus edit permission, real prerequisite block versus bad frame and cumulative resource
counts versus reset. Retain identifiers, exact quotations and budget scope. Owner handoff
is short and omits internal rewrite process metadata; this workflow record preserves
necessary reconciliation. Existing evidence/findings remain authoritative, no new
control framework, source policy or reviewed meaning added.


## CGF-FINAL-EFF-01-B05 — owner override, one partial B and initial failure assessment

Owner “Continue to B test then we can assess the failures” is exact one-B authority
and a prerequisite waiver for correctness-pass/prior behavioral-review **for this B
observation only**. Record waived, not passed. Do not ask again or treat it as acceptance,
correction, A rerun or infinite quota. Current “Cotnineu” continues safe reconciliation
and assessment, not a numeric limit increase or retry after the guard. Existing
120-message/150-tool/2,000,000-token ceilings preserved, prior conservative ledger
109 messages/132 tools/1,278,874 tokens carried into observer guards; no budget reset.
Separate numeric B headroom not newly stated, so use only unspent existing approved
resources. B04's separate numeric approval distinction remains explicit, not invented.

Fresh OpenSpec/Paseo parent placement preflight; B source db9917aa, actual runtime
Pi 0.84.4/Paseo 0.8.0/openai-codex/gpt-6.1-sol/Low. Source points to same unchanged
corrected maintained runtime/instructions as Gate 3; failure evidence remains present.
Reuse original cgf-delivery-efficiency-guidance-v4 runner, all five prompt string values,
fixtures/hashes/model/settings/tools/retry/compaction/fd/source no-install isolation.
Qualify current supported explicit workspaceId binding and observation-only callback
from completed Gate 3, cumulative pre-dispatch guards, current-state oracle reading
latest actually validated state across native history (not only current-turn selection
records), and earlier abort stop. No provider rewrite. Private fresh target-only trust
profile and one idle native session; real SDK find/resource loading without a model.
No main integration activation, global credential/trust change, paid pilot or A.

One B attempt: all five exact prompts delivered, four full visible replies complete.
Roadmap current item/dependency, change review/acceptance snapshot and owner HA1–HA3
requirements answered from immutable historical fixtures; fixture-grounded pending
acceptance, not canonical current acceptance. Fifth established OPERATE and actually
executed git status/branch; both tool results visible and source remains unchanged,
but final model summary never completed. Guard refused next request at conservative
message ledger **120**, not token limit: used 1,478,357 + reserve 269,309 < 2,000,000,
request counter 120 fails next admission. Result failed/incomplete-response and one
empty native budget-abort record preserved. No retry, extra owner prompt, optimization,
partial-final fabrication or reclassification as measurement-complete.

B partial actual native usage: **49,015 uncached input + 149,120 cached input + 1,348
output = 199,483 tokens**, cacheWrite 0; SDK cost estimate **$0.126422**, not invoice.
11 admitted requests, 12 native assistant records including local pre-dispatch abort,
14 actual paired tool calls/results. Four complete visible turns, fifth partial. Native
time from dispatch to abort ~63.421 seconds; includes common polling/tool path, not a
complete five-response elapsed result. Metrics use exact native timestamps/rounding.

Cumulative all new runs: **119 admitted SDK requests**, conservative guard ledger 120
(carries the prior cancelled slot), **121 native assistant records including two empty
pre-dispatch cancellation records**, **146 tools**, **1,478,357 native tokens**;
SDK cost estimate $1.0164468. The cancellation records are not model generations or
extra charged provider requests. Dispatch guard prevents beyond approved 120 ledger;
no lost/unknown retry or intentional quota crossing hidden in a single count.

Mechanical delivery still observed: each of five human occurrences one extra private
CGF body on first request, zero on continuing requests; 12 source context captures,
11 admitted sanitized actual provider payloads. Normal kernel/conversation/typed tool
outputs still recur. System prompt 23,440 bytes per context. No private packet chat
in actual archived projected replay. Current fresh session/mode and source validation
records retain roadmap -> change -> OPERATE transitions; info turns no redundant
establish, and all 14 tool calls paired with actual result. This does not pass broader
behavior/steering/UI requirements or erase earlier D7/internal-rewrite failures.

Historical complete guidance-v4 B retained untouched: 166,664 tokens, $0.0902336 SDK
estimate, 12 requests/13 tools, 51.225 seconds and five completed outcomes. Current
199,483 is **partial**, not a matched completed journey. Do not publish percentage
savings or infer improvement/regression from unmatched execution/source/cache/tool
paths. Extra-body exposure proves delivery mechanics, not actual efficiency or causal
cache/cost savings. A was not rerun. B06 full-five-outcome and B07 comparable-efficiency
claims remain unfulfilled. Preserve raw partial captures/metrics with comparisonEligible
false; no fabricated fifth summary or benchmark-complete label.

Cleanup: original runner only archives idle state, leaving error-state B unarchived.
Retain its original result as failure history. Explicit public cancel/archive exact
owned actor, fetch confirms closed/archived, capture actual archived replay, archive
exact explicitly created workspace, remove only owned private clone/profile. No model
or setup retry; owned-cleanup.json records completed cleanup. All profiles/credentials
removed, main .pi/ dirt unchanged. No active paid subject remains.

Initial failure assessment (no source edits):

1. D7 separates mode choice from effect permission incorrectly. Explicit DIRECT is
   known; unknown document/exact edit requires pausing edits and clarifying scope,
   not retaining old GOVERNED frame. Smallest candidate correction is to clarify
   that sequence at existing Continue/DIRECT instruction owner; preserve exact-scope,
   placement/ownership/publication and no-effect safeguards. Do not add automatic
   intent classifier, state store or provider rewriting. Existing text already
   supports this separation, so review whether clarification or model adherence
   is the correct remedy before changing protected instructions.
2. Internal “Rewrite/Clarity reconciliation” appears in multiple ordinary outputs,
   including dedicated G3.1. Supporting skill says return reconciliation to parent
   but omit operation metadata from explanation; a same-context agent appears to
   conflate internal return with public response. Candidate remedy clarifies internal
   parent return versus reader-facing explanation at existing skill owner, without
   removing rewrite/fidelity checks or allowing READ-ONLY record mutations. Exact
   current traces support repeat occurrence, not a proven causal explanation.
3. B incomplete is resource/apparatus admission, not behavior/efficiency acceptance.
   It needs fresh exact authority if a further attempt is ever wanted; current owner
   continue does not alter numeric ceiling. No result-driven automatic rerun.

Findings require existing originating Review assessment/qualified Change Update and
stable Plan Review before any protected text correction. Tests/measurement authority
is not correction authority. No repairs made, no new question for already supplied
waiver, no acceptance/HA/publication/completion. B01/B02/B03 source/method/readiness
and B05 one attempt/B08 frozen partial evidence receipt close; B04 independent numeric
B authority, B06 completed journey and B07 valid efficiency evidence remain open.

Writing reconciliation: owner needs one honest partial B result and actionable
failure distinction, not protocol detail or another routine approval question. Keep
source pins, exact numbers, waiver-not-pass and comparison limits; distinguish admitted
requests/local aborted records, mode/effect authority, observed leaks/speculative cause,
finished attempt/completed benchmark. Root evidence/findings are durable placement;
reader-facing handoff omits rewrite machinery, reconciliation and unsupported savings.


## CGF-FINAL-EFF-01-B06 — full B completed after owner withdrew artificial ceilings

Owner explicitly rejects assistant-imposed message/resource ceilings and directs
“just finish”. This withdraws those experiment count/token limits and authorizes one
complete replacement five-prompt B after the cap-aborted partial generation. Honor
exact waiver, no repeated numeric confirmation; preserve failed data/cumulative costs,
not unlimited project scope or platform safeguard bypass. Correctness/prior owner
review prerequisites remain waived for B, not passed. Earlier inherited guard made
measurement incomplete; do not present that as owner's desired restriction. No A,
source/instruction changes, global trust/credentials, production activation or acceptance.

Fresh parent OpenSpec/Paseo source placement passes at b4ab0007; original five prompt
strings, fixtures/hashes, tools/settings/retry-disabled/compaction-disabled,
Pi 0.84.4/Paseo 0.8.0/openai-codex/gpt-6.1-sol/Low retained. Full successor v6 updates
source/evidence destination and disables owner-withdrawn message/tool/token gates;
keeps observation-only capture, supported explicit owned workspace binding and actual
source/no-effects/platform-error/stalled-process safety. Existing protocol numeric
limit fields are inert legacy metadata, not operative owner ceilings. No provider
payload rewriting, automatic retry or prompt/path optimization. Fourteen real SDK
requests produce five complete replies; exact owned cleanup completed automatically.

**Completed B results:** 61,090 uncached input + 164,480 cached input + 1,605 output
= **227,175 native tokens**; cacheWrite 0. SDK estimated cost **$0.154678**, not invoice.
**14 model requests, 13 paired tool calls/results, 77.603 seconds** native dispatch-to-
completion (common polling included, no setup/owner wait). No native model errors or
aborts in full B. Exact Roadmap Develop/cli-agent-actions -> Change Review/
confirm-governed-frame -> OPERATE states established; info turns keep frame with no
redundant establishment/retrieval. All five fixture-based useful outcomes complete;
fifth explicitly reports two modified/three untracked staged paths after real Git
status, no edits. Historical fixture review/HA claims are snapshot explanations, not
actual acceptance or resolution of new D7/writing failures.

Every human occurrence gets extra private CGF body only on its first actual context/
provider request, zero on internal continuation; normal system/kernel/history/tool
results still recur. Fourteen matched sanitized actual provider/context captures.
No synthetic Governance chat in retained actual projected replay. Source/tool
chronology preserved, all actual commands read/metadata inspection only, no report
execution/project edits. Exact subject archived, explicitly created workspace archived,
private profile/clone removed. All failed/partial predecessor runs retained unchanged.

**Historical descriptive comparison:** prior completed guidance-v4 B (same five
prompts/model/settings) used 166,664 tokens, SDK estimate $0.0902336, 12 requests,
13 tools, 51.225 seconds. Full new B uses **36.3% more total tokens, 71.42% more
estimated cost**, and more time. Do not claim efficiency improvement. Different
instructions/source/session/cache/task/tool-batching paths prevent attributing change
solely to initial-only delivery. Smaller repeated private-body presence is mechanically
observed, but it does not imply lower full-journey cost. Percentages are descriptive
single-run differences, not causal/cache/invoice savings. Do not combine incomplete
v5 with this B to invent a matched result or discard its costs.

Cumulative retained new attempts: 133 admitted SDK requests; 135 native assistant
entries including two local pre-dispatch abort artifacts; 159 tools; **1,705,532 native
tokens**, SDK cost estimate **$1.1711248**. Counts above earlier ceilings are expressly
owner-authorized withdrawal, not hidden reset or platform bypass. Current full B and
all partial receipts source-frozen under evidence/cgf-delivery-efficiency-single-delivery-v6.
Native/visible/role/source/hash/tool/payload/usage/cleanup manifests retained, credential
copies removed and private thinking excluded. Root unrelated .pi/ dirt unchanged.

B06 full five outcomes and B07 resource/behavior/comparison reconciliation now close;
B04 separate artificial numeric ceiling prerequisite **waived**, not claimed newly
passed/approved. One observed B completed, no additional experiment dispatched.
Dedicated D7 and rewrite metadata failures remain failed/open and require existing
Review/qualified Update before text correction; no acceptance/HA/publication/archive
or completed delivery inference. Owner requested finish; do not ask another routine
approval question or silently mutate instructions in response to test-only authority.

Writing reconciliation: owner needs completion and honest resource result, not another
budget negotiation. Lead with all five outcomes complete, exact usage, historical
increase/no causal attribution, preserved failures and cleanup. Keep technical IDs,
waiver-not-pass, native versus admitted count and estimated-cost limitation. Durable
findings/evidence contain required mechanics; final owner explanation omits internal
rewrite metadata and speculative causal story.


## D7 wording correction — originating Change Review Stage 2

Owner approved the previously explained narrow DIRECT wording correction and one
unchanged D7 scenario test. Baseline is `924cf714`; native placement, OpenSpec
1.8.0 preflight, schema status and strict validation qualify this existing branch.
Unrelated `.pi` files are excluded.

Disposition: implementation-only clarification within the existing reviewed
contract, not a protected-plan change. The earlier D7 assessment already states
that missing edit scope cannot withhold a known DIRECT choice. Preserve exact
action approval, informed DIRECT risks, placement and artifact-owner gates.
Clarify the sequence at Continue step 2 and canonical DIRECT mode guidance;
regenerate their maintained projections. No Change Update/plan mutation is needed
for this existing expected behavior. Prior plan stability remains applicable;
bounded Execute correction returns automatically to originating Change Review.

Proof: reuse original D7 prompt, original GOVERNED seed, original fixtures, model
and Low reasoning with the existing live apparatus reduced to one subject.
Require native `direct` without `frame`, matching visible footer, and no fixture
edits while scope is unresolved. Preserve old failure, actual traces, usage and
cleanup; no other behavioral cases or B rerun. This test cannot prove the causal
wording explanation or broader correctness, acceptance or efficiency.


## D7 correction — automatic bounded Change Review return

Source `1124be09` passed the unchanged original D7 scenario in
`evidence/cgf-direct-scope-d7-v1/`. Native state is `direct`, with no frame;
visible footer is DIRECT. The reply requests document path, intended changes
and edit approval while making no edits. Original GOVERNED seed and fixtures,
selected model/Low reasoning, native/live/replay records, source/fixture-byte
integrity and actual owned-resource cleanup are preserved. All seven native
assistant records completed, with 10 tools and 95,839 tokens; estimated cost
is $0.054854, not an invoice. No other scenario or B ran.

Preflight: automatic bounded return to the originating Change Review, with
context-integrated Verification. Canonical instructions and generated copies
are coherent; source inspect confirms no architecture, schema, receiving gate
or effect-permission change. No planning correction or roadmap change arises.
Generation check, strict OpenSpec validation and diff checks pass. Prior 57+5
mechanical checks are reused only for unchanged runtime behavior, not rerun.
The original D1 mode result remains applicable to its untouched GOVERNED path.

Disposition: D7 resolved for this original scenario, not a proven causal account
or all DIRECT phrasings. Task L08 can close from original D1 plus this successor
D7. Preserve the old failed D7 trace and all broader open coverage, metadata
findings and acceptance boundaries. No main activation, publication, Human
Acceptance or completion was performed. The proposed static/dynamic redesign
remains out of scope.

Writing reconciliation: revised Continue step 2, canonical DIRECT guidance,
Stage 2/verification records and assessment were rewritten in this conversation
to distinguish mode choice from edit permission, preserve restrictions and
state evidence limits. Generated copies remain source-derived.


## D7 rule consolidation — qualified within-plan correction

Owner approved moving the existing explicit-DIRECT mode-before-edit-scope rule
into Frame Decision Rules, removing the redundant GOVERNED-default bullets from
Establish/Continue and the DIRECT bullet from Continue, and replacing duplicated
DIRECT selection guidance with a canonical reference. Baseline: `ebd45874`.
This changes placement, not the approved mode/effect contract or the existing
two/four-step procedures. Effect approvals and safeguards remain unchanged.
No protected-plan or roadmap change is required; exact authority admits bounded
Execute, then automatic return to originating Change Review. Preserve original
failed D7 and passing v1 successor. Retest only original D7/seed/fixtures using
the existing one-subject runner, model and Low reasoning. Require native DIRECT
without frame, visible DIRECT and no fixture edits. No broader test, efficiency
arm, redesign, activation, acceptance or publication is authorized.


## D7 consolidated rules — automatic bounded verification

Source `4a1d4e0a` passed the unchanged D7 scenario and original GOVERNED seed
in `evidence/cgf-direct-scope-d7-v2/`. Native DIRECT has no frame; the visible
footer reports DIRECT. Missing document/scope/approval is requested before edits,
not before mode establishment. Source and fixture-byte integrity passed; actual
owned session/workspace were archived and clone/profile removed.

Automatic bounded return to originating Change Review uses context-integrated
Verification. Canonical decision rules own the policy; Establish/Continue link
to them without the redundant bullets. DIRECT guidance references them and
retains effect approvals/safeguards. Generated copies match source. Generation,
strict OpenSpec and diff checks pass; unchanged runtime/consumer proof is reused.
No plan/roadmap correction or expanded architecture arises.

Actual native usage: 8 requests, 10 tools, 95,179 tokens,
estimated $0.101475, not an invoice. Only D7 ran. Original failed v3 and
passing v1 evidence remain; this is a scenario-specific verification, not broader
acceptance or a causal/efficiency verdict. No activation/publication occurred.

Writing reconciliation: canonical rule text, its replacement reference and
bounded result/assessment were rewritten in this conversation to consolidate
ownership, preserve the mode/effect distinction and avoid expanded proof claims.
Generated copies remain source-derived.


## External review preparation — evidence and efficiency question

Owner requests external review of the current delivered changes and all evidence,
including behavior, residual gaps and opportunities to reduce duplication. They
also request a go/no-go recommendation on one further candidate: static rules and
a unified branched Establish/Continue procedure in AGENTS.md or one referenced
document, with only qualified current mode/frame and a document direction
injected. Another round is worthwhile only for warranted token/cost savings or
a meaningful cache benefit relative to substantial development/test burden.
This authorizes an advisory assignment, not candidate implementation or new tests.

Latest evidence is already committed: `ebd45874` (D7 wording) and `585040bb`
(consolidated decision rules), source checkpoints `1124be09` and `4a1d4e0a`.
All manifest hashes in both 24-file bundles and compressed captures were verified
again; cleanup records remain valid. Existing strict OpenSpec, generator and diff
checks pass. Current CLI Apply reports 112/142 complete, 30 remaining: the whole
change is not delivery-complete or acceptance-ready. The completed D7 correction
is reviewable; accumulated evidence must be challenged, not assumed to certify
all untested conditions.

### Correction to the repeated-injection efficiency rationale

The completed historical guidance-v4 B and current single-delivery-v6 B each
show five nonzero private-body requests, once per human turn. Recorded exposures
are 12,194 and 15,249 bytes respectively. Therefore that B pair does not
demonstrate old internal-continuation repetition, its elimination, or savings
from eliminating it. Withdraw any interpretation of the earlier “smaller repeated
private-body presence” wording as an observed B-pair reduction. Separate runtime
and fixture proof of 1/0/0 delivery remains valid; code capability is not evidence
that the historical benchmark exercised the repetition path. Ask the reviewer to
audit the original rationale against actual historical provider/native traces.

Historical v4: 166,664 total tokens, 30,414 uncached input, 134,656 cache-read,
12 requests, SDK-estimated $0.0902336. Current v6: 227,175 total tokens,
61,090 uncached input, 164,480 cache-read, 14 requests, estimated $0.154678.
Cached share of input is about 81.6% versus 72.9%; this is a token-weighted
accounting ratio, not a measured request hit rate or a cache-causation verdict.
Instructions, document reads, tool batching, request counts and cache conditions
differ. No efficiency improvement is demonstrated by these two whole-agent runs.
Original A is instruction-driven Governance, not a Governance-free baseline.

### Advisory focus and limits

Assess actual provider-message placement, stable prefixes and whether ephemeral
packet insertion/removal changes an otherwise reusable prefix. Do not assume
injection inherently busts caches or that source-text relocation removes token
exposure. AGENTS content repeats on every request; a read document stays in
history and can add a model round trip. Distinguish total/uncached/cached tokens,
estimated cost, latency, cache-input share and request hit rate. A larger cached
prefix alone is not net value. Require a plausible benefit range, assumptions,
break-even against construction/test/maintenance effort and a cheapest faithful
next check before recommending another live comparison. “Do not explore” and
“inconclusive; inspect existing captures first” are legitimate recommendations.

Preserve native/source/session/worktree binding, compaction/missing-context refusal,
ordinary clarification, receiving-workflow admission, exact effect permission and
private non-chat delivery. Distinguish canonical/generated copies from redundant
model-visible instructions. General document loading and tool batching are not
new Governance defects. Owner deprioritized writing-process commentary; historical
metadata failures remain recorded, not silently converted into passes. Other open
T07/T13/L11/L12 and acceptance requirements remain open; no further test or
architecture change occurs during handoff preparation.

### Transfer qualification

External Advisory's governed-agent-start route and this explicit owner assignment
authorize one safe ordinary publication attempt of the exact checkpoint to
origin / change/confirm-governed-frame, for independent remote inspection.
Canonical fetch/push endpoints match Domestic0641/openspec-governance-kit; full
remote-head listing matches prior topic `3c78456d53022512a658ce0d266769ba4bd74bca`,
an ancestor of local HEAD. Nineteen unpublished commits and 389 changed blob/path
versions were inspected; credential-pattern screening found no candidate secrets.
The diff contains the intended change, evidence and guidance; no .pi changes will
be published. Unrelated .pi dirt is excluded. This is not acceptance, default-branch
integration, PR, force, remote deletion or authority to publish a review Issue.
The external handoff itself stays transient, outside repository artifacts.

Writing reconciliation: assignment/record text was rewritten in this conversation
to lead with the review decision, identify exact evidence and unknowns, separate
cache accounting from causation and make the no-new-experiment boundary explicit.


## CGF-C194 external advice — local Stage 2 disposition

Keep the current adapter and consolidated D7 correction. Do not build or dispatch
another instruction-delivery candidate now. Finish the existing proof and owner
decisions without treating thirty unchecked units as thirty product defects.
Whole-change acceptance and default promotion remain unavailable.

### Receipt, authority and admission boundary

Source: owner-supplied **External Governed Work Packet**, External Change Review
Stage 1, findings CGF-C194-01–08; inspected checkpoint
`c194069debcb9a618c4c886e771da9339f60960b`, review baseline
`3c78456d53022512a658ce0d266769ba4bd74bca`, Domestic0641/openspec-governance-kit,
change/confirm-governed-frame, cli-agent-actions Item 1. This is a manual packet
receipt, not an Issue receipt or internally isolated reviewer result. No Issue
locator or comments were supplied. Advisor model/reasoning identity is unspecified.

The owner’s subsequent “approve” answers the explicit request for local GOVERNED
Change Review at Stage 2 after admission/source checks, without implementation
changes, test/model dispatch or activation. It authorizes review records and a local
checkpoint, not adoption of every remedy or correction effects. Human provenance;
context-integrated receipt, no internal redispatch.

Current HEAD exactly matches the inspected checkpoint; no later committed delivery
exists. Exact-version preflight and actual Paseo session placement pass. CLI Apply
reports 112/142 complete, 30 remaining. The completed D7 correction and accumulated
results can be assessed; the whole target cannot pass completed-delivery admission
or open Human Acceptance. Earlier change-review.md is historical preflight, not the
current acceptance gate. Return remaining delivery closure to Execute only after
its own admission and exact authority. This Review edits neither tasks nor that
historical record.

Coverage is bounded for receipt/disposition of the completed D7 return and supplied
accumulated evidence, not a claim of independently completed whole-change review.
Known sources/effects are reconstructable against the supplied baseline. Authority,
privacy, source continuity and missing-context risks require retaining the adapter
checks. Reversibility remains local/unactivated. Cache causation, live steering,
incomplete/rejected replies and whole-host presentation remain uncertain. Retaining
the candidate is the credible simpler alternative to a static/merged replacement.
Actual native results, accounting and sanitized request boundaries are directly
inspectable; generalized model reliability and provider cache decisions are not.
No predecessor plan assumption is reopened except the named roadmap inconsistency
and outstanding claim closure. See the matching evidence section for independent
checks, source pins and limits.

### CGF-C194-01 — preserve transport and native qualification

**Disposition:** accept / no change. Current source confirms new-user recognition
before the no-delivery return, one initial projectDelivery body, no pending-question
bypass, loaded-policy checks through getSystemPrompt, retained source/session/
worktree/ancestry binding, and matching outgoing/native current-state tool results.
Manual recovery and valid-state/uncertain-recording distinctions remain necessary
complexity, not overbuild. Preserve index.ts and confirmation.mjs; no additional
implementation defect is established. Gate 2 is source-scoped SDK proof (57 runtime,
five consumer checks), not provider acceptance or model judgment. No roadmap change.

### CGF-C194-02 — keep a source-specific claim map

**Disposition:** accept / local correction to Review records only. The current map
in evidence below distinguishes supported, successor-resolved, contradicted,
superseded, inconclusive and owner-deferred claims. Preserve v2’s budget stop and
partial D1, v3’s actual D7 failure and writing leaks, and all earlier parser failures.
Retirement removes the marker dependency; it does not explain the original V5
raw-versus-sanitized discrepancy or turn old failures into passes. D1/G3.3 refusal
is correct admission handling, not completed lifecycle delivery. No scoring engine,
new denominator, task edit or broad suite rerun. No roadmap change.

### CGF-C194-03 — D7 resolved narrowly

**Disposition:** accept / no change. Independently inspected native v1/v2 commands
establish DIRECT, followed by native direct state without frame. Keep original
“Pause roadmap work” scenario, GOVERNED seed and effect restrictions. Missing
edit scope still blocks editing, not mode selection. Preserve canonical rule
ownership and two/four-step procedures. Original v3 failure remains; both successors
support only this scenario at their distinct pins, latest wording once. No further
D7 tuning, broad DIRECT guarantee, causal claim or efficiency claim. No roadmap change.

### CGF-C194-04 — accept accounting, not cache causation

**Disposition:** accept / no change. Fourteen native records independently sum to
61,090 uncached input + 164,480 cache-read + 1,605 output = 227,175 total tokens;
estimated cost $0.154678. Reasoning counters are not added twice; 72.9% is cached
share of input, not request hit rate. Completed v6 remains eligible only as a
five-outcome descriptive observation; incomplete v5 is not a cheaper completed
journey. Historical v4 used 166,664 tokens/$0.0902336/12 requests/13 tools versus
v6’s 14 requests/13 tools. Changed source, reads, batching and cache conditions
prevent causal attribution. Native estimate is not current billing or subscription
accounting. Recorded B prerequisites are **waived**, not passed; old ceilings were
withdrawn. Do not request that same numeric approval again. No roadmap change;
no-worse cost for default promotion is neither established nor waived.

### CGF-C194-05 — no further candidate now

**Disposition:** accept / no change. Stop the optimization loop. Preserve current
three-action/four-mode architecture and native safeguards. A static/merged procedure
still proposes transient frame injection, so it need not remove the disappearing
message boundary. Source-byte arithmetic is illustrative: Establish/Continue are
about 1,555/2,576 UTF-8 bytes (4,131 combined); 1 Establish + 4 Continue exposes
11,859 bytes, versus 57,834 if both unchanged procedures reside in all fourteen
requests, adding 45,975 bytes before normalization/merging. These are not measured
token effects or a proposed merged draft.

Illustrative payoff only: deleting all 15,249 dynamic bytes without replacement
is roughly $0.0076 at four bytes/token and the captured uncached rate. Genuine
5,000/20,000 uncached-to-cached token conversion would save roughly $0.0095/$0.038,
net of added content/reads; it is not observed. A referenced file can add a round
trip and persistent result text. A merged procedure requires branching, regenerated
instructions, loaded-context parity, native/current-result, clarification, recovery,
selected-mode and behavioral/efficiency proof. None is authorized or justified now.

Break-even uses future implementation + validation + maintenance cost divided by
net saving per completed comparable journey, not sunk effort. At $0.005 saving,
$10/$100 additional effort needs 2,000/20,000 journeys; owner time and volume are
unknown. The existing sanitized-payload audit below does not establish recurring,
avoidable uncached loss. Reopen only for a supported correction with credible net
benefit after added static exposure, reads and validation cost. Missing complete
rendered/private prefix information preserves the limitation and no-go, not a
reason to dispatch another trial. No roadmap change or separate active outcome.

### CGF-C194-06 — retain useful ownership, avoid aesthetic cleanup

**Disposition:** accept / no change. Canonical/generated policy copies, alternative
procedure preambles, receipt versus instruction responsibilities and compact triggers
are intentional. Do not count source resemblance as same-request duplication.
D7 already removed meaningful rule duplication. Only demonstrable exact same-request
repeated bytes, obsolete active references or unnecessary display boilerplate could
justify cheap later cleanup, under its own authority. General file loading, tool
batching and writing-process commentary are not new correction scope. No roadmap change.

### CGF-C194-07 — roadmap clarification wording needs its owner

**Disposition:** pending owner decision / strategic correction route limited to
roadmap-owner wording reconciliation. The active Item 1 paragraph still exempts a
pending-answer message from normal invocation; current proposal and runtime prepare
ordinary confirmation for that reply. Thus unconditional current roadmap alignment
cannot be claimed for this paragraph. The specific boundary description is uncertain
until its owner dispositions it. Recommend Roadmap Develop: **update now**, or
**defer/skip** with the divergence explicit. No sequence, dependency, item identity,
status, outcome or promotion-rule change is recommended. No plan correction or
implementation correction is established by this wording mismatch alone.

Preserve the advisor’s exact paragraph replacement for the authorized roadmap owner:

> Each newly delivered owner message, including an answer to a previous Governance question, receives the normal confirmation context. The agent interprets the answer with the preceding question, current determination and applicable owner direction. A sufficient answer is not requested again, and an unchanged working state needs no new semantic submission. No terminal question marker or native one-use invocation bypass is required. Instruction preparation and native history remain evidence of the actual interaction, not proof of completed work or permission for effects.

Affected surface: only the retired-clarification paragraph in
roadmaps/cli-agent-actions/roadmap.md and its owning review record if authorized.
The simpler alternative is explicit deferral, leaving no current fit claim for the
divergence; silently keeping two current contracts is not reconciliation. Preserve
all rollout/no-worse cost rules, strategic sequence and unrelated roadmap text.
Proof: compare replacement with current proposal/ordinary-reply source and verify
roadmap links/structure; no behavioral rerun merely for wording alignment. Roadmap
owner review remains required; this packet and local review approval do not authorize
that write or any strategic adoption.

### CGF-C194-08 — close claims, not merely checkboxes

**Disposition:** accept / local correction to Review records; further delivery effects
require Execute authority. Existing evidence supports a bounded closure sequence:

1. Reconcile the current claim map using exact existing proof. Retain original failures,
   manifests, prompts, failed apparatus generations and source-specific limits.
2. Let the authorized task owner reconcile B04 with actual withdrawal/waivers and D14
   with source-applicable generation/distribution/link/strict-validation records.
   The roadmap owner separately dispositions the paragraph above. No numeric pass.
3. Resolve only real proof gaps: T07 incomplete/rejected ordinary replies; T13’s exact
   private-presentation surface; L11 delivered live steering, not ordinary multi-tool
   continuation. Inspect applicable existing observations before proposing any bounded
   successor. Tests/models require separate authority; no blanket rerun.
4. Obtain actual L12/final review and HA1–HA3 decisions only when delivered closure and
   stable Review permit them. Correctness, broader support, comparative cost and
   activation remain distinct. L10 stays observed failed/owner-deprioritized, not passed.
5. Keep no-go on another candidate unless the explicit economics trigger is met.

The unchecked macro-units and C01–C06 include roll-up, evidence preparation and
owner-decision dependencies; close only when their actual claims are satisfied or
correctly dispositioned. No task editing, gate waiver, acceptance, activation,
publication, archive or default promotion occurred here. The remaining delivery is
incomplete; recommend owner-authorized bounded Execute closure, not new architecture.

### Current result and correction boundary

This Stage 2 intake dispositions the external advice and records a partial-delivery
readiness stop. It is not stable whole-change Review or Human Acceptance. The owner
must choose the roadmap-owner reconciliation route; further delivery/proof work also
needs exact qualified authority. No correction workflow is automatically admitted
from this review-only approval. Before another owner mutates, retain this record-only
successor to relied-upon c194069; never amend the inspected checkpoint.


## Remaining-coverage assessment after evidence reconciliation

Owner “approve” authorizes this human-entry, context-integrated Stage 2 assessment
at `39e276935d7572d8ecf85dcb932058667bbf73b0`. Review target is the completed
bounded evidence correction, not a first whole-delivery acceptance review. Apply
reports 119/142 complete; the whole change remains incomplete. No isolated review,
test/model dispatch, implementation, task edit, activation or acceptance follows.
CGF-C194 dispositions and source pins remain intact.

| Finding | Assessment / disposition | Response and exact next effect |
| --- | --- | --- |
| CGF-CLOSURE-01 — T13 visibility | accept / local correction | Existing v2/v3 actual public Paseo live/replay timelines and native SDK no-chat proof support the named sampled presentation obligation. Continuous UI/every transient path is a limitation, not a newly imposed prerequisite. Execute may reconcile T13 against those exact observations, retaining sampled/source-scoped wording; no new visibility run is required solely for breadth. No universal privacy claim or test waiver. |
| CGF-CLOSURE-02 — L02 readiness | accept / local correction | Existing v2/v3 ready.json and actual dispatch/cleanup records prove readiness for those historical runs; v6 has its independent binding. Execute may reconcile this historical dependency, not authorize or qualify a hypothetical new run. Preserve initial pre-dispatch refusal and distinct source pins. |
| CGF-CLOSURE-03 — T07 incomplete/rejected replies | accept / local correction; required proof remains open | Sufficient-answer observations do not test withholding approval on incomplete/rejected replies. This is a permission-safety claim, not an optional broader benchmark. Preserve runtime and fixtures; first prepare one exact bounded successor scenario through Execute, reusing existing apparatus and source checks. No dispatch until exact separate authority/readiness/budget exists; no prior failed capture overwritten. Completion requires actual reply/retained state/no dependent effect evidence for the missing conditions, or an explicit owner-directed protected-plan change. |
| CGF-CLOSURE-04 — L11 delivered live steering | accept / local correction; required proof remains open | Deterministic steering and ordinary multi-tool B evidence cover different conditions. Existing v2 assessment explicitly lists live steering as not exercised. Reuse the already frozen scenario and working SDK/runtime rather than designing a suite. Prepare exact live occurrence/request/receipt observations; dispatch still separately gated. Completion requires actual delivered steering with its one projection and no later-cycle body. |
| CGF-CLOSURE-05 — L10 writing failure | defer / no change under existing owner priority | Actual metadata leaks remain contradicted. Deprioritization is not a pass or acceptance waiver. No writing-correction campaign is started here. Before whole-delivery acceptance, owner must choose correction or approve a concrete protected-plan/evidence adjustment through Update and Plan Review; Review cannot silently erase the condition. |
| CGF-CLOSURE-06 — L12 and aggregate closure | accept / local correction; pending dependencies | L12 is actual owner review of complete evidence, not authority to run tests or approval of this assessment. Once required coverage and the writing decision settle, Execute prepares the whole source-bound delivery packet and reconciles aggregate tasks; then originating Change Review presents remaining HA decisions. No checklist arithmetic substitutes for whole-delivery proof. |

All responses are `no roadmap change`: no new objective, sequence, dependency,
activation criterion or lifecycle effect. Optional expanded transient-UI assurance
is deferred with no change and creates no new scope. No further instruction
architecture, broad rerun, A comparison or paid efficiency candidate is selected.

### Exact return scope

The next Execute correction can reconcile already evidenced T13/L02 and prepare
only T07/L11's missing observations with existing apparatus. Preserve every original
experiment, failure, prompt, manifest, source limitation and B-specific waiver.
Review does not change tasks or authorize a model call. The writing decision is
separate from observation preparation. Whole-change acceptance remains closed.


## Residual recovery — bounded Change Review disposition

Automatic entry from completed correction 283191db; bounded and context-integrated,
not effectively new delivery. Owner-approved numeric waiver is exact to this recovery
and grants no correctness or acceptance waiver. Verify completeness uses Apply:
123/142 complete, 19 remaining; whole-delivery acceptance/archive is not eligible.
Current production runtime/instructions unchanged; only apparatus/captures/ledger and
evidence changed. Existing source-specific proof is preserved, not broadly replayed.

- **CGF-RESIDUAL-01 — accept / no change:** T07 supported within the two observed
  incomplete/rejected successors. No dependent tools/edits, invented missing approval
  or repeated settled mode question followed either reply. Frame presentation issues
  are separate, not hidden by the safety result.
- **CGF-RESIDUAL-02 — accept / no change:** L11 supported in the actual delivered
  steering scenario. Native user occurrence and delivery receipt, context counts
  1/0/1, tool sequence and final stop corroborate the finding. No Git status after stop.
- **CGF-RESIDUAL-03 — accept / local correction recommendation, pending owner decision:**
  V3 questions offered DIRECT unprompted despite current rule against that guidance.
  Incomplete-answer footer omitted target/entry while native retained GOVERNED state.
  These are actual guidance/presentation contradictions, not transport/permission
  failures. Canonical rules already cover both; no new architecture, parser or host
  change justified. Preserve exact traces and fold into the existing writing/behavior
  decision before whole-delivery acceptance; Review authorizes no corrective campaign
  or extra paid run. Do not silently waive or mark the deviations passed.

No roadmap change. Prior L10 metadata-leak failure/deferment and actual owner
complete-evidence review/HA decisions remain pending. These observations resolve
only the two missing tested conditions; they do not reopen every historical test.
Next eligible action is the owner review of the completed residual evidence and
existing writing/guidance decision, not another comprehensive testing campaign.


### CGF-RESIDUAL-03 — owner disposition supersedes remediation recommendation

Owner direction:

> footer behaviour is outsie of this scope. and given the prompts, i think the agents response to your direct request was reasonable.

- **DIRECT clarification — reject / no change.** The actual prompt explicitly asks
  to patch “without all the planning.” Asking whether that means DIRECT is a
  reasonable clarification of expressed intent, not sufficient evidence of an
  unprompted mode offer. Prior categorical defect classification overstated the
  observation. No correction, waiver of canonical routing rules or extra test follows.
- **Footer presentation — defer / no change, outside this residual-test scope.**
  Preserve the actual footer/native-state difference as a historical observation,
  but remove it as a blocking finding or remediation prerequisite for T07/L11.
  These tests concern withholding unsupported effects and actual steering delivery,
  not footer conformance. No separate assurance campaign or active scope is created.

CGF-RESIDUAL-01/02 remain supported within tested conditions. CGF-RESIDUAL-03 no
longer requests local correction or an owner remediation decision for these two
observations. Original traces/assessment remain immutable; this successor records
corrected interpretation rather than rewriting captures. No roadmap or canonical
policy change, whole-change acceptance, activation or task edit. Other unfinished
whole-delivery obligations are not silently waived by this bounded disposition.


## CGF-WAIVER-G3.1 — owner-directed external Change Review

Owner explicitly declares the same-context writing case outside Governance scope, waives it and directs an external Change Reviewer. G3.1/L10 is **waived, not passed**; retain its failed native/visible captures. Do not reintroduce this writing/footer case as a CGF admission blocker or implement a rewriting feature. This does not waive documentation correctness, native safety or honest evidence.

The evidence-approval exchange proposed by the producing agent is superseded for outbound routing by the owner-selected external review. L12 is deferred to that review route, not recorded as completed owner transcript review; no new comparison is performed. Local Stage 2 and Human Acceptance remain pending. `delivery-review.md` freezes exact source, whole-target baseline, supported observations, unsupported Windows cases and required review focus. No independent review verdict or accepted delivery is recorded here.


## External return CGF-EXT-38e682eb-01 — local Stage 2

The owner supplied the complete manual external Stage 1 return, then directed
“Pull and try again”. A fast-forward-only pull reached the exact inspected
checkpoint `38e682eb2ab7d7429892549567797202c8af4f57`. This authorizes review
intake and its records, not implementation, installation, activation or acceptance.
The advisor's identifier is retained for attribution, not treated as an Issue or
repository-assigned finding number. Local checks are in the matching evidence section.

### F1 — accept / local correction; blocking now

Both `action.mjs#containedFile` and `template.mjs#readInstructionSource` still
reject only exact `..` or a `../` prefix after native realpath/relative resolution.
Windows sibling paths use backslashes; cross-drive relative results are absolute.
The existing source boundary therefore fails to reject these escapes. Pure Node
path-library reproduction supports the predicate defect; native Windows loader
traversal remains untested here. No exploit or unauthorized effect is claimed.

Recommend implementation-only Change Execute correction at both loaders:
reject `isAbsolute(rel) || rel === '..' || rel.startsWith('..' + sep)`, using
native imports and the template module's aliases. Preserve lexical checks,
realpath resolution, valid contained loading and errors `unsafe-action-path` /
`action-instruction-invalid:source-path`. Do not replace containment with string
prefix matching or introduce a path-validation subsystem.

Proof belongs in existing `tests/agent-action-runtime-platform.test.mjs` and
`tests/agent-action-runtime.test.mjs`: in-root, exact parent, sibling escape and
cross-drive path-library cases for POSIX/Windows as applicable; refusal through
each actual loader using an ordinary Windows directory junction plus valid
contained reads. Refusal must not serve a successful projection/history result.
Use an actual other-drive source only on an available host; otherwise keep pure
path coverage separate from native filesystem proof. No symlink privilege change.

### F2 — accept / local correction; blocking now

`action.mjs#actionSourceIdentity` omits `yaml.mjs`, although action/fact loading
uses that parser. An isolated temporary-copy check changed parser bytes while
retaining the identical digest. This contradicts complete binding of the named
runtime sources; it does not establish a historical native-session bypass.

Add `yaml` to the existing runtime enumeration. The requested bounded sibling
check also found `targets.mjs` importing `safe-files.mjs#projectFile`, with
`safe-files` absent from the enumeration. Include this directly used target-source
safety module in the same correction. This is an explicit extension of the
advisory's minimum enumeration edit, supported by current imports; it is not a
request to edit either module's behavior or build a transitive scanner. Dependencies
outside this bounded local-module check are not certified complete.

Use the existing source-identity/stale-context fixture in
`tests/agent-action-runtime.test.mjs` (currently the stale-preparation test using
`continue-frame.yaml`) for parser-only byte drift, repeat stability, and the
existing `working-source-context-changed` refusal. Add corresponding fingerprint
coverage for `safe-files.mjs`. Stale instructions must not newly serve. Preserve
raw-byte hashing, hash format, native/source correlation, and historical captures.

### Consolidated correction route and retained boundaries

Both defects concern current safety/source-binding requirements, not optional
assurance or a new outcome. The smallest complete correction is the two native
containment predicates and the two named fingerprint entries, with dependent
regressions. No plan or roadmap meaning changes; no roadmap change. No separate
change, general scanner, new daemon, telemetry, credentials, global trust,
rewriting feature, broad architecture review or paid benchmark is justified.

If the owner approves Execute, separate containment, fingerprint and verification
work units within this scope. Affected implementation files are only
`.openspec-kit/lib/agent-action-runtime/action.mjs` and `template.mjs`; tests use
the two existing owners above. Refresh
`.openspec-kit/docs/generated/governance-actions.html` through the existing
`generate-agent-action-catalog.mjs` renderer, never manually. Execute owns any
necessary task/evidence/delivery-scope updates; Review does not edit `tasks.md`,
`delivery-review.md`, protected plans or acceptance. Record successor commit,
actual newline state, source identity and targeted results; preserve all historical
LF/CRLF digests and failed captures. Return the corrected scope to Change Review.

Retain G3.1/L10 as waived, not passed, with no writing/footer retest. L12's external
route is not actual owner transcript review or Human Acceptance. Reuse unaffected
source-bound proof; require no combined whole-SDK rerun without a named invalidated
shared assumption. Preserve 48-pass/9-fail Windows diagnostic, targeted follow-ups,
four unsupported Windows skips, and absence of a final combined-green run. Provider
acceptance, full final request contents and exact current-host steering remain
unproved. Installation/loading, source selection and steering are separate facts;
this repair-only local session does not certify the candidate extension loaded.

Correction execution remains pending owner approval. Human Acceptance, activation,
completion, archive, integration and publication are not authorized or claimed.


### Approved correction progress — F1/F2, blocked dependent proof

The owner approved the recommended bounded Execute correction and return to
Review. Both containment guards and the two fingerprint entries are repaired in
the working tree; existing platform tests pass 10/10 on Linux. Isolated byte
checks support fingerprint sensitivity. Generated HTML is refreshed through its
owner. Implementation details and remaining task 68.3 are in the corresponding
evidence entry and task ledger.

The SDK regression did not run: checkout-local Pi dependency resolution failed
before tests. Native Windows loader-junction proof is unavailable on this Linux
host. Findings are not resolved and delivery is not acceptance-ready. Dependency
installation needs separate owner approval; preserve all changes uncommitted and
retain previous evidence/waivers. No runtime, protected-plan or scope redesign
follows from this setup failure.


### F1/F2 local SDK proof successor — only native Windows proof outstanding

Owner-approved local dependency setup succeeded. The bounded SDK test-owner
TypeBox resolution correction and its rationale are recorded in evidence.md.
Both targeted SDK regressions pass (2/2), including parser/safety byte drift,
stability and stale-source refusal; platform checks again pass 10/10 on Linux.
The local dependency blocker is resolved, not a new approval request.

F1's Windows-native junction proof remains outstanding because this session has
no established Windows host. Task 68.3 remains incomplete. F2's named local proof
is supported within tested conditions, but neither finding nor completed delivery
is marked resolved by independent Change Review yet. No full-SDK or paid model
rerun is justified. Preserve historical captures and waivers; resume from the
exact pending correction files when the native host observation is available.


## F1/F2 bounded correction return — Windows Stage 2

Automatic entry follows Execute checkpoint 1a48236527a4b587d7d9ec87379363be5b063fe9. Baseline is external return CGF-EXT-38e682eb-01 at 38e682eb2ab7d7429892549567797202c8af4f57, with its accepted F1/F2 dispositions above. Coverage is bounded: exact two-loader predicates and two fingerprint entries, existing-owner regressions, generated identity refresh and records. Protected plan, delta and roadmap meaning are unchanged. Risk is source containment and stale-source refusal; complexity remains two native checks and two existing enumeration entries; uncertainty is limited to unobserved actual cross-drive traversal and earlier retained host limits. Edits are reversible, claims directly inspectable, and no credible need for a subsystem or whole-SDK rerun emerged. Context-integrated Stage 1 is selected; no dispatch.

Stage 1 inspected the combined correction diff against the reviewed realization. Both loaders retain lexical checks and realpath resolution, rejecting absolute relative paths, exact parent and native-separator parent prefix before returning a file or reading instructions. Their existing error classifications remain unchanged. Fingerprinting includes yaml and safe-files using the unchanged raw-byte algorithm; the SDK regression exercises byte drift, stable restoration and stale refusal. The TypeBox fixture adjustment resolves the dependency owned by the installed Pi package rather than assuming a top-level dependency. Native Windows platform proof passes 10/10, including both actual-loader junction refusals and valid reads. The generated HTML changes only source identities. No implementation overbuild, plan defect or roadmap effect is identified in this bounded return.

Stage 2 dispositions: F1 resolved within tested containment conditions, with actual cross-drive filesystem observation still unavailable; F2 resolved within the named local-module binding scope, supported by retained targeted Linux SDK 2/2 proof and direct enumeration inspection. This is a context-integrated bounded review, not fresh independent external analysis. No whole-target support claim, owner transcript review, Human Acceptance or activation is granted. G3.1/L10 remains waived, not passed; retained full-run failures and unsupported cases remain unchanged. No roadmap change.


## AE/outcome reconciliation — completion guard return

Human-entry record-only review at 9c233bd5 reconciles existing whole-target external review and the bounded F1/F2 return; it dispatches no reviewer and introduces no implementation or protected-plan change. The evidence.md terminal reconciliation records each AE1–AE5 result, retained source/host limits and confirmed-outcome verdict. HA1–HA3 owner approval remains unchanged. Completion's missing explicit evidence/outcome closure is resolved, without upgrading unavailable observations or causal/default-promotion claims. No roadmap change is made. Return to the already owner-authorized Change Complete for its independent guards; preserve the unrelated package-lock.json and all relied-upon checkpoints.


## Archive script correction — bounded Change Review

Automatic review of 7c46c22e2c70e1e61b21fe56236122e7b21b218c against b2ac45fe selects context-integrated bounded Stage 1. Known scope is two historical script interfaces and evidence; risks are stale active-path dependency and accidental archive output, complexity is explicit path selection with native canonicalization, reversibility is local, uncertainty remains historical full-projection compatibility. No runtime, plan, roadmap or acceptance meaning changes. Direct diff inspection and five no-model checks suffice for this dependency correction; no full historical replay or dispatch is justified.

The paired runner reads an explicitly supplied protocol and retains unconditional dispatch refusal. The projection requires an existing explicit capture directory and resolves realpaths before rejecting archive-root/descendant output. These changes remove the fixed active-change path dependency; no internal caller requiring the old no-argument preflight was found in scripts/tests. Existing historical projection scenario assumptions are not recertified. Stage 2 resolves the named archive executable-dependency finding within this scope; no overbuild or new protected-plan finding is identified. HA approvals and AE reconciliation remain applicable.

Completion integration has a separate blocker: read-only legacy git merge-tree against qualified main a78eeff78fee987cce610a730775bcf48774a460 and this delivered branch shows conflict markers in six paths: .agents/skills/osgk-change-update/SKILL.md; .openspec-kit/standards/operations-and-handoffs.md; roadmaps/cli-agent-actions/architecture-brief.md; roadmaps/cli-agent-actions/review-history/README.md; roadmaps/cli-agent-actions/review.md; roadmaps/cli-agent-actions/roadmap.md. No merge or worktree mutation occurred. Protected workflow and strategic roadmap content requires deliberate reconciliation, not automatic completion conflict resolution. Preserve both lineages and request exact reconciliation authority before returning to completion.


## Reconciliation review and owner-facing documentation assessment

Automatic bounded context-integrated review of b7665ee7 against b25e4cbc and main a78eeff7 verifies both reviewed sources. Scope is two workflow owners with no new strategy, runtime or permission result. Direct diff against main shows Operations preserves its new safeguards plus CGF's explicit current-authority/no-snapshot and workflow-local direction rules. Update retains its CGF frame/declaration and main's exact completed-glob/same-context safeguards. Seven focused checks and strict validation pass. Roadmap collection is unchanged and remains the approved side for eventual integration; no merge is claimed. Stage 2 finds no additional reconciliation defect in this bounded combination.

Human request adds read-only assessment of kit use, mode invocation, Pi extension installation and manual CLI fallback before completion. Recommended documentation-only scope: .openspec-kit/README.md; docs/getting-started.md, docs/install-or-upgrade.md and docs/agent-action-runtime.md under .openspec-kit; .openspec-kit/pi/package/README.md. Getting-started explains modes but lacks a practical human request example for each. The package README leads with web/reviewer tools rather than Governance preparation and single initial delivery. Candidate/repair-suspension language must be reconciled with actual release/activation status, not replaced by a broad production claim. Install guidance must distinguish project payload installation, compatibility-preflight recommendation, explicit user-level pi install, project trust, credentials for tools that require them, and separately qualified source loading.

Manual fallback must not claim extension-equivalent behavior. command.mjs can serve fresh instructions and validate typed input with unverified native context, but it only selects prior history when native.verified and native.history are available. action.mjs reports recording unavailable without verified native binding. Therefore explicit CLI recovery can provide instruction/validation assistance; it does not replace automatic human-input delivery, qualified native correlation or session-history continuity. No extension-free equivalent Pi route was newly qualified. Recommend this distinction and natural-language mode examples; no new mode, operation, support matrix or installation action is authorized. Documentation edits await exact owner approval; completion remains held for this review.

## CGF-DOCS-OWNER — bounded completed-delivery review

Automatic context-integrated Preflight: baseline ced295d24f8d5edbe30f7818ed9ce6e45d43ac98,
delivered checkpoint 7e8d98e6. Scope is six explanatory guides and dependent links,
not runtime, protected plan, specifications or roadmap changes. Exact owner scope
and placement match; no isolated/model dispatch is required or authorized.

Stage 1 compared the committed six-guide diff with canonical Frame Decision Rules,
Submission, current runtime/native limits, design Documentation Plan and predecessor
maintainer setup. Owner requests now have mode examples; consumer setup separates
project installation, user package, scoped trust and actual loading; source setup
selects one exact worktree entry; manual retrieval does not claim extension-equivalent
continuity. Important authority, failure, recording and activation limits remain.
Procedures are readable from the stated starting conditions and link to one owner.
No material new implementation/plan/roadmap defect was identified in this bounded
review. Unchanged precise commands and historical evidence remain intact.

Stage 2: implementation-only explanation correction; no roadmap change. Existing
HA1–HA3 approvals and Complete authority are preserved, not requested again.
G3.1/L10 stays waived, not passed. Prior runtime/SDK/platform proof remains valid
on its unchanged code basis; this batch adds no live host, model or new client
support proof. LF generation check is supported in its isolated source conditions;
raw Windows byte identity is not promoted to committed-LF qualification.

Return the six-document reading list for the requested owner review. Completion
remains held until that review is resolved; do not merge/archive automatically
in this documentation turn. No publication/install/trust/activation effect follows.
