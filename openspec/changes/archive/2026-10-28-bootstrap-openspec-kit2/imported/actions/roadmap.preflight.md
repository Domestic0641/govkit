---
id: roadmap.preflight
title: "Prepare the roadmap review"
workflow: roadmap-develop
status: new
owner: []
routes:
  - id: review.here
    to: roadmap.review
    context: same
  - id: review.fresh
    to: roadmap.review
    context: fresh
---
# Prepare the roadmap review

## Purpose
In the authoring session, decide once how the roadmap is reviewed: coverage, rigor, here or fresh.

## Invoked when
The roadmap has just been written or corrected.

## Input
The roadmap commit.

## On invocation
Runs in the authoring session.

## Facts
- The roadmap at its commit, the earlier review record, and link checks.

## Rules
- `rule.review-method`, `rule.review-placement`.

## Procedure
1. Judge coverage and rigor, with reasons; apply the chart (new is always fresh).
2. Record the Preflight and commit it.

## Dispositions
- **review.here**: the chart says same session → `roadmap.review`, same session. Payload: round, coverage, rigor, commit.
- **review.fresh**: the chart says fresh → `roadmap.review`, new session on the reviewer profile. Payload: same.

## Spec
### Requirement: Coverage, rigor and placement are decided here, once
A new roadmap SHALL be reviewed fresh; a bounded revision at Verification or Focused rigor may be reviewed in context; the review may raise rigor, not lower it.

## Open questions
- None yet.
