# @forgeax/engine/ui/localization

> ForgeAX Engine 0.7.2 · Tier: `game` · 4 exports

```ts
import { ... } from '@forgeax/engine/ui/localization';
```

## Exports

### bindUiLocalization

- **Kind**: `function`
- **Signature**: `(ui: UiInstance, instance: i18n, render: (t: TFunction) => void) => () => void`
- **Summary**: The game owns text/attribute semantics; the UI signal owns subscriptions.

### createUiLocalization

- **Kind**: `function`
- **Signature**: `(asset: UiAsset, options: { readonly lng: string; readonly onMissingKey?: (lngs: readonly string[], ns: string, key: string) => void; }) => Promise<UiResult<i18n>>`
- **Summary**: Each call owns a native i18next instance; no singleton, backend or network.

### refreshUiLocalization

- **Kind**: `function`
- **Signature**: `(instance: i18n, asset: UiAsset) => Promise<UiResult<void>>`
- **Summary**: Adopt a validated new asset revision atomically; removed keys do not survive.

### UiLocalization

- **Kind**: `interface`
- **Signature**: `interface UiLocalization { fallbackLng; defaultNS; resources }`
- **Summary**: i18next JSON v4 resources, embedded in the owning UI payload.

| Member | Required | Type |
|---|---|---|
| `fallbackLng` | yes | `string` |
| `defaultNS` | yes | `string` |
| `resources` | yes | `Resource` |
