# nestjs

Use cohesive modules, dependency injection, DTO validation, guards and exception filters. Keep business logic outside controllers and framework-independent where appropriate.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Use cohesive modules, constructor injection, explicit provider tokens and thin controllers.

## Examples
Avoid:
```text
new UserService(new PrismaClient());
```
Prefer:
```text
constructor(@Inject(USER_REPOSITORY) private readonly users: UserRepository) {}
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check module exports, guards, validation and architecture boundaries.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
