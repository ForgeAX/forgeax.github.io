# @forgeax/engine/app/browser

> ForgeAX Engine 0.7.1 · Tier: `game` · 19 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/browser';
```

## Exports

### activateExecutionRoot

- **Kind**: `function`
- **Signature**: `(context: Context, root: NonNullable<PreparedExecutionBootstrap["root"]>, options?: { readonly signal?: AbortSignal; readonly timeoutMs?: number | null; }) => Promise<{ readonly fiber: Fiber; }>`
- **Summary**: Start outside apply so children may inject services provided by their parent.

### AppHostAdapter

- **Kind**: `interface`
- **Signature**: `interface AppHostAdapter { workerScriptDelivery?; configurationHost?; createHostAudio?; attachGpuDeviceRecorder?; browserRemoteBridge?; remoteServe? }`
- **Summary**: Host facts and optional tooling capabilities accepted by browser createApp.

| Member | Required | Type |
|---|---|---|
| `workerScriptDelivery` | no | `'embedded'` |
| `configurationHost` | no | `EngineConfigurationHost` |
| `createHostAudio` | no | `( options?: HostAudioConsumerOptions, ) => HostAudioConsumer` |
| `attachGpuDeviceRecorder` | no | `( device: GPUDevice, surface: GPUCanvasContext \| undefined, ) => Promise<RecorderAttachment>` |
| `browserRemoteBridge` | no | `BrowserRemoteBridgeAdapter` |
| `remoteServe` | no | `boolean` |

### assembleAssetRuntime

- **Kind**: `function`
- **Signature**: `(registry: AssetRegistry, contributions: readonly AssetDecoderContributionRef[], options?: AssetRuntimeAssemblyInstallOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **Summary**: Install decoder contributions and make the CatalogSource part of the same lease.

### assembleRuntimePacks

- **Kind**: `function`
- **Signature**: `(context: Context, assembly: AssetRuntimeAssembly, requestedOptions: RuntimePackOptions) => RuntimePackAssembly`
- **Summary**: Attach production to the existing asset and program providers in this Cordis realm.

### BrowserExecutionContext

- **Kind**: `interface`
- **Signature**: `interface BrowserExecutionContext { capabilities; selection }`

| Member | Required | Type |
|---|---|---|
| `capabilities` | yes | `ExecutionCapabilities` |
| `selection` | yes | `ExecutionSelection` |

### BrowserFrameProgress

- **Kind**: `interface`
- **Signature**: `interface BrowserFrameProgress { submitted?; completed? }`

| Member | Required | Type |
|---|---|---|
| `submitted` | no | `BrowserFrameSubmitted` |
| `completed` | no | `BrowserFrameCompleted` |

### createApp

- **Kind**: `function`
- **Signature**: `{ (canvas: HTMLCanvasElement, opts: CreateAppOptions & { readonly execution: NonNullable<CreateAppOptions["execution"]>; }, bundler?: AppHostAdapter): Promise<Result<ExecutionApp, CanvasAppError>>; (…`
- **Summary**: createApp(canvas, opts?, bundler?) -- canvas thin wrapper SSOT (per plan-strategy D-5).

### createBrowserConfigurationHost

- **Kind**: `function`
- **Signature**: `(projectId: string) => EngineConfigurationHost`
- **Summary**: An explicit stable project identity prevents saved choices leaking between generated projects.

### createBrowserGameSaves

- **Kind**: `function`
- **Signature**: `(readFactory: () => IDBFactory | undefined, projectId: string) => GameSaves`
- **Summary**: Browser pages and Engine Workers share the same project slots on the current origin.

### createKernelBrowserApp

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, options?: CreateKernelBrowserAppOptions) => Promise<Result<KernelBrowserApp, Error>>`
- **Summary**: Creates a browser-mounted unified RenderKernel app (`KernelRenderHost` + `AssetRegistry` + ECS `World` + Cordis + `requestAnimationFrame` loop) without loading legacy RenderGraph paths.

### CreateKernelBrowserAppOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelBrowserAppOptions { world?; enableDebugDraw?; plugins?; syncAspect?; profiler?; onError? }`

| Member | Required | Type |
|---|---|---|
| `world` | no | `World \| undefined` |
| `enableDebugDraw` | no | `boolean \| undefined` |
| `plugins` | no | `readonly Plugin[] \| undefined` |
| `syncAspect` | no | `boolean \| undefined` |
| `profiler` | no | `Profiler \| undefined` |
| `onError` | no | `((error: Error) => void) \| undefined` |

### createRecordGameSaves

- **Kind**: `function`
- **Signature**: `(records: RecordStore) => GameSaves`

### createRendererInspectionError

- **Kind**: `function`
- **Signature**: `(reason: RendererInspectionFailureReason, cause?: unknown) => Extract<AppError, { readonly code: "app-renderer-inspection-unavailable"; }>`
- **Summary**: One policy owner shared by public execution inspection and ordinary consumers.

### EngineConfigurationError

- **Kind**: `class`
- **Signature**: `class EngineConfigurationError`
- **Summary**: Configuration failures are data; producer failures retain their original cause.

### gameHostPlugin

- **Kind**: `function`
- **Signature**: `(host: GameHost) => Plugin`
- **Summary**: Provide the Host boundary to a native Cordis game plugin.

### KernelBrowserApp

- **Kind**: `interface`
- **Signature**: `interface KernelBrowserApp { renderer; canvas; running; resize; start; stop }`

| Member | Required | Type |
|---|---|---|
| `renderer` | yes | `KernelRuntimeRenderer` |
| `canvas` | yes | `HTMLCanvasElement` |
| `running` | yes | `boolean` |
| `resize` | yes | `(width: number, height: number) => void` |
| `start` | yes | `() => Result<void, Error>` |
| `stop` | yes | `() => Result<void, Error>` |

### measureCanvasDrawingBuffer

- **Kind**: `function`
- **Signature**: `(canvas: CanvasSurface, maxCanvasPixelRatio?: number, display?: { readonly width: number; readonly height: number; }) => { readonly width: number; readonly height: number; }`
- **Summary**: Measure the same bounded size without allocating or changing the canvas.

### syncCanvasDrawingBuffer

- **Kind**: `function`
- **Signature**: `(canvas: CanvasSurface, requestedSize?: { readonly width: number; readonly height: number; }, pixelRatio?: number) => void`
- **Summary**: Synchronize layout or explicit physical pixels within the same size budgets.

### withEngineSettings

- **Kind**: `function`
- **Signature**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **Summary**: Compose explicit Host overrides into project defaults before device resolution.
