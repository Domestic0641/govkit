# Design: honor ask-on-escalation for lifecycle launches

## Context

There are two form checks, and both call `startProblems`:

- the CLI pre-check in `bin/session-handoff.mjs`, which runs only when other
  problems already exist;
- `startLifecycle` in `lib/session-handoff/paseo.mjs`.

Both load the `launch-approval` setting only when `--approval` is absent and
pass it in as `setting`. `selectPair` in `profiles.mjs` already does the right
thing for `always-ask` (`launch-confirmation-required`) and for escalation
(`escalation-approval-required`). The only faulty refusal is the
unconditional `!approval?.ownerWords` branch in `startProblems`.

## Decisions

### D1. Relax only lifecycle starts under `ask-on-escalation`

In `startProblems`, a missing `--approval` is refused unless all of the
following hold:

- the start is a lifecycle start (not `work`, not a non-change entry);
- `setting === 'ask-on-escalation'`.

The tier is not checked here. A higher-tier selection still fails in
`selectPair` without `--escalation-approval`, and that refusal stays
unchanged.

- **Why not all starts?** Non-change and work starts always begin with a live
  owner request or a recorded job approval, as in dagster-etl, so the words are
  available. The owner's rule keeps owner words for sessions outside governed
  work.
- **Unreadable profile:** `loadProfiles` maps a missing, unknown or unreadable
  setting to `always-ask`, and `startLifecycle` leaves `setting` undefined when
  loading throws. In both cases a missing approval is still refused, so the
  rule fails closed.

### D2. Record automatic provenance in the header

When `ownerWords` is absent, `approvalText(approval, setting, escalationApproval)`
returns:

- `no launch approval needed under <setting>`, the phrase
  `composeWorkReturnPacket` already uses, so one phrase covers both;
- then `; escalation approval "<words>"` when escalation approval authorized
  the launch;
- then ` (agent note: <note>)` when `--note` is given, because the archived D1
  says a note is not authority.

With owner words the output is unchanged. `composeWorkReturnPacket` switches
to the shared helper but keeps the same text. The CLI copies `--note` into
`fields.approval` even without `--approval`. The `compose` closure in
`startLifecycle` passes `setting` and `escalationApproval` to every composer:
lifecycle launch, planner return, and non-change, which covers the named
Initiate start from another checkout (`nonChange = 'change'`). Work starts
always carry words. Example header:

`Launch approval: no launch approval needed under ask-on-escalation (agent note: plan review round 2 stable), for change demo …`

**Named Initiate from another checkout.** `startProblems` already treats
`--entry osgk-change-initiate --target <name>` as a lifecycle start. The
"Who approves which launch" table says a confirmed planning meaning covers
provisioning and the Initiate continuation, so this start follows D1 and needs
no `--approval` under `ask-on-escalation`.

### D3. Ask only when nothing covers the launch

The `approval-missing` fix text for non-change and work starts becomes:

> Pass --approval with the owner's existing request words or the recorded
> approval; ask the owner only when no request or recorded approval covers
> this launch.

The standard says the same. The owner's rule decides the split:

- an approved job or an established procedure runs on the words already given
  and never asks again;
- a session the agent starts on its own, outside governed work or an
  established procedure, needs the owner's yes.

`correctedCommand` keeps adding `--approval "<owner words>"` for these codes.
The CLI `USAGE` lines for `start --entry <osgk-skill>` and named Initiate
(`bin/session-handoff.mjs` ~12-13) show `[--approval "<owner words>"]` with
"(not needed under ask-on-escalation)". The non-change and `--work` lines keep
`--approval` required.

### D4. Partial supersession of reduce-session-launch-friction D1

D1's single `--approval` field stays the only form for owner words. Only its
"required on every start" clause changes, and only for lifecycle starts under
`ask-on-escalation`. The proposal records this. The archived change is not
edited.

## Alternatives rejected

- **B: keep D1 and change only the guidance.** The agent would quote the
  covering act's words from records. This is smaller, but it keeps a field the
  agent effectively fills in itself, which is the friction D1 meant to remove.
  The owner chose A.
- **Relax work starts too.** Rejected: this breaks the owner's rule for ad hoc
  sessions, and dagster-etl already supplies recorded approval.

## Known limitation

The accepted scenario "Escalation approval also confirms the launch" says
that, under `always-ask`, escalation approval alone permits a higher-tier
launch. `startProblems` refuses that case today because it checks only
`ownerWords`. This change does not alter that path: the owner kept
escalation unchanged, and the defect is outside `ask-on-escalation`. The
delivery handoff reports it as a candidate improvement.

## Risks

- **An agent launches a lifecycle session without any covering act.** The
  lifecycle workflows already require a confirmed plan or an approved
  transition before a launch, and the header shows that the launch was
  automatic, so the receiving session's Governance checks can see it.
  Accepted.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| An `ask-on-escalation` lifecycle start without `--approval` launches, and its header records `no launch approval needed under ask-on-escalation (agent note: <note>)` | New test in `tests/session-handoff.test.mjs` (through `main`, with the stub) |
| A named Initiate start from another checkout without `--approval` launches with the same header (no `undefined`) | New test |
| A planner return without `--approval` records `Return approval: no launch approval needed under ask-on-escalation` | New test |
| A higher-tier lifecycle start under `ask-on-escalation` with `--escalation-approval` and no `--approval` launches and records the escalation words; without escalation approval it is refused with `escalation-approval-required` | New test |
| The CLI usage shows `--approval` as optional for lifecycle starts | Assertion on `result.usage` in the help test |
| `always-ask` without `--approval` is still refused | Existing tests (lines ~2110 and ~1113) still pass |
| A higher tier without escalation approval is still refused | Existing tests for `escalation-approval-required` still pass |
| Non-change and work starts without `--approval` are still `approval-missing`, with the new fix text | Updated assertions in the existing tests (~498/509 and ~1825) |
| dagster-etl's form (`--work --task-file --model --thinking --workspace --approval --work-id`) still launches under `ask-on-escalation` | New or extended test |
| Standard and spec agree | Mechanical grep: no "Every launch passes" sentence remains; the synopses show `[--approval …]` for lifecycle starts; `openspec validate --strict` passes |

Agent-behavior surfaces: `harness-workspaces.md` changes agent behavior
because agents stop asking under `ask-on-escalation`. The proof is mechanical:
helper tests plus a text review. A live check is not needed, because the
standard only aligns its wording with the table the agents already read and
with the helper's behavior. The owner can waive this in Plan Review. All
checks are cheap unit tests. No testing guide is needed.

## Effect envelope

- Local edits and test runs in this worktree.
- `npm ci` in this worktree, lockfile-exact, writing only the untracked `node_modules/`. This is a test-environment readiness step with no global or remote effect. Up to two runs, as task 4.0 sets out.
- No publication, no remote effects, and no installs outside this worktree.

## Documentation Plan

- `.openspec-kit/standards/harness-workspaces.md`:
  - "Confirm the launch": replace the "Every launch passes…" sentence with the
    rule from D1–D3.
  - The lifecycle command synopsis in step 4: change `--approval "<owner
    words>"` to `[--approval "<owner words>"]`, with a note on when it is
    required.
  - The planner return line (~644) is already optional; leave it unchanged.
  - Non-change and work synopses: keep `--approval` required.
- `.openspec-kit/bin/session-handoff.mjs` `USAGE` (agent-visible): the two
  lifecycle lines, as in D3.
- No other documents change. The Initiate skill's "always-ask yes (passed as
  `--approval`)" sentence is already correct.
