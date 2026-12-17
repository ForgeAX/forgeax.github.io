# @forgeax/engine/app/browser

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 16 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/browser';
```

## 导出符号

### activateExecutionRoot

- **类型**: `function`
- **签名**: `(context: Context, root: NonNullable<PreparedExecutionBootstrap["root"]>, options?: { readonly signal?: AbortSignal; readonly timeoutMs?: number | null; }) => Promise<{ readonly fiber: Fiber; }>`
- **说明**: Start outside apply so children may inject services provided by their parent.

### AppHostAdapter

- **类型**: `interface`
- **签名**: `interface AppHostAdapter { workerScriptDelivery?; configurationHost?; createHostAudio?; attachRhiRecorder?; browserRemoteBridge?; remoteServe? }`
- **说明**: Host facts and optional tooling capabilities accepted by browser createApp.

| 成员 | 必填 | 类型 |
|---|---|---|
| `workerScriptDelivery` | 否 | `'embedded'` |
| `configurationHost` | 否 | `EngineConfigurationHost` |
| `createHostAudio` | 否 | `( options?: HostAudioConsumerOptions, ) => HostAudioConsumer` |
| `attachRhiRecorder` | 否 | `(rendererOptions: RendererOptions) => Promise<RecorderAttachment>` |
| `browserRemoteBridge` | 否 | `BrowserRemoteBridgeAdapter` |
| `remoteServe` | 否 | `boolean` |

### assembleAssetRuntime

- **类型**: `function`
- **签名**: `(registry: AssetRegistry, contributions: readonly AssetDecoderContributionRef[], options?: AssetRuntimeAssemblyInstallOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **说明**: Install decoder contributions and make the CatalogSource part of the same lease.

### assembleRuntimePacks

- **类型**: `function`
- **签名**: `(context: Context, assembly: AssetRuntimeAssembly, requestedOptions: RuntimePackOptions) => RuntimePackAssembly`
- **说明**: Attach production to the existing asset and program providers in this Cordis realm.

### BrowserExecutionContext

- **类型**: `interface`
- **签名**: `interface BrowserExecutionContext { capabilities; selection }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `capabilities` | 是 | `ExecutionCapabilities` |
| `selection` | 是 | `ExecutionSelection` |

### BrowserFrameProgress

- **类型**: `interface`
- **签名**: `interface BrowserFrameProgress { submitted?; completed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submitted` | 否 | `BrowserFrameSubmitted` |
| `completed` | 否 | `BrowserFrameCompleted` |

### createApp

- **类型**: `function`
- **签名**: `{ (canvas: HTMLCanvasElement, opts: CreateAppOptions & { readonly execution: NonNullable<CreateAppOptions["execution"]>; }, bundler?: AppHostAdapter): Promise<Result<ExecutionApp, CanvasAppError>>; (…`
- **说明**: createApp(canvas, opts?, bundler?) -- canvas thin wrapper SSOT (per plan-strategy D-5).

### createBrowserConfigurationHost

- **类型**: `function`
- **签名**: `(projectId: string) => EngineConfigurationHost`
- **说明**: An explicit stable project identity prevents saved choices leaking between generated projects.

### createBrowserGameSaves

- **类型**: `function`
- **签名**: `(readFactory: () => IDBFactory | undefined, projectId: string) => GameSaves`
- **说明**: Browser pages and Engine Workers share the same project slots on the current origin.

### createRecordGameSaves

- **类型**: `function`
- **签名**: `(records: RecordStore) => GameSaves`

### createRendererInspectionError

- **类型**: `function`
- **签名**: `(reason: RendererInspectionFailureReason, cause?: unknown) => Extract<AppError, { readonly code: "app-renderer-inspection-unavailable"; }>`
- **说明**: One policy owner shared by public execution inspection and ordinary consumers.

### EngineConfigurationError

- **类型**: `class`
- **签名**: `class EngineConfigurationError`
- **说明**: Configuration failures are data; producer failures retain their original cause.

### gameHostPlugin

- **类型**: `function`
- **签名**: `(host: GameHost) => Plugin`
- **说明**: Provide the Host boundary to a native Cordis game plugin.

### measureCanvasDrawingBuffer

- **类型**: `function`
- **签名**: `(canvas: CanvasSurface, maxCanvasPixelRatio?: number, display?: { readonly width: number; readonly height: number; }) => { readonly width: number; readonly height: number; }`
- **说明**: Measure the same bounded size without allocating or changing the canvas.

### syncCanvasDrawingBuffer

- **类型**: `function`
- **签名**: `(canvas: CanvasSurface, requestedSize?: { readonly width: number; readonly height: number; }, pixelRatio?: number) => void`
- **说明**: Synchronize layout or explicit physical pixels within the same size budgets.

### withEngineSettings

- **类型**: `function`
- **签名**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **说明**: Compose explicit Host overrides into project defaults before device resolution.
