## Delivery evidence

### Scope and checkpoint

- Execution began from reviewed-plan checkpoint `0eab8d7`.
- The first complete delivery was checkpointed as `b05d7b4` (`execute: make roadmaps self-contained`). Change Review then required one bounded correction batch.
- Delivery is limited to roadmap-owned standards, lifecycle consumers, documentation, repository migration, link repair, and proof. It does not create a shared artifact lifecycle rule, alter roadmap strategy, or change OpenSpec and improvement archive mechanics.
- The pre-existing untracked `dist/` directory was excluded from this delivery.

### Automated Evidence 1: Roadmap topology

At delivery checkpoint `b05d7b4`, `node --test tests/roadmap-organization.test.mjs` passed four tests. Direct inspection used `find roadmaps -maxdepth 3 -type f` and established the one active collection at `roadmaps/archive/2026-09-12-deterministic-governance-action-packets/`, its `roadmap.md` and `review.md`, collection-local support, and absence of the former shared active `roadmaps/references/` and `roadmaps/reviews/` directories. Review Finding 2 exposed a missing arbitrary-loose-file assertion; the bounded correction now rejects every non-directory top-level entry other than `archive/`.

### Automated Evidence 2: Intact archival contracts

`node --test tests/roadmap-organization.test.mjs` reads `.openspec-kit/standards/roadmaps.md`, `.agents/skills/osgk-roadmap-develop/SKILL.md`, and `.agents/skills/osgk-change-complete/SKILL.md`. It passed assertions that the standard owns the complete intact-archive procedure, including ownership ambiguity and destination-collision stops, no merge or overwrite, exact source absence, unrelated-collection preservation, and partial-state reporting. It also passed assertions that both lifecycle consumers delegate to that owner and do not reproduce the owned procedure heading.

### Automated Evidence 3: Migration and links

`git diff --name-status 0eab8d7..b05d7b4` supplied the migration inventory. Direct final-path inspection and the `migrated roadmap links resolve from their final locations` test established that the active deterministic-governance roadmap, current review, architecture brief, external advisory, and review history are co-located in their owning collection. The same checks established that the classified V1, evidence-driven experimentation, and authenticated-release records are inside their archived roadmap collections. The test recursively reads every moved Markdown file and stats each repository-local target from its final location. Review Finding 3 identified one plain-code path outside Markdown link syntax; the bounded correction updates that active ledger path.

One unrelated, pre-existing broken link remains in `roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-roadmap.md` to the absent `improvements/2026-08-10-legacy-future-ideas-migration/` path. It is outside the moved material and this standalone change's approved scope.

### Automated Evidence 4: Existing verification

- `openspec instructions apply --change make-roadmaps-self-contained --json`: `17/17`, `state: all_done`.
- `openspec validate make-roadmaps-self-contained --strict`: passed.
- `node --test tests/roadmap-organization.test.mjs tests/external-governed-work.test.mjs tests/distribution-boundary.test.mjs tests/documentation-human-readability.test.mjs`: 16 passed, 0 failed at `b05d7b4`; rerun after the bounded correction is recorded below.
- `git diff --check`: passed at `b05d7b4`; rerun after correction is recorded below.
- Full `node --test tests/*.test.mjs`: 177 passed, 1 failed during Execute and 178 passed, 1 failed during isolated Stage 1. The sole failure was the unrelated `tests/pi-isolated-review.test.mjs`, whose temporary fixture could not load `node_modules/jiti/lib/jiti.mjs`; an isolated Execute rerun failed for the same missing temporary dependency.

### Automated Evidence 5: Representative lifecycle behavior

A review-owned rerun at `/tmp/osgk-roadmap-review.YgzzHA` exercised the ordinary intact archive contract without mutating a live roadmap. The presiding agent used `mktemp -d`, copied the reviewed active collection, created a distinct unrelated collection and an inbound project record, and resolved the exact source and dated destination. Creating the destination first produced `collision_stop=passed destination_exists=true move_attempted=false`; only the empty collision fixture was then removed. The agent recorded sorted `sha256sum` manifests, moved the exact source with `mv`, mechanically repaired the fixture's inbound path, and checked the manifests with `cmp`, source absence with `test ! -e`, unrelated preservation with `test -d`, and the new link with `rg -q`. Terminal results were `intact_hashes=passed`, `source_absent=passed`, `link_repair=passed`, and `unrelated_preserved=passed`.

The earlier Execute fixture at `/tmp/osgk-roadmap-archive.cVs66n` reported the same five successful effects, but its complete command trace was not retained. A first setup attempt was rejected by the command safety layer before mutation because it included recursive cleanup; the successful observations required no recursive deletion.

This representative proves the filesystem and link effects but cannot grant live lifecycle authority or prove a future owner decision to realize, abandon, or supersede an actual roadmap.

### Automated Evidence 6: Documentation quality

At stabilized delivery checkpoint `b05d7b4`, the presiding agent evaluated `.openspec-kit/standards/roadmaps.md`, both changed lifecycle skills, the roadmap template, documentation map, and `docs/README.md` in context. The text states the outcome before mechanics, defines ownership terms at use, keeps the full procedure in one owner, makes consumer duties actionable, and exposes collision, ambiguity, unresolved-link, and partial-state stops; no comprehension correction was identified.

A separate post-stabilization Fresh Reader was requested through the internal harness with the Documentation-owned `gpt-5.6-terra`, low profile and a restricted packet of those changed passages. It correctly reconstructed the active and archived paths, ownership boundary, lifecycle owners, and collision, ambiguity, and partial-move stops and returned no material finding. Actual runtime model telemetry was unavailable, and the restricted packet did not substitute for the repository-wide link checks recorded under Automated Evidence 3.

### Bounded review correction verification

- `node --test tests/roadmap-organization.test.mjs tests/external-governed-work.test.mjs tests/distribution-boundary.test.mjs tests/documentation-human-readability.test.mjs`: 16 passed, 0 failed.
- `openspec validate make-roadmaps-self-contained --strict --json`: passed, 0 issues.
- `git diff --check`: passed.
- `node --test tests/*.test.mjs`: 178 passed, 1 failed. The sole failure remains `tests/pi-isolated-review.test.mjs` with the same unrelated missing temporary `jiti.mjs` fixture dependency.
- `rg` inspection of the removed `roadmaps/references/` literal found the corrected active ledger path. Remaining occurrences are historical statements describing the former location or migration, this review finding, and the accepted requirement that the reviewed delta updates only during completion; none is a live post-change routing instruction.

### Human acceptance

- Human Acceptance 1, predictable roadmap filing: accepted by the owner after inspection and the lineage clarification recorded below.

The former Human Acceptance 2 duplicated Automated Evidence 5 and required the
owner to observe a transient filesystem operation unavailable to them. The
owner authorized reclassifying it as system-observable automated evidence;
the preserved representative trace and limitations remain under Automated
Evidence 5.

The technical delivery is complete and ready for Change Review. Accepted-spec synchronization and change archival have not been performed.

### Human Acceptance 1 clarification

Owner inspection found that the newly introduced collection folder made its
inherited review history look unrelated. `git log --follow --
roadmaps/archive/2026-09-12-deterministic-governance-action-packets/roadmap.md` traced the
canonical file through its former loose path to its 2026-08-27 creation, and
the moved episodes directly named that canonical roadmap or its successive
roadmap topics. The collection-local review-history index now explains that
lineage. This is a presentation correction only; it changes no ownership or
strategy.

### Acceptance-evidence correction recheck

At plan-correction checkpoint `19d8dda`, the proposal assigns the transient
archive observation solely to Automated Evidence 5 and retains Human
Acceptance 1 as the only owner-facing gate. The correction changes no delta,
implementation, migration, or test assumption. Strict OpenSpec validation,
the four focused roadmap-organization tests, local link validation, and `git
diff --check` pass on the unchanged delivered behavior.

### Human Acceptance 1 result

The owner inspected the filing model, questioned the inherited review-history
placement, reviewed the repository-lineage explanation and its collection-
local clarification, and then explicitly accepted the result. Human Acceptance
1 therefore passes. The former Human Acceptance 2 is not a human gate; its
system-observable result remains Automated Evidence 5.

## Completion

- **Authority:** The owner explicitly accepted Human Acceptance 1 and then instructed `complete`.
- **Transaction:** `openspec archive make-roadmaps-self-contained --json --yes` ran exactly once and returned structured success.
- **Specification effect:** Five modified requirements were synchronized into `openspec/specs/roadmap-development/spec.md` and `openspec/specs/change-completion/spec.md`; no capability was added, removed, renamed, or retired.
- **Archive effect:** The active change source is absent and the complete record is present at `openspec/changes/archive/2026-09-06-make-roadmaps-self-contained/`.
- **Links:** The active change contained one relative Markdown link, `design.md` to `proposal.md`; both moved together and the target remains valid. No external or fragment link required rewriting.
- **Roadmap effect:** Not applicable. This is a standalone change and does not mutate, complete, or archive a roadmap objective.
- **Validation:** Strict validation of all OpenSpec items passed. Focused roadmap, external-work, distribution-boundary, and documentation-readability tests passed 16/16. The archive-generated trailing blank line in each updated accepted spec was normalized before the final `git diff --check` verification.
- **Limitation:** The pre-existing untracked `dist/` directory remained excluded and unchanged.
