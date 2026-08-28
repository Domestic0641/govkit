# Delivery evidence

## Outcome and ownership

The delivered rule begins with the owner-facing outcome: the owner chooses the
model for an isolated lifecycle review, either in the approved plan for later
automatic use or when the review is about to run. The canonical selection
owner is `.openspec-kit/standards/isolated-agent-profiles.md`; it now owns the
supported choices and fixed Fresh Reader request directly. The redundant
profile JSON is removed. Shared review prose owns only Preflight timing, packet
freeze, and dispatch. Roadmap, Plan, and Change Review skills retain only their
local routing and dispatch duties.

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
- The producer model and reasoning have no reviewer-selection effect. Consumer
  inspection found no active operational use of the inconsistent current-
  configuration helper, so the helper and its dedicated tests are removed.
  Historical forensic evidence and its existing improvement remain intact.
- Owner source, selected, requested, and independently observed actual model
  and reasoning are separate. An unavailable actual value remains unavailable.
- Codex Fresh Reader remains separately fixed at `gpt-5.6-terra` low without an
  owner question or plan/producer dependence. Its Documentation-owned trigger,
  restricted packet, fresh context, read-only permission, comprehension-only
  purpose, and unavailable-reader behavior remain intact.

## Automated validation

- Exact OpenSpec 1.8.0 existing-change preflight: passed with healthy Doctor.
- `openspec validate owner-controlled-isolated-reviewer-selection --strict`:
  passed.
- `openspec show owner-controlled-isolated-reviewer-selection --json
  --deltas-only`: one modified `governed-review` requirement;
  archive-applicability comparison preserves its complete accepted scenario
  set. `documentation-management` remains unchanged.
- Focused selection and Fresh Reader suite: 16/16 passed.
- Full project suite after removing the helper test file: 171/171 passed, zero
  failures. The first run exposed only its stale test-inventory entry; removing
  that entry was the exact dependent correction, and the complete rerun passed.
- Structural search found no active producer table, operational Producer
  selection, producer-row application, or Terra-medium Fresh Reader behavior in
  `.openspec-kit/`, custom lifecycle skills, or tests. Negative canary strings
  remain only inside tests that assert the obsolete behavior is absent.
- `git diff --check`: passed.

## Non-redundancy evidence

- Active-source search found no operational invocation of
  `codex-current-config.mjs` and no runtime reader of
  `isolated-agent-profiles.json`. References outside this change are archived
  historical evidence, which was not rewritten.
- The helper executable, its four dedicated tests, the JSON surface, and its
  stale test-inventory entry are removed.
- The canonical profile standard now contains the full precedence, supported
  choices, plan lifetime, Fresh Reader constant, stop rules, and runtime-truth
  semantics once.
- `review-and-response.md` retains only duties that belong to Review: resolution
  occurs after isolated Preflight, and Review owns packet freeze and dispatch.
  It links to the canonical owner rather than repeating precedence, validation
  branches, or evidence fields.
- Thin workflow consumers continue to link to the canonical owner and retain
  only their lifecycle-local eligibility, packet, and dispatch operations.
- A fixed Terra-low Documentation Fresh Reader passed. It reconstructed the
  sole owner, neutral placeholder, precedence, supported choices, Fresh Reader
  constant, and runtime-evidence distinction. It confirmed the remaining
  Review prose is local packet/dispatch behavior, not another selector. Its one
  nonblocking observation identified a second “select through the profile”
  phrase; that phrase was removed, leaving one canonical link and the local
  packet-validation/dispatch instruction. Actual reader configuration was not
  independently exposed and remains unavailable.

## Documentation evaluation

The in-context evaluation corrected the profile standard to lead with the
owner rule, then precedence, plan lifetime, supported choices, Fresh Reader,
and runtime truth. One separate Documentation Fresh Reader was selected because
the stable guidance is new and permission-heavy.

- **Superseded first observation:** The first delivery dispatched
  `fresh-reader` with selected/requested `gpt-5.6-terra` medium. The owner then
  corrected the plan to retain Terra low, so that observation is not proof of
  the final behavior.
- **Corrected profile:** `fresh-reader`; `gpt-5.6-terra`, low reasoning;
  read-only and fresh context. The existing profile and role boundaries are
  preserved.
- **Actual:** Unavailable for both observations. The harness did not
  independently report runtime identity, so selected/requested are not treated
  as actual.
- **Packet:** Only the canonical profile standard and thin consumer snippets;
  no planning rationale, evidence, history, or unrelated repository context.
- **Superseded result:** The reader reconstructed selection timing, precedence,
  context-integrated behavior, plan lifetime, unsupported/frozen conflicts,
  selected/requested/actual separation, producer independence, Fresh Reader
  separation, and canonical ownership with no material finding, but its
  Terra-medium Fresh Reader statement was superseded by the owner correction.
- **Corrected result:** A new Terra-low Fresh Reader reconstructed the owner
  rule, three-step precedence, plan applicability, producer independence,
  evidence separation, and fixed Terra-low Fresh Reader boundary with no
  material comprehension finding.
- **Limitation:** The reader intentionally did not assess repository-wide
  discoverability or facts outside the restricted packet. Its snippets also do
  not independently prove the Documentation consumer's runtime dispatch.

## Acceptance preview and limitations

Automated evidence supports the delivered behavior within the repository and
test harness. It does not establish that every external harness will honor a
requested model, and actual runtime identity still depends on independent
harness observation. The isolated review against delivery `7434ab4` used an
agent-authored Terra-medium plan value that the owner had not selected; its
selection provenance is invalid and its result is not accepted as compliant
Change Review. The owner subsequently selected Sol medium explicitly. Final
isolated Change Review against controlling plan `f672a66` used that current
Direction, selected/requested Sol medium, left actual unavailable, ignored the
Sol-low producer, and passed with no findings. At that review checkpoint Human
Acceptance remained pending and was not inferred.

## Human Acceptance and completion

- **Human Acceptance:** Accepted. After the final non-redundancy correction and
  stable Change Review, the owner instructed: “Complete.”
- **Completion guard:** OpenSpec reported planning complete, all 11 tasks
  complete, strict validation passing, one modified `governed-review` delta,
  and a clean accepted-delivery checkpoint
  `6af5ddf16ff7840972c9ffcbeb5dca824cf18206`.
- **Archive transaction:** `openspec archive
  owner-controlled-isolated-reviewer-selection --json --yes` succeeded once.
  It synchronized one modified governed-review requirement and archived the
  change as `2026-08-28-owner-controlled-isolated-reviewer-selection`.
- **Roadmap/link effects:** None. The change is standalone and its Markdown
  inventory contained no links requiring archive relocation.
- **Publication:** No push, publication, installation, deployment, or successor
  work occurred.
