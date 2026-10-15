# Tasks

Use proposal, design and the delta specification. Implementation stays inside
`.openspec-kit/bin/openspec-preflight.mjs` and `tests/openspec-preflight.test.mjs`.
A need to touch any other file, or to change placement, runtime selection or
an existing failure code other than as described, returns to planning.

## 1. Preflight compares real folders

- [x] 1.1 Add the canonical-root helper. In `openspec-preflight.mjs`, add `canonicalRoot(role, path)` per design Decision 1: `realpath(resolve(path))`; on error `fail('root_unresolvable', { failedContract: \`root.${role}\`, role, path, reason })`. Expected: one local helper reusing the existing `fail`/`reportFailure` path.
- [x] 1.2 Canonicalize the project root and Git identity. Make `projectRoot` the canonical result for role `project` before the configuration path is derived. Compute `repositoryIdentity` with role `git` from `git rev-parse --show-toplevel`. Expected: success output reports the real folder.
- [x] 1.3 Canonicalize Doctor, Status and Context roots before comparison. Follow design Decision 2. Keep the shape checks in `needsContext` and `contextResolvesStatus`; pass them canonical values and compare with strict equality. Keep raw upstream values in failure details. Expected: aliases agree, real different folders keep `doctor_root_mismatch`/`context_unresolved`, unresolvable paths give `root_unresolvable`.

## 2. Focused tests prove the contract

- [x] 2.1 Add four cases to `tests/openspec-preflight.test.mjs` using the existing fixture helpers: (a) direct path passes and reports `repositoryIdentity` equal to `realpath` of the fixture (the temporary folder may itself be an alias on some hosts); (b) a symbolic link to the fixture, used as the fixture path so `--root` and cwd are the alias while the fake OpenSpec reports the direct path, passes in ordinary mode (Status/Context comparison) and in bootstrap mode (Doctor comparison) with the same identity (skip with a stated reason where symlink creation is unsupported); (c) a Doctor root naming a real separate temporary folder fails with `doctor_root_mismatch`; (d) a nonexistent Doctor root fails with `root_unresolvable`, `failedContract: 'root.doctor'`. Expected: Automated Evidence 1–3.
- [x] 2.2 Update the existing bootstrap wrong-root assertion that uses `/different-root` so it points at a real separate folder and still expects `doctor_root_mismatch`, or fold it into case 2.1(c). Expected: no lost coverage and no duplicate case.
- [x] 2.3 Run the complete `openspec-preflight` suite, strict `openspec validate canonicalize-preflight-root-identity`, and `git diff --check`; record results, limitations (no Windows host run) and the stable Evidence labels in `evidence.md` in this change. Expected: Automated Evidence 4; delivery ready for Change Review.
