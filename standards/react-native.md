# react-native

Use platform-aware components, safe areas, accessible touch targets and stable navigation. Handle offline, retries, permissions and lifecycle. Verify Android/iOS separately when applicable.

Follow existing project conventions unless an approved change is required. Verify with relevant lint, tests and build.

## Practical guidance
Respect lifecycle, navigation, accessibility and secure storage; handle offline recovery.

## Examples
Avoid:
```text
await AsyncStorage.setItem('accessToken', token);
```
Prefer:
```text
await secureTokenStore.set(token);
```
Illustrative excerpts; adapt to project types and installed versions.

## Review checklist
- [ ] Check permissions, offline recovery and supported platform builds.
- [ ] Preserve selected architecture and public contracts.
- [ ] Record actual validation outcomes and exceptions.
