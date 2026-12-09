---
name: clean-architecture
description: Apply clean architecture when relevant to engineering tasks.
---
# clean-architecture

Keep domain independent of frameworks and persistence. Put use cases and ports in application; adapters in infrastructure/presentation. Dependencies point inward. Map DTOs at boundaries; avoid leaking ORM entities. Follow existing project conventions rather than forcing layers.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.
