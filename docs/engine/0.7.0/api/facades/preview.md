# @forgeax/engine/preview

> ForgeAX Engine 0.7.0 · Tier: `game` · 93 exports

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview';
```

## Exports

### AtomicPreviewPublisher

- **Kind**: `interface`
- **Signature**: `interface AtomicPreviewPublisher { stage; publish; discard; published }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `(manifest: PreviewArtifactManifest) => void` |
| `publish` | yes | `( requiredRoles: readonly PreviewArtifactRole[], ) => PreviewArtifactManifestValidation` |
| `discard` | yes | `() => void` |
| `published` | yes | `() => PreviewArtifactManifest \| undefined` |

### bindPreviewHost

- **Kind**: `function`
- **Signature**: `(plugin: Plugin, host: PreviewHost) => Plugin`

### CanonicalKitReceipt

- **Kind**: `interface`
- **Signature**: `interface CanonicalKitReceipt { schemaVersion; producer; source; recipe; cooked; package; transport }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `producer` | yes | `'packages/preview/scripts/build-canonical-kit.mjs'` |
| `source` | yes | `{ readonly sourceKey: string; readonly guid: string; readonly digest: string; readonly metaDigest: …` |
| `recipe` | yes | `{ readonly digest: string; readonly value: { readonly schemaVersion: '1.0.0'; readonly rig: 'handle…` |
| `cooked` | yes | `{ readonly importer: 'image'; readonly kind: 'equirect'; readonly sourceDigest: string; readonly me…` |
| `package` | yes | `{ readonly name: '@forgeax/engine-preview'; readonly root: 'assets/canonical-kit'; }` |
| `transport` | yes | `{ readonly dev: 'pluginPack'; readonly build: 'pluginPack'; readonly sdk: 'files/assets/canonical-k…` |

### CanonicalKitReceiptValidation

- **Kind**: `type`
- **Signature**: `type CanonicalKitReceiptValidation = | { readonly ok: true; readonly value: CanonicalKitReceipt } | { readonly ok: false; readonly error: { readonly code: 'preview-kit-receipt-invalid'; readonly expe…`

### canonicalPresentation

- **Kind**: `function`
- **Signature**: `(kind: PreviewSubjectKind) => PreviewPresentation`

### CanonicalPreviewRecipe

- **Kind**: `interface`
- **Signature**: `interface CanonicalPreviewRecipe { schemaVersion; rig; environment; skybox; skylight; directionalLight; stage; camera, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `rig` | yes | `\| Extract<PreviewPresentation, { readonly kind: 'lit-asset' }>['geometry'] \| 'asset-quad'` |
| `environment` | yes | `'engine-canonical' \| 'black'` |
| `skybox` | yes | `'engine-canonical' \| 'none'` |
| `skylight` | yes | `'engine-canonical' \| 'none'` |
| `directionalLight` | yes | `'engine-canonical' \| 'none'` |
| `stage` | yes | `'neutral-material-checker-unlit' \| 'texture-unlit-black'` |
| `camera` | yes | `'bounds-derived' \| 'texture-orthographic'` |
| `recipeDigest` | yes | `string` |

### createAtomicPreviewPublisher

- **Kind**: `function`
- **Signature**: `() => AtomicPreviewPublisher`
- **Summary**: In-memory atomic boundary shared by Browser, Dawn, and visible carriers.

### createCanonicalPreviewRecipe

- **Kind**: `function`
- **Signature**: `(kind: PreviewSubjectKind) => CanonicalPreviewRecipe`

### createMaterialPreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<MaterialPreviewRequest, MaterialPreviewReport>) => ToolContribution<MaterialPreviewRequest, unknown>`

### createMeshPreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<MeshPreviewRequest, MeshPreviewReport>) => ToolContribution<MeshPreviewRequest, unknown>`

### createPreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createPreviewHost

- **Kind**: `function`
- **Signature**: `(input: PreviewHostMechanisms) => PreviewHost`

### createResourcePreviewReport

- **Kind**: `function`
- **Signature**: `(input: Omit<ResourcePreviewReport, "mediaType" | "schemaVersion">) => ResourcePreviewReport`

### createTexturePreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<TexturePreviewRequest, TexturePreviewReport>) => ToolContribution<TexturePreviewRequest, unknown>`

### createTextureViewMaterial

- **Kind**: `function`
- **Signature**: `(dimension: TextureAsset["shape"]["viewDimension"]) => MaterialAsset`
- **Summary**: Shared by the build-time shader contract and the preview's runtime material.

### createVfxPreviewContribution

- **Kind**: `function`
- **Signature**: `(runner?: PreviewDomainRunner<VfxPreviewRequest, VfxPreviewReport>) => ToolContribution<VfxPreviewRequest, unknown>`

### describeResourcePreviewFailure

- **Kind**: `function`
- **Signature**: `(failure: ToolRuntimeError) => ResourcePreviewRecovery | undefined`

### describeTextureView

- **Kind**: `function`
- **Signature**: `(asset: SampledTextureAsset | EquirectAsset) => TextureViewInfo`

### evaluateMaterialOracle

- **Kind**: `function`
- **Signature**: `(input: MaterialOracleInput) => PreviewOracle`

### evaluateMeshOracle

- **Kind**: `function`
- **Signature**: `(input: MeshOracleInput) => PreviewOracle`

### evaluateTextureOracle

- **Kind**: `function`
- **Signature**: `(input: TextureOracleInput) => PreviewOracle`

### evaluateVfxOracle

- **Kind**: `function`
- **Signature**: `(input: VfxOracleInput) => PreviewOracle`

### failedPreviewOracle

- **Kind**: `function`
- **Signature**: `(input: { readonly drawCalls?: number; readonly dispatches?: number; readonly rendererHealthy?: boolean; readonly detail: Record<string, string | number | boolean>; }) => PreviewOracle`

### isResourcePreviewSize

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is number`

### MaterialBinding

- **Kind**: `interface`
- **Signature**: `interface MaterialBinding { guid; programDigest; bindings }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `programDigest` | yes | `string` |
| `bindings` | yes | `readonly string[]` |

### MaterialOracleInput

- **Kind**: `interface`
- **Signature**: `interface MaterialOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly program: string; readonly pass: string; readonly binding…` |
| `observed` | yes | `MaterialOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly drawCalls: number;…` |

### materialPreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MaterialPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | …`

### MaterialPreviewReport

- **Kind**: `interface`
- **Signature**: `interface MaterialPreviewReport { kind; bindingGuid; programDigest; backgroundNonBlackPixels; subjectNonBlackPixels; presentation }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'material'` |
| `bindingGuid` | yes | `string` |
| `programDigest` | yes | `string` |
| `backgroundNonBlackPixels` | yes | `number` |
| `subjectNonBlackPixels` | yes | `number` |
| `presentation` | yes | `'sphere-studio'` |

### MaterialPreviewRequest

- **Kind**: `interface`
- **Signature**: `interface MaterialPreviewRequest { subject; snapshot; binding }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `MaterialBinding` |

### MeshAabb

- **Kind**: `interface`
- **Signature**: `interface MeshAabb { min; max }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `readonly [number, number, number]` |
| `max` | yes | `readonly [number, number, number]` |

### MeshBinding

- **Kind**: `interface`
- **Signature**: `interface MeshBinding { guid; vertexDigest; indexDigest; submeshes; aabb }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `vertexDigest` | yes | `string` |
| `indexDigest` | yes | `string` |
| `submeshes` | yes | `readonly MeshSubmeshBinding[]` |
| `aabb` | yes | `MeshAabb` |

### MeshOracleInput

- **Kind**: `interface`
- **Signature**: `interface MeshOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly vertexDigest: string; readonly indexDigest: string; read…` |
| `observed` | yes | `MeshOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly drawCalls: number; rea…` |

### meshPreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MeshPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png…`

### MeshPreviewReport

- **Kind**: `interface`
- **Signature**: `interface MeshPreviewReport { kind; bindingGuid; submeshCount; expectedSubmeshCount; vertexCount; indexCount; framing }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'mesh'` |
| `bindingGuid` | yes | `string` |
| `submeshCount` | yes | `number` |
| `expectedSubmeshCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `framing` | yes | `'aabb' \| 'inverted-aabb'` |

### MeshPreviewRequest

- **Kind**: `interface`
- **Signature**: `interface MeshPreviewRequest { subject; snapshot; binding }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `MeshBinding` |

### MeshSubmeshBinding

- **Kind**: `interface`
- **Signature**: `interface MeshSubmeshBinding { id; vertexCount; indexCount }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |

### NativePreviewPlugin

- **Kind**: `interface`
- **Signature**: `interface NativePreviewPlugin { name; inject }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `inject` | yes | `string[]` |

### passedPreviewOracle

- **Kind**: `function`
- **Signature**: `(input: { readonly drawCalls: number; readonly dispatches?: number; readonly detail: Record<string, string | number | boolean>; }) => PreviewOracle`

### PreviewArtifactIdentity

- **Kind**: `interface`
- **Signature**: `interface PreviewArtifactIdentity { runId; snapshotDigest; subjectDigest; presentationDigest; captureId; frameId }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `snapshotDigest` | yes | `string` |
| `subjectDigest` | yes | `string` |
| `presentationDigest` | yes | `string` |
| `captureId` | yes | `string` |
| `frameId` | yes | `number` |

### PreviewArtifactKind

- **Kind**: `type`
- **Signature**: `type PreviewArtifactKind = (typeof PREVIEW_ROLE_KINDS)[PreviewArtifactRole]`

### PreviewArtifactManifest

- **Kind**: `interface`
- **Signature**: `interface PreviewArtifactManifest { schemaVersion; identity; artifacts }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `identity` | yes | `PreviewArtifactIdentity` |
| `artifacts` | yes | `readonly PreviewArtifactManifestEntry[]` |

### PreviewArtifactManifestEntry

- **Kind**: `interface`
- **Signature**: `interface PreviewArtifactManifestEntry { kind; role; mediaType; derivedFrom }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `PreviewArtifactKind` |
| `role` | yes | `PreviewArtifactRole` |
| `mediaType` | yes | `string` |
| `derivedFrom` | yes | `readonly string[]` |

### PreviewArtifactManifestValidation

- **Kind**: `type`
- **Signature**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **Kind**: `type`
- **Signature**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### PreviewAssetBinding

- **Kind**: `interface`
- **Signature**: `interface PreviewAssetBinding { guid; bytes }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `bytes` | yes | `number` |

### PreviewCapture

- **Kind**: `interface`
- **Signature**: `interface PreviewCapture { digest; bytes }`

| Member | Required | Type |
|---|---|---|
| `digest` | yes | `string` |
| `bytes` | yes | `number` |

### PreviewCleanupError

- **Kind**: `class`
- **Signature**: `class PreviewCleanupError`

### PreviewFrameInput

- **Kind**: `interface`
- **Signature**: `interface PreviewFrameInput { frame; deltaSeconds }`

| Member | Required | Type |
|---|---|---|
| `frame` | yes | `number` |
| `deltaSeconds` | yes | `number` |

### PreviewHost

- **Kind**: `interface`
- **Signature**: `interface PreviewHost { withSession }`

| Member | Required | Type |
|---|---|---|
| `withSession` | yes | `<T>( execute: (mechanisms: PreviewHostMechanisms) => Promise<T>, ) => Promise<T>` |

### PreviewHostAdapter

- **Kind**: `interface`
- **Signature**: `interface PreviewHostAdapter { open }`

| Member | Required | Type |
|---|---|---|
| `open` | yes | `(request: PreviewHostRequest) => PreviewHostSession \| Promise<PreviewHostSession>` |

### previewHostCapability

- **Kind**: `const`
- **Signature**: `ToolCapability<PreviewHost>`

### PreviewHostMechanisms

- **Kind**: `interface`
- **Signature**: `interface PreviewHostMechanisms { runId; snapshot; projectRoot; backend; signal; subject?; renderer?; artifacts? }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `snapshot` | yes | `SnapshotRef` |
| `projectRoot` | yes | `string` |
| `backend` | yes | `'webgpu'` |
| `signal` | yes | `AbortSignal` |
| `subject` | no | `{ readonly guid: string; readonly asset: Readonly<Record<string, unknown>>; readonly digest?: strin…` |
| `renderer` | no | `PreviewRenderRuntime` |
| `artifacts` | no | `readonly ArtifactRef[]` |

### previewHostPlugin

- **Kind**: `function`
- **Signature**: `(host: PreviewHost) => Plugin`

### PreviewHostRequest

- **Kind**: `interface`
- **Signature**: `interface PreviewHostRequest { subject; snapshot }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |

### PreviewHostSession

- **Kind**: `interface`
- **Signature**: `interface PreviewHostSession { subject; snapshot; loadAsset; frame; capture; census; dispose }`
- **Summary**: The only resource surface exposed to a preview contribution.

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `loadAsset` | yes | `(guid: string) => Promise<PreviewAssetBinding>` |
| `frame` | yes | `(input: PreviewFrameInput) => Promise<void>` |
| `capture` | yes | `() => Promise<PreviewCapture & { readonly artifact?: ArtifactRef }>` |
| `census` | yes | `() => ToolCleanupCensus` |
| `dispose` | yes | `() => Promise<void>` |

### PreviewOracle

- **Kind**: `type`
- **Signature**: `type PreviewOracle = | { readonly status: 'passed'; readonly subjectBound: true; readonly drawCalls: number; readonly dispatches: number; readonly rendererHealthy: true; readonly detail: Record<strin…`

### PreviewOracleStatus

- **Kind**: `type`
- **Signature**: `type PreviewOracleStatus = PreviewOracle['status']`

### PreviewPresentation

- **Kind**: `type`
- **Signature**: `type PreviewPresentation = | { readonly kind: 'lit-asset'; readonly geometry: 'handle-sphere' | 'asset-mesh'; readonly skylight: 'engine-canonical'; readonly directionalLight: 'engine-canonical'; rea…`

### PreviewRenderRuntime

- **Kind**: `interface`
- **Signature**: `interface PreviewRenderRuntime { rendererReady; worldReady; drawCalls; nonBlackPixels; observation?; vfx?; texture? }`

| Member | Required | Type |
|---|---|---|
| `rendererReady` | yes | `boolean` |
| `worldReady` | yes | `boolean` |
| `drawCalls` | yes | `number` |
| `nonBlackPixels` | yes | `number` |
| `observation` | no | `Readonly<Record<string, string \| number \| boolean \| readonly number[]>>` |
| `vfx` | no | `{ readonly dispatches: number; readonly indirectDraws: number; readonly subjectOutputs: number; }` |
| `texture` | no | `{ readonly drawCalls: number }` |

### previewRuntimeUnavailable

- **Kind**: `function`
- **Signature**: `(subject: ToolSubjectRef, snapshot: SnapshotRef, domain: string) => { readonly ok: false; readonly error: ToolDomainFailure; }`
- **Summary**: The default contribution is deliberately fail-closed.

### PreviewSubject

- **Kind**: `type`
- **Signature**: `type PreviewSubject = | { readonly kind: 'material'; readonly guid: string; readonly digest: string } | { readonly kind: 'mesh'; readonly guid: string; readonly digest: string } | { readonly kind: 'v…`

### PreviewSubjectKind

- **Kind**: `type`
- **Signature**: `type PreviewSubjectKind = PreviewSubject['kind']`

### previewThumbnailInput

- **Kind**: `function`
- **Signature**: `(entries: ReadonlyMap<string, CatalogEntry>, guid: string) => string | undefined`

### RESOURCE_PREVIEW_DEFAULT_SIZE

- **Kind**: `const`
- **Signature**: `512`

### RESOURCE_PREVIEW_MAX_SIZE

- **Kind**: `const`
- **Signature**: `4096`

### RESOURCE_PREVIEW_MIN_SIZE

- **Kind**: `const`
- **Signature**: `64`

### ResourcePreviewArgs

- **Kind**: `interface`
- **Signature**: `interface ResourcePreviewArgs { guid; size? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `size` | no | `number` |

### ResourcePreviewFailure

- **Kind**: `interface`
- **Signature**: `interface ResourcePreviewFailure { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `ResourcePreviewFailureCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, JsonValue>>` |

### ResourcePreviewFailureCode

- **Kind**: `type`
- **Signature**: `type ResourcePreviewFailureCode = | 'resource-preview-kind-mismatch' | 'resource-preview-subject-invalid' | 'resource-preview-oracle-failed'`

### ResourcePreviewRecovery

- **Kind**: `interface`
- **Signature**: `interface ResourcePreviewRecovery { failure; suggestedOperation?; actions }`

| Member | Required | Type |
|---|---|---|
| `failure` | yes | `ResourcePreviewFailure` |
| `suggestedOperation` | no | `string` |
| `actions` | yes | `readonly ToolRecoveryAction[]` |

### ResourcePreviewReport

- **Kind**: `interface`
- **Signature**: `interface ResourcePreviewReport { mediaType; schemaVersion; runId; snapshot; subject; presentation; oracle; artifacts }`

| Member | Required | Type |
|---|---|---|
| `mediaType` | yes | `'application/vnd.forgeax.resource-preview+json'` |
| `schemaVersion` | yes | `'1.0.0'` |
| `runId` | yes | `string` |
| `snapshot` | yes | `SnapshotRef` |
| `subject` | yes | `PreviewSubject` |
| `presentation` | yes | `PreviewPresentation` |
| `oracle` | yes | `PreviewOracle` |
| `artifacts` | yes | `readonly PreviewArtifactManifestEntry[]` |

### TextureBinding

- **Kind**: `interface`
- **Signature**: `interface TextureBinding { guid; width; height; format; colorSpace; alpha; mipLevels; channels }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `string` |
| `colorSpace` | yes | `TextureColorSpace` |
| `alpha` | yes | `boolean` |
| `mipLevels` | yes | `number` |
| `channels` | yes | `number` |

### TextureColorSpace

- **Kind**: `type`
- **Signature**: `type TextureColorSpace = 'linear' | 'srgb' | 'hdr'`

### TextureOracleInput

- **Kind**: `interface`
- **Signature**: `interface TextureOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly boundDigest: string; readonly dimensions: readonly [numb…` |
| `observed` | yes | `TextureOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly drawCalls: number; …` |

### texturePreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<TexturePreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "…`

### TexturePreviewReport

- **Kind**: `interface`
- **Signature**: `interface TexturePreviewReport { kind; bindingGuid; width; height; format; colorSpace; alpha; mipLevels, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `bindingGuid` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `string` |
| `colorSpace` | yes | `TextureColorSpace` |
| `alpha` | yes | `boolean` |
| `mipLevels` | yes | `number` |
| `channels` | yes | `number` |
| `aspectRatio` | yes | `number` |
| `checkerPixels` | yes | `number` |
| `subjectNonBlackPixels` | yes | `number` |

### TexturePreviewRequest

- **Kind**: `interface`
- **Signature**: `interface TexturePreviewRequest { subject; snapshot; binding }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `TextureBinding` |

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

### textureViewSource

- **Kind**: `function`
- **Signature**: `{ (asset: EquirectAsset): TextureAsset; (asset: TextureAsset): TextureAsset; (asset: GpuTextureAsset): GpuTextureAsset; (asset: SampledTextureAsset | EquirectAsset): SampledTextureAsset; }`

### THUMBNAIL_PREVIEW

- **Kind**: `const`
- **Signature**: `{ readonly size: 128; readonly background: "transparent"; readonly textureChannels: readonly [true, true, true, true]; readonly lighting: "neutral"; readonly antialias: 0; readonly bloom: 0; readonly…`

### validateCanonicalKitReceipt

- **Kind**: `function`
- **Signature**: `(value: unknown) => CanonicalKitReceiptValidation`

### validatePreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`

### validateTextureViewOptions

- **Kind**: `function`
- **Signature**: `(info: TextureViewInfo, input: unknown) => TextureViewOptions`

### VfxBinding

- **Kind**: `interface`
- **Signature**: `interface VfxBinding { guid; effectDigest }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `effectDigest` | yes | `string` |

### vfxDeterministicDigest

- **Kind**: `function`
- **Signature**: `(request: VfxPreviewRequest) => string`

### VfxOracleInput

- **Kind**: `interface`
- **Signature**: `interface VfxOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly programFingerprint: string; readonly emitterDigest: stri…` |
| `observed` | yes | `VfxOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly dispatches: number; rea…` |

### vfxPreviewDescriptor

- **Kind**: `const`
- **Signature**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<VfxPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png"…`

### VfxPreviewReport

- **Kind**: `interface`
- **Signature**: `interface VfxPreviewReport { kind; bindingGuid; seed; deltaSeconds; frames; computeSteps; drawCalls; subjectOutputDigest, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'vfx'` |
| `bindingGuid` | yes | `string` |
| `seed` | yes | `number` |
| `deltaSeconds` | yes | `number` |
| `frames` | yes | `number` |
| `computeSteps` | yes | `number` |
| `drawCalls` | yes | `number` |
| `subjectOutputDigest` | yes | `string` |
| `deterministicDigest` | yes | `string` |
| `captureNonBlackPixels` | yes | `number` |

### VfxPreviewRequest

- **Kind**: `interface`
- **Signature**: `interface VfxPreviewRequest { subject; snapshot; binding; simulation }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `binding` | yes | `VfxBinding` |
| `simulation` | yes | `VfxSimulationInput` |

### VfxSimulationInput

- **Kind**: `interface`
- **Signature**: `interface VfxSimulationInput { seed; deltaSeconds; frames }`

| Member | Required | Type |
|---|---|---|
| `seed` | yes | `number` |
| `deltaSeconds` | yes | `number` |
| `frames` | yes | `number` |

### withPreviewSession

- **Kind**: `function`
- **Signature**: `<TResult>(adapter: PreviewHostAdapter, request: PreviewHostRequest, run: (session: PreviewHostSession) => TResult | Promise<TResult>) => Promise<{ readonly value: TResult; readonly cleanup: ToolClean…`
- **Summary**: Open, use and dispose one adapter-owned resource lease.
