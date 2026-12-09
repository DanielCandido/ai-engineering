# Monolith

## Intent and fit
Deliver one deployable application with a unified release lifecycle. Prefer when operational simplicity, local transactions and team size outweigh independent deployment needs. A monorepo is not necessarily a monolith; a monolith can live in any repository layout.

## Reference layout
```text
src/
  modules/{orders,inventory,accounts}/
  shared/
  main/
migrations/
tests/{unit,integration,e2e}/
deploy/
```
Internal organization may be layered, modular or clean. See [Modular Monolith](../backend/modular-monolith.md).

## Boundaries and dependencies
Keep business capabilities explicit, compose dependencies centrally and avoid cyclic imports. Define data ownership even with one database. Keep background jobs and external integrations behind clear contracts. A single deployable may run multiple replicas; do not rely on process-local state for cross-replica correctness.

## Example deployment
```text
Client -> Load balancer -> Application replicas -> Database
                              |
                              +-> External providers
```
Replicas run the same versioned artifact; use shared durable storage where needed. Run migrations once through a controlled release step rather than racing on every replica.

## Operations
Define health/readiness checks, resource limits, structured logs, metrics, backups and rollback. Use backward-compatible schema changes for rolling deployments. Scale horizontally when feasible; measure bottlenecks before splitting services. Document release ownership and failure isolation.

## Avoid
Big ball of mud, shared mutable global state, tightly coupled modules, manual production changes, irreversible migrations without recovery, and premature distribution.

## Tests and enforcement
Test modules independently and integrated flows against realistic dependencies. Exercise migration compatibility, backup restoration, readiness, load and rollback in nonproduction. Check dependency cycles and reproducible builds.

## Review checklist
- [ ] One deployable and release boundary are explicit.
- [ ] Internal ownership and dependencies are documented.
- [ ] Scaling and state assumptions are verified.
- [ ] Migrations and rollback have a tested strategy.
- [ ] Service extraction is justified by evidence, not fashion.

See [release workflow](../../workflows/release.md), [database](../../standards/database.md) and [incident response](../../workflows/incident-response.md).
