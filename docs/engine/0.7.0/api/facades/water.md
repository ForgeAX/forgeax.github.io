# @forgeax/engine/water

> ForgeAX Engine 0.7.0 · Tier: `game` · 349 exports

```ts
import { ... } from '@forgeax/engine/water';
```

## Exports

### activeWaterFoamMaterialInput

- **Kind**: `function`
- **Signature**: `(input: WaterFoamMaterialInput) => WaterFoamMaterialInput`
- **Summary**: Disabling one producer only retires its binding.

### applyWaterBrushTerrainReadback

- **Kind**: `function`
- **Signature**: `(base: TerrainSource, manifest: WaterBrushTerrainManifest, readback: WaterBrushTerrainReadback) => Result<TerrainSource, WaterError>`
- **Summary**: Resample GPU height/weight readback at TerrainSource vertex positions using the manifest's pixel-center map.

### buildRiverPhysicsCandidateInput

- **Kind**: `function`
- **Signature**: `(input: { entity: number; sourceKey: string; revision: number; segments: readonly RiverSegmentGeometry[]; }) => Result<DerivedPhysicsCandidateInput, AssetError>`

### buildWaterBodyGeometry

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, options?: WaterBodyGeometryOptions) => Result<WaterBodyGeometry, AssetError>`

### buildWaterBrushTerrainManifest

- **Kind**: `function`
- **Signature**: `(recipe: WaterBrushRecipeAsset, inputs: WaterBrushManifestInputs) => Result<WaterBrushTerrainManifest, WaterError>`
- **Summary**: Build deterministic, RHI-independent cache/layout inputs for the Render executor.

### buildWaterMaterialFamily

- **Kind**: `function`
- **Signature**: `(packageId: PackageId, prefix?: string, values?: Readonly<Record<string, MaterialValue>>) => WaterMaterialFamily`
- **Summary**: Ordinary root/child assets with consumer-authored Pack texture references.

### buildWaterMeshView

- **Kind**: `function`
- **Signature**: `(input: WaterMeshBuildInput, view: WaterMeshViewInput) => Result<WaterMeshViewReceipt, AssetError>`

### buildWaterPackOutputs

- **Kind**: `function`
- **Signature**: `(sources: Readonly<Record<string, unknown>>, options?: WaterPackCookOptions) => Promise<Result<PackOutputMap, WaterError>>`
- **Summary**: Cook Water assets and their GUID-linked geometry outputs in one Pack build map.

### buildWaterPhysicsCandidateInput

- **Kind**: `function`
- **Signature**: `(input: WaterPhysicsCandidateInput) => Result<DerivedPhysicsCandidateInput & { readonly inputDigest: string; }, AssetError>`
- **Summary**: Build a single Physics-owned candidate, with exclusions applied as exact convex half-space differences.

### buildWaterWaveUploadBody

- **Kind**: `function`
- **Signature**: `(snapshot: WaterBodySnapshot, context: WaterWaveUploadSnapshotContext) => Result<WaterWaveUploadBody, WaterError>`

### buildWaterWaveUploadPlan

- **Kind**: `function`
- **Signature**: `(bodies: readonly WaterWaveUploadBody[]) => Result<WaterWaveUploadPlan, WaterError>`

### composeWaterQueryResidual

- **Kind**: `function`
- **Signature**: `(result: WaterQueryResult, input: WaterQueryInput, source: WaterResidualQuerySource | undefined) => Result<WaterQueryResult, WaterError>`
- **Summary**: Matches shallowSampleCells and shallowComposeNormal, including the original four-cell edge.

### computeWaterPontoonCoefficients

- **Kind**: `function`
- **Signature**: `(pontoons: readonly WaterPontoon[], comM: Vec3, centerOnCOM?: boolean) => Result<WaterPontoonCoefficients, WaterBuoyancyError>`

### CookedGerstnerWave

- **Kind**: `type`
- **Signature**: `type CookedGerstnerWave = Readonly<{ directionXZ: Vec2; amplitudeM: number; wavelengthM: number; steepness: number; kPerM: number; omegaPerSec: number; gpuQ: number; cpuQM: number; maxHeightM: number…`

### CookedGerstnerWaveSet

- **Kind**: `type`
- **Signature**: `type CookedGerstnerWaveSet = Readonly<{ inputDigest: string; waves: readonly CookedGerstnerWave[]; depthMaskM: number; maxWaveHeightM: number; timeSource: WaterWaveSetAsset['timeSource']; }>`

### cookGerstnerWaveSet

- **Kind**: `function`
- **Signature**: `(asset: WaterWaveSetAsset) => Result<CookedGerstnerWaveSet, WaterError>`

### cookWaterAsset

- **Kind**: `function`
- **Signature**: `(source: unknown, options?: { readonly waveGenerators?: WaterWaveGeneratorRegistry; readonly generateWaves?: WaterWaveGenerator; }) => Result<CookedWaterAsset, WaterError>`

### cookWaterBodySource

- **Kind**: `function`
- **Signature**: `(source: WaterBodySourceAsset) => Result<WaterBodyAsset, WaterError>`

### cookWaterBrushRecipeSource

- **Kind**: `function`
- **Signature**: `(source: WaterBrushRecipeSource) => Result<WaterBrushRecipeAsset, WaterError>`

### cookWaterSimulationRecipeSource

- **Kind**: `function`
- **Signature**: `(source: WaterSimulationRecipeSource) => Result<WaterSimulationRecipeAsset, WaterError>`

### cookWaterWaveSetSource

- **Kind**: `function`
- **Signature**: `(source: WaterWaveSetSource, generators?: WaterWaveGeneratorRegistry | WaterWaveGenerator) => Result<WaterWaveSetAsset, WaterError>`

### cookWaterZoneSource

- **Kind**: `function`
- **Signature**: `(source: WaterZoneSourceAsset) => Result<WaterZoneAsset, WaterError>`

### createWaterCapabilityReport

- **Kind**: `function`
- **Signature**: `(input: WaterCapabilityRequest) => WaterCapabilityReport`
- **Summary**: No backend-name inference, cross-configuration evidence reuse, or implicit mechanism fallback.

### createWaterInfoContext

- **Kind**: `function`
- **Signature**: `(input: WaterInfoContextInput, reservation: WaterInfoSliceReservation) => WaterInfoContext | undefined`

### createWaterSplineDistanceSampler

- **Kind**: `function`
- **Signature**: `(spline: WaterBodyAsset["spline"], bodyWorldMatrixM?: readonly number[]) => Readonly<{ lengthM: number; sampleAtDistanceM(distanceM: number): WaterSplinePoint; }>`
- **Summary**: Spline distance table: ten linear entries over the five-point segment integral.

### createWaterZoneViewWindow

- **Kind**: `function`
- **Signature**: `(zone: WaterZoneSnapshot, viewId: string, positionM: ArrayLike<number>, sourceGeneration: number, previous?: WaterZoneViewWindow) => WaterZoneViewWindow`
- **Summary**: The dynamic diameter controls horizontal hysteresis; truncate tile ratios before power-of-two rounding.

### decodeWaterInfoGroundHeight

- **Kind**: `function`
- **Signature**: `(sample: readonly [number, number, number, number], context: Pick<WaterInfoContext, "groundYMinM" | "waterYMaxM">) => number`

### decodeWaterInfoHeight

- **Kind**: `function`
- **Signature**: `(sample: readonly [number, number, number, number], context: Pick<WaterInfoContext, "waterYMinM" | "waterYMaxM" | "groundYMinM">) => number`

### decodeWaterInfoVelocity

- **Kind**: `function`
- **Signature**: `(sample: readonly [number, number, number, number], maxVelocityMPerSec: number) => Vec2`

### decodeWaterRiverBake

- **Kind**: `function`
- **Signature**: `(recipe: BakedRecipe, loadedTextures: WaterRiverBakeLoadedTextures) => Result<WaterBakedQueryGrid, { readonly code: "water-river-bake-invalid"; readonly expected: string; readonly hint: string; }>`
- **Summary**: Cold reload uses the exact same admitted recipe/texture bytes as first publication.

### decodeWaterSolverOutput

- **Kind**: `function`
- **Signature**: `(output: PhysicsSolverOutput) => Result<WaterBuoyancyStep, WaterBuoyancyFailure>`

### deleteWaterSplinePoint

- **Kind**: `function`
- **Signature**: `(points: readonly WaterSplinePoint[], index: number, closed?: boolean) => Result<readonly WaterSplinePoint[], AssetError>`

### duplicateWaterSplinePoint

- **Kind**: `function`
- **Signature**: `(points: readonly WaterSplinePoint[], index: number) => Result<readonly WaterSplinePoint[], AssetError>`

### duplicateWaterSplinePointInSpline

- **Kind**: `function`
- **Signature**: `(spline: WaterBodyAsset["spline"], index: number) => Result<readonly WaterSplinePoint[], AssetError>`
- **Summary**: Duplicate a point while retaining the spline's interpolation contract.

### encodeWaterSolverSnapshot

- **Kind**: `function`
- **Signature**: `(snapshot: WaterBuoyancySolverSnapshot) => Readonly<{ payload: Uint8Array; snapshotHash: string; }>`

### estimateWaterResourceBudget

- **Kind**: `function`
- **Signature**: `(resources: readonly WaterBudgetResource[]) => Result<Readonly<{ unit: "logical-descriptor-bytes"; physicalVram: "unmeasured"; gpuMilliseconds: "unmeasured"; activeBytes: number; candidateBytes: numb…`
- **Summary**: Logical descriptor bytes, including concurrent generations.

### evaluateGerstnerWavesCpuFull

- **Kind**: `function`
- **Signature**: `(input: Parameters<typeof evaluateGerstnerWavesGpuForward>[0]) => GerstnerEvaluation`

### evaluateGerstnerWavesCpuSimple

- **Kind**: `function`
- **Signature**: `(input: Parameters<typeof evaluateGerstnerWavesGpuForward>[0]) => number`

### evaluateGerstnerWavesGpuForward

- **Kind**: `function`
- **Signature**: `(input: { readonly waves: readonly CookedGerstnerWave[]; readonly positionXZ: Vec2; readonly timeSeconds: number; readonly depthM: number; readonly depthMaskM: number; }) => GerstnerEvaluation`

### fixupWaterSpline

- **Kind**: `function`
- **Signature**: `(points: readonly WaterSplinePointInput[], defaults?: Partial<WaterSplineMetadataDefaults>) => readonly WaterSplinePoint[]`

### flattenSplineSegments

- **Kind**: `function`
- **Signature**: `(segments: readonly (readonly WaterSplinePoint[])[], closed: boolean) => WaterSplinePoint[]`

### GerstnerEvaluation

- **Kind**: `type`
- **Signature**: `type GerstnerEvaluation = Readonly<{ displacementM: Vec3; normalYUp: Vec3; velocityMPerSec: Vec3; }>`

### insertWaterSplinePoint

- **Kind**: `function`
- **Signature**: `(points: readonly WaterSplinePoint[], index: number, t: number, closed?: boolean, defaults?: Partial<WaterSplineMetadataDefaults>) => Result<readonly WaterSplinePoint[], AssetError>`

### insertWaterSplinePointInSpline

- **Kind**: `function`
- **Signature**: `(spline: WaterBodyAsset["spline"], index: number, t: number, defaults?: Partial<WaterSplineMetadataDefaults>) => Result<readonly WaterSplinePoint[], AssetError>`
- **Summary**: Insert by sampling the versioned curve, then recompute automatic tangents.

### interpolateWaterSplineRotation

- **Kind**: `function`
- **Signature**: `(a: WaterSplinePoint, b: WaterSplinePoint, t: number) => WaterQuat | undefined`

### isWaterBakedSourceAvailable

- **Kind**: `function`
- **Signature**: `(descriptors: Uint8Array, bodyIndex: number) => boolean`

### isWaterResidualQueryError

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is WaterResidualQueryError`

### isWaterResidualQueryReceiver

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is WaterResidualQueryReceiver`

### isWaterResidualQuerySample

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is WaterResidualQuerySample`

### isWaterResidualQuerySource

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is WaterResidualQuerySource`
- **Summary**: Shared wire admission for the bounded detached Worker source.

### migrateLegacyWaterSplineMetadataDefaults

- **Kind**: `function`
- **Signature**: `(spline: WaterBodyAsset["spline"], legacySchema: "2.0.0") => WaterBodyAsset["spline"]`

### packCookedGerstnerWaves

- **Kind**: `function`
- **Signature**: `(waves: readonly CookedGerstnerWave[]) => Uint8Array`

### packWaterBodyData

- **Kind**: `function`
- **Signature**: `(rows: readonly WaterBodyData[]) => Uint8Array`

### prepareWaterFluidFrame

- **Kind**: `function`
- **Signature**: `(input: WaterFluidInstanceInput, simulationGeneration: number, timeSeconds: number, deviceGeneration: number, sourceFrame: number, pendingImpulses: readonly WaterFluidQueuedImpulse[], submitted?: Wat…`
- **Summary**: The same transition runs at extraction and at the receiving render submission.

### prepareWaterRiverBake

- **Kind**: `function`
- **Signature**: `(simulation: WaterAdvancedSimulation, packageId: PackageId) => Result<WaterRiverBakeCandidate, WaterAdvancedError>`
- **Summary**: Create ordinary Pack outputs only from a current, completed GPU capture.

### processWaterBuoyancySolverTask

- **Kind**: `function`
- **Signature**: `(task: PhysicsSolverTask, context: PhysicsSolverStepContext) => Result<Uint8Array, PhysicsFixedError>`
- **Summary**: Runs in the solver worker before native integration of this fixed step.

### propagateWaterSplineDefaultValue

- **Kind**: `function`
- **Signature**: `(points: readonly WaterSplinePoint[], field: WaterSplineMetadataField, oldDefault: number, newDefault: number) => readonly WaterSplinePoint[]`
- **Summary**: Only points still carrying the old curve default follow a default change.

### queryWaterBodySnapshot

- **Kind**: `function`
- **Signature**: `(snapshot: WaterQueryBodySnapshot | undefined, input: WaterQueryInput, terrainSample?: WaterTerrainQuerySample, mode?: "synchronous" | "solver-safe", observe?: WaterOperationObserver) => Result<Water…`

### residualQueryFailure

- **Kind**: `function`
- **Signature**: `(reason: WaterResidualQueryError["detail"]["reason"], detail?: Pick<WaterResidualQueryError["detail"], "ageSeconds" | "maximumCellsPerAxis">) => WaterResidualQueryError`

### resolveWaterSplineMetadataDefaults

- **Kind**: `function`
- **Signature**: `(defaults?: Partial<WaterSplineMetadataDefaults>) => WaterSplineMetadataDefaults`

### resolveWaterSplinePoints

- **Kind**: `function`
- **Signature**: `(spline: WaterBodyAsset["spline"]) => readonly WaterSplinePoint[]`
- **Summary**: Versioned splines default to curve mode; unversioned Packs retain authored Hermite tangents.

### RiverSegmentGeometry

- **Kind**: `type`
- **Signature**: `type RiverSegmentGeometry = Readonly<{ controlPointIndex: number; start: WaterSplinePoint; end: WaterSplinePoint; samples: readonly WaterSplinePoint[]; forwardAxis: 'x'; splineUpDir: Vec3; smoothInte…`

### riverSplineCollisionConvexes

- **Kind**: `function`
- **Signature**: `(a: WaterSplinePoint, b: WaterSplinePoint) => readonly Float32Array[]`

### rotateWaterVector

- **Kind**: `function`
- **Signature**: `(q: PhysicsBodyDynamics["rotation"], v: Vec3) => Vec3`

### sampleSplineSegments

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, toleranceM: number, bodyWorldMatrixM?: readonly number[]) => WaterSplinePoint[][]`

### selectWaterBrushCacheInput

- **Kind**: `function`
- **Signature**: `<T>(actorPass: Pick<WaterBrushActorPassPlan, "jumpFloodCacheSelectedTarget">, targets: Readonly<{ "jump-flood-a": T; "jump-flood-b": T; }>) => T`
- **Summary**: Select the distance-field cache input, which can differ from the last target written.

### selectWaterView

- **Kind**: `function`
- **Signature**: `(input: WaterViewSelectionInput) => Result<WaterViewState, WaterViewError>`
- **Summary**: Water view selection in meters and Y-up.

### SIMPLE_GERSTNER_WAVE_GENERATOR_ID

- **Kind**: `const`
- **Signature**: `"forgeax.gerstner.simple"`

### SIMPLE_GERSTNER_WAVE_GENERATOR_VERSION

- **Kind**: `const`
- **Signature**: `"1"`

### SimpleGerstnerWaveGeneratorConfig

- **Kind**: `type`
- **Signature**: `type SimpleGerstnerWaveGeneratorConfig = Readonly<{ count: number; randomness: number; wavelengthMinM: number; wavelengthMaxM: number; wavelengthFalloff: number; amplitudeMinM: number; amplitudeMaxM:…`

### snapshotWaterBakedQueryGrid

- **Kind**: `function`
- **Signature**: `(grid: WaterBakedQueryGrid) => WaterBakedQueryGrid`
- **Summary**: Deep snapshot the authored grid while retaining only complete, valid source lineage.

### snapshotWaterBakedQueryLineage

- **Kind**: `function`
- **Signature**: `(value: unknown) => WaterBakedQueryLineage | undefined`
- **Summary**: Copy only the closed River Bake identity fields when the optional identity is complete.

### sphericalCapVolumeM3

- **Kind**: `function`
- **Signature**: `(radiusM: number, immersionM: number) => number`

### stepWaterBuoyancy

- **Kind**: `function`
- **Signature**: `(input: Readonly<{ physics: Pick<PhysicsWorld, "applyBodyForceAtPoint" | "applyBodyTorque">; water: Pick<WaterSystem, "queryBody">; dynamics: PhysicsBodyDynamics; overlaps: PhysicsSensorOverlaps; pon…`

### validateWaterAsset

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<WaterAsset, WaterError>`

### validateWaterRuntimeAsset

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<CookedWaterAsset, WaterError>`

### validateWaterRuntimeBody

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<WaterBodyAsset, WaterError>`

### validWaterFluidConfiguration

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is WaterFluidRecipe`
- **Summary**: Source admission is shared by Pack decoding and live Scene configuration.

### Vec2

- **Kind**: `type`
- **Signature**: `type Vec2 = readonly [number, number]`

### Vec3

- **Kind**: `type`
- **Signature**: `type Vec3 = readonly [number, number, number]`

### WATER_BAKED_DESCRIPTOR_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `48`

### WATER_BODY_DATA_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `128`

### WATER_BRUSH_REQUIRED_SHADER_VERSIONS

- **Kind**: `const`
- **Signature**: `readonly ["capture", "detectEdges", "blurEdges", "jumpFlood", "cacheDistanceField", "heightComposite", "weightComposite", "velocityHeightComposite", "terrainReadback"]`

### WATER_BUOYANCY_DEFAULTS

- **Kind**: `const`
- **Signature**: `Readonly<{ buoyancyCoefficientNPerM3: 1000; dampingNPerMps: 1000; dampingNPerMpsSquared: 100; rampMinSpeedMps: number; rampMaxSpeedMps: number; rampMax: 1; maxBuoyantForceN: 50000; centerPontoonsOnCO…`
- **Summary**: Synchronous water buoyancy defaults in SI units.

### WATER_BUOYANCY_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterBuoyancyState>`

### WATER_DEFAULT_BRUSH_CURVE_KEY

- **Kind**: `const`
- **Signature**: `"water-default:/elevation-curve/1"`

### WATER_DEFAULT_BRUSH_CURVE_SHA256

- **Kind**: `const`
- **Signature**: `"29f4387d555b6103e194420a09414a03daafd29638982735b843566ca06ba8b4"`

### WATER_DEFAULT_BRUSH_CURVE_VERSION

- **Kind**: `const`
- **Signature**: `"water-brush-curve/1"`

### WATER_DEFAULT_UNDERWATER_TRACE_FILTER_MASK

- **Kind**: `const`
- **Signature**: `65537`
- **Summary**: First Physics membership/filter group maps the default WorldStatic water trace channel.

### WATER_GERSTNER_WAVE_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `48`

### WATER_LOCAL_TESSELLATION_EXTENT_M

- **Kind**: `const`
- **Signature**: `readonly [512, 100, 512]`

### WATER_LOCAL_TESSELLATION_UPDATE_MARGIN_M

- **Kind**: `const`
- **Signature**: `150`

### WATER_MATERIAL_FAMILY_KEYS

- **Kind**: `const`
- **Signature**: `readonly ["root", "instance", "river", "lake", "ocean", "custom", "river-to-lake", "river-to-ocean", "river-lod", "lake-lod", "ocean-lod", "custom-lod", "far", "hlod", "water-info", "underwater", "cu…`

### WATER_MESH_INSTANCE_LAYOUT_HASH

- **Kind**: `const`
- **Signature**: `string`

### WATER_MISSING_MATERIAL_ABI

- **Kind**: `const`
- **Signature**: `Readonly<{ surface: readonly ["surface"]; 'river-to-lake-transition': readonly ["transition"]; 'river-to-ocean-transition': readonly ["transition"]; 'water-info': readonly ["WaterInfo"]; lod: readonl…`

### WATER_SPLINE_METADATA_DEFAULTS

- **Kind**: `const`
- **Signature**: `Readonly<Pick<WaterSplineSourcePoint, "widthM" | "depthM" | "velocityMPerSec" | "audioIntensity">>`

### WATER_SURFACE_PARAMETERS

- **Kind**: `const`
- **Signature**: `readonly MaterialParameter[]`
- **Summary**: Author-time optical values are stored in inverse meters.

### WATER_SYSTEM_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterSystem>`
- **Summary**: Shared producer/consumer identities.

### WATER_UNDERWATER_PARAMETERS

- **Kind**: `const`
- **Signature**: `readonly MaterialParameter[]`

### WATER_VISUAL_CONTACTS_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterVisualContactState>`

### WATER_WAVE_EDGE_BLEND_WIDTH_M

- **Kind**: `const`
- **Signature**: `4`

### WATER_WAVE_GRAVITY_M_PER_SEC2

- **Kind**: `const`
- **Signature**: `9.8`

### WATER_WAVE_LWC_TILE_LENGTH_M

- **Kind**: `const`
- **Signature**: `20971.52`

### WATER_WAVE_UPLOAD_CAPACITY

- **Kind**: `const`
- **Signature**: `4096`

### WaterAdvancedBakeCapture

- **Kind**: `type`
- **Signature**: `type WaterAdvancedBakeCapture = Readonly<{ readonly sourceBodyGuid: string; readonly sourceBodyGeneration: number; readonly sourceWorldMatrixM: readonly number[]; readonly sourceGeometryProjectionHas…`

### WaterAdvancedBakeReadback

- **Kind**: `type`
- **Signature**: `type WaterAdvancedBakeReadback = Readonly<{ frame: WaterAdvancedFrame; gridPixels: WaterAdvancedTextureReadback; normalPixels: WaterAdvancedTextureReadback; completion: WaterAdvancedCompletion; }>`

### WaterAdvancedBody

- **Kind**: `type`
- **Signature**: `type WaterAdvancedBody = Readonly<{ guid: string; sourceAssetGuid: string; generation: number; }>`

### WaterAdvancedCollisionSurface

- **Kind**: `type`
- **Signature**: `type WaterAdvancedCollisionSurface = | Readonly<{ status: 'disabled' }> | Readonly<{ status: 'pending'; reason: 'owner-unavailable' | 'body-unavailable' | 'query-unavailable'; error?: WaterError; }> …`

### WaterAdvancedCompletion

- **Kind**: `type`
- **Signature**: `type WaterAdvancedCompletion = Readonly<{ frameId: number; deviceGeneration: number; graphGeneration: number; }>`

### WaterAdvancedError

- **Kind**: `type`
- **Signature**: `type WaterAdvancedError = Readonly<{ code: | 'water-advanced-invalid-input' | 'water-advanced-source-parameter-unavailable' | 'water-advanced-stale-generation' | 'water-advanced-unsupported' | 'water…`

### WaterAdvancedFrame

- **Kind**: `type`
- **Signature**: `type WaterAdvancedFrame = Readonly<{ recipe: ShallowRecipe; body: WaterAdvancedBody; generation: number; sequence: number; step: number; reset: boolean; timeSeconds: number; deltaSeconds: number; tra…`

### WaterAdvancedFrameInput

- **Kind**: `type`
- **Signature**: `type WaterAdvancedFrameInput = Readonly<{ deltaSeconds: number; timeSeconds: number; centerXZ: Vec2; yawRadians: number; pawn?: Readonly<{ positionM: Vec3; velocityMPerSec: Vec3; touchingWater: boole…`

### WaterAdvancedGridTransform

- **Kind**: `type`
- **Signature**: `type WaterAdvancedGridTransform = Readonly<{ centerXZ: Vec2; extentM: Vec2; yawRadians: number; heightOriginM: number; }>`

### WaterAdvancedImpact

- **Kind**: `type`
- **Signature**: `type WaterAdvancedImpact = Readonly<{ id: number; positionM: Vec3; velocityMPerSec: Vec3; radiusM: number; timeSeconds: number; }>`

### WaterAdvancedInspection

- **Kind**: `type`
- **Signature**: `type WaterAdvancedInspection = Readonly<{ recipeGuid: string; body: WaterAdvancedBody; generation: number; status: WaterAdvancedLifecycle; step: number; submittedSequence: number; completedSequence: …`

### WaterAdvancedLifecycle

- **Kind**: `type`
- **Signature**: `type WaterAdvancedLifecycle = | 'disabled' | 'waiting-water-info' | 'waiting-water-surface' | 'initializing' | 'active' | 'fading' | 'retired' | 'unsupported' | 'failed'`

### waterAdvancedOutputNames

- **Kind**: `function`
- **Signature**: `(recipeGuid: string, bodyGuid: string, worldIdentity: string) => Readonly<{ prefix: string; grid: `${string}-source-grid-local16`; normal: `${string}-normal`; materialGrid: `${string}-material-grid-w…`

### WaterAdvancedRecipe

- **Kind**: `type`
- **Signature**: `type WaterAdvancedRecipe = Readonly<{ guid: string; contentVersion: string; asset: WaterAdvancedSimulationSource & { readonly kind: 'water-simulation-recipe' }; }>`

### WaterAdvancedSimulation

- **Kind**: `class`
- **Signature**: `class WaterAdvancedSimulation { create(), #captureCollisionSurface(), failure(), update(), bindWaterInfo(), requestStageCapture(), unavailableReadbacks(), textureReadbacks() }`
- **Summary**: Scene-owned intent/state only.

### WaterAdvancedSourceSink

- **Kind**: `type`
- **Signature**: `type WaterAdvancedSourceSink = Readonly<{ id: number; enabled: boolean; kind: 'source' | 'sink'; positionM: Vec3; extentM: Vec3; yawRadians: number; additiveVelocity: boolean; sinkDissipationPerSecon…`

### WaterAdvancedStageTask

- **Kind**: `type`
- **Signature**: `type WaterAdvancedStageTask = Readonly<{ stage: WaterAdvancedShallowStage; step: number; substep: number; ordinal: number; previousStageOrdinal: number | null; deltaSeconds: number; reset: boolean; }>`

### WaterAdvancedTextureReadback

- **Kind**: `type`
- **Signature**: `type WaterAdvancedTextureReadback = Readonly<{ name: string; format: 'rgba16float' | 'rgba32float' | 'rgba8unorm'; width: number; height: number; bytesPerRow: number; bytes: Uint8Array; completion: W…`

### WaterAdvancedWaterInfo

- **Kind**: `type`
- **Signature**: `type WaterAdvancedWaterInfo = | Readonly<{ status: 'pending' | 'unavailable'; bodyGeneration: number }> | Readonly<{ status: 'ready'; bodyGeneration: number; zoneGeneration: number; targetName: strin…`

### WaterAsset

- **Kind**: `type`
- **Signature**: `type WaterAsset = | WaterBodySourceAsset | WaterZoneSourceAsset | WaterWaveSetSource | WaterBrushRecipeSource | WaterSimulationRecipeSource`

### waterAssetDecoderContributions

- **Kind**: `const`
- **Signature**: `readonly [AssetDecoderContribution<WaterBodyAsset, "water-body">, AssetDecoderContribution<WaterZoneSource, "water-zone">, AssetDecoderContribution<WaterWaveSetAsset, "water-wave-set">, AssetDecoderC…`

### WaterAsyncOutputSelection

- **Kind**: `type`
- **Signature**: `type WaterAsyncOutputSelection = Readonly<{ current?: PhysicsSolverOutput; next?: PhysicsSolverOutput; alpha: number; consumed: readonly PhysicsSolverOutput[]; }>`

### WaterAsyncOutputTimeline

- **Kind**: `class`
- **Signature**: `class WaterAsyncOutputTimeline { clear(), admit(), select() }`
- **Summary**: Bounded latest/next selection with a copied current state.

### WaterBakedQueryGrid

- **Kind**: `type`
- **Signature**: `type WaterBakedQueryGrid = Readonly<{ originXZ: Vec2; originY: number; spacingXZ: Vec2; width: number; height: number; samples: Float32Array; lineage?: WaterBakedQueryLineage; }>`

### WaterBakedQueryLineage

- **Kind**: `type`
- **Signature**: `type WaterBakedQueryLineage = WaterBakedQueryLineageV1 | WaterBakedQueryLineageV2`
- **Summary**: Captured source provenance.

### WaterBakedQueryLineageV1

- **Kind**: `type`
- **Signature**: `type WaterBakedQueryLineageV1 = WaterBakedQueryLineageBase & Readonly<{ readonly version: 'water-river-bake/1' }>`

### WaterBakedQueryLineageV2

- **Kind**: `type`
- **Signature**: `type WaterBakedQueryLineageV2 = WaterBakedQueryLineageBase & Readonly<{ readonly version: 'water-river-bake/2'; readonly normalTextureGuid: string; readonly normalTextureRevision: number; readonly no…`

### WaterBakedQueryPublication

- **Kind**: `type`
- **Signature**: `type WaterBakedQueryPublication = | (WaterBakedQuerySource & Readonly<{ kind: 'live-capture' }>) | (WaterBakedQuerySource & Readonly<{ kind: 'durable-pack' }>)`
- **Summary**: The source lane is explicit because a durable Pack decode is not a live capture.

### WaterBakedQuerySource

- **Kind**: `type`
- **Signature**: `type WaterBakedQuerySource = NonNullable<WaterQueryInput['baked']>`

### WaterBakedUploadSource

- **Kind**: `type`
- **Signature**: `type WaterBakedUploadSource = Readonly<{ readonly bodyIndex: number; readonly worldIdentity: string; readonly bodyGuid: string; readonly bodyGeneration: number; readonly zoneGeneration: number; reado…`

### WaterBodyAsset

- **Kind**: `type`
- **Signature**: `type WaterBodyAsset = WaterBodyRuntimeAsset`

### waterBodyCollisionBoundary

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, oceanHalfExtentsM?: Vec2 | undefined) => WaterBoundary | null`

### waterBodyCollisionDescriptor

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, oceanHalfExtentsM?: Vec2 | undefined, customCollisionMesh?: MeshAsset, bodyWorldMatrixM?: readonly number[]) => WaterBodyCollisionDescriptor | null`

### WaterBodyCollisionDescriptor

- **Kind**: `type`
- **Signature**: `type WaterBodyCollisionDescriptor = Readonly<{ footprint: WaterBoundary; minimumYM: number; maximumYM: number; riverSegmentConvexes?: readonly (readonly (readonly Vec3[])[])[]; riverSegmentConvexTopC…`

### waterBodyContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<WaterBodyAsset, "water-body">`

### WaterBodyData

- **Kind**: `type`
- **Signature**: `type WaterBodyData = Readonly<{ firstWave: number; waveCount: number; bodyGeneration: number; flags: number; timeSeconds: number; previousTimeSeconds: number; depthMaskM: number; maxWaveHeightM: numb…`

### WaterBodyGeometry

- **Kind**: `type`
- **Signature**: `type WaterBodyGeometry = Readonly<{ visibleMesh?: MeshAsset; visibleSegments?: readonly MeshAsset[]; waterInfoMesh?: MeshAsset; dilatedWaterInfoMesh?: MeshAsset; brushShapeMesh?: MeshAsset; collision…`

### WaterBodyHeightSource

- **Kind**: `type`
- **Signature**: `type WaterBodyHeightSource = WaterBodyHeightSourceMode & Readonly<{ fixedHeightM: number; fixedDepthM: number; fixedVelocityXZ: Vec2 }>`

### WaterBodyHeightSourceMode

- **Kind**: `type`
- **Signature**: `type WaterBodyHeightSourceMode = | Readonly<{ kind: 'fixed' }> | Readonly<{ kind: 'water-info'; zoneIndex: number; slice: number }> | Readonly<{ kind: 'baked'; zoneIndex: number; slice: number }>`

### waterBodyOwnerKey

- **Kind**: `function`
- **Signature**: `(worldIdentity: string, bodyGuid: string, bodyGeneration: number, zoneGeneration: number) => string`

### waterBodyQueryPrismParts

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset) => Result<readonly Float32Array[], AssetError>`
- **Summary**: Triangulated 3D query volume derived from the Pack-authoritative footprint.

### waterBodyRenderBounds

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, matrix: readonly number[], staticMeshPositions?: readonly ReadonlyMeshAttributeWindow[]) => WaterBodyRenderBounds | undefined`
- **Summary**: Component, raster and aggregate capture ranges have distinct expansion rules.

### WaterBodyRenderBounds

- **Kind**: `type`
- **Signature**: `type WaterBodyRenderBounds = Readonly<{ componentYM: readonly [number, number]; rasterYM: readonly [number, number]; captureYM: readonly [number, number]; }>`

### WaterBodySnapshot

- **Kind**: `type`
- **Signature**: `type WaterBodySnapshot = { readonly guid: string; readonly sourceAssetGuid: string; readonly instanceEntity?: number; readonly worldMatrixM: readonly number[]; readonly sourceVersion: string; readonl…`

### WaterBodySourceAsset

- **Kind**: `type`
- **Signature**: `type WaterBodySource = { readonly kind: 'water-body'; readonly type: 'river' | 'lake' | 'ocean' | 'custom'; readonly spline: { readonly closed: boolean; readonly points: readonly WaterSplineSourcePoi…`

### WaterBodyType

- **Kind**: `type`
- **Signature**: `type WaterBodyType = 'river' | 'lake' | 'ocean' | 'custom'`

### waterBodyWaveOriginXZ

- **Kind**: `function`
- **Signature**: `(snapshot: Pick<WaterBodySnapshot, "asset" | "worldMatrixM">) => Vec2`

### WaterBoundary

- **Kind**: `type`
- **Signature**: `type WaterBoundary = Readonly<{ outer: readonly Vec2[]; holes: readonly (readonly Vec2[])[]; }>`

### WaterBrushActorCacheManifest

- **Kind**: `type`
- **Signature**: `type WaterBrushActorCacheManifest = Readonly<{ actorId: string; actorCapture: | Readonly<{ kind: 'body'; bodyGuid: string; bodyType: 'ocean' | 'lake' | 'river' | 'custom'; spline: WaterBrushSplineSna…`

### WaterBrushActorPassPlan

- **Kind**: `type`
- **Signature**: `type WaterBrushActorPassPlan = Readonly<{ actorId: string; blurPassCount: number; jumpFloodPassCount: number; jfaStepOffsets: readonly number[]; jumpFloodExecutedFinalTarget: 'jump-flood-a' | 'jump-f…`

### waterBrushBodyCaptureInputDigest

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset) => string`
- **Summary**: Exclude composite-only dilation and its derived dilated WaterInfo mesh reference.

### WaterBrushBodyCaptureProvenance

- **Kind**: `type`
- **Signature**: `type WaterBrushBodyCaptureProvenance = WaterBrushBodyCaptureBase & ( | Readonly<{ meshGuid: string; meshDigest: string; riverSegmentMeshes?: never }> | Readonly<{ meshGuid?: never; meshDigest?: never…`

### WaterBrushBodyCompositeSettings

- **Kind**: `type`
- **Signature**: `type WaterBrushBodyCompositeSettings = Readonly<{ canvasSegmentSizeM: number; splineMeshExtensionM: number; shapeDilationM: number; }>`

### WaterBrushBodySegmentMesh

- **Kind**: `type`
- **Signature**: `type WaterBrushBodySegmentMesh = Readonly<{ segmentIndex: number; meshGuid: string; meshDigest: string; }>`

### WaterBrushCaptureProvenance

- **Kind**: `type`
- **Signature**: `type WaterBrushCaptureProvenance = | WaterBrushBodyCaptureProvenance | WaterBrushIslandCaptureProvenance`

### waterBrushDefaultCurveR16fBytes

- **Kind**: `function`
- **Signature**: `() => Uint8Array`

### waterBrushDepthVelocityDigest

- **Kind**: `function`
- **Signature**: `(spline: WaterBrushSplineSnapshot) => string`

### WaterBrushIslandCaptureProvenance

- **Kind**: `type`
- **Signature**: `type WaterBrushIslandCaptureProvenance = Readonly<{ source: 'island-spline'; splineDigest: string; shapeMeshDigest: string; shapeGeneratorVersion: string; worldMatrixM: readonly number[]; depthVeloci…`

### waterBrushIslandSplineDigest

- **Kind**: `function`
- **Signature**: `(spline: WaterBrushSplineSnapshot) => string`

### WaterBrushManagerDefaults

- **Kind**: `type`
- **Signature**: `type WaterBrushManagerDefaults = Readonly<{ version: 'water-brush-defaults/2'; canvasSegmentSizeM: 10.24; splineMeshExtensionM: 0; }>`
- **Summary**: Versioned WaterBrush defaults shared by every recipe.

### WaterBrushManifestInitialization

- **Kind**: `type`
- **Signature**: `type WaterBrushManifestInitialization = Readonly<{ heightInput: 'base-combined-result'; weightInput: 'base-combined-result'; velocityHeightClearM: readonly [0, 0, -163.84, 1]; velocityHeightUnits: 'm…`

### WaterBrushManifestInputs

- **Kind**: `type`
- **Signature**: `type WaterBrushManifestInputs = Readonly<{ baseTerrainDigest: string; actorInputDigests: Readonly<Record<string, string>>; actorIdentities: Readonly<Record<string, WaterBrushResolvedActorIdentity>>; …`

### WaterBrushRecipeAsset

- **Kind**: `type`
- **Signature**: `type WaterBrushRecipeAsset = WaterBrushRuntimeAsset`

### waterBrushRecipeContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<WaterBrushRecipeSource, "water-brush-recipe">`

### WaterBrushRecipeSourceAsset

- **Kind**: `type`
- **Signature**: `type WaterBrushRecipeSource = { readonly kind: 'water-brush-recipe'; readonly actorVersion?: 0 | 1; readonly baseTerrainGuid: string; readonly sourceBodyGuids: readonly string[]; readonly orderedActo…`

### WaterBrushResolvedActorIdentity

- **Kind**: `type`
- **Signature**: `type WaterBrushResolvedActorIdentity = | Readonly<{ kind: 'body'; bodyGuid: string; bodyType: 'ocean' | 'lake' | 'river' | 'custom'; fullName: string; shapeDilationM: number; spline: WaterBrushSpline…`

### WaterBrushShaderConstants

- **Kind**: `type`
- **Signature**: `type WaterBrushShaderConstants = Readonly<{ falloffAngleClampDegrees: readonly [1, 89]; falloffWidthMinimumM: 0.001; weightFalloffWidthMinimumM: 0.001; smoothBlendDistanceMinimumM: 0.0001; terracingS…`

### WaterBrushTerrainManifest

- **Kind**: `type`
- **Signature**: `type WaterBrushTerrainManifest = Readonly<{ version: 2; recipeDigest: string; baseTerrainDigest: string; terrainCapture: WaterBrushRecipeAsset['terrainCapture']; pixelCenterMapping: Readonly<{ origin…`

### WaterBrushTerrainReadback

- **Kind**: `type`
- **Signature**: `type WaterBrushTerrainReadback = Readonly<{ widthPx: number; heightPx: number; heightsM: Float32Array; weightsByLayer: Readonly<Record<string, Float32Array>>; }>`

### WaterBrushTextureLayout

- **Kind**: `type`
- **Signature**: `type WaterBrushTextureLayout = Readonly<{ name: string; widthPx: number; heightPx: number; format: | 'r32float' | 'rgba8unorm' | 'r8unorm' | 'rg16float' | 'rgba16float' | 'rg32float' | 'rgba32float' …`

### WaterBudgetError

- **Kind**: `type`
- **Signature**: `type WaterBudgetError = Readonly<{ code: 'water-budget-invalid'; expected: string; hint: string; detail: Readonly<{ key: string; field: string }>; }>`

### WaterBudgetResource

- **Kind**: `type`
- **Signature**: `type WaterBudgetResource = Readonly<{ key: string; feature: | 'water-info' | 'scene-copy' | 'prepass' | 'ssr' | 'water-mesh' | 'fluid' | 'advanced' | 'ocean'; deviceGeneration: number; graphResourceV…`

### WaterBuoyancyCandidateTrace

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyCandidateTrace = Readonly<{ overlap: PhysicsSensorOverlap; bodyGuid?: string; bodyGeneration?: number; splineSample?: NonNullable<ReturnType<typeof waterSplineSample>>; result: Resu…`

### WaterBuoyancyCoefficientCache

- **Kind**: `class`
- **Signature**: `class WaterBuoyancyCoefficientCache { resolve() }`
- **Summary**: One admitted participant owns these source solves for its enabled masks.

### WaterBuoyancyError

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyError = Readonly<{ code: 'buoyancy-config-invalid' | 'buoyancy-physics-unsupported' | 'buoyancy-candidate-rejected'; expected: string; hint: string; detail: WaterBuoyancyErrorDetail…`

### WaterBuoyancyErrorDetail

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyErrorDetail = | Readonly<{ kind: 'coefficient'; reason: 'active-count'; count: number }> | Readonly<{ kind: 'coefficient'; reason: 'non-finite-input'; field: 'center-of-mass' | 'coe…`

### WaterBuoyancyFailure

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyFailure = WaterBuoyancyError | WaterError | PhysicsFixedError`

### WaterBuoyancyForceEvent

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyForceEvent = Readonly<{ physicsStep: number; rootEntity: number; rootGeneration: number; pontoonId: string; bodyGuid: string; bodyGeneration: number; positionM: Vec3; forceN: Vec3; …`

### WaterBuoyancySettings

- **Kind**: `type`
- **Signature**: `type WaterBuoyancySettings = { readonly [K in keyof typeof WATER_BUOYANCY_DEFAULTS]: (typeof WATER_BUOYANCY_DEFAULTS)[K] extends boolean ? boolean : number; }`

### WaterBuoyancySolverSnapshot

- **Kind**: `type`
- **Signature**: `type WaterBuoyancySolverSnapshot = Readonly<{ schema: 'forgeax-water-solver/3'; nativePhysicsTimeSeconds: number | null; sourceDynamics: PhysicsBodyDynamics; overlaps: PhysicsSensorOverlaps; pontoons…`

### WaterBuoyancyState

- **Kind**: `interface`
- **Signature**: `interface WaterBuoyancyState { asyncEnabled; async; steps; forceEvents; splashWakeEvents }`

| Member | Required | Type |
|---|---|---|
| `asyncEnabled` | yes | `boolean` |
| `async` | yes | `Readonly<{ execution: 'disabled' \| 'worker-solver' \| 'unsupported'; submitted: number; completed: n…` |
| `steps` | yes | `readonly Readonly<{ entity: number; result: Result<WaterBuoyancyStep, WaterBuoyancyFailure>; }>[]` |
| `forceEvents` | yes | `readonly WaterBuoyancyForceEvent[]` |
| `splashWakeEvents` | yes | `readonly WaterSplashWakeEvent[]` |

### WaterBuoyancyStep

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyStep = Readonly<{ physicsStep: number; rootEntity: number; rootGeneration: number; dynamics: PhysicsBodyDynamics; overlaps: PhysicsSensorOverlaps; coefficientSolve: WaterPontoonCoef…`

### WaterCapabilityReport

- **Kind**: `interface`
- **Signature**: `interface WaterCapabilityReport { version; quality; configuration; subfeature; parameterIdentity; implementation; requirements; source, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `quality` | yes | `WaterQuality \| null` |
| `configuration` | yes | `WaterConfiguration \| null` |
| `subfeature` | yes | `WaterSubfeature \| null` |
| `parameterIdentity` | yes | `string` |
| `implementation` | yes | `WaterCapabilityStatus` |
| `requirements` | yes | `readonly Readonly<{ owner: 'rhi' \| 'render' \| 'physics' \| 'water'; name: string; status: WaterCapab…` |
| `source` | yes | `Readonly<{ deviceGeneration: number; frameId: number }>` |
| `activity` | yes | `Readonly<Pick<WaterRendererFacts, 'underwater' \| 'waterInfo'>>` |

### WaterCapabilityRequest

- **Kind**: `type`
- **Signature**: `type WaterCapabilityRequest = WaterCapabilitySelection & { readonly parameterIdentity: string; readonly format: 'rgba16float' | 'rgba32float'; readonly width: number; readonly height: number; readonl…`

### WaterCapabilitySelection

- **Kind**: `type`
- **Signature**: `type WaterCapabilitySelection = | Readonly<{ quality: 'Q0' | 'Q1' | 'Q3'; configuration: 'surface'; subfeature?: never }> | Readonly<{ quality: 'Q2'; configuration: 'surface-without-ssr'; subfeature?…`

### WaterCapabilityStatus

- **Kind**: `type`
- **Signature**: `type WaterCapabilityStatus = 'supported' | 'unsupported' | 'unavailable'`

### waterCollisionDescriptorDigest

- **Kind**: `function`
- **Signature**: `(source: WaterBodySourceAsset, descriptor: NonNullable<WaterBodyGeometrySnapshot["collisionDescriptor"]> extends infer D ? D extends { digest: string; } ? Omit<D, "digest"> : never : never) => string`

### WaterConfiguration

- **Kind**: `type`
- **Signature**: `type WaterConfiguration = | 'surface' | 'gpu-mesh' | 'surface-without-ssr' | 'async-buoyancy' | 'fluid-simulation' | 'advanced-simulation'`

### WaterDependencyArrayKind

- **Kind**: `type`
- **Signature**: `type WaterDependencyArrayKind = 'array-buffer' | 'float32' | 'uint16' | 'uint32' | 'other'`

### WaterDependencyLoadFailure

- **Kind**: `type`
- **Signature**: `type WaterDependencyLoadFailure = Readonly<{ code: string; expected: string; hint: string; detail?: unknown; }>`

### WaterDependencyResolver

- **Kind**: `type`
- **Signature**: `type WaterDependencyResolver = (asset: WaterBodyAsset) => readonly WaterDependencySnapshot[]`

### WaterDependencySnapshot

- **Kind**: `type`
- **Signature**: `type WaterDependencySnapshot = Readonly<{ guid: string; kind: string; field?: string; actualKind?: string; payload?: unknown; materialRequiresBakedSource?: boolean; payloadArrayKinds?: Readonly<{ ver…`

### WaterDeviceFacts

- **Kind**: `interface`
- **Signature**: `interface WaterDeviceFacts { version; compute; storageBuffer; indirectDraw; formats; limits }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `compute` | yes | `WaterCapabilityStatus` |
| `storageBuffer` | yes | `WaterCapabilityStatus` |
| `indirectDraw` | yes | `WaterCapabilityStatus` |
| `formats` | yes | `Readonly<{ rgba16float: Readonly<{ renderSample: WaterCapabilityStatus; arrayRenderSample: WaterCap…` |
| `limits` | yes | `Readonly<Record<string, number>>` |

### WaterDirtyKind

- **Kind**: `type`
- **Signature**: `type WaterDirtyKind = | 'geometry' | 'waterInfo' | 'waterMesh' | 'terrainBrush' | 'collision' | 'query' | 'material'`

### WaterError

- **Kind**: `type`
- **Signature**: `type WaterError = { readonly code: WaterErrorCode; readonly expected: string; readonly hint: string; readonly detail?: unknown; }`

### WaterErrorCode

- **Kind**: `type`
- **Signature**: `type WaterErrorCode = | 'invalid-source' | 'missing-dependency' | 'stale-generation' | 'zone-unbound' | 'wave-upload-capacity-exceeded' | 'body-unregistered' | 'null-spline-metadata' | 'invalid-query…`

### WaterExclusionVolumeSnapshot

- **Kind**: `type`
- **Signature**: `type WaterExclusionVolumeSnapshot = Readonly<{ readonly entity: number; readonly centerM: Vec3; readonly halfExtentsM: Vec3; readonly worldMatrixM: readonly number[]; }>`

### WaterFluidActiveImpulse

- **Kind**: `type`
- **Signature**: `type WaterFluidActiveImpulse = WaterFluidQueuedImpulse & { readonly elapsedSeconds: number }`

### WaterFluidDrawImpulse

- **Kind**: `interface`
- **Signature**: `interface WaterFluidDrawImpulse { positionM; radiusM; heightDeltaM; foamStrength; sequence }`

| Member | Required | Type |
|---|---|---|
| `positionM` | yes | `readonly [number, number, number]` |
| `radiusM` | yes | `number` |
| `heightDeltaM` | yes | `number` |
| `foamStrength` | yes | `number` |
| `sequence` | yes | `number` |

### WaterFluidError

- **Kind**: `type`
- **Signature**: `type WaterFluidError = WaterFluidFailure & Readonly<{ readonly expected: string; readonly hint: string; }>`

### WaterFluidErrorCode

- **Kind**: `type`
- **Signature**: `type WaterFluidErrorCode = WaterFluidError['code']`

### WaterFluidFrame

- **Kind**: `interface`
- **Signature**: `interface WaterFluidFrame { instance; sourceFrame; simulationGeneration; deviceGeneration; baseStep; initialize; steps; roles, … (+15) }`

| Member | Required | Type |
|---|---|---|
| `instance` | yes | `WaterFluidInstanceInput` |
| `sourceFrame` | yes | `number` |
| `simulationGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `baseStep` | yes | `number` |
| `initialize` | yes | `boolean` |
| `steps` | yes | `readonly WaterFluidStep[]` |
| `roles` | yes | `WaterFluidRoles` |
| `timeSeconds` | yes | `number` |
| `virtualTimeSeconds` | yes | `number` |
| `accumulatorSeconds` | yes | `number` |
| `consumedImpulseSequence` | yes | `number` |
| `pendingImpulses` | yes | `readonly WaterFluidQueuedImpulse[]` |
| `initialActiveImpulses` | yes | `readonly WaterFluidActiveImpulse[]` |
| `activeImpulses` | yes | `readonly WaterFluidActiveImpulse[]` |
| `impulses` | yes | `readonly WaterFluidDrawImpulse[]` |
| `outerDeltaSeconds` | yes | `number` |
| `waveFoamCenterM` | yes | `readonly [number, number, number]` |
| `previousWaveFoamCenterM` | yes | `readonly [number, number, number]` |
| `previous2WaveFoamCenterM` | yes | `readonly [number, number, number]` |
| `previousFrameCenterM` | yes | `readonly [number, number, number]` |
| `previousCenterM` | yes | `readonly [number, number, number]` |
| `previous2CenterM` | yes | `readonly [number, number, number]` |

### WaterFluidImpulse

- **Kind**: `type`
- **Signature**: `type WaterFluidImpulse = { readonly positionM: readonly [number, number, number]; readonly radiusM: number; readonly heightDeltaM: number; readonly foamStrength: number; readonly lifetimeSeconds: num…`
- **Summary**: Default material impulse.

### WaterFluidInstanceInput

- **Kind**: `interface`
- **Signature**: `interface WaterFluidInstanceInput { instanceId; recipeGuid; recipeVersion; recipe; bodyGuid; bodyGeneration; centerM; waveFoamCenterM, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `instanceId` | yes | `string` |
| `recipeGuid` | yes | `string` |
| `recipeVersion` | yes | `string` |
| `recipe` | yes | `WaterFluidRecipe` |
| `bodyGuid` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `centerM` | yes | `readonly [number, number, number]` |
| `waveFoamCenterM` | yes | `readonly [number, number, number]` |
| `enabled` | yes | `boolean` |
| `resetRevision` | yes | `number` |
| `impulseNoiseDependency` | yes | `WaterDependencySnapshot` |

### WaterFluidQueuedImpulse

- **Kind**: `type`
- **Signature**: `type WaterFluidQueuedImpulse = WaterFluidImpulse & { readonly sequence: number }`

### WaterFluidRecipe

- **Kind**: `type`
- **Signature**: `type WaterFluidRecipe = WaterFluidSimulationSource & { readonly kind: 'water-simulation-recipe'; }`

### WaterFluidRoles

- **Kind**: `interface`
- **Signature**: `interface WaterFluidRoles { current; previous; freeTarget; heightReadSide; velocityReadSide; foamReadSide }`

| Member | Required | Type |
|---|---|---|
| `current` | yes | `0 \| 1 \| 2` |
| `previous` | yes | `0 \| 1 \| 2` |
| `freeTarget` | yes | `0 \| 1 \| 2` |
| `heightReadSide` | yes | `0 \| 1` |
| `velocityReadSide` | yes | `0 \| 1` |
| `foamReadSide` | yes | `0 \| 1` |

### WaterFluidRuntimeState

- **Kind**: `type`
- **Signature**: `type WaterFluidRuntimeState = | Readonly<{ kind: 'disabled'; simulationGeneration: number; queuedImpulses: number; activeImpulses: readonly WaterFluidActiveImpulse[]; }> | Readonly<{ kind: 'initializ…`

### WaterFluidSimulationSystem

- **Kind**: `class`
- **Signature**: `class WaterFluidSimulationSystem { reconcile(), enqueueImpulse(), prepare(), submit(), unavailable(), inspect(), clear() }`
- **Summary**: Scene-local visual simulation authority.

### WaterFluidStep

- **Kind**: `interface`
- **Signature**: `interface WaterFluidStep { fixedStep; virtualTimeSeconds; dt; centerM; previousCenterM; previous2CenterM; before; after, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `fixedStep` | yes | `number` |
| `virtualTimeSeconds` | yes | `number` |
| `dt` | yes | `number` |
| `centerM` | yes | `readonly [number, number, number]` |
| `previousCenterM` | yes | `readonly [number, number, number]` |
| `previous2CenterM` | yes | `readonly [number, number, number]` |
| `before` | yes | `WaterFluidRoles` |
| `after` | yes | `WaterFluidRoles` |
| `impulses` | yes | `readonly WaterFluidDrawImpulse[]` |

### WaterFluidSubmissionIdentity

- **Kind**: `interface`
- **Signature**: `interface WaterFluidSubmissionIdentity { sourceFrame; simulationGeneration; deviceGeneration; fixedStep; timeSeconds }`

| Member | Required | Type |
|---|---|---|
| `sourceFrame` | yes | `number` |
| `simulationGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `fixedStep` | yes | `number` |
| `timeSeconds` | yes | `number` |

### WaterFoamMaterialInput

- **Kind**: `interface`
- **Signature**: `interface WaterFoamMaterialInput { sourceGeneration; staticTexture?; staticNormalTexture?; volumeNoiseTexture?; fluidRt?; bakedRef?; materialSwitches }`
- **Summary**: Independent accepted graph inputs, never a three-way source selector.

| Member | Required | Type |
|---|---|---|
| `sourceGeneration` | yes | `number` |
| `staticTexture` | no | `Readonly<{ guid: string; version: number }>` |
| `staticNormalTexture` | no | `Readonly<{ guid: string; version: number }>` |
| `volumeNoiseTexture` | no | `Readonly<{ guid: string; version: number }>` |
| `fluidRt` | no | `Readonly<{ targetKey: string; simulationGeneration: number }>` |
| `bakedRef` | no | `Readonly<{ guid: string; assetGeneration: number }>` |
| `materialSwitches` | yes | `Readonly<{ waterOceanFoam: boolean; fluidSimulationFoam: boolean; waterBakedSimulation: boolean; }>` |

### waterGerstnerSurfaceSource

- **Kind**: `function`
- **Signature**: `(worldIdentity: string, body: WaterBodySnapshot) => Result<WaterGerstnerSurfaceSource, WaterError>`
- **Summary**: Render must additionally qualify its actual branch, frame and device inputs.

### WaterGerstnerSurfaceSource

- **Kind**: `interface`
- **Signature**: `interface WaterGerstnerSurfaceSource { model; bodyKey; bodyGeneration; zoneGeneration; waveSetDigest }`
- **Summary**: A logical read request, not another wave snapshot or a render/device handle.

| Member | Required | Type |
|---|---|---|
| `model` | yes | `'gerstner-fixed/1'` |
| `bodyKey` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `zoneGeneration` | yes | `number` |
| `waveSetDigest` | yes | `string` |

### WaterInfoContext

- **Kind**: `interface`
- **Signature**: `interface WaterInfoContext { slice; extentXZ; format; widthPx; heightPx; blurRadius; graphResourceVersion }`

| Member | Required | Type |
|---|---|---|
| `slice` | yes | `number` |
| `extentXZ` | yes | `Vec2` |
| `format` | yes | `WaterInfoFormat` |
| `widthPx` | yes | `number` |
| `heightPx` | yes | `number` |
| `blurRadius` | yes | `number` |
| `graphResourceVersion` | yes | `string` |

### WaterInfoContextInput

- **Kind**: `interface`
- **Signature**: `interface WaterInfoContextInput { zone; extentXZ? }`

| Member | Required | Type |
|---|---|---|
| `zone` | yes | `WaterZoneAsset` |
| `extentXZ` | no | `Vec2` |

### waterInfoDescriptorBytes

- **Kind**: `function`
- **Signature**: `(context: WaterInfoContext) => Uint8Array`
- **Summary**: Serialize one shader-visible WaterInfo descriptor in the group-4 ABI order.

### WaterInfoFormat

- **Kind**: `type`
- **Signature**: `type WaterInfoFormat = 'rgba16f' | 'rgba32f'`

### WaterInfoSliceAllocator

- **Kind**: `class`
- **Signature**: `class WaterInfoSliceAllocator { reserve(), commit(), isReusable(), releaseView(), releaseExcept(), invalidateDevice(), snapshot() }`
- **Summary**: Assigns stable array layers to a Zone/view/device epoch.

### WaterInfoSliceReservation

- **Kind**: `interface`
- **Signature**: `interface WaterInfoSliceReservation { zoneGuid; viewId; resourceGroup?; slice; deviceGeneration; reservationGeneration }`

| Member | Required | Type |
|---|---|---|
| `zoneGuid` | yes | `string` |
| `viewId` | yes | `string` |
| `resourceGroup` | no | `string` |
| `slice` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `reservationGeneration` | yes | `number` |

### waterInfoSliceReservationKey

- **Kind**: `function`
- **Signature**: `(reservation: Pick<WaterInfoSliceReservation, "zoneGuid" | "viewId" | "deviceGeneration" | "resourceGroup">) => string`

### WaterInfoViewMode

- **Kind**: `type`
- **Signature**: `type WaterInfoViewMode = 'shared-zone' | 'view-local'`

### waterInfoWorldToUv

- **Kind**: `function`
- **Signature**: `(context: Pick<WaterInfoContext, "centerXZ" | "extentXZ">, worldXZ: Vec2) => Vec2`

### waterInfoZoneTransformSupported

- **Kind**: `function`
- **Signature**: `(matrix: readonly number[]) => boolean`

### WaterIntersection

- **Kind**: `type`
- **Signature**: `type WaterIntersection = 'none' | 'underwater' | 'possibly-intersecting'`

### WaterMaterialFamily

- **Kind**: `interface`
- **Signature**: `interface WaterMaterialFamily { guids; outputs }`

| Member | Required | Type |
|---|---|---|
| `guids` | yes | `Readonly<Record<WaterMaterialFamilyKey, string>>` |
| `outputs` | yes | `Readonly<Record<string, MaterialAsset>>` |

### WaterMaterialFamilyKey

- **Kind**: `type`
- **Signature**: `type WaterMaterialFamilyKey = (typeof WATER_MATERIAL_FAMILY_KEYS)[number]`

### waterMaterialFamilySlots

- **Kind**: `function`
- **Signature**: `(family: Pick<WaterMaterialFamily, "guids">, type: "river" | "lake" | "ocean" | "custom") => Readonly<{ surfaceMaterialGuid: string; waterInfoMaterialGuid: string; lodMaterialGuid: string; underwater…`
- **Summary**: Body slots keep independent material identities even when their roots are shared.

### WaterMaterialReferenceResolver

- **Kind**: `type`
- **Signature**: `type WaterMaterialReferenceResolver = (guid: string) => WaterMaterialResolution`

### WaterMaterialResolution

- **Kind**: `type`
- **Signature**: `type WaterMaterialResolution = | { readonly kind: 'unavailable' | 'invalid-kind'; } | { readonly kind: 'valid'; readonly asset: { readonly parent?: unknown; readonly surface?: { readonly model: strin…`

### WaterMaterialSlotName

- **Kind**: `type`
- **Signature**: `type WaterMaterialSlotName = | 'surface' | 'river-to-lake-transition' | 'river-to-ocean-transition' | 'water-info' | 'lod' | 'underwater-post-process'`

### WaterMaterialSlotStatus

- **Kind**: `type`
- **Signature**: `type WaterMaterialSlotStatus = { readonly slot: WaterMaterialSlotName; readonly guid: string; readonly reference: 'valid' | 'unavailable' | 'invalid-kind'; readonly material?: { readonly form: 'root'…`

### WaterMeshBodyInput

- **Kind**: `type`
- **Signature**: `type WaterMeshBodyInput = Readonly<{ guid: string; generation: number; type: 'river' | 'lake' | 'ocean' | 'custom'; visible: boolean; affectsWaterMesh: boolean; priority: number; materialKey: string;…`

### WaterMeshBucket

- **Kind**: `type`
- **Signature**: `type WaterMeshBucket = Readonly<{ materialKey: string; densityKey: number; densityIndex: number; instances: readonly WaterMeshTileInstance[]; mesh: MeshAsset; vertexCount: number; indexCount: number;…`

### WaterMeshBuildInput

- **Kind**: `type`
- **Signature**: `type WaterMeshBuildInput = Readonly<{ zoneGuid: string; zoneGeneration: number; originXZ: Vec2; extentM: Vec2; tileSizeM: number; tessellationFactor: number; lodScale: number; nearMesh?: 'gpu'; far?:…`

### waterMeshFlatFarBoundaryMask

- **Kind**: `function`
- **Signature**: `(instances: readonly WaterMeshTileInstance[], ownerGuid: string, ownerGeneration: number, waterYM: number, nearBounds: Readonly<{ minM: Vec2; maxM: Vec2; }>) => number`

### waterMeshFootprintDigest

- **Kind**: `function`
- **Signature**: `(source: WaterBodySourceAsset, footprint: Omit<NonNullable<WaterBodyGeometrySnapshot["waterMeshFootprint"]>, "digest">) => string`

### WaterMeshFrustumPlane

- **Kind**: `type`
- **Signature**: `type WaterMeshFrustumPlane = Readonly<{ normal: Vec3; distance: number }>`

### waterMeshGridTemplate

- **Kind**: `function`
- **Signature**: `(tessellationFactor: number, densityIndex: number, far: boolean) => Result<Readonly<{ mesh: MeshAsset; vertexCount: number; indexCount: number; }>, AssetError>`

### WaterMeshLayoutReceipt

- **Kind**: `type`
- **Signature**: `type WaterMeshLayoutReceipt = Readonly<{ schemaVersion: typeof WATER_MESH_INSTANCE_SCHEMA_VERSION; strideBytes: typeof WATER_MESH_INSTANCE_STRIDE_BYTES; offsets: Readonly<Record<string, number>>; byt…`

### WaterMeshOwnerDraw

- **Kind**: `type`
- **Signature**: `type WaterMeshOwnerDraw = Readonly<{ drawKey: string; ownerGuid: string; ownerGeneration: number; instances: readonly WaterMeshTileInstance[]; instanceBytes: Uint8Array; coverageBytes: Uint8Array; la…`

### WaterMeshOwnerRosterEntry

- **Kind**: `type`
- **Signature**: `type WaterMeshOwnerRosterEntry = Readonly<{ bodyGuid: string; bodyGeneration: number; zoneGuid: string; zoneGeneration: number; waterInfoFormat: 'rgba16float' | 'rgba32float'; }>`

### WaterMeshPolygon

- **Kind**: `type`
- **Signature**: `type WaterMeshPolygon = Readonly<{ outer: readonly Vec2[]; holes?: readonly (readonly Vec2[])[]; }>`

### WaterMeshTileInstance

- **Kind**: `type`
- **Signature**: `type WaterMeshTileInstance = Readonly<{ originXZ: Vec2; cameraRelativeXZ: Vec2; waveOriginOffsetXZ: Vec2; coverageRings?: readonly (readonly Vec2[])[]; sizeM: number; extentXZ: Vec2; ownerGuid: strin…`

### WaterMeshViewBuilder

- **Kind**: `class`
- **Signature**: `class WaterMeshViewBuilder { build() }`

### WaterMeshViewInput

- **Kind**: `type`
- **Signature**: `type WaterMeshViewInput = Readonly<{ viewId: string; observerM: Vec3; frustumPlanes?: readonly WaterMeshFrustumPlane[]; waterInfoBoundsXZ?: Readonly<{ minM: Vec2; maxM: Vec2 }>; occluded?: (bounds: R…`

### WaterMeshViewReceipt

- **Kind**: `type`
- **Signature**: `type WaterMeshViewReceipt = Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; treeDepth: number; leafCount: number; visibleLeafCount: number; selectedTileCount: number; farInstance…`

### WaterOceanPatch

- **Kind**: `class`
- **Signature**: `class WaterOceanPatch { create(), failure(), update(), bindNoiseRevision(), #hasVisualNormalDetailFft(), bindVisualNormalDetailNoiseRevision(), unavailableVisualNormalDetailFft(), bindNativeSourceTime() }`
- **Summary**: One World owns the request, clock and receipts; Render alone owns its GPU resources.

### WaterOceanPatchFrame

- **Kind**: `type`
- **Signature**: `type WaterOceanPatchFrame = Readonly<{ recipe: OceanRecipe; generation: number; sequence: number; timeSeconds: number; nativeSourceStep?: number; nativeSourceTimeSeconds?: number; paused: boolean; re…`

### WaterOceanPatchInspection

- **Kind**: `type`
- **Signature**: `type WaterOceanPatchInspection = Readonly<{ recipeGuid: string; recipeVersion: string; generation: number; state: WaterOceanPatchState; timeSeconds: number; noiseRevision: number | null; visualNormal…`

### waterOceanPatchOutputNames

- **Kind**: `function`
- **Signature**: `(recipeGuid: string, worldIdentity: string) => Readonly<{ prefix: string; normal: `${string}-normal`; visualNormal: `${string}-visual-normal-detail`; materialNormal: `${string}-material-normal-histor…`

### WaterOceanPatchQueryProfileState

- **Kind**: `type`
- **Signature**: `type WaterOceanPatchQueryProfileState = Readonly<{ readonly recipeGuid: string; readonly recipeVersion: string; readonly generation: number; readonly algorithm: string; readonly resolution: number; r…`
- **Summary**: Bounded live facts needed to declare the OceanPatch's optional query passes.

### WaterOceanPatchState

- **Kind**: `type`
- **Signature**: `type WaterOceanPatchState = | Readonly<{ status: 'disabled' | 'retired' }> | Readonly<{ status: 'initializing'; generation: number; allocation: 'initial-1x1' | 'resolution-requested'; requestedSize: …`

### WaterOceanPatchTextureReadback

- **Kind**: `type`
- **Signature**: `type WaterOceanPatchTextureReadback = Omit<WaterAdvancedTextureReadback, 'sourceFrame'> & Readonly<{ sourceFrame: Pick< WaterOceanPatchFrame, 'generation' | 'sequence' | 'timeSeconds' | 'nativeSource…`

### WaterOperationObserver

- **Kind**: `interface`
- **Signature**: `interface WaterOperationObserver { begin }`
- **Summary**: Optional synchronous observer supplied by a host for actual Water work boundaries.

| Member | Required | Type |
|---|---|---|
| `begin` | yes | `(operation: string) => { end(): void } \| undefined` |

### WaterOutputAvailability

- **Kind**: `type`
- **Signature**: `type WaterOutputAvailability = | 'unsupported' | 'not-requested' | 'zone-unbound' | 'ready' | 'stale'`

### WaterOutputReceipt

- **Kind**: `type`
- **Signature**: `type WaterOutputReceipt = Readonly<{ sourceVersion: string; sceneGeneration: number; outputGeneration: number; consumerGeneration: number; digest: string; }>`

### WaterOutputStatus

- **Kind**: `type`
- **Signature**: `type WaterOutputStatus = Readonly<Record<WaterDirtyKind, WaterOutputAvailability>>`

### WaterPackCookOptions

- **Kind**: `type`
- **Signature**: `type WaterPackCookOptions = Parameters<typeof cookWaterAsset>[1] & { readonly packageId?: PackageId; readonly readByGuid?: (guid: AssetGuidType) => Promise<Result<PackOutput, unknown>>; readonly body…`

### WaterPontoon

- **Kind**: `type`
- **Signature**: `type WaterPontoon = Readonly<{ id: string; radiusM: number; enabled: boolean; centerM: Vec3; coefficientPositionM: Vec3; anchor: 'relative' | 'socket'; previousWaterState?: Readonly<{ inWater: boolea…`

### WaterPontoonCoefficientDiagnostic

- **Kind**: `type`
- **Signature**: `type WaterPontoonCoefficientDiagnostic = Readonly<{ code: 'sprung-axis-singular'; axis: 'x' | 'z'; determinantM2: number; thresholdM2: 1e-14; }>`

### WaterPontoonCoefficientPoint

- **Kind**: `type`
- **Signature**: `type WaterPontoonCoefficientPoint = Readonly<{ id: string; enabled: boolean; anchor: WaterPontoon['anchor']; coefficientSpace: 'root-local' | 'socket-parent-local'; coefficientPositionM: Vec3; massFr…`

### WaterPontoonCoefficients

- **Kind**: `type`
- **Signature**: `type WaterPontoonCoefficients = Readonly<{ sourceSuccess: boolean; sourceStatus: 'computed' | 'not-invoked'; centerOfMassM: Vec3; centerPontoonsOnCOM: boolean; branch: 'unselected' | 'inactive' | 'si…`

### waterPontoonContact

- **Kind**: `function`
- **Signature**: `(pontoon: WaterPontoonTrace, dynamics: PhysicsBodyDynamics) => WaterSplashWakeEvent["contact"]`
- **Summary**: The query and native pose belong to the force snapshot, before integration.

### WaterPontoonTrace

- **Kind**: `type`
- **Signature**: `type WaterPontoonTrace = Readonly<{ physicsStep: number; completedOverlapStep: number; fixedDeltaSeconds: number; fixedTimeSeconds: number; rootEntity: number; rootGeneration: number; pontoonId: stri…`

### WaterQuality

- **Kind**: `type`
- **Signature**: `type WaterQuality = 'Q0' | 'Q1' | 'Q2' | 'Q3' | 'Q4'`

### WaterQualityBudgetPolicy

- **Kind**: `class`
- **Signature**: `class WaterQualityBudgetPolicy { observe() }`
- **Summary**: Explicit measured budget policy; no assumed hardware limit or one-frame oscillation.

### WaterQualityThresholds

- **Kind**: `interface`
- **Signature**: `interface WaterQualityThresholds { lowerBytes; upperBytes; consecutiveFrames }`

| Member | Required | Type |
|---|---|---|
| `lowerBytes` | yes | `number` |
| `upperBytes` | yes | `number` |
| `consecutiveFrames` | yes | `number` |

### WaterQueryBodySnapshot

- **Kind**: `type`
- **Signature**: `type WaterQueryBodySnapshot = Pick< WaterBodySnapshot, | 'guid' | 'sceneGeneration' | 'asset' | 'worldMatrixM' | 'binding' | 'dependencies' | 'exclusionVolumes' >`

### WaterQueryField

- **Kind**: `type`
- **Signature**: `type WaterQueryField = 'location' | 'normal' | 'depth' | 'immersion' | 'velocity' | 'waves'`

### WaterQueryFlags

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly None: 0; readonly ComputeLocation: number; readonly ComputeNormal: number; readonly ComputeVelocity: number; readonly ComputeDepth: number; readonly ComputeImmersionDepth: number;…`
- **Summary**: Water query flags, independent of render and WaterInfo flags.

### WaterQueryFlagsValue

- **Kind**: `type`
- **Signature**: `type WaterQueryFlagsValue = number`

### waterQueryFootprintDigest

- **Kind**: `function`
- **Signature**: `(source: WaterBodySourceAsset, footprint: Omit<WaterBodyGeometrySnapshot["queryFootprint"], "digest">, cooked?: Pick<WaterBodyAsset, "oceanCenterM" | "geometryAuthoringWorldMatrixM">) => string`

### WaterQueryInput

- **Kind**: `type`
- **Signature**: `type WaterQueryInput = Readonly<{ positionM: Vec3; flags: WaterQueryFlagsValue; timeSeconds: number; nativePhysics?: Readonly<{ completedStep: number; timeSeconds: number }>; receiver?: WaterResidual…`

### waterQueryNeedsTerrain

- **Kind**: `function`
- **Signature**: `(snapshot: WaterBodySnapshot | undefined, input: WaterQueryInput) => boolean`

### WaterQueryResult

- **Kind**: `type`
- **Signature**: `type WaterQueryResult = Readonly<{ bodyGuid: string; bodyGeneration: number; adjustedFlags: WaterQueryFlagsValue; valid: ReadonlySet<WaterQueryField>; locationM?: Vec3; surfaceM?: Vec3; normalYUp?: V…`

### WaterQuerySource

- **Kind**: `type`
- **Signature**: `type WaterQuerySource = 'plane' | 'terrain' | 'spline' | 'baked' | 'exclusion'`

### waterQueryVolume

- **Kind**: `function`
- **Signature**: `(source: WaterBodySourceAsset) => Omit<WaterBodyGeometrySnapshot["queryVolume"], "digest">`

### waterQueryVolumeDigest

- **Kind**: `function`
- **Signature**: `(source: WaterBodySourceAsset, volume: Omit<WaterBodyGeometrySnapshot["queryVolume"], "digest">) => string`

### WaterRendererFacts

- **Kind**: `interface`
- **Signature**: `interface WaterRendererFacts { version; deviceGeneration; frameId; ready; noWaterSceneCopy; singleLayerOptics; waterSurfaceDepthNormalVelocity; waterSurfaceSsr, … (+14) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `deviceGeneration` | yes | `number` |
| `frameId` | yes | `number` |
| `ready` | yes | `boolean` |
| `noWaterSceneCopy` | yes | `boolean` |
| `singleLayerOptics` | yes | `boolean` |
| `waterSurfaceDepthNormalVelocity` | yes | `boolean` |
| `waterSurfaceSsr` | yes | `boolean` |
| `captureSky` | yes | `boolean` |
| `captureReflection` | no | `boolean` |
| `skyReflection` | no | `boolean` |
| `underwater` | yes | `Readonly<{ available: boolean; active: boolean; execution: 'executed' \| 'inactive'; }>` |
| `waterInfo` | yes | `Readonly<{ available: boolean; active: boolean; execution: 'produced' \| 'retained' \| 'inactive'; }>` |
| `gpuMesh` | yes | `boolean` |
| `cpuMesh` | yes | `boolean \| 'unavailable'` |
| `deferredLighting` | yes | `boolean` |
| `fluidSimulation` | no | `boolean` |
| `advancedShallow` | no | `boolean` |
| `oceanFft` | no | `boolean` |
| `riverBake` | no | `boolean \| 'unavailable'` |
| `appearanceAdapter` | no | `Readonly<{ kind: 'flat-transparent' \| 'cpu-field'; composed: boolean; sourceVersion: string; }>` |
| `passes` | yes | `readonly string[]` |

### WaterResidualQueryBinding

- **Kind**: `type`
- **Signature**: `type WaterResidualQueryBinding = Readonly<{ worldIdentity: string; bodyGuid: string; bodyGeneration: number; maximumAgeSeconds: number; }>`

### WaterResidualQueryDomain

- **Kind**: `type`
- **Signature**: `type WaterResidualQueryDomain = Readonly<{ resolution: number; centerXZ: readonly [number, number]; domainLengthM: number; baseHeightM: number; yawRadians: number; }>`

### WaterResidualQueryError

- **Kind**: `type`
- **Signature**: `type WaterResidualQueryError = Readonly<{ code: 'query-data-unavailable'; expected: string; hint: string; detail: Readonly<{ kind: 'local-residual'; reason: keyof typeof RESIDUAL_QUERY_REASONS; ageSe…`

### WaterResidualQueryField

- **Kind**: `type`
- **Signature**: `type WaterResidualQueryField = WaterResidualQueryRegion & WaterResidualQueryDomain & Readonly<{ binding: WaterResidualQueryBinding; recipeGuid: string; recipeVersion: string; patchGeneration: number;…`

### WaterResidualQueryReceiver

- **Kind**: `type`
- **Signature**: `type WaterResidualQueryReceiver = Readonly<{ entity: number; generation: number }>`

### WaterResidualQueryRegion

- **Kind**: `type`
- **Signature**: `type WaterResidualQueryRegion = Readonly<{ offset: readonly [number, number]; size: readonly [number, number]; }>`

### WaterResidualQueryResult

- **Kind**: `type`
- **Signature**: `type WaterResidualQueryResult = Result<WaterResidualQuerySample, WaterResidualQueryError>`

### WaterResidualQuerySample

- **Kind**: `type`
- **Signature**: `type WaterResidualQuerySample = Readonly<{ worldIdentity: string; bodyGuid: string; bodyGeneration: number; recipeGuid: string; recipeVersion: string; patchGeneration: number; deviceGeneration: numbe…`

### WaterResidualQuerySource

- **Kind**: `type`
- **Signature**: `type WaterResidualQuerySource = Readonly<{ binding: WaterResidualQueryBinding; domain: WaterResidualQueryDomain; field?: WaterResidualQueryField; }>`

### WaterRiverBakeCandidate

- **Kind**: `interface`
- **Signature**: `interface WaterRiverBakeCandidate { sourceKey; gridTextureSourceKey; normalTextureSourceKey; recipe; gridTexture; normalTexture }`

| Member | Required | Type |
|---|---|---|
| `sourceKey` | yes | `string` |
| `gridTextureSourceKey` | yes | `string` |
| `normalTextureSourceKey` | yes | `string` |
| `recipe` | yes | `BakedRecipe` |
| `gridTexture` | yes | `TextureAsset` |
| `normalTexture` | yes | `TextureAsset` |

### waterRiverBakeGeometryProjectionHash

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset) => string | undefined`
- **Summary**: Stable semantic identity for the River geometry and query facts carried by a Bake.

### WaterRiverBakeLoadedTexture

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeLoadedTexture = Readonly<{ readonly kind: 'loaded-texture-asset'; readonly handle: number; readonly guid: string; readonly revision: number; readonly asset: TextureAsset; }>`
- **Summary**: One loaded Pack texture snapshot and its Runtime owner identity/revision.

### WaterRiverBakeLoadedTextures

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeLoadedTextures = | Readonly<{ readonly version: 'water-river-bake/1'; readonly grid: WaterRiverBakeLoadedTexture; }> | Readonly<{ readonly version: 'water-river-bake/2'; readonly g…`

### WaterSimulationRecipeAsset

- **Kind**: `type`
- **Signature**: `type WaterSimulationRecipeAsset = WaterSimulationRuntimeAsset`

### waterSimulationRecipeContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<WaterPayload<"water-simulation-recipe">, "water-simulation-recipe">`

### WaterSimulationRecipeSourceAsset

- **Kind**: `type`
- **Signature**: `type WaterSimulationRecipeSource = { readonly kind: 'water-simulation-recipe' } & ( | WaterFluidSimulationSource | WaterAdvancedSimulationSource )`

### WaterSnapshotLease

- **Kind**: `type`
- **Signature**: `type WaterSnapshotLease = Readonly<{ snapshot: WaterBodySnapshot }>`

### waterSolverBodySnapshot

- **Kind**: `function`
- **Signature**: `(body: WaterBodySnapshot, terrainEntities: readonly number[], groundGeneration: number, localResidual?: WaterResidualQuerySource) => WaterSolverBodySnapshot`
- **Summary**: Only detached Water POD enters the worker; native world bytes travel through the backend separately.

### WaterSolverBodySnapshot

- **Kind**: `type`
- **Signature**: `type WaterSolverBodySnapshot = Readonly<{ entity: number; body: WaterQueryBodySnapshot; terrainEntities: readonly number[]; groundGeneration: number; localResidual?: WaterResidualQuerySource; }>`

### WaterSplashWakeEvent

- **Kind**: `type`
- **Signature**: `type WaterSplashWakeEvent = Readonly<{ sourcePhysicsStep: number; queryTimeSeconds: number; fixedDeltaSeconds: number; rootEntity: number; rootGeneration: number; pontoonId: string; bodyGuid?: string…`

### WaterSplineInterpolationMode

- **Kind**: `type`
- **Signature**: `type WaterSplineInterpolationMode = NonNullable<WaterSplinePoint['interpolationMode']>`

### WaterSplineMetadataField

- **Kind**: `type`
- **Signature**: `type WaterSplineMetadataField = keyof WaterSplineMetadataDefaults`

### WaterSplinePoint

- **Kind**: `type`
- **Signature**: `type WaterSplinePoint = WaterBodyAsset['spline']['points'][number]`

### WaterSplinePointInput

- **Kind**: `type`
- **Signature**: `type WaterSplinePointInput = Omit< Partial<WaterSplinePoint>, 'positionM' | 'arriveTangentM' | 'leaveTangentM' | 'up' > & Pick<WaterSplinePoint, 'positionM' | 'arriveTangentM' | 'leaveTangentM' | 'up…`

### waterSplineSample

- **Kind**: `function`
- **Signature**: `(snapshot: WaterQueryBodySnapshot, positionM: Vec3) => Readonly<{ key: number; positionM: Vec3; tangent: Vec3; speedMps: number; }> | undefined`
- **Summary**: Current accepted world spline geometry for the synchronous River force owner.

### WaterSubfeature

- **Kind**: `type`
- **Signature**: `type WaterSubfeature = | 'gpu-mesh' | 'async-buoyancy' | 'fluid-simulation' | 'advanced-shallow' | 'river-bake' | 'ocean-fft'`

### WaterSurfaceSourceDescriptor

- **Kind**: `type`
- **Signature**: `type WaterSurfaceSourceDescriptor = Readonly<{ readonly bodyGuid: string; readonly bodyBindingGeneration: number; readonly sourceBodyGeneration: number; readonly source: 'live' | 'baked'; readonly so…`
- **Summary**: CPU-only source identity/domain; renderer handles stay in Render and host owners.

### WaterSystem

- **Kind**: `class`
- **Signature**: `class WaterSystem { setMeshEdgeOverlayEnabled(), meshEdgeOverlayEnabled(), buildLiveZoneMeshViews(), zoneSnapshots(), #blockingBake(), #buildAdmittedBody(), mountBody(), #validateReloadRetained() }`
- **Summary**: Scene-local CPU owner.

### WaterTerrainQueryResolver

- **Kind**: `type`
- **Signature**: `type WaterTerrainQueryResolver = ( body: WaterQueryBodySnapshot, ground: WaterZoneGroundQuerySnapshot | undefined, positionM: readonly [number, number, number], ) => WaterTerrainQuerySample | undefin…`

### WaterTerrainQuerySample

- **Kind**: `type`
- **Signature**: `type WaterTerrainQuerySample = Readonly<{ heightM: number; providerGuid: string; providerVersion: number; zoneGeneration: number; groundGeneration: number; }>`

### WaterViewAudioTransition

- **Kind**: `interface`
- **Signature**: `interface WaterViewAudioTransition { viewId; traceGeneration; underwater; immersionDepthM }`

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `traceGeneration` | yes | `number` |
| `underwater` | yes | `boolean` |
| `immersionDepthM` | yes | `number` |

### WaterViewCandidate

- **Kind**: `interface`
- **Signature**: `interface WaterViewCandidate { bodyGuid; bodyGeneration; colliderId; hasWaves; overlapMaterialPriority; outcome; query?; queryError? }`

| Member | Required | Type |
|---|---|---|
| `bodyGuid` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `colliderId` | yes | `number` |
| `hasWaves` | yes | `boolean` |
| `overlapMaterialPriority` | yes | `number` |
| `outcome` | yes | `'selected' \| 'accepted' \| WaterViewRejection` |
| `query` | no | `WaterQueryResult` |
| `queryError` | no | `WaterError` |

### WaterViewError

- **Kind**: `type`
- **Signature**: `type WaterViewError = Readonly<{ code: 'water-view-input-invalid' | 'water-view-sweep-unavailable' | 'water-view-sweep-failed'; expected: string; hint: string; detail: Readonly<{ field: string; cause…`

### WaterViewInput

- **Kind**: `interface`
- **Signature**: `interface WaterViewInput { viewId; traceGeneration; positionM; timeSeconds; nearPlaneCornerDistanceM; postProcessEnabled? }`

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `traceGeneration` | yes | `number` |
| `positionM` | yes | `Vec3` |
| `timeSeconds` | yes | `number` |
| `nearPlaneCornerDistanceM` | yes | `number` |
| `postProcessEnabled` | no | `boolean` |

### WaterViewRejection

- **Kind**: `type`
- **Signature**: `type WaterViewRejection = | 'not-water' | 'not-rendered' | 'missing-post-process' | 'query-failed' | 'excluded' | 'lower-surface' | 'outside-tolerance'`

### WaterViewSelectionInput

- **Kind**: `interface`
- **Signature**: `interface WaterViewSelectionInput { view; sceneGeneration; bodies; collisionFilterMask; isBodyRendered?; physics; queryBody }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `WaterViewInput` |
| `sceneGeneration` | yes | `number` |
| `bodies` | yes | `readonly WaterBodySnapshot[]` |
| `collisionFilterMask` | yes | `number` |
| `isBodyRendered` | no | `(body: WaterBodySnapshot) => boolean` |
| `physics` | yes | `Pick<PhysicsWorld, 'sweepSphereAll'> \| undefined` |
| `queryBody` | yes | `( bodyGuid: string, query: WaterQueryInput, ) => Result<WaterQueryResult, WaterError>` |

### WaterViewState

- **Kind**: `interface`
- **Signature**: `interface WaterViewState { viewId; traceGeneration; sceneGeneration; trace; candidates; selectedBody?; selectedBodyGeneration?; intersection, … (+4) }`
- **Summary**: Independent consumers share one selection receipt, never one underwater boolean.

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `traceGeneration` | yes | `number` |
| `sceneGeneration` | yes | `number` |
| `trace` | yes | `Readonly<{ coarse: readonly SphereSweepHit[]; precise: readonly SphereSweepHit[]; usedPrecise: bool…` |
| `candidates` | yes | `readonly WaterViewCandidate[]` |
| `selectedBody` | no | `string` |
| `selectedBodyGeneration` | no | `number` |
| `intersection` | yes | `WaterIntersection` |
| `visualPpActive` | yes | `boolean` |
| `immersionDepthM` | yes | `number` |
| `audioUnderwater` | yes | `boolean` |
| `postProcess` | no | `Readonly<{ materialGuid: string; enabled: boolean; priority: number; blendRadiusM: number; blendWei…` |

### WaterVisualContact

- **Kind**: `interface`
- **Signature**: `interface WaterVisualContact { kind; sourceIdentity; sourcePhysicsStep; queryTimeSeconds; rootEntity; rootGeneration; probeId; bodyGuid, … (+4) }`
- **Summary**: Confirmed CPU query contact; this does not represent a force or GPU fluid sample.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'visual-probe'` |
| `sourceIdentity` | yes | `string` |
| `sourcePhysicsStep` | yes | `number` |
| `queryTimeSeconds` | yes | `number` |
| `rootEntity` | yes | `number` |
| `rootGeneration` | yes | `number` |
| `probeId` | yes | `string` |
| `bodyGuid` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `phase` | yes | `'contact'` |
| `coverage` | yes | `number` |
| `contact` | yes | `Extract<WaterSplashWakeEvent['contact'], { kind: 'water-plane-intersection' }>` |

### WaterVisualContactState

- **Kind**: `interface`
- **Signature**: `interface WaterVisualContactState { roots; contacts; failures }`

| Member | Required | Type |
|---|---|---|
| `roots` | yes | `readonly Readonly<{ rootEntity: number; rootGeneration: number; sourceIdentity: string; }>[]` |
| `contacts` | yes | `readonly WaterVisualContact[]` |
| `failures` | yes | `readonly Readonly<{ entity: number; code: \| 'water-contact-probes-invalid' \| 'water-contact-body-un…` |

### waterWaveDepthAttenuation

- **Kind**: `function`
- **Signature**: `(depthM: number, depthMaskM: number) => number`

### WaterWaveGenerator

- **Kind**: `type`
- **Signature**: `type WaterWaveGenerator = ( source: WaterWaveGeneratorInput, ) => Result<readonly WaterWaveSource[], WaterError>`

### WaterWaveGeneratorInput

- **Kind**: `type`
- **Signature**: `type WaterWaveGeneratorInput = Extract< WaterWaveSetSource['waveSource'], { readonly kind: 'generated' } >`

### WaterWaveGeneratorRegistry

- **Kind**: `class`
- **Signature**: `class WaterWaveGeneratorRegistry { register(), resolve() }`

### WaterWaveImpulse

- **Kind**: `type`
- **Signature**: `type WaterWaveImpulse = Readonly<{ positionXZ: readonly [number, number]; radiusM: number; velocityImpulseMps: number; timeSeconds: number; sourceReceiver?: WaterResidualQueryReceiver; }>`
- **Summary**: A zero-volume localized vertical-velocity impulse, evolved by the gravity-wave field.

### WaterWaveQueryInfo

- **Kind**: `type`
- **Signature**: `type WaterWaveQueryInfo = Readonly<{ timeSeconds: number; heightM: number; maxHeightM: number; attenuation: number; normalYUp: Vec3; }>`

### WaterWaveSetAsset

- **Kind**: `type`
- **Signature**: `type WaterWaveSetAsset = WaterWaveSetRuntimeAsset`

### waterWaveSetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<WaterWaveSetAsset, "water-wave-set">`

### WaterWaveSetSourceAsset

- **Kind**: `type`
- **Signature**: `type WaterWaveSetSource = { readonly kind: 'water-wave-set'; readonly waveSource: | { readonly kind: 'generated'; readonly seed: number; readonly generatorId: string; readonly generatorVersion: strin…`

### WaterWaveSource

- **Kind**: `type`
- **Signature**: `type WaterWaveSource = { readonly directionXZ: WaterVec2; readonly wavelengthM: number; readonly amplitudeM: number; readonly steepness: number; }`

### WaterWaveUploadBody

- **Kind**: `type`
- **Signature**: `type WaterWaveUploadBody = Readonly<{ worldId: number; worldIdentity: string; bodyGuid: string; waveSetGuid?: string; bodyGeneration: number; zoneGeneration: number; waveSet: CookedGerstnerWaveSet; t…`

### WaterWaveUploadPlan

- **Kind**: `type`
- **Signature**: `type WaterWaveUploadPlan = Readonly<{ bodyData: readonly WaterBodyData[]; waves: readonly CookedGerstnerWave[]; bodyBuffer: Uint8Array; waveBuffer: Uint8Array; bodyIndices: ReadonlyMap<string, number…`

### WaterWaveUploadSnapshotContext

- **Kind**: `type`
- **Signature**: `type WaterWaveUploadSnapshotContext = Readonly<{ worldId: number; worldIdentity: string; timeSeconds: number; previousTimeSeconds: number; heightSource: WaterBodyHeightSourceMode; dynamicBoundsCenter…`

### waterWorldInertiaTorque

- **Kind**: `function`
- **Signature**: `(dynamics: PhysicsBodyDynamics, angularAcceleration: Vec3) => Vec3`

### WaterZoneAsset

- **Kind**: `type`
- **Signature**: `type WaterZoneAsset = WaterZoneRuntimeAsset`

### WaterZoneBinding

- **Kind**: `type`
- **Signature**: `type WaterZoneBinding = | { readonly kind: 'bound'; readonly zoneGuid: string; readonly zoneGeneration: number; readonly worldMatrixM: readonly number[]; } | { readonly kind: 'zone-unbound'; readonly…`

### waterZoneContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<WaterZoneSource, "water-zone">`

### WaterZoneEnumerator

- **Kind**: `type`
- **Signature**: `type WaterZoneEnumerator = () => readonly { readonly guid: string; readonly generation: number; readonly asset: WaterZoneAsset; }[]`

### WaterZoneGroundQuerySnapshot

- **Kind**: `type`
- **Signature**: `type WaterZoneGroundQuerySnapshot = Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly pending: boolean; readonly providers: readonly Readonl…`
- **Summary**: Metadata-only view used by the internal high-frequency terrain query resolver.

### WaterZoneGroundSnapshot

- **Kind**: `type`
- **Signature**: `type WaterZoneGroundSnapshot = Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly WaterZoneTerrainProviderInput[]; readon…`
- **Summary**: Zone-owned, intersecting Landscape inputs consumed by WaterInfo ground capture.

### WaterZoneMeshPublication

- **Kind**: `type`
- **Signature**: `type WaterZoneMeshPublication = Readonly<{ zoneGuid: string; zoneGeneration: number; waterInfoFormat: 'rgba16float' | 'rgba32float'; viewId: string; publicationGeneration: number; sourceGenerations: …`

### WaterZoneResolver

- **Kind**: `type`
- **Signature**: `type WaterZoneResolver = (guid: string) => | { readonly generation: number; readonly worldMatrixM?: readonly number[]; readonly asset?: WaterZoneAsset; } | undefined`

### WaterZoneSnapshot

- **Kind**: `type`
- **Signature**: `type WaterZoneSnapshot = Readonly<{ guid: string; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneAsset; }>`

### WaterZoneSourceAsset

- **Kind**: `type`
- **Signature**: `type WaterZoneSource = { readonly kind: 'water-zone'; readonly extentM: { readonly spanXM: number; readonly spanZM: number }; readonly tileSizeM: number; readonly tessellationFactor: number; readonly…`

### WaterZoneTerrainProviderInput

- **Kind**: `type`
- **Signature**: `type WaterZoneTerrainProviderInput = Readonly<{ readonly entity: number; readonly terrainGuid: string; readonly terrainVersion: number; readonly worldMatrixM: readonly number[]; readonly boundsXZ: Re…`

### WaterZoneViewWindow

- **Kind**: `type`
- **Signature**: `type WaterZoneViewWindow = Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; sourceGeneration: number; centerM: readonly [number, number, number]; centerXZ: readonly [number, numbe…`
