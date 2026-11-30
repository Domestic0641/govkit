# Drift for the sessions conversion (A6b)

Sitting S1, 2026-11-16, Claude Fable 5.2 high. Range: the ledgers' checkpoint `64424a6f` to this change's base `137ebaa3`. Design D4 of change `design-planner-session-and-launches` sets the method, and this file is its record. The ledgers, `conversion/drift/register.md` and A6a's files are not edited.

## Method

1. `sources.md` lists 37 launch, session and cleanup source files. 30 of them changed in the range.
2. For each changed file, `git diff 64424a6f 137ebaa3 -- <file>` was read in full in this sitting.
3. `conversion/routing/drift.md` (A6a) was used as an index. It covers `64424a6f` to `2a15af7a` for the 25 files it names. Where its entry already states a change, this file cites the entry and adds only what matters for launches, sessions and cleanup.
4. Each of the 34 rows of `rows.md` was checked against its cited source at the base. A row whose cited text changed is marked **stale** below, with the current text.
5. Each launch, session or cleanup statement that a diff adds, and that none of the 34 rows carries, is a row in the Drift table of `rows.md` (`SD1` to `SD13`).

"A6a" below means `conversion/routing/drift.md`. `DR2` to `DR10` are the drift rows A6a added. They are among the 34 rows.

## Counts

- Source files: 37. Changed: 30. Unchanged: 7.
- Changed after A6a's base `2a15af7a`: 12. Not named in A6a's notes: 5.
- Rows whose cited text changed (stale): 10 of the 34, and one register mention. A6a had already marked all of them. This sitting found no further stale row.
- New statements: 13 (`SD1` to `SD13`).
- Changed kit files outside the source list: none (`sources.md`).

## Changed sources (30)

### `.openspec-kit/standards/harness-workspaces.md` (+123 -79; unchanged since `2a15af7a`)

A6a's entry for this file states the changes. Read again for sessions, the diff has these statements:

- **One approval table.** "Who approves which launch" replaces the list of approval sources. The owner's words are passed once, as `--approval`. `--approval-source`, `--owner-words` and `--handoff` are retired. Rows: `DR4`, `DR5`.
  - Stale: frame **R2311h**. Current text: "A Roadmap Develop or Improvement Capture launch is a side launch through the helper's non-change form (step 4); approval follows the table above, and under `always-ask` the agent first states the launch and pair." The rest of the row (the default workspace, no role labels, the launch report) is unchanged.
  - Stale: frame **R2316**. Current text: "Under `always-ask` the approval is the owner's yes to your stated launch."
- **No approval words under `ask-on-escalation`.** A lifecycle start may omit `--approval`. The packet header then records "no launch approval needed under ask-on-escalation", any escalation approval words, and an optional agent note that names the covering act. New row: `SD1`.
- **Every session through the helper.** The "Offered direct launch" paragraph is removed. A new "Helper limits" section lists the only conditions that stop a launch. Rows: `DR2`, `DR3`.
  - Stale: frame **R274** and **R2324** (the offered direct `paseo run`). Their paragraph no longer exists. Current text: `DR2`.
  - Stale: frame **R2311c**. Current text: "Start every session through the helper. When a limit in Helper limits stops it, report the limit and give the owner the packet; never use `paseo send` (except through the helper's return routes) or a direct `paseo run`."
- **The whole call is checked first.** The helper checks the whole call before any harness command. A refusal with no attempt launched nothing, and lists every problem with a corrected command. New row: `SD2`. The retry rule is `DR10`.
- **A memory refusal.** For `host-memory-insufficient` the agent closes one of its own finished sessions with `close-source` and retries within the same three calls. New row: `SD3`.
- **Change Initiate by name**, from any checkout. Row: `DR6`. Its guards are new row `SD6`.
- **Work sessions and work returns.** A work identity, `mark-planner --work-id`, `return --work-id`, agent-written task text, `--role` or an owner-named pair. Rows: `DR7`, `DR8`, `DR9`.
- **A named workspace.** `--workspace` takes the cwd of any existing registered workspace, including another project's. The helper starts the session there, inspects its identity and only then sends the packet. `DR7` says only that a work session may land elsewhere. New row: `SD5`.
- **Two return routes.** The return to a change's planner and `return` to a work identity's planner are the only sends to an existing session. Row: `DR2`.
- **The packet header.** It now reads `Launch approval: "<owner words>"[ (<note>)], for change <name> …`. The approval source and the handoff point are gone from it. New row: `SD9`.
- **A branch prefix for a caller outside the governed workflows.** `--branch-prefix <segment>` provisions `<segment>/<change>`. Governed workflows never pass it. New row: `SD13`.
- Stale in wording only: frame **R2320**. Current text: "Its packet is the same routing header with `for <improvement|roadmap> <name>` instead of `for change <name>`, the primary checkout's branch and commit, and the source-session reference when readable." Same duty.
- Unchanged in the source: frame R2311b, R2314, R2317 and R2319.

### `.openspec-kit/standards/operations-and-handoffs.md` (+19 -4; unchanged since `2a15af7a`)

A6a's entry states the changes and classes them as publication and cleanup mechanics. They are cleanup statements, so they are rows here:

- **A branch family for one run.** `branch-cleanup` and `integrate` take a repeatable `--eligible-prefix <prefix/>`. `archive` prefixes are refused, the default branch is never selected, and every retention guard still applies. New row: `SD12`.
- **Roadmap publication removes its own branch.** The paths come from `integrate-paths`. The call runs from a neutral checkout, with a release file and an operation id, so that the command can remove the roadmap branch. A `stopped` or `partial` result stops publication, and a manual merge or push is never substituted. New row: `SD11`.
- No hunk touches "Hand off exact state between agents or environments", which frame R2344 and R2344b cite, or "Assess and clean integrated residue" apart from the prefix paragraph. No row is stale.

### `.openspec-kit/standards/isolated-agent-profiles.md` (+3 -3; all after `2a15af7a`; not in A6a's notes)

- **A longer wait for an isolated review.** "waits within ten minutes" became "waits up to 60 minutes across `start` and `review-poll`". A reviewer whose log has not grown for 5 minutes, or whose session failed or is missing, ends as `review-stalled`. One still running at 60 minutes is ended. A stall is added to the failures that return the external-reviewer handoff. New row: `SD7`.
- No row cites this file. No row is stale.

### `.openspec-kit/templates/agents-block.md` (+2 -2; unchanged since `2a15af7a`)

A6a's entry states both hunks.

- **¶2, the reminder sentence.** It is a focus statement (A6a's `DR1`), not a launch, session or cleanup statement. No effect on the 34 rows.
- **¶6, the session bullet.** Every session starts through the helper, a documented limit is reported with the packet, a session on another host is such a limit, and the two return routes may send. Rows: `DR2`, `DR3`.
  - Stale: frame **R9b** (the offered direct `paseo run`). Current text: `DR2`.

### `.openspec-kit/bin/session-handoff.mjs` (+136 -34; +13 -4 after `2a15af7a`)

A6a's entry states the changes up to `2a15af7a`: the named Initiate form, `--approval`, `--note`, `--role`, `--workspace`, `--task-source`, `--work-id`, `mark-planner --work-id`, `return`, and the whole-call check.

- After `2a15af7a`: a new operation, `review-poll --session <id>`, "after a pending review start; waits up to 600 s per call". The usage text adds that a review start may return `pending` and that polling is not a retry. New row: `SD7`.
- The parser now keeps every problem and builds a corrected command. Retired options are refused as `option-retired`. `--help` succeeds before any other check. New row: `SD2`.
- Frame **R2379b** (the non-change form starts a Roadmap Develop or Improvement Capture session) is not stale. The form still exists, and it now takes `--approval "<owner words>"`.

### `.openspec-kit/lib/session-handoff/index.mjs` (+9 -3; +5 -2 after `2a15af7a`)

- `return` and `review-poll` are added to the operations. A `pending` result carries no manual handoff. `return` is refused under the manual implementation. These are the code behind `DR8` and `SD7`. No statement of its own. No row cites this file.

### `.openspec-kit/lib/session-handoff/paseo.mjs` (+235 -74; unchanged since `2a15af7a`)

A6a's entry says it is the code behind `DR4` to `DR10`. Read for what happens when a session starts, returns, is found or is closed:

- **One approval text for every packet header.** The owner's words with an optional note, or "no launch approval needed under <setting>" with any escalation approval and an agent note. Rows: `SD1`, `SD9`.
- **Work labels.** `osgk-work=<id>` and `osgk-role=<role>`, never `osgk-change`, so the change routes cannot see these sessions. Row: `DR8`.
- **One function delivers a return.** It sends the packet once to the one idle planner that carries the labels in this worktree. Otherwise it gives one fallback reason: not found, ambiguous, another provider, another worktree, busy, or lookup failed. It never retries. Rows: `DR8`, `SD4`.
- **`return`.** It composes a work-return packet around the returning session's text. Only a missing planner with the owner's approval starts one fresh planner. It never waits or polls. Row: `DR8`.
- **A named Initiate launch.** It binds the change's one fresh worktree, or launches into the default workspace when there is none, and refuses a bad name, another change's branch or a failed lookup. Rows: `DR6`, `SD6`.
- **A named workspace for a work session**, matched by the real path of its cwd. Row: `SD5`.
- **Duplicate workspace records.** When several records share a cwd, the one of the change's project is used. The default workspace is the `local` workspace at the primary checkout, whatever its title. An unset `origin/HEAD` is recorded once. New row: `SD8`.
- **Form-level problems are found together**, before any harness command. Row: `SD2`.
- No row cites this file. No row is stale.

### `.openspec-kit/lib/session-handoff/profiles.mjs` (+17 -3; unchanged since `2a15af7a`)

- The approval is the owner's words, with no approval source. A new function resolves a role's default-tier pair for `--role`. These are the code behind `DR4` and `DR9`. No statement of its own.

### `.openspec-kit/lib/session-handoff/review.mjs` (+164 -38; all after `2a15af7a`; not in A6a's notes)

- **A review that outlives one call.** One call waits at most 600 s. A review still on track then is left running and the call returns `pending`. The review ends when it finishes, stalls (300 s without log growth, after the first 600 s) or reaches 60 minutes.
- **Private state for a pending review.** It is kept under the user's state directory, outside every worktree, so that the repository post-check never sees it. A poll continues from it. A later call removes the state and the diff of a review that nobody polled.
- **A poll names only a session the helper started.** Any other id is refused.
- New row: `SD7`. No row cites this file.

### `.openspec-kit/bin/paseo-workspace.mjs` (+10 -6) and `.openspec-kit/lib/governed-workspace.mjs` (+9 -4) (both unchanged since `2a15af7a`)

- `--branch-prefix <segment>`, checked as one safe Git ref component, with `change` as the default. Creation and inspection expect `<segment>/<change>`. New row: `SD13`. No other change.

### `.openspec-kit/lib/branch-cleanup.mjs` (+14 -4) and `.openspec-kit/lib/integrate.mjs` (+11 -6) (both unchanged since `2a15af7a`)

- `--eligible-prefix`: a caller adds a branch family for one run. `archive/` is refused, and every retention guard still applies. `integrate` passes the prefixes only to its cleanup after publication. Row: `SD12`.
- `integrate` also accepts `[` and `]` in a path. That is not a launch, session or cleanup statement.

### `.openspec-kit/pi/package/extensions/index.ts` (+9 -27; +1 -1 after `2a15af7a`)

A6a's entry states the removal of the within-turn reminder. It is a focus change, with no launch, session or cleanup statement.

- After `2a15af7a`: one message. A command that reached its time limit is not rerun, "anything it started, such as a review or handoff session, may still be running", with one exception: a killed `review-poll` is run again and continues from its saved state. Row: `SD7`.

### `.openspec-kit/pi/package/README.md` (+1 -1; unchanged since `2a15af7a`)

- No launch, session or cleanup change. The one sentence is the within-turn reminder (A6a).

### `openspec/specs/governed-work/spec.md` (+302 -73; unchanged since `2a15af7a`)

The specification carries the standard's changes as requirements. A6a's entry lists them. Each one that states a launch, a session or a cleanup:

- **Removed:** "Agents use the helper first and offer approved direct launches"; "Direct launches name the workspace and verify the cwd"; "Work launches and unmapped workflows need an owner-named pair".
  - Stale: frame **R2361**. Its requirement no longer exists. Current text: `DR2` ("Every session launches through the helper").
- **Changed: "Launch approval comes from a named owner source".** One owner act from the single table, recorded through one `--approval` field. New scenarios: the approval table, and "Plan names the launch" (a confirmed plan that names a launch is launched "without asking for approval, the task text or the command again"). Row: `DR4`.
- **Changed: the recorded packet.** The owner's `--approval` words, any `--note`, the requested pair, the selection source, role and tier, and a handoff identity derived from the entry, target, branch and checkpoint, "not from caller text". Row: `SD9`.
- **Changed: "The Paseo implementation exposes only its named operations".** They are `start`, `close-source`, `mark-planner` and `return`. Separate wait, collect, end and detach calls are refused. A `return` under the manual implementation reports `manual-unsupported`. Rows: `DR8`, `SD4`.
- **Changed: the platform limit.** Every condition under which the helper cannot start a session is listed in one "Helper limits" section. A requested session inside the limits starts through the helper. Rows: `DR2`, `DR3`.
- **Changed: duplicate records.** At launch, when several workspace records share the cwd, the helper uses the one that belongs to the change's project, and otherwise refuses with every record. Row: `SD8`.
- **Changed: "Work transitions launch with owner-approved task text".** Row: `DR7`. Its new scenarios for a named workspace are `SD5`.
- **Changed: launch statements.** Under `always-ask` a default-tier start without `--approval` is refused. Under `ask-on-escalation` a lifecycle start needs none, and its header records that. Any other start without required words is `approval-missing`, and "the agent SHALL ask only when nothing covers the launch". New scenario "Recorded job approval keeps work starts running": a controller that starts a work session with the job's recorded approval and a work identity is never made to ask the owner again. Rows: `DR5`, `SD1`.
- **Changed: the session title.** It holds no change name, approval words or note text. Row: `SD9`.
- **Changed: launch recovery.** The helper's own corrections are limited to shortening the title. After a failure it adopts a unique candidate only after inspection verifies it. An agent's rerun follows the delayed marker check. Row: `DR10`.
- **Changed: role labels.** Work sessions without a work identity get no role label. Row: `DR8`.
- **Changed: "Non-change governed entries launch into the default workspace".**
  - Stale: frame **R2359**. Current text: "With owner approval, the helper SHALL launch an `osgk-improvement-capture` or `osgk-roadmap-develop` session for one kebab-case target into the project's default workspace: the one `local` Paseo workspace whose cwd is the primary checkout, which must be on the default branch. It SHALL NOT check that workspace's title. Otherwise it SHALL refuse before any launch. A caller in a change worktree SHALL still get the default workspace."
- **Changed: "Non-change launches need an explicit owner request or offer yes".**
  - Stale: frame **R2362**. Current text: "A Roadmap Develop or Improvement Capture launch SHALL be approved only by an explicit owner request for that target's session, a yes to one launch offer, or a confirmed plan that names that launch, recorded with the owner's words through `--approval`. Lifecycle-transition approval SHALL NOT approve it. `always-ask` SHALL apply unchanged."
- **Added: "Paseo provisioning accepts a caller branch prefix".** Row: `SD13`.
- **Added: "Change Initiate launches name their target from any checkout".** Row: `DR6`.
- **Added: "Named Initiate launches keep their guards".** The helper refuses a name that is not kebab-case, a caller on another change's branch, and a failed worktree lookup. Both routes still need the source-session reference. New row: `SD6`.
- **Added: "Every session launches through the helper".** Row: `DR2`.
- **Added: "Work launches take an owner-named pair or role".** Row: `DR9`.
- **Added: "The helper validates the whole call before any effect", "The helper prints usage for help in every form", "The helper derives values it can prove".** New row: `SD2`.
- **Added: "Agents correct and retry a refused launch up to three attempts".** Row: `DR10`. Its scenario "Memory admission refuses" is `SD3`.
- **Added: "Only close-source and return address sessions the helper did not start".** New row: `SD4`.
- **Added: "Work identities label work sessions and their planner", "Work sessions return to their work identity's planner".** Row: `DR8`.
- Not stale: frame R2352 and R2352b ("Covered lifecycle handoffs launch a Paseo session only with owner approval") and frame R2360 ("Non-change launches reuse the lifecycle launch safeguards"). Their requirement sentences are unchanged. One scenario of R2360's requirement now names "the owner's approval words, any note" where it named the approval source.

### `openspec/specs/roadmap-development/spec.md` (+52 -0; unchanged since `2a15af7a`)

A6a's entry says these four added requirements are not routing. They are cleanup statements:

- **"Roadmap entry inventory is a numbered step with exact release"** and **"Released leftovers are cleaned by exact branch"**. Each merged `roadmap/*`, `improvement/*` and `change/*` candidate is listed with its tip, its worktree and the reason the command would keep it. The owner releases candidates by exact branch. A released one is cleaned whether or not publication happens. One the owner does not release stays and is reported as kept. A review-only entry asks a separate release approval. New row: `SD10`.
- **"Roadmap publication follows a numbered procedure"** and **"Roadmap return reports every cleanup candidate"**. New row: `SD11`.
- Planning **R982** and **R985** cite two older requirements of this file. Both are unchanged. Not stale.

### `openspec/specs/default-branch-integration/spec.md` (+55 -3; unchanged since `2a15af7a`)

- **The eligible branch families.** The fixed families, "plus any family the caller declares for that run with a repeatable `--eligible-prefix <prefix/>`", with four scenarios. A declared prefix does not bypass retention. **"Integrate passes declared prefixes to its cleanup"**. Row: `SD12`.
- **"Integration compares paths literally and accepts brackets"**. Not a launch, session or cleanup statement.

### `openspec/specs/change-completion/spec.md` (+23 -8; all after `2a15af7a`; not in A6a's notes)

- No launch, session or cleanup change. Every hunk is about reusing the practice run of the pre-integration check (`--practice`, the `reused` result and how it is recorded).

### `openspec/specs/governed-review/spec.md` (+58 -8; all after `2a15af7a`)

A6a's notes name this file only as an unchanged sample at `2a15af7a`. Everything below is later:

- **The ceiling.** "wait within the ten-minute ceiling" became "wait for its result within a 60-minute overall limit". A stalled reviewer and the expiry of the overall limit admit no partial result.
- **Added: "A running local review is polled until it ends".** `start` waits up to 600 seconds, leaves a running reviewer and returns `pending`. Each `review-poll` waits a further 600 seconds, sends the session nothing and is not a retry. A poll for a session the helper did not start is refused. A killed poll continues from the saved state.
- The dispatch instructions must say that a `pending` result is followed by the returned `review-poll` command.
- New row: `SD7`. No row cites this file.

### `openspec/specs/agent-action-runtime/spec.md` (+46 -66; unchanged since `2a15af7a`)

- No launch, session or cleanup change. The hunks remove the within-turn reminder requirements and add "Later requests in a turn receive no injected Governance reminder" (A6a's `DR11`, a focus statement).

### `.agents/skills/osgk-change-initiate/SKILL.md` (+4 -3; unchanged since `2a15af7a`)

A6a's entry states the change.

- After the provisioning helper returns, the continuation is launched by name from the current checkout, and the manual continuation is returned "only when its result is not `launched`". The `always-ask` yes is passed as `--approval`. Row: `DR6`, which cites this file. Not stale.

### `.agents/skills/osgk-roadmap-develop/SKILL.md` (+71 -2; unchanged since `2a15af7a`)

A6a's entry states the change and records one sentence. For cleanup:

- **Step 0.** From the checkout where the session started, run the cleanup inventory. List each merged candidate in the approval request, with its tip, its worktree and the reason the command would keep it. "Ask the owner to release them by exact branch, and include this roadmap's branch for removal once publication succeeds." Keep and report what the owner does not release. "Unrelated kept residue does not block strategy work." Row: `SD10`.
- **A review-only entry** asks for release separately: "a standalone cleanup approval, not review authority". Row: `SD10`.
- **"Publish and clean up".** Every command runs from a neutral checkout other than the roadmap worktree. A leftover from an earlier session uses the owner's release, with their exact approval as provenance. This roadmap's branch uses a creator release when this session created it. The release file is deleted when the operation ends. A kept local default branch is a normal result to report. Rows: `SD10`, `SD11`.
- **The return** reports each candidate and the roadmap's branch as removed, or as kept with the command's own reason. Row: `SD11`.

### `.agents/skills/osgk-change-complete/SKILL.md` (+19 -8; all after `2a15af7a`)

- No launch, session or cleanup change. The hunks are the practice-run reuse of the pre-integration check, as in the change-completion specification.

### `.agents/skills/osgk-change-execute/SKILL.md` (+16 -16; +1 -1 after `2a15af7a`)

A6a's entry states the shorter task progress lines. They are not launch, session or cleanup statements.

- After `2a15af7a`: the start of Change Review may return `pending`. The agent then runs the returned `review-poll` command until a final result, starts no other reviewer, and changes nothing in the worktree until then. Row: `SD7`.

### `.agents/skills/osgk-plan-review/SKILL.md` (+1 -1) and `.agents/skills/osgk-change-review/SKILL.md` (+1 -1) (both after `2a15af7a`; not in A6a's notes)

- The same sentence in each dispatch step: a `pending` result is polled with `review-poll`, polling is not a retry, no second reviewer is started, and the worktree is not changed until the final result. Row: `SD7`.

### `.openspec-kit/standards/review-and-response.md` (+8 -5; +6 -3 after `2a15af7a`)

A6a's entry states the `--approval` argument and the recovery rule (`DR10`).

- After `2a15af7a`: the same polling sentence. "within the ten-minute ceiling" became "within up to 60 minutes through `start` and `review-poll`". `review-stalled` and `review-timeout` admit no partial result. "An abandoned review (its presiding agent stopped polling) keeps running until Paseo ends it; a later helper call deletes its private state and diff." Row: `SD7`.

### `.openspec-kit/docs/governance-confirmation.md` (+18 -14; unchanged since `2a15af7a`)

- No launch, session or cleanup change. It documents the removal of the within-turn reminder (A6a).

### `AGENTS.md` (+2 -2; unchanged since `2a15af7a`)

- The rendered copy of the two hunks of `.openspec-kit/templates/agents-block.md`. Rows: `DR2`, `DR3`. The project-owned introduction did not change.

## Unchanged sources (7)

`.openspec-kit/config/model-roles.yaml`, `.openspec-kit/config/session-admission.yaml`, `.openspec-kit/lib/session-handoff/admission.mjs`, `.openspec-kit/lib/session-handoff/launch.mjs`, `.openspec-kit/lib/session-handoff/snapshot.mjs`, `.openspec-kit/bin/branch-cleanup.mjs` and `.openspec-kit/lib/local-residue.mjs` have no difference in the range. Frame R2376b cites the first, and is not stale.

## Stale rows

Each keeps its place in `rows.md`. A6a marked every one of them, and the row's A6a placement cell in `rows.md` names the row that replaces it.

| Row | What changed | Current text |
|---|---|---|
| frame R9b | the offered direct `paseo run` is removed | `DR2` |
| frame R274 | its paragraph is removed (R2324 had already superseded the row) | `DR2` |
| frame R2311c | the direct run with `--workspace` is removed | `.openspec-kit/standards/harness-workspaces.md`, above; `DR2` |
| frame R2311h | approval follows the one table; a plan that names the launch approves it | `.openspec-kit/standards/harness-workspaces.md`, above; `DR4` |
| frame R2316 | the approval-source names are retired | `.openspec-kit/standards/harness-workspaces.md`, above; `DR4` |
| frame R2320 | the sentence is shorter; same duty | `.openspec-kit/standards/harness-workspaces.md`, above |
| frame R2324 | its paragraph is removed | `DR2` |
| frame R2359 | the default workspace is found by its cwd, and its title is not checked | `openspec/specs/governed-work/spec.md`, above |
| frame R2361 | its requirement is removed | `DR2` |
| frame R2362 | a confirmed plan that names the launch also approves it | `openspec/specs/governed-work/spec.md`, above; `DR4` |
| drift-register REG1 | it restates R2311c, R2324 and R2361 | `DR2` |

## New statements (the Drift table of `rows.md`)

| Row | Topic | Statement in brief |
|---|---|---|
| `SD1` | launch approval | Under `ask-on-escalation` a lifecycle start needs no approval words. The packet records that none was needed, with an optional agent note that names the covering act |
| `SD2` | launch | The whole call is checked before any effect. A refusal lists every problem with a corrected command. The helper derives only what it can prove |
| `SD3` | launch, close | A launch refused for memory is retried only after the agent closes one of its own finished sessions |
| `SD4` | return, close | Only closing and returning may address a session the helper did not start, and each only the one session it names |
| `SD5` | launch | A work session may start in any existing registered workspace, including another project's. Its identity is checked before the packet is sent |
| `SD6` | launch | A named Initiate launch is refused for a bad name, another change's branch or a failed lookup, and still needs the source-session reference |
| `SD7` | wait | A local isolated review is waited for across `start` and `review-poll`, for up to 60 minutes. A stall or the limit ends it with no partial result |
| `SD8` | launch | Duplicate workspace records at launch; the default workspace found by its cwd; an unset default branch recorded once |
| `SD9` | launch | The packet records the owner's words once and a derived handoff identity. The session title carries no approval words or note |
| `SD10` | cleanup | Leftover branches are inventoried at entry, listed for the owner with the reason each would be kept, released by exact branch, and reported when kept |
| `SD11` | cleanup | A roadmap publication removes its own branch through the integration command, and its return reports every candidate |
| `SD12` | cleanup | A caller may add a branch family to cleanup for one run. Every retention guard still applies |
| `SD13` | worktree | A caller outside the governed workflows may provision under another branch prefix |

## Changes archived in the range

`sources.md` lists the 26 changes. Those whose names match the statements above:

- `2026-11-06-fix-session-launch-placement`, `2026-11-09-reduce-session-launch-friction` and `2026-11-10-honor-ask-on-escalation-launches`: `DR2` to `DR7`, `DR9`, `DR10`, `SD1`, `SD2`, `SD3`, `SD5`, `SD6`, `SD8` and `SD9`.
- `2026-11-09-session-handoff-work-return`: `DR8` and `SD4`.
- `2026-11-06-add-caller-branch-prefixes`: `SD12` and `SD13`.
- `2026-11-06-enforce-roadmap-publication-cleanup`: `SD10` and `SD11`.
- `2026-11-16-poll-long-running-isolated-reviews`: `SD7`.
- `2026-11-10-limit-governance-reminder-to-owner-messages`: the within-turn reminder (A6a's `DR1` and `DR11`).

The attribution is by name and subject. The diffs, not the archive folders, are the source of every statement above.
