# Clean Architecture with SOLID

## Intent
Separate business policy from delivery mechanisms and external systems. Apply SOLID pragmatically; do not create abstractions without a reason to change or substitute.

## Reference layout
```text
src/
  domain/{entities,value-objects,services,errors}/
  application/{use-cases,ports,dto}/
  infrastructure/{database,repositories,providers,config}/
  presentation/http/{controllers,routes,middlewares,validators}/
  shared/
  main/
```
Create directories only when needed. Existing module-first layouts may apply these layers inside each bounded module.

## Boundaries
- Domain: pure invariants, entities and value objects; no HTTP, ORM, framework or application imports.
- Application: orchestrate use cases, define input/output DTOs and outbound ports; depend on domain, not concrete adapters.
- Infrastructure: implement ports, map persistence models, manage external clients and transactions.
- Presentation: validate transport input, authenticate, invoke use cases, map output and errors to transport responses.
- Main: composition root; wire concrete adapters and configuration.
- Shared: genuinely cross-cutting primitives; never a dumping ground for business logic.

Dependencies point inward. Presentation and infrastructure must not import each other's internals. Authorization and invariants must also be enforced at the appropriate application/domain boundary, not only in HTTP middleware.

## Example (TypeScript)
```ts
interface UserRepository {
  findById(id: string): Promise<User | null>;
}
class GetUser {
  constructor(private readonly users: UserRepository) {}
  async execute(id: string): Promise<UserOutput> {
    const user = await this.users.findById(id);
    if (!user) throw new UserNotFoundError(id);
    return { id: user.id, name: user.name };
  }
}
```
The repository port belongs to application; User and domain errors belong to domain; UserOutput is an application DTO. Concrete database adapters implement the port. The controller extracts validated input, awaits execute, and maps the result. This illustrative snippet assumes those types exist.

## SOLID
SRP: separate transport, orchestration and persistence reasons to change. OCP: extend via meaningful ports. LSP: adapters honor identical contracts and error semantics. ISP: narrow ports to consumer needs. DIP: inject dependencies at the composition root. See ../../skills/solid/SKILL.md and ../../skills/clean-code/SKILL.md.

## Avoid
Fat controllers, ORM entities crossing boundaries, framework decorators in domain, circular imports, generic repositories without a use case, redundant service layers, hidden transactions and speculative factories.

## Tests and review
Unit-test domain invariants and use cases with fakes; integration-test adapters against a test database; contract-test HTTP validation, authorization and errors; end-to-end test critical flows. Check dependency direction, explicit DTO mapping, transaction boundaries, naming, error handling and regression evidence. Do not claim compliance without inspecting imports and tests.
