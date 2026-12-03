# Tasks · skip-blank-rows

## Tests

- **Claim tests:** `tests/test_csv_import.py::test_blank_rows_skipped` (small, task 1.1): a file with a blank row in the middle imports every other row.
- **Unit tests:** the executor's, written with the code.
- **Owner decisions:** None: no large test, and no limit or budget changes.

## 1. Skip blank rows

- [ ] 1.1 Add `test_blank_rows_skipped` and show it failing on the current code. Proof: the test fails with the current error at the blank row.
- [ ] 1.2 Skip blank rows in `import_contacts()`, count them and add the count to the summary line. Proof: `pytest tests/test_csv_import.py` passes.
