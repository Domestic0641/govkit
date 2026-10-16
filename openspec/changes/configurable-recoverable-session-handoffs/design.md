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

- **Kit default:** `.openspec-kit/config/agent-profiles.yaml`. It is managed
  payload (already inside `.openspec-kit/`), so upgrades replace it and the
  owner edits it once in the Kit source.
- **Project overlay:** `.osgk/agent-profiles.yaml`, optional and project-owned.
  `.osgk/` is outside `.openspec-kit/distribution.txt`, so the updater never
  touches it. This change creates no overlay file.
- **Merge:** start from the Kit default; for every `roles.<role>` in the
  overlay, replace `workflows` if given and replace each tier the overlay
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

- A tier value is a pair object, a list of pair objects (alternatives), or
  `{ role: <name> }`. A role reference resolves to the named role's same tier;
  references are followed with a visited set, and a cycle or unknown role
  makes that tier unusable.
- `workflows` holds lifecycle entry names, plus the reserved name
  `stage-1-review` for isolated review. A workflow listed by two roles is a
  malformed file.
- Exact model IDs are used in the shipped default so validation does not
  depend on aliases. Execute confirms each ID against the live inventory
  (Task 1.2); an ID absent from the inventory is reported to the owner, not
  replaced.
- **Malformed** (parse error, unknown tier key, pair without both `model` and
  `thinking`, `version` other than 1) makes the merged profile unusable as a
  whole; the helper reports `profile-invalid:<reason>` alongside
  `model-choice-required`.
### D3. Selection module and CLI surface

New `.openspec-kit/lib/session-handoff/profiles.mjs`:

- `loadProfiles({ root, readFile })` → `{ usable, roles, source, reason }`.
- `selectPair({ profiles, workflow, tier = 'default', choice, ownerPair })` →
  `{ status: 'selected' | 'needs-choice' | 'unusable', role, tier, pair,
  alternatives, source: 'owner-named' | 'profile-default' |
  'profile-escalation' }`.

CLI changes in `session-handoff.mjs`:

- `--model`/`--thinking` stay; when both are given the selection is
  `owner-named` (the caller passes them only when the owner named them).
- When neither is given, the helper loads profiles and selects the `default`
  tier for the entry (or `stage-1-review` for `--kind`).
- New `--tier first-line|extraordinary` and `--escalation-approval <owner
  words>`. A non-default tier without approval words is refused
  (`escalation-approval-required`) before any Paseo command. A tier with
  alternatives needs `--choice-index <n>` (the owner's pick); without it the
  helper returns `needs-choice` with the options.
- New read-only operation `profile --entry <e> | --kind plan|change` prints
  the resolved role, every tier's pairs, and inventory validation for each,
  with no session effects. The source session uses it to state the default
  launch or to present escalation options.
- The `paseo` and `paseo-review` results add `selection: { role, tier, source,
  pair, approval }`.

**Reviewer route.** For isolated review, a usable reviewer default tier counts
as the owner's local choice with that pair (precedence: controlling plan →
current Direction → reviewer profile → question; see the `governed-review`
delta). An explicit plan or Direction `external` still wins. Escalation for
the reviewer is the agent's judgment (for example Deep or Adversarial rigor)
and always needs approval. The `pi-reviewer` provider is fixed.

### D4. Shared launch module

New `.openspec-kit/lib/session-handoff/launch.mjs`, used by both
`startLifecycle` and `startReview` so one implementation owns validation,
title, start, reconciliation, retry and observed-identity checks:

1. **Validate** (`validatePair`): run `paseo provider models <provider>
   --json` once; require the model ID in the list (exact match), else try
   alias resolution, else `model-unavailable`; require `thinking` in that
   model's `thinkingOptionIds`, else `thinking-unsupported`. Provider missing
   from `paseo provider ls --json` → `provider-unavailable`.
2. **Alias resolution:** normalise by lower-casing and treating spaces, `.`,
   `_` and `-` as one separator; match against each inventory `id`, the `id`
   after its last `/`, and the display `model`. Exactly one match → use it and
   record `{ correction: 'alias', from, to }`. Two or more → `model-ambiguous`.
   Example: `opus 5.5` → `claude-bridge/claude-opus-5-5`.
3. **Title** (`buildTitle`): `OSGK <label> <change> [<marker>]` where `<label>`
   is the entry without `osgk-` (or `review plan|change`) and `<marker>` is
   eight hex characters from `crypto.randomBytes`. If longer than 200
   characters, truncate `<change>` and keep the marker. Never use
   `--handoff`.
4. **Start attempt:** `paseo run --background --json --workspace <id> --title
   <title> --provider <p> --model <m> --thinking <t> <HOLD>`.
5. **On any start exception or unparseable output → reconcile:** run
   `paseo ls --json` including archived agents, filter by canonical `cwd`
   equal to the workspace and `name` containing the attempt's marker.
   - one match → adopt its id and continue at the existing wait/inspect step;
   - several → stop `launch-duplicate-observed` with their ids;
   - none → classify.
   - If the list itself fails → stop `launch-outcome-unknown` (no retry).
6. **Classify** the error text from the CLI (stderr/stdout of the failed
   `execFileSync`):
   - title rejection (mentions title and length/too long) → correction
     `title-shortened`: rebuild with `<change>` truncated to 40 characters.
   - unknown model / invalid model → correction `alias` only if step 2 now
     finds a single match not yet tried; otherwise `model-unavailable`, stop.
   - argument-format rejection (unknown option or invalid provider/model
     form) → correction `argument-format`: switch to `--provider <p>/<m>`
     without `--model` (or back), once.
   - anything else, including timeout (`ETIMEDOUT`/`SIGTERM`) →
     `unclassified`: one unchanged retry with a new marker.
   Matching patterns live in one table in `launch.mjs`; Execute fixes them
   from the observed CLI messages (Task 2.1) and tests use those exact texts.
7. **Limit:** at most three start attempts in total. Stop when the same
   classification repeats, when no allowed correction remains, or at the
   limit; return `refused` (confirmed, uncorrectable) or `ambiguous`
   (unclassified/unknown) with `manualHandoff`.
8. **Observed identity:** after wait, `paseo inspect` must show the workspace
   cwd and `Provider`, `Model`, `Thinking` equal to the validated request
   (after any alias correction). Mismatch → `observed-pair-mismatch`; no
   packet is sent. Lifecycle sessions are then detached as today; review
   sessions keep their existing finish/post-check path.
9. **Attempt record:** the result carries `attempts: [{ n, title, args (no
   packet), error, classification, correction, adoptedSessionId }]` and
   `requested`/`observed`. Nothing is written to disk.

**Never changed by a correction:** provider, model (other than alias → its
single match), thinking, workspace, packet, entry, approval. Packet send is
never retried.

### D5. Rules and skill text

- `harness-workspaces.md` › *Owner-approved session launch*, step 3 is
  replaced: profile selection, the default-tier announcement, approval for
  escalation, owner-named override, written triggers, the no-usable-profile
  fallback, and the `profile` operation. Steps 5–6 and the closing paragraph
  replace "no automatic retries" with the bounded recovery in D4 and add the
  observed-identity check. The launch command shows `--model/--thinking` as
  optional and the new `--tier/--escalation-approval/--choice-index` flags.
- `isolated-agent-profiles.md` › *Select an isolated lifecycle reviewer*
  adds the reviewer profile as precedence step 3 and the agent's escalation
  judgment; the question becomes step 4.
- `review-and-response.md` › *Freeze a contained packet*: dispatch command
  shows `--model/--thinking` as optional; one sentence pointing to the
  profile standard for the reviewer default.
- Lifecycle skills: unchanged; they already point to the launch rule.

### D6. Why the shared module is retained

Both helpers need identical validation, title, reconciliation and retry
behaviour; two copies would drift and double the tests. The module adds no
new process, state or service.

## Accepted-owner reconciliation

| Accepted owner | Result |
| --- | --- |
| `governed-work` › Launches use the Pi provider with owner-chosen models | Modified (profile or owner-named pair) |
| `governed-work` › OSGK never chooses the model or reasoning level | Removed; replaced by the profile, escalation and no-usable-profile requirements |
| `governed-work` › The session-handoff helper is not an orchestration framework | Modified (bounded start retry only) |
| `governed-work` › The Paseo implementation verifies placement before delivering a packet | Modified (observed pair check) |
| `governed-work` › Launch approval comes from a named owner source; A launched handoff ends with a short launch report; A launch packet only routes the session | Unchanged-compatible: profiles choose the pair, not the approval, report or packet |
| `governed-review` › Isolated Stage 1 asks local or external…; Only the owner selects reviewer configuration by precedence; The local reviewer runs one bounded session; An unavailable local reviewer routes to the external reviewer | Modified |
| `governed-review` › Reviewer records distinguish selection from actual configuration; Plan reviewer choices are validated and scoped to their plan | Unchanged-compatible: profile selection is recorded as a selection source; plan choices still win |
| `plan-review` › Isolated plan review maps rigor to requested reasoning | Modified (rigor informs escalation judgment) |
| `agent-action-runtime` › scenario "Reviewer choice after automatic handoff" | Unchanged-compatible: still true when the owner is asked |

## Risks / Trade-offs

- **CLI error texts change** → classification falls to `unclassified`, which
  still reconciles first and allows only one unchanged retry; worst case is
  today's behaviour plus one safe retry.
- **Reconciliation misses a late-created session** (created after `ls`) →
  bounded by the unique marker: a late session would carry the old marker and
  never receive a packet. The result reports the marker so the owner can
  archive it. Accepted residual risk; recorded as a limitation in the result.
- **Kit default model IDs absent on another host** → validation fails, the
  helper refuses, and the agent asks the owner; never substitutes.
- **Reviewer profile answers the local-or-external question** → an owner who
  wants external review records it in the plan or says so; the default stays
  overridable.
- **Readable-YAML subset limits** → the template is written within the subset
  and tested by loading it.

## Migration Plan

No data migration. Projects without the overlay get the Kit default on
upgrade. To keep the ask-every-time behaviour, an overlay can remove a role's
workflows (`workflows: []`).

## Anticipated permissions and effects

- **Linux host, Task 1.2 and Task 4.2:** read-only `paseo provider ls/models`,
  `paseo ls`, `paseo inspect`, and `paseo --help` calls.
- **Linux host, Task 4.2 (Automated Evidence 9):** one real lifecycle launch
  through the default tier into this change's workspace with a no-op
  work-session task, followed by `paseo stop` and `paseo archive` of that one
  session. Needs owner approval at Execute entry; if declined, record AE9 as
  not run.
- No Windows host actions. No pushes beyond the repository publication policy.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` › *Owner-approved session launch* | Replace step 3 and the retry/identity wording in steps 5–6 and the closing paragraph as in D5; update the launch command block |
| `.openspec-kit/standards/isolated-agent-profiles.md` › *Select an isolated lifecycle reviewer* | Add reviewer-profile precedence step and escalation judgment (D3 › Reviewer route) |
| `.openspec-kit/standards/review-and-response.md` › *Freeze a contained packet* | Optional `--model/--thinking` in the dispatch command; pointer to the profile standard |
| `.openspec-kit/config/agent-profiles.yaml` (new) | Commented Kit default from D2: what each tier means, approval rule, overlay path and merge rule, "names are examples, checked at launch" |
| `.openspec-kit/docs/install-or-upgrade.md`, beside the managed-drift sentence (currently line 170) | One sentence: the Kit default profiles file is managed and replaced on upgrade; `.osgk/agent-profiles.yaml` is project-owned and survives upgrades |

No lifecycle skill needs an edit: planning found no skill that asks for a launch model itself (`grep -n -i "model\|reasoning" .agents/skills/osgk-*/SKILL.md`); they point to the launch rule. `osgk-plan-review` step 8 validates a plan's reviewer pair "through the profile standard", which stays accurate.
