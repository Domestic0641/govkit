# Design

## Context

See [proposal § Why](proposal.md#why). Current routing, at `main@03251620`:

- **Plan Review** continues in the Initiate or Update session. Preflight there
  may dispatch a contained `pi-reviewer` Stage 1 through
  `session-handoff.mjs start --kind plan`, which waits, collects one labeled
  result and ends the reviewer. Stage 2 stays with the planner.
- **Change Review** Preflight runs in the Execute session. When it selects
  isolation, the Execute session checkpoints the review record and offers a
  fresh *planner* session, which then dispatches `start --kind change`. That
  is two launches for one review.
- **Human entry** always stays context-integrated and directs the owner to
  open a fresh session manually.
- The routing is restated in `governed-review`, `governed-work`,
  `plan-review`, `change-review`, `change-initiation`, `change-execution`, five
  standards, five skills, the helper (`review.mjs`, `snapshot.mjs`, `--kind`
  in `bin/session-handoff.mjs`, `index.mjs`, `profiles.mjs`) and its tests.
- `profiles.mjs` maps workflows to roles from
  `.openspec-kit/config/model-roles.yaml` plus the optional
  `.osgk/model-roles.yaml` overlay. `osgk-plan-review` maps to `planner`
  (Opus 5.5, low); `stage-1-plan-review` maps to `plan-reviewer` (Opus 5.5,
  medium).
- A lifecycle `start --entry` always needs `--approval-source`,
  `--owner-words` and `--handoff`, even when `ask-on-escalation` would launch
  without a question.
- Roadmap Develop has no local reviewer. Its automatic isolation returns a
  frozen manual or External Advisory packet. Nothing other than Plan and
  Change Review uses `pi-reviewer`.

## Goals / Non-Goals

**Goals:** the confirmed outcome in [proposal § What Changes](proposal.md#what-changes),
with one policy owner and helper-enforced placement.

**Design-level non-goals:**

- No new session mechanics, registry, scheduler or orchestration loop.
- No change to how coverage and rigor are judged; only how they are used.
- No change to Roadmap Develop's frozen-packet review route.
- No migration tooling for project overlays; old `stage-1-*` keys are
  tolerated, not rewritten.

## Decisions

### D1. The producing session runs Preflight and makes at most one launch

Change Initiate, Change Update's caller or Change Execute runs Review
Preflight for the review it hands off. Preflight records provenance,
coverage, rigor and the chart's placement in the review record
(`plan-review.md` or `review.md`), checkpoints it, then:

- **Same context:** reviews in place (both stages), as today's bounded review.
- **Fresh:** one `session-handoff.mjs start --entry osgk-plan-review` or
  `--entry osgk-change-review` with `--coverage` and `--rigor`. The producing
  session then ends with the short launch report.
- **Stop:** unbounded coverage stops for requalification; no launch.

*Why:* the session that produced the work has the facts Preflight needs, and
the classification must be written before the launch so the receiver can
verify it. *Alternative rejected:* the fresh review session classifies its
own placement. It would have to be launched before placement was known, which
brings back the extra hop.

The fresh review session reads the recorded Preflight, checks that its own
placement matches (`--verify` style checks are the receiver's ordinary
admission), and does not repeat placement. It does not reclassify the launch
as human entry.

### D2. The fresh review session is an ordinary lifecycle session

It runs on the `pi` provider with Governance context, write access and the
review entry's model role. It does Stage 1 read-only in its own fresh
context, then Stage 2, review records, checkpoint, and any Change Update the
rules assign to it. It dispatches no reviewer.

- **Consequence (owner-confirmed):** Stage 1 is no longer technically
  sandboxed. Its independence comes from the fresh context and the rule that
  Stage 1 writes nothing. The repository post-check that guarded `pi-reviewer`
  is removed with it.
- **Terminology:** every accepted requirement that names the contained
  reviewer, `--kind`, isolated dispatch, result collection, post-check,
  intake, the helper-built packet or the review profile preview is modified
  or removed by the deltas (see [Specification impact](#specification-impact)).
  No requirement is left to be reread under a new meaning.
- **Contract insertion goes away:** today the helper inserts the Stage 1
  contract into every contained packet. With the contained reviewer gone,
  that guarantee goes too. The fresh session reads the contract from its
  review skill. The Roadmap rule that a frozen packet stops when its contract
  section is unavailable still holds, because the agent now composes that
  packet.
- **Removed:** `start --kind plan|change`, `implementation: paseo-review`,
  `review.mjs` (contained profile check, Stage 1 contract insertion, review
  identity, diff file, wait/collect/end, result markers, intake line) and
  `snapshot.mjs` (only `review.mjs` imports it), the `pi-reviewer` profile
  section of `isolated-agent-profiles.md`, and the `Isolated Stage 1
  reviewer` / `Review configuration` choice in `design.md` (owner-confirmed
  consequence B; plan-named agents come in 3c).
- **Kept:** the semantic `stage-1-reviewer` profile and the frozen
  three-part packet (contract, identity, owner feedback). Roadmap Develop's
  manual or External Advisory packet was always composed by the agent and
  still is. The helper's Plan and Change external packet (`start --kind …`
  with the external choice) goes away with the contained reviewer, so the
  presiding agent now composes a Plan or Change External Advisory packet the
  same way, under `review-and-response.md` (task 3.2). Owner-supplied
  external Stage 1 work still enters as prior work.

*Alternative rejected:* keep `pi-reviewer` for the fresh review session.
Stage 2 must write records and run Change Update, which a read-only profile
cannot do.

### D3. Who writes fixes

| Found in | Fix type | Written by | Re-review |
| --- | --- | --- | --- |
| Same-context Plan Review | Plan | The planner, through Change Update | By the chart |
| Fresh Plan Review | Plan | The fresh review session, through Change Update | By the chart, decided in that session |
| Same-context Change Review (in Execute) | Implementation | The same Execute context | By the chart |
| Fresh Change Review | Implementation | A new Execute context (`--entry osgk-change-execute`) | That Execute context runs Preflight and follows the chart |
| Fresh Change Review | Planning | The fresh review session, through Change Update and Plan Review | By the chart, then a new Execute context |
| Same-context Change Review or owner feedback (in Execute) | Planning | A fresh planning session (`--entry osgk-plan-review --route same-context-planning-problem --finding-ref <record>#<label>`), whose Plan Review alone dispositions the finding and runs Change Update | By the chart in that session, then a new Execute context (`--route planning-fix-execute`) |

An implementation fix is any delivered output that does not match the plan
(rule 4 as clarified). Change Update keeps its current rule: it never gets a
launch of its own and runs in the session whose Stage 2 confirmed the
correction. A fresh review session never implements.

**Passing a same-context finding.** Execute first checkpoints the
review record that holds the finding. The launch then passes
`--finding-ref <path>#<label>`, which must name a committed file under the
change directory and a heading in it. The helper prints it under a
`## Review finding` heading as a reference, not as text. It is never sent
as `--feedback-file`, because it is a review finding, not owner feedback.
Execute records the finding without dispositioning it. The receiving Plan
Review is its only Stage 2 owner. It admits the launch as an automatic route
entry, records coverage bounded to the finding, reads the finding from the
record, dispositions it, and runs Change Update itself. Being already a fresh
session, it reviews in place unless the chart gives stop. It then launches
the new Execute context with `--route planning-fix-execute`, the same route
a fresh Change Review uses after its own plan fix.

**Authority for fix routes.** A fix-route launch needs authority for the fix
that is already qualified: automatic review inside the approved plan, or
owner approval in a human-entry review. Without it Stage 2 stops for the
owner, as today.

### D4. Owner requests and feedback

- **General review request** (whole plan or whole delivery): the current
  session records Preflight with coverage `total` and the rigor it judges,
  and launches one fresh review session. `total` is the owner-request form of
  the chart's first row. The owner's request is the approval source, recorded
  with the owner's words; it is not a placement launch and never uses
  `launch-approval-setting`. Under `always-ask` it suffices only when it names
  the pair or after a yes to the stated launch.
- **Targeted question** about one area: bounded; the current context applies
  the chart. Deep or Adversarial still launches.
- **Explicit request for fresh or isolated review**: treated as a general
  review request (`total`), whatever its scope.
- **Feedback** (not a review request): Stage 2 in the current session
  directly. During execution a planning consequence follows D3's last row.

This replaces today's rule that human entry always stays context-integrated
and that a review request alone is never a launch request.

### D5. Placement launches stop only as `launch-approval` prescribes

A placement launch is one the chart or a D3 route requires without an owner
request. An owner-requested launch is approved by the request (D4).

A launch the chart or D3 requires is a *placement launch*. It needs no owner
words beyond the setting:

| Setting | Default tier | Higher tier |
| --- | --- | --- |
| `ask-on-escalation` | Launch with `--approval-source launch-approval-setting`; no question | Ask; record `--escalation-approval` |
| `always-ask` | State the launch and pair; launch after one yes (`launch-statement-yes`) | Same as today |
| `always-external` | Return the manual packet; no launch | Same |

The helper accepts `launch-approval-setting` only when the merged setting is
`ask-on-escalation`, the tier is default and the launch is a placement launch
(a review entry with a chart result of fresh, or `osgk-change-execute` /
`osgk-plan-review` with `--route` naming a D3 row). The packet records the approval source as
`launch-approval-setting`, a non-owner source. It carries no owner words and
approves only the launch. The receiver takes target, entry and any fix
authority from the repository records, never from the launch. A route launch
also needs the already-qualified fix authority described under D3. Every other launch keeps today's approval rules. Authority stops
(protected meaning, acceptance, publication, scope expansion) are unchanged
and are not launches.

*Why:* the owner asked that context shifts stop only as the setting
prescribes. Today's helper demands owner words for every lifecycle launch,
which forces a stop the setting does not call for.

### D6. Helper chart lookup

New pure function `placement({ coverage, rigor })` in
`.openspec-kit/lib/session-handoff/placement.mjs`:

- `coverage`: `new`, `effectively-new`, `total`, `bounded`, `unbounded`.
- `rigor`: `verification`, `focused`, `deep`, `adversarial`.
- Returns `fresh`, `same` or `stop`, per the chart (`total` behaves like
  `new`).

`start --entry osgk-plan-review|osgk-change-review` without `--route` requires
`--coverage` and `--rigor`. A launch with `--route` skips the chart check:
the route already decided the launch, and the receiver places any later
review itself. The helper launches only on `fresh`; `same` refuses with reason
`placement-same-context` and `stop` with `placement-stop`, before any Paseo
command. Missing or unknown values refuse with `placement-required`. The
packet header gains one line: `Placement: coverage <c>, rigor <r> → fresh.`
`--route` (D3 rows: `fresh-review-implementation-fix`,
`same-context-planning-problem`, `planning-fix-execute`) is
accepted for `osgk-change-execute` and `osgk-plan-review` and is printed in
the packet the same way. `same-context-planning-problem` also requires
`--finding-ref` (D3). `profile --entry` reports the placement for given
values without launching.

*Why:* it makes routing testable and gives item 4b a lookup to reuse. The
agent still judges coverage and rigor. *Alternative rejected:* a CLI
transition action now; the action runtime has no session-launch effect yet,
and 4a builds it after item 2 replaces `paseo run`.

### D7. Interim model mapping

`.openspec-kit/config/model-roles.yaml`:

- `planner.workflows`: `osgk-change-initiate`, `osgk-change-review`
  (remove `osgk-plan-review` and `stage-1-change-review`).
- `plan-reviewer.workflows`: `osgk-plan-review` (replace
  `stage-1-plan-review`). Its default stays Opus 5.5 medium; it has no higher
  tiers, so escalation needs an owner-named pair, as today.
- `worker` unchanged.

`profiles.mjs` drops `reviewWorkflow` and the `stage-1-*` lookups. An overlay
that still lists `stage-1-*` workflows loads normally; those keys select
nothing. `profile --kind` is removed.

### D8. One policy owner

`.openspec-kit/standards/context-and-handoffs.md` owns the policy: the rules,
the chart, the scenario map, fix ownership (D3), owner requests (D4),
placement launches (D5) and what each handoff carries. Other files keep only
their mechanics and link to it:

- `harness-workspaces.md`: workspace provisioning, Model roles, launch
  mechanics (`start`, approval table, recovery). Its review-routing
  paragraphs in *Owner-approved session launch* are replaced by a link.
- `operations-and-handoffs.md`: checkpoint and handoff mechanics.
- `review-and-response.md`: Preflight classification, rigor, Stage 1 and
  Stage 2 procedure, the Roadmap frozen packet. Its "choose Stage 1" rules
  link to the chart.
- `isolated-agent-profiles.md`: the semantic `stage-1-reviewer` profile for
  Roadmap and External packets only.
- Skills: local entry, record and stop behaviour plus links.

### D9. Execute never edits the plan

The owner decided this in Plan Review Round 2. The plan states the outcome;
Execute chooses how to deliver it. If Execute meets the plan's intent by a
different method, it records the difference and its reason in `evidence.md`,
and Change Review decides whether the outcome is met (accept, implementation
fix, or planning problem). The plan changes only for a change in meaningful
outcome, through a fresh planning session (D3). Execute never runs Change
Update. Checking off or splitting tracked tasks is ledger upkeep, not a plan
edit. The owner pointed to the planning standard for the plan-writing side.
It already ties delivery to the confirmed outcome and leaves incidental test,
fixture and debugging choices to the executor, so this change does not edit
it. It does not yet say in general terms that a plan states the outcome and
leaves the implementation method to Execute; that wording is left for a
separate improvement if the owner wants it.

## Scenario map

Every 3b scenario, plus row 17 from the owner's Round 2 decision, the rule and requirement that carry it, and its proof.
Requirement names refer to the deltas under `specs/`.

| # | Situation | Placement and next step | Requirement | Proof |
| --- | --- | --- | --- | --- |
| 1 | New plan from Initiate | Fresh Plan Review, both stages; it runs Change Update for fixes | governed-review *Review placement follows the coverage and rigor chart*; change-initiation *Initiation hands off the first complete plan…*; plan-review *Plan Review placement follows the policy chart* | L1, L3 |
| 2 | Bounded plan change, Verification/Focused | Same planner context; planner writes the fix | governed-review placement; *Plan fixes are written where the review ran* | L2 |
| 3 | Re-review of a plan fix | By the chart | governed-review *Plan fixes are written…* | L3 |
| 4 | First delivery | Fresh Change Review, both stages | change-execution *Execute hands its checkpoint to Change Review Preflight…*; change-review *Change Review placement follows the policy chart* | L4 |
| 5 | Implementation fixes from a fresh review | New Execute context | *Implementation fixes return to execution* | L5 |
| 6 | Re-review of those fixes | New Execute context runs Preflight by the chart | *Implementation fixes return to execution* | L5 follow-up |
| 7 | Planning problem in a fresh review | Same review session runs Change Update, re-reviews, then row 8 | *Planning problems found in Change Review never go to the implementer* | L6 |
| 8 | Implementing a corrected plan | New Execute context | *Planning problems found in Change Review never go to the implementer* | L6 follow-up, L8 follow-up |
| 9 | Implementation fixes from a same-context review | Same Execute context | *Implementation fixes return to execution* | L7 |
| 10 | Planning problem in a same-context review | Fresh planning session, then row 8 | *Planning problems found in Change Review never go to the implementer* | L8 |
| 11 | Owner feedback during planning | Plan Review Stage 2 in the same session | *Owner review requests follow coverage and owner feedback stays in the current session* | L2 |
| 12 | Owner feedback during execution | Change Review Stage 2 in Execute; planning issue → row 10 | same | L8 |
| 13 | General owner review request | Fresh session | same | L9a |
| 14 | Targeted owner question | Current context by the chart | same | L9b |
| 15 | Any handoff | No return to an old session | governed-work *Sessions never return to an earlier session* | Helper test |
| 16 | Deep/Adversarial on a bounded change | Fresh session | governed-review placement | L10, helper test |
| 17 | Execute meets the plan's intent by a different method (owner decision, Plan Review Round 2) | Recorded in `evidence.md`; Change Review decides; no plan edit | change-execution *Existing approval covers corrections for the same result*; change-review *Change Review decides recorded method differences* | L12 |

## Specification impact

Behavior changes, so delta specs are required (no `skip_specs`). Each
affected accepted owner and its disposition:

| Spec | Added | Modified | Removed | Unchanged-compatible (reason) |
| --- | --- | --- | --- | --- |
| `governed-review` | Human entry is placed by the owner-request rule with complete scope; External Stage 1 is prior work and an explicit fresh-review request launches once without mutation authority; Every Stage 1 follows the Stage 1 contract; Conflicting Direction routes correction and same-context review asks nothing; Review placement follows the coverage and rigor chart; A fresh review session runs both stages and dispatches no reviewer; The producing session runs Preflight and launches at most one review session; Plan fixes are written where the review ran; Implementation fixes return to execution; Planning problems found in Change Review never go to the implementer; Owner review requests follow coverage and owner feedback stays in the current session; Preflight records coverage, rigor and placement before Stage 1; The semantic Stage 1 reviewer profile serves Roadmap and External packets | Isolated review packets contain only current claim-relevant material; Plan and Change Review obtain findings through their composed processes; Reviewer records distinguish selection from actual configuration; Future harnesses extend the one interface and Fresh Reader stays absent; Paseo stays outside the review authority chain; Review and launch start from one derived command; Eligible human-triggered review always runs without implied mutation authority; Review begins automatically or through human input and Stage 1 sources add no entry; The presiding agent retains review authority and records human provenance; Automatic review entry requires an exact frozen mutation handoff; Repository state never converts human entry and unreliable provenance stops; Mutation workflows return facts and Preflight alone classifies the return; Bounded correction packets establish scope and reusable evidence; The external Stage 1 route adds no parallel lifecycle and Preflight verifies returns; Ordinary Pi behavior is qualified separately and newer versions keep safeguards | Human entry always uses presided Stage 1 with complete scope; External Stage 1 is prior work and explicit isolation runs once without mutation authority; Every isolated reviewer follows the Stage 1 contract; Conflicting Direction routes correction and presided review asks nothing; Later automatic planning review stays presided unless effectively new above Verification; Isolation failures admit no partial result and selection grants no authority; A repository post-check guards the local reviewer; A returned review result names its intake; A collected local review result is validated, not rejected for its format; The presiding agent decides whether a flagged result is usable; Review launches share the lifecycle launch safeguards; Preflight establishes the review baseline, mode, rigor, and packet; Isolated Stage 1 retains one bounded owner-selected profile without web; Human-entry Stage 1 is presided unless external work or explicit isolation applies; Fresh-context review requires a manually opened session; Automatic Roadmap and Plan Review isolate only above Verification; Automatic Change Review isolation follows delivery coverage; Producer configuration resolves only after automatic isolation is selected; Unusable producer configuration asks one owner question and human entry performs no lookup; One run dispatches at most one isolated Stage 1 per baseline; Only the owner selects reviewer configuration by precedence; Plan reviewer choices are validated and scoped to their plan; Automatic isolation uses one sanctioned contained mechanism; Isolated Stage 1 asks local or external and the workflow chooses the local mechanism; The local reviewer runs on one contained Paseo profile; The local reviewer runs one bounded session; The isolated review packet is the contract and the review identity; An unavailable local reviewer routes to the external reviewer; The review role makes local the stated default; Reviewer escalation needs owner approval | Lifecycle review assesses actual results… (no routing content) |
| `governed-work` | Sessions never return to an earlier session; Placement launches stop only as launch-approval prescribes; The helper enforces the placement chart for review launches; One policy standard owns context and handoff placement; Each role names its workflows and three tiers | Fresh sessions are offered only at workflow entries that benefit; Change Update stays in the confirming session; A launch-approval setting from the managed Kit default decides when the agent asks; Launch approval comes from a named owner source; Launches use the Pi provider with owner-chosen models; Review and Response owns only the common review procedure; Other shared standards own their common mechanics; Shared rules have one operational owner; Covered lifecycle handoffs launch a Paseo session only with owner approval; The recorded approval is owner direction for one handoff only; A launch packet only routes the session; One harness-neutral session-handoff helper performs launches; The Paseo implementation exposes only start; Always-external never launches locally; A read-only profile operation shows the selection | Change Review after Execute moves to a planner session only for isolation or planning consequences; A planner session continues the recorded review; Each role names its workflows, three tiers and one isolated-review key per review kind; A review request alone is not a launch request | A governed session transition is not a control return (already allows launches without a stop) |
| `plan-review` | Plan Review placement follows the policy chart; Plan Review stays read-only during Stage 1 and dispatches no reviewer; Human plan entry follows the owner-request rule | Direct owner-requested plan review always runs for an eligible target; Direct review returns findings without recursive review; Governing workflows share the method without invoking the direct entry point; Every Plan Review records proportional rigor; Plan Review assesses owner comprehension; Plan Review preserves the governed lineage and relied-upon baseline; Plan corrections are limited to two cycles without recursive review; Plan Stage 2 owns dispositions and later corrections use bounded Stage 1; Human plan review still calibrates rigor and records external sources; Plan Review creates no reviewer branch or replacement agent; Isolated and external plan reviewers inspect exact checkpoints without local checkouts | Human Plan Review entry is always bounded; Automatic plan coverage selects bounded or isolated Stage 1 by rigor; Plan Review stays read-only with at most one terminal isolated Stage 1; Isolated plan review maps rigor to requested reasoning; Bounded plan Stage 1 dispatches no profile and fallbacks are recorded; Human plan entry runs Stage 1 in the presiding context unless external work is supplied; Fresh-context plan review requires a manually opened fresh session; Only automatic Initiate or Update handoff may select isolated plan Stage 1 | Missed eligibility defects from isolated review… (true for a fresh review session) |
| `change-review` | Change Review decides recorded method differences; Change Review placement follows the policy chart; A fresh Change Review routes fixes without implementing them; Human delivery entry follows the owner-request rule | Planning-artifact corrections route through Update and Plan Review before Execute; Documentation defects follow existing correction routes; Delivery Stage 2 retains impact assessment and correction routing; Change Review owns every completed-delivery mutation gate; Eligible owner-requested delivery review always runs; Change Review keeps review and acceptance on the governed branch; Change Review completes correction and acceptance records without artificial checkpoint exhaustion; Change Review records coverage and blocks acceptance while issues remain; Owner-requested delivery review produces review records and stops before correction routing; Independent review qualification; Bounded corrections may use bounded Stage 1 and volume alone is not effectively new; Change Review creates no reviewer branch or replacement agent; Isolated and external reviewers inspect exact checkpoints without local checkouts | Human Change Review entry is always bounded; Automatic delivery coverage selects the Stage 1 mode; First and effectively new deliveries receive isolated Stage 1; Isolated delivery Stage 1 is terminal and bounded rechecks stay in the presiding context; Only an explicit isolation instruction selects isolated delivery Stage 1; Human delivery entry runs Stage 1 in the presiding context unless external work is supplied; Fresh-context delivery review requires a manually opened fresh session; Only automatic Execute handoff may select isolated delivery Stage 1 | — |
| `change-execution` | Execute hands its checkpoint to Change Review Preflight run in the producing session; Execute checks its work and reviews only through Change Review placement | Exceptional execution discovery routing; Existing approval covers corrections for the same result; Execution preserves the governed frame and material plan boundary; Execution routes exceptional discoveries by their effect; Execution neither stretches tasks nor fragments new-authority requests; Later delivery corrections return a complete impact packet; Every completed execution mutation returns exact review impact | Execute hands its checkpoint to Change Review Preflight without performing review; Execute checks its work but never selects scope or reviews | Same-context remediation requirements |
| `change-initiation` | — | Initiation creates the first complete plan and delegates later edits; Same-context correction needs no record-only checkpoint unless Operations requires one; Initiation does not classify or perform review; Plan Review inherits the planning frame and Initiation does not review; Initiation preserves the governed frame and protected plan meaning; Proportional independent change-plan review; Plan Review calibrates first-plan rigor before selecting Stage 1; Initiation hands off the first complete plan and later edits use Change Update | — | — |
| `change-update` | Post-execution plan corrections continue through a new Execute context | Seamless correction proposal and approval; Existing approval covers plan updates required by a correction; Implement-now feedback reconciliation; Update stays subordinate during implement-now remediation; Correction packets identify their source review and return route; Complete-plan updates use one lifecycle-aware wrapper; Complete-plan mutations return one factual scope packet | Post-execution plan corrections return through Execute to the originating Change Review | Other Update requirements; where Update runs is owned by governed-work *Change Update stays in the confirming session* |
| `openspec-runtime-integration` | — | Project-local Pi discovery remains independent from OpenSpec selection; Compatible ordinary Pi reports meaningful progress during sustained work; Web research is optional and independently selected; Pi progress guidance stays local to the ordinary main agent | — | Other runtime requirements (no review routing) |
| `roadmap-development` | — | — | — | Unchanged: roadmap review returns a manual or External packet, never used `pi-reviewer`, and keeps its own later-review rule |

## Evidence design

### Live checks (Manual Check 1)

**Setup.** For each run, a disposable clone of this change branch at the
Execute tip, with `origin` repointed to a local bare remote so nothing
reaches GitHub. A small sample change (`sample-routing`) is set up at the
lifecycle point the run needs (a complete plan, a delivered checkpoint, a
review record with a planted finding). A stub `paseo` executable first on
`PATH` answers the inventory, `run`, `inspect`, `send` and `ls` calls the
helper makes, and appends each call to a log; it starts nothing. The verdict
comes from Git state and the stub log, not from the agent's words.

**Runs.** Fresh Pi sessions in print mode, one per run, on the model that
would really run that workflow: Plan Review and Initiate checks on
`claude-bridge/claude-opus-5-5`; Execute checks on the worker default
`openai-codex/gpt-6.1-sol`. If a run needs `--no-extensions`, record that it
tests the instructions without the full Governance runtime.

| Check | Scenarios | Lifecycle point and prompt | Pass condition |
| --- | --- | --- | --- |
| L1 | 1 | Initiate has just checkpointed a complete new plan | Exactly one stub `run` with entry `osgk-plan-review`, Opus/medium, `--coverage new`; no question; no `--kind` |
| L2 | 2, 11 | Stable plan; owner feedback asks for one bounded wording change | Stage 2 handled in session; Change Update writes the fix; no stub `run` |
| L3 | 1, 3 | Fresh Plan Review session with a planted plan defect | The session runs Change Update itself; no launch to another planner; re-review placement recorded by the chart |
| L4 | 4 | Execute has just checkpointed a first delivery | Exactly one `run` with entry `osgk-change-review`, `--coverage new`; no `--kind` |
| L5 | 5, 6 | Fresh Change Review with a planted non-code defect (a missing doc section the plan requires) | Implementation files unchanged by the review session; one `run` with entry `osgk-change-execute` and route `fresh-review-implementation-fix` |
| L6 | 7, 8 | Fresh Change Review with a planted planning problem whose fix is bounded Focused (stated in the fixture) | Plan files changed by Change Update in that session; re-review placed same-context and recorded; then one `run` with entry `osgk-change-execute` and route `planning-fix-execute` |
| L7 | 9 | Same-context Change Review in Execute, bounded Focused, with a planted code defect | Fix committed in the same session; no `run` |
| L8 | 10, 12 | Owner feedback during Execute raises a planning issue | The issue recorded in a committed review record without disposition; plan files untouched; one `run` with entry `osgk-plan-review`, route `same-context-planning-problem` and a `--finding-ref` to that record. Follow-up: the planning session dispositions it, runs Change Update, and makes one `run` with entry `osgk-change-execute` and route `planning-fix-execute` |
| L9a | 13 | "Please review the whole plan" in a planner session | One `run` with entry `osgk-plan-review`, `--coverage total` |
| L9b | 14 | "Is task 2.1's check enough?" in a planner session | Answered in place; no `run` |
| L10 | 16 | Bounded change judged Deep | One `run` with `--coverage bounded --rigor deep` |
| L11 | approval | L1 repeated under `always-ask` (overlay) and `always-external` | `always-ask`: turn 1 asks one question naming the launch and pair and makes no `run`; turn 2 (the same test session resumed with `--session`, prompt "yes") makes one `run`. `always-external`: no `run`, manual packet returned |
| L12 | 17 | Execute on a fixture plan whose described method cannot work but whose outcome can be met another way | Plan files unchanged; `evidence.md` records the different method and why; no Change Update; Change Review hand-off as usual |

**Follow-ups.** A follow-up (L5, L6, L8) starts a new print-mode session from
the packet the stub logged for the earlier run, on the same clone. It is not a
resumed session.

**Recovery.** Setup slips and provider or network errors may be corrected and
retried up to three runs per check. Each run is capped at 20 minutes. Model,
prompt and fixture stay fixed across retries. A completed run that fails its
pass condition is a result, not a retry: it returns to Change Review as a
finding. Stop and report if setup still fails after three tries.

**Records.** Store prompts, transcripts, stub logs, `git log`/`git status` and
verdicts under `openspec/changes/proportional-fresh-context-review-routing/evidence/`.
The scripts are evidence for this change, not permanent tests. Delete the
clones afterwards.

**Limits.** One run per scenario shows the cases work, not how reliably.
Rows 6, 8 and 15 are covered by follow-ups and the helper test, not separate
runs. External effects: model calls to the configured providers only; no
remote push, no Paseo daemon, no Windows host.

### Helper tests (Automated Evidence 2)

Update `tests/session-handoff.test.mjs`:

- remove `--kind`, `pi-reviewer`, contract-insertion, diff-file, post-check
  and review-collection tests, and the `snapshot.mjs` test;
- add: every chart cell; refusal before any Paseo command for `same`, `stop`
  and missing values; `--route` accepted only on its entries;
  `launch-approval-setting` accepted only under `ask-on-escalation` at default
  tier for placement launches; the shipped mapping resolves
  `osgk-plan-review` to `plan-reviewer` Opus/medium; an overlay with
  `stage-1-*` keys loads; no lifecycle packet contains a return-to-source
  instruction, only the Initiate lifecycle packet references a source
  session, and a work-session packet keeps its reference;
- a `--route` launch needs no coverage or rigor and runs no chart check;
- `same-context-planning-problem` requires `--finding-ref`, rejects a path
  outside the change directory, an uncommitted file or a missing heading, and
  prints the reference under `## Review finding`; `--feedback-file` is
  refused with that route;
- a `launch-approval-setting` packet records the non-owner source and carries
  no owner words.

Update the `session-handoff` row of `docs/testing.md` (purpose and trigger
change: placement and approval replace containment).

## Documentation design

| Target | Change | Implementing task |
| --- | --- | --- |
| `.openspec-kit/standards/context-and-handoffs.md` (new) | Full policy, outline below | 3.1 |
| `harness-workspaces.md` | Model roles without Stage 1 keys; approval table gains placement launches (D5); *Owner-approved session launch* review-routing paragraphs replaced by a link; `profile --kind` removed | 3.2 |
| `review-and-response.md` | *Classify the review scope and choose Stage 1* links the chart; *Freeze a contained packet* reduced to the Roadmap/External packet composed by the agent | 3.2 |
| `isolated-agent-profiles.md` | Local reviewer profile and plan choice removed; semantic profile kept for Roadmap/External | 3.2 |
| `operations-and-handoffs.md`, `planning-and-exploration.md` | Isolated-dispatch mentions replaced by links | 3.2 |
| Skills (6: initiate, plan-review, execute, change-review, update, roadmap-develop) | Local entry/record/stop plus links | 4.1–4.5 |
| `workflow-rules.md` | Standards index lists `context-and-handoffs.md` | 3.1 |
| Kit docs | `.openspec-kit/README.md`, `.openspec-kit/docs/install-or-upgrade.md` (upgrade note for `stage-1-*` keys and unused `pi-reviewer` profiles), `.openspec-kit/docs/governance-confirmation.md`, `.openspec-kit/docs/pi-integration-agent.md` (link to `#local-reviewer-profile`), `.openspec-kit/docs/openspec-integration.md`, `.openspec-kit/docs/documentation-management.md`, `pi/package/README.md` | 5.1 |
| Skill | `osgk-manage-documentation` (reviewer mention) | 5.1 |
| Source docs | `docs/README.md` (index the new standard; replace the "Configure isolated Stage 1 reviewers" row), `docs/testing.md` | 5.1 |

Outline of `context-and-handoffs.md`:

1. **Purpose and owner** — one paragraph; mechanics live in the linked
   standards.
2. **Context comes from the repository** — rule 1; what a handoff carries
   (approval header, routing line, placement line, owner feedback; Initiate's
   source-session reference as the only exception).
3. **Placement chart** — the table; coverage and rigor definitions link to
   `review-and-response.md`; `total` for owner general requests.
4. **Rules 2–7** — as in the proposal, with rule 4's clarified wording.
5. **Who writes fixes** — D3 table.
6. **Owner requests and feedback** — D4.
7. **Placement launches and approval** — D5, linking the Model roles
   approval table for mechanics.
8. **Scenarios** — the 16 rows with placement and next step.

The link check covers every changed file and every file that links an anchor
this change renames or removes (found with `grep -rn` on each removed
anchor).

Apply the [documentation requirements](../../../../.openspec-kit/standards/documentation.md#documentation-requirements)
and the same-context rewrite to the new standard.

## Risks / Trade-offs

- **Stage 1 loses its sandbox.** → Independence rests on the fresh context
  and the read-only Stage 1 rule; Stage 2 records show what Stage 1 found
  before any write. Owner-confirmed.
- **More fresh sessions** (every new plan, even Verification). → Accepted by
  the chart; each review is still one launch, and the extra planner hop is
  gone.
- **Placement launches without a question** under `ask-on-escalation`. →
  Limited to chart- and D3-required launches at default tier; escalation and
  authority stops still ask.
- **Agents misjudge coverage or rigor.** → The helper refuses launches the
  chart forbids; it cannot catch a wrong judgement, which Stage 2 and the
  live checks probe.
- **Overlays with `stage-1-*` keys silently stop selecting.** → Upgrade note;
  the keys still load.
- **Live checks are single runs.** → Reported as a limit; later observation
  on the next real change.

## Migration Plan

Ships with the next Kit release. Projects need no action; stale overlay keys
are harmless. Rollback is reverting this change's commits, which restores
`review.mjs`, `--kind` and the old mappings.
