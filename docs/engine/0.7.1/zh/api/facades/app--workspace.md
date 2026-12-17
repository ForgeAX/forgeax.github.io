# @forgeax/engine/app/workspace

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 77 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/workspace';
```

## 导出符号

### captureEngineWorkspaceAssetBinding

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, handle: AssetHandle, options?: { readonly materialDomain?: MaterialDomain; }) => EngineWorkspaceAssetBinding`
- **说明**: Runtime content and its adopted provenance come from the same asset owner.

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

### createWorkspaceMaterialPreview

- **类型**: `function`
- **签名**: `(app: Pick<App, "world" | "assets">, entity: EntityHandle, initialMesh?: MaterialPreviewMesh, companionEntities?: readonly EntityHandle[]) => Promise<{ material: MaterialPreviewControl; close(): Prom…`

### createWorkspaceMeshDisplay

- **类型**: `function`
- **签名**: `(app: App, mesh: MeshAsset, entity: EntityHandle) => Promise<{ display: any; close(): Promise<void>; }>`

### ENGINE_WORKSPACE_API_VERSION

- **类型**: `const`
- **签名**: `"forgeax.engine.workspace/2"`

### ENGINE_WORKSPACE_COMMAND_TOPIC

- **类型**: `const`
- **签名**: `"engine.workspace.command"`
- **说明**: Host transport topic used to dispatch commands into the browser realm.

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
- **签名**: `interface EngineWorkspaceProject { id; root; assetRoots?; assetLibraries?; name?; revision? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `root` | 是 | `string` |
| `assetRoots` | 否 | `readonly string[]` |
| `assetLibraries` | 否 | `readonly string[]` |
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

### loadEngineWorkspaceMaterialSlots

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, slots: MeshAsset["materialSlots"]) => Promise<readonly (AssetHandle<"material"> | 0)[]>`
- **说明**: Acquire slot assets concurrently.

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

### projectEngineWorkspaceAssets

- **类型**: `function`
- **签名**: `(entries: readonly CatalogEntry[]) => EngineWorkspaceAsset[]`
- **说明**: Convert Engine catalog entries into the consumer-neutral asset projection.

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

### snapshotEngineWorkspace

- **类型**: `function`
- **签名**: `(runtime: EngineWorkspaceRuntime, catalogEpoch?: number, preview?: EngineWorkspacePreview | undefined) => { play: { target: { targetId: string; sessionId: string; worldId: string; generation?: number…`
- **说明**: A serializable projection of existing owners, never a second state store.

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
- **签名**: `interface WorkspaceMaterialFacts { kind; materialDomain; passCount; parameterCount; textureParameterCount; passes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'material'` |
| `materialDomain` | 是 | `MaterialDomain` |
| `passCount` | 是 | `number \| null` |
| `parameterCount` | 是 | `number \| null` |
| `textureParameterCount` | 是 | `number \| null` |
| `passes` | 是 | `readonly { readonly name: string; readonly program: string; readonly renderState: Readonly<Record<s…` |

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
