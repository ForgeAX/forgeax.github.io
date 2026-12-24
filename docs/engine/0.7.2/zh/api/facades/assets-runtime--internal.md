# @forgeax/engine/assets-runtime/internal

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 60 个导出

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime/internal';
```

## 导出符号

### adoptWithMeshRanges

- **类型**: `function`
- **签名**: `<T, E>(owner: AssetReferenceOwner, adopt: () => Result<T, E>, edits: () => readonly { readonly handle: AssetHandle<"mesh">; readonly input: readonly MeshRange[]; }[] | undefined) => Result<T, AssetEr…`
- **说明**: Commit admitted mesh content ranges with a producer's existing asset adoption.

### AssetAdoption

- **类型**: `interface`
- **签名**: `interface AssetAdoption { reader; adopt; copyStagedMesh; commit; retire; stepRetirement; inspect }`
- **说明**: A short-lived operation of the existing owner, never a public asset registry.

| 成员 | 必填 | 类型 |
|---|---|---|
| `reader` | 是 | `AssetAdoptionReader` |
| `adopt` | 是 | `(target: K, input: T, dependencies?: readonly number[], prepare?: (owned: T, rea…) => Result<AssetHandle<K>, AssetError \| E>` |
| `copyStagedMesh` | 是 | `(handle: number) => Result<void, AssetError>` |
| `commit` | 是 | `(beforeCommit?: () => void) => Result<void, AssetError>` |
| `retire` | 是 | `() => void` |
| `stepRetirement` | 是 | `(maxWork: number) => Result<AssetAdoptionStatus, AssetError>` |
| `inspect` | 是 | `() => AssetAdoptionStatus` |

### AssetAdoptionReader

- **类型**: `interface`
- **签名**: `interface AssetAdoptionReader { read; borrow; version; kind; dependencies; borrowClosure; validate }`
- **说明**: Explicit private preparation capability; ordinary owner reads stay committed.

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `(handle: number) => Result<T, AssetError>` |
| `borrow` | 是 | `(handle: number) => Result<T, AssetError>` |
| `version` | 是 | `(handle: number) => Result<number, AssetError>` |
| `kind` | 是 | `(handle: number) => Result<string, AssetError>` |
| `dependencies` | 是 | `(handle: number) => Result<readonly number[], AssetError>` |
| `borrowClosure` | 是 | `(roots: readonly number[]) => Result<ReadonlyMap<number, T>, AssetError>` |
| `validate` | 是 | `(handle: number, target?: string) => Result<void, AssetError>` |

### AssetAdoptionStatus

- **类型**: `interface`
- **签名**: `interface AssetAdoptionStatus { phase; assets; bytes; consumerReferences; processedReferences }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `'preparing' \| 'committed' \| 'retiring' \| 'retired' \| 'closed'` |
| `assets` | 是 | `number` |
| `bytes` | 是 | `number` |
| `consumerReferences` | 是 | `number` |
| `processedReferences` | 是 | `number` |

### AssetChange

- **类型**: `interface`
- **签名**: `interface AssetChange { stableKind?; handle; revision; removed; fields; ranges }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stableKind` | 否 | `string \| undefined` |
| `handle` | 是 | `AssetHandle` |
| `revision` | 是 | `number` |
| `removed` | 是 | `boolean` |
| `fields` | 是 | `readonly string[]` |
| `ranges` | 是 | `readonly AssetRange[]` |

### AssetClosure

- **类型**: `class`
- **签名**: `class AssetClosure { has(), version(), begin(), clear() }`
- **说明**: A consumer's held dependency closure.

### AssetContentCapture

- **类型**: `interface`
- **签名**: `interface AssetContentCapture { step; inspect; retire }`
- **说明**: One independent acquisition of a sealed fixed closure.

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `(maxAssets: number) => Result<AssetContentLease \| undefined, AssetError>` |
| `inspect` | 是 | `() => AssetContentCaptureStatus` |
| `retire` | 是 | `() => Result<AssetRetirement, AssetError>` |

### AssetContentCaptureStatus

- **类型**: `interface`
- **签名**: `interface AssetContentCaptureStatus { phase; copiedAssets; copiedBytes; reservedBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `'capturing' \| 'complete' \| 'cancelled'` |
| `copiedAssets` | 是 | `number` |
| `copiedBytes` | 是 | `number` |
| `reservedBytes` | 是 | `number` |

### AssetContentLease

- **类型**: `interface`
- **签名**: `interface AssetContentLease { handles; bytes; read; retire }`
- **说明**: Engine-only fixed closure plus real holds; borrowed values must not be edited or outlive retirement.

| 成员 | 必填 | 类型 |
|---|---|---|
| `handles` | 是 | `readonly number[]` |
| `bytes` | 是 | `number` |
| `read` | 是 | `(handle: number) => Result<T, AssetError>` |
| `retire` | 是 | `() => Result<AssetRetirement, AssetError>` |

### assetDataBytes

- **类型**: `function`
- **签名**: `(value: unknown, rootFields?: Map<string, number>, binaryStorage?: "copy" | "receive") => number`
- **说明**: Logical owned bytes, including scalar storage and keys; VM overhead is measured separately.

### AssetObserver

- **类型**: `interface`
- **签名**: `interface AssetObserver { read; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `() => Result<AssetChangeBatch, AssetError>` |
| `dispose` | 是 | `() => void` |

### AssetRange

- **类型**: `interface`
- **签名**: `interface AssetRange { path; byteOffset; byteLength; rowBytes?; byteStride? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `readonly string[]` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |
| `rowBytes` | 否 | `number` |
| `byteStride` | 否 | `number` |

### AssetReader

- **类型**: `interface`
- **签名**: `interface AssetReader { identity; resolveAsset }`
- **说明**: A realm-local accepted asset view.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `resolveAsset` | 是 | `(handle: number, revision?: number) => Result<T, AssetError>` |

### AssetRetirement

- **类型**: `interface`
- **签名**: `interface AssetRetirement { step; inspect }`
- **说明**: One owner-held cleanup cursor.

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `(maxReferences: number) => Result<AssetRetirementStatus, AssetError>` |
| `inspect` | 是 | `() => AssetRetirementStatus` |

### AssetRetirementStatus

- **类型**: `interface`
- **签名**: `interface AssetRetirementStatus { done; pendingReferences; processedReferences; retiredAssets; retiredBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `done` | 是 | `boolean` |
| `pendingReferences` | 是 | `number` |
| `processedReferences` | 是 | `number` |
| `retiredAssets` | 是 | `number` |
| `retiredBytes` | 是 | `number` |

### AssetRevisionGuard

- **类型**: `interface`
- **签名**: `interface AssetRevisionGuard { version; matchesCurrent; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `(handle: number) => Result<number, AssetError>` |
| `matchesCurrent` | 是 | `() => boolean` |
| `dispose` | 是 | `() => void` |

### AssetSnapshot

- **类型**: `interface`
- **签名**: `interface AssetSnapshot { read }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `(handle: number) => Result<T, AssetError>` |

### AssetVersion

- **类型**: `interface`
- **签名**: `interface AssetVersion { handle; revision; value; delta?; matchesCurrent; retain; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handle` | 是 | `number` |
| `revision` | 是 | `number` |
| `value` | 是 | `T` |
| `delta` | 否 | `AssetVersionDelta` |
| `matchesCurrent` | 是 | `() => boolean` |
| `retain` | 是 | `() => AssetVersion<T>` |
| `dispose` | 是 | `() => void` |

### AssetVersionDelta

- **类型**: `interface`
- **签名**: `interface AssetVersionDelta { from; fields; ranges }`
- **说明**: Engine-only fixed content lease.

| 成员 | 必填 | 类型 |
|---|---|---|
| `from` | 是 | `number` |
| `fields` | 是 | `readonly string[]` |
| `ranges` | 是 | `readonly AssetRange[]` |

### bindReceivedAsset

- **类型**: `function`
- **签名**: `(owner: AssetReferenceOwner, handle: AssetHandle, guid: string, kind: string) => void`
- **说明**: Give a handle received from another registry the GUID it has at its source, so a reference by GUID resolves here.

### completeEmbeddedMaterial

- **类型**: `function`
- **签名**: `(record: CookedMaterialRecord) => MaterialReady | MaterialLoadError`
- **说明**: An embedded publication already owns the exact artifact bytes admitted by Pack.

### completeSourceMaterialPayload

- **类型**: `function`
- **签名**: `(guid: string, record: SourceCookedMaterialRecord, rasterSources: MaterialRasterSourcePublication) => SourceMaterialPayload | MaterialLoadError`
- **说明**: The compact record and original source declaration have passed their Pack validators.

### computeBakeDataFingerprint

- **类型**: `function`
- **签名**: `(input: InternalBakeFingerprintInput) => string`
- **说明**: SHA-256 over a canonical encoding of the bake inputs, as lowercase hex.

### computeResolveBakeData

- **类型**: `function`
- **签名**: `(records: readonly InternalBakeDataRecord[], current: (key: InternalBakeDataKey) => InternalBakeFingerprintInput | undefined) => InternalBakeDataResolution`
- **说明**: Accept baked records whose fingerprint matches `current(key)`.

### copyAssetData

- **类型**: `function`
- **签名**: `<T>(input: T) => T`
- **说明**: Private runtime storage captures logical views, never their unrelated backing bytes.

### copyAssetRows

- **类型**: `function`
- **签名**: `(source: Uint8Array, sourceStride: number, target: Uint8Array, targetStride: number, rowBytes: number, rows: number) => void`
- **说明**: Copy validated byte rows between packed or strided views.

### copyStaticMeshRange

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, range: Pick<AssetRange, "byteOffset" | "byteLength" | "rowBytes" | "byteStride">, packed: Uint8Array, direction: "gather" | "scatter") => void`
- **说明**: Gather to a compact packet or scatter its owned bytes into the actual stream intervals.

### createMaterialAssetContribution

- **类型**: `const`
- **签名**: `() => T.AssetDecoderContribution<T.MaterialRootAsset, "material">`

### createMaterialLoader

- **类型**: `function`
- **签名**: `(options: MaterialLoaderOptions) => { load(request: MaterialLoadRequest): Promise<MaterialReady | MaterialLoadError>; }`

### createSceneContentPublicationTask

- **类型**: `function`
- **签名**: `(registry: AssetRegistry, content: AssetContentLease, root: number) => SceneContentPublicationTask`
- **说明**: Validate root and nested producer receipts against one sealed exact closure.

### DecodedMaterialTemplate

- **类型**: `interface`
- **签名**: `interface DecodedMaterialTemplate { publication; sources }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `publication` | 是 | `MaterialTemplatePublication` |
| `sources` | 是 | `MaterialTemplateSources` |

### InternalBakeDataKey

- **类型**: `interface`
- **签名**: `interface InternalBakeDataKey { lod }`
- **说明**: Identity of one baked lighting record: a persistent scene entity plus the LOD level it covers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `lod` | 是 | `number \| 'shared'` |

### InternalBakeDataRecord

- **类型**: `interface`
- **签名**: `interface InternalBakeDataRecord { key; fingerprint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `InternalBakeDataKey` |
| `fingerprint` | 是 | `string` |

### InternalBakeDataResolution

- **类型**: `interface`
- **签名**: `interface InternalBakeDataResolution { baked; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baked` | 是 | `readonly InternalBakeDataRecord[]` |
| `diagnostics` | 是 | `readonly InternalBakeDataStaleDiagnostic[]` |

### InternalBakeDataStaleDiagnostic

- **类型**: `interface`
- **签名**: `interface InternalBakeDataStaleDiagnostic { code; expected; hint; detail }`
- **说明**: One diagnostic per scene: these records are ignored and lit in realtime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'bake-data-stale'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly sceneSourceKey: string; readonly stale: readonly InternalBakeDataKey[]; }` |

### InternalBakeFingerprintInput

- **类型**: `interface`
- **签名**: `interface InternalBakeFingerprintInput { meshContentHash; worldTransform; materialHash; lightHashes; settingsHash; algorithmVersion }`
- **说明**: Everything a baked record depends on, re-derived from the live scene when the record is read.

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshContentHash` | 是 | `string` |
| `worldTransform` | 是 | `ArrayLike<number>` |
| `materialHash` | 是 | `string` |
| `lightHashes` | 是 | `readonly string[]` |
| `settingsHash` | 是 | `string` |
| `algorithmVersion` | 是 | `number` |

### isMissingMaterialProgram

- **类型**: `function`
- **签名**: `(error: unknown) => boolean`

### materialProgramKeysForMaterial

- **类型**: `function`
- **签名**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, vertexColorAvailable?: boolean) => Readonly<Record<string, string>> | undefined`

### MaterialProgramSelection

- **类型**: `type`
- **签名**: `type MaterialProgramSelection = Readonly<Record<'pass' | 'specializationKey', string>> & { readonly context: MaterialCookRasterContext; readonly abi?: MaterialProgramAbi; }`

### MaterialSceneIndexProgramKey

- **类型**: `interface`
- **签名**: `interface MaterialSceneIndexProgramKey { specializationKey; pass }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `specializationKey` | 是 | `string` |
| `pass` | 是 | `MaterialCookRasterContext['pass']` |

### materialSceneIndexProgramKeysForMaterial

- **类型**: `function`
- **签名**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, vertexColorAvailable?: boolean) => Readonly<Record<string, MaterialSceneIndexProgramKey>> | undefined`

### MeshPresentationInput

- **类型**: `interface`
- **签名**: `interface MeshPresentationInput { bytes; capture; sent? }`
- **说明**: A Render reservation can be refused without capturing a private Mesh.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `number` |
| `capture` | 是 | `() => MeshAsset` |
| `sent` | 否 | `() => void` |

### PrepareMaterialSourceProgram

- **类型**: `type`
- **签名**: `type PrepareMaterialSourceProgram = ( recipe: MaterialRasterSourceRecipe, ) => Promise<Result<Uint8Array, ShaderError>>`

### projectMaterialTemplate

- **类型**: `function`
- **签名**: `(sourceTemplate: DecodedMaterialTemplate, generation: number, prepared: PreparedMaterialShaderTemplate, shaderRegistry: ShaderRegistry, artifactRegistry: MaterialArtifactRegistry) => MaterialRenderPr…`
- **说明**: Admit a template without constructing any target programs.

### readMaterialContent

- **类型**: `function`
- **签名**: `(source: AssetReader, handle: number) => ResultErr<AssetError> | ResultOk<{ passes: [] | MaterialPassList; parameters: readonly MaterialParameter[]; values: Readonly<Record<string, MaterialValue | nu…`
- **说明**: Runtime materials are complete content; inheritance is resolved before adoption.

### realmRetention

- **类型**: `function`
- **签名**: `() => RetentionBudget`
- **说明**: The budget every read cache of this realm shares.

### RetainedBytes

- **类型**: `interface`
- **签名**: `interface RetainedBytes { oldest; releaseOldest }`
- **说明**: A cache whose completed bytes count against a shared retention budget.

| 成员 | 必填 | 类型 |
|---|---|---|
| `oldest` | 是 | `() => number \| undefined` |
| `releaseOldest` | 是 | `() => void` |

### RetentionBudget

- **类型**: `class`
- **签名**: `class RetentionBudget { join(), leave(), tick(), add(), fits(), settle(), trim(), step() }`
- **说明**: One byte budget for the read caches of a realm.

### runtimeAssetReference

- **类型**: `function`
- **签名**: `(owner: AssetReferenceOwner, guid: string) => AssetHandle | undefined`
- **说明**: Borrow a source identity already adopted by this owner; it grants no new hold.

### runtimeAssetRegistry

- **类型**: `function`
- **签名**: `(owner: AssetReferenceOwner | undefined) => AssetRegistry`
- **说明**: Narrow the World reference seam to its installed runtime service for domain work.

### runtimeAssets

- **类型**: `function`
- **签名**: `{ (owner: object, access: "direct-snapshot"): AssetRecords | undefined; (owner: AssetReferenceOwner | undefined): AssetRecords; }`
- **说明**: Only the original snapshot provider may supply current records for synchronous copies.

### runtimeAssetSource

- **类型**: `function`
- **签名**: `(owner: AssetReferenceOwner, handle: number) => string | undefined`

### runtimeMaterialDeclaration

- **类型**: `function`
- **签名**: `(owner: AssetReferenceOwner, payload: object) => object | undefined`
- **说明**: Identity of the admitted fields and passes.

### SceneContentPublicationGuard

- **类型**: `interface`
- **签名**: `interface SceneContentPublicationGuard { validate }`
- **说明**: Derived proof only.

| 成员 | 必填 | 类型 |
|---|---|---|
| `validate` | 是 | `() => Result<void, Failure>` |

### SceneContentPublicationTask

- **类型**: `interface`
- **签名**: `interface SceneContentPublicationTask { step; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `(maxWork: number) => Result<SceneContentPublicationGuard \| undefined, Failure>` |
| `dispose` | 是 | `() => void` |

### selectMaterialProgramsForMaterial

- **类型**: `function`
- **签名**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, address?: "direct" | "scene-index", vertexColorAvailable?: boolean) => readonly MaterialProgramSelecti…`

### stepRetainedBytes

- **类型**: `function`
- **签名**: `(now?: number) => void`
- **说明**: Advance this realm's idle release; call once per frame.

### trimRetainedBytes

- **类型**: `function`
- **签名**: `() => void`
- **说明**: Release every releasable entry this realm retains.

### unbindReceivedAsset

- **类型**: `function`
- **签名**: `(owner: AssetReferenceOwner, handle: AssetHandle, guid: string) => void`
- **说明**: Withdraw the identity `bindReceivedAsset` gave a handle.

### visitStaticMeshRange

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, range: Pick<AssetRange, "byteOffset" | "byteLength" | "rowBytes" | "byteStride">, visit: (slot: number, physicalOffset: number, physicalStride: number, packedOffset: number, packedS…`
- **说明**: Wire vertex offsets always address canonical rows.
