# @forgeax/engine/ui/decoder

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 11 个导出

```ts
import { ... } from '@forgeax/engine/ui/decoder';
```

## 导出符号

### createUiLoader

- **类型**: `function`
- **签名**: `() => UiLoader`

### UI_BROWSER_EXTENSIONS

- **类型**: `const`
- **签名**: `readonly ["css", "backdrop-filter"]`
- **说明**: Explicit browser requirements; these never widen the portable native profile.

### UiAsset

- **类型**: `interface`
- **签名**: `interface UiAsset { guid; html; css; browserExtensions?; sourcePath?; resources?; localization?; actions? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `html` | 是 | `string` |
| `css` | 是 | `string` |
| `browserExtensions` | 否 | `readonly UiBrowserExtension[]` |
| `sourcePath` | 否 | `string` |
| `resources` | 否 | `Readonly<Record<string, UiResource>>` |
| `localization` | 否 | `UiLocalization` |
| `actions` | 否 | `Readonly<Record<string, string>>` |

### uiAssetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<UiAsset, "ui">`

### UiBrowserExtension

- **类型**: `type`
- **签名**: `type UiBrowserExtension = (typeof UI_BROWSER_EXTENSIONS)[number]`

### UiError

- **类型**: `type`
- **签名**: `type UiError = | UiFailure<'inspection-failed', { readonly message: string; readonly cause?: unknown }> | UiFailure< 'ui-resource-invalid', { readonly message: string; readonly cause?: unknown; reado…`

### UiErrorCode

- **类型**: `type`
- **签名**: `type UiErrorCode = UiError['code']`

### UiLoader

- **类型**: `interface`
- **签名**: `interface UiLoader { load; decode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `load` | 是 | `(payload: unknown) => UiResult<UiAsset>` |
| `decode` | 是 | `(input: AssetDecoderInput<UiAsset>) => Promise<Result<UiAsset, AssetLoadError>>` |

### UiLoaderInput

- **类型**: `interface`
- **签名**: `interface UiLoaderInput { guid; kind; payload; refs; streams?; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `kind` | 是 | `string` |
| `payload` | 是 | `unknown` |
| `refs` | 是 | `readonly string[]` |
| `streams` | 否 | `Readonly< Record<string, { readonly descriptor: { readonly mediaType: string }; readonly url: strin…` |
| `artifacts` | 是 | `Readonly< Record< string, { readonly descriptor: { readonly mediaType: string }; readonly bytes: Ui…` |

### UiResource

- **类型**: `type`
- **签名**: `type UiResource = | { readonly mediaType: string; readonly bytes: Uint8Array } | { readonly mediaType: string; readonly url: string }`

### UiResult

- **类型**: `type`
- **签名**: `type UiResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: UiError }`
