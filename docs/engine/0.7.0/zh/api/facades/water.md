# @forgeax/engine/water

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 349 个导出

```ts
import { ... } from '@forgeax/engine/water';
```

## 导出符号

### activeWaterFoamMaterialInput

- **类型**: `function`
- **签名**: `(input: WaterFoamMaterialInput) => WaterFoamMaterialInput`
- **说明**: Disabling one producer only retires its binding.

### applyWaterBrushTerrainReadback

- **类型**: `function`
- **签名**: `(base: TerrainSource, manifest: WaterBrushTerrainManifest, readback: WaterBrushTerrainReadback) => Result<TerrainSource, WaterError>`
- **说明**: Resample GPU height/weight readback at TerrainSource vertex positions using the manifest's pixel-center map.

### buildRiverPhysicsCandidateInput

- **类型**: `function`
- **签名**: `(input: { entity: number; sourceKey: string; revision: number; segments: readonly RiverSegmentGeometry[]; }) => Result<DerivedPhysicsCandidateInput, AssetError>`

### buildWaterBodyGeometry

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, options?: WaterBodyGeometryOptions) => Result<WaterBodyGeometry, AssetError>`

### buildWaterBrushTerrainManifest

- **类型**: `function`
- **签名**: `(recipe: WaterBrushRecipeAsset, inputs: WaterBrushManifestInputs) => Result<WaterBrushTerrainManifest, WaterError>`
- **说明**: Build deterministic, RHI-independent cache/layout inputs for the Render executor.

### buildWaterMaterialFamily

- **类型**: `function`
- **签名**: `(packageId: PackageId, prefix?: string, values?: Readonly<Record<string, MaterialValue>>) => WaterMaterialFamily`
- **说明**: Ordinary root/child assets with consumer-authored Pack texture references.

### buildWaterMeshView

- **类型**: `function`
- **签名**: `(input: WaterMeshBuildInput, view: WaterMeshViewInput) => Result<WaterMeshViewReceipt, AssetError>`

### buildWaterPackOutputs

- **类型**: `function`
- **签名**: `(sources: Readonly<Record<string, unknown>>, options?: WaterPackCookOptions) => Promise<Result<PackOutputMap, WaterError>>`
- **说明**: Cook Water assets and their GUID-linked geometry outputs in one Pack build map.

### buildWaterPhysicsCandidateInput

- **类型**: `function`
- **签名**: `(input: WaterPhysicsCandidateInput) => Result<DerivedPhysicsCandidateInput & { readonly inputDigest: string; }, AssetError>`
- **说明**: Build a single Physics-owned candidate, with exclusions applied as exact convex half-space differences.

### buildWaterWaveUploadBody

- **类型**: `function`
- **签名**: `(snapshot: WaterBodySnapshot, context: WaterWaveUploadSnapshotContext) => Result<WaterWaveUploadBody, WaterError>`

### buildWaterWaveUploadPlan

- **类型**: `function`
- **签名**: `(bodies: readonly WaterWaveUploadBody[]) => Result<WaterWaveUploadPlan, WaterError>`

### composeWaterQueryResidual

- **类型**: `function`
- **签名**: `(result: WaterQueryResult, input: WaterQueryInput, source: WaterResidualQuerySource | undefined) => Result<WaterQueryResult, WaterError>`
- **说明**: Matches shallowSampleCells and shallowComposeNormal, including the original four-cell edge.

### computeWaterPontoonCoefficients

- **类型**: `function`
- **签名**: `(pontoons: readonly WaterPontoon[], comM: Vec3, centerOnCOM?: boolean) => Result<WaterPontoonCoefficients, WaterBuoyancyError>`

### CookedGerstnerWave

- **类型**: `type`
- **签名**: `type CookedGerstnerWave = Readonly<{ directionXZ: Vec2; amplitudeM: number; wavelengthM: number; steepness: number; kPerM: number; omegaPerSec: number; gpuQ: number; cpuQM: number; maxHeightM: number…`

### CookedGerstnerWaveSet

- **类型**: `type`
- **签名**: `type CookedGerstnerWaveSet = Readonly<{ inputDigest: string; waves: readonly CookedGerstnerWave[]; depthMaskM: number; maxWaveHeightM: number; timeSource: WaterWaveSetAsset['timeSource']; }>`

### cookGerstnerWaveSet

- **类型**: `function`
- **签名**: `(asset: WaterWaveSetAsset) => Result<CookedGerstnerWaveSet, WaterError>`

### cookWaterAsset

- **类型**: `function`
- **签名**: `(source: unknown, options?: { readonly waveGenerators?: WaterWaveGeneratorRegistry; readonly generateWaves?: WaterWaveGenerator; }) => Result<CookedWaterAsset, WaterError>`

### cookWaterBodySource

- **类型**: `function`
- **签名**: `(source: WaterBodySourceAsset) => Result<WaterBodyAsset, WaterError>`

### cookWaterBrushRecipeSource

- **类型**: `function`
- **签名**: `(source: WaterBrushRecipeSource) => Result<WaterBrushRecipeAsset, WaterError>`

### cookWaterSimulationRecipeSource

- **类型**: `function`
- **签名**: `(source: WaterSimulationRecipeSource) => Result<WaterSimulationRecipeAsset, WaterError>`

### cookWaterWaveSetSource

- **类型**: `function`
- **签名**: `(source: WaterWaveSetSource, generators?: WaterWaveGeneratorRegistry | WaterWaveGenerator) => Result<WaterWaveSetAsset, WaterError>`

### cookWaterZoneSource

- **类型**: `function`
- **签名**: `(source: WaterZoneSourceAsset) => Result<WaterZoneAsset, WaterError>`

### createWaterCapabilityReport

- **类型**: `function`
- **签名**: `(input: WaterCapabilityRequest) => WaterCapabilityReport`
- **说明**: No backend-name inference, cross-configuration evidence reuse, or implicit mechanism fallback.

### createWaterInfoContext

- **类型**: `function`
- **签名**: `(input: WaterInfoContextInput, reservation: WaterInfoSliceReservation) => WaterInfoContext | undefined`

### createWaterSplineDistanceSampler

- **类型**: `function`
- **签名**: `(spline: WaterBodyAsset["spline"], bodyWorldMatrixM?: readonly number[]) => Readonly<{ lengthM: number; sampleAtDistanceM(distanceM: number): WaterSplinePoint; }>`
- **说明**: Spline distance table: ten linear entries over the five-point segment integral.

### createWaterZoneViewWindow

- **类型**: `function`
- **签名**: `(zone: WaterZoneSnapshot, viewId: string, positionM: ArrayLike<number>, sourceGeneration: number, previous?: WaterZoneViewWindow) => WaterZoneViewWindow`
- **说明**: The dynamic diameter controls horizontal hysteresis; truncate tile ratios before power-of-two rounding.

### decodeWaterInfoGroundHeight

- **类型**: `function`
- **签名**: `(sample: readonly [number, number, number, number], context: Pick<WaterInfoContext, "groundYMinM" | "waterYMaxM">) => number`

### decodeWaterInfoHeight

- **类型**: `function`
- **签名**: `(sample: readonly [number, number, number, number], context: Pick<WaterInfoContext, "waterYMinM" | "waterYMaxM" | "groundYMinM">) => number`

### decodeWaterInfoVelocity

- **类型**: `function`
- **签名**: `(sample: readonly [number, number, number, number], maxVelocityMPerSec: number) => Vec2`

### decodeWaterRiverBake

- **类型**: `function`
- **签名**: `(recipe: BakedRecipe, loadedTextures: WaterRiverBakeLoadedTextures) => Result<WaterBakedQueryGrid, { readonly code: "water-river-bake-invalid"; readonly expected: string; readonly hint: string; }>`
- **说明**: Cold reload uses the exact same admitted recipe/texture bytes as first publication.

### decodeWaterSolverOutput

- **类型**: `function`
- **签名**: `(output: PhysicsSolverOutput) => Result<WaterBuoyancyStep, WaterBuoyancyFailure>`

### deleteWaterSplinePoint

- **类型**: `function`
- **签名**: `(points: readonly WaterSplinePoint[], index: number, closed?: boolean) => Result<readonly WaterSplinePoint[], AssetError>`

### duplicateWaterSplinePoint

- **类型**: `function`
- **签名**: `(points: readonly WaterSplinePoint[], index: number) => Result<readonly WaterSplinePoint[], AssetError>`

### duplicateWaterSplinePointInSpline

- **类型**: `function`
- **签名**: `(spline: WaterBodyAsset["spline"], index: number) => Result<readonly WaterSplinePoint[], AssetError>`
- **说明**: Duplicate a point while retaining the spline's interpolation contract.

### encodeWaterSolverSnapshot

- **类型**: `function`
- **签名**: `(snapshot: WaterBuoyancySolverSnapshot) => Readonly<{ payload: Uint8Array; snapshotHash: string; }>`

### estimateWaterResourceBudget

- **类型**: `function`
- **签名**: `(resources: readonly WaterBudgetResource[]) => Result<Readonly<{ unit: "logical-descriptor-bytes"; physicalVram: "unmeasured"; gpuMilliseconds: "unmeasured"; activeBytes: number; candidateBytes: numb…`
- **说明**: Logical descriptor bytes, including concurrent generations.

### evaluateGerstnerWavesCpuFull

- **类型**: `function`
- **签名**: `(input: Parameters<typeof evaluateGerstnerWavesGpuForward>[0]) => GerstnerEvaluation`

### evaluateGerstnerWavesCpuSimple

- **类型**: `function`
- **签名**: `(input: Parameters<typeof evaluateGerstnerWavesGpuForward>[0]) => number`

### evaluateGerstnerWavesGpuForward

- **类型**: `function`
- **签名**: `(input: { readonly waves: readonly CookedGerstnerWave[]; readonly positionXZ: Vec2; readonly timeSeconds: number; readonly depthM: number; readonly depthMaskM: number; }) => GerstnerEvaluation`

### fixupWaterSpline

- **类型**: `function`
- **签名**: `(points: readonly WaterSplinePointInput[], defaults?: Partial<WaterSplineMetadataDefaults>) => readonly WaterSplinePoint[]`

### flattenSplineSegments

- **类型**: `function`
- **签名**: `(segments: readonly (readonly WaterSplinePoint[])[], closed: boolean) => WaterSplinePoint[]`

### GerstnerEvaluation

- **类型**: `type`
- **签名**: `type GerstnerEvaluation = Readonly<{ displacementM: Vec3; normalYUp: Vec3; velocityMPerSec: Vec3; }>`

### insertWaterSplinePoint

- **类型**: `function`
- **签名**: `(points: readonly WaterSplinePoint[], index: number, t: number, closed?: boolean, defaults?: Partial<WaterSplineMetadataDefaults>) => Result<readonly WaterSplinePoint[], AssetError>`

### insertWaterSplinePointInSpline

- **类型**: `function`
- **签名**: `(spline: WaterBodyAsset["spline"], index: number, t: number, defaults?: Partial<WaterSplineMetadataDefaults>) => Result<readonly WaterSplinePoint[], AssetError>`
- **说明**: Insert by sampling the versioned curve, then recompute automatic tangents.

### interpolateWaterSplineRotation

- **类型**: `function`
- **签名**: `(a: WaterSplinePoint, b: WaterSplinePoint, t: number) => WaterQuat | undefined`

### isWaterBakedSourceAvailable

- **类型**: `function`
- **签名**: `(descriptors: Uint8Array, bodyIndex: number) => boolean`

### isWaterResidualQueryError

- **类型**: `function`
- **签名**: `(value: unknown) => value is WaterResidualQueryError`

### isWaterResidualQueryReceiver

- **类型**: `function`
- **签名**: `(value: unknown) => value is WaterResidualQueryReceiver`

### isWaterResidualQuerySample

- **类型**: `function`
- **签名**: `(value: unknown) => value is WaterResidualQuerySample`

### isWaterResidualQuerySource

- **类型**: `function`
- **签名**: `(value: unknown) => value is WaterResidualQuerySource`
- **说明**: Shared wire admission for the bounded detached Worker source.

### migrateLegacyWaterSplineMetadataDefaults

- **类型**: `function`
- **签名**: `(spline: WaterBodyAsset["spline"], legacySchema: "2.0.0") => WaterBodyAsset["spline"]`

### packCookedGerstnerWaves

- **类型**: `function`
- **签名**: `(waves: readonly CookedGerstnerWave[]) => Uint8Array`

### packWaterBodyData

- **类型**: `function`
- **签名**: `(rows: readonly WaterBodyData[]) => Uint8Array`

### prepareWaterFluidFrame

- **类型**: `function`
- **签名**: `(input: WaterFluidInstanceInput, simulationGeneration: number, timeSeconds: number, deviceGeneration: number, sourceFrame: number, pendingImpulses: readonly WaterFluidQueuedImpulse[], submitted?: Wat…`
- **说明**: The same transition runs at extraction and at the receiving render submission.

### prepareWaterRiverBake

- **类型**: `function`
- **签名**: `(simulation: WaterAdvancedSimulation, packageId: PackageId) => Result<WaterRiverBakeCandidate, WaterAdvancedError>`
- **说明**: Create ordinary Pack outputs only from a current, completed GPU capture.

### processWaterBuoyancySolverTask

- **类型**: `function`
- **签名**: `(task: PhysicsSolverTask, context: PhysicsSolverStepContext) => Result<Uint8Array, PhysicsFixedError>`
- **说明**: Runs in the solver worker before native integration of this fixed step.

### propagateWaterSplineDefaultValue

- **类型**: `function`
- **签名**: `(points: readonly WaterSplinePoint[], field: WaterSplineMetadataField, oldDefault: number, newDefault: number) => readonly WaterSplinePoint[]`
- **说明**: Only points still carrying the old curve default follow a default change.

### queryWaterBodySnapshot

- **类型**: `function`
- **签名**: `(snapshot: WaterQueryBodySnapshot | undefined, input: WaterQueryInput, terrainSample?: WaterTerrainQuerySample, mode?: "synchronous" | "solver-safe", observe?: WaterOperationObserver) => Result<Water…`

### residualQueryFailure

- **类型**: `function`
- **签名**: `(reason: WaterResidualQueryError["detail"]["reason"], detail?: Pick<WaterResidualQueryError["detail"], "ageSeconds" | "maximumCellsPerAxis">) => WaterResidualQueryError`

### resolveWaterSplineMetadataDefaults

- **类型**: `function`
- **签名**: `(defaults?: Partial<WaterSplineMetadataDefaults>) => WaterSplineMetadataDefaults`

### resolveWaterSplinePoints

- **类型**: `function`
- **签名**: `(spline: WaterBodyAsset["spline"]) => readonly WaterSplinePoint[]`
- **说明**: Versioned splines default to curve mode; unversioned Packs retain authored Hermite tangents.

### RiverSegmentGeometry

- **类型**: `type`
- **签名**: `type RiverSegmentGeometry = Readonly<{ controlPointIndex: number; start: WaterSplinePoint; end: WaterSplinePoint; samples: readonly WaterSplinePoint[]; forwardAxis: 'x'; splineUpDir: Vec3; smoothInte…`

### riverSplineCollisionConvexes

- **类型**: `function`
- **签名**: `(a: WaterSplinePoint, b: WaterSplinePoint) => readonly Float32Array[]`

### rotateWaterVector

- **类型**: `function`
- **签名**: `(q: PhysicsBodyDynamics["rotation"], v: Vec3) => Vec3`

### sampleSplineSegments

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, toleranceM: number, bodyWorldMatrixM?: readonly number[]) => WaterSplinePoint[][]`

### selectWaterBrushCacheInput

- **类型**: `function`
- **签名**: `<T>(actorPass: Pick<WaterBrushActorPassPlan, "jumpFloodCacheSelectedTarget">, targets: Readonly<{ "jump-flood-a": T; "jump-flood-b": T; }>) => T`
- **说明**: Select the distance-field cache input, which can differ from the last target written.

### selectWaterView

- **类型**: `function`
- **签名**: `(input: WaterViewSelectionInput) => Result<WaterViewState, WaterViewError>`
- **说明**: Water view selection in meters and Y-up.

### SIMPLE_GERSTNER_WAVE_GENERATOR_ID

- **类型**: `const`
- **签名**: `"forgeax.gerstner.simple"`

### SIMPLE_GERSTNER_WAVE_GENERATOR_VERSION

- **类型**: `const`
- **签名**: `"1"`

### SimpleGerstnerWaveGeneratorConfig

- **类型**: `type`
- **签名**: `type SimpleGerstnerWaveGeneratorConfig = Readonly<{ count: number; randomness: number; wavelengthMinM: number; wavelengthMaxM: number; wavelengthFalloff: number; amplitudeMinM: number; amplitudeMaxM:…`

### snapshotWaterBakedQueryGrid

- **类型**: `function`
- **签名**: `(grid: WaterBakedQueryGrid) => WaterBakedQueryGrid`
- **说明**: Deep snapshot the authored grid while retaining only complete, valid source lineage.

### snapshotWaterBakedQueryLineage

- **类型**: `function`
- **签名**: `(value: unknown) => WaterBakedQueryLineage | undefined`
- **说明**: Copy only the closed River Bake identity fields when the optional identity is complete.

### sphericalCapVolumeM3

- **类型**: `function`
- **签名**: `(radiusM: number, immersionM: number) => number`

### stepWaterBuoyancy

- **类型**: `function`
- **签名**: `(input: Readonly<{ physics: Pick<PhysicsWorld, "applyBodyForceAtPoint" | "applyBodyTorque">; water: Pick<WaterSystem, "queryBody">; dynamics: PhysicsBodyDynamics; overlaps: PhysicsSensorOverlaps; pon…`

### validateWaterAsset

- **类型**: `function`
- **签名**: `(value: unknown) => Result<WaterAsset, WaterError>`

### validateWaterRuntimeAsset

- **类型**: `function`
- **签名**: `(value: unknown) => Result<CookedWaterAsset, WaterError>`

### validateWaterRuntimeBody

- **类型**: `function`
- **签名**: `(value: unknown) => Result<WaterBodyAsset, WaterError>`

### validWaterFluidConfiguration

- **类型**: `function`
- **签名**: `(value: unknown) => value is WaterFluidRecipe`
- **说明**: Source admission is shared by Pack decoding and live Scene configuration.

### Vec2

- **类型**: `type`
- **签名**: `type Vec2 = readonly [number, number]`

### Vec3

- **类型**: `type`
- **签名**: `type Vec3 = readonly [number, number, number]`

### WATER_BAKED_DESCRIPTOR_STRIDE_BYTES

- **类型**: `const`
- **签名**: `48`

### WATER_BODY_DATA_STRIDE_BYTES

- **类型**: `const`
- **签名**: `128`

### WATER_BRUSH_REQUIRED_SHADER_VERSIONS

- **类型**: `const`
- **签名**: `readonly ["capture", "detectEdges", "blurEdges", "jumpFlood", "cacheDistanceField", "heightComposite", "weightComposite", "velocityHeightComposite", "terrainReadback"]`

### WATER_BUOYANCY_DEFAULTS

- **类型**: `const`
- **签名**: `Readonly<{ buoyancyCoefficientNPerM3: 1000; dampingNPerMps: 1000; dampingNPerMpsSquared: 100; rampMinSpeedMps: number; rampMaxSpeedMps: number; rampMax: 1; maxBuoyantForceN: 50000; centerPontoonsOnCO…`
- **说明**: Synchronous water buoyancy defaults in SI units.

### WATER_BUOYANCY_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterBuoyancyState>`

### WATER_DEFAULT_BRUSH_CURVE_KEY

- **类型**: `const`
- **签名**: `"water-default:/elevation-curve/1"`

### WATER_DEFAULT_BRUSH_CURVE_SHA256

- **类型**: `const`
- **签名**: `"29f4387d555b6103e194420a09414a03daafd29638982735b843566ca06ba8b4"`

### WATER_DEFAULT_BRUSH_CURVE_VERSION

- **类型**: `const`
- **签名**: `"water-brush-curve/1"`

### WATER_DEFAULT_UNDERWATER_TRACE_FILTER_MASK

- **类型**: `const`
- **签名**: `65537`
- **说明**: First Physics membership/filter group maps the default WorldStatic water trace channel.

### WATER_GERSTNER_WAVE_STRIDE_BYTES

- **类型**: `const`
- **签名**: `48`

### WATER_LOCAL_TESSELLATION_EXTENT_M

- **类型**: `const`
- **签名**: `readonly [512, 100, 512]`

### WATER_LOCAL_TESSELLATION_UPDATE_MARGIN_M

- **类型**: `const`
- **签名**: `150`

### WATER_MATERIAL_FAMILY_KEYS

- **类型**: `const`
- **签名**: `readonly ["root", "instance", "river", "lake", "ocean", "custom", "river-to-lake", "river-to-ocean", "river-lod", "lake-lod", "ocean-lod", "custom-lod", "far", "hlod", "water-info", "underwater", "cu…`

### WATER_MESH_INSTANCE_LAYOUT_HASH

- **类型**: `const`
- **签名**: `string`

### WATER_MISSING_MATERIAL_ABI

- **类型**: `const`
- **签名**: `Readonly<{ surface: readonly ["surface"]; 'river-to-lake-transition': readonly ["transition"]; 'river-to-ocean-transition': readonly ["transition"]; 'water-info': readonly ["WaterInfo"]; lod: readonl…`

### WATER_SPLINE_METADATA_DEFAULTS

- **类型**: `const`
- **签名**: `Readonly<Pick<WaterSplineSourcePoint, "widthM" | "depthM" | "velocityMPerSec" | "audioIntensity">>`

### WATER_SURFACE_PARAMETERS

- **类型**: `const`
- **签名**: `readonly MaterialParameter[]`
- **说明**: Author-time optical values are stored in inverse meters.

### WATER_SYSTEM_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterSystem>`
- **说明**: Shared producer/consumer identities.

### WATER_UNDERWATER_PARAMETERS

- **类型**: `const`
- **签名**: `readonly MaterialParameter[]`

### WATER_VISUAL_CONTACTS_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterVisualContactState>`

### WATER_WAVE_EDGE_BLEND_WIDTH_M

- **类型**: `const`
- **签名**: `4`

### WATER_WAVE_GRAVITY_M_PER_SEC2

- **类型**: `const`
- **签名**: `9.8`

### WATER_WAVE_LWC_TILE_LENGTH_M

- **类型**: `const`
- **签名**: `20971.52`

### WATER_WAVE_UPLOAD_CAPACITY

- **类型**: `const`
- **签名**: `4096`

### WaterAdvancedBakeCapture

- **类型**: `type`
- **签名**: `type WaterAdvancedBakeCapture = Readonly<{ readonly sourceBodyGuid: string; readonly sourceBodyGeneration: number; readonly sourceWorldMatrixM: readonly number[]; readonly sourceGeometryProjectionHas…`

### WaterAdvancedBakeReadback

- **类型**: `type`
- **签名**: `type WaterAdvancedBakeReadback = Readonly<{ frame: WaterAdvancedFrame; gridPixels: WaterAdvancedTextureReadback; normalPixels: WaterAdvancedTextureReadback; completion: WaterAdvancedCompletion; }>`

### WaterAdvancedBody

- **类型**: `type`
- **签名**: `type WaterAdvancedBody = Readonly<{ guid: string; sourceAssetGuid: string; generation: number; }>`

### WaterAdvancedCollisionSurface

- **类型**: `type`
- **签名**: `type WaterAdvancedCollisionSurface = | Readonly<{ status: 'disabled' }> | Readonly<{ status: 'pending'; reason: 'owner-unavailable' | 'body-unavailable' | 'query-unavailable'; error?: WaterError; }> …`

### WaterAdvancedCompletion

- **类型**: `type`
- **签名**: `type WaterAdvancedCompletion = Readonly<{ frameId: number; deviceGeneration: number; graphGeneration: number; }>`

### WaterAdvancedError

- **类型**: `type`
- **签名**: `type WaterAdvancedError = Readonly<{ code: | 'water-advanced-invalid-input' | 'water-advanced-source-parameter-unavailable' | 'water-advanced-stale-generation' | 'water-advanced-unsupported' | 'water…`

### WaterAdvancedFrame

- **类型**: `type`
- **签名**: `type WaterAdvancedFrame = Readonly<{ recipe: ShallowRecipe; body: WaterAdvancedBody; generation: number; sequence: number; step: number; reset: boolean; timeSeconds: number; deltaSeconds: number; tra…`

### WaterAdvancedFrameInput

- **类型**: `type`
- **签名**: `type WaterAdvancedFrameInput = Readonly<{ deltaSeconds: number; timeSeconds: number; centerXZ: Vec2; yawRadians: number; pawn?: Readonly<{ positionM: Vec3; velocityMPerSec: Vec3; touchingWater: boole…`

### WaterAdvancedGridTransform

- **类型**: `type`
- **签名**: `type WaterAdvancedGridTransform = Readonly<{ centerXZ: Vec2; extentM: Vec2; yawRadians: number; heightOriginM: number; }>`

### WaterAdvancedImpact

- **类型**: `type`
- **签名**: `type WaterAdvancedImpact = Readonly<{ id: number; positionM: Vec3; velocityMPerSec: Vec3; radiusM: number; timeSeconds: number; }>`

### WaterAdvancedInspection

- **类型**: `type`
- **签名**: `type WaterAdvancedInspection = Readonly<{ recipeGuid: string; body: WaterAdvancedBody; generation: number; status: WaterAdvancedLifecycle; step: number; submittedSequence: number; completedSequence: …`

### WaterAdvancedLifecycle

- **类型**: `type`
- **签名**: `type WaterAdvancedLifecycle = | 'disabled' | 'waiting-water-info' | 'waiting-water-surface' | 'initializing' | 'active' | 'fading' | 'retired' | 'unsupported' | 'failed'`

### waterAdvancedOutputNames

- **类型**: `function`
- **签名**: `(recipeGuid: string, bodyGuid: string, worldIdentity: string) => Readonly<{ prefix: string; grid: `${string}-source-grid-local16`; normal: `${string}-normal`; materialGrid: `${string}-material-grid-w…`

### WaterAdvancedRecipe

- **类型**: `type`
- **签名**: `type WaterAdvancedRecipe = Readonly<{ guid: string; contentVersion: string; asset: WaterAdvancedSimulationSource & { readonly kind: 'water-simulation-recipe' }; }>`

### WaterAdvancedSimulation

- **类型**: `class`
- **签名**: `class WaterAdvancedSimulation { create(), #captureCollisionSurface(), failure(), update(), bindWaterInfo(), requestStageCapture(), unavailableReadbacks(), textureReadbacks() }`
- **说明**: Scene-owned intent/state only.

### WaterAdvancedSourceSink

- **类型**: `type`
- **签名**: `type WaterAdvancedSourceSink = Readonly<{ id: number; enabled: boolean; kind: 'source' | 'sink'; positionM: Vec3; extentM: Vec3; yawRadians: number; additiveVelocity: boolean; sinkDissipationPerSecon…`

### WaterAdvancedStageTask

- **类型**: `type`
- **签名**: `type WaterAdvancedStageTask = Readonly<{ stage: WaterAdvancedShallowStage; step: number; substep: number; ordinal: number; previousStageOrdinal: number | null; deltaSeconds: number; reset: boolean; }>`

### WaterAdvancedTextureReadback

- **类型**: `type`
- **签名**: `type WaterAdvancedTextureReadback = Readonly<{ name: string; format: 'rgba16float' | 'rgba32float' | 'rgba8unorm'; width: number; height: number; bytesPerRow: number; bytes: Uint8Array; completion: W…`

### WaterAdvancedWaterInfo

- **类型**: `type`
- **签名**: `type WaterAdvancedWaterInfo = | Readonly<{ status: 'pending' | 'unavailable'; bodyGeneration: number }> | Readonly<{ status: 'ready'; bodyGeneration: number; zoneGeneration: number; targetName: strin…`

### WaterAsset

- **类型**: `type`
- **签名**: `type WaterAsset = | WaterBodySourceAsset | WaterZoneSourceAsset | WaterWaveSetSource | WaterBrushRecipeSource | WaterSimulationRecipeSource`

### waterAssetDecoderContributions

- **类型**: `const`
- **签名**: `readonly [AssetDecoderContribution<WaterBodyAsset, "water-body">, AssetDecoderContribution<WaterZoneSource, "water-zone">, AssetDecoderContribution<WaterWaveSetAsset, "water-wave-set">, AssetDecoderC…`

### WaterAsyncOutputSelection

- **类型**: `type`
- **签名**: `type WaterAsyncOutputSelection = Readonly<{ current?: PhysicsSolverOutput; next?: PhysicsSolverOutput; alpha: number; consumed: readonly PhysicsSolverOutput[]; }>`

### WaterAsyncOutputTimeline

- **类型**: `class`
- **签名**: `class WaterAsyncOutputTimeline { clear(), admit(), select() }`
- **说明**: Bounded latest/next selection with a copied current state.

### WaterBakedQueryGrid

- **类型**: `type`
- **签名**: `type WaterBakedQueryGrid = Readonly<{ originXZ: Vec2; originY: number; spacingXZ: Vec2; width: number; height: number; samples: Float32Array; lineage?: WaterBakedQueryLineage; }>`

### WaterBakedQueryLineage

- **类型**: `type`
- **签名**: `type WaterBakedQueryLineage = WaterBakedQueryLineageV1 | WaterBakedQueryLineageV2`
- **说明**: Captured source provenance.

### WaterBakedQueryLineageV1

- **类型**: `type`
- **签名**: `type WaterBakedQueryLineageV1 = WaterBakedQueryLineageBase & Readonly<{ readonly version: 'water-river-bake/1' }>`

### WaterBakedQueryLineageV2

- **类型**: `type`
- **签名**: `type WaterBakedQueryLineageV2 = WaterBakedQueryLineageBase & Readonly<{ readonly version: 'water-river-bake/2'; readonly normalTextureGuid: string; readonly normalTextureRevision: number; readonly no…`

### WaterBakedQueryPublication

- **类型**: `type`
- **签名**: `type WaterBakedQueryPublication = | (WaterBakedQuerySource & Readonly<{ kind: 'live-capture' }>) | (WaterBakedQuerySource & Readonly<{ kind: 'durable-pack' }>)`
- **说明**: The source lane is explicit because a durable Pack decode is not a live capture.

### WaterBakedQuerySource

- **类型**: `type`
- **签名**: `type WaterBakedQuerySource = NonNullable<WaterQueryInput['baked']>`

### WaterBakedUploadSource

- **类型**: `type`
- **签名**: `type WaterBakedUploadSource = Readonly<{ readonly bodyIndex: number; readonly worldIdentity: string; readonly bodyGuid: string; readonly bodyGeneration: number; readonly zoneGeneration: number; reado…`

### WaterBodyAsset

- **类型**: `type`
- **签名**: `type WaterBodyAsset = WaterBodyRuntimeAsset`

### waterBodyCollisionBoundary

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, oceanHalfExtentsM?: Vec2 | undefined) => WaterBoundary | null`

### waterBodyCollisionDescriptor

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, oceanHalfExtentsM?: Vec2 | undefined, customCollisionMesh?: MeshAsset, bodyWorldMatrixM?: readonly number[]) => WaterBodyCollisionDescriptor | null`

### WaterBodyCollisionDescriptor

- **类型**: `type`
- **签名**: `type WaterBodyCollisionDescriptor = Readonly<{ footprint: WaterBoundary; minimumYM: number; maximumYM: number; riverSegmentConvexes?: readonly (readonly (readonly Vec3[])[])[]; riverSegmentConvexTopC…`

### waterBodyContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<WaterBodyAsset, "water-body">`

### WaterBodyData

- **类型**: `type`
- **签名**: `type WaterBodyData = Readonly<{ firstWave: number; waveCount: number; bodyGeneration: number; flags: number; timeSeconds: number; previousTimeSeconds: number; depthMaskM: number; maxWaveHeightM: numb…`

### WaterBodyGeometry

- **类型**: `type`
- **签名**: `type WaterBodyGeometry = Readonly<{ visibleMesh?: MeshAsset; visibleSegments?: readonly MeshAsset[]; waterInfoMesh?: MeshAsset; dilatedWaterInfoMesh?: MeshAsset; brushShapeMesh?: MeshAsset; collision…`

### WaterBodyHeightSource

- **类型**: `type`
- **签名**: `type WaterBodyHeightSource = WaterBodyHeightSourceMode & Readonly<{ fixedHeightM: number; fixedDepthM: number; fixedVelocityXZ: Vec2 }>`

### WaterBodyHeightSourceMode

- **类型**: `type`
- **签名**: `type WaterBodyHeightSourceMode = | Readonly<{ kind: 'fixed' }> | Readonly<{ kind: 'water-info'; zoneIndex: number; slice: number }> | Readonly<{ kind: 'baked'; zoneIndex: number; slice: number }>`

### waterBodyOwnerKey

- **类型**: `function`
- **签名**: `(worldIdentity: string, bodyGuid: string, bodyGeneration: number, zoneGeneration: number) => string`

### waterBodyQueryPrismParts

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset) => Result<readonly Float32Array[], AssetError>`
- **说明**: Triangulated 3D query volume derived from the Pack-authoritative footprint.

### waterBodyRenderBounds

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, matrix: readonly number[], staticMeshPositions?: readonly ReadonlyMeshAttributeWindow[]) => WaterBodyRenderBounds | undefined`
- **说明**: Component, raster and aggregate capture ranges have distinct expansion rules.

### WaterBodyRenderBounds

- **类型**: `type`
- **签名**: `type WaterBodyRenderBounds = Readonly<{ componentYM: readonly [number, number]; rasterYM: readonly [number, number]; captureYM: readonly [number, number]; }>`

### WaterBodySnapshot

- **类型**: `type`
- **签名**: `type WaterBodySnapshot = { readonly guid: string; readonly sourceAssetGuid: string; readonly instanceEntity?: number; readonly worldMatrixM: readonly number[]; readonly sourceVersion: string; readonl…`

### WaterBodySourceAsset

- **类型**: `type`
- **签名**: `type WaterBodySource = { readonly kind: 'water-body'; readonly type: 'river' | 'lake' | 'ocean' | 'custom'; readonly spline: { readonly closed: boolean; readonly points: readonly WaterSplineSourcePoi…`

### WaterBodyType

- **类型**: `type`
- **签名**: `type WaterBodyType = 'river' | 'lake' | 'ocean' | 'custom'`

### waterBodyWaveOriginXZ

- **类型**: `function`
- **签名**: `(snapshot: Pick<WaterBodySnapshot, "asset" | "worldMatrixM">) => Vec2`

### WaterBoundary

- **类型**: `type`
- **签名**: `type WaterBoundary = Readonly<{ outer: readonly Vec2[]; holes: readonly (readonly Vec2[])[]; }>`

### WaterBrushActorCacheManifest

- **类型**: `type`
- **签名**: `type WaterBrushActorCacheManifest = Readonly<{ actorId: string; actorCapture: | Readonly<{ kind: 'body'; bodyGuid: string; bodyType: 'ocean' | 'lake' | 'river' | 'custom'; spline: WaterBrushSplineSna…`

### WaterBrushActorPassPlan

- **类型**: `type`
- **签名**: `type WaterBrushActorPassPlan = Readonly<{ actorId: string; blurPassCount: number; jumpFloodPassCount: number; jfaStepOffsets: readonly number[]; jumpFloodExecutedFinalTarget: 'jump-flood-a' | 'jump-f…`

### waterBrushBodyCaptureInputDigest

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset) => string`
- **说明**: Exclude composite-only dilation and its derived dilated WaterInfo mesh reference.

### WaterBrushBodyCaptureProvenance

- **类型**: `type`
- **签名**: `type WaterBrushBodyCaptureProvenance = WaterBrushBodyCaptureBase & ( | Readonly<{ meshGuid: string; meshDigest: string; riverSegmentMeshes?: never }> | Readonly<{ meshGuid?: never; meshDigest?: never…`

### WaterBrushBodyCompositeSettings

- **类型**: `type`
- **签名**: `type WaterBrushBodyCompositeSettings = Readonly<{ canvasSegmentSizeM: number; splineMeshExtensionM: number; shapeDilationM: number; }>`

### WaterBrushBodySegmentMesh

- **类型**: `type`
- **签名**: `type WaterBrushBodySegmentMesh = Readonly<{ segmentIndex: number; meshGuid: string; meshDigest: string; }>`

### WaterBrushCaptureProvenance

- **类型**: `type`
- **签名**: `type WaterBrushCaptureProvenance = | WaterBrushBodyCaptureProvenance | WaterBrushIslandCaptureProvenance`

### waterBrushDefaultCurveR16fBytes

- **类型**: `function`
- **签名**: `() => Uint8Array`

### waterBrushDepthVelocityDigest

- **类型**: `function`
- **签名**: `(spline: WaterBrushSplineSnapshot) => string`

### WaterBrushIslandCaptureProvenance

- **类型**: `type`
- **签名**: `type WaterBrushIslandCaptureProvenance = Readonly<{ source: 'island-spline'; splineDigest: string; shapeMeshDigest: string; shapeGeneratorVersion: string; worldMatrixM: readonly number[]; depthVeloci…`

### waterBrushIslandSplineDigest

- **类型**: `function`
- **签名**: `(spline: WaterBrushSplineSnapshot) => string`

### WaterBrushManagerDefaults

- **类型**: `type`
- **签名**: `type WaterBrushManagerDefaults = Readonly<{ version: 'water-brush-defaults/2'; canvasSegmentSizeM: 10.24; splineMeshExtensionM: 0; }>`
- **说明**: Versioned WaterBrush defaults shared by every recipe.

### WaterBrushManifestInitialization

- **类型**: `type`
- **签名**: `type WaterBrushManifestInitialization = Readonly<{ heightInput: 'base-combined-result'; weightInput: 'base-combined-result'; velocityHeightClearM: readonly [0, 0, -163.84, 1]; velocityHeightUnits: 'm…`

### WaterBrushManifestInputs

- **类型**: `type`
- **签名**: `type WaterBrushManifestInputs = Readonly<{ baseTerrainDigest: string; actorInputDigests: Readonly<Record<string, string>>; actorIdentities: Readonly<Record<string, WaterBrushResolvedActorIdentity>>; …`

### WaterBrushRecipeAsset

- **类型**: `type`
- **签名**: `type WaterBrushRecipeAsset = WaterBrushRuntimeAsset`

### waterBrushRecipeContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<WaterBrushRecipeSource, "water-brush-recipe">`

### WaterBrushRecipeSourceAsset

- **类型**: `type`
- **签名**: `type WaterBrushRecipeSource = { readonly kind: 'water-brush-recipe'; readonly actorVersion?: 0 | 1; readonly baseTerrainGuid: string; readonly sourceBodyGuids: readonly string[]; readonly orderedActo…`

### WaterBrushResolvedActorIdentity

- **类型**: `type`
- **签名**: `type WaterBrushResolvedActorIdentity = | Readonly<{ kind: 'body'; bodyGuid: string; bodyType: 'ocean' | 'lake' | 'river' | 'custom'; fullName: string; shapeDilationM: number; spline: WaterBrushSpline…`

### WaterBrushShaderConstants

- **类型**: `type`
- **签名**: `type WaterBrushShaderConstants = Readonly<{ falloffAngleClampDegrees: readonly [1, 89]; falloffWidthMinimumM: 0.001; weightFalloffWidthMinimumM: 0.001; smoothBlendDistanceMinimumM: 0.0001; terracingS…`

### WaterBrushTerrainManifest

- **类型**: `type`
- **签名**: `type WaterBrushTerrainManifest = Readonly<{ version: 2; recipeDigest: string; baseTerrainDigest: string; terrainCapture: WaterBrushRecipeAsset['terrainCapture']; pixelCenterMapping: Readonly<{ origin…`

### WaterBrushTerrainReadback

- **类型**: `type`
- **签名**: `type WaterBrushTerrainReadback = Readonly<{ widthPx: number; heightPx: number; heightsM: Float32Array; weightsByLayer: Readonly<Record<string, Float32Array>>; }>`

### WaterBrushTextureLayout

- **类型**: `type`
- **签名**: `type WaterBrushTextureLayout = Readonly<{ name: string; widthPx: number; heightPx: number; format: | 'r32float' | 'rgba8unorm' | 'r8unorm' | 'rg16float' | 'rgba16float' | 'rg32float' | 'rgba32float' …`

### WaterBudgetError

- **类型**: `type`
- **签名**: `type WaterBudgetError = Readonly<{ code: 'water-budget-invalid'; expected: string; hint: string; detail: Readonly<{ key: string; field: string }>; }>`

### WaterBudgetResource

- **类型**: `type`
- **签名**: `type WaterBudgetResource = Readonly<{ key: string; feature: | 'water-info' | 'scene-copy' | 'prepass' | 'ssr' | 'water-mesh' | 'fluid' | 'advanced' | 'ocean'; deviceGeneration: number; graphResourceV…`

### WaterBuoyancyCandidateTrace

- **类型**: `type`
- **签名**: `type WaterBuoyancyCandidateTrace = Readonly<{ overlap: PhysicsSensorOverlap; bodyGuid?: string; bodyGeneration?: number; splineSample?: NonNullable<ReturnType<typeof waterSplineSample>>; result: Resu…`

### WaterBuoyancyCoefficientCache

- **类型**: `class`
- **签名**: `class WaterBuoyancyCoefficientCache { resolve() }`
- **说明**: One admitted participant owns these source solves for its enabled masks.

### WaterBuoyancyError

- **类型**: `type`
- **签名**: `type WaterBuoyancyError = Readonly<{ code: 'buoyancy-config-invalid' | 'buoyancy-physics-unsupported' | 'buoyancy-candidate-rejected'; expected: string; hint: string; detail: WaterBuoyancyErrorDetail…`

### WaterBuoyancyErrorDetail

- **类型**: `type`
- **签名**: `type WaterBuoyancyErrorDetail = | Readonly<{ kind: 'coefficient'; reason: 'active-count'; count: number }> | Readonly<{ kind: 'coefficient'; reason: 'non-finite-input'; field: 'center-of-mass' | 'coe…`

### WaterBuoyancyFailure

- **类型**: `type`
- **签名**: `type WaterBuoyancyFailure = WaterBuoyancyError | WaterError | PhysicsFixedError`

### WaterBuoyancyForceEvent

- **类型**: `type`
- **签名**: `type WaterBuoyancyForceEvent = Readonly<{ physicsStep: number; rootEntity: number; rootGeneration: number; pontoonId: string; bodyGuid: string; bodyGeneration: number; positionM: Vec3; forceN: Vec3; …`

### WaterBuoyancySettings

- **类型**: `type`
- **签名**: `type WaterBuoyancySettings = { readonly [K in keyof typeof WATER_BUOYANCY_DEFAULTS]: (typeof WATER_BUOYANCY_DEFAULTS)[K] extends boolean ? boolean : number; }`

### WaterBuoyancySolverSnapshot

- **类型**: `type`
- **签名**: `type WaterBuoyancySolverSnapshot = Readonly<{ schema: 'forgeax-water-solver/3'; nativePhysicsTimeSeconds: number | null; sourceDynamics: PhysicsBodyDynamics; overlaps: PhysicsSensorOverlaps; pontoons…`

### WaterBuoyancyState

- **类型**: `interface`
- **签名**: `interface WaterBuoyancyState { asyncEnabled; async; steps; forceEvents; splashWakeEvents }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asyncEnabled` | 是 | `boolean` |
| `async` | 是 | `Readonly<{ execution: 'disabled' \| 'worker-solver' \| 'unsupported'; submitted: number; completed: n…` |
| `steps` | 是 | `readonly Readonly<{ entity: number; result: Result<WaterBuoyancyStep, WaterBuoyancyFailure>; }>[]` |
| `forceEvents` | 是 | `readonly WaterBuoyancyForceEvent[]` |
| `splashWakeEvents` | 是 | `readonly WaterSplashWakeEvent[]` |

### WaterBuoyancyStep

- **类型**: `type`
- **签名**: `type WaterBuoyancyStep = Readonly<{ physicsStep: number; rootEntity: number; rootGeneration: number; dynamics: PhysicsBodyDynamics; overlaps: PhysicsSensorOverlaps; coefficientSolve: WaterPontoonCoef…`

### WaterCapabilityReport

- **类型**: `interface`
- **签名**: `interface WaterCapabilityReport { version; quality; configuration; subfeature; parameterIdentity; implementation; requirements; source, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `quality` | 是 | `WaterQuality \| null` |
| `configuration` | 是 | `WaterConfiguration \| null` |
| `subfeature` | 是 | `WaterSubfeature \| null` |
| `parameterIdentity` | 是 | `string` |
| `implementation` | 是 | `WaterCapabilityStatus` |
| `requirements` | 是 | `readonly Readonly<{ owner: 'rhi' \| 'render' \| 'physics' \| 'water'; name: string; status: WaterCapab…` |
| `source` | 是 | `Readonly<{ deviceGeneration: number; frameId: number }>` |
| `activity` | 是 | `Readonly<Pick<WaterRendererFacts, 'underwater' \| 'waterInfo'>>` |

### WaterCapabilityRequest

- **类型**: `type`
- **签名**: `type WaterCapabilityRequest = WaterCapabilitySelection & { readonly parameterIdentity: string; readonly format: 'rgba16float' | 'rgba32float'; readonly width: number; readonly height: number; readonl…`

### WaterCapabilitySelection

- **类型**: `type`
- **签名**: `type WaterCapabilitySelection = | Readonly<{ quality: 'Q0' | 'Q1' | 'Q3'; configuration: 'surface'; subfeature?: never }> | Readonly<{ quality: 'Q2'; configuration: 'surface-without-ssr'; subfeature?…`

### WaterCapabilityStatus

- **类型**: `type`
- **签名**: `type WaterCapabilityStatus = 'supported' | 'unsupported' | 'unavailable'`

### waterCollisionDescriptorDigest

- **类型**: `function`
- **签名**: `(source: WaterBodySourceAsset, descriptor: NonNullable<WaterBodyGeometrySnapshot["collisionDescriptor"]> extends infer D ? D extends { digest: string; } ? Omit<D, "digest"> : never : never) => string`

### WaterConfiguration

- **类型**: `type`
- **签名**: `type WaterConfiguration = | 'surface' | 'gpu-mesh' | 'surface-without-ssr' | 'async-buoyancy' | 'fluid-simulation' | 'advanced-simulation'`

### WaterDependencyArrayKind

- **类型**: `type`
- **签名**: `type WaterDependencyArrayKind = 'array-buffer' | 'float32' | 'uint16' | 'uint32' | 'other'`

### WaterDependencyLoadFailure

- **类型**: `type`
- **签名**: `type WaterDependencyLoadFailure = Readonly<{ code: string; expected: string; hint: string; detail?: unknown; }>`

### WaterDependencyResolver

- **类型**: `type`
- **签名**: `type WaterDependencyResolver = (asset: WaterBodyAsset) => readonly WaterDependencySnapshot[]`

### WaterDependencySnapshot

- **类型**: `type`
- **签名**: `type WaterDependencySnapshot = Readonly<{ guid: string; kind: string; field?: string; actualKind?: string; payload?: unknown; materialRequiresBakedSource?: boolean; payloadArrayKinds?: Readonly<{ ver…`

### WaterDeviceFacts

- **类型**: `interface`
- **签名**: `interface WaterDeviceFacts { version; compute; storageBuffer; indirectDraw; formats; limits }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `compute` | 是 | `WaterCapabilityStatus` |
| `storageBuffer` | 是 | `WaterCapabilityStatus` |
| `indirectDraw` | 是 | `WaterCapabilityStatus` |
| `formats` | 是 | `Readonly<{ rgba16float: Readonly<{ renderSample: WaterCapabilityStatus; arrayRenderSample: WaterCap…` |
| `limits` | 是 | `Readonly<Record<string, number>>` |

### WaterDirtyKind

- **类型**: `type`
- **签名**: `type WaterDirtyKind = | 'geometry' | 'waterInfo' | 'waterMesh' | 'terrainBrush' | 'collision' | 'query' | 'material'`

### WaterError

- **类型**: `type`
- **签名**: `type WaterError = { readonly code: WaterErrorCode; readonly expected: string; readonly hint: string; readonly detail?: unknown; }`

### WaterErrorCode

- **类型**: `type`
- **签名**: `type WaterErrorCode = | 'invalid-source' | 'missing-dependency' | 'stale-generation' | 'zone-unbound' | 'wave-upload-capacity-exceeded' | 'body-unregistered' | 'null-spline-metadata' | 'invalid-query…`

### WaterExclusionVolumeSnapshot

- **类型**: `type`
- **签名**: `type WaterExclusionVolumeSnapshot = Readonly<{ readonly entity: number; readonly centerM: Vec3; readonly halfExtentsM: Vec3; readonly worldMatrixM: readonly number[]; }>`

### WaterFluidActiveImpulse

- **类型**: `type`
- **签名**: `type WaterFluidActiveImpulse = WaterFluidQueuedImpulse & { readonly elapsedSeconds: number }`

### WaterFluidDrawImpulse

- **类型**: `interface`
- **签名**: `interface WaterFluidDrawImpulse { positionM; radiusM; heightDeltaM; foamStrength; sequence }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positionM` | 是 | `readonly [number, number, number]` |
| `radiusM` | 是 | `number` |
| `heightDeltaM` | 是 | `number` |
| `foamStrength` | 是 | `number` |
| `sequence` | 是 | `number` |

### WaterFluidError

- **类型**: `type`
- **签名**: `type WaterFluidError = WaterFluidFailure & Readonly<{ readonly expected: string; readonly hint: string; }>`

### WaterFluidErrorCode

- **类型**: `type`
- **签名**: `type WaterFluidErrorCode = WaterFluidError['code']`

### WaterFluidFrame

- **类型**: `interface`
- **签名**: `interface WaterFluidFrame { instance; sourceFrame; simulationGeneration; deviceGeneration; baseStep; initialize; steps; roles, … (+15) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instance` | 是 | `WaterFluidInstanceInput` |
| `sourceFrame` | 是 | `number` |
| `simulationGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `baseStep` | 是 | `number` |
| `initialize` | 是 | `boolean` |
| `steps` | 是 | `readonly WaterFluidStep[]` |
| `roles` | 是 | `WaterFluidRoles` |
| `timeSeconds` | 是 | `number` |
| `virtualTimeSeconds` | 是 | `number` |
| `accumulatorSeconds` | 是 | `number` |
| `consumedImpulseSequence` | 是 | `number` |
| `pendingImpulses` | 是 | `readonly WaterFluidQueuedImpulse[]` |
| `initialActiveImpulses` | 是 | `readonly WaterFluidActiveImpulse[]` |
| `activeImpulses` | 是 | `readonly WaterFluidActiveImpulse[]` |
| `impulses` | 是 | `readonly WaterFluidDrawImpulse[]` |
| `outerDeltaSeconds` | 是 | `number` |
| `waveFoamCenterM` | 是 | `readonly [number, number, number]` |
| `previousWaveFoamCenterM` | 是 | `readonly [number, number, number]` |
| `previous2WaveFoamCenterM` | 是 | `readonly [number, number, number]` |
| `previousFrameCenterM` | 是 | `readonly [number, number, number]` |
| `previousCenterM` | 是 | `readonly [number, number, number]` |
| `previous2CenterM` | 是 | `readonly [number, number, number]` |

### WaterFluidImpulse

- **类型**: `type`
- **签名**: `type WaterFluidImpulse = { readonly positionM: readonly [number, number, number]; readonly radiusM: number; readonly heightDeltaM: number; readonly foamStrength: number; readonly lifetimeSeconds: num…`
- **说明**: Default material impulse.

### WaterFluidInstanceInput

- **类型**: `interface`
- **签名**: `interface WaterFluidInstanceInput { instanceId; recipeGuid; recipeVersion; recipe; bodyGuid; bodyGeneration; centerM; waveFoamCenterM, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instanceId` | 是 | `string` |
| `recipeGuid` | 是 | `string` |
| `recipeVersion` | 是 | `string` |
| `recipe` | 是 | `WaterFluidRecipe` |
| `bodyGuid` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `centerM` | 是 | `readonly [number, number, number]` |
| `waveFoamCenterM` | 是 | `readonly [number, number, number]` |
| `enabled` | 是 | `boolean` |
| `resetRevision` | 是 | `number` |
| `impulseNoiseDependency` | 是 | `WaterDependencySnapshot` |

### WaterFluidQueuedImpulse

- **类型**: `type`
- **签名**: `type WaterFluidQueuedImpulse = WaterFluidImpulse & { readonly sequence: number }`

### WaterFluidRecipe

- **类型**: `type`
- **签名**: `type WaterFluidRecipe = WaterFluidSimulationSource & { readonly kind: 'water-simulation-recipe'; }`

### WaterFluidRoles

- **类型**: `interface`
- **签名**: `interface WaterFluidRoles { current; previous; freeTarget; heightReadSide; velocityReadSide; foamReadSide }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `current` | 是 | `0 \| 1 \| 2` |
| `previous` | 是 | `0 \| 1 \| 2` |
| `freeTarget` | 是 | `0 \| 1 \| 2` |
| `heightReadSide` | 是 | `0 \| 1` |
| `velocityReadSide` | 是 | `0 \| 1` |
| `foamReadSide` | 是 | `0 \| 1` |

### WaterFluidRuntimeState

- **类型**: `type`
- **签名**: `type WaterFluidRuntimeState = | Readonly<{ kind: 'disabled'; simulationGeneration: number; queuedImpulses: number; activeImpulses: readonly WaterFluidActiveImpulse[]; }> | Readonly<{ kind: 'initializ…`

### WaterFluidSimulationSystem

- **类型**: `class`
- **签名**: `class WaterFluidSimulationSystem { reconcile(), enqueueImpulse(), prepare(), submit(), unavailable(), inspect(), clear() }`
- **说明**: Scene-local visual simulation authority.

### WaterFluidStep

- **类型**: `interface`
- **签名**: `interface WaterFluidStep { fixedStep; virtualTimeSeconds; dt; centerM; previousCenterM; previous2CenterM; before; after, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fixedStep` | 是 | `number` |
| `virtualTimeSeconds` | 是 | `number` |
| `dt` | 是 | `number` |
| `centerM` | 是 | `readonly [number, number, number]` |
| `previousCenterM` | 是 | `readonly [number, number, number]` |
| `previous2CenterM` | 是 | `readonly [number, number, number]` |
| `before` | 是 | `WaterFluidRoles` |
| `after` | 是 | `WaterFluidRoles` |
| `impulses` | 是 | `readonly WaterFluidDrawImpulse[]` |

### WaterFluidSubmissionIdentity

- **类型**: `interface`
- **签名**: `interface WaterFluidSubmissionIdentity { sourceFrame; simulationGeneration; deviceGeneration; fixedStep; timeSeconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceFrame` | 是 | `number` |
| `simulationGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `timeSeconds` | 是 | `number` |

### WaterFoamMaterialInput

- **类型**: `interface`
- **签名**: `interface WaterFoamMaterialInput { sourceGeneration; staticTexture?; staticNormalTexture?; volumeNoiseTexture?; fluidRt?; bakedRef?; materialSwitches }`
- **说明**: Independent accepted graph inputs, never a three-way source selector.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceGeneration` | 是 | `number` |
| `staticTexture` | 否 | `Readonly<{ guid: string; version: number }>` |
| `staticNormalTexture` | 否 | `Readonly<{ guid: string; version: number }>` |
| `volumeNoiseTexture` | 否 | `Readonly<{ guid: string; version: number }>` |
| `fluidRt` | 否 | `Readonly<{ targetKey: string; simulationGeneration: number }>` |
| `bakedRef` | 否 | `Readonly<{ guid: string; assetGeneration: number }>` |
| `materialSwitches` | 是 | `Readonly<{ waterOceanFoam: boolean; fluidSimulationFoam: boolean; waterBakedSimulation: boolean; }>` |

### waterGerstnerSurfaceSource

- **类型**: `function`
- **签名**: `(worldIdentity: string, body: WaterBodySnapshot) => Result<WaterGerstnerSurfaceSource, WaterError>`
- **说明**: Render must additionally qualify its actual branch, frame and device inputs.

### WaterGerstnerSurfaceSource

- **类型**: `interface`
- **签名**: `interface WaterGerstnerSurfaceSource { model; bodyKey; bodyGeneration; zoneGeneration; waveSetDigest }`
- **说明**: A logical read request, not another wave snapshot or a render/device handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `model` | 是 | `'gerstner-fixed/1'` |
| `bodyKey` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `zoneGeneration` | 是 | `number` |
| `waveSetDigest` | 是 | `string` |

### WaterInfoContext

- **类型**: `interface`
- **签名**: `interface WaterInfoContext { slice; extentXZ; format; widthPx; heightPx; blurRadius; graphResourceVersion }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slice` | 是 | `number` |
| `extentXZ` | 是 | `Vec2` |
| `format` | 是 | `WaterInfoFormat` |
| `widthPx` | 是 | `number` |
| `heightPx` | 是 | `number` |
| `blurRadius` | 是 | `number` |
| `graphResourceVersion` | 是 | `string` |

### WaterInfoContextInput

- **类型**: `interface`
- **签名**: `interface WaterInfoContextInput { zone; extentXZ? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `zone` | 是 | `WaterZoneAsset` |
| `extentXZ` | 否 | `Vec2` |

### waterInfoDescriptorBytes

- **类型**: `function`
- **签名**: `(context: WaterInfoContext) => Uint8Array`
- **说明**: Serialize one shader-visible WaterInfo descriptor in the group-4 ABI order.

### WaterInfoFormat

- **类型**: `type`
- **签名**: `type WaterInfoFormat = 'rgba16f' | 'rgba32f'`

### WaterInfoSliceAllocator

- **类型**: `class`
- **签名**: `class WaterInfoSliceAllocator { reserve(), commit(), isReusable(), releaseView(), releaseExcept(), invalidateDevice(), snapshot() }`
- **说明**: Assigns stable array layers to a Zone/view/device epoch.

### WaterInfoSliceReservation

- **类型**: `interface`
- **签名**: `interface WaterInfoSliceReservation { zoneGuid; viewId; resourceGroup?; slice; deviceGeneration; reservationGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `zoneGuid` | 是 | `string` |
| `viewId` | 是 | `string` |
| `resourceGroup` | 否 | `string` |
| `slice` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `reservationGeneration` | 是 | `number` |

### waterInfoSliceReservationKey

- **类型**: `function`
- **签名**: `(reservation: Pick<WaterInfoSliceReservation, "zoneGuid" | "viewId" | "deviceGeneration" | "resourceGroup">) => string`

### WaterInfoViewMode

- **类型**: `type`
- **签名**: `type WaterInfoViewMode = 'shared-zone' | 'view-local'`

### waterInfoWorldToUv

- **类型**: `function`
- **签名**: `(context: Pick<WaterInfoContext, "centerXZ" | "extentXZ">, worldXZ: Vec2) => Vec2`

### waterInfoZoneTransformSupported

- **类型**: `function`
- **签名**: `(matrix: readonly number[]) => boolean`

### WaterIntersection

- **类型**: `type`
- **签名**: `type WaterIntersection = 'none' | 'underwater' | 'possibly-intersecting'`

### WaterMaterialFamily

- **类型**: `interface`
- **签名**: `interface WaterMaterialFamily { guids; outputs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guids` | 是 | `Readonly<Record<WaterMaterialFamilyKey, string>>` |
| `outputs` | 是 | `Readonly<Record<string, MaterialAsset>>` |

### WaterMaterialFamilyKey

- **类型**: `type`
- **签名**: `type WaterMaterialFamilyKey = (typeof WATER_MATERIAL_FAMILY_KEYS)[number]`

### waterMaterialFamilySlots

- **类型**: `function`
- **签名**: `(family: Pick<WaterMaterialFamily, "guids">, type: "river" | "lake" | "ocean" | "custom") => Readonly<{ surfaceMaterialGuid: string; waterInfoMaterialGuid: string; lodMaterialGuid: string; underwater…`
- **说明**: Body slots keep independent material identities even when their roots are shared.

### WaterMaterialReferenceResolver

- **类型**: `type`
- **签名**: `type WaterMaterialReferenceResolver = (guid: string) => WaterMaterialResolution`

### WaterMaterialResolution

- **类型**: `type`
- **签名**: `type WaterMaterialResolution = | { readonly kind: 'unavailable' | 'invalid-kind'; } | { readonly kind: 'valid'; readonly asset: { readonly parent?: unknown; readonly surface?: { readonly model: strin…`

### WaterMaterialSlotName

- **类型**: `type`
- **签名**: `type WaterMaterialSlotName = | 'surface' | 'river-to-lake-transition' | 'river-to-ocean-transition' | 'water-info' | 'lod' | 'underwater-post-process'`

### WaterMaterialSlotStatus

- **类型**: `type`
- **签名**: `type WaterMaterialSlotStatus = { readonly slot: WaterMaterialSlotName; readonly guid: string; readonly reference: 'valid' | 'unavailable' | 'invalid-kind'; readonly material?: { readonly form: 'root'…`

### WaterMeshBodyInput

- **类型**: `type`
- **签名**: `type WaterMeshBodyInput = Readonly<{ guid: string; generation: number; type: 'river' | 'lake' | 'ocean' | 'custom'; visible: boolean; affectsWaterMesh: boolean; priority: number; materialKey: string;…`

### WaterMeshBucket

- **类型**: `type`
- **签名**: `type WaterMeshBucket = Readonly<{ materialKey: string; densityKey: number; densityIndex: number; instances: readonly WaterMeshTileInstance[]; mesh: MeshAsset; vertexCount: number; indexCount: number;…`

### WaterMeshBuildInput

- **类型**: `type`
- **签名**: `type WaterMeshBuildInput = Readonly<{ zoneGuid: string; zoneGeneration: number; originXZ: Vec2; extentM: Vec2; tileSizeM: number; tessellationFactor: number; lodScale: number; nearMesh?: 'gpu'; far?:…`

### waterMeshFlatFarBoundaryMask

- **类型**: `function`
- **签名**: `(instances: readonly WaterMeshTileInstance[], ownerGuid: string, ownerGeneration: number, waterYM: number, nearBounds: Readonly<{ minM: Vec2; maxM: Vec2; }>) => number`

### waterMeshFootprintDigest

- **类型**: `function`
- **签名**: `(source: WaterBodySourceAsset, footprint: Omit<NonNullable<WaterBodyGeometrySnapshot["waterMeshFootprint"]>, "digest">) => string`

### WaterMeshFrustumPlane

- **类型**: `type`
- **签名**: `type WaterMeshFrustumPlane = Readonly<{ normal: Vec3; distance: number }>`

### waterMeshGridTemplate

- **类型**: `function`
- **签名**: `(tessellationFactor: number, densityIndex: number, far: boolean) => Result<Readonly<{ mesh: MeshAsset; vertexCount: number; indexCount: number; }>, AssetError>`

### WaterMeshLayoutReceipt

- **类型**: `type`
- **签名**: `type WaterMeshLayoutReceipt = Readonly<{ schemaVersion: typeof WATER_MESH_INSTANCE_SCHEMA_VERSION; strideBytes: typeof WATER_MESH_INSTANCE_STRIDE_BYTES; offsets: Readonly<Record<string, number>>; byt…`

### WaterMeshOwnerDraw

- **类型**: `type`
- **签名**: `type WaterMeshOwnerDraw = Readonly<{ drawKey: string; ownerGuid: string; ownerGeneration: number; instances: readonly WaterMeshTileInstance[]; instanceBytes: Uint8Array; coverageBytes: Uint8Array; la…`

### WaterMeshOwnerRosterEntry

- **类型**: `type`
- **签名**: `type WaterMeshOwnerRosterEntry = Readonly<{ bodyGuid: string; bodyGeneration: number; zoneGuid: string; zoneGeneration: number; waterInfoFormat: 'rgba16float' | 'rgba32float'; }>`

### WaterMeshPolygon

- **类型**: `type`
- **签名**: `type WaterMeshPolygon = Readonly<{ outer: readonly Vec2[]; holes?: readonly (readonly Vec2[])[]; }>`

### WaterMeshTileInstance

- **类型**: `type`
- **签名**: `type WaterMeshTileInstance = Readonly<{ originXZ: Vec2; cameraRelativeXZ: Vec2; waveOriginOffsetXZ: Vec2; coverageRings?: readonly (readonly Vec2[])[]; sizeM: number; extentXZ: Vec2; ownerGuid: strin…`

### WaterMeshViewBuilder

- **类型**: `class`
- **签名**: `class WaterMeshViewBuilder { build() }`

### WaterMeshViewInput

- **类型**: `type`
- **签名**: `type WaterMeshViewInput = Readonly<{ viewId: string; observerM: Vec3; frustumPlanes?: readonly WaterMeshFrustumPlane[]; waterInfoBoundsXZ?: Readonly<{ minM: Vec2; maxM: Vec2 }>; occluded?: (bounds: R…`

### WaterMeshViewReceipt

- **类型**: `type`
- **签名**: `type WaterMeshViewReceipt = Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; treeDepth: number; leafCount: number; visibleLeafCount: number; selectedTileCount: number; farInstance…`

### WaterOceanPatch

- **类型**: `class`
- **签名**: `class WaterOceanPatch { create(), failure(), update(), bindNoiseRevision(), #hasVisualNormalDetailFft(), bindVisualNormalDetailNoiseRevision(), unavailableVisualNormalDetailFft(), bindNativeSourceTime() }`
- **说明**: One World owns the request, clock and receipts; Render alone owns its GPU resources.

### WaterOceanPatchFrame

- **类型**: `type`
- **签名**: `type WaterOceanPatchFrame = Readonly<{ recipe: OceanRecipe; generation: number; sequence: number; timeSeconds: number; nativeSourceStep?: number; nativeSourceTimeSeconds?: number; paused: boolean; re…`

### WaterOceanPatchInspection

- **类型**: `type`
- **签名**: `type WaterOceanPatchInspection = Readonly<{ recipeGuid: string; recipeVersion: string; generation: number; state: WaterOceanPatchState; timeSeconds: number; noiseRevision: number | null; visualNormal…`

### waterOceanPatchOutputNames

- **类型**: `function`
- **签名**: `(recipeGuid: string, worldIdentity: string) => Readonly<{ prefix: string; normal: `${string}-normal`; visualNormal: `${string}-visual-normal-detail`; materialNormal: `${string}-material-normal-histor…`

### WaterOceanPatchQueryProfileState

- **类型**: `type`
- **签名**: `type WaterOceanPatchQueryProfileState = Readonly<{ readonly recipeGuid: string; readonly recipeVersion: string; readonly generation: number; readonly algorithm: string; readonly resolution: number; r…`
- **说明**: Bounded live facts needed to declare the OceanPatch's optional query passes.

### WaterOceanPatchState

- **类型**: `type`
- **签名**: `type WaterOceanPatchState = | Readonly<{ status: 'disabled' | 'retired' }> | Readonly<{ status: 'initializing'; generation: number; allocation: 'initial-1x1' | 'resolution-requested'; requestedSize: …`

### WaterOceanPatchTextureReadback

- **类型**: `type`
- **签名**: `type WaterOceanPatchTextureReadback = Omit<WaterAdvancedTextureReadback, 'sourceFrame'> & Readonly<{ sourceFrame: Pick< WaterOceanPatchFrame, 'generation' | 'sequence' | 'timeSeconds' | 'nativeSource…`

### WaterOperationObserver

- **类型**: `interface`
- **签名**: `interface WaterOperationObserver { begin }`
- **说明**: Optional synchronous observer supplied by a host for actual Water work boundaries.

| 成员 | 必填 | 类型 |
|---|---|---|
| `begin` | 是 | `(operation: string) => { end(): void } \| undefined` |

### WaterOutputAvailability

- **类型**: `type`
- **签名**: `type WaterOutputAvailability = | 'unsupported' | 'not-requested' | 'zone-unbound' | 'ready' | 'stale'`

### WaterOutputReceipt

- **类型**: `type`
- **签名**: `type WaterOutputReceipt = Readonly<{ sourceVersion: string; sceneGeneration: number; outputGeneration: number; consumerGeneration: number; digest: string; }>`

### WaterOutputStatus

- **类型**: `type`
- **签名**: `type WaterOutputStatus = Readonly<Record<WaterDirtyKind, WaterOutputAvailability>>`

### WaterPackCookOptions

- **类型**: `type`
- **签名**: `type WaterPackCookOptions = Parameters<typeof cookWaterAsset>[1] & { readonly packageId?: PackageId; readonly readByGuid?: (guid: AssetGuidType) => Promise<Result<PackOutput, unknown>>; readonly body…`

### WaterPontoon

- **类型**: `type`
- **签名**: `type WaterPontoon = Readonly<{ id: string; radiusM: number; enabled: boolean; centerM: Vec3; coefficientPositionM: Vec3; anchor: 'relative' | 'socket'; previousWaterState?: Readonly<{ inWater: boolea…`

### WaterPontoonCoefficientDiagnostic

- **类型**: `type`
- **签名**: `type WaterPontoonCoefficientDiagnostic = Readonly<{ code: 'sprung-axis-singular'; axis: 'x' | 'z'; determinantM2: number; thresholdM2: 1e-14; }>`

### WaterPontoonCoefficientPoint

- **类型**: `type`
- **签名**: `type WaterPontoonCoefficientPoint = Readonly<{ id: string; enabled: boolean; anchor: WaterPontoon['anchor']; coefficientSpace: 'root-local' | 'socket-parent-local'; coefficientPositionM: Vec3; massFr…`

### WaterPontoonCoefficients

- **类型**: `type`
- **签名**: `type WaterPontoonCoefficients = Readonly<{ sourceSuccess: boolean; sourceStatus: 'computed' | 'not-invoked'; centerOfMassM: Vec3; centerPontoonsOnCOM: boolean; branch: 'unselected' | 'inactive' | 'si…`

### waterPontoonContact

- **类型**: `function`
- **签名**: `(pontoon: WaterPontoonTrace, dynamics: PhysicsBodyDynamics) => WaterSplashWakeEvent["contact"]`
- **说明**: The query and native pose belong to the force snapshot, before integration.

### WaterPontoonTrace

- **类型**: `type`
- **签名**: `type WaterPontoonTrace = Readonly<{ physicsStep: number; completedOverlapStep: number; fixedDeltaSeconds: number; fixedTimeSeconds: number; rootEntity: number; rootGeneration: number; pontoonId: stri…`

### WaterQuality

- **类型**: `type`
- **签名**: `type WaterQuality = 'Q0' | 'Q1' | 'Q2' | 'Q3' | 'Q4'`

### WaterQualityBudgetPolicy

- **类型**: `class`
- **签名**: `class WaterQualityBudgetPolicy { observe() }`
- **说明**: Explicit measured budget policy; no assumed hardware limit or one-frame oscillation.

### WaterQualityThresholds

- **类型**: `interface`
- **签名**: `interface WaterQualityThresholds { lowerBytes; upperBytes; consecutiveFrames }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lowerBytes` | 是 | `number` |
| `upperBytes` | 是 | `number` |
| `consecutiveFrames` | 是 | `number` |

### WaterQueryBodySnapshot

- **类型**: `type`
- **签名**: `type WaterQueryBodySnapshot = Pick< WaterBodySnapshot, | 'guid' | 'sceneGeneration' | 'asset' | 'worldMatrixM' | 'binding' | 'dependencies' | 'exclusionVolumes' >`

### WaterQueryField

- **类型**: `type`
- **签名**: `type WaterQueryField = 'location' | 'normal' | 'depth' | 'immersion' | 'velocity' | 'waves'`

### WaterQueryFlags

- **类型**: `const`
- **签名**: `Readonly<{ readonly None: 0; readonly ComputeLocation: number; readonly ComputeNormal: number; readonly ComputeVelocity: number; readonly ComputeDepth: number; readonly ComputeImmersionDepth: number;…`
- **说明**: Water query flags, independent of render and WaterInfo flags.

### WaterQueryFlagsValue

- **类型**: `type`
- **签名**: `type WaterQueryFlagsValue = number`

### waterQueryFootprintDigest

- **类型**: `function`
- **签名**: `(source: WaterBodySourceAsset, footprint: Omit<WaterBodyGeometrySnapshot["queryFootprint"], "digest">, cooked?: Pick<WaterBodyAsset, "oceanCenterM" | "geometryAuthoringWorldMatrixM">) => string`

### WaterQueryInput

- **类型**: `type`
- **签名**: `type WaterQueryInput = Readonly<{ positionM: Vec3; flags: WaterQueryFlagsValue; timeSeconds: number; nativePhysics?: Readonly<{ completedStep: number; timeSeconds: number }>; receiver?: WaterResidual…`

### waterQueryNeedsTerrain

- **类型**: `function`
- **签名**: `(snapshot: WaterBodySnapshot | undefined, input: WaterQueryInput) => boolean`

### WaterQueryResult

- **类型**: `type`
- **签名**: `type WaterQueryResult = Readonly<{ bodyGuid: string; bodyGeneration: number; adjustedFlags: WaterQueryFlagsValue; valid: ReadonlySet<WaterQueryField>; locationM?: Vec3; surfaceM?: Vec3; normalYUp?: V…`

### WaterQuerySource

- **类型**: `type`
- **签名**: `type WaterQuerySource = 'plane' | 'terrain' | 'spline' | 'baked' | 'exclusion'`

### waterQueryVolume

- **类型**: `function`
- **签名**: `(source: WaterBodySourceAsset) => Omit<WaterBodyGeometrySnapshot["queryVolume"], "digest">`

### waterQueryVolumeDigest

- **类型**: `function`
- **签名**: `(source: WaterBodySourceAsset, volume: Omit<WaterBodyGeometrySnapshot["queryVolume"], "digest">) => string`

### WaterRendererFacts

- **类型**: `interface`
- **签名**: `interface WaterRendererFacts { version; deviceGeneration; frameId; ready; noWaterSceneCopy; singleLayerOptics; waterSurfaceDepthNormalVelocity; waterSurfaceSsr, … (+14) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `deviceGeneration` | 是 | `number` |
| `frameId` | 是 | `number` |
| `ready` | 是 | `boolean` |
| `noWaterSceneCopy` | 是 | `boolean` |
| `singleLayerOptics` | 是 | `boolean` |
| `waterSurfaceDepthNormalVelocity` | 是 | `boolean` |
| `waterSurfaceSsr` | 是 | `boolean` |
| `captureSky` | 是 | `boolean` |
| `captureReflection` | 否 | `boolean` |
| `skyReflection` | 否 | `boolean` |
| `underwater` | 是 | `Readonly<{ available: boolean; active: boolean; execution: 'executed' \| 'inactive'; }>` |
| `waterInfo` | 是 | `Readonly<{ available: boolean; active: boolean; execution: 'produced' \| 'retained' \| 'inactive'; }>` |
| `gpuMesh` | 是 | `boolean` |
| `cpuMesh` | 是 | `boolean \| 'unavailable'` |
| `deferredLighting` | 是 | `boolean` |
| `fluidSimulation` | 否 | `boolean` |
| `advancedShallow` | 否 | `boolean` |
| `oceanFft` | 否 | `boolean` |
| `riverBake` | 否 | `boolean \| 'unavailable'` |
| `appearanceAdapter` | 否 | `Readonly<{ kind: 'flat-transparent' \| 'cpu-field'; composed: boolean; sourceVersion: string; }>` |
| `passes` | 是 | `readonly string[]` |

### WaterResidualQueryBinding

- **类型**: `type`
- **签名**: `type WaterResidualQueryBinding = Readonly<{ worldIdentity: string; bodyGuid: string; bodyGeneration: number; maximumAgeSeconds: number; }>`

### WaterResidualQueryDomain

- **类型**: `type`
- **签名**: `type WaterResidualQueryDomain = Readonly<{ resolution: number; centerXZ: readonly [number, number]; domainLengthM: number; baseHeightM: number; yawRadians: number; }>`

### WaterResidualQueryError

- **类型**: `type`
- **签名**: `type WaterResidualQueryError = Readonly<{ code: 'query-data-unavailable'; expected: string; hint: string; detail: Readonly<{ kind: 'local-residual'; reason: keyof typeof RESIDUAL_QUERY_REASONS; ageSe…`

### WaterResidualQueryField

- **类型**: `type`
- **签名**: `type WaterResidualQueryField = WaterResidualQueryRegion & WaterResidualQueryDomain & Readonly<{ binding: WaterResidualQueryBinding; recipeGuid: string; recipeVersion: string; patchGeneration: number;…`

### WaterResidualQueryReceiver

- **类型**: `type`
- **签名**: `type WaterResidualQueryReceiver = Readonly<{ entity: number; generation: number }>`

### WaterResidualQueryRegion

- **类型**: `type`
- **签名**: `type WaterResidualQueryRegion = Readonly<{ offset: readonly [number, number]; size: readonly [number, number]; }>`

### WaterResidualQueryResult

- **类型**: `type`
- **签名**: `type WaterResidualQueryResult = Result<WaterResidualQuerySample, WaterResidualQueryError>`

### WaterResidualQuerySample

- **类型**: `type`
- **签名**: `type WaterResidualQuerySample = Readonly<{ worldIdentity: string; bodyGuid: string; bodyGeneration: number; recipeGuid: string; recipeVersion: string; patchGeneration: number; deviceGeneration: numbe…`

### WaterResidualQuerySource

- **类型**: `type`
- **签名**: `type WaterResidualQuerySource = Readonly<{ binding: WaterResidualQueryBinding; domain: WaterResidualQueryDomain; field?: WaterResidualQueryField; }>`

### WaterRiverBakeCandidate

- **类型**: `interface`
- **签名**: `interface WaterRiverBakeCandidate { sourceKey; gridTextureSourceKey; normalTextureSourceKey; recipe; gridTexture; normalTexture }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |
| `gridTextureSourceKey` | 是 | `string` |
| `normalTextureSourceKey` | 是 | `string` |
| `recipe` | 是 | `BakedRecipe` |
| `gridTexture` | 是 | `TextureAsset` |
| `normalTexture` | 是 | `TextureAsset` |

### waterRiverBakeGeometryProjectionHash

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset) => string | undefined`
- **说明**: Stable semantic identity for the River geometry and query facts carried by a Bake.

### WaterRiverBakeLoadedTexture

- **类型**: `type`
- **签名**: `type WaterRiverBakeLoadedTexture = Readonly<{ readonly kind: 'loaded-texture-asset'; readonly handle: number; readonly guid: string; readonly revision: number; readonly asset: TextureAsset; }>`
- **说明**: One loaded Pack texture snapshot and its Runtime owner identity/revision.

### WaterRiverBakeLoadedTextures

- **类型**: `type`
- **签名**: `type WaterRiverBakeLoadedTextures = | Readonly<{ readonly version: 'water-river-bake/1'; readonly grid: WaterRiverBakeLoadedTexture; }> | Readonly<{ readonly version: 'water-river-bake/2'; readonly g…`

### WaterSimulationRecipeAsset

- **类型**: `type`
- **签名**: `type WaterSimulationRecipeAsset = WaterSimulationRuntimeAsset`

### waterSimulationRecipeContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<WaterPayload<"water-simulation-recipe">, "water-simulation-recipe">`

### WaterSimulationRecipeSourceAsset

- **类型**: `type`
- **签名**: `type WaterSimulationRecipeSource = { readonly kind: 'water-simulation-recipe' } & ( | WaterFluidSimulationSource | WaterAdvancedSimulationSource )`

### WaterSnapshotLease

- **类型**: `type`
- **签名**: `type WaterSnapshotLease = Readonly<{ snapshot: WaterBodySnapshot }>`

### waterSolverBodySnapshot

- **类型**: `function`
- **签名**: `(body: WaterBodySnapshot, terrainEntities: readonly number[], groundGeneration: number, localResidual?: WaterResidualQuerySource) => WaterSolverBodySnapshot`
- **说明**: Only detached Water POD enters the worker; native world bytes travel through the backend separately.

### WaterSolverBodySnapshot

- **类型**: `type`
- **签名**: `type WaterSolverBodySnapshot = Readonly<{ entity: number; body: WaterQueryBodySnapshot; terrainEntities: readonly number[]; groundGeneration: number; localResidual?: WaterResidualQuerySource; }>`

### WaterSplashWakeEvent

- **类型**: `type`
- **签名**: `type WaterSplashWakeEvent = Readonly<{ sourcePhysicsStep: number; queryTimeSeconds: number; fixedDeltaSeconds: number; rootEntity: number; rootGeneration: number; pontoonId: string; bodyGuid?: string…`

### WaterSplineInterpolationMode

- **类型**: `type`
- **签名**: `type WaterSplineInterpolationMode = NonNullable<WaterSplinePoint['interpolationMode']>`

### WaterSplineMetadataField

- **类型**: `type`
- **签名**: `type WaterSplineMetadataField = keyof WaterSplineMetadataDefaults`

### WaterSplinePoint

- **类型**: `type`
- **签名**: `type WaterSplinePoint = WaterBodyAsset['spline']['points'][number]`

### WaterSplinePointInput

- **类型**: `type`
- **签名**: `type WaterSplinePointInput = Omit< Partial<WaterSplinePoint>, 'positionM' | 'arriveTangentM' | 'leaveTangentM' | 'up' > & Pick<WaterSplinePoint, 'positionM' | 'arriveTangentM' | 'leaveTangentM' | 'up…`

### waterSplineSample

- **类型**: `function`
- **签名**: `(snapshot: WaterQueryBodySnapshot, positionM: Vec3) => Readonly<{ key: number; positionM: Vec3; tangent: Vec3; speedMps: number; }> | undefined`
- **说明**: Current accepted world spline geometry for the synchronous River force owner.

### WaterSubfeature

- **类型**: `type`
- **签名**: `type WaterSubfeature = | 'gpu-mesh' | 'async-buoyancy' | 'fluid-simulation' | 'advanced-shallow' | 'river-bake' | 'ocean-fft'`

### WaterSurfaceSourceDescriptor

- **类型**: `type`
- **签名**: `type WaterSurfaceSourceDescriptor = Readonly<{ readonly bodyGuid: string; readonly bodyBindingGeneration: number; readonly sourceBodyGeneration: number; readonly source: 'live' | 'baked'; readonly so…`
- **说明**: CPU-only source identity/domain; renderer handles stay in Render and host owners.

### WaterSystem

- **类型**: `class`
- **签名**: `class WaterSystem { setMeshEdgeOverlayEnabled(), meshEdgeOverlayEnabled(), buildLiveZoneMeshViews(), zoneSnapshots(), #blockingBake(), #buildAdmittedBody(), mountBody(), #validateReloadRetained() }`
- **说明**: Scene-local CPU owner.

### WaterTerrainQueryResolver

- **类型**: `type`
- **签名**: `type WaterTerrainQueryResolver = ( body: WaterQueryBodySnapshot, ground: WaterZoneGroundQuerySnapshot | undefined, positionM: readonly [number, number, number], ) => WaterTerrainQuerySample | undefin…`

### WaterTerrainQuerySample

- **类型**: `type`
- **签名**: `type WaterTerrainQuerySample = Readonly<{ heightM: number; providerGuid: string; providerVersion: number; zoneGeneration: number; groundGeneration: number; }>`

### WaterViewAudioTransition

- **类型**: `interface`
- **签名**: `interface WaterViewAudioTransition { viewId; traceGeneration; underwater; immersionDepthM }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `traceGeneration` | 是 | `number` |
| `underwater` | 是 | `boolean` |
| `immersionDepthM` | 是 | `number` |

### WaterViewCandidate

- **类型**: `interface`
- **签名**: `interface WaterViewCandidate { bodyGuid; bodyGeneration; colliderId; hasWaves; overlapMaterialPriority; outcome; query?; queryError? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bodyGuid` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `colliderId` | 是 | `number` |
| `hasWaves` | 是 | `boolean` |
| `overlapMaterialPriority` | 是 | `number` |
| `outcome` | 是 | `'selected' \| 'accepted' \| WaterViewRejection` |
| `query` | 否 | `WaterQueryResult` |
| `queryError` | 否 | `WaterError` |

### WaterViewError

- **类型**: `type`
- **签名**: `type WaterViewError = Readonly<{ code: 'water-view-input-invalid' | 'water-view-sweep-unavailable' | 'water-view-sweep-failed'; expected: string; hint: string; detail: Readonly<{ field: string; cause…`

### WaterViewInput

- **类型**: `interface`
- **签名**: `interface WaterViewInput { viewId; traceGeneration; positionM; timeSeconds; nearPlaneCornerDistanceM; postProcessEnabled? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `traceGeneration` | 是 | `number` |
| `positionM` | 是 | `Vec3` |
| `timeSeconds` | 是 | `number` |
| `nearPlaneCornerDistanceM` | 是 | `number` |
| `postProcessEnabled` | 否 | `boolean` |

### WaterViewRejection

- **类型**: `type`
- **签名**: `type WaterViewRejection = | 'not-water' | 'not-rendered' | 'missing-post-process' | 'query-failed' | 'excluded' | 'lower-surface' | 'outside-tolerance'`

### WaterViewSelectionInput

- **类型**: `interface`
- **签名**: `interface WaterViewSelectionInput { view; sceneGeneration; bodies; collisionFilterMask; isBodyRendered?; physics; queryBody }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `WaterViewInput` |
| `sceneGeneration` | 是 | `number` |
| `bodies` | 是 | `readonly WaterBodySnapshot[]` |
| `collisionFilterMask` | 是 | `number` |
| `isBodyRendered` | 否 | `(body: WaterBodySnapshot) => boolean` |
| `physics` | 是 | `Pick<PhysicsWorld, 'sweepSphereAll'> \| undefined` |
| `queryBody` | 是 | `( bodyGuid: string, query: WaterQueryInput, ) => Result<WaterQueryResult, WaterError>` |

### WaterViewState

- **类型**: `interface`
- **签名**: `interface WaterViewState { viewId; traceGeneration; sceneGeneration; trace; candidates; selectedBody?; selectedBodyGeneration?; intersection, … (+4) }`
- **说明**: Independent consumers share one selection receipt, never one underwater boolean.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `traceGeneration` | 是 | `number` |
| `sceneGeneration` | 是 | `number` |
| `trace` | 是 | `Readonly<{ coarse: readonly SphereSweepHit[]; precise: readonly SphereSweepHit[]; usedPrecise: bool…` |
| `candidates` | 是 | `readonly WaterViewCandidate[]` |
| `selectedBody` | 否 | `string` |
| `selectedBodyGeneration` | 否 | `number` |
| `intersection` | 是 | `WaterIntersection` |
| `visualPpActive` | 是 | `boolean` |
| `immersionDepthM` | 是 | `number` |
| `audioUnderwater` | 是 | `boolean` |
| `postProcess` | 否 | `Readonly<{ materialGuid: string; enabled: boolean; priority: number; blendRadiusM: number; blendWei…` |

### WaterVisualContact

- **类型**: `interface`
- **签名**: `interface WaterVisualContact { kind; sourceIdentity; sourcePhysicsStep; queryTimeSeconds; rootEntity; rootGeneration; probeId; bodyGuid, … (+4) }`
- **说明**: Confirmed CPU query contact; this does not represent a force or GPU fluid sample.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'visual-probe'` |
| `sourceIdentity` | 是 | `string` |
| `sourcePhysicsStep` | 是 | `number` |
| `queryTimeSeconds` | 是 | `number` |
| `rootEntity` | 是 | `number` |
| `rootGeneration` | 是 | `number` |
| `probeId` | 是 | `string` |
| `bodyGuid` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `phase` | 是 | `'contact'` |
| `coverage` | 是 | `number` |
| `contact` | 是 | `Extract<WaterSplashWakeEvent['contact'], { kind: 'water-plane-intersection' }>` |

### WaterVisualContactState

- **类型**: `interface`
- **签名**: `interface WaterVisualContactState { roots; contacts; failures }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `roots` | 是 | `readonly Readonly<{ rootEntity: number; rootGeneration: number; sourceIdentity: string; }>[]` |
| `contacts` | 是 | `readonly WaterVisualContact[]` |
| `failures` | 是 | `readonly Readonly<{ entity: number; code: \| 'water-contact-probes-invalid' \| 'water-contact-body-un…` |

### waterWaveDepthAttenuation

- **类型**: `function`
- **签名**: `(depthM: number, depthMaskM: number) => number`

### WaterWaveGenerator

- **类型**: `type`
- **签名**: `type WaterWaveGenerator = ( source: WaterWaveGeneratorInput, ) => Result<readonly WaterWaveSource[], WaterError>`

### WaterWaveGeneratorInput

- **类型**: `type`
- **签名**: `type WaterWaveGeneratorInput = Extract< WaterWaveSetSource['waveSource'], { readonly kind: 'generated' } >`

### WaterWaveGeneratorRegistry

- **类型**: `class`
- **签名**: `class WaterWaveGeneratorRegistry { register(), resolve() }`

### WaterWaveImpulse

- **类型**: `type`
- **签名**: `type WaterWaveImpulse = Readonly<{ positionXZ: readonly [number, number]; radiusM: number; velocityImpulseMps: number; timeSeconds: number; sourceReceiver?: WaterResidualQueryReceiver; }>`
- **说明**: A zero-volume localized vertical-velocity impulse, evolved by the gravity-wave field.

### WaterWaveQueryInfo

- **类型**: `type`
- **签名**: `type WaterWaveQueryInfo = Readonly<{ timeSeconds: number; heightM: number; maxHeightM: number; attenuation: number; normalYUp: Vec3; }>`

### WaterWaveSetAsset

- **类型**: `type`
- **签名**: `type WaterWaveSetAsset = WaterWaveSetRuntimeAsset`

### waterWaveSetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<WaterWaveSetAsset, "water-wave-set">`

### WaterWaveSetSourceAsset

- **类型**: `type`
- **签名**: `type WaterWaveSetSource = { readonly kind: 'water-wave-set'; readonly waveSource: | { readonly kind: 'generated'; readonly seed: number; readonly generatorId: string; readonly generatorVersion: strin…`

### WaterWaveSource

- **类型**: `type`
- **签名**: `type WaterWaveSource = { readonly directionXZ: WaterVec2; readonly wavelengthM: number; readonly amplitudeM: number; readonly steepness: number; }`

### WaterWaveUploadBody

- **类型**: `type`
- **签名**: `type WaterWaveUploadBody = Readonly<{ worldId: number; worldIdentity: string; bodyGuid: string; waveSetGuid?: string; bodyGeneration: number; zoneGeneration: number; waveSet: CookedGerstnerWaveSet; t…`

### WaterWaveUploadPlan

- **类型**: `type`
- **签名**: `type WaterWaveUploadPlan = Readonly<{ bodyData: readonly WaterBodyData[]; waves: readonly CookedGerstnerWave[]; bodyBuffer: Uint8Array; waveBuffer: Uint8Array; bodyIndices: ReadonlyMap<string, number…`

### WaterWaveUploadSnapshotContext

- **类型**: `type`
- **签名**: `type WaterWaveUploadSnapshotContext = Readonly<{ worldId: number; worldIdentity: string; timeSeconds: number; previousTimeSeconds: number; heightSource: WaterBodyHeightSourceMode; dynamicBoundsCenter…`

### waterWorldInertiaTorque

- **类型**: `function`
- **签名**: `(dynamics: PhysicsBodyDynamics, angularAcceleration: Vec3) => Vec3`

### WaterZoneAsset

- **类型**: `type`
- **签名**: `type WaterZoneAsset = WaterZoneRuntimeAsset`

### WaterZoneBinding

- **类型**: `type`
- **签名**: `type WaterZoneBinding = | { readonly kind: 'bound'; readonly zoneGuid: string; readonly zoneGeneration: number; readonly worldMatrixM: readonly number[]; } | { readonly kind: 'zone-unbound'; readonly…`

### waterZoneContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<WaterZoneSource, "water-zone">`

### WaterZoneEnumerator

- **类型**: `type`
- **签名**: `type WaterZoneEnumerator = () => readonly { readonly guid: string; readonly generation: number; readonly asset: WaterZoneAsset; }[]`

### WaterZoneGroundQuerySnapshot

- **类型**: `type`
- **签名**: `type WaterZoneGroundQuerySnapshot = Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly pending: boolean; readonly providers: readonly Readonl…`
- **说明**: Metadata-only view used by the internal high-frequency terrain query resolver.

### WaterZoneGroundSnapshot

- **类型**: `type`
- **签名**: `type WaterZoneGroundSnapshot = Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly WaterZoneTerrainProviderInput[]; readon…`
- **说明**: Zone-owned, intersecting Landscape inputs consumed by WaterInfo ground capture.

### WaterZoneMeshPublication

- **类型**: `type`
- **签名**: `type WaterZoneMeshPublication = Readonly<{ zoneGuid: string; zoneGeneration: number; waterInfoFormat: 'rgba16float' | 'rgba32float'; viewId: string; publicationGeneration: number; sourceGenerations: …`

### WaterZoneResolver

- **类型**: `type`
- **签名**: `type WaterZoneResolver = (guid: string) => | { readonly generation: number; readonly worldMatrixM?: readonly number[]; readonly asset?: WaterZoneAsset; } | undefined`

### WaterZoneSnapshot

- **类型**: `type`
- **签名**: `type WaterZoneSnapshot = Readonly<{ guid: string; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneAsset; }>`

### WaterZoneSourceAsset

- **类型**: `type`
- **签名**: `type WaterZoneSource = { readonly kind: 'water-zone'; readonly extentM: { readonly spanXM: number; readonly spanZM: number }; readonly tileSizeM: number; readonly tessellationFactor: number; readonly…`

### WaterZoneTerrainProviderInput

- **类型**: `type`
- **签名**: `type WaterZoneTerrainProviderInput = Readonly<{ readonly entity: number; readonly terrainGuid: string; readonly terrainVersion: number; readonly worldMatrixM: readonly number[]; readonly boundsXZ: Re…`

### WaterZoneViewWindow

- **类型**: `type`
- **签名**: `type WaterZoneViewWindow = Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; sourceGeneration: number; centerM: readonly [number, number, number]; centerXZ: readonly [number, numbe…`
