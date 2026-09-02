## 1. Narrow the authentication boundary

- [ ] 1.1 Accept only credential-free HTTPS canonical endpoints for release operations and reject SSH, scp-form, file, credential-bearing, and unsupported endpoint forms before authentication.
- [ ] 1.2 Remove SSH, generic Git-helper, and direct environment-token route discovery while preserving endpoint fingerprinting, secret-safe diagnostics, and contained Git configuration.
- [ ] 1.3 Make GitHub CLI the single authentication tool and verify the active actor and exact host before private repository access.

## 2. Add safe attended login and persistence

- [ ] 2.1 When no usable account exists in an attended terminal, explain the persistent login effect, require exact confirmation, and invoke GitHub CLI's HTTPS web login without automatic account switching or scope expansion.
- [ ] 2.2 Verify a new login with `gh auth status --active --hostname <host> --json hosts` without exposing the token; require one successful active entry whose `tokenSource` identifies the operating system credential store, reject file or environment sources, remove only the newly created unsafe login, and stop with actionable secure-storage guidance.
- [ ] 2.3 In headless execution, missing-tool, declined-login, expired, mismatched, and multiple-account states, stop before heavyweight checks and publication with concise secret-safe guidance.
- [ ] 2.4 Reuse a valid saved GitHub CLI login on later invocations without another login prompt.

## 3. Preserve contained release operations

- [ ] 3.1 Keep the GitHub CLI credential in parent-process memory and serve it to network Git only through the fixed repository-scoped local IPC responder.
- [ ] 3.2 Revalidate the host, account, HTTPS endpoint, fingerprint, and GitHub CLI route immediately before publication and stop on drift.
- [ ] 3.3 Preserve tag-only publication, exact confirmation, hook and configuration containment, post-attempt ref comparison, fresh authenticated verification, and immutable-effect recovery.

## 4. Rewrite maintainer documentation

- [ ] 4.1 Rewrite `docs/release-readiness.md` in short, ordered steps covering GitHub CLI installation, attended login, secure persistence, saved-login reuse, identity checking, publication approval, and recovery.
- [ ] 4.2 Remove SSH, generic-helper, direct-token, and `GITHUB_ACTOR` guidance; keep read-access versus tag-write authority and private-endpoint redaction explicit.
- [ ] 4.3 Update focused documentation-contract assertions without coupling tests to incidental prose; keep installed Kit documentation unchanged.

## 5. Replace invalidated evidence

- [ ] 5.1 Add deterministic tests for HTTPS-only admission, saved GitHub CLI reuse, attended login confirmation, secure-store verification, unsafe fallback cleanup, headless refusal, account ambiguity, and authentication drift.
- [ ] 5.2 Use sentinel credentials and private endpoint fixtures to verify that secrets never reach URLs, argv, logs, errors, or durable evidence and that only the exact transient Git boundary can receive the credential.
- [ ] 5.3 Run focused release and documentation tests, strict OpenSpec validation, and the affected fast and integration inventories; replace superseded multi-route evidence with exact results and limitations.
- [ ] 5.4 Prepare Human Acceptance for first-run attended login, second-run saved-login reuse, and secret-safe failure states without performing a tag push absent separate publication authority.
