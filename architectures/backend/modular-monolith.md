# Modular Monolith

## Intent and fit
Deploy one backend while preserving explicit business capability boundaries. Choose this when a single deployment and local transactions simplify operations, but independent module ownership matters. Do not equate modules with independently deployed services.

## Reference layout
```text
src/
  modules/
    orders/{domain,application,infrastructure,presentation}/
    orders/public.ts
    inventory/{domain,application,infrastructure,presentation}/
    inventory/public.ts
  shared/{kernel,infrastructure}/
  main/
tests/{architecture,integration,e2e}/
```
Internal layers are optional; use [Clean Architecture](clean-architecture.md) when justified. Modules may instead use a simpler internal structure.

## Responsibilities and dependencies
- Each module owns its business rules, use cases, persistence mappings and public contract.
- Other modules consume only its public API or documented events, never internal repositories, entities or tables.
- Shared kernel contains stable, genuinely shared concepts; shared infrastructure contains generic adapters, not business policies.
- Main wires modules and adapters. Dependencies between modules must be acyclic; extract orchestration to a higher-level use case when necessary.
- A single database is acceptable. Define table/schema ownership and migration ownership. Cross-module reporting uses an explicit read model or documented query contract.

## Example (TypeScript)
```ts
// inventory/public.ts
export interface InventoryApi {
  reserve(productId: string, quantity: number): Promise<void>;
}
// orders/application/place-order.ts
class PlaceOrder {
  constructor(private readonly inventory: InventoryApi) {}
  async execute(input: PlaceOrderInput): Promise<void> {
    await this.inventory.reserve(input.productId, input.quantity);
    // Persist the order within the agreed transaction boundary.
  }
}
```
Illustrative excerpt: define the input, order persistence and transaction coordination in the real implementation. Import the public contract, not inventory internals. If reservation and order must be atomic, coordinate a shared transaction explicitly; otherwise define compensation and failure behavior.

## Operational decisions
Document synchronous calls versus events, transaction ownership, migration order, module initialization and extraction criteria. In-process events are not durable unless backed by persistence. Introduce an outbox only when reliable asynchronous publication is required.

## Avoid
Global service locators, shared mutable domain models, cross-module SQL writes, circular module dependencies, a shared folder containing all business logic, and premature microservices.

## Tests and enforcement
Unit-test module policies; integration-test public contracts and transaction rollback; test cross-module workflows end to end. Use import-boundary linting or architecture tests to prevent private imports and cycles.

## Review checklist
- [ ] Every module has a clear owner and public contract.
- [ ] Data and migration ownership are explicit.
- [ ] No private cross-module imports or writes.
- [ ] Atomicity and failure behavior are documented and tested.
- [ ] Deployment remains reproducible and module extraction is not assumed.

See [system monolith](../system/monolith.md), [SOLID](../../skills/solid/SKILL.md) and [database](../../standards/database.md).
