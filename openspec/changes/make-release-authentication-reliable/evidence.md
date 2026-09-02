# Execution evidence

## Automated Evidence 1: Credential routes are selected and contained

- **Review result:** `supported within repository test conditions` after the
  consolidated correction. This replaces the contradicted and inconclusive
  evidence recorded for delivery `a0ab7f5` and resolves Review Findings 1–3.
- **Behavior exercised:** `tests/release-command.test.mjs` covers credential-free
  HTTPS, SSH URL, and SSH scp-form parsing; stable endpoint fingerprints;
  incompatible and ambiguous route selection; environment-token, helper, CLI,
  and SSH route identities; direct system/user helper-origin handling with
  includes disabled in production; shell and unsafe-argument rejection;
  Windows-relevant absolute helper syntax; direct helper `get`; the fixed
  responder's `get`, ignored `store`/`erase`, and cleanup; and Git's actual
  invocation of the fixed responder.
- **Observed commands:**
  - `node --test tests/release-command.test.mjs` passed 22 of 22 tests after
    the review corrections.
  - `./osgk-test` passed 181 of 181 fast tests after installing the declared
    runtime dependencies with `npm install --ignore-scripts --no-package-lock
    --no-audit --no-fund`.
- **Containment observation:** Network Git receives system/global configuration
  suppression, terminal-prompt suppression, hooks suppression, and only the
  sealed route. Ambient token and askpass variables are removed. HTTPS
  credentials remain in the parent process and are served through one
  mode-restricted local IPC endpoint to the constant project responder;
  credentials do not enter Git argv or a plaintext state file. Git requests
  must include the exact normalized repository path.
- **Limitation:** Fixtures establish the implemented route contracts on this
  Linux environment. They do not establish production account permissions,
  cross-platform credential-manager behavior, or tag-write access.

## Automated Evidence 2: Failures are early, actionable, and secret-safe

- **Review result:** `supported within repository test conditions` after the
  consolidated correction. This replaces the contradicted and inconclusive
  evidence recorded for delivery `a0ab7f5` and resolves Review Findings 1, 4,
  and 5.
- **Behavior exercised:** Sentinel credentials and a private repository locator
  were used against route ambiguity, rejected credential-bearing endpoints,
  hostile helper output, drift, responder cleanup, rejected push, ambiguous
  accepted push, and post-push verification failure paths. Public identity and
  error objects retained only allowlisted host, account, protocol, route,
  endpoint fingerprint, stable failure class, guidance, and effect facts.
- **Subprocess inspection:** The environment-token or helper secret is retained
  only in the parent process and responder output consumed by Git.
  The exact credential-free endpoint is transient in Git argv/config and exact
  publication disclosure. Credential-bearing URLs, helper stdout/stderr, raw
  secrets, and private repository URLs are absent from disclosed errors and
  this durable record.
- **Cleanup:** Fixtures observed idempotent IPC cleanup after normal use and
  after authentication drift. Validation-only `node_modules/` was moved to the
  desktop trash after the broad inventories; it remains recoverable there and
  is not repository state.
- **Limitation:** No live private endpoint, real credential, login, account
  mutation, or real tag push was used. A fixture cannot prove GitHub token
  expiry behavior or a production helper's platform integration beyond the
  modeled subprocess contract.

## Automated Evidence 3: Existing release guarantees remain coherent

- **Review result:** `supported within repository test conditions` for legacy
  local-release guarantees only. It does not establish HTTPS or SSH
  authentication behavior.
- **Observed commands:**
  - `./osgk-test --integration` passed 48 of 48 integration tests, including
    release-command publication, post-attempt comparison, callback containment,
    fresh-clone, installation, upgrade, and recovery journeys.
  - `openspec validate make-release-authentication-reliable --strict --json`
    passed with zero issues under OpenSpec 1.8.0.
  - `openspec show make-release-authentication-reliable --json --deltas-only`
    reported one `MODIFIED` `release-readiness` requirement with all seven
    accepted scenarios preserved and five authentication scenarios added.
  - `git diff --check` passed.
- **Feature policy:** The change alters accepted release behavior and correctly
  omits `skip_specs`; the delta remains applicable to the current accepted
  requirement.
- **Documentation evaluation:** In-context review found the maintainer journey
  ordered from preparation through failure recovery, with one project-owned
  canonical page and no installed Kit edit. A read-only Fresh Reader using the
  fixed `gpt-5.6-terra`, reasoning `low` profile reported no comprehension
  failures across supported routes, attended/headless preparation, ambiguity,
  disclosure, permission, gating, or post-push recovery. Actual runtime model
  identity was not independently exposed.

## Human Acceptance 1: An authenticated maintainer reaches publication confirmation

- **Status:** `pending` for Change Review and later authorized Human Acceptance.
- **Prepared observation:** Starting from `./osgk-release` in a clean private
  repository with exactly one already authenticated supported route, observe
  the sanitized host/account/protocol/route and endpoint fingerprint, allow
  read-only qualification to finish, and stop at the unchanged exact
  `Publish now? [yes/no]:` disclosure. Answer `no`; perform no tag push without
  separate exact publication authority.

## Human Acceptance 2: Authentication trouble stops before publication

- **Status:** `pending` for Change Review and later authorized Human Acceptance.
- **Prepared observations:** From `./osgk-release`, exercise sanitized missing,
  expired, host/account-mismatched, headless, and multiple-account or route
  states. Each must stop before heavyweight checks and publication with a
  non-secret identity or failure class and an actionable preparation step.
  Perform no login, account switch, scope change, real private access, or tag
  push without separate authority.

## Execution limitations

Execution establishes deterministic behavior, repository integration, and
documentation comprehension. It does not establish real private-repository
access, tag-write permission, macOS or Windows credential-manager execution,
or Human Acceptance. Independent Change Review and both Human Acceptance
observations remain pending.

## Evidence invalidated by the owner correction

The owner-approved HTTPS-and-GitHub-CLI-only correction supersedes the
multi-route implementation and evidence above. The existing results remain an
accurate historical record of what was tested, but they do not prove the new
attended login, secure persistence, plaintext-fallback rejection, saved-login
reuse, or simplified documentation contract. Tasks are reopened and Change
Execute must replace this evidence before the originating Change Review can
resume.
