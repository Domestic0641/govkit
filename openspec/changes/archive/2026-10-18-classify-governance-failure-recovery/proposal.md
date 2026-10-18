## Why

Automatic Governance failures in the Pi extension mostly reach the agent as
the same generic paragraph under `osgk-context-projection-unavailable`
(`.openspec-kit/pi/package/extensions/index.ts`, `failureDelivery` and the
`context` catch). Only `osgk-context-source-changed` keeps its own name. Several
different checks throw the same `osgk-context-binding-changed`. Each failure
also sets `historyUncertain`, so an unrecoverable failure usually triggers a
follow-on `osgk-context-receipt-uncertain` that hides the original cause.

The agent therefore can't tell a failure it can recover from in-session from
one that needs a new session, the owner, or a full stop. In the source session
(`01a14735`), the Governance rules template
(`.openspec-kit/templates/agents-block.md`) changed after the session loaded
its rules. `qualifiedKernel` then failed every later message with the generic
error. The only remedy, a new session, was found only by reading the code.

## What Changes

- When the rules a session loaded have diverged from the template, warn and
  continue, pointing the agent to the template for the latest instructions
  (design D0). Fail only when OSGK rules were never loaded.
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
- Add class and fix text to the three tool-error failures:
  `osgk-native-bash-overlap-unsupported`, `osgk-bash-settings-unreadable` and
  `osgk-native-input-rejection-context-mismatch`.
- Extend `confirmationFailureDetails` with a class. Don't add a second
  registry.
- Document the classes in `.openspec-kit/docs/governance-confirmation.md`.

**Unchanged:** every other safeguard. No failure gains permission. The only
refusal that becomes allowed is D0's: diverged rules warn and continue. Reuse suppression, `historyUncertain` and
source-change handling keep their current behavior. The class is advice to
the agent, not an automatic recovery controller.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governance-action-qualification`: diverged loaded rules warn and continue
  (modifies "Dynamic rule omission requires matching actual loaded context"
  and "Loaded and current policy mismatches refuse and hashes grant no
  authority").
- `governed-work`: diverged loaded rules warn and continue (modifies
  "Generated kernel presence supplies neither state nor authority" and
  "Missing context stops effects and the kernel grants no authority").
  Added after Change Review round 3 with owner approval ("approve",
  2026-10-17).
- `agent-action-runtime`:
  - diverged loaded rules warn and continue (modifies "Generated stable
    rules preserve complete effective instructions" and "Essential later
    context comes from loaded policy or qualified recovery");
  - automatic failure guidance names the cause, class and fix;
  - follow-on failures name their origin.

## Impact

- `.openspec-kit/pi/package/extensions/index.ts` (the only runtime file).
- `tests/pi-extension.test.mjs` and `tests/agent-action-runtime.test.mjs`
  (which holds every current `osgk-context-projection-unavailable`
  assertion).
- `.openspec-kit/docs/governance-confirmation.md` and possibly
  `.openspec-kit/docs/install-or-upgrade.md`.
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

**Plan Review round 2 owner decision.** The agent asked whether "older
complete rules" should be checked by heading or by exact match with rules
verified earlier. The owner called this overbuilding: "Couldn't that just be
a message saying warning? They're diverged. Please read the template for the
latest instructions … Continue unless there's a real problem." The plan now
warns and continues on divergence. The only failure left is the real
problem: OSGK rules not loaded at all.

**Post-stable owner decision.** Asked which classes would be annoying, the
owner approved two changes:

- unresolved confirmation and preparation failures become `re-establish`
  (once, then `stop`);
- native interruption becomes `owner-action`.

The owner then approved ("Ok approve") the automatic runtime reload for
`loaded-definition-mismatch` (design D6), with `new-session` as the fallback,
and approved Change Execute.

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
one class and fix), plus per-site cause values (needed because several sites share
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

### Automated Evidence 1: Diverged rules warn and continue; absent rules fail

Before any production edit, a `tests/pi-extension.test.mjs` fixture
establishes a qualified delivery, edits the fixture template's
working-mode-guidance section and sends the next owner message. Against the
unchanged code, record the delivered failure. After the change:

- the same sequence delivers normal instructions that start with the
  divergence warning, and reuse continues;
- the manual-recovery path in the diverged state also carries the warning;
- a system prompt without the managed-block marker delivers
  `osgk-context-binding-changed` / `system-prompt-missing` / `new-session`,
  and reuse stays suppressed.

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
  - `re-establish`: input-rejection context mismatch (tool error);
  - `new-session`: session or worktree changed;
  - `owner-action`: native interruption;
  - `re-establish`: an unresolved confirmation attempt, proven by the same
    restoration fixture;
  - `stop`: body over 64 KiB, history over 4096 entries.

### Automated Evidence 3: Follow-on attribution is bounded

- After a preparation failure, the agent-visible delivery is the original
  failure, and a following `receipt-uncertain` names its origin.
- After a successful re-establishment, a later unrelated failure names no
  stale origin.

### Automated Evidence 4: Safeguards and privacy preserved

- The existing suites pass. The only assertion edits allowed are:
  - code-string changes from `osgk-context-projection-unavailable` to the
    real code;
  - the kernel test in `tests/agent-action-runtime.test.mjs`, renamed "a
    session without the loaded managed block blocks…": it has no stale
    case, so only its code string and name change; the stale case is covered
    by the new Automated Evidence 1 tests. Each edited assertion keeps its fail-closed meaning (reuse
  suppressed, `osgk.cgf-failed` recorded), and `evidence.md` lists every
  edited test.
- One assertion shows no raw exception text or path in delivered text or
  `osgk.cgf-failed`.
- Strict `openspec validate`, local links and `git diff --check` pass.

### Automated Evidence 5: Runtime reload

A fixture edits a nested runtime module after qualified delivery and
triggers `loaded-definition-mismatch`:

- with D6, delivery continues with the runtime warning and uses the edited
  code;
- otherwise, the drop is recorded, and the row stays `new-session` with its
  fix.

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
  failure or divergence warning, and the owner reviewing why it stopped.
- **Add:** in `.openspec-kit/docs/governance-confirmation.md`
  `## Manual confirmation and recovery`, a "Recovery classes" subsection. It
  states:
  - what each class means and what the agent does next;
  - that diverged rules warn and continue, with the template holding the
    latest instructions;
  - that follow-on failures name their origin.
- **Correct** in `governance-confirmation.md`:
  - `:136-138` ("do not mix stale loaded policy with new source"): say that a
    diverged session is warned and pointed to the template, and keep the
    proof caution for self-development;
  - `## Self-development limitation` (`:576`, "mismatch with policy loaded at
    session initialization"): say it now produces the divergence warning,
    not a refusal.
- **Check** `.openspec-kit/docs/install-or-upgrade.md`
  `## Manual confirmation and recovery`. Correct any local text that implies
  a refusal on divergence; otherwise record "no change needed" in
  `evidence.md`.
- **Durable owners:** the `FAILURE_RECOVERY` table in `index.ts` and the
  accepted specs. The documentation summarizes them and doesn't copy the
  table row by row.
- Apply the documentation writing rules.
