# Change Review Findings

## Review Preflight

- **Entry provenance:** Human. The owner supplied an External Governed Work Packet containing owner-operated Change Review Stage 1 work.
- **Target:** Completed delivery of standalone change `make-windows-launcher-diagnostics-accurate` at `4e8ce4c3c0372eb1fc84a929c6cedfbad6bd77fd`.
- **Reviewed-plan base:** `ce2291566314e9861cb59deabd7b78070de5f3c4`, the delivery checkpoint's direct parent.
- **Branch and workspace:** `change/make-windows-launcher-diagnostics-accurate` in the matching clean Paseo worktree. The same-named remote ref resolves to the delivery checkpoint.
- **OpenSpec state:** Exact OpenSpec 1.8.0, Doctor healthy, planning complete, 15 of 15 tasks complete, and `skip_specs: true` with no delta artifact.
- **Coverage:** New. This is the first delivery review. The packet covers the complete delivery diff, implementation, tests, operator documentation, plan, evidence, and specification classification.
- **Stage 1 mode:** Context-integrated human entry using the supplied external Stage 1 analysis. No internal reviewer was dispatched.
- **Evidence dependencies:** The reviewed plan and Plan Review, the delivery diff, updater and Pi runtime scripts, focused tests, operator guide, accepted specifications, and `evidence.md`.
- **Paseo admission waiver:** Paseo admission reported `blocked` because provider and capability detection did not recognize the active Pi session. The owner waived that repository-required admission prerequisite for this Stage 2 record. Risk retained: Paseo did not independently confirm provider capability or placement. Git independently confirms the exact clean matching workspace and checkpoint. The waiver does not cover implementation, acceptance, completion, publication, or any other prerequisite.
- **Limitations:** The external reviewer did not run tests, OpenSpec, the updater, or Windows journeys. Its native-Windows assessment used the committed evidence, which covers Windows Server 2016 with GNU tar 1.35 rather than modern built-in Windows bsdtar.

## Stage 1 Source Preservation

Normal owning records are sufficient; the complete packet is not retained separately. This record preserves its material findings, reasons, affected surfaces, bounded remedies, limitations, and correction route. `evidence.md` preserves the local applicability checks and proof limitation. Source: owner-supplied External Governed Work Packet for Change Review Stage 1, bound to `4e8ce4c3c0372eb1fc84a929c6cedfbad6bd77fd` and received in the governing conversation. The packet remains advisory and grants no mutation, acceptance, or lifecycle authority.

## Review Finding 1 — CLI output omits the missing tool and launch error

- **Source:** External Change Review Stage 1 at `4e8ce4c3c0372eb1fc84a929c6cedfbad6bd77fd`; confirmed locally by inspecting `.openspec-kit/bin/osgk-updater.mjs`.
- **Concern:** `runUpdaterCommand()` and `runTarAttempt()` correctly attach `operation` and `errorCode` to `tool-unavailable`, but the updater's top-level failure JSON omits both fields.
- **Observable consequence:** A missing `gh` or `tar` can reach the operator only as generic `tool-unavailable`. The result does not identify the unavailable command or preserve `ENOENT`, although the reviewed plan requires the missing capability to remain identifiable.
- **Affected surfaces:** `.openspec-kit/bin/osgk-updater.mjs`, focused CLI-level cases in `tests/osgk-updater.test.mjs`, and affected operator-visible evidence.
- **Disposition:** Accept — blocking now.
- **Response class:** Local correction through Change Execute, followed by bounded Change Review.
- **Correction boundary:** Add the existing safe `operation` and `errorCode` fields to the top-level failure JSON and prove through the CLI boundary that missing `gh` and `tar` remain identifiable. Do not expose the raw cause or add a new diagnostic abstraction.
- **Protected meaning and roadmap:** Preserved. This completes the approved diagnostic behavior and has no roadmap effect.
- **Authority:** Review records this correction but does not authorize implementation.

## Review Finding 2 — PowerShell guidance and test fixture require a GNU-only tar option

- **Source:** External Change Review Stage 1 at `4e8ce4c3c0372eb1fc84a929c6cedfbad6bd77fd`; confirmed locally by inspecting `.openspec-kit/docs/install-or-upgrade.md` and `tests/osgk-updater.test.mjs`.
- **Concern:** The guide says `tar --force-local ...` also works with Windows `tar.exe`, while the ordinary built-in Windows implementation is libarchive bsdtar and does not support `--force-local`. The test archive fixture also passes `--force-local` unconditionally.
- **Observable consequence:** The documented normal PowerShell procedure and the Windows-sensitive updater test can fail on a standard modern Windows host even though production correctly tries the ordinary invocation first.
- **Affected surfaces:** `.openspec-kit/docs/install-or-upgrade.md`, `tests/osgk-updater.test.mjs`, and proof of the corrected documentation and Windows-sensitive test path.
- **Disposition:** Accept — blocking now.
- **Response class:** Local correction through Change Execute, followed by bounded Change Review.
- **Correction boundary:** Present the ordinary Windows tar command first and identify the `--force-local` plus forward-slash form only as GNU/MSYS recovery. Remove unconditional `--force-local` from the archive-creation fixture. Keep production's current-first, GNU-fallback behavior unchanged.
- **Protected meaning and roadmap:** Preserved. This makes the approved compatibility and documentation boundary accurate and has no roadmap effect.
- **Authority:** Review records this correction but does not authorize implementation.

## Evidence Limitation 1 — Frozen baseline omits two exact commands

- **Source:** External Change Review Stage 1 and local inspection of `evidence.md`.
- **Concern:** Automated Evidence 1 records the exact Pi command, but describes rather than records the sanitized release-acquisition and missing-`gh` invocations required by task 1.1.
- **Consequence:** The observations remain useful, but Automated Evidence 1 is not fully re-inspectable and cannot yet be treated as fully reconciled.
- **Disposition:** Accept — blocking acceptance readiness, not implementation correctness.
- **Response class:** Local evidence correction through Change Execute with the implementation batch, followed by bounded Change Review.
- **Correction boundary:** Recover and record the actual sanitized invocations from retained evidence if available. Otherwise perform the smallest bounded local re-verification needed to produce them, preserving the original observation's limits.

## Stage 2 Result

The two implementation-level findings and the evidence-record limitation are accepted. They fit the stable reviewed plan, change no accepted requirement or scenario, require no roadmap or plan correction, and leave `skip_specs: true` unchanged.

The delivery is **not acceptance-ready**. The eligible next route is one consolidated Change Execute correction covering the exact surfaces above, followed by bounded Change Review. Formal `Human Acceptance 1` remains pending until that review is stable. No implementation, Human Acceptance, completion, archive, push, or publication authority is granted by this record.

## Consolidated Correction Return

- **Authority:** Owner instructions `Execute` and `Waive Paseo workspace admission for this Change Execute correction and its bounded Change Review.`
- **Paseo prerequisite:** Waived, not passed. Git and OpenSpec identity checks remained mandatory.
- **Review Finding 1:** Implemented. The updater's top-level failure payload now includes the existing safe `operation` and `errorCode` fields and excludes the raw cause. Focused cases cover unavailable `gh` and `tar` payloads.
- **Review Finding 2:** Implemented. The PowerShell guide presents built-in Windows tar syntax first and limits `--force-local` to GNU/MSYS recovery. The test archive fixture tries ordinary tar first and uses the GNU-compatible form only after a launched failure.
- **Evidence Limitation 1:** Resolved from retained execution-session evidence. `evidence.md` now records the sanitized release-acquisition and missing-`gh` baseline invocations without repeating or reinterpreting the original observation.
- **Changed paths:** `.openspec-kit/bin/osgk-updater.mjs`, `.openspec-kit/docs/install-or-upgrade.md`, `tests/osgk-updater.test.mjs`, `findings.md`, and `evidence.md`.
- **Preserved behavior:** Production extraction order and archive validation; Pi launcher behavior; accepted specifications; `skip_specs: true`; standalone routing; pending Human Acceptance.
- **Invalidated proof:** The earlier updater test count, operator-guide accuracy statement, and missing-tool CLI-output proof. They are replaced by the correction evidence in `evidence.md`.
- **Return route:** Automatic bounded Change Review. No Human Acceptance is inferred.

## Bounded Change Review

- **Entry:** Automatic return from authorized Change Execute correction at working checkpoint `1d27ebab6877b228e7ff9d49879ede1f517f6900`.
- **Coverage:** Bounded. The five changed paths exactly match the accepted correction surfaces; protected plan meaning, production extraction behavior, accepted specifications, and roadmap relationship are unchanged.
- **Stage 1 mode:** Context-integrated. No reviewer was dispatched.
- **Review Finding 1:** Resolved. Direct updater CLI observations with process-local `PATH` values produced `tool-unavailable`, `operation: gh`, `errorCode: ENOENT` and `tool-unavailable`, `operation: tar`, `errorCode: ENOENT`. The payload excludes the raw cause.
- **Review Finding 2:** Resolved. The guide's normal path is valid for built-in Windows tar, GNU-only recovery is labeled and conditional, and the fixture passed on the observed GNU-tar host by following normal-first then fallback behavior.
- **Evidence Limitation 1:** Resolved. The retained sanitized baseline commands are now recorded with their original result and conditions.
- **Specification classification:** `skip_specs: true` remains coherent; no accepted requirement or scenario changed.
- **Validation:** The three affected integration groups passed 66 of 66; the documentation link test passed; strict OpenSpec validation passed; syntax and diff checks passed.
- **Limitations:** The correction review exercised missing-tool output on Windows and GNU-tar fallback in the test fixture. It did not establish manual extraction on built-in Windows bsdtar; that remains part of `Human Acceptance 1` where applicable.

## Review Stability Result

The correction is stable and the delivery is ready for `Human Acceptance 1`. Both Review Findings and the evidence limitation are resolved. Human Acceptance remains pending and is not inferred from automated or supporting observations.
