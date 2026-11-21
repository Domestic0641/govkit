# Evidence: routing-adapter (R2a)

## Human Acceptance summary

_(written at task 8.2)_

## Evidence log

Paths are under `openspec-kit2/` (K). Baseline at 247f0911a: `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` all pass (0 problems).

### 1.1 label direction key
- `node -e` on `parseLabel`/`labelText`/`sessionName`: a GOVERNED label with `direction:` parses, prints it, and the session name omits it; an unknown key and `direction` on DIRECT are refused. Limit: formal checks are task 1.5.

### 1.2 `--owner` on a start
- `start` refuses a start from no label without `--owner` (`needs-direction (owner-action)`); with it the label holds `direction` and the state `pendingDirection`. A session labelled for the target keeps its label's direction. Existing `check-actions` starts now pass `owner:`/`--owner`; `node bin/check-actions.mjs` → 0 problems. The refusal and storage cases are checked in task 1.5.

### 1.3 `Osgk-Direction` trailer
- `message()` takes `direction` (and `destination`, used by group 3) and emits `Osgk-Direction:` after `Osgk-Session`; `route` passes `state.pendingDirection` on the first commit and drops it from the stored state with `pendingContext`. `check-actions` → 0 problems; the trailer and its single appearance are checked in task 1.5.

### 1.4 Admission verifies the direction
- `directionCheck` in `lib/action-admission.mjs` (called from `admit` through `direction: {text, target}`): `route <commit>` must name a commit reachable from the ideas ref or the change's branch whose trailers have `Osgk-To`/`Osgk-Target` for the started action and target, or `Osgk-Destination: <target> <action>`; `follow-up <id>` must be a committed, `open` or `done` follow-up whose `for:` is the target (or a `new idea:`). Failure → `direction-unverified (stop)`. `start` calls it only when the stored state has `directionToCheck` (set at launch with `--direction`); the next stored state drops it, so later starts rest on the label.
- Route-started sessions: `session start --direction "route <commit>|follow-up <id>"` puts it in the label and `pendingDirection`/`directionToCheck` in the state; `route`'s return and fresh paths pass `route <commit>` after the commit (`doReturn` takes `--direction`).
- `check-actions`, `check-session`, `check-interface` pass (0 problems) after the start calls that begin from no label were given `owner`. The accept and refuse cases are checked in 1.5.

### 1.4a `--owner` validation
- `main(['idea.intent','one','--owner', w])` refuses a newline, a control character, an `Osgk-` prefix (any case, leading space) and empty words with `bad-option (retry-safe)`; ordinary words go on (to the no-session refusal outside a session). Formal case in 1.5.

### 1.4b F helper `admission`: the limit
- F's helper `admission` now names the idea markers (`ideas/<slug>/idea.md`, the ledger's disposition) in place of the roadmap and improvement markers, says the owner's words are recorded in the label and the first route commit's `Osgk-Direction`, and states that they are recorded, not verified (RF8); the closing "until roadmap item R2" sentence now says G3 is built as record-and-review by R2a. The helper is a command section: the placement tables cover actions, rules, topics and facts only, so no trace row. `trace.mjs check` 0 problems; `check-framework` no failure.

### 1.5 Checks for Automated Evidence 5
- `check-actions.mjs` group 18: `needs-direction` without `--owner` (nothing written); label and state hold the words; the first route commit carries `Osgk-Direction`, a later one does not, the label keeps it; a labelled start needs no `--owner`; a route-started session is accepted once and a commit routing elsewhere, a non-route commit, an unknown commit or a non-hash is `direction-unverified (stop)`; follow-ups open pass, unconfirmed, for another target, or missing are refused; bad `--owner` values refused `bad-option`. Passes.
- `check-session.mjs` group 19: `session start --direction` bad values and a missing `--target` are refused `bad-option` with no agent started; a good value starts. Passes.
