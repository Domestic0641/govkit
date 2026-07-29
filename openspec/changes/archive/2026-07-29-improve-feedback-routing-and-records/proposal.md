## Why

After execution, the kit currently lets the agent classify feedback and choose
the smallest correction route automatically. That can skip the owner's more
important choice: independently assess the feedback through `change-review`
before changing anything, or implement it immediately. The records that
preserve feedback, findings, evidence, and acceptance also rely on coded labels
and prose-heavy Markdown tables that the owner finds difficult to read.

## What Changes

- After a completed execution receives material owner feedback, require one
  explicit choice:
  - assess every feedback item first through `change-review`, using the plan,
    implementation, standards, tests, and evidence and making no planning or
    implementation edits; or
  - implement the feedback now, allowing the agent to choose direct
    remediation, embedded `change-update`, or another necessary route without
    another workflow-choice question.
- Preserve execution as one uninterrupted phase. Do not create a normal
  partial-review route. If execution is blocked, leave affected implementation
  unchanged until the blocker is resolved, then resume execution.
- After a completed full change review, require fresh independent review of
  directly implemented remediation items and any evidence they invalidate,
  not the unchanged change surface that the completed review already passed.
- Make `findings.md` the optional durable home for material feedback or
  findings supplied by the owner or produced by the agent. Give every item a
  readable section that records its source, evidence, assessment, disposition,
  route, status, and resolution without becoming a transcript or second task
  ledger.
- Replace coded evidence, acceptance, feedback, and review-finding labels with
  full stable numbered labels such as `Automated Evidence 1`, `Human
  Acceptance 1`, `Feedback Item 1`, and `Review Finding 1`. Preserve archived
  changes and their historical labels.
- Shorten change-lifecycle checkpoint commit prefixes from the wrapper skill
  names to the corresponding phase names: `initiate:`, `update:`, `execute:`,
  `review:`, and `complete:`. Keep skill names, commands, phase names, the
  `roadmap:` checkpoint convention, and existing Git history unchanged.
- Add general documentation guidance to prefer headings and lists over
  Markdown tables. Use a table only for a concise comparison of the same small
  set of short attributes; do not use tables for instructions, findings,
  evidence, decisions, or long explanations.
- Update the distributable template, lifecycle skills, accepted capability
  contracts, shared standards, and owner orientation needed to apply these
  rules consistently.
- Keep the current execution, review independence, correction authority,
  evidence truthfulness, acceptance, completion, checkpoint, and archive
  protections unchanged except where this proposal explicitly changes
  feedback routing and record presentation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Define the owner-controlled post-execution feedback choice,
  readable durable feedback/finding records, full stable numbered labels, and
  list-first documentation presentation.
- `change-initiation`: Plan evidence and acceptance with full stable numbered
  labels and readable sections rather than coded identifiers or tables.
- `change-execution`: Preserve uninterrupted execution and implement the
  owner's implement-now choice through the smallest technically correct route
  without inventing partial review.
- `change-update`: Reconcile planning only when implement-now feedback makes
  the approved plan materially inaccurate, while preserving feedback and
  finding labels through remediation.
- `change-review`: Support assess-first feedback review, trace every supplied
  item to evidence and a disposition, remain read-only, stop before
  correction, and focus post-review remediation checks on the corrected items
  without repeating the already-passed full review surface.
- `change-completion`: Reconcile readable evidence, acceptance, feedback, and
  finding labels without depending on coded identifiers.

## Impact

- **Likely distributable implementation surfaces:** `.openspec-kit/GOVERNANCE.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`,
  `.openspec-kit/standards/documentation.md`,
  `.openspec-kit/standards/testing-and-evidence.md`,
  `.openspec-kit/templates/evidence-and-acceptance-plan.md`, and the affected
  lifecycle skills under `.agents/skills/`. The operations standard will own
  the lifecycle checkpoint-prefix mapping.
- **Accepted capability surfaces:** `openspec/specs/governed-work/`,
  `openspec/specs/change-initiation/`, `openspec/specs/change-execution/`,
  `openspec/specs/change-update/`, `openspec/specs/change-review/`, and
  `openspec/specs/change-completion/`.
- **Project documentation:** Update only affected owner orientation or indexes;
  do not perform a repository-wide table conversion.
- **Historical boundary:** Do not rename identifiers in archived changes or
  rewrite the evidence history of `add-documentation-management`.
- **Dependency:** `add-documentation-management` must pass review, acceptance,
  completion, and archive before this change executes because the changes
  overlap lifecycle skills, documentation standards, templates, specifications,
  and evidence expectations.
- **Roadmap:** None; this is a change-driven change.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Feedback routing preserves owner choice

- **Check:** Exercise completed-execution feedback through both assess-first
  and implement-now paths, including direct remediation, embedded Update, a
  material new decision, a blocked execution, and direct remediation after a
  completed full review.
- **Expected result:** Assess-first enters `change-review` and writes no
  planning or implementation files. Implement-now selects the technically
  correct correction route without another workflow-choice question. A
  material undecided consequence still returns for an owner decision, and a
  blocker does not create partial review or unsafe implementation. After a
  completed full review, fresh independent review covers only the directly
  remediated items and evidence made unreliable by them; it preserves the
  passing result for the unchanged review surface.

#### Automated Evidence 2: Feedback and findings remain traceable

- **Check:** Trace representative owner feedback, an agent-produced execution
  discovery, an actionable review finding, an already-satisfied item, and a
  resolved correction through `findings.md`, tasks, evidence, and fresh review.
- **Expected result:** Each material item has one readable full label, source,
  evidence, assessment, disposition, route, status, and resolution. Tasks
  contain only delivery work, evidence records what happened, and no duplicate
  transcript or parallel ledger is created. Focused post-review remediation
  records identify the preserved full-review baseline and the exact items and
  evidence re-checked.

#### Automated Evidence 3: Readable labels replace coded conventions

- **Check:** Inspect the distributable template, affected skills and standards,
  accepted specification deltas, new proposal examples, and repository links
  for coded evidence, acceptance, feedback, or finding conventions.
- **Expected result:** Active canonical guidance uses `Automated Evidence`,
  `Human Acceptance`, `Feedback Item`, and `Review Finding` with full numbered
  labels. Historical archived records remain unchanged and traceable.

#### Automated Evidence 4: Documentation uses tables only for concise comparison

- **Check:** Inspect every changed durable document and convert prose-heavy
  tables in the approved edit set to headings or lists. Review any retained
  table against the new comparison-only rule.
- **Expected result:** Instructions, findings, evidence, decisions, and long
  explanations use headings or lists. Every retained table has short cells and
  materially improves comparison.

#### Automated Evidence 5: Lifecycle and roadmap checkpoints use concise prefixes

- **Check:** Exercise or inspect checkpoint creation for initiation, Update,
  execution, review, completion, and roadmap development, including a
  target-bearing summary and unrelated dirty work.
- **Expected result:** New change-lifecycle commits begin with `initiate:`,
  `update:`, `execute:`, `review:`, or `complete:` as applicable; roadmap
  checkpoints begin with `roadmap:`. The remainder names the target or result,
  unrelated work stays unstaged, skill invocation names remain unchanged, and
  existing Git history is not rewritten.

### Human Acceptance

#### Human Acceptance 1: The feedback choice is understandable and useful

- **Observation or decision:** Read one completed-execution feedback prompt
  and decide whether it makes the difference between `change-review`
  assessment and immediate implementation clear without requiring knowledge
  of internal correction routing.
- **Expected result:** The owner can choose whether to investigate or act and
  understands that the agent will decide between direct remediation and
  `change-update` only after implement-now is selected.
- **Timing:** After independent review

#### Human Acceptance 2: Findings and evidence are easier to read

- **Observation or decision:** Compare representative before-and-after
  findings and evidence records, including a multi-item feedback set and its
  resolution.
- **Expected result:** Full labels, headings, and lists make the source,
  reasoning, disposition, status, and next action easier to scan than coded
  labels and Markdown tables.
- **Timing:** After independent review
