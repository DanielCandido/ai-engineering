# react

Use functional components, stable keys, accessible controls and focused hooks. Avoid redundant derived state and unnecessary effects. Handle all request states.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Compose focused components, derive values during render and use effects for external synchronization.

## Examples
Avoid:
```text
useEffect(() => setFullName(first + ' ' + last), [first,last]);
```
Prefer:
```text
const fullName = `${first} ${last}`;
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check hooks, stable keys, accessibility and request states.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
