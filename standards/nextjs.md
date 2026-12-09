# nextjs

Respect server/client boundaries and routing conventions. Keep secrets server-side. Choose caching and revalidation deliberately; validate server actions and route handlers.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Respect routing, server/client boundaries, cache policy and server authorization.

## Examples
Avoid:
```text
Client module imports database credentials.
```
Prefer:
```text
Server module queries authorized data and passes serializable props.
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check cache isolation, hydration, secrets and production build.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
