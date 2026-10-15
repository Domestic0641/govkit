## MODIFIED Requirements

### Requirement: Roadmap review remains advisory and nonrecursive
For a first or effectively new roadmap, Roadmap Develop Preflight SHALL require one isolated read-only Stage 1 under the shared `stage-1-reviewer` profile, obtained through the manual or External Advisory packet, after Authoring mode builds a frozen scope packet containing the checkpointed canonical roadmap, prior-baseline diff and claim map when applicable, material risks, evidence index, challenge instructions, and output contract.

#### Scenario: Reviewer challenges the strategic result
- **WHEN** a first or effectively new roadmap review runs
- **THEN** one isolated read-only Stage 1 returns findings and Stage 2 records dispositions and the verdict without mutating roadmap meaning

#### Scenario: Roadmap has a noncanonical support snapshot
- **WHEN** Roadmap Develop records review findings for a roadmap with a brief or manual flowchart
- **THEN** it writes operational history to the dedicated roadmap review record and does not require the noncanonical snapshot to mirror current roadmap state

#### Scenario: Bounded defect fits existing authority
- **WHEN** Stage 2 verifies an error or optimization that preserves protected strategy and fits qualified Roadmap Develop authority
- **THEN** Stage 2 routes the exact correction to Roadmap Develop Authoring mode, which applies it and returns its impact to Review mode without requesting redundant authority

#### Scenario: Manual review finds a bounded defect without mutation authority
- **WHEN** owner-requested roadmap review recommends a correction but the request did not authorize roadmap mutation
- **THEN** Roadmap Develop records impact and recommendation and waits for exact owner approval

#### Scenario: Review requires owner judgment
- **WHEN** evidence and prior decisions do not resolve more than one credible consequential strategic option
- **THEN** Roadmap Develop presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

#### Scenario: Correction makes strategy effectively new
- **WHEN** an authorized correction makes prior baseline coverage unusable
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

#### Scenario: Review does not replace write approval
- **WHEN** review identifies a new protected strategic change or a new project-owned path
- **THEN** Roadmap Develop obtains exact owner approval before that mutation

### Requirement: Honest roadmap continuation without an isolated reviewer
Roadmap Develop has no local isolated reviewer. When Preflight selects isolated Stage 1, it SHALL preserve the checkpointed result as review-pending and return an exact packet for manual or External Advisory review. It SHALL NOT represent context-integrated Stage 1 as independent or the roadmap as stable, and SHALL NOT launch another harness, agent CLI or Paseo session.

#### Scenario: Harness lacks internal subagents

- **WHEN** isolated roadmap review is required
- **THEN** the workflow returns the frozen packet and stops before Stage 1

#### Scenario: Owner returns a manual fresh-session review

- **WHEN** the owner supplies review output from a fresh session using the
  frozen packet
- **THEN** the presiding workflow validates the output contract before Stage 2

#### Scenario: Selected isolated review waits for manual review

- **WHEN** proportional routing selects isolation
- **THEN** the workflow returns the packet and waits for manual review output

#### Scenario: Manual review output returns

- **WHEN** manual roadmap review output returns
- **THEN** the presiding workflow validates packet identity and response shape
  before continuing

#### Scenario: Context-integrated review needs no isolated worker

- **WHEN** complete roadmap review qualifies as context-integrated verification
- **THEN** absence of a local reviewer does not block Stage 1

#### Scenario: Owner waives selected isolated review

- **WHEN** the owner asks to waive a selected isolated complete-pass review
- **THEN** the workflow records the requested override and applies the existing
  governance override rule rather than silently claiming isolation occurred

#### Scenario: Mandatory isolated review waits for manual review

- **WHEN** isolated roadmap review is mandatory
- **THEN** the workflow stops with the frozen packet

#### Scenario: Bounded review needs no isolated worker

- **WHEN** roadmap review coverage is bounded
- **THEN** Stage 1 runs in the presiding context

#### Scenario: Owner waives mandatory isolated review

- **WHEN** the owner asks to waive mandatory isolated complete-pass review
- **THEN** the workflow uses the existing explicit-override process and does
  not mislabel a context-integrated pass as independent
