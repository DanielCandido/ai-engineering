---
name: clean-code
description: Apply clean code when relevant to engineering tasks.
---
# clean-code

Use intention-revealing names, cohesive functions and explicit control flow. Remove duplication only when it represents the same concept. Prefer simple code over speculative abstractions. Preserve behavior and test edge cases.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Use descriptive names, explicit control flow, cohesive functions and early returns. Extract only meaningful responsibilities; preserve behavior.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
const d = u.filter(x => x.a);
```
Prefer:
```text
const activeUsers = users.filter(user => user.isActive);
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Inspect naming, side effects, duplication and error paths; run regression tests.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
