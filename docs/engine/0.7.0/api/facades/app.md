# @forgeax/engine/app

> ForgeAX Engine 0.7.0 · Tier: `game` · 340 exports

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

### AppDetailCanvasDetached

- **Kind**: `interface`
- **Signature**: `interface AppDetailCanvasDetached { canvasId? }`

| Member | Required | Type |
|---|---|---|
| `canvasId` | no | `string \| undefined` |

### AppDetailEmpty

- **Kind**: `type`
- **Signature**: `type AppDetailEmpty = Readonly<Record<string, never>>`

### AppDetailExecutionBootstrapFailed

- **Kind**: `interface`
- **Signature**: `interface AppDetailExecutionBootstrapFailed { phase; moduleUrl; realmBoundOption?; cause }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `'import' \| 'export' \| 'prepare' \| 'bootstrap' \| 'data'` |
| `moduleUrl` | yes | `string` |
| `realmBoundOption` | no | `string` |
| `cause` | yes | `unknown` |

### AppDetailExecutionDeadlineExceeded

- **Kind**: `interface`
- **Signature**: `interface AppDetailExecutionDeadlineExceeded { phase; timeoutMs }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `'startup' \| 'handshake' \| 'frame' \| 'dispose'` |
| `timeoutMs` | yes | `number` |

### AppDetailExecutionKernelFailed

- **Kind**: `interface`
- **Signature**: `interface AppDetailExecutionKernelFailed { kernelName; worldIdentity; cause }`

| Member | Required | Type |
|---|---|---|
| `kernelName` | yes | `string` |
| `worldIdentity` | yes | `string` |
| `cause` | yes | `unknown` |

### AppDetailExecutionRebuildFailed

- **Kind**: `interface`
- **Signature**: `interface AppDetailExecutionRebuildFailed { worldIdentity; cause }`

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `string \| null` |
| `cause` | yes | `unknown` |

### AppDetailExecutionWorkerUnavailable

- **Kind**: `interface`
- **Signature**: `interface AppDetailExecutionWorkerUnavailable { worker; reason; missingCapabilities }`

| Member | Required | Type |
|---|---|---|
| `worker` | yes | `ExecutionWorker` |
| `reason` | yes | `'engine-disabled' \| 'capability-unavailable'` |
| `missingCapabilities` | yes | `readonly ExecutionCapabilityName[]` |

### AppDetailPluginActivationFailed

- **Kind**: `interface`
- **Signature**: `interface AppDetailPluginActivationFailed { cause }`

| Member | Required | Type |
|---|---|---|
| `cause` | yes | `unknown` |

### AppDetailRendererInspectionUnavailable

- **Kind**: `interface`
- **Signature**: `interface AppDetailRendererInspectionUnavailable { reason; cause? }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `RendererInspectionFailureReason` |
| `cause` | no | `unknown` |

### AppDetailSystemUpdateFailed

- **Kind**: `interface`
- **Signature**: `interface AppDetailSystemUpdateFailed { cause; systemName? }`

| Member | Required | Type |
|---|---|---|
| `cause` | yes | `unknown` |
| `systemName` | no | `string \| undefined` |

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
- **Signature**: `interface AppHostAdapter { workerScriptDelivery?; configurationHost?; createHostAudio?; attachRhiRecorder?; browserRemoteBridge?; remoteServe? }`
- **Summary**: Host facts and optional tooling capabilities accepted by browser createApp.

| Member | Required | Type |
|---|---|---|
| `workerScriptDelivery` | no | `'embedded'` |
| `configurationHost` | no | `EngineConfigurationHost` |
| `createHostAudio` | no | `( options?: HostAudioConsumerOptions, ) => HostAudioConsumer` |
| `attachRhiRecorder` | no | `(rendererOptions: RendererOptions) => Promise<RecorderAttachment>` |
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
- **Signature**: `interface BrowserFrameSubmitted { presentation?; editorAssistance?; frameId; deviceGeneration; renderDrawIntervalMs?; renderDrawCpuMs?; renderAwaitMs?; renderQueuedMs?, … (+9) }`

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
| `renderPipelineCreations` | no | `number` |
| `renderStallReason` | no | `'render-cpu' \| 'credit' \| 'simulation' \| 'publication' \| 'queue'` |
| `rhiCommands` | no | `RhiCommandCounts` |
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

### captureEngineWorkspaceAssetBinding

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, handle: AssetHandle) => EngineWorkspaceAssetBinding`
- **Summary**: Runtime content and its adopted provenance come from the same asset owner.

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

### createAppObservation

- **Kind**: `function`
- **Signature**: `(world: World, renderer: { bounds(world: World, entity: number): RenderSceneBounds | undefined | Promise<RenderSceneBounds | undefined>; }, execution: { readonly report: () => unknown; readonly obser…`

### CreateAppOptions

- **Kind**: `interface`
- **Signature**: `interface CreateAppOptions { configuration?; platform?; canvasPixelRatio?; execution?; gpuStub?; assets?; assetCatalog?; assetDecoders?, … (+34) }`
- **Summary**: Options for createApp(canvas, opts?, bundler?) from

### createAssetRuntimeAssembly

- **Kind**: `function`
- **Signature**: `(rendererAssets: AssetRegistry | undefined, options?: AssetRuntimeAssemblyOptions) => Result<AssetRuntimeAssembly, AssetRuntimeAssemblyError>`
- **Summary**: Resolve the one Registry for an App.

### createBrowserGameSaves

- **Kind**: `function`
- **Signature**: `(readFactory: () => IDBFactory | undefined, projectId: string) => GameSaves`
- **Summary**: Browser pages and Engine Workers share the same project slots on the current origin.

### createDefaultAssetCatalogSource

- **Kind**: `function`
- **Signature**: `(runtimeBinding?: RuntimeAssetBinding, packIndexUrl?: string) => CatalogSource`
- **Summary**: Build the default catalog projection explicitly.

### createEngineConfigurationControl

- **Kind**: `function`
- **Signature**: `(definition: EngineConfigurationDefinition, startup: EngineStartupPlan, target: { apply(plan: EngineStartupPlan): Promise<Result<void, EngineConfigurationError>>; readonly store?: EngineConfiguration…`
- **Summary**: Serial requests do not publish a revision until its real owner accepts the entire hot slice.

### createEngineConfigurationStore

- **Kind**: `function`
- **Signature**: `(storage: { read(): string | null | undefined | Promise<string | null | undefined>; write(bytes: string): void | Promise<void>; }) => EngineConfigurationStore`
- **Summary**: Host storage owns bytes; only versioned user intent survives between App instances.

### createEngineWorkspaceAppPreview

- **Kind**: `function`
- **Signature**: `(input: EngineWorkspaceAppTargetOptions & { readonly assets: AssetRegistry; readonly asset: EngineWorkspaceAsset; readonly project?: EngineWorkspaceProject; readonly openScenePreview?: OpenWorkspaceS…`

### createEngineWorkspaceAppTarget

- **Kind**: `function`
- **Signature**: `(input: EngineWorkspaceAppTargetOptions & { readonly initialCameraPivot?: readonly [number, number, number]; }) => EngineWorkspacePreview`
- **Summary**: Camera transactions and tool access for an existing App; never instantiates a second scene.

### createEngineWorkspaceProvider

- **Kind**: `function`
- **Signature**: `(factory: EngineWorkspaceProjectSessionFactory) => EngineWorkspaceProvider`

### createEngineWorkspaceRuntime

- **Kind**: `function`
- **Signature**: `(provider: EngineWorkspaceProvider) => EngineWorkspaceRuntime`
- **Summary**: Build the Engine-owned project/asset/preview lifecycle used by external host clients.

### createEngineWorkspaceTools

- **Kind**: `function`
- **Signature**: `(runtime: EngineWorkspaceRuntime, changed?: () => void) => readonly ToolContribution[]`
- **Summary**: CLI and browser adapters register these same Engine handlers.

### createExecutionFrameInspection

- **Kind**: `function`
- **Signature**: `() => ExecutionFrameInspection`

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

### createKernelApp

- **Kind**: `function`
- **Signature**: `(options: CreateKernelAppOptions) => Promise<Result<KernelApp, Error>>`
- **Summary**: Assembles a unified RenderKernel-backed `@forgeax/engine-app` host (ECS `World` + Cordis realm + `DebugDrawSource` + `KernelRenderHost`) without touching legacy `packages/render/src/world/*`.

### CreateKernelAppOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelAppOptions { host; ownsHost?; world?; width?; height?; enableDebugDraw?; plugins? }`

| Member | Required | Type |
|---|---|---|
| `host` | yes | `KernelRenderHost` |
| `ownsHost` | no | `boolean \| undefined` |
| `world` | no | `World \| undefined` |
| `width` | no | `number \| undefined` |
| `height` | no | `number \| undefined` |
| `enableDebugDraw` | no | `boolean \| undefined` |
| `plugins` | no | `readonly Plugin[] \| undefined` |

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

### createRhiInstrumentation

- **Kind**: `function`
- **Signature**: `(attachment: RecorderAttachment) => RhiBackendInstrumentation`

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

### createWorkspaceMaterialPreview

- **Kind**: `function`
- **Signature**: `(app: App, entity: EntityHandle) => Promise<{ material: any; close(): Promise<void>; }>`

### createWorkspaceMeshDisplay

- **Kind**: `function`
- **Signature**: `(app: App, mesh: MeshAsset, entity: EntityHandle) => Promise<{ display: any; close(): Promise<void>; }>`

### createWorldStreaming

- **Kind**: `function`
- **Signature**: `(levels: LevelService, options: WorldStreamingOptions) => Result<WorldStreaming, WorldStreamingError>`

### DEFAULT_ASSET_CATALOG_URL

- **Kind**: `const`
- **Signature**: `"/pack-index.json"`

### DEFAULT_LOAD_PROGRESS_LABELS

- **Kind**: `const`
- **Signature**: `LoadProgressLabels & { readonly host: HostPageLabels; }`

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

### ENGINE_WORKSPACE_API_VERSION

- **Kind**: `const`
- **Signature**: `"forgeax.engine.workspace/2"`

### ENGINE_WORKSPACE_COMMAND_TOPIC

- **Kind**: `const`
- **Signature**: `"engine.workspace.command"`
- **Summary**: Host transport topic used to dispatch commands into the browser realm.

### ENGINE_WORKSPACE_PLUGIN_ID

- **Kind**: `const`
- **Signature**: `"forgeax:engine-workspace"`
- **Summary**: Engine-owned workspace plugin identity.

### ENGINE_WORKSPACE_PREVIEWABLE_KINDS

- **Kind**: `const`
- **Signature**: `readonly ["scene", "material", "mesh", "texture", "texture-generator", "gpu-texture", "equirect", "vfx"]`
- **Summary**: Built-in Engine type-preview owners available to the DevKit workspace.

### ENGINE_WORKSPACE_STATE_TOPIC

- **Kind**: `const`
- **Signature**: `"engine.workspace.state"`

### ENGINE_WORKSPACE_TOOL_SOURCE

- **Kind**: `const`
- **Signature**: `"engine-workspace"`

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

### EngineWorkspaceAppTargetOptions

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAppTargetOptions { resize?; app; tools?; target; presentation?; capture?; close?; applyInput? }`
- **Summary**: Create a preview backed by a real App/World/AssetRegistry.

| Member | Required | Type |
|---|---|---|
| `resize` | no | `( input: Parameters<NonNullable<EngineWorkspacePreview['resize']>>[0], ) => Promise<void> \| void` |
| `app` | yes | `App` |
| `tools` | no | `EngineWorkspaceTargetTools` |
| `target` | yes | `EngineWorkspaceTarget` |
| `presentation` | no | `EngineWorkspacePresentation` |
| `capture` | no | `EngineWorkspacePreview['capture']` |
| `close` | no | `EngineWorkspacePreview['close']` |
| `applyInput` | no | `( input: EngineWorkspaceCameraInput & { readonly world: World; readonly app: App }, ) => Promise<un…` |

### EngineWorkspaceAsset

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAsset { guid; kind; name?; sourceKey?; packageId?; lifecycle?; path?; label?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `kind` | yes | `string` |
| `name` | no | `string` |
| `sourceKey` | no | `string` |
| `packageId` | no | `string` |
| `lifecycle` | no | `CatalogEntry['lifecycle']` |
| `path` | no | `string` |
| `label` | no | `string` |
| `revision` | no | `string` |
| `previewable` | no | `boolean` |

### EngineWorkspaceAssetBinding

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAssetBinding { publication?; meta? }`
- **Summary**: Facts captured by the consumer when it binds a payload, not a live Catalog query.

| Member | Required | Type |
|---|---|---|
| `publication` | no | `CatalogEntry['publication']` |
| `meta` | no | `EngineWorkspaceAssetFacts` |

### EngineWorkspaceAssetFacts

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceAssetFacts = | (Readonly<Record<string, unknown>> & { readonly kind: 'texture-generator'; readonly outputs: Extract<Asset, { kind: 'texture-generator' }>['outputs']; readonly valu…`

### EngineWorkspaceAssetInput

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAssetInput { project; handle?; guid; signal? }`

| Member | Required | Type |
|---|---|---|
| `project` | yes | `EngineWorkspaceProject` |
| `handle` | no | `unknown` |
| `guid` | yes | `string` |
| `signal` | no | `AbortSignal` |

### EngineWorkspaceAssetReference

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAssetReference { key; component; field; index?; slotName?; origin; status; guid?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `component` | yes | `string` |
| `field` | yes | `string` |
| `index` | no | `number` |
| `slotName` | no | `string` |
| `origin` | yes | `'component' \| 'mesh-default' \| 'engine-default'` |
| `status` | yes | `'resolved' \| 'unbound' \| 'builtin' \| 'unregistered' \| 'stale'` |
| `guid` | no | `string` |
| `kind` | no | `string` |
| `handle` | no | `number` |

### EngineWorkspaceAssetReferences

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAssetReferences { references; truncated }`

| Member | Required | Type |
|---|---|---|
| `references` | yes | `readonly EngineWorkspaceAssetReference[]` |
| `truncated` | yes | `boolean` |

### EngineWorkspaceAssistanceIntent

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceAssistanceIntent = | { readonly kind: 'get' } | { readonly kind: 'configure'; readonly options: Partial<Omit<EditorAssistanceOptions, 'camera'>>; }`
- **Summary**: View controls derived presentation only; authored World values remain read-only.

### EngineWorkspaceAssistanceRequest

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAssistanceRequest { intent; connectionId? }`

| Member | Required | Type |
|---|---|---|
| `intent` | yes | `EngineWorkspaceAssistanceIntent` |
| `connectionId` | no | `string` |

### EngineWorkspaceAssistanceSnapshot

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceAssistanceSnapshot { options }`

| Member | Required | Type |
|---|---|---|
| `options` | yes | `Partial<EditorAssistanceOptions> & { readonly enabled: boolean }` |

### EngineWorkspaceBrowserOptions

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceBrowserOptions { input?; gameReads?; app; surface?; initialAsset?; createPreviewApp?; canvas; project, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `input` | no | `CanvasInputBoundary` |
| `gameReads` | no | `() => Iterable<GameReadDef>` |
| `app` | yes | `App` |
| `surface` | no | `HTMLElement` |
| `initialAsset` | no | `EngineWorkspaceAsset` |
| `createPreviewApp` | no | `(input: { context: Context; canvas: HTMLCanvasElement; asset: EngineWorkspaceAsset; targetId: strin…` |
| `canvas` | yes | `HTMLCanvasElement` |
| `project` | yes | `EngineWorkspaceProject` |
| `target` | yes | `EngineWorkspaceTarget` |
| `transport` | yes | `{ request(service: string, payload: unknown): Promise<unknown>; subscribe(topic: string, listener: …` |
| `openResourcePreview` | no | `( input: Parameters< NonNullable<Parameters<typeof createEngineWorkspaceAppPreview>[0]['openResourc…` |
| `openScenePreview` | no | `OpenWorkspaceScenePreview` |

### engineWorkspaceBrowserPlugin

- **Kind**: `const`
- **Signature**: `Plugin.Object<EngineWorkspaceBrowserOptions>`
- **Summary**: Native child Fibers publish tools before activating their command consumer.

### EngineWorkspaceCameraInput

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceCameraInput { targetId; interactionId?; operationId?; expectedVersion?; baseVersion?; camera?; input?; clientId?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `targetId` | yes | `string` |
| `interactionId` | no | `string` |
| `operationId` | no | `string` |
| `expectedVersion` | no | `number` |
| `baseVersion` | no | `number` |
| `camera` | no | `unknown` |
| `input` | no | `unknown` |
| `clientId` | no | `string` |
| `connectionId` | no | `string` |
| `signal` | no | `AbortSignal` |

### EngineWorkspaceCameraResult

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceCameraResult { camera; version?; committed?; interaction? }`

| Member | Required | Type |
|---|---|---|
| `camera` | yes | `unknown` |
| `version` | no | `number` |
| `committed` | no | `boolean` |
| `interaction` | no | `{ readonly interactionId: string; readonly clientId: string; readonly baseVersion: number; } \| null` |

### EngineWorkspaceEntityInspection

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceEntityInspection = ReturnType<Inspection['inspect']> & { readonly source?: EngineWorkspaceEntitySource; readonly gameObservations?: readonly WorkspaceGameObservation[]; readonly r…`

### EngineWorkspaceError

- **Kind**: `class`
- **Signature**: `class EngineWorkspaceError`

### engineWorkspaceInputPlugin

- **Kind**: `const`
- **Signature**: `Plugin.Object<{ canvas: HTMLCanvasElement; }>`
- **Summary**: Owns the one physical game input backend before App borrows its game view.

### EngineWorkspacePlay

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspacePlay { target; phase; browserGeneration?; ready }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `Omit<EngineWorkspaceTarget, 'worldId'> & { readonly worldId?: string }` |
| `phase` | yes | `'starting' \| 'running' \| 'failed'` |
| `browserGeneration` | no | `number \| undefined` |
| `ready` | yes | `(signal?: AbortSignal) => Promise<void>` |

### engineWorkspacePlugin

- **Kind**: `function`
- **Signature**: `(runtime: EngineWorkspaceRuntime) => Plugin`
- **Summary**: Public Cordis plugin seam.

### EngineWorkspacePresentation

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspacePresentation { surfacePlacement?; resolveTarget?; createSurface?; attach?; detach? }`

| Member | Required | Type |
|---|---|---|
| `surfacePlacement` | no | `'owner' \| 'shell'` |
| `resolveTarget` | no | `(targetId: string) => EngineWorkspacePreview \| undefined` |
| `createSurface` | no | `(input: { readonly target: EngineWorkspaceTarget; readonly tabId?: string; readonly document?: unkn…` |
| `attach` | no | `(input: { readonly target: EngineWorkspaceTarget; readonly element: unknown; readonly tabId?: strin…` |
| `detach` | no | `(input: { readonly target: EngineWorkspaceTarget; readonly element: unknown; readonly tabId?: strin…` |

### EngineWorkspacePreview

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspacePreview { lighting?; material?; writeAssetField?; prepareAssetContent?; commitAssetContent?; texture?; display?; resize?, … (+16) }`

| Member | Required | Type |
|---|---|---|
| `lighting` | no | `ScenePreviewLightingControl` |
| `material` | no | `MaterialPreviewControl` |
| `writeAssetField` | no | `(input: WorkspaceAssetFieldWrite) => Promise<void>` |
| `prepareAssetContent` | no | `( content: RuntimePackContent, signal?: AbortSignal, ) => Promise<number>` |
| `commitAssetContent` | no | `( preparation: number, fields: readonly WorkspaceAssetFieldWrite[], ) => Promise<void>` |
| `texture` | no | `TextureViewControl` |
| `display` | no | `{ get(options?: { readonly signal?: AbortSignal; readonly uvChannel?: number; }): EngineWorkspacePr…` |
| `resize` | no | `(input: { readonly targetId: string; readonly width: number; readonly height: number; readonly sign…` |
| `setControl` | no | `( input: EngineWorkspaceCameraInput & { mode: 'player' \| 'observer' }, ) => unknown \| Promise<unkno…` |
| `tools` | no | `EngineWorkspaceTargetTools` |
| `target` | yes | `EngineWorkspaceTarget` |
| `asset` | no | `EngineWorkspaceAsset` |
| `assetBinding` | no | `EngineWorkspaceAssetBinding \| undefined` |
| `scene` | no | `SceneAsset \| undefined` |
| `presentation` | no | `EngineWorkspacePresentation` |
| `handle` | no | `unknown` |
| `getCamera` | yes | `(input: { readonly targetId: string; readonly signal?: AbortSignal; }) => Promise<EngineWorkspaceCa…` |
| `beginCameraInteraction` | no | `( input: EngineWorkspaceCameraInput, ) => Promise<unknown> \| unknown` |
| `updateCameraDraft` | no | `(input: EngineWorkspaceCameraInput) => Promise<unknown> \| unknown` |
| `commitCamera` | no | `(input: EngineWorkspaceCameraInput) => Promise<unknown> \| unknown` |
| `abortCameraInteraction` | no | `( input: EngineWorkspaceCameraInput & { readonly reason?: string }, ) => Promise<unknown> \| unknown` |
| `revokeConnection` | no | `(input: { readonly targetId: string; readonly connectionId: string; }) => Promise<unknown> \| unknown` |
| `capture` | no | `(input: { readonly targetId: string; readonly signal?: AbortSignal; readonly width?: number; readon…` |
| `close` | no | `(input?: { readonly targetId?: string }) => Promise<void> \| void` |

### EngineWorkspacePreviewDisplay

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspacePreviewDisplay { mode; collision; bounds; overlays; uv?; capabilities }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `'material' \| 'wireframe'` |
| `collision` | yes | `boolean` |
| `bounds` | yes | `boolean` |
| `overlays` | yes | `readonly string[]` |
| `uv` | no | `{ readonly channels: readonly number[]; readonly layout?: { readonly channel: number; readonly lod:…` |
| `capabilities` | yes | `{ readonly wireframe: boolean; readonly collision: boolean; readonly bounds: boolean; }` |

### EngineWorkspacePreviewDisplayOptions

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspacePreviewDisplayOptions { mode?; collision?; bounds?; overlays? }`

| Member | Required | Type |
|---|---|---|
| `mode` | no | `'material' \| 'wireframe'` |
| `collision` | no | `boolean` |
| `bounds` | no | `boolean` |
| `overlays` | no | `Readonly<Record<string, EngineWorkspacePreviewOverlay \| null>>` |

### EngineWorkspacePreviewOverlay

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspacePreviewOverlay { topology; positions; colors? }`
- **Summary**: Caller-provided overlay geometry in JSON transport form: a vertex-colored triangle list or a line list in the subject's local space (for example the output of the `model.overlay` tool).

| Member | Required | Type |
|---|---|---|
| `topology` | yes | `'triangle-list' \| 'line-list'` |
| `positions` | yes | `readonly number[]` |
| `colors` | no | `readonly number[]` |

### EngineWorkspaceProject

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceProject { id; root; assetRoots?; name?; revision? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `root` | yes | `string` |
| `assetRoots` | no | `readonly string[]` |
| `name` | no | `string` |
| `revision` | no | `string` |

### EngineWorkspaceProjectDocument

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceProjectDocument { sessionId; targetId; url; browserGeneration }`

| Member | Required | Type |
|---|---|---|
| `sessionId` | yes | `string` |
| `targetId` | yes | `string` |
| `url` | yes | `string` |
| `browserGeneration` | yes | `number` |

### EngineWorkspaceProjectExpectation

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceProjectExpectation = | { readonly kind: 'empty' } | { readonly kind: 'session'; readonly sessionId: string; readonly generation: number; readonly recovery?: 'lost'; }`

### EngineWorkspaceProjectFailure

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceProjectFailure { code; expected; hint; detail?; detailOmitted? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `Readonly<Record<string, unknown>>` |
| `detailOmitted` | no | `{ readonly reason: 'not-a-record' \| 'non-json-value'; readonly summary: string; }` |

### EngineWorkspaceProjectHandle

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceProjectHandle { project; status; subscribeStatus; handle? }`

| Member | Required | Type |
|---|---|---|
| `project` | yes | `EngineWorkspaceProject` |
| `status` | yes | `EngineWorkspaceProjectLifecycle` |
| `subscribeStatus` | yes | `(listener: () => void) => () => void` |
| `handle` | no | `unknown` |

### EngineWorkspaceProjectLifecycle

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceProjectLifecycle = WorkspaceProjectState<EngineWorkspaceTarget, unknown>`

### EngineWorkspaceProjectPreparation

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceProjectPreparation { generation; stage; operation?; startedAt; updatedAt; activeCount; active; recent }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `stage` | yes | `\| 'project' \| 'vite' \| 'shader' \| 'inventory' \| 'produce' \| 'publish' \| 'ready' \| 'failed' \| 'cance…` |
| `operation` | no | `\| 'project-config' \| 'source-inventory' \| 'plugin-programs' \| 'project-cookers' \| 'host-files' \| 'v…` |
| `startedAt` | yes | `number` |
| `updatedAt` | yes | `number` |
| `activeCount` | yes | `number` |
| `active` | yes | `readonly { readonly source: string; readonly phase: 'cache' \| 'cook' \| 'persist' \| 'import' \| 'shad…` |
| `recent` | yes | `readonly { readonly source: string; readonly cacheHit: boolean }[]` |

### EngineWorkspaceProjectReference

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceProjectReference = Pick< EngineWorkspaceProjectHandle, 'project' | 'handle' >`
- **Summary**: Project/session identity passed to a domain operation; lifecycle stays with the owner.

### EngineWorkspaceProjectSession

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceProjectSession = EngineWorkspaceProjectHandle & { readonly authorPack?: EngineWorkspaceProvider['authorPack']; readonly inspectAsset?: (input: { readonly guid: string; readonly si…`
- **Summary**: The Engine Host's concrete project boundary.

### EngineWorkspaceProjectSessionFactory

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceProjectSessionFactory { openProjectSession }`

| Member | Required | Type |
|---|---|---|
| `openProjectSession` | yes | `(input: { readonly root: string; readonly generation: number; readonly signal?: AbortSignal; }) => …` |

### EngineWorkspaceProjectStatus

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceProjectStatus = WorkspaceProjectState< EngineWorkspaceProjectTargetIdentity, EngineWorkspaceProjectFailure >`
- **Summary**: Closed, serializable projection of an owner lifecycle snapshot.

### EngineWorkspaceProjectTargetIdentity

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceProjectTargetIdentity = Omit<EngineWorkspaceTarget, 'surface'>`

### EngineWorkspaceProvider

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceProvider { authorPack?; runtimePack?; prepareRuntimePackProgram?; startPlay?; inspectAsset?; rebuildAssetSource?; openProject; closeProject, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `authorPack` | no | `( input: EngineWorkspaceProjectReference & { readonly request: PackDraftRequest; readonly previewTa…` |
| `runtimePack` | no | `(input: EngineWorkspaceRuntimePackInput) => Promise<unknown>` |
| `prepareRuntimePackProgram` | no | `( input: EngineWorkspaceProjectReference & { readonly source: PackProgramSource; readonly signal?: …` |
| `startPlay` | no | `( input: EngineWorkspaceProjectReference & { readonly signal?: AbortSignal }, ) => Promise<EngineWo…` |
| `inspectAsset` | no | `(input: EngineWorkspaceAssetInput) => unknown \| Promise<unknown>` |
| `rebuildAssetSource` | no | `( input: EngineWorkspaceAssetInput & { readonly mode: 'rebuild' \| 'cold-cook'; readonly requestId: …` |
| `openProject` | yes | `(input: { readonly root: string; readonly generation: number; readonly signal?: AbortSignal; }) => …` |
| `closeProject` | yes | `(input: { readonly project: EngineWorkspaceProject; readonly handle?: unknown; }) => Promise<void> …` |
| `listAssets` | yes | `(input: { readonly project: EngineWorkspaceProject; readonly handle?: unknown; readonly signal?: Ab…` |
| `openPreview` | yes | `(input: { readonly project: EngineWorkspaceProject; readonly projectHandle?: unknown; readonly asse…` |
| `dispose` | no | `() => Promise<void> \| void` |

### EngineWorkspaceResourcePreviewOwner

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceResourcePreviewOwner { lighting?; initialCameraPivot?; refreshContent?; material?; texture?; assetBinding?; display?; close? }`
- **Summary**: Engine-owned resources used by a non-Scene workspace preview.

| Member | Required | Type |
|---|---|---|
| `lighting` | no | `ScenePreviewLightingControl` |
| `initialCameraPivot` | no | `readonly [number, number, number]` |
| `refreshContent` | no | `() => void` |
| `material` | no | `EngineWorkspacePreview['material']` |
| `texture` | no | `TextureViewControl` |
| `assetBinding` | no | `EngineWorkspaceAssetBinding` |
| `display` | no | `EngineWorkspacePreview['display']` |
| `close` | no | `() => Promise<void> \| void` |

### engineWorkspaceResultService

- **Kind**: `function`
- **Signature**: `(targetId: string) => string`
- **Summary**: Host transport service used by the browser realm to return command results.

### EngineWorkspaceRuntime

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceRuntime { authorPack?; runtimePack?; prepareRuntimePackProgram?; apiVersion; project; projectStatus; subscribeProjectStatus; preview, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `authorPack` | no | `EngineWorkspaceProvider['authorPack']` |
| `runtimePack` | no | `EngineWorkspaceProvider['runtimePack']` |
| `prepareRuntimePackProgram` | no | `EngineWorkspaceProvider['prepareRuntimePackProgram']` |
| `apiVersion` | yes | `typeof ENGINE_WORKSPACE_API_VERSION` |
| `project` | yes | `EngineWorkspaceProjectHandle \| undefined` |
| `projectStatus` | yes | `EngineWorkspaceProjectStatus \| undefined` |
| `subscribeProjectStatus` | yes | `(listener: () => void) => () => void` |
| `preview` | yes | `EngineWorkspacePreview \| undefined` |
| `previews` | yes | `readonly EngineWorkspacePreview[]` |
| `play` | no | `EngineWorkspacePlay \| undefined` |
| `startPlay` | no | `EngineWorkspaceProvider['startPlay']` |
| `stopPlay` | no | `(play: EngineWorkspacePlay) => Promise<void>` |
| `inspectAsset` | no | `EngineWorkspaceProvider['inspectAsset']` |
| `rebuildAssetSource` | no | `EngineWorkspaceProvider['rebuildAssetSource']` |
| `openProject` | yes | `(input: { readonly root: string; readonly expectedProject?: EngineWorkspaceProjectExpectation; read…` |
| `closeProject` | yes | `EngineWorkspaceProvider['closeProject']` |
| `listAssets` | yes | `EngineWorkspaceProvider['listAssets']` |
| `openPreview` | yes | `EngineWorkspaceProvider['openPreview']` |
| `closePreview` | yes | `(preview: EngineWorkspacePreview) => Promise<void>` |
| `dispose` | yes | `() => Promise<void>` |

### EngineWorkspaceRuntimePackInput

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceRuntimePackInput { targetId; worldId; request; connectionId?; signal? }`

| Member | Required | Type |
|---|---|---|
| `targetId` | yes | `string` |
| `worldId` | yes | `string` |
| `request` | yes | `EngineWorkspaceRuntimePackRequest` |
| `connectionId` | no | `string` |
| `signal` | no | `AbortSignal` |

### EngineWorkspaceRuntimePackRequest

- **Kind**: `type`
- **Signature**: `type EngineWorkspaceRuntimePackRequest = | { readonly operation: 'inspect' | 'snapshot' | 'plugin-inspect' | 'release' } | { readonly operation: 'admit'; readonly content: RuntimePackContent } | { re…`
- **Summary**: Serializable commands for the existing producer and native plugin lifecycle.

### EngineWorkspaceTarget

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceTarget { targetId; sessionId; worldId; generation?; headed; width; height; frameId?, … (+2) }`
- **Summary**: A presentation target identifies a live Engine surface.

| Member | Required | Type |
|---|---|---|
| `targetId` | yes | `string` |
| `sessionId` | yes | `string` |
| `worldId` | yes | `string` |
| `generation` | no | `number` |
| `headed` | yes | `boolean` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `frameId` | no | `number` |
| `url` | no | `string` |
| `surface` | no | `unknown` |

### EngineWorkspaceTargetTools

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceTargetTools { revokeConnection?; tree; inspect; focus; pick?; assistance?; highlight?; viewportOutput?, … (+1) }`
- **Summary**: The same capability can be local or carried across a Host transport.

| Member | Required | Type |
|---|---|---|
| `revokeConnection` | no | `(connectionId: string) => void` |
| `tree` | yes | `(input?: Parameters<Inspection['tree']>[0]) => ReturnType<Inspection['tree']> \| Promise<ReturnType<Inspect…` |
| `inspect` | yes | `(input: Parameters<Inspection['inspect']>[0] & { readonly signal?: AbortSignal }) => EngineWorkspaceEntityInspection \| Promise<EngineWorkspaceEn…` |
| `focus` | yes | `(input: { entityId: string }) => unknown \| Promise<unknown>` |
| `pick` | no | `(input: { x: number; y: number; granularity?: EngineWorkspacePickGranularity; frameId?: number; dev…` |
| `assistance` | no | `(input: EngineWorkspaceAssistanceRequest) => unknown \| Promise<unknown>` |
| `highlight` | no | `(input: { entityId?: string }) => unknown \| Promise<unknown>` |
| `viewportOutput` | no | `{ get(): ViewportOutputInspection \| Promise<ViewportOutputInspection>; set(input: { mode: ViewportO…` |
| `control` | no | `{ mode(): 'player' \| 'observer'; set(input: { mode: 'player' \| 'observer'; connectionId?: string })…` |

### engineWorkspaceTargetToolsPlugin

- **Kind**: `const`
- **Signature**: `Plugin.Object<{ targetId: string; observation?: AppObservation; input?: CanvasInputBoundary; display?: { canvas: HTMLCanvasElement; app: App; }; gameReads?: () => Iterable<GameReadDef>; }>`
- **Summary**: Optional tools installed beside the real World, independent of its UI or carrier.

### ensureFallbackCamera

- **Kind**: `function`
- **Signature**: `(world: World, aspect?: number) => ReturnType<World["spawn"]> | undefined`
- **Summary**: Ensure the neutral camera used only by hosts that have no game bootstrap.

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
- **Signature**: `interface ExecutionBootstrapHost { levelCandidates?; dynamicGeometry?; renderTargets?; canvas?; drawingBufferSize; port?; querySubmittedTerrainHeight?; setPointerLockAllowed }`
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
| `setPointerLockAllowed` | yes | `(allowed: boolean) => void` |

### executionBootstrapHostPlugin

- **Kind**: `function`
- **Signature**: `(host: ExecutionBootstrapHost, renderer?: Renderer) => Plugin`
- **Summary**: Borrow the session-owned Host transport for this World bootstrap.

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
- **Signature**: `interface ExecutionControl { report; rebuild; setFrameRateLimit }`

| Member | Required | Type |
|---|---|---|
| `report` | yes | `() => ExecutionReport` |
| `rebuild` | yes | `() => Promise<Result<ExecutionReport, AppError>>` |
| `setFrameRateLimit` | yes | `(framesPerSecond: number \| null) => void` |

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

### FORGEAX_FRAME_RETAIN_EVENT

- **Kind**: `const`
- **Signature**: `"forgeax:frame-retain"`
- **Summary**: A synchronous canvas handoff; the callback never crosses Worker or RPC transport.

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

### GameHost

- **Kind**: `interface`
- **Signature**: `interface GameHost { startupTimeoutMs?; canvas?; drawingBufferSize?; renderer?; audio?; saves?; files?; port?, … (+9) }`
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
| `app` | yes | `Pick<App, 'world' \| 'assets'> \| App \| ExecutionApp` |
| `uiRoot` | no | `HTMLElement` |
| `controlMode` | no | `{ read(): 'pointer' \| 'pointer-locked' \| 'touch'; subscribe(listener: () => void): () => void; }` |
| `setPointerLockAllowed` | no | `(allowed: boolean) => void` |
| `fullscreen` | no | `{ read(): boolean; set(fullscreen: boolean): boolean; }` |
| `caseCapture` | no | `{ capture(payload: { readonly caseId?: string; readonly summaryLine: string; readonly data: Record<…` |
| `gameProjection` | no | `GameProjectionRegistrar` |

### gameHostPlugin

- **Kind**: `function`
- **Signature**: `(host: GameHost) => Plugin`
- **Summary**: Provide the Host boundary to a native Cordis game plugin.

### GamePluginResolver

- **Kind**: `type`
- **Signature**: `type GamePluginResolver = (slug: string) => Promise<GameEntryModule>`
- **Summary**: Resolver function signature: receives a slug (the game identifier), returns a Promise that resolves to a module object.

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
- **Signature**: `interface GameSaveFailure { code; slot; cause? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'invalid-slot' \| 'invalid-save' \| 'storage-unavailable'` |
| `slot` | yes | `string` |
| `cause` | no | `unknown` |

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

### isAppError

- **Kind**: `function`
- **Signature**: `(err: CanvasAppError) => err is AppError`

### isExecutionReport

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ExecutionReport`

### isLoadGameError

- **Kind**: `function`
- **Signature**: `(err: unknown) => err is LoadGameError`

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

### KernelAppRenderOptions

- **Kind**: `interface`
- **Signature**: `interface KernelAppRenderOptions {  }`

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
- **Signature**: `interface Level { request; inspect }`

| Member | Required | Type |
|---|---|---|
| `request` | yes | `(target: LevelTarget) => Result<LevelRequest, LevelError>` |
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
- **Signature**: `interface LevelStatus { scene; target; phase; current; members; sourceAccepted; renderAccepted; collisionAccepted, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `scene` | yes | `string` |
| `target` | yes | `LevelTarget` |
| `phase` | yes | `LevelPhase` |
| `current` | yes | `boolean` |
| `members` | yes | `number` |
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

### LOAD_GAME_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"module-not-found" | "invalid-format" | "import-failed", string>>`

### LOAD_GAME_EXPECTED

- **Kind**: `const`
- **Signature**: `Readonly<Record<"module-not-found" | "invalid-format" | "import-failed", string>>`

### loadBootstrapEntry

- **Kind**: `function`
- **Signature**: `(moduleUrl: string) => Promise<Result<ExecutionBootstrapEntry, AppErrorType>>`

### loadEngineWorkspaceMaterialSlots

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, slots: MeshAsset["materialSlots"]) => Promise<readonly (AssetHandle<"material"> | 0)[]>`
- **Summary**: Acquire slot assets concurrently.

### loadGame

- **Kind**: `function`
- **Signature**: `(slug: string, resolver: GamePluginResolver) => Promise<Result<Plugin, LoadGameError>>`
- **Summary**: Load and validate a game template module.

### LoadGameDetailImportFailed

- **Kind**: `interface`
- **Signature**: `interface LoadGameDetailImportFailed { cause }`

| Member | Required | Type |
|---|---|---|
| `cause` | yes | `unknown` |

### LoadGameDetailInvalidFormat

- **Kind**: `interface`
- **Signature**: `interface LoadGameDetailInvalidFormat { exportKeys }`

| Member | Required | Type |
|---|---|---|
| `exportKeys` | yes | `string[]` |

### LoadGameDetailModuleNotFound

- **Kind**: `interface`
- **Signature**: `interface LoadGameDetailModuleNotFound { slug }`

| Member | Required | Type |
|---|---|---|
| `slug` | yes | `string` |

### LoadGameError

- **Kind**: `const`
- **Signature**: `typeof LoadGameErrorClass`

### LoadGameErrorCode

- **Kind**: `type`
- **Signature**: `type LoadGameErrorCode = keyof typeof loadGameErrorPolicy`

### LoadGameErrorDetail

- **Kind**: `type`
- **Signature**: `type LoadGameErrorDetail = LoadGameErrorDetailFor<LoadGameErrorCode>`

### LoadGameErrorDetailFor

- **Kind**: `type`
- **Signature**: `type LoadGameErrorDetailFor = LoadGameDetailByCode[C]`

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

### MaterialPreviewControl

- **Kind**: `interface`
- **Signature**: `interface MaterialPreviewControl { get; set; rotate; reset }`

| Member | Required | Type |
|---|---|---|
| `get` | yes | `() => MaterialPreviewState \| Promise<MaterialPreviewState>` |
| `set` | yes | `(mesh: MaterialPreviewMesh) => MaterialPreviewState \| Promise<MaterialPreviewState>` |
| `rotate` | yes | `(input: { readonly yaw: number; readonly pitch: number; }) => MaterialPreviewState \| Promise<MaterialPreviewState>` |
| `reset` | yes | `() => MaterialPreviewState \| Promise<MaterialPreviewState>` |

### MaterialPreviewMesh

- **Kind**: `type`
- **Signature**: `type MaterialPreviewMesh = 'sphere' | 'cylinder' | 'plane' | 'cube'`

### MaterialPreviewState

- **Kind**: `interface`
- **Signature**: `interface MaterialPreviewState { mesh; rotation; center; radius }`

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `MaterialPreviewMesh` |
| `rotation` | yes | `readonly number[]` |
| `center` | yes | `readonly number[]` |
| `radius` | yes | `number` |

### missingExecutionCapabilities

- **Kind**: `function`
- **Signature**: `(capabilities: ExecutionCapabilities, required: readonly ExecutionCapabilityName[]) => readonly ExecutionCapabilityName[]`

### ownedRendererPlugin

- **Kind**: `function`
- **Signature**: `(renderer: Renderer) => Plugin`
- **Summary**: Provide an App/Worker-owned Renderer and release it after dependent Fibers.

### PackDraftField

- **Kind**: `interface`
- **Signature**: `interface PackDraftField { path }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `readonly string[]` |

### PackDraftReply

- **Kind**: `type`
- **Signature**: `type PackDraftReply = PackDraftSnapshot | PackDraftUpdate | { readonly closed: string }`

### PackDraftRequest

- **Kind**: `interface`
- **Signature**: `interface PackDraftRequest { action; sourcePath?; draftId?; field?; value?; discard? }`

| Member | Required | Type |
|---|---|---|
| `action` | yes | `PackDraftAction` |
| `sourcePath` | no | `string` |
| `draftId` | no | `string` |
| `field` | no | `string` |
| `value` | no | `unknown` |
| `discard` | no | `boolean` |

### PackDraftSnapshot

- **Kind**: `interface`
- **Signature**: `interface PackDraftSnapshot { id; sequence; sourcePath; revision; packageId; format; fields; values, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `sequence` | yes | `number` |
| `sourcePath` | yes | `string` |
| `revision` | yes | `string` |
| `packageId` | yes | `string` |
| `format` | yes | `PackDraftDocument['format']` |
| `fields` | yes | `readonly PackDraftField[]` |
| `values` | yes | `Readonly<Record<string, PackParameterValue>>` |
| `unsaved` | yes | `boolean` |
| `needsGeneration` | yes | `boolean` |
| `generating` | yes | `boolean` |
| `canUndo` | yes | `boolean` |
| `canRedo` | yes | `boolean` |
| `conflicts` | yes | `readonly string[]` |
| `preview` | yes | `'ready' \| 'unavailable' \| 'pending'` |
| `error` | no | `PackAuthoringError` |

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

### prepareBootstrapEntry

- **Kind**: `function`
- **Signature**: `(moduleUrl: string, data: ExecutionBootstrapValue | undefined, localEntry?: ExecutionBootstrapEntry, startup?: EngineStartupPlan) => Promise<Result<PreparedExecutionBootstrap, AppErrorType>>`

### PreparedExecutionBootstrap

- **Kind**: `interface`
- **Signature**: `interface PreparedExecutionBootstrap { pluginPrograms?; runtimePacks?; root?; features?; ssrIdentity?; configureRenderer?; plugins? }`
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

### projectEngineWorkspaceAssets

- **Kind**: `function`
- **Signature**: `(entries: readonly CatalogEntry[]) => EngineWorkspaceAsset[]`
- **Summary**: Convert Engine catalog entries into the consumer-neutral asset projection.

### publishBrowserFrameCompleted

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, event: BrowserFrameCompleted) => void`
- **Summary**: Publish only after the matching FrameReceipt completed successfully.

### publishBrowserFrameSubmitted

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, event: BrowserFrameSubmitted) => void`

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
| `group` | yes | `QualityGroup` |
| `requested` | yes | `QualityLevel` |
| `effective` | yes | `QualityLevel` |
| `profile` | yes | `string` |

### QualityGroup

- **Kind**: `type`
- **Signature**: `type QualityGroup = (typeof QUALITY_GROUPS)[number]`

### QualityGroups

- **Kind**: `type`
- **Signature**: `type QualityGroups = Readonly<Record<QualityGroup, QualityLevel>>`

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

### renderFeatureHostPlugin

- **Kind**: `function`
- **Signature**: `(host: RenderFeatureHost) => Plugin`
- **Summary**: Provide the App-owned late RenderFeature assembly capability.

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

### retainBrowserFrameSubmitted

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, frameId: number) => (() => void) | undefined`
- **Summary**: Hold the submitted picture at an input edge until its asynchronous query settles.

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

### ScenePreviewLightingSettings

- **Kind**: `interface`
- **Signature**: `interface ScenePreviewLightingSettings { environment; intensity; color; rotation; groundColor; ambientIrradiance; keyIntensity; keyColor, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `environment` | yes | `string \| null` |
| `intensity` | yes | `number` |
| `color` | yes | `ScenePreviewLightingVector` |
| `rotation` | yes | `ScenePreviewLightingVector` |
| `groundColor` | yes | `ScenePreviewLightingVector` |
| `ambientIrradiance` | yes | `ScenePreviewLightingVector` |
| `keyIntensity` | yes | `number` |
| `keyColor` | yes | `ScenePreviewLightingVector` |
| `keyAzimuth` | yes | `number` |
| `keyElevation` | yes | `number` |

### ScenePreviewLightingState

- **Kind**: `interface`
- **Signature**: `interface ScenePreviewLightingState { available; enabled; builtInEnvironmentGuid; settings; error? }`

| Member | Required | Type |
|---|---|---|
| `available` | yes | `boolean` |
| `enabled` | yes | `boolean` |
| `builtInEnvironmentGuid` | yes | `string \| null` |
| `settings` | yes | `ScenePreviewLightingSettings` |
| `error` | no | `string` |

### ScenePreviewLightingUpdate

- **Kind**: `type`
- **Signature**: `type ScenePreviewLightingUpdate = Partial<ScenePreviewLightingSettings> & { readonly enabled?: boolean; readonly reset?: boolean; }`

### ScenePreviewLightingVector

- **Kind**: `type`
- **Signature**: `type ScenePreviewLightingVector = readonly [number, number, number]`

### selectExecutionWorkers

- **Kind**: `function`
- **Signature**: `(input: ExecutionSelectionInput) => Result<ExecutionSelection, AppErrorType>`

### snapshotEngineWorkspace

- **Kind**: `function`
- **Signature**: `(runtime: EngineWorkspaceRuntime, catalogEpoch?: number, preview?: EngineWorkspacePreview | undefined) => { play: { target: { targetId: string; sessionId: string; worldId: string; generation?: number…`
- **Summary**: A serializable projection of existing owners, never a second state store.

### STARTUP_COVER_STYLES

- **Kind**: `const`
- **Signature**: `"\n #forgeax-loading{position:absolute;inset:0;z-index:2147483646;display:grid;place-items:center;overflow:auto;padding:24px;box-sizing:border-box;background:#07090d;color:#e6e6e6;font:15px/1.6 syste…`
- **Summary**: Default Engine startup presentation shared by browser and native hosts.

### StreamingBounds

- **Kind**: `interface`
- **Signature**: `interface StreamingBounds { minX; minZ; maxX; maxZ }`

| Member | Required | Type |
|---|---|---|
| `minX` | yes | `number` |
| `minZ` | yes | `number` |
| `maxX` | yes | `number` |
| `maxZ` | yes | `number` |

### StreamingCell

- **Kind**: `interface`
- **Signature**: `interface StreamingCell { key; scene; bounds; role; layer?; replacement? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `scene` | yes | `string` |
| `bounds` | yes | `StreamingBounds` |
| `role` | yes | `'visual' \| 'collision' \| 'combined'` |
| `layer` | no | `string` |
| `replacement` | no | `{ readonly group: string; readonly role: 'proxy' \| 'detail'; }` |

### StreamingEntryStatus

- **Kind**: `type`
- **Signature**: `type StreamingEntryStatus = | { readonly state: 'pending' } | { readonly state: 'unavailable'; readonly reason: 'missing-collision' | 'disabled-layer' } | { readonly state: 'ready' }`

### StreamingGrid

- **Kind**: `interface`
- **Signature**: `interface StreamingGrid { cellSize; pageSize; originX?; originZ? }`

| Member | Required | Type |
|---|---|---|
| `cellSize` | yes | `number` |
| `pageSize` | yes | `number` |
| `originX` | no | `number` |
| `originZ` | no | `number` |

### StreamingScenePlacement

- **Kind**: `interface`
- **Signature**: `interface StreamingScenePlacement { key; bounds; role; layer?; replacement?; together? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `bounds` | yes | `StreamingBounds` |
| `role` | yes | `StreamingCell['role']` |
| `layer` | no | `string` |
| `replacement` | no | `StreamingCell['replacement']` |
| `together` | no | `readonly string[]` |

### StreamingSceneSource

- **Kind**: `interface`
- **Signature**: `interface StreamingSceneSource { namespace; revision; scene; placements; producer; packOptions? }`
- **Summary**: Input stays immutable for a source revision and may come from a generated Scene.

| Member | Required | Type |
|---|---|---|
| `namespace` | yes | `string` |
| `revision` | yes | `string` |
| `scene` | yes | `SceneAsset` |
| `placements` | yes | `Iterable<StreamingScenePlacement>` |
| `producer` | yes | `Pick<RuntimePackProducer, 'admit' \| 'withdraw'>` |
| `packOptions` | no | `PackOptions` |

### StreamingSource

- **Kind**: `interface`
- **Signature**: `interface StreamingSource { x; z; prepareRadius; activeRadius; detailRadius?; roleFilter?; hysteresis?; priority? }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `z` | yes | `number` |
| `prepareRadius` | yes | `number` |
| `activeRadius` | yes | `number` |
| `detailRadius` | no | `number` |
| `roleFilter` | no | `'visual' \| 'collision'` |
| `hysteresis` | no | `number` |
| `priority` | no | `number` |

### subscribeBrowserFrameSubmitted

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, listener: (event: BrowserFrameSubmitted) => void) => () => void`
- **Summary**: Subscribe to immutable submitted-frame facts on a browser canvas.

### subscribeLoadProgress

- **Kind**: `function`
- **Signature**: `(listener: (snapshot: LoadProgressSnapshot) => void) => () => void`
- **Summary**: Observe the active session; called at most every 100 ms and once at its end.

### TextureViewControl

- **Kind**: `interface`
- **Signature**: `interface TextureViewControl { get; set }`

| Member | Required | Type |
|---|---|---|
| `get` | yes | `() => TextureViewInfo \| Promise<TextureViewInfo>` |
| `set` | yes | `(options: unknown) => TextureViewInfo \| Promise<TextureViewInfo>` |

### TextureViewInfo

- **Kind**: `interface`
- **Signature**: `interface TextureViewInfo { kind; dimension; width; height; depth; format; colorSpace; mipCount, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture' \| 'gpu-texture' \| 'equirect'` |
| `dimension` | yes | `TextureAsset['shape']['viewDimension']` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `depth` | yes | `number` |
| `format` | yes | `GPUTextureFormat` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mipCount` | yes | `number` |
| `sourceBytes` | yes | `number` |
| `options` | yes | `TextureViewOptions` |
| `generator` | no | `{ readonly guid: string; readonly outputs: readonly string[]; readonly status?: string; readonly er…` |
| `storage` | no | `'gpu-generated' \| 'bytes'` |

### TextureViewOptions

- **Kind**: `interface`
- **Signature**: `interface TextureViewOptions { output?; channels; mip; layer; projection; face; exposure; filter, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `output` | no | `string` |
| `channels` | yes | `readonly [boolean, boolean, boolean, boolean]` |
| `mip` | yes | `number` |
| `layer` | yes | `number` |
| `projection` | yes | `'flat' \| 'environment' \| 'cross' \| 'face' \| 'atlas' \| 'volume'` |
| `face` | yes | `number` |
| `exposure` | yes | `number` |
| `filter` | yes | `'nearest' \| 'linear'` |
| `background` | yes | `'checker' \| 'black' \| 'white' \| 'transparent'` |
| `desaturate` | yes | `boolean` |
| `zoom` | yes | `'fit' \| number` |
| `pan` | yes | `readonly [number, number]` |
| `rotation` | yes | `readonly [number, number]` |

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

### unavailableExecutionCapabilities

- **Kind**: `function`
- **Signature**: `(reason: string) => ExecutionCapabilities`

### validateExecutionBootstrapData

- **Kind**: `function`
- **Signature**: `(data: ExecutionBootstrapValue | undefined, moduleUrl: string) => Result<void, AppErrorType>`

### withEngineSettings

- **Kind**: `function`
- **Signature**: `(definition: EngineConfigurationDefinition, settings: EngineSettings) => EngineConfigurationDefinition`
- **Summary**: Compose explicit Host overrides into project defaults before device resolution.

### WorkspaceCloudMaterialInspection

- **Kind**: `interface`
- **Signature**: `interface WorkspaceCloudMaterialInspection { publication?; meta }`

| Member | Required | Type |
|---|---|---|
| `publication` | no | `EngineWorkspaceAssetBinding['publication']` |
| `meta` | yes | `{ readonly kind: 'cloud-material' \| 'cloud-material-instance'; readonly model: 'uniform' \| 'program…` |

### WorkspaceDisplayPick

- **Kind**: `interface`
- **Signature**: `interface WorkspaceDisplayPick { x; y; frameId?; deviceGeneration?; viewIdentity? }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `frameId` | no | `number` |
| `deviceGeneration` | no | `number` |
| `viewIdentity` | no | `string` |

### WorkspaceMaterialFacts

- **Kind**: `interface`
- **Signature**: `interface WorkspaceMaterialFacts { kind; passCount; parameterCount; textureParameterCount; passes }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'material'` |
| `passCount` | yes | `number \| null` |
| `parameterCount` | yes | `number \| null` |
| `textureParameterCount` | yes | `number \| null` |
| `passes` | yes | `readonly { readonly name: string; readonly program: string; readonly renderState: Readonly<Record<s…` |

### workspaceMaterialPreviewPlugin

- **Kind**: `const`
- **Signature**: `Plugin.Object<{ readonly entity: EntityHandle; }>`
- **Summary**: One native child of a material preview; the authored material is never mutated.

### workspaceMeshDisplayPlugin

- **Kind**: `const`
- **Signature**: `Plugin.Object<Options>`
- **Summary**: Native child of the exact preview App; all generated geometry stays in this realm.

### WorkspaceMeshFacts

- **Kind**: `interface`
- **Signature**: `interface WorkspaceMeshFacts { kind; vertexCount; indexCount; triangleCount; uvChannelCount; submeshes; materialSlots; aabb?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'mesh'` |
| `vertexCount` | yes | `number \| null` |
| `indexCount` | yes | `number` |
| `triangleCount` | yes | `number` |
| `uvChannelCount` | yes | `number` |
| `submeshes` | yes | `MeshAsset['submeshes']` |
| `materialSlots` | yes | `MeshAsset['materialSlots']` |
| `aabb` | no | `readonly number[]` |
| `indexFormat` | yes | `'uint16' \| 'uint32' \| 'none'` |
| `attributes` | yes | `readonly string[]` |
| `geometryBytes` | yes | `number` |
| `lodCount` | yes | `number` |
| `skinned` | yes | `boolean` |
| `morphTargetCount` | yes | `number` |
| `collision` | yes | `{ readonly present: boolean; readonly vertexCount: number; readonly triangleCount: number; }` |

### WorkspaceTextureFacts

- **Kind**: `interface`
- **Signature**: `interface WorkspaceTextureFacts { kind; shape; format; colorSpace; mips; dataBytes; source? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture' \| 'gpu-texture' \| 'equirect'` |
| `shape` | yes | `Extract<Asset, { kind: 'texture' }>['shape']` |
| `format` | yes | `string` |
| `colorSpace` | yes | `string` |
| `mips` | yes | `Extract<Asset, { kind: 'texture' \| 'gpu-texture' }>['mips']` |
| `dataBytes` | yes | `number` |
| `source` | no | `Extract<Asset, { kind: 'gpu-texture' }>['source']` |

### WorldStreaming

- **Kind**: `class`
- **Signature**: `class WorldStreaming { setSource(), setLayer(), layerEnabled(), advanceSource(), select(), rebuildDemand(), wishGroups(), applyGroups() }`
- **Summary**: Drives spatial demand in the World realm.

### WorldStreamingError

- **Kind**: `class`
- **Signature**: `class WorldStreamingError`

### WorldStreamingErrorCode

- **Kind**: `type`
- **Signature**: `type WorldStreamingErrorCode = 'invalid-index' | 'invalid-source' | 'level-failed'`

### WorldStreamingOptions

- **Kind**: `interface`
- **Signature**: `interface WorldStreamingOptions { grid; cells?; scene?; buildUnitsPerStep?; selectionUnitsPerStep?; simultaneousPreparations? }`

| Member | Required | Type |
|---|---|---|
| `grid` | yes | `StreamingGrid` |
| `cells` | no | `Iterable<StreamingCell>` |
| `scene` | no | `StreamingSceneSource` |
| `buildUnitsPerStep` | no | `number` |
| `selectionUnitsPerStep` | no | `number` |
| `simultaneousPreparations` | no | `number` |
