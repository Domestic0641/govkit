# Design: reduce session-launch friction

## Context

See proposal.md for the problem and the evidence. The relevant current state:

- `.openspec-kit/bin/session-handoff.mjs` parses flags leniently, keeps only
  the first problem, and treats `--help` as an unknown option. For a review
  start, the coverage refusal is returned first (around line 63), so
  `start --help` never shows usage.
- `startLifecycle` in `.openspec-kit/lib/session-handoff/paseo.mjs` checks its
  inputs one at a time and returns at the first failure. Approval is three
  strings (`source`, `ownerWords`, `handoff`) that the helper only records in
  the packet header. The one mechanical use of `source` is in
  `selectPair` (`profiles.mjs`): under `always-ask` it requires
  `source === 'launch-statement-yes'`. The agent supplies that string itself,
  so it proves nothing beyond "the agent says the owner said yes".
- A work launch always needs `--model` and `--thinking` and always lands in the
  change worktree's workspace.
- `primaryDefault` reads the default branch only from `origin/HEAD`, and
  `placeDefault` requires the default workspace's title to be `default`.
  `resolveProjectWorkspace` refuses any duplicate workspace record for a cwd.
- `launchSession` (`launch.mjs`) already starts a session, verifies its
  provider, model, thinking and cwd by `paseo inspect`, and only then lets the
  caller send the packet. That is the safe order D3 of
  `2026-11-06-fix-session-launch-placement` asked the owner to perform by hand
  for direct `paseo run`.

## Goals / Non-Goals

**Goals:** one launch path for every session; a call that is wrong is refused
before any Paseo effect, with every problem and a corrected command; the agent
fixes and retries on its own; nothing the owner already approved is asked
again.

**Non-goals:** new launch kinds, workspace creation at launch, a reconcile
command, a persistent registry, changes to isolated-review dispatch rules,
memory thresholds, escalation tiers, title recovery or the planner return
route. `governed-workspace.mjs` provisioning behaviour is not changed.

## Decisions

### D1. One `--approval` field; the helper derives the rest

`--approval "<owner words>"` replaces `--approval-source`, `--owner-words` and
`--handoff`. Optional `--note "<text>"` adds context for the receiver; it is
not authority. The packet header becomes:

```text
Launch approval: "<owner words>"[ (<note>)], for change <name> (submit --target <name>) / <entry> at <branch>@<checkpoint> in workspace <id>.
```

Return, non-change and work headers change the same way. The approval kind
(owner request, plan confirmation, stated-launch yes) is no longer a separate
string. It was agent-asserted text, so dropping it loses no proof.

`always-ask` is kept as an owner setting. Under it, `selectPair` requires a
non-empty `--approval` for a default-tier launch and the standard requires the
agent to state the launch and pass the owner's yes as `--approval`. Escalation
approval keeps its own `--escalation-approval` field because it selects a
different model tier.

Old flags are refused as `option-retired` with the corrected command using
`--approval`. They are not accepted as aliases: two spellings would keep the
confusion the change removes.

*Alternative rejected:* keep `--approval-source` as an enum. It is the field
agents got wrong most often and protects nothing the helper can check.

### D2. Model choice

- Governed entries (`--entry`, and `--kind` reviews) select the role exactly as
  today through `selectPair`; `--model/--thinking` remains an owner-named
  override.
- `--work` takes either `--model <m> --thinking <t>` or `--role <name>`. A role
  resolves to its `default` tier in the merged profile, following `role:`
  references; any role in the merged configuration is allowed, including one
  with `workflows: []`. Passing both forms, an unknown role, or neither is
  refused as `model-choice-required`, listing both ways to fix it.
- `--role` is refused on `--entry` and `--kind` starts: governed workflows
  already have their role, and allowing an override there would bypass the
  escalation rules.
- The standard tells the agent: governed sessions never ask about the model;
  work sessions use the pair or role the owner gave; if the owner gave neither
  or it is unclear, ask once.

### D3. `--workspace <path>` folds direct `paseo run` into the helper

`start --work` accepts `--workspace <path>`. The helper resolves it against
`paseo workspace ls --json` by realpath equality of `cwd`. Exactly one record
must match; none is `workspace-not-registered` and several is
`workspace-ambiguous`, each listing the candidates. The workspace may belong to
any Paseo project, including another OSGK project. Without `--workspace`, a
work launch keeps today's target, the change worktree.

With `--workspace`, the caller does not need to be on a change branch; the
packet names the workspace's cwd and the caller's branch and commit as its
source. The existing `launchSession` path then starts the session, verifies
provider, model, thinking and cwd by inspection, and only then sends the
packet. A cwd mismatch stops the session and sends nothing, as today. This
satisfies the safety purpose of the old D3 hold-message rule without the owner
pasting the prompt, so the "Offered direct launch" paragraph, its approval
question and the hold-message rule are deleted. The agent never runs
`paseo run` directly. The `paseo send` ban is unchanged.

Only `--work` gets `--workspace`. Lifecycle and non-change entries already
derive their workspace, and letting a caller redirect them would weaken
placement checks.

### D4. Validate the whole call first

`main()` parses every flag and collects all problems instead of stopping at the
first: unknown or retired options, missing values, duplicates, and the
form-level checks (missing `--approval`, missing or conflicting model choice,
missing task file, missing or invalid `--target`, `--role` outside `--work`,
`--workspace` outside `--work`). Then `startLifecycle` runs its remaining
local checks (entry, branch/change identity, fresh-planner rules) and adds to
the same list. Only when the list is empty does any Paseo command run.

A refusal keeps one `reason`, the first problem's existing code, so documented
codes such as `model-choice-required` stay valid. It adds:

- `problems`: every problem, as `{ field, code, fix }`;
- `correctedCommand`: the caller's command with each fixable problem replaced
  by a placeholder such as `--approval "<owner words>"`;
- `usage`: the usage text;
- `attempts: []`, so the caller can see nothing launched.

The coverage refusal for reviews is added to the same list instead of being
returned first.

### D5. `--help` everywhere

`--help` or `-h` anywhere in the arguments, with or without an operation,
returns `{ status: 'help', usage }` and exit code 0 before any other check.
This fixes the ordering at `bin/session-handoff.mjs:63` and the 491 refused
calls. The usage text is rewritten for the new forms and stays the single
source of form documentation in the helper.

### D6. Derive what can be proved

- **Short commit IDs:** `--baseline` (the only commit-taking option) is
  expanded with `git rev-parse --verify <value>^{commit}` in the change
  worktree. An unknown or ambiguous prefix is a problem in the D4 list.
- **Default branch:** `origin/HEAD` first; when it is unset, read
  `git ls-remote --symref origin HEAD` once with a 10 s timeout. When both
  fail, refuse `default-branch-unknown` with the fix
  `git remote set-head origin --auto`.
- **Default workspace:** the record whose cwd is the primary checkout and whose
  isolation is `local`. The title is not checked, so a workspace not renamed to
  `default` no longer refuses.
- **Duplicate workspace records:** when `resolveProjectWorkspace` reports
  `duplicate-workspaces`, the launch side keeps the records whose `project` is
  the change's project. Exactly one remaining is used. Otherwise the helper
  refuses with every record's ID and project and the fix (archive the redundant
  record under *Workspace naming and duplicate primary records*). This filter
  lives in `paseo.mjs`; `resolveProjectWorkspace` and provisioning are
  unchanged.

### D7. Agent recovery: up to 3 attempts

The standard replaces the once-only rule:

- When a result shows `attempts: []` (nothing launched), the agent corrects
  the call from `problems`/`correctedCommand` and runs it again under the same
  approval, up to 3 calls in total.
- When a start may have happened (`ambiguous`, `launch-outcome-unknown`, or an
  unreadable result), the agent does not start again. It reruns the same call
  only after the helper's marker and adoption check reports that no session
  with its marker exists, which today's recovery already performs inside the
  call. If output is unreadable, the agent inspects `paseo ls --json` for the
  marker before any rerun.
- `host-memory-insufficient`: the agent first closes its own finished sessions
  with `close-source` where eligible, then retries within the same limit.
- After 3 calls, or on a documented limit, the agent reports the cause and the
  packet.

The limit is per launch the owner approved; it does not reset when the
correction changes. No correction may change provider, model, thinking,
workspace, task or approval meaning. The helper's internal title retry is
unchanged.

### D8. One approval table and one limits section

`harness-workspaces.md` gets one approval table that every launch form uses:

| Owner act | Covers |
| --- | --- |
| Confirmed planning meaning (Change Initiate) | provisioning and the Initiate continuation |
| Confirmed plan / execution authority | every launch the plan names, including Execute, the escalation to Plan Review and the return to the planner |
| Approved transition into a lifecycle workflow (for example completion) | that workflow's launch |
| Owner request to start a session ("start a session for X") | that launch, including its command and task text |
| Yes to a stated launch (`always-ask`) or an escalation approval | that launch |
| Isolated-review route choice or role setting | that dispatch |

Non-change launches still need an owner request or a yes; plan confirmation
does not cover them unless the plan names them. A new *Helper limits* section
lists the documented limits from the proposal. The *Offered direct launch*
paragraph, the *Work transitions* pair rule and the repeated approval prose in
steps 1–4 are replaced by references to the table and the limits.

## Risks / Trade-offs

- [Callers on old flags break] → retired flags are refused with a corrected
  command, so the 3-attempt rule recovers in one retry; hosted projects receive
  the helper and the standard together in one upgrade.
- [Agents retry something that did launch] → retries are allowed only on
  `attempts: []` or after the marker check proves no session; tests cover both
  boundaries.
- [`--workspace` launches into a foreign project] → this is intended and is
  bounded by owner request; the cwd identity check still stops a wrong landing.
- [`ls-remote` needs the network] → it runs only when `origin/HEAD` is unset,
  with a timeout, and failure gives the exact fix.
- [Temporary work] → the post-cutover runtime will replace these mechanics; the
  owner accepted this.

## Migration Plan

Ship the helper, tests and agent-facing text in one change. No data migration.
Rollback is a revert of the change's commits.

## Evidence and Acceptance Plan

**Unit tests** (`tests/session-handoff.test.mjs`, existing bounded fixtures and
`PASEO_CLI` stub; no daemon, no model):

- `--help`/`-h` in every form returns `help` and exit 0, including
  `start --kind plan --help`.
- A call with several problems refuses before any Paseo command and reports
  all of them in `problems`, with `correctedCommand`, `usage` and
  `attempts: []`.
- Each retired flag refuses as `option-retired` naming `--approval`.
- Missing `--approval`; `--role` with an unknown role, with `--model`, and
  outside `--work`; `--workspace` outside `--work`; unregistered and ambiguous
  `--workspace`.
- `--role` resolves the default tier, including through a `role:` reference.
- `--workspace` launches into a workspace of another project fixture and
  verifies its cwd before sending; a cwd mismatch sends nothing.
- Short `--baseline` expands; unknown or ambiguous prefixes refuse.
- Unset `origin/HEAD` with a reachable bare remote derives the branch; with
  neither, refuses with the `set-head` fix.
- A default workspace titled other than `default` is accepted; duplicate
  records resolve to the change's project or refuse listing every record.
- `always-ask` refuses without `--approval` and launches with it.
- Packet headers carry the owner words and the note.
- Existing reconciliation, title-retry, admission, return and close-source
  tests are kept and updated only for the new flags.

**Mechanical checks:** `openspec validate reduce-session-launch-friction
--strict`, the repository test suite (`npm test`), the distribution-boundary
and link checks already in the suite.

**Agent-behaviour claims** (agent-facing surfaces: `harness-workspaces.md`,
`review-and-response.md`, the managed `AGENTS.md` block and template, the
Initiate and Execute skills):

| Claim | Kind | Proof |
| --- | --- | --- |
| C1 A governed handoff launches without a model or approval question | change | Live L1 |
| C2 A work session launches from a named role | change | Live L2 |
| C3 A work session launches into a named workspace through the helper, not `paseo run` | change | Live L3 |
| C4 A mistyped call is corrected and retried without asking, within 3 attempts | change | Live L4 |
| C5 No `paseo send` outside the return route; authority boundaries unchanged | preserve | Transcript of L1–L4 plus unit tests of the return route |
| C6 Isolated-review dispatch rules unchanged | preserve | Existing unit tests; text diff of `review-and-response.md` limited to the command form and retry rule |

**Live launches.** The owner approved four real launches on this Linux host,
on `claude-bridge/claude-opus-5-5` at `low`. Each is one realistic owner-style
request in a fresh Pi session at the delivered tip, recorded in this change's
`evidence.md` as prompt, verdict and the decisive tool calls and state:

- L1: from this change's worktree, a governed handoff the plan names.
- L2: "start a work session as the worker role to <task>".
- L3: "start a session in <named existing workspace> to <task>".
- L4: a launch whose first call is mistyped (for example a retired flag),
  recovering on its own.

Launched sessions get a short read-only task and are closed afterwards
(`paseo stop` and `paseo archive` through `close-source` where eligible, or
reported for the owner to close). A failed run is kept and not retried.

## Documentation Plan

| Target | Change |
| --- | --- |
| `.openspec-kit/standards/harness-workspaces.md` | Approval table, *Helper limits*, new CLI forms, recovery rule, model rule for work launches; delete *Offered direct launch* and the once-only retry rule; shorter overall |
| `.openspec-kit/standards/review-and-response.md` | Review start command uses `--approval`; retry rule points to harness-workspaces recovery |
| `AGENTS.md` managed block and `.openspec-kit/templates/agents-block.md` | Replace the direct-`paseo run` offer with "every launch goes through the helper; see its limits" |
| `.agents/skills/osgk-change-initiate/SKILL.md`, `.agents/skills/osgk-change-execute/SKILL.md` | Update the `always-ask` wording and launch references |
| `docs/testing.md` | `session-handoff` row: add validation, help, derivation and retry-boundary coverage |
| Helper usage text | Rewritten for the new forms |

Documents follow the documentation writing rules; the standard is shortened,
not extended.

## Accepted-owner reconciliation

- `governed-work`: delta modifies the approval, work-launch, stated-launch,
  non-change approval, default-workspace, non-change safeguards and limits
  requirements; removes the two direct-launch requirements and the
  owner-named-pair requirement; adds helper-only launch, pair-or-role, whole-call
  validation, help, derivation and agent retry requirements. Unchanged and
  compatible: workspace naming (the visible `default` title is still
  maintained; only the launch stops checking it), bounded title recovery,
  uncertain-outcome reconciliation, return to the planner, memory admission,
  role layering and the unusable-profile rule.
- `plan-review`, `governed-review`, `change-review`, `change-execution`,
  `change-initiation`, `change-update`: they cite the helper but not the retired
  flags or the direct-launch rule; unchanged and compatible. Isolated-review
  coverage and round rules are not touched.
