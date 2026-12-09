# Feature-Sliced Design (FSD)

## Intent and fit
Organize a growing frontend using explicit layers, business slices and technical segments. Choose when multiple teams or complex UI composition benefit from enforceable boundaries. For small applications, [Feature-Based Architecture](feature-based.md) may be simpler.

## Reference layout
```text
src/
  app/{providers,styles,routing}/
  pages/orders/{ui,model}/
  widgets/order-summary/{ui,model}/
  features/place-order/{ui,model,api}/
  entities/order/{ui,model,api}/
  shared/{ui,api,lib,config}/
```
Each slice exposes a public API (typically index.ts). Omit unused layers and segments. App and shared are organized by segments rather than business slices. Adapt routing to the framework; in Next.js avoid conflicts with reserved app/pages directories.

## Responsibilities and dependencies
App initializes providers and routing; pages compose screens; widgets compose substantial reusable UI blocks; features implement user interactions; entities represent business concepts; shared provides domain-independent primitives.
Allowed direction: app -> pages -> widgets -> features -> entities -> shared (a layer may skip intermediate layers). Slices generally do not import other slices on the same layer. Use public APIs for cross-slice imports; explicitly document any supported entity cross-reference exception. Avoid importing higher layers or private internals. Within a slice, use direct relative imports to avoid barrel cycles.

## Example (React)
```tsx
// features/place-order/index.ts
export { PlaceOrderButton } from './ui/PlaceOrderButton';
// widgets/order-summary/ui/OrderSummary.tsx
import { PlaceOrderButton } from '@/features/place-order';
import { OrderCard } from '@/entities/order';
export function OrderSummary() {
  return <section><OrderCard /><PlaceOrderButton /></section>;
}
```
Illustrative components assume required props are supplied in the actual project. Keep feature mutation logic in its model/api segments and generic buttons in shared/ui.

## State and data
Keep entity data, feature interaction state and page composition separate. Use a consistent server-state strategy; avoid duplicating cached data into global stores. Validate external data and preserve server/client boundaries. Shared API clients must not import business features.

## Avoid
Creating every layer for every screen, same-layer coupling, deep imports, global feature state without ownership, oversized widgets, business logic in shared, and barrel-induced cycles.

## Tests and enforcement
Test entity transformations, feature interactions and widget composition; test loading/error/empty states and accessibility; cover critical user journeys. Enforce layer and slice imports with lint rules or architecture tests.

## Review checklist
- [ ] Each slice has a meaningful business purpose.
- [ ] Imports follow layer direction and public APIs.
- [ ] Shared remains domain-independent.
- [ ] State ownership and framework routing are explicit.
- [ ] UI behavior and boundary checks are tested.

See [Feature-Based](feature-based.md), [React](../../standards/react.md), [Next.js](../../standards/nextjs.md) and [design system](../../standards/design-system.md).
