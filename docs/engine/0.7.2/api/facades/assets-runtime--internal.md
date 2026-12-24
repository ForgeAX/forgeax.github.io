# @forgeax/engine/assets-runtime/internal

> ForgeAX Engine 0.7.2 · Tier: `game` · 60 exports

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime/internal';
```

## Exports

### adoptWithMeshRanges

- **Kind**: `function`
- **Signature**: `<T, E>(owner: AssetReferenceOwner, adopt: () => Result<T, E>, edits: () => readonly { readonly handle: AssetHandle<"mesh">; readonly input: readonly MeshRange[]; }[] | undefined) => Result<T, AssetEr…`
- **Summary**: Commit admitted mesh content ranges with a producer's existing asset adoption.

### AssetAdoption

- **Kind**: `interface`
- **Signature**: `interface AssetAdoption { reader; adopt; copyStagedMesh; commit; retire; stepRetirement; inspect }`
- **Summary**: A short-lived operation of the existing owner, never a public asset registry.

| Member | Required | Type |
|---|---|---|
| `reader` | yes | `AssetAdoptionReader` |
| `adopt` | yes | `(target: K, input: T, dependencies?: readonly number[], prepare?: (owned: T, rea…) => Result<AssetHandle<K>, AssetError \| E>` |
| `copyStagedMesh` | yes | `(handle: number) => Result<void, AssetError>` |
| `commit` | yes | `(beforeCommit?: () => void) => Result<void, AssetError>` |
| `retire` | yes | `() => void` |
| `stepRetirement` | yes | `(maxWork: number) => Result<AssetAdoptionStatus, AssetError>` |
| `inspect` | yes | `() => AssetAdoptionStatus` |

### AssetAdoptionReader

- **Kind**: `interface`
- **Signature**: `interface AssetAdoptionReader { read; borrow; version; kind; dependencies; borrowClosure; validate }`
- **Summary**: Explicit private preparation capability; ordinary owner reads stay committed.

| Member | Required | Type |
|---|---|---|
| `read` | yes | `(handle: number) => Result<T, AssetError>` |
| `borrow` | yes | `(handle: number) => Result<T, AssetError>` |
| `version` | yes | `(handle: number) => Result<number, AssetError>` |
| `kind` | yes | `(handle: number) => Result<string, AssetError>` |
| `dependencies` | yes | `(handle: number) => Result<readonly number[], AssetError>` |
| `borrowClosure` | yes | `(roots: readonly number[]) => Result<ReadonlyMap<number, T>, AssetError>` |
| `validate` | yes | `(handle: number, target?: string) => Result<void, AssetError>` |

### AssetAdoptionStatus

- **Kind**: `interface`
- **Signature**: `interface AssetAdoptionStatus { phase; assets; bytes; consumerReferences; processedReferences }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `'preparing' \| 'committed' \| 'retiring' \| 'retired' \| 'closed'` |
| `assets` | yes | `number` |
| `bytes` | yes | `number` |
| `consumerReferences` | yes | `number` |
| `processedReferences` | yes | `number` |

### AssetChange

- **Kind**: `interface`
- **Signature**: `interface AssetChange { stableKind?; handle; revision; removed; fields; ranges }`

| Member | Required | Type |
|---|---|---|
| `stableKind` | no | `string \| undefined` |
| `handle` | yes | `AssetHandle` |
| `revision` | yes | `number` |
| `removed` | yes | `boolean` |
| `fields` | yes | `readonly string[]` |
| `ranges` | yes | `readonly AssetRange[]` |

### AssetClosure

- **Kind**: `class`
- **Signature**: `class AssetClosure { has(), version(), begin(), clear() }`
- **Summary**: A consumer's held dependency closure.

### AssetContentCapture

- **Kind**: `interface`
- **Signature**: `interface AssetContentCapture { step; inspect; retire }`
- **Summary**: One independent acquisition of a sealed fixed closure.

| Member | Required | Type |
|---|---|---|
| `step` | yes | `(maxAssets: number) => Result<AssetContentLease \| undefined, AssetError>` |
| `inspect` | yes | `() => AssetContentCaptureStatus` |
| `retire` | yes | `() => Result<AssetRetirement, AssetError>` |

### AssetContentCaptureStatus

- **Kind**: `interface`
- **Signature**: `interface AssetContentCaptureStatus { phase; copiedAssets; copiedBytes; reservedBytes }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `'capturing' \| 'complete' \| 'cancelled'` |
| `copiedAssets` | yes | `number` |
| `copiedBytes` | yes | `number` |
| `reservedBytes` | yes | `number` |

### AssetContentLease

- **Kind**: `interface`
- **Signature**: `interface AssetContentLease { handles; bytes; read; retire }`
- **Summary**: Engine-only fixed closure plus real holds; borrowed values must not be edited or outlive retirement.

| Member | Required | Type |
|---|---|---|
| `handles` | yes | `readonly number[]` |
| `bytes` | yes | `number` |
| `read` | yes | `(handle: number) => Result<T, AssetError>` |
| `retire` | yes | `() => Result<AssetRetirement, AssetError>` |

### assetDataBytes

- **Kind**: `function`
- **Signature**: `(value: unknown, rootFields?: Map<string, number>, binaryStorage?: "copy" | "receive") => number`
- **Summary**: Logical owned bytes, including scalar storage and keys; VM overhead is measured separately.

### AssetObserver

- **Kind**: `interface`
- **Signature**: `interface AssetObserver { read; dispose }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `() => Result<AssetChangeBatch, AssetError>` |
| `dispose` | yes | `() => void` |

### AssetRange

- **Kind**: `interface`
- **Signature**: `interface AssetRange { path; byteOffset; byteLength; rowBytes?; byteStride? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `readonly string[]` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |
| `rowBytes` | no | `number` |
| `byteStride` | no | `number` |

### AssetReader

- **Kind**: `interface`
- **Signature**: `interface AssetReader { identity; resolveAsset }`
- **Summary**: A realm-local accepted asset view.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `resolveAsset` | yes | `(handle: number, revision?: number) => Result<T, AssetError>` |

### AssetRetirement

- **Kind**: `interface`
- **Signature**: `interface AssetRetirement { step; inspect }`
- **Summary**: One owner-held cleanup cursor.

| Member | Required | Type |
|---|---|---|
| `step` | yes | `(maxReferences: number) => Result<AssetRetirementStatus, AssetError>` |
| `inspect` | yes | `() => AssetRetirementStatus` |

### AssetRetirementStatus

- **Kind**: `interface`
- **Signature**: `interface AssetRetirementStatus { done; pendingReferences; processedReferences; retiredAssets; retiredBytes }`

| Member | Required | Type |
|---|---|---|
| `done` | yes | `boolean` |
| `pendingReferences` | yes | `number` |
| `processedReferences` | yes | `number` |
| `retiredAssets` | yes | `number` |
| `retiredBytes` | yes | `number` |

### AssetRevisionGuard

- **Kind**: `interface`
- **Signature**: `interface AssetRevisionGuard { version; matchesCurrent; dispose }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `(handle: number) => Result<number, AssetError>` |
| `matchesCurrent` | yes | `() => boolean` |
| `dispose` | yes | `() => void` |

### AssetSnapshot

- **Kind**: `interface`
- **Signature**: `interface AssetSnapshot { read }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `(handle: number) => Result<T, AssetError>` |

### AssetVersion

- **Kind**: `interface`
- **Signature**: `interface AssetVersion { handle; revision; value; delta?; matchesCurrent; retain; dispose }`

| Member | Required | Type |
|---|---|---|
| `handle` | yes | `number` |
| `revision` | yes | `number` |
| `value` | yes | `T` |
| `delta` | no | `AssetVersionDelta` |
| `matchesCurrent` | yes | `() => boolean` |
| `retain` | yes | `() => AssetVersion<T>` |
| `dispose` | yes | `() => void` |

### AssetVersionDelta

- **Kind**: `interface`
- **Signature**: `interface AssetVersionDelta { from; fields; ranges }`
- **Summary**: Engine-only fixed content lease.

| Member | Required | Type |
|---|---|---|
| `from` | yes | `number` |
| `fields` | yes | `readonly string[]` |
| `ranges` | yes | `readonly AssetRange[]` |

### bindReceivedAsset

- **Kind**: `function`
- **Signature**: `(owner: AssetReferenceOwner, handle: AssetHandle, guid: string, kind: string) => void`
- **Summary**: Give a handle received from another registry the GUID it has at its source, so a reference by GUID resolves here.

### completeEmbeddedMaterial

- **Kind**: `function`
- **Signature**: `(record: CookedMaterialRecord) => MaterialReady | MaterialLoadError`
- **Summary**: An embedded publication already owns the exact artifact bytes admitted by Pack.

### completeSourceMaterialPayload

- **Kind**: `function`
- **Signature**: `(guid: string, record: SourceCookedMaterialRecord, rasterSources: MaterialRasterSourcePublication) => SourceMaterialPayload | MaterialLoadError`
- **Summary**: The compact record and original source declaration have passed their Pack validators.

### computeBakeDataFingerprint

- **Kind**: `function`
- **Signature**: `(input: InternalBakeFingerprintInput) => string`
- **Summary**: SHA-256 over a canonical encoding of the bake inputs, as lowercase hex.

### computeResolveBakeData

- **Kind**: `function`
- **Signature**: `(records: readonly InternalBakeDataRecord[], current: (key: InternalBakeDataKey) => InternalBakeFingerprintInput | undefined) => InternalBakeDataResolution`
- **Summary**: Accept baked records whose fingerprint matches `current(key)`.

### copyAssetData

- **Kind**: `function`
- **Signature**: `<T>(input: T) => T`
- **Summary**: Private runtime storage captures logical views, never their unrelated backing bytes.

### copyAssetRows

- **Kind**: `function`
- **Signature**: `(source: Uint8Array, sourceStride: number, target: Uint8Array, targetStride: number, rowBytes: number, rows: number) => void`
- **Summary**: Copy validated byte rows between packed or strided views.

### copyStaticMeshRange

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, range: Pick<AssetRange, "byteOffset" | "byteLength" | "rowBytes" | "byteStride">, packed: Uint8Array, direction: "gather" | "scatter") => void`
- **Summary**: Gather to a compact packet or scatter its owned bytes into the actual stream intervals.

### createMaterialAssetContribution

- **Kind**: `const`
- **Signature**: `() => T.AssetDecoderContribution<T.MaterialRootAsset, "material">`

### createMaterialLoader

- **Kind**: `function`
- **Signature**: `(options: MaterialLoaderOptions) => { load(request: MaterialLoadRequest): Promise<MaterialReady | MaterialLoadError>; }`

### createSceneContentPublicationTask

- **Kind**: `function`
- **Signature**: `(registry: AssetRegistry, content: AssetContentLease, root: number) => SceneContentPublicationTask`
- **Summary**: Validate root and nested producer receipts against one sealed exact closure.

### DecodedMaterialTemplate

- **Kind**: `interface`
- **Signature**: `interface DecodedMaterialTemplate { publication; sources }`

| Member | Required | Type |
|---|---|---|
| `publication` | yes | `MaterialTemplatePublication` |
| `sources` | yes | `MaterialTemplateSources` |

### InternalBakeDataKey

- **Kind**: `interface`
- **Signature**: `interface InternalBakeDataKey { lod }`
- **Summary**: Identity of one baked lighting record: a persistent scene entity plus the LOD level it covers.

| Member | Required | Type |
|---|---|---|
| `lod` | yes | `number \| 'shared'` |

### InternalBakeDataRecord

- **Kind**: `interface`
- **Signature**: `interface InternalBakeDataRecord { key; fingerprint }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `InternalBakeDataKey` |
| `fingerprint` | yes | `string` |

### InternalBakeDataResolution

- **Kind**: `interface`
- **Signature**: `interface InternalBakeDataResolution { baked; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `baked` | yes | `readonly InternalBakeDataRecord[]` |
| `diagnostics` | yes | `readonly InternalBakeDataStaleDiagnostic[]` |

### InternalBakeDataStaleDiagnostic

- **Kind**: `interface`
- **Signature**: `interface InternalBakeDataStaleDiagnostic { code; expected; hint; detail }`
- **Summary**: One diagnostic per scene: these records are ignored and lit in realtime.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'bake-data-stale'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly sceneSourceKey: string; readonly stale: readonly InternalBakeDataKey[]; }` |

### InternalBakeFingerprintInput

- **Kind**: `interface`
- **Signature**: `interface InternalBakeFingerprintInput { meshContentHash; worldTransform; materialHash; lightHashes; settingsHash; algorithmVersion }`
- **Summary**: Everything a baked record depends on, re-derived from the live scene when the record is read.

| Member | Required | Type |
|---|---|---|
| `meshContentHash` | yes | `string` |
| `worldTransform` | yes | `ArrayLike<number>` |
| `materialHash` | yes | `string` |
| `lightHashes` | yes | `readonly string[]` |
| `settingsHash` | yes | `string` |
| `algorithmVersion` | yes | `number` |

### isMissingMaterialProgram

- **Kind**: `function`
- **Signature**: `(error: unknown) => boolean`

### materialProgramKeysForMaterial

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, vertexColorAvailable?: boolean) => Readonly<Record<string, string>> | undefined`

### MaterialProgramSelection

- **Kind**: `type`
- **Signature**: `type MaterialProgramSelection = Readonly<Record<'pass' | 'specializationKey', string>> & { readonly context: MaterialCookRasterContext; readonly abi?: MaterialProgramAbi; }`

### MaterialSceneIndexProgramKey

- **Kind**: `interface`
- **Signature**: `interface MaterialSceneIndexProgramKey { specializationKey; pass }`

| Member | Required | Type |
|---|---|---|
| `specializationKey` | yes | `string` |
| `pass` | yes | `MaterialCookRasterContext['pass']` |

### materialSceneIndexProgramKeysForMaterial

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, vertexColorAvailable?: boolean) => Readonly<Record<string, MaterialSceneIndexProgramKey>> | undefined`

### MeshPresentationInput

- **Kind**: `interface`
- **Signature**: `interface MeshPresentationInput { bytes; capture; sent? }`
- **Summary**: A Render reservation can be refused without capturing a private Mesh.

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `number` |
| `capture` | yes | `() => MeshAsset` |
| `sent` | no | `() => void` |

### PrepareMaterialSourceProgram

- **Kind**: `type`
- **Signature**: `type PrepareMaterialSourceProgram = ( recipe: MaterialRasterSourceRecipe, ) => Promise<Result<Uint8Array, ShaderError>>`

### projectMaterialTemplate

- **Kind**: `function`
- **Signature**: `(sourceTemplate: DecodedMaterialTemplate, generation: number, prepared: PreparedMaterialShaderTemplate, shaderRegistry: ShaderRegistry, artifactRegistry: MaterialArtifactRegistry) => MaterialRenderPr…`
- **Summary**: Admit a template without constructing any target programs.

### readMaterialContent

- **Kind**: `function`
- **Signature**: `(source: AssetReader, handle: number) => ResultErr<AssetError> | ResultOk<{ passes: [] | MaterialPassList; parameters: readonly MaterialParameter[]; values: Readonly<Record<string, MaterialValue | nu…`
- **Summary**: Runtime materials are complete content; inheritance is resolved before adoption.

### realmRetention

- **Kind**: `function`
- **Signature**: `() => RetentionBudget`
- **Summary**: The budget every read cache of this realm shares.

### RetainedBytes

- **Kind**: `interface`
- **Signature**: `interface RetainedBytes { oldest; releaseOldest }`
- **Summary**: A cache whose completed bytes count against a shared retention budget.

| Member | Required | Type |
|---|---|---|
| `oldest` | yes | `() => number \| undefined` |
| `releaseOldest` | yes | `() => void` |

### RetentionBudget

- **Kind**: `class`
- **Signature**: `class RetentionBudget { join(), leave(), tick(), add(), fits(), settle(), trim(), step() }`
- **Summary**: One byte budget for the read caches of a realm.

### runtimeAssetReference

- **Kind**: `function`
- **Signature**: `(owner: AssetReferenceOwner, guid: string) => AssetHandle | undefined`
- **Summary**: Borrow a source identity already adopted by this owner; it grants no new hold.

### runtimeAssetRegistry

- **Kind**: `function`
- **Signature**: `(owner: AssetReferenceOwner | undefined) => AssetRegistry`
- **Summary**: Narrow the World reference seam to its installed runtime service for domain work.

### runtimeAssets

- **Kind**: `function`
- **Signature**: `{ (owner: object, access: "direct-snapshot"): AssetRecords | undefined; (owner: AssetReferenceOwner | undefined): AssetRecords; }`
- **Summary**: Only the original snapshot provider may supply current records for synchronous copies.

### runtimeAssetSource

- **Kind**: `function`
- **Signature**: `(owner: AssetReferenceOwner, handle: number) => string | undefined`

### runtimeMaterialDeclaration

- **Kind**: `function`
- **Signature**: `(owner: AssetReferenceOwner, payload: object) => object | undefined`
- **Summary**: Identity of the admitted fields and passes.

### SceneContentPublicationGuard

- **Kind**: `interface`
- **Signature**: `interface SceneContentPublicationGuard { validate }`
- **Summary**: Derived proof only.

| Member | Required | Type |
|---|---|---|
| `validate` | yes | `() => Result<void, Failure>` |

### SceneContentPublicationTask

- **Kind**: `interface`
- **Signature**: `interface SceneContentPublicationTask { step; dispose }`

| Member | Required | Type |
|---|---|---|
| `step` | yes | `(maxWork: number) => Result<SceneContentPublicationGuard \| undefined, Failure>` |
| `dispose` | yes | `() => void` |

### selectMaterialProgramsForMaterial

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, address?: "direct" | "scene-index", vertexColorAvailable?: boolean) => readonly MaterialProgramSelecti…`

### stepRetainedBytes

- **Kind**: `function`
- **Signature**: `(now?: number) => void`
- **Summary**: Advance this realm's idle release; call once per frame.

### trimRetainedBytes

- **Kind**: `function`
- **Signature**: `() => void`
- **Summary**: Release every releasable entry this realm retains.

### unbindReceivedAsset

- **Kind**: `function`
- **Signature**: `(owner: AssetReferenceOwner, handle: AssetHandle, guid: string) => void`
- **Summary**: Withdraw the identity `bindReceivedAsset` gave a handle.

### visitStaticMeshRange

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, range: Pick<AssetRange, "byteOffset" | "byteLength" | "rowBytes" | "byteStride">, visit: (slot: number, physicalOffset: number, physicalStride: number, packedOffset: number, packedS…`
- **Summary**: Wire vertex offsets always address canonical rows.
