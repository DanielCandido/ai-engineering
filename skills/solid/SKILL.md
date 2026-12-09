---
name: solid
description: Apply solid when relevant to engineering tasks.
---
# solid

Apply SRP to reasons for change, OCP to genuine extension points, LSP to substitutable contracts, ISP to focused interfaces, DIP to dependency direction. Avoid interfaces or factories without a concrete need.

## Verification
Check the resulting diff against these rules; report exceptions and evidence.

## Execution procedure
Apply SRP to reasons to change, OCP to actual variation, LSP to behavioral contracts, ISP to consumer needs and DIP to stable abstractions.

1. Inspect the relevant project context and constraints.
2. Apply the guidance to the smallest coherent scope.
3. Verify behavior and record exceptions.

## Examples
Avoid:
```text
interface Repository { read(): void; write(): void; export(): void }
```
Prefer:
```text
interface UserReader { findById(id: string): Promise<User | null> }
```
Illustrative excerpts; adapt to actual types and tools.

## Review checklist
- [ ] Verify substitutability, narrow interfaces and meaningful abstractions.
- [ ] Preserve existing contracts and unrelated behavior.
- [ ] Record actual validation outcomes and unresolved risks.
