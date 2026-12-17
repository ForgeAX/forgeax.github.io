# @forgeax/engine/render

> ForgeAX Engine 0.7.0 · Tier: `game` · 961 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render';
```

## Exports

### admitPointsLines

- **Kind**: `function`
- **Signature**: `(input: PointsLinesAdmissionInput) => Result<PointsLinesAdmission, PointsLinesAdmissionError>`
- **Summary**: Validate one complete Points/Lines candidate before any renderer publication.

### admitReflectionProbe

- **Kind**: `function`
- **Signature**: `(input: ReflectionProbeInput, current: { readonly acceptedCount: number; readonly acceptedBytes: number; }, limits?: ReflectionProbeAdmissionLimits) => ReflectionProbeAdmission`

### admitSingleLayerMediumSubmission

- **Kind**: `function`
- **Signature**: `(input: SurfaceGpuSubmissionInput) => Result<SurfaceGpuSubmissionAdmission, SurfaceGpuSubmissionError>`
- **Summary**: Admit the two Surface passes together.

### admitSsrM0

- **Kind**: `function`
- **Signature**: `(input: SsrAdmissionInput) => SsrAdmissionResult`

### admitSsrSpatial

- **Kind**: `function`
- **Signature**: `(input: { readonly camera: SsrSpatialCamera; readonly environment: SsrSpatialEnvironment; }) => SsrSpatialAdmission`

### advanceProbeFilter

- **Kind**: `function`
- **Signature**: `(state: ProbeFilterState) => { readonly probeIndex: number; readonly faceIndex: number; readonly mipLevel: number; } | undefined`

### AMBIENT_OCCLUSION_INHERIT

- **Kind**: `const`
- **Signature**: `-1`

### AMBIENT_OCCLUSION_QUALITY_HIGH

- **Kind**: `const`
- **Signature**: `100`

### AMBIENT_OCCLUSION_QUALITY_LOW

- **Kind**: `const`
- **Signature**: `25`

### AMBIENT_OCCLUSION_QUALITY_MEDIUM

- **Kind**: `const`
- **Signature**: `50`

### AmbientOcclusion

- **Kind**: `component`
- **Signature**: `Component<"AmbientOcclusion", { readonly enabled: "bool"; readonly radius: "f32"; readonly bias: "f32"; readonly intensity: "f32"; readonly power: "f32"; readonly fadeDistance: "f32"; readonly fadeRa…`
- **Summary**: An absent override inherits the project; zero is an authored numeric value.

### AmbientOcclusionData

- **Kind**: `type`
- **Signature**: `type AmbientOcclusionData = ShapeOf<SchemaOf<typeof AmbientOcclusion>>`

### ambientOcclusionParameters

- **Kind**: `function`
- **Signature**: `(data: AmbientOcclusionData) => Result<Omit<SsaoParameterConfig, "method">, PostProcessError>`

### AmbientOcclusionSettings

- **Kind**: `type`
- **Signature**: `type AmbientOcclusionSettings = NonNullable< NonNullable<RenderPipelineAsset['config']>['ambientOcclusion'] >`

### AndroidBackendPolicy

- **Kind**: `type`
- **Signature**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`
- **Summary**: First-version options bag (intentionally empty; reserved for v0.1).

### Antialias

- **Kind**: `type`
- **Signature**: `type Antialias = 'none' | 'fxaa' | 'msaa' | 'msaa-fxaa' | 'taa' | 'smaa' | 'tsr'`
- **Summary**: Anti-alias mode discriminator literal union (feat-20260528-fxaa-post-processing / w2; feat-20260604-learn-render-4-10-anti-aliasing-msaa adds `'msaa'`).

### ANTIALIAS_FXAA

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Numeric encoding of FXAA anti-aliasing (schema value for `antialias`).

### ANTIALIAS_MSAA

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Numeric encoding of MSAA multi-sample anti-aliasing (schema value for `antialias`).

### ANTIALIAS_MSAA_FXAA

- **Kind**: `const`
- **Signature**: `6`
- **Summary**: Four-sample geometry coverage followed by FXAA on the resolved output.

### ANTIALIAS_NONE

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Numeric encoding of anti-alias disabled (schema value for `antialias`).

### ANTIALIAS_SMAA

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: SMAA 1x Medium: spatial color edges, area weights, linear neighborhood blend.

### ANTIALIAS_TAA

- **Kind**: `const`
- **Signature**: `3`
- **Summary**: Numeric encoding of temporal anti-aliasing (schema value for `antialias`).

### ANTIALIAS_TSR

- **Kind**: `const`
- **Signature**: `5`
- **Summary**: Temporal super resolution; shares view/submit ownership with TAA.

### appliedOutputColorSpace

- **Kind**: `function`
- **Signature**: `(colorSpace: OutputColorSpace) => OutputColorSpaceReport`

### applyAmbientOcclusionQuality

- **Kind**: `function`
- **Signature**: `(authored: SsaoParameterConfig, budget: RenderQualityBudgets["ambientOcclusion"] | undefined) => SsaoParameterConfig`
- **Summary**: Preserve authored AO appearance and algorithm; only bound its declared work.

### AsyncDynamicGeometryHost

- **Kind**: `interface`
- **Signature**: `interface AsyncDynamicGeometryHost { currentGeneration; dynamicGeometryCurrentness?; prepareDynamicGeometry; prepareDynamicGeometryCandidates; prepareMeshResidency }`
- **Summary**: Source mutation stays synchronous; physical preparation may cross a realm.

| Member | Required | Type |
|---|---|---|
| `currentGeneration` | yes | `() => number \| undefined` |
| `dynamicGeometryCurrentness` | no | `(world: World) => object \| undefined` |
| `prepareDynamicGeometry` | yes | `(input: DynamicGeometryPrepareInput, options?: { readonly signal?: AbortSignal }) => Promise<Result<DynamicGeometryCandidate, DynamicGeometryErr…` |
| `prepareDynamicGeometryCandidates` | yes | `(inputs: readonly DynamicGeometryPrepareInput[], options?: { readonly signal?: A…) => Promise<Result<readonly DynamicGeometryCandidate[], Dynamic…` |
| `prepareMeshResidency` | yes | `(world: World, meshHandle: AssetHandle<'mesh'>, options?: { readonly signal?: Ab…) => Promise<Result<PreparedMeshResidency, MeshResidencyError>>` |

### Atmosphere

- **Kind**: `component`
- **Signature**: `Component<"Atmosphere", { readonly backgroundOnly: "bool"; readonly planetRadius: "f32"; readonly atmosphereHeight: "f32"; readonly rayleighScattering: "array<f32, 3>"; readonly rayleighScaleHeight: …`
- **Summary**: Spherical atmosphere: public lengths are meters, coefficients are inverse meters.

### AtmosphereInvalidParameterError

- **Kind**: `class`
- **Signature**: `class AtmosphereInvalidParameterError`

### attachBarrelDistortionCameraFrame

- **Kind**: `function`
- **Signature**: `(mapping: BarrelDistortionMapping, camera: BarrelDistortionCameraFrame) => BarrelDistortionMapping`
- **Summary**: Detach current unjittered camera facts at the submission boundary.

### AutoExposureCapabilityUnavailableDetail

- **Kind**: `interface`
- **Signature**: `interface AutoExposureCapabilityUnavailableDetail { capability; generation }`

| Member | Required | Type |
|---|---|---|
| `capability` | yes | `'compute' \| 'storage-buffer'` |
| `generation` | yes | `number` |

### AutoExposureCapabilityUnavailableError

- **Kind**: `class`
- **Signature**: `class AutoExposureCapabilityUnavailableError`

### AutoExposureError

- **Kind**: `type`
- **Signature**: `type AutoExposureError = | AutoExposureInvalidParameterError | AutoExposureCapabilityUnavailableError | AutoExposureStaleGenerationError | AutoExposureStageFailedError`

### AutoExposureErrorCode

- **Kind**: `type`
- **Signature**: `type AutoExposureErrorCode = keyof AutoExposureErrorDetailByCode`

### AutoExposureErrorDetail

- **Kind**: `type`
- **Signature**: `type AutoExposureErrorDetail = AutoExposureErrorDetailByCode[AutoExposureErrorCode]`

### AutoExposureErrorDetailByCode

- **Kind**: `type`
- **Signature**: `type AutoExposureErrorDetailByCode = { 'auto-exposure-invalid-parameter': AutoExposureInvalidParameterDetail; 'auto-exposure-capability-unavailable': AutoExposureCapabilityUnavailableDetail; 'auto-ex…`

### AutoExposureErrorRecord

- **Kind**: `type`
- **Signature**: `type AutoExposureErrorRecord = { [C in AutoExposureErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: AutoExposureErrorDetailByCode[C]; }; }[AutoExposu…`

### AutoExposureInspection

- **Kind**: `interface`
- **Signature**: `interface AutoExposureInspection { requested; actual; actualState; fallback; lastKnownGood; targetGeneration; recentFailure?; reset, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `CameraExposure` |
| `actual` | yes | `number \| null` |
| `actualState` | yes | `AutoExposureActualState` |
| `fallback` | yes | `number` |
| `lastKnownGood` | yes | `number` |
| `targetGeneration` | yes | `number` |
| `recentFailure` | no | `AutoExposureError` |
| `reset` | yes | `readonly AutoExposureResetReason[]` |
| `cost` | yes | `AutoExposureCost` |
| `receipt` | yes | `AutoExposureReceipt` |

### AutoExposureInspectionInput

- **Kind**: `interface`
- **Signature**: `interface AutoExposureInspectionInput { actualState?; recentFailure? }`

| Member | Required | Type |
|---|---|---|
| `actualState` | no | `AutoExposureActualState` |
| `recentFailure` | no | `AutoExposureError \| AutoExposureErrorRecord` |

### AutoExposureInvalidParameterDetail

- **Kind**: `interface`
- **Signature**: `interface AutoExposureInvalidParameterDetail { field; value; expected }`

| Member | Required | Type |
|---|---|---|
| `field` | yes | `string` |
| `value` | yes | `number` |
| `expected` | yes | `string` |

### AutoExposureInvalidParameterError

- **Kind**: `class`
- **Signature**: `class AutoExposureInvalidParameterError`

### AutoExposureReceipt

- **Kind**: `interface`
- **Signature**: `interface AutoExposureReceipt { frameId; committed }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `committed` | yes | `boolean` |

### AutoExposureResetReason

- **Kind**: `type`
- **Signature**: `type AutoExposureResetReason = | 'camera-change' | 'manual-mode' | 'device-lost' | 'stale-generation'`

### AutoExposureStageFailedDetail

- **Kind**: `interface`
- **Signature**: `interface AutoExposureStageFailedDetail { stage; operation; cause }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `'prepare' \| 'record'` |
| `operation` | yes | `string` |
| `cause` | yes | `unknown` |

### AutoExposureStageFailedError

- **Kind**: `class`
- **Signature**: `class AutoExposureStageFailedError`

### AutoExposureStaleGenerationDetail

- **Kind**: `interface`
- **Signature**: `interface AutoExposureStaleGenerationDetail { expectedGeneration; actualGeneration }`

| Member | Required | Type |
|---|---|---|
| `expectedGeneration` | yes | `number` |
| `actualGeneration` | yes | `number` |

### AutoExposureStaleGenerationError

- **Kind**: `class`
- **Signature**: `class AutoExposureStaleGenerationError`

### BakeDataKey

- **Kind**: `interface`
- **Signature**: `interface BakeDataKey { lod }`
- **Summary**: Identity of one baked lighting record: a persistent scene entity plus the LOD level it covers.

| Member | Required | Type |
|---|---|---|
| `lod` | yes | `number \| 'shared'` |

### BakeDataRecord

- **Kind**: `interface`
- **Signature**: `interface BakeDataRecord { key; fingerprint }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `BakeDataKey` |
| `fingerprint` | yes | `string` |

### BakeDataResolution

- **Kind**: `interface`
- **Signature**: `interface BakeDataResolution { baked; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `baked` | yes | `readonly BakeDataRecord[]` |
| `diagnostics` | yes | `readonly BakeDataStaleDiagnostic[]` |

### BakeDataStaleDiagnostic

- **Kind**: `interface`
- **Signature**: `interface BakeDataStaleDiagnostic { code; expected; hint; detail }`
- **Summary**: One diagnostic per scene: these records are ignored and lit in realtime.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'bake-data-stale'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly sceneSourceKey: string; readonly stale: readonly BakeDataKey[]; }` |

### BakedFieldInspection

- **Kind**: `interface`
- **Signature**: `interface BakedFieldInspection { gather; state; generation; submittedFrames; pixelCount; volume?; error? }`

| Member | Required | Type |
|---|---|---|
| `gather` | yes | `'baked'` |
| `state` | yes | `'preparing' \| 'ready' \| 'failed'` |
| `generation` | yes | `number` |
| `submittedFrames` | yes | `number` |
| `pixelCount` | yes | `number` |
| `volume` | no | `{ readonly guid: string; readonly digest: string; readonly dimensions: readonly [number, number, nu…` |
| `error` | no | `Pick<RhiError, 'code' \| 'expected' \| 'hint' \| 'detail'>` |

### bakeFingerprint

- **Kind**: `function`
- **Signature**: `(input: BakeFingerprintInput) => string`
- **Summary**: SHA-256 over a canonical encoding of the bake inputs, as lowercase hex.

### BakeFingerprintInput

- **Kind**: `interface`
- **Signature**: `interface BakeFingerprintInput { meshContentHash; worldTransform; materialHash; lightHashes; settingsHash; algorithmVersion }`
- **Summary**: Everything a baked record depends on, re-derived from the live scene when the record is read.

| Member | Required | Type |
|---|---|---|
| `meshContentHash` | yes | `string` |
| `worldTransform` | yes | `ArrayLike<number>` |
| `materialHash` | yes | `string` |
| `lightHashes` | yes | `readonly string[]` |
| `settingsHash` | yes | `string` |
| `algorithmVersion` | yes | `number` |

### BARREL_DISTORTION_FEATURE_IDENTITY

- **Kind**: `const`
- **Signature**: `"fullscreen.forgeax.barrel-distortion"`

### BARREL_DISTORTION_POST_PROCESS_ID

- **Kind**: `const`
- **Signature**: `"fullscreen.forgeax.barrel-distortion"`
- **Summary**: One graph-valid identity for the barrel stage, feature and shader prewarm.

### BARREL_DISTORTION_WGSL

- **Kind**: `const`
- **Signature**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **Summary**: Manifest-equivalent WGSL for the bounded analytic model.

### BARREL_DISTORTION_WGSL_COORDINATE

- **Kind**: `const`
- **Signature**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **Summary**: The coordinate function is exported beside the production shader so a real f32 device probe can compile exactly the same implementation.

### BarrelDistortion

- **Kind**: `component`
- **Signature**: `Component<"BarrelDistortion", { readonly strength: "f32"; readonly centerX: "f32"; readonly centerY: "f32"; }>`
- **Summary**: Camera companion that applies the bounded first-order barrel model.

### BarrelDistortionCameraFrame

- **Kind**: `interface`
- **Signature**: `interface BarrelDistortionCameraFrame { viewMatrix; projectionMatrix }`
- **Summary**: Camera matrices paired with the mapping's accepted render frame.

| Member | Required | Type |
|---|---|---|
| `viewMatrix` | yes | `ArrayLike<number>` |
| `projectionMatrix` | yes | `ArrayLike<number>` |

### BarrelDistortionData

- **Kind**: `type`
- **Signature**: `type BarrelDistortionData = ShapeOf<SchemaOf<typeof BarrelDistortion>>`

### BarrelDistortionFeatureFrame

- **Kind**: `interface`
- **Signature**: `interface BarrelDistortionFeatureFrame { views }`
- **Summary**: Explicit Feature registration for users who contribute the warp through the Feature host.

| Member | Required | Type |
|---|---|---|
| `views` | yes | `readonly string[]` |

### BarrelDistortionInspection

- **Kind**: `interface`
- **Signature**: `interface BarrelDistortionInspection { effectiveMapping; extent; lastKnownGood }`
- **Summary**: Detached output-space barrel facts for the most recently accepted picture.

| Member | Required | Type |
|---|---|---|
| `effectiveMapping` | yes | `BarrelDistortionMapping \| undefined` |
| `extent` | yes | `Extent2D \| undefined` |
| `lastKnownGood` | yes | `boolean` |

### BarrelDistortionInvalidParameterDetail

- **Kind**: `interface`
- **Signature**: `interface BarrelDistortionInvalidParameterDetail { field; value; expected }`

| Member | Required | Type |
|---|---|---|
| `field` | yes | `'width' \| 'height' \| 'strength' \| 'centerX' \| 'centerY'` |
| `value` | yes | `number` |
| `expected` | yes | `string` |

### BarrelDistortionInvalidParameterError

- **Kind**: `class`
- **Signature**: `class BarrelDistortionInvalidParameterError`

### BarrelDistortionMapping

- **Kind**: `interface`
- **Signature**: `interface BarrelDistortionMapping { width; height; aspect; strength; centerX; centerY; radiusSquared; camera? }`
- **Summary**: One immutable mapping used by the output pass and display interaction.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `aspect` | yes | `number` |
| `strength` | yes | `number` |
| `centerX` | yes | `number` |
| `centerY` | yes | `number` |
| `radiusSquared` | yes | `number` |
| `camera` | no | `BarrelDistortionCameraFrame` |

### beginProbeIblUpdate

- **Kind**: `function`
- **Signature**: `(output: ProbeIblOutput) => ProbeIblUpdate`

### BLOOM_DISABLED

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Numeric encoding of bloom disabled (schema value for `bloom`).

### BLOOM_ENABLED

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Numeric encoding of bloom enabled (schema value for `bloom`).

### BLOOM_QUALITY_HIGH

- **Kind**: `const`
- **Signature**: `5`

### BLOOM_QUALITY_LOW

- **Kind**: `const`
- **Signature**: `3`

### BLOOM_QUALITY_MEDIUM

- **Kind**: `const`
- **Signature**: `4`

### BloomEnabled

- **Kind**: `type`
- **Signature**: `type BloomEnabled = 'off' | 'on'`
- **Summary**: Bloom enabled discriminator literal union (feat-20260531-bloom-first-declarative-render-graph-pass / w2).

### BloomInspection

- **Kind**: `interface`
- **Signature**: `interface BloomInspection { graphStatus; enabled; levelCount; levelDimensions; horizontalPassCount; verticalPassCount; targetCount; targetBytes, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `graphStatus` | yes | `BloomGraphStatus` |
| `enabled` | yes | `boolean` |
| `levelCount` | yes | `number` |
| `levelDimensions` | yes | `readonly Extent2D[]` |
| `horizontalPassCount` | yes | `number` |
| `verticalPassCount` | yes | `number` |
| `targetCount` | yes | `number` |
| `targetBytes` | yes | `number` |
| `resourceCount` | yes | `number` |
| `passCount` | yes | `number` |
| `encodeCount` | yes | `number` |
| `bindGroupCount` | yes | `number` |
| `uploadCount` | yes | `number` |
| `residentChildBytes` | yes | `number` |
| `generation` | yes | `number` |
| `state` | yes | `'off' \| 'active' \| 'retiring'` |

### BloomQuality

- **Kind**: `type`
- **Signature**: `type BloomQuality = | typeof BLOOM_QUALITY_LOW | typeof BLOOM_QUALITY_MEDIUM | typeof BLOOM_QUALITY_HIGH`

### boxProjectReflectionDirection

- **Kind**: `function`
- **Signature**: `(direction: readonly [number, number, number], boxCenter: readonly [number, number, number], halfExtents: readonly [number, number, number], point: readonly [number, number, number]) => [number, numb…`

### buildCubeCameraFaceViews

- **Kind**: `function`
- **Signature**: `(input: CubeCameraFaceViewInput) => CubeCameraFaceView[]`
- **Summary**: Build the only supported +X,-X,+Y,-Y,+Z,-Z cube orientation.

### buildPlanarReflectionView

- **Kind**: `function`
- **Signature**: `(input: PlanarReflectionViewInput) => { position: vec3.Vec3; world: mat4.Mat4; view: mat4.Mat4; projection: Float32Array<ArrayBufferLike>; viewProjection: mat4.Mat4; plane: number[]; } | undefined`
- **Summary**: Three Reflector's reflected eye/forward/up, with a WebGPU [0,1] oblique near plane.

### buildReflectionProbeTable

- **Kind**: `function`
- **Signature**: `(rows: readonly ReflectionProbeTableRow[]) => ReflectionProbeTable`

### Camera

- **Kind**: `component`
- **Signature**: `Component<"Camera", { readonly cullMask: "f64"; readonly orderOpaqueByLayer: "bool"; readonly fov: "f32"; readonly aspect: "f32"; readonly near: "f32"; readonly far: "f32"; readonly projection: "f32"…`
- **Summary**: Camera projection parameters (perspective + orthographic variants) + tonemap trio (mode + exposure + whitePoint).

### CAMERA_BLOOM_INTENSITY_MAX

- **Kind**: `const`
- **Signature**: `8`

### CAMERA_BLOOM_INTENSITY_MIN

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Bloom intensity is a linear HDR add-back multiplier.

### CAMERA_BLOOM_RADIUS_MAX

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_BLOOM_RADIUS_MIN

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Mix each Gaussian level's weight toward its complementary radius weight.

### CAMERA_BLOOM_SMOOTH_WIDTH_MAX

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_BLOOM_SMOOTH_WIDTH_MIN

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Absolute luminance interval above the threshold used by the smooth highpass.

### CAMERA_BLOOM_THRESHOLD_MAX

- **Kind**: `const`
- **Signature**: `65504`

### CAMERA_BLOOM_THRESHOLD_MIN

- **Kind**: `const`
- **Signature**: `-1`
- **Summary**: Bloom threshold is expressed in scene-linear Rec.709 luminance.

### CAMERA_EXPOSURE_MODE_AUTO

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Numeric encoding of GPU-adapted exposure in the Camera SoA column.

### CAMERA_EXPOSURE_MODE_AUTO_UE

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: GPU-adapted exposure with UE's EV transition and view-history reset.

### CAMERA_EXPOSURE_MODE_MANUAL

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Numeric encoding of manual exposure in the Camera SoA column.

### CAMERA_PROJECTION_ORTHOGRAPHIC

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Numeric encoding of orthographic projection (schema value for `projection`).

### CAMERA_PROJECTION_PERSPECTIVE

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Numeric encoding of perspective projection (schema value for `projection`).

### CAMERA_TEMPERATURE_MAX

- **Kind**: `const`
- **Signature**: `40000`

### CAMERA_TEMPERATURE_MIN

- **Kind**: `const`
- **Signature**: `1000`
- **Summary**: Product-supported white-balance temperature range in Kelvin.

### CAMERA_TINT_MAX

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_TINT_MIN

- **Kind**: `const`
- **Signature**: `-1`
- **Summary**: Product-supported normalized tint range.

### CameraData

- **Kind**: `type`
- **Signature**: `type CameraData = ShapeOf<SchemaOf<typeof Camera>>`

### CameraError

- **Kind**: `class`
- **Signature**: `class CameraError`
- **Summary**: Structured Camera error; callers can branch on the closed `code` union.

### CameraErrorCode

- **Kind**: `type`
- **Signature**: `type CameraErrorCode = | 'camera-exposure-invalid' | 'camera-color-grading-invalid' | 'camera-exposure-mode-invalid' | 'camera-tonemap-invalid' | 'camera-antialias-invalid' | 'camera-bloom-invalid' |…`
- **Summary**: Closed validation failures for the Camera authoring/column boundary.

### CameraErrorDetail

- **Kind**: `interface`
- **Signature**: `interface CameraErrorDetail { field; actual; expected }`

| Member | Required | Type |
|---|---|---|
| `field` | yes | `string` |
| `actual` | yes | `number \| string` |
| `expected` | yes | `string` |

### CameraExposure

- **Kind**: `type`
- **Signature**: `type CameraExposure = | { readonly kind: 'manual'; readonly multiplier: number } | { readonly kind: 'auto'; readonly adaptation?: 'ue-eye-adaptation'; readonly fallback: number; readonly compensation…`
- **Summary**: Closed public exposure authoring contract shared by all camera routes.

### cameraExposureColumns

- **Kind**: `function`
- **Signature**: `(exposure: CameraExposure) => Pick<CameraData, "exposureMode" | "exposure" | "compensationEv" | "rangeEv" | "rates">`
- **Summary**: Encode exposure for Camera creation or a Camera component patch.

### cameraExposureFromColumns

- **Kind**: `function`
- **Signature**: `(input: Pick<CameraData, "exposureMode" | "exposure" | "compensationEv" | "rangeEv" | "rates">) => CameraExposure`
- **Summary**: Project the Camera SoA columns back into the public closed union.

### CameraOutputSnapshot

- **Kind**: `interface`
- **Signature**: `interface CameraOutputSnapshot { exposure; temperature; tint; colorLut; colorLutStrength }`
- **Summary**: Camera-owned color/exposure facts projected once at the frame boundary.

| Member | Required | Type |
|---|---|---|
| `exposure` | yes | `CameraExposure` |
| `temperature` | yes | `number` |
| `tint` | yes | `number` |
| `colorLut` | yes | `number` |
| `colorLutStrength` | yes | `number` |

### CameraProjection

- **Kind**: `type`
- **Signature**: `type CameraProjection = 'perspective' | 'orthographic'`
- **Summary**: Projection discriminator literal union (AC-16 narrowing surface).

### cameraProjectionFromF32

- **Kind**: `function`
- **Signature**: `(value: number) => CameraProjection`
- **Summary**: Map a `camera.projection` numeric value to the closed `CameraProjection` string-literal union.

### CameraView

- **Kind**: `component`
- **Signature**: `Component<"CameraView", { readonly viewport: "array<f32, 4>"; readonly order: "i32"; readonly resolutionScale: "f32"; readonly maxRenderShortSide: "u32"; readonly updateInterval: "u32"; readonly enab…`
- **Summary**: Opt a Camera into ordered multi-view composition.

### CameraViewData

- **Kind**: `type`
- **Signature**: `type CameraViewData = ShapeOf<SchemaOf<typeof CameraView>>`

### CameraViewInspection

- **Kind**: `interface`
- **Signature**: `interface CameraViewInspection { bloom; ssr; dynamicResolution; entityKey; eye?; viewport; width; height, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `bloom` | yes | `BloomInspection` |
| `ssr` | yes | `SsrSpatialInspection` |
| `dynamicResolution` | yes | `\| DynamicResolutionInspection \| undefined` |
| `entityKey` | yes | `number` |
| `eye` | no | `StereoEye` |
| `viewport` | yes | `readonly [number, number, number, number]` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `renderedFrames` | yes | `number` |
| `output` | yes | `'screen' \| 'texture'` |
| `passes` | yes | `readonly string[]` |
| `temporal` | yes | `TemporalInspection` |
| `frustum` | yes | `{ readonly total: number; readonly culled: number }` |
| `visibility` | yes | `{ readonly explicitlyHidden: number }` |
| `diffuseGi` | no | `RenderInspection['diffuseGi']` |

### CameraViewInvalidError

- **Kind**: `class`
- **Signature**: `class CameraViewInvalidError`

### CanvasTexture

- **Kind**: `class`
- **Signature**: `class CanvasTexture { update(), dispose() }`
- **Summary**: Canvas pixels stay with the author; each Renderer owns its uploaded texture.

### CanvasTextureSource

- **Kind**: `interface`
- **Signature**: `interface CanvasTextureSource { source }`
- **Summary**: Copyable runtime material reference; native pixels stay with the CanvasTexture owner.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'canvas'` |

### CapsuleShadow

- **Kind**: `component`
- **Signature**: `Component<"CapsuleShadow", {}>`
- **Summary**: Opt a skinned MeshRenderer into capsule directional shadows.

### CapsuleShadowFallbackReason

- **Kind**: `type`
- **Signature**: `type CapsuleShadowFallbackReason = | 'forward-path' | 'forward-direct-output' | 'forward-prepass-disabled' | 'pose-unavailable' | 'not-skinned' | 'no-shadow-capsules' | 'no-shadow-caster-pass' | 'no-…`
- **Summary**: Why an entity that requested capsule shadows still rasterizes its mesh into the directional cascades.

### CapsuleShadowInspection

- **Kind**: `interface`
- **Signature**: `interface CapsuleShadowInspection { requested; admitted; capsuleCount; droppedCapsules; fallbacks; tileCount; tileOverflow }`
- **Summary**: Detached capsule-shadow facts from one completed frame.

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `number` |
| `admitted` | yes | `number` |
| `capsuleCount` | yes | `number` |
| `droppedCapsules` | yes | `number` |
| `fallbacks` | yes | `Readonly<Partial<Record<CapsuleShadowFallbackReason, number>>>` |
| `tileCount` | yes | `number` |
| `tileOverflow` | yes | `number` |

### CapsuleShadowSnapshot

- **Kind**: `type`
- **Signature**: `type CapsuleShadowSnapshot = | { readonly status: 'ready'; readonly capsules: Float32Array } | { readonly status: Extract< CapsuleShadowFallbackReason, 'not-skinned' | 'no-shadow-capsules' | 'pose-un…`
- **Summary**: Borrowed actual task output; never copied into Scene rows or publication packets.

### CaptureFaceKind

- **Kind**: `type`
- **Signature**: `type CaptureFaceKind = 'planar' | 'probe' | 'cube'`
- **Summary**: Per-Feature capture policy: decides which capture faces a render Feature records into.

### classifyOitDraw

- **Kind**: `function`
- **Signature**: `(input: { readonly materialShaderId: string | undefined; readonly skinned: boolean; readonly renderState: MaterialRenderState | undefined; readonly fragmentEntry: string | undefined; }) => OitDrawEli…`
- **Summary**: Classify one transparent draw for weighted blended accumulation.

### ClippingContractError

- **Kind**: `class`
- **Signature**: `class ClippingContractError`

### ClippingOptions

- **Kind**: `interface`
- **Signature**: `interface ClippingOptions { planes; intersection?; clipShadows?; caps? }`

| Member | Required | Type |
|---|---|---|
| `planes` | yes | `readonly ClippingPlane[]` |
| `intersection` | no | `boolean` |
| `clipShadows` | no | `boolean` |
| `caps` | no | `boolean` |

### ClippingPlane

- **Kind**: `type`
- **Signature**: `type ClippingPlane = readonly [x: number, y: number, z: number, constant: number]`
- **Summary**: World-space Hessian plane: dot(normal, position) + constant < 0 is clipped.

### ClippingPlanes

- **Kind**: `component`
- **Signature**: `Component<"ClippingPlanes", { readonly planes: "array<f32, 24>"; readonly count: "u32"; readonly intersection: "bool"; readonly clipShadows: "bool"; readonly caps: "bool"; }>`
- **Summary**: Camera companion.

### clippingPlanesData

- **Kind**: `function`
- **Signature**: `(options: ClippingOptions) => ClippingPlanesData`

### ClippingPlanesData

- **Kind**: `type`
- **Signature**: `type ClippingPlanesData = ShapeOf<SchemaOf<typeof ClippingPlanes>>`

### Cloth

- **Kind**: `component`
- **Signature**: `Component<"Cloth", { readonly asset: "asset<cloth>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`

### clothPoseWriter

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`
- **Summary**: Capture a publication target before a game or simulation step begins.

### CLOUD_LAYER_FEATURE_IDENTITY

- **Kind**: `const`
- **Signature**: `"forgeax.cloud-layer"`

### cloudCapabilitiesFromRhi

- **Kind**: `function`
- **Signature**: `(caps: Readonly<RhiCaps>) => CloudLayerInspection["capability"]`
- **Summary**: Convert RHI facts without letting inspection invent physical measurements.

### CloudCompletedAdoption

- **Kind**: `interface`
- **Signature**: `interface CloudCompletedAdoption { requestRevision; worldIdentity; entity; frameId; deviceGeneration; graphGeneration; path; materialGuid?, … (+6) }`
- **Summary**: Detached effective inputs of cloud work recorded for this view and confirmed by the exact ready Renderer receipt.

| Member | Required | Type |
|---|---|---|
| `requestRevision` | yes | `number` |
| `worldIdentity` | yes | `string` |
| `entity` | yes | `number` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `graphGeneration` | yes | `number` |
| `path` | yes | `'analytic' \| 'sampled' \| 'program'` |
| `materialGuid` | no | `string` |
| `instanceGuid` | no | `string` |
| `cookIdentity` | yes | `string` |
| `programIdentity` | no | `string` |
| `values` | yes | `Readonly<Record<string, CloudParameterValue>>` |
| `materialValues` | no | `Readonly<Record<string, CloudParameterValue>>` |
| `unavailableFields` | yes | `Readonly<Record<string, 'inactive' \| 'unsupported'>>` |

### CloudGpuResourceEvidence

- **Kind**: `type`
- **Signature**: `type CloudGpuResourceEvidence = 'unavailable' | 'declared' | 'measured'`
- **Summary**: Evidence level for bytes owned by the prepared GPU path.

### CloudLayerBudgetObservation

- **Kind**: `interface`
- **Signature**: `interface CloudLayerBudgetObservation { measured; physicalGpu; gpuTimestamp; quality; warmupFrames; sampleFrames; p50GpuMs; p95GpuMs, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `measured` | yes | `boolean` |
| `physicalGpu` | yes | `CloudPhysicalGpuEvidence` |
| `gpuTimestamp` | yes | `boolean` |
| `quality` | yes | `'low' \| 'medium' \| 'high' \| undefined` |
| `warmupFrames` | yes | `number` |
| `sampleFrames` | yes | `number` |
| `p50GpuMs` | yes | `number \| undefined` |
| `p95GpuMs` | yes | `number \| undefined` |
| `coldGenerationMs` | yes | `number \| undefined` |
| `frameBudgetMs` | yes | `number \| undefined` |
| `reason` | no | `string` |

### CloudLayerCacheInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface CloudLayerCacheInvalidDetail { sourceKey; reason }`

| Member | Required | Type |
|---|---|---|
| `sourceKey` | yes | `string` |
| `reason` | yes | `string` |

### CloudLayerCacheInvalidError

- **Kind**: `class`
- **Signature**: `class CloudLayerCacheInvalidError`

### CloudLayerCapabilityMissingDetail

- **Kind**: `interface`
- **Signature**: `interface CloudLayerCapabilityMissingDetail { capability }`

| Member | Required | Type |
|---|---|---|
| `capability` | yes | `string` |

### CloudLayerCapabilityMissingError

- **Kind**: `class`
- **Signature**: `class CloudLayerCapabilityMissingError`

### CloudLayerError

- **Kind**: `type`
- **Signature**: `type CloudLayerError = | CloudLayerInvalidParameterError | CloudLayerOwnerConflictError | CloudLayerCacheInvalidError | CloudLayerCapabilityMissingError | CloudLayerResourceFailureError`

### CloudLayerErrorCode

- **Kind**: `type`
- **Signature**: `type CloudLayerErrorCode = CloudLayerError['code']`

### CloudLayerInspection

- **Kind**: `interface`
- **Signature**: `interface CloudLayerInspection { completedAdoption?; mode0?; status; unavailableReason?; resourceStage; sourceKey; generation; candidateGeneration, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `completedAdoption` | no | `CloudCompletedAdoption` |
| `mode0` | no | `{ readonly viewId: string; readonly deviceGeneration: number; readonly materialIdentity: string; re…` |
| `status` | yes | `CloudLayerInspectionStatus` |
| `unavailableReason` | no | `string` |
| `resourceStage` | yes | `CloudLayerResourceStage` |
| `sourceKey` | yes | `string \| undefined` |
| `generation` | yes | `number \| undefined` |
| `candidateGeneration` | yes | `number \| undefined` |
| `lkgGeneration` | yes | `number \| undefined` |
| `shadowRevision` | yes | `number \| undefined` |
| `temporalResets` | yes | `number` |
| `lastTemporalReset` | yes | `CloudTemporalResetReason \| undefined` |
| `resourceFacts` | yes | `CloudLayerResourceFacts \| undefined` |
| `capability` | yes | `{ readonly compute: boolean; readonly storageBuffer: boolean; readonly rgba16floatRenderable: boole…` |
| `budget` | yes | `CloudLayerBudgetObservation` |

### CloudLayerInspectionInput

- **Kind**: `interface`
- **Signature**: `interface CloudLayerInspectionInput { authored; sourceKey?; generation?; candidateGeneration?; lkgGeneration?; shadowRevision?; temporalResets?; lastTemporalReset?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `authored` | yes | `boolean` |
| `sourceKey` | no | `string` |
| `generation` | no | `number` |
| `candidateGeneration` | no | `number` |
| `lkgGeneration` | no | `number` |
| `shadowRevision` | no | `number` |
| `temporalResets` | no | `number` |
| `lastTemporalReset` | no | `CloudTemporalResetReason` |
| `resourceFacts` | no | `CloudLayerResourceFacts` |
| `capability` | no | `Partial<CloudLayerInspection['capability']>` |
| `degraded` | no | `boolean` |
| `unavailableReason` | no | `string` |
| `budget` | no | `Partial<CloudLayerBudgetObservation>` |

### CloudLayerInspectionStatus

- **Kind**: `type`
- **Signature**: `type CloudLayerInspectionStatus = 'off' | 'available' | 'unavailable' | 'degraded'`

### CloudLayerInvalidParameterDetail

- **Kind**: `interface`
- **Signature**: `interface CloudLayerInvalidParameterDetail { field; value; expected }`
- **Summary**: Closed errors produced by the CloudLayer authoring and resource route.

| Member | Required | Type |
|---|---|---|
| `field` | yes | `string` |
| `value` | yes | `unknown` |
| `expected` | yes | `string` |

### CloudLayerInvalidParameterError

- **Kind**: `class`
- **Signature**: `class CloudLayerInvalidParameterError`

### CloudLayerOwnerConflictDetail

- **Kind**: `interface`
- **Signature**: `interface CloudLayerOwnerConflictDetail { count }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |

### CloudLayerOwnerConflictError

- **Kind**: `class`
- **Signature**: `class CloudLayerOwnerConflictError`

### CloudLayerResourceFacts

- **Kind**: `interface`
- **Signature**: `interface CloudLayerResourceFacts { generation; cacheBytes; shadowBytes; historyBytes; inFlightBytes; residentBytes; resourceCount; gpuEvidence, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `cacheBytes` | yes | `number` |
| `shadowBytes` | yes | `number` |
| `historyBytes` | yes | `number` |
| `inFlightBytes` | yes | `number` |
| `residentBytes` | yes | `number` |
| `resourceCount` | yes | `number` |
| `gpuEvidence` | yes | `CloudGpuResourceEvidence` |
| `declaredShadowBytes` | yes | `number` |
| `declaredHistoryBytes` | yes | `number` |
| `declaredResidentBytes` | yes | `number` |
| `declaredResourceCount` | yes | `number` |
| `measuredGpuResourceCount` | yes | `number` |
| `cacheResolution` | yes | `number` |
| `shadowResolution` | yes | `number` |

### CloudLayerResourceFailureDetail

- **Kind**: `interface`
- **Signature**: `interface CloudLayerResourceFailureDetail { stage; generation; cause? }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `'cache' \| 'shadow' \| 'view' \| 'history' \| 'retire'` |
| `generation` | yes | `number` |
| `cause` | no | `unknown` |

### CloudLayerResourceFailureError

- **Kind**: `class`
- **Signature**: `class CloudLayerResourceFailureError`

### CloudLayerResourceStage

- **Kind**: `type`
- **Signature**: `type CloudLayerResourceStage = 'none' | 'candidate' | 'accepted' | 'lkg' | 'recovering'`

### CloudPhysicalGpuEvidence

- **Kind**: `type`
- **Signature**: `type CloudPhysicalGpuEvidence = 'unknown' | 'available' | 'unavailable'`
- **Summary**: Physical-adapter evidence is explicit; RHI backend labels cannot prove it.

### CloudShadowProjection

- **Kind**: `interface`
- **Signature**: `interface CloudShadowProjection { revision; resolution; range; texelSize; center; origin; right; up, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `revision` | yes | `number` |
| `resolution` | yes | `number` |
| `range` | yes | `number` |
| `texelSize` | yes | `number` |
| `center` | yes | `CloudRgb` |
| `origin` | yes | `CloudRgb` |
| `right` | yes | `CloudRgb` |
| `up` | yes | `CloudRgb` |
| `sunDirection` | yes | `CloudRgb` |
| `lowSun` | yes | `boolean` |

### CloudTemporalResetReason

- **Kind**: `type`
- **Signature**: `type CloudTemporalResetReason = | 'authoring-generation' | 'camera-cut' | 'resize' | 'recovery' | 'time-discontinuity' | 'cloud-shadow-revision' | 'device-generation' | 'history-missing' | 'reproject…`

### commitProbeFilterStep

- **Kind**: `function`
- **Signature**: `(state: ProbeFilterState, success: boolean) => ProbeFilterState`

### composeSingleLayerMediumColor

- **Kind**: `function`
- **Signature**: `(input: { readonly optics: SingleLayerMediumOptics; readonly background: Color3; readonly reflection: Color3; readonly foamColor?: Color3; readonly coverage?: number; readonly foam?: number; }) => Co…`
- **Summary**: Compose linear HDR terms after exactly one Fresnel allocation.

### composeSsrReflection

- **Kind**: `function`
- **Signature**: `(input: SsrCompositionInput) => SsrCompositionResult`
- **Summary**: Apply the M0 reflection replacement contract without owning an SSR pass.

### computeInvRangeSquared

- **Kind**: `function`
- **Signature**: `(range: number) => number`
- **Summary**: Convert PointLight / SpotLight `range` (meters) to `1 / range^2`.

### createAsyncDynamicGeometryHost

- **Kind**: `function`
- **Signature**: `(renderer: Renderer) => AsyncDynamicGeometryHost`
- **Summary**: Adapt an actual local Renderer without changing its synchronous admission owner.

### createAutoExposureError

- **Kind**: `function`
- **Signature**: `(input: AutoExposureErrorInput | AutoExposureErrorRecord) => AutoExposureError`

### createAutoExposureInspection

- **Kind**: `function`
- **Signature**: `(input: AutoExposureInspectionInput) => Readonly<AutoExposureInspection>`
- **Summary**: Project detached bounded facts; GPU handles and histogram buckets never cross this boundary.

### createBarrelDistortionMapping

- **Kind**: `function`
- **Signature**: `(width: number, height: number, input: Partial<BarrelDistortionData> | undefined) => Result<BarrelDistortionMapping, BarrelDistortionInvalidParameterError>`
- **Summary**: Derive the output-sized mapping, including the auto-crop normalization.

### createBarrelDistortionRenderFeature

- **Kind**: `function`
- **Signature**: `() => RenderFeature<BarrelDistortionFeatureFrame>`

### createClothFeature

- **Kind**: `function`
- **Signature**: `(options?: DeformationOptions) => RenderFeature<readonly Surface[]>`

### createCloudShadowProjection

- **Kind**: `function`
- **Signature**: `(input: { readonly center: CloudRgb; readonly sunDirection: CloudRgb; readonly range: number; readonly resolution?: number; readonly verticalBasisThreshold?: number; readonly snapTexelSize?: number; …`
- **Summary**: Build a camera-independent light-space projection.

### createDynamicGeometryLifecycle

- **Kind**: `function`
- **Signature**: `(maxCandidates?: number, maxMeshBytes?: number, options?: DynamicGeometryLifecycleOptions) => DynamicGeometryLifecycle`

### createIblKernelCache

- **Kind**: `function`
- **Signature**: `(generation: number) => IblKernelCache`
- **Summary**: Fresh kernel identities; the renderer DeviceScope owns reuse and retirement.

### createProbeFilterState

- **Kind**: `function`
- **Signature**: `(input: { readonly probeIndex: number; readonly faceCount?: number; readonly mipCount: number; readonly activeGeneration?: number; }) => ProbeFilterState`

### createProbeIblOutput

- **Kind**: `function`
- **Signature**: `(input: { readonly entityKey: number; readonly resolution: number; readonly deviceGeneration: number; }) => ProbeIblOutput`

### createRenderFeatureTextureSource

- **Kind**: `function`
- **Signature**: `(featureIdentity: string, name: string) => RenderFeatureTextureSource`
- **Summary**: Durable renderer-local name; the feature host resolves its current device generation.

### createRenderPublisher

- **Kind**: `function`
- **Signature**: `(world: World, assets: AssetRegistry, identity: RenderPublicationIdentity, capabilities?: RhiCaps, features?: readonly RenderFeature<unknown>[], targetOwner?: RenderPublicationTargetOwner, limits?: R…`
- **Summary**: Source indices and asset dependencies only; the receiver owns the RenderScene.

### createSceneDataCatalog

- **Kind**: `function`
- **Signature**: `(options: SceneDataCatalogOptions) => SceneDataCatalog`

### createSoftBodyFeature

- **Kind**: `function`
- **Signature**: `(options?: DeformationOptions) => RenderFeature<readonly Surface[]>`

### createWaterFluidFeature

- **Kind**: `function`
- **Signature**: `(options?: WaterFluidFeatureOptions, waterInfoFeature?: object) => RenderFeature<WaterFluidFeatureFrame>`
- **Summary**: The feature holds source acknowledgments; Standard owns the WaterInfo-dependent graph.

### createWaterInfoFeature

- **Kind**: `function`
- **Signature**: `() => WaterInfoFeature`

### CUBE_CAMERA_FACE_ORDER

- **Kind**: `const`
- **Signature**: `readonly ["+X", "-X", "+Y", "-Y", "+Z", "-Z"]`

### CUBE_CAMERA_UPDATE_CONTINUOUS

- **Kind**: `const`
- **Signature**: `2`

### CUBE_CAMERA_UPDATE_ON_DEMAND

- **Kind**: `const`
- **Signature**: `1`

### CUBE_CAMERA_UPDATE_ONCE

- **Kind**: `const`
- **Signature**: `0`

### CubeCamera

- **Kind**: `component`
- **Signature**: `Component<"CubeCamera", { readonly target: "shared<RenderTarget>"; readonly near: "f32"; readonly far: "f32"; readonly updateIntent: "f32"; readonly requestVersion: "u32"; readonly faceBudget: "u32";…`
- **Summary**: ECS declaration for a bounded, transient six-face capture request.

### CubeCameraData

- **Kind**: `type`
- **Signature**: `type CubeCameraData = ShapeOf<SchemaOf<typeof CubeCamera>>`

### CubeCameraFace

- **Kind**: `type`
- **Signature**: `type CubeCameraFace = (typeof CUBE_CAMERA_FACE_ORDER)[number]`

### CubeCameraFaceView

- **Kind**: `interface`
- **Signature**: `interface CubeCameraFaceView { position; face; direction; up; near; far; view; projection, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Vec3Like` |
| `face` | yes | `CubeCameraFace` |
| `direction` | yes | `readonly [number, number, number]` |
| `up` | yes | `readonly [number, number, number]` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `view` | yes | `Mat4` |
| `projection` | yes | `Mat4` |
| `viewProjection` | yes | `Mat4` |

### CubeCameraFaceViewInput

- **Kind**: `interface`
- **Signature**: `interface CubeCameraFaceViewInput { position; near; far }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Vec3Like` |
| `near` | yes | `number` |
| `far` | yes | `number` |

### CubeCameraSnapshot

- **Kind**: `interface`
- **Signature**: `interface CubeCameraSnapshot { entityKey?; target; position; near; far; updateIntent; requestVersion; faceBudget }`

| Member | Required | Type |
|---|---|---|
| `entityKey` | no | `number` |
| `target` | yes | `RenderTarget` |
| `position` | yes | `readonly [number, number, number]` |
| `near` | yes | `number` |
| `far` | yes | `number` |
| `updateIntent` | yes | `CubeCameraUpdateIntent` |
| `requestVersion` | yes | `number` |
| `faceBudget` | yes | `number` |

### CubeCameraUpdateIntent

- **Kind**: `type`
- **Signature**: `type CubeCameraUpdateIntent = 'once' | 'on-demand' | 'continuous'`

### cubeCameraUpdateIntentFromF32

- **Kind**: `function`
- **Signature**: `(value: number) => CubeCameraUpdateIntent`

### DecalOptions

- **Kind**: `type`
- **Signature**: `type DecalOptions = Partial< Pick< DefaultStandardOptions, | 'baseColor' | 'baseColorTexture' | 'normalTexture' | 'normalScale' | 'roughness' | 'roughnessTexture' | 'roughnessChannel' | 'alphaCutoff'…`

### DEFAULT_CAPTURE_POLICY

- **Kind**: `const`
- **Signature**: `RenderFeatureCapturePolicy`

### DEFAULT_DEPTH_OF_FIELD_PARAMS

- **Kind**: `const`
- **Signature**: `DepthOfFieldParams`

### DEFAULT_MOTION_BLUR_PARAMS

- **Kind**: `const`
- **Signature**: `MotionBlurParams`

### DEFAULT_REFLECTION_PROBE_LIMITS

- **Kind**: `const`
- **Signature**: `Readonly<{ maxProbes: 16; maxResolution: 256; maxBytes: number; }>`

### DEFAULT_STANDARD_PROFILE

- **Kind**: `const`
- **Signature**: `StandardProfile`

### defaultViewportOutputInspection

- **Kind**: `function`
- **Signature**: `(enabled?: boolean) => ViewportOutputInspection`

### degToCos

- **Kind**: `function`
- **Signature**: `(deg: number) => number`
- **Summary**: Convert SpotLight cone half-angle (degrees) to its cosine.

### DEPTH_OF_FIELD_PARAMS_BYTE_SIZE

- **Kind**: `const`
- **Signature**: `64`

### DepthOfField

- **Kind**: `component`
- **Signature**: `Component<"DepthOfField", { readonly focusDistance: "f32"; readonly fStop: "f32"; readonly sensorHeight: "f32"; readonly maxRadiusPixels: "f32"; readonly quality: "f32"; readonly blurSide: "f32"; }>`
- **Summary**: Active-camera physical depth-of-field authoring data; presence enables it.

### DepthOfFieldCameraInput

- **Kind**: `type`
- **Signature**: `type DepthOfFieldCameraInput = Pick<CameraSnapshot, 'projection' | 'fov' | 'near' | 'far'>`

### DepthOfFieldData

- **Kind**: `type`
- **Signature**: `type DepthOfFieldData = ShapeOf<SchemaOf<typeof DepthOfField>>`

### DepthOfFieldErrorCode

- **Kind**: `type`
- **Signature**: `type DepthOfFieldErrorCode = | 'depth-of-field-invalid-params' | 'depth-of-field-orthographic-unsupported'`

### DepthOfFieldErrorDetail

- **Kind**: `type`
- **Signature**: `type DepthOfFieldErrorDetail = | DepthOfFieldInvalidParamsDetail | DepthOfFieldOrthographicDetail`

### DepthOfFieldInspection

- **Kind**: `interface`
- **Signature**: `interface DepthOfFieldInspection { enabled; status; requested; effective?; focalLength; outputExtent; workExtent; tapCount, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `status` | yes | `DepthOfFieldInspectionStatus` |
| `requested` | yes | `{ readonly focusDistance: number; readonly fStop: number; readonly sensorHeight: number; readonly m…` |
| `effective` | no | `DepthOfFieldInspection['requested']` |
| `focalLength` | yes | `number` |
| `outputExtent` | yes | `Extent2D` |
| `workExtent` | yes | `Extent2D` |
| `tapCount` | yes | `0 \| 16 \| 32 \| 64` |
| `passCount` | yes | `number` |
| `textureBytes` | yes | `number` |
| `transparentPolicy` | yes | `'opaque-depth-approximation'` |
| `graphGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `lastKnownGood` | yes | `boolean` |
| `error` | no | `DepthOfFieldRequestFailure` |
| `fallbackReason` | no | `\| 'zero-radius' \| 'orthographic-unsupported' \| 'invalid-params' \| 'shader-not-ready' \| 'candidate-f…` |

### DepthOfFieldInspectionStatus

- **Kind**: `type`
- **Signature**: `type DepthOfFieldInspectionStatus = 'off' | 'active' | 'reset' | 'invalid' | 'unsupported'`
- **Summary**: Bounded renderer-owned Depth of Field facts; no graph or GPU handles.

### DepthOfFieldParams

- **Kind**: `interface`
- **Signature**: `interface DepthOfFieldParams { focusDistance; fStop; sensorHeight; maxRadiusPixels; quality; blurSide; focalLength }`

| Member | Required | Type |
|---|---|---|
| `focusDistance` | yes | `number` |
| `fStop` | yes | `number` |
| `sensorHeight` | yes | `number` |
| `maxRadiusPixels` | yes | `number` |
| `quality` | yes | `DepthOfFieldQuality` |
| `blurSide` | yes | `DepthOfFieldSide` |
| `focalLength` | yes | `number` |

### DepthOfFieldQuality

- **Kind**: `type`
- **Signature**: `type DepthOfFieldQuality = 'low' | 'medium' | 'high'`
- **Summary**: Closed quality budget used by the built-in camera depth-of-field pass.

### depthOfFieldQualityCode

- **Kind**: `function`
- **Signature**: `(quality: DepthOfFieldQuality) => 0 | 1 | 2`

### depthOfFieldQualityFromF32

- **Kind**: `function`
- **Signature**: `(value: number) => DepthOfFieldQuality | undefined`

### DepthOfFieldQualityValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly low: 0; readonly medium: 1; readonly high: 2; }>`

### depthOfFieldRequestFailure

- **Kind**: `function`
- **Signature**: `(error: DepthOfFieldValidationError) => DepthOfFieldRequestFailure`

### DepthOfFieldRequestFailure

- **Kind**: `interface`
- **Signature**: `interface DepthOfFieldRequestFailure { code; detail; expected; hint }`
- **Summary**: Detached validation facts carried from extract to renderer inspection.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `DepthOfFieldErrorCode` |
| `detail` | yes | `DepthOfFieldErrorDetail` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |

### DepthOfFieldSide

- **Kind**: `type`
- **Signature**: `type DepthOfFieldSide = 'both' | 'near' | 'far'`
- **Summary**: Selects which signed circle-of-confusion side contributes to the image.

### depthOfFieldSideCode

- **Kind**: `function`
- **Signature**: `(side: DepthOfFieldSide) => 0 | 1 | 2`

### depthOfFieldSideFromF32

- **Kind**: `function`
- **Signature**: `(value: number) => DepthOfFieldSide | undefined`

### DepthOfFieldSideValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly both: 0; readonly near: 1; readonly far: 2; }>`

### depthOfFieldTapCount

- **Kind**: `function`
- **Signature**: `(quality: DepthOfFieldQuality) => 16 | 32 | 64`

### DepthOfFieldValidationError

- **Kind**: `class`
- **Signature**: `class DepthOfFieldValidationError`

### describeMaterial

- **Kind**: `function`
- **Signature**: `(asset: MaterialRootAsset | { readonly kind: "cloud-material" | "cloud-material-instance"; }) => MaterialDomain | undefined`
- **Summary**: Inspect a resolved root.

### DIFFUSE_GI_TIER_BUDGETS

- **Kind**: `const`
- **Signature**: `Readonly<Record<DiffuseGiTier, DiffuseGiTierBudget>>`

### DIFFUSE_GI_TIERS

- **Kind**: `const`
- **Signature**: `readonly DiffuseGiTier[]`

### DiffuseGiTier

- **Kind**: `type`
- **Signature**: `type DiffuseGiTier = 'low' | 'medium' | 'high' | 'epic'`
- **Summary**: Closed diffuse GI quality ladder (UE sg.GlobalIlluminationQuality 0..3).

### DiffuseGiTierBudget

- **Kind**: `interface`
- **Signature**: `interface DiffuseGiTierBudget { field?; probes? }`
- **Summary**: Fixed per-tier budgets; `field` is omitted for `low`, `probes` for non screen-probe tiers.

| Member | Required | Type |
|---|---|---|
| `field` | no | `Omit< StandardIrradianceField, 'region' \| 'probeSpacing' \| 'cards' \| 'clipmap' > & { readonly cardR…` |
| `probes` | no | `StandardScreenProbes` |

### DiffuseGiTierFallbackReason

- **Kind**: `type`
- **Signature**: `type DiffuseGiTierFallbackReason = | 'compute-unavailable' | 'storage-buffer-unavailable' | 'webgl2-backend'`
- **Summary**: Why a GI tier could not run its lane; data, never an exception.

### DiffuseGiTierLane

- **Kind**: `type`
- **Signature**: `type DiffuseGiTierLane = | 'direct-ibl-ssao' | 'direct-ibl' | 'irradiance-field' | 'screen-probe'`
- **Summary**: What one tier resolves to after capabilities: a GI gather lane or a raster fallback.

### DiffuseGiTierProfile

- **Kind**: `type`
- **Signature**: `type DiffuseGiTierProfile = Pick< StandardProfile, 'renderPath' | 'pbr' | 'ibl' | 'ambientOcclusion' > & { readonly diffuseGi?: StandardDiffuseGi; }`
- **Summary**: Render-profile fields one tier owns; spread over a Standard profile.

### DiffuseGiTierResolution

- **Kind**: `interface`
- **Signature**: `interface DiffuseGiTierResolution { tier; lane; profile; fallback? }`

| Member | Required | Type |
|---|---|---|
| `tier` | yes | `DiffuseGiTier` |
| `lane` | yes | `DiffuseGiTierLane` |
| `profile` | yes | `DiffuseGiTierProfile` |
| `fallback` | no | `{ readonly reason: DiffuseGiTierFallbackReason; readonly hint: string }` |

### DiffuseGiTierScene

- **Kind**: `interface`
- **Signature**: `interface DiffuseGiTierScene { maxDistance; environment; region; probeSpacing; maxCaptureBytes?; cardResolution?; clipmapDimensions?; reflections? }`
- **Summary**: Scene framing owned by the caller; tiers own only the per-frame budgets.

| Member | Required | Type |
|---|---|---|
| `maxDistance` | yes | `number` |
| `environment` | yes | `readonly [number, number, number]` |
| `region` | yes | `StandardGlobalSdfRegion` |
| `probeSpacing` | yes | `number` |
| `maxCaptureBytes` | no | `number` |
| `cardResolution` | no | `number` |
| `clipmapDimensions` | no | `readonly [number, number, number]` |
| `reflections` | no | `boolean \| StandardLiteReflections` |

### DirectionalLight

- **Kind**: `component`
- **Signature**: `Component<"DirectionalLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly perPixelAtmosphereTransmittance: "bool"; readonly inte…`
- **Summary**: Directional light (sun-like infinite light source) with merged shadow parameters.

### DirectionalShadowFilterLabel

- **Kind**: `type`
- **Signature**: `type DirectionalShadowFilterLabel = keyof typeof DirectionalShadowFilterValue`

### DirectionalShadowFilterValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly pcf1: 1; readonly pcf3: 2; readonly pcf5: 3; readonly pcssMedium: 4; readonly pcssHigh: 5; readonly pcfVogel: 6; readonly pcfSoft: 7; }>`
- **Summary**: Stable serialized labels for Directional shadow filtering.

### DirectionalShadowQuality

- **Kind**: `type`
- **Signature**: `type DirectionalShadowQuality = | { readonly kind: 'pcf'; readonly kernel: 1 | 3 | 5 } | { readonly kind: 'pcf-vogel' } | { readonly kind: 'pcf-soft' } | { readonly kind: 'pcss'; readonly preset: 'me…`
- **Summary**: Extract-side semantic projection of the serialized Directional filter.

### directionalShadowQualityFromF32

- **Kind**: `function`
- **Signature**: `(value: number, angularRadiusRadians: number, maxPenumbraTexels: number) => DirectionalShadowQuality | undefined`
- **Summary**: Resolve the closed serialized label to the receiver-facing semantic union.

### DisplayComposition

- **Kind**: `interface`
- **Signature**: `interface DisplayComposition { clearColor?; scissor? }`
- **Summary**: How a frame's composed views meet the display.

| Member | Required | Type |
|---|---|---|
| `clearColor` | no | `readonly [number, number, number, number]` |
| `scissor` | no | `readonly [number, number, number, number]` |

### displayP3

- **Kind**: `function`
- **Signature**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`
- **Summary**: Convert an explicit Display P3 (sRGB transfer, P3 primaries) tuple into the linear Rec.709 tuple factories store.

### DisplayPoint

- **Kind**: `interface`
- **Signature**: `interface DisplayPoint { x; y }`
- **Summary**: Continuous output-viewport pixel coordinate.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |

### DrawObservation

- **Kind**: `type`
- **Signature**: `type DrawObservation = | { readonly status: 'complete'; readonly draws: readonly MaterialDrawObservation[] } | { readonly status: 'unavailable'; readonly reason: | 'source-unavailable' | 'capture-una…`

### DynamicGeometryCandidate

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryCandidate { candidateId; generation; owner; world; entity?; physicsEntity?; gpuReady; meshBytes, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `candidateId` | yes | `string` |
| `generation` | yes | `number` |
| `owner` | yes | `object` |
| `world` | yes | `object` |
| `entity` | no | `number` |
| `physicsEntity` | no | `number` |
| `gpuReady` | yes | `boolean` |
| `meshBytes` | yes | `number` |
| `revision` | yes | `number` |
| `topologyRevision` | yes | `number` |
| `materialIdentity` | no | `string` |
| `meshHandle` | no | `AssetHandle<'mesh'>` |
| `fixedStep` | no | `number` |
| `state` | yes | `DynamicGeometryCandidateState` |

### DynamicGeometryCandidateState

- **Kind**: `type`
- **Signature**: `type DynamicGeometryCandidateState = | 'prepared' | 'accepted' | 'published' | 'cancelled' | 'retired'`

### DynamicGeometryError

- **Kind**: `class`
- **Signature**: `class DynamicGeometryError`

### DynamicGeometryErrorCode

- **Kind**: `type`
- **Signature**: `type DynamicGeometryErrorCode = | 'dynamic-geometry-disposed' | 'dynamic-geometry-world-not-attached' | 'dynamic-geometry-invalid' | 'dynamic-geometry-gpu-failed' | 'dynamic-geometry-gpu-not-ready' |…`

### DynamicGeometryErrorDetail

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryErrorDetail { code; candidateId?; revision?; generation?; reason?; requested?; used?; limit?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `DynamicGeometryErrorCode` |
| `candidateId` | no | `string` |
| `revision` | no | `number` |
| `generation` | no | `number` |
| `reason` | no | `'batch-count' \| 'retained-count' \| 'mesh-bytes'` |
| `requested` | no | `number` |
| `used` | no | `number` |
| `limit` | no | `number` |
| `pendingFenceCandidates` | no | `number` |
| `actual` | no | `unknown` |

### DynamicGeometryInspection

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryInspection { generation; prepared; accepted; published; retired; latestRevision?; latestFrameId?; historyInvalidations, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `prepared` | yes | `number` |
| `accepted` | yes | `number` |
| `published` | yes | `number` |
| `retired` | yes | `number` |
| `latestRevision` | no | `number` |
| `latestFrameId` | no | `number` |
| `historyInvalidations` | yes | `number` |
| `invalidated` | yes | `number` |
| `meshBytes` | yes | `number` |
| `maxMeshBytes` | yes | `number` |

### DynamicGeometryLifecycle

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryLifecycle { prepareCandidates; prepare; accept; validateCandidates; acceptCandidates; cancel; retire; finalizeRetirement, … (+6) }`
- **Summary**: Renderer-owned lifecycle for standard MeshAsset candidates.

| Member | Required | Type |
|---|---|---|
| `prepareCandidates` | yes | `(inputs: readonly DynamicGeometryContentInput[], generation: number) => Result<readonly DynamicGeometryCandidate[], DynamicGeometry…` |
| `prepare` | yes | `(input: DynamicGeometryContentInput, generation: number) => Result<DynamicGeometryCandidate, DynamicGeometryError>` |
| `accept` | yes | `(candidate: DynamicGeometryCandidate, ordering?: DynamicGeometryOrdering) => Result<DynamicGeometryCandidate, DynamicGeometryError>` |
| `validateCandidates` | yes | `(candidates: readonly DynamicGeometryCandidate[], ordering: DynamicGeometryOrder…) => Result<void, DynamicGeometryError>` |
| `acceptCandidates` | yes | `(candidates: readonly DynamicGeometryCandidate[], ordering: DynamicGeometryOrder…) => Result<readonly DynamicGeometryCandidate[], DynamicGeometry…` |
| `cancel` | yes | `(candidate: DynamicGeometryCandidate, completion?: Promise<unknown>) => Result<void, DynamicGeometryError>` |
| `retire` | yes | `(candidate: DynamicGeometryCandidate) => Result<void, DynamicGeometryError>` |
| `finalizeRetirement` | yes | `(candidate: DynamicGeometryCandidate) => Result<void, DynamicGeometryError>` |
| `receipt` | yes | `(candidate: DynamicGeometryCandidate) => DynamicGeometryReceipt \| undefined` |
| `publishFrame` | yes | `(frame: DynamicGeometryReceipt['frame'], world: object, fixedStep?: number, canP…) => readonly DynamicGeometryReceipt[]` |
| `invalidateWorld` | yes | `(world: object, completion?: Promise<unknown>) => void` |
| `invalidateGeneration` | yes | `(generation: number) => void` |
| `inspect` | yes | `() => DynamicGeometryInspection` |
| `dispose` | yes | `() => void` |

### DynamicGeometryLifecycleOptions

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryLifecycleOptions { maxRetainedCandidates? }`

| Member | Required | Type |
|---|---|---|
| `maxRetainedCandidates` | no | `number` |

### DynamicGeometryOrdering

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryOrdering { world; fixedStep }`
- **Summary**: Explicit ECS/fixed-step ordering proof used by Renderer admission.

| Member | Required | Type |
|---|---|---|
| `world` | yes | `object` |
| `fixedStep` | yes | `number` |

### DynamicGeometryPrepareInput

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryPrepareInput { world; entity?; physicsEntity?; meshHandle; revision; materialIdentity?; topologyRevision?; fixedStep?, … (+1) }`
- **Summary**: A standard MeshAsset candidate prepared for one attached World generation.

| Member | Required | Type |
|---|---|---|
| `world` | yes | `object` |
| `entity` | no | `number` |
| `physicsEntity` | no | `number` |
| `meshHandle` | yes | `AssetHandle<'mesh'>` |
| `revision` | yes | `number` |
| `materialIdentity` | no | `string` |
| `topologyRevision` | no | `number` |
| `fixedStep` | no | `number` |
| `renderAttributes` | no | `'full' \| 'packed-rows'` |

### DynamicGeometryReceipt

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryReceipt { candidateId; generation; revision; topologyRevision; fixedStep?; frameId; deviceGeneration; frame, … (+3) }`
- **Summary**: Receipt that ties candidate publication to the sole Renderer FrameReceipt.

| Member | Required | Type |
|---|---|---|
| `candidateId` | yes | `string` |
| `generation` | yes | `number` |
| `revision` | yes | `number` |
| `topologyRevision` | yes | `number` |
| `fixedStep` | no | `number` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `frame` | yes | `{ readonly frameId: number; readonly deviceGeneration: number; readonly completed?: Promise<unknown…` |
| `recordStageConsumed` | yes | `boolean` |
| `recordStageLane` | no | `DynamicGeometryRecordStageLane` |
| `publicationFixedStep` | no | `number` |

### DynamicInputConsumptionReceipt

- **Kind**: `interface`
- **Signature**: `interface DynamicInputConsumptionReceipt { frameNumber; uploadedRevision }`

| Member | Required | Type |
|---|---|---|
| `frameNumber` | yes | `number` |
| `uploadedRevision` | yes | `number` |

### DynamicInputDirtyRange

- **Kind**: `interface`
- **Signature**: `interface DynamicInputDirtyRange { byteStart; byteEnd }`

| Member | Required | Type |
|---|---|---|
| `byteStart` | yes | `number` |
| `byteEnd` | yes | `number` |

### DynamicInputError

- **Kind**: `class`
- **Signature**: `class DynamicInputError`

### DynamicInputErrorCode

- **Kind**: `type`
- **Signature**: `type DynamicInputErrorCode = | 'invalid-schema' | 'invalid-record' | 'range-overflow' | 'domain-overflow' | 'not-uploaded' | 'stale-generation' | 'released'`

### DynamicInputErrorDetail

- **Kind**: `interface`
- **Signature**: `interface DynamicInputErrorDetail { operation; field?; expected; actual?; sourceId?; pageId? }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `\| 'create' \| 'write' \| 'reserve' \| 'upload' \| 'consume' \| 'reconfigure' \| 'capture' \| 'restore' \| '…` |
| `field` | no | `string` |
| `expected` | yes | `string` |
| `actual` | no | `unknown` |
| `sourceId` | no | `string` |
| `pageId` | no | `number` |

### DynamicInputPageSnapshot

- **Kind**: `interface`
- **Signature**: `interface DynamicInputPageSnapshot { sourceId; pageId; schema; contentRevision; bytes }`
- **Summary**: Detached source facts.

| Member | Required | Type |
|---|---|---|
| `sourceId` | yes | `string` |
| `pageId` | yes | `number` |
| `schema` | yes | `MaterialDynamicInputSchema` |
| `contentRevision` | yes | `number` |
| `bytes` | yes | `Uint8Array` |

### DynamicInputRange

- **Kind**: `interface`
- **Signature**: `interface DynamicInputRange { pageId; sourceId; domain; byteOffset; recordStart; recordCount; instanceIndex; member, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `pageId` | yes | `number` |
| `sourceId` | yes | `string` |
| `domain` | yes | `string` |
| `byteOffset` | yes | `number` |
| `recordStart` | yes | `number` |
| `recordCount` | yes | `number` |
| `instanceIndex` | yes | `number` |
| `member` | yes | `SurfaceDynamicInputMemberIdentity` |
| `contentRevision` | yes | `number` |
| `bufferGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |

### DynamicInputRangeSnapshot

- **Kind**: `type`
- **Signature**: `type DynamicInputRangeSnapshot = Pick< DynamicInputRange, 'domain' | 'recordStart' | 'recordCount' | 'instanceIndex' | 'member' >`
- **Summary**: Source-owned addresses; the receiver reserves its own physical page ranges.

### DynamicInputResult

- **Kind**: `type`
- **Signature**: `type DynamicInputResult = Result<T, DynamicInputError>`

### DynamicInputUploadReceipt

- **Kind**: `interface`
- **Signature**: `interface DynamicInputUploadReceipt { sourceId; pageId; contentRevision; bufferGeneration; deviceGeneration; ranges; bytes }`

| Member | Required | Type |
|---|---|---|
| `sourceId` | yes | `string` |
| `pageId` | yes | `number` |
| `contentRevision` | yes | `number` |
| `bufferGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `ranges` | yes | `readonly DynamicInputDirtyRange[]` |
| `bytes` | yes | `number` |

### DynamicInputValue

- **Kind**: `type`
- **Signature**: `type DynamicInputValue = number | readonly number[]`

### DynamicResolution

- **Kind**: `component`
- **Signature**: `Component<"DynamicResolution", { readonly targetGpuMs: "f32"; readonly minScale: "f32"; readonly maxScale: "f32"; }>`
- **Summary**: Optional Camera companion that enables fixed or adaptive internal scaling.

### DynamicResolutionData

- **Kind**: `type`
- **Signature**: `type DynamicResolutionData = ShapeOf<SchemaOf<typeof DynamicResolution>>`

### DynamicResolutionError

- **Kind**: `type`
- **Signature**: `type DynamicResolutionError = | DynamicResolutionInvalidParameterError | DynamicResolutionRequiresTaaError | DynamicResolutionTimingUnavailableError`

### DynamicResolutionInspection

- **Kind**: `interface`
- **Signature**: `interface DynamicResolutionInspection { status; targetGpuMs; gpuMs; extent }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'fixed' \| 'warming' \| 'adaptive' \| 'unavailable'` |
| `targetGpuMs` | yes | `number` |
| `gpuMs` | yes | `number \| undefined` |
| `extent` | yes | `RenderExtent \| undefined` |

### DynamicResolutionInvalidParameterError

- **Kind**: `class`
- **Signature**: `class DynamicResolutionInvalidParameterError`

### DynamicResolutionRequiresTaaError

- **Kind**: `class`
- **Signature**: `class DynamicResolutionRequiresTaaError`

### DynamicResolutionTimingUnavailableError

- **Kind**: `class`
- **Signature**: `class DynamicResolutionTimingUnavailableError`

### EDITOR_ASSISTANCE_LIMITS

- **Kind**: `const`
- **Signature**: `Readonly<{ selection: 256; contributions: 16; primitives: 4096; icons: 512; submittedFrames: 2; }>`

### editorAssistance

- **Kind**: `function`
- **Signature**: `(world: World) => EditorAssistanceState`

### EditorAssistanceAction

- **Kind**: `type`
- **Signature**: `type EditorAssistanceAction = | { readonly kind: 'entity'; readonly entity: EntityHandle } | { readonly kind: 'gizmo'; readonly entity: EntityHandle; readonly handle: string; readonly interactionFram…`

### EditorAssistanceColor

- **Kind**: `type`
- **Signature**: `type EditorAssistanceColor = readonly [number, number, number, number]`

### EditorAssistanceDepth

- **Kind**: `type`
- **Signature**: `type EditorAssistanceDepth = 'occluded' | 'always'`

### EditorAssistanceError

- **Kind**: `class`
- **Signature**: `class EditorAssistanceError`

### EditorAssistanceErrorCode

- **Kind**: `type`
- **Signature**: `type EditorAssistanceErrorCode = | 'editor-assistance-invalid-input' | 'editor-assistance-unavailable' | 'editor-assistance-stale-frame'`

### EditorAssistanceOptions

- **Kind**: `interface`
- **Signature**: `interface EditorAssistanceOptions { enabled; camera?; icons; cameraFrusta; lightRanges; bounds; collision; depth }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `camera` | no | `EntityHandle \| undefined` |
| `icons` | yes | `boolean` |
| `cameraFrusta` | yes | `boolean` |
| `lightRanges` | yes | `boolean` |
| `bounds` | yes | `boolean` |
| `collision` | yes | `boolean` |
| `depth` | yes | `EditorAssistanceDepth` |

### EditorAssistancePick

- **Kind**: `type`
- **Signature**: `type EditorAssistancePick = | { readonly status: 'hit'; readonly action: EditorAssistanceAction } | { readonly status: 'miss' } | { readonly status: 'unavailable'; readonly reason: | 'missing-frame' …`

### EditorAssistancePickRequest

- **Kind**: `interface`
- **Signature**: `interface EditorAssistancePickRequest { frameId; deviceGeneration; sourceIdentity; sourceMutationEpoch; viewIdentity; x; y }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `sourceIdentity` | yes | `string` |
| `sourceMutationEpoch` | yes | `number` |
| `viewIdentity` | yes | `string` |
| `x` | yes | `number` |
| `y` | yes | `number` |

### EditorAssistancePrimitive

- **Kind**: `type`
- **Signature**: `type EditorAssistancePrimitive = { readonly depth: EditorAssistanceDepth; readonly color: EditorAssistanceColor; readonly action?: EditorAssistanceAction; } & ( | { readonly kind: 'line'; readonly st…`
- **Summary**: Presentation facts only.

### EditorAssistanceState

- **Kind**: `class`
- **Signature**: `class EditorAssistanceState { changed(), configure(), select(), releaseSelection(), style(), contribute(), release(), clear() }`
- **Summary**: Created only by a tool that explicitly enables editor presentation.

### EditorAssistanceVector

- **Kind**: `type`
- **Signature**: `type EditorAssistanceVector = readonly [number, number, number]`

### effectiveMotionBlurSampleCount

- **Kind**: `function`
- **Signature**: `(sampleCount: number) => MotionBlurSampleTier`
- **Summary**: Round authored work down to the bounded shader tiers without changing exposure length.

### EnvironmentFrame

- **Kind**: `interface`
- **Signature**: `interface EnvironmentFrame { source; resourceDescriptor?; fog; environmentSignature; fogSignature; signature; revision }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `EnvironmentSource` |
| `resourceDescriptor` | no | `Readonly<{ readonly width: number; readonly height: number; readonly bytesPerPixel: number; }>` |
| `fog` | yes | `FogFrame \| undefined` |
| `environmentSignature` | yes | `string` |
| `fogSignature` | yes | `string` |
| `signature` | yes | `string` |
| `revision` | yes | `number` |

### EnvironmentGenerationFailedError

- **Kind**: `class`
- **Signature**: `class EnvironmentGenerationFailedError`

### EnvironmentInspection

- **Kind**: `interface`
- **Signature**: `interface EnvironmentInspection { transport?; signature; generation; retired; source; status; environmentSignature; fogSignature, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `transport` | no | `AtmosphereTransportInspection \| undefined` |
| `signature` | yes | `string \| undefined` |
| `generation` | yes | `number \| undefined` |
| `retired` | yes | `boolean \| undefined` |
| `source` | yes | `'none' \| 'image' \| 'atmosphere' \| undefined` |
| `status` | yes | `EnvironmentInspectionStatus` |
| `environmentSignature` | yes | `string \| undefined` |
| `fogSignature` | yes | `string \| undefined` |
| `activeSignature` | yes | `string \| undefined` |
| `lkgSignature` | yes | `string \| undefined` |
| `candidate` | yes | `EnvironmentInspectionGeneration \| undefined` |
| `active` | yes | `EnvironmentInspectionGeneration \| undefined` |
| `lkg` | yes | `EnvironmentInspectionGeneration \| undefined` |
| `bytes` | yes | `number` |
| `resourceCount` | yes | `number` |
| `residentBytes` | yes | `number` |
| `retiringBytes` | yes | `number` |
| `lastCandidateFailure` | yes | `EnvironmentInspectionFailure \| undefined` |
| `recovery` | yes | `\| { readonly token: number; readonly deviceGeneration: number; readonly status: 'uninitialized'; re…` |

### EnvironmentInspectionFailure

- **Kind**: `interface`
- **Signature**: `interface EnvironmentInspectionFailure { stage; code; detail }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `'prepare' \| 'build' \| 'execute' \| 'finish' \| 'submit'` |
| `code` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### EnvironmentInspectionGeneration

- **Kind**: `interface`
- **Signature**: `interface EnvironmentInspectionGeneration { signature; generation; source; resourceCount; bytes; residentBytes; retiringBytes }`

| Member | Required | Type |
|---|---|---|
| `signature` | yes | `string` |
| `generation` | yes | `number` |
| `source` | yes | `'none' \| 'image' \| 'atmosphere'` |
| `resourceCount` | yes | `number` |
| `bytes` | yes | `number` |
| `residentBytes` | yes | `number` |
| `retiringBytes` | yes | `number` |

### EnvironmentInspectionStatus

- **Kind**: `type`
- **Signature**: `type EnvironmentInspectionStatus = 'empty' | 'active' | 'candidate' | 'failed'`

### EnvironmentSource

- **Kind**: `type`
- **Signature**: `type EnvironmentSource = | { readonly kind: 'none' } | { readonly kind: 'image'; readonly entityKey: number; readonly sourceKey: string; } | { readonly kind: 'atmosphere'; readonly entityKey: number;…`

### EnvironmentSourceConflictError

- **Kind**: `class`
- **Signature**: `class EnvironmentSourceConflictError`

### estimateReflectionProbeBytes

- **Kind**: `function`
- **Signature**: `(resolution: number, limits?: ReflectionProbeAdmissionLimits) => number`

### ExternalTexture

- **Kind**: `interface`
- **Signature**: `interface ExternalTexture { source; kind; replace; release }`
- **Summary**: Renderer-local handle returned by `renderer.importTexture`.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `ExternalTextureSource` |
| `kind` | yes | `ExternalTextureKind` |
| `replace` | yes | `(input: ExternalTextureInput) => Promise<RenderResult<void, RenderError>>` |
| `release` | yes | `() => RenderResult<void, RenderError>` |

### ExternalTextureInput

- **Kind**: `type`
- **Signature**: `type ExternalTextureInput = | { readonly kind: 'gpu-texture'; readonly texture: GPUTexture } | { readonly kind: 'video'; readonly source: HTMLVideoElement | VideoFrame }`
- **Summary**: One external-source concept; the kind is the only difference.

### ExternalTextureInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface ExternalTextureInvalidDetail { operation; kind; reason; actual }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `'import' \| 'replace' \| 'native-device'` |
| `kind` | yes | `'gpu-texture' \| 'video'` |
| `reason` | yes | `ExternalTextureInvalidReason` |
| `actual` | yes | `string` |

### ExternalTextureInvalidError

- **Kind**: `class`
- **Signature**: `class ExternalTextureInvalidError`

### ExternalTextureInvalidReason

- **Kind**: `type`
- **Signature**: `type ExternalTextureInvalidReason = | 'format' | 'dimension' | 'usage' | 'device-mismatch' | 'device-lost' | 'source-unsupported' | 'capability-absent'`

### ExternalTextureKind

- **Kind**: `type`
- **Signature**: `type ExternalTextureKind = ExternalTextureInput['kind']`

### ExternalTextureSource

- **Kind**: `interface`
- **Signature**: `interface ExternalTextureSource { source }`
- **Summary**: Copyable runtime reference; only its importing Renderer may resolve it.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'external'` |

### ExternalTextureStateInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface ExternalTextureStateInvalidDetail { operation; reason; generation }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `'bind' \| 'replace' \| 'release'` |
| `reason` | yes | `ExternalTextureStateInvalidReason` |
| `generation` | yes | `number` |

### ExternalTextureStateInvalidError

- **Kind**: `class`
- **Signature**: `class ExternalTextureStateInvalidError`

### ExternalTextureStateInvalidReason

- **Kind**: `type`
- **Signature**: `type ExternalTextureStateInvalidReason = | 'released' | 'stale-generation' | 'source-expired' | 'foreign-renderer'`

### extractCameraSnapshots

- **Kind**: `function`
- **Signature**: `(world: World) => CameraSnapshot[]`

### ExtractedCloudLayer

- **Kind**: `type`
- **Signature**: `type ExtractedCloudLayer = ExtractedCookedCloudLayer`

### extractStandardCloudLayer

- **Kind**: `function`
- **Signature**: `(world: World) => Result<ExtractedCloudLayer | undefined, CloudLayerError>`

### extractVolumetricFog

- **Kind**: `function`
- **Signature**: `(inputs: readonly VolumetricFogAuthoring[], eye?: ArrayLike<number>) => Result<VolumetricFogExtract, VolumeError>`
- **Summary**: Validate every owner (atomically, as before) and select the integrated set.

### featureRecordsInCapture

- **Kind**: `function`
- **Signature**: `(policy: RenderFeatureCapturePolicy | undefined, kind: CaptureFaceKind) => boolean`

### FeatureTextureObservation

- **Kind**: `type`
- **Signature**: `type FeatureTextureObservation = Extract< FrameDomainObservation, { readonly domain: 'feature-texture' } >`

### FeatureTextureReadbackResult

- **Kind**: `type`
- **Signature**: `type FeatureTextureReadbackResult = | { readonly ok: true; readonly value: readonly FeatureTextureObservation[] } | { readonly ok: false; readonly error: StructuredErrorReceipt }`
- **Summary**: Detached completion delivered back to the source owner after receipt readback.

### Fog

- **Kind**: `component`
- **Signature**: `Component<"Fog", { readonly color: "array<f32, 3>"; readonly density: "f32"; readonly heightFalloff: "f32"; readonly maxOpacity: "f32"; readonly mode: "enum"; readonly near: "f32"; readonly far: "f32…`
- **Summary**: Optional height-aware aerial fog, independent from environment source.

### FogCardinalityError

- **Kind**: `class`
- **Signature**: `class FogCardinalityError`

### FogFrame

- **Kind**: `interface`
- **Signature**: `interface FogFrame {  }`

### FogMode

- **Kind**: `type`
- **Signature**: `type FogMode = keyof typeof FogModeValue`
- **Summary**: Distance law of the analytic `Fog`.

### FogModeValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly exp: 0; readonly exp2: 1; readonly linear: 2; }>`
- **Summary**: Numeric labels stored by the public Fog mode enum field.

### FramebufferSnapshotData

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotData { ticket; frameId; deviceGeneration; camera; region; destination; sourceExtent }`
- **Summary**: Released by observe after the matching frame completed and the target holds the copy.

| Member | Required | Type |
|---|---|---|
| `ticket` | yes | `FramebufferSnapshotTicket` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `camera` | yes | `number \| undefined` |
| `region` | yes | `FramebufferSnapshotRegion` |
| `destination` | yes | `{ readonly x: number; readonly y: number }` |
| `sourceExtent` | yes | `{ readonly width: number; readonly height: number }` |

### FramebufferSnapshotFailedDetail

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotFailedDetail { reason; expected; actual; frameId? }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `FramebufferSnapshotFailureReason` |
| `expected` | yes | `string` |
| `actual` | yes | `unknown` |
| `frameId` | no | `number` |

### FramebufferSnapshotFailureReason

- **Kind**: `type`
- **Signature**: `type FramebufferSnapshotFailureReason = | 'request-invalid' | 'target-incompatible' | 'writer-conflict' | 'source-unavailable' | 'source-out-of-bounds' | 'destination-out-of-bounds' | 'destination-in…`

### FramebufferSnapshotRegion

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotRegion { x; y; width; height }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |

### FramebufferSnapshotRequest

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotRequest { region; destination?; camera? }`
- **Summary**: Copy one region of a submitted frame's linear-HDR scene color into a 2D `rgba16float` RenderTarget.

| Member | Required | Type |
|---|---|---|
| `region` | yes | `FramebufferSnapshotRegion` |
| `destination` | no | `{ readonly x: number; readonly y: number }` |
| `camera` | no | `number` |

### FramebufferSnapshotTicket

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotTicket { [FramebufferSnapshotTicketBrand] }`
- **Summary**: One-shot snapshot request bound to the next submitted FrameReceipt.

| Member | Required | Type |
|---|---|---|
| `[FramebufferSnapshotTicketBrand]` | yes | `'FramebufferSnapshotTicket'` |

### FrameCacheCounters

- **Kind**: `interface`
- **Signature**: `interface FrameCacheCounters { hits; misses }`
- **Summary**: Lifetime hit/miss counts of one per-frame cache; sample twice for a rate.

| Member | Required | Type |
|---|---|---|
| `hits` | yes | `number` |
| `misses` | yes | `number` |

### FrameCamera

- **Kind**: `interface`
- **Signature**: `interface FrameCamera { entityKey? }`
- **Summary**: Camera authority supplied for one frame; Render owns the lease contract and the host releases it with the frame lifecycle.

| Member | Required | Type |
|---|---|---|
| `entityKey` | no | `number` |

### FrameDomainObservation

- **Kind**: `type`
- **Signature**: `type FrameDomainObservation = FrameAttachmentObservation & ( | { readonly domain: 'linear-hdr' | 'linear-ldr' } | { readonly domain: 'final-display'; readonly colorSpace: OutputColorSpace; } | { read…`

### FrameObservationRequest

- **Kind**: `interface`
- **Signature**: `interface FrameObservationRequest { include; targetReadbacks?; framebufferSnapshots? }`

| Member | Required | Type |
|---|---|---|
| `include` | yes | `readonly FrameObservationInclude[]` |
| `targetReadbacks` | no | `readonly RenderTargetReadbackTicket[]` |
| `framebufferSnapshots` | no | `readonly FramebufferSnapshotTicket[]` |

### FramePlan

- **Kind**: `interface`
- **Signature**: `interface FramePlan { environment; temporal }`

| Member | Required | Type |
|---|---|---|
| `environment` | yes | `EnvironmentFrame` |
| `temporal` | yes | `TemporalView` |

### FramePresentation

- **Kind**: `type`
- **Signature**: `type FramePresentation = 'pending' | 'ready'`
- **Summary**: Producer-derived presentation readiness for one submitted frame.

### FramePresentationPendingReason

- **Kind**: `interface`
- **Signature**: `interface FramePresentationPendingReason { code; entity?; submesh?; section?; featureIdentity?; view?; pass?; shader?, … (+4) }`
- **Summary**: One bounded producer fact; absence on a pending legacy receipt means unknown.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'environment-not-ready' \| 'feature-preparation' \| 'scene-pipeline-preparation' \| 'material-pipeli…` |
| `entity` | no | `number` |
| `submesh` | no | `number` |
| `section` | no | `number` |
| `featureIdentity` | no | `string` |
| `view` | no | `string` |
| `pass` | no | `string` |
| `shader` | no | `string` |
| `preparationStage` | no | `\| 'source-guard' \| 'source-plan' \| 'native-admission' \| 'resource-preparation' \| 'graphics-pipeline…` |
| `resource` | no | `string` |
| `operation` | no | `string` |
| `reason` | no | `string` |

### FrameReceipt

- **Kind**: `interface`
- **Signature**: `interface FrameReceipt { configurationRevision?; editorAssistance?; shadowWorkload?; frameId; profileFrame?; renderPassCpuIdentities?; renderPassCpuIdentitiesComplete?; deviceGeneration, … (+9) }`
- **Summary**: Immutable synchronous proof that the sole host-owned submit reached the queue.

| Member | Required | Type |
|---|---|---|
| `configurationRevision` | no | `number` |
| `editorAssistance` | no | `SubmittedEditorAssistanceFrame` |
| `shadowWorkload` | no | `ShadowWorkloadObservation` |
| `frameId` | yes | `number` |
| `profileFrame` | no | `ProfileFrameToken` |
| `renderPassCpuIdentities` | no | `readonly RenderPassCpuIdentity[]` |
| `renderPassCpuIdentitiesComplete` | no | `boolean` |
| `deviceGeneration` | yes | `number` |
| `presentation` | yes | `FramePresentation` |
| `presentationPendingReason` | no | `FramePresentationPendingReason` |
| `observationDomains` | no | `readonly FrameObservationDomain[]` |
| `backendId` | no | `RhiCaps['backendKind']` |
| `graphGeneration` | no | `number` |
| `barrelDistortion` | no | `BarrelDistortionMapping` |
| `completed` | yes | `Promise<RenderResult<void, RenderError>>` |
| `preparationCompleted` | no | `Promise<RenderResult<void, RenderError>>` |
| `creditCompleted` | no | `Promise<RenderResult<void, RenderError>>` |

### FrameReceiptObservation

- **Kind**: `interface`
- **Signature**: `interface FrameReceiptObservation { draws?; frameId; deviceGeneration; include; timings?; volumeTimings?; targetReadbacks?; framebufferSnapshots?, … (+2) }`
- **Summary**: Detached, bounded observation metadata tied to one FrameReceipt and request.

| Member | Required | Type |
|---|---|---|
| `draws` | no | `DrawObservation` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `include` | yes | `readonly FrameObservationInclude[]` |
| `timings` | no | `GpuPassTimingObservation \| undefined` |
| `volumeTimings` | no | `VolumeTimingObservation \| undefined` |
| `targetReadbacks` | no | `readonly RenderTargetReadbackData[]` |
| `framebufferSnapshots` | no | `readonly FramebufferSnapshotData[]` |
| `lodOcclusion` | no | `LodOcclusionReceiptObservation` |
| `observations` | no | `readonly FrameDomainObservation[] \| undefined` |

### freezeBarrelDistortionMapping

- **Kind**: `function`
- **Signature**: `(mapping: BarrelDistortionMapping) => BarrelDistortionMapping`
- **Summary**: Detach and deep-freeze a mapping before it crosses a public or realm boundary.

### freezeSubmittedEditorAssistanceFrame

- **Kind**: `function`
- **Signature**: `(frame: SubmittedEditorAssistanceFrame) => SubmittedEditorAssistanceFrame`
- **Summary**: Re-establish immutability after structured cloning, without copying owned frames again.

### GeometryCommandObservation

- **Kind**: `interface`
- **Signature**: `interface GeometryCommandObservation { pass; phase; level; batchId; indirectOffset; kind; topology; gbufferProgram?, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `string` |
| `phase` | yes | `'all' \| 'early' \| 'late'` |
| `level` | yes | `number` |
| `batchId` | yes | `number` |
| `indirectOffset` | yes | `number` |
| `kind` | yes | `'indexed' \| 'non-indexed'` |
| `topology` | yes | `string` |
| `gbufferProgram` | no | `GeometryGBufferProgram` |
| `gbufferProgramId` | no | `number` |
| `count` | yes | `number` |
| `instanceCount` | yes | `number` |
| `first` | yes | `number` |
| `baseVertex` | yes | `number` |
| `firstInstance` | yes | `number` |
| `indexOrVertexWork` | yes | `number` |
| `members` | yes | `readonly GeometrySourceIdentity[]` |

### GeometryGBufferProgram

- **Kind**: `interface`
- **Signature**: `interface GeometryGBufferProgram { scope; material; pass; programIdentity; artifactSourceSha256; specializationKey; layoutIdentity; receiptIdentity, … (+5) }`
- **Summary**: Selected GBuffer artifact and pipeline; not a native shader-module capture or per-draw GPU cost.

| Member | Required | Type |
|---|---|---|
| `scope` | yes | `'selected-gpu-driven-gbuffer-artifact'` |
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `programIdentity` | yes | `string` |
| `artifactSourceSha256` | yes | `string` |
| `specializationKey` | yes | `string \| null` |
| `layoutIdentity` | yes | `string` |
| `receiptIdentity` | yes | `string \| null` |
| `receiptGeneration` | yes | `number \| null` |
| `vertexEntry` | yes | `string \| null` |
| `fragmentEntry` | yes | `string` |
| `pipelineIdentity` | yes | `number` |
| `nativeShader` | yes | `'unobserved'` |

### GeometryObservation

- **Kind**: `type`
- **Signature**: `type GeometryObservation = { readonly scope: 'primary-display-view-gpu-commands'; readonly otherViews: 'unobserved'; readonly shadows: 'unobserved'; readonly cpuDraws: 'unobserved'; readonly featureD…`

### GeometrySourceIdentity

- **Kind**: `interface`
- **Signature**: `interface GeometrySourceIdentity { worldIdentity; entityKey; primitiveSlot; slotGeneration; meshHandle; materialHandle?; materialPublication?; materialPublicationId?, … (+6) }`
- **Summary**: One explicitly requested primary-view GPU command observation, never FPS or pixels.

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `string` |
| `entityKey` | yes | `number` |
| `primitiveSlot` | yes | `number` |
| `slotGeneration` | yes | `number` |
| `meshHandle` | yes | `number` |
| `materialHandle` | no | `number` |
| `materialPublication` | no | `MaterialDrawObservation['publication']` |
| `materialPublicationId` | no | `number` |
| `meshGuid` | no | `string` |
| `sourceKey` | no | `string` |
| `sourceRevision` | yes | `number` |
| `drawItemIndex` | yes | `number` |
| `materialSlot` | yes | `number` |
| `instanceOrdinal` | yes | `number` |

### GeometryViewObservation

- **Kind**: `interface`
- **Signature**: `interface GeometryViewObservation { scope; depthPyramid; frustumPlanes; occlusionEnabled; occlusionHistoryValid; occlusionCamera? }`
- **Summary**: Copied from the submitted GPU cull uniform, rather than a later camera read.

| Member | Required | Type |
|---|---|---|
| `scope` | yes | `'submitted-gpu-cull-view-constants'` |
| `depthPyramid` | yes | `'unobserved'` |
| `frustumPlanes` | yes | `readonly number[]` |
| `occlusionEnabled` | yes | `boolean` |
| `occlusionHistoryValid` | yes | `boolean` |
| `occlusionCamera` | no | `{ readonly viewProjection: readonly number[]; readonly near: number; readonly far: number; readonly…` |

### getActiveCamera

- **Kind**: `function`
- **Signature**: `(world: World) => ActiveCamera | undefined`
- **Summary**: Read the world's `ActiveCamera` resource.

### glyphTextGeometry

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => MeshAsset | undefined`
- **Summary**: On-demand CPU query geometry from current Font metrics, shared with draw layout.

### GpuDrivenLane

- **Kind**: `type`
- **Signature**: `type GpuDrivenLane = 'gpu' | 'cpu-semantic' | 'cpu-deformation' | 'blocked'`
- **Summary**: Closed GPU-driven execution lanes exposed by the detached inspection surface.

### GpuDrivenLaneReason

- **Kind**: `type`
- **Signature**: `type GpuDrivenLaneReason = | 'none' | 'reflection-fallback-mrt' | 'capability' | 'unsupported' | 'resource-not-ready' | 'shadow-ownership' | 'capacity' | 'overflow' | 'stale-generation' | 'device-rec…`
- **Summary**: Closed, machine-readable reasons for a lane decision or recovery state.

### GpuDrivenLaneSummary

- **Kind**: `interface`
- **Signature**: `interface GpuDrivenLaneSummary { viewPass; viewIndex; face?; lane; reason; drawCount; totalDrawCount; claimedDrawCount, … (+2) }`
- **Summary**: One bounded aggregate; never includes a per-draw/live renderer object.

| Member | Required | Type |
|---|---|---|
| `viewPass` | yes | `'main' \| 'directional-shadow' \| 'point-shadow' \| 'spot-shadow'` |
| `viewIndex` | yes | `number` |
| `face` | no | `number` |
| `lane` | yes | `GpuDrivenLane` |
| `reason` | yes | `GpuDrivenLaneReason` |
| `drawCount` | yes | `number` |
| `totalDrawCount` | yes | `number` |
| `claimedDrawCount` | yes | `number` |
| `residualDrawCount` | yes | `number` |
| `failure` | no | `GpuDrivenPreparationFailureInspection` |

### GpuDrivenPreparationError

- **Kind**: `class`
- **Signature**: `class GpuDrivenPreparationError`

### GpuDrivenPreparationErrorCode

- **Kind**: `type`
- **Signature**: `type GpuDrivenPreparationErrorCode = keyof typeof ERROR_POLICY`

### GpuDrivenPreparationErrorDetail

- **Kind**: `interface`
- **Signature**: `interface GpuDrivenPreparationErrorDetail { reason; owner; expected?; actual?; expectedGeneration?; actualGeneration?; cause?; recovery? }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `GpuDrivenPreparationReason` |
| `owner` | yes | `'material' \| 'geometry' \| 'skin' \| 'generation' \| 'shadow'` |
| `expected` | no | `string` |
| `actual` | no | `string` |
| `expectedGeneration` | no | `number` |
| `actualGeneration` | no | `number` |
| `cause` | no | `unknown` |
| `recovery` | no | `GpuDrivenRecoveryAction` |

### GpuDrivenPreparationFailureInspection

- **Kind**: `interface`
- **Signature**: `interface GpuDrivenPreparationFailureInspection { code; expected; hint; detail }`
- **Summary**: Detached producer failure facts carried by a blocked GPU lane.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `GpuDrivenPreparationErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `GpuDrivenPreparationErrorDetail` |

### GpuDrivenPreparationReason

- **Kind**: `type`
- **Signature**: `type GpuDrivenPreparationReason = | 'material-receipt-missing' | 'material-abi-not-executable' | 'uv-set-missing' | 'reflection-receipt-mismatch' | 'vertex-semantic-mismatch' | 'alpha-mask-receipt-mi…`

### GpuDrivenProductionInspection

- **Kind**: `interface`
- **Signature**: `interface GpuDrivenProductionInspection { graphIdentityChanges?; gbufferBatchOrderDiagnostic?; surfaceArtifact?; surfaceFrameRangeBuilds; surfaceFrameMemberScans; surfaceFrameRowAllocations; surfaceFrameTimeWrites; cpuValidationScans, … (+58) }`

### GpuDrivenRecoveryAction

- **Kind**: `type`
- **Signature**: `type GpuDrivenRecoveryAction = | 'rebuild-producer' | 'route-cpu-lane' | 'retry-same-draw' | 'rebuild-generation' | 'stop-promotion'`
- **Summary**: Closed next action; AI callers never need to parse an error message.

### GpuDrivenStructureMetrics

- **Kind**: `interface`
- **Signature**: `interface GpuDrivenStructureMetrics { worldEntitiesScanned; sceneTableUploadBytes }`
- **Summary**: Per-submission structural work projected by the existing RenderScene/GPU Scene owners.

| Member | Required | Type |
|---|---|---|
| `worldEntitiesScanned` | yes | `number` |
| `sceneTableUploadBytes` | yes | `number` |

### GpuMeshVertexSource

- **Kind**: `component`
- **Signature**: `Component<"GpuMeshVertexSource", { readonly feature: "string"; readonly resource: "string"; }>`
- **Summary**: Replace the mesh's canonical vertex stream with a named RenderFeature storage/vertex buffer.

### GpuPassTimingCapability

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingCapability { timestampQuery; timestampPeriodNanoseconds }`

| Member | Required | Type |
|---|---|---|
| `timestampQuery` | yes | `boolean` |
| `timestampPeriodNanoseconds` | yes | `number \| null` |

### GpuPassTimingEntry

- **Kind**: `type`
- **Signature**: `type GpuPassTimingEntry = GpuPassTimingMeasuredEntry | GpuPassTimingUnmeasuredEntry`

### GpuPassTimingError

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingError { code; expected; hint; detail; cause? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `GpuPassTimingErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly [key: string]: GpuPassTimingJson }` |
| `cause` | no | `{ readonly [key: string]: GpuPassTimingJson } \| undefined` |

### GpuPassTimingErrorCode

- **Kind**: `type`
- **Signature**: `type GpuPassTimingErrorCode = | 'gpu-timing-not-enabled' | 'timestamp-query-unsupported' | 'timestamp-period-unavailable' | 'query-budget-exceeded' | 'timing-in-flight-exhausted' | 'timing-retention-…`

### GpuPassTimingFrame

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingFrame { schemaVersion; frameId; deviceGeneration; graphGeneration; backendKind; timestampPeriodNanoseconds; passCapacity; executedPassCount, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof GPU_PASS_TIMING_SCHEMA_VERSION` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `graphGeneration` | yes | `number` |
| `backendKind` | yes | `RhiCaps['backendKind']` |
| `timestampPeriodNanoseconds` | yes | `number` |
| `passCapacity` | yes | `number` |
| `executedPassCount` | yes | `number` |
| `measuredPassCount` | yes | `number` |
| `droppedPassCount` | yes | `number` |
| `passes` | yes | `readonly GpuPassTimingEntry[]` |
| `measuredPassNanoseconds` | yes | `number` |

### GpuPassTimingMeasuredEntry

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingMeasuredEntry { status; measurementSource; beginningTick; endTick; durationNanoseconds; timerResolution? }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'measured'` |
| `measurementSource` | yes | `GpuPassTimingMeasurementSource` |
| `beginningTick` | yes | `string` |
| `endTick` | yes | `string` |
| `durationNanoseconds` | yes | `number` |
| `timerResolution` | no | `'equal-ticks' \| undefined` |

### GpuPassTimingMeasurementSource

- **Kind**: `type`
- **Signature**: `type GpuPassTimingMeasurementSource = 'pass-boundary' | 'copy-boundary-envelope'`

### GpuPassTimingObservation

- **Kind**: `type`
- **Signature**: `type GpuPassTimingObservation = | { readonly status: 'complete'; readonly frame: GpuPassTimingFrame } | { readonly status: 'partial'; readonly frame: GpuPassTimingFrame; readonly reason: GpuPassTimin…`
- **Summary**: Receipt-bound GPU pass facts.

### GpuPassTimingOptions

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingOptions { maxPassesPerFrame?; maxFramesInFlight?; retentionFrames? }`

| Member | Required | Type |
|---|---|---|
| `maxPassesPerFrame` | no | `number \| undefined` |
| `maxFramesInFlight` | no | `number \| undefined` |
| `retentionFrames` | no | `number \| undefined` |

### GpuPassTimingPassIdentity

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingPassIdentity { viewId?; passName; passKind; executionIndex }`

| Member | Required | Type |
|---|---|---|
| `viewId` | no | `number \| undefined` |
| `passName` | yes | `string` |
| `passKind` | yes | `'raster' \| 'compute' \| 'copy'` |
| `executionIndex` | yes | `number` |

### GpuPassTimingRef

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingRef { frameId; deviceGeneration; graphGeneration }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `graphGeneration` | yes | `number` |

### GpuPassTimingUnmeasuredEntry

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingUnmeasuredEntry { status; reason }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'unmeasured'` |
| `reason` | yes | `GpuPassTimingError` |

### hasVolumetricFogCapability

- **Kind**: `function`
- **Signature**: `(caps: Pick<RhiCaps, "compute" | "storageTexture">, shaders: unknown) => boolean`
- **Summary**: The single capability predicate for the authored volumetric-fog producer.

### IblKernelCache

- **Kind**: `interface`
- **Signature**: `interface IblKernelCache { generation; pipelineIdentity; samplerIdentity; brdfLutIdentity }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `pipelineIdentity` | yes | `object` |
| `samplerIdentity` | yes | `object` |
| `brdfLutIdentity` | yes | `object` |

### inspectCloudLayer

- **Kind**: `function`
- **Signature**: `(input: CloudLayerInspectionInput) => CloudLayerInspection`
- **Summary**: Capability and lifecycle facts are inspectable even when the lane is unavailable.

### inspectLodOcclusion

- **Kind**: `function`
- **Signature**: `(input: LodOcclusionInspectionInput) => LodOcclusionInspection`

### inspectPointShadow

- **Kind**: `function`
- **Signature**: `(snapshots: readonly PointShadowSnapshot[], shadowAtlasCapacity: number) => PointShadowInspection`
- **Summary**: Project point-shadow snapshots to the public, JSON-safe inspection shape.

### inspectReflectionFallback

- **Kind**: `function`
- **Signature**: `(receipt: ReflectionFallbackReceipt, failure?: ReflectionFallbackFailureInput) => ReflectionFallbackInspection`
- **Summary**: Projects producer state and the latest closed failure into detached facts.

### inspectVolumetricFog

- **Kind**: `function`
- **Signature**: `(input: VolumetricFogInspectionInput) => VolumetricFogInspection`

### inspectWaterRenderCapabilities

- **Kind**: `function`
- **Signature**: `(inspection: RenderInspection) => { version: 2; deviceGeneration: number; frameId: number; ready: boolean; noWaterSceneCopy: boolean; singleLayerOptics: boolean; waterSurfaceVisibility: boolean; wate…`
- **Summary**: Actual submitted graph composition, independent of RHI hardware facts.

### installRenderAblationDevtools

- **Kind**: `function`
- **Signature**: `() => RenderAblationDevtools`
- **Summary**: Expose `globalThis.__forgeaxRenderAblation` for devtools toggling.

### InstanceBackendKind

- **Kind**: `type`
- **Signature**: `type InstanceBackendKind = 'webgpu' | 'wgpu-native' | 'wgpu-webgl2' | 'null' | 'unknown'`

### InstanceCollectionFailureCode

- **Kind**: `type`
- **Signature**: `type InstanceCollectionFailureCode = RhiErrorCode | 'queue-write-buffer-failed'`

### InstanceCollectionFailureFacts

- **Kind**: `interface`
- **Signature**: `interface InstanceCollectionFailureFacts { requestedBytes; supportedBytes; backend; owner; cause; recovery }`

| Member | Required | Type |
|---|---|---|
| `requestedBytes` | yes | `number` |
| `supportedBytes` | yes | `number \| undefined` |
| `backend` | yes | `InstanceBackendKind` |
| `owner` | yes | `'renderer.instances'` |
| `cause` | yes | `string` |
| `recovery` | yes | `string` |

### InstanceCollectionId

- **Kind**: `type`
- **Signature**: `type InstanceCollectionId = number & { readonly __forgeaxInstanceCollectionId: unique symbol; }`
- **Summary**: Renderer projection identity; never stored in a World or SceneAsset.

### InstanceCollectionInfo

- **Kind**: `interface`
- **Signature**: `interface InstanceCollectionInfo { collectionId; count; revision }`

| Member | Required | Type |
|---|---|---|
| `collectionId` | yes | `InstanceCollectionId` |
| `count` | yes | `number` |
| `revision` | yes | `number` |

### InstanceCollectionInspection

- **Kind**: `interface`
- **Signature**: `interface InstanceCollectionInspection { residentGeneration; lane; uploadRanges; uploadedBytes; requestedBytes; supportedBytes; backend; owner, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `residentGeneration` | yes | `number \| undefined` |
| `lane` | yes | `InstanceSubmissionLane` |
| `uploadRanges` | yes | `readonly InstanceDirtyRange[]` |
| `uploadedBytes` | yes | `number` |
| `requestedBytes` | yes | `number` |
| `supportedBytes` | yes | `number \| undefined` |
| `backend` | yes | `InstanceBackendKind` |
| `owner` | yes | `'renderer.instances'` |
| `error` | yes | `\| { readonly code: InstanceCollectionFailureCode; readonly expected: string; readonly hint: string;…` |

### InstanceDirtyRange

- **Kind**: `interface`
- **Signature**: `interface InstanceDirtyRange { start; end }`

| Member | Required | Type |
|---|---|---|
| `start` | yes | `number` |
| `end` | yes | `number` |

### Instances

- **Kind**: `component`
- **Signature**: `Component<"Instances", { readonly transforms: "array<f32>"; }>`
- **Summary**: World-owned local transforms for one explicit instanced renderable.

### InstancesData

- **Kind**: `type`
- **Signature**: `type InstancesData = { readonly transforms: Float32Array }`

### InstanceSubmissionLane

- **Kind**: `type`
- **Signature**: `type InstanceSubmissionLane = | 'unresident' | 'direct-storage' | 'chunked-storage' | 'direct-uniform' | 'chunked-uniform' | 'gpu-scene' | 'unavailable'`

### InstanceTransformsError

- **Kind**: `class`
- **Signature**: `class InstanceTransformsError`

### InstanceTransformsStrideMismatchError

- **Kind**: `class`
- **Signature**: `class InstanceTransformsStrideMismatchError`

### IntegratedVolumeResource

- **Kind**: `interface`
- **Signature**: `interface IntegratedVolumeResource { identity; format; stage }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `'volume-integrated'` |
| `format` | yes | `'rgba16float'` |
| `stage` | yes | `'resolved'` |

### integrateSingleLayerMedium

- **Kind**: `function`
- **Signature**: `(input: { readonly coefficients: SingleLayerMediumCoefficients; readonly distanceMeters: number; readonly cosTheta: number; readonly phaseCosTheta?: number; readonly maxDistanceMeters?: number; }) =>…`
- **Summary**: Evaluate the stable analytic portion of the Engine's single-layer model.

### IRRADIANCE_VOLUME_KIND

- **Kind**: `const`
- **Signature**: `"irradiance-volume"`
- **Summary**: Pack asset kind of a baked irradiance volume.

### IrradianceVolume

- **Kind**: `interface`
- **Signature**: `interface IrradianceVolume { probeCount; irradiance; moments; meta; digest }`
- **Summary**: Decoded volume in the irradiance-field probe vocabulary (D = E / pi).

| Member | Required | Type |
|---|---|---|
| `probeCount` | yes | `number` |
| `irradiance` | yes | `Float32Array` |
| `moments` | yes | `Float32Array` |
| `meta` | yes | `Uint32Array` |
| `digest` | yes | `string` |

### irradianceVolumeContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<IrradianceVolume, "irradiance-volume">`

### IrradianceVolumeError

- **Kind**: `interface`
- **Signature**: `interface IrradianceVolumeError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `IrradianceVolumeErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly reason: string }` |

### IrradianceVolumeErrorCode

- **Kind**: `type`
- **Signature**: `type IrradianceVolumeErrorCode = | 'irradiance-volume-invalid-lattice' | 'irradiance-volume-invalid-rays' | 'irradiance-volume-corrupt'`

### irradianceVolumeKind

- **Kind**: `const`
- **Signature**: `AssetKind<IrradianceVolume, "irradiance-volume">`
- **Summary**: Typed owner contribution; runtime assembly installs it with the other render decoders.

### isExternalTextureSource

- **Kind**: `function`
- **Signature**: `(source: unknown) => source is ExternalTextureSource`

### isMotionBlurIntervalValid

- **Kind**: `function`
- **Signature**: `(frameDeltaSeconds: number) => boolean`
- **Summary**: Reject a frame interval that cannot represent a stable temporal pair.

### isOutputColorSpace

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is OutputColorSpace`

### isRenderFeatureTextureReference

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is RenderFeatureTextureReference`

### isRenderFeatureTextureSource

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is RenderFeatureTextureSource`

### isViewportOutputMode

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ViewportOutputMode`

### Layer

- **Kind**: `component`
- **Signature**: `Component<"Layer", { readonly value: "i32"; }>`
- **Summary**: Render-order layer index.

### LENS_FLARE_GHOST_COUNT

- **Kind**: `const`
- **Signature**: `8`

### LensEffects

- **Kind**: `component`
- **Signature**: `Component<"LensEffects", { readonly vignetteIntensity: "f32"; readonly vignetteRadius: "f32"; readonly vignetteSoftness: "f32"; readonly vignetteColor: "array<f32, 3>"; readonly chromaticAberration: …`
- **Summary**: Independent camera effects: a linear-HDR fringe before Bloom/tone, then vignette and grain at output resolution.

### LensEffectsData

- **Kind**: `type`
- **Signature**: `type LensEffectsData = ShapeOf<SchemaOf<typeof LensEffects>>`

### LensEffectsInvalidParameterError

- **Kind**: `class`
- **Signature**: `class LensEffectsInvalidParameterError`

### LensEffectsSnapshot

- **Kind**: `type`
- **Signature**: `type LensEffectsSnapshot = Omit<LensEffectsData, 'vignetteColor'> & { readonly vignetteColor: readonly number[]; }`

### LensFlare

- **Kind**: `component`
- **Signature**: `Component<"LensFlare", { readonly intensity: "f32"; readonly threshold: "f32"; readonly bokehSize: "f32"; readonly tint: "array<f32, 3>"; readonly ghostTints: "array<f32, 24>"; readonly ghostScales: …`
- **Summary**: Image-based camera lens flare.

### LensFlareData

- **Kind**: `type`
- **Signature**: `type LensFlareData = ShapeOf<SchemaOf<typeof LensFlare>>`

### LensFlareInvalidParameterError

- **Kind**: `class`
- **Signature**: `class LensFlareInvalidParameterError`

### LensFlareSnapshot

- **Kind**: `interface`
- **Signature**: `interface LensFlareSnapshot { intensity; threshold; bokehSize; tint; ghostTints; ghostScales }`

| Member | Required | Type |
|---|---|---|
| `intensity` | yes | `number` |
| `threshold` | yes | `number` |
| `bokehSize` | yes | `number` |
| `tint` | yes | `readonly number[]` |
| `ghostTints` | yes | `readonly number[]` |
| `ghostScales` | yes | `readonly number[]` |

### LIGHT_SHAFTS_BOUNDS

- **Kind**: `const`
- **Signature**: `{ readonly intensity: readonly [0, 64]; readonly threshold: readonly [0, 65504]; readonly maxBrightness: readonly [0, 65504]; readonly falloffRadius: readonly [0.05, 4]; readonly occlusionDepthRange:…`
- **Summary**: Closed parameter bounds; validation and documentation read this one table.

### LIGHTING_CHANNELS_DEFAULT

- **Kind**: `const`
- **Signature**: `4294967295`
- **Summary**: All 32 independent surface direct-light channels; zero matches no lights.

### LightInspection

- **Kind**: `type`
- **Signature**: `type LightInspection = Readonly<LightInspectionInput>`

### LightProbe

- **Kind**: `component`
- **Signature**: `Component<"LightProbe", { readonly irradiance: "array<f32, 27>"; readonly radius: "f32"; }>`
- **Summary**: Local diffuse irradiance probe.

### LightShafts

- **Kind**: `component`
- **Signature**: `Component<"LightShafts", { readonly intensity: "f32"; readonly threshold: "f32"; readonly maxBrightness: "f32"; readonly falloffRadius: "f32"; readonly occlusionDepthRange: "f32"; readonly samples: "…`
- **Summary**: Screen-space sun light shafts (god rays) for the camera that carries it.

### LightShaftsData

- **Kind**: `type`
- **Signature**: `type LightShaftsData = ShapeOf<SchemaOf<typeof LightShafts>>`

### LightShaftsInvalidParameterError

- **Kind**: `class`
- **Signature**: `class LightShaftsInvalidParameterError`

### LightShaftsSnapshot

- **Kind**: `interface`
- **Signature**: `interface LightShaftsSnapshot { intensity; threshold; maxBrightness; falloffRadius; occlusionDepthRange; samples; tint }`

| Member | Required | Type |
|---|---|---|
| `intensity` | yes | `number` |
| `threshold` | yes | `number` |
| `maxBrightness` | yes | `number` |
| `falloffRadius` | yes | `number` |
| `occlusionDepthRange` | yes | `number` |
| `samples` | yes | `number` |
| `tint` | yes | `readonly [number, number, number]` |

### LightValidationError

- **Kind**: `type`
- **Signature**: `type LightValidationError = SpawnLightInvalidBoundsError | ShadowInvalidConfigError`

### LightValidationResult

- **Kind**: `type`
- **Signature**: `type LightValidationResult = Result<void, LightValidationError>`

### LineCap

- **Kind**: `type`
- **Signature**: `type LineCap = keyof typeof LineCapValue`
- **Summary**: Shape of open path ends; round also rounds interior strip joins.

### lineCapFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => LineCap | undefined`
- **Summary**: Decode the Lines cap column without treating an unknown value as valid.

### LineCapValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly butt: 0; readonly round: 1; }>`
- **Summary**: Numeric labels stored by the public Lines cap enum field.

### Lines

- **Kind**: `component`
- **Signature**: `Component<"Lines", { readonly width: "f32"; readonly widthUnits: "enum"; readonly cap: "enum"; readonly dashSize: "f32"; readonly gapSize: "f32"; readonly dashOffset: "f32"; }>`
- **Summary**: Line width, cap and local-space dash pattern for lists and strips.

### LinesStyleInput

- **Kind**: `interface`
- **Signature**: `interface LinesStyleInput { width?; widthUnits?; cap?; dashSize?; gapSize?; dashOffset? }`

| Member | Required | Type |
|---|---|---|
| `width` | no | `number` |
| `widthUnits` | no | `number` |
| `cap` | no | `number` |
| `dashSize` | no | `number` |
| `gapSize` | no | `number` |
| `dashOffset` | no | `number` |

### LineWidthUnits

- **Kind**: `type`
- **Signature**: `type LineWidthUnits = keyof typeof LineWidthUnitsValue`
- **Summary**: Units of the Lines width: physical output pixels or world-space distance.

### lineWidthUnitsFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => LineWidthUnits | undefined`
- **Summary**: Decode the Lines widthUnits column without treating an unknown value as valid.

### LineWidthUnitsValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`
- **Summary**: Numeric labels stored by the public Lines widthUnits enum field.

### LOD_OCCLUSION_INSPECTION_MAX_BYTES

- **Kind**: `const`
- **Signature**: `number`

### LOD_OCCLUSION_INSPECTION_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax::lod-occlusion-inspection::v4"`
- **Summary**: Detached, bounded LOD/occlusion facts for renderer inspection consumers.

### LodOcclusionAttribution

- **Kind**: `type`
- **Signature**: `type LodOcclusionAttribution = | { readonly status: 'unavailable'; readonly reason: 'projection-only' } | { readonly status: 'same-submit'; readonly submit: LodOcclusionInspectionSubmit }`
- **Summary**: GPU counters are authoritative only for the same submit as this inspection.

### LodOcclusionGpuSelection

- **Kind**: `interface`
- **Signature**: `interface LodOcclusionGpuSelection { candidateCount; visible; frustumCulled; texelCulled; cameraCulled; overflow; geometryWork; rootGeometryWork, … (+1) }`
- **Summary**: Whole GPU selector, independent of the inspection's optional LOD subset.

| Member | Required | Type |
|---|---|---|
| `candidateCount` | yes | `number` |
| `visible` | yes | `number` |
| `frustumCulled` | yes | `number` |
| `texelCulled` | yes | `number` |
| `cameraCulled` | yes | `number` |
| `overflow` | yes | `boolean` |
| `geometryWork` | yes | `number` |
| `rootGeometryWork` | yes | `number` |
| `occlusion` | no | `{ readonly culled: number; readonly late: number }` |

### LodOcclusionInspection

- **Kind**: `interface`
- **Signature**: `interface LodOcclusionInspection { schema; submit; attribution; gpu? }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof LOD_OCCLUSION_INSPECTION_SCHEMA` |
| `submit` | yes | `LodOcclusionInspectionSubmit` |
| `attribution` | yes | `LodOcclusionAttribution` |
| `gpu` | no | `LodOcclusionGpuSelection` |

### LodOcclusionInspectionInput

- **Kind**: `type`
- **Signature**: `type LodOcclusionInspectionInput = Omit< LodOcclusionInspection, 'schema' | 'submit' | 'attribution' > & { readonly submit?: LodOcclusionInspectionSubmit; readonly attribution?: LodOcclusionAttributi…`

### LodOcclusionInspectionRow

- **Kind**: `interface`
- **Signature**: `interface LodOcclusionInspectionRow { root; view; slot; generation; count; lodHistogram; samples }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `{ readonly guid: string; readonly sourceKey: string }` |
| `view` | yes | `{ readonly attachmentId: string; readonly cameraEntity: number; readonly viewRole: 'main' \| 'shadow…` |
| `slot` | yes | `{ readonly primitiveSlot: number; readonly slotGeneration: number }` |
| `generation` | yes | `number` |
| `count` | yes | `{ readonly candidates: number; readonly visible: number; readonly occluded: number; }` |
| `lodHistogram` | yes | `readonly { readonly level: number; readonly count: number }[]` |
| `samples` | yes | `readonly LodOcclusionInspectionSample[]` |

### LodOcclusionInspectionSample

- **Kind**: `interface`
- **Signature**: `interface LodOcclusionInspectionSample { primitiveSlot; level; visible }`

| Member | Required | Type |
|---|---|---|
| `primitiveSlot` | yes | `number` |
| `level` | yes | `number` |
| `visible` | yes | `boolean` |

### LodOcclusionInspectionSubmit

- **Kind**: `interface`
- **Signature**: `interface LodOcclusionInspectionSubmit { frameId; build; deviceGeneration }`

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `build` | yes | `string` |
| `deviceGeneration` | yes | `number` |

### LodOcclusionReceiptCompleteViewObservation

- **Kind**: `type`
- **Signature**: `type LodOcclusionReceiptCompleteViewObservation = Omit< LodOcclusionReceiptViewObservation, 'state' | 'lodOcclusion' > & { readonly state: 'rendered'; readonly lodOcclusion: LodOcclusionInspection; }`

### LodOcclusionReceiptObservation

- **Kind**: `type`
- **Signature**: `type LodOcclusionReceiptObservation = | { readonly status: 'complete'; readonly views: readonly LodOcclusionReceiptCompleteViewObservation[]; } | { readonly status: 'unavailable'; readonly reason: Lo…`
- **Summary**: Detached, bounded LOD facts for every display view in one completed receipt.

### LodOcclusionReceiptUnavailableReason

- **Kind**: `type`
- **Signature**: `type LodOcclusionReceiptUnavailableReason = | 'not-captured' | 'superseded' | 'empty-display-roster' | 'held-view' | 'attachment-unavailable' | 'lease-detached' | 'view-retired' | 'camera-generation-…`

### LodOcclusionReceiptViewObservation

- **Kind**: `interface`
- **Signature**: `interface LodOcclusionReceiptViewObservation { viewKey; entityKey; eye?; attachmentId; viewGeneration; graphGeneration; state; lodOcclusion? }`
- **Summary**: One display Camera's identity and existing selector facts for a FrameReceipt.

| Member | Required | Type |
|---|---|---|
| `viewKey` | yes | `string` |
| `entityKey` | yes | `number` |
| `eye` | no | `StereoEye` |
| `attachmentId` | yes | `string` |
| `viewGeneration` | yes | `number` |
| `graphGeneration` | yes | `number` |
| `state` | yes | `LodOcclusionReceiptViewState` |
| `lodOcclusion` | no | `LodOcclusionInspection` |

### LodOcclusionReceiptViewState

- **Kind**: `type`
- **Signature**: `type LodOcclusionReceiptViewState = 'rendered' | 'held'`

### mapDisplayToScene

- **Kind**: `function`
- **Signature**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, displayX: number, displayY: number) => boolean`
- **Summary**: Map an output display pixel to the unwarped scene pixel.

### mapDisplayUvToSceneUv

- **Kind**: `function`
- **Signature**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, ux: number, uy: number) => boolean`
- **Summary**: Shared display UV -> source UV equation used by the GPU and CPU paths.

### mapSceneToDisplay

- **Kind**: `function`
- **Signature**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, sceneX: number, sceneY: number) => boolean`
- **Summary**: Map an unwarped scene pixel to its visible output display pixel.

### mapSceneUvToDisplayUv

- **Kind**: `function`
- **Signature**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, ux: number, uy: number) => boolean`
- **Summary**: Analytic source UV -> display UV inverse of the shared barrel model.

### MaterialAuthoringContractError

- **Kind**: `class`
- **Signature**: `class MaterialAuthoringContractError`
- **Summary**: Structured authoring failure for a built-in Standard or Unlit material parameter.

### MaterialColorInput3

- **Kind**: `type`
- **Signature**: `type MaterialColorInput3 = MaterialColorTuple3 | string | number`

### MaterialColorInput4

- **Kind**: `type`
- **Signature**: `type MaterialColorInput4 = MaterialColorTuple4 | string | number`

### MaterialColorTuple3

- **Kind**: `type`
- **Signature**: `type MaterialColorTuple3 = readonly [number, number, number]`

### MaterialColorTuple4

- **Kind**: `type`
- **Signature**: `type MaterialColorTuple4 = readonly [number, number, number, number]`

### materialContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<MaterialAsset, "material">`

### MaterialDrawObservation

- **Kind**: `interface`
- **Signature**: `interface MaterialDrawObservation { worldIdentity; entityKey; submeshIndex; materialHandle; sourceRevision?; publication; program; pipeline }`
- **Summary**: Actual direct material raster draw; source identity comes from accepted extraction.

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `string` |
| `entityKey` | yes | `number` |
| `submeshIndex` | yes | `number` |
| `materialHandle` | yes | `number` |
| `sourceRevision` | no | `number` |
| `publication` | yes | `Pick< MaterialRenderProjection, 'materialGuid' \| 'publicationGeneration' \| 'specializationKey' \| 'a…` |
| `program` | yes | `{ readonly pass: string; readonly context: MaterialCookProgramContext; readonly address: 'direct'; …` |
| `pipeline` | yes | `RecordedPipelineReference` |

### MaterialResource

- **Kind**: `class`
- **Signature**: `class MaterialResource { from(), ownsValues(), withParameters(), adopt(), adoptProgramSnapshot(), replace(), programsFor(), programObservation() }`
- **Summary**: One renderer's accepted shared material.

### Materials

- **Kind**: `const`
- **Signature**: `{ readonly decal: (options: DecalOptions) => MaterialRootAsset; readonly volume: { readonly cloud: ({ model, parameters }: CloudOptions) => { readonly kind: "cloud-material"; readonly execution: "coo…`

### materialSampledTextureBudget

- **Kind**: `function`
- **Signature**: `(world: World, _assets: AssetRegistry, materialHandle: number, limit?: number) => MaterialSampledTextureBudget | undefined`
- **Summary**: Evaluate a material's Standard sampled-texture budget through the same authored contract and admission the renderer applies when recording.

### MaterialSampledTextureBudget

- **Kind**: `interface`
- **Signature**: `interface MaterialSampledTextureBudget { limit; required; transmission; conflicts; parallax }`
- **Summary**: How one Standard material fits a per-stage sampled-texture limit.

| Member | Required | Type |
|---|---|---|
| `limit` | yes | `number` |
| `required` | yes | `number` |
| `transmission` | yes | `'none' \| 'dedicated' \| 'shared' \| 'exceeded'` |
| `conflicts` | yes | `readonly string[]` |
| `parallax` | yes | `'none' \| 'parallax' \| 'normal-mapping'` |

### MaterialSampledTextureBudgetExceededDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialSampledTextureBudgetExceededDetail { materialHandle; limit; required; conflicts }`

| Member | Required | Type |
|---|---|---|
| `materialHandle` | yes | `number` |
| `limit` | yes | `number` |
| `required` | yes | `number` |
| `conflicts` | yes | `readonly string[]` |

### MaterialSampledTextureBudgetExceededError

- **Kind**: `class`
- **Signature**: `class MaterialSampledTextureBudgetExceededError`

### MaterialTextureSourceInspection

- **Kind**: `interface`
- **Signature**: `interface MaterialTextureSourceInspection { sourceFieldsVisited; producerRoutes }`
- **Summary**: Detached material texture-source probe accounting for the last extract.

| Member | Required | Type |
|---|---|---|
| `sourceFieldsVisited` | yes | `number` |
| `producerRoutes` | yes | `Readonly<Record<string, number>>` |

### MaterialTransmissionContractError

- **Kind**: `class`
- **Signature**: `class MaterialTransmissionContractError`
- **Summary**: Structured authoring failure for the Standard transmission contract.

### MAX_CLIPPING_PLANES

- **Kind**: `const`
- **Signature**: `6`

### MAX_VOLUMETRIC_FOG_OWNERS

- **Kind**: `const`
- **Signature**: `number`

### MediumVector3

- **Kind**: `type`
- **Signature**: `type MediumVector3 = readonly [number, number, number]`

### MeshDrawParameters

- **Kind**: `component`
- **Signature**: `Component<"MeshDrawParameters", { readonly x: "f32"; readonly y: "f32"; readonly z: "f32"; readonly w: "f32"; readonly extraX: "f32"; readonly extraY: "f32"; readonly extraZ: "f32"; readonly extraW: …`
- **Summary**: Two float vectors read by custom direct mesh shaders through meshes[0].

### MeshFilter

- **Kind**: `component`
- **Signature**: `Component<"MeshFilter", { readonly assetHandle: "asset<mesh>"; }>`
- **Summary**: Geometry reference created or loaded by the World asset owner.

### MeshMaterialBindingObservation

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialBindingObservation { waterFoamInputs?; worldId; worldIdentity?; entityKey; bindings; diagnostics; residency }`
- **Summary**: Public read-only observation of the bindings used by the last frame.

| Member | Required | Type |
|---|---|---|
| `waterFoamInputs` | no | `readonly ( \| WaterFoamDrawInspection \| undefined )[]` |
| `worldId` | yes | `number` |
| `worldIdentity` | no | `string` |
| `entityKey` | yes | `number` |
| `bindings` | yes | `readonly ResolvedMeshMaterialBinding[]` |
| `diagnostics` | yes | `readonly MeshMaterialBindingDiagnostic[]` |
| `residency` | yes | `readonly MeshMaterialBindingResidency[]` |

### MeshMaterialBindingPreparationFailure

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialBindingPreparationFailure { code; expected; hint; detail? }`
- **Summary**: Structured producer failure retained by the renderer's bounded projection.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `Readonly<Record<string, unknown>>` |

### MeshMaterialBindingReadiness

- **Kind**: `type`
- **Signature**: `type MeshMaterialBindingReadiness = 'ready' | 'pending' | 'failed' | 'last-known-good'`
- **Summary**: Lifecycle values projected from an already prepared resident binding.

### MeshMaterialBindingResidency

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialBindingResidency { readiness; samplers; textures; preparationFailure? }`
- **Summary**: One material-slot's bounded resident projection.

| Member | Required | Type |
|---|---|---|
| `readiness` | yes | `MeshMaterialBindingReadiness` |
| `samplers` | yes | `readonly MeshMaterialBindingSamplerObservation[]` |
| `textures` | yes | `readonly MeshMaterialBindingTextureObservation[]` |
| `preparationFailure` | no | `MeshMaterialBindingPreparationFailure` |

### MeshMaterialBindingSamplerObservation

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialBindingSamplerObservation { handle; resident }`

| Member | Required | Type |
|---|---|---|
| `handle` | yes | `number` |
| `resident` | yes | `boolean` |

### MeshMaterialBindingSummary

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialBindingSummary { total; ready; pending; failed; lastKnownGood; textureCount; samplerCount }`

| Member | Required | Type |
|---|---|---|
| `total` | yes | `number` |
| `ready` | yes | `number` |
| `pending` | yes | `number` |
| `failed` | yes | `number` |
| `lastKnownGood` | yes | `number` |
| `textureCount` | yes | `number` |
| `samplerCount` | yes | `number` |

### MeshMaterialBindingTextureObservation

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialBindingTextureObservation { handle; mipLevelCount }`

| Member | Required | Type |
|---|---|---|
| `handle` | yes | `number` |
| `mipLevelCount` | yes | `number` |

### MeshRenderer

- **Kind**: `component`
- **Signature**: `Component<"MeshRenderer", { readonly renderLayers: "f64"; readonly frustumCulled: "bool"; readonly lightingChannels: "f64"; readonly materials: "array<asset<material>>"; readonly preparePipelines: "b…`
- **Summary**: Material references indexed by Mesh material slots.

### MeshResidencyError

- **Kind**: `class`
- **Signature**: `class MeshResidencyError`

### MeshResidencyErrorCode

- **Kind**: `type`
- **Signature**: `type MeshResidencyErrorCode = | 'mesh-residency-world-not-attached' | 'mesh-residency-invalid-handle' | 'mesh-residency-budget-exceeded' | 'mesh-residency-gpu-failed' | 'mesh-residency-gpu-not-ready'`

### MeshResidencyPhaseObserver

- **Kind**: `type`
- **Signature**: `type MeshResidencyPhaseObserver = (phase: string, startMs: number, endMs: number) => void`
- **Summary**: Optional phase timestamps for source-level performance attribution.

### migrateSavedAmbientOcclusion

- **Kind**: `function`
- **Signature**: `(value: unknown, oldRoute?: boolean) => unknown`
- **Summary**: Saved estimator-specific numbers cannot be read with the new UE meanings.

### MotionBlur

- **Kind**: `component`
- **Signature**: `Component<"MotionBlur", { readonly shutterAngle: "f32"; readonly maxRadiusPixels: "f32"; readonly sampleCount: "f32"; readonly targetFps: "f32"; }>`
- **Summary**: Active-camera motion blur authoring data; presence enables the feature.

### MotionBlurExecutionPass

- **Kind**: `interface`
- **Signature**: `interface MotionBlurExecutionPass { name; kind; entryPoint; workgroups }`
- **Summary**: Submission receipt for the admitted compute lane.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `'motion-blur-tile-summary' \| 'motion-blur'` |
| `kind` | yes | `'compute'` |
| `entryPoint` | yes | `'tile_summary' \| 'reconstruct'` |
| `workgroups` | yes | `readonly [number, number, number]` |

### MotionBlurExecutionReceipt

- **Kind**: `interface`
- **Signature**: `interface MotionBlurExecutionReceipt { program; outputFormat; passes }`

| Member | Required | Type |
|---|---|---|
| `program` | yes | `'motion-blur-compute'` |
| `outputFormat` | yes | `'rgba16float'` |
| `passes` | yes | `readonly [MotionBlurExecutionPass, MotionBlurExecutionPass]` |

### motionBlurExposureScale

- **Kind**: `function`
- **Signature**: `(frameDeltaSeconds: number, targetFps: number) => number`
- **Summary**: Convert current-to-previous frame displacement into the authored target-rate exposure.

### MotionBlurInspection

- **Kind**: `interface`
- **Signature**: `interface MotionBlurInspection { enabled; status; lane; shutterAngle; maxRadiusPixels; sampleCount; targetFps; effectiveSampleCount, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `status` | yes | `MotionBlurInspectionStatus` |
| `lane` | yes | `MotionBlurInspectionLane` |
| `shutterAngle` | yes | `number` |
| `maxRadiusPixels` | yes | `number` |
| `sampleCount` | yes | `number` |
| `targetFps` | yes | `number` |
| `effectiveSampleCount` | yes | `0 \| 4 \| 8 \| 16` |
| `temporalDemand` | yes | `'none' \| 'scene-data-temporal-v1'` |
| `passName` | yes | `'motion-blur'` |
| `historyWrites` | yes | `0` |
| `passCount` | yes | `0 \| 1 \| 2` |
| `tapBudget` | yes | `0 \| 4 \| 8 \| 16` |
| `execution` | no | `MotionBlurExecutionReceipt` |
| `resetReason` | no | `TemporalResetReason` |
| `lastFailure` | no | `'invalid-params' \| 'scene-data-unavailable' \| 'submit-failure'` |

### MotionBlurInspectionLane

- **Kind**: `type`
- **Signature**: `type MotionBlurInspectionLane = 'compute' | 'raster-limited'`

### MotionBlurInspectionStatus

- **Kind**: `type`
- **Signature**: `type MotionBlurInspectionStatus = 'off' | 'active' | 'reset' | 'limited' | 'invalid'`
- **Summary**: Detached, bounded Motion Blur facts; no graph, device, target, or history handle.

### MotionBlurInvalidParamsDetail

- **Kind**: `interface`
- **Signature**: `interface MotionBlurInvalidParamsDetail { field; value; min; max; integer? }`

| Member | Required | Type |
|---|---|---|
| `field` | yes | `keyof MotionBlurParams` |
| `value` | yes | `unknown` |
| `min` | yes | `number` |
| `max` | yes | `number` |
| `integer` | no | `boolean` |

### MotionBlurParams

- **Kind**: `interface`
- **Signature**: `interface MotionBlurParams { shutterAngle; maxRadiusPixels; sampleCount; targetFps }`

| Member | Required | Type |
|---|---|---|
| `shutterAngle` | yes | `number` |
| `maxRadiusPixels` | yes | `number` |
| `sampleCount` | yes | `number` |
| `targetFps` | yes | `number` |

### motionBlurSampleDelta

- **Kind**: `function`
- **Signature**: `(sampleTimeSeconds: number | undefined, previousSampleTimeSeconds: number | undefined, fallbackDeltaSeconds: number) => number`
- **Summary**: Derive a render interval from the host sample clock before ECS time policy clamps it.

### MotionBlurSampleTier

- **Kind**: `type`
- **Signature**: `type MotionBlurSampleTier = 0 | 4 | 8 | 16`
- **Summary**: The only quality tiers the shader is allowed to execute.

### motionBlurTemporalDemand

- **Kind**: `function`
- **Signature**: `(params: MotionBlurParams | undefined) => boolean`

### MotionBlurValidationError

- **Kind**: `class`
- **Signature**: `class MotionBlurValidationError`

### normalizeClippingPlanes

- **Kind**: `function`
- **Signature**: `(planes: readonly ClippingPlane[]) => readonly ClippingPlane[]`
- **Summary**: Detach and normalize coefficients together, preserving the signed half-space.

### OIT_ACCUMULATE_PASS

- **Kind**: `const`
- **Signature**: `"oit-accumulate"`
- **Summary**: Pass names owned by the weighted blended OIT lane.

### OIT_COMPOSITE_PASS

- **Kind**: `const`
- **Signature**: `"oit-composite"`

### OIT_INELIGIBLE_REASONS

- **Kind**: `const`
- **Signature**: `readonly OitIneligibleReason[]`

### OitDrawEligibility

- **Kind**: `type`
- **Signature**: `type OitDrawEligibility = | { readonly eligible: true; readonly premultiplied: boolean } | { readonly eligible: false; readonly reason: OitIneligibleReason }`

### OitIneligibleReason

- **Kind**: `type`
- **Signature**: `type OitIneligibleReason = | 'blend-not-eligible' | 'depth-write-enabled' | 'program-without-oit-output'`
- **Summary**: Why a transparent draw under a `weighted-blended` view stays in the sorted `transparent` pass.

### orthographic

- **Kind**: `function`
- **Signature**: `(opts: CameraOrthographicOpts) => CameraPod`

### Outline

- **Kind**: `component`
- **Signature**: `Component<"Outline", { readonly entities: "array<entity>"; readonly visibleColor: "array<f32, 3>"; readonly hiddenColor: "array<f32, 3>"; readonly width: "f32"; readonly occlusion: "u32"; readonly di…`
- **Summary**: Camera-local selection.

### OutlineData

- **Kind**: `type`
- **Signature**: `type OutlineData = ShapeOf<SchemaOf<typeof Outline>>`

### OutlineDistanceStyle

- **Kind**: `type`
- **Signature**: `type OutlineDistanceStyle = Readonly< Record<(typeof DISTANCE_STYLE_KEYS)[number], number> > & { readonly accentColor: readonly number[]; }`

### OutlineInvalidParameterError

- **Kind**: `class`
- **Signature**: `class OutlineInvalidParameterError`

### OutlineOcclusionValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly visible: 0; readonly hidden: 1; readonly all: 2; }>`

### OutlineSnapshot

- **Kind**: `interface`
- **Signature**: `interface OutlineSnapshot { distanceStyle?; distanceField?; focusedEntities?; accentEntities?; largeEntities?; objectBounds?; fadeBounds?; fadeValues?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `distanceStyle` | no | `OutlineDistanceStyle` |
| `distanceField` | no | `boolean` |
| `focusedEntities` | no | `readonly number[]` |
| `accentEntities` | no | `readonly number[]` |
| `largeEntities` | no | `readonly number[]` |
| `objectBounds` | no | `readonly number[]` |
| `fadeBounds` | no | `readonly number[]` |
| `fadeValues` | no | `readonly number[]` |
| `time` | no | `number` |
| `entities` | yes | `readonly number[]` |
| `visibleColor` | yes | `readonly number[]` |
| `hiddenColor` | yes | `readonly number[]` |
| `width` | yes | `number` |
| `occlusion` | yes | `number` |

### OUTPUT_COLOR_SPACES

- **Kind**: `const`
- **Signature**: `readonly color.RgbColorSpace[]`

### OUTPUT_GAMUT_CODE

- **Kind**: `const`
- **Signature**: `Readonly<Record<color.RgbColorSpace, number>>`
- **Summary**: Numeric `TonemapParams.outputGamut` values; mirrored by the generated WGSL block.

### OutputColorSpace

- **Kind**: `type`
- **Signature**: `type OutputColorSpace = color.RgbColorSpace`
- **Summary**: Colour space of the final display-encoded output.

### OutputColorSpaceFallback

- **Kind**: `interface`
- **Signature**: `interface OutputColorSpaceFallback { code; expected; hint; detail }`
- **Summary**: Structured evidence that the surface presents sRGB although Display P3 was requested.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'canvas-color-space-unsupported'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly requested: 'display-p3'; readonly observed: OutputColorSpaceFallbackObservation; readonl…` |

### OutputColorSpaceFallbackObservation

- **Kind**: `type`
- **Signature**: `type OutputColorSpaceFallbackObservation = | 'configure-rejected' | 'configuration-absent' | 'color-space-absent' | 'color-space-mismatch'`
- **Summary**: Closed list of ways a surface can fail to honour a Display-P3 request.

### OutputColorSpaceReport

- **Kind**: `type`
- **Signature**: `type OutputColorSpaceReport = | { readonly status: 'applied'; readonly requested: OutputColorSpace; readonly effective: OutputColorSpace; } | { readonly status: 'fallback'; readonly requested: 'displ…`
- **Summary**: The renderer's output colour-space decision.

### OwnerStageFailedError

- **Kind**: `class`
- **Signature**: `class OwnerStageFailedError`

### packDepthOfFieldParams

- **Kind**: `function`
- **Signature**: `(params: DepthOfFieldParams, input: { readonly outputWidth: number; readonly outputHeight: number; readonly near: number; readonly far: number; }) => Uint8Array`
- **Summary**: Pack the one renderer-owned per-frame DoF UBO (4 x vec4, 64 bytes).

### parseDiffuseGiTier

- **Kind**: `function`
- **Signature**: `(value: string | null | undefined) => DiffuseGiTier | undefined`

### parseRenderAblation

- **Kind**: `function`
- **Signature**: `(text: string) => Result<RenderAblation, RenderAblationInvalidError>`
- **Summary**: Parse the query form, for example `shadow-raster=0,lights=0.5,scale=0.5`.

### perspective

- **Kind**: `function`
- **Signature**: `(opts: CameraPerspectiveOpts) => CameraPod`

### pickSubmittedEditorAssistance

- **Kind**: `function`
- **Signature**: `(frame: SubmittedEditorAssistanceFrame | undefined, request: EditorAssistancePickRequest) => EditorAssistancePick`
- **Summary**: Never consults latest World poses or waits for the GPU from an input handler.

### PlanarReflection

- **Kind**: `component`
- **Signature**: `Component<"PlanarReflection", { readonly target: "shared<RenderTarget>"; readonly normal: "array<f32, 3>"; readonly distance: "f32"; readonly clipBias: "f32"; readonly distortion: "f32"; readonly dis…`
- **Summary**: Reflection owned by this display Camera.

### PlanarReflectionData

- **Kind**: `type`
- **Signature**: `type PlanarReflectionData = ShapeOf<SchemaOf<typeof PlanarReflection>>`

### PlanarReflectionInvalidError

- **Kind**: `class`
- **Signature**: `class PlanarReflectionInvalidError`

### PlanarReflectionViewInput

- **Kind**: `interface`
- **Signature**: `interface PlanarReflectionViewInput { world; projection; plane; clipBias; extraFovDegrees? }`

| Member | Required | Type |
|---|---|---|
| `world` | yes | `Float32Array` |
| `projection` | yes | `Float32Array` |
| `plane` | yes | `ArrayLike<number>` |
| `clipBias` | yes | `number` |
| `extraFovDegrees` | no | `number` |

### PointLight

- **Kind**: `component`
- **Signature**: `Component<"PointLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly intensity: "f32"; readonly range: "f32"; readonly decay: "f64"; readonly iesProfile: "asset<ies-p…`
- **Summary**: Omnidirectional point light (KHR_lights_punctual `point` type).

### PointLightShadow

- **Kind**: `component`
- **Signature**: `Component<"PointLightShadow", { readonly shadowProjection: "enum"; readonly shadowPosition: "array<f32, 3>"; readonly shadowCasterChannels: "f64"; readonly staticShadowCache: "bool"; readonly shadowA…`
- **Summary**: Omnidirectional point-light shadow mapping parameters.

### Points

- **Kind**: `component`
- **Signature**: `Component<"Points", { readonly size: "f32"; readonly minPixelSize: "f32"; readonly sizeUnits: "enum"; readonly shape: "enum"; }>`
- **Summary**: Camera-facing point sprites for point-list meshes (Three.js `Points` + `PointsMaterial`).

### PointShadowInspection

- **Kind**: `interface`
- **Signature**: `interface PointShadowInspection { status; requested; admitted; shadowed; shadowAtlasOccupancy; shadowAtlasCapacity }`
- **Summary**: Detached point-shadow budget facts from one completed extract/record frame.

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'unavailable' \| 'inactive' \| 'ready' \| 'over-budget'` |
| `requested` | yes | `number` |
| `admitted` | yes | `number` |
| `shadowed` | yes | `number` |
| `shadowAtlasOccupancy` | yes | `number` |
| `shadowAtlasCapacity` | yes | `number` |

### PointShape

- **Kind**: `type`
- **Signature**: `type PointShape = keyof typeof PointShapeValue`
- **Summary**: Public point raster shapes backed by the ECS enum column.

### pointShapeFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => PointShape | undefined`
- **Summary**: Decode the Points shape column without treating an unknown value as valid.

### PointShapeValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly square: 0; readonly circle: 1; readonly soft: 2; }>`
- **Summary**: Numeric labels stored by the public Points shape enum field.

### PointSizeUnits

- **Kind**: `type`
- **Signature**: `type PointSizeUnits = keyof typeof PointSizeUnitsValue`
- **Summary**: Units of the Points size: physical output pixels or world-space diameter.

### pointSizeUnitsFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => PointSizeUnits | undefined`
- **Summary**: Decode the Points sizeUnits column without treating an unknown value as valid.

### PointSizeUnitsValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`
- **Summary**: Numeric labels stored by the public Points sizeUnits enum field.

### PointsLinesAdmission

- **Kind**: `type`
- **Signature**: `type PointsLinesAdmission = AdmittedPointsLinesStyle & { readonly pointCount: number; readonly segmentCount: number; readonly submeshes: readonly number[]; }`

### PointsLinesAdmissionError

- **Kind**: `type`
- **Signature**: `type PointsLinesAdmissionError = | PointsLinesInvalidStyleError | PointsLinesTopologyMismatchError | PointsLinesStyleUnsupportedError | PointsLinesMaterialUnsupportedError | PointsLinesBudgetExceeded…`

### PointsLinesAdmissionInput

- **Kind**: `interface`
- **Signature**: `interface PointsLinesAdmissionInput { entity; points?; lines?; mesh; material; limits?; materialId? }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `points` | no | `PointsStyleInput` |
| `lines` | no | `LinesStyleInput` |
| `mesh` | yes | `MeshAsset` |
| `material` | yes | `MaterialAsset` |
| `limits` | no | `PointsLinesAdmissionLimits` |
| `materialId` | no | `string` |

### PointsLinesAdmissionLimits

- **Kind**: `interface`
- **Signature**: `interface PointsLinesAdmissionLimits { maxPoints?; maxSegments? }`

| Member | Required | Type |
|---|---|---|
| `maxPoints` | no | `number` |
| `maxSegments` | no | `number` |

### PointsLinesInspection

- **Kind**: `interface`
- **Signature**: `interface PointsLinesInspection { entityKey; component; meshHandle; meshGeneration; materialHandle; materialGeneration; style; topology, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `entityKey` | yes | `number` |
| `component` | yes | `'Points' \| 'Lines'` |
| `meshHandle` | yes | `number` |
| `meshGeneration` | yes | `number` |
| `materialHandle` | yes | `number` |
| `materialGeneration` | yes | `number` |
| `style` | yes | `PointsLinesStyle` |
| `topology` | yes | `'point-list' \| 'line-list' \| 'line-strip'` |
| `lane` | yes | `PointsLinesInspectionLane` |
| `pointCount` | yes | `number` |
| `segmentCount` | yes | `number` |
| `sourceBytes` | yes | `number` |
| `derivedBytes` | yes | `number` |
| `cache` | yes | `PointsLinesInspectionCache` |
| `drawCount` | yes | `number` |
| `uploadBytes` | yes | `number` |
| `lastKnownGood` | yes | `boolean` |
| `refusal` | no | `PointsLinesInspectionRefusal` |

### PointsStyleInput

- **Kind**: `interface`
- **Signature**: `interface PointsStyleInput { size?; minPixelSize?; sizeUnits?; shape? }`

| Member | Required | Type |
|---|---|---|
| `size` | no | `number` |
| `minPixelSize` | no | `number` |
| `sizeUnits` | no | `number` |
| `shape` | no | `number` |

### PostProcessMaterialOptions

- **Kind**: `interface`
- **Signature**: `interface PostProcessMaterialOptions { module; reads?; name?; fragmentEntry?; parameters?; values?; colorSpace? }`

| Member | Required | Type |
|---|---|---|
| `module` | yes | `string` |
| `reads` | no | `readonly ('color' \| 'depth')[]` |
| `name` | no | `string` |
| `fragmentEntry` | no | `string` |
| `parameters` | no | `readonly MaterialParameter[]` |
| `values` | no | `Readonly<Record<string, MaterialValue>>` |
| `colorSpace` | no | `MaterialRootAsset['colorSpace']` |

### PostProcessParams

- **Kind**: `component`
- **Signature**: `Component<"PostProcessParams", { readonly shader: "string"; readonly data: "array<u8>"; }>`
- **Summary**: Per-shader parameter bytes.

### PreparedMeshResidency

- **Kind**: `interface`
- **Signature**: `interface PreparedMeshResidency { isCurrent; commit; cancel }`
- **Summary**: Renderer-owned GPU residency prepared before a MeshAsset enters the scene.

| Member | Required | Type |
|---|---|---|
| `isCurrent` | yes | `() => boolean` |
| `commit` | yes | `(entity: number) => boolean` |
| `cancel` | yes | `() => void` |

### PreparedPublishedMeshResidency

- **Kind**: `interface`
- **Signature**: `interface PreparedPublishedMeshResidency { deviceGeneration; isCurrent; release; consumeRecordStage; recordStageLane }`
- **Summary**: GPU residency only; source World and geometry candidate admission stay with the source.

| Member | Required | Type |
|---|---|---|
| `deviceGeneration` | yes | `number` |
| `isCurrent` | yes | `() => boolean` |
| `release` | yes | `(evict?: boolean) => Promise<void> \| undefined` |
| `consumeRecordStage` | yes | `(frame: FrameReceipt, entity: number) => DynamicGeometryRecordStageLane \| undefined` |
| `recordStageLane` | yes | `(frame: FrameReceipt, entity: number) => Result<DynamicGeometryRecordStageLane \| undefined, RenderPu…` |

### probeFilterIsSteady

- **Kind**: `function`
- **Signature**: `(state: ProbeFilterState) => boolean`

### ProbeFilterState

- **Kind**: `interface`
- **Signature**: `interface ProbeFilterState { probeIndex; faceCount; mipCount; cursor; activeGeneration }`

| Member | Required | Type |
|---|---|---|
| `probeIndex` | yes | `number` |
| `faceCount` | yes | `number` |
| `mipCount` | yes | `number` |
| `cursor` | yes | `number` |
| `activeGeneration` | yes | `number` |

### ProbeIblOutput

- **Kind**: `interface`
- **Signature**: `interface ProbeIblOutput { entityKey; resolution; deviceGeneration; raw; filtered; rawGeneration; filteredGeneration; lkg }`

| Member | Required | Type |
|---|---|---|
| `entityKey` | yes | `number` |
| `resolution` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `raw` | yes | `object` |
| `filtered` | yes | `object` |
| `rawGeneration` | yes | `number` |
| `filteredGeneration` | yes | `number` |
| `lkg` | yes | `boolean` |

### ProbeIblUpdate

- **Kind**: `interface`
- **Signature**: `interface ProbeIblUpdate { stages; nextStage; candidateGeneration }`

| Member | Required | Type |
|---|---|---|
| `stages` | yes | `typeof REFLECTION_PROBE_IBL_STAGES` |
| `nextStage` | yes | `ReflectionProbeIblStage` |
| `candidateGeneration` | yes | `number` |

### projectCloudShadowUv

- **Kind**: `function`
- **Signature**: `(projection: CloudShadowProjection, position: readonly [number, number, number]) => { readonly uv: readonly [number, number]; readonly inRange: boolean; }`

### ProjectedDecal

- **Kind**: `component`
- **Signature**: `Component<"ProjectedDecal", { readonly material: "asset<material>"; readonly order: "i32"; readonly opacity: "f32"; readonly normalThreshold: "f32"; readonly colorOpacity: "f32"; readonly normalOpaci…`
- **Summary**: Transform maps the unit projection box to world space; +Z faces the receiver normal.

### ProjectedDecalInvalidError

- **Kind**: `class`
- **Signature**: `class ProjectedDecalInvalidError`

### projectMeshMaterialBindingObservation

- **Kind**: `function`
- **Signature**: `(input: Omit<MeshMaterialBindingObservation, "residency"> & { readonly residency?: readonly MeshMaterialBindingResidency[]; }) => MeshMaterialBindingObservation`
- **Summary**: Build the sole renderer observation projection from the resident seam.

### projectSsrDependencies

- **Kind**: `function`
- **Signature**: `(input: { readonly requested: boolean; readonly identity: SsrAdmissionIdentity | undefined; readonly reflectionFallback: ReflectionFallbackReceipt | undefined; readonly format: RhiTextureFormatCapabi…`
- **Summary**: Joins the live owner projections at the renderer boundary.

### projectSsrSpatialInspection

- **Kind**: `function`
- **Signature**: `(admission: SsrSpatialAdmission, projection?: SsrSpatialInspectionProjection) => SsrSpatialInspection`
- **Summary**: Project only detached, bounded facts from the spatial admission result.

### PublishedMeshPreparation

- **Kind**: `interface`
- **Signature**: `interface PublishedMeshPreparation { meshHandle; revision; mesh; pipelinePreparation? }`
- **Summary**: Source-owned handle in the receiver's existing publication namespace.

| Member | Required | Type |
|---|---|---|
| `meshHandle` | yes | `AssetHandle<'mesh'>` |
| `revision` | yes | `number` |
| `mesh` | yes | `MeshAsset` |
| `pipelinePreparation` | no | `MeshPipelinePreparation` |

### PublishedMeshPreparationOptions

- **Kind**: `interface`
- **Signature**: `interface PublishedMeshPreparationOptions { signal?; reservation?; onRetired? }`

| Member | Required | Type |
|---|---|---|
| `signal` | no | `AbortSignal` |
| `reservation` | no | `PublishedMeshTransferReservation` |
| `onRetired` | no | `(deviceGeneration: number) => void` |

### PublishedMeshTransferReservation

- **Kind**: `interface`
- **Signature**: `interface PublishedMeshTransferReservation { bytes; release }`
- **Summary**: Receiver-owned byte credit held while a private Mesh payload is in transit.

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `number` |
| `release` | yes | `() => void` |

### PublishedRenderFrameInput

- **Kind**: `interface`
- **Signature**: `interface PublishedRenderFrameInput { publication; displayFrameId?; onPublicationAccepted?; geometryObservation?; geometryObservationSourceWorldIdentity?; geometryLane?; onSourceSceneIndexDemand?; onFeatureSourceSubmitted?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `publication` | yes | `RenderPublicationMessage` |
| `displayFrameId` | no | `number` |
| `onPublicationAccepted` | no | `( accepted: RenderPublicationIdentity & { readonly revision: number }, ) => void` |
| `geometryObservation` | no | `true` |
| `geometryObservationSourceWorldIdentity` | no | `string` |
| `geometryLane` | no | `RenderFrameInput['geometryLane']` |
| `onSourceSceneIndexDemand` | no | `() => void` |
| `onFeatureSourceSubmitted` | no | `( identity: string, feedback: unknown, submission?: RenderFeatureSubmission, ) => void` |
| `onFeatureSourceCompleted` | no | `( completion: RenderFeatureCompletion, observations: Promise< RenderResult< readonly FrameDomainObs…` |

### publishProbeIblOutput

- **Kind**: `function`
- **Signature**: `(update: ProbeIblUpdate, result: { readonly stage: ReflectionProbeIblStage; readonly ok: boolean; }) => ProbeIblOutput`

### publishSurfaceDynamicInput

- **Kind**: `function`
- **Signature**: `(world: World, frame: SurfaceDynamicInputFrame | undefined) => void`
- **Summary**: Publish a native page for the source's next frame; undefined withdraws it.

### querySubmittedTerrainHeight

- **Kind**: `function`
- **Signature**: `(receipt: FrameReceipt, request: SubmittedTerrainHeightRequest) => Promise<Result<number | undefined, TerrainError>>`
- **Summary**: Canonical height using the submitted bytes, topology, LOD and pose; GPU arithmetic may differ.

### readEditorAssistance

- **Kind**: `function`
- **Signature**: `(world: World) => EditorAssistanceState | undefined`
- **Summary**: Reading a disabled ordinary game never installs a resource or starts a system.

### ReadonlyDynamicInputPage

- **Kind**: `class`
- **Signature**: `class ReadonlyDynamicInputPage { create(), capture(), fromSnapshot(), applySnapshot(), writeRecord(), reserveRange(), captureRange(), beginUpload() }`
- **Summary**: Generic Render-owned CPU side of a read-only dynamic input page.

### RecordedPipelineReference

- **Kind**: `interface`
- **Signature**: `interface RecordedPipelineReference { captureGeneration; handleId }`
- **Summary**: Recorder-owned identity of an actual pipeline used during one capture.

| Member | Required | Type |
|---|---|---|
| `captureGeneration` | yes | `number` |
| `handleId` | yes | `string` |

### RectAreaLight

- **Kind**: `component`
- **Signature**: `Component<"RectAreaLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly intensity: "f32"; readonly width: "f32"; readonly height: "f32"; readonly range: "f32"; readon…`
- **Summary**: Single-sided rectangular area light.

### REFLECTION_PROBE_IBL_STAGES

- **Kind**: `const`
- **Signature**: `readonly ["raw", "filtered", "publish"]`

### REFLECTION_PROBE_UPDATE_CONTINUOUS

- **Kind**: `const`
- **Signature**: `2`

### REFLECTION_PROBE_UPDATE_ON_CHANGE

- **Kind**: `const`
- **Signature**: `1`

### REFLECTION_PROBE_UPDATE_ONCE

- **Kind**: `const`
- **Signature**: `0`

### ReflectionFallbackFailureInput

- **Kind**: `interface`
- **Signature**: `interface ReflectionFallbackFailureInput { stage; code; expected; detail? }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `ReflectionFallbackFailureStage` |
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `detail` | no | `Readonly<Record<string, unknown>>` |

### ReflectionFallbackFailureStage

- **Kind**: `type`
- **Signature**: `type ReflectionFallbackFailureStage = | 'prepare' | 'filter' | 'build' | 'encode' | 'finish' | 'submit' | 'completion'`

### ReflectionFallbackInspection

- **Kind**: `interface`
- **Signature**: `interface ReflectionFallbackInspection { receipt; failureStage?; failureCode?; expected?; detail?; recoveryAction }`

| Member | Required | Type |
|---|---|---|
| `receipt` | yes | `ReflectionFallbackReceipt` |
| `failureStage` | no | `ReflectionFallbackFailureStage` |
| `failureCode` | no | `string` |
| `expected` | no | `string` |
| `detail` | no | `Readonly<Record<string, unknown>>` |
| `recoveryAction` | yes | `ReflectionFallbackRecoveryAction` |

### ReflectionFallbackReadbackReceipt

- **Kind**: `interface`
- **Signature**: `interface ReflectionFallbackReadbackReceipt { rendererId; producerId; textureIdentity; format; size; linearHdr; readbackHash; readbackStatus }`
- **Summary**: Completed fallback attachment proof, available only when the renderer opts into captureReflectionFallbackReadback.

| Member | Required | Type |
|---|---|---|
| `rendererId` | yes | `string` |
| `producerId` | yes | `string` |
| `textureIdentity` | yes | `number` |
| `format` | yes | `string` |
| `size` | yes | `Extent2D` |
| `linearHdr` | yes | `readonly [number, number, number, number]` |
| `readbackHash` | yes | `string` |
| `readbackStatus` | yes | `'complete'` |

### ReflectionFallbackReceipt

- **Kind**: `interface`
- **Signature**: `interface ReflectionFallbackReceipt { rendererId?; producerId?; renderableKey?; sourceKey?; frameId?; source; sourceGeneration; projectionGeneration, … (+7) }`
- **Summary**: Detached committed fallback facts; never exposes a live GPU handle.

| Member | Required | Type |
|---|---|---|
| `rendererId` | no | `string` |
| `producerId` | no | `string` |
| `renderableKey` | no | `string` |
| `sourceKey` | no | `string` |
| `frameId` | no | `number` |
| `source` | yes | `ReflectionFallbackSource` |
| `sourceGeneration` | yes | `number` |
| `projectionGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `state` | yes | `ReflectionFallbackState` |
| `candidateVisible` | yes | `false` |
| `coverage` | yes | `number` |
| `extent` | no | `readonly [number, number, number]` |
| `brdfSignature` | yes | `string` |
| `identity` | no | `SsrAdmissionIdentity` |

### ReflectionFallbackRecoveryAction

- **Kind**: `type`
- **Signature**: `type ReflectionFallbackRecoveryAction = | 'use-LKG' | 'use-Skylight' | 'use-neutral' | 'recapture' | 'rebuild' | 'retry'`

### ReflectionProbe

- **Kind**: `component`
- **Signature**: `Component<"ReflectionProbe", { readonly halfExtents: "array<f32, 3>"; readonly priority: "f32"; readonly boxProjection: "bool"; readonly intensity: "f32"; readonly resolution: "u32"; readonly updateI…`

### ReflectionProbeAdmission

- **Kind**: `type`
- **Signature**: `type ReflectionProbeAdmission = | { readonly ok: true; readonly acceptedBytes: number } | { readonly ok: false; readonly error: ReflectionProbeBudgetFailure }`

### ReflectionProbeAdmissionLimits

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeAdmissionLimits { maxProbes?; maxResolution?; maxBytes? }`

| Member | Required | Type |
|---|---|---|
| `maxProbes` | no | `number` |
| `maxResolution` | no | `number` |
| `maxBytes` | no | `number` |

### ReflectionProbeBudgetExceededDetail

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeBudgetExceededDetail { actual; budget }`

| Member | Required | Type |
|---|---|---|
| `actual` | yes | `number` |
| `budget` | yes | `number` |

### ReflectionProbeData

- **Kind**: `type`
- **Signature**: `type ReflectionProbeData = ShapeOf<SchemaOf<typeof ReflectionProbe>>`

### ReflectionProbeFact

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeFact { entityKey; center; revision; updateIntent?; invalidationVersion? }`

| Member | Required | Type |
|---|---|---|
| `entityKey` | yes | `number` |
| `center` | yes | `readonly [number, number, number]` |
| `revision` | yes | `number` |
| `updateIntent` | no | `ReflectionProbeUpdateIntent` |
| `invalidationVersion` | no | `number` |

### ReflectionProbeIblStage

- **Kind**: `type`
- **Signature**: `type ReflectionProbeIblStage = (typeof REFLECTION_PROBE_IBL_STAGES)[number]`

### ReflectionProbeInput

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeInput { halfExtents; priority; intensity; resolution; boxProjection? }`

| Member | Required | Type |
|---|---|---|
| `halfExtents` | yes | `readonly [number, number, number]` |
| `priority` | yes | `number` |
| `intensity` | yes | `number` |
| `resolution` | yes | `number` |
| `boxProjection` | no | `boolean` |

### ReflectionProbeInspection

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeInspection { pmremArrays?; rawCaptureBytes?; lastResourceAdmission?; workBudgetPerFrame?; updates?; selection; factCount; acceptedCount, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `pmremArrays` | no | `PmremArrayPoolInspection` |
| `rawCaptureBytes` | no | `number` |
| `lastResourceAdmission` | no | `'ready' \| 'waiting-for-retirement'` |
| `workBudgetPerFrame` | no | `number` |
| `updates` | no | `readonly { readonly entityKey: number; readonly intent: 'once' \| 'on-change' \| 'continuous'; readon…` |
| `selection` | yes | `ReflectionProbeSelectionInspection` |
| `factCount` | yes | `number` |
| `acceptedCount` | yes | `number` |
| `activeCount` | yes | `number` |
| `rawFacesCaptured` | yes | `number` |
| `filteredStepsCompleted` | yes | `number` |
| `filteredMipLevels` | yes | `readonly number[]` |
| `scheduledRawFaces` | yes | `number` |
| `scheduledFilteredSteps` | yes | `number` |
| `pipelineReady` | yes | `boolean` |
| `pipelineWarmupAttempts` | yes | `number` |
| `pipelineWarmupFailure` | no | `string` |
| `reflectionFallback` | yes | `ReflectionFallbackReceipt` |
| `reflectionFallbackInspection` | yes | `ReflectionFallbackInspection` |
| `reflectionFallbacks` | no | `readonly ReflectionFallbackReceipt[]` |
| `reflectionFallbackReadback` | no | `ReflectionFallbackReadbackReceipt` |

### ReflectionProbeProjection

- **Kind**: `class`
- **Signature**: `class ReflectionProbeProjection { update(), snapshot(), selection() }`
- **Summary**: Per-row probe selection kept current from retained row change evidence: a row edit re-selects that row, a probe edit re-selects every row once, and a steady frame visits nothing.

### ReflectionProbeProjectionSnapshot

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeProjectionSnapshot { revision; facts; selected; scannedPrimitives }`

| Member | Required | Type |
|---|---|---|
| `revision` | yes | `number` |
| `facts` | yes | `readonly ReflectionProbeFact[]` |
| `selected` | yes | `ReadonlyMap<string, ReflectionProbeSelectionResult>` |
| `scannedPrimitives` | yes | `number` |

### ReflectionProbeSelection

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeSelection { kind; entityKey; normalizedDistance }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'probe'` |
| `entityKey` | yes | `number` |
| `normalizedDistance` | yes | `number` |

### ReflectionProbeSelectionInspection

- **Kind**: `type`
- **Signature**: `type ReflectionProbeSelectionInspection = | { readonly kind: 'probe'; readonly entityKey: number } | { readonly kind: 'skylight' }`

### ReflectionProbeSelectionResult

- **Kind**: `type`
- **Signature**: `type ReflectionProbeSelectionResult = ReflectionProbeSelection | SkylightSelection`

### ReflectionProbeTable

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeTable { rows; cpuIndexByPrimitive; gpuIndexByPrimitive }`

| Member | Required | Type |
|---|---|---|
| `rows` | yes | `readonly ReflectionProbeTableRow[]` |
| `cpuIndexByPrimitive` | yes | `(primitiveKey: string) => number \| undefined` |
| `gpuIndexByPrimitive` | yes | `(primitiveKey: string) => number \| undefined` |

### ReflectionProbeTableRow

- **Kind**: `interface`
- **Signature**: `interface ReflectionProbeTableRow { primitiveKey?; index; entityKey; center; halfExtents; intensity; boxProjection?; pmremArray?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `primitiveKey` | no | `string` |
| `index` | yes | `number` |
| `entityKey` | yes | `number` |
| `center` | yes | `readonly [number, number, number]` |
| `halfExtents` | yes | `readonly [number, number, number]` |
| `intensity` | yes | `number` |
| `boxProjection` | no | `boolean` |
| `pmremArray` | no | `{ readonly key: string; readonly view: TextureView; readonly layer: number; readonly capacity: numb…` |
| `generation` | yes | `number` |
| `filteredView` | no | `TextureView` |
| `sampler` | no | `Sampler` |
| `uniformBuffer` | no | `Buffer` |

### ReflectionProbeUpdateIntent

- **Kind**: `type`
- **Signature**: `type ReflectionProbeUpdateIntent = 'once' | 'on-change' | 'continuous'`

### reflectionProbeUpdateIntentFromF32

- **Kind**: `function`
- **Signature**: `(value: number) => ReflectionProbeUpdateIntent`

### RENDER_PHASE_CATALOG

- **Kind**: `const`
- **Signature**: `readonly ["extract", "extract/resource-frame", "extract/follow-adoption", "extract/derive-view", "extract/derive-view/cull", "extract-schedule", "stage-inputs", "post-prepare", "prepare", "queue", "q…`

### renderAblation

- **Kind**: `function`
- **Signature**: `() => RenderAblation | undefined`
- **Summary**: The active ablation, or undefined (the default) when nothing is ablated.

### RenderAblation

- **Kind**: `interface`
- **Signature**: `interface RenderAblation { shadowRaster?; shadowSampling?; punctualLights?; bloom?; fxaa?; renderScale? }`
- **Summary**: Diagnostic GPU-cost ablation: removes one kind of render work so a paired A/B run attributes frame time to it.

| Member | Required | Type |
|---|---|---|
| `shadowRaster` | no | `boolean` |
| `shadowSampling` | no | `boolean` |
| `punctualLights` | no | `number` |
| `bloom` | no | `boolean` |
| `fxaa` | no | `boolean` |
| `renderScale` | no | `number` |

### RenderAblationDevtools

- **Kind**: `interface`
- **Signature**: `interface RenderAblationDevtools { get; set }`
- **Summary**: Devtools accessor installed by `installRenderAblationDevtools`.

| Member | Required | Type |
|---|---|---|
| `get` | yes | `() => RenderAblation \| undefined` |
| `set` | yes | `(ablation: RenderAblation \| string \| undefined) => Result<RenderAblation \| undefined, RenderAblationInvalidErr…` |

### RenderAblationInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface RenderAblationInvalidDetail { entry; expected }`

| Member | Required | Type |
|---|---|---|
| `entry` | yes | `string` |
| `expected` | yes | `string` |

### RenderAblationInvalidError

- **Kind**: `class`
- **Signature**: `class RenderAblationInvalidError`

### renderComponentsPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: Install the built-in render ECS vocabulary in one World.

### Renderer

- **Kind**: `interface`
- **Signature**: `interface Renderer { captureRenderTargetEnvironment; prepareRenderTargetEnvironment; prepareTextureResidency; prepareDynamicGeometryPipelines; setSurfaceDynamicInput; attach; prepareDynamicGeometry; prepareDynamicGeometryCandidates, … (+37) }`

### RendererEvent

- **Kind**: `type`
- **Signature**: `type RendererEvent = | { readonly kind: 'state-changed'; readonly previous: RendererState; readonly current: RendererState; } | { readonly kind: 'error'; readonly error: RenderError } | { readonly ki…`
- **Summary**: Ordered events projected from renderer state and expected-operation failures.

### RendererOperationError

- **Kind**: `class`
- **Signature**: `class RendererOperationError`
- **Summary**: Public renderer-operation failure with a code-narrowed structured detail.

### RendererOptions

- **Kind**: `interface`
- **Signature**: `interface RendererOptions { androidBackendPolicy?; maxRenderShortSide?; shadowWorkload?; ui?; pipelineLibrary?; backgroundPipelineLibrary?; backgroundPipelineLibraryConcurrency?; viewportHitWarmup?, … (+24) }`

| Member | Required | Type |
|---|---|---|
| `androidBackendPolicy` | no | `AndroidBackendPolicy` |
| `maxRenderShortSide` | no | `number` |
| `shadowWorkload` | no | `boolean` |
| `ui` | no | `UiPaintSource` |
| `pipelineLibrary` | no | `PipelineLibraryManifest` |
| `backgroundPipelineLibrary` | no | `PipelineLibraryManifest` |
| `backgroundPipelineLibraryConcurrency` | no | `number` |
| `viewportHitWarmup` | no | `boolean` |
| `viewportOutput` | no | `\| ViewportOutputExtension \| undefined` |
| `dynamicGeometryMeshBudgetBytes` | no | `number` |
| `staticShadowBudgetBytes` | no | `number` |
| `retainIndirectBundles` | no | `boolean` |
| `assetBudgetBytes` | no | `number` |
| `tasks` | no | `TaskExecutor \| undefined` |
| `featureTextureReadbackBudgetBytes` | no | `number` |
| `textureMipSkip` | no | `number` |
| `pipeline` | no | `RenderPipeline` |
| `publicationSource` | no | `RenderPublicationIdentity` |
| `features` | no | `readonly RenderFeature<unknown>[] \| undefined` |
| `standardProfile` | no | `RenderProfile \| undefined` |
| `outputColorSpace` | no | `OutputColorSpace \| undefined` |
| `surfaceAlphaMode` | no | `SurfaceAlphaMode \| undefined` |
| `renderBackend` | no | `'auto' \| 'webgpu' \| 'webgl2' \| undefined` |
| `renderKernel` | no | `'auto' \| 'wasm' \| undefined` |
| `profiler` | no | `Profiler \| undefined` |
| `captureGpuTimings` | no | `boolean \| undefined` |
| `captureReflectionFallbackReadback` | no | `boolean \| undefined` |
| `resolveRecoveryCanvas` | no | `(signal: AbortSignal) => Promise<RhiCanvasTarget>` |
| `rhiInstrumentation` | no | `RhiBackendInstrumentation \| undefined` |
| `gpuPassTiming` | no | `GpuPassTimingOptions \| undefined` |
| `ssrIdentity` | no | `SsrAdmissionIdentity \| undefined` |
| `rhi` | no | `RhiInstance \| undefined` |

### RenderError

- **Kind**: `type`
- **Signature**: `type RenderError = | SceneSdfUnavailableError | CameraViewInvalidError | StereoCameraInvalidError | ProjectedDecalInvalidError | PlanarReflectionInvalidError | RenderPublicationError | LifecycleConst…`

### RenderErrorCode

- **Kind**: `type`
- **Signature**: `type RenderErrorCode = RenderError['code']`

### RendererState

- **Kind**: `type`
- **Signature**: `type RendererState = 'alive' | 'device-lost' | 'recovering' | 'faulted' | 'disposed'`
- **Summary**: The single public renderer lifecycle authority.

### RenderExtent

- **Kind**: `interface`
- **Signature**: `interface RenderExtent { outputWidth; outputHeight; internalWidth; internalHeight; scale; generation }`
- **Summary**: Immutable dimensions shared by every Standard graph consumer.

| Member | Required | Type |
|---|---|---|
| `outputWidth` | yes | `number` |
| `outputHeight` | yes | `number` |
| `internalWidth` | yes | `number` |
| `internalHeight` | yes | `number` |
| `scale` | yes | `number` |
| `generation` | yes | `number` |

### RenderFeature

- **Kind**: `interface`
- **Signature**: `interface RenderFeature { identity; inactiveSourceData?; dependencies?; capture?; profileWorkNames?; profileGraphPasses?; placement?; viewGraph?, … (+16) }`
- **Summary**: Producer-owned extension seam for one render frame.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `inactiveSourceData` | no | `FrameData` |
| `dependencies` | no | `readonly string[]` |
| `capture` | no | `RenderFeatureCapturePolicy` |
| `profileWorkNames` | no | `readonly string[]` |
| `profileGraphPasses` | no | `( viewScopes: readonly string[], ) => readonly RenderFeatureProfileGraphPass[]` |
| `placement` | no | `RenderFeaturePlacement` |
| `viewGraph` | no | `'transient'` |
| `requiredCapabilities` | no | `readonly RenderFeatureCapabilityKey[]` |
| `shaderModuleMode` | no | `RenderFeatureShaderModuleMode` |
| `requiredMaterialShaders` | no | `readonly string[]` |
| `requiredFullscreenPostProcesses` | no | `readonly { readonly identity: string; readonly source: string; }[]` |
| `extract` | yes | `(context: RenderFeatureExtractContext) => Result<FrameData, RenderError>` |
| `source` | no | `RenderFeature<unknown>` |
| `assetDependencies` | no | `(data: FrameData) => readonly (string \| number)[]` |
| `requiresPreparation` | no | `(data: FrameData) => boolean` |
| `plan` | yes | `(data: FrameData, context: RenderFeaturePlanContext) => Result<RenderFeaturePlan, RenderError>` |
| `onFrameSubmitted` | no | `(data: FrameData, submission?: RenderFeatureSubmission) => void` |
| `onBufferReadback` | no | `(data: FrameData, result: { readonly tag: unknown; readonly bytes?: Uint8Array; …) => void` |
| `onFrameReceipt` | no | `(receipt: FrameReceipt, observations: Promise<RenderResult<readonly FrameDomainO…) => void` |
| `onSourceFrameSubmitted` | no | `(data: FrameData, feedback: unknown, submission?: RenderFeatureSubmission) => void` |
| `onSourceFrameCompleted` | no | `(data: FrameData, completion: RenderFeatureCompletion, feedback: unknown, submis…) => void` |
| `onSourceFrameDiscarded` | no | `(data: FrameData) => void` |
| `onFrameAborted` | no | `(data: FrameData) => void` |

### RenderFeatureCapabilityKey

- **Kind**: `type`
- **Signature**: `type RenderFeatureCapabilityKey = BooleanCapabilityKey`

### RenderFeatureCapturePolicy

- **Kind**: `type`
- **Signature**: `type RenderFeatureCapturePolicy = | 'display-only' | 'all' | { readonly faces: readonly CaptureFaceKind[] }`

### RenderFeatureCompletion

- **Kind**: `type`
- **Signature**: `type RenderFeatureCompletion = Pick< FrameReceipt, 'frameId' | 'deviceGeneration' | 'graphGeneration' >`
- **Summary**: Actual Renderer receipt facts delivered after the published frame completes.

### RenderFeatureDiagnostics

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureDiagnostics { identity; order; status; latestError; inspection? }`
- **Summary**: Read-only, machine-readable lifecycle state for one registered feature.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `order` | yes | `number` |
| `status` | yes | `RenderFeatureStatus` |
| `latestError` | yes | `RenderFeatureErrorDescriptor \| undefined` |
| `inspection` | no | `unknown` |

### RenderFeatureEnvironment

- **Kind**: `component`
- **Signature**: `Component<"RenderFeatureEnvironment", { readonly feature: "string"; readonly sky: "string"; readonly skySh: "string"; readonly prefilter: "string"; }>`
- **Summary**: Native GPU environment source attached to the same Skylight/Skybox entity.

### RenderFeatureEnvironmentSource

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureEnvironmentSource { feature; sky; skySh; prefilter }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `string` |
| `sky` | yes | `string` |
| `skySh` | yes | `string` |
| `prefilter` | yes | `string` |

### RenderFeatureErrorDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeatureErrorDescriptor = { [Code in RenderFeatureErrorCode]: { readonly code: Code; readonly expected: string; readonly hint: string; readonly detail: RenderFeatureErrorDetailByCode[Code];…`

### RenderFeatureExtractContext

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureExtractContext { world; frameNumber; receiverSession?; views; caps?; materialContext?; visibilitySnapshot?; reportHiddenEntity?, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `world` | yes | `World` |
| `frameNumber` | yes | `number` |
| `receiverSession` | no | `string` |
| `views` | yes | `readonly RenderFeatureExtractView[]` |
| `caps` | no | `Readonly<RhiCaps>` |
| `materialContext` | no | `RenderFeaturePlanContext['materialContext']` |
| `visibilitySnapshot` | no | `VisibilitySnapshot \| undefined` |
| `reportHiddenEntity` | no | `(report: RenderFeatureHiddenEntityReport) => void` |
| `reportError` | no | `(error: RenderError) => void` |
| `beginProfileWork` | no | `( work: string, ) => ScheduleWorkScope \| undefined` |
| `referenceMaterialProgram` | no | `(specializationKey: string) => void` |
| `referenceAssetVersion` | no | `(version: { readonly handle: number; readonly revision: number; readonly value: Asset; }) => void` |
| `referenceAsset` | no | `(identity: string \| number, captured: Asset) => number \| undefined` |

### RenderFeatureExtractView

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureExtractView { identity; render; graphResources?; frameSize?; frame?; selectedCamera?; selectedView? }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `render` | yes | `boolean` |
| `graphResources` | no | `RenderFeatureGraphResourceState` |
| `frameSize` | no | `{ readonly width: number; readonly height: number }` |
| `frame` | no | `RenderFeatureFrameContext` |
| `selectedCamera` | no | `CameraSnapshot` |
| `selectedView` | no | `{ readonly cullMask?: number; readonly position: Float32Array; readonly right: Float32Array; readon…` |

### RenderFeatureFrameContext

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureFrameContext { cloudLayer?; cloudSun?; view?; aerialPerspectiveIdentity?; waterFoamMaterials? }`
- **Summary**: Normal frame projection consumed by feature owners at extract time.

| Member | Required | Type |
|---|---|---|
| `cloudLayer` | no | `ExtractedCloudLayer` |
| `cloudSun` | no | `Pick< DirectionalLightSnapshot, 'direction' \| 'intensity' > & Partial<Pick<DirectionalLightSnapshot…` |
| `view` | no | `RenderFeatureViewContext` |
| `aerialPerspectiveIdentity` | no | `string` |
| `waterFoamMaterials` | no | `readonly WaterFluidFoamMaterial[]` |

### RenderFeatureGpuProgramDescriptor

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureGpuProgramDescriptor { wgsl; entryPoints; bindings?; entryPointReads? }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string \| ShaderSource` |
| `entryPoints` | yes | `readonly string[]` |
| `bindings` | no | `readonly BindGroupLayoutDescriptor[]` |
| `entryPointReads` | no | `readonly ShaderEntryPointReads[]` |

### RenderFeatureGraphInspection

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureGraphInspection { sharedFrame?; candidatePipelines?; planRevision; signatureValidationCalls; signatureValidationBytes; signatureValidationChars; signatureValidationCpuMs; signatureValidationCacheHits, … (+22) }`

| Member | Required | Type |
|---|---|---|
| `sharedFrame` | no | `SharedFeatureGraphInspection` |
| `candidatePipelines` | no | `CandidatePipelinePreparationInspection` |
| `planRevision` | yes | `number` |
| `signatureValidationCalls` | yes | `number` |
| `signatureValidationBytes` | yes | `number` |
| `signatureValidationChars` | yes | `number` |
| `signatureValidationCpuMs` | yes | `number` |
| `signatureValidationCacheHits` | yes | `number` |
| `signatureValidationCacheMisses` | yes | `number` |
| `ensureCalls` | yes | `number` |
| `reuseHits` | yes | `number` |
| `rebuildAttempts` | yes | `number` |
| `compileAttempts` | yes | `number` |
| `compileSuccesses` | yes | `number` |
| `compileFailures` | yes | `number` |
| `validationFailures` | yes | `number` |
| `buildFailures` | yes | `number` |
| `compileCpuMs` | yes | `number` |
| `buildCpuMs` | yes | `number` |
| `compilePrimaryCauses` | yes | `Readonly<Record<string, number>>` |
| `compileChangedDependencies` | yes | `Readonly<Record<string, number>>` |
| `unsubmittedGraphReuses` | no | `number` |
| `recentCompileChanges` | no | `readonly { readonly frame: number; readonly changes: readonly { readonly dependency: string; readon…` |
| `candidatesWithPreparedBatches` | yes | `number` |
| `preparedKeyChanges` | yes | `number` |
| `accepted` | yes | `number` |
| `rejected` | yes | `number` |
| `abandoned` | yes | `number` |
| `transientViewGraphs` | no | `TransientViewGraphInspection` |
| `last` | yes | `{ readonly planSignature: string; readonly topologyKey: string \| undefined; readonly preparedResour…` |

### RenderFeatureGraphResourceState

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureGraphResourceState { owner; retained }`

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `object` |
| `retained` | yes | `boolean` |

### RenderFeatureHiddenEntityReport

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureHiddenEntityReport { entity }`
- **Summary**: A producer's structured report for one hidden render candidate.

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |

### RenderFeatureHostInspection

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureHostInspection { featureReadOnlyDepthBatchDiagnostic?; signatures; prepared }`
- **Summary**: Detached evidence for the declarative feature host and typed graph.

| Member | Required | Type |
|---|---|---|
| `featureReadOnlyDepthBatchDiagnostic` | no | `{ readonly frameNumber: number; readonly generation: number; readonly stage: 'prepared'; readonly s…` |
| `signatures` | yes | `readonly { readonly featureIdentity: string; readonly calls: number; readonly typedArrayBytes: numb…` |
| `prepared` | yes | `{ readonly retained: number; readonly submitted: number; readonly released: number; readonly releas…` |

### RenderFeatureLogicalTarget

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureLogicalTarget { name; kind; format; sampleCount }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `kind` | yes | `'color' \| 'depth' \| 'swapchain'` |
| `format` | yes | `TextureFormat` |
| `sampleCount` | yes | `1 \| 4` |

### RenderFeatureMaterialShaderBindingContract

- **Kind**: `type`
- **Signature**: `type RenderFeatureMaterialShaderBindingContract = MaterialProgramBindingContract`
- **Summary**: Renderer-owned binding layout contract for a material shader.

### RenderFeatureMaterialShaderContract

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureMaterialShaderContract { forwardFog?; bindings; sceneDepth?; systemInputs?; entryPoints? }`

| Member | Required | Type |
|---|---|---|
| `forwardFog` | no | `'height-vertex/1'` |
| `bindings` | yes | `RenderFeatureMaterialShaderBindingContract` |
| `sceneDepth` | no | `MaterialSceneDepth` |
| `systemInputs` | no | `MaterialProgramSystemInputs` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |

### RenderFeaturePassDeclaration

- **Kind**: `type`
- **Signature**: `type RenderFeaturePassDeclaration = ( | { readonly kind: 'deformation-texture'; readonly name: string; readonly bindings: string; readonly width: number; readonly height: number; readonly volume: boo…`

### RenderFeaturePlacement

- **Kind**: `type`
- **Signature**: `type RenderFeaturePlacement = | 'environment' | 'scene' | 'after-depth' | 'before-medium' | 'after-tonemap' | 'post'`
- **Summary**: Graph placement for a producer-owned feature.

### RenderFeaturePlan

- **Kind**: `type`
- **Signature**: `type RenderFeaturePlan = | { readonly pendingSource: { readonly resource: string; readonly reason: string }; readonly work: readonly []; readonly native?: never; readonly sourceFeedback?: never; read…`
- **Summary**: The producer declares one frame containing shared simulation and view projections.

### RenderFeaturePlanContext

- **Kind**: `interface`
- **Signature**: `interface RenderFeaturePlanContext { beginProfileWork?; createNativePlan?; resolveAsset?; resolveMaterialTemplate?; resolveResidentTextureView?; getFeatureShaderSource?; materialContext?; caps, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `beginProfileWork` | no | `( work: string, ) => ScheduleWorkScope \| undefined` |
| `createNativePlan` | no | `() => RenderFeatureNativePlanBuilder` |
| `resolveAsset` | no | `(handle: number, revision?: number) => Result<Asset, unknown>` |
| `resolveMaterialTemplate` | no | `RenderResourceScope['resolveMaterialTemplate']` |
| `resolveResidentTextureView` | no | `( sourceWorldIndex: number, guid: string, revision: number, ) => Result<Readonly<{ view: unknown; r…` |
| `getFeatureShaderSource` | no | `((identifier: string) => string \| undefined) \| undefined` |
| `materialContext` | no | `MaterialCookRasterContext` |
| `caps` | yes | `Readonly<RhiCaps>` |
| `limits` | no | `Readonly<Partial<GPUSupportedLimits>>` |
| `frame` | yes | `{ readonly frameNumber: number }` |
| `deviceGeneration` | no | `number` |
| `generation` | yes | `number` |
| `views` | yes | `readonly RenderFeaturePlanView[]` |
| `materialShaderBindingContract` | no | `( materialShaderId: string, ) => RenderFeatureMaterialShaderContract` |

### RenderFeaturePlanView

- **Kind**: `interface`
- **Signature**: `interface RenderFeaturePlanView { motionBlur?; identity; render; graphResources?; frame; selectedView?; targets; sceneData }`

| Member | Required | Type |
|---|---|---|
| `motionBlur` | no | `MotionBlurFeatureInput` |
| `identity` | yes | `string` |
| `render` | yes | `boolean` |
| `graphResources` | no | `RenderFeatureGraphResourceState` |
| `frame` | yes | `{ readonly frameNumber: number; readonly width?: number; readonly height?: number; readonly extent?…` |
| `selectedView` | no | `RenderFeatureExtractView['selectedView']` |
| `targets` | yes | `readonly RenderFeatureLogicalTarget[]` |
| `sceneData` | yes | `SceneDataCatalog` |

### RenderFeatureResourceDeclaration

- **Kind**: `type`
- **Signature**: `type RenderFeatureResourceDeclaration = | RenderFeatureFullscreenProgramDeclaration | { readonly kind: 'feature-texture-reference'; readonly name: string; readonly source: RenderFeatureTextureSource;…`

### RenderFeatureSamplerDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeatureSamplerDescriptor = Omit<SamplerDescriptor, 'label'>`

### RenderFeatureSceneSdfDescriptor

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureSceneSdfDescriptor { origin; dimensions; spacing; maxDistance; maxInstances; maxFieldBytes }`
- **Summary**: Fixed world-space sampling range, independent of cameras and GI settings.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `readonly [number, number, number]` |
| `dimensions` | yes | `readonly [number, number, number]` |
| `spacing` | yes | `number` |
| `maxDistance` | yes | `number` |
| `maxInstances` | yes | `number` |
| `maxFieldBytes` | yes | `number` |

### RenderFeatureShaderModuleMode

- **Kind**: `type`
- **Signature**: `type RenderFeatureShaderModuleMode = 'validated' | 'immediate'`
- **Summary**: Shader preparation policy for feature-owned GPU programs.

### RenderFeatureStatus

- **Kind**: `type`
- **Signature**: `type RenderFeatureStatus = 'active' | 'failed' | 'disabled' | 'disposed'`
- **Summary**: Closed lifecycle states exposed by the feature host.

### RenderFeatureSubmission

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureSubmission { works }`
- **Summary**: Renderer-owned projection that reached graph admission for one feature.

| Member | Required | Type |
|---|---|---|
| `works` | yes | `readonly { readonly scope: RenderFeatureWorkScope; readonly passes: readonly { readonly name: strin…` |

### RenderFeatureTemporalStage

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureTemporalStage { timeline; epoch; tick; phase }`
- **Summary**: Public, cloneable ordering contract for native producer/consumer replay.

| Member | Required | Type |
|---|---|---|
| `timeline` | yes | `string` |
| `epoch` | yes | `number` |
| `tick` | yes | `number` |
| `phase` | yes | `'restore' \| 'producer' \| 'consumer'` |

### RenderFeatureTextureDescriptor

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureTextureDescriptor { width; height; layers?; format; dimension?; usage; consumer? }`
- **Summary**: Portable generation-owned compute texture.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `layers` | no | `number` |
| `format` | yes | `TextureFormat` |
| `dimension` | no | `'2d' \| '2d-array'` |
| `usage` | yes | `readonly (keyof typeof FEATURE_TEXTURE_USAGE)[]` |
| `consumer` | no | `'material'` |

### RenderFeatureTextureReference

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureTextureReference { kind; featureIdentity; name; viewIdentity; format; sampleCount }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'feature-texture'` |
| `featureIdentity` | yes | `string` |
| `name` | yes | `string` |
| `viewIdentity` | yes | `string` |
| `format` | yes | `TextureFormat` |
| `sampleCount` | yes | `1` |

### renderFeatureTextureSource

- **Kind**: `function`
- **Signature**: `(targetName: string) => RenderFeatureTextureSource`
- **Summary**: A copyable named graph read.

### RenderFeatureTextureSource

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureTextureSource { source; name }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'feature'` |
| `name` | yes | `string` |

### RenderFeatureViewContext

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureViewContext { identity; width; height; cameraRevision; deviceGeneration; cameraPosition; shadowAnchor?; cameraCut?, … (+2) }`
- **Summary**: Renderer-owned view facts shared by feature extraction and temporal owners.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `cameraRevision` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `cameraPosition` | yes | `readonly [number, number, number]` |
| `shadowAnchor` | no | `readonly [number, number, number]` |
| `cameraCut` | no | `boolean` |
| `recovery` | no | `boolean` |
| `sceneDepthVersion` | no | `number` |

### RenderFeatureWork

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureWork { scope }`
- **Summary**: Each scope owns its resource namespace; view work may read shared frame resources.

| Member | Required | Type |
|---|---|---|
| `scope` | yes | `RenderFeatureWorkScope` |

### RenderFeatureWorkPlan

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureWorkPlan { submission?; placement?; waterView?; resources; passes }`
- **Summary**: The sole executable feature declaration for one frame.

| Member | Required | Type |
|---|---|---|
| `submission` | no | `'atomic'` |
| `placement` | no | `RenderFeaturePlacement` |
| `waterView` | no | `WaterRenderView` |
| `resources` | yes | `readonly RenderFeatureResourceDeclaration[]` |
| `passes` | yes | `readonly RenderFeaturePassDeclaration[]` |

### RenderFeatureWorkScope

- **Kind**: `type`
- **Signature**: `type RenderFeatureWorkScope = 'frame' | { readonly view: string }`

### RenderFrameCacheInspection

- **Kind**: `interface`
- **Signature**: `interface RenderFrameCacheInspection { materialUniforms?; materialPipelineRequests?; visibilityProjection; temporalSnapshots; transparentSort; renderBundles }`

| Member | Required | Type |
|---|---|---|
| `materialUniforms` | no | `MaterialUniformCacheInspection` |
| `materialPipelineRequests` | no | `FrameCacheCounters & { readonly keyCharacters: number }` |
| `visibilityProjection` | yes | `FrameCacheCounters` |
| `temporalSnapshots` | yes | `FrameCacheCounters` |
| `transparentSort` | yes | `FrameCacheCounters` |
| `renderBundles` | yes | `FrameCacheCounters & { readonly visitedDraws?: number; readonly preparedHits?: number; readonly geo…` |

### RenderFrameInput

- **Kind**: `type`
- **Signature**: `type RenderFrameInput = ( | { readonly source: RenderWorldLease; readonly camera?: FrameCamera; } | { readonly source: null; readonly camera?: never; } ) & FrameDrawCommonOptions & { readonly fixedSt…`
- **Summary**: The sole public draw input; World objects never cross this boundary.

### RENDERING_REQUIREMENT_KEYS

- **Kind**: `const`
- **Signature**: `readonly ["renderPath", "pbr", "contactShadows", "ibl", "ambientOcclusion", "lightCount", "visibleSurface", "diffuseGi", "probePlacement", "gpuOcclusion", "forwardPrepass", "directOutput", "featureRe…`
- **Summary**: Appearance and topology requirements; work budgets belong to quality groups.

### RenderingRequirements

- **Kind**: `type`
- **Signature**: `type RenderingRequirements = Partial< Pick<RenderProfile, Exclude<(typeof RENDERING_REQUIREMENT_KEYS)[number], 'ambientOcclusion'>> > & { readonly ambientOcclusion?: (SsaoParameterConfig & { readonly…`

### renderingRequirementsOf

- **Kind**: `function`
- **Signature**: `(value: RenderingRequirements) => RenderingRequirements`

### RenderInspection

- **Kind**: `interface`
- **Signature**: `interface RenderInspection { shaderTemplates?; rasterPassRequests?; debugOverlay?; viewportOutput?; pipelineLibrary?; backgroundPipelineLibraryState?; pipelineLibraryManifest?; pipelineLibraryCollecting?, … (+58) }`
- **Summary**: Detached renderer facts for host diagnostics and capability selection.

### RenderInspectionOptions

- **Kind**: `interface`
- **Signature**: `interface RenderInspectionOptions { pipelineLibrary?; pipelineLibraryCollection?; pipelineLibraryLimits?; pipelineLibraryRequestedOnly?; runtimeRequests?; fields? }`

| Member | Required | Type |
|---|---|---|
| `pipelineLibrary` | no | `boolean` |
| `pipelineLibraryCollection` | no | `boolean` |
| `pipelineLibraryLimits` | no | `PipelineLibraryLimits` |
| `pipelineLibraryRequestedOnly` | no | `boolean` |
| `runtimeRequests` | no | `boolean` |
| `fields` | no | `readonly K[]` |

### RenderIntentInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface RenderIntentInvalidDetail { component; field; value; allowed }`

| Member | Required | Type |
|---|---|---|
| `component` | yes | `'CubeCamera' \| 'ReflectionProbe'` |
| `field` | yes | `'updateIntent'` |
| `value` | yes | `number` |
| `allowed` | yes | `readonly [0, 1, 2]` |

### renderPipelineContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<RenderPipelineAsset, "render-pipeline">`

### RenderPreparationSchedule

- **Kind**: `interface`
- **Signature**: `interface RenderPreparationSchedule { checkpoint; signal?; isCurrent? }`
- **Summary**: One host-chosen task turn at the shared, prepared Feature barrier.

| Member | Required | Type |
|---|---|---|
| `checkpoint` | yes | `() => Promise<void>` |
| `signal` | no | `AbortSignal` |
| `isCurrent` | no | `() => boolean` |

### RenderProfile

- **Kind**: `type`
- **Signature**: `type RenderProfile = Omit<StandardProfile, 'renderPath'> & { readonly renderPath: StandardProfile['renderPath'] | 'auto'; }`
- **Summary**: Immutable Standard quality and budget policy.

### renderProfileForQuality

- **Kind**: `function`
- **Signature**: `(authored: RenderProfile | undefined, groups: RenderQualityGroups, limits?: RenderQualityLimits) => RenderProfile`
- **Summary**: The native profile is derived from current author inputs, never the preceding tier.

### renderProfileForRequirements

- **Kind**: `function`
- **Signature**: `(requirements: RenderingRequirements) => RenderProfile`

### RenderPublication

- **Kind**: `interface`
- **Signature**: `interface RenderPublication { materials; retiredMaterials; revision; base; baseline; time; sampleTimeSeconds; temporalReset, … (+22) }`
- **Summary**: One publication as its source prepared it and its receiver decoded it.

| Member | Required | Type |
|---|---|---|
| `materials` | yes | `readonly { readonly id: number; readonly value: MaterialSnapshot; }[]` |
| `retiredMaterials` | yes | `readonly number[]` |
| `revision` | yes | `number` |
| `base` | yes | `number` |
| `baseline` | yes | `boolean` |
| `time` | yes | `TimeResource` |
| `sampleTimeSeconds` | yes | `number` |
| `temporalReset` | yes | `boolean` |
| `transparentSort` | yes | `TransparentSortConfig` |
| `metadata` | yes | `RenderPublicationMetadata` |
| `templates` | yes | `readonly RenderPublicationTemplate[]` |
| `canvasFrames` | no | `readonly PublishedCanvasFrame[]` |
| `videoFrames` | yes | `readonly { readonly entity: number; readonly clip: number; readonly frame: VideoFrame; }[]` |
| `targets` | yes | `readonly PublishedRenderTarget[]` |
| `targetSources` | yes | `readonly PublishedRenderTargetSource[]` |
| `features` | yes | `readonly { readonly identity: string; readonly data: unknown; readonly failure?: RenderFeatureSourc…` |
| `surfaceDynamicInputs` | no | `readonly PublishedSurfaceDynamicInput[]` |
| `drawParameters` | no | `PublishedDrawParameters \| undefined` |
| `programs` | yes | `readonly ( \| { readonly key: string; readonly shader: MaterialShaderEntry; readonly artifact?: Mate…` |
| `upserts` | yes | `Uint32Array` |
| `removed` | yes | `Uint32Array` |
| `retiredJoints` | yes | `Uint32Array` |
| `transformEntities` | yes | `Uint32Array` |
| `transforms` | yes | `Float32Array` |
| `assets` | yes | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `preparedAssets` | no | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `assetVersions` | no | `readonly ({ readonly handle: number; readonly revision: number; } & ( \| { readonly value: Asset; re…` |
| `retiredAssetVersions` | no | `readonly { readonly handle: number; readonly revision: number }[]` |
| `assetPatches` | yes | `readonly PublishedAssetPatch[]` |
| `retiredAssets` | yes | `readonly number[]` |

### renderPublicationAssetTransfers

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => ArrayBuffer[]`
- **Summary**: Mesh copies stay with the receiver; only the record is recycled.

### renderPublicationBytes

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => { readonly columns: number; readonly assets: number; }`
- **Summary**: Bytes one publication carries across the Worker boundary: the logical record and draw parameter columns, plus transferred asset buffers.

### RenderPublicationCandidate

- **Kind**: `interface`
- **Signature**: `interface RenderPublicationCandidate { packet; message; observation?; accept; discard }`

| Member | Required | Type |
|---|---|---|
| `packet` | yes | `RenderPublication` |
| `message` | yes | `RenderPublicationMessage` |
| `observation` | no | `SourcePreparationObservation` |
| `accept` | yes | `() => void` |
| `discard` | yes | `() => void` |

### RenderPublicationError

- **Kind**: `class`
- **Signature**: `class RenderPublicationError`

### RenderPublicationIdentity

- **Kind**: `interface`
- **Signature**: `interface RenderPublicationIdentity { source; epoch }`
- **Summary**: Chosen by App before creating the receiver; never inferred from the first packet.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `epoch` | yes | `number` |

### RenderPublicationMessage

- **Kind**: `interface`
- **Signature**: `interface RenderPublicationMessage { revision; record; side? }`
- **Summary**: What crosses the Worker boundary and what a Renderer draws.

| Member | Required | Type |
|---|---|---|
| `revision` | yes | `number` |
| `record` | yes | `ArrayBuffer` |
| `side` | no | `RenderPublicationSide` |

### renderPublicationSendTransfers

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => ArrayBuffer[]`
- **Summary**: Owned buffers for the source-to-render handoff.

### RenderPublicationSide

- **Kind**: `type`
- **Signature**: `type RenderPublicationSide = { readonly [K in SideKey]?: RenderPublication[K]; } & { readonly drawParameters?: RenderPublication['drawParameters']; readonly metadata?: Partial<RenderPublicationMetada…`
- **Summary**: Low-frequency rows, each present only when non-empty.

### RenderPublicationTargetOwner

- **Kind**: `class`
- **Signature**: `class RenderPublicationTargetOwner { snapshot(), dispose() }`

### renderPublicationTransfers

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => ArrayBuffer[]`
- **Summary**: The record returns to its publisher with the frame completion.

### RenderQualityBudgets

- **Kind**: `interface`
- **Signature**: `interface RenderQualityBudgets { resolutionScale; shadowMapSize; shadowCascades; ambientOcclusion; ssr; cloudSampleScale; cloudShadowSamples }`
- **Summary**: Concrete, immutable budgets consumed by extraction, graph and shader owners.

| Member | Required | Type |
|---|---|---|
| `resolutionScale` | yes | `number` |
| `shadowMapSize` | yes | `number` |
| `shadowCascades` | yes | `number` |
| `ambientOcclusion` | yes | `{ readonly quality: RenderQualityLevel; readonly resolutionScale: number; }` |
| `ssr` | yes | `{ readonly quality?: RenderQualityLevel; readonly resolutionScale: 0.5 \| 1; readonly hizIterations:…` |
| `cloudSampleScale` | yes | `number` |
| `cloudShadowSamples` | yes | `number` |

### RenderQualityGroups

- **Kind**: `interface`
- **Signature**: `interface RenderQualityGroups { resolution; shadows; ambientOcclusion; reflections; globalIllumination; volumetrics; textures; shading }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `RenderQualityLevel` |
| `shadows` | yes | `RenderQualityLevel` |
| `ambientOcclusion` | yes | `RenderQualityLevel` |
| `reflections` | yes | `RenderQualityLevel` |
| `globalIllumination` | yes | `RenderQualityLevel` |
| `volumetrics` | yes | `RenderQualityLevel` |
| `textures` | yes | `RenderQualityLevel` |
| `shading` | yes | `RenderQualityLevel` |

### RenderQualityLevel

- **Kind**: `type`
- **Signature**: `type RenderQualityLevel = 'low' | 'medium' | 'high'`

### RenderQualityLimits

- **Kind**: `type`
- **Signature**: `type RenderQualityLimits = Partial< Omit<RenderQualityBudgets, 'ambientOcclusion' | 'ssr'> > & { readonly ambientOcclusion?: Partial<RenderQualityBudgets['ambientOcclusion']>; readonly ssr?: Partial<…`
- **Summary**: Explicit project/device ceilings, composed with tier budgets using the stricter value.

### RenderResult

- **Kind**: `type`
- **Signature**: `type RenderResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`

### RenderSceneBounds

- **Kind**: `interface`
- **Signature**: `interface RenderSceneBounds { min; max }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `readonly [number, number, number]` |
| `max` | yes | `readonly [number, number, number]` |

### RenderTarget

- **Kind**: `interface`
- **Signature**: `interface RenderTarget { [RenderTargetBrand] }`
- **Summary**: Opaque logical target lease owned by one Renderer.

| Member | Required | Type |
|---|---|---|
| `[RenderTargetBrand]` | yes | `'RenderTarget'` |

### RenderTargetAdmissionLimits

- **Kind**: `interface`
- **Signature**: `interface RenderTargetAdmissionLimits { maxTextureDimension2D; maxTextureDimension3D; maxTextureArrayLayers; maxBytesPerTarget; renderableFormats; sampleCounts; depthFormats }`

| Member | Required | Type |
|---|---|---|
| `maxTextureDimension2D` | yes | `number` |
| `maxTextureDimension3D` | yes | `number` |
| `maxTextureArrayLayers` | yes | `number` |
| `maxBytesPerTarget` | yes | `number` |
| `renderableFormats` | yes | `readonly RenderTargetFormat[]` |
| `sampleCounts` | yes | `readonly RenderTargetSampleCount[]` |
| `depthFormats` | yes | `readonly RenderTargetDepthFormat[]` |

### RenderTargetAuthoring

- **Kind**: `type`
- **Signature**: `type RenderTargetAuthoring = Pick< RenderTargetHost, | 'createRenderTarget' | 'resizeRenderTarget' | 'createRenderTargetTextureSource' | 'destroyRenderTarget' >`
- **Summary**: Author descriptions synchronously; the consuming Renderer owns physical resources.

### RenderTargetCapabilityMissingDetail

- **Kind**: `interface`
- **Signature**: `interface RenderTargetCapabilityMissingDetail { operation; requested; capability; actual }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `'create' \| 'resize' \| 'source' \| 'readback'` |
| `requested` | yes | `string` |
| `capability` | yes | `string` |
| `actual` | yes | `string` |

### RenderTargetDepthFormat

- **Kind**: `type`
- **Signature**: `type RenderTargetDepthFormat = | 'depth24plus-stencil8' | 'depth32float-stencil8' | 'depth32float'`

### RenderTargetDescriptor

- **Kind**: `type`
- **Signature**: `type RenderTargetDescriptor = | (RenderTargetDescriptorFacts & { readonly shape: '2d' | 'cube'; readonly depthOrArrayLayers?: never; }) | (RenderTargetDescriptorFacts & { readonly shape: RenderTarget…`
- **Summary**: Target descriptor.

### RenderTargetDescriptorInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface RenderTargetDescriptorInvalidDetail { field; value; expected }`

| Member | Required | Type |
|---|---|---|
| `field` | yes | `string` |
| `value` | yes | `unknown` |
| `expected` | yes | `string` |

### RenderTargetEnvironment

- **Kind**: `component`
- **Signature**: `Component<"RenderTargetEnvironment", { readonly source: "shared<RenderTargetEnvironmentSource>"; }>`
- **Summary**: Attach a retained native environment source to the Skylight entity.

### RenderTargetEnvironmentCapture

- **Kind**: `interface`
- **Signature**: `interface RenderTargetEnvironmentCapture { prepareFace; onFaceSubmitted?; blurSigma? }`

| Member | Required | Type |
|---|---|---|
| `prepareFace` | yes | `( layer: number, ) => RenderTargetEnvironmentFace \| Promise<RenderTargetEnvironmentFace>` |
| `onFaceSubmitted` | no | `(layer: number, receipt: FrameReceipt) => void` |
| `blurSigma` | no | `number \| undefined` |

### RenderTargetEnvironmentFace

- **Kind**: `type`
- **Signature**: `type RenderTargetEnvironmentFace = Omit< Extract<RenderFrameInput, { source: RenderWorldLease }>, 'targetWrite' > & Pick<RenderTargetWrite, 'clearColor' | 'clearDepth' | 'clearStencil'>`

### RenderTargetEnvironmentLease

- **Kind**: `interface`
- **Signature**: `interface RenderTargetEnvironmentLease { source; release }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `RenderTargetEnvironmentSource` |
| `release` | yes | `() => RenderResult<void, RenderError>` |

### RenderTargetEnvironmentSource

- **Kind**: `interface`
- **Signature**: `interface RenderTargetEnvironmentSource { kind }`
- **Summary**: Renderer-local, already-filtered radiance; no portable GPU handles.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'render-target-environment'` |

### RenderTargetFormat

- **Kind**: `type`
- **Signature**: `type RenderTargetFormat = | 'rgba16float' | 'rgba8unorm' | 'rgba8unorm-srgb' | 'r8unorm' | 'rg8unorm' | 'r16float' | 'rg16float' | 'r32float' | 'rg32float' | 'rgba32float'`

### renderTargetLayerCount

- **Kind**: `function`
- **Signature**: `(descriptor: RenderTargetDescriptor) => number`
- **Summary**: Writable layer count: array layers for `2d`/`cube`/`2d-array`, depth slices for `3d`.

### RenderTargetLayeredShape

- **Kind**: `type`
- **Signature**: `type RenderTargetLayeredShape = '3d' | '2d-array'`
- **Summary**: Shapes whose layer count is an authored descriptor fact.

### RenderTargetLayerInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface RenderTargetLayerInvalidDetail { operation; layer; shape; layerCount }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `'write' \| 'readback'` |
| `layer` | yes | `unknown` |
| `shape` | yes | `RenderTargetShape` |
| `layerCount` | yes | `number` |

### RenderTargetMipLevels

- **Kind**: `type`
- **Signature**: `type RenderTargetMipLevels = 1 | 'full'`

### RenderTargetOperationFailedDetail

- **Kind**: `interface`
- **Signature**: `interface RenderTargetOperationFailedDetail { operation; stage; generation; cause; recovery }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `'create' \| 'resize' \| 'source' \| 'readback' \| 'destroy' \| 'recover'` |
| `stage` | yes | `'allocation' \| 'compile' \| 'write' \| 'submit' \| 'copy' \| 'retire'` |
| `generation` | yes | `number` |
| `cause` | yes | `unknown` |
| `recovery` | yes | `'retry' \| 'recover' \| 'retain-last-known-good'` |

### RenderTargetReadbackData

- **Kind**: `interface`
- **Signature**: `interface RenderTargetReadbackData { ticket; bytes; frameId; deviceGeneration; mipLevel; layer?; bytesPerRow; byteLength }`
- **Summary**: Bytes released by observe after the ticket's matching frame completes.

| Member | Required | Type |
|---|---|---|
| `ticket` | yes | `RenderTargetReadbackTicket` |
| `bytes` | yes | `Uint8Array` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `mipLevel` | yes | `number` |
| `layer` | no | `number` |
| `bytesPerRow` | yes | `number` |
| `byteLength` | yes | `number` |

### RenderTargetReadbackRequest

- **Kind**: `interface`
- **Signature**: `interface RenderTargetReadbackRequest { mipLevel; layer? }`

| Member | Required | Type |
|---|---|---|
| `mipLevel` | yes | `number` |
| `layer` | no | `number` |

### RenderTargetReadbackTicket

- **Kind**: `interface`
- **Signature**: `interface RenderTargetReadbackTicket { [RenderTargetReadbackTicketBrand] }`
- **Summary**: One-shot readback request bound to a future matching FrameReceipt.

| Member | Required | Type |
|---|---|---|
| `[RenderTargetReadbackTicketBrand]` | yes | `'RenderTargetReadbackTicket'` |

### RenderTargetSampleCount

- **Kind**: `type`
- **Signature**: `type RenderTargetSampleCount = 1 | 4`

### RenderTargetShape

- **Kind**: `type`
- **Signature**: `type RenderTargetShape = '2d' | 'cube' | '3d' | '2d-array'`
- **Summary**: Closed target storage shapes.

### RenderTargetStateInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface RenderTargetStateInvalidDetail { operation; reason; state; generation }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `'inspect' \| 'resize' \| 'source' \| 'readback' \| 'snapshot' \| 'destroy'` |
| `reason` | yes | `RenderTargetStateInvalidReason` |
| `state` | yes | `'uninitialized' \| 'candidate' \| 'active' \| 'rebuilding' \| 'destroyed'` |
| `generation` | yes | `number` |

### RenderTargetTextureAspect

- **Kind**: `type`
- **Signature**: `type RenderTargetTextureAspect = 'color' | 'depth'`
- **Summary**: `depth` samples the depth a 2D target's last scene write left (a multisampled one's sample 0): reversed, 1 at the near plane, unfilterable, so its material parameter declares `sampleType: 'unfilterabl

### RenderTargetTextureSource

- **Kind**: `interface`
- **Signature**: `interface RenderTargetTextureSource { source }`
- **Summary**: Renderer-local runtime material source; it is not an asset handle.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'target'` |

### RenderTargetTextureSourceOptions

- **Kind**: `interface`
- **Signature**: `interface RenderTargetTextureSourceOptions { aspect; dimension; mipLevel; mipLevels? }`

| Member | Required | Type |
|---|---|---|
| `aspect` | yes | `RenderTargetTextureAspect` |
| `dimension` | yes | `RenderTargetShape` |
| `mipLevel` | yes | `number` |
| `mipLevels` | no | `'chain'` |

### RenderTargetWrite

- **Kind**: `interface`
- **Signature**: `interface RenderTargetWrite { target; layer?; mipLevel?; clearColor; clearDepth; clearStencil; clearOnly?; viewport?, … (+2) }`
- **Summary**: An explicit ordered HDR write through the existing capture graph.

| Member | Required | Type |
|---|---|---|
| `target` | yes | `RenderTarget` |
| `layer` | no | `number` |
| `mipLevel` | no | `number` |
| `clearColor` | yes | `boolean` |
| `clearDepth` | yes | `boolean` |
| `clearStencil` | yes | `boolean` |
| `clearOnly` | no | `boolean` |
| `viewport` | no | `readonly [number, number, number, number]` |
| `scissor` | no | `readonly [number, number, number, number]` |
| `generateMipmaps` | no | `boolean` |

### RenderWorldLease

- **Kind**: `type`
- **Signature**: `type RenderWorldLease = RenderReadLease`
- **Summary**: The only World data boundary accepted by the M6 renderer contract.

### resolveBakeData

- **Kind**: `function`
- **Signature**: `(records: readonly BakeDataRecord[], current: (key: BakeDataKey) => BakeFingerprintInput | undefined) => BakeDataResolution`
- **Summary**: Accept baked records whose fingerprint matches `current(key)`.

### resolveDepthOfFieldParams

- **Kind**: `function`
- **Signature**: `(input: Partial<DepthOfFieldData> | undefined, camera?: DepthOfFieldCameraInput) => Result<DepthOfFieldParams | undefined, DepthOfFieldValidationError>`

### resolveDiffuseGiTier

- **Kind**: `function`
- **Signature**: `(tier: DiffuseGiTier, scene: DiffuseGiTierScene, caps: DiffuseGiTierCaps) => Result<DiffuseGiTierResolution, RayReferenceError>`
- **Summary**: Resolves one quality tier against device capabilities.

### resolveEntityMaterialHandles

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => number[]`
- **Summary**: The material handles the renderer draws an entity with, one per mesh material slot: a valid `MeshRenderer.materials` override, else the mesh slot's default material, else 0 (the engine default).

### resolveIntegratedVolumeConsumer

- **Kind**: `function`
- **Signature**: `(resource: IntegratedVolumeResource, consumer: VolumeConsumer) => { readonly consumer: VolumeConsumer; readonly resource: IntegratedVolumeResource; }`

### resolveLensEffects

- **Kind**: `function`
- **Signature**: `(input: LensEffectsData | undefined) => Result<LensEffectsSnapshot | undefined, LensEffectsInvalidParameterError>`
- **Summary**: Validate before graph admission; omitted and all-zero effects have no work.

### resolveLensFlare

- **Kind**: `function`
- **Signature**: `(input: LensFlareData | undefined) => Result<LensFlareSnapshot | undefined, LensFlareInvalidParameterError>`
- **Summary**: Validate before graph admission; zero intensity or no live ghost has no work.

### resolveLightShafts

- **Kind**: `function`
- **Signature**: `(input: LightShaftsData | undefined) => Result<LightShaftsSnapshot | undefined, LightShaftsInvalidParameterError>`
- **Summary**: Validate before graph admission; zero intensity or a black tint has no work.

### resolveMotionBlurParams

- **Kind**: `function`
- **Signature**: `(input: Partial<MotionBlurParams> | undefined) => Result<MotionBlurParams | undefined, MotionBlurValidationError>`

### resolveOutline

- **Kind**: `function`
- **Signature**: `(input: OutlineData | undefined) => Result<OutlineSnapshot | undefined, OutlineInvalidParameterError>`

### resolvePunctualShadowFarPlane

- **Kind**: `function`
- **Signature**: `(range: number, nearPlane: number, fallback: number) => Result<number, ShadowInvalidConfigError>`
- **Summary**: Three light.distance selects the shadow far plane; unlimited lights use camera.far.

### resolveRenderQualityBudgets

- **Kind**: `function`
- **Signature**: `(groups: RenderQualityGroups, limits?: RenderQualityLimits) => RenderQualityBudgets`

### resolveSelectedVolumetricLight

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => VolumetricFogLightResolution`
- **Summary**: Resolve the required VolumetricFog.light reference in its owning World.

### resolveSingleLayerMediumBackground

- **Kind**: `function`
- **Signature**: `(input: SingleLayerMediumBackgroundInput) => SingleLayerMediumBackgroundResolution`
- **Summary**: Resolve paired color/depth input with front, shore, edge, and sky-miss reasons.

### resolveSsrAdmissionGeneration

- **Kind**: `function`
- **Signature**: `(previousGeneration: number | undefined, nextGeneration: number | undefined) => { readonly changed: boolean; readonly generation: number | undefined; }`
- **Summary**: Projects the admission decision into the existing temporal reset seam.

### resolveVisibility

- **Kind**: `function`
- **Signature**: `(world: World, hierarchy?: SceneHierarchySnapshot) => VisibilitySnapshot`
- **Summary**: Resolve author intent against the scene-owned valid parent projection.

### resolveVisibleSurface

- **Kind**: `function`
- **Signature**: `(projection: Pick<VisibleSurfaceProjection, "records">, row: number, primitive: number) => Result<VisibleSurfaceIdentity | undefined, RhiError>`
- **Summary**: Debug/reference decode of the same row the GPU consumes; no triangle search.

### resolveVolumetricFogLightPair

- **Kind**: `function`
- **Signature**: `(world: World, point: EntityHandle, spot: EntityHandle) => VolumetricFogLightPairResolution`
- **Summary**: Resolve the narrow official Point+Spot pair without creating a light owner.

### ResourceInvalidValueError

- **Kind**: `class`
- **Signature**: `class ResourceInvalidValueError`

### RhiBackendInstrumentation

- **Kind**: `interface`
- **Signature**: `interface RhiBackendInstrumentation { resolvePipelineReference?; isCaptureGenerationCurrent?; resolveSurfaceDevice?; beforeSubmit?; deviceLost?; onFrameBoundary?; onDeviceLost? }`
- **Summary**: Optional host hooks for recorder and device-lifecycle capabilities.

| Member | Required | Type |
|---|---|---|
| `resolvePipelineReference` | no | `( device: RhiDevice, pipeline: RenderPipeline, ) => RecordedPipelineReference \| undefined` |
| `isCaptureGenerationCurrent` | no | `(generation: number) => boolean` |
| `resolveSurfaceDevice` | no | `(device: RhiDevice) => Result<RhiDevice, RhiError>` |
| `beforeSubmit` | no | `(device: RhiDevice) => RhiError \| undefined` |
| `deviceLost` | no | `(device: RhiDevice) => RhiDevice['lost']` |
| `onFrameBoundary` | no | `() => void` |
| `onDeviceLost` | no | `() => void` |

### samplerContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<SamplerAsset, "sampler">`

### SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_DESCRIPTOR

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly schema: "forgeax::scene-data::standard-gbuffer-normal-v2"; readonly format: "rg32uint"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly space: "world"; rea…`
- **Summary**: Complete Deferred normal/roughness/AO with explicit GBuffer coverage.

### SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax::scene-data::standard-gbuffer-normal-v2"`

### SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_DESCRIPTOR

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly schema: "forgeax::scene-data::standard-surface-depth-v1"; readonly format: "depth32float-stencil8"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly space: …`
- **Summary**: Current-view Standard device depth paired with the surface-normal schema.

### SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax::scene-data::standard-surface-depth-v1"`

### SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_DESCRIPTOR

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly schema: "forgeax::scene-data::standard-surface-normal-v1"; readonly format: "r32uint"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly space: "world"; read…`
- **Summary**: Current-view Standard surface normal retained for AO and material consumers.

### SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax::scene-data::standard-surface-normal-v1"`

### SCENE_DATA_TEMPORAL_V1_DESCRIPTOR

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly schema: "forgeax::scene-data::temporal-v1"; readonly format: "rgba16float"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly clearValue: readonly [0, 0, -1,…`

### SCENE_DATA_TEMPORAL_V1_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax::scene-data::temporal-v1"`
- **Summary**: The closed semantic schema namespace published by the render owner.

### SceneDataAvailability

- **Kind**: `type`
- **Signature**: `type SceneDataAvailability = | { readonly status: 'available'; readonly completeness: 'exact' | 'exact-with-reactive-fallback'; } | { readonly status: 'unavailable'; readonly reason: | 'capability-mi…`

### SceneDataCatalog

- **Kind**: `interface`
- **Signature**: `interface SceneDataCatalog { schema; generation; viewIdentity; deviceGeneration; surfaceAdmissionIdentity; planIdentity; availability; require, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `typeof SCENE_DATA_TEMPORAL_V1_SCHEMA` |
| `generation` | yes | `number` |
| `viewIdentity` | yes | `string` |
| `deviceGeneration` | yes | `number` |
| `surfaceAdmissionIdentity` | yes | `string \| undefined` |
| `planIdentity` | yes | `string` |
| `availability` | yes | `SceneDataAvailability` |
| `require` | yes | `(schema: Schema) => SceneDataTarget<Schema>` |
| `validate` | yes | `(target: SceneDataTarget, generation?: number) => Result<SceneDataTarget, RenderError>` |
| `availabilityFor` | yes | `(schema: SceneDataSchemaId) => SceneDataAvailability` |
| `inspect` | yes | `(schema?: SceneDataSchemaId) => SceneDataInspection` |

### SceneDataCatalogOptions

- **Kind**: `interface`
- **Signature**: `interface SceneDataCatalogOptions { featureIdentity; viewIdentity?; deviceGeneration?; generation; planIdentity; lane?; rgba16floatRenderable; producerPresent?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `featureIdentity` | yes | `string` |
| `viewIdentity` | no | `string` |
| `deviceGeneration` | no | `number` |
| `generation` | yes | `number` |
| `planIdentity` | yes | `string` |
| `lane` | no | `SceneDataLane` |
| `rgba16floatRenderable` | yes | `boolean` |
| `producerPresent` | no | `boolean` |
| `coverageComplete` | no | `boolean` |
| `recovering` | no | `boolean` |
| `reactiveFallback` | no | `boolean` |
| `missingContributorIds` | no | `readonly string[]` |
| `surfaceAdmission` | no | `StandardSceneSurfaceAdmission` |
| `surfaceAdmissionRevision` | no | `number` |

### SceneDataInspection

- **Kind**: `interface`
- **Signature**: `interface SceneDataInspection { schema; status; generation; planIdentity; viewIdentity; lane; completeness?; reason?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `SceneDataSchemaId` |
| `status` | yes | `SceneDataAvailability['status']` |
| `generation` | yes | `number` |
| `planIdentity` | yes | `string` |
| `viewIdentity` | yes | `string` |
| `lane` | yes | `SceneDataLane` |
| `completeness` | no | `'exact' \| 'exact-with-reactive-fallback'` |
| `reason` | no | `Exclude<SceneDataAvailability, { status: 'available' }>['reason']` |
| `missingContributorIds` | yes | `readonly string[]` |
| `omittedMissingContributorCount` | yes | `number` |

### SceneDataLane

- **Kind**: `type`
- **Signature**: `type SceneDataLane = 'direct' | 'clustered' | 'cpu-webgl2'`

### SceneDataSchemaId

- **Kind**: `type`
- **Signature**: `type SceneDataSchemaId = | typeof SCENE_DATA_TEMPORAL_V1_SCHEMA | typeof SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA | typeof SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_SCHEMA | typeof SCENE_DATA_STANDAR…`

### SceneDataStandardGBufferNormalV2Descriptor

- **Kind**: `type`
- **Signature**: `type SceneDataStandardGBufferNormalV2Descriptor = typeof SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_DESCRIPTOR`

### SceneDataStandardSurfaceDepthV1Descriptor

- **Kind**: `type`
- **Signature**: `type SceneDataStandardSurfaceDepthV1Descriptor = typeof SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_DESCRIPTOR`

### SceneDataStandardSurfaceNormalV1Descriptor

- **Kind**: `type`
- **Signature**: `type SceneDataStandardSurfaceNormalV1Descriptor = typeof SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_DESCRIPTOR`

### SceneDataTarget

- **Kind**: `type`
- **Signature**: `type SceneDataTarget = Schema extends SceneDataSchemaId ? SceneDataTargetBase<Schema> & DescriptorTargetFields<SceneDataDescriptorMap[Schema]> : never`
- **Summary**: Opaque, sampled-read-only semantic data token.

### SceneDataTemporalV1Descriptor

- **Kind**: `type`
- **Signature**: `type SceneDataTemporalV1Descriptor = typeof SCENE_DATA_TEMPORAL_V1_DESCRIPTOR`

### SceneDataUnavailableDetail

- **Kind**: `interface`
- **Signature**: `interface SceneDataUnavailableDetail { featureIdentity; schema; lane; reason; missingContributorIds; missingContributors?; omittedMissingContributorCount; recovery }`

| Member | Required | Type |
|---|---|---|
| `featureIdentity` | yes | `string` |
| `schema` | yes | `SceneDataSchemaId` |
| `lane` | yes | `SceneDataLane` |
| `reason` | yes | `SceneDataUnavailableReason` |
| `missingContributorIds` | yes | `readonly string[]` |
| `missingContributors` | no | `readonly StandardSceneDataMissingContributor[]` |
| `omittedMissingContributorCount` | yes | `number` |
| `recovery` | yes | `'enable-capability' \| 'next-frame' \| 'renderer-recover'` |

### SceneDataUnavailableError

- **Kind**: `class`
- **Signature**: `class SceneDataUnavailableError`

### SceneDataUnavailableReason

- **Kind**: `type`
- **Signature**: `type SceneDataUnavailableReason = | 'capability-missing' | 'producer-missing' | 'coverage-incomplete' | 'renderer-recovering'`

### SceneInstance

- **Kind**: `component`
- **Signature**: `Component<"SceneInstance", { readonly source: "asset<scene>"; readonly mapping: "array<entity>"; readonly state: "unique<SceneInstanceState>"; }>`
- **Summary**: SceneInstance ECS component — synthetic root entity payload for one materialised SceneAsset (instance == entity carrying SceneInstance, charter P4).

### SceneSdfUnavailableError

- **Kind**: `class`
- **Signature**: `class SceneSdfUnavailableError`

### SceneSdfUnavailableReason

- **Kind**: `type`
- **Signature**: `type SceneSdfUnavailableReason = | 'invalid-range' | 'missing-source' | 'missing-field' | 'invalid-field' | 'unsupported-geometry' | 'budget' | 'capability' | 'preparing'`

### ScreenSpaceReflection

- **Kind**: `component`
- **Signature**: `Component<"ScreenSpaceReflection", { readonly maxDistance: "f32"; readonly thickness: "f32"; readonly maxRoughness: "f32"; }>`
- **Summary**: Schema-derived ScreenSpaceReflection authoring data.

### ScreenSpaceReflectionData

- **Kind**: `type`
- **Signature**: `type ScreenSpaceReflectionData = ShapeOf<SchemaOf<typeof ScreenSpaceReflection>>`

### selectReflectionProbe

- **Kind**: `function`
- **Signature**: `(facts: readonly ReflectionProbeFact[], primitiveCenter: readonly [number, number, number]) => ReflectionProbeSelectionResult`

### serializeLodOcclusionInspection

- **Kind**: `function`
- **Signature**: `(inspection: LodOcclusionInspection) => string`

### serializeSsrSpatialInspection

- **Kind**: `function`
- **Signature**: `(inspection: SsrSpatialInspection) => string`

### setActiveCamera

- **Kind**: `function`
- **Signature**: `(world: World, entity: number, viewEntity?: number) => void`
- **Summary**: Write the world's `ActiveCamera` resource (idempotent last-write-wins via `world.insertResource`).

### setRenderAblation

- **Kind**: `function`
- **Signature**: `(ablation: RenderAblation | undefined) => Result<RenderAblation | undefined, RenderAblationInvalidError>`
- **Summary**: Validate and install an ablation; undefined or an empty object clears it.

### ShadingModel

- **Kind**: `type`
- **Signature**: `type ShadingModel = SurfaceMaterialOptions['shadingModel']`

### SHADOW_ATLAS_DEFAULT_FACE_SIZE

- **Kind**: `const`
- **Signature**: `512`
- **Summary**: Default per-face square size in pixels.

### SHADOW_ATLAS_DEFAULT_LAYERS

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Default cube layer count.

### ShadowAtlas

- **Kind**: `class`
- **Signature**: `class ShadowAtlas { isAllocated(), ensure(), getAtlasView(), getComparisonSampler(), getTexture(), faceView(), dispose() }`
- **Summary**: Cube-array depth atlas for point-light shadows.

### ShadowCacheStatistics

- **Kind**: `interface`
- **Signature**: `interface ShadowCacheStatistics { decisions; hits; rebuilds; drawCount; invalidations }`
- **Summary**: Committed decisions since this view first appeared in the active roster.

| Member | Required | Type |
|---|---|---|
| `decisions` | yes | `number` |
| `hits` | yes | `number` |
| `rebuilds` | yes | `number` |
| `drawCount` | yes | `number` |
| `invalidations` | yes | `Readonly<Partial<Record<ShadowViewInvalidationReason, number>>>` |

### ShadowParticipation

- **Kind**: `component`
- **Signature**: `Component<"ShadowParticipation", { readonly channels: "f64"; readonly cast: "bool"; readonly receive: "bool"; }>`
- **Summary**: Per-entity shadow participation for one MeshRenderer, independent of its materials.

### ShadowRasterInspection

- **Kind**: `interface`
- **Signature**: `interface ShadowRasterInspection { passCount; drawCount; views }`
- **Summary**: Shadow raster work of the last submitted frame.

| Member | Required | Type |
|---|---|---|
| `passCount` | yes | `number` |
| `drawCount` | yes | `number` |
| `views` | yes | `readonly ShadowRasterViewInspection[]` |

### ShadowRasterViewInspection

- **Kind**: `interface`
- **Signature**: `interface ShadowRasterViewInspection { statistics; drawCount; texelCulled?; cameraCulled?; dirtyRectCount? }`
- **Summary**: One shadow view decision of the last submitted frame.

| Member | Required | Type |
|---|---|---|
| `statistics` | yes | `ShadowCacheStatistics` |
| `drawCount` | yes | `number` |
| `texelCulled` | no | `number` |
| `cameraCulled` | no | `number` |
| `dirtyRectCount` | no | `number` |

### ShadowViewIdentity

- **Kind**: `interface`
- **Signature**: `interface ShadowViewIdentity { kind; index; face?; terrainReceiver?; layer? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `ShadowViewKind` |
| `index` | yes | `number` |
| `face` | no | `number` |
| `terrainReceiver` | no | `TerrainShadowReceiver` |
| `layer` | no | `'static'` |

### ShadowViewInvalidationReason

- **Kind**: `type`
- **Signature**: `type ShadowViewInvalidationReason = | 'graph-compiled' | 'feature-draws' | 'uncached' | 'first-publication' | 'submit-aborted' | 'artifact-changed' | 'skin-task-demand' | 'view-clipping-changed' | 's…`
- **Summary**: Why a shadow view rastered instead of reusing its retained layer.

### ShadowViewKind

- **Kind**: `type`
- **Signature**: `type ShadowViewKind = 'directional' | 'point' | 'spot'`

### ShadowWorkloadCommands

- **Kind**: `interface`
- **Signature**: `interface ShadowWorkloadCommands { directDraws; directIndexedDraws; indirectDraws; indexedIndirectDraws; bundleCalls; knownBundleIndirectDraws; knownBundleIndexedIndirectDraws; directVertexInstances, … (+1) }`
- **Summary**: CPU commands successfully encoded by one submitted shadow raster pass.

| Member | Required | Type |
|---|---|---|
| `directDraws` | yes | `number` |
| `directIndexedDraws` | yes | `number` |
| `indirectDraws` | yes | `number` |
| `indexedIndirectDraws` | yes | `number` |
| `bundleCalls` | yes | `number` |
| `knownBundleIndirectDraws` | yes | `number` |
| `knownBundleIndexedIndirectDraws` | yes | `number` |
| `directVertexInstances` | yes | `number \| null` |
| `directIndexInstances` | yes | `number \| null` |

### ShadowWorkloadObservation

- **Kind**: `interface`
- **Signature**: `interface ShadowWorkloadObservation { status; reason?; scope; views }`
- **Summary**: Frozen at successful submission, never reconstructed from latest inspection.

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'complete' \| 'unavailable'` |
| `reason` | no | `'ui-only' \| 'view-not-captured' \| 'held-view' \| 'observation-budget'` |
| `scope` | yes | `'display-views'` |
| `views` | yes | `readonly { readonly viewKey: string; readonly viewId: number; readonly attachmentId: string; readon…` |

### ShadowWorkloadPass

- **Kind**: `interface`
- **Signature**: `interface ShadowWorkloadPass { passName; commands; indirectActual; bundleContents; lastCullingObservation? }`

| Member | Required | Type |
|---|---|---|
| `passName` | yes | `string \| null` |
| `commands` | yes | `ShadowWorkloadCommands` |
| `indirectActual` | yes | `'unobserved'` |
| `bundleContents` | yes | `'unobserved'` |
| `lastCullingObservation` | no | `GpuDrivenCullingObservation` |

### signedDepthOfFieldCoC

- **Kind**: `function`
- **Signature**: `(params: Pick<DepthOfFieldParams, "focalLength" | "sensorHeight" | "fStop" | "focusDistance"> & Partial<Pick<DepthOfFieldParams, "maxRadiusPixels">>, viewDepth: number, outputHeight: number) => number`
- **Summary**: Signed thin-lens circle-of-confusion radius in final output pixels.

### SINGLE_LAYER_MEDIUM_SURFACE_EXAMPLE

- **Kind**: `const`
- **Signature**: `{ readonly kind: "material"; readonly surface: { readonly model: "single-layer-medium"; readonly module: "game::water_surface_a"; readonly dynamicInput: { readonly name: "waterEvents"; readonly field…`
- **Summary**: A public root asset showing the model declaration and its bounded input.

### SINGLE_LAYER_MEDIUM_SURFACE_EXAMPLES

- **Kind**: `const`
- **Signature**: `readonly [{ readonly module: "game::water_surface_a"; readonly source: "#define_import_path game::water_surface_a\n#import forgeax_material::single_layer_medium_surface_v1::{SingleLayerMediumSurfaceI…`
- **Summary**: Two different imported Surface implementations consuming one model ABI.

### SingleLayerMediumBackgroundCandidate

- **Kind**: `interface`
- **Signature**: `interface SingleLayerMediumBackgroundCandidate { color; depthMeters; uv }`

| Member | Required | Type |
|---|---|---|
| `color` | yes | `Color3` |
| `depthMeters` | yes | `number` |
| `uv` | yes | `Uv2` |

### SingleLayerMediumBackgroundInput

- **Kind**: `interface`
- **Signature**: `interface SingleLayerMediumBackgroundInput { original; refracted?; environment?; surfaceDepthMeters; maxDistanceMeters; depthToleranceMeters? }`

| Member | Required | Type |
|---|---|---|
| `original` | yes | `SingleLayerMediumBackgroundCandidate` |
| `refracted` | no | `SingleLayerMediumBackgroundCandidate` |
| `environment` | no | `Color3` |
| `surfaceDepthMeters` | yes | `number` |
| `maxDistanceMeters` | yes | `number` |
| `depthToleranceMeters` | no | `number` |

### SingleLayerMediumBackgroundReason

- **Kind**: `type`
- **Signature**: `type SingleLayerMediumBackgroundReason = 'front' | 'shore' | 'edge' | 'sky-miss'`

### SingleLayerMediumBackgroundResolution

- **Kind**: `interface`
- **Signature**: `interface SingleLayerMediumBackgroundResolution { source; reason?; candidate; color; distanceMeters }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'refracted' \| 'unrefracted' \| 'environment'` |
| `reason` | no | `SingleLayerMediumBackgroundReason` |
| `candidate` | yes | `SingleLayerMediumBackgroundCandidate \| undefined` |
| `color` | yes | `Color3` |
| `distanceMeters` | yes | `number` |

### SingleLayerMediumCoefficients

- **Kind**: `interface`
- **Signature**: `interface SingleLayerMediumCoefficients { absorption; scattering; ior; phaseG? }`

| Member | Required | Type |
|---|---|---|
| `absorption` | yes | `MediumVector3` |
| `scattering` | yes | `MediumVector3` |
| `ior` | yes | `number` |
| `phaseG` | no | `number` |

### SingleLayerMediumOptics

- **Kind**: `interface`
- **Signature**: `interface SingleLayerMediumOptics { sigmaT; transmittance; singleScatter; reflectance; transmissionWeight; phase; distanceMeters }`

| Member | Required | Type |
|---|---|---|
| `sigmaT` | yes | `MediumVector3` |
| `transmittance` | yes | `MediumVector3` |
| `singleScatter` | yes | `MediumVector3` |
| `reflectance` | yes | `number` |
| `transmissionWeight` | yes | `number` |
| `phase` | yes | `number` |
| `distanceMeters` | yes | `number` |

### SKYBOX_MODE_CUBEMAP

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Numeric encoding of cubemap skybox mode (schema value for `mode`).

### SkyboxBackground

- **Kind**: `component`
- **Signature**: `Component<"SkyboxBackground", { readonly equirect: "asset<equirect>"; readonly generatedEquirect: "asset<gpu-texture>"; readonly mode: "f32"; readonly rotation: "array<f32, 4>"; }>`
- **Summary**: SkyboxBackground: full-screen environment cubemap background.

### SkyboxMode

- **Kind**: `type`
- **Signature**: `type SkyboxMode = 'cubemap'`
- **Summary**: Skybox mode literal union (AC-02 narrowing surface).

### skyEnvironmentFromSun

- **Kind**: `function`
- **Signature**: `(direction: readonly [number, number, number], color: readonly [number, number, number], intensity: number) => readonly [number, number, number]`
- **Summary**: Derive a physically grounded hemisphere sky miss radiance from a directional sun (outgoing direction, linear RGB color, intensity).

### SkyGpuPassTimingGroup

- **Kind**: `type`
- **Signature**: `type SkyGpuPassTimingGroup = | { readonly status: 'ready'; readonly milliseconds: number; readonly passCount: number } | { readonly status: 'unavailable'; readonly reason: string }`

### SkyGpuPassTimingSummary

- **Kind**: `interface`
- **Signature**: `interface SkyGpuPassTimingSummary { completeSky; cloud }`

| Member | Required | Type |
|---|---|---|
| `completeSky` | yes | `SkyGpuPassTimingGroup` |
| `cloud` | yes | `SkyGpuPassTimingGroup` |

### Skylight

- **Kind**: `component`
- **Signature**: `Component<"Skylight", { readonly ambientIrradiance: "array<f32, 3>"; readonly equirect: "asset<equirect>"; readonly generatedEquirect: "asset<gpu-texture>"; readonly color: "array<f32, 3>"; readonly …`
- **Summary**: Skylight ambient environment light.

### SkylightSelection

- **Kind**: `interface`
- **Signature**: `interface SkylightSelection { kind }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'skylight'` |

### SoftBody

- **Kind**: `component`
- **Signature**: `Component<"SoftBody", { readonly asset: "asset<soft-body>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`

### softBodyPoseWriter

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`

### SortKey

- **Kind**: `component`
- **Signature**: `Component<"SortKey", { readonly value: "f32"; }>`
- **Summary**: Per-entity transparent-sort override.

### SpawnLightInvalidBoundsError

- **Kind**: `class`
- **Signature**: `class SpawnLightInvalidBoundsError`

### SpotLight

- **Kind**: `component`
- **Signature**: `Component<"SpotLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly intensity: "f32"; readonly range: "f32"; readonly decay: "f64…`
- **Summary**: Cone-restricted spot light (KHR_lights_punctual `spot` type).

### SpriteInstancesCountMismatchError

- **Kind**: `class`
- **Signature**: `class SpriteInstancesCountMismatchError`

### SpriteInstancesMutuallyExclusiveWithInstancesError

- **Kind**: `class`
- **Signature**: `class SpriteInstancesMutuallyExclusiveWithInstancesError`

### SpriteInstancesRequiresSpriteShaderError

- **Kind**: `class`
- **Signature**: `class SpriteInstancesRequiresSpriteShaderError`

### srgb

- **Kind**: `function`
- **Signature**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`
- **Summary**: Convert an explicit sRGB numeric tuple into the linear tuple factories store.

### SSR_FORMAT_PROFILE

- **Kind**: `const`
- **Signature**: `"r32float-mip-sampled-storage"`

### SSR_FORMAT_STAGES

- **Kind**: `const`
- **Signature**: `readonly ["texture-create", "mip-view", "sampled-storage-bind-group", "pipeline-bind", "finish", "submit", "completion", "readback"]`

### SsrAdmissionBudget

- **Kind**: `interface`
- **Signature**: `interface SsrAdmissionBudget { probeExecutions; resetCount; rebuildCount }`

| Member | Required | Type |
|---|---|---|
| `probeExecutions` | yes | `0 \| 1` |
| `resetCount` | yes | `0` |
| `rebuildCount` | yes | `0` |

### SsrAdmissionFailure

- **Kind**: `interface`
- **Signature**: `interface SsrAdmissionFailure { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'ssr-not-requested' \| 'ssr-reflection-fallback-unavailable' \| 'ssr-format-unavailable' \| 'ssr-tem…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<{ readonly owner: 'producer' \| 'format' \| 'temporal' \| 'consumer'; readonly action: SsrOwn…` |

### SsrAdmissionIdentity

- **Kind**: `type`
- **Signature**: `type SsrAdmissionIdentity = Readonly<{ readonly sourceHead: string; readonly sourceTree: string; readonly lockSha256: string; readonly buildSha256: string; }>`
- **Summary**: Exact build identity shared by the producer, RHI and SSR consumer.

### SsrAdmissionInput

- **Kind**: `interface`
- **Signature**: `interface SsrAdmissionInput { requested; identity; reflectionFallback?; format?; temporal?; previousGeneration? }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `boolean` |
| `identity` | yes | `SsrAdmissionIdentity` |
| `reflectionFallback` | no | `SsrReflectionFallbackReceipt` |
| `format` | no | `SsrFormatReceipt` |
| `temporal` | no | `SsrTemporalReceipt` |
| `previousGeneration` | no | `number` |

### SsrAdmissionResult

- **Kind**: `type`
- **Signature**: `type SsrAdmissionResult = { readonly identity: SsrAdmissionIdentity | undefined; readonly generation: number; readonly work: SsrAdmissionWork; readonly budget: SsrAdmissionBudget; } & ( | { readonly …`

### SsrAdmissionWork

- **Kind**: `interface`
- **Signature**: `interface SsrAdmissionWork { attachmentCount; passCount; bindingCount; resourceCount; historyCount; temporalDemand }`

| Member | Required | Type |
|---|---|---|
| `attachmentCount` | yes | `number` |
| `passCount` | yes | `number` |
| `bindingCount` | yes | `number` |
| `resourceCount` | yes | `number` |
| `historyCount` | yes | `0` |
| `temporalDemand` | yes | `0` |

### SsrCompositionInput

- **Kind**: `interface`
- **Signature**: `interface SsrCompositionInput { c; baseSpecular; screenSpecular; fallbackSpecular }`

| Member | Required | Type |
|---|---|---|
| `c` | yes | `number` |
| `baseSpecular` | yes | `SsrReflectionColor` |
| `screenSpecular` | yes | `SsrReflectionColor` |
| `fallbackSpecular` | yes | `SsrReflectionColor` |

### SsrCompositionInputError

- **Kind**: `interface`
- **Signature**: `interface SsrCompositionInputError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'ssr-composition-input-invalid'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<{ readonly field: 'c' \| 'baseSpecular' \| 'screenSpecular' \| 'fallbackSpecular'; }>` |

### SsrCompositionResult

- **Kind**: `type`
- **Signature**: `type SsrCompositionResult = Result<SsrReflectionColor, SsrCompositionInputError>`

### SsrConfigField

- **Kind**: `type`
- **Signature**: `type SsrConfigField = 'maxDistance' | 'thickness' | 'maxRoughness'`
- **Summary**: Closed authoring fields accepted by the ScreenSpaceReflection schema.

### SsrConfigInvalidError

- **Kind**: `interface`
- **Signature**: `interface SsrConfigInvalidError { code; expected; hint; detail }`
- **Summary**: Structured invalid-authoring failure; callers branch on code and detail.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'ssr-config-invalid'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly field: SsrConfigField; readonly value: number; readonly range: SsrConfigRange; }` |

### SsrConfigRange

- **Kind**: `interface`
- **Signature**: `interface SsrConfigRange { min; minInclusive; max; maxInclusive }`
- **Summary**: Dynamic finite range returned by ScreenSpaceReflection validation.

| Member | Required | Type |
|---|---|---|
| `min` | yes | `number` |
| `minInclusive` | yes | `boolean` |
| `max` | yes | `number` |
| `maxInclusive` | yes | `boolean` |

### SsrDependenciesInspection

- **Kind**: `interface`
- **Signature**: `interface SsrDependenciesInspection { status; identity; requested; reflectionFallback; format; temporal; admission; work, … (+2) }`
- **Summary**: Public renderer projection consumed by the parent SSR feature.

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'admitted' \| 'fallback-only'` |
| `identity` | yes | `SsrAdmissionIdentity \| undefined` |
| `requested` | yes | `boolean` |
| `reflectionFallback` | yes | `ReflectionFallbackReceipt \| undefined` |
| `format` | yes | `SsrFormatReceipt \| undefined` |
| `temporal` | yes | `SsrTemporalReceipt \| undefined` |
| `admission` | yes | `SsrAdmissionResult` |
| `work` | yes | `SsrAdmissionWork` |
| `budget` | yes | `SsrAdmissionBudget` |
| `failure` | yes | `SsrAdmissionFailure \| undefined` |

### SsrFormatReceipt

- **Kind**: `type`
- **Signature**: `type SsrFormatReceipt = RhiTextureFormatCapabilityReceipt & { readonly identity: SsrAdmissionIdentity; }`
- **Summary**: RHI capability receipt with the same host-supplied integration identity.

### SsrReflectionColor

- **Kind**: `type`
- **Signature**: `type SsrReflectionColor = readonly [number, number, number]`
- **Summary**: Linear HDR RGB used by the M0 composition contract.

### SsrReflectionFallbackReceipt

- **Kind**: `type`
- **Signature**: `type SsrReflectionFallbackReceipt = ReflectionFallbackReceipt & { readonly identity: SsrAdmissionIdentity; }`
- **Summary**: The admission input is the real renderer owner receipt plus the one integration identity supplied by the host.

### SsrSceneInputWithheld

- **Kind**: `interface`
- **Signature**: `interface SsrSceneInputWithheld { reason; renderableIndex?; entityKey?; materialShader?; surfaceModel? }`
- **Summary**: The first renderable and material that keep the scene inputs incomplete.

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `SsrSceneInputWithheldReason` |
| `renderableIndex` | no | `number` |
| `entityKey` | no | `number` |
| `materialShader` | no | `string` |
| `surfaceModel` | no | `string` |

### SsrSceneInputWithheldReason

- **Kind**: `type`
- **Signature**: `type SsrSceneInputWithheldReason = | 'no-renderable' | 'no-receiver' | 'writer-without-reflection-outputs' | 'writer-not-gbuffer'`
- **Summary**: Closed reasons a view's renderables withhold the SSR scene inputs.

### SsrSpatialAdmission

- **Kind**: `type`
- **Signature**: `type SsrSpatialAdmission = | (SsrSpatialAdmissionBase & { readonly status: 'not-requested' | 'requested'; readonly failure?: undefined; }) | (SsrSpatialAdmissionBase & { readonly status: 'admitted'; …`

### SsrSpatialCamera

- **Kind**: `type`
- **Signature**: `type SsrSpatialCamera = Pick< CameraSnapshot, 'projection' | 'near' | 'far' | 'screenSpaceReflection' >`
- **Summary**: The only camera fields used by the spatial admission owner.

### SsrSpatialCapabilities

- **Kind**: `interface`
- **Signature**: `interface SsrSpatialCapabilities { compute; storageTexture; rgba16floatRenderable; r32floatSampledStorage; r32floatSampledRender?; maxColorAttachments?; maxSampledTexturesPerShaderStage? }`
- **Summary**: Capability facts required by the M1 spatial path.

| Member | Required | Type |
|---|---|---|
| `compute` | yes | `boolean` |
| `storageTexture` | yes | `boolean` |
| `rgba16floatRenderable` | yes | `boolean` |
| `r32floatSampledStorage` | yes | `boolean` |
| `r32floatSampledRender` | no | `boolean` |
| `maxColorAttachments` | no | `number` |
| `maxSampledTexturesPerShaderStage` | no | `number` |

### SsrSpatialEnvironment

- **Kind**: `interface`
- **Signature**: `interface SsrSpatialEnvironment { forwardPrepass?; directOutput?; lane; inline?; m0; sceneInputs; sceneInputWithheld?; pairedMsaaSurface?, … (+4) }`
- **Summary**: Detached owner facts consumed by spatial admission.

| Member | Required | Type |
|---|---|---|
| `forwardPrepass` | no | `boolean \| undefined` |
| `directOutput` | no | `boolean \| undefined` |
| `lane` | yes | `SsrSpatialLane` |
| `inline` | no | `boolean` |
| `m0` | yes | `Pick<SsrAdmissionResult, 'status'>` |
| `sceneInputs` | yes | `boolean` |
| `sceneInputWithheld` | no | `SsrSceneInputWithheld` |
| `pairedMsaaSurface` | no | `boolean` |
| `temporal` | yes | `boolean` |
| `reflectionFallback` | yes | `boolean` |
| `capabilities` | yes | `SsrSpatialCapabilities` |
| `recovery` | no | `boolean` |

### SsrSpatialHistoryInspection

- **Kind**: `interface`
- **Signature**: `interface SsrSpatialHistoryInspection { state; bytes; resetCount }`

| Member | Required | Type |
|---|---|---|
| `state` | yes | `'not-owned'` |
| `bytes` | yes | `number` |
| `resetCount` | yes | `number` |

### SsrSpatialInspection

- **Kind**: `interface`
- **Signature**: `interface SsrSpatialInspection { status; lane; config; viewRange; coverage; history; work; passRoster, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'not-requested' \| 'requested' \| 'admitted' \| 'fallback-only' \| 'structural-only'` |
| `lane` | yes | `SsrSpatialLane` |
| `config` | yes | `ScreenSpaceReflectionData \| undefined` |
| `viewRange` | yes | `number` |
| `coverage` | yes | `{ readonly hitCount: number \| null; readonly fallbackCount: number \| null; readonly excludedCount: …` |
| `history` | yes | `SsrSpatialHistoryInspection` |
| `work` | yes | `SsrAdmissionWork` |
| `passRoster` | yes | `readonly string[]` |
| `fallbackSource` | yes | `ReflectionFallbackSource \| undefined` |
| `failure` | yes | `SsrSpatialInspectionFailure \| undefined` |

### SsrSpatialInspectionFailure

- **Kind**: `type`
- **Signature**: `type SsrSpatialInspectionFailure = SsrConfigInvalidError | SsrUnavailableError`

### SsrSpatialInspectionProjection

- **Kind**: `interface`
- **Signature**: `interface SsrSpatialInspectionProjection { status?; coverage?; history?; passRoster?; fallbackSource?; failure? }`

| Member | Required | Type |
|---|---|---|
| `status` | no | `SsrSpatialInspection['status']` |
| `coverage` | no | `Partial<SsrSpatialInspection['coverage']>` |
| `history` | no | `SsrSpatialHistoryInspection` |
| `passRoster` | no | `readonly string[]` |
| `fallbackSource` | no | `ReflectionFallbackSource` |
| `failure` | no | `SsrSpatialInspectionFailure` |

### SsrSpatialLane

- **Kind**: `type`
- **Signature**: `type SsrSpatialLane = 'clustered' | 'deferred' | 'direct' | 'cpu-webgl2' | 'forward'`
- **Summary**: Standard spatial lanes that may consume an SSR candidate.

### SsrSpatialStatus

- **Kind**: `type`
- **Signature**: `type SsrSpatialStatus = | 'not-requested' | 'requested' | 'admitted' | 'fallback-only' | 'structural-only'`

### SsrSpatialUnavailableReason

- **Kind**: `type`
- **Signature**: `type SsrSpatialUnavailableReason = | 'forward-direct-output' | 'forward-prepass-disabled' | 'lane-unsupported' | 'projection-unsupported' | 'scene-input-unavailable' | 'capability-unavailable' | 'for…`
- **Summary**: Closed spatial admission reasons.

### SsrTemporalReceipt

- **Kind**: `interface`
- **Signature**: `interface SsrTemporalReceipt { identity; successfulSubmit; generation }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `SsrAdmissionIdentity` |
| `successfulSubmit` | yes | `true` |
| `generation` | yes | `number` |

### SsrUnavailableError

- **Kind**: `interface`
- **Signature**: `interface SsrUnavailableError { code; expected; hint; detail }`
- **Summary**: Structured spatial admission failure with bounded actual facts.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'ssr-unavailable'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly lane: string; readonly reason: SsrSpatialUnavailableReason; readonly required: readonly …` |

### StandardAmbientOcclusionInspection

- **Kind**: `interface`
- **Signature**: `interface StandardAmbientOcclusionInspection { requested; status; algorithm; requestedMethod; effectiveMethod; methodFallback?; levels; historyFrames?, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `boolean` |
| `status` | yes | `'off' \| 'active' \| 'requested-unavailable'` |
| `algorithm` | yes | `'ssao' \| 'gtao'` |
| `requestedMethod` | yes | `StandardAmbientOcclusionInspection['algorithm']` |
| `effectiveMethod` | yes | `StandardAmbientOcclusionInspection['algorithm']` |
| `methodFallback` | no | `'forward-only-ssao'` |
| `levels` | yes | `number` |
| `historyFrames` | no | `number \| undefined` |
| `execution` | yes | `'none' \| 'fragment' \| 'compute'` |
| `reason` | no | `\| 'disabled' \| 'requested-passes-not-in-active-graph' \| 'forward-direct-output' \| 'forward-prepass-…` |
| `producerId` | yes | `'forgeax::standard::surface-data'` |
| `input` | yes | `{ readonly normalSchema: \| 'forgeax::scene-data::standard-gbuffer-normal-v2' \| 'forgeax::scene-data…` |
| `numerical` | yes | `{ readonly radius: number; readonly bias: number; readonly intensity: number; readonly thickness: n…` |
| `output` | yes | `{ readonly rawFormat: 'rgba8unorm' \| 'r8unorm'; readonly filteredFormat: 'r8unorm' \| 'rgba8unorm'; …` |
| `work` | yes | `{ readonly rawPixels: number; readonly filterTapBudget: number; readonly depthCandidateBudget: numb…` |
| `passes` | yes | `readonly string[]` |
| `graphGeneration` | no | `number` |
| `deviceGeneration` | yes | `number` |
| `failure` | no | `{ readonly stage: 'active-graph'; readonly code: 'requested-passes-not-in-active-graph'; readonly r…` |

### StandardBakedDiffuseGi

- **Kind**: `interface`
- **Signature**: `interface StandardBakedDiffuseGi { gather; volume; resolution }`
- **Summary**: Build-time baked irradiance volume (UE precomputed volumetric lightmap, gathered like r.Lumen.IrradianceFieldGather).

| Member | Required | Type |
|---|---|---|
| `gather` | yes | `'baked'` |
| `volume` | yes | `string` |
| `resolution` | yes | `'full' \| 'half'` |

### StandardCardCapture

- **Kind**: `interface`
- **Signature**: `interface StandardCardCapture { resolution; maxCaptureBytes; budget; radiosity? }`
- **Summary**: Native Card capture: per-Card texel resolution, total atlas byte budget and the atlas tiles captured (and, in the irradiance field, re-lit) per frame.

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `maxCaptureBytes` | yes | `number` |
| `budget` | yes | `number` |
| `radiosity` | no | `{ readonly probeSpacing: 4 \| 8; readonly hemisphereResolution: 3 \| 4; readonly updateFactor: 64 \| 1…` |

### StandardClusterTransportInspection

- **Kind**: `interface`
- **Signature**: `interface StandardClusterTransportInspection { renderPath; transport; producer; requested; admitted; droppedLocalLights; clusterEntryCapK; droppedClusterEntries, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `renderPath` | yes | `'forward' \| 'deferred'` |
| `transport` | yes | `StandardClusterTransport['kind']` |
| `producer` | yes | `StandardClusterTransport['producer']` |
| `requested` | yes | `StandardClusterTransport['requestedLightCount']` |
| `admitted` | yes | `StandardClusterTransport['admittedLightCount']` |
| `droppedLocalLights` | yes | `number` |
| `clusterEntryCapK` | yes | `number \| null` |
| `droppedClusterEntries` | yes | `number` |
| `shadowed` | yes | `number` |
| `maxLights` | yes | `number` |
| `indexCount` | yes | `StandardClusterTransport['membershipEntryCount']` |
| `occupied` | yes | `StandardClusterTransport['occupiedClusterCount']` |
| `clusterGridBytes` | yes | `number` |
| `lightIndexListBytes` | yes | `number` |
| `lightDataBytes` | yes | `number` |
| `lightBoundsBytes` | yes | `number` |
| `grid` | yes | `StandardClusterTransport['layout']['grid']` |
| `lightsPerCluster` | no | `ClusterOccupancyReport` |
| `ambientOcclusion` | yes | `StandardAmbientOcclusionInspection` |

### StandardDiffuseGi

- **Kind**: `type`
- **Signature**: `type StandardDiffuseGi = | StandardExactDiffuseGi | StandardIrradianceFieldGi | StandardScreenProbeGi | StandardBakedDiffuseGi`
- **Summary**: Diffuse GI gather selector; every lane shares the single additive composite.

### StandardExactDiffuseGi

- **Kind**: `interface`
- **Signature**: `interface StandardExactDiffuseGi { gather; maxBounces; seed; reconstruction? }`
- **Summary**: Bounded exact-query diffuse reference lane, before cache/gather reconstruction.

| Member | Required | Type |
|---|---|---|
| `gather` | yes | `'exact'` |
| `maxBounces` | yes | `number` |
| `seed` | yes | `number` |
| `reconstruction` | no | `'spatial' \| 'temporal' \| 'combined'` |

### StandardGlobalSdfRegion

- **Kind**: `interface`
- **Signature**: `interface StandardGlobalSdfRegion { grid; maxInstances; maxFieldBytes }`
- **Summary**: One frozen Global SDF region: grid, admission budgets and traversal limits.

| Member | Required | Type |
|---|---|---|
| `grid` | yes | `GlobalSdfGrid` |
| `maxInstances` | yes | `number` |
| `maxFieldBytes` | yes | `number` |

### StandardIrradianceField

- **Kind**: `interface`
- **Signature**: `interface StandardIrradianceField { hardwareRayTracing?; hardwareRayTracedShadows?; region; probeSpacing; raysPerProbe; probeBudget; hysteresis; cards, … (+3) }`
- **Summary**: Lumen-Lite style world irradiance field (UE r.Lumen.IrradianceFieldGather).

| Member | Required | Type |
|---|---|---|
| `hardwareRayTracing` | no | `boolean` |
| `hardwareRayTracedShadows` | no | `boolean \| HwrtDirectionalShadowOptions` |
| `region` | yes | `StandardGlobalSdfRegion` |
| `probeSpacing` | yes | `number` |
| `raysPerProbe` | yes | `number` |
| `probeBudget` | yes | `number` |
| `hysteresis` | yes | `number` |
| `cards` | yes | `StandardCardCapture` |
| `resolution` | yes | `'full' \| 'half'` |
| `radiosity` | yes | `boolean` |
| `clipmap` | no | `StandardProbeClipmap` |

### StandardIrradianceFieldGi

- **Kind**: `interface`
- **Signature**: `interface StandardIrradianceFieldGi { gather; field }`

| Member | Required | Type |
|---|---|---|
| `gather` | yes | `'irradiance-field'` |
| `field` | yes | `StandardIrradianceField` |

### StandardLightingInspection

- **Kind**: `type`
- **Signature**: `type StandardLightingInspection = | StandardClusterTransportInspection | StandardNoLocalLightingInspection`

### StandardLutFailure

- **Kind**: `interface`
- **Signature**: `interface StandardLutFailure { code; expected; hint; detail }`
- **Summary**: Bounded preparation failure retained for recovery and detached inspection.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, number \| string \| boolean>>` |

### StandardLutState

- **Kind**: `interface`
- **Signature**: `interface StandardLutState { resident; lastKnownGood; sourceKey; targetGeneration; deviceEpoch; recentFailure?; reset; receipt }`

| Member | Required | Type |
|---|---|---|
| `resident` | yes | `string \| null` |
| `lastKnownGood` | yes | `string \| null` |
| `sourceKey` | yes | `string \| null` |
| `targetGeneration` | yes | `number` |
| `deviceEpoch` | yes | `number` |
| `recentFailure` | no | `StandardLutFailure` |
| `reset` | yes | `readonly StandardLutResetReason[]` |
| `receipt` | yes | `Readonly<{ frameId: number; committed: boolean }>` |

### StandardNoLocalLightingInspection

- **Kind**: `interface`
- **Signature**: `interface StandardNoLocalLightingInspection { renderPath; transport; producer; requested; admitted; droppedLocalLights; clusterEntryCapK; droppedClusterEntries, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `renderPath` | yes | `'forward' \| 'deferred'` |
| `transport` | yes | `'not-required'` |
| `producer` | yes | `'none'` |
| `requested` | yes | `0` |
| `admitted` | yes | `0` |
| `droppedLocalLights` | yes | `0` |
| `clusterEntryCapK` | yes | `null` |
| `droppedClusterEntries` | yes | `0` |
| `shadowed` | yes | `0` |
| `maxLights` | yes | `number` |
| `indexCount` | yes | `0` |
| `occupied` | yes | `0` |
| `clusterGridBytes` | yes | `0` |
| `lightIndexListBytes` | yes | `0` |
| `lightDataBytes` | yes | `0` |
| `lightBoundsBytes` | yes | `0` |
| `grid` | yes | `StandardTopologyInputValue['prepared']['layout']['grid']` |
| `ambientOcclusion` | yes | `StandardAmbientOcclusionInspection` |

### StandardProbeClipmap

- **Kind**: `interface`
- **Signature**: `interface StandardProbeClipmap { levels; dimensions }`
- **Summary**: Nested probe windows centred on the camera (UE Lumen radiance-cache clipmaps).

| Member | Required | Type |
|---|---|---|
| `levels` | yes | `number` |
| `dimensions` | yes | `readonly [number, number, number]` |

### StandardProbeGlobal

- **Kind**: `interface`
- **Signature**: `interface StandardProbeGlobal { rayResolution; tMax; cards? }`
- **Summary**: One frozen region and a bounded diagnostic query, independent of diffuse GI.

| Member | Required | Type |
|---|---|---|
| `rayResolution` | yes | `number` |
| `tMax` | yes | `number` |
| `cards` | no | `StandardCardCapture` |

### StandardProbePlacement

- **Kind**: `interface`
- **Signature**: `interface StandardProbePlacement { seeds; global? }`

| Member | Required | Type |
|---|---|---|
| `seeds` | yes | `readonly StandardProbePlacementSeed[]` |
| `global` | no | `StandardProbeGlobal` |

### StandardProbePlacementSeed

- **Kind**: `interface`
- **Signature**: `interface StandardProbePlacementSeed { id; generation; position; cellSize; traced }`
- **Summary**: Explicit bounded placement inputs; traced is eligibility supplied by the caller.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `generation` | yes | `number` |
| `position` | yes | `readonly [number, number, number]` |
| `cellSize` | yes | `number` |
| `traced` | yes | `boolean` |

### StandardScreenProbeGi

- **Kind**: `interface`
- **Signature**: `interface StandardScreenProbeGi { gather; probes; field; softwareTracing? }`

| Member | Required | Type |
|---|---|---|
| `gather` | yes | `'screen-probe'` |
| `probes` | yes | `StandardScreenProbes` |
| `field` | yes | `StandardIrradianceField` |
| `softwareTracing` | no | `MeshDfApproxPolicy & { readonly nearDistance: number }` |

### StandardScreenProbes

- **Kind**: `interface`
- **Signature**: `interface StandardScreenProbes { downsample; adaptiveFraction; adaptiveCandidates?; importance; screenTrace; filterPasses; irradiance?; integration?, … (+5) }`
- **Summary**: Screen Probe gather (UE r.Lumen.ScreenProbeGather).

| Member | Required | Type |
|---|---|---|
| `downsample` | yes | `4 \| 8 \| 16 \| 32` |
| `adaptiveFraction` | yes | `number` |
| `adaptiveCandidates` | no | `4 \| 8 \| 16` |
| `importance` | yes | `'uniform' \| 'brdf'` |
| `screenTrace` | yes | `{ readonly maxSteps: number; readonly thickness: number }` |
| `filterPasses` | yes | `number` |
| `irradiance` | no | `'probe-octahedral' \| 'probe-sh3'` |
| `integration` | no | `'screen-space'` |
| `interpolation` | no | `'stochastic'` |
| `shortRangeAo` | yes | `number` |
| `shortRangeAoMode` | no | `'half-scalar' \| 'full-bent'` |
| `maxFrames` | yes | `number` |
| `history` | no | `{ readonly probe?: boolean; readonly pixel?: boolean; readonly screen?: boolean; }` |

### StandardVolumetricFogProfile

- **Kind**: `interface`
- **Signature**: `interface StandardVolumetricFogProfile { quality; depth; tileSize }`

| Member | Required | Type |
|---|---|---|
| `quality` | yes | `StandardVolumetricFogQuality` |
| `depth` | yes | `48 \| 64` |
| `tileSize` | yes | `4 \| 16` |

### StandardVolumetricFogQuality

- **Kind**: `type`
- **Signature**: `type StandardVolumetricFogQuality = 'low' | 'high'`

### StereoCamera

- **Kind**: `component`
- **Signature**: `Component<"StereoCamera", { readonly eyeSeparation: "f32"; readonly convergence: "f32"; readonly layout: "enum"; readonly swapEyes: "bool"; }>`
- **Summary**: Non-XR stereo output for a perspective Camera.

### StereoCameraData

- **Kind**: `type`
- **Signature**: `type StereoCameraData = ShapeOf<SchemaOf<typeof StereoCamera>>`

### StereoCameraInvalidError

- **Kind**: `class`
- **Signature**: `class StereoCameraInvalidError`

### StereoCameraInvalidField

- **Kind**: `type`
- **Signature**: `type StereoCameraInvalidField = | 'eyeSeparation' | 'convergence' | 'layout' | 'projection' | 'target' | 'planarReflection'`
- **Summary**: The StereoCamera or Camera fact rejected by `stereo-camera-invalid`.

### StereoEye

- **Kind**: `type`
- **Signature**: `type StereoEye = 'left' | 'right'`
- **Summary**: Closed eye identity of a derived stereo view.

### StereoLayout

- **Kind**: `type`
- **Signature**: `type StereoLayout = keyof typeof StereoLayoutValue`
- **Summary**: How the two eye pictures share the camera's CameraView rectangle.

### stereoLayoutFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => StereoLayout | undefined`

### StereoLayoutValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly 'side-by-side': 0; readonly 'top-bottom': 1; readonly anaglyph: 2; }>`
- **Summary**: Numeric labels stored by the StereoCamera layout enum column.

### SubmittedEditorAssistanceFrame

- **Kind**: `interface`
- **Signature**: `interface SubmittedEditorAssistanceFrame { frameId; deviceGeneration; sourceIdentity; sourceMutationEpoch; revision; views }`
- **Summary**: Bounded detached metadata issued only for a submitted assistance frame.

| Member | Required | Type |
|---|---|---|
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `sourceIdentity` | yes | `string` |
| `sourceMutationEpoch` | yes | `number` |
| `revision` | yes | `number` |
| `views` | yes | `readonly { readonly identity: string; readonly width: number; readonly height: number; readonly hit…` |

### SubmittedTerrainHeightRequest

- **Kind**: `interface`
- **Signature**: `interface SubmittedTerrainHeightRequest { entity; x; z; view?; expectedAsset?; expectedVersion? }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `x` | yes | `number` |
| `z` | yes | `number` |
| `view` | no | `string` |
| `expectedAsset` | no | `number` |
| `expectedVersion` | no | `number` |

### summarizeMeshMaterialBindings

- **Kind**: `function`
- **Signature**: `(observations: readonly MeshMaterialBindingObservation[]) => MeshMaterialBindingSummary`
- **Summary**: Recompute bounded readiness/resource counts from retained observations.

### summarizeSkyGpuPassTiming

- **Kind**: `function`
- **Signature**: `(frame: GpuPassTimingFrame) => SkyGpuPassTimingSummary`
- **Summary**: Union the recorded Standard view intervals for physical sky, clouds and enabled fog in this receipt.

### SunCardinalityError

- **Kind**: `class`
- **Signature**: `class SunCardinalityError`

### SurfaceAlphaMode

- **Kind**: `type`
- **Signature**: `type SurfaceAlphaMode = 'premultiplied' | 'opaque'`
- **Summary**: How the page composites the canvas.

### SurfaceDynamicInputFrame

- **Kind**: `interface`
- **Signature**: `interface SurfaceDynamicInputFrame { page; ranges?; projectionRevision; frameTime }`
- **Summary**: Renderer input for one frame of a published Surface dynamic page.

| Member | Required | Type |
|---|---|---|
| `page` | yes | `ReadonlyDynamicInputPage` |
| `ranges` | no | `readonly DynamicInputRange[]` |
| `projectionRevision` | yes | `number` |
| `frameTime` | yes | `number` |

### SurfaceDynamicInputMemberIdentity

- **Kind**: `interface`
- **Signature**: `interface SurfaceDynamicInputMemberIdentity { worldIdentity; entityKey; drawItemIndex; instanceOrdinal }`
- **Summary**: Stable public address of one admitted Surface draw member.

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `string` |
| `entityKey` | yes | `number` |
| `drawItemIndex` | yes | `number` |
| `instanceOrdinal` | yes | `number` |

### surfaceDynamicInputOf

- **Kind**: `function`
- **Signature**: `(world: World) => SurfaceDynamicInputFrame | undefined`

### SurfaceGpuCapability

- **Kind**: `type`
- **Signature**: `type SurfaceGpuCapability = 'compute' | 'storageBuffer' | 'indirectDrawing'`

### SurfaceGpuFallbackReason

- **Kind**: `type`
- **Signature**: `type SurfaceGpuFallbackReason = SurfaceGpuCapability`

### SurfaceGpuIndirectParameters

- **Kind**: `interface`
- **Signature**: `interface SurfaceGpuIndirectParameters { sequence; frameId; deviceGeneration; resourceGeneration; viewIdentity; pass; kind; indirectBufferIdentity, … (+6) }`
- **Summary**: The five words written by the GPU indirect finalizer, with its owner fence.

| Member | Required | Type |
|---|---|---|
| `sequence` | yes | `number` |
| `frameId` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `resourceGeneration` | yes | `number \| undefined` |
| `viewIdentity` | yes | `'main:0'` |
| `pass` | yes | `MaterialSurfacePassKind` |
| `kind` | yes | `'draw-indirect' \| 'draw-indexed-indirect'` |
| `indirectBufferIdentity` | yes | `number` |
| `indirectOffset` | yes | `number` |
| `count` | yes | `number` |
| `first` | yes | `number` |
| `instanceCount` | yes | `number` |
| `baseVertex` | yes | `number` |
| `firstInstance` | yes | `number` |

### SurfaceGpuPassAdmission

- **Kind**: `interface`
- **Signature**: `interface SurfaceGpuPassAdmission { pass; lane; reason? }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `MaterialSurfacePassKind` |
| `lane` | yes | `'gpu-driven' \| 'direct'` |
| `reason` | no | `SurfaceGpuFallbackReason` |

### SurfaceGpuSubmissionAdmission

- **Kind**: `interface`
- **Signature**: `interface SurfaceGpuSubmissionAdmission { model; lane; passes; deviceGeneration }`

| Member | Required | Type |
|---|---|---|
| `model` | yes | `'single-layer-medium'` |
| `lane` | yes | `'gpu-driven' \| 'direct'` |
| `passes` | yes | `readonly [SurfaceGpuPassAdmission, SurfaceGpuPassAdmission]` |
| `deviceGeneration` | yes | `number` |

### SurfaceGpuSubmissionError

- **Kind**: `interface`
- **Signature**: `interface SurfaceGpuSubmissionError { code; expected; hint; pass; owner; actual? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `SurfaceGpuSubmissionErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `pass` | yes | `MaterialSurfacePassKind` |
| `owner` | yes | `'surface-producer' \| 'render-scene' \| 'render-generation'` |
| `actual` | no | `unknown` |

### SurfaceGpuSubmissionErrorCode

- **Kind**: `type`
- **Signature**: `type SurfaceGpuSubmissionErrorCode = | 'surface-abi-missing' | 'surface-pass-missing' | 'surface-producer-not-ready' | 'surface-generation-stale'`

### SurfaceGpuSubmissionInput

- **Kind**: `interface`
- **Signature**: `interface SurfaceGpuSubmissionInput { abi; caps; sceneIndexReady; resourcesReady; dynamicInputReady; deviceGeneration; preparedDeviceGeneration }`

| Member | Required | Type |
|---|---|---|
| `abi` | yes | `MaterialProgramAbi` |
| `caps` | yes | `Pick<RhiCaps, 'compute' \| 'storageBuffer' \| 'indirectDrawing'>` |
| `sceneIndexReady` | yes | `boolean` |
| `resourcesReady` | yes | `boolean` |
| `dynamicInputReady` | yes | `boolean` |
| `deviceGeneration` | yes | `number` |
| `preparedDeviceGeneration` | yes | `number` |

### SurfaceMaterialOptions

- **Kind**: `type`
- **Signature**: `type SurfaceMaterialOptions = | EyeOptions | HairOptions | ThinSheetOptions | ({ readonly shadingModel: 'unlit'; readonly baseColor: MaterialColorInput4 } & UnlitOpts) | ({ readonly shadingModel: 'de…`

### TaaCapsInsufficientError

- **Kind**: `class`
- **Signature**: `class TaaCapsInsufficientError`

### TemporalInspection

- **Kind**: `interface`
- **Signature**: `interface TemporalInspection { mode; status; historyAttempt; epoch; viewIdentity; historyValid; resetReason; frameIndex, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `Antialias` |
| `status` | yes | `'off' \| 'first-frame' \| 'stable' \| 'reset' \| 'aborted'` |
| `historyAttempt` | yes | `TemporalAttemptState` |
| `epoch` | yes | `number` |
| `viewIdentity` | yes | `string` |
| `historyValid` | yes | `boolean` |
| `resetReason` | yes | `string \| undefined` |
| `frameIndex` | yes | `number` |
| `historyBytes` | yes | `number` |
| `coverage` | yes | `{ readonly width: number; readonly height: number }` |
| `deviceGeneration` | yes | `number` |
| `resources` | yes | `TemporalResourceInspection` |
| `tsr` | no | `{ readonly historyScale: 1; readonly layout: 'fp16-guide-fp16-moire-separate-support'; readonly ana…` |

### TemporalInspectionStatus

- **Kind**: `type`
- **Signature**: `type TemporalInspectionStatus = | 'authored-off' | 'available' | 'capability-unavailable' | 'temporal-degraded'`

### TemporalResourceInspection

- **Kind**: `interface`
- **Signature**: `interface TemporalResourceInspection { active; candidate; retiring; activeBytes; candidateBytes; retiringBytes }`

| Member | Required | Type |
|---|---|---|
| `active` | yes | `number` |
| `candidate` | yes | `number` |
| `retiring` | yes | `number` |
| `activeBytes` | yes | `number` |
| `candidateBytes` | yes | `number` |
| `retiringBytes` | yes | `number` |

### TemporalView

- **Kind**: `interface`
- **Signature**: `interface TemporalView { input; historyVersion; mode; jitter; jitterCancellationUv; currentJitterUv; materialTextureMipBias; historyValid, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `input` | yes | `Readonly<TemporalViewSnapshot>` |
| `historyVersion` | yes | `number` |
| `mode` | yes | `'off' \| 'taa' \| 'tsr'` |
| `jitter` | yes | `readonly [number, number] \| undefined` |
| `jitterCancellationUv` | yes | `readonly [number, number] \| undefined` |
| `currentJitterUv` | yes | `readonly [number, number] \| undefined` |
| `materialTextureMipBias` | yes | `number` |
| `historyValid` | yes | `boolean` |
| `temporalFrameIndex` | yes | `number` |
| `currentProjection` | yes | `'jittered' \| 'unjittered'` |
| `previousProjection` | yes | `'unjittered'` |
| `historyRequired` | yes | `boolean` |

### textureMipSkipForQuality

- **Kind**: `function`
- **Signature**: `(level: RenderQualityLevel, limits?: RenderQualityLimits) => number`

### TextureResidencyError

- **Kind**: `class`
- **Signature**: `class TextureResidencyError`
- **Summary**: Expected failure of explicit residency preparation; no frame has been submitted.

### TextureResidencyFailure

- **Kind**: `type`
- **Signature**: `type TextureResidencyFailure = | { readonly reason: 'world-not-attached' | 'renderer-not-alive'; readonly textureHandle: number } | { readonly reason: 'invalid-texture' | 'upload-failed'; readonly te…`

### tilemapGeometry

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => MeshAsset | undefined`
- **Summary**: Explicit query work shares the accepted component/asset values and draw geometry kernel.

### Tonemap

- **Kind**: `type`
- **Signature**: `type Tonemap = | 'none' | 'reinhard-extended' | 'reinhard' | 'linear' | 'cineon' | 'aces-filmic' | 'agx' | 'neutral' | 'ue-filmic'`
- **Summary**: Tone-mapping mode discriminator literal union (AC-01 narrowing surface; feat-20260519-tonemap-reinhard-mvp / M1).

### TONEMAP_ACES_FILMIC

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Numeric encoding of the ACES filmic (Narkowicz 2015) tonemap path.

### TONEMAP_AGX

- **Kind**: `const`
- **Signature**: `5`
- **Summary**: Numeric encoding of the AgX (Troy Sobotka / Blender 3.x) tonemap path.

### TONEMAP_CINEON

- **Kind**: `const`
- **Signature**: `3`
- **Summary**: Numeric encoding of the Cineon (Kodak log) tonemap path.

### TONEMAP_LINEAR

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Numeric encoding of the linear (identity after exposure) tonemap path.

### TONEMAP_NEUTRAL

- **Kind**: `const`
- **Signature**: `6`
- **Summary**: Numeric encoding of the Khronos PBR neutral tonemap path.

### TONEMAP_NONE

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Numeric encoding of the no-op tonemap path (schema value for `tonemap`).

### TONEMAP_REINHARD

- **Kind**: `const`
- **Signature**: `7`
- **Summary**: Numeric encoding of the Three r184 per-channel Reinhard path.

### TONEMAP_REINHARD_EXTENDED

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Numeric encoding of the Reinhard-extended tonemap path (schema value for `tonemap`).

### TONEMAP_UE_FILMIC

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Numeric encoding of the Unreal Filmic tonemap path (Unreal default settings).

### TransmissionInspection

- **Kind**: `interface`
- **Signature**: `interface TransmissionInspection { activeCount; needsRoughMips; extent; format; mipCount; bytes; copyCount; transmissionDrawCount, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `activeCount` | yes | `number` |
| `needsRoughMips` | yes | `boolean` |
| `extent` | yes | `TransmissionBackdropExtent` |
| `format` | yes | `string` |
| `mipCount` | yes | `number` |
| `bytes` | yes | `number` |
| `copyCount` | yes | `number` |
| `transmissionDrawCount` | yes | `number` |
| `fallbackCount` | yes | `number` |
| `generation` | yes | `number` |
| `singleLayer` | yes | `true` |
| `lifecycle` | yes | `TransmissionLifecycleState` |
| `lastKnownGood` | yes | `boolean` |
| `recovery` | yes | `TransmissionRecoveryState` |
| `capability` | yes | `TransmissionCapabilityVerdict` |

### Transparency

- **Kind**: `type`
- **Signature**: `type Transparency = 'sorted' | 'weighted-blended'`
- **Summary**: How a view composites its transparent draws.

### TRANSPARENCY_SORTED

- **Kind**: `const`
- **Signature**: `0`
- **Summary**: Numeric encoding of sorted transparency (schema value for `transparency`).

### TRANSPARENCY_WEIGHTED_BLENDED

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Numeric encoding of weighted blended OIT (schema value for `transparency`).

### TransparencyInspection

- **Kind**: `interface`
- **Signature**: `interface TransparencyInspection { requested; resolved; reason?; capability?; accumulatedDrawCount; sortedDrawCount; ineligible }`
- **Summary**: The display view's transparent composition, as `renderer.inspect().transparency`.

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `Transparency` |
| `resolved` | yes | `Transparency` |
| `reason` | no | `TransparencyViewReason` |
| `capability` | no | `'rgba16floatRenderable'` |
| `accumulatedDrawCount` | yes | `number` |
| `sortedDrawCount` | yes | `number` |
| `ineligible` | yes | `Readonly<Record<OitIneligibleReason, number>>` |

### TransparencyViewReason

- **Kind**: `type`
- **Signature**: `type TransparencyViewReason = 'capability-absent' | 'forward-direct-output'`
- **Summary**: Why a view that requested `weighted-blended` resolved to `sorted`.

### validateBarrelDistortionParameters

- **Kind**: `function`
- **Signature**: `(input: Partial<BarrelDistortionData> | undefined) => Result<BarrelDistortionData, BarrelDistortionInvalidParameterError>`
- **Summary**: Validate and detach camera-owned barrel authoring data.

### validateCameraBloom

- **Kind**: `function`
- **Signature**: `(bloom: number, threshold: number, intensity: number, smoothWidth: number, radius: number) => BloomEnabled`
- **Summary**: Validate the complete Camera-owned Bloom contract at the extract boundary.

### validateCameraColorGrading

- **Kind**: `function`
- **Signature**: `(temperature: number, tint: number, colorLutStrength: number) => void`
- **Summary**: Validate the Camera-owned white-balance and LUT authoring fields.

### validateCameraExposure

- **Kind**: `function`
- **Signature**: `(exposure: CameraExposure) => CameraExposure`
- **Summary**: Validate the closed exposure union before it is projected into columns.

### validateDepthOfFieldFrameParams

- **Kind**: `function`
- **Signature**: `(params: DepthOfFieldParams, input: { readonly outputWidth: number; readonly outputHeight: number; readonly near: number; readonly far: number; }) => Result<void, DepthOfFieldValidationError>`
- **Summary**: Validate the values that cross the f32 camera UBO boundary for one frame.

### validateDepthOfFieldParams

- **Kind**: `function`
- **Signature**: `(input: Partial<DepthOfFieldData> | undefined, camera?: DepthOfFieldCameraInput) => Result<DepthOfFieldParams, DepthOfFieldValidationError>`
- **Summary**: Validate and derive one camera DoF declaration at the frame admission seam.

### validateDirection

- **Kind**: `function`
- **Signature**: `(componentName: "DirectionalLight" | "SpotLight", direction: ArrayLike<number> | undefined) => SpawnLightInvalidBoundsError | null`
- **Summary**: feat-20260709 M2 / D-1: shared zero/missing-direction validate for DirectionalLight + SpotLight.

### validateDirectionalLightData

- **Kind**: `function`
- **Signature**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **Summary**: Validate directional-light payloads at the render owner boundary.

### ValidatedVolumetricFog

- **Kind**: `type`
- **Signature**: `type ValidatedVolumetricFog = VolumetricFogAuthoring`

### validateDynamicGeometryMeshBudget

- **Kind**: `function`
- **Signature**: `(maxMeshBytes: number) => void`
- **Summary**: Shared admission check for lifecycle and renderer construction, before backend allocation.

### validateDynamicResolutionCamera

- **Kind**: `function`
- **Signature**: `(input: Partial<DynamicResolutionData> | undefined, antialias: Antialias) => Result<DynamicResolutionData | undefined, DynamicResolutionError>`
- **Summary**: Validate the Camera companion relationship at the extraction boundary.

### validateDynamicResolutionParameters

- **Kind**: `function`
- **Signature**: `(input: Partial<DynamicResolutionData> | undefined) => Result<DynamicResolutionData, DynamicResolutionInvalidParameterError>`
- **Summary**: Validate one detached DynamicResolution authoring POD before graph work.

### validateIrradianceVolume

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<IrradianceVolume, IrradianceVolumeError>`

### validateLightProbeData

- **Kind**: `function`
- **Signature**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **Summary**: Validate the fixed 27-value SH payload and minimum finite radius.

### validateMotionBlurParams

- **Kind**: `function`
- **Signature**: `(input: Partial<MotionBlurParams> | undefined) => Result<MotionBlurParams, MotionBlurValidationError>`

### validatePointLightShadowData

- **Kind**: `function`
- **Signature**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **Summary**: Validate point-light shadow payloads at the render owner boundary.

### validateRectAreaLightData

- **Kind**: `function`
- **Signature**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **Summary**: Validate rectangular area-light authoring facts before renderer admission.

### validateReflectionProbeInput

- **Kind**: `function`
- **Signature**: `(input: ReflectionProbeInput) => { readonly ok: true; } | { readonly ok: false; readonly error: ReflectionProbeInvalidInput; }`

### validateRenderProfile

- **Kind**: `function`
- **Signature**: `(profile: RenderProfile) => string | undefined`

### validateRenderQualityLimits

- **Kind**: `function`
- **Signature**: `(limits: RenderQualityLimits) => string | undefined`

### validateScreenSpaceReflection

- **Kind**: `function`
- **Signature**: `(config: ScreenSpaceReflectionData, input: { readonly viewRange: number; }) => Result<ScreenSpaceReflectionData, SsrConfigInvalidError>`
- **Summary**: Validate one schema-derived component value against the active view.

### validateSpotLightData

- **Kind**: `function`
- **Signature**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **Summary**: Validate spot-light payloads at the render owner boundary.

### validateVolumetricFog

- **Kind**: `function`
- **Signature**: `(input: VolumetricFogAuthoring) => Result<ValidatedVolumetricFog, VolumeError>`

### VIEWPORT_OUTPUT_MODES

- **Kind**: `const`
- **Signature**: `readonly ["lit", "base-color", "world-normal", "geometric-normal", "metallic", "roughness", "material-ao", "screen-ao", "emissive", "depth", "lighting-only", "overview"]`
- **Summary**: Closed list of supported viewport output modes.

### ViewportHitRequest

- **Kind**: `interface`
- **Signature**: `interface ViewportHitRequest { x; y; width; height; afterFrameId; worldIdentity; deviceGeneration }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `afterFrameId` | yes | `number` |
| `worldIdentity` | yes | `string` |
| `deviceGeneration` | yes | `number` |

### ViewportHitResult

- **Kind**: `type`
- **Signature**: `type ViewportHitResult = | ({ readonly kind: 'hit'; readonly entity: number } & SampledViewportHit) | ({ readonly kind: 'miss'; readonly entity: null } & SampledViewportHit) | { readonly kind: 'unava…`

### ViewportOutputCaveat

- **Kind**: `type`
- **Signature**: `type ViewportOutputCaveat = | 'forward-only-omitted' | 'msaa-suspended-for-gbuffer' | 'roughness-includes-specular-aa' | 'screen-ao-disabled' | 'geometric-normal-unavailable-in-compact-gbuffer'`

### ViewportOutputExtension

- **Kind**: `interface`
- **Signature**: `interface ViewportOutputExtension { kind; getMode; setMode; resolveView; addLightingOnlyOverridePass; addVisualizerPass }`
- **Summary**: Optional, tree-shakeable viewport debug-visualization extension.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'viewport-output-extension/1'` |
| `getMode` | yes | `() => ViewportOutputMode` |
| `setMode` | yes | `(mode: ViewportOutputMode) => void` |
| `resolveView` | yes | `(input: ViewportOutputResolveInput) => ViewportOutputResolution` |
| `addLightingOnlyOverridePass` | yes | `(graph: RenderGraphBuilder<RenderPipelineFrame>, input: ViewportOutputLightingOn…) => Result<void, RenderGraphError>` |
| `addVisualizerPass` | yes | `(graph: RenderGraphBuilder<RenderPipelineFrame>, input: ViewportOutputVisualizer…) => Result<void, RenderGraphError>` |

### ViewportOutputInspection

- **Kind**: `interface`
- **Signature**: `interface ViewportOutputInspection { enabled; requestedMode; effectiveMode; activePath; unavailableReason?; caveats }`
- **Summary**: Detached inspection snapshot for `Renderer.inspect().viewportOutput`.

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `requestedMode` | yes | `ViewportOutputMode` |
| `effectiveMode` | yes | `ViewportOutputMode` |
| `activePath` | yes | `'native' \| 'gbuffer-visualizer' \| 'unavailable'` |
| `unavailableReason` | no | `ViewportOutputUnavailableReason \| undefined` |
| `caveats` | yes | `readonly ViewportOutputCaveat[]` |

### ViewportOutputMode

- **Kind**: `type`
- **Signature**: `type ViewportOutputMode = (typeof VIEWPORT_OUTPUT_MODES)[number]`

### ViewportOutputResolution

- **Kind**: `interface`
- **Signature**: `interface ViewportOutputResolution { topologyBucket?; suspendMsaa; suspendTemporalAa }`
- **Summary**: Per-view resolution emitted by an installed viewport output extension.

| Member | Required | Type |
|---|---|---|
| `topologyBucket` | no | `ViewportOutputTopologyBucket \| undefined` |
| `suspendMsaa` | yes | `boolean` |
| `suspendTemporalAa` | yes | `boolean` |

### ViewportOutputTopologyBucket

- **Kind**: `type`
- **Signature**: `type ViewportOutputTopologyBucket = | 'surface-only' | 'surface-with-ao' | 'lighting-only' | 'overview'`
- **Summary**: Distinct RenderGraph topology buckets used by non-lit viewport modes.

### ViewportOutputUnavailableReason

- **Kind**: `type`
- **Signature**: `type ViewportOutputUnavailableReason = | 'extension-not-installed' | 'device-lacks-gbuffer' | 'mode-unsupported'`

### Visibility

- **Kind**: `component`
- **Signature**: `Component<"Visibility", { readonly state: "enum"; }>`
- **Summary**: Author intent for render participation.

### VisibilityResolution

- **Kind**: `interface`
- **Signature**: `interface VisibilityResolution { intent; effective; source }`

| Member | Required | Type |
|---|---|---|
| `intent` | yes | `VisibilityState` |
| `effective` | yes | `'hidden' \| 'visible'` |
| `source` | yes | `VisibilitySource` |

### VisibilitySnapshot

- **Kind**: `interface`
- **Signature**: `interface VisibilitySnapshot { diagnostics; hasAnyIntent; hasAnyHiddenIntent; get; effective }`

| Member | Required | Type |
|---|---|---|
| `diagnostics` | yes | `readonly SceneHierarchyDiagnostic[]` |
| `hasAnyIntent` | yes | `boolean` |
| `hasAnyHiddenIntent` | yes | `boolean` |
| `get` | yes | `(entity: EntityHandle) => VisibilityResolution \| undefined` |
| `effective` | yes | `(entity: EntityHandle) => 'hidden' \| 'visible'` |

### VisibilityState

- **Kind**: `type`
- **Signature**: `type VisibilityState = keyof typeof VisibilityStateValue`
- **Summary**: Author visibility intent accepted by the Visibility component.

### visibilityStateFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => VisibilityState | undefined`
- **Summary**: Decode the stored u32 without treating an unknown value as a valid state.

### VisibilityStateValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly inherited: 0; readonly hidden: 1; readonly visible: 2; }>`
- **Summary**: Numeric labels stored by the public Visibility enum field.

### VisibleSurfaceIdentity

- **Kind**: `interface`
- **Signature**: `interface VisibleSurfaceIdentity { slot; generation; entityKey; instanceOrdinal; instanceGeneration; drawItemIndex; materialHandle; assetHandle, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `number` |
| `generation` | yes | `number` |
| `entityKey` | yes | `number` |
| `instanceOrdinal` | yes | `number` |
| `instanceGeneration` | yes | `number` |
| `drawItemIndex` | yes | `number` |
| `materialHandle` | yes | `number` |
| `assetHandle` | yes | `number` |
| `indexed` | yes | `boolean` |
| `firstElement` | yes | `number` |
| `baseVertex` | yes | `number` |

### VolumeBounds

- **Kind**: `interface`
- **Signature**: `interface VolumeBounds { min; max }`

| Member | Required | Type |
|---|---|---|
| `min` | yes | `readonly [number, number, number]` |
| `max` | yes | `readonly [number, number, number]` |

### VolumeConsumer

- **Kind**: `type`
- **Signature**: `type VolumeConsumer = 'opaque' | 'transparent' | 'sprite' | 'vfx' | 'custom'`

### VolumeDensityBinding

- **Kind**: `interface`
- **Signature**: `interface VolumeDensityBinding { guid; generation; shape; format; colorSpace? }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `generation` | yes | `number` |
| `shape` | yes | `{ readonly viewDimension: '2d' \| '2d-array' \| '3d'; readonly extent: { readonly width: number; read…` |
| `format` | yes | `string` |
| `colorSpace` | no | `'linear' \| 'srgb'` |

### VolumeOwnerBudgetExceededDetail

- **Kind**: `interface`
- **Signature**: `interface VolumeOwnerBudgetExceededDetail { ownerCount; budget; dropped }`

| Member | Required | Type |
|---|---|---|
| `ownerCount` | yes | `number` |
| `budget` | yes | `number` |
| `dropped` | yes | `readonly number[]` |

### VolumeOwnerBudgetExceededError

- **Kind**: `class`
- **Signature**: `class VolumeOwnerBudgetExceededError`
- **Summary**: Warning: more local volumes than one view integrates.

### VolumetricCloudLayer

- **Kind**: `component`
- **Signature**: `Component<"VolumetricCloudLayer", { readonly material: "asset<cloud-material>"; readonly materialInstance: "asset<cloud-material-instance>"; readonly enabled: "bool"; readonly bottomMeters: "f32"; re…`
- **Summary**: One cooked cloud layer; lengths are meters and extinction is inverse meters.

### VolumetricCloudLayerData

- **Kind**: `type`
- **Signature**: `type VolumetricCloudLayerData = ShapeOf<SchemaOf<typeof VolumetricCloudLayer>>`

### VolumetricFog

- **Kind**: `component`
- **Signature**: `Component<"VolumetricFog", { readonly light: "entity"; readonly spotLight: "entity"; readonly density: "asset<texture>"; readonly generatedDensity: "asset<gpu-texture>"; readonly boundsMin: "array<f3…`

### VolumetricFogAuthoring

- **Kind**: `interface`
- **Signature**: `interface VolumetricFogAuthoring { light; spotLight?; density?; bounds; extinction; albedo; emission; anisotropy, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `light` | yes | `EntityHandle` |
| `spotLight` | no | `EntityHandle` |
| `density` | no | `VolumeDensityBinding` |
| `bounds` | yes | `VolumeBounds` |
| `extinction` | yes | `readonly [number, number, number]` |
| `albedo` | yes | `readonly [number, number, number]` |
| `emission` | yes | `readonly [number, number, number]` |
| `anisotropy` | yes | `number` |
| `maxDistance` | yes | `number` |
| `sampling` | no | `VolumetricFogSampling` |

### VolumetricFogExtract

- **Kind**: `type`
- **Signature**: `type VolumetricFogExtract = | { readonly status: 'off' } | { readonly status: 'available'; readonly fogs: readonly ValidatedVolumetricFog[]; readonly kept: readonly number[]; readonly budget?: Volume…`

### volumetricFogImportance

- **Kind**: `function`
- **Signature**: `(bounds: VolumetricFogAuthoring["bounds"], eye: ArrayLike<number>) => number`
- **Summary**: Screen contribution of a box seen from `eye`: its bounding radius squared over the squared distance to the box plus that radius, in (0, 1].

### VolumetricFogInspection

- **Kind**: `interface`
- **Signature**: `interface VolumetricFogInspection { ownerCount; status; resourceStage; guid; generation; digest; candidateGeneration; candidateDigest, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `ownerCount` | yes | `number` |
| `status` | yes | `VolumetricFogInspectionStatus` |
| `resourceStage` | yes | `VolumetricFogResourceStage` |
| `guid` | yes | `string \| undefined` |
| `generation` | yes | `number \| undefined` |
| `digest` | yes | `string \| undefined` |
| `candidateGeneration` | yes | `number \| undefined` |
| `candidateDigest` | yes | `string \| undefined` |
| `lkgGeneration` | yes | `number \| undefined` |
| `candidateFailure` | yes | `VolumeRecoveryState['candidateFailure']` |
| `deviceEpoch` | yes | `number` |
| `format` | yes | `TextureFormat \| undefined` |
| `passCount` | yes | `number` |
| `sampleCount` | yes | `number` |
| `memoryBytes` | yes | `number` |
| `resourceFacts` | yes | `VolumetricFogResourceFacts \| undefined` |
| `selectedLight` | yes | `VolumeSelectedLightFacts \| undefined` |
| `candidateSelectedLight` | yes | `VolumeSelectedLightFacts \| undefined` |

### VolumetricFogInspectionInput

- **Kind**: `interface`
- **Signature**: `interface VolumetricFogInspectionInput { authored; capability; degraded?; recovery?; acceptedDigest?; format?; passCount?; sampleCount?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `authored` | yes | `boolean` |
| `capability` | yes | `'available' \| 'unavailable'` |
| `degraded` | no | `boolean` |
| `recovery` | no | `VolumeRecoveryState` |
| `acceptedDigest` | no | `string` |
| `format` | no | `TextureFormat` |
| `passCount` | no | `number` |
| `sampleCount` | no | `number` |
| `memoryBytes` | no | `number` |
| `resourceFacts` | no | `VolumetricFogResourceFacts` |

### VolumetricFogInspectionStatus

- **Kind**: `type`
- **Signature**: `type VolumetricFogInspectionStatus = 'off' | 'available' | 'unavailable' | 'degraded'`

### VolumetricFogLightKind

- **Kind**: `type`
- **Signature**: `type VolumetricFogLightKind = 'directional' | 'point' | 'spot'`

### VolumetricFogLightPairResolution

- **Kind**: `type`
- **Signature**: `type VolumetricFogLightPairResolution = | { readonly status: 'available'; readonly mode: 'point-spot'; readonly point: EntityHandle; readonly spot: EntityHandle; } | { readonly status: 'unresolved'; …`

### VolumetricFogLightResolution

- **Kind**: `type`
- **Signature**: `type VolumetricFogLightResolution = | { readonly status: 'available'; readonly entity: EntityHandle; readonly kind: VolumetricFogLightKind; } | { readonly status: 'unresolved'; readonly reason: 'miss…`

### VolumetricFogResourceStage

- **Kind**: `type`
- **Signature**: `type VolumetricFogResourceStage = 'none' | 'candidate' | 'accepted' | 'lkg' | 'recovering'`

### VolumetricFogSamplingValue

- **Kind**: `const`
- **Signature**: `{ readonly noise: 0; readonly density: 1; readonly densityAlbedo: 2; readonly uniform: 3; }`
- **Summary**: `uniform` is a constant unit density inside `bounds`, scaled by `extinction`; it needs no density texture.

### WATER_ADVANCED_FEATURE_IDENTITY

- **Kind**: `const`
- **Signature**: `"water-advanced-producer"`

### WaterFluidFeatureOptions

- **Kind**: `interface`
- **Signature**: `interface WaterFluidFeatureOptions { contactFoam? }`

| Member | Required | Type |
|---|---|---|
| `contactFoam` | no | `WaterFluidFoamOptions` |

### WaterFluidFoamOptions

- **Kind**: `interface`
- **Signature**: `interface WaterFluidFoamOptions { resolution; decayPerSecond; strengthPerMps; maximumEventAgeSeconds? }`

| Member | Required | Type |
|---|---|---|
| `resolution` | yes | `number` |
| `decayPerSecond` | yes | `number` |
| `strengthPerMps` | yes | `number` |
| `maximumEventAgeSeconds` | no | `number` |

### waterGerstnerSurfaceBindings

- **Kind**: `function`
- **Signature**: `(options: { readonly name: string; readonly program: string; readonly viewIdentity: string; readonly source: WaterGerstnerSurfaceSource; readonly contract: RenderFeatureMaterialShaderContract; }) => …`
- **Summary**: Public declarative binding: the receiver supplies current resources and time.

### waterInfoDescriptorRow

- **Kind**: `function`
- **Signature**: `(feature: object, viewIdentity: string, frameGeneration: number, deviceGeneration: number, ownerKey: string) => WaterInfoDescriptorRow | undefined`
- **Summary**: The material extractor asks for rows by World-qualified owner, never by GUID alone.

### WaterInfoDescriptorRow

- **Kind**: `interface`
- **Signature**: `interface WaterInfoDescriptorRow { ownerKey; worldId; worldIdentity; bodyGuid; bodyGeneration; outputGeneration; zoneGuid; zoneGeneration, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `ownerKey` | yes | `string` |
| `worldId` | yes | `number` |
| `worldIdentity` | yes | `string` |
| `bodyGuid` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `outputGeneration` | yes | `number` |
| `zoneGuid` | yes | `string` |
| `zoneGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `frameGeneration` | yes | `number` |
| `targetName` | yes | `string` |
| `targetFormat` | yes | `'rgba16float' \| 'rgba32float'` |
| `slice` | yes | `number` |
| `descriptor` | yes | `Uint8Array` |
| `context` | yes | `WaterInfoContext` |

### waterInfoFramePublication

- **Kind**: `function`
- **Signature**: `(feature: object, viewIdentity: string, frameGeneration: number, deviceGeneration: number) => WaterInfoFramePublication | undefined`
- **Summary**: Public read returns a detached publication so callers cannot mutate retained frame state.

### WaterInfoFramePublication

- **Kind**: `interface`
- **Signature**: `interface WaterInfoFramePublication { viewIdentity; frameGeneration; deviceGeneration; graphResourceVersion; targets; rows; waterInfoAvailability; waveBodies, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `viewIdentity` | yes | `string` |
| `frameGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `graphResourceVersion` | yes | `string` |
| `targets` | yes | `readonly Readonly<{ targetName: string; targetFormat: 'rgba16float' \| 'rgba32float'; bank: 0 \| 1; e…` |
| `rows` | yes | `ReadonlyMap<string, WaterInfoDescriptorRow>` |
| `waterInfoAvailability` | yes | `ReadonlyMap<string, WaterInfoSourceAvailability>` |
| `waveBodies` | yes | `readonly WaterWaveUploadBody[]` |
| `waveUploadPlan` | yes | `WaterWaveUploadPlan` |
| `bindingSnapshots` | no | `readonly WaterInfoBindingSnapshot[]` |
| `gpuMeshes` | no | `readonly WaterGpuMeshZone[]` |

### WaterRenderCapabilities

- **Kind**: `type`
- **Signature**: `type WaterRenderCapabilities = ReturnType<typeof inspectWaterRenderCapabilities>`

### WaterRenderGraphInspection

- **Kind**: `interface`
- **Signature**: `interface WaterRenderGraphInspection { generation; passes; resources; shared?; waterInfo? }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `passes` | yes | `CompiledRenderGraphInfo['passes']` |
| `resources` | yes | `CompiledRenderGraphInfo['resources']` |
| `shared` | no | `Readonly<{ frameId: number; deviceGeneration: number; graph: WaterRenderGraphInspection; }>` |
| `waterInfo` | no | `readonly WaterInfoPublicationInspection[]` |

### WEBGPU_MIN_SAMPLED_TEXTURES_PER_SHADER_STAGE

- **Kind**: `const`
- **Signature**: `16`
- **Summary**: WebGPU's guaranteed `maxSampledTexturesPerShaderStage`: the portable authoring budget.

### withClipping

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, options: ClippingOptions) => MaterialAsset`
- **Summary**: Declare public clipping once on a root; children can override these ordinary values.

### zeroSsrAdmissionWork

- **Kind**: `function`
- **Signature**: `() => SsrAdmissionWork`
