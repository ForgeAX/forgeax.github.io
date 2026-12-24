# @forgeax/engine/ui/decoder

> ForgeAX Engine 0.7.2 · Tier: `game` · 11 exports

```ts
import { ... } from '@forgeax/engine/ui/decoder';
```

## Exports

### createUiLoader

- **Kind**: `function`
- **Signature**: `() => UiLoader`

### UI_BROWSER_EXTENSIONS

- **Kind**: `const`
- **Signature**: `readonly ["css", "backdrop-filter"]`
- **Summary**: Explicit browser requirements; these never widen the portable native profile.

### UiAsset

- **Kind**: `interface`
- **Signature**: `interface UiAsset { guid; html; css; browserExtensions?; sourcePath?; resources?; localization?; actions? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `html` | yes | `string` |
| `css` | yes | `string` |
| `browserExtensions` | no | `readonly UiBrowserExtension[]` |
| `sourcePath` | no | `string` |
| `resources` | no | `Readonly<Record<string, UiResource>>` |
| `localization` | no | `UiLocalization` |
| `actions` | no | `Readonly<Record<string, string>>` |

### uiAssetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<UiAsset, "ui">`

### UiBrowserExtension

- **Kind**: `type`
- **Signature**: `type UiBrowserExtension = (typeof UI_BROWSER_EXTENSIONS)[number]`

### UiError

- **Kind**: `type`
- **Signature**: `type UiError = | UiFailure<'inspection-failed', { readonly message: string; readonly cause?: unknown }> | UiFailure< 'ui-resource-invalid', { readonly message: string; readonly cause?: unknown; reado…`

### UiErrorCode

- **Kind**: `type`
- **Signature**: `type UiErrorCode = UiError['code']`

### UiLoader

- **Kind**: `interface`
- **Signature**: `interface UiLoader { load; decode }`

| Member | Required | Type |
|---|---|---|
| `load` | yes | `(payload: unknown) => UiResult<UiAsset>` |
| `decode` | yes | `(input: AssetDecoderInput<UiAsset>) => Promise<Result<UiAsset, AssetLoadError>>` |

### UiLoaderInput

- **Kind**: `interface`
- **Signature**: `interface UiLoaderInput { guid; kind; payload; refs; streams?; artifacts }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `kind` | yes | `string` |
| `payload` | yes | `unknown` |
| `refs` | yes | `readonly string[]` |
| `streams` | no | `Readonly< Record<string, { readonly descriptor: { readonly mediaType: string }; readonly url: strin…` |
| `artifacts` | yes | `Readonly< Record< string, { readonly descriptor: { readonly mediaType: string }; readonly bytes: Ui…` |

### UiResource

- **Kind**: `type`
- **Signature**: `type UiResource = | { readonly mediaType: string; readonly bytes: Uint8Array } | { readonly mediaType: string; readonly url: string }`

### UiResult

- **Kind**: `type`
- **Signature**: `type UiResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: UiError }`
