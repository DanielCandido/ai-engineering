# pull-request

Inspect diff and status → run tests → prepare summary, risks and evidence → open PR when authorized → independent review → human approval. Do not merge automatically.

## Exit gate
Record owner, acceptance criteria, actual validation, unresolved risks and required approvals. Never mark blocked work as complete.

## Entry criteria
Focused branch, acceptance criteria, actual diff and validation evidence.

## Execution stages
1. Inspect status and diff
2. run applicable checks
3. prepare PR summary and risks
4. request independent review
5. address findings
6. rerun affected checks
7. request human approval.

## Gates and failure handling
No merge without explicit approval; no force push or secret exposure; unresolved blockers prevent approval recommendation.

## Required artifacts
PR title/body, test commands and outcomes, migration/rollback notes, review findings.

## State transitions
Use pending -> ready -> in-progress -> validation -> review -> awaiting-approval -> completed. Use blocked when prerequisites fail; return to in-progress for corrections. Skip stages only with documented justification. Completion means the assigned scope is finished, not that production deployment or merge is authorized.

## Exit checklist
- [ ] Acceptance criteria evaluated with actual evidence.
- [ ] Dependencies and integration risks resolved or explicitly blocked.
- [ ] Handoff includes owner, status, artifact references, checks and next action.
- [ ] Required human approvals recorded; no unapproved external actions.
