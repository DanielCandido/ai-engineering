---
name: testing
description: Apply testing when relevant to engineering tasks.
---
# testing

Derive tests from acceptance criteria. Cover success, boundaries, invalid inputs, authorization and failure recovery. Prefer deterministic fixtures; isolate external dependencies. Run relevant unit, integration and end-to-end tests; report exact commands and results.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Select unit, integration, contract and end-to-end tests by risk. Use deterministic fixtures and observable assertions.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
expect(result).toBeDefined();
```
Prefer:
```text
expect(result.status).toBe(403);
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Cover success, invalid input, authorization, boundaries and regressions. Mark unexecuted tests.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
