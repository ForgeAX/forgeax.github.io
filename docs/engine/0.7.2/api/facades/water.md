# @forgeax/engine/water

> ForgeAX Engine 0.7.2 · Tier: `game` · 204 exports

```ts
import { ... } from '@forgeax/engine/water';
```

## Exports

### buildRiverPhysicsCandidateInput

- **Kind**: `function`
- **Signature**: `(input: { entity: number; sourceKey: string; revision: number; segments: readonly RiverSegmentGeometry[]; }) => Result<DerivedPhysicsCandidateInput, AssetError>`

### buildWaterBodyGeometry

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, options?: WaterBodyGeometryOptions) => Result<WaterBodyGeometry, AssetError>`

### buildWaterMaterialFamily

- **Kind**: `function`
- **Signature**: `(packageId: PackageId, prefix?: string, values?: Readonly<Record<string, MaterialValue>>, options?: WaterMaterialFamilyOptions) => WaterMaterialFamily`
- **Summary**: Ordinary root/child assets with consumer-authored Pack texture references.

### buildWaterMeshView

- **Kind**: `function`
- **Signature**: `(input: WaterMeshBuildInput, view: WaterMeshViewInput) => Result<WaterMeshViewReceipt, AssetError>`

### buildWaterPackOutputs

- **Kind**: `function`
- **Signature**: `(sources: Readonly<Record<string, WaterPackSourceEntry | unknown>>, options?: WaterPackCookOptions) => Promise<Result<PackOutputMap, WaterError>>`
- **Summary**: Cook Water assets and their GUID-linked geometry outputs in one deterministic Pack build map.

### buildWaterPhysicsCandidateInput

- **Kind**: `function`
- **Signature**: `(input: WaterPhysicsCandidateInput) => Result<DerivedPhysicsCandidateInput, AssetError>`

### buildWaterWaveUploadBody

- **Kind**: `function`
- **Signature**: `(snapshot: WaterBodySnapshot, context: WaterWaveUploadSnapshotContext, preparation?: WaterBodyWavePreparation) => Result<WaterWaveUploadBody, WaterError>`

### buildWaterWaveUploadPlan

- **Kind**: `function`
- **Signature**: `(bodies: readonly WaterWaveUploadBody[]) => ResultErr<WaterError> | ResultOk<Readonly<{ bodyData: readonly WaterBodyData[]; waves: readonly CookedGerstnerWave[]; bodyBuffer: Uint8Array<ArrayBufferLik…`

### computeWaterPontoonCoefficients

- **Kind**: `function`
- **Signature**: `(pontoons: readonly WaterPontoon[], centerOfMassM: Vec3, centerPontoonsOnCOM?: boolean, allowInactive?: boolean) => Result<WaterPontoonCoefficients, WaterBuoyancyError>`

### CookedGerstnerWave

- **Kind**: `interface`
- **Signature**: `interface CookedGerstnerWave { directionXZ; amplitudeM; wavelengthM; steepness; kPerM; omegaPerSec; gpuQ; cpuQM, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `directionXZ` | yes | `Vec2` |
| `amplitudeM` | yes | `number` |
| `wavelengthM` | yes | `number` |
| `steepness` | yes | `number` |
| `kPerM` | yes | `number` |
| `omegaPerSec` | yes | `number` |
| `gpuQ` | yes | `number` |
| `cpuQM` | yes | `number` |
| `maxHeightM` | yes | `number` |

### CookedGerstnerWaveSet

- **Kind**: `interface`
- **Signature**: `interface CookedGerstnerWaveSet { inputDigest; waves; depthMaskM; maxWaveHeightM; timeSource }`

| Member | Required | Type |
|---|---|---|
| `inputDigest` | yes | `string` |
| `waves` | yes | `readonly CookedGerstnerWave[]` |
| `depthMaskM` | yes | `number` |
| `maxWaveHeightM` | yes | `number` |
| `timeSource` | yes | `WaterWaveSetAsset['timeSource']` |

### cookGerstnerWaveSet

- **Kind**: `function`
- **Signature**: `(asset: WaterWaveSetAsset) => Result<CookedGerstnerWaveSet, WaterError>`

### cookWaterAsset

- **Kind**: `function`
- **Signature**: `(source: unknown, options?: { readonly generateWaves?: WaterWaveGenerator; }) => Result<CookedWaterAsset, WaterError>`

### createWaterInfoContext

- **Kind**: `function`
- **Signature**: `(input: WaterInfoContextInput, reservation: WaterInfoSliceReservation) => WaterInfoContext | undefined`

### createWaterZoneViewWindow

- **Kind**: `function`
- **Signature**: `(zone: WaterZoneSnapshot, viewId: string, positionM: ArrayLike<number>, sourceGeneration: number, previous?: WaterZoneViewWindow) => WaterZoneViewWindow`
- **Summary**: Resolve the active Zone view window aligned to UE 5.8 `FWaterViewExtension::UpdateViewInfo`: tile-grid-snapped sliding window with 150m hysteresis margin (`updateHalfExtentXZ`).

### decodeWaterInfoGroundHeight

- **Kind**: `function`
- **Signature**: `(sample: readonly [number, number, number, number], context: Pick<WaterInfoContext, "groundYMinM" | "waterYMaxM">) => number`

### decodeWaterRiverBake

- **Kind**: `function`
- **Signature**: `(spec: WaterRiverBakeGridSpec, loaded: WaterRiverBakeLoadedTextures) => Result<WaterBakedQueryGrid, WaterRiverBakeDecodeError>`
- **Summary**: Decodes a river-bake grid from loaded texture metadata and optional unit-normal texture.

### encodeWaterRiverBakeTexture

- **Kind**: `function`
- **Signature**: `(width: number, height: number, samples: Float32Array, format?: WaterRiverBakeFormat) => Result<TextureAsset, WaterRiverBakeDecodeError>`
- **Summary**: Encodes 4-channel river flow samples (heightOffsetM, depthM, vx, vz) into a TextureAsset.

### evaluateGerstnerWavesCpuFull

- **Kind**: `function`
- **Signature**: `(input: GerstnerEvaluationInput) => GerstnerEvaluation`
- **Summary**: UE 5.8 GerstnerWaveEvaluation::GetWaveHeightAtPosition two-sample steepness inversion.

### evaluateGerstnerWavesCpuSimple

- **Kind**: `function`
- **Signature**: `(input: GerstnerEvaluationInput) => number`
- **Summary**: UE 5.8 GerstnerWaveEvaluation::GetSimpleWaveHeightAtPosition.

### evaluateGerstnerWavesGpuForward

- **Kind**: `function`
- **Signature**: `(input: GerstnerEvaluationInput) => GerstnerEvaluation`

### flattenSplineSegments

- **Kind**: `function`
- **Signature**: `(segments: readonly (readonly WaterSplinePoint[])[], closed: boolean) => WaterSplinePoint[]`

### GerstnerEvaluation

- **Kind**: `interface`
- **Signature**: `interface GerstnerEvaluation { displacementM; normalYUp; velocityMPerSec }`

| Member | Required | Type |
|---|---|---|
| `displacementM` | yes | `Vec3` |
| `normalYUp` | yes | `Vec3` |
| `velocityMPerSec` | yes | `Vec3` |

### interpolateWaterSplineRotation

- **Kind**: `function`
- **Signature**: `(start: WaterSplinePoint, end: WaterSplinePoint, t: number) => WaterSplineQuaternion | undefined`

### MAX_WATER_MESH_TREE_NODES

- **Kind**: `const`
- **Signature**: `131071`

### prepareWaterFluidFrame

- **Kind**: `function`
- **Signature**: `(input: WaterFluidInstanceInput, simulationGeneration: number, timeSeconds: number, deviceGeneration: number, sourceFrame: number, pendingImpulses: readonly WaterFluidQueuedImpulse[], submittedFrame?…`

### queryWaterBodySnapshot

- **Kind**: `function`
- **Signature**: `(snapshot: WaterQueryBodySnapshot | undefined, input: WaterQueryInput, terrainSample?: WaterTerrainQuerySample) => Result<WaterQueryResult, WaterError>`

### resolveWaterSplinePoints

- **Kind**: `function`
- **Signature**: `(spline: WaterSplineAsset) => readonly WaterSplinePoint[]`

### RiverSegmentGeometry

- **Kind**: `type`
- **Signature**: `type RiverSegmentGeometry = Readonly<{ controlPointIndex: number; start: WaterSplinePoint; end: WaterSplinePoint; samples: readonly WaterSplinePoint[]; forwardAxis: 'x'; splineUpDir: Vec3; smoothInte…`

### riverSplineCollisionConvexes

- **Kind**: `function`
- **Signature**: `(start: WaterSplinePoint, end: WaterSplinePoint) => readonly Float32Array[]`

### rotateWaterVector

- **Kind**: `function`
- **Signature**: `(quaternion: PhysicsBodyDynamics["rotation"], vector: Vec3) => Vec3`

### sampleSplineSegments

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, toleranceM: number, matrix?: readonly number[]) => WaterSplinePoint[][]`

### selectWaterView

- **Kind**: `function`
- **Signature**: `(input: WaterViewSelectionInput) => Result<WaterViewState, WaterViewError>`
- **Summary**: Zero-FFI, zero-allocation camera underwater & split-lens selection aligned with UE 5.8 WaterSubsystem.

### SIMPLE_GERSTNER_WAVE_GENERATOR_DEFAULTS

- **Kind**: `const`
- **Signature**: `Readonly<{ count: number; randomness: number; wavelengthMinM: number; wavelengthMaxM: number; wavelengthFalloff: number; amplitudeMinM: number; amplitudeMaxM: number; amplitudeFalloff: number; windAn…`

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

### sphericalCapVolumeM3

- **Kind**: `function`
- **Signature**: `(radiusM: number, immersionM: number) => number`

### stepWaterBuoyancy

- **Kind**: `function`
- **Signature**: `(input: WaterBuoyancyStepInput) => ResultErr<WaterBuoyancyError> | ResultOk<{ splashWakeEvents: readonly Readonly<{ phase: "exited" | "wake" | "entered"; positionM: Vec3; forceN: Vec3; contact: Reado…`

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

### WATER_BUOYANCY_DEFAULTS

- **Kind**: `const`
- **Signature**: `Readonly<{ buoyancyCoefficientNPerM3: 1000; dampingNPerMps: 1000; dampingNPerMpsSquared: 100; rampMinSpeedMps: number; rampMaxSpeedMps: number; rampMax: 1; maxBuoyantForceN: 50000; centerPontoonsOnCO…`
- **Summary**: Synchronous water buoyancy defaults in SI units.

### WATER_BUOYANCY_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterBuoyancyState>`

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
- **Signature**: `"eb4baad1"`

### WATER_MISSING_MATERIAL_ABI

- **Kind**: `const`
- **Signature**: `Readonly<{ surface: readonly ["surface"]; 'river-to-lake-transition': readonly ["transition"]; 'river-to-ocean-transition': readonly ["transition"]; 'water-info': readonly ["WaterInfo"]; lod: readonl…`

### WATER_SURFACE_PARAMETERS

- **Kind**: `const`
- **Signature**: `readonly MaterialParameter[]`
- **Summary**: Author-time optical values are stored in inverse meters.

### WATER_SYSTEM_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterSystem>`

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

### WaterAsset

- **Kind**: `type`
- **Signature**: `type WaterAsset = | WaterBodySourceAsset | WaterZoneSourceAsset | WaterWaveSetSource | WaterSimulationRecipeSource`

### waterAssetDecoderContributions

- **Kind**: `const`
- **Signature**: `readonly [AssetDecoderContribution<WaterBodyAsset, "water-body">, AssetDecoderContribution<WaterZoneSource, "water-zone">, AssetDecoderContribution<WaterWaveSetAsset, "water-wave-set">, AssetDecoderC…`

### WaterBakedQueryGrid

- **Kind**: `type`
- **Signature**: `type WaterBakedQueryGrid = Readonly<{ originXZ: Vec2; originY: number; spacingXZ: Vec2; width: number; height: number; samples: Float32Array; }>`

### WaterBakedQueryPublication

- **Kind**: `type`
- **Signature**: `type WaterBakedQueryPublication = | (WaterBakedQuerySource & Readonly<{ kind: 'live-capture' }>) | (WaterBakedQuerySource & Readonly<{ kind: 'durable-pack' }>)`

### WaterBakedQuerySource

- **Kind**: `type`
- **Signature**: `type WaterBakedQuerySource = NonNullable<WaterQueryInput['baked']>`

### WaterBakedUploadSource

- **Kind**: `interface`
- **Signature**: `interface WaterBakedUploadSource { bodyIndex; worldIdentity; bodyGuid; bodyGeneration; zoneGeneration; descriptorRange; sampleRange }`

| Member | Required | Type |
|---|---|---|
| `bodyIndex` | yes | `number` |
| `worldIdentity` | yes | `string` |
| `bodyGuid` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `zoneGeneration` | yes | `number` |
| `descriptorRange` | yes | `readonly [number, number]` |
| `sampleRange` | yes | `readonly [number, number]` |

### WaterBodyAsset

- **Kind**: `type`
- **Signature**: `type WaterBodyAsset = Omit<RawWaterBodyRuntimeAsset, 'transitionContinuity'>`

### waterBodyCollisionDescriptor

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, oceanHalfExtentsM?: Vec2 | undefined, customCollisionMesh?: MeshAsset, bodyWorldMatrixM?: readonly number[]) => WaterBodyCollisionDescriptor | null`

### WaterBodyCollisionDescriptor

- **Kind**: `type`
- **Signature**: `type WaterBodyCollisionDescriptor = Readonly<{ footprint: WaterBoundary; minimumYM: number; maximumYM: number; riverSegmentConvexes?: readonly (readonly (readonly Vec3[])[])[]; riverSegmentConvexTopC…`

### WaterBodyData

- **Kind**: `interface`
- **Signature**: `interface WaterBodyData { firstWave; waveCount; bodyGeneration; flags; timeSeconds; previousTimeSeconds; depthMaskM; maxWaveHeightM, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `firstWave` | yes | `number` |
| `waveCount` | yes | `number` |
| `bodyGeneration` | yes | `number` |
| `flags` | yes | `number` |
| `timeSeconds` | yes | `number` |
| `previousTimeSeconds` | yes | `number` |
| `depthMaskM` | yes | `number` |
| `maxWaveHeightM` | yes | `number` |
| `tileOriginHighXZ` | yes | `Vec2` |
| `tileOriginLowXZ` | yes | `Vec2` |
| `tileLengthM` | yes | `number` |
| `edgeBlendWidthM` | yes | `number` |
| `baseHeightM` | yes | `number` |
| `heightSource` | yes | `WaterBodyHeightSource` |
| `dynamicBoundsCenterExtentXZ` | no | `readonly [number, number, number, number]` |

### WaterBodyGeometry

- **Kind**: `type`
- **Signature**: `type WaterBodyGeometry = Readonly<{ visibleMesh?: MeshAsset; visibleSegments?: readonly MeshAsset[]; waterInfoMesh?: MeshAsset; dilatedWaterInfoMesh?: MeshAsset; collisionMesh?: MeshAsset; riverSegme…`

### WaterBodyHeightSource

- **Kind**: `type`
- **Signature**: `type WaterBodyHeightSource = WaterBodyHeightSourceMode & Readonly<{ fixedHeightM: number; fixedDepthM: number; fixedVelocityXZ: Vec2 }>`

### WaterBodyHeightSourceMode

- **Kind**: `type`
- **Signature**: `type WaterBodyHeightSourceMode = | Readonly<{ kind: 'fixed' }> | Readonly<{ kind: 'water-info'; zoneIndex: number; slice: number }> | Readonly<{ kind: 'baked'; zoneIndex: number; slice: number }>`

### WaterBodyInput

- **Kind**: `type`
- **Signature**: `type WaterBodyInput = Omit< WaterBodySource, | 'spline' | 'baseHeightM' | 'overlapPriority' | 'maxWaveHeightM' | 'surfaceMaterialGuid' | 'flags' | 'collision' | 'queryFootprint' > & { readonly spline…`
- **Summary**: UE-aligned minimal author input for `water-body`; omitted material slots default to `WaterContent.materials`.

### waterBodyOwnerKey

- **Kind**: `function`
- **Signature**: `(worldIdentity: string, bodyGuid: string, bodyGeneration: number, zoneGeneration: number) => string`

### waterBodyQueryPrismParts

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset) => Result<readonly Float32Array[], AssetError>`

### waterBodyRenderBounds

- **Kind**: `function`
- **Signature**: `(body: WaterBodyAsset, matrix: readonly number[], staticMeshPositions?: readonly ReadonlyMeshAttributeWindow[]) => WaterBodyRenderBounds | undefined`

### WaterBodyRenderBounds

- **Kind**: `type`
- **Signature**: `type WaterBodyRenderBounds = Readonly<{ componentYM: readonly [number, number]; rasterYM: readonly [number, number]; captureYM: readonly [number, number]; }>`

### WaterBodySnapshot

- **Kind**: `type`
- **Signature**: `type WaterBodySnapshot = Readonly<{ guid: string; sourceAssetGuid: string; instanceEntity?: number; worldMatrixM: readonly number[]; sourceVersion: string; sourcePublication?: Readonly<{ sourceRevisi…`

### WaterBodySourceAsset

- **Kind**: `type`
- **Signature**: `type WaterBodySourceAsset = Omit<RawWaterBodySourceAsset, 'transitionContinuity'>`

### WaterBodyType

- **Kind**: `type`
- **Signature**: `type WaterBodyType = 'river' | 'lake' | 'ocean' | 'custom'`

### waterBodyWaveOriginXZ

- **Kind**: `function`
- **Signature**: `(snapshot: Pick<WaterBodySnapshot, "asset" | "worldMatrixM">) => Vec2`

### WaterBoundary

- **Kind**: `type`
- **Signature**: `type WaterBoundary = Readonly<{ outer: readonly Vec2[]; holes: readonly (readonly Vec2[])[]; }>`

### WaterBuoyancyCandidateTrace

- **Kind**: `interface`
- **Signature**: `interface WaterBuoyancyCandidateTrace { overlap; bodyGuid?; bodyGeneration?; splineSample?; result; isInWater }`

| Member | Required | Type |
|---|---|---|
| `overlap` | yes | `PhysicsSensorOverlap` |
| `bodyGuid` | no | `string` |
| `bodyGeneration` | no | `number` |
| `splineSample` | no | `SplineSample` |
| `result` | yes | `Result<WaterQueryResult, WaterBuoyancyFailure>` |
| `isInWater` | yes | `boolean` |

### WaterBuoyancyCoefficientCache

- **Kind**: `class`
- **Signature**: `class WaterBuoyancyCoefficientCache { resolve() }`

### WaterBuoyancyError

- **Kind**: `interface`
- **Signature**: `interface WaterBuoyancyError { code; expected; hint; detail; coefficientSolve? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `WaterBuoyancyErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `WaterBuoyancyErrorDetail` |
| `coefficientSolve` | no | `WaterPontoonCoefficients` |

### WaterBuoyancyErrorDetail

- **Kind**: `interface`
- **Signature**: `interface WaterBuoyancyErrorDetail { kind; reason }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `reason` | yes | `string` |

### WaterBuoyancyFailure

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyFailure = WaterBuoyancyError | WaterError | PhysicsFixedError`

### WaterBuoyancyForceEvent

- **Kind**: `interface`
- **Signature**: `interface WaterBuoyancyForceEvent { physicsStep; rootEntity; rootGeneration; pontoonId; bodyGuid; bodyGeneration; positionM; forceN, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `physicsStep` | yes | `number` |
| `rootEntity` | yes | `number` |
| `rootGeneration` | yes | `number` |
| `pontoonId` | yes | `string` |
| `bodyGuid` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `positionM` | yes | `Vec3` |
| `forceN` | yes | `Vec3` |
| `torqueNm` | yes | `Vec3` |

### WaterBuoyancySettings

- **Kind**: `type`
- **Signature**: `type WaterBuoyancySettings = { readonly [K in keyof BuoyancyDefaults]: BuoyancyDefaults[K] extends boolean ? boolean : number; }`

### WaterBuoyancyState

- **Kind**: `interface`
- **Signature**: `interface WaterBuoyancyState { steps; forceEvents; splashWakeEvents }`

| Member | Required | Type |
|---|---|---|
| `steps` | yes | `readonly Readonly<{ entity: number; result: Result<WaterBuoyancyStep, WaterBuoyancyFailure>; }>[]` |
| `forceEvents` | yes | `readonly WaterBuoyancyForceEvent[]` |
| `splashWakeEvents` | yes | `readonly WaterSplashWakeEvent[]` |

### WaterBuoyancyStep

- **Kind**: `type`
- **Signature**: `type WaterBuoyancyStep = Readonly< Extract<ReturnType<typeof stepWaterBuoyancy>, { ok: true }>['value'] >`

### WaterDependencyLoadFailure

- **Kind**: `type`
- **Signature**: `type WaterDependencyLoadFailure = Readonly<{ code: string; expected: string; hint: string; detail?: unknown; }>`

### WaterDependencyResolver

- **Kind**: `type`
- **Signature**: `type WaterDependencyResolver = (asset: WaterBodyAsset) => readonly WaterDependencySnapshot[]`

### WaterDependencySnapshot

- **Kind**: `type`
- **Signature**: `type WaterDependencySnapshot = Readonly<{ guid: string; kind: string; field?: string; actualKind?: string; payload?: unknown; materialRequiresBakedSource?: boolean; }> & ( | Readonly<{ status: 'valid…`

### WaterError

- **Kind**: `type`
- **Signature**: `type WaterError = { readonly code: WaterErrorCode; readonly expected: string; readonly hint: string; readonly detail?: unknown; }`

### WaterErrorCode

- **Kind**: `type`
- **Signature**: `type WaterErrorCode = | 'invalid-source' | 'missing-dependency' | 'stale-generation' | 'zone-unbound' | 'wave-upload-capacity-exceeded' | 'body-unregistered' | 'null-spline-metadata' | 'invalid-query…`

### WaterExclusionVolumeSnapshot

- **Kind**: `type`
- **Signature**: `type WaterExclusionVolumeSnapshot = Readonly<{ entity: number; centerM: Vec3; halfExtentsM: Vec3; worldMatrixM: readonly number[]; }>`

### WaterFluidActiveImpulse

- **Kind**: `type`
- **Signature**: `type WaterFluidActiveImpulse = Readonly< WaterFluidQueuedImpulse & { readonly elapsedSeconds: number } >`

### WaterFluidDrawImpulse

- **Kind**: `interface`
- **Signature**: `interface WaterFluidDrawImpulse { positionM; radiusM; heightDeltaM; foamStrength }`

| Member | Required | Type |
|---|---|---|
| `positionM` | yes | `Vec3` |
| `radiusM` | yes | `number` |
| `heightDeltaM` | yes | `number` |
| `foamStrength` | yes | `number` |

### WaterFluidError

- **Kind**: `interface`
- **Signature**: `interface WaterFluidError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `WaterFluidErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### WaterFluidErrorCode

- **Kind**: `type`
- **Signature**: `type WaterFluidErrorCode = | 'fluid-recipe-invalid' | 'fluid-instance-invalid' | 'fluid-force-invalid' | 'fluid-force-capacity' | 'fluid-instance-missing' | 'fluid-step-stale'`

### WaterFluidFrame

- **Kind**: `interface`
- **Signature**: `interface WaterFluidFrame { instance; sourceFrame; initialize; simulationGeneration; deviceGeneration; previousCenterM; steps; impulses, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `instance` | yes | `WaterFluidInstanceInput` |
| `sourceFrame` | yes | `number` |
| `initialize` | yes | `boolean` |
| `simulationGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `previousCenterM` | yes | `Vec3` |
| `steps` | yes | `readonly WaterFluidStep[]` |
| `impulses` | yes | `readonly WaterFluidDrawImpulse[]` |
| `cursor` | yes | `WaterFluidCursor` |
| `active` | yes | `readonly WaterFluidActiveImpulse[]` |

### WaterFluidImpulse

- **Kind**: `type`
- **Signature**: `type WaterFluidImpulse = Readonly< WaterFluidDrawImpulse & { readonly lifetimeSeconds: number; } & ( | { readonly kind: 'direct' } | { readonly kind: 'splash'; readonly startOffsetSeconds: number; re…`

### WaterFluidInstanceInput

- **Kind**: `interface`
- **Signature**: `interface WaterFluidInstanceInput { instanceId; recipeGuid; recipeVersion; bodyGuid; recipe; bodyGeneration; resetRevision; centerM, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `instanceId` | yes | `string` |
| `recipeGuid` | yes | `string` |
| `recipeVersion` | yes | `string` |
| `bodyGuid` | yes | `string` |
| `recipe` | yes | `WaterFluidRecipe` |
| `bodyGeneration` | yes | `number` |
| `resetRevision` | yes | `number` |
| `centerM` | yes | `Vec3` |
| `waveFoamCenterM` | no | `Vec3 \| undefined` |
| `enabled` | yes | `boolean` |
| `impulseNoiseDependency` | no | `WaterDependencySnapshot \| undefined` |

### WaterFluidQueuedImpulse

- **Kind**: `type`
- **Signature**: `type WaterFluidQueuedImpulse = Readonly<WaterFluidImpulse & { readonly sequence: number }>`

### WaterFluidRecipe

- **Kind**: `type`
- **Signature**: `type WaterFluidRecipe = WaterFluidSimulationSource & { kind: 'water-simulation-recipe' }`

### WaterFluidRuntimeState

- **Kind**: `interface`
- **Signature**: `interface WaterFluidRuntimeState { kind; simulationGeneration; fixedStep; queuedImpulses; centerM }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'disabled' \| 'initializing' \| 'active'` |
| `simulationGeneration` | yes | `number` |
| `fixedStep` | yes | `number` |
| `queuedImpulses` | yes | `number` |
| `centerM` | yes | `Vec3` |

### WaterFluidSimulationSystem

- **Kind**: `class`
- **Signature**: `class WaterFluidSimulationSystem { upsertSlot(), reconcile(), enqueueImpulse(), takePendingImpulses(), prepare(), submit(), inspect(), clear() }`

### WaterFluidStep

- **Kind**: `interface`
- **Signature**: `interface WaterFluidStep { dt; centerM; previousCenterM }`

| Member | Required | Type |
|---|---|---|
| `dt` | yes | `number` |
| `centerM` | yes | `Vec3` |
| `previousCenterM` | yes | `Vec3` |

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
- **Summary**: Serialize one shader-visible 48-byte WaterInfo descriptor in ABI order.

### WaterInfoFormat

- **Kind**: `type`
- **Signature**: `type WaterInfoFormat = 'rgba16f' | 'rgba32f'`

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

### WaterInfoViewMode

- **Kind**: `type`
- **Signature**: `type WaterInfoViewMode = 'shared-zone' | 'view-local'`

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

### WaterMaterialFamilyOptions

- **Kind**: `interface`
- **Signature**: `interface WaterMaterialFamilyOptions { branchModules?; stockTextures?; staticSwitches?; branchStaticSwitches?; branchValues? }`

| Member | Required | Type |
|---|---|---|
| `branchModules` | no | `Partial<Record<WaterMaterialFamilyKey, WaterMaterialBranchModules>>` |
| `stockTextures` | no | `boolean` |
| `staticSwitches` | no | `MaterialStaticSwitches` |
| `branchStaticSwitches` | no | `Partial<Record<WaterMaterialFamilyKey, MaterialStaticSwitches>>` |
| `branchValues` | no | `Partial< Record<WaterMaterialFamilyKey, Readonly<Record<string, MaterialValue>>> >` |

### waterMaterialFamilySlots

- **Kind**: `function`
- **Signature**: `(family: Pick<WaterMaterialFamily, "guids"> | Readonly<Record<WaterMaterialFamilyKey, string>>, type: "river" | "lake" | "ocean" | "custom") => WaterMaterialFamilySlots`
- **Summary**: Body slots keep independent material identities even when their roots are shared.

### WaterMaterialFamilySlots

- **Kind**: `type`
- **Signature**: `type WaterMaterialFamilySlots = Readonly<{ surfaceMaterialGuid: string; waterInfoMaterialGuid: string; lodMaterialGuid: string; underwaterPostProcessMaterialGuid: string; riverToLakeTransitionMateria…`

### WaterMaterialReferenceResolver

- **Kind**: `type`
- **Signature**: `type WaterMaterialReferenceResolver = (guid: string) => WaterMaterialResolution`

### WaterMaterialResolution

- **Kind**: `type`
- **Signature**: `type WaterMaterialResolution = | { readonly kind: 'unavailable' | 'invalid-kind' } | { readonly kind: 'valid'; readonly asset: { readonly parent?: unknown; readonly surface?: { readonly model: string…`

### WaterMaterialSlotName

- **Kind**: `type`
- **Signature**: `type WaterMaterialSlotName = | 'surface' | 'river-to-lake-transition' | 'river-to-ocean-transition' | 'water-info' | 'lod' | 'underwater-post-process'`

### WaterMaterialSlotStatus

- **Kind**: `type`
- **Signature**: `type WaterMaterialSlotStatus = Readonly<{ slot: WaterMaterialSlotName; guid: string; reference: 'valid' | 'unavailable' | 'invalid-kind'; material?: Readonly<{ form: 'root' | 'child'; surfaceModel?: …`

### WaterMeshBodyInput

- **Kind**: `type`
- **Signature**: `type WaterMeshBodyInput = Readonly<{ guid: string; generation: number; type: 'river' | 'lake' | 'ocean' | 'custom'; visible: boolean; affectsWaterMesh: boolean; priority: number; materialKey: string;…`

### WaterMeshBucket

- **Kind**: `type`
- **Signature**: `type WaterMeshBucket = GridTemplate & Readonly<{ materialKey: string; densityKey: number; densityIndex: number; instances: readonly WaterMeshTileInstance[]; ownerDraws: readonly WaterMeshOwnerDraw[];…`

### WaterMeshBuildInput

- **Kind**: `type`
- **Signature**: `type WaterMeshBuildInput = Readonly<{ zoneGuid: string; zoneGeneration: number; originXZ: Vec2; extentM: Vec2; tileSizeM: number; tessellationFactor: number; lodScale: number; far?: Readonly<{ extent…`

### waterMeshFlatFarBoundaryMask

- **Kind**: `function`
- **Signature**: `(instances: readonly WaterMeshTileInstance[], ownerGuid: string, ownerGeneration: number, waterYM: number, nearBounds: Readonly<{ minM: Vec2; maxM: Vec2; }>) => number`

### WaterMeshFrustumPlane

- **Kind**: `type`
- **Signature**: `type WaterMeshFrustumPlane = Readonly<{ normal: Vec3; distance: number }>`

### waterMeshGridTemplate

- **Kind**: `function`
- **Signature**: `(tessellationFactor: number, densityIndex: number, far: boolean) => Result<GridTemplate, AssetError>`
- **Summary**: Pool unit `[0, 1]^2` planar grid meshes by `quadsPerEdge` (aligned to UE 5.8 `FWaterMeshSceneProxy` static density buckets in `WaterMeshSceneProxy.cpp:176-255`).

### WaterMeshOwnerDraw

- **Kind**: `type`
- **Signature**: `type WaterMeshOwnerDraw = GridTemplate & PackedInstanceStream & Readonly<{ drawKey: string; ownerGuid: string; ownerGeneration: number }>`

### WaterMeshPolygon

- **Kind**: `type`
- **Signature**: `type WaterMeshPolygon = Readonly<{ outer: readonly Vec2[]; holes?: readonly (readonly Vec2[])[]; }>`

### WaterMeshTileInstance

- **Kind**: `type`
- **Signature**: `type WaterMeshTileInstance = Readonly<{ originXZ: Vec2; cameraRelativeXZ: Vec2; waveOriginOffsetXZ: Vec2; sizeM: number; extentXZ: Vec2; ownerGuid: string; ownerGeneration: number; ownerRenderIndex: …`

### WaterMeshViewBuilder

- **Kind**: `class`
- **Signature**: `class WaterMeshViewBuilder { build() }`

### WaterMeshViewInput

- **Kind**: `type`
- **Signature**: `type WaterMeshViewInput = Readonly<{ viewId: string; observerM: Vec3; frustumPlanes?: readonly WaterMeshFrustumPlane[]; waterInfoBoundsXZ?: Readonly<{ minM: Vec2; maxM: Vec2 }>; occluded?: (bounds: R…`

### WaterMeshViewReceipt

- **Kind**: `type`
- **Signature**: `type WaterMeshViewReceipt = PackedInstanceStream & Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; treeDepth: number; leafCount: number; visibleLeafCount: number; selectedTileCou…`

### WaterPackCookOptions

- **Kind**: `type`
- **Signature**: `type WaterPackCookOptions = Parameters<typeof cookWaterAsset>[1] & { readonly packageId?: PackageId; readonly readByGuid?: (guid: AssetGuid) => Promise<Result<PackOutput, unknown>>; readonly bodyWorl…`

### WaterPackSourceEntry

- **Kind**: `type`
- **Signature**: `type WaterPackSourceEntry = | WaterZoneInput | WaterWaveSetInput | WaterBodyInput | Readonly<Record<string, unknown>>`

### WaterPontoon

- **Kind**: `interface`
- **Signature**: `interface WaterPontoon { id; radiusM; enabled; centerM; coefficientPositionM; anchor; previousWaterState? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `radiusM` | yes | `number` |
| `enabled` | yes | `boolean` |
| `centerM` | yes | `Vec3` |
| `coefficientPositionM` | yes | `Vec3` |
| `anchor` | yes | `'relative' \| 'socket'` |
| `previousWaterState` | no | `WaterPontoonPriorState` |

### WaterPontoonCoefficientDiagnostic

- **Kind**: `interface`
- **Signature**: `interface WaterPontoonCoefficientDiagnostic { code; axis; determinantM2; thresholdM2 }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'sprung-axis-singular'` |
| `axis` | yes | `'x' \| 'z'` |
| `determinantM2` | yes | `number` |
| `thresholdM2` | yes | `1e-14` |

### WaterPontoonCoefficientPoint

- **Kind**: `type`
- **Signature**: `type WaterPontoonCoefficientPoint = Readonly<{ id: string; enabled: boolean; anchor: WaterPontoon['anchor']; coefficientSpace: 'root-local' | 'socket-parent-local'; coefficientPositionM: Vec3; massFr…`

### WaterPontoonCoefficients

- **Kind**: `type`
- **Signature**: `type WaterPontoonCoefficients = Readonly<{ sourceSuccess: boolean; sourceStatus: 'computed' | 'not-invoked'; centerOfMassM: Vec3; centerPontoonsOnCOM: boolean; branch: CoefficientBranch; points: read…`

### waterPontoonContact

- **Kind**: `function`
- **Signature**: `(pontoon: WaterPontoonTrace, dynamics: PhysicsBodyDynamics) => Readonly<{ kind: "none"; reason: ContactNoneReason; }> | Readonly<{ kind: "water-plane-intersection"; positionM: Vec3; radiusM: number; …`

### WaterPontoonTrace

- **Kind**: `type`
- **Signature**: `type WaterPontoonTrace = Readonly<MutablePontoonTrace>`

### WaterQueryBodySnapshot

- **Kind**: `type`
- **Signature**: `type WaterQueryBodySnapshot = Pick< WaterBodySnapshot, | 'guid' | 'sceneGeneration' | 'asset' | 'worldMatrixM' | 'binding' | 'dependencies' | 'exclusionVolumes' >`

### WaterQueryField

- **Kind**: `type`
- **Signature**: `type WaterQueryField = 'location' | 'normal' | 'depth' | 'immersion' | 'velocity' | 'waves'`

### WaterQueryFlags

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly None: 0; readonly ComputeLocation: number; readonly ComputeNormal: number; readonly ComputeVelocity: number; readonly ComputeDepth: number; readonly ComputeImmersionDepth: number;…`

### WaterQueryFlagsValue

- **Kind**: `type`
- **Signature**: `type WaterQueryFlagsValue = number`

### WaterQueryInput

- **Kind**: `type`
- **Signature**: `type WaterQueryInput = Readonly<{ positionM: Vec3; flags: WaterQueryFlagsValue; timeSeconds: number; splineKey?: number; expectedBodyGeneration?: number; oceanFallbackDepthM?: number; baked?: Readonl…`

### waterQueryNeedsTerrain

- **Kind**: `function`
- **Signature**: `(snapshot: WaterQueryBodySnapshot | undefined, input: WaterQueryInput) => boolean`

### WaterQueryResult

- **Kind**: `type`
- **Signature**: `type WaterQueryResult = Readonly<{ bodyGuid: string; bodyGeneration: number; adjustedFlags: WaterQueryFlagsValue; valid: ReadonlySet<WaterQueryField>; locationM?: Vec3; surfaceM?: Vec3; normalYUp?: V…`

### WaterQuerySource

- **Kind**: `type`
- **Signature**: `type WaterQuerySource = 'plane' | 'terrain' | 'spline' | 'baked' | 'exclusion'`

### waterQueryVolume

- **Kind**: `function`
- **Signature**: `(source: WaterBodySourceAsset) => Omit<WaterBodyGeometrySnapshot["queryVolume"], "digest">`

### WaterRiverBakeFormat

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeFormat = 'rgba16float' | 'rgba32float'`

### WaterRiverBakeGridSpec

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeGridSpec = Readonly<{ readonly width: number; readonly height: number; readonly originXZ: Vec2; readonly originY: number; readonly spacingXZ: Vec2; }>`

### WaterRiverBakeLoadedTexture

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeLoadedTexture = Readonly<{ readonly kind: 'loaded-texture-asset'; readonly guid: string; readonly asset: TextureAsset; }>`

### WaterRiverBakeLoadedTextures

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeLoadedTextures = Readonly<{ readonly version: 'water-river-bake/2'; readonly grid: WaterRiverBakeLoadedTexture; readonly normal?: WaterRiverBakeLoadedTexture | undefined; }>`

### WaterSimulationRecipeAsset

- **Kind**: `type`
- **Signature**: `type WaterSimulationRecipeAsset = WaterSimulationRuntimeAsset`

### WaterSimulationRecipeSourceAsset

- **Kind**: `type`
- **Signature**: `type WaterSimulationRecipeSourceAsset = WaterSimulationRecipeSource`

### WaterSplashWakeEvent

- **Kind**: `type`
- **Signature**: `type WaterSplashWakeEvent = NonNullable<ReturnType<typeof buildSplashWakeEvent>>`

### WaterSplineInterpolationMode

- **Kind**: `type`
- **Signature**: `type WaterSplineInterpolationMode = NonNullable<WaterSplinePoint['interpolationMode']>`

### WaterSplinePoint

- **Kind**: `type`
- **Signature**: `type WaterSplinePoint = WaterBodyAsset['spline']['points'][number]`

### WaterSplinePointInput

- **Kind**: `type`
- **Signature**: `type WaterSplinePointInput = { readonly positionM: WaterVec3 } & Partial< Omit<WaterSplineSourcePoint, 'positionM'> >`
- **Summary**: UE-aligned minimal spline point input; only `positionM` is required.

### waterSplineSample

- **Kind**: `function`
- **Signature**: `(snapshot: WaterQueryBodySnapshot, positionM: Vec3) => Readonly<{ key: number; positionM: Vec3; tangent: Vec3; speedMps: number; }> | undefined`
- **Summary**: Current accepted world spline geometry for synchronous River force & query consumers.

### WaterSystem

- **Kind**: `class`
- **Signature**: `class WaterSystem { setMeshEdgeOverlayEnabled(), meshEdgeOverlayEnabled(), #requireBody(), #orderedBodyGuids(), #resolveLiveZoneMatrix(), zoneSnapshots(), mountBody(), hotReloadBody() }`
- **Summary**: Lean scene-local Water manager aligned to UE 5.8 `FWaterBodyManager`.

### WaterTerrainQueryResolver

- **Kind**: `type`
- **Signature**: `type WaterTerrainQueryResolver = ( body: WaterQueryBodySnapshot, ground: WaterZoneGroundQuerySnapshot | undefined, positionM: readonly [number, number, number], ) => WaterTerrainQuerySample | undefin…`

### WaterTerrainQuerySample

- **Kind**: `type`
- **Signature**: `type WaterTerrainQuerySample = Readonly<{ heightM: number; providerGuid: string; providerVersion: number; zoneGeneration: number; groundGeneration: number; }>`

### WaterViewError

- **Kind**: `type`
- **Signature**: `type WaterViewError = Readonly<{ code: 'water-view-input-invalid'; expected: string; hint: string; detail: Readonly<{ field: string }>; }>`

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

### WaterViewSelectionInput

- **Kind**: `interface`
- **Signature**: `interface WaterViewSelectionInput { view; sceneGeneration; bodies; previouslyUnderwater?; isBodyRendered?; queryBody }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `WaterViewInput` |
| `sceneGeneration` | yes | `number` |
| `bodies` | yes | `readonly WaterBodySnapshot[]` |
| `previouslyUnderwater` | no | `boolean` |
| `isBodyRendered` | no | `(body: WaterBodySnapshot) => boolean` |
| `queryBody` | yes | `( bodyGuid: string, query: WaterQueryInput, ) => Result<WaterQueryResult, WaterError>` |

### WaterViewState

- **Kind**: `interface`
- **Signature**: `interface WaterViewState { viewId; traceGeneration; sceneGeneration; selectedBody?; selectedBodyGeneration?; intersection; visualPpActive; immersionDepthM, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `traceGeneration` | yes | `number` |
| `sceneGeneration` | yes | `number` |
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
- **Summary**: UE 5.8 GerstnerWaveEvaluation::GetWaveAttenuationFactor.

### WaterWaveGenerator

- **Kind**: `type`
- **Signature**: `type WaterWaveGenerator = ( source: WaterWaveGeneratorInput, ) => Result<readonly WaterWaveSource[], WaterError>`

### WaterWaveGeneratorInput

- **Kind**: `type`
- **Signature**: `type WaterWaveGeneratorInput = Extract< WaterWaveSetSource['waveSource'], { readonly kind: 'generated' } >`

### WaterWaveQueryInfo

- **Kind**: `type`
- **Signature**: `type WaterWaveQueryInfo = Readonly<{ timeSeconds: number; heightM: number; maxHeightM: number; attenuation: number; normalYUp: Vec3; }>`

### WaterWaveSetAsset

- **Kind**: `type`
- **Signature**: `type WaterWaveSetAsset = WaterWaveSetRuntimeAsset`

### WaterWaveSetInput

- **Kind**: `type`
- **Signature**: `type WaterWaveSetInput = Omit< WaterWaveSetSource, 'waveSource' | 'depthMaskM' | 'maxWaveHeightM' | 'timeSource' > & { readonly waveSource: | WaterWaveSetSource['waveSource'] | { readonly kind: 'gene…`
- **Summary**: UE-aligned minimal author input for `water-wave-set`; `buildWaterPackOutputs` fills generator & bound defaults.

### WaterWaveSetSourceAsset

- **Kind**: `type`
- **Signature**: `type WaterWaveSetSourceAsset = WaterWaveSetSource`

### WaterWaveSource

- **Kind**: `type`
- **Signature**: `type WaterWaveSource = { readonly directionXZ: WaterVec2; readonly wavelengthM: number; readonly amplitudeM: number; readonly steepness: number; }`

### WaterWaveUploadBody

- **Kind**: `interface`
- **Signature**: `interface WaterWaveUploadBody { worldId; worldIdentity; bodyGuid; waveSetGuid?; bodyGeneration; zoneGeneration; waveSet; timeSeconds, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `worldId` | yes | `number` |
| `worldIdentity` | yes | `string` |
| `bodyGuid` | yes | `string` |
| `waveSetGuid` | no | `string` |
| `bodyGeneration` | yes | `number` |
| `zoneGeneration` | yes | `number` |
| `waveSet` | yes | `CookedGerstnerWaveSet` |
| `timeSeconds` | yes | `number` |
| `previousTimeSeconds` | yes | `number` |
| `baseHeightM` | yes | `number` |
| `tileOriginWorldXZ` | yes | `Vec2` |
| `tileLengthM` | yes | `number` |
| `heightSource` | yes | `WaterBodyHeightSource` |
| `dynamicBoundsCenterExtentXZ` | no | `readonly [number, number, number, number]` |
| `supportsWaves` | yes | `boolean` |
| `usesFlatSurfaceHeight` | yes | `boolean` |
| `meshEdgeOverlayEnabled` | yes | `boolean` |
| `bakedGrid` | no | `WaterBakedQueryGrid` |

### WaterWaveUploadPlan

- **Kind**: `type`
- **Signature**: `type WaterWaveUploadPlan = Extract< ReturnType<typeof buildWaterWaveUploadPlan>, { ok: true } >['value']`

### WaterWaveUploadSnapshotContext

- **Kind**: `interface`
- **Signature**: `interface WaterWaveUploadSnapshotContext { worldId; worldIdentity; timeSeconds; previousTimeSeconds; heightSource; dynamicBoundsCenterExtentXZ?; meshEdgeOverlayEnabled?; bakedGrid?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `worldId` | yes | `number` |
| `worldIdentity` | yes | `string` |
| `timeSeconds` | yes | `number` |
| `previousTimeSeconds` | yes | `number` |
| `heightSource` | yes | `WaterBodyHeightSourceMode` |
| `dynamicBoundsCenterExtentXZ` | no | `readonly [number, number, number, number]` |
| `meshEdgeOverlayEnabled` | no | `boolean` |
| `bakedGrid` | no | `WaterBakedQueryGrid` |
| `tileOriginWorldXZ` | no | `Vec2` |

### waterWorldInertiaTorque

- **Kind**: `function`
- **Signature**: `(dynamics: PhysicsBodyDynamics, angularAccelerationRadps2: Vec3) => Vec3`

### WaterZoneAsset

- **Kind**: `type`
- **Signature**: `type WaterZoneAsset = Omit<RawWaterZoneRuntimeAsset, 'gpuMesh'>`

### WaterZoneBinding

- **Kind**: `type`
- **Signature**: `type WaterZoneBinding = | { readonly kind: 'bound'; readonly zoneGuid: string; readonly zoneGeneration: number; readonly worldMatrixM: readonly number[]; } | { readonly kind: 'zone-unbound'; readonly…`

### WaterZoneEnumerator

- **Kind**: `type`
- **Signature**: `type WaterZoneEnumerator = () => readonly Readonly<{ guid: string; generation: number; asset: WaterZoneAsset; }>[]`

### WaterZoneGroundQuerySnapshot

- **Kind**: `type`
- **Signature**: `type WaterZoneGroundQuerySnapshot = Readonly<{ zoneGuid: string; zoneGeneration: number; generation: number; pending: boolean; providers: readonly Readonly< Pick< WaterZoneTerrainProviderInput, 'enti…`

### WaterZoneGroundSnapshot

- **Kind**: `type`
- **Signature**: `type WaterZoneGroundSnapshot = Readonly<{ zoneGuid: string; zoneGeneration: number; generation: number; providers: readonly WaterZoneTerrainProviderInput[]; dirty: boolean; }>`

### WaterZoneInput

- **Kind**: `type`
- **Signature**: `type WaterZoneInput = Omit< WaterZoneAsset, 'tileSizeM' | 'tessellationFactor' | 'lodScale' | 'waterInfo' > & { readonly tileSizeM?: number; readonly tessellationFactor?: number; readonly lodScale?: …`
- **Summary**: UE-aligned minimal author input for `water-zone`; `buildWaterPackOutputs` fills omitted defaults.

### WaterZoneMeshPublication

- **Kind**: `type`
- **Signature**: `type WaterZoneMeshPublication = Readonly<{ zoneGuid: string; zoneGeneration: number; waterInfoFormat: 'rgba16float' | 'rgba32float'; viewId: string; publicationGeneration: number; sourceGenerations: …`

### WaterZoneResolver

- **Kind**: `type`
- **Signature**: `type WaterZoneResolver = (guid: string) => WaterZoneLive | undefined`

### WaterZoneSnapshot

- **Kind**: `type`
- **Signature**: `type WaterZoneSnapshot = Readonly<{ guid: string; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneAsset; }>`

### WaterZoneSourceAsset

- **Kind**: `type`
- **Signature**: `type WaterZoneSourceAsset = Omit<RawWaterZoneSourceAsset, 'gpuMesh'>`

### WaterZoneTerrainProviderInput

- **Kind**: `type`
- **Signature**: `type WaterZoneTerrainProviderInput = Readonly<{ entity: number; terrainGuid: string; terrainVersion: number; worldMatrixM: readonly number[]; boundsXZ: Readonly<{ minM: Vec2; maxM: Vec2 }>; terrainAs…`

### WaterZoneViewWindow

- **Kind**: `type`
- **Signature**: `type WaterZoneViewWindow = Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; sourceGeneration: number; centerM: readonly [number, number, number]; centerXZ: readonly [number, numbe…`
