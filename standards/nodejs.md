# nodejs

Use supported runtime, lockfiles and environment validation. Handle shutdown, timeouts and async errors. Never block the event loop with heavy synchronous work.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Validate configuration, bound I/O and implement graceful shutdown.

## Examples
Avoid:
```text
readFileSync(path); // in request handler
```
Prefer:
```text
await readFile(path);
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check timeouts, resource cleanup and event-loop blocking.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
