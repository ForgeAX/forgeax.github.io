# @forgeax/engine/platform

> ForgeAX Engine 0.7.0 · Tier: `game` · 47 exports

Realm-neutral host clock, native frame, display and lifecycle contracts.

```ts
import { ... } from '@forgeax/engine/platform';
```

## Exports

### createFileStore

- **Kind**: `function`
- **Signature**: `(backend: FileStorageBackend) => FileStore`

### createPlatformClock

- **Kind**: `function`
- **Signature**: `(read: () => number, unit: "milliseconds" | "microseconds") => PlatformClock`

### createPlatformLifecycle

- **Kind**: `function`
- **Signature**: `() => { bind(subscribe: (releases: PlatformRelease[]) => void): Result<void, PlatformError>; readonly disposed: boolean; emit(event: PlatformEvent): void; subscribe(listener: (event: PlatformEvent) =…`
- **Summary**: Own the lifetime shared by native Platform bindings.

### createRecordStore

- **Kind**: `function`
- **Signature**: `(backend: RecordStorageBackend) => RecordStore`

### createTaskClient

- **Kind**: `function`
- **Signature**: `(port: TaskPortLike) => TaskClient`
- **Summary**: An executor whose tasks run in the dispatcher at the other end of `port`.

### createTaskPool

- **Kind**: `function`
- **Signature**: `(options: TaskPoolOptions) => TaskPool`
- **Summary**: Asynchronous task pool.

### defaultTaskWorkerCount

- **Kind**: `function`
- **Signature**: `(hardwareConcurrency?: number) => number`
- **Summary**: Three realms are already busy (page, engine, render); at most four helpers.

### DisplayFacts

- **Kind**: `interface`
- **Signature**: `interface DisplayFacts { width; height; pixelRatio; safeArea; drawingWidth; drawingHeight }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `pixelRatio` | yes | `number` |
| `safeArea` | yes | `DisplayRect` |
| `drawingWidth` | yes | `number` |
| `drawingHeight` | yes | `number` |

### DisplayRect

- **Kind**: `interface`
- **Signature**: `interface DisplayRect { x; y; width; height }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### FileRead

- **Kind**: `interface`
- **Signature**: `interface FileRead { readAt; close }`

| Member | Required | Type |
|---|---|---|
| `readAt` | yes | `(offset: number, target: Bytes, signal: AbortSignal) => StorageResult<number>` |
| `close` | yes | `() => StorageResult<void>` |

### FileRef

- **Kind**: `interface`
- **Signature**: `interface FileRef { id; byteLength }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `byteLength` | yes | `number` |

### FileStorageBackend

- **Kind**: `interface`
- **Signature**: `interface FileStorageBackend { open; create; remove }`
- **Summary**: Native reads retain one handle until close.

| Member | Required | Type |
|---|---|---|
| `open` | yes | `(ref: FileRef, signal: AbortSignal) => Promise<{ read(offset: number, target: Bytes, signal: Abort…` |
| `create` | yes | `(byteLength: number, signal: AbortSignal) => Promise<{ readonly id: string; append(offset: number, bytes…` |
| `remove` | yes | `(ref: FileRef, signal: AbortSignal) => Promise<void>` |

### FileStore

- **Kind**: `interface`
- **Signature**: `interface FileStore { openRead; beginWrite; remove }`

| Member | Required | Type |
|---|---|---|
| `openRead` | yes | `(ref: FileRef, signal: AbortSignal) => StorageResult<FileRead>` |
| `beginWrite` | yes | `(byteLength: number, signal: AbortSignal) => StorageResult<FileWrite>` |
| `remove` | yes | `(ref: FileRef, signal: AbortSignal) => StorageResult<void>` |

### FileWrite

- **Kind**: `interface`
- **Signature**: `interface FileWrite { append; commit; abort }`

| Member | Required | Type |
|---|---|---|
| `append` | yes | `(bytes: Bytes, signal: AbortSignal) => StorageResult<void>` |
| `commit` | yes | `(signal: AbortSignal) => StorageResult<FileRef>` |
| `abort` | yes | `() => StorageResult<void>` |

### nowMs

- **Kind**: `function`
- **Signature**: `() => number`

### Platform

- **Kind**: `interface`
- **Signature**: `interface Platform { requestFrame; display; visible; subscribe; dispose }`
- **Summary**: Host facts and native callbacks; App owns frame policy and World owns game time.

| Member | Required | Type |
|---|---|---|
| `requestFrame` | yes | `(callback: () => void) => Result<PlatformRelease, PlatformError>` |
| `display` | yes | `() => Result<DisplayFacts, PlatformError>` |
| `visible` | yes | `() => boolean` |
| `subscribe` | yes | `(listener: (event: PlatformEvent) => void) => Result<PlatformRelease, PlatformError>` |
| `dispose` | yes | `() => void` |

### PlatformClock

- **Kind**: `interface`
- **Signature**: `interface PlatformClock { now }`

| Member | Required | Type |
|---|---|---|
| `now` | yes | `() => Result<number, PlatformError>` |

### platformError

- **Kind**: `function`
- **Signature**: `<C extends PlatformErrorCode>(code: C, detail: Details[C]) => ResultErr<PlatformError>`

### PlatformError

- **Kind**: `type`
- **Signature**: `type PlatformError = { [C in PlatformErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: Details[C]; }; }[PlatformErrorCode]`

### PlatformErrorCode

- **Kind**: `type`
- **Signature**: `type PlatformErrorCode = keyof Details`

### PlatformEvent

- **Kind**: `type`
- **Signature**: `type PlatformEvent = | { readonly kind: 'visibility'; readonly visible: boolean } | { readonly kind: 'display'; readonly display: DisplayFacts } | { readonly kind: 'memory-pressure'; readonly level: …`

### PlatformRelease

- **Kind**: `type`
- **Signature**: `type PlatformRelease = () => void`
- **Summary**: Idempotent release; native failures throw PlatformError with all cleanup causes.

### RecordStorageBackend

- **Kind**: `interface`
- **Signature**: `interface RecordStorageBackend { read; replace; remove }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `(key: string, signal: AbortSignal) => Promise<Bytes \| undefined>` |
| `replace` | yes | `(key: string, bytes: Bytes, signal: AbortSignal) => Promise<void>` |
| `remove` | yes | `(key: string, signal: AbortSignal) => Promise<void>` |

### RecordStore

- **Kind**: `interface`
- **Signature**: `interface RecordStore { read; replace; remove }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `(key: string, signal: AbortSignal) => StorageResult<Bytes \| undefined>` |
| `replace` | yes | `(key: string, bytes: Bytes, signal: AbortSignal) => StorageResult<void>` |
| `remove` | yes | `(key: string, signal: AbortSignal) => StorageResult<void>` |

### releasePlatformResources

- **Kind**: `function`
- **Signature**: `(releases: Iterable<() => void>) => void`
- **Summary**: Attempt every native release, preserving all failures in one structured error.

### requireStorage

- **Kind**: `function`
- **Signature**: `(condition: boolean, code?: StorageErrorCode) => void`

### serveTaskClient

- **Kind**: `function`
- **Signature**: `(port: TaskPortLike, executor: TaskExecutor) => () => void`
- **Summary**: Forward a client's tasks into `executor`; returns the release.

### serveTaskWorker

- **Kind**: `function`
- **Signature**: `(port: Pick<MessagePort, "postMessage"> & { onmessage: ((event: MessageEvent<TaskPoolToWorkerMessage>) => void) | null; }, registry: TaskRegistry, options?: ServeTaskWorkerOptions) => void`
- **Summary**: Serve tasks inside a pool Worker; one run at a time, modules initialized once.

### ServeTaskWorkerOptions

- **Kind**: `interface`
- **Signature**: `interface ServeTaskWorkerOptions { slices? }`

| Member | Required | Type |
|---|---|---|
| `slices` | no | `SliceRegistry` |

### SliceJob

- **Kind**: `interface`
- **Signature**: `interface SliceJob { kind; input; count; run; timeoutMs }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `input` | yes | `I` |
| `count` | yes | `number` |
| `run` | yes | `(index: number) => void` |
| `timeoutMs` | yes | `number` |

### SliceModule

- **Kind**: `interface`
- **Signature**: `interface SliceModule { prepare?; ready?; run }`

| Member | Required | Type |
|---|---|---|
| `prepare` | no | `(value: P) => Promise<void> \| void` |
| `ready` | no | `(input: I) => boolean` |
| `run` | yes | `(input: I, index: number) => void` |

### SliceOutcome

- **Kind**: `interface`
- **Signature**: `interface SliceOutcome { count; completed; failed; helpers; timedOut; failure }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `completed` | yes | `number` |
| `failed` | yes | `number` |
| `helpers` | yes | `number` |
| `timedOut` | yes | `boolean` |
| `failure` | yes | `unknown` |

### SliceRegistry

- **Kind**: `type`
- **Signature**: `type SliceRegistry = Readonly<Record<string, SliceModule<any, any>>>`

### StorageError

- **Kind**: `class`
- **Signature**: `class StorageError`

### StorageErrorCode

- **Kind**: `type`
- **Signature**: `type StorageErrorCode = | 'invalid-input' | 'missing' | 'unavailable' | 'quota' | 'cancelled' | 'closed' | 'io' | 'commit-unknown'`

### StorageResult

- **Kind**: `type`
- **Signature**: `type StorageResult = Promise<Result<T, StorageError>>`

### TaskClient

- **Kind**: `interface`
- **Signature**: `interface TaskClient { dispose }`

| Member | Required | Type |
|---|---|---|
| `dispose` | yes | `() => void` |

### TaskClientMessage

- **Kind**: `type`
- **Signature**: `type TaskClientMessage = | { readonly t: 'submit'; readonly id: number; readonly kind: string; readonly input: unknown; readonly transfer: readonly Transferable[]; readonly reply: MessagePort; readon…`
- **Summary**: Requester to dispatcher messages for an executor in another realm.

### TaskPool

- **Kind**: `interface`
- **Signature**: `interface TaskPool { mode; sliceHelpers; prepareSlices; parallelFor; dispose }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `'worker' \| 'inline'` |
| `sliceHelpers` | yes | `number` |
| `prepareSlices` | yes | `(kind: string, value: unknown) => void` |
| `parallelFor` | yes | `(job: SliceJob<I>) => SliceOutcome` |
| `dispose` | yes | `() => void` |

### TaskPoolOptions

- **Kind**: `interface`
- **Signature**: `interface TaskPoolOptions { kinds; workerFactory?; workers?; crashLimit?; startupTimeoutMs?; sliceMs?; now?; yieldTask? }`

| Member | Required | Type |
|---|---|---|
| `kinds` | yes | `TaskRegistry` |
| `workerFactory` | no | `TaskWorkerFactory` |
| `workers` | no | `number` |
| `crashLimit` | no | `number` |
| `startupTimeoutMs` | no | `number` |
| `sliceMs` | no | `number` |
| `now` | no | `() => number` |
| `yieldTask` | no | `(resume: () => void) => void` |

### TaskPoolToWorkerMessage

- **Kind**: `type`
- **Signature**: `type TaskPoolToWorkerMessage = | { readonly t: 'run'; readonly id: number; readonly kind: string; readonly input: unknown; readonly shared?: { readonly value: unknown }; readonly reply?: MessagePort;…`
- **Summary**: Pool to Worker messages.

### TaskServerMessage

- **Kind**: `type`
- **Signature**: `type TaskServerMessage = { readonly t: 'fail'; readonly id: number; readonly error: unknown; }`

### TaskWorkerFactory

- **Kind**: `type`
- **Signature**: `type TaskWorkerFactory = (listener: TaskWorkerListener) => TaskWorkerLink`

### TaskWorkerLink

- **Kind**: `interface`
- **Signature**: `interface TaskWorkerLink { postMessage; terminate }`

| Member | Required | Type |
|---|---|---|
| `postMessage` | yes | `(message: TaskPoolToWorkerMessage, transfer?: Transferable[]) => void` |
| `terminate` | yes | `() => void` |

### TaskWorkerListener

- **Kind**: `interface`
- **Signature**: `interface TaskWorkerListener { message; error }`

| Member | Required | Type |
|---|---|---|
| `message` | yes | `(data: TaskWorkerToPoolMessage) => void` |
| `error` | yes | `(cause: unknown) => void` |

### TaskWorkerToPoolMessage

- **Kind**: `type`
- **Signature**: `type TaskWorkerToPoolMessage = | { readonly t: 'ready' } | { readonly t: 'done'; readonly id: number; readonly value?: unknown; readonly delivered?: true } | { readonly t: 'fail'; readonly id: number…`
- **Summary**: Worker to pool messages; `delivered` means the value went to the reply port.

### withCombinedSignal

- **Kind**: `function`
- **Signature**: `<T>(signals: readonly AbortSignal[], operation: (signal: AbortSignal) => T | PromiseLike<T>) => Promise<T>`
- **Summary**: Scope a combined cancellation signal to an operation without AbortSignal.any.
