# Layered Architecture

## Intent and fit
Separate transport, business operations and persistence in a straightforward application. Suitable for CRUD-oriented systems with modest domain complexity. Prefer Clean Architecture or Hexagonal Architecture when business policy must be strongly isolated from frameworks and persistence.

## Reference layout
```text
src/
  presentation/{controllers,routes,middleware,validators}/
  services/{users,orders}/
  repositories/
  models/
  dto/
  config/
  main/
tests/{unit,integration,e2e}/
```
Organize by module inside layers when useful; avoid empty folders and unnecessary interfaces.

## Responsibilities and dependencies
Presentation validates transport data, authenticates and maps responses. Services enforce business rules, authorization and transaction boundaries. Repositories encapsulate persistence and query details. Models represent the chosen data/domain model; DTOs define external contracts. Main composes dependencies.
Dependency direction: presentation -> services -> repository contracts; concrete repositories implement storage. No repository-to-controller dependency, no HTTP objects in services, no SQL in controllers. Unlike strict Clean Architecture, a simple service may depend on a concrete repository if explicitly accepted and testable; document this tradeoff.

## Example (TypeScript)
```ts
class UserService {
  constructor(private readonly users: UserRepository) {}
  async getUser(id: string): Promise<UserDto> {
    const user = await this.users.findById(id);
    if (!user) throw new UserNotFoundError(id);
    return { id: user.id, name: user.name };
  }
}
```
Illustrative types are defined in the relevant layers. The controller extracts validated input and calls the service; an error handler maps domain/application errors to HTTP status. Repository implementation handles database queries.

## Data and errors
Validate input at the boundary and enforce invariants in services. Use explicit transactions for multi-write operations. Map persistence failures to meaningful errors; do not expose SQL, credentials or ORM internals. Paginate collections and avoid N+1 queries.

## Avoid
Fat controllers, services that only forward calls without purpose, business logic in repositories, reverse dependencies, global mutable state and exposing persistence models as API contracts.

## Tests and enforcement
Unit-test services with repository doubles where useful; integration-test queries and transactions; test HTTP validation, authorization and error mapping; run end-to-end tests for critical flows. Check import direction and public contracts.

## Review checklist
- [ ] Controllers contain transport logic only.
- [ ] Business rules and authorization have a clear owner.
- [ ] Persistence is encapsulated and transactions explicit.
- [ ] DTOs and error contracts are stable.
- [ ] Complexity still justifies this architecture.

See [Clean Architecture](clean-architecture.md), [API design](../../standards/api-design.md) and [testing](../../skills/testing/SKILL.md).
