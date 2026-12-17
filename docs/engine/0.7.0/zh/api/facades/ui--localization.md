# @forgeax/engine/ui/localization

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 4 个导出

```ts
import { ... } from '@forgeax/engine/ui/localization';
```

## 导出符号

### bindUiLocalization

- **类型**: `function`
- **签名**: `(ui: UiInstance, instance: i18n, render: (t: TFunction) => void) => () => void`
- **说明**: The game owns text/attribute semantics; the UI signal owns subscriptions.

### createUiLocalization

- **类型**: `function`
- **签名**: `(asset: UiAsset, options: { readonly lng: string; readonly onMissingKey?: (lngs: readonly string[], ns: string, key: string) => void; }) => Promise<UiResult<i18n>>`
- **说明**: Each call owns a native i18next instance; no singleton, backend or network.

### refreshUiLocalization

- **类型**: `function`
- **签名**: `(instance: i18n, asset: UiAsset) => Promise<UiResult<void>>`
- **说明**: Adopt a validated new asset revision atomically; removed keys do not survive.

### UiLocalization

- **类型**: `interface`
- **签名**: `interface UiLocalization { fallbackLng; defaultNS; resources }`
- **说明**: i18next JSON v4 resources, embedded in the owning UI payload.

| 成员 | 必填 | 类型 |
|---|---|---|
| `fallbackLng` | 是 | `string` |
| `defaultNS` | 是 | `string` |
| `resources` | 是 | `Resource` |
