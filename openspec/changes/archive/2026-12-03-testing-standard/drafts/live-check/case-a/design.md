# Design · fix-slug-digits

## Context

`notes/slug.py` builds a slug with `re.sub(r"[^a-z]+", "-", title.lower()).strip("-")`. The character class leaves out digits. The project's tests live in `tests/`, run with `pytest`, and take about 20 seconds. Its testing guide (`docs/testing.md`) states no level.

## Decision

Change the character class to `[^a-z0-9]+`.

## Claims

1. A title with digits keeps them in its slug: "Release 2.1 plan" gives `release-2-1-plan`.
2. Titles without digits give the same slug as before.

## Risks

Low. The second claim is already guarded by `tests/test_slug.py::test_letters_only`.
