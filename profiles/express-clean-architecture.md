# express-clean-architecture

Optional profile; activate explicitly in the project AGENTS.md or ARCHITECTURE.md. Resolve paths relative to this profile.

## Architecture
- [backend/clean-architecture](../architectures/backend/clean-architecture.md)

## Role
- [backend-developer](../agents/backend-developer.md)

## Skills
- [clean-architecture](../skills/clean-architecture/SKILL.md)
- [solid](../skills/solid/SKILL.md)
- [clean-code](../skills/clean-code/SKILL.md)
- [code-readability](../skills/code-readability/SKILL.md)
- [security](../skills/security/SKILL.md)
- [testing](../skills/testing/SKILL.md)

## Standards
- [typescript](../standards/typescript.md)
- [nodejs](../standards/nodejs.md)
- [express](../standards/express.md)
- [api-design](../standards/api-design.md)
- [database](../standards/database.md)

## Application rules
Wire dependencies at main. Routes and middleware validate requests; controllers explicitly extract typed inputs, call use cases and return responses. Add ORM standards only when selected.

Follow the relevant workflow and project-specific decisions. Do not migrate existing architecture without approval.
