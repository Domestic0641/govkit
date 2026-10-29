## 1. Helper

- [ ] 1.1 Confirm the installed Paseo CLI accepts `--label osgk-launch=<value>` on `run` and `ls --all --json --label` filtering with the chosen value form; record the command and result in `evidence.md`.
- [ ] 1.2 In `.openspec-kit/lib/session-handoff/launch.mjs`, add `launchKey(...)` and `priorLaunches(run, key, cwd)` and the `launchKey`/`repeatApproval` options on `launchSession` per design decisions 1–2 (refuse `launch-already-made` with `priorSessions`; listing failure refuses `launch-history-unavailable`; key appended to labels).
- [ ] 1.3 Pass the review key from `.openspec-kit/lib/session-handoff/review.mjs` and the entry key from `startLifecycle` in `paseo.mjs` for non-work starts; forward `repeatApproval` and report it in results (design 3).
- [ ] 1.4 Add `--repeat-approval` to `FLAGS`, fields and usage in `.openspec-kit/bin/session-handoff.mjs` (design 4).
- [ ] 1.5 Add `stdio: ['ignore', 'pipe', 'pipe']` to both `run` builders (`paseo.mjs`, `review.mjs`) (design 5).

## 2. Documentation

- [ ] 2.1 In `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch, add two sentences: `start` refuses a repeat of the same key with `launch-already-made`; re-run only with the owner's `--repeat-approval` words, never by retrying. Keep existing wording otherwise.

## 3. Tests and evidence

- [ ] 3.1 In `tests/session-handoff.test.mjs` with stubbed `run`: same-key review start refused with prior id; same-key lifecycle start refused; `--repeat-approval` launches and is reported; different round/checkpoint launches; listing failure refuses; `--work` not keyed.
- [ ] 3.2 Test that a `run` builder with a child writing to stderr leaves the helper's stdout as one parseable JSON (spawn `session-handoff.mjs` with a stub launcher or unit-check the `stdio` option).
- [ ] 3.3 Run `node --test tests/session-handoff.test.mjs`, the full `npm test`, and `openspec validate guard-repeated-session-launch --strict`; record results in `evidence.md`.
