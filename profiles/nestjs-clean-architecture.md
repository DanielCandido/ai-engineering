# nestjs-clean-architecture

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
- [nestjs](../standards/nestjs.md)
- [api-design](../standards/api-design.md)
- [database](../standards/database.md)

## Application rules
Use Nest modules as composition boundaries. Keep domain and use cases framework-independent; inject ports using tokens and providers. Controllers and guards belong to presentation. Add Prisma standard only if selected.

Follow the relevant workflow and project-specific decisions. Do not migrate existing architecture without approval.
