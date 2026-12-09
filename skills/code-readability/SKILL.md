---
name: code-readability
description: Apply code readability when relevant to engineering tasks.
---
# code-readability

Prefer named intermediate variables over nested calls and casts. Extract request data explicitly, invoke the service, then return the response. Use descriptive names and early returns. Example: `const user = response.locals.user; const result = await service.listUsers(user); response.json(result);` instead of nesting all operations inside response.json. Avoid unnecessary one-line handlers.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.
