# Design

## Context

See `proposal.md` § Why for the five patterns. Four rules produce them:

- `osgk-change-execute` § Authority gate: "Plan text, a passed check or a
  confirmed frame is not a grant", so each Execute session asks again.
- `recovery.md` § Escalate anything else: "Stop … and ask the owner". Execute
  follows this literally and skips Plan Review.
- `osgk-plan-review` § Stage 2 and § Stop and return: corrections go to the
  owner, and "A stable plan still needs separately qualified Change Execute
  authority".
- `planning-and-exploration.md` § Structure delivery tasks: "During
  execution, ask the owner before using available remote access. Planning
  grants no permission."

Change `proportional-fresh-context-review-routing` (3b) also edits
`osgk-plan-review`, `harness-workspaces.md` and several of the same specs. It
is indefinitely deferred, so this change no longer waits for it (proposal §
Origin, decision 1 superseded).

## Goals / Non-Goals

**Goals:** a checkable plan-level grant; recovery under the existing recovery
standard in both Execute and Plan Review; one escalation route, Execute →
Plan Review Stage 2 → owner; Execute that starts on its own after stable Plan
Review; the confirmed model defaults.

**Non-Goals:** see `proposal.md` § Non-goals. Also, no new state file,
counter, registry or helper code. Cycle counts stay in the existing
`plan-review.md` round sections; Execute's attempts stay in `evidence.md`.

## Decisions

Each decision gives the text Execute applies. Wrapping, list numbering and
equivalent link paths may change. If `main` has moved or reworded a target
paragraph, apply the same meaning at the corresponding place and record the
mapping in `evidence.md`. A meaning conflict returns to Plan Review Stage 2.

### Decision 1: The effect envelope is part of the plan

**Where:** `.openspec-kit/standards/planning-and-exploration.md` § Structure
delivery tasks. Replace the paragraph beginning "List foreseeable external
effects" and ending "Planning grants no permission." with:

> Record an **effect envelope** in the design (`## Effect envelope`). It lists
> every effect delivery may need beyond editing, building, testing and
> recording inside the approved paths. For each entry give:
>
> - the host or environment, such as the VPS, an RDP host or a work laptop;
> - the kind of effect, such as local or remote tests, commands on a remote
>   host, environment setup (installing dependencies into the project's
>   environment, copying release files, creating staging folders), throwaway
>   test repositories or sessions, paid model calls, publication, or a named
>   production effect;
> - its targets and purpose;
> - its limits: run, spend and wall-clock budgets, and anything it must not
>   touch;
> - its recovery terms under the [recovery
>   standard](recovery.md#plan-recovery-permissively): what each run holds
>   fixed, its retry allowance and its time limit; and
> - its stop conditions.
>
> Describe entries by kind and bounds, not by single command, so that a
> reasonable correction or rerun stays inside them. Name production,
> destructive, private-data and permission-changing effects individually; a
> kind never covers them. When nothing beyond local delivery is needed, write
> "Local delivery only."
>
> The envelope covers model calls that delivery itself makes, such as
> experiments or throwaway test sessions. Lifecycle launches and reviews that
> the kit routes between workflows (session handoffs and isolated Stage 1
> reviews) are not envelope effects. The plan's confirmed launch authority and
> each review workflow's own reviewer selection govern them, and an envelope
> that excludes paid model calls does not stop them.
>
> For each task that runs on another host or environment, plan its
> **environment readiness**: what the host needs before the task can run
> (interpreter, dependencies, release files, staging folders, credentials or
> login) and a task that checks or prepares it inside the envelope. Put the
> check before the first task that depends on it, using the fastest faithful
> check.
>
> The owner approves the envelope when confirming the protected planning
> meaning. It is then Change Execute's grant (see [Protected-planning
> confirmation grants](#add-requirements-for-protected-planning-meaning)).
> Planning itself performs none of these effects.

**Where:** the same standard, § Add requirements for protected planning
meaning. Add after the bullet "the exact planning effects and proposed
lifecycle sequence.":

> - for Change Initiate and Change Update, the effect envelope or its change,
>   and whether Change Execute will start automatically after stable Plan
>   Review.

Replace the final paragraph of that section ("Preserve the exact explanation
… later unnamed phase authority.") with:

> Preserve the exact explanation, its confirmation source, and the authorized
> sequence in the workflow's existing roadmap review, proposal, or plan-review
> record and frozen scope packet. Protected-planning confirmation authorizes
> the stated planning writes. For Change Initiate, and for a Change Update the
> owner confirms, it also authorizes Change Execute of the resulting plan
> once Plan Review returns it stable, together with the plan's effect
> envelope, unless the owner withholds execution at confirmation (plan-only).
> Record which applies in the proposal or plan-review record. It grants no
> acceptance, completion, archive or later unnamed phase authority, and no
> effect outside the envelope.

**Where:** `.agents/skills/osgk-change-initiate/SKILL.md` § Confirm the
protected planning meaning. Replace "Planning confirmation grants no
implementation authority." and the last clause "and grant no execution
authority." with one sentence placed after "Genuine prerequisites and exact
planning-only exceptions still apply; perform no status, command or link
write.":

> Confirmation approves the effect envelope and Change Execute of the stable
> reviewed plan under the planning standard's [confirmation
> grant](../../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning);
> it starts nothing before Plan Review returns the plan stable.

**Alternative rejected:** keep asking at Execute entry, once, for one
consolidated envelope (current rule). Each new Execute session repeated the
question even after the owner approved "all of the production and remote
effects".

### Decision 2: Execute treats the envelope as its grant

**Where:** `.agents/skills/osgk-change-execute/SKILL.md` § Authority gate and
declaration. Replace the paragraph beginning "Before the first effect,
compare" and ending "is not a grant." with:

> Before the first effect, read the plan's effect envelope. The owner approved
> it when confirming the plan's protected meaning, or a later
> protected-meaning correction; it is Execute's grant. Perform every effect
> inside it, including its environment-readiness work and allowed retries,
> without asking. Local delivery inside the approved paths needs no entry. An
> effect outside the envelope (another host, kind, target, budget or limit, or
> a named effect the envelope does not list) is not granted: do not perform
> it, continue independent work, and escalate it under step 4. A plan without
> an envelope grants local delivery only. A passed check, a confirmed frame or
> plan prose outside the envelope is not a grant.

**Where:** the same skill, § Eligibility and inputs. Replace "Use for one
complete stable Plan-Reviewed plan under exact execution authority." with:

> Use for one complete stable Plan-Reviewed plan under exact execution
> authority: an owner invocation, or the plan's confirmed execution authority
> carried by Plan Review's automatic launch.

### Decision 3: Execute recovers, then escalates only to Plan Review

**Where:** `.agents/skills/osgk-change-execute/SKILL.md` § Procedure step 2,
the **Stopping cause** bullet. Replace it with:

> - **Stopping cause, for the affected tasks only:** a missing prerequisite
>   that no in-envelope readiness work can supply; an unclear task or design
>   issue that no approved source settles; work beyond what the spec and tasks
>   describe, or any narrowing, deferral or exception to specified behaviour;
>   a material plan contradiction; an effect outside the envelope; or an
>   external blocker that step 4's recovery could not clear. A missing
>   prerequisite that the envelope's readiness work covers is an ordinary
>   defect: prepare it and continue. Record the exact unmet condition in
>   `evidence.md`, continue tasks that do not depend on it, and escalate under
>   step 4 when no safe work remains.

Replace step 4 with:

> 4. When an attempt fails, apply the [recovery
>    standard](../../../../.openspec-kit/standards/recovery.md). Cheap, fast
>    local loops keep its progress and stop rules and have no numeric cap.
>    For a live, paid, external, shared or long run, or an envelope effect, you
>    may make up to 2 corrections against the same blocker, inside the
>    envelope and plan. A blocker is the condition stopping the result; a
>    failure that moves further, or a genuinely different blocker, starts a
>    new count. Each correction must be justified and bounded under that
>    standard: state the cause you now believe, the new approach and why it
>    should now succeed, and never repeat an approach already tried. A brief
>    host problem counts as a cause only when it is named and checked, such as
>    a busy remote slot confirmed free again. Confirm with the fastest faithful
>    check before any slow or live rerun. The 2 corrections are a ceiling, not
>    a quota: stop earlier when the recovery standard's stop rules apply or no
>    credible new approach exists, including when the cause is unknown.
>    Replacing a brittle test or fixture method is fine when the replacement
>    proves the same obligation; record it in `evidence.md`. Keep valid
>    earlier evidence and rerun only affected proof. For proof work, also apply
>    the testing standard's parent-relative reset.
>
>    When a correction does not move the problem forward, or you are unsure of
>    the diagnosis, reassess before another attempt. State the required
>    result, what the attempts established, and the simplest faithful in-scope
>    alternative. This is not independent review and launches no other agent.
>
>    A privacy, safety, containment or permission failure stops the affected
>    work at once, with no retry. Escalate it to Plan Review Stage 2 as below,
>    marked as a safety escalation, with the evidence. Plan Review may correct
>    it, find a safe workaround inside the plan, or decide it is not a safety
>    issue; only Plan Review returns it to the owner.
>
>    When recovery stops, or a fix would go outside the plan or its envelope,
>    escalate to Plan Review Stage 2, never to the owner. Record the
>    escalation in `evidence.md` (the blocker, each correction and its result,
>    the best explanation, the options and a recommendation), checkpoint
>    through Operations, and launch Plan Review in a fresh session through the
>    [session-handoff helper](../../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
>    with `--entry osgk-plan-review`, using the plan's confirmed execution
>    authority as the approval source. Do not ask the owner first. Continue
>    independent work before the handoff when any remains. If the launch
>    cannot start, or the project's `launch-approval` setting is
>    `always-ask`, return its complete manual packet or launch question; that
>    is the only owner-facing return Execute makes for an escalation.

**Where:** the same skill, § Stop and return. Replace the paragraph beginning
"Stop earlier only for one exact decision" with:

> Stop earlier only for a concrete safety, access, external-state or
> inseparable-overlap blocker, and escalate it to Plan Review Stage 2 under
> step 4. Execute never returns a decision to the owner directly; Plan Review
> decides whether the owner is needed. Emit the Governance footer only when
> the automatically entered Change Review later returns control, a launch
> falls back to its manual packet, or an earlier canonical stop applies.

**Where:** `.openspec-kit/standards/recovery.md` § Escalate anything else.
Replace "Stop before another attempt and ask the owner when" with:

> Stop before another attempt and escalate along the receiving workflow's
> route when

and add after the first paragraph:

> The route is the workflow's own. Change Execute escalates to Plan Review
> Stage 2. Plan Review escalates to the owner only when the fix would change
> protected plan meaning, including the effect envelope, or a true blocker
> remains after its correction cycles. Execute stops a privacy, permission,
> safety or containment failure at once and escalates it to Plan Review, which
> decides whether it goes to the owner. A workflow without
> its own route asks the owner.

**Where:** `.openspec-kit/standards/workflow-rules.md` § Recover
proportionately. Replace "Stop and escalate when" with "Stop and escalate
along the workflow's route (Execute to Plan Review, Plan Review to the owner)
when".

### Decision 4: Plan Review corrects within protected meaning and starts Execute

**Where:** `.agents/skills/osgk-plan-review/SKILL.md` § Stage 2. Add as the
first bullet after the same-context rewrite bullet:

> - An escalation from Change Execute enters here. Read its `evidence.md`
>   escalation and the plan records, add a round section to `plan-review.md`
>   naming the escalation, and disposition it like any Plan Review item.
>   Correct the plan yourself whenever protected meaning is preserved: task,
>   setup or environment-readiness steps, test method, ordering, and retry or
>   time limits inside the envelope, and a test method when the replacement
>   proves the same obligation. Route those corrections to Change Update
>   without asking the owner; the confirmed plan is the authority, so this
>   is not an owner-requested manual review. You have up to 2 correction
>   cycles per blocker. Read `plan-review.md` and every earlier escalation in
>   `evidence.md`, and record whether the blocker is genuinely new or a
>   recurrence of one already corrected; a recurrence continues that
>   blocker's count, a genuinely new blocker starts a new one. Each cycle
>   needs a stated cause and a new correction with a credible chance of
>   working, under the [recovery
>   standard](../../../../.openspec-kit/standards/recovery.md) and the
>   [convergence
>   limit](../../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review).
>   A blocker that returns after its second correction goes to the owner. Ask the owner only when the
>   fix would change protected meaning (outcome, requirements, specs,
>   boundaries, acceptance criteria or the effect envelope) or a true blocker
>   remains after the cycles, and show the evidence from every attempt.
>   For a safety escalation (privacy, safety, containment or permission),
>   first assess whether it is a real safety issue. When it is not, record
>   why and treat it as an ordinary blocker. When it is, correct or work
>   around it within protected meaning if a safe fix exists; otherwise
>   return it to the owner promptly with the evidence, without spending
>   correction cycles on it.

In the bullet beginning "A finding passed from Change Review enters here",
replace "After the following Plan Review, offer a fresh Change Execute
session." with "After the following Plan Review returns stable, start Change
Execute as in § Stop and return."

Replace the bullet beginning "For a feedback-derived protected-meaning
correction" with:

> - For a protected-meaning correction, return the confirmed correction, final
>   requirements/design/tasks, preserved meaning, roadmap,
>   evidence/acceptance, and execution consequences. The owner's
>   confirmation of the correction also confirms execution unless the owner
>   withholds it. Plan stability alone supplies no execution authority.

Add to Stage 1's checks, after the recovery-terms check ("…apply the
[experiment recovery rule]…"):

> Check the effect envelope against the [planning
> standard](../../../../.openspec-kit/standards/planning-and-exploration.md#structure-delivery-tasks):
> block an effect delivery needs that no entry covers, an entry described so
> narrowly that an ordinary rerun or setup fix falls outside it, a
> production, destructive, private-data or permission effect covered only by
> a kind, and a remote task without environment-readiness work before it. An
> envelope larger than the one the owner confirmed is a protected-meaning
> change.

Replace § Stop and return with:

> Return only a stable plan, one exact owner decision, or a concrete blocker
> remaining after the correction cycles. When the plan is stable and its
> confirmed execution authority covers it (proposal or plan-review record),
> launch Change Execute in a fresh session through the [session-handoff
> helper](../../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
> without another owner question, and end with its short launch report. A
> recorded plan-only choice, an unmet recorded dependency or a declined
> launch returns the stable plan to the owner. End with the Governance footer.

**Where:** `.openspec-kit/standards/harness-workspaces.md` § Owner-approved
session launch. In approval step 1, replace "Initiate's confirmed planning
meaning (including provisioning and continuation);" with:

> Initiate's confirmed planning meaning (including provisioning and
> continuation); the plan's confirmed execution authority, which covers
> Execute's escalation to Plan Review and Plan Review's start of Execute for
> that plan (record `--approval-source plan-confirmation` and the owner's
> confirmation words);

In the paragraphs describing routes, replace "then offers a fresh Change
Execute session" with "then starts a fresh Change Execute session under the
plan's confirmed execution authority"; replace "For plan-changing feedback
during Execute, offer a fresh planner session entering Plan Review" with "For
plan-changing feedback or an escalation during Execute, start a fresh planner
session entering Plan Review under the plan's confirmed execution
authority"; and in the Change Review paragraph replace "checkpoint the review
records and offer a fresh planner session" with "checkpoint the review records
and start a fresh planner session under the plan's confirmed execution
authority" and "then offers a fresh Change Execute session" with "then starts
a fresh Change Execute session". Add after that paragraph: "Under
`launch-approval: always-ask` each of these starts asks its launch question
instead." Leave "No fresh session is offered for isolation." unchanged.

### Decision 5: Default model roles stay unchanged

The shipped `.openspec-kit/config/model-roles.yaml` already maps
`stage-1-plan-review` to the plan-reviewer role (Opus 5.5 medium) and
Initiate, Plan Review, Change Review and `stage-1-change-review` to the
planner role (Opus 5.5 low), with Execute and Complete on the worker role
(GPT 6.1 sol low). That is the owner's round 1 choice. Plan Review's bounded
Stage 1 and Stage 2 stay in the planning session on that session's pair. No
configuration or test change is made. Raising reasoning for a second retry is
deferred.

### Decision 6: Specification deltas

| Capability | Delta | Accepted owners checked unchanged-compatible |
| --- | --- | --- |
| `change-execution` | MODIFIED: effect envelope at entry; authority and continuation. RENAMED and MODIFIED: corrections beyond the result escalate to Plan Review. ADDED: recovery per blocker; early stop; safety failures stop and escalate to Plan Review; readiness gaps as ordinary defects; escalation only to Plan Review; only the envelope grants | `Stalled methods are reassessed in the same context` (its skill text is kept); `Execution routes exceptional discoveries by their effect` and `Execution neither stretches tasks nor fragments new-authority requests` ("requests only the approval required", which is none inside protected meaning); `Execute imposes no Paseo health gate or agent orchestration` (escalation starts only through the session-handoff helper under the plan's confirmed approval) |
| `plan-review` | MODIFIED: cycle limit per blocker; execution permission; bounded Update authority. ADDED: justified cycles from review history; safety escalations assessed first; in-envelope mechanics preserve meaning; Execute escalation intake; envelope and readiness checks | `Plan Review challenges finite recovery plans`; `Plan Review Stage 2 dispositions possible plan changes from Change Review` (it already routes in-meaning corrections without an owner question) |
| `change-initiation` | MODIFIED: execution-approved boundary; anticipated effects and cross-host steps. ADDED: sensitive effects named and preapproved; lifecycle launches and reviews outside the envelope; environment readiness | `Execution permission and same-session continuation are recorded separately`: compatible, confirmation records both |
| `governed-work` | MODIFIED: fresh sessions at workflow entries (Plan Review from Execute and the resumed Execute start under confirmed execution authority; the configured launch policy is applied first, so an approved transition into Change Complete launches without another question under `ask-on-escalation`); Change Review's plan-change route starts the planner session | `launch-approval` setting and model-role mapping: unchanged |

`governed-review` and `change-review` are unchanged: review isolation,
reviewer-route choice and Change Review routing keep their current rules.

### Decision 7: Launches apply the configured policy first

Source: [findings.md](findings.md) Review Finding 4 and owner direction "ok
update plan + execute." An owner-approved lifecycle transition is both the
transition authority and the launch provenance. Under default-tier
`ask-on-escalation` the configured pair launches without another question.
`always-ask`, higher-tier escalation approval, `always-external`, missing or
invalid pairs and placement checks are unchanged. Unmapped work sessions and
direct `paseo run` launches keep their own task, pair and approval rules. No
helper or runtime change.

**Where:** `.agents/skills/osgk-change-review/SKILL.md`, the bullet beginning
"After Human Acceptance, offer the Change Complete launch". Replace it with:

> - After Human Acceptance, when the owner has approved Change Complete, start
>   it through
>   [Owner-approved session launch](../../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
>   with the worker role. That approval is the launch provenance; ask a
>   separate launch question only when the configured `launch-approval`
>   policy requires one. Acceptance alone does not approve completion.

**Where:** `.openspec-kit/standards/harness-workspaces.md` § Owner-approved
session launch. Replace "Offer a fresh session on entry into Change Initiate,
Plan Review from Execute for plan-changing feedback, Change Execute, and
Change Complete from Change Review." with:

> Apply the configured `launch-approval` policy in [Model
> roles](#model-roles) first. A fresh session is used on entry into Change
> Initiate, Plan Review from Execute for plan-changing feedback, Change
> Execute, and Change Complete from Change Review. When the owner has
> approved the transition into that workflow, a default-tier
> `ask-on-escalation` launch starts without a separate question; otherwise
> offer it.

In approval step 1, after "the review's local/external choice or configured
review role;" insert "the owner's approval of the transition into the
destination lifecycle workflow (for example, a direction to complete accepted
work; record `--approval-source` with that approval and its words);". Replace
"No or silence means manual handoff, no launch." with "When no source applies,
no or silence means manual handoff, no launch."

## Evidence design

**Automated Evidence 1** uses the existing suites through `./osgk-test` and
`./osgk-test --integration`, strict OpenSpec
validation and `git diff --check`. No new test file or apparatus.

**Automated Evidence 2** replays `support/discovery-control-returns.json`.
For each of the 173 entries, read the recorded workflow and reason, and assign:
pattern 1–5 or *other*; *removed* or *remains*; and the deciding rule
(decision number or unchanged rule). For entries where a retry is simulated,
state the cause, the new approach and why the recovery standard would allow
it. Save the table as `evidence/replay.md` with per-pattern counts. It is a
desk classification by one agent, with that limitation stated; no sessions are
launched, no model calls are paid, no remote host is used, and owner replies
are not read (the support data omits them), so entries whose outcome depended
on the reply are marked *undetermined*. Each entry also records whether an
`always-ask` setting would keep its launch question.

## Effect envelope

Local delivery only: editing, building, testing and recording inside this
repository's worktree. No remote host, delivery-made paid model call (kit
lifecycle launches and reviews are outside the envelope, per Decision 1),
publication beyond the
`balanced` policy's required checkpoints, or production effect.

## Risks / Trade-offs

- **An envelope written too broadly grants more than the owner meant.** →
  Production, destructive, private-data and permission effects must be named
  individually; Plan Review blocks kind-only coverage of them; the owner sees
  the envelope at confirmation.
- **Escalation delays owner notice of an incident.** → Execute stops the
  affected work at once, and Plan Review assesses a safety escalation before
  any correction cycle and returns a real, unfixable one to the owner
  promptly (owner decision at Plan Review round 4, replacing D-D).
- **The same blocker loops between Execute and Plan Review.** → Plan Review
  counts cycles per blocker from the recorded history; a recurrence after its
  second correction goes to the owner.
- **Agents count retries as a quota.** → The text says "ceiling, not a
  quota", links the recovery standard's stop rules, and Plan Review checks
  each escalation's attempt record.
- **3b resumes later.** → That change then reconciles with this one's
  edits to the shared files.
- **Model IDs drift.** → The helper validates pairs against the live
  inventory at launch, as today.
- **The replay is a judgment.** → It records its deciding rule per entry so
  the owner can check it at acceptance.

## Migration Plan

Plans approved before delivery have no envelope and grant local delivery
only; any other effect they need escalates to Plan Review, which proposes an
envelope to the owner. Model-role configuration and project overlays are
unchanged.

## Documentation Plan

- `.openspec-kit/standards/planning-and-exploration.md`: Decision 1.
- `.openspec-kit/standards/recovery.md`, `.openspec-kit/standards/workflow-rules.md`: Decision 3.
- `.openspec-kit/standards/harness-workspaces.md`: Decision 4.
- `.agents/skills/osgk-change-initiate/SKILL.md`: Decision 1.
- `.agents/skills/osgk-change-execute/SKILL.md`: Decisions 2 and 3.
- `.agents/skills/osgk-plan-review/SKILL.md`: Decision 4.
- `.agents/skills/osgk-change-review/SKILL.md`, `.openspec-kit/standards/harness-workspaces.md`: Decision 7.
- No README or user-guide change: the standards are the documentation for
  agents, and the owner-facing behaviour is visible at plan confirmation.
