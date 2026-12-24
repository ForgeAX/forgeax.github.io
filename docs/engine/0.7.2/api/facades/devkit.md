# @forgeax/engine/devkit

> ForgeAX Engine 0.7.2 · Tier: `game` · 163 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit';
```

## Exports

### ArtifactRef

- **Kind**: `interface`
- **Signature**: `interface ArtifactRef { kind; digest; source; path? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `typeof RHI_TAPE_ARTIFACT_KIND` |
| `digest` | yes | `string` |
| `source` | yes | `string` |
| `path` | no | `string` |

### assetLibrarySourceIdentity

- **Kind**: `function`
- **Signature**: `(libraries: readonly ProjectAssetLibrary[], path: string) => string | undefined`
- **Summary**: Catalog identity of a library source: `<specifier>/<path inside the library>`.

### BootstrapRoot

- **Kind**: `type`
- **Signature**: `type BootstrapRoot = 'project-bootstrap' | 'resource-bootstrap'`
- **Summary**: Physical preview root that a browser host boots.

### BrowserCapture

- **Kind**: `interface`
- **Signature**: `interface BrowserCapture { open; warmup?; close }`

| Member | Required | Type |
|---|---|---|
| `open` | yes | `(options: BrowserCaptureOpenOptions) => Promise<BrowserCaptureSession>` |
| `warmup` | no | `(options: BrowserCaptureOpenOptions) => Promise<void>` |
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

### BrowserLaunchProfile

- **Kind**: `type`
- **Signature**: `type BrowserLaunchProfile = 'development' | 'release'`

### buildXrAndroidApk

- **Kind**: `function`
- **Signature**: `(options?: XrBuildApkOptions) => Promise<CommandResult<XrBuildApkReceipt>>`
- **Summary**: Builds a signed vendor-neutral OpenXR 1.1 Android ARM64 APK via `packages/native-runtime/scripts/build-openxr-android-apk.mjs`.

### callDevKitBackend

- **Kind**: `function`
- **Signature**: `(root: string, operation: string, args?: unknown) => Promise<unknown>`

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

### CompareEvidenceOptions

- **Kind**: `interface`
- **Signature**: `interface CompareEvidenceOptions { region?; cameraEpsilon?; timeEpsilon? }`

| Member | Required | Type |
|---|---|---|
| `region` | no | `EvidenceRegion` |
| `cameraEpsilon` | no | `number` |
| `timeEpsilon` | no | `number` |

### compareRetainedEvidence

- **Kind**: `function`
- **Signature**: `(storeFactory: (rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<OperationHistoryStore>, rootInput: string, beforeSelector: EvidenceSelector, afterSelect…`
- **Summary**: Compare two retained outputs at matched camera, time, and quality, reporting every input mismatch.

### createBrowserCapture

- **Kind**: `function`
- **Signature**: `(root: string, options?: { readonly retainBrowser?: boolean; }) => BrowserCapture`
- **Summary**: `retainBrowser` keeps each launched browser for the owner's next session (a live reload opens a fresh page in the warm browser); `close` releases it.

### createCliRhiDebugOperationContext

- **Kind**: `function`
- **Signature**: `() => RhiDebugOperationContext`

### createDevKitBackend

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: { readonly hostPack?: string; readonly restoreWorkspace?: boolean; readonly signal?: AbortSignal; readonly viewBootstrap?: DevKitBackend["viewBootstrap"]; }) => Promise<…`
- **Summary**: The resident workspace owns domain plugins; a Pack-owned host root remains optional.

### createDevKitWorkspaceProvider

- **Kind**: `function`
- **Signature**: `(options?: DevKitWorkspaceProviderOptions) => EngineWorkspaceProvider`
- **Summary**: Create the DevKit workspace provider used by a real project server.

### CreateEvidenceFromEntryOptions

- **Kind**: `interface`
- **Signature**: `interface CreateEvidenceFromEntryOptions { artifactIndex?; region?; note?; projectId?; projectName?; sources?; inputs? }`

| Member | Required | Type |
|---|---|---|
| `artifactIndex` | no | `number` |
| `region` | no | `EvidenceRegion` |
| `note` | no | `string` |
| `projectId` | no | `string` |
| `projectName` | no | `string` |
| `sources` | no | `readonly EvidenceProducerSource[]` |
| `inputs` | no | `EvidenceComparisonInputs` |

### createEvidenceHistoryTools

- **Kind**: `function`
- **Signature**: `(storeFactory: (rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<OperationHistoryStore>, defaultRoot?: string) => readonly ToolContribution[]`
- **Summary**: Tool contributions registered alongside `engine.history.*` for CLI, SDK, and Workspace callers.

### createEvidenceReferenceFromHistoryEntry

- **Kind**: `function`
- **Signature**: `(entry: OperationHistoryEntry, options?: CreateEvidenceFromEntryOptions) => EvidenceReference`
- **Summary**: Build a portable, generation-safe evidence reference from an existing operation-history entry.

### createInitPlan

- **Kind**: `function`
- **Signature**: `(facts: ProjectFacts, engine?: Pick<EngineAuthoringManifest, "engineVersion" | "packages" | "requirements">) => CommandResult<InitPlan>`

### createNodePackProgramHost

- **Kind**: `function`
- **Signature**: `(directory: string) => PackProgramHost`
- **Summary**: Persistent native ESM files.

### createNodePackProgramImports

- **Kind**: `function`
- **Signature**: `(root: string, specifiers?: readonly string[]) => Promise<Readonly<Record<string, PackProgramImport>>>`
- **Summary**: Native Node imports resolve to the same Engine selection as native compilation.

### createOperationHistoryStore

- **Kind**: `function`
- **Signature**: `(rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<{ root: any; list({ limit, before, }?: { limit?: number; before?: string; }): Promise<OperationHistoryP…`
- **Summary**: Node-owned durable command receipts; no renderer, View, background game, or parallel run authority.

### createOperationHistoryTools

- **Kind**: `function`
- **Signature**: `(defaultRoot?: string) => ToolContribution<unknown, unknown>[]`

### createViteConfig

- **Kind**: `function`
- **Signature**: `(facts: ProjectFacts, command: "serve" | "build", base?: string, options?: { readonly initialSources?: PluginSourceInventory; readonly programDelivery?: "native"; readonly materialProfile?: BuildOpti…`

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
- **Signature**: `type EngineBindingMode = 'installed' | 'local'`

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

### EVIDENCE_REFERENCE_SCHEMA_VERSION

- **Kind**: `const`
- **Signature**: `"forgeax.evidence-ref/1"`

### EvidenceActiveRunSnapshot

- **Kind**: `interface`
- **Signature**: `interface EvidenceActiveRunSnapshot { active; kind?; pid?; runId?; worldId?; revision?; loadId?; phase? }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `boolean` |
| `kind` | no | `'live-dev' \| 'live-run'` |
| `pid` | no | `number` |
| `runId` | no | `string` |
| `worldId` | no | `string` |
| `revision` | no | `string` |
| `loadId` | no | `string` |
| `phase` | no | `string` |

### EvidenceCameraSnapshot

- **Kind**: `interface`
- **Signature**: `interface EvidenceCameraSnapshot { projection?; far?; near?; fov?; position?; target?; pivot?; viewMatrix?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `projection` | no | `string` |
| `far` | no | `number` |
| `near` | no | `number` |
| `fov` | no | `number` |
| `position` | no | `readonly number[]` |
| `target` | no | `readonly number[]` |
| `pivot` | no | `readonly number[]` |
| `viewMatrix` | no | `readonly number[]` |
| `projectionMatrix` | no | `readonly number[]` |

### EvidenceComparisonInputs

- **Kind**: `interface`
- **Signature**: `interface EvidenceComparisonInputs { camera?; time?; quality? }`

| Member | Required | Type |
|---|---|---|
| `camera` | no | `EvidenceCameraSnapshot` |
| `time` | no | `EvidenceTimeSnapshot` |
| `quality` | no | `EvidenceQualitySnapshot` |

### EvidenceComparisonResult

- **Kind**: `interface`
- **Signature**: `interface EvidenceComparisonResult { schemaVersion; matchedInputs; mismatches; before; after; pixelComparison }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'forgeax.evidence-compare/1'` |
| `matchedInputs` | yes | `boolean` |
| `mismatches` | yes | `readonly EvidenceInputMismatch[]` |
| `before` | yes | `EvidenceResolution` |
| `after` | yes | `EvidenceResolution` |
| `pixelComparison` | yes | `\| ({ readonly available: true } & EvidencePixelDiff) \| { readonly available: false; readonly reason…` |

### EvidenceCoordinateMapping

- **Kind**: `interface`
- **Signature**: `interface EvidenceCoordinateMapping { viewport; canvas?; display?; scene?; normalized?; region?; customDisplayMapping? }`

| Member | Required | Type |
|---|---|---|
| `viewport` | yes | `{ readonly width: number; readonly height: number }` |
| `canvas` | no | `{ readonly width: number; readonly height: number }` |
| `display` | no | `{ readonly x: number; readonly y: number }` |
| `scene` | no | `{ readonly x: number; readonly y: number }` |
| `normalized` | no | `{ readonly u: number; readonly v: number }` |
| `region` | no | `EvidenceRegion` |
| `customDisplayMapping` | no | `boolean` |

### EvidenceEntityReference

- **Kind**: `interface`
- **Signature**: `interface EvidenceEntityReference { entityId; worldId; handle; index; generation; name? }`

| Member | Required | Type |
|---|---|---|
| `entityId` | yes | `string` |
| `worldId` | yes | `string` |
| `handle` | yes | `number` |
| `index` | yes | `number` |
| `generation` | yes | `number` |
| `name` | no | `string \| null` |

### EvidenceEntityResolution

- **Kind**: `type`
- **Signature**: `type EvidenceEntityResolution = | { readonly available: true; readonly status: 'live-exact' | 'retained-only'; readonly entity: EvidenceEntityReference; } | { readonly available: false; readonly stat…`

### EvidenceInputMismatch

- **Kind**: `interface`
- **Signature**: `interface EvidenceInputMismatch { category; field; reason; before?; after?; maxDelta? }`

| Member | Required | Type |
|---|---|---|
| `category` | yes | `'camera' \| 'time' \| 'quality'` |
| `field` | yes | `string` |
| `reason` | yes | `'different' \| 'missing'` |
| `before` | no | `unknown` |
| `after` | no | `unknown` |
| `maxDelta` | no | `number` |

### EvidenceLimitation

- **Kind**: `interface`
- **Signature**: `interface EvidenceLimitation { code; message; detail? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `EvidenceLimitationCode` |
| `message` | yes | `string` |
| `detail` | no | `Readonly<Record<string, unknown>>` |

### EvidenceLimitationCode

- **Kind**: `type`
- **Signature**: `type EvidenceLimitationCode = | 'history-entry-missing' | 'history-root-mismatch' | 'artifact-expired' | 'artifact-digest-mismatch' | 'object-identity-unavailable' | 'another-active-run' | 'run-not-a…`

### EvidenceLiveEntitySnapshot

- **Kind**: `interface`
- **Signature**: `interface EvidenceLiveEntitySnapshot { worldId; entities; viewport? }`

| Member | Required | Type |
|---|---|---|
| `worldId` | yes | `string` |
| `entities` | yes | `readonly { readonly handle: number; readonly index?: number; readonly generation?: number; readonly…` |
| `viewport` | no | `{ readonly width: number; readonly height: number }` |

### EvidencePixelDiff

- **Kind**: `interface`
- **Signature**: `interface EvidencePixelDiff { width; height; totalPixels; changedPixels; changedRatio; meanAbsChannelDelta; maxChannelDelta; identical, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `totalPixels` | yes | `number` |
| `changedPixels` | yes | `number` |
| `changedRatio` | yes | `number` |
| `meanAbsChannelDelta` | yes | `number` |
| `maxChannelDelta` | yes | `number` |
| `identical` | yes | `boolean` |
| `region` | no | `EvidenceRegion & { readonly totalPixels: number; readonly changedPixels: number; readonly changedRa…` |

### EvidenceProducerSource

- **Kind**: `interface`
- **Signature**: `interface EvidenceProducerSource { kind; guid?; sourcePath?; sourceKey?; revision?; digest?; outputSetDigest?; generation?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'asset' \| 'procedural' \| 'scene-entity'` |
| `guid` | no | `string` |
| `sourcePath` | no | `string` |
| `sourceKey` | no | `string` |
| `revision` | no | `string` |
| `digest` | no | `string` |
| `outputSetDigest` | no | `string` |
| `generation` | no | `number` |
| `component` | no | `string` |
| `field` | no | `string` |
| `slotName` | no | `string` |
| `address` | no | `JsonValue` |

### EvidenceQualitySnapshot

- **Kind**: `interface`
- **Signature**: `interface EvidenceQualitySnapshot { viewport?; backend?; viewportOutputMode?; configurationRevision?; dpr?; renderScale? }`

| Member | Required | Type |
|---|---|---|
| `viewport` | no | `{ readonly width: number; readonly height: number }` |
| `backend` | no | `string` |
| `viewportOutputMode` | no | `string` |
| `configurationRevision` | no | `number` |
| `dpr` | no | `number` |
| `renderScale` | no | `number` |

### EvidenceReference

- **Kind**: `interface`
- **Signature**: `interface EvidenceReference { schemaVersion; kind; createdAt; project; sourceSurface; target; frame; coordinates?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof EVIDENCE_REFERENCE_SCHEMA_VERSION` |
| `kind` | yes | `EvidenceReferenceKind` |
| `createdAt` | yes | `string` |
| `project` | yes | `{ readonly root: string; readonly id?: string; readonly name?: string; }` |
| `sourceSurface` | yes | `EvidenceSourceSurface` |
| `target` | yes | `{ readonly kind: EvidenceTargetKind; readonly targetId?: string; readonly targetGeneration?: number…` |
| `frame` | yes | `{ readonly frameId?: number; readonly deviceGeneration?: number; readonly viewIdentity?: string; re…` |
| `coordinates` | no | `EvidenceCoordinateMapping` |
| `objectIdentityAvailable` | yes | `boolean` |
| `objectIdentityUnavailableReason` | no | `string` |
| `entity` | no | `EvidenceEntityReference` |
| `sources` | no | `readonly EvidenceProducerSource[]` |
| `history` | no | `{ readonly operationId: string; readonly operation: string; readonly artifactIndex?: number; readon…` |
| `inputs` | no | `EvidenceComparisonInputs` |
| `note` | no | `string` |

### EvidenceReferenceKind

- **Kind**: `type`
- **Signature**: `type EvidenceReferenceKind = 'entity-pick' | 'frame' | 'region'`

### EvidenceRegion

- **Kind**: `interface`
- **Signature**: `interface EvidenceRegion { x; y; width; height }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### EvidenceResolution

- **Kind**: `interface`
- **Signature**: `interface EvidenceResolution { schemaVersion; status; reference; history?; runState; entityResolution; sources; limitations }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof EVIDENCE_REFERENCE_SCHEMA_VERSION` |
| `status` | yes | `'resolved' \| 'partial' \| 'unavailable'` |
| `reference` | yes | `EvidenceReference` |
| `history` | no | `{ readonly available: boolean; readonly operationId: string; readonly operation?: string; readonly …` |
| `runState` | yes | `{ readonly status: 'matching-active-run' \| 'another-active-run' \| 'no-active-run' \| 'unverified'; r…` |
| `entityResolution` | yes | `EvidenceEntityResolution` |
| `sources` | yes | `readonly EvidenceProducerSource[]` |
| `limitations` | yes | `readonly EvidenceLimitation[]` |

### EvidenceSelector

- **Kind**: `type`
- **Signature**: `type EvidenceSelector = | EvidenceReference | string | { readonly operationId: string; readonly artifactIndex?: number }`

### EvidenceSourceSurface

- **Kind**: `type`
- **Signature**: `type EvidenceSourceSurface = | 'viewport-pick' | 'run-observe' | 'capture' | 'operation-history'`

### EvidenceTargetKind

- **Kind**: `type`
- **Signature**: `type EvidenceTargetKind = | 'workspace-preview' | 'workspace-play' | 'live-dev' | 'live-run' | 'unknown'`

### EvidenceTimeSnapshot

- **Kind**: `interface`
- **Signature**: `interface EvidenceTimeSnapshot { frameId?; elapsedSeconds?; capturedAt?; revision? }`

| Member | Required | Type |
|---|---|---|
| `frameId` | no | `number` |
| `elapsedSeconds` | no | `number` |
| `capturedAt` | no | `string` |
| `revision` | no | `string` |

### formatEvidenceReference

- **Kind**: `function`
- **Signature**: `(reference: EvidenceReference) => string`
- **Summary**: Encode an evidence reference into a single-line copyable token.

### inspectEngineWorkspace

- **Kind**: `function`
- **Signature**: `(workspaceInput: string) => Promise<CommandResult<EngineWorkspaceStatus>>`

### inspectNativeToolchainDoctor

- **Kind**: `function`
- **Signature**: `(projectRoot?: any) => Promise<CommandResult<NativeDoctorReport>>`
- **Summary**: Inspects local ForgeAX native runtime prerequisites (V8 13.6 SDK cache, built Layer 1/2 V8 Host artifacts, mobile host templates, and Android SDK path) without mutating disk.

### inspectXrToolchainDoctor

- **Kind**: `function`
- **Signature**: `(projectRoot?: any) => Promise<CommandResult<XrDoctorReport>>`
- **Summary**: Inspects local OpenXR 1.1 Android build & device-verification prerequisites (SDK/NDK/JDK, Rust aarch64-linux-android target, XR flavor manifests, scripts, and online ADB emulators/headsets) without mu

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

### LiveDevBackend

- **Kind**: `type`
- **Signature**: `type LiveDevBackend = 'auto' | 'hardware' | 'software'`

### liveDevControl

- **Kind**: `function`
- **Signature**: `(rootInput: string, operation: Exclude<LiveOperation, "status">, value?: unknown, options?: { readonly snapshot?: boolean; readonly requestTimeoutMs?: number; readonly signal?: AbortSignal; }) => Pro…`

### LiveDevDaemonOptions

- **Kind**: `interface`
- **Signature**: `interface LiveDevDaemonOptions { snapshot?; signal?; onReady?; headless?; backend?; workers?; animation?; rhiCapture?, … (+3) }`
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
| `port` | no | `number` |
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

### NativeDoctorReport

- **Kind**: `interface`
- **Signature**: `interface NativeDoctorReport { platform; arch; v8SdkDir; v8SdkManifestPresent; desktopV8HostBinary; androidAar; iosXcframework; mobileHostTemplatesDir, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `NodeJS.Platform` |
| `arch` | yes | `string` |
| `v8SdkDir` | yes | `string \| null` |
| `v8SdkManifestPresent` | yes | `boolean` |
| `desktopV8HostBinary` | yes | `string \| null` |
| `androidAar` | yes | `string \| null` |
| `iosXcframework` | yes | `string \| null` |
| `mobileHostTemplatesDir` | yes | `string \| null` |
| `androidSdkDir` | yes | `string \| null` |

### NodeImportScanReport

- **Kind**: `interface`
- **Signature**: `interface NodeImportScanReport { scannedFiles; violations }`

| Member | Required | Type |
|---|---|---|
| `scannedFiles` | yes | `number` |
| `violations` | yes | `readonly NodeImportViolation[]` |

### NodeImportViolation

- **Kind**: `interface`
- **Signature**: `interface NodeImportViolation { file; specifier }`

| Member | Required | Type |
|---|---|---|
| `file` | yes | `string` |
| `specifier` | yes | `string` |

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

### OperationHistoryStore

- **Kind**: `type`
- **Signature**: `type OperationHistoryStore = Awaited<ReturnType<typeof createOperationHistoryStore>>`

### OperationHistoryStoreOptions

- **Kind**: `interface`
- **Signature**: `interface OperationHistoryStoreOptions { maxEntries?; maxBytes? }`

| Member | Required | Type |
|---|---|---|
| `maxEntries` | no | `number` |
| `maxBytes` | no | `number` |

### OperationHistorySummary

- **Kind**: `type`
- **Signature**: `type OperationHistorySummary = Omit< OperationHistoryEntry, 'args' | 'result' | 'failure' | 'artifacts' > & { artifactCount: number; imageCount: number }`

### PackProgramHostFactory

- **Kind**: `type`
- **Signature**: `type PackProgramHostFactory = ( imports: Readonly<Record<string, PackProgramImport>>, loadImport: (specifier: string) => Promise<Readonly<Record<string, unknown>>>, ) => PackProgramHost`
- **Summary**: A realm host borrows the executing Engine's actual module namespaces.

### parseEvidenceEntityId

- **Kind**: `function`
- **Signature**: `(entityId: string, expectedWorldId?: string) => EvidenceEntityReference | undefined`
- **Summary**: Decode `${targetId}:${worldId}:${u32Handle}` into full generation-bearing identity.

### parseEvidenceReference

- **Kind**: `function`
- **Signature**: `(input: unknown) => EvidenceReference`
- **Summary**: Parse either a `forgeax-evidence:v1:...` token, JSON string, or plain object.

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

### probeActiveProjectRun

- **Kind**: `function`
- **Signature**: `(root: string) => Promise<EvidenceActiveRunSnapshot>`
- **Summary**: Read-only on-disk inspection of whether a dev or snapshot run daemon is currently alive for this project.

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

### readProjectFacts

- **Kind**: `function`
- **Signature**: `(rootInput?: any) => Promise<CommandResult<ProjectFacts>>`

### ReplayBackendLease

- **Kind**: `interface`
- **Signature**: `interface ReplayBackendLease { release; adapterInfo?; timestampQuantization? }`
- **Summary**: A replay backend the operation owns; `release` ends the fresh device after replay.

| Member | Required | Type |
|---|---|---|
| `release` | yes | `() => void` |
| `adapterInfo` | no | `ReplayAdapterInfo` |
| `timestampQuantization` | no | `TimestampQuantization` |

### ResolveEvidenceOptions

- **Kind**: `interface`
- **Signature**: `interface ResolveEvidenceOptions { liveWorld?; activeRunProbe?; store?; historyOptions? }`

| Member | Required | Type |
|---|---|---|
| `liveWorld` | no | `EvidenceLiveEntitySnapshot` |
| `activeRunProbe` | no | `(root: string) => Promise<EvidenceActiveRunSnapshot>` |
| `store` | no | `OperationHistoryStore` |
| `historyOptions` | no | `OperationHistoryStoreOptions` |

### resolveEvidenceReference

- **Kind**: `function`
- **Signature**: `(storeFactory: (rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<OperationHistoryStore>, rootInput: string, input: EvidenceReference | string | { readonl…`

### resolveProjectPort

- **Kind**: `function`
- **Signature**: `(port: number | undefined) => ProjectPortOptions`

### retainBackendLifetime

- **Kind**: `function`
- **Signature**: `(root: string) => Promise<{ close(): Promise<void>; }>`

### RhiDebugOperationContext

- **Kind**: `interface`
- **Signature**: `interface RhiDebugOperationContext { captureFrame; readArtifact; tapeFromKernelJournal?; openReplaySession?; createReplayBackend?; writeFile? }`

| Member | Required | Type |
|---|---|---|
| `captureFrame` | yes | `( input?: RhiCaptureInput, ) => Promise<Result<CapturedRhiTape, RhiDebugError>>` |
| `readArtifact` | yes | `(artifact: ArtifactRef) => Promise<CommandResult<Uint8Array>>` |
| `tapeFromKernelJournal` | no | `(journal: Uint8Array) => Promise<CommandResult<Uint8Array>>` |
| `openReplaySession` | no | `( tapeBytes: Uint8Array, tape: Tape, operation: RhiDebugOperationName, ) => Promise<CommandResult<O…` |
| `createReplayBackend` | no | `(tape: Tape) => Promise<CommandResult<ReplayBackendLease>>` |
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
- **Signature**: `type RhiDebugOperationName = | 'rhi.capture' | 'rhi.summary' | 'rhi.inspect' | 'rhi.read' | 'rhi.timing' | 'rhi.diff'`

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

### runLiveDevDaemon

- **Kind**: `function`
- **Signature**: `(rootInput: string, port: number, sessionFile?: string | undefined, options?: LiveDevDaemonOptions) => Promise<void>`

### runRhiDebugOperation

- **Kind**: `function`
- **Signature**: `{ <Name extends RhiDebugOperationName>(name: Name, input: RhiDebugOperationInput<NoInfer<Name>>, context: RhiDebugOperationContext): Promise<CommandResult<RhiDebugOperationOutput<Name>>>; (name: RhiD…`

### runUnifiedCli

- **Kind**: `function`
- **Signature**: `(argv: readonly string[], options?: UnifiedCliOptions) => Promise<UnifiedCliResult>`

### ScaffoldedMobileHostReceipt

- **Kind**: `interface`
- **Signature**: `interface ScaffoldedMobileHostReceipt { platform; outputDir; bundleId; appName; version; runtimeArtifactCopied; gameBundleCopied? }`

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `MobileNativePlatform` |
| `outputDir` | yes | `string` |
| `bundleId` | yes | `string` |
| `appName` | yes | `string` |
| `version` | yes | `string` |
| `runtimeArtifactCopied` | yes | `string \| null` |
| `gameBundleCopied` | no | `string \| null` |

### scaffoldMobileCommercialHost

- **Kind**: `function`
- **Signature**: `(options: ScaffoldMobileHostOptions) => Promise<CommandResult<ScaffoldedMobileHostReceipt>>`
- **Summary**: Scaffolds a standard committable Android Gradle or iOS XcodeGen commercial host shell backed by `@forgeax/engine-platform-native` (`forgeax-runtime.aar` / `ForgeaxRuntime.xcframework` + in-process `Na

### ScaffoldMobileHostOptions

- **Kind**: `interface`
- **Signature**: `interface ScaffoldMobileHostOptions { platform; outputDir; bundleId; appName; version?; runtimeArtifactPath?; gameBundleDir?; templateRoot? }`

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `MobileNativePlatform` |
| `outputDir` | yes | `string` |
| `bundleId` | yes | `string` |
| `appName` | yes | `string` |
| `version` | no | `string` |
| `runtimeArtifactPath` | no | `string` |
| `gameBundleDir` | no | `string` |
| `templateRoot` | no | `string` |

### scanBundleForNodeImports

- **Kind**: `function`
- **Signature**: `(targetPath: string) => Promise<CommandResult<NodeImportScanReport>>`
- **Summary**: Static zero-`node:*` gate for native game bundles (Design Doc Hard Redline #5).

### startDevKitBackend

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: { readonly hostPack?: string; readonly startupTimeoutMs?: number | null; readonly signal?: AbortSignal; readonly viewShell?: boolean; readonly lifetime?: "clients"; read…`

### startLiveDev

- **Kind**: `function`
- **Signature**: `(rootInput: string, options?: LiveStartOptions) => Promise<unknown>`
- **Summary**: `dev start` is idempotent: it reuses a healthy owner of this build with the requested options and replaces any other recorded owner (dead, unresponsive, failed, from another DevKit build or with diffe

### stopDevKitBackend

- **Kind**: `function`
- **Signature**: `(rootInput: string) => Promise<{ root: any; phase: string; }>`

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

### verifyEntityIdentity

- **Kind**: `function`
- **Signature**: `(entity: EvidenceEntityReference, live: EvidenceLiveEntitySnapshot) => EvidenceEntityResolution`
- **Summary**: Verify a referenced entity generation against a live World snapshot without aliasing reused slots.

### verifyXrDevice

- **Kind**: `function`
- **Signature**: `(options?: XrVerifyDeviceOptions) => Promise<CommandResult<XrVerifyDeviceReceipt>>`
- **Summary**: Runs automated Tier 2 (Emulator) or Tier 3 (Retail Headset) OpenXR verification via `packages/native-runtime/scripts/verify-openxr-device.mjs`.

### XrAdbDeviceInfo

- **Kind**: `interface`
- **Signature**: `interface XrAdbDeviceInfo { serial; kind; model?; device? }`

| Member | Required | Type |
|---|---|---|
| `serial` | yes | `string` |
| `kind` | yes | `'emulator' \| 'hardware'` |
| `model` | no | `string` |
| `device` | no | `string` |

### XrAndroidFlavor

- **Kind**: `type`
- **Signature**: `type XrAndroidFlavor = 'openxr-generic' | 'openxr-pico'`

### XrBuildApkOptions

- **Kind**: `interface`
- **Signature**: `interface XrBuildApkOptions { root?; flavor?; out?; workDir?; release?; device?; launch?; packageId? }`

| Member | Required | Type |
|---|---|---|
| `root` | no | `string` |
| `flavor` | no | `XrAndroidFlavor` |
| `out` | no | `string` |
| `workDir` | no | `string` |
| `release` | no | `boolean` |
| `device` | no | `string` |
| `launch` | no | `boolean` |
| `packageId` | no | `string` |

### XrBuildApkReceipt

- **Kind**: `interface`
- **Signature**: `interface XrBuildApkReceipt { flavor; apkPath; release; installedDevice; launched }`

| Member | Required | Type |
|---|---|---|
| `flavor` | yes | `XrAndroidFlavor` |
| `apkPath` | yes | `string` |
| `release` | yes | `boolean` |
| `installedDevice` | yes | `string \| null` |
| `launched` | yes | `boolean` |

### XrDoctorReport

- **Kind**: `interface`
- **Signature**: `interface XrDoctorReport { platform; arch; androidSdkDir; androidNdkDir; jdkHome; adbAvailable; rustAndroidTargetInstalled; availableFlavors, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `NodeJS.Platform` |
| `arch` | yes | `string` |
| `androidSdkDir` | yes | `string \| null` |
| `androidNdkDir` | yes | `string \| null` |
| `jdkHome` | yes | `string \| null` |
| `adbAvailable` | yes | `boolean` |
| `rustAndroidTargetInstalled` | yes | `boolean` |
| `availableFlavors` | yes | `readonly string[]` |
| `apkBuilderScript` | yes | `string \| null` |
| `deviceVerifierScript` | yes | `string \| null` |
| `onlineAdbDevices` | yes | `readonly XrAdbDeviceInfo[]` |

### XrSceneMode

- **Kind**: `type`
- **Signature**: `type XrSceneMode = 'smoke' | 'kernel'`

### XrVerifyDeviceOptions

- **Kind**: `interface`
- **Signature**: `interface XrVerifyDeviceOptions { root?; device?; autoEmulator?; apk?; build?; flavor?; tier?; scene?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `root` | no | `string` |
| `device` | no | `string` |
| `autoEmulator` | no | `boolean` |
| `apk` | no | `string` |
| `build` | no | `boolean` |
| `flavor` | no | `XrAndroidFlavor` |
| `tier` | no | `'auto' \| 'tier2' \| 'tier3'` |
| `scene` | no | `XrSceneMode` |
| `passthrough` | no | `boolean` |
| `duration` | no | `number` |
| `minFrames` | no | `number` |
| `outDir` | no | `string` |
| `keepRunning` | no | `boolean` |

### XrVerifyDeviceReceipt

- **Kind**: `interface`
- **Signature**: `interface XrVerifyDeviceReceipt { passed; reportJsonPath; reportHtmlPath; tier; summary; gates }`

| Member | Required | Type |
|---|---|---|
| `passed` | yes | `boolean` |
| `reportJsonPath` | yes | `string` |
| `reportHtmlPath` | yes | `string` |
| `tier` | yes | `string` |
| `summary` | yes | `Record<string, unknown>` |
| `gates` | yes | `readonly Record<string, unknown>[]` |
