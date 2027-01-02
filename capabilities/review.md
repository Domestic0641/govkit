# review

## Requirements

### Requirement: Fresh delivery review checks actual diff and tests (R1)
Every non-trivial change is reviewed by a fresh reviewer who reads the real `git diff` and recorded verification proofs against Intent and Plan, not the author's summary, distinguishing mandatory one-time Change Proofs from selective permanent Suite Tests, and who answers for the shape of restructured code module by module.

#### Scenario: Fresh reviewer inspects diff and check output
- WHEN a change reaches delivery review
- THEN a fresh reviewer on the tier's reviewer slot inspects the branch diff against the default branch and the passing project check; where the Intent agreed a target shape, the review says for each of its modules whether each code-design rule that only a person can judge is met, with the place in the code that comes closest to breaking it, a review that leaves one out is refused, and a rule not met is fixed or left only with the owner's yes, shown at acceptance, except that a fault older than the change and outside what the Intent set out to restructure is a note, stops nothing and is offered as a follow-up; on a check of fixes, modules untouched since the last standing review whose rules were met keep their earlier answers while every touched module and every module whose last answer was not met (and not left by the owner) is answered again

#### Scenario: Extra files touched during execution are reviewed
- WHEN execution touched safe adjacent files beyond the initial task list
- THEN delivery review evaluates whether those edits stay within approved Intent

#### Scenario: Every planned verification item has recorded proof without bloating the suite
- WHEN a plan lists verification behaviours tagged as permanent `suite` tests or disposable `one-off`, `inspect`, or `owner` Change Proofs
- THEN delivery stops mechanically if any planned behaviour lacks a recorded proof in task evidence, permanent suite tests are added only for enduring contracts with credible regression risk, and outcomes depending on external-tool runtime behaviour require a real `one-off` live check and cannot be rated low openness

#### Scenario: The choice of proof is checked both ways
- WHEN delivery review reads the planned proofs
- THEN it raises permanent tests that should have been one-time proofs, and lasting behaviour with a believable risk of breaking that was left with only a one-time proof

#### Scenario: Temporary tests are removed
- WHEN a plan adds temporary tests to hold behaviour still while code moves
- THEN each is marked with the change or date that ends it, and delivery stops when one is past that point

(plan `owner-asks-that-matter`)

### Requirement: Plan review runs only when design risk warrants it (R2)
Every plan gets a separate plan review unless risk, openness and reach are all low and no protected surface is touched, and the review reads design and risks rather than file-level guesses.

#### Scenario: Plan review skipped on low unprotected work
- WHEN a plan is put forward for the owner's approval
- THEN it goes to an independent plan review first when any rating is middle or high or a protected surface is touched, and goes on without one only when all three are low and nothing protected is touched; a plan already approved without a review it now needs gets one before any later step, and its delivery review then reads all the work built

#### Scenario: Plan review focuses on design and risks
- WHEN a plan review runs
- THEN it checks alignment with Intent, architectural soundness, and key risks without demanding exact line numbers or exhaustive file allowlists, and says for each requirement the plan touches whether it stays true

(plan `findings-that-matter`)

### Requirement: Findings settle locally without cascading re-reviews (R3)
Findings of a plan review or a delivery review that matter in use are fixed where raised and checked by the reviewer who raised them, at most twice before the owner decides; small corrections do not start full plan or delivery reviews again.

#### Scenario: Local fix after delivery finding
- WHEN delivery review raises code findings across one or more tasks
- THEN `advance` sends all of them in one round to one worker (reopening the worker of the most affected task when its session and model fit, or starting one fresh, and splitting only when tasks need a different kind of worker such as agent instructions vs code) with permission to write the files of every task involved, re-runs the proofs of every task touched, files the returned rework evidence on `advance`, and re-checks delivery without re-running plan review or re-validating unaffected tasks; each fix is recorded with the other places searched for the same fault, and before the review the delivery check shows that the test named for it passes with the correction and fails with only the correction taken out, or for a correction in test code runs its test to show it passes, or shows the reviewer why it needs no test

#### Scenario: A finding blocks only when it names its harm
- WHEN a plan review or a delivery review is returned
- THEN its findings are "none" or finding lines, and each blocking one names its reason, what to do instead, and what goes wrong because of it in ordinary use for the product, its data or a protection, or the record is refused; the reasons of a plan review are: not what the owner agreed to, breaks a requirement, harm that is hard to undo, a seriously flawed design; those of a delivery review are: not what was agreed, breaks a requirement, a wrong result, a proof that does not show its claim, a design rule not met; a fault in test code blocks only when a real fault could pass the normal check or that check fails for no reason; a check whose job is to stop something is a protection, and letting that thing through always blocks; a loss that cannot be undone blocks even when it is rare; any other finding is a case to test or a note, stops nothing and is shown to the owner

#### Scenario: Corrections are checked by the reviewer who raised them
- WHEN the blocking findings of a plan review or a delivery review are settled, in the plan, in code or in records
- THEN the reviewer who raised them is reopened to check the fixes, what changed since the earlier review, and by reading only whether the very fault named was left in the other places named, and searches no other code again (except for `## Shape` modules that must be answered again); a test found missing there for code that did not change since the earlier review is a note, not a blocking finding; a fresh reviewer, given only the fixes, does so if that session cannot be reopened; a full review follows only if the Intent or the agreed design changed; and the owner's next stop shows each blocking finding that was made smaller or turned down, with the reason

#### Scenario: A blocking finding is left after the check
- WHEN that check has a blocking finding, whether or not it was corrected before filing
- THEN the planner may have it fixed and checked once more without asking, but the work stops and no other review starts until the owner has said how to go on when something the owner agreed to is missed, harm cannot be undone, it is the same kind of fault as before, or the second check still has one; when it is the same kind of fault as before, the planner first offers to change the design or take the part out; a finding the owner accepts as a known limit is shown at acceptance, blocks nothing and starts no other review

(plan `owner-asks-that-matter`)

### Requirement: Subtract before cutting a release (R4)
Before every minor release, the maintainer reviews the largest modules and most-tripped refusals to delete unnecessary complexity.

#### Scenario: Pre-release subtraction pass
- WHEN preparing a minor release of govkit
- THEN the top three largest modules/capabilities and top three most-tripped refusals are reviewed with the owner for removal or simplification

(plan `phase-b-reset`)

### Requirement: New code earns its place (R5)
Every addition is shown to be needed, not duplicative, and in proportion to the function it adds.

#### Scenario: New surface is justified before it is built
- WHEN a plan adds a module, command, setting or dependency, or saves a result in one step for use in another
- THEN it names the outcome that needs it, the existing code searched, and why extending or simplifying that code would not do, and for a saved result why the work cannot run once instead; the plan check refuses a new code file without this, delivery stops on a new dependency the plan does not name, and review checks the claim against the code

#### Scenario: Growth is shown beside what it buys
- WHEN the owner is asked to approve a plan or accept a delivery
- THEN the ask shows expected or actual growth of code and tests and what was removed, with no fixed quota and without blocking on the total; where the Intent agreed a target shape, the plan gives each of its modules an expected length, and a module that ends more than 10% and more than 50 lines over it stops acceptance until the owner accepts that length in their own words

(plan `findings-that-matter`)

### Requirement: Exact structure rules stop, judgements are shown (R6)
Each project's exact structure rules run in its own delivery check, in any language, over every file the project ships, using one list of pure modules shared with the delivery review, and matters of judgement go to the reviewer, so that structure does not rely on agents remembering prose.

#### Scenario: A new break of an exact rule stops delivery
- WHEN a change adds a forbidden dependency, import cycle (including across top-level roots, through a package's `__init__.py`, or through an existing cycle's import), banned pattern or over-complex function that the project's rules cover, or marks a module as newly pure while it still reaches forbidden I/O
- THEN the delivery check fails and says how to fix it; and for restructured code with pure modules, the check enforces and reports that single list and the delivery review receives that reported list, answers for each module on it that the change touches, and flags missing or mismatched coverage

#### Scenario: Judgements inform the review
- WHEN a project's tools report duplicate code, unused code, an oversized file or a moved old break in files the change touches
- THEN the reviewer sees it and decides, and delivery stops only if the project chose to make that limit stop

#### Scenario: Existing breaks only go down
- WHEN a project switches on a rule its code already breaks
- THEN existing breaks on the default branch do not block unrelated work, a break not on the default branch stops delivery even if another break of the same rule in the same file was fixed or candidate settings try to change the comparison ref, an unchanged old break in a named function with an identical body may move to another file and is shown to the reviewer, and any added exception, silenced warning or loosened rule stops delivery until its reason is recorded, and is shown at review and acceptance

(plan `smoother-records`)

### Requirement: Tests are not bent to pass (R7)
A passing check means the behaviour is right, not that the test was changed to agree with the code, and what an earlier task of a change proved is still proved when the change is delivered, unless the owner agreed that it need not be.

#### Scenario: A test and the requirement disagree
- WHEN a worker finds that a test can pass only by being deleted, skipped, loosened or special-cased
- THEN it stops and reports the conflict, and the test changes only when the approved change calls for it

#### Scenario: Loosened tests are reviewed
- WHEN a change removes, skips or loosens a test, or drops one that an earlier task of the same change added
- THEN delivery stops until each removed or dropped test names the test that replaced it, which must be there, or says why what it protected is gone, or belongs to a group that the owner approved as not worth keeping, having seen what it checks, which condition for a permanent test it fails and what would go unnoticed; a test that guards publishing, loss of data or access never goes on that last ground; every other loosening has its reason; and the reviewer is shown each answer and confirms it

#### Scenario: A moved test is compared, not taken on trust
- WHEN a change moves tests from a file that is then gone to new files
- THEN what is unchanged needs no reason and brings its old skips and silencing comments with it, while each test or assertion that is lost or changed on the way is named as loosened, even when others were added

#### Scenario: A skip says when it ends or why it never does
- WHEN a change adds a skipped test
- THEN delivery stops unless the skip is marked with the change or date that ends it, or as permanent with its reason, and stops when a skip is past its end; the reviewer is shown every added permanent skip with its reason

#### Scenario: A new test is shown to notice its fault
- WHEN a plan adds a test that guards against a fault
- THEN the plan names the smallest form of that fault the test must notice, and the task that builds it shows the test failing on that form before it is done

(plan `suites-stay-fast`)

### Requirement: The everyday test run stays fast (R8)
The everyday run holds only in-memory tests that each protect something named; slower proofs run when their feature changes or before a release; and no set stays over its time budget without the owner's yes.

#### Scenario: A slow kind of test is kept out
- WHEN an everyday test starts a process, uses the network or sleeps
- THEN the check fails until it is rewritten, moved to the feature set or removed

#### Scenario: The run goes over its budget
- WHEN the everyday run or a feature set takes longer than the project's time budget for it, and does so again when it is run once more by itself
- THEN the owner is shown the overrun and the slowest tests, and acceptance waits until the set is trimmed or the owner accepts that time in their own words; the run itself does not fail on time alone unless it hangs; and when a cleanup leaves a set under half of its budget, the owner is offered a lower one

#### Scenario: Slower tests run where they matter
- WHEN a change touches a folder the project has matched to a feature set
- THEN that set runs and changes elsewhere do not wait for it, while a change to shared or unlisted code, or a release, runs every feature set

(plan `suites-stay-fast`)

### Requirement: Cleanup is offered before bloat builds up (R9)
Removal is regular work with a trigger, not something the owner has to remember; it comes before code is reshaped, and the tests of reshaped code are part of the work.

#### Scenario: The cleanup trigger is reached
- WHEN the project's set number of accepted changes or amount of growth has passed since the last cleanup
- THEN the kit offers one cleanup change naming its likely targets, and other work is not blocked

#### Scenario: A requirement or feature is removed
- WHEN a change removes a requirement or feature, or a refactor is about to agree which modules it ends with
- THEN the plan of a removal names the code and tests that go with it, and they are removed in the same change; the Intent of a refactor is refused until it records what was searched for unused code, what was found with its evidence and what is proposed for removal, which the owner decides before the shape, and until it says for each test set or file that covers the code whether it is dealt with first, with the code or left with a reason, and the time limit of the whole set; its plan names each test that goes and what covers it afterwards or why nothing has to; delivery stops while a test that was to go is still there, and shows the set's time beside its limit

(plan `suites-stay-fast`)

### Requirement: Plan review is in proportion to what is left to settle (R10)
After one full review of the agreed design, only blocking findings lead to another check, and that check happens at most twice before the owner decides.

#### Scenario: Nothing blocks
- WHEN a plan review has no blocking finding
- THEN the review is finished, later edits outside the Intent start no new one, the plan is refused until it names, for each case the reviewer asked to test, the planned test that covers it or why none does, and the owner's next stop lists those answers and the parts changed since the last full review

#### Scenario: The agreed design changes
- WHEN the Intent changes after its review was finished, or the owner agrees a changed Intent, or the reviewed base commit is unreadable
- THEN the plan gets one full review again; an edit of the Intent that only fixes a blocking finding gets the check instead (when the reviewed base commit is readable)

#### Scenario: A review is filed as the reviewer wrote it
- WHEN a plan review is filed that the planner did itself, or whose finding lines were changed other than by settling them
- THEN it is refused

(plan `owner-asks-that-matter`)
