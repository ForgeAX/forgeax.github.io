# @forgeax/engine/devkit

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 163 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/devkit';
```

## 导出符号

### ArtifactRef

- **类型**: `interface`
- **签名**: `interface ArtifactRef { kind; digest; source; path? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `typeof RHI_TAPE_ARTIFACT_KIND` |
| `digest` | 是 | `string` |
| `source` | 是 | `string` |
| `path` | 否 | `string` |

### assetLibrarySourceIdentity

- **类型**: `function`
- **签名**: `(libraries: readonly ProjectAssetLibrary[], path: string) => string | undefined`
- **说明**: Catalog identity of a library source: `<specifier>/<path inside the library>`.

### BootstrapRoot

- **类型**: `type`
- **签名**: `type BootstrapRoot = 'project-bootstrap' | 'resource-bootstrap'`
- **说明**: Physical preview root that a browser host boots.

### BrowserCapture

- **类型**: `interface`
- **签名**: `interface BrowserCapture { open; warmup?; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `open` | 是 | `(options: BrowserCaptureOpenOptions) => Promise<BrowserCaptureSession>` |
| `warmup` | 否 | `(options: BrowserCaptureOpenOptions) => Promise<void>` |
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

### BrowserLaunchProfile

- **类型**: `type`
- **签名**: `type BrowserLaunchProfile = 'development' | 'release'`

### buildXrAndroidApk

- **类型**: `function`
- **签名**: `(options?: XrBuildApkOptions) => Promise<CommandResult<XrBuildApkReceipt>>`
- **说明**: Builds a signed vendor-neutral OpenXR 1.1 Android ARM64 APK via `packages/native-runtime/scripts/build-openxr-android-apk.mjs`.

### callDevKitBackend

- **类型**: `function`
- **签名**: `(root: string, operation: string, args?: unknown) => Promise<unknown>`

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

### CompareEvidenceOptions

- **类型**: `interface`
- **签名**: `interface CompareEvidenceOptions { region?; cameraEpsilon?; timeEpsilon? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 否 | `EvidenceRegion` |
| `cameraEpsilon` | 否 | `number` |
| `timeEpsilon` | 否 | `number` |

### compareRetainedEvidence

- **类型**: `function`
- **签名**: `(storeFactory: (rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<OperationHistoryStore>, rootInput: string, beforeSelector: EvidenceSelector, afterSelect…`
- **说明**: Compare two retained outputs at matched camera, time, and quality, reporting every input mismatch.

### createBrowserCapture

- **类型**: `function`
- **签名**: `(root: string, options?: { readonly retainBrowser?: boolean; }) => BrowserCapture`
- **说明**: `retainBrowser` keeps each launched browser for the owner's next session (a live reload opens a fresh page in the warm browser); `close` releases it.

### createCliRhiDebugOperationContext

- **类型**: `function`
- **签名**: `() => RhiDebugOperationContext`

### createDevKitBackend

- **类型**: `function`
- **签名**: `(rootInput: string, options?: { readonly hostPack?: string; readonly restoreWorkspace?: boolean; readonly signal?: AbortSignal; readonly viewBootstrap?: DevKitBackend["viewBootstrap"]; }) => Promise<…`
- **说明**: The resident workspace owns domain plugins; a Pack-owned host root remains optional.

### createDevKitWorkspaceProvider

- **类型**: `function`
- **签名**: `(options?: DevKitWorkspaceProviderOptions) => EngineWorkspaceProvider`
- **说明**: Create the DevKit workspace provider used by a real project server.

### CreateEvidenceFromEntryOptions

- **类型**: `interface`
- **签名**: `interface CreateEvidenceFromEntryOptions { artifactIndex?; region?; note?; projectId?; projectName?; sources?; inputs? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifactIndex` | 否 | `number` |
| `region` | 否 | `EvidenceRegion` |
| `note` | 否 | `string` |
| `projectId` | 否 | `string` |
| `projectName` | 否 | `string` |
| `sources` | 否 | `readonly EvidenceProducerSource[]` |
| `inputs` | 否 | `EvidenceComparisonInputs` |

### createEvidenceHistoryTools

- **类型**: `function`
- **签名**: `(storeFactory: (rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<OperationHistoryStore>, defaultRoot?: string) => readonly ToolContribution[]`
- **说明**: Tool contributions registered alongside `engine.history.*` for CLI, SDK, and Workspace callers.

### createEvidenceReferenceFromHistoryEntry

- **类型**: `function`
- **签名**: `(entry: OperationHistoryEntry, options?: CreateEvidenceFromEntryOptions) => EvidenceReference`
- **说明**: Build a portable, generation-safe evidence reference from an existing operation-history entry.

### createInitPlan

- **类型**: `function`
- **签名**: `(facts: ProjectFacts, engine?: Pick<EngineAuthoringManifest, "engineVersion" | "packages" | "requirements">) => CommandResult<InitPlan>`

### createNodePackProgramHost

- **类型**: `function`
- **签名**: `(directory: string) => PackProgramHost`
- **说明**: Persistent native ESM files.

### createNodePackProgramImports

- **类型**: `function`
- **签名**: `(root: string, specifiers?: readonly string[]) => Promise<Readonly<Record<string, PackProgramImport>>>`
- **说明**: Native Node imports resolve to the same Engine selection as native compilation.

### createOperationHistoryStore

- **类型**: `function`
- **签名**: `(rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<{ root: any; list({ limit, before, }?: { limit?: number; before?: string; }): Promise<OperationHistoryP…`
- **说明**: Node-owned durable command receipts; no renderer, View, background game, or parallel run authority.

### createOperationHistoryTools

- **类型**: `function`
- **签名**: `(defaultRoot?: string) => ToolContribution<unknown, unknown>[]`

### createViteConfig

- **类型**: `function`
- **签名**: `(facts: ProjectFacts, command: "serve" | "build", base?: string, options?: { readonly initialSources?: PluginSourceInventory; readonly programDelivery?: "native"; readonly materialProfile?: BuildOpti…`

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
- **签名**: `type EngineBindingMode = 'installed' | 'local'`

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

### EVIDENCE_REFERENCE_SCHEMA_VERSION

- **类型**: `const`
- **签名**: `"forgeax.evidence-ref/1"`

### EvidenceActiveRunSnapshot

- **类型**: `interface`
- **签名**: `interface EvidenceActiveRunSnapshot { active; kind?; pid?; runId?; worldId?; revision?; loadId?; phase? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `boolean` |
| `kind` | 否 | `'live-dev' \| 'live-run'` |
| `pid` | 否 | `number` |
| `runId` | 否 | `string` |
| `worldId` | 否 | `string` |
| `revision` | 否 | `string` |
| `loadId` | 否 | `string` |
| `phase` | 否 | `string` |

### EvidenceCameraSnapshot

- **类型**: `interface`
- **签名**: `interface EvidenceCameraSnapshot { projection?; far?; near?; fov?; position?; target?; pivot?; viewMatrix?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `projection` | 否 | `string` |
| `far` | 否 | `number` |
| `near` | 否 | `number` |
| `fov` | 否 | `number` |
| `position` | 否 | `readonly number[]` |
| `target` | 否 | `readonly number[]` |
| `pivot` | 否 | `readonly number[]` |
| `viewMatrix` | 否 | `readonly number[]` |
| `projectionMatrix` | 否 | `readonly number[]` |

### EvidenceComparisonInputs

- **类型**: `interface`
- **签名**: `interface EvidenceComparisonInputs { camera?; time?; quality? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `camera` | 否 | `EvidenceCameraSnapshot` |
| `time` | 否 | `EvidenceTimeSnapshot` |
| `quality` | 否 | `EvidenceQualitySnapshot` |

### EvidenceComparisonResult

- **类型**: `interface`
- **签名**: `interface EvidenceComparisonResult { schemaVersion; matchedInputs; mismatches; before; after; pixelComparison }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'forgeax.evidence-compare/1'` |
| `matchedInputs` | 是 | `boolean` |
| `mismatches` | 是 | `readonly EvidenceInputMismatch[]` |
| `before` | 是 | `EvidenceResolution` |
| `after` | 是 | `EvidenceResolution` |
| `pixelComparison` | 是 | `\| ({ readonly available: true } & EvidencePixelDiff) \| { readonly available: false; readonly reason…` |

### EvidenceCoordinateMapping

- **类型**: `interface`
- **签名**: `interface EvidenceCoordinateMapping { viewport; canvas?; display?; scene?; normalized?; region?; customDisplayMapping? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewport` | 是 | `{ readonly width: number; readonly height: number }` |
| `canvas` | 否 | `{ readonly width: number; readonly height: number }` |
| `display` | 否 | `{ readonly x: number; readonly y: number }` |
| `scene` | 否 | `{ readonly x: number; readonly y: number }` |
| `normalized` | 否 | `{ readonly u: number; readonly v: number }` |
| `region` | 否 | `EvidenceRegion` |
| `customDisplayMapping` | 否 | `boolean` |

### EvidenceEntityReference

- **类型**: `interface`
- **签名**: `interface EvidenceEntityReference { entityId; worldId; handle; index; generation; name? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityId` | 是 | `string` |
| `worldId` | 是 | `string` |
| `handle` | 是 | `number` |
| `index` | 是 | `number` |
| `generation` | 是 | `number` |
| `name` | 否 | `string \| null` |

### EvidenceEntityResolution

- **类型**: `type`
- **签名**: `type EvidenceEntityResolution = | { readonly available: true; readonly status: 'live-exact' | 'retained-only'; readonly entity: EvidenceEntityReference; } | { readonly available: false; readonly stat…`

### EvidenceInputMismatch

- **类型**: `interface`
- **签名**: `interface EvidenceInputMismatch { category; field; reason; before?; after?; maxDelta? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `category` | 是 | `'camera' \| 'time' \| 'quality'` |
| `field` | 是 | `string` |
| `reason` | 是 | `'different' \| 'missing'` |
| `before` | 否 | `unknown` |
| `after` | 否 | `unknown` |
| `maxDelta` | 否 | `number` |

### EvidenceLimitation

- **类型**: `interface`
- **签名**: `interface EvidenceLimitation { code; message; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `EvidenceLimitationCode` |
| `message` | 是 | `string` |
| `detail` | 否 | `Readonly<Record<string, unknown>>` |

### EvidenceLimitationCode

- **类型**: `type`
- **签名**: `type EvidenceLimitationCode = | 'history-entry-missing' | 'history-root-mismatch' | 'artifact-expired' | 'artifact-digest-mismatch' | 'object-identity-unavailable' | 'another-active-run' | 'run-not-a…`

### EvidenceLiveEntitySnapshot

- **类型**: `interface`
- **签名**: `interface EvidenceLiveEntitySnapshot { worldId; entities; viewport? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldId` | 是 | `string` |
| `entities` | 是 | `readonly { readonly handle: number; readonly index?: number; readonly generation?: number; readonly…` |
| `viewport` | 否 | `{ readonly width: number; readonly height: number }` |

### EvidencePixelDiff

- **类型**: `interface`
- **签名**: `interface EvidencePixelDiff { width; height; totalPixels; changedPixels; changedRatio; meanAbsChannelDelta; maxChannelDelta; identical, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `totalPixels` | 是 | `number` |
| `changedPixels` | 是 | `number` |
| `changedRatio` | 是 | `number` |
| `meanAbsChannelDelta` | 是 | `number` |
| `maxChannelDelta` | 是 | `number` |
| `identical` | 是 | `boolean` |
| `region` | 否 | `EvidenceRegion & { readonly totalPixels: number; readonly changedPixels: number; readonly changedRa…` |

### EvidenceProducerSource

- **类型**: `interface`
- **签名**: `interface EvidenceProducerSource { kind; guid?; sourcePath?; sourceKey?; revision?; digest?; outputSetDigest?; generation?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'asset' \| 'procedural' \| 'scene-entity'` |
| `guid` | 否 | `string` |
| `sourcePath` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `revision` | 否 | `string` |
| `digest` | 否 | `string` |
| `outputSetDigest` | 否 | `string` |
| `generation` | 否 | `number` |
| `component` | 否 | `string` |
| `field` | 否 | `string` |
| `slotName` | 否 | `string` |
| `address` | 否 | `JsonValue` |

### EvidenceQualitySnapshot

- **类型**: `interface`
- **签名**: `interface EvidenceQualitySnapshot { viewport?; backend?; viewportOutputMode?; configurationRevision?; dpr?; renderScale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewport` | 否 | `{ readonly width: number; readonly height: number }` |
| `backend` | 否 | `string` |
| `viewportOutputMode` | 否 | `string` |
| `configurationRevision` | 否 | `number` |
| `dpr` | 否 | `number` |
| `renderScale` | 否 | `number` |

### EvidenceReference

- **类型**: `interface`
- **签名**: `interface EvidenceReference { schemaVersion; kind; createdAt; project; sourceSurface; target; frame; coordinates?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof EVIDENCE_REFERENCE_SCHEMA_VERSION` |
| `kind` | 是 | `EvidenceReferenceKind` |
| `createdAt` | 是 | `string` |
| `project` | 是 | `{ readonly root: string; readonly id?: string; readonly name?: string; }` |
| `sourceSurface` | 是 | `EvidenceSourceSurface` |
| `target` | 是 | `{ readonly kind: EvidenceTargetKind; readonly targetId?: string; readonly targetGeneration?: number…` |
| `frame` | 是 | `{ readonly frameId?: number; readonly deviceGeneration?: number; readonly viewIdentity?: string; re…` |
| `coordinates` | 否 | `EvidenceCoordinateMapping` |
| `objectIdentityAvailable` | 是 | `boolean` |
| `objectIdentityUnavailableReason` | 否 | `string` |
| `entity` | 否 | `EvidenceEntityReference` |
| `sources` | 否 | `readonly EvidenceProducerSource[]` |
| `history` | 否 | `{ readonly operationId: string; readonly operation: string; readonly artifactIndex?: number; readon…` |
| `inputs` | 否 | `EvidenceComparisonInputs` |
| `note` | 否 | `string` |

### EvidenceReferenceKind

- **类型**: `type`
- **签名**: `type EvidenceReferenceKind = 'entity-pick' | 'frame' | 'region'`

### EvidenceRegion

- **类型**: `interface`
- **签名**: `interface EvidenceRegion { x; y; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### EvidenceResolution

- **类型**: `interface`
- **签名**: `interface EvidenceResolution { schemaVersion; status; reference; history?; runState; entityResolution; sources; limitations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof EVIDENCE_REFERENCE_SCHEMA_VERSION` |
| `status` | 是 | `'resolved' \| 'partial' \| 'unavailable'` |
| `reference` | 是 | `EvidenceReference` |
| `history` | 否 | `{ readonly available: boolean; readonly operationId: string; readonly operation?: string; readonly …` |
| `runState` | 是 | `{ readonly status: 'matching-active-run' \| 'another-active-run' \| 'no-active-run' \| 'unverified'; r…` |
| `entityResolution` | 是 | `EvidenceEntityResolution` |
| `sources` | 是 | `readonly EvidenceProducerSource[]` |
| `limitations` | 是 | `readonly EvidenceLimitation[]` |

### EvidenceSelector

- **类型**: `type`
- **签名**: `type EvidenceSelector = | EvidenceReference | string | { readonly operationId: string; readonly artifactIndex?: number }`

### EvidenceSourceSurface

- **类型**: `type`
- **签名**: `type EvidenceSourceSurface = | 'viewport-pick' | 'run-observe' | 'capture' | 'operation-history'`

### EvidenceTargetKind

- **类型**: `type`
- **签名**: `type EvidenceTargetKind = | 'workspace-preview' | 'workspace-play' | 'live-dev' | 'live-run' | 'unknown'`

### EvidenceTimeSnapshot

- **类型**: `interface`
- **签名**: `interface EvidenceTimeSnapshot { frameId?; elapsedSeconds?; capturedAt?; revision? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 否 | `number` |
| `elapsedSeconds` | 否 | `number` |
| `capturedAt` | 否 | `string` |
| `revision` | 否 | `string` |

### formatEvidenceReference

- **类型**: `function`
- **签名**: `(reference: EvidenceReference) => string`
- **说明**: Encode an evidence reference into a single-line copyable token.

### inspectEngineWorkspace

- **类型**: `function`
- **签名**: `(workspaceInput: string) => Promise<CommandResult<EngineWorkspaceStatus>>`

### inspectNativeToolchainDoctor

- **类型**: `function`
- **签名**: `(projectRoot?: any) => Promise<CommandResult<NativeDoctorReport>>`
- **说明**: Inspects local ForgeAX native runtime prerequisites (V8 13.6 SDK cache, built Layer 1/2 V8 Host artifacts, mobile host templates, and Android SDK path) without mutating disk.

### inspectXrToolchainDoctor

- **类型**: `function`
- **签名**: `(projectRoot?: any) => Promise<CommandResult<XrDoctorReport>>`
- **说明**: Inspects local OpenXR 1.1 Android build & device-verification prerequisites (SDK/NDK/JDK, Rust aarch64-linux-android target, XR flavor manifests, scripts, and online ADB emulators/headsets) without mu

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

### LiveDevBackend

- **类型**: `type`
- **签名**: `type LiveDevBackend = 'auto' | 'hardware' | 'software'`

### liveDevControl

- **类型**: `function`
- **签名**: `(rootInput: string, operation: Exclude<LiveOperation, "status">, value?: unknown, options?: { readonly snapshot?: boolean; readonly requestTimeoutMs?: number; readonly signal?: AbortSignal; }) => Pro…`

### LiveDevDaemonOptions

- **类型**: `interface`
- **签名**: `interface LiveDevDaemonOptions { snapshot?; signal?; onReady?; headless?; backend?; workers?; animation?; rhiCapture?, … (+3) }`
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
| `port` | 否 | `number` |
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

### NativeDoctorReport

- **类型**: `interface`
- **签名**: `interface NativeDoctorReport { platform; arch; v8SdkDir; v8SdkManifestPresent; desktopV8HostBinary; androidAar; iosXcframework; mobileHostTemplatesDir, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `NodeJS.Platform` |
| `arch` | 是 | `string` |
| `v8SdkDir` | 是 | `string \| null` |
| `v8SdkManifestPresent` | 是 | `boolean` |
| `desktopV8HostBinary` | 是 | `string \| null` |
| `androidAar` | 是 | `string \| null` |
| `iosXcframework` | 是 | `string \| null` |
| `mobileHostTemplatesDir` | 是 | `string \| null` |
| `androidSdkDir` | 是 | `string \| null` |

### NodeImportScanReport

- **类型**: `interface`
- **签名**: `interface NodeImportScanReport { scannedFiles; violations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scannedFiles` | 是 | `number` |
| `violations` | 是 | `readonly NodeImportViolation[]` |

### NodeImportViolation

- **类型**: `interface`
- **签名**: `interface NodeImportViolation { file; specifier }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `file` | 是 | `string` |
| `specifier` | 是 | `string` |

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

### OperationHistoryStore

- **类型**: `type`
- **签名**: `type OperationHistoryStore = Awaited<ReturnType<typeof createOperationHistoryStore>>`

### OperationHistoryStoreOptions

- **类型**: `interface`
- **签名**: `interface OperationHistoryStoreOptions { maxEntries?; maxBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxEntries` | 否 | `number` |
| `maxBytes` | 否 | `number` |

### OperationHistorySummary

- **类型**: `type`
- **签名**: `type OperationHistorySummary = Omit< OperationHistoryEntry, 'args' | 'result' | 'failure' | 'artifacts' > & { artifactCount: number; imageCount: number }`

### PackProgramHostFactory

- **类型**: `type`
- **签名**: `type PackProgramHostFactory = ( imports: Readonly<Record<string, PackProgramImport>>, loadImport: (specifier: string) => Promise<Readonly<Record<string, unknown>>>, ) => PackProgramHost`
- **说明**: A realm host borrows the executing Engine's actual module namespaces.

### parseEvidenceEntityId

- **类型**: `function`
- **签名**: `(entityId: string, expectedWorldId?: string) => EvidenceEntityReference | undefined`
- **说明**: Decode `${targetId}:${worldId}:${u32Handle}` into full generation-bearing identity.

### parseEvidenceReference

- **类型**: `function`
- **签名**: `(input: unknown) => EvidenceReference`
- **说明**: Parse either a `forgeax-evidence:v1:...` token, JSON string, or plain object.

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

### probeActiveProjectRun

- **类型**: `function`
- **签名**: `(root: string) => Promise<EvidenceActiveRunSnapshot>`
- **说明**: Read-only on-disk inspection of whether a dev or snapshot run daemon is currently alive for this project.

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

### readProjectFacts

- **类型**: `function`
- **签名**: `(rootInput?: any) => Promise<CommandResult<ProjectFacts>>`

### ReplayBackendLease

- **类型**: `interface`
- **签名**: `interface ReplayBackendLease { release; adapterInfo?; timestampQuantization? }`
- **说明**: A replay backend the operation owns; `release` ends the fresh device after replay.

| 成员 | 必填 | 类型 |
|---|---|---|
| `release` | 是 | `() => void` |
| `adapterInfo` | 否 | `ReplayAdapterInfo` |
| `timestampQuantization` | 否 | `TimestampQuantization` |

### ResolveEvidenceOptions

- **类型**: `interface`
- **签名**: `interface ResolveEvidenceOptions { liveWorld?; activeRunProbe?; store?; historyOptions? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `liveWorld` | 否 | `EvidenceLiveEntitySnapshot` |
| `activeRunProbe` | 否 | `(root: string) => Promise<EvidenceActiveRunSnapshot>` |
| `store` | 否 | `OperationHistoryStore` |
| `historyOptions` | 否 | `OperationHistoryStoreOptions` |

### resolveEvidenceReference

- **类型**: `function`
- **签名**: `(storeFactory: (rootInput: string, directoryInput?: string, options?: OperationHistoryStoreOptions) => Promise<OperationHistoryStore>, rootInput: string, input: EvidenceReference | string | { readonl…`

### resolveProjectPort

- **类型**: `function`
- **签名**: `(port: number | undefined) => ProjectPortOptions`

### retainBackendLifetime

- **类型**: `function`
- **签名**: `(root: string) => Promise<{ close(): Promise<void>; }>`

### RhiDebugOperationContext

- **类型**: `interface`
- **签名**: `interface RhiDebugOperationContext { captureFrame; readArtifact; tapeFromKernelJournal?; openReplaySession?; createReplayBackend?; writeFile? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureFrame` | 是 | `( input?: RhiCaptureInput, ) => Promise<Result<CapturedRhiTape, RhiDebugError>>` |
| `readArtifact` | 是 | `(artifact: ArtifactRef) => Promise<CommandResult<Uint8Array>>` |
| `tapeFromKernelJournal` | 否 | `(journal: Uint8Array) => Promise<CommandResult<Uint8Array>>` |
| `openReplaySession` | 否 | `( tapeBytes: Uint8Array, tape: Tape, operation: RhiDebugOperationName, ) => Promise<CommandResult<O…` |
| `createReplayBackend` | 否 | `(tape: Tape) => Promise<CommandResult<ReplayBackendLease>>` |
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
- **签名**: `type RhiDebugOperationName = | 'rhi.capture' | 'rhi.summary' | 'rhi.inspect' | 'rhi.read' | 'rhi.timing' | 'rhi.diff'`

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

### runLiveDevDaemon

- **类型**: `function`
- **签名**: `(rootInput: string, port: number, sessionFile?: string | undefined, options?: LiveDevDaemonOptions) => Promise<void>`

### runRhiDebugOperation

- **类型**: `function`
- **签名**: `{ <Name extends RhiDebugOperationName>(name: Name, input: RhiDebugOperationInput<NoInfer<Name>>, context: RhiDebugOperationContext): Promise<CommandResult<RhiDebugOperationOutput<Name>>>; (name: RhiD…`

### runUnifiedCli

- **类型**: `function`
- **签名**: `(argv: readonly string[], options?: UnifiedCliOptions) => Promise<UnifiedCliResult>`

### ScaffoldedMobileHostReceipt

- **类型**: `interface`
- **签名**: `interface ScaffoldedMobileHostReceipt { platform; outputDir; bundleId; appName; version; runtimeArtifactCopied; gameBundleCopied? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `MobileNativePlatform` |
| `outputDir` | 是 | `string` |
| `bundleId` | 是 | `string` |
| `appName` | 是 | `string` |
| `version` | 是 | `string` |
| `runtimeArtifactCopied` | 是 | `string \| null` |
| `gameBundleCopied` | 否 | `string \| null` |

### scaffoldMobileCommercialHost

- **类型**: `function`
- **签名**: `(options: ScaffoldMobileHostOptions) => Promise<CommandResult<ScaffoldedMobileHostReceipt>>`
- **说明**: Scaffolds a standard committable Android Gradle or iOS XcodeGen commercial host shell backed by `@forgeax/engine-platform-native` (`forgeax-runtime.aar` / `ForgeaxRuntime.xcframework` + in-process `Na

### ScaffoldMobileHostOptions

- **类型**: `interface`
- **签名**: `interface ScaffoldMobileHostOptions { platform; outputDir; bundleId; appName; version?; runtimeArtifactPath?; gameBundleDir?; templateRoot? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `MobileNativePlatform` |
| `outputDir` | 是 | `string` |
| `bundleId` | 是 | `string` |
| `appName` | 是 | `string` |
| `version` | 否 | `string` |
| `runtimeArtifactPath` | 否 | `string` |
| `gameBundleDir` | 否 | `string` |
| `templateRoot` | 否 | `string` |

### scanBundleForNodeImports

- **类型**: `function`
- **签名**: `(targetPath: string) => Promise<CommandResult<NodeImportScanReport>>`
- **说明**: Static zero-`node:*` gate for native game bundles (Design Doc Hard Redline #5).

### startDevKitBackend

- **类型**: `function`
- **签名**: `(rootInput: string, options?: { readonly hostPack?: string; readonly startupTimeoutMs?: number | null; readonly signal?: AbortSignal; readonly viewShell?: boolean; readonly lifetime?: "clients"; read…`

### startLiveDev

- **类型**: `function`
- **签名**: `(rootInput: string, options?: LiveStartOptions) => Promise<unknown>`
- **说明**: `dev start` is idempotent: it reuses a healthy owner of this build with the requested options and replaces any other recorded owner (dead, unresponsive, failed, from another DevKit build or with diffe

### stopDevKitBackend

- **类型**: `function`
- **签名**: `(rootInput: string) => Promise<{ root: any; phase: string; }>`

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

### verifyEntityIdentity

- **类型**: `function`
- **签名**: `(entity: EvidenceEntityReference, live: EvidenceLiveEntitySnapshot) => EvidenceEntityResolution`
- **说明**: Verify a referenced entity generation against a live World snapshot without aliasing reused slots.

### verifyXrDevice

- **类型**: `function`
- **签名**: `(options?: XrVerifyDeviceOptions) => Promise<CommandResult<XrVerifyDeviceReceipt>>`
- **说明**: Runs automated Tier 2 (Emulator) or Tier 3 (Retail Headset) OpenXR verification via `packages/native-runtime/scripts/verify-openxr-device.mjs`.

### XrAdbDeviceInfo

- **类型**: `interface`
- **签名**: `interface XrAdbDeviceInfo { serial; kind; model?; device? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `serial` | 是 | `string` |
| `kind` | 是 | `'emulator' \| 'hardware'` |
| `model` | 否 | `string` |
| `device` | 否 | `string` |

### XrAndroidFlavor

- **类型**: `type`
- **签名**: `type XrAndroidFlavor = 'openxr-generic' | 'openxr-pico'`

### XrBuildApkOptions

- **类型**: `interface`
- **签名**: `interface XrBuildApkOptions { root?; flavor?; out?; workDir?; release?; device?; launch?; packageId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 否 | `string` |
| `flavor` | 否 | `XrAndroidFlavor` |
| `out` | 否 | `string` |
| `workDir` | 否 | `string` |
| `release` | 否 | `boolean` |
| `device` | 否 | `string` |
| `launch` | 否 | `boolean` |
| `packageId` | 否 | `string` |

### XrBuildApkReceipt

- **类型**: `interface`
- **签名**: `interface XrBuildApkReceipt { flavor; apkPath; release; installedDevice; launched }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `flavor` | 是 | `XrAndroidFlavor` |
| `apkPath` | 是 | `string` |
| `release` | 是 | `boolean` |
| `installedDevice` | 是 | `string \| null` |
| `launched` | 是 | `boolean` |

### XrDoctorReport

- **类型**: `interface`
- **签名**: `interface XrDoctorReport { platform; arch; androidSdkDir; androidNdkDir; jdkHome; adbAvailable; rustAndroidTargetInstalled; availableFlavors, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `NodeJS.Platform` |
| `arch` | 是 | `string` |
| `androidSdkDir` | 是 | `string \| null` |
| `androidNdkDir` | 是 | `string \| null` |
| `jdkHome` | 是 | `string \| null` |
| `adbAvailable` | 是 | `boolean` |
| `rustAndroidTargetInstalled` | 是 | `boolean` |
| `availableFlavors` | 是 | `readonly string[]` |
| `apkBuilderScript` | 是 | `string \| null` |
| `deviceVerifierScript` | 是 | `string \| null` |
| `onlineAdbDevices` | 是 | `readonly XrAdbDeviceInfo[]` |

### XrSceneMode

- **类型**: `type`
- **签名**: `type XrSceneMode = 'smoke' | 'kernel'`

### XrVerifyDeviceOptions

- **类型**: `interface`
- **签名**: `interface XrVerifyDeviceOptions { root?; device?; autoEmulator?; apk?; build?; flavor?; tier?; scene?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 否 | `string` |
| `device` | 否 | `string` |
| `autoEmulator` | 否 | `boolean` |
| `apk` | 否 | `string` |
| `build` | 否 | `boolean` |
| `flavor` | 否 | `XrAndroidFlavor` |
| `tier` | 否 | `'auto' \| 'tier2' \| 'tier3'` |
| `scene` | 否 | `XrSceneMode` |
| `passthrough` | 否 | `boolean` |
| `duration` | 否 | `number` |
| `minFrames` | 否 | `number` |
| `outDir` | 否 | `string` |
| `keepRunning` | 否 | `boolean` |

### XrVerifyDeviceReceipt

- **类型**: `interface`
- **签名**: `interface XrVerifyDeviceReceipt { passed; reportJsonPath; reportHtmlPath; tier; summary; gates }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passed` | 是 | `boolean` |
| `reportJsonPath` | 是 | `string` |
| `reportHtmlPath` | 是 | `string` |
| `tier` | 是 | `string` |
| `summary` | 是 | `Record<string, unknown>` |
| `gates` | 是 | `readonly Record<string, unknown>[]` |
