# api-design

Use resource-oriented routes, consistent status codes, validated DTOs, pagination and stable error contracts. Enforce authorization per resource. Document breaking changes.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Define resource contracts, validation, status codes, authorization, pagination and compatible evolution.

## Examples
Avoid:
```text
200 OK { error: 'not found' }
```
Prefer:
```text
404 Not Found with a documented error code and safe message
```
Illustrative excerpts; adapt to the project.

## Review checklist
- [ ] Check contract tests, ownership, idempotency and compatibility.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
