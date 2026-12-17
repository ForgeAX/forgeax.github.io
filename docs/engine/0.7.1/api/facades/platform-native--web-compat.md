# @forgeax/engine/platform-native/web-compat

> ForgeAX Engine 0.7.1 · Tier: `game` · 107 exports

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native/web-compat';
```

## Exports

### attachGpuCapsProbe

- **Kind**: `function`
- **Signature**: `(el: Record<string, unknown>, probe: Record<string, unknown>) => Record<string, unknown>`

### bindNativeImeBridge

- **Kind**: `function`
- **Signature**: `(params: { readonly blitzUi: Pick<BlitzUi, "input">; readonly bridge: Pick<NativeBridgeTransport, "hasPlugin" | "invoke">; readonly enableUi: boolean; }) => () => void`

### BlitzUiOverlayController

- **Kind**: `interface`
- **Signature**: `interface BlitzUiOverlayController { uiDynTexId; feature; presentedFrames; uiOnlyPresentedFrames; activeCanvasLayerCount; beginTick; tick; resize, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `uiDynTexId` | yes | `DynamicTextureId` |
| `feature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `presentedFrames` | yes | `number` |
| `uiOnlyPresentedFrames` | yes | `number` |
| `activeCanvasLayerCount` | yes | `number` |
| `beginTick` | yes | `(nowMs: number) => void` |
| `tick` | yes | `(nowMs: number) => void` |
| `resize` | yes | `(width: number, height: number) => void` |
| `presentUiOnly` | yes | `(nowMs?: number, force?: boolean) => boolean` |
| `dispose` | yes | `() => void` |

### BlitzUiOverlayOptions

- **Kind**: `interface`
- **Signature**: `interface BlitzUiOverlayOptions { kernel; blitzUi; width; height; surfaceWidth?; surfaceHeight?; backdropSupported; surfaceFormat?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `kernel` | yes | `NativeRenderKernelLike` |
| `blitzUi` | yes | `BlitzUi` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `surfaceWidth` | no | `number` |
| `surfaceHeight` | no | `number` |
| `backdropSupported` | yes | `boolean` |
| `surfaceFormat` | no | `GPUTextureFormat` |
| `uiOverlayStraight` | no | `boolean` |
| `clearColor` | no | `readonly [number, number, number, number]` |
| `passPrefix` | no | `string` |
| `onBeforeSync` | no | `(nowMs: number) => void` |

### BlitzUiResourceReaderParams

- **Kind**: `interface`
- **Signature**: `interface BlitzUiResourceReaderParams { origin; stylesheetUrl; bundlePathMarkers?; rewriteFileUrl?; allowedUiOrigins?; fetchExternal?; uiBundle; tryReadVfsAsset, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `string` |
| `stylesheetUrl` | yes | `string` |
| `bundlePathMarkers` | no | `readonly string[] \| undefined` |
| `rewriteFileUrl` | no | `((strippedPath: string, origin: string) => string \| null) \| undefined` |
| `allowedUiOrigins` | no | `readonly string[] \| undefined` |
| `fetchExternal` | no | `ExternalUiResourceFetcher \| undefined` |
| `uiBundle` | yes | `{ readonly read: (url: string) => Promise<Uint8Array> }` |
| `tryReadVfsAsset` | yes | `(rel: string) => Uint8Array \| null` |
| `decoder` | yes | `{ readonly decode: (bytes: Uint8Array) => string }` |
| `encoder` | no | `TextEncoder \| undefined` |

### BridgeRoutingContext

- **Kind**: `interface`
- **Signature**: `interface BridgeRoutingContext { blitzUi; kernel; window; viewport; mobile; enableUi; onMainCanvasResize?; onBridgeEvent? }`

| Member | Required | Type |
|---|---|---|
| `blitzUi` | yes | `Pick<BlitzUi, 'input' \| 'setSafeAreaInsets'> & Partial<Pick<BlitzUi, 'resize'>>` |
| `kernel` | yes | `Pick<NativeRenderKernelLike, 'trimPoolTextures'>` |
| `window` | yes | `EventTarget` |
| `viewport` | yes | `NativeViewportState` |
| `mobile` | yes | `boolean` |
| `enableUi` | yes | `boolean` |
| `onMainCanvasResize` | no | `(w: number, h: number) => void` |
| `onBridgeEvent` | no | `(event: NativeWebHostBridgePayload) => void` |

### CompiledUiOriginRule

- **Kind**: `interface`
- **Signature**: `interface CompiledUiOriginRule { kind; host; port }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'exact' \| 'subdomain'` |
| `host` | yes | `string` |
| `port` | yes | `string` |

### compileUiOriginAllowlist

- **Kind**: `function`
- **Signature**: `(origins: readonly string[] | undefined) => readonly CompiledUiOriginRule[]`
- **Summary**: Compiles a list of external UI origin rules into normalized, fail-closed matchers.

### createBlitzUiOverlayController

- **Kind**: `function`
- **Signature**: `(options: BlitzUiOverlayOptions) => BlitzUiOverlayController`

### createBlitzUiResourceReader

- **Kind**: `function`
- **Signature**: `(params: BlitzUiResourceReaderParams) => (url: string, signal?: AbortSignal) => Promise<Uint8Array>`
- **Summary**: Creates the Blitz UI `resources.read(url, signal)` callback: 1.

### createGpuCapsProbe

- **Kind**: `function`
- **Signature**: `(stats: NativeGpuCapsStats) => Record<string, unknown>`

### createNativeCaptureController

- **Kind**: `function`
- **Signature**: `(options: NativeCaptureControllerOptions) => NativeCaptureController`

### createNativeDocumentProxy

- **Kind**: `function`
- **Signature**: `(options: CreateNativeDocumentProxyOptions) => Document`

### CreateNativeDocumentProxyOptions

- **Kind**: `interface`
- **Signature**: `interface CreateNativeDocumentProxyOptions { blitzUi; origin; gpuCapsProbe; getImageCtor; onIframeSrc?; onVideoElement?; getPointerLockElement?; exitPointerLock?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `blitzUi` | yes | `Pick<BlitzUi, 'document' \| 'loadResources'> & Partial<Pick<BlitzUi, 'elementFromPoint'>>` |
| `origin` | yes | `string` |
| `gpuCapsProbe` | yes | `Record<string, unknown>` |
| `getImageCtor` | yes | `() => (new (width?: number, height?: number) => unknown) \| null` |
| `onIframeSrc` | no | `NativeIframeSrcHandler` |
| `onVideoElement` | no | `(el: Record<string, unknown>) => void` |
| `getPointerLockElement` | no | `() => Element \| null` |
| `exitPointerLock` | no | `() => void` |
| `getFullscreenElement` | no | `() => Element \| null` |
| `fullscreenEnabled` | no | `boolean` |
| `exitFullscreen` | no | `() => Promise<void>` |
| `getHidden` | no | `() => boolean` |

### createNativeImageBitmapFactory

- **Kind**: `function`
- **Signature**: `(decodeRgba: RgbaImageDecoder) => (source: unknown, ...rest: unknown[]) => Promise<NativeImageBitmap>`

### createNativeIndexedDB

- **Kind**: `function`
- **Signature**: `(spi: NativeHostSpi) => { open(name: string, version?: number): MiniIdbRequest<NativeIdbDatabase>; deleteDatabase(name: string): MiniIdbRequest<void>; }`

### createNativeOpfsStorage

- **Kind**: `function`
- **Signature**: `(spi: NativeHostSpi) => { getDirectory(): Promise<NativeOpfsDirectoryHandle>; }`

### createNativeVfsFetch

- **Kind**: `function`
- **Signature**: `(options: CreateNativeVfsFetchOptions) => (input: unknown, init?: RequestInit) => Promise<Response>`

### CreateNativeVfsFetchOptions

- **Kind**: `interface`
- **Signature**: `interface CreateNativeVfsFetchOptions { spi; origin; bundlePathMarkers?; assetPrefixes?; rewriteFileUrl?; resolveUiBundlePath? }`

| Member | Required | Type |
|---|---|---|
| `spi` | yes | `Pick< NativeHostSpi, 'assetExists' \| 'readAsset' \| 'readAssetCandidatesAsync' \| 'httpRequest' >` |
| `origin` | yes | `string` |
| `bundlePathMarkers` | no | `readonly string[]` |
| `assetPrefixes` | no | `readonly string[]` |
| `rewriteFileUrl` | no | `(strippedPath: string, origin: string) => string \| null` |
| `resolveUiBundlePath` | no | `(url: string) => string \| null` |

### createNativeWebHost

- **Kind**: `function`
- **Signature**: `(options?: CreateNativeWebHostOptions) => Promise<NativeWebHost>`

### CreateNativeWebHostOptions

- **Kind**: `interface`
- **Signature**: `interface CreateNativeWebHostOptions { origin?; windowTitle?; width?; height?; headless?; enableUi?; maxWorkers?; maxInFlight?, … (+25) }`

### createNativeWindowShim

- **Kind**: `function`
- **Signature**: `(options: CreateNativeWindowShimOptions) => NativeWindowShimHandle`

### CreateNativeWindowShimOptions

- **Kind**: `interface`
- **Signature**: `interface CreateNativeWindowShimOptions { target; spi; documentProxy; blitzDocument; getComputedStyle; viewport; initialUrl; mobile, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `Record<string, unknown>` |
| `spi` | yes | `Pick<NativeHostSpi, 'platform' \| 'arch'>` |
| `documentProxy` | yes | `Document` |
| `blitzDocument` | yes | `EventTarget` |
| `getComputedStyle` | yes | `(el: Element) => unknown` |
| `viewport` | yes | `NativeViewportState` |
| `initialUrl` | yes | `string` |
| `mobile` | yes | `boolean` |
| `locale` | no | `string` |
| `languages` | no | `readonly string[]` |
| `userAgent` | no | `string` |
| `localStorage` | yes | `unknown` |
| `fetchFn` | yes | `unknown` |
| `createImageBitmapFn` | yes | `unknown` |
| `imageBitmapCtor` | yes | `unknown` |
| `imageCtor` | yes | `unknown` |
| `xhrCtor` | no | `unknown` |
| `onClose` | no | `() => void` |

### createNativeXmlHttpRequestClass

- **Kind**: `function`
- **Signature**: `(fetchFn: (input: string, init?: RequestInit) => Promise<Response>) => NativeXmlHttpRequestConstructor`

### createOrderedDisposer

- **Kind**: `function`
- **Signature**: `(steps: readonly OrderedDisposeStep[], onBeforeDispose?: (error: unknown) => Promise<void> | void) => (error?: unknown) => Promise<void>`

### createVfsOkResponse

- **Kind**: `function`
- **Signature**: `(url: string, bytes: Uint8Array, owned?: boolean) => Response`

### createVfsRangeResponse

- **Kind**: `function`
- **Signature**: `(url: string, bytes: Uint8Array, rangeStart: number, rangeEnd: number, totalLength: number, owned?: boolean) => Response`

### cssEscape

- **Kind**: `function`
- **Signature**: `(...args: [value: string] | []) => string`
- **Summary**: W3C CSSOM `CSS.escape(value)` implementation following https://drafts.csswg.org/cssom/#serialize-an-identifier.

### cssSupports

- **Kind**: `function`
- **Signature**: `(...args: [conditionText: string] | [property: string, value: string]) => boolean`
- **Summary**: W3C CSS Conditional Rules `CSS.supports(property, value)` / `CSS.supports(conditionText)`.

### decodeBase64ToBytes

- **Kind**: `function`
- **Signature**: `(b64: string) => Uint8Array`

### DecodedRgbaImage

- **Kind**: `interface`
- **Signature**: `interface DecodedRgbaImage { width; height; data }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Uint8Array` |

### DOM_WINDOW_FORWARDED_EVENTS

- **Kind**: `const`
- **Signature**: `Set<string>`

### FallbackNumberFormat

- **Kind**: `class`
- **Signature**: `class FallbackNumberFormat { format(), resolvedOptions() }`

### FastChunkedTextDecoder

- **Kind**: `class`
- **Signature**: `class FastChunkedTextDecoder { decode() }`

### guessMimeType

- **Kind**: `function`
- **Signature**: `(url: string) => string`

### hasNativeCliFlag

- **Kind**: `function`
- **Signature**: `(args: readonly string[], name: string) => boolean`

### InstalledNativeGlobals

- **Kind**: `interface`
- **Signature**: `interface InstalledNativeGlobals { bridge; localStorage; workerPool; dispose }`

| Member | Required | Type |
|---|---|---|
| `bridge` | yes | `NativeBridge` |
| `localStorage` | yes | `NativeLocalStorage` |
| `workerPool` | yes | `NativeWorkerPool` |
| `dispose` | yes | `() => void` |

### installFastTextDecoder

- **Kind**: `function`
- **Signature**: `(target?: Record<string, unknown>) => TextDecoderLike`

### installNativeDomEventConstructors

- **Kind**: `function`
- **Signature**: `(target: Record<string, unknown>) => NativeDomEventConstructors`
- **Summary**: Ensures all standard DOM Event constructors are installed on `target` (preserving any existing compliant host constructor) and returns the resolved constructor set.

### installNativeGlobals

- **Kind**: `function`
- **Signature**: `(options: InstallNativeGlobalsOptions) => InstalledNativeGlobals`

### InstallNativeGlobalsOptions

- **Kind**: `interface`
- **Signature**: `interface InstallNativeGlobalsOptions { spi; maxWorkers?; target? }`

| Member | Required | Type |
|---|---|---|
| `spi` | yes | `NativeHostSpi` |
| `maxWorkers` | no | `number` |
| `target` | no | `Record<string, unknown>` |

### installUiElementAnimatePolyfill

- **Kind**: `function`
- **Signature**: `() => void`

### installWebDomShims

- **Kind**: `function`
- **Signature**: `(options: InstallWebDomShimsOptions) => void`

### InstallWebDomShimsOptions

- **Kind**: `interface`
- **Signature**: `interface InstallWebDomShimsOptions { target; blitzUi?; createElement?; attachGpuCapsProbe?; getImageCtor? }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `Record<string, unknown>` |
| `blitzUi` | no | `Pick<BlitzUi, 'customElements' \| 'ResizeObserver'>` |
| `createElement` | no | `(tag: string) => Record<string, unknown>` |
| `attachGpuCapsProbe` | no | `(el: Record<string, unknown>) => Record<string, unknown>` |
| `getImageCtor` | no | `() => (new (width?: number, height?: number) => unknown) \| null` |

### isAllowedExternalUiUrl

- **Kind**: `function`
- **Signature**: `(url: string, rules: readonly CompiledUiOriginRule[]) => boolean`
- **Summary**: Returns `true` iff `url` is a valid credential-free `https:` URL whose normalized origin matches at least one compiled rule in `rules`.

### MAX_EXTERNAL_UI_RESOURCE_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Hard upper bound (4 MiB) on any single externally fetched UI document or sub-resource.

### NativeCaptureController

- **Kind**: `interface`
- **Signature**: `interface NativeCaptureController { summary; reset; arm; attach; captureUiFallback }`

| Member | Required | Type |
|---|---|---|
| `summary` | yes | `string` |
| `reset` | yes | `() => void` |
| `arm` | yes | `(label: string) => void` |
| `attach` | yes | `(renderer: NativeCaptureRendererLike \| undefined) => void` |
| `captureUiFallback` | yes | `(label: string, nowMs?: number) => string` |

### NativeCaptureControllerOptions

- **Kind**: `interface`
- **Signature**: `interface NativeCaptureControllerOptions { kernel; spi; blitzUi?; getPixelSize }`

| Member | Required | Type |
|---|---|---|
| `kernel` | yes | `Pick<NativeRenderKernelLike, 'readbackTicketSync'>` |
| `spi` | yes | `Pick<NativeHostSpi, 'writeDataAtomic'>` |
| `blitzUi` | no | `Pick<BlitzUi, 'paint'> & { readonly document?: { readonly documentElement?: { setAttribute?(name: s…` |
| `getPixelSize` | yes | `() => { width: number; height: number }` |

### NativeCaptureRendererLike

- **Kind**: `interface`
- **Signature**: `interface NativeCaptureRendererLike { directHost? }`

| Member | Required | Type |
|---|---|---|
| `directHost` | no | `{ render?: (scene: unknown, camera: unknown, opts?: Record<string, unknown>) => unknown; }` |

### NativeCSS

- **Kind**: `const`
- **Signature**: `NativeCssNamespace`

### NativeCssNamespace

- **Kind**: `interface`
- **Signature**: `interface NativeCssNamespace { escape; supports }`

| Member | Required | Type |
|---|---|---|
| `escape` | yes | `typeof cssEscape` |
| `supports` | yes | `typeof cssSupports` |

### NativeCSSStyleSheet

- **Kind**: `class`
- **Signature**: `class NativeCSSStyleSheet { replaceSync(), replace() }`

### NativeCustomEvent

- **Kind**: `class`
- **Signature**: `class NativeCustomEvent`

### NativeDomEventConstructors

- **Kind**: `interface`
- **Signature**: `interface NativeDomEventConstructors { Event; CustomEvent; UIEvent; KeyboardEvent; MouseEvent; PointerEvent; WheelEvent; FocusEvent, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `Event` | yes | `typeof Event` |
| `CustomEvent` | yes | `unknown` |
| `UIEvent` | yes | `unknown` |
| `KeyboardEvent` | yes | `unknown` |
| `MouseEvent` | yes | `unknown` |
| `PointerEvent` | yes | `unknown` |
| `WheelEvent` | yes | `unknown` |
| `FocusEvent` | yes | `unknown` |
| `TouchEvent` | yes | `unknown` |
| `InputEvent` | yes | `unknown` |

### NativeDOMException

- **Kind**: `class`
- **Signature**: `class NativeDOMException`

### NativeDOMRect

- **Kind**: `class`
- **Signature**: `class NativeDOMRect { fromRect() }`

### NativeDOMRectInit

- **Kind**: `interface`
- **Signature**: `interface NativeDOMRectInit { x?; y?; width?; height? }`

| Member | Required | Type |
|---|---|---|
| `x` | no | `number` |
| `y` | no | `number` |
| `width` | no | `number` |
| `height` | no | `number` |

### NativeDOMRectReadOnly

- **Kind**: `class`
- **Signature**: `class NativeDOMRectReadOnly { toJSON(), fromRect() }`

### NativeExtensionMountSpec

- **Kind**: `interface`
- **Signature**: `interface NativeExtensionMountSpec { name; path?; cliArgName? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `path` | no | `string` |
| `cliArgName` | no | `string` |

### NativeFocusEvent

- **Kind**: `class`
- **Signature**: `class NativeFocusEvent`

### NativeFocusEventInit

- **Kind**: `interface`
- **Signature**: `interface NativeFocusEventInit { relatedTarget? }`

| Member | Required | Type |
|---|---|---|
| `relatedTarget` | no | `EventTarget \| null` |

### NativeGpuCapsStats

- **Kind**: `interface`
- **Signature**: `interface NativeGpuCapsStats { backendName; adapterName; textureCompressionBc?; textureCompressionEtc2?; textureCompressionAstc? }`

| Member | Required | Type |
|---|---|---|
| `backendName` | yes | `string` |
| `adapterName` | yes | `string` |
| `textureCompressionBc` | no | `boolean` |
| `textureCompressionEtc2` | no | `boolean` |
| `textureCompressionAstc` | no | `boolean` |

### NativeHostGlobalsInfo

- **Kind**: `interface`
- **Signature**: `interface NativeHostGlobalsInfo { platform?; arch?; args?; assetRoot?; dataRoot?; v8Version?; requestExit? }`

| Member | Required | Type |
|---|---|---|
| `platform` | no | `string` |
| `arch` | no | `string` |
| `args` | no | `readonly string[]` |
| `assetRoot` | no | `string` |
| `dataRoot` | no | `string` |
| `v8Version` | no | `string` |
| `requestExit` | no | `() => void` |

### NativeHTMLProgressElement

- **Kind**: `class`
- **Signature**: `class NativeHTMLProgressElement { [Symbol.hasInstance]() }`

### NativeIframeSrcHandler

- **Kind**: `type`
- **Signature**: `type NativeIframeSrcHandler = ( src: string, stubWindow: NativeIframeStubWindow, origin: string, ) => void`

### NativeIframeStubWindow

- **Kind**: `interface`
- **Signature**: `interface NativeIframeStubWindow { postMessage; focus }`

| Member | Required | Type |
|---|---|---|
| `postMessage` | yes | `(message: unknown, targetOrigin?: string) => void` |
| `focus` | yes | `() => void` |

### NativeImageBitmap

- **Kind**: `class`
- **Signature**: `class NativeImageBitmap { close() }`

### NativeImageData

- **Kind**: `class`
- **Signature**: `class NativeImageData`

### NativeInputEvent

- **Kind**: `class`
- **Signature**: `class NativeInputEvent`

### NativeInputEventInit

- **Kind**: `interface`
- **Signature**: `interface NativeInputEventInit { data?; inputType?; isComposing?; dataTransfer? }`

| Member | Required | Type |
|---|---|---|
| `data` | no | `string \| null` |
| `inputType` | no | `string` |
| `isComposing` | no | `boolean` |
| `dataTransfer` | no | `unknown` |

### NativeKeyboardEvent

- **Kind**: `class`
- **Signature**: `class NativeKeyboardEvent { getModifierState() }`

### NativeKeyboardEventInit

- **Kind**: `interface`
- **Signature**: `interface NativeKeyboardEventInit { key?; code?; location?; repeat?; isComposing?; ctrlKey?; shiftKey?; altKey?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `key` | no | `string` |
| `code` | no | `string` |
| `location` | no | `number` |
| `repeat` | no | `boolean` |
| `isComposing` | no | `boolean` |
| `ctrlKey` | no | `boolean` |
| `shiftKey` | no | `boolean` |
| `altKey` | no | `boolean` |
| `metaKey` | no | `boolean` |
| `keyCode` | no | `number` |
| `charCode` | no | `number` |

### NativeLocalStorage

- **Kind**: `class`
- **Signature**: `class NativeLocalStorage { load(), flush(), key(), getItem(), setItem(), removeItem(), clear() }`

### NativeMouseEvent

- **Kind**: `class`
- **Signature**: `class NativeMouseEvent { getModifierState() }`

### NativeMouseEventInit

- **Kind**: `interface`
- **Signature**: `interface NativeMouseEventInit { clientX?; clientY?; screenX?; screenY?; pageX?; pageY?; offsetX?; offsetY?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `clientX` | no | `number` |
| `clientY` | no | `number` |
| `screenX` | no | `number` |
| `screenY` | no | `number` |
| `pageX` | no | `number` |
| `pageY` | no | `number` |
| `offsetX` | no | `number` |
| `offsetY` | no | `number` |
| `button` | no | `number` |
| `buttons` | no | `number` |
| `movementX` | no | `number` |
| `movementY` | no | `number` |
| `relatedTarget` | no | `EventTarget \| null` |
| `ctrlKey` | no | `boolean` |
| `shiftKey` | no | `boolean` |
| `altKey` | no | `boolean` |
| `metaKey` | no | `boolean` |

### NativeOpfsDirectoryHandle

- **Kind**: `class`
- **Signature**: `class NativeOpfsDirectoryHandle { childPath(), getDirectoryHandle(), getFileHandle(), removeEntry(), entries() }`

### NativePointerEvent

- **Kind**: `class`
- **Signature**: `class NativePointerEvent { getCoalescedEvents(), getPredictedEvents() }`

### NativePointerEventInit

- **Kind**: `interface`
- **Signature**: `interface NativePointerEventInit { pointerId?; pointerType?; isPrimary?; pressure?; tangentialPressure?; width?; height?; tiltX?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `pointerId` | no | `number` |
| `pointerType` | no | `string` |
| `isPrimary` | no | `boolean` |
| `pressure` | no | `number` |
| `tangentialPressure` | no | `number` |
| `width` | no | `number` |
| `height` | no | `number` |
| `tiltX` | no | `number` |
| `tiltY` | no | `number` |
| `twist` | no | `number` |

### NativeRenderKernelLike

- **Kind**: `type`
- **Signature**: `type NativeRenderKernelLike = Extract< ReturnType<typeof createNativeRenderKernel>, { ok: true } >['value']`

### NativeTouchEvent

- **Kind**: `class`
- **Signature**: `class NativeTouchEvent`

### NativeTouchEventInit

- **Kind**: `interface`
- **Signature**: `interface NativeTouchEventInit { touches?; targetTouches?; changedTouches?; ctrlKey?; shiftKey?; altKey?; metaKey? }`

| Member | Required | Type |
|---|---|---|
| `touches` | no | `readonly unknown[]` |
| `targetTouches` | no | `readonly unknown[]` |
| `changedTouches` | no | `readonly unknown[]` |
| `ctrlKey` | no | `boolean` |
| `shiftKey` | no | `boolean` |
| `altKey` | no | `boolean` |
| `metaKey` | no | `boolean` |

### NativeUIEvent

- **Kind**: `class`
- **Signature**: `class NativeUIEvent`

### NativeUIEventInit

- **Kind**: `interface`
- **Signature**: `interface NativeUIEventInit { detail?; view?; which? }`

| Member | Required | Type |
|---|---|---|
| `detail` | no | `number` |
| `view` | no | `Window \| null` |
| `which` | no | `number` |

### NativeViewportState

- **Kind**: `interface`
- **Signature**: `interface NativeViewportState { pixelWidth; pixelHeight; logicalWidth; logicalHeight; pixelRatio }`

| Member | Required | Type |
|---|---|---|
| `pixelWidth` | yes | `number` |
| `pixelHeight` | yes | `number` |
| `logicalWidth` | yes | `number` |
| `logicalHeight` | yes | `number` |
| `pixelRatio` | yes | `number` |

### NativeWebHost

- **Kind**: `interface`
- **Signature**: `interface NativeWebHost { spi; installed; kernel; blitzUi; overlay; capture; document; window, … (+17) }`

| Member | Required | Type |
|---|---|---|
| `spi` | yes | `NativeHostSpi` |
| `installed` | yes | `InstalledNativeGlobals` |
| `kernel` | yes | `NativeRenderKernelLike` |
| `blitzUi` | yes | `BlitzUi` |
| `overlay` | yes | `BlitzUiOverlayController` |
| `capture` | yes | `NativeCaptureController` |
| `document` | yes | `Document` |
| `window` | yes | `EventTarget & Record<string, unknown>` |
| `viewport` | yes | `Readonly<NativeViewportState>` |
| `cliArgs` | yes | `readonly string[]` |
| `hostGlobals` | yes | `NativeHostGlobalsInfo \| undefined` |
| `mobile` | yes | `boolean` |
| `headless` | yes | `boolean` |
| `enableUi` | yes | `boolean` |
| `uiBackdropSupported` | yes | `boolean` |
| `closeRequested` | yes | `boolean` |
| `uiOnlyMode` | yes | `boolean` |
| `initialThreadStats` | yes | `{ readonly backendName: string; readonly adapterName: string; readonly surfaceFormat?: string; read…` |
| `readVfsAsset` | yes | `(relPath: string) => Uint8Array` |
| `tryReadVfsAsset` | yes | `(relPath: string) => Uint8Array \| null` |
| `pollWindowEvents` | yes | `() => boolean` |
| `presentUiOnlyFrame` | yes | `(nowMs?: number, force?: boolean) => boolean` |
| `setUiOnlyMode` | yes | `(enabled: boolean) => void` |
| `tickFrame` | yes | `(nowMs?: number) => number` |
| `dispose` | yes | `(error?: unknown) => Promise<void>` |

### NativeWebHostBridgePayload

- **Kind**: `interface`
- **Signature**: `interface NativeWebHostBridgePayload { plugin; event; payload }`

| Member | Required | Type |
|---|---|---|
| `plugin` | yes | `string` |
| `event` | yes | `string` |
| `payload` | yes | `unknown` |

### NativeWheelEvent

- **Kind**: `class`
- **Signature**: `class NativeWheelEvent`

### NativeWheelEventInit

- **Kind**: `interface`
- **Signature**: `interface NativeWheelEventInit { deltaX?; deltaY?; deltaZ?; deltaMode? }`

| Member | Required | Type |
|---|---|---|
| `deltaX` | no | `number` |
| `deltaY` | no | `number` |
| `deltaZ` | no | `number` |
| `deltaMode` | no | `number` |

### NativeWindowShimHandle

- **Kind**: `interface`
- **Signature**: `interface NativeWindowShimHandle { window; sessionStorage; rafQueue; drainRaf; clearAllTimers }`

| Member | Required | Type |
|---|---|---|
| `window` | yes | `EventTarget & Record<string, unknown>` |
| `sessionStorage` | yes | `Storage` |
| `rafQueue` | yes | `Map<number, (time: number) => void>` |
| `drainRaf` | yes | `(nowMs: number) => number` |
| `clearAllTimers` | yes | `() => void` |

### NativeXmlHttpRequestConstructor

- **Kind**: `interface`
- **Signature**: `interface NativeXmlHttpRequestConstructor { UNSENT; OPENED; HEADERS_RECEIVED; LOADING; DONE }`

| Member | Required | Type |
|---|---|---|
| `UNSENT` | yes | `number` |
| `OPENED` | yes | `number` |
| `HEADERS_RECEIVED` | yes | `number` |
| `LOADING` | yes | `number` |
| `DONE` | yes | `number` |

### NativeXmlHttpRequestInstance

- **Kind**: `interface`
- **Signature**: `interface NativeXmlHttpRequestInstance { readyState; status; statusText; responseType; response; responseText; responseURL; onload, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `readyState` | yes | `number` |
| `status` | yes | `number` |
| `statusText` | yes | `string` |
| `responseType` | yes | `'' \| 'text' \| 'arraybuffer' \| 'json' \| 'blob'` |
| `response` | yes | `unknown` |
| `responseText` | yes | `string` |
| `responseURL` | yes | `string` |
| `onload` | yes | `((ev: Event) => void) \| null` |
| `onerror` | yes | `((ev: Event) => void) \| null` |
| `onreadystatechange` | yes | `((ev: Event) => void) \| null` |
| `open` | yes | `(method: string, url: string) => void` |
| `setRequestHeader` | yes | `(name: string, value: string) => void` |
| `getResponseHeader` | yes | `(name: string) => string \| null` |
| `abort` | yes | `() => void` |
| `send` | yes | `(body?: BodyInit \| null) => void` |

### normalizeBundledFileUrl

- **Kind**: `function`
- **Signature**: `(url: string, options: NormalizeBundledFileUrlOptions) => string`

### NormalizeBundledFileUrlOptions

- **Kind**: `interface`
- **Signature**: `interface NormalizeBundledFileUrlOptions { origin; bundlePathMarkers?; rewriteFileUrl? }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `string` |
| `bundlePathMarkers` | no | `readonly string[]` |
| `rewriteFileUrl` | no | `(strippedPath: string, origin: string) => string \| null` |

### OrderedDisposeStep

- **Kind**: `interface`
- **Signature**: `interface OrderedDisposeStep { label; run }`

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string` |
| `run` | yes | `() => Promise<void> \| void` |

### parseBridgeEventPayload

- **Kind**: `function`
- **Signature**: `(ev: NativeBridgeEvent) => unknown`

### parseNativeCliArg

- **Kind**: `function`
- **Signature**: `(args: readonly string[], name: string, fallback: string) => string`

### patchAbortSignalStatics

- **Kind**: `function`
- **Signature**: `(target: Record<string, unknown>) => void`
- **Summary**: Polyfills `AbortSignal.timeout(ms)` and `AbortSignal.any(signals)` on `target.AbortSignal` when the underlying V8 Host provides `AbortController` / `AbortSignal` without newer static helpers.

### pollAndRouteNativeWindowEvents

- **Kind**: `function`
- **Signature**: `(ctx: WindowEventRoutingContext) => { readonly closed: boolean; readonly eventCount: number; }`

### readVfsAssetWithFallback

- **Kind**: `function`
- **Signature**: `(spi: Pick<NativeHostSpi, "assetExists" | "readAsset">, relPath: string, prefixes?: readonly string[]) => Uint8Array | null`
- **Summary**: Reads a relative VFS asset trying each configured prefix (`''`, `'bundle'`, `'assets'`) and, when the requested path starts with `'assets/'` (e.g.

### resizeRgbaBitmap

- **Kind**: `function`
- **Signature**: `(src: Uint8Array, sw: number, sh: number, dw: number, dh: number) => Uint8Array`

### resolveBlitzUiRasterSize

- **Kind**: `function`
- **Signature**: `(viewport: Pick<NativeViewportState, "pixelWidth" | "pixelHeight" | "logicalWidth" | "logicalHeight" | "pixelRatio">, mobile: boolean, maxMobilePixelRatio?: number) => { readonly width: number; reado…`

### resolveSameOriginVfsAssetPath

- **Kind**: `function`
- **Signature**: `(resolvedUrl: string, origin: string) => string | null`
- **Summary**: Extracts a normalized, traversal-free relative VFS path for a same-origin URL (stripping query strings and hash fragments).

### RgbaImageDecoder

- **Kind**: `type`
- **Signature**: `type RgbaImageDecoder = ( bytes: Uint8Array, ) => Result<DecodedRgbaImage, Error> | Promise<Result<DecodedRgbaImage, Error>>`

### routeNativeBridgeEvent

- **Kind**: `function`
- **Signature**: `(ev: NativeBridgeEvent, ctx: BridgeRoutingContext) => void`

### sanitizeCssForBlitz

- **Kind**: `function`
- **Signature**: `(css: string) => string`

### TextDecoderLike

- **Kind**: `interface`
- **Signature**: `interface TextDecoderLike { encoding; decode }`

| Member | Required | Type |
|---|---|---|
| `encoding` | yes | `string` |
| `decode` | yes | `(input?: AllowSharedBufferSource \| null) => string` |

### WindowEventRoutingContext

- **Kind**: `interface`
- **Signature**: `interface WindowEventRoutingContext { kernel; blitzUi; overlay?; window; viewport; safeArea; mobile; requestedWidth, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `kernel` | yes | `Pick<NativeRenderKernelLike, 'pollWindowEvents' \| 'getWindowFacts'>` |
| `blitzUi` | yes | `Pick<BlitzUi, 'input' \| 'resize' \| 'setSafeAreaInsets'>` |
| `overlay` | no | `Pick<BlitzUiOverlayController, 'resize'>` |
| `window` | yes | `EventTarget` |
| `viewport` | yes | `NativeViewportState` |
| `safeArea` | yes | `{ top: number; right: number; bottom: number; left: number }` |
| `mobile` | yes | `boolean` |
| `requestedWidth` | yes | `number` |
| `requestedHeight` | yes | `number` |
| `pointerLock` | no | `ReturnType<typeof createNativeWindowPointerLock> \| null` |
| `syncFullscreen` | no | `() => void` |
| `onMainCanvasResize` | no | `(w: number, h: number) => void` |
| `onVisibilityChange` | no | `(visible: boolean) => void` |
| `onMinimizedChange` | no | `(minimized: boolean) => void` |
| `onCloseRequested` | no | `() => void` |
