# Microservices

## Intent and fit
Use independently deployable services with clear business ownership when independent scaling, release cadence or isolation justifies distributed-system complexity. Prefer a modular monolith when these benefits are not demonstrated.

## Reference layout
```text
services/
  orders/{src,tests,migrations,deploy}/
  inventory/{src,tests,migrations,deploy}/
contracts/{http,events}/
platform/{observability,ci}/
```
Repositories may be separate or shared. Each service owns its build, deployment, data and contract; shared libraries must not force lockstep releases.

## Boundaries and dependencies
Services communicate via versioned APIs or events, never private imports or direct writes to another service's database. Each service owns its data; physical database infrastructure may be shared only with enforced logical isolation. Gateways handle routing and edge concerns, not all business logic. Avoid cyclic synchronous dependencies. Use explicit service identity and least-privilege access.

## Example interaction
```text
Client -> Orders API -> Orders DB
              |
              +-> Inventory API -> Inventory DB
              |
              +-> OrderPlaced event -> interested consumers
```
Define timeouts, bounded retries with jitter, idempotency keys and failure responses. A timeout does not prove the remote operation failed. For multi-service consistency, use a documented saga/compensation or asynchronous workflow; do not assume a local transaction spans services.

## Contracts and operations
Version schemas compatibly, use consumer contract tests, correlation IDs and distributed tracing. Define SLOs, ownership, health checks, independent rollback, secrets rotation and incident procedures. Protect against retry storms, cascading failures and unbounded queues. Use outbox/inbox patterns where reliable event delivery requires them.

## Avoid
Distributed monoliths, shared writable databases, chatty APIs, synchronous chains without deadlines, mandatory coordinated releases and premature service decomposition.

## Tests and enforcement
Unit-test services; integration-test owned data; run consumer/provider contract tests; exercise timeouts, duplicates, partial outages and compatibility across versions. Use targeted end-to-end tests and nonproduction resilience exercises.

## Review checklist
- [ ] Independent deployment and ownership are real.
- [ ] Data and contracts have explicit owners.
- [ ] Partial failures, retries and consistency are addressed.
- [ ] Observability and rollback exist per service.
- [ ] Operational complexity is justified and measured.

See [event-driven architecture](event-driven.md), [API design](../../standards/api-design.md) and [security](../../skills/security/SKILL.md).
