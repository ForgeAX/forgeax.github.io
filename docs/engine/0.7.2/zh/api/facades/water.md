# @forgeax/engine/water

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 204 个导出

```ts
import { ... } from '@forgeax/engine/water';
```

## 导出符号

### buildRiverPhysicsCandidateInput

- **类型**: `function`
- **签名**: `(input: { entity: number; sourceKey: string; revision: number; segments: readonly RiverSegmentGeometry[]; }) => Result<DerivedPhysicsCandidateInput, AssetError>`

### buildWaterBodyGeometry

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, options?: WaterBodyGeometryOptions) => Result<WaterBodyGeometry, AssetError>`

### buildWaterMaterialFamily

- **类型**: `function`
- **签名**: `(packageId: PackageId, prefix?: string, values?: Readonly<Record<string, MaterialValue>>, options?: WaterMaterialFamilyOptions) => WaterMaterialFamily`
- **说明**: Ordinary root/child assets with consumer-authored Pack texture references.

### buildWaterMeshView

- **类型**: `function`
- **签名**: `(input: WaterMeshBuildInput, view: WaterMeshViewInput) => Result<WaterMeshViewReceipt, AssetError>`

### buildWaterPackOutputs

- **类型**: `function`
- **签名**: `(sources: Readonly<Record<string, WaterPackSourceEntry | unknown>>, options?: WaterPackCookOptions) => Promise<Result<PackOutputMap, WaterError>>`
- **说明**: Cook Water assets and their GUID-linked geometry outputs in one deterministic Pack build map.

### buildWaterPhysicsCandidateInput

- **类型**: `function`
- **签名**: `(input: WaterPhysicsCandidateInput) => Result<DerivedPhysicsCandidateInput, AssetError>`

### buildWaterWaveUploadBody

- **类型**: `function`
- **签名**: `(snapshot: WaterBodySnapshot, context: WaterWaveUploadSnapshotContext, preparation?: WaterBodyWavePreparation) => Result<WaterWaveUploadBody, WaterError>`

### buildWaterWaveUploadPlan

- **类型**: `function`
- **签名**: `(bodies: readonly WaterWaveUploadBody[]) => ResultErr<WaterError> | ResultOk<Readonly<{ bodyData: readonly WaterBodyData[]; waves: readonly CookedGerstnerWave[]; bodyBuffer: Uint8Array<ArrayBufferLik…`

### computeWaterPontoonCoefficients

- **类型**: `function`
- **签名**: `(pontoons: readonly WaterPontoon[], centerOfMassM: Vec3, centerPontoonsOnCOM?: boolean, allowInactive?: boolean) => Result<WaterPontoonCoefficients, WaterBuoyancyError>`

### CookedGerstnerWave

- **类型**: `interface`
- **签名**: `interface CookedGerstnerWave { directionXZ; amplitudeM; wavelengthM; steepness; kPerM; omegaPerSec; gpuQ; cpuQM, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `directionXZ` | 是 | `Vec2` |
| `amplitudeM` | 是 | `number` |
| `wavelengthM` | 是 | `number` |
| `steepness` | 是 | `number` |
| `kPerM` | 是 | `number` |
| `omegaPerSec` | 是 | `number` |
| `gpuQ` | 是 | `number` |
| `cpuQM` | 是 | `number` |
| `maxHeightM` | 是 | `number` |

### CookedGerstnerWaveSet

- **类型**: `interface`
- **签名**: `interface CookedGerstnerWaveSet { inputDigest; waves; depthMaskM; maxWaveHeightM; timeSource }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inputDigest` | 是 | `string` |
| `waves` | 是 | `readonly CookedGerstnerWave[]` |
| `depthMaskM` | 是 | `number` |
| `maxWaveHeightM` | 是 | `number` |
| `timeSource` | 是 | `WaterWaveSetAsset['timeSource']` |

### cookGerstnerWaveSet

- **类型**: `function`
- **签名**: `(asset: WaterWaveSetAsset) => Result<CookedGerstnerWaveSet, WaterError>`

### cookWaterAsset

- **类型**: `function`
- **签名**: `(source: unknown, options?: { readonly generateWaves?: WaterWaveGenerator; }) => Result<CookedWaterAsset, WaterError>`

### createWaterInfoContext

- **类型**: `function`
- **签名**: `(input: WaterInfoContextInput, reservation: WaterInfoSliceReservation) => WaterInfoContext | undefined`

### createWaterZoneViewWindow

- **类型**: `function`
- **签名**: `(zone: WaterZoneSnapshot, viewId: string, positionM: ArrayLike<number>, sourceGeneration: number, previous?: WaterZoneViewWindow) => WaterZoneViewWindow`
- **说明**: Resolve the active Zone view window aligned to UE 5.8 `FWaterViewExtension::UpdateViewInfo`: tile-grid-snapped sliding window with 150m hysteresis margin (`updateHalfExtentXZ`).

### decodeWaterInfoGroundHeight

- **类型**: `function`
- **签名**: `(sample: readonly [number, number, number, number], context: Pick<WaterInfoContext, "groundYMinM" | "waterYMaxM">) => number`

### decodeWaterRiverBake

- **类型**: `function`
- **签名**: `(spec: WaterRiverBakeGridSpec, loaded: WaterRiverBakeLoadedTextures) => Result<WaterBakedQueryGrid, WaterRiverBakeDecodeError>`
- **说明**: Decodes a river-bake grid from loaded texture metadata and optional unit-normal texture.

### encodeWaterRiverBakeTexture

- **类型**: `function`
- **签名**: `(width: number, height: number, samples: Float32Array, format?: WaterRiverBakeFormat) => Result<TextureAsset, WaterRiverBakeDecodeError>`
- **说明**: Encodes 4-channel river flow samples (heightOffsetM, depthM, vx, vz) into a TextureAsset.

### evaluateGerstnerWavesCpuFull

- **类型**: `function`
- **签名**: `(input: GerstnerEvaluationInput) => GerstnerEvaluation`
- **说明**: UE 5.8 GerstnerWaveEvaluation::GetWaveHeightAtPosition two-sample steepness inversion.

### evaluateGerstnerWavesCpuSimple

- **类型**: `function`
- **签名**: `(input: GerstnerEvaluationInput) => number`
- **说明**: UE 5.8 GerstnerWaveEvaluation::GetSimpleWaveHeightAtPosition.

### evaluateGerstnerWavesGpuForward

- **类型**: `function`
- **签名**: `(input: GerstnerEvaluationInput) => GerstnerEvaluation`

### flattenSplineSegments

- **类型**: `function`
- **签名**: `(segments: readonly (readonly WaterSplinePoint[])[], closed: boolean) => WaterSplinePoint[]`

### GerstnerEvaluation

- **类型**: `interface`
- **签名**: `interface GerstnerEvaluation { displacementM; normalYUp; velocityMPerSec }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `displacementM` | 是 | `Vec3` |
| `normalYUp` | 是 | `Vec3` |
| `velocityMPerSec` | 是 | `Vec3` |

### interpolateWaterSplineRotation

- **类型**: `function`
- **签名**: `(start: WaterSplinePoint, end: WaterSplinePoint, t: number) => WaterSplineQuaternion | undefined`

### MAX_WATER_MESH_TREE_NODES

- **类型**: `const`
- **签名**: `131071`

### prepareWaterFluidFrame

- **类型**: `function`
- **签名**: `(input: WaterFluidInstanceInput, simulationGeneration: number, timeSeconds: number, deviceGeneration: number, sourceFrame: number, pendingImpulses: readonly WaterFluidQueuedImpulse[], submittedFrame?…`

### queryWaterBodySnapshot

- **类型**: `function`
- **签名**: `(snapshot: WaterQueryBodySnapshot | undefined, input: WaterQueryInput, terrainSample?: WaterTerrainQuerySample) => Result<WaterQueryResult, WaterError>`

### resolveWaterSplinePoints

- **类型**: `function`
- **签名**: `(spline: WaterSplineAsset) => readonly WaterSplinePoint[]`

### RiverSegmentGeometry

- **类型**: `type`
- **签名**: `type RiverSegmentGeometry = Readonly<{ controlPointIndex: number; start: WaterSplinePoint; end: WaterSplinePoint; samples: readonly WaterSplinePoint[]; forwardAxis: 'x'; splineUpDir: Vec3; smoothInte…`

### riverSplineCollisionConvexes

- **类型**: `function`
- **签名**: `(start: WaterSplinePoint, end: WaterSplinePoint) => readonly Float32Array[]`

### rotateWaterVector

- **类型**: `function`
- **签名**: `(quaternion: PhysicsBodyDynamics["rotation"], vector: Vec3) => Vec3`

### sampleSplineSegments

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, toleranceM: number, matrix?: readonly number[]) => WaterSplinePoint[][]`

### selectWaterView

- **类型**: `function`
- **签名**: `(input: WaterViewSelectionInput) => Result<WaterViewState, WaterViewError>`
- **说明**: Zero-FFI, zero-allocation camera underwater & split-lens selection aligned with UE 5.8 WaterSubsystem.

### SIMPLE_GERSTNER_WAVE_GENERATOR_DEFAULTS

- **类型**: `const`
- **签名**: `Readonly<{ count: number; randomness: number; wavelengthMinM: number; wavelengthMaxM: number; wavelengthFalloff: number; amplitudeMinM: number; amplitudeMaxM: number; amplitudeFalloff: number; windAn…`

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

### sphericalCapVolumeM3

- **类型**: `function`
- **签名**: `(radiusM: number, immersionM: number) => number`

### stepWaterBuoyancy

- **类型**: `function`
- **签名**: `(input: WaterBuoyancyStepInput) => ResultErr<WaterBuoyancyError> | ResultOk<{ splashWakeEvents: readonly Readonly<{ phase: "exited" | "wake" | "entered"; positionM: Vec3; forceN: Vec3; contact: Reado…`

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

### WATER_BUOYANCY_DEFAULTS

- **类型**: `const`
- **签名**: `Readonly<{ buoyancyCoefficientNPerM3: 1000; dampingNPerMps: 1000; dampingNPerMpsSquared: 100; rampMinSpeedMps: number; rampMaxSpeedMps: number; rampMax: 1; maxBuoyantForceN: 50000; centerPontoonsOnCO…`
- **说明**: Synchronous water buoyancy defaults in SI units.

### WATER_BUOYANCY_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterBuoyancyState>`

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
- **签名**: `"eb4baad1"`

### WATER_MISSING_MATERIAL_ABI

- **类型**: `const`
- **签名**: `Readonly<{ surface: readonly ["surface"]; 'river-to-lake-transition': readonly ["transition"]; 'river-to-ocean-transition': readonly ["transition"]; 'water-info': readonly ["WaterInfo"]; lod: readonl…`

### WATER_SURFACE_PARAMETERS

- **类型**: `const`
- **签名**: `readonly MaterialParameter[]`
- **说明**: Author-time optical values are stored in inverse meters.

### WATER_SYSTEM_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterSystem>`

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

### WaterAsset

- **类型**: `type`
- **签名**: `type WaterAsset = | WaterBodySourceAsset | WaterZoneSourceAsset | WaterWaveSetSource | WaterSimulationRecipeSource`

### waterAssetDecoderContributions

- **类型**: `const`
- **签名**: `readonly [AssetDecoderContribution<WaterBodyAsset, "water-body">, AssetDecoderContribution<WaterZoneSource, "water-zone">, AssetDecoderContribution<WaterWaveSetAsset, "water-wave-set">, AssetDecoderC…`

### WaterBakedQueryGrid

- **类型**: `type`
- **签名**: `type WaterBakedQueryGrid = Readonly<{ originXZ: Vec2; originY: number; spacingXZ: Vec2; width: number; height: number; samples: Float32Array; }>`

### WaterBakedQueryPublication

- **类型**: `type`
- **签名**: `type WaterBakedQueryPublication = | (WaterBakedQuerySource & Readonly<{ kind: 'live-capture' }>) | (WaterBakedQuerySource & Readonly<{ kind: 'durable-pack' }>)`

### WaterBakedQuerySource

- **类型**: `type`
- **签名**: `type WaterBakedQuerySource = NonNullable<WaterQueryInput['baked']>`

### WaterBakedUploadSource

- **类型**: `interface`
- **签名**: `interface WaterBakedUploadSource { bodyIndex; worldIdentity; bodyGuid; bodyGeneration; zoneGeneration; descriptorRange; sampleRange }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bodyIndex` | 是 | `number` |
| `worldIdentity` | 是 | `string` |
| `bodyGuid` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `zoneGeneration` | 是 | `number` |
| `descriptorRange` | 是 | `readonly [number, number]` |
| `sampleRange` | 是 | `readonly [number, number]` |

### WaterBodyAsset

- **类型**: `type`
- **签名**: `type WaterBodyAsset = Omit<RawWaterBodyRuntimeAsset, 'transitionContinuity'>`

### waterBodyCollisionDescriptor

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, oceanHalfExtentsM?: Vec2 | undefined, customCollisionMesh?: MeshAsset, bodyWorldMatrixM?: readonly number[]) => WaterBodyCollisionDescriptor | null`

### WaterBodyCollisionDescriptor

- **类型**: `type`
- **签名**: `type WaterBodyCollisionDescriptor = Readonly<{ footprint: WaterBoundary; minimumYM: number; maximumYM: number; riverSegmentConvexes?: readonly (readonly (readonly Vec3[])[])[]; riverSegmentConvexTopC…`

### WaterBodyData

- **类型**: `interface`
- **签名**: `interface WaterBodyData { firstWave; waveCount; bodyGeneration; flags; timeSeconds; previousTimeSeconds; depthMaskM; maxWaveHeightM, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `firstWave` | 是 | `number` |
| `waveCount` | 是 | `number` |
| `bodyGeneration` | 是 | `number` |
| `flags` | 是 | `number` |
| `timeSeconds` | 是 | `number` |
| `previousTimeSeconds` | 是 | `number` |
| `depthMaskM` | 是 | `number` |
| `maxWaveHeightM` | 是 | `number` |
| `tileOriginHighXZ` | 是 | `Vec2` |
| `tileOriginLowXZ` | 是 | `Vec2` |
| `tileLengthM` | 是 | `number` |
| `edgeBlendWidthM` | 是 | `number` |
| `baseHeightM` | 是 | `number` |
| `heightSource` | 是 | `WaterBodyHeightSource` |
| `dynamicBoundsCenterExtentXZ` | 否 | `readonly [number, number, number, number]` |

### WaterBodyGeometry

- **类型**: `type`
- **签名**: `type WaterBodyGeometry = Readonly<{ visibleMesh?: MeshAsset; visibleSegments?: readonly MeshAsset[]; waterInfoMesh?: MeshAsset; dilatedWaterInfoMesh?: MeshAsset; collisionMesh?: MeshAsset; riverSegme…`

### WaterBodyHeightSource

- **类型**: `type`
- **签名**: `type WaterBodyHeightSource = WaterBodyHeightSourceMode & Readonly<{ fixedHeightM: number; fixedDepthM: number; fixedVelocityXZ: Vec2 }>`

### WaterBodyHeightSourceMode

- **类型**: `type`
- **签名**: `type WaterBodyHeightSourceMode = | Readonly<{ kind: 'fixed' }> | Readonly<{ kind: 'water-info'; zoneIndex: number; slice: number }> | Readonly<{ kind: 'baked'; zoneIndex: number; slice: number }>`

### WaterBodyInput

- **类型**: `type`
- **签名**: `type WaterBodyInput = Omit< WaterBodySource, | 'spline' | 'baseHeightM' | 'overlapPriority' | 'maxWaveHeightM' | 'surfaceMaterialGuid' | 'flags' | 'collision' | 'queryFootprint' > & { readonly spline…`
- **说明**: UE-aligned minimal author input for `water-body`; omitted material slots default to `WaterContent.materials`.

### waterBodyOwnerKey

- **类型**: `function`
- **签名**: `(worldIdentity: string, bodyGuid: string, bodyGeneration: number, zoneGeneration: number) => string`

### waterBodyQueryPrismParts

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset) => Result<readonly Float32Array[], AssetError>`

### waterBodyRenderBounds

- **类型**: `function`
- **签名**: `(body: WaterBodyAsset, matrix: readonly number[], staticMeshPositions?: readonly ReadonlyMeshAttributeWindow[]) => WaterBodyRenderBounds | undefined`

### WaterBodyRenderBounds

- **类型**: `type`
- **签名**: `type WaterBodyRenderBounds = Readonly<{ componentYM: readonly [number, number]; rasterYM: readonly [number, number]; captureYM: readonly [number, number]; }>`

### WaterBodySnapshot

- **类型**: `type`
- **签名**: `type WaterBodySnapshot = Readonly<{ guid: string; sourceAssetGuid: string; instanceEntity?: number; worldMatrixM: readonly number[]; sourceVersion: string; sourcePublication?: Readonly<{ sourceRevisi…`

### WaterBodySourceAsset

- **类型**: `type`
- **签名**: `type WaterBodySourceAsset = Omit<RawWaterBodySourceAsset, 'transitionContinuity'>`

### WaterBodyType

- **类型**: `type`
- **签名**: `type WaterBodyType = 'river' | 'lake' | 'ocean' | 'custom'`

### waterBodyWaveOriginXZ

- **类型**: `function`
- **签名**: `(snapshot: Pick<WaterBodySnapshot, "asset" | "worldMatrixM">) => Vec2`

### WaterBoundary

- **类型**: `type`
- **签名**: `type WaterBoundary = Readonly<{ outer: readonly Vec2[]; holes: readonly (readonly Vec2[])[]; }>`

### WaterBuoyancyCandidateTrace

- **类型**: `interface`
- **签名**: `interface WaterBuoyancyCandidateTrace { overlap; bodyGuid?; bodyGeneration?; splineSample?; result; isInWater }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `overlap` | 是 | `PhysicsSensorOverlap` |
| `bodyGuid` | 否 | `string` |
| `bodyGeneration` | 否 | `number` |
| `splineSample` | 否 | `SplineSample` |
| `result` | 是 | `Result<WaterQueryResult, WaterBuoyancyFailure>` |
| `isInWater` | 是 | `boolean` |

### WaterBuoyancyCoefficientCache

- **类型**: `class`
- **签名**: `class WaterBuoyancyCoefficientCache { resolve() }`

### WaterBuoyancyError

- **类型**: `interface`
- **签名**: `interface WaterBuoyancyError { code; expected; hint; detail; coefficientSolve? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `WaterBuoyancyErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `WaterBuoyancyErrorDetail` |
| `coefficientSolve` | 否 | `WaterPontoonCoefficients` |

### WaterBuoyancyErrorDetail

- **类型**: `interface`
- **签名**: `interface WaterBuoyancyErrorDetail { kind; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `reason` | 是 | `string` |

### WaterBuoyancyFailure

- **类型**: `type`
- **签名**: `type WaterBuoyancyFailure = WaterBuoyancyError | WaterError | PhysicsFixedError`

### WaterBuoyancyForceEvent

- **类型**: `interface`
- **签名**: `interface WaterBuoyancyForceEvent { physicsStep; rootEntity; rootGeneration; pontoonId; bodyGuid; bodyGeneration; positionM; forceN, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `physicsStep` | 是 | `number` |
| `rootEntity` | 是 | `number` |
| `rootGeneration` | 是 | `number` |
| `pontoonId` | 是 | `string` |
| `bodyGuid` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `positionM` | 是 | `Vec3` |
| `forceN` | 是 | `Vec3` |
| `torqueNm` | 是 | `Vec3` |

### WaterBuoyancySettings

- **类型**: `type`
- **签名**: `type WaterBuoyancySettings = { readonly [K in keyof BuoyancyDefaults]: BuoyancyDefaults[K] extends boolean ? boolean : number; }`

### WaterBuoyancyState

- **类型**: `interface`
- **签名**: `interface WaterBuoyancyState { steps; forceEvents; splashWakeEvents }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `steps` | 是 | `readonly Readonly<{ entity: number; result: Result<WaterBuoyancyStep, WaterBuoyancyFailure>; }>[]` |
| `forceEvents` | 是 | `readonly WaterBuoyancyForceEvent[]` |
| `splashWakeEvents` | 是 | `readonly WaterSplashWakeEvent[]` |

### WaterBuoyancyStep

- **类型**: `type`
- **签名**: `type WaterBuoyancyStep = Readonly< Extract<ReturnType<typeof stepWaterBuoyancy>, { ok: true }>['value'] >`

### WaterDependencyLoadFailure

- **类型**: `type`
- **签名**: `type WaterDependencyLoadFailure = Readonly<{ code: string; expected: string; hint: string; detail?: unknown; }>`

### WaterDependencyResolver

- **类型**: `type`
- **签名**: `type WaterDependencyResolver = (asset: WaterBodyAsset) => readonly WaterDependencySnapshot[]`

### WaterDependencySnapshot

- **类型**: `type`
- **签名**: `type WaterDependencySnapshot = Readonly<{ guid: string; kind: string; field?: string; actualKind?: string; payload?: unknown; materialRequiresBakedSource?: boolean; }> & ( | Readonly<{ status: 'valid…`

### WaterError

- **类型**: `type`
- **签名**: `type WaterError = { readonly code: WaterErrorCode; readonly expected: string; readonly hint: string; readonly detail?: unknown; }`

### WaterErrorCode

- **类型**: `type`
- **签名**: `type WaterErrorCode = | 'invalid-source' | 'missing-dependency' | 'stale-generation' | 'zone-unbound' | 'wave-upload-capacity-exceeded' | 'body-unregistered' | 'null-spline-metadata' | 'invalid-query…`

### WaterExclusionVolumeSnapshot

- **类型**: `type`
- **签名**: `type WaterExclusionVolumeSnapshot = Readonly<{ entity: number; centerM: Vec3; halfExtentsM: Vec3; worldMatrixM: readonly number[]; }>`

### WaterFluidActiveImpulse

- **类型**: `type`
- **签名**: `type WaterFluidActiveImpulse = Readonly< WaterFluidQueuedImpulse & { readonly elapsedSeconds: number } >`

### WaterFluidDrawImpulse

- **类型**: `interface`
- **签名**: `interface WaterFluidDrawImpulse { positionM; radiusM; heightDeltaM; foamStrength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `positionM` | 是 | `Vec3` |
| `radiusM` | 是 | `number` |
| `heightDeltaM` | 是 | `number` |
| `foamStrength` | 是 | `number` |

### WaterFluidError

- **类型**: `interface`
- **签名**: `interface WaterFluidError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `WaterFluidErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### WaterFluidErrorCode

- **类型**: `type`
- **签名**: `type WaterFluidErrorCode = | 'fluid-recipe-invalid' | 'fluid-instance-invalid' | 'fluid-force-invalid' | 'fluid-force-capacity' | 'fluid-instance-missing' | 'fluid-step-stale'`

### WaterFluidFrame

- **类型**: `interface`
- **签名**: `interface WaterFluidFrame { instance; sourceFrame; initialize; simulationGeneration; deviceGeneration; previousCenterM; steps; impulses, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instance` | 是 | `WaterFluidInstanceInput` |
| `sourceFrame` | 是 | `number` |
| `initialize` | 是 | `boolean` |
| `simulationGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `previousCenterM` | 是 | `Vec3` |
| `steps` | 是 | `readonly WaterFluidStep[]` |
| `impulses` | 是 | `readonly WaterFluidDrawImpulse[]` |
| `cursor` | 是 | `WaterFluidCursor` |
| `active` | 是 | `readonly WaterFluidActiveImpulse[]` |

### WaterFluidImpulse

- **类型**: `type`
- **签名**: `type WaterFluidImpulse = Readonly< WaterFluidDrawImpulse & { readonly lifetimeSeconds: number; } & ( | { readonly kind: 'direct' } | { readonly kind: 'splash'; readonly startOffsetSeconds: number; re…`

### WaterFluidInstanceInput

- **类型**: `interface`
- **签名**: `interface WaterFluidInstanceInput { instanceId; recipeGuid; recipeVersion; bodyGuid; recipe; bodyGeneration; resetRevision; centerM, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instanceId` | 是 | `string` |
| `recipeGuid` | 是 | `string` |
| `recipeVersion` | 是 | `string` |
| `bodyGuid` | 是 | `string` |
| `recipe` | 是 | `WaterFluidRecipe` |
| `bodyGeneration` | 是 | `number` |
| `resetRevision` | 是 | `number` |
| `centerM` | 是 | `Vec3` |
| `waveFoamCenterM` | 否 | `Vec3 \| undefined` |
| `enabled` | 是 | `boolean` |
| `impulseNoiseDependency` | 否 | `WaterDependencySnapshot \| undefined` |

### WaterFluidQueuedImpulse

- **类型**: `type`
- **签名**: `type WaterFluidQueuedImpulse = Readonly<WaterFluidImpulse & { readonly sequence: number }>`

### WaterFluidRecipe

- **类型**: `type`
- **签名**: `type WaterFluidRecipe = WaterFluidSimulationSource & { kind: 'water-simulation-recipe' }`

### WaterFluidRuntimeState

- **类型**: `interface`
- **签名**: `interface WaterFluidRuntimeState { kind; simulationGeneration; fixedStep; queuedImpulses; centerM }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'disabled' \| 'initializing' \| 'active'` |
| `simulationGeneration` | 是 | `number` |
| `fixedStep` | 是 | `number` |
| `queuedImpulses` | 是 | `number` |
| `centerM` | 是 | `Vec3` |

### WaterFluidSimulationSystem

- **类型**: `class`
- **签名**: `class WaterFluidSimulationSystem { upsertSlot(), reconcile(), enqueueImpulse(), takePendingImpulses(), prepare(), submit(), inspect(), clear() }`

### WaterFluidStep

- **类型**: `interface`
- **签名**: `interface WaterFluidStep { dt; centerM; previousCenterM }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dt` | 是 | `number` |
| `centerM` | 是 | `Vec3` |
| `previousCenterM` | 是 | `Vec3` |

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
- **说明**: Serialize one shader-visible 48-byte WaterInfo descriptor in ABI order.

### WaterInfoFormat

- **类型**: `type`
- **签名**: `type WaterInfoFormat = 'rgba16f' | 'rgba32f'`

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

### WaterInfoViewMode

- **类型**: `type`
- **签名**: `type WaterInfoViewMode = 'shared-zone' | 'view-local'`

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

### WaterMaterialFamilyOptions

- **类型**: `interface`
- **签名**: `interface WaterMaterialFamilyOptions { branchModules?; stockTextures?; staticSwitches?; branchStaticSwitches?; branchValues? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `branchModules` | 否 | `Partial<Record<WaterMaterialFamilyKey, WaterMaterialBranchModules>>` |
| `stockTextures` | 否 | `boolean` |
| `staticSwitches` | 否 | `MaterialStaticSwitches` |
| `branchStaticSwitches` | 否 | `Partial<Record<WaterMaterialFamilyKey, MaterialStaticSwitches>>` |
| `branchValues` | 否 | `Partial< Record<WaterMaterialFamilyKey, Readonly<Record<string, MaterialValue>>> >` |

### waterMaterialFamilySlots

- **类型**: `function`
- **签名**: `(family: Pick<WaterMaterialFamily, "guids"> | Readonly<Record<WaterMaterialFamilyKey, string>>, type: "river" | "lake" | "ocean" | "custom") => WaterMaterialFamilySlots`
- **说明**: Body slots keep independent material identities even when their roots are shared.

### WaterMaterialFamilySlots

- **类型**: `type`
- **签名**: `type WaterMaterialFamilySlots = Readonly<{ surfaceMaterialGuid: string; waterInfoMaterialGuid: string; lodMaterialGuid: string; underwaterPostProcessMaterialGuid: string; riverToLakeTransitionMateria…`

### WaterMaterialReferenceResolver

- **类型**: `type`
- **签名**: `type WaterMaterialReferenceResolver = (guid: string) => WaterMaterialResolution`

### WaterMaterialResolution

- **类型**: `type`
- **签名**: `type WaterMaterialResolution = | { readonly kind: 'unavailable' | 'invalid-kind' } | { readonly kind: 'valid'; readonly asset: { readonly parent?: unknown; readonly surface?: { readonly model: string…`

### WaterMaterialSlotName

- **类型**: `type`
- **签名**: `type WaterMaterialSlotName = | 'surface' | 'river-to-lake-transition' | 'river-to-ocean-transition' | 'water-info' | 'lod' | 'underwater-post-process'`

### WaterMaterialSlotStatus

- **类型**: `type`
- **签名**: `type WaterMaterialSlotStatus = Readonly<{ slot: WaterMaterialSlotName; guid: string; reference: 'valid' | 'unavailable' | 'invalid-kind'; material?: Readonly<{ form: 'root' | 'child'; surfaceModel?: …`

### WaterMeshBodyInput

- **类型**: `type`
- **签名**: `type WaterMeshBodyInput = Readonly<{ guid: string; generation: number; type: 'river' | 'lake' | 'ocean' | 'custom'; visible: boolean; affectsWaterMesh: boolean; priority: number; materialKey: string;…`

### WaterMeshBucket

- **类型**: `type`
- **签名**: `type WaterMeshBucket = GridTemplate & Readonly<{ materialKey: string; densityKey: number; densityIndex: number; instances: readonly WaterMeshTileInstance[]; ownerDraws: readonly WaterMeshOwnerDraw[];…`

### WaterMeshBuildInput

- **类型**: `type`
- **签名**: `type WaterMeshBuildInput = Readonly<{ zoneGuid: string; zoneGeneration: number; originXZ: Vec2; extentM: Vec2; tileSizeM: number; tessellationFactor: number; lodScale: number; far?: Readonly<{ extent…`

### waterMeshFlatFarBoundaryMask

- **类型**: `function`
- **签名**: `(instances: readonly WaterMeshTileInstance[], ownerGuid: string, ownerGeneration: number, waterYM: number, nearBounds: Readonly<{ minM: Vec2; maxM: Vec2; }>) => number`

### WaterMeshFrustumPlane

- **类型**: `type`
- **签名**: `type WaterMeshFrustumPlane = Readonly<{ normal: Vec3; distance: number }>`

### waterMeshGridTemplate

- **类型**: `function`
- **签名**: `(tessellationFactor: number, densityIndex: number, far: boolean) => Result<GridTemplate, AssetError>`
- **说明**: Pool unit `[0, 1]^2` planar grid meshes by `quadsPerEdge` (aligned to UE 5.8 `FWaterMeshSceneProxy` static density buckets in `WaterMeshSceneProxy.cpp:176-255`).

### WaterMeshOwnerDraw

- **类型**: `type`
- **签名**: `type WaterMeshOwnerDraw = GridTemplate & PackedInstanceStream & Readonly<{ drawKey: string; ownerGuid: string; ownerGeneration: number }>`

### WaterMeshPolygon

- **类型**: `type`
- **签名**: `type WaterMeshPolygon = Readonly<{ outer: readonly Vec2[]; holes?: readonly (readonly Vec2[])[]; }>`

### WaterMeshTileInstance

- **类型**: `type`
- **签名**: `type WaterMeshTileInstance = Readonly<{ originXZ: Vec2; cameraRelativeXZ: Vec2; waveOriginOffsetXZ: Vec2; sizeM: number; extentXZ: Vec2; ownerGuid: string; ownerGeneration: number; ownerRenderIndex: …`

### WaterMeshViewBuilder

- **类型**: `class`
- **签名**: `class WaterMeshViewBuilder { build() }`

### WaterMeshViewInput

- **类型**: `type`
- **签名**: `type WaterMeshViewInput = Readonly<{ viewId: string; observerM: Vec3; frustumPlanes?: readonly WaterMeshFrustumPlane[]; waterInfoBoundsXZ?: Readonly<{ minM: Vec2; maxM: Vec2 }>; occluded?: (bounds: R…`

### WaterMeshViewReceipt

- **类型**: `type`
- **签名**: `type WaterMeshViewReceipt = PackedInstanceStream & Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; treeDepth: number; leafCount: number; visibleLeafCount: number; selectedTileCou…`

### WaterPackCookOptions

- **类型**: `type`
- **签名**: `type WaterPackCookOptions = Parameters<typeof cookWaterAsset>[1] & { readonly packageId?: PackageId; readonly readByGuid?: (guid: AssetGuid) => Promise<Result<PackOutput, unknown>>; readonly bodyWorl…`

### WaterPackSourceEntry

- **类型**: `type`
- **签名**: `type WaterPackSourceEntry = | WaterZoneInput | WaterWaveSetInput | WaterBodyInput | Readonly<Record<string, unknown>>`

### WaterPontoon

- **类型**: `interface`
- **签名**: `interface WaterPontoon { id; radiusM; enabled; centerM; coefficientPositionM; anchor; previousWaterState? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `radiusM` | 是 | `number` |
| `enabled` | 是 | `boolean` |
| `centerM` | 是 | `Vec3` |
| `coefficientPositionM` | 是 | `Vec3` |
| `anchor` | 是 | `'relative' \| 'socket'` |
| `previousWaterState` | 否 | `WaterPontoonPriorState` |

### WaterPontoonCoefficientDiagnostic

- **类型**: `interface`
- **签名**: `interface WaterPontoonCoefficientDiagnostic { code; axis; determinantM2; thresholdM2 }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'sprung-axis-singular'` |
| `axis` | 是 | `'x' \| 'z'` |
| `determinantM2` | 是 | `number` |
| `thresholdM2` | 是 | `1e-14` |

### WaterPontoonCoefficientPoint

- **类型**: `type`
- **签名**: `type WaterPontoonCoefficientPoint = Readonly<{ id: string; enabled: boolean; anchor: WaterPontoon['anchor']; coefficientSpace: 'root-local' | 'socket-parent-local'; coefficientPositionM: Vec3; massFr…`

### WaterPontoonCoefficients

- **类型**: `type`
- **签名**: `type WaterPontoonCoefficients = Readonly<{ sourceSuccess: boolean; sourceStatus: 'computed' | 'not-invoked'; centerOfMassM: Vec3; centerPontoonsOnCOM: boolean; branch: CoefficientBranch; points: read…`

### waterPontoonContact

- **类型**: `function`
- **签名**: `(pontoon: WaterPontoonTrace, dynamics: PhysicsBodyDynamics) => Readonly<{ kind: "none"; reason: ContactNoneReason; }> | Readonly<{ kind: "water-plane-intersection"; positionM: Vec3; radiusM: number; …`

### WaterPontoonTrace

- **类型**: `type`
- **签名**: `type WaterPontoonTrace = Readonly<MutablePontoonTrace>`

### WaterQueryBodySnapshot

- **类型**: `type`
- **签名**: `type WaterQueryBodySnapshot = Pick< WaterBodySnapshot, | 'guid' | 'sceneGeneration' | 'asset' | 'worldMatrixM' | 'binding' | 'dependencies' | 'exclusionVolumes' >`

### WaterQueryField

- **类型**: `type`
- **签名**: `type WaterQueryField = 'location' | 'normal' | 'depth' | 'immersion' | 'velocity' | 'waves'`

### WaterQueryFlags

- **类型**: `const`
- **签名**: `Readonly<{ readonly None: 0; readonly ComputeLocation: number; readonly ComputeNormal: number; readonly ComputeVelocity: number; readonly ComputeDepth: number; readonly ComputeImmersionDepth: number;…`

### WaterQueryFlagsValue

- **类型**: `type`
- **签名**: `type WaterQueryFlagsValue = number`

### WaterQueryInput

- **类型**: `type`
- **签名**: `type WaterQueryInput = Readonly<{ positionM: Vec3; flags: WaterQueryFlagsValue; timeSeconds: number; splineKey?: number; expectedBodyGeneration?: number; oceanFallbackDepthM?: number; baked?: Readonl…`

### waterQueryNeedsTerrain

- **类型**: `function`
- **签名**: `(snapshot: WaterQueryBodySnapshot | undefined, input: WaterQueryInput) => boolean`

### WaterQueryResult

- **类型**: `type`
- **签名**: `type WaterQueryResult = Readonly<{ bodyGuid: string; bodyGeneration: number; adjustedFlags: WaterQueryFlagsValue; valid: ReadonlySet<WaterQueryField>; locationM?: Vec3; surfaceM?: Vec3; normalYUp?: V…`

### WaterQuerySource

- **类型**: `type`
- **签名**: `type WaterQuerySource = 'plane' | 'terrain' | 'spline' | 'baked' | 'exclusion'`

### waterQueryVolume

- **类型**: `function`
- **签名**: `(source: WaterBodySourceAsset) => Omit<WaterBodyGeometrySnapshot["queryVolume"], "digest">`

### WaterRiverBakeFormat

- **类型**: `type`
- **签名**: `type WaterRiverBakeFormat = 'rgba16float' | 'rgba32float'`

### WaterRiverBakeGridSpec

- **类型**: `type`
- **签名**: `type WaterRiverBakeGridSpec = Readonly<{ readonly width: number; readonly height: number; readonly originXZ: Vec2; readonly originY: number; readonly spacingXZ: Vec2; }>`

### WaterRiverBakeLoadedTexture

- **类型**: `type`
- **签名**: `type WaterRiverBakeLoadedTexture = Readonly<{ readonly kind: 'loaded-texture-asset'; readonly guid: string; readonly asset: TextureAsset; }>`

### WaterRiverBakeLoadedTextures

- **类型**: `type`
- **签名**: `type WaterRiverBakeLoadedTextures = Readonly<{ readonly version: 'water-river-bake/2'; readonly grid: WaterRiverBakeLoadedTexture; readonly normal?: WaterRiverBakeLoadedTexture | undefined; }>`

### WaterSimulationRecipeAsset

- **类型**: `type`
- **签名**: `type WaterSimulationRecipeAsset = WaterSimulationRuntimeAsset`

### WaterSimulationRecipeSourceAsset

- **类型**: `type`
- **签名**: `type WaterSimulationRecipeSourceAsset = WaterSimulationRecipeSource`

### WaterSplashWakeEvent

- **类型**: `type`
- **签名**: `type WaterSplashWakeEvent = NonNullable<ReturnType<typeof buildSplashWakeEvent>>`

### WaterSplineInterpolationMode

- **类型**: `type`
- **签名**: `type WaterSplineInterpolationMode = NonNullable<WaterSplinePoint['interpolationMode']>`

### WaterSplinePoint

- **类型**: `type`
- **签名**: `type WaterSplinePoint = WaterBodyAsset['spline']['points'][number]`

### WaterSplinePointInput

- **类型**: `type`
- **签名**: `type WaterSplinePointInput = { readonly positionM: WaterVec3 } & Partial< Omit<WaterSplineSourcePoint, 'positionM'> >`
- **说明**: UE-aligned minimal spline point input; only `positionM` is required.

### waterSplineSample

- **类型**: `function`
- **签名**: `(snapshot: WaterQueryBodySnapshot, positionM: Vec3) => Readonly<{ key: number; positionM: Vec3; tangent: Vec3; speedMps: number; }> | undefined`
- **说明**: Current accepted world spline geometry for synchronous River force & query consumers.

### WaterSystem

- **类型**: `class`
- **签名**: `class WaterSystem { setMeshEdgeOverlayEnabled(), meshEdgeOverlayEnabled(), #requireBody(), #orderedBodyGuids(), #resolveLiveZoneMatrix(), zoneSnapshots(), mountBody(), hotReloadBody() }`
- **说明**: Lean scene-local Water manager aligned to UE 5.8 `FWaterBodyManager`.

### WaterTerrainQueryResolver

- **类型**: `type`
- **签名**: `type WaterTerrainQueryResolver = ( body: WaterQueryBodySnapshot, ground: WaterZoneGroundQuerySnapshot | undefined, positionM: readonly [number, number, number], ) => WaterTerrainQuerySample | undefin…`

### WaterTerrainQuerySample

- **类型**: `type`
- **签名**: `type WaterTerrainQuerySample = Readonly<{ heightM: number; providerGuid: string; providerVersion: number; zoneGeneration: number; groundGeneration: number; }>`

### WaterViewError

- **类型**: `type`
- **签名**: `type WaterViewError = Readonly<{ code: 'water-view-input-invalid'; expected: string; hint: string; detail: Readonly<{ field: string }>; }>`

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

### WaterViewSelectionInput

- **类型**: `interface`
- **签名**: `interface WaterViewSelectionInput { view; sceneGeneration; bodies; previouslyUnderwater?; isBodyRendered?; queryBody }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `WaterViewInput` |
| `sceneGeneration` | 是 | `number` |
| `bodies` | 是 | `readonly WaterBodySnapshot[]` |
| `previouslyUnderwater` | 否 | `boolean` |
| `isBodyRendered` | 否 | `(body: WaterBodySnapshot) => boolean` |
| `queryBody` | 是 | `( bodyGuid: string, query: WaterQueryInput, ) => Result<WaterQueryResult, WaterError>` |

### WaterViewState

- **类型**: `interface`
- **签名**: `interface WaterViewState { viewId; traceGeneration; sceneGeneration; selectedBody?; selectedBodyGeneration?; intersection; visualPpActive; immersionDepthM, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `traceGeneration` | 是 | `number` |
| `sceneGeneration` | 是 | `number` |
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
- **说明**: UE 5.8 GerstnerWaveEvaluation::GetWaveAttenuationFactor.

### WaterWaveGenerator

- **类型**: `type`
- **签名**: `type WaterWaveGenerator = ( source: WaterWaveGeneratorInput, ) => Result<readonly WaterWaveSource[], WaterError>`

### WaterWaveGeneratorInput

- **类型**: `type`
- **签名**: `type WaterWaveGeneratorInput = Extract< WaterWaveSetSource['waveSource'], { readonly kind: 'generated' } >`

### WaterWaveQueryInfo

- **类型**: `type`
- **签名**: `type WaterWaveQueryInfo = Readonly<{ timeSeconds: number; heightM: number; maxHeightM: number; attenuation: number; normalYUp: Vec3; }>`

### WaterWaveSetAsset

- **类型**: `type`
- **签名**: `type WaterWaveSetAsset = WaterWaveSetRuntimeAsset`

### WaterWaveSetInput

- **类型**: `type`
- **签名**: `type WaterWaveSetInput = Omit< WaterWaveSetSource, 'waveSource' | 'depthMaskM' | 'maxWaveHeightM' | 'timeSource' > & { readonly waveSource: | WaterWaveSetSource['waveSource'] | { readonly kind: 'gene…`
- **说明**: UE-aligned minimal author input for `water-wave-set`; `buildWaterPackOutputs` fills generator & bound defaults.

### WaterWaveSetSourceAsset

- **类型**: `type`
- **签名**: `type WaterWaveSetSourceAsset = WaterWaveSetSource`

### WaterWaveSource

- **类型**: `type`
- **签名**: `type WaterWaveSource = { readonly directionXZ: WaterVec2; readonly wavelengthM: number; readonly amplitudeM: number; readonly steepness: number; }`

### WaterWaveUploadBody

- **类型**: `interface`
- **签名**: `interface WaterWaveUploadBody { worldId; worldIdentity; bodyGuid; waveSetGuid?; bodyGeneration; zoneGeneration; waveSet; timeSeconds, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldId` | 是 | `number` |
| `worldIdentity` | 是 | `string` |
| `bodyGuid` | 是 | `string` |
| `waveSetGuid` | 否 | `string` |
| `bodyGeneration` | 是 | `number` |
| `zoneGeneration` | 是 | `number` |
| `waveSet` | 是 | `CookedGerstnerWaveSet` |
| `timeSeconds` | 是 | `number` |
| `previousTimeSeconds` | 是 | `number` |
| `baseHeightM` | 是 | `number` |
| `tileOriginWorldXZ` | 是 | `Vec2` |
| `tileLengthM` | 是 | `number` |
| `heightSource` | 是 | `WaterBodyHeightSource` |
| `dynamicBoundsCenterExtentXZ` | 否 | `readonly [number, number, number, number]` |
| `supportsWaves` | 是 | `boolean` |
| `usesFlatSurfaceHeight` | 是 | `boolean` |
| `meshEdgeOverlayEnabled` | 是 | `boolean` |
| `bakedGrid` | 否 | `WaterBakedQueryGrid` |

### WaterWaveUploadPlan

- **类型**: `type`
- **签名**: `type WaterWaveUploadPlan = Extract< ReturnType<typeof buildWaterWaveUploadPlan>, { ok: true } >['value']`

### WaterWaveUploadSnapshotContext

- **类型**: `interface`
- **签名**: `interface WaterWaveUploadSnapshotContext { worldId; worldIdentity; timeSeconds; previousTimeSeconds; heightSource; dynamicBoundsCenterExtentXZ?; meshEdgeOverlayEnabled?; bakedGrid?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldId` | 是 | `number` |
| `worldIdentity` | 是 | `string` |
| `timeSeconds` | 是 | `number` |
| `previousTimeSeconds` | 是 | `number` |
| `heightSource` | 是 | `WaterBodyHeightSourceMode` |
| `dynamicBoundsCenterExtentXZ` | 否 | `readonly [number, number, number, number]` |
| `meshEdgeOverlayEnabled` | 否 | `boolean` |
| `bakedGrid` | 否 | `WaterBakedQueryGrid` |
| `tileOriginWorldXZ` | 否 | `Vec2` |

### waterWorldInertiaTorque

- **类型**: `function`
- **签名**: `(dynamics: PhysicsBodyDynamics, angularAccelerationRadps2: Vec3) => Vec3`

### WaterZoneAsset

- **类型**: `type`
- **签名**: `type WaterZoneAsset = Omit<RawWaterZoneRuntimeAsset, 'gpuMesh'>`

### WaterZoneBinding

- **类型**: `type`
- **签名**: `type WaterZoneBinding = | { readonly kind: 'bound'; readonly zoneGuid: string; readonly zoneGeneration: number; readonly worldMatrixM: readonly number[]; } | { readonly kind: 'zone-unbound'; readonly…`

### WaterZoneEnumerator

- **类型**: `type`
- **签名**: `type WaterZoneEnumerator = () => readonly Readonly<{ guid: string; generation: number; asset: WaterZoneAsset; }>[]`

### WaterZoneGroundQuerySnapshot

- **类型**: `type`
- **签名**: `type WaterZoneGroundQuerySnapshot = Readonly<{ zoneGuid: string; zoneGeneration: number; generation: number; pending: boolean; providers: readonly Readonly< Pick< WaterZoneTerrainProviderInput, 'enti…`

### WaterZoneGroundSnapshot

- **类型**: `type`
- **签名**: `type WaterZoneGroundSnapshot = Readonly<{ zoneGuid: string; zoneGeneration: number; generation: number; providers: readonly WaterZoneTerrainProviderInput[]; dirty: boolean; }>`

### WaterZoneInput

- **类型**: `type`
- **签名**: `type WaterZoneInput = Omit< WaterZoneAsset, 'tileSizeM' | 'tessellationFactor' | 'lodScale' | 'waterInfo' > & { readonly tileSizeM?: number; readonly tessellationFactor?: number; readonly lodScale?: …`
- **说明**: UE-aligned minimal author input for `water-zone`; `buildWaterPackOutputs` fills omitted defaults.

### WaterZoneMeshPublication

- **类型**: `type`
- **签名**: `type WaterZoneMeshPublication = Readonly<{ zoneGuid: string; zoneGeneration: number; waterInfoFormat: 'rgba16float' | 'rgba32float'; viewId: string; publicationGeneration: number; sourceGenerations: …`

### WaterZoneResolver

- **类型**: `type`
- **签名**: `type WaterZoneResolver = (guid: string) => WaterZoneLive | undefined`

### WaterZoneSnapshot

- **类型**: `type`
- **签名**: `type WaterZoneSnapshot = Readonly<{ guid: string; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneAsset; }>`

### WaterZoneSourceAsset

- **类型**: `type`
- **签名**: `type WaterZoneSourceAsset = Omit<RawWaterZoneSourceAsset, 'gpuMesh'>`

### WaterZoneTerrainProviderInput

- **类型**: `type`
- **签名**: `type WaterZoneTerrainProviderInput = Readonly<{ entity: number; terrainGuid: string; terrainVersion: number; worldMatrixM: readonly number[]; boundsXZ: Readonly<{ minM: Vec2; maxM: Vec2 }>; terrainAs…`

### WaterZoneViewWindow

- **类型**: `type`
- **签名**: `type WaterZoneViewWindow = Readonly<{ zoneGuid: string; zoneGeneration: number; viewId: string; sourceGeneration: number; centerM: readonly [number, number, number]; centerXZ: readonly [number, numbe…`
