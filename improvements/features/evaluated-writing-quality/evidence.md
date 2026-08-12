# Evaluated writing quality evidence

Recording this evidence grants no roadmap, change, implementation, or other
lifecycle authority.

## Direct observations

### Blinded Fresh Reader pilot

On 2026-08-12, isolated agents reviewed four blinded documentation packets:
two contained known defects and two were known-good controls. Each packet was
tested with a restricted surface and a broader neighborhood surface.

| Observation | Restricted arm | Neighborhood arm |
| --- | ---: | ---: |
| Known defects correctly recalled | 0 of 2 | 2 of 2 |
| Known-good controls left READY | 2 of 2 | 0 of 2 |
| Material false positives | At least 7 | At least 5 on the controls |
| Agent-reported elapsed time | 35 minutes | 38 minutes |

Three earlier dispatches contained packet-transcription mistakes. They were
discarded before evaluation and rerun with corrected packets. They are not
included in the table.

The restricted arm was precise about the known-good controls but missed the
seeded defects. The neighborhood arm found the defects but generated enough
unsupported or misplaced findings to fail both controls. The pilot therefore
does not support adopting either arm as an unconditional default or treating
broader context as a sufficient remedy.

### Recent-change retrospective

A read-only retrospective examined ten recent, consecutive, qualified,
completed documentation-heavy changes and reconstructed at least 43 Fresh
Reader checks, or at least 4.3 checks per change.

- Seven of ten changes contained at least one recoverably unique, durable
  writing improvement associated with Fresh Reader feedback.
- Two of ten contained no accepted Fresh Reader change.
- Six of ten recorded rejected or deferred suggestions involving duplication,
  added prose, or similar non-material expansion.
- Three large changes accounted for 27 of the 43 reconstructed checks, about
  63%, showing that review cost was concentrated rather than uniform.

“Recoverably unique” means that the durable record associates the accepted
improvement with the Fresh Reader finding. It does not prove that another
review mechanism would have missed the same issue.

Together, the pilot and retrospective support conditional retention: Fresh
Reader has found durable comprehension improvements, but its value is
inconsistent and accompanied by repeated dispatch cost, false positives, and
overlap with governing review.

## Provenance

The evidence was produced through the `osgk-improvement-capture` read-only
investigation requested by the owner on 2026-08-12. The pilot used isolated
subagents with blinded packets. The retrospective used repository history and
durable change and review records available at starting checkpoint
`992368cb651b7edeabe07b96091ba0a369ce5df3`.

The evidence concerns the Governance Kit Fresh Reader contract documented in
the repository's documentation and isolated-agent standards. No production
system, external account, or user data was changed.

## Reproduction or comparison

The pilot comparison can be repeated with the same structure:

1. Select accepted defect examples and known-good controls without exposing
   their classification to the reader.
2. Prepare packet variants that differ only in their allowed context surface.
3. Validate packet fidelity before dispatch.
4. Score defect recall, control readiness, material false positives, blocking
   accuracy, elapsed effort, and verbosity.
5. Discard malformed packets rather than interpreting their output.

A future workflow or model comparison should preserve this blinded design and
add token, latency, and cost observations where the runtime exposes them.

## Limitations

- The pilot population was four packets. It is directional evidence, not a
  general performance estimate.
- The elapsed figures were agent-reported rather than independently metered.
- The retrospective was a manual lower-bound reconstruction; raw sessions and
  complete token or latency telemetry were unavailable.
- Accepted durable changes establish usefulness, not causal uniqueness. A
  same-context editorial pass may recover some or all of them.
- The experiment did not compare models or reasoning levels. It provides no
  evidence for changing the current Fresh Reader model profile or for using
  high reasoning by default.
- Findings about architecture, canonical ownership, hierarchy, routing, or
  governed meaning require evaluation in the governing context; an isolated
  reader can identify confusion but cannot settle those claims.
