## Why

Automatic Governance failures in the Pi extension mostly reach the agent as
the same generic paragraph under `osgk-context-projection-unavailable`
(`.openspec-kit/pi/package/extensions/index.ts`, `failureDelivery` and the
`context` catch). Only `osgk-context-source-changed` keeps its own name. Six
different checks throw the same `osgk-context-binding-changed`. Each failure
also sets `historyUncertain`, so an unrecoverable failure usually triggers a
follow-on `osgk-context-receipt-uncertain` that hides the original cause.

The agent therefore can't tell a failure it can recover from in-session from
one that needs a new session, the owner, or a full stop. In the source session
(`01a14735`), the managed `AGENTS.md` block was edited after the session
started. `qualifiedKernel` then failed every later message with the generic
error. The only remedy, a new session, was found only by reading the code.

## What Changes

- When a session loaded an older, complete version of the Governance rules,
  continue under those loaded rules with a notice instead of failing (design
  D0). Fail only when the rules are absent from the session.
- Give each `osgk-context-binding-changed` throw site a finite, private
  `cause` value, such as `system-prompt-missing` or `history-rewritten`. The
  code stays the same. The cause also survives the `prepareDelivery` catch.
- Add one finite recovery table in `index.ts`. It maps each automatic failure
  code (and cause, where applicable) to a recovery class and a specific fix.
  The classes are `retry-safe`, `re-establish`, `new-session`, `owner-action`
  and `stop`.
- Make `failureDelivery` render the real code, cause, class and fix instead of
  collapsing to `osgk-context-projection-unavailable`. Keep its existing safety
  paragraph unchanged.
- Make a follow-on `receipt-uncertain` name the earlier failure that caused
  it.
- Add class and fix text to the two tool-error failures,
  `osgk-native-bash-overlap-unsupported` and `osgk-bash-settings-unreadable`.
- Extend `confirmationFailureDetails` with a class. Don't add a second
  registry.
- Document the classes in `.openspec-kit/docs/governance-confirmation.md`.

**Unchanged:** every other safeguard. No failure gains permission. The only
refusal that becomes allowed is D0's: an older, complete set of loaded rules,
which continues under those rules. Reuse suppression, `historyUncertain` and
source-change handling keep their current behavior. The class is advice to
the agent, not an automatic recovery controller.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`:
  - older loaded rules continue with a notice (modifies "Generated stable
    rules preserve complete effective instructions");
  - automatic failure guidance names the cause, class and fix;
  - follow-on failures name their origin.

## Impact

- `.openspec-kit/pi/package/extensions/index.ts` (the only runtime file).
- `tests/pi-extension.test.mjs`.
- `.openspec-kit/docs/governance-confirmation.md`.
- No CLI, schema, persistent store or public interface change. The
  `osgk.cgf-failed` entry gains an optional bounded `cause` field.

## Confirmed outcome and authority

Outcome confirmed by the owner in Pi session `01a14735`:

> When an automatic Governance failure happens, the agent learns the specific
> cause and a recovery class, and can act on it without guessing.

The owner said "Route to a new change immediately", received the
standalone-route disclosure and the protected-meaning preview (outcome, class
table, scope, unchanged safeguards and the rejected simpler alternative), then
replied "approve". The owner then approved fast-forwarding local `main` to
`c424fb5c` and the launch of this session. Planning confirmation grants no
implementation authority.

**Plan Review round 1 owner decision.** After the review findings, the owner
asked why the instructions-changed failure can't be recovered and what the
risk of ignoring it is. The agent explained the two cases: rules missing from
the session, and an older complete version loaded. It recommended continuing
under the loaded rules with a notice in the second case, keeping the failure
for the first, classing the 4096-message bound and native interruption as
`stop`, and requiring proof for every `re-establish` class, with any failing
row becoming `new-session`. The owner replied "Agree".

**Roadmap relationship: standalone.** None of the three active roadmaps covers
failure diagnostics. `cli-agent-actions` item 1 (confirmation runtime) is
done. The owner decided on standalone after disclosure of the following:

- **Sequencing:** plan now, implement after the two overlapping changes merge.
  Both have since merged and are archived:
  `2026-10-17-preserve-confirmation-state-and-trust-diagnostics` and
  `2026-10-17-fix-governance-command-worktree-checkout-mismatch`. The base
  `c424fb5c` includes both, so the condition is met.
- **No roadmap effect:** nothing is changed or advanced.

**Baselines.**

- *Outcome baseline:* fix only the message for the system-prompt mismatch. The
  owner rejected this because the request was for all failures at once, and
  the shared generic message is the actual cause.
- *Plan baseline:* a per-site message string with no classes. Rejected because
  the agent still couldn't distinguish "retry" from "new session" from "stop"
  without parsing prose.

**Retained complexity:** one finite table (needed so every code has exactly
one class and fix), plus per-site cause values (needed because six sites share
one code). No registry, counter, store or controller.

## Origin and packet scan

The origin is the Pi session `01a14735` investigation (Change Review of
`isolate-direct-side-work`). It found that `qualifiedKernel` compares
`agents-block.md` on disk with the system prompt loaded at startup, then
inventoried every automatic failure.

Packet scan at `c424fb5c`. Active packets:

- `bugs/resume-completion-after-unrehearsed-archive`
- `features/add-bounded-cheap-classifier`
- `features/cross-platform-line-endings`
- `features/documentation-family-authoring-in-planning`
- `features/optimize-harness-context-compaction`
- `features/windows-paseo-workspaces-and-session-handoffs`

All six are unrelated to automatic failure diagnostics. None is used or
changed. `preserve-working-state-after-refused-confirmation` was already
adopted and archived by its change.

## Evidence and Acceptance Plan

### Automated Evidence 1: Older loaded rules continue; missing rules fail

Before any production edit, a `tests/pi-extension.test.mjs` fixture
establishes a qualified delivery, edits the fixture template's
working-mode-guidance section and sends the next owner message. Against the
unchanged code, record the delivered failure (expected:
`osgk-context-receipt-uncertain` or `-projection-unavailable`). After the
change:

- the same sequence delivers normal instructions with the older-rules notice,
  and reuse continues;
- a prompt with the kernel headings removed delivers
  `osgk-context-binding-changed` / `system-prompt-missing` / `new-session`,
  and reuse stays suppressed;
- a prompt with a duplicated kernel heading also fails closed.

### Automated Evidence 2: Classes are correct and recoveries work

- **Per-site causes:** extend the existing table-driven variants in
  `tests/agent-action-runtime.test.mjs` (the compaction and kernel predicate
  cases) to assert the bounded `cause` on `osgk.cgf-failed` for every
  binding throw site.
- **Restoration:** for each `re-establish` cause, a fixture shows that one
  `governance.confirm-frame` re-establishment restores qualified delivery on
  the next message. A row that fails becomes `new-session` (design D2), and
  the result is recorded.
- **One case per remaining class:**
  - `retry-safe`: Bash overlap;
  - `owner-action`: unreadable settings;
  - `stop`: body over 64 KiB, history over 4096 entries, native interruption.

### Automated Evidence 3: Follow-on attribution is bounded

- After a preparation failure, the agent-visible delivery is the original
  failure, and a following `receipt-uncertain` names its origin.
- After a successful re-establishment, a later unrelated failure names no
  stale origin.

### Automated Evidence 4: Safeguards and privacy preserved

- The existing suites pass. The only assertion edits allowed are
  code-string changes from `osgk-context-projection-unavailable` to the real
  code. Each edited assertion keeps its fail-closed meaning (reuse
  suppressed, `osgk.cgf-failed` recorded), and `evidence.md` lists every
  edited test.
- One assertion shows no raw exception text or path in delivered text or
  `osgk.cgf-failed`.
- Strict `openspec validate`, local links and `git diff --check` pass.

### Limitations

Fixtures exercise the extension's handlers, not a live Pi model. Wording
quality is judged at Human Acceptance, not by exact-text tests. Tests assert
only the stable code, cause and class fields, plus the fact that a fix line is
present.

### Human Acceptance 1

The owner reviews the recovery table and one rendered failure message, then
accepts or rejects them.

## Documentation Plan

- **Reader:** an agent that has just received an automatic Governance
  failure, and the owner reviewing why it stopped.
- **Change:** in `.openspec-kit/docs/governance-confirmation.md`
  `## Manual confirmation and recovery`, add a "Recovery classes" subsection.
  It states what each class means and what the agent does next; that a
  session on older rules continues with a notice and a new session adopts
  the changed rules; and that follow-on failures name their origin.
- **Durable owners:** the `FAILURE_RECOVERY` table in `index.ts` and the
  accepted `agent-action-runtime` spec. The documentation summarizes them and
  doesn't copy the table row by row.
- **Unchanged:** `.openspec-kit/docs/install-or-upgrade.md` only links to that
  section and needs no change.
- Apply the documentation writing rules.
