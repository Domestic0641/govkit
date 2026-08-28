# Delivery evidence

## Outcome and ownership

The delivered rule begins with the owner-facing outcome: the owner chooses the
model for an isolated lifecycle review, either in the approved plan for later
automatic use or when the review is about to run. The canonical selection
owner is `.openspec-kit/standards/isolated-agent-profiles.md`; profile JSON
declares supported harness choices but does not duplicate precedence. Shared
review prose owns Preflight timing and packet fields. Roadmap, Plan, and Change
Review skills retain only their local routing and dispatch duties.

The optional plan surface is a `Review configuration` section in `design.md`
with one `Isolated Stage 1 reviewer` line. It uses an existing owner-reviewed
schema artifact, is optional and readable, validates before plan stability and
dispatch, and does not create a new OpenSpec artifact or machine-only sidecar.

## Behavior evidence

- Current explicit Direction precedes the controlling approved plan; the
  workflow asks the owner only when automatic Preflight has selected isolated
  Stage 1 and neither source supplies one supported applicable choice.
- Context-integrated review performs no selection and asks no reviewer-model
  question.
- Plan applicability is tied to the controlling checkpoint, excludes
  superseded/unrelated/archived work, supports repeated eligible review while
  valid, and routes frozen evidence conflicts through correction.
- The producer model and reasoning have no reviewer-selection effect. The
  current-configuration helper remains for qualified runtime evidence,
  experiment forensics, and diagnostics.
- Owner source, selected, requested, and independently observed actual model
  and reasoning are separate. An unavailable actual value remains unavailable.
- Codex Fresh Reader is separately fixed at `gpt-5.6-terra` medium without an
  owner question or plan/producer dependence. Its Documentation-owned trigger,
  restricted packet, fresh context, read-only permission, comprehension-only
  purpose, and unavailable-reader behavior remain intact.

## Automated validation

- Exact OpenSpec 1.8.0 existing-change preflight: passed with healthy Doctor.
- `openspec validate owner-controlled-isolated-reviewer-selection --strict`:
  passed.
- `openspec show owner-controlled-isolated-reviewer-selection --json
  --deltas-only`: two modified requirements; archive-applicability comparison
  preserves the complete accepted scenario sets for `governed-review` and
  `documentation-management`.
- Focused selection, Fresh Reader, and helper suite: 20/20 passed.
- Full project suite: 175/175 passed, zero failures.
- Structural search found no active producer table, operational Producer
  selection, producer-row application, or Terra-low Fresh Reader behavior in
  `.openspec-kit/`, custom lifecycle skills, or tests. Negative canary strings
  remain only inside tests that assert the obsolete behavior is absent.
- `git diff --check`: passed.

## Documentation evaluation

The in-context evaluation corrected the profile standard to lead with the
owner rule, then precedence, plan lifetime, supported choices, Fresh Reader,
and runtime truth. One separate Documentation Fresh Reader was selected because
the stable guidance is new and permission-heavy.

- **Profile and request:** `fresh-reader`; selected/requested
  `gpt-5.6-terra`, medium reasoning; read-only and fresh context.
- **Actual:** Unavailable. The harness did not independently report runtime
  identity, so selected/requested are not treated as actual.
- **Packet:** Only the canonical profile standard and thin consumer snippets;
  no planning rationale, evidence, history, or unrelated repository context.
- **Result:** Passed. The reader reconstructed selection timing, precedence,
  context-integrated behavior, plan lifetime, unsupported/frozen conflicts,
  selected/requested/actual separation, producer independence, Fresh Reader
  separation, and canonical ownership with no material finding.
- **Limitation:** The reader intentionally did not assess repository-wide
  discoverability or facts outside the restricted packet.

## Acceptance preview and limitations

Automated evidence supports the delivered behavior within the repository and
test harness. It does not establish that every external harness will honor a
requested model, and actual runtime identity still depends on independent
harness observation. Human Acceptance remains pending and is not inferred.
