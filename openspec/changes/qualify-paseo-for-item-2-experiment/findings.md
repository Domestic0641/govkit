## Qualification Finding 1: Actual runtime configuration is unavailable

- **Observable symptom:** The configuration helper returned `missing_codex_home`; no independent audit established producing or reviewer model/reasoning.
- **Hard-gate relevance:** Relevant to untruthful runtime configuration and Runtime/evidence fidelity. The record avoids inference, so this is a limitation/candidate rather than an adjudicated failure.
- **Cause isolation:** Not isolated.
- **Attribution:** Unknown among Paseo, Codex harness exposure, transport, VPS environment, or another component. Paseo is not blamed merely because it is the frontend.
- **Matched-comparison consequence:** Requested or selected labels cannot prove matched actual settings. Only independently qualified identical actual configuration across arms can neutralize the limit.

## Qualification Finding 2: Generation failure/abort challenge is unavailable

- **Observable symptom:** No natural safe terminal Codex generation failure/abort occurred before a later internal result. The status-23 tool branch is not such a generation.
- **Hard-gate relevance:** Failure/abort resurrection is not exercised by the tool probe.
- **Cause isolation:** Not applicable; no frontend defect is asserted.
- **Attribution:** Unavailable. This is an experiment limitation, not a Paseo, Codex, Governance Kit, transport, or VPS failure.
