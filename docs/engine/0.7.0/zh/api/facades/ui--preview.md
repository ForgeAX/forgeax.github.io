# @forgeax/engine/ui/preview

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 21 个导出

```ts
import { ... } from '@forgeax/engine/ui/preview';
```

## 导出符号

### captureUiPreview

- **类型**: `function`
- **签名**: `(session: UiPreviewSession, adapter: UiPreviewCaptureAdapter) => Promise<UiResult<UiPreviewCapture>>`
- **说明**: Capture a mounted preview only after every readiness and failure gate passes.

### createDomPartScenario

- **类型**: `function`
- **签名**: `(options: DomPartScenarioOptions) => UiPreviewScenario`
- **说明**: Build a small development-time scenario from the public data-ui-part seam.

### createUiPreviewSession

- **类型**: `function`
- **签名**: `(options: UiPreviewSessionOptions) => UiPreviewSession`

### DomPartScenarioOptions

- **类型**: `interface`
- **签名**: `interface DomPartScenarioOptions { requiredParts; prepare? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requiredParts` | 是 | `readonly string[]` |
| `prepare` | 否 | `( context: UiPreviewScenarioContext, parts: Readonly<Record<string, Element>>, ) => UiResult<UiPrev…` |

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

### UiPreviewAssetReadResult

- **类型**: `type`
- **签名**: `type UiPreviewAssetReadResult = | UiResult<UiAsset> | { readonly ok: false; readonly error: ImportError }`

### UiPreviewCapture

- **类型**: `interface`
- **签名**: `interface UiPreviewCapture { png; evidence }`
- **说明**: Successful capture payload.

| 成员 | 必填 | 类型 |
|---|---|---|
| `png` | 是 | `Uint8Array` |
| `evidence` | 是 | `UiPreviewCaptureEvidence` |

### UiPreviewCaptureAdapter

- **类型**: `interface`
- **签名**: `interface UiPreviewCaptureAdapter { viewport; deviceScaleFactor; readiness; freezeClock; screenshot }`
- **说明**: Browser capability seam; the engine does not depend on Playwright types.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewport` | 是 | `UiPreviewViewport` |
| `deviceScaleFactor` | 是 | `number` |
| `readiness` | 是 | `() => UiPreviewCaptureReadiness \| Promise<UiPreviewCaptureReadiness>` |
| `freezeClock` | 是 | `() => UiPreviewCaptureClockResult \| Promise<UiPreviewCaptureClockResult>` |
| `screenshot` | 是 | `() => \| Uint8Array \| ArrayBuffer \| Blob \| UiResult<Uint8Array> \| Promise<Uint8Array \| ArrayBuffer \|…` |

### UiPreviewCaptureEvidence

- **类型**: `interface`
- **签名**: `interface UiPreviewCaptureEvidence { viewport; deviceScaleFactor; clock; scenario; parts; dom; resources; lifecycle }`
- **说明**: Serializable behavior evidence paired atomically with one PNG.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewport` | 是 | `UiPreviewViewport` |
| `deviceScaleFactor` | 是 | `number` |
| `clock` | 是 | `UiPreviewClock` |
| `scenario` | 是 | `{ readonly ready: boolean }` |
| `parts` | 是 | `readonly string[]` |
| `dom` | 是 | `{ readonly hostCount: number; readonly html: string; readonly focused: boolean; }` |
| `resources` | 是 | `{ readonly fonts: boolean; readonly images: number; readonly failures: readonly string[]; }` |
| `lifecycle` | 是 | `{ readonly state: UiPreviewSession['state']; readonly disposed: boolean; }` |

### UiPreviewCaptureFailures

- **类型**: `interface`
- **签名**: `interface UiPreviewCaptureFailures { console; page; request }`
- **说明**: Browser failures that invalidate a capture even when the DOM is visible.

| 成员 | 必填 | 类型 |
|---|---|---|
| `console` | 是 | `readonly string[]` |
| `page` | 是 | `readonly string[]` |
| `request` | 是 | `readonly string[]` |

### UiPreviewCaptureReadiness

- **类型**: `interface`
- **签名**: `interface UiPreviewCaptureReadiness { viewport; deviceScale; fonts; resources; scenario; clock; failures }`
- **说明**: All gates that must be true before an adapter may produce PNG bytes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewport` | 是 | `boolean` |
| `deviceScale` | 是 | `boolean` |
| `fonts` | 是 | `boolean` |
| `resources` | 是 | `boolean` |
| `scenario` | 是 | `boolean` |
| `clock` | 是 | `boolean` |
| `failures` | 是 | `UiPreviewCaptureFailures` |

### UiPreviewClock

- **类型**: `interface`
- **签名**: `interface UiPreviewClock { timeMs }`
- **说明**: The animation time frozen by the browser adapter for this capture.

| 成员 | 必填 | 类型 |
|---|---|---|
| `timeMs` | 是 | `number` |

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

### UiPreviewViewport

- **类型**: `interface`
- **签名**: `interface UiPreviewViewport { width; height }`
- **说明**: Fixed browser viewport used as part of deterministic capture evidence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
