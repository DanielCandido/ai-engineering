# typescript

Enable strict typing where supported. Avoid any and unsafe assertions; validate runtime inputs. Prefer explicit boundary types and discriminated unions. Use project formatter and lint.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Use strict types, unknown at untrusted boundaries and explicit public contracts.

## Examples
Avoid:
```text
const payload: any = req.body;
```
Prefer:
```text
const payload = CreateUserSchema.parse(req.body);
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Run typecheck; inspect unsafe casts and ignored errors.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
