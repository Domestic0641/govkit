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
- `paseo ls --json` lists agents with `id`, `name`, `provider`, `thinking`,
  `cwd`; archived agents need the include-archived flag (Execute confirms the
  exact flag from `paseo ls --help`).
- `.openspec-kit/lib/agent-action-runtime/yaml.mjs` exports
  `parseReadableYaml`, a strict subset reader (maps, lists, scalars, inline
  JSON lists) that refuses anchors, odd indents and duplicate keys.

## Goals / Non-Goals

**Goals:** the confirmed outcome in `proposal.md` › What Changes, items 1–6.

**Non-goals:** the Change Complete handoff offer and any other new launch path;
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
  names. Nothing deeper merges (a tier's alternatives list is replaced whole).
  An overlay role absent from the default is added.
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
    default:
      model: claude-bridge/claude-opus-5-5
      thinking: low
    first-line:
      model: claude-bridge/claude-opus-5-5
      thinking: medium
    extraordinary:
      - model: claude-bridge/claude-fable-5-1
        thinking: low
      - model: openai-codex/gpt-6-astra
        thinking: low
  worker:
    workflows:
      - osgk-change-execute
    default:
      model: openai-codex/gpt-5.6-sol
      thinking: low
    first-line:
      model: claude-bridge/claude-opus-5-5
      thinking: low
    extraordinary:
      role: planner
  reviewer:
    workflows:
      - stage-1-review
    default:
      role: planner
    first-line:
      role: planner
    extraordinary:
      role: planner
```

- `launch-approval` is one of `always-ask`, `ask-on-escalation`, `never-ask`,
  `always-external`; missing or unknown means `always-ask`. It applies to
  lifecycle and review launches alike.
- A tier value is a pair map, a list of pair maps (alternatives), or
  `role: <name>`. A role reference resolves to the named role's same tier;
  references are followed with a visited set, and a cycle or unknown role
  makes that tier unusable.
- `workflows` holds lifecycle entry names plus the reserved name
  `stage-1-review`. A workflow listed by two roles is malformed. Work
  launches (`--work`) have no entry and are never mapped; they keep asking.
- **Malformed** (parse error, unknown tier key, pair without both `model` and
  `thinking`, `version` other than 1) makes the merged file unusable; the
  helper reports `profile-invalid:<reason>` alongside `model-choice-required`.
- Exact model IDs avoid alias dependence. Task 1.2 confirms each against the
  live inventory; an absent ID is reported to the owner, not replaced.

### D3. Selection module and CLI surface

New `.openspec-kit/lib/session-handoff/profiles.mjs`:

- `loadProfiles({ root, readFile })` → `{ usable, roles, launchApproval,
  source, reason }`.
- `selectPair({ profiles, workflow, tier = 'default', ownerPair, choiceIndex })`
  → `{ status: 'selected' | 'needs-choice' | 'unusable' | 'external', role,
  tier, pair, alternatives, source: 'owner-named' | 'model-role' }`.

Gate applied by the helper before any Paseo command (owner-named pairs skip
it, because naming the pair is the approval):

| `launch-approval` | default tier | tier above default |
| --- | --- | --- |
| `always-ask` | needs `--confirm <owner words>` else `launch-confirmation-required` | needs `--escalation-approval` else `escalation-approval-required` |
| `ask-on-escalation` | launches | needs `--escalation-approval` |
| `never-ask` | launches | launches with `--trigger <cited record>` |
| `always-external` | `fallback` / `always-external` with the manual or External Advisory packet | same |

Owner-named pairs skip only the model and approval questions; `always-external` still routes externally. Under `always-ask` an owner session request or Initiate approval without a pair still needs `--confirm`. Trigger tiers: owner request names its tier; one return or Deep/Adversarial rigor → `first-line`; two returns → `extraordinary`; `never-ask` is the owner's standing delegation for those.

CLI changes in `session-handoff.mjs`:

- `--model`/`--thinking` stay optional; both given means `owner-named`.
- New `--tier first-line|extraordinary`, `--confirm`, `--escalation-approval`,
  `--trigger`, `--choice-index <n>`; alternatives without `--choice-index`
  return `needs-choice` with the options.
- New read-only operation `profile --entry <e> | --kind plan|change` prints the
  setting, resolved role, every tier's pairs and their inventory validation,
  with no session effects. The source session uses it to compose the
  statement ("I will launch a local Plan Review with
  `claude-bridge/claude-opus-5-5` low, planner default tier, because …; yes?").
- Results add `selection: { role, tier, source, pair, setting, approval }`;
  the packet header records selection source, role and tier.

**Reviewer route.** Precedence: controlling plan → current Direction →
reviewer role under the setting → the local-or-external question. Under
`always-ask` the statement offers external as the alternative. Reviewer
escalation is the agent's judgment, citing a written trigger.

**Escalation triggers.** Owner request; returns counted from this change's
`plan-review.md` and `change-review.md` rounds whose disposition returned the
change for correction; the latest round's recorded rigor (Deep or
Adversarial). The agent cites the round.

### D4. Shared launch module

New `.openspec-kit/lib/session-handoff/launch.mjs`, used by `startLifecycle`
and `startReview`:

1. **Validate:** `paseo provider ls --json` and `paseo provider models
   <provider> --json` once; exact ID, else alias, else `model-unavailable`;
   thinking in `thinkingOptionIds`, else `thinking-unsupported`.
2. **Alias:** lower-case; spaces, `.`, `_`, `-` as one separator; match each
   inventory `id`, its last segment and display `model`. One match → use and
   record `{ correction: 'alias', from, to }`; several → `model-ambiguous`.
3. **Title:** `OSGK <label> <change> [<marker>]`, marker eight hex characters
   from `crypto.randomBytes`; truncate `<change>` to fit the lower of 200 and
   the limit observed in Task 1.2. Never `--handoff`.
4. **Start:** `paseo run --background --json --workspace <id> --title <title>
   --provider <p> --model <m> --thinking <t> <HOLD>`.
5. **On any start exception or unparseable output → reconcile:** list agents
   including archived (flag from Task 1.2), match canonical `cwd` and the
   marker in the field Task 1.2 shows carries the title. One non-archived
   match whose provider, model and thinking also equal the request → adopt;
   an archived or otherwise mismatched match → `launch-outcome-unknown`; several
   → `launch-duplicate-observed`; list failure → `launch-outcome-unknown`;
   none → classify.
6. **Classify** from the recorded CLI error text (one table in `launch.mjs`):
   - confirmed rejection whose error text mentions the title (case-insensitive
     `title`, plus any exact text Task 1.2 records) → `title-shortened`
     (change truncated to 40). This class always ships, as a guard against a
     future limit change; no other correction class ships without a Change
     Update;
   - model or thinking rejection → stop `model-unavailable`, no other model;
   - anything else, including timeout → stop `ambiguous` with the marker; no
     retry.
7. **Limit:** three start attempts; stop on a repeated classification or when
   no correction remains.
8. **Observed identity:** `paseo inspect` cwd, `Provider`, `Model`,
   `Thinking` must equal the validated request; else `observed-pair-mismatch`
   and no packet. Lifecycle sessions detach as today; review keeps its
   finish/post-check path.
9. **Attempt record** in the result: `attempts: [{ n, title, args (no packet),
   error, classification, correction, adoptedSessionId }]`. Nothing persists.

Corrections never change provider, model (beyond alias), thinking,
workspace, packet, entry or approval. Packet send is never retried.

### D5. Rules and documentation

- **`.osgk/` note:** *Model roles* states that only `.osgk/model-roles.yaml`
  is read from `.osgk/`; it is committed project configuration and carries
  no frame or session authority (the retired `governed-frame.yaml` stays
  historical, not input).
- **Canonical owner:** a new *Model roles* section in
  `.openspec-kit/standards/harness-workspaces.md`, before *Owner-approved
  session launch*, owns files, merge, tiers, `launch-approval` values and the
  gate table, triggers, reviewer route and the no-usable-role fallback. Other
  surfaces link to it; the YAML comments only summarise and link.
- *Owner-approved session launch*: step 3 links to *Model roles* and keeps
  the question for unmapped workflows and work launches; steps 5–6 and the
  closing paragraph replace "no automatic retries" with D4's bounded
  recovery and add the observed-identity check; the lifecycle command block
  shows the optional and new flags. *Work transitions inside a stage* keeps
  `--model/--thinking` required and its asking rule.
- `isolated-agent-profiles.md` › *Select an isolated lifecycle reviewer*:
  replace "This standard is the sole model-selection authority … second model
  ladder" with "Model selection for the local reviewer follows this precedence
  and the *Model roles* section; no other workflow or file defines a ladder";
  replace "Do not infer a choice from … defaults" with "provider defaults";
  add the reviewer-role step 3 and the escalation judgment; the question
  becomes step 4.
- `review-and-response.md` › *Freeze a contained packet*: optional
  `--model/--thinking` and a link to *Model roles*.
- Lifecycle skills: `osgk-plan-review` step 8 (a missing plan choice means the reviewer role under the setting) and a link-only adjustment to the "owner-selected local/external route" text in step 4 of `osgk-plan-review` and `osgk-change-review`; `osgk-change-initiate` continuation text links to the `always-ask` confirmation.

### D6. Why the shared module is retained

Both helpers need identical validation, title, reconciliation and retry
behaviour; two copies would drift and double the tests. It adds no process,
state or service.

## Accepted-owner reconciliation

| Accepted owner | Result |
| --- | --- |
| `governed-work` › Launches use the Pi provider with owner-chosen models | Modified |
| `governed-work` › OSGK never chooses the model or reasoning level | Removed; replaced by model roles, `launch-approval` and the no-usable-role requirement |
| `governed-work` › The session-handoff helper is not an orchestration framework | Modified (bounded start retry only) |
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
- **`never-ask` escalates without a question** → only by explicit project
  choice, and only on a cited written trigger.

## Migration Plan

No data migration. Upgrading projects get the Kit default with
`always-ask`. A project changes the setting or models in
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
  `--confirm` and the test-only `--no-send` switch, so no packet is sent;
  then immediate `paseo stop` and `paseo archive` of that one session, with
  post-stop `git status`, `git log -1` and `paseo ls` recorded. Approval at
  Execute entry; if declined, AE9 is recorded as not run.
- No Windows host actions. No pushes beyond the repository publication policy.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` › new *Model roles* | Canonical owner as D5 first bullet |
| `.openspec-kit/standards/harness-workspaces.md` › *Owner-approved session launch* and *Work transitions inside a stage* | As D5 second bullet |
| `.openspec-kit/standards/isolated-agent-profiles.md` › *Select an isolated lifecycle reviewer* | As D5 third bullet |
| `.openspec-kit/standards/review-and-response.md` › *Freeze a contained packet* | As D5 fourth bullet |
| `.openspec-kit/config/model-roles.yaml` (new) | D2 text with short comments linking to *Model roles* |
| `.openspec-kit/docs/install-or-upgrade.md`, beside the managed-drift sentence | Two sentences: upgrades bring the Kit model-roles default with `always-ask`; change models or the setting in `.osgk/model-roles.yaml`, never the managed file |
| `.agents/skills/osgk-plan-review/SKILL.md` step 4 and 8, `osgk-change-review/SKILL.md` step 4, `osgk-change-initiate/SKILL.md` continuation | As D5 lifecycle-skills bullet |
