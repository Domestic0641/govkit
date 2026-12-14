# Plan: starts-show-only-what-is-needed

Items: starts-show-only-what-is-needed
Risk: middle: Changes start-action rendering and per-stage size limits across every governed action, touching kit-text requirements.
Openness: middle: Needs to design per-stage input filtering, capability-scoped follow-up/research selection, and fetch-on-request commands.
Reach: high: Affects every governed action start across all capabilities and hosted projects.

## Executive summary
- Every `govkit start` command will show only the inputs its action and stage actually read, collapsing unneeded sections to a single line each.
- Planning starts will show only open follow-ups and research entries matching the capabilities the work touches, with a one-line count and fetch command for the rest.
- A new `govkit research list` / `govkit research show` command pair will let any session fetch omitted research entries in one call, matching the existing `govkit follow-up list` / `show` commands.
- Deterministic per-stage `start <action> <stage>` byte limits will be added to `govkit/text-limits.txt` (measured on a fixed representative multi-capability fixture) so the project's check prevents future `start` bloat.
- Output of commands outside `govkit start` (such as `govkit status`, `govkit next`, or worker hand packets) is left unchanged.

## Parts affected
- `govkit/bin/lib/inputs.mjs`: filter `inputsBlock` by action and planning stage, collapse unread sections to one line each, scope open follow-ups and research entries to touched capabilities with a count and fetch command for the rest · used by: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/text-size.mjs`
- `govkit/bin/lib/action.mjs`: pass planning phase/stage and touched capabilities (from items, `--capability`, or `--request` capability names) into `inputsBlock`, and accept `--capability` on `govkit start planning` · used by: `govkit/bin/govkit.mjs`
- `govkit/bin/govkit.mjs`: register `govkit research list` / `govkit research show` and `--capability` on `govkit start` in CLI dispatch and help · used by: all users and agents running `govkit`
- `new: govkit/bin/lib/research.mjs`: read, filter by capability token, list, and show committed research entries from `records:research.md` · used by: `govkit/bin/govkit.mjs`, `govkit/bin/lib/inputs.mjs`
- `govkit/bin/lib/text-size.mjs`: measure deterministic `start <action> <stage>` byte sizes on a fixed multi-capability fixture alongside existing `file` and `card` entries · used by: `govkit/bin/text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
- `govkit/text-limits.txt`: record exact `start <action> <stage>` byte limits for every governed stage · used by: `tests/govkit/text-limits.test.mjs`, `govkit/bin/text-limits.mjs`
- `tests/govkit/`: add unit and integration tests for stage-filtered `start` inputs, capability-scoped follow-ups/research, `govkit research list`/`show`, and `start` size limits, and update any existing tests that assert removed unread sections · used by: project check
- Evidence read: live `records` branch counts (276 research entries totalling 74 KB printed, 145 open follow-ups totalling 36 KB printed, 116 `new capability` follow-ups), read-only `inputsBlock` measurements on plan `reuse-passing-project-check` (planning 120–124 KB, plan-review 47 KB, execute 45 KB, delivery-review 47 KB, completion 42 KB base), and `govkit/text-limits.txt` (37 entries covering files and rendered cards only, no `start` input measurements).

## Actions that need a yes
- none: this change edits only repository files on its own branch; adding new `start <action> <stage>` lines to `govkit/text-limits.txt` will be shown for the owner's yes at acceptance under `kit-text` R2.

## What changes where

| Part | Where | What changes |
|---|---|---|
| `govkit/bin/lib/inputs.mjs` | `inputsBlock` | Accept `{ stage, capabilities }`; collapse unread sections per stage to one-line summaries; filter open follow-ups and research entries to `capabilities` and emit count + fetch command for the rest |
| `govkit/bin/lib/action.mjs` | `startRun` | Compute touched capabilities from plan/draft items, `--capability`, or live capability names in `--request`; pass stage and capabilities to `inputsBlock` |
| `govkit/bin/lib/research.mjs` | `list`, `show`, `matchCapabilities` | Parse committed `records:research.md`, match capability tokens in `concerns`, implement `govkit research list [--for <cap>]` and `govkit research show <n> [...]` |
| `govkit/bin/govkit.mjs` | `VERBS`, dispatch, usage | Add `research` verb (`list`, `show`) and `--capability` option on `start` |
| `govkit/bin/lib/text-size.mjs` | `measure` | Add deterministic `start <action> <stage>` measurements on a fixed representative multi-capability fixture |
| `govkit/text-limits.txt` | `start` lines | Record exact byte limits for each `start <action> <stage>` entry |

## Kit text proof
not applicable: this change modifies kit code, tests, and `govkit/text-limits.txt` only; no card, rule, record template, standard, or preamble file under `govkit/` is edited.

## Simpler alternatives considered
- Lowering only existing `card <action> <stage>` limits in `govkit/text-limits.txt` without measuring `start` output: simpler, but rejected because `text-size.mjs` currently measures rendered card bodies only and never sees `inputsBlock`, leaving `start` output uncapped against future bloat.
- Adding a new structured `capabilities:` field to `records:research.md` and migrating all 276 historical entries: cleaner long-term schema, but rejected as unnecessary scope and churn when whole-token matching of live capability names on existing `concerns:` headers works immediately and unmatched entries remain visible via count + fetch command.

## Decisions

### 1. Per-stage `start` size limits in `govkit/text-limits.txt`
- **Ask:** Should `govkit/text-limits.txt` add deterministic `start <action> <stage>` limits (measured on a fixed multi-capability fixture) so the project's check enforces what `start` prints, or keep limits on files and rendered cards only?
- **Choice:** Add deterministic `start <action> <stage>` lines to `govkit/text-limits.txt` measured in `text-size.mjs` against a fixed multi-capability fixture (containing multiple capabilities, open follow-ups, research entries, items, requirements, and a plan), keeping existing `file` and `card` lines intact.
- **Why:** `kit-text` R2 requires a size limit on "the text each action shows at each stage", and the item states "The limit on what each stage shows falls to the new size." Measuring `inputsBlock` + card on a fixed fixture makes the limit deterministic, independent of live repo history, and catches any future regression that re-dumps unfiltered lists or unread sections into `start`.
- **Rejected:** Leaving `text-limits.txt` to rendered cards only, which would leave `start` inputs completely unguarded by the project's check.

### 2. Matching research entries to capabilities without migrating history
- **Choice:** Match a committed research entry to touched capabilities when any touched capability name appears as a whole token (delimited by whitespace or punctuation) in its `concerns:` field, or when `concerns:` names the current plan or one of its items. Count all other entries in one line with `govkit research list` and `govkit research show <n>`.
- **Why:** The 276 existing research entries already use `concerns:` for capability and plan names in free text. Whole-token matching works immediately with zero history migration, and unmatched/prose entries are never silently hidden because the count and one-command fetch are always shown.
- **Rejected:** Adding a new required header field or rewriting 276 committed research entries on the `records` branch.

### 3. Determining touched capabilities at Phase 1 start
- **Choice:** Derive touched capabilities in order: (1) from the plan's or draft's items when present; (2) from `--capability <c>[,<c>]` if passed to `govkit start planning`; (3) from exact whole-token matches of live project capability names in `--request`. If no capability matches (e.g. a broad or brand-new request), show zero follow-ups/research inline and print the full counts with one-line fetch commands (`govkit follow-up list --status open`, `govkit research list`). `new capability` follow-ups are counted in the "others" count (fetchable with `govkit follow-up list --for new --status open`).
- **Why:** Avoids dumping 145 follow-ups (36 KB) and 276 research entries (74 KB) on a cold Phase 1 start while giving immediate scoped context whenever a capability is known.
- **Rejected:** Falling back to printing all follow-ups and all research entries when no capability is matched, which would defeat the cost reduction on general requests.

### 4. Per-stage input matrix (printed vs. one-line summary)
- **Choice:**
  - `planning` (`intent` / Phase 1): print `The owner's request`, `Capabilities`, `Wanted items`, `Offered follow-ups`, `Open plans`, `Standards`, `Drafting`, `Profile`, project rules; scope `Open follow-ups` and `Research entries` to touched capabilities + count/fetch line.
  - `planning` (`meaning` / Phase 2 before approval): collapse `Capabilities`, `Wanted items`, `Offered follow-ups`, and `Drafting` to one line each; scope `Open follow-ups` and `Research entries` to touched capabilities + count/fetch line; keep plan path, `Items of this plan`, `Open plans`, `Open findings`, `Kit text requirements` (when applicable), `Standards`, `Profile`, project rules.
  - `planning` (`open` / Phase 2 tasks & findings): same as `meaning`, and also collapse `Open follow-ups` to one line with its fetch command.
  - `plan-review`: keep all currently printed sections (the card reads every one of them).
  - `execute`: collapse `Items of this plan`, `Requirements now`, and empty `Open findings` to one line each; keep plan `Tasks`, `Cost`, project rules.
  - `delivery-review`: collapse `Requirements now` to one line; keep `Open findings`, whole plan, `Items of this plan`, `Changed files`, mechanical check, project rules.
  - `completion`: collapse `Items of this plan` and `Requirements now` to one line each (`completionBlocks` already prints `Scenarios` and `Requirement changes`); keep `Open findings`, plan `Meaning`, `completionBlocks`, project rules.
  - `--full` keeps its existing contract (forces full card and un-reused inputs).
- **Why:** Matches what each action's card actually reads (verified in research #280), cutting planning starts from ~120 KB to a few KB and execute/delivery-review/completion starts by 35–40 KB each.
- **Rejected:** Collapsing `Requirements now` in `plan-review` (plan-review checks requirements directly) or omitting one-line placeholders completely (Scenario 3 requires unread inputs to be named in one line).

## Risks and assumptions
- Assumes: existing `concerns:` headers in `records:research.md` contain capability names as tokens often enough that token matching surfaces relevant prior research (checked: sampled live `records:research.md` in research #280; unmatched entries are still counted with `govkit research list`).
- Assumes: `execute`, `delivery-review`, and `completion` cards do not rely on full `Requirements now` in `# Inputs` (checked: card procedures audited in research #280; `delivery-review` uses `Items of this plan` scenarios and `completion` uses `completionBlocks`).
- Risk: existing tests in `tests/govkit/` may assert sections that are now collapsed to one line at a given stage → update only tests that assert the old unfiltered format, while keeping `--full` tests intact.
- Risk: a planner in Phase 1 with a request that names no capability gets 0 inline follow-ups/research and must notice the count line → the count line explicitly states the count and exact `govkit follow-up list` / `govkit research list` command so fetching takes one call.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| starts-show-only-what-is-needed | An action is shown only what its stage needs | Follow-ups of other capabilities | When planning starts for work touching one capability, only that capability's open follow-ups are shown, along with the count of other open follow-ups and the one command to list them. | owner |
| starts-show-only-what-is-needed | An action is shown only what its stage needs | Research of other work | When planning starts, only research entries concerning the touched capabilities are shown, along with the count of other research entries and the one command to list or show them. | owner |
| starts-show-only-what-is-needed | An action is shown only what its stage needs | An input the stage does not read | When an action starts at a stage that does not read an input section, that section appears as a single line naming it instead of printing its full body. | proof |

## Not included
- Changing what commands print outside `govkit start` (e.g. `govkit status`, `govkit next`, worker hand packets).
- Migrating or rewriting the 276 historical research entries on the `records` branch.
- Fixing unrelated open `kit-text` follow-ups (`text-limits.mjs` exit code, plan-check printed-card diffing, worker kit-text requirement delivery).

## Research relied on
- `#279` settled that `govkit/text-limits.txt` currently measures only raw kit text files and rendered cards (not `start` inputs), mapped all 7 open `kit-text` follow-ups and pinning tests, and confirmed progressive-disclosure practice (explicit count + exact fetch command, no silent dropping of untagged history).
- `#280` mapped `inputsBlock` and `startRun` across every action and stage with measured byte sizes (planning ~120 KB, execute/delivery/completion 42–47 KB), verified which sections each card reads, confirmed follow-ups use exact `for` capability names while research `concerns:` is free text, and confirmed no committed-research read command exists today.

## Tasks

### Tests
- `tests/govkit/research.test.mjs`: protects whole-token capability matching on `concerns:`, `govkit research list [--for <cap>]`, `govkit research show <n> [...]`, and missing-entry refusal · risk: malformed token boundaries or broken CLI dispatch could hide relevant research or crash on missing entries · cheapest faithful test: in-process unit tests on pure matching/formatting functions plus a small CLI dispatch check (no full repo needed for matching) · Task 1, Task 2
- `tests/govkit/start-inputs.test.mjs`: protects all three scenarios of `An action is shown only what its stage needs` (capability-scoped follow-ups with count+command, capability-scoped research with count+command, and one-line collapsed unread inputs across every action/stage while keeping `## <title>` headings and `--full` behavior) · risk: collapsing a section could drop a needed input, break `splitInputs`/`changedInputs`, or leak other capabilities' follow-ups/research · cheapest faithful test: pure in-memory unit tests calling `renderInputs` directly with pinned date/session (zero git spawns) plus one small `startRun` wiring test · Task 3, Task 4
- `tests/govkit/action-intent.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/batch3b.test.mjs`: updated existing integration tests where assertions pinned old unfiltered follow-ups/research or uncollapsed unread sections · risk: regressions in end-to-end `govkit start` and session input reuse · cheapest faithful test: existing test files updated in place · Task 5
- `tests/govkit/text-limits.test.mjs`: protects `start <action> <stage>` limit parsing, deterministic in-memory measurement in `text-size.mjs`, and exact match against `govkit/text-limits.txt` · risk: future changes could bloat `start` output without failing the project's check · cheapest faithful test: in-process unit test in the existing fast limit test file · Task 6

### Documentation
- none: this change is enforced by `govkit start`, `govkit research`, and `govkit/text-limits.txt` (with CLI usage/help in `govkit/bin/govkit.mjs`); no separate documentation file is required.

### 1. Add `govkit/bin/lib/research.mjs` and its unit tests
Realizes: An action is shown only what its stage needs
Write: `new: govkit/bin/lib/research.mjs`, `new: tests/govkit/research.test.mjs`
Read: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/store.mjs`, `govkit/bin/lib/paths.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/refusal.mjs`
Mechanical: eligible
Actions: none
- 1.1 `new: govkit/bin/lib/research.mjs`: export `matchCapabilities(concerns, caps, names = [])` (whole-token match of capability names or plan/item names against `concerns`, delimited by whitespace/punctuation), `listResearch(repo, {for: cap})` (reads `records:research.md` via `readRecord`/`parseLedger`, optionally filters by capability token, formats one-line entries `#n  kind  date  summary`), and `showResearch(repo, ids)` (returns full entry text for one or more entry numbers, throwing `refuse('no-such-research', 'retry-safe', ...)` when an entry is missing or invalid).
- 1.2 `new: tests/govkit/research.test.mjs`: add in-process unit tests covering `matchCapabilities` (exact token match, punctuation boundaries, partial-word non-match, plan/item name match, prose-only non-match), `listResearch` filtering, and `showResearch` success and `no-such-research` refusal.
Proof: `node --test tests/govkit/research.test.mjs` exits 0 with all cases passing.
Where: a worker
Profile: cheap-executor: small new module and unit tests with a direct command-run proof.

### 2. Wire `govkit research list|show` and `start --capability` in `govkit/bin/govkit.mjs`
Realizes: An action is shown only what its stage needs
Write: `govkit/bin/govkit.mjs`, `tests/govkit/research.test.mjs`
Read: `govkit/bin/lib/research.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/govkit.mjs`: add `'research'` to `VERBS`, add `govkit research list [--for <capability>]` and `govkit research show <n> [<n> ...]` to `USAGE`, `EXAMPLE`, subcommand validation, `allowed`, `need`, and dispatch to `listResearch`/`showResearch`; add `'capability'` to `allowed.start` and pass `capability: flags.capability` into `start(...)`.
- 2.2 `tests/govkit/research.test.mjs`: add CLI dispatch tests for `govkit research list`, `govkit research show`, and invalid subcommand exit 2.
Proof: `node --test tests/govkit/research.test.mjs` exits 0 with all cases passing.
Where: a worker
Profile: cheap-executor: small new module and unit tests with a direct command-run proof.

### 3. Extract pure `renderInputs` with stage filtering and capability scoping in `govkit/bin/lib/inputs.mjs`
Realizes: An action is shown only what its stage needs
Write: `govkit/bin/lib/inputs.mjs`, `new: tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/lib/research.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/records.mjs`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/inputs.mjs`: extract pure `renderInputs(data)` (no git/disk/clock calls) and have `inputsBlock` populate `data` and delegate to it. Implement the per-stage input matrix: at `planning` `intent`, keep Capabilities, Wanted items, Offered follow-ups, Open plans, Standards, Drafting, and scope Open follow-ups and Research entries to touched capabilities with count + fetch command (`govkit follow-up list --status open`, `govkit research list` / `govkit research show <n>`); at `planning` `meaning`, collapse Capabilities, Wanted items, Offered follow-ups, and Drafting to one-line sections (preserving `## <title>` headings for `splitInputs`/`changedInputs`/`NAMED_INPUTS`); at `planning` `open`, also collapse Open follow-ups to one line with its fetch command; at `execute`, collapse Items of this plan, Requirements now, and empty Open findings to one line each unless `full` is true; at `delivery-review`, collapse Requirements now to one line unless `full` is true; at `completion`, collapse Items of this plan and Requirements now to one line each unless `full` is true; keep `plan-review` uncollapsed. Export `capsOfItems`, `capabilityNames`, `capabilitiesFromRequest(request, liveCaps)`, and `renderInputs`.
- 3.2 `new: tests/govkit/start-inputs.test.mjs`: add fast in-memory unit tests calling `renderInputs` directly for every action and stage (`planning` intent/meaning/open, `plan-review`, `execute`, `delivery-review`, `completion`, and `full: true`), asserting capability-scoped follow-ups/research with counts and fetch commands, one-line collapsed unread sections with preserved `## <title>` headings, and `capabilitiesFromRequest`.
Proof: `node --test tests/govkit/start-inputs.test.mjs` exits 0 with all cases passing.
Where: a worker
Profile: cheap-executor: bounded pure extraction and unit tests with a direct command-run proof.

### 4. Thread touched capabilities and `full` into `inputsBlock` in `govkit/bin/lib/action.mjs`
Realizes: An action is shown only what its stage needs
Write: `govkit/bin/lib/action.mjs`, `tests/govkit/start-inputs.test.mjs`
Read: `govkit/bin/lib/inputs.mjs`
Mechanical: eligible
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: in `startRun`, derive touched capabilities in order: (1) `capsOfItems(repo, t.name, items)` when items are present; (2) comma-separated `opts.capability` when passed; (3) `capabilitiesFromRequest(request, capabilityNames(repo))` when `--request` is given. Pass `capabilities` and `full: !!opts.full` to `inputsBlock`.
- 4.2 `tests/govkit/start-inputs.test.mjs`: add a small integration test verifying `startRun` threads `--capability` and `--request` capability tokens into `start planning` output.
Proof: `node --test tests/govkit/start-inputs.test.mjs` exits 0 with all cases passing.
Where: a worker
Profile: cheap-executor: bounded pure extraction and unit tests with a direct command-run proof.

### 5. Update existing pinning tests for stage-filtered `start` output
Realizes: An action is shown only what its stage needs
Write: `tests/govkit/action-intent.test.mjs`, `tests/govkit/follow-up.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/batch3b.test.mjs`
Read: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: eligible
Actions: none
- 5.1 `tests/govkit/action-intent.test.mjs`: update lines 58-59 and 444-454 to assert capability-scoped follow-ups/research with count and fetch command (or pass `--capability` where testing a specific capability).
- 5.2 `tests/govkit/follow-up.test.mjs`: update `openBlock` (lines 26-27) and lines 353-364 to match capability-scoped follow-up listing and the count/fetch line for other capabilities.
- 5.3 `tests/govkit/check-route.test.mjs`: update line 136 for the new `## Research entries` format when empty.
- 5.4 `tests/govkit/open.test.mjs`: reconcile lines 380-382 with the execute stage collapse and `--full` behavior, keeping `plan-review` and `planning` `Items of this plan` guards intact.
- 5.5 `tests/govkit/batch3b.test.mjs`: reconcile lines 48-50 with stage-collapsed `Capabilities` and `--full` behavior.
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs tests/govkit/batch3b.test.mjs` exits 0 with all cases passing.
Where: a worker
Profile: cheap-executor: mechanical test assertion updates with a direct command-run proof.

### 6. Add deterministic `start <action> <stage>` limits to `govkit/bin/lib/text-size.mjs` and `govkit/text-limits.txt`
Realizes: An action is shown only what its stage needs
Write: `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `tests/govkit/text-limits.test.mjs`
Read: `govkit/bin/lib/inputs.mjs`, `govkit/bin/text-limits.mjs`
Mechanical: eligible
Actions: none
- 6.1 `govkit/bin/lib/text-size.mjs`: extend `parseList` regex to accept `start <action> <stage> <bytes>` lines alongside `file` and `card`; build a deterministic in-memory multi-capability fixture (pinned date/session, 3 capabilities, open follow-ups, research entries, items, requirements, plan) and measure `renderInputs(...) + renderCard(...)` in `measure(kitRoot, doc)` for `start planning intent`, `start planning meaning`, `start planning open`, `start plan-review whole`, `start execute whole`, `start delivery-review whole`, and `start completion whole`.
- 6.2 `govkit/text-limits.txt`: record the exact measured `start <action> <stage>` byte limits (and lower any changed existing limits).
- 6.3 `tests/govkit/text-limits.test.mjs`: add tests asserting `parseList` accepts `start` lines, `measure` produces all 7 `start` stage entries deterministically in memory, and `compare(measure(kit), readList(kit))` is clean.
Proof: `node --test tests/govkit/text-limits.test.mjs` exits 0 with all cases passing.
Where: a worker
Profile: cheap-executor: bounded text-size fixture, limit list update, and unit tests with a direct command-run proof.
