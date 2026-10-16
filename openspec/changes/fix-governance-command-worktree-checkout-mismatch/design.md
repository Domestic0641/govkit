# Design

## Context

`nativeContext(root, env)` in `.openspec-kit/lib/agent-action-runtime/session.mjs`
validates the Pi action envelope in one combined condition. The last clause,
`realpath(context.cwd) !== realpath(root)`, is the session-to-checkout binding.
Every failure in that condition returns the same
`'Unverified native identity or worktree; establish fresh.'` reason.
`beginConfirmationAttempt` in `interfaces.mjs` then throws a bare
`Error('osgk-confirmation-transport-unqualified')`. `commandFailure` in
`.openspec-kit/config/agent-actions/governance/command.mjs` already returns
`error.fix` when present, so a fix attached to the error reaches the agent
without other changes.

The binding is correct and stays. Pi stores the frame in the session's history,
and pre-model reminders read facts from the session's starting checkout. The
defect is that the rule is unstated and the error hides it.

## Goals / Non-Goals

**Goals:** a mismatch names both checkouts and the fix; agents sent into a
worktree are told where governance commands run.

**Non-Goals:** accepting linked worktrees, redirecting, or changing other
refusal causes.

## Decisions

### 1. Split the directory check out of the combined condition

Keep the combined shape check unchanged except for removing the `realpath`
clause. After it passes, compare `realpath(context.cwd)` with `realpath(root)`.
On mismatch return `unavailable(...)` with a reason of the form:

`Checkout mismatch: this session is bound to <session cwd>, but this command ran in <root>. Re-run governance commands from <session cwd>; keep worktree work in the worktree by command working directory.`

Also return `checkoutMismatch: {sessionCwd, root}` on that result so callers do
not parse prose. Use the realpath values. The shape check must pass first, so
an untrusted envelope cannot inject an arbitrary path through `cwd` before
validation. Other failures keep their existing reasons.

`native.reason` also feeds `recording.reason` in `action.mjs` (rendered as
"History recorded: false. <reason>") and the facts collector in `facts.mjs`.
The mismatch reason will therefore appear on any governance output produced
from a mismatched checkout, not only on the transport refusal. This is
intended: it is the same diagnosis at every place the session's binding is
checked.

### 2. Carry the reason on the transport refusal

In `beginConfirmationAttempt`, when `native.verified` is false, throw the same
`osgk-confirmation-transport-unqualified` message and `code`, with
`fix` set to `native.reason` when `native.checkoutMismatch` is present. Other
unqualified causes keep the generic `commandFailure` fix. The code string stays
the same, so existing callers and wrapper classification are unaffected.

### 3. State the rule where agents are sent into a worktree

One short rule, linked rather than repeated:

- `.openspec-kit/templates/agents-block.md` line 6: replace "run repository-root `./osgk
  governance.confirm-frame`" with wording that says to run it from the root of
  the checkout where the session started, even when work happens in a
  worktree. Keep the rest of the sentence.
- `.openspec-kit/standards/workflow-rules.md`, in the paragraph ending
  "these change-session equality checks do not apply": add one sentence that
  governance commands still run from the session's checkout.
- `.agents/skills/osgk-roadmap-develop/SKILL.md` (the "operates in the
  qualified roadmap worktree by command working directory" sentence) and
  `.openspec-kit/standards/harness-workspaces.md` ("Otherwise the current
  session operates there by command working directory."): append the same
  exception clause.

The root `AGENTS.md` managed block is a generated copy of the template, and the
catalog pages may include rule text from the standards. Do not hand-edit
either. After all documentation edits, run
`node .openspec-kit/bin/generate-agent-action-catalog.mjs` once and commit its
output.

### 4. Smallest complete proof

Extend the existing `nativeContext` assertion at
`tests/agent-action-runtime.test.mjs:299` (`cwd:'/another'`): assert the
mismatch reason and `checkoutMismatch` fields, and that a malformed envelope
keeps its old reason. Assert once that a rendered result from a mismatched
checkout shows the mismatch reason after "History recorded: false.". Add one `beginConfirmationAttempt` case with a private
temporary transport directory and a mismatched `cwd`, asserting the code, the
`fix` and that no attempt directory was written. No new fixture or test group;
the `docs/testing.md` row for this group is unchanged because its purpose,
setup and trigger already cover native verifier causes.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `.openspec-kit/templates/agents-block.md` | Decision 3 wording | 2.1 |
| Root `AGENTS.md` managed block and `.openspec-kit/docs/generated/**` | Regenerated only, never hand-edited | 2.4 |
| `.openspec-kit/standards/workflow-rules.md` | One sentence, Decision 3 | 2.2 |
| `.agents/skills/osgk-roadmap-develop/SKILL.md`, `.openspec-kit/standards/harness-workspaces.md` | Exception clause, Decision 3 | 2.3 |
| `docs/testing.md` | Unchanged | none |

## Risks / Trade-offs

- **Diagnostic shows local paths.** The spec's sensitive-text scenario concerns
  what the native wrapper retains after cleanup. These paths are the calling
  agent's own checkouts, returned to that agent, and are needed for the fix.
  Plan Review should confirm this reading.
- **Template drift.** The generator's `--check` fails if the root block or
  catalog pages are out of step; 3.1 runs it.

## Migration Plan

None. The error code is unchanged; only its fix text and the new result field
are added.
