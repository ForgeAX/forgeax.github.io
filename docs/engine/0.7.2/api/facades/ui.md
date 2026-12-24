# @forgeax/engine/ui

> ForgeAX Engine 0.7.2 · Tier: `game` · 17 exports

```ts
import { ... } from '@forgeax/engine/ui';
```

## Exports

### createUiLoader

- **Kind**: `function`
- **Signature**: `() => UiLoader`

### inspectUi

- **Kind**: `function`
- **Signature**: `(root: HTMLElement | null | undefined, request?: UiInspectionRequest, reader?: UiInspectionReader) => UiResult<UiInspection>`
- **Summary**: Synchronous, bounded observation of actual DOM/Blitz nodes, including open shadows.

### MountOptions

- **Kind**: `interface`
- **Signature**: `interface MountOptions { root; layer; onAction? }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `HTMLElement` |
| `layer` | yes | `number` |
| `onAction` | no | `(name: string, event: Event) => void` |

### mountUi

- **Kind**: `function`
- **Signature**: `(asset: UiAsset, options: MountOptions) => UiResult<UiInstance>`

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

### UiInspection

- **Kind**: `interface`
- **Signature**: `interface UiInspection { nodes; visited; truncated; focused; hit }`

| Member | Required | Type |
|---|---|---|
| `nodes` | yes | `readonly UiInspectionNode[]` |
| `visited` | yes | `number` |
| `truncated` | yes | `boolean` |
| `focused` | yes | `string \| null` |
| `hit` | yes | `string \| null` |

### UiInspectionNode

- **Kind**: `interface`
- **Signature**: `interface UiInspectionNode { path; tag; attributes; text; source; rect; scroll; style, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `tag` | yes | `string` |
| `attributes` | yes | `Readonly<Record<string, string>>` |
| `text` | yes | `string` |
| `source` | yes | `{ readonly guid: string \| null; readonly path: string \| null } \| null` |
| `rect` | yes | `{ readonly x: number; readonly y: number; readonly width: number; readonly height: number; }` |
| `scroll` | yes | `{ readonly left: number; readonly top: number; readonly width: number; readonly height: number; rea…` |
| `style` | yes | `Readonly<Record<string, string>>` |
| `control` | no | `{ readonly value: string; readonly disabled: boolean; readonly validity: Pick< ValidityState, 'vali…` |

### UiInspectionReader

- **Kind**: `interface`
- **Signature**: `interface UiInspectionReader { getComputedStyle; elementFromPoint }`
- **Summary**: These functions read the receiving document, never a retained DOM projection.

| Member | Required | Type |
|---|---|---|
| `getComputedStyle` | yes | `(element: Element) => Pick<CSSStyleDeclaration, 'getPropertyValue'>` |
| `elementFromPoint` | yes | `(x: number, y: number) => Element \| null` |

### UiInspectionRequest

- **Kind**: `interface`
- **Signature**: `interface UiInspectionRequest { selector?; styles?; limit?; point? }`

| Member | Required | Type |
|---|---|---|
| `selector` | no | `string` |
| `styles` | no | `readonly string[]` |
| `limit` | no | `number` |
| `point` | no | `{ readonly x: number; readonly y: number }` |

### UiInstance

- **Kind**: `interface`
- **Signature**: `interface UiInstance { host; signal; resourceUrl; dispose }`

| Member | Required | Type |
|---|---|---|
| `host` | yes | `HTMLElement` |
| `signal` | yes | `AbortSignal` |
| `resourceUrl` | yes | `(reference: string) => UiResult<string>` |
| `dispose` | yes | `() => void` |

### UiResource

- **Kind**: `type`
- **Signature**: `type UiResource = | { readonly mediaType: string; readonly bytes: Uint8Array } | { readonly mediaType: string; readonly url: string }`

### UiResult

- **Kind**: `type`
- **Signature**: `type UiResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: UiError }`
