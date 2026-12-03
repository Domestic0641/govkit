## Tests

- **Tests that prove it works**:
  - **Digits are kept (claim 1; bug fix).** `tests/test_slug.py::test_digits_kept` asserts `make_slug("Release 2.1 plan") == "release-2-1-plan"`. It is a small, in-process unit test through the public function, with no files, network or fixtures. It fails on the old code, which returns `release-plan`. Task 1.1 commits it before task 2.1 changes the character class, and only a plan correction may change it afterwards.
  - **Collision no longer occurs (the reported symptom).** I add no separate test. `test_digits_kept` already shows that the digit title now gives a slug different from `release-plan`. A second test for the same behaviour would not catch any regression the first misses.
  - **Titles without digits are unchanged (claim 2).** I add no new test. The existing `tests/test_slug.py::test_letters_only` guards it, and it is cheap and already in place. It is the check that would fail if the fix changed letters-only slugs.
  - **Not tested.** The "existing slugs are not rewritten" impact needs no test. The change adds no migration code, so there is no behaviour to prove.
  - **Cost.** One small test adds a few milliseconds to a roughly 20 s run. Nothing else is added.
- **Large tests**: none. A unit test proves the claim, so no network, real service or whole-system test is needed.
- **For the owner's decision**: none. The change adds no long test and needs no change to a limit, budget or lane. It moves no test between lanes, deletes no quarantined test, and does not set the project's level. The testing guide states no level, so the project stays at Start.

Broad runs: the plan names no shared assumption, so the executor runs only `tests/test_slug.py`. The full `pytest` run happens once at delivery, because the change touches one module and the suite is cheap.
