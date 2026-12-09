# multi-agent-development

Tech Lead defines ownership and dependency graph. Allocate one worktree per task; agree API contracts before parallel work. Isolate ports, databases and credentials separately. Exchange handoff reports; integrate in dependency order; run combined tests. Escalate conflicts rather than overwriting.

## Exit gate
Record owner, acceptance criteria, actual validation, unresolved risks and required approvals. Never mark blocked work as complete.

## Entry criteria
Task specification, project instructions, selected profiles, available orchestration capabilities and clean baseline.

## Execution stages
1. Tech Lead creates task DAG and assigns exclusive write ownership. Planner freezes acceptance criteria and shared contracts. Create isolated branches/worktrees from the agreed base
2. initialize submodules and dependencies
3. allocate distinct ports and test databases. Delegate only through actual supported tools. Developers report handoffs with commit SHA and evidence. Integrator combines changes in dependency order on a dedicated branch. QA tests integrated result
4. Reviewer independently reviews it. Human approves merge.

## Gates and failure handling
Do not treat worktrees as security sandboxes. No concurrent edits to shared contracts without coordination. Block dependents on failed prerequisites; reassign or retry only with bounded attempts. Never fabricate delegation, tests or approvals. If orchestration is unavailable, execute sequentially and disclose fallback.

## Required artifacts
Task DAG, ownership map, worktree/branch registry, handoffs, integrated commit, QA report, review and approval request.

## State transitions
Use pending -> ready -> in-progress -> validation -> review -> awaiting-approval -> completed. Use blocked when prerequisites fail; return to in-progress for corrections. Skip stages only with documented justification. Completion means the assigned scope is finished, not that production deployment or merge is authorized.

## Exit checklist
- [ ] Acceptance criteria evaluated with actual evidence.
- [ ] Dependencies and integration risks resolved or explicitly blocked.
- [ ] Handoff includes owner, status, artifact references, checks and next action.
- [ ] Required human approvals recorded; no unapproved external actions.

## Example task graph
```mermaid
graph TD
 P[Planner: specification] --> C[Contract owner: API contract]
 C --> B[Backend implementation]
 C --> F[Frontend implementation]
 C --> M[Mobile implementation if needed]
 B --> I[Integrator]
 F --> I
 M --> I
 I --> Q[QA integrated tests]
 Q --> R[Independent review]
 R --> H[Human approval]
``
Each task records ID, owner, dependencies, allowed write paths, base revision, branch/worktree, acceptance criteria and status. Example: API-01 owns API implementation; WEB-01 owns web feature; CONTRACT-01 owns shared schema. Contract changes invalidate dependent assumptions and require notification and revalidation. Integrator is an assigned role, not necessarily a separate agent. Use the orchestration adapter only when supported; otherwise maintain the task graph manually.

## Handoff example
Task: API-01; status: validation; branch: feature/api-01; commit: actual SHA; checks: command and observed result; blockers: none or explicit issue; next owner: integrator. Never use placeholder evidence as a real result.
