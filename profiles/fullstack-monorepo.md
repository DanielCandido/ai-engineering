# fullstack-monorepo

Optional profile; activate explicitly in the project AGENTS.md or ARCHITECTURE.md. Resolve paths relative to this profile.

## Architecture
- [system/monolith](../architectures/system/monolith.md)

## Role
- [tech-lead](../agents/tech-lead.md)

## Skills
- [git-workflow](../skills/git-workflow/SKILL.md)
- [context-engineering](../skills/context-engineering/SKILL.md)
- [spec-driven-development](../skills/spec-driven-development/SKILL.md)
- [testing](../skills/testing/SKILL.md)
- [security](../skills/security/SKILL.md)

## Standards
Select per application.

## Application rules
Use apps/api, apps/web and optional apps/mobile plus packages/ for genuinely shared contracts. Select each app profile explicitly. A monorepo is a repository layout, not a deployment architecture: use the monolith reference only if deploying a monolith; otherwise select the appropriate system architecture. Coordinate contracts, independent builds and dependency-ordered integration.

Follow the relevant workflow and project-specific decisions. Do not migrate existing architecture without approval.
