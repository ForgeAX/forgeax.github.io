# @forgeax/engine/devkit/preview

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 47 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/devkit/preview';
```

## 导出符号

### CanonicalKitReceipt

- **类型**: `interface`
- **签名**: `interface CanonicalKitReceipt { schemaVersion; producer; source; recipe; cooked; package; transport }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `producer` | 是 | `'packages/devkit/scripts/build-canonical-kit.mjs'` |
| `source` | 是 | `{ readonly sourceKey: string; readonly guid: string; readonly digest: string; readonly metaDigest: …` |
| `recipe` | 是 | `{ readonly digest: string; readonly value: { readonly schemaVersion: '1.0.0'; readonly rig: 'handle…` |
| `cooked` | 是 | `{ readonly importer: 'image'; readonly kind: 'equirect'; readonly sourceDigest: string; readonly me…` |
| `package` | 是 | `{ readonly name: '@forgeax/engine-devkit'; readonly root: 'assets/canonical-kit'; }` |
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

### createCanonicalPreviewRecipe

- **类型**: `function`
- **签名**: `(kind: PreviewSubjectKind) => CanonicalPreviewRecipe`

### createPreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createPreviewHost

- **类型**: `function`
- **签名**: `(input: PreviewHostMechanisms) => PreviewHost`

### createResourcePreviewReport

- **类型**: `function`
- **签名**: `(input: Omit<ResourcePreviewReport, "mediaType" | "schemaVersion">) => ResourcePreviewReport`

### describeResourcePreviewFailure

- **类型**: `function`
- **签名**: `(failure: ToolRuntimeError) => ResourcePreviewRecovery | undefined`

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

### MaterialOracleInput

- **类型**: `interface`
- **签名**: `interface MaterialOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly program: string; readonly pass: string; readonly binding…` |
| `observed` | 是 | `MaterialOracleInput['requested'] & RasterObserved` |

### MeshOracleInput

- **类型**: `interface`
- **签名**: `interface MeshOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly vertexDigest: string; readonly indexDigest: string; read…` |
| `observed` | 是 | `MeshOracleInput['requested'] & RasterObserved` |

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
- **签名**: `interface PreviewArtifactManifestEntry { owner; kind; role; uri; digest; byteLength; mediaType; derivedFrom }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `string` |
| `kind` | 是 | `PreviewArtifactKind` |
| `role` | 是 | `PreviewArtifactRole` |
| `uri` | 是 | `string` |
| `digest` | 是 | `string` |
| `byteLength` | 是 | `number` |
| `mediaType` | 是 | `string` |
| `derivedFrom` | 是 | `readonly string[]` |

### PreviewArtifactManifestValidation

- **类型**: `type`
- **签名**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **类型**: `type`
- **签名**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### PreviewHost

- **类型**: `interface`
- **签名**: `interface PreviewHost { withSession }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `withSession` | 是 | `<T>( execute: (mechanisms: PreviewHostMechanisms) => Promise<T>, ) => Promise<T>` |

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

### TextureOracleInput

- **类型**: `interface`
- **签名**: `interface TextureOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly boundDigest: string; readonly dimensions: readonly [numb…` |
| `observed` | 是 | `TextureOracleInput['requested'] & RasterObserved & { readonly payloadClass: 'black' \| 'transparent'…` |

### THUMBNAIL_PREVIEW

- **类型**: `const`
- **签名**: `{ readonly size: 128; readonly background: "transparent"; readonly textureChannels: readonly [true, true, true, true]; readonly lighting: "neutral"; readonly antialias: 0; readonly bloom: 0; readonly…`

### validateCanonicalKitReceipt

- **类型**: `function`
- **签名**: `(value: unknown) => CanonicalKitReceiptValidation`

### validatePreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`

### VfxOracleInput

- **类型**: `interface`
- **签名**: `interface VfxOracleInput { requested; observed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `{ readonly subjectDigest: string; readonly programFingerprint: string; readonly emitterDigest: stri…` |
| `observed` | 是 | `VfxOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly dispatches: number; rea…` |
