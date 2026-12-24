# @forgeax/engine/platform-native

> ForgeAX Engine 0.7.2 · Tier: `game` · 62 exports

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, Player storage, media decoding, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native';
```

## Exports

### BoundedWorkerPoolOptions

- **Kind**: `interface`
- **Signature**: `interface BoundedWorkerPoolOptions { maxWorkers? }`

| Member | Required | Type |
|---|---|---|
| `maxWorkers` | no | `number` |

### createNativeFileStore

- **Kind**: `function`
- **Signature**: `(host: NativeDataHost & Pick<NativeHostSpi, "getRandomValues">, directory: string) => FileStore`
- **Summary**: Sealed binary files in one directory of the Player data root.

### createNativeFramePump

- **Kind**: `function`
- **Signature**: `(options: NativeFramePumpOptions) => NativeFramePump`
- **Summary**: Runs frames from window redraw events and keeps polling while hidden.

### createNativeImageBitmapFactory

- **Kind**: `function`
- **Signature**: `(decodeRgba: RgbaImageDecoder) => (source: unknown, ...rest: unknown[]) => Promise<NativeImageBitmap>`

### createNativeInput

- **Kind**: `function`
- **Signature**: `(ui: NativeUi, setCursorGrab?: (locked: boolean) => boolean, devices?: NativeInputDevices) => InputBackend & { accept(event: NativeWindowInputEvent, pixelRatio: number): void; refreshImeArea(): void;…`
- **Summary**: Input backend fed by window events.

### createNativePackageFetcher

- **Kind**: `function`
- **Signature**: `(host: NativeAssetHost) => PackageFetcher`
- **Summary**: Serves Catalog, Pack and asset requests from the installed game through the Player asset root.

### createNativePlatform

- **Kind**: `function`
- **Signature**: `(options: NativePlatformOptions) => NativePlatform`

### createNativePreferenceStorage

- **Kind**: `function`
- **Signature**: `(host: NativeDataHost, path: string) => { read(): Promise<string | null>; write(text: string): Promise<void>; flush: () => Promise<void>; }`
- **Summary**: Complete preference text with atomic replacement; writes are applied in order.

### createNativeRecordStore

- **Kind**: `function`
- **Signature**: `(host: NativeDataHost, directory: string, options?: NativeRecordStoreOptions) => RecordStore`
- **Summary**: Whole-record storage in one directory of the Player data root.

### createNativeVideoMediaHost

- **Kind**: `function`
- **Signature**: `(options: NativeVideoMediaHostOptions) => NativeVideoMediaHost`

### createNativeWindowRouter

- **Kind**: `function`
- **Signature**: `(options: NativeWindowRouterOptions) => NativeWindowRouter`

### createOpenXrHostPlatform

- **Kind**: `function`
- **Signature**: `<TTransport>(options: OpenXrHostPlatformOptions<TTransport>) => OpenXrHostPlatform<TTransport>`
- **Summary**: Creates a native `Platform` whose `requestFrame` cadence is driven by the OpenXR 1.1 runtime (`xrWaitFrame`) rather than a flat-screen `Choreographer` or `60Hz` timer, exposing the bound `xrTransport`

### createV8HostSpi

- **Kind**: `function`
- **Signature**: `(globals?: V8HostGlobals) => NativeHostSpi`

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

### DEFAULT_MAX_NATIVE_WORKERS

- **Kind**: `const`
- **Signature**: `4`

### NativeAssetHost

- **Kind**: `type`
- **Signature**: `type NativeAssetHost = Pick<NativeHostSpi, 'readAsset' | 'assetExists'>`

### NativeBridge

- **Kind**: `class`
- **Signature**: `class NativeBridge { registerMock(), emit(), hasPlugin(), invoke(), subscribe() }`

### NativeBridgeError

- **Kind**: `interface`
- **Signature**: `interface NativeBridgeError { code; plugin; method; message }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `NativeBridgeErrorCode` |
| `plugin` | yes | `string` |
| `method` | yes | `string` |
| `message` | yes | `string` |

### NativeBridgeErrorCode

- **Kind**: `type`
- **Signature**: `type NativeBridgeErrorCode = | 'bridge-plugin-unavailable' | 'bridge-method-failed' | 'bridge-invalid-payload' | 'bridge-timeout'`

### NativeBridgeEvent

- **Kind**: `interface`
- **Signature**: `interface NativeBridgeEvent { plugin; event; payload }`

| Member | Required | Type |
|---|---|---|
| `plugin` | yes | `string` |
| `event` | yes | `string` |
| `payload` | yes | `unknown` |

### NativeBridgeTransport

- **Kind**: `interface`
- **Signature**: `interface NativeBridgeTransport { hasPlugin; invoke; subscribe }`

| Member | Required | Type |
|---|---|---|
| `hasPlugin` | yes | `(plugin: string) => boolean` |
| `invoke` | yes | `(plugin: string, method: string, payload?: unknown, transfer?: Uint8Array) => Promise<Result<T, NativeBridgeError>>` |
| `subscribe` | yes | `(listener: (event: NativeBridgeEvent) => void) => () => void` |

### NativeDataHost

- **Kind**: `type`
- **Signature**: `type NativeDataHost = Pick<NativeHostSpi, 'readData' | 'writeDataAtomic' | 'deleteData'>`

### NativeExtensionRegistry

- **Kind**: `interface`
- **Signature**: `interface NativeExtensionRegistry { loadLibrary; list; has; invoke; unregister }`
- **Summary**: Lightweight Game Native Extension Registry SPI (Layer 1/2).

| Member | Required | Type |
|---|---|---|
| `loadLibrary` | yes | `(path: string) => string` |
| `list` | yes | `() => string[]` |
| `has` | yes | `(name: string) => boolean` |
| `invoke` | yes | `(name: string, method: string, payload?: ArrayBufferView \| Uint8Array) => Uint8Array` |
| `unregister` | yes | `(name: string) => boolean` |

### NativeFramePump

- **Kind**: `interface`
- **Signature**: `interface NativeFramePump { requestHostFrame; start }`

| Member | Required | Type |
|---|---|---|
| `requestHostFrame` | yes | `(callback: () => void) => () => void` |
| `start` | yes | `(router: NativeWindowRouter) => () => void` |

### NativeFramePumpOptions

- **Kind**: `interface`
- **Signature**: `interface NativeFramePumpOptions { poll; requestRedraw?; now; fail }`

| Member | Required | Type |
|---|---|---|
| `poll` | yes | `() => readonly NativeWindowInputEvent[]` |
| `requestRedraw` | no | `() => void` |
| `now` | yes | `() => number` |
| `fail` | yes | `(error: unknown) => void` |

### NativeHostSpi

- **Kind**: `interface`
- **Signature**: `interface NativeHostSpi { hostKind; platform; arch; hardwareConcurrency; observedLogicalCores?; memoryGiB?; osVersion?; deviceModel?, … (+18) }`

| Member | Required | Type |
|---|---|---|
| `hostKind` | yes | `'node' \| 'v8-host' \| 'mock'` |
| `platform` | yes | `NativeOsPlatform` |
| `arch` | yes | `'arm64' \| 'x64'` |
| `hardwareConcurrency` | yes | `number` |
| `observedLogicalCores` | no | `number` |
| `memoryGiB` | no | `number` |
| `osVersion` | no | `string` |
| `deviceModel` | no | `string` |
| `v8Version` | no | `string` |
| `readAsset` | yes | `(relPath: string) => Uint8Array` |
| `assetExists` | yes | `(relPath: string) => boolean` |
| `readAssetCandidatesAsync` | no | `(candidates: readonly string[], range?: NativeVfsByteRange \| null) => Promise<NativeVfsReadResult>` |
| `readData` | yes | `(relPath: string) => Uint8Array \| null` |
| `writeDataAtomic` | yes | `(relPath: string, bytes: Uint8Array) => void` |
| `deleteData` | yes | `(relPath: string) => boolean` |
| `listData` | yes | `(relDir: string) => string[]` |
| `serialize` | yes | `(value: unknown) => Uint8Array` |
| `deserialize` | yes | `(bytes: Uint8Array) => unknown` |
| `gzipCompress` | yes | `(bytes: Uint8Array) => Uint8Array` |
| `gzipDecompress` | yes | `(bytes: Uint8Array) => Uint8Array` |
| `nowMs` | yes | `() => number` |
| `getRandomValues` | yes | `(target: Uint8Array) => Uint8Array` |
| `httpRequest` | no | `(request: NativeHttpRequest) => Promise<NativeHttpResponse>` |
| `spawnWorker` | yes | `(scriptPathOrBlobSource: string, isBlobSource: boolean, options?: NativeWorkerSp…) => NativeWorkerHandle` |
| `bridge` | yes | `NativeBridgeTransport` |
| `extensions` | no | `NativeExtensionRegistry` |

### NativeHttpRequest

- **Kind**: `interface`
- **Signature**: `interface NativeHttpRequest { url; method?; headers?; body? }`

| Member | Required | Type |
|---|---|---|
| `url` | yes | `string` |
| `method` | no | `string` |
| `headers` | no | `Readonly<Record<string, string>>` |
| `body` | no | `Uint8Array` |

### NativeHttpResponse

- **Kind**: `interface`
- **Signature**: `interface NativeHttpResponse { status; statusText; headers; body; finalUrl? }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `number` |
| `statusText` | yes | `string` |
| `headers` | yes | `Readonly<Record<string, string>>` |
| `body` | yes | `Uint8Array` |
| `finalUrl` | no | `string` |

### NativeImageBitmap

- **Kind**: `class`
- **Signature**: `class NativeImageBitmap { close() }`

### NativeInputDevices

- **Kind**: `interface`
- **Signature**: `interface NativeInputDevices { touchCapable?; setImeArea?; gamepads? }`

| Member | Required | Type |
|---|---|---|
| `touchCapable` | no | `boolean` |
| `setImeArea` | no | `(area: readonly [number, number, number, number] \| null) => number` |
| `gamepads` | no | `() => \| readonly { readonly index: number; readonly buttons: read…` |

### NativeOsPlatform

- **Kind**: `type`
- **Signature**: `type NativeOsPlatform = 'darwin' | 'win32' | 'linux' | 'android' | 'ios'`

### nativePackageUrl

- **Kind**: `const`
- **Signature**: `"https:`

### NativePlatform

- **Kind**: `class`
- **Signature**: `class NativePlatform { now(), requestFrame(), display(), visible(), subscribe(), pushEvent(), dispose() }`

### NativePlatformOptions

- **Kind**: `interface`
- **Signature**: `interface NativePlatformOptions { spi; initialDisplay; requestHostFrame? }`

| Member | Required | Type |
|---|---|---|
| `spi` | yes | `NativeHostSpi` |
| `initialDisplay` | yes | `DisplayFacts` |
| `requestHostFrame` | no | `(callback: () => void) => () => void` |

### NativePluginMockHandler

- **Kind**: `type`
- **Signature**: `type NativePluginMockHandler = ( method: string, payload: unknown, transfer?: Uint8Array, ) => Promise<unknown> | unknown`

### NativeRecordStoreOptions

- **Kind**: `interface`
- **Signature**: `interface NativeRecordStoreOptions { fileName?; maxBytes? }`

| Member | Required | Type |
|---|---|---|
| `fileName` | no | `(key: string) => string` |
| `maxBytes` | no | `number` |

### NativeUi

- **Kind**: `type`
- **Signature**: `type NativeUi = NativeUiPointer & Partial<Pick<BlitzDesktopInput, 'key' | 'composition' | 'focusedTextArea' | 'subscribeFocus'>>`

### NativeUiPointer

- **Kind**: `interface`
- **Signature**: `interface NativeUiPointer { pointer; wheel?; cancel }`

| Member | Required | Type |
|---|---|---|
| `pointer` | yes | `(event: { readonly phase: 'down' \| 'move' \| 'up' \| 'cancel'; readonly pointerId:…) => boolean` |
| `wheel` | no | `(event: { x: number; y: number; deltaX: number; deltaY: number }) => boolean` |
| `cancel` | yes | `(options?: { readonly preserveFocus?: boolean }) => void` |

### NativeVfsByteRange

- **Kind**: `interface`
- **Signature**: `interface NativeVfsByteRange { start; end }`

| Member | Required | Type |
|---|---|---|
| `start` | yes | `number` |
| `end` | yes | `number` |

### NativeVfsReadResult

- **Kind**: `interface`
- **Signature**: `interface NativeVfsReadResult { status; totalLength; rangeStart; rangeEnd; bytes }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `200 \| 206 \| 404 \| 416` |
| `totalLength` | yes | `number` |
| `rangeStart` | yes | `number` |
| `rangeEnd` | yes | `number` |
| `bytes` | yes | `Uint8Array` |

### NativeVideoKernelLike

- **Kind**: `interface`
- **Signature**: `interface NativeVideoKernelLike { rawNativeHandle?; assets }`

| Member | Required | Type |
|---|---|---|
| `rawNativeHandle` | no | `unknown` |
| `assets` | yes | `{ createDynamicTexture(desc: { readonly width: number; readonly height: number; readonly format: nu…` |

### NativeVideoMediaHost

- **Kind**: `interface`
- **Signature**: `interface NativeVideoMediaHost { attach; tick; activeCount; dispose }`

| Member | Required | Type |
|---|---|---|
| `attach` | yes | `(element: Record<string, unknown>) => void` |
| `tick` | yes | `(nowMs: number) => void` |
| `activeCount` | yes | `number` |
| `dispose` | yes | `() => void` |

### NativeVideoMediaHostOptions

- **Kind**: `interface`
- **Signature**: `interface NativeVideoMediaHostOptions { kernel; blitzUi; spi; origin; assetPrefixes?; bundlePathMarkers?; rewriteFileUrl?; openVideo?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `kernel` | yes | `NativeVideoKernelLike` |
| `blitzUi` | yes | `Pick<BlitzUi, 'setCanvasTexture'> & Partial<Pick<BlitzUi, 'getComputedStyle'>>` |
| `spi` | yes | `Pick<NativeHostSpi, 'assetExists'>` |
| `origin` | yes | `string` |
| `assetPrefixes` | no | `readonly string[]` |
| `bundlePathMarkers` | no | `readonly string[]` |
| `rewriteFileUrl` | no | `(strippedPath: string, origin: string) => string \| null` |
| `openVideo` | no | `typeof openNativeVideo` |
| `isDocumentHidden` | no | `() => boolean` |

### nativeWindowDisplay

- **Kind**: `function`
- **Signature**: `(facts: NativeWindowFacts) => DisplayFacts`
- **Summary**: Display facts for the platform's initial state.

### NativeWindowFacts

- **Kind**: `interface`
- **Signature**: `interface NativeWindowFacts { width; height; scaleFactor; visible; fullscreen?; safeAreaTop?; safeAreaRight?; safeAreaBottom?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `scaleFactor` | yes | `number` |
| `visible` | yes | `boolean` |
| `fullscreen` | no | `boolean` |
| `safeAreaTop` | no | `number` |
| `safeAreaRight` | no | `number` |
| `safeAreaBottom` | no | `number` |
| `safeAreaLeft` | no | `number` |

### NativeWindowInputEvent

- **Kind**: `type`
- **Signature**: `type NativeWindowInputEvent = | { readonly kind: 'redraw' | 'display' | 'close-requested' | 'surface-lost' | 'pointer-leave' } | { readonly kind: 'visibility'; readonly visible: boolean } | { readonl…`
- **Summary**: One decoded window or touch event, with pointer coordinates in physical drawing-buffer pixels.

### NativeWindowRouter

- **Kind**: `interface`
- **Signature**: `interface NativeWindowRouter { route; visible }`

| Member | Required | Type |
|---|---|---|
| `route` | yes | `(events: readonly NativeWindowInputEvent[]) => { closed: boolean; redraw: boolean }` |
| `visible` | yes | `() => boolean` |

### NativeWindowRouterOptions

- **Kind**: `interface`
- **Signature**: `interface NativeWindowRouterOptions { platform; facts; input; close; setFullscreen? }`

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `NativePlatform` |
| `facts` | yes | `() => NativeWindowFacts` |
| `input` | yes | `(event: NativeWindowInputEvent, pixelRatio: number) => void` |
| `close` | yes | `() => void` |
| `setFullscreen` | no | `(fullscreen: boolean) => boolean` |

### NativeWorkerHandle

- **Kind**: `interface`
- **Signature**: `interface NativeWorkerHandle { postMessage; addEventListener; removeEventListener; terminate }`

| Member | Required | Type |
|---|---|---|
| `postMessage` | yes | `(message: unknown, transfer?: Transferable[]) => void` |
| `addEventListener` | yes | `(type: 'message' \| 'error', listener: (ev: { data?: unknown; message?: string })…) => void` |
| `removeEventListener` | yes | `(type: 'message' \| 'error', listener: (ev: { data?: unknown; message?: string })…) => void` |
| `terminate` | yes | `() => void` |

### NativeWorkerPool

- **Kind**: `class`
- **Signature**: `class NativeWorkerPool { registerBlobUrl(), revokeBlobUrl(), spawn(), terminateAll() }`

### NativeWorkerSpawnOptions

- **Kind**: `interface`
- **Signature**: `interface NativeWorkerSpawnOptions { name?; type? }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `type` | no | `'classic' \| 'module'` |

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

### OpenXrFramePacer

- **Kind**: `interface`
- **Signature**: `interface OpenXrFramePacer { transport; displayRefreshRateHz; eyeWidth; eyeHeight; scheduleFrame? }`
- **Summary**: Minimal structural OpenXR frame-pacing controller accepted by `createOpenXrHostPlatform` so `@forgeax/engine-platform-native` stays decoupled from `@forgeax/engine-xr`.

| Member | Required | Type |
|---|---|---|
| `transport` | yes | `TTransport` |
| `displayRefreshRateHz` | yes | `number` |
| `eyeWidth` | yes | `number` |
| `eyeHeight` | yes | `number` |
| `scheduleFrame` | no | `(callback: () => void) => () => void` |

### OpenXrHostPlatform

- **Kind**: `interface`
- **Signature**: `interface OpenXrHostPlatform { xrTransport; xrRefreshRateHz }`

| Member | Required | Type |
|---|---|---|
| `xrTransport` | yes | `TTransport` |
| `xrRefreshRateHz` | yes | `number` |

### OpenXrHostPlatformOptions

- **Kind**: `interface`
- **Signature**: `interface OpenXrHostPlatformOptions { spi; xr }`

| Member | Required | Type |
|---|---|---|
| `spi` | yes | `NativeHostSpi` |
| `xr` | yes | `OpenXrFramePacer<TTransport>` |

### readVfsAssetWithFallback

- **Kind**: `function`
- **Signature**: `(spi: Pick<NativeHostSpi, "assetExists" | "readAsset">, relPath: string, prefixes?: readonly string[]) => Uint8Array | null`

### resizeRgbaBitmap

- **Kind**: `function`
- **Signature**: `(src: Uint8Array, sw: number, sh: number, dw: number, dh: number) => Uint8Array`

### resolveVfsAssetPath

- **Kind**: `function`
- **Signature**: `(spi: Pick<NativeHostSpi, "assetExists">, relPath: string, prefixes?: readonly string[]) => string | null`
- **Summary**: Resolves a relative VFS asset path across configured prefixes (`''`, `'bundle'`, `'assets'`), falling back from `'assets/...'` to unprefixed paths when matching staged native bundles.

### RgbaImageDecoder

- **Kind**: `type`
- **Signature**: `type RgbaImageDecoder = ( bytes: Uint8Array, ) => Result<DecodedRgbaImage, Error> | Promise<Result<DecodedRgbaImage, Error>>`

### V8HostGlobals

- **Kind**: `interface`
- **Signature**: `interface V8HostGlobals { __forgeaxNative; __v8Serialize; __v8Deserialize; __forgeaxHost }`

| Member | Required | Type |
|---|---|---|
| `__forgeaxNative` | yes | `ForgeaxNativeCAbiHost` |
| `__v8Serialize` | yes | `(value: unknown) => Uint8Array` |
| `__v8Deserialize` | yes | `(bytes: Uint8Array) => unknown` |
| `__forgeaxHost` | yes | `{ readonly platform: NativeOsPlatform; readonly arch: 'arm64' \| 'x64'; readonly hardwareConcurrency…` |
