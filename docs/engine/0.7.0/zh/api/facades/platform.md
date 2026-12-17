# @forgeax/engine/platform

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 47 个导出

Realm-neutral host clock, native frame, display and lifecycle contracts.

```ts
import { ... } from '@forgeax/engine/platform';
```

## 导出符号

### createFileStore

- **类型**: `function`
- **签名**: `(backend: FileStorageBackend) => FileStore`

### createPlatformClock

- **类型**: `function`
- **签名**: `(read: () => number, unit: "milliseconds" | "microseconds") => PlatformClock`

### createPlatformLifecycle

- **类型**: `function`
- **签名**: `() => { bind(subscribe: (releases: PlatformRelease[]) => void): Result<void, PlatformError>; readonly disposed: boolean; emit(event: PlatformEvent): void; subscribe(listener: (event: PlatformEvent) =…`
- **说明**: Own the lifetime shared by native Platform bindings.

### createRecordStore

- **类型**: `function`
- **签名**: `(backend: RecordStorageBackend) => RecordStore`

### createTaskClient

- **类型**: `function`
- **签名**: `(port: TaskPortLike) => TaskClient`
- **说明**: An executor whose tasks run in the dispatcher at the other end of `port`.

### createTaskPool

- **类型**: `function`
- **签名**: `(options: TaskPoolOptions) => TaskPool`
- **说明**: Asynchronous task pool.

### defaultTaskWorkerCount

- **类型**: `function`
- **签名**: `(hardwareConcurrency?: number) => number`
- **说明**: Three realms are already busy (page, engine, render); at most four helpers.

### DisplayFacts

- **类型**: `interface`
- **签名**: `interface DisplayFacts { width; height; pixelRatio; safeArea; drawingWidth; drawingHeight }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `pixelRatio` | 是 | `number` |
| `safeArea` | 是 | `DisplayRect` |
| `drawingWidth` | 是 | `number` |
| `drawingHeight` | 是 | `number` |

### DisplayRect

- **类型**: `interface`
- **签名**: `interface DisplayRect { x; y; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### FileRead

- **类型**: `interface`
- **签名**: `interface FileRead { readAt; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `readAt` | 是 | `(offset: number, target: Bytes, signal: AbortSignal) => StorageResult<number>` |
| `close` | 是 | `() => StorageResult<void>` |

### FileRef

- **类型**: `interface`
- **签名**: `interface FileRef { id; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `byteLength` | 是 | `number` |

### FileStorageBackend

- **类型**: `interface`
- **签名**: `interface FileStorageBackend { open; create; remove }`
- **说明**: Native reads retain one handle until close.

| 成员 | 必填 | 类型 |
|---|---|---|
| `open` | 是 | `(ref: FileRef, signal: AbortSignal) => Promise<{ read(offset: number, target: Bytes, signal: Abort…` |
| `create` | 是 | `(byteLength: number, signal: AbortSignal) => Promise<{ readonly id: string; append(offset: number, bytes…` |
| `remove` | 是 | `(ref: FileRef, signal: AbortSignal) => Promise<void>` |

### FileStore

- **类型**: `interface`
- **签名**: `interface FileStore { openRead; beginWrite; remove }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `openRead` | 是 | `(ref: FileRef, signal: AbortSignal) => StorageResult<FileRead>` |
| `beginWrite` | 是 | `(byteLength: number, signal: AbortSignal) => StorageResult<FileWrite>` |
| `remove` | 是 | `(ref: FileRef, signal: AbortSignal) => StorageResult<void>` |

### FileWrite

- **类型**: `interface`
- **签名**: `interface FileWrite { append; commit; abort }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `append` | 是 | `(bytes: Bytes, signal: AbortSignal) => StorageResult<void>` |
| `commit` | 是 | `(signal: AbortSignal) => StorageResult<FileRef>` |
| `abort` | 是 | `() => StorageResult<void>` |

### nowMs

- **类型**: `function`
- **签名**: `() => number`

### Platform

- **类型**: `interface`
- **签名**: `interface Platform { requestFrame; display; visible; subscribe; dispose }`
- **说明**: Host facts and native callbacks; App owns frame policy and World owns game time.

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestFrame` | 是 | `(callback: () => void) => Result<PlatformRelease, PlatformError>` |
| `display` | 是 | `() => Result<DisplayFacts, PlatformError>` |
| `visible` | 是 | `() => boolean` |
| `subscribe` | 是 | `(listener: (event: PlatformEvent) => void) => Result<PlatformRelease, PlatformError>` |
| `dispose` | 是 | `() => void` |

### PlatformClock

- **类型**: `interface`
- **签名**: `interface PlatformClock { now }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `now` | 是 | `() => Result<number, PlatformError>` |

### platformError

- **类型**: `function`
- **签名**: `<C extends PlatformErrorCode>(code: C, detail: Details[C]) => ResultErr<PlatformError>`

### PlatformError

- **类型**: `type`
- **签名**: `type PlatformError = { [C in PlatformErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: Details[C]; }; }[PlatformErrorCode]`

### PlatformErrorCode

- **类型**: `type`
- **签名**: `type PlatformErrorCode = keyof Details`

### PlatformEvent

- **类型**: `type`
- **签名**: `type PlatformEvent = | { readonly kind: 'visibility'; readonly visible: boolean } | { readonly kind: 'display'; readonly display: DisplayFacts } | { readonly kind: 'memory-pressure'; readonly level: …`

### PlatformRelease

- **类型**: `type`
- **签名**: `type PlatformRelease = () => void`
- **说明**: Idempotent release; native failures throw PlatformError with all cleanup causes.

### RecordStorageBackend

- **类型**: `interface`
- **签名**: `interface RecordStorageBackend { read; replace; remove }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `(key: string, signal: AbortSignal) => Promise<Bytes \| undefined>` |
| `replace` | 是 | `(key: string, bytes: Bytes, signal: AbortSignal) => Promise<void>` |
| `remove` | 是 | `(key: string, signal: AbortSignal) => Promise<void>` |

### RecordStore

- **类型**: `interface`
- **签名**: `interface RecordStore { read; replace; remove }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `(key: string, signal: AbortSignal) => StorageResult<Bytes \| undefined>` |
| `replace` | 是 | `(key: string, bytes: Bytes, signal: AbortSignal) => StorageResult<void>` |
| `remove` | 是 | `(key: string, signal: AbortSignal) => StorageResult<void>` |

### releasePlatformResources

- **类型**: `function`
- **签名**: `(releases: Iterable<() => void>) => void`
- **说明**: Attempt every native release, preserving all failures in one structured error.

### requireStorage

- **类型**: `function`
- **签名**: `(condition: boolean, code?: StorageErrorCode) => void`

### serveTaskClient

- **类型**: `function`
- **签名**: `(port: TaskPortLike, executor: TaskExecutor) => () => void`
- **说明**: Forward a client's tasks into `executor`; returns the release.

### serveTaskWorker

- **类型**: `function`
- **签名**: `(port: Pick<MessagePort, "postMessage"> & { onmessage: ((event: MessageEvent<TaskPoolToWorkerMessage>) => void) | null; }, registry: TaskRegistry, options?: ServeTaskWorkerOptions) => void`
- **说明**: Serve tasks inside a pool Worker; one run at a time, modules initialized once.

### ServeTaskWorkerOptions

- **类型**: `interface`
- **签名**: `interface ServeTaskWorkerOptions { slices? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slices` | 否 | `SliceRegistry` |

### SliceJob

- **类型**: `interface`
- **签名**: `interface SliceJob { kind; input; count; run; timeoutMs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `input` | 是 | `I` |
| `count` | 是 | `number` |
| `run` | 是 | `(index: number) => void` |
| `timeoutMs` | 是 | `number` |

### SliceModule

- **类型**: `interface`
- **签名**: `interface SliceModule { prepare?; ready?; run }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepare` | 否 | `(value: P) => Promise<void> \| void` |
| `ready` | 否 | `(input: I) => boolean` |
| `run` | 是 | `(input: I, index: number) => void` |

### SliceOutcome

- **类型**: `interface`
- **签名**: `interface SliceOutcome { count; completed; failed; helpers; timedOut; failure }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `completed` | 是 | `number` |
| `failed` | 是 | `number` |
| `helpers` | 是 | `number` |
| `timedOut` | 是 | `boolean` |
| `failure` | 是 | `unknown` |

### SliceRegistry

- **类型**: `type`
- **签名**: `type SliceRegistry = Readonly<Record<string, SliceModule<any, any>>>`

### StorageError

- **类型**: `class`
- **签名**: `class StorageError`

### StorageErrorCode

- **类型**: `type`
- **签名**: `type StorageErrorCode = | 'invalid-input' | 'missing' | 'unavailable' | 'quota' | 'cancelled' | 'closed' | 'io' | 'commit-unknown'`

### StorageResult

- **类型**: `type`
- **签名**: `type StorageResult = Promise<Result<T, StorageError>>`

### TaskClient

- **类型**: `interface`
- **签名**: `interface TaskClient { dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dispose` | 是 | `() => void` |

### TaskClientMessage

- **类型**: `type`
- **签名**: `type TaskClientMessage = | { readonly t: 'submit'; readonly id: number; readonly kind: string; readonly input: unknown; readonly transfer: readonly Transferable[]; readonly reply: MessagePort; readon…`
- **说明**: Requester to dispatcher messages for an executor in another realm.

### TaskPool

- **类型**: `interface`
- **签名**: `interface TaskPool { mode; sliceHelpers; prepareSlices; parallelFor; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `'worker' \| 'inline'` |
| `sliceHelpers` | 是 | `number` |
| `prepareSlices` | 是 | `(kind: string, value: unknown) => void` |
| `parallelFor` | 是 | `(job: SliceJob<I>) => SliceOutcome` |
| `dispose` | 是 | `() => void` |

### TaskPoolOptions

- **类型**: `interface`
- **签名**: `interface TaskPoolOptions { kinds; workerFactory?; workers?; crashLimit?; startupTimeoutMs?; sliceMs?; now?; yieldTask? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kinds` | 是 | `TaskRegistry` |
| `workerFactory` | 否 | `TaskWorkerFactory` |
| `workers` | 否 | `number` |
| `crashLimit` | 否 | `number` |
| `startupTimeoutMs` | 否 | `number` |
| `sliceMs` | 否 | `number` |
| `now` | 否 | `() => number` |
| `yieldTask` | 否 | `(resume: () => void) => void` |

### TaskPoolToWorkerMessage

- **类型**: `type`
- **签名**: `type TaskPoolToWorkerMessage = | { readonly t: 'run'; readonly id: number; readonly kind: string; readonly input: unknown; readonly shared?: { readonly value: unknown }; readonly reply?: MessagePort;…`
- **说明**: Pool to Worker messages.

### TaskServerMessage

- **类型**: `type`
- **签名**: `type TaskServerMessage = { readonly t: 'fail'; readonly id: number; readonly error: unknown; }`

### TaskWorkerFactory

- **类型**: `type`
- **签名**: `type TaskWorkerFactory = (listener: TaskWorkerListener) => TaskWorkerLink`

### TaskWorkerLink

- **类型**: `interface`
- **签名**: `interface TaskWorkerLink { postMessage; terminate }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `postMessage` | 是 | `(message: TaskPoolToWorkerMessage, transfer?: Transferable[]) => void` |
| `terminate` | 是 | `() => void` |

### TaskWorkerListener

- **类型**: `interface`
- **签名**: `interface TaskWorkerListener { message; error }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `message` | 是 | `(data: TaskWorkerToPoolMessage) => void` |
| `error` | 是 | `(cause: unknown) => void` |

### TaskWorkerToPoolMessage

- **类型**: `type`
- **签名**: `type TaskWorkerToPoolMessage = | { readonly t: 'ready' } | { readonly t: 'done'; readonly id: number; readonly value?: unknown; readonly delivered?: true } | { readonly t: 'fail'; readonly id: number…`
- **说明**: Worker to pool messages; `delivered` means the value went to the reply port.

### withCombinedSignal

- **类型**: `function`
- **签名**: `<T>(signals: readonly AbortSignal[], operation: (signal: AbortSignal) => T | PromiseLike<T>) => Promise<T>`
- **说明**: Scope a combined cancellation signal to an operation without AbortSignal.any.
