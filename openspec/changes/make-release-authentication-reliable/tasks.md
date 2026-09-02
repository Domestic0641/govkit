## 1. Define and test the authentication boundary

- [ ] 1.1 Add focused fixtures for canonical HTTPS, SSH URL, and SSH scp-form parsing that resolve one credential-free endpoint, host, protocol, and repository identity and reject ambiguous or credential-bearing URLs.
- [ ] 1.2 Add a sealed authentication-context model that separates the ordinary sanitized host/account/protocol/route and endpoint fingerprint, the transient exact credential-free endpoint used by Git and immediate approval, and private credential inputs; test every output, error, and durable-evidence boundary.
- [ ] 1.3 Add deterministic route-selection tests for supported SSH, environment-token, selected Git-helper, and active GitHub CLI routes, including missing, expired, mismatched, unsupported, and multiple-account or multiple-route states; cover helper configuration origins, disabled includes, shell snippets, unsafe arguments, and unresolved or ambiguous executables.

## 2. Implement contained route adapters

- [ ] 2.1 Implement contained non-interactive SSH qualification without key creation, upload, prompts, HTTPS credential access, or ambient Git callbacks.
- [ ] 2.2 Implement endpoint-scoped helper discovery from direct system/user keys with includes disabled; admit one safely parsed and resolved non-shell helper, invoke it directly by argv for bounded `get`, seal the credential, and reject all unsupported or ambiguous forms without executing them.
- [ ] 2.3 Implement environment-token and GitHub CLI host/account adapters without persistent `gh auth setup-git`, automatic login or account switching, token-scope changes, or credential exposure.
- [ ] 2.4 Implement one fixed project-owned transient credential responder for HTTPS network Git that serves sealed credentials only for `get`, ignores `store` and `erase`, and is cleaned with its invocation state; cover mutation attempts and hostile helper/CLI output with sentinel-secret tests.
- [ ] 2.5 Convert adapter output and failures into allowlisted sanitized identity fields, stable failure classes, and actionable attended or headless guidance without retaining credentials or private repository URLs.

## 3. Bind authentication to the release journey

- [ ] 3.1 Resolve and qualify authentication before heavyweight candidate checks, report the selected non-secret identity, and thread the same sealed context through canonical version/tag inspection and candidate preparation.
- [ ] 3.2 Revalidate the sealed host, account, endpoint, protocol, and route immediately before publication and stop on drift without selecting a replacement route.
- [ ] 3.3 Use the sealed context and fixed responder for the exact tag-only push, post-attempt canonical ref comparison, and fresh normal canonical clone while preserving hook containment, `--no-follow-tags`, transient exact-endpoint confirmation, sanitized durable evidence, and no-effect versus ambiguous-effect recovery.
- [ ] 3.4 Extend release-command scenarios for early authentication failure, read-access versus write-permission limits, rejected pushes, successful pushes followed by authentication or verification failure, cleanup, and credential-safe diagnostics.

## 4. Update maintainer documentation

- [ ] 4.1 Update `docs/release-readiness.md` with supported authentication routes, early selection and disclosure, multiple-account resolution, attended and headless guidance, access-versus-write limits, and post-publication failure handling.
- [ ] 4.2 Add focused documentation-contract assertions for authentication ownership, authority, containment, and redaction without coupling tests to incidental prose; confirm installed Kit documentation remains unchanged.

## 5. Validate and prepare evidence

- [ ] 5.1 Run the focused release-command and documentation tests, then strict OpenSpec validation and the affected fast and integration inventories; record exact results and limitations under the proposal's Automated Evidence labels.
- [ ] 5.2 Inspect all authentication subprocess and failure paths with sentinel credentials and private repository locators: verify that raw secrets and credential-bearing URLs never reach argv or disclosed/durable output; the exact credential-free endpoint reaches only required transient Git argv/config and immediate approval; and logs, errors, evidence, and repository state retain only the sanitized host and endpoint fingerprint.
- [ ] 5.3 Prepare the Human Acceptance observations starting from `./osgk-release` for one already authenticated private-repository route and for sanitized missing, expired, mismatched, headless, and multiple-account states; perform no real login, account mutation, private access, or tag push without separate authority.
