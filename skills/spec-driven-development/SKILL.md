---
name: spec-driven-development
description: Apply spec driven development when relevant to engineering tasks.
---
# spec-driven-development

Define problem, scope, non-goals, acceptance criteria and constraints. Produce technical plan and dependency-ordered tasks. Validate implementation against specification; record approved deviations.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Practical guidance
Define scope, non-goals, constraints, acceptance criteria and edge cases before implementation. Trace tasks and tests to requirements.

## Examples
Avoid:
```text
Build a better dashboard.
```
Prefer:
```text
Given an authorized user, filtering by date returns only records in the selected interval.
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Verify testability, dependencies and traceability.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
