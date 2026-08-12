# Evaluated writing quality support brief

## Research and rationale

The preserved research suggests that useful agent writing depends on explicit
audience, purpose, examples, constraints, iterative review, and task-specific
rubrics. General style advice alone does not establish whether a reader can
find the controlling rule, reconstruct a decision, or act safely.

Potential measures include comprehension of actor/action/next step, faithful
preservation of governed meaning, terminology consistency, information
placement, link usefulness, and whether examples expose likely
misinterpretations. Mechanical spelling or style tools can support these
measures but cannot replace reader judgment.

The 2026-08-12 investigation distinguishes two needs that the earlier proposal
treated together:

- An editorial pass improves the prose itself and can use the governing
  context to simplify dense, overly technical, or noun-heavy writing.
- A Fresh Reader tests what a reader can understand without that context. Its
  isolation is useful evidence in selected cases, but reconstructing context
  adds cost and can produce confident suggestions that conflict with canonical
  structure or duplicate nearby material.

The first mechanism should therefore be routine and the second conditional.

## Options and trade-offs

- A larger style guide is easy to write but risks adding rules without proving
  that they improve real outputs.
- An example-led evaluation and editorial loop directly tests owner-visible
  outcomes but requires representative inputs and careful scoring.
- Keeping Fresh Reader unchanged preserves occasional unique findings but also
  preserves repeated-check overhead and material false positives.
- Removing Fresh Reader would eliminate that overhead but discard demonstrated
  unique comprehension improvements before a cheaper substitute has been
  tested.
- A conditional late Fresh Reader retains targeted fresh-context evidence while
  reducing dispatches and premature reruns. Its trigger rules and materiality
  threshold need prospective evaluation.
- A broader neighborhood packet can improve defect recall, but the pilot did
  not support adopting it generally because both known-good controls failed.
- Prose linting is repeatable for narrow mechanical defects but poorly suited
  to meaning, hierarchy, tone, or decision clarity.
- A general writing skill could package repeated practice later, but creating
  it before the practice is stable would freeze speculation.

## Suggested first change

Initiate `make-fresh-reader-conditional` as one bounded workflow and guidance
change. Its intended outcome is the six-part recommendation in
[improvement.md](improvement.md): editorial pass first, narrow dispatch
triggers, late execution, material-change reruns only, evidence-based finding
disposition, and lightweight telemetry.

Preserve the current `gpt-5.6-terra` low-effort Fresh Reader profile during
this change so workflow effects are not confounded with a model change. Do not
add a neighborhood packet, linter, reusable skill, or broader writing standard
unless the change's planning evidence independently justifies it.

Architecture, ownership, hierarchy, and governed meaning remain claims for the
governing review context. A Fresh Reader may report resulting confusion but
cannot establish the canonical correction.

## Suggested phasing

1. Initiate and evaluate the conditional Fresh Reader change using the existing
   model profile.
2. Prospectively record dispatch count, elapsed effort, accepted and rejected
   findings, overlap, and the reason for each rerun on representative work.
3. Once the workflow and benchmark are stable, compare the current profile with
   lower-cost alternatives. Test low or medium reasoning before high reasoning;
   escalate only when measured under-reasoning warrants it.
4. Add only mechanical assistance justified by repeated evidence.
5. Consider a reusable skill only after several accepted uses demonstrate a
   stable workflow.

## Reconsideration conditions

Reconsider the trigger set when prospective evidence shows it misses material
comprehension failures or still dispatches on low-value work. Broaden the
reader packet only if a controlled comparison improves recall without an
unacceptable false-positive increase. Stop or narrow isolated Fresh Reader if
the same-context editorial pass captures its accepted value at meaningfully
lower cost. Consider a model-profile change only when a blinded representative
comparison improves true findings, blocking accuracy, verbosity, token use,
latency, or cost without weakening governed fidelity.
