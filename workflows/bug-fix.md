# bug-fix

Reproduce → identify root cause → agree scope → implement minimal fix and regression test → QA reproduces original case → review.

## Exit gate
Record owner, acceptance criteria, actual validation, unresolved risks and required approvals. Never mark blocked work as complete.

## Entry criteria
Reproduction or documented evidence, expected behavior and affected versions.

## Execution stages
1. Reproduce safely
2. isolate root cause
3. add failing regression test where feasible
4. apply smallest fix
5. rerun regression and related checks
6. review.

## Gates and failure handling
Do not conceal symptoms, broaden scope or claim root cause without evidence.

## Required artifacts
Reproduction, root cause, fix, regression evidence and remaining uncertainty.

## State transitions
Use pending -> ready -> in-progress -> validation -> review -> awaiting-approval -> completed. Use blocked when prerequisites fail; return to in-progress for corrections. Skip stages only with documented justification. Completion means the assigned scope is finished, not that production deployment or merge is authorized.

## Exit checklist
- [ ] Acceptance criteria evaluated with actual evidence.
- [ ] Dependencies and integration risks resolved or explicitly blocked.
- [ ] Handoff includes owner, status, artifact references, checks and next action.
- [ ] Required human approvals recorded; no unapproved external actions.
