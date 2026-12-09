---
name: debugging
description: Apply debugging when relevant to engineering tasks.
---
# debugging

Reproduce, collect sanitized logs, narrow hypotheses, inspect recent changes, identify root cause, implement minimal fix, add regression test and verify. Do not mask failures or log secrets.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Reproduce, gather sanitized evidence, narrow hypotheses, isolate root cause, apply smallest fix and verify.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
Change unrelated settings until it works.
```
Prefer:
```text
Reproduce with a failing test; isolate the failing boundary; change one cause; rerun.
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Record reproduction, root cause, fix and uncertainty.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
