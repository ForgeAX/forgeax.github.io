# @forgeax/engine/render

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 961 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render';
```

## 导出符号

### admitPointsLines

- **类型**: `function`
- **签名**: `(input: PointsLinesAdmissionInput) => Result<PointsLinesAdmission, PointsLinesAdmissionError>`
- **说明**: Validate one complete Points/Lines candidate before any renderer publication.

### admitReflectionProbe

- **类型**: `function`
- **签名**: `(input: ReflectionProbeInput, current: { readonly acceptedCount: number; readonly acceptedBytes: number; }, limits?: ReflectionProbeAdmissionLimits) => ReflectionProbeAdmission`

### admitSingleLayerMediumSubmission

- **类型**: `function`
- **签名**: `(input: SurfaceGpuSubmissionInput) => Result<SurfaceGpuSubmissionAdmission, SurfaceGpuSubmissionError>`
- **说明**: Admit the two Surface passes together.

### admitSsrM0

- **类型**: `function`
- **签名**: `(input: SsrAdmissionInput) => SsrAdmissionResult`

### admitSsrSpatial

- **类型**: `function`
- **签名**: `(input: { readonly camera: SsrSpatialCamera; readonly environment: SsrSpatialEnvironment; }) => SsrSpatialAdmission`

### advanceProbeFilter

- **类型**: `function`
- **签名**: `(state: ProbeFilterState) => { readonly probeIndex: number; readonly faceIndex: number; readonly mipLevel: number; } | undefined`

### AMBIENT_OCCLUSION_INHERIT

- **类型**: `const`
- **签名**: `-1`

### AMBIENT_OCCLUSION_QUALITY_HIGH

- **类型**: `const`
- **签名**: `100`

### AMBIENT_OCCLUSION_QUALITY_LOW

- **类型**: `const`
- **签名**: `25`

### AMBIENT_OCCLUSION_QUALITY_MEDIUM

- **类型**: `const`
- **签名**: `50`

### AmbientOcclusion

- **类型**: `component`
- **签名**: `Component<"AmbientOcclusion", { readonly enabled: "bool"; readonly radius: "f32"; readonly bias: "f32"; readonly intensity: "f32"; readonly power: "f32"; readonly fadeDistance: "f32"; readonly fadeRa…`
- **说明**: An absent override inherits the project; zero is an authored numeric value.

### AmbientOcclusionData

- **类型**: `type`
- **签名**: `type AmbientOcclusionData = ShapeOf<SchemaOf<typeof AmbientOcclusion>>`

### ambientOcclusionParameters

- **类型**: `function`
- **签名**: `(data: AmbientOcclusionData) => Result<Omit<SsaoParameterConfig, "method">, PostProcessError>`

### AmbientOcclusionSettings

- **类型**: `type`
- **签名**: `type AmbientOcclusionSettings = NonNullable< NonNullable<RenderPipelineAsset['config']>['ambientOcclusion'] >`

### AndroidBackendPolicy

- **类型**: `type`
- **签名**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`
- **说明**: First-version options bag (intentionally empty; reserved for v0.1).

### Antialias

- **类型**: `type`
- **签名**: `type Antialias = 'none' | 'fxaa' | 'msaa' | 'msaa-fxaa' | 'taa' | 'smaa' | 'tsr'`
- **说明**: Anti-alias mode discriminator literal union (feat-20260528-fxaa-post-processing / w2; feat-20260604-learn-render-4-10-anti-aliasing-msaa adds `'msaa'`).

### ANTIALIAS_FXAA

- **类型**: `const`
- **签名**: `1`
- **说明**: Numeric encoding of FXAA anti-aliasing (schema value for `antialias`).

### ANTIALIAS_MSAA

- **类型**: `const`
- **签名**: `2`
- **说明**: Numeric encoding of MSAA multi-sample anti-aliasing (schema value for `antialias`).

### ANTIALIAS_MSAA_FXAA

- **类型**: `const`
- **签名**: `6`
- **说明**: Four-sample geometry coverage followed by FXAA on the resolved output.

### ANTIALIAS_NONE

- **类型**: `const`
- **签名**: `0`
- **说明**: Numeric encoding of anti-alias disabled (schema value for `antialias`).

### ANTIALIAS_SMAA

- **类型**: `const`
- **签名**: `4`
- **说明**: SMAA 1x Medium: spatial color edges, area weights, linear neighborhood blend.

### ANTIALIAS_TAA

- **类型**: `const`
- **签名**: `3`
- **说明**: Numeric encoding of temporal anti-aliasing (schema value for `antialias`).

### ANTIALIAS_TSR

- **类型**: `const`
- **签名**: `5`
- **说明**: Temporal super resolution; shares view/submit ownership with TAA.

### appliedOutputColorSpace

- **类型**: `function`
- **签名**: `(colorSpace: OutputColorSpace) => OutputColorSpaceReport`

### applyAmbientOcclusionQuality

- **类型**: `function`
- **签名**: `(authored: SsaoParameterConfig, budget: RenderQualityBudgets["ambientOcclusion"] | undefined) => SsaoParameterConfig`
- **说明**: Preserve authored AO appearance and algorithm; only bound its declared work.

### AsyncDynamicGeometryHost

- **类型**: `interface`
- **签名**: `interface AsyncDynamicGeometryHost { currentGeneration; dynamicGeometryCurrentness?; prepareDynamicGeometry; prepareDynamicGeometryCandidates; prepareMeshResidency }`
- **说明**: Source mutation stays synchronous; physical preparation may cross a realm.

| 成员 | 必填 | 类型 |
|---|---|---|
| `currentGeneration` | 是 | `() => number \| undefined` |
| `dynamicGeometryCurrentness` | 否 | `(world: World) => object \| undefined` |
| `prepareDynamicGeometry` | 是 | `(input: DynamicGeometryPrepareInput, options?: { readonly signal?: AbortSignal }) => Promise<Result<DynamicGeometryCandidate, DynamicGeometryErr…` |
| `prepareDynamicGeometryCandidates` | 是 | `(inputs: readonly DynamicGeometryPrepareInput[], options?: { readonly signal?: A…) => Promise<Result<readonly DynamicGeometryCandidate[], Dynamic…` |
| `prepareMeshResidency` | 是 | `(world: World, meshHandle: AssetHandle<'mesh'>, options?: { readonly signal?: Ab…) => Promise<Result<PreparedMeshResidency, MeshResidencyError>>` |

### Atmosphere

- **类型**: `component`
- **签名**: `Component<"Atmosphere", { readonly backgroundOnly: "bool"; readonly planetRadius: "f32"; readonly atmosphereHeight: "f32"; readonly rayleighScattering: "array<f32, 3>"; readonly rayleighScaleHeight: …`
- **说明**: Spherical atmosphere: public lengths are meters, coefficients are inverse meters.

### AtmosphereInvalidParameterError

- **类型**: `class`
- **签名**: `class AtmosphereInvalidParameterError`

### attachBarrelDistortionCameraFrame

- **类型**: `function`
- **签名**: `(mapping: BarrelDistortionMapping, camera: BarrelDistortionCameraFrame) => BarrelDistortionMapping`
- **说明**: Detach current unjittered camera facts at the submission boundary.

### AutoExposureCapabilityUnavailableDetail

- **类型**: `interface`
- **签名**: `interface AutoExposureCapabilityUnavailableDetail { capability; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `capability` | 是 | `'compute' \| 'storage-buffer'` |
| `generation` | 是 | `number` |

### AutoExposureCapabilityUnavailableError

- **类型**: `class`
- **签名**: `class AutoExposureCapabilityUnavailableError`

### AutoExposureError

- **类型**: `type`
- **签名**: `type AutoExposureError = | AutoExposureInvalidParameterError | AutoExposureCapabilityUnavailableError | AutoExposureStaleGenerationError | AutoExposureStageFailedError`

### AutoExposureErrorCode

- **类型**: `type`
- **签名**: `type AutoExposureErrorCode = keyof AutoExposureErrorDetailByCode`

### AutoExposureErrorDetail

- **类型**: `type`
- **签名**: `type AutoExposureErrorDetail = AutoExposureErrorDetailByCode[AutoExposureErrorCode]`

### AutoExposureErrorDetailByCode

- **类型**: `type`
- **签名**: `type AutoExposureErrorDetailByCode = { 'auto-exposure-invalid-parameter': AutoExposureInvalidParameterDetail; 'auto-exposure-capability-unavailable': AutoExposureCapabilityUnavailableDetail; 'auto-ex…`

### AutoExposureErrorRecord

- **类型**: `type`
- **签名**: `type AutoExposureErrorRecord = { [C in AutoExposureErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: AutoExposureErrorDetailByCode[C]; }; }[AutoExposu…`

### AutoExposureInspection

- **类型**: `interface`
- **签名**: `interface AutoExposureInspection { requested; actual; actualState; fallback; lastKnownGood; targetGeneration; recentFailure?; reset, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `CameraExposure` |
| `actual` | 是 | `number \| null` |
| `actualState` | 是 | `AutoExposureActualState` |
| `fallback` | 是 | `number` |
| `lastKnownGood` | 是 | `number` |
| `targetGeneration` | 是 | `number` |
| `recentFailure` | 否 | `AutoExposureError` |
| `reset` | 是 | `readonly AutoExposureResetReason[]` |
| `cost` | 是 | `AutoExposureCost` |
| `receipt` | 是 | `AutoExposureReceipt` |

### AutoExposureInspectionInput

- **类型**: `interface`
- **签名**: `interface AutoExposureInspectionInput { actualState?; recentFailure? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `actualState` | 否 | `AutoExposureActualState` |
| `recentFailure` | 否 | `AutoExposureError \| AutoExposureErrorRecord` |

### AutoExposureInvalidParameterDetail

- **类型**: `interface`
- **签名**: `interface AutoExposureInvalidParameterDetail { field; value; expected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `string` |
| `value` | 是 | `number` |
| `expected` | 是 | `string` |

### AutoExposureInvalidParameterError

- **类型**: `class`
- **签名**: `class AutoExposureInvalidParameterError`

### AutoExposureReceipt

- **类型**: `interface`
- **签名**: `interface AutoExposureReceipt { frameId; committed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `committed` | 是 | `boolean` |

### AutoExposureResetReason

- **类型**: `type`
- **签名**: `type AutoExposureResetReason = | 'camera-change' | 'manual-mode' | 'device-lost' | 'stale-generation'`

### AutoExposureStageFailedDetail

- **类型**: `interface`
- **签名**: `interface AutoExposureStageFailedDetail { stage; operation; cause }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `'prepare' \| 'record'` |
| `operation` | 是 | `string` |
| `cause` | 是 | `unknown` |

### AutoExposureStageFailedError

- **类型**: `class`
- **签名**: `class AutoExposureStageFailedError`

### AutoExposureStaleGenerationDetail

- **类型**: `interface`
- **签名**: `interface AutoExposureStaleGenerationDetail { expectedGeneration; actualGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `expectedGeneration` | 是 | `number` |
| `actualGeneration` | 是 | `number` |

### AutoExposureStaleGenerationError

- **类型**: `class`
- **签名**: `class AutoExposureStaleGenerationError`

### BakeDataKey

- **类型**: `interface`
- **签名**: `interface BakeDataKey { lod }`
- **说明**: Identity of one baked lighting record: a persistent scene entity plus the LOD level it covers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `lod` | 是 | `number \| 'shared'` |

### BakeDataRecord

- **类型**: `interface`
- **签名**: `interface BakeDataRecord { key; fingerprint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `BakeDataKey` |
| `fingerprint` | 是 | `string` |

### BakeDataResolution

- **类型**: `interface`
- **签名**: `interface BakeDataResolution { baked; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `baked` | 是 | `readonly BakeDataRecord[]` |
| `diagnostics` | 是 | `readonly BakeDataStaleDiagnostic[]` |

### BakeDataStaleDiagnostic

- **类型**: `interface`
- **签名**: `interface BakeDataStaleDiagnostic { code; expected; hint; detail }`
- **说明**: One diagnostic per scene: these records are ignored and lit in realtime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'bake-data-stale'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly sceneSourceKey: string; readonly stale: readonly BakeDataKey[]; }` |

### BakedFieldInspection

- **类型**: `interface`
- **签名**: `interface BakedFieldInspection { gather; state; generation; submittedFrames; pixelCount; volume?; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gather` | 是 | `'baked'` |
| `state` | 是 | `'preparing' \| 'ready' \| 'failed'` |
| `generation` | 是 | `number` |
| `submittedFrames` | 是 | `number` |
| `pixelCount` | 是 | `number` |
| `volume` | 否 | `{ readonly guid: string; readonly digest: string; readonly dimensions: readonly [number, number, nu…` |
| `error` | 否 | `Pick<RhiError, 'code' \| 'expected' \| 'hint' \| 'detail'>` |

### bakeFingerprint

- **类型**: `function`
- **签名**: `(input: BakeFingerprintInput) => string`
- **说明**: SHA-256 over a canonical encoding of the bake inputs, as lowercase hex.

### BakeFingerprintInput

- **类型**: `interface`
- **签名**: `interface BakeFingerprintInput { meshContentHash; worldTransform; materialHash; lightHashes; settingsHash; algorithmVersion }`
- **说明**: Everything a baked record depends on, re-derived from the live scene when the record is read.

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshContentHash` | 是 | `string` |
| `worldTransform` | 是 | `ArrayLike<number>` |
| `materialHash` | 是 | `string` |
| `lightHashes` | 是 | `readonly string[]` |
| `settingsHash` | 是 | `string` |
| `algorithmVersion` | 是 | `number` |

### BARREL_DISTORTION_FEATURE_IDENTITY

- **类型**: `const`
- **签名**: `"fullscreen.forgeax.barrel-distortion"`

### BARREL_DISTORTION_POST_PROCESS_ID

- **类型**: `const`
- **签名**: `"fullscreen.forgeax.barrel-distortion"`
- **说明**: One graph-valid identity for the barrel stage, feature and shader prewarm.

### BARREL_DISTORTION_WGSL

- **类型**: `const`
- **签名**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **说明**: Manifest-equivalent WGSL for the bounded analytic model.

### BARREL_DISTORTION_WGSL_COORDINATE

- **类型**: `const`
- **签名**: `"\nstruct BarrelDistortionParams {\n strength : f32,\n centerX : f32,\n centerY : f32,\n radiusSquared : f32,\n};\n\nfn barrel_distortion_display_to_scene_uv(\n inputUv : vec2<f32>,\n params : Barrel…`
- **说明**: The coordinate function is exported beside the production shader so a real f32 device probe can compile exactly the same implementation.

### BarrelDistortion

- **类型**: `component`
- **签名**: `Component<"BarrelDistortion", { readonly strength: "f32"; readonly centerX: "f32"; readonly centerY: "f32"; }>`
- **说明**: Camera companion that applies the bounded first-order barrel model.

### BarrelDistortionCameraFrame

- **类型**: `interface`
- **签名**: `interface BarrelDistortionCameraFrame { viewMatrix; projectionMatrix }`
- **说明**: Camera matrices paired with the mapping's accepted render frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewMatrix` | 是 | `ArrayLike<number>` |
| `projectionMatrix` | 是 | `ArrayLike<number>` |

### BarrelDistortionData

- **类型**: `type`
- **签名**: `type BarrelDistortionData = ShapeOf<SchemaOf<typeof BarrelDistortion>>`

### BarrelDistortionFeatureFrame

- **类型**: `interface`
- **签名**: `interface BarrelDistortionFeatureFrame { views }`
- **说明**: Explicit Feature registration for users who contribute the warp through the Feature host.

| 成员 | 必填 | 类型 |
|---|---|---|
| `views` | 是 | `readonly string[]` |

### BarrelDistortionInspection

- **类型**: `interface`
- **签名**: `interface BarrelDistortionInspection { effectiveMapping; extent; lastKnownGood }`
- **说明**: Detached output-space barrel facts for the most recently accepted picture.

| 成员 | 必填 | 类型 |
|---|---|---|
| `effectiveMapping` | 是 | `BarrelDistortionMapping \| undefined` |
| `extent` | 是 | `Extent2D \| undefined` |
| `lastKnownGood` | 是 | `boolean` |

### BarrelDistortionInvalidParameterDetail

- **类型**: `interface`
- **签名**: `interface BarrelDistortionInvalidParameterDetail { field; value; expected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `'width' \| 'height' \| 'strength' \| 'centerX' \| 'centerY'` |
| `value` | 是 | `number` |
| `expected` | 是 | `string` |

### BarrelDistortionInvalidParameterError

- **类型**: `class`
- **签名**: `class BarrelDistortionInvalidParameterError`

### BarrelDistortionMapping

- **类型**: `interface`
- **签名**: `interface BarrelDistortionMapping { width; height; aspect; strength; centerX; centerY; radiusSquared; camera? }`
- **说明**: One immutable mapping used by the output pass and display interaction.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `aspect` | 是 | `number` |
| `strength` | 是 | `number` |
| `centerX` | 是 | `number` |
| `centerY` | 是 | `number` |
| `radiusSquared` | 是 | `number` |
| `camera` | 否 | `BarrelDistortionCameraFrame` |

### beginProbeIblUpdate

- **类型**: `function`
- **签名**: `(output: ProbeIblOutput) => ProbeIblUpdate`

### BLOOM_DISABLED

- **类型**: `const`
- **签名**: `0`
- **说明**: Numeric encoding of bloom disabled (schema value for `bloom`).

### BLOOM_ENABLED

- **类型**: `const`
- **签名**: `1`
- **说明**: Numeric encoding of bloom enabled (schema value for `bloom`).

### BLOOM_QUALITY_HIGH

- **类型**: `const`
- **签名**: `5`

### BLOOM_QUALITY_LOW

- **类型**: `const`
- **签名**: `3`

### BLOOM_QUALITY_MEDIUM

- **类型**: `const`
- **签名**: `4`

### BloomEnabled

- **类型**: `type`
- **签名**: `type BloomEnabled = 'off' | 'on'`
- **说明**: Bloom enabled discriminator literal union (feat-20260531-bloom-first-declarative-render-graph-pass / w2).

### BloomInspection

- **类型**: `interface`
- **签名**: `interface BloomInspection { graphStatus; enabled; levelCount; levelDimensions; horizontalPassCount; verticalPassCount; targetCount; targetBytes, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `graphStatus` | 是 | `BloomGraphStatus` |
| `enabled` | 是 | `boolean` |
| `levelCount` | 是 | `number` |
| `levelDimensions` | 是 | `readonly Extent2D[]` |
| `horizontalPassCount` | 是 | `number` |
| `verticalPassCount` | 是 | `number` |
| `targetCount` | 是 | `number` |
| `targetBytes` | 是 | `number` |
| `resourceCount` | 是 | `number` |
| `passCount` | 是 | `number` |
| `encodeCount` | 是 | `number` |
| `bindGroupCount` | 是 | `number` |
| `uploadCount` | 是 | `number` |
| `residentChildBytes` | 是 | `number` |
| `generation` | 是 | `number` |
| `state` | 是 | `'off' \| 'active' \| 'retiring'` |

### BloomQuality

- **类型**: `type`
- **签名**: `type BloomQuality = | typeof BLOOM_QUALITY_LOW | typeof BLOOM_QUALITY_MEDIUM | typeof BLOOM_QUALITY_HIGH`

### boxProjectReflectionDirection

- **类型**: `function`
- **签名**: `(direction: readonly [number, number, number], boxCenter: readonly [number, number, number], halfExtents: readonly [number, number, number], point: readonly [number, number, number]) => [number, numb…`

### buildCubeCameraFaceViews

- **类型**: `function`
- **签名**: `(input: CubeCameraFaceViewInput) => CubeCameraFaceView[]`
- **说明**: Build the only supported +X,-X,+Y,-Y,+Z,-Z cube orientation.

### buildPlanarReflectionView

- **类型**: `function`
- **签名**: `(input: PlanarReflectionViewInput) => { position: vec3.Vec3; world: mat4.Mat4; view: mat4.Mat4; projection: Float32Array<ArrayBufferLike>; viewProjection: mat4.Mat4; plane: number[]; } | undefined`
- **说明**: Three Reflector's reflected eye/forward/up, with a WebGPU [0,1] oblique near plane.

### buildReflectionProbeTable

- **类型**: `function`
- **签名**: `(rows: readonly ReflectionProbeTableRow[]) => ReflectionProbeTable`

### Camera

- **类型**: `component`
- **签名**: `Component<"Camera", { readonly cullMask: "f64"; readonly orderOpaqueByLayer: "bool"; readonly fov: "f32"; readonly aspect: "f32"; readonly near: "f32"; readonly far: "f32"; readonly projection: "f32"…`
- **说明**: Camera projection parameters (perspective + orthographic variants) + tonemap trio (mode + exposure + whitePoint).

### CAMERA_BLOOM_INTENSITY_MAX

- **类型**: `const`
- **签名**: `8`

### CAMERA_BLOOM_INTENSITY_MIN

- **类型**: `const`
- **签名**: `0`
- **说明**: Bloom intensity is a linear HDR add-back multiplier.

### CAMERA_BLOOM_RADIUS_MAX

- **类型**: `const`
- **签名**: `1`

### CAMERA_BLOOM_RADIUS_MIN

- **类型**: `const`
- **签名**: `0`
- **说明**: Mix each Gaussian level's weight toward its complementary radius weight.

### CAMERA_BLOOM_SMOOTH_WIDTH_MAX

- **类型**: `const`
- **签名**: `1`

### CAMERA_BLOOM_SMOOTH_WIDTH_MIN

- **类型**: `const`
- **签名**: `0`
- **说明**: Absolute luminance interval above the threshold used by the smooth highpass.

### CAMERA_BLOOM_THRESHOLD_MAX

- **类型**: `const`
- **签名**: `65504`

### CAMERA_BLOOM_THRESHOLD_MIN

- **类型**: `const`
- **签名**: `-1`
- **说明**: Bloom threshold is expressed in scene-linear Rec.709 luminance.

### CAMERA_EXPOSURE_MODE_AUTO

- **类型**: `const`
- **签名**: `1`
- **说明**: Numeric encoding of GPU-adapted exposure in the Camera SoA column.

### CAMERA_EXPOSURE_MODE_AUTO_UE

- **类型**: `const`
- **签名**: `2`
- **说明**: GPU-adapted exposure with UE's EV transition and view-history reset.

### CAMERA_EXPOSURE_MODE_MANUAL

- **类型**: `const`
- **签名**: `0`
- **说明**: Numeric encoding of manual exposure in the Camera SoA column.

### CAMERA_PROJECTION_ORTHOGRAPHIC

- **类型**: `const`
- **签名**: `1`
- **说明**: Numeric encoding of orthographic projection (schema value for `projection`).

### CAMERA_PROJECTION_PERSPECTIVE

- **类型**: `const`
- **签名**: `0`
- **说明**: Numeric encoding of perspective projection (schema value for `projection`).

### CAMERA_TEMPERATURE_MAX

- **类型**: `const`
- **签名**: `40000`

### CAMERA_TEMPERATURE_MIN

- **类型**: `const`
- **签名**: `1000`
- **说明**: Product-supported white-balance temperature range in Kelvin.

### CAMERA_TINT_MAX

- **类型**: `const`
- **签名**: `1`

### CAMERA_TINT_MIN

- **类型**: `const`
- **签名**: `-1`
- **说明**: Product-supported normalized tint range.

### CameraData

- **类型**: `type`
- **签名**: `type CameraData = ShapeOf<SchemaOf<typeof Camera>>`

### CameraError

- **类型**: `class`
- **签名**: `class CameraError`
- **说明**: Structured Camera error; callers can branch on the closed `code` union.

### CameraErrorCode

- **类型**: `type`
- **签名**: `type CameraErrorCode = | 'camera-exposure-invalid' | 'camera-color-grading-invalid' | 'camera-exposure-mode-invalid' | 'camera-tonemap-invalid' | 'camera-antialias-invalid' | 'camera-bloom-invalid' |…`
- **说明**: Closed validation failures for the Camera authoring/column boundary.

### CameraErrorDetail

- **类型**: `interface`
- **签名**: `interface CameraErrorDetail { field; actual; expected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `string` |
| `actual` | 是 | `number \| string` |
| `expected` | 是 | `string` |

### CameraExposure

- **类型**: `type`
- **签名**: `type CameraExposure = | { readonly kind: 'manual'; readonly multiplier: number } | { readonly kind: 'auto'; readonly adaptation?: 'ue-eye-adaptation'; readonly fallback: number; readonly compensation…`
- **说明**: Closed public exposure authoring contract shared by all camera routes.

### cameraExposureColumns

- **类型**: `function`
- **签名**: `(exposure: CameraExposure) => Pick<CameraData, "exposureMode" | "exposure" | "compensationEv" | "rangeEv" | "rates">`
- **说明**: Encode exposure for Camera creation or a Camera component patch.

### cameraExposureFromColumns

- **类型**: `function`
- **签名**: `(input: Pick<CameraData, "exposureMode" | "exposure" | "compensationEv" | "rangeEv" | "rates">) => CameraExposure`
- **说明**: Project the Camera SoA columns back into the public closed union.

### CameraOutputSnapshot

- **类型**: `interface`
- **签名**: `interface CameraOutputSnapshot { exposure; temperature; tint; colorLut; colorLutStrength }`
- **说明**: Camera-owned color/exposure facts projected once at the frame boundary.

| 成员 | 必填 | 类型 |
|---|---|---|
| `exposure` | 是 | `CameraExposure` |
| `temperature` | 是 | `number` |
| `tint` | 是 | `number` |
| `colorLut` | 是 | `number` |
| `colorLutStrength` | 是 | `number` |

### CameraProjection

- **类型**: `type`
- **签名**: `type CameraProjection = 'perspective' | 'orthographic'`
- **说明**: Projection discriminator literal union (AC-16 narrowing surface).

### cameraProjectionFromF32

- **类型**: `function`
- **签名**: `(value: number) => CameraProjection`
- **说明**: Map a `camera.projection` numeric value to the closed `CameraProjection` string-literal union.

### CameraView

- **类型**: `component`
- **签名**: `Component<"CameraView", { readonly viewport: "array<f32, 4>"; readonly order: "i32"; readonly resolutionScale: "f32"; readonly maxRenderShortSide: "u32"; readonly updateInterval: "u32"; readonly enab…`
- **说明**: Opt a Camera into ordered multi-view composition.

### CameraViewData

- **类型**: `type`
- **签名**: `type CameraViewData = ShapeOf<SchemaOf<typeof CameraView>>`

### CameraViewInspection

- **类型**: `interface`
- **签名**: `interface CameraViewInspection { bloom; ssr; dynamicResolution; entityKey; eye?; viewport; width; height, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bloom` | 是 | `BloomInspection` |
| `ssr` | 是 | `SsrSpatialInspection` |
| `dynamicResolution` | 是 | `\| DynamicResolutionInspection \| undefined` |
| `entityKey` | 是 | `number` |
| `eye` | 否 | `StereoEye` |
| `viewport` | 是 | `readonly [number, number, number, number]` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `renderedFrames` | 是 | `number` |
| `output` | 是 | `'screen' \| 'texture'` |
| `passes` | 是 | `readonly string[]` |
| `temporal` | 是 | `TemporalInspection` |
| `frustum` | 是 | `{ readonly total: number; readonly culled: number }` |
| `visibility` | 是 | `{ readonly explicitlyHidden: number }` |
| `diffuseGi` | 否 | `RenderInspection['diffuseGi']` |

### CameraViewInvalidError

- **类型**: `class`
- **签名**: `class CameraViewInvalidError`

### CanvasTexture

- **类型**: `class`
- **签名**: `class CanvasTexture { update(), dispose() }`
- **说明**: Canvas pixels stay with the author; each Renderer owns its uploaded texture.

### CanvasTextureSource

- **类型**: `interface`
- **签名**: `interface CanvasTextureSource { source }`
- **说明**: Copyable runtime material reference; native pixels stay with the CanvasTexture owner.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'canvas'` |

### CapsuleShadow

- **类型**: `component`
- **签名**: `Component<"CapsuleShadow", {}>`
- **说明**: Opt a skinned MeshRenderer into capsule directional shadows.

### CapsuleShadowFallbackReason

- **类型**: `type`
- **签名**: `type CapsuleShadowFallbackReason = | 'forward-path' | 'forward-direct-output' | 'forward-prepass-disabled' | 'pose-unavailable' | 'not-skinned' | 'no-shadow-capsules' | 'no-shadow-caster-pass' | 'no-…`
- **说明**: Why an entity that requested capsule shadows still rasterizes its mesh into the directional cascades.

### CapsuleShadowInspection

- **类型**: `interface`
- **签名**: `interface CapsuleShadowInspection { requested; admitted; capsuleCount; droppedCapsules; fallbacks; tileCount; tileOverflow }`
- **说明**: Detached capsule-shadow facts from one completed frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `number` |
| `admitted` | 是 | `number` |
| `capsuleCount` | 是 | `number` |
| `droppedCapsules` | 是 | `number` |
| `fallbacks` | 是 | `Readonly<Partial<Record<CapsuleShadowFallbackReason, number>>>` |
| `tileCount` | 是 | `number` |
| `tileOverflow` | 是 | `number` |

### CapsuleShadowSnapshot

- **类型**: `type`
- **签名**: `type CapsuleShadowSnapshot = | { readonly status: 'ready'; readonly capsules: Float32Array } | { readonly status: Extract< CapsuleShadowFallbackReason, 'not-skinned' | 'no-shadow-capsules' | 'pose-un…`
- **说明**: Borrowed actual task output; never copied into Scene rows or publication packets.

### CaptureFaceKind

- **类型**: `type`
- **签名**: `type CaptureFaceKind = 'planar' | 'probe' | 'cube'`
- **说明**: Per-Feature capture policy: decides which capture faces a render Feature records into.

### classifyOitDraw

- **类型**: `function`
- **签名**: `(input: { readonly materialShaderId: string | undefined; readonly skinned: boolean; readonly renderState: MaterialRenderState | undefined; readonly fragmentEntry: string | undefined; }) => OitDrawEli…`
- **说明**: Classify one transparent draw for weighted blended accumulation.

### ClippingContractError

- **类型**: `class`
- **签名**: `class ClippingContractError`

### ClippingOptions

- **类型**: `interface`
- **签名**: `interface ClippingOptions { planes; intersection?; clipShadows?; caps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `planes` | 是 | `readonly ClippingPlane[]` |
| `intersection` | 否 | `boolean` |
| `clipShadows` | 否 | `boolean` |
| `caps` | 否 | `boolean` |

### ClippingPlane

- **类型**: `type`
- **签名**: `type ClippingPlane = readonly [x: number, y: number, z: number, constant: number]`
- **说明**: World-space Hessian plane: dot(normal, position) + constant < 0 is clipped.

### ClippingPlanes

- **类型**: `component`
- **签名**: `Component<"ClippingPlanes", { readonly planes: "array<f32, 24>"; readonly count: "u32"; readonly intersection: "bool"; readonly clipShadows: "bool"; readonly caps: "bool"; }>`
- **说明**: Camera companion.

### clippingPlanesData

- **类型**: `function`
- **签名**: `(options: ClippingOptions) => ClippingPlanesData`

### ClippingPlanesData

- **类型**: `type`
- **签名**: `type ClippingPlanesData = ShapeOf<SchemaOf<typeof ClippingPlanes>>`

### Cloth

- **类型**: `component`
- **签名**: `Component<"Cloth", { readonly asset: "asset<cloth>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`

### clothPoseWriter

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`
- **说明**: Capture a publication target before a game or simulation step begins.

### CLOUD_LAYER_FEATURE_IDENTITY

- **类型**: `const`
- **签名**: `"forgeax.cloud-layer"`

### cloudCapabilitiesFromRhi

- **类型**: `function`
- **签名**: `(caps: Readonly<RhiCaps>) => CloudLayerInspection["capability"]`
- **说明**: Convert RHI facts without letting inspection invent physical measurements.

### CloudCompletedAdoption

- **类型**: `interface`
- **签名**: `interface CloudCompletedAdoption { requestRevision; worldIdentity; entity; frameId; deviceGeneration; graphGeneration; path; materialGuid?, … (+6) }`
- **说明**: Detached effective inputs of cloud work recorded for this view and confirmed by the exact ready Renderer receipt.

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestRevision` | 是 | `number` |
| `worldIdentity` | 是 | `string` |
| `entity` | 是 | `number` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `graphGeneration` | 是 | `number` |
| `path` | 是 | `'analytic' \| 'sampled' \| 'program'` |
| `materialGuid` | 否 | `string` |
| `instanceGuid` | 否 | `string` |
| `cookIdentity` | 是 | `string` |
| `programIdentity` | 否 | `string` |
| `values` | 是 | `Readonly<Record<string, CloudParameterValue>>` |
| `materialValues` | 否 | `Readonly<Record<string, CloudParameterValue>>` |
| `unavailableFields` | 是 | `Readonly<Record<string, 'inactive' \| 'unsupported'>>` |

### CloudGpuResourceEvidence

- **类型**: `type`
- **签名**: `type CloudGpuResourceEvidence = 'unavailable' | 'declared' | 'measured'`
- **说明**: Evidence level for bytes owned by the prepared GPU path.

### CloudLayerBudgetObservation

- **类型**: `interface`
- **签名**: `interface CloudLayerBudgetObservation { measured; physicalGpu; gpuTimestamp; quality; warmupFrames; sampleFrames; p50GpuMs; p95GpuMs, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `measured` | 是 | `boolean` |
| `physicalGpu` | 是 | `CloudPhysicalGpuEvidence` |
| `gpuTimestamp` | 是 | `boolean` |
| `quality` | 是 | `'low' \| 'medium' \| 'high' \| undefined` |
| `warmupFrames` | 是 | `number` |
| `sampleFrames` | 是 | `number` |
| `p50GpuMs` | 是 | `number \| undefined` |
| `p95GpuMs` | 是 | `number \| undefined` |
| `coldGenerationMs` | 是 | `number \| undefined` |
| `frameBudgetMs` | 是 | `number \| undefined` |
| `reason` | 否 | `string` |

### CloudLayerCacheInvalidDetail

- **类型**: `interface`
- **签名**: `interface CloudLayerCacheInvalidDetail { sourceKey; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |
| `reason` | 是 | `string` |

### CloudLayerCacheInvalidError

- **类型**: `class`
- **签名**: `class CloudLayerCacheInvalidError`

### CloudLayerCapabilityMissingDetail

- **类型**: `interface`
- **签名**: `interface CloudLayerCapabilityMissingDetail { capability }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `capability` | 是 | `string` |

### CloudLayerCapabilityMissingError

- **类型**: `class`
- **签名**: `class CloudLayerCapabilityMissingError`

### CloudLayerError

- **类型**: `type`
- **签名**: `type CloudLayerError = | CloudLayerInvalidParameterError | CloudLayerOwnerConflictError | CloudLayerCacheInvalidError | CloudLayerCapabilityMissingError | CloudLayerResourceFailureError`

### CloudLayerErrorCode

- **类型**: `type`
- **签名**: `type CloudLayerErrorCode = CloudLayerError['code']`

### CloudLayerInspection

- **类型**: `interface`
- **签名**: `interface CloudLayerInspection { completedAdoption?; mode0?; status; unavailableReason?; resourceStage; sourceKey; generation; candidateGeneration, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `completedAdoption` | 否 | `CloudCompletedAdoption` |
| `mode0` | 否 | `{ readonly viewId: string; readonly deviceGeneration: number; readonly materialIdentity: string; re…` |
| `status` | 是 | `CloudLayerInspectionStatus` |
| `unavailableReason` | 否 | `string` |
| `resourceStage` | 是 | `CloudLayerResourceStage` |
| `sourceKey` | 是 | `string \| undefined` |
| `generation` | 是 | `number \| undefined` |
| `candidateGeneration` | 是 | `number \| undefined` |
| `lkgGeneration` | 是 | `number \| undefined` |
| `shadowRevision` | 是 | `number \| undefined` |
| `temporalResets` | 是 | `number` |
| `lastTemporalReset` | 是 | `CloudTemporalResetReason \| undefined` |
| `resourceFacts` | 是 | `CloudLayerResourceFacts \| undefined` |
| `capability` | 是 | `{ readonly compute: boolean; readonly storageBuffer: boolean; readonly rgba16floatRenderable: boole…` |
| `budget` | 是 | `CloudLayerBudgetObservation` |

### CloudLayerInspectionInput

- **类型**: `interface`
- **签名**: `interface CloudLayerInspectionInput { authored; sourceKey?; generation?; candidateGeneration?; lkgGeneration?; shadowRevision?; temporalResets?; lastTemporalReset?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `authored` | 是 | `boolean` |
| `sourceKey` | 否 | `string` |
| `generation` | 否 | `number` |
| `candidateGeneration` | 否 | `number` |
| `lkgGeneration` | 否 | `number` |
| `shadowRevision` | 否 | `number` |
| `temporalResets` | 否 | `number` |
| `lastTemporalReset` | 否 | `CloudTemporalResetReason` |
| `resourceFacts` | 否 | `CloudLayerResourceFacts` |
| `capability` | 否 | `Partial<CloudLayerInspection['capability']>` |
| `degraded` | 否 | `boolean` |
| `unavailableReason` | 否 | `string` |
| `budget` | 否 | `Partial<CloudLayerBudgetObservation>` |

### CloudLayerInspectionStatus

- **类型**: `type`
- **签名**: `type CloudLayerInspectionStatus = 'off' | 'available' | 'unavailable' | 'degraded'`

### CloudLayerInvalidParameterDetail

- **类型**: `interface`
- **签名**: `interface CloudLayerInvalidParameterDetail { field; value; expected }`
- **说明**: Closed errors produced by the CloudLayer authoring and resource route.

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `string` |
| `value` | 是 | `unknown` |
| `expected` | 是 | `string` |

### CloudLayerInvalidParameterError

- **类型**: `class`
- **签名**: `class CloudLayerInvalidParameterError`

### CloudLayerOwnerConflictDetail

- **类型**: `interface`
- **签名**: `interface CloudLayerOwnerConflictDetail { count }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |

### CloudLayerOwnerConflictError

- **类型**: `class`
- **签名**: `class CloudLayerOwnerConflictError`

### CloudLayerResourceFacts

- **类型**: `interface`
- **签名**: `interface CloudLayerResourceFacts { generation; cacheBytes; shadowBytes; historyBytes; inFlightBytes; residentBytes; resourceCount; gpuEvidence, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `cacheBytes` | 是 | `number` |
| `shadowBytes` | 是 | `number` |
| `historyBytes` | 是 | `number` |
| `inFlightBytes` | 是 | `number` |
| `residentBytes` | 是 | `number` |
| `resourceCount` | 是 | `number` |
| `gpuEvidence` | 是 | `CloudGpuResourceEvidence` |
| `declaredShadowBytes` | 是 | `number` |
| `declaredHistoryBytes` | 是 | `number` |
| `declaredResidentBytes` | 是 | `number` |
| `declaredResourceCount` | 是 | `number` |
| `measuredGpuResourceCount` | 是 | `number` |
| `cacheResolution` | 是 | `number` |
| `shadowResolution` | 是 | `number` |

### CloudLayerResourceFailureDetail

- **类型**: `interface`
- **签名**: `interface CloudLayerResourceFailureDetail { stage; generation; cause? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `'cache' \| 'shadow' \| 'view' \| 'history' \| 'retire'` |
| `generation` | 是 | `number` |
| `cause` | 否 | `unknown` |

### CloudLayerResourceFailureError

- **类型**: `class`
- **签名**: `class CloudLayerResourceFailureError`

### CloudLayerResourceStage

- **类型**: `type`
- **签名**: `type CloudLayerResourceStage = 'none' | 'candidate' | 'accepted' | 'lkg' | 'recovering'`

### CloudPhysicalGpuEvidence

- **类型**: `type`
- **签名**: `type CloudPhysicalGpuEvidence = 'unknown' | 'available' | 'unavailable'`
- **说明**: Physical-adapter evidence is explicit; RHI backend labels cannot prove it.

### CloudShadowProjection

- **类型**: `interface`
- **签名**: `interface CloudShadowProjection { revision; resolution; range; texelSize; center; origin; right; up, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `revision` | 是 | `number` |
| `resolution` | 是 | `number` |
| `range` | 是 | `number` |
| `texelSize` | 是 | `number` |
| `center` | 是 | `CloudRgb` |
| `origin` | 是 | `CloudRgb` |
| `right` | 是 | `CloudRgb` |
| `up` | 是 | `CloudRgb` |
| `sunDirection` | 是 | `CloudRgb` |
| `lowSun` | 是 | `boolean` |

### CloudTemporalResetReason

- **类型**: `type`
- **签名**: `type CloudTemporalResetReason = | 'authoring-generation' | 'camera-cut' | 'resize' | 'recovery' | 'time-discontinuity' | 'cloud-shadow-revision' | 'device-generation' | 'history-missing' | 'reproject…`

### commitProbeFilterStep

- **类型**: `function`
- **签名**: `(state: ProbeFilterState, success: boolean) => ProbeFilterState`

### composeSingleLayerMediumColor

- **类型**: `function`
- **签名**: `(input: { readonly optics: SingleLayerMediumOptics; readonly background: Color3; readonly reflection: Color3; readonly foamColor?: Color3; readonly coverage?: number; readonly foam?: number; }) => Co…`
- **说明**: Compose linear HDR terms after exactly one Fresnel allocation.

### composeSsrReflection

- **类型**: `function`
- **签名**: `(input: SsrCompositionInput) => SsrCompositionResult`
- **说明**: Apply the M0 reflection replacement contract without owning an SSR pass.

### computeInvRangeSquared

- **类型**: `function`
- **签名**: `(range: number) => number`
- **说明**: Convert PointLight / SpotLight `range` (meters) to `1 / range^2`.

### createAsyncDynamicGeometryHost

- **类型**: `function`
- **签名**: `(renderer: Renderer) => AsyncDynamicGeometryHost`
- **说明**: Adapt an actual local Renderer without changing its synchronous admission owner.

### createAutoExposureError

- **类型**: `function`
- **签名**: `(input: AutoExposureErrorInput | AutoExposureErrorRecord) => AutoExposureError`

### createAutoExposureInspection

- **类型**: `function`
- **签名**: `(input: AutoExposureInspectionInput) => Readonly<AutoExposureInspection>`
- **说明**: Project detached bounded facts; GPU handles and histogram buckets never cross this boundary.

### createBarrelDistortionMapping

- **类型**: `function`
- **签名**: `(width: number, height: number, input: Partial<BarrelDistortionData> | undefined) => Result<BarrelDistortionMapping, BarrelDistortionInvalidParameterError>`
- **说明**: Derive the output-sized mapping, including the auto-crop normalization.

### createBarrelDistortionRenderFeature

- **类型**: `function`
- **签名**: `() => RenderFeature<BarrelDistortionFeatureFrame>`

### createClothFeature

- **类型**: `function`
- **签名**: `(options?: DeformationOptions) => RenderFeature<readonly Surface[]>`

### createCloudShadowProjection

- **类型**: `function`
- **签名**: `(input: { readonly center: CloudRgb; readonly sunDirection: CloudRgb; readonly range: number; readonly resolution?: number; readonly verticalBasisThreshold?: number; readonly snapTexelSize?: number; …`
- **说明**: Build a camera-independent light-space projection.

### createDynamicGeometryLifecycle

- **类型**: `function`
- **签名**: `(maxCandidates?: number, maxMeshBytes?: number, options?: DynamicGeometryLifecycleOptions) => DynamicGeometryLifecycle`

### createIblKernelCache

- **类型**: `function`
- **签名**: `(generation: number) => IblKernelCache`
- **说明**: Fresh kernel identities; the renderer DeviceScope owns reuse and retirement.

### createProbeFilterState

- **类型**: `function`
- **签名**: `(input: { readonly probeIndex: number; readonly faceCount?: number; readonly mipCount: number; readonly activeGeneration?: number; }) => ProbeFilterState`

### createProbeIblOutput

- **类型**: `function`
- **签名**: `(input: { readonly entityKey: number; readonly resolution: number; readonly deviceGeneration: number; }) => ProbeIblOutput`

### createRenderFeatureTextureSource

- **类型**: `function`
- **签名**: `(featureIdentity: string, name: string) => RenderFeatureTextureSource`
- **说明**: Durable renderer-local name; the feature host resolves its current device generation.

### createRenderPublisher

- **类型**: `function`
- **签名**: `(world: World, assets: AssetRegistry, identity: RenderPublicationIdentity, capabilities?: RhiCaps, features?: readonly RenderFeature<unknown>[], targetOwner?: RenderPublicationTargetOwner, limits?: R…`
- **说明**: Source indices and asset dependencies only; the receiver owns the RenderScene.

### createSceneDataCatalog

- **类型**: `function`
- **签名**: `(options: SceneDataCatalogOptions) => SceneDataCatalog`

### createSoftBodyFeature

- **类型**: `function`
- **签名**: `(options?: DeformationOptions) => RenderFeature<readonly Surface[]>`

### createWaterFluidFeature

- **类型**: `function`
- **签名**: `(options?: WaterFluidFeatureOptions, waterInfoFeature?: object) => RenderFeature<WaterFluidFeatureFrame>`
- **说明**: The feature holds source acknowledgments; Standard owns the WaterInfo-dependent graph.

### createWaterInfoFeature

- **类型**: `function`
- **签名**: `() => WaterInfoFeature`

### CUBE_CAMERA_FACE_ORDER

- **类型**: `const`
- **签名**: `readonly ["+X", "-X", "+Y", "-Y", "+Z", "-Z"]`

### CUBE_CAMERA_UPDATE_CONTINUOUS

- **类型**: `const`
- **签名**: `2`

### CUBE_CAMERA_UPDATE_ON_DEMAND

- **类型**: `const`
- **签名**: `1`

### CUBE_CAMERA_UPDATE_ONCE

- **类型**: `const`
- **签名**: `0`

### CubeCamera

- **类型**: `component`
- **签名**: `Component<"CubeCamera", { readonly target: "shared<RenderTarget>"; readonly near: "f32"; readonly far: "f32"; readonly updateIntent: "f32"; readonly requestVersion: "u32"; readonly faceBudget: "u32";…`
- **说明**: ECS declaration for a bounded, transient six-face capture request.

### CubeCameraData

- **类型**: `type`
- **签名**: `type CubeCameraData = ShapeOf<SchemaOf<typeof CubeCamera>>`

### CubeCameraFace

- **类型**: `type`
- **签名**: `type CubeCameraFace = (typeof CUBE_CAMERA_FACE_ORDER)[number]`

### CubeCameraFaceView

- **类型**: `interface`
- **签名**: `interface CubeCameraFaceView { position; face; direction; up; near; far; view; projection, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Vec3Like` |
| `face` | 是 | `CubeCameraFace` |
| `direction` | 是 | `readonly [number, number, number]` |
| `up` | 是 | `readonly [number, number, number]` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `view` | 是 | `Mat4` |
| `projection` | 是 | `Mat4` |
| `viewProjection` | 是 | `Mat4` |

### CubeCameraFaceViewInput

- **类型**: `interface`
- **签名**: `interface CubeCameraFaceViewInput { position; near; far }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Vec3Like` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |

### CubeCameraSnapshot

- **类型**: `interface`
- **签名**: `interface CubeCameraSnapshot { entityKey?; target; position; near; far; updateIntent; requestVersion; faceBudget }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityKey` | 否 | `number` |
| `target` | 是 | `RenderTarget` |
| `position` | 是 | `readonly [number, number, number]` |
| `near` | 是 | `number` |
| `far` | 是 | `number` |
| `updateIntent` | 是 | `CubeCameraUpdateIntent` |
| `requestVersion` | 是 | `number` |
| `faceBudget` | 是 | `number` |

### CubeCameraUpdateIntent

- **类型**: `type`
- **签名**: `type CubeCameraUpdateIntent = 'once' | 'on-demand' | 'continuous'`

### cubeCameraUpdateIntentFromF32

- **类型**: `function`
- **签名**: `(value: number) => CubeCameraUpdateIntent`

### DecalOptions

- **类型**: `type`
- **签名**: `type DecalOptions = Partial< Pick< DefaultStandardOptions, | 'baseColor' | 'baseColorTexture' | 'normalTexture' | 'normalScale' | 'roughness' | 'roughnessTexture' | 'roughnessChannel' | 'alphaCutoff'…`

### DEFAULT_CAPTURE_POLICY

- **类型**: `const`
- **签名**: `RenderFeatureCapturePolicy`

### DEFAULT_DEPTH_OF_FIELD_PARAMS

- **类型**: `const`
- **签名**: `DepthOfFieldParams`

### DEFAULT_MOTION_BLUR_PARAMS

- **类型**: `const`
- **签名**: `MotionBlurParams`

### DEFAULT_REFLECTION_PROBE_LIMITS

- **类型**: `const`
- **签名**: `Readonly<{ maxProbes: 16; maxResolution: 256; maxBytes: number; }>`

### DEFAULT_STANDARD_PROFILE

- **类型**: `const`
- **签名**: `StandardProfile`

### defaultViewportOutputInspection

- **类型**: `function`
- **签名**: `(enabled?: boolean) => ViewportOutputInspection`

### degToCos

- **类型**: `function`
- **签名**: `(deg: number) => number`
- **说明**: Convert SpotLight cone half-angle (degrees) to its cosine.

### DEPTH_OF_FIELD_PARAMS_BYTE_SIZE

- **类型**: `const`
- **签名**: `64`

### DepthOfField

- **类型**: `component`
- **签名**: `Component<"DepthOfField", { readonly focusDistance: "f32"; readonly fStop: "f32"; readonly sensorHeight: "f32"; readonly maxRadiusPixels: "f32"; readonly quality: "f32"; readonly blurSide: "f32"; }>`
- **说明**: Active-camera physical depth-of-field authoring data; presence enables it.

### DepthOfFieldCameraInput

- **类型**: `type`
- **签名**: `type DepthOfFieldCameraInput = Pick<CameraSnapshot, 'projection' | 'fov' | 'near' | 'far'>`

### DepthOfFieldData

- **类型**: `type`
- **签名**: `type DepthOfFieldData = ShapeOf<SchemaOf<typeof DepthOfField>>`

### DepthOfFieldErrorCode

- **类型**: `type`
- **签名**: `type DepthOfFieldErrorCode = | 'depth-of-field-invalid-params' | 'depth-of-field-orthographic-unsupported'`

### DepthOfFieldErrorDetail

- **类型**: `type`
- **签名**: `type DepthOfFieldErrorDetail = | DepthOfFieldInvalidParamsDetail | DepthOfFieldOrthographicDetail`

### DepthOfFieldInspection

- **类型**: `interface`
- **签名**: `interface DepthOfFieldInspection { enabled; status; requested; effective?; focalLength; outputExtent; workExtent; tapCount, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `status` | 是 | `DepthOfFieldInspectionStatus` |
| `requested` | 是 | `{ readonly focusDistance: number; readonly fStop: number; readonly sensorHeight: number; readonly m…` |
| `effective` | 否 | `DepthOfFieldInspection['requested']` |
| `focalLength` | 是 | `number` |
| `outputExtent` | 是 | `Extent2D` |
| `workExtent` | 是 | `Extent2D` |
| `tapCount` | 是 | `0 \| 16 \| 32 \| 64` |
| `passCount` | 是 | `number` |
| `textureBytes` | 是 | `number` |
| `transparentPolicy` | 是 | `'opaque-depth-approximation'` |
| `graphGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `lastKnownGood` | 是 | `boolean` |
| `error` | 否 | `DepthOfFieldRequestFailure` |
| `fallbackReason` | 否 | `\| 'zero-radius' \| 'orthographic-unsupported' \| 'invalid-params' \| 'shader-not-ready' \| 'candidate-f…` |

### DepthOfFieldInspectionStatus

- **类型**: `type`
- **签名**: `type DepthOfFieldInspectionStatus = 'off' | 'active' | 'reset' | 'invalid' | 'unsupported'`
- **说明**: Bounded renderer-owned Depth of Field facts; no graph or GPU handles.

### DepthOfFieldParams

- **类型**: `interface`
- **签名**: `interface DepthOfFieldParams { focusDistance; fStop; sensorHeight; maxRadiusPixels; quality; blurSide; focalLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `focusDistance` | 是 | `number` |
| `fStop` | 是 | `number` |
| `sensorHeight` | 是 | `number` |
| `maxRadiusPixels` | 是 | `number` |
| `quality` | 是 | `DepthOfFieldQuality` |
| `blurSide` | 是 | `DepthOfFieldSide` |
| `focalLength` | 是 | `number` |

### DepthOfFieldQuality

- **类型**: `type`
- **签名**: `type DepthOfFieldQuality = 'low' | 'medium' | 'high'`
- **说明**: Closed quality budget used by the built-in camera depth-of-field pass.

### depthOfFieldQualityCode

- **类型**: `function`
- **签名**: `(quality: DepthOfFieldQuality) => 0 | 1 | 2`

### depthOfFieldQualityFromF32

- **类型**: `function`
- **签名**: `(value: number) => DepthOfFieldQuality | undefined`

### DepthOfFieldQualityValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly low: 0; readonly medium: 1; readonly high: 2; }>`

### depthOfFieldRequestFailure

- **类型**: `function`
- **签名**: `(error: DepthOfFieldValidationError) => DepthOfFieldRequestFailure`

### DepthOfFieldRequestFailure

- **类型**: `interface`
- **签名**: `interface DepthOfFieldRequestFailure { code; detail; expected; hint }`
- **说明**: Detached validation facts carried from extract to renderer inspection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `DepthOfFieldErrorCode` |
| `detail` | 是 | `DepthOfFieldErrorDetail` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |

### DepthOfFieldSide

- **类型**: `type`
- **签名**: `type DepthOfFieldSide = 'both' | 'near' | 'far'`
- **说明**: Selects which signed circle-of-confusion side contributes to the image.

### depthOfFieldSideCode

- **类型**: `function`
- **签名**: `(side: DepthOfFieldSide) => 0 | 1 | 2`

### depthOfFieldSideFromF32

- **类型**: `function`
- **签名**: `(value: number) => DepthOfFieldSide | undefined`

### DepthOfFieldSideValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly both: 0; readonly near: 1; readonly far: 2; }>`

### depthOfFieldTapCount

- **类型**: `function`
- **签名**: `(quality: DepthOfFieldQuality) => 16 | 32 | 64`

### DepthOfFieldValidationError

- **类型**: `class`
- **签名**: `class DepthOfFieldValidationError`

### describeMaterial

- **类型**: `function`
- **签名**: `(asset: MaterialRootAsset | { readonly kind: "cloud-material" | "cloud-material-instance"; }) => MaterialDomain | undefined`
- **说明**: Inspect a resolved root.

### DIFFUSE_GI_TIER_BUDGETS

- **类型**: `const`
- **签名**: `Readonly<Record<DiffuseGiTier, DiffuseGiTierBudget>>`

### DIFFUSE_GI_TIERS

- **类型**: `const`
- **签名**: `readonly DiffuseGiTier[]`

### DiffuseGiTier

- **类型**: `type`
- **签名**: `type DiffuseGiTier = 'low' | 'medium' | 'high' | 'epic'`
- **说明**: Closed diffuse GI quality ladder (UE sg.GlobalIlluminationQuality 0..3).

### DiffuseGiTierBudget

- **类型**: `interface`
- **签名**: `interface DiffuseGiTierBudget { field?; probes? }`
- **说明**: Fixed per-tier budgets; `field` is omitted for `low`, `probes` for non screen-probe tiers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 否 | `Omit< StandardIrradianceField, 'region' \| 'probeSpacing' \| 'cards' \| 'clipmap' > & { readonly cardR…` |
| `probes` | 否 | `StandardScreenProbes` |

### DiffuseGiTierFallbackReason

- **类型**: `type`
- **签名**: `type DiffuseGiTierFallbackReason = | 'compute-unavailable' | 'storage-buffer-unavailable' | 'webgl2-backend'`
- **说明**: Why a GI tier could not run its lane; data, never an exception.

### DiffuseGiTierLane

- **类型**: `type`
- **签名**: `type DiffuseGiTierLane = | 'direct-ibl-ssao' | 'direct-ibl' | 'irradiance-field' | 'screen-probe'`
- **说明**: What one tier resolves to after capabilities: a GI gather lane or a raster fallback.

### DiffuseGiTierProfile

- **类型**: `type`
- **签名**: `type DiffuseGiTierProfile = Pick< StandardProfile, 'renderPath' | 'pbr' | 'ibl' | 'ambientOcclusion' > & { readonly diffuseGi?: StandardDiffuseGi; }`
- **说明**: Render-profile fields one tier owns; spread over a Standard profile.

### DiffuseGiTierResolution

- **类型**: `interface`
- **签名**: `interface DiffuseGiTierResolution { tier; lane; profile; fallback? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tier` | 是 | `DiffuseGiTier` |
| `lane` | 是 | `DiffuseGiTierLane` |
| `profile` | 是 | `DiffuseGiTierProfile` |
| `fallback` | 否 | `{ readonly reason: DiffuseGiTierFallbackReason; readonly hint: string }` |

### DiffuseGiTierScene

- **类型**: `interface`
- **签名**: `interface DiffuseGiTierScene { maxDistance; environment; region; probeSpacing; maxCaptureBytes?; cardResolution?; clipmapDimensions?; reflections? }`
- **说明**: Scene framing owned by the caller; tiers own only the per-frame budgets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxDistance` | 是 | `number` |
| `environment` | 是 | `readonly [number, number, number]` |
| `region` | 是 | `StandardGlobalSdfRegion` |
| `probeSpacing` | 是 | `number` |
| `maxCaptureBytes` | 否 | `number` |
| `cardResolution` | 否 | `number` |
| `clipmapDimensions` | 否 | `readonly [number, number, number]` |
| `reflections` | 否 | `boolean \| StandardLiteReflections` |

### DirectionalLight

- **类型**: `component`
- **签名**: `Component<"DirectionalLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly perPixelAtmosphereTransmittance: "bool"; readonly inte…`
- **说明**: Directional light (sun-like infinite light source) with merged shadow parameters.

### DirectionalShadowFilterLabel

- **类型**: `type`
- **签名**: `type DirectionalShadowFilterLabel = keyof typeof DirectionalShadowFilterValue`

### DirectionalShadowFilterValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly pcf1: 1; readonly pcf3: 2; readonly pcf5: 3; readonly pcssMedium: 4; readonly pcssHigh: 5; readonly pcfVogel: 6; readonly pcfSoft: 7; }>`
- **说明**: Stable serialized labels for Directional shadow filtering.

### DirectionalShadowQuality

- **类型**: `type`
- **签名**: `type DirectionalShadowQuality = | { readonly kind: 'pcf'; readonly kernel: 1 | 3 | 5 } | { readonly kind: 'pcf-vogel' } | { readonly kind: 'pcf-soft' } | { readonly kind: 'pcss'; readonly preset: 'me…`
- **说明**: Extract-side semantic projection of the serialized Directional filter.

### directionalShadowQualityFromF32

- **类型**: `function`
- **签名**: `(value: number, angularRadiusRadians: number, maxPenumbraTexels: number) => DirectionalShadowQuality | undefined`
- **说明**: Resolve the closed serialized label to the receiver-facing semantic union.

### DisplayComposition

- **类型**: `interface`
- **签名**: `interface DisplayComposition { clearColor?; scissor? }`
- **说明**: How a frame's composed views meet the display.

| 成员 | 必填 | 类型 |
|---|---|---|
| `clearColor` | 否 | `readonly [number, number, number, number]` |
| `scissor` | 否 | `readonly [number, number, number, number]` |

### displayP3

- **类型**: `function`
- **签名**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`
- **说明**: Convert an explicit Display P3 (sRGB transfer, P3 primaries) tuple into the linear Rec.709 tuple factories store.

### DisplayPoint

- **类型**: `interface`
- **签名**: `interface DisplayPoint { x; y }`
- **说明**: Continuous output-viewport pixel coordinate.

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |

### DrawObservation

- **类型**: `type`
- **签名**: `type DrawObservation = | { readonly status: 'complete'; readonly draws: readonly MaterialDrawObservation[] } | { readonly status: 'unavailable'; readonly reason: | 'source-unavailable' | 'capture-una…`

### DynamicGeometryCandidate

- **类型**: `interface`
- **签名**: `interface DynamicGeometryCandidate { candidateId; generation; owner; world; entity?; physicsEntity?; gpuReady; meshBytes, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateId` | 是 | `string` |
| `generation` | 是 | `number` |
| `owner` | 是 | `object` |
| `world` | 是 | `object` |
| `entity` | 否 | `number` |
| `physicsEntity` | 否 | `number` |
| `gpuReady` | 是 | `boolean` |
| `meshBytes` | 是 | `number` |
| `revision` | 是 | `number` |
| `topologyRevision` | 是 | `number` |
| `materialIdentity` | 否 | `string` |
| `meshHandle` | 否 | `AssetHandle<'mesh'>` |
| `fixedStep` | 否 | `number` |
| `state` | 是 | `DynamicGeometryCandidateState` |

### DynamicGeometryCandidateState

- **类型**: `type`
- **签名**: `type DynamicGeometryCandidateState = | 'prepared' | 'accepted' | 'published' | 'cancelled' | 'retired'`

### DynamicGeometryError

- **类型**: `class`
- **签名**: `class DynamicGeometryError`

### DynamicGeometryErrorCode

- **类型**: `type`
- **签名**: `type DynamicGeometryErrorCode = | 'dynamic-geometry-disposed' | 'dynamic-geometry-world-not-attached' | 'dynamic-geometry-invalid' | 'dynamic-geometry-gpu-failed' | 'dynamic-geometry-gpu-not-ready' |…`

### DynamicGeometryErrorDetail

- **类型**: `interface`
- **签名**: `interface DynamicGeometryErrorDetail { code; candidateId?; revision?; generation?; reason?; requested?; used?; limit?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `DynamicGeometryErrorCode` |
| `candidateId` | 否 | `string` |
| `revision` | 否 | `number` |
| `generation` | 否 | `number` |
| `reason` | 否 | `'batch-count' \| 'retained-count' \| 'mesh-bytes'` |
| `requested` | 否 | `number` |
| `used` | 否 | `number` |
| `limit` | 否 | `number` |
| `pendingFenceCandidates` | 否 | `number` |
| `actual` | 否 | `unknown` |

### DynamicGeometryInspection

- **类型**: `interface`
- **签名**: `interface DynamicGeometryInspection { generation; prepared; accepted; published; retired; latestRevision?; latestFrameId?; historyInvalidations, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `prepared` | 是 | `number` |
| `accepted` | 是 | `number` |
| `published` | 是 | `number` |
| `retired` | 是 | `number` |
| `latestRevision` | 否 | `number` |
| `latestFrameId` | 否 | `number` |
| `historyInvalidations` | 是 | `number` |
| `invalidated` | 是 | `number` |
| `meshBytes` | 是 | `number` |
| `maxMeshBytes` | 是 | `number` |

### DynamicGeometryLifecycle

- **类型**: `interface`
- **签名**: `interface DynamicGeometryLifecycle { prepareCandidates; prepare; accept; validateCandidates; acceptCandidates; cancel; retire; finalizeRetirement, … (+6) }`
- **说明**: Renderer-owned lifecycle for standard MeshAsset candidates.

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepareCandidates` | 是 | `(inputs: readonly DynamicGeometryContentInput[], generation: number) => Result<readonly DynamicGeometryCandidate[], DynamicGeometry…` |
| `prepare` | 是 | `(input: DynamicGeometryContentInput, generation: number) => Result<DynamicGeometryCandidate, DynamicGeometryError>` |
| `accept` | 是 | `(candidate: DynamicGeometryCandidate, ordering?: DynamicGeometryOrdering) => Result<DynamicGeometryCandidate, DynamicGeometryError>` |
| `validateCandidates` | 是 | `(candidates: readonly DynamicGeometryCandidate[], ordering: DynamicGeometryOrder…) => Result<void, DynamicGeometryError>` |
| `acceptCandidates` | 是 | `(candidates: readonly DynamicGeometryCandidate[], ordering: DynamicGeometryOrder…) => Result<readonly DynamicGeometryCandidate[], DynamicGeometry…` |
| `cancel` | 是 | `(candidate: DynamicGeometryCandidate, completion?: Promise<unknown>) => Result<void, DynamicGeometryError>` |
| `retire` | 是 | `(candidate: DynamicGeometryCandidate) => Result<void, DynamicGeometryError>` |
| `finalizeRetirement` | 是 | `(candidate: DynamicGeometryCandidate) => Result<void, DynamicGeometryError>` |
| `receipt` | 是 | `(candidate: DynamicGeometryCandidate) => DynamicGeometryReceipt \| undefined` |
| `publishFrame` | 是 | `(frame: DynamicGeometryReceipt['frame'], world: object, fixedStep?: number, canP…) => readonly DynamicGeometryReceipt[]` |
| `invalidateWorld` | 是 | `(world: object, completion?: Promise<unknown>) => void` |
| `invalidateGeneration` | 是 | `(generation: number) => void` |
| `inspect` | 是 | `() => DynamicGeometryInspection` |
| `dispose` | 是 | `() => void` |

### DynamicGeometryLifecycleOptions

- **类型**: `interface`
- **签名**: `interface DynamicGeometryLifecycleOptions { maxRetainedCandidates? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxRetainedCandidates` | 否 | `number` |

### DynamicGeometryOrdering

- **类型**: `interface`
- **签名**: `interface DynamicGeometryOrdering { world; fixedStep }`
- **说明**: Explicit ECS/fixed-step ordering proof used by Renderer admission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `object` |
| `fixedStep` | 是 | `number` |

### DynamicGeometryPrepareInput

- **类型**: `interface`
- **签名**: `interface DynamicGeometryPrepareInput { world; entity?; physicsEntity?; meshHandle; revision; materialIdentity?; topologyRevision?; fixedStep?, … (+1) }`
- **说明**: A standard MeshAsset candidate prepared for one attached World generation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `object` |
| `entity` | 否 | `number` |
| `physicsEntity` | 否 | `number` |
| `meshHandle` | 是 | `AssetHandle<'mesh'>` |
| `revision` | 是 | `number` |
| `materialIdentity` | 否 | `string` |
| `topologyRevision` | 否 | `number` |
| `fixedStep` | 否 | `number` |
| `renderAttributes` | 否 | `'full' \| 'packed-rows'` |

### DynamicGeometryReceipt

- **类型**: `interface`
- **签名**: `interface DynamicGeometryReceipt { candidateId; generation; revision; topologyRevision; fixedStep?; frameId; deviceGeneration; frame, … (+3) }`
- **说明**: Receipt that ties candidate publication to the sole Renderer FrameReceipt.

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateId` | 是 | `string` |
| `generation` | 是 | `number` |
| `revision` | 是 | `number` |
| `topologyRevision` | 是 | `number` |
| `fixedStep` | 否 | `number` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `frame` | 是 | `{ readonly frameId: number; readonly deviceGeneration: number; readonly completed?: Promise<unknown…` |
| `recordStageConsumed` | 是 | `boolean` |
| `recordStageLane` | 否 | `DynamicGeometryRecordStageLane` |
| `publicationFixedStep` | 否 | `number` |

### DynamicInputConsumptionReceipt

- **类型**: `interface`
- **签名**: `interface DynamicInputConsumptionReceipt { frameNumber; uploadedRevision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameNumber` | 是 | `number` |
| `uploadedRevision` | 是 | `number` |

### DynamicInputDirtyRange

- **类型**: `interface`
- **签名**: `interface DynamicInputDirtyRange { byteStart; byteEnd }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `byteStart` | 是 | `number` |
| `byteEnd` | 是 | `number` |

### DynamicInputError

- **类型**: `class`
- **签名**: `class DynamicInputError`

### DynamicInputErrorCode

- **类型**: `type`
- **签名**: `type DynamicInputErrorCode = | 'invalid-schema' | 'invalid-record' | 'range-overflow' | 'domain-overflow' | 'not-uploaded' | 'stale-generation' | 'released'`

### DynamicInputErrorDetail

- **类型**: `interface`
- **签名**: `interface DynamicInputErrorDetail { operation; field?; expected; actual?; sourceId?; pageId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `\| 'create' \| 'write' \| 'reserve' \| 'upload' \| 'consume' \| 'reconfigure' \| 'capture' \| 'restore' \| '…` |
| `field` | 否 | `string` |
| `expected` | 是 | `string` |
| `actual` | 否 | `unknown` |
| `sourceId` | 否 | `string` |
| `pageId` | 否 | `number` |

### DynamicInputPageSnapshot

- **类型**: `interface`
- **签名**: `interface DynamicInputPageSnapshot { sourceId; pageId; schema; contentRevision; bytes }`
- **说明**: Detached source facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceId` | 是 | `string` |
| `pageId` | 是 | `number` |
| `schema` | 是 | `MaterialDynamicInputSchema` |
| `contentRevision` | 是 | `number` |
| `bytes` | 是 | `Uint8Array` |

### DynamicInputRange

- **类型**: `interface`
- **签名**: `interface DynamicInputRange { pageId; sourceId; domain; byteOffset; recordStart; recordCount; instanceIndex; member, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pageId` | 是 | `number` |
| `sourceId` | 是 | `string` |
| `domain` | 是 | `string` |
| `byteOffset` | 是 | `number` |
| `recordStart` | 是 | `number` |
| `recordCount` | 是 | `number` |
| `instanceIndex` | 是 | `number` |
| `member` | 是 | `SurfaceDynamicInputMemberIdentity` |
| `contentRevision` | 是 | `number` |
| `bufferGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |

### DynamicInputRangeSnapshot

- **类型**: `type`
- **签名**: `type DynamicInputRangeSnapshot = Pick< DynamicInputRange, 'domain' | 'recordStart' | 'recordCount' | 'instanceIndex' | 'member' >`
- **说明**: Source-owned addresses; the receiver reserves its own physical page ranges.

### DynamicInputResult

- **类型**: `type`
- **签名**: `type DynamicInputResult = Result<T, DynamicInputError>`

### DynamicInputUploadReceipt

- **类型**: `interface`
- **签名**: `interface DynamicInputUploadReceipt { sourceId; pageId; contentRevision; bufferGeneration; deviceGeneration; ranges; bytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceId` | 是 | `string` |
| `pageId` | 是 | `number` |
| `contentRevision` | 是 | `number` |
| `bufferGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `ranges` | 是 | `readonly DynamicInputDirtyRange[]` |
| `bytes` | 是 | `number` |

### DynamicInputValue

- **类型**: `type`
- **签名**: `type DynamicInputValue = number | readonly number[]`

### DynamicResolution

- **类型**: `component`
- **签名**: `Component<"DynamicResolution", { readonly targetGpuMs: "f32"; readonly minScale: "f32"; readonly maxScale: "f32"; }>`
- **说明**: Optional Camera companion that enables fixed or adaptive internal scaling.

### DynamicResolutionData

- **类型**: `type`
- **签名**: `type DynamicResolutionData = ShapeOf<SchemaOf<typeof DynamicResolution>>`

### DynamicResolutionError

- **类型**: `type`
- **签名**: `type DynamicResolutionError = | DynamicResolutionInvalidParameterError | DynamicResolutionRequiresTaaError | DynamicResolutionTimingUnavailableError`

### DynamicResolutionInspection

- **类型**: `interface`
- **签名**: `interface DynamicResolutionInspection { status; targetGpuMs; gpuMs; extent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'fixed' \| 'warming' \| 'adaptive' \| 'unavailable'` |
| `targetGpuMs` | 是 | `number` |
| `gpuMs` | 是 | `number \| undefined` |
| `extent` | 是 | `RenderExtent \| undefined` |

### DynamicResolutionInvalidParameterError

- **类型**: `class`
- **签名**: `class DynamicResolutionInvalidParameterError`

### DynamicResolutionRequiresTaaError

- **类型**: `class`
- **签名**: `class DynamicResolutionRequiresTaaError`

### DynamicResolutionTimingUnavailableError

- **类型**: `class`
- **签名**: `class DynamicResolutionTimingUnavailableError`

### EDITOR_ASSISTANCE_LIMITS

- **类型**: `const`
- **签名**: `Readonly<{ selection: 256; contributions: 16; primitives: 4096; icons: 512; submittedFrames: 2; }>`

### editorAssistance

- **类型**: `function`
- **签名**: `(world: World) => EditorAssistanceState`

### EditorAssistanceAction

- **类型**: `type`
- **签名**: `type EditorAssistanceAction = | { readonly kind: 'entity'; readonly entity: EntityHandle } | { readonly kind: 'gizmo'; readonly entity: EntityHandle; readonly handle: string; readonly interactionFram…`

### EditorAssistanceColor

- **类型**: `type`
- **签名**: `type EditorAssistanceColor = readonly [number, number, number, number]`

### EditorAssistanceDepth

- **类型**: `type`
- **签名**: `type EditorAssistanceDepth = 'occluded' | 'always'`

### EditorAssistanceError

- **类型**: `class`
- **签名**: `class EditorAssistanceError`

### EditorAssistanceErrorCode

- **类型**: `type`
- **签名**: `type EditorAssistanceErrorCode = | 'editor-assistance-invalid-input' | 'editor-assistance-unavailable' | 'editor-assistance-stale-frame'`

### EditorAssistanceOptions

- **类型**: `interface`
- **签名**: `interface EditorAssistanceOptions { enabled; camera?; icons; cameraFrusta; lightRanges; bounds; collision; depth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `camera` | 否 | `EntityHandle \| undefined` |
| `icons` | 是 | `boolean` |
| `cameraFrusta` | 是 | `boolean` |
| `lightRanges` | 是 | `boolean` |
| `bounds` | 是 | `boolean` |
| `collision` | 是 | `boolean` |
| `depth` | 是 | `EditorAssistanceDepth` |

### EditorAssistancePick

- **类型**: `type`
- **签名**: `type EditorAssistancePick = | { readonly status: 'hit'; readonly action: EditorAssistanceAction } | { readonly status: 'miss' } | { readonly status: 'unavailable'; readonly reason: | 'missing-frame' …`

### EditorAssistancePickRequest

- **类型**: `interface`
- **签名**: `interface EditorAssistancePickRequest { frameId; deviceGeneration; sourceIdentity; sourceMutationEpoch; viewIdentity; x; y }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `sourceIdentity` | 是 | `string` |
| `sourceMutationEpoch` | 是 | `number` |
| `viewIdentity` | 是 | `string` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |

### EditorAssistancePrimitive

- **类型**: `type`
- **签名**: `type EditorAssistancePrimitive = { readonly depth: EditorAssistanceDepth; readonly color: EditorAssistanceColor; readonly action?: EditorAssistanceAction; } & ( | { readonly kind: 'line'; readonly st…`
- **说明**: Presentation facts only.

### EditorAssistanceState

- **类型**: `class`
- **签名**: `class EditorAssistanceState { changed(), configure(), select(), releaseSelection(), style(), contribute(), release(), clear() }`
- **说明**: Created only by a tool that explicitly enables editor presentation.

### EditorAssistanceVector

- **类型**: `type`
- **签名**: `type EditorAssistanceVector = readonly [number, number, number]`

### effectiveMotionBlurSampleCount

- **类型**: `function`
- **签名**: `(sampleCount: number) => MotionBlurSampleTier`
- **说明**: Round authored work down to the bounded shader tiers without changing exposure length.

### EnvironmentFrame

- **类型**: `interface`
- **签名**: `interface EnvironmentFrame { source; resourceDescriptor?; fog; environmentSignature; fogSignature; signature; revision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `EnvironmentSource` |
| `resourceDescriptor` | 否 | `Readonly<{ readonly width: number; readonly height: number; readonly bytesPerPixel: number; }>` |
| `fog` | 是 | `FogFrame \| undefined` |
| `environmentSignature` | 是 | `string` |
| `fogSignature` | 是 | `string` |
| `signature` | 是 | `string` |
| `revision` | 是 | `number` |

### EnvironmentGenerationFailedError

- **类型**: `class`
- **签名**: `class EnvironmentGenerationFailedError`

### EnvironmentInspection

- **类型**: `interface`
- **签名**: `interface EnvironmentInspection { transport?; signature; generation; retired; source; status; environmentSignature; fogSignature, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `transport` | 否 | `AtmosphereTransportInspection \| undefined` |
| `signature` | 是 | `string \| undefined` |
| `generation` | 是 | `number \| undefined` |
| `retired` | 是 | `boolean \| undefined` |
| `source` | 是 | `'none' \| 'image' \| 'atmosphere' \| undefined` |
| `status` | 是 | `EnvironmentInspectionStatus` |
| `environmentSignature` | 是 | `string \| undefined` |
| `fogSignature` | 是 | `string \| undefined` |
| `activeSignature` | 是 | `string \| undefined` |
| `lkgSignature` | 是 | `string \| undefined` |
| `candidate` | 是 | `EnvironmentInspectionGeneration \| undefined` |
| `active` | 是 | `EnvironmentInspectionGeneration \| undefined` |
| `lkg` | 是 | `EnvironmentInspectionGeneration \| undefined` |
| `bytes` | 是 | `number` |
| `resourceCount` | 是 | `number` |
| `residentBytes` | 是 | `number` |
| `retiringBytes` | 是 | `number` |
| `lastCandidateFailure` | 是 | `EnvironmentInspectionFailure \| undefined` |
| `recovery` | 是 | `\| { readonly token: number; readonly deviceGeneration: number; readonly status: 'uninitialized'; re…` |

### EnvironmentInspectionFailure

- **类型**: `interface`
- **签名**: `interface EnvironmentInspectionFailure { stage; code; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `'prepare' \| 'build' \| 'execute' \| 'finish' \| 'submit'` |
| `code` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### EnvironmentInspectionGeneration

- **类型**: `interface`
- **签名**: `interface EnvironmentInspectionGeneration { signature; generation; source; resourceCount; bytes; residentBytes; retiringBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `signature` | 是 | `string` |
| `generation` | 是 | `number` |
| `source` | 是 | `'none' \| 'image' \| 'atmosphere'` |
| `resourceCount` | 是 | `number` |
| `bytes` | 是 | `number` |
| `residentBytes` | 是 | `number` |
| `retiringBytes` | 是 | `number` |

### EnvironmentInspectionStatus

- **类型**: `type`
- **签名**: `type EnvironmentInspectionStatus = 'empty' | 'active' | 'candidate' | 'failed'`

### EnvironmentSource

- **类型**: `type`
- **签名**: `type EnvironmentSource = | { readonly kind: 'none' } | { readonly kind: 'image'; readonly entityKey: number; readonly sourceKey: string; } | { readonly kind: 'atmosphere'; readonly entityKey: number;…`

### EnvironmentSourceConflictError

- **类型**: `class`
- **签名**: `class EnvironmentSourceConflictError`

### estimateReflectionProbeBytes

- **类型**: `function`
- **签名**: `(resolution: number, limits?: ReflectionProbeAdmissionLimits) => number`

### ExternalTexture

- **类型**: `interface`
- **签名**: `interface ExternalTexture { source; kind; replace; release }`
- **说明**: Renderer-local handle returned by `renderer.importTexture`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `ExternalTextureSource` |
| `kind` | 是 | `ExternalTextureKind` |
| `replace` | 是 | `(input: ExternalTextureInput) => Promise<RenderResult<void, RenderError>>` |
| `release` | 是 | `() => RenderResult<void, RenderError>` |

### ExternalTextureInput

- **类型**: `type`
- **签名**: `type ExternalTextureInput = | { readonly kind: 'gpu-texture'; readonly texture: GPUTexture } | { readonly kind: 'video'; readonly source: HTMLVideoElement | VideoFrame }`
- **说明**: One external-source concept; the kind is the only difference.

### ExternalTextureInvalidDetail

- **类型**: `interface`
- **签名**: `interface ExternalTextureInvalidDetail { operation; kind; reason; actual }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `'import' \| 'replace' \| 'native-device'` |
| `kind` | 是 | `'gpu-texture' \| 'video'` |
| `reason` | 是 | `ExternalTextureInvalidReason` |
| `actual` | 是 | `string` |

### ExternalTextureInvalidError

- **类型**: `class`
- **签名**: `class ExternalTextureInvalidError`

### ExternalTextureInvalidReason

- **类型**: `type`
- **签名**: `type ExternalTextureInvalidReason = | 'format' | 'dimension' | 'usage' | 'device-mismatch' | 'device-lost' | 'source-unsupported' | 'capability-absent'`

### ExternalTextureKind

- **类型**: `type`
- **签名**: `type ExternalTextureKind = ExternalTextureInput['kind']`

### ExternalTextureSource

- **类型**: `interface`
- **签名**: `interface ExternalTextureSource { source }`
- **说明**: Copyable runtime reference; only its importing Renderer may resolve it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'external'` |

### ExternalTextureStateInvalidDetail

- **类型**: `interface`
- **签名**: `interface ExternalTextureStateInvalidDetail { operation; reason; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `'bind' \| 'replace' \| 'release'` |
| `reason` | 是 | `ExternalTextureStateInvalidReason` |
| `generation` | 是 | `number` |

### ExternalTextureStateInvalidError

- **类型**: `class`
- **签名**: `class ExternalTextureStateInvalidError`

### ExternalTextureStateInvalidReason

- **类型**: `type`
- **签名**: `type ExternalTextureStateInvalidReason = | 'released' | 'stale-generation' | 'source-expired' | 'foreign-renderer'`

### extractCameraSnapshots

- **类型**: `function`
- **签名**: `(world: World) => CameraSnapshot[]`

### ExtractedCloudLayer

- **类型**: `type`
- **签名**: `type ExtractedCloudLayer = ExtractedCookedCloudLayer`

### extractStandardCloudLayer

- **类型**: `function`
- **签名**: `(world: World) => Result<ExtractedCloudLayer | undefined, CloudLayerError>`

### extractVolumetricFog

- **类型**: `function`
- **签名**: `(inputs: readonly VolumetricFogAuthoring[], eye?: ArrayLike<number>) => Result<VolumetricFogExtract, VolumeError>`
- **说明**: Validate every owner (atomically, as before) and select the integrated set.

### featureRecordsInCapture

- **类型**: `function`
- **签名**: `(policy: RenderFeatureCapturePolicy | undefined, kind: CaptureFaceKind) => boolean`

### FeatureTextureObservation

- **类型**: `type`
- **签名**: `type FeatureTextureObservation = Extract< FrameDomainObservation, { readonly domain: 'feature-texture' } >`

### FeatureTextureReadbackResult

- **类型**: `type`
- **签名**: `type FeatureTextureReadbackResult = | { readonly ok: true; readonly value: readonly FeatureTextureObservation[] } | { readonly ok: false; readonly error: StructuredErrorReceipt }`
- **说明**: Detached completion delivered back to the source owner after receipt readback.

### Fog

- **类型**: `component`
- **签名**: `Component<"Fog", { readonly color: "array<f32, 3>"; readonly density: "f32"; readonly heightFalloff: "f32"; readonly maxOpacity: "f32"; readonly mode: "enum"; readonly near: "f32"; readonly far: "f32…`
- **说明**: Optional height-aware aerial fog, independent from environment source.

### FogCardinalityError

- **类型**: `class`
- **签名**: `class FogCardinalityError`

### FogFrame

- **类型**: `interface`
- **签名**: `interface FogFrame {  }`

### FogMode

- **类型**: `type`
- **签名**: `type FogMode = keyof typeof FogModeValue`
- **说明**: Distance law of the analytic `Fog`.

### FogModeValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly exp: 0; readonly exp2: 1; readonly linear: 2; }>`
- **说明**: Numeric labels stored by the public Fog mode enum field.

### FramebufferSnapshotData

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotData { ticket; frameId; deviceGeneration; camera; region; destination; sourceExtent }`
- **说明**: Released by observe after the matching frame completed and the target holds the copy.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ticket` | 是 | `FramebufferSnapshotTicket` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `camera` | 是 | `number \| undefined` |
| `region` | 是 | `FramebufferSnapshotRegion` |
| `destination` | 是 | `{ readonly x: number; readonly y: number }` |
| `sourceExtent` | 是 | `{ readonly width: number; readonly height: number }` |

### FramebufferSnapshotFailedDetail

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotFailedDetail { reason; expected; actual; frameId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `FramebufferSnapshotFailureReason` |
| `expected` | 是 | `string` |
| `actual` | 是 | `unknown` |
| `frameId` | 否 | `number` |

### FramebufferSnapshotFailureReason

- **类型**: `type`
- **签名**: `type FramebufferSnapshotFailureReason = | 'request-invalid' | 'target-incompatible' | 'writer-conflict' | 'source-unavailable' | 'source-out-of-bounds' | 'destination-out-of-bounds' | 'destination-in…`

### FramebufferSnapshotRegion

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotRegion { x; y; width; height }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |

### FramebufferSnapshotRequest

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotRequest { region; destination?; camera? }`
- **说明**: Copy one region of a submitted frame's linear-HDR scene color into a 2D `rgba16float` RenderTarget.

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `FramebufferSnapshotRegion` |
| `destination` | 否 | `{ readonly x: number; readonly y: number }` |
| `camera` | 否 | `number` |

### FramebufferSnapshotTicket

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotTicket { [FramebufferSnapshotTicketBrand] }`
- **说明**: One-shot snapshot request bound to the next submitted FrameReceipt.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[FramebufferSnapshotTicketBrand]` | 是 | `'FramebufferSnapshotTicket'` |

### FrameCacheCounters

- **类型**: `interface`
- **签名**: `interface FrameCacheCounters { hits; misses }`
- **说明**: Lifetime hit/miss counts of one per-frame cache; sample twice for a rate.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hits` | 是 | `number` |
| `misses` | 是 | `number` |

### FrameCamera

- **类型**: `interface`
- **签名**: `interface FrameCamera { entityKey? }`
- **说明**: Camera authority supplied for one frame; Render owns the lease contract and the host releases it with the frame lifecycle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityKey` | 否 | `number` |

### FrameDomainObservation

- **类型**: `type`
- **签名**: `type FrameDomainObservation = FrameAttachmentObservation & ( | { readonly domain: 'linear-hdr' | 'linear-ldr' } | { readonly domain: 'final-display'; readonly colorSpace: OutputColorSpace; } | { read…`

### FrameObservationRequest

- **类型**: `interface`
- **签名**: `interface FrameObservationRequest { include; targetReadbacks?; framebufferSnapshots? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `include` | 是 | `readonly FrameObservationInclude[]` |
| `targetReadbacks` | 否 | `readonly RenderTargetReadbackTicket[]` |
| `framebufferSnapshots` | 否 | `readonly FramebufferSnapshotTicket[]` |

### FramePlan

- **类型**: `interface`
- **签名**: `interface FramePlan { environment; temporal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `environment` | 是 | `EnvironmentFrame` |
| `temporal` | 是 | `TemporalView` |

### FramePresentation

- **类型**: `type`
- **签名**: `type FramePresentation = 'pending' | 'ready'`
- **说明**: Producer-derived presentation readiness for one submitted frame.

### FramePresentationPendingReason

- **类型**: `interface`
- **签名**: `interface FramePresentationPendingReason { code; entity?; submesh?; section?; featureIdentity?; view?; pass?; shader?, … (+4) }`
- **说明**: One bounded producer fact; absence on a pending legacy receipt means unknown.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'environment-not-ready' \| 'feature-preparation' \| 'scene-pipeline-preparation' \| 'material-pipeli…` |
| `entity` | 否 | `number` |
| `submesh` | 否 | `number` |
| `section` | 否 | `number` |
| `featureIdentity` | 否 | `string` |
| `view` | 否 | `string` |
| `pass` | 否 | `string` |
| `shader` | 否 | `string` |
| `preparationStage` | 否 | `\| 'source-guard' \| 'source-plan' \| 'native-admission' \| 'resource-preparation' \| 'graphics-pipeline…` |
| `resource` | 否 | `string` |
| `operation` | 否 | `string` |
| `reason` | 否 | `string` |

### FrameReceipt

- **类型**: `interface`
- **签名**: `interface FrameReceipt { configurationRevision?; editorAssistance?; shadowWorkload?; frameId; profileFrame?; renderPassCpuIdentities?; renderPassCpuIdentitiesComplete?; deviceGeneration, … (+9) }`
- **说明**: Immutable synchronous proof that the sole host-owned submit reached the queue.

| 成员 | 必填 | 类型 |
|---|---|---|
| `configurationRevision` | 否 | `number` |
| `editorAssistance` | 否 | `SubmittedEditorAssistanceFrame` |
| `shadowWorkload` | 否 | `ShadowWorkloadObservation` |
| `frameId` | 是 | `number` |
| `profileFrame` | 否 | `ProfileFrameToken` |
| `renderPassCpuIdentities` | 否 | `readonly RenderPassCpuIdentity[]` |
| `renderPassCpuIdentitiesComplete` | 否 | `boolean` |
| `deviceGeneration` | 是 | `number` |
| `presentation` | 是 | `FramePresentation` |
| `presentationPendingReason` | 否 | `FramePresentationPendingReason` |
| `observationDomains` | 否 | `readonly FrameObservationDomain[]` |
| `backendId` | 否 | `RhiCaps['backendKind']` |
| `graphGeneration` | 否 | `number` |
| `barrelDistortion` | 否 | `BarrelDistortionMapping` |
| `completed` | 是 | `Promise<RenderResult<void, RenderError>>` |
| `preparationCompleted` | 否 | `Promise<RenderResult<void, RenderError>>` |
| `creditCompleted` | 否 | `Promise<RenderResult<void, RenderError>>` |

### FrameReceiptObservation

- **类型**: `interface`
- **签名**: `interface FrameReceiptObservation { draws?; frameId; deviceGeneration; include; timings?; volumeTimings?; targetReadbacks?; framebufferSnapshots?, … (+2) }`
- **说明**: Detached, bounded observation metadata tied to one FrameReceipt and request.

| 成员 | 必填 | 类型 |
|---|---|---|
| `draws` | 否 | `DrawObservation` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `include` | 是 | `readonly FrameObservationInclude[]` |
| `timings` | 否 | `GpuPassTimingObservation \| undefined` |
| `volumeTimings` | 否 | `VolumeTimingObservation \| undefined` |
| `targetReadbacks` | 否 | `readonly RenderTargetReadbackData[]` |
| `framebufferSnapshots` | 否 | `readonly FramebufferSnapshotData[]` |
| `lodOcclusion` | 否 | `LodOcclusionReceiptObservation` |
| `observations` | 否 | `readonly FrameDomainObservation[] \| undefined` |

### freezeBarrelDistortionMapping

- **类型**: `function`
- **签名**: `(mapping: BarrelDistortionMapping) => BarrelDistortionMapping`
- **说明**: Detach and deep-freeze a mapping before it crosses a public or realm boundary.

### freezeSubmittedEditorAssistanceFrame

- **类型**: `function`
- **签名**: `(frame: SubmittedEditorAssistanceFrame) => SubmittedEditorAssistanceFrame`
- **说明**: Re-establish immutability after structured cloning, without copying owned frames again.

### GeometryCommandObservation

- **类型**: `interface`
- **签名**: `interface GeometryCommandObservation { pass; phase; level; batchId; indirectOffset; kind; topology; gbufferProgram?, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `string` |
| `phase` | 是 | `'all' \| 'early' \| 'late'` |
| `level` | 是 | `number` |
| `batchId` | 是 | `number` |
| `indirectOffset` | 是 | `number` |
| `kind` | 是 | `'indexed' \| 'non-indexed'` |
| `topology` | 是 | `string` |
| `gbufferProgram` | 否 | `GeometryGBufferProgram` |
| `gbufferProgramId` | 否 | `number` |
| `count` | 是 | `number` |
| `instanceCount` | 是 | `number` |
| `first` | 是 | `number` |
| `baseVertex` | 是 | `number` |
| `firstInstance` | 是 | `number` |
| `indexOrVertexWork` | 是 | `number` |
| `members` | 是 | `readonly GeometrySourceIdentity[]` |

### GeometryGBufferProgram

- **类型**: `interface`
- **签名**: `interface GeometryGBufferProgram { scope; material; pass; programIdentity; artifactSourceSha256; specializationKey; layoutIdentity; receiptIdentity, … (+5) }`
- **说明**: Selected GBuffer artifact and pipeline; not a native shader-module capture or per-draw GPU cost.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scope` | 是 | `'selected-gpu-driven-gbuffer-artifact'` |
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `programIdentity` | 是 | `string` |
| `artifactSourceSha256` | 是 | `string` |
| `specializationKey` | 是 | `string \| null` |
| `layoutIdentity` | 是 | `string` |
| `receiptIdentity` | 是 | `string \| null` |
| `receiptGeneration` | 是 | `number \| null` |
| `vertexEntry` | 是 | `string \| null` |
| `fragmentEntry` | 是 | `string` |
| `pipelineIdentity` | 是 | `number` |
| `nativeShader` | 是 | `'unobserved'` |

### GeometryObservation

- **类型**: `type`
- **签名**: `type GeometryObservation = { readonly scope: 'primary-display-view-gpu-commands'; readonly otherViews: 'unobserved'; readonly shadows: 'unobserved'; readonly cpuDraws: 'unobserved'; readonly featureD…`

### GeometrySourceIdentity

- **类型**: `interface`
- **签名**: `interface GeometrySourceIdentity { worldIdentity; entityKey; primitiveSlot; slotGeneration; meshHandle; materialHandle?; materialPublication?; materialPublicationId?, … (+6) }`
- **说明**: One explicitly requested primary-view GPU command observation, never FPS or pixels.

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `string` |
| `entityKey` | 是 | `number` |
| `primitiveSlot` | 是 | `number` |
| `slotGeneration` | 是 | `number` |
| `meshHandle` | 是 | `number` |
| `materialHandle` | 否 | `number` |
| `materialPublication` | 否 | `MaterialDrawObservation['publication']` |
| `materialPublicationId` | 否 | `number` |
| `meshGuid` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `sourceRevision` | 是 | `number` |
| `drawItemIndex` | 是 | `number` |
| `materialSlot` | 是 | `number` |
| `instanceOrdinal` | 是 | `number` |

### GeometryViewObservation

- **类型**: `interface`
- **签名**: `interface GeometryViewObservation { scope; depthPyramid; frustumPlanes; occlusionEnabled; occlusionHistoryValid; occlusionCamera? }`
- **说明**: Copied from the submitted GPU cull uniform, rather than a later camera read.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scope` | 是 | `'submitted-gpu-cull-view-constants'` |
| `depthPyramid` | 是 | `'unobserved'` |
| `frustumPlanes` | 是 | `readonly number[]` |
| `occlusionEnabled` | 是 | `boolean` |
| `occlusionHistoryValid` | 是 | `boolean` |
| `occlusionCamera` | 否 | `{ readonly viewProjection: readonly number[]; readonly near: number; readonly far: number; readonly…` |

### getActiveCamera

- **类型**: `function`
- **签名**: `(world: World) => ActiveCamera | undefined`
- **说明**: Read the world's `ActiveCamera` resource.

### glyphTextGeometry

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => MeshAsset | undefined`
- **说明**: On-demand CPU query geometry from current Font metrics, shared with draw layout.

### GpuDrivenLane

- **类型**: `type`
- **签名**: `type GpuDrivenLane = 'gpu' | 'cpu-semantic' | 'cpu-deformation' | 'blocked'`
- **说明**: Closed GPU-driven execution lanes exposed by the detached inspection surface.

### GpuDrivenLaneReason

- **类型**: `type`
- **签名**: `type GpuDrivenLaneReason = | 'none' | 'reflection-fallback-mrt' | 'capability' | 'unsupported' | 'resource-not-ready' | 'shadow-ownership' | 'capacity' | 'overflow' | 'stale-generation' | 'device-rec…`
- **说明**: Closed, machine-readable reasons for a lane decision or recovery state.

### GpuDrivenLaneSummary

- **类型**: `interface`
- **签名**: `interface GpuDrivenLaneSummary { viewPass; viewIndex; face?; lane; reason; drawCount; totalDrawCount; claimedDrawCount, … (+2) }`
- **说明**: One bounded aggregate; never includes a per-draw/live renderer object.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewPass` | 是 | `'main' \| 'directional-shadow' \| 'point-shadow' \| 'spot-shadow'` |
| `viewIndex` | 是 | `number` |
| `face` | 否 | `number` |
| `lane` | 是 | `GpuDrivenLane` |
| `reason` | 是 | `GpuDrivenLaneReason` |
| `drawCount` | 是 | `number` |
| `totalDrawCount` | 是 | `number` |
| `claimedDrawCount` | 是 | `number` |
| `residualDrawCount` | 是 | `number` |
| `failure` | 否 | `GpuDrivenPreparationFailureInspection` |

### GpuDrivenPreparationError

- **类型**: `class`
- **签名**: `class GpuDrivenPreparationError`

### GpuDrivenPreparationErrorCode

- **类型**: `type`
- **签名**: `type GpuDrivenPreparationErrorCode = keyof typeof ERROR_POLICY`

### GpuDrivenPreparationErrorDetail

- **类型**: `interface`
- **签名**: `interface GpuDrivenPreparationErrorDetail { reason; owner; expected?; actual?; expectedGeneration?; actualGeneration?; cause?; recovery? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `GpuDrivenPreparationReason` |
| `owner` | 是 | `'material' \| 'geometry' \| 'skin' \| 'generation' \| 'shadow'` |
| `expected` | 否 | `string` |
| `actual` | 否 | `string` |
| `expectedGeneration` | 否 | `number` |
| `actualGeneration` | 否 | `number` |
| `cause` | 否 | `unknown` |
| `recovery` | 否 | `GpuDrivenRecoveryAction` |

### GpuDrivenPreparationFailureInspection

- **类型**: `interface`
- **签名**: `interface GpuDrivenPreparationFailureInspection { code; expected; hint; detail }`
- **说明**: Detached producer failure facts carried by a blocked GPU lane.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `GpuDrivenPreparationErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `GpuDrivenPreparationErrorDetail` |

### GpuDrivenPreparationReason

- **类型**: `type`
- **签名**: `type GpuDrivenPreparationReason = | 'material-receipt-missing' | 'material-abi-not-executable' | 'uv-set-missing' | 'reflection-receipt-mismatch' | 'vertex-semantic-mismatch' | 'alpha-mask-receipt-mi…`

### GpuDrivenProductionInspection

- **类型**: `interface`
- **签名**: `interface GpuDrivenProductionInspection { graphIdentityChanges?; gbufferBatchOrderDiagnostic?; surfaceArtifact?; surfaceFrameRangeBuilds; surfaceFrameMemberScans; surfaceFrameRowAllocations; surfaceFrameTimeWrites; cpuValidationScans, … (+58) }`

### GpuDrivenRecoveryAction

- **类型**: `type`
- **签名**: `type GpuDrivenRecoveryAction = | 'rebuild-producer' | 'route-cpu-lane' | 'retry-same-draw' | 'rebuild-generation' | 'stop-promotion'`
- **说明**: Closed next action; AI callers never need to parse an error message.

### GpuDrivenStructureMetrics

- **类型**: `interface`
- **签名**: `interface GpuDrivenStructureMetrics { worldEntitiesScanned; sceneTableUploadBytes }`
- **说明**: Per-submission structural work projected by the existing RenderScene/GPU Scene owners.

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldEntitiesScanned` | 是 | `number` |
| `sceneTableUploadBytes` | 是 | `number` |

### GpuMeshVertexSource

- **类型**: `component`
- **签名**: `Component<"GpuMeshVertexSource", { readonly feature: "string"; readonly resource: "string"; }>`
- **说明**: Replace the mesh's canonical vertex stream with a named RenderFeature storage/vertex buffer.

### GpuPassTimingCapability

- **类型**: `interface`
- **签名**: `interface GpuPassTimingCapability { timestampQuery; timestampPeriodNanoseconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `timestampQuery` | 是 | `boolean` |
| `timestampPeriodNanoseconds` | 是 | `number \| null` |

### GpuPassTimingEntry

- **类型**: `type`
- **签名**: `type GpuPassTimingEntry = GpuPassTimingMeasuredEntry | GpuPassTimingUnmeasuredEntry`

### GpuPassTimingError

- **类型**: `interface`
- **签名**: `interface GpuPassTimingError { code; expected; hint; detail; cause? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `GpuPassTimingErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly [key: string]: GpuPassTimingJson }` |
| `cause` | 否 | `{ readonly [key: string]: GpuPassTimingJson } \| undefined` |

### GpuPassTimingErrorCode

- **类型**: `type`
- **签名**: `type GpuPassTimingErrorCode = | 'gpu-timing-not-enabled' | 'timestamp-query-unsupported' | 'timestamp-period-unavailable' | 'query-budget-exceeded' | 'timing-in-flight-exhausted' | 'timing-retention-…`

### GpuPassTimingFrame

- **类型**: `interface`
- **签名**: `interface GpuPassTimingFrame { schemaVersion; frameId; deviceGeneration; graphGeneration; backendKind; timestampPeriodNanoseconds; passCapacity; executedPassCount, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof GPU_PASS_TIMING_SCHEMA_VERSION` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `graphGeneration` | 是 | `number` |
| `backendKind` | 是 | `RhiCaps['backendKind']` |
| `timestampPeriodNanoseconds` | 是 | `number` |
| `passCapacity` | 是 | `number` |
| `executedPassCount` | 是 | `number` |
| `measuredPassCount` | 是 | `number` |
| `droppedPassCount` | 是 | `number` |
| `passes` | 是 | `readonly GpuPassTimingEntry[]` |
| `measuredPassNanoseconds` | 是 | `number` |

### GpuPassTimingMeasuredEntry

- **类型**: `interface`
- **签名**: `interface GpuPassTimingMeasuredEntry { status; measurementSource; beginningTick; endTick; durationNanoseconds; timerResolution? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'measured'` |
| `measurementSource` | 是 | `GpuPassTimingMeasurementSource` |
| `beginningTick` | 是 | `string` |
| `endTick` | 是 | `string` |
| `durationNanoseconds` | 是 | `number` |
| `timerResolution` | 否 | `'equal-ticks' \| undefined` |

### GpuPassTimingMeasurementSource

- **类型**: `type`
- **签名**: `type GpuPassTimingMeasurementSource = 'pass-boundary' | 'copy-boundary-envelope'`

### GpuPassTimingObservation

- **类型**: `type`
- **签名**: `type GpuPassTimingObservation = | { readonly status: 'complete'; readonly frame: GpuPassTimingFrame } | { readonly status: 'partial'; readonly frame: GpuPassTimingFrame; readonly reason: GpuPassTimin…`
- **说明**: Receipt-bound GPU pass facts.

### GpuPassTimingOptions

- **类型**: `interface`
- **签名**: `interface GpuPassTimingOptions { maxPassesPerFrame?; maxFramesInFlight?; retentionFrames? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxPassesPerFrame` | 否 | `number \| undefined` |
| `maxFramesInFlight` | 否 | `number \| undefined` |
| `retentionFrames` | 否 | `number \| undefined` |

### GpuPassTimingPassIdentity

- **类型**: `interface`
- **签名**: `interface GpuPassTimingPassIdentity { viewId?; passName; passKind; executionIndex }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 否 | `number \| undefined` |
| `passName` | 是 | `string` |
| `passKind` | 是 | `'raster' \| 'compute' \| 'copy'` |
| `executionIndex` | 是 | `number` |

### GpuPassTimingRef

- **类型**: `interface`
- **签名**: `interface GpuPassTimingRef { frameId; deviceGeneration; graphGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `graphGeneration` | 是 | `number` |

### GpuPassTimingUnmeasuredEntry

- **类型**: `interface`
- **签名**: `interface GpuPassTimingUnmeasuredEntry { status; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'unmeasured'` |
| `reason` | 是 | `GpuPassTimingError` |

### hasVolumetricFogCapability

- **类型**: `function`
- **签名**: `(caps: Pick<RhiCaps, "compute" | "storageTexture">, shaders: unknown) => boolean`
- **说明**: The single capability predicate for the authored volumetric-fog producer.

### IblKernelCache

- **类型**: `interface`
- **签名**: `interface IblKernelCache { generation; pipelineIdentity; samplerIdentity; brdfLutIdentity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `pipelineIdentity` | 是 | `object` |
| `samplerIdentity` | 是 | `object` |
| `brdfLutIdentity` | 是 | `object` |

### inspectCloudLayer

- **类型**: `function`
- **签名**: `(input: CloudLayerInspectionInput) => CloudLayerInspection`
- **说明**: Capability and lifecycle facts are inspectable even when the lane is unavailable.

### inspectLodOcclusion

- **类型**: `function`
- **签名**: `(input: LodOcclusionInspectionInput) => LodOcclusionInspection`

### inspectPointShadow

- **类型**: `function`
- **签名**: `(snapshots: readonly PointShadowSnapshot[], shadowAtlasCapacity: number) => PointShadowInspection`
- **说明**: Project point-shadow snapshots to the public, JSON-safe inspection shape.

### inspectReflectionFallback

- **类型**: `function`
- **签名**: `(receipt: ReflectionFallbackReceipt, failure?: ReflectionFallbackFailureInput) => ReflectionFallbackInspection`
- **说明**: Projects producer state and the latest closed failure into detached facts.

### inspectVolumetricFog

- **类型**: `function`
- **签名**: `(input: VolumetricFogInspectionInput) => VolumetricFogInspection`

### inspectWaterRenderCapabilities

- **类型**: `function`
- **签名**: `(inspection: RenderInspection) => { version: 2; deviceGeneration: number; frameId: number; ready: boolean; noWaterSceneCopy: boolean; singleLayerOptics: boolean; waterSurfaceVisibility: boolean; wate…`
- **说明**: Actual submitted graph composition, independent of RHI hardware facts.

### installRenderAblationDevtools

- **类型**: `function`
- **签名**: `() => RenderAblationDevtools`
- **说明**: Expose `globalThis.__forgeaxRenderAblation` for devtools toggling.

### InstanceBackendKind

- **类型**: `type`
- **签名**: `type InstanceBackendKind = 'webgpu' | 'wgpu-native' | 'wgpu-webgl2' | 'null' | 'unknown'`

### InstanceCollectionFailureCode

- **类型**: `type`
- **签名**: `type InstanceCollectionFailureCode = RhiErrorCode | 'queue-write-buffer-failed'`

### InstanceCollectionFailureFacts

- **类型**: `interface`
- **签名**: `interface InstanceCollectionFailureFacts { requestedBytes; supportedBytes; backend; owner; cause; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestedBytes` | 是 | `number` |
| `supportedBytes` | 是 | `number \| undefined` |
| `backend` | 是 | `InstanceBackendKind` |
| `owner` | 是 | `'renderer.instances'` |
| `cause` | 是 | `string` |
| `recovery` | 是 | `string` |

### InstanceCollectionId

- **类型**: `type`
- **签名**: `type InstanceCollectionId = number & { readonly __forgeaxInstanceCollectionId: unique symbol; }`
- **说明**: Renderer projection identity; never stored in a World or SceneAsset.

### InstanceCollectionInfo

- **类型**: `interface`
- **签名**: `interface InstanceCollectionInfo { collectionId; count; revision }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `collectionId` | 是 | `InstanceCollectionId` |
| `count` | 是 | `number` |
| `revision` | 是 | `number` |

### InstanceCollectionInspection

- **类型**: `interface`
- **签名**: `interface InstanceCollectionInspection { residentGeneration; lane; uploadRanges; uploadedBytes; requestedBytes; supportedBytes; backend; owner, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `residentGeneration` | 是 | `number \| undefined` |
| `lane` | 是 | `InstanceSubmissionLane` |
| `uploadRanges` | 是 | `readonly InstanceDirtyRange[]` |
| `uploadedBytes` | 是 | `number` |
| `requestedBytes` | 是 | `number` |
| `supportedBytes` | 是 | `number \| undefined` |
| `backend` | 是 | `InstanceBackendKind` |
| `owner` | 是 | `'renderer.instances'` |
| `error` | 是 | `\| { readonly code: InstanceCollectionFailureCode; readonly expected: string; readonly hint: string;…` |

### InstanceDirtyRange

- **类型**: `interface`
- **签名**: `interface InstanceDirtyRange { start; end }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `start` | 是 | `number` |
| `end` | 是 | `number` |

### Instances

- **类型**: `component`
- **签名**: `Component<"Instances", { readonly transforms: "array<f32>"; }>`
- **说明**: World-owned local transforms for one explicit instanced renderable.

### InstancesData

- **类型**: `type`
- **签名**: `type InstancesData = { readonly transforms: Float32Array }`

### InstanceSubmissionLane

- **类型**: `type`
- **签名**: `type InstanceSubmissionLane = | 'unresident' | 'direct-storage' | 'chunked-storage' | 'direct-uniform' | 'chunked-uniform' | 'gpu-scene' | 'unavailable'`

### InstanceTransformsError

- **类型**: `class`
- **签名**: `class InstanceTransformsError`

### InstanceTransformsStrideMismatchError

- **类型**: `class`
- **签名**: `class InstanceTransformsStrideMismatchError`

### IntegratedVolumeResource

- **类型**: `interface`
- **签名**: `interface IntegratedVolumeResource { identity; format; stage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `'volume-integrated'` |
| `format` | 是 | `'rgba16float'` |
| `stage` | 是 | `'resolved'` |

### integrateSingleLayerMedium

- **类型**: `function`
- **签名**: `(input: { readonly coefficients: SingleLayerMediumCoefficients; readonly distanceMeters: number; readonly cosTheta: number; readonly phaseCosTheta?: number; readonly maxDistanceMeters?: number; }) =>…`
- **说明**: Evaluate the stable analytic portion of the Engine's single-layer model.

### IRRADIANCE_VOLUME_KIND

- **类型**: `const`
- **签名**: `"irradiance-volume"`
- **说明**: Pack asset kind of a baked irradiance volume.

### IrradianceVolume

- **类型**: `interface`
- **签名**: `interface IrradianceVolume { probeCount; irradiance; moments; meta; digest }`
- **说明**: Decoded volume in the irradiance-field probe vocabulary (D = E / pi).

| 成员 | 必填 | 类型 |
|---|---|---|
| `probeCount` | 是 | `number` |
| `irradiance` | 是 | `Float32Array` |
| `moments` | 是 | `Float32Array` |
| `meta` | 是 | `Uint32Array` |
| `digest` | 是 | `string` |

### irradianceVolumeContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<IrradianceVolume, "irradiance-volume">`

### IrradianceVolumeError

- **类型**: `interface`
- **签名**: `interface IrradianceVolumeError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `IrradianceVolumeErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly reason: string }` |

### IrradianceVolumeErrorCode

- **类型**: `type`
- **签名**: `type IrradianceVolumeErrorCode = | 'irradiance-volume-invalid-lattice' | 'irradiance-volume-invalid-rays' | 'irradiance-volume-corrupt'`

### irradianceVolumeKind

- **类型**: `const`
- **签名**: `AssetKind<IrradianceVolume, "irradiance-volume">`
- **说明**: Typed owner contribution; runtime assembly installs it with the other render decoders.

### isExternalTextureSource

- **类型**: `function`
- **签名**: `(source: unknown) => source is ExternalTextureSource`

### isMotionBlurIntervalValid

- **类型**: `function`
- **签名**: `(frameDeltaSeconds: number) => boolean`
- **说明**: Reject a frame interval that cannot represent a stable temporal pair.

### isOutputColorSpace

- **类型**: `function`
- **签名**: `(value: unknown) => value is OutputColorSpace`

### isRenderFeatureTextureReference

- **类型**: `function`
- **签名**: `(value: unknown) => value is RenderFeatureTextureReference`

### isRenderFeatureTextureSource

- **类型**: `function`
- **签名**: `(value: unknown) => value is RenderFeatureTextureSource`

### isViewportOutputMode

- **类型**: `function`
- **签名**: `(value: unknown) => value is ViewportOutputMode`

### Layer

- **类型**: `component`
- **签名**: `Component<"Layer", { readonly value: "i32"; }>`
- **说明**: Render-order layer index.

### LENS_FLARE_GHOST_COUNT

- **类型**: `const`
- **签名**: `8`

### LensEffects

- **类型**: `component`
- **签名**: `Component<"LensEffects", { readonly vignetteIntensity: "f32"; readonly vignetteRadius: "f32"; readonly vignetteSoftness: "f32"; readonly vignetteColor: "array<f32, 3>"; readonly chromaticAberration: …`
- **说明**: Independent camera effects: a linear-HDR fringe before Bloom/tone, then vignette and grain at output resolution.

### LensEffectsData

- **类型**: `type`
- **签名**: `type LensEffectsData = ShapeOf<SchemaOf<typeof LensEffects>>`

### LensEffectsInvalidParameterError

- **类型**: `class`
- **签名**: `class LensEffectsInvalidParameterError`

### LensEffectsSnapshot

- **类型**: `type`
- **签名**: `type LensEffectsSnapshot = Omit<LensEffectsData, 'vignetteColor'> & { readonly vignetteColor: readonly number[]; }`

### LensFlare

- **类型**: `component`
- **签名**: `Component<"LensFlare", { readonly intensity: "f32"; readonly threshold: "f32"; readonly bokehSize: "f32"; readonly tint: "array<f32, 3>"; readonly ghostTints: "array<f32, 24>"; readonly ghostScales: …`
- **说明**: Image-based camera lens flare.

### LensFlareData

- **类型**: `type`
- **签名**: `type LensFlareData = ShapeOf<SchemaOf<typeof LensFlare>>`

### LensFlareInvalidParameterError

- **类型**: `class`
- **签名**: `class LensFlareInvalidParameterError`

### LensFlareSnapshot

- **类型**: `interface`
- **签名**: `interface LensFlareSnapshot { intensity; threshold; bokehSize; tint; ghostTints; ghostScales }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `intensity` | 是 | `number` |
| `threshold` | 是 | `number` |
| `bokehSize` | 是 | `number` |
| `tint` | 是 | `readonly number[]` |
| `ghostTints` | 是 | `readonly number[]` |
| `ghostScales` | 是 | `readonly number[]` |

### LIGHT_SHAFTS_BOUNDS

- **类型**: `const`
- **签名**: `{ readonly intensity: readonly [0, 64]; readonly threshold: readonly [0, 65504]; readonly maxBrightness: readonly [0, 65504]; readonly falloffRadius: readonly [0.05, 4]; readonly occlusionDepthRange:…`
- **说明**: Closed parameter bounds; validation and documentation read this one table.

### LIGHTING_CHANNELS_DEFAULT

- **类型**: `const`
- **签名**: `4294967295`
- **说明**: All 32 independent surface direct-light channels; zero matches no lights.

### LightInspection

- **类型**: `type`
- **签名**: `type LightInspection = Readonly<LightInspectionInput>`

### LightProbe

- **类型**: `component`
- **签名**: `Component<"LightProbe", { readonly irradiance: "array<f32, 27>"; readonly radius: "f32"; }>`
- **说明**: Local diffuse irradiance probe.

### LightShafts

- **类型**: `component`
- **签名**: `Component<"LightShafts", { readonly intensity: "f32"; readonly threshold: "f32"; readonly maxBrightness: "f32"; readonly falloffRadius: "f32"; readonly occlusionDepthRange: "f32"; readonly samples: "…`
- **说明**: Screen-space sun light shafts (god rays) for the camera that carries it.

### LightShaftsData

- **类型**: `type`
- **签名**: `type LightShaftsData = ShapeOf<SchemaOf<typeof LightShafts>>`

### LightShaftsInvalidParameterError

- **类型**: `class`
- **签名**: `class LightShaftsInvalidParameterError`

### LightShaftsSnapshot

- **类型**: `interface`
- **签名**: `interface LightShaftsSnapshot { intensity; threshold; maxBrightness; falloffRadius; occlusionDepthRange; samples; tint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `intensity` | 是 | `number` |
| `threshold` | 是 | `number` |
| `maxBrightness` | 是 | `number` |
| `falloffRadius` | 是 | `number` |
| `occlusionDepthRange` | 是 | `number` |
| `samples` | 是 | `number` |
| `tint` | 是 | `readonly [number, number, number]` |

### LightValidationError

- **类型**: `type`
- **签名**: `type LightValidationError = SpawnLightInvalidBoundsError | ShadowInvalidConfigError`

### LightValidationResult

- **类型**: `type`
- **签名**: `type LightValidationResult = Result<void, LightValidationError>`

### LineCap

- **类型**: `type`
- **签名**: `type LineCap = keyof typeof LineCapValue`
- **说明**: Shape of open path ends; round also rounds interior strip joins.

### lineCapFromU32

- **类型**: `function`
- **签名**: `(value: number) => LineCap | undefined`
- **说明**: Decode the Lines cap column without treating an unknown value as valid.

### LineCapValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly butt: 0; readonly round: 1; }>`
- **说明**: Numeric labels stored by the public Lines cap enum field.

### Lines

- **类型**: `component`
- **签名**: `Component<"Lines", { readonly width: "f32"; readonly widthUnits: "enum"; readonly cap: "enum"; readonly dashSize: "f32"; readonly gapSize: "f32"; readonly dashOffset: "f32"; }>`
- **说明**: Line width, cap and local-space dash pattern for lists and strips.

### LinesStyleInput

- **类型**: `interface`
- **签名**: `interface LinesStyleInput { width?; widthUnits?; cap?; dashSize?; gapSize?; dashOffset? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 否 | `number` |
| `widthUnits` | 否 | `number` |
| `cap` | 否 | `number` |
| `dashSize` | 否 | `number` |
| `gapSize` | 否 | `number` |
| `dashOffset` | 否 | `number` |

### LineWidthUnits

- **类型**: `type`
- **签名**: `type LineWidthUnits = keyof typeof LineWidthUnitsValue`
- **说明**: Units of the Lines width: physical output pixels or world-space distance.

### lineWidthUnitsFromU32

- **类型**: `function`
- **签名**: `(value: number) => LineWidthUnits | undefined`
- **说明**: Decode the Lines widthUnits column without treating an unknown value as valid.

### LineWidthUnitsValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`
- **说明**: Numeric labels stored by the public Lines widthUnits enum field.

### LOD_OCCLUSION_INSPECTION_MAX_BYTES

- **类型**: `const`
- **签名**: `number`

### LOD_OCCLUSION_INSPECTION_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax::lod-occlusion-inspection::v4"`
- **说明**: Detached, bounded LOD/occlusion facts for renderer inspection consumers.

### LodOcclusionAttribution

- **类型**: `type`
- **签名**: `type LodOcclusionAttribution = | { readonly status: 'unavailable'; readonly reason: 'projection-only' } | { readonly status: 'same-submit'; readonly submit: LodOcclusionInspectionSubmit }`
- **说明**: GPU counters are authoritative only for the same submit as this inspection.

### LodOcclusionGpuSelection

- **类型**: `interface`
- **签名**: `interface LodOcclusionGpuSelection { candidateCount; visible; frustumCulled; texelCulled; cameraCulled; overflow; geometryWork; rootGeometryWork, … (+1) }`
- **说明**: Whole GPU selector, independent of the inspection's optional LOD subset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `candidateCount` | 是 | `number` |
| `visible` | 是 | `number` |
| `frustumCulled` | 是 | `number` |
| `texelCulled` | 是 | `number` |
| `cameraCulled` | 是 | `number` |
| `overflow` | 是 | `boolean` |
| `geometryWork` | 是 | `number` |
| `rootGeometryWork` | 是 | `number` |
| `occlusion` | 否 | `{ readonly culled: number; readonly late: number }` |

### LodOcclusionInspection

- **类型**: `interface`
- **签名**: `interface LodOcclusionInspection { schema; submit; attribution; gpu? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof LOD_OCCLUSION_INSPECTION_SCHEMA` |
| `submit` | 是 | `LodOcclusionInspectionSubmit` |
| `attribution` | 是 | `LodOcclusionAttribution` |
| `gpu` | 否 | `LodOcclusionGpuSelection` |

### LodOcclusionInspectionInput

- **类型**: `type`
- **签名**: `type LodOcclusionInspectionInput = Omit< LodOcclusionInspection, 'schema' | 'submit' | 'attribution' > & { readonly submit?: LodOcclusionInspectionSubmit; readonly attribution?: LodOcclusionAttributi…`

### LodOcclusionInspectionRow

- **类型**: `interface`
- **签名**: `interface LodOcclusionInspectionRow { root; view; slot; generation; count; lodHistogram; samples }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `{ readonly guid: string; readonly sourceKey: string }` |
| `view` | 是 | `{ readonly attachmentId: string; readonly cameraEntity: number; readonly viewRole: 'main' \| 'shadow…` |
| `slot` | 是 | `{ readonly primitiveSlot: number; readonly slotGeneration: number }` |
| `generation` | 是 | `number` |
| `count` | 是 | `{ readonly candidates: number; readonly visible: number; readonly occluded: number; }` |
| `lodHistogram` | 是 | `readonly { readonly level: number; readonly count: number }[]` |
| `samples` | 是 | `readonly LodOcclusionInspectionSample[]` |

### LodOcclusionInspectionSample

- **类型**: `interface`
- **签名**: `interface LodOcclusionInspectionSample { primitiveSlot; level; visible }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `primitiveSlot` | 是 | `number` |
| `level` | 是 | `number` |
| `visible` | 是 | `boolean` |

### LodOcclusionInspectionSubmit

- **类型**: `interface`
- **签名**: `interface LodOcclusionInspectionSubmit { frameId; build; deviceGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `build` | 是 | `string` |
| `deviceGeneration` | 是 | `number` |

### LodOcclusionReceiptCompleteViewObservation

- **类型**: `type`
- **签名**: `type LodOcclusionReceiptCompleteViewObservation = Omit< LodOcclusionReceiptViewObservation, 'state' | 'lodOcclusion' > & { readonly state: 'rendered'; readonly lodOcclusion: LodOcclusionInspection; }`

### LodOcclusionReceiptObservation

- **类型**: `type`
- **签名**: `type LodOcclusionReceiptObservation = | { readonly status: 'complete'; readonly views: readonly LodOcclusionReceiptCompleteViewObservation[]; } | { readonly status: 'unavailable'; readonly reason: Lo…`
- **说明**: Detached, bounded LOD facts for every display view in one completed receipt.

### LodOcclusionReceiptUnavailableReason

- **类型**: `type`
- **签名**: `type LodOcclusionReceiptUnavailableReason = | 'not-captured' | 'superseded' | 'empty-display-roster' | 'held-view' | 'attachment-unavailable' | 'lease-detached' | 'view-retired' | 'camera-generation-…`

### LodOcclusionReceiptViewObservation

- **类型**: `interface`
- **签名**: `interface LodOcclusionReceiptViewObservation { viewKey; entityKey; eye?; attachmentId; viewGeneration; graphGeneration; state; lodOcclusion? }`
- **说明**: One display Camera's identity and existing selector facts for a FrameReceipt.

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewKey` | 是 | `string` |
| `entityKey` | 是 | `number` |
| `eye` | 否 | `StereoEye` |
| `attachmentId` | 是 | `string` |
| `viewGeneration` | 是 | `number` |
| `graphGeneration` | 是 | `number` |
| `state` | 是 | `LodOcclusionReceiptViewState` |
| `lodOcclusion` | 否 | `LodOcclusionInspection` |

### LodOcclusionReceiptViewState

- **类型**: `type`
- **签名**: `type LodOcclusionReceiptViewState = 'rendered' | 'held'`

### mapDisplayToScene

- **类型**: `function`
- **签名**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, displayX: number, displayY: number) => boolean`
- **说明**: Map an output display pixel to the unwarped scene pixel.

### mapDisplayUvToSceneUv

- **类型**: `function`
- **签名**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, ux: number, uy: number) => boolean`
- **说明**: Shared display UV -> source UV equation used by the GPU and CPU paths.

### mapSceneToDisplay

- **类型**: `function`
- **签名**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, sceneX: number, sceneY: number) => boolean`
- **说明**: Map an unwarped scene pixel to its visible output display pixel.

### mapSceneUvToDisplayUv

- **类型**: `function`
- **签名**: `(out: DisplayPoint, mapping: BarrelDistortionMapping, ux: number, uy: number) => boolean`
- **说明**: Analytic source UV -> display UV inverse of the shared barrel model.

### MaterialAuthoringContractError

- **类型**: `class`
- **签名**: `class MaterialAuthoringContractError`
- **说明**: Structured authoring failure for a built-in Standard or Unlit material parameter.

### MaterialColorInput3

- **类型**: `type`
- **签名**: `type MaterialColorInput3 = MaterialColorTuple3 | string | number`

### MaterialColorInput4

- **类型**: `type`
- **签名**: `type MaterialColorInput4 = MaterialColorTuple4 | string | number`

### MaterialColorTuple3

- **类型**: `type`
- **签名**: `type MaterialColorTuple3 = readonly [number, number, number]`

### MaterialColorTuple4

- **类型**: `type`
- **签名**: `type MaterialColorTuple4 = readonly [number, number, number, number]`

### materialContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<MaterialAsset, "material">`

### MaterialDrawObservation

- **类型**: `interface`
- **签名**: `interface MaterialDrawObservation { worldIdentity; entityKey; submeshIndex; materialHandle; sourceRevision?; publication; program; pipeline }`
- **说明**: Actual direct material raster draw; source identity comes from accepted extraction.

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `string` |
| `entityKey` | 是 | `number` |
| `submeshIndex` | 是 | `number` |
| `materialHandle` | 是 | `number` |
| `sourceRevision` | 否 | `number` |
| `publication` | 是 | `Pick< MaterialRenderProjection, 'materialGuid' \| 'publicationGeneration' \| 'specializationKey' \| 'a…` |
| `program` | 是 | `{ readonly pass: string; readonly context: MaterialCookProgramContext; readonly address: 'direct'; …` |
| `pipeline` | 是 | `RecordedPipelineReference` |

### MaterialResource

- **类型**: `class`
- **签名**: `class MaterialResource { from(), ownsValues(), withParameters(), adopt(), adoptProgramSnapshot(), replace(), programsFor(), programObservation() }`
- **说明**: One renderer's accepted shared material.

### Materials

- **类型**: `const`
- **签名**: `{ readonly decal: (options: DecalOptions) => MaterialRootAsset; readonly volume: { readonly cloud: ({ model, parameters }: CloudOptions) => { readonly kind: "cloud-material"; readonly execution: "coo…`

### materialSampledTextureBudget

- **类型**: `function`
- **签名**: `(world: World, _assets: AssetRegistry, materialHandle: number, limit?: number) => MaterialSampledTextureBudget | undefined`
- **说明**: Evaluate a material's Standard sampled-texture budget through the same authored contract and admission the renderer applies when recording.

### MaterialSampledTextureBudget

- **类型**: `interface`
- **签名**: `interface MaterialSampledTextureBudget { limit; required; transmission; conflicts; parallax }`
- **说明**: How one Standard material fits a per-stage sampled-texture limit.

| 成员 | 必填 | 类型 |
|---|---|---|
| `limit` | 是 | `number` |
| `required` | 是 | `number` |
| `transmission` | 是 | `'none' \| 'dedicated' \| 'shared' \| 'exceeded'` |
| `conflicts` | 是 | `readonly string[]` |
| `parallax` | 是 | `'none' \| 'parallax' \| 'normal-mapping'` |

### MaterialSampledTextureBudgetExceededDetail

- **类型**: `interface`
- **签名**: `interface MaterialSampledTextureBudgetExceededDetail { materialHandle; limit; required; conflicts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialHandle` | 是 | `number` |
| `limit` | 是 | `number` |
| `required` | 是 | `number` |
| `conflicts` | 是 | `readonly string[]` |

### MaterialSampledTextureBudgetExceededError

- **类型**: `class`
- **签名**: `class MaterialSampledTextureBudgetExceededError`

### MaterialTextureSourceInspection

- **类型**: `interface`
- **签名**: `interface MaterialTextureSourceInspection { sourceFieldsVisited; producerRoutes }`
- **说明**: Detached material texture-source probe accounting for the last extract.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceFieldsVisited` | 是 | `number` |
| `producerRoutes` | 是 | `Readonly<Record<string, number>>` |

### MaterialTransmissionContractError

- **类型**: `class`
- **签名**: `class MaterialTransmissionContractError`
- **说明**: Structured authoring failure for the Standard transmission contract.

### MAX_CLIPPING_PLANES

- **类型**: `const`
- **签名**: `6`

### MAX_VOLUMETRIC_FOG_OWNERS

- **类型**: `const`
- **签名**: `number`

### MediumVector3

- **类型**: `type`
- **签名**: `type MediumVector3 = readonly [number, number, number]`

### MeshDrawParameters

- **类型**: `component`
- **签名**: `Component<"MeshDrawParameters", { readonly x: "f32"; readonly y: "f32"; readonly z: "f32"; readonly w: "f32"; readonly extraX: "f32"; readonly extraY: "f32"; readonly extraZ: "f32"; readonly extraW: …`
- **说明**: Two float vectors read by custom direct mesh shaders through meshes[0].

### MeshFilter

- **类型**: `component`
- **签名**: `Component<"MeshFilter", { readonly assetHandle: "asset<mesh>"; }>`
- **说明**: Geometry reference created or loaded by the World asset owner.

### MeshMaterialBindingObservation

- **类型**: `interface`
- **签名**: `interface MeshMaterialBindingObservation { waterFoamInputs?; worldId; worldIdentity?; entityKey; bindings; diagnostics; residency }`
- **说明**: Public read-only observation of the bindings used by the last frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `waterFoamInputs` | 否 | `readonly ( \| WaterFoamDrawInspection \| undefined )[]` |
| `worldId` | 是 | `number` |
| `worldIdentity` | 否 | `string` |
| `entityKey` | 是 | `number` |
| `bindings` | 是 | `readonly ResolvedMeshMaterialBinding[]` |
| `diagnostics` | 是 | `readonly MeshMaterialBindingDiagnostic[]` |
| `residency` | 是 | `readonly MeshMaterialBindingResidency[]` |

### MeshMaterialBindingPreparationFailure

- **类型**: `interface`
- **签名**: `interface MeshMaterialBindingPreparationFailure { code; expected; hint; detail? }`
- **说明**: Structured producer failure retained by the renderer's bounded projection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `Readonly<Record<string, unknown>>` |

### MeshMaterialBindingReadiness

- **类型**: `type`
- **签名**: `type MeshMaterialBindingReadiness = 'ready' | 'pending' | 'failed' | 'last-known-good'`
- **说明**: Lifecycle values projected from an already prepared resident binding.

### MeshMaterialBindingResidency

- **类型**: `interface`
- **签名**: `interface MeshMaterialBindingResidency { readiness; samplers; textures; preparationFailure? }`
- **说明**: One material-slot's bounded resident projection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `readiness` | 是 | `MeshMaterialBindingReadiness` |
| `samplers` | 是 | `readonly MeshMaterialBindingSamplerObservation[]` |
| `textures` | 是 | `readonly MeshMaterialBindingTextureObservation[]` |
| `preparationFailure` | 否 | `MeshMaterialBindingPreparationFailure` |

### MeshMaterialBindingSamplerObservation

- **类型**: `interface`
- **签名**: `interface MeshMaterialBindingSamplerObservation { handle; resident }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handle` | 是 | `number` |
| `resident` | 是 | `boolean` |

### MeshMaterialBindingSummary

- **类型**: `interface`
- **签名**: `interface MeshMaterialBindingSummary { total; ready; pending; failed; lastKnownGood; textureCount; samplerCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `total` | 是 | `number` |
| `ready` | 是 | `number` |
| `pending` | 是 | `number` |
| `failed` | 是 | `number` |
| `lastKnownGood` | 是 | `number` |
| `textureCount` | 是 | `number` |
| `samplerCount` | 是 | `number` |

### MeshMaterialBindingTextureObservation

- **类型**: `interface`
- **签名**: `interface MeshMaterialBindingTextureObservation { handle; mipLevelCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `handle` | 是 | `number` |
| `mipLevelCount` | 是 | `number` |

### MeshRenderer

- **类型**: `component`
- **签名**: `Component<"MeshRenderer", { readonly renderLayers: "f64"; readonly frustumCulled: "bool"; readonly lightingChannels: "f64"; readonly materials: "array<asset<material>>"; readonly preparePipelines: "b…`
- **说明**: Material references indexed by Mesh material slots.

### MeshResidencyError

- **类型**: `class`
- **签名**: `class MeshResidencyError`

### MeshResidencyErrorCode

- **类型**: `type`
- **签名**: `type MeshResidencyErrorCode = | 'mesh-residency-world-not-attached' | 'mesh-residency-invalid-handle' | 'mesh-residency-budget-exceeded' | 'mesh-residency-gpu-failed' | 'mesh-residency-gpu-not-ready'`

### MeshResidencyPhaseObserver

- **类型**: `type`
- **签名**: `type MeshResidencyPhaseObserver = (phase: string, startMs: number, endMs: number) => void`
- **说明**: Optional phase timestamps for source-level performance attribution.

### migrateSavedAmbientOcclusion

- **类型**: `function`
- **签名**: `(value: unknown, oldRoute?: boolean) => unknown`
- **说明**: Saved estimator-specific numbers cannot be read with the new UE meanings.

### MotionBlur

- **类型**: `component`
- **签名**: `Component<"MotionBlur", { readonly shutterAngle: "f32"; readonly maxRadiusPixels: "f32"; readonly sampleCount: "f32"; readonly targetFps: "f32"; }>`
- **说明**: Active-camera motion blur authoring data; presence enables the feature.

### MotionBlurExecutionPass

- **类型**: `interface`
- **签名**: `interface MotionBlurExecutionPass { name; kind; entryPoint; workgroups }`
- **说明**: Submission receipt for the admitted compute lane.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `'motion-blur-tile-summary' \| 'motion-blur'` |
| `kind` | 是 | `'compute'` |
| `entryPoint` | 是 | `'tile_summary' \| 'reconstruct'` |
| `workgroups` | 是 | `readonly [number, number, number]` |

### MotionBlurExecutionReceipt

- **类型**: `interface`
- **签名**: `interface MotionBlurExecutionReceipt { program; outputFormat; passes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `program` | 是 | `'motion-blur-compute'` |
| `outputFormat` | 是 | `'rgba16float'` |
| `passes` | 是 | `readonly [MotionBlurExecutionPass, MotionBlurExecutionPass]` |

### motionBlurExposureScale

- **类型**: `function`
- **签名**: `(frameDeltaSeconds: number, targetFps: number) => number`
- **说明**: Convert current-to-previous frame displacement into the authored target-rate exposure.

### MotionBlurInspection

- **类型**: `interface`
- **签名**: `interface MotionBlurInspection { enabled; status; lane; shutterAngle; maxRadiusPixels; sampleCount; targetFps; effectiveSampleCount, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `status` | 是 | `MotionBlurInspectionStatus` |
| `lane` | 是 | `MotionBlurInspectionLane` |
| `shutterAngle` | 是 | `number` |
| `maxRadiusPixels` | 是 | `number` |
| `sampleCount` | 是 | `number` |
| `targetFps` | 是 | `number` |
| `effectiveSampleCount` | 是 | `0 \| 4 \| 8 \| 16` |
| `temporalDemand` | 是 | `'none' \| 'scene-data-temporal-v1'` |
| `passName` | 是 | `'motion-blur'` |
| `historyWrites` | 是 | `0` |
| `passCount` | 是 | `0 \| 1 \| 2` |
| `tapBudget` | 是 | `0 \| 4 \| 8 \| 16` |
| `execution` | 否 | `MotionBlurExecutionReceipt` |
| `resetReason` | 否 | `TemporalResetReason` |
| `lastFailure` | 否 | `'invalid-params' \| 'scene-data-unavailable' \| 'submit-failure'` |

### MotionBlurInspectionLane

- **类型**: `type`
- **签名**: `type MotionBlurInspectionLane = 'compute' | 'raster-limited'`

### MotionBlurInspectionStatus

- **类型**: `type`
- **签名**: `type MotionBlurInspectionStatus = 'off' | 'active' | 'reset' | 'limited' | 'invalid'`
- **说明**: Detached, bounded Motion Blur facts; no graph, device, target, or history handle.

### MotionBlurInvalidParamsDetail

- **类型**: `interface`
- **签名**: `interface MotionBlurInvalidParamsDetail { field; value; min; max; integer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `keyof MotionBlurParams` |
| `value` | 是 | `unknown` |
| `min` | 是 | `number` |
| `max` | 是 | `number` |
| `integer` | 否 | `boolean` |

### MotionBlurParams

- **类型**: `interface`
- **签名**: `interface MotionBlurParams { shutterAngle; maxRadiusPixels; sampleCount; targetFps }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shutterAngle` | 是 | `number` |
| `maxRadiusPixels` | 是 | `number` |
| `sampleCount` | 是 | `number` |
| `targetFps` | 是 | `number` |

### motionBlurSampleDelta

- **类型**: `function`
- **签名**: `(sampleTimeSeconds: number | undefined, previousSampleTimeSeconds: number | undefined, fallbackDeltaSeconds: number) => number`
- **说明**: Derive a render interval from the host sample clock before ECS time policy clamps it.

### MotionBlurSampleTier

- **类型**: `type`
- **签名**: `type MotionBlurSampleTier = 0 | 4 | 8 | 16`
- **说明**: The only quality tiers the shader is allowed to execute.

### motionBlurTemporalDemand

- **类型**: `function`
- **签名**: `(params: MotionBlurParams | undefined) => boolean`

### MotionBlurValidationError

- **类型**: `class`
- **签名**: `class MotionBlurValidationError`

### normalizeClippingPlanes

- **类型**: `function`
- **签名**: `(planes: readonly ClippingPlane[]) => readonly ClippingPlane[]`
- **说明**: Detach and normalize coefficients together, preserving the signed half-space.

### OIT_ACCUMULATE_PASS

- **类型**: `const`
- **签名**: `"oit-accumulate"`
- **说明**: Pass names owned by the weighted blended OIT lane.

### OIT_COMPOSITE_PASS

- **类型**: `const`
- **签名**: `"oit-composite"`

### OIT_INELIGIBLE_REASONS

- **类型**: `const`
- **签名**: `readonly OitIneligibleReason[]`

### OitDrawEligibility

- **类型**: `type`
- **签名**: `type OitDrawEligibility = | { readonly eligible: true; readonly premultiplied: boolean } | { readonly eligible: false; readonly reason: OitIneligibleReason }`

### OitIneligibleReason

- **类型**: `type`
- **签名**: `type OitIneligibleReason = | 'blend-not-eligible' | 'depth-write-enabled' | 'program-without-oit-output'`
- **说明**: Why a transparent draw under a `weighted-blended` view stays in the sorted `transparent` pass.

### orthographic

- **类型**: `function`
- **签名**: `(opts: CameraOrthographicOpts) => CameraPod`

### Outline

- **类型**: `component`
- **签名**: `Component<"Outline", { readonly entities: "array<entity>"; readonly visibleColor: "array<f32, 3>"; readonly hiddenColor: "array<f32, 3>"; readonly width: "f32"; readonly occlusion: "u32"; readonly di…`
- **说明**: Camera-local selection.

### OutlineData

- **类型**: `type`
- **签名**: `type OutlineData = ShapeOf<SchemaOf<typeof Outline>>`

### OutlineDistanceStyle

- **类型**: `type`
- **签名**: `type OutlineDistanceStyle = Readonly< Record<(typeof DISTANCE_STYLE_KEYS)[number], number> > & { readonly accentColor: readonly number[]; }`

### OutlineInvalidParameterError

- **类型**: `class`
- **签名**: `class OutlineInvalidParameterError`

### OutlineOcclusionValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly visible: 0; readonly hidden: 1; readonly all: 2; }>`

### OutlineSnapshot

- **类型**: `interface`
- **签名**: `interface OutlineSnapshot { distanceStyle?; distanceField?; focusedEntities?; accentEntities?; largeEntities?; objectBounds?; fadeBounds?; fadeValues?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distanceStyle` | 否 | `OutlineDistanceStyle` |
| `distanceField` | 否 | `boolean` |
| `focusedEntities` | 否 | `readonly number[]` |
| `accentEntities` | 否 | `readonly number[]` |
| `largeEntities` | 否 | `readonly number[]` |
| `objectBounds` | 否 | `readonly number[]` |
| `fadeBounds` | 否 | `readonly number[]` |
| `fadeValues` | 否 | `readonly number[]` |
| `time` | 否 | `number` |
| `entities` | 是 | `readonly number[]` |
| `visibleColor` | 是 | `readonly number[]` |
| `hiddenColor` | 是 | `readonly number[]` |
| `width` | 是 | `number` |
| `occlusion` | 是 | `number` |

### OUTPUT_COLOR_SPACES

- **类型**: `const`
- **签名**: `readonly color.RgbColorSpace[]`

### OUTPUT_GAMUT_CODE

- **类型**: `const`
- **签名**: `Readonly<Record<color.RgbColorSpace, number>>`
- **说明**: Numeric `TonemapParams.outputGamut` values; mirrored by the generated WGSL block.

### OutputColorSpace

- **类型**: `type`
- **签名**: `type OutputColorSpace = color.RgbColorSpace`
- **说明**: Colour space of the final display-encoded output.

### OutputColorSpaceFallback

- **类型**: `interface`
- **签名**: `interface OutputColorSpaceFallback { code; expected; hint; detail }`
- **说明**: Structured evidence that the surface presents sRGB although Display P3 was requested.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'canvas-color-space-unsupported'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly requested: 'display-p3'; readonly observed: OutputColorSpaceFallbackObservation; readonl…` |

### OutputColorSpaceFallbackObservation

- **类型**: `type`
- **签名**: `type OutputColorSpaceFallbackObservation = | 'configure-rejected' | 'configuration-absent' | 'color-space-absent' | 'color-space-mismatch'`
- **说明**: Closed list of ways a surface can fail to honour a Display-P3 request.

### OutputColorSpaceReport

- **类型**: `type`
- **签名**: `type OutputColorSpaceReport = | { readonly status: 'applied'; readonly requested: OutputColorSpace; readonly effective: OutputColorSpace; } | { readonly status: 'fallback'; readonly requested: 'displ…`
- **说明**: The renderer's output colour-space decision.

### OwnerStageFailedError

- **类型**: `class`
- **签名**: `class OwnerStageFailedError`

### packDepthOfFieldParams

- **类型**: `function`
- **签名**: `(params: DepthOfFieldParams, input: { readonly outputWidth: number; readonly outputHeight: number; readonly near: number; readonly far: number; }) => Uint8Array`
- **说明**: Pack the one renderer-owned per-frame DoF UBO (4 x vec4, 64 bytes).

### parseDiffuseGiTier

- **类型**: `function`
- **签名**: `(value: string | null | undefined) => DiffuseGiTier | undefined`

### parseRenderAblation

- **类型**: `function`
- **签名**: `(text: string) => Result<RenderAblation, RenderAblationInvalidError>`
- **说明**: Parse the query form, for example `shadow-raster=0,lights=0.5,scale=0.5`.

### perspective

- **类型**: `function`
- **签名**: `(opts: CameraPerspectiveOpts) => CameraPod`

### pickSubmittedEditorAssistance

- **类型**: `function`
- **签名**: `(frame: SubmittedEditorAssistanceFrame | undefined, request: EditorAssistancePickRequest) => EditorAssistancePick`
- **说明**: Never consults latest World poses or waits for the GPU from an input handler.

### PlanarReflection

- **类型**: `component`
- **签名**: `Component<"PlanarReflection", { readonly target: "shared<RenderTarget>"; readonly normal: "array<f32, 3>"; readonly distance: "f32"; readonly clipBias: "f32"; readonly distortion: "f32"; readonly dis…`
- **说明**: Reflection owned by this display Camera.

### PlanarReflectionData

- **类型**: `type`
- **签名**: `type PlanarReflectionData = ShapeOf<SchemaOf<typeof PlanarReflection>>`

### PlanarReflectionInvalidError

- **类型**: `class`
- **签名**: `class PlanarReflectionInvalidError`

### PlanarReflectionViewInput

- **类型**: `interface`
- **签名**: `interface PlanarReflectionViewInput { world; projection; plane; clipBias; extraFovDegrees? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `Float32Array` |
| `projection` | 是 | `Float32Array` |
| `plane` | 是 | `ArrayLike<number>` |
| `clipBias` | 是 | `number` |
| `extraFovDegrees` | 否 | `number` |

### PointLight

- **类型**: `component`
- **签名**: `Component<"PointLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly intensity: "f32"; readonly range: "f32"; readonly decay: "f64"; readonly iesProfile: "asset<ies-p…`
- **说明**: Omnidirectional point light (KHR_lights_punctual `point` type).

### PointLightShadow

- **类型**: `component`
- **签名**: `Component<"PointLightShadow", { readonly shadowProjection: "enum"; readonly shadowPosition: "array<f32, 3>"; readonly shadowCasterChannels: "f64"; readonly staticShadowCache: "bool"; readonly shadowA…`
- **说明**: Omnidirectional point-light shadow mapping parameters.

### Points

- **类型**: `component`
- **签名**: `Component<"Points", { readonly size: "f32"; readonly minPixelSize: "f32"; readonly sizeUnits: "enum"; readonly shape: "enum"; }>`
- **说明**: Camera-facing point sprites for point-list meshes (Three.js `Points` + `PointsMaterial`).

### PointShadowInspection

- **类型**: `interface`
- **签名**: `interface PointShadowInspection { status; requested; admitted; shadowed; shadowAtlasOccupancy; shadowAtlasCapacity }`
- **说明**: Detached point-shadow budget facts from one completed extract/record frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'unavailable' \| 'inactive' \| 'ready' \| 'over-budget'` |
| `requested` | 是 | `number` |
| `admitted` | 是 | `number` |
| `shadowed` | 是 | `number` |
| `shadowAtlasOccupancy` | 是 | `number` |
| `shadowAtlasCapacity` | 是 | `number` |

### PointShape

- **类型**: `type`
- **签名**: `type PointShape = keyof typeof PointShapeValue`
- **说明**: Public point raster shapes backed by the ECS enum column.

### pointShapeFromU32

- **类型**: `function`
- **签名**: `(value: number) => PointShape | undefined`
- **说明**: Decode the Points shape column without treating an unknown value as valid.

### PointShapeValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly square: 0; readonly circle: 1; readonly soft: 2; }>`
- **说明**: Numeric labels stored by the public Points shape enum field.

### PointSizeUnits

- **类型**: `type`
- **签名**: `type PointSizeUnits = keyof typeof PointSizeUnitsValue`
- **说明**: Units of the Points size: physical output pixels or world-space diameter.

### pointSizeUnitsFromU32

- **类型**: `function`
- **签名**: `(value: number) => PointSizeUnits | undefined`
- **说明**: Decode the Points sizeUnits column without treating an unknown value as valid.

### PointSizeUnitsValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`
- **说明**: Numeric labels stored by the public Points sizeUnits enum field.

### PointsLinesAdmission

- **类型**: `type`
- **签名**: `type PointsLinesAdmission = AdmittedPointsLinesStyle & { readonly pointCount: number; readonly segmentCount: number; readonly submeshes: readonly number[]; }`

### PointsLinesAdmissionError

- **类型**: `type`
- **签名**: `type PointsLinesAdmissionError = | PointsLinesInvalidStyleError | PointsLinesTopologyMismatchError | PointsLinesStyleUnsupportedError | PointsLinesMaterialUnsupportedError | PointsLinesBudgetExceeded…`

### PointsLinesAdmissionInput

- **类型**: `interface`
- **签名**: `interface PointsLinesAdmissionInput { entity; points?; lines?; mesh; material; limits?; materialId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `points` | 否 | `PointsStyleInput` |
| `lines` | 否 | `LinesStyleInput` |
| `mesh` | 是 | `MeshAsset` |
| `material` | 是 | `MaterialAsset` |
| `limits` | 否 | `PointsLinesAdmissionLimits` |
| `materialId` | 否 | `string` |

### PointsLinesAdmissionLimits

- **类型**: `interface`
- **签名**: `interface PointsLinesAdmissionLimits { maxPoints?; maxSegments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxPoints` | 否 | `number` |
| `maxSegments` | 否 | `number` |

### PointsLinesInspection

- **类型**: `interface`
- **签名**: `interface PointsLinesInspection { entityKey; component; meshHandle; meshGeneration; materialHandle; materialGeneration; style; topology, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityKey` | 是 | `number` |
| `component` | 是 | `'Points' \| 'Lines'` |
| `meshHandle` | 是 | `number` |
| `meshGeneration` | 是 | `number` |
| `materialHandle` | 是 | `number` |
| `materialGeneration` | 是 | `number` |
| `style` | 是 | `PointsLinesStyle` |
| `topology` | 是 | `'point-list' \| 'line-list' \| 'line-strip'` |
| `lane` | 是 | `PointsLinesInspectionLane` |
| `pointCount` | 是 | `number` |
| `segmentCount` | 是 | `number` |
| `sourceBytes` | 是 | `number` |
| `derivedBytes` | 是 | `number` |
| `cache` | 是 | `PointsLinesInspectionCache` |
| `drawCount` | 是 | `number` |
| `uploadBytes` | 是 | `number` |
| `lastKnownGood` | 是 | `boolean` |
| `refusal` | 否 | `PointsLinesInspectionRefusal` |

### PointsStyleInput

- **类型**: `interface`
- **签名**: `interface PointsStyleInput { size?; minPixelSize?; sizeUnits?; shape? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `size` | 否 | `number` |
| `minPixelSize` | 否 | `number` |
| `sizeUnits` | 否 | `number` |
| `shape` | 否 | `number` |

### PostProcessMaterialOptions

- **类型**: `interface`
- **签名**: `interface PostProcessMaterialOptions { module; reads?; name?; fragmentEntry?; parameters?; values?; colorSpace? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `string` |
| `reads` | 否 | `readonly ('color' \| 'depth')[]` |
| `name` | 否 | `string` |
| `fragmentEntry` | 否 | `string` |
| `parameters` | 否 | `readonly MaterialParameter[]` |
| `values` | 否 | `Readonly<Record<string, MaterialValue>>` |
| `colorSpace` | 否 | `MaterialRootAsset['colorSpace']` |

### PostProcessParams

- **类型**: `component`
- **签名**: `Component<"PostProcessParams", { readonly shader: "string"; readonly data: "array<u8>"; }>`
- **说明**: Per-shader parameter bytes.

### PreparedMeshResidency

- **类型**: `interface`
- **签名**: `interface PreparedMeshResidency { isCurrent; commit; cancel }`
- **说明**: Renderer-owned GPU residency prepared before a MeshAsset enters the scene.

| 成员 | 必填 | 类型 |
|---|---|---|
| `isCurrent` | 是 | `() => boolean` |
| `commit` | 是 | `(entity: number) => boolean` |
| `cancel` | 是 | `() => void` |

### PreparedPublishedMeshResidency

- **类型**: `interface`
- **签名**: `interface PreparedPublishedMeshResidency { deviceGeneration; isCurrent; release; consumeRecordStage; recordStageLane }`
- **说明**: GPU residency only; source World and geometry candidate admission stay with the source.

| 成员 | 必填 | 类型 |
|---|---|---|
| `deviceGeneration` | 是 | `number` |
| `isCurrent` | 是 | `() => boolean` |
| `release` | 是 | `(evict?: boolean) => Promise<void> \| undefined` |
| `consumeRecordStage` | 是 | `(frame: FrameReceipt, entity: number) => DynamicGeometryRecordStageLane \| undefined` |
| `recordStageLane` | 是 | `(frame: FrameReceipt, entity: number) => Result<DynamicGeometryRecordStageLane \| undefined, RenderPu…` |

### probeFilterIsSteady

- **类型**: `function`
- **签名**: `(state: ProbeFilterState) => boolean`

### ProbeFilterState

- **类型**: `interface`
- **签名**: `interface ProbeFilterState { probeIndex; faceCount; mipCount; cursor; activeGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `probeIndex` | 是 | `number` |
| `faceCount` | 是 | `number` |
| `mipCount` | 是 | `number` |
| `cursor` | 是 | `number` |
| `activeGeneration` | 是 | `number` |

### ProbeIblOutput

- **类型**: `interface`
- **签名**: `interface ProbeIblOutput { entityKey; resolution; deviceGeneration; raw; filtered; rawGeneration; filteredGeneration; lkg }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityKey` | 是 | `number` |
| `resolution` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `raw` | 是 | `object` |
| `filtered` | 是 | `object` |
| `rawGeneration` | 是 | `number` |
| `filteredGeneration` | 是 | `number` |
| `lkg` | 是 | `boolean` |

### ProbeIblUpdate

- **类型**: `interface`
- **签名**: `interface ProbeIblUpdate { stages; nextStage; candidateGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stages` | 是 | `typeof REFLECTION_PROBE_IBL_STAGES` |
| `nextStage` | 是 | `ReflectionProbeIblStage` |
| `candidateGeneration` | 是 | `number` |

### projectCloudShadowUv

- **类型**: `function`
- **签名**: `(projection: CloudShadowProjection, position: readonly [number, number, number]) => { readonly uv: readonly [number, number]; readonly inRange: boolean; }`

### ProjectedDecal

- **类型**: `component`
- **签名**: `Component<"ProjectedDecal", { readonly material: "asset<material>"; readonly order: "i32"; readonly opacity: "f32"; readonly normalThreshold: "f32"; readonly colorOpacity: "f32"; readonly normalOpaci…`
- **说明**: Transform maps the unit projection box to world space; +Z faces the receiver normal.

### ProjectedDecalInvalidError

- **类型**: `class`
- **签名**: `class ProjectedDecalInvalidError`

### projectMeshMaterialBindingObservation

- **类型**: `function`
- **签名**: `(input: Omit<MeshMaterialBindingObservation, "residency"> & { readonly residency?: readonly MeshMaterialBindingResidency[]; }) => MeshMaterialBindingObservation`
- **说明**: Build the sole renderer observation projection from the resident seam.

### projectSsrDependencies

- **类型**: `function`
- **签名**: `(input: { readonly requested: boolean; readonly identity: SsrAdmissionIdentity | undefined; readonly reflectionFallback: ReflectionFallbackReceipt | undefined; readonly format: RhiTextureFormatCapabi…`
- **说明**: Joins the live owner projections at the renderer boundary.

### projectSsrSpatialInspection

- **类型**: `function`
- **签名**: `(admission: SsrSpatialAdmission, projection?: SsrSpatialInspectionProjection) => SsrSpatialInspection`
- **说明**: Project only detached, bounded facts from the spatial admission result.

### PublishedMeshPreparation

- **类型**: `interface`
- **签名**: `interface PublishedMeshPreparation { meshHandle; revision; mesh; pipelinePreparation? }`
- **说明**: Source-owned handle in the receiver's existing publication namespace.

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshHandle` | 是 | `AssetHandle<'mesh'>` |
| `revision` | 是 | `number` |
| `mesh` | 是 | `MeshAsset` |
| `pipelinePreparation` | 否 | `MeshPipelinePreparation` |

### PublishedMeshPreparationOptions

- **类型**: `interface`
- **签名**: `interface PublishedMeshPreparationOptions { signal?; reservation?; onRetired? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `signal` | 否 | `AbortSignal` |
| `reservation` | 否 | `PublishedMeshTransferReservation` |
| `onRetired` | 否 | `(deviceGeneration: number) => void` |

### PublishedMeshTransferReservation

- **类型**: `interface`
- **签名**: `interface PublishedMeshTransferReservation { bytes; release }`
- **说明**: Receiver-owned byte credit held while a private Mesh payload is in transit.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `number` |
| `release` | 是 | `() => void` |

### PublishedRenderFrameInput

- **类型**: `interface`
- **签名**: `interface PublishedRenderFrameInput { publication; displayFrameId?; onPublicationAccepted?; geometryObservation?; geometryObservationSourceWorldIdentity?; geometryLane?; onSourceSceneIndexDemand?; onFeatureSourceSubmitted?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `publication` | 是 | `RenderPublicationMessage` |
| `displayFrameId` | 否 | `number` |
| `onPublicationAccepted` | 否 | `( accepted: RenderPublicationIdentity & { readonly revision: number }, ) => void` |
| `geometryObservation` | 否 | `true` |
| `geometryObservationSourceWorldIdentity` | 否 | `string` |
| `geometryLane` | 否 | `RenderFrameInput['geometryLane']` |
| `onSourceSceneIndexDemand` | 否 | `() => void` |
| `onFeatureSourceSubmitted` | 否 | `( identity: string, feedback: unknown, submission?: RenderFeatureSubmission, ) => void` |
| `onFeatureSourceCompleted` | 否 | `( completion: RenderFeatureCompletion, observations: Promise< RenderResult< readonly FrameDomainObs…` |

### publishProbeIblOutput

- **类型**: `function`
- **签名**: `(update: ProbeIblUpdate, result: { readonly stage: ReflectionProbeIblStage; readonly ok: boolean; }) => ProbeIblOutput`

### publishSurfaceDynamicInput

- **类型**: `function`
- **签名**: `(world: World, frame: SurfaceDynamicInputFrame | undefined) => void`
- **说明**: Publish a native page for the source's next frame; undefined withdraws it.

### querySubmittedTerrainHeight

- **类型**: `function`
- **签名**: `(receipt: FrameReceipt, request: SubmittedTerrainHeightRequest) => Promise<Result<number | undefined, TerrainError>>`
- **说明**: Canonical height using the submitted bytes, topology, LOD and pose; GPU arithmetic may differ.

### readEditorAssistance

- **类型**: `function`
- **签名**: `(world: World) => EditorAssistanceState | undefined`
- **说明**: Reading a disabled ordinary game never installs a resource or starts a system.

### ReadonlyDynamicInputPage

- **类型**: `class`
- **签名**: `class ReadonlyDynamicInputPage { create(), capture(), fromSnapshot(), applySnapshot(), writeRecord(), reserveRange(), captureRange(), beginUpload() }`
- **说明**: Generic Render-owned CPU side of a read-only dynamic input page.

### RecordedPipelineReference

- **类型**: `interface`
- **签名**: `interface RecordedPipelineReference { captureGeneration; handleId }`
- **说明**: Recorder-owned identity of an actual pipeline used during one capture.

| 成员 | 必填 | 类型 |
|---|---|---|
| `captureGeneration` | 是 | `number` |
| `handleId` | 是 | `string` |

### RectAreaLight

- **类型**: `component`
- **签名**: `Component<"RectAreaLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly intensity: "f32"; readonly width: "f32"; readonly height: "f32"; readonly range: "f32"; readon…`
- **说明**: Single-sided rectangular area light.

### REFLECTION_PROBE_IBL_STAGES

- **类型**: `const`
- **签名**: `readonly ["raw", "filtered", "publish"]`

### REFLECTION_PROBE_UPDATE_CONTINUOUS

- **类型**: `const`
- **签名**: `2`

### REFLECTION_PROBE_UPDATE_ON_CHANGE

- **类型**: `const`
- **签名**: `1`

### REFLECTION_PROBE_UPDATE_ONCE

- **类型**: `const`
- **签名**: `0`

### ReflectionFallbackFailureInput

- **类型**: `interface`
- **签名**: `interface ReflectionFallbackFailureInput { stage; code; expected; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `ReflectionFallbackFailureStage` |
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `detail` | 否 | `Readonly<Record<string, unknown>>` |

### ReflectionFallbackFailureStage

- **类型**: `type`
- **签名**: `type ReflectionFallbackFailureStage = | 'prepare' | 'filter' | 'build' | 'encode' | 'finish' | 'submit' | 'completion'`

### ReflectionFallbackInspection

- **类型**: `interface`
- **签名**: `interface ReflectionFallbackInspection { receipt; failureStage?; failureCode?; expected?; detail?; recoveryAction }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `receipt` | 是 | `ReflectionFallbackReceipt` |
| `failureStage` | 否 | `ReflectionFallbackFailureStage` |
| `failureCode` | 否 | `string` |
| `expected` | 否 | `string` |
| `detail` | 否 | `Readonly<Record<string, unknown>>` |
| `recoveryAction` | 是 | `ReflectionFallbackRecoveryAction` |

### ReflectionFallbackReadbackReceipt

- **类型**: `interface`
- **签名**: `interface ReflectionFallbackReadbackReceipt { rendererId; producerId; textureIdentity; format; size; linearHdr; readbackHash; readbackStatus }`
- **说明**: Completed fallback attachment proof, available only when the renderer opts into captureReflectionFallbackReadback.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rendererId` | 是 | `string` |
| `producerId` | 是 | `string` |
| `textureIdentity` | 是 | `number` |
| `format` | 是 | `string` |
| `size` | 是 | `Extent2D` |
| `linearHdr` | 是 | `readonly [number, number, number, number]` |
| `readbackHash` | 是 | `string` |
| `readbackStatus` | 是 | `'complete'` |

### ReflectionFallbackReceipt

- **类型**: `interface`
- **签名**: `interface ReflectionFallbackReceipt { rendererId?; producerId?; renderableKey?; sourceKey?; frameId?; source; sourceGeneration; projectionGeneration, … (+7) }`
- **说明**: Detached committed fallback facts; never exposes a live GPU handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rendererId` | 否 | `string` |
| `producerId` | 否 | `string` |
| `renderableKey` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `frameId` | 否 | `number` |
| `source` | 是 | `ReflectionFallbackSource` |
| `sourceGeneration` | 是 | `number` |
| `projectionGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `state` | 是 | `ReflectionFallbackState` |
| `candidateVisible` | 是 | `false` |
| `coverage` | 是 | `number` |
| `extent` | 否 | `readonly [number, number, number]` |
| `brdfSignature` | 是 | `string` |
| `identity` | 否 | `SsrAdmissionIdentity` |

### ReflectionFallbackRecoveryAction

- **类型**: `type`
- **签名**: `type ReflectionFallbackRecoveryAction = | 'use-LKG' | 'use-Skylight' | 'use-neutral' | 'recapture' | 'rebuild' | 'retry'`

### ReflectionProbe

- **类型**: `component`
- **签名**: `Component<"ReflectionProbe", { readonly halfExtents: "array<f32, 3>"; readonly priority: "f32"; readonly boxProjection: "bool"; readonly intensity: "f32"; readonly resolution: "u32"; readonly updateI…`

### ReflectionProbeAdmission

- **类型**: `type`
- **签名**: `type ReflectionProbeAdmission = | { readonly ok: true; readonly acceptedBytes: number } | { readonly ok: false; readonly error: ReflectionProbeBudgetFailure }`

### ReflectionProbeAdmissionLimits

- **类型**: `interface`
- **签名**: `interface ReflectionProbeAdmissionLimits { maxProbes?; maxResolution?; maxBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxProbes` | 否 | `number` |
| `maxResolution` | 否 | `number` |
| `maxBytes` | 否 | `number` |

### ReflectionProbeBudgetExceededDetail

- **类型**: `interface`
- **签名**: `interface ReflectionProbeBudgetExceededDetail { actual; budget }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `actual` | 是 | `number` |
| `budget` | 是 | `number` |

### ReflectionProbeData

- **类型**: `type`
- **签名**: `type ReflectionProbeData = ShapeOf<SchemaOf<typeof ReflectionProbe>>`

### ReflectionProbeFact

- **类型**: `interface`
- **签名**: `interface ReflectionProbeFact { entityKey; center; revision; updateIntent?; invalidationVersion? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityKey` | 是 | `number` |
| `center` | 是 | `readonly [number, number, number]` |
| `revision` | 是 | `number` |
| `updateIntent` | 否 | `ReflectionProbeUpdateIntent` |
| `invalidationVersion` | 否 | `number` |

### ReflectionProbeIblStage

- **类型**: `type`
- **签名**: `type ReflectionProbeIblStage = (typeof REFLECTION_PROBE_IBL_STAGES)[number]`

### ReflectionProbeInput

- **类型**: `interface`
- **签名**: `interface ReflectionProbeInput { halfExtents; priority; intensity; resolution; boxProjection? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `halfExtents` | 是 | `readonly [number, number, number]` |
| `priority` | 是 | `number` |
| `intensity` | 是 | `number` |
| `resolution` | 是 | `number` |
| `boxProjection` | 否 | `boolean` |

### ReflectionProbeInspection

- **类型**: `interface`
- **签名**: `interface ReflectionProbeInspection { pmremArrays?; rawCaptureBytes?; lastResourceAdmission?; workBudgetPerFrame?; updates?; selection; factCount; acceptedCount, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pmremArrays` | 否 | `PmremArrayPoolInspection` |
| `rawCaptureBytes` | 否 | `number` |
| `lastResourceAdmission` | 否 | `'ready' \| 'waiting-for-retirement'` |
| `workBudgetPerFrame` | 否 | `number` |
| `updates` | 否 | `readonly { readonly entityKey: number; readonly intent: 'once' \| 'on-change' \| 'continuous'; readon…` |
| `selection` | 是 | `ReflectionProbeSelectionInspection` |
| `factCount` | 是 | `number` |
| `acceptedCount` | 是 | `number` |
| `activeCount` | 是 | `number` |
| `rawFacesCaptured` | 是 | `number` |
| `filteredStepsCompleted` | 是 | `number` |
| `filteredMipLevels` | 是 | `readonly number[]` |
| `scheduledRawFaces` | 是 | `number` |
| `scheduledFilteredSteps` | 是 | `number` |
| `pipelineReady` | 是 | `boolean` |
| `pipelineWarmupAttempts` | 是 | `number` |
| `pipelineWarmupFailure` | 否 | `string` |
| `reflectionFallback` | 是 | `ReflectionFallbackReceipt` |
| `reflectionFallbackInspection` | 是 | `ReflectionFallbackInspection` |
| `reflectionFallbacks` | 否 | `readonly ReflectionFallbackReceipt[]` |
| `reflectionFallbackReadback` | 否 | `ReflectionFallbackReadbackReceipt` |

### ReflectionProbeProjection

- **类型**: `class`
- **签名**: `class ReflectionProbeProjection { update(), snapshot(), selection() }`
- **说明**: Per-row probe selection kept current from retained row change evidence: a row edit re-selects that row, a probe edit re-selects every row once, and a steady frame visits nothing.

### ReflectionProbeProjectionSnapshot

- **类型**: `interface`
- **签名**: `interface ReflectionProbeProjectionSnapshot { revision; facts; selected; scannedPrimitives }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `revision` | 是 | `number` |
| `facts` | 是 | `readonly ReflectionProbeFact[]` |
| `selected` | 是 | `ReadonlyMap<string, ReflectionProbeSelectionResult>` |
| `scannedPrimitives` | 是 | `number` |

### ReflectionProbeSelection

- **类型**: `interface`
- **签名**: `interface ReflectionProbeSelection { kind; entityKey; normalizedDistance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'probe'` |
| `entityKey` | 是 | `number` |
| `normalizedDistance` | 是 | `number` |

### ReflectionProbeSelectionInspection

- **类型**: `type`
- **签名**: `type ReflectionProbeSelectionInspection = | { readonly kind: 'probe'; readonly entityKey: number } | { readonly kind: 'skylight' }`

### ReflectionProbeSelectionResult

- **类型**: `type`
- **签名**: `type ReflectionProbeSelectionResult = ReflectionProbeSelection | SkylightSelection`

### ReflectionProbeTable

- **类型**: `interface`
- **签名**: `interface ReflectionProbeTable { rows; cpuIndexByPrimitive; gpuIndexByPrimitive }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rows` | 是 | `readonly ReflectionProbeTableRow[]` |
| `cpuIndexByPrimitive` | 是 | `(primitiveKey: string) => number \| undefined` |
| `gpuIndexByPrimitive` | 是 | `(primitiveKey: string) => number \| undefined` |

### ReflectionProbeTableRow

- **类型**: `interface`
- **签名**: `interface ReflectionProbeTableRow { primitiveKey?; index; entityKey; center; halfExtents; intensity; boxProjection?; pmremArray?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `primitiveKey` | 否 | `string` |
| `index` | 是 | `number` |
| `entityKey` | 是 | `number` |
| `center` | 是 | `readonly [number, number, number]` |
| `halfExtents` | 是 | `readonly [number, number, number]` |
| `intensity` | 是 | `number` |
| `boxProjection` | 否 | `boolean` |
| `pmremArray` | 否 | `{ readonly key: string; readonly view: TextureView; readonly layer: number; readonly capacity: numb…` |
| `generation` | 是 | `number` |
| `filteredView` | 否 | `TextureView` |
| `sampler` | 否 | `Sampler` |
| `uniformBuffer` | 否 | `Buffer` |

### ReflectionProbeUpdateIntent

- **类型**: `type`
- **签名**: `type ReflectionProbeUpdateIntent = 'once' | 'on-change' | 'continuous'`

### reflectionProbeUpdateIntentFromF32

- **类型**: `function`
- **签名**: `(value: number) => ReflectionProbeUpdateIntent`

### RENDER_PHASE_CATALOG

- **类型**: `const`
- **签名**: `readonly ["extract", "extract/resource-frame", "extract/follow-adoption", "extract/derive-view", "extract/derive-view/cull", "extract-schedule", "stage-inputs", "post-prepare", "prepare", "queue", "q…`

### renderAblation

- **类型**: `function`
- **签名**: `() => RenderAblation | undefined`
- **说明**: The active ablation, or undefined (the default) when nothing is ablated.

### RenderAblation

- **类型**: `interface`
- **签名**: `interface RenderAblation { shadowRaster?; shadowSampling?; punctualLights?; bloom?; fxaa?; renderScale? }`
- **说明**: Diagnostic GPU-cost ablation: removes one kind of render work so a paired A/B run attributes frame time to it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `shadowRaster` | 否 | `boolean` |
| `shadowSampling` | 否 | `boolean` |
| `punctualLights` | 否 | `number` |
| `bloom` | 否 | `boolean` |
| `fxaa` | 否 | `boolean` |
| `renderScale` | 否 | `number` |

### RenderAblationDevtools

- **类型**: `interface`
- **签名**: `interface RenderAblationDevtools { get; set }`
- **说明**: Devtools accessor installed by `installRenderAblationDevtools`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `get` | 是 | `() => RenderAblation \| undefined` |
| `set` | 是 | `(ablation: RenderAblation \| string \| undefined) => Result<RenderAblation \| undefined, RenderAblationInvalidErr…` |

### RenderAblationInvalidDetail

- **类型**: `interface`
- **签名**: `interface RenderAblationInvalidDetail { entry; expected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entry` | 是 | `string` |
| `expected` | 是 | `string` |

### RenderAblationInvalidError

- **类型**: `class`
- **签名**: `class RenderAblationInvalidError`

### renderComponentsPlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: Install the built-in render ECS vocabulary in one World.

### Renderer

- **类型**: `interface`
- **签名**: `interface Renderer { captureRenderTargetEnvironment; prepareRenderTargetEnvironment; prepareTextureResidency; prepareDynamicGeometryPipelines; setSurfaceDynamicInput; attach; prepareDynamicGeometry; prepareDynamicGeometryCandidates, … (+37) }`

### RendererEvent

- **类型**: `type`
- **签名**: `type RendererEvent = | { readonly kind: 'state-changed'; readonly previous: RendererState; readonly current: RendererState; } | { readonly kind: 'error'; readonly error: RenderError } | { readonly ki…`
- **说明**: Ordered events projected from renderer state and expected-operation failures.

### RendererOperationError

- **类型**: `class`
- **签名**: `class RendererOperationError`
- **说明**: Public renderer-operation failure with a code-narrowed structured detail.

### RendererOptions

- **类型**: `interface`
- **签名**: `interface RendererOptions { androidBackendPolicy?; maxRenderShortSide?; shadowWorkload?; ui?; pipelineLibrary?; backgroundPipelineLibrary?; backgroundPipelineLibraryConcurrency?; viewportHitWarmup?, … (+24) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `androidBackendPolicy` | 否 | `AndroidBackendPolicy` |
| `maxRenderShortSide` | 否 | `number` |
| `shadowWorkload` | 否 | `boolean` |
| `ui` | 否 | `UiPaintSource` |
| `pipelineLibrary` | 否 | `PipelineLibraryManifest` |
| `backgroundPipelineLibrary` | 否 | `PipelineLibraryManifest` |
| `backgroundPipelineLibraryConcurrency` | 否 | `number` |
| `viewportHitWarmup` | 否 | `boolean` |
| `viewportOutput` | 否 | `\| ViewportOutputExtension \| undefined` |
| `dynamicGeometryMeshBudgetBytes` | 否 | `number` |
| `staticShadowBudgetBytes` | 否 | `number` |
| `retainIndirectBundles` | 否 | `boolean` |
| `assetBudgetBytes` | 否 | `number` |
| `tasks` | 否 | `TaskExecutor \| undefined` |
| `featureTextureReadbackBudgetBytes` | 否 | `number` |
| `textureMipSkip` | 否 | `number` |
| `pipeline` | 否 | `RenderPipeline` |
| `publicationSource` | 否 | `RenderPublicationIdentity` |
| `features` | 否 | `readonly RenderFeature<unknown>[] \| undefined` |
| `standardProfile` | 否 | `RenderProfile \| undefined` |
| `outputColorSpace` | 否 | `OutputColorSpace \| undefined` |
| `surfaceAlphaMode` | 否 | `SurfaceAlphaMode \| undefined` |
| `renderBackend` | 否 | `'auto' \| 'webgpu' \| 'webgl2' \| undefined` |
| `renderKernel` | 否 | `'auto' \| 'wasm' \| undefined` |
| `profiler` | 否 | `Profiler \| undefined` |
| `captureGpuTimings` | 否 | `boolean \| undefined` |
| `captureReflectionFallbackReadback` | 否 | `boolean \| undefined` |
| `resolveRecoveryCanvas` | 否 | `(signal: AbortSignal) => Promise<RhiCanvasTarget>` |
| `rhiInstrumentation` | 否 | `RhiBackendInstrumentation \| undefined` |
| `gpuPassTiming` | 否 | `GpuPassTimingOptions \| undefined` |
| `ssrIdentity` | 否 | `SsrAdmissionIdentity \| undefined` |
| `rhi` | 否 | `RhiInstance \| undefined` |

### RenderError

- **类型**: `type`
- **签名**: `type RenderError = | SceneSdfUnavailableError | CameraViewInvalidError | StereoCameraInvalidError | ProjectedDecalInvalidError | PlanarReflectionInvalidError | RenderPublicationError | LifecycleConst…`

### RenderErrorCode

- **类型**: `type`
- **签名**: `type RenderErrorCode = RenderError['code']`

### RendererState

- **类型**: `type`
- **签名**: `type RendererState = 'alive' | 'device-lost' | 'recovering' | 'faulted' | 'disposed'`
- **说明**: The single public renderer lifecycle authority.

### RenderExtent

- **类型**: `interface`
- **签名**: `interface RenderExtent { outputWidth; outputHeight; internalWidth; internalHeight; scale; generation }`
- **说明**: Immutable dimensions shared by every Standard graph consumer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputWidth` | 是 | `number` |
| `outputHeight` | 是 | `number` |
| `internalWidth` | 是 | `number` |
| `internalHeight` | 是 | `number` |
| `scale` | 是 | `number` |
| `generation` | 是 | `number` |

### RenderFeature

- **类型**: `interface`
- **签名**: `interface RenderFeature { identity; inactiveSourceData?; dependencies?; capture?; profileWorkNames?; profileGraphPasses?; placement?; viewGraph?, … (+16) }`
- **说明**: Producer-owned extension seam for one render frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `inactiveSourceData` | 否 | `FrameData` |
| `dependencies` | 否 | `readonly string[]` |
| `capture` | 否 | `RenderFeatureCapturePolicy` |
| `profileWorkNames` | 否 | `readonly string[]` |
| `profileGraphPasses` | 否 | `( viewScopes: readonly string[], ) => readonly RenderFeatureProfileGraphPass[]` |
| `placement` | 否 | `RenderFeaturePlacement` |
| `viewGraph` | 否 | `'transient'` |
| `requiredCapabilities` | 否 | `readonly RenderFeatureCapabilityKey[]` |
| `shaderModuleMode` | 否 | `RenderFeatureShaderModuleMode` |
| `requiredMaterialShaders` | 否 | `readonly string[]` |
| `requiredFullscreenPostProcesses` | 否 | `readonly { readonly identity: string; readonly source: string; }[]` |
| `extract` | 是 | `(context: RenderFeatureExtractContext) => Result<FrameData, RenderError>` |
| `source` | 否 | `RenderFeature<unknown>` |
| `assetDependencies` | 否 | `(data: FrameData) => readonly (string \| number)[]` |
| `requiresPreparation` | 否 | `(data: FrameData) => boolean` |
| `plan` | 是 | `(data: FrameData, context: RenderFeaturePlanContext) => Result<RenderFeaturePlan, RenderError>` |
| `onFrameSubmitted` | 否 | `(data: FrameData, submission?: RenderFeatureSubmission) => void` |
| `onBufferReadback` | 否 | `(data: FrameData, result: { readonly tag: unknown; readonly bytes?: Uint8Array; …) => void` |
| `onFrameReceipt` | 否 | `(receipt: FrameReceipt, observations: Promise<RenderResult<readonly FrameDomainO…) => void` |
| `onSourceFrameSubmitted` | 否 | `(data: FrameData, feedback: unknown, submission?: RenderFeatureSubmission) => void` |
| `onSourceFrameCompleted` | 否 | `(data: FrameData, completion: RenderFeatureCompletion, feedback: unknown, submis…) => void` |
| `onSourceFrameDiscarded` | 否 | `(data: FrameData) => void` |
| `onFrameAborted` | 否 | `(data: FrameData) => void` |

### RenderFeatureCapabilityKey

- **类型**: `type`
- **签名**: `type RenderFeatureCapabilityKey = BooleanCapabilityKey`

### RenderFeatureCapturePolicy

- **类型**: `type`
- **签名**: `type RenderFeatureCapturePolicy = | 'display-only' | 'all' | { readonly faces: readonly CaptureFaceKind[] }`

### RenderFeatureCompletion

- **类型**: `type`
- **签名**: `type RenderFeatureCompletion = Pick< FrameReceipt, 'frameId' | 'deviceGeneration' | 'graphGeneration' >`
- **说明**: Actual Renderer receipt facts delivered after the published frame completes.

### RenderFeatureDiagnostics

- **类型**: `interface`
- **签名**: `interface RenderFeatureDiagnostics { identity; order; status; latestError; inspection? }`
- **说明**: Read-only, machine-readable lifecycle state for one registered feature.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `order` | 是 | `number` |
| `status` | 是 | `RenderFeatureStatus` |
| `latestError` | 是 | `RenderFeatureErrorDescriptor \| undefined` |
| `inspection` | 否 | `unknown` |

### RenderFeatureEnvironment

- **类型**: `component`
- **签名**: `Component<"RenderFeatureEnvironment", { readonly feature: "string"; readonly sky: "string"; readonly skySh: "string"; readonly prefilter: "string"; }>`
- **说明**: Native GPU environment source attached to the same Skylight/Skybox entity.

### RenderFeatureEnvironmentSource

- **类型**: `interface`
- **签名**: `interface RenderFeatureEnvironmentSource { feature; sky; skySh; prefilter }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `string` |
| `sky` | 是 | `string` |
| `skySh` | 是 | `string` |
| `prefilter` | 是 | `string` |

### RenderFeatureErrorDescriptor

- **类型**: `type`
- **签名**: `type RenderFeatureErrorDescriptor = { [Code in RenderFeatureErrorCode]: { readonly code: Code; readonly expected: string; readonly hint: string; readonly detail: RenderFeatureErrorDetailByCode[Code];…`

### RenderFeatureExtractContext

- **类型**: `interface`
- **签名**: `interface RenderFeatureExtractContext { world; frameNumber; receiverSession?; views; caps?; materialContext?; visibilitySnapshot?; reportHiddenEntity?, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `World` |
| `frameNumber` | 是 | `number` |
| `receiverSession` | 否 | `string` |
| `views` | 是 | `readonly RenderFeatureExtractView[]` |
| `caps` | 否 | `Readonly<RhiCaps>` |
| `materialContext` | 否 | `RenderFeaturePlanContext['materialContext']` |
| `visibilitySnapshot` | 否 | `VisibilitySnapshot \| undefined` |
| `reportHiddenEntity` | 否 | `(report: RenderFeatureHiddenEntityReport) => void` |
| `reportError` | 否 | `(error: RenderError) => void` |
| `beginProfileWork` | 否 | `( work: string, ) => ScheduleWorkScope \| undefined` |
| `referenceMaterialProgram` | 否 | `(specializationKey: string) => void` |
| `referenceAssetVersion` | 否 | `(version: { readonly handle: number; readonly revision: number; readonly value: Asset; }) => void` |
| `referenceAsset` | 否 | `(identity: string \| number, captured: Asset) => number \| undefined` |

### RenderFeatureExtractView

- **类型**: `interface`
- **签名**: `interface RenderFeatureExtractView { identity; render; graphResources?; frameSize?; frame?; selectedCamera?; selectedView? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `render` | 是 | `boolean` |
| `graphResources` | 否 | `RenderFeatureGraphResourceState` |
| `frameSize` | 否 | `{ readonly width: number; readonly height: number }` |
| `frame` | 否 | `RenderFeatureFrameContext` |
| `selectedCamera` | 否 | `CameraSnapshot` |
| `selectedView` | 否 | `{ readonly cullMask?: number; readonly position: Float32Array; readonly right: Float32Array; readon…` |

### RenderFeatureFrameContext

- **类型**: `interface`
- **签名**: `interface RenderFeatureFrameContext { cloudLayer?; cloudSun?; view?; aerialPerspectiveIdentity?; waterFoamMaterials? }`
- **说明**: Normal frame projection consumed by feature owners at extract time.

| 成员 | 必填 | 类型 |
|---|---|---|
| `cloudLayer` | 否 | `ExtractedCloudLayer` |
| `cloudSun` | 否 | `Pick< DirectionalLightSnapshot, 'direction' \| 'intensity' > & Partial<Pick<DirectionalLightSnapshot…` |
| `view` | 否 | `RenderFeatureViewContext` |
| `aerialPerspectiveIdentity` | 否 | `string` |
| `waterFoamMaterials` | 否 | `readonly WaterFluidFoamMaterial[]` |

### RenderFeatureGpuProgramDescriptor

- **类型**: `interface`
- **签名**: `interface RenderFeatureGpuProgramDescriptor { wgsl; entryPoints; bindings?; entryPointReads? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string \| ShaderSource` |
| `entryPoints` | 是 | `readonly string[]` |
| `bindings` | 否 | `readonly BindGroupLayoutDescriptor[]` |
| `entryPointReads` | 否 | `readonly ShaderEntryPointReads[]` |

### RenderFeatureGraphInspection

- **类型**: `interface`
- **签名**: `interface RenderFeatureGraphInspection { sharedFrame?; candidatePipelines?; planRevision; signatureValidationCalls; signatureValidationBytes; signatureValidationChars; signatureValidationCpuMs; signatureValidationCacheHits, … (+22) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sharedFrame` | 否 | `SharedFeatureGraphInspection` |
| `candidatePipelines` | 否 | `CandidatePipelinePreparationInspection` |
| `planRevision` | 是 | `number` |
| `signatureValidationCalls` | 是 | `number` |
| `signatureValidationBytes` | 是 | `number` |
| `signatureValidationChars` | 是 | `number` |
| `signatureValidationCpuMs` | 是 | `number` |
| `signatureValidationCacheHits` | 是 | `number` |
| `signatureValidationCacheMisses` | 是 | `number` |
| `ensureCalls` | 是 | `number` |
| `reuseHits` | 是 | `number` |
| `rebuildAttempts` | 是 | `number` |
| `compileAttempts` | 是 | `number` |
| `compileSuccesses` | 是 | `number` |
| `compileFailures` | 是 | `number` |
| `validationFailures` | 是 | `number` |
| `buildFailures` | 是 | `number` |
| `compileCpuMs` | 是 | `number` |
| `buildCpuMs` | 是 | `number` |
| `compilePrimaryCauses` | 是 | `Readonly<Record<string, number>>` |
| `compileChangedDependencies` | 是 | `Readonly<Record<string, number>>` |
| `unsubmittedGraphReuses` | 否 | `number` |
| `recentCompileChanges` | 否 | `readonly { readonly frame: number; readonly changes: readonly { readonly dependency: string; readon…` |
| `candidatesWithPreparedBatches` | 是 | `number` |
| `preparedKeyChanges` | 是 | `number` |
| `accepted` | 是 | `number` |
| `rejected` | 是 | `number` |
| `abandoned` | 是 | `number` |
| `transientViewGraphs` | 否 | `TransientViewGraphInspection` |
| `last` | 是 | `{ readonly planSignature: string; readonly topologyKey: string \| undefined; readonly preparedResour…` |

### RenderFeatureGraphResourceState

- **类型**: `interface`
- **签名**: `interface RenderFeatureGraphResourceState { owner; retained }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `object` |
| `retained` | 是 | `boolean` |

### RenderFeatureHiddenEntityReport

- **类型**: `interface`
- **签名**: `interface RenderFeatureHiddenEntityReport { entity }`
- **说明**: A producer's structured report for one hidden render candidate.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |

### RenderFeatureHostInspection

- **类型**: `interface`
- **签名**: `interface RenderFeatureHostInspection { featureReadOnlyDepthBatchDiagnostic?; signatures; prepared }`
- **说明**: Detached evidence for the declarative feature host and typed graph.

| 成员 | 必填 | 类型 |
|---|---|---|
| `featureReadOnlyDepthBatchDiagnostic` | 否 | `{ readonly frameNumber: number; readonly generation: number; readonly stage: 'prepared'; readonly s…` |
| `signatures` | 是 | `readonly { readonly featureIdentity: string; readonly calls: number; readonly typedArrayBytes: numb…` |
| `prepared` | 是 | `{ readonly retained: number; readonly submitted: number; readonly released: number; readonly releas…` |

### RenderFeatureLogicalTarget

- **类型**: `interface`
- **签名**: `interface RenderFeatureLogicalTarget { name; kind; format; sampleCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `kind` | 是 | `'color' \| 'depth' \| 'swapchain'` |
| `format` | 是 | `TextureFormat` |
| `sampleCount` | 是 | `1 \| 4` |

### RenderFeatureMaterialShaderBindingContract

- **类型**: `type`
- **签名**: `type RenderFeatureMaterialShaderBindingContract = MaterialProgramBindingContract`
- **说明**: Renderer-owned binding layout contract for a material shader.

### RenderFeatureMaterialShaderContract

- **类型**: `interface`
- **签名**: `interface RenderFeatureMaterialShaderContract { forwardFog?; bindings; sceneDepth?; systemInputs?; entryPoints? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardFog` | 否 | `'height-vertex/1'` |
| `bindings` | 是 | `RenderFeatureMaterialShaderBindingContract` |
| `sceneDepth` | 否 | `MaterialSceneDepth` |
| `systemInputs` | 否 | `MaterialProgramSystemInputs` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |

### RenderFeaturePassDeclaration

- **类型**: `type`
- **签名**: `type RenderFeaturePassDeclaration = ( | { readonly kind: 'deformation-texture'; readonly name: string; readonly bindings: string; readonly width: number; readonly height: number; readonly volume: boo…`

### RenderFeaturePlacement

- **类型**: `type`
- **签名**: `type RenderFeaturePlacement = | 'environment' | 'scene' | 'after-depth' | 'before-medium' | 'after-tonemap' | 'post'`
- **说明**: Graph placement for a producer-owned feature.

### RenderFeaturePlan

- **类型**: `type`
- **签名**: `type RenderFeaturePlan = | { readonly pendingSource: { readonly resource: string; readonly reason: string }; readonly work: readonly []; readonly native?: never; readonly sourceFeedback?: never; read…`
- **说明**: The producer declares one frame containing shared simulation and view projections.

### RenderFeaturePlanContext

- **类型**: `interface`
- **签名**: `interface RenderFeaturePlanContext { beginProfileWork?; createNativePlan?; resolveAsset?; resolveMaterialTemplate?; resolveResidentTextureView?; getFeatureShaderSource?; materialContext?; caps, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `beginProfileWork` | 否 | `( work: string, ) => ScheduleWorkScope \| undefined` |
| `createNativePlan` | 否 | `() => RenderFeatureNativePlanBuilder` |
| `resolveAsset` | 否 | `(handle: number, revision?: number) => Result<Asset, unknown>` |
| `resolveMaterialTemplate` | 否 | `RenderResourceScope['resolveMaterialTemplate']` |
| `resolveResidentTextureView` | 否 | `( sourceWorldIndex: number, guid: string, revision: number, ) => Result<Readonly<{ view: unknown; r…` |
| `getFeatureShaderSource` | 否 | `((identifier: string) => string \| undefined) \| undefined` |
| `materialContext` | 否 | `MaterialCookRasterContext` |
| `caps` | 是 | `Readonly<RhiCaps>` |
| `limits` | 否 | `Readonly<Partial<GPUSupportedLimits>>` |
| `frame` | 是 | `{ readonly frameNumber: number }` |
| `deviceGeneration` | 否 | `number` |
| `generation` | 是 | `number` |
| `views` | 是 | `readonly RenderFeaturePlanView[]` |
| `materialShaderBindingContract` | 否 | `( materialShaderId: string, ) => RenderFeatureMaterialShaderContract` |

### RenderFeaturePlanView

- **类型**: `interface`
- **签名**: `interface RenderFeaturePlanView { motionBlur?; identity; render; graphResources?; frame; selectedView?; targets; sceneData }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `motionBlur` | 否 | `MotionBlurFeatureInput` |
| `identity` | 是 | `string` |
| `render` | 是 | `boolean` |
| `graphResources` | 否 | `RenderFeatureGraphResourceState` |
| `frame` | 是 | `{ readonly frameNumber: number; readonly width?: number; readonly height?: number; readonly extent?…` |
| `selectedView` | 否 | `RenderFeatureExtractView['selectedView']` |
| `targets` | 是 | `readonly RenderFeatureLogicalTarget[]` |
| `sceneData` | 是 | `SceneDataCatalog` |

### RenderFeatureResourceDeclaration

- **类型**: `type`
- **签名**: `type RenderFeatureResourceDeclaration = | RenderFeatureFullscreenProgramDeclaration | { readonly kind: 'feature-texture-reference'; readonly name: string; readonly source: RenderFeatureTextureSource;…`

### RenderFeatureSamplerDescriptor

- **类型**: `type`
- **签名**: `type RenderFeatureSamplerDescriptor = Omit<SamplerDescriptor, 'label'>`

### RenderFeatureSceneSdfDescriptor

- **类型**: `interface`
- **签名**: `interface RenderFeatureSceneSdfDescriptor { origin; dimensions; spacing; maxDistance; maxInstances; maxFieldBytes }`
- **说明**: Fixed world-space sampling range, independent of cameras and GI settings.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `dimensions` | 是 | `readonly [number, number, number]` |
| `spacing` | 是 | `number` |
| `maxDistance` | 是 | `number` |
| `maxInstances` | 是 | `number` |
| `maxFieldBytes` | 是 | `number` |

### RenderFeatureShaderModuleMode

- **类型**: `type`
- **签名**: `type RenderFeatureShaderModuleMode = 'validated' | 'immediate'`
- **说明**: Shader preparation policy for feature-owned GPU programs.

### RenderFeatureStatus

- **类型**: `type`
- **签名**: `type RenderFeatureStatus = 'active' | 'failed' | 'disabled' | 'disposed'`
- **说明**: Closed lifecycle states exposed by the feature host.

### RenderFeatureSubmission

- **类型**: `interface`
- **签名**: `interface RenderFeatureSubmission { works }`
- **说明**: Renderer-owned projection that reached graph admission for one feature.

| 成员 | 必填 | 类型 |
|---|---|---|
| `works` | 是 | `readonly { readonly scope: RenderFeatureWorkScope; readonly passes: readonly { readonly name: strin…` |

### RenderFeatureTemporalStage

- **类型**: `interface`
- **签名**: `interface RenderFeatureTemporalStage { timeline; epoch; tick; phase }`
- **说明**: Public, cloneable ordering contract for native producer/consumer replay.

| 成员 | 必填 | 类型 |
|---|---|---|
| `timeline` | 是 | `string` |
| `epoch` | 是 | `number` |
| `tick` | 是 | `number` |
| `phase` | 是 | `'restore' \| 'producer' \| 'consumer'` |

### RenderFeatureTextureDescriptor

- **类型**: `interface`
- **签名**: `interface RenderFeatureTextureDescriptor { width; height; layers?; format; dimension?; usage; consumer? }`
- **说明**: Portable generation-owned compute texture.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `layers` | 否 | `number` |
| `format` | 是 | `TextureFormat` |
| `dimension` | 否 | `'2d' \| '2d-array'` |
| `usage` | 是 | `readonly (keyof typeof FEATURE_TEXTURE_USAGE)[]` |
| `consumer` | 否 | `'material'` |

### RenderFeatureTextureReference

- **类型**: `interface`
- **签名**: `interface RenderFeatureTextureReference { kind; featureIdentity; name; viewIdentity; format; sampleCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'feature-texture'` |
| `featureIdentity` | 是 | `string` |
| `name` | 是 | `string` |
| `viewIdentity` | 是 | `string` |
| `format` | 是 | `TextureFormat` |
| `sampleCount` | 是 | `1` |

### renderFeatureTextureSource

- **类型**: `function`
- **签名**: `(targetName: string) => RenderFeatureTextureSource`
- **说明**: A copyable named graph read.

### RenderFeatureTextureSource

- **类型**: `interface`
- **签名**: `interface RenderFeatureTextureSource { source; name }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'feature'` |
| `name` | 是 | `string` |

### RenderFeatureViewContext

- **类型**: `interface`
- **签名**: `interface RenderFeatureViewContext { identity; width; height; cameraRevision; deviceGeneration; cameraPosition; shadowAnchor?; cameraCut?, … (+2) }`
- **说明**: Renderer-owned view facts shared by feature extraction and temporal owners.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `cameraRevision` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `cameraPosition` | 是 | `readonly [number, number, number]` |
| `shadowAnchor` | 否 | `readonly [number, number, number]` |
| `cameraCut` | 否 | `boolean` |
| `recovery` | 否 | `boolean` |
| `sceneDepthVersion` | 否 | `number` |

### RenderFeatureWork

- **类型**: `interface`
- **签名**: `interface RenderFeatureWork { scope }`
- **说明**: Each scope owns its resource namespace; view work may read shared frame resources.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scope` | 是 | `RenderFeatureWorkScope` |

### RenderFeatureWorkPlan

- **类型**: `interface`
- **签名**: `interface RenderFeatureWorkPlan { submission?; placement?; waterView?; resources; passes }`
- **说明**: The sole executable feature declaration for one frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `submission` | 否 | `'atomic'` |
| `placement` | 否 | `RenderFeaturePlacement` |
| `waterView` | 否 | `WaterRenderView` |
| `resources` | 是 | `readonly RenderFeatureResourceDeclaration[]` |
| `passes` | 是 | `readonly RenderFeaturePassDeclaration[]` |

### RenderFeatureWorkScope

- **类型**: `type`
- **签名**: `type RenderFeatureWorkScope = 'frame' | { readonly view: string }`

### RenderFrameCacheInspection

- **类型**: `interface`
- **签名**: `interface RenderFrameCacheInspection { materialUniforms?; materialPipelineRequests?; visibilityProjection; temporalSnapshots; transparentSort; renderBundles }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `materialUniforms` | 否 | `MaterialUniformCacheInspection` |
| `materialPipelineRequests` | 否 | `FrameCacheCounters & { readonly keyCharacters: number }` |
| `visibilityProjection` | 是 | `FrameCacheCounters` |
| `temporalSnapshots` | 是 | `FrameCacheCounters` |
| `transparentSort` | 是 | `FrameCacheCounters` |
| `renderBundles` | 是 | `FrameCacheCounters & { readonly visitedDraws?: number; readonly preparedHits?: number; readonly geo…` |

### RenderFrameInput

- **类型**: `type`
- **签名**: `type RenderFrameInput = ( | { readonly source: RenderWorldLease; readonly camera?: FrameCamera; } | { readonly source: null; readonly camera?: never; } ) & FrameDrawCommonOptions & { readonly fixedSt…`
- **说明**: The sole public draw input; World objects never cross this boundary.

### RENDERING_REQUIREMENT_KEYS

- **类型**: `const`
- **签名**: `readonly ["renderPath", "pbr", "contactShadows", "ibl", "ambientOcclusion", "lightCount", "visibleSurface", "diffuseGi", "probePlacement", "gpuOcclusion", "forwardPrepass", "directOutput", "featureRe…`
- **说明**: Appearance and topology requirements; work budgets belong to quality groups.

### RenderingRequirements

- **类型**: `type`
- **签名**: `type RenderingRequirements = Partial< Pick<RenderProfile, Exclude<(typeof RENDERING_REQUIREMENT_KEYS)[number], 'ambientOcclusion'>> > & { readonly ambientOcclusion?: (SsaoParameterConfig & { readonly…`

### renderingRequirementsOf

- **类型**: `function`
- **签名**: `(value: RenderingRequirements) => RenderingRequirements`

### RenderInspection

- **类型**: `interface`
- **签名**: `interface RenderInspection { shaderTemplates?; rasterPassRequests?; debugOverlay?; viewportOutput?; pipelineLibrary?; backgroundPipelineLibraryState?; pipelineLibraryManifest?; pipelineLibraryCollecting?, … (+58) }`
- **说明**: Detached renderer facts for host diagnostics and capability selection.

### RenderInspectionOptions

- **类型**: `interface`
- **签名**: `interface RenderInspectionOptions { pipelineLibrary?; pipelineLibraryCollection?; pipelineLibraryLimits?; pipelineLibraryRequestedOnly?; runtimeRequests?; fields? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pipelineLibrary` | 否 | `boolean` |
| `pipelineLibraryCollection` | 否 | `boolean` |
| `pipelineLibraryLimits` | 否 | `PipelineLibraryLimits` |
| `pipelineLibraryRequestedOnly` | 否 | `boolean` |
| `runtimeRequests` | 否 | `boolean` |
| `fields` | 否 | `readonly K[]` |

### RenderIntentInvalidDetail

- **类型**: `interface`
- **签名**: `interface RenderIntentInvalidDetail { component; field; value; allowed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `component` | 是 | `'CubeCamera' \| 'ReflectionProbe'` |
| `field` | 是 | `'updateIntent'` |
| `value` | 是 | `number` |
| `allowed` | 是 | `readonly [0, 1, 2]` |

### renderPipelineContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<RenderPipelineAsset, "render-pipeline">`

### RenderPreparationSchedule

- **类型**: `interface`
- **签名**: `interface RenderPreparationSchedule { checkpoint; signal?; isCurrent? }`
- **说明**: One host-chosen task turn at the shared, prepared Feature barrier.

| 成员 | 必填 | 类型 |
|---|---|---|
| `checkpoint` | 是 | `() => Promise<void>` |
| `signal` | 否 | `AbortSignal` |
| `isCurrent` | 否 | `() => boolean` |

### RenderProfile

- **类型**: `type`
- **签名**: `type RenderProfile = Omit<StandardProfile, 'renderPath'> & { readonly renderPath: StandardProfile['renderPath'] | 'auto'; }`
- **说明**: Immutable Standard quality and budget policy.

### renderProfileForQuality

- **类型**: `function`
- **签名**: `(authored: RenderProfile | undefined, groups: RenderQualityGroups, limits?: RenderQualityLimits) => RenderProfile`
- **说明**: The native profile is derived from current author inputs, never the preceding tier.

### renderProfileForRequirements

- **类型**: `function`
- **签名**: `(requirements: RenderingRequirements) => RenderProfile`

### RenderPublication

- **类型**: `interface`
- **签名**: `interface RenderPublication { materials; retiredMaterials; revision; base; baseline; time; sampleTimeSeconds; temporalReset, … (+22) }`
- **说明**: One publication as its source prepared it and its receiver decoded it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `materials` | 是 | `readonly { readonly id: number; readonly value: MaterialSnapshot; }[]` |
| `retiredMaterials` | 是 | `readonly number[]` |
| `revision` | 是 | `number` |
| `base` | 是 | `number` |
| `baseline` | 是 | `boolean` |
| `time` | 是 | `TimeResource` |
| `sampleTimeSeconds` | 是 | `number` |
| `temporalReset` | 是 | `boolean` |
| `transparentSort` | 是 | `TransparentSortConfig` |
| `metadata` | 是 | `RenderPublicationMetadata` |
| `templates` | 是 | `readonly RenderPublicationTemplate[]` |
| `canvasFrames` | 否 | `readonly PublishedCanvasFrame[]` |
| `videoFrames` | 是 | `readonly { readonly entity: number; readonly clip: number; readonly frame: VideoFrame; }[]` |
| `targets` | 是 | `readonly PublishedRenderTarget[]` |
| `targetSources` | 是 | `readonly PublishedRenderTargetSource[]` |
| `features` | 是 | `readonly { readonly identity: string; readonly data: unknown; readonly failure?: RenderFeatureSourc…` |
| `surfaceDynamicInputs` | 否 | `readonly PublishedSurfaceDynamicInput[]` |
| `drawParameters` | 否 | `PublishedDrawParameters \| undefined` |
| `programs` | 是 | `readonly ( \| { readonly key: string; readonly shader: MaterialShaderEntry; readonly artifact?: Mate…` |
| `upserts` | 是 | `Uint32Array` |
| `removed` | 是 | `Uint32Array` |
| `retiredJoints` | 是 | `Uint32Array` |
| `transformEntities` | 是 | `Uint32Array` |
| `transforms` | 是 | `Float32Array` |
| `assets` | 是 | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `preparedAssets` | 否 | `readonly { readonly handle: number; readonly revision: number; readonly guid?: string; readonly sou…` |
| `assetVersions` | 否 | `readonly ({ readonly handle: number; readonly revision: number; } & ( \| { readonly value: Asset; re…` |
| `retiredAssetVersions` | 否 | `readonly { readonly handle: number; readonly revision: number }[]` |
| `assetPatches` | 是 | `readonly PublishedAssetPatch[]` |
| `retiredAssets` | 是 | `readonly number[]` |

### renderPublicationAssetTransfers

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => ArrayBuffer[]`
- **说明**: Mesh copies stay with the receiver; only the record is recycled.

### renderPublicationBytes

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => { readonly columns: number; readonly assets: number; }`
- **说明**: Bytes one publication carries across the Worker boundary: the logical record and draw parameter columns, plus transferred asset buffers.

### RenderPublicationCandidate

- **类型**: `interface`
- **签名**: `interface RenderPublicationCandidate { packet; message; observation?; accept; discard }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packet` | 是 | `RenderPublication` |
| `message` | 是 | `RenderPublicationMessage` |
| `observation` | 否 | `SourcePreparationObservation` |
| `accept` | 是 | `() => void` |
| `discard` | 是 | `() => void` |

### RenderPublicationError

- **类型**: `class`
- **签名**: `class RenderPublicationError`

### RenderPublicationIdentity

- **类型**: `interface`
- **签名**: `interface RenderPublicationIdentity { source; epoch }`
- **说明**: Chosen by App before creating the receiver; never inferred from the first packet.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `epoch` | 是 | `number` |

### RenderPublicationMessage

- **类型**: `interface`
- **签名**: `interface RenderPublicationMessage { revision; record; side? }`
- **说明**: What crosses the Worker boundary and what a Renderer draws.

| 成员 | 必填 | 类型 |
|---|---|---|
| `revision` | 是 | `number` |
| `record` | 是 | `ArrayBuffer` |
| `side` | 否 | `RenderPublicationSide` |

### renderPublicationSendTransfers

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => ArrayBuffer[]`
- **说明**: Owned buffers for the source-to-render handoff.

### RenderPublicationSide

- **类型**: `type`
- **签名**: `type RenderPublicationSide = { readonly [K in SideKey]?: RenderPublication[K]; } & { readonly drawParameters?: RenderPublication['drawParameters']; readonly metadata?: Partial<RenderPublicationMetada…`
- **说明**: Low-frequency rows, each present only when non-empty.

### RenderPublicationTargetOwner

- **类型**: `class`
- **签名**: `class RenderPublicationTargetOwner { snapshot(), dispose() }`

### renderPublicationTransfers

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => ArrayBuffer[]`
- **说明**: The record returns to its publisher with the frame completion.

### RenderQualityBudgets

- **类型**: `interface`
- **签名**: `interface RenderQualityBudgets { resolutionScale; shadowMapSize; shadowCascades; ambientOcclusion; ssr; cloudSampleScale; cloudShadowSamples }`
- **说明**: Concrete, immutable budgets consumed by extraction, graph and shader owners.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolutionScale` | 是 | `number` |
| `shadowMapSize` | 是 | `number` |
| `shadowCascades` | 是 | `number` |
| `ambientOcclusion` | 是 | `{ readonly quality: RenderQualityLevel; readonly resolutionScale: number; }` |
| `ssr` | 是 | `{ readonly quality?: RenderQualityLevel; readonly resolutionScale: 0.5 \| 1; readonly hizIterations:…` |
| `cloudSampleScale` | 是 | `number` |
| `cloudShadowSamples` | 是 | `number` |

### RenderQualityGroups

- **类型**: `interface`
- **签名**: `interface RenderQualityGroups { resolution; shadows; ambientOcclusion; reflections; globalIllumination; volumetrics; textures; shading }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `RenderQualityLevel` |
| `shadows` | 是 | `RenderQualityLevel` |
| `ambientOcclusion` | 是 | `RenderQualityLevel` |
| `reflections` | 是 | `RenderQualityLevel` |
| `globalIllumination` | 是 | `RenderQualityLevel` |
| `volumetrics` | 是 | `RenderQualityLevel` |
| `textures` | 是 | `RenderQualityLevel` |
| `shading` | 是 | `RenderQualityLevel` |

### RenderQualityLevel

- **类型**: `type`
- **签名**: `type RenderQualityLevel = 'low' | 'medium' | 'high'`

### RenderQualityLimits

- **类型**: `type`
- **签名**: `type RenderQualityLimits = Partial< Omit<RenderQualityBudgets, 'ambientOcclusion' | 'ssr'> > & { readonly ambientOcclusion?: Partial<RenderQualityBudgets['ambientOcclusion']>; readonly ssr?: Partial<…`
- **说明**: Explicit project/device ceilings, composed with tier budgets using the stricter value.

### RenderResult

- **类型**: `type`
- **签名**: `type RenderResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`

### RenderSceneBounds

- **类型**: `interface`
- **签名**: `interface RenderSceneBounds { min; max }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `readonly [number, number, number]` |
| `max` | 是 | `readonly [number, number, number]` |

### RenderTarget

- **类型**: `interface`
- **签名**: `interface RenderTarget { [RenderTargetBrand] }`
- **说明**: Opaque logical target lease owned by one Renderer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderTargetBrand]` | 是 | `'RenderTarget'` |

### RenderTargetAdmissionLimits

- **类型**: `interface`
- **签名**: `interface RenderTargetAdmissionLimits { maxTextureDimension2D; maxTextureDimension3D; maxTextureArrayLayers; maxBytesPerTarget; renderableFormats; sampleCounts; depthFormats }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxTextureDimension2D` | 是 | `number` |
| `maxTextureDimension3D` | 是 | `number` |
| `maxTextureArrayLayers` | 是 | `number` |
| `maxBytesPerTarget` | 是 | `number` |
| `renderableFormats` | 是 | `readonly RenderTargetFormat[]` |
| `sampleCounts` | 是 | `readonly RenderTargetSampleCount[]` |
| `depthFormats` | 是 | `readonly RenderTargetDepthFormat[]` |

### RenderTargetAuthoring

- **类型**: `type`
- **签名**: `type RenderTargetAuthoring = Pick< RenderTargetHost, | 'createRenderTarget' | 'resizeRenderTarget' | 'createRenderTargetTextureSource' | 'destroyRenderTarget' >`
- **说明**: Author descriptions synchronously; the consuming Renderer owns physical resources.

### RenderTargetCapabilityMissingDetail

- **类型**: `interface`
- **签名**: `interface RenderTargetCapabilityMissingDetail { operation; requested; capability; actual }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `'create' \| 'resize' \| 'source' \| 'readback'` |
| `requested` | 是 | `string` |
| `capability` | 是 | `string` |
| `actual` | 是 | `string` |

### RenderTargetDepthFormat

- **类型**: `type`
- **签名**: `type RenderTargetDepthFormat = | 'depth24plus-stencil8' | 'depth32float-stencil8' | 'depth32float'`

### RenderTargetDescriptor

- **类型**: `type`
- **签名**: `type RenderTargetDescriptor = | (RenderTargetDescriptorFacts & { readonly shape: '2d' | 'cube'; readonly depthOrArrayLayers?: never; }) | (RenderTargetDescriptorFacts & { readonly shape: RenderTarget…`
- **说明**: Target descriptor.

### RenderTargetDescriptorInvalidDetail

- **类型**: `interface`
- **签名**: `interface RenderTargetDescriptorInvalidDetail { field; value; expected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `string` |
| `value` | 是 | `unknown` |
| `expected` | 是 | `string` |

### RenderTargetEnvironment

- **类型**: `component`
- **签名**: `Component<"RenderTargetEnvironment", { readonly source: "shared<RenderTargetEnvironmentSource>"; }>`
- **说明**: Attach a retained native environment source to the Skylight entity.

### RenderTargetEnvironmentCapture

- **类型**: `interface`
- **签名**: `interface RenderTargetEnvironmentCapture { prepareFace; onFaceSubmitted?; blurSigma? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `prepareFace` | 是 | `( layer: number, ) => RenderTargetEnvironmentFace \| Promise<RenderTargetEnvironmentFace>` |
| `onFaceSubmitted` | 否 | `(layer: number, receipt: FrameReceipt) => void` |
| `blurSigma` | 否 | `number \| undefined` |

### RenderTargetEnvironmentFace

- **类型**: `type`
- **签名**: `type RenderTargetEnvironmentFace = Omit< Extract<RenderFrameInput, { source: RenderWorldLease }>, 'targetWrite' > & Pick<RenderTargetWrite, 'clearColor' | 'clearDepth' | 'clearStencil'>`

### RenderTargetEnvironmentLease

- **类型**: `interface`
- **签名**: `interface RenderTargetEnvironmentLease { source; release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `RenderTargetEnvironmentSource` |
| `release` | 是 | `() => RenderResult<void, RenderError>` |

### RenderTargetEnvironmentSource

- **类型**: `interface`
- **签名**: `interface RenderTargetEnvironmentSource { kind }`
- **说明**: Renderer-local, already-filtered radiance; no portable GPU handles.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'render-target-environment'` |

### RenderTargetFormat

- **类型**: `type`
- **签名**: `type RenderTargetFormat = | 'rgba16float' | 'rgba8unorm' | 'rgba8unorm-srgb' | 'r8unorm' | 'rg8unorm' | 'r16float' | 'rg16float' | 'r32float' | 'rg32float' | 'rgba32float'`

### renderTargetLayerCount

- **类型**: `function`
- **签名**: `(descriptor: RenderTargetDescriptor) => number`
- **说明**: Writable layer count: array layers for `2d`/`cube`/`2d-array`, depth slices for `3d`.

### RenderTargetLayeredShape

- **类型**: `type`
- **签名**: `type RenderTargetLayeredShape = '3d' | '2d-array'`
- **说明**: Shapes whose layer count is an authored descriptor fact.

### RenderTargetLayerInvalidDetail

- **类型**: `interface`
- **签名**: `interface RenderTargetLayerInvalidDetail { operation; layer; shape; layerCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `'write' \| 'readback'` |
| `layer` | 是 | `unknown` |
| `shape` | 是 | `RenderTargetShape` |
| `layerCount` | 是 | `number` |

### RenderTargetMipLevels

- **类型**: `type`
- **签名**: `type RenderTargetMipLevels = 1 | 'full'`

### RenderTargetOperationFailedDetail

- **类型**: `interface`
- **签名**: `interface RenderTargetOperationFailedDetail { operation; stage; generation; cause; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `'create' \| 'resize' \| 'source' \| 'readback' \| 'destroy' \| 'recover'` |
| `stage` | 是 | `'allocation' \| 'compile' \| 'write' \| 'submit' \| 'copy' \| 'retire'` |
| `generation` | 是 | `number` |
| `cause` | 是 | `unknown` |
| `recovery` | 是 | `'retry' \| 'recover' \| 'retain-last-known-good'` |

### RenderTargetReadbackData

- **类型**: `interface`
- **签名**: `interface RenderTargetReadbackData { ticket; bytes; frameId; deviceGeneration; mipLevel; layer?; bytesPerRow; byteLength }`
- **说明**: Bytes released by observe after the ticket's matching frame completes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ticket` | 是 | `RenderTargetReadbackTicket` |
| `bytes` | 是 | `Uint8Array` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `mipLevel` | 是 | `number` |
| `layer` | 否 | `number` |
| `bytesPerRow` | 是 | `number` |
| `byteLength` | 是 | `number` |

### RenderTargetReadbackRequest

- **类型**: `interface`
- **签名**: `interface RenderTargetReadbackRequest { mipLevel; layer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mipLevel` | 是 | `number` |
| `layer` | 否 | `number` |

### RenderTargetReadbackTicket

- **类型**: `interface`
- **签名**: `interface RenderTargetReadbackTicket { [RenderTargetReadbackTicketBrand] }`
- **说明**: One-shot readback request bound to a future matching FrameReceipt.

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderTargetReadbackTicketBrand]` | 是 | `'RenderTargetReadbackTicket'` |

### RenderTargetSampleCount

- **类型**: `type`
- **签名**: `type RenderTargetSampleCount = 1 | 4`

### RenderTargetShape

- **类型**: `type`
- **签名**: `type RenderTargetShape = '2d' | 'cube' | '3d' | '2d-array'`
- **说明**: Closed target storage shapes.

### RenderTargetStateInvalidDetail

- **类型**: `interface`
- **签名**: `interface RenderTargetStateInvalidDetail { operation; reason; state; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `'inspect' \| 'resize' \| 'source' \| 'readback' \| 'snapshot' \| 'destroy'` |
| `reason` | 是 | `RenderTargetStateInvalidReason` |
| `state` | 是 | `'uninitialized' \| 'candidate' \| 'active' \| 'rebuilding' \| 'destroyed'` |
| `generation` | 是 | `number` |

### RenderTargetTextureAspect

- **类型**: `type`
- **签名**: `type RenderTargetTextureAspect = 'color' | 'depth'`
- **说明**: `depth` samples the depth a 2D target's last scene write left (a multisampled one's sample 0): reversed, 1 at the near plane, unfilterable, so its material parameter declares `sampleType: 'unfilterabl

### RenderTargetTextureSource

- **类型**: `interface`
- **签名**: `interface RenderTargetTextureSource { source }`
- **说明**: Renderer-local runtime material source; it is not an asset handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'target'` |

### RenderTargetTextureSourceOptions

- **类型**: `interface`
- **签名**: `interface RenderTargetTextureSourceOptions { aspect; dimension; mipLevel; mipLevels? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `aspect` | 是 | `RenderTargetTextureAspect` |
| `dimension` | 是 | `RenderTargetShape` |
| `mipLevel` | 是 | `number` |
| `mipLevels` | 否 | `'chain'` |

### RenderTargetWrite

- **类型**: `interface`
- **签名**: `interface RenderTargetWrite { target; layer?; mipLevel?; clearColor; clearDepth; clearStencil; clearOnly?; viewport?, … (+2) }`
- **说明**: An explicit ordered HDR write through the existing capture graph.

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `RenderTarget` |
| `layer` | 否 | `number` |
| `mipLevel` | 否 | `number` |
| `clearColor` | 是 | `boolean` |
| `clearDepth` | 是 | `boolean` |
| `clearStencil` | 是 | `boolean` |
| `clearOnly` | 否 | `boolean` |
| `viewport` | 否 | `readonly [number, number, number, number]` |
| `scissor` | 否 | `readonly [number, number, number, number]` |
| `generateMipmaps` | 否 | `boolean` |

### RenderWorldLease

- **类型**: `type`
- **签名**: `type RenderWorldLease = RenderReadLease`
- **说明**: The only World data boundary accepted by the M6 renderer contract.

### resolveBakeData

- **类型**: `function`
- **签名**: `(records: readonly BakeDataRecord[], current: (key: BakeDataKey) => BakeFingerprintInput | undefined) => BakeDataResolution`
- **说明**: Accept baked records whose fingerprint matches `current(key)`.

### resolveDepthOfFieldParams

- **类型**: `function`
- **签名**: `(input: Partial<DepthOfFieldData> | undefined, camera?: DepthOfFieldCameraInput) => Result<DepthOfFieldParams | undefined, DepthOfFieldValidationError>`

### resolveDiffuseGiTier

- **类型**: `function`
- **签名**: `(tier: DiffuseGiTier, scene: DiffuseGiTierScene, caps: DiffuseGiTierCaps) => Result<DiffuseGiTierResolution, RayReferenceError>`
- **说明**: Resolves one quality tier against device capabilities.

### resolveEntityMaterialHandles

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => number[]`
- **说明**: The material handles the renderer draws an entity with, one per mesh material slot: a valid `MeshRenderer.materials` override, else the mesh slot's default material, else 0 (the engine default).

### resolveIntegratedVolumeConsumer

- **类型**: `function`
- **签名**: `(resource: IntegratedVolumeResource, consumer: VolumeConsumer) => { readonly consumer: VolumeConsumer; readonly resource: IntegratedVolumeResource; }`

### resolveLensEffects

- **类型**: `function`
- **签名**: `(input: LensEffectsData | undefined) => Result<LensEffectsSnapshot | undefined, LensEffectsInvalidParameterError>`
- **说明**: Validate before graph admission; omitted and all-zero effects have no work.

### resolveLensFlare

- **类型**: `function`
- **签名**: `(input: LensFlareData | undefined) => Result<LensFlareSnapshot | undefined, LensFlareInvalidParameterError>`
- **说明**: Validate before graph admission; zero intensity or no live ghost has no work.

### resolveLightShafts

- **类型**: `function`
- **签名**: `(input: LightShaftsData | undefined) => Result<LightShaftsSnapshot | undefined, LightShaftsInvalidParameterError>`
- **说明**: Validate before graph admission; zero intensity or a black tint has no work.

### resolveMotionBlurParams

- **类型**: `function`
- **签名**: `(input: Partial<MotionBlurParams> | undefined) => Result<MotionBlurParams | undefined, MotionBlurValidationError>`

### resolveOutline

- **类型**: `function`
- **签名**: `(input: OutlineData | undefined) => Result<OutlineSnapshot | undefined, OutlineInvalidParameterError>`

### resolvePunctualShadowFarPlane

- **类型**: `function`
- **签名**: `(range: number, nearPlane: number, fallback: number) => Result<number, ShadowInvalidConfigError>`
- **说明**: Three light.distance selects the shadow far plane; unlimited lights use camera.far.

### resolveRenderQualityBudgets

- **类型**: `function`
- **签名**: `(groups: RenderQualityGroups, limits?: RenderQualityLimits) => RenderQualityBudgets`

### resolveSelectedVolumetricLight

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => VolumetricFogLightResolution`
- **说明**: Resolve the required VolumetricFog.light reference in its owning World.

### resolveSingleLayerMediumBackground

- **类型**: `function`
- **签名**: `(input: SingleLayerMediumBackgroundInput) => SingleLayerMediumBackgroundResolution`
- **说明**: Resolve paired color/depth input with front, shore, edge, and sky-miss reasons.

### resolveSsrAdmissionGeneration

- **类型**: `function`
- **签名**: `(previousGeneration: number | undefined, nextGeneration: number | undefined) => { readonly changed: boolean; readonly generation: number | undefined; }`
- **说明**: Projects the admission decision into the existing temporal reset seam.

### resolveVisibility

- **类型**: `function`
- **签名**: `(world: World, hierarchy?: SceneHierarchySnapshot) => VisibilitySnapshot`
- **说明**: Resolve author intent against the scene-owned valid parent projection.

### resolveVisibleSurface

- **类型**: `function`
- **签名**: `(projection: Pick<VisibleSurfaceProjection, "records">, row: number, primitive: number) => Result<VisibleSurfaceIdentity | undefined, RhiError>`
- **说明**: Debug/reference decode of the same row the GPU consumes; no triangle search.

### resolveVolumetricFogLightPair

- **类型**: `function`
- **签名**: `(world: World, point: EntityHandle, spot: EntityHandle) => VolumetricFogLightPairResolution`
- **说明**: Resolve the narrow official Point+Spot pair without creating a light owner.

### ResourceInvalidValueError

- **类型**: `class`
- **签名**: `class ResourceInvalidValueError`

### RhiBackendInstrumentation

- **类型**: `interface`
- **签名**: `interface RhiBackendInstrumentation { resolvePipelineReference?; isCaptureGenerationCurrent?; resolveSurfaceDevice?; beforeSubmit?; deviceLost?; onFrameBoundary?; onDeviceLost? }`
- **说明**: Optional host hooks for recorder and device-lifecycle capabilities.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolvePipelineReference` | 否 | `( device: RhiDevice, pipeline: RenderPipeline, ) => RecordedPipelineReference \| undefined` |
| `isCaptureGenerationCurrent` | 否 | `(generation: number) => boolean` |
| `resolveSurfaceDevice` | 否 | `(device: RhiDevice) => Result<RhiDevice, RhiError>` |
| `beforeSubmit` | 否 | `(device: RhiDevice) => RhiError \| undefined` |
| `deviceLost` | 否 | `(device: RhiDevice) => RhiDevice['lost']` |
| `onFrameBoundary` | 否 | `() => void` |
| `onDeviceLost` | 否 | `() => void` |

### samplerContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<SamplerAsset, "sampler">`

### SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_DESCRIPTOR

- **类型**: `const`
- **签名**: `Readonly<{ readonly schema: "forgeax::scene-data::standard-gbuffer-normal-v2"; readonly format: "rg32uint"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly space: "world"; rea…`
- **说明**: Complete Deferred normal/roughness/AO with explicit GBuffer coverage.

### SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax::scene-data::standard-gbuffer-normal-v2"`

### SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_DESCRIPTOR

- **类型**: `const`
- **签名**: `Readonly<{ readonly schema: "forgeax::scene-data::standard-surface-depth-v1"; readonly format: "depth32float-stencil8"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly space: …`
- **说明**: Current-view Standard device depth paired with the surface-normal schema.

### SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax::scene-data::standard-surface-depth-v1"`

### SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_DESCRIPTOR

- **类型**: `const`
- **签名**: `Readonly<{ readonly schema: "forgeax::scene-data::standard-surface-normal-v1"; readonly format: "r32uint"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly space: "world"; read…`
- **说明**: Current-view Standard surface normal retained for AO and material consumers.

### SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax::scene-data::standard-surface-normal-v1"`

### SCENE_DATA_TEMPORAL_V1_DESCRIPTOR

- **类型**: `const`
- **签名**: `Readonly<{ readonly schema: "forgeax::scene-data::temporal-v1"; readonly format: "rgba16float"; readonly sampleCount: 1; readonly extent: "render-resolution"; readonly clearValue: readonly [0, 0, -1,…`

### SCENE_DATA_TEMPORAL_V1_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax::scene-data::temporal-v1"`
- **说明**: The closed semantic schema namespace published by the render owner.

### SceneDataAvailability

- **类型**: `type`
- **签名**: `type SceneDataAvailability = | { readonly status: 'available'; readonly completeness: 'exact' | 'exact-with-reactive-fallback'; } | { readonly status: 'unavailable'; readonly reason: | 'capability-mi…`

### SceneDataCatalog

- **类型**: `interface`
- **签名**: `interface SceneDataCatalog { schema; generation; viewIdentity; deviceGeneration; surfaceAdmissionIdentity; planIdentity; availability; require, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `typeof SCENE_DATA_TEMPORAL_V1_SCHEMA` |
| `generation` | 是 | `number` |
| `viewIdentity` | 是 | `string` |
| `deviceGeneration` | 是 | `number` |
| `surfaceAdmissionIdentity` | 是 | `string \| undefined` |
| `planIdentity` | 是 | `string` |
| `availability` | 是 | `SceneDataAvailability` |
| `require` | 是 | `(schema: Schema) => SceneDataTarget<Schema>` |
| `validate` | 是 | `(target: SceneDataTarget, generation?: number) => Result<SceneDataTarget, RenderError>` |
| `availabilityFor` | 是 | `(schema: SceneDataSchemaId) => SceneDataAvailability` |
| `inspect` | 是 | `(schema?: SceneDataSchemaId) => SceneDataInspection` |

### SceneDataCatalogOptions

- **类型**: `interface`
- **签名**: `interface SceneDataCatalogOptions { featureIdentity; viewIdentity?; deviceGeneration?; generation; planIdentity; lane?; rgba16floatRenderable; producerPresent?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `featureIdentity` | 是 | `string` |
| `viewIdentity` | 否 | `string` |
| `deviceGeneration` | 否 | `number` |
| `generation` | 是 | `number` |
| `planIdentity` | 是 | `string` |
| `lane` | 否 | `SceneDataLane` |
| `rgba16floatRenderable` | 是 | `boolean` |
| `producerPresent` | 否 | `boolean` |
| `coverageComplete` | 否 | `boolean` |
| `recovering` | 否 | `boolean` |
| `reactiveFallback` | 否 | `boolean` |
| `missingContributorIds` | 否 | `readonly string[]` |
| `surfaceAdmission` | 否 | `StandardSceneSurfaceAdmission` |
| `surfaceAdmissionRevision` | 否 | `number` |

### SceneDataInspection

- **类型**: `interface`
- **签名**: `interface SceneDataInspection { schema; status; generation; planIdentity; viewIdentity; lane; completeness?; reason?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `SceneDataSchemaId` |
| `status` | 是 | `SceneDataAvailability['status']` |
| `generation` | 是 | `number` |
| `planIdentity` | 是 | `string` |
| `viewIdentity` | 是 | `string` |
| `lane` | 是 | `SceneDataLane` |
| `completeness` | 否 | `'exact' \| 'exact-with-reactive-fallback'` |
| `reason` | 否 | `Exclude<SceneDataAvailability, { status: 'available' }>['reason']` |
| `missingContributorIds` | 是 | `readonly string[]` |
| `omittedMissingContributorCount` | 是 | `number` |

### SceneDataLane

- **类型**: `type`
- **签名**: `type SceneDataLane = 'direct' | 'clustered' | 'cpu-webgl2'`

### SceneDataSchemaId

- **类型**: `type`
- **签名**: `type SceneDataSchemaId = | typeof SCENE_DATA_TEMPORAL_V1_SCHEMA | typeof SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA | typeof SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_SCHEMA | typeof SCENE_DATA_STANDAR…`

### SceneDataStandardGBufferNormalV2Descriptor

- **类型**: `type`
- **签名**: `type SceneDataStandardGBufferNormalV2Descriptor = typeof SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_DESCRIPTOR`

### SceneDataStandardSurfaceDepthV1Descriptor

- **类型**: `type`
- **签名**: `type SceneDataStandardSurfaceDepthV1Descriptor = typeof SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_DESCRIPTOR`

### SceneDataStandardSurfaceNormalV1Descriptor

- **类型**: `type`
- **签名**: `type SceneDataStandardSurfaceNormalV1Descriptor = typeof SCENE_DATA_STANDARD_SURFACE_NORMAL_V1_DESCRIPTOR`

### SceneDataTarget

- **类型**: `type`
- **签名**: `type SceneDataTarget = Schema extends SceneDataSchemaId ? SceneDataTargetBase<Schema> & DescriptorTargetFields<SceneDataDescriptorMap[Schema]> : never`
- **说明**: Opaque, sampled-read-only semantic data token.

### SceneDataTemporalV1Descriptor

- **类型**: `type`
- **签名**: `type SceneDataTemporalV1Descriptor = typeof SCENE_DATA_TEMPORAL_V1_DESCRIPTOR`

### SceneDataUnavailableDetail

- **类型**: `interface`
- **签名**: `interface SceneDataUnavailableDetail { featureIdentity; schema; lane; reason; missingContributorIds; missingContributors?; omittedMissingContributorCount; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `featureIdentity` | 是 | `string` |
| `schema` | 是 | `SceneDataSchemaId` |
| `lane` | 是 | `SceneDataLane` |
| `reason` | 是 | `SceneDataUnavailableReason` |
| `missingContributorIds` | 是 | `readonly string[]` |
| `missingContributors` | 否 | `readonly StandardSceneDataMissingContributor[]` |
| `omittedMissingContributorCount` | 是 | `number` |
| `recovery` | 是 | `'enable-capability' \| 'next-frame' \| 'renderer-recover'` |

### SceneDataUnavailableError

- **类型**: `class`
- **签名**: `class SceneDataUnavailableError`

### SceneDataUnavailableReason

- **类型**: `type`
- **签名**: `type SceneDataUnavailableReason = | 'capability-missing' | 'producer-missing' | 'coverage-incomplete' | 'renderer-recovering'`

### SceneInstance

- **类型**: `component`
- **签名**: `Component<"SceneInstance", { readonly source: "asset<scene>"; readonly mapping: "array<entity>"; readonly state: "unique<SceneInstanceState>"; }>`
- **说明**: SceneInstance ECS component — synthetic root entity payload for one materialised SceneAsset (instance == entity carrying SceneInstance, charter P4).

### SceneSdfUnavailableError

- **类型**: `class`
- **签名**: `class SceneSdfUnavailableError`

### SceneSdfUnavailableReason

- **类型**: `type`
- **签名**: `type SceneSdfUnavailableReason = | 'invalid-range' | 'missing-source' | 'missing-field' | 'invalid-field' | 'unsupported-geometry' | 'budget' | 'capability' | 'preparing'`

### ScreenSpaceReflection

- **类型**: `component`
- **签名**: `Component<"ScreenSpaceReflection", { readonly maxDistance: "f32"; readonly thickness: "f32"; readonly maxRoughness: "f32"; }>`
- **说明**: Schema-derived ScreenSpaceReflection authoring data.

### ScreenSpaceReflectionData

- **类型**: `type`
- **签名**: `type ScreenSpaceReflectionData = ShapeOf<SchemaOf<typeof ScreenSpaceReflection>>`

### selectReflectionProbe

- **类型**: `function`
- **签名**: `(facts: readonly ReflectionProbeFact[], primitiveCenter: readonly [number, number, number]) => ReflectionProbeSelectionResult`

### serializeLodOcclusionInspection

- **类型**: `function`
- **签名**: `(inspection: LodOcclusionInspection) => string`

### serializeSsrSpatialInspection

- **类型**: `function`
- **签名**: `(inspection: SsrSpatialInspection) => string`

### setActiveCamera

- **类型**: `function`
- **签名**: `(world: World, entity: number, viewEntity?: number) => void`
- **说明**: Write the world's `ActiveCamera` resource (idempotent last-write-wins via `world.insertResource`).

### setRenderAblation

- **类型**: `function`
- **签名**: `(ablation: RenderAblation | undefined) => Result<RenderAblation | undefined, RenderAblationInvalidError>`
- **说明**: Validate and install an ablation; undefined or an empty object clears it.

### ShadingModel

- **类型**: `type`
- **签名**: `type ShadingModel = SurfaceMaterialOptions['shadingModel']`

### SHADOW_ATLAS_DEFAULT_FACE_SIZE

- **类型**: `const`
- **签名**: `512`
- **说明**: Default per-face square size in pixels.

### SHADOW_ATLAS_DEFAULT_LAYERS

- **类型**: `const`
- **签名**: `4`
- **说明**: Default cube layer count.

### ShadowAtlas

- **类型**: `class`
- **签名**: `class ShadowAtlas { isAllocated(), ensure(), getAtlasView(), getComparisonSampler(), getTexture(), faceView(), dispose() }`
- **说明**: Cube-array depth atlas for point-light shadows.

### ShadowCacheStatistics

- **类型**: `interface`
- **签名**: `interface ShadowCacheStatistics { decisions; hits; rebuilds; drawCount; invalidations }`
- **说明**: Committed decisions since this view first appeared in the active roster.

| 成员 | 必填 | 类型 |
|---|---|---|
| `decisions` | 是 | `number` |
| `hits` | 是 | `number` |
| `rebuilds` | 是 | `number` |
| `drawCount` | 是 | `number` |
| `invalidations` | 是 | `Readonly<Partial<Record<ShadowViewInvalidationReason, number>>>` |

### ShadowParticipation

- **类型**: `component`
- **签名**: `Component<"ShadowParticipation", { readonly channels: "f64"; readonly cast: "bool"; readonly receive: "bool"; }>`
- **说明**: Per-entity shadow participation for one MeshRenderer, independent of its materials.

### ShadowRasterInspection

- **类型**: `interface`
- **签名**: `interface ShadowRasterInspection { passCount; drawCount; views }`
- **说明**: Shadow raster work of the last submitted frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `passCount` | 是 | `number` |
| `drawCount` | 是 | `number` |
| `views` | 是 | `readonly ShadowRasterViewInspection[]` |

### ShadowRasterViewInspection

- **类型**: `interface`
- **签名**: `interface ShadowRasterViewInspection { statistics; drawCount; texelCulled?; cameraCulled?; dirtyRectCount? }`
- **说明**: One shadow view decision of the last submitted frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `statistics` | 是 | `ShadowCacheStatistics` |
| `drawCount` | 是 | `number` |
| `texelCulled` | 否 | `number` |
| `cameraCulled` | 否 | `number` |
| `dirtyRectCount` | 否 | `number` |

### ShadowViewIdentity

- **类型**: `interface`
- **签名**: `interface ShadowViewIdentity { kind; index; face?; terrainReceiver?; layer? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `ShadowViewKind` |
| `index` | 是 | `number` |
| `face` | 否 | `number` |
| `terrainReceiver` | 否 | `TerrainShadowReceiver` |
| `layer` | 否 | `'static'` |

### ShadowViewInvalidationReason

- **类型**: `type`
- **签名**: `type ShadowViewInvalidationReason = | 'graph-compiled' | 'feature-draws' | 'uncached' | 'first-publication' | 'submit-aborted' | 'artifact-changed' | 'skin-task-demand' | 'view-clipping-changed' | 's…`
- **说明**: Why a shadow view rastered instead of reusing its retained layer.

### ShadowViewKind

- **类型**: `type`
- **签名**: `type ShadowViewKind = 'directional' | 'point' | 'spot'`

### ShadowWorkloadCommands

- **类型**: `interface`
- **签名**: `interface ShadowWorkloadCommands { directDraws; directIndexedDraws; indirectDraws; indexedIndirectDraws; bundleCalls; knownBundleIndirectDraws; knownBundleIndexedIndirectDraws; directVertexInstances, … (+1) }`
- **说明**: CPU commands successfully encoded by one submitted shadow raster pass.

| 成员 | 必填 | 类型 |
|---|---|---|
| `directDraws` | 是 | `number` |
| `directIndexedDraws` | 是 | `number` |
| `indirectDraws` | 是 | `number` |
| `indexedIndirectDraws` | 是 | `number` |
| `bundleCalls` | 是 | `number` |
| `knownBundleIndirectDraws` | 是 | `number` |
| `knownBundleIndexedIndirectDraws` | 是 | `number` |
| `directVertexInstances` | 是 | `number \| null` |
| `directIndexInstances` | 是 | `number \| null` |

### ShadowWorkloadObservation

- **类型**: `interface`
- **签名**: `interface ShadowWorkloadObservation { status; reason?; scope; views }`
- **说明**: Frozen at successful submission, never reconstructed from latest inspection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'complete' \| 'unavailable'` |
| `reason` | 否 | `'ui-only' \| 'view-not-captured' \| 'held-view' \| 'observation-budget'` |
| `scope` | 是 | `'display-views'` |
| `views` | 是 | `readonly { readonly viewKey: string; readonly viewId: number; readonly attachmentId: string; readon…` |

### ShadowWorkloadPass

- **类型**: `interface`
- **签名**: `interface ShadowWorkloadPass { passName; commands; indirectActual; bundleContents; lastCullingObservation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `passName` | 是 | `string \| null` |
| `commands` | 是 | `ShadowWorkloadCommands` |
| `indirectActual` | 是 | `'unobserved'` |
| `bundleContents` | 是 | `'unobserved'` |
| `lastCullingObservation` | 否 | `GpuDrivenCullingObservation` |

### signedDepthOfFieldCoC

- **类型**: `function`
- **签名**: `(params: Pick<DepthOfFieldParams, "focalLength" | "sensorHeight" | "fStop" | "focusDistance"> & Partial<Pick<DepthOfFieldParams, "maxRadiusPixels">>, viewDepth: number, outputHeight: number) => number`
- **说明**: Signed thin-lens circle-of-confusion radius in final output pixels.

### SINGLE_LAYER_MEDIUM_SURFACE_EXAMPLE

- **类型**: `const`
- **签名**: `{ readonly kind: "material"; readonly surface: { readonly model: "single-layer-medium"; readonly module: "game::water_surface_a"; readonly dynamicInput: { readonly name: "waterEvents"; readonly field…`
- **说明**: A public root asset showing the model declaration and its bounded input.

### SINGLE_LAYER_MEDIUM_SURFACE_EXAMPLES

- **类型**: `const`
- **签名**: `readonly [{ readonly module: "game::water_surface_a"; readonly source: "#define_import_path game::water_surface_a\n#import forgeax_material::single_layer_medium_surface_v1::{SingleLayerMediumSurfaceI…`
- **说明**: Two different imported Surface implementations consuming one model ABI.

### SingleLayerMediumBackgroundCandidate

- **类型**: `interface`
- **签名**: `interface SingleLayerMediumBackgroundCandidate { color; depthMeters; uv }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `color` | 是 | `Color3` |
| `depthMeters` | 是 | `number` |
| `uv` | 是 | `Uv2` |

### SingleLayerMediumBackgroundInput

- **类型**: `interface`
- **签名**: `interface SingleLayerMediumBackgroundInput { original; refracted?; environment?; surfaceDepthMeters; maxDistanceMeters; depthToleranceMeters? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `original` | 是 | `SingleLayerMediumBackgroundCandidate` |
| `refracted` | 否 | `SingleLayerMediumBackgroundCandidate` |
| `environment` | 否 | `Color3` |
| `surfaceDepthMeters` | 是 | `number` |
| `maxDistanceMeters` | 是 | `number` |
| `depthToleranceMeters` | 否 | `number` |

### SingleLayerMediumBackgroundReason

- **类型**: `type`
- **签名**: `type SingleLayerMediumBackgroundReason = 'front' | 'shore' | 'edge' | 'sky-miss'`

### SingleLayerMediumBackgroundResolution

- **类型**: `interface`
- **签名**: `interface SingleLayerMediumBackgroundResolution { source; reason?; candidate; color; distanceMeters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'refracted' \| 'unrefracted' \| 'environment'` |
| `reason` | 否 | `SingleLayerMediumBackgroundReason` |
| `candidate` | 是 | `SingleLayerMediumBackgroundCandidate \| undefined` |
| `color` | 是 | `Color3` |
| `distanceMeters` | 是 | `number` |

### SingleLayerMediumCoefficients

- **类型**: `interface`
- **签名**: `interface SingleLayerMediumCoefficients { absorption; scattering; ior; phaseG? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `absorption` | 是 | `MediumVector3` |
| `scattering` | 是 | `MediumVector3` |
| `ior` | 是 | `number` |
| `phaseG` | 否 | `number` |

### SingleLayerMediumOptics

- **类型**: `interface`
- **签名**: `interface SingleLayerMediumOptics { sigmaT; transmittance; singleScatter; reflectance; transmissionWeight; phase; distanceMeters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sigmaT` | 是 | `MediumVector3` |
| `transmittance` | 是 | `MediumVector3` |
| `singleScatter` | 是 | `MediumVector3` |
| `reflectance` | 是 | `number` |
| `transmissionWeight` | 是 | `number` |
| `phase` | 是 | `number` |
| `distanceMeters` | 是 | `number` |

### SKYBOX_MODE_CUBEMAP

- **类型**: `const`
- **签名**: `0`
- **说明**: Numeric encoding of cubemap skybox mode (schema value for `mode`).

### SkyboxBackground

- **类型**: `component`
- **签名**: `Component<"SkyboxBackground", { readonly equirect: "asset<equirect>"; readonly generatedEquirect: "asset<gpu-texture>"; readonly mode: "f32"; readonly rotation: "array<f32, 4>"; }>`
- **说明**: SkyboxBackground: full-screen environment cubemap background.

### SkyboxMode

- **类型**: `type`
- **签名**: `type SkyboxMode = 'cubemap'`
- **说明**: Skybox mode literal union (AC-02 narrowing surface).

### skyEnvironmentFromSun

- **类型**: `function`
- **签名**: `(direction: readonly [number, number, number], color: readonly [number, number, number], intensity: number) => readonly [number, number, number]`
- **说明**: Derive a physically grounded hemisphere sky miss radiance from a directional sun (outgoing direction, linear RGB color, intensity).

### SkyGpuPassTimingGroup

- **类型**: `type`
- **签名**: `type SkyGpuPassTimingGroup = | { readonly status: 'ready'; readonly milliseconds: number; readonly passCount: number } | { readonly status: 'unavailable'; readonly reason: string }`

### SkyGpuPassTimingSummary

- **类型**: `interface`
- **签名**: `interface SkyGpuPassTimingSummary { completeSky; cloud }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `completeSky` | 是 | `SkyGpuPassTimingGroup` |
| `cloud` | 是 | `SkyGpuPassTimingGroup` |

### Skylight

- **类型**: `component`
- **签名**: `Component<"Skylight", { readonly ambientIrradiance: "array<f32, 3>"; readonly equirect: "asset<equirect>"; readonly generatedEquirect: "asset<gpu-texture>"; readonly color: "array<f32, 3>"; readonly …`
- **说明**: Skylight ambient environment light.

### SkylightSelection

- **类型**: `interface`
- **签名**: `interface SkylightSelection { kind }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'skylight'` |

### SoftBody

- **类型**: `component`
- **签名**: `Component<"SoftBody", { readonly asset: "asset<soft-body>"; readonly poseRevision: "u32"; readonly sequence: "u32"; readonly positions: "array<f32>"; }>`

### softBodyPoseWriter

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`

### SortKey

- **类型**: `component`
- **签名**: `Component<"SortKey", { readonly value: "f32"; }>`
- **说明**: Per-entity transparent-sort override.

### SpawnLightInvalidBoundsError

- **类型**: `class`
- **签名**: `class SpawnLightInvalidBoundsError`

### SpotLight

- **类型**: `component`
- **签名**: `Component<"SpotLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly intensity: "f32"; readonly range: "f32"; readonly decay: "f64…`
- **说明**: Cone-restricted spot light (KHR_lights_punctual `spot` type).

### SpriteInstancesCountMismatchError

- **类型**: `class`
- **签名**: `class SpriteInstancesCountMismatchError`

### SpriteInstancesMutuallyExclusiveWithInstancesError

- **类型**: `class`
- **签名**: `class SpriteInstancesMutuallyExclusiveWithInstancesError`

### SpriteInstancesRequiresSpriteShaderError

- **类型**: `class`
- **签名**: `class SpriteInstancesRequiresSpriteShaderError`

### srgb

- **类型**: `function`
- **签名**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`
- **说明**: Convert an explicit sRGB numeric tuple into the linear tuple factories store.

### SSR_FORMAT_PROFILE

- **类型**: `const`
- **签名**: `"r32float-mip-sampled-storage"`

### SSR_FORMAT_STAGES

- **类型**: `const`
- **签名**: `readonly ["texture-create", "mip-view", "sampled-storage-bind-group", "pipeline-bind", "finish", "submit", "completion", "readback"]`

### SsrAdmissionBudget

- **类型**: `interface`
- **签名**: `interface SsrAdmissionBudget { probeExecutions; resetCount; rebuildCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `probeExecutions` | 是 | `0 \| 1` |
| `resetCount` | 是 | `0` |
| `rebuildCount` | 是 | `0` |

### SsrAdmissionFailure

- **类型**: `interface`
- **签名**: `interface SsrAdmissionFailure { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'ssr-not-requested' \| 'ssr-reflection-fallback-unavailable' \| 'ssr-format-unavailable' \| 'ssr-tem…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<{ readonly owner: 'producer' \| 'format' \| 'temporal' \| 'consumer'; readonly action: SsrOwn…` |

### SsrAdmissionIdentity

- **类型**: `type`
- **签名**: `type SsrAdmissionIdentity = Readonly<{ readonly sourceHead: string; readonly sourceTree: string; readonly lockSha256: string; readonly buildSha256: string; }>`
- **说明**: Exact build identity shared by the producer, RHI and SSR consumer.

### SsrAdmissionInput

- **类型**: `interface`
- **签名**: `interface SsrAdmissionInput { requested; identity; reflectionFallback?; format?; temporal?; previousGeneration? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `boolean` |
| `identity` | 是 | `SsrAdmissionIdentity` |
| `reflectionFallback` | 否 | `SsrReflectionFallbackReceipt` |
| `format` | 否 | `SsrFormatReceipt` |
| `temporal` | 否 | `SsrTemporalReceipt` |
| `previousGeneration` | 否 | `number` |

### SsrAdmissionResult

- **类型**: `type`
- **签名**: `type SsrAdmissionResult = { readonly identity: SsrAdmissionIdentity | undefined; readonly generation: number; readonly work: SsrAdmissionWork; readonly budget: SsrAdmissionBudget; } & ( | { readonly …`

### SsrAdmissionWork

- **类型**: `interface`
- **签名**: `interface SsrAdmissionWork { attachmentCount; passCount; bindingCount; resourceCount; historyCount; temporalDemand }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attachmentCount` | 是 | `number` |
| `passCount` | 是 | `number` |
| `bindingCount` | 是 | `number` |
| `resourceCount` | 是 | `number` |
| `historyCount` | 是 | `0` |
| `temporalDemand` | 是 | `0` |

### SsrCompositionInput

- **类型**: `interface`
- **签名**: `interface SsrCompositionInput { c; baseSpecular; screenSpecular; fallbackSpecular }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `c` | 是 | `number` |
| `baseSpecular` | 是 | `SsrReflectionColor` |
| `screenSpecular` | 是 | `SsrReflectionColor` |
| `fallbackSpecular` | 是 | `SsrReflectionColor` |

### SsrCompositionInputError

- **类型**: `interface`
- **签名**: `interface SsrCompositionInputError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'ssr-composition-input-invalid'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<{ readonly field: 'c' \| 'baseSpecular' \| 'screenSpecular' \| 'fallbackSpecular'; }>` |

### SsrCompositionResult

- **类型**: `type`
- **签名**: `type SsrCompositionResult = Result<SsrReflectionColor, SsrCompositionInputError>`

### SsrConfigField

- **类型**: `type`
- **签名**: `type SsrConfigField = 'maxDistance' | 'thickness' | 'maxRoughness'`
- **说明**: Closed authoring fields accepted by the ScreenSpaceReflection schema.

### SsrConfigInvalidError

- **类型**: `interface`
- **签名**: `interface SsrConfigInvalidError { code; expected; hint; detail }`
- **说明**: Structured invalid-authoring failure; callers branch on code and detail.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'ssr-config-invalid'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly field: SsrConfigField; readonly value: number; readonly range: SsrConfigRange; }` |

### SsrConfigRange

- **类型**: `interface`
- **签名**: `interface SsrConfigRange { min; minInclusive; max; maxInclusive }`
- **说明**: Dynamic finite range returned by ScreenSpaceReflection validation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `number` |
| `minInclusive` | 是 | `boolean` |
| `max` | 是 | `number` |
| `maxInclusive` | 是 | `boolean` |

### SsrDependenciesInspection

- **类型**: `interface`
- **签名**: `interface SsrDependenciesInspection { status; identity; requested; reflectionFallback; format; temporal; admission; work, … (+2) }`
- **说明**: Public renderer projection consumed by the parent SSR feature.

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'admitted' \| 'fallback-only'` |
| `identity` | 是 | `SsrAdmissionIdentity \| undefined` |
| `requested` | 是 | `boolean` |
| `reflectionFallback` | 是 | `ReflectionFallbackReceipt \| undefined` |
| `format` | 是 | `SsrFormatReceipt \| undefined` |
| `temporal` | 是 | `SsrTemporalReceipt \| undefined` |
| `admission` | 是 | `SsrAdmissionResult` |
| `work` | 是 | `SsrAdmissionWork` |
| `budget` | 是 | `SsrAdmissionBudget` |
| `failure` | 是 | `SsrAdmissionFailure \| undefined` |

### SsrFormatReceipt

- **类型**: `type`
- **签名**: `type SsrFormatReceipt = RhiTextureFormatCapabilityReceipt & { readonly identity: SsrAdmissionIdentity; }`
- **说明**: RHI capability receipt with the same host-supplied integration identity.

### SsrReflectionColor

- **类型**: `type`
- **签名**: `type SsrReflectionColor = readonly [number, number, number]`
- **说明**: Linear HDR RGB used by the M0 composition contract.

### SsrReflectionFallbackReceipt

- **类型**: `type`
- **签名**: `type SsrReflectionFallbackReceipt = ReflectionFallbackReceipt & { readonly identity: SsrAdmissionIdentity; }`
- **说明**: The admission input is the real renderer owner receipt plus the one integration identity supplied by the host.

### SsrSceneInputWithheld

- **类型**: `interface`
- **签名**: `interface SsrSceneInputWithheld { reason; renderableIndex?; entityKey?; materialShader?; surfaceModel? }`
- **说明**: The first renderable and material that keep the scene inputs incomplete.

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `SsrSceneInputWithheldReason` |
| `renderableIndex` | 否 | `number` |
| `entityKey` | 否 | `number` |
| `materialShader` | 否 | `string` |
| `surfaceModel` | 否 | `string` |

### SsrSceneInputWithheldReason

- **类型**: `type`
- **签名**: `type SsrSceneInputWithheldReason = | 'no-renderable' | 'no-receiver' | 'writer-without-reflection-outputs' | 'writer-not-gbuffer'`
- **说明**: Closed reasons a view's renderables withhold the SSR scene inputs.

### SsrSpatialAdmission

- **类型**: `type`
- **签名**: `type SsrSpatialAdmission = | (SsrSpatialAdmissionBase & { readonly status: 'not-requested' | 'requested'; readonly failure?: undefined; }) | (SsrSpatialAdmissionBase & { readonly status: 'admitted'; …`

### SsrSpatialCamera

- **类型**: `type`
- **签名**: `type SsrSpatialCamera = Pick< CameraSnapshot, 'projection' | 'near' | 'far' | 'screenSpaceReflection' >`
- **说明**: The only camera fields used by the spatial admission owner.

### SsrSpatialCapabilities

- **类型**: `interface`
- **签名**: `interface SsrSpatialCapabilities { compute; storageTexture; rgba16floatRenderable; r32floatSampledStorage; r32floatSampledRender?; maxColorAttachments?; maxSampledTexturesPerShaderStage? }`
- **说明**: Capability facts required by the M1 spatial path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `compute` | 是 | `boolean` |
| `storageTexture` | 是 | `boolean` |
| `rgba16floatRenderable` | 是 | `boolean` |
| `r32floatSampledStorage` | 是 | `boolean` |
| `r32floatSampledRender` | 否 | `boolean` |
| `maxColorAttachments` | 否 | `number` |
| `maxSampledTexturesPerShaderStage` | 否 | `number` |

### SsrSpatialEnvironment

- **类型**: `interface`
- **签名**: `interface SsrSpatialEnvironment { forwardPrepass?; directOutput?; lane; inline?; m0; sceneInputs; sceneInputWithheld?; pairedMsaaSurface?, … (+4) }`
- **说明**: Detached owner facts consumed by spatial admission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `forwardPrepass` | 否 | `boolean \| undefined` |
| `directOutput` | 否 | `boolean \| undefined` |
| `lane` | 是 | `SsrSpatialLane` |
| `inline` | 否 | `boolean` |
| `m0` | 是 | `Pick<SsrAdmissionResult, 'status'>` |
| `sceneInputs` | 是 | `boolean` |
| `sceneInputWithheld` | 否 | `SsrSceneInputWithheld` |
| `pairedMsaaSurface` | 否 | `boolean` |
| `temporal` | 是 | `boolean` |
| `reflectionFallback` | 是 | `boolean` |
| `capabilities` | 是 | `SsrSpatialCapabilities` |
| `recovery` | 否 | `boolean` |

### SsrSpatialHistoryInspection

- **类型**: `interface`
- **签名**: `interface SsrSpatialHistoryInspection { state; bytes; resetCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `state` | 是 | `'not-owned'` |
| `bytes` | 是 | `number` |
| `resetCount` | 是 | `number` |

### SsrSpatialInspection

- **类型**: `interface`
- **签名**: `interface SsrSpatialInspection { status; lane; config; viewRange; coverage; history; work; passRoster, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'not-requested' \| 'requested' \| 'admitted' \| 'fallback-only' \| 'structural-only'` |
| `lane` | 是 | `SsrSpatialLane` |
| `config` | 是 | `ScreenSpaceReflectionData \| undefined` |
| `viewRange` | 是 | `number` |
| `coverage` | 是 | `{ readonly hitCount: number \| null; readonly fallbackCount: number \| null; readonly excludedCount: …` |
| `history` | 是 | `SsrSpatialHistoryInspection` |
| `work` | 是 | `SsrAdmissionWork` |
| `passRoster` | 是 | `readonly string[]` |
| `fallbackSource` | 是 | `ReflectionFallbackSource \| undefined` |
| `failure` | 是 | `SsrSpatialInspectionFailure \| undefined` |

### SsrSpatialInspectionFailure

- **类型**: `type`
- **签名**: `type SsrSpatialInspectionFailure = SsrConfigInvalidError | SsrUnavailableError`

### SsrSpatialInspectionProjection

- **类型**: `interface`
- **签名**: `interface SsrSpatialInspectionProjection { status?; coverage?; history?; passRoster?; fallbackSource?; failure? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 否 | `SsrSpatialInspection['status']` |
| `coverage` | 否 | `Partial<SsrSpatialInspection['coverage']>` |
| `history` | 否 | `SsrSpatialHistoryInspection` |
| `passRoster` | 否 | `readonly string[]` |
| `fallbackSource` | 否 | `ReflectionFallbackSource` |
| `failure` | 否 | `SsrSpatialInspectionFailure` |

### SsrSpatialLane

- **类型**: `type`
- **签名**: `type SsrSpatialLane = 'clustered' | 'deferred' | 'direct' | 'cpu-webgl2' | 'forward'`
- **说明**: Standard spatial lanes that may consume an SSR candidate.

### SsrSpatialStatus

- **类型**: `type`
- **签名**: `type SsrSpatialStatus = | 'not-requested' | 'requested' | 'admitted' | 'fallback-only' | 'structural-only'`

### SsrSpatialUnavailableReason

- **类型**: `type`
- **签名**: `type SsrSpatialUnavailableReason = | 'forward-direct-output' | 'forward-prepass-disabled' | 'lane-unsupported' | 'projection-unsupported' | 'scene-input-unavailable' | 'capability-unavailable' | 'for…`
- **说明**: Closed spatial admission reasons.

### SsrTemporalReceipt

- **类型**: `interface`
- **签名**: `interface SsrTemporalReceipt { identity; successfulSubmit; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `SsrAdmissionIdentity` |
| `successfulSubmit` | 是 | `true` |
| `generation` | 是 | `number` |

### SsrUnavailableError

- **类型**: `interface`
- **签名**: `interface SsrUnavailableError { code; expected; hint; detail }`
- **说明**: Structured spatial admission failure with bounded actual facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'ssr-unavailable'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly lane: string; readonly reason: SsrSpatialUnavailableReason; readonly required: readonly …` |

### StandardAmbientOcclusionInspection

- **类型**: `interface`
- **签名**: `interface StandardAmbientOcclusionInspection { requested; status; algorithm; requestedMethod; effectiveMethod; methodFallback?; levels; historyFrames?, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `boolean` |
| `status` | 是 | `'off' \| 'active' \| 'requested-unavailable'` |
| `algorithm` | 是 | `'ssao' \| 'gtao'` |
| `requestedMethod` | 是 | `StandardAmbientOcclusionInspection['algorithm']` |
| `effectiveMethod` | 是 | `StandardAmbientOcclusionInspection['algorithm']` |
| `methodFallback` | 否 | `'forward-only-ssao'` |
| `levels` | 是 | `number` |
| `historyFrames` | 否 | `number \| undefined` |
| `execution` | 是 | `'none' \| 'fragment' \| 'compute'` |
| `reason` | 否 | `\| 'disabled' \| 'requested-passes-not-in-active-graph' \| 'forward-direct-output' \| 'forward-prepass-…` |
| `producerId` | 是 | `'forgeax::standard::surface-data'` |
| `input` | 是 | `{ readonly normalSchema: \| 'forgeax::scene-data::standard-gbuffer-normal-v2' \| 'forgeax::scene-data…` |
| `numerical` | 是 | `{ readonly radius: number; readonly bias: number; readonly intensity: number; readonly thickness: n…` |
| `output` | 是 | `{ readonly rawFormat: 'rgba8unorm' \| 'r8unorm'; readonly filteredFormat: 'r8unorm' \| 'rgba8unorm'; …` |
| `work` | 是 | `{ readonly rawPixels: number; readonly filterTapBudget: number; readonly depthCandidateBudget: numb…` |
| `passes` | 是 | `readonly string[]` |
| `graphGeneration` | 否 | `number` |
| `deviceGeneration` | 是 | `number` |
| `failure` | 否 | `{ readonly stage: 'active-graph'; readonly code: 'requested-passes-not-in-active-graph'; readonly r…` |

### StandardBakedDiffuseGi

- **类型**: `interface`
- **签名**: `interface StandardBakedDiffuseGi { gather; volume; resolution }`
- **说明**: Build-time baked irradiance volume (UE precomputed volumetric lightmap, gathered like r.Lumen.IrradianceFieldGather).

| 成员 | 必填 | 类型 |
|---|---|---|
| `gather` | 是 | `'baked'` |
| `volume` | 是 | `string` |
| `resolution` | 是 | `'full' \| 'half'` |

### StandardCardCapture

- **类型**: `interface`
- **签名**: `interface StandardCardCapture { resolution; maxCaptureBytes; budget; radiosity? }`
- **说明**: Native Card capture: per-Card texel resolution, total atlas byte budget and the atlas tiles captured (and, in the irradiance field, re-lit) per frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `maxCaptureBytes` | 是 | `number` |
| `budget` | 是 | `number` |
| `radiosity` | 否 | `{ readonly probeSpacing: 4 \| 8; readonly hemisphereResolution: 3 \| 4; readonly updateFactor: 64 \| 1…` |

### StandardClusterTransportInspection

- **类型**: `interface`
- **签名**: `interface StandardClusterTransportInspection { renderPath; transport; producer; requested; admitted; droppedLocalLights; clusterEntryCapK; droppedClusterEntries, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderPath` | 是 | `'forward' \| 'deferred'` |
| `transport` | 是 | `StandardClusterTransport['kind']` |
| `producer` | 是 | `StandardClusterTransport['producer']` |
| `requested` | 是 | `StandardClusterTransport['requestedLightCount']` |
| `admitted` | 是 | `StandardClusterTransport['admittedLightCount']` |
| `droppedLocalLights` | 是 | `number` |
| `clusterEntryCapK` | 是 | `number \| null` |
| `droppedClusterEntries` | 是 | `number` |
| `shadowed` | 是 | `number` |
| `maxLights` | 是 | `number` |
| `indexCount` | 是 | `StandardClusterTransport['membershipEntryCount']` |
| `occupied` | 是 | `StandardClusterTransport['occupiedClusterCount']` |
| `clusterGridBytes` | 是 | `number` |
| `lightIndexListBytes` | 是 | `number` |
| `lightDataBytes` | 是 | `number` |
| `lightBoundsBytes` | 是 | `number` |
| `grid` | 是 | `StandardClusterTransport['layout']['grid']` |
| `lightsPerCluster` | 否 | `ClusterOccupancyReport` |
| `ambientOcclusion` | 是 | `StandardAmbientOcclusionInspection` |

### StandardDiffuseGi

- **类型**: `type`
- **签名**: `type StandardDiffuseGi = | StandardExactDiffuseGi | StandardIrradianceFieldGi | StandardScreenProbeGi | StandardBakedDiffuseGi`
- **说明**: Diffuse GI gather selector; every lane shares the single additive composite.

### StandardExactDiffuseGi

- **类型**: `interface`
- **签名**: `interface StandardExactDiffuseGi { gather; maxBounces; seed; reconstruction? }`
- **说明**: Bounded exact-query diffuse reference lane, before cache/gather reconstruction.

| 成员 | 必填 | 类型 |
|---|---|---|
| `gather` | 是 | `'exact'` |
| `maxBounces` | 是 | `number` |
| `seed` | 是 | `number` |
| `reconstruction` | 否 | `'spatial' \| 'temporal' \| 'combined'` |

### StandardGlobalSdfRegion

- **类型**: `interface`
- **签名**: `interface StandardGlobalSdfRegion { grid; maxInstances; maxFieldBytes }`
- **说明**: One frozen Global SDF region: grid, admission budgets and traversal limits.

| 成员 | 必填 | 类型 |
|---|---|---|
| `grid` | 是 | `GlobalSdfGrid` |
| `maxInstances` | 是 | `number` |
| `maxFieldBytes` | 是 | `number` |

### StandardIrradianceField

- **类型**: `interface`
- **签名**: `interface StandardIrradianceField { hardwareRayTracing?; hardwareRayTracedShadows?; region; probeSpacing; raysPerProbe; probeBudget; hysteresis; cards, … (+3) }`
- **说明**: Lumen-Lite style world irradiance field (UE r.Lumen.IrradianceFieldGather).

| 成员 | 必填 | 类型 |
|---|---|---|
| `hardwareRayTracing` | 否 | `boolean` |
| `hardwareRayTracedShadows` | 否 | `boolean \| HwrtDirectionalShadowOptions` |
| `region` | 是 | `StandardGlobalSdfRegion` |
| `probeSpacing` | 是 | `number` |
| `raysPerProbe` | 是 | `number` |
| `probeBudget` | 是 | `number` |
| `hysteresis` | 是 | `number` |
| `cards` | 是 | `StandardCardCapture` |
| `resolution` | 是 | `'full' \| 'half'` |
| `radiosity` | 是 | `boolean` |
| `clipmap` | 否 | `StandardProbeClipmap` |

### StandardIrradianceFieldGi

- **类型**: `interface`
- **签名**: `interface StandardIrradianceFieldGi { gather; field }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gather` | 是 | `'irradiance-field'` |
| `field` | 是 | `StandardIrradianceField` |

### StandardLightingInspection

- **类型**: `type`
- **签名**: `type StandardLightingInspection = | StandardClusterTransportInspection | StandardNoLocalLightingInspection`

### StandardLutFailure

- **类型**: `interface`
- **签名**: `interface StandardLutFailure { code; expected; hint; detail }`
- **说明**: Bounded preparation failure retained for recovery and detached inspection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, number \| string \| boolean>>` |

### StandardLutState

- **类型**: `interface`
- **签名**: `interface StandardLutState { resident; lastKnownGood; sourceKey; targetGeneration; deviceEpoch; recentFailure?; reset; receipt }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resident` | 是 | `string \| null` |
| `lastKnownGood` | 是 | `string \| null` |
| `sourceKey` | 是 | `string \| null` |
| `targetGeneration` | 是 | `number` |
| `deviceEpoch` | 是 | `number` |
| `recentFailure` | 否 | `StandardLutFailure` |
| `reset` | 是 | `readonly StandardLutResetReason[]` |
| `receipt` | 是 | `Readonly<{ frameId: number; committed: boolean }>` |

### StandardNoLocalLightingInspection

- **类型**: `interface`
- **签名**: `interface StandardNoLocalLightingInspection { renderPath; transport; producer; requested; admitted; droppedLocalLights; clusterEntryCapK; droppedClusterEntries, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderPath` | 是 | `'forward' \| 'deferred'` |
| `transport` | 是 | `'not-required'` |
| `producer` | 是 | `'none'` |
| `requested` | 是 | `0` |
| `admitted` | 是 | `0` |
| `droppedLocalLights` | 是 | `0` |
| `clusterEntryCapK` | 是 | `null` |
| `droppedClusterEntries` | 是 | `0` |
| `shadowed` | 是 | `0` |
| `maxLights` | 是 | `number` |
| `indexCount` | 是 | `0` |
| `occupied` | 是 | `0` |
| `clusterGridBytes` | 是 | `0` |
| `lightIndexListBytes` | 是 | `0` |
| `lightDataBytes` | 是 | `0` |
| `lightBoundsBytes` | 是 | `0` |
| `grid` | 是 | `StandardTopologyInputValue['prepared']['layout']['grid']` |
| `ambientOcclusion` | 是 | `StandardAmbientOcclusionInspection` |

### StandardProbeClipmap

- **类型**: `interface`
- **签名**: `interface StandardProbeClipmap { levels; dimensions }`
- **说明**: Nested probe windows centred on the camera (UE Lumen radiance-cache clipmaps).

| 成员 | 必填 | 类型 |
|---|---|---|
| `levels` | 是 | `number` |
| `dimensions` | 是 | `readonly [number, number, number]` |

### StandardProbeGlobal

- **类型**: `interface`
- **签名**: `interface StandardProbeGlobal { rayResolution; tMax; cards? }`
- **说明**: One frozen region and a bounded diagnostic query, independent of diffuse GI.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rayResolution` | 是 | `number` |
| `tMax` | 是 | `number` |
| `cards` | 否 | `StandardCardCapture` |

### StandardProbePlacement

- **类型**: `interface`
- **签名**: `interface StandardProbePlacement { seeds; global? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seeds` | 是 | `readonly StandardProbePlacementSeed[]` |
| `global` | 否 | `StandardProbeGlobal` |

### StandardProbePlacementSeed

- **类型**: `interface`
- **签名**: `interface StandardProbePlacementSeed { id; generation; position; cellSize; traced }`
- **说明**: Explicit bounded placement inputs; traced is eligibility supplied by the caller.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `generation` | 是 | `number` |
| `position` | 是 | `readonly [number, number, number]` |
| `cellSize` | 是 | `number` |
| `traced` | 是 | `boolean` |

### StandardScreenProbeGi

- **类型**: `interface`
- **签名**: `interface StandardScreenProbeGi { gather; probes; field; softwareTracing? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gather` | 是 | `'screen-probe'` |
| `probes` | 是 | `StandardScreenProbes` |
| `field` | 是 | `StandardIrradianceField` |
| `softwareTracing` | 否 | `MeshDfApproxPolicy & { readonly nearDistance: number }` |

### StandardScreenProbes

- **类型**: `interface`
- **签名**: `interface StandardScreenProbes { downsample; adaptiveFraction; adaptiveCandidates?; importance; screenTrace; filterPasses; irradiance?; integration?, … (+5) }`
- **说明**: Screen Probe gather (UE r.Lumen.ScreenProbeGather).

| 成员 | 必填 | 类型 |
|---|---|---|
| `downsample` | 是 | `4 \| 8 \| 16 \| 32` |
| `adaptiveFraction` | 是 | `number` |
| `adaptiveCandidates` | 否 | `4 \| 8 \| 16` |
| `importance` | 是 | `'uniform' \| 'brdf'` |
| `screenTrace` | 是 | `{ readonly maxSteps: number; readonly thickness: number }` |
| `filterPasses` | 是 | `number` |
| `irradiance` | 否 | `'probe-octahedral' \| 'probe-sh3'` |
| `integration` | 否 | `'screen-space'` |
| `interpolation` | 否 | `'stochastic'` |
| `shortRangeAo` | 是 | `number` |
| `shortRangeAoMode` | 否 | `'half-scalar' \| 'full-bent'` |
| `maxFrames` | 是 | `number` |
| `history` | 否 | `{ readonly probe?: boolean; readonly pixel?: boolean; readonly screen?: boolean; }` |

### StandardVolumetricFogProfile

- **类型**: `interface`
- **签名**: `interface StandardVolumetricFogProfile { quality; depth; tileSize }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `quality` | 是 | `StandardVolumetricFogQuality` |
| `depth` | 是 | `48 \| 64` |
| `tileSize` | 是 | `4 \| 16` |

### StandardVolumetricFogQuality

- **类型**: `type`
- **签名**: `type StandardVolumetricFogQuality = 'low' | 'high'`

### StereoCamera

- **类型**: `component`
- **签名**: `Component<"StereoCamera", { readonly eyeSeparation: "f32"; readonly convergence: "f32"; readonly layout: "enum"; readonly swapEyes: "bool"; }>`
- **说明**: Non-XR stereo output for a perspective Camera.

### StereoCameraData

- **类型**: `type`
- **签名**: `type StereoCameraData = ShapeOf<SchemaOf<typeof StereoCamera>>`

### StereoCameraInvalidError

- **类型**: `class`
- **签名**: `class StereoCameraInvalidError`

### StereoCameraInvalidField

- **类型**: `type`
- **签名**: `type StereoCameraInvalidField = | 'eyeSeparation' | 'convergence' | 'layout' | 'projection' | 'target' | 'planarReflection'`
- **说明**: The StereoCamera or Camera fact rejected by `stereo-camera-invalid`.

### StereoEye

- **类型**: `type`
- **签名**: `type StereoEye = 'left' | 'right'`
- **说明**: Closed eye identity of a derived stereo view.

### StereoLayout

- **类型**: `type`
- **签名**: `type StereoLayout = keyof typeof StereoLayoutValue`
- **说明**: How the two eye pictures share the camera's CameraView rectangle.

### stereoLayoutFromU32

- **类型**: `function`
- **签名**: `(value: number) => StereoLayout | undefined`

### StereoLayoutValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly 'side-by-side': 0; readonly 'top-bottom': 1; readonly anaglyph: 2; }>`
- **说明**: Numeric labels stored by the StereoCamera layout enum column.

### SubmittedEditorAssistanceFrame

- **类型**: `interface`
- **签名**: `interface SubmittedEditorAssistanceFrame { frameId; deviceGeneration; sourceIdentity; sourceMutationEpoch; revision; views }`
- **说明**: Bounded detached metadata issued only for a submitted assistance frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `sourceIdentity` | 是 | `string` |
| `sourceMutationEpoch` | 是 | `number` |
| `revision` | 是 | `number` |
| `views` | 是 | `readonly { readonly identity: string; readonly width: number; readonly height: number; readonly hit…` |

### SubmittedTerrainHeightRequest

- **类型**: `interface`
- **签名**: `interface SubmittedTerrainHeightRequest { entity; x; z; view?; expectedAsset?; expectedVersion? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `x` | 是 | `number` |
| `z` | 是 | `number` |
| `view` | 否 | `string` |
| `expectedAsset` | 否 | `number` |
| `expectedVersion` | 否 | `number` |

### summarizeMeshMaterialBindings

- **类型**: `function`
- **签名**: `(observations: readonly MeshMaterialBindingObservation[]) => MeshMaterialBindingSummary`
- **说明**: Recompute bounded readiness/resource counts from retained observations.

### summarizeSkyGpuPassTiming

- **类型**: `function`
- **签名**: `(frame: GpuPassTimingFrame) => SkyGpuPassTimingSummary`
- **说明**: Union the recorded Standard view intervals for physical sky, clouds and enabled fog in this receipt.

### SunCardinalityError

- **类型**: `class`
- **签名**: `class SunCardinalityError`

### SurfaceAlphaMode

- **类型**: `type`
- **签名**: `type SurfaceAlphaMode = 'premultiplied' | 'opaque'`
- **说明**: How the page composites the canvas.

### SurfaceDynamicInputFrame

- **类型**: `interface`
- **签名**: `interface SurfaceDynamicInputFrame { page; ranges?; projectionRevision; frameTime }`
- **说明**: Renderer input for one frame of a published Surface dynamic page.

| 成员 | 必填 | 类型 |
|---|---|---|
| `page` | 是 | `ReadonlyDynamicInputPage` |
| `ranges` | 否 | `readonly DynamicInputRange[]` |
| `projectionRevision` | 是 | `number` |
| `frameTime` | 是 | `number` |

### SurfaceDynamicInputMemberIdentity

- **类型**: `interface`
- **签名**: `interface SurfaceDynamicInputMemberIdentity { worldIdentity; entityKey; drawItemIndex; instanceOrdinal }`
- **说明**: Stable public address of one admitted Surface draw member.

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `string` |
| `entityKey` | 是 | `number` |
| `drawItemIndex` | 是 | `number` |
| `instanceOrdinal` | 是 | `number` |

### surfaceDynamicInputOf

- **类型**: `function`
- **签名**: `(world: World) => SurfaceDynamicInputFrame | undefined`

### SurfaceGpuCapability

- **类型**: `type`
- **签名**: `type SurfaceGpuCapability = 'compute' | 'storageBuffer' | 'indirectDrawing'`

### SurfaceGpuFallbackReason

- **类型**: `type`
- **签名**: `type SurfaceGpuFallbackReason = SurfaceGpuCapability`

### SurfaceGpuIndirectParameters

- **类型**: `interface`
- **签名**: `interface SurfaceGpuIndirectParameters { sequence; frameId; deviceGeneration; resourceGeneration; viewIdentity; pass; kind; indirectBufferIdentity, … (+6) }`
- **说明**: The five words written by the GPU indirect finalizer, with its owner fence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sequence` | 是 | `number` |
| `frameId` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `resourceGeneration` | 是 | `number \| undefined` |
| `viewIdentity` | 是 | `'main:0'` |
| `pass` | 是 | `MaterialSurfacePassKind` |
| `kind` | 是 | `'draw-indirect' \| 'draw-indexed-indirect'` |
| `indirectBufferIdentity` | 是 | `number` |
| `indirectOffset` | 是 | `number` |
| `count` | 是 | `number` |
| `first` | 是 | `number` |
| `instanceCount` | 是 | `number` |
| `baseVertex` | 是 | `number` |
| `firstInstance` | 是 | `number` |

### SurfaceGpuPassAdmission

- **类型**: `interface`
- **签名**: `interface SurfaceGpuPassAdmission { pass; lane; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `MaterialSurfacePassKind` |
| `lane` | 是 | `'gpu-driven' \| 'direct'` |
| `reason` | 否 | `SurfaceGpuFallbackReason` |

### SurfaceGpuSubmissionAdmission

- **类型**: `interface`
- **签名**: `interface SurfaceGpuSubmissionAdmission { model; lane; passes; deviceGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `model` | 是 | `'single-layer-medium'` |
| `lane` | 是 | `'gpu-driven' \| 'direct'` |
| `passes` | 是 | `readonly [SurfaceGpuPassAdmission, SurfaceGpuPassAdmission]` |
| `deviceGeneration` | 是 | `number` |

### SurfaceGpuSubmissionError

- **类型**: `interface`
- **签名**: `interface SurfaceGpuSubmissionError { code; expected; hint; pass; owner; actual? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `SurfaceGpuSubmissionErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `pass` | 是 | `MaterialSurfacePassKind` |
| `owner` | 是 | `'surface-producer' \| 'render-scene' \| 'render-generation'` |
| `actual` | 否 | `unknown` |

### SurfaceGpuSubmissionErrorCode

- **类型**: `type`
- **签名**: `type SurfaceGpuSubmissionErrorCode = | 'surface-abi-missing' | 'surface-pass-missing' | 'surface-producer-not-ready' | 'surface-generation-stale'`

### SurfaceGpuSubmissionInput

- **类型**: `interface`
- **签名**: `interface SurfaceGpuSubmissionInput { abi; caps; sceneIndexReady; resourcesReady; dynamicInputReady; deviceGeneration; preparedDeviceGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `abi` | 是 | `MaterialProgramAbi` |
| `caps` | 是 | `Pick<RhiCaps, 'compute' \| 'storageBuffer' \| 'indirectDrawing'>` |
| `sceneIndexReady` | 是 | `boolean` |
| `resourcesReady` | 是 | `boolean` |
| `dynamicInputReady` | 是 | `boolean` |
| `deviceGeneration` | 是 | `number` |
| `preparedDeviceGeneration` | 是 | `number` |

### SurfaceMaterialOptions

- **类型**: `type`
- **签名**: `type SurfaceMaterialOptions = | EyeOptions | HairOptions | ThinSheetOptions | ({ readonly shadingModel: 'unlit'; readonly baseColor: MaterialColorInput4 } & UnlitOpts) | ({ readonly shadingModel: 'de…`

### TaaCapsInsufficientError

- **类型**: `class`
- **签名**: `class TaaCapsInsufficientError`

### TemporalInspection

- **类型**: `interface`
- **签名**: `interface TemporalInspection { mode; status; historyAttempt; epoch; viewIdentity; historyValid; resetReason; frameIndex, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `Antialias` |
| `status` | 是 | `'off' \| 'first-frame' \| 'stable' \| 'reset' \| 'aborted'` |
| `historyAttempt` | 是 | `TemporalAttemptState` |
| `epoch` | 是 | `number` |
| `viewIdentity` | 是 | `string` |
| `historyValid` | 是 | `boolean` |
| `resetReason` | 是 | `string \| undefined` |
| `frameIndex` | 是 | `number` |
| `historyBytes` | 是 | `number` |
| `coverage` | 是 | `{ readonly width: number; readonly height: number }` |
| `deviceGeneration` | 是 | `number` |
| `resources` | 是 | `TemporalResourceInspection` |
| `tsr` | 否 | `{ readonly historyScale: 1; readonly layout: 'fp16-guide-fp16-moire-separate-support'; readonly ana…` |

### TemporalInspectionStatus

- **类型**: `type`
- **签名**: `type TemporalInspectionStatus = | 'authored-off' | 'available' | 'capability-unavailable' | 'temporal-degraded'`

### TemporalResourceInspection

- **类型**: `interface`
- **签名**: `interface TemporalResourceInspection { active; candidate; retiring; activeBytes; candidateBytes; retiringBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `active` | 是 | `number` |
| `candidate` | 是 | `number` |
| `retiring` | 是 | `number` |
| `activeBytes` | 是 | `number` |
| `candidateBytes` | 是 | `number` |
| `retiringBytes` | 是 | `number` |

### TemporalView

- **类型**: `interface`
- **签名**: `interface TemporalView { input; historyVersion; mode; jitter; jitterCancellationUv; currentJitterUv; materialTextureMipBias; historyValid, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `input` | 是 | `Readonly<TemporalViewSnapshot>` |
| `historyVersion` | 是 | `number` |
| `mode` | 是 | `'off' \| 'taa' \| 'tsr'` |
| `jitter` | 是 | `readonly [number, number] \| undefined` |
| `jitterCancellationUv` | 是 | `readonly [number, number] \| undefined` |
| `currentJitterUv` | 是 | `readonly [number, number] \| undefined` |
| `materialTextureMipBias` | 是 | `number` |
| `historyValid` | 是 | `boolean` |
| `temporalFrameIndex` | 是 | `number` |
| `currentProjection` | 是 | `'jittered' \| 'unjittered'` |
| `previousProjection` | 是 | `'unjittered'` |
| `historyRequired` | 是 | `boolean` |

### textureMipSkipForQuality

- **类型**: `function`
- **签名**: `(level: RenderQualityLevel, limits?: RenderQualityLimits) => number`

### TextureResidencyError

- **类型**: `class`
- **签名**: `class TextureResidencyError`
- **说明**: Expected failure of explicit residency preparation; no frame has been submitted.

### TextureResidencyFailure

- **类型**: `type`
- **签名**: `type TextureResidencyFailure = | { readonly reason: 'world-not-attached' | 'renderer-not-alive'; readonly textureHandle: number } | { readonly reason: 'invalid-texture' | 'upload-failed'; readonly te…`

### tilemapGeometry

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => MeshAsset | undefined`
- **说明**: Explicit query work shares the accepted component/asset values and draw geometry kernel.

### Tonemap

- **类型**: `type`
- **签名**: `type Tonemap = | 'none' | 'reinhard-extended' | 'reinhard' | 'linear' | 'cineon' | 'aces-filmic' | 'agx' | 'neutral' | 'ue-filmic'`
- **说明**: Tone-mapping mode discriminator literal union (AC-01 narrowing surface; feat-20260519-tonemap-reinhard-mvp / M1).

### TONEMAP_ACES_FILMIC

- **类型**: `const`
- **签名**: `4`
- **说明**: Numeric encoding of the ACES filmic (Narkowicz 2015) tonemap path.

### TONEMAP_AGX

- **类型**: `const`
- **签名**: `5`
- **说明**: Numeric encoding of the AgX (Troy Sobotka / Blender 3.x) tonemap path.

### TONEMAP_CINEON

- **类型**: `const`
- **签名**: `3`
- **说明**: Numeric encoding of the Cineon (Kodak log) tonemap path.

### TONEMAP_LINEAR

- **类型**: `const`
- **签名**: `2`
- **说明**: Numeric encoding of the linear (identity after exposure) tonemap path.

### TONEMAP_NEUTRAL

- **类型**: `const`
- **签名**: `6`
- **说明**: Numeric encoding of the Khronos PBR neutral tonemap path.

### TONEMAP_NONE

- **类型**: `const`
- **签名**: `0`
- **说明**: Numeric encoding of the no-op tonemap path (schema value for `tonemap`).

### TONEMAP_REINHARD

- **类型**: `const`
- **签名**: `7`
- **说明**: Numeric encoding of the Three r184 per-channel Reinhard path.

### TONEMAP_REINHARD_EXTENDED

- **类型**: `const`
- **签名**: `1`
- **说明**: Numeric encoding of the Reinhard-extended tonemap path (schema value for `tonemap`).

### TONEMAP_UE_FILMIC

- **类型**: `const`
- **签名**: `8`
- **说明**: Numeric encoding of the Unreal Filmic tonemap path (Unreal default settings).

### TransmissionInspection

- **类型**: `interface`
- **签名**: `interface TransmissionInspection { activeCount; needsRoughMips; extent; format; mipCount; bytes; copyCount; transmissionDrawCount, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `activeCount` | 是 | `number` |
| `needsRoughMips` | 是 | `boolean` |
| `extent` | 是 | `TransmissionBackdropExtent` |
| `format` | 是 | `string` |
| `mipCount` | 是 | `number` |
| `bytes` | 是 | `number` |
| `copyCount` | 是 | `number` |
| `transmissionDrawCount` | 是 | `number` |
| `fallbackCount` | 是 | `number` |
| `generation` | 是 | `number` |
| `singleLayer` | 是 | `true` |
| `lifecycle` | 是 | `TransmissionLifecycleState` |
| `lastKnownGood` | 是 | `boolean` |
| `recovery` | 是 | `TransmissionRecoveryState` |
| `capability` | 是 | `TransmissionCapabilityVerdict` |

### Transparency

- **类型**: `type`
- **签名**: `type Transparency = 'sorted' | 'weighted-blended'`
- **说明**: How a view composites its transparent draws.

### TRANSPARENCY_SORTED

- **类型**: `const`
- **签名**: `0`
- **说明**: Numeric encoding of sorted transparency (schema value for `transparency`).

### TRANSPARENCY_WEIGHTED_BLENDED

- **类型**: `const`
- **签名**: `1`
- **说明**: Numeric encoding of weighted blended OIT (schema value for `transparency`).

### TransparencyInspection

- **类型**: `interface`
- **签名**: `interface TransparencyInspection { requested; resolved; reason?; capability?; accumulatedDrawCount; sortedDrawCount; ineligible }`
- **说明**: The display view's transparent composition, as `renderer.inspect().transparency`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `Transparency` |
| `resolved` | 是 | `Transparency` |
| `reason` | 否 | `TransparencyViewReason` |
| `capability` | 否 | `'rgba16floatRenderable'` |
| `accumulatedDrawCount` | 是 | `number` |
| `sortedDrawCount` | 是 | `number` |
| `ineligible` | 是 | `Readonly<Record<OitIneligibleReason, number>>` |

### TransparencyViewReason

- **类型**: `type`
- **签名**: `type TransparencyViewReason = 'capability-absent' | 'forward-direct-output'`
- **说明**: Why a view that requested `weighted-blended` resolved to `sorted`.

### validateBarrelDistortionParameters

- **类型**: `function`
- **签名**: `(input: Partial<BarrelDistortionData> | undefined) => Result<BarrelDistortionData, BarrelDistortionInvalidParameterError>`
- **说明**: Validate and detach camera-owned barrel authoring data.

### validateCameraBloom

- **类型**: `function`
- **签名**: `(bloom: number, threshold: number, intensity: number, smoothWidth: number, radius: number) => BloomEnabled`
- **说明**: Validate the complete Camera-owned Bloom contract at the extract boundary.

### validateCameraColorGrading

- **类型**: `function`
- **签名**: `(temperature: number, tint: number, colorLutStrength: number) => void`
- **说明**: Validate the Camera-owned white-balance and LUT authoring fields.

### validateCameraExposure

- **类型**: `function`
- **签名**: `(exposure: CameraExposure) => CameraExposure`
- **说明**: Validate the closed exposure union before it is projected into columns.

### validateDepthOfFieldFrameParams

- **类型**: `function`
- **签名**: `(params: DepthOfFieldParams, input: { readonly outputWidth: number; readonly outputHeight: number; readonly near: number; readonly far: number; }) => Result<void, DepthOfFieldValidationError>`
- **说明**: Validate the values that cross the f32 camera UBO boundary for one frame.

### validateDepthOfFieldParams

- **类型**: `function`
- **签名**: `(input: Partial<DepthOfFieldData> | undefined, camera?: DepthOfFieldCameraInput) => Result<DepthOfFieldParams, DepthOfFieldValidationError>`
- **说明**: Validate and derive one camera DoF declaration at the frame admission seam.

### validateDirection

- **类型**: `function`
- **签名**: `(componentName: "DirectionalLight" | "SpotLight", direction: ArrayLike<number> | undefined) => SpawnLightInvalidBoundsError | null`
- **说明**: feat-20260709 M2 / D-1: shared zero/missing-direction validate for DirectionalLight + SpotLight.

### validateDirectionalLightData

- **类型**: `function`
- **签名**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **说明**: Validate directional-light payloads at the render owner boundary.

### ValidatedVolumetricFog

- **类型**: `type`
- **签名**: `type ValidatedVolumetricFog = VolumetricFogAuthoring`

### validateDynamicGeometryMeshBudget

- **类型**: `function`
- **签名**: `(maxMeshBytes: number) => void`
- **说明**: Shared admission check for lifecycle and renderer construction, before backend allocation.

### validateDynamicResolutionCamera

- **类型**: `function`
- **签名**: `(input: Partial<DynamicResolutionData> | undefined, antialias: Antialias) => Result<DynamicResolutionData | undefined, DynamicResolutionError>`
- **说明**: Validate the Camera companion relationship at the extraction boundary.

### validateDynamicResolutionParameters

- **类型**: `function`
- **签名**: `(input: Partial<DynamicResolutionData> | undefined) => Result<DynamicResolutionData, DynamicResolutionInvalidParameterError>`
- **说明**: Validate one detached DynamicResolution authoring POD before graph work.

### validateIrradianceVolume

- **类型**: `function`
- **签名**: `(value: unknown) => Result<IrradianceVolume, IrradianceVolumeError>`

### validateLightProbeData

- **类型**: `function`
- **签名**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **说明**: Validate the fixed 27-value SH payload and minimum finite radius.

### validateMotionBlurParams

- **类型**: `function`
- **签名**: `(input: Partial<MotionBlurParams> | undefined) => Result<MotionBlurParams, MotionBlurValidationError>`

### validatePointLightShadowData

- **类型**: `function`
- **签名**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **说明**: Validate point-light shadow payloads at the render owner boundary.

### validateRectAreaLightData

- **类型**: `function`
- **签名**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **说明**: Validate rectangular area-light authoring facts before renderer admission.

### validateReflectionProbeInput

- **类型**: `function`
- **签名**: `(input: ReflectionProbeInput) => { readonly ok: true; } | { readonly ok: false; readonly error: ReflectionProbeInvalidInput; }`

### validateRenderProfile

- **类型**: `function`
- **签名**: `(profile: RenderProfile) => string | undefined`

### validateRenderQualityLimits

- **类型**: `function`
- **签名**: `(limits: RenderQualityLimits) => string | undefined`

### validateScreenSpaceReflection

- **类型**: `function`
- **签名**: `(config: ScreenSpaceReflectionData, input: { readonly viewRange: number; }) => Result<ScreenSpaceReflectionData, SsrConfigInvalidError>`
- **说明**: Validate one schema-derived component value against the active view.

### validateSpotLightData

- **类型**: `function`
- **签名**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`
- **说明**: Validate spot-light payloads at the render owner boundary.

### validateVolumetricFog

- **类型**: `function`
- **签名**: `(input: VolumetricFogAuthoring) => Result<ValidatedVolumetricFog, VolumeError>`

### VIEWPORT_OUTPUT_MODES

- **类型**: `const`
- **签名**: `readonly ["lit", "base-color", "world-normal", "geometric-normal", "metallic", "roughness", "material-ao", "screen-ao", "emissive", "depth", "lighting-only", "overview"]`
- **说明**: Closed list of supported viewport output modes.

### ViewportHitRequest

- **类型**: `interface`
- **签名**: `interface ViewportHitRequest { x; y; width; height; afterFrameId; worldIdentity; deviceGeneration }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `afterFrameId` | 是 | `number` |
| `worldIdentity` | 是 | `string` |
| `deviceGeneration` | 是 | `number` |

### ViewportHitResult

- **类型**: `type`
- **签名**: `type ViewportHitResult = | ({ readonly kind: 'hit'; readonly entity: number } & SampledViewportHit) | ({ readonly kind: 'miss'; readonly entity: null } & SampledViewportHit) | { readonly kind: 'unava…`

### ViewportOutputCaveat

- **类型**: `type`
- **签名**: `type ViewportOutputCaveat = | 'forward-only-omitted' | 'msaa-suspended-for-gbuffer' | 'roughness-includes-specular-aa' | 'screen-ao-disabled' | 'geometric-normal-unavailable-in-compact-gbuffer'`

### ViewportOutputExtension

- **类型**: `interface`
- **签名**: `interface ViewportOutputExtension { kind; getMode; setMode; resolveView; addLightingOnlyOverridePass; addVisualizerPass }`
- **说明**: Optional, tree-shakeable viewport debug-visualization extension.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'viewport-output-extension/1'` |
| `getMode` | 是 | `() => ViewportOutputMode` |
| `setMode` | 是 | `(mode: ViewportOutputMode) => void` |
| `resolveView` | 是 | `(input: ViewportOutputResolveInput) => ViewportOutputResolution` |
| `addLightingOnlyOverridePass` | 是 | `(graph: RenderGraphBuilder<RenderPipelineFrame>, input: ViewportOutputLightingOn…) => Result<void, RenderGraphError>` |
| `addVisualizerPass` | 是 | `(graph: RenderGraphBuilder<RenderPipelineFrame>, input: ViewportOutputVisualizer…) => Result<void, RenderGraphError>` |

### ViewportOutputInspection

- **类型**: `interface`
- **签名**: `interface ViewportOutputInspection { enabled; requestedMode; effectiveMode; activePath; unavailableReason?; caveats }`
- **说明**: Detached inspection snapshot for `Renderer.inspect().viewportOutput`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `requestedMode` | 是 | `ViewportOutputMode` |
| `effectiveMode` | 是 | `ViewportOutputMode` |
| `activePath` | 是 | `'native' \| 'gbuffer-visualizer' \| 'unavailable'` |
| `unavailableReason` | 否 | `ViewportOutputUnavailableReason \| undefined` |
| `caveats` | 是 | `readonly ViewportOutputCaveat[]` |

### ViewportOutputMode

- **类型**: `type`
- **签名**: `type ViewportOutputMode = (typeof VIEWPORT_OUTPUT_MODES)[number]`

### ViewportOutputResolution

- **类型**: `interface`
- **签名**: `interface ViewportOutputResolution { topologyBucket?; suspendMsaa; suspendTemporalAa }`
- **说明**: Per-view resolution emitted by an installed viewport output extension.

| 成员 | 必填 | 类型 |
|---|---|---|
| `topologyBucket` | 否 | `ViewportOutputTopologyBucket \| undefined` |
| `suspendMsaa` | 是 | `boolean` |
| `suspendTemporalAa` | 是 | `boolean` |

### ViewportOutputTopologyBucket

- **类型**: `type`
- **签名**: `type ViewportOutputTopologyBucket = | 'surface-only' | 'surface-with-ao' | 'lighting-only' | 'overview'`
- **说明**: Distinct RenderGraph topology buckets used by non-lit viewport modes.

### ViewportOutputUnavailableReason

- **类型**: `type`
- **签名**: `type ViewportOutputUnavailableReason = | 'extension-not-installed' | 'device-lacks-gbuffer' | 'mode-unsupported'`

### Visibility

- **类型**: `component`
- **签名**: `Component<"Visibility", { readonly state: "enum"; }>`
- **说明**: Author intent for render participation.

### VisibilityResolution

- **类型**: `interface`
- **签名**: `interface VisibilityResolution { intent; effective; source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `intent` | 是 | `VisibilityState` |
| `effective` | 是 | `'hidden' \| 'visible'` |
| `source` | 是 | `VisibilitySource` |

### VisibilitySnapshot

- **类型**: `interface`
- **签名**: `interface VisibilitySnapshot { diagnostics; hasAnyIntent; hasAnyHiddenIntent; get; effective }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `diagnostics` | 是 | `readonly SceneHierarchyDiagnostic[]` |
| `hasAnyIntent` | 是 | `boolean` |
| `hasAnyHiddenIntent` | 是 | `boolean` |
| `get` | 是 | `(entity: EntityHandle) => VisibilityResolution \| undefined` |
| `effective` | 是 | `(entity: EntityHandle) => 'hidden' \| 'visible'` |

### VisibilityState

- **类型**: `type`
- **签名**: `type VisibilityState = keyof typeof VisibilityStateValue`
- **说明**: Author visibility intent accepted by the Visibility component.

### visibilityStateFromU32

- **类型**: `function`
- **签名**: `(value: number) => VisibilityState | undefined`
- **说明**: Decode the stored u32 without treating an unknown value as a valid state.

### VisibilityStateValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly inherited: 0; readonly hidden: 1; readonly visible: 2; }>`
- **说明**: Numeric labels stored by the public Visibility enum field.

### VisibleSurfaceIdentity

- **类型**: `interface`
- **签名**: `interface VisibleSurfaceIdentity { slot; generation; entityKey; instanceOrdinal; instanceGeneration; drawItemIndex; materialHandle; assetHandle, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `number` |
| `generation` | 是 | `number` |
| `entityKey` | 是 | `number` |
| `instanceOrdinal` | 是 | `number` |
| `instanceGeneration` | 是 | `number` |
| `drawItemIndex` | 是 | `number` |
| `materialHandle` | 是 | `number` |
| `assetHandle` | 是 | `number` |
| `indexed` | 是 | `boolean` |
| `firstElement` | 是 | `number` |
| `baseVertex` | 是 | `number` |

### VolumeBounds

- **类型**: `interface`
- **签名**: `interface VolumeBounds { min; max }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `min` | 是 | `readonly [number, number, number]` |
| `max` | 是 | `readonly [number, number, number]` |

### VolumeConsumer

- **类型**: `type`
- **签名**: `type VolumeConsumer = 'opaque' | 'transparent' | 'sprite' | 'vfx' | 'custom'`

### VolumeDensityBinding

- **类型**: `interface`
- **签名**: `interface VolumeDensityBinding { guid; generation; shape; format; colorSpace? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `generation` | 是 | `number` |
| `shape` | 是 | `{ readonly viewDimension: '2d' \| '2d-array' \| '3d'; readonly extent: { readonly width: number; read…` |
| `format` | 是 | `string` |
| `colorSpace` | 否 | `'linear' \| 'srgb'` |

### VolumeOwnerBudgetExceededDetail

- **类型**: `interface`
- **签名**: `interface VolumeOwnerBudgetExceededDetail { ownerCount; budget; dropped }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ownerCount` | 是 | `number` |
| `budget` | 是 | `number` |
| `dropped` | 是 | `readonly number[]` |

### VolumeOwnerBudgetExceededError

- **类型**: `class`
- **签名**: `class VolumeOwnerBudgetExceededError`
- **说明**: Warning: more local volumes than one view integrates.

### VolumetricCloudLayer

- **类型**: `component`
- **签名**: `Component<"VolumetricCloudLayer", { readonly material: "asset<cloud-material>"; readonly materialInstance: "asset<cloud-material-instance>"; readonly enabled: "bool"; readonly bottomMeters: "f32"; re…`
- **说明**: One cooked cloud layer; lengths are meters and extinction is inverse meters.

### VolumetricCloudLayerData

- **类型**: `type`
- **签名**: `type VolumetricCloudLayerData = ShapeOf<SchemaOf<typeof VolumetricCloudLayer>>`

### VolumetricFog

- **类型**: `component`
- **签名**: `Component<"VolumetricFog", { readonly light: "entity"; readonly spotLight: "entity"; readonly density: "asset<texture>"; readonly generatedDensity: "asset<gpu-texture>"; readonly boundsMin: "array<f3…`

### VolumetricFogAuthoring

- **类型**: `interface`
- **签名**: `interface VolumetricFogAuthoring { light; spotLight?; density?; bounds; extinction; albedo; emission; anisotropy, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `light` | 是 | `EntityHandle` |
| `spotLight` | 否 | `EntityHandle` |
| `density` | 否 | `VolumeDensityBinding` |
| `bounds` | 是 | `VolumeBounds` |
| `extinction` | 是 | `readonly [number, number, number]` |
| `albedo` | 是 | `readonly [number, number, number]` |
| `emission` | 是 | `readonly [number, number, number]` |
| `anisotropy` | 是 | `number` |
| `maxDistance` | 是 | `number` |
| `sampling` | 否 | `VolumetricFogSampling` |

### VolumetricFogExtract

- **类型**: `type`
- **签名**: `type VolumetricFogExtract = | { readonly status: 'off' } | { readonly status: 'available'; readonly fogs: readonly ValidatedVolumetricFog[]; readonly kept: readonly number[]; readonly budget?: Volume…`

### volumetricFogImportance

- **类型**: `function`
- **签名**: `(bounds: VolumetricFogAuthoring["bounds"], eye: ArrayLike<number>) => number`
- **说明**: Screen contribution of a box seen from `eye`: its bounding radius squared over the squared distance to the box plus that radius, in (0, 1].

### VolumetricFogInspection

- **类型**: `interface`
- **签名**: `interface VolumetricFogInspection { ownerCount; status; resourceStage; guid; generation; digest; candidateGeneration; candidateDigest, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ownerCount` | 是 | `number` |
| `status` | 是 | `VolumetricFogInspectionStatus` |
| `resourceStage` | 是 | `VolumetricFogResourceStage` |
| `guid` | 是 | `string \| undefined` |
| `generation` | 是 | `number \| undefined` |
| `digest` | 是 | `string \| undefined` |
| `candidateGeneration` | 是 | `number \| undefined` |
| `candidateDigest` | 是 | `string \| undefined` |
| `lkgGeneration` | 是 | `number \| undefined` |
| `candidateFailure` | 是 | `VolumeRecoveryState['candidateFailure']` |
| `deviceEpoch` | 是 | `number` |
| `format` | 是 | `TextureFormat \| undefined` |
| `passCount` | 是 | `number` |
| `sampleCount` | 是 | `number` |
| `memoryBytes` | 是 | `number` |
| `resourceFacts` | 是 | `VolumetricFogResourceFacts \| undefined` |
| `selectedLight` | 是 | `VolumeSelectedLightFacts \| undefined` |
| `candidateSelectedLight` | 是 | `VolumeSelectedLightFacts \| undefined` |

### VolumetricFogInspectionInput

- **类型**: `interface`
- **签名**: `interface VolumetricFogInspectionInput { authored; capability; degraded?; recovery?; acceptedDigest?; format?; passCount?; sampleCount?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `authored` | 是 | `boolean` |
| `capability` | 是 | `'available' \| 'unavailable'` |
| `degraded` | 否 | `boolean` |
| `recovery` | 否 | `VolumeRecoveryState` |
| `acceptedDigest` | 否 | `string` |
| `format` | 否 | `TextureFormat` |
| `passCount` | 否 | `number` |
| `sampleCount` | 否 | `number` |
| `memoryBytes` | 否 | `number` |
| `resourceFacts` | 否 | `VolumetricFogResourceFacts` |

### VolumetricFogInspectionStatus

- **类型**: `type`
- **签名**: `type VolumetricFogInspectionStatus = 'off' | 'available' | 'unavailable' | 'degraded'`

### VolumetricFogLightKind

- **类型**: `type`
- **签名**: `type VolumetricFogLightKind = 'directional' | 'point' | 'spot'`

### VolumetricFogLightPairResolution

- **类型**: `type`
- **签名**: `type VolumetricFogLightPairResolution = | { readonly status: 'available'; readonly mode: 'point-spot'; readonly point: EntityHandle; readonly spot: EntityHandle; } | { readonly status: 'unresolved'; …`

### VolumetricFogLightResolution

- **类型**: `type`
- **签名**: `type VolumetricFogLightResolution = | { readonly status: 'available'; readonly entity: EntityHandle; readonly kind: VolumetricFogLightKind; } | { readonly status: 'unresolved'; readonly reason: 'miss…`

### VolumetricFogResourceStage

- **类型**: `type`
- **签名**: `type VolumetricFogResourceStage = 'none' | 'candidate' | 'accepted' | 'lkg' | 'recovering'`

### VolumetricFogSamplingValue

- **类型**: `const`
- **签名**: `{ readonly noise: 0; readonly density: 1; readonly densityAlbedo: 2; readonly uniform: 3; }`
- **说明**: `uniform` is a constant unit density inside `bounds`, scaled by `extinction`; it needs no density texture.

### WATER_ADVANCED_FEATURE_IDENTITY

- **类型**: `const`
- **签名**: `"water-advanced-producer"`

### WaterFluidFeatureOptions

- **类型**: `interface`
- **签名**: `interface WaterFluidFeatureOptions { contactFoam? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `contactFoam` | 否 | `WaterFluidFoamOptions` |

### WaterFluidFoamOptions

- **类型**: `interface`
- **签名**: `interface WaterFluidFoamOptions { resolution; decayPerSecond; strengthPerMps; maximumEventAgeSeconds? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolution` | 是 | `number` |
| `decayPerSecond` | 是 | `number` |
| `strengthPerMps` | 是 | `number` |
| `maximumEventAgeSeconds` | 否 | `number` |

### waterGerstnerSurfaceBindings

- **类型**: `function`
- **签名**: `(options: { readonly name: string; readonly program: string; readonly viewIdentity: string; readonly source: WaterGerstnerSurfaceSource; readonly contract: RenderFeatureMaterialShaderContract; }) => …`
- **说明**: Public declarative binding: the receiver supplies current resources and time.

### waterInfoDescriptorRow

- **类型**: `function`
- **签名**: `(feature: object, viewIdentity: string, frameGeneration: number, deviceGeneration: number, ownerKey: string) => WaterInfoDescriptorRow | undefined`
- **说明**: The material extractor asks for rows by World-qualified owner, never by GUID alone.

### WaterInfoDescriptorRow

- **类型**: `interface`
- **签名**: `interface WaterInfoDescriptorRow { ownerKey; worldId; worldIdentity; bodyGuid; bodyGeneration; outputGeneration; zoneGuid; zoneGeneration, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ownerKey` | 是 | `string` |
| `worldId` | 是 | `number` |
| `worldIdentity` | 是 | `string` |
| `bodyGuid` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `outputGeneration` | 是 | `number` |
| `zoneGuid` | 是 | `string` |
| `zoneGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `frameGeneration` | 是 | `number` |
| `targetName` | 是 | `string` |
| `targetFormat` | 是 | `'rgba16float' \| 'rgba32float'` |
| `slice` | 是 | `number` |
| `descriptor` | 是 | `Uint8Array` |
| `context` | 是 | `WaterInfoContext` |

### waterInfoFramePublication

- **类型**: `function`
- **签名**: `(feature: object, viewIdentity: string, frameGeneration: number, deviceGeneration: number) => WaterInfoFramePublication | undefined`
- **说明**: Public read returns a detached publication so callers cannot mutate retained frame state.

### WaterInfoFramePublication

- **类型**: `interface`
- **签名**: `interface WaterInfoFramePublication { viewIdentity; frameGeneration; deviceGeneration; graphResourceVersion; targets; rows; waterInfoAvailability; waveBodies, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewIdentity` | 是 | `string` |
| `frameGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `graphResourceVersion` | 是 | `string` |
| `targets` | 是 | `readonly Readonly<{ targetName: string; targetFormat: 'rgba16float' \| 'rgba32float'; bank: 0 \| 1; e…` |
| `rows` | 是 | `ReadonlyMap<string, WaterInfoDescriptorRow>` |
| `waterInfoAvailability` | 是 | `ReadonlyMap<string, WaterInfoSourceAvailability>` |
| `waveBodies` | 是 | `readonly WaterWaveUploadBody[]` |
| `waveUploadPlan` | 是 | `WaterWaveUploadPlan` |
| `bindingSnapshots` | 否 | `readonly WaterInfoBindingSnapshot[]` |
| `gpuMeshes` | 否 | `readonly WaterGpuMeshZone[]` |

### WaterRenderCapabilities

- **类型**: `type`
- **签名**: `type WaterRenderCapabilities = ReturnType<typeof inspectWaterRenderCapabilities>`

### WaterRenderGraphInspection

- **类型**: `interface`
- **签名**: `interface WaterRenderGraphInspection { generation; passes; resources; shared?; waterInfo? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `passes` | 是 | `CompiledRenderGraphInfo['passes']` |
| `resources` | 是 | `CompiledRenderGraphInfo['resources']` |
| `shared` | 否 | `Readonly<{ frameId: number; deviceGeneration: number; graph: WaterRenderGraphInspection; }>` |
| `waterInfo` | 否 | `readonly WaterInfoPublicationInspection[]` |

### WEBGPU_MIN_SAMPLED_TEXTURES_PER_SHADER_STAGE

- **类型**: `const`
- **签名**: `16`
- **说明**: WebGPU's guaranteed `maxSampledTexturesPerShaderStage`: the portable authoring budget.

### withClipping

- **类型**: `function`
- **签名**: `(material: MaterialAsset, options: ClippingOptions) => MaterialAsset`
- **说明**: Declare public clipping once on a root; children can override these ordinary values.

### zeroSsrAdmissionWork

- **类型**: `function`
- **签名**: `() => SsrAdmissionWork`
