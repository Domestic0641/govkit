# Execution evidence

## Automated Evidence 1: HTTPS and GitHub CLI are the only route

- **Result:** Supported within deterministic repository tests.
- `tests/release-command.test.mjs` accepts credential-free HTTPS endpoints and rejects SSH, scp-form, file, credential-bearing, and unsupported endpoints.
- Authentication discovery uses only GitHub CLI. It verifies one active account for the exact host, checks the authenticated actor, accepts the operating system credential store or GitHub CLI's exact protected current-user `hosts.yml`, and rejects ambiguous, expired, mismatched, environment-backed, unrelated-file, wrong-owner, and permission-exposed states.
- A valid operating-system-credential-store login is reused without prompting.
- An attended missing-login state requires exact confirmation before running `gh auth login --hostname <host> --git-protocol https --web`. Headless and declined states stop before private access or publication.
- If a newly created login uses an unsafe file, the flow removes only that login and stops. Cleanup failure is reported as unresolved unsafe state.

## Automated Evidence 2: Credentials remain contained

- **Result:** Supported within deterministic repository tests.
- The GitHub CLI token remains in parent-process memory. Network Git can obtain it only from the existing mode-restricted local IPC responder.
- Git requires the exact normalized repository path with `credential.useHttpPath=true`. Missing or different paths receive no credential.
- Ambient GitHub token and askpass variables are removed from network Git. Sentinel credentials do not appear in URLs, argv, logs, errors, or this evidence record.
- Authentication is revalidated immediately before publication; host, account, endpoint, fingerprint, or route drift stops the operation.

## Automated Evidence 3: Release behavior and documentation remain coherent

- `node --test tests/release-command.test.mjs tests/toolkit-documentation.test.mjs` passed **27 of 27** tests after the trusted-single-user correction.
- `./osgk-test --integration` passed **47 of 47** tests.
- `./osgk-test` passed **165 of 167** tests. The two failures are outside this change: one concurrent improvement-guidance wording assertion and one missing optional Pi isolated-review adapter (`MODULE_NOT_FOUND`). Neither failure exercises release authentication.
- `openspec validate make-release-authentication-reliable --strict --json` passed under OpenSpec 1.8.0.
- A read-only Fresh Reader using the requested Terra/low profile found the rewritten guide clear on HTTPS-only use, GitHub CLI login, secure persistence, saved-login reuse, identity checks, publication approval, and recovery. Its only wording concern—an ambiguous multiple-account stop—was corrected.
- The guide remains project-owned; installed Kit documentation is unchanged.

## Human Acceptance 1: First login and secure persistence

- **Status:** Accepted with an explicit observation limitation.
- On a machine with a working operating-system credential store or protected GitHub CLI `hosts.yml`, run `./osgk-release` in an attended terminal. Confirm login if needed, verify the reported actor, and answer `no` at `Publish now? [yes/no]:`.
- Confirm that GitHub CLI reports the active login from the accepted source. Do not publish a tag without separate publication authority.
- **Observed:** The owner upgraded GitHub CLI and established account
  `Domestic0641`; the release command did not itself initiate that first login.
  Automated coverage proves the confirmed first-login branch. The owner
  explicitly accepted the delivery with this manual-observation limitation.

## Human Acceptance 2: Saved-login reuse and safe failures

- **Status:** Passed and explicitly accepted.
- Run `./osgk-release` again and verify that it reuses the saved account without another login prompt, then answer `no` at publication approval.
- Separately observe that headless, declined, expired, ambiguous, and unsafe storage states stop with secret-safe guidance before publication.
- **Observed:** `./osgk-release` reused `Domestic0641` without a login prompt,
  completed every fast and integration check, published only `v1.7.0` after
  exact `yes`, and passed fresh canonical verification. The canonical tag
  object is `f689876d795d1b64eb1a78ae969503cba164d206`, commit is
  `17b2e98f590e5ed217767415c3b40fcd35893d64`, and tree is
  `c73510e28c148abe4082bca47631dcabdbbf584a`. Independent read-only comparison
  confirmed matching local and canonical tag identities. The owner then
  explicitly accepted the delivery. No token was displayed or retained.

## Limitations

No live GitHub login or account mutation was performed during implementation. Tests model the Git credential boundary on Linux; they do not prove real macOS or Windows credential-store behavior. Human Acceptance later proved production tag-write permission and fresh canonical verification on the accepted VPS journey.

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
  upgrade instruction. The maintainer later upgraded GitHub CLI and completed
  the accepted release journey.
- **Bounded review:** Reinspection found the observed failure classified
  without exposing stderr, the documentation aligned with runtime guidance,
  and the existing authentication and publication guarantees unaffected.
  Strict OpenSpec validation and `git diff --check` pass.

## Trusted single-user VPS protected-file correction

- **Observed source:** GitHub CLI reports account `Domestic0641` from its
  active `/home/ubuntu/.config/gh/hosts.yml`. Filesystem inspection reports
  owner UID 1001 and mode `600`. No token value was read or retained.
- **Automated proof:** Focused tests pass 27 of 27 and cover accepted keyring,
  accepted exact protected file, wrong owner, group-readable mode, unrelated
  file, environment source, saved-login reuse, and unsafe-new-login cleanup.
- **Live qualification:** The corrected authentication boundary accepted the
  existing account and reported only host `github.com`, account `Domestic0641`,
  protocol `https`, route `github-cli`, and endpoint fingerprint. The transient
  credential responder was cleaned up immediately. No tag or account changed.
- **Result:** Protected file admission is supported within the observed VPS
  conditions. The full `./osgk-release` journey was later observed through the
  successful `v1.7.0` publication and canonical verification.
- **Bounded review:** Reinspection confirmed exact-path resolution,
  effective-user ownership, mode-bit enforcement, secret-safe errors, and no
  change to tag-only publication or immutable-effect recovery. Strict OpenSpec
  validation and `git diff --check` pass.

## Completion evidence

- **Acceptance:** The owner explicitly accepted the delivery after canonical
  `v1.7.0` publication and verification.
- **Specification:** OpenSpec archive synchronized one modified
  `release-readiness` capability with no additions, removals, or renames.
- **Archive:** The active change moved transactionally to
  `openspec/changes/archive/2026-09-02-make-release-authentication-reliable`.
- **Roadmap:** Item 1 is Done and Item 2 is Active. No successor planning or
  implementation was initiated.
