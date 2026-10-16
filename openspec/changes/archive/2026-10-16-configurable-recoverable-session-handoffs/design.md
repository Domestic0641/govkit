## Context

The session-handoff helper (`.openspec-kit/bin/session-handoff.mjs`, library
`.openspec-kit/lib/session-handoff/`) launches lifecycle sessions
(`paseo.mjs` › `startLifecycle`) and local isolated Stage 1 reviewers
(`review.mjs` › `startReview`). Today:

- both refuse without an owner-named pair (`model-choice-required`,
  `local-choice-and-pair-required`);
- `startLifecycle` passes `--title options.title ?? approval.handoff`, so long
  handoff text becomes the title;
- both map any `paseo run` exception to `start-unproved-no-retry` and never
  consult the session list;
- `startReview` checks the observed provider/model/thinking after start;
  `startLifecycle` checks only the cwd.

Host facts observed on this Linux host while planning (Paseo CLI, 2026-10-16):

- `paseo provider models <provider> --json` returns `[{ id, model,
  thinkingOptionIds, ... }]`, for example `claude-bridge/claude-opus-5-5`
  with `low…max`, `openai-codex/gpt-5.6-sol`, `openai-codex/gpt-6-astra`
  (no `off`), `claude-bridge/claude-fable-5-1`.
- `paseo inspect <id> --json` returns `Provider`, `Model`, `Thinking`, `Cwd`,
  `Name`, `ParentAgentId`, `Archived`.
- `paseo run --cwd <path>` was ignored when launched from inside a Paseo
  agent: the session took the caller's workspace. `--workspace <id>` placed
  it correctly. The helpers already pass `--workspace`.
- `paseo ls --json` lists agents with `id`, `name`, `provider`, `thinking`,
  `cwd`; archived agents need the include-archived flag (Execute confirms the
  exact flag from `paseo ls --help`).
- `.openspec-kit/lib/agent-action-runtime/yaml.mjs` exports
  `parseReadableYaml`, a strict subset reader (maps, lists, scalars, inline
  JSON lists) that refuses anchors, odd indents and duplicate keys.

## Goals / Non-Goals

**Goals:** the confirmed outcome in `proposal.md` › What Changes, items 1–6.

**Non-goals:** any launch path beyond proposal item 8;
Windows support; automatic difficulty detection; per-user or per-machine config
outside the repository; settings inside `openspec/config.yaml`; a persistent
attempt registry or any scheduler.

## Decisions

### D1. Two profile files, one fixed merge

- **Kit default:** `.openspec-kit/config/model-roles.yaml`. It is managed
  payload (already inside `.openspec-kit/`), so upgrades replace it and the
  owner edits it once in the Kit source.
- **Project overlay:** `.osgk/model-roles.yaml`, optional and project-owned.
  `.osgk/` is outside `.openspec-kit/distribution.txt`, so the updater never
  touches it. This change creates no overlay file.
- **Merge:** start from the Kit default; an overlay `launch-approval`
  replaces the default's; for every `roles.<role>` in the overlay, replace `workflows` if given and replace each tier the overlay
  names. Nothing deeper merges.
  An overlay role absent from the default is added and needs only `default`.
  A Kit upgrade that maps a workflow an overlay role also lists makes the
  merged file malformed; every launch then asks (safe fallback, documented).
- **Why not one file:** the owner uses one config across projects (source
  session cc0d9b9); a project-only file would have to be copied everywhere.

### D2. File format

Reuse `parseReadableYaml`; no new dependency. Block maps and lists only (the reader parses inline `{}`/`[]` only as JSON). This exact text was parsed by the reader during planning:

```yaml
# OSGK agent profiles. Model names are examples: the helper checks them
# against `paseo provider models <provider>` at launch.
version: 1
launch-approval: always-ask
roles:
  planner:
    workflows:
      - osgk-change-initiate
      - osgk-plan-review
      - osgk-change-review
      - stage-1-review
    default:
      model: claude-bridge/claude-opus-5-5
      thinking: low
    first-line:
      model: claude-bridge/claude-opus-5-5
      thinking: medium
    # extraordinary: owner names the pair at escalation, for example
    # claude-bridge/claude-fable-5-1 low or openai-codex/gpt-6-astra low.
  worker:
    workflows:
      - osgk-change-execute
      - osgk-change-complete
    default:
      model: openai-codex/gpt-5.6-sol
      thinking: low
    first-line:
      model: claude-bridge/claude-opus-5-5
      thinking: low
    extraordinary:
      role: planner
```

- `launch-approval` is one of `always-ask`, `ask-on-escalation`,
  `always-external`; missing or unknown (including `never-ask`, deferred to
  roadmap item 2) means `always-ask`. It applies to
  lifecycle and review launches alike.
- A tier value is a pair map or `role: <name>`; an absent non-default tier
  means the owner names the pair when escalating (the planner's
  extraordinary choice between Fable and Astra stays with the owner). A role
  reference to an absent tier means the same, so the worker's
  `extraordinary: { role: planner }` asks the owner for the pair. A role reference resolves to the named role's same tier;
  references are followed with a visited set, and a cycle or unknown role
  makes that tier unusable.
- `workflows` holds lifecycle entry names plus the reserved name
  `stage-1-review`, which the planner covers. There is no separate reviewer
  role; an escalated review posture of the planner is deferred to the future
  escalation change. A workflow listed by two roles is malformed, so an
  overlay that gives isolated review its own role must also replace the
  planner's `workflows`. Work
  launches (`--work`) have no entry and are never mapped; they keep asking.
- **Malformed** (parse error, unknown tier key, pair without both `model` and
  `thinking`, `version` other than 1) makes the merged file unusable; the
  helper reports `profile-invalid:<reason>` alongside `model-choice-required`.
- Exact model IDs only; no alias resolution. Task 1.2 confirms each against the
  live inventory; an absent ID is reported to the owner, not replaced.

### D3. Selection module and CLI surface

New `.openspec-kit/lib/session-handoff/profiles.mjs`:

- `loadProfiles({ root, readFile })` → `{ usable, roles, launchApproval,
  source, reason }`.
- `selectPair({ profiles, workflow, tier = 'default', ownerPair })` →
  `{ status: 'selected' | 'owner-pair-required' | 'unusable' | 'external',
  role, tier, pair, source: 'owner-named' | 'model-role' }`.

**Route precedence:** an explicit owner, controlling-plan or Direction
choice (owner-named pair or `external`) wins; only when nobody chose does
the setting decide.

| `launch-approval` | default tier | tier above default |
| --- | --- | --- |
| `always-ask` | needs `--approval-source launch-statement-yes` with the owner's yes in `--owner-words`; original request words alone → `launch-confirmation-required` | needs `--escalation-approval` (which also confirms the launch) else `escalation-approval-required` |
| `ask-on-escalation` | launches | needs `--escalation-approval` |
| `always-external` | `fallback` / `always-external` with the manual or External Advisory packet | same |

Owner-named pairs skip the table: naming the pair is the approval and the
route choice. Under `always-ask` an owner session request or Initiate
approval without a pair still needs the owner's yes. Escalation is the
agent's situational recommendation and always needs owner approval;
automatic criteria and `never-ask` belong to roadmap item 2.

CLI changes in `session-handoff.mjs`:

- `--model`/`--thinking` stay optional; both given means `owner-named`.
- New `--tier first-line|extraordinary` and `--escalation-approval <words>`.
  The owner's yes for a role pair uses the existing `--approval-source`
  (value `launch-statement-yes`) and `--owner-words`; the review CLI gains
  the same two fields for role-selected reviews.
- New read-only operation `profile --entry <e> | --kind plan|change`: the
  CLI routes the `profile` operation before implementation selection to
  `profiles.mjs`, which reads only `paseo provider ls/models` (read-only
  Paseo inventory access, never a session); `index.mjs` adds `profile` to
  `OPERATIONS` and exempts it from `paseo-start-only`. It prints the
  setting, resolved role, each tier's pair with exact inventory validation
  and the valid model IDs; starts, sends and changes nothing. The source
  session uses it to compose the statement ("I will launch a local Plan
  Review with `claude-bridge/claude-opus-5-5` low, planner default tier,
  because …; yes?").
- Results add `selection: { role, tier, source, pair, setting, approval }`;
  the packet header records selection source, role and tier.
- No shipped no-send flag: AE9 uses a test-only injected option
  (`deps.withholdPacket`) reachable only from the evidence script, returning
  `launched` / `packet-withheld` without detaching.

**Reviewer route.** Precedence: controlling plan → current Direction →
planner role (`stage-1-review`) under the setting → the local-or-external question. Under
`always-ask` the statement offers external as the alternative. Reviewer
escalation is the agent's situational recommendation and needs approval.

### D4. Shared launch module

New `.openspec-kit/lib/session-handoff/launch.mjs`, used by `startLifecycle`
and `startReview`:

1. **Validate:** `paseo provider ls --json` and `paseo provider models
   <provider> --json` once; exact ID only, else `model-unavailable` with the
   valid IDs; thinking in `thinkingOptionIds`, else `thinking-unsupported`.
2. **Title:** `OSGK <label> <change> [<marker>]`, marker eight hex characters
   from `crypto.randomBytes`; truncate `<change>` to fit the lower of 200 and
   the limit observed in Task 1.2. Never `--handoff`.
3. **Start:** `paseo run --background --json --workspace <id> --title <title>
   --provider <p> --model <m> --thinking <t> <HOLD>`.
4. **On any start exception or unparseable output → reconcile:** list agents
   including archived (flag from Task 1.2); match canonical `cwd` and the
   marker in the verified title field. Several candidates →
   `launch-duplicate-observed`; list failure → `launch-outcome-unknown`;
   none → classify. For exactly one candidate, `paseo inspect <id> --json`
   must establish explicit `Archived: false` and exact `Provider`, `Model`,
   `Thinking`, canonical `Cwd`. Only then adopt this attempt's session.
   Missing/unparseable fields, inspect failure, archived state or mismatch →
   `launch-outcome-unknown`, no retry or packet. Do not assume a listing model
   field. Step 7 uses this same identity predicate, also for successful starts.
5. **Classify only proved pre-creation rejection.** Use the source-qualified
   signature below, not a case-insensitive `title` search. A timeout,
   transport error, unparseable output, malformed/unknown signature, or an
   empty list without that proof → `ambiguous` with the marker and no retry.
   An unavailable model/thinking stops without substitution. No other
   correction class ships without Change Update.
   - After no candidate is found, require the JSON error envelope's code
     `AGENT_CREATE_FAILED` and message prefix `Failed to create agent: `.
     Parse the remaining message as a JSON array containing exactly one issue:
     `origin: "string"`, `code: "too_big"`, `maximum: 200`, `inclusive: true`,
     `path: ["config", "title"]`, and
     `message: "Too big: expected string to have <=200 characters"`.
     Object key order and JSON whitespace do not matter; no extra issues or
     unknown issue/envelope fields are accepted (optional `details` may be
     absent). The recorded submitted title's trimmed JS string length must
     exceed 200. Require a normal nonzero CLI exit, not a process timeout,
     signal, transport failure or missing output.
   - This signature is qualified only for the installed 0.11.2 CLI/client/
     protocol source described below. A changed source/limit or error shape
     fails closed; Task 1.2 reports it for Stage 2, not reinterpretation in
     Execute. Unknown host evidence cannot enable a retry.
   - Only this signature establishes that title validation prevented the
     creation request from being sent. Shorten only the change component to
     at most 40 characters and keep the marker; require the result to be
     strictly shorter, within the verified cap, and otherwise unchanged.
     If it cannot fit, stop. Retry at most once.
   - The current builder already caps titles at 200, so this rejection is
     unreachable on a conforming current start. Use a synthetic over-limit
     request fixture to check the classifier/conditional recovery branch;
     do not provoke a real rejection or claim a live successful retry.
6. **Limit:** at most two start attempts (the original and one title retry).
7. **Observed identity:** `paseo inspect` cwd, `Provider`, `Model`,
   `Thinking` must equal the validated request; else `observed-pair-mismatch`
   and no packet. Lifecycle sessions detach as today; review keeps its
   finish/post-check path.
8. **Attempt record** in the result: `attempts: [{ n, title, args (no packet),
   error, classification, correction, adoptedSessionId }]`. Nothing persists.

No correction changes provider, model, thinking, workspace, packet, entry or
approval. Packet send is never retried.

#### Source qualification for the title-rejection signature

Read-only inspection on 2026-10-16 of installed `@getpaseo/cli`, client and
protocol 0.11.2 established the following relative to the CLI package root:

- `node_modules/@getpaseo/protocol/dist/agent-title-limits.js` sets
  `MAX_EXPLICIT_AGENT_TITLE_CHARS = 200`; `dist/messages.js` in that same
  protocol package applies it to trimmed `config.title` for both request types.
- `node_modules/@getpaseo/client/dist/daemon-client.js` ›
  `sendCorrelatedSessionRequest` parses `SessionInboundMessageSchema` before
  `sendCorrelatedRequest`; `createLegacyAgent` likewise parses before
  `sendRequest`. `creation/index.js` routes modern and legacy creation to
  these respective paths. Thus a title rejected by that local parse is
  never submitted for creation.
- `dist/commands/agent/run.js` › `runRunCommand` wraps the resulting error
  without a `code` as `AGENT_CREATE_FAILED` with prefix
  `Failed to create agent: `. `dist/output/render.js` preserves that code and
  message in the JSON error envelope.
- A pure local invocation of `SessionInboundMessageSchema.parse` with a
  201-character title produced exactly the single issue in step 5 for both
  `agent.create.request` and `create_agent_request`; the error had no `code`.
  This made no daemon connection, CLI run or session. The outer envelope is
  source-derived, not an observed failed `paseo run`.
- Source SHA-256: run command
  `5c5bf03f8e3348fe5087c6d0c7802413819c5376012b857a58d2c73d13cccd3f`;
  client daemon-client
  `d6a512d871b8ba3f8f8334404bd4eedf75ccb6de4cef5bd84d96fcb9b3b144fd`;
  protocol messages
  `6052ab239118618f71235728af0c1d66524a68ade36133bab7f6e9480ca3b2cf`;
  title constant
  `0dbfbc541eb452fa117a1cf70c66d2011b35f92cc232763fea5ee6b5d7e0fed8`.

Task 1.2 must reconfirm the relevant source and cap before implementation;
a mismatch returns to Review. Source proof justifies only this bounded
classifier, not arbitrary remote validation errors or proof of a live retry.

### D5. Rules and documentation

- **`.osgk/` note:** *Model roles* states that only `.osgk/model-roles.yaml`
  is read from `.osgk/`; it is committed project configuration and carries
  no frame or session authority (the retired `governed-frame.yaml` stays
  historical, not input).
- **Canonical owner:** a new *Model roles* section in
  `.openspec-kit/standards/harness-workspaces.md`, before *Owner-approved
  session launch*, owns files, merge, tiers, `launch-approval` values and the
  gate table, escalation approval, reviewer route and the no-usable-role fallback. Other
  surfaces link to it; the YAML comments only summarise and link.
- *Owner-approved session launch*: step 1 replaces "Reuse that approval
  without another confirmation" with a link to *Model roles* for the
  `always-ask` yes and names the setting as a review approval source; step 3 links to *Model roles* and keeps
  the question for unmapped workflows and work launches; steps 5–6 and the
  closing paragraph replace "no automatic retries" with D4's bounded
  recovery and add the observed-identity check; the lifecycle command block
  shows the optional and new flags; the closing "On Paseo only `start`
  exists" paragraph adds the read-only `profile` operation. *Work transitions inside a stage* keeps
  `--model/--thinking` required and its asking rule.
- `isolated-agent-profiles.md` › *Select an isolated lifecycle reviewer*:
  replace "This standard is the sole model-selection authority … second model
  ladder" with "Model selection for the local reviewer follows this precedence
  and the *Model roles* section; no other workflow or file defines a ladder";
  replace "Do not infer a choice from … defaults" with "provider defaults";
  add the planner-role step 3 and the escalation judgment; the question
  becomes step 4. Also: the opening "The owner chooses … the model and
  reasoning pair" sentence names the planner role as an owner-configured
  source; *Optional complete-plan choice* "Missing means ask later" becomes
  "Missing means the planner role under the setting, else ask"; *Validate
  and record runtime truth* adds `model-role` with role and tier as a
  selection source.
- `review-and-response.md` › *Freeze a contained packet*: optional
  `--model/--thinking`, `--owner-words`, `--tier` and
  `--escalation-approval` in the command example, and a link to *Model
  roles*.
- Lifecycle skills: `osgk-plan-review` step 8 (a missing plan choice means the planner role under the setting) and a link-only adjustment to the "owner-selected local/external route" text in step 4 of `osgk-plan-review` and `osgk-change-review`; `osgk-change-initiate` continuation text links to the `always-ask` confirmation.

- **Streamlining `harness-workspaces.md`** (Change Review correction): no
  rule is removed or changed in meaning. Add a short owner-facing summary
  at the top; split *One project, one change workspace* under subheadings
  and present the branch-state cases as one table; replace launch-step text
  that restates *Model roles* or *Bounded launch recovery* with links; list
  the Model-roles merge and validation rules; tighten wording.
  *Model roles* also states that roles choose only the model and reasoning;
  whether a review is isolated, and its fresh `pi-reviewer` session with a
  frozen packet, are set by the review rules (owner-requested
  clarification, no rule change). Every heading
  linked from elsewhere in the repository keeps its anchor. Proof is a
  rule-by-rule old-to-new map in `evidence.md` (AE11).
- **Fresh-session entries** (Change Review corrections, proposal item 8,
  Feedback Items 3 and 4). Sessions follow consequences, not phases: plan
  meaning lives in a planner session, delivery in an executor session, and a
  session changes only when the context must change.
  *Owner-approved session launch* lists the entries that get a fresh-session
  offer: Change Initiate; Plan Review from Execute (plan-changing feedback);
  Change Execute; Change Complete from Change Review. It also states:
  - Plan Review after Initiate or Change Update continues in the producing
    session. Only Stage 1 leaves, when Plan Review Preflight selects isolation.
  - Change Review after Execute starts in the Execute session. Preflight stays
    review-owned and runs there. When it keeps Stage 1 in context, Stage 1,
    Stage 2 and delivery-only fixes stay in that session, as same-context
    remediation does today.
  - A fresh planner session continues the Change Review only when Preflight
    selects isolated Stage 1 (the planner presides over Stage 2 and dispatches
    the contained reviewer) or when Stage 2 finds a planning consequence (the
    planner presides over Stage 2, runs Update and Plan Review, then offers a
    fresh Execute session). The Execute session checkpoints the review records
    durably first; the planner continues the automatic review with the
    recorded Preflight provenance and coverage, so isolation is not lost by
    counting the launch as human entry.
  - Change Update and the Plan Review after it stay in the session whose Stage
    2 confirmed the correction.
  `paseo.mjs` removes `osgk-change-update` from its lifecycle entries, so the
  helper refuses it with `lifecycle-entry-unknown` and the manual handoff.
  `osgk-change-review`'s acceptance handoff offers the Change Complete launch
  through the helper; its Preflight and Stage 2 routing carry the move to a
  planner session; `osgk-change-update`'s workspace-transfer text returns the
  manual handoff instead of a launch.
- **Governed transitions are not control returns** (Feedback Item 4). The
  automatic-handoff paragraph in `workflow-rules.md` and its one-line summary
  in the agents-block template separate "don't stop" from "stay in this
  session". The rule was written before sessions could be launched, so "same
  turn" stood in for "don't stop"; its purposes (no stop at a checkpoint, and
  the mutation owner never choosing its review depth) are kept. Continuing may
  move to a fresh session through the helper. Asking for a launch yes that
  `launch-approval` requires is part of the transition: ask only that, and do
  not treat it as the end of the work. A declined or unavailable launch
  returns the manual handoff. The template is edited and `AGENTS.md` and the
  agent-action catalog are regenerated with
  `.openspec-kit/bin/generate-agent-action-catalog.mjs`, never hand-edited.
- **First-review isolation is deferred** (owner decision, Feedback Item 4).
  Isolating the first Plan Review and first Change Review of every change
  changes review independence, not session routing. It goes to roadmap item 2;
  this change keeps today's Preflight thresholds.

### D6. Why the shared module is retained

Both helpers need identical validation, title, reconciliation and retry
behaviour; two copies would drift and double the tests. It adds no process,
state or service.

## Accepted-owner reconciliation

| Accepted owner | Result |
| --- | --- |
| `governed-work` › Launches use the Pi provider with owner-chosen models | Modified |
| `governed-work` › OSGK never chooses the model or reasoning level | Removed; replaced by model roles, `launch-approval` and the no-usable-role requirement |
| `governed-work` › One harness-neutral session-handoff helper performs launches; The Paseo implementation exposes only start | Modified (read-only `profile`) |
| `governed-work` › The session-handoff helper is not an orchestration framework | Modified (one title retry only) |
| `governed-work` › The Paseo implementation verifies placement before delivering a packet | Modified (observed pair) |
| `governed-work` › Paseo launches are Linux-local only and fall back to the manual handoff | Modified (fallback after allowed recovery) |
| `governed-work` › Launch approval comes from a named owner source | Modified (setting as a review approval source) |
| `governed-work` › The recorded approval is owner direction for one handoff only | Modified (selection recorded) |
| `governed-work` › A launched handoff ends with a short launch report; A launch packet only routes the session; Work transitions launch with owner-approved task text | Unchanged-compatible |
| `governed-review` › Review and launch start from one derived command | Modified (pair optional) |
| `governed-review` › Isolated Stage 1 asks local or external…; Only the owner selects reviewer configuration by precedence; The local reviewer runs one bounded session; An unavailable local reviewer routes to the external reviewer | Modified |
| `governed-review` › Reviewer records distinguish selection from actual configuration; Plan reviewer choices are validated and scoped to their plan | Unchanged-compatible |
| `plan-review` › Isolated plan review maps rigor to requested reasoning | Modified |
| `agent-action-runtime` › `.osgk/governed-frame.yaml` is not session input | Unchanged-compatible: only `.osgk/model-roles.yaml` is read; it carries no frame authority |
| `agent-action-runtime` › scenario "Reviewer choice after automatic handoff" | Unchanged-compatible |

## Risks / Trade-offs

- **CLI error texts change** → classification falls to `ambiguous`; worst case
  is today's behaviour.
- **Late-created session after reconciliation** → it carries the marker and
  never receives a packet; the result reports the marker, and the source
  session offers the owner to stop and archive it. No retry follows an
  uncertain start, so the helper never launches a duplicate.
- **Kit default IDs absent on another host** → validation refuses and the
  agent asks; never substitutes.
- **Overlay or upgrade maps one workflow twice** → merged file malformed;
  every launch asks (safe), and *Model roles* says so.

## Migration Plan

No data migration. Upgrading projects get the Kit default with
`always-ask`. `never-ask` is unknown in this release (treated as
`always-ask`); roadmap item 2 must introduce it as a new opt-in. A project changes the setting or models in
`.osgk/model-roles.yaml`, or removes a role's workflows (`workflows: []`) to
restore the plain question.

## Anticipated permissions and effects

- **Linux host, Task 1.2:** read-only `paseo provider ls/models`, `paseo ls`,
  `paseo inspect` and `--help`, plus deliberately invalid `paseo run`
  invocations designed to be rejected before creation, each followed by a
  `paseo ls` check; any session that appears is stopped and archived and the
  task stops.
- **Linux host, Task 4.4 (Automated Evidence 9):** one real `osgk-plan-review`
  launch into this workspace through the planner default tier with
  `--owner-words` through the evidence script's test-only packet-withholding
  option, so no packet is sent; then immediate `paseo stop` and `paseo
  archive` of that one session, and only then `git status`, `git log -1` and
  `paseo ls` recorded. Approval at
  Execute entry; if declined, AE9 is recorded as not run.
- No Windows host actions. No pushes beyond the repository publication policy.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` › new *Model roles* | Canonical owner as D5 first bullet |
| `.openspec-kit/standards/harness-workspaces.md` › *Owner-approved session launch* and *Work transitions inside a stage* | As D5 second bullet |
| `.openspec-kit/standards/isolated-agent-profiles.md` › *Select an isolated lifecycle reviewer* | As D5 third bullet |
| `.openspec-kit/standards/review-and-response.md` › *Freeze a contained packet* | As D5 fourth bullet |
| `.openspec-kit/standards/harness-workspaces.md` closing Paseo-operations paragraph | Adds the read-only `profile` operation |
| `.openspec-kit/config/model-roles.yaml` (new) | D2 text with short comments linking to *Model roles* |
| `.openspec-kit/docs/install-or-upgrade.md`, beside the managed-drift sentence | Two sentences: upgrades bring the Kit model-roles default with `always-ask`; change models or the setting in `.osgk/model-roles.yaml`, never the managed file |
| `.openspec-kit/standards/harness-workspaces.md` (whole) | Streamlined as D5 last bullet; stale "reviewer role" wording becomes "planner role" |
| `.openspec-kit/standards/isolated-agent-profiles.md`, `osgk-plan-review/SKILL.md` | "reviewer role" becomes "planner role" |
| `.agents/skills/osgk-plan-review/SKILL.md` step 4 and 8, `osgk-change-review/SKILL.md` step 4, `osgk-change-initiate/SKILL.md` continuation | As D5 lifecycle-skills bullet |
