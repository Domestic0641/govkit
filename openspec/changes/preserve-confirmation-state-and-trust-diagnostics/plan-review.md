# Plan Review

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the same session.
- **Placement:** `change/preserve-confirmation-state-and-trust-diagnostics`
  at `1c646e59`, base `main@7b83bbb5`, clean worktree.
- **Readiness:** `isPlanningComplete: true`; strict validation passed.
- **Practice archive:** `passed` against `main`; no paths or whitespace findings.
- **Coverage / rigor:** `new` / Focused (runtime state rules and a new
  diagnostic surface). Automatic Focused review on new coverage → isolated Stage 1.
- **Reviewer:** owner-named `claude-bridge/claude-opus-5-5`, `medium`
  ("approve opus 5.5 low for planning + opus 5.5 medium for review.").
  `paseo-session: contained (pi-reviewer)`, session `17cb0ab2-4258-4ffd-8cf4-1bbaf56643a6`;
  requested and observed identity match; repository post-check completed
  (cannot detect pushes or writes outside the worktree). Result validated, usable.

### Stage 1 findings (summary)

1. D1 alone can't keep the earlier state: the refusal's own `error`
   invocation record makes `projectHistory` return no state
   (`working-session.mjs:38`).
2. D1's change to the `invocation === null` path would stop invalidating an
   unrecorded valid determination; no refusal reaches that path.
3. "Served refusal" covers every caught failure, including fact/source/internal
   failures whose outcome is uncertain.
4. Trust lookup misreports: missing `trust.json` is Pi's empty store; `null`
   values are skipped by Pi; trust from `--approve`, extensions, session-only
   trust or `defaultProjectTrust` leaves no saved key.
5. The owner `/trust` prompt is not followable as written: Pi offers only the
   current directory or its immediate parent, from the session's own cwd.

Full reviewer output is preserved in the session result; reviewer limitations:
static reading only, Pi trust code read from the installed bundle.

### Stage 2 dispositions

Each finding was checked against the code (`working-session.mjs:38,66`,
`action.mjs:108-112`, `index.ts:498-507`, `targets.mjs`). All are accepted.

| Item | Disposition | Class | Correction |
| --- | --- | --- | --- |
| 1 | Accepted | Plan defect, realization | A classified refusal appends no `osgk.action` entry, mirroring rejected argv. History contract unchanged. |
| 2 | Accepted | Plan defect | Leave the `invocation === null` path unchanged; add a control. |
| 3 | Accepted | Plan defect | Name the non-invalidating refusal codes exactly; all others keep invalidating. |
| 4 | Accepted | Plan defect | Missing file = no saved decision; skip `null`; read global `defaultProjectTrust`; word the message as "no saved Pi trust decision covers". |
| 5 | Accepted | Plan defect | `piTrust` reports the suggested folder; the owner runs `/trust` in the destination session, choosing "Trust parent folder"; one prompt per provisioning; `declined` is reported, not re-prompted. |

**Protected-meaning effect.** None. The confirmed outcome, scope, boundaries,
packet use and standalone route are unchanged; the corrections make the plan
achieve them. Minimum-sufficiency: item 1's no-record choice is smaller than a
new result kind and needs no history-contract delta; item 4 adds one settings
read instead of guessing; nothing is added beyond the confirmed scope.

**Route.** Change Update in this session → Plan Review Round 2.
**Affected paths:** `proposal.md`, `design.md`, `tasks.md`,
`specs/agent-action-runtime/spec.md`, `specs/change-initiation/spec.md`.
