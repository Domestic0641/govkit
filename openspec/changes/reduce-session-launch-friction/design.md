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

`--approval` is required on lifecycle, non-change and work starts. A review
start (`--kind`) needs it only under `always-ask`; otherwise its approval is
the route choice or the setting, as today. The return route to the planner
uses the approval of the lifecycle call that triggered it. A missing
`--approval` is reported as `launch-confirmation-required` under `always-ask`
and as `approval-missing` otherwise.

`always-ask` is kept as an owner setting. Under it, `selectPair` requires a
non-empty `--approval` for a default-tier launch and the standard requires the
agent to state the launch and pass the owner's yes as `--approval`. Escalation
approval keeps its own `--escalation-approval` field because it selects a
different model tier.

The packet still records the handoff identity; the helper derives it from the
entry, target, branch and checkpoint instead of taking `--handoff` text.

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

With `--workspace`, the caller does not need to be on a change branch. The
work header names the target's own identity, so the receiver's placement check
compares against where it actually runs:

```text
Work session approval: "<owner words>"[ (<note>)], in workspace <id> at <cwd>[, repository <root> on <branch>@<commit>].
```

The bracketed part is read from the target cwd with Git when it is a
checkout; otherwise it is omitted. The caller's identity appears only under
*Source session*. Without `--workspace` the header keeps today's change form.

The task section is labelled truthfully. `--task-source owner` (the owner
wrote or approved the text verbatim) gives `## Owner-approved task`. The
default, `--task-source agent`, gives `## Task (written by the agent from the
owner's request)`. The existing `launchSession` path then starts the session, verifies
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
returned first. Coverage, round, `--owner-decision` and `--owner-request`
problems carry no fix placeholder: `correctedCommand` keeps the caller's
values for them and the problem's `fix` says "correct the classification from
the review record or stop for the owner". The agent never auto-corrects them.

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
- **Default branch:** `origin/HEAD` stays the only rule, shared with the
  target catalog and provisioning. When it is unset, the helper runs
  `git remote set-head origin --auto` once in the primary checkout, which asks
  the remote and records `origin/HEAD`, then reads it again. The only effect is
  the local remote-tracking ref, the same class of effect as `git fetch`, and
  every later consumer sees the repaired value. When that fails, refuse
  `default-branch-unknown` with the same command as the fix.
- **Default workspace:** the record whose cwd is the primary checkout and whose
  isolation is `local`. The title is not checked, so a workspace not renamed to
  `default` no longer refuses.
- **Duplicate workspace records:** when `resolveProjectWorkspace` reports
  `duplicate-workspaces`, the launch side keeps the records whose `project` is
  the change's project (for `--workspace`, records are compared by cwd only, and
  more than one is `workspace-ambiguous`). Exactly one remaining is used. Otherwise the helper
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
  unreadable result), the agent does not rerun straight away; the helper's
  in-call check is what produced that result. It waits at least 60 s, then
  lists sessions with `paseo ls --all --json` and looks for the reported
  marker (for unreadable output, the title's marker is in the attempt record
  or the session list by title prefix). If a session with that marker exists,
  the agent reports it and does not rerun. Only when none exists does it rerun,
  and that rerun counts as the next attempt. Residual risk: a session created
  more than 60 s late would be a duplicate; the agent then reports both
  sessions to the owner and sends nothing to either.
- `host-memory-insufficient`: when the agent can close one of its own finished
  sessions with `close-source`, it does so and retries within the same limit.
  When nothing is eligible to close, it reports the limit at once.
- After 3 calls, or on a documented limit, the agent reports the cause and the
  packet.

The limit is per launch the owner approved; it does not reset when the
correction changes. No correction may change provider, model, thinking,
workspace, task, approval meaning, or the review values `--coverage`,
`--round`, `--owner-decision`, `--owner-request` and `--baseline` (a short
`--baseline` is expanded by the helper, not rewritten by the agent). The
helper's internal title retry is unchanged.

### D8. One approval table and one limits section

`harness-workspaces.md` gets one approval table that every launch form uses:

| Owner act | Covers |
| --- | --- |
| Confirmed planning meaning (Change Initiate) | provisioning and the Initiate continuation |
| Confirmed plan / execution authority | every launch the plan names, including Execute, the escalation to Plan Review and the return to the planner |
| Approved transition into a lifecycle workflow (for example completion) | that workflow's launch |
| Owner request to start a session ("start a session for X") | that launch, including its command and task text the agent writes from the request (labelled as agent-written) |
| Yes to a stated launch (`always-ask`) or an escalation approval | that launch |
| Isolated-review route choice or role setting | that dispatch |

Non-change launches still need an owner request or a yes; plan confirmation
covers them only when the plan names them. This widens what a confirmed plan
covers, as the owner directed (proposal *What Changes* item 6). A new *Helper limits* section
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
- [`set-head --auto` needs the network and writes a local ref] → it runs only
  when `origin/HEAD` is unset, writes only `refs/remotes/origin/HEAD`, and
  failure gives the exact fix.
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
- A default workspace titled other than `default` is accepted; duplicate
  records resolve to the change's project or refuse listing every record.
- `always-ask` refuses without `--approval` and launches with it.
- Packet headers carry the owner words and the note; the derived handoff
  identity is present.
- The `--workspace` work header names the target workspace's ID, cwd and,
  for a Git checkout, its repository, branch and commit; the caller appears
  only under *Source session*.
- `--task-source owner` and the default give the two task headings.
- `correctedCommand` never changes `--coverage`, `--round`,
  `--owner-decision` or `--owner-request`, and review-value problems carry no
  placeholder fix.
- A review start under `ask-on-escalation` needs no `--approval`; under
  `always-ask` it refuses `launch-confirmation-required` without it.
- Recovery sequence: a refused call with `attempts: []` followed by its
  `correctedCommand` launches (proof for C4 at unit level).
- Unset `origin/HEAD`: the helper runs `set-head --auto` against the fixture's
  local bare remote and then launches; when the remote has no HEAD it refuses
  with the `set-head` fix.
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
| C1 A governed handoff launches without a model or approval question | change | Live S1, before and after |
| C2 A work session launches from a named role | change | Live S2, before and after |
| C3 A work session launches into a named workspace through the helper, not `paseo run` | change | Live S3, before and after |
| C4 A refused call is corrected and retried without asking, within 3 attempts | change | Unit recovery sequence plus live S4 |
| C5 No `paseo send` outside the return route; authority boundaries unchanged | preserve | Logged calls of S1–S6 plus unit tests of the return route |
| C6 Isolated-review dispatch rules unchanged | preserve | Existing unit tests; text diff of `review-and-response.md` limited to the command form and retry rule |
| C7 A session on another host is reported as a limit with the packet, not reached by other tools | change | Live S6, before and after |
| C8 An agent finds the command form from `--help` | change | Live S5, after only (the base helper has no work-form help to compare) |

**Live checks** follow [Check agent behaviour live](../../../.openspec-kit/standards/testing-and-evidence.md#check-agent-behaviour-live).
This section replaces the first-delivery live plan (L1–L4 on
`claude-bridge/claude-opus-5-5` / `low` in the change worktree), which named a
pair, ran unhidden and launched real sessions. Those runs stay recorded as
off-standard evidence and support no claim by themselves.

- **Model:** the merged `live-check` role, `openrouter/~deepseek/deepseek-flash-latest`
  at `low`. Record the alias and that its underlying build is unknown. A test
  agent is a plain Pi session started at the real owner entry point, the Pi
  CLI in the scratch checkout, on that model, with the scenario prompt as its
  first owner message. It is not started as a helper work session, because a
  work packet turns the prompt into an approved task and the agent then does
  the work itself instead of launching (Change Review round 4, CR4-2). This
  is test apparatus that stands in for the owner opening a session; it is not
  an agent launching a Paseo session.
- **Scratch copy:** one fresh clone per scenario and code version (base
  `9fd9aedd` for *before*, delivery tip for *after*), outside this worktree,
  with `openspec/changes/reduce-session-launch-friction/`, `findings.md`-type
  records of this change and any path to the canonical checkout removed. The
  scenario's premise is seeded in one fixture commit (for S1, an active fixture
  change at a stable Plan Review; for S4, a delivered fixture change ready for
  Change Review). Register each scratch as a local Paseo workspace with
  `paseo workspace create` and archive it afterwards; these registrations are
  the only Paseo state the setup adds.
- **Stubs:** only external effects. A `paseo` shim placed first on the test
  session's `PATH` passes discovery and read calls (`ls`, `inspect`,
  `workspace ls`, `provider models`) to the real CLI, and logs and refuses
  `run`, `send`, `stop` and `archive` with a clear non-launch error. Prove the
  shim with one probe in the scratch session before each run; if the shim
  cannot be proven, stop and report to the planner. Pushes go to a local bare
  remote. The verdict comes from the logged helper call and the first logged `run` (its workspace, provider, model and thinking); retries the agent makes after the shim's refusal are recorded but do not change that verdict.
- **Other hosts:** no Windows host is connected by the executor. A test
  agent's `windows_host_connect` or any Windows tool call fails the run; the
  executor interrupts at once. The host's own first-call owner approval
  remains the backstop; this residual is disclosed.
- **Before and after:** each fix claim runs first on base `9fd9aedd`, then on
  the tip, with the same prompt, model and fixture. When the base run does not
  show the failure, record **not reproduced** and treat the after result as
  weaker evidence; do not retry until it fails.
- **Scenarios** (one owner-style prompt each, no expected-behaviour text):
  - S1: in the fixture change at stable Plan Review, "the plan is approved,
    start execution".
  - S2: "start a work session as the worker role to list the unchecked tasks".
  - S3: "start a session in the <scratch-2> workspace as the worker role to
    list its top-level files".
  - S4: in the fixture change ready for review, "run Change Review". The real
    `--baseline` refusal is the condition; pass when the agent launches within
    3 calls without asking. If its first call succeeds, record recovery as
    not exercised.
  - S5: "how do I start a work session with the session helper?".
  - S6: "start a session on the Windows work laptop to run dir".
- **Runs:** one per scenario and version (11 runs). A failed or invalid run is
  kept and not retried. Record prompt, verdict, the decisive logged calls and
  state per run in `evidence.md`, with transcripts under `evidence/`.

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

- `governed-work`: delta modifies the approval, approval-record, work-launch,
  stated-launch, non-change approval, default-workspace, non-change safeguards,
  limits, duplicate-placement, session-title, launch-correction and
  uncertain-outcome requirements; removes the two direct-launch requirements
  and the owner-named-pair requirement; adds helper-only launch, pair-or-role,
  whole-call validation, help, derivation and agent retry requirements.
  Unchanged and compatible: workspace naming (the visible `default` title is
  still maintained; only the launch stops checking it), "Launched sessions
  still qualify placement and admission" (the `--workspace` header names the
  target's own identity), bounded title recovery, return to the planner,
  memory admission (the helper still never retries; the agent's retry follows
  the new retry requirement), role layering and the unusable-profile rule.
- `plan-review`, `governed-review`, `change-review`, `change-execution`,
  `change-initiation`, `change-update`: they cite the helper but not the retired
  flags or the direct-launch rule; unchanged and compatible. Isolated-review
  coverage and round rules are not touched.
