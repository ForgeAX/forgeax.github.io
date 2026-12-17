# @forgeax/engine/devkit

> ForgeAX Engine 0.7.0 · Tier: `game` · 291 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit';
```

## Exports

### acquireBrowserCarrierPage

- **Kind**: `function`
- **Signature**: `(carrier: BrowserCarrierAdapter, request: BrowserCarrierRequest, options?: BrowserCarrierAcquireOptions) => Promise<BrowserCarrierAcquireResult>`

### allocateLoopbackPort

- **Kind**: `function`
- **Signature**: `(port?: number) => Promise<number>`
- **Summary**: Vite treats port zero as its default port; ask the OS for a loopback port.

### analyzePreviewArtifacts

- **Kind**: `function`
- **Signature**: `(request: OfflineAnalysisRequest) => { readonly ok: true; readonly value: OfflineAnalysisResult; } | { readonly ok: false; readonly error: ToolDomainFailure; }`

### ArtifactRef

- **Kind**: `interface`
- **Signature**: `interface ArtifactRef { kind; digest; source; path? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `typeof RHI_TAPE_ARTIFACT_KIND` |
| `digest` | yes | `string` |
| `source` | yes | `string` |
| `path` | no | `string` |

### assertBrowserCarrierAttachment

- **Kind**: `function`
- **Signature**: `(attachment: BrowserCarrierAttachment) => BrowserCarrierAttachment`

### assertBrowserCarrierSurface

- **Kind**: `function`
- **Signature**: `(attachment: BrowserCarrierAttachment) => Promise<void>`

### assertBrowserCarrierTarget

- **Kind**: `function`
- **Signature**: `(target: BrowserCarrierTarget) => BrowserCarrierTarget`

### assertBrowserCarrierTargetForRequest

- **Kind**: `function`
- **Signature**: `(request: BrowserCarrierRequest, target: BrowserCarrierTarget) => BrowserCarrierTarget`

### assertBrowserCarrierTargetMatch

- **Kind**: `function`
- **Signature**: `(expected: BrowserCarrierTarget, actual: BrowserCarrierTarget) => BrowserCarrierTarget`

### assetAddCommand

- **Kind**: `function`
- **Signature**: `(options: AssetAddOptions) => Promise<CommandResult<unknown>>`

### AssetAddOptions

- **Kind**: `interface`
- **Signature**: `interface AssetAddOptions { path; dryRun? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `dryRun` | no | `boolean` |

### assetGuidCommand

- **Kind**: `function`
- **Signature**: `(options?: { readonly packageId?: string; readonly key?: string; } & Record<string, unknown>) => Promise<CommandResult<{ packageId: string; key: string; guid: string; }>>`
- **Summary**: Derive the stable AssetGuid of a Pack subject: UUIDv5 of sourceKey in packageId namespace.

### assetInspectCommand

- **Kind**: `function`
- **Signature**: `(options: AssetInspectOptions) => Promise<CommandResult<unknown>>`

### assetInspectInputSchema

- **Kind**: `const`
- **Signature**: `ToolJsonSchema`

### AssetInspectOptions

- **Kind**: `interface`
- **Signature**: `interface AssetInspectOptions { catalog?; parametersOnly?; subject; sourceKey? }`

| Member | Required | Type |
|---|---|---|
| `catalog` | no | `string` |
| `parametersOnly` | no | `boolean` |
| `subject` | yes | `string` |
| `sourceKey` | no | `string` |

### assetLibrarySourceIdentity

- **Kind**: `function`
- **Signature**: `(libraries: readonly ProjectAssetLibrary[], path: string) => string | undefined`
- **Summary**: Catalog identity of a library source: `<specifier>/<path inside the library>`.

### assetListCommand

- **Kind**: `function`
- **Signature**: `(options?: AssetListOptions) => Promise<CommandResult<unknown>>`

### assetListInputSchema

- **Kind**: `const`
- **Signature**: `ToolJsonSchema`
- **Summary**: The public asset read paths use the same schema in the command tree and in their Pack domain descriptors.

### AssetListOptions

- **Kind**: `interface`
- **Signature**: `interface AssetListOptions { type?; limit?; cursor? }`

| Member | Required | Type |
|---|---|---|
| `type` | no | `string` |
| `limit` | no | `number` |
| `cursor` | no | `string` |

### assetResolveInputSchema

- **Kind**: `const`
- **Signature**: `ToolJsonSchema`

### assetSourceImportCommand

- **Kind**: `function`
- **Signature**: `(options: SourceTransferOptions) => Promise<CommandResult<unknown>>`
- **Summary**: An author transfer is prepared in isolation and commits only after validation and revision fences.

### assetVerifyCommand

- **Kind**: `function`
- **Signature**: `(options?: ProjectCommandOptions) => Promise<CommandResult<unknown>>`

### assetVerifyInputSchema

- **Kind**: `const`
- **Signature**: `ToolJsonSchema`

### AuthenticatedLoopbackService

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedLoopbackService { endpoint; transport; close }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `transport` | yes | `AuthenticatedLoopbackTransport` |
| `close` | yes | `() => Promise<void>` |

### AuthenticatedLoopbackServiceOptions

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedLoopbackServiceOptions { bearerToken; handler; host?; expectedDescriptorDigest?; expectedRecipeDigest? }`

| Member | Required | Type |
|---|---|---|
| `bearerToken` | yes | `string` |
| `handler` | yes | `ServiceWireHandler` |
| `host` | no | `'127.0.0.1' \| 'localhost'` |
| `expectedDescriptorDigest` | no | `string` |
| `expectedRecipeDigest` | no | `string` |

### AuthenticatedLoopbackTransport

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedLoopbackTransport { endpoint; connected; request; close }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `connected` | yes | `boolean` |
| `request` | yes | `( request: ServiceWireRequest, bearerToken: string, options?: { readonly signal?: AbortSignal }, ) …` |
| `close` | yes | `() => void` |

### AuthenticatedLoopbackTransportOptions

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedLoopbackTransportOptions { endpoint; bearerToken }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `bearerToken` | yes | `string` |

### authorPluginCreateDescriptor

- **Kind**: `const`
- **Signature**: `ToolDescriptor<PluginCreateOptions, unknown>`

### authorPluginInspectDescriptor

- **Kind**: `const`
- **Signature**: `ToolDescriptor<PluginInspectOptions, unknown>`

### authorPluginRootDescriptor

- **Kind**: `const`
- **Signature**: `ToolDescriptor<PluginRootOptions, unknown>`

### BootstrapRoot

- **Kind**: `type`
- **Signature**: `type BootstrapRoot = 'project-bootstrap' | 'resource-bootstrap'`
- **Summary**: Physical preview root that a browser host boots.

### browseProjectDirectories

- **Kind**: `function`
- **Signature**: `(inputPath?: any) => Promise<KnownProjectResult<ProjectDirectoryListing>>`

### BrowserCapture

- **Kind**: `interface`
- **Signature**: `interface BrowserCapture { open; close }`

| Member | Required | Type |
|---|---|---|
| `open` | yes | `(options: BrowserCaptureOpenOptions) => Promise<BrowserCaptureSession>` |
| `close` | yes | `() => Promise<void>` |

### BrowserCaptureCheckpointOptions

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureCheckpointOptions { purpose?; timeoutMs?; output?; waitMs?; requireUi?; afterFrameId? }`

| Member | Required | Type |
|---|---|---|
| `purpose` | no | `'observe' \| 'validate'` |
| `timeoutMs` | no | `number` |
| `output` | no | `string` |
| `waitMs` | no | `number` |
| `requireUi` | no | `boolean` |
| `afterFrameId` | no | `number` |

### browserCaptureCommand

- **Kind**: `function`
- **Signature**: `(options: BrowserCaptureOptions) => Promise<CommandResult<BrowserCaptureRunReport>>`

### BrowserCaptureOpenOptions

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureOpenOptions { outputDir?; report?; runId?; target?; serverUrl?; host?; launchProfile?; onExternalRequest?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `outputDir` | no | `string` |
| `report` | no | `string` |
| `runId` | no | `string` |
| `target` | no | `BrowserCaptureTarget` |
| `serverUrl` | no | `string` |
| `host` | no | `DevKitHostBinding` |
| `launchProfile` | no | `BrowserLaunchProfile` |
| `onExternalRequest` | no | `(url: string) => void` |
| `startupTimeoutMs` | no | `number` |
| `viteCacheDir` | no | `string` |
| `generatedRoot` | no | `string` |

### BrowserCaptureOptions

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureOptions { backend?; output?; browser?; width?; height?; waitMs?; requireUi?; deterministic?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `backend` | no | `CaptureBackend` |
| `output` | no | `string` |
| `browser` | no | `string` |
| `width` | no | `number` |
| `height` | no | `number` |
| `waitMs` | no | `number` |
| `requireUi` | no | `boolean` |
| `deterministic` | no | `boolean` |
| `headless` | no | `boolean` |
| `carrier` | no | `BrowserCarrierAdapter` |
| `carrierRun` | no | `BrowserCarrierRunIdentity` |
| `carrierGeneration` | no | `number` |

### BrowserCaptureRecord

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureRecord { index; checkpoint; ok; output; digest; pixels; runtime }`

| Member | Required | Type |
|---|---|---|
| `index` | yes | `number` |
| `checkpoint` | yes | `string \| null` |
| `ok` | yes | `boolean` |
| `output` | yes | `string` |
| `digest` | yes | `string` |
| `pixels` | yes | `CapturePixelWitness` |
| `runtime` | yes | `BrowserCaptureRuntimeWitness` |

### BrowserCaptureRequestReport

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureRequestReport { total; documents; http; https; failed; resourceMisses; pending; notable, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `total` | yes | `number` |
| `documents` | yes | `number` |
| `http` | yes | `number` |
| `https` | yes | `number` |
| `failed` | yes | `number` |
| `resourceMisses` | yes | `number` |
| `pending` | yes | `number` |
| `notable` | yes | `readonly BrowserCaptureRequestWitness[]` |
| `entries` | no | `readonly BrowserCaptureRequestWitness[]` |

### BrowserCaptureRequestWitness

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureRequestWitness { url; resourceType; status; failed; failure; resourceMiss; timing?; freshnessMs? }`

| Member | Required | Type |
|---|---|---|
| `url` | yes | `string` |
| `resourceType` | yes | `string` |
| `status` | yes | `number \| null` |
| `failed` | yes | `boolean` |
| `failure` | yes | `string \| null` |
| `resourceMiss` | yes | `boolean` |
| `timing` | no | `{ readonly startTime: number; readonly requestStart: number; readonly responseStart: number; readon…` |
| `freshnessMs` | no | `number` |

### BrowserCaptureRunReport

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureRunReport { schemaVersion; runId; ok; mode; root; url; target; carrier, … (+20) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'3.0.0'` |
| `runId` | yes | `string` |
| `ok` | yes | `boolean` |
| `mode` | yes | `'browser-compositor' \| 'advanced-cpu-only-development'` |
| `root` | yes | `string` |
| `url` | yes | `string` |
| `target` | yes | `BrowserCaptureTarget` |
| `carrier` | yes | `'private-browser' \| 'borrowed'` |
| `carrierTarget` | no | `BrowserCarrierTarget` |
| `carrierFallbackReason` | no | `string` |
| `launchProfile` | yes | `BrowserLaunchProfile` |
| `report` | yes | `string` |
| `backendRequested` | yes | `CaptureBackend` |
| `backend` | yes | `CaptureBackendObserved` |
| `fallbackReason` | no | `string` |
| `deterministicRequested` | yes | `boolean` |
| `viewport` | yes | `{ readonly width: number; readonly height: number; readonly deviceScaleFactor: number; readonly col…` |
| `browser` | yes | `{ readonly version: string; readonly executable: string }` |
| `display` | yes | `string \| null` |
| `lavapipeIcd` | yes | `string \| null` |
| `captures` | yes | `readonly BrowserCaptureRecord[]` |
| `requests` | yes | `BrowserCaptureRequestReport` |
| `singleHtml` | yes | `BrowserCaptureRuntimeWitness['singleHtml']` |
| `consoleErrors` | yes | `readonly string[]` |
| `pageErrors` | yes | `readonly string[]` |
| `inputWarnings` | yes | `readonly string[]` |
| `closedAt` | no | `string` |
| `boundary` | yes | `string` |

### BrowserCaptureRuntimeWitness

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureRuntimeWitness { title; canvas; domUi; adapter; adapterError; engineFrameId; captureReady; fatalError, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `title` | yes | `string` |
| `canvas` | yes | `{ readonly width: number; readonly height: number } \| null` |
| `domUi` | yes | `{ readonly rootChildren: number; readonly openShadowRoots: number; readonly textWitness: string; }` |
| `adapter` | yes | `Readonly<Record<string, unknown>> \| null` |
| `adapterError` | yes | `string \| null` |
| `engineFrameId` | yes | `number \| null` |
| `captureReady` | yes | `string \| null` |
| `fatalError` | yes | `string \| null` |
| `rendererError` | yes | `CaptureRendererError \| null` |
| `singleHtml` | yes | `{ readonly ready: boolean; readonly resourceHits: number; readonly resourceMisses: readonly Readonl…` |
| `userAgent` | yes | `string` |

### BrowserCaptureSession

- **Kind**: `interface`
- **Signature**: `interface BrowserCaptureSession { page; execution?; url; reportPath; capture; report; close }`

| Member | Required | Type |
|---|---|---|
| `page` | yes | `Page` |
| `execution` | no | `BrowserExecutionTarget` |
| `url` | yes | `string` |
| `reportPath` | yes | `string` |
| `capture` | yes | `(checkpoint?: string, options?: BrowserCaptureCheckpointOptions) => Promise<BrowserCaptureRecord>` |
| `report` | yes | `() => BrowserCaptureRunReport` |
| `close` | yes | `() => Promise<void>` |

### BrowserCaptureTarget

- **Kind**: `type`
- **Signature**: `type BrowserCaptureTarget = | { readonly kind: 'project' } | { readonly kind: 'single-html'; readonly path: string }`

### BrowserCarrierAcquireOptions

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierAcquireOptions { signal?; releaseReason? }`

| Member | Required | Type |
|---|---|---|
| `signal` | no | `AbortSignal` |
| `releaseReason` | no | `string` |

### BrowserCarrierAcquireResult

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierAcquireResult { attachment?; fallbackReason? }`

| Member | Required | Type |
|---|---|---|
| `attachment` | no | `BrowserCarrierAttachment` |
| `fallbackReason` | no | `string` |

### BrowserCarrierAdapter

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierAdapter { select; attach }`

| Member | Required | Type |
|---|---|---|
| `select` | yes | `( request: BrowserCarrierRequest, options?: { readonly signal?: AbortSignal }, ) => Promise<Browser…` |
| `attach` | yes | `( selection: BrowserCarrierLeaseSelection, options?: { readonly signal?: AbortSignal }, ) => Promis…` |

### BrowserCarrierAttachment

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierAttachment { page; target; execution; close }`

| Member | Required | Type |
|---|---|---|
| `page` | yes | `Page` |
| `target` | yes | `BrowserCarrierTarget` |
| `execution` | yes | `BrowserExecutionTarget` |
| `close` | yes | `(reason?: string) => Promise<void>` |

### BrowserCarrierFallback

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierFallback { carrier; fallbackReason; message? }`

| Member | Required | Type |
|---|---|---|
| `carrier` | yes | `'private-browser'` |
| `fallbackReason` | yes | `string` |
| `message` | no | `string` |

### BrowserCarrierLeaseSelection

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierLeaseSelection { carrier; target; release }`

| Member | Required | Type |
|---|---|---|
| `carrier` | yes | `'borrowed'` |
| `target` | yes | `BrowserCarrierTarget` |
| `release` | yes | `(reason?: string) => Promise<void>` |

### BrowserCarrierRequest

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierRequest { headless; url }`

| Member | Required | Type |
|---|---|---|
| `headless` | yes | `boolean` |
| `url` | yes | `string` |

### BrowserCarrierRunIdentity

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierRunIdentity { serviceId; runId }`
- **Summary**: Identity owned by the Engine run service and echoed by a borrowed carrier.

| Member | Required | Type |
|---|---|---|
| `serviceId` | yes | `string` |
| `runId` | yes | `string` |

### BrowserCarrierSelection

- **Kind**: `type`
- **Signature**: `type BrowserCarrierSelection = BrowserCarrierFallback | BrowserCarrierLeaseSelection`

### BrowserCarrierTarget

- **Kind**: `interface`
- **Signature**: `interface BrowserCarrierTarget { leaseId; targetId; kind; surfaceId; run; generation; width; height, … (+1) }`
- **Summary**: Stable identity returned by a display carrier; never infer it from URL/page order.

| Member | Required | Type |
|---|---|---|
| `leaseId` | yes | `string` |
| `targetId` | yes | `string` |
| `kind` | yes | `string` |
| `surfaceId` | yes | `string` |
| `run` | yes | `BrowserCarrierRunIdentity` |
| `generation` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `gpu` | yes | `'auto' \| 'hardware' \| 'software'` |

### BrowserExecutionTarget

- **Kind**: `type`
- **Signature**: `type BrowserExecutionTarget = | { readonly kind: 'page'; readonly ownerPage: Page; readonly realm: Page } | { readonly kind: 'frame'; readonly ownerPage: Page; readonly realm: Frame; readonly surface…`

### BrowserHostOptions

- **Kind**: `interface`
- **Signature**: `interface BrowserHostOptions { publish? }`

| Member | Required | Type |
|---|---|---|
| `publish` | no | `boolean` |

### BrowserHostResult

- **Kind**: `type`
- **Signature**: `type BrowserHostResult = | { readonly ok: true; readonly value: PreviewHostResult } | { readonly ok: false; readonly error: ToolDomainFailure; readonly artifacts?: readonly ArtifactRef[]; }`

### BrowserLaunchProfile

- **Kind**: `type`
- **Signature**: `type BrowserLaunchProfile = 'development' | 'release'`

### buildCommand

- **Kind**: `function`
- **Signature**: `(options?: BuildOptions, initialSources?: PluginSourceInventory) => Promise<CommandResult<unknown>>`

### BuildOptions

- **Kind**: `interface`
- **Signature**: `interface BuildOptions { htmlHead?; materialProfile?; target?; platform?; arch?; appid?; base?; outDir?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `htmlHead` | no | `string` |
| `materialProfile` | no | `'webgpu-storage'` |
| `target` | no | `'browser' \| 'wechat' \| 'tauri' \| 'native'` |
| `platform` | no | `'windows' \| 'macos' \| 'linux'` |
| `arch` | no | `'x64' \| 'arm64'` |
| `appid` | no | `string` |
| `base` | no | `string` |
| `outDir` | no | `string` |
| `animation` | no | `AnimationPlaybackOptions` |
| `sourcemap` | no | `'hidden'` |

### bundleSingleHtmlEntry

- **Kind**: `function`
- **Signature**: `(distRootInput: string, indexHtml: string, projectRoot?: string) => Promise<CommandResult<SingleHtmlBundle>>`

### callDevKitBackend

- **Kind**: `function`
- **Signature**: `(root: string, operation: string, args?: unknown) => Promise<unknown>`

### CaptureBackend

- **Kind**: `type`
- **Signature**: `type CaptureBackend = 'auto' | 'software' | 'hardware'`

### captureBrowserExecutionSurface

- **Kind**: `function`
- **Signature**: `(execution: BrowserExecutionTarget, deadline: number, extent: { readonly width: number; readonly height: number; }) => Promise<Uint8Array>`

### CapturedRhiTape

- **Kind**: `interface`
- **Signature**: `interface CapturedRhiTape { bytes }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |

### CapturePixelWitness

- **Kind**: `interface`
- **Signature**: `interface CapturePixelWitness { width; height; sampledPixels; lumaMin; lumaMax; lumaRange; varyingPixels; rendered }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `sampledPixels` | yes | `number` |
| `lumaMin` | yes | `number` |
| `lumaMax` | yes | `number` |
| `lumaRange` | yes | `number` |
| `varyingPixels` | yes | `number` |
| `rendered` | yes | `boolean` |

### CarrierProviderService

- **Kind**: `interface`
- **Signature**: `interface CarrierProviderService { endpoint; offer; close }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `offer` | yes | `CarrierOffer` |
| `close` | yes | `() => Promise<void>` |

### CarrierProviderServiceOptions

- **Kind**: `interface`
- **Signature**: `interface CarrierProviderServiceOptions { machine; descriptorDigest; recipeDigest; execute; host? }`

| Member | Required | Type |
|---|---|---|
| `machine` | yes | `CarrierStateMachine` |
| `descriptorDigest` | yes | `string` |
| `recipeDigest` | yes | `string` |
| `execute` | yes | `( request: CarrierExecutionRequest, ) => Promise<ToolTerminal<unknown>> \| ToolTerminal<unknown>` |
| `host` | no | `'127.0.0.1' \| 'localhost'` |

### command

- **Kind**: `function`
- **Signature**: `<TArgs extends Record<string, unknown>>(id: string, title: string, summary: string, execute: (args: TArgs, context: ToolExecutionContext) => Promise<CommandValue>, realm?: ToolRealm, options?: { read…`

### CommandError

- **Kind**: `interface`
- **Signature**: `interface CommandError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### CommandResult

- **Kind**: `type`
- **Signature**: `type CommandResult = | { readonly ok: true; readonly value: T; readonly artifacts?: readonly ArtifactRef[] } | { readonly ok: false; readonly error: CommandError; readonly artifacts?: readonly Artifa…`

### composeBoundHostAssembly

- **Kind**: `function`
- **Signature**: `(binding: DevKitHostBinding, project: HostAssembly) => HostAssembly`

### createAuthenticatedLoopbackService

- **Kind**: `function`
- **Signature**: `(options: AuthenticatedLoopbackServiceOptions) => Promise<AuthenticatedLoopbackService>`

### createAuthenticatedLoopbackTransport

- **Kind**: `function`
- **Signature**: `(options: AuthenticatedLoopbackTransportOptions) => AuthenticatedLoopbackTransport`

### createAuthorContribution

- **Kind**: `function`
- **Signature**: `(projectRoot?: any) => ToolContribution<PluginCreateOptions, unknown>`

### createAuthorInspectContribution

- **Kind**: `function`
- **Signature**: `(projectRoot?: any) => ToolContribution<PluginInspectOptions, unknown>`

### createBrowserCapture

- **Kind**: `function`
- **Signature**: `(root: string, options?: { readonly retainBrowser?: boolean; }) => BrowserCapture`
- **Summary**: `retainBrowser` keeps each launched browser for the owner's next session (a live reload opens a fresh page in the warm browser); `close` releases it.

### createBuildContribution

- **Kind**: `function`
- **Signature**: `(projectRoot?: any, takeInitialSources?: () => PluginSourceInventory | undefined) => ToolContribution<BuildOptions, unknown>`

### createCarrierProviderService

- **Kind**: `function`
- **Signature**: `(options: CarrierProviderServiceOptions) => Promise<CarrierProviderService>`

### createCliRhiDebugOperationContext

- **Kind**: `function`
- **Signature**: `() => RhiDebugOperationContext`

### createDefaultContributions

- **Kind**: `function`
- **Signature**: `(projectRoot?: any, takeInitialSources?: () => PluginSourceInventory | undefined) => (ToolContribution<unknown, unknown> | ToolContribution<BuildOptions, unknown> | ToolContribution<PluginCreateOptio…`

### createDevKitBackend

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: { readonly hostPack?: string; readonly restoreWorkspace?: boolean; readonly signal?: AbortSignal; readonly viewBootstrap?: DevKitBackend["viewBootstrap"]; }) => Promise<…`
- **Summary**: The resident workspace owns domain plugins; a Pack-owned host root remains optional.

### createDevKitWorkspaceProvider

- **Kind**: `function`
- **Signature**: `(options?: DevKitWorkspaceProviderOptions) => EngineWorkspaceProvider`
- **Summary**: Create the DevKit workspace provider used by a real project server.

### createForgeaxDesktopNativeRenderer

- **Kind**: `function`
- **Signature**: `(world: World, assets: AssetRegistry, options?: ForgeaxDesktopNativeRendererOptions) => Result<ForgeaxDesktopNativeRenderer, KernelError>`

### createInitPlan

- **Kind**: `function`
- **Signature**: `(facts: ProjectFacts, sdk?: Pick<SdkManifest, "sdkVersion" | "packages" | "requirements">, embedded?: boolean) => CommandResult<InitPlan>`

### createNodePackProgramHost

- **Kind**: `function`
- **Signature**: `(directory: string) => PackProgramHost`
- **Summary**: Persistent native ESM files.

### createNodePackProgramImports

- **Kind**: `function`
- **Signature**: `(root: string, specifiers?: readonly string[]) => Promise<Readonly<Record<string, PackProgramImport>>>`
- **Summary**: Native Node imports resolve to the same Engine selection as native compilation.

### createOfflineAnalysisContribution

- **Kind**: `function`
- **Signature**: `() => ToolContribution<OfflineAnalysisRequest, OfflineAnalysisResult>`

### createOperationHistoryStore

- **Kind**: `function`
- **Signature**: `(rootInput: string, directoryInput?: string) => Promise<{ root: any; list({ limit, before, }?: { limit?: number; before?: string; }): Promise<OperationHistoryPage>; get: (id: string) => Promise<Opera…`
- **Summary**: Node-owned durable command receipts; no renderer, View, background game, or parallel run authority.

### createOperationHistoryTools

- **Kind**: `function`
- **Signature**: `(defaultRoot?: string) => ToolContribution<unknown, unknown>[]`

### createPackAuthoringContributions

- **Kind**: `function`
- **Signature**: `(projectRoot?: any) => readonly ToolContribution<unknown, unknown>[]`

### createPreviewContribution

- **Kind**: `function`
- **Signature**: `() => ToolContribution<PreviewHostRequest, PreviewHostResult>`

### createPreviewContributions

- **Kind**: `function`
- **Signature**: `() => readonly ToolContribution<unknown, unknown>[]`

### createProjectCatalogueTools

- **Kind**: `function`
- **Signature**: `() => readonly ToolContribution[]`

### createProjectRootContribution

- **Kind**: `function`
- **Signature**: `(projectRoot?: any) => ToolContribution<PluginRootOptions, unknown>`

### createProjectToolCatalogAuthority

- **Kind**: `function`
- **Signature**: `(rootInput: string, descriptors?: readonly ToolDescriptor[]) => ToolCatalogAuthority`

### createRhiDebugOperationContext

- **Kind**: `function`
- **Signature**: `(host: RhiDebugOperationHost) => RhiDebugOperationContext`

### createToolClient

- **Kind**: `function`
- **Signature**: `(options: ToolClientOptions) => Promise<ToolClient>`

### createUnifiedCommandContributions

- **Kind**: `function`
- **Signature**: `(projectRoot?: any) => readonly ToolContribution[]`

### createViteConfig

- **Kind**: `function`
- **Signature**: `(facts: ProjectFacts, command: "serve" | "build", base?: string, options?: { readonly initialSources?: PluginSourceInventory; readonly programDelivery?: "native"; readonly materialProfile?: BuildOpti…`

### currentLiveDevBuild

- **Kind**: `function`
- **Signature**: `() => Promise<string>`
- **Summary**: The build identity of this DevKit, recorded by owners and compared by `dev start`.

### decorateResourcePreviewTerminal

- **Kind**: `function`
- **Signature**: `<TResult>(terminal: ToolTerminal<TResult>) => ToolTerminal<TResult>`

### defaultToolDescriptors

- **Kind**: `const`
- **Signature**: `readonly ToolDescriptor<unknown, unknown>[]`

### describeTool

- **Kind**: `function`
- **Signature**: `(catalog: ToolCatalog, id: string) => ToolCatalogEntry | undefined`

### desktopRenderKernelAddon

- **Kind**: `function`
- **Signature**: `(platform: NodeJS.Platform, arch: string, options?: { readonly required?: boolean | undefined; }) => Promise<DesktopRenderKernelAddonHandle | undefined>`
- **Summary**: Resolves the opt-in native Rust wgpu 30 RenderKernel desktop addon (`forgeax-render-kernel.<platform>-<arch>.node`).

### DesktopRenderKernelAddonHandle

- **Kind**: `interface`
- **Signature**: `interface DesktopRenderKernelAddonHandle { fileName; path; module; read }`

| Member | Required | Type |
|---|---|---|
| `fileName` | yes | `string` |
| `path` | yes | `string` |
| `module` | yes | `string` |
| `read` | yes | `() => Promise<Buffer>` |

### devCommand

- **Kind**: `function`
- **Signature**: `(options?: ProjectCommandOptions) => Promise<CommandResult<unknown>>`

### DevKitBackend

- **Kind**: `interface`
- **Signature**: `interface DevKitBackend { host; root; hostPack?; hostPackageRoot?; viewBootstrap?; assertCurrent }`

| Member | Required | Type |
|---|---|---|
| `host` | yes | `BackendHost` |
| `root` | yes | `string` |
| `hostPack` | no | `string` |
| `hostPackageRoot` | no | `string` |
| `viewBootstrap` | no | `{ readonly viewerUrl: string; readonly publishSource: (url: string) => void; readonly publishFailur…` |
| `assertCurrent` | yes | `() => Promise<void>` |

### devKitBackendStatus

- **Kind**: `function`
- **Signature**: `(rootInput: string, signal?: AbortSignal) => Promise<{ root: any; phase: "stopped"; } | { viewUrl?: undefined; hostPack?: string | undefined; pid: number; root: any; phase: string; } | { viewUrl: str…`

### DevKitHostBinding

- **Kind**: `interface`
- **Signature**: `interface DevKitHostBinding { authoringSourceChanged?; backend; pages?; frontendAssembly?; scenePreviewLighting?; frontendModule?; workspace? }`
- **Summary**: A project server borrows transport and authority; it never disposes the owner.

| Member | Required | Type |
|---|---|---|
| `authoringSourceChanged` | no | `(sourcePath: string) => boolean \| Promise<boolean>` |
| `backend` | yes | `BackendHost` |
| `pages` | no | `DevKitProjectPages` |
| `frontendAssembly` | no | `HostAssembly \| undefined` |
| `scenePreviewLighting` | no | `true \| undefined` |
| `frontendModule` | no | `\| { readonly specifier: string; readonly export?: string; readonly prepare?: string; } \| undefined` |
| `workspace` | no | `{ readonly execution?: 'preview' \| 'game'; readonly sessionId: string; readonly targetId: string; r…` |

### DevKitWorkspaceError

- **Kind**: `class`
- **Signature**: `class DevKitWorkspaceError`
- **Summary**: A structured failure from the one browser-page workspace transport.

### devKitWorkspacePlugin

- **Kind**: `const`
- **Signature**: `{ name: string; inject: string[]; provide: string[]; apply(ctx: Context, options: DevKitWorkspacePluginOptions): void; }`
- **Summary**: Engine domain owner, independent of any product frontend or browser launcher.

### DevKitWorkspacePluginOptions

- **Kind**: `interface`
- **Signature**: `interface DevKitWorkspacePluginOptions { hostBinding; provider?; selection?; runAccess?; authorize? }`

| Member | Required | Type |
|---|---|---|
| `hostBinding` | yes | `DevKitHostBinding` |
| `provider` | no | `EngineWorkspaceProvider` |
| `selection` | no | `ReturnType<typeof createWorkspaceSelection>` |
| `runAccess` | no | `'control' \| 'observe'` |
| `authorize` | no | `(input: { readonly operation: string; readonly args: unknown; readonly caller: ToolExecutionContext…` |

### DevKitWorkspaceProviderOptions

- **Kind**: `interface`
- **Signature**: `interface DevKitWorkspaceProviderOptions { width?; height?; headed?; port?; readyTimeoutMs?; onTargetChanged?; backendFactory?; hostBinding?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `width` | no | `number` |
| `height` | no | `number` |
| `headed` | no | `boolean` |
| `port` | no | `number` |
| `readyTimeoutMs` | no | `number` |
| `onTargetChanged` | no | `() => void \| Promise<void>` |
| `backendFactory` | no | `() => Promise<BackendHost>` |
| `hostBinding` | no | `DevKitHostBinding` |
| `viteServerFactory` | no | `(config: InlineConfig) => Promise<ViteDevServer>` |

### DevKitWorkspaceTargetOptions

- **Kind**: `interface`
- **Signature**: `interface DevKitWorkspaceTargetOptions { sessionId; targetId; width; height; headed }`

| Member | Required | Type |
|---|---|---|
| `sessionId` | yes | `string` |
| `targetId` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `headed` | yes | `boolean` |

### discoverRhiDebugOperations

- **Kind**: `function`
- **Signature**: `() => readonly RhiDebugOperationDescriptor[]`

### doctorCommand

- **Kind**: `function`
- **Signature**: `(options?: ProjectCommandOptions) => Promise<CommandResult<DoctorReport>>`

### ENGINE_BINDING_SCHEMA_VERSION

- **Kind**: `const`
- **Signature**: `"1.0.0"`

### ENGINE_WORKSPACE_CALL_SERVICE

- **Kind**: `const`
- **Signature**: `"engine.workspace.call"`

### ENGINE_WORKSPACE_CAPABILITIES_SERVICE

- **Kind**: `const`
- **Signature**: `"engine.workspace.capabilities"`

### EngineBinding

- **Kind**: `interface`
- **Signature**: `interface EngineBinding { schemaVersion; path }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof ENGINE_BINDING_SCHEMA_VERSION` |
| `path` | yes | `string` |

### EngineBindingCommandOptions

- **Kind**: `interface`
- **Signature**: `interface EngineBindingCommandOptions { path?; dryRun? }`

| Member | Required | Type |
|---|---|---|
| `path` | no | `string` |
| `dryRun` | no | `boolean` |

### EngineBindingMode

- **Kind**: `type`
- **Signature**: `type EngineBindingMode = 'sdk' | 'local'`

### engineDoctorCommand

- **Kind**: `function`
- **Signature**: `(options?: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### EnginePackageStatus

- **Kind**: `interface`
- **Signature**: `interface EnginePackageStatus { name; root; version; entry; built; entryDigest; manifestDigest; runtimeDigest, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `root` | yes | `string` |
| `version` | yes | `string` |
| `entry` | yes | `string \| null` |
| `built` | yes | `boolean` |
| `entryDigest` | yes | `string \| null` |
| `manifestDigest` | yes | `string` |
| `runtimeDigest` | yes | `string` |
| `runtimeFiles` | yes | `readonly EngineRuntimeFile[]` |
| `builtAt` | yes | `string \| null` |

### engineStatusCommand

- **Kind**: `function`
- **Signature**: `(options?: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### EngineStatusReport

- **Kind**: `interface`
- **Signature**: `interface EngineStatusReport { schemaVersion; root; binding; mode; resolved; workspace; projectDependencies; npmCompatible, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof ENGINE_BINDING_SCHEMA_VERSION` |
| `root` | yes | `string` |
| `binding` | yes | `EngineBinding \| null` |
| `mode` | yes | `EngineBindingMode` |
| `resolved` | yes | `{ readonly root: string \| null; readonly version: string \| null; readonly entry: string \| null; rea…` |
| `workspace` | yes | `EngineWorkspaceStatus \| null` |
| `projectDependencies` | yes | `'registry' \| 'workspace' \| 'mixed' \| 'none'` |
| `npmCompatible` | yes | `boolean` |
| `healthy` | yes | `boolean` |
| `next` | yes | `readonly string[]` |
| `diagnostic` | no | `CommandError` |

### engineUnlinkCommand

- **Kind**: `function`
- **Signature**: `(options?: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### engineUseLocalCommand

- **Kind**: `function`
- **Signature**: `(options: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### EngineWorkspaceStatus

- **Kind**: `interface`
- **Signature**: `interface EngineWorkspaceStatus { root; packageCount; builtPackages; missingBuilds; versions; packages; digest; builtAt }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `string` |
| `packageCount` | yes | `number` |
| `builtPackages` | yes | `number` |
| `missingBuilds` | yes | `readonly string[]` |
| `versions` | yes | `readonly string[]` |
| `packages` | yes | `readonly EnginePackageStatus[]` |
| `digest` | yes | `string` |
| `builtAt` | yes | `string \| null` |

### ensureDevKitView

- **Kind**: `function`
- **Signature**: `(rootInput: string, options: { readonly hostPack: string; readonly lifetime?: "clients"; readonly project?: string; readonly startupTimeoutMs?: number | null; readonly signal?: AbortSignal; }) => Pro…`
- **Summary**: Ensure the selected resident backend and its View shell through Engine-owned control.

### ForgeaxDesktopNativeRenderer

- **Kind**: `class`
- **Signature**: `class ForgeaxDesktopNativeRenderer { readAsset(), ensureEcsMesh(), ensureEcsTexture(), ensureOptionalEcsTexture(), registerMaterialCustomShader(), resolveMaterialTextureKeys(), ensureEcsMaterial(), ensureDirtyTransformBuffer() }`
- **Summary**: Drives a real ForgeAX ECS `World` + `AssetRegistry` directly on NativeRenderKernel's dedicated Rust OS render thread (wgpu 30 Metal / DX12 / Vulkan).

### ForgeaxDesktopNativeRendererOptions

- **Kind**: `interface`
- **Signature**: `interface ForgeaxDesktopNativeRendererOptions { ambientColor? }`

| Member | Required | Type |
|---|---|---|
| `ambientColor` | no | `readonly [number, number, number] \| undefined` |

### ForgeaxDesktopNativeStats

- **Kind**: `interface`
- **Signature**: `interface ForgeaxDesktopNativeStats { thread; trackedObjects; cachedMeshes; cachedMaterials; cachedTextures; sceneRevision; framesSubmitted; lastDirtyTransformCount, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `thread` | yes | `NativeThreadStats` |
| `trackedObjects` | yes | `number` |
| `cachedMeshes` | yes | `number` |
| `cachedMaterials` | yes | `number` |
| `cachedTextures` | yes | `number` |
| `sceneRevision` | yes | `number` |
| `framesSubmitted` | yes | `number` |
| `lastDirtyTransformCount` | yes | `number` |
| `lastUpsertCount` | yes | `number` |
| `lastRemoveCount` | yes | `number` |

### hostBindingError

- **Kind**: `function`
- **Signature**: `(reason: string) => never`

### initCommand

- **Kind**: `function`
- **Signature**: `(options?: InitOptions) => Promise<CommandResult<unknown>>`

### InitOptions

- **Kind**: `interface`
- **Signature**: `interface InitOptions { dryRun?; install? }`

| Member | Required | Type |
|---|---|---|
| `dryRun` | no | `boolean` |
| `install` | no | `boolean` |

### inspectEngineWorkspace

- **Kind**: `function`
- **Signature**: `(workspaceInput: string) => Promise<CommandResult<EngineWorkspaceStatus>>`

### KnownProject

- **Kind**: `type`
- **Signature**: `type KnownProject = Readonly<{ root: string; id: string; name: string; lastOpenedAt: string; }>`

### KnownProjectEntry

- **Kind**: `type`
- **Signature**: `type KnownProjectEntry = KnownProject & ( | { readonly availability: 'available' } | { readonly availability: 'unavailable'; readonly failure: CommandError } )`

### KnownProjectError

- **Kind**: `type`
- **Signature**: `type KnownProjectError = | KnownProjectSourceError | Readonly<{ code: 'known-project-store-cleanup-failed'; expected: string; hint: string; detail: Readonly<{ path: string; primary: KnownProjectSourc…`

### KnownProjectErrorCode

- **Kind**: `type`
- **Signature**: `type KnownProjectErrorCode = | 'known-project-store-corrupt' | 'known-project-store-lock-timeout' | 'known-project-directory-invalid' | 'known-project-identity-changed' | 'known-project-store-io' | '…`

### KnownProjectResult

- **Kind**: `type`
- **Signature**: `type KnownProjectResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: KnownProjectError | CommandError }`

### KnownProjectStoreError

- **Kind**: `class`
- **Signature**: `class KnownProjectStoreError`

### knownProjectStorePath

- **Kind**: `function`
- **Signature**: `(env?: NodeJS.ProcessEnv, platform?: any) => any`

### linkSingleHtmlModules

- **Kind**: `function`
- **Signature**: `(resources: readonly SingleHtmlBundleArtifact[]) => SingleHtmlBundleArtifact[]`
- **Summary**: Relocate native static ESM specifiers; execution and live bindings remain browser-owned.

### listKnownProjects

- **Kind**: `function`
- **Signature**: `({ path, }?: { path?: string; }) => Promise<KnownProjectResult<readonly KnownProjectEntry[]>>`

### listTools

- **Kind**: `function`
- **Signature**: `(catalog: ToolCatalog) => readonly ToolCatalogEntry[]`

### LiveDevBackend

- **Kind**: `type`
- **Signature**: `type LiveDevBackend = 'auto' | 'hardware' | 'software'`

### liveDevControl

- **Kind**: `function`
- **Signature**: `(rootInput: string, operation: Exclude<LiveOperation, "status">, value?: unknown, options?: { readonly snapshot?: boolean; readonly requestTimeoutMs?: number; readonly signal?: AbortSignal; }) => Pro…`

### LiveDevDaemonOptions

- **Kind**: `interface`
- **Signature**: `interface LiveDevDaemonOptions { snapshot?; signal?; onReady?; headless?; backend?; workers?; animation?; rhiCapture?, … (+2) }`
- **Summary**: Optional process-local carrier injection for an embedding Engine owner.

| Member | Required | Type |
|---|---|---|
| `snapshot` | no | `boolean` |
| `signal` | no | `AbortSignal` |
| `onReady` | no | `(status: LiveDevStatus) => void` |
| `headless` | no | `boolean` |
| `backend` | no | `LiveDevBackend` |
| `workers` | no | `ExecutionWorkersOptions` |
| `animation` | no | `AnimationPlaybackOptions` |
| `rhiCapture` | no | `boolean` |
| `carrier` | no | `BrowserCarrierAdapter` |
| `carrierRun` | no | `BrowserCarrierRunIdentity` |

### liveDevStatus

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: { readonly snapshot?: boolean; }, requestTimeoutMs?: number) => Promise<unknown>`

### LiveDevStatus

- **Kind**: `interface`
- **Signature**: `interface LiveDevStatus { schemaVersion; inputVersion?; runId?; root; endpoint; pid; generation; revision, … (+18) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `inputVersion` | no | `string` |
| `runId` | no | `string` |
| `root` | yes | `string` |
| `endpoint` | yes | `string` |
| `pid` | yes | `number` |
| `generation` | yes | `number` |
| `revision` | yes | `string` |
| `loadId` | yes | `string` |
| `phase` | yes | `'starting' \| 'ready' \| 'waiting' \| 'reloading' \| 'failed' \| 'stopped'` |
| `url` | yes | `string \| undefined` |
| `unfinishedEval` | yes | `boolean` |
| `frameId` | yes | `number \| undefined` |
| `worldIdentity` | yes | `string \| undefined` |
| `workers` | yes | `ExecutionSelection \| undefined` |
| `execution` | no | `ExecutionReport \| undefined` |
| `backendRequested` | yes | `LiveDevBackend` |
| `backend` | yes | `'hardware' \| 'software' \| 'unknown'` |
| `fallbackReason` | yes | `string \| undefined` |
| `carrier` | yes | `'private-browser' \| 'borrowed'` |
| `carrierTarget` | yes | `BrowserCarrierTarget \| undefined` |
| `carrierFallbackReason` | yes | `string \| undefined` |
| `headless` | yes | `boolean` |
| `bridgeConnected` | yes | `boolean` |
| `rhiCapture` | yes | `boolean` |
| `error` | yes | `string \| undefined` |

### loadToolCatalog

- **Kind**: `function`
- **Signature**: `(authority: ToolCatalogAuthority, descriptors?: readonly ToolDescriptor[]) => Promise<ToolCatalogLoadResult>`

### materializeToolCatalog

- **Kind**: `function`
- **Signature**: `{ <TArgs, TResult>(contributions: readonly ToolContribution<TArgs, TResult>[], authority: ToolCatalogAuthority): ToolCatalog; (contributions: readonly unknown[], authority: ToolCatalogAuthority): Too…`

### materializeToolDescriptorCatalog

- **Kind**: `function`
- **Signature**: `(descriptors: readonly ToolDescriptor[], authority: ToolCatalogAuthority) => ToolCatalog`

### newCommand

- **Kind**: `function`
- **Signature**: `(options?: NewOptions) => Promise<CommandResult<unknown>>`

### NewOptions

- **Kind**: `interface`
- **Signature**: `interface NewOptions { dryRun?; template?; id?; name?; packageName? }`

| Member | Required | Type |
|---|---|---|
| `dryRun` | no | `boolean` |
| `template` | no | `string` |
| `id` | no | `string` |
| `name` | no | `string` |
| `packageName` | no | `string` |

### OfflineAnalysisRequest

- **Kind**: `interface`
- **Signature**: `interface OfflineAnalysisRequest { manifest; required? }`

| Member | Required | Type |
|---|---|---|
| `manifest` | yes | `PreviewArtifactManifest \| ToolArtifactManifest` |
| `required` | no | `readonly (PreviewArtifactRole \| ToolEvidenceKind)[]` |

### OfflineAnalysisResult

- **Kind**: `interface`
- **Signature**: `interface OfflineAnalysisResult { runId; captureId; artifacts }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `captureId` | yes | `string` |
| `artifacts` | yes | `readonly { readonly kind: string; readonly digest: string }[]` |

### OperationHistoryEntry

- **Kind**: `interface`
- **Signature**: `interface OperationHistoryEntry { schemaVersion; id; root; operation; startedAt; completedAt?; durationMs?; state, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `1` |
| `id` | yes | `string` |
| `root` | yes | `string` |
| `operation` | yes | `string` |
| `startedAt` | yes | `string` |
| `completedAt` | no | `string` |
| `durationMs` | no | `number` |
| `state` | yes | `'running' \| 'succeeded' \| 'failed'` |
| `args` | yes | `JsonValue` |
| `result` | no | `JsonValue` |
| `failure` | no | `JsonValue` |
| `artifacts` | yes | `(ArtifactRef & { available: boolean; unavailableReason?: string })[]` |

### OperationHistoryPage

- **Kind**: `interface`
- **Signature**: `interface OperationHistoryPage { root; items; nextCursor? }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `string` |
| `items` | yes | `OperationHistorySummary[]` |
| `nextCursor` | no | `string` |

### OperationHistorySummary

- **Kind**: `type`
- **Signature**: `type OperationHistorySummary = Omit< OperationHistoryEntry, 'args' | 'result' | 'failure' | 'artifacts' > & { artifactCount: number; imageCount: number }`

### packageCommand

- **Kind**: `function`
- **Signature**: `(options?: PackageOptions) => Promise<CommandResult<unknown>>`

### PackageFormat

- **Kind**: `type`
- **Signature**: `type PackageFormat = 'web-zip' | 'single-html' | 'tauri' | 'native'`

### packageFormatError

- **Kind**: `function`
- **Signature**: `(format: string) => CommandResult<never>`

### PackageOptions

- **Kind**: `interface`
- **Signature**: `interface PackageOptions { output?; format?; platform?; arch?; publisher?; version?; channel?; nodeDist?, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `output` | no | `string` |
| `format` | no | `PackageFormat` |
| `platform` | no | `TauriPlatform` |
| `arch` | no | `'x64' \| 'arm64'` |
| `publisher` | no | `string` |
| `version` | no | `string` |
| `channel` | no | `string` |
| `nodeDist` | no | `string` |
| `vcRuntime` | no | `string` |
| `signThumbprint` | no | `string` |
| `signStore` | no | `'user' \| 'machine'` |
| `timestampUrl` | no | `string` |
| `bundleId` | no | `string` |
| `signIdentity` | no | `string` |
| `notaryKeychainProfile` | no | `string` |
| `prepareOnly` | no | `boolean` |
| `compress` | no | `boolean` |

### packageOutputError

- **Kind**: `function`
- **Signature**: `(output: string, format: "web-zip" | "single-html") => CommandResult<never>`

### packAuthoringToolDescriptors

- **Kind**: `const`
- **Signature**: `readonly ToolDescriptor<PackAuthoringOperation, unknown>[]`

### PackProgramHostFactory

- **Kind**: `type`
- **Signature**: `type PackProgramHostFactory = ( imports: Readonly<Record<string, PackProgramImport>>, loadImport: (specifier: string) => Promise<Readonly<Record<string, unknown>>>, ) => PackProgramHost`
- **Summary**: A realm host borrows the executing Engine's actual module namespaces.

### PLAY_CONTEXT_REFERENCE

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof PlayContext, string>>`

### PlayAdvanceOptions

- **Kind**: `interface`
- **Signature**: `interface PlayAdvanceOptions { stepSeconds?; render?; read? }`

| Member | Required | Type |
|---|---|---|
| `stepSeconds` | no | `number` |
| `render` | no | `boolean` |
| `read` | no | `string` |

### PlayClockReport

- **Kind**: `interface`
- **Signature**: `interface PlayClockReport {  }`
- **Summary**: The page clock of a `--time-scale` run, read when the script ended.

### playCommand

- **Kind**: `function`
- **Signature**: `(options: PlayOptions, run?: { readonly signal?: AbortSignal; readonly sessionHost?: PlaySessionHost; }) => Promise<CommandResult<unknown>>`
- **Summary**: Runs one playthrough module against a temporary development runtime and a private sandboxed browser, then applies the runtime verification gate to the final frame.

### PlayContext

- **Kind**: `interface`
- **Signature**: `interface PlayContext { page; signal; release; step; state; waitFor; advance; keyboard, … (+4) }`
- **Summary**: The helper passed to a playthrough module's default export.

| Member | Required | Type |
|---|---|---|
| `page` | yes | `Page` |
| `signal` | yes | `AbortSignal` |
| `release` | yes | `boolean` |
| `step` | yes | `(name: string, run: () => Promise<T> \| T, options?: PlayStepOptions) => Promise<T>` |
| `state` | yes | `(read?: string) => Promise<T>` |
| `waitFor` | yes | `(predicate: (state: T) => boolean, options?: PlayWaitOptions) => Promise<T>` |
| `advance` | yes | `(seconds: number, options?: PlayAdvanceOptions) => Promise<T>` |
| `keyboard` | yes | `{ press(key: string): Promise<void>; hold<T = unknown>( keys: string \| readonly string[], until: nu…` |
| `mouse` | yes | `{ click( at: PlayPoint, options?: { readonly button?: 'left' \| 'right' \| 'middle' }, ): Promise<voi…` |
| `wait` | yes | `(ms: number) => Promise<void>` |
| `screenshot` | yes | `(name: string) => Promise<PlayScreenshot>` |
| `reload` | yes | `() => Promise<void>` |

### PlayErrorCode

- **Kind**: `type`
- **Signature**: `type PlayErrorCode = | 'play-script-invalid' | 'play-not-ready' | 'play-step-failed' | 'play-timeout' | 'play-runtime-failed'`
- **Summary**: Closed failure codes of `forgeax project play`.

### PlayFailure

- **Kind**: `type`
- **Signature**: `type PlayFailure = { readonly message: string; readonly step?: string; readonly action?: string; readonly screenshot?: string; readonly rerunFrom?: string; readonly stepWithoutSetup?: string; readonl…`
- **Summary**: One closed failure: `reason` narrows per `code`.

### PlayNotReadyReason

- **Kind**: `type`
- **Signature**: `type PlayNotReadyReason = | 'session-failed' | 'startup-failed' | 'input-closed' | 'busy' | 'lock-unavailable' | 'session-unavailable' | 'release-missing' | 'release-invalid'`
- **Summary**: `busy`: another play of the project held its lock for the whole wait; `lock-unavailable`: the lock file could not be created or inspected.

### PlayOptions

- **Kind**: `interface`
- **Signature**: `interface PlayOptions { script?; backend?; headless?; viewports?; requireUi?; timeoutMs?; from?; steps?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `script` | no | `string` |
| `backend` | no | `CaptureBackend` |
| `headless` | no | `boolean` |
| `viewports` | no | `string` |
| `requireUi` | no | `boolean` |
| `timeoutMs` | no | `number` |
| `from` | no | `string` |
| `steps` | no | `string` |
| `timeScale` | no | `number` |
| `detail` | no | `boolean` |
| `progress` | no | `boolean` |
| `session` | no | `boolean` |
| `release` | no | `boolean` |
| `dist` | no | `string` |
| `headers` | no | `ReleaseHeaders` |

### PlayPoint

- **Kind**: `type`
- **Signature**: `type PlayPoint = | readonly [x: number, y: number] | { readonly x: number; readonly y: number }`
- **Summary**: Canvas-normalized point: `[0, 0]` is the canvas top-left corner, `[1, 1]` its bottom-right.

### PlayReport

- **Kind**: `interface`
- **Signature**: `interface PlayReport { schemaVersion; passed; mode; dist?; headers?; externalRequests?; root; script, … (+22) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.1.0'` |
| `passed` | yes | `boolean` |
| `mode` | yes | `'private' \| 'session' \| 'release'` |
| `dist` | no | `string` |
| `headers` | no | `ReleaseHeaders` |
| `externalRequests` | no | `readonly string[]` |
| `root` | yes | `string` |
| `script` | yes | `string` |
| `outputDir` | yes | `string` |
| `report` | yes | `string` |
| `captureReport` | no | `string` |
| `url` | no | `string` |
| `backend` | no | `string` |
| `timings` | yes | `{ readonly lockMs?: number; readonly openMs?: number; readonly readyMs?: number; readonly scriptMs?…` |
| `steps` | yes | `readonly PlayStepRecord[]` |
| `screenshots` | yes | `readonly PlayScreenshot[]` |
| `viewports` | yes | `readonly string[]` |
| `returned` | no | `unknown` |
| `state` | no | `unknown` |
| `execution` | no | `ExecutionHealth \| 'unavailable'` |
| `rendererError` | no | `CaptureRendererError` |
| `errors` | yes | `{ readonly console: readonly string[]; readonly page: readonly string[]; readonly inputWarnings: nu…` |
| `warnings` | no | `readonly PlayWarning[]` |
| `log` | yes | `readonly string[]` |
| `range` | no | `PlayStepRange` |
| `timeScale` | no | `number` |
| `clock` | no | `PlayClockReport` |
| `final` | no | `false` |
| `nonFinal` | no | `readonly string[]` |
| `failure` | no | `PlayFailure` |

### PlayRuntimeCheck

- **Kind**: `type`
- **Signature**: `type PlayRuntimeCheck = | 'fatal' | 'renderer-error' | 'browser-errors' | 'flat-canvas' | 'ui-missing' | 'execution-unhealthy' | 'execution-unavailable' | 'final-frame-timeout' | 'external-request'`
- **Summary**: The first final runtime check that failed after a passing script.

### PlayScreenshot

- **Kind**: `interface`
- **Signature**: `interface PlayScreenshot { name; path; rendered; digest }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `path` | yes | `string` |
| `rendered` | yes | `boolean` |
| `digest` | yes | `string` |

### PlayScript

- **Kind**: `type`
- **Signature**: `type PlayScript = (play: PlayContext) => unknown`

### PlayScriptInvalidReason

- **Kind**: `type`
- **Signature**: `type PlayScriptInvalidReason = 'missing' | 'import-failed' | 'no-default-export'`

### PlayStepFailureReason

- **Kind**: `type`
- **Signature**: `type PlayStepFailureReason = | 'script-error' | 'wait-timeout' | 'state-unavailable' | 'advance-invalid' | 'advance-failed' | 'setup-missing' | 'range-unmatched' | 'clock-failed'`
- **Summary**: Why a playthrough step threw; `script-error` covers assertions and any other script throw.

### PlayStepOptions

- **Kind**: `interface`
- **Signature**: `interface PlayStepOptions { setup? }`

| Member | Required | Type |
|---|---|---|
| `setup` | no | `(play: PlayContext) => unknown` |

### PlayStepRange

- **Kind**: `interface`
- **Signature**: `interface PlayStepRange { from; to? }`
- **Summary**: A run of consecutive top-level steps: `from` and `to` each name a step or give its 1-based position among the top-level `play.step` calls; `to` defaults to the last.

| Member | Required | Type |
|---|---|---|
| `from` | yes | `string` |
| `to` | no | `string` |

### PlayWaitOptions

- **Kind**: `interface`
- **Signature**: `interface PlayWaitOptions { read?; timeoutMs? }`

| Member | Required | Type |
|---|---|---|
| `read` | no | `string` |
| `timeoutMs` | no | `number` |

### PlayWarning

- **Kind**: `interface`
- **Signature**: `interface PlayWarning { kind; count; screenshots; message; others? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `count` | yes | `number` |
| `screenshots` | yes | `readonly string[]` |
| `message` | yes | `string` |
| `others` | no | `readonly string[]` |

### pluginCreateCommand

- **Kind**: `function`
- **Signature**: `(options: PluginCreateOptions) => Promise<CommandResult<unknown>>`

### PluginCreateOptions

- **Kind**: `interface`
- **Signature**: `interface PluginCreateOptions { path; module?; export?; packageId?; sourceKey?; config?; dryRun? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `module` | no | `string` |
| `export` | no | `string` |
| `packageId` | no | `string` |
| `sourceKey` | no | `string` |
| `config` | no | `unknown` |
| `dryRun` | no | `boolean` |

### pluginInspectCommand

- **Kind**: `function`
- **Signature**: `(options?: PluginInspectOptions) => Promise<CommandResult<unknown>>`

### PluginInspectOptions

- **Kind**: `interface`
- **Signature**: `interface PluginInspectOptions { guid? }`

| Member | Required | Type |
|---|---|---|
| `guid` | no | `string` |

### pluginMigrateCommand

- **Kind**: `function`
- **Signature**: `(options: PluginMigrationOptions) => Promise<CommandResult<unknown>>`

### pluginMigrationDescriptor

- **Kind**: `const`
- **Signature**: `ToolDescriptor<PluginMigrationOptions, unknown>`

### PluginMigrationOptions

- **Kind**: `interface`
- **Signature**: `interface PluginMigrationOptions { output }`

| Member | Required | Type |
|---|---|---|
| `output` | yes | `string` |

### pluginRootCommand

- **Kind**: `function`
- **Signature**: `(options: PluginRootOptions) => Promise<CommandResult<unknown>>`
- **Summary**: Replaces one root reference.

### PluginRootOptions

- **Kind**: `interface`
- **Signature**: `interface PluginRootOptions { realm; guid; dryRun? }`

| Member | Required | Type |
|---|---|---|
| `realm` | yes | `keyof GameProjectRoots` |
| `guid` | yes | `string \| null` |
| `dryRun` | no | `boolean` |

### PreviewCarrierRoute

- **Kind**: `interface`
- **Signature**: `interface PreviewCarrierRoute { lookup; lease; started; execute; exit; now? }`

| Member | Required | Type |
|---|---|---|
| `lookup` | yes | `() => CarrierOffer \| undefined` |
| `lease` | yes | `(request: CarrierLeaseRequest) => CarrierResult<{ readonly leaseId: string }>` |
| `started` | yes | `(leaseId: string) => CarrierResult<CarrierState>` |
| `execute` | yes | `( leaseId: string, request: Omit<PreviewHostRequest, 'carrier'>, context: Pick<ToolExecutionContext…` |
| `exit` | yes | `(leaseId: string) => CarrierResult<CarrierState>` |
| `now` | no | `() => number` |

### previewCommand

- **Kind**: `function`
- **Signature**: `(options?: PreviewOptions) => Promise<CommandResult<unknown>>`
- **Summary**: Start static dist preview under one DevKit plugin and verify its manifest first.

### PreviewHostRequest

- **Kind**: `interface`
- **Signature**: `interface PreviewHostRequest { recipe; projectRoot?; carrier? }`

| Member | Required | Type |
|---|---|---|
| `recipe` | yes | `ToolPreviewRecipeOptions` |
| `projectRoot` | no | `string` |
| `carrier` | no | `PreviewCarrierRoute` |

### PreviewHostResult

- **Kind**: `interface`
- **Signature**: `interface PreviewHostResult { actualCarrier; backendRequested?; backendObserved?; backendFallbackReason?; carrierTarget?; carrierFallbackReason?; capabilityFailure? }`
- **Summary**: The browser run result plus the host-observed carrier and backend lane.

| Member | Required | Type |
|---|---|---|
| `actualCarrier` | yes | `'headless-private' \| 'headed-private' \| 'visible-consumer'` |
| `backendRequested` | no | `CaptureBackend` |
| `backendObserved` | no | `CaptureBackendObserved` |
| `backendFallbackReason` | no | `string` |
| `carrierTarget` | no | `BrowserCarrierTarget` |
| `carrierFallbackReason` | no | `string` |
| `capabilityFailure` | no | `ToolDomainFailure` |

### PreviewHostRunner

- **Kind**: `type`
- **Signature**: `type PreviewHostRunner = ( request: PreviewHostRequest, context: ToolExecutionContext, ) => Promise< | { readonly ok: true; readonly value: PreviewHostResult } | { readonly ok: false; readonly error:…`

### previewOfflineAnalysisDescriptor

- **Kind**: `const`
- **Signature**: `ToolDescriptor<OfflineAnalysisRequest, OfflineAnalysisResult>`

### PreviewOptions

- **Kind**: `interface`
- **Signature**: `interface PreviewOptions { dist? }`

| Member | Required | Type |
|---|---|---|
| `dist` | no | `string` |

### previewRunDescriptor

- **Kind**: `const`
- **Signature**: `ToolDescriptor<PreviewHostRequest, PreviewHostResult>`

### projectBuildDescriptor

- **Kind**: `const`
- **Signature**: `ToolDescriptor<BuildOptions, unknown>`

### projectCatalogueOperations

- **Kind**: `const`
- **Signature**: `{ list: () => Promise<KnownProjectResult<readonly KnownProjectEntry[]>>; register: (path: unknown) => Promise<KnownProjectResult<Readonly<{ root: string; id: string; name: string; lastOpenedAt: strin…`

### ProjectCommandOptions

- **Kind**: `interface`
- **Signature**: `interface ProjectCommandOptions { root?; json?; port?; viewportDebugView? }`

| Member | Required | Type |
|---|---|---|
| `root` | no | `string` |
| `json` | no | `boolean` |
| `port` | no | `number` |
| `viewportDebugView` | no | `boolean` |

### ProjectDirectoryEntry

- **Kind**: `type`
- **Signature**: `type ProjectDirectoryEntry = Readonly<{ path: string; name: string; hasForgeManifest: boolean; }>`

### ProjectDirectoryListing

- **Kind**: `type`
- **Signature**: `type ProjectDirectoryListing = Readonly<{ path: string; parent: string | null; directories: readonly ProjectDirectoryEntry[]; }>`

### ProjectFacts

- **Kind**: `interface`
- **Signature**: `interface ProjectFacts { root; id; name; roots; startupTimeoutMs?; frameTimeoutMs?; pointShadows?; shaderPublication?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `string` |
| `id` | yes | `string` |
| `name` | yes | `string` |
| `roots` | yes | `GameProjectRoots` |
| `startupTimeoutMs` | no | `number \| null` |
| `frameTimeoutMs` | no | `number \| null` |
| `pointShadows` | no | `true` |
| `shaderPublication` | no | `'compiled' \| 'source'` |
| `assetRoots` | yes | `readonly string[]` |
| `assetLibraries` | yes | `readonly ProjectAssetLibrary[]` |
| `packageJson` | yes | `Readonly<Record<string, unknown>>` |

### projectLintCommand

- **Kind**: `function`
- **Signature**: `(options?: ProjectCommandOptions) => Promise<ProjectLintResult>`

### ProjectLintDiagnostic

- **Kind**: `interface`
- **Signature**: `interface ProjectLintDiagnostic { ruleId; ownerPath; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `ruleId` | yes | `ProjectLintRuleId` |
| `ownerPath` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### ProjectLintError

- **Kind**: `interface`
- **Signature**: `interface ProjectLintError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'project-lint-failed'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly root: string; readonly diagnostics: readonly ProjectLintDiagnostic[]; }` |

### ProjectLintReport

- **Kind**: `interface`
- **Signature**: `interface ProjectLintReport { root }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `string` |

### ProjectLintResult

- **Kind**: `type`
- **Signature**: `type ProjectLintResult = | { readonly ok: true; readonly value: ProjectLintReport } | { readonly ok: false; readonly error: ProjectLintError }`

### ProjectLintRuleId

- **Kind**: `type`
- **Signature**: `type ProjectLintRuleId = | 'project-legacy-field' | 'project-schema-invalid' | 'project-reader-error' | 'project-realm-invalid' | 'project-ownership-orphan'`

### ProjectOwnershipGraph

- **Kind**: `interface`
- **Signature**: `interface ProjectOwnershipGraph { ownership; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `ownership` | yes | `readonly ProjectOwnershipNode[]` |
| `diagnostics` | yes | `readonly ProjectLintDiagnostic[]` |

### ProjectOwnershipNode

- **Kind**: `interface`
- **Signature**: `interface ProjectOwnershipNode { module; ownerPath; realm; source }`

| Member | Required | Type |
|---|---|---|
| `module` | yes | `string` |
| `ownerPath` | yes | `string` |
| `realm` | yes | `PluginBuildTarget` |
| `source` | yes | `'plugin-asset'` |

### publishFailedPreviewCapture

- **Kind**: `function`
- **Signature**: `(projectRoot: string, runId: string, capture: ToolPreviewCaptureResult) => Promise<readonly ArtifactRef[]>`
- **Summary**: A failed replay still owns the real capture evidence; it has no successful preview manifest.

### publishPreviewArtifacts

- **Kind**: `function`
- **Signature**: `(projectRoot: string, runId: string, result: PreviewHostResult, reportInput?: ResourcePreviewReportInput) => Promise<PreviewHostResult>`

### readEngineBinding

- **Kind**: `function`
- **Signature**: `(rootInput?: any) => Promise<CommandResult<EngineBinding | null>>`

### readProjectFacts

- **Kind**: `function`
- **Signature**: `(rootInput?: any) => Promise<CommandResult<ProjectFacts>>`

### rebuildToolCatalog

- **Kind**: `function`
- **Signature**: `<TArgs, TResult>(contributions: readonly ToolContribution<TArgs, TResult>[], current: ToolCatalog | undefined, authority: ToolCatalogAuthority) => ToolCatalog`

### recoverRhiDebugError

- **Kind**: `function`
- **Signature**: `(error: RhiDebugError) => string`

### registerKnownProject

- **Kind**: `function`
- **Signature**: `(root: string, options?: { path?: string; }) => Promise<KnownProjectResult<KnownProject>>`

### rememberKnownProject

- **Kind**: `function`
- **Signature**: `(project: ValidatedProject, { path }?: { path?: string; }) => Promise<KnownProjectResult<KnownProject>>`
- **Summary**: Publish facts already validated by the project owner; no runtime/session state is stored.

### removeLiveDevSession

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: { readonly snapshot?: boolean; }) => Promise<void>`

### renderRhiDebugHelp

- **Kind**: `function`
- **Signature**: `() => string`

### ReplayBackendLease

- **Kind**: `interface`
- **Signature**: `interface ReplayBackendLease { release; adapterInfo?; timestampQuantization? }`
- **Summary**: A replay backend the operation owns; `release` ends the fresh device after replay.

| Member | Required | Type |
|---|---|---|
| `release` | yes | `() => void` |
| `adapterInfo` | no | `ReplayAdapterInfo` |
| `timestampQuantization` | no | `TimestampQuantization` |

### resolveProjectPort

- **Kind**: `function`
- **Signature**: `(port: number | undefined) => ProjectPortOptions`

### ResourcePreviewReportInput

- **Kind**: `interface`
- **Signature**: `interface ResourcePreviewReportInput { snapshot; subject; presentation; oracle }`

| Member | Required | Type |
|---|---|---|
| `snapshot` | yes | `SnapshotRef` |
| `subject` | yes | `ResourcePreviewReport['subject']` |
| `presentation` | yes | `ResourcePreviewReport['presentation']` |
| `oracle` | yes | `ResourcePreviewReport['oracle']` |

### retainBackendLifetime

- **Kind**: `function`
- **Signature**: `(root: string) => Promise<{ close(): Promise<void>; }>`

### retryable

- **Kind**: `function`
- **Signature**: `(outcome: LiveOutcome, operation: string, args: Record<string, unknown>) => boolean`
- **Summary**: A rejection is retried only when repeating it cannot duplicate an effect or change its target: an unadmitted request never touched the instance, and an admitted observation that names no revision targ

### RHI_DEBUG_OPERATION_MANIFEST

- **Kind**: `const`
- **Signature**: `RhiDebugOperationManifest`

### RhiCaptureFrameValue

- **Kind**: `interface`
- **Signature**: `interface RhiCaptureFrameValue { kind; digest; bytes; source?; path? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `typeof RHI_TAPE_ARTIFACT_KIND` |
| `digest` | yes | `string` |
| `bytes` | yes | `Uint8Array` |
| `source` | no | `string` |
| `path` | no | `string` |

### RhiDebugOperationContext

- **Kind**: `interface`
- **Signature**: `interface RhiDebugOperationContext { captureFrame; readArtifact; createReplayBackend?; writeFile? }`

| Member | Required | Type |
|---|---|---|
| `captureFrame` | yes | `( input?: RhiCaptureInput, ) => Promise<Result<CapturedRhiTape, RhiDebugError>>` |
| `readArtifact` | yes | `(artifact: ArtifactRef) => Promise<CommandResult<Uint8Array>>` |
| `createReplayBackend` | no | `(tape: V7Tape) => Promise<CommandResult<ReplayBackendLease>>` |
| `writeFile` | no | `(path: string, bytes: Uint8Array) => Promise<CommandResult<string>>` |

### RhiDebugOperationDescriptor

- **Kind**: `interface`
- **Signature**: `interface RhiDebugOperationDescriptor { name; summary; inputSchema; outputSchema; recoveryCodes }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `RhiDebugOperationName` |
| `summary` | yes | `string` |
| `inputSchema` | yes | `ToolJsonSchema` |
| `outputSchema` | yes | `ToolJsonSchema` |
| `recoveryCodes` | yes | `readonly string[]` |

### RhiDebugOperationInput

- **Kind**: `type`
- **Signature**: `type RhiDebugOperationInput = RhiOperationContracts[Name][0]`

### RhiDebugOperationName

- **Kind**: `type`
- **Signature**: `type RhiDebugOperationName = keyof RhiOperationContracts`

### RhiDebugOperationOutput

- **Kind**: `type`
- **Signature**: `type RhiDebugOperationOutput = RhiOperationContracts[Name][1]`

### RhiInspectInput

- **Kind**: `interface`
- **Signature**: `interface RhiInspectInput { artifact; workIndex; fields?; buffer? }`

| Member | Required | Type |
|---|---|---|
| `artifact` | yes | `ArtifactRef` |
| `workIndex` | yes | `number` |
| `fields` | no | `readonly InspectField[]` |
| `buffer` | no | `{ readonly resourceId: string; readonly layout: BufferRecordLayout; readonly first: number; readonl…` |

### RhiInspectOutput

- **Kind**: `interface`
- **Signature**: `interface RhiInspectOutput { artifact; inspection; bufferRecords? }`

| Member | Required | Type |
|---|---|---|
| `artifact` | yes | `ArtifactRef` |
| `inspection` | yes | `Omit<WorkInspection, 'outputs'> & { readonly outputs?: readonly RhiInspectOutputRead[]; }` |
| `bufferRecords` | no | `BufferRecords` |

### RhiSummaryInput

- **Kind**: `interface`
- **Signature**: `interface RhiSummaryInput { artifact; passes?; label? }`

| Member | Required | Type |
|---|---|---|
| `artifact` | yes | `ArtifactRef` |
| `passes` | no | `boolean` |
| `label` | no | `string` |

### RhiSummaryOutput

- **Kind**: `interface`
- **Signature**: `interface RhiSummaryOutput { artifact; summary }`

| Member | Required | Type |
|---|---|---|
| `artifact` | yes | `ArtifactRef` |
| `summary` | yes | `FrameSummary \| RhiPassesSummary` |

### runBrowserPreviewHost

- **Kind**: `function`
- **Signature**: `(projectRoot: string, recipe: ToolPreviewRecipe, snapshot: SnapshotRef, runId: string, signal: AbortSignal, bootstrapRoot?: BootstrapRoot, resource?: ToolPreviewResourceRequest, options?: BrowserHost…`

### runBrowserResourcePreviewHost

- **Kind**: `function`
- **Signature**: `(projectRoot: string, recipe: ToolPreviewRecipe, snapshot: SnapshotRef, runId: string, signal: AbortSignal, resource: ToolPreviewResourceRequest, options?: BrowserHostOptions) => Promise<BrowserHostR…`

### runCarrierPreviewRoute

- **Kind**: `function`
- **Signature**: `<T>(presentation: ToolPreviewRecipeOptions["presentation"], carrier: PreviewCarrierRoute | undefined, executePrivate: () => Promise<PreviewRouteResult<T>>, executeConsumer?: (leaseId: string) => Prom…`

### runGenericTool

- **Kind**: `function`
- **Signature**: `(runtime: ToolRuntime, id: string, encodedArgs: string) => Promise<ToolTerminal<unknown>>`

### runLibraryTool

- **Kind**: `function`
- **Signature**: `<TArgs, TResult>(contribution: ToolContribution<TArgs, TResult>, args: TArgs, options?: ToolRunOptions) => Promise<ToolTerminal<TResult>>`

### runLiveDevDaemon

- **Kind**: `function`
- **Signature**: `(rootInput: string, port: number, sessionFile?: string | undefined, options?: LiveDevDaemonOptions) => Promise<void>`

### runLiveProjectProcess

- **Kind**: `function`
- **Signature**: `(rootInput: string, generationInput: string, projectPortInput?: string) => Promise<void>`
- **Summary**: Internal dev resource entry; it is never a public command.

### runNamedTool

- **Kind**: `function`
- **Signature**: `(runtime: ToolRuntime, id: string, args: unknown) => Promise<ToolTerminal<unknown>>`

### runPreviewHost

- **Kind**: `const`
- **Signature**: `PreviewHostRunner`

### runRhiDebugOperation

- **Kind**: `function`
- **Signature**: `{ <Name extends RhiDebugOperationName>(name: Name, input: RhiDebugOperationInput<NoInfer<Name>>, context: RhiDebugOperationContext): Promise<CommandResult<RhiDebugOperationOutput<Name>>>; (name: RhiD…`

### runUnifiedCli

- **Kind**: `function`
- **Signature**: `(argv: readonly string[], options?: UnifiedCliOptions) => Promise<UnifiedCliResult>`

### sdkInstallCommand

- **Kind**: `function`
- **Signature**: `(options: SdkInstallOptions) => Promise<CommandResult<unknown>>`

### ServiceWireHandler

- **Kind**: `type`
- **Signature**: `type ServiceWireHandler = ( request: ServiceWireRequest, ) => Promise<ToolTerminal<unknown>> | ToolTerminal<unknown>`

### ServiceWireRequest

- **Kind**: `interface`
- **Signature**: `interface ServiceWireRequest { descriptorDigest; recipeDigest; args }`

| Member | Required | Type |
|---|---|---|
| `descriptorDigest` | yes | `string` |
| `recipeDigest` | yes | `string` |
| `args` | yes | `JsonValue` |

### shaderCheckCommand

- **Kind**: `function`
- **Signature**: `(options?: ShaderCheckOptions) => Promise<CommandResult<unknown>>`

### ShaderCheckOptions

- **Kind**: `interface`
- **Signature**: `interface ShaderCheckOptions { path? }`

| Member | Required | Type |
|---|---|---|
| `path` | no | `string` |

### SingleHtmlBundle

- **Kind**: `interface`
- **Signature**: `interface SingleHtmlBundle { entrySource; artifacts }`

| Member | Required | Type |
|---|---|---|
| `entrySource` | yes | `string` |
| `artifacts` | yes | `readonly SingleHtmlBundleArtifact[]` |

### SingleHtmlBundleArtifact

- **Kind**: `interface`
- **Signature**: `interface SingleHtmlBundleArtifact { path; bytes; mediaType; moduleLinks? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `bytes` | yes | `Uint8Array` |
| `mediaType` | yes | `string` |
| `moduleLinks` | no | `readonly { readonly kind: 'import' \| 'url'; readonly start: number; readonly end: number; readonly …` |

### SingleHtmlPackageOptions

- **Kind**: `interface`
- **Signature**: `interface SingleHtmlPackageOptions { distRoot; output; manifest; bundle }`

| Member | Required | Type |
|---|---|---|
| `distRoot` | yes | `string` |
| `output` | yes | `string` |
| `manifest` | yes | `DistManifest` |
| `bundle` | yes | `SingleHtmlBundle` |

### SingleHtmlPackageResult

- **Kind**: `interface`
- **Signature**: `interface SingleHtmlPackageResult { schemaVersion; format; target; project; base; html; checksumPath; distManifestSha256, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `format` | yes | `typeof SINGLE_HTML_FORMAT` |
| `target` | yes | `'file'` |
| `project` | yes | `DistManifest['project']` |
| `base` | yes | `DistManifest['base']` |
| `html` | yes | `{ readonly path: string; readonly bytes: number; readonly sha256: string }` |
| `checksumPath` | yes | `string` |
| `distManifestSha256` | yes | `string` |
| `embeddedAssets` | yes | `number` |
| `run` | yes | `{ readonly local: string; readonly shared: string; }` |

### skillInstallCommand

- **Kind**: `function`
- **Signature**: `(options?: ProjectCommandOptions) => Promise<CommandResult<SkillInstallReport>>`

### skillVerifyCommand

- **Kind**: `function`
- **Signature**: `(options?: ProjectCommandOptions) => Promise<CommandResult<SkillInstallReport>>`

### SourceTransferOptions

- **Kind**: `interface`
- **Signature**: `interface SourceTransferOptions { sourceRoot; sourcePath; targetPath; cloneIdentities?; expectedRevision? }`

| Member | Required | Type |
|---|---|---|
| `sourceRoot` | yes | `string` |
| `sourcePath` | yes | `string` |
| `targetPath` | yes | `string` |
| `cloneIdentities` | no | `boolean` |
| `expectedRevision` | no | `string` |

### startDevKitBackend

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: { readonly hostPack?: string; readonly startupTimeoutMs?: number | null; readonly signal?: AbortSignal; readonly viewShell?: boolean; readonly lifetime?: "clients"; read…`

### startLiveDev

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: LiveStartOptions) => Promise<unknown>`
- **Summary**: `dev start` is idempotent: it reuses a healthy owner of this build with the requested options and replaces any other recorded owner (dead, unresponsive, failed, from another DevKit build or with diffe

### startOnPreferredPort

- **Kind**: `function`
- **Signature**: `<T>(port: number, start: (port: number) => Promise<CommandResult<T>>) => Promise<CommandResult<T>>`

### stopDevKitBackend

- **Kind**: `function`
- **Signature**: `(rootInput: string) => Promise<{ root: any; phase: string; }>`

### TauriPlatform

- **Kind**: `type`
- **Signature**: `type TauriPlatform = 'windows' | 'macos' | 'linux' | 'android' | 'ios'`

### testCommand

- **Kind**: `function`
- **Signature**: `(options?: ProjectCommandOptions) => Promise<CommandResult<unknown>>`

### ToolCatalog

- **Kind**: `interface`
- **Signature**: `interface ToolCatalog { schemaVersion; authorityDigest; digest; entries }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `authorityDigest` | yes | `string` |
| `digest` | yes | `string` |
| `entries` | yes | `readonly ToolCatalogEntry[]` |

### ToolCatalogAuthority

- **Kind**: `interface`
- **Signature**: `interface ToolCatalogAuthority { authorityDigest?; root?; read?; projectionPath? }`

| Member | Required | Type |
|---|---|---|
| `authorityDigest` | no | `string` |
| `root` | no | `string` |
| `read` | no | `() => Promise<ToolCatalogAuthoritySnapshot>` |
| `projectionPath` | no | `string` |

### ToolCatalogAuthoritySnapshot

- **Kind**: `interface`
- **Signature**: `interface ToolCatalogAuthoritySnapshot { authorityDigest; descriptors }`

| Member | Required | Type |
|---|---|---|
| `authorityDigest` | yes | `string` |
| `descriptors` | yes | `readonly ToolDescriptor[]` |

### ToolCatalogEntry

- **Kind**: `interface`
- **Signature**: `interface ToolCatalogEntry { path; argsSchema?; resultSchema? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `readonly string[]` |
| `argsSchema` | no | `string` |
| `resultSchema` | no | `string` |

### ToolCatalogLoadResult

- **Kind**: `type`
- **Signature**: `type ToolCatalogLoadResult = | { readonly ok: true; readonly value: ToolCatalog; } | { readonly ok: false; readonly error: { readonly code: 'tool-catalog-authority-unreadable' | 'tool-catalog-project…`

### ToolClient

- **Kind**: `interface`
- **Signature**: `interface ToolClient { list; describe; runPath; run; dispose? }`

| Member | Required | Type |
|---|---|---|
| `list` | yes | `() => readonly ToolCatalogEntry[]` |
| `describe` | yes | `(id: string) => ToolCatalogEntry \| undefined` |
| `runPath` | yes | `<TResult = unknown>( path: readonly string[] \| string, args: unknown, options?: ToolRunOptions, ) =…` |
| `run` | yes | `<TResult = unknown>( id: string, args: unknown, options?: ToolRunOptions, ) => Promise<ToolTerminal…` |
| `dispose` | no | `() => Promise<void>` |

### ToolClientOptions

- **Kind**: `interface`
- **Signature**: `interface ToolClientOptions { projectRoot; context?; realmOwners?; baseContributions?; projectDiscovery?; toolApi? }`

| Member | Required | Type |
|---|---|---|
| `projectRoot` | yes | `string` |
| `context` | no | `Context` |
| `realmOwners` | no | `readonly ToolRealmOwner[]` |
| `baseContributions` | no | `readonly ToolContribution[]` |
| `projectDiscovery` | no | `(projectRoot: string) => Promise<readonly ProjectToolBinding[]>` |
| `toolApi` | no | `ToolApi` |

### ToolRealmOwner

- **Kind**: `interface`
- **Signature**: `interface ToolRealmOwner { contributions }`

| Member | Required | Type |
|---|---|---|
| `contributions` | yes | `ToolApiProviderInput['tools']` |

### UnifiedCliResult

- **Kind**: `interface`
- **Signature**: `interface UnifiedCliResult { ok; command?; value?; artifacts?; error?; omitted? }`

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `boolean` |
| `command` | no | `string` |
| `value` | no | `unknown` |
| `artifacts` | no | `readonly ArtifactRef[]` |
| `error` | no | `{ readonly code: string; readonly expected?: string; readonly hint?: string; readonly detail?: unkn…` |
| `omitted` | no | `{ readonly fields: readonly string[]; readonly flag: '--detail' }` |

### validateHostBinding

- **Kind**: `function`
- **Signature**: `(binding: DevKitHostBinding) => void`

### verifyDist

- **Kind**: `function`
- **Signature**: `(rootInput: string) => Promise<CommandResult<DistManifest>>`

### waitForBrowserToolHost

- **Kind**: `function`
- **Signature**: `(realm: Page | Frame, name: "__forgeaxToolHost" | "__forgeaxToolReplayHost", timeoutMs?: number) => Promise<void>`
- **Summary**: Observe the generated Host's readiness within its existing startup budget.

### waitForFirstFrame

- **Kind**: `function`
- **Signature**: `(session: BrowserCaptureSession, timeoutMs?: number | null) => Promise<boolean>`

### writeDistManifest

- **Kind**: `function`
- **Signature**: `(facts: ProjectFacts, base: string, rootInput?: any, target?: NonNullable<BuildOptions["target"]>, materialProfile?: BuildOptions["materialProfile"]) => Promise<DistManifest>`

### writeSingleHtml

- **Kind**: `function`
- **Signature**: `(options: SingleHtmlPackageOptions) => Promise<CommandResult<SingleHtmlPackageResult>>`
