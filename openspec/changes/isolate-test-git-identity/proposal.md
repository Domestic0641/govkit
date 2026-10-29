# Isolate test Git identity and repository location

## Why

Since 2026-09-18, 2,085 commits on `main` carry the fixture identity
`Fixture <fixture@example.test>`. A test run wrote `user.name` and
`user.email` into the source repository's shared `.git/config`, and every
worktree then committed under that identity. The owner removed the bad
values from the config (step 1 of their "Yes both" direction). This change is
step 2: make sure no test can do it again.

Root cause, established during initiation:

- Test fixtures run `git init` and `git config user.*` in temporary
  directories. They don't check that `git init` succeeded, and the git
  commands inherit the test process's whole environment.
- If the test process inherits `GIT_DIR` (or a related repository-location
  variable), `git init` in the temporary directory just reinitialises the
  repository `GIT_DIR` names, and creates no fixture repository. The
  following `git config` then writes into that real repository. The same
  applies to every later fixture git command: commit, branch, worktree and
  so on.
- Reproduced on this host with a throwaway "real" repository: the fixture
  directory stayed empty and the target config gained
  `user.email = fixture@example.test`.
- Not proven: what set `GIT_DIR` in the run that leaked. The repository has no
  hooks, and the current environment has no `GIT_*` variables. The first
  leaked commit, `cea25fa2` (2026-09-18 23:19 UTC), came while the preflight
  fixtures that write `fixture@example.test` were being developed. They were
  committed in `18c4601a`.

## What Changes

- **One shared test helper** (`tests/support/git-isolation.mjs`). On import it:
  - removes inherited repository-location variables from `process.env`:
    `GIT_DIR`, `GIT_WORK_TREE`, `GIT_INDEX_FILE`, `GIT_COMMON_DIR`,
    `GIT_OBJECT_DIRECTORY`, `GIT_ALTERNATE_OBJECT_DIRECTORIES`,
    `GIT_NAMESPACE`, `GIT_PREFIX` and `GIT_CEILING_DIRECTORIES`, plus the
    injected-config variables `GIT_CONFIG_PARAMETERS` and `GIT_CONFIG_COUNT`;
    and
  - points `GIT_CONFIG_GLOBAL` at a temporary file that holds only a
    fixture `user.name` and `user.email`. Repository config and `-c` still
    take precedence, so the kit's own commit identities are unchanged.

  Child processes, including kit scripts under test, inherit the cleaned
  environment.
- **Every test file that runs git imports the helper first**, and `osgk-test`
  also preloads it with `--import`, so inventoried runs are covered even
  where git runs indirectly.
- **No test writes identity with `git config user.*`.** Existing
  `git config user.*` calls are removed. Inline `-c user.name=… -c
  user.email=…` arguments may stay, because they write no configuration.
- **A guard test** (`tests/git-isolation.test.mjs`). With `GIT_DIR` pointing at
  a throwaway "real" repository, it runs a typical fixture setup through the
  helper. It then checks that the throwaway repository's config and refs
  are unchanged, and that the fixture made its own repository whose commit
  carries the fixture identity.
- **Project testing guidance:** a short note in `docs/testing.md` and a new
  entry in `scripts/test-inventory.mjs`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: only the source repository's tests and testing
guidance change. No kit workflow, runtime, installation or release behaviour
changes, and no accepted requirement covers test-fixture isolation.

## Impact

- **Files:** `tests/` (the helper, the guard test and the import or removal
  edits in the test files that run git), `osgk-test`, `scripts/test-inventory.mjs`,
  `docs/testing.md`, and this change folder.
- **Release payload:** unchanged. `tests/` and `scripts/` are outside
  `.openspec-kit/distribution.txt`, and so is `osgk-test`.
- **No Windows host is used.**

## Out of scope

- Rewriting history or changing the author of existing commits.
- A `.mailmap` mapping `fixture@example.test` to the owner. It is optional
  and needs a separate owner decision.
- Finding which tool or environment exported `GIT_DIR` in the run that leaked.
  The fix works without knowing.

## Origin and roadmap trace

- **Origin:** in the planner session of `recoverable-session-handoff-interruption`,
  the owner asked "What's the deal w the git name and email issue". They
  were offered (1) unsetting the repository-level identity and (2) a small
  governed change so the leaking test can never write to the real
  repository, and replied "Yes both". On 2026-10-29 they approved this plan's
  protected meaning ("Approve").
- **Roadmap:** standalone owner objective. None of the active roadmaps
  (`action-framework`, `action-framework-conversion`,
  `owner-configured-models-toward-automated-lifecycle-handoffs`) cover test
  hygiene.
- **Improvement packets:** scanned `improvements/features/`
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `domain-packs`, `optimize-harness-context-compaction`). None is related,
  so none is used or changed.
- **Base:** `5cf6fabbd5d05b1d74771d7084892a922fd7dbd2` on
  `change/isolate-test-git-identity`.
- **Repository publication policy:** `balanced` (recorded in `AGENTS.md`).
