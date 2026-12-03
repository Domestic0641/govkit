# Tasks · skip-blank-rows

## Tests

- **Tests that prove it works**: the import skips a blank row in the middle of a file and imports every other row: `tests/test_csv_import.py::test_blank_rows_skipped`, small, task 1.1, before the code in task 1.2.
- **Large tests**: none.
- **For the owner's decision**: none.

## 1. Skip blank rows

- [ ] 1.1 Add `test_blank_rows_skipped` and show it failing on the current code. Proof: the test fails with the current error at the blank row.
- [ ] 1.2 Skip blank rows in `import_contacts()`, count them and add the count to the summary line. Proof: `pytest tests/test_csv_import.py` passes.
