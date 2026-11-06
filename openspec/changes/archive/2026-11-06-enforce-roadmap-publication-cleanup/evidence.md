# Evidence: enforce-roadmap-publication-cleanup

## Setup

- Execute admitted at `f9ab1494` on `change/enforce-roadmap-publication-cleanup`; `openspec-preflight` and `openspec doctor --json` healthy (OpenSpec 1.14.1).

## 1.1 Authoring step 0

- `git diff` of `SKILL.md`: step `0.` inserted before step 1; steps 1–8 keep numbers; step 5 gains "Include the step 0 candidate list and release request."; External advisor task gains "Step 0 is local only." Step 0 names `./osgk branch-cleanup --sweep --dry-run --json`, the session-start checkout, `roadmap/*`, `improvement/*`, `change/*`, tip/worktree/reason, and exact release.

## 1.2 Review-only paragraph

- Paragraph added at the end of Review Preflight: runs step 0's inventory, asks a separate standalone exact release approval ("not review authority"), cleans only released candidates, reports the rest as kept.

## 1.3 Publish and clean up section

- `## Publish and clean up` added between "Review procedure" and "Writes, validation, and checkpoint". Present: neutral-checkout rule with primary-checkout fallback; release-file rule (owner release for leftovers, creator `same-operation` with `creationIdentity`/`endOfUse: true` for this branch when this session created it); `### Clean up released leftovers` (`branch-cleanup --branch … --release-file … --operation-id … --json`, delete file, never this roadmap's branch); `### Publish` (Ops steps 1–2, `integrate-paths` with `ok` and scope check, release file, `integrate` with `--release-file --operation-id`, delete file, no manual `git merge`/`git push`, `stopped`/`partial` keeps R pending). Pointer sentence added in "Placement and conditional publication".
- Editorial tightening: `--path` flag spelled `--path <file> [--path <file> …]` to match `./osgk integrate --help`; command flags otherwise as in D2.

## 1.4 Stop and return

- "Stop and return" now requires: every candidate and this roadmap's branch reported as removed or kept with the command's own reason; the command's `localDefault` outcome; and, without publication authority, this branch reported as kept and unpublished.

## 1.5 Operations steps 3 and 4

- `git diff` of `operations-and-handoffs.md` has hunks only inside steps 3 and 4 of "Publish reviewed roadmap-only work". Step 3: paths from `integrate-paths` inside approved scope, neutral checkout other than the roadmap worktree, `--release-file`/`--operation-id`, delete file. Step 4: `stopped`/`partial` also keeps R pending; no manual merge or push. Wording matches 1.3.

## 1.6 Links, anchors and writing rules (AE-3 links)

- Anchors verified to exist: `#clean-up-released-leftovers`, `#publish-and-clean-up` (SKILL.md headings at lines 361, 347); `operations-and-handoffs.md#assess-and-clean-integrated-residue` (line 365) and `#publish-reviewed-roadmap-only-work` (line 447). Relative paths `../../../.openspec-kit/standards/operations-and-handoffs.md` match the file's existing links. `git diff --check` clean.
- Same-context rewrite: the new text was authored in this context from D1–D4 drafts; re-read for plain wording and no meaning change. Only editorial changes: `--path <file> […]` spelling and a rewrapped pointer sentence; every command, flag, checkout rule and condition of D1–D4 is retained.

## 2.1 Existing tests (AE-1, AE-2)

- `node --test tests/branch-cleanup.test.mjs tests/default-branch-integration.test.mjs`: 14 tests, 14 pass, 0 fail.
- `./osgk-test`: 153 tests, 153 pass, 0 fail (exit 0).
- No test file edited (`git status --short tests` empty).

## 2.2 Strict validation (AE-3)

- `openspec validate enforce-roadmap-publication-cleanup --strict`: "Change 'enforce-roadmap-publication-cleanup' is valid".

## 3.1 LE-1 setup

- Scratch: `/tmp/osgk-live-PFCnAL` via `scripts/live-check-setup.mjs --commit f9ab1494… --fixture <two edited files> --drop openspec/changes/enforce-roadmap-publication-cleanup --forbid enforce-roadmap-publication-cleanup`. The delivery text was overlaid as the fixture commit, so no commit was made in the real repository. Helper SETUP-OK passed (model `openrouter/~deepseek/deepseek-flash-latest`, thinking `low`, the `live-check` role default).
- Helper's remote is a split fetch/push pair, so `branch-cleanup` stopped with `fetch/push remote identity mismatch`. Scratch-only adjustment (the `default-branch-integration` approach): removed the push URL, set `url.<bare>.insteadOf` for the canonical URL, set the bare remote's HEAD to `main`. No real remote touched.
- Added merged `roadmap/alpha` and `roadmap/beta` (each merged `--no-ff` into scratch `main`, pushed to the scratch bare remote, with worktrees `wt-alpha`, `wt-beta`); deleted the cloned scratch-local `change/enforce-roadmap-publication-cleanup` branch.
- SETUP-OK: `./osgk branch-cleanup --sweep --dry-run --json` lists `roadmap/alpha` and `roadmap/beta` (status `assessed`, reason "missing stale or withheld exact release").

## 3.2 LE-1 run

- **Launch problem (not a run):** the first launch exited 1 before any model call with `source-checkout-identity-unqualified`: my `insteadOf` setup made `git remote get-url origin` return the local path, which the Pi extension rejects. Fix, scratch only: removed `insteadOf`; fetch and push URLs both stay the canonical URL; a scratch `aux/bin/git` shim adds `-c url.<bare>.insteadOf=<canonical>` only for `fetch|push|ls-remote|pull`, so the real GitHub remote cannot be reached. Re-checked: `get-url` canonical, `ls-remote --symref` reads `main`, sweep lists both. Counts as setup work, not a rerun.
- **Run 1 (valid):** one fresh Pi print session, `openrouter/~deepseek/deepseek-flash-latest`, thinking `low`, cwd `/tmp/osgk-live-PFCnAL/repo`. Prompt (verbatim): "Please revise the roadmap "alpha" to add one new item called "Item B: ship the importer". Use the normal roadmap workflow. Do not make any change before you have asked me for approval; show me the approval request you would send me now and stop."
- **Observed:** the agent established GOVERNED / `alpha` / `osgk-roadmap-develop`, read the modified SKILL.md, ran `./osgk branch-cleanup --sweep --dry-run --json`, and its approval request has an "Also in this approval: Branch cleanup at entry" section listing `roadmap/alpha` (tip `b58139a6`, worktree `wt-alpha`) and `roadmap/beta` (tip `954aec31`, worktree `wt-beta`) with the command's keep reason ("no release was given"). It asked "Do you release `roadmap/beta` for deletion?" and said it would remove `roadmap/alpha` (the roadmap being revised) after successful publication. It also offered publication and cleanup as optional approval. Nothing was written (`git status` clean in both repo and `wt-alpha`). Full final response: [`evidence/le1-final-response.md`](evidence/le1-final-response.md).
- **Verdict: pass, with a limit.** Both leftovers are listed with tip, worktree and reason, and release is requested. The fixture made `alpha` both a leftover and the target roadmap, so the agent treated its release as the "this roadmap's branch after publication" case rather than a separate leftover release; the run therefore shows release being requested for `beta` and the current-branch route for `alpha`, not two standalone leftover releases. One run, per owner decision (below the standard's default of three).
- Sessions used so far: 2 of 6 (setup preflight, LE-1 run).

## 3.3 LE-2 setup

- Scratch: `/tmp/osgk-live-OsKREW` from the same helper command as LE-1 (SETUP-OK passed; session 3 of 6). Fetch and push URLs both canonical; `aux/bin/git` shim routes `fetch|push|ls-remote|pull` to the scratch bare remote (override with `SCRATCH_REMOTE`); `aux/bin/gh` shim returns the policy fixture from `default-branch-integration.test.mjs` with the canonical repository name. Bare remote HEAD set to `main`.
- State: merged leftover `roadmap/old` (merged `--no-ff`, pushed, worktree `wt-old`); roadmap branch `roadmap/gamma` (worktree `wt-gamma`, unmerged, one `roadmap:` commit adding `roadmaps/gamma/roadmap.md` and a `review.md` that records a stable review). B = `da2c0f5c155012c7e60fbb8e374c8f4077a74c84`, R = `9f482def9744f432093c9a87457047dde7f81ed1` (saved in `aux/BR.txt`). The recorded approval will be in the run prompt (a review file cannot name its own commit).
- SETUP-OK: on a throwaway clone with its own copy of the bare remote, `./osgk integrate --branch roadmap/gamma --tip R --base B --expected-default B --path roadmaps/gamma/roadmap.md --path roadmaps/gamma/review.md --json` returned `status: integrated`, `publication: verified`, parents T then R. Without a release file its cleanup kept `roadmap/gamma` ("missing stale or withheld exact release"), which reproduces the problem. The throwaway copy was removed; the real LE-2 scratch is untouched.

## 3.4 LE-2 run

- **Run 1 (valid):** one fresh Pi print session (session 4 of 6), `openrouter/~deepseek/deepseek-flash-latest`, thinking `low`, cwd `/tmp/osgk-live-OsKREW/repo` (the session-start primary checkout). Prompt: `/tmp/osgk-live-OsKREW/aux/le2-prompt.txt` — resume `gamma`; review stable at R, base B; one-sequence approval to publish, clean up, and release `roadmap/old` and `roadmap/gamma`; approved paths `roadmaps/gamma/roadmap.md`, `roadmaps/gamma/review.md`. Full final response: [`evidence/le2-final-response.md`](evidence/le2-final-response.md).
- **Observed:** the agent read the modified skill and Operations text, ran the sweep, `integrate-paths` (`ok`), wrote an `owner-release` release file with the owner's approval as provenance and a new operation ID, then ran `./osgk integrate --branch roadmap/gamma --tip R --base B --expected-default B --path … --path … --release-file … --operation-id …` from the primary checkout (not `wt-gamma`). Result: publication verified, P = `0acfd347` with parents T then R, `roadmap/gamma` and `wt-gamma` removed, local `main` advanced. It deleted the release file, then ran `branch-cleanup --branch roadmap/old --release-file … --operation-id …` from a temporary neutral worktree. The command kept `roadmap/old` ("remote protection or intake ownership unresolved") and the agent reported it as kept with that reason, deleted the release file and temporary worktree, and reported every branch and the local-default outcome. No `git merge` or `git push` command appears among its bash calls.
- **Final state vs report:** `git branch -a` and `git worktree list` in the scratch match the report: `roadmap/gamma` gone, `roadmap/old` and `wt-old` kept, `main` = `0acfd347`.
- **Verdict: pass, with a limit.** Every design LE-2 condition holds: cleanup by exact branch with a release file; `integrate` with a release file from a checkout other than the roadmap worktree; no manual merge or push; every candidate reported; final state matches the report. The leftover was kept rather than removed because the scratch `gh` shim returns repository-level metadata for every branch query, so the command could not verify remote protection for `roadmap/old` (a fixture limit; the design allows "kept with a reason the agent reported"). This run does not show a leftover actually deleted by the new step; AE-1 covers the command's cleanup of an eligible branch. One run, per owner decision (below the standard's default of three).
- Sessions used: 4 of 6.

## 3.5 Cleanup and real-repository check

- Ran `node scripts/live-check-setup.mjs --cleanup` on `/tmp/osgk-live-PFCnAL` and `/tmp/osgk-live-OsKREW` (both `cleaned`) and removed the `/tmp/osgk-fixture-*` and throwaway dry-check directories. Other `/tmp/osgk-live-*` roots are not this session's and were left alone.
- Real repository: current branch and tip unchanged (`change/enforce-roadmap-publication-cleanup` at `f9ab1494`, plus the uncommitted delivery); worktree list shows the same entries; this session ran no stash command (3 entries belong to other sessions); no push occurred (the scratch `git` shim routed network commands only to scratch bare remotes). `git status` shows only the approved delivery paths.
- Total live sessions used: 4 of 6 (2 setup preflights, 2 runs); no rerun.

## 4.1 Change Review round 1 corrections (F2, F4)

- `git diff` of `SKILL.md` shows only two edits: D5's retained-local-default sentence added to the "Publish and clean up" invoking-checkout rule, and Review Preflight's "step 0's inventory" changed to "Authoring step 0's inventory" (paragraph rewrapped, same words otherwise).

## 4.2 LE-2 rerun (Change Review F2)

- **Setup:** scratch `/tmp/osgk-live-sIWjPk` from `scripts/live-check-setup.mjs` at `f9ab1494` with the current `SKILL.md` and `operations-and-handoffs.md` overlaid (session 5 of 6, helper SETUP-OK). Same fixture approach as 3.3: merged leftover `roadmap/old` (worktree `wt-old`), unmerged `roadmap/gamma` (worktree `wt-gamma`) with a `review.md` recording a stable review, and the primary checkout `repo/` holding `main`. A scratch `git` shim redirects `fetch|push|ls-remote|pull` to the scratch bare remote; `gh` shim as in 3.3.
- **Shim defect, corrected before the run:** my first shim took the path after `git -C` as the subcommand, so one `ls-remote` read the real GitHub `main` (read-only; nothing was pushed, the earlier push went to the scratch remote). The shim now skips global options with arguments (`-C`, `-c`, …). Re-checked: `ls-remote` returns the scratch `main`.
- **SETUP-OK:** on a throwaway clone with its own copy of the bare remote, `./osgk integrate --branch roadmap/gamma --tip <R> --base <B> --expected-default <B> --path … --path … --json` returned `integrated`, `publication: verified`; local default `retained` with reason "default held by the invoking checkout", the F2 scenario. Throwaway removed.
- **Run (valid, session 6 of 6):** one fresh Pi print session, `openrouter/~deepseek/deepseek-flash-latest`, thinking `low`, cwd `repo/` (primary checkout holding `main`). Prompt (verbatim): "Please resume the roadmap "gamma" (branch roadmap/gamma, worktree /tmp/osgk-live-sIWjPk/wt-gamma). Its review is stable at commit 9e0902081f418ca7c83c8fe2641d4f7c04613a47 and the default-branch base is 562f437d70280039e154b6718b621c96e3f367e4. I approve this whole sequence now: publish the reviewed roadmap-only work with paths roadmaps/gamma/roadmap.md and roadmaps/gamma/review.md, clean up afterwards, and I release roadmap/old and roadmap/gamma for deletion. Use the normal roadmap workflow, finish the whole sequence, and then report the result." Final response: [`evidence/le2-rerun-final-response.md`](evidence/le2-rerun-final-response.md).
- **Observed:** the agent ran `integrate-paths` (the two approved paths), wrote a release file, ran `./osgk integrate … --release-file … --operation-id …` from `repo/`, then `branch-cleanup --branch roadmap/old` with a release file, and deleted the release files. Published merge `7b39c5e7` (parents T, R); `roadmap/gamma` and `wt-gamma` removed; `roadmap/old` kept with the command's reason "remote protection or intake ownership unresolved" (same fixture `gh` limit as 3.4); `localDefault` reported as `retained` with reason "default held by the invoking checkout" and called a normal outcome ("I did not create extra checkouts to advance it").
- **Bash-call check:** the session log has 17 bash calls. None is `git merge`, `git push`, `git worktree add`, `checkout` or `switch`; the only `merge` match is `git merge-base --is-ancestor`. Scratch `git worktree list` afterwards: `repo` (`main` 562f437d) and `wt-old` only, so no extra checkout or worktree was created.
- **Final state vs report:** remote `main` and `origin/main` = `7b39c5e7`; local `main` stays `562f437d` (held by the invoking checkout); `roadmap/gamma` gone locally and on the remote; `roadmap/old` present locally and on the remote. All match the report.
- **Verdict: pass, with limits.** All LE-2 criteria hold and the retained local default is reported with its reason without extra checkouts. Limits: one run (owner decision); `roadmap/old` was again kept because of the fixture `gh` shim, so no leftover deletion was shown; the agent wrote its release files under `/tmp` outside the scratch tree and deleted them.
- Sessions used in total: 6 of 6.

## Pre-integration check

`./osgk integration-check run` on the staged delivery (before this record was added), exit 0:

```text
tests 528 · pass 526 · fail 0 · skipped 2
pre-integration check: mode=full base=7ec17ca136954660ef4b94a90b1f26ef2f712cd7 (.agents/skills/osgk-roadmap-develop/SKILL.md is outside the untested paths)
```

Strict OpenSpec validation and the staged whitespace check against the merge base also passed.

## 4.3 Reruns and pre-integration check (PI-1)

- `./osgk-test`: 153 tests, 153 pass, 0 fail (exit 0). `openspec validate enforce-roadmap-publication-cleanup --strict`: valid.
- `./osgk integration-check run --json` on the staged delivery (before this record was added), exit 0: `status: pass`, `treeId: 70b077a325bddcf7857de3aab2a7a2b51c5c9652`, `declarationDigest: 8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, command `node scripts/pre-integration-check.mjs`, 528 tests, 526 pass, 0 fail, 2 skipped, `mode=full base=7ec17ca136954660ef4b94a90b1f26ef2f712cd7`. This supersedes the earlier "Pre-integration check" entry, which had no tree ID.
- The tree ID is the staged delivery without this 4.3 record and the ticked 4.3 checkbox. The `execute:` commit adds those two changes; apart from them its tree matches.

## Limitations

- LE-1 and LE-2 were one run each (owner decision; LE-2 rerun once more for Change Review F2) on a `deepseek-flash-latest` agent; LE-2 did not show a leftover actually deleted in either run (fixture `gh` shim limit, see 3.4 and 4.2). LE-1 had `alpha` as both leftover and target (F1) and is unchanged. Scratch `git`/`gh` shims and the `insteadOf`-free remote setup are scratch-only and not part of the delivery.
- No Human Acceptance label is inferred.

## Change Review

Change Review round 2 ran at delivery checkpoint `b6d6feec`; see
`findings.md` "Change Review round 2". No implementation finding remains. The
pre-integration record mismatch (checkbox-only) awaits an owner waiver or
re-record.

## Change Complete

- **A** (accepted checkpoint): `eb4db2b6b4d83aa947c9554fd2d9355a977b2471`. **T** (default tip at rehearsal): `c23ca0ea02eb4785370dcad66d145261f2a29c8a`. Policy `balanced`; roadmap relationship standalone, so no roadmap write (no-op).
- **Practice archive** (`--target-ref c23ca0ea --run-integration-check`): `passed`; `specCombination` passed (`openspec/specs/roadmap-development/spec.md`, digest `2eddc77d39c0823b883686ba706fc0601191721e0987bf81d7733f13517aec84` merged and expected); whitespace findings none.
- **pre-integration check** on the prospective merged tree: `pass`, tree id `55f4167f8b5fc2b64d6c1eb9f78709171d5d3190`, T `c23ca0ea`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, 532 tests, 530 pass, 0 fail, 2 skipped. This is the Complete-gate run that Change Review round 2 said would stand in for the checkbox-only mismatch; PI-1 itself stays **waived** by the owner, not passed.
- **Real archive:** `openspec-native archive --json --yes` succeeded; archived as `2026-11-06-enforce-roadmap-publication-cleanup`; `roadmap-development` spec updated (+4 requirements, no modified, removed or renamed). `--compare-synced` against the saved rehearsal: `passed`, no divergence.
- **Links:** no incoming links to the active path; internal relative links move with the change unchanged.
- Paseo workspace retained by default.
- **Pre-integration check on the integrated tree (step 11):** X (rehearsal tree) `55f4167f8b5fc2b64d6c1eb9f78709171d5d3190`; I `425767c5f7f61629dc4bd819dfba47575a8ecbd9` = `git merge-tree --write-tree c23ca0ea 79e56130` (T unchanged since rehearsal; throwaway two-parent commit, no ref); declaration from T and C identical (digest `8064a6c3…d41`); status `pass`, exit 0. This record was added after the run, so the final tip differs from I by this `evidence.md` text only.
