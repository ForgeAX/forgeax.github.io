# @forgeax/engine/app

> ForgeAX Engine 0.7.1 · Tier: `game` · 244 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app';
```

## Exports

### activateExecutionRoot

- **Kind**: `function`
- **Signature**: `(context: Context, root: NonNullable<PreparedExecutionBootstrap["root"]>, options?: { readonly signal?: AbortSignal; readonly timeoutMs?: number | null; }) => Promise<{ readonly fiber: Fiber; }>`
- **Summary**: Start outside apply so children may inject services provided by their parent.

### addLoadPhases

- **Kind**: `function`
- **Signature**: `(phases: readonly LoadPhaseDefinition[]) => void`
- **Summary**: Append App-defined phases to the active session.

### addLoadWork

- **Kind**: `function`
- **Signature**: `(phase: string, work: LoadWork) => void`
- **Summary**: Add work to `phase` in this realm.

### admitPointShadowBudget

- **Kind**: `function`
- **Signature**: `(requested: number, missingCapability?: PointShadowCapabilityRequirement) => Result<number, PointShadowRecipeError>`
- **Summary**: Validate a point-shadow request without reaching into a Renderer.

### App

- **Kind**: `interface`
- **Signature**: `interface App { levels; configuration?; renderer; assets?; world; execution; observation?; releaseSurfacePreserveWorld, … (+16) }`
- **Summary**: App handle returned by createApp(...).

| Member | Required | Type |
|---|---|---|
| `levels` | yes | `LevelService` |
| `configuration` | no | `EngineConfigurationControl` |
| `renderer` | yes | `Renderer` |
| `assets` | no | `AssetRegistry` |
| `world` | yes | `World` |
| `execution` | yes | `ExecutionControl` |
| `observation` | no | `AppObservation` |
| `releaseSurfacePreserveWorld` | yes | `() => Promise<Result<void, RhiError \| RenderError>>` |
| `restoreSurface` | yes | `() => Promise<Result<void, RhiError \| RenderError>>` |
| `pluginContext` | yes | `Context` |
| `input` | no | `InputBackend` |
| `audio` | no | `AudioBackend` |
| `physics` | no | `PhysicsWorld \| PhysicsWorld2D \| undefined` |
| `debugDraw` | no | `DebugDrawSource \| undefined` |
| `start` | yes | `() => Result<void, AppError>` |
| `stop` | yes | `() => Result<void, AppError>` |
| `dispose` | yes | `() => Promise<Result<void, AppError>>` |
| `pause` | yes | `() => Result<void, AppError>` |
| `resume` | yes | `() => Result<void, AppError>` |
| `stepFrame` | yes | `(deltaSeconds: number, options?: AppStepFrameOptions) => Result<void, AppDispatchError>` |
| `onError` | yes | `(cb: (err: AppDispatchError) => void) => () => void` |
| `lastError` | no | `AppDispatchError \| undefined` |
| `rhiCapture` | no | `RhiCapture` |
| `remote` | no | `RemoteHandle \| undefined` |

### APP_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"app-canvas-detached" | "app-frame-step-invalid" | "app-system-update-failed" | "app-pointer-lock-failed" | "app-plugin-activation-failed" | "app-execution-worker-unavailable" | "app-…`

### APP_EXPECTED

- **Kind**: `const`
- **Signature**: `Readonly<Record<"app-canvas-detached" | "app-frame-step-invalid" | "app-system-update-failed" | "app-pointer-lock-failed" | "app-plugin-activation-failed" | "app-execution-worker-unavailable" | "app-…`

### APP_PHASE_CATALOG

- **Kind**: `const`
- **Signature**: `readonly ["frame-total", "scene-admission", "world-update-primary", "renderer-draw", "host-frame", "engine-update", "kernel-wait", "host-audio"]`
- **Summary**: Stable frame-loop phase vocabulary for opt-in performance diagnostics.

### AppAssembleArgs

- **Kind**: `interface`
- **Signature**: `interface AppAssembleArgs { platform; renderer; remoteServe?; assets?; assetCatalog?; assetDecoders?; pluginPrograms?; runtimePacks?, … (+9) }`
- **Summary**: Options for createApp({ platform, renderer, world, ...

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `Platform` |
| `renderer` | yes | `Renderer` |
| `remoteServe` | no | `boolean` |
| `assets` | no | `AssetRegistry` |
| `assetCatalog` | no | `CatalogSource` |
| `assetDecoders` | no | `readonly AssetDecoderContributionRef[]` |
| `pluginPrograms` | no | `PluginPrograms` |
| `runtimePacks` | no | `RuntimePackOptions` |
| `assetRuntimeBinding` | no | `RuntimeAssetBinding` |
| `world` | yes | `World` |
| `plugins` | no | `readonly Plugin[]` |
| `silenceUnhandledErrors` | no | `boolean` |
| `sceneAdmission` | no | `() => SceneAdmission` |
| `profiler` | no | `Profiler` |
| `rhiCapture` | no | `RhiCapture` |
| `onFrameSubmitted` | no | `BuildAppArgs['onFrameSubmitted']` |
| `onFrameCompleted` | no | `BuildAppArgs['onFrameCompleted']` |

### AppError

- **Kind**: `const`
- **Signature**: `typeof AppErrorClass`

### AppErrorCode

- **Kind**: `type`
- **Signature**: `type AppErrorCode = keyof typeof appErrorPolicy`

### AppErrorDetail

- **Kind**: `type`
- **Signature**: `type AppErrorDetail = AppErrorDetailFor<AppErrorCode>`

### AppErrorDetailFor

- **Kind**: `type`
- **Signature**: `type AppErrorDetailFor = AppDetailByCode[C]`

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

### AppObservation

- **Kind**: `interface`
- **Signature**: `interface AppObservation { worldIdentity; executionReport; camera; find; focus; prepareFrame; release; luminance, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `string` |
| `executionReport` | yes | `() => unknown` |
| `camera` | yes | `{ readonly get: () => unknown; readonly set: (value: unknown) => unknown }` |
| `find` | yes | `(value: { readonly name?: string; readonly limit?: number }) => unknown` |
| `focus` | yes | `(value: unknown) => Promise<unknown>` |
| `prepareFrame` | yes | `() => void` |
| `release` | yes | `() => void` |
| `luminance` | yes | `() => Promise<unknown>` |
| `pick` | yes | `(value: unknown) => Promise<unknown>` |

### AppStepFrameOptions

- **Kind**: `interface`
- **Signature**: `interface AppStepFrameOptions { render? }`
- **Summary**: Options for a paused {@link App.stepFrame}.

| Member | Required | Type |
|---|---|---|
| `render` | no | `boolean` |

### AssembleAppError

- **Kind**: `type`
- **Signature**: `type AssembleAppError = AppError | RhiError | AssetRuntimeAssemblyError`
- **Summary**: Error union returned by the assemble-form entry.

### assembleAssetRuntime

- **Kind**: `function`
- **Signature**: `(registry: AssetRegistry, contributions: readonly AssetDecoderContributionRef[], options?: AssetRuntimeAssemblyInstallOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **Summary**: Install decoder contributions and make the CatalogSource part of the same lease.

### assembleRuntimePacks

- **Kind**: `function`
- **Signature**: `(context: Context, assembly: AssetRuntimeAssembly, requestedOptions: RuntimePackOptions) => RuntimePackAssembly`
- **Summary**: Attach production to the existing asset and program providers in this Cordis realm.

### AssetDecoderContributionRef

- **Kind**: `interface`
- **Signature**: `interface AssetDecoderContributionRef { kind; decoder; consumer }`
- **Summary**: Erased view used when one realm stores contributions for heterogeneous kinds.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `{ readonly kind: string }` |
| `decoder` | yes | `AssetDecoder<unknown>` |
| `consumer` | yes | `string` |

### AssetRuntimeAssembly

- **Kind**: `interface`
- **Signature**: `interface AssetRuntimeAssembly { registry; catalogSource; fetcher; decoderContributions; ownsRegistry; dispose }`

| Member | Required | Type |
|---|---|---|
| `registry` | yes | `AssetRegistry` |
| `catalogSource` | yes | `CatalogSource` |
| `fetcher` | yes | `PackageFetcher` |
| `decoderContributions` | yes | `readonly AssetDecoderContributionRef[]` |
| `ownsRegistry` | yes | `boolean` |
| `dispose` | yes | `() => void` |

### AssetRuntimeAssemblyError

- **Kind**: `interface`
- **Signature**: `interface AssetRuntimeAssemblyError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'asset-assembly-failed'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly kind: string; readonly cause: unknown }` |

### AssetRuntimeAssemblyOptions

- **Kind**: `interface`
- **Signature**: `interface AssetRuntimeAssemblyOptions { registry?; catalogSource?; fetcher?; decoderContributions?; runtimeBinding?; catalogOwner? }`
- **Summary**: Explicit inputs accepted by the app's Registry assembly seam.

| Member | Required | Type |
|---|---|---|
| `registry` | no | `AssetRegistry` |
| `catalogSource` | no | `CatalogSource` |
| `fetcher` | no | `PackageFetcher` |
| `decoderContributions` | no | `readonly AssetDecoderContributionRef[]` |
| `runtimeBinding` | no | `RuntimeAssetBinding` |
| `catalogOwner` | no | `'runtime-packs'` |

### AuthoredRuntimePack

- **Kind**: `interface`
- **Signature**: `interface AuthoredRuntimePack { source; program }`
- **Summary**: Immutable ordinary Pack declarations captured by the project build.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `RuntimeScriptablePackSource` |
| `program` | yes | `PackProgram` |

### beginLoadSession

- **Kind**: `function`
- **Signature**: `(id: string, phases: readonly LoadPhaseDefinition[], options?: { readonly startedAt?: number; }) => void`
- **Summary**: Start measuring a load on this page.

### beginLoadWork

- **Kind**: `function`
- **Signature**: `(phase: string, item?: string) => () => void`
- **Summary**: Report one indeterminate unit of work and return its completion; calling the completion twice finishes once.

### BrowserFrameCompleted

- **Kind**: `interface`
- **Signature**: `interface BrowserFrameCompleted { frameId; deviceGeneration; worldIdentity?; presentation; presentationPendingReason?; renderSubmitToCompleteMs? }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `worldIdentity` | no | `string` |
| `presentation` | yes | `FramePresentation` |
| `presentationPendingReason` | no | `FramePresentationPendingReason` |
| `renderSubmitToCompleteMs` | no | `number` |

### BrowserFrameProgress

- **Kind**: `interface`
- **Signature**: `interface BrowserFrameProgress { submitted?; completed? }`

| Member | Required | Type |
|---|---|---|
| `submitted` | no | `BrowserFrameSubmitted` |
| `completed` | no | `BrowserFrameCompleted` |

### BrowserFrameSubmitted

- **Kind**: `interface`
- **Signature**: `interface BrowserFrameSubmitted { presentation?; editorAssistance?; frameId; deviceGeneration; renderDrawIntervalMs?; renderDrawCpuMs?; renderAwaitMs?; renderQueuedMs?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `presentation` | no | `FramePresentation` |
| `editorAssistance` | no | `SubmittedEditorAssistanceFrame` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `renderDrawIntervalMs` | no | `number` |
| `renderDrawCpuMs` | no | `number` |
| `renderAwaitMs` | no | `number` |
| `renderQueuedMs` | no | `number` |
| `engineUpdateMs` | no | `number` |
| `engineCreditWaitMs` | no | `number` |
| `renderGraphCompiles` | no | `number` |
| `renderStallReason` | no | `'render-cpu' \| 'credit' \| 'simulation' \| 'publication' \| 'queue'` |
| `publicationBytes` | no | `{ readonly columns: number; readonly assets: number }` |
| `worldIdentity` | no | `string` |
| `receipt` | no | `FrameReceipt` |

### BrowserRemoteBridgeAdapter

- **Kind**: `interface`
- **Signature**: `interface BrowserRemoteBridgeAdapter { port; installExecutionBridge; installLocalBridge; registerDispose }`
- **Summary**: Browser bridge lifecycle supplied by a host adapter.

| Member | Required | Type |
|---|---|---|
| `port` | yes | `string` |
| `installExecutionBridge` | yes | `(deps: BrowserExecutionBridgeDeps) => Promise<() => void>` |
| `installLocalBridge` | yes | `(deps: BrowserRemoteBridgeDeps) => Promise<() => void>` |
| `registerDispose` | yes | `(dispose: () => void) => void` |

### BundlerOptions

- **Kind**: `type`
- **Signature**: `type BundlerOptions = RenderBundlerOptions`

### CanvasAppError

- **Kind**: `type`
- **Signature**: `type CanvasAppError = | AssembleAppError | EngineEnvironmentError | EngineConfigurationError`
- **Summary**: Error union returned by the canvas-form thin wrapper.

### canvasAspectPlugin

- **Kind**: `function`
- **Signature**: `(readSize: () => CanvasDrawingBufferSize) => Plugin`
- **Summary**: Apply the host's current physical canvas extent through the World's Update lifecycle.

### CanvasDrawingBufferSize

- **Kind**: `interface`
- **Signature**: `interface CanvasDrawingBufferSize { width; height }`
- **Summary**: Effective physical canvas size transported to an Engine Worker frame.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |

### captureWebGpuStubProfile

- **Kind**: `function`
- **Signature**: `(gpu: GPU, name: string, options?: GPURequestAdapterOptions) => Promise<WebGpuStubProfile | null>`
- **Summary**: Capture a stub profile from a real `GPU` (for example `navigator.gpu`).

### collectLoadTimeline

- **Kind**: `function`
- **Signature**: `(options?: { readonly timeoutMs?: number; }) => Promise<LoadTimelineSnapshot>`
- **Summary**: Collect this page's live realms.

### Context

- **Kind**: `value`
- **Signature**: `any`

### createApp

- **Kind**: `function`
- **Signature**: `(args: AppAssembleArgs) => Promise<Result<App, AssembleAppError>>`

### CreateAppOptions

- **Kind**: `interface`
- **Signature**: `interface CreateAppOptions { configuration?; platform?; canvasPixelRatio?; execution?; gpuStub?; assets?; assetCatalog?; assetDecoders?, … (+32) }`
- **Summary**: Options for createApp(canvas, opts?, bundler?) from

### createAssetRuntimeAssembly

- **Kind**: `function`
- **Signature**: `(rendererAssets: AssetRegistry | undefined, options?: AssetRuntimeAssemblyOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **Summary**: Resolve the one Registry for an App.

### createBrowserGameSaves

- **Kind**: `function`
- **Signature**: `(readFactory: () => IDBFactory | undefined, projectId: string) => GameSaves`
- **Summary**: Browser pages and Engine Workers share the same project slots on the current origin.

### createEngineConfigurationControl

- **Kind**: `function`
- **Signature**: `(definition: EngineConfigurationDefinition, startup: EngineStartupPlan, target: { apply(plan: EngineStartupPlan): Promise<Result<void, EngineConfigurationError>>; readonly store?: EngineConfiguration…`
- **Summary**: Serial requests do not publish a revision until its real owner accepts the entire hot slice.

### createEngineConfigurationStore

- **Kind**: `function`
- **Signature**: `(storage: { read(): string | null | undefined | Promise<string | null | undefined>; write(bytes: string): void | Promise<void>; }) => EngineConfigurationStore`
- **Summary**: Host storage owns bytes; only versioned user intent survives between App instances.

### createExecutionReport

- **Kind**: `function`
- **Signature**: `(capabilities: ExecutionCapabilities, workers: ExecutionSelection, world?: World["execution"]) => ExecutionReport`

### createFullscreenRenderFeature

- **Kind**: `function`
- **Signature**: `(options: FullscreenRenderFeatureOptions) => RenderFeature<boolean | undefined>`
- **Summary**: Describe a fullscreen effect for the single feature host.

### createGameSaves

- **Kind**: `function`
- **Signature**: `(storage: GameSaveStorage) => GameSaves`
- **Summary**: Persistence is project-scoped.

### createGameTest

- **Kind**: `function`
- **Signature**: `(options?: GameTestOptions) => Promise<GameTest>`

### createKernelApp

- **Kind**: `function`
- **Signature**: `(options: CreateKernelAppOptions) => Promise<Result<KernelApp, Error>>`
- **Summary**: Assembles a unified RenderKernel-backed `@forgeax/engine-app` host (ECS `World` + Cordis realm + `DebugDrawSource` + `KernelRenderHost`) without touching legacy `packages/render/src/world/*`.

### CreateKernelAppOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelAppOptions { host?; renderer?; ownsHost?; world?; width?; height?; enableDebugDraw?; plugins? }`

| Member | Required | Type |
|---|---|---|
| `host` | no | `KernelRenderHost \| undefined` |
| `renderer` | no | `KernelAppRendererLike \| undefined` |
| `ownsHost` | no | `boolean \| undefined` |
| `world` | no | `World \| undefined` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `enableDebugDraw` | no | `boolean \| undefined` |
| `plugins` | no | `readonly Plugin[] \| undefined` |

### createKernelDeviceRecorder

- **Kind**: `function`
- **Signature**: `(surface: () => GPUCanvasContext | undefined, attach: (device: GPUDevice, surface: GPUCanvasContext | undefined) => Promise<RecorderAttachment>, frameSubmitted?: (attachment: RecorderAttachment) => v…`
- **Summary**: The recorder of a WebGPU device a kernel owns.

### createRecordGameSaves

- **Kind**: `function`
- **Signature**: `(records: RecordStore) => GameSaves`

### createRendererInspectionError

- **Kind**: `function`
- **Signature**: `(reason: RendererInspectionFailureReason, cause?: unknown) => Extract<AppError, { readonly code: "app-renderer-inspection-unavailable"; }>`
- **Summary**: One policy owner shared by public execution inspection and ordinary consumers.

### createRhiCapture

- **Kind**: `function`
- **Signature**: `(attachment: RecorderAttachment) => RhiCapture`

### createTextureWorkspacePreview

- **Kind**: `function`
- **Signature**: `(world: World, assets: AssetRegistry, assetHandle: AssetHandle<"texture" | "gpu-texture" | "equirect" | "texture-generator">, options?: Partial<TextureViewOptions>, generationStatus?: () => { readonl…`
- **Summary**: A normal material/mesh consumer; residency, mip generation and submission stay with Renderer.

### createToolPreviewHost

- **Kind**: `function`
- **Signature**: `(options: ToolPreviewHostOptions) => Promise<Result<ToolPreviewHost, ToolPreviewHostError>>`

### createToolPreviewRecipe

- **Kind**: `function`
- **Signature**: `(options: ToolPreviewRecipeOptions) => ToolPreviewRecipe`

### createWorldStreaming

- **Kind**: `function`
- **Signature**: `(options: WorldStreamingOptions) => Result<WorldStreaming, WorldStreamingError>`
- **Summary**: Creates the streaming owner of one cooked world.

### DEFAULT_LOAD_PROGRESS_LABELS

- **Kind**: `const`
- **Signature**: `LoadProgressLabels & { readonly host: HostPageLabels; }`

### DEFAULT_WEBGPU_STUB_PROFILE

- **Kind**: `const`
- **Signature**: `WebGpuStubProfile`
- **Summary**: Default profile: Chrome 155 headless on an Apple M4 Pro (Metal 3), captured with `captureWebGpuStubProfile(navigator.gpu)` on 2026-10-22.

### defineGameChannel

- **Kind**: `function`
- **Signature**: `<State extends object, Command = never>(name: string, options?: GameChannelOptions<Command>) => GameChannel<State, Command>`
- **Summary**: Declare one channel, shared by the World plugin and the UI plugin of a game.

### defineGameSaveFormat

- **Kind**: `function`
- **Signature**: `<Data>(options: GameSaveFormatOptions) => GameSaveFormat<Data>`
- **Summary**: Declare a save shape once and read or write it through `GameHost.saves`.

### describeLoadProgress

- **Kind**: `function`
- **Signature**: `(snapshot: LoadProgressSnapshot, labels?: LoadProgressLabels) => LoadProgressView`
- **Summary**: Plain-words view of a snapshot for a loading screen.

### DeviceProfileDefinition

- **Kind**: `interface`
- **Signature**: `interface DeviceProfileDefinition { id; extends?; override?; match?; priority?; defaults?; settings?; constraints? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `extends` | no | `string` |
| `override` | no | `boolean` |
| `match` | no | `Partial<HostDeviceFacts>` |
| `priority` | no | `number` |
| `defaults` | no | `{ readonly preset?: QualityLevel; readonly groups?: Partial<QualityGroups>; }` |
| `settings` | no | `EngineSettings` |
| `constraints` | no | `{ readonly maximumQuality?: Partial<QualityGroups> }` |

### Effect

- **Kind**: `value`
- **Signature**: `any`

### EffectMeta

- **Kind**: `value`
- **Signature**: `any`

### endLoadSession

- **Kind**: `function`
- **Signature**: `(id: string) => void`
- **Summary**: Finish session `id`: overall progress becomes 1 and subscribers hear it at once.

### ENGINE_STARTUP_PHASES

- **Kind**: `const`
- **Signature**: `readonly LoadPhaseDefinition[]`
- **Summary**: Engine startup phases in work order, weighted by their usual share of a cold start.

### EngineConfigurationControl

- **Kind**: `interface`
- **Signature**: `interface EngineConfigurationControl { inspect; setQuality }`

| Member | Required | Type |
|---|---|---|
| `inspect` | yes | `() => EngineConfigurationInspection` |
| `setQuality` | yes | `(selection: QualitySelection) => Promise<Result<EngineStartupPlan, EngineConfigurationError>>` |

### EngineConfigurationDefinition

- **Kind**: `interface`
- **Signature**: `interface EngineConfigurationDefinition { schemaVersion?; settings?; quality?; deviceProfiles?; deviceProfile? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | no | `1` |
| `settings` | no | `EngineSettings` |
| `quality` | no | `QualitySelection` |
| `deviceProfiles` | no | `readonly DeviceProfileDefinition[]` |
| `deviceProfile` | no | `string` |

### EngineConfigurationError

- **Kind**: `class`
- **Signature**: `class EngineConfigurationError`
- **Summary**: Configuration failures are data; producer failures retain their original cause.

### EngineConfigurationHost

- **Kind**: `interface`
- **Signature**: `interface EngineConfigurationHost { readDeviceFacts; store? }`

| Member | Required | Type |
|---|---|---|
| `readDeviceFacts` | yes | `() => HostDeviceFacts \| Promise<HostDeviceFacts>` |
| `store` | no | `EngineConfigurationStore` |

### EngineConfigurationInspection

- **Kind**: `interface`
- **Signature**: `interface EngineConfigurationInspection { requested; applied; pendingRestart?; rendering; failure? }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `EngineStartupPlan` |
| `applied` | yes | `EngineStartupPlan` |
| `pendingRestart` | no | `EngineStartupPlan` |
| `rendering` | yes | `{ readonly submittedRevision?: number; readonly completedRevision?: number }` |
| `failure` | no | `EngineConfigurationError` |

### EngineConfigurationStore

- **Kind**: `interface`
- **Signature**: `interface EngineConfigurationStore { read; write }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `() => Promise<QualitySelection \| undefined>` |
| `write` | yes | `(selection: QualitySelection) => Promise<void>` |

### EngineSettings

- **Kind**: `interface`
- **Signature**: `interface EngineSettings { presentation?; execution?; assets?; audio?; simulation?; rendering? }`
- **Summary**: Domain-owned constructor options, without native objects or callbacks.

| Member | Required | Type |
|---|---|---|
| `presentation` | no | `{ readonly canvasPixelRatio?: number; readonly outputColorSpace?: OutputColorSpace; }` |
| `execution` | no | `{ readonly workers?: ExecutionWorkersOptions; readonly taskWorkers?: number; readonly renderPipelin…` |
| `assets` | no | `{ readonly assetBudgetBytes?: number }` |
| `audio` | no | `{ readonly host?: HostAudioConsumerOptions; readonly publication?: { readonly maxPublishedBytes?: n…` |
| `simulation` | no | `{ readonly time?: TimePolicy; readonly animation?: AnimationPlaybackOptions; readonly physics?: Pic…` |
| `rendering` | no | `RenderingRequirements & { readonly view?: { readonly maxRenderShortSide?: number }; readonly qualit…` |

### EngineStartupPlan

- **Kind**: `interface`
- **Signature**: `interface EngineStartupPlan { schemaVersion; revision; facts; profileId; profileChain; settings; rendering; selection, … (+5) }`
- **Summary**: Immutable construction intent.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `1` |
| `revision` | yes | `number` |
| `facts` | yes | `HostDeviceFacts` |
| `profileId` | yes | `string` |
| `profileChain` | yes | `readonly string[]` |
| `settings` | yes | `EngineSettings` |
| `rendering` | yes | `{ readonly profile: RenderProfile; readonly textureMipSkip: number }` |
| `selection` | yes | `QualitySelection` |
| `requestedGroups` | yes | `QualityGroups` |
| `effectiveGroups` | yes | `QualityGroups` |
| `preset` | yes | `QualityLevel \| 'custom'` |
| `constraints` | yes | `readonly QualityConstraint[]` |
| `sources` | yes | `Readonly<Record<string, string>>` |

### EXECUTION_CAPABILITY_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["worker", "offscreenCanvas", "workerAnimationFrame", "workerWebGpu", "crossOriginIsolated", "sharedArrayBuffer", "atomicsWait"]`

### EXECUTION_REPORT_SCHEMA_VERSION

- **Kind**: `const`
- **Signature**: `4`

### EXECUTION_WORKERS

- **Kind**: `const`
- **Signature**: `readonly ["engine", "render", "kernels"]`

### ExecutionApp

- **Kind**: `type`
- **Signature**: `type ExecutionApp = Pick< App, | 'execution' | 'configuration' | 'input' | 'audio' | 'start' | 'stop' | 'pause' | 'resume' | 'stepFrame' | 'onError' | 'lastError' | 'dispose' > & { readonly canvas?: …`
- **Summary**: Host control returned by the unified execution path.

### ExecutionAssetCatalog

- **Kind**: `interface`
- **Signature**: `interface ExecutionAssetCatalog { url; expectedScope?; runtimeBinding? }`
- **Summary**: Serializable asset-catalog configuration copied into the selected Engine realm.

| Member | Required | Type |
|---|---|---|
| `url` | yes | `string` |
| `expectedScope` | no | `Pick<RuntimeAssetBinding, 'scopeId' \| 'generation'>` |
| `runtimeBinding` | no | `RuntimeAssetBinding` |

### ExecutionBootstrapEntry

- **Kind**: `type`
- **Signature**: `type ExecutionBootstrapEntry = ( data: ExecutionBootstrapValue | undefined, startup?: EngineStartupPlan, ) => PreparedExecutionBootstrap | Promise<PreparedExecutionBootstrap>`
- **Summary**: Default export contract for `ExecutionOptions.bootstrap`.

### ExecutionBootstrapHost

- **Kind**: `interface`
- **Signature**: `interface ExecutionBootstrapHost { levelCandidates?; dynamicGeometry?; renderTargets?; canvas?; drawingBufferSize; port?; querySubmittedTerrainHeight?; configuration?, … (+3) }`
- **Summary**: Realm-local Host bridge available to execution bootstrap plugins.

| Member | Required | Type |
|---|---|---|
| `levelCandidates` | no | `Pick< AppLevelOwner, 'create' \| 'inspect' >` |
| `dynamicGeometry` | no | `AsyncDynamicGeometryHost` |
| `renderTargets` | no | `RenderTargetAuthoring` |
| `canvas` | no | `HTMLCanvasElement \| OffscreenCanvas \| undefined` |
| `drawingBufferSize` | yes | `() => CanvasDrawingBufferSize` |
| `port` | no | `MessagePort` |
| `querySubmittedTerrainHeight` | no | `( request: SubmittedTerrainHeightRequest, ) => Promise<Result<number \| undefined, TerrainError>>` |
| `configuration` | no | `EngineConfigurationControl` |
| `readGiDiagnostics` | no | `() => GiDiagnostics \| undefined` |
| `inspectRenderer` | no | `< K extends keyof RenderInspection = keyof RenderInspection, >( options?: ExecutionRendererInspecti…` |
| `setPointerLockAllowed` | yes | `(allowed: boolean) => void` |

### ExecutionBootstrapValue

- **Kind**: `type`
- **Signature**: `type ExecutionBootstrapValue = | null | boolean | number | string | readonly ExecutionBootstrapValue[] | { readonly [key: string]: ExecutionBootstrapValue }`

### ExecutionCapabilities

- **Kind**: `type`
- **Signature**: `type ExecutionCapabilities = Readonly< Record<ExecutionCapabilityName, ExecutionCapabilityFact> >`

### ExecutionCapabilityFact

- **Kind**: `interface`
- **Signature**: `interface ExecutionCapabilityFact { available; reason }`

| Member | Required | Type |
|---|---|---|
| `available` | yes | `boolean` |
| `reason` | yes | `string` |

### ExecutionCapabilityName

- **Kind**: `type`
- **Signature**: `type ExecutionCapabilityName = (typeof EXECUTION_CAPABILITY_NAMES)[number]`

### ExecutionControl

- **Kind**: `interface`
- **Signature**: `interface ExecutionControl { report; rebuild; setFrameRateLimit; readGiDiagnostics?; inspectRenderer? }`

| Member | Required | Type |
|---|---|---|
| `report` | yes | `() => ExecutionReport` |
| `rebuild` | yes | `() => Promise<Result<ExecutionReport, AppError>>` |
| `setFrameRateLimit` | yes | `(framesPerSecond: number \| null) => void` |
| `readGiDiagnostics` | no | `() => GiDiagnostics \| undefined` |
| `inspectRenderer` | no | `(options?: ExecutionRendererInspectionOptions<K>) => Promise<ExecutionRendererInspectionResult<Pick<RenderInspec…` |

### ExecutionEngineHealth

- **Kind**: `type`
- **Signature**: `type ExecutionEngineHealth = 'idle' | 'starting' | 'running' | 'stopped' | 'faulted'`

### ExecutionFault

- **Kind**: `interface`
- **Signature**: `interface ExecutionFault { source; code; expected; hint; detail; systemName?; kernelName?; partialWrite, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'bootstrap' \| 'handshake' \| 'runtime' \| 'kernel' \| 'world' \| 'rebuild'` |
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `unknown` |
| `systemName` | no | `string` |
| `kernelName` | no | `string` |
| `partialWrite` | yes | `boolean` |
| `retryable` | yes | `boolean` |

### ExecutionFrameInspection

- **Kind**: `interface`
- **Signature**: `interface ExecutionFrameInspection { submitted; completed; inFlight; highWater; throttledTicks }`
- **Summary**: Renderer-independent frame pacing facts owned by the active host loop.

| Member | Required | Type |
|---|---|---|
| `submitted` | yes | `number` |
| `completed` | yes | `number` |
| `inFlight` | yes | `number` |
| `highWater` | yes | `number` |
| `throttledTicks` | yes | `number` |

### ExecutionGeometryObservationResult

- **Kind**: `type`
- **Signature**: `type ExecutionGeometryObservationResult = | { readonly ok: true; readonly value: GeometryObservation } | Extract<ExecutionRendererInspectionResult, { readonly ok: false }>`

### ExecutionHdrFrameObservation

- **Kind**: `interface`
- **Signature**: `interface ExecutionHdrFrameObservation { frameId; width; height; bytesPerRow; format; bytes; barrelDistortion? }`
- **Summary**: Detached pre-exposure scene color of one submitted frame.

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `bytesPerRow` | yes | `number` |
| `format` | yes | `TextureFormat` |
| `bytes` | yes | `Uint8Array` |
| `barrelDistortion` | no | `BarrelDistortionMapping` |

### ExecutionHdrObservationResult

- **Kind**: `type`
- **Signature**: `type ExecutionHdrObservationResult = | { readonly ok: true; readonly value: ExecutionHdrFrameObservation } | Extract<ExecutionRendererInspectionResult, { readonly ok: false }>`

### ExecutionMeasurement

- **Kind**: `interface`
- **Signature**: `interface ExecutionMeasurement { samples; p50; p95; p99; jitter }`

| Member | Required | Type |
|---|---|---|
| `samples` | yes | `number` |
| `p50` | yes | `number` |
| `p95` | yes | `number` |
| `p99` | yes | `number` |
| `jitter` | yes | `number` |

### ExecutionOptions

- **Kind**: `interface`
- **Signature**: `interface ExecutionOptions { createHostAudio?; workers?; bootstrap; localBootstrap?; bootstrapData?; bootstrapPort?; assetCatalog?; diagnostics?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `createHostAudio` | no | `AppHostAdapter['createHostAudio']` |
| `workers` | no | `ExecutionWorkersOptions` |
| `bootstrap` | yes | `string \| URL` |
| `localBootstrap` | no | `ExecutionBootstrapEntry` |
| `bootstrapData` | no | `ExecutionBootstrapValue` |
| `bootstrapPort` | no | `MessagePort` |
| `assetCatalog` | no | `ExecutionAssetCatalog` |
| `diagnostics` | no | `ExecutionDiagnosticsOptions` |
| `featureTextureReadbackBudgetBytes` | no | `number` |
| `startupTimeoutMs` | no | `number \| null` |
| `frameTimeoutMs` | no | `number \| null` |

### ExecutionRenderCapabilities

- **Kind**: `type`
- **Signature**: `type ExecutionRenderCapabilities = Pick< RhiCaps, 'backendKind' | 'compute' | 'storageBuffer' >`
- **Summary**: Actual device facts copied from the Render Worker's existing ready message.

### ExecutionRendererInspectionContext

- **Kind**: `interface`
- **Signature**: `interface ExecutionRendererInspectionContext { observeNextGeometry; observeNextHdrFrame; inspectRenderer }`
- **Summary**: Public `execution` root injected into App.remoteEval/executeScript in the Engine realm.

| Member | Required | Type |
|---|---|---|
| `observeNextGeometry` | yes | `(options?: { readonly signal?: AbortSignal; }) => Promise<ExecutionGeometryObservationResult>` |
| `observeNextHdrFrame` | yes | `(options?: { readonly signal?: AbortSignal; }) => Promise<ExecutionHdrObservationResult>` |
| `inspectRenderer` | yes | `(options?: ExecutionRendererInspectionOptions<K>) => Promise<ExecutionRendererInspectionResult<Pick<RenderInspec…` |

### ExecutionRendererInspectionOptions

- **Kind**: `interface`
- **Signature**: `interface ExecutionRendererInspectionOptions { signal? }`

| Member | Required | Type |
|---|---|---|
| `signal` | no | `AbortSignal` |

### ExecutionRendererInspectionResult

- **Kind**: `type`
- **Signature**: `type ExecutionRendererInspectionResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: Pick< Extract<AppError, { readonly code: 'app-renderer-inspection-unavailab…`
- **Summary**: Detached facts from the actual selected Renderer; fields may be selected before transport.

### ExecutionRenderLimits

- **Kind**: `type`
- **Signature**: `type ExecutionRenderLimits = Readonly<{ maxStorageBuffersPerShaderStage: number; }>`

### ExecutionReport

- **Kind**: `interface`
- **Signature**: `interface ExecutionReport { schemaVersion; workers; capabilities; engine; world; kernelDispatch; frame; performance, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `4` |
| `workers` | yes | `ExecutionSelection` |
| `capabilities` | yes | `ExecutionCapabilities` |
| `engine` | yes | `{ readonly realm: 'host' \| 'worker'; readonly health: ExecutionEngineHealth; }` |
| `world` | yes | `{ readonly identity: string \| null; readonly health: WorldExecutionHealth; readonly partialWrite: b…` |
| `kernelDispatch` | yes | `{ readonly eligible: boolean; readonly usedShared: boolean; readonly reason: KernelDispatchReason; …` |
| `frame` | yes | `ExecutionFrameInspection` |
| `performance` | yes | `{ readonly hostFrameMs: ExecutionMeasurement \| null; readonly engineUpdateMs: ExecutionMeasurement …` |
| `audio` | yes | `ExecutionAudioReport` |
| `render` | no | `{ readonly epoch: number; readonly state: 'alive' \| 'rebuilding' \| 'failed' \| 'stopped'; readonly s…` |
| `fault` | yes | `ExecutionFault \| null` |

### ExecutionSelection

- **Kind**: `type`
- **Signature**: `type ExecutionSelection = Readonly<Record<ExecutionWorker, ExecutionWorkerDecision>>`

### ExecutionWorker

- **Kind**: `type`
- **Signature**: `type ExecutionWorker = (typeof EXECUTION_WORKERS)[number]`

### ExecutionWorkerDecision

- **Kind**: `type`
- **Signature**: `type ExecutionWorkerDecision = { readonly requested: ExecutionWorkerPolicy; readonly enabled: boolean; readonly reason: 'enabled' | 'disabled' | 'engine-disabled' | 'capability-unavailable'; readonly…`

### ExecutionWorkerPolicy

- **Kind**: `type`
- **Signature**: `type ExecutionWorkerPolicy = 'auto' | boolean`
- **Summary**: Auto enables each supported worker; true requires it; false disables it.

### ExecutionWorkersOptions

- **Kind**: `type`
- **Signature**: `type ExecutionWorkersOptions = Readonly< Partial<Record<ExecutionWorker, ExecutionWorkerPolicy>> >`

### Fiber

- **Kind**: `value`
- **Signature**: `any`

### fitToolPreviewCameraToAabb

- **Kind**: `function`
- **Signature**: `(aabb: readonly [number, number, number, number, number, number], options: { readonly aspect: number; readonly fov: number; readonly padding?: number; }) => ToolPreviewCameraFrame`

### FORGEAX_FRAME_COMPLETED_EVENT

- **Kind**: `const`
- **Signature**: `"forgeax:frame-completed"`

### FORGEAX_FRAME_SUBMITTED_EVENT

- **Kind**: `const`
- **Signature**: `"forgeax:frame-submitted"`

### FullscreenRenderFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface FullscreenRenderFeatureOptions { enabled? }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `(context: RenderFeatureExtractContext) => boolean` |

### GameActionArgsSchema

- **Kind**: `interface`
- **Signature**: `interface GameActionArgsSchema { type?; properties?; required?; enum?; items?; nullable?; description? }`
- **Summary**: Lightweight, host-agnostic argument schema for a game-owned action.

| Member | Required | Type |
|---|---|---|
| `type` | no | `'string' \| 'number' \| 'boolean' \| 'object' \| 'array'` |
| `properties` | no | `Record<string, GameActionArgsSchema>` |
| `required` | no | `string[]` |
| `enum` | no | `GameProjectionValue[]` |
| `items` | no | `GameActionArgsSchema` |
| `nullable` | no | `boolean` |
| `description` | no | `string` |

### GameActionDef

- **Kind**: `interface`
- **Signature**: `interface GameActionDef { id; title; description?; argsSchema?; run }`
- **Summary**: A Play-only capability owned by game code.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `title` | yes | `string` |
| `description` | no | `string` |
| `argsSchema` | no | `GameActionArgsSchema` |
| `run` | yes | `( args: GameProjectionValue, ) => GameProjectionValue \| void \| Promise<GameProjectionValue \| void>` |

### GameChannel

- **Kind**: `interface`
- **Signature**: `interface GameChannel { name; publish; subscribe }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `publish` | yes | `(port: GameChannelPort) => GameChannelPublisher<State, Command>` |
| `subscribe` | yes | `(port: GameChannelPort) => GameChannelSubscriber<State, Command>` |

### GameChannelOptions

- **Kind**: `interface`
- **Signature**: `interface GameChannelOptions { command? }`

| Member | Required | Type |
|---|---|---|
| `command` | no | `(value: unknown) => value is Command` |

### GameChannelPort

- **Kind**: `interface`
- **Signature**: `interface GameChannelPort { postMessage; addEventListener; removeEventListener; start? }`
- **Summary**: Minimal port surface; both ends of a MessageChannel and a Worker port satisfy it.

| Member | Required | Type |
|---|---|---|
| `postMessage` | yes | `(message: unknown) => void` |
| `addEventListener` | yes | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `removeEventListener` | yes | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `start` | no | `() => void` |

### GameChannelPublisher

- **Kind**: `interface`
- **Signature**: `interface GameChannelPublisher { set; onCommand; rejectedCommands; dispose }`

| Member | Required | Type |
|---|---|---|
| `set` | yes | `(state: State) => void` |
| `onCommand` | yes | `(listener: (command: Command) => void) => () => void` |
| `rejectedCommands` | yes | `number` |
| `dispose` | yes | `() => void` |

### GameChannelSubscriber

- **Kind**: `interface`
- **Signature**: `interface GameChannelSubscriber { read; onState; send; dispose }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `() => State \| undefined` |
| `onState` | yes | `(listener: (state: State) => void) => () => void` |
| `send` | yes | `(command: Command) => void` |
| `dispose` | yes | `() => void` |

### GameHost

- **Kind**: `interface`
- **Signature**: `interface GameHost { startupTimeoutMs?; canvas?; drawingBufferSize?; renderer?; audio?; saves?; files?; port?, … (+12) }`
- **Summary**: Realm-local Host capability injected into an asset-resident game plugin.

| Member | Required | Type |
|---|---|---|
| `startupTimeoutMs` | no | `number \| null` |
| `canvas` | no | `HTMLCanvasElement \| OffscreenCanvas` |
| `drawingBufferSize` | no | `() => CanvasDrawingBufferSize` |
| `renderer` | no | `Renderer` |
| `audio` | no | `WebAudioEngine` |
| `saves` | no | `GameSaves` |
| `files` | no | `FileStore` |
| `port` | no | `MessagePort` |
| `presentationPort` | no | `MessagePort` |
| `assets` | yes | `AssetRegistry` |
| `app` | yes | `\| (Pick<App, 'world' \| 'assets'> & { readonly configuration?: EngineConfigurationControl; }) \| App …` |
| `readGiDiagnostics` | no | `() => GiDiagnostics \| undefined` |
| `inspectRenderer` | no | `< K extends keyof RenderInspection = keyof RenderInspection, >( options?: ExecutionRendererInspecti…` |
| `uiRoot` | no | `HTMLElement` |
| `controlMode` | no | `{ read(): 'pointer' \| 'pointer-locked' \| 'touch'; subscribe(listener: () => void): () => void; }` |
| `setPointerLockAllowed` | no | `(allowed: boolean) => void` |
| `virtualControls` | no | `VirtualControls` |
| `fullscreen` | no | `{ read(): boolean; set(fullscreen: boolean): boolean; }` |
| `caseCapture` | no | `{ capture(payload: { readonly caseId?: string; readonly summaryLine: string; readonly data: Record<…` |
| `gameProjection` | no | `GameProjectionRegistrar` |

### gameHostPlugin

- **Kind**: `function`
- **Signature**: `(host: GameHost) => Plugin`
- **Summary**: Provide the Host boundary to a native Cordis game plugin.

### GameProjectionRegistrar

- **Kind**: `interface`
- **Signature**: `interface GameProjectionRegistrar { registerAction; registerRead }`
- **Summary**: Host-provided registration sink for one Play run.

| Member | Required | Type |
|---|---|---|
| `registerAction` | yes | `(def: GameActionDef) => () => void` |
| `registerRead` | yes | `(def: GameReadDef) => () => void` |

### GameProjectionValue

- **Kind**: `type`
- **Signature**: `type GameProjectionValue = | null | boolean | number | string | GameProjectionValue[] | { [key: string]: GameProjectionValue }`
- **Summary**: JSON-shaped data a game may intentionally project through a host bridge.

### GameReadDef

- **Kind**: `interface`
- **Signature**: `interface GameReadDef { id; title; description?; read; workspace? }`
- **Summary**: A named, serializable Play-only read projection owned by game code.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `title` | yes | `string` |
| `description` | no | `string` |
| `read` | yes | `() => GameProjectionValue \| Promise<GameProjectionValue>` |
| `workspace` | no | `{ readonly entity: () => EntityHandle \| undefined; readonly read: () => GameProjectionValue; }` |

### GameSave

- **Kind**: `interface`
- **Signature**: `interface GameSave { version; data }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `number` |
| `data` | yes | `GameProjectionValue` |

### GameSaveFailure

- **Kind**: `interface`
- **Signature**: `interface GameSaveFailure { code; slot; cause?; version?; reason? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'invalid-slot' \| 'invalid-save' \| 'unsupported-version' \| 'storage-unavailable'` |
| `slot` | yes | `string` |
| `cause` | no | `unknown` |
| `version` | no | `number` |
| `reason` | no | `string` |

### GameSaveFormat

- **Kind**: `interface`
- **Signature**: `interface GameSaveFormat { version; read; write }`
- **Summary**: One save shape of a game: what it writes now and which older versions it still reads.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `number` |
| `read` | yes | `(saves: GameSaves, slot: string) => Promise<Result<Data \| null, GameSaveFailure>>` |
| `write` | yes | `(saves: GameSaves, slot: string, data: Data) => Promise<Result<void, GameSaveFailure>>` |

### GameSaveFormatOptions

- **Kind**: `interface`
- **Signature**: `interface GameSaveFormatOptions { version; schema; migrations? }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `number` |
| `schema` | yes | `ToolJsonSchema` |
| `migrations` | no | `Readonly<Record<number, GameSaveMigration>>` |

### GameSaveMigration

- **Kind**: `type`
- **Signature**: `type GameSaveMigration = (data: GameProjectionValue) => GameProjectionValue`
- **Summary**: Upgrades the data of one stored version to the next version.

### GameSaves

- **Kind**: `interface`
- **Signature**: `interface GameSaves { read; write }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `(slot: string) => Promise<Result<GameSave \| null, GameSaveFailure>>` |
| `write` | yes | `(slot: string, save: GameSave) => Promise<Result<void, GameSaveFailure>>` |

### GameSaveStorage

- **Kind**: `interface`
- **Signature**: `interface GameSaveStorage { read; write }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `(slot: string) => Promise<string \| null>` |
| `write` | yes | `(slot: string, bytes: string) => Promise<void>` |

### GameTest

- **Kind**: `interface`
- **Signature**: `interface GameTest { world; context; input; step; dispose }`
- **Summary**: A World that runs game logic without a renderer, window or browser.

| Member | Required | Type |
|---|---|---|
| `world` | yes | `World` |
| `context` | yes | `Context` |
| `input` | yes | `CompositeInputBackend` |
| `step` | yes | `(frames?: number) => void` |
| `dispose` | yes | `() => Promise<void>` |

### GameTestOptions

- **Kind**: `interface`
- **Signature**: `interface GameTestOptions { plugins? }`

| Member | Required | Type |
|---|---|---|
| `plugins` | no | `readonly Plugin[]` |

### HostDeviceFacts

- **Kind**: `interface`
- **Signature**: `interface HostDeviceFacts { platform; runtime?; model? }`
- **Summary**: Explicit Host observations; an absent model never matches a model rule.

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `'ios' \| 'android' \| 'macos' \| 'windows' \| 'linux' \| 'unknown'` |
| `runtime` | no | `'browser' \| 'wechat' \| 'native'` |
| `model` | no | `string` |

### Inject

- **Kind**: `value`
- **Signature**: `any`

### inputPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Project one Host-owned input provider into reversible World contributions.

### installedWebGpuStub

- **Kind**: `function`
- **Signature**: `() => string | undefined`
- **Summary**: The profile name installed in this realm, if any.

### installWebGpuStub

- **Kind**: `function`
- **Signature**: `(profile: WebGpuStubProfile) => void`
- **Summary**: Replace this realm's `navigator.gpu` and `'webgpu'` canvas contexts with the stub.

### isAppError

- **Kind**: `function`
- **Signature**: `(err: CanvasAppError) => err is AppError`

### isExecutionReport

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ExecutionReport`

### KERNEL_RENDER_HOST_PLUGIN_ID

- **Kind**: `const`
- **Signature**: `"forgeax::kernel-render-host"`
- **Summary**: Stable plugin ID for the unified RenderKernel scene host service.

### KernelApp

- **Kind**: `interface`
- **Signature**: `interface KernelApp { world; host; context; debugDraw; frameCount; elapsedSeconds; step; render, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `world` | yes | `World` |
| `host` | yes | `KernelRenderHost` |
| `context` | yes | `Context` |
| `debugDraw` | yes | `DebugDrawSource \| undefined` |
| `frameCount` | yes | `number` |
| `elapsedSeconds` | yes | `number` |
| `step` | yes | `(dtSeconds: number, options?: KernelAppRenderOptions & { readonly onUpdate?: ((d…) => ReturnType<KernelRenderHost['renderWorld']>` |
| `render` | yes | `(options?: KernelAppRenderOptions) => ReturnType<KernelRenderHost['renderWorld']>` |
| `dispose` | yes | `() => Promise<void>` |

### KernelAppRendererLike

- **Kind**: `interface`
- **Signature**: `interface KernelAppRendererLike { host; assets?; width?; height?; dispose }`

| Member | Required | Type |
|---|---|---|
| `host` | yes | `KernelRenderHost` |
| `assets` | no | `ConstructorParameters<typeof World>[0] extends { readonly assets?: infer A } ? A : unknown` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `dispose` | yes | `() => void` |

### KernelAppRenderOptions

- **Kind**: `interface`
- **Signature**: `interface KernelAppRenderOptions {  }`

### KernelDeviceRecorder

- **Kind**: `interface`
- **Signature**: `interface KernelDeviceRecorder { observer; attachment; attached }`

| Member | Required | Type |
|---|---|---|
| `observer` | yes | `{ deviceCreated(device: GPUDevice): Promise<void>; frameSubmitted(): void; deviceRetired(reason: st…` |
| `attachment` | yes | `RecorderAttachment` |
| `attached` | yes | `() => boolean` |

### KernelDispatchReason

- **Kind**: `type`
- **Signature**: `type KernelDispatchReason = | 'no-eligible-kernel' | 'zero-work' | 'small-span' | 'forced-inline' | 'shared' | 'poisoned'`

### kernelRenderHostPlugin

- **Kind**: `function`
- **Signature**: `(options: KernelRenderHostPluginOptions) => Plugin`
- **Summary**: Installs `ctx.kernelRenderHost` in the App Cordis realm with deterministic teardown ownership.

### KernelRenderHostPluginOptions

- **Kind**: `type`
- **Signature**: `type KernelRenderHostPluginOptions = | { readonly host: KernelRenderHost; readonly ownsHost?: boolean | undefined; } | { readonly createHost: () => KernelRenderHost; readonly ownsHost?: boolean | und…`

### Level

- **Kind**: `interface`
- **Signature**: `interface Level { request; prioritize; inspect }`

| Member | Required | Type |
|---|---|---|
| `request` | yes | `(target: LevelTarget) => Result<LevelRequest, LevelError>` |
| `prioritize` | yes | `(priority: number) => void` |
| `inspect` | yes | `() => LevelStatus` |

### LevelError

- **Kind**: `class`
- **Signature**: `class LevelError`

### LevelErrorCode

- **Kind**: `type`
- **Signature**: `type LevelErrorCode = | 'level-invalid-scene' | 'level-invalid-target' | 'level-owner-closed' | 'level-assets-unavailable' | 'level-request-superseded' | 'level-load-failed' | 'level-participation-fa…`

### LevelPhase

- **Kind**: `type`
- **Signature**: `type LevelPhase = | LevelTarget | 'loading' | 'preparing' | 'activating' | 'deactivating' | 'unloading' | 'failed'`

### LevelRequest

- **Kind**: `interface`
- **Signature**: `interface LevelRequest { done }`

| Member | Required | Type |
|---|---|---|
| `done` | yes | `Promise<Result<LevelStatus, LevelError>>` |

### LevelService

- **Kind**: `interface`
- **Signature**: `interface LevelService { create; exchangeVisual }`

| Member | Required | Type |
|---|---|---|
| `create` | yes | `(input: { readonly scene: AssetGuid \| string; readonly releaseCache?: boolean; }) => Result<Level, LevelError>` |
| `exchangeVisual` | yes | `(input: LevelVisualExchange) => Result<Promise<Result<void, LevelError>>, LevelError>` |

### LevelStatus

- **Kind**: `interface`
- **Signature**: `interface LevelStatus { scene; target; phase; current; members; contentBytes?; sourceAccepted; renderAccepted, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `scene` | yes | `string` |
| `target` | yes | `LevelTarget` |
| `phase` | yes | `LevelPhase` |
| `current` | yes | `boolean` |
| `members` | yes | `number` |
| `contentBytes` | no | `number` |
| `sourceAccepted` | yes | `boolean` |
| `renderAccepted` | yes | `boolean` |
| `collisionAccepted` | yes | `boolean` |
| `picture` | no | `{ readonly frameId: number; readonly revision: number }` |
| `failure` | no | `LevelError` |
| `cleanupFailure` | no | `LevelError` |

### LevelTarget

- **Kind**: `type`
- **Signature**: `type LevelTarget = 'prepared' | 'active' | 'unloaded'`

### LevelVisualExchange

- **Kind**: `interface`
- **Signature**: `interface LevelVisualExchange { show; hide }`

| Member | Required | Type |
|---|---|---|
| `show` | yes | `readonly Level[]` |
| `hide` | yes | `readonly Level[]` |

### LoadPhaseDefinition

- **Kind**: `interface`
- **Signature**: `interface LoadPhaseDefinition { id; weight; bounded? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `weight` | yes | `number` |
| `bounded` | no | `boolean` |

### LoadPhaseProgress

- **Kind**: `interface`
- **Signature**: `interface LoadPhaseProgress { id; weight; state; done; total; bytes; totalBytes; item?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `weight` | yes | `number` |
| `state` | yes | `LoadPhaseState` |
| `done` | yes | `number` |
| `total` | yes | `number` |
| `bytes` | yes | `number` |
| `totalBytes` | yes | `number` |
| `item` | no | `string` |
| `fraction` | yes | `number` |

### LoadPhaseState

- **Kind**: `type`
- **Signature**: `type LoadPhaseState = 'pending' | 'active' | 'done'`

### LoadProgressLabelInput

- **Kind**: `type`
- **Signature**: `type LoadProgressLabelInput = Partial<Omit<LoadProgressLabels, 'phases'>> & { readonly phases?: Readonly<Record<string, string>>; }`

### LoadProgressLabels

- **Kind**: `interface`
- **Signature**: `interface LoadProgressLabels { lang; phases; loading; elapsed; slow; reload; host? }`
- **Summary**: Text shown for a snapshot.

| Member | Required | Type |
|---|---|---|
| `lang` | yes | `string` |
| `phases` | yes | `Readonly<Record<string, string>>` |
| `loading` | yes | `string` |
| `elapsed` | yes | `string` |
| `slow` | yes | `string` |
| `reload` | yes | `string` |
| `host` | no | `Partial<HostPageLabels>` |

### LoadProgressSnapshot

- **Kind**: `interface`
- **Signature**: `interface LoadProgressSnapshot { session; startedAt; elapsedMs; finished; fraction; current?; phases }`

| Member | Required | Type |
|---|---|---|
| `session` | yes | `string` |
| `startedAt` | yes | `number` |
| `elapsedMs` | yes | `number` |
| `finished` | yes | `boolean` |
| `fraction` | yes | `number` |
| `current` | no | `string` |
| `phases` | yes | `readonly LoadPhaseProgress[]` |

### LoadProgressView

- **Kind**: `interface`
- **Signature**: `interface LoadProgressView { percent; activity; detail; elapsed }`

| Member | Required | Type |
|---|---|---|
| `percent` | yes | `number` |
| `activity` | yes | `string` |
| `detail` | yes | `string` |
| `elapsed` | yes | `string` |

### LoadTimelineInspection

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineInspection { collect; snapshot; mark }`
- **Summary**: `globalThis.__forgeaxLoadTimeline`, installed by each realm's first record.

| Member | Required | Type |
|---|---|---|
| `collect` | yes | `typeof collectLoadTimeline` |
| `snapshot` | yes | `typeof snapshotLoadTimeline` |
| `mark` | yes | `typeof markLoadTimeline` |

### LoadTimelineKind

- **Kind**: `type`
- **Signature**: `type LoadTimelineKind = | 'mark' | 'boot' | 'fetch' | 'decode' | 'shader' | 'pipeline' | 'frame'`
- **Summary**: Stable record categories.

### LoadTimelineRealmSnapshot

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineRealmSnapshot { realm; timeOrigin; records; dropped }`

| Member | Required | Type |
|---|---|---|
| `realm` | yes | `string` |
| `timeOrigin` | yes | `number` |
| `records` | yes | `readonly LoadTimelineRecord[]` |
| `dropped` | yes | `number` |

### LoadTimelineRecord

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineRecord { kind; name; realm; start; end; bytes?; detail? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `LoadTimelineKind` |
| `name` | yes | `string` |
| `realm` | yes | `string` |
| `start` | yes | `number` |
| `end` | yes | `number` |
| `bytes` | no | `number` |
| `detail` | no | `Readonly<Record<string, LoadTimelineDetailValue>>` |

### LoadTimelineSnapshot

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineSnapshot { version; timeOrigin; realms }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `timeOrigin` | yes | `number` |
| `realms` | yes | `readonly LoadTimelineRealmSnapshot[]` |

### LoadWork

- **Kind**: `interface`
- **Signature**: `interface LoadWork { done?; total?; bytes?; totalBytes?; item? }`
- **Summary**: Increments reported by one producer.

| Member | Required | Type |
|---|---|---|
| `done` | no | `number` |
| `total` | no | `number` |
| `bytes` | no | `number` |
| `totalBytes` | no | `number` |
| `item` | no | `string` |

### markLoadTimeline

- **Kind**: `function`
- **Signature**: `(name: string, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => void`
- **Summary**: Record an App- or Engine-defined instant such as `home-ready` or `map-ready`.

### Plugin

- **Kind**: `value`
- **Signature**: `any`

### POINT_SHADOW_PLUGIN_ID

- **Kind**: `const`
- **Signature**: `"forgeax::point-shadow"`
- **Summary**: Stable capability name used by a recipe to discover point-shadow support.

### PointShadowCapability

- **Kind**: `interface`
- **Signature**: `interface PointShadowCapability { inspect; admit }`
- **Summary**: Runtime capability exposed by {@link pointShadowPlugin}.

| Member | Required | Type |
|---|---|---|
| `inspect` | yes | `() => PointShadowInspection` |
| `admit` | yes | `(requested: number) => Result<number, PointShadowRecipeError>` |

### PointShadowCapabilityRequirement

- **Kind**: `type`
- **Signature**: `type PointShadowCapabilityRequirement = 'storageBuffer' | 'pointShadowShader'`
- **Summary**: Renderer facts a point-shadow recipe needs: the storage-buffer device lane and a Standard shader build that samples the cube atlas.

### pointShadowPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Install the minimal point-shadow recipe in an App/Worker Cordis realm.

### PointShadowRecipeError

- **Kind**: `class`
- **Signature**: `class PointShadowRecipeError`
- **Summary**: Structured preflight error returned by the point-shadow recipe capability.

### PointShadowRecipeErrorCode

- **Kind**: `type`
- **Signature**: `type PointShadowRecipeErrorCode = | 'point-shadow-capability-missing' | 'point-shadow-budget-exceeded' | 'point-shadow-invalid-request'`

### PointShadowRecipeErrorDetail

- **Kind**: `interface`
- **Signature**: `interface PointShadowRecipeErrorDetail { requested; capacity; capability? }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `number` |
| `capacity` | yes | `number` |
| `capability` | no | `PointShadowCapabilityRequirement` |

### PreparedExecutionBootstrap

- **Kind**: `interface`
- **Signature**: `interface PreparedExecutionBootstrap { pluginPrograms?; runtimePacks?; root?; features?; ssrIdentity?; configureRenderer?; plugins?; water? }`
- **Summary**: Realm-local engine assembly returned by an execution bootstrap module.

| Member | Required | Type |
|---|---|---|
| `pluginPrograms` | no | `PluginPrograms` |
| `runtimePacks` | no | `RuntimePackOptions` |
| `root` | no | `{ readonly guid: string }` |
| `features` | no | `readonly RenderFeature<unknown>[]` |
| `ssrIdentity` | no | `SsrAdmissionIdentity` |
| `configureRenderer` | no | `(renderer: Renderer) => void \| Promise<void>` |
| `plugins` | no | `readonly Plugin[]` |
| `water` | no | `AppWater` |

### prepareEngineStartup

- **Kind**: `function`
- **Signature**: `(definition: EngineConfigurationDefinition, host: EngineConfigurationHost) => Promise<Result<EngineStartupPlan, EngineConfigurationError>>`
- **Summary**: Read Host facts and preferences before any owned engine service is constructed.

### probeExecutionCapabilities

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, timeoutMs?: number | null, webGpuStub?: boolean, embeddedWorkerScripts?: boolean) => Promise<ExecutionCapabilities>`

### projectEngineStartup

- **Kind**: `function`
- **Signature**: `(plan: EngineStartupPlan, options?: CreateAppOptions) => CreateAppOptions & { readonly startup: EngineStartupPlan; readonly sceneMaxRenderShortSide?: number; }`
- **Summary**: One materialization of owned domain parameters, also used by native generated hosts.

### QUALITY_GROUPS

- **Kind**: `const`
- **Signature**: `readonly ["resolution", "shadows", "ambientOcclusion", "reflections", "globalIllumination", "volumetrics", "textures", "shading"]`

### QUALITY_LEVELS

- **Kind**: `const`
- **Signature**: `readonly ["low", "medium", "high"]`

### QualityConstraint

- **Kind**: `interface`
- **Signature**: `interface QualityConstraint { group; requested; effective; profile }`

| Member | Required | Type |
|---|---|---|
| `group` | yes | `G` |
| `requested` | yes | `QualityGroupLevel<G>` |
| `effective` | yes | `QualityGroupLevel<G>` |
| `profile` | yes | `string` |

### QualityGroup

- **Kind**: `type`
- **Signature**: `type QualityGroup = (typeof QUALITY_GROUPS)[number]`

### QualityGroups

- **Kind**: `type`
- **Signature**: `type QualityGroups = { readonly [G in QualityGroup]: QualityGroupLevel<G>; }`

### QualityLevel

- **Kind**: `type`
- **Signature**: `type QualityLevel = (typeof QUALITY_LEVELS)[number]`

### qualityPreset

- **Kind**: `function`
- **Signature**: `(level: QualityLevel) => QualityGroups`

### QualitySelection

- **Kind**: `type`
- **Signature**: `type QualitySelection = { readonly base: | { readonly kind: 'device-default' } | { readonly kind: 'preset'; readonly preset: QualityLevel }; readonly groups?: Partial<QualityGroups>; }`

### readLoadProgress

- **Kind**: `function`
- **Signature**: `() => LoadProgressSnapshot | undefined`
- **Summary**: Current page snapshot of the active or last session, or `undefined` before any session.

### RendererInspectionFailureReason

- **Kind**: `type`
- **Signature**: `type RendererInspectionFailureReason = | 'unavailable' | 'not-ready' | 'stale-session' | 'cancelled' | 'request-limit' | 'session-ended' | 'disposed' | 'timeout' | 'transport' | 'inspection' | 'inval…`

### rendererPlugin

- **Kind**: `function`
- **Signature**: `(renderer: Renderer) => Plugin`
- **Summary**: Provide the renderer without transferring its host-owned lifetime.

### RenderFeatureHost

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureHost { installFeature }`

| Member | Required | Type |
|---|---|---|
| `installFeature` | yes | `(feature: RenderFeature<unknown>) => Promise<RenderResult<RenderFeatureLease, RenderError>>` |

### renderFeaturePlugin

- **Kind**: `function`
- **Signature**: `(feature: RenderFeature<unknown>) => Plugin`
- **Summary**: Install a producer feature under the same Cordis Fiber that owns the caller.

### renderStartupCover

- **Kind**: `function`
- **Signature**: `(title: string, labels?: LoadProgressLabels, status?: string) => string`
- **Summary**: Render the cover without owning a host, session, or input gate.

### replayToolPreviewCapture

- **Kind**: `function`
- **Signature**: `(capture: ToolPreviewCaptureResult) => Promise<Result<ToolPreviewRunResult, ToolPreviewHostError>>`

### resetBrowserFrameProgress

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement) => void`

### resolveEngineStartup

- **Kind**: `function`
- **Signature**: `(input: unknown, facts: HostDeviceFacts, saved?: QualitySelection, revision?: number) => Result<EngineStartupPlan, EngineConfigurationError>`
- **Summary**: Pure device/quality composition; no native object, environment read or global state.

### resolveLoadProgressLabels

- **Kind**: `function`
- **Signature**: `(input?: LoadProgressLabelInput) => LoadProgressLabels & { readonly host: HostPageLabels; }`
- **Summary**: English defaults overlaid with App-supplied labels.

### RhiCapture

- **Kind**: `interface`
- **Signature**: `interface RhiCapture { captureFrame; upload }`

| Member | Required | Type |
|---|---|---|
| `captureFrame` | yes | `(options?: CaptureFrameOptions) => Promise<Result<RhiTapeArtifactRef, RhiDebugError>>` |
| `upload` | yes | `(artifact: RhiTapeArtifactRef, options?: BrowserCaptureOptions) => Promise<Result<BrowserArtifactRef, BrowserCaptureError>>` |

### RhiTapeArtifactRef

- **Kind**: `interface`
- **Signature**: `interface RhiTapeArtifactRef { kind; submittedFrame }`
- **Summary**: A captured `.rhitape`: streamable chunks, lazy `digest` and `bytes`.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'rhi-tape'` |
| `submittedFrame` | yes | `\| { readonly status: 'complete'; readonly receipt: FrameReceipt; readonly captureGeneration: number…` |

### RuntimePackAssembly

- **Kind**: `interface`
- **Signature**: `interface RuntimePackAssembly { producer; catalog; fetcher }`
- **Summary**: A producer and its read-only merged Catalog share the existing realm lifetime.

| Member | Required | Type |
|---|---|---|
| `producer` | yes | `RuntimePackProducer` |
| `catalog` | yes | `CatalogSource` |
| `fetcher` | yes | `PackageFetcher` |

### RuntimePackOptions

- **Kind**: `type`
- **Signature**: `type RuntimePackOptions = Omit< RuntimePackProducerOptions, 'validate' | 'onCommit' | 'target' > & { readonly authored?: readonly AuthoredRuntimePack[]; }`

### SceneAdmission

- **Kind**: `type`
- **Signature**: `type SceneAdmission = 'scene' | 'ui-only'`
- **Summary**: Whether the current frame admits the App's source scene or only its screen UI.

### selectExecutionWorkers

- **Kind**: `function`
- **Signature**: `(input: ExecutionSelectionInput) => Result<ExecutionSelection, AppErrorType>`

### STARTUP_COVER_STYLES

- **Kind**: `const`
- **Signature**: `"\n #forgeax-loading{position:absolute;inset:0;z-index:2147483646;display:grid;place-items:center;overflow:auto;padding:24px;box-sizing:border-box;background:#07090d;color:#e6e6e6;font:15px/1.6 syste…`
- **Summary**: Default Engine startup presentation shared by browser and native hosts.

### StreamingAnchor

- **Kind**: `component`
- **Signature**: `Component<"StreamingAnchor", {}>`
- **Summary**: Marks an entity whose world position drives streaming, such as the camera or a character.

### subscribeBrowserFrameSubmitted

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, listener: (event: BrowserFrameSubmitted) => void) => () => void`
- **Summary**: Subscribe to immutable submitted-frame facts on a browser canvas.

### subscribeLoadProgress

- **Kind**: `function`
- **Signature**: `(listener: (snapshot: LoadProgressSnapshot) => void) => () => void`
- **Summary**: Observe the active session; called at most every 100 ms and once at its end.

### ToolPreviewAction

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewAction { frame; name; value? }`

| Member | Required | Type |
|---|---|---|
| `frame` | yes | `number` |
| `name` | yes | `string` |
| `value` | no | `JsonValue` |

### ToolPreviewCameraFrame

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewCameraFrame { center; radius; distance; near; far }`

| Member | Required | Type |
|---|---|---|
| `center` | yes | `readonly [number, number, number]` |
| `radius` | yes | `number` |
| `distance` | yes | `number` |
| `near` | yes | `number` |
| `far` | yes | `number` |

### ToolPreviewCaptureResult

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewCaptureResult { recipe; snapshot; trace; captureId; actionTrace; tape; profile; capturePng, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `recipe` | yes | `ToolPreviewRecipe` |
| `snapshot` | yes | `SnapshotRef` |
| `trace` | yes | `ToolPreviewTrace` |
| `captureId` | yes | `string` |
| `actionTrace` | yes | `readonly ToolPreviewAction[]` |
| `tape` | yes | `{ readonly runId: string; readonly jsonUri: string; readonly blobUri: string; readonly byteLength: …` |
| `profile` | yes | `{ readonly captureId: string; readonly uri: string }` |
| `capturePng` | yes | `{ readonly uri: string; readonly width: number; readonly height: number }` |
| `executeDurationMs` | yes | `number` |
| `captureDurationMs` | yes | `number` |
| `browserJsHeapBytes` | no | `number` |
| `appErrors` | yes | `readonly unknown[]` |
| `resource` | no | `ToolPreviewResourceFacts` |

### ToolPreviewHost

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewHost { app; recipe; trace; capture; run; dispose }`

| Member | Required | Type |
|---|---|---|
| `app` | yes | `App` |
| `recipe` | yes | `ToolPreviewRecipe` |
| `trace` | yes | `ToolPreviewTrace` |
| `capture` | yes | `() => Promise<Result<ToolPreviewCaptureResult, ToolPreviewHostErr…` |
| `run` | yes | `() => Promise<Result<ToolPreviewRunResult, ToolPreviewHostError>>` |
| `dispose` | yes | `() => Promise<Result<void, ToolPreviewHostError>>` |

### ToolPreviewHostError

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewHostError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'tool-preview-capability-unavailable' \| 'tool-preview-bootstrap-failed'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly phase: string; readonly cause?: unknown }` |

### ToolPreviewHostOptions

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewHostOptions { runId?; recipe; snapshot; canvas?; root?; app?; bundler?; resource?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `runId` | no | `string` |
| `recipe` | yes | `ToolPreviewRecipe` |
| `snapshot` | yes | `SnapshotRef` |
| `canvas` | no | `HTMLCanvasElement` |
| `root` | no | `Document \| HTMLElement` |
| `app` | no | `Omit<CreateAppOptions, 'rhi'>` |
| `bundler` | no | `BundlerOptions` |
| `resource` | no | `ToolPreviewResourceRequest` |
| `prepare` | no | `( app: App, ) => void \| ToolPreviewResourceFacts \| Promise<void \| ToolPreviewResourceFacts>` |
| `collectResourceFacts` | no | `( app: App, current: ToolPreviewResourceFacts \| undefined, ) => void \| ToolPreviewResourceFacts \| P…` |
| `onDispose` | no | `(app: App) => void \| Promise<void>` |
| `executeAction` | no | `(action: ToolPreviewAction, app: App) => boolean \| Promise<boolean>` |

### ToolPreviewPresentation

- **Kind**: `type`
- **Signature**: `type ToolPreviewPresentation = 'hidden' | 'visible'`

### ToolPreviewRecipe

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewRecipe { backend; presentation; viewport; actions; deltaSeconds; frames }`

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `'webgpu'` |
| `presentation` | yes | `ToolPreviewPresentation` |
| `viewport` | yes | `{ readonly width: number; readonly height: number }` |
| `actions` | yes | `readonly ToolPreviewAction[]` |
| `deltaSeconds` | yes | `number` |
| `frames` | yes | `number` |

### ToolPreviewRecipeOptions

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewRecipeOptions { backend? }`

| Member | Required | Type |
|---|---|---|
| `backend` | no | `string` |

### ToolPreviewResourceFacts

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewResourceFacts { asset; digest?; ownerFacts?; observation? }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `unknown` |
| `digest` | no | `string` |
| `ownerFacts` | no | `Readonly<Record<string, string \| number \| boolean>>` |
| `observation` | no | `Readonly<Record<string, string \| number \| boolean \| readonly number[]>>` |

### ToolPreviewResourceKind

- **Kind**: `type`
- **Signature**: `type ToolPreviewResourceKind = 'material' | 'mesh' | 'texture' | 'vfx'`

### ToolPreviewResourceRequest

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewResourceRequest { kind; guid; size? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `ToolPreviewResourceKind` |
| `guid` | yes | `string` |
| `size` | no | `number` |

### ToolPreviewRunResult

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewRunResult { drawCalls; committedDrawIndex; nonBlackPixels; png; manifest; artifacts; operationTiming }`

| Member | Required | Type |
|---|---|---|
| `drawCalls` | yes | `number` |
| `committedDrawIndex` | yes | `number` |
| `nonBlackPixels` | yes | `number` |
| `png` | yes | `ToolPreviewCaptureResult['capturePng']` |
| `manifest` | yes | `PreviewArtifactManifest` |
| `artifacts` | yes | `readonly ArtifactRef[]` |
| `operationTiming` | yes | `ToolTiming` |

### toolPreviewSubjectDrawn

- **Kind**: `function`
- **Signature**: `(kind: ToolPreviewResourceKind, drawCalls: number) => boolean`
- **Summary**: Apply the shared preview draw policy to tape and native evidence.

### ToolPreviewTrace

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewTrace { events; presentation }`

| Member | Required | Type |
|---|---|---|
| `events` | yes | `readonly ToolPreviewTraceEvent[]` |
| `presentation` | yes | `ToolPreviewPresentation` |

### ToolPreviewTraceEvent

- **Kind**: `type`
- **Signature**: `type ToolPreviewTraceEvent = | 'canvas-created' | 'rhi-debug-armed' | 'renderer-created' | 'world-updated' | 'draw-submitted' | 'validation-complete'`

### WebGpuStubProfile

- **Kind**: `interface`
- **Signature**: `interface WebGpuStubProfile { name; preferredCanvasFormat; wgslLanguageFeatures; features; limits; info }`
- **Summary**: Structured-cloneable adapter facts the stub reports.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `preferredCanvasFormat` | yes | `GPUTextureFormat` |
| `wgslLanguageFeatures` | yes | `readonly string[]` |
| `features` | yes | `readonly string[]` |
| `limits` | yes | `Readonly<Record<string, number>>` |
| `info` | yes | `{ readonly vendor: string; readonly architecture: string; readonly device: string; readonly descrip…` |

### withEngineSettings

- **Kind**: `function`
- **Signature**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **Summary**: Compose explicit Host overrides into project defaults before device resolution.

### WorldCellStatus

- **Kind**: `interface`
- **Signature**: `interface WorldCellStatus { id; layer; distance; goal; requested; busy; contentBytes; evicted, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `layer` | yes | `string` |
| `distance` | yes | `number` |
| `goal` | yes | `LevelTarget` |
| `requested` | yes | `LevelTarget` |
| `busy` | yes | `boolean` |
| `contentBytes` | yes | `number` |
| `evicted` | yes | `boolean` |
| `level` | no | `LevelStatus` |
| `failure` | no | `LevelError` |
| `attempts` | yes | `number` |
| `objects` | no | `{ readonly placed: boolean; readonly failure?: string }` |

### WorldObject

- **Kind**: `component`
- **Signature**: `Component<"WorldObject", { readonly id: "string"; }>`
- **Summary**: Identity of a world object.

### WorldObjectHost

- **Kind**: `interface`
- **Signature**: `interface WorldObjectHost { show; hide }`
- **Summary**: Places and removes the gameplay objects of cells.

| Member | Required | Type |
|---|---|---|
| `show` | yes | `(cell: WorldAssetCell) => void` |
| `hide` | yes | `(cell: WorldAssetCell) => void` |

### WorldObjectSnapshot

- **Kind**: `type`
- **Signature**: `type WorldObjectSnapshot = | { readonly id: string; readonly destroyed: true } | { readonly id: string; readonly source?: string; readonly home?: string; readonly at: readonly [number, number, number…`

### WorldObjectsStatus

- **Kind**: `interface`
- **Signature**: `interface WorldObjectsStatus { live; waiting; destroyed; failure? }`

| Member | Required | Type |
|---|---|---|
| `live` | yes | `number` |
| `waiting` | yes | `number` |
| `destroyed` | yes | `number` |
| `failure` | no | `string` |

### WorldRegion

- **Kind**: `type`
- **Signature**: `type WorldRegion = readonly [number, number, number, number]`
- **Summary**: Ground rectangle in meters: minimum x, minimum z, maximum x, maximum z.

### WorldStateSnapshot

- **Kind**: `interface`
- **Signature**: `interface WorldStateSnapshot { version; spawned; objects }`
- **Summary**: Every object that has left its authored state.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `spawned` | yes | `number` |
| `objects` | yes | `readonly WorldObjectSnapshot[]` |

### WorldStreaming

- **Kind**: `interface`
- **Signature**: `interface WorldStreaming { update; inspect; cell; close }`

| Member | Required | Type |
|---|---|---|
| `update` | yes | `(anchors: ArrayLike<number>) => void` |
| `inspect` | yes | `() => WorldStreamingStatus` |
| `cell` | yes | `(id: string) => WorldCellStatus \| undefined` |
| `close` | yes | `() => Promise<void>` |

### WorldStreamingError

- **Kind**: `class`
- **Signature**: `class WorldStreamingError`

### WorldStreamingErrorCode

- **Kind**: `type`
- **Signature**: `type WorldStreamingErrorCode = | 'world-streaming-invalid-world' | 'world-streaming-invalid-budget' | 'world-streaming-invalid-object'`

### WorldStreamingOptions

- **Kind**: `interface`
- **Signature**: `interface WorldStreamingOptions { levels; objects?; world; contentByteBudget?; maxPreparing?; maxActivationsPerUpdate?; releaseCache?; now? }`

| Member | Required | Type |
|---|---|---|
| `levels` | yes | `LevelService` |
| `objects` | no | `WorldObjectHost` |
| `world` | yes | `WorldAsset` |
| `contentByteBudget` | no | `number` |
| `maxPreparing` | no | `number` |
| `maxActivationsPerUpdate` | no | `number` |
| `releaseCache` | no | `boolean` |
| `now` | no | `() => number` |

### worldStreamingPlugin

- **Kind**: `function`
- **Signature**: `(options: WorldStreamingPluginOptions) => Plugin`
- **Summary**: Opens one cooked world in the World realm and streams its cells around every `StreamingAnchor`.

### WorldStreamingPluginOptions

- **Kind**: `interface`
- **Signature**: `interface WorldStreamingPluginOptions { world }`

| Member | Required | Type |
|---|---|---|
| `world` | yes | `AssetGuid \| string` |

### WorldStreamingService

- **Kind**: `interface`
- **Signature**: `interface WorldStreamingService { ready; settle; adopt; snapshot; restore }`
- **Summary**: The open world: its cells, its objects, and the state a save keeps.

| Member | Required | Type |
|---|---|---|
| `ready` | yes | `(region: WorldRegion) => boolean` |
| `settle` | yes | `(region: WorldRegion) => Promise<boolean>` |
| `adopt` | yes | `(root: EntityHandle) => Result<string, WorldStreamingError>` |
| `snapshot` | yes | `() => WorldStateSnapshot` |
| `restore` | yes | `(snapshot: WorldStateSnapshot) => Result<void, WorldStreamingError>` |

### WorldStreamingSet

- **Kind**: `system`
- **Signature**: `SystemSet`
- **Summary**: Schedule-local set that owns the streaming update; order gameplay sets against it.

### WorldStreamingStatus

- **Kind**: `interface`
- **Signature**: `interface WorldStreamingStatus { manifest?; cells; live; active; prepared; preparing; failed; exchanges, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `manifest` | no | `{ readonly attempts: number; readonly failure?: string }` |
| `cells` | yes | `number` |
| `live` | yes | `number` |
| `active` | yes | `number` |
| `prepared` | yes | `number` |
| `preparing` | yes | `number` |
| `failed` | yes | `number` |
| `exchanges` | yes | `number` |
| `exchangeRefusals` | yes | `number` |
| `exchangeFailure` | no | `string` |
| `evictions` | yes | `number` |
| `objects` | no | `WorldObjectsStatus` |
| `budget` | no | `{ readonly limit: number; readonly contentBytes: number; readonly overBudget: boolean; }` |
