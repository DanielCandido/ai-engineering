# database

Use constraints, indexes based on query plans, parameterized queries and explicit transactions. Plan reversible or forward-compatible migrations and backups. Store timestamps consistently.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Define constraints, indexes from query evidence, transaction boundaries and recovery; use least privilege.

## Examples
Avoid:
```text
SELECT * FROM orders;
```
Prefer:
```text
SELECT id, created_at FROM orders WHERE customer_id = $1 ORDER BY created_at DESC, id DESC LIMIT $2;
```
Illustrative excerpts; adapt to the project.

## Review checklist
- [ ] Check query plans, pagination, integrity and concurrent writes.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
