# Evidence-driven experimentation roadmap review

This project-owned record preserves Roadmap Develop review evidence for the
[evidence-driven experimentation roadmap](../../archive/2026-08-24-evidence-driven-experimentation/evidence-driven-experimentation-roadmap.md).
It is operational evidence, not a second source of roadmap strategy or
lifecycle authority.

## Current target-specific baseline

- **Target:** `roadmaps/evidence-driven-experimentation-roadmap.md`
- **Immutable run base:** `1565166c65b7ea9ff4cbc2e2f7219b75b9d339fa`
- **Working checkpoint:** `bef09a043c66ca5b648c76c990895a4d6d183f63`
  before this review-record amendment
- **Authoring authority:** Owner approval of the recommended three-item roadmap,
  two intact improvement-packet adoptions, and selection of a materially new
  successor to `experiment-exact-path-checkpoint-preview` as Item 3
- **Protected meaning:** Item 1 establishes proportional evidence-driven
  exploration; Item 2 depends on Item 1 and establishes experiment readiness
  and recovery; Item 3 depends on both, reapplies the proportional gate, and
  may then test the complete stack through the narrower Git-specific CLI
  hypothesis. No item receives change, implementation, experiment, acceptance,
  completion, or external authority from the roadmap.

## Automatic review episode

### Preflight

- **Entry:** Automatic from the frozen Roadmap Develop Authoring handoff.
- **Target and baseline:** New roadmap at working checkpoint `bef09a0`; no prior
  independently reviewed roadmap baseline.
- **Changed paths and effects:** One new roadmap; intact moves of the
  `enhanced-project-exploration` and
  `experiment-readiness-and-resilience` packets to dated archives; one
  disposition in each archive; relocation-only outbound-link corrections in
  the archived main packet files; exact closure of both former active sources.
- **Coverage:** `new` because the target has no prior review baseline.
- **Rigor:** Focused challenge. The mutation is documentation-only, reversible,
  and grants no later authority, but it selects three dependent outcomes,
  adopts two packets, retains a conditional experiment, and rejects credible
  alternative sequences and subjects.
- **Mode:** Isolated Stage 1, required for automatic New Roadmap Review at
  Focused rigor.
- **Evidence dependencies:** The roadmap, both adopted packet archives, the
  archived checkpoint-preview proposal and evidence, the active preflight
  positive-control evidence, the two deferred active packets, governing
  roadmap and review standards, and the exact authoring diff.
- **Known limitations:** Future method and CLI effectiveness remain empirical;
  the roadmap claims no current capability or treatment result. The dedicated
  review record was the one expected unresolved link at the authoring
  checkpoint and is created by Stage 2 here.

### Stage 1 configuration

- **Profile:** `stage-1-reviewer`; permission `read-only`.
- **Producer resolution:** The initial probe without an explicit Codex home
  returned `missing_codex_home`. A retry against the installed
  `/home/ubuntu/.codex` returned an unambiguous current Producer from
  `codex-rollout-turn-context`: Codex `gpt-5.6-sol` with `high` reasoning at
  `2026-08-20T22:36:16.095Z`.
- **Selected and requested reviewer:** Codex `gpt-5.6-sol` with `xhigh`
  reasoning, following the authoritative profile mapping.
- **Actual reviewer configuration:** Not independently exposed in the reviewer
  runtime. No fallback or override was observed; requested configuration is
  not represented as independently verified actual configuration.

### Review Finding 1: Packet adoption leaves two broken inbound links

- **Source and checkpoint:** Isolated Stage 1 at `bef09a0`.
- **Finding:** Two repository-local Markdown links still target the removed
  `improvements/features/enhanced-project-exploration/` source. The adoption
  therefore does not yet satisfy its claimed link integrity.
- **Affected surfaces:**
  `roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md`
  and
  `improvements/bugs/require-evidence-before-new-configuration-surface/improvement.md`.
- **Evidence:** Direct inspection confirms both links resolve through the
  former active source while that source is absent and the adopted destination
  is `improvements/archive/2026-08-20-enhanced-project-exploration/`. A code-
  formatted historical locator in the legacy migration packet also names the
  former topology but is not a Markdown link and may intentionally preserve
  history; it is not part of this finding.
- **Confidence and limitation:** High confidence that the two Markdown links
  are broken. The finding changes no roadmap objective, item, dependency,
  boundary, or status.
- **Suggested remedy:** Retarget only those two links to the dated archive,
  then repeat repository-local link checks and directly affected validation.

### Stage 2 assessment and disposition

Stage 2 accepts Review Finding 1. The defect is direct, mechanically
reproducible, and introduced by the authorized packet move. The recommended
response is a meaning-preserving local correction: update only the two link
destinations, leaving their link text and surrounding historical or advisory
meaning unchanged.

The two files were not listed in the protected Authoring mutation surfaces.
The finding and adoption requirement do not independently grant authority to
expand that path set. The disposition is therefore `pending owner decision`:
authorize the exact two-link correction and same-episode bounded recheck, or
decline it and leave the roadmap stopped with known broken inbound links.

Apart from this finding, Stage 1 found the roadmap coherent and proportionate:
the confirmed audience and objective, item boundaries, dependency order,
real-use scenarios, Item 3 gate, experiment distinctions, preserved
counterevidence, adoption dispositions, deferred packets, and non-authority
boundaries are supported. No other correction or owner decision remains.

### Validation and limitations

- `git diff --check 1565166..bef09a0` passed.
- Improvement organization passed 4/4.
- The fast tier passed 93/93.
- Stage 1 remained read-only and reported a clean worktree at `bef09a0`.
- No integration tier was repeated because the mutation changes only roadmap
  and proposal-document placement.
- The roadmap is not stable while Review Finding 1 remains unresolved.

### Owner decision and Authoring correction

On 2026-08-21 the owner directed **“Approve two-link correction.”** This grants
only the meaning-preserving link-target correction and same-episode bounded
recheck recorded under Review Finding 1.

Roadmap Develop Authoring changed exactly:

- the archived V1 roadmap's exploration-packet destination from the removed
  active source to
  `improvements/archive/2026-08-20-enhanced-project-exploration/`; and
- the active `require-evidence-before-new-configuration-surface` packet's
  related-proposal destination to the archived packet's `improvement.md`.

Link text, surrounding historical and advisory meaning, the current roadmap,
the adopted packets and dispositions, all three item outcomes, statuses,
dependencies, boundaries, and every later-authority exclusion remain
unchanged.

### Bounded return and resolution

- **Entry and scope:** Automatic correction return in the same Roadmap Review
  episode. Coverage is `bounded`; rigor is Verification; Stage 1 is context-
  integrated and no second isolated reviewer is dispatched.
- **Stage 1:** Direct inspection confirms both links now resolve to the exact
  dated archive, no Markdown link still names either removed active packet
  source, and the two-file diff changes only the destinations accepted under
  Review Finding 1.
- **Stage 2:** `accept resolution`. Review Finding 1 is resolved. The correction
  introduces no roadmap-layer effect, new proposal adoption, historical
  reinterpretation, implementation authority, experiment authority, or
  external effect.
- **Validation:** `git diff --check` passes; both exact targets exist; focused
  improvement organization passes 4/4; the former active packet sources remain
  absent; and the roadmap, adopted archives, and dispositions are unchanged by
  the correction. A broader scan found nine unrelated pre-existing broken
  local Markdown links outside this adoption and correction. None references
  either moved source, and this review neither dispositions nor changes them.
- **Result:** The three-item roadmap and two packet adoptions are stable. The
  next eligible governed action is owner-invoked Change Initiate for Item 1;
  this review does not start it.
