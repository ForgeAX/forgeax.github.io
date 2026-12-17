# @forgeax/engine/ui

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 27 个导出

```ts
import { ... } from '@forgeax/engine/ui';
```

## 导出符号

### createUiLoader

- **类型**: `function`
- **签名**: `() => UiLoader`

### createUiPreviewSession

- **类型**: `function`
- **签名**: `(options: UiPreviewSessionOptions) => UiPreviewSession`

### inspectUi

- **类型**: `function`
- **签名**: `(root: HTMLElement | null | undefined, request?: UiInspectionRequest, reader?: UiInspectionReader) => UiResult<UiInspection>`
- **说明**: Synchronous, bounded observation of actual DOM/Blitz nodes, including open shadows.

### MountOptions

- **类型**: `interface`
- **签名**: `interface MountOptions { root; layer; onAction? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `HTMLElement` |
| `layer` | 是 | `number` |
| `onAction` | 否 | `(name: string, event: Event) => void` |

### mountUi

- **类型**: `function`
- **签名**: `(asset: UiAsset, options: MountOptions) => UiResult<UiInstance>`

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

### UiInspection

- **类型**: `interface`
- **签名**: `interface UiInspection { nodes; visited; truncated; focused; hit }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodes` | 是 | `readonly UiInspectionNode[]` |
| `visited` | 是 | `number` |
| `truncated` | 是 | `boolean` |
| `focused` | 是 | `string \| null` |
| `hit` | 是 | `string \| null` |

### UiInspectionNode

- **类型**: `interface`
- **签名**: `interface UiInspectionNode { path; tag; attributes; text; source; rect; scroll; style, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `tag` | 是 | `string` |
| `attributes` | 是 | `Readonly<Record<string, string>>` |
| `text` | 是 | `string` |
| `source` | 是 | `{ readonly guid: string \| null; readonly path: string \| null } \| null` |
| `rect` | 是 | `{ readonly x: number; readonly y: number; readonly width: number; readonly height: number; }` |
| `scroll` | 是 | `{ readonly left: number; readonly top: number; readonly width: number; readonly height: number; rea…` |
| `style` | 是 | `Readonly<Record<string, string>>` |
| `control` | 否 | `{ readonly value: string; readonly disabled: boolean; readonly validity: Pick< ValidityState, 'vali…` |

### UiInspectionReader

- **类型**: `interface`
- **签名**: `interface UiInspectionReader { getComputedStyle; elementFromPoint }`
- **说明**: These functions read the receiving document, never a retained DOM projection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getComputedStyle` | 是 | `(element: Element) => Pick<CSSStyleDeclaration, 'getPropertyValue'>` |
| `elementFromPoint` | 是 | `(x: number, y: number) => Element \| null` |

### UiInspectionRequest

- **类型**: `interface`
- **签名**: `interface UiInspectionRequest { selector?; styles?; limit?; point? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `selector` | 否 | `string` |
| `styles` | 否 | `readonly string[]` |
| `limit` | 否 | `number` |
| `point` | 否 | `{ readonly x: number; readonly y: number }` |

### UiInstance

- **类型**: `interface`
- **签名**: `interface UiInstance { host; signal; resourceUrl; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `host` | 是 | `HTMLElement` |
| `signal` | 是 | `AbortSignal` |
| `resourceUrl` | 是 | `(reference: string) => UiResult<string>` |
| `dispose` | 是 | `() => void` |

### UiPreviewAssetChanged

- **类型**: `interface`
- **签名**: `interface UiPreviewAssetChanged { guids; sourcePath; revision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guids` | 是 | `readonly string[]` |
| `sourcePath` | 是 | `string` |
| `revision` | 是 | `number` |

### UiPreviewAssetChangeSubscription

- **类型**: `type`
- **签名**: `type UiPreviewAssetChangeSubscription = ( listener: (change: UiPreviewAssetChanged) => Promise<UiResult<UiInstance | null>>, ) => () => void`

### UiPreviewRect

- **类型**: `interface`
- **签名**: `interface UiPreviewRect { x?; y?; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 否 | `number` |
| `y` | 否 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### UiPreviewScenario

- **类型**: `interface`
- **签名**: `interface UiPreviewScenario { requiredParts; prepare }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requiredParts` | 是 | `readonly string[]` |
| `prepare` | 是 | `( context: UiPreviewScenarioContext, ) => UiResult<UiPreviewScenarioReady> \| Promise<UiResult<UiPre…` |

### UiPreviewScenarioContext

- **类型**: `interface`
- **签名**: `interface UiPreviewScenarioContext { instance; signal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instance` | 是 | `UiInstance` |
| `signal` | 是 | `AbortSignal` |

### UiPreviewScenarioReady

- **类型**: `interface`
- **签名**: `interface UiPreviewScenarioReady { parts; ready }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parts` | 是 | `Readonly<Record<string, Element>>` |
| `ready` | 是 | `true` |

### UiPreviewSession

- **类型**: `interface`
- **签名**: `interface UiPreviewSession { guid; state; instance; open; rebuild; retry; handleAssetChanged; subscribeToAssetChanges, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `state` | 是 | `UiPreviewState` |
| `instance` | 是 | `UiInstance \| null` |
| `open` | 是 | `() => Promise<UiResult<UiInstance>>` |
| `rebuild` | 是 | `() => Promise<UiResult<UiInstance>>` |
| `retry` | 是 | `() => Promise<UiResult<UiInstance>>` |
| `handleAssetChanged` | 是 | `(change: UiPreviewAssetChanged) => Promise<UiResult<UiInstance \| null>>` |
| `subscribeToAssetChanges` | 是 | `(subscribe: UiPreviewAssetChangeSubscription) => () => void` |
| `dispose` | 是 | `() => UiResult<void>` |

### UiPreviewSessionOptions

- **类型**: `interface`
- **签名**: `interface UiPreviewSessionOptions { guid; readAsset; root; rect; layer?; onAction?; scenario?; scenarioTimeoutMs? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `readAsset` | 是 | `(guid: string) => Promise<UiPreviewAssetReadResult>` |
| `root` | 是 | `HTMLElement` |
| `rect` | 是 | `UiPreviewRect` |
| `layer` | 否 | `number` |
| `onAction` | 否 | `(name: string, event: Event) => void` |
| `scenario` | 否 | `UiPreviewScenario` |
| `scenarioTimeoutMs` | 否 | `number` |

### UiPreviewState

- **类型**: `type`
- **签名**: `type UiPreviewState = 'loading' | 'mounted' | 'rebuilding' | 'failed' | 'disposed'`

### UiResource

- **类型**: `type`
- **签名**: `type UiResource = | { readonly mediaType: string; readonly bytes: Uint8Array } | { readonly mediaType: string; readonly url: string }`

### UiResult

- **类型**: `type`
- **签名**: `type UiResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: UiError }`
