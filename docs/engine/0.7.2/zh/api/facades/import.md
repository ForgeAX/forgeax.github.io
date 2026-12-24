# @forgeax/engine/import

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 230 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/import';
```

## 导出符号

### ActiveClusterGroupingItem

- **类型**: `interface`
- **签名**: `interface ActiveClusterGroupingItem { clusterId; producer; indices; center }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clusterId` | 是 | `number` |
| `producer` | 是 | `number` |
| `indices` | 是 | `Uint32Array` |
| `center` | 是 | `readonly [number, number, number]` |

### AnalyzedTopologyDomain

- **类型**: `interface`
- **签名**: `interface AnalyzedTopologyDomain { pool; sourceIndices; sourceTriMaterials; materialSlots; fallbackSubmeshes; triangleCount; junctions?; twinHalfEdge, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pool` | 是 | `HierarchyVertexPool` |
| `sourceIndices` | 是 | `Uint32Array` |
| `sourceTriMaterials` | 是 | `Uint16Array` |
| `materialSlots` | 是 | `readonly number[]` |
| `fallbackSubmeshes` | 是 | `readonly ClusterLodFallbackSubmesh[]` |
| `triangleCount` | 是 | `number` |
| `junctions` | 否 | `ScanJunctions` |
| `twinHalfEdge` | 是 | `Int32Array` |
| `hardHalfEdges` | 是 | `Uint8Array` |
| `openBoundaryEdgeCount` | 是 | `number` |
| `hardAttributeEdgeCount` | 是 | `number` |
| `crossMaterialEdgeCount` | 是 | `number` |
| `boundsMin` | 是 | `readonly [number, number, number]` |
| `boundsMax` | 是 | `readonly [number, number, number]` |
| `boundsSphere` | 是 | `BoundingSphere` |
| `diagonal` | 是 | `number` |
| `sourceGeometryDigest` | 是 | `string` |

### analyzeTopologyDomain

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, sourceKey: string, allowMultiMaterial?: boolean) => Result<AnalyzedTopologyDomain, ClusterLodBuildRefusal>`

### areBoundaryMultisetsEqual

- **类型**: `function`
- **签名**: `(expected: ReadonlyMap<string, number>, actual: ReadonlyMap<string, number>, ignoredKeys?: ReadonlySet<string>) => boolean`

### assembleRuntimePackContent

- **类型**: `function`
- **签名**: `(packageId: string, assets: DirectPackJson["assets"], blobs: Record<string, PackBlob>, options?: Pick<RuntimePackContent, "programs" | "dependencies">) => RuntimePackContent`

### AssetOutputInput

- **类型**: `interface`
- **签名**: `interface AssetOutputInput { guid; sourceKey; asset; cookers?; sourcePath?; projectRoot? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `sourceKey` | 是 | `string` |
| `asset` | 是 | `Asset \| PluginAssetSource \| ParticleEffectAssetSource` |
| `cookers` | 否 | `Pick<NativeCookerRegistry, 'runDraft'>` |
| `sourcePath` | 否 | `string` |
| `projectRoot` | 否 | `string` |

### AssetOutputPayload

- **类型**: `type`
- **签名**: `type AssetOutputPayload = AssetOutputPayloadByKind[ScriptablePackAssetKind]`

### AssetOutputProducer

- **类型**: `interface`
- **签名**: `interface AssetOutputProducer { kind; version; produce }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `version` | 是 | `string` |
| `produce` | 是 | `(input: AssetOutputInput) => Result<AssetOutputProduct, ImportError> \| Promise<Result<As…` |

### AssetOutputProducerRegistry

- **类型**: `class`
- **签名**: `class AssetOutputProducerRegistry { register(), get(), versions() }`

### AssetOutputProduct

- **类型**: `interface`
- **签名**: `interface AssetOutputProduct { inputFingerprint?; sourceDependencies? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inputFingerprint` | 否 | `string` |
| `sourceDependencies` | 否 | `readonly string[]` |

### BoundingSphere

- **类型**: `type`
- **签名**: `type BoundingSphere = readonly [number, number, number, number]`

### buildCanonicalSingleSubmeshAsset

- **类型**: `function`
- **签名**: `(params: { readonly positions: Float32Array; readonly normals: Float32Array; readonly uvs: Float32Array; readonly tangents: Float32Array; readonly indices: Uint32Array; readonly materialSlotName?: st…`

### buildClosedScanClusterLod

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, sourceKey?: string) => Promise<Result<ClusterLodBuildProduct, ClusterLodBuildRefusal>>`
- **说明**: Offline single-material closed scans.

### buildClusterLod

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, options?: ClusterLodBuilderOptions) => Result<ClusterLodBuildProduct, ClusterLodBuildRefusal>`
- **说明**: Builds a validated `ClusterLodBin v1` hierarchy from a canonical single-domain static `MeshAsset`.

### buildDesignProbeClusterLodAsset

- **类型**: `function`
- **签名**: `() => DesignProbeClusterLodBundle`
- **说明**: Builds the exact Section 09 2-round, 19-cluster (`A..O, P, Q, U, V`), 3-group (`G, X, Y`) `ClusterLodBin v1` asset matching `cluster-lod-geometry.mjs` and `cluster-lod-design-probe.mjs`.

### BuildProductionFailure

- **类型**: `interface`
- **签名**: `interface BuildProductionFailure { code; expected; hint; detail?; cause? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `unknown` |
| `cause` | 否 | `unknown` |

### BuildProductionFile

- **类型**: `interface`
- **签名**: `interface BuildProductionFile { type; fileName?; name?; originalFileName?; source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'asset'` |
| `fileName` | 否 | `string` |
| `name` | 否 | `string` |
| `originalFileName` | 否 | `string` |
| `source` | 是 | `string \| Uint8Array` |

### BuildProductionOptions

- **类型**: `interface`
- **签名**: `interface BuildProductionOptions { inventory; cwd; basePrefix; generation; cookers; importerRegistry; fsForImport; cookedCurrentProjection, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inventory` | 是 | `CatalogBuildResult` |
| `cwd` | 是 | `string` |
| `basePrefix` | 是 | `string` |
| `generation` | 是 | `number` |
| `cookers` | 是 | `readonly NativeCooker[]` |
| `importerRegistry` | 是 | `ImporterRegistry` |
| `fsForImport` | 是 | `ImportRunnerFs` |
| `cookedCurrentProjection` | 是 | `Record<string, unknown>` |
| `authoredCookedCurrentProjection` | 是 | `Record<string, unknown>` |
| `runtimeBinding` | 否 | `Pick<RuntimeAssetBinding, 'scopeId' \| 'generation'>` |
| `sourceSnapshot` | 否 | `ScriptablePackSourceSnapshot` |
| `enginePackageRoot` | 否 | `string` |
| `buildCacheRoot` | 否 | `string` |
| `buildCacheSeedRoot` | 否 | `string` |
| `producerIdentity` | 否 | `string` |
| `sink` | 是 | `BuildProductionSink` |
| `fail` | 是 | `(failure: BuildProductionFailure) => Error` |

### BuildProductionSink

- **类型**: `interface`
- **签名**: `interface BuildProductionSink { emitFile; getFileName; fileUrl }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `emitFile` | 是 | `(file: BuildProductionFile) => string` |
| `getFileName` | 是 | `(referenceId: string) => string` |
| `fileUrl` | 是 | `(fileName: string) => string` |

### buildScanClusterLod

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, sourceKey?: string, boundary?: "closed" | "lock-open") => Promise<Result<ClusterLodBuildProduct, ClusterLodBuildRefusal>>`
- **说明**: Accept one connected scan.

### buildScriptablePack

- **类型**: `function`
- **签名**: `(options: ScriptablePackBuildOptions) => Promise<ScriptablePackBuildResult>`
- **说明**: Node producer assembly.

### buildScriptablePackWorklist

- **类型**: `function`
- **签名**: `(options: ScriptablePackBuildWorklistOptions) => Promise<Result<ScriptablePackBuildWorklistProduct, ScriptablePackBuildFailure>>`

### BUILTIN_SCRIPTABLE_PACK_SCENE_COMPONENTS

- **类型**: `const`
- **签名**: `readonly ScriptablePackSceneComponent[]`
- **说明**: Built-in Engine ECS component schemas pre-registered for ScriptablePack SceneAsset production.

### canonicalScriptableSourcePath

- **类型**: `function`
- **签名**: `(sourcePath: string) => string`

### catalogImporterPolicy

- **类型**: `function`
- **签名**: `(importer: string, hostImporterKeys: ReadonlySet<string>) => CatalogImporterPolicy`
- **说明**: Resolve Catalog visibility from provider registration, not from a Vite adapter's importer list.

### CatalogImporterPolicy

- **类型**: `interface`
- **签名**: `interface CatalogImporterPolicy { disposition; expected; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `disposition` | 是 | `'publish' \| 'exclude' \| 'missing'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |

### catalogImporterPolicyFor

- **类型**: `const`
- **签名**: `(keys?: ReadonlySet<string>) => (importer: string) => CatalogImporterPolicy`

### CatalogSourceDeclaration

- **类型**: `interface`
- **签名**: `interface CatalogSourceDeclaration { sourcePath; declaration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `declaration` | 是 | `ScanSourceDeclaration` |

### ClusterLodBuilderOptions

- **类型**: `interface`
- **签名**: `interface ClusterLodBuilderOptions { sourceKey?; maxClusterTriangles?; minClusterTriangles?; maxClusterVertices?; minGroupClusters?; maxGroupClusters?; lockOpenBoundary?; lockHardEdges?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 否 | `string` |
| `maxClusterTriangles` | 否 | `number` |
| `minClusterTriangles` | 否 | `number` |
| `maxClusterVertices` | 否 | `number` |
| `minGroupClusters` | 否 | `number` |
| `maxGroupClusters` | 否 | `number` |
| `lockOpenBoundary` | 否 | `boolean` |
| `lockHardEdges` | 否 | `boolean` |
| `attributeWeight` | 否 | `number` |
| `allowMultiMaterial` | 否 | `boolean` |

### ClusterLodBuildProduct

- **类型**: `interface`
- **签名**: `interface ClusterLodBuildProduct { asset; bytes; report }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `ClusterLodAsset` |
| `bytes` | 是 | `Uint8Array` |
| `report` | 是 | `ClusterLodBuildReport` |

### ClusterLodBuildRefusal

- **类型**: `interface`
- **签名**: `interface ClusterLodBuildRefusal { code; keepOrdinaryMesh; sourceKey; reason; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `ClusterLodRefusalCode` |
| `keepOrdinaryMesh` | 是 | `true` |
| `sourceKey` | 是 | `string` |
| `reason` | 是 | `string` |
| `detail` | 否 | `Readonly<Record<string, number \| string \| boolean>>` |

### ClusterLodBuildReport

- **类型**: `interface`
- **签名**: `interface ClusterLodBuildReport { sourceKey; finestTriangleCount; coarsestTriangleCount; baseVertexCount; totalVertexCount; synthesizedVertexCount; clusterCount; groupCount, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |
| `finestTriangleCount` | 是 | `number` |
| `coarsestTriangleCount` | 是 | `number` |
| `baseVertexCount` | 是 | `number` |
| `totalVertexCount` | 是 | `number` |
| `synthesizedVertexCount` | 是 | `number` |
| `clusterCount` | 是 | `number` |
| `groupCount` | 是 | `number` |
| `levelCount` | 是 | `number` |
| `extraProtectedTriangles` | 是 | `number` |
| `openBoundaryEdgeCount` | 是 | `number` |
| `hardAttributeEdgeCount` | 是 | `number` |
| `materialSlotCount` | 否 | `number` |
| `crossMaterialEdgeCount` | 否 | `number` |
| `levels` | 是 | `readonly ClusterLodLevelBuildStats[]` |

### ClusterLodLevelBuildStats

- **类型**: `interface`
- **签名**: `interface ClusterLodLevelBuildStats { level; groupCount; inputClusterCount; outputClusterCount; inputTriangleCount; outputTriangleCount; maxGroupError }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `number` |
| `groupCount` | 是 | `number` |
| `inputClusterCount` | 是 | `number` |
| `outputClusterCount` | 是 | `number` |
| `inputTriangleCount` | 是 | `number` |
| `outputTriangleCount` | 是 | `number` |
| `maxGroupError` | 是 | `number` |

### ClusterLodRefusalCode

- **类型**: `type`
- **签名**: `type ClusterLodRefusalCode = | 'cluster-lod-invalid-input' | 'cluster-lod-unsupported-deformation' | 'cluster-lod-multi-material-unsupported' | 'cluster-lod-degenerate-source-triangle' | 'cluster-lod…`

### commitImportPublication

- **类型**: `function`
- **签名**: `(candidate: StagedImportPublication) => Promise<ImportPublicationResult>`

### compareMultiMaterialSplitVsUnifiedBaseline

- **类型**: `function`
- **签名**: `(wholeMesh: MeshAsset, unifiedAsset: ClusterLodAsset) => SplitByMaterialBaselineComparison`
- **说明**: Falsifiable S04 Step 1 baseline comparator: - Compares whole-mesh reference vs split-by-material separate assets (showing seam cracks when split parts simplify their open borders independently without

### computePositionAabb

- **类型**: `function`
- **签名**: `(positions: Float32Array, vertexCount: number) => { readonly min: readonly [number, number, number]; readonly max: readonly [number, number, number]; readonly diagonal: number; }`

### computeVertexBoundingSphere

- **类型**: `function`
- **签名**: `(positions: ArrayLike<number>, vertexIds: Iterable<number>) => BoundingSphere`
- **说明**: Computes a tight deterministic bounding sphere whose `f32`-rounded center and radius conservatively enclose every referenced vertex in `positions`.

### containsSourcePackageError

- **类型**: `function`
- **签名**: `(error: unknown, seen?: Set<unknown>) => boolean`
- **说明**: Return whether an error chain contains a source-package/import contract error.

### cookMeshCollision

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, setting: unknown) => Result<MeshAsset, AssetError>`
- **说明**: Source Meta opts in; an ordinary mesh publication retains its GUID and reference closure.

### cookMeshDistanceFieldProduct

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, meshGuid: string, sampling: { readonly resolution: number; }, sectionSidedness: readonly (0 | 1)[]) => Promise<MeshDistanceFieldProduct>`
- **说明**: Explicit build-time source operation; the mesh retains its existing GUID.

### createAssetOutputProducerRegistry

- **类型**: `function`
- **签名**: `(sceneComponents?: readonly ScriptablePackSceneComponent[]) => AssetOutputProducerRegistry`

### createContactingThinSheetsMesh

- **类型**: `function`
- **签名**: `(mode: "shared-vertices" | "disconnected-epsilon-gap") => MeshAsset`

### createCurvedIrregularBridgeMesh

- **类型**: `function`
- **签名**: `(options?: CurvedIrregularBridgeOptions) => MeshAsset`
- **说明**: Generates a continuous single-domain 3D **curved irregular long bridge** static `MeshAsset` designed for near-to-far Cluster LOD cut selection, debug visualizations, and Stage 1-5 benchmarks.

### createDeclaredPackAssetSnapshotSource

- **类型**: `function`
- **签名**: `(declarations: ReadonlyMap<string, ScanSourceDeclaration>, cookers?: readonly NativeCooker[], availableGuids?: readonly AssetGuidType[], externalImport?: ScriptablePackExternalImportOptions) => Scrip…`
- **说明**: Current-inventory content reads; identity-only references never invoke a producer.

### createFixedRuntimePackSnapshot

- **类型**: `function`
- **签名**: `(input: FixedPackPublication, sources?: ReadonlyMap<string, RuntimePackSnapshot>) => Promise<RuntimePackSnapshot>`
- **说明**: Package fixed dependencies into the same closure DAG used by authored recipes.

### createFlatPlaneClusterMesh

- **类型**: `function`
- **签名**: `(cols?: number, rows?: number) => MeshAsset`

### createImportProduct

- **类型**: `function`
- **签名**: `<P = unknown>(input: TerminalImportProduct<P>) => Result<TerminalImportProduct<P>, ImportProductContractError>`

### createNonManifoldMeshCounterexample

- **类型**: `function`
- **签名**: `(mode: "triple-fin-edge" | "duplicate-directed-edge" | "pinch-apex-vertex") => MeshAsset`

### createPackBuildProductCache

- **类型**: `function`
- **签名**: `(options: { readonly root: string; readonly seedRoot?: string; readonly outputVersions: Readonly<Record<string, string>>; readonly cookers: readonly NativeCooker[]; readonly identityRoot?: string; })…`
- **说明**: Immutable Pack products are optional DDC evidence, never author authority.

### createPerforatedPlateWithHolesMesh

- **类型**: `function`
- **签名**: `(cols?: number, rows?: number) => MeshAsset`

### createPreExternalizedSceneAssetOutputProducer

- **类型**: `function`
- **签名**: `() => AssetOutputProducer`

### createRuntimePackTaskKinds

- **类型**: `function`
- **签名**: `(importModule?: (url: string) => Promise<Readonly<Record<string, unknown>>>) => { "runtime-pack.build": { load: () => TaskModule<RuntimePackBuildInput, RuntimePackContent, unknown>; workerOnly: boole…`
- **说明**: App supplies browser delivery only in the Worker that imports the program.

### createSceneAssetOutputProducer

- **类型**: `function`
- **签名**: `(sceneComponents?: readonly ScriptablePackSceneComponent[]) => AssetOutputProducer`

### createScriptablePackProductCache

- **类型**: `function`
- **签名**: `(options: { readonly root: string; readonly seedRoot?: string; readonly outputVersions: Readonly<Record<string, string>>; readonly cookers: readonly NativeCooker[]; readonly identityRoot?: string; })…`
- **说明**: Immutable Pack products are optional DDC evidence, never author authority.

### createScriptablePackStagedAssetSnapshotSource

- **类型**: `function`
- **签名**: `(options: ScriptablePackStagedSnapshotOptions) => ScriptablePackAssetSnapshotSource & { prepareByGuid(guid: AssetGuidType): Promise<Result<void, ScriptablePackSnapshotError>>; }`
- **说明**: One-build authority for current-generation ScriptablePack content reads.

### createSourcePackageBuildDdc

- **类型**: `function`
- **签名**: `(options: { readonly root: string | undefined; readonly identityRoot: string; readonly producerIdentity: string | undefined; readonly cookers: readonly NativeCooker[] | undefined; }) => Promise<Sourc…`
- **说明**: Build and live dev use the same producer identity and Pack product store.

### createStandardAssetOutputProducerRegistry

- **类型**: `function`
- **签名**: `(sceneComponents?: readonly ScriptablePackSceneComponent[]) => AssetOutputProducerRegistry`

### createTwoToneGabledHouseMesh

- **类型**: `function`
- **签名**: `(options?: TwoToneGabledHouseOptions) => MeshAsset`
- **说明**: Builds a connected 2-manifold Two-Tone Gabled House `MeshAsset` with 2 submeshes (`wall`, `roof`) that share exact `f32` vertex coordinates along the entire closed eave + gable loop while keeping cris

### createUltraThinSliverRibbonMesh

- **类型**: `function`
- **签名**: `(spanSegs?: number, thinStrips?: number) => MeshAsset`

### createUvSeamedTubeMesh

- **类型**: `function`
- **签名**: `(radialSegs?: number, axialSegs?: number) => MeshAsset`

### CurvedIrregularBridgeOptions

- **类型**: `interface`
- **签名**: `interface CurvedIrregularBridgeOptions { length?; width?; archHeight?; curveAmplitude?; reliefAmplitude?; spanSegments?; crossSegments?; materialSlotName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `length` | 否 | `number` |
| `width` | 否 | `number` |
| `archHeight` | 否 | `number` |
| `curveAmplitude` | 否 | `number` |
| `reliefAmplitude` | 否 | `number` |
| `spanSegments` | 否 | `number` |
| `crossSegments` | 否 | `number` |
| `materialSlotName` | 否 | `string` |

### DdcPack

- **类型**: `interface`
- **签名**: `interface DdcPack { schemaVersion; kind; packageId?; provenance?; revision?; diagnostics?; assets }`
- **说明**: The logical Pack v2 document consumed by the shared finalizer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `kind` | 是 | `'internal-text-package'` |
| `packageId` | 否 | `string` |
| `provenance` | 否 | `ProviderProvenance` |
| `revision` | 否 | `ResourceRevision` |
| `diagnostics` | 否 | `readonly CatalogDiagnostic[]` |
| `assets` | 是 | `ReadonlyArray<{ readonly guid: string; readonly kind: string; readonly name?: string; readonly sour…` |

### declaredPackExternalOutputs

- **类型**: `function`
- **签名**: `(declarations: ReadonlyMap<string, ScanSourceDeclaration> | readonly ScanSourceDeclaration[], cookers?: readonly NativeCooker[], requiredGuids?: readonly AssetGuidType[], externalImport?: ScriptableP…`
- **说明**: Stage materialized outputs owned by Meta or an already-cooked Pack v2 document.

### DecodedBoundaryInspection

- **类型**: `interface`
- **签名**: `interface DecodedBoundaryInspection { validManifold; nonDegenerate; boundaryMultiset; triangleCount; failureReason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `validManifold` | 是 | `boolean` |
| `nonDegenerate` | 是 | `boolean` |
| `boundaryMultiset` | 是 | `ReadonlyMap<string, number>` |
| `triangleCount` | 是 | `number` |
| `failureReason` | 否 | `string` |

### DEFAULT_CATALOG_IMPORTER_KEYS

- **类型**: `const`
- **签名**: `readonly ["image", "gltf", "fbx", "obj", "stl", "svg", "audio", "font", "ui"]`
- **说明**: Provider keys whose external declarations have a standard Catalog route.

### deriveDefaultLodScreenSizes

- **类型**: `function`
- **签名**: `(levelCount: number) => readonly number[]`
- **说明**: Shared first-import screen-size defaults for the lower levels: 0.25, then 0.4x per level (a sphere filling a quarter of the view height, then 2.5x farther per level).

### DesignProbeClusterLodBundle

- **类型**: `interface`
- **签名**: `interface DesignProbeClusterLodBundle { clusterNames; groupMnihMembers; selectReferenceIndices }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clusterNames` | 是 | `readonly string[]` |
| `groupMnihMembers` | 是 | `readonly string[]` |
| `selectReferenceIndices` | 是 | `(acceptG: boolean, acceptX: boolean, acceptY: boolean) => Uint32Array` |

### directPackCookInput

- **类型**: `function`
- **签名**: `(asset: DirectPackAssetProjection, sourcePath: string) => { guid: string; source: unknown; sourceKey: string; sourcePath: string; refs: readonly string[]; }`
- **说明**: Shared native cooker input for an output from a direct v3 declaration.

### DirectPackTransport

- **类型**: `interface`
- **签名**: `interface DirectPackTransport { outputs; projected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputs` | 是 | `readonly AssetPublicationOutput[]` |
| `projected` | 是 | `{ readonly packageId: string; readonly assets: readonly DirectPackAssetProjection[]; }` |

### DirectPackTransportInput

- **类型**: `interface`
- **签名**: `interface DirectPackTransportInput { projected; sourcePath; displaySourcePath?; sourceRevision; policy; availableGuids?; availableKinds?; deferReferenceValidation?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `projected` | 是 | `DirectPackTransport['projected']` |
| `sourcePath` | 是 | `string` |
| `displaySourcePath` | 否 | `string` |
| `sourceRevision` | 是 | `string` |
| `policy` | 是 | `PackageFinalizePolicy` |
| `availableGuids` | 否 | `ReadonlySet<string>` |
| `availableKinds` | 否 | `ReadonlyMap<string, string>` |
| `deferReferenceValidation` | 否 | `boolean` |
| `cookers` | 否 | `readonly NativeCooker[]` |

### encloseBoundingSpheres

- **类型**: `function`
- **签名**: `(spheres: readonly BoundingSphere[]) => BoundingSphere`
- **说明**: Computes a conservative `f32` bounding sphere enclosing every sphere in `spheres` (`R_parent >= max(R_child)` and `dist(c_parent, c_child) + r_child <= R_parent`).

### encodeDecodedPosKey

- **类型**: `function`
- **签名**: `(x: number, y: number, z: number) => string`

### encodeMeshDistanceFieldProduct

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => Promise<MeshDistanceFieldProduct | undefined>`
- **说明**: Re-publication uses the same asset-local artifact and validates against current geometry.

### finalizeImportProducts

- **类型**: `function`
- **签名**: `(product: ImportProduct<unknown>, inputFingerprint: string) => Promise<readonly CookProduct[]>`
- **说明**: Convert each importer asset into the shared completed producer product.

### finalizeSourcePackage

- **类型**: `function`
- **签名**: `(product: ImportProduct<unknown>, finalizer: ((product: ImportProduct<unknown>, options: ImportProductFinalizeOptions) => ImportProductFinalizeResult | Promise<ImportProductFinalizeResult>) | undefin…`
- **说明**: Apply an importer-owned transport finalizer without teaching the adapter its kind.

### groupActiveClusters

- **类型**: `function`
- **签名**: `(active: readonly ActiveClusterGroupingItem[], posOfVertex: readonly number[], minGroupClusters: number, maxGroupClusters: number) => number[][]`
- **说明**: Groups active clusters into replacement groups of size `[minGroupClusters, maxGroupClusters]` (`[8, 32]`), using Section 01 affinity `sharedEdgeCount * (siblings ? 12 : 16) + 4` + spatial `1`.

### GroupSimplificationInput

- **类型**: `interface`
- **签名**: `interface GroupSimplificationInput { pool; mergedIndices; mergedMaterials?; targetTriangles; openSilhouetteGlobalEdges; lockOpenBoundary; lockHardEdges; attributeWeight, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pool` | 是 | `HierarchyVertexPool` |
| `mergedIndices` | 是 | `Uint32Array` |
| `mergedMaterials` | 否 | `Uint16Array \| undefined` |
| `targetTriangles` | 是 | `number` |
| `openSilhouetteGlobalEdges` | 是 | `ReadonlySet<string>` |
| `lockOpenBoundary` | 是 | `boolean` |
| `lockHardEdges` | 是 | `boolean` |
| `attributeWeight` | 是 | `number` |
| `meshDiagonal` | 是 | `number` |

### GroupSimplificationOutput

- **类型**: `interface`
- **签名**: `interface GroupSimplificationOutput { indices; triMaterials; localError; extraProtectedTriangles; unlockedOpenSilhouetteKeys }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `indices` | 是 | `Uint32Array` |
| `triMaterials` | 是 | `Uint16Array` |
| `localError` | 是 | `number` |
| `extraProtectedTriangles` | 是 | `number` |
| `unlockedOpenSilhouetteKeys` | 是 | `ReadonlySet<string>` |

### HierarchyVertexPool

- **类型**: `class`
- **签名**: `class HierarchyVertexPool { allocatePositionClass(), interpolateAndAppend(), interpolateNormal(), interpolateTangent(), writeDirectionLanes(), areWedgesCompatible(), attributeDistanceSq(), checkpoint() }`

### iesImporter

- **类型**: `const`
- **签名**: `Importer`

### ImportAssetProduct

- **类型**: `type`
- **签名**: `type ImportAssetProduct = Pick< ImportedAsset<P>, 'payload' | 'refs' | 'artifacts' >`

### ImportContext

- **类型**: `interface`
- **签名**: `interface ImportContext { source; readSource; readSibling; decodeImage; subAssets; importSettings; sourceOverrides? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `readSource` | 是 | `() => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `readSibling` | 是 | `(uri: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `decodeImage` | 是 | `(bytes: Uint8Array, mimeType: 'image/png' \| 'image/jpeg' \| 'image/x-tga' \| 'imag…) => Promise< \| { readonly ok: true; readonly value: { readonly …` |
| `subAssets` | 是 | `readonly ImportSubAsset[]` |
| `importSettings` | 是 | `Readonly<Record<string, unknown>>` |
| `sourceOverrides` | 否 | `SourceOverrideMap` |

### Importer

- **类型**: `interface`
- **签名**: `interface Importer { key; import; capabilities?; finalize? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `import` | 是 | `(ctx: ImportContext) => Promise<any> \| any` |
| `capabilities` | 否 | `ImporterCapabilities` |
| `finalize` | 否 | `( product: ImportProduct<unknown>, options: ImportProductFinalizeOptions, ) => ImportProductFinaliz…` |

### ImporterRegistry

- **类型**: `class`
- **签名**: `class ImporterRegistry { register(), get(), registeredImporters(), contextCapabilities(), shouldPublishCatalog() }`
- **说明**: Injectable `meta.importer` -> {@link Importer} table held by the import runner.

### ImportError

- **类型**: `class`
- **签名**: `class ImportError { internal(), readFailed(), sourceDiagnostic() }`

### importPackArtifactPaths

- **类型**: `function`
- **签名**: `(pack: unknown) => readonly string[] | undefined`

### ImportProductContractError

- **类型**: `interface`
- **签名**: `interface ImportProductContractError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'import-product-invalid'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly field: string }` |

### ImportPublicationArtifact

- **类型**: `interface`
- **签名**: `interface ImportPublicationArtifact { path; mediaType; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `mediaType` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |

### ImportPublicationError

- **类型**: `interface`
- **签名**: `interface ImportPublicationError { code; expected; hint; detail; diagnostic }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `SourcePackageError['code']` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `string` |
| `diagnostic` | 是 | `SourcePackageError` |

### ImportPublicationInput

- **类型**: `interface`
- **签名**: `interface ImportPublicationInput { traceTiming?; root; guid; desiredKey; pack; previousCatalog; nextCatalog; publishedGuids, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `traceTiming` | 否 | `boolean` |
| `root` | 是 | `string` |
| `guid` | 是 | `string` |
| `desiredKey` | 是 | `string` |
| `pack` | 是 | `unknown` |
| `previousCatalog` | 是 | `readonly CatalogEntry[]` |
| `nextCatalog` | 是 | `readonly CatalogEntry[]` |
| `publishedGuids` | 是 | `readonly string[]` |
| `artifacts` | 否 | `readonly ImportPublicationArtifact[]` |

### ImportPublicationResult

- **类型**: `type`
- **签名**: `type ImportPublicationResult = | { readonly ok: true; readonly key: string; readonly head: DdcHead; readonly catalog: readonly CatalogEntry[]; readonly revision: ResourceRevision; } | { readonly ok: …`

### ImportPublicationSnapshot

- **类型**: `interface`
- **签名**: `interface ImportPublicationSnapshot { key; head; catalog; revision; pack; artifacts }`
- **说明**: A validated current projection; restoring it never writes a DDC head.

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `head` | 是 | `DdcHead` |
| `catalog` | 是 | `readonly CatalogEntry[]` |
| `revision` | 是 | `ResourceRevision` |
| `pack` | 是 | `unknown` |
| `artifacts` | 是 | `Readonly<Record<string, DdcArtifact>>` |

### ImportRunnerFs

- **类型**: `interface`
- **签名**: `interface ImportRunnerFs { sourceIdentityFor?; readSource; readSibling?; decodeImage? }`
- **说明**: Filesystem + decode capabilities the runner needs to drive an importer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceIdentityFor` | 否 | `(sourcePath: string) => string` |
| `readSource` | 是 | `(sourcePath: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `readSibling` | 否 | `(sourcePath: string, uri: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `decodeImage` | 否 | `ImportContext['decodeImage']` |

### importSourceKeys

- **类型**: `function`
- **签名**: `(subAssets: RunImportMeta["subAssets"]) => ReadonlyMap<string, string>`

### inspectDecodedCutTopology

- **类型**: `function`
- **签名**: `(indices: Uint32Array, vertexBytes: Uint8Array, vertexStrideBytes: number) => DecodedBoundaryInspection`
- **说明**: Inspects decoded `vertexBytes` + `indices` (as consumed by GPU or `evaluateClusterLodCutCpu`) and returns manifold validity, non-degeneracy, and the uncancelled directed boundary segment multiset.

### LightmapUvError

- **类型**: `type`
- **签名**: `type LightmapUvError = { readonly [K in LightmapUvErrorCode]: LightmapUvErrorOf<K>; }[LightmapUvErrorCode]`

### LightmapUvErrorCode

- **类型**: `type`
- **签名**: `type LightmapUvErrorCode = keyof LightmapUvErrorDetailByCode`

### LightmapUvErrorDetailByCode

- **类型**: `interface`
- **签名**: `interface LightmapUvErrorDetailByCode { 'lightmap-uv-missing'; 'lightmap-uv-out-of-range'; 'lightmap-uv-overlap'; 'lod-lightmap-uv-mismatch' }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `'lightmap-uv-missing'` | 是 | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet }` |
| `'lightmap-uv-out-of-range'` | 是 | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet; readonly vertexIndex: number; readonly …` |
| `'lightmap-uv-overlap'` | 是 | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet; readonly triangles: readonly [number, n…` |
| `'lod-lightmap-uv-mismatch'` | 是 | `{ readonly lodIndex: number; readonly uvSet: LightmapUvSet; readonly triangle: number; }` |

### LightmapUvSet

- **类型**: `type`
- **签名**: `type LightmapUvSet = (typeof UV_ATTRIBUTE_KEYS)[number]`
- **说明**: A mesh UV set that can carry the lightmap parameterization; `uv1` by default.

### LightmapUvStorage

- **类型**: `type`
- **签名**: `type LightmapUvStorage = | { readonly storage: 'shared' } | { readonly storage: 'per-lod'; readonly diagnostic: LightmapUvErrorOf<'lod-lightmap-uv-mismatch'>; }`
- **说明**: Lightmap storage chosen for one baked mesh.

### Lm63ParseError

- **类型**: `interface`
- **签名**: `interface Lm63ParseError { code; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'invalid-ies' \| 'unsupported-tilt' \| 'unsupported-photometric-type'` |
| `reason` | 是 | `string` |

### Lm63TypeC

- **类型**: `interface`
- **签名**: `interface Lm63TypeC { tilt; verticalAnglesDeg; horizontalAnglesDeg; candela }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tilt` | 是 | `'NONE'` |
| `verticalAnglesDeg` | 是 | `readonly number[]` |
| `horizontalAnglesDeg` | 是 | `readonly number[]` |
| `candela` | 是 | `readonly number[]` |

### makeClusterLodRefusal

- **类型**: `function`
- **签名**: `(code: ClusterLodRefusalCode, sourceKey: string, reason: string, detail?: Readonly<Record<string, number | string | boolean>>) => ClusterLodBuildRefusal`

### materialAssetOutputProducer

- **类型**: `const`
- **签名**: `AssetOutputProducer`

### materializePreparedScriptablePack

- **类型**: `function`
- **签名**: `(prepared: Pick<PreparedScriptablePack, "product" | "finalized">, paths: ScriptablePackTransportPaths, sink: ScriptablePackTransportSink, pack?: FinalizedPackageTransport["pack"] | RuntimePackPublica…`
- **说明**: Materialize a dynamic Pack product through the same dev transport seam.

### meshAssetOutputProducer

- **类型**: `const`
- **签名**: `AssetOutputProducer`

### MeshBinEncodeError

- **类型**: `type`
- **签名**: `type MeshBinEncodeError = | MeshBinContractError | { readonly code: 'mesh-bin-payload-invalid'; readonly subject: 'mesh-bin'; readonly sourceKey: string; readonly expected: string; readonly actual: s…`

### MeshDistanceFieldProduct

- **类型**: `interface`
- **签名**: `interface MeshDistanceFieldProduct { payload; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `payload` | 是 | `MeshDistanceFieldDescriptor` |
| `artifacts` | 是 | `Readonly<Record<'distance-field.bin', ImportedArtifactBody>>` |

### MeshLodBounds

- **类型**: `interface`
- **签名**: `interface MeshLodBounds { min; max }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `readonly [number, number, number]` |
| `max` | 是 | `readonly [number, number, number]` |

### MeshLodContractError

- **类型**: `type`
- **签名**: `type MeshLodContractError = | { readonly code: 'mesh-lod-contract-invalid'; readonly reason: string } | { readonly code: 'mesh-lod-topology-change'; readonly reason: string; readonly previousIndices:…`

### MeshLodContractInput

- **类型**: `interface`
- **签名**: `interface MeshLodContractInput { lods; lodHysteresis?; rootMeshGuid?; refs?; generation?; rootBounds?; lodBounds?; rootMaterialSlots?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lods` | 是 | `readonly Readonly<{ meshGuid: string; screenSize: number }>[]` |
| `lodHysteresis` | 否 | `number` |
| `rootMeshGuid` | 否 | `string` |
| `refs` | 否 | `readonly string[]` |
| `generation` | 否 | `number` |
| `rootBounds` | 否 | `MeshLodBounds` |
| `lodBounds` | 否 | `readonly MeshLodBounds[]` |
| `rootMaterialSlots` | 否 | `readonly MeshLodMaterialSlot[]` |
| `lodMaterialSlots` | 否 | `readonly (readonly MeshLodMaterialSlot[])[]` |
| `relations` | 否 | `readonly MeshLodRelation[]` |

### MeshLodMaterialSlot

- **类型**: `interface`
- **签名**: `interface MeshLodMaterialSlot { sourceKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |

### MeshLodMetaEntry

- **类型**: `interface`
- **签名**: `interface MeshLodMetaEntry { sourceKey; meshGuid; screenSize? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |
| `meshGuid` | 是 | `string` |
| `screenSize` | 否 | `number` |

### MeshLodRelation

- **类型**: `interface`
- **签名**: `interface MeshLodRelation { from; to }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `from` | 是 | `string` |
| `to` | 是 | `string` |

### normaliseForPack

- **类型**: `function`
- **签名**: `(value: unknown) => unknown`
- **说明**: Shared digest and Pack projection: supported numeric views become arrays, rather than the indexed objects that JSON.stringify produces for native views.

### NormalizedClusterLodBuilderConfig

- **类型**: `interface`
- **签名**: `interface NormalizedClusterLodBuilderConfig { sourceKey; maxClusterTriangles; minClusterTriangles; maxClusterVertices; minGroupClusters; maxGroupClusters; lockOpenBoundary; lockHardEdges, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |
| `maxClusterTriangles` | 是 | `number` |
| `minClusterTriangles` | 是 | `number` |
| `maxClusterVertices` | 是 | `number` |
| `minGroupClusters` | 是 | `number` |
| `maxGroupClusters` | 是 | `number` |
| `lockOpenBoundary` | 是 | `boolean` |
| `lockHardEdges` | 是 | `boolean` |
| `attributeWeight` | 是 | `number` |
| `allowMultiMaterial` | 是 | `boolean` |

### normalizeSourcePackageError

- **类型**: `function`
- **签名**: `(cause: unknown, context: SourcePackageErrorContext) => SourcePackageError`

### PackBuildCacheSubject

- **类型**: `interface`
- **签名**: `interface PackBuildCacheSubject { definition; discoverySourceClosure? }`
- **说明**: Identity and captured files shared by every Pack producer's existing DDC.

| 成员 | 必填 | 类型 |
|---|---|---|
| `definition` | 是 | `Pick<AnyScriptablePackDefinition, 'packageId'>` |
| `discoverySourceClosure` | 否 | `readonly ScriptablePackSourceClosureEntry[]` |

### packBuildConcurrency

- **类型**: `function`
- **签名**: `(memory: { readonly parallelism: number; readonly freeBytes: number; readonly heapHeadroomBytes: number; }, requested?: string) => number`
- **说明**: Keep host headroom and reserve two GiB per admitted Pack; never exceed four lanes.

### PackBuildProduct

- **类型**: `interface`
- **签名**: `interface PackBuildProduct { product; stagedOutputs; externalEvidence; inputFingerprint; publication? }`
- **说明**: Shared terminal product envelope for every Pack source form.

| 成员 | 必填 | 类型 |
|---|---|---|
| `product` | 是 | `TerminalImportProduct<unknown>` |
| `stagedOutputs` | 是 | `readonly ScriptablePackStagedOutput[]` |
| `externalEvidence` | 是 | `readonly AssetPublicationExternalEvidence[]` |
| `inputFingerprint` | 是 | `string` |
| `publication` | 否 | `AssetPublicationEnvelope` |

### packMeshBin

- **类型**: `function`
- **签名**: `(payload: MeshPayloadIn, sourceKey: string, refs?: readonly string[], storage?: "interleaved" | "static-streams") => Result<Uint8Array, MeshBinEncodeError>`
- **说明**: Encode file-backed mesh bytes with explicit physical stream versioning.

### parseLm63TypeC

- **类型**: `function`
- **签名**: `(source: string) => Result<Lm63TypeC, Lm63ParseError>`

### parseProducerReadiness

- **类型**: `function`
- **签名**: `(value: unknown) => ProducerReadinessResult`

### partitionTrianglesIntoClusters

- **类型**: `function`
- **签名**: `(indices: Uint32Array, posOfVertex: readonly number[], posCoords: readonly number[], minClusterTriangles: number, maxClusterTriangles: number, maxClusterVertices: number) => number[][]`
- **说明**: Partitions a triangle mesh into clusters satisfying `<= maxClusterTriangles` (target `[124, 128]`) and `<= maxClusterVertices` (`256`).

### partitionWeightedGraph

- **类型**: `function`
- **签名**: `(graph: WeightedGraphInput, minPartSize: number, maxPartSize: number) => number[][]`

### planScriptablePackInputs

- **类型**: `function`
- **签名**: `(declarations: ReadonlyMap<string, ScanSourceDeclaration>, instances: ReadonlyMap<string, PackInstanceResolution>, options: { readonly sourceSnapshot: ScriptablePackSourceSnapshot; readonly executors…`

### pluginAssetOutputProducer

- **类型**: `const`
- **签名**: `AssetOutputProducer`

### prepareDirectPackTransport

- **类型**: `function`
- **签名**: `(input: DirectPackTransportInput) => Promise<Result<DirectPackTransport, unknown>>`
- **说明**: Cook one direct v3 Pack through the same producer/finalizer seam as pack.ts.

### PreparedScriptablePack

- **类型**: `interface`
- **签名**: `interface PreparedScriptablePack { product; finalized; revision; publication }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `product` | 是 | `ScriptablePackBuildProduct` |
| `finalized` | 是 | `FinalizedPackageTransport` |
| `revision` | 是 | `ResourceRevision` |
| `publication` | 是 | `AssetPublicationEnvelope` |

### prepareImportedPackPublication

- **类型**: `function`
- **签名**: `(source: ImportProduct<unknown>, policy: PackageFinalizePolicy, identity: (transport: ImportedPackTransport, product: ImportProduct<unknown>) => ImportedPackIdentity, owner?: { readonly finalize: Non…`
- **说明**: Assemble the published Pack and its navigation facts after the host finalizes URLs.

### prepareRuntimePackAnchor

- **类型**: `function`
- **签名**: `(input: RuntimePackContent, resolved: ResolvedPackParameterInheritance) => Result<RuntimePackContent, RuntimePackError>`

### prepareRuntimePackContent

- **类型**: `function`
- **签名**: `(packageId: string, assets: PackOutputMap, options?: { readonly programs?: RuntimePackContent["programs"]; readonly sceneComponents?: readonly ScriptablePackSceneComponentInput[]; readonly dependenci…`
- **说明**: Direct agent-created data uses the ordinary output producers and native Pack source form.

### produceBuildAssets

- **类型**: `function`
- **签名**: `(context: BuildProductionOptions) => Promise<PackIndexEntry[]>`

### ProducerReadiness

- **类型**: `type`
- **签名**: `type ProducerReadiness = 'before-consume' | 'on-demand'`

### ProducerReadinessError

- **类型**: `interface`
- **签名**: `interface ProducerReadinessError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'producer-readiness-invalid'` |
| `expected` | 是 | `"'before-consume' or 'on-demand'"` |
| `hint` | 是 | `'set producerReadiness to before-consume or on-demand'` |
| `detail` | 是 | `{ readonly value: unknown }` |

### ProducerReadinessResult

- **类型**: `type`
- **签名**: `type ProducerReadinessResult = | { readonly ok: true; readonly value: ProducerReadiness } | { readonly ok: false; readonly error: ProducerReadinessError }`

### produceScriptablePackProducts

- **类型**: `function`
- **签名**: `(options: ScriptablePackProductionOptions) => Promise<Result<ReadonlyMap<string, PreparedScriptablePack>, unknown>>`
- **说明**: Build ScriptablePack sources in one generation and hand their terminal products to the ordinary Pack v2 finalizer.

### produceSourcePackage

- **类型**: `function`
- **签名**: `(input: SourcePackageProducerInput) => Promise<SourcePackageProducerResult>`

### projectImportPack

- **类型**: `function`
- **签名**: `(product: Pick<ImportProduct<unknown>, "assets">, meta?: RunImportMeta, payload?: (asset: ImportProduct<unknown>["assets"][number]) => unknown) => DdcPack`
- **说明**: Project validated producer assets to the canonical logical Pack v2 document.

### projectImportProductForBuild

- **类型**: `function`
- **签名**: `(product: Pick<ImportProduct<unknown>, "assets">) => DdcPack`

### projectMaterialPackTransport

- **类型**: `function`
- **签名**: `(pack: unknown) => unknown`
- **说明**: Omit only shader bytes whose verified external transport is already published.

### projectPackBuildCatalog

- **类型**: `function`
- **签名**: `(product: PackBuildProduct, sourcePath: string, packageIdentity: PackageId, packageUrl: string) => PackIndexEntry[]`
- **说明**: Project cooked Pack outputs identically for development and production catalogs.

### projectPreparedPackPublication

- **类型**: `function`
- **签名**: `(prepared: Pick<DirectPackTransport, "product" | "finalized" | "outputs"> | PreparedScriptablePack, sourcePath: string, generation: number) => AssetPublicationEnvelope`

### projectRuntimePackTools

- **类型**: `function`
- **签名**: `(content: RuntimePackContent) => ReadonlyMap<string, ToolCommandContract>`
- **说明**: Derived native tool contracts; the inline source remains the only durable declaration.

### publishImportedCatalogRows

- **类型**: `function`
- **签名**: `(entries: PackIndexEntry[], publication: PublishedImportRows, receiptUrls?: ReadonlyMap<string, string>) => PackIndexEntry[]`

### readFloat16LE

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, offset: number) => number`

### readImportPack

- **类型**: `function`
- **签名**: `(root: string, guid: string, binding: Pick<RuntimeAssetBinding, "scopeId" | "generation">, publication?: { readonly generation: number; readonly receiptKey?: string; }) => Promise<{ readonly pack: un…`
- **说明**: Read the accepted Meta transport for a newly opened runtime scope.

### readImportPublication

- **类型**: `function`
- **签名**: `(input: ImportPublicationInput) => Promise<ImportPublicationSnapshot | undefined>`

### rebindPreparedScriptablePack

- **类型**: `function`
- **签名**: `(source: ScriptablePackInput, prepared: PreparedScriptablePack) => Promise<Result<PreparedScriptablePack, unknown>>`
- **说明**: The worklist exposes authored staged outputs to its readers.

### ReconciledMeshLodMeta

- **类型**: `interface`
- **签名**: `interface ReconciledMeshLodMeta { lods }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lods` | 是 | `readonly (MeshLodMetaEntry & { readonly screenSize: number })[]` |

### reconcileMeshLodMeta

- **类型**: `function`
- **签名**: `(previousInput: unknown, next: readonly MeshLodMetaEntry[]) => Result<ReconciledMeshLodMeta, MeshLodContractError>`
- **说明**: Read retained sidecar LOD facts, ignoring incomplete legacy entries, then preserve them by sourceKey while permitting only suffix changes.

### resampleTypeC

- **类型**: `function`
- **签名**: `(source: Lm63TypeC) => Uint8Array`

### resolvePluginProgram

- **类型**: `function`
- **签名**: `(sourcePath: string, module: PluginModuleReference, projectRoot?: string) => { readonly program: string; readonly module: string; readonly export: string; }`
- **说明**: Source identity is independent of bytes, config, target and machine location.

### restoreImportPublication

- **类型**: `function`
- **签名**: `(candidate: StagedImportPublication) => Promise<void>`

### runImport

- **类型**: `function`
- **签名**: `(meta: RunImportMeta, registry: ImporterRegistry, fs: ImportRunnerFs, cookers?: Pick<NativeCookerRegistry, "get" | "runDraft">) => Promise<RunImportResult>`
- **说明**: Run the importer for one parsed meta sidecar and produce its DDC.

### RunImportMeta

- **类型**: `interface`
- **签名**: `interface RunImportMeta { importer; source; sourceRevision?; packageId?; provenance?; revision?; diagnostics?; importSettings?, … (+2) }`
- **说明**: Minimal parsed-meta shape the runner reads (a superset of the sidecar).

| 成员 | 必填 | 类型 |
|---|---|---|
| `importer` | 是 | `string` |
| `source` | 是 | `string` |
| `sourceRevision` | 否 | `string` |
| `packageId` | 否 | `string` |
| `provenance` | 否 | `ProviderProvenance` |
| `revision` | 否 | `ResourceRevision` |
| `diagnostics` | 否 | `readonly CatalogDiagnostic[]` |
| `importSettings` | 否 | `Readonly<Record<string, unknown>>` |
| `sourceOverrides` | 否 | `SourceOverrideMap` |
| `subAssets` | 是 | `ReadonlyArray< ImportSubAsset & { readonly relations?: readonly AssetRelation[]; } >` |

### RunImportOk

- **类型**: `type`
- **签名**: `type RunImportOk = | { readonly skipped: 'shader' } | { readonly product: TerminalImportProduct; readonly cookProducts: readonly CookProduct[] }`
- **说明**: Terminal producer data for explicit Pack projection, or a reserved shader declaration.

### RunImportResult

- **类型**: `type`
- **签名**: `type RunImportResult = | { readonly ok: true; readonly value: RunImportOk } | { readonly ok: false; readonly error: ImportErrorType }`
- **说明**: Result envelope returned by {@link runImport} (mirrors the engine `Result<T,E>` shape).

### runSourcePackageImport

- **类型**: `function`
- **签名**: `(input: SourcePackageProducerInput) => Promise<SourcePackageImportResult>`
- **说明**: Share product admission; only consumers needing publication receipts reconstruct cached CookProducts.

### RuntimePackCacheEntry

- **类型**: `interface`
- **签名**: `interface RuntimePackCacheEntry { inputFingerprint; digest; content }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inputFingerprint` | 是 | `string` |
| `digest` | 是 | `string` |
| `content` | 是 | `RuntimePackContent` |

### RuntimePackCacheStore

- **类型**: `interface`
- **签名**: `interface RuntimePackCacheStore { read; write }`
- **说明**: Complete records are replaceable, disposable data owned by the platform adapter.

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `(key: string, signal: AbortSignal) => Promise<Uint8Array \| undefined>` |
| `write` | 是 | `(key: string, bytes: Uint8Array<ArrayBuffer>, signal: AbortSignal) => Promise<void>` |

### RuntimePackContent

- **类型**: `interface`
- **签名**: `interface RuntimePackContent { source; programs?; blobs?; dependencies? }`
- **说明**: Durable author content.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `DirectPackJson \| RuntimeScriptablePackSource` |
| `programs` | 否 | `Readonly<Record<string, RuntimePackProgram>>` |
| `blobs` | 否 | `Readonly<Record<string, PackBlob>>` |
| `dependencies` | 否 | `Readonly<Record<string, string>>` |

### RuntimePackError

- **类型**: `interface`
- **签名**: `interface RuntimePackError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'runtime-pack-invalid' \| 'runtime-pack-conflict' \| 'runtime-pack-dependency-unavailable' \| 'runti…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly packageId: string; readonly cause: unknown }` |

### RuntimePackExecution

- **类型**: `interface`
- **签名**: `interface RuntimePackExecution { instance; request; status; lastKnownGood?; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instance` | 是 | `PackInstanceJson` |
| `request` | 是 | `number` |
| `status` | 是 | `'pending' \| 'current' \| 'failed' \| 'cancelled' \| 'withdrawn'` |
| `lastKnownGood` | 否 | `{ readonly values: PackInstanceJson['values']; readonly generation: number; }` |
| `error` | 否 | `RuntimePackError` |

### RuntimePackPinnedAsset

- **类型**: `interface`
- **签名**: `interface RuntimePackPinnedAsset { asset; digest; generation; row; recipe? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `Asset \| (() => Promise<Asset>)` |
| `digest` | 是 | `string` |
| `generation` | 是 | `number` |
| `row` | 是 | `CatalogEntry` |
| `recipe` | 否 | `RuntimePackRecipe` |

### RuntimePackProducer

- **类型**: `class`
- **签名**: `class RuntimePackProducer { rows(), catalogRow(), inspect(), programEntries(), snapshot(), packageUrlFor(), programConflict(), failExecution() }`
- **说明**: Producer state only.

### RuntimePackProducerOptions

- **类型**: `interface`
- **签名**: `interface RuntimePackProducerOptions { target?; scopeId; baseUrl?; imports?; programHost?; tasks?; assetSource?; validate, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 否 | `PluginBuildTarget` |
| `scopeId` | 是 | `string` |
| `baseUrl` | 否 | `string` |
| `imports` | 否 | `Readonly<Record<string, PackProgramImport>>` |
| `programHost` | 否 | `PackProgramHost` |
| `tasks` | 否 | `TaskExecutor` |
| `assetSource` | 否 | `{ exportSource?( versions: ReadonlyMap<string, string>, signal?: AbortSignal, ): Promise<RuntimePac…` |
| `validate` | 是 | `( publication: RuntimePackPublicationState, fetcher: PackageFetcher, dependencies: ReadonlyMap< str…` |
| `isPreparationCurrent` | 否 | `(publication: RuntimePackPublicationState) => boolean` |
| `onCommit` | 否 | `(publication: RuntimePackPublicationState) => void` |
| `cache` | 否 | `Map<string, RuntimePackCacheEntry> \| RuntimePackCacheStore` |

### RuntimePackProgram

- **类型**: `interface`
- **签名**: `interface RuntimePackProgram { artifact; source? }`
- **说明**: The verified artifact is the execution authority; JS originals need no duplicate copy.

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifact` | 是 | `PackProgram` |
| `source` | 否 | `PackProgramSource` |

### RuntimePackPublicationReceipt

- **类型**: `interface`
- **签名**: `interface RuntimePackPublicationReceipt { packageId?; status; publication?; rows }`
- **说明**: Operation result is publication evidence; source bytes are exported explicitly.

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 否 | `string` |
| `status` | 是 | `RuntimePackPublicationState['status']` |
| `publication` | 否 | `AssetPublicationEnvelope` |
| `rows` | 是 | `readonly CatalogEntry[]` |

### RuntimePackPublicationState

- **类型**: `interface`
- **签名**: `interface RuntimePackPublicationState { packageId?; status; content; publication?; rows }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 否 | `string` |
| `status` | 是 | `'admitted' \| 'withdrawn'` |
| `content` | 是 | `RuntimePackContent \| FixedPackPublication` |
| `publication` | 否 | `RuntimePackPublication` |
| `rows` | 是 | `readonly CatalogEntry[]` |

### RuntimePackRecipe

- **类型**: `type`
- **签名**: `type RuntimePackRecipe = ( | { readonly content: RuntimePackContent; readonly instance?: PackInstanceJson } | { readonly fixed: FixedPackPublication } ) & { readonly dependencies: ReadonlyMap<string,…`
- **说明**: The immutable production inputs retained by a pinned dependency, never a runtime registry.

### RuntimePackSnapshot

- **类型**: `interface`
- **签名**: `interface RuntimePackSnapshot { schemaVersion; binary?; packs; instances; recipeRoots?; closure? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'runtime-pack-source/2' \| 'runtime-pack-source/3'` |
| `binary` | 否 | `PackBinary` |
| `packs` | 是 | `readonly RuntimePackContent[]` |
| `instances` | 是 | `readonly PackInstanceJson[]` |
| `recipeRoots` | 否 | `readonly string[]` |
| `closure` | 否 | `{ readonly contents: Readonly<Record<string, RuntimePackContent>>; readonly recipes: Readonly<Recor…` |

### runtimePackTaskKinds

- **类型**: `const`
- **签名**: `{ "runtime-pack.build": { load: () => TaskModule<RuntimePackBuildInput, RuntimePackContent, unknown>; workerOnly: boolean; maxInFlight: number; }; }`

### RuntimeScriptablePackSource

- **类型**: `interface`
- **签名**: `interface RuntimeScriptablePackSource { program; sceneComponents? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `program` | 是 | `string` |
| `sceneComponents` | 否 | `readonly ScriptablePackSceneComponentInput[]` |

### ScriptablePackAssetSnapshot

- **类型**: `interface`
- **签名**: `interface ScriptablePackAssetSnapshot { asset; generation; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `PackOutput` |
| `generation` | 是 | `number` |
| `digest` | 是 | `string` |

### ScriptablePackAssetSnapshotSource

- **类型**: `interface`
- **签名**: `interface ScriptablePackAssetSnapshotSource { readByGuid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `readByGuid` | 是 | `(guid: AssetGuidType) => Promise<Result<ScriptablePackAssetSnapshot, ScriptablePackR…` |

### ScriptablePackBuildOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackBuildOptions { cookers? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cookers` | 否 | `readonly NativeCooker[]` |

### ScriptablePackBuildProduct

- **类型**: `interface`
- **签名**: `interface ScriptablePackBuildProduct { publication? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `publication` | 否 | `AssetPublicationEnvelope` |

### ScriptablePackBuildProductCache

- **类型**: `interface`
- **签名**: `interface ScriptablePackBuildProductCache { dependencies?; read; write }`
- **说明**: Optional producer cache; the worklist still owns current-generation reference validation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `dependencies` | 否 | `(subject: PackBuildCacheSubject) => Promise< \| { readonly outputs: readonly string[]; readonly …` |
| `read` | 是 | `(subject: PackBuildCacheSubject, resolve?: ScriptablePackDependencyResolver) => Promise<ScriptablePackBuildProduct \| undefined>` |
| `write` | 是 | `(subject: PackBuildCacheSubject, product: ScriptablePackBuildProduct) => Promise<void>` |

### ScriptablePackBuildResult

- **类型**: `type`
- **签名**: `type ScriptablePackBuildResult = Result< ScriptablePackBuildProduct, ScriptablePackBuildFailure >`

### ScriptablePackBuildWorkItem

- **类型**: `interface`
- **签名**: `interface ScriptablePackBuildWorkItem { definition; sourcePath; subjectPackageId?; values?; inheritedValues?; sourceClosure?; publicationGeneration? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `definition` | 是 | `AnyScriptablePackDefinition` |
| `sourcePath` | 是 | `string` |
| `subjectPackageId` | 否 | `PackageId` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `inheritedValues` | 否 | `Readonly<Record<string, PackParameterValue>>` |
| `sourceClosure` | 否 | `readonly ScriptablePackSourceClosureEntry[]` |
| `publicationGeneration` | 否 | `number` |

### ScriptablePackBuildWorklistOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackBuildWorklistOptions { cookers? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `cookers` | 否 | `readonly NativeCooker[]` |

### ScriptablePackBuildWorklistProduct

- **类型**: `interface`
- **签名**: `interface ScriptablePackBuildWorklistProduct { products; buildProducts; stagedOutputs; iterations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `products` | 是 | `readonly TerminalImportProduct<unknown>[]` |
| `buildProducts` | 是 | `readonly ScriptablePackBuildProduct[]` |
| `stagedOutputs` | 是 | `readonly ScriptablePackStagedOutput[]` |
| `iterations` | 是 | `number` |

### ScriptablePackDomainError

- **类型**: `interface`
- **签名**: `interface ScriptablePackDomainError { code; expected; hint; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `unknown` |

### ScriptablePackExternalImportOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackExternalImportOptions { importerRegistry; fsForImport }`
- **说明**: Build-time capabilities required to expose ordinary Meta products to a Pack.

| 成员 | 必填 | 类型 |
|---|---|---|
| `importerRegistry` | 是 | `ImporterRegistry` |
| `fsForImport` | 是 | `ImportRunnerFs` |

### scriptablePackFingerprint

- **类型**: `function`
- **签名**: `(value: unknown) => string`

### ScriptablePackInput

- **类型**: `interface`
- **签名**: `interface ScriptablePackInput { sourcePath; displaySourcePath; definition; sourceClosure; publicationGeneration; policy; transportIdentity?; subjectPackageId?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `displaySourcePath` | 是 | `string` |
| `definition` | 是 | `AnyScriptablePackDefinition` |
| `sourceClosure` | 是 | `readonly ScriptablePackSourceClosureEntry[]` |
| `publicationGeneration` | 是 | `number` |
| `policy` | 是 | `\| PackageFinalizePolicy \| ((product: ScriptablePackBuildProduct) => PackageFinalizePolicy)` |
| `transportIdentity` | 否 | `string` |
| `subjectPackageId` | 否 | `PackageIdType` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `inheritedValues` | 否 | `Readonly< Record<string, PackParameterValue> >` |

### ScriptablePackProductionOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackProductionOptions { sources; buildCacheRoot?; cacheIdentityRoot?; buildCacheSeedRoot?; declaredExternalOutputs?; assetSource?; cookers?; availableGuids?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sources` | 是 | `readonly ScriptablePackInput[]` |
| `buildCacheRoot` | 否 | `string` |
| `cacheIdentityRoot` | 否 | `string` |
| `buildCacheSeedRoot` | 否 | `string` |
| `declaredExternalOutputs` | 否 | `readonly ScriptablePackStagedOutput[]` |
| `assetSource` | 否 | `ScriptablePackAssetSnapshotSource` |
| `cookers` | 否 | `readonly NativeCooker[]` |
| `availableGuids` | 否 | `ReadonlySet<string>` |
| `availableKinds` | 否 | `ReadonlyMap<string, string>` |
| `incomingRefs` | 否 | `ReadonlyMap<string, readonly string[]>` |
| `maxPasses` | 否 | `number` |
| `maxConcurrency` | 否 | `number` |
| `onProgress` | 否 | `ScriptablePackBuildWorklistOptions['onProgress']` |

### ScriptablePackSnapshotError

- **类型**: `type`
- **签名**: `type ScriptablePackSnapshotError = | AssetError | ImportError | PackAuthoringError | ScriptablePackDomainError`

### ScriptablePackSourceClosureEntry

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **说明**: Source closure evidence used to fence one isolated build generation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `digest` | 是 | `string` |

### ScriptablePackStagedOutput

- **类型**: `interface`
- **签名**: `interface ScriptablePackStagedOutput { guid; sourceKey; asset; digest? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `AssetGuidType` |
| `sourceKey` | 是 | `string` |
| `asset` | 是 | `PackOutput` |
| `digest` | 否 | `string` |

### ScriptablePackStagedOwner

- **类型**: `interface`
- **签名**: `interface ScriptablePackStagedOwner { id; guids; build }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `guids` | 是 | `readonly AssetGuidType[]` |
| `build` | 是 | `(source: ScriptablePackAssetSnapshotSource) => Promise<Result<readonly ScriptablePackStagedOutput[], Scrip…` |

### ScriptablePackStagedSnapshotOptions

- **类型**: `interface`
- **签名**: `interface ScriptablePackStagedSnapshotOptions { generation; owners; declaredExternalOutputs?; missingOwner? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `owners` | 是 | `readonly ScriptablePackStagedOwner[]` |
| `declaredExternalOutputs` | 否 | `readonly ScriptablePackStagedOutput[]` |
| `missingOwner` | 否 | `(guid: string) => AssetError` |

### ScriptablePackTransportPaths

- **类型**: `interface`
- **签名**: `interface ScriptablePackTransportPaths { packagePath; artifactPath; receiptPath }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packagePath` | 是 | `string` |
| `artifactPath` | 是 | `(path: string) => string` |
| `receiptPath` | 是 | `(guid: string) => string` |

### ScriptablePackTransportSink

- **类型**: `interface`
- **签名**: `interface ScriptablePackTransportSink { writePackage; writeArtifact; writeReceipt }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `writePackage` | 是 | `(path: string, body: string) => void \| Promise<void>` |
| `writeArtifact` | 是 | `(path: string, bytes: Uint8Array, mimeType: string) => void \| Promise<void>` |
| `writeReceipt` | 是 | `(path: string, body: string) => void \| Promise<void>` |

### SHADER_RESERVED_IMPORTER_KEY

- **类型**: `const`
- **签名**: `"shader"`
- **说明**: Reserved `meta.importer` key consumed by vite-plugin-shader, not the import runner.

### simplifyGroupMesh

- **类型**: `function`
- **签名**: `(input: GroupSimplificationInput) => GroupSimplificationOutput`

### sourceDeclarationForCatalogPath

- **类型**: `function`
- **签名**: `(sourcePath: string, declarations: ReadonlyMap<string, ScanSourceDeclaration>, sourceIdentityFor?: (sourcePath: string) => string, cwd?: any) => CatalogSourceDeclaration | undefined`
- **说明**: Resolve a Catalog row's logical source locator back to its physical scanner declaration.

### sourcePackageAssetsByGuid

- **类型**: `function`
- **签名**: `(source: SourcePackageProduct) => ReadonlyMap<string, ImportedAsset<unknown>>`

### SourcePackageBuildDdc

- **类型**: `interface`
- **签名**: `interface SourcePackageBuildDdc { products; producerIdentity; identityRoot; isCurrent? }`
- **说明**: Meta uses the ordinary Pack product DDC, with the host's sealed producer identity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `products` | 是 | `ScriptablePackBuildProductCache` |
| `producerIdentity` | 是 | `string` |
| `identityRoot` | 是 | `string` |
| `isCurrent` | 否 | `() => Promise<boolean>` |

### SourcePackageClosureDetail

- **类型**: `interface`
- **签名**: `interface SourcePackageClosureDetail { stage; declaredGuids; producedGuids; missingGuids; unexpectedGuids; duplicateGuids }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `'closure'` |
| `declaredGuids` | 是 | `readonly string[]` |
| `producedGuids` | 是 | `readonly string[]` |
| `missingGuids` | 是 | `readonly string[]` |
| `unexpectedGuids` | 是 | `readonly string[]` |
| `duplicateGuids` | 是 | `readonly string[]` |

### SourcePackageClosureError

- **类型**: `interface`
- **签名**: `interface SourcePackageClosureError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'source-package-guid-closure-mismatch'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `SourcePackageClosureDetail` |

### sourcePackageError

- **类型**: `function`
- **签名**: `(code: SourcePackageErrorCode, context: SourcePackageErrorContext, detail: Omit<SourcePackageErrorDetail, keyof SourcePackageErrorContext>) => SourcePackageError`

### SourcePackageError

- **类型**: `interface`
- **签名**: `interface SourcePackageError {  }`

### SourcePackageErrorCode

- **类型**: `type`
- **签名**: `type SourcePackageErrorCode = keyof typeof SOURCE_PACKAGE_ERROR_POLICY`

### SourcePackageErrorContext

- **类型**: `interface`
- **签名**: `interface SourcePackageErrorContext { sourceMeta; anchorGuid; affectedGuids; producer; importer }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceMeta` | 是 | `string` |
| `anchorGuid` | 是 | `string` |
| `affectedGuids` | 是 | `readonly string[]` |
| `producer` | 是 | `string` |
| `importer` | 是 | `string` |

### SourcePackageErrorDetail

- **类型**: `interface`
- **签名**: `interface SourcePackageErrorDetail { stage; reason?; missing?; unexpected?; registeredImporters?; ddcError?; ddcCommitResult? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `SourcePackageErrorStage` |
| `reason` | 否 | `string` |
| `missing` | 否 | `readonly string[]` |
| `unexpected` | 否 | `readonly string[]` |
| `registeredImporters` | 否 | `readonly string[]` |
| `ddcError` | 否 | `DdcBrowserError` |
| `ddcCommitResult` | 否 | `Exclude<DdcCommitResult['result'], 'current'>` |

### SourcePackageErrorStage

- **类型**: `type`
- **签名**: `type SourcePackageErrorStage = | 'meta' | 'importer' | 'conversion' | 'closure' | 'ddc' | 'route-integrity'`

### SourcePackageProducerInput

- **类型**: `interface`
- **签名**: `interface SourcePackageProducerInput { meta; registry; fs; cookers?; ddc? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meta` | 是 | `RunImportMeta` |
| `registry` | 是 | `ImporterRegistry` |
| `fs` | 是 | `ImportRunnerFs` |
| `cookers` | 否 | `readonly NativeCooker[]` |
| `ddc` | 否 | `SourcePackageBuildDdc` |

### SourcePackageProducerResult

- **类型**: `type`
- **签名**: `type SourcePackageProducerResult = | { readonly ok: true; readonly value: SourcePackageProduct } | { readonly ok: false; readonly error: SourcePackageClosureError | ImportError }`

### SourcePackageProduct

- **类型**: `interface`
- **签名**: `interface SourcePackageProduct { anchorGuid; declaredGuids; product }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `anchorGuid` | 是 | `string` |
| `declaredGuids` | 是 | `readonly string[]` |
| `product` | 是 | `ImportProduct<unknown>` |

### SPATIAL_LOCALITY_WEAK_WEIGHT

- **类型**: `const`
- **签名**: `1`

### SplitByMaterialBaselineComparison

- **类型**: `interface`
- **签名**: `interface SplitByMaterialBaselineComparison { wholeVertexCount; splitTotalVertexCount; duplicatedSeamVertices; wholeSubmeshDrawsPerInstance; splitIndependentAssetsCount; splitIndependentSimplificationSeamCracks; unifiedClusterLodCoarsestSeamCracks; unifiedClusterLodMidCutSeamCracks }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wholeVertexCount` | 是 | `number` |
| `splitTotalVertexCount` | 是 | `number` |
| `duplicatedSeamVertices` | 是 | `number` |
| `wholeSubmeshDrawsPerInstance` | 是 | `number` |
| `splitIndependentAssetsCount` | 是 | `number` |
| `splitIndependentSimplificationSeamCracks` | 是 | `number` |
| `unifiedClusterLodCoarsestSeamCracks` | 是 | `number` |
| `unifiedClusterLodMidCutSeamCracks` | 是 | `number` |

### splitMultiMaterialMeshBySubmesh

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => readonly MeshAsset[]`
- **说明**: Splits a multi-submesh `MeshAsset` into `S` standalone single-submesh `MeshAsset`s (each compacting only its referenced vertices), used solely as a falsifiable cost/seam comparator.

### StagedImportPublication

- **类型**: `interface`
- **签名**: `interface StagedImportPublication { input; ddc; key; head; catalog; revision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `input` | 是 | `ImportPublicationInput` |
| `ddc` | 是 | `StagedSourcePackageDdc` |
| `key` | 是 | `string` |
| `head` | 是 | `DdcHead` |
| `catalog` | 是 | `readonly CatalogEntry[]` |
| `revision` | 是 | `ResourceRevision` |

### StagedImportPublicationResult

- **类型**: `type`
- **签名**: `type StagedImportPublicationResult = | { readonly ok: true; readonly candidate: StagedImportPublication } | { readonly ok: false; readonly error: ImportPublicationError; readonly head: DdcHead }`

### stageImportPublication

- **类型**: `function`
- **签名**: `(input: ImportPublicationInput) => Promise<StagedImportPublicationResult>`

### stageRuntimePackOutput

- **类型**: `function`
- **签名**: `(asset: Pick<DirectPackJson["assets"][string], "kind" | "payload" | "refs"> & { readonly guid: string; readonly artifacts?: Readonly<Record<string, ImportedArtifactBody>>; }, blobs: Record<string, Pa…`
- **说明**: Assemble an already produced output using the caller's byte ownership and hash policy.

### TerminalImportProduct

- **类型**: `interface`
- **签名**: `interface TerminalImportProduct { refs; artifacts; receipts; diagnostics; sourceRevision; sourceKey? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `refs` | 是 | `readonly AssetRef[]` |
| `artifacts` | 是 | `Readonly<Record<string, ImportedArtifactBody>>` |
| `receipts` | 是 | `readonly CookReceipt[]` |
| `diagnostics` | 是 | `readonly unknown[]` |
| `sourceRevision` | 是 | `string` |
| `sourceKey` | 否 | `string` |

### textureAssetOutputProducer

- **类型**: `const`
- **签名**: `AssetOutputProducer`

### TRIANGLE_SHARED_EDGE_WEIGHT

- **类型**: `const`
- **签名**: `260`

### TwoToneGabledHouseOptions

- **类型**: `interface`
- **签名**: `interface TwoToneGabledHouseOptions { gridSegments?; halfWidth?; halfLength?; eaveHeight?; ridgeHeight?; plinthFlare?; materialSlots?; slotNames? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gridSegments` | 否 | `number` |
| `halfWidth` | 否 | `number` |
| `halfLength` | 否 | `number` |
| `eaveHeight` | 否 | `number` |
| `ridgeHeight` | 否 | `number` |
| `plinthFlare` | 否 | `number` |
| `materialSlots` | 否 | `readonly [number, number]` |
| `slotNames` | 否 | `readonly [string, string]` |

### validateIesProfilePayload

- **类型**: `function`
- **签名**: `(value: unknown) => Result<IesProfileAsset, Error>`

### validateLightmapUvs

- **类型**: `function`
- **签名**: `(levels: readonly [MeshAsset, ...MeshAsset[]], uvSet?: LightmapUvSet) => Result<LightmapUvStorage, LightmapUvError>`
- **说明**: Validate the lightmap UV set of a baked mesh across its LOD chain, LOD0 first.

### validateMeshLodContract

- **类型**: `function`
- **签名**: `(input: MeshLodContractInput) => Result<Readonly<{ lods: readonly Readonly<{ meshGuid: string; screenSize: number; }>[]; }>, MeshLodContractError>`

### verifyDecodedGroupReplacement

- **类型**: `function`
- **签名**: `(params: { readonly childIndices: Uint32Array; readonly childMaterials?: Uint16Array; readonly childClusterCount: number; readonly parentClusters: readonly Uint32Array[]; readonly parentClusterMateri…`

### VertexPoolSnapshot

- **类型**: `interface`
- **签名**: `interface VertexPoolSnapshot { vertexStrideBytes; attributeMask; baseVertexCount; totalVertexCount; vertexBytes; positions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexStrideBytes` | 是 | `number` |
| `attributeMask` | 是 | `number` |
| `baseVertexCount` | 是 | `number` |
| `totalVertexCount` | 是 | `number` |
| `vertexBytes` | 是 | `Uint8Array` |
| `positions` | 是 | `Float32Array` |

### WeightedGraphEdge

- **类型**: `interface`
- **签名**: `interface WeightedGraphEdge { u; v; weight }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `u` | 是 | `number` |
| `v` | 是 | `number` |
| `weight` | 是 | `number` |

### WeightedGraphInput

- **类型**: `interface`
- **签名**: `interface WeightedGraphInput { nodeCount; centroids; edges }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodeCount` | 是 | `number` |
| `centroids` | 是 | `Float64Array` |
| `edges` | 是 | `readonly WeightedGraphEdge[]` |
