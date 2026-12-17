# @forgeax/engine/app

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 340 个导出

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

### AppDetailCanvasDetached

- **类型**: `interface`
- **签名**: `interface AppDetailCanvasDetached { canvasId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `canvasId` | 否 | `string \| undefined` |

### AppDetailEmpty

- **类型**: `type`
- **签名**: `type AppDetailEmpty = Readonly<Record<string, never>>`

### AppDetailExecutionBootstrapFailed

- **类型**: `interface`
- **签名**: `interface AppDetailExecutionBootstrapFailed { phase; moduleUrl; realmBoundOption?; cause }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `'import' \| 'export' \| 'prepare' \| 'bootstrap' \| 'data'` |
| `moduleUrl` | 是 | `string` |
| `realmBoundOption` | 否 | `string` |
| `cause` | 是 | `unknown` |

### AppDetailExecutionDeadlineExceeded

- **类型**: `interface`
- **签名**: `interface AppDetailExecutionDeadlineExceeded { phase; timeoutMs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `'startup' \| 'handshake' \| 'frame' \| 'dispose'` |
| `timeoutMs` | 是 | `number` |

### AppDetailExecutionKernelFailed

- **类型**: `interface`
- **签名**: `interface AppDetailExecutionKernelFailed { kernelName; worldIdentity; cause }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernelName` | 是 | `string` |
| `worldIdentity` | 是 | `string` |
| `cause` | 是 | `unknown` |

### AppDetailExecutionRebuildFailed

- **类型**: `interface`
- **签名**: `interface AppDetailExecutionRebuildFailed { worldIdentity; cause }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `string \| null` |
| `cause` | 是 | `unknown` |

### AppDetailExecutionWorkerUnavailable

- **类型**: `interface`
- **签名**: `interface AppDetailExecutionWorkerUnavailable { worker; reason; missingCapabilities }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worker` | 是 | `ExecutionWorker` |
| `reason` | 是 | `'engine-disabled' \| 'capability-unavailable'` |
| `missingCapabilities` | 是 | `readonly ExecutionCapabilityName[]` |

### AppDetailPluginActivationFailed

- **类型**: `interface`
- **签名**: `interface AppDetailPluginActivationFailed { cause }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cause` | 是 | `unknown` |

### AppDetailRendererInspectionUnavailable

- **类型**: `interface`
- **签名**: `interface AppDetailRendererInspectionUnavailable { reason; cause? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `RendererInspectionFailureReason` |
| `cause` | 否 | `unknown` |

### AppDetailSystemUpdateFailed

- **类型**: `interface`
- **签名**: `interface AppDetailSystemUpdateFailed { cause; systemName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cause` | 是 | `unknown` |
| `systemName` | 否 | `string \| undefined` |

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
- **签名**: `interface BrowserFrameSubmitted { presentation?; editorAssistance?; frameId; deviceGeneration; renderDrawIntervalMs?; renderDrawCpuMs?; renderAwaitMs?; renderQueuedMs?, … (+9) }`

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
| `renderPipelineCreations` | 否 | `number` |
| `renderStallReason` | 否 | `'render-cpu' \| 'credit' \| 'simulation' \| 'publication' \| 'queue'` |
| `rhiCommands` | 否 | `RhiCommandCounts` |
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

### captureEngineWorkspaceAssetBinding

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, handle: AssetHandle) => EngineWorkspaceAssetBinding`
- **说明**: Runtime content and its adopted provenance come from the same asset owner.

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

### createAppObservation

- **类型**: `function`
- **签名**: `(world: World, renderer: { bounds(world: World, entity: number): RenderSceneBounds | undefined | Promise<RenderSceneBounds | undefined>; }, execution: { readonly report: () => unknown; readonly obser…`

### CreateAppOptions

- **类型**: `interface`
- **签名**: `interface CreateAppOptions { configuration?; platform?; canvasPixelRatio?; execution?; gpuStub?; assets?; assetCatalog?; assetDecoders?, … (+34) }`
- **说明**: Options for createApp(canvas, opts?, bundler?) from

### createAssetRuntimeAssembly

- **类型**: `function`
- **签名**: `(rendererAssets: AssetRegistry | undefined, options?: AssetRuntimeAssemblyOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **说明**: Resolve the one Registry for an App.

### createBrowserGameSaves

- **类型**: `function`
- **签名**: `(readFactory: () => IDBFactory | undefined, projectId: string) => GameSaves`
- **说明**: Browser pages and Engine Workers share the same project slots on the current origin.

### createDefaultAssetCatalogSource

- **类型**: `function`
- **签名**: `(runtimeBinding?: RuntimeAssetBinding, packIndexUrl?: string) => CatalogSource`
- **说明**: Build the default catalog projection explicitly.

### createEngineConfigurationControl

- **类型**: `function`
- **签名**: `(definition: EngineConfigurationDefinition, startup: EngineStartupPlan, target: { apply(plan: EngineStartupPlan): Promise<Result<void, EngineConfigurationError>>; readonly store?: EngineConfiguration…`
- **说明**: Serial requests do not publish a revision until its real owner accepts the entire hot slice.

### createEngineConfigurationStore

- **类型**: `function`
- **签名**: `(storage: { read(): string | null | undefined | Promise<string | null | undefined>; write(bytes: string): void | Promise<void>; }) => EngineConfigurationStore`
- **说明**: Host storage owns bytes; only versioned user intent survives between App instances.

### createEngineWorkspaceAppPreview

- **类型**: `function`
- **签名**: `(input: EngineWorkspaceAppTargetOptions & { readonly assets: AssetRegistry; readonly asset: EngineWorkspaceAsset; readonly project?: EngineWorkspaceProject; readonly openScenePreview?: OpenWorkspaceS…`

### createEngineWorkspaceAppTarget

- **类型**: `function`
- **签名**: `(input: EngineWorkspaceAppTargetOptions & { readonly initialCameraPivot?: readonly [number, number, number]; }) => EngineWorkspacePreview`
- **说明**: Camera transactions and tool access for an existing App; never instantiates a second scene.

### createEngineWorkspaceProvider

- **类型**: `function`
- **签名**: `(factory: EngineWorkspaceProjectSessionFactory) => EngineWorkspaceProvider`

### createEngineWorkspaceRuntime

- **类型**: `function`
- **签名**: `(provider: EngineWorkspaceProvider) => EngineWorkspaceRuntime`
- **说明**: Build the Engine-owned project/asset/preview lifecycle used by external host clients.

### createEngineWorkspaceTools

- **类型**: `function`
- **签名**: `(runtime: EngineWorkspaceRuntime, changed?: () => void) => readonly ToolContribution[]`
- **说明**: CLI and browser adapters register these same Engine handlers.

### createExecutionFrameInspection

- **类型**: `function`
- **签名**: `() => ExecutionFrameInspection`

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

### createKernelApp

- **类型**: `function`
- **签名**: `(options: CreateKernelAppOptions) => Promise<Result<KernelApp, Error>>`
- **说明**: Assembles a unified RenderKernel-backed `@forgeax/engine-app` host (ECS `World` + Cordis realm + `DebugDrawSource` + `KernelRenderHost`) without touching legacy `packages/render/src/world/*`.

### CreateKernelAppOptions

- **类型**: `interface`
- **签名**: `interface CreateKernelAppOptions { host; ownsHost?; world?; width?; height?; enableDebugDraw?; plugins? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `host` | 是 | `KernelRenderHost` |
| `ownsHost` | 否 | `boolean \| undefined` |
| `world` | 否 | `World \| undefined` |
| `width` | 否 | `number \| undefined` |
| `height` | 否 | `number \| undefined` |
| `enableDebugDraw` | 否 | `boolean \| undefined` |
| `plugins` | 否 | `readonly Plugin[] \| undefined` |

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

### createRhiInstrumentation

- **类型**: `function`
- **签名**: `(attachment: RecorderAttachment) => RhiBackendInstrumentation`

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

### createWorkspaceMaterialPreview

- **类型**: `function`
- **签名**: `(app: App, entity: EntityHandle) => Promise<{ material: any; close(): Promise<void>; }>`

### createWorkspaceMeshDisplay

- **类型**: `function`
- **签名**: `(app: App, mesh: MeshAsset, entity: EntityHandle) => Promise<{ display: any; close(): Promise<void>; }>`

### createWorldStreaming

- **类型**: `function`
- **签名**: `(levels: LevelService, options: WorldStreamingOptions) => Result<WorldStreaming, WorldStreamingError>`

### DEFAULT_ASSET_CATALOG_URL

- **类型**: `const`
- **签名**: `"/pack-index.json"`

### DEFAULT_LOAD_PROGRESS_LABELS

- **类型**: `const`
- **签名**: `LoadProgressLabels & { readonly host: HostPageLabels; }`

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

### ENGINE_WORKSPACE_API_VERSION

- **类型**: `const`
- **签名**: `"forgeax.engine.workspace/2"`

### ENGINE_WORKSPACE_COMMAND_TOPIC

- **类型**: `const`
- **签名**: `"engine.workspace.command"`
- **说明**: Host transport topic used to dispatch commands into the browser realm.

### ENGINE_WORKSPACE_PLUGIN_ID

- **类型**: `const`
- **签名**: `"forgeax:engine-workspace"`
- **说明**: Engine-owned workspace plugin identity.

### ENGINE_WORKSPACE_PREVIEWABLE_KINDS

- **类型**: `const`
- **签名**: `readonly ["scene", "material", "mesh", "texture", "texture-generator", "gpu-texture", "equirect", "vfx"]`
- **说明**: Built-in Engine type-preview owners available to the DevKit workspace.

### ENGINE_WORKSPACE_STATE_TOPIC

- **类型**: `const`
- **签名**: `"engine.workspace.state"`

### ENGINE_WORKSPACE_TOOL_SOURCE

- **类型**: `const`
- **签名**: `"engine-workspace"`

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

### EngineWorkspaceAppTargetOptions

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAppTargetOptions { resize?; app; tools?; target; presentation?; capture?; close?; applyInput? }`
- **说明**: Create a preview backed by a real App/World/AssetRegistry.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resize` | 否 | `( input: Parameters<NonNullable<EngineWorkspacePreview['resize']>>[0], ) => Promise<void> \| void` |
| `app` | 是 | `App` |
| `tools` | 否 | `EngineWorkspaceTargetTools` |
| `target` | 是 | `EngineWorkspaceTarget` |
| `presentation` | 否 | `EngineWorkspacePresentation` |
| `capture` | 否 | `EngineWorkspacePreview['capture']` |
| `close` | 否 | `EngineWorkspacePreview['close']` |
| `applyInput` | 否 | `( input: EngineWorkspaceCameraInput & { readonly world: World; readonly app: App }, ) => Promise<un…` |

### EngineWorkspaceAsset

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAsset { guid; kind; name?; sourceKey?; packageId?; lifecycle?; path?; label?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `kind` | 是 | `string` |
| `name` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `packageId` | 否 | `string` |
| `lifecycle` | 否 | `CatalogEntry['lifecycle']` |
| `path` | 否 | `string` |
| `label` | 否 | `string` |
| `revision` | 否 | `string` |
| `previewable` | 否 | `boolean` |

### EngineWorkspaceAssetBinding

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAssetBinding { publication?; meta? }`
- **说明**: Facts captured by the consumer when it binds a payload, not a live Catalog query.

| 成员 | 必填 | 类型 |
|---|---|---|
| `publication` | 否 | `CatalogEntry['publication']` |
| `meta` | 否 | `EngineWorkspaceAssetFacts` |

### EngineWorkspaceAssetFacts

- **类型**: `type`
- **签名**: `type EngineWorkspaceAssetFacts = | (Readonly<Record<string, unknown>> & { readonly kind: 'texture-generator'; readonly outputs: Extract<Asset, { kind: 'texture-generator' }>['outputs']; readonly valu…`

### EngineWorkspaceAssetInput

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAssetInput { project; handle?; guid; signal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `project` | 是 | `EngineWorkspaceProject` |
| `handle` | 否 | `unknown` |
| `guid` | 是 | `string` |
| `signal` | 否 | `AbortSignal` |

### EngineWorkspaceAssetReference

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAssetReference { key; component; field; index?; slotName?; origin; status; guid?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `component` | 是 | `string` |
| `field` | 是 | `string` |
| `index` | 否 | `number` |
| `slotName` | 否 | `string` |
| `origin` | 是 | `'component' \| 'mesh-default' \| 'engine-default'` |
| `status` | 是 | `'resolved' \| 'unbound' \| 'builtin' \| 'unregistered' \| 'stale'` |
| `guid` | 否 | `string` |
| `kind` | 否 | `string` |
| `handle` | 否 | `number` |

### EngineWorkspaceAssetReferences

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAssetReferences { references; truncated }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `references` | 是 | `readonly EngineWorkspaceAssetReference[]` |
| `truncated` | 是 | `boolean` |

### EngineWorkspaceAssistanceIntent

- **类型**: `type`
- **签名**: `type EngineWorkspaceAssistanceIntent = | { readonly kind: 'get' } | { readonly kind: 'configure'; readonly options: Partial<Omit<EditorAssistanceOptions, 'camera'>>; }`
- **说明**: View controls derived presentation only; authored World values remain read-only.

### EngineWorkspaceAssistanceRequest

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAssistanceRequest { intent; connectionId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `intent` | 是 | `EngineWorkspaceAssistanceIntent` |
| `connectionId` | 否 | `string` |

### EngineWorkspaceAssistanceSnapshot

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceAssistanceSnapshot { options }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `options` | 是 | `Partial<EditorAssistanceOptions> & { readonly enabled: boolean }` |

### EngineWorkspaceBrowserOptions

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceBrowserOptions { input?; gameReads?; app; surface?; initialAsset?; createPreviewApp?; canvas; project, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `input` | 否 | `CanvasInputBoundary` |
| `gameReads` | 否 | `() => Iterable<GameReadDef>` |
| `app` | 是 | `App` |
| `surface` | 否 | `HTMLElement` |
| `initialAsset` | 否 | `EngineWorkspaceAsset` |
| `createPreviewApp` | 否 | `(input: { context: Context; canvas: HTMLCanvasElement; asset: EngineWorkspaceAsset; targetId: strin…` |
| `canvas` | 是 | `HTMLCanvasElement` |
| `project` | 是 | `EngineWorkspaceProject` |
| `target` | 是 | `EngineWorkspaceTarget` |
| `transport` | 是 | `{ request(service: string, payload: unknown): Promise<unknown>; subscribe(topic: string, listener: …` |
| `openResourcePreview` | 否 | `( input: Parameters< NonNullable<Parameters<typeof createEngineWorkspaceAppPreview>[0]['openResourc…` |
| `openScenePreview` | 否 | `OpenWorkspaceScenePreview` |

### engineWorkspaceBrowserPlugin

- **类型**: `const`
- **签名**: `Plugin.Object<EngineWorkspaceBrowserOptions>`
- **说明**: Native child Fibers publish tools before activating their command consumer.

### EngineWorkspaceCameraInput

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceCameraInput { targetId; interactionId?; operationId?; expectedVersion?; baseVersion?; camera?; input?; clientId?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetId` | 是 | `string` |
| `interactionId` | 否 | `string` |
| `operationId` | 否 | `string` |
| `expectedVersion` | 否 | `number` |
| `baseVersion` | 否 | `number` |
| `camera` | 否 | `unknown` |
| `input` | 否 | `unknown` |
| `clientId` | 否 | `string` |
| `connectionId` | 否 | `string` |
| `signal` | 否 | `AbortSignal` |

### EngineWorkspaceCameraResult

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceCameraResult { camera; version?; committed?; interaction? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `camera` | 是 | `unknown` |
| `version` | 否 | `number` |
| `committed` | 否 | `boolean` |
| `interaction` | 否 | `{ readonly interactionId: string; readonly clientId: string; readonly baseVersion: number; } \| null` |

### EngineWorkspaceEntityInspection

- **类型**: `type`
- **签名**: `type EngineWorkspaceEntityInspection = ReturnType<Inspection['inspect']> & { readonly source?: EngineWorkspaceEntitySource; readonly gameObservations?: readonly WorkspaceGameObservation[]; readonly r…`

### EngineWorkspaceError

- **类型**: `class`
- **签名**: `class EngineWorkspaceError`

### engineWorkspaceInputPlugin

- **类型**: `const`
- **签名**: `Plugin.Object<{ canvas: HTMLCanvasElement; }>`
- **说明**: Owns the one physical game input backend before App borrows its game view.

### EngineWorkspacePlay

- **类型**: `interface`
- **签名**: `interface EngineWorkspacePlay { target; phase; browserGeneration?; ready }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `Omit<EngineWorkspaceTarget, 'worldId'> & { readonly worldId?: string }` |
| `phase` | 是 | `'starting' \| 'running' \| 'failed'` |
| `browserGeneration` | 否 | `number \| undefined` |
| `ready` | 是 | `(signal?: AbortSignal) => Promise<void>` |

### engineWorkspacePlugin

- **类型**: `function`
- **签名**: `(runtime: EngineWorkspaceRuntime) => Plugin`
- **说明**: Public Cordis plugin seam.

### EngineWorkspacePresentation

- **类型**: `interface`
- **签名**: `interface EngineWorkspacePresentation { surfacePlacement?; resolveTarget?; createSurface?; attach?; detach? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfacePlacement` | 否 | `'owner' \| 'shell'` |
| `resolveTarget` | 否 | `(targetId: string) => EngineWorkspacePreview \| undefined` |
| `createSurface` | 否 | `(input: { readonly target: EngineWorkspaceTarget; readonly tabId?: string; readonly document?: unkn…` |
| `attach` | 否 | `(input: { readonly target: EngineWorkspaceTarget; readonly element: unknown; readonly tabId?: strin…` |
| `detach` | 否 | `(input: { readonly target: EngineWorkspaceTarget; readonly element: unknown; readonly tabId?: strin…` |

### EngineWorkspacePreview

- **类型**: `interface`
- **签名**: `interface EngineWorkspacePreview { lighting?; material?; writeAssetField?; prepareAssetContent?; commitAssetContent?; texture?; display?; resize?, … (+16) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lighting` | 否 | `ScenePreviewLightingControl` |
| `material` | 否 | `MaterialPreviewControl` |
| `writeAssetField` | 否 | `(input: WorkspaceAssetFieldWrite) => Promise<void>` |
| `prepareAssetContent` | 否 | `( content: RuntimePackContent, signal?: AbortSignal, ) => Promise<number>` |
| `commitAssetContent` | 否 | `( preparation: number, fields: readonly WorkspaceAssetFieldWrite[], ) => Promise<void>` |
| `texture` | 否 | `TextureViewControl` |
| `display` | 否 | `{ get(options?: { readonly signal?: AbortSignal; readonly uvChannel?: number; }): EngineWorkspacePr…` |
| `resize` | 否 | `(input: { readonly targetId: string; readonly width: number; readonly height: number; readonly sign…` |
| `setControl` | 否 | `( input: EngineWorkspaceCameraInput & { mode: 'player' \| 'observer' }, ) => unknown \| Promise<unkno…` |
| `tools` | 否 | `EngineWorkspaceTargetTools` |
| `target` | 是 | `EngineWorkspaceTarget` |
| `asset` | 否 | `EngineWorkspaceAsset` |
| `assetBinding` | 否 | `EngineWorkspaceAssetBinding \| undefined` |
| `scene` | 否 | `SceneAsset \| undefined` |
| `presentation` | 否 | `EngineWorkspacePresentation` |
| `handle` | 否 | `unknown` |
| `getCamera` | 是 | `(input: { readonly targetId: string; readonly signal?: AbortSignal; }) => Promise<EngineWorkspaceCa…` |
| `beginCameraInteraction` | 否 | `( input: EngineWorkspaceCameraInput, ) => Promise<unknown> \| unknown` |
| `updateCameraDraft` | 否 | `(input: EngineWorkspaceCameraInput) => Promise<unknown> \| unknown` |
| `commitCamera` | 否 | `(input: EngineWorkspaceCameraInput) => Promise<unknown> \| unknown` |
| `abortCameraInteraction` | 否 | `( input: EngineWorkspaceCameraInput & { readonly reason?: string }, ) => Promise<unknown> \| unknown` |
| `revokeConnection` | 否 | `(input: { readonly targetId: string; readonly connectionId: string; }) => Promise<unknown> \| unknown` |
| `capture` | 否 | `(input: { readonly targetId: string; readonly signal?: AbortSignal; readonly width?: number; readon…` |
| `close` | 否 | `(input?: { readonly targetId?: string }) => Promise<void> \| void` |

### EngineWorkspacePreviewDisplay

- **类型**: `interface`
- **签名**: `interface EngineWorkspacePreviewDisplay { mode; collision; bounds; overlays; uv?; capabilities }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `'material' \| 'wireframe'` |
| `collision` | 是 | `boolean` |
| `bounds` | 是 | `boolean` |
| `overlays` | 是 | `readonly string[]` |
| `uv` | 否 | `{ readonly channels: readonly number[]; readonly layout?: { readonly channel: number; readonly lod:…` |
| `capabilities` | 是 | `{ readonly wireframe: boolean; readonly collision: boolean; readonly bounds: boolean; }` |

### EngineWorkspacePreviewDisplayOptions

- **类型**: `interface`
- **签名**: `interface EngineWorkspacePreviewDisplayOptions { mode?; collision?; bounds?; overlays? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 否 | `'material' \| 'wireframe'` |
| `collision` | 否 | `boolean` |
| `bounds` | 否 | `boolean` |
| `overlays` | 否 | `Readonly<Record<string, EngineWorkspacePreviewOverlay \| null>>` |

### EngineWorkspacePreviewOverlay

- **类型**: `interface`
- **签名**: `interface EngineWorkspacePreviewOverlay { topology; positions; colors? }`
- **说明**: Caller-provided overlay geometry in JSON transport form: a vertex-colored triangle list or a line list in the subject's local space (for example the output of the `model.overlay` tool).

| 成员 | 必填 | 类型 |
|---|---|---|
| `topology` | 是 | `'triangle-list' \| 'line-list'` |
| `positions` | 是 | `readonly number[]` |
| `colors` | 否 | `readonly number[]` |

### EngineWorkspaceProject

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceProject { id; root; assetRoots?; name?; revision? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `root` | 是 | `string` |
| `assetRoots` | 否 | `readonly string[]` |
| `name` | 否 | `string` |
| `revision` | 否 | `string` |

### EngineWorkspaceProjectDocument

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceProjectDocument { sessionId; targetId; url; browserGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sessionId` | 是 | `string` |
| `targetId` | 是 | `string` |
| `url` | 是 | `string` |
| `browserGeneration` | 是 | `number` |

### EngineWorkspaceProjectExpectation

- **类型**: `type`
- **签名**: `type EngineWorkspaceProjectExpectation = | { readonly kind: 'empty' } | { readonly kind: 'session'; readonly sessionId: string; readonly generation: number; readonly recovery?: 'lost'; }`

### EngineWorkspaceProjectFailure

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceProjectFailure { code; expected; hint; detail?; detailOmitted? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `Readonly<Record<string, unknown>>` |
| `detailOmitted` | 否 | `{ readonly reason: 'not-a-record' \| 'non-json-value'; readonly summary: string; }` |

### EngineWorkspaceProjectHandle

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceProjectHandle { project; status; subscribeStatus; handle? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `project` | 是 | `EngineWorkspaceProject` |
| `status` | 是 | `EngineWorkspaceProjectLifecycle` |
| `subscribeStatus` | 是 | `(listener: () => void) => () => void` |
| `handle` | 否 | `unknown` |

### EngineWorkspaceProjectLifecycle

- **类型**: `type`
- **签名**: `type EngineWorkspaceProjectLifecycle = WorkspaceProjectState<EngineWorkspaceTarget, unknown>`

### EngineWorkspaceProjectPreparation

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceProjectPreparation { generation; stage; operation?; startedAt; updatedAt; activeCount; active; recent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `stage` | 是 | `\| 'project' \| 'vite' \| 'shader' \| 'inventory' \| 'produce' \| 'publish' \| 'ready' \| 'failed' \| 'cance…` |
| `operation` | 否 | `\| 'project-config' \| 'source-inventory' \| 'plugin-programs' \| 'project-cookers' \| 'host-files' \| 'v…` |
| `startedAt` | 是 | `number` |
| `updatedAt` | 是 | `number` |
| `activeCount` | 是 | `number` |
| `active` | 是 | `readonly { readonly source: string; readonly phase: 'cache' \| 'cook' \| 'persist' \| 'import' \| 'shad…` |
| `recent` | 是 | `readonly { readonly source: string; readonly cacheHit: boolean }[]` |

### EngineWorkspaceProjectReference

- **类型**: `type`
- **签名**: `type EngineWorkspaceProjectReference = Pick< EngineWorkspaceProjectHandle, 'project' | 'handle' >`
- **说明**: Project/session identity passed to a domain operation; lifecycle stays with the owner.

### EngineWorkspaceProjectSession

- **类型**: `type`
- **签名**: `type EngineWorkspaceProjectSession = EngineWorkspaceProjectHandle & { readonly authorPack?: EngineWorkspaceProvider['authorPack']; readonly inspectAsset?: (input: { readonly guid: string; readonly si…`
- **说明**: The Engine Host's concrete project boundary.

### EngineWorkspaceProjectSessionFactory

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceProjectSessionFactory { openProjectSession }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `openProjectSession` | 是 | `(input: { readonly root: string; readonly generation: number; readonly signal?: AbortSignal; }) => …` |

### EngineWorkspaceProjectStatus

- **类型**: `type`
- **签名**: `type EngineWorkspaceProjectStatus = WorkspaceProjectState< EngineWorkspaceProjectTargetIdentity, EngineWorkspaceProjectFailure >`
- **说明**: Closed, serializable projection of an owner lifecycle snapshot.

### EngineWorkspaceProjectTargetIdentity

- **类型**: `type`
- **签名**: `type EngineWorkspaceProjectTargetIdentity = Omit<EngineWorkspaceTarget, 'surface'>`

### EngineWorkspaceProvider

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceProvider { authorPack?; runtimePack?; prepareRuntimePackProgram?; startPlay?; inspectAsset?; rebuildAssetSource?; openProject; closeProject, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `authorPack` | 否 | `( input: EngineWorkspaceProjectReference & { readonly request: PackDraftRequest; readonly previewTa…` |
| `runtimePack` | 否 | `(input: EngineWorkspaceRuntimePackInput) => Promise<unknown>` |
| `prepareRuntimePackProgram` | 否 | `( input: EngineWorkspaceProjectReference & { readonly source: PackProgramSource; readonly signal?: …` |
| `startPlay` | 否 | `( input: EngineWorkspaceProjectReference & { readonly signal?: AbortSignal }, ) => Promise<EngineWo…` |
| `inspectAsset` | 否 | `(input: EngineWorkspaceAssetInput) => unknown \| Promise<unknown>` |
| `rebuildAssetSource` | 否 | `( input: EngineWorkspaceAssetInput & { readonly mode: 'rebuild' \| 'cold-cook'; readonly requestId: …` |
| `openProject` | 是 | `(input: { readonly root: string; readonly generation: number; readonly signal?: AbortSignal; }) => …` |
| `closeProject` | 是 | `(input: { readonly project: EngineWorkspaceProject; readonly handle?: unknown; }) => Promise<void> …` |
| `listAssets` | 是 | `(input: { readonly project: EngineWorkspaceProject; readonly handle?: unknown; readonly signal?: Ab…` |
| `openPreview` | 是 | `(input: { readonly project: EngineWorkspaceProject; readonly projectHandle?: unknown; readonly asse…` |
| `dispose` | 否 | `() => Promise<void> \| void` |

### EngineWorkspaceResourcePreviewOwner

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceResourcePreviewOwner { lighting?; initialCameraPivot?; refreshContent?; material?; texture?; assetBinding?; display?; close? }`
- **说明**: Engine-owned resources used by a non-Scene workspace preview.

| 成员 | 必填 | 类型 |
|---|---|---|
| `lighting` | 否 | `ScenePreviewLightingControl` |
| `initialCameraPivot` | 否 | `readonly [number, number, number]` |
| `refreshContent` | 否 | `() => void` |
| `material` | 否 | `EngineWorkspacePreview['material']` |
| `texture` | 否 | `TextureViewControl` |
| `assetBinding` | 否 | `EngineWorkspaceAssetBinding` |
| `display` | 否 | `EngineWorkspacePreview['display']` |
| `close` | 否 | `() => Promise<void> \| void` |

### engineWorkspaceResultService

- **类型**: `function`
- **签名**: `(targetId: string) => string`
- **说明**: Host transport service used by the browser realm to return command results.

### EngineWorkspaceRuntime

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceRuntime { authorPack?; runtimePack?; prepareRuntimePackProgram?; apiVersion; project; projectStatus; subscribeProjectStatus; preview, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `authorPack` | 否 | `EngineWorkspaceProvider['authorPack']` |
| `runtimePack` | 否 | `EngineWorkspaceProvider['runtimePack']` |
| `prepareRuntimePackProgram` | 否 | `EngineWorkspaceProvider['prepareRuntimePackProgram']` |
| `apiVersion` | 是 | `typeof ENGINE_WORKSPACE_API_VERSION` |
| `project` | 是 | `EngineWorkspaceProjectHandle \| undefined` |
| `projectStatus` | 是 | `EngineWorkspaceProjectStatus \| undefined` |
| `subscribeProjectStatus` | 是 | `(listener: () => void) => () => void` |
| `preview` | 是 | `EngineWorkspacePreview \| undefined` |
| `previews` | 是 | `readonly EngineWorkspacePreview[]` |
| `play` | 否 | `EngineWorkspacePlay \| undefined` |
| `startPlay` | 否 | `EngineWorkspaceProvider['startPlay']` |
| `stopPlay` | 否 | `(play: EngineWorkspacePlay) => Promise<void>` |
| `inspectAsset` | 否 | `EngineWorkspaceProvider['inspectAsset']` |
| `rebuildAssetSource` | 否 | `EngineWorkspaceProvider['rebuildAssetSource']` |
| `openProject` | 是 | `(input: { readonly root: string; readonly expectedProject?: EngineWorkspaceProjectExpectation; read…` |
| `closeProject` | 是 | `EngineWorkspaceProvider['closeProject']` |
| `listAssets` | 是 | `EngineWorkspaceProvider['listAssets']` |
| `openPreview` | 是 | `EngineWorkspaceProvider['openPreview']` |
| `closePreview` | 是 | `(preview: EngineWorkspacePreview) => Promise<void>` |
| `dispose` | 是 | `() => Promise<void>` |

### EngineWorkspaceRuntimePackInput

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceRuntimePackInput { targetId; worldId; request; connectionId?; signal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetId` | 是 | `string` |
| `worldId` | 是 | `string` |
| `request` | 是 | `EngineWorkspaceRuntimePackRequest` |
| `connectionId` | 否 | `string` |
| `signal` | 否 | `AbortSignal` |

### EngineWorkspaceRuntimePackRequest

- **类型**: `type`
- **签名**: `type EngineWorkspaceRuntimePackRequest = | { readonly operation: 'inspect' | 'snapshot' | 'plugin-inspect' | 'release' } | { readonly operation: 'admit'; readonly content: RuntimePackContent } | { re…`
- **说明**: Serializable commands for the existing producer and native plugin lifecycle.

### EngineWorkspaceTarget

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceTarget { targetId; sessionId; worldId; generation?; headed; width; height; frameId?, … (+2) }`
- **说明**: A presentation target identifies a live Engine surface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetId` | 是 | `string` |
| `sessionId` | 是 | `string` |
| `worldId` | 是 | `string` |
| `generation` | 否 | `number` |
| `headed` | 是 | `boolean` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `frameId` | 否 | `number` |
| `url` | 否 | `string` |
| `surface` | 否 | `unknown` |

### EngineWorkspaceTargetTools

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceTargetTools { revokeConnection?; tree; inspect; focus; pick?; assistance?; highlight?; viewportOutput?, … (+1) }`
- **说明**: The same capability can be local or carried across a Host transport.

| 成员 | 必填 | 类型 |
|---|---|---|
| `revokeConnection` | 否 | `(connectionId: string) => void` |
| `tree` | 是 | `(input?: Parameters<Inspection['tree']>[0]) => ReturnType<Inspection['tree']> \| Promise<ReturnType<Inspect…` |
| `inspect` | 是 | `(input: Parameters<Inspection['inspect']>[0] & { readonly signal?: AbortSignal }) => EngineWorkspaceEntityInspection \| Promise<EngineWorkspaceEn…` |
| `focus` | 是 | `(input: { entityId: string }) => unknown \| Promise<unknown>` |
| `pick` | 否 | `(input: { x: number; y: number; granularity?: EngineWorkspacePickGranularity; frameId?: number; dev…` |
| `assistance` | 否 | `(input: EngineWorkspaceAssistanceRequest) => unknown \| Promise<unknown>` |
| `highlight` | 否 | `(input: { entityId?: string }) => unknown \| Promise<unknown>` |
| `viewportOutput` | 否 | `{ get(): ViewportOutputInspection \| Promise<ViewportOutputInspection>; set(input: { mode: ViewportO…` |
| `control` | 否 | `{ mode(): 'player' \| 'observer'; set(input: { mode: 'player' \| 'observer'; connectionId?: string })…` |

### engineWorkspaceTargetToolsPlugin

- **类型**: `const`
- **签名**: `Plugin.Object<{ targetId: string; observation?: AppObservation; input?: CanvasInputBoundary; display?: { canvas: HTMLCanvasElement; app: App; }; gameReads?: () => Iterable<GameReadDef>; }>`
- **说明**: Optional tools installed beside the real World, independent of its UI or carrier.

### ensureFallbackCamera

- **类型**: `function`
- **签名**: `(world: World, aspect?: number) => ReturnType<World["spawn"]> | undefined`
- **说明**: Ensure the neutral camera used only by hosts that have no game bootstrap.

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
- **签名**: `interface ExecutionBootstrapHost { levelCandidates?; dynamicGeometry?; renderTargets?; canvas?; drawingBufferSize; port?; querySubmittedTerrainHeight?; setPointerLockAllowed }`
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
| `setPointerLockAllowed` | 是 | `(allowed: boolean) => void` |

### executionBootstrapHostPlugin

- **类型**: `function`
- **签名**: `(host: ExecutionBootstrapHost, renderer?: Renderer) => Plugin`
- **说明**: Borrow the session-owned Host transport for this World bootstrap.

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
- **签名**: `interface ExecutionControl { report; rebuild; setFrameRateLimit }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `report` | 是 | `() => ExecutionReport` |
| `rebuild` | 是 | `() => Promise<Result<ExecutionReport, AppError>>` |
| `setFrameRateLimit` | 是 | `(framesPerSecond: number \| null) => void` |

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

### FORGEAX_FRAME_RETAIN_EVENT

- **类型**: `const`
- **签名**: `"forgeax:frame-retain"`
- **说明**: A synchronous canvas handoff; the callback never crosses Worker or RPC transport.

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

### GameHost

- **类型**: `interface`
- **签名**: `interface GameHost { startupTimeoutMs?; canvas?; drawingBufferSize?; renderer?; audio?; saves?; files?; port?, … (+9) }`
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
| `app` | 是 | `Pick<App, 'world' \| 'assets'> \| App \| ExecutionApp` |
| `uiRoot` | 否 | `HTMLElement` |
| `controlMode` | 否 | `{ read(): 'pointer' \| 'pointer-locked' \| 'touch'; subscribe(listener: () => void): () => void; }` |
| `setPointerLockAllowed` | 否 | `(allowed: boolean) => void` |
| `fullscreen` | 否 | `{ read(): boolean; set(fullscreen: boolean): boolean; }` |
| `caseCapture` | 否 | `{ capture(payload: { readonly caseId?: string; readonly summaryLine: string; readonly data: Record<…` |
| `gameProjection` | 否 | `GameProjectionRegistrar` |

### gameHostPlugin

- **类型**: `function`
- **签名**: `(host: GameHost) => Plugin`
- **说明**: Provide the Host boundary to a native Cordis game plugin.

### GamePluginResolver

- **类型**: `type`
- **签名**: `type GamePluginResolver = (slug: string) => Promise<GameEntryModule>`
- **说明**: Resolver function signature: receives a slug (the game identifier), returns a Promise that resolves to a module object.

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
- **签名**: `interface GameSaveFailure { code; slot; cause? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'invalid-slot' \| 'invalid-save' \| 'storage-unavailable'` |
| `slot` | 是 | `string` |
| `cause` | 否 | `unknown` |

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

### isAppError

- **类型**: `function`
- **签名**: `(err: CanvasAppError) => err is AppError`

### isExecutionReport

- **类型**: `function`
- **签名**: `(value: unknown) => value is ExecutionReport`

### isLoadGameError

- **类型**: `function`
- **签名**: `(err: unknown) => err is LoadGameError`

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

### KernelAppRenderOptions

- **类型**: `interface`
- **签名**: `interface KernelAppRenderOptions {  }`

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
- **签名**: `interface Level { request; inspect }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `request` | 是 | `(target: LevelTarget) => Result<LevelRequest, LevelError>` |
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
- **签名**: `interface LevelStatus { scene; target; phase; current; members; sourceAccepted; renderAccepted; collisionAccepted, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scene` | 是 | `string` |
| `target` | 是 | `LevelTarget` |
| `phase` | 是 | `LevelPhase` |
| `current` | 是 | `boolean` |
| `members` | 是 | `number` |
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

### LOAD_GAME_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"module-not-found" | "invalid-format" | "import-failed", string>>`

### LOAD_GAME_EXPECTED

- **类型**: `const`
- **签名**: `Readonly<Record<"module-not-found" | "invalid-format" | "import-failed", string>>`

### loadBootstrapEntry

- **类型**: `function`
- **签名**: `(moduleUrl: string) => Promise<Result<ExecutionBootstrapEntry, AppErrorType>>`

### loadEngineWorkspaceMaterialSlots

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, slots: MeshAsset["materialSlots"]) => Promise<readonly (AssetHandle<"material"> | 0)[]>`
- **说明**: Acquire slot assets concurrently.

### loadGame

- **类型**: `function`
- **签名**: `(slug: string, resolver: GamePluginResolver) => Promise<Result<Plugin, LoadGameError>>`
- **说明**: Load and validate a game template module.

### LoadGameDetailImportFailed

- **类型**: `interface`
- **签名**: `interface LoadGameDetailImportFailed { cause }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cause` | 是 | `unknown` |

### LoadGameDetailInvalidFormat

- **类型**: `interface`
- **签名**: `interface LoadGameDetailInvalidFormat { exportKeys }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `exportKeys` | 是 | `string[]` |

### LoadGameDetailModuleNotFound

- **类型**: `interface`
- **签名**: `interface LoadGameDetailModuleNotFound { slug }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slug` | 是 | `string` |

### LoadGameError

- **类型**: `const`
- **签名**: `typeof LoadGameErrorClass`

### LoadGameErrorCode

- **类型**: `type`
- **签名**: `type LoadGameErrorCode = keyof typeof loadGameErrorPolicy`

### LoadGameErrorDetail

- **类型**: `type`
- **签名**: `type LoadGameErrorDetail = LoadGameErrorDetailFor<LoadGameErrorCode>`

### LoadGameErrorDetailFor

- **类型**: `type`
- **签名**: `type LoadGameErrorDetailFor = LoadGameDetailByCode[C]`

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

### MaterialPreviewControl

- **类型**: `interface`
- **签名**: `interface MaterialPreviewControl { get; set; rotate; reset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `get` | 是 | `() => MaterialPreviewState \| Promise<MaterialPreviewState>` |
| `set` | 是 | `(mesh: MaterialPreviewMesh) => MaterialPreviewState \| Promise<MaterialPreviewState>` |
| `rotate` | 是 | `(input: { readonly yaw: number; readonly pitch: number; }) => MaterialPreviewState \| Promise<MaterialPreviewState>` |
| `reset` | 是 | `() => MaterialPreviewState \| Promise<MaterialPreviewState>` |

### MaterialPreviewMesh

- **类型**: `type`
- **签名**: `type MaterialPreviewMesh = 'sphere' | 'cylinder' | 'plane' | 'cube'`

### MaterialPreviewState

- **类型**: `interface`
- **签名**: `interface MaterialPreviewState { mesh; rotation; center; radius }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `MaterialPreviewMesh` |
| `rotation` | 是 | `readonly number[]` |
| `center` | 是 | `readonly number[]` |
| `radius` | 是 | `number` |

### missingExecutionCapabilities

- **类型**: `function`
- **签名**: `(capabilities: ExecutionCapabilities, required: readonly ExecutionCapabilityName[]) => readonly ExecutionCapabilityName[]`

### ownedRendererPlugin

- **类型**: `function`
- **签名**: `(renderer: Renderer) => Plugin`
- **说明**: Provide an App/Worker-owned Renderer and release it after dependent Fibers.

### PackDraftField

- **类型**: `interface`
- **签名**: `interface PackDraftField { path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `readonly string[]` |

### PackDraftReply

- **类型**: `type`
- **签名**: `type PackDraftReply = PackDraftSnapshot | PackDraftUpdate | { readonly closed: string }`

### PackDraftRequest

- **类型**: `interface`
- **签名**: `interface PackDraftRequest { action; sourcePath?; draftId?; field?; value?; discard? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `action` | 是 | `PackDraftAction` |
| `sourcePath` | 否 | `string` |
| `draftId` | 否 | `string` |
| `field` | 否 | `string` |
| `value` | 否 | `unknown` |
| `discard` | 否 | `boolean` |

### PackDraftSnapshot

- **类型**: `interface`
- **签名**: `interface PackDraftSnapshot { id; sequence; sourcePath; revision; packageId; format; fields; values, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `sequence` | 是 | `number` |
| `sourcePath` | 是 | `string` |
| `revision` | 是 | `string` |
| `packageId` | 是 | `string` |
| `format` | 是 | `PackDraftDocument['format']` |
| `fields` | 是 | `readonly PackDraftField[]` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `unsaved` | 是 | `boolean` |
| `needsGeneration` | 是 | `boolean` |
| `generating` | 是 | `boolean` |
| `canUndo` | 是 | `boolean` |
| `canRedo` | 是 | `boolean` |
| `conflicts` | 是 | `readonly string[]` |
| `preview` | 是 | `'ready' \| 'unavailable' \| 'pending'` |
| `error` | 否 | `PackAuthoringError` |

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

### prepareBootstrapEntry

- **类型**: `function`
- **签名**: `(moduleUrl: string, data: ExecutionBootstrapValue | undefined, localEntry?: ExecutionBootstrapEntry, startup?: EngineStartupPlan) => Promise<Result<PreparedExecutionBootstrap, AppErrorType>>`

### PreparedExecutionBootstrap

- **类型**: `interface`
- **签名**: `interface PreparedExecutionBootstrap { pluginPrograms?; runtimePacks?; root?; features?; ssrIdentity?; configureRenderer?; plugins? }`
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

### projectEngineWorkspaceAssets

- **类型**: `function`
- **签名**: `(entries: readonly CatalogEntry[]) => EngineWorkspaceAsset[]`
- **说明**: Convert Engine catalog entries into the consumer-neutral asset projection.

### publishBrowserFrameCompleted

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement, event: BrowserFrameCompleted) => void`
- **说明**: Publish only after the matching FrameReceipt completed successfully.

### publishBrowserFrameSubmitted

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement, event: BrowserFrameSubmitted) => void`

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
| `group` | 是 | `QualityGroup` |
| `requested` | 是 | `QualityLevel` |
| `effective` | 是 | `QualityLevel` |
| `profile` | 是 | `string` |

### QualityGroup

- **类型**: `type`
- **签名**: `type QualityGroup = (typeof QUALITY_GROUPS)[number]`

### QualityGroups

- **类型**: `type`
- **签名**: `type QualityGroups = Readonly<Record<QualityGroup, QualityLevel>>`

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

### renderFeatureHostPlugin

- **类型**: `function`
- **签名**: `(host: RenderFeatureHost) => Plugin`
- **说明**: Provide the App-owned late RenderFeature assembly capability.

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

### retainBrowserFrameSubmitted

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement, frameId: number) => (() => void) | undefined`
- **说明**: Hold the submitted picture at an input edge until its asynchronous query settles.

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

### ScenePreviewLightingSettings

- **类型**: `interface`
- **签名**: `interface ScenePreviewLightingSettings { environment; intensity; color; rotation; groundColor; ambientIrradiance; keyIntensity; keyColor, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `environment` | 是 | `string \| null` |
| `intensity` | 是 | `number` |
| `color` | 是 | `ScenePreviewLightingVector` |
| `rotation` | 是 | `ScenePreviewLightingVector` |
| `groundColor` | 是 | `ScenePreviewLightingVector` |
| `ambientIrradiance` | 是 | `ScenePreviewLightingVector` |
| `keyIntensity` | 是 | `number` |
| `keyColor` | 是 | `ScenePreviewLightingVector` |
| `keyAzimuth` | 是 | `number` |
| `keyElevation` | 是 | `number` |

### ScenePreviewLightingState

- **类型**: `interface`
- **签名**: `interface ScenePreviewLightingState { available; enabled; builtInEnvironmentGuid; settings; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `available` | 是 | `boolean` |
| `enabled` | 是 | `boolean` |
| `builtInEnvironmentGuid` | 是 | `string \| null` |
| `settings` | 是 | `ScenePreviewLightingSettings` |
| `error` | 否 | `string` |

### ScenePreviewLightingUpdate

- **类型**: `type`
- **签名**: `type ScenePreviewLightingUpdate = Partial<ScenePreviewLightingSettings> & { readonly enabled?: boolean; readonly reset?: boolean; }`

### ScenePreviewLightingVector

- **类型**: `type`
- **签名**: `type ScenePreviewLightingVector = readonly [number, number, number]`

### selectExecutionWorkers

- **类型**: `function`
- **签名**: `(input: ExecutionSelectionInput) => Result<ExecutionSelection, AppErrorType>`

### snapshotEngineWorkspace

- **类型**: `function`
- **签名**: `(runtime: EngineWorkspaceRuntime, catalogEpoch?: number, preview?: EngineWorkspacePreview | undefined) => { play: { target: { targetId: string; sessionId: string; worldId: string; generation?: number…`
- **说明**: A serializable projection of existing owners, never a second state store.

### STARTUP_COVER_STYLES

- **类型**: `const`
- **签名**: `"\n #forgeax-loading{position:absolute;inset:0;z-index:2147483646;display:grid;place-items:center;overflow:auto;padding:24px;box-sizing:border-box;background:#07090d;color:#e6e6e6;font:15px/1.6 syste…`
- **说明**: Default Engine startup presentation shared by browser and native hosts.

### StreamingBounds

- **类型**: `interface`
- **签名**: `interface StreamingBounds { minX; minZ; maxX; maxZ }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `minX` | 是 | `number` |
| `minZ` | 是 | `number` |
| `maxX` | 是 | `number` |
| `maxZ` | 是 | `number` |

### StreamingCell

- **类型**: `interface`
- **签名**: `interface StreamingCell { key; scene; bounds; role; layer?; replacement? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `scene` | 是 | `string` |
| `bounds` | 是 | `StreamingBounds` |
| `role` | 是 | `'visual' \| 'collision' \| 'combined'` |
| `layer` | 否 | `string` |
| `replacement` | 否 | `{ readonly group: string; readonly role: 'proxy' \| 'detail'; }` |

### StreamingEntryStatus

- **类型**: `type`
- **签名**: `type StreamingEntryStatus = | { readonly state: 'pending' } | { readonly state: 'unavailable'; readonly reason: 'missing-collision' | 'disabled-layer' } | { readonly state: 'ready' }`

### StreamingGrid

- **类型**: `interface`
- **签名**: `interface StreamingGrid { cellSize; pageSize; originX?; originZ? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cellSize` | 是 | `number` |
| `pageSize` | 是 | `number` |
| `originX` | 否 | `number` |
| `originZ` | 否 | `number` |

### StreamingScenePlacement

- **类型**: `interface`
- **签名**: `interface StreamingScenePlacement { key; bounds; role; layer?; replacement?; together? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `bounds` | 是 | `StreamingBounds` |
| `role` | 是 | `StreamingCell['role']` |
| `layer` | 否 | `string` |
| `replacement` | 否 | `StreamingCell['replacement']` |
| `together` | 否 | `readonly string[]` |

### StreamingSceneSource

- **类型**: `interface`
- **签名**: `interface StreamingSceneSource { namespace; revision; scene; placements; producer; packOptions? }`
- **说明**: Input stays immutable for a source revision and may come from a generated Scene.

| 成员 | 必填 | 类型 |
|---|---|---|
| `namespace` | 是 | `string` |
| `revision` | 是 | `string` |
| `scene` | 是 | `SceneAsset` |
| `placements` | 是 | `Iterable<StreamingScenePlacement>` |
| `producer` | 是 | `Pick<RuntimePackProducer, 'admit' \| 'withdraw'>` |
| `packOptions` | 否 | `PackOptions` |

### StreamingSource

- **类型**: `interface`
- **签名**: `interface StreamingSource { x; z; prepareRadius; activeRadius; detailRadius?; roleFilter?; hysteresis?; priority? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `z` | 是 | `number` |
| `prepareRadius` | 是 | `number` |
| `activeRadius` | 是 | `number` |
| `detailRadius` | 否 | `number` |
| `roleFilter` | 否 | `'visual' \| 'collision'` |
| `hysteresis` | 否 | `number` |
| `priority` | 否 | `number` |

### subscribeBrowserFrameSubmitted

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement, listener: (event: BrowserFrameSubmitted) => void) => () => void`
- **说明**: Subscribe to immutable submitted-frame facts on a browser canvas.

### subscribeLoadProgress

- **类型**: `function`
- **签名**: `(listener: (snapshot: LoadProgressSnapshot) => void) => () => void`
- **说明**: Observe the active session; called at most every 100 ms and once at its end.

### TextureViewControl

- **类型**: `interface`
- **签名**: `interface TextureViewControl { get; set }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `get` | 是 | `() => TextureViewInfo \| Promise<TextureViewInfo>` |
| `set` | 是 | `(options: unknown) => TextureViewInfo \| Promise<TextureViewInfo>` |

### TextureViewInfo

- **类型**: `interface`
- **签名**: `interface TextureViewInfo { kind; dimension; width; height; depth; format; colorSpace; mipCount, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture' \| 'gpu-texture' \| 'equirect'` |
| `dimension` | 是 | `TextureAsset['shape']['viewDimension']` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |
| `format` | 是 | `GPUTextureFormat` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mipCount` | 是 | `number` |
| `sourceBytes` | 是 | `number` |
| `options` | 是 | `TextureViewOptions` |
| `generator` | 否 | `{ readonly guid: string; readonly outputs: readonly string[]; readonly status?: string; readonly er…` |
| `storage` | 否 | `'gpu-generated' \| 'bytes'` |

### TextureViewOptions

- **类型**: `interface`
- **签名**: `interface TextureViewOptions { output?; channels; mip; layer; projection; face; exposure; filter, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `output` | 否 | `string` |
| `channels` | 是 | `readonly [boolean, boolean, boolean, boolean]` |
| `mip` | 是 | `number` |
| `layer` | 是 | `number` |
| `projection` | 是 | `'flat' \| 'environment' \| 'cross' \| 'face' \| 'atlas' \| 'volume'` |
| `face` | 是 | `number` |
| `exposure` | 是 | `number` |
| `filter` | 是 | `'nearest' \| 'linear'` |
| `background` | 是 | `'checker' \| 'black' \| 'white' \| 'transparent'` |
| `desaturate` | 是 | `boolean` |
| `zoom` | 是 | `'fit' \| number` |
| `pan` | 是 | `readonly [number, number]` |
| `rotation` | 是 | `readonly [number, number]` |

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

### unavailableExecutionCapabilities

- **类型**: `function`
- **签名**: `(reason: string) => ExecutionCapabilities`

### validateExecutionBootstrapData

- **类型**: `function`
- **签名**: `(data: ExecutionBootstrapValue | undefined, moduleUrl: string) => Result<void, AppErrorType>`

### withEngineSettings

- **类型**: `function`
- **签名**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **说明**: Compose explicit Host overrides into project defaults before device resolution.

### WorkspaceCloudMaterialInspection

- **类型**: `interface`
- **签名**: `interface WorkspaceCloudMaterialInspection { publication?; meta }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `publication` | 否 | `EngineWorkspaceAssetBinding['publication']` |
| `meta` | 是 | `{ readonly kind: 'cloud-material' \| 'cloud-material-instance'; readonly model: 'uniform' \| 'program…` |

### WorkspaceDisplayPick

- **类型**: `interface`
- **签名**: `interface WorkspaceDisplayPick { x; y; frameId?; deviceGeneration?; viewIdentity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `frameId` | 否 | `number` |
| `deviceGeneration` | 否 | `number` |
| `viewIdentity` | 否 | `string` |

### WorkspaceMaterialFacts

- **类型**: `interface`
- **签名**: `interface WorkspaceMaterialFacts { kind; passCount; parameterCount; textureParameterCount; passes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'material'` |
| `passCount` | 是 | `number \| null` |
| `parameterCount` | 是 | `number \| null` |
| `textureParameterCount` | 是 | `number \| null` |
| `passes` | 是 | `readonly { readonly name: string; readonly program: string; readonly renderState: Readonly<Record<s…` |

### workspaceMaterialPreviewPlugin

- **类型**: `const`
- **签名**: `Plugin.Object<{ readonly entity: EntityHandle; }>`
- **说明**: One native child of a material preview; the authored material is never mutated.

### workspaceMeshDisplayPlugin

- **类型**: `const`
- **签名**: `Plugin.Object<Options>`
- **说明**: Native child of the exact preview App; all generated geometry stays in this realm.

### WorkspaceMeshFacts

- **类型**: `interface`
- **签名**: `interface WorkspaceMeshFacts { kind; vertexCount; indexCount; triangleCount; uvChannelCount; submeshes; materialSlots; aabb?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'mesh'` |
| `vertexCount` | 是 | `number \| null` |
| `indexCount` | 是 | `number` |
| `triangleCount` | 是 | `number` |
| `uvChannelCount` | 是 | `number` |
| `submeshes` | 是 | `MeshAsset['submeshes']` |
| `materialSlots` | 是 | `MeshAsset['materialSlots']` |
| `aabb` | 否 | `readonly number[]` |
| `indexFormat` | 是 | `'uint16' \| 'uint32' \| 'none'` |
| `attributes` | 是 | `readonly string[]` |
| `geometryBytes` | 是 | `number` |
| `lodCount` | 是 | `number` |
| `skinned` | 是 | `boolean` |
| `morphTargetCount` | 是 | `number` |
| `collision` | 是 | `{ readonly present: boolean; readonly vertexCount: number; readonly triangleCount: number; }` |

### WorkspaceTextureFacts

- **类型**: `interface`
- **签名**: `interface WorkspaceTextureFacts { kind; shape; format; colorSpace; mips; dataBytes; source? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture' \| 'gpu-texture' \| 'equirect'` |
| `shape` | 是 | `Extract<Asset, { kind: 'texture' }>['shape']` |
| `format` | 是 | `string` |
| `colorSpace` | 是 | `string` |
| `mips` | 是 | `Extract<Asset, { kind: 'texture' \| 'gpu-texture' }>['mips']` |
| `dataBytes` | 是 | `number` |
| `source` | 否 | `Extract<Asset, { kind: 'gpu-texture' }>['source']` |

### WorldStreaming

- **类型**: `class`
- **签名**: `class WorldStreaming { setSource(), setLayer(), layerEnabled(), advanceSource(), select(), rebuildDemand(), wishGroups(), applyGroups() }`
- **说明**: Drives spatial demand in the World realm.

### WorldStreamingError

- **类型**: `class`
- **签名**: `class WorldStreamingError`

### WorldStreamingErrorCode

- **类型**: `type`
- **签名**: `type WorldStreamingErrorCode = 'invalid-index' | 'invalid-source' | 'level-failed'`

### WorldStreamingOptions

- **类型**: `interface`
- **签名**: `interface WorldStreamingOptions { grid; cells?; scene?; buildUnitsPerStep?; selectionUnitsPerStep?; simultaneousPreparations? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `grid` | 是 | `StreamingGrid` |
| `cells` | 否 | `Iterable<StreamingCell>` |
| `scene` | 否 | `StreamingSceneSource` |
| `buildUnitsPerStep` | 否 | `number` |
| `selectionUnitsPerStep` | 否 | `number` |
| `simultaneousPreparations` | 否 | `number` |
