---
name: code-review
description: Apply code review when relevant to engineering tasks.
---
# code-review

Read requirements and diff; inspect authorization, data integrity, error paths, compatibility and tests. Rank findings by impact with file/line and remediation. Separate blocking defects from suggestions. Do not approve untested claims.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Inspect diff and surrounding contracts. Prioritize correctness, security and regressions; report severity, location, impact and fix.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
Looks good, tests probably pass.
```
Prefer:
```text
High: missing ownership check permits cross-account access; add authorization and regression test.
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Separate blockers from suggestions; record actual evidence.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
