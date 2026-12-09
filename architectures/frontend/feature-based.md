# Feature-Based Architecture

## Intent
Organize by user capability rather than global technical folders. Keep feature ownership explicit and shared code independent of business features.

## Reference layout
```text
src/
  app/{providers,routes,config}/
  features/
    users/{components,hooks,services,schemas,types}/
    users/index.ts
    authentication/{components,hooks,services,schemas,types}/
    authentication/index.ts
  shared/{components,hooks,services,utils,types}/
  assets/
  styles/
```
Create only needed folders. For Next.js, preserve native app routing and server/client boundaries; route files compose features rather than duplicate logic.

## Boundaries
App owns routing, providers and cross-feature composition. Features own business UI, state, API operations and validation. Shared owns generic UI, HTTP client and utilities, not feature-specific logic. App may import feature public APIs and shared; features may import shared; shared must not import features or app. Avoid cross-feature imports; when unavoidable use an explicit public contract and document the dependency. No cycles or deep imports into other features.

## Example (React)
```tsx
// features/users/index.ts
export { UserList } from './components/UserList';
// app route
import { UserList } from '@/features/users';
export default function UsersPage() {
  return <UserList />;
}
```
A feature service owns its API calls; a hook manages request state when useful; components render loading, empty, error and success states. Keep server state separate from local UI state. Validate inputs at boundaries; server authorization remains authoritative.

## Avoid
Global folders containing every feature's logic, giant components, duplicated API clients, unnecessary global state, circular barrel exports, deep cross-feature imports, premature extraction to shared, and client-side secrets.

## Tests and review
Test feature logic, validation, components and accessibility; mock network boundaries; cover critical journeys end-to-end. Check public APIs, import direction, responsive layout, keyboard access, design tokens, request states and regression evidence. Follow ../../standards/design-system.md and project DESIGN.md.
