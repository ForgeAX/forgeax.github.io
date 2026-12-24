# @forgeax/engine/platform-wechat

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 43 个导出

WeChat Mini Game host facts and native domain adapters.

```ts
import { ... } from '@forgeax/engine/platform-wechat';
```

## 导出符号

### createWechatAudioBackend

- **类型**: `function`
- **签名**: `(source: WechatAudioSource, platform: Platform, options: WechatAudioOptions) => AudioBackend`
- **说明**: Lazy native Context and scoped lifecycle; all decoding, nodes and buses retain WebAudio ownership.

### createWechatFileStore

- **类型**: `function`
- **签名**: `(source: WechatStorageSource, projectId: string, purpose: string) => FileStore`
- **说明**: Open native descriptors for offset reads and bounded incremental writes.

### createWechatInputBackend

- **类型**: `function`
- **签名**: `(source: WechatTouchSource, platform: Platform, options?: WechatInputOptions) => Result<InputBackend, PlatformError>`
- **说明**: Borrow the platform; the returned InputBackend owns only its native input listeners.

### createWechatPackageFetcher

- **类型**: `function`
- **签名**: `(source: WechatPackageSource, options: { readonly root: string; readonly baseUrl: string; readonly encoding?: "br"; }) => PackageFetcher`
- **说明**: Read the producer's package namespace.

### createWechatPlatform

- **类型**: `function`
- **签名**: `(host: WechatHost, canvas?: WechatCanvas) => Result<WechatPlatform, PlatformError>`
- **说明**: Call from the generated entry before creating any auxiliary canvas.

### createWechatRecordStore

- **类型**: `function`
- **签名**: `(source: WechatStorageSource, projectId: string, purpose: string) => RecordStore`
- **说明**: Alternate self-validating slots so an interrupted write leaves a complete previous record.

### createWechatRemotePackageFetcher

- **类型**: `function`
- **签名**: `(source: WechatDownloadSource, options: WechatRemotePackageOptions) => { readonly fetch: PackageFetcher; dispose(): Promise<void>; }`
- **说明**: Read one remote publication namespace through the existing Catalog/Pack contract.

### createWechatSocketConnector

- **类型**: `function`
- **签名**: `(wx: WechatSocketSource, url: string, options?: WechatSocketOptions) => WechatSocketConnector`
- **说明**: Each connect creates one isolated SocketTask attachment with bounded queues and late-callback fencing.

### createWechatTextReader

- **类型**: `function`
- **签名**: `(source: WechatTextSource) => (path: string) => Promise<string>`
- **说明**: Native UTF-8 file reader for ShaderRegistry and other owner-defined text inputs.

### createWechatWasmHost

- **类型**: `function`
- **签名**: `(source: WechatWasmSource, path: string) => ResultErr<PlatformError> | ResultOk<{ now: () => number; readWasm: () => Promise<Uint8Array<ArrayBufferLike>>; instantiate: (imports: NativeWgpuImports) =>…`
- **说明**: Bind one published WASM path; each domain retains its own imports and finalizer.

### createWechatWgpuHost

- **类型**: `function`
- **签名**: `(source: WechatWasmSource, path: string, surfaces: readonly NativeWgpuCanvas[]) => Result<NativeWgpuHost, PlatformError>`
- **说明**: Bind the immutable packaged path to both integrity reads and native instantiation.

### isWechatSocketError

- **类型**: `function`
- **签名**: `(value: unknown) => value is WechatSocketError`

### WechatAudioOptions

- **类型**: `interface`
- **签名**: `interface WechatAudioOptions { onError }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `onError` | 是 | `(error: PlatformError) => void` |

### WechatAudioSource

- **类型**: `interface`
- **签名**: `interface WechatAudioSource { createWebAudioContext?; onTouchStart?; offTouchStart?; onAudioInterruptionBegin?; offAudioInterruptionBegin?; onAudioInterruptionEnd?; offAudioInterruptionEnd? }`
- **说明**: The context is admitted against the Web Audio owner's consumed native surface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `createWebAudioContext` | 否 | `() => unknown` |
| `onTouchStart` | 否 | `(listener: () => void) => void` |
| `offTouchStart` | 否 | `(listener: () => void) => void` |
| `onAudioInterruptionBegin` | 否 | `(listener: () => void) => void` |
| `offAudioInterruptionBegin` | 否 | `(listener: () => void) => void` |
| `onAudioInterruptionEnd` | 否 | `(listener: () => void) => void` |
| `offAudioInterruptionEnd` | 否 | `(listener: () => void) => void` |

### WechatCacheFiles

- **类型**: `interface`
- **签名**: `interface WechatCacheFiles { stat; writeFile; rename }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stat` | 是 | `(options: { readonly path: string } & Completion<{ readonly stats: { readonly si…) => void` |
| `writeFile` | 是 | `(options: { readonly filePath: string; readonly data: ArrayBuffer } & Completion) => void` |
| `rename` | 是 | `(options: { readonly oldPath: string; readonly newPath: string } & Completion) => void` |

### WechatCanvas

- **类型**: `interface`
- **签名**: `interface WechatCanvas { width; height }`
- **说明**: Only the native Mini Game operations consumed by the platform owner.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### WechatDownloadCacheOptions

- **类型**: `interface`
- **签名**: `interface WechatDownloadCacheOptions { publicationDigest; maxBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `publicationDigest` | 是 | `string` |
| `maxBytes` | 是 | `number` |

### WechatDownloadFiles

- **类型**: `interface`
- **签名**: `interface WechatDownloadFiles { mkdir; readdir; readFile; unlink }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mkdir` | 是 | `(options: { readonly dirPath: string; readonly recursive: true } & Completion) => void` |
| `readdir` | 是 | `(options: { readonly dirPath: string } & Completion<{ readonly files: string[] }>) => void` |
| `readFile` | 是 | `(options: { readonly filePath: string } & Completion<{ readonly data: ArrayBuffe…) => void` |
| `unlink` | 是 | `(options: { readonly filePath: string } & Completion) => void` |

### WechatDownloadSource

- **类型**: `interface`
- **签名**: `interface WechatDownloadSource { env; getFileSystemManager; downloadFile }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `env` | 是 | `{ readonly USER_DATA_PATH: string }` |
| `getFileSystemManager` | 是 | `() => WechatRemoteFiles` |
| `downloadFile` | 是 | `(options: { readonly url: string; readonly filePath: string; readonly timeout: n…) => { abort(): void }` |

### WechatHost

- **类型**: `interface`
- **签名**: `interface WechatHost { wx; requestAnimationFrame; cancelAnimationFrame }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wx` | 是 | `{ createCanvas(): WechatCanvas; getPerformance(): { now(): number }; getDeviceInfo(): { readonly pl…` |
| `requestAnimationFrame` | 是 | `(callback: () => void) => unknown` |
| `cancelAnimationFrame` | 是 | `(id: unknown) => void` |

### WechatInputOptions

- **类型**: `interface`
- **签名**: `interface WechatInputOptions { ui?; keyboard?; onError? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ui` | 否 | `BlitzUiInput` |
| `keyboard` | 否 | `WechatKeyboardSource` |
| `onError` | 否 | `(error: PlatformError) => void` |

### WechatKeyboardEvent

- **类型**: `interface`
- **签名**: `interface WechatKeyboardEvent { value }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `string` |

### WechatKeyboardSource

- **类型**: `interface`
- **签名**: `interface WechatKeyboardSource { showKeyboard; hideKeyboard; onKeyboardInput; offKeyboardInput; onKeyboardConfirm; offKeyboardConfirm; onKeyboardComplete; offKeyboardComplete }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `showKeyboard` | 是 | `(options: { readonly defaultValue: string; readonly maxLength: number; readonly …) => void` |
| `hideKeyboard` | 是 | `(options: { readonly fail: (cause: unknown) => void }) => void` |
| `onKeyboardInput` | 是 | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `offKeyboardInput` | 是 | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `onKeyboardConfirm` | 是 | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `offKeyboardConfirm` | 是 | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `onKeyboardComplete` | 是 | `(listener: (event: WechatKeyboardEvent) => void) => void` |
| `offKeyboardComplete` | 是 | `(listener: (event: WechatKeyboardEvent) => void) => void` |

### WechatPackageSource

- **类型**: `interface`
- **签名**: `interface WechatPackageSource { getFileSystemManager }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `getFileSystemManager` | 是 | `() => { readFile(options: { readonly filePath: string; readonly s…` |

### WechatPlatform

- **类型**: `interface`
- **签名**: `interface WechatPlatform { canvas }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `canvas` | 是 | `WechatCanvas` |

### WechatRemotePackageOptions

- **类型**: `interface`
- **签名**: `interface WechatRemotePackageOptions { baseUrl; directory; timeoutMs?; cache?; brotli?; onError }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseUrl` | 是 | `string` |
| `directory` | 是 | `string` |
| `timeoutMs` | 否 | `number` |
| `cache` | 否 | `WechatDownloadCacheOptions` |
| `brotli` | 否 | `(relativePath: string) => BrotliDownload \| undefined` |
| `onError` | 是 | `(cause: unknown) => void` |

### WechatSocket

- **类型**: `interface`
- **签名**: `interface WechatSocket { attachmentId; state; bufferedBytes; pendingSends; queuedBytes; poll; send; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attachmentId` | 是 | `number` |
| `state` | 是 | `'open' \| 'closed'` |
| `bufferedBytes` | 是 | `number` |
| `pendingSends` | 是 | `number` |
| `queuedBytes` | 是 | `number` |
| `poll` | 是 | `() => WechatSocketEvent[]` |
| `send` | 是 | `(data: Uint8Array) => Result<void, WechatSocketError>` |
| `close` | 是 | `(code?: number) => Result<void, WechatSocketError>` |

### WechatSocketCloseEvent

- **类型**: `interface`
- **签名**: `interface WechatSocketCloseEvent { attachmentId; code; reason; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attachmentId` | 是 | `number` |
| `code` | 是 | `number` |
| `reason` | 是 | `string` |
| `error` | 否 | `WechatSocketError` |

### WechatSocketConnector

- **类型**: `interface`
- **签名**: `interface WechatSocketConnector { connect }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `connect` | 是 | `(signal: AbortSignal) => Promise<Result<WechatSocket, WechatSocketError>>` |

### WechatSocketError

- **类型**: `class`
- **签名**: `class WechatSocketError`

### WechatSocketErrorCode

- **类型**: `type`
- **签名**: `type WechatSocketErrorCode = | 'connection-failed' | 'send-failed' | 'connection-closed' | 'already-closed'`

### WechatSocketErrorDetail

- **类型**: `type`
- **签名**: `type WechatSocketErrorDetail = | { readonly code: 'connection-failed'; readonly address: string; readonly cause: string } | { readonly code: 'send-failed'; readonly attachmentId: number; readonly cau…`

### WechatSocketEvent

- **类型**: `type`
- **签名**: `type WechatSocketEvent = | { readonly kind: 'open'; readonly attachmentId: number } | { readonly kind: 'message'; readonly attachmentId: number; readonly data: Uint8Array } | { readonly kind: 'close'…`

### WechatSocketOptions

- **类型**: `interface`
- **签名**: `interface WechatSocketOptions { header?; protocols?; maxQueuedEvents?; maxQueuedBytes?; maxBufferedBytes?; onClose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `header` | 否 | `Readonly<Record<string, string>>` |
| `protocols` | 否 | `readonly string[]` |
| `maxQueuedEvents` | 否 | `number` |
| `maxQueuedBytes` | 否 | `number` |
| `maxBufferedBytes` | 否 | `number` |
| `onClose` | 否 | `(event: WechatSocketCloseEvent) => void` |

### WechatSocketSource

- **类型**: `interface`
- **签名**: `interface WechatSocketSource { connectSocket }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `connectSocket` | 是 | `(options: { readonly url: string; readonly header?: Readonly<Record<string, stri…) => WechatSocketTask` |

### WechatSocketTask

- **类型**: `interface`
- **签名**: `interface WechatSocketTask { onOpen; onMessage; onError; onClose; send; close }`
- **说明**: Task-local API: global wx.onSocket* callbacks cannot isolate attachments.

| 成员 | 必填 | 类型 |
|---|---|---|
| `onOpen` | 是 | `(listener: () => void) => void` |
| `onMessage` | 是 | `(listener: (event: { readonly data: string \| ArrayBuffer }) => void) => void` |
| `onError` | 是 | `(listener: (cause: unknown) => void) => void` |
| `onClose` | 是 | `(listener: (event: { readonly code: number; readonly reason: string }) => void) => void` |
| `send` | 是 | `(options: { readonly data: ArrayBuffer; readonly success: () => void; readonly f…) => void` |
| `close` | 是 | `(options: { readonly code: number; readonly fail: (cause: unknown) => void }) => void` |

### WechatStorageSource

- **类型**: `interface`
- **签名**: `interface WechatStorageSource { env?; getFileSystemManager? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `env` | 否 | `{ readonly USER_DATA_PATH?: string }` |
| `getFileSystemManager` | 否 | `() => object` |

### WechatTextSource

- **类型**: `interface`
- **签名**: `interface WechatTextSource { getFileSystemManager }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `getFileSystemManager` | 是 | `() => { readFile(options: { readonly filePath: string; readonly e…` |

### WechatTouch

- **类型**: `interface`
- **签名**: `interface WechatTouch { identifier; clientX; clientY; force? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identifier` | 是 | `number` |
| `clientX` | 是 | `number` |
| `clientY` | 是 | `number` |
| `force` | 否 | `number` |

### WechatTouchEvent

- **类型**: `interface`
- **签名**: `interface WechatTouchEvent { changedTouches }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `changedTouches` | 是 | `readonly WechatTouch[]` |

### WechatTouchSource

- **类型**: `interface`
- **签名**: `interface WechatTouchSource { onTouchStart; offTouchStart; onTouchMove; offTouchMove; onTouchEnd; offTouchEnd; onTouchCancel; offTouchCancel }`
- **说明**: Native touch acquisition only.

| 成员 | 必填 | 类型 |
|---|---|---|
| `onTouchStart` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchStart` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |
| `onTouchMove` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchMove` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |
| `onTouchEnd` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchEnd` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |
| `onTouchCancel` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |
| `offTouchCancel` | 是 | `(listener: (event: WechatTouchEvent) => void) => void` |

### WechatWasmSource

- **类型**: `interface`
- **签名**: `interface WechatWasmSource { wx; WXWebAssembly }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wx` | 是 | `WechatPackageSource & WechatClockSource` |
| `WXWebAssembly` | 是 | `{ instantiate(path: string, imports: NativeWgpuImports): Promise<NativeWgpuInstance>; }` |

### WechatWindowInfo

- **类型**: `interface`
- **签名**: `interface WechatWindowInfo { windowWidth; windowHeight; pixelRatio; safeArea? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `windowWidth` | 是 | `number` |
| `windowHeight` | 是 | `number` |
| `pixelRatio` | 是 | `number` |
| `safeArea` | 否 | `{ readonly left: number; readonly top: number; readonly width: number; readonly height: number; }` |
