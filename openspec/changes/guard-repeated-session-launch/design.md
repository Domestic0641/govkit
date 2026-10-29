## Context

Launches go through `launchSession` (`.openspec-kit/lib/session-handoff/launch.mjs`), called by `startLifecycle` (`paseo.mjs`) and the review start (`review.mjs`). `launchSession` already passes `paseoLabels` as `--label` pairs, and `paseo.mjs` already lists sessions by label (`ls --all --json --label ...`) for role lookup. Both callers build `run` with `execFileSync` without `stdio`, so child stderr is inherited.

## Decisions

1. **Key label.** `osgk-launch=<change>:<key>:<checkpoint>` where key is `review-<plan|change>-r<round>` or the entry name (e.g. `osgk-change-execute`). Built by one helper `launchKey(...)` in `launch.mjs`. Paseo label values must stay within Paseo limits; if the value would exceed the CLI's accepted form, use the first 12 checkpoint hex characters. The executor confirms the accepted label syntax against the installed Paseo CLI before coding and records it in evidence.
2. **Check placement.** A new `priorLaunches(run, key, cwd)` in `launch.mjs` runs `ls --all --json --label osgk-launch=<value>` and keeps entries whose realpath cwd matches. `launchSession` takes optional `launchKey` and `repeatApproval`; when `launchKey` is set and `priorLaunches` is non-empty and `repeatApproval` is absent it returns `{ status: 'refused', reason: 'launch-already-made', priorSessions }` before `validatePair`'s launch. A listing error returns `refused` `launch-history-unavailable`. The key label is appended to `paseoLabels`.
3. **Callers.** `review.mjs` passes the review key; `paseo.mjs` passes the entry key for non-work starts. In the Plan/Change Review return-to-planner path (`packet-delivered-to-planner`), no session is launched, so no key applies; unchanged.
4. **CLI flag.** `--repeat-approval` maps to `repeatApproval` in `session-handoff.mjs` FLAGS and fields; results include `repeatApproval` when used. Usage text updated.
5. **Stderr.** Both `run` builders add `stdio: ['ignore', 'pipe', 'pipe']`. `execFileSync` then attaches stderr to thrown errors (already read by `isTitleRejection`) and discards it on success.

## Alternatives rejected

- Adopt the earlier session: finished reviews are stopped and archived; returning their text reliably would add scope.
- State file/registry: duplicates durable Paseo labels.
- Marker-based detection: the attempt marker is random per call, so it cannot see an earlier call.

## Risks

- Sessions launched before this change have no key, so a repeat of a pre-change launch is not detected. Accepted.
- A legitimately refused or failed earlier launch blocks re-run until owner approval; the refusal names `--repeat-approval` as the recovery.
