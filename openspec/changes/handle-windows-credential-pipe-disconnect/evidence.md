# Execution evidence

## Automated Evidence 1: Connection policy — passed

`node --test --test-name-pattern='saved secure GitHub CLI login|sealed GitHub CLI credential state|credential server preserves half-open' tests/release-command.test.mjs` passed all three selected cases. The new case observed `allowHalfOpen: true`, constructed the expected credential response, emitted a connection-level `EPIPE`, and completed without an uncaught process error.

## Automated Evidence 2: Retained authentication safety — passed

The same focused invocation retained the existing real responder and Git credential-fill round trips, repository scope, secret-free public identity, authentication drift refusal, saved-login selection, and idempotent cleanup. Three selected tests passed in about 0.32 seconds; the rest of the release integration file was intentionally skipped.

## Automated Evidence 3: Structure — passed

`node --check .openspec-kit/lib/release-auth.mjs`, strict selected-change OpenSpec validation, test inventory validation, and `git diff --check` passed. The added requirement is archive-applicable and does not overlap active deltas. No documentation changed because the command and operator decision remain unchanged.

## Human Acceptance 1: Native Windows recovery and installed baseline — pending

After reviewed publication, use the canonical external PowerShell bootstrap against `C:\Dev\dagster-etl`, because the currently installed coordinator contains the defect and cannot acquire its own correction. The bootstrap must upgrade without an unhandled `EPIPE`; a subsequent `node .openspec-kit/bin/osgk-upgrade.mjs` must return `already-current` or another controlled secret-safe result.

## Change Review

- Isolated Stage 1 found no blocking or material implementation issue. `allowHalfOpen: true` directly preserves the response side after request EOF, and the connection error listener is registered before parsing or response writes without intercepting server-listen or downstream Git failures.
- The optional server factory remains a narrow test seam; production defaults to Node's imported `createServer`. Existing real Linux responder/Git credential-fill coverage remains intact, and cleanup is idempotent and clears the server-captured secret reference.
- Limitation: the injected socket emits `EPIPE` synchronously and does not reproduce native Windows scheduling. The persistent listener provides the same containment for later asynchronous emission, but native Windows Human Acceptance remains required.
- Stage 2 finds the delivery faithful, proportional, archive-applicable, and ready for Human Acceptance after separately authorized publication.
- Final recovery-path review corrected HA sequencing: first acquisition must use the external PowerShell bootstrap, followed by the installed-launcher baseline. This changes no implementation, command contract, or automated evidence.
