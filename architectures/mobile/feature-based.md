# Mobile Feature-Based Architecture

## Intent and fit
Organize mobile functionality by user capability while isolating navigation, platform services and shared UI. Applicable to React Native and adaptable to other mobile frameworks. Follow [frontend feature-based architecture](../frontend/feature-based.md) for general boundaries.

## Reference layout
```text
src/
  app/{navigation,providers,config}/
  features/
    authentication/{screens,components,hooks,services,schemas,types}/
    orders/{screens,components,hooks,services,storage,types}/
    orders/index.ts
  shared/{ui,api,storage,platform,hooks,utils}/
  assets/
tests/{unit,integration,e2e}/
```
Respect framework-native routing (including file-based routing); create folders only when needed.

## Responsibilities and dependencies
App owns navigation, lifecycle coordination and providers. Features own screens, business interactions, feature state and API operations. Shared owns generic UI, HTTP, secure storage abstractions and platform adapters. App imports public feature APIs; features import shared; shared never imports features or app. Avoid deep cross-feature imports and cycles. Keep platform-specific code behind focused interfaces or platform file suffixes.

## Example (React Native)
```tsx
// features/orders/index.ts
export { OrdersScreen } from './screens/OrdersScreen';
// app/navigation/OrdersRoute.tsx
import { OrdersScreen } from '@/features/orders';
export function OrdersRoute() {
  return <OrdersScreen />;
}
```
Feature hooks coordinate requests and state; screens render loading, empty, error, offline and success states. Navigation parameters should be typed and validated; do not pass secrets or large mutable objects between screens.

## Offline, lifecycle and security
Preserve unsent user input. Distinguish network failure from server rejection. For offline mutations, define durable queue, idempotency, retry limits, conflict handling and user-visible status only when required. Handle background/foreground transitions, cancellation and stale responses. Request permissions just in time and handle denial. Store credentials in platform secure storage, not ordinary preferences; redact logs. Server authorization remains authoritative.

## Avoid
Business rules in navigation, duplicate API clients, global state for every screen, uncontrolled retries, silent data loss, unsafe local storage and assuming Android/iOS behave identically.

## Tests and enforcement
Unit-test feature logic and validation; integration-test storage, API and navigation; simulate offline, reconnect, permission denial, backgrounding and duplicate submissions; test accessibility and critical journeys on supported platforms. Verify builds independently and enforce import boundaries.

## Review checklist
- [ ] Feature boundaries and navigation ownership are clear.
- [ ] Pending input survives recoverable failures.
- [ ] Permissions and sensitive storage are handled safely.
- [ ] Platform differences and lifecycle are covered.
- [ ] Actual device/emulator evidence is recorded when available.

See [React Native](../../standards/react-native.md), [security](../../skills/security/SKILL.md) and [testing](../../skills/testing/SKILL.md).
