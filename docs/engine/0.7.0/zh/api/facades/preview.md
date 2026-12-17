# @forgeax/engine/preview

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 93 个导出

Focused Engine preview host capability and typed binding primitives.

```ts
import { ... } from '@forgeax/engine/preview';
```

## 导出符号

### AtomicPreviewPublisher

- **类型**: `interface`
- **签名**: `interface AtomicPreviewPublisher { stage; publish; discard; published }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `(manifest: PreviewArtifactManifest) => void` |
| `publish` | 是 | `( requiredRoles: readonly PreviewArtifactRole[], ) => PreviewArtifactManifestValidation` |
| `discard` | 是 | `() => void` |
| `published` | 是 | `() => PreviewArtifactManifest \| undefined` |

### bindPreviewHost

- **类型**: `function`
- **签名**: `(plugin: Plugin, host: PreviewHost) => Plugin`

### CanonicalKitReceipt

- **类型**: `interface`
- **签名**: `interface CanonicalKitReceipt { schemaVersion; producer; source; recipe; cooked; package; transport }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `producer` | 是 | `'packages/preview/scripts/build-canonical-kit.mjs'` |
| `source` | 是 | `{ readonly sourceKey: string; readonly guid: string; readonly digest: string; readonly metaDigest: …` |
| `recipe` | 是 | `{ readonly digest: string; readonly value: { readonly schemaVersion: '1.0.0'; readonly rig: 'handle…` |
| `cooked` | 是 | `{ readonly importer: 'image'; readonly kind: 'equirect'; readonly sourceDigest: string; readonly me…` |
| `package` | 是 | `{ readonly name: '@forgeax/engine-preview'; readonly root: 'assets/canonical-kit'; }` |
| `transport` | 是 | `{ readonly dev: 'pluginPack'; readonly build: 'pluginPack'; readonly sdk: 'files/assets/canonical-k…` |

### CanonicalKitReceiptValidation

- **类型**: `type`
- **签名**: `type CanonicalKitReceiptValidation = | { readonly ok: true; readonly value: CanonicalKitReceipt } | { readonly ok: false; readonly error: { readonly code: 'preview-kit-receipt-invalid'; readonly expe…`

### canonicalPresentation

- **类型**: `function`
- **签名**: `(kind: PreviewSubjectKind) => PreviewPresentation`

### CanonicalPreviewRecipe

- **类型**: `interface`
- **签名**: `interface CanonicalPreviewRecipe { schemaVersion; rig; environment; skybox; skylight; directionalLight; stage; camera, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `rig` | 是 | `\| Extract<PreviewPresentation, { readonly kind: 'lit-asset' }>['geometry'] \| 'asset-quad'` |
| `environment` | 是 | `'engine-canonical' \| 'black'` |
| `skybox` | 是 | `'engine-canonical' \| 'none'` |
| `skylight` | 是 | `'engine-canonical' \| 'none'` |
| `directionalLight` | 是 | `'engine-canonical' \| 'none'` |
| `stage` | 是 | `'neutral-material-checker-unlit' \| 'texture-unlit-black'` |
| `camera` | 是 | `'bounds-derived' \| 'texture-orthographic'` |
| `recipeDigest` | 是 | `string` |

### createAtomicPreviewPublisher

- **类型**: `function`
- **签名**: `() => AtomicPreviewPublisher`
- **说明**: In-memory atomic boundary shared by Browser, Dawn, and visible carriers.

### createCanonicalPreviewRecipe

- **类型**: `function`
- **签名**: `(kind: PreviewSubjectKind) => CanonicalPreviewRecipe`

### createMaterialPreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<MaterialPreviewRequest, MaterialPreviewReport>) => ToolContribution<MaterialPreviewRequest, unknown>`

### createMeshPreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<MeshPreviewRequest, MeshPreviewReport>) => ToolContribution<MeshPreviewRequest, unknown>`

### createPreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createPreviewHost

- **类型**: `function`
- **签名**: `(input: PreviewHostMechanisms) => PreviewHost`

### createResourcePreviewReport

- **类型**: `function`
- **签名**: `(input: Omit<ResourcePreviewReport, "mediaType" | "schemaVersion">) => ResourcePreviewReport`

### createTexturePreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<TexturePreviewRequest, TexturePreviewReport>) => ToolContribution<TexturePreviewRequest, unknown>`

### createTextureViewMaterial

- **类型**: `function`
- **签名**: `(dimension: TextureAsset["shape"]["viewDimension"]) => MaterialAsset`
- **说明**: Shared by the build-time shader contract and the preview's runtime material.

### createVfxPreviewContribution

- **类型**: `function`
- **签名**: `(runner?: PreviewDomainRunner<VfxPreviewRequest, VfxPreviewReport>) => ToolContribution<VfxPreviewRequest, unknown>`

### describeResourcePreviewFailure

- **类型**: `function`
- **签名**: `(failure: ToolRuntimeError) => ResourcePreviewRecovery | undefined`

### describeTextureView

- **类型**: `function`
- **签名**: `(asset: SampledTextureAsset | EquirectAsset) => TextureViewInfo`

### evaluateMaterialOracle

- **类型**: `function`
- **签名**: `(input: MaterialOracleInput) => PreviewOracle`

### evaluateMeshOracle

- **类型**: `function`
- **签名**: `(input: MeshOracleInput) => PreviewOracle`

### evaluateTextureOracle

- **类型**: `function`
- **签名**: `(input: TextureOracleInput) => PreviewOracle`

### evaluateVfxOracle

- **类型**: `function`
- **签名**: `(input: VfxOracleInput) => PreviewOracle`

### failedPreviewOracle

- **类型**: `function`
- **签名**: `(input: { readonly drawCalls?: number; readonly dispatches?: number; readonly rendererHealthy?: boolean; readonly detail: Record<string, string | number | boolean>; }) => PreviewOracle`

### isResourcePreviewSize

- **类型**: `function`
- **签名**: `(value: unknown) => value is number`

### MaterialBinding

- **类型**: `interface`
- **签名**: `interface MaterialBinding { guid; programDigest; bindings }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `programDigest` | 是 | `string` |
| `bindings` | 是 | `readonly string[]` |

### MaterialOracleInput

- **类型**: `interface`
- **签名**: `interface MaterialOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly program: string; readonly pass: string; readonly binding…` |
| `observed` | 是 | `MaterialOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly drawCalls: number;…` |

### materialPreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MaterialPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | …`

### MaterialPreviewReport

- **类型**: `interface`
- **签名**: `interface MaterialPreviewReport { kind; bindingGuid; programDigest; backgroundNonBlackPixels; subjectNonBlackPixels; presentation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'material'` |
| `bindingGuid` | 是 | `string` |
| `programDigest` | 是 | `string` |
| `backgroundNonBlackPixels` | 是 | `number` |
| `subjectNonBlackPixels` | 是 | `number` |
| `presentation` | 是 | `'sphere-studio'` |

### MaterialPreviewRequest

- **类型**: `interface`
- **签名**: `interface MaterialPreviewRequest { subject; snapshot; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `MaterialBinding` |

### MeshAabb

- **类型**: `interface`
- **签名**: `interface MeshAabb { min; max }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `readonly [number, number, number]` |
| `max` | 是 | `readonly [number, number, number]` |

### MeshBinding

- **类型**: `interface`
- **签名**: `interface MeshBinding { guid; vertexDigest; indexDigest; submeshes; aabb }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `vertexDigest` | 是 | `string` |
| `indexDigest` | 是 | `string` |
| `submeshes` | 是 | `readonly MeshSubmeshBinding[]` |
| `aabb` | 是 | `MeshAabb` |

### MeshOracleInput

- **类型**: `interface`
- **签名**: `interface MeshOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly vertexDigest: string; readonly indexDigest: string; read…` |
| `observed` | 是 | `MeshOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly drawCalls: number; rea…` |

### meshPreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<MeshPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png…`

### MeshPreviewReport

- **类型**: `interface`
- **签名**: `interface MeshPreviewReport { kind; bindingGuid; submeshCount; expectedSubmeshCount; vertexCount; indexCount; framing }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'mesh'` |
| `bindingGuid` | 是 | `string` |
| `submeshCount` | 是 | `number` |
| `expectedSubmeshCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `framing` | 是 | `'aabb' \| 'inverted-aabb'` |

### MeshPreviewRequest

- **类型**: `interface`
- **签名**: `interface MeshPreviewRequest { subject; snapshot; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `MeshBinding` |

### MeshSubmeshBinding

- **类型**: `interface`
- **签名**: `interface MeshSubmeshBinding { id; vertexCount; indexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |

### NativePreviewPlugin

- **类型**: `interface`
- **签名**: `interface NativePreviewPlugin { name; inject }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `inject` | 是 | `string[]` |

### passedPreviewOracle

- **类型**: `function`
- **签名**: `(input: { readonly drawCalls: number; readonly dispatches?: number; readonly detail: Record<string, string | number | boolean>; }) => PreviewOracle`

### PreviewArtifactIdentity

- **类型**: `interface`
- **签名**: `interface PreviewArtifactIdentity { runId; snapshotDigest; subjectDigest; presentationDigest; captureId; frameId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `snapshotDigest` | 是 | `string` |
| `subjectDigest` | 是 | `string` |
| `presentationDigest` | 是 | `string` |
| `captureId` | 是 | `string` |
| `frameId` | 是 | `number` |

### PreviewArtifactKind

- **类型**: `type`
- **签名**: `type PreviewArtifactKind = (typeof PREVIEW_ROLE_KINDS)[PreviewArtifactRole]`

### PreviewArtifactManifest

- **类型**: `interface`
- **签名**: `interface PreviewArtifactManifest { schemaVersion; identity; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `identity` | 是 | `PreviewArtifactIdentity` |
| `artifacts` | 是 | `readonly PreviewArtifactManifestEntry[]` |

### PreviewArtifactManifestEntry

- **类型**: `interface`
- **签名**: `interface PreviewArtifactManifestEntry { kind; role; mediaType; derivedFrom }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `PreviewArtifactKind` |
| `role` | 是 | `PreviewArtifactRole` |
| `mediaType` | 是 | `string` |
| `derivedFrom` | 是 | `readonly string[]` |

### PreviewArtifactManifestValidation

- **类型**: `type`
- **签名**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **类型**: `type`
- **签名**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### PreviewAssetBinding

- **类型**: `interface`
- **签名**: `interface PreviewAssetBinding { guid; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `bytes` | 是 | `number` |

### PreviewCapture

- **类型**: `interface`
- **签名**: `interface PreviewCapture { digest; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `digest` | 是 | `string` |
| `bytes` | 是 | `number` |

### PreviewCleanupError

- **类型**: `class`
- **签名**: `class PreviewCleanupError`

### PreviewFrameInput

- **类型**: `interface`
- **签名**: `interface PreviewFrameInput { frame; deltaSeconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frame` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |

### PreviewHost

- **类型**: `interface`
- **签名**: `interface PreviewHost { withSession }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `withSession` | 是 | `<T>( execute: (mechanisms: PreviewHostMechanisms) => Promise<T>, ) => Promise<T>` |

### PreviewHostAdapter

- **类型**: `interface`
- **签名**: `interface PreviewHostAdapter { open }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `open` | 是 | `(request: PreviewHostRequest) => PreviewHostSession \| Promise<PreviewHostSession>` |

### previewHostCapability

- **类型**: `const`
- **签名**: `ToolCapability<PreviewHost>`

### PreviewHostMechanisms

- **类型**: `interface`
- **签名**: `interface PreviewHostMechanisms { runId; snapshot; projectRoot; backend; signal; subject?; renderer?; artifacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `snapshot` | 是 | `SnapshotRef` |
| `projectRoot` | 是 | `string` |
| `backend` | 是 | `'webgpu'` |
| `signal` | 是 | `AbortSignal` |
| `subject` | 否 | `{ readonly guid: string; readonly asset: Readonly<Record<string, unknown>>; readonly digest?: strin…` |
| `renderer` | 否 | `PreviewRenderRuntime` |
| `artifacts` | 否 | `readonly ArtifactRef[]` |

### previewHostPlugin

- **类型**: `function`
- **签名**: `(host: PreviewHost) => Plugin`

### PreviewHostRequest

- **类型**: `interface`
- **签名**: `interface PreviewHostRequest { subject; snapshot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |

### PreviewHostSession

- **类型**: `interface`
- **签名**: `interface PreviewHostSession { subject; snapshot; loadAsset; frame; capture; census; dispose }`
- **说明**: The only resource surface exposed to a preview contribution.

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `loadAsset` | 是 | `(guid: string) => Promise<PreviewAssetBinding>` |
| `frame` | 是 | `(input: PreviewFrameInput) => Promise<void>` |
| `capture` | 是 | `() => Promise<PreviewCapture & { readonly artifact?: ArtifactRef }>` |
| `census` | 是 | `() => ToolCleanupCensus` |
| `dispose` | 是 | `() => Promise<void>` |

### PreviewOracle

- **类型**: `type`
- **签名**: `type PreviewOracle = | { readonly status: 'passed'; readonly subjectBound: true; readonly drawCalls: number; readonly dispatches: number; readonly rendererHealthy: true; readonly detail: Record<strin…`

### PreviewOracleStatus

- **类型**: `type`
- **签名**: `type PreviewOracleStatus = PreviewOracle['status']`

### PreviewPresentation

- **类型**: `type`
- **签名**: `type PreviewPresentation = | { readonly kind: 'lit-asset'; readonly geometry: 'handle-sphere' | 'asset-mesh'; readonly skylight: 'engine-canonical'; readonly directionalLight: 'engine-canonical'; rea…`

### PreviewRenderRuntime

- **类型**: `interface`
- **签名**: `interface PreviewRenderRuntime { rendererReady; worldReady; drawCalls; nonBlackPixels; observation?; vfx?; texture? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rendererReady` | 是 | `boolean` |
| `worldReady` | 是 | `boolean` |
| `drawCalls` | 是 | `number` |
| `nonBlackPixels` | 是 | `number` |
| `observation` | 否 | `Readonly<Record<string, string \| number \| boolean \| readonly number[]>>` |
| `vfx` | 否 | `{ readonly dispatches: number; readonly indirectDraws: number; readonly subjectOutputs: number; }` |
| `texture` | 否 | `{ readonly drawCalls: number }` |

### previewRuntimeUnavailable

- **类型**: `function`
- **签名**: `(subject: ToolSubjectRef, snapshot: SnapshotRef, domain: string) => { readonly ok: false; readonly error: ToolDomainFailure; }`
- **说明**: The default contribution is deliberately fail-closed.

### PreviewSubject

- **类型**: `type`
- **签名**: `type PreviewSubject = | { readonly kind: 'material'; readonly guid: string; readonly digest: string } | { readonly kind: 'mesh'; readonly guid: string; readonly digest: string } | { readonly kind: 'v…`

### PreviewSubjectKind

- **类型**: `type`
- **签名**: `type PreviewSubjectKind = PreviewSubject['kind']`

### previewThumbnailInput

- **类型**: `function`
- **签名**: `(entries: ReadonlyMap<string, CatalogEntry>, guid: string) => string | undefined`

### RESOURCE_PREVIEW_DEFAULT_SIZE

- **类型**: `const`
- **签名**: `512`

### RESOURCE_PREVIEW_MAX_SIZE

- **类型**: `const`
- **签名**: `4096`

### RESOURCE_PREVIEW_MIN_SIZE

- **类型**: `const`
- **签名**: `64`

### ResourcePreviewArgs

- **类型**: `interface`
- **签名**: `interface ResourcePreviewArgs { guid; size? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `size` | 否 | `number` |

### ResourcePreviewFailure

- **类型**: `interface`
- **签名**: `interface ResourcePreviewFailure { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `ResourcePreviewFailureCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, JsonValue>>` |

### ResourcePreviewFailureCode

- **类型**: `type`
- **签名**: `type ResourcePreviewFailureCode = | 'resource-preview-kind-mismatch' | 'resource-preview-subject-invalid' | 'resource-preview-oracle-failed'`

### ResourcePreviewRecovery

- **类型**: `interface`
- **签名**: `interface ResourcePreviewRecovery { failure; suggestedOperation?; actions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `failure` | 是 | `ResourcePreviewFailure` |
| `suggestedOperation` | 否 | `string` |
| `actions` | 是 | `readonly ToolRecoveryAction[]` |

### ResourcePreviewReport

- **类型**: `interface`
- **签名**: `interface ResourcePreviewReport { mediaType; schemaVersion; runId; snapshot; subject; presentation; oracle; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mediaType` | 是 | `'application/vnd.forgeax.resource-preview+json'` |
| `schemaVersion` | 是 | `'1.0.0'` |
| `runId` | 是 | `string` |
| `snapshot` | 是 | `SnapshotRef` |
| `subject` | 是 | `PreviewSubject` |
| `presentation` | 是 | `PreviewPresentation` |
| `oracle` | 是 | `PreviewOracle` |
| `artifacts` | 是 | `readonly PreviewArtifactManifestEntry[]` |

### TextureBinding

- **类型**: `interface`
- **签名**: `interface TextureBinding { guid; width; height; format; colorSpace; alpha; mipLevels; channels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `string` |
| `colorSpace` | 是 | `TextureColorSpace` |
| `alpha` | 是 | `boolean` |
| `mipLevels` | 是 | `number` |
| `channels` | 是 | `number` |

### TextureColorSpace

- **类型**: `type`
- **签名**: `type TextureColorSpace = 'linear' | 'srgb' | 'hdr'`

### TextureOracleInput

- **类型**: `interface`
- **签名**: `interface TextureOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly boundDigest: string; readonly dimensions: readonly [numb…` |
| `observed` | 是 | `TextureOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly drawCalls: number; …` |

### texturePreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<TexturePreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "…`

### TexturePreviewReport

- **类型**: `interface`
- **签名**: `interface TexturePreviewReport { kind; bindingGuid; width; height; format; colorSpace; alpha; mipLevels, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `bindingGuid` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `string` |
| `colorSpace` | 是 | `TextureColorSpace` |
| `alpha` | 是 | `boolean` |
| `mipLevels` | 是 | `number` |
| `channels` | 是 | `number` |
| `aspectRatio` | 是 | `number` |
| `checkerPixels` | 是 | `number` |
| `subjectNonBlackPixels` | 是 | `number` |

### TexturePreviewRequest

- **类型**: `interface`
- **签名**: `interface TexturePreviewRequest { subject; snapshot; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `TextureBinding` |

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

### textureViewSource

- **类型**: `function`
- **签名**: `{ (asset: EquirectAsset): TextureAsset; (asset: TextureAsset): TextureAsset; (asset: GpuTextureAsset): GpuTextureAsset; (asset: SampledTextureAsset | EquirectAsset): SampledTextureAsset; }`

### THUMBNAIL_PREVIEW

- **类型**: `const`
- **签名**: `{ readonly size: 128; readonly background: "transparent"; readonly textureChannels: readonly [true, true, true, true]; readonly lighting: "neutral"; readonly antialias: 0; readonly bloom: 0; readonly…`

### validateCanonicalKitReceipt

- **类型**: `function`
- **签名**: `(value: unknown) => CanonicalKitReceiptValidation`

### validatePreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`

### validateTextureViewOptions

- **类型**: `function`
- **签名**: `(info: TextureViewInfo, input: unknown) => TextureViewOptions`

### VfxBinding

- **类型**: `interface`
- **签名**: `interface VfxBinding { guid; effectDigest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `effectDigest` | 是 | `string` |

### vfxDeterministicDigest

- **类型**: `function`
- **签名**: `(request: VfxPreviewRequest) => string`

### VfxOracleInput

- **类型**: `interface`
- **签名**: `interface VfxOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly programFingerprint: string; readonly emitterDigest: stri…` |
| `observed` | 是 | `VfxOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly dispatches: number; rea…` |

### vfxPreviewDescriptor

- **类型**: `const`
- **签名**: `{ id: string; title: string; summary: string; realm: "engine"; argsSchema: ToolSchema<VfxPreviewRequest>; resultSchema: ToolSchema<unknown>; evidence: readonly ("rhi-tape" | "profile-capture" | "png"…`

### VfxPreviewReport

- **类型**: `interface`
- **签名**: `interface VfxPreviewReport { kind; bindingGuid; seed; deltaSeconds; frames; computeSteps; drawCalls; subjectOutputDigest, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'vfx'` |
| `bindingGuid` | 是 | `string` |
| `seed` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `frames` | 是 | `number` |
| `computeSteps` | 是 | `number` |
| `drawCalls` | 是 | `number` |
| `subjectOutputDigest` | 是 | `string` |
| `deterministicDigest` | 是 | `string` |
| `captureNonBlackPixels` | 是 | `number` |

### VfxPreviewRequest

- **类型**: `interface`
- **签名**: `interface VfxPreviewRequest { subject; snapshot; binding; simulation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `binding` | 是 | `VfxBinding` |
| `simulation` | 是 | `VfxSimulationInput` |

### VfxSimulationInput

- **类型**: `interface`
- **签名**: `interface VfxSimulationInput { seed; deltaSeconds; frames }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seed` | 是 | `number` |
| `deltaSeconds` | 是 | `number` |
| `frames` | 是 | `number` |

### withPreviewSession

- **类型**: `function`
- **签名**: `<TResult>(adapter: PreviewHostAdapter, request: PreviewHostRequest, run: (session: PreviewHostSession) => TResult | Promise<TResult>) => Promise<{ readonly value: TResult; readonly cleanup: ToolClean…`
- **说明**: Open, use and dispose one adapter-owned resource lease.
