# @forgeax/engine/devkit/preview

> ForgeAX Engine 0.7.1 · Tier: `game` · 47 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit/preview';
```

## Exports

### CanonicalKitReceipt

- **Kind**: `interface`
- **Signature**: `interface CanonicalKitReceipt { schemaVersion; producer; source; recipe; cooked; package; transport }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `producer` | yes | `'packages/devkit/scripts/build-canonical-kit.mjs'` |
| `source` | yes | `{ readonly sourceKey: string; readonly guid: string; readonly digest: string; readonly metaDigest: …` |
| `recipe` | yes | `{ readonly digest: string; readonly value: { readonly schemaVersion: '1.0.0'; readonly rig: 'handle…` |
| `cooked` | yes | `{ readonly importer: 'image'; readonly kind: 'equirect'; readonly sourceDigest: string; readonly me…` |
| `package` | yes | `{ readonly name: '@forgeax/engine-devkit'; readonly root: 'assets/canonical-kit'; }` |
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

### createCanonicalPreviewRecipe

- **Kind**: `function`
- **Signature**: `(kind: PreviewSubjectKind) => CanonicalPreviewRecipe`

### createPreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createPreviewHost

- **Kind**: `function`
- **Signature**: `(input: PreviewHostMechanisms) => PreviewHost`

### createResourcePreviewReport

- **Kind**: `function`
- **Signature**: `(input: Omit<ResourcePreviewReport, "mediaType" | "schemaVersion">) => ResourcePreviewReport`

### describeResourcePreviewFailure

- **Kind**: `function`
- **Signature**: `(failure: ToolRuntimeError) => ResourcePreviewRecovery | undefined`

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

### MaterialOracleInput

- **Kind**: `interface`
- **Signature**: `interface MaterialOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly program: string; readonly pass: string; readonly binding…` |
| `observed` | yes | `MaterialOracleInput['requested'] & RasterObserved` |

### MeshOracleInput

- **Kind**: `interface`
- **Signature**: `interface MeshOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly vertexDigest: string; readonly indexDigest: string; read…` |
| `observed` | yes | `MeshOracleInput['requested'] & RasterObserved` |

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
- **Signature**: `interface PreviewArtifactManifestEntry { owner; kind; role; uri; digest; byteLength; mediaType; derivedFrom }`

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `string` |
| `kind` | yes | `PreviewArtifactKind` |
| `role` | yes | `PreviewArtifactRole` |
| `uri` | yes | `string` |
| `digest` | yes | `string` |
| `byteLength` | yes | `number` |
| `mediaType` | yes | `string` |
| `derivedFrom` | yes | `readonly string[]` |

### PreviewArtifactManifestValidation

- **Kind**: `type`
- **Signature**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **Kind**: `type`
- **Signature**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### PreviewHost

- **Kind**: `interface`
- **Signature**: `interface PreviewHost { withSession }`

| Member | Required | Type |
|---|---|---|
| `withSession` | yes | `<T>( execute: (mechanisms: PreviewHostMechanisms) => Promise<T>, ) => Promise<T>` |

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

### TextureOracleInput

- **Kind**: `interface`
- **Signature**: `interface TextureOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly boundDigest: string; readonly dimensions: readonly [numb…` |
| `observed` | yes | `TextureOracleInput['requested'] & RasterObserved & { readonly payloadClass: 'black' \| 'transparent'…` |

### THUMBNAIL_PREVIEW

- **Kind**: `const`
- **Signature**: `{ readonly size: 128; readonly background: "transparent"; readonly textureChannels: readonly [true, true, true, true]; readonly lighting: "neutral"; readonly antialias: 0; readonly bloom: 0; readonly…`

### validateCanonicalKitReceipt

- **Kind**: `function`
- **Signature**: `(value: unknown) => CanonicalKitReceiptValidation`

### validatePreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`

### VfxOracleInput

- **Kind**: `interface`
- **Signature**: `interface VfxOracleInput { requested; observed }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `{ readonly subjectDigest: string; readonly programFingerprint: string; readonly emitterDigest: stri…` |
| `observed` | yes | `VfxOracleInput['requested'] & { readonly rendererHealthy: boolean; readonly dispatches: number; rea…` |
