# Planning support record

This record preserves material planning context that would obscure the schema
artifacts: the source-packet revalidation, the roadmap-relationship disclosure,
and the protected-meaning confirmation with its same-context rewrite
reconciliation. It is planning evidence, not approved requirements or
lifecycle authority.

## Source-packet revalidation

At the change base commit `3931912765bce07a2e81e6aac1f61decaffd491f`,
inspection confirmed each cited defect is still present:

- `extractBundle` calls bare `tar` with host paths for listing, verbose
  listing, and extraction; `tar` is absent from the documented prerequisites.
- The updater's internal `run()` throws the caller's semantic code for any
  non-zero `spawnSync` status and never inspects `result.error`, so a
  command that could not start is reported as a version or capability problem.
- The Pi entry check uses `new URL(import.meta.url).pathname`; the three
  sibling scripts use `fileURLToPath(import.meta.url)`.
- `resolveExecutable` is already exported by `openspec-preflight.mjs` and
  imported by `osgk-updater.mjs`; the kit already owns executable resolution.
- The existing updater tests create archives with the host `tar`, so new
  extraction tests must not depend on it.
- No committed release manifest exists; the release bundle and its
  managed-file hashes are built from committed source at release time.
- No active change or other active improvement packet touches the affected
  files.

## Roadmap relationship disclosure and decision

Only one roadmap is active: `deterministic-governance-action-packets`
("Prepare OSGK for the CLI experiment"). Its items 4–7 are complete, and its
one remaining Ready item (8) wraps Plan Review in a small CLI experiment.

- **Relationship:** the packet's Windows launcher and preflight diagnostics
  serve none of that objective, and the roadmap states that no other
  improvement becomes a prerequisite for it.
- **Sequencing, dependencies, and overlap:** independent of item 8 and of the
  other active packets; no active change touches the affected files.
- **Divergence and risk:** standalone work carries no roadmap trace and its own
  outcome and acceptance; the packet remains advisory input.
- **Omitted roadmap lifecycle effects:** no item becomes Active, no
  next-action pointer changes, and no roadmap strategy or archive effect
  occurs.
- **Decision:** the owner chose the standalone route with `Approve both`, after
  receiving this disclosure. Routing through Roadmap Develop was declined
  because it would change roadmap strategy and add a planning stage to an
  intentionally bounded roadmap.
- **Packet disposition:** adopted intact and archived on 2026-09-18 with a
  `disposition.md`, linked from the proposal.

## Protected-meaning confirmation and rewrite record

- **Confirmation source:** owner `Approve both`, confirming the standalone
  route and the revised protected planning meaning, which added the required
  pre-fix native Windows baseline.
- **Authorized sequence:** bootstrap admission, scaffold, ordinary admission,
  change branch, plan writes, packet archive, `initiate:` checkpoint, Plan
  Review Preflight.
- **Same-context rewrite over the decision-bearing preview:** each target was
  rewritten in the producing conversation before presentation.
  - Roadmap-relationship disclosure — materially simplified; the recommendation
    and its consequence lead.
  - Proposed outcome and design decisions — materially simplified; exact
    identifiers (`tool-unavailable`, `--force-local`, `fileURLToPath`) and
    conditions were retained.
  - Boundaries and non-goals — substantially retained; the precision of the
    rejected and deferred alternatives was necessary.
  - Acceptance approach — materially simplified; the frozen decision rule and
    evidence-sanitization conditions were retained.
  - Authorization summary — substantially retained; the required field order
    and exact mutation surfaces were necessary.
  - No target was left unresolved.
- **Post-authoring rewrite over `proposal.md`, `design.md`, and `tasks.md`:**
  the entry-check description was simplified, "spawn failure" was replaced
  with the plainer "cannot start" versus "runs and exits non-zero", and the
  Pi entry heading was aligned across artifacts. No protected meaning changed
  and no ambiguity required a route back to confirmation.
