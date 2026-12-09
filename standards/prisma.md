# prisma

Validate schema and migration history. Review generated SQL; use transactions for atomic changes. Avoid N+1 queries. Never reset production databases.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Use explicit selects, transactions, migrations and parameterized queries; map persistence models at boundaries.

## Examples
Avoid:
```text
await prisma.$queryRawUnsafe('SELECT * FROM users WHERE id = '+id);
```
Prefer:
```text
await prisma.user.findUnique({ where: { id }, select: { id: true, name: true } });
```
Illustrative excerpts; adapt to the project.

## Review checklist
- [ ] Check N+1, indexes, transaction scope, migration safety and client compatibility.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
