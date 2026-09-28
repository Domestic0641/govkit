# Establish the current frame

## Procedure

1. Read this whole instruction through its completion marker. Stage 2 has
   already begun; do not retrieve again merely because a rule describes entry.
2. Start with the newest authentic human message
   ([Begin with the human request](../../../standards/governed-routing.md#begin-with-the-human-request)).
   The prior frame and `checkpoint.frame` are candidates only
   ([Continued applicability](../../../standards/governed-frame.md#continued-applicability)).
3. Acquire the exact roadmap, improvement, or change target from the newest
   owner request ([Target](../../../standards/governed-frame.md#target)). Use
   the compact repository inventory below to distinguish an existing target
   from a clearly identified new one. A branch or optional `--change` hint is
   evidence only. If names overlap or the owner's meaning is unclear, submit
   unresolved. An existing match cannot be treated as a newly created target;
   absence alone does not make a clearly named new target ambiguous. Do not
   copy raw owner-message text into the packet or state.
4. Decide the authority
   ([Authority](../../../standards/governed-frame.md#authority)). If the owner
   waives a prerequisite, read
   `.openspec-kit/GOVERNANCE.md#apply-exact-owner-overrides` first.
5. Decide the owner-authorized lifecycle entry from [Entry routes](../../../GOVERNANCE.md#entry-routes), or null for discussion without lifecycle entry. Match the entry to the acquired target's kind and current new/existing state. Apply [Confirm target and authorized entry](../../../standards/governed-routing.md#confirm-target-and-authorized-entry): a question, operation, phase change, or automatic handoff does not itself change entry authority. If meaning is unresolved, submit `unresolved` with a specific reason and
   ask a question only when an owner decision is missing. Submit `operate`
   for a pure accepted operation while preserving development restrictions.
6. Submit one JSON object. Do not add status, sequence, route, or revision
   fields to the frame.

{{submission}}

7. Follow the returned result. On failure, use the printed fix. After an
   ambiguous result, ordinary entry is the only recovery path.

## Facts

Target candidates: {{target-candidate}}

Prior session frame, if available:

{{accepted-frame}}

{{facts}}

## Rules

{{rules}}

{{completion-marker}}
