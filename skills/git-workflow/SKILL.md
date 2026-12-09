---
name: git-workflow
description: Apply git workflow when relevant to engineering tasks.
---
# git-workflow

Inspect status; create task-specific branch/worktree; never overwrite unrelated changes. Use focused commits. Coordinate shared files, migrations and contracts. Review diff before PR. Never force push or merge without approval.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Inspect status, preserve unrelated edits, use focused branches and commits, isolate worktrees and coordinate integration.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
git reset --hard
```
Prefer:
```text
git status --short; git diff --stat
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Check scope, conflicts and explicit approval for destructive operations or merges.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
