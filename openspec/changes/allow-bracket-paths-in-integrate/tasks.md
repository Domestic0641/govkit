# Tasks

## 1. Accept bracket paths

- [ ] 1.1 In `.openspec-kit/lib/integrate.mjs` `validateIntegrationPath`, change `/[\x00-\x1f*?\[\]]/u` to `/[\x00-\x1f*?]/u`. Change nothing else in the function (design D1). Proof: diff shows one regex change.

## 2. Tests

- [ ] 2.1 In `tests/default-branch-integration.test.mjs`, extend "integration accepts exact facts and rejects unsafe inputs before effects": assert `parseIntegrationArgs` accepts `--path a/Table[Column].json` (path appears in `.paths`), and add `x?y` and `x\ny` to the rejected list (design D3).
- [ ] 2.2 Add a fixture test: temp bare remote and clone; commit `base` as **B** on `main`; branch `change/bracket-fixture`, commit `jobs/Table[Column].json` as **C**; run `.openspec-kit/bin/integrate.mjs integrate-paths --tip C --base B --expected-default B --json` and assert `status` `ok` and `paths` deep-equals `['jobs/Table[Column].json']` (design D3). Clean up the temp dir.
- [ ] 2.3 Confirm 2.1 and 2.2 fail before task 1.1 and pass after it.

## 3. Verify

- [ ] 3.1 Run `node --test tests/default-branch-integration.test.mjs` and the full suite; record results in `evidence.md`.
- [ ] 3.2 Run `openspec validate allow-bracket-paths-in-integrate --strict`.
