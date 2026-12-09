# incident-response

Assess impact → contain with authorized actions → preserve evidence → communicate status → restore safely → verify → write blameless postmortem.

## Exit gate
Record owner, acceptance criteria, actual validation, unresolved risks and required approvals. Never mark blocked work as complete.

## Entry criteria
Incident symptoms, affected scope, severity and authorized access.

## Execution stages
1. Triage and preserve sanitized evidence
2. assign incident owner
3. contain using approved reversible actions
4. investigate root cause
5. recover and verify
6. document timeline and follow-up actions.

## Gates and failure handling
Do not expose secrets, destroy evidence or execute unauthorized production changes. Escalate uncertainty and customer impact.

## Required artifacts
Incident timeline, impact, mitigation, recovery evidence, root cause or hypotheses, follow-up owners.

## State transitions
Use pending -> ready -> in-progress -> validation -> review -> awaiting-approval -> completed. Use blocked when prerequisites fail; return to in-progress for corrections. Skip stages only with documented justification. Completion means the assigned scope is finished, not that production deployment or merge is authorized.

## Exit checklist
- [ ] Acceptance criteria evaluated with actual evidence.
- [ ] Dependencies and integration risks resolved or explicitly blocked.
- [ ] Handoff includes owner, status, artifact references, checks and next action.
- [ ] Required human approvals recorded; no unapproved external actions.
