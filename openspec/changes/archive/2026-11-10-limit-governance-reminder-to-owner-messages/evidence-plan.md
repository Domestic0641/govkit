# Evidence and Acceptance Plan

- **Automated:** unit tests (tasks 2.1, 2.2), `node --test tests/*.test.mjs` judged against the base-commit baseline (task 2.1), catalog `--check`, strict OpenSpec validation, pre-integration check.
- **Agent-facing surfaces:** runtime messages (the context hook) and the managed AGENTS block. Change claims and the preserve claim are listed in task 4.2; that live check is required, and only an owner waiver may replace it (recorded as waived).
- **Acceptance:** all of the above pass, and the owner accepts the live-check record.

# Documentation Plan

- `.openspec-kit/docs/governance-confirmation.md` and `.openspec-kit/pi/package/README.md` (task 3.1); the AGENTS block template, with `AGENTS.md` and the generated HTML regenerated (task 3.2). No new documents.
