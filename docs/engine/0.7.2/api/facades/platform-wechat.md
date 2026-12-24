# @forgeax/engine/platform-wechat

> ForgeAX Engine 0.7.2 · Tier: `game` · 43 exports

WeChat Mini Game host facts and native domain adapters.

```ts
import { ... } from '@forgeax/engine/platform-wechat';
```

## Exports

### createWechatAudioBackend

- **Kind**: `function`
- **Signature**: `(source: WechatAudioSource, platform: Platform, options: WechatAudioOptions) => AudioBackend`
- **Summary**: Lazy native Context and scoped lifecycle; all decoding, nodes and buses retain WebAudio ownership.

### createWechatFileStore

- **Kind**: `function`
- **Signature**: `(source: WechatStorageSource, projectId: string, purpose: string) => FileStore`
- **Summary**: Open native descriptors for offset reads and bounded incremental writes.

### createWechatInputBackend

- **Kind**: `function`
- **Signature**: `(source: WechatTouchSource, platform: Platform, options?: WechatInputOptions) => Result<InputBackend, PlatformError>`
- **Summary**: Borrow the platform; the returned InputBackend owns only its native input listeners.

### createWechatPackageFetcher

- **Kind**: `function`
- **Signature**: `(source: WechatPackageSource, options: { readonly root: string; readonly baseUrl: string; readonly encoding?: "br"; }) => PackageFetcher`
- **Summary**: Read the producer's package namespace.

### createWechatPlatform

- **Kind**: `function`
- **Signature**: `(host: WechatHost, canvas?: WechatCanvas) => Result<WechatPlatform, PlatformError>`
- **Summary**: Call from the generated entry before creating any auxiliary canvas.

### createWechatRecordStore

- **Kind**: `function`
- **Signature**: `(source: WechatStorageSource, projectId: string, purpose: string) => RecordStore`
- **Summary**: Alternate self-validating slots so an interrupted write leaves a complete previous record.

### createWechatRemotePackageFetcher

- **Kind**: `function`
- **Signature**: `(source: WechatDownloadSource, options: WechatRemotePackageOptions) => { readonly fetch: PackageFetcher; dispose(): Promise<void>; }`
- **Summary**: Read one remote publication namespace through the existing Catalog/Pack contract.

### createWechatSocketConnector

- **Kind**: `function`
- **Signature**: `(wx: WechatSocketSource, url: string, options?: WechatSocketOptions) => WechatSocketConnector`
- **Summary**: Each connect creates one isolated SocketTask attachment with bounded queues and late-callback fencing.

### createWechatTextReader

- **Kind**: `function`
- **Signature**: `(source: WechatTextSource) => (path: string) => Promise<string>`
- **Summary**: Native UTF-8 file reader for ShaderRegistry and other owner-defined text inputs.

### createWechatWasmHost

- **Kind**: `function`
- **Signature**: `(source: WechatWasmSource, path: string) => ResultErr<PlatformError> | ResultOk<{ now: () => number; readWasm: () => Promise<Uint8Array<ArrayBufferLike>>; instantiate: (imports: NativeWgpuImports) =>…`
- **Summary**: Bind one published WASM path; each domain retains its own imports and finalizer.

### createWechatWgpuHost

- **Kind**: `function`
- **Signature**: `(source: WechatWasmSource, path: string, surfaces: readonly NativeWgpuCanvas[]) => Result<NativeWgpuHost, PlatformError>`
- **Summary**: Bind the immutable packaged path to both integrity reads and native instantiation.

### isWechatSocketError

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is WechatSocketError`

### WechatAudioOptions

- **Kind**: `interface`
- **Signature**: `interface WechatAudioOptions { onError }`

| Member | Required | Type |
|---|---|---|
| `onError` | yes | `(error: PlatformError) => void` |

### WechatAudioSource

- **Kind**: `interface`
- **Signature**: `interface WechatAudioSource { createWebAudioContext?; onTouchStart?; offTouchStart?; onAudioInterruptionBegin?; offAudioInterruptionBegin?; onAudioInterruptionEnd?; offAudioInterruptionEnd? }`
- **Summary**: The context is admitted against the Web Audio owner's consumed native surface.

| Member | Required | Type |
|---|---|---|
| `createWebAudioContext` | no | `() => unknown` |
| `onTouchStart` | no | `(listener: () => void) => void` |
| `offTouchStart` | no | `(listener: () => void) => void` |
| `onAudioInterruptionBegin` | no | `(listener: () => void) => void` |
| `offAudioInterruptionBegin` | no | `(listener: () => void) => void` |
| `onAudioInterruptionEnd` | no | `(listener: () => void) => void` |
| `offAudioInterruptionEnd` | no | `(listener: () => void) => void` |

### WechatCacheFiles

- **Kind**: `interface`
- **Signature**: `interface WechatCacheFiles { stat; writeFile; rename }`

| Member | Required | Type |
|---|---|---|
| `stat` | yes | `(options: { readonly path: string } & Completion<{ readonly stats: { readonly si…) => void` |
| `writeFile` | yes | `(options: { readonly filePath: string; readonly data: ArrayBuffer } & Completion) => void` |
| `rename` | yes | `(options: { readonly oldPath: string; readonly newPath: string } & Completion) => void` |

### WechatCanvas

- **Kind**: `interface`
- **Signature**: `interface WechatCanvas { width; height }`
- **Summary**: Only the native Mini Game operations consumed by the platform owner.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### WechatDownloadCacheOptions

- **Kind**: `interface`
- **Signature**: `interface WechatDownloadCacheOptions { publicationDigest; maxBytes }`

| Member | Required | Type |
|---|---|---|
| `publicationDigest` | yes | `string` |
| `maxBytes` | yes | `number` |

### WechatDownloadFiles

- **Kind**: `interface`
- **Signature**: `interface WechatDownloadFiles { mkdir; readdir; readFile; unlink }`

| Member | Required | Type |
|---|---|---|
| `mkdir` | yes | `(options: { readonly dirPath: string; readonly recursive: true } & Completion) => void` |
| `readdir` | yes | `(options: { readonly dirPath: string } & Completion<{ readonly files: string[] }>) => void` |
| `readFile` | yes | `(options: { readonly filePath: string } & Completion<{ readonly data: ArrayBuffe…) => void` |
| `unlink` | yes | `(options: { readonly filePath: string } & Completion) => void` |

### WechatDownloadSource

- **Kind**: `interface`
- **Signature**: `interface WechatDownloadSource { env; getFileSystemManager; downloadFile }`

| Member | Required | Type |
|---|---|---|
| `env` | yes | `{ readonly USER_DATA_PATH: string }` |
| `getFileSystemManager` | yes | `() => WechatRemoteFiles` |
| `downloadFile` | yes | `(options: { readonly url: string; readonly filePath: string; readonly timeout: n…) => { abort(): void }` |

### WechatHost

- **Kind**: `interface`
- **Signature**: `interface WechatHost { wx; requestAnimationFrame; cancelAnimationFrame }`

| Member | Required | Type |
|---|---|---|
| `wx` | yes | `{ createCanvas(): WechatCanvas; getPerformance(): { now(): number }; getDeviceInfo(): { readonly pl…` |
| `requestAnimationFrame` | yes | `(callback: () => void) => unknown` |
| `cancelAnimationFrame` | yes | `(id: unknown) => void` |

### WechatInputOptions

- **Kind**: `interface`
- **Signature**: `interface WechatInputOptions { ui?; keyboard?; onError? }`

| Member | Required | Type |
|---|---|---|
| `ui` | no | `BlitzUiInput` |
| `keyboard` | no | `WechatKeyboardSource` |
| `onError` | no | `(error: PlatformError) => void` |

### WechatKeyboardEvent

- **Kind**: `interface`
- **Signature**: `interface WechatKeyboardEvent { value }`

| Member | Required | Type |
|---|---|---|
| `value` | yes | `string` |

### WechatKeyboardSource

- **Kind**: `interface`
- **Signature**: `interface WechatKeyboardSource { showKeyboard; hideKeyboard; onKeyboardInput; offKeyboardInput; onKeyboardConfirm; offKeyboardConfirm; onKeyboardComplete; offKeyboardComplete }`

| Member | Required | Type |
|---|---|---|
| `showKeyboard` | yes | `(options: { readonly defaultValue: string; readonly maxLength: number; readonly …) => void` |
| `hideKeyboard` | yes | `(options: { readonly fail: (cause: unknown) => void }) => void` |
| `onKeyboardInput` | yes | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `offKeyboardInput` | yes | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `onKeyboardConfirm` | yes | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `offKeyboardConfirm` | yes | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `onKeyboardComplete` | yes | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `offKeyboardComplete` | yes | `(listener: (event: WechatKeyboardEvent) => void) => void` |

### WechatPackageSource

- **Kind**: `interface`
- **Signature**: `interface WechatPackageSource { getFileSystemManager }`

| Member | Required | Type |
|---|---|---|
| `getFileSystemManager` | yes | `() => { readFile(options: { readonly filePath: string; readonly s…` |

### WechatPlatform

- **Kind**: `interface`
- **Signature**: `interface WechatPlatform { canvas }`

| Member | Required | Type |
|---|---|---|
| `canvas` | yes | `WechatCanvas` |

### WechatRemotePackageOptions

- **Kind**: `interface`
- **Signature**: `interface WechatRemotePackageOptions { baseUrl; directory; timeoutMs?; cache?; brotli?; onError }`

| Member | Required | Type |
|---|---|---|
| `baseUrl` | yes | `string` |
| `directory` | yes | `string` |
| `timeoutMs` | no | `number` |
| `cache` | no | `WechatDownloadCacheOptions` |
| `brotli` | no | `(relativePath: string) => BrotliDownload \| undefined` |
| `onError` | yes | `(cause: unknown) => void` |

### WechatSocket

- **Kind**: `interface`
- **Signature**: `interface WechatSocket { attachmentId; state; bufferedBytes; pendingSends; queuedBytes; poll; send; close }`

| Member | Required | Type |
|---|---|---|
| `attachmentId` | yes | `number` |
| `state` | yes | `'open' \| 'closed'` |
| `bufferedBytes` | yes | `number` |
| `pendingSends` | yes | `number` |
| `queuedBytes` | yes | `number` |
| `poll` | yes | `() => WechatSocketEvent[]` |
| `send` | yes | `(data: Uint8Array) => Result<void, WechatSocketError>` |
| `close` | yes | `(code?: number) => Result<void, WechatSocketError>` |

### WechatSocketCloseEvent

- **Kind**: `interface`
- **Signature**: `interface WechatSocketCloseEvent { attachmentId; code; reason; error? }`

| Member | Required | Type |
|---|---|---|
| `attachmentId` | yes | `number` |
| `code` | yes | `number` |
| `reason` | yes | `string` |
| `error` | no | `WechatSocketError` |

### WechatSocketConnector

- **Kind**: `interface`
- **Signature**: `interface WechatSocketConnector { connect }`

| Member | Required | Type |
|---|---|---|
| `connect` | yes | `(signal: AbortSignal) => Promise<Result<WechatSocket, WechatSocketError>>` |

### WechatSocketError

- **Kind**: `class`
- **Signature**: `class WechatSocketError`

### WechatSocketErrorCode

- **Kind**: `type`
- **Signature**: `type WechatSocketErrorCode = | 'connection-failed' | 'send-failed' | 'connection-closed' | 'already-closed'`

### WechatSocketErrorDetail

- **Kind**: `type`
- **Signature**: `type WechatSocketErrorDetail = | { readonly code: 'connection-failed'; readonly address: string; readonly cause: string } | { readonly code: 'send-failed'; readonly attachmentId: number; readonly cau…`

### WechatSocketEvent

- **Kind**: `type`
- **Signature**: `type WechatSocketEvent = | { readonly kind: 'open'; readonly attachmentId: number } | { readonly kind: 'message'; readonly attachmentId: number; readonly data: Uint8Array } | { readonly kind: 'close'…`

### WechatSocketOptions

- **Kind**: `interface`
- **Signature**: `interface WechatSocketOptions { header?; protocols?; maxQueuedEvents?; maxQueuedBytes?; maxBufferedBytes?; onClose? }`

| Member | Required | Type |
|---|---|---|
| `header` | no | `Readonly<Record<string, string>>` |
| `protocols` | no | `readonly string[]` |
| `maxQueuedEvents` | no | `number` |
| `maxQueuedBytes` | no | `number` |
| `maxBufferedBytes` | no | `number` |
| `onClose` | no | `(event: WechatSocketCloseEvent) => void` |

### WechatSocketSource

- **Kind**: `interface`
- **Signature**: `interface WechatSocketSource { connectSocket }`

| Member | Required | Type |
|---|---|---|
| `connectSocket` | yes | `(options: { readonly url: string; readonly header?: Readonly<Record<string, stri…) => WechatSocketTask` |

### WechatSocketTask

- **Kind**: `interface`
- **Signature**: `interface WechatSocketTask { onOpen; onMessage; onError; onClose; send; close }`
- **Summary**: Task-local API: global wx.onSocket* callbacks cannot isolate attachments.

| Member | Required | Type |
|---|---|---|
| `onOpen` | yes | `(listener: () => void) => void` |
| `onMessage` | yes | `(listener: (event: { readonly data: string \| ArrayBuffer }) => void) => void` |
| `onError` | yes | `(listener: (cause: unknown) => void) => void` |
| `onClose` | yes | `(listener: (event: { readonly code: number; readonly reason: string }) => void) => void` |
| `send` | yes | `(options: { readonly data: ArrayBuffer; readonly success: () => void; readonly f…) => void` |
| `close` | yes | `(options: { readonly code: number; readonly fail: (cause: unknown) => void }) => void` |

### WechatStorageSource

- **Kind**: `interface`
- **Signature**: `interface WechatStorageSource { env?; getFileSystemManager? }`

| Member | Required | Type |
|---|---|---|
| `env` | no | `{ readonly USER_DATA_PATH?: string }` |
| `getFileSystemManager` | no | `() => object` |

### WechatTextSource

- **Kind**: `interface`
- **Signature**: `interface WechatTextSource { getFileSystemManager }`

| Member | Required | Type |
|---|---|---|
| `getFileSystemManager` | yes | `() => { readFile(options: { readonly filePath: string; readonly e…` |

### WechatTouch

- **Kind**: `interface`
- **Signature**: `interface WechatTouch { identifier; clientX; clientY; force? }`

| Member | Required | Type |
|---|---|---|
| `identifier` | yes | `number` |
| `clientX` | yes | `number` |
| `clientY` | yes | `number` |
| `force` | no | `number` |

### WechatTouchEvent

- **Kind**: `interface`
- **Signature**: `interface WechatTouchEvent { changedTouches }`

| Member | Required | Type |
|---|---|---|
| `changedTouches` | yes | `readonly WechatTouch[]` |

### WechatTouchSource

- **Kind**: `interface`
- **Signature**: `interface WechatTouchSource { onTouchStart; offTouchStart; onTouchMove; offTouchMove; onTouchEnd; offTouchEnd; onTouchCancel; offTouchCancel }`
- **Summary**: Native touch acquisition only.

| Member | Required | Type |
|---|---|---|
| `onTouchStart` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchStart` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |
| `onTouchMove` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchMove` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |
| `onTouchEnd` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchEnd` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |
| `onTouchCancel` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchCancel` | yes | `(listener: (event: WechatTouchEvent) => void) => void` |

### WechatWasmSource

- **Kind**: `interface`
- **Signature**: `interface WechatWasmSource { wx; WXWebAssembly }`

| Member | Required | Type |
|---|---|---|
| `wx` | yes | `WechatPackageSource & WechatClockSource` |
| `WXWebAssembly` | yes | `{ instantiate(path: string, imports: NativeWgpuImports): Promise<NativeWgpuInstance>; }` |

### WechatWindowInfo

- **Kind**: `interface`
- **Signature**: `interface WechatWindowInfo { windowWidth; windowHeight; pixelRatio; safeArea? }`

| Member | Required | Type |
|---|---|---|
| `windowWidth` | yes | `number` |
| `windowHeight` | yes | `number` |
| `pixelRatio` | yes | `number` |
| `safeArea` | no | `{ readonly left: number; readonly top: number; readonly width: number; readonly height: number; }` |
