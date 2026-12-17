# @forgeax/engine/app

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 244 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app';
```

## 导出符号

### activateExecutionRoot

- **类型**: `function`
- **签名**: `(context: Context, root: NonNullable<PreparedExecutionBootstrap["root"]>, options?: { readonly signal?: AbortSignal; readonly timeoutMs?: number | null; }) => Promise<{ readonly fiber: Fiber; }>`
- **说明**: Start outside apply so children may inject services provided by their parent.

### addLoadPhases

- **类型**: `function`
- **签名**: `(phases: readonly LoadPhaseDefinition[]) => void`
- **说明**: Append App-defined phases to the active session.

### addLoadWork

- **类型**: `function`
- **签名**: `(phase: string, work: LoadWork) => void`
- **说明**: Add work to `phase` in this realm.

### admitPointShadowBudget

- **类型**: `function`
- **签名**: `(requested: number, missingCapability?: PointShadowCapabilityRequirement) => Result<number, PointShadowRecipeError>`
- **说明**: Validate a point-shadow request without reaching into a Renderer.

### App

- **类型**: `interface`
- **签名**: `interface App { levels; configuration?; renderer; assets?; world; execution; observation?; releaseSurfacePreserveWorld, … (+16) }`
- **说明**: App handle returned by createApp(...).

| 成员 | 必填 | 类型 |
|---|---|---|
| `levels` | 是 | `LevelService` |
| `configuration` | 否 | `EngineConfigurationControl` |
| `renderer` | 是 | `Renderer` |
| `assets` | 否 | `AssetRegistry` |
| `world` | 是 | `World` |
| `execution` | 是 | `ExecutionControl` |
| `observation` | 否 | `AppObservation` |
| `releaseSurfacePreserveWorld` | 是 | `() => Promise<Result<void, RhiError \| RenderError>>` |
| `restoreSurface` | 是 | `() => Promise<Result<void, RhiError \| RenderError>>` |
| `pluginContext` | 是 | `Context` |
| `input` | 否 | `InputBackend` |
| `audio` | 否 | `AudioBackend` |
| `physics` | 否 | `PhysicsWorld \| PhysicsWorld2D \| undefined` |
| `debugDraw` | 否 | `DebugDrawSource \| undefined` |
| `start` | 是 | `() => Result<void, AppError>` |
| `stop` | 是 | `() => Result<void, AppError>` |
| `dispose` | 是 | `() => Promise<Result<void, AppError>>` |
| `pause` | 是 | `() => Result<void, AppError>` |
| `resume` | 是 | `() => Result<void, AppError>` |
| `stepFrame` | 是 | `(deltaSeconds: number, options?: AppStepFrameOptions) => Result<void, AppDispatchError>` |
| `onError` | 是 | `(cb: (err: AppDispatchError) => void) => () => void` |
| `lastError` | 否 | `AppDispatchError \| undefined` |
| `rhiCapture` | 否 | `RhiCapture` |
| `remote` | 否 | `RemoteHandle \| undefined` |

### APP_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"app-canvas-detached" | "app-frame-step-invalid" | "app-system-update-failed" | "app-pointer-lock-failed" | "app-plugin-activation-failed" | "app-execution-worker-unavailable" | "app-…`

### APP_EXPECTED

- **类型**: `const`
- **签名**: `Readonly<Record<"app-canvas-detached" | "app-frame-step-invalid" | "app-system-update-failed" | "app-pointer-lock-failed" | "app-plugin-activation-failed" | "app-execution-worker-unavailable" | "app-…`

### APP_PHASE_CATALOG

- **类型**: `const`
- **签名**: `readonly ["frame-total", "scene-admission", "world-update-primary", "renderer-draw", "host-frame", "engine-update", "kernel-wait", "host-audio"]`
- **说明**: Stable frame-loop phase vocabulary for opt-in performance diagnostics.

### AppAssembleArgs

- **类型**: `interface`
- **签名**: `interface AppAssembleArgs { platform; renderer; remoteServe?; assets?; assetCatalog?; assetDecoders?; pluginPrograms?; runtimePacks?, … (+9) }`
- **说明**: Options for createApp({ platform, renderer, world, ...

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `Platform` |
| `renderer` | 是 | `Renderer` |
| `remoteServe` | 否 | `boolean` |
| `assets` | 否 | `AssetRegistry` |
| `assetCatalog` | 否 | `CatalogSource` |
| `assetDecoders` | 否 | `readonly AssetDecoderContributionRef[]` |
| `pluginPrograms` | 否 | `PluginPrograms` |
| `runtimePacks` | 否 | `RuntimePackOptions` |
| `assetRuntimeBinding` | 否 | `RuntimeAssetBinding` |
| `world` | 是 | `World` |
| `plugins` | 否 | `readonly Plugin[]` |
| `silenceUnhandledErrors` | 否 | `boolean` |
| `sceneAdmission` | 否 | `() => SceneAdmission` |
| `profiler` | 否 | `Profiler` |
| `rhiCapture` | 否 | `RhiCapture` |
| `onFrameSubmitted` | 否 | `BuildAppArgs['onFrameSubmitted']` |
| `onFrameCompleted` | 否 | `BuildAppArgs['onFrameCompleted']` |

### AppError

- **类型**: `const`
- **签名**: `typeof AppErrorClass`

### AppErrorCode

- **类型**: `type`
- **签名**: `type AppErrorCode = keyof typeof appErrorPolicy`

### AppErrorDetail

- **类型**: `type`
- **签名**: `type AppErrorDetail = AppErrorDetailFor<AppErrorCode>`

### AppErrorDetailFor

- **类型**: `type`
- **签名**: `type AppErrorDetailFor = AppDetailByCode[C]`

### AppHostAdapter

- **类型**: `interface`
- **签名**: `interface AppHostAdapter { workerScriptDelivery?; configurationHost?; createHostAudio?; attachGpuDeviceRecorder?; browserRemoteBridge?; remoteServe? }`
- **说明**: Host facts and optional tooling capabilities accepted by browser createApp.

| 成员 | 必填 | 类型 |
|---|---|---|
| `workerScriptDelivery` | 否 | `'embedded'` |
| `configurationHost` | 否 | `EngineConfigurationHost` |
| `createHostAudio` | 否 | `( options?: HostAudioConsumerOptions, ) => HostAudioConsumer` |
| `attachGpuDeviceRecorder` | 否 | `( device: GPUDevice, surface: GPUCanvasContext \| undefined, ) => Promise<RecorderAttachment>` |
| `browserRemoteBridge` | 否 | `BrowserRemoteBridgeAdapter` |
| `remoteServe` | 否 | `boolean` |

### AppObservation

- **类型**: `interface`
- **签名**: `interface AppObservation { worldIdentity; executionReport; camera; find; focus; prepareFrame; release; luminance, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `string` |
| `executionReport` | 是 | `() => unknown` |
| `camera` | 是 | `{ readonly get: () => unknown; readonly set: (value: unknown) => unknown }` |
| `find` | 是 | `(value: { readonly name?: string; readonly limit?: number }) => unknown` |
| `focus` | 是 | `(value: unknown) => Promise<unknown>` |
| `prepareFrame` | 是 | `() => void` |
| `release` | 是 | `() => void` |
| `luminance` | 是 | `() => Promise<unknown>` |
| `pick` | 是 | `(value: unknown) => Promise<unknown>` |

### AppStepFrameOptions

- **类型**: `interface`
- **签名**: `interface AppStepFrameOptions { render? }`
- **说明**: Options for a paused {@link App.stepFrame}.

| 成员 | 必填 | 类型 |
|---|---|---|
| `render` | 否 | `boolean` |

### AssembleAppError

- **类型**: `type`
- **签名**: `type AssembleAppError = AppError | RhiError | AssetRuntimeAssemblyError`
- **说明**: Error union returned by the assemble-form entry.

### assembleAssetRuntime

- **类型**: `function`
- **签名**: `(registry: AssetRegistry, contributions: readonly AssetDecoderContributionRef[], options?: AssetRuntimeAssemblyInstallOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **说明**: Install decoder contributions and make the CatalogSource part of the same lease.

### assembleRuntimePacks

- **类型**: `function`
- **签名**: `(context: Context, assembly: AssetRuntimeAssembly, requestedOptions: RuntimePackOptions) => RuntimePackAssembly`
- **说明**: Attach production to the existing asset and program providers in this Cordis realm.

### AssetDecoderContributionRef

- **类型**: `interface`
- **签名**: `interface AssetDecoderContributionRef { kind; decoder; consumer }`
- **说明**: Erased view used when one realm stores contributions for heterogeneous kinds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `{ readonly kind: string }` |
| `decoder` | 是 | `AssetDecoder<unknown>` |
| `consumer` | 是 | `string` |

### AssetRuntimeAssembly

- **类型**: `interface`
- **签名**: `interface AssetRuntimeAssembly { registry; catalogSource; fetcher; decoderContributions; ownsRegistry; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `registry` | 是 | `AssetRegistry` |
| `catalogSource` | 是 | `CatalogSource` |
| `fetcher` | 是 | `PackageFetcher` |
| `decoderContributions` | 是 | `readonly AssetDecoderContributionRef[]` |
| `ownsRegistry` | 是 | `boolean` |
| `dispose` | 是 | `() => void` |

### AssetRuntimeAssemblyError

- **类型**: `interface`
- **签名**: `interface AssetRuntimeAssemblyError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'asset-assembly-failed'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly kind: string; readonly cause: unknown }` |

### AssetRuntimeAssemblyOptions

- **类型**: `interface`
- **签名**: `interface AssetRuntimeAssemblyOptions { registry?; catalogSource?; fetcher?; decoderContributions?; runtimeBinding?; catalogOwner? }`
- **说明**: Explicit inputs accepted by the app's Registry assembly seam.

| 成员 | 必填 | 类型 |
|---|---|---|
| `registry` | 否 | `AssetRegistry` |
| `catalogSource` | 否 | `CatalogSource` |
| `fetcher` | 否 | `PackageFetcher` |
| `decoderContributions` | 否 | `readonly AssetDecoderContributionRef[]` |
| `runtimeBinding` | 否 | `RuntimeAssetBinding` |
| `catalogOwner` | 否 | `'runtime-packs'` |

### AuthoredRuntimePack

- **类型**: `interface`
- **签名**: `interface AuthoredRuntimePack { source; program }`
- **说明**: Immutable ordinary Pack declarations captured by the project build.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `RuntimeScriptablePackSource` |
| `program` | 是 | `PackProgram` |

### beginLoadSession

- **类型**: `function`
- **签名**: `(id: string, phases: readonly LoadPhaseDefinition[], options?: { readonly startedAt?: number; }) => void`
- **说明**: Start measuring a load on this page.

### beginLoadWork

- **类型**: `function`
- **签名**: `(phase: string, item?: string) => () => void`
- **说明**: Report one indeterminate unit of work and return its completion; calling the completion twice finishes once.

### BrowserFrameCompleted

- **类型**: `interface`
- **签名**: `interface BrowserFrameCompleted { frameId; deviceGeneration; worldIdentity?; presentation; presentationPendingReason?; renderSubmitToCompleteMs? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `worldIdentity` | 否 | `string` |
| `presentation` | 是 | `FramePresentation` |
| `presentationPendingReason` | 否 | `FramePresentationPendingReason` |
| `renderSubmitToCompleteMs` | 否 | `number` |

### BrowserFrameProgress

- **类型**: `interface`
- **签名**: `interface BrowserFrameProgress { submitted?; completed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submitted` | 否 | `BrowserFrameSubmitted` |
| `completed` | 否 | `BrowserFrameCompleted` |

### BrowserFrameSubmitted

- **类型**: `interface`
- **签名**: `interface BrowserFrameSubmitted { presentation?; editorAssistance?; frameId; deviceGeneration; renderDrawIntervalMs?; renderDrawCpuMs?; renderAwaitMs?; renderQueuedMs?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `presentation` | 否 | `FramePresentation` |
| `editorAssistance` | 否 | `SubmittedEditorAssistanceFrame` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `renderDrawIntervalMs` | 否 | `number` |
| `renderDrawCpuMs` | 否 | `number` |
| `renderAwaitMs` | 否 | `number` |
| `renderQueuedMs` | 否 | `number` |
| `engineUpdateMs` | 否 | `number` |
| `engineCreditWaitMs` | 否 | `number` |
| `renderGraphCompiles` | 否 | `number` |
| `renderStallReason` | 否 | `'render-cpu' \| 'credit' \| 'simulation' \| 'publication' \| 'queue'` |
| `publicationBytes` | 否 | `{ readonly columns: number; readonly assets: number }` |
| `worldIdentity` | 否 | `string` |
| `receipt` | 否 | `FrameReceipt` |

### BrowserRemoteBridgeAdapter

- **类型**: `interface`
- **签名**: `interface BrowserRemoteBridgeAdapter { port; installExecutionBridge; installLocalBridge; registerDispose }`
- **说明**: Browser bridge lifecycle supplied by a host adapter.

| 成员 | 必填 | 类型 |
|---|---|---|
| `port` | 是 | `string` |
| `installExecutionBridge` | 是 | `(deps: BrowserExecutionBridgeDeps) => Promise<() => void>` |
| `installLocalBridge` | 是 | `(deps: BrowserRemoteBridgeDeps) => Promise<() => void>` |
| `registerDispose` | 是 | `(dispose: () => void) => void` |

### BundlerOptions

- **类型**: `type`
- **签名**: `type BundlerOptions = RenderBundlerOptions`

### CanvasAppError

- **类型**: `type`
- **签名**: `type CanvasAppError = | AssembleAppError | EngineEnvironmentError | EngineConfigurationError`
- **说明**: Error union returned by the canvas-form thin wrapper.

### canvasAspectPlugin

- **类型**: `function`
- **签名**: `(readSize: () => CanvasDrawingBufferSize) => Plugin`
- **说明**: Apply the host's current physical canvas extent through the World's Update lifecycle.

### CanvasDrawingBufferSize

- **类型**: `interface`
- **签名**: `interface CanvasDrawingBufferSize { width; height }`
- **说明**: Effective physical canvas size transported to an Engine Worker frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### captureWebGpuStubProfile

- **类型**: `function`
- **签名**: `(gpu: GPU, name: string, options?: GPURequestAdapterOptions) => Promise<WebGpuStubProfile | null>`
- **说明**: Capture a stub profile from a real `GPU` (for example `navigator.gpu`).

### collectLoadTimeline

- **类型**: `function`
- **签名**: `(options?: { readonly timeoutMs?: number; }) => Promise<LoadTimelineSnapshot>`
- **说明**: Collect this page's live realms.

### Context

- **类型**: `value`
- **签名**: `any`

### createApp

- **类型**: `function`
- **签名**: `(args: AppAssembleArgs) => Promise<Result<App, AssembleAppError>>`

### CreateAppOptions

- **类型**: `interface`
- **签名**: `interface CreateAppOptions { configuration?; platform?; canvasPixelRatio?; execution?; gpuStub?; assets?; assetCatalog?; assetDecoders?, … (+32) }`
- **说明**: Options for createApp(canvas, opts?, bundler?) from

### createAssetRuntimeAssembly

- **类型**: `function`
- **签名**: `(rendererAssets: AssetRegistry | undefined, options?: AssetRuntimeAssemblyOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **说明**: Resolve the one Registry for an App.

### createBrowserGameSaves

- **类型**: `function`
- **签名**: `(readFactory: () => IDBFactory | undefined, projectId: string) => GameSaves`
- **说明**: Browser pages and Engine Workers share the same project slots on the current origin.

### createEngineConfigurationControl

- **类型**: `function`
- **签名**: `(definition: EngineConfigurationDefinition, startup: EngineStartupPlan, target: { apply(plan: EngineStartupPlan): Promise<Result<void, EngineConfigurationError>>; readonly store?: EngineConfiguration…`
- **说明**: Serial requests do not publish a revision until its real owner accepts the entire hot slice.

### createEngineConfigurationStore

- **类型**: `function`
- **签名**: `(storage: { read(): string | null | undefined | Promise<string | null | undefined>; write(bytes: string): void | Promise<void>; }) => EngineConfigurationStore`
- **说明**: Host storage owns bytes; only versioned user intent survives between App instances.

### createExecutionReport

- **类型**: `function`
- **签名**: `(capabilities: ExecutionCapabilities, workers: ExecutionSelection, world?: World["execution"]) => ExecutionReport`

### createFullscreenRenderFeature

- **类型**: `function`
- **签名**: `(options: FullscreenRenderFeatureOptions) => RenderFeature<boolean | undefined>`
- **说明**: Describe a fullscreen effect for the single feature host.

### createGameSaves

- **类型**: `function`
- **签名**: `(storage: GameSaveStorage) => GameSaves`
- **说明**: Persistence is project-scoped.

### createGameTest

- **类型**: `function`
- **签名**: `(options?: GameTestOptions) => Promise<GameTest>`

### createKernelApp

- **类型**: `function`
- **签名**: `(options: CreateKernelAppOptions) => Promise<Result<KernelApp, Error>>`
- **说明**: Assembles a unified RenderKernel-backed `@forgeax/engine-app` host (ECS `World` + Cordis realm + `DebugDrawSource` + `KernelRenderHost`) without touching legacy `packages/render/src/world/*`.

### CreateKernelAppOptions

- **类型**: `interface`
- **签名**: `interface CreateKernelAppOptions { host?; renderer?; ownsHost?; world?; width?; height?; enableDebugDraw?; plugins? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `host` | 否 | `KernelRenderHost \| undefined` |
| `renderer` | 否 | `KernelAppRendererLike \| undefined` |
| `ownsHost` | 否 | `boolean \| undefined` |
| `world` | 否 | `World \| undefined` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `enableDebugDraw` | 否 | `boolean \| undefined` |
| `plugins` | 否 | `readonly Plugin[] \| undefined` |

### createKernelDeviceRecorder

- **类型**: `function`
- **签名**: `(surface: () => GPUCanvasContext | undefined, attach: (device: GPUDevice, surface: GPUCanvasContext | undefined) => Promise<RecorderAttachment>, frameSubmitted?: (attachment: RecorderAttachment) => v…`
- **说明**: The recorder of a WebGPU device a kernel owns.

### createRecordGameSaves

- **类型**: `function`
- **签名**: `(records: RecordStore) => GameSaves`

### createRendererInspectionError

- **类型**: `function`
- **签名**: `(reason: RendererInspectionFailureReason, cause?: unknown) => Extract<AppError, { readonly code: "app-renderer-inspection-unavailable"; }>`
- **说明**: One policy owner shared by public execution inspection and ordinary consumers.

### createRhiCapture

- **类型**: `function`
- **签名**: `(attachment: RecorderAttachment) => RhiCapture`

### createTextureWorkspacePreview

- **类型**: `function`
- **签名**: `(world: World, assets: AssetRegistry, assetHandle: AssetHandle<"texture" | "gpu-texture" | "equirect" | "texture-generator">, options?: Partial<TextureViewOptions>, generationStatus?: () => { readonl…`
- **说明**: A normal material/mesh consumer; residency, mip generation and submission stay with Renderer.

### createToolPreviewHost

- **类型**: `function`
- **签名**: `(options: ToolPreviewHostOptions) => Promise<Result<ToolPreviewHost, ToolPreviewHostError>>`

### createToolPreviewRecipe

- **类型**: `function`
- **签名**: `(options: ToolPreviewRecipeOptions) => ToolPreviewRecipe`

### createWorldStreaming

- **类型**: `function`
- **签名**: `(options: WorldStreamingOptions) => Result<WorldStreaming, WorldStreamingError>`
- **说明**: Creates the streaming owner of one cooked world.

### DEFAULT_LOAD_PROGRESS_LABELS

- **类型**: `const`
- **签名**: `LoadProgressLabels & { readonly host: HostPageLabels; }`

### DEFAULT_WEBGPU_STUB_PROFILE

- **类型**: `const`
- **签名**: `WebGpuStubProfile`
- **说明**: Default profile: Chrome 155 headless on an Apple M4 Pro (Metal 3), captured with `captureWebGpuStubProfile(navigator.gpu)` on 2026-10-22.

### defineGameChannel

- **类型**: `function`
- **签名**: `<State extends object, Command = never>(name: string, options?: GameChannelOptions<Command>) => GameChannel<State, Command>`
- **说明**: Declare one channel, shared by the World plugin and the UI plugin of a game.

### defineGameSaveFormat

- **类型**: `function`
- **签名**: `<Data>(options: GameSaveFormatOptions) => GameSaveFormat<Data>`
- **说明**: Declare a save shape once and read or write it through `GameHost.saves`.

### describeLoadProgress

- **类型**: `function`
- **签名**: `(snapshot: LoadProgressSnapshot, labels?: LoadProgressLabels) => LoadProgressView`
- **说明**: Plain-words view of a snapshot for a loading screen.

### DeviceProfileDefinition

- **类型**: `interface`
- **签名**: `interface DeviceProfileDefinition { id; extends?; override?; match?; priority?; defaults?; settings?; constraints? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `extends` | 否 | `string` |
| `override` | 否 | `boolean` |
| `match` | 否 | `Partial<HostDeviceFacts>` |
| `priority` | 否 | `number` |
| `defaults` | 否 | `{ readonly preset?: QualityLevel; readonly groups?: Partial<QualityGroups>; }` |
| `settings` | 否 | `EngineSettings` |
| `constraints` | 否 | `{ readonly maximumQuality?: Partial<QualityGroups> }` |

### Effect

- **类型**: `value`
- **签名**: `any`

### EffectMeta

- **类型**: `value`
- **签名**: `any`

### endLoadSession

- **类型**: `function`
- **签名**: `(id: string) => void`
- **说明**: Finish session `id`: overall progress becomes 1 and subscribers hear it at once.

### ENGINE_STARTUP_PHASES

- **类型**: `const`
- **签名**: `readonly LoadPhaseDefinition[]`
- **说明**: Engine startup phases in work order, weighted by their usual share of a cold start.

### EngineConfigurationControl

- **类型**: `interface`
- **签名**: `interface EngineConfigurationControl { inspect; setQuality }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inspect` | 是 | `() => EngineConfigurationInspection` |
| `setQuality` | 是 | `(selection: QualitySelection) => Promise<Result<EngineStartupPlan, EngineConfigurationError>>` |

### EngineConfigurationDefinition

- **类型**: `interface`
- **签名**: `interface EngineConfigurationDefinition { schemaVersion?; settings?; quality?; deviceProfiles?; deviceProfile? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 否 | `1` |
| `settings` | 否 | `EngineSettings` |
| `quality` | 否 | `QualitySelection` |
| `deviceProfiles` | 否 | `readonly DeviceProfileDefinition[]` |
| `deviceProfile` | 否 | `string` |

### EngineConfigurationError

- **类型**: `class`
- **签名**: `class EngineConfigurationError`
- **说明**: Configuration failures are data; producer failures retain their original cause.

### EngineConfigurationHost

- **类型**: `interface`
- **签名**: `interface EngineConfigurationHost { readDeviceFacts; store? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `readDeviceFacts` | 是 | `() => HostDeviceFacts \| Promise<HostDeviceFacts>` |
| `store` | 否 | `EngineConfigurationStore` |

### EngineConfigurationInspection

- **类型**: `interface`
- **签名**: `interface EngineConfigurationInspection { requested; applied; pendingRestart?; rendering; failure? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `EngineStartupPlan` |
| `applied` | 是 | `EngineStartupPlan` |
| `pendingRestart` | 否 | `EngineStartupPlan` |
| `rendering` | 是 | `{ readonly submittedRevision?: number; readonly completedRevision?: number }` |
| `failure` | 否 | `EngineConfigurationError` |

### EngineConfigurationStore

- **类型**: `interface`
- **签名**: `interface EngineConfigurationStore { read; write }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `() => Promise<QualitySelection \| undefined>` |
| `write` | 是 | `(selection: QualitySelection) => Promise<void>` |

### EngineSettings

- **类型**: `interface`
- **签名**: `interface EngineSettings { presentation?; execution?; assets?; audio?; simulation?; rendering? }`
- **说明**: Domain-owned constructor options, without native objects or callbacks.

| 成员 | 必填 | 类型 |
|---|---|---|
| `presentation` | 否 | `{ readonly canvasPixelRatio?: number; readonly outputColorSpace?: OutputColorSpace; }` |
| `execution` | 否 | `{ readonly workers?: ExecutionWorkersOptions; readonly taskWorkers?: number; readonly renderPipelin…` |
| `assets` | 否 | `{ readonly assetBudgetBytes?: number }` |
| `audio` | 否 | `{ readonly host?: HostAudioConsumerOptions; readonly publication?: { readonly maxPublishedBytes?: n…` |
| `simulation` | 否 | `{ readonly time?: TimePolicy; readonly animation?: AnimationPlaybackOptions; readonly physics?: Pic…` |
| `rendering` | 否 | `RenderingRequirements & { readonly view?: { readonly maxRenderShortSide?: number }; readonly qualit…` |

### EngineStartupPlan

- **类型**: `interface`
- **签名**: `interface EngineStartupPlan { schemaVersion; revision; facts; profileId; profileChain; settings; rendering; selection, … (+5) }`
- **说明**: Immutable construction intent.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `1` |
| `revision` | 是 | `number` |
| `facts` | 是 | `HostDeviceFacts` |
| `profileId` | 是 | `string` |
| `profileChain` | 是 | `readonly string[]` |
| `settings` | 是 | `EngineSettings` |
| `rendering` | 是 | `{ readonly profile: RenderProfile; readonly textureMipSkip: number }` |
| `selection` | 是 | `QualitySelection` |
| `requestedGroups` | 是 | `QualityGroups` |
| `effectiveGroups` | 是 | `QualityGroups` |
| `preset` | 是 | `QualityLevel \| 'custom'` |
| `constraints` | 是 | `readonly QualityConstraint[]` |
| `sources` | 是 | `Readonly<Record<string, string>>` |

### EXECUTION_CAPABILITY_NAMES

- **类型**: `const`
- **签名**: `readonly ["worker", "offscreenCanvas", "workerAnimationFrame", "workerWebGpu", "crossOriginIsolated", "sharedArrayBuffer", "atomicsWait"]`

### EXECUTION_REPORT_SCHEMA_VERSION

- **类型**: `const`
- **签名**: `4`

### EXECUTION_WORKERS

- **类型**: `const`
- **签名**: `readonly ["engine", "render", "kernels"]`

### ExecutionApp

- **类型**: `type`
- **签名**: `type ExecutionApp = Pick< App, | 'execution' | 'configuration' | 'input' | 'audio' | 'start' | 'stop' | 'pause' | 'resume' | 'stepFrame' | 'onError' | 'lastError' | 'dispose' > & { readonly canvas?: …`
- **说明**: Host control returned by the unified execution path.

### ExecutionAssetCatalog

- **类型**: `interface`
- **签名**: `interface ExecutionAssetCatalog { url; expectedScope?; runtimeBinding? }`
- **说明**: Serializable asset-catalog configuration copied into the selected Engine realm.

| 成员 | 必填 | 类型 |
|---|---|---|
| `url` | 是 | `string` |
| `expectedScope` | 否 | `Pick<RuntimeAssetBinding, 'scopeId' \| 'generation'>` |
| `runtimeBinding` | 否 | `RuntimeAssetBinding` |

### ExecutionBootstrapEntry

- **类型**: `type`
- **签名**: `type ExecutionBootstrapEntry = ( data: ExecutionBootstrapValue | undefined, startup?: EngineStartupPlan, ) => PreparedExecutionBootstrap | Promise<PreparedExecutionBootstrap>`
- **说明**: Default export contract for `ExecutionOptions.bootstrap`.

### ExecutionBootstrapHost

- **类型**: `interface`
- **签名**: `interface ExecutionBootstrapHost { levelCandidates?; dynamicGeometry?; renderTargets?; canvas?; drawingBufferSize; port?; querySubmittedTerrainHeight?; configuration?, … (+3) }`
- **说明**: Realm-local Host bridge available to execution bootstrap plugins.

| 成员 | 必填 | 类型 |
|---|---|---|
| `levelCandidates` | 否 | `Pick< AppLevelOwner, 'create' \| 'inspect' >` |
| `dynamicGeometry` | 否 | `AsyncDynamicGeometryHost` |
| `renderTargets` | 否 | `RenderTargetAuthoring` |
| `canvas` | 否 | `HTMLCanvasElement \| OffscreenCanvas \| undefined` |
| `drawingBufferSize` | 是 | `() => CanvasDrawingBufferSize` |
| `port` | 否 | `MessagePort` |
| `querySubmittedTerrainHeight` | 否 | `( request: SubmittedTerrainHeightRequest, ) => Promise<Result<number \| undefined, TerrainError>>` |
| `configuration` | 否 | `EngineConfigurationControl` |
| `readGiDiagnostics` | 否 | `() => GiDiagnostics \| undefined` |
| `inspectRenderer` | 否 | `< K extends keyof RenderInspection = keyof RenderInspection, >( options?: ExecutionRendererInspecti…` |
| `setPointerLockAllowed` | 是 | `(allowed: boolean) => void` |

### ExecutionBootstrapValue

- **类型**: `type`
- **签名**: `type ExecutionBootstrapValue = | null | boolean | number | string | readonly ExecutionBootstrapValue[] | { readonly [key: string]: ExecutionBootstrapValue }`

### ExecutionCapabilities

- **类型**: `type`
- **签名**: `type ExecutionCapabilities = Readonly< Record<ExecutionCapabilityName, ExecutionCapabilityFact> >`

### ExecutionCapabilityFact

- **类型**: `interface`
- **签名**: `interface ExecutionCapabilityFact { available; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `available` | 是 | `boolean` |
| `reason` | 是 | `string` |

### ExecutionCapabilityName

- **类型**: `type`
- **签名**: `type ExecutionCapabilityName = (typeof EXECUTION_CAPABILITY_NAMES)[number]`

### ExecutionControl

- **类型**: `interface`
- **签名**: `interface ExecutionControl { report; rebuild; setFrameRateLimit; readGiDiagnostics?; inspectRenderer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `report` | 是 | `() => ExecutionReport` |
| `rebuild` | 是 | `() => Promise<Result<ExecutionReport, AppError>>` |
| `setFrameRateLimit` | 是 | `(framesPerSecond: number \| null) => void` |
| `readGiDiagnostics` | 否 | `() => GiDiagnostics \| undefined` |
| `inspectRenderer` | 否 | `(options?: ExecutionRendererInspectionOptions<K>) => Promise<ExecutionRendererInspectionResult<Pick<RenderInspec…` |

### ExecutionEngineHealth

- **类型**: `type`
- **签名**: `type ExecutionEngineHealth = 'idle' | 'starting' | 'running' | 'stopped' | 'faulted'`

### ExecutionFault

- **类型**: `interface`
- **签名**: `interface ExecutionFault { source; code; expected; hint; detail; systemName?; kernelName?; partialWrite, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'bootstrap' \| 'handshake' \| 'runtime' \| 'kernel' \| 'world' \| 'rebuild'` |
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `unknown` |
| `systemName` | 否 | `string` |
| `kernelName` | 否 | `string` |
| `partialWrite` | 是 | `boolean` |
| `retryable` | 是 | `boolean` |

### ExecutionFrameInspection

- **类型**: `interface`
- **签名**: `interface ExecutionFrameInspection { submitted; completed; inFlight; highWater; throttledTicks }`
- **说明**: Renderer-independent frame pacing facts owned by the active host loop.

| 成员 | 必填 | 类型 |
|---|---|---|
| `submitted` | 是 | `number` |
| `completed` | 是 | `number` |
| `inFlight` | 是 | `number` |
| `highWater` | 是 | `number` |
| `throttledTicks` | 是 | `number` |

### ExecutionGeometryObservationResult

- **类型**: `type`
- **签名**: `type ExecutionGeometryObservationResult = | { readonly ok: true; readonly value: GeometryObservation } | Extract<ExecutionRendererInspectionResult, { readonly ok: false }>`

### ExecutionHdrFrameObservation

- **类型**: `interface`
- **签名**: `interface ExecutionHdrFrameObservation { frameId; width; height; bytesPerRow; format; bytes; barrelDistortion? }`
- **说明**: Detached pre-exposure scene color of one submitted frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `bytesPerRow` | 是 | `number` |
| `format` | 是 | `TextureFormat` |
| `bytes` | 是 | `Uint8Array` |
| `barrelDistortion` | 否 | `BarrelDistortionMapping` |

### ExecutionHdrObservationResult

- **类型**: `type`
- **签名**: `type ExecutionHdrObservationResult = | { readonly ok: true; readonly value: ExecutionHdrFrameObservation } | Extract<ExecutionRendererInspectionResult, { readonly ok: false }>`

### ExecutionMeasurement

- **类型**: `interface`
- **签名**: `interface ExecutionMeasurement { samples; p50; p95; p99; jitter }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `samples` | 是 | `number` |
| `p50` | 是 | `number` |
| `p95` | 是 | `number` |
| `p99` | 是 | `number` |
| `jitter` | 是 | `number` |

### ExecutionOptions

- **类型**: `interface`
- **签名**: `interface ExecutionOptions { createHostAudio?; workers?; bootstrap; localBootstrap?; bootstrapData?; bootstrapPort?; assetCatalog?; diagnostics?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `createHostAudio` | 否 | `AppHostAdapter['createHostAudio']` |
| `workers` | 否 | `ExecutionWorkersOptions` |
| `bootstrap` | 是 | `string \| URL` |
| `localBootstrap` | 否 | `ExecutionBootstrapEntry` |
| `bootstrapData` | 否 | `ExecutionBootstrapValue` |
| `bootstrapPort` | 否 | `MessagePort` |
| `assetCatalog` | 否 | `ExecutionAssetCatalog` |
| `diagnostics` | 否 | `ExecutionDiagnosticsOptions` |
| `featureTextureReadbackBudgetBytes` | 否 | `number` |
| `startupTimeoutMs` | 否 | `number \| null` |
| `frameTimeoutMs` | 否 | `number \| null` |

### ExecutionRenderCapabilities

- **类型**: `type`
- **签名**: `type ExecutionRenderCapabilities = Pick< RhiCaps, 'backendKind' | 'compute' | 'storageBuffer' >`
- **说明**: Actual device facts copied from the Render Worker's existing ready message.

### ExecutionRendererInspectionContext

- **类型**: `interface`
- **签名**: `interface ExecutionRendererInspectionContext { observeNextGeometry; observeNextHdrFrame; inspectRenderer }`
- **说明**: Public `execution` root injected into App.remoteEval/executeScript in the Engine realm.

| 成员 | 必填 | 类型 |
|---|---|---|
| `observeNextGeometry` | 是 | `(options?: { readonly signal?: AbortSignal; }) => Promise<ExecutionGeometryObservationResult>` |
| `observeNextHdrFrame` | 是 | `(options?: { readonly signal?: AbortSignal; }) => Promise<ExecutionHdrObservationResult>` |
| `inspectRenderer` | 是 | `(options?: ExecutionRendererInspectionOptions<K>) => Promise<ExecutionRendererInspectionResult<Pick<RenderInspec…` |

### ExecutionRendererInspectionOptions

- **类型**: `interface`
- **签名**: `interface ExecutionRendererInspectionOptions { signal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `signal` | 否 | `AbortSignal` |

### ExecutionRendererInspectionResult

- **类型**: `type`
- **签名**: `type ExecutionRendererInspectionResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: Pick< Extract<AppError, { readonly code: 'app-renderer-inspection-unavailab…`
- **说明**: Detached facts from the actual selected Renderer; fields may be selected before transport.

### ExecutionRenderLimits

- **类型**: `type`
- **签名**: `type ExecutionRenderLimits = Readonly<{ maxStorageBuffersPerShaderStage: number; }>`

### ExecutionReport

- **类型**: `interface`
- **签名**: `interface ExecutionReport { schemaVersion; workers; capabilities; engine; world; kernelDispatch; frame; performance, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `4` |
| `workers` | 是 | `ExecutionSelection` |
| `capabilities` | 是 | `ExecutionCapabilities` |
| `engine` | 是 | `{ readonly realm: 'host' \| 'worker'; readonly health: ExecutionEngineHealth; }` |
| `world` | 是 | `{ readonly identity: string \| null; readonly health: WorldExecutionHealth; readonly partialWrite: b…` |
| `kernelDispatch` | 是 | `{ readonly eligible: boolean; readonly usedShared: boolean; readonly reason: KernelDispatchReason; …` |
| `frame` | 是 | `ExecutionFrameInspection` |
| `performance` | 是 | `{ readonly hostFrameMs: ExecutionMeasurement \| null; readonly engineUpdateMs: ExecutionMeasurement …` |
| `audio` | 是 | `ExecutionAudioReport` |
| `render` | 否 | `{ readonly epoch: number; readonly state: 'alive' \| 'rebuilding' \| 'failed' \| 'stopped'; readonly s…` |
| `fault` | 是 | `ExecutionFault \| null` |

### ExecutionSelection

- **类型**: `type`
- **签名**: `type ExecutionSelection = Readonly<Record<ExecutionWorker, ExecutionWorkerDecision>>`

### ExecutionWorker

- **类型**: `type`
- **签名**: `type ExecutionWorker = (typeof EXECUTION_WORKERS)[number]`

### ExecutionWorkerDecision

- **类型**: `type`
- **签名**: `type ExecutionWorkerDecision = { readonly requested: ExecutionWorkerPolicy; readonly enabled: boolean; readonly reason: 'enabled' | 'disabled' | 'engine-disabled' | 'capability-unavailable'; readonly…`

### ExecutionWorkerPolicy

- **类型**: `type`
- **签名**: `type ExecutionWorkerPolicy = 'auto' | boolean`
- **说明**: Auto enables each supported worker; true requires it; false disables it.

### ExecutionWorkersOptions

- **类型**: `type`
- **签名**: `type ExecutionWorkersOptions = Readonly< Partial<Record<ExecutionWorker, ExecutionWorkerPolicy>> >`

### Fiber

- **类型**: `value`
- **签名**: `any`

### fitToolPreviewCameraToAabb

- **类型**: `function`
- **签名**: `(aabb: readonly [number, number, number, number, number, number], options: { readonly aspect: number; readonly fov: number; readonly padding?: number; }) => ToolPreviewCameraFrame`

### FORGEAX_FRAME_COMPLETED_EVENT

- **类型**: `const`
- **签名**: `"forgeax:frame-completed"`

### FORGEAX_FRAME_SUBMITTED_EVENT

- **类型**: `const`
- **签名**: `"forgeax:frame-submitted"`

### FullscreenRenderFeatureOptions

- **类型**: `interface`
- **签名**: `interface FullscreenRenderFeatureOptions { enabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `(context: RenderFeatureExtractContext) => boolean` |

### GameActionArgsSchema

- **类型**: `interface`
- **签名**: `interface GameActionArgsSchema { type?; properties?; required?; enum?; items?; nullable?; description? }`
- **说明**: Lightweight, host-agnostic argument schema for a game-owned action.

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 否 | `'string' \| 'number' \| 'boolean' \| 'object' \| 'array'` |
| `properties` | 否 | `Record<string, GameActionArgsSchema>` |
| `required` | 否 | `string[]` |
| `enum` | 否 | `GameProjectionValue[]` |
| `items` | 否 | `GameActionArgsSchema` |
| `nullable` | 否 | `boolean` |
| `description` | 否 | `string` |

### GameActionDef

- **类型**: `interface`
- **签名**: `interface GameActionDef { id; title; description?; argsSchema?; run }`
- **说明**: A Play-only capability owned by game code.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `title` | 是 | `string` |
| `description` | 否 | `string` |
| `argsSchema` | 否 | `GameActionArgsSchema` |
| `run` | 是 | `( args: GameProjectionValue, ) => GameProjectionValue \| void \| Promise<GameProjectionValue \| void>` |

### GameChannel

- **类型**: `interface`
- **签名**: `interface GameChannel { name; publish; subscribe }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `publish` | 是 | `(port: GameChannelPort) => GameChannelPublisher<State, Command>` |
| `subscribe` | 是 | `(port: GameChannelPort) => GameChannelSubscriber<State, Command>` |

### GameChannelOptions

- **类型**: `interface`
- **签名**: `interface GameChannelOptions { command? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `command` | 否 | `(value: unknown) => value is Command` |

### GameChannelPort

- **类型**: `interface`
- **签名**: `interface GameChannelPort { postMessage; addEventListener; removeEventListener; start? }`
- **说明**: Minimal port surface; both ends of a MessageChannel and a Worker port satisfy it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `postMessage` | 是 | `(message: unknown) => void` |
| `addEventListener` | 是 | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `removeEventListener` | 是 | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `start` | 否 | `() => void` |

### GameChannelPublisher

- **类型**: `interface`
- **签名**: `interface GameChannelPublisher { set; onCommand; rejectedCommands; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `set` | 是 | `(state: State) => void` |
| `onCommand` | 是 | `(listener: (command: Command) => void) => () => void` |
| `rejectedCommands` | 是 | `number` |
| `dispose` | 是 | `() => void` |

### GameChannelSubscriber

- **类型**: `interface`
- **签名**: `interface GameChannelSubscriber { read; onState; send; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `() => State \| undefined` |
| `onState` | 是 | `(listener: (state: State) => void) => () => void` |
| `send` | 是 | `(command: Command) => void` |
| `dispose` | 是 | `() => void` |

### GameHost

- **类型**: `interface`
- **签名**: `interface GameHost { startupTimeoutMs?; canvas?; drawingBufferSize?; renderer?; audio?; saves?; files?; port?, … (+12) }`
- **说明**: Realm-local Host capability injected into an asset-resident game plugin.

| 成员 | 必填 | 类型 |
|---|---|---|
| `startupTimeoutMs` | 否 | `number \| null` |
| `canvas` | 否 | `HTMLCanvasElement \| OffscreenCanvas` |
| `drawingBufferSize` | 否 | `() => CanvasDrawingBufferSize` |
| `renderer` | 否 | `Renderer` |
| `audio` | 否 | `WebAudioEngine` |
| `saves` | 否 | `GameSaves` |
| `files` | 否 | `FileStore` |
| `port` | 否 | `MessagePort` |
| `presentationPort` | 否 | `MessagePort` |
| `assets` | 是 | `AssetRegistry` |
| `app` | 是 | `\| (Pick<App, 'world' \| 'assets'> & { readonly configuration?: EngineConfigurationControl; }) \| App …` |
| `readGiDiagnostics` | 否 | `() => GiDiagnostics \| undefined` |
| `inspectRenderer` | 否 | `< K extends keyof RenderInspection = keyof RenderInspection, >( options?: ExecutionRendererInspecti…` |
| `uiRoot` | 否 | `HTMLElement` |
| `controlMode` | 否 | `{ read(): 'pointer' \| 'pointer-locked' \| 'touch'; subscribe(listener: () => void): () => void; }` |
| `setPointerLockAllowed` | 否 | `(allowed: boolean) => void` |
| `virtualControls` | 否 | `VirtualControls` |
| `fullscreen` | 否 | `{ read(): boolean; set(fullscreen: boolean): boolean; }` |
| `caseCapture` | 否 | `{ capture(payload: { readonly caseId?: string; readonly summaryLine: string; readonly data: Record<…` |
| `gameProjection` | 否 | `GameProjectionRegistrar` |

### gameHostPlugin

- **类型**: `function`
- **签名**: `(host: GameHost) => Plugin`
- **说明**: Provide the Host boundary to a native Cordis game plugin.

### GameProjectionRegistrar

- **类型**: `interface`
- **签名**: `interface GameProjectionRegistrar { registerAction; registerRead }`
- **说明**: Host-provided registration sink for one Play run.

| 成员 | 必填 | 类型 |
|---|---|---|
| `registerAction` | 是 | `(def: GameActionDef) => () => void` |
| `registerRead` | 是 | `(def: GameReadDef) => () => void` |

### GameProjectionValue

- **类型**: `type`
- **签名**: `type GameProjectionValue = | null | boolean | number | string | GameProjectionValue[] | { [key: string]: GameProjectionValue }`
- **说明**: JSON-shaped data a game may intentionally project through a host bridge.

### GameReadDef

- **类型**: `interface`
- **签名**: `interface GameReadDef { id; title; description?; read; workspace? }`
- **说明**: A named, serializable Play-only read projection owned by game code.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `title` | 是 | `string` |
| `description` | 否 | `string` |
| `read` | 是 | `() => GameProjectionValue \| Promise<GameProjectionValue>` |
| `workspace` | 否 | `{ readonly entity: () => EntityHandle \| undefined; readonly read: () => GameProjectionValue; }` |

### GameSave

- **类型**: `interface`
- **签名**: `interface GameSave { version; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `number` |
| `data` | 是 | `GameProjectionValue` |

### GameSaveFailure

- **类型**: `interface`
- **签名**: `interface GameSaveFailure { code; slot; cause?; version?; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'invalid-slot' \| 'invalid-save' \| 'unsupported-version' \| 'storage-unavailable'` |
| `slot` | 是 | `string` |
| `cause` | 否 | `unknown` |
| `version` | 否 | `number` |
| `reason` | 否 | `string` |

### GameSaveFormat

- **类型**: `interface`
- **签名**: `interface GameSaveFormat { version; read; write }`
- **说明**: One save shape of a game: what it writes now and which older versions it still reads.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `number` |
| `read` | 是 | `(saves: GameSaves, slot: string) => Promise<Result<Data \| null, GameSaveFailure>>` |
| `write` | 是 | `(saves: GameSaves, slot: string, data: Data) => Promise<Result<void, GameSaveFailure>>` |

### GameSaveFormatOptions

- **类型**: `interface`
- **签名**: `interface GameSaveFormatOptions { version; schema; migrations? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `number` |
| `schema` | 是 | `ToolJsonSchema` |
| `migrations` | 否 | `Readonly<Record<number, GameSaveMigration>>` |

### GameSaveMigration

- **类型**: `type`
- **签名**: `type GameSaveMigration = (data: GameProjectionValue) => GameProjectionValue`
- **说明**: Upgrades the data of one stored version to the next version.

### GameSaves

- **类型**: `interface`
- **签名**: `interface GameSaves { read; write }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `(slot: string) => Promise<Result<GameSave \| null, GameSaveFailure>>` |
| `write` | 是 | `(slot: string, save: GameSave) => Promise<Result<void, GameSaveFailure>>` |

### GameSaveStorage

- **类型**: `interface`
- **签名**: `interface GameSaveStorage { read; write }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `(slot: string) => Promise<string \| null>` |
| `write` | 是 | `(slot: string, bytes: string) => Promise<void>` |

### GameTest

- **类型**: `interface`
- **签名**: `interface GameTest { world; context; input; step; dispose }`
- **说明**: A World that runs game logic without a renderer, window or browser.

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `World` |
| `context` | 是 | `Context` |
| `input` | 是 | `CompositeInputBackend` |
| `step` | 是 | `(frames?: number) => void` |
| `dispose` | 是 | `() => Promise<void>` |

### GameTestOptions

- **类型**: `interface`
- **签名**: `interface GameTestOptions { plugins? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `plugins` | 否 | `readonly Plugin[]` |

### HostDeviceFacts

- **类型**: `interface`
- **签名**: `interface HostDeviceFacts { platform; runtime?; model? }`
- **说明**: Explicit Host observations; an absent model never matches a model rule.

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `'ios' \| 'android' \| 'macos' \| 'windows' \| 'linux' \| 'unknown'` |
| `runtime` | 否 | `'browser' \| 'wechat' \| 'native'` |
| `model` | 否 | `string` |

### Inject

- **类型**: `value`
- **签名**: `any`

### inputPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Project one Host-owned input provider into reversible World contributions.

### installedWebGpuStub

- **类型**: `function`
- **签名**: `() => string | undefined`
- **说明**: The profile name installed in this realm, if any.

### installWebGpuStub

- **类型**: `function`
- **签名**: `(profile: WebGpuStubProfile) => void`
- **说明**: Replace this realm's `navigator.gpu` and `'webgpu'` canvas contexts with the stub.

### isAppError

- **类型**: `function`
- **签名**: `(err: CanvasAppError) => err is AppError`

### isExecutionReport

- **类型**: `function`
- **签名**: `(value: unknown) => value is ExecutionReport`

### KERNEL_RENDER_HOST_PLUGIN_ID

- **类型**: `const`
- **签名**: `"forgeax::kernel-render-host"`
- **说明**: Stable plugin ID for the unified RenderKernel scene host service.

### KernelApp

- **类型**: `interface`
- **签名**: `interface KernelApp { world; host; context; debugDraw; frameCount; elapsedSeconds; step; render, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `World` |
| `host` | 是 | `KernelRenderHost` |
| `context` | 是 | `Context` |
| `debugDraw` | 是 | `DebugDrawSource \| undefined` |
| `frameCount` | 是 | `number` |
| `elapsedSeconds` | 是 | `number` |
| `step` | 是 | `(dtSeconds: number, options?: KernelAppRenderOptions & { readonly onUpdate?: ((d…) => ReturnType<KernelRenderHost['renderWorld']>` |
| `render` | 是 | `(options?: KernelAppRenderOptions) => ReturnType<KernelRenderHost['renderWorld']>` |
| `dispose` | 是 | `() => Promise<void>` |

### KernelAppRendererLike

- **类型**: `interface`
- **签名**: `interface KernelAppRendererLike { host; assets?; width?; height?; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `host` | 是 | `KernelRenderHost` |
| `assets` | 否 | `ConstructorParameters<typeof World>[0] extends { readonly assets?: infer A } ? A : unknown` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `dispose` | 是 | `() => void` |

### KernelAppRenderOptions

- **类型**: `interface`
- **签名**: `interface KernelAppRenderOptions {  }`

### KernelDeviceRecorder

- **类型**: `interface`
- **签名**: `interface KernelDeviceRecorder { observer; attachment; attached }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `observer` | 是 | `{ deviceCreated(device: GPUDevice): Promise<void>; frameSubmitted(): void; deviceRetired(reason: st…` |
| `attachment` | 是 | `RecorderAttachment` |
| `attached` | 是 | `() => boolean` |

### KernelDispatchReason

- **类型**: `type`
- **签名**: `type KernelDispatchReason = | 'no-eligible-kernel' | 'zero-work' | 'small-span' | 'forced-inline' | 'shared' | 'poisoned'`

### kernelRenderHostPlugin

- **类型**: `function`
- **签名**: `(options: KernelRenderHostPluginOptions) => Plugin`
- **说明**: Installs `ctx.kernelRenderHost` in the App Cordis realm with deterministic teardown ownership.

### KernelRenderHostPluginOptions

- **类型**: `type`
- **签名**: `type KernelRenderHostPluginOptions = | { readonly host: KernelRenderHost; readonly ownsHost?: boolean | undefined; } | { readonly createHost: () => KernelRenderHost; readonly ownsHost?: boolean | und…`

### Level

- **类型**: `interface`
- **签名**: `interface Level { request; prioritize; inspect }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `request` | 是 | `(target: LevelTarget) => Result<LevelRequest, LevelError>` |
| `prioritize` | 是 | `(priority: number) => void` |
| `inspect` | 是 | `() => LevelStatus` |

### LevelError

- **类型**: `class`
- **签名**: `class LevelError`

### LevelErrorCode

- **类型**: `type`
- **签名**: `type LevelErrorCode = | 'level-invalid-scene' | 'level-invalid-target' | 'level-owner-closed' | 'level-assets-unavailable' | 'level-request-superseded' | 'level-load-failed' | 'level-participation-fa…`

### LevelPhase

- **类型**: `type`
- **签名**: `type LevelPhase = | LevelTarget | 'loading' | 'preparing' | 'activating' | 'deactivating' | 'unloading' | 'failed'`

### LevelRequest

- **类型**: `interface`
- **签名**: `interface LevelRequest { done }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `done` | 是 | `Promise<Result<LevelStatus, LevelError>>` |

### LevelService

- **类型**: `interface`
- **签名**: `interface LevelService { create; exchangeVisual }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `create` | 是 | `(input: { readonly scene: AssetGuid \| string; readonly releaseCache?: boolean; }) => Result<Level, LevelError>` |
| `exchangeVisual` | 是 | `(input: LevelVisualExchange) => Result<Promise<Result<void, LevelError>>, LevelError>` |

### LevelStatus

- **类型**: `interface`
- **签名**: `interface LevelStatus { scene; target; phase; current; members; contentBytes?; sourceAccepted; renderAccepted, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scene` | 是 | `string` |
| `target` | 是 | `LevelTarget` |
| `phase` | 是 | `LevelPhase` |
| `current` | 是 | `boolean` |
| `members` | 是 | `number` |
| `contentBytes` | 否 | `number` |
| `sourceAccepted` | 是 | `boolean` |
| `renderAccepted` | 是 | `boolean` |
| `collisionAccepted` | 是 | `boolean` |
| `picture` | 否 | `{ readonly frameId: number; readonly revision: number }` |
| `failure` | 否 | `LevelError` |
| `cleanupFailure` | 否 | `LevelError` |

### LevelTarget

- **类型**: `type`
- **签名**: `type LevelTarget = 'prepared' | 'active' | 'unloaded'`

### LevelVisualExchange

- **类型**: `interface`
- **签名**: `interface LevelVisualExchange { show; hide }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `show` | 是 | `readonly Level[]` |
| `hide` | 是 | `readonly Level[]` |

### LoadPhaseDefinition

- **类型**: `interface`
- **签名**: `interface LoadPhaseDefinition { id; weight; bounded? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `weight` | 是 | `number` |
| `bounded` | 否 | `boolean` |

### LoadPhaseProgress

- **类型**: `interface`
- **签名**: `interface LoadPhaseProgress { id; weight; state; done; total; bytes; totalBytes; item?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `weight` | 是 | `number` |
| `state` | 是 | `LoadPhaseState` |
| `done` | 是 | `number` |
| `total` | 是 | `number` |
| `bytes` | 是 | `number` |
| `totalBytes` | 是 | `number` |
| `item` | 否 | `string` |
| `fraction` | 是 | `number` |

### LoadPhaseState

- **类型**: `type`
- **签名**: `type LoadPhaseState = 'pending' | 'active' | 'done'`

### LoadProgressLabelInput

- **类型**: `type`
- **签名**: `type LoadProgressLabelInput = Partial<Omit<LoadProgressLabels, 'phases'>> & { readonly phases?: Readonly<Record<string, string>>; }`

### LoadProgressLabels

- **类型**: `interface`
- **签名**: `interface LoadProgressLabels { lang; phases; loading; elapsed; slow; reload; host? }`
- **说明**: Text shown for a snapshot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `lang` | 是 | `string` |
| `phases` | 是 | `Readonly<Record<string, string>>` |
| `loading` | 是 | `string` |
| `elapsed` | 是 | `string` |
| `slow` | 是 | `string` |
| `reload` | 是 | `string` |
| `host` | 否 | `Partial<HostPageLabels>` |

### LoadProgressSnapshot

- **类型**: `interface`
- **签名**: `interface LoadProgressSnapshot { session; startedAt; elapsedMs; finished; fraction; current?; phases }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `string` |
| `startedAt` | 是 | `number` |
| `elapsedMs` | 是 | `number` |
| `finished` | 是 | `boolean` |
| `fraction` | 是 | `number` |
| `current` | 否 | `string` |
| `phases` | 是 | `readonly LoadPhaseProgress[]` |

### LoadProgressView

- **类型**: `interface`
- **签名**: `interface LoadProgressView { percent; activity; detail; elapsed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `percent` | 是 | `number` |
| `activity` | 是 | `string` |
| `detail` | 是 | `string` |
| `elapsed` | 是 | `string` |

### LoadTimelineInspection

- **类型**: `interface`
- **签名**: `interface LoadTimelineInspection { collect; snapshot; mark }`
- **说明**: `globalThis.__forgeaxLoadTimeline`, installed by each realm's first record.

| 成员 | 必填 | 类型 |
|---|---|---|
| `collect` | 是 | `typeof collectLoadTimeline` |
| `snapshot` | 是 | `typeof snapshotLoadTimeline` |
| `mark` | 是 | `typeof markLoadTimeline` |

### LoadTimelineKind

- **类型**: `type`
- **签名**: `type LoadTimelineKind = | 'mark' | 'boot' | 'fetch' | 'decode' | 'shader' | 'pipeline' | 'frame'`
- **说明**: Stable record categories.

### LoadTimelineRealmSnapshot

- **类型**: `interface`
- **签名**: `interface LoadTimelineRealmSnapshot { realm; timeOrigin; records; dropped }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `realm` | 是 | `string` |
| `timeOrigin` | 是 | `number` |
| `records` | 是 | `readonly LoadTimelineRecord[]` |
| `dropped` | 是 | `number` |

### LoadTimelineRecord

- **类型**: `interface`
- **签名**: `interface LoadTimelineRecord { kind; name; realm; start; end; bytes?; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `LoadTimelineKind` |
| `name` | 是 | `string` |
| `realm` | 是 | `string` |
| `start` | 是 | `number` |
| `end` | 是 | `number` |
| `bytes` | 否 | `number` |
| `detail` | 否 | `Readonly<Record<string, LoadTimelineDetailValue>>` |

### LoadTimelineSnapshot

- **类型**: `interface`
- **签名**: `interface LoadTimelineSnapshot { version; timeOrigin; realms }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `timeOrigin` | 是 | `number` |
| `realms` | 是 | `readonly LoadTimelineRealmSnapshot[]` |

### LoadWork

- **类型**: `interface`
- **签名**: `interface LoadWork { done?; total?; bytes?; totalBytes?; item? }`
- **说明**: Increments reported by one producer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `done` | 否 | `number` |
| `total` | 否 | `number` |
| `bytes` | 否 | `number` |
| `totalBytes` | 否 | `number` |
| `item` | 否 | `string` |

### markLoadTimeline

- **类型**: `function`
- **签名**: `(name: string, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => void`
- **说明**: Record an App- or Engine-defined instant such as `home-ready` or `map-ready`.

### Plugin

- **类型**: `value`
- **签名**: `any`

### POINT_SHADOW_PLUGIN_ID

- **类型**: `const`
- **签名**: `"forgeax::point-shadow"`
- **说明**: Stable capability name used by a recipe to discover point-shadow support.

### PointShadowCapability

- **类型**: `interface`
- **签名**: `interface PointShadowCapability { inspect; admit }`
- **说明**: Runtime capability exposed by {@link pointShadowPlugin}.

| 成员 | 必填 | 类型 |
|---|---|---|
| `inspect` | 是 | `() => PointShadowInspection` |
| `admit` | 是 | `(requested: number) => Result<number, PointShadowRecipeError>` |

### PointShadowCapabilityRequirement

- **类型**: `type`
- **签名**: `type PointShadowCapabilityRequirement = 'storageBuffer' | 'pointShadowShader'`
- **说明**: Renderer facts a point-shadow recipe needs: the storage-buffer device lane and a Standard shader build that samples the cube atlas.

### pointShadowPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Install the minimal point-shadow recipe in an App/Worker Cordis realm.

### PointShadowRecipeError

- **类型**: `class`
- **签名**: `class PointShadowRecipeError`
- **说明**: Structured preflight error returned by the point-shadow recipe capability.

### PointShadowRecipeErrorCode

- **类型**: `type`
- **签名**: `type PointShadowRecipeErrorCode = | 'point-shadow-capability-missing' | 'point-shadow-budget-exceeded' | 'point-shadow-invalid-request'`

### PointShadowRecipeErrorDetail

- **类型**: `interface`
- **签名**: `interface PointShadowRecipeErrorDetail { requested; capacity; capability? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `number` |
| `capacity` | 是 | `number` |
| `capability` | 否 | `PointShadowCapabilityRequirement` |

### PreparedExecutionBootstrap

- **类型**: `interface`
- **签名**: `interface PreparedExecutionBootstrap { pluginPrograms?; runtimePacks?; root?; features?; ssrIdentity?; configureRenderer?; plugins?; water? }`
- **说明**: Realm-local engine assembly returned by an execution bootstrap module.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pluginPrograms` | 否 | `PluginPrograms` |
| `runtimePacks` | 否 | `RuntimePackOptions` |
| `root` | 否 | `{ readonly guid: string }` |
| `features` | 否 | `readonly RenderFeature<unknown>[]` |
| `ssrIdentity` | 否 | `SsrAdmissionIdentity` |
| `configureRenderer` | 否 | `(renderer: Renderer) => void \| Promise<void>` |
| `plugins` | 否 | `readonly Plugin[]` |
| `water` | 否 | `AppWater` |

### prepareEngineStartup

- **类型**: `function`
- **签名**: `(definition: EngineConfigurationDefinition, host: EngineConfigurationHost) => Promise<Result<EngineStartupPlan, EngineConfigurationError>>`
- **说明**: Read Host facts and preferences before any owned engine service is constructed.

### probeExecutionCapabilities

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement, timeoutMs?: number | null, webGpuStub?: boolean, embeddedWorkerScripts?: boolean) => Promise<ExecutionCapabilities>`

### projectEngineStartup

- **类型**: `function`
- **签名**: `(plan: EngineStartupPlan, options?: CreateAppOptions) => CreateAppOptions & { readonly startup: EngineStartupPlan; readonly sceneMaxRenderShortSide?: number; }`
- **说明**: One materialization of owned domain parameters, also used by native generated hosts.

### QUALITY_GROUPS

- **类型**: `const`
- **签名**: `readonly ["resolution", "shadows", "ambientOcclusion", "reflections", "globalIllumination", "volumetrics", "textures", "shading"]`

### QUALITY_LEVELS

- **类型**: `const`
- **签名**: `readonly ["low", "medium", "high"]`

### QualityConstraint

- **类型**: `interface`
- **签名**: `interface QualityConstraint { group; requested; effective; profile }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `G` |
| `requested` | 是 | `QualityGroupLevel<G>` |
| `effective` | 是 | `QualityGroupLevel<G>` |
| `profile` | 是 | `string` |

### QualityGroup

- **类型**: `type`
- **签名**: `type QualityGroup = (typeof QUALITY_GROUPS)[number]`

### QualityGroups

- **类型**: `type`
- **签名**: `type QualityGroups = { readonly [G in QualityGroup]: QualityGroupLevel<G>; }`

### QualityLevel

- **类型**: `type`
- **签名**: `type QualityLevel = (typeof QUALITY_LEVELS)[number]`

### qualityPreset

- **类型**: `function`
- **签名**: `(level: QualityLevel) => QualityGroups`

### QualitySelection

- **类型**: `type`
- **签名**: `type QualitySelection = { readonly base: | { readonly kind: 'device-default' } | { readonly kind: 'preset'; readonly preset: QualityLevel }; readonly groups?: Partial<QualityGroups>; }`

### readLoadProgress

- **类型**: `function`
- **签名**: `() => LoadProgressSnapshot | undefined`
- **说明**: Current page snapshot of the active or last session, or `undefined` before any session.

### RendererInspectionFailureReason

- **类型**: `type`
- **签名**: `type RendererInspectionFailureReason = | 'unavailable' | 'not-ready' | 'stale-session' | 'cancelled' | 'request-limit' | 'session-ended' | 'disposed' | 'timeout' | 'transport' | 'inspection' | 'inval…`

### rendererPlugin

- **类型**: `function`
- **签名**: `(renderer: Renderer) => Plugin`
- **说明**: Provide the renderer without transferring its host-owned lifetime.

### RenderFeatureHost

- **类型**: `interface`
- **签名**: `interface RenderFeatureHost { installFeature }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `installFeature` | 是 | `(feature: RenderFeature<unknown>) => Promise<RenderResult<RenderFeatureLease, RenderError>>` |

### renderFeaturePlugin

- **类型**: `function`
- **签名**: `(feature: RenderFeature<unknown>) => Plugin`
- **说明**: Install a producer feature under the same Cordis Fiber that owns the caller.

### renderStartupCover

- **类型**: `function`
- **签名**: `(title: string, labels?: LoadProgressLabels, status?: string) => string`
- **说明**: Render the cover without owning a host, session, or input gate.

### replayToolPreviewCapture

- **类型**: `function`
- **签名**: `(capture: ToolPreviewCaptureResult) => Promise<Result<ToolPreviewRunResult, ToolPreviewHostError>>`

### resetBrowserFrameProgress

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement) => void`

### resolveEngineStartup

- **类型**: `function`
- **签名**: `(input: unknown, facts: HostDeviceFacts, saved?: QualitySelection, revision?: number) => Result<EngineStartupPlan, EngineConfigurationError>`
- **说明**: Pure device/quality composition; no native object, environment read or global state.

### resolveLoadProgressLabels

- **类型**: `function`
- **签名**: `(input?: LoadProgressLabelInput) => LoadProgressLabels & { readonly host: HostPageLabels; }`
- **说明**: English defaults overlaid with App-supplied labels.

### RhiCapture

- **类型**: `interface`
- **签名**: `interface RhiCapture { captureFrame; upload }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureFrame` | 是 | `(options?: CaptureFrameOptions) => Promise<Result<RhiTapeArtifactRef, RhiDebugError>>` |
| `upload` | 是 | `(artifact: RhiTapeArtifactRef, options?: BrowserCaptureOptions) => Promise<Result<BrowserArtifactRef, BrowserCaptureError>>` |

### RhiTapeArtifactRef

- **类型**: `interface`
- **签名**: `interface RhiTapeArtifactRef { kind; submittedFrame }`
- **说明**: A captured `.rhitape`: streamable chunks, lazy `digest` and `bytes`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'rhi-tape'` |
| `submittedFrame` | 是 | `\| { readonly status: 'complete'; readonly receipt: FrameReceipt; readonly captureGeneration: number…` |

### RuntimePackAssembly

- **类型**: `interface`
- **签名**: `interface RuntimePackAssembly { producer; catalog; fetcher }`
- **说明**: A producer and its read-only merged Catalog share the existing realm lifetime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `producer` | 是 | `RuntimePackProducer` |
| `catalog` | 是 | `CatalogSource` |
| `fetcher` | 是 | `PackageFetcher` |

### RuntimePackOptions

- **类型**: `type`
- **签名**: `type RuntimePackOptions = Omit< RuntimePackProducerOptions, 'validate' | 'onCommit' | 'target' > & { readonly authored?: readonly AuthoredRuntimePack[]; }`

### SceneAdmission

- **类型**: `type`
- **签名**: `type SceneAdmission = 'scene' | 'ui-only'`
- **说明**: Whether the current frame admits the App's source scene or only its screen UI.

### selectExecutionWorkers

- **类型**: `function`
- **签名**: `(input: ExecutionSelectionInput) => Result<ExecutionSelection, AppErrorType>`

### STARTUP_COVER_STYLES

- **类型**: `const`
- **签名**: `"\n #forgeax-loading{position:absolute;inset:0;z-index:2147483646;display:grid;place-items:center;overflow:auto;padding:24px;box-sizing:border-box;background:#07090d;color:#e6e6e6;font:15px/1.6 syste…`
- **说明**: Default Engine startup presentation shared by browser and native hosts.

### StreamingAnchor

- **类型**: `component`
- **签名**: `Component<"StreamingAnchor", {}>`
- **说明**: Marks an entity whose world position drives streaming, such as the camera or a character.

### subscribeBrowserFrameSubmitted

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement, listener: (event: BrowserFrameSubmitted) => void) => () => void`
- **说明**: Subscribe to immutable submitted-frame facts on a browser canvas.

### subscribeLoadProgress

- **类型**: `function`
- **签名**: `(listener: (snapshot: LoadProgressSnapshot) => void) => () => void`
- **说明**: Observe the active session; called at most every 100 ms and once at its end.

### ToolPreviewAction

- **类型**: `interface`
- **签名**: `interface ToolPreviewAction { frame; name; value? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frame` | 是 | `number` |
| `name` | 是 | `string` |
| `value` | 否 | `JsonValue` |

### ToolPreviewCameraFrame

- **类型**: `interface`
- **签名**: `interface ToolPreviewCameraFrame { center; radius; distance; near; far }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `center` | 是 | `readonly [number, number, number]` |
| `radius` | 是 | `number` |
| `distance` | 是 | `number` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |

### ToolPreviewCaptureResult

- **类型**: `interface`
- **签名**: `interface ToolPreviewCaptureResult { recipe; snapshot; trace; captureId; actionTrace; tape; profile; capturePng, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `recipe` | 是 | `ToolPreviewRecipe` |
| `snapshot` | 是 | `SnapshotRef` |
| `trace` | 是 | `ToolPreviewTrace` |
| `captureId` | 是 | `string` |
| `actionTrace` | 是 | `readonly ToolPreviewAction[]` |
| `tape` | 是 | `{ readonly runId: string; readonly jsonUri: string; readonly blobUri: string; readonly byteLength: …` |
| `profile` | 是 | `{ readonly captureId: string; readonly uri: string }` |
| `capturePng` | 是 | `{ readonly uri: string; readonly width: number; readonly height: number }` |
| `executeDurationMs` | 是 | `number` |
| `captureDurationMs` | 是 | `number` |
| `browserJsHeapBytes` | 否 | `number` |
| `appErrors` | 是 | `readonly unknown[]` |
| `resource` | 否 | `ToolPreviewResourceFacts` |

### ToolPreviewHost

- **类型**: `interface`
- **签名**: `interface ToolPreviewHost { app; recipe; trace; capture; run; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `app` | 是 | `App` |
| `recipe` | 是 | `ToolPreviewRecipe` |
| `trace` | 是 | `ToolPreviewTrace` |
| `capture` | 是 | `() => Promise<Result<ToolPreviewCaptureResult, ToolPreviewHostErr…` |
| `run` | 是 | `() => Promise<Result<ToolPreviewRunResult, ToolPreviewHostError>>` |
| `dispose` | 是 | `() => Promise<Result<void, ToolPreviewHostError>>` |

### ToolPreviewHostError

- **类型**: `interface`
- **签名**: `interface ToolPreviewHostError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'tool-preview-capability-unavailable' \| 'tool-preview-bootstrap-failed'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly phase: string; readonly cause?: unknown }` |

### ToolPreviewHostOptions

- **类型**: `interface`
- **签名**: `interface ToolPreviewHostOptions { runId?; recipe; snapshot; canvas?; root?; app?; bundler?; resource?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 否 | `string` |
| `recipe` | 是 | `ToolPreviewRecipe` |
| `snapshot` | 是 | `SnapshotRef` |
| `canvas` | 否 | `HTMLCanvasElement` |
| `root` | 否 | `Document \| HTMLElement` |
| `app` | 否 | `Omit<CreateAppOptions, 'rhi'>` |
| `bundler` | 否 | `BundlerOptions` |
| `resource` | 否 | `ToolPreviewResourceRequest` |
| `prepare` | 否 | `( app: App, ) => void \| ToolPreviewResourceFacts \| Promise<void \| ToolPreviewResourceFacts>` |
| `collectResourceFacts` | 否 | `( app: App, current: ToolPreviewResourceFacts \| undefined, ) => void \| ToolPreviewResourceFacts \| P…` |
| `onDispose` | 否 | `(app: App) => void \| Promise<void>` |
| `executeAction` | 否 | `(action: ToolPreviewAction, app: App) => boolean \| Promise<boolean>` |

### ToolPreviewPresentation

- **类型**: `type`
- **签名**: `type ToolPreviewPresentation = 'hidden' | 'visible'`

### ToolPreviewRecipe

- **类型**: `interface`
- **签名**: `interface ToolPreviewRecipe { backend; presentation; viewport; actions; deltaSeconds; frames }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `'webgpu'` |
| `presentation` | 是 | `ToolPreviewPresentation` |
| `viewport` | 是 | `{ readonly width: number; readonly height: number }` |
| `actions` | 是 | `readonly ToolPreviewAction[]` |
| `deltaSeconds` | 是 | `number` |
| `frames` | 是 | `number` |

### ToolPreviewRecipeOptions

- **类型**: `interface`
- **签名**: `interface ToolPreviewRecipeOptions { backend? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 否 | `string` |

### ToolPreviewResourceFacts

- **类型**: `interface`
- **签名**: `interface ToolPreviewResourceFacts { asset; digest?; ownerFacts?; observation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `unknown` |
| `digest` | 否 | `string` |
| `ownerFacts` | 否 | `Readonly<Record<string, string \| number \| boolean>>` |
| `observation` | 否 | `Readonly<Record<string, string \| number \| boolean \| readonly number[]>>` |

### ToolPreviewResourceKind

- **类型**: `type`
- **签名**: `type ToolPreviewResourceKind = 'material' | 'mesh' | 'texture' | 'vfx'`

### ToolPreviewResourceRequest

- **类型**: `interface`
- **签名**: `interface ToolPreviewResourceRequest { kind; guid; size? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `ToolPreviewResourceKind` |
| `guid` | 是 | `string` |
| `size` | 否 | `number` |

### ToolPreviewRunResult

- **类型**: `interface`
- **签名**: `interface ToolPreviewRunResult { drawCalls; committedDrawIndex; nonBlackPixels; png; manifest; artifacts; operationTiming }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `drawCalls` | 是 | `number` |
| `committedDrawIndex` | 是 | `number` |
| `nonBlackPixels` | 是 | `number` |
| `png` | 是 | `ToolPreviewCaptureResult['capturePng']` |
| `manifest` | 是 | `PreviewArtifactManifest` |
| `artifacts` | 是 | `readonly ArtifactRef[]` |
| `operationTiming` | 是 | `ToolTiming` |

### toolPreviewSubjectDrawn

- **类型**: `function`
- **签名**: `(kind: ToolPreviewResourceKind, drawCalls: number) => boolean`
- **说明**: Apply the shared preview draw policy to tape and native evidence.

### ToolPreviewTrace

- **类型**: `interface`
- **签名**: `interface ToolPreviewTrace { events; presentation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `events` | 是 | `readonly ToolPreviewTraceEvent[]` |
| `presentation` | 是 | `ToolPreviewPresentation` |

### ToolPreviewTraceEvent

- **类型**: `type`
- **签名**: `type ToolPreviewTraceEvent = | 'canvas-created' | 'rhi-debug-armed' | 'renderer-created' | 'world-updated' | 'draw-submitted' | 'validation-complete'`

### WebGpuStubProfile

- **类型**: `interface`
- **签名**: `interface WebGpuStubProfile { name; preferredCanvasFormat; wgslLanguageFeatures; features; limits; info }`
- **说明**: Structured-cloneable adapter facts the stub reports.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `preferredCanvasFormat` | 是 | `GPUTextureFormat` |
| `wgslLanguageFeatures` | 是 | `readonly string[]` |
| `features` | 是 | `readonly string[]` |
| `limits` | 是 | `Readonly<Record<string, number>>` |
| `info` | 是 | `{ readonly vendor: string; readonly architecture: string; readonly device: string; readonly descrip…` |

### withEngineSettings

- **类型**: `function`
- **签名**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **说明**: Compose explicit Host overrides into project defaults before device resolution.

### WorldCellStatus

- **类型**: `interface`
- **签名**: `interface WorldCellStatus { id; layer; distance; goal; requested; busy; contentBytes; evicted, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `layer` | 是 | `string` |
| `distance` | 是 | `number` |
| `goal` | 是 | `LevelTarget` |
| `requested` | 是 | `LevelTarget` |
| `busy` | 是 | `boolean` |
| `contentBytes` | 是 | `number` |
| `evicted` | 是 | `boolean` |
| `level` | 否 | `LevelStatus` |
| `failure` | 否 | `LevelError` |
| `attempts` | 是 | `number` |
| `objects` | 否 | `{ readonly placed: boolean; readonly failure?: string }` |

### WorldObject

- **类型**: `component`
- **签名**: `Component<"WorldObject", { readonly id: "string"; }>`
- **说明**: Identity of a world object.

### WorldObjectHost

- **类型**: `interface`
- **签名**: `interface WorldObjectHost { show; hide }`
- **说明**: Places and removes the gameplay objects of cells.

| 成员 | 必填 | 类型 |
|---|---|---|
| `show` | 是 | `(cell: WorldAssetCell) => void` |
| `hide` | 是 | `(cell: WorldAssetCell) => void` |

### WorldObjectSnapshot

- **类型**: `type`
- **签名**: `type WorldObjectSnapshot = | { readonly id: string; readonly destroyed: true } | { readonly id: string; readonly source?: string; readonly home?: string; readonly at: readonly [number, number, number…`

### WorldObjectsStatus

- **类型**: `interface`
- **签名**: `interface WorldObjectsStatus { live; waiting; destroyed; failure? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `live` | 是 | `number` |
| `waiting` | 是 | `number` |
| `destroyed` | 是 | `number` |
| `failure` | 否 | `string` |

### WorldRegion

- **类型**: `type`
- **签名**: `type WorldRegion = readonly [number, number, number, number]`
- **说明**: Ground rectangle in meters: minimum x, minimum z, maximum x, maximum z.

### WorldStateSnapshot

- **类型**: `interface`
- **签名**: `interface WorldStateSnapshot { version; spawned; objects }`
- **说明**: Every object that has left its authored state.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `spawned` | 是 | `number` |
| `objects` | 是 | `readonly WorldObjectSnapshot[]` |

### WorldStreaming

- **类型**: `interface`
- **签名**: `interface WorldStreaming { update; inspect; cell; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `update` | 是 | `(anchors: ArrayLike<number>) => void` |
| `inspect` | 是 | `() => WorldStreamingStatus` |
| `cell` | 是 | `(id: string) => WorldCellStatus \| undefined` |
| `close` | 是 | `() => Promise<void>` |

### WorldStreamingError

- **类型**: `class`
- **签名**: `class WorldStreamingError`

### WorldStreamingErrorCode

- **类型**: `type`
- **签名**: `type WorldStreamingErrorCode = | 'world-streaming-invalid-world' | 'world-streaming-invalid-budget' | 'world-streaming-invalid-object'`

### WorldStreamingOptions

- **类型**: `interface`
- **签名**: `interface WorldStreamingOptions { levels; objects?; world; contentByteBudget?; maxPreparing?; maxActivationsPerUpdate?; releaseCache?; now? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `levels` | 是 | `LevelService` |
| `objects` | 否 | `WorldObjectHost` |
| `world` | 是 | `WorldAsset` |
| `contentByteBudget` | 否 | `number` |
| `maxPreparing` | 否 | `number` |
| `maxActivationsPerUpdate` | 否 | `number` |
| `releaseCache` | 否 | `boolean` |
| `now` | 否 | `() => number` |

### worldStreamingPlugin

- **类型**: `function`
- **签名**: `(options: WorldStreamingPluginOptions) => Plugin`
- **说明**: Opens one cooked world in the World realm and streams its cells around every `StreamingAnchor`.

### WorldStreamingPluginOptions

- **类型**: `interface`
- **签名**: `interface WorldStreamingPluginOptions { world }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `AssetGuid \| string` |

### WorldStreamingService

- **类型**: `interface`
- **签名**: `interface WorldStreamingService { ready; settle; adopt; snapshot; restore }`
- **说明**: The open world: its cells, its objects, and the state a save keeps.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ready` | 是 | `(region: WorldRegion) => boolean` |
| `settle` | 是 | `(region: WorldRegion) => Promise<boolean>` |
| `adopt` | 是 | `(root: EntityHandle) => Result<string, WorldStreamingError>` |
| `snapshot` | 是 | `() => WorldStateSnapshot` |
| `restore` | 是 | `(snapshot: WorldStateSnapshot) => Result<void, WorldStreamingError>` |

### WorldStreamingSet

- **类型**: `system`
- **签名**: `SystemSet`
- **说明**: Schedule-local set that owns the streaming update; order gameplay sets against it.

### WorldStreamingStatus

- **类型**: `interface`
- **签名**: `interface WorldStreamingStatus { manifest?; cells; live; active; prepared; preparing; failed; exchanges, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `manifest` | 否 | `{ readonly attempts: number; readonly failure?: string }` |
| `cells` | 是 | `number` |
| `live` | 是 | `number` |
| `active` | 是 | `number` |
| `prepared` | 是 | `number` |
| `preparing` | 是 | `number` |
| `failed` | 是 | `number` |
| `exchanges` | 是 | `number` |
| `exchangeRefusals` | 是 | `number` |
| `exchangeFailure` | 否 | `string` |
| `evictions` | 是 | `number` |
| `objects` | 否 | `WorldObjectsStatus` |
| `budget` | 否 | `{ readonly limit: number; readonly contentBytes: number; readonly overBudget: boolean; }` |
