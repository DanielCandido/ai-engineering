# Agentctl (preview)

Requires Node.js 22+, npm and Git. From this directory run npm install, npm run build, npm test, then npm link to expose agentctl locally. Not published to npm.

From a project Git root:
- agentctl init (adds framework submodule at current default revision; review and commit it)
- agentctl init --ref FULL_COMMIT_SHA (explicit pin)
- agentctl profile add nestjs-clean-architecture --path apps/api
- agentctl skill add code-readability
- agentctl setup --target codex (or claude-code or orca)
- agentctl validate
- agentctl outdated (compares local SHA with remote main; not semantic version ordering)
- agentctl sync (regenerates managed instructions without fetching)
- agentctl sync --ref FULL_COMMIT_SHA (explicit revision update)

Existing AGENTS.md and CLAUDE.md are preserved. Add a reference to AGENTCTL.md manually when needed. AGENTCTL.md is generated; do not edit it manually. Commit .agentctl.json, AGENTCTL.md, .gitmodules and the submodule pointer. Application paths must exist. Setup produces instruction files and points to manual guides; it does not register native agents or install plugins. Git operations may require network access. Review changes before committing. Tests cover local configuration only; real tool integration and cross-platform behavior require further verification.


## Visual setup generator
Open [Project Setup Generator](../tools/project-setup-generator/index.html) locally after cloning. See [usage](../tools/project-setup-generator/README.md).

## Worktree preparation (0.5.2)
Commit the gitlink (mode 160000), .gitmodules, configuration, instructions and actual application files before creating worktrees. Empty directories are not tracked. Run `agentctl bootstrap` in each worktree to initialize the indexed revision and validate without rewriting project instructions. `agentctl doctor` reports Git environment and validation findings; `agentctl inspect` lists explicit skills and profile references. `agentctl architecture set monolith|microservices|event-driven` records a selection; `agentctl architecture generate` creates ARCHITECTURE.md only if absent. Existing architecture documents must be reconciled manually. Sync with an explicit SHA stages the updated gitlink; review before committing.
