# Testing standard

Use for work that adds or changes tests. For test sets, budgets and what runs when, see `govkit standard test-operations`.

**Prove everything once, keep little.** Every behaviour a plan promises is proven at delivery. The proof becomes a permanent test only when all three hold:

1. it protects a requirement, or a format others rely on;
2. a later change could believably break it;
3. nothing cheaper already catches that break.

Anything that depends on how an external tool behaves is proven by a `one-off` live check, never by a permanent test alone.

A bug fix is always shown failing before and passing after. It keeps a test only if the bug could believably return.

**A new test is shown to notice its fault.** When it guards against a fault, the plan names the smallest form of that fault: one file left behind, not two hundred; one lost case, not all of them. Before the task is done, put in exactly that fault, see the test fail, take it out again and record both results.

**A good test** names what it protects, proves one behaviour through the public interface, and fails if that behaviour breaks. Its expected values come from the requirement, never from running the code. It is given its time and data, and cleans up even when it fails. It imports no other test file; shared helpers live in test support. Fake only an outside boundary the project owns (clock, files, network, another service), never the project's own internals. Assert exact text only where a machine reads it.

**Tests are not bent to pass.** Never delete, skip, loosen or special-case a test to get a pass. If a test and the requirement disagree, stop and report both. A test changes only when the approved change calls for it.

**The builder's own tests.** For behaviour beyond the plan that a caller could notice, ask whether a planned or existing test would fail if it broke. If none would, add a suite test when the three conditions hold, and otherwise record a `one-off`. Wiring, plain data and generated code need none.

**Temporary tests** hold behaviour still while code moves. Mark each with a comment, `until: <change name or date>`.

**Removing a test** is right when what it protected is gone, a named test catches the same break, or it belongs to a group the owner approved as not worth keeping (failing condition 1 or 2 above). A test that guards publishing, loss of data or access never goes on that last ground. Never choose deletions by coverage.

**Code and data.** Test in code the decisions the code makes. Check facts about real data (nulls, uniqueness, ranges, freshness) where the data is, not with a fixture.
