# @forgeax/engine/platform-native/web-compat

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 107 个导出

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native/web-compat';
```

## 导出符号

### attachGpuCapsProbe

- **类型**: `function`
- **签名**: `(el: Record<string, unknown>, probe: Record<string, unknown>) => Record<string, unknown>`

### bindNativeImeBridge

- **类型**: `function`
- **签名**: `(params: { readonly blitzUi: Pick<BlitzUi, "input">; readonly bridge: Pick<NativeBridgeTransport, "hasPlugin" | "invoke">; readonly enableUi: boolean; }) => () => void`

### BlitzUiOverlayController

- **类型**: `interface`
- **签名**: `interface BlitzUiOverlayController { uiDynTexId; feature; presentedFrames; uiOnlyPresentedFrames; activeCanvasLayerCount; beginTick; tick; resize, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uiDynTexId` | 是 | `DynamicTextureId` |
| `feature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `presentedFrames` | 是 | `number` |
| `uiOnlyPresentedFrames` | 是 | `number` |
| `activeCanvasLayerCount` | 是 | `number` |
| `beginTick` | 是 | `(nowMs: number) => void` |
| `tick` | 是 | `(nowMs: number) => void` |
| `resize` | 是 | `(width: number, height: number) => void` |
| `presentUiOnly` | 是 | `(nowMs?: number, force?: boolean) => boolean` |
| `dispose` | 是 | `() => void` |

### BlitzUiOverlayOptions

- **类型**: `interface`
- **签名**: `interface BlitzUiOverlayOptions { kernel; blitzUi; width; height; surfaceWidth?; surfaceHeight?; backdropSupported; surfaceFormat?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 是 | `NativeRenderKernelLike` |
| `blitzUi` | 是 | `BlitzUi` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `surfaceWidth` | 否 | `number` |
| `surfaceHeight` | 否 | `number` |
| `backdropSupported` | 是 | `boolean` |
| `surfaceFormat` | 否 | `GPUTextureFormat` |
| `uiOverlayStraight` | 否 | `boolean` |
| `clearColor` | 否 | `readonly [number, number, number, number]` |
| `passPrefix` | 否 | `string` |
| `onBeforeSync` | 否 | `(nowMs: number) => void` |

### BlitzUiResourceReaderParams

- **类型**: `interface`
- **签名**: `interface BlitzUiResourceReaderParams { origin; stylesheetUrl; bundlePathMarkers?; rewriteFileUrl?; allowedUiOrigins?; fetchExternal?; uiBundle; tryReadVfsAsset, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `string` |
| `stylesheetUrl` | 是 | `string` |
| `bundlePathMarkers` | 否 | `readonly string[] \| undefined` |
| `rewriteFileUrl` | 否 | `((strippedPath: string, origin: string) => string \| null) \| undefined` |
| `allowedUiOrigins` | 否 | `readonly string[] \| undefined` |
| `fetchExternal` | 否 | `ExternalUiResourceFetcher \| undefined` |
| `uiBundle` | 是 | `{ readonly read: (url: string) => Promise<Uint8Array> }` |
| `tryReadVfsAsset` | 是 | `(rel: string) => Uint8Array \| null` |
| `decoder` | 是 | `{ readonly decode: (bytes: Uint8Array) => string }` |
| `encoder` | 否 | `TextEncoder \| undefined` |

### BridgeRoutingContext

- **类型**: `interface`
- **签名**: `interface BridgeRoutingContext { blitzUi; kernel; window; viewport; mobile; enableUi; onMainCanvasResize?; onBridgeEvent? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blitzUi` | 是 | `Pick<BlitzUi, 'input' \| 'setSafeAreaInsets'> & Partial<Pick<BlitzUi, 'resize'>>` |
| `kernel` | 是 | `Pick<NativeRenderKernelLike, 'trimPoolTextures'>` |
| `window` | 是 | `EventTarget` |
| `viewport` | 是 | `NativeViewportState` |
| `mobile` | 是 | `boolean` |
| `enableUi` | 是 | `boolean` |
| `onMainCanvasResize` | 否 | `(w: number, h: number) => void` |
| `onBridgeEvent` | 否 | `(event: NativeWebHostBridgePayload) => void` |

### CompiledUiOriginRule

- **类型**: `interface`
- **签名**: `interface CompiledUiOriginRule { kind; host; port }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'exact' \| 'subdomain'` |
| `host` | 是 | `string` |
| `port` | 是 | `string` |

### compileUiOriginAllowlist

- **类型**: `function`
- **签名**: `(origins: readonly string[] | undefined) => readonly CompiledUiOriginRule[]`
- **说明**: Compiles a list of external UI origin rules into normalized, fail-closed matchers.

### createBlitzUiOverlayController

- **类型**: `function`
- **签名**: `(options: BlitzUiOverlayOptions) => BlitzUiOverlayController`

### createBlitzUiResourceReader

- **类型**: `function`
- **签名**: `(params: BlitzUiResourceReaderParams) => (url: string, signal?: AbortSignal) => Promise<Uint8Array>`
- **说明**: Creates the Blitz UI `resources.read(url, signal)` callback: 1.

### createGpuCapsProbe

- **类型**: `function`
- **签名**: `(stats: NativeGpuCapsStats) => Record<string, unknown>`

### createNativeCaptureController

- **类型**: `function`
- **签名**: `(options: NativeCaptureControllerOptions) => NativeCaptureController`

### createNativeDocumentProxy

- **类型**: `function`
- **签名**: `(options: CreateNativeDocumentProxyOptions) => Document`

### CreateNativeDocumentProxyOptions

- **类型**: `interface`
- **签名**: `interface CreateNativeDocumentProxyOptions { blitzUi; origin; gpuCapsProbe; getImageCtor; onIframeSrc?; onVideoElement?; getPointerLockElement?; exitPointerLock?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `blitzUi` | 是 | `Pick<BlitzUi, 'document' \| 'loadResources'> & Partial<Pick<BlitzUi, 'elementFromPoint'>>` |
| `origin` | 是 | `string` |
| `gpuCapsProbe` | 是 | `Record<string, unknown>` |
| `getImageCtor` | 是 | `() => (new (width?: number, height?: number) => unknown) \| null` |
| `onIframeSrc` | 否 | `NativeIframeSrcHandler` |
| `onVideoElement` | 否 | `(el: Record<string, unknown>) => void` |
| `getPointerLockElement` | 否 | `() => Element \| null` |
| `exitPointerLock` | 否 | `() => void` |
| `getFullscreenElement` | 否 | `() => Element \| null` |
| `fullscreenEnabled` | 否 | `boolean` |
| `exitFullscreen` | 否 | `() => Promise<void>` |
| `getHidden` | 否 | `() => boolean` |

### createNativeImageBitmapFactory

- **类型**: `function`
- **签名**: `(decodeRgba: RgbaImageDecoder) => (source: unknown, ...rest: unknown[]) => Promise<NativeImageBitmap>`

### createNativeIndexedDB

- **类型**: `function`
- **签名**: `(spi: NativeHostSpi) => { open(name: string, version?: number): MiniIdbRequest<NativeIdbDatabase>; deleteDatabase(name: string): MiniIdbRequest<void>; }`

### createNativeOpfsStorage

- **类型**: `function`
- **签名**: `(spi: NativeHostSpi) => { getDirectory(): Promise<NativeOpfsDirectoryHandle>; }`

### createNativeVfsFetch

- **类型**: `function`
- **签名**: `(options: CreateNativeVfsFetchOptions) => (input: unknown, init?: RequestInit) => Promise<Response>`

### CreateNativeVfsFetchOptions

- **类型**: `interface`
- **签名**: `interface CreateNativeVfsFetchOptions { spi; origin; bundlePathMarkers?; assetPrefixes?; rewriteFileUrl?; resolveUiBundlePath? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spi` | 是 | `Pick< NativeHostSpi, 'assetExists' \| 'readAsset' \| 'readAssetCandidatesAsync' \| 'httpRequest' >` |
| `origin` | 是 | `string` |
| `bundlePathMarkers` | 否 | `readonly string[]` |
| `assetPrefixes` | 否 | `readonly string[]` |
| `rewriteFileUrl` | 否 | `(strippedPath: string, origin: string) => string \| null` |
| `resolveUiBundlePath` | 否 | `(url: string) => string \| null` |

### createNativeWebHost

- **类型**: `function`
- **签名**: `(options?: CreateNativeWebHostOptions) => Promise<NativeWebHost>`

### CreateNativeWebHostOptions

- **类型**: `interface`
- **签名**: `interface CreateNativeWebHostOptions { origin?; windowTitle?; width?; height?; headless?; enableUi?; maxWorkers?; maxInFlight?, … (+25) }`

### createNativeWindowShim

- **类型**: `function`
- **签名**: `(options: CreateNativeWindowShimOptions) => NativeWindowShimHandle`

### CreateNativeWindowShimOptions

- **类型**: `interface`
- **签名**: `interface CreateNativeWindowShimOptions { target; spi; documentProxy; blitzDocument; getComputedStyle; viewport; initialUrl; mobile, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `Record<string, unknown>` |
| `spi` | 是 | `Pick<NativeHostSpi, 'platform' \| 'arch'>` |
| `documentProxy` | 是 | `Document` |
| `blitzDocument` | 是 | `EventTarget` |
| `getComputedStyle` | 是 | `(el: Element) => unknown` |
| `viewport` | 是 | `NativeViewportState` |
| `initialUrl` | 是 | `string` |
| `mobile` | 是 | `boolean` |
| `locale` | 否 | `string` |
| `languages` | 否 | `readonly string[]` |
| `userAgent` | 否 | `string` |
| `localStorage` | 是 | `unknown` |
| `fetchFn` | 是 | `unknown` |
| `createImageBitmapFn` | 是 | `unknown` |
| `imageBitmapCtor` | 是 | `unknown` |
| `imageCtor` | 是 | `unknown` |
| `xhrCtor` | 否 | `unknown` |
| `onClose` | 否 | `() => void` |

### createNativeXmlHttpRequestClass

- **类型**: `function`
- **签名**: `(fetchFn: (input: string, init?: RequestInit) => Promise<Response>) => NativeXmlHttpRequestConstructor`

### createOrderedDisposer

- **类型**: `function`
- **签名**: `(steps: readonly OrderedDisposeStep[], onBeforeDispose?: (error: unknown) => Promise<void> | void) => (error?: unknown) => Promise<void>`

### createVfsOkResponse

- **类型**: `function`
- **签名**: `(url: string, bytes: Uint8Array, owned?: boolean) => Response`

### createVfsRangeResponse

- **类型**: `function`
- **签名**: `(url: string, bytes: Uint8Array, rangeStart: number, rangeEnd: number, totalLength: number, owned?: boolean) => Response`

### cssEscape

- **类型**: `function`
- **签名**: `(...args: [value: string] | []) => string`
- **说明**: W3C CSSOM `CSS.escape(value)` implementation following https://drafts.csswg.org/cssom/#serialize-an-identifier.

### cssSupports

- **类型**: `function`
- **签名**: `(...args: [conditionText: string] | [property: string, value: string]) => boolean`
- **说明**: W3C CSS Conditional Rules `CSS.supports(property, value)` / `CSS.supports(conditionText)`.

### decodeBase64ToBytes

- **类型**: `function`
- **签名**: `(b64: string) => Uint8Array`

### DecodedRgbaImage

- **类型**: `interface`
- **签名**: `interface DecodedRgbaImage { width; height; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Uint8Array` |

### DOM_WINDOW_FORWARDED_EVENTS

- **类型**: `const`
- **签名**: `Set<string>`

### FallbackNumberFormat

- **类型**: `class`
- **签名**: `class FallbackNumberFormat { format(), resolvedOptions() }`

### FastChunkedTextDecoder

- **类型**: `class`
- **签名**: `class FastChunkedTextDecoder { decode() }`

### guessMimeType

- **类型**: `function`
- **签名**: `(url: string) => string`

### hasNativeCliFlag

- **类型**: `function`
- **签名**: `(args: readonly string[], name: string) => boolean`

### InstalledNativeGlobals

- **类型**: `interface`
- **签名**: `interface InstalledNativeGlobals { bridge; localStorage; workerPool; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bridge` | 是 | `NativeBridge` |
| `localStorage` | 是 | `NativeLocalStorage` |
| `workerPool` | 是 | `NativeWorkerPool` |
| `dispose` | 是 | `() => void` |

### installFastTextDecoder

- **类型**: `function`
- **签名**: `(target?: Record<string, unknown>) => TextDecoderLike`

### installNativeDomEventConstructors

- **类型**: `function`
- **签名**: `(target: Record<string, unknown>) => NativeDomEventConstructors`
- **说明**: Ensures all standard DOM Event constructors are installed on `target` (preserving any existing compliant host constructor) and returns the resolved constructor set.

### installNativeGlobals

- **类型**: `function`
- **签名**: `(options: InstallNativeGlobalsOptions) => InstalledNativeGlobals`

### InstallNativeGlobalsOptions

- **类型**: `interface`
- **签名**: `interface InstallNativeGlobalsOptions { spi; maxWorkers?; target? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spi` | 是 | `NativeHostSpi` |
| `maxWorkers` | 否 | `number` |
| `target` | 否 | `Record<string, unknown>` |

### installUiElementAnimatePolyfill

- **类型**: `function`
- **签名**: `() => void`

### installWebDomShims

- **类型**: `function`
- **签名**: `(options: InstallWebDomShimsOptions) => void`

### InstallWebDomShimsOptions

- **类型**: `interface`
- **签名**: `interface InstallWebDomShimsOptions { target; blitzUi?; createElement?; attachGpuCapsProbe?; getImageCtor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `Record<string, unknown>` |
| `blitzUi` | 否 | `Pick<BlitzUi, 'customElements' \| 'ResizeObserver'>` |
| `createElement` | 否 | `(tag: string) => Record<string, unknown>` |
| `attachGpuCapsProbe` | 否 | `(el: Record<string, unknown>) => Record<string, unknown>` |
| `getImageCtor` | 否 | `() => (new (width?: number, height?: number) => unknown) \| null` |

### isAllowedExternalUiUrl

- **类型**: `function`
- **签名**: `(url: string, rules: readonly CompiledUiOriginRule[]) => boolean`
- **说明**: Returns `true` iff `url` is a valid credential-free `https:` URL whose normalized origin matches at least one compiled rule in `rules`.

### MAX_EXTERNAL_UI_RESOURCE_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Hard upper bound (4 MiB) on any single externally fetched UI document or sub-resource.

### NativeCaptureController

- **类型**: `interface`
- **签名**: `interface NativeCaptureController { summary; reset; arm; attach; captureUiFallback }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `summary` | 是 | `string` |
| `reset` | 是 | `() => void` |
| `arm` | 是 | `(label: string) => void` |
| `attach` | 是 | `(renderer: NativeCaptureRendererLike \| undefined) => void` |
| `captureUiFallback` | 是 | `(label: string, nowMs?: number) => string` |

### NativeCaptureControllerOptions

- **类型**: `interface`
- **签名**: `interface NativeCaptureControllerOptions { kernel; spi; blitzUi?; getPixelSize }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 是 | `Pick<NativeRenderKernelLike, 'readbackTicketSync'>` |
| `spi` | 是 | `Pick<NativeHostSpi, 'writeDataAtomic'>` |
| `blitzUi` | 否 | `Pick<BlitzUi, 'paint'> & { readonly document?: { readonly documentElement?: { setAttribute?(name: s…` |
| `getPixelSize` | 是 | `() => { width: number; height: number }` |

### NativeCaptureRendererLike

- **类型**: `interface`
- **签名**: `interface NativeCaptureRendererLike { directHost? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `directHost` | 否 | `{ render?: (scene: unknown, camera: unknown, opts?: Record<string, unknown>) => unknown; }` |

### NativeCSS

- **类型**: `const`
- **签名**: `NativeCssNamespace`

### NativeCssNamespace

- **类型**: `interface`
- **签名**: `interface NativeCssNamespace { escape; supports }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `escape` | 是 | `typeof cssEscape` |
| `supports` | 是 | `typeof cssSupports` |

### NativeCSSStyleSheet

- **类型**: `class`
- **签名**: `class NativeCSSStyleSheet { replaceSync(), replace() }`

### NativeCustomEvent

- **类型**: `class`
- **签名**: `class NativeCustomEvent`

### NativeDomEventConstructors

- **类型**: `interface`
- **签名**: `interface NativeDomEventConstructors { Event; CustomEvent; UIEvent; KeyboardEvent; MouseEvent; PointerEvent; WheelEvent; FocusEvent, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `Event` | 是 | `typeof Event` |
| `CustomEvent` | 是 | `unknown` |
| `UIEvent` | 是 | `unknown` |
| `KeyboardEvent` | 是 | `unknown` |
| `MouseEvent` | 是 | `unknown` |
| `PointerEvent` | 是 | `unknown` |
| `WheelEvent` | 是 | `unknown` |
| `FocusEvent` | 是 | `unknown` |
| `TouchEvent` | 是 | `unknown` |
| `InputEvent` | 是 | `unknown` |

### NativeDOMException

- **类型**: `class`
- **签名**: `class NativeDOMException`

### NativeDOMRect

- **类型**: `class`
- **签名**: `class NativeDOMRect { fromRect() }`

### NativeDOMRectInit

- **类型**: `interface`
- **签名**: `interface NativeDOMRectInit { x?; y?; width?; height? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 否 | `number` |
| `y` | 否 | `number` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |

### NativeDOMRectReadOnly

- **类型**: `class`
- **签名**: `class NativeDOMRectReadOnly { toJSON(), fromRect() }`

### NativeExtensionMountSpec

- **类型**: `interface`
- **签名**: `interface NativeExtensionMountSpec { name; path?; cliArgName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `path` | 否 | `string` |
| `cliArgName` | 否 | `string` |

### NativeFocusEvent

- **类型**: `class`
- **签名**: `class NativeFocusEvent`

### NativeFocusEventInit

- **类型**: `interface`
- **签名**: `interface NativeFocusEventInit { relatedTarget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `relatedTarget` | 否 | `EventTarget \| null` |

### NativeGpuCapsStats

- **类型**: `interface`
- **签名**: `interface NativeGpuCapsStats { backendName; adapterName; textureCompressionBc?; textureCompressionEtc2?; textureCompressionAstc? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backendName` | 是 | `string` |
| `adapterName` | 是 | `string` |
| `textureCompressionBc` | 否 | `boolean` |
| `textureCompressionEtc2` | 否 | `boolean` |
| `textureCompressionAstc` | 否 | `boolean` |

### NativeHostGlobalsInfo

- **类型**: `interface`
- **签名**: `interface NativeHostGlobalsInfo { platform?; arch?; args?; assetRoot?; dataRoot?; v8Version?; requestExit? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 否 | `string` |
| `arch` | 否 | `string` |
| `args` | 否 | `readonly string[]` |
| `assetRoot` | 否 | `string` |
| `dataRoot` | 否 | `string` |
| `v8Version` | 否 | `string` |
| `requestExit` | 否 | `() => void` |

### NativeHTMLProgressElement

- **类型**: `class`
- **签名**: `class NativeHTMLProgressElement { [Symbol.hasInstance]() }`

### NativeIframeSrcHandler

- **类型**: `type`
- **签名**: `type NativeIframeSrcHandler = ( src: string, stubWindow: NativeIframeStubWindow, origin: string, ) => void`

### NativeIframeStubWindow

- **类型**: `interface`
- **签名**: `interface NativeIframeStubWindow { postMessage; focus }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `postMessage` | 是 | `(message: unknown, targetOrigin?: string) => void` |
| `focus` | 是 | `() => void` |

### NativeImageBitmap

- **类型**: `class`
- **签名**: `class NativeImageBitmap { close() }`

### NativeImageData

- **类型**: `class`
- **签名**: `class NativeImageData`

### NativeInputEvent

- **类型**: `class`
- **签名**: `class NativeInputEvent`

### NativeInputEventInit

- **类型**: `interface`
- **签名**: `interface NativeInputEventInit { data?; inputType?; isComposing?; dataTransfer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `data` | 否 | `string \| null` |
| `inputType` | 否 | `string` |
| `isComposing` | 否 | `boolean` |
| `dataTransfer` | 否 | `unknown` |

### NativeKeyboardEvent

- **类型**: `class`
- **签名**: `class NativeKeyboardEvent { getModifierState() }`

### NativeKeyboardEventInit

- **类型**: `interface`
- **签名**: `interface NativeKeyboardEventInit { key?; code?; location?; repeat?; isComposing?; ctrlKey?; shiftKey?; altKey?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 否 | `string` |
| `code` | 否 | `string` |
| `location` | 否 | `number` |
| `repeat` | 否 | `boolean` |
| `isComposing` | 否 | `boolean` |
| `ctrlKey` | 否 | `boolean` |
| `shiftKey` | 否 | `boolean` |
| `altKey` | 否 | `boolean` |
| `metaKey` | 否 | `boolean` |
| `keyCode` | 否 | `number` |
| `charCode` | 否 | `number` |

### NativeLocalStorage

- **类型**: `class`
- **签名**: `class NativeLocalStorage { load(), flush(), key(), getItem(), setItem(), removeItem(), clear() }`

### NativeMouseEvent

- **类型**: `class`
- **签名**: `class NativeMouseEvent { getModifierState() }`

### NativeMouseEventInit

- **类型**: `interface`
- **签名**: `interface NativeMouseEventInit { clientX?; clientY?; screenX?; screenY?; pageX?; pageY?; offsetX?; offsetY?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clientX` | 否 | `number` |
| `clientY` | 否 | `number` |
| `screenX` | 否 | `number` |
| `screenY` | 否 | `number` |
| `pageX` | 否 | `number` |
| `pageY` | 否 | `number` |
| `offsetX` | 否 | `number` |
| `offsetY` | 否 | `number` |
| `button` | 否 | `number` |
| `buttons` | 否 | `number` |
| `movementX` | 否 | `number` |
| `movementY` | 否 | `number` |
| `relatedTarget` | 否 | `EventTarget \| null` |
| `ctrlKey` | 否 | `boolean` |
| `shiftKey` | 否 | `boolean` |
| `altKey` | 否 | `boolean` |
| `metaKey` | 否 | `boolean` |

### NativeOpfsDirectoryHandle

- **类型**: `class`
- **签名**: `class NativeOpfsDirectoryHandle { childPath(), getDirectoryHandle(), getFileHandle(), removeEntry(), entries() }`

### NativePointerEvent

- **类型**: `class`
- **签名**: `class NativePointerEvent { getCoalescedEvents(), getPredictedEvents() }`

### NativePointerEventInit

- **类型**: `interface`
- **签名**: `interface NativePointerEventInit { pointerId?; pointerType?; isPrimary?; pressure?; tangentialPressure?; width?; height?; tiltX?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointerId` | 否 | `number` |
| `pointerType` | 否 | `string` |
| `isPrimary` | 否 | `boolean` |
| `pressure` | 否 | `number` |
| `tangentialPressure` | 否 | `number` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `tiltX` | 否 | `number` |
| `tiltY` | 否 | `number` |
| `twist` | 否 | `number` |

### NativeRenderKernelLike

- **类型**: `type`
- **签名**: `type NativeRenderKernelLike = Extract< ReturnType<typeof createNativeRenderKernel>, { ok: true } >['value']`

### NativeTouchEvent

- **类型**: `class`
- **签名**: `class NativeTouchEvent`

### NativeTouchEventInit

- **类型**: `interface`
- **签名**: `interface NativeTouchEventInit { touches?; targetTouches?; changedTouches?; ctrlKey?; shiftKey?; altKey?; metaKey? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `touches` | 否 | `readonly unknown[]` |
| `targetTouches` | 否 | `readonly unknown[]` |
| `changedTouches` | 否 | `readonly unknown[]` |
| `ctrlKey` | 否 | `boolean` |
| `shiftKey` | 否 | `boolean` |
| `altKey` | 否 | `boolean` |
| `metaKey` | 否 | `boolean` |

### NativeUIEvent

- **类型**: `class`
- **签名**: `class NativeUIEvent`

### NativeUIEventInit

- **类型**: `interface`
- **签名**: `interface NativeUIEventInit { detail?; view?; which? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `detail` | 否 | `number` |
| `view` | 否 | `Window \| null` |
| `which` | 否 | `number` |

### NativeViewportState

- **类型**: `interface`
- **签名**: `interface NativeViewportState { pixelWidth; pixelHeight; logicalWidth; logicalHeight; pixelRatio }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pixelWidth` | 是 | `number` |
| `pixelHeight` | 是 | `number` |
| `logicalWidth` | 是 | `number` |
| `logicalHeight` | 是 | `number` |
| `pixelRatio` | 是 | `number` |

### NativeWebHost

- **类型**: `interface`
- **签名**: `interface NativeWebHost { spi; installed; kernel; blitzUi; overlay; capture; document; window, … (+17) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spi` | 是 | `NativeHostSpi` |
| `installed` | 是 | `InstalledNativeGlobals` |
| `kernel` | 是 | `NativeRenderKernelLike` |
| `blitzUi` | 是 | `BlitzUi` |
| `overlay` | 是 | `BlitzUiOverlayController` |
| `capture` | 是 | `NativeCaptureController` |
| `document` | 是 | `Document` |
| `window` | 是 | `EventTarget & Record<string, unknown>` |
| `viewport` | 是 | `Readonly<NativeViewportState>` |
| `cliArgs` | 是 | `readonly string[]` |
| `hostGlobals` | 是 | `NativeHostGlobalsInfo \| undefined` |
| `mobile` | 是 | `boolean` |
| `headless` | 是 | `boolean` |
| `enableUi` | 是 | `boolean` |
| `uiBackdropSupported` | 是 | `boolean` |
| `closeRequested` | 是 | `boolean` |
| `uiOnlyMode` | 是 | `boolean` |
| `initialThreadStats` | 是 | `{ readonly backendName: string; readonly adapterName: string; readonly surfaceFormat?: string; read…` |
| `readVfsAsset` | 是 | `(relPath: string) => Uint8Array` |
| `tryReadVfsAsset` | 是 | `(relPath: string) => Uint8Array \| null` |
| `pollWindowEvents` | 是 | `() => boolean` |
| `presentUiOnlyFrame` | 是 | `(nowMs?: number, force?: boolean) => boolean` |
| `setUiOnlyMode` | 是 | `(enabled: boolean) => void` |
| `tickFrame` | 是 | `(nowMs?: number) => number` |
| `dispose` | 是 | `(error?: unknown) => Promise<void>` |

### NativeWebHostBridgePayload

- **类型**: `interface`
- **签名**: `interface NativeWebHostBridgePayload { plugin; event; payload }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `plugin` | 是 | `string` |
| `event` | 是 | `string` |
| `payload` | 是 | `unknown` |

### NativeWheelEvent

- **类型**: `class`
- **签名**: `class NativeWheelEvent`

### NativeWheelEventInit

- **类型**: `interface`
- **签名**: `interface NativeWheelEventInit { deltaX?; deltaY?; deltaZ?; deltaMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `deltaX` | 否 | `number` |
| `deltaY` | 否 | `number` |
| `deltaZ` | 否 | `number` |
| `deltaMode` | 否 | `number` |

### NativeWindowShimHandle

- **类型**: `interface`
- **签名**: `interface NativeWindowShimHandle { window; sessionStorage; rafQueue; drainRaf; clearAllTimers }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `window` | 是 | `EventTarget & Record<string, unknown>` |
| `sessionStorage` | 是 | `Storage` |
| `rafQueue` | 是 | `Map<number, (time: number) => void>` |
| `drainRaf` | 是 | `(nowMs: number) => number` |
| `clearAllTimers` | 是 | `() => void` |

### NativeXmlHttpRequestConstructor

- **类型**: `interface`
- **签名**: `interface NativeXmlHttpRequestConstructor { UNSENT; OPENED; HEADERS_RECEIVED; LOADING; DONE }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `UNSENT` | 是 | `number` |
| `OPENED` | 是 | `number` |
| `HEADERS_RECEIVED` | 是 | `number` |
| `LOADING` | 是 | `number` |
| `DONE` | 是 | `number` |

### NativeXmlHttpRequestInstance

- **类型**: `interface`
- **签名**: `interface NativeXmlHttpRequestInstance { readyState; status; statusText; responseType; response; responseText; responseURL; onload, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `readyState` | 是 | `number` |
| `status` | 是 | `number` |
| `statusText` | 是 | `string` |
| `responseType` | 是 | `'' \| 'text' \| 'arraybuffer' \| 'json' \| 'blob'` |
| `response` | 是 | `unknown` |
| `responseText` | 是 | `string` |
| `responseURL` | 是 | `string` |
| `onload` | 是 | `((ev: Event) => void) \| null` |
| `onerror` | 是 | `((ev: Event) => void) \| null` |
| `onreadystatechange` | 是 | `((ev: Event) => void) \| null` |
| `open` | 是 | `(method: string, url: string) => void` |
| `setRequestHeader` | 是 | `(name: string, value: string) => void` |
| `getResponseHeader` | 是 | `(name: string) => string \| null` |
| `abort` | 是 | `() => void` |
| `send` | 是 | `(body?: BodyInit \| null) => void` |

### normalizeBundledFileUrl

- **类型**: `function`
- **签名**: `(url: string, options: NormalizeBundledFileUrlOptions) => string`

### NormalizeBundledFileUrlOptions

- **类型**: `interface`
- **签名**: `interface NormalizeBundledFileUrlOptions { origin; bundlePathMarkers?; rewriteFileUrl? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `string` |
| `bundlePathMarkers` | 否 | `readonly string[]` |
| `rewriteFileUrl` | 否 | `(strippedPath: string, origin: string) => string \| null` |

### OrderedDisposeStep

- **类型**: `interface`
- **签名**: `interface OrderedDisposeStep { label; run }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string` |
| `run` | 是 | `() => Promise<void> \| void` |

### parseBridgeEventPayload

- **类型**: `function`
- **签名**: `(ev: NativeBridgeEvent) => unknown`

### parseNativeCliArg

- **类型**: `function`
- **签名**: `(args: readonly string[], name: string, fallback: string) => string`

### patchAbortSignalStatics

- **类型**: `function`
- **签名**: `(target: Record<string, unknown>) => void`
- **说明**: Polyfills `AbortSignal.timeout(ms)` and `AbortSignal.any(signals)` on `target.AbortSignal` when the underlying V8 Host provides `AbortController` / `AbortSignal` without newer static helpers.

### pollAndRouteNativeWindowEvents

- **类型**: `function`
- **签名**: `(ctx: WindowEventRoutingContext) => { readonly closed: boolean; readonly eventCount: number; }`

### readVfsAssetWithFallback

- **类型**: `function`
- **签名**: `(spi: Pick<NativeHostSpi, "assetExists" | "readAsset">, relPath: string, prefixes?: readonly string[]) => Uint8Array | null`
- **说明**: Reads a relative VFS asset trying each configured prefix (`''`, `'bundle'`, `'assets'`) and, when the requested path starts with `'assets/'` (e.g.

### resizeRgbaBitmap

- **类型**: `function`
- **签名**: `(src: Uint8Array, sw: number, sh: number, dw: number, dh: number) => Uint8Array`

### resolveBlitzUiRasterSize

- **类型**: `function`
- **签名**: `(viewport: Pick<NativeViewportState, "pixelWidth" | "pixelHeight" | "logicalWidth" | "logicalHeight" | "pixelRatio">, mobile: boolean, maxMobilePixelRatio?: number) => { readonly width: number; reado…`

### resolveSameOriginVfsAssetPath

- **类型**: `function`
- **签名**: `(resolvedUrl: string, origin: string) => string | null`
- **说明**: Extracts a normalized, traversal-free relative VFS path for a same-origin URL (stripping query strings and hash fragments).

### RgbaImageDecoder

- **类型**: `type`
- **签名**: `type RgbaImageDecoder = ( bytes: Uint8Array, ) => Result<DecodedRgbaImage, Error> | Promise<Result<DecodedRgbaImage, Error>>`

### routeNativeBridgeEvent

- **类型**: `function`
- **签名**: `(ev: NativeBridgeEvent, ctx: BridgeRoutingContext) => void`

### sanitizeCssForBlitz

- **类型**: `function`
- **签名**: `(css: string) => string`

### TextDecoderLike

- **类型**: `interface`
- **签名**: `interface TextDecoderLike { encoding; decode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `encoding` | 是 | `string` |
| `decode` | 是 | `(input?: AllowSharedBufferSource \| null) => string` |

### WindowEventRoutingContext

- **类型**: `interface`
- **签名**: `interface WindowEventRoutingContext { kernel; blitzUi; overlay?; window; viewport; safeArea; mobile; requestedWidth, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 是 | `Pick<NativeRenderKernelLike, 'pollWindowEvents' \| 'getWindowFacts'>` |
| `blitzUi` | 是 | `Pick<BlitzUi, 'input' \| 'resize' \| 'setSafeAreaInsets'>` |
| `overlay` | 否 | `Pick<BlitzUiOverlayController, 'resize'>` |
| `window` | 是 | `EventTarget` |
| `viewport` | 是 | `NativeViewportState` |
| `safeArea` | 是 | `{ top: number; right: number; bottom: number; left: number }` |
| `mobile` | 是 | `boolean` |
| `requestedWidth` | 是 | `number` |
| `requestedHeight` | 是 | `number` |
| `pointerLock` | 否 | `ReturnType<typeof createNativeWindowPointerLock> \| null` |
| `syncFullscreen` | 否 | `() => void` |
| `onMainCanvasResize` | 否 | `(w: number, h: number) => void` |
| `onVisibilityChange` | 否 | `(visible: boolean) => void` |
| `onMinimizedChange` | 否 | `(minimized: boolean) => void` |
| `onCloseRequested` | 否 | `() => void` |
