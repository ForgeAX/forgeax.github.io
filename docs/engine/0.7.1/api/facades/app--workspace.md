# @forgeax/engine/app/workspace

> ForgeAX Engine 0.7.1 · Tier: `game` · 77 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/workspace';
```

## Exports

### captureEngineWorkspaceAssetBinding

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, handle: AssetHandle, options?: { readonly materialDomain?: MaterialDomain; }) => EngineWorkspaceAssetBinding`
- **Summary**: Runtime content and its adopted provenance come from the same asset owner.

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

### createWorkspaceMaterialPreview

- **Kind**: `function`
- **Signature**: `(app: Pick<App, "world" | "assets">, entity: EntityHandle, initialMesh?: MaterialPreviewMesh, companionEntities?: readonly EntityHandle[]) => Promise<{ material: MaterialPreviewControl; close(): Prom…`

### createWorkspaceMeshDisplay

- **Kind**: `function`
- **Signature**: `(app: App, mesh: MeshAsset, entity: EntityHandle) => Promise<{ display: any; close(): Promise<void>; }>`

### ENGINE_WORKSPACE_API_VERSION

- **Kind**: `const`
- **Signature**: `"forgeax.engine.workspace/2"`

### ENGINE_WORKSPACE_COMMAND_TOPIC

- **Kind**: `const`
- **Signature**: `"engine.workspace.command"`
- **Summary**: Host transport topic used to dispatch commands into the browser realm.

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
- **Signature**: `interface EngineWorkspaceProject { id; root; assetRoots?; assetLibraries?; name?; revision? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `root` | yes | `string` |
| `assetRoots` | no | `readonly string[]` |
| `assetLibraries` | no | `readonly string[]` |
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

### loadEngineWorkspaceMaterialSlots

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, slots: MeshAsset["materialSlots"]) => Promise<readonly (AssetHandle<"material"> | 0)[]>`
- **Summary**: Acquire slot assets concurrently.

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

### projectEngineWorkspaceAssets

- **Kind**: `function`
- **Signature**: `(entries: readonly CatalogEntry[]) => EngineWorkspaceAsset[]`
- **Summary**: Convert Engine catalog entries into the consumer-neutral asset projection.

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

### snapshotEngineWorkspace

- **Kind**: `function`
- **Signature**: `(runtime: EngineWorkspaceRuntime, catalogEpoch?: number, preview?: EngineWorkspacePreview | undefined) => { play: { target: { targetId: string; sessionId: string; worldId: string; generation?: number…`
- **Summary**: A serializable projection of existing owners, never a second state store.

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
- **Signature**: `interface WorkspaceMaterialFacts { kind; materialDomain; passCount; parameterCount; textureParameterCount; passes }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'material'` |
| `materialDomain` | yes | `MaterialDomain` |
| `passCount` | yes | `number \| null` |
| `parameterCount` | yes | `number \| null` |
| `textureParameterCount` | yes | `number \| null` |
| `passes` | yes | `readonly { readonly name: string; readonly program: string; readonly renderState: Readonly<Record<s…` |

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
