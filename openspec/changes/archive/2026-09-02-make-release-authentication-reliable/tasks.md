## 1. Narrow the authentication boundary

- [x] 1.1 Accept only credential-free HTTPS canonical endpoints for release operations and reject SSH, scp-form, file, credential-bearing, and unsupported endpoint forms before authentication.
- [x] 1.2 Remove SSH, generic Git-helper, and direct environment-token route discovery while preserving endpoint fingerprinting, secret-safe diagnostics, and contained Git configuration.
- [x] 1.3 Make GitHub CLI the single authentication tool and verify the active actor and exact host before private repository access.

## 2. Add safe attended login and persistence

- [x] 2.1 When no usable account exists in an attended terminal, explain the persistent login effect, require exact confirmation, and invoke GitHub CLI's HTTPS web login without automatic account switching or scope expansion.
- [x] 2.2 Verify a login without exposing the token; accept an operating system credential-store source or GitHub CLI's exact current-user-owned `hosts.yml` with no group or other permission bits, reject environment and arbitrary or permission-exposed file sources, remove only a newly created unsafe login, and stop with actionable protected-storage guidance.
- [x] 2.3 In headless execution, missing-tool, declined-login, expired, mismatched, and multiple-account states, stop before heavyweight checks and publication with concise secret-safe guidance.
- [x] 2.4 Reuse a valid saved GitHub CLI login on later invocations without another login prompt.

## 3. Preserve contained release operations

- [x] 3.1 Keep the GitHub CLI credential in parent-process memory and serve it to network Git only through the fixed repository-scoped local IPC responder.
- [x] 3.2 Revalidate the host, account, HTTPS endpoint, fingerprint, and GitHub CLI route immediately before publication and stop on drift.
- [x] 3.3 Preserve tag-only publication, exact confirmation, hook and configuration containment, post-attempt ref comparison, fresh authenticated verification, and immutable-effect recovery.

## 4. Rewrite maintainer documentation

- [x] 4.1 Update `docs/release-readiness.md` in short, ordered steps covering GitHub CLI installation, attended login, credential-store or protected `hosts.yml` persistence, saved-login reuse, identity checking, publication approval, and recovery.
- [x] 4.2 Remove SSH, generic-helper, direct-token, and `GITHUB_ACTOR` guidance; keep read-access versus tag-write authority and private-endpoint redaction explicit.
- [x] 4.3 Update focused documentation-contract assertions without coupling tests to incidental prose; keep installed Kit documentation unchanged.

## 5. Replace invalidated evidence

- [x] 5.1 Add deterministic tests for credential-store and protected `hosts.yml` admission, ownership and permission rejection, unsafe new-login cleanup, saved-login reuse, and the preserved authentication failures.
- [x] 5.2 Use sentinel credentials and private endpoint fixtures to verify that secrets never reach URLs, argv, logs, errors, or durable evidence and that only the exact transient Git boundary can receive the credential.
- [x] 5.3 Run focused release and documentation tests and strict OpenSpec validation; replace invalidated secure-store-only evidence with exact results and limitations.
- [x] 5.4 Resume Human Acceptance using the observed protected GitHub CLI file, verify saved-login reuse, and stop before a tag push absent separate publication authority.
