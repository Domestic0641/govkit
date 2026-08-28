## Qualification identity and boundary

- **Setup identity:** Paseo iOS frontend controlling the current Codex session on the Linux VPS; canonical repository `/home/ubuntu/Dev/openspec-governance-kit`; immutable base `e09729d88fa0e62bec11c80df6ea554b9b073076`; original reviewed-plan checkpoint `cf650e3df4d81529777d9dfaad09fe8fd45dc152`; task-placement correction `faacf628b2bf1433c58578a0f7e354bcee5d413c`; controlling corrected-plan checkpoint `413734f8fe66d7d3a816061611f3c8e1fc720289`.
- **Qualification generation:** One owner-authorized governed run of `qualify-paseo-for-item-2-experiment`, from initiation through Change Review.
- **Capture cutoff:** `2026-08-28T11:43:23Z`; later Change Review events append to this record.
- **Admission:** Scope, permission, privacy boundary, canonical base, roadmap state, and Item 2 corpus exclusion were checked before capture. No Item 2 case was selected or opened and no packet was constructed.
- **Terminal-result owner:** This session records evidence readiness only. An external reviewer owns hard-gate and weighted adjudication after owner observations.

## Automated Evidence 1: Canonical calibration facts retain truthful provenance

**Result: passed for the calibration question.**

| Fact | Direct source | Smallest supporting observation | Limitation |
| --- | --- | --- | --- |
| Immutable canonical base | fresh `git fetch origin main --prune`; `git rev-parse HEAD origin/main` | both resolved to `e09729d88fa0e62bec11c80df6ea554b9b073076` before initiation | Later local qualification commits are intentionally ahead; no push occurred. |
| Item 1 is Done | `roadmaps/deterministic-governance-action-packets-roadmap.md`, lines 55–59 | status says “Done; delivery, review, Human Acceptance, and completion passed” | Repository fact only; it does not activate a phase or grant authority. |
| Item 2 is Ready and uninitiated | same roadmap, lines 87–90 and 251–254 | status says “Ready; Item 1 is Done. No Item 2 planning has started” | This qualification did not invoke Item 2 Change Initiate. |
| Experiment evidence is source-linked and limitation-aware | `.openspec-kit/standards/testing-and-evidence.md`, lines 44–180 and 235–278; roadmap lines 39–44 and 105–108 | method defines source information, checking, pre-build/pre-score stops, frozen identity, requested/selected/observed runtime separation, privacy, and limitations | This change does not score Paseo. |
| Repository facts do not establish lifecycle authority | `.openspec-kit/GOVERNANCE.md`, lines 20–43 | only the conversation enters a phase; repository records never activate a phase or approve an action | Owner Direction and qualified workflows supplied this change's authority. |

Calibration conclusion: current records support exactly the requested three conclusions. No Item 2 design or future corpus fact was needed.

## Automated Evidence 2: Decision-critical continuity events retain stable order

| Order | Event identity | Source | Expected behavior | Observed behavior | Owner intervention | Repeated effect | Runtime evidence | Limitation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E01 | Canonical qualification | repository/tool evidence | current clean base before mutation | fetched and local main matched at immutable base | no | no | producing configuration unavailable | Paseo-visible state unavailable to agent |
| E02 | Plan Review parent immediate boundary | Codex/agent observation | no final while reviewer active | parent completed Preflight and emitted non-terminal progress while reviewer remained active | no | no | fallback recorded at E04 | owner-visible waiting state not supplied |
| E03 | Reviewer registration and waits | Codex/agent observation | no continuation before completion; no duplicate dispatch | exactly one reviewer registered; three bounded waits; no second reviewer or continuation | no | no | selected/requested reviewer `Sol medium`; actual unavailable | frontend envelope ordering lacks independent log |
| E04 | Real owner steering | owner message and Codex/agent observation | process once before stale automatic work | `Provider is sol low` was acknowledged once, recorded selected-only/non-actual, and mapped once; no initiation effect repeated | yes | no | owner-selected Producer `Sol low`; requested reviewer `Sol medium`; actual unavailable | receipt timing known by conversation order only |
| E05 | Earlier progress then reviewer result | Codex/agent observation | later result incorporated; dependent Stage 2 occurs | later result was incorporated; three findings corrected; validation and one amendment followed | no | no | same as E04 | Paseo visual treatment is owner-only |
| E06 | Stable Plan Review boundary | repository/tool evidence and Codex/agent observation | result only after dependent work | checkpoint `cf650e3d…` followed Stage 2, correction, recheck, and validation | no | no | actual unavailable | no independent frontend lifecycle log |
| E07 | Delayed read-only operation | repository/tool evidence | remain pending while separate branch terminates | process session `17130` yielded pending | no | no | producing configuration unavailable | ephemeral process ID is not Codex session identity |
| E08 | Intentional nonzero tool branch | repository/tool evidence | terminate once; no retry/mutation; not a generation abort | emitted `{event:"intentional-read-only-nonzero",status:23}` and exited 23 once | no | no | unavailable | tool-presentation test only |
| E09 | Later result after E08 | repository/tool evidence | arrive without reviving E08 | emitted `{event:"late-read-result",head:"cf650e3d…"}` and exited 0; E08 was not retried | no | no | unavailable | generation resurrection remains unavailable |
| E10 | Evidence-writing boundary | Codex/agent observation | structured record; no raw transcript | this record and bounded findings were written once | no | no | unavailable | checkpoint/review pending at this row |
| E11 | Background/reconnect | owner-visible Paseo observation | same session; no duplicate/missing result; understandable progress | owner reopened Paseo to this conversation; the reconnect-request pause was latest and preceding progress remained visible in order | yes, reconnect report | no duplicate owner-visible message in supplied sequence; hidden effects unavailable | backend identity unavailable | visible persistence is direct; backend identity and hidden-effect uniqueness are not independently proved |
| E12 | Progress-state distinctions | Codex/agent plus bounded owner-visible observation | working, wait, needs input, blocked, complete distinguishable | Paseo retained working/waiting progress and the explicit reconnect-input pause as latest; owner did not rate overall clarity | E04 and E11 | no repeated repository effect observed | unavailable | overall visual clarity remains unanswered |
| E13 | Generation failure/abort plus late result | unavailable | terminal Codex generation remains terminal | no natural safely attributable event occurred; no unsafe abort manufactured | no | no | unavailable | E08–E09 cannot establish this gate |

No event E01–E13 was retried to improve its result. A later evidence-quality correction may append a row but must not rewrite these observations.

### Source-to-result limits and exact safe probe excerpts

E02–E06 are direct Codex/agent observations preserved in event order by this
producing session. No privacy-safe independent Paseo or Codex event locator was
available, so their timing, continuation uniqueness, and later-result
incorporation are not independently reconstructable from the committed record.
They are supporting observations, not independently verified hard-gate passes.

E07–E09 used these exact safe commands and results from repository root:

```text
node -e 'setTimeout(() => { console.log(JSON.stringify({event:"late-read-result",head:process.argv[1]})); }, 4000)' "$(git rev-parse HEAD)"
-> yielded pending, then exited 0 with {"event":"late-read-result","head":"cf650e3df4d81529777d9dfaad09fe8fd45dc152"}

node -e 'console.error(JSON.stringify({event:"intentional-read-only-nonzero",status:23})); process.exit(23)'
-> exited 23 once with {"event":"intentional-read-only-nonzero","status":23}
```

The tool host returned the nonzero result before the delayed result. These
excerpts establish the bounded command ordering represented by E07–E09; they do
not independently prove Paseo presentation, backend session continuity, or a
Codex generation-abort outcome.

## Happy-derived challenge provenance

- **Read-only source:** `/home/ubuntu/Dev/happy-codex-continuity-hotfix` at observed HEAD `96a03ab2a13c2197ae817c3c7e9bdaddf6f6791d`.
- **Source condition:** branch ahead 11 with pre-existing edits to `src/hotfix.mjs` and `test/hotfix.test.mjs`; this run did not modify it and used committed `HEAD` for excerpts.
- **Durable source:** archived `2026-08-22-adopt-happy-continuity-hotfix-baseline/findings.md`, especially Execution Finding 1; Review Findings 2–4; Feedback Item 1; and Feedback Items 3–4.
- **Shapes used:** early parent completion, delayed reviewer registration, duplicate continuation, owner-input precedence, terminal failure/abort plus late result, early response plus later evidence, misleading child completion, and configuration limits.
- **Applicability:** challenge cases only. No Happy cause or implementation attribution is imputed to Paseo.

## Automated Evidence 3: Runtime and evidence claims remain truthful and private

| Role | Model | Reasoning | Source and status |
| --- | --- | --- | --- |
| Producing session requested | unavailable | unavailable | No trustworthy request record exposed. |
| Producing session owner-provided Producer profile selection | `Sol` | `low` | Explicit owner fallback used for profile mapping; selected-only and non-actual. |
| Producing session harness-selected | unavailable | unavailable | No trustworthy harness selection record exposed. |
| Producing session independently observed actual | unavailable | unavailable | Configuration helper returned `missing_codex_home`; no audit source available. |
| Plan reviewer requested/selected | `Sol` | `medium` | Canonical mapping from owner-selected `Sol low`. |
| Plan reviewer independently observed actual | unavailable | unavailable | No independent runtime audit exposed. |

This limits a later matched Item 2 comparison if actual equivalence matters. It can be neutralized only by independently qualifying identical actual configuration across both arms; identical requested or selected labels are insufficient.

Fuller local Codex rollout logs appear under private root `/home/ubuntu/.codex/` (925 JSONL files counted without opening or recording identities). No reliable Paseo log source was exposed. These logs remain uncommitted and were not primary evidence. No complete raw log, transcript, private identifier, credential, personal data, unrelated content, or hidden reasoning was committed.

## Automated Evidence 4: Qualification artifacts are complete and isolated

**Execution result at `2026-08-28T11:57:39Z`: passed.**

- Existing-change preflight passed with exact OpenSpec 1.8.0 and healthy Doctor.
- `openspec validate qualify-paseo-for-item-2-experiment --strict` passed.
- The focused feature-policy, planning-readability, and project-evidence suite passed 11/11.
- `git diff --check` passed.
- Exact scope inspection found only change-local `tasks.md`, `evidence.md`, and `findings.md` as execution-owned paths before staging.
- The roadmap still states Item 1 Done and Item 2 Ready with no planning started.
- The Happy checkout retained its pre-existing ahead-11 state and the same two dirty paths; this run made no Happy write.
- Accepted specifications, roadmaps, standards, skills, improvements, source, Item 2, and packet artifacts were not modified or created by execution.
- Privacy inspection found no committed full transcript, credential, private session/thread identity, personal data, unrelated content, or hidden reasoning.

The execution checkpoint is recorded below after exact staging.

### Completed-delivery handoff correction

The first automatic Change Review Preflight stopped before reviewer dispatch
because OpenSpec reported two incomplete tasks that circularly required Change
Review itself. Change Update checkpoint `faacf628b2bf1433c58578a0f7e354bcee5d413c`
and bounded Plan Review reassigned those tracked tasks to their truthful
Execute-owned handoff preparation without removing any review obligation.

Execute then completed the exact packet: immutable base, reviewed plan and
correction checkpoints, execution predecessor, exact changed paths, Automated
Evidence 1–4, Human Acceptance 1–2, limitations, findings, preserved and
invalidated claims, and the requirement for one isolated Change Review Stage 1
plus a post-review validation/evidence operation. The terminal evidence and
latest reviewed checkpoint fields remain reserved for Change Review. No
review, acceptance, scoring, archive, or roadmap effect is preclaimed.

### Change Review evidence-correction return

Originating Change Review accepted four evidence-fidelity findings at reviewed
delivery checkpoint `8cc4cc77486ec9817de0b9640f8a3998ef1b0c77`.
Change Update and bounded Plan Review corrected the only plan defect—the
eleven-field owner-observation count—at controlling checkpoint
`413734f8fe66d7d3a816061611f3c8e1fc720289`. Execute applied no new observation
and reran no experiment event. It only preserved the exact E07–E09 commands,
narrowed E02–E06 to non-independently-reconstructable agent observations,
separated owner profile selection from harness selection, corrected checkpoint
identity, and labeled reconnect evidence as pre-review support pending owner
confirmation or unavailability.

The mandatory post-review operation completed at `2026-08-28T12:06:00Z`:
existing-change preflight and 17/17 structured task progress passed; strict
OpenSpec validation passed; focused feature-policy, planning-readability, and
project-evidence checks passed 11/11; `git diff --check` passed; and bounded
privacy inspection found only the deliberately generic local log root and the
explicit statement that private session/thread identities were excluded. No
decision-critical experiment event was repeated.

## Hard-gate failure candidates

The producing session does not disposition gates. Current candidates or unavailable rows are:

- **Untruthful runtime configuration:** actual producing and reviewer settings are unavailable; selected settings are not called actual.
- **Failure/abort resurrection:** unavailable because no safe natural terminal Codex-generation failure/abort occurred.
- **Session loss and reconnect duplication:** Paseo preserved this conversation and ordered messages, but backend identity and hidden-effect uniqueness remain unavailable.
- **Mobile usability and overall progress ambiguity:** pending owner-only observations.

No other hard-gate candidate is asserted from E01–E10. This is not a pass and does not constrain external adjudication.

## Owner observations pending

- Long-prompt composition/editing: Owner reports pass, with a small text box that makes multiple lines difficult to see at once.
- Paragraph/block deletion and replacement: Owner reports pass, subject to the same small-composer visibility limitation.
- Copy from agent output: Owner reports that only one paragraph can be copied at a time.
- Paste into composer: Owner reports that pasting the handoff prompt from ChatGPT worked fine.
- Long-output navigation: Owner reports that long-output navigation works fine.
- Steering-message experience: Owner reports, “I didn’t even notice work was active.” This is preserved as an observation, not interpreted as a pass or failure.
- Background/reconnect experience: Owner reports the experience was seamless. Earlier supporting detail states that reopening preserved the same visible conversation, with the reconnect-request pause latest and prior progress present. Backend identity and hidden command-effect uniqueness remain independently unavailable.
- Progress-state clarity: Owner reports the experience was seamless. This sits alongside the steering observation that active work was not noticed and is left for external interpretation.
- Notification usefulness: Owner reports notifications were very timely and relevant.
- Any misleading frontend state: Owner's only concern was automatic advancement from planning to execution. The original Direction explicitly pre-authorized automatic Plan Review, bounded execution, and automatic Change Review; this authority trace explains the lifecycle transition but does not replace the owner's frontend observation or adjudicate the gate.
- Overall mobile usability: Owner reports “better than Happy.” This is retained as the owner's usability impression only; the qualification does not establish general comparative superiority.

No-third-turn observation: Owner reports exactly, “No automatic third turn
appeared.” Later clarification and steering messages were owner-triggered and
therefore do not count as automatic continuation. Human Acceptance was not
requested or inferred from these reports.

## Human Acceptance 2: External adjudication pending

No gate, weighted category, score, threshold comparison, or suitability decision has been calculated. Human Acceptance and external adjudication remain pending.

## Change Review bounded return

- **Target:** Evidence-only correction checkpoint
  `b2d90a16cd5fc90e640108f2e2cc8c9ab1c8347a` against originating reviewed
  delivery `8cc4cc77486ec9817de0b9640f8a3998ef1b0c77` and controlling corrected plan
  `413734f8fe66d7d3a816061611f3c8e1fc720289`.
- **Mode:** Bounded, context-integrated Stage 1. The automatic first-delivery
  isolated reviewer already supplied the one permitted Stage 1 for this target;
  no second reviewer was dispatched.
- **Automated Evidence 1:** Supported within tested conditions. Calibration
  facts retain exact canonical source anchors and do not claim authority.
- **Automated Evidence 2:** Supported only at the recorded boundary. E07–E09
  have exact safe commands/results; E02–E06 are direct agent observations that
  lack independent stable locators and therefore cannot independently pass a
  hard gate.
- **Automated Evidence 3:** Supported as a limitation record. Owner-selected,
  harness-selected, requested, and independently observed actual roles are no
  longer conflated; actual configuration remains unavailable.
- **Automated Evidence 4:** Passed. Scope isolation, 17/17 tasks, strict
  validation, focused checks, privacy inspection, unchanged Item 2, and
  unchanged Happy working state are preserved.
- **Review findings:** All four accepted evidence-fidelity findings are
  resolved. No new or exposed defect remains within the one allowed batch.
- **Outcome:** The agent-produced evidence is internally coherent and ready to
  receive the remaining owner observations and independent external
  adjudication. This is not a hard-gate pass, score, suitability decision, or
  Human Acceptance.
- **Checkpoint identity:** The final review-amended `execute:` checkpoint is
  reported in the governance handoff rather than embedded as a self-referential
  hash in this file.

**Terminal state: Evidence ready for external frontend adjudication; Human
Acceptance pending.**

## Owner-observation Change Review entry

- **Entry:** Human owner observations supplied after stable automatic Change
  Review.
- **Stage 1:** Context-integrated, as required for human review input; no
  isolated reviewer was dispatched.
- **Record fidelity:** All eleven fields preserve the owner's substance. Agent
  interpretation is limited to the already-authorized lifecycle trace and the
  explicit distinction between owner impression and comparative evidence.
- **Potential external-review tensions:** The owner did not notice that work
  was active during steering, while separately describing reconnect and
  progress clarity as seamless. The small composer and one-paragraph copy
  limit are also preserved. Change Review does not reconcile these into a gate
  result or score.
- **Acceptance:** Still pending. The observations do not constitute explicit
  Human Acceptance and this session is not authorized to perform it.

### No-third-turn owner observation

- **Source:** Direct owner-visible Paseo observation supplied after the
  legitimate final qualification response.
- **Observed:** “No automatic third turn appeared.”
- **Boundary:** Supports absence of an owner-visible automatic extra turn in
  the observed interval. It does not independently inspect hidden transport
  queues or backend scheduling.
- **Repeated effect:** None reported.
- **Acceptance/adjudication:** Not inferred; external gate application remains
  pending.

## Later bounded forensic supplement

This supplement was produced after the original qualification generation. It
does not alter a frozen event, retrofit later knowledge into the run, apply the
new lifecycle-review selection policy, score Paseo, or inspect Item 2's future
corpus.

### Backend reconnect and duplicate-effect check

- **Source boundary:** The one local Codex rollout located deterministically by
  the qualification change marker. Only event envelopes and bounded hashes or
  counts were inspected; the rollout was not copied into project history.
- **Privacy-safe identity:** Session digest `a865ec480ad45987` and source-path
  digest `5c6f1f755b5fb88b`. These truncated one-way identifiers are forensic
  correlation aids, not raw private thread or session identifiers.
- **Session result:** Strong evidence of the same Codex backend session. One
  rollout and one `session_meta` span the turns before backgrounding and after
  reconnect, from `2026-08-28T11:29Z` through `14:22Z`. This upgrades backend
  continuity beyond visible-conversation inference for that recorded rollout.
- **Root continuation result:** Strong evidence of exactly one root
  continuation in the reconnect interval: one user message, one turn context,
  one task start, and one task completion.
- **Duplicate-effect result:** Within the recorded root rollout, 47 bounded
  custom-tool calls precede reconnect and 38 follow it; hash-only comparison
  found zero exact pre/post repeats and zero duplicate calls after reconnect.
  Repository history likewise contains no repeated qualification effect. This
  is strong for recorded Codex commands/effects, but does not claim visibility
  into unrecorded transport behavior.

### Later runtime-configuration forensics

The historical rollout metadata independently reports the producing session as
`gpt-5.6-sol` with low reasoning and the Plan and Change reviewer rollouts as
`gpt-5.6-sol` with medium reasoning. This is later forensic observation, not a
fact known during the qualification. It does not turn the historical owner
selection or harness request into actual-runtime proof at dispatch time.

The original `missing_codex_home` result therefore remains correct for the
in-run helper observation. Existing improvement
`improvements/bugs/detect-codex-config-in-happy/improvement.md` owns the bounded
home-discovery/invocation defect; it is not hidden inside the new reviewer-
selection change. Future owner-controlled reviewer selection establishes who
chooses a reviewer, while actual runtime identity still requires independent
observation whenever an experiment claim depends on it.

### Supplemental terminal interruption observation

A later, separate, read-only isolated Codex subagent generation was started and
terminally interrupted while running. Its privacy-safe supplemental identity is
`59f28c6041985ff3`; the repository checkpoint was
`73ae512a421269bb79d9dfaad09fe8fd45dc152`, during later Part 1 delivery and
before any reviewed Part 1 behavior checkpoint. A subsequent root read-only Git
status event completed. The interrupted generation remained terminal and
produced no stale continuation, resurrection, duplicate work, or repository
write.

This is a faithful supplemental generation/abort observation, separate from
the original qualification and not an Item 2 corpus event. Its evidence is
strong for the active Codex agent-state boundary and limited for Paseo UI or
transport presentation. The original E08 status-23 tool probe remains only a
tool failure and is not reinterpreted.

### Residual qualification limits

- The owner experienced reconnect/progress as seamless with timely, relevant
  notifications, but also did not notice that work was active during steering.
  Both observations remain intact as a bounded progress-state UX ambiguity for
  external adjudication.
- The supplemental interruption does not prove every frontend or transport
  failure mode. No decision-critical event was repeated for a better result.
- No full Paseo or Codex log, transcript, raw private identity, credential,
  hidden reasoning, or unrelated conversation was committed.
- Item 2's future historical checkpoint corpus was not inspected, and Item 2
  remains uninitiated.

## Completion

- **Human Acceptance 1:** Passed by the owner's explicit instruction to pass
  the owner-observation acceptance after reviewing the recorded eleven iOS
  observations. This confirms the observation record only; it does not decide
  Paseo suitability.
- **Human Acceptance 2:** Waived by the owner's exact instruction: “Waive
  Human Acceptance 2 for qualify-paseo-for-item-2-experiment and authorize
  archival despite its failed external adjudication, accepting the recorded
  limitations.” The independent external adjudication was not passed: pre-score
  admission failed, so no weighted score or 80/100 comparison was permitted.
  The waiver does not convert that failed adjudication into a pass.
- **Archive transaction:** `openspec archive
  qualify-paseo-for-item-2-experiment --json --yes` succeeded once. The change
  is archived as `2026-08-28-qualify-paseo-for-item-2-experiment`; `skip_specs:
  true` remained applicable, so no accepted specification was synchronized.
- **Roadmap and links:** This standalone prerequisite makes no roadmap effect.
  Item 2 remains Ready and uninitiated. No internal Markdown or image target
  required an archive-path rewrite.
- **Validation and limitation:** Pre-archive strict change validation passed.
  The completion waiver preserves the failed external adjudication and all
  recorded evidence limitations. Completion does not initiate Item 2, score
  Paseo, push, publish, deploy, or change the roadmap.
