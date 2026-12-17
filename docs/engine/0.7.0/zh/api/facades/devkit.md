# @forgeax/engine/devkit

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 291 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/devkit';
```

## 导出符号

### acquireBrowserCarrierPage

- **类型**: `function`
- **签名**: `(carrier: BrowserCarrierAdapter, request: BrowserCarrierRequest, options?: BrowserCarrierAcquireOptions) => Promise<BrowserCarrierAcquireResult>`

### allocateLoopbackPort

- **类型**: `function`
- **签名**: `(port?: number) => Promise<number>`
- **说明**: Vite treats port zero as its default port; ask the OS for a loopback port.

### analyzePreviewArtifacts

- **类型**: `function`
- **签名**: `(request: OfflineAnalysisRequest) => { readonly ok: true; readonly value: OfflineAnalysisResult; } | { readonly ok: false; readonly error: ToolDomainFailure; }`

### ArtifactRef

- **类型**: `interface`
- **签名**: `interface ArtifactRef { kind; digest; source; path? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `typeof RHI_TAPE_ARTIFACT_KIND` |
| `digest` | 是 | `string` |
| `source` | 是 | `string` |
| `path` | 否 | `string` |

### assertBrowserCarrierAttachment

- **类型**: `function`
- **签名**: `(attachment: BrowserCarrierAttachment) => BrowserCarrierAttachment`

### assertBrowserCarrierSurface

- **类型**: `function`
- **签名**: `(attachment: BrowserCarrierAttachment) => Promise<void>`

### assertBrowserCarrierTarget

- **类型**: `function`
- **签名**: `(target: BrowserCarrierTarget) => BrowserCarrierTarget`

### assertBrowserCarrierTargetForRequest

- **类型**: `function`
- **签名**: `(request: BrowserCarrierRequest, target: BrowserCarrierTarget) => BrowserCarrierTarget`

### assertBrowserCarrierTargetMatch

- **类型**: `function`
- **签名**: `(expected: BrowserCarrierTarget, actual: BrowserCarrierTarget) => BrowserCarrierTarget`

### assetAddCommand

- **类型**: `function`
- **签名**: `(options: AssetAddOptions) => Promise<CommandResult<unknown>>`

### AssetAddOptions

- **类型**: `interface`
- **签名**: `interface AssetAddOptions { path; dryRun? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `dryRun` | 否 | `boolean` |

### assetGuidCommand

- **类型**: `function`
- **签名**: `(options?: { readonly packageId?: string; readonly key?: string; } & Record<string, unknown>) => Promise<CommandResult<{ packageId: string; key: string; guid: string; }>>`
- **说明**: Derive the stable AssetGuid of a Pack subject: UUIDv5 of sourceKey in packageId namespace.

### assetInspectCommand

- **类型**: `function`
- **签名**: `(options: AssetInspectOptions) => Promise<CommandResult<unknown>>`

### assetInspectInputSchema

- **类型**: `const`
- **签名**: `ToolJsonSchema`

### AssetInspectOptions

- **类型**: `interface`
- **签名**: `interface AssetInspectOptions { catalog?; parametersOnly?; subject; sourceKey? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `catalog` | 否 | `string` |
| `parametersOnly` | 否 | `boolean` |
| `subject` | 是 | `string` |
| `sourceKey` | 否 | `string` |

### assetLibrarySourceIdentity

- **类型**: `function`
- **签名**: `(libraries: readonly ProjectAssetLibrary[], path: string) => string | undefined`
- **说明**: Catalog identity of a library source: `<specifier>/<path inside the library>`.

### assetListCommand

- **类型**: `function`
- **签名**: `(options?: AssetListOptions) => Promise<CommandResult<unknown>>`

### assetListInputSchema

- **类型**: `const`
- **签名**: `ToolJsonSchema`
- **说明**: The public asset read paths use the same schema in the command tree and in their Pack domain descriptors.

### AssetListOptions

- **类型**: `interface`
- **签名**: `interface AssetListOptions { type?; limit?; cursor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 否 | `string` |
| `limit` | 否 | `number` |
| `cursor` | 否 | `string` |

### assetResolveInputSchema

- **类型**: `const`
- **签名**: `ToolJsonSchema`

### assetSourceImportCommand

- **类型**: `function`
- **签名**: `(options: SourceTransferOptions) => Promise<CommandResult<unknown>>`
- **说明**: An author transfer is prepared in isolation and commits only after validation and revision fences.

### assetVerifyCommand

- **类型**: `function`
- **签名**: `(options?: ProjectCommandOptions) => Promise<CommandResult<unknown>>`

### assetVerifyInputSchema

- **类型**: `const`
- **签名**: `ToolJsonSchema`

### AuthenticatedLoopbackService

- **类型**: `interface`
- **签名**: `interface AuthenticatedLoopbackService { endpoint; transport; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `transport` | 是 | `AuthenticatedLoopbackTransport` |
| `close` | 是 | `() => Promise<void>` |

### AuthenticatedLoopbackServiceOptions

- **类型**: `interface`
- **签名**: `interface AuthenticatedLoopbackServiceOptions { bearerToken; handler; host?; expectedDescriptorDigest?; expectedRecipeDigest? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bearerToken` | 是 | `string` |
| `handler` | 是 | `ServiceWireHandler` |
| `host` | 否 | `'127.0.0.1' \| 'localhost'` |
| `expectedDescriptorDigest` | 否 | `string` |
| `expectedRecipeDigest` | 否 | `string` |

### AuthenticatedLoopbackTransport

- **类型**: `interface`
- **签名**: `interface AuthenticatedLoopbackTransport { endpoint; connected; request; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `connected` | 是 | `boolean` |
| `request` | 是 | `( request: ServiceWireRequest, bearerToken: string, options?: { readonly signal?: AbortSignal }, ) …` |
| `close` | 是 | `() => void` |

### AuthenticatedLoopbackTransportOptions

- **类型**: `interface`
- **签名**: `interface AuthenticatedLoopbackTransportOptions { endpoint; bearerToken }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `bearerToken` | 是 | `string` |

### authorPluginCreateDescriptor

- **类型**: `const`
- **签名**: `ToolDescriptor<PluginCreateOptions, unknown>`

### authorPluginInspectDescriptor

- **类型**: `const`
- **签名**: `ToolDescriptor<PluginInspectOptions, unknown>`

### authorPluginRootDescriptor

- **类型**: `const`
- **签名**: `ToolDescriptor<PluginRootOptions, unknown>`

### BootstrapRoot

- **类型**: `type`
- **签名**: `type BootstrapRoot = 'project-bootstrap' | 'resource-bootstrap'`
- **说明**: Physical preview root that a browser host boots.

### browseProjectDirectories

- **类型**: `function`
- **签名**: `(inputPath?: any) => Promise<KnownProjectResult<ProjectDirectoryListing>>`

### BrowserCapture

- **类型**: `interface`
- **签名**: `interface BrowserCapture { open; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `open` | 是 | `(options: BrowserCaptureOpenOptions) => Promise<BrowserCaptureSession>` |
| `close` | 是 | `() => Promise<void>` |

### BrowserCaptureCheckpointOptions

- **类型**: `interface`
- **签名**: `interface BrowserCaptureCheckpointOptions { purpose?; timeoutMs?; output?; waitMs?; requireUi?; afterFrameId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `purpose` | 否 | `'observe' \| 'validate'` |
| `timeoutMs` | 否 | `number` |
| `output` | 否 | `string` |
| `waitMs` | 否 | `number` |
| `requireUi` | 否 | `boolean` |
| `afterFrameId` | 否 | `number` |

### browserCaptureCommand

- **类型**: `function`
- **签名**: `(options: BrowserCaptureOptions) => Promise<CommandResult<BrowserCaptureRunReport>>`

### BrowserCaptureOpenOptions

- **类型**: `interface`
- **签名**: `interface BrowserCaptureOpenOptions { outputDir?; report?; runId?; target?; serverUrl?; host?; launchProfile?; onExternalRequest?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputDir` | 否 | `string` |
| `report` | 否 | `string` |
| `runId` | 否 | `string` |
| `target` | 否 | `BrowserCaptureTarget` |
| `serverUrl` | 否 | `string` |
| `host` | 否 | `DevKitHostBinding` |
| `launchProfile` | 否 | `BrowserLaunchProfile` |
| `onExternalRequest` | 否 | `(url: string) => void` |
| `startupTimeoutMs` | 否 | `number` |
| `viteCacheDir` | 否 | `string` |
| `generatedRoot` | 否 | `string` |

### BrowserCaptureOptions

- **类型**: `interface`
- **签名**: `interface BrowserCaptureOptions { backend?; output?; browser?; width?; height?; waitMs?; requireUi?; deterministic?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 否 | `CaptureBackend` |
| `output` | 否 | `string` |
| `browser` | 否 | `string` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `waitMs` | 否 | `number` |
| `requireUi` | 否 | `boolean` |
| `deterministic` | 否 | `boolean` |
| `headless` | 否 | `boolean` |
| `carrier` | 否 | `BrowserCarrierAdapter` |
| `carrierRun` | 否 | `BrowserCarrierRunIdentity` |
| `carrierGeneration` | 否 | `number` |

### BrowserCaptureRecord

- **类型**: `interface`
- **签名**: `interface BrowserCaptureRecord { index; checkpoint; ok; output; digest; pixels; runtime }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `index` | 是 | `number` |
| `checkpoint` | 是 | `string \| null` |
| `ok` | 是 | `boolean` |
| `output` | 是 | `string` |
| `digest` | 是 | `string` |
| `pixels` | 是 | `CapturePixelWitness` |
| `runtime` | 是 | `BrowserCaptureRuntimeWitness` |

### BrowserCaptureRequestReport

- **类型**: `interface`
- **签名**: `interface BrowserCaptureRequestReport { total; documents; http; https; failed; resourceMisses; pending; notable, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `total` | 是 | `number` |
| `documents` | 是 | `number` |
| `http` | 是 | `number` |
| `https` | 是 | `number` |
| `failed` | 是 | `number` |
| `resourceMisses` | 是 | `number` |
| `pending` | 是 | `number` |
| `notable` | 是 | `readonly BrowserCaptureRequestWitness[]` |
| `entries` | 否 | `readonly BrowserCaptureRequestWitness[]` |

### BrowserCaptureRequestWitness

- **类型**: `interface`
- **签名**: `interface BrowserCaptureRequestWitness { url; resourceType; status; failed; failure; resourceMiss; timing?; freshnessMs? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `url` | 是 | `string` |
| `resourceType` | 是 | `string` |
| `status` | 是 | `number \| null` |
| `failed` | 是 | `boolean` |
| `failure` | 是 | `string \| null` |
| `resourceMiss` | 是 | `boolean` |
| `timing` | 否 | `{ readonly startTime: number; readonly requestStart: number; readonly responseStart: number; readon…` |
| `freshnessMs` | 否 | `number` |

### BrowserCaptureRunReport

- **类型**: `interface`
- **签名**: `interface BrowserCaptureRunReport { schemaVersion; runId; ok; mode; root; url; target; carrier, … (+20) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'3.0.0'` |
| `runId` | 是 | `string` |
| `ok` | 是 | `boolean` |
| `mode` | 是 | `'browser-compositor' \| 'advanced-cpu-only-development'` |
| `root` | 是 | `string` |
| `url` | 是 | `string` |
| `target` | 是 | `BrowserCaptureTarget` |
| `carrier` | 是 | `'private-browser' \| 'borrowed'` |
| `carrierTarget` | 否 | `BrowserCarrierTarget` |
| `carrierFallbackReason` | 否 | `string` |
| `launchProfile` | 是 | `BrowserLaunchProfile` |
| `report` | 是 | `string` |
| `backendRequested` | 是 | `CaptureBackend` |
| `backend` | 是 | `CaptureBackendObserved` |
| `fallbackReason` | 否 | `string` |
| `deterministicRequested` | 是 | `boolean` |
| `viewport` | 是 | `{ readonly width: number; readonly height: number; readonly deviceScaleFactor: number; readonly col…` |
| `browser` | 是 | `{ readonly version: string; readonly executable: string }` |
| `display` | 是 | `string \| null` |
| `lavapipeIcd` | 是 | `string \| null` |
| `captures` | 是 | `readonly BrowserCaptureRecord[]` |
| `requests` | 是 | `BrowserCaptureRequestReport` |
| `singleHtml` | 是 | `BrowserCaptureRuntimeWitness['singleHtml']` |
| `consoleErrors` | 是 | `readonly string[]` |
| `pageErrors` | 是 | `readonly string[]` |
| `inputWarnings` | 是 | `readonly string[]` |
| `closedAt` | 否 | `string` |
| `boundary` | 是 | `string` |

### BrowserCaptureRuntimeWitness

- **类型**: `interface`
- **签名**: `interface BrowserCaptureRuntimeWitness { title; canvas; domUi; adapter; adapterError; engineFrameId; captureReady; fatalError, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `title` | 是 | `string` |
| `canvas` | 是 | `{ readonly width: number; readonly height: number } \| null` |
| `domUi` | 是 | `{ readonly rootChildren: number; readonly openShadowRoots: number; readonly textWitness: string; }` |
| `adapter` | 是 | `Readonly<Record<string, unknown>> \| null` |
| `adapterError` | 是 | `string \| null` |
| `engineFrameId` | 是 | `number \| null` |
| `captureReady` | 是 | `string \| null` |
| `fatalError` | 是 | `string \| null` |
| `rendererError` | 是 | `CaptureRendererError \| null` |
| `singleHtml` | 是 | `{ readonly ready: boolean; readonly resourceHits: number; readonly resourceMisses: readonly Readonl…` |
| `userAgent` | 是 | `string` |

### BrowserCaptureSession

- **类型**: `interface`
- **签名**: `interface BrowserCaptureSession { page; execution?; url; reportPath; capture; report; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `page` | 是 | `Page` |
| `execution` | 否 | `BrowserExecutionTarget` |
| `url` | 是 | `string` |
| `reportPath` | 是 | `string` |
| `capture` | 是 | `(checkpoint?: string, options?: BrowserCaptureCheckpointOptions) => Promise<BrowserCaptureRecord>` |
| `report` | 是 | `() => BrowserCaptureRunReport` |
| `close` | 是 | `() => Promise<void>` |

### BrowserCaptureTarget

- **类型**: `type`
- **签名**: `type BrowserCaptureTarget = | { readonly kind: 'project' } | { readonly kind: 'single-html'; readonly path: string }`

### BrowserCarrierAcquireOptions

- **类型**: `interface`
- **签名**: `interface BrowserCarrierAcquireOptions { signal?; releaseReason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `signal` | 否 | `AbortSignal` |
| `releaseReason` | 否 | `string` |

### BrowserCarrierAcquireResult

- **类型**: `interface`
- **签名**: `interface BrowserCarrierAcquireResult { attachment?; fallbackReason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attachment` | 否 | `BrowserCarrierAttachment` |
| `fallbackReason` | 否 | `string` |

### BrowserCarrierAdapter

- **类型**: `interface`
- **签名**: `interface BrowserCarrierAdapter { select; attach }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `select` | 是 | `( request: BrowserCarrierRequest, options?: { readonly signal?: AbortSignal }, ) => Promise<Browser…` |
| `attach` | 是 | `( selection: BrowserCarrierLeaseSelection, options?: { readonly signal?: AbortSignal }, ) => Promis…` |

### BrowserCarrierAttachment

- **类型**: `interface`
- **签名**: `interface BrowserCarrierAttachment { page; target; execution; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `page` | 是 | `Page` |
| `target` | 是 | `BrowserCarrierTarget` |
| `execution` | 是 | `BrowserExecutionTarget` |
| `close` | 是 | `(reason?: string) => Promise<void>` |

### BrowserCarrierFallback

- **类型**: `interface`
- **签名**: `interface BrowserCarrierFallback { carrier; fallbackReason; message? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `carrier` | 是 | `'private-browser'` |
| `fallbackReason` | 是 | `string` |
| `message` | 否 | `string` |

### BrowserCarrierLeaseSelection

- **类型**: `interface`
- **签名**: `interface BrowserCarrierLeaseSelection { carrier; target; release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `carrier` | 是 | `'borrowed'` |
| `target` | 是 | `BrowserCarrierTarget` |
| `release` | 是 | `(reason?: string) => Promise<void>` |

### BrowserCarrierRequest

- **类型**: `interface`
- **签名**: `interface BrowserCarrierRequest { headless; url }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `headless` | 是 | `boolean` |
| `url` | 是 | `string` |

### BrowserCarrierRunIdentity

- **类型**: `interface`
- **签名**: `interface BrowserCarrierRunIdentity { serviceId; runId }`
- **说明**: Identity owned by the Engine run service and echoed by a borrowed carrier.

| 成员 | 必填 | 类型 |
|---|---|---|
| `serviceId` | 是 | `string` |
| `runId` | 是 | `string` |

### BrowserCarrierSelection

- **类型**: `type`
- **签名**: `type BrowserCarrierSelection = BrowserCarrierFallback | BrowserCarrierLeaseSelection`

### BrowserCarrierTarget

- **类型**: `interface`
- **签名**: `interface BrowserCarrierTarget { leaseId; targetId; kind; surfaceId; run; generation; width; height, … (+1) }`
- **说明**: Stable identity returned by a display carrier; never infer it from URL/page order.

| 成员 | 必填 | 类型 |
|---|---|---|
| `leaseId` | 是 | `string` |
| `targetId` | 是 | `string` |
| `kind` | 是 | `string` |
| `surfaceId` | 是 | `string` |
| `run` | 是 | `BrowserCarrierRunIdentity` |
| `generation` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `gpu` | 是 | `'auto' \| 'hardware' \| 'software'` |

### BrowserExecutionTarget

- **类型**: `type`
- **签名**: `type BrowserExecutionTarget = | { readonly kind: 'page'; readonly ownerPage: Page; readonly realm: Page } | { readonly kind: 'frame'; readonly ownerPage: Page; readonly realm: Frame; readonly surface…`

### BrowserHostOptions

- **类型**: `interface`
- **签名**: `interface BrowserHostOptions { publish? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `publish` | 否 | `boolean` |

### BrowserHostResult

- **类型**: `type`
- **签名**: `type BrowserHostResult = | { readonly ok: true; readonly value: PreviewHostResult } | { readonly ok: false; readonly error: ToolDomainFailure; readonly artifacts?: readonly ArtifactRef[]; }`

### BrowserLaunchProfile

- **类型**: `type`
- **签名**: `type BrowserLaunchProfile = 'development' | 'release'`

### buildCommand

- **类型**: `function`
- **签名**: `(options?: BuildOptions, initialSources?: PluginSourceInventory) => Promise<CommandResult<unknown>>`

### BuildOptions

- **类型**: `interface`
- **签名**: `interface BuildOptions { htmlHead?; materialProfile?; target?; platform?; arch?; appid?; base?; outDir?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `htmlHead` | 否 | `string` |
| `materialProfile` | 否 | `'webgpu-storage'` |
| `target` | 否 | `'browser' \| 'wechat' \| 'tauri' \| 'native'` |
| `platform` | 否 | `'windows' \| 'macos' \| 'linux'` |
| `arch` | 否 | `'x64' \| 'arm64'` |
| `appid` | 否 | `string` |
| `base` | 否 | `string` |
| `outDir` | 否 | `string` |
| `animation` | 否 | `AnimationPlaybackOptions` |
| `sourcemap` | 否 | `'hidden'` |

### bundleSingleHtmlEntry

- **类型**: `function`
- **签名**: `(distRootInput: string, indexHtml: string, projectRoot?: string) => Promise<CommandResult<SingleHtmlBundle>>`

### callDevKitBackend

- **类型**: `function`
- **签名**: `(root: string, operation: string, args?: unknown) => Promise<unknown>`

### CaptureBackend

- **类型**: `type`
- **签名**: `type CaptureBackend = 'auto' | 'software' | 'hardware'`

### captureBrowserExecutionSurface

- **类型**: `function`
- **签名**: `(execution: BrowserExecutionTarget, deadline: number, extent: { readonly width: number; readonly height: number; }) => Promise<Uint8Array>`

### CapturedRhiTape

- **类型**: `interface`
- **签名**: `interface CapturedRhiTape { bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |

### CapturePixelWitness

- **类型**: `interface`
- **签名**: `interface CapturePixelWitness { width; height; sampledPixels; lumaMin; lumaMax; lumaRange; varyingPixels; rendered }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `sampledPixels` | 是 | `number` |
| `lumaMin` | 是 | `number` |
| `lumaMax` | 是 | `number` |
| `lumaRange` | 是 | `number` |
| `varyingPixels` | 是 | `number` |
| `rendered` | 是 | `boolean` |

### CarrierProviderService

- **类型**: `interface`
- **签名**: `interface CarrierProviderService { endpoint; offer; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `offer` | 是 | `CarrierOffer` |
| `close` | 是 | `() => Promise<void>` |

### CarrierProviderServiceOptions

- **类型**: `interface`
- **签名**: `interface CarrierProviderServiceOptions { machine; descriptorDigest; recipeDigest; execute; host? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `machine` | 是 | `CarrierStateMachine` |
| `descriptorDigest` | 是 | `string` |
| `recipeDigest` | 是 | `string` |
| `execute` | 是 | `( request: CarrierExecutionRequest, ) => Promise<ToolTerminal<unknown>> \| ToolTerminal<unknown>` |
| `host` | 否 | `'127.0.0.1' \| 'localhost'` |

### command

- **类型**: `function`
- **签名**: `<TArgs extends Record<string, unknown>>(id: string, title: string, summary: string, execute: (args: TArgs, context: ToolExecutionContext) => Promise<CommandValue>, realm?: ToolRealm, options?: { read…`

### CommandError

- **类型**: `interface`
- **签名**: `interface CommandError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### CommandResult

- **类型**: `type`
- **签名**: `type CommandResult = | { readonly ok: true; readonly value: T; readonly artifacts?: readonly ArtifactRef[] } | { readonly ok: false; readonly error: CommandError; readonly artifacts?: readonly Artifa…`

### composeBoundHostAssembly

- **类型**: `function`
- **签名**: `(binding: DevKitHostBinding, project: HostAssembly) => HostAssembly`

### createAuthenticatedLoopbackService

- **类型**: `function`
- **签名**: `(options: AuthenticatedLoopbackServiceOptions) => Promise<AuthenticatedLoopbackService>`

### createAuthenticatedLoopbackTransport

- **类型**: `function`
- **签名**: `(options: AuthenticatedLoopbackTransportOptions) => AuthenticatedLoopbackTransport`

### createAuthorContribution

- **类型**: `function`
- **签名**: `(projectRoot?: any) => ToolContribution<PluginCreateOptions, unknown>`

### createAuthorInspectContribution

- **类型**: `function`
- **签名**: `(projectRoot?: any) => ToolContribution<PluginInspectOptions, unknown>`

### createBrowserCapture

- **类型**: `function`
- **签名**: `(root: string, options?: { readonly retainBrowser?: boolean; }) => BrowserCapture`
- **说明**: `retainBrowser` keeps each launched browser for the owner's next session (a live reload opens a fresh page in the warm browser); `close` releases it.

### createBuildContribution

- **类型**: `function`
- **签名**: `(projectRoot?: any, takeInitialSources?: () => PluginSourceInventory | undefined) => ToolContribution<BuildOptions, unknown>`

### createCarrierProviderService

- **类型**: `function`
- **签名**: `(options: CarrierProviderServiceOptions) => Promise<CarrierProviderService>`

### createCliRhiDebugOperationContext

- **类型**: `function`
- **签名**: `() => RhiDebugOperationContext`

### createDefaultContributions

- **类型**: `function`
- **签名**: `(projectRoot?: any, takeInitialSources?: () => PluginSourceInventory | undefined) => (ToolContribution<unknown, unknown> | ToolContribution<BuildOptions, unknown> | ToolContribution<PluginCreateOptio…`

### createDevKitBackend

- **类型**: `function`
- **签名**: `(rootInput: string, options?: { readonly hostPack?: string; readonly restoreWorkspace?: boolean; readonly signal?: AbortSignal; readonly viewBootstrap?: DevKitBackend["viewBootstrap"]; }) => Promise<…`
- **说明**: The resident workspace owns domain plugins; a Pack-owned host root remains optional.

### createDevKitWorkspaceProvider

- **类型**: `function`
- **签名**: `(options?: DevKitWorkspaceProviderOptions) => EngineWorkspaceProvider`
- **说明**: Create the DevKit workspace provider used by a real project server.

### createForgeaxDesktopNativeRenderer

- **类型**: `function`
- **签名**: `(world: World, assets: AssetRegistry, options?: ForgeaxDesktopNativeRendererOptions) => Result<ForgeaxDesktopNativeRenderer, KernelError>`

### createInitPlan

- **类型**: `function`
- **签名**: `(facts: ProjectFacts, sdk?: Pick<SdkManifest, "sdkVersion" | "packages" | "requirements">, embedded?: boolean) => CommandResult<InitPlan>`

### createNodePackProgramHost

- **类型**: `function`
- **签名**: `(directory: string) => PackProgramHost`
- **说明**: Persistent native ESM files.

### createNodePackProgramImports

- **类型**: `function`
- **签名**: `(root: string, specifiers?: readonly string[]) => Promise<Readonly<Record<string, PackProgramImport>>>`
- **说明**: Native Node imports resolve to the same Engine selection as native compilation.

### createOfflineAnalysisContribution

- **类型**: `function`
- **签名**: `() => ToolContribution<OfflineAnalysisRequest, OfflineAnalysisResult>`

### createOperationHistoryStore

- **类型**: `function`
- **签名**: `(rootInput: string, directoryInput?: string) => Promise<{ root: any; list({ limit, before, }?: { limit?: number; before?: string; }): Promise<OperationHistoryPage>; get: (id: string) => Promise<Opera…`
- **说明**: Node-owned durable command receipts; no renderer, View, background game, or parallel run authority.

### createOperationHistoryTools

- **类型**: `function`
- **签名**: `(defaultRoot?: string) => ToolContribution<unknown, unknown>[]`

### createPackAuthoringContributions

- **类型**: `function`
- **签名**: `(projectRoot?: any) => readonly ToolContribution<unknown, unknown>[]`

### createPreviewContribution

- **类型**: `function`
- **签名**: `() => ToolContribution<PreviewHostRequest, PreviewHostResult>`

### createPreviewContributions

- **类型**: `function`
- **签名**: `() => readonly ToolContribution<unknown, unknown>[]`

### createProjectCatalogueTools

- **类型**: `function`
- **签名**: `() => readonly ToolContribution[]`

### createProjectRootContribution

- **类型**: `function`
- **签名**: `(projectRoot?: any) => ToolContribution<PluginRootOptions, unknown>`

### createProjectToolCatalogAuthority

- **类型**: `function`
- **签名**: `(rootInput: string, descriptors?: readonly ToolDescriptor[]) => ToolCatalogAuthority`

### createRhiDebugOperationContext

- **类型**: `function`
- **签名**: `(host: RhiDebugOperationHost) => RhiDebugOperationContext`

### createToolClient

- **类型**: `function`
- **签名**: `(options: ToolClientOptions) => Promise<ToolClient>`

### createUnifiedCommandContributions

- **类型**: `function`
- **签名**: `(projectRoot?: any) => readonly ToolContribution[]`

### createViteConfig

- **类型**: `function`
- **签名**: `(facts: ProjectFacts, command: "serve" | "build", base?: string, options?: { readonly initialSources?: PluginSourceInventory; readonly programDelivery?: "native"; readonly materialProfile?: BuildOpti…`

### currentLiveDevBuild

- **类型**: `function`
- **签名**: `() => Promise<string>`
- **说明**: The build identity of this DevKit, recorded by owners and compared by `dev start`.

### decorateResourcePreviewTerminal

- **类型**: `function`
- **签名**: `<TResult>(terminal: ToolTerminal<TResult>) => ToolTerminal<TResult>`

### defaultToolDescriptors

- **类型**: `const`
- **签名**: `readonly ToolDescriptor<unknown, unknown>[]`

### describeTool

- **类型**: `function`
- **签名**: `(catalog: ToolCatalog, id: string) => ToolCatalogEntry | undefined`

### desktopRenderKernelAddon

- **类型**: `function`
- **签名**: `(platform: NodeJS.Platform, arch: string, options?: { readonly required?: boolean | undefined; }) => Promise<DesktopRenderKernelAddonHandle | undefined>`
- **说明**: Resolves the opt-in native Rust wgpu 30 RenderKernel desktop addon (`forgeax-render-kernel.<platform>-<arch>.node`).

### DesktopRenderKernelAddonHandle

- **类型**: `interface`
- **签名**: `interface DesktopRenderKernelAddonHandle { fileName; path; module; read }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fileName` | 是 | `string` |
| `path` | 是 | `string` |
| `module` | 是 | `string` |
| `read` | 是 | `() => Promise<Buffer>` |

### devCommand

- **类型**: `function`
- **签名**: `(options?: ProjectCommandOptions) => Promise<CommandResult<unknown>>`

### DevKitBackend

- **类型**: `interface`
- **签名**: `interface DevKitBackend { host; root; hostPack?; hostPackageRoot?; viewBootstrap?; assertCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `host` | 是 | `BackendHost` |
| `root` | 是 | `string` |
| `hostPack` | 否 | `string` |
| `hostPackageRoot` | 否 | `string` |
| `viewBootstrap` | 否 | `{ readonly viewerUrl: string; readonly publishSource: (url: string) => void; readonly publishFailur…` |
| `assertCurrent` | 是 | `() => Promise<void>` |

### devKitBackendStatus

- **类型**: `function`
- **签名**: `(rootInput: string, signal?: AbortSignal) => Promise<{ root: any; phase: "stopped"; } | { viewUrl?: undefined; hostPack?: string | undefined; pid: number; root: any; phase: string; } | { viewUrl: str…`

### DevKitHostBinding

- **类型**: `interface`
- **签名**: `interface DevKitHostBinding { authoringSourceChanged?; backend; pages?; frontendAssembly?; scenePreviewLighting?; frontendModule?; workspace? }`
- **说明**: A project server borrows transport and authority; it never disposes the owner.

| 成员 | 必填 | 类型 |
|---|---|---|
| `authoringSourceChanged` | 否 | `(sourcePath: string) => boolean \| Promise<boolean>` |
| `backend` | 是 | `BackendHost` |
| `pages` | 否 | `DevKitProjectPages` |
| `frontendAssembly` | 否 | `HostAssembly \| undefined` |
| `scenePreviewLighting` | 否 | `true \| undefined` |
| `frontendModule` | 否 | `\| { readonly specifier: string; readonly export?: string; readonly prepare?: string; } \| undefined` |
| `workspace` | 否 | `{ readonly execution?: 'preview' \| 'game'; readonly sessionId: string; readonly targetId: string; r…` |

### DevKitWorkspaceError

- **类型**: `class`
- **签名**: `class DevKitWorkspaceError`
- **说明**: A structured failure from the one browser-page workspace transport.

### devKitWorkspacePlugin

- **类型**: `const`
- **签名**: `{ name: string; inject: string[]; provide: string[]; apply(ctx: Context, options: DevKitWorkspacePluginOptions): void; }`
- **说明**: Engine domain owner, independent of any product frontend or browser launcher.

### DevKitWorkspacePluginOptions

- **类型**: `interface`
- **签名**: `interface DevKitWorkspacePluginOptions { hostBinding; provider?; selection?; runAccess?; authorize? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hostBinding` | 是 | `DevKitHostBinding` |
| `provider` | 否 | `EngineWorkspaceProvider` |
| `selection` | 否 | `ReturnType<typeof createWorkspaceSelection>` |
| `runAccess` | 否 | `'control' \| 'observe'` |
| `authorize` | 否 | `(input: { readonly operation: string; readonly args: unknown; readonly caller: ToolExecutionContext…` |

### DevKitWorkspaceProviderOptions

- **类型**: `interface`
- **签名**: `interface DevKitWorkspaceProviderOptions { width?; height?; headed?; port?; readyTimeoutMs?; onTargetChanged?; backendFactory?; hostBinding?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `headed` | 否 | `boolean` |
| `port` | 否 | `number` |
| `readyTimeoutMs` | 否 | `number` |
| `onTargetChanged` | 否 | `() => void \| Promise<void>` |
| `backendFactory` | 否 | `() => Promise<BackendHost>` |
| `hostBinding` | 否 | `DevKitHostBinding` |
| `viteServerFactory` | 否 | `(config: InlineConfig) => Promise<ViteDevServer>` |

### DevKitWorkspaceTargetOptions

- **类型**: `interface`
- **签名**: `interface DevKitWorkspaceTargetOptions { sessionId; targetId; width; height; headed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sessionId` | 是 | `string` |
| `targetId` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `headed` | 是 | `boolean` |

### discoverRhiDebugOperations

- **类型**: `function`
- **签名**: `() => readonly RhiDebugOperationDescriptor[]`

### doctorCommand

- **类型**: `function`
- **签名**: `(options?: ProjectCommandOptions) => Promise<CommandResult<DoctorReport>>`

### ENGINE_BINDING_SCHEMA_VERSION

- **类型**: `const`
- **签名**: `"1.0.0"`

### ENGINE_WORKSPACE_CALL_SERVICE

- **类型**: `const`
- **签名**: `"engine.workspace.call"`

### ENGINE_WORKSPACE_CAPABILITIES_SERVICE

- **类型**: `const`
- **签名**: `"engine.workspace.capabilities"`

### EngineBinding

- **类型**: `interface`
- **签名**: `interface EngineBinding { schemaVersion; path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof ENGINE_BINDING_SCHEMA_VERSION` |
| `path` | 是 | `string` |

### EngineBindingCommandOptions

- **类型**: `interface`
- **签名**: `interface EngineBindingCommandOptions { path?; dryRun? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 否 | `string` |
| `dryRun` | 否 | `boolean` |

### EngineBindingMode

- **类型**: `type`
- **签名**: `type EngineBindingMode = 'sdk' | 'local'`

### engineDoctorCommand

- **类型**: `function`
- **签名**: `(options?: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### EnginePackageStatus

- **类型**: `interface`
- **签名**: `interface EnginePackageStatus { name; root; version; entry; built; entryDigest; manifestDigest; runtimeDigest, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `root` | 是 | `string` |
| `version` | 是 | `string` |
| `entry` | 是 | `string \| null` |
| `built` | 是 | `boolean` |
| `entryDigest` | 是 | `string \| null` |
| `manifestDigest` | 是 | `string` |
| `runtimeDigest` | 是 | `string` |
| `runtimeFiles` | 是 | `readonly EngineRuntimeFile[]` |
| `builtAt` | 是 | `string \| null` |

### engineStatusCommand

- **类型**: `function`
- **签名**: `(options?: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### EngineStatusReport

- **类型**: `interface`
- **签名**: `interface EngineStatusReport { schemaVersion; root; binding; mode; resolved; workspace; projectDependencies; npmCompatible, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof ENGINE_BINDING_SCHEMA_VERSION` |
| `root` | 是 | `string` |
| `binding` | 是 | `EngineBinding \| null` |
| `mode` | 是 | `EngineBindingMode` |
| `resolved` | 是 | `{ readonly root: string \| null; readonly version: string \| null; readonly entry: string \| null; rea…` |
| `workspace` | 是 | `EngineWorkspaceStatus \| null` |
| `projectDependencies` | 是 | `'registry' \| 'workspace' \| 'mixed' \| 'none'` |
| `npmCompatible` | 是 | `boolean` |
| `healthy` | 是 | `boolean` |
| `next` | 是 | `readonly string[]` |
| `diagnostic` | 否 | `CommandError` |

### engineUnlinkCommand

- **类型**: `function`
- **签名**: `(options?: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### engineUseLocalCommand

- **类型**: `function`
- **签名**: `(options: EngineBindingCommandOptions) => Promise<CommandResult<EngineStatusReport>>`

### EngineWorkspaceStatus

- **类型**: `interface`
- **签名**: `interface EngineWorkspaceStatus { root; packageCount; builtPackages; missingBuilds; versions; packages; digest; builtAt }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `string` |
| `packageCount` | 是 | `number` |
| `builtPackages` | 是 | `number` |
| `missingBuilds` | 是 | `readonly string[]` |
| `versions` | 是 | `readonly string[]` |
| `packages` | 是 | `readonly EnginePackageStatus[]` |
| `digest` | 是 | `string` |
| `builtAt` | 是 | `string \| null` |

### ensureDevKitView

- **类型**: `function`
- **签名**: `(rootInput: string, options: { readonly hostPack: string; readonly lifetime?: "clients"; readonly project?: string; readonly startupTimeoutMs?: number | null; readonly signal?: AbortSignal; }) => Pro…`
- **说明**: Ensure the selected resident backend and its View shell through Engine-owned control.

### ForgeaxDesktopNativeRenderer

- **类型**: `class`
- **签名**: `class ForgeaxDesktopNativeRenderer { readAsset(), ensureEcsMesh(), ensureEcsTexture(), ensureOptionalEcsTexture(), registerMaterialCustomShader(), resolveMaterialTextureKeys(), ensureEcsMaterial(), ensureDirtyTransformBuffer() }`
- **说明**: Drives a real ForgeAX ECS `World` + `AssetRegistry` directly on NativeRenderKernel's dedicated Rust OS render thread (wgpu 30 Metal / DX12 / Vulkan).

### ForgeaxDesktopNativeRendererOptions

- **类型**: `interface`
- **签名**: `interface ForgeaxDesktopNativeRendererOptions { ambientColor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ambientColor` | 否 | `readonly [number, number, number] \| undefined` |

### ForgeaxDesktopNativeStats

- **类型**: `interface`
- **签名**: `interface ForgeaxDesktopNativeStats { thread; trackedObjects; cachedMeshes; cachedMaterials; cachedTextures; sceneRevision; framesSubmitted; lastDirtyTransformCount, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `thread` | 是 | `NativeThreadStats` |
| `trackedObjects` | 是 | `number` |
| `cachedMeshes` | 是 | `number` |
| `cachedMaterials` | 是 | `number` |
| `cachedTextures` | 是 | `number` |
| `sceneRevision` | 是 | `number` |
| `framesSubmitted` | 是 | `number` |
| `lastDirtyTransformCount` | 是 | `number` |
| `lastUpsertCount` | 是 | `number` |
| `lastRemoveCount` | 是 | `number` |

### hostBindingError

- **类型**: `function`
- **签名**: `(reason: string) => never`

### initCommand

- **类型**: `function`
- **签名**: `(options?: InitOptions) => Promise<CommandResult<unknown>>`

### InitOptions

- **类型**: `interface`
- **签名**: `interface InitOptions { dryRun?; install? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dryRun` | 否 | `boolean` |
| `install` | 否 | `boolean` |

### inspectEngineWorkspace

- **类型**: `function`
- **签名**: `(workspaceInput: string) => Promise<CommandResult<EngineWorkspaceStatus>>`

### KnownProject

- **类型**: `type`
- **签名**: `type KnownProject = Readonly<{ root: string; id: string; name: string; lastOpenedAt: string; }>`

### KnownProjectEntry

- **类型**: `type`
- **签名**: `type KnownProjectEntry = KnownProject & ( | { readonly availability: 'available' } | { readonly availability: 'unavailable'; readonly failure: CommandError } )`

### KnownProjectError

- **类型**: `type`
- **签名**: `type KnownProjectError = | KnownProjectSourceError | Readonly<{ code: 'known-project-store-cleanup-failed'; expected: string; hint: string; detail: Readonly<{ path: string; primary: KnownProjectSourc…`

### KnownProjectErrorCode

- **类型**: `type`
- **签名**: `type KnownProjectErrorCode = | 'known-project-store-corrupt' | 'known-project-store-lock-timeout' | 'known-project-directory-invalid' | 'known-project-identity-changed' | 'known-project-store-io' | '…`

### KnownProjectResult

- **类型**: `type`
- **签名**: `type KnownProjectResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: KnownProjectError | CommandError }`

### KnownProjectStoreError

- **类型**: `class`
- **签名**: `class KnownProjectStoreError`

### knownProjectStorePath

- **类型**: `function`
- **签名**: `(env?: NodeJS.ProcessEnv, platform?: any) => any`

### linkSingleHtmlModules

- **类型**: `function`
- **签名**: `(resources: readonly SingleHtmlBundleArtifact[]) => SingleHtmlBundleArtifact[]`
- **说明**: Relocate native static ESM specifiers; execution and live bindings remain browser-owned.

### listKnownProjects

- **类型**: `function`
- **签名**: `({ path, }?: { path?: string; }) => Promise<KnownProjectResult<readonly KnownProjectEntry[]>>`

### listTools

- **类型**: `function`
- **签名**: `(catalog: ToolCatalog) => readonly ToolCatalogEntry[]`

### LiveDevBackend

- **类型**: `type`
- **签名**: `type LiveDevBackend = 'auto' | 'hardware' | 'software'`

### liveDevControl

- **类型**: `function`
- **签名**: `(rootInput: string, operation: Exclude<LiveOperation, "status">, value?: unknown, options?: { readonly snapshot?: boolean; readonly requestTimeoutMs?: number; readonly signal?: AbortSignal; }) => Pro…`

### LiveDevDaemonOptions

- **类型**: `interface`
- **签名**: `interface LiveDevDaemonOptions { snapshot?; signal?; onReady?; headless?; backend?; workers?; animation?; rhiCapture?, … (+2) }`
- **说明**: Optional process-local carrier injection for an embedding Engine owner.

| 成员 | 必填 | 类型 |
|---|---|---|
| `snapshot` | 否 | `boolean` |
| `signal` | 否 | `AbortSignal` |
| `onReady` | 否 | `(status: LiveDevStatus) => void` |
| `headless` | 否 | `boolean` |
| `backend` | 否 | `LiveDevBackend` |
| `workers` | 否 | `ExecutionWorkersOptions` |
| `animation` | 否 | `AnimationPlaybackOptions` |
| `rhiCapture` | 否 | `boolean` |
| `carrier` | 否 | `BrowserCarrierAdapter` |
| `carrierRun` | 否 | `BrowserCarrierRunIdentity` |

### liveDevStatus

- **类型**: `function`
- **签名**: `(rootInput: string, options?: { readonly snapshot?: boolean; }, requestTimeoutMs?: number) => Promise<unknown>`

### LiveDevStatus

- **类型**: `interface`
- **签名**: `interface LiveDevStatus { schemaVersion; inputVersion?; runId?; root; endpoint; pid; generation; revision, … (+18) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `inputVersion` | 否 | `string` |
| `runId` | 否 | `string` |
| `root` | 是 | `string` |
| `endpoint` | 是 | `string` |
| `pid` | 是 | `number` |
| `generation` | 是 | `number` |
| `revision` | 是 | `string` |
| `loadId` | 是 | `string` |
| `phase` | 是 | `'starting' \| 'ready' \| 'waiting' \| 'reloading' \| 'failed' \| 'stopped'` |
| `url` | 是 | `string \| undefined` |
| `unfinishedEval` | 是 | `boolean` |
| `frameId` | 是 | `number \| undefined` |
| `worldIdentity` | 是 | `string \| undefined` |
| `workers` | 是 | `ExecutionSelection \| undefined` |
| `execution` | 否 | `ExecutionReport \| undefined` |
| `backendRequested` | 是 | `LiveDevBackend` |
| `backend` | 是 | `'hardware' \| 'software' \| 'unknown'` |
| `fallbackReason` | 是 | `string \| undefined` |
| `carrier` | 是 | `'private-browser' \| 'borrowed'` |
| `carrierTarget` | 是 | `BrowserCarrierTarget \| undefined` |
| `carrierFallbackReason` | 是 | `string \| undefined` |
| `headless` | 是 | `boolean` |
| `bridgeConnected` | 是 | `boolean` |
| `rhiCapture` | 是 | `boolean` |
| `error` | 是 | `string \| undefined` |

### loadToolCatalog

- **类型**: `function`
- **签名**: `(authority: ToolCatalogAuthority, descriptors?: readonly ToolDescriptor[]) => Promise<ToolCatalogLoadResult>`

### materializeToolCatalog

- **类型**: `function`
- **签名**: `{ <TArgs, TResult>(contributions: readonly ToolContribution<TArgs, TResult>[], authority: ToolCatalogAuthority): ToolCatalog; (contributions: readonly unknown[], authority: ToolCatalogAuthority): Too…`

### materializeToolDescriptorCatalog

- **类型**: `function`
- **签名**: `(descriptors: readonly ToolDescriptor[], authority: ToolCatalogAuthority) => ToolCatalog`

### newCommand

- **类型**: `function`
- **签名**: `(options?: NewOptions) => Promise<CommandResult<unknown>>`

### NewOptions

- **类型**: `interface`
- **签名**: `interface NewOptions { dryRun?; template?; id?; name?; packageName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dryRun` | 否 | `boolean` |
| `template` | 否 | `string` |
| `id` | 否 | `string` |
| `name` | 否 | `string` |
| `packageName` | 否 | `string` |

### OfflineAnalysisRequest

- **类型**: `interface`
- **签名**: `interface OfflineAnalysisRequest { manifest; required? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `manifest` | 是 | `PreviewArtifactManifest \| ToolArtifactManifest` |
| `required` | 否 | `readonly (PreviewArtifactRole \| ToolEvidenceKind)[]` |

### OfflineAnalysisResult

- **类型**: `interface`
- **签名**: `interface OfflineAnalysisResult { runId; captureId; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `captureId` | 是 | `string` |
| `artifacts` | 是 | `readonly { readonly kind: string; readonly digest: string }[]` |

### OperationHistoryEntry

- **类型**: `interface`
- **签名**: `interface OperationHistoryEntry { schemaVersion; id; root; operation; startedAt; completedAt?; durationMs?; state, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `1` |
| `id` | 是 | `string` |
| `root` | 是 | `string` |
| `operation` | 是 | `string` |
| `startedAt` | 是 | `string` |
| `completedAt` | 否 | `string` |
| `durationMs` | 否 | `number` |
| `state` | 是 | `'running' \| 'succeeded' \| 'failed'` |
| `args` | 是 | `JsonValue` |
| `result` | 否 | `JsonValue` |
| `failure` | 否 | `JsonValue` |
| `artifacts` | 是 | `(ArtifactRef & { available: boolean; unavailableReason?: string })[]` |

### OperationHistoryPage

- **类型**: `interface`
- **签名**: `interface OperationHistoryPage { root; items; nextCursor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `string` |
| `items` | 是 | `OperationHistorySummary[]` |
| `nextCursor` | 否 | `string` |

### OperationHistorySummary

- **类型**: `type`
- **签名**: `type OperationHistorySummary = Omit< OperationHistoryEntry, 'args' | 'result' | 'failure' | 'artifacts' > & { artifactCount: number; imageCount: number }`

### packageCommand

- **类型**: `function`
- **签名**: `(options?: PackageOptions) => Promise<CommandResult<unknown>>`

### PackageFormat

- **类型**: `type`
- **签名**: `type PackageFormat = 'web-zip' | 'single-html' | 'tauri' | 'native'`

### packageFormatError

- **类型**: `function`
- **签名**: `(format: string) => CommandResult<never>`

### PackageOptions

- **类型**: `interface`
- **签名**: `interface PackageOptions { output?; format?; platform?; arch?; publisher?; version?; channel?; nodeDist?, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `output` | 否 | `string` |
| `format` | 否 | `PackageFormat` |
| `platform` | 否 | `TauriPlatform` |
| `arch` | 否 | `'x64' \| 'arm64'` |
| `publisher` | 否 | `string` |
| `version` | 否 | `string` |
| `channel` | 否 | `string` |
| `nodeDist` | 否 | `string` |
| `vcRuntime` | 否 | `string` |
| `signThumbprint` | 否 | `string` |
| `signStore` | 否 | `'user' \| 'machine'` |
| `timestampUrl` | 否 | `string` |
| `bundleId` | 否 | `string` |
| `signIdentity` | 否 | `string` |
| `notaryKeychainProfile` | 否 | `string` |
| `prepareOnly` | 否 | `boolean` |
| `compress` | 否 | `boolean` |

### packageOutputError

- **类型**: `function`
- **签名**: `(output: string, format: "web-zip" | "single-html") => CommandResult<never>`

### packAuthoringToolDescriptors

- **类型**: `const`
- **签名**: `readonly ToolDescriptor<PackAuthoringOperation, unknown>[]`

### PackProgramHostFactory

- **类型**: `type`
- **签名**: `type PackProgramHostFactory = ( imports: Readonly<Record<string, PackProgramImport>>, loadImport: (specifier: string) => Promise<Readonly<Record<string, unknown>>>, ) => PackProgramHost`
- **说明**: A realm host borrows the executing Engine's actual module namespaces.

### PLAY_CONTEXT_REFERENCE

- **类型**: `const`
- **签名**: `Readonly<Record<keyof PlayContext, string>>`

### PlayAdvanceOptions

- **类型**: `interface`
- **签名**: `interface PlayAdvanceOptions { stepSeconds?; render?; read? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stepSeconds` | 否 | `number` |
| `render` | 否 | `boolean` |
| `read` | 否 | `string` |

### PlayClockReport

- **类型**: `interface`
- **签名**: `interface PlayClockReport {  }`
- **说明**: The page clock of a `--time-scale` run, read when the script ended.

### playCommand

- **类型**: `function`
- **签名**: `(options: PlayOptions, run?: { readonly signal?: AbortSignal; readonly sessionHost?: PlaySessionHost; }) => Promise<CommandResult<unknown>>`
- **说明**: Runs one playthrough module against a temporary development runtime and a private sandboxed browser, then applies the runtime verification gate to the final frame.

### PlayContext

- **类型**: `interface`
- **签名**: `interface PlayContext { page; signal; release; step; state; waitFor; advance; keyboard, … (+4) }`
- **说明**: The helper passed to a playthrough module's default export.

| 成员 | 必填 | 类型 |
|---|---|---|
| `page` | 是 | `Page` |
| `signal` | 是 | `AbortSignal` |
| `release` | 是 | `boolean` |
| `step` | 是 | `(name: string, run: () => Promise<T> \| T, options?: PlayStepOptions) => Promise<T>` |
| `state` | 是 | `(read?: string) => Promise<T>` |
| `waitFor` | 是 | `(predicate: (state: T) => boolean, options?: PlayWaitOptions) => Promise<T>` |
| `advance` | 是 | `(seconds: number, options?: PlayAdvanceOptions) => Promise<T>` |
| `keyboard` | 是 | `{ press(key: string): Promise<void>; hold<T = unknown>( keys: string \| readonly string[], until: nu…` |
| `mouse` | 是 | `{ click( at: PlayPoint, options?: { readonly button?: 'left' \| 'right' \| 'middle' }, ): Promise<voi…` |
| `wait` | 是 | `(ms: number) => Promise<void>` |
| `screenshot` | 是 | `(name: string) => Promise<PlayScreenshot>` |
| `reload` | 是 | `() => Promise<void>` |

### PlayErrorCode

- **类型**: `type`
- **签名**: `type PlayErrorCode = | 'play-script-invalid' | 'play-not-ready' | 'play-step-failed' | 'play-timeout' | 'play-runtime-failed'`
- **说明**: Closed failure codes of `forgeax project play`.

### PlayFailure

- **类型**: `type`
- **签名**: `type PlayFailure = { readonly message: string; readonly step?: string; readonly action?: string; readonly screenshot?: string; readonly rerunFrom?: string; readonly stepWithoutSetup?: string; readonl…`
- **说明**: One closed failure: `reason` narrows per `code`.

### PlayNotReadyReason

- **类型**: `type`
- **签名**: `type PlayNotReadyReason = | 'session-failed' | 'startup-failed' | 'input-closed' | 'busy' | 'lock-unavailable' | 'session-unavailable' | 'release-missing' | 'release-invalid'`
- **说明**: `busy`: another play of the project held its lock for the whole wait; `lock-unavailable`: the lock file could not be created or inspected.

### PlayOptions

- **类型**: `interface`
- **签名**: `interface PlayOptions { script?; backend?; headless?; viewports?; requireUi?; timeoutMs?; from?; steps?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `script` | 否 | `string` |
| `backend` | 否 | `CaptureBackend` |
| `headless` | 否 | `boolean` |
| `viewports` | 否 | `string` |
| `requireUi` | 否 | `boolean` |
| `timeoutMs` | 否 | `number` |
| `from` | 否 | `string` |
| `steps` | 否 | `string` |
| `timeScale` | 否 | `number` |
| `detail` | 否 | `boolean` |
| `progress` | 否 | `boolean` |
| `session` | 否 | `boolean` |
| `release` | 否 | `boolean` |
| `dist` | 否 | `string` |
| `headers` | 否 | `ReleaseHeaders` |

### PlayPoint

- **类型**: `type`
- **签名**: `type PlayPoint = | readonly [x: number, y: number] | { readonly x: number; readonly y: number }`
- **说明**: Canvas-normalized point: `[0, 0]` is the canvas top-left corner, `[1, 1]` its bottom-right.

### PlayReport

- **类型**: `interface`
- **签名**: `interface PlayReport { schemaVersion; passed; mode; dist?; headers?; externalRequests?; root; script, … (+22) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.1.0'` |
| `passed` | 是 | `boolean` |
| `mode` | 是 | `'private' \| 'session' \| 'release'` |
| `dist` | 否 | `string` |
| `headers` | 否 | `ReleaseHeaders` |
| `externalRequests` | 否 | `readonly string[]` |
| `root` | 是 | `string` |
| `script` | 是 | `string` |
| `outputDir` | 是 | `string` |
| `report` | 是 | `string` |
| `captureReport` | 否 | `string` |
| `url` | 否 | `string` |
| `backend` | 否 | `string` |
| `timings` | 是 | `{ readonly lockMs?: number; readonly openMs?: number; readonly readyMs?: number; readonly scriptMs?…` |
| `steps` | 是 | `readonly PlayStepRecord[]` |
| `screenshots` | 是 | `readonly PlayScreenshot[]` |
| `viewports` | 是 | `readonly string[]` |
| `returned` | 否 | `unknown` |
| `state` | 否 | `unknown` |
| `execution` | 否 | `ExecutionHealth \| 'unavailable'` |
| `rendererError` | 否 | `CaptureRendererError` |
| `errors` | 是 | `{ readonly console: readonly string[]; readonly page: readonly string[]; readonly inputWarnings: nu…` |
| `warnings` | 否 | `readonly PlayWarning[]` |
| `log` | 是 | `readonly string[]` |
| `range` | 否 | `PlayStepRange` |
| `timeScale` | 否 | `number` |
| `clock` | 否 | `PlayClockReport` |
| `final` | 否 | `false` |
| `nonFinal` | 否 | `readonly string[]` |
| `failure` | 否 | `PlayFailure` |

### PlayRuntimeCheck

- **类型**: `type`
- **签名**: `type PlayRuntimeCheck = | 'fatal' | 'renderer-error' | 'browser-errors' | 'flat-canvas' | 'ui-missing' | 'execution-unhealthy' | 'execution-unavailable' | 'final-frame-timeout' | 'external-request'`
- **说明**: The first final runtime check that failed after a passing script.

### PlayScreenshot

- **类型**: `interface`
- **签名**: `interface PlayScreenshot { name; path; rendered; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `path` | 是 | `string` |
| `rendered` | 是 | `boolean` |
| `digest` | 是 | `string` |

### PlayScript

- **类型**: `type`
- **签名**: `type PlayScript = (play: PlayContext) => unknown`

### PlayScriptInvalidReason

- **类型**: `type`
- **签名**: `type PlayScriptInvalidReason = 'missing' | 'import-failed' | 'no-default-export'`

### PlayStepFailureReason

- **类型**: `type`
- **签名**: `type PlayStepFailureReason = | 'script-error' | 'wait-timeout' | 'state-unavailable' | 'advance-invalid' | 'advance-failed' | 'setup-missing' | 'range-unmatched' | 'clock-failed'`
- **说明**: Why a playthrough step threw; `script-error` covers assertions and any other script throw.

### PlayStepOptions

- **类型**: `interface`
- **签名**: `interface PlayStepOptions { setup? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `setup` | 否 | `(play: PlayContext) => unknown` |

### PlayStepRange

- **类型**: `interface`
- **签名**: `interface PlayStepRange { from; to? }`
- **说明**: A run of consecutive top-level steps: `from` and `to` each name a step or give its 1-based position among the top-level `play.step` calls; `to` defaults to the last.

| 成员 | 必填 | 类型 |
|---|---|---|
| `from` | 是 | `string` |
| `to` | 否 | `string` |

### PlayWaitOptions

- **类型**: `interface`
- **签名**: `interface PlayWaitOptions { read?; timeoutMs? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 否 | `string` |
| `timeoutMs` | 否 | `number` |

### PlayWarning

- **类型**: `interface`
- **签名**: `interface PlayWarning { kind; count; screenshots; message; others? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `count` | 是 | `number` |
| `screenshots` | 是 | `readonly string[]` |
| `message` | 是 | `string` |
| `others` | 否 | `readonly string[]` |

### pluginCreateCommand

- **类型**: `function`
- **签名**: `(options: PluginCreateOptions) => Promise<CommandResult<unknown>>`

### PluginCreateOptions

- **类型**: `interface`
- **签名**: `interface PluginCreateOptions { path; module?; export?; packageId?; sourceKey?; config?; dryRun? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `module` | 否 | `string` |
| `export` | 否 | `string` |
| `packageId` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `config` | 否 | `unknown` |
| `dryRun` | 否 | `boolean` |

### pluginInspectCommand

- **类型**: `function`
- **签名**: `(options?: PluginInspectOptions) => Promise<CommandResult<unknown>>`

### PluginInspectOptions

- **类型**: `interface`
- **签名**: `interface PluginInspectOptions { guid? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 否 | `string` |

### pluginMigrateCommand

- **类型**: `function`
- **签名**: `(options: PluginMigrationOptions) => Promise<CommandResult<unknown>>`

### pluginMigrationDescriptor

- **类型**: `const`
- **签名**: `ToolDescriptor<PluginMigrationOptions, unknown>`

### PluginMigrationOptions

- **类型**: `interface`
- **签名**: `interface PluginMigrationOptions { output }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `output` | 是 | `string` |

### pluginRootCommand

- **类型**: `function`
- **签名**: `(options: PluginRootOptions) => Promise<CommandResult<unknown>>`
- **说明**: Replaces one root reference.

### PluginRootOptions

- **类型**: `interface`
- **签名**: `interface PluginRootOptions { realm; guid; dryRun? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `realm` | 是 | `keyof GameProjectRoots` |
| `guid` | 是 | `string \| null` |
| `dryRun` | 否 | `boolean` |

### PreviewCarrierRoute

- **类型**: `interface`
- **签名**: `interface PreviewCarrierRoute { lookup; lease; started; execute; exit; now? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lookup` | 是 | `() => CarrierOffer \| undefined` |
| `lease` | 是 | `(request: CarrierLeaseRequest) => CarrierResult<{ readonly leaseId: string }>` |
| `started` | 是 | `(leaseId: string) => CarrierResult<CarrierState>` |
| `execute` | 是 | `( leaseId: string, request: Omit<PreviewHostRequest, 'carrier'>, context: Pick<ToolExecutionContext…` |
| `exit` | 是 | `(leaseId: string) => CarrierResult<CarrierState>` |
| `now` | 否 | `() => number` |

### previewCommand

- **类型**: `function`
- **签名**: `(options?: PreviewOptions) => Promise<CommandResult<unknown>>`
- **说明**: Start static dist preview under one DevKit plugin and verify its manifest first.

### PreviewHostRequest

- **类型**: `interface`
- **签名**: `interface PreviewHostRequest { recipe; projectRoot?; carrier? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `recipe` | 是 | `ToolPreviewRecipeOptions` |
| `projectRoot` | 否 | `string` |
| `carrier` | 否 | `PreviewCarrierRoute` |

### PreviewHostResult

- **类型**: `interface`
- **签名**: `interface PreviewHostResult { actualCarrier; backendRequested?; backendObserved?; backendFallbackReason?; carrierTarget?; carrierFallbackReason?; capabilityFailure? }`
- **说明**: The browser run result plus the host-observed carrier and backend lane.

| 成员 | 必填 | 类型 |
|---|---|---|
| `actualCarrier` | 是 | `'headless-private' \| 'headed-private' \| 'visible-consumer'` |
| `backendRequested` | 否 | `CaptureBackend` |
| `backendObserved` | 否 | `CaptureBackendObserved` |
| `backendFallbackReason` | 否 | `string` |
| `carrierTarget` | 否 | `BrowserCarrierTarget` |
| `carrierFallbackReason` | 否 | `string` |
| `capabilityFailure` | 否 | `ToolDomainFailure` |

### PreviewHostRunner

- **类型**: `type`
- **签名**: `type PreviewHostRunner = ( request: PreviewHostRequest, context: ToolExecutionContext, ) => Promise< | { readonly ok: true; readonly value: PreviewHostResult } | { readonly ok: false; readonly error:…`

### previewOfflineAnalysisDescriptor

- **类型**: `const`
- **签名**: `ToolDescriptor<OfflineAnalysisRequest, OfflineAnalysisResult>`

### PreviewOptions

- **类型**: `interface`
- **签名**: `interface PreviewOptions { dist? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dist` | 否 | `string` |

### previewRunDescriptor

- **类型**: `const`
- **签名**: `ToolDescriptor<PreviewHostRequest, PreviewHostResult>`

### projectBuildDescriptor

- **类型**: `const`
- **签名**: `ToolDescriptor<BuildOptions, unknown>`

### projectCatalogueOperations

- **类型**: `const`
- **签名**: `{ list: () => Promise<KnownProjectResult<readonly KnownProjectEntry[]>>; register: (path: unknown) => Promise<KnownProjectResult<Readonly<{ root: string; id: string; name: string; lastOpenedAt: strin…`

### ProjectCommandOptions

- **类型**: `interface`
- **签名**: `interface ProjectCommandOptions { root?; json?; port?; viewportDebugView? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 否 | `string` |
| `json` | 否 | `boolean` |
| `port` | 否 | `number` |
| `viewportDebugView` | 否 | `boolean` |

### ProjectDirectoryEntry

- **类型**: `type`
- **签名**: `type ProjectDirectoryEntry = Readonly<{ path: string; name: string; hasForgeManifest: boolean; }>`

### ProjectDirectoryListing

- **类型**: `type`
- **签名**: `type ProjectDirectoryListing = Readonly<{ path: string; parent: string | null; directories: readonly ProjectDirectoryEntry[]; }>`

### ProjectFacts

- **类型**: `interface`
- **签名**: `interface ProjectFacts { root; id; name; roots; startupTimeoutMs?; frameTimeoutMs?; pointShadows?; shaderPublication?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `string` |
| `id` | 是 | `string` |
| `name` | 是 | `string` |
| `roots` | 是 | `GameProjectRoots` |
| `startupTimeoutMs` | 否 | `number \| null` |
| `frameTimeoutMs` | 否 | `number \| null` |
| `pointShadows` | 否 | `true` |
| `shaderPublication` | 否 | `'compiled' \| 'source'` |
| `assetRoots` | 是 | `readonly string[]` |
| `assetLibraries` | 是 | `readonly ProjectAssetLibrary[]` |
| `packageJson` | 是 | `Readonly<Record<string, unknown>>` |

### projectLintCommand

- **类型**: `function`
- **签名**: `(options?: ProjectCommandOptions) => Promise<ProjectLintResult>`

### ProjectLintDiagnostic

- **类型**: `interface`
- **签名**: `interface ProjectLintDiagnostic { ruleId; ownerPath; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ruleId` | 是 | `ProjectLintRuleId` |
| `ownerPath` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### ProjectLintError

- **类型**: `interface`
- **签名**: `interface ProjectLintError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'project-lint-failed'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly root: string; readonly diagnostics: readonly ProjectLintDiagnostic[]; }` |

### ProjectLintReport

- **类型**: `interface`
- **签名**: `interface ProjectLintReport { root }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `string` |

### ProjectLintResult

- **类型**: `type`
- **签名**: `type ProjectLintResult = | { readonly ok: true; readonly value: ProjectLintReport } | { readonly ok: false; readonly error: ProjectLintError }`

### ProjectLintRuleId

- **类型**: `type`
- **签名**: `type ProjectLintRuleId = | 'project-legacy-field' | 'project-schema-invalid' | 'project-reader-error' | 'project-realm-invalid' | 'project-ownership-orphan'`

### ProjectOwnershipGraph

- **类型**: `interface`
- **签名**: `interface ProjectOwnershipGraph { ownership; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ownership` | 是 | `readonly ProjectOwnershipNode[]` |
| `diagnostics` | 是 | `readonly ProjectLintDiagnostic[]` |

### ProjectOwnershipNode

- **类型**: `interface`
- **签名**: `interface ProjectOwnershipNode { module; ownerPath; realm; source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `string` |
| `ownerPath` | 是 | `string` |
| `realm` | 是 | `PluginBuildTarget` |
| `source` | 是 | `'plugin-asset'` |

### publishFailedPreviewCapture

- **类型**: `function`
- **签名**: `(projectRoot: string, runId: string, capture: ToolPreviewCaptureResult) => Promise<readonly ArtifactRef[]>`
- **说明**: A failed replay still owns the real capture evidence; it has no successful preview manifest.

### publishPreviewArtifacts

- **类型**: `function`
- **签名**: `(projectRoot: string, runId: string, result: PreviewHostResult, reportInput?: ResourcePreviewReportInput) => Promise<PreviewHostResult>`

### readEngineBinding

- **类型**: `function`
- **签名**: `(rootInput?: any) => Promise<CommandResult<EngineBinding | null>>`

### readProjectFacts

- **类型**: `function`
- **签名**: `(rootInput?: any) => Promise<CommandResult<ProjectFacts>>`

### rebuildToolCatalog

- **类型**: `function`
- **签名**: `<TArgs, TResult>(contributions: readonly ToolContribution<TArgs, TResult>[], current: ToolCatalog | undefined, authority: ToolCatalogAuthority) => ToolCatalog`

### recoverRhiDebugError

- **类型**: `function`
- **签名**: `(error: RhiDebugError) => string`

### registerKnownProject

- **类型**: `function`
- **签名**: `(root: string, options?: { path?: string; }) => Promise<KnownProjectResult<KnownProject>>`

### rememberKnownProject

- **类型**: `function`
- **签名**: `(project: ValidatedProject, { path }?: { path?: string; }) => Promise<KnownProjectResult<KnownProject>>`
- **说明**: Publish facts already validated by the project owner; no runtime/session state is stored.

### removeLiveDevSession

- **类型**: `function`
- **签名**: `(rootInput: string, options?: { readonly snapshot?: boolean; }) => Promise<void>`

### renderRhiDebugHelp

- **类型**: `function`
- **签名**: `() => string`

### ReplayBackendLease

- **类型**: `interface`
- **签名**: `interface ReplayBackendLease { release; adapterInfo?; timestampQuantization? }`
- **说明**: A replay backend the operation owns; `release` ends the fresh device after replay.

| 成员 | 必填 | 类型 |
|---|---|---|
| `release` | 是 | `() => void` |
| `adapterInfo` | 否 | `ReplayAdapterInfo` |
| `timestampQuantization` | 否 | `TimestampQuantization` |

### resolveProjectPort

- **类型**: `function`
- **签名**: `(port: number | undefined) => ProjectPortOptions`

### ResourcePreviewReportInput

- **类型**: `interface`
- **签名**: `interface ResourcePreviewReportInput { snapshot; subject; presentation; oracle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `snapshot` | 是 | `SnapshotRef` |
| `subject` | 是 | `ResourcePreviewReport['subject']` |
| `presentation` | 是 | `ResourcePreviewReport['presentation']` |
| `oracle` | 是 | `ResourcePreviewReport['oracle']` |

### retainBackendLifetime

- **类型**: `function`
- **签名**: `(root: string) => Promise<{ close(): Promise<void>; }>`

### retryable

- **类型**: `function`
- **签名**: `(outcome: LiveOutcome, operation: string, args: Record<string, unknown>) => boolean`
- **说明**: A rejection is retried only when repeating it cannot duplicate an effect or change its target: an unadmitted request never touched the instance, and an admitted observation that names no revision targ

### RHI_DEBUG_OPERATION_MANIFEST

- **类型**: `const`
- **签名**: `RhiDebugOperationManifest`

### RhiCaptureFrameValue

- **类型**: `interface`
- **签名**: `interface RhiCaptureFrameValue { kind; digest; bytes; source?; path? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `typeof RHI_TAPE_ARTIFACT_KIND` |
| `digest` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |
| `source` | 否 | `string` |
| `path` | 否 | `string` |

### RhiDebugOperationContext

- **类型**: `interface`
- **签名**: `interface RhiDebugOperationContext { captureFrame; readArtifact; createReplayBackend?; writeFile? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureFrame` | 是 | `( input?: RhiCaptureInput, ) => Promise<Result<CapturedRhiTape, RhiDebugError>>` |
| `readArtifact` | 是 | `(artifact: ArtifactRef) => Promise<CommandResult<Uint8Array>>` |
| `createReplayBackend` | 否 | `(tape: V7Tape) => Promise<CommandResult<ReplayBackendLease>>` |
| `writeFile` | 否 | `(path: string, bytes: Uint8Array) => Promise<CommandResult<string>>` |

### RhiDebugOperationDescriptor

- **类型**: `interface`
- **签名**: `interface RhiDebugOperationDescriptor { name; summary; inputSchema; outputSchema; recoveryCodes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `RhiDebugOperationName` |
| `summary` | 是 | `string` |
| `inputSchema` | 是 | `ToolJsonSchema` |
| `outputSchema` | 是 | `ToolJsonSchema` |
| `recoveryCodes` | 是 | `readonly string[]` |

### RhiDebugOperationInput

- **类型**: `type`
- **签名**: `type RhiDebugOperationInput = RhiOperationContracts[Name][0]`

### RhiDebugOperationName

- **类型**: `type`
- **签名**: `type RhiDebugOperationName = keyof RhiOperationContracts`

### RhiDebugOperationOutput

- **类型**: `type`
- **签名**: `type RhiDebugOperationOutput = RhiOperationContracts[Name][1]`

### RhiInspectInput

- **类型**: `interface`
- **签名**: `interface RhiInspectInput { artifact; workIndex; fields?; buffer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifact` | 是 | `ArtifactRef` |
| `workIndex` | 是 | `number` |
| `fields` | 否 | `readonly InspectField[]` |
| `buffer` | 否 | `{ readonly resourceId: string; readonly layout: BufferRecordLayout; readonly first: number; readonl…` |

### RhiInspectOutput

- **类型**: `interface`
- **签名**: `interface RhiInspectOutput { artifact; inspection; bufferRecords? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifact` | 是 | `ArtifactRef` |
| `inspection` | 是 | `Omit<WorkInspection, 'outputs'> & { readonly outputs?: readonly RhiInspectOutputRead[]; }` |
| `bufferRecords` | 否 | `BufferRecords` |

### RhiSummaryInput

- **类型**: `interface`
- **签名**: `interface RhiSummaryInput { artifact; passes?; label? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifact` | 是 | `ArtifactRef` |
| `passes` | 否 | `boolean` |
| `label` | 否 | `string` |

### RhiSummaryOutput

- **类型**: `interface`
- **签名**: `interface RhiSummaryOutput { artifact; summary }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifact` | 是 | `ArtifactRef` |
| `summary` | 是 | `FrameSummary \| RhiPassesSummary` |

### runBrowserPreviewHost

- **类型**: `function`
- **签名**: `(projectRoot: string, recipe: ToolPreviewRecipe, snapshot: SnapshotRef, runId: string, signal: AbortSignal, bootstrapRoot?: BootstrapRoot, resource?: ToolPreviewResourceRequest, options?: BrowserHost…`

### runBrowserResourcePreviewHost

- **类型**: `function`
- **签名**: `(projectRoot: string, recipe: ToolPreviewRecipe, snapshot: SnapshotRef, runId: string, signal: AbortSignal, resource: ToolPreviewResourceRequest, options?: BrowserHostOptions) => Promise<BrowserHostR…`

### runCarrierPreviewRoute

- **类型**: `function`
- **签名**: `<T>(presentation: ToolPreviewRecipeOptions["presentation"], carrier: PreviewCarrierRoute | undefined, executePrivate: () => Promise<PreviewRouteResult<T>>, executeConsumer?: (leaseId: string) => Prom…`

### runGenericTool

- **类型**: `function`
- **签名**: `(runtime: ToolRuntime, id: string, encodedArgs: string) => Promise<ToolTerminal<unknown>>`

### runLibraryTool

- **类型**: `function`
- **签名**: `<TArgs, TResult>(contribution: ToolContribution<TArgs, TResult>, args: TArgs, options?: ToolRunOptions) => Promise<ToolTerminal<TResult>>`

### runLiveDevDaemon

- **类型**: `function`
- **签名**: `(rootInput: string, port: number, sessionFile?: string | undefined, options?: LiveDevDaemonOptions) => Promise<void>`

### runLiveProjectProcess

- **类型**: `function`
- **签名**: `(rootInput: string, generationInput: string, projectPortInput?: string) => Promise<void>`
- **说明**: Internal dev resource entry; it is never a public command.

### runNamedTool

- **类型**: `function`
- **签名**: `(runtime: ToolRuntime, id: string, args: unknown) => Promise<ToolTerminal<unknown>>`

### runPreviewHost

- **类型**: `const`
- **签名**: `PreviewHostRunner`

### runRhiDebugOperation

- **类型**: `function`
- **签名**: `{ <Name extends RhiDebugOperationName>(name: Name, input: RhiDebugOperationInput<NoInfer<Name>>, context: RhiDebugOperationContext): Promise<CommandResult<RhiDebugOperationOutput<Name>>>; (name: RhiD…`

### runUnifiedCli

- **类型**: `function`
- **签名**: `(argv: readonly string[], options?: UnifiedCliOptions) => Promise<UnifiedCliResult>`

### sdkInstallCommand

- **类型**: `function`
- **签名**: `(options: SdkInstallOptions) => Promise<CommandResult<unknown>>`

### ServiceWireHandler

- **类型**: `type`
- **签名**: `type ServiceWireHandler = ( request: ServiceWireRequest, ) => Promise<ToolTerminal<unknown>> | ToolTerminal<unknown>`

### ServiceWireRequest

- **类型**: `interface`
- **签名**: `interface ServiceWireRequest { descriptorDigest; recipeDigest; args }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `descriptorDigest` | 是 | `string` |
| `recipeDigest` | 是 | `string` |
| `args` | 是 | `JsonValue` |

### shaderCheckCommand

- **类型**: `function`
- **签名**: `(options?: ShaderCheckOptions) => Promise<CommandResult<unknown>>`

### ShaderCheckOptions

- **类型**: `interface`
- **签名**: `interface ShaderCheckOptions { path? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 否 | `string` |

### SingleHtmlBundle

- **类型**: `interface`
- **签名**: `interface SingleHtmlBundle { entrySource; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entrySource` | 是 | `string` |
| `artifacts` | 是 | `readonly SingleHtmlBundleArtifact[]` |

### SingleHtmlBundleArtifact

- **类型**: `interface`
- **签名**: `interface SingleHtmlBundleArtifact { path; bytes; mediaType; moduleLinks? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |
| `mediaType` | 是 | `string` |
| `moduleLinks` | 否 | `readonly { readonly kind: 'import' \| 'url'; readonly start: number; readonly end: number; readonly …` |

### SingleHtmlPackageOptions

- **类型**: `interface`
- **签名**: `interface SingleHtmlPackageOptions { distRoot; output; manifest; bundle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distRoot` | 是 | `string` |
| `output` | 是 | `string` |
| `manifest` | 是 | `DistManifest` |
| `bundle` | 是 | `SingleHtmlBundle` |

### SingleHtmlPackageResult

- **类型**: `interface`
- **签名**: `interface SingleHtmlPackageResult { schemaVersion; format; target; project; base; html; checksumPath; distManifestSha256, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `format` | 是 | `typeof SINGLE_HTML_FORMAT` |
| `target` | 是 | `'file'` |
| `project` | 是 | `DistManifest['project']` |
| `base` | 是 | `DistManifest['base']` |
| `html` | 是 | `{ readonly path: string; readonly bytes: number; readonly sha256: string }` |
| `checksumPath` | 是 | `string` |
| `distManifestSha256` | 是 | `string` |
| `embeddedAssets` | 是 | `number` |
| `run` | 是 | `{ readonly local: string; readonly shared: string; }` |

### skillInstallCommand

- **类型**: `function`
- **签名**: `(options?: ProjectCommandOptions) => Promise<CommandResult<SkillInstallReport>>`

### skillVerifyCommand

- **类型**: `function`
- **签名**: `(options?: ProjectCommandOptions) => Promise<CommandResult<SkillInstallReport>>`

### SourceTransferOptions

- **类型**: `interface`
- **签名**: `interface SourceTransferOptions { sourceRoot; sourcePath; targetPath; cloneIdentities?; expectedRevision? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceRoot` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `targetPath` | 是 | `string` |
| `cloneIdentities` | 否 | `boolean` |
| `expectedRevision` | 否 | `string` |

### startDevKitBackend

- **类型**: `function`
- **签名**: `(rootInput: string, options?: { readonly hostPack?: string; readonly startupTimeoutMs?: number | null; readonly signal?: AbortSignal; readonly viewShell?: boolean; readonly lifetime?: "clients"; read…`

### startLiveDev

- **类型**: `function`
- **签名**: `(rootInput: string, options?: LiveStartOptions) => Promise<unknown>`
- **说明**: `dev start` is idempotent: it reuses a healthy owner of this build with the requested options and replaces any other recorded owner (dead, unresponsive, failed, from another DevKit build or with diffe

### startOnPreferredPort

- **类型**: `function`
- **签名**: `<T>(port: number, start: (port: number) => Promise<CommandResult<T>>) => Promise<CommandResult<T>>`

### stopDevKitBackend

- **类型**: `function`
- **签名**: `(rootInput: string) => Promise<{ root: any; phase: string; }>`

### TauriPlatform

- **类型**: `type`
- **签名**: `type TauriPlatform = 'windows' | 'macos' | 'linux' | 'android' | 'ios'`

### testCommand

- **类型**: `function`
- **签名**: `(options?: ProjectCommandOptions) => Promise<CommandResult<unknown>>`

### ToolCatalog

- **类型**: `interface`
- **签名**: `interface ToolCatalog { schemaVersion; authorityDigest; digest; entries }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `authorityDigest` | 是 | `string` |
| `digest` | 是 | `string` |
| `entries` | 是 | `readonly ToolCatalogEntry[]` |

### ToolCatalogAuthority

- **类型**: `interface`
- **签名**: `interface ToolCatalogAuthority { authorityDigest?; root?; read?; projectionPath? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `authorityDigest` | 否 | `string` |
| `root` | 否 | `string` |
| `read` | 否 | `() => Promise<ToolCatalogAuthoritySnapshot>` |
| `projectionPath` | 否 | `string` |

### ToolCatalogAuthoritySnapshot

- **类型**: `interface`
- **签名**: `interface ToolCatalogAuthoritySnapshot { authorityDigest; descriptors }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `authorityDigest` | 是 | `string` |
| `descriptors` | 是 | `readonly ToolDescriptor[]` |

### ToolCatalogEntry

- **类型**: `interface`
- **签名**: `interface ToolCatalogEntry { path; argsSchema?; resultSchema? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `readonly string[]` |
| `argsSchema` | 否 | `string` |
| `resultSchema` | 否 | `string` |

### ToolCatalogLoadResult

- **类型**: `type`
- **签名**: `type ToolCatalogLoadResult = | { readonly ok: true; readonly value: ToolCatalog; } | { readonly ok: false; readonly error: { readonly code: 'tool-catalog-authority-unreadable' | 'tool-catalog-project…`

### ToolClient

- **类型**: `interface`
- **签名**: `interface ToolClient { list; describe; runPath; run; dispose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `list` | 是 | `() => readonly ToolCatalogEntry[]` |
| `describe` | 是 | `(id: string) => ToolCatalogEntry \| undefined` |
| `runPath` | 是 | `<TResult = unknown>( path: readonly string[] \| string, args: unknown, options?: ToolRunOptions, ) =…` |
| `run` | 是 | `<TResult = unknown>( id: string, args: unknown, options?: ToolRunOptions, ) => Promise<ToolTerminal…` |
| `dispose` | 否 | `() => Promise<void>` |

### ToolClientOptions

- **类型**: `interface`
- **签名**: `interface ToolClientOptions { projectRoot; context?; realmOwners?; baseContributions?; projectDiscovery?; toolApi? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `projectRoot` | 是 | `string` |
| `context` | 否 | `Context` |
| `realmOwners` | 否 | `readonly ToolRealmOwner[]` |
| `baseContributions` | 否 | `readonly ToolContribution[]` |
| `projectDiscovery` | 否 | `(projectRoot: string) => Promise<readonly ProjectToolBinding[]>` |
| `toolApi` | 否 | `ToolApi` |

### ToolRealmOwner

- **类型**: `interface`
- **签名**: `interface ToolRealmOwner { contributions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `contributions` | 是 | `ToolApiProviderInput['tools']` |

### UnifiedCliResult

- **类型**: `interface`
- **签名**: `interface UnifiedCliResult { ok; command?; value?; artifacts?; error?; omitted? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `boolean` |
| `command` | 否 | `string` |
| `value` | 否 | `unknown` |
| `artifacts` | 否 | `readonly ArtifactRef[]` |
| `error` | 否 | `{ readonly code: string; readonly expected?: string; readonly hint?: string; readonly detail?: unkn…` |
| `omitted` | 否 | `{ readonly fields: readonly string[]; readonly flag: '--detail' }` |

### validateHostBinding

- **类型**: `function`
- **签名**: `(binding: DevKitHostBinding) => void`

### verifyDist

- **类型**: `function`
- **签名**: `(rootInput: string) => Promise<CommandResult<DistManifest>>`

### waitForBrowserToolHost

- **类型**: `function`
- **签名**: `(realm: Page | Frame, name: "__forgeaxToolHost" | "__forgeaxToolReplayHost", timeoutMs?: number) => Promise<void>`
- **说明**: Observe the generated Host's readiness within its existing startup budget.

### waitForFirstFrame

- **类型**: `function`
- **签名**: `(session: BrowserCaptureSession, timeoutMs?: number | null) => Promise<boolean>`

### writeDistManifest

- **类型**: `function`
- **签名**: `(facts: ProjectFacts, base: string, rootInput?: any, target?: NonNullable<BuildOptions["target"]>, materialProfile?: BuildOptions["materialProfile"]) => Promise<DistManifest>`

### writeSingleHtml

- **类型**: `function`
- **签名**: `(options: SingleHtmlPackageOptions) => Promise<CommandResult<SingleHtmlPackageResult>>`
