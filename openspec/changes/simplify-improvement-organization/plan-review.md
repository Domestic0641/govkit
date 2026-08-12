## Plan Review

### Preflight

- **Entry provenance:** Automatic handoff from Change Initiate.
- **Immutable run base:** `da70fbc`.
- **Reviewed working commit:** `512cb17aef27625ccc76525f20d655f7286a5bc1`.
- **Target and relationship:** Complete standalone plan
  `simplify-improvement-organization`; no active roadmap applies.
- **Coverage and rigor:** `new`, Focused. The plan changes a public capture
  contract, eight active packet identities, archive semantics, documentation,
  links, and accepted requirements.
- **Stage 1 mode:** One isolated read-only reviewer. Producer resolution was
  Codex `gpt-5.6-sol` low; the selected and requested reviewer was
  `gpt-5.6-sol` medium. The reviewer exposed only `GPT-5` and did not expose its
  reasoning selector, so actual model/reasoning could not be independently
  verified.
- **Validation before review:** OpenSpec 1.8.0 compatibility preflight and
  Doctor passed; Status reported every planning artifact complete; strict
  validation passed; the worktree was clean.

### Review Finding 1: Rename and modification cannot archive together

- **Source:** Isolated Stage 1 and presiding direct reproduction.
- **Evidence:** A disposable-copy `openspec archive
  simplify-improvement-organization --json --yes` failed transactionally with
  `MODIFIED ... classified proposal - not found`; no disposable files changed.
- **Assessment:** Accepted, blocking plan defect. Strict validation does not
  establish archive applicability for this operation combination.
- **Required correction:** Preserve the currently accepted requirement title
  for the content modification and remove the unsupported same-delta rename;
  repeat temporary archive and direct accepted-spec comparison.
- **Authority and route:** Within the confirmed outcome; Change Update -> Plan
  Review when an eligible correction path exists.

### Review Finding 2: Accepted scenarios were omitted

- **Source:** Isolated Stage 1.
- **Evidence:** The delta omits `Project opportunity is captured` and `Small
  defect receives a concise recommendation`; after isolating the header issue,
  strict validation reports both scenario losses.
- **Assessment:** Accepted, blocking plan defect. The feature/bug organization
  may refine the first scenario, but proportional treatment of a small defect
  remains applicable.
- **Required correction:** Preserve or explicitly replace every accepted
  scenario, including the small-defect behavior, and rerun archive
  applicability checks.
- **Authority and route:** Within the confirmed outcome; Change Update -> Plan
  Review when an eligible correction path exists.

### Review Finding 3: Other accepted capabilities retain live dated-active semantics

- **Source:** Isolated Stage 1, confirmed by presiding repository search.
- **Evidence:** Live accepted requirements still require an `exact dated
  packet` in `improvement-reporting`, an owner-authorized `dated improvement
  packet` in `governed-review`, and the same dated active route in
  `roadmap-development`. Historical Future Ideas wording is correctly
  historical and need not change.
- **Assessment:** Accepted, blocking plan defect. Implementation cannot edit
  accepted specifications directly, so the plan needs coherent deltas at all
  three full capability paths.
- **Required correction:** Add `improvement-reporting`, `governed-review`, and
  `roadmap-development` delta operations for the affected live requirements
  and preserve historical wording.
- **Authority and route:** The meaning is already implied by the confirmed
  date-free active contract, but the correction requires new files under the
  already-complete `specs` glob.

### Review Finding 4: Flat archive identity can collide

- **Source:** Isolated Stage 1.
- **Evidence:** `features/<slug>` and `bugs/<slug>` can otherwise coexist but
  both archive to `archive/YYYY-MM-DD-<slug>` on the same date.
- **Assessment:** Accepted, major dependency-closure defect. The smallest
  complete rule is repository-wide uniqueness of active packet slugs, checked
  before capture and disposition, with fail-closed collision behavior.
- **Required correction:** Add that invariant to requirements, design, tasks,
  capture/disposition guidance, and focused evidence.
- **Authority and route:** Within the confirmed simple two-class outcome;
  Change Update -> Plan Review when an eligible correction path exists.

### Stage 2 result

The owner objective and two-class/date-at-disposition direction are coherent,
minimum-sufficient, and standalone. The eight packet mappings and planned
acceptance are otherwise proportionate. Findings 1-4 block Apply readiness.

The installed Change Update contract may edit only existing schema-reported
planning files, and the composed `openspec-update-change` workflow explicitly
forbids creating new files under an already-complete glob artifact. Status
reports only `specs/improvement-reporting/spec.md` in
`artifactPaths.specs.existingOutputPaths`; Findings 3 requires two additional
capability delta files. Folding those requirements into the wrong capability
or editing accepted specs directly would be invalid. The current plan therefore
cannot be corrected through the qualified Change Update route.

No planning, implementation, roadmap, accepted-spec, improvement-packet, or
external mutation followed review. The safe recovery is an owner-authorized
restart of this unpublished first-plan artifact set, declaring all three
capabilities before completing the specs artifact, followed by automatic Plan
Review. Until then the plan is not stable and Change Execute is ineligible.

### Owner-authorized restart

The owner approved the exact history repair and first-plan restart. The restart
preserves the confirmed two-class/date-at-disposition meaning and applies the
four required corrections: OpenSpec-supported requirement identity, complete
accepted-scenario preservation, coherent live deltas for
`improvement-reporting`, `governed-review`, and `roadmap-development`, and
repository-wide unique active slugs with fail-closed collision handling. It
returns automatically to Plan Review and grants no implementation authority.

### Bounded Plan Review recheck

- **Checkpoint reviewed:** Consolidated initiation successor `acce472`.
- **Coverage and mode:** `bounded`, context-integrated Verification. The prior
  isolated Stage 1 already covered the plan; the restart changes only the four
  dispositioned finding surfaces and directly dependent plan text.
- **Finding 1:** Resolved. The delta retains the accepted requirement identity
  and uses no unsupported rename. A disposable OpenSpec 1.8 archive completed
  transactionally with four modifications and no warning.
- **Finding 2:** Resolved. Direct comparison preserves every applicable
  accepted scenario, including project capture and concise small-defect
  treatment, while adding feature, bug, classification, archive, and collision
  cases.
- **Finding 3:** Resolved. Status reports full nested delta paths for
  `improvement-reporting`, `governed-review`, and `roadmap-development`.
  Disposable archive output updated all three accepted capabilities; genuinely
  historical Future Ideas wording remains unchanged.
- **Finding 4:** Resolved. Requirements, design, tasks, and planned evidence
  establish repository-wide unique active slugs and fail-closed capture and
  disposition collision handling.
- **Validation:** Compatibility preflight and Doctor passed; Status reports a
  complete plan and all three schema-reported capability paths; strict change
  validation, Delta Show, disposable archive applicability, and
  `git diff --check` passed.
- **Roadmap:** No roadmap change. The standalone relationship remains accurate.
- **Acceptance preview:** Automated Evidence 1-3 will prove exact organization,
  migration, capture/disposition coherence, link and archive stability, and
  repository validation. Human Acceptance 1-2 remain post-delivery owner
  decisions about usability, predictable destinations, disposition-date
  meaning, and preservation. No acceptance is inferred.

The plan is stable and Apply-ready. Review authorizes no execution, migration,
accepted-spec synchronization, archive, push, publication, or external effect.

### Change Review correction return

Completed-delivery Change Review at execution checkpoint `5a4e164` accepted
Review Finding 1 (broken links inside migrated packets) and Review Finding 2
(the contradiction between unconditional archive preservation and link
integrity). Owner approval authorized the exact correction sequence. Change
Update now permits only archive-held link-target repairs required by the eight
reviewed moves while preserving archive identity, dates, disposition meaning,
and all non-link historical content. It also makes repository-relative
Markdown target resolution an explicit task and proof obligation. There is no
roadmap effect, accepted-spec change, new classification, or broader archive
rewrite. Tasks 2.3, 3.2, 4.1, and 4.2 return to pending until corrected delivery
and proof exist. This packet returns automatically to Plan Review and grants no
implementation, acceptance, completion, archive, push, or publication effect.
