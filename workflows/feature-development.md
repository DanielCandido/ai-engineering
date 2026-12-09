# feature-development

Planner defines spec and acceptance criteria → Tech Lead assigns dependencies → Developers implement in isolated branches → QA verifies → Reviewer inspects → Human approves merge.

## Exit gate
Record owner, acceptance criteria, actual validation, unresolved risks and required approvals. Never mark blocked work as complete.

## Entry criteria
Approved scope, selected architecture, acceptance criteria and baseline status.

## Execution stages
1. Planner maps contracts and edge cases
2. Tech Lead assigns ownership
3. developers implement focused changes
4. QA validates criteria
5. Reviewer checks diff
6. human approves merge.

## Gates and failure handling
Stop on unresolved contract changes, missing authorization or failing required checks.

## Required artifacts
Feature spec, implementation plan, diff, test evidence and review.

## State transitions
Use pending -> ready -> in-progress -> validation -> review -> awaiting-approval -> completed. Use blocked when prerequisites fail; return to in-progress for corrections. Skip stages only with documented justification. Completion means the assigned scope is finished, not that production deployment or merge is authorized.

## Exit checklist
- [ ] Acceptance criteria evaluated with actual evidence.
- [ ] Dependencies and integration risks resolved or explicitly blocked.
- [ ] Handoff includes owner, status, artifact references, checks and next action.
- [ ] Required human approvals recorded; no unapproved external actions.
