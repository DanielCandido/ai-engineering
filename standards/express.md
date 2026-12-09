# express

Keep controllers thin; validate params, body and query with middleware; pass typed inputs to services; centralize error handling and authorization.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Keep routes declarative, validate inputs and centralize error mapping.

## Examples
Avoid:
```text
app.post('/users', async (req,res) => res.json(await db.user.create({data:req.body})));
```
Prefer:
```text
router.post('/users', validateCreateUser, controller.createUser);
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check middleware order, authorization and async errors for installed version.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
