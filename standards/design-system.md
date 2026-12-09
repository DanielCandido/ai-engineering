# design-system

Reuse semantic tokens and components. Define background, surface, text, muted, border, accent and states. Ensure contrast, keyboard access, responsive layouts and loading/empty/error states. Keep project branding separate.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Use project DESIGN.md, semantic tokens, reusable accessible components and consistent interaction states.

## Examples
Avoid:
```text
<button style={{background:'#ff0000'}}>Save</button>
```
Prefer:
```text
<Button variant="primary">Save</Button>
```
Illustrative excerpts; adapt to the project.

## Review checklist
- [ ] Check contrast, focus, responsive layout, loading/empty/error states and token reuse.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
