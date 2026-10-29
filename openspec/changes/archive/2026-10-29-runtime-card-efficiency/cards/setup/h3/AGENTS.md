# Always-on rules

Read these before step 1. Each line says what the rule covers; the full text is under "Rules in full", given once.

- **blocked-route** (Default blocked route): When a concrete safety, access, external-state or inseparable-work condition stops you and nothing in your authority can fix it, take the default blocked route and write the blocker entry.
- **context-rules** (Context rules): How to read the repository (from disk at the observed commit, never from memory), what a route passes on, and who decides whether a review is isolated.
- **record-header** (Record header): The header lines every entry starts with, and what the approval recorded on an entry must preserve.
- **open-items** (Open items addressed to this action): How to treat the open items pasted with the action (here: none, a first run), and that the procedure always runs from its first step.
- **batching rule** (Batching rule for owner asks): When several things need the owner's answer, ask them all at one stop unless an earlier answer could change a later question.
- **owner.requests** (Minimize owner interaction): Encourage: the owner answers everything an action needs in one request at the right moment. Prevent: a trickle of questions, or questions whose answer changes nothing.
- **records.privacy** (Privacy of records): Encourage: every record and report keeps what locates a cause and nothing that exposes a secret, a person or private material. Prevent: credentials, personal data or raw transcripts in records, or a privacy limit worked around by invention.
- **default findings route** (Default `findings` route (schema)): When the procedure ends with an open line in your review entry, take the findings route to review.dispose; a terminal route cannot be taken while a line is open.
- **batches and interruption** (Batches and interruption (schema)): Consecutive review steps run as one batch; an open line stops the procedure at the next non-review step, and local findings are corrected in place.

# Rules in full

## Rule `blocked-route` · Default blocked route

Every action has one default `blocked` route to `review.dispose`, stated here once. Blocked means that a concrete safety, access, external-state or inseparable-work condition prevents progress and no safe action within the action's current authority can resolve it; it is distinct from a stop, where one named owner permission or material decision is the remaining condition, and a blocker is not made valid by calling it approved.
Take it when required input is missing, truncated, inaccessible or inconsistent, rather than reconstructing or summarizing it; a prerequisite artifact the action reads that is missing is such a cause, and the action asks nothing and reconstructs nothing. Take it also when the target or the authorized entry contradicts the records; when git, identity, validation or the commit fails; when an overlap cannot be separated; when a written entry cannot be reconciled with its approval; when an interrupted write left an artifact partly written (on re-entry the procedure runs from its first step and writes only what is missing); when the command finds an incomplete correction packet at step 0; and on unbounded review coverage or missing or untrusted baseline facts, which fail closed. An isolated review that fails is not a blocked cause: `reviewer-dispatch` says what the presiding agent does by failure mode.
Return through it only when one exact owner decision or one concrete blocker remains; otherwise finish the action.
The route writes the blocker entry (what stopped, at which step, what would unblock it); a material planning correction found on the way is analysed into an exact proposal before the route, when possible, so `review.dispose` receives a decision to make and not a symptom.

## Rule `context-rules` · Context rules

Context rules that hold for every action, stated once. Read every artifact and record from the repository at the commit the command observed, never from conversation memory: a dependency artifact seen earlier in the session is re-read from disk before it is used, because it may have changed. A route passes only what its Information names: the owner's actual words where the receiver needs them, the handoff point and, where the receiving action accepts them, specific questions, issues or initial ideas; it carries none of the sending action's limits, gates or disclaimers, and no scope, files, tasks, procedure or plan content, which the receiver takes from the repository. The receiving action takes its authority and restrictions from its own definition, the recorded approvals and the records, never from the route. An isolated reviewer receives no presiding-agent summary, claim map, risk list or conversation; it reads the products, the diff from the baseline and the evidence itself. Whether a review is isolated is decided by `review.isolation`, named by the `Isolation` field of the two gate review actions, `review.planning` and `review.delivery`, and never by a review step; the profile's model and reasoning are chosen by `model-roles` and never change that decision, and no agent decides its own session.

## Rule `record-header` · Record header

Every entry starts with the record header, which the command writes through its helper; the agent writes the body under the template's headings. The header is a block of `key: value` lines, one record with the entry's declared properties. Its lines, in order: `entry` (ledger entries, numbered chronologically within their ledger) or `version` (artifact entries); `kind`; `record`; `idea` or `change`; `action`; `route`; `date`; `session`; `source` (what the action read or worked on); `purpose` (what it set out to do and why); `authority` (the owner's words it rests on, or none needed); `base` (the commit observed at entry); `summary` (the result in one line); then the entry's declared properties in the same block, so the whole block is one queryable record. The heading names the number, the kind, the action and the route; the date is a field, not the heading. Sequence items carry their fields as `key: value` lines under the item heading, so ideas, sequences and their items, and changes are all observable from their front matter.
The base commit every entry carries is the commit the command observed at entry, distinct from the trusted checkpoint the route committed. The approval an entry rests on is preserved in the entry itself, as the owner's words and the sequence they authorized, and no separate confirmation artifact exists; an earlier owner message is reused as the approval only when it covers the exact explanation and sequence. What an action declares before it writes (the authorized entry, the authority evidence, the workflow and gate, the approved scope, the branch and the checkpoint) is this header plus the route's commit and trailers; the working mode and the target are the routing layer's.
An owner direction about what must happen at a later boundary is carried as the approval recorded on the entry that boundary's step reads (for example the review entry's `execution-approved` property), applied and discharged when the boundary is reached and never copied into a route; a current-session stop, hold or no-write direction lives in the session and needs no record; no directive registry exists; a receiving action checks the exact predecessor result and its own gate under the unchanged originating authority even when the entry names differ.

## Rule `open-items` · Open items addressed to this action

Every action command observes one always-used fact, stated here once: the open items addressed to this action. It holds the lines `review.dispose` accepted and routed here, each with the entry it corrects, its class (fidelity or substance), its reach and the exact realization the disposition accepted where there is one; any blocker that stopped this action; and the lines the command derives itself by comparing each entry this action reads, at the base commit recorded on the action's own latest Record, with that entry now, together with the diff (for example a proposal and design newer than the specs and tasks). The command pastes them with the action, so a fresh session reads them exactly as the continuing session does, and nothing is taken from the conversation or briefed again.
The pasted block opens with a header line naming the case: a first run; a correction routed to this action; or inputs changed since this action's last records. It ends with a one-line list of the other open lines on the same change and the action each is addressed to, so an intermediate action sees what is coming without acting on it.
The agent treats each item as a finding of this action. It applies only the lines routed here and never assesses, disposes or confirms them again. The open items are the action's input, not a start marker: on every entry, first run or not, the action runs its procedure from the first step, and each step confirms the record the items do not touch or remakes the one they do, so a later judgment always has everything before it as context and the unaffected meaning, decisions, documentation entries and evidence are preserved. An approval stop is not re-asked when what was approved is unchanged. The items are applied together, as one batch, in the one commit the route makes. The record header on everything written says the action was entered from `review.dispose` and names the authority the correction rests on.

## Rule `batching rule` · Batching rule for owner asks (schema text)

**Batching rule (owner, 2026-10-24; wording 2026-10-25, after the planning 5a
audit).** When several things need the owner's answer, whether questions or
decisions, ask them all at one stop. Ask in separate stops only when an earlier
answer could change or reframe a later question, or when the owner asks to go
step by step. This holds across steps too: an action with two stops whose asks
are independent merges them into one. The owner may answer part; the step
continues until all are answered. The rule `owner.requests` (always applies)
states this for the agent, for discovery questions in conversation as well as
for stops; the schema states it for the writer of the action. The owner's reply
returns to the same step. A stop is not a route.

## Rule `default findings route` · Default `findings` route (schema text)

- **Default `findings` route (owner, 2026-10-26).** Every action also has one
  `re-route` to `review.dispose`, stated once in the preamble, taken when the
  procedure ends with an `open` line in its review entry (§3a). A terminal
  route cannot be taken while a line is open (invariant 14).

## Rule `batches and interruption` · Batches and interruption (schema text)

**Batches and interruption (owner, 2026-10-26).** Consecutive review steps run as one batch. An open line stops the procedure at the first non-review step that follows it, and the findings route leaves there; the agent does not carry a known prior finding into an approval or a write. Local findings never interrupt: they are corrected in place. `review.dispose` receives the whole entry, so a batch's open lines are disposed together.

## Rule `owner.requests` · Minimize owner interaction (always applies)

**One request per moment.** Involve the owner only where a decision needs them, and as few times as possible. Group every owner question or decision that can be asked at the same point into a single request. Ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step. This governs discovery questions in conversation as well as stops.

**Consequential questions only.** Ask the owner only questions whose answer can change the objective, design, sequence, boundary, risk treatment, proof or choice among credible approaches, and say why each matters and what its answer changes. An internally correctable failure is corrected and rechecked, never presented as an owner decision.

**Only what the owner can say.** Ask when something is genuinely unclear and only the owner can say: whether an omission was deliberate, what an ambiguous request means. Assess everything that can be assessed first and show one combined summary before asking (every capability, not the first blocked one). Do not ask the owner to choose routine Git mechanics.

**No redundant approvals.** The owner keeps every consequential decision and every expansion of authority, and is never asked for a redundant approval when an exact bounded correction is already covered by the presiding action's qualified authority (`owner.authority`).

**One request for a spanning correction.** A correction that spans a meaning change and its remediation gets one consolidated request: the meaning is re-approved at `change.propose` and execution at `review.planning`'s execution approval, and the owner is never made to invoke internal workflows by hand.

## Rule `records.privacy` · Privacy of records (always applies)

**What records exclude.** Whatever an action writes or reports (idea and research entries, ledger entries, findings, experiment diagnostics and provenance) excludes credentials, personal data, private repository paths and identity, proprietary content, unrelated logs, raw transcripts and unnecessary detail, and keeps what locates a cause: stage, status, a safe error class, a correlation identity.

**When sanitization limits a claim.** When sanitization makes a claim unprovable or a cause cannot be kept safely, state the limitation or report the cause as unresolved rather than weaken privacy or invent an explanation. A safe aggregate may stand in for raw detail only while the dependent claim can still be verified.

**Support material too.** Files kept beside a report or an evidence entry as support material (under `ideas/<slug>/evidence/`, or the change folder's `evidence/`) are sanitized like the entry that cites them before they are committed.
