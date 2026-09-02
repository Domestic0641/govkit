## 1. Compatibility contract and recommendation

- [x] 1.1 Advance the Pi compatibility protocol and extension self-tag to the reviewed `v1.9.1` candidate identity; make package guidance defer to the preflight and keep candidate qualification authoritative if release selection differs.
- [x] 1.2 Refactor the read-only compatibility preflight to distinguish install, upgrade, none, unavailable-Pi skip, and indeterminate states; print concise human-readable output by default and expose equivalent structured output explicitly.
- [x] 1.3 Add focused fixtures for absent, mismatched, exact, unavailable, and unreadable Pi/package observations without exposing unrelated global configuration.

## 2. Install and upgrade integration

- [x] 2.1 Invoke the incoming compatibility result from one shared source-free post-operation hook after successful install and upgrade and on `already-current`, without copying checks across entry points or coupling Kit success to optional Pi readiness.
- [x] 2.2 Preserve separate user consent by printing but never executing the exact `pi install` command, and prove repository checkpoint/status remain unchanged by the check.
- [x] 2.3 Add one injected shared-hook matrix for install, upgrade, and `already-current`, including unavailable/indeterminate advice, without repeating full Git installation journeys.

## 3. Release binding

- [x] 3.1 Compare only root `package.json` and `.openspec-kit/pi/package/extensions/**` with the canonical predecessor during candidate qualification.
- [x] 3.2 Refuse before local tag creation or push when a changed Pi runtime/package surface has a protocol requirement or extension self-tag different from the candidate; leave documentation and tests without independent version ownership and leave non-Pi releases unaffected.
- [x] 3.3 Add one table-driven focused release check reproducing the `v1.9.0` changed-extension/stale-pin defect, candidate-bound success, and an unaffected non-Pi delta; do not exercise publication Git behavior.

## 4. User and maintainer guidance

- [x] 4.1 Add the Pi-user extension step and prerequisites to the root and canonical Getting Started installation journey.
- [x] 4.2 Make the installed README and installed Getting Started journey explain automatic post-upgrade checking, explicit install/upgrade action, no-action, and limitations.
- [x] 4.3 Update the Pi package README and release-readiness guide without duplicating their canonical procedures or release identity, then apply the in-context writing evaluation and a Fresh Reader only if journey ambiguity remains.

## 5. Evidence and delivery

- [x] 5.1 Create `evidence.md` and `findings.md`; preserve the `v1.9.0` false-ready observation and map Automated Evidence 1–3 and Human Acceptance 1–2 without treating publication or live installation as pre-approved.
- [x] 5.2 Run only the affected named Pi, acquisition-hook, release-binding, documentation, distribution, and inventory checks plus strict OpenSpec validation and `git diff --check`; run a full integration family only if a named publication, Git, installer-engine, or comparable boundary was invalidated.
- [x] 5.3 Reconcile every requirement and task against the confirmed user journey, checkpoint the delivery, and hand it to Change Review. Do not publish `v1.9.1` or mutate an installed user package during execution.
