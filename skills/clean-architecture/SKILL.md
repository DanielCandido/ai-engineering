---
name: clean-architecture
description: Apply clean architecture when relevant to engineering tasks.
---
# clean-architecture

Keep domain independent of frameworks and persistence. Put use cases and ports in application; adapters in infrastructure/presentation. Dependencies point inward. Map DTOs at boundaries; avoid leaking ORM entities. Follow existing project conventions rather than forcing layers.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Read selected architecture. Keep domain pure, application ports independent, adapters external and composition explicit.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
constructor(private db: PrismaClient) {}
```
Prefer:
```text
constructor(private orders: OrderRepository) {}
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Inspect imports, DTO mapping, transaction ownership and adapter tests.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
