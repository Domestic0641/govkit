## Why

Roadmap strategy, review records, and supporting references currently live in separate shared locations, so inactivating a roadmap can leave stale material behind or require a link-heavy manual inventory. Roadmaps need the same self-contained active-to-archive shape already used by OpenSpec changes and improvement packets, without introducing a generic artifact lifecycle abstraction.

## What Changes

- Give each active roadmap one date-free folder under `roadmaps/` containing its canonical roadmap, current review record, and roadmap-owned support material.
- Make Roadmap Develop create, revise, review, abandon, supersede, and archive roadmap material through that one folder while preserving the roadmap as the sole canonical strategy source.
- Make final-item Change Complete move the prequalified roadmap folder intact to `roadmaps/archive/YYYY-MM-DD-<roadmap-name>/` rather than assembling loose roadmap and support files at completion time.
- Migrate the current active roadmap and the material it owns from shared top-level, `references/`, and `reviews/` locations; update affected links, indexes, templates, and focused structural checks.
- Keep historical archived roadmap folders stable unless a file must move to eliminate an active shared holding area and its ownership is unambiguous.
- Do not create a shared artifact-collection standard, change OpenSpec archive mechanics, or change improvement-packet behavior.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `roadmap-development`: Require one self-contained active folder per roadmap, roadmap-owned review and support material inside it, and intact folder archival for realized, abandoned, or superseded objectives.
- `change-completion`: Require final-item completion to preserve an eligible roadmap by moving its prequalified self-contained folder intact to the dated roadmap archive.

## Impact

- **Governance behavior:** Roadmap Develop and final-item Change Complete gain exact folder ownership, path, collision, move, link, and residual-state checks.
- **Kit guidance:** The roadmap standard, roadmap lifecycle skills, documentation map, installed-user guidance, and templates must consistently describe the folder topology without duplicating a new shared procedure.
- **Project migration:** The current active roadmap, its review record, owned references, and applicable review history move together; repository-local links and indexes are repaired.
- **Verification:** Focused tests must reject loose active roadmap-owned support, archive collisions, partial moves, and stale source material while preserving unrelated and historical records.
- **Compatibility:** Existing archived roadmap folders remain valid. Active roadmap links change as part of the migration, so all affected repository-local references must be updated atomically.

## Evidence and Acceptance Plan

- **Automated Evidence — roadmap topology:** Focused tests establish that active roadmap collections use `roadmaps/<roadmap-name>/`, keep their canonical roadmap and review record together, and do not leave roadmap-owned files in shared active `references/` or `reviews/` holding areas.
- **Automated Evidence — intact archival contracts:** Focused structural and behavioral checks establish that Roadmap Develop and final-item Change Complete prequalify one folder, fail closed on destination collision or ambiguous ownership, move it intact, repair affected links, verify source absence, and preserve unrelated collections.
- **Automated Evidence — migration and links:** Repository link validation and targeted inventory checks establish that the current roadmap and unambiguously owned historical materials remain reachable from their owning active or archived collections.
- **Automated Evidence — existing verification:** Strict OpenSpec validation, the focused roadmap-organization tests, directly affected existing tests, distribution-boundary checks, and `git diff --check` pass.
- **Human Acceptance — predictable roadmap filing:** The owner inspects the migrated current roadmap collection and at least one archived collection and confirms that the canonical roadmap, review context, and owned references are predictably co-located and that whole-folder archival would leave no stale support material in the active roadmap area.
