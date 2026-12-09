# Event-Driven Architecture

## Intent and fit
Decouple producers and consumers through asynchronous events when independent processing, integration or eventual consistency is acceptable. Do not replace simple synchronous calls when immediate results or atomicity are required. Events describe facts; commands request actions.

## Reference layout
```text
src/
  modules/orders/{domain,application,events}/
  modules/inventory/{application,consumers}/
  infrastructure/messaging/{publisher,consumer,outbox,inbox}/
contracts/events/
tests/{contracts,integration,resilience}/
```
Applicable inside a monolith or across services. In-memory events are not durable by default.

## Boundaries and dependencies
Producers own event semantics and schemas. Consumers depend on published contracts, not producer internals. Messaging adapters isolate broker details from business logic. Consumers own their state and processing policy. Define delivery guarantees, partition keys, ordering scope, retention and replay policy.

## Example event contract
```json
{
  "eventId": "evt-123",
  "type": "OrderPlaced",
  "version": 1,
  "occurredAt": "2026-01-01T12:00:00Z",
  "correlationId": "req-456",
  "data": { "orderId": "ord-789" }
}
```
Use stable identifiers, UTC timestamps and minimal necessary payloads. Do not include secrets or unnecessary personal data. Add fields compatibly; version breaking changes and coordinate consumers.

## Reliability and consistency
When database state and publication must be atomic, write an outbox record in the same transaction and publish asynchronously. Assume duplicates unless the complete end-to-end guarantee is established. Consumers use idempotency keys or transactional inbox records with state changes. Acknowledge only after durable processing. Use bounded retries, dead-letter queues, alerting and controlled replay. Define behavior for out-of-order events and poison messages. External side effects require their own idempotency/reconciliation.

## Avoid
Assuming exactly-once delivery, global ordering, unbounded retries, events as hidden RPC, schema changes without compatibility, sensitive payloads and replay without side-effect controls.

## Tests and enforcement
Validate schemas and compatibility; integration-test broker and outbox; simulate duplicates, crashes before acknowledgment, delayed/out-of-order delivery, retries and replay. Monitor lag, error rate, dead-letter volume and correlation traces.

## Review checklist
- [ ] Event ownership and semantics are explicit.
- [ ] Delivery and ordering guarantees are documented.
- [ ] Publication and consumption failure windows are addressed.
- [ ] Consumers are idempotent and replay-safe.
- [ ] Schema evolution, privacy and operational recovery are tested.

See [microservices](microservices.md), [database](../../standards/database.md) and [incident response](../../workflows/incident-response.md).
