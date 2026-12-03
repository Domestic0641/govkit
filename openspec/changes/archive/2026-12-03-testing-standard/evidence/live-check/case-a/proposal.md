# Proposal · fix-slug-digits

## Why

`make_slug()` in `notes/slug.py` drops digits, so the note titled "Release 2.1 plan" gets the slug `release-plan`, which collides with the note "Release plan". Users have reported overwritten notes.

## What changes

`make_slug()` keeps ASCII digits. Nothing else in the slug rules changes.

## Impact

`notes/slug.py` only. Existing slugs are not rewritten; only new notes get the corrected slug.
