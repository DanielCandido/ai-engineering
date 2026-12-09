---
name: code-readability
description: Apply code readability when relevant to engineering tasks.
---
# code-readability

Prefer named intermediate variables over nested calls and casts. Extract request data explicitly, invoke the service, then return the response. Use descriptive names and early returns. Example: `const user = response.locals.user; const result = await service.listUsers(user); response.json(result);` instead of nesting all operations inside response.json. Avoid unnecessary one-line handlers.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Prefer descriptive identifiers, explicit typed inputs and multiline handlers. Avoid trivial wrappers that hide property access.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
const id = (r: Response) => r.locals.params.id;
```
Prefer:
```text
const { id: userId } = response.locals.params as UserParams;
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Trace input, business calls, output and failures without opaque helpers.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
