# Tasks

Read with [design.md](design.md). Every test run follows the test budget
(`docs/testing.md#test-run-budget-interim-guardrails`): targeted runs only, at
most 10 minutes per run and 45 minutes per session, and the owner's yes for
any estimate over 30 minutes. Evidence goes into `evidence.md` in this
folder. Paid sessions start only on the owner's yes with count, models and
cap (D9). If an early proof in group 1 fails, stop for Change Update; do not
work around it.

## 1. Early proofs (throwaway copies only; no repository change)

- [x] 1.1 Time `node openspec-kit2/bin/check-all.mjs` once on the branch. Record the duration and the result in `evidence.md`. If it exceeds 10 minutes, record how it will be split before group 3. Verify: an evidence row with the measured time.
- [x] 1.2 In a throwaway Git project, write a resolving `.pi/extensions/osgk-session.js` (D4) that finds a primary checkout and imports its `pi/session-store.js`. Load it once in a fresh Pi process from a linked worktree. Verify: evidence quotes Pi's load output and shows that the primary checkout's file was the one imported.
- [x] 1.3 In a throwaway clone of the branch tip, run v1's archive rehearsal (`node .openspec-kit/bin/openspec-archive-rehearsal.mjs`) for `governed-cutover`, then run the v1 tests listed as kept in `swap/test-sort.md` on the archived tree. Verify: the result is `archive-warning` with exactly the 15 waived retirement warnings (`governed-work`, `change-initiation` and `plan-review` stay until the swap); evidence lists any kept v1 test that fails after the practice archive.
- [x] 1.4 In a throwaway layout (D14: primary checkout on v1 `main`, linked change worktree on the branch tip), first move `roadmaps/action-framework/` to `roadmaps/archive/` on the change branch, as task 7.6 will, and run the practice archive with that move in place. Then, as one shell command from the linked worktree, apply a stand-in swap commit that deletes the worktree's `.openspec-kit/`, and run the primary checkout's v1 `./osgk integration-check run --ref <tip>`, `./osgk integrate-paths` and a `--local-only` integrate into the clone's `main`, calling the primary checkout's `./osgk` by path. Verify: evidence records each command, its status, the resulting `main` tip of the clone and what branch cleanup decided about the linked worktree; nothing in the real repository changes.

## 2. Fixes kept

- [x] 2.1 Change `hostByTarget` (`openspec-kit2/bin/lib/session-adapter.mjs`) to keep only sessions whose working folder has this repository's Git common directory; add a check in the session check group for two projects with the same target name. Verify: that check passes, and the session checks pass.
- [x] 2.2 Remove the "Edit in the browser" line (`openspec-kit2/framework.md:24`) and anything that renders it. Verify: `node openspec-kit2/bin/check-framework.mjs` passes and `grep -n "Edit in the browser" openspec-kit2/` finds nothing.

## 3. Self-hosting and the installer

- [x] 3.1 Rewrite the `WRAPPER` and `EXTENSION` texts in `openspec-kit2/bin/install.mjs` to resolve the governing kit (D4), and add the warning about an unsafe governing checkout to `bin/osgk.mjs`. Verify: new checks in `check-session.mjs` (or the installer's check group) show that the wrapper in a linked worktree runs the primary checkout's kit, that the wrapper in the primary checkout runs its own kit, that the wrapper in a linked worktree whose primary holds a v1 kit runs its own kit, and that the warning appears for a dirty `.openspec-kit/`. The extension file applies the same rule.
- [x] 3.2 Add `osgk agents-block check --entry-files` (D4): compare the rule block, `osgk` and `.pi/extensions/osgk-session.js` with the default branch; report "skipped" when the default branch's tip has no `.openspec-kit/framework.md`; on the completion commit that `change.complete` makes, accept files equal to what the branch's kit renders. Make `change.complete`'s `record-completion` step regenerate the three files from the branch's kit in that commit. Verify: checks for equal files (passes), an edited wrapper mid-change (fails, naming the file), a v1 default branch (skipped, with the reason), and a completion commit after a rule edit (passes with the regenerated block).
- [x] 3.3 Installer and test environment (D5): set `DIR = '.openspec-kit'`; recognise v1 by `distribution.txt` or `osgk-*` skills; refuse installing over the source kit; make `test-env build` replace an existing v2 kit with the kit under test; adjust `bin/lib/kit.mjs` and its callers. Add the two manifest checks the rewritten `distribution-boundary` spec requires (D13): failure when the manifest lists `bin/check-*.mjs`, and the release bundler's file list equal to the manifest. Verify: checks for each refusal, for the v2-source build and for both manifest cases; `check-all.mjs` passes.
- [x] 3.4 Add two `framework.md` rule changes, each with its old and new meaning stated in `evidence.md`: the progress-update line (D12), and "kit fixes found mid-change land first" (D13). Verify: `check-framework.mjs` passes, the rendered rule block contains the progress line, and the second rule appears in the card or block that renders it.
- [x] 3.5 Write the method page `openspec-kit2/docs/changing-the-kit.md`: testing the edited copy, taking up a fix to the governing kit mid-change (linking the rule from 3.4), reverting a merged change that breaks governance, and the cutover's way back procedure (design D7). Link it from `openspec-kit2/README.md`. Verify: the link check passes.

## 4. The swap script

- [ ] 4.1 Make v2 code folder-name independent (D11), and write `swap/substitutions.txt` (file:line for every active-file substitution). Verify: `grep -rn "openspec-kit2" openspec-kit2/bin` finds only the lines listed in `substitutions.txt` or in checks.
- [ ] 4.2 Write `scripts/cutover-swap.mjs` (D2), reusing the test-environment builder's v1 removal, with the leftover-folder refusal, hashes keyed relative to `--staged`, and the one Purpose-line rewrite in `openspec/specs/test-suite-contract/spec.md` listed in `swap/substitutions.txt`. Add `tests/cutover-swap.test.mjs`, which runs it on a small fixture repository: refusal on a changed input hash, refusal on a leftover `.openspec-kit/`, the output path list, and the trailer. Verify: that test passes in one targeted run.
- [ ] 4.3 Write `scripts/cutover-complete.mjs` (D1 step 3) and `scripts/cutover-finish.mjs` (D3). Each is one command that stops at the first failure and writes its JSON result to `~/.local/state/osgk/cutover/<operation id>.json`; both call the main checkout's `./osgk` by path. `cutover-complete.mjs` accepts `--local-only` for rehearsal. `cutover-finish.mjs` refuses when another session has its folder in the main checkout or that checkout is dirty. Verify: `tests/cutover-swap.test.mjs` covers each script's argument refusals and stop-at-first-failure on the fixture.

## 5. Tests and tooling for the post-swap tree

- [x] 5.1 Read each tracked file in `tests/` and `scripts/` and record `swap/test-sort.md`: "removed at the swap (v1 payload)" or "kept (repository tooling)", with one reason per file. Add the removed list to the swap script's inputs. Verify: every tracked file under `tests/` and `scripts/` appears exactly once (a short script prints any file not covered).
- [ ] 5.2 Prepare the kept tooling under `swap/files/`: `scripts/pre-integration-check.mjs` (runs `check-all.mjs` and `--entry-files` by path, `node .openspec-kit/bin/...`, never through `./osgk`, and no longer skips the kit), `.osgk/integration-check.yaml`, `osgk-test`, `package.json`, `.github/workflows/tests.yml` (installs `@fission-ai/openspec@1.14.1`; no `runtime prepare`) and the release bundler reading `install-manifest.txt`. Verify: in a throwaway clone with the swap applied, `node scripts/pre-integration-check.mjs` passes within its 600 s timeout, and `tests/osgk-release-bundle.test.mjs` (adjusted) passes.

## 6. Specs and documentation

- [ ] 6.1 Regenerate the spec deltas with `node openspec/changes/governed-cutover/discovery/gen-removed-deltas.mjs` and `gen-edited-deltas.mjs` whenever an accepted spec or an `added/` file changes. Verify: `openspec validate governed-cutover --strict` passes and the practice archive shows only the 15 waived warnings.
- [ ] 6.2 Document drafts, one Opus 5.5 medium work session per area, on the owner's yes (D9), following the design's Documentation Plan; each session ends with its own same-context rewrite: (a) README, `docs/` (including `docs/testing.md` with the test-suite contract), `improvements/README.md`, a new `roadmaps/README.md` and the `AGENTS.md` introduction for the post-swap state, under `swap/files/`; (b) the `openspec-kit2/` trace page note for the rename and `v1-final`; (c) `swap/host-agents-draft.md` for the owner's `~/.pi/agent/AGENTS.md`, with the current file copied to `swap/host-agents-before.md`. Verify: each draft exists, every Documentation Plan row has its result, and each session report lists the sources read and confirms the rewrite.
- [ ] 6.3 Final edit, one Fable 5.2 low pass per area of 6.2. Each pass edits in place and lists meaning changes in `evidence.md` instead of making them. The planner disposes of every listed item. Verify: an evidence row per area with its list and dispositions; the link check passes on `swap/files/`, resolving each link from the file's final path (design, Documentation Plan).
- [ ] 6.4 Read every requirement of the 5 edited and 3 unchanged specs (D6) against v2 and the kept tooling: each named command, schema name and path exists, and the behaviour it requires is what v2 does (cite the code or check). Verify: an evidence table, one row per requirement, with the citing line; any mismatch stops for Change Update.

## 7. Strategy conversion

- [ ] 7.1 Strategy drafts (Opus 5.5 medium work session, on the owner's yes): `strategy/action-framework/intent.md` and `sequence.md` (D8), the three ideas at their intent, and `strategy/closing-notes/` for the four roadmaps and the nine packets, each giving the disposition result from the proposal's packet scan. Verify: each draft follows its template in `openspec-kit2/templates/idea/`.
- [ ] 7.2 Retired-material sweep (Sonnet 5.5 medium work session, cap $3, on the owner's yes): read the three retired roadmaps (`roadmaps/action-framework-conversion/` with its workspace, `roadmaps/owner-configured-models-toward-automated-lifecycle-handoffs/`, `roadmaps/test-suite-standards/`) and the six retired packets (`persist-isolated-review-results`, `add-bounded-cheap-classifier`, `area-based-test-selection`, `cross-platform-line-endings`, `title-close-and-resume-job-workers` and `live-check-design-lessons`, under `improvements/archive/2026-11-30-<slug>/`); write `strategy/sweep.md`, with a quote, source path, target idea and target part per candidate. Verify: the file exists and every source is listed as read.
- [ ] 7.3 Strategy review (Fable 5.2 low work session, on the owner's yes): check that every `action-framework` roadmap item, decision and open question is accounted for in the drafts, and confirm or drop each sweep candidate with a reason. Verify: `strategy/review.md` with counts given as n of m.
- [ ] 7.4 The planner applies the confirmed candidates the owner accepts to the drafts, and names each rejected candidate in its source's closing note. Verify: every candidate in `sweep.md` has one recorded outcome.
- [ ] 7.5 Owner approval of the strategy drafts (a stop). Verify: the owner's words are quoted in `evidence.md`.
- [ ] 7.6 Archive the four roadmaps under the owner's waiver (D7): move each to `roadmaps/archive/<date>-<name>/` with its closing note, mark item C7b "delivered by change `governed-cutover` at its merge" in `action-framework`, and update links into them from active files (`AGENTS.md`, `docs/`, `openspec-kit2/`, `scripts/`, `tests/`, and their staged copies in `swap/files/`), and repoint the v2 code that reads the roadmap at run time (`openspec-kit2/bin/check-records.mjs:374`, `openspec-kit2/bin/test-env.mjs:27`). Verify: `tests/roadmap-organization.test.mjs` and `check-all.mjs` pass, `roadmaps/` holds only `archive/` (and any README), and a link check over active files finds no broken link into `roadmaps/`.

## 8. Full rehearsal (layout of design D14)

Rerun this group, and rewrite `swap/expect.json`, after any later change to a swap input.

- [ ] 8.1 Build the D14 layout from the branch tip. In the linked worktree, run v1's practice archive, then `cutover-swap.mjs --write-expect swap/expect.json`. Verify: `swap/expect.json` is recorded, and the output tree hash is in `evidence.md`.
- [ ] 8.2 Reset the worktree to before the swap, then run `cutover-complete.mjs --local-only --expect swap/expect.json` from it as one command. Verify: its result file shows each step passed, the `v1-final` tag on the clone's former `main` tip, the integration into the clone's `main`, and what cleanup decided about the worktree.
- [ ] 8.3 In the primary checkout, run `cutover-finish.mjs`, then `check-all.mjs`, `node scripts/pre-integration-check.mjs`, `./osgk agents-block check` and one fresh Pi load of the extension. Verify: each result in `evidence.md`.
- [ ] 8.4 Rehearse the way back (D7 steps 2 to 4): revert the merge with `git revert -m 1`, fast-forward the primary checkout, run `./osgk runtime prepare`, then v1's fast tier (`./osgk-test`, targeted). Verify: the tier passes and `.openspec-kit/distribution.txt` is back.

## Workflow follow-up

- Change Review under v1 (Fable 5.2 low).
- Change Complete under v1 (Sonnet 5.5 medium worker): archive, then the planner session closes; on the owner's yes, the worker's last act is `cutover-complete.mjs --expect swap/expect.json` (D1), which swaps, checks, tags `v1-final` and integrates from the main checkout. v1's roadmap status and after-merge Roadmap Develop steps are skipped under D7. The worker reports to the owner and ends.
- Cutover (D3), on the owner's yes: `cutover-finish.mjs` as one command in the main checkout; then the owner opens a fresh Pi session there.
- v2's first act: record both commands' results in the action-framework idea's research report for the owner to confirm, and write the approved ideas to the `ideas` branch, on the owner's yes.
- Under v2: the guard bulk-rewrite-commands change, the quality read, and the owner's go or no-go (no-go: D7's way back).
