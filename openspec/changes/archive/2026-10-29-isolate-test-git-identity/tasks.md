# Tasks

Record evidence in `evidence.md` as tasks complete. No Windows host action.

## 1. Helper and guard

- [x] 1.1 Create `tests/support/git-isolation.mjs` per design D1, with the exact variable lists and the temporary `GIT_CONFIG_GLOBAL` file. Set no `GIT_AUTHOR_*`/`GIT_COMMITTER_*` variables. Add `--import ./tests/support/git-isolation.mjs` to the `node --test` arguments in `osgk-test`. Check: importing the helper in a process with `GIT_DIR` set leaves `process.env.GIT_DIR` undefined, and `GIT_CONFIG_GLOBAL` names a file whose only content is the D1 `[user]` block.
- [x] 1.2 Create `tests/git-isolation.test.mjs` per design D3 (both cases), and add it to `FAST_TEST_FILES` in `scripts/test-inventory.mjs`. Check: before task 2, the scan case fails, listing the current offenders. The `GIT_DIR` case passes.

## 2. Test files

- [x] 2.1 In each of the 13 test files listed in design § Context, and `tests/guidance-evaluation-harness.mjs` if it spawns git itself, add `import './support/git-isolation.mjs';` as the first import (use the right relative path). Remove every `git config user.name` / `git config user.email` call (design D2). Leave inline `-c user.*` arguments and synthetic test environments unchanged. Change an explicit `env` only if it is passed to a git or kit spawn and isn't built from `process.env`; none exists at the base. Check: `grep -rnE "config['\"], *['\"]user\." tests/` prints nothing.

## 3. Guidance and proof

- [x] 3.1 Add the "Git fixtures" paragraph to `docs/testing.md` per design D4.
- [x] 3.2 Run the guard test alone with plain `node --test`, then the full suite through `./osgk-test` and `./osgk-test --integration`. Before and after, record `git config --file "$(git rev-parse --git-common-dir)/config" --get-all user.name` and the same for `user.email`. Other sessions may legitimately change other keys, so this is an observation; the guard test is the proof. Check: all tests pass, or any failure also fails on the base and is recorded as pre-existing. The guard test passes, and the shared config has no `user.*` keys before or after.
- [x] 3.3 Run `openspec validate isolate-test-git-identity --strict` and `git diff --check` against the merge base. Check that `git diff --stat` against the base lists only the files named in proposal § Impact.
