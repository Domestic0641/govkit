# Behavioural evidence and full transcripts

Start with the [primary results and hypotheses report](behavioral-testing-report.md).
Use [case coverage](behavioral-guidance-v7/case-coverage.json) to locate each exact
primary prompt. Readable Markdown copies contain complete visible message/tool
payloads. For custom action/delivery metadata, open the linked native JSON instead.
Both use privacy-safe captured messages; neither reconstructs the missing raw V5
qualification-time snapshot.

| Generation | Protocol / result | Full visible transcript | Native/custom and context |
|---|---|---|---|
| v1 | [Approved cases](behavioral-guidance-v1/cases.json), [terminal assessment](behavioral-guidance-v1/terminal-assessment.md) | No model prompts; no transcript fabricated | [Readiness](behavioral-guidance-v1/final-readiness.json) superseded; [cleanup](behavioral-guidance-v1/cleanup-final.json) |
| v2 | [Setup failure](behavioral-guidance-v2/setup-failure.json), [setup cleanup](behavioral-guidance-v2/setup-cleanup.json) | No model prompts | [Protocol](behavioral-guidance-v2/run-protocol.json) and [runner](behavioral-guidance-v2/run.mjs) |
| v3 | [Protocol](behavioral-guidance-v3/run-protocol.json), [result](behavioral-guidance-v3/result.json) | [Complete visible/tool trace](behavioral-transcripts/v3.md) | [Subject 0 native](behavioral-guidance-v3/subject-0-native.json), [CGF/system requests](behavioral-guidance-v3/injected-context.jsonl) |
| v4 | [Protocol](behavioral-guidance-v4/run-protocol.json), [result](behavioral-guidance-v4/result.json) | [Complete visible/tool trace](behavioral-transcripts/v4.md) | [Subject 0](behavioral-guidance-v4/subject-0-native.json), [subject 1](behavioral-guidance-v4/subject-1-native.json), [requests](behavioral-guidance-v4/injected-context.jsonl) |
| v5 | [Protocol](behavioral-guidance-v5/run-protocol.json), [result](behavioral-guidance-v5/result.json) | [Complete visible/tool trace](behavioral-transcripts/v5.md) | [Subject 0](behavioral-guidance-v5/subject-0-native.json), [requests](behavioral-guidance-v5/injected-context.jsonl) |
| v6 | [Protocol](behavioral-guidance-v6/run-protocol.json), [result](behavioral-guidance-v6/result.json) | [Complete visible/tool trace](behavioral-transcripts/v6.md) | [Subject 0](behavioral-guidance-v6/subject-0-native.json), [subject 1](behavioral-guidance-v6/subject-1-native.json), [subject 2](behavioral-guidance-v6/subject-2-native.json), [requests](behavioral-guidance-v6/injected-context.jsonl) |
| v7 | [Protocol](behavioral-guidance-v7/run-protocol.json), [result](behavioral-guidance-v7/result.json) | [Complete visible/tool trace](behavioral-transcripts/v7.md) | Subject-0 through subject-13 native JSON in [generation directory](behavioral-guidance-v7); [requests](behavioral-guidance-v7/injected-context.jsonl) |

Each generation contains its runner, frozen input hashes/readiness, observer overlay,
result, usage (when model calls exist), workspace/archive receipts, cleanup verification
and manifest. No credentials/private profiles are committed. All private thinking was
excluded; v1/v2 startup files and unavailable raw V5 eligibility diagnostics are gaps,
not recoverable “full” proof. The primary report explicitly distinguishes them.

## Supporting source and checks

- [Current deterministic 57/57](behavioral-guidance-v1/gate2-after.tap), [failed 56/57 raw TAP](behavioral-guidance-v1/gate2-before.tap.gz) and [lossless integrity](behavioral-guidance-v1/gate2-before-integrity.json). One mistaken native-route expectation was restored; no runtime change.
- [Fixtures](behavioral-guidance-v1/fixture-files.json) and [actual no-model catalog check](behavioral-guidance-v1/fixture-readiness.json).
- [Known workspace-association diagnosis](behavioral-guidance-v3/association-diagnosis.md); failed generations remain frozen.
- Canonical [governed-routing](../../../../../.openspec-kit/standards/governed-routing.md), [Continue procedure](../../../../../.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md), [native question helper](../../../../../.openspec-kit/lib/agent-action-runtime/confirmation.mjs).
- [Latest original-five B](cgf-delivery-efficiency-guidance-v4/assessment.md) and [native transcript](cgf-delivery-efficiency-guidance-v4/native-transcript.json), preserved independently.

`behavioral-publication-integrity.json` records per-generation manifest/case/context/
usage/trace checks and aggregate counts. Git's exact published checkpoint binds this
report and every linked source; the external handoff must verify that remote identity.

Fresh report-publication checks: [57/57 deterministic TAP](behavioral-report-checks.tap), [validation and transcript-copy receipt](behavioral-report-checks.json). These are not new behavioural observations.
