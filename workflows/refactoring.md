# refactoring

Establish behavioral baseline → identify improvement and scope → preserve contracts → make incremental changes → run regression suite → review.

## Exit gate
Record owner, acceptance criteria, actual validation, unresolved risks and required approvals. Never mark blocked work as complete.

## Entry criteria
Explicit objective, existing behavior baseline and approved scope.

## Execution stages
1. Map dependencies
2. establish characterization tests
3. split into reversible steps
4. preserve public contracts
5. compare before/after
6. review.

## Gates and failure handling
Stop if behavior changes unexpectedly or migration becomes necessary without approval.

## Required artifacts
Before/after rationale, focused diff, compatibility and test evidence.

## State transitions
Use pending -> ready -> in-progress -> validation -> review -> awaiting-approval -> completed. Use blocked when prerequisites fail; return to in-progress for corrections. Skip stages only with documented justification. Completion means the assigned scope is finished, not that production deployment or merge is authorized.

## Exit checklist
- [ ] Acceptance criteria evaluated with actual evidence.
- [ ] Dependencies and integration risks resolved or explicitly blocked.
- [ ] Handoff includes owner, status, artifact references, checks and next action.
- [ ] Required human approvals recorded; no unapproved external actions.
