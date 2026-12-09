# python

Use supported Python, virtual environments, pinned dependencies, type hints at boundaries and pytest. Avoid mutable defaults; use structured logging.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Use type hints, context managers and explicit exception handling.

## Examples
Avoid:
```text
try: run()
except Exception: pass
```
Prefer:
```text
try: run()
except KnownError as error: raise OperationError() from error
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check formatting, types, resource cleanup and tests.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
