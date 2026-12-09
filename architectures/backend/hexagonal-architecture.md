# Hexagonal Architecture (Ports and Adapters)

## Intent and fit
Protect business behavior from delivery and infrastructure changes. Useful when multiple transports, external providers or persistence implementations interact with a stable application core. Avoid creating ports for every trivial function.

## Reference layout
```text
src/
  domain/{entities,value-objects,errors}/
  application/{use-cases,ports/inbound,ports/outbound,dto}/
  adapters/
    inbound/{http,cli,messaging}/
    outbound/{persistence,payments,notifications}/
  main/
tests/{unit,contracts,integration,e2e}/
```

## Responsibilities and dependencies
Domain owns invariants. Application implements inbound use-case contracts and declares outbound ports required by its behavior. Inbound adapters translate external requests into use-case inputs; outbound adapters implement ports and map external data. Main wires adapters to the core. All code dependencies point toward the core; core imports neither adapters nor framework/ORM types. Inbound and outbound adapters do not call each other's internals.

## Example (TypeScript)
```ts
interface PaymentPort {
  charge(input: ChargeInput): Promise<ChargeResult>;
}
class Checkout {
  constructor(private readonly payments: PaymentPort) {}
  async execute(input: CheckoutInput): Promise<ChargeResult> {
    // Validate business invariants before charging.
    return this.payments.charge({
      amount: input.amount,
      idempotencyKey: input.orderId,
    });
  }
}
```
Illustrative excerpt: define money/currency, authorization, order state and failure semantics in the actual core. A provider adapter implements PaymentPort; HTTP or queue adapters invoke Checkout. Provider DTOs never cross the port. Use an explicit idempotency and reconciliation strategy for external side effects.

## Port design
Name ports by business capability rather than vendor. Define input/output types, error semantics, timeout and retry expectations. Keep interfaces narrow and owned by consumers. Transactions belong to an explicit application boundary; external calls are not made atomic by a database transaction.

## Avoid
Vendor-shaped ports, generic interfaces with no consumer, adapter imports in core, transport DTOs in domain, duplicated mapping without purpose and hidden retries.

## Tests and enforcement
Unit-test core with fakes; run the same contract tests against real adapters where feasible; integration-test provider failure and timeout behavior; end-to-end test each critical inbound path. Enforce core import boundaries with static checks.

## Review checklist
- [ ] Ports express business needs and stable contracts.
- [ ] Core is framework-independent.
- [ ] Adapters translate data and errors at boundaries.
- [ ] Composition is explicit and replaceable.
- [ ] Failure, idempotency and contract tests cover external effects.

See [Clean Architecture](clean-architecture.md), [SOLID](../../skills/solid/SKILL.md) and [security](../../skills/security/SKILL.md).
