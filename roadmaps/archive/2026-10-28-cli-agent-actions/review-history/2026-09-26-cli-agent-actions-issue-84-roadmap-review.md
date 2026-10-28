# CLI agent actions roadmap review — Issue #84

## Entry and scope

This is the automatic Roadmap Review of Authoring checkpoint `8960c388`, compared with the transferred roadmap at `99cce75e`. The owner approved the four-item correction and requested an external reviewer. The external Stage 1 return is [Issue #84](https://github.com/Domestic0641/openspec-governance-kit/issues/84): body ID `5591142485` and its sole comment ID `5842913805`, by `Domestic0641`, created and updated `2026-09-26T03:49:31Z`. The Issue reported one comment; the complete comment set was read again with the same identity and order immediately before this disposition. The advisory has no write or lifecycle authority.

The review covers `roadmap.md`, `architecture-brief.md`, their prior reviewed baseline, and the archive links affected by the earlier transfer. The objective, four-item order, statuses, and later-item outcomes remain the same. Item boundaries, shared architecture, proof timing, and the next-action pointer changed. Coverage is effectively new because those changes interact across all four items; Focused external Stage 1 challenged them. Local Preflight and Stage 2 remain here.

## Stage 2 dispositions

- **RR-01 — accept, exact archive repair.** The transfer left 20 broken Markdown links outside `roadmaps/`; two additional files contain literal historical path references. The owner separately authorized the link and organization-test repairs. Commit `157c6edf` changes the 20 links, preserves those literals, and updates `tests/roadmap-organization.test.mjs` to the transferred layout. The test passes 3/3; repaired link targets exist. This repair changes no strategy.
- **RR-02 — accept, narrow the proposed pointer correction.** Issue #82 has already been received into Change Review Stage 2 on `change/confirm-governed-frame` at `9f40ffb1`. The roadmap should identify that recorded correction, then direct that branch to adopt the reviewed roadmap from `main` before Change Update and independent Plan Review. It must not instruct a second receipt of Issue #82.
- **RR-03 — accept, strategic boundary correction.** The separate change owns target kinds, an optional target for direct work, derived target-state categories, Mode-field removal, and the direct-work rule. By owner decision OD-R1, it follows Item 1 Human Acceptance. Item 2 consumes its target features rather than building them in parallel; its plan must state the dependency.
- **RR-04 — accept, proof correction.** By OD-R2, the paired canary is required before recommending an action as the kit default, not for Item 1 Human Acceptance. Item 1 keeps its planned observed journey and baseline measures. By OD-R3, a canary task counts as accepted when it passes predefined outcome and authority checks, with owner spot review of at least one pair per action. Use matched starting states and settings, report per-pair results and variation, and treat a small sample as bounded evidence. The general OSGK observability idea remains separate.
- **RR-05 — accept, wording correction.** State skill-step serving as the direction for later items; current Item 1 does not deliver every future step.
- **RR-06 — accept, ownership correction.** Keep the canary rule in `roadmap.md`; the brief links to it instead of repeating it.

The owner's three answers of 2026-09-26 select the recommended OD-R1, OD-R2, and OD-R3 options. These decisions authorize only the stated roadmap correction and review. They grant no canary dispatch, separate target-enrichment change, Change Update, execution, Human Acceptance, publication, or Issue closure.

## Host checks and correction route

RRH1 found 20 broken inbound Markdown links and two literal historical references, narrowing the advisory's claim of 22 broken links. RRH2 passed after the exact repair commit. RRH3 found Issue #82 already received at `9f40ffb1`, so the advisory's draft pointer was stale. RRH4 found transcript export and a guidance-evaluation harness, but no need to build or invoke that harness in this roadmap correction; the later plan chooses the smallest faithful canary method. RRH5 found no adoption of the new `main` roadmap on the change branch yet.

Return RR-02 through RR-06 to Authoring for the two named roadmap files. Recheck only affected strategy, dependencies, links, proof limits, and next action, then close this review episode. Item 1 remains Active. The later change branch must qualify its own roadmap adoption and Change Update gates.

## Bounded recheck and stable result

Authoring corrected `roadmap.md` and `architecture-brief.md` at `0d99f47e`. The corrected pointer reflects the already recorded Issue #82 Stage 2 result. The separate bundle follows Item 1 Human Acceptance and is the sole owner of its target features; Item 2 declares the dependency. Item 1 keeps its existing acceptance journey, while the paired canary precedes a default-path recommendation for each action. The brief now links to the roadmap's canary rule. The objective, four-item order, statuses, later-item outcomes, and independent review remain unchanged.

The bounded recheck found no new material finding. `node --test tests/roadmap-organization.test.mjs` passed 3/3. Direct checks found four items with Item 1 Active and Items 2–4 Proposed, no missing relative links in the three current roadmap documents, the intended dependency and canary timing, and no whitespace errors in the correction commit. These checks support document coherence, not CLI behavior, canary performance, or Human Acceptance. The earlier broken-link repair remains at `157c6edf`; two historical literal path references remain unchanged.

The corrected roadmap and brief were compared with the prior text for their owner and maintainer readers. Shorter statements now place the canary rule in one canonical section, distinguish Item 1 acceptance from default rollout, and describe later step serving as a direction. Required authority, item boundaries, evidence limits, and technical identifiers were retained. No protected meaning remains unresolved in this review.

Roadmap Review is stable at `0d99f47e`. The next eligible action is for `change/confirm-governed-frame` to adopt this reviewed roadmap from `main` under its own placement and checkpoint rules, then enter Change Update and independent Plan Review. This review grants no implementation, canary dispatch, Human Acceptance, separate target-enrichment change, publication, or Issue closure.
