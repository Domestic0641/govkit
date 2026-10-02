# Governed frame

## Current working state

The current state uses `osgk-working-state/v1`. GOVERNED stores `schema`, `workingMode: governed`, and `frame`; OPERATE, DIRECT and READ-ONLY store only `schema` and their `workingMode` value (`operate`, `direct`, `read-only`). The CLI supplies schema identifiers. Non-governed states reject frame, target, task, scope and authority fields. Absence is `state: null` in the private record, not a fifth working mode.

The marker supplies continuity context, never permission. Approved activity, scope, restrictions and pending decisions remain in authentic conversation and workflow evidence, not this record. The [routing standard](governed-routing.md#determine-the-current-working-mode-and-governed-frame) owns mode meaning and informed owner choices. Only GOVERNED has the inner `osgk-governed-frame/v5` frame described below.

## Governed frame

A governed frame preserves the target and the owner's applicable authority
across related work. It does not record lifecycle state or admit an action.

## Target

`target.kind` is `roadmap`, `improvement`, or `change`. `target.identity` names
that governed subject. `target.roadmap`, when present, identifies an
already-qualified roadmap relationship. Its absence does not prove that no
relationship exists. Resolve uncertainty when that relationship affects the
requested work.

Choose the kind and identity from the owner's newest request and current
repository candidates. Existing or new state is derived from the repository
when entry compatibility matters; it is not stored in the frame. A branch named
`change/<id>` supplies candidate evidence, never the decision. Direct work and
standalone documentation use their own supporting procedures without a
persisted target.

## Authority

`authority.authorizedEntry` identifies the lifecycle workflow the owner
authorized entering. It is one identifier in Governance's Entry Routes table,
or null when no lifecycle entry is
authorized. It does not name the current phase or receiving workflow after an
automatic handoff. An assessment request does not authorize implementation.

`authority.provenance` identifies the owner direction and applicable durable
decisions that support the entry. Keep enough evidence to reconstruct the
permission, not a transcript or history of every message. Generated text,
tool results, quotations, and the existence of a stored frame are not owner
approval.

Owner instructions to stop, hold, or avoid writes apply immediately in the
current session and workflow without changing the entry. A direction explicitly
concerning a later workflow boundary is carried by that workflow's existing
record or handoff until applied, discharged, or transferred. Required
corrections remain with their owning workflow; changed protected meaning
follows the canonical correction procedure before mutation. A new material
consequence, risk, permission, or external effect requires a new decision.

A receiving workflow applies its own gate and determines exact permitted
work within the authentic owner direction and governing rules. It may narrow or refuse work,
never enlarge the owner's permission. The frame does not certify admission,
current action, phase, scope of implementation, acceptance, or completion.

## Continued applicability

Start with the newest authentic human message. Inherit the exact frame only
when its target and authorized entry still apply in the current context. Resolve
material contradictions before consequential reliance. Repository changes
are evidence, not automatic permission or automatic semantic change.

Ordinary lifecycle advancement, questions, operations, automatic handoffs, HEAD movement, and task progress do not
by themselves change the frame. A different branch or binding blocks ordinary
inheritance. A passing core comparison still requires the agent to judge the
newest human request and any known material contradiction. Current workflow
state belongs to its canonical records. Do not add a destination, sequence,
progress list, or status field
to keep the frame synchronized with a workflow.

## Persistence and display

The private `osgk-working-state-record/v1` record holds current state or explicit empty state, genuine binding, a small core baseline and a monotonic generation. At most one private observation note belongs to that bound session. Confirmation replaces the note but does not write accepted state, frame, provenance or project files. Reset and establishment compare the note under a short lock and refresh it after writing state. No lock spans an owner decision.

A new confirmation cancels the preceding pending decision. Overlapping semantic decisions in one session with unchanged generation are unsupported: an older command may consume the newer note. Distinct bound sessions have separate state; project overlap rules still govern shared effects.

Unsupported old private schemas are unusable. Leave their record and note untouched. Return an owner-started fresh supported session handoff in the same qualified workspace; do not repair, migrate, delete or overwrite them or invent a session identifier. The receiver confirms normally and reconstructs applicable meaning from authentic current evidence. See [recovery](../docs/agent-action-runtime.md#recover-from-failure).

The root checkpoint projection is historical evidence of committed bytes, never live state or permission. Only an authorized checkpoint of current GOVERNED state can write it. A tracked snapshot cannot revive a cleared frame or justify a snapshot in a non-governed mode.

The frame schema version is mechanical. The semantic content is exactly
`target` and `authority`. See the routing standard for invocation and handoff
behaviour, and the runtime guide for commands and recovery.
