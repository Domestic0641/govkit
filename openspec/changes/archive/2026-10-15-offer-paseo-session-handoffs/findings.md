# Execution findings and plan response

## H10 — contained reviewer lacks Claude bridge models

### Source and assessment

Automatic transfer from Change Execute to Plan Review Stage 2 against reviewed
plan `955f32b2`. This is execution-discovered plan input, not an independent
Stage 1 review. Coverage is bounded to task 1.1, H10 and their model-support
claims. No reviewer was dispatched. See evidence.md for commands and results.

The installed reviewer profile exposes 11 models versus ordinary Pi's 25;
Claude bridge models disappear with `--no-extensions`. GPT-6.1 Sol remains
available. The bridge is an extension that registers its provider. Matching
the fixed profile therefore does not satisfy the task's same-model inventory
and Claude pass condition. Confidence is high for this host; this observation
does not establish behavior on other hosts or prove containment.

### Disposition

**Pending owner decision; response class: plan correction.** H10 is blocking
now because omitting it would weaken approved proof and local Claude support.
Execution cannot silently narrow that obligation or enable an extension.

Recommended correction: keep the read-only/no-extension profile unchanged;
validate the exact selected pair against the actual `pi-reviewer` inventory,
rather than require equality with ordinary Pi. Document that extension-supplied
models, including this host's Claude bridge, are unavailable locally and use
the external-reviewer route. Continue with owner-selected GPT-6.1 Sol for the
approved execution probes. For a later isolated review, require an explicit
owner-selected reasoning level rather than infer one from the provider default.

Affected realization: proposal model-support claims; design Goals, H10 and
model/profile guidance; task 1.1 pass condition; task 4.3.2 reviewer guidance;
any delta scenario that promises extension-supplied local model availability.
Change Update must inspect and reconcile those exact surfaces before review.
No implementation, accepted spec, roadmap, host permission, launch cap or
containment flag changes are proposed. Human Acceptance's Claude example must
be replaced with an actually available selected model; its local-review and
post-check obligations remain. Earlier base/runtime/placement evidence stays
valid; H10 remains failed under the current plan, and H9 remains unobserved.

Minimum sufficiency: the baseline remains a contained local reviewer plus the
external fallback. Removing the unsupported model-equality obligation requires
no new provider loader, extension exception or containment apparatus. Retaining
local Claude support instead would need a separately reviewed containment
design; it is not an execution repair. Roadmap relationship is unchanged.

### Requested sequence and execution consequence

Ask the owner to approve this exact support narrowing, Change Update, bounded
Plan Review, and resumption of the already-authorized Execute work after a
stable result. Do not edit protected plan meaning before that approval.
The 31 remaining task labels are 1.1–1.3, 2.1–2.2, 3.1–3.4 (including
3.4.1–3.4.5), 4.1–4.3 (including 4.3.1–4.3.4), 5.1 (including
5.1.1–5.1.5), 5.2–5.4 and 6.1. Independent implementation is not resumed
while this review owns the unresolved protected-plan decision. No delivery or
acceptance is claimed.

### Checkpoint decision

Entry: automatic Execute plan-input transfer. Source mutation owner: Execute;
prefix/message: `execute: record base check and reviewer inventory blocker`.
No working commit yet exists for this run. The reviewed `955f32b2` remains
unchanged and reachable. Select the first mutation-prefixed working commit,
including only tasks.md, evidence.md and this qualified incoming review record.
Durability is needed to recover the stopped run and its owner decision.
No push or amendment. Settings effects are host-local, not Git content.

### Writing reconciliation

Rewrote the assessment and correction request around the observed conflict,
owner choice and next route. Preserved the support reduction, containment,
authority, evidence limitations, task state and checkpoint scope. No protected
plan text was changed.

## H10 correction — owner-approved Claude bridge exception

The owner rejected dropping local Claude support: "it needs an exception for
claude bridge... there should be an allow list option." The proposed correction
was to retain `--no-extensions`, add one explicit verified Claude bridge entry,
keep project instructions/skills/MCP/Paseo tools disabled, inspect bridge hooks
and optional tools and independently verify exactly read/grep/find/ls. The
owner approved Change Update → Plan Review → resumed Execute: "approve."

**Disposition: accept; response class: plan correction.** This supersedes the
earlier support-narrowing recommendation, not the recorded failed H10 result.

- Scope: the one verified bridge exception; no general extension registry.
- Authority: the owner's exact exception and sequence approval above.
- Intended mutation surfaces: proposal.md, design.md, tasks.md, the existing
  governed-review and openspec-runtime-integration deltas, findings.md and
  evidence.md under this change.
- Excluded authority: no ordinary Pi settings change, bridge installation or
  upgrade, arbitrary extension, weakened read-only proof, publication or acceptance.
- Authorized sequence: Change Update, bounded Plan Review, resumed existing
  execution after a stable plan; keep the approved host/launch limits.

Minimum sufficiency: loading only the existing bridge is the smallest route
that retains local Claude model support. Broad extension discovery is rejected.
The one explicit path and probe-bound identity are necessary to distinguish the
trusted exception from arbitrary executable extensions. Operating-system
containment is not promised. No roadmap consequence or separate outcome arises.

Changed/preserved proof: the original profile's H10 failure remains historical;
H9 is still unobserved. A new profile/bridge-bound probe is required before
dispatch. Task 0.1 and base/runtime observations remain usable. Existing seven
launches, timeout, immediate containment-failure stop and external fallback are
unchanged. Human Acceptance still includes local Claude availability.

Checkpoint action: preserve relied-upon execution checkpoint `1eecc0ce`. This
Update run has no working commit; create one `update:` successor containing
only the five changed planning files and these exact findings/evidence records.
No amendment or push. Return automatically to bounded Plan Review.

## Bounded Plan Review — Claude bridge correction at `cc52a2cd`

Automatic Update return under the existing Execute frame. Coverage: bounded to
the allowlist, H9/H10, probe identity, related model claims and delivery tasks.
Rigor: Verification in the presiding context; no independent reviewer or
local/external choice is required for this bounded correction. Earlier complete
plan review is preserved, not represented as rerun.

Readiness: Status reports complete spec-driven planning and all existing paths;
the 32-task ledger remains 1 complete and 31 pending. Reviewed origin and
standalone scope remain unchanged. Correction realization is local in design's
profile/exception sections and tasks 1.1, 4.1 and 4.3.2. Runtime and actual-session
placement requalification passed. No missing affected artifact or new outcome
was found. The affected Documentation Plan row remains linked to its canonical
installed profile guide. Existing evidence/acceptance obligations remain intact
apart from the explicitly approved exception; the design's inherited evidence
and acceptance section placement was not changed by this bounded correction.

Stage 1: compared the corrected plan, task references, full affected requirement
and scenario bodies, and preserved accepted scenario sets. An explicit bridge
entry with discovery disabled matches the installed public Pi flag behavior.
The bridge has optional tools and hooks; the plan does not equate allowlisting
with containment, requires inspection before a probe, independently observed
tools/context, and retains immediate failure stops. Missing/changed bridge
identity refuses dispatch. The source/config identity is bound to the probe;
no arbitrary extension or installation permission was added.

Stage 2: the correction satisfies the approved Claude-support direction without
the rejected narrowing. No additional plan correction was identified. Result:
**stable for execution**; containment itself is not yet proved. Automated
Evidence's profile/refusal checks now include the bridge exception. Human
Acceptance 1–4 remains pending, including Claude availability. Any discovery
that needs bridge modification or weaker proof returns to this review route.

Validation: strict OpenSpec 1.14.1 validation and `git diff --check` passed;
Show and direct scenario comparison preserve affected accepted scenario sets.
No archive, accepted-spec, roadmap or publication effect occurred.

Checkpoint action: preserve substantive review baseline `cc52a2cd`; it is not
amendable after this review. Use one terminal `update:` record successor for
these findings and evidence, then resume already-authorized Execute. Writing
reconciliation: simplified this review into readiness, inspection, disposition
and proof limits; retained exact baseline, authority and pending acceptance.

## Partial delivery — changed base and unresolved qualification

Automatic Execute input to Plan Review Stage 2 at delivery checkpoint
`e9d75e38cc52f7dc471efc4dfc7b37ec66bffec7`. This is a bounded execution-discovered
assessment, not independent Stage 1 or completed-delivery Change Review.

**Disposition: pending owner approval; response class: plan correction.**

- **Changed base:** origin/main advanced to fdd14fab and changes two targeted
  accepted capabilities: plan-review and change-completion. Archive rehearsal
  reports a conflict in osgk-plan-review/SKILL.md. Task 0.1 explicitly stops
  execution for this condition. Preserve upstream meaning and reconcile the plan
  through Change Update and Plan Review; do not merge or resolve it silently.
- **H9 evidence gap:** native declarations show four read-only tools and no
  project context, with no repository mutation, but the required effective-argv
  observation is unavailable through process listing/inspect. The probe window
  elapsed without a passing record. Preserve containment obligations and local
  Claude support; settle an independently observable method before further probes
  or reviewer implementation/dispatch. No time/launch waiver is inferred.
- **Reference-check conflict:** 5.2 mandates the historical older-updater note,
  while 5.1.5's exact expected paths forbid it. Reconcile the proof method to
  distinguish that required migration note from live adapter routes. Preserve
  the note and absence/removal assertions; neither requirement is waived.
- **Windows:** tooling is unavailable for both named hosts. Neither was contacted;
  keep 5.3 pending, without broadening host actions or treating it as a pass.

Recommended owner-approved scope: Change Update reconciles the changed upstream
base and affected plan/spec/guidance realization, resolves H9's observation method
without weakening containment or dropping Claude, and corrects the contradictory
reference-check expectation. Then run Plan Review before resuming existing Execute
authority. Any additional probe effects or changed limits must be explicit in
that reviewed plan and separately covered by owner approval. No publication,
acceptance, archive or ordinary Pi configuration change is included.

The partial implementation and 301 passing whole-suite tests remain evidence for
the checkpoint, not proof against the new base or of local reviewer containment.
Writing reconciliation: this assessment was rewritten around the concrete stop,
exact unresolved decisions and next authority boundary; historical checks, limits
and incomplete tasks remain explicit.

## Owner-approved correction — bounded realization

The owner approved Change Update → Plan Review: "approve. also windows host mcp
is now available." Original Execute entry and provenance remain unchanged.

- Changed-base correction: accept; qualify fdd14fab as the next integration
  base, preserve its new requirements and the handoff pointer, integrate only
  after corrected-plan review under Execute. Existing delta operations do not
  target either newly added/changed upstream rehearsal requirement; retain both.
- Reference-check correction: accept; four exact paths, with line-level review
  limiting the documentation exception to 5.2's required historical note.
- H9 observation: no substitute method was established by bounded read-only
  inspection of Paseo 0.11.2's Pi runtime. The installed runtime constructs argv
  but does not expose the executed vector in public inspect or its RPC process
  diagnostic logging. That source reading is not independent launch proof.
  Preserve the current blocker and no-retry boundary; do not invent a passing
  receipt or turn approval of plan correction into additional probe authority.
- Windows availability: new owner fact, not a new host-action permission.
  Existing task 5.3 remains the complete scope. No Windows tools are exposed in
  this agent's current tool set and no remote host has been contacted this turn.

Correction scope is proposal.md, design.md, tasks.md and qualified change-local
records. No delta, roadmap, implementation, global setting or host-state edit.
The settled base/reference subset can be reviewed without deciding an unproved
H9 substitute; unqualified local-review delivery remains pending. Preserve
historical test/smoke evidence, invalidating only its use as proof of the newly
integrated tree. Return to Plan Review, then existing Execute for independent
work if stable; do not claim completed delivery or acceptance.

## Plan Review — approved base/reference correction return

Automatic return from Change Update; immutable run base e6297ae5 and reviewed
plan checkpoint e08b3f7f. Coverage is bounded, rigor Focused, Stage 1 is
context-integrated: only the base integration task and contradictory historical
reference check change. No containment, provider/model choice, extension scope,
launch permission, delta operation or outcome changes. Earlier substantive plan
review remains relied upon, not repeated. Current target, registered worktree,
branch, complete schema artifacts and exact correction paths were verified.

Stage 1 independently checked the actual task/proposal/design edits against
origin/main fdd14fab and the exact matching reference lines. Both upstream
rehearsal requirements survive: neither is a modified/removed delta target.
The reference exception is line-bounded to the mandated migration note, not the
whole documentation file. Minimum sufficient correction is the updated base
task plus narrow historical exception; a blanket docs exclusion or new reference
scanner/test framework is unnecessary. No roadmap change or separate outcome.

The per-round practice archive returned merge-conflict in
`.agents/skills/osgk-plan-review/SKILL.md`, matching the known integration overlap.
Under the newly accepted upstream Plan Review requirement this is reported,
not a plan defect or stability block. It is not an archive pass. Task 0.1 names
both texts to preserve and task 6.1 requires the integrated-tree rerun. Real
archive/completion remains blocked until its own successful rehearsal.

Stage 2 accepts the two implemented corrections. H9 remains an operational
qualification blocker, not a newly authorized or silently redesigned probe.
No substitute launch-argument proof was established; no passing receipt is
claimed. Local dispatch and completed delivery remain ineligible. Independent
implementation may resume under the existing Execute authority and task-level
preconditions. Windows checks retain the existing two-host staging-only scope;
new host availability does not prove execution or change settings permissions.

Evidence preview: helper/manual, resolver, lifecycle/refusal, snapshot and adapter
removal evidence is preserved for e9d75e38, not projected onto the unmerged base.
H1–H8/H10 host observations are historical; H9 remains incomplete. Reviewer
qualification/dispatch and Windows evidence remain pending. All eight automated
evidence groups in design are still required, with reviewer evidence unproved.
Human Acceptance 1–4 are all pending, including a real contained local review;
none is inferred from smoke, plan stability or the owner approval.

Verdict: the bounded base/reference correction is stable for independent Execute
work, not proof of reviewer containment or completed delivery. Existing exact
Execute-after-stable-review authority applies. No publication or acceptance.
Writing reconciliation: simplified the handoff to distinguish correction stability,
operational blockers and archive completion; hashes, conditions and limitations
remain. No new protected meaning was introduced during review.

## Strict-rehearsal correction and bounded verification review

The integrated rehearsal at af8af9df exposed one plan defect: governed-review
requirement 16 exceeded 500 characters. Stage 2 accepted one meaning-preserving
structural correction: keep the profile requirement's first two sentences and
move its existing extension-discovery, sole-bridge, inspection, independent-probe
and non-sandbox conditions into a scenario on that requirement. This was the
single newly exposed-defect batch; no effect limit or protection was changed.
Change Update checkpoint 6966a641 contains only that spec edit. No skip_specs
change: the existing behavior-changing deltas remain present.

Automatic Plan Review return: immutable correction base af8af9df; exact review
target 6966a641. Bounded coverage, Verification rigor, context-integrated Stage 1.
Independent text comparison confirms every original normative clause survives,
with only the first word lowercased after THEN. Direct accepted/delta comparison
preserves every accepted scenario in every MODIFIED requirement across the
change. An initial ad hoc comparison script mistakenly allowed newline capture
in a requirement title; it failed before recording any result. Restricting title
matches to a single line fixed that inspection method, which then passed.

The current pinned archive rehearsal against origin/main fdd14fab returns
`passed`, including strict projected-spec validation, whitespace and prospective
merge. Real specs and active change were not archived. Complete Status, strict
change validation and diff checks pass. No new Stage 1 finding. Stage 2 accepts
the correction and returns it stable under existing Execute authority.

Automated evidence preview is unchanged: helper, resolver, lifecycle, snapshot
and adapter groups have historical passing evidence pending the integrated
regression rerun; local reviewer qualification/dispatch and Windows checks are
still incomplete. H1–H8/H10 observations are historical, H9 remains inconclusive.
All four Human Acceptance labels remain pending, including the contained local
review. No reviewer, model, Windows host or probe was launched by this review.
No launch-window reset, model substitution, containment waiver or publication.

Writing reconciliation covered the reorganized requirement/scenario and this
review handoff: structure is shorter, normative conditions and exact checkpoints
are preserved, and archive success is distinguished from delivery/acceptance.

## H9 argument-observation correction (Stage 2)

Execution showed the approved H9 methods cannot observe effective launch
arguments: Pi overwrites its process arguments, `paseo inspect` omits them, and
the daemon log records arguments only on failed launches. Root exec tracing
needs a privilege effect outside the plan; restarting the daemon under a tracer
would interrupt sessions. The owner approved the plan change ("approve the plan
changes") with the recommended probe-only argument-recording wrapper.

Disposition: accepted, in-change correction of task 1.1's observation method.
Changed meaning: H9 argument proof comes from a wrapper that records the argv it
receives and executes the real `pi` unchanged; flags, order and bridge entry
must equal the dispatch profile, only the binary path differs; the profile is
restored before the probe record is written; one fresh 30-minute H9 window
within the remaining launches of the seven-launch cap. Preserved: all other H9
pass conditions, bridge exception, containment-failure stop without retry,
external-reviewer fallback, dispatch checks against the real binary, and no
root tracing, daemon restart or other Paseo configuration change.
Paths: design.md (frame note, H9 row, H9 recovery terms), tasks.md 1.1,
proposal.md correction note, this record. No delta specification change; no
skip_specs change. Return route: Change Update → Plan Review → Change Execute
1.1 (H9 launch still needs owner execution approval).

## H9 retirement — owner option B (Stage 2)

The wrapper probe (57094639) showed profile flags intact but a Paseo-appended
session-integration extension beside the bridge. The owner allowed that
extension, then asked whether proving read-only was overengineering. After the
risks were explained (instruction drift, prompt injection, review honesty;
post-check catches repository changes but not pushes or outside writes), the
owner chose option B.

Disposition: accepted, in-change correction. Changed meaning: the local
reviewer relies on configured read-only tools plus the repository post-check;
Paseo's session-integration extension is accepted; H9, the per-host probe
record, version matching and bridge-digest matching are removed; no further
probe launches. Preserved: profile snippet and flags, `paseoTools` disabled,
no `env`, single named bridge entry, post-check, non-sandbox limitation,
external-reviewer fallback, `contained (pi-reviewer)` label. Paths: proposal,
design, tasks 1.1/4.1 and new 4.3.5, governed-review delta spec. Task 4.3.5
revises the already-delivered `isolated-agent-profiles.md`. No skip_specs
change: behavior-changing deltas remain. Return: Plan Review → Change Execute.

## Change Review Stage 2 — first delivery (baseline 3c18841f)

Stage 1: isolated, local `pi-reviewer`, owner choice "Use gpt Astra low".
Result: [`evidence/change-review-stage1-gpt-6-astra.md`](evidence/change-review-stage1-gpt-6-astra.md).

| Finding | Disposition | Route |
| --- | --- | --- |
| F1 any existing file accepted as the bridge | Valid implementation defect: the bridge-only rule needs the installed bridge path | Execute |
| F2 stop/archive failures swallowed | Valid: the standard requires cleanup failure to refuse | Execute |
| F3 thinking optional; observed pair unchecked | Valid: the exact owner pair is required, and `inspect` reports Model/Thinking | Execute |
| F5 ceiling starts after launch; collection unbounded | Valid, minor: use one deadline from before launch | Execute |
| F6 post-check skipped on failure exits | Valid: every post-launch exit must report mutation | Execute |
| F4 Paseo `wait`/`collect`/`end`/`detach` unavailable separately | Plan–delivery mismatch: Paseo composes them inside `start` | Owner chose A: correct the plan (task 4.5) |
| S1 (owner feedback) the reviewer was not given the Stage 1 contract | Plan defect: nothing required the packet to carry it, and the presiding packet replaced it with a narrower checklist and a findings-only format | Change Update (task 4.4); rerun isolated Stage 1 |

Owner approval "Approve both" (Stage 2): the Stage 1 contract correction and F4
option A. Owner direction: the reviewer always follows the Stage 1 contract;
the presiding agent may add supplemental instructions or feedback to assess,
but never in place of it. The baseline 3c18841f Stage 1 did not meet the
contract: its findings stand as verified input, but it does not complete
isolated Stage 1. After Execute, isolated Change Review Stage 1 reruns
(launch 5 of 7, same route and pair unless the owner changes them).

## Change Review Stage 2 — Stage 1 rerun (tip 327fdd33)

Isolated Stage 1 rerun under the contract (launch 5 of 7): [`evidence/change-review-stage1-rerun-gpt-6-astra.md`](evidence/change-review-stage1-rerun-gpt-6-astra.md).
It follows the contract (findings with evidence, impact, remedy and confidence,
plus a Limitations section). Paseo inspect matched the requested pair, and the
post-check passed.

| Finding | Disposition | Route |
| --- | --- | --- |
| RF1 a snapshot failure in `finish()` escapes the catch (`return` without `await`) | Valid implementation defect | Execute |
| RF2 the ambiguous-start exits skip the post-check | Valid; the F6 claim overstated coverage | Execute |
| RF3 the fallback `manualHandoff` lacks the contract | Valid; violates "every isolated packet, local or external" | Execute |
| RF4 the profile doc does not name the one accepted bridge path | Valid documentation defect | Execute |

All four preserve approved meaning; this is the one permitted exposed-defect
batch. A bounded context-integrated return review follows.

### Return review — RF1 to RF4 (1dd06163)

Bounded and context-integrated. The `review.mjs` diff introduces no new defect.
Each remediation matches its disposition. The test inventory, archive rehearsal
against `origin/main`, strict validation and `git diff --check` pass, and
`origin/main` is integrated. Stage 2 is stable; delivery is ready for Human
Acceptance.

## Human Acceptance feedback — minimal packets (owner, after launches 6 and 7)

The owner observed that launch packets restated scope, files, tasks and procedure (Initiate about 3.4 KB; Execute about 2 KB) and that the first Stage 1 packet's checklist displaced the contract. Direction: "Make the corrections. be sure to correct change review similarly"; checks 1, 3 and 4 are "not a pass yet".

| ID | Disposition | Route |
| --- | --- | --- |
| HA-P1 a lifecycle packet restates the plan | Valid plan gap; packet = header + routing line | Change Update → task 4.6 |
| HA-P2 Initiate needs the conversation-only meaning | Packet adds the confirmed meaning verbatim only | Change Update → task 4.6 |
| HA-P3 the review packet carries presiding text | Packet = contract + helper-built identity + owner feedback | Change Update → task 4.6 |

Checks 1, 3 and 4 must be re-observed with minimal packets. All 7 approved launches are used, so re-observation needs new owner launch approval.

### Return review — minimal packets (d29a5f93)

Bounded and context-integrated, covering HA-P1..P3 and PRR-2.
- **Code:** `free-packet-text-refused` runs before any implementation, so no free text reaches a session or fallback. The lifecycle packet is recomposed with the resolved workspace before the send. The review packet is recomposed after the reviewed worktree's contract is read, and the result tail still finds the result after the packet.
- **Guidance:** `harness-workspaces.md` and `review-and-response.md` match the three deltas. The old packet-contents paragraph is gone.
- **Checks:** the full suite, test inventory, archive rehearsal against `origin/main` and strict validation pass, and `origin/main` is integrated.
- **No new findings; Stage 2 is stable.** Human Acceptance checks 1, 3 and 4 still need re-observation with minimal packets. All 7 approved launches are used.

### HA-P4 — Initiate loses pre-approval discovery

The owner asked whether Initiate's research and discovery before approval is lost. It was: the launch-6 packet carried a short summary, not the approved explanation or the discovery. Owner direction: "for now it should just reference the session"; rigorous handoff contracts are deferred to the CLI roadmap. Disposition: valid. Change Update replaces *Initiate carries only the confirmed planning meaning* with *Initiate references its source session*; Execute amends task 4.6.

### Return review — HA-P4 (Initiate source session)

Bounded and context-integrated. The Initiate packet carries only the reference. A non-Initiate entry reads no source. The fallback packet carries the same reference. The guidance and the delta match. The full suite and strict validation pass. No new findings; Stage 2 is stable.

### HA-P5, HA-P6 — Initiate re-observation (session 01a13d84 → 2abd06fe)

The owner launched Initiate for `restore-governance-reminder-after-compaction` from session `01a13d84` at `a6f5cda0`. Receiver: the minimal packet with the source reference arrived; `2abd06fe` planned, committed `0242eb76` and entered Plan Review.
- **HA-P5:** after `launched`, the source still returned the whole `# Governed Change Initiate Continuation` with a meaning summary, because the Initiate skill still required it. Valid.
- **HA-P6:** the source passed a custom `--title` to provisioning, so the launch refused with `workspace-identity-mismatch`; it then renamed the workspace in Paseo. Valid.
Owner: "Approve". Both routed to task 4.7.

### Return review — HA-P5/HA-P6

Bounded, context-integrated. The skill, the standard and the helper match the two deltas. The title refusal runs before any Paseo command. The receiver-side code (packet, verification, scaffold) is untouched, so the observed receiver behaviour still holds. The full suite and strict validation pass. No new findings; Stage 2 is stable.

### HA-P7..P9 — live review failures and dispatch slowness

- **HA-P7:** in `restore-governance-reminder-after-compaction`, Plan Review's reviewer `8ce25ca1` returned valid findings, but the post-check refused (`refs`, `worktrees`), because this branch (`9a1e798d`) and the canonicalize branch (`01de7511`) committed during the review. The whole-repository scope makes parallel work void every review. Valid.
- **HA-P8:** in the canonicalize Change Review (old kit `c63748cc`, hand-written packet), Opus 5.5 low read only `design.md` and `tasks.md` and said so. Nothing named where the change files are. Valid as a gap: the identity block should name `openspec/changes/<change>/`.
- **HA-P9:** both presiding agents spent several turns reading helper source and building requests before dispatch. Valid: there was no single documented command.
Owner: "I approve". All routed to task 4.8. The canonicalize branch stays as is.

### Return review — HA-P7..P9

Bounded, context-integrated. The narrowed post-check matches the MODIFIED requirement and states its limitation; the read-only tool profile is unchanged. The derived command overrides any caller identity, so a presiding agent cannot misname the target. Full suite and strict validation pass. No new findings; Stage 2 is stable.

### HA-P10 — the review return names no intake

In `restore-governance-reminder-after-compaction` Change Review, reviewer `01a13fe5` returned a valid result. The presiding session `01a13fdf` began editing tests right away, without assessing or recording the finding in Stage 2. The returned result carried nothing that said what it was. Owner: "maybe there needs to be some instruction to the presiding agent: RECEIVE this as stage 1 review packet for intake into stage 2"; "ok approve that". Valid. Routed to task 4.9.

### Return review — HA-P10

Bounded, context-integrated. The intake is fixed helper text that appears only on completed results and points to the existing Stage 2. The standard matches the delta. Full suite and strict validation pass. No new findings; Stage 2 is stable.

### HA-P11 — no safe route for work transitions

In session `01a13fdf`, the owner asked for a fresh session to run a real compaction test with an agent-drafted prompt. The helper refused free text, so the agent started `2c98c961` with `paseo run` directly. That launch had none of the helper's checks, and its approval was inferred from "sol 6.1 low". I proposed deferring work transitions to an improvement. Owner: "I'd rather have everything working out of the gate." Valid. Routed to task 4.10, together with a no-bypass rule.

### Return review — HA-P11

Bounded and context-integrated. The work path cannot carry an entry, so it cannot pose as a lifecycle handoff. The lifecycle packet is unchanged. Free caller `packet` text is still refused; the task arrives only through the work field, and the header marks it as owner-approved. The full suite and strict validation pass. No new findings; Stage 2 is stable.

### HA-P14 — fold in `reuse-qualified-initiate-workspace`

The owner asked to address improvement `reuse-qualified-initiate-workspace` in this change, through Change Review. Bounded, context-integrated, human entry at `e20d9628`. The packet is valid and in scope: this change's delta "The producing initiation session terminates before scaffold" makes every approved Initiate launch start a second session, even when the current session already sits in the exact workspace. Correcting it changes accepted requirement meaning, so it is a plan correction.

Approved correction: before provisioning or a launch offer, Initiate runs the existing read-only `paseo-workspace.mjs --verify-session` on the current session (exact canonical repository, worktree, branch and checkpoint; actual startup cwd and canonical `PASEO_AGENT_CWD` equal the governed worktree). On `ready-for-scaffold` it continues in the same session under normal authority and scaffold-once admission, with no provisioning, launch or restart. Wrong or ambiguous placement keeps the existing provision, handoff/launch and stop route; a command-specific cwd is not session placement. Narrow the termination requirement, add the same-session and command-cwd scenarios, reconcile `osgk-change-initiate` and `harness-workspaces.md`, add task 4.14 with three focused checks (qualified continues; wrong/ambiguous cannot scaffold; real transfer still stops) and one Human Acceptance live same-session observation. Unchanged: launch helper, approval sources, model selection, review isolation, work transitions, scaffold-once and preflight. Packet disposition stays with Change Complete.
Owner: "approve". Route: Change Update -> Plan Review -> Change Execute (4.14) -> this Change Review.

### HA-P15 — pre-existing validation and archive failures

Exposed while routing HA-P14, already present at `e20d9628`: (1) `specs/governed-review/spec.md` lists the new requirement "Review and launch start from one derived command" (added by HA-P7..P9, `df7f2f76`) under MODIFIED; the main spec has no such requirement, so archive refuses the delta. (2) Strict validation fails on four over-long requirements: governed-review "The isolated review packet is the contract and the review identity", "A repository post-check guards the local reviewer"; governed-work "OSGK never chooses the model or reasoning level", "Work transitions launch with owner-approved task text". Correction: move (1) unchanged to ADDED; shorten (2) by moving detail into scenarios with no meaning change. Owner: "approve". Batched with HA-P14 into one Change Update -> Plan Review -> Execute -> this Review. This is the one newly-exposed-defect batch.

### Return review — HA-P14/HA-P15

Bounded, context-integrated, `627db386..54d90221`. The skill and standard match the MODIFIED requirement. The self-check runs after duplication and bootstrap preflight and before `--apply`; on `ready-for-scaffold` it resumes at the same scaffold gate a fresh destination uses, so scaffold-once and existing-change preflight still apply. Any other result keeps the existing route, and the "every result terminates the source session" sentence is unchanged. The helper is unchanged; the new cases run with `PASEO_CLI=/must-not-run` and cover source-checkout, missing hosted cwd and command-only cwd. Nonblocking note: a branch provisioned earlier for the same identity still meets Operations' duplication check, which sends it to the owner's existing reuse decision; that is the intended route. HA-P15's spec edits keep meaning, and the archive rehearsal passes. Full suite 314/316 pass, 2 skipped, 0 fail. No new findings; Stage 2 is stable. Human Acceptance 5 pending.
