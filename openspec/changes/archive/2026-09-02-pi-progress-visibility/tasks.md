## 1. Add the bounded Pi prompt adaptation

- [x] 1.1 Reconfirm the installed and contract-selected Pi version and its documented `before_agent_start` chained full-system-prompt replacement contract; record the inspected version and source in `evidence.md`, and stop for Change Update if the supported API no longer matches the design.
- [x] 1.2 Add one named progress-guidance instruction and one `before_agent_start` handler to `.openspec-kit/pi/package/extensions/index.ts`; validate the compatible project before appending to the current `event.systemPrompt`, and add no message injection, timer, counter, polling, status state, dependency, or configuration surface.
- [x] 1.3 Extend `tests/pi-isolated-review.test.mjs` to execute the hook and prove preservation of an existing chained prompt, exactly one guidance occurrence, compatible-project admission, incompatible-project failure, and unchanged fixed Stage 1 and Fresh Reader prompt construction.

## 2. Keep package knowledge and distribution coherent

- [x] 2.1 Update `.openspec-kit/pi/package/README.md` with the durable ordinary-main-agent progress behavior, isolation boundary, and qualitative limitation; do not duplicate the instruction into Governance, root `AGENTS.md`, general installation guidance, or project-local Pi configuration.
- [x] 2.2 Run the focused Pi adapter and toolkit distribution/projection checks affected by the package source and confirm that package identity, dependency inventory, selected OpenSpec source tool, isolated profiles, and generated OpenSpec integration remain unchanged.

## 3. Prove the owner-visible outcome proportionately

- [x] 3.1 Create `evidence.md` with stable Automated Evidence 1, Automated Evidence 2, and Human Acceptance 1 sections; record actual commands, paths, versions, results, limitations, and the prior owner-reported exploratory runtime instruction without upgrading it to confirmatory proof.
- [x] 3.2 After automated checks pass and real Pi execution is separately authorized, run one bounded compatible ordinary-main-agent task with heterogeneous tool work; record whether it produces at least one meaningful progress-and-next-step update, avoids routine per-tool narration, and returns control normally, with the exact tested conditions and no automated retry.
- [x] 3.3 Run strict OpenSpec validation, archive-applicability and link checks, the focused package/test suite, and `git diff --check`; reconcile every planned evidence label without claiming Human Acceptance from automated or historical evidence.
