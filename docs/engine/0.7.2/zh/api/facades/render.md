# @forgeax/engine/render

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 437 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render';
```

## 导出符号

### admitPointsLines

- **类型**: `function`
- **签名**: `(input: PointsLinesAdmissionInput) => Result<PointsLinesAdmission, PointsLinesAdmissionError>`

### AMBIENT_OCCLUSION_INHERIT

- **类型**: `const`
- **签名**: `-1`

### AMBIENT_OCCLUSION_QUALITY_HIGH

- **类型**: `const`
- **签名**: `100`

### AmbientOcclusion

- **类型**: `component`
- **签名**: `Component<"AmbientOcclusion", { readonly enabled: "bool"; readonly radius: "f32"; readonly bias: "f32"; readonly intensity: "f32"; readonly power: "f32"; readonly fadeDistance: "f32"; readonly fadeRa…`

### AmbientOcclusionData

- **类型**: `type`
- **签名**: `type AmbientOcclusionData = ShapeOf<SchemaOf<typeof AmbientOcclusion>>`

### AndroidBackendPolicy

- **类型**: `type`
- **签名**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`

### Antialias

- **类型**: `type`
- **签名**: `type Antialias = 'none' | 'fxaa' | 'msaa' | 'msaa-fxaa' | 'taa' | 'smaa' | 'tsr'`

### ANTIALIAS_FXAA

- **类型**: `const`
- **签名**: `1`

### ANTIALIAS_MSAA

- **类型**: `const`
- **签名**: `2`

### ANTIALIAS_MSAA_FXAA

- **类型**: `const`
- **签名**: `6`

### ANTIALIAS_NONE

- **类型**: `const`
- **签名**: `0`

### ANTIALIAS_SMAA

- **类型**: `const`
- **签名**: `4`

### ANTIALIAS_TAA

- **类型**: `const`
- **签名**: `3`

### ANTIALIAS_TSR

- **类型**: `const`
- **签名**: `5`

### appliedOutputColorSpace

- **类型**: `function`
- **签名**: `(colorSpace: OutputColorSpace) => OutputColorSpaceReport`

### AsymmetricFovTangents

- **类型**: `type`
- **签名**: `type AsymmetricFovTangents = Readonly< Record<'tanLeft' | 'tanRight' | 'tanUp' | 'tanDown', number> >`

### asymmetricPerspectiveReverseZ

- **类型**: `function`
- **签名**: `<TMat extends Float32Array>(out: TMat, fov: AsymmetricFovTangents, near: number, far: number) => TMat`

### Atmosphere

- **类型**: `component`
- **签名**: `Component<"Atmosphere", { readonly backgroundOnly: "bool"; readonly planetRadius: "f32"; readonly atmosphereHeight: "f32"; readonly rayleighScattering: "array<f32, 3>"; readonly rayleighScaleHeight: …`

### auditFullSceneFrameSequence

- **类型**: `function`
- **签名**: `(frames: readonly FullSceneFrameAuditInput[]) => FullSceneSequenceAuditResult`

### BakeDataKey

- **类型**: `interface`
- **签名**: `interface BakeDataKey {  }`

### BakeDataRecord

- **类型**: `interface`
- **签名**: `interface BakeDataRecord {  }`

### BakeDataResolution

- **类型**: `interface`
- **签名**: `interface BakeDataResolution {  }`

### BakeDataStaleDiagnostic

- **类型**: `interface`
- **签名**: `interface BakeDataStaleDiagnostic {  }`

### bakeFingerprint

- **类型**: `const`
- **签名**: `(input: BakeFingerprintInput) => string`

### BakeFingerprintInput

- **类型**: `interface`
- **签名**: `interface BakeFingerprintInput {  }`

### BLOOM_DISABLED

- **类型**: `const`
- **签名**: `0`

### BLOOM_ENABLED

- **类型**: `const`
- **签名**: `1`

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

### BloomQuality

- **类型**: `type`
- **签名**: `type BloomQuality = | typeof BLOOM_QUALITY_LOW | typeof BLOOM_QUALITY_MEDIUM | typeof BLOOM_QUALITY_HIGH`

### buildCubeCameraFaceViews

- **类型**: `function`
- **签名**: `<TMat extends Float32Array = Float32Array<ArrayBufferLike>, TVec extends ArrayLike<number> = ArrayLike<number>>(input: CubeCameraFaceViewInput<TVec>) => CubeCameraFaceView<TMat, TVec>[]`

### Camera

- **类型**: `component`
- **签名**: `Component<"Camera", { readonly cullMask: "f64"; readonly orderOpaqueByLayer: "bool"; readonly fov: "f32"; readonly aspect: "f32"; readonly near: "f32"; readonly far: "f32"; readonly projection: "f32"…`

### CAMERA_BLOOM_INTENSITY_MAX

- **类型**: `const`
- **签名**: `8`

### CAMERA_BLOOM_INTENSITY_MIN

- **类型**: `const`
- **签名**: `0`

### CAMERA_BLOOM_RADIUS_MAX

- **类型**: `const`
- **签名**: `1`

### CAMERA_BLOOM_RADIUS_MIN

- **类型**: `const`
- **签名**: `0`

### CAMERA_BLOOM_SMOOTH_WIDTH_MAX

- **类型**: `const`
- **签名**: `1`

### CAMERA_BLOOM_SMOOTH_WIDTH_MIN

- **类型**: `const`
- **签名**: `0`

### CAMERA_BLOOM_THRESHOLD_MAX

- **类型**: `const`
- **签名**: `65504`

### CAMERA_BLOOM_THRESHOLD_MIN

- **类型**: `const`
- **签名**: `-1`

### CAMERA_EXPOSURE_MODE_AUTO

- **类型**: `const`
- **签名**: `1`

### CAMERA_EXPOSURE_MODE_AUTO_UE

- **类型**: `const`
- **签名**: `2`

### CAMERA_EXPOSURE_MODE_MANUAL

- **类型**: `const`
- **签名**: `0`

### CAMERA_PROJECTION_ASYMMETRIC_FOV

- **类型**: `const`
- **签名**: `2`

### CAMERA_PROJECTION_ORTHOGRAPHIC

- **类型**: `const`
- **签名**: `1`

### CAMERA_PROJECTION_PERSPECTIVE

- **类型**: `const`
- **签名**: `0`

### CAMERA_TEMPERATURE_MAX

- **类型**: `const`
- **签名**: `40000`

### CAMERA_TEMPERATURE_MIN

- **类型**: `const`
- **签名**: `1000`

### CAMERA_TINT_MAX

- **类型**: `const`
- **签名**: `1`

### CAMERA_TINT_MIN

- **类型**: `const`
- **签名**: `-1`

### CameraData

- **类型**: `type`
- **签名**: `type CameraData = ShapeOf<SchemaOf<typeof Camera>>`

### CameraError

- **类型**: `class`
- **签名**: `class CameraError`

### CameraErrorCode

- **类型**: `type`
- **签名**: `type CameraErrorCode = | 'camera-exposure-invalid' | 'camera-color-grading-invalid' | 'camera-exposure-mode-invalid' | 'camera-tonemap-invalid' | 'camera-antialias-invalid' | 'camera-bloom-invalid' |…`

### CameraErrorDetail

- **类型**: `type`
- **签名**: `type CameraErrorDetail = Readonly<Record<'field' | 'expected', string>> & { readonly actual: number | string; }`

### CameraExposure

- **类型**: `type`
- **签名**: `type CameraExposure = | { readonly kind: 'manual'; readonly multiplier: number } | (Readonly<Record<'fallback' | 'compensationEv', number>> & { readonly kind: 'auto'; readonly adaptation?: 'ue-eye-ad…`

### cameraExposureColumns

- **类型**: `function`
- **签名**: `(exposure: CameraExposure) => CameraExposureColumnInput`

### cameraExposureFromColumns

- **类型**: `function`
- **签名**: `(input: CameraExposureColumnInput) => CameraExposure`

### CameraProjection

- **类型**: `type`
- **签名**: `type CameraProjection = 'perspective' | 'orthographic' | 'asymmetric-fov'`

### cameraProjectionFromF32

- **类型**: `function`
- **签名**: `(value: number) => CameraProjection`

### CameraView

- **类型**: `component`
- **签名**: `Component<"CameraView", { readonly viewport: "array<f32, 4>"; readonly order: "i32"; readonly resolutionScale: "f32"; readonly maxRenderShortSide: "u32"; readonly updateInterval: "u32"; readonly enab…`

### CameraViewData

- **类型**: `type`
- **签名**: `type CameraViewData = ShapeOf<SchemaOf<typeof CameraView>>`

### CameraViewInspection

- **类型**: `type`
- **签名**: `type CameraViewInspection = Readonly< Record<'entityKey' | 'width' | 'height' | 'renderedFrames', number> > & { readonly dynamicResolution: | DynamicResolutionInspection | undefined; readonly eye?: '…`

### CanvasTexture

- **类型**: `class`
- **签名**: `class CanvasTexture { update(), dispose() }`

### CapsuleShadow

- **类型**: `component`
- **签名**: `Component<"CapsuleShadow", {}>`

### CapsuleShadowFallbackReason

- **类型**: `type`
- **签名**: `type CapsuleShadowFallbackReason = | 'forward-path' | 'forward-direct-output' | 'forward-prepass-disabled' | 'pose-unavailable' | 'not-skinned' | 'no-shadow-capsules' | 'no-shadow-caster-pass' | 'no-…`

### CapsuleShadowInspection

- **类型**: `type`
- **签名**: `type CapsuleShadowInspection = Readonly< Record< 'requested' | 'admitted' | 'capsuleCount' | 'droppedCapsules' | 'tileCount' | 'tileOverflow', number > > & { readonly fallbacks: Readonly<Partial<Reco…`

### CaptureFaceKind

- **类型**: `type`
- **签名**: `type CaptureFaceKind = 'planar' | 'probe' | 'cube'`

### ClippingPlanes

- **类型**: `component`
- **签名**: `Component<"ClippingPlanes", { readonly planes: "array<f32, 24>"; readonly count: "u32"; readonly intersection: "bool"; readonly clipShadows: "bool"; readonly caps: "bool"; }>`

### clippingPlanesData

- **类型**: `function`
- **签名**: `(options: ClippingOptions) => ClippingPlanesDataLike`

### ClippingPlanesData

- **类型**: `type`
- **签名**: `type ClippingPlanesData = ShapeOf<SchemaOf<typeof ClippingPlanes>>`

### clothPoseWriter

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`

### ClusterLodDualViewSpec

- **类型**: `interface`
- **签名**: `interface ClusterLodDualViewSpec { kind; position; forward; coneOrCascadeParam; lodScale; targetPixelsPerEdge; weight; maxDistance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'main' \| 'shadow'` |
| `position` | 是 | `readonly [number, number, number]` |
| `forward` | 是 | `readonly [number, number, number]` |
| `coneOrCascadeParam` | 是 | `number` |
| `lodScale` | 是 | `number` |
| `targetPixelsPerEdge` | 是 | `number` |
| `weight` | 是 | `number` |
| `maxDistance` | 是 | `number` |

### createSceneDataCatalog

- **类型**: `function`
- **签名**: `(options: SceneDataCatalogOptions) => SceneDataCatalog`

### CUBE_CAMERA_FACE_ORDER

- **类型**: `const`
- **签名**: `readonly ["+X", "-X", "+Y", "-Y", "+Z", "-Z"]`

### CUBE_CAMERA_UPDATE_ONCE

- **类型**: `const`
- **签名**: `0`

### CubeCamera

- **类型**: `component`
- **签名**: `Component<"CubeCamera", { readonly target: "shared<RenderTarget>"; readonly near: "f32"; readonly far: "f32"; readonly updateIntent: "f32"; readonly requestVersion: "u32"; readonly faceBudget: "u32";…`

### CubeCameraFace

- **类型**: `type`
- **签名**: `type CubeCameraFace = (typeof CUBE_CAMERA_FACE_ORDER)[number]`

### CubeCameraFaceView

- **类型**: `type`
- **签名**: `type CubeCameraFaceView = Readonly<Record<'direction' | 'up', readonly [number, number, number]>> & Readonly<Record<'near' | 'far', number>> & Readonly<Record<'view' | 'projection' | 'viewProjection'…`

### CubeCameraFaceViewInput

- **类型**: `type`
- **签名**: `type CubeCameraFaceViewInput = Readonly< Record<'near' | 'far', number> > & { readonly position: TVec; }`

### DEFAULT_LIGHT_FUNCTION_ATLAS_SETTINGS

- **类型**: `const`
- **签名**: `LightFunctionAtlasSettingsData`

### DEFAULT_STANDARD_PROFILE

- **类型**: `const`
- **签名**: `StandardProfile`

### defaultViewportOutputInspection

- **类型**: `function`
- **签名**: `(enabled?: boolean) => ViewportOutputInspection`

### DepthOfField

- **类型**: `component`
- **签名**: `Component<"DepthOfField", { readonly focusDistance: "f32"; readonly fStop: "f32"; readonly sensorHeight: "f32"; readonly maxRadiusPixels: "f32"; readonly quality: "f32"; readonly blurSide: "f32"; }>`

### DepthOfFieldData

- **类型**: `type`
- **签名**: `type DepthOfFieldData = ShapeOf<SchemaOf<typeof DepthOfField>>`

### DepthOfFieldQualityValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly low: 0; readonly medium: 1; readonly high: 2; }>`

### DepthOfFieldSideValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly both: 0; readonly near: 1; readonly far: 2; }>`

### DirectionalLight

- **类型**: `component`
- **签名**: `Component<"DirectionalLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; r…`

### DirectionalShadowFilterLabel

- **类型**: `type`
- **签名**: `type DirectionalShadowFilterLabel = | 'pcf1' | 'pcf3' | 'pcf5' | 'pcssMedium' | 'pcssHigh' | 'pcfVogel' | 'pcfSoft' | 'pcfMobile3'`

### DirectionalShadowFilterValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly pcf1: 1; readonly pcf3: 2; readonly pcf5: 3; readonly pcssMedium: 4; readonly pcssHigh: 5; readonly pcfVogel: 6; readonly pcfSoft: 7; readonly pcfMobile3: 8; }>`

### DirectionalShadowQuality

- **类型**: `type`
- **签名**: `type DirectionalShadowQuality = | { readonly kind: 'pcf'; readonly kernel: 1 | 3 | 5 } | { readonly kind: 'pcf-vogel' } | { readonly kind: 'pcf-soft' } | { readonly kind: 'pcf-mobile-3' } | (Readonly…`

### displayP3

- **类型**: `function`
- **签名**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`

### DynamicGeometryCandidate

- **类型**: `type`
- **签名**: `type DynamicGeometryCandidate = Readonly< Record<'generation' | 'meshBytes' | 'revision' | 'topologyRevision', number> > & Readonly<Record<'owner' | 'world', object>> & { readonly [K in 'entity' | 'p…`

### DynamicGeometryError

- **类型**: `class`
- **签名**: `class DynamicGeometryError`

### DynamicGeometryOrdering

- **类型**: `type`
- **签名**: `type DynamicGeometryOrdering = { readonly world: object; readonly fixedStep: number }`

### DynamicGeometryPrepareInput

- **类型**: `type`
- **签名**: `type DynamicGeometryPrepareInput = K.DynamicGeometryPrepareInput<World>`

### DynamicGeometryReceipt

- **类型**: `type`
- **签名**: `type DynamicGeometryReceipt = Readonly< Record<'generation' | 'revision' | 'topologyRevision' | 'frameId' | 'deviceGeneration', number> > & { readonly candidateId: string; readonly fixedStep?: number…`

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

### DynamicResolutionData

- **类型**: `type`
- **签名**: `type DynamicResolutionData = ShapeOf<SchemaOf<typeof DynamicResolution>>`

### EcsClusterLodFullSceneDemandDriver

- **类型**: `class`
- **签名**: `class EcsClusterLodFullSceneDemandDriver { destroyReusableBuffers(), dispose(), bindWebGpuDevice(), setInstances(), getInstances(), setDemandMode(), getDemandMode(), setGpuRequestChannelConnected() }`

### EcsClusterLodHandoverAndBudgetDiagnostics

- **类型**: `interface`
- **签名**: `interface EcsClusterLodHandoverAndBudgetDiagnostics { deviceEpoch; streamingFrameSeq; prepareFrameSeq; highestSubmittedFrame; completedFrameWatermark; inFlightFrameIds; outOfOrderCompletedFrameIds; staleOrDuplicateCompletionCount, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `deviceEpoch` | 是 | `number` |
| `streamingFrameSeq` | 是 | `number` |
| `prepareFrameSeq` | 是 | `number` |
| `highestSubmittedFrame` | 是 | `number` |
| `completedFrameWatermark` | 是 | `number` |
| `inFlightFrameIds` | 是 | `readonly number[]` |
| `outOfOrderCompletedFrameIds` | 是 | `readonly number[]` |
| `staleOrDuplicateCompletionCount` | 是 | `number` |
| `failedCompletionCount` | 是 | `number` |
| `lastCompletionError` | 否 | `string \| undefined` |
| `awaitingPostRecoveryRootFrame` | 是 | `boolean` |
| `firstRecoveredRootFrameId` | 是 | `number \| null` |
| `submittedFrameReceipts` | 是 | `readonly EcsClusterLodSubmittedFrameReceipt[]` |
| `retiringMeshes` | 是 | `readonly ClusterLodRetiredVersionedMeshRecord[]` |
| `reclaimedMeshHistory` | 是 | `readonly ClusterLodReclaimedVersionedMeshEvent[]` |
| `totalReclaimedVersionedMeshes` | 是 | `number` |
| `physicalSlots` | 是 | `readonly ClusterLodStreamingSlotRecord[]` |
| `reclaimedSlotHistory` | 是 | `readonly ClusterLodReclaimedSlotEvent[]` |
| `totalReclaimedPhysicalSlots` | 是 | `number` |
| `residencyDiagnostics` | 是 | `ClusterLodStreamingResidencyDiagnostics` |
| `publisherStats` | 是 | `ClusterLodStreamingPublisherStats` |

### EcsClusterLodStreamedAssetDiagnostics

- **类型**: `interface`
- **签名**: `interface EcsClusterLodStreamedAssetDiagnostics { entryEpoch; meshKey; assetKey; activeKernelMeshKey; activelyDrawn; rootGeneration; publishedGeneration; rootPackByteLength, … (+27) }`

### EcsFullSceneDemandMode

- **类型**: `type`
- **签名**: `type EcsFullSceneDemandMode = 'gpu' | 'cpu'`

### EcsFullSceneDemandStepResult

- **类型**: `interface`
- **签名**: `interface EcsFullSceneDemandStepResult { stepSeq; demandMode; gpuRequestChannelConnected; feedbackStatus; emittedDeviceEpoch; totalRawEmitted; droppedByCapacity; mainViewDemandedPages, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stepSeq` | 是 | `number` |
| `demandMode` | 是 | `EcsFullSceneDemandMode` |
| `gpuRequestChannelConnected` | 是 | `boolean` |
| `feedbackStatus` | 是 | `EcsGpuFeedbackBatchStatus` |
| `emittedDeviceEpoch` | 是 | `number` |
| `totalRawEmitted` | 是 | `number` |
| `droppedByCapacity` | 是 | `number` |
| `mainViewDemandedPages` | 是 | `number` |
| `shadowViewDemandedPages` | 是 | `number` |
| `shadowOnlyDemandedPages` | 是 | `number` |
| `startedFetchesThisStep` | 是 | `number` |
| `evictedPagesThisStep` | 是 | `number` |
| `mainViewEvictionsThisStep` | 是 | `number` |
| `shadowViewEvictionsThisStep` | 是 | `number` |
| `queuedOrInFlightRequests` | 是 | `number` |
| `budgetDeferredMissingPages` | 是 | `number` |
| `unmetGroupCount` | 是 | `number` |
| `readbackStallMs` | 否 | `number \| undefined` |
| `isRefinementComplete` | 是 | `boolean` |
| `ledger` | 是 | `EcsFullSceneOverBudgetLedger` |

### EcsFullSceneDemandTelemetry

- **类型**: `interface`
- **签名**: `interface EcsFullSceneDemandTelemetry { demandMode; gpuRequestChannelConnected; totalSteps; gpuDispatchCount; cpuEvaluationCount; disconnectedNegativeControlSteps; hiddenCpuFallbackRequestsWhileDisconnected; validEmptyGpuBatches, … (+33) }`

### EcsFullSceneOverBudgetLedger

- **类型**: `interface`
- **签名**: `interface EcsFullSceneOverBudgetLedger { uniqueStreamedAssetCount; placedStreamedInstanceCount; rootAndDirectoryBytes; fullDetailDeduplicatedBytes; runtimeBudgetBytes; isOverBudgetScene; overBudgetRatio; currentSimultaneousLiveGpuBytes, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uniqueStreamedAssetCount` | 是 | `number` |
| `placedStreamedInstanceCount` | 是 | `number` |
| `rootAndDirectoryBytes` | 是 | `number` |
| `fullDetailDeduplicatedBytes` | 是 | `number` |
| `runtimeBudgetBytes` | 是 | `number \| null` |
| `isOverBudgetScene` | 是 | `boolean` |
| `overBudgetRatio` | 是 | `number \| null` |
| `currentSimultaneousLiveGpuBytes` | 是 | `number` |
| `peakSimultaneousLiveGpuBytes` | 是 | `number` |
| `measuredMaxHandoverOverlapBytes` | 是 | `number` |
| `withinGpuBudget` | 是 | `boolean` |

### EcsFullSceneStreamedInstancePlacement

- **类型**: `interface`
- **签名**: `interface EcsFullSceneStreamedInstancePlacement { meshKey; worldCenter; worldQuat?; maxScale; zoneTag? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshKey` | 是 | `number` |
| `worldCenter` | 是 | `readonly [number, number, number]` |
| `worldQuat` | 否 | `readonly [number, number, number, number] \| undefined` |
| `maxScale` | 是 | `number` |
| `zoneTag` | 否 | `string \| undefined` |

### EDITOR_ASSISTANCE_LIMITS

- **类型**: `const`
- **签名**: `Readonly<{ selection: 256; contributions: 16; primitives: 4096; icons: 512; submittedFrames: 2; }>`

### editorAssistance

- **类型**: `function`
- **签名**: `(world: World) => EditorAssistanceState`

### EditorAssistanceAction

- **类型**: `type`
- **签名**: `type EditorAssistanceAction = KernelAction<EntityHandle>`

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

- **类型**: `type`
- **签名**: `type EditorAssistanceOptions = KernelOptions<EntityHandle>`

### EditorAssistancePick

- **类型**: `type`
- **签名**: `type EditorAssistancePick = KernelPick<EntityHandle>`

### EditorAssistancePickRequest

- **类型**: `type`
- **签名**: `type EditorAssistancePickRequest = Readonly< Record<'frameId' | 'deviceGeneration' | 'sourceMutationEpoch' | 'x' | 'y', number> > & Readonly<Record<'sourceIdentity' | 'viewIdentity', string>>`

### EditorAssistancePrimitive

- **类型**: `type`
- **签名**: `type EditorAssistancePrimitive = KernelPrimitive<EntityHandle>`

### EditorAssistanceState

- **类型**: `class`
- **签名**: `class EditorAssistanceState`

### EditorAssistanceVector

- **类型**: `type`
- **签名**: `type EditorAssistanceVector = readonly [number, number, number]`

### EMPTY_LIGHT_FUNCTION_ATLAS_STATS

- **类型**: `const`
- **签名**: `LightFunctionAtlasStatsData`

### ExternalTexture

- **类型**: `interface`
- **签名**: `interface ExternalTexture { source; kind; replace; release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `ExternalTextureSource` |
| `kind` | 是 | `ExternalTextureKind` |
| `replace` | 是 | `(input: ExternalTextureInput) => Promise<RenderResult<void, RenderError>>` |
| `release` | 是 | `() => RenderResult<void, RenderError>` |

### ExternalTextureInput

- **类型**: `type`
- **签名**: `type ExternalTextureInput = | { readonly kind: 'gpu-texture'; readonly texture: GPUTexture } | { readonly kind: 'video'; readonly source: HTMLVideoElement | VideoFrame }`

### ExternalTextureInvalidError

- **类型**: `class`
- **签名**: `class ExternalTextureInvalidError`

### ExternalTextureInvalidReason

- **类型**: `type`
- **签名**: `type ExternalTextureInvalidReason = | ExternalTextureInvalidReasonU0 | ExternalTextureInvalidReasonU1 | ExternalTextureInvalidReasonU2`

### ExternalTextureKind

- **类型**: `type`
- **签名**: `type ExternalTextureKind = ExternalTextureInput['kind']`

### ExternalTextureSource

- **类型**: `interface`
- **签名**: `interface ExternalTextureSource { source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'external'` |

### ExternalTextureStateInvalidError

- **类型**: `class`
- **签名**: `class ExternalTextureStateInvalidError`

### ExternalTextureStateInvalidReason

- **类型**: `type`
- **签名**: `type ExternalTextureStateInvalidReason = | ExternalTextureStateInvalidReasonU0 | ExternalTextureStateInvalidReasonU1`

### extractVolumetricFog

- **类型**: `function`
- **签名**: `<TEntity = number>(inputs: readonly VolumetricFogAuthoring<TEntity>[], eye?: ArrayLike<number>) => Result<VolumetricFogExtract<TEntity>, VolumeError>`

### FeatureTextureObservation

- **类型**: `type`
- **签名**: `type FeatureTextureObservation = Extract< FrameDomainObservation, { readonly domain: 'feature-texture' } >`

### FeatureTextureReadbackResult

- **类型**: `type`
- **签名**: `type FeatureTextureReadbackResult = | { readonly ok: true; readonly value: readonly FeatureTextureObservation[] } | { readonly ok: false; readonly error: StructuredErrorReceipt }`

### fleshPoseWriter

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`

### Fog

- **类型**: `component`
- **签名**: `Component<"Fog", { readonly color: "array<f32, 3>"; readonly density: "f32"; readonly heightFalloff: "f32"; readonly maxOpacity: "f32"; readonly mode: "enum"; readonly near: "f32"; readonly far: "f32…`

### FogModeValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly exp: 0; readonly exp2: 1; readonly linear: 2; }>`

### FramebufferSnapshotData

- **类型**: `type`
- **签名**: `type FramebufferSnapshotData = Readonly<Record<'frameId' | 'deviceGeneration', number>> & { readonly ticket: FramebufferSnapshotTicket; readonly camera: number | undefined; readonly region: Framebuff…`

### FramebufferSnapshotFailedDetail

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotFailedDetail { reason; expected; actual; frameId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `FramebufferSnapshotFailureReason` |
| `expected` | 是 | `string` |
| `actual` | 是 | `unknown` |
| `frameId` | 否 | `number` |

### FramebufferSnapshotRegion

- **类型**: `type`
- **签名**: `type FramebufferSnapshotRegion = Readonly<Record<'x' | 'y' | 'width' | 'height', number>>`

### FramebufferSnapshotRequest

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotRequest { region; destination?; camera? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `region` | 是 | `FramebufferSnapshotRegion` |
| `destination` | 否 | `{ readonly x: number; readonly y: number }` |
| `camera` | 否 | `number` |

### FramebufferSnapshotTicket

- **类型**: `interface`
- **签名**: `interface FramebufferSnapshotTicket { [FramebufferSnapshotTicketBrand] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[FramebufferSnapshotTicketBrand]` | 是 | `'FramebufferSnapshotTicket'` |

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

### FramePresentation

- **类型**: `type`
- **签名**: `type FramePresentation = 'pending' | 'ready'`

### FramePresentationPendingReason

- **类型**: `type`
- **签名**: `type FramePresentationPendingReason = { readonly [K in 'entity' | 'submesh' | 'section']?: number; } & { readonly [K in 'featureIdentity' | 'view' | 'pass' | 'shader']?: string } & { readonly [K in '…`

### FrameReceipt

- **类型**: `type`
- **签名**: `type FrameReceipt = K.FrameReceiptCore< SubmittedEditorAssistanceFrame, ProfileFrameToken, RhiCaps['backendKind'] >`

### FrameReceiptObservation

- **类型**: `type`
- **签名**: `type FrameReceiptObservation = K.FrameReceiptObservationCore<MaterialDrawObservation>`

### freezeSubmittedEditorAssistanceFrame

- **类型**: `function`
- **签名**: `<TEntity = number>(frame: SubmittedEditorAssistanceFrame<TEntity>) => SubmittedEditorAssistanceFrame<TEntity>`

### FullSceneSequenceAuditResult

- **类型**: `interface`
- **签名**: `interface FullSceneSequenceAuditResult { ok; checkedFrameCount; firstBadFrameId; firstDefectKind; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `boolean` |
| `checkedFrameCount` | 是 | `number` |
| `firstBadFrameId` | 是 | `number \| null` |
| `firstDefectKind` | 是 | `FullSceneBadSampleDefectKind \| null` |
| `detail` | 是 | `string \| null` |

### GeometryObservation

- **类型**: `type`
- **签名**: `type GeometryObservation = Readonly< Record<'otherViews' | 'shadows' | 'cpuDraws' | 'featureDraws', 'unobserved'> > & Readonly<Record<'frameId' | 'deviceGeneration' | 'commandCount', number>> & { rea…`

### getActiveCamera

- **类型**: `function`
- **签名**: `(world: World) => ActiveCamera | undefined`

### GiDiagnostics

- **类型**: `interface`
- **签名**: `interface GiDiagnostics { requestedMode; effectiveMode; gather; fallbackReason; active; activePasses; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestedMode` | 是 | `GiRequestedMode` |
| `effectiveMode` | 是 | `GiEffectiveMode` |
| `gather` | 是 | `StandardGiLumenMode \| null` |
| `fallbackReason` | 是 | `GiFallbackReason \| null` |
| `active` | 是 | `boolean` |
| `activePasses` | 是 | `readonly string[]` |
| `error` | 否 | `string \| undefined` |

### glyphTextGeometry

- **类型**: `function`
- **签名**: `(world: World, entity: EntityHandle) => MeshAsset | undefined`

### GpuDrivenProductionInspection

- **类型**: `type`
- **签名**: `type GpuDrivenProductionInspection = GpuDrivenStructureMetrics & ResourceClassSplitFields & Readonly<Record<'surfaceFrameRangeBuilds' | 'surfaceFrameMemberScans', number>> & Readonly<Record<'surfaceF…`

### GpuMeshVertexSource

- **类型**: `component`
- **签名**: `Component<"GpuMeshVertexSource", { readonly feature: "string"; readonly resource: "string"; }>`

### GpuPassTimingEntry

- **类型**: `type`
- **签名**: `type GpuPassTimingEntry = GpuPassTimingMeasuredEntry | GpuPassTimingUnmeasuredEntry`

### GpuPassTimingError

- **类型**: `type`
- **签名**: `type GpuPassTimingError = Readonly<Record<'expected' | 'hint', string>> & { readonly cause?: { readonly [key: string]: GpuPassTimingJson } | undefined; readonly code: GpuPassTimingErrorCode; readonly…`

### GpuPassTimingFrame

- **类型**: `type`
- **签名**: `type GpuPassTimingFrame = Readonly< Record< | 'frameId' | 'deviceGeneration' | 'graphGeneration' | 'timestampPeriodNanoseconds' | 'passCapacity' | 'executedPassCount' | 'measuredPassCount' | 'dropped…`

### GpuPassTimingObservation

- **类型**: `type`
- **签名**: `type GpuPassTimingObservation = | { readonly status: 'complete'; readonly frame: GpuPassTimingFrame } | { readonly status: 'partial'; readonly frame: GpuPassTimingFrame; readonly reason: GpuPassTimin…`

### GpuPassTimingOptions

- **类型**: `type`
- **签名**: `type GpuPassTimingOptions = { readonly [K in 'maxPassesPerFrame' | 'maxFramesInFlight']?: number | undefined; } & { readonly retentionFrames?: number | undefined; readonly measureCopyPasses?: boolean…`

### GpuPassTimingRef

- **类型**: `type`
- **签名**: `type GpuPassTimingRef = Readonly< Record<'frameId' | 'deviceGeneration' | 'graphGeneration', number> >`

### inspectPointShadow

- **类型**: `function`
- **签名**: `(snapshots: readonly PointShadowSnapshotLike[], shadowAtlasCapacity: number) => PointShadowInspection`

### inspectVolumetricFog

- **类型**: `function`
- **签名**: `(input: VolumetricFogInspectionInput) => VolumetricFogInspection`

### InstallReceivedWorldSystems

- **类型**: `type`
- **签名**: `type InstallReceivedWorldSystems = ( world: World, assets: AssetRegistry, ) => ReceivedWorldSystems`

### Instances

- **类型**: `component`
- **签名**: `Component<"Instances", { readonly transforms: "array<f32>"; }>`

### InstancesData

- **类型**: `type`
- **签名**: `type InstancesData = { readonly transforms: Float32Array }`

### isExternalTextureSource

- **类型**: `function`
- **签名**: `(source: unknown) => source is ExternalTextureSource`

### isOutputColorSpace

- **类型**: `function`
- **签名**: `(value: unknown) => value is OutputColorSpace`

### isRenderFeatureTextureSource

- **类型**: `function`
- **签名**: `(value: unknown) => value is RenderFeatureTextureSource`

### isViewportOutputMode

- **类型**: `function`
- **签名**: `(value: unknown) => value is ViewportOutputMode`

### Layer

- **类型**: `component`
- **签名**: `Component<"Layer", { readonly value: "i32"; }>`

### LensEffects

- **类型**: `component`
- **签名**: `Component<"LensEffects", { readonly vignetteIntensity: "f32"; readonly vignetteRadius: "f32"; readonly vignetteSoftness: "f32"; readonly vignetteColor: "array<f32, 3>"; readonly chromaticAberration: …`

### LensEffectsData

- **类型**: `type`
- **签名**: `type LensEffectsData = ShapeOf<SchemaOf<typeof LensEffects>>`

### LensEffectsSnapshot

- **类型**: `type`
- **签名**: `type LensEffectsSnapshot = Omit<LensEffectsDataLike, 'vignetteColor'> & { readonly vignetteColor: readonly number[]; }`

### LensFlare

- **类型**: `component`
- **签名**: `Component<"LensFlare", { readonly intensity: "f32"; readonly threshold: "f32"; readonly bokehSize: "f32"; readonly tint: "array<f32, 3>"; readonly ghostTints: "array<f32, 24>"; readonly ghostScales: …`

### LensFlareData

- **类型**: `type`
- **签名**: `type LensFlareData = ShapeOf<SchemaOf<typeof LensFlare>>`

### LensFlareSnapshot

- **类型**: `type`
- **签名**: `type LensFlareSnapshot = Readonly<Record<'intensity' | 'threshold' | 'bokehSize', number>> & Readonly<Record<'tint' | 'ghostTints' | 'ghostScales', readonly number[]>>`

### LIGHT_FUNCTION_UV_MODE_VALUE

- **类型**: `const`
- **签名**: `Readonly<{ readonly repeat: 0; readonly clamp: 1; }>`

### LIGHT_SHAFTS_BOUNDS

- **类型**: `const`
- **签名**: `{ readonly intensity: readonly [0, 64]; readonly threshold: readonly [0, 65504]; readonly maxBrightness: readonly [0, 65504]; readonly falloffRadius: readonly [0.05, 4]; readonly occlusionDepthRange:…`

### LightFunction

- **类型**: `component`
- **签名**: `Component<"LightFunction", { readonly material: "asset<material>"; readonly scale: "array<f32, 3>"; readonly fadeDistance: "f32"; readonly disabledBrightness: "f32"; readonly uvMode: "enum"; readonly…`

### LightFunctionAtlasDebugPreviewLayout

- **类型**: `type`
- **签名**: `type LightFunctionAtlasDebugPreviewLayout = Readonly< Record<'sizePx' | 'rightPx' | 'topPx' | 'gridOpacity', number> >`

### LightFunctionAtlasSettings

- **类型**: `resource`
- **签名**: `Resource<LightFunctionAtlasSettingsData>`

### LightFunctionAtlasSettingsData

- **类型**: `type`
- **签名**: `type LightFunctionAtlasSettingsData = Readonly< Record<'enabled' | 'debugPreview', boolean> > & { readonly format: LightFunctionAtlasFormat; readonly edgeSize: number; readonly slotResolution: LightF…`

### LightFunctionAtlasSettingsPatch

- **类型**: `type`
- **签名**: `type LightFunctionAtlasSettingsPatch = { readonly [K in 'enabled' | 'debugPreview']?: boolean; } & { readonly format?: LightFunctionAtlasFormat; readonly edgeSize?: number; readonly slotResolution?: …`

### LightFunctionAtlasSlotResolution

- **类型**: `type`
- **签名**: `type LightFunctionAtlasSlotResolution = (typeof LIGHT_FUNCTION_ATLAS_SLOT_RESOLUTIONS)[number]`

### LightFunctionAtlasStats

- **类型**: `resource`
- **签名**: `Resource<LightFunctionAtlasStatsData>`

### LightFunctionAtlasStatsData

- **类型**: `interface`
- **签名**: `interface LightFunctionAtlasStatsData { activeLights; uniqueSlots; deduplicatedCount; evictedCount; degraded; enabled; format; edgeSize, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `activeLights` | 是 | `number` |
| `uniqueSlots` | 是 | `number` |
| `deduplicatedCount` | 是 | `number` |
| `evictedCount` | 是 | `number` |
| `degraded` | 是 | `boolean` |
| `enabled` | 是 | `boolean` |
| `format` | 是 | `LightFunctionAtlasFormat` |
| `edgeSize` | 是 | `number` |
| `slotResolution` | 是 | `LightFunctionAtlasSlotResolution` |
| `atlasResolution` | 是 | `number` |
| `atlasMemoryBytes` | 是 | `number` |
| `maxSlots` | 是 | `number` |
| `slotAssignments` | 是 | `readonly LightFunctionAtlasSlotAssignment[]` |

### LIGHTING_CHANNELS_DEFAULT

- **类型**: `const`
- **签名**: `4294967295`

### LightShafts

- **类型**: `component`
- **签名**: `Component<"LightShafts", { readonly intensity: "f32"; readonly threshold: "f32"; readonly maxBrightness: "f32"; readonly falloffRadius: "f32"; readonly occlusionDepthRange: "f32"; readonly samples: "…`

### LightShaftsData

- **类型**: `type`
- **签名**: `type LightShaftsData = ShapeOf<SchemaOf<typeof LightShafts>>`

### LightShaftsSnapshot

- **类型**: `type`
- **签名**: `type LightShaftsSnapshot = Readonly< Record< | 'intensity' | 'threshold' | 'maxBrightness' | 'falloffRadius' | 'occlusionDepthRange' | 'samples', number > > & { readonly tint: readonly [number, numbe…`

### LineCap

- **类型**: `type`
- **签名**: `type LineCap = keyof typeof LineCapValue`

### lineCapFromU32

- **类型**: `function`
- **签名**: `(v: number) => LineCap | undefined`

### LineCapValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly butt: 0; readonly round: 1; }>`

### Lines

- **类型**: `component`
- **签名**: `Component<"Lines", { readonly width: "f32"; readonly widthUnits: "enum"; readonly cap: "enum"; readonly dashSize: "f32"; readonly gapSize: "f32"; readonly dashOffset: "f32"; }>`

### LinesStyleInput

- **类型**: `type`
- **签名**: `type LinesStyleInput = { readonly [K in 'width' | 'widthUnits' | 'cap' | 'dashSize' | 'gapSize']?: number; } & { readonly dashOffset?: number }`

### LineWidthUnits

- **类型**: `type`
- **签名**: `type LineWidthUnits = keyof typeof LineWidthUnitsValue`

### lineWidthUnitsFromU32

- **类型**: `function`
- **签名**: `(v: number) => LineWidthUnits | undefined`

### LineWidthUnitsValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`

### LocalExposure

- **类型**: `component`
- **签名**: `Component<"LocalExposure", { readonly highlightContrastScale: "f32"; readonly shadowContrastScale: "f32"; readonly detailStrength: "f32"; readonly blurredLuminanceBlend: "f32"; readonly blurredLumina…`

### LocalExposureData

- **类型**: `type`
- **签名**: `type LocalExposureData = ShapeOf<SchemaOf<typeof LocalExposure>>`

### materialContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<MaterialRootAsset, "material">`

### Materials

- **类型**: `const`
- **签名**: `{ readonly decal: (o: DecalOptions) => T.MaterialRootAsset; readonly lightFunction: (options: LightFunctionMaterialOptions) => T.MaterialRootAsset; readonly lightFunctionPreview: (o?: { readonly mode…`

### materialSampledTextureBudget

- **类型**: `function`
- **签名**: `(world: World, _assets: AssetRegistry, materialHandle: number, limit?: number) => MaterialSampledTextureBudget | undefined`

### MaterialSampledTextureBudget

- **类型**: `interface`
- **签名**: `interface MaterialSampledTextureBudget { limit; required; transmission; conflicts; parallax }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `limit` | 是 | `number` |
| `required` | 是 | `number` |
| `transmission` | 是 | `'none' \| 'dedicated' \| 'shared' \| 'exceeded'` |
| `conflicts` | 是 | `readonly string[]` |
| `parallax` | 是 | `'none' \| 'parallax' \| 'normal-mapping'` |

### MAX_VOLUMETRIC_FOG_OWNERS

- **类型**: `const`
- **签名**: `11`

### MeshDrawParameters

- **类型**: `component`
- **签名**: `Component<"MeshDrawParameters", { readonly x: "f32"; readonly y: "f32"; readonly z: "f32"; readonly w: "f32"; readonly extraX: "f32"; readonly extraY: "f32"; readonly extraZ: "f32"; readonly extraW: …`

### MeshFilter

- **类型**: `component`
- **签名**: `Component<"MeshFilter", { readonly assetHandle: "asset<mesh>"; }>`

### MeshRenderer

- **类型**: `component`
- **签名**: `Component<"MeshRenderer", { readonly renderLayers: "f64"; readonly frustumCulled: "bool"; readonly lightingChannels: "f64"; readonly tint: "array<f32, 4>"; readonly materials: "array<asset<material>>…`

### MeshResidencyError

- **类型**: `class`
- **签名**: `class MeshResidencyError`

### MotionBlur

- **类型**: `component`
- **签名**: `Component<"MotionBlur", { readonly shutterAngle: "f32"; readonly maxRadiusPixels: "f32"; readonly sampleCount: "f32"; readonly targetFps: "f32"; }>`

### MotionBlurInvalidParamsDetail

- **类型**: `type`
- **签名**: `type MotionBlurInvalidParamsDetail = Readonly<Record<'min' | 'max', number>> & { readonly field: keyof MotionBlurParams; readonly value: unknown; readonly integer?: boolean; }`

### MotionBlurParams

- **类型**: `type`
- **签名**: `type MotionBlurParams = Readonly< Record<'shutterAngle' | 'maxRadiusPixels' | 'sampleCount' | 'targetFps', number> >`

### MotionBlurValidationError

- **类型**: `class`
- **签名**: `class MotionBlurValidationError`

### orthographic

- **类型**: `function`
- **签名**: `(opts: CameraOrthographicOpts) => CameraPod`

### OutputColorSpace

- **类型**: `type`
- **签名**: `type OutputColorSpace = RgbColorSpace`

### OutputColorSpaceFallbackObservation

- **类型**: `type`
- **签名**: `type OutputColorSpaceFallbackObservation = | 'configure-rejected' | 'configuration-absent' | 'color-space-absent' | 'color-space-mismatch'`

### OutputColorSpaceReport

- **类型**: `type`
- **签名**: `type OutputColorSpaceReport = | (Readonly<Record<'requested' | 'effective', OutputColorSpace>> & { readonly status: 'applied' }) | { readonly status: 'fallback'; readonly requested: 'display-p3'; rea…`

### parseRenderAblation

- **类型**: `function`
- **签名**: `(text: string) => Result<RenderAblation, RenderAblationInvalidError>`

### perspective

- **类型**: `function`
- **签名**: `(opts: CameraPerspectiveOpts) => CameraPod`

### pickSubmittedEditorAssistance

- **类型**: `function`
- **签名**: `<TEntity = number>(frame: SubmittedEditorAssistanceFrame<TEntity> | undefined, request: EditorAssistancePickRequest) => EditorAssistancePick<TEntity>`

### PlanarReflection

- **类型**: `component`
- **签名**: `Component<"PlanarReflection", { readonly target: "shared<RenderTarget>"; readonly normal: "array<f32, 3>"; readonly distance: "f32"; readonly clipBias: "f32"; readonly distortion: "f32"; readonly pre…`

### PlanarReflectionData

- **类型**: `type`
- **签名**: `type PlanarReflectionData = ShapeOf<SchemaOf<typeof PlanarReflection>>`

### PointLight

- **类型**: `component`
- **签名**: `Component<"PointLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; readonly intensity: "f32"; readonly range: "…`

### PointLightShadow

- **类型**: `component`
- **签名**: `Component<"PointLightShadow", { readonly shadowProjection: "enum"; readonly shadowPosition: "array<f32, 3>"; readonly shadowCasterChannels: "f64"; readonly staticShadowCache: "bool"; readonly shadowA…`

### Points

- **类型**: `component`
- **签名**: `Component<"Points", { readonly size: "f32"; readonly minPixelSize: "f32"; readonly sizeUnits: "enum"; readonly shape: "enum"; }>`

### PointShadowInspection

- **类型**: `type`
- **签名**: `type PointShadowInspection = Readonly< Record< 'requested' | 'admitted' | 'shadowed' | 'shadowAtlasOccupancy' | 'shadowAtlasCapacity', number > > & { readonly status: 'unavailable' | 'inactive' | 're…`

### PointShape

- **类型**: `type`
- **签名**: `type PointShape = keyof typeof PointShapeValue`

### pointShapeFromU32

- **类型**: `function`
- **签名**: `(v: number) => PointShape | undefined`

### PointShapeValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly square: 0; readonly circle: 1; readonly soft: 2; }>`

### PointSizeUnits

- **类型**: `type`
- **签名**: `type PointSizeUnits = keyof typeof PointSizeUnitsValue`

### pointSizeUnitsFromU32

- **类型**: `function`
- **签名**: `(v: number) => PointSizeUnits | undefined`

### PointSizeUnitsValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`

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

- **类型**: `type`
- **签名**: `type PointsLinesAdmissionLimits = { readonly [K in 'maxPoints' | 'maxSegments']?: number }`

### PointsStyleInput

- **类型**: `type`
- **签名**: `type PointsStyleInput = { readonly [K in 'size' | 'minPixelSize' | 'sizeUnits' | 'shape']?: number; }`

### PostProcessParams

- **类型**: `component`
- **签名**: `Component<"PostProcessParams", { readonly shader: "string"; readonly data: "array<u8>"; }>`

### PreparedMeshResidency

- **类型**: `type`
- **签名**: `type PreparedMeshResidency = { isCurrent(): boolean; commit(entity: number): boolean; cancel(): void; }`

### PreparedPublishedMeshResidency

- **类型**: `type`
- **签名**: `type PreparedPublishedMeshResidency = KPreparedPublishedMeshResidency<FrameReceipt>`

### ProjectedDecal

- **类型**: `component`
- **签名**: `Component<"ProjectedDecal", { readonly material: "asset<material>"; readonly order: "i32"; readonly opacity: "f32"; readonly normalThreshold: "f32"; readonly colorOpacity: "f32"; readonly normalOpaci…`

### PublishedMeshPreparation

- **类型**: `interface`
- **签名**: `interface PublishedMeshPreparation { meshHandle; revision; mesh; pipelinePreparation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshHandle` | 是 | `AssetHandle<'mesh'>` |
| `revision` | 是 | `number` |
| `mesh` | 是 | `MeshAsset` |
| `pipelinePreparation` | 否 | `{ readonly entity: number; readonly materials: unknown; readonly transform: unknown; readonly templ…` |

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

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `number` |
| `release` | 是 | `() => void` |

### PublishedRenderFrameInput

- **类型**: `type`
- **签名**: `type PublishedRenderFrameInput = KPublishedRenderFrameInput<TPublication, RenderFrameInput['geometryLane']>`

### publishLightFunctionAtlasStats

- **类型**: `function`
- **签名**: `(world: World, stats: LightFunctionAtlasStatsData) => void`

### querySubmittedTerrainHeight

- **类型**: `function`
- **签名**: `(receipt: FrameReceipt, req: SubmittedTerrainHeightRequest) => Promise<Result<number | undefined, TerrainError>>`

### readEditorAssistance

- **类型**: `function`
- **签名**: `(world: World) => EditorAssistanceState | undefined`

### readLightFunctionAtlasSettings

- **类型**: `function`
- **签名**: `(world: World) => LightFunctionAtlasSettingsData`

### readLightFunctionAtlasStats

- **类型**: `function`
- **签名**: `(world: World) => LightFunctionAtlasStatsData`

### ReadonlyDynamicInputPage

- **类型**: `class`
- **签名**: `class ReadonlyDynamicInputPage { create(), capture(), fromSnapshot(), applySnapshot(), writeRecord(), reserveRange(), captureRange(), beginUpload() }`

### ReceivedWorldSystems

- **类型**: `interface`
- **签名**: `interface ReceivedWorldSystems { reconcile; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reconcile` | 是 | `() => void` |
| `dispose` | 是 | `() => Promise<void> \| undefined` |

### RectAreaLight

- **类型**: `component`
- **签名**: `Component<"RectAreaLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; readonly intensity: "f32"; readonly width…`

### REFLECTION_PROBE_UPDATE_ON_CHANGE

- **类型**: `const`
- **签名**: `1`

### REFLECTION_PROBE_UPDATE_ONCE

- **类型**: `const`
- **签名**: `0`

### ReflectionProbe

- **类型**: `component`
- **签名**: `Component<"ReflectionProbe", { readonly halfExtents: "array<f32, 3>"; readonly priority: "f32"; readonly boxProjection: "bool"; readonly intensity: "f32"; readonly resolution: "u32"; readonly updateI…`

### RENDER_PHASE_CATALOG

- **类型**: `const`
- **签名**: `readonly string[]`

### renderAblation

- **类型**: `function`
- **签名**: `() => RenderAblation | undefined`

### RenderAblation

- **类型**: `type`
- **签名**: `type RenderAblation = { readonly [K in 'shadowRaster' | 'shadowSampling' | 'bloom' | 'fxaa']?: boolean; } & { readonly [K in 'punctualLights' | 'renderScale']?: number }`

### renderComponentsPlugin

- **类型**: `function`
- **签名**: `() => Plugin`

### Renderer

- **类型**: `interface`
- **签名**: `interface Renderer { captureRenderTargetEnvironment; prepareRenderTargetEnvironment; prepareTextureResidency; prepareDynamicGeometryPipelines; setSurfaceDynamicInput; attach; prepareDynamicGeometry; prepareDynamicGeometryCandidates, … (+39) }`

### RendererContractFailureError

- **类型**: `class`
- **签名**: `class RendererContractFailureError`

### RendererEvent

- **类型**: `type`
- **签名**: `type RendererEvent = | (Readonly<Record<'previous' | 'current', K.RendererState>> & { readonly kind: 'state-changed' }) | { readonly kind: 'error'; readonly error: K.RenderError } | (Readonly<Record<…`

### RendererOperationError

- **类型**: `class`
- **签名**: `class RendererOperationError`

### RendererOptions

- **类型**: `type`
- **签名**: `type RendererOptions = K.RendererOptionsCore< TaskExecutor, UiPaintSource, RenderPublicationIdentity, RenderFeature<unknown>, InstallReceivedWorldSystems, CreateKernelWater, Profiler, RhiCanvasTarget…`

### RenderError

- **类型**: `type`
- **签名**: `type RenderError = LiveRenderError | RetiredRenderError`

### RenderErrorCode

- **类型**: `type`
- **签名**: `type RenderErrorCode = RenderError['code']`

### RendererState

- **类型**: `type`
- **签名**: `type RendererState = 'alive' | 'device-lost' | 'recovering' | 'faulted' | 'disposed'`

### RenderFeature

- **类型**: `type`
- **签名**: `type RenderFeature = K.KernelDeclarativeRenderFeature< FrameData, RenderFeatureExtractContext, RenderFeaturePlanContext, K.RenderError, K.RenderFeatureCapturePolicy, K.RenderFeatureCompletion, K.Fram…`

### RenderFeatureCapabilityKey

- **类型**: `type`
- **签名**: `type RenderFeatureCapabilityKey = BooleanCapabilityKey`

### RenderFeatureCapturePolicy

- **类型**: `type`
- **签名**: `type RenderFeatureCapturePolicy = | 'display-only' | 'all' | { readonly faces: readonly CaptureFaceKind[] }`

### RenderFeatureCompletion

- **类型**: `type`
- **签名**: `type RenderFeatureCompletion = Readonly<Record<'frameId' | 'deviceGeneration', number>> & { readonly graphGeneration?: number; }`

### RenderFeatureDiagnostics

- **类型**: `interface`
- **签名**: `interface RenderFeatureDiagnostics { identity; order; status; latestError; inspection? }`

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

### RenderFeatureExtractContext

- **类型**: `type`
- **签名**: `type RenderFeatureExtractContext = K.KernelDeclarativeExtractContext< World, RenderFeatureExtractView, MaterialCookRasterContext, VisibilitySnapshot, EntityHandle, K.RenderError, ScheduleWorkScope, A…`

### RenderFeatureExtractView

- **类型**: `type`
- **签名**: `type RenderFeatureExtractView = K.KernelDeclarativeExtractView< RenderFeatureFrameContext, CameraSnapshot >`

### RenderFeatureFrameContext

- **类型**: `type`
- **签名**: `type RenderFeatureFrameContext = K.KernelDeclarativeFrameContext< ExtractedCloudLayer, K.RenderFeatureViewContext >`

### RenderFeatureGraphInspection

- **类型**: `type`
- **签名**: `type RenderFeatureGraphInspection = Readonly< Record<'planRevision' | 'signatureValidationCalls', number> > & Readonly<Record<'signatureValidationBytes' | 'signatureValidationChars', number>> & Reado…`

### RenderFeatureGraphResourceState

- **类型**: `type`
- **签名**: `type RenderFeatureGraphResourceState = K.KernelRenderFeatureGraphResourceState`

### RenderFeatureHiddenEntityReport

- **类型**: `interface`
- **签名**: `interface RenderFeatureHiddenEntityReport { entity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |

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
- **签名**: `type RenderFeaturePassDeclaration = ( | (Readonly<Record<'name' | 'bindings' | 'destination', string>> & Readonly<Record<'width' | 'height' | 'vertexCount', number>> & { readonly kind: 'deformation-t…`

### RenderFeaturePlacement

- **类型**: `type`
- **签名**: `type RenderFeaturePlacement = RenderFeaturePlacementU0 | RenderFeaturePlacementU1`

### RenderFeaturePlan

- **类型**: `type`
- **签名**: `type RenderFeaturePlan = | ({ readonly [K in 'native' | 'sourceFeedback' | 'readbacks']?: never } & { readonly pendingSource: { readonly resource: string; readonly reason: string }; readonly work: re…`

### RenderFeaturePlanContext

- **类型**: `type`
- **签名**: `type RenderFeaturePlanContext = K.KernelDeclarativePlanContext< ScheduleWorkScope, K.RenderFeatureNativePlanBuilder, Asset, RenderResourceScope['resolveMaterialTemplate'], MaterialCookRasterContext, …`

### RenderFeaturePlanView

- **类型**: `type`
- **签名**: `type RenderFeaturePlanView = K.KernelDeclarativePlanView< K.MotionBlurParams, K.RenderExtent, K.RenderFeatureLogicalTarget, K.SceneDataCatalog >`

### RenderFeatureResourceDeclaration

- **类型**: `type`
- **签名**: `type RenderFeatureResourceDeclaration = | RenderFeatureFullscreenProgramDeclaration | { readonly kind: 'feature-texture-reference'; readonly name: string; readonly source: RenderFeatureTextureSource;…`

### RenderFeatureSamplerDescriptor

- **类型**: `type`
- **签名**: `type RenderFeatureSamplerDescriptor = Omit<GPUSamplerDescriptor, 'label'>`

### RenderFeatureSceneSdfDescriptor

- **类型**: `type`
- **签名**: `type RenderFeatureSceneSdfDescriptor = Readonly< Record<'spacing' | 'maxDistance' | 'maxInstances' | 'maxFieldBytes', number> > & { readonly origin: readonly [number, number, number]; readonly dimens…`

### RenderFeatureShaderModuleMode

- **类型**: `type`
- **签名**: `type RenderFeatureShaderModuleMode = 'validated' | 'immediate'`

### RenderFeatureStatus

- **类型**: `type`
- **签名**: `type RenderFeatureStatus = 'active' | 'failed' | 'disabled' | 'disposed'`

### RenderFeatureSubmission

- **类型**: `interface`
- **签名**: `interface RenderFeatureSubmission { works }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `works` | 是 | `readonly { readonly scope: RenderFeatureWorkScope; readonly passes: readonly { readonly name: strin…` |

### RenderFeatureTemporalStage

- **类型**: `type`
- **签名**: `type RenderFeatureTemporalStage = Readonly<Record<'epoch' | 'tick', number>> & { readonly timeline: string; readonly phase: 'restore' | 'producer' | 'consumer'; }`

### RenderFeatureTextureDescriptor

- **类型**: `type`
- **签名**: `type RenderFeatureTextureDescriptor = Readonly<Record<'width' | 'height', number>> & { readonly layers?: number; readonly format: TextureFormat; readonly dimension?: '2d' | '2d-array'; readonly usage…`

### RenderFeatureTextureReference

- **类型**: `type`
- **签名**: `type RenderFeatureTextureReference = Readonly< Record<'featureIdentity' | 'name' | 'viewIdentity', string> > & { readonly sampleCount: 1; readonly format: TextureFormat; readonly kind: 'feature-textu…`

### renderFeatureTextureSource

- **类型**: `function`
- **签名**: `(targetName: string) => RenderTextureSourceToken & { readonly source: "feature"; }`

### RenderFeatureTextureSource

- **类型**: `interface`
- **签名**: `interface RenderFeatureTextureSource { source; name }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'feature'` |
| `name` | 是 | `string` |

### RenderFeatureViewContext

- **类型**: `type`
- **签名**: `type RenderFeatureViewContext = Readonly< Record<'width' | 'height' | 'cameraRevision' | 'deviceGeneration', number> > & ({ readonly [K in 'cameraCut' | 'recovery']?: boolean } & { readonly cameraPos…`

### RenderFeatureWork

- **类型**: `interface`
- **签名**: `interface RenderFeatureWork { scope }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scope` | 是 | `RenderFeatureWorkScope` |

### RenderFeatureWorkPlan

- **类型**: `interface`
- **签名**: `interface RenderFeatureWorkPlan { submission?; placement?; waterView?; resources; passes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submission` | 否 | `'atomic'` |
| `placement` | 否 | `RenderFeaturePlacement` |
| `waterView` | 否 | `unknown` |
| `resources` | 是 | `readonly RenderFeatureResourceDeclaration[]` |
| `passes` | 是 | `readonly RenderFeaturePassDeclaration[]` |

### RenderFeatureWorkScope

- **类型**: `type`
- **签名**: `type RenderFeatureWorkScope = 'frame' | { readonly view: string }`

### RenderFrameCacheInspection

- **类型**: `type`
- **签名**: `type RenderFrameCacheInspection = Readonly< Record<'visibilityProjection' | 'temporalSnapshots', FrameCacheCounters> > & { readonly materialPipelineRequests?: FrameCacheCounters & { readonly keyChara…`

### RenderFrameInput

- **类型**: `type`
- **签名**: `type RenderFrameInput = ( | { readonly source: RenderWorldLease; readonly camera?: K.FrameCamera } | { readonly source: null; readonly camera?: never } ) & FrameDrawCommonOptions & { readonly fixedSt…`

### RenderGraphGenerationAllocationInspection

- **类型**: `type`
- **签名**: `type RenderGraphGenerationAllocationInspection = Readonly<Record<'generation', number>> & RenderGraphResourceAllocationInspection`

### RenderGraphResourceAllocationInspection

- **类型**: `type`
- **签名**: `type RenderGraphResourceAllocationInspection = Readonly< Record<'liveBytes' | 'pendingRetirementBytes' | 'peakBytes', number> > & Readonly<Record<'successfulAllocationCount' | 'successfulAllocationBy…`

### RenderingRequirements

- **类型**: `type`
- **签名**: `type RenderingRequirements = Partial< Pick<RenderProfile, Exclude<(typeof RENDERING_REQUIREMENT_KEYS)[number], 'ambientOcclusion'>> > & { readonly ambientOcclusion?: (SsaoParameterConfig & { readonly…`

### RenderInspection

- **类型**: `type`
- **签名**: `type RenderInspection = K.RenderInspectionCore< ReturnType<ShaderRegistry['programTemplateInspection']>, RhiCaps, WaterRenderGraphInspection >`

### RenderInspectionOptions

- **类型**: `interface`
- **签名**: `interface RenderInspectionOptions { fields?; receipt? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fields` | 否 | `readonly K[]` |
| `receipt` | 否 | `\| { readonly frameId: number; readonly deviceGeneration: number; readonly graphGeneration?: number …` |

### renderPipelineContribution

- **类型**: `const`
- **签名**: `T.AssetDecoderContribution<T.RenderPipelineAsset, "render-pipeline">`

### RenderProfile

- **类型**: `type`
- **签名**: `type RenderProfile = Omit<StandardProfile, 'renderPath'> & { readonly contactShadows?: boolean | undefined; readonly renderPath: StandardProfile['renderPath'] | 'auto'; }`

### RenderPublicationError

- **类型**: `class`
- **签名**: `class RenderPublicationError`

### RenderPublicationIdentity

- **类型**: `interface`
- **签名**: `interface RenderPublicationIdentity { source; epoch }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `epoch` | 是 | `number` |

### RenderQualityLimits

- **类型**: `type`
- **签名**: `type RenderQualityLimits = Partial< Omit< RenderQualityBudgets, | 'ambientOcclusion' | 'ssr' | 'sceneShortSide' | 'defaultDirectionalShadowFilter' | 'fastAerialDepth' > > & { readonly ambientOcclusio…`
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

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderTargetBrand]` | 是 | `'RenderTarget'` |

### RenderTargetAuthoring

- **类型**: `interface`
- **签名**: `interface RenderTargetAuthoring { createRenderTarget; resizeRenderTarget; createRenderTargetTextureSource; destroyRenderTarget }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `createRenderTarget` | 是 | `(descriptor: RenderTargetDescriptor) => RenderResult<RenderTarget, RenderError>` |
| `resizeRenderTarget` | 是 | `(target: RenderTarget, descriptor: RenderTargetDescriptor) => RenderResult<void, RenderError>` |
| `createRenderTargetTextureSource` | 是 | `(target: RenderTarget, sourceOptions: RenderTargetTextureSourceOptions) => RenderResult<RenderTargetTextureSource, RenderError>` |
| `destroyRenderTarget` | 是 | `(target: RenderTarget) => RenderResult<void, RenderError>` |

### RenderTargetDescriptor

- **类型**: `type`
- **签名**: `type RenderTargetDescriptor = | (RenderTargetDescriptorFacts & { readonly shape: '2d' | 'cube'; readonly depthOrArrayLayers?: never; }) | (RenderTargetDescriptorFacts & { readonly shape: RenderTarget…`

### RenderTargetEnvironment

- **类型**: `component`
- **签名**: `Component<"RenderTargetEnvironment", { readonly source: "shared<RenderTargetEnvironmentSource>"; }>`

### RenderTargetEnvironmentSource

- **类型**: `interface`
- **签名**: `interface RenderTargetEnvironmentSource { kind }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'render-target-environment'` |

### RenderTargetReadbackData

- **类型**: `type`
- **签名**: `type RenderTargetReadbackData = Readonly< Record<'frameId' | 'deviceGeneration' | 'mipLevel' | 'bytesPerRow' | 'byteLength', number> > & { readonly bytes: Uint8Array; readonly ticket: RenderTargetRea…`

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

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderTargetReadbackTicketBrand]` | 是 | `'RenderTargetReadbackTicket'` |

### RenderTargetTextureSource

- **类型**: `interface`
- **签名**: `interface RenderTargetTextureSource { source }`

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

### RenderWorldLease

- **类型**: `type`
- **签名**: `type RenderWorldLease = RenderReadLease`

### resolveBakeData

- **类型**: `const`
- **签名**: `(records: readonly BakeDataRecord[], current: (key: BakeDataKey) => BakeFingerprintInput | undefined) => BakeDataResolution`

### resolveLensEffects

- **类型**: `function`
- **签名**: `(input: LensEffectsDataLike | undefined) => Result<LensEffectsSnapshot | undefined, LensEffectsInvalidParameterError>`

### resolveLensFlare

- **类型**: `function`
- **签名**: `(input: LensFlareDataLike | undefined) => Result<LensFlareSnapshot | undefined, LensFlareInvalidParameterError>`

### resolveLightShafts

- **类型**: `function`
- **签名**: `(input: LightShaftsDataLike | undefined) => Result<LightShaftsSnapshot | undefined, LightShaftsInvalidParameterError>`

### resolveVisibility

- **类型**: `function`
- **签名**: `(world: World, hierarchy?: SceneHierarchySnapshot) => VisibilitySnapshot`

### resolveVisibleSurface

- **类型**: `function`
- **签名**: `(projection: Pick<VisibleSurfaceProjection, "records">, row: number, primitive: number) => Result<VisibleSurfaceIdentity | undefined, RhiError>`

### samplerContribution

- **类型**: `const`
- **签名**: `T.AssetDecoderContribution<T.SamplerAsset, "sampler">`

### SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax::scene-data::standard-gbuffer-normal-v2"`

### SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_SCHEMA

- **类型**: `const`
- **签名**: `"forgeax::scene-data::standard-surface-depth-v1"`

### SceneInstance

- **类型**: `component`
- **签名**: `Component<"SceneInstance", { readonly source: "asset<scene>"; readonly mapping: "array<entity>"; readonly state: "unique<SceneInstanceState>"; }>`

### ScreenSpaceReflection

- **类型**: `component`
- **签名**: `Component<"ScreenSpaceReflection", { readonly maxDistance: "f32"; readonly thickness: "f32"; readonly maxRoughness: "f32"; }>`

### ScreenSpaceReflectionData

- **类型**: `type`
- **签名**: `type ScreenSpaceReflectionData = ShapeOf<SchemaOf<typeof ScreenSpaceReflection>>`

### setActiveCamera

- **类型**: `function`
- **签名**: `(world: World, entity: number, viewEntity?: number) => void`

### setLightFunctionAtlasSettings

- **类型**: `function`
- **签名**: `(world: World, patch: LightFunctionAtlasSettingsPatch) => LightFunctionAtlasSettingsData`

### setRenderAblation

- **类型**: `function`
- **签名**: `(ablation: RenderAblation | undefined) => Result<RenderAblation | undefined, RenderAblationInvalidError>`

### SHADOW_ATLAS_DEFAULT_LAYERS

- **类型**: `const`
- **签名**: `4`

### ShadowParticipation

- **类型**: `component`
- **签名**: `Component<"ShadowParticipation", { readonly channels: "f64"; readonly cast: "bool"; readonly receive: "bool"; }>`

### ShadowRasterInspection

- **类型**: `type`
- **签名**: `type ShadowRasterInspection = Readonly<Record<'passCount' | 'drawCount', number>> & { readonly views: readonly ShadowRasterViewInspection[]; }`

### ShadowWorkloadObservation

- **类型**: `interface`
- **签名**: `interface ShadowWorkloadObservation { status; reason?; scope; views }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'complete' \| 'unavailable'` |
| `reason` | 否 | `'ui-only' \| 'view-not-captured' \| 'held-view' \| 'observation-budget'` |
| `scope` | 是 | `'display-views'` |
| `views` | 是 | `readonly (Readonly<Record<'viewKey' \| 'attachmentId', string>> & Readonly<Record<'viewId' \| 'viewGe…` |

### SKYBOX_MODE_CUBEMAP

- **类型**: `const`
- **签名**: `0`

### SkyboxBackground

- **类型**: `component`
- **签名**: `Component<"SkyboxBackground", { readonly equirect: "asset<equirect>"; readonly generatedEquirect: "asset<gpu-texture>"; readonly mode: "f32"; readonly rotation: "array<f32, 4>"; }>`

### SkyboxMode

- **类型**: `type`
- **签名**: `type SkyboxMode = 'cubemap'`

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

### SortKey

- **类型**: `component`
- **签名**: `Component<"SortKey", { readonly value: "f32"; }>`

### SpotLight

- **类型**: `component`
- **签名**: `Component<"SpotLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; readonly…`

### srgb

- **类型**: `function`
- **签名**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`

### SsrAdmissionIdentity

- **类型**: `type`
- **签名**: `type SsrAdmissionIdentity = Readonly< Readonly<Record<'sourceHead' | 'sourceTree' | 'lockSha256' | 'buildSha256', string>> >`

### SsrDependenciesInspection

- **类型**: `type`
- **签名**: `type SsrDependenciesInspection = { readonly [K in 'reflectionFallback' | 'format' | 'temporal' | 'admission']?: unknown; } & { readonly failure: Readonly<Record<'code' | 'expected' | 'hint', string>>…`

### SsrSpatialInspection

- **类型**: `type`
- **签名**: `type SsrSpatialInspection = { readonly [K in 'lane' | 'fallbackSource']?: string } & { readonly status: 'not-requested' | 'requested' | 'admitted' | 'fallback-only' | 'structural-only'; readonly cove…`

### StandardGiLumenMode

- **类型**: `type`
- **签名**: `type StandardGiLumenMode = 'screen-probe' | 'irradiance-field'`

### StandardGiProfile

- **类型**: `type`
- **签名**: `type StandardGiProfile = { readonly mode: 'off' } | StandardLumenHwrtGi`

### SubmittedEditorAssistanceFrame

- **类型**: `type`
- **签名**: `type SubmittedEditorAssistanceFrame = KernelSubmittedFrame<EntityHandle>`

### SubmittedTerrainHeightRequest

- **类型**: `type`
- **签名**: `type SubmittedTerrainHeightRequest = Readonly<Record<'entity' | 'x' | 'z', number>> & { readonly view?: string; readonly expectedAsset?: number; readonly expectedVersion?: number; }`

### summarizeSkyGpuPassTiming

- **类型**: `function`
- **签名**: `(frame: GpuPassTimingFrame) => SkyGpuPassTimingSummary`

### SurfaceDynamicInputFrame

- **类型**: `interface`
- **签名**: `interface SurfaceDynamicInputFrame { page; ranges?; projectionRevision; frameTime }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `page` | 是 | `ReadonlyDynamicInputPage` |
| `ranges` | 否 | `readonly DynamicInputRange[]` |
| `projectionRevision` | 是 | `number` |
| `frameTime` | 是 | `number` |

### SurfaceDynamicInputMemberIdentity

- **类型**: `interface`
- **签名**: `interface SurfaceDynamicInputMemberIdentity { worldIdentity; entityKey; drawItemIndex; instanceOrdinal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldIdentity` | 是 | `string` |
| `entityKey` | 是 | `number` |
| `drawItemIndex` | 是 | `number` |
| `instanceOrdinal` | 是 | `number` |

### SurfaceMaterialOptions

- **类型**: `type`
- **签名**: `type SurfaceMaterialOptions = | ({ readonly shadingModel: 'eye'; readonly irisRegion?: readonly [number, number, number]; readonly irisDepth?: number; } & ( | Partial< Pick<DefaultStandardOptions, 'b…`

### TemporalResourceInspection

- **类型**: `type`
- **签名**: `type TemporalResourceInspection = Readonly< Record< 'active' | 'candidate' | 'retiring' | 'activeBytes' | 'candidateBytes' | 'retiringBytes', number > >`

### Tonemap

- **类型**: `type`
- **签名**: `type Tonemap = | 'none' | 'reinhard-extended' | 'reinhard' | 'linear' | 'cineon' | 'aces-filmic' | 'agx' | 'neutral' | 'ue-filmic'`

### TONEMAP_ACES_FILMIC

- **类型**: `const`
- **签名**: `4`

### TONEMAP_AGX

- **类型**: `const`
- **签名**: `5`

### TONEMAP_CINEON

- **类型**: `const`
- **签名**: `3`

### TONEMAP_LINEAR

- **类型**: `const`
- **签名**: `2`

### TONEMAP_NEUTRAL

- **类型**: `const`
- **签名**: `6`

### TONEMAP_NONE

- **类型**: `const`
- **签名**: `0`

### TONEMAP_REINHARD

- **类型**: `const`
- **签名**: `7`

### TONEMAP_REINHARD_EXTENDED

- **类型**: `const`
- **签名**: `1`

### TONEMAP_UE_FILMIC

- **类型**: `const`
- **签名**: `8`

### TRANSPARENCY_SORTED

- **类型**: `const`
- **签名**: `0`

### TRANSPARENCY_WEIGHTED_BLENDED

- **类型**: `const`
- **签名**: `1`

### validateCameraBloom

- **类型**: `function`
- **签名**: `(bloom: number, threshold: number, intensity: number, smoothWidth: number, radius: number) => BloomEnabled`

### validateCameraColorGrading

- **类型**: `function`
- **签名**: `(temperature: number, tint: number, colorLutStrength: number) => void`

### validateCameraExposure

- **类型**: `function`
- **签名**: `(exposure: CameraExposure) => CameraExposure`

### validateDynamicGeometryMeshBudget

- **类型**: `function`
- **签名**: `(maxMeshBytes: number) => void`

### validateRectAreaLightData

- **类型**: `function`
- **签名**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`

### validateRenderProfile

- **类型**: `function`
- **签名**: `(profile: RenderProfile) => string | undefined`

### validateVolumetricFog

- **类型**: `function`
- **签名**: `(input: VolumetricFogAuthoring) => Result<ValidatedVolumetricFog, VolumeError>`

### VIEWPORT_OUTPUT_MODES

- **类型**: `const`
- **签名**: `readonly ["lit", "base-color", "world-normal", "geometric-normal", "metallic", "roughness", "material-ao", "screen-ao", "emissive", "depth", "lighting-only", "overview", "indirect-gi", "reflections",…`

### ViewportHitRequest

- **类型**: `type`
- **签名**: `type ViewportHitRequest = Readonly< Record<'x' | 'y' | 'width' | 'height' | 'afterFrameId' | 'deviceGeneration', number> > & { readonly worldIdentity: string; }`

### ViewportHitResult

- **类型**: `type`
- **签名**: `type ViewportHitResult = | ({ readonly kind: 'hit'; readonly entity: number } & SampledViewportHit) | ({ readonly kind: 'miss'; readonly entity: null } & SampledViewportHit) | { readonly kind: 'unava…`

### ViewportOutputExtension

- **类型**: `interface`
- **签名**: `interface ViewportOutputExtension { kind; getMode; setMode; resolveView }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'viewport-output-extension/1'` |
| `getMode` | 是 | `() => ViewportOutputMode` |
| `setMode` | 是 | `(mode: ViewportOutputMode) => void` |
| `resolveView` | 是 | `(input: ViewportOutputResolveInput) => ViewportOutputResolution` |

### ViewportOutputInspection

- **类型**: `type`
- **签名**: `type ViewportOutputInspection = Readonly< Record<'requestedMode' | 'effectiveMode', ViewportOutputMode> > & { readonly enabled: boolean; readonly activePath: 'native' | 'gbuffer-visualizer' | 'unavai…`

### ViewportOutputMode

- **类型**: `type`
- **签名**: `type ViewportOutputMode = (typeof VIEWPORT_OUTPUT_MODES)[number]`

### Visibility

- **类型**: `component`
- **签名**: `Component<"Visibility", { readonly state: "enum"; }>`

### VisibilityResolution

- **类型**: `interface`
- **签名**: `interface VisibilityResolution { intent; effective; source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `intent` | 是 | `VisibilityState` |
| `effective` | 是 | `'hidden' \| 'visible'` |
| `source` | 是 | `VisibilitySource` |

### VisibilitySnapshot

- **类型**: `type`
- **签名**: `type VisibilitySnapshot = Readonly< Record<'hasAnyIntent' | 'hasAnyHiddenIntent', boolean> > & { get(entity: EntityHandle): VisibilityResolution | undefined; effective(entity: EntityHandle): 'hidden'…`

### VisibilitySource

- **类型**: `type`
- **签名**: `type VisibilitySource = 'default' | 'self' | 'parent'`

### VisibilityState

- **类型**: `type`
- **签名**: `type VisibilityState = keyof typeof VisibilityStateValue`

### visibilityStateFromU32

- **类型**: `function`
- **签名**: `(value: number) => VisibilityState | undefined`

### VisibilityStateValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly inherited: 0; readonly hidden: 1; readonly visible: 2; }>`

### VolumeRecoveryState

- **类型**: `type`
- **签名**: `type VolumeRecoveryState = Readonly<Record<'generation' | 'deviceEpoch', number>> & { readonly [K in 'candidateGeneration' | 'lkgGeneration']?: number; } & { readonly [K in 'selectedLight']?: VolumeS…`

### VolumeSelectedLightFacts

- **类型**: `type`
- **签名**: `type VolumeSelectedLightFacts = Readonly< Record<'entity' | 'revision' | 'shadowTile', number> > & { readonly kind: VolumetricFogLightKind; readonly pointLightEntity?: number; readonly spotLightEntit…`

### VolumetricCloudLayer

- **类型**: `component`
- **签名**: `Component<"VolumetricCloudLayer", { readonly material: "asset<cloud-material>"; readonly materialInstance: "asset<cloud-material-instance>"; readonly enabled: "bool"; readonly bottomMeters: "f32"; re…`

### VolumetricFog

- **类型**: `component`
- **签名**: `Component<"VolumetricFog", { readonly light: "entity"; readonly spotLight: "entity"; readonly density: "asset<texture>"; readonly generatedDensity: "asset<gpu-texture>"; readonly boundsMin: "array<f3…`

### VolumetricFogAuthoring

- **类型**: `type`
- **签名**: `type VolumetricFogAuthoring = KernelVolumetricFogAuthoring<EntityHandle>`

### VolumetricFogExtract

- **类型**: `type`
- **签名**: `type VolumetricFogExtract = | { readonly status: 'off' } | { readonly status: 'available'; readonly fogs: readonly ValidatedVolumetricFog<TEntity>[]; readonly kept: readonly number[]; readonly budget…`

### volumetricFogImportance

- **类型**: `function`
- **签名**: `(bounds: VolumeBounds, eye: ArrayLike<number>) => number`

### VolumetricFogInspection

- **类型**: `type`
- **签名**: `type VolumetricFogInspection = Readonly< Record<'ownerCount' | 'deviceEpoch' | 'passCount' | 'sampleCount' | 'memoryBytes', number> > & Readonly<Record<'guid' | 'digest' | 'candidateDigest', string |…`

### VolumetricFogInspectionInput

- **类型**: `type`
- **签名**: `type VolumetricFogInspectionInput = { readonly [K in 'passCount' | 'sampleCount' | 'memoryBytes']?: number; } & { readonly authored: boolean; readonly capability: 'available' | 'unavailable'; readonl…`

### VolumetricFogInspectionStatus

- **类型**: `type`
- **签名**: `type VolumetricFogInspectionStatus = 'off' | 'available' | 'unavailable' | 'degraded'`

### VolumetricFogResourceFacts

- **类型**: `type`
- **签名**: `type VolumetricFogResourceFacts = Readonly< Record< | 'generation' | 'liveResourceCount' | 'currentBytes' | 'historyBytes' | 'scratchBytes' | 'bufferBytes' | 'totalBytes' | 'physicalResourceCount' | …`

### VolumetricFogResourceStage

- **类型**: `type`
- **签名**: `type VolumetricFogResourceStage = 'none' | 'candidate' | 'accepted' | 'lkg' | 'recovering'`

### VolumetricFogSamplingValue

- **类型**: `const`
- **签名**: `{ readonly noise: 0; readonly density: 1; readonly densityAlbedo: 2; readonly uniform: 3; }`

### WaterFluidDescriptorInspection

- **类型**: `interface`
- **签名**: `interface WaterFluidDescriptorInspection {  }`

### WaterGraphPassAccess

- **类型**: `interface`
- **签名**: `interface WaterGraphPassAccess { resource; usage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resource` | 是 | `string` |
| `usage` | 是 | `string` |

### WaterGraphPassInspection

- **类型**: `interface`
- **签名**: `interface WaterGraphPassInspection { name; kind; executionIndex; dependencies?; accesses }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `kind` | 是 | `string` |
| `executionIndex` | 是 | `number` |
| `dependencies` | 否 | `readonly string[]` |
| `accesses` | 是 | `readonly WaterGraphPassAccess[]` |

### WaterGraphResourceDescriptor

- **类型**: `interface`
- **签名**: `interface WaterGraphResourceDescriptor { kind; format?; usage?; size? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `format` | 否 | `string` |
| `usage` | 否 | `number` |
| `size` | 否 | `unknown` |

### WaterGraphResourceInspection

- **类型**: `interface`
- **签名**: `interface WaterGraphResourceInspection { label; origin?; physicalAllocationKey?; descriptor }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 是 | `string` |
| `origin` | 否 | `string` |
| `physicalAllocationKey` | 否 | `string` |
| `descriptor` | 是 | `WaterGraphResourceDescriptor` |

### WaterInfoDescriptorInspection

- **类型**: `interface`
- **签名**: `interface WaterInfoDescriptorInspection { ownerKey; worldId; worldIdentity; bodyGuid; bodyGeneration; outputGeneration; zoneGuid; zoneGeneration, … (+5) }`
- **说明**: One WaterInfo descriptor a frame published for a body.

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

### WaterInfoPublicationInspection

- **类型**: `interface`
- **签名**: `interface WaterInfoPublicationInspection { viewIdentity; frameGeneration; deviceGeneration; graphResourceVersion; targets; rows; unavailable }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewIdentity` | 是 | `string` |
| `frameGeneration` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `graphResourceVersion` | 是 | `string` |
| `targets` | 是 | `readonly Readonly<{ targetName: string; targetFormat: 'rgba16float' \| 'rgba32float'; bank: 0 \| 1; e…` |
| `rows` | 是 | `readonly WaterInfoDescriptorInspection[]` |
| `unavailable` | 是 | `readonly WaterInfoSourceAvailability[]` |

### WaterInfoSourceAvailability

- **类型**: `type`
- **签名**: `type WaterInfoSourceAvailability = Readonly<{ bodyGuid: string; bodyGeneration: number; field: string; guid?: string; }> & ( | Readonly<{ kind: 'pending'; guid: string }> | Readonly<{ kind: 'failed';…`
- **说明**: A source a body names that its WaterInfo row could not use this frame.

### WaterRenderGraphInspection

- **类型**: `interface`
- **签名**: `interface WaterRenderGraphInspection { generation; passes; resources; shared?; waterInfo?; fluidDescriptors? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `passes` | 是 | `readonly WaterGraphPassInspection[]` |
| `resources` | 是 | `readonly WaterGraphResourceInspection[]` |
| `shared` | 否 | `Readonly<{ frameId: number; deviceGeneration: number; graph: WaterRenderGraphInspection; }>` |
| `waterInfo` | 否 | `readonly WaterInfoPublicationInspection[]` |
| `fluidDescriptors` | 否 | `readonly WaterFluidDescriptorInspection[]` |

### WEBGPU_MIN_SAMPLED_TEXTURES_PER_SHADER_STAGE

- **类型**: `const`
- **签名**: `16`

### withClipping

- **类型**: `function`
- **签名**: `(material: MaterialAsset, options: ClippingOptions) => MaterialAsset`
- **说明**: Declare public clipping parameters and values on a supported material.

### XR_MOBILE_FORWARD_PROFILE

- **类型**: `const`
- **签名**: `StandardProfile`
