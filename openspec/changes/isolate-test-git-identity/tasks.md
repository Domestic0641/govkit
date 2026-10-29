# Tasks

Record evidence in `evidence.md` as tasks complete. No Windows host action.

## 1. Helper and guard

- [ ] 1.1 Create `tests/support/git-isolation.mjs` per design D1, with the exact variable lists. Check: importing it in a process with `GIT_DIR` set leaves `process.env.GIT_DIR` undefined and sets the four identity variables.
- [ ] 1.2 Create `tests/git-isolation.test.mjs` per design D3 (both cases), and add it to `FAST_TEST_FILES` in `scripts/test-inventory.mjs`. Check: before task 2, the scan case fails, listing the current offenders. The `GIT_DIR` case passes.

## 2. Test files

- [ ] 2.1 In each of the 13 test files listed in design § Context, and `tests/guidance-evaluation-harness.mjs` if it spawns git itself, add `import './support/git-isolation.mjs';` as the first import (use the right relative path). Remove every `git config user.name` / `git config user.email` call (design D2). Make any spawn with an explicit `env` start from `process.env`. Check: `grep -nE "config['\"], *['\"]user\." tests/` prints nothing.

## 3. Guidance and proof

- [ ] 3.1 Add the "Git fixtures" paragraph to `docs/testing.md` per design D4.
- [ ] 3.2 Run the full suite (`node --test` over `ALL_TEST_FILES`) and the guard test alone. Before and after the suite, record the SHA-256 of the source repository's shared `.git/config` (`git rev-parse --git-common-dir`). Check: all tests pass, or any failure also fails on the base and is recorded as pre-existing. The guard test passes, and the config hash is unchanged.
- [ ] 3.3 Run `openspec validate isolate-test-git-identity --strict` and `git diff --check` against the merge base. Check that `git diff --stat` against the base lists only the files named in proposal § Impact.
