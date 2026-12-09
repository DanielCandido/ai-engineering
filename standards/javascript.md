# javascript

Use modern supported syntax, const by default, explicit async error handling and small modules. Avoid implicit coercion and global mutable state.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Use modern modules, const by default and explicit async error handling.

## Examples
Avoid:
```text
items.forEach(async item => save(item));
```
Prefer:
```text
for (const item of items) { await save(item); }
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check promises, coercion and runtime compatibility.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
