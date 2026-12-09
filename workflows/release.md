# release

Confirm approved scope and artifacts → validate CI and staging → confirm backup and rollback → obtain explicit deployment approval → monitor health → record release.

## Exit gate
Record owner, acceptance criteria, actual validation, unresolved risks and required approvals. Never mark blocked work as complete.

## Entry criteria
Approved release scope, artifact version, environment and rollback plan.

## Execution stages
1. Verify CI and artifact provenance
2. review migrations and compatibility
3. prepare release notes
4. validate staging
5. request explicit production approval
6. deploy only if authorized
7. monitor and record outcome.

## Gates and failure handling
Stop on failed checks, missing backup/recovery strategy or approval; rollback according to approved criteria.

## Required artifacts
Versioned artifact, release notes, deployment checklist, monitoring and rollback evidence.

## State transitions
Use pending -> ready -> in-progress -> validation -> review -> awaiting-approval -> completed. Use blocked when prerequisites fail; return to in-progress for corrections. Skip stages only with documented justification. Completion means the assigned scope is finished, not that production deployment or merge is authorized.

## Exit checklist
- [ ] Acceptance criteria evaluated with actual evidence.
- [ ] Dependencies and integration risks resolved or explicitly blocked.
- [ ] Handoff includes owner, status, artifact references, checks and next action.
- [ ] Required human approvals recorded; no unapproved external actions.
