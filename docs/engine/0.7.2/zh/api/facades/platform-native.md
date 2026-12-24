# @forgeax/engine/platform-native

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 62 个导出

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, Player storage, media decoding, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native';
```

## 导出符号

### BoundedWorkerPoolOptions

- **类型**: `interface`
- **签名**: `interface BoundedWorkerPoolOptions { maxWorkers? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxWorkers` | 否 | `number` |

### createNativeFileStore

- **类型**: `function`
- **签名**: `(host: NativeDataHost & Pick<NativeHostSpi, "getRandomValues">, directory: string) => FileStore`
- **说明**: Sealed binary files in one directory of the Player data root.

### createNativeFramePump

- **类型**: `function`
- **签名**: `(options: NativeFramePumpOptions) => NativeFramePump`
- **说明**: Runs frames from window redraw events and keeps polling while hidden.

### createNativeImageBitmapFactory

- **类型**: `function`
- **签名**: `(decodeRgba: RgbaImageDecoder) => (source: unknown, ...rest: unknown[]) => Promise<NativeImageBitmap>`

### createNativeInput

- **类型**: `function`
- **签名**: `(ui: NativeUi, setCursorGrab?: (locked: boolean) => boolean, devices?: NativeInputDevices) => InputBackend & { accept(event: NativeWindowInputEvent, pixelRatio: number): void; refreshImeArea(): void;…`
- **说明**: Input backend fed by window events.

### createNativePackageFetcher

- **类型**: `function`
- **签名**: `(host: NativeAssetHost) => PackageFetcher`
- **说明**: Serves Catalog, Pack and asset requests from the installed game through the Player asset root.

### createNativePlatform

- **类型**: `function`
- **签名**: `(options: NativePlatformOptions) => NativePlatform`

### createNativePreferenceStorage

- **类型**: `function`
- **签名**: `(host: NativeDataHost, path: string) => { read(): Promise<string | null>; write(text: string): Promise<void>; flush: () => Promise<void>; }`
- **说明**: Complete preference text with atomic replacement; writes are applied in order.

### createNativeRecordStore

- **类型**: `function`
- **签名**: `(host: NativeDataHost, directory: string, options?: NativeRecordStoreOptions) => RecordStore`
- **说明**: Whole-record storage in one directory of the Player data root.

### createNativeVideoMediaHost

- **类型**: `function`
- **签名**: `(options: NativeVideoMediaHostOptions) => NativeVideoMediaHost`

### createNativeWindowRouter

- **类型**: `function`
- **签名**: `(options: NativeWindowRouterOptions) => NativeWindowRouter`

### createOpenXrHostPlatform

- **类型**: `function`
- **签名**: `<TTransport>(options: OpenXrHostPlatformOptions<TTransport>) => OpenXrHostPlatform<TTransport>`
- **说明**: Creates a native `Platform` whose `requestFrame` cadence is driven by the OpenXR 1.1 runtime (`xrWaitFrame`) rather than a flat-screen `Choreographer` or `60Hz` timer, exposing the bound `xrTransport`

### createV8HostSpi

- **类型**: `function`
- **签名**: `(globals?: V8HostGlobals) => NativeHostSpi`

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

### DEFAULT_MAX_NATIVE_WORKERS

- **类型**: `const`
- **签名**: `4`

### NativeAssetHost

- **类型**: `type`
- **签名**: `type NativeAssetHost = Pick<NativeHostSpi, 'readAsset' | 'assetExists'>`

### NativeBridge

- **类型**: `class`
- **签名**: `class NativeBridge { registerMock(), emit(), hasPlugin(), invoke(), subscribe() }`

### NativeBridgeError

- **类型**: `interface`
- **签名**: `interface NativeBridgeError { code; plugin; method; message }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `NativeBridgeErrorCode` |
| `plugin` | 是 | `string` |
| `method` | 是 | `string` |
| `message` | 是 | `string` |

### NativeBridgeErrorCode

- **类型**: `type`
- **签名**: `type NativeBridgeErrorCode = | 'bridge-plugin-unavailable' | 'bridge-method-failed' | 'bridge-invalid-payload' | 'bridge-timeout'`

### NativeBridgeEvent

- **类型**: `interface`
- **签名**: `interface NativeBridgeEvent { plugin; event; payload }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `plugin` | 是 | `string` |
| `event` | 是 | `string` |
| `payload` | 是 | `unknown` |

### NativeBridgeTransport

- **类型**: `interface`
- **签名**: `interface NativeBridgeTransport { hasPlugin; invoke; subscribe }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasPlugin` | 是 | `(plugin: string) => boolean` |
| `invoke` | 是 | `(plugin: string, method: string, payload?: unknown, transfer?: Uint8Array) => Promise<Result<T, NativeBridgeError>>` |
| `subscribe` | 是 | `(listener: (event: NativeBridgeEvent) => void) => () => void` |

### NativeDataHost

- **类型**: `type`
- **签名**: `type NativeDataHost = Pick<NativeHostSpi, 'readData' | 'writeDataAtomic' | 'deleteData'>`

### NativeExtensionRegistry

- **类型**: `interface`
- **签名**: `interface NativeExtensionRegistry { loadLibrary; list; has; invoke; unregister }`
- **说明**: Lightweight Game Native Extension Registry SPI (Layer 1/2).

| 成员 | 必填 | 类型 |
|---|---|---|
| `loadLibrary` | 是 | `(path: string) => string` |
| `list` | 是 | `() => string[]` |
| `has` | 是 | `(name: string) => boolean` |
| `invoke` | 是 | `(name: string, method: string, payload?: ArrayBufferView \| Uint8Array) => Uint8Array` |
| `unregister` | 是 | `(name: string) => boolean` |

### NativeFramePump

- **类型**: `interface`
- **签名**: `interface NativeFramePump { requestHostFrame; start }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestHostFrame` | 是 | `(callback: () => void) => () => void` |
| `start` | 是 | `(router: NativeWindowRouter) => () => void` |

### NativeFramePumpOptions

- **类型**: `interface`
- **签名**: `interface NativeFramePumpOptions { poll; requestRedraw?; now; fail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `poll` | 是 | `() => readonly NativeWindowInputEvent[]` |
| `requestRedraw` | 否 | `() => void` |
| `now` | 是 | `() => number` |
| `fail` | 是 | `(error: unknown) => void` |

### NativeHostSpi

- **类型**: `interface`
- **签名**: `interface NativeHostSpi { hostKind; platform; arch; hardwareConcurrency; observedLogicalCores?; memoryGiB?; osVersion?; deviceModel?, … (+18) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hostKind` | 是 | `'node' \| 'v8-host' \| 'mock'` |
| `platform` | 是 | `NativeOsPlatform` |
| `arch` | 是 | `'arm64' \| 'x64'` |
| `hardwareConcurrency` | 是 | `number` |
| `observedLogicalCores` | 否 | `number` |
| `memoryGiB` | 否 | `number` |
| `osVersion` | 否 | `string` |
| `deviceModel` | 否 | `string` |
| `v8Version` | 否 | `string` |
| `readAsset` | 是 | `(relPath: string) => Uint8Array` |
| `assetExists` | 是 | `(relPath: string) => boolean` |
| `readAssetCandidatesAsync` | 否 | `(candidates: readonly string[], range?: NativeVfsByteRange \| null) => Promise<NativeVfsReadResult>` |
| `readData` | 是 | `(relPath: string) => Uint8Array \| null` |
| `writeDataAtomic` | 是 | `(relPath: string, bytes: Uint8Array) => void` |
| `deleteData` | 是 | `(relPath: string) => boolean` |
| `listData` | 是 | `(relDir: string) => string[]` |
| `serialize` | 是 | `(value: unknown) => Uint8Array` |
| `deserialize` | 是 | `(bytes: Uint8Array) => unknown` |
| `gzipCompress` | 是 | `(bytes: Uint8Array) => Uint8Array` |
| `gzipDecompress` | 是 | `(bytes: Uint8Array) => Uint8Array` |
| `nowMs` | 是 | `() => number` |
| `getRandomValues` | 是 | `(target: Uint8Array) => Uint8Array` |
| `httpRequest` | 否 | `(request: NativeHttpRequest) => Promise<NativeHttpResponse>` |
| `spawnWorker` | 是 | `(scriptPathOrBlobSource: string, isBlobSource: boolean, options?: NativeWorkerSp…) => NativeWorkerHandle` |
| `bridge` | 是 | `NativeBridgeTransport` |
| `extensions` | 否 | `NativeExtensionRegistry` |

### NativeHttpRequest

- **类型**: `interface`
- **签名**: `interface NativeHttpRequest { url; method?; headers?; body? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `url` | 是 | `string` |
| `method` | 否 | `string` |
| `headers` | 否 | `Readonly<Record<string, string>>` |
| `body` | 否 | `Uint8Array` |

### NativeHttpResponse

- **类型**: `interface`
- **签名**: `interface NativeHttpResponse { status; statusText; headers; body; finalUrl? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `number` |
| `statusText` | 是 | `string` |
| `headers` | 是 | `Readonly<Record<string, string>>` |
| `body` | 是 | `Uint8Array` |
| `finalUrl` | 否 | `string` |

### NativeImageBitmap

- **类型**: `class`
- **签名**: `class NativeImageBitmap { close() }`

### NativeInputDevices

- **类型**: `interface`
- **签名**: `interface NativeInputDevices { touchCapable?; setImeArea?; gamepads? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `touchCapable` | 否 | `boolean` |
| `setImeArea` | 否 | `(area: readonly [number, number, number, number] \| null) => number` |
| `gamepads` | 否 | `() => \| readonly { readonly index: number; readonly buttons: read…` |

### NativeOsPlatform

- **类型**: `type`
- **签名**: `type NativeOsPlatform = 'darwin' | 'win32' | 'linux' | 'android' | 'ios'`

### nativePackageUrl

- **类型**: `const`
- **签名**: `"https:`

### NativePlatform

- **类型**: `class`
- **签名**: `class NativePlatform { now(), requestFrame(), display(), visible(), subscribe(), pushEvent(), dispose() }`

### NativePlatformOptions

- **类型**: `interface`
- **签名**: `interface NativePlatformOptions { spi; initialDisplay; requestHostFrame? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spi` | 是 | `NativeHostSpi` |
| `initialDisplay` | 是 | `DisplayFacts` |
| `requestHostFrame` | 否 | `(callback: () => void) => () => void` |

### NativePluginMockHandler

- **类型**: `type`
- **签名**: `type NativePluginMockHandler = ( method: string, payload: unknown, transfer?: Uint8Array, ) => Promise<unknown> | unknown`

### NativeRecordStoreOptions

- **类型**: `interface`
- **签名**: `interface NativeRecordStoreOptions { fileName?; maxBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fileName` | 否 | `(key: string) => string` |
| `maxBytes` | 否 | `number` |

### NativeUi

- **类型**: `type`
- **签名**: `type NativeUi = NativeUiPointer & Partial<Pick<BlitzDesktopInput, 'key' | 'composition' | 'focusedTextArea' | 'subscribeFocus'>>`

### NativeUiPointer

- **类型**: `interface`
- **签名**: `interface NativeUiPointer { pointer; wheel?; cancel }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointer` | 是 | `(event: { readonly phase: 'down' \| 'move' \| 'up' \| 'cancel'; readonly pointerId:…) => boolean` |
| `wheel` | 否 | `(event: { x: number; y: number; deltaX: number; deltaY: number }) => boolean` |
| `cancel` | 是 | `(options?: { readonly preserveFocus?: boolean }) => void` |

### NativeVfsByteRange

- **类型**: `interface`
- **签名**: `interface NativeVfsByteRange { start; end }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `start` | 是 | `number` |
| `end` | 是 | `number` |

### NativeVfsReadResult

- **类型**: `interface`
- **签名**: `interface NativeVfsReadResult { status; totalLength; rangeStart; rangeEnd; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `200 \| 206 \| 404 \| 416` |
| `totalLength` | 是 | `number` |
| `rangeStart` | 是 | `number` |
| `rangeEnd` | 是 | `number` |
| `bytes` | 是 | `Uint8Array` |

### NativeVideoKernelLike

- **类型**: `interface`
- **签名**: `interface NativeVideoKernelLike { rawNativeHandle?; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rawNativeHandle` | 否 | `unknown` |
| `assets` | 是 | `{ createDynamicTexture(desc: { readonly width: number; readonly height: number; readonly format: nu…` |

### NativeVideoMediaHost

- **类型**: `interface`
- **签名**: `interface NativeVideoMediaHost { attach; tick; activeCount; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attach` | 是 | `(element: Record<string, unknown>) => void` |
| `tick` | 是 | `(nowMs: number) => void` |
| `activeCount` | 是 | `number` |
| `dispose` | 是 | `() => void` |

### NativeVideoMediaHostOptions

- **类型**: `interface`
- **签名**: `interface NativeVideoMediaHostOptions { kernel; blitzUi; spi; origin; assetPrefixes?; bundlePathMarkers?; rewriteFileUrl?; openVideo?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 是 | `NativeVideoKernelLike` |
| `blitzUi` | 是 | `Pick<BlitzUi, 'setCanvasTexture'> & Partial<Pick<BlitzUi, 'getComputedStyle'>>` |
| `spi` | 是 | `Pick<NativeHostSpi, 'assetExists'>` |
| `origin` | 是 | `string` |
| `assetPrefixes` | 否 | `readonly string[]` |
| `bundlePathMarkers` | 否 | `readonly string[]` |
| `rewriteFileUrl` | 否 | `(strippedPath: string, origin: string) => string \| null` |
| `openVideo` | 否 | `typeof openNativeVideo` |
| `isDocumentHidden` | 否 | `() => boolean` |

### nativeWindowDisplay

- **类型**: `function`
- **签名**: `(facts: NativeWindowFacts) => DisplayFacts`
- **说明**: Display facts for the platform's initial state.

### NativeWindowFacts

- **类型**: `interface`
- **签名**: `interface NativeWindowFacts { width; height; scaleFactor; visible; fullscreen?; safeAreaTop?; safeAreaRight?; safeAreaBottom?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `scaleFactor` | 是 | `number` |
| `visible` | 是 | `boolean` |
| `fullscreen` | 否 | `boolean` |
| `safeAreaTop` | 否 | `number` |
| `safeAreaRight` | 否 | `number` |
| `safeAreaBottom` | 否 | `number` |
| `safeAreaLeft` | 否 | `number` |

### NativeWindowInputEvent

- **类型**: `type`
- **签名**: `type NativeWindowInputEvent = | { readonly kind: 'redraw' | 'display' | 'close-requested' | 'surface-lost' | 'pointer-leave' } | { readonly kind: 'visibility'; readonly visible: boolean } | { readonl…`
- **说明**: One decoded window or touch event, with pointer coordinates in physical drawing-buffer pixels.

### NativeWindowRouter

- **类型**: `interface`
- **签名**: `interface NativeWindowRouter { route; visible }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `route` | 是 | `(events: readonly NativeWindowInputEvent[]) => { closed: boolean; redraw: boolean }` |
| `visible` | 是 | `() => boolean` |

### NativeWindowRouterOptions

- **类型**: `interface`
- **签名**: `interface NativeWindowRouterOptions { platform; facts; input; close; setFullscreen? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `NativePlatform` |
| `facts` | 是 | `() => NativeWindowFacts` |
| `input` | 是 | `(event: NativeWindowInputEvent, pixelRatio: number) => void` |
| `close` | 是 | `() => void` |
| `setFullscreen` | 否 | `(fullscreen: boolean) => boolean` |

### NativeWorkerHandle

- **类型**: `interface`
- **签名**: `interface NativeWorkerHandle { postMessage; addEventListener; removeEventListener; terminate }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `postMessage` | 是 | `(message: unknown, transfer?: Transferable[]) => void` |
| `addEventListener` | 是 | `(type: 'message' \| 'error', listener: (ev: { data?: unknown; message?: string })…) => void` |
| `removeEventListener` | 是 | `(type: 'message' \| 'error', listener: (ev: { data?: unknown; message?: string })…) => void` |
| `terminate` | 是 | `() => void` |

### NativeWorkerPool

- **类型**: `class`
- **签名**: `class NativeWorkerPool { registerBlobUrl(), revokeBlobUrl(), spawn(), terminateAll() }`

### NativeWorkerSpawnOptions

- **类型**: `interface`
- **签名**: `interface NativeWorkerSpawnOptions { name?; type? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `type` | 否 | `'classic' \| 'module'` |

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

### OpenXrFramePacer

- **类型**: `interface`
- **签名**: `interface OpenXrFramePacer { transport; displayRefreshRateHz; eyeWidth; eyeHeight; scheduleFrame? }`
- **说明**: Minimal structural OpenXR frame-pacing controller accepted by `createOpenXrHostPlatform` so `@forgeax/engine-platform-native` stays decoupled from `@forgeax/engine-xr`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `transport` | 是 | `TTransport` |
| `displayRefreshRateHz` | 是 | `number` |
| `eyeWidth` | 是 | `number` |
| `eyeHeight` | 是 | `number` |
| `scheduleFrame` | 否 | `(callback: () => void) => () => void` |

### OpenXrHostPlatform

- **类型**: `interface`
- **签名**: `interface OpenXrHostPlatform { xrTransport; xrRefreshRateHz }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `xrTransport` | 是 | `TTransport` |
| `xrRefreshRateHz` | 是 | `number` |

### OpenXrHostPlatformOptions

- **类型**: `interface`
- **签名**: `interface OpenXrHostPlatformOptions { spi; xr }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `spi` | 是 | `NativeHostSpi` |
| `xr` | 是 | `OpenXrFramePacer<TTransport>` |

### readVfsAssetWithFallback

- **类型**: `function`
- **签名**: `(spi: Pick<NativeHostSpi, "assetExists" | "readAsset">, relPath: string, prefixes?: readonly string[]) => Uint8Array | null`

### resizeRgbaBitmap

- **类型**: `function`
- **签名**: `(src: Uint8Array, sw: number, sh: number, dw: number, dh: number) => Uint8Array`

### resolveVfsAssetPath

- **类型**: `function`
- **签名**: `(spi: Pick<NativeHostSpi, "assetExists">, relPath: string, prefixes?: readonly string[]) => string | null`
- **说明**: Resolves a relative VFS asset path across configured prefixes (`''`, `'bundle'`, `'assets'`), falling back from `'assets/...'` to unprefixed paths when matching staged native bundles.

### RgbaImageDecoder

- **类型**: `type`
- **签名**: `type RgbaImageDecoder = ( bytes: Uint8Array, ) => Result<DecodedRgbaImage, Error> | Promise<Result<DecodedRgbaImage, Error>>`

### V8HostGlobals

- **类型**: `interface`
- **签名**: `interface V8HostGlobals { __forgeaxNative; __v8Serialize; __v8Deserialize; __forgeaxHost }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `__forgeaxNative` | 是 | `ForgeaxNativeCAbiHost` |
| `__v8Serialize` | 是 | `(value: unknown) => Uint8Array` |
| `__v8Deserialize` | 是 | `(bytes: Uint8Array) => unknown` |
| `__forgeaxHost` | 是 | `{ readonly platform: NativeOsPlatform; readonly arch: 'arm64' \| 'x64'; readonly hardwareConcurrency…` |
