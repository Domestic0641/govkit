# Mechanics and code inventory (roadmap item A1d)

Collected by the script `bin/mechanics-inventory.mjs` of change `account-for-mechanics-and-code` at
`cda53e58fce37623a3410b61813d069fc716dd24` (base `main@9c653ade`). The sources are read at that commit. The change folder is
`openspec/changes/account-for-mechanics-and-code/` while the change is active, and `openspec/changes/archive/<date>-account-for-mechanics-and-code/`
after it completes. Its design (D3 to D8) gives the full method. What a reader needs to use the inventory is below.

## Where to look

- **Where did something go?** `homes.md`, by row id. Find the row id in the facts file of its kind.
- **What does A4b adopt?** `../../drafts/mechanics.mapping.md` (the held items) and `helpers.md` (the helper list).
- **What did the owner decide, and why?** `for-owner.md`, then `decisions.md`.

## Files

| File | Written by | Holds |
|---|---|---|
| `README.md`, `units.md`, `units-tests.md` | the script | The base, the counts, this file table, the homes, and every unit the inventory must account for. Never edited |
| `progress.md` | every sitting | One handoff note per sitting: what it read, what it wrote, what it could not establish; and the rewrite coverage |
| `steps.md` | S1 | Rows `M<n>`: each fixed-procedure read or write in a step or a draft item |
| `facts-needed.md` | S1 | Rows `FN<n>`: each fact a step needs |
| `code-behaviours.md` | S2 | Rows `K<n>`: each guard, hook, failure code and rule that the code holds |
| `code-exports.md` | S2 | Rows `X<n>`: each code file and each export, with the `K` and `O` rows that carry it |
| `code-observers.md` | S2 | Rows `O<n>`: each function or command that reads project, Git, OpenSpec or session state |
| `code-parts.md` | S2 | Rows `P<n>`: each part of the Pi extension, and each part of the kit that depends on Paseo |
| `tests.md` | S3 | Rows `T<n>`: each behaviour a test file tests |
| `candidates.md` | S4 | By row id: the candidate homes of each row, before any decision |
| `brief.md` | S4 | Questions `Q<n>`: what the planner had to decide, with the facts for and against each option |
| `opinions.md` | S4 | By `Q<n>`: the sitting's own opinions, kept apart from the facts |
| `helpers.md` | S4, then F1 | Every command and H item, whether today's kit has it, and which facts each observer supplies |
| `for-owner.md` | S4, then F1 | The owner's sheet: drops, gaps for the session design and conflicts, with recommendations and answers |
| `audit.md`, `replay.md` | S5 | Items `A<n>` of the independent audit, and rows `RP<n>` of the replay of a real completion |
| `decisions.md` | the orchestrator, by copying | The planner's judgments `J<n>`, the owner's answers `OA<n>` and the dispositions `AU<n>` of the audit's items, word for word |
| `homes.md` | F1 | By row id: the decided home of each row, its locator and the decision that settled it. Start here for where something went |

## Homes

`homes.md` uses exactly these words. A drop (`drop`, `dropped` or `retired`) stands only on an owner answer,
or on a planner judgment that cites a direction the owner had already given.

| Rows | Home | Meaning |
|---|---|---|
| `M` (steps) | `kit-command` | A command of today's kit does it |
| `M` (steps) | `design-command` | A command the design defines does it, and today's kit does not have it; `helpers.md` lists it as to build |
| `M` (steps) | `fact` | It is the reading of a fact; see its `FN` row |
| `M` (steps) | `h-existing` | An H item of `openspec-kit2/docs/rule-mechanics.md`, or H-A1d-1 |
| `M` (steps) | `h-new` | A new H item, listed in `helpers.md` |
| `M` (steps) | `framework` | The framework's own record mechanics do it: a template, write rules, the record header, a route's writes |
| `M` (steps) | `not-mechanical` | The unit has no fixed-procedure read or write |
| `FN` (facts) | `observer-exists` | Code of today's kit observes it; see the `O` row |
| `FN` (facts) | `observer-h` | Its observer is an H item or a command not built yet |
| `FN` (facts) | `not-a-fact` | It is not a fact, for example the content of a record the step already reads |
| `K` (code behaviours) | `rule` | A rule of the design carries it |
| `K` (code behaviours) | `helper` | A command or H item carries it |
| `K` (code behaviours) | `runtime-guard` | The runtime must enforce it |
| `K` (code behaviours) | `drop` | Not carried into v2; the owner approved it |
| `P`, extension parts | `dropped` | Not carried into v2; the owner approved it |
| `P`, extension parts | `osgk-command` | Moved into an `osgk` command |
| `P`, extension parts | `pi-adapter` | Kept in the Pi adapter, behind the named operation of the session interface |
| `P`, extension parts | `gap-a6b` | Fits no operation of the session interface; returned to the session design |
| `P`, Paseo parts | `retired` | Retired at cutover; the owner approved it |
| `P`, Paseo parts | `paseo-adapter` | Moved into the Paseo adapter, behind the session interface |
| `P`, Paseo parts | `gap-a6b` | Fits no operation of the session interface; returned to the session design |
| `T` (tests) | `covered` | A draft rule or helper covers the behaviour |
| `T` (tests) | `gap` | Nothing in the design covers it: `design` for behaviour v2 keeps, `outside-conversion` for a test of this repository's own tooling |
| `T` (tests) | `retired-with-code` | The code it tests is dropped; the locator names the `K` or `P` row |
| `X` (exports that name no `K` or `O` row) | `no-behaviour` | The export holds no guard, rule or state read |

## Counts at collection

| What | Count |
|---|---|
| Actions | 13 |
| Steps (framework.md and the drafts, joined by action and label) | 63 |
| Steps whose current text is in a draft | 35 |
| Catalogue items and preamble topics in the five drafts | 48 |
| Facts defined (framework.md and the drafts) | 9 |
| Commands defined (framework.md and the drafts) | 26 |
| H items (rule-mechanics.md, and H-A1d-1) | 17 |
| Code files | 62 |
| Code lines | 8724 |
| Exports | 324 |
| Pi hooks (`pi.on`) | 7 |
| Pi registrations | 1 |
| Failure-code strings (`osgk-…`, with cause where written) | 22 |
| Recovery classes named in the extension | 5 |
| `osgk` subcommands (by name, by list, by action handler, and the default updater) | 10 |
| Facts in today's fact catalogue (`facts.yaml`) | 16 |
| Code files that name Paseo | 17 |
| Test files in the suite (`tests/*.test.*`) | 63 |
| Test titles | 590 |
| Support files (`tests/support/`) | 9 |
| Other files under `tests/` | 19 |
| Test files outside `tests/` | 3 |

