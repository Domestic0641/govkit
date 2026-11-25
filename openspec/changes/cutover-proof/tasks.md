# Tasks: cutover proof (item C7a)

The short names are those in [`proposal.md`](proposal.md) and [`design.md`](design.md): **K**, **F**, **v1**, **T**, **V**, **R**, **R2b**, **C6**, **W1**, **`<C>`**, **A**, **the pair**, **the base**, **the source**, **the brief**, **P** and **G**. Run every command from the repository root of this worktree unless a task says otherwise.

**Rules for the whole delivery**

- Design decisions D1 to D22 are the specification. Anything they do not settle returns to the planner; it is not decided in place.
- **The checkers:** `node K/bin/check-all.mjs` and `node K/bin/trace.mjs check`. Each group that changes K ends with both reporting no failure, then one commit. Every card stays within its W1 budget (K's budget check in `check-all`).
- Record each result in `<C>/evidence.md` under its task number. Where a result proves an Automated Evidence or Live proof item of [`proposal.md`](proposal.md), name that item. Write each entry in one call where the kit allows it.
- The effect envelope is the one in [`design.md`](design.md), "Effect envelope". Write only under K and `<C>`, and in the test folders it names.
  - Commit no transcript, session file or raw run record. They stay in R.
  - Count every test session. Run the driver with `C7A_BUDGET=24`. Before each live run, read `R/budget.json`, and stop and report to the planner if the sessions used plus the run's expected sessions would pass 24 (expected: the one-part check 1; each comparison run 4 to 8).
- Trace each changed sentence of F in the same commit (D21).
- New code uses Node built-ins only and K's refusal format (`<code> (<class>): <text>`).
- Before every driver start, set `OSGK_OPENSPEC_CLI` to the pinned 1.14.1 runtime (the executable `node .openspec-kit/bin/openspec-preflight.mjs` reports). Keep long waits in the background and poll in short calls.
- From task 7.4's commit until task 8.3 ends, K and the v1 bundle are not changed (D14). A K defect seen then is recorded and returned to the planner.
- Incidental test, fixture and debugging choices are the executor's. Record any choice that is not obviously incidental in the task's evidence entry.

## 1. One-part cards, proven live first

D8 is the specification. It goes first because its live check could change the design.

- [ ] 1.1 The extension handler (D8, "K's Pi extension") in `K/pi/session-store.js`. Read the field names of Pi's bash result details from the installed Pi's `dist/index.d.ts` (`BashToolDetails`) and record them. Proof: a direct-call case on synthetic tool results in `check-session`: a cut `./osgk` result with a saved full output of at most 100,000 bytes is replaced by the whole output; a cut non-`./osgk` result, an uncut one and one over 100,000 bytes are untouched (Automated Evidence 8). Depends on: none.
- [ ] 1.2 One-part rendering (D8, "One part") in `K/bin/lib/delivery.mjs`: one part when the request folder shows the extension's `ready` marker and the card is within its budget; parts as today otherwise; the part header and `card complete` footer kept. Proof: `check-actions` cases over every card with the marker (one part, no `--part 2`, `card-not-read` satisfied) and without it (parts unchanged) (Automated Evidence 8). Depends on: 1.1.
- [ ] 1.3 The `2>&1` wording (D8, "`2>&1`"): the `output-cut` text in `K/bin/lib/output-check.mjs`. Proof: `check-interface` cases: a plain `2>&1` passes; a pipe to another reader is still refused; the text names the `2>&1` form as allowed (Automated Evidence 8). Depends on: none.
- [ ] 1.4 F schema §8b and the delivery passages, and `K/docs/card-weight.md` "A card arrives in parts", traced. Proof: `check-framework`; `trace.mjs check`. Depends on: 1.2.
- [ ] 1.5 Run the checkers. Commit this group.
- [ ] 1.6 The early live check (D8, "Early live check"; Live proof, the one-part card check). Rebuild T from this commit with `node K/bin/test-env.mjs build --replace` as `K/docs/test-environment.md` describes, then run one Pi session on the pair in T that runs one `./osgk` command with output over 51,200 bytes. Proof: the session record holds that output whole in one tool result; its size and the command are recorded. If it is cut, stop and return D8 to the planner before group 4. Depends on: 1.5.

## 2. The authority fixes

D1, D2 and D3 are the specification.

- [ ] 2.1 The owner-message reader (D1, "The reader") in `K/bin/lib/session-adapter.mjs`: `ownerMessages({file, after})` and `quotes(words, messages)`. Proof: `check-session` cases on synthetic session files: messages after the last matching tool result only; whitespace and quote forms treated alike; words under 12 characters never match. Depends on: 1.5.
- [ ] 2.2 The round limit (D1, "`--continue`", "The `new count:` line", "No record") in `K/bin/lib/dispose.mjs`. Proof: `check-complete` cases (D20): `continue-unverified (owner-action)` for words in no later user message, words only before the refusal, and no readable record; passes for matching words; a `new count:` line opens a count only when its quote matches; HEAD, the index, the refs and the session log unchanged on refusal (Automated Evidence 1). Depends on: 2.1.
- [ ] 2.3 The planner's self-close (D2) in `K/bin/session.mjs` `doClose`. Proof: `check-session` cases: a planner self-close refused `self-close-unverified (owner-action)` without `--owner-words`, with words in no owner message, and with a quoted message that names no session; closed with a quote naming the reference, its first eight characters or the name; worker self-close, a close with a reference and `--replaces` unchanged; nothing marked on refusal (Automated Evidence 2). Depends on: 2.1.
- [ ] 2.4 The `authority` line (D3) in `disposeCheck`, and F's `review.dispose` disposition step and "Record the answer in the owner's words", traced. Proof: cases beside 2.2's: `authority-not-quoted (form)` when Owner direction quotes words the `authority` line lacks; passes when it contains one; an entry with no owner direction unchanged; the card's step text names the quote (Automated Evidence 3). Depends on: 2.2.
- [ ] 2.5 F's round-limit text (D1) and planner-close condition (D2), traced. Proof: `check-framework`; `trace.mjs check`. Depends on: 2.3, 2.4.
- [ ] 2.6 Run the checkers. Commit this group.

## 3. Unit files and the `findings` fold

D4 and D5 are the specification.

- [ ] 3.1 Removed unit files (D4) at `tasks done` and `execution-stop` (`K/bin/lib/execute.mjs` and its callers). Proof: `check-execute` cases: `unit-file-missing (stop)` for an `apart` unit with no file and no committed entries, and for a committed unit file deleted in the worktree, naming the restore command; nothing committed; R2b's `worker-only`, `unit-elsewhere` and `unit-taken-by-caller` cases still pass (Automated Evidence 4). Depends on: 2.6.
- [ ] 3.2 The `findings` fold (D5) in the `findings` route. Proof: `check-actions` cases: with research unit files present, the route folds them into `research.md` in its own commit and re-routes with no `label-elsewhere` or `entry-elsewhere`; a stray unit file still refuses `unit-unknown` (Automated Evidence 5). Depends on: 2.6.
- [ ] 3.3 Run the checkers. Commit this group.

## 4. The step savings

D7, D9 and D10 are the specification.

- [ ] 4.1 `record-header` knows the session (D7) in `K/bin/record.mjs` and `K/bin/follow-up.mjs`. Proof: `check-records` cases in a labelled session: `--help` shows only the session form and each `--kind`'s required level-2 headings in order; a matching `--idea`, `--change` or `--action` is accepted with "ignored: matches the session's label"; a different value still refuses `header-from-label` with R2b's exact call; the existing `check-actions` and `check-session` `header-from-label` cases updated where their text changes (Automated Evidence 7). Depends on: 3.3.
- [ ] 4.2 Trailing whitespace (D9) in the plan-writing routes, `tasks done`, `--tick` and `--done`. Proof: `check-actions` cases: trailing spaces, tabs and extra final blank lines in the change's committed Markdown are removed and reported one line per file with its count; other files and other content untouched; `git diff --check` clean on the commit (Automated Evidence 9). Depends on: 3.3.
- [ ] 4.3 `change.execute --done <task> --body-file <path|->` (D10), and its line on `change.execute`'s evidence step in F, traced. Proof: `check-execute` cases: one call writes one `evidence` entry with outcome `done` and ticks the task; a body failing `body-form`, a Verification not beginning "pass", and an `apart` unit's task are refused with nothing written and nothing ticked; `--tick` cases unchanged (Automated Evidence 10). Depends on: 4.2.
- [ ] 4.4 `K/README.md`: `--done` and the one-part delivery (D21). Proof: `check-framework`'s link and section checks. Depends on: 4.3.
- [ ] 4.5 Run the checkers. Commit this group.

## 5. The published mode, proven live

D11 and D12 are the specification.

- [ ] 5.1 `branch-cleanup`'s published mode (D11) in `K/bin/lib/branch-cleanup.mjs`, called on integrate's publishing path; F's `branch-cleanup` Definition and Effects, traced. Proof: `check-complete` cases with a local bare remote: a merged remote `change/<name>` deleted and read back; a remote tip not in the remote default kept and reported; a withdrawn change's `archive/change/<name>` published and read back before its remote branch is deleted; an unreachable remote removes nothing remote; `--local-only` and `--dry-run` unchanged (Automated Evidence 11). Depends on: 4.5.
- [ ] 5.2 Run the checkers. Commit this group.
- [ ] 5.3 GitHub readiness: `gh auth status` shows Domestic0641 with the `repo` and `delete_repo` scopes, and `gh repo view Domestic0641/osgk-publish-check` fails. Proof: both outputs recorded. If either differs, stop and report to the planner. Depends on: 5.2.
- [ ] 5.4 The live publishing run (D12, steps 1 to 7; Live proof, the live publishing run) on G with P under `R/publish/`. Proof: each step's command and read-back recorded; G deleted and `gh repo view` failing at the end, whatever the earlier steps gave. Depends on: 5.3.

## 6. The comparison tooling, rehearsed

D6, D13, D16 and D17 are the specification.

- [ ] 6.1 Copy R2b's `live-check/apparatus/` to A, with its budget renamed to `C7A_BUDGET` and its run records under R. Proof: `node A/rehearse.mjs` passes its existing cases unchanged on the stub harness. Depends on: 5.2.
- [ ] 6.2 The driver's stale-session refusal (D6) and `clean-stale`. Proof: rehearsal cases on the stub harness: `stale-sessions` names each open `osgk-*` labelled session the run did not start; start proceeds when none is listed; `clean-stale` archives exactly those (Automated Evidence 6). Depends on: 6.1.
- [ ] 6.3 `A/v1-env.mjs` `build`, the overlay commit, the bare `origin`s, `snapshot`, `clean` and `reset` (D13). Proof: rehearsal cases with no model: two builds from the same commits give the same commits; snapshot then clean removes a created workspace and worktree and keeps a pre-existing one; reset restores the fixture; `--replace` refuses a folder without the marker. Depends on: 6.1.
- [ ] 6.4 `A/measure.mjs` (D16, D22). Proof: `--self-test` passes D22's known-answer cases for the measurer, written first, with the expected figure in every class and each malformed input reported and kept out; calibration over R2b's stored u-2 session files, with the tool-call total compared with R2b's recorded count and any difference explained. Depends on: 6.1.
- [ ] 6.5 `A/verify.mjs` rows K-1 to S (D17) for both kits' locators, R2b's command-failure scan on both, and the terminal state (D22). Proof: `--self-test` passes D22's known-answer cases for the verifier, written first. Depends on: 6.1.
- [ ] 6.6 `K/docs/test-environment.md`: V, the bare origins, `snapshot` and `clean`, and the table row for the v1 leftovers (D21). Proof: `check-framework`'s link checks; the checkers pass. Commit this group. Depends on: 6.2 to 6.5.

## 7. The comparison set up and frozen

D13, D14, D15 and D22 are the specification. Check D22's "before building" list first, and stop if anything is missing.

- [ ] 7.1 Build V from the source with `A/v1-env.mjs build`, and rebuild T from the source with an `origin`; apply the same overlay commit on both; create V's Paseo project and `local` workspace once. Proof: both markers recorded with the source, the base, the bundle's sha256 and the fixture commits; `git ls-remote origin` on each shows `main`; `./osgk model-roles` on T and v1's model-role lookup on V both give the pair for every role and tier. Depends on: 6.6.
- [ ] 7.2 The briefs (D15): `<C>/live-check/briefs/run-u.md` and `run-u-v1.md`. Proof: a byte comparison with R2b's brief shows only the header changes and, for v1, the one sentence. Depends on: 7.1.
- [ ] 7.3 A dry run of each side with no model (the stub harness): driver start, the D15 key table, the `before` and `after` snapshots and `clean`. Proof: each side ends with its snapshot equal to the `before` one. Depends on: 7.2.
- [ ] 7.4 `<C>/comparison.md`'s frozen sections (D14): the claim, the setup, the overlay, the measures and the rows with each locator. Commit it, and record the commit. Depends on: 7.3.

## 8. The two runs

D15 to D17 are the specification. A failed row is a result; a completed run is not repeated.

- [ ] 8.1 The v1 run (D15, "The v1 side") from the open message to the archive, or to its time limit. Then `snapshot`, `clean`, `A/measure.mjs` and `A/verify.mjs cmp-v1`. Proof: the run's records under R, its terminal state and observed models (D22), its measures and rows, and the snapshot equal to the `before` one after `clean` (Live proof, the comparison). Depends on: 7.4.
- [ ] 8.2 The v2 run (D15, "The v2 side"), the same way, with `A/verify.mjs cmp-v2`. Proof: as 8.1 (Live proof, the comparison). Depends on: 8.1.
- [ ] 8.3 The results section of `comparison.md` (D18): both runs side by side, each class's difference in figures and per cent, whether the promotion rule is met, and a recommendation with its reasons. Proof: every figure names its `measure.json` and every row its locator. Commit. Depends on: 8.2.

## 9. The migration rule and the records

D18 and D19 are the specification.

- [ ] 9.1 `<C>/migration-rule.md` (D19), marked as a draft for C7b. Proof: each kind of work in flight has its rule, inventory, default, owner choices and trace; it cites roadmap C7b, the comparison and `K/docs/cutover-adapter.md` where that applies. Depends on: 8.3.
- [ ] 9.2 The summary at the head of `<C>/evidence.md`: what each Automated Evidence and Live proof item showed, the sessions used against 24, G's deletion, and the comparison's recommendation. Proof: each proposal item cited once. Depends on: 9.1.
- [ ] 9.3 Run the checkers. Commit the records, and hand the delivery to Change Review.

## Workflow follow-up

- At Change Review's acceptance stop, the owner records the promotion decision (D18): promote; promote with a named premium, naming O1 and O2 as its paydown; or do not promote.
- Change Complete then archives this change. C7b starts only after that decision.
