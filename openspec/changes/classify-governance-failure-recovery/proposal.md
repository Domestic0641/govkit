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

- Give each `osgk-context-binding-changed` throw site a finite, private
  `cause` value, such as `system-prompt-mismatch` or `history-rewritten`. The
  code stays the same.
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

**Unchanged:** every safeguard. No failure gains permission. Nothing currently
refused becomes allowed. Reuse suppression, `historyUncertain`, the
loaded-kernel check and source-change handling all keep their current
behavior. The class is advice to the agent, not an automatic recovery
controller.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `agent-action-runtime`: automatic failure guidance names the specific
  cause, a recovery class and a fix. Follow-on failures name their origin.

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

### Automated Evidence 1: The system-prompt mismatch is reproduced and classified

Before any production edit, a `tests/pi-extension.test.mjs` fixture
establishes a qualified delivery. It then changes the working-mode-guidance
section of the fixture's `agents-block.md` so that it no longer matches the
system prompt, and sends the next owner message. Against the unchanged code,
record that the agent sees `osgk-context-projection-unavailable`. After the
change, the delivered text names `osgk-context-binding-changed`,
`system-prompt-mismatch`, class `new-session` and a fix that says to start a
new session. Reuse stays suppressed.

### Automated Evidence 2: One focused case per class

Each class has one test that checks the delivered code, cause, class and fix.

- `retry-safe`: overlapping Bash calls.
- `re-establish`: rewritten history (`coveredUsers` mismatch).
- `owner-action`: unreadable Bash settings.
- `stop`: body over 64 KiB.

`new-session` is covered by Evidence 1.

### Automated Evidence 3: Follow-on failures name their origin

After the Evidence 1 failure, the following owner message produces a
`receipt-uncertain` delivery (or the same binding failure). Either way, the
delivered text names the original code and cause.

### Automated Evidence 4: Safeguards and privacy unchanged

- The full existing `tests/pi-extension.test.mjs` and
  `tests/agent-action-runtime.test.mjs` suites pass unchanged.
- One assertion shows that no delivered text or `osgk.cgf-failed` entry
  contains raw exception text or paths.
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

Update `.openspec-kit/docs/governance-confirmation.md` in two places:

- Under `## Manual confirmation and recovery`, add a short "Recovery classes"
  subsection: the five classes and what the agent does for each.
- Note that a follow-on failure names its origin.

The table in design D2 is the source; the documentation summarizes it and
links to no code lines. No other documentation changes. Apply the
documentation writing rules.
