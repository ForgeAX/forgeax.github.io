# @forgeax/engine/ui/preview

> ForgeAX Engine 0.7.0 · Tier: `game` · 21 exports

```ts
import { ... } from '@forgeax/engine/ui/preview';
```

## Exports

### captureUiPreview

- **Kind**: `function`
- **Signature**: `(session: UiPreviewSession, adapter: UiPreviewCaptureAdapter) => Promise<UiResult<UiPreviewCapture>>`
- **Summary**: Capture a mounted preview only after every readiness and failure gate passes.

### createDomPartScenario

- **Kind**: `function`
- **Signature**: `(options: DomPartScenarioOptions) => UiPreviewScenario`
- **Summary**: Build a small development-time scenario from the public data-ui-part seam.

### createUiPreviewSession

- **Kind**: `function`
- **Signature**: `(options: UiPreviewSessionOptions) => UiPreviewSession`

### DomPartScenarioOptions

- **Kind**: `interface`
- **Signature**: `interface DomPartScenarioOptions { requiredParts; prepare? }`

| Member | Required | Type |
|---|---|---|
| `requiredParts` | yes | `readonly string[]` |
| `prepare` | no | `( context: UiPreviewScenarioContext, parts: Readonly<Record<string, Element>>, ) => UiResult<UiPrev…` |

### UiPreviewAssetChanged

- **Kind**: `interface`
- **Signature**: `interface UiPreviewAssetChanged { guids; sourcePath; revision }`

| Member | Required | Type |
|---|---|---|
| `guids` | yes | `readonly string[]` |
| `sourcePath` | yes | `string` |
| `revision` | yes | `number` |

### UiPreviewAssetChangeSubscription

- **Kind**: `type`
- **Signature**: `type UiPreviewAssetChangeSubscription = ( listener: (change: UiPreviewAssetChanged) => Promise<UiResult<UiInstance | null>>, ) => () => void`

### UiPreviewAssetReadResult

- **Kind**: `type`
- **Signature**: `type UiPreviewAssetReadResult = | UiResult<UiAsset> | { readonly ok: false; readonly error: ImportError }`

### UiPreviewCapture

- **Kind**: `interface`
- **Signature**: `interface UiPreviewCapture { png; evidence }`
- **Summary**: Successful capture payload.

| Member | Required | Type |
|---|---|---|
| `png` | yes | `Uint8Array` |
| `evidence` | yes | `UiPreviewCaptureEvidence` |

### UiPreviewCaptureAdapter

- **Kind**: `interface`
- **Signature**: `interface UiPreviewCaptureAdapter { viewport; deviceScaleFactor; readiness; freezeClock; screenshot }`
- **Summary**: Browser capability seam; the engine does not depend on Playwright types.

| Member | Required | Type |
|---|---|---|
| `viewport` | yes | `UiPreviewViewport` |
| `deviceScaleFactor` | yes | `number` |
| `readiness` | yes | `() => UiPreviewCaptureReadiness \| Promise<UiPreviewCaptureReadiness>` |
| `freezeClock` | yes | `() => UiPreviewCaptureClockResult \| Promise<UiPreviewCaptureClockResult>` |
| `screenshot` | yes | `() => \| Uint8Array \| ArrayBuffer \| Blob \| UiResult<Uint8Array> \| Promise<Uint8Array \| ArrayBuffer \|…` |

### UiPreviewCaptureEvidence

- **Kind**: `interface`
- **Signature**: `interface UiPreviewCaptureEvidence { viewport; deviceScaleFactor; clock; scenario; parts; dom; resources; lifecycle }`
- **Summary**: Serializable behavior evidence paired atomically with one PNG.

| Member | Required | Type |
|---|---|---|
| `viewport` | yes | `UiPreviewViewport` |
| `deviceScaleFactor` | yes | `number` |
| `clock` | yes | `UiPreviewClock` |
| `scenario` | yes | `{ readonly ready: boolean }` |
| `parts` | yes | `readonly string[]` |
| `dom` | yes | `{ readonly hostCount: number; readonly html: string; readonly focused: boolean; }` |
| `resources` | yes | `{ readonly fonts: boolean; readonly images: number; readonly failures: readonly string[]; }` |
| `lifecycle` | yes | `{ readonly state: UiPreviewSession['state']; readonly disposed: boolean; }` |

### UiPreviewCaptureFailures

- **Kind**: `interface`
- **Signature**: `interface UiPreviewCaptureFailures { console; page; request }`
- **Summary**: Browser failures that invalidate a capture even when the DOM is visible.

| Member | Required | Type |
|---|---|---|
| `console` | yes | `readonly string[]` |
| `page` | yes | `readonly string[]` |
| `request` | yes | `readonly string[]` |

### UiPreviewCaptureReadiness

- **Kind**: `interface`
- **Signature**: `interface UiPreviewCaptureReadiness { viewport; deviceScale; fonts; resources; scenario; clock; failures }`
- **Summary**: All gates that must be true before an adapter may produce PNG bytes.

| Member | Required | Type |
|---|---|---|
| `viewport` | yes | `boolean` |
| `deviceScale` | yes | `boolean` |
| `fonts` | yes | `boolean` |
| `resources` | yes | `boolean` |
| `scenario` | yes | `boolean` |
| `clock` | yes | `boolean` |
| `failures` | yes | `UiPreviewCaptureFailures` |

### UiPreviewClock

- **Kind**: `interface`
- **Signature**: `interface UiPreviewClock { timeMs }`
- **Summary**: The animation time frozen by the browser adapter for this capture.

| Member | Required | Type |
|---|---|---|
| `timeMs` | yes | `number` |

### UiPreviewRect

- **Kind**: `interface`
- **Signature**: `interface UiPreviewRect { x?; y?; width; height }`

| Member | Required | Type |
|---|---|---|
| `x` | no | `number` |
| `y` | no | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### UiPreviewScenario

- **Kind**: `interface`
- **Signature**: `interface UiPreviewScenario { requiredParts; prepare }`

| Member | Required | Type |
|---|---|---|
| `requiredParts` | yes | `readonly string[]` |
| `prepare` | yes | `( context: UiPreviewScenarioContext, ) => UiResult<UiPreviewScenarioReady> \| Promise<UiResult<UiPre…` |

### UiPreviewScenarioContext

- **Kind**: `interface`
- **Signature**: `interface UiPreviewScenarioContext { instance; signal }`

| Member | Required | Type |
|---|---|---|
| `instance` | yes | `UiInstance` |
| `signal` | yes | `AbortSignal` |

### UiPreviewScenarioReady

- **Kind**: `interface`
- **Signature**: `interface UiPreviewScenarioReady { parts; ready }`

| Member | Required | Type |
|---|---|---|
| `parts` | yes | `Readonly<Record<string, Element>>` |
| `ready` | yes | `true` |

### UiPreviewSession

- **Kind**: `interface`
- **Signature**: `interface UiPreviewSession { guid; state; instance; open; rebuild; retry; handleAssetChanged; subscribeToAssetChanges, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `state` | yes | `UiPreviewState` |
| `instance` | yes | `UiInstance \| null` |
| `open` | yes | `() => Promise<UiResult<UiInstance>>` |
| `rebuild` | yes | `() => Promise<UiResult<UiInstance>>` |
| `retry` | yes | `() => Promise<UiResult<UiInstance>>` |
| `handleAssetChanged` | yes | `(change: UiPreviewAssetChanged) => Promise<UiResult<UiInstance \| null>>` |
| `subscribeToAssetChanges` | yes | `(subscribe: UiPreviewAssetChangeSubscription) => () => void` |
| `dispose` | yes | `() => UiResult<void>` |

### UiPreviewSessionOptions

- **Kind**: `interface`
- **Signature**: `interface UiPreviewSessionOptions { guid; readAsset; root; rect; layer?; onAction?; scenario?; scenarioTimeoutMs? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `readAsset` | yes | `(guid: string) => Promise<UiPreviewAssetReadResult>` |
| `root` | yes | `HTMLElement` |
| `rect` | yes | `UiPreviewRect` |
| `layer` | no | `number` |
| `onAction` | no | `(name: string, event: Event) => void` |
| `scenario` | no | `UiPreviewScenario` |
| `scenarioTimeoutMs` | no | `number` |

### UiPreviewState

- **Kind**: `type`
- **Signature**: `type UiPreviewState = 'loading' | 'mounted' | 'rebuilding' | 'failed' | 'disposed'`

### UiPreviewViewport

- **Kind**: `interface`
- **Signature**: `interface UiPreviewViewport { width; height }`
- **Summary**: Fixed browser viewport used as part of deterministic capture evidence.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
