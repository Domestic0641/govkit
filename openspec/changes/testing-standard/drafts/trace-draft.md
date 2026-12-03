# Trace tables (planner's draft, after the meaning correction)

Generated from the trial apply's sentence split of the new rule (`node .openspec-kit/bin/trace.mjs split --now verification.testing-standard`). Each "Before" is exact text in the named file.

## R1 · `.openspec-kit/trace/table/rules.md`, the sections of the two rules

Before:
> ## verification.proportionate-tests
>
> Unchanged but for words put back from before M1 (the `restored` rows) and four paragraphs added by change `carry-v1-changes` (item K1; "New text"), and `pasted` as at the base: planning and judging tests is the ordinary work of the steps that cite it.
>
> | Sentences | Placement | What holds it now, and why | Trace |
> |---|---|---|---|
> | 1.1–2.2 | rule · kept |  |  |
> | 3.1 | rule · restored | Words put back from before M1: "no universal tier, and no change to every group of tests". | finding R2-21 of the independent reading (session 2) |
> | 3.2–6.2 | rule · kept |  |  |
>
> | New text | Why | Source |
> |---|---|---|
> | "Each test proves a named claim that no other test already proves, at the cheapest level that proves it faithfully. … A costlier level needs a stated reason." | Carried from the original kit's test guidance so that every session that writes or judges a test applies it. The original's last sentence, the review-threshold reason as the only per-test record, is not carried (design D10) | change `carry-v1-changes` design D4 statement 1 and D10; change ledger R472a, R472b (`conversion/change/ledger.md`) |
> | "Read the project's testing guidance for its sizes and per-test criteria. … Apply the criteria to every test you add or change." | The per-test criteria become a kit duty; the project declares the terms and the sessions apply them. The review threshold and its recorded reason are not carried (design D10). The cards apply it at `plan-faithful`, `do-here` and `review-delivery` | change `carry-v1-changes` design D4 statement 2; change ledger R475c, execute ledger R476c |
> | "Each test removes every temporary folder, worktree or process it creates, including when it fails. … A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. … Such a guard proves only the entries it checks. … Do not rely on a file-level cleanup hook whose timing the runner does not guarantee." | The cleanup duty of the original kit's fixtures guidance, shortened by cutting only | change `carry-v1-changes` design D4 statement 3; execute ledger R491 |
> | "A change keeps only the large test its plan names with the line `Allowed large test: <path>` in its tasks; add no other." | The original kit deleted an unplanned large test at completion; v2 deletes nothing, so the rule is stated at writing and execution and an unplanned large test is a finding (the owner's decision of 2026-11-26) | change `carry-v1-changes` design D3 and D4 statement 4; change ledger R476a, R476c, execute ledger R477a |

After:
> ## verification.proportionate-tests
>
> Merged into `verification.testing-standard` by change `testing-standard` (design decision 1): both rules reached the same steps. Its base sentences are kept there; the paragraphs change `carry-v1-changes` added are listed under that rule's "New text", rewritten or kept.
>
> | Sentences | Placement | What holds it now, and why | Trace |
> |---|---|---|---|
> | 1.1–2.2 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraphs "Tests earn their cost" and "Text assertions" | change `testing-standard` design decision 1 |
> | 3.1 | rule (verification.testing-standard) · restored | The rule `verification.testing-standard`, paragraph "Cheap checks stay light", with the words put back from before M1: "no universal tier, and no change to every group of tests". | finding R2-21 of the independent reading (session 2); change `testing-standard` design decision 1 |
> | 3.2–3.3 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraph "Cheap checks stay light" | change `testing-standard` design decision 1 |
> | 4.1–4.2 | rule (verification.testing-standard) · shortened | The rule `verification.testing-standard`, paragraph "The testing guide": the same consultation, now after the sentence on reading the guide, and the update condition widened to the level and the declared sizes, lanes, budgets and limits, so that it agrees with change.write's `plan-documentation` | change `testing-standard` design decisions 1 and 6 |
> | 5.1–6.2 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraphs "Broad runs" and "Fixtures and harnesses" | change `testing-standard` design decision 1 |
>
> ## verification.testing-standard
>
> New, `pasted`: the rule `verification.proportionate-tests` merged with the testing standard by change `testing-standard` (design decisions 1 and 9). The base sentences it keeps have their rows under `verification.proportionate-tests`. It replaces the test-suite contract that `docs/testing.md` held, and carries the original kit's `standards/testing-and-evidence.md` section "Declare a test-suite contract" (tag `v1-final`); what a project declares is the testing-guide template's, `templates/project/testing-guide.md`.
>
> | New text | Why | Source |
> |---|---|---|
> | "The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. … Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level." | The decisions only the owner makes; a large test leaves them, judged by planning and review against the criteria in "Large tests" (owner, 2026-12-03, reversing change `carry-v1-changes` design D3) | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. … It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout." | Folds in the paragraph "The named claim" of `verification.proportionate-tests` (change `carry-v1-changes` design D4 statement 1), with the outside interface and the small default | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A large test crosses into the network, real services or a whole system. … It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. … The plan names each large test, and a change adds no other." | Replaces the paragraph "Large tests" of `verification.proportionate-tests`: a large test is judged against criteria, not approved by the owner; the boundary that a change adds no large test its plan does not name stays here, its one shared home | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "There is one kind of test, written at two moments. … The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. … The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. … For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? … If one would, it adds nothing; if none would, it adds a test. … A test that runs the code but would not fail if it broke does not count. … Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. … New behaviour the executor leaves untested is listed with the reason. … A bug fix is proven by a test that fails on the old code." | One kind of test, written at two moments: the plan names the tests that prove the change; the executor tests each new behaviour no test would catch if it broke, and lists any left untested; a fix proven by a test failing on the old code (owner, 2026-12-03, option C, change ledger entries 18 and 19) | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A timeout catches a hang; a slow test or run is reported, never failed. … A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes." | Timeouts catch hangs only; flaky tests are fixed or quarantined | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. … Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. … Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition." | Kept from `verification.proportionate-tests`, with the paragraph "The project's criteria" folded in as its first sentence (change `carry-v1-changes` design D4 statement 2) and its update condition widened to the level and the declarations, so that it agrees with change.write's `plan-documentation` | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "Each test removes every temporary folder, worktree or process it creates, including when it fails. … A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. … Such a guard proves only the entries it checks. … Do not rely on a file-level cleanup hook whose timing the runner does not guarantee." | The cleanup duty of the original kit's fixtures guidance, shortened by cutting only; kept from `verification.proportionate-tests` | change `carry-v1-changes` design D4 statement 3; execute ledger R491 |
> | "Every paragraph above applies at every level. … A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. … The project keeps a time target for its everyday run. … A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed." | The level every project with tests starts at: every paragraph before it applies at every level; its reason, the time target and how a project moves up | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. … By then each change runs the suite several times, and on a shared host each run slows the others. … Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. … Limits only go down, and tests moved between lanes meet every limit of their new lane. … Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. … Lane time is watched as a trend." | The level Growing: its entry condition, reason and judgment | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. … At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. … A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. … Lane times are judged only on the project's named reference machine. … A test check that tightens states its effect and gives changes already under way a grace period." | The level Large: its entry condition, reason and judgment | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing." | What the standard leaves out, so that no session adds it | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |

## A2 · `.openspec-kit/trace/table/actions.md`, `do-here`

Before:
> | `do-here`: "Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`." | The executor and a fresh worker receive the whole rule (all four statements) on demand, as `execute.worker` already does for `evidence.experiments`: `change.execute` and `execute.worker` do not cite the rule, so its text is not in their cards. Replaces the delivered summary line (Change Review round 1, RF1; the owner's option A) | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491 |

After:
> | `do-here`: "Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in the task's evidence entry. Quarantine a flaky test by skipping it and adding a follow-up that names it; a flaky planned test, or a test that is a task's proof, blocks the task." | The executor receives the whole rule on demand; the plan's Tests section names each large test, a planned test stays as its task committed it, new behaviour gets a test or is listed as untested, and a flaky test is quarantined, the steps only an executor takes | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## A3 · `.openspec-kit/trace/table/actions.md`, `do-task`

Before:
> | `do-task`: "Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`." | The same line as `change.execute`'s `do-here`, so a fresh worker receives the whole rule when it writes a test; it is placed in the "Carry it out" item (Change Review round 1, RF1; the owner's option A) | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491 |

After:
> | `do-task`: "Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in your return. Quarantine a flaky test by skipping it and naming it in your return as a follow-up; a flaky planned test, or a test that is a task's proof, blocks the task." | The same line as `change.execute`'s `do-here`; a worker names a follow-up in its return, as rule `follow-ups` says | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## A4 · `.openspec-kit/trace/table/actions.md`, `plan-faithful`, item (k)

Before:
> | `plan-faithful`: "Apply the project's per-test criteria to every test the plan adds or changes." | The per-test criteria become a kit duty; a plan is judged against the project's own terms. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; change ledger R475c, review ledger R796a |
> | `plan-faithful`: "A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`." | An unplanned large test is a planning defect; the line is in the plan's tasks because the proposal and design are frozen once `change.write` starts. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; change ledger R476c |

After:
> | `plan-faithful`: "Apply the project's testing guide to every test the plan adds or changes, and check the plan's Tests section against the design's claims and rule `verification.testing-standard` at the project's level." | The per-test criteria become a kit duty; a plan is judged against the project's own terms and level. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; change ledger R475c, review ledger R796a; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |
> | `plan-faithful`: "Each of these is a finding, corrected through `change.write`: a promise of the design with neither a test nor a reason; a planned test whose task does not come before the task that changes the code it proves; a large test the section does not name, or names without why no smaller test proves its claim. A decision the section asks of the owner that the approved design does not hold is an open line reaching the meaning." | Only plan review checks the Tests section; an unplanned large test is a planning defect, judged against the criteria in place of the owner's approval; an owner decision the approved design does not hold reaches the meaning, since review.planning asks the owner nothing | change `carry-v1-changes` design D3; change ledger R476c; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## A5 · `.openspec-kit/trace/table/actions.md`, `review-delivery`, item (k)

Before:
> | `review-delivery`: "A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`." | An unplanned large test in a delivery is an execution defect; v2 reports it and deletes nothing. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; execute ledger R477a |

After:
> | `review-delivery`: "Each of these is a finding, and `review.dispose` routes it to `change.execute`: a large test the delivery adds that the plan's Tests section does not name; a planned test changed after the task that committed it with no plan correction; new behaviour no test would catch if it broke, unless the delivery lists it with a sound reason." | An unplanned large test, an unplanned edit of a planned test, or new behaviour left untested without a listed reason in a delivery is an execution defect; the kit reports it and deletes nothing | change `carry-v1-changes` design D3; execute ledger R477a; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |
> | `review-delivery`: "From the level Growing, also record the changed lines no test runs, or that the project does not yet measure them, as a signal and not a finding by itself; and the cost review of each test the delivery added, or that a run reported as slow, over the threshold the project's testing guide sets: what the test costs and why no cheaper test proves its claim." | Only delivery review does these; the changed lines are a signal, never a gate or a coverage target | change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## A6 · `.openspec-kit/trace/table/actions.md`, `review-delivery`, the project's criteria

Before:
> | `review-delivery`: "Apply the project's per-test criteria to every added or changed test." | The delivery review applies the project's criteria; the Kit measures nothing. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; execute ledger R476c, review ledger R795a |

After:
> | `review-delivery`: "Apply the project's testing guide to every added or changed test." | The delivery review applies the project's criteria; the Kit measures nothing. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; execute ledger R476c, review ledger R795a; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## A7 · `.openspec-kit/trace/table/actions.md`, `ready-to-archive`, Blocked if

Before:
> | `ready-to-archive`, Blocked if | A condition is added: an added large test that the plan's tasks do not name with `Allowed large test: <path>` | The blocked route takes it to `review.dispose`, which routes it to correction. Adapted by owner decision of 2026-11-26 (a review miss is caught before the archive; v1 deleted the test) | change `carry-v1-changes` design D3; complete ledger R335 |

After:
> | `ready-to-archive`, Blocked if | A condition is added: an added large test that the plan's Tests section does not name | The blocked route takes it to `review.dispose`, which routes it to correction. Adapted by owner decision of 2026-11-26 (a review miss is caught before the archive; v1 deleted the test); the plan names a large test in its Tests section, which no owner approves (change `testing-standard`). Mark: change.complete (after cutover): refuse an added large test the plan's Tests section does not name | change `carry-v1-changes` design D3; complete ledger R335; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## A8 · `.openspec-kit/trace/table/actions.md`, `ready-to-archive`, the list of added tests

Before:
> | `ready-to-archive`: "List the tests the delivery added with `git diff --name-only --diff-filter=A $(git merge-base <default branch> <delivery commit>) <delivery commit>`, and read the plan's `Allowed large test: <path>` lines in its tasks; judge which added tests are large against the project's declared sizes." | The observation that lets the step find an unplanned large test before anything is archived; no helper is added | change `carry-v1-changes` design D3; complete ledger R335 |

After:
> | `ready-to-archive`: "List the tests the delivery added with `git diff --name-only --diff-filter=A $(git merge-base <default branch> <delivery commit>) <delivery commit>`, and read the large tests the plan's Tests section names; judge which added tests are large against the project's declared sizes." | The observation that lets the step find an unplanned large test before anything is archived; no helper is added | change `carry-v1-changes` design D3; complete ledger R335; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## A9 · `.openspec-kit/trace/table/actions.md`, change.write, Structural changes

Before:
> | `write-plan`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command, before an experiment is planned | design D3 |

After:
> | `write-plan`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command, before an experiment is planned | design D3 |
> | `write-plan`, Ref | `verification.proportionate-tests` leaves | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |
> | `write-plan`, Ref | `verification.testing-standard` is added | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |

## A10 · `.openspec-kit/trace/table/actions.md`, review.planning, Structural changes

Before:
> | `plan-faithful`, Ref | `work.task-size` is added | Split in group G1 from `work.delegation`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |

After:
> | `plan-faithful`, Ref | `work.task-size` is added | Split in group G1 from `work.delegation`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
> | `done-items-reached`, Ref | `verification.proportionate-tests` leaves | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |
> | `done-items-reached`, Ref | `verification.testing-standard` is added | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |

## A11 · `.openspec-kit/trace/table/actions.md`, review.delivery, Structural changes

Before:
> | `read-delivery`, Ref | `git-changes` is added | The step gives the call that observes the fetched fact `git.changes`, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |

After:
> | `read-delivery`, Ref | `git-changes` is added | The step gives the call that observes the fetched fact `git.changes`, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |
> | `review-delivery`, Ref | `verification.proportionate-tests` leaves | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |
> | `review-delivery`, Ref | `verification.testing-standard` is added | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |

## A12 · `.openspec-kit/trace/table/actions.md`, `write-plan` and `plan-documentation`, New text

Before:
> | `write-plan`: "The route's commit removes trailing spaces and tabs and extra blank lines at the end of the change's Markdown files it includes, changes nothing else, and reports each corrected file with its line count." | The plan is written with no whitespace round at completion | change `cutover-proof` (C7a), design D9 |

After:
> | `write-plan`: "The route's commit removes trailing spaces and tabs and extra blank lines at the end of the change's Markdown files it includes, changes nothing else, and reports each corrected file with its line count." | The plan is written with no whitespace round at completion | change `cutover-proof` (C7a), design D9 |
> | `write-plan`: "Write tasks.md's `## Tests` section as `.openspec-kit/templates/change/tasks.md` gives it, applying rule `verification.testing-standard` at the project's level. A decision it asks of the owner that the approved design does not hold leaves through the meaning check." | Only plan writing writes the Tests section; its shape is the plan template's; an owner decision the design does not hold leaves through the meaning check, as `write-plan` says of anything that undermines the meaning | change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |
> | `plan-documentation`: "When the plan sets the project's level or changes what its testing guide declares, draft the guide in the form of `.openspec-kit/templates/project/testing-guide.md`." | The step that drafts documents drafts the project's testing guide; its shape is the testing-guide template's | change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## K1 · `.openspec-kit/docs/domain-packs.md`, the verification rules

Before:
> (`verification.by-risk`, `verification.proportionate-tests`, `build.coding`)

After:
> (`verification.by-risk`, `verification.testing-standard`, `build.coding`)
