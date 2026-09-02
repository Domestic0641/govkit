# Execution evidence

## Automated Evidence 1: HTTPS and GitHub CLI are the only route

- **Result:** Supported within deterministic repository tests.
- `tests/release-command.test.mjs` accepts credential-free HTTPS endpoints and rejects SSH, scp-form, file, credential-bearing, and unsupported endpoints.
- Authentication discovery uses only GitHub CLI. It verifies one active account for the exact host, checks the authenticated actor, and rejects ambiguous, expired, mismatched, file-backed, and environment-backed states.
- A valid operating-system-credential-store login is reused without prompting.
- An attended missing-login state requires exact confirmation before running `gh auth login --hostname <host> --git-protocol https --web`. Headless and declined states stop before private access or publication.
- If a newly created login falls back to plaintext storage, the flow removes only that login and stops. Cleanup failure is reported as unresolved unsafe state.

## Automated Evidence 2: Credentials remain contained

- **Result:** Supported within deterministic repository tests.
- The GitHub CLI token remains in parent-process memory. Network Git can obtain it only from the existing mode-restricted local IPC responder.
- Git requires the exact normalized repository path with `credential.useHttpPath=true`. Missing or different paths receive no credential.
- Ambient GitHub token and askpass variables are removed from network Git. Sentinel credentials do not appear in URLs, argv, logs, errors, or this evidence record.
- Authentication is revalidated immediately before publication; host, account, endpoint, fingerprint, or route drift stops the operation.

## Automated Evidence 3: Release behavior and documentation remain coherent

- `node --test tests/release-command.test.mjs tests/toolkit-documentation.test.mjs` passed **25 of 25** tests.
- `./osgk-test --integration` passed **47 of 47** tests.
- `./osgk-test` passed **165 of 167** tests. The two failures are outside this change: one concurrent improvement-guidance wording assertion and one missing optional Pi isolated-review adapter (`MODULE_NOT_FOUND`). Neither failure exercises release authentication.
- `openspec validate make-release-authentication-reliable --strict --json` passed under OpenSpec 1.8.0.
- A read-only Fresh Reader using the requested Terra/low profile found the rewritten guide clear on HTTPS-only use, GitHub CLI login, secure persistence, saved-login reuse, identity checks, publication approval, and recovery. Its only wording concern—an ambiguous multiple-account stop—was corrected.
- The guide remains project-owned; installed Kit documentation is unchanged.

## Human Acceptance 1: First login and secure persistence

- **Status:** Pending separately authorized Human Acceptance.
- On a machine with a working operating-system credential store and no saved account for the canonical host, run `./osgk-release` in an attended terminal. Confirm the login, complete GitHub CLI's browser flow, verify the reported actor, and answer `no` at `Publish now? [yes/no]:`.
- Confirm that GitHub CLI reports the active login from the operating-system credential store. Do not publish a tag without separate publication authority.

## Human Acceptance 2: Saved-login reuse and safe failures

- **Status:** Pending separately authorized Human Acceptance.
- Run `./osgk-release` again and verify that it reuses the saved account without another login prompt, then answer `no` at publication approval.
- Separately observe that headless, declined, expired, ambiguous, and unsafe storage states stop with secret-safe guidance before publication.

## Limitations

No live GitHub login, private-repository access, account mutation, or tag push was performed during implementation. Tests model GitHub CLI responses and the Git credential boundary on Linux; they do not prove real macOS or Windows credential-store behavior or production tag-write permission. Human Acceptance therefore remains pending.

## Human Acceptance correction: installed but incompatible GitHub CLI

- **Observation:** HA 1 on Ubuntu found `gh 2.45.0` installed, but
  `gh auth status --hostname github.com --json hosts` exited 1 with
  `unknown flag: --json`. The release command incorrectly reported
  `authentication-github-cli-missing`. No login or private access occurred.
- **Correction:** An unavailable executable remains
  `authentication-github-cli-missing`. An installed CLI that rejects required
  `--json` or `--active` status flags now reports
  `authentication-github-cli-unsupported` with capability-based upgrade
  guidance. Other fatal status failures use `authentication-status-failed`.
- **Proof:** The focused release and documentation suite passes 26 of 26. A
  deterministic test reproduces the observed Ubuntu 2.45.0 error shape
  separately from a missing executable. Running `./osgk-release` locally now
  reports `authentication-github-cli-unsupported` with the capability-based
  upgrade instruction. HA 1 remains pending after the maintainer upgrades
  GitHub CLI.
- **Bounded review:** Reinspection found the observed failure classified
  without exposing stderr, the documentation aligned with runtime guidance,
  and the existing authentication and publication guarantees unaffected.
  Strict OpenSpec validation and `git diff --check` pass.
