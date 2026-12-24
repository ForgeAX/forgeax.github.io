# @forgeax/engine/render

> ForgeAX Engine 0.7.2 · Tier: `game` · 437 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render';
```

## Exports

### admitPointsLines

- **Kind**: `function`
- **Signature**: `(input: PointsLinesAdmissionInput) => Result<PointsLinesAdmission, PointsLinesAdmissionError>`

### AMBIENT_OCCLUSION_INHERIT

- **Kind**: `const`
- **Signature**: `-1`

### AMBIENT_OCCLUSION_QUALITY_HIGH

- **Kind**: `const`
- **Signature**: `100`

### AmbientOcclusion

- **Kind**: `component`
- **Signature**: `Component<"AmbientOcclusion", { readonly enabled: "bool"; readonly radius: "f32"; readonly bias: "f32"; readonly intensity: "f32"; readonly power: "f32"; readonly fadeDistance: "f32"; readonly fadeRa…`

### AmbientOcclusionData

- **Kind**: `type`
- **Signature**: `type AmbientOcclusionData = ShapeOf<SchemaOf<typeof AmbientOcclusion>>`

### AndroidBackendPolicy

- **Kind**: `type`
- **Signature**: `type AndroidBackendPolicy = 'conservative' | 'permissive'`

### Antialias

- **Kind**: `type`
- **Signature**: `type Antialias = 'none' | 'fxaa' | 'msaa' | 'msaa-fxaa' | 'taa' | 'smaa' | 'tsr'`

### ANTIALIAS_FXAA

- **Kind**: `const`
- **Signature**: `1`

### ANTIALIAS_MSAA

- **Kind**: `const`
- **Signature**: `2`

### ANTIALIAS_MSAA_FXAA

- **Kind**: `const`
- **Signature**: `6`

### ANTIALIAS_NONE

- **Kind**: `const`
- **Signature**: `0`

### ANTIALIAS_SMAA

- **Kind**: `const`
- **Signature**: `4`

### ANTIALIAS_TAA

- **Kind**: `const`
- **Signature**: `3`

### ANTIALIAS_TSR

- **Kind**: `const`
- **Signature**: `5`

### appliedOutputColorSpace

- **Kind**: `function`
- **Signature**: `(colorSpace: OutputColorSpace) => OutputColorSpaceReport`

### AsymmetricFovTangents

- **Kind**: `type`
- **Signature**: `type AsymmetricFovTangents = Readonly< Record<'tanLeft' | 'tanRight' | 'tanUp' | 'tanDown', number> >`

### asymmetricPerspectiveReverseZ

- **Kind**: `function`
- **Signature**: `<TMat extends Float32Array>(out: TMat, fov: AsymmetricFovTangents, near: number, far: number) => TMat`

### Atmosphere

- **Kind**: `component`
- **Signature**: `Component<"Atmosphere", { readonly backgroundOnly: "bool"; readonly planetRadius: "f32"; readonly atmosphereHeight: "f32"; readonly rayleighScattering: "array<f32, 3>"; readonly rayleighScaleHeight: …`

### auditFullSceneFrameSequence

- **Kind**: `function`
- **Signature**: `(frames: readonly FullSceneFrameAuditInput[]) => FullSceneSequenceAuditResult`

### BakeDataKey

- **Kind**: `interface`
- **Signature**: `interface BakeDataKey {  }`

### BakeDataRecord

- **Kind**: `interface`
- **Signature**: `interface BakeDataRecord {  }`

### BakeDataResolution

- **Kind**: `interface`
- **Signature**: `interface BakeDataResolution {  }`

### BakeDataStaleDiagnostic

- **Kind**: `interface`
- **Signature**: `interface BakeDataStaleDiagnostic {  }`

### bakeFingerprint

- **Kind**: `const`
- **Signature**: `(input: BakeFingerprintInput) => string`

### BakeFingerprintInput

- **Kind**: `interface`
- **Signature**: `interface BakeFingerprintInput {  }`

### BLOOM_DISABLED

- **Kind**: `const`
- **Signature**: `0`

### BLOOM_ENABLED

- **Kind**: `const`
- **Signature**: `1`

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

### BloomQuality

- **Kind**: `type`
- **Signature**: `type BloomQuality = | typeof BLOOM_QUALITY_LOW | typeof BLOOM_QUALITY_MEDIUM | typeof BLOOM_QUALITY_HIGH`

### buildCubeCameraFaceViews

- **Kind**: `function`
- **Signature**: `<TMat extends Float32Array = Float32Array<ArrayBufferLike>, TVec extends ArrayLike<number> = ArrayLike<number>>(input: CubeCameraFaceViewInput<TVec>) => CubeCameraFaceView<TMat, TVec>[]`

### Camera

- **Kind**: `component`
- **Signature**: `Component<"Camera", { readonly cullMask: "f64"; readonly orderOpaqueByLayer: "bool"; readonly fov: "f32"; readonly aspect: "f32"; readonly near: "f32"; readonly far: "f32"; readonly projection: "f32"…`

### CAMERA_BLOOM_INTENSITY_MAX

- **Kind**: `const`
- **Signature**: `8`

### CAMERA_BLOOM_INTENSITY_MIN

- **Kind**: `const`
- **Signature**: `0`

### CAMERA_BLOOM_RADIUS_MAX

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_BLOOM_RADIUS_MIN

- **Kind**: `const`
- **Signature**: `0`

### CAMERA_BLOOM_SMOOTH_WIDTH_MAX

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_BLOOM_SMOOTH_WIDTH_MIN

- **Kind**: `const`
- **Signature**: `0`

### CAMERA_BLOOM_THRESHOLD_MAX

- **Kind**: `const`
- **Signature**: `65504`

### CAMERA_BLOOM_THRESHOLD_MIN

- **Kind**: `const`
- **Signature**: `-1`

### CAMERA_EXPOSURE_MODE_AUTO

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_EXPOSURE_MODE_AUTO_UE

- **Kind**: `const`
- **Signature**: `2`

### CAMERA_EXPOSURE_MODE_MANUAL

- **Kind**: `const`
- **Signature**: `0`

### CAMERA_PROJECTION_ASYMMETRIC_FOV

- **Kind**: `const`
- **Signature**: `2`

### CAMERA_PROJECTION_ORTHOGRAPHIC

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_PROJECTION_PERSPECTIVE

- **Kind**: `const`
- **Signature**: `0`

### CAMERA_TEMPERATURE_MAX

- **Kind**: `const`
- **Signature**: `40000`

### CAMERA_TEMPERATURE_MIN

- **Kind**: `const`
- **Signature**: `1000`

### CAMERA_TINT_MAX

- **Kind**: `const`
- **Signature**: `1`

### CAMERA_TINT_MIN

- **Kind**: `const`
- **Signature**: `-1`

### CameraData

- **Kind**: `type`
- **Signature**: `type CameraData = ShapeOf<SchemaOf<typeof Camera>>`

### CameraError

- **Kind**: `class`
- **Signature**: `class CameraError`

### CameraErrorCode

- **Kind**: `type`
- **Signature**: `type CameraErrorCode = | 'camera-exposure-invalid' | 'camera-color-grading-invalid' | 'camera-exposure-mode-invalid' | 'camera-tonemap-invalid' | 'camera-antialias-invalid' | 'camera-bloom-invalid' |…`

### CameraErrorDetail

- **Kind**: `type`
- **Signature**: `type CameraErrorDetail = Readonly<Record<'field' | 'expected', string>> & { readonly actual: number | string; }`

### CameraExposure

- **Kind**: `type`
- **Signature**: `type CameraExposure = | { readonly kind: 'manual'; readonly multiplier: number } | (Readonly<Record<'fallback' | 'compensationEv', number>> & { readonly kind: 'auto'; readonly adaptation?: 'ue-eye-ad…`

### cameraExposureColumns

- **Kind**: `function`
- **Signature**: `(exposure: CameraExposure) => CameraExposureColumnInput`

### cameraExposureFromColumns

- **Kind**: `function`
- **Signature**: `(input: CameraExposureColumnInput) => CameraExposure`

### CameraProjection

- **Kind**: `type`
- **Signature**: `type CameraProjection = 'perspective' | 'orthographic' | 'asymmetric-fov'`

### cameraProjectionFromF32

- **Kind**: `function`
- **Signature**: `(value: number) => CameraProjection`

### CameraView

- **Kind**: `component`
- **Signature**: `Component<"CameraView", { readonly viewport: "array<f32, 4>"; readonly order: "i32"; readonly resolutionScale: "f32"; readonly maxRenderShortSide: "u32"; readonly updateInterval: "u32"; readonly enab…`

### CameraViewData

- **Kind**: `type`
- **Signature**: `type CameraViewData = ShapeOf<SchemaOf<typeof CameraView>>`

### CameraViewInspection

- **Kind**: `type`
- **Signature**: `type CameraViewInspection = Readonly< Record<'entityKey' | 'width' | 'height' | 'renderedFrames', number> > & { readonly dynamicResolution: | DynamicResolutionInspection | undefined; readonly eye?: '…`

### CanvasTexture

- **Kind**: `class`
- **Signature**: `class CanvasTexture { update(), dispose() }`

### CapsuleShadow

- **Kind**: `component`
- **Signature**: `Component<"CapsuleShadow", {}>`

### CapsuleShadowFallbackReason

- **Kind**: `type`
- **Signature**: `type CapsuleShadowFallbackReason = | 'forward-path' | 'forward-direct-output' | 'forward-prepass-disabled' | 'pose-unavailable' | 'not-skinned' | 'no-shadow-capsules' | 'no-shadow-caster-pass' | 'no-…`

### CapsuleShadowInspection

- **Kind**: `type`
- **Signature**: `type CapsuleShadowInspection = Readonly< Record< 'requested' | 'admitted' | 'capsuleCount' | 'droppedCapsules' | 'tileCount' | 'tileOverflow', number > > & { readonly fallbacks: Readonly<Partial<Reco…`

### CaptureFaceKind

- **Kind**: `type`
- **Signature**: `type CaptureFaceKind = 'planar' | 'probe' | 'cube'`

### ClippingPlanes

- **Kind**: `component`
- **Signature**: `Component<"ClippingPlanes", { readonly planes: "array<f32, 24>"; readonly count: "u32"; readonly intersection: "bool"; readonly clipShadows: "bool"; readonly caps: "bool"; }>`

### clippingPlanesData

- **Kind**: `function`
- **Signature**: `(options: ClippingOptions) => ClippingPlanesDataLike`

### ClippingPlanesData

- **Kind**: `type`
- **Signature**: `type ClippingPlanesData = ShapeOf<SchemaOf<typeof ClippingPlanes>>`

### clothPoseWriter

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`

### ClusterLodDualViewSpec

- **Kind**: `interface`
- **Signature**: `interface ClusterLodDualViewSpec { kind; position; forward; coneOrCascadeParam; lodScale; targetPixelsPerEdge; weight; maxDistance }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'main' \| 'shadow'` |
| `position` | yes | `readonly [number, number, number]` |
| `forward` | yes | `readonly [number, number, number]` |
| `coneOrCascadeParam` | yes | `number` |
| `lodScale` | yes | `number` |
| `targetPixelsPerEdge` | yes | `number` |
| `weight` | yes | `number` |
| `maxDistance` | yes | `number` |

### createSceneDataCatalog

- **Kind**: `function`
- **Signature**: `(options: SceneDataCatalogOptions) => SceneDataCatalog`

### CUBE_CAMERA_FACE_ORDER

- **Kind**: `const`
- **Signature**: `readonly ["+X", "-X", "+Y", "-Y", "+Z", "-Z"]`

### CUBE_CAMERA_UPDATE_ONCE

- **Kind**: `const`
- **Signature**: `0`

### CubeCamera

- **Kind**: `component`
- **Signature**: `Component<"CubeCamera", { readonly target: "shared<RenderTarget>"; readonly near: "f32"; readonly far: "f32"; readonly updateIntent: "f32"; readonly requestVersion: "u32"; readonly faceBudget: "u32";…`

### CubeCameraFace

- **Kind**: `type`
- **Signature**: `type CubeCameraFace = (typeof CUBE_CAMERA_FACE_ORDER)[number]`

### CubeCameraFaceView

- **Kind**: `type`
- **Signature**: `type CubeCameraFaceView = Readonly<Record<'direction' | 'up', readonly [number, number, number]>> & Readonly<Record<'near' | 'far', number>> & Readonly<Record<'view' | 'projection' | 'viewProjection'…`

### CubeCameraFaceViewInput

- **Kind**: `type`
- **Signature**: `type CubeCameraFaceViewInput = Readonly< Record<'near' | 'far', number> > & { readonly position: TVec; }`

### DEFAULT_LIGHT_FUNCTION_ATLAS_SETTINGS

- **Kind**: `const`
- **Signature**: `LightFunctionAtlasSettingsData`

### DEFAULT_STANDARD_PROFILE

- **Kind**: `const`
- **Signature**: `StandardProfile`

### defaultViewportOutputInspection

- **Kind**: `function`
- **Signature**: `(enabled?: boolean) => ViewportOutputInspection`

### DepthOfField

- **Kind**: `component`
- **Signature**: `Component<"DepthOfField", { readonly focusDistance: "f32"; readonly fStop: "f32"; readonly sensorHeight: "f32"; readonly maxRadiusPixels: "f32"; readonly quality: "f32"; readonly blurSide: "f32"; }>`

### DepthOfFieldData

- **Kind**: `type`
- **Signature**: `type DepthOfFieldData = ShapeOf<SchemaOf<typeof DepthOfField>>`

### DepthOfFieldQualityValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly low: 0; readonly medium: 1; readonly high: 2; }>`

### DepthOfFieldSideValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly both: 0; readonly near: 1; readonly far: 2; }>`

### DirectionalLight

- **Kind**: `component`
- **Signature**: `Component<"DirectionalLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; r…`

### DirectionalShadowFilterLabel

- **Kind**: `type`
- **Signature**: `type DirectionalShadowFilterLabel = | 'pcf1' | 'pcf3' | 'pcf5' | 'pcssMedium' | 'pcssHigh' | 'pcfVogel' | 'pcfSoft' | 'pcfMobile3'`

### DirectionalShadowFilterValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly pcf1: 1; readonly pcf3: 2; readonly pcf5: 3; readonly pcssMedium: 4; readonly pcssHigh: 5; readonly pcfVogel: 6; readonly pcfSoft: 7; readonly pcfMobile3: 8; }>`

### DirectionalShadowQuality

- **Kind**: `type`
- **Signature**: `type DirectionalShadowQuality = | { readonly kind: 'pcf'; readonly kernel: 1 | 3 | 5 } | { readonly kind: 'pcf-vogel' } | { readonly kind: 'pcf-soft' } | { readonly kind: 'pcf-mobile-3' } | (Readonly…`

### displayP3

- **Kind**: `function`
- **Signature**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`

### DynamicGeometryCandidate

- **Kind**: `type`
- **Signature**: `type DynamicGeometryCandidate = Readonly< Record<'generation' | 'meshBytes' | 'revision' | 'topologyRevision', number> > & Readonly<Record<'owner' | 'world', object>> & { readonly [K in 'entity' | 'p…`

### DynamicGeometryError

- **Kind**: `class`
- **Signature**: `class DynamicGeometryError`

### DynamicGeometryOrdering

- **Kind**: `type`
- **Signature**: `type DynamicGeometryOrdering = { readonly world: object; readonly fixedStep: number }`

### DynamicGeometryPrepareInput

- **Kind**: `type`
- **Signature**: `type DynamicGeometryPrepareInput = K.DynamicGeometryPrepareInput<World>`

### DynamicGeometryReceipt

- **Kind**: `type`
- **Signature**: `type DynamicGeometryReceipt = Readonly< Record<'generation' | 'revision' | 'topologyRevision' | 'frameId' | 'deviceGeneration', number> > & { readonly candidateId: string; readonly fixedStep?: number…`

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

### DynamicResolutionData

- **Kind**: `type`
- **Signature**: `type DynamicResolutionData = ShapeOf<SchemaOf<typeof DynamicResolution>>`

### EcsClusterLodFullSceneDemandDriver

- **Kind**: `class`
- **Signature**: `class EcsClusterLodFullSceneDemandDriver { destroyReusableBuffers(), dispose(), bindWebGpuDevice(), setInstances(), getInstances(), setDemandMode(), getDemandMode(), setGpuRequestChannelConnected() }`

### EcsClusterLodHandoverAndBudgetDiagnostics

- **Kind**: `interface`
- **Signature**: `interface EcsClusterLodHandoverAndBudgetDiagnostics { deviceEpoch; streamingFrameSeq; prepareFrameSeq; highestSubmittedFrame; completedFrameWatermark; inFlightFrameIds; outOfOrderCompletedFrameIds; staleOrDuplicateCompletionCount, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `deviceEpoch` | yes | `number` |
| `streamingFrameSeq` | yes | `number` |
| `prepareFrameSeq` | yes | `number` |
| `highestSubmittedFrame` | yes | `number` |
| `completedFrameWatermark` | yes | `number` |
| `inFlightFrameIds` | yes | `readonly number[]` |
| `outOfOrderCompletedFrameIds` | yes | `readonly number[]` |
| `staleOrDuplicateCompletionCount` | yes | `number` |
| `failedCompletionCount` | yes | `number` |
| `lastCompletionError` | no | `string \| undefined` |
| `awaitingPostRecoveryRootFrame` | yes | `boolean` |
| `firstRecoveredRootFrameId` | yes | `number \| null` |
| `submittedFrameReceipts` | yes | `readonly EcsClusterLodSubmittedFrameReceipt[]` |
| `retiringMeshes` | yes | `readonly ClusterLodRetiredVersionedMeshRecord[]` |
| `reclaimedMeshHistory` | yes | `readonly ClusterLodReclaimedVersionedMeshEvent[]` |
| `totalReclaimedVersionedMeshes` | yes | `number` |
| `physicalSlots` | yes | `readonly ClusterLodStreamingSlotRecord[]` |
| `reclaimedSlotHistory` | yes | `readonly ClusterLodReclaimedSlotEvent[]` |
| `totalReclaimedPhysicalSlots` | yes | `number` |
| `residencyDiagnostics` | yes | `ClusterLodStreamingResidencyDiagnostics` |
| `publisherStats` | yes | `ClusterLodStreamingPublisherStats` |

### EcsClusterLodStreamedAssetDiagnostics

- **Kind**: `interface`
- **Signature**: `interface EcsClusterLodStreamedAssetDiagnostics { entryEpoch; meshKey; assetKey; activeKernelMeshKey; activelyDrawn; rootGeneration; publishedGeneration; rootPackByteLength, … (+27) }`

### EcsFullSceneDemandMode

- **Kind**: `type`
- **Signature**: `type EcsFullSceneDemandMode = 'gpu' | 'cpu'`

### EcsFullSceneDemandStepResult

- **Kind**: `interface`
- **Signature**: `interface EcsFullSceneDemandStepResult { stepSeq; demandMode; gpuRequestChannelConnected; feedbackStatus; emittedDeviceEpoch; totalRawEmitted; droppedByCapacity; mainViewDemandedPages, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `stepSeq` | yes | `number` |
| `demandMode` | yes | `EcsFullSceneDemandMode` |
| `gpuRequestChannelConnected` | yes | `boolean` |
| `feedbackStatus` | yes | `EcsGpuFeedbackBatchStatus` |
| `emittedDeviceEpoch` | yes | `number` |
| `totalRawEmitted` | yes | `number` |
| `droppedByCapacity` | yes | `number` |
| `mainViewDemandedPages` | yes | `number` |
| `shadowViewDemandedPages` | yes | `number` |
| `shadowOnlyDemandedPages` | yes | `number` |
| `startedFetchesThisStep` | yes | `number` |
| `evictedPagesThisStep` | yes | `number` |
| `mainViewEvictionsThisStep` | yes | `number` |
| `shadowViewEvictionsThisStep` | yes | `number` |
| `queuedOrInFlightRequests` | yes | `number` |
| `budgetDeferredMissingPages` | yes | `number` |
| `unmetGroupCount` | yes | `number` |
| `readbackStallMs` | no | `number \| undefined` |
| `isRefinementComplete` | yes | `boolean` |
| `ledger` | yes | `EcsFullSceneOverBudgetLedger` |

### EcsFullSceneDemandTelemetry

- **Kind**: `interface`
- **Signature**: `interface EcsFullSceneDemandTelemetry { demandMode; gpuRequestChannelConnected; totalSteps; gpuDispatchCount; cpuEvaluationCount; disconnectedNegativeControlSteps; hiddenCpuFallbackRequestsWhileDisconnected; validEmptyGpuBatches, … (+33) }`

### EcsFullSceneOverBudgetLedger

- **Kind**: `interface`
- **Signature**: `interface EcsFullSceneOverBudgetLedger { uniqueStreamedAssetCount; placedStreamedInstanceCount; rootAndDirectoryBytes; fullDetailDeduplicatedBytes; runtimeBudgetBytes; isOverBudgetScene; overBudgetRatio; currentSimultaneousLiveGpuBytes, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `uniqueStreamedAssetCount` | yes | `number` |
| `placedStreamedInstanceCount` | yes | `number` |
| `rootAndDirectoryBytes` | yes | `number` |
| `fullDetailDeduplicatedBytes` | yes | `number` |
| `runtimeBudgetBytes` | yes | `number \| null` |
| `isOverBudgetScene` | yes | `boolean` |
| `overBudgetRatio` | yes | `number \| null` |
| `currentSimultaneousLiveGpuBytes` | yes | `number` |
| `peakSimultaneousLiveGpuBytes` | yes | `number` |
| `measuredMaxHandoverOverlapBytes` | yes | `number` |
| `withinGpuBudget` | yes | `boolean` |

### EcsFullSceneStreamedInstancePlacement

- **Kind**: `interface`
- **Signature**: `interface EcsFullSceneStreamedInstancePlacement { meshKey; worldCenter; worldQuat?; maxScale; zoneTag? }`

| Member | Required | Type |
|---|---|---|
| `meshKey` | yes | `number` |
| `worldCenter` | yes | `readonly [number, number, number]` |
| `worldQuat` | no | `readonly [number, number, number, number] \| undefined` |
| `maxScale` | yes | `number` |
| `zoneTag` | no | `string \| undefined` |

### EDITOR_ASSISTANCE_LIMITS

- **Kind**: `const`
- **Signature**: `Readonly<{ selection: 256; contributions: 16; primitives: 4096; icons: 512; submittedFrames: 2; }>`

### editorAssistance

- **Kind**: `function`
- **Signature**: `(world: World) => EditorAssistanceState`

### EditorAssistanceAction

- **Kind**: `type`
- **Signature**: `type EditorAssistanceAction = KernelAction<EntityHandle>`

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

- **Kind**: `type`
- **Signature**: `type EditorAssistanceOptions = KernelOptions<EntityHandle>`

### EditorAssistancePick

- **Kind**: `type`
- **Signature**: `type EditorAssistancePick = KernelPick<EntityHandle>`

### EditorAssistancePickRequest

- **Kind**: `type`
- **Signature**: `type EditorAssistancePickRequest = Readonly< Record<'frameId' | 'deviceGeneration' | 'sourceMutationEpoch' | 'x' | 'y', number> > & Readonly<Record<'sourceIdentity' | 'viewIdentity', string>>`

### EditorAssistancePrimitive

- **Kind**: `type`
- **Signature**: `type EditorAssistancePrimitive = KernelPrimitive<EntityHandle>`

### EditorAssistanceState

- **Kind**: `class`
- **Signature**: `class EditorAssistanceState`

### EditorAssistanceVector

- **Kind**: `type`
- **Signature**: `type EditorAssistanceVector = readonly [number, number, number]`

### EMPTY_LIGHT_FUNCTION_ATLAS_STATS

- **Kind**: `const`
- **Signature**: `LightFunctionAtlasStatsData`

### ExternalTexture

- **Kind**: `interface`
- **Signature**: `interface ExternalTexture { source; kind; replace; release }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `ExternalTextureSource` |
| `kind` | yes | `ExternalTextureKind` |
| `replace` | yes | `(input: ExternalTextureInput) => Promise<RenderResult<void, RenderError>>` |
| `release` | yes | `() => RenderResult<void, RenderError>` |

### ExternalTextureInput

- **Kind**: `type`
- **Signature**: `type ExternalTextureInput = | { readonly kind: 'gpu-texture'; readonly texture: GPUTexture } | { readonly kind: 'video'; readonly source: HTMLVideoElement | VideoFrame }`

### ExternalTextureInvalidError

- **Kind**: `class`
- **Signature**: `class ExternalTextureInvalidError`

### ExternalTextureInvalidReason

- **Kind**: `type`
- **Signature**: `type ExternalTextureInvalidReason = | ExternalTextureInvalidReasonU0 | ExternalTextureInvalidReasonU1 | ExternalTextureInvalidReasonU2`

### ExternalTextureKind

- **Kind**: `type`
- **Signature**: `type ExternalTextureKind = ExternalTextureInput['kind']`

### ExternalTextureSource

- **Kind**: `interface`
- **Signature**: `interface ExternalTextureSource { source }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'external'` |

### ExternalTextureStateInvalidError

- **Kind**: `class`
- **Signature**: `class ExternalTextureStateInvalidError`

### ExternalTextureStateInvalidReason

- **Kind**: `type`
- **Signature**: `type ExternalTextureStateInvalidReason = | ExternalTextureStateInvalidReasonU0 | ExternalTextureStateInvalidReasonU1`

### extractVolumetricFog

- **Kind**: `function`
- **Signature**: `<TEntity = number>(inputs: readonly VolumetricFogAuthoring<TEntity>[], eye?: ArrayLike<number>) => Result<VolumetricFogExtract<TEntity>, VolumeError>`

### FeatureTextureObservation

- **Kind**: `type`
- **Signature**: `type FeatureTextureObservation = Extract< FrameDomainObservation, { readonly domain: 'feature-texture' } >`

### FeatureTextureReadbackResult

- **Kind**: `type`
- **Signature**: `type FeatureTextureReadbackResult = | { readonly ok: true; readonly value: readonly FeatureTextureObservation[] } | { readonly ok: false; readonly error: StructuredErrorReceipt }`

### fleshPoseWriter

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => ResultErr<EcsError> | ResultOk<(sequence: number, positions: Float32Array) => Result<void, EcsError>>`

### Fog

- **Kind**: `component`
- **Signature**: `Component<"Fog", { readonly color: "array<f32, 3>"; readonly density: "f32"; readonly heightFalloff: "f32"; readonly maxOpacity: "f32"; readonly mode: "enum"; readonly near: "f32"; readonly far: "f32…`

### FogModeValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly exp: 0; readonly exp2: 1; readonly linear: 2; }>`

### FramebufferSnapshotData

- **Kind**: `type`
- **Signature**: `type FramebufferSnapshotData = Readonly<Record<'frameId' | 'deviceGeneration', number>> & { readonly ticket: FramebufferSnapshotTicket; readonly camera: number | undefined; readonly region: Framebuff…`

### FramebufferSnapshotFailedDetail

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotFailedDetail { reason; expected; actual; frameId? }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `FramebufferSnapshotFailureReason` |
| `expected` | yes | `string` |
| `actual` | yes | `unknown` |
| `frameId` | no | `number` |

### FramebufferSnapshotRegion

- **Kind**: `type`
- **Signature**: `type FramebufferSnapshotRegion = Readonly<Record<'x' | 'y' | 'width' | 'height', number>>`

### FramebufferSnapshotRequest

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotRequest { region; destination?; camera? }`

| Member | Required | Type |
|---|---|---|
| `region` | yes | `FramebufferSnapshotRegion` |
| `destination` | no | `{ readonly x: number; readonly y: number }` |
| `camera` | no | `number` |

### FramebufferSnapshotTicket

- **Kind**: `interface`
- **Signature**: `interface FramebufferSnapshotTicket { [FramebufferSnapshotTicketBrand] }`

| Member | Required | Type |
|---|---|---|
| `[FramebufferSnapshotTicketBrand]` | yes | `'FramebufferSnapshotTicket'` |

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

### FramePresentation

- **Kind**: `type`
- **Signature**: `type FramePresentation = 'pending' | 'ready'`

### FramePresentationPendingReason

- **Kind**: `type`
- **Signature**: `type FramePresentationPendingReason = { readonly [K in 'entity' | 'submesh' | 'section']?: number; } & { readonly [K in 'featureIdentity' | 'view' | 'pass' | 'shader']?: string } & { readonly [K in '…`

### FrameReceipt

- **Kind**: `type`
- **Signature**: `type FrameReceipt = K.FrameReceiptCore< SubmittedEditorAssistanceFrame, ProfileFrameToken, RhiCaps['backendKind'] >`

### FrameReceiptObservation

- **Kind**: `type`
- **Signature**: `type FrameReceiptObservation = K.FrameReceiptObservationCore<MaterialDrawObservation>`

### freezeSubmittedEditorAssistanceFrame

- **Kind**: `function`
- **Signature**: `<TEntity = number>(frame: SubmittedEditorAssistanceFrame<TEntity>) => SubmittedEditorAssistanceFrame<TEntity>`

### FullSceneSequenceAuditResult

- **Kind**: `interface`
- **Signature**: `interface FullSceneSequenceAuditResult { ok; checkedFrameCount; firstBadFrameId; firstDefectKind; detail }`

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `boolean` |
| `checkedFrameCount` | yes | `number` |
| `firstBadFrameId` | yes | `number \| null` |
| `firstDefectKind` | yes | `FullSceneBadSampleDefectKind \| null` |
| `detail` | yes | `string \| null` |

### GeometryObservation

- **Kind**: `type`
- **Signature**: `type GeometryObservation = Readonly< Record<'otherViews' | 'shadows' | 'cpuDraws' | 'featureDraws', 'unobserved'> > & Readonly<Record<'frameId' | 'deviceGeneration' | 'commandCount', number>> & { rea…`

### getActiveCamera

- **Kind**: `function`
- **Signature**: `(world: World) => ActiveCamera | undefined`

### GiDiagnostics

- **Kind**: `interface`
- **Signature**: `interface GiDiagnostics { requestedMode; effectiveMode; gather; fallbackReason; active; activePasses; error? }`

| Member | Required | Type |
|---|---|---|
| `requestedMode` | yes | `GiRequestedMode` |
| `effectiveMode` | yes | `GiEffectiveMode` |
| `gather` | yes | `StandardGiLumenMode \| null` |
| `fallbackReason` | yes | `GiFallbackReason \| null` |
| `active` | yes | `boolean` |
| `activePasses` | yes | `readonly string[]` |
| `error` | no | `string \| undefined` |

### glyphTextGeometry

- **Kind**: `function`
- **Signature**: `(world: World, entity: EntityHandle) => MeshAsset | undefined`

### GpuDrivenProductionInspection

- **Kind**: `type`
- **Signature**: `type GpuDrivenProductionInspection = GpuDrivenStructureMetrics & ResourceClassSplitFields & Readonly<Record<'surfaceFrameRangeBuilds' | 'surfaceFrameMemberScans', number>> & Readonly<Record<'surfaceF…`

### GpuMeshVertexSource

- **Kind**: `component`
- **Signature**: `Component<"GpuMeshVertexSource", { readonly feature: "string"; readonly resource: "string"; }>`

### GpuPassTimingEntry

- **Kind**: `type`
- **Signature**: `type GpuPassTimingEntry = GpuPassTimingMeasuredEntry | GpuPassTimingUnmeasuredEntry`

### GpuPassTimingError

- **Kind**: `type`
- **Signature**: `type GpuPassTimingError = Readonly<Record<'expected' | 'hint', string>> & { readonly cause?: { readonly [key: string]: GpuPassTimingJson } | undefined; readonly code: GpuPassTimingErrorCode; readonly…`

### GpuPassTimingFrame

- **Kind**: `type`
- **Signature**: `type GpuPassTimingFrame = Readonly< Record< | 'frameId' | 'deviceGeneration' | 'graphGeneration' | 'timestampPeriodNanoseconds' | 'passCapacity' | 'executedPassCount' | 'measuredPassCount' | 'dropped…`

### GpuPassTimingObservation

- **Kind**: `type`
- **Signature**: `type GpuPassTimingObservation = | { readonly status: 'complete'; readonly frame: GpuPassTimingFrame } | { readonly status: 'partial'; readonly frame: GpuPassTimingFrame; readonly reason: GpuPassTimin…`

### GpuPassTimingOptions

- **Kind**: `type`
- **Signature**: `type GpuPassTimingOptions = { readonly [K in 'maxPassesPerFrame' | 'maxFramesInFlight']?: number | undefined; } & { readonly retentionFrames?: number | undefined; readonly measureCopyPasses?: boolean…`

### GpuPassTimingRef

- **Kind**: `type`
- **Signature**: `type GpuPassTimingRef = Readonly< Record<'frameId' | 'deviceGeneration' | 'graphGeneration', number> >`

### inspectPointShadow

- **Kind**: `function`
- **Signature**: `(snapshots: readonly PointShadowSnapshotLike[], shadowAtlasCapacity: number) => PointShadowInspection`

### inspectVolumetricFog

- **Kind**: `function`
- **Signature**: `(input: VolumetricFogInspectionInput) => VolumetricFogInspection`

### InstallReceivedWorldSystems

- **Kind**: `type`
- **Signature**: `type InstallReceivedWorldSystems = ( world: World, assets: AssetRegistry, ) => ReceivedWorldSystems`

### Instances

- **Kind**: `component`
- **Signature**: `Component<"Instances", { readonly transforms: "array<f32>"; }>`

### InstancesData

- **Kind**: `type`
- **Signature**: `type InstancesData = { readonly transforms: Float32Array }`

### isExternalTextureSource

- **Kind**: `function`
- **Signature**: `(source: unknown) => source is ExternalTextureSource`

### isOutputColorSpace

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is OutputColorSpace`

### isRenderFeatureTextureSource

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is RenderFeatureTextureSource`

### isViewportOutputMode

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ViewportOutputMode`

### Layer

- **Kind**: `component`
- **Signature**: `Component<"Layer", { readonly value: "i32"; }>`

### LensEffects

- **Kind**: `component`
- **Signature**: `Component<"LensEffects", { readonly vignetteIntensity: "f32"; readonly vignetteRadius: "f32"; readonly vignetteSoftness: "f32"; readonly vignetteColor: "array<f32, 3>"; readonly chromaticAberration: …`

### LensEffectsData

- **Kind**: `type`
- **Signature**: `type LensEffectsData = ShapeOf<SchemaOf<typeof LensEffects>>`

### LensEffectsSnapshot

- **Kind**: `type`
- **Signature**: `type LensEffectsSnapshot = Omit<LensEffectsDataLike, 'vignetteColor'> & { readonly vignetteColor: readonly number[]; }`

### LensFlare

- **Kind**: `component`
- **Signature**: `Component<"LensFlare", { readonly intensity: "f32"; readonly threshold: "f32"; readonly bokehSize: "f32"; readonly tint: "array<f32, 3>"; readonly ghostTints: "array<f32, 24>"; readonly ghostScales: …`

### LensFlareData

- **Kind**: `type`
- **Signature**: `type LensFlareData = ShapeOf<SchemaOf<typeof LensFlare>>`

### LensFlareSnapshot

- **Kind**: `type`
- **Signature**: `type LensFlareSnapshot = Readonly<Record<'intensity' | 'threshold' | 'bokehSize', number>> & Readonly<Record<'tint' | 'ghostTints' | 'ghostScales', readonly number[]>>`

### LIGHT_FUNCTION_UV_MODE_VALUE

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly repeat: 0; readonly clamp: 1; }>`

### LIGHT_SHAFTS_BOUNDS

- **Kind**: `const`
- **Signature**: `{ readonly intensity: readonly [0, 64]; readonly threshold: readonly [0, 65504]; readonly maxBrightness: readonly [0, 65504]; readonly falloffRadius: readonly [0.05, 4]; readonly occlusionDepthRange:…`

### LightFunction

- **Kind**: `component`
- **Signature**: `Component<"LightFunction", { readonly material: "asset<material>"; readonly scale: "array<f32, 3>"; readonly fadeDistance: "f32"; readonly disabledBrightness: "f32"; readonly uvMode: "enum"; readonly…`

### LightFunctionAtlasDebugPreviewLayout

- **Kind**: `type`
- **Signature**: `type LightFunctionAtlasDebugPreviewLayout = Readonly< Record<'sizePx' | 'rightPx' | 'topPx' | 'gridOpacity', number> >`

### LightFunctionAtlasSettings

- **Kind**: `resource`
- **Signature**: `Resource<LightFunctionAtlasSettingsData>`

### LightFunctionAtlasSettingsData

- **Kind**: `type`
- **Signature**: `type LightFunctionAtlasSettingsData = Readonly< Record<'enabled' | 'debugPreview', boolean> > & { readonly format: LightFunctionAtlasFormat; readonly edgeSize: number; readonly slotResolution: LightF…`

### LightFunctionAtlasSettingsPatch

- **Kind**: `type`
- **Signature**: `type LightFunctionAtlasSettingsPatch = { readonly [K in 'enabled' | 'debugPreview']?: boolean; } & { readonly format?: LightFunctionAtlasFormat; readonly edgeSize?: number; readonly slotResolution?: …`

### LightFunctionAtlasSlotResolution

- **Kind**: `type`
- **Signature**: `type LightFunctionAtlasSlotResolution = (typeof LIGHT_FUNCTION_ATLAS_SLOT_RESOLUTIONS)[number]`

### LightFunctionAtlasStats

- **Kind**: `resource`
- **Signature**: `Resource<LightFunctionAtlasStatsData>`

### LightFunctionAtlasStatsData

- **Kind**: `interface`
- **Signature**: `interface LightFunctionAtlasStatsData { activeLights; uniqueSlots; deduplicatedCount; evictedCount; degraded; enabled; format; edgeSize, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `activeLights` | yes | `number` |
| `uniqueSlots` | yes | `number` |
| `deduplicatedCount` | yes | `number` |
| `evictedCount` | yes | `number` |
| `degraded` | yes | `boolean` |
| `enabled` | yes | `boolean` |
| `format` | yes | `LightFunctionAtlasFormat` |
| `edgeSize` | yes | `number` |
| `slotResolution` | yes | `LightFunctionAtlasSlotResolution` |
| `atlasResolution` | yes | `number` |
| `atlasMemoryBytes` | yes | `number` |
| `maxSlots` | yes | `number` |
| `slotAssignments` | yes | `readonly LightFunctionAtlasSlotAssignment[]` |

### LIGHTING_CHANNELS_DEFAULT

- **Kind**: `const`
- **Signature**: `4294967295`

### LightShafts

- **Kind**: `component`
- **Signature**: `Component<"LightShafts", { readonly intensity: "f32"; readonly threshold: "f32"; readonly maxBrightness: "f32"; readonly falloffRadius: "f32"; readonly occlusionDepthRange: "f32"; readonly samples: "…`

### LightShaftsData

- **Kind**: `type`
- **Signature**: `type LightShaftsData = ShapeOf<SchemaOf<typeof LightShafts>>`

### LightShaftsSnapshot

- **Kind**: `type`
- **Signature**: `type LightShaftsSnapshot = Readonly< Record< | 'intensity' | 'threshold' | 'maxBrightness' | 'falloffRadius' | 'occlusionDepthRange' | 'samples', number > > & { readonly tint: readonly [number, numbe…`

### LineCap

- **Kind**: `type`
- **Signature**: `type LineCap = keyof typeof LineCapValue`

### lineCapFromU32

- **Kind**: `function`
- **Signature**: `(v: number) => LineCap | undefined`

### LineCapValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly butt: 0; readonly round: 1; }>`

### Lines

- **Kind**: `component`
- **Signature**: `Component<"Lines", { readonly width: "f32"; readonly widthUnits: "enum"; readonly cap: "enum"; readonly dashSize: "f32"; readonly gapSize: "f32"; readonly dashOffset: "f32"; }>`

### LinesStyleInput

- **Kind**: `type`
- **Signature**: `type LinesStyleInput = { readonly [K in 'width' | 'widthUnits' | 'cap' | 'dashSize' | 'gapSize']?: number; } & { readonly dashOffset?: number }`

### LineWidthUnits

- **Kind**: `type`
- **Signature**: `type LineWidthUnits = keyof typeof LineWidthUnitsValue`

### lineWidthUnitsFromU32

- **Kind**: `function`
- **Signature**: `(v: number) => LineWidthUnits | undefined`

### LineWidthUnitsValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`

### LocalExposure

- **Kind**: `component`
- **Signature**: `Component<"LocalExposure", { readonly highlightContrastScale: "f32"; readonly shadowContrastScale: "f32"; readonly detailStrength: "f32"; readonly blurredLuminanceBlend: "f32"; readonly blurredLumina…`

### LocalExposureData

- **Kind**: `type`
- **Signature**: `type LocalExposureData = ShapeOf<SchemaOf<typeof LocalExposure>>`

### materialContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<MaterialRootAsset, "material">`

### Materials

- **Kind**: `const`
- **Signature**: `{ readonly decal: (o: DecalOptions) => T.MaterialRootAsset; readonly lightFunction: (options: LightFunctionMaterialOptions) => T.MaterialRootAsset; readonly lightFunctionPreview: (o?: { readonly mode…`

### materialSampledTextureBudget

- **Kind**: `function`
- **Signature**: `(world: World, _assets: AssetRegistry, materialHandle: number, limit?: number) => MaterialSampledTextureBudget | undefined`

### MaterialSampledTextureBudget

- **Kind**: `interface`
- **Signature**: `interface MaterialSampledTextureBudget { limit; required; transmission; conflicts; parallax }`

| Member | Required | Type |
|---|---|---|
| `limit` | yes | `number` |
| `required` | yes | `number` |
| `transmission` | yes | `'none' \| 'dedicated' \| 'shared' \| 'exceeded'` |
| `conflicts` | yes | `readonly string[]` |
| `parallax` | yes | `'none' \| 'parallax' \| 'normal-mapping'` |

### MAX_VOLUMETRIC_FOG_OWNERS

- **Kind**: `const`
- **Signature**: `11`

### MeshDrawParameters

- **Kind**: `component`
- **Signature**: `Component<"MeshDrawParameters", { readonly x: "f32"; readonly y: "f32"; readonly z: "f32"; readonly w: "f32"; readonly extraX: "f32"; readonly extraY: "f32"; readonly extraZ: "f32"; readonly extraW: …`

### MeshFilter

- **Kind**: `component`
- **Signature**: `Component<"MeshFilter", { readonly assetHandle: "asset<mesh>"; }>`

### MeshRenderer

- **Kind**: `component`
- **Signature**: `Component<"MeshRenderer", { readonly renderLayers: "f64"; readonly frustumCulled: "bool"; readonly lightingChannels: "f64"; readonly tint: "array<f32, 4>"; readonly materials: "array<asset<material>>…`

### MeshResidencyError

- **Kind**: `class`
- **Signature**: `class MeshResidencyError`

### MotionBlur

- **Kind**: `component`
- **Signature**: `Component<"MotionBlur", { readonly shutterAngle: "f32"; readonly maxRadiusPixels: "f32"; readonly sampleCount: "f32"; readonly targetFps: "f32"; }>`

### MotionBlurInvalidParamsDetail

- **Kind**: `type`
- **Signature**: `type MotionBlurInvalidParamsDetail = Readonly<Record<'min' | 'max', number>> & { readonly field: keyof MotionBlurParams; readonly value: unknown; readonly integer?: boolean; }`

### MotionBlurParams

- **Kind**: `type`
- **Signature**: `type MotionBlurParams = Readonly< Record<'shutterAngle' | 'maxRadiusPixels' | 'sampleCount' | 'targetFps', number> >`

### MotionBlurValidationError

- **Kind**: `class`
- **Signature**: `class MotionBlurValidationError`

### orthographic

- **Kind**: `function`
- **Signature**: `(opts: CameraOrthographicOpts) => CameraPod`

### OutputColorSpace

- **Kind**: `type`
- **Signature**: `type OutputColorSpace = RgbColorSpace`

### OutputColorSpaceFallbackObservation

- **Kind**: `type`
- **Signature**: `type OutputColorSpaceFallbackObservation = | 'configure-rejected' | 'configuration-absent' | 'color-space-absent' | 'color-space-mismatch'`

### OutputColorSpaceReport

- **Kind**: `type`
- **Signature**: `type OutputColorSpaceReport = | (Readonly<Record<'requested' | 'effective', OutputColorSpace>> & { readonly status: 'applied' }) | { readonly status: 'fallback'; readonly requested: 'display-p3'; rea…`

### parseRenderAblation

- **Kind**: `function`
- **Signature**: `(text: string) => Result<RenderAblation, RenderAblationInvalidError>`

### perspective

- **Kind**: `function`
- **Signature**: `(opts: CameraPerspectiveOpts) => CameraPod`

### pickSubmittedEditorAssistance

- **Kind**: `function`
- **Signature**: `<TEntity = number>(frame: SubmittedEditorAssistanceFrame<TEntity> | undefined, request: EditorAssistancePickRequest) => EditorAssistancePick<TEntity>`

### PlanarReflection

- **Kind**: `component`
- **Signature**: `Component<"PlanarReflection", { readonly target: "shared<RenderTarget>"; readonly normal: "array<f32, 3>"; readonly distance: "f32"; readonly clipBias: "f32"; readonly distortion: "f32"; readonly pre…`

### PlanarReflectionData

- **Kind**: `type`
- **Signature**: `type PlanarReflectionData = ShapeOf<SchemaOf<typeof PlanarReflection>>`

### PointLight

- **Kind**: `component`
- **Signature**: `Component<"PointLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; readonly intensity: "f32"; readonly range: "…`

### PointLightShadow

- **Kind**: `component`
- **Signature**: `Component<"PointLightShadow", { readonly shadowProjection: "enum"; readonly shadowPosition: "array<f32, 3>"; readonly shadowCasterChannels: "f64"; readonly staticShadowCache: "bool"; readonly shadowA…`

### Points

- **Kind**: `component`
- **Signature**: `Component<"Points", { readonly size: "f32"; readonly minPixelSize: "f32"; readonly sizeUnits: "enum"; readonly shape: "enum"; }>`

### PointShadowInspection

- **Kind**: `type`
- **Signature**: `type PointShadowInspection = Readonly< Record< 'requested' | 'admitted' | 'shadowed' | 'shadowAtlasOccupancy' | 'shadowAtlasCapacity', number > > & { readonly status: 'unavailable' | 'inactive' | 're…`

### PointShape

- **Kind**: `type`
- **Signature**: `type PointShape = keyof typeof PointShapeValue`

### pointShapeFromU32

- **Kind**: `function`
- **Signature**: `(v: number) => PointShape | undefined`

### PointShapeValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly square: 0; readonly circle: 1; readonly soft: 2; }>`

### PointSizeUnits

- **Kind**: `type`
- **Signature**: `type PointSizeUnits = keyof typeof PointSizeUnitsValue`

### pointSizeUnitsFromU32

- **Kind**: `function`
- **Signature**: `(v: number) => PointSizeUnits | undefined`

### PointSizeUnitsValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly pixels: 0; readonly world: 1; }>`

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

- **Kind**: `type`
- **Signature**: `type PointsLinesAdmissionLimits = { readonly [K in 'maxPoints' | 'maxSegments']?: number }`

### PointsStyleInput

- **Kind**: `type`
- **Signature**: `type PointsStyleInput = { readonly [K in 'size' | 'minPixelSize' | 'sizeUnits' | 'shape']?: number; }`

### PostProcessParams

- **Kind**: `component`
- **Signature**: `Component<"PostProcessParams", { readonly shader: "string"; readonly data: "array<u8>"; }>`

### PreparedMeshResidency

- **Kind**: `type`
- **Signature**: `type PreparedMeshResidency = { isCurrent(): boolean; commit(entity: number): boolean; cancel(): void; }`

### PreparedPublishedMeshResidency

- **Kind**: `type`
- **Signature**: `type PreparedPublishedMeshResidency = KPreparedPublishedMeshResidency<FrameReceipt>`

### ProjectedDecal

- **Kind**: `component`
- **Signature**: `Component<"ProjectedDecal", { readonly material: "asset<material>"; readonly order: "i32"; readonly opacity: "f32"; readonly normalThreshold: "f32"; readonly colorOpacity: "f32"; readonly normalOpaci…`

### PublishedMeshPreparation

- **Kind**: `interface`
- **Signature**: `interface PublishedMeshPreparation { meshHandle; revision; mesh; pipelinePreparation? }`

| Member | Required | Type |
|---|---|---|
| `meshHandle` | yes | `AssetHandle<'mesh'>` |
| `revision` | yes | `number` |
| `mesh` | yes | `MeshAsset` |
| `pipelinePreparation` | no | `{ readonly entity: number; readonly materials: unknown; readonly transform: unknown; readonly templ…` |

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

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `number` |
| `release` | yes | `() => void` |

### PublishedRenderFrameInput

- **Kind**: `type`
- **Signature**: `type PublishedRenderFrameInput = KPublishedRenderFrameInput<TPublication, RenderFrameInput['geometryLane']>`

### publishLightFunctionAtlasStats

- **Kind**: `function`
- **Signature**: `(world: World, stats: LightFunctionAtlasStatsData) => void`

### querySubmittedTerrainHeight

- **Kind**: `function`
- **Signature**: `(receipt: FrameReceipt, req: SubmittedTerrainHeightRequest) => Promise<Result<number | undefined, TerrainError>>`

### readEditorAssistance

- **Kind**: `function`
- **Signature**: `(world: World) => EditorAssistanceState | undefined`

### readLightFunctionAtlasSettings

- **Kind**: `function`
- **Signature**: `(world: World) => LightFunctionAtlasSettingsData`

### readLightFunctionAtlasStats

- **Kind**: `function`
- **Signature**: `(world: World) => LightFunctionAtlasStatsData`

### ReadonlyDynamicInputPage

- **Kind**: `class`
- **Signature**: `class ReadonlyDynamicInputPage { create(), capture(), fromSnapshot(), applySnapshot(), writeRecord(), reserveRange(), captureRange(), beginUpload() }`

### ReceivedWorldSystems

- **Kind**: `interface`
- **Signature**: `interface ReceivedWorldSystems { reconcile; dispose }`

| Member | Required | Type |
|---|---|---|
| `reconcile` | yes | `() => void` |
| `dispose` | yes | `() => Promise<void> \| undefined` |

### RectAreaLight

- **Kind**: `component`
- **Signature**: `Component<"RectAreaLight", { readonly lightingChannels: "f64"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; readonly intensity: "f32"; readonly width…`

### REFLECTION_PROBE_UPDATE_ON_CHANGE

- **Kind**: `const`
- **Signature**: `1`

### REFLECTION_PROBE_UPDATE_ONCE

- **Kind**: `const`
- **Signature**: `0`

### ReflectionProbe

- **Kind**: `component`
- **Signature**: `Component<"ReflectionProbe", { readonly halfExtents: "array<f32, 3>"; readonly priority: "f32"; readonly boxProjection: "bool"; readonly intensity: "f32"; readonly resolution: "u32"; readonly updateI…`

### RENDER_PHASE_CATALOG

- **Kind**: `const`
- **Signature**: `readonly string[]`

### renderAblation

- **Kind**: `function`
- **Signature**: `() => RenderAblation | undefined`

### RenderAblation

- **Kind**: `type`
- **Signature**: `type RenderAblation = { readonly [K in 'shadowRaster' | 'shadowSampling' | 'bloom' | 'fxaa']?: boolean; } & { readonly [K in 'punctualLights' | 'renderScale']?: number }`

### renderComponentsPlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`

### Renderer

- **Kind**: `interface`
- **Signature**: `interface Renderer { captureRenderTargetEnvironment; prepareRenderTargetEnvironment; prepareTextureResidency; prepareDynamicGeometryPipelines; setSurfaceDynamicInput; attach; prepareDynamicGeometry; prepareDynamicGeometryCandidates, … (+39) }`

### RendererContractFailureError

- **Kind**: `class`
- **Signature**: `class RendererContractFailureError`

### RendererEvent

- **Kind**: `type`
- **Signature**: `type RendererEvent = | (Readonly<Record<'previous' | 'current', K.RendererState>> & { readonly kind: 'state-changed' }) | { readonly kind: 'error'; readonly error: K.RenderError } | (Readonly<Record<…`

### RendererOperationError

- **Kind**: `class`
- **Signature**: `class RendererOperationError`

### RendererOptions

- **Kind**: `type`
- **Signature**: `type RendererOptions = K.RendererOptionsCore< TaskExecutor, UiPaintSource, RenderPublicationIdentity, RenderFeature<unknown>, InstallReceivedWorldSystems, CreateKernelWater, Profiler, RhiCanvasTarget…`

### RenderError

- **Kind**: `type`
- **Signature**: `type RenderError = LiveRenderError | RetiredRenderError`

### RenderErrorCode

- **Kind**: `type`
- **Signature**: `type RenderErrorCode = RenderError['code']`

### RendererState

- **Kind**: `type`
- **Signature**: `type RendererState = 'alive' | 'device-lost' | 'recovering' | 'faulted' | 'disposed'`

### RenderFeature

- **Kind**: `type`
- **Signature**: `type RenderFeature = K.KernelDeclarativeRenderFeature< FrameData, RenderFeatureExtractContext, RenderFeaturePlanContext, K.RenderError, K.RenderFeatureCapturePolicy, K.RenderFeatureCompletion, K.Fram…`

### RenderFeatureCapabilityKey

- **Kind**: `type`
- **Signature**: `type RenderFeatureCapabilityKey = BooleanCapabilityKey`

### RenderFeatureCapturePolicy

- **Kind**: `type`
- **Signature**: `type RenderFeatureCapturePolicy = | 'display-only' | 'all' | { readonly faces: readonly CaptureFaceKind[] }`

### RenderFeatureCompletion

- **Kind**: `type`
- **Signature**: `type RenderFeatureCompletion = Readonly<Record<'frameId' | 'deviceGeneration', number>> & { readonly graphGeneration?: number; }`

### RenderFeatureDiagnostics

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureDiagnostics { identity; order; status; latestError; inspection? }`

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

### RenderFeatureExtractContext

- **Kind**: `type`
- **Signature**: `type RenderFeatureExtractContext = K.KernelDeclarativeExtractContext< World, RenderFeatureExtractView, MaterialCookRasterContext, VisibilitySnapshot, EntityHandle, K.RenderError, ScheduleWorkScope, A…`

### RenderFeatureExtractView

- **Kind**: `type`
- **Signature**: `type RenderFeatureExtractView = K.KernelDeclarativeExtractView< RenderFeatureFrameContext, CameraSnapshot >`

### RenderFeatureFrameContext

- **Kind**: `type`
- **Signature**: `type RenderFeatureFrameContext = K.KernelDeclarativeFrameContext< ExtractedCloudLayer, K.RenderFeatureViewContext >`

### RenderFeatureGraphInspection

- **Kind**: `type`
- **Signature**: `type RenderFeatureGraphInspection = Readonly< Record<'planRevision' | 'signatureValidationCalls', number> > & Readonly<Record<'signatureValidationBytes' | 'signatureValidationChars', number>> & Reado…`

### RenderFeatureGraphResourceState

- **Kind**: `type`
- **Signature**: `type RenderFeatureGraphResourceState = K.KernelRenderFeatureGraphResourceState`

### RenderFeatureHiddenEntityReport

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureHiddenEntityReport { entity }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |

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
- **Signature**: `type RenderFeaturePassDeclaration = ( | (Readonly<Record<'name' | 'bindings' | 'destination', string>> & Readonly<Record<'width' | 'height' | 'vertexCount', number>> & { readonly kind: 'deformation-t…`

### RenderFeaturePlacement

- **Kind**: `type`
- **Signature**: `type RenderFeaturePlacement = RenderFeaturePlacementU0 | RenderFeaturePlacementU1`

### RenderFeaturePlan

- **Kind**: `type`
- **Signature**: `type RenderFeaturePlan = | ({ readonly [K in 'native' | 'sourceFeedback' | 'readbacks']?: never } & { readonly pendingSource: { readonly resource: string; readonly reason: string }; readonly work: re…`

### RenderFeaturePlanContext

- **Kind**: `type`
- **Signature**: `type RenderFeaturePlanContext = K.KernelDeclarativePlanContext< ScheduleWorkScope, K.RenderFeatureNativePlanBuilder, Asset, RenderResourceScope['resolveMaterialTemplate'], MaterialCookRasterContext, …`

### RenderFeaturePlanView

- **Kind**: `type`
- **Signature**: `type RenderFeaturePlanView = K.KernelDeclarativePlanView< K.MotionBlurParams, K.RenderExtent, K.RenderFeatureLogicalTarget, K.SceneDataCatalog >`

### RenderFeatureResourceDeclaration

- **Kind**: `type`
- **Signature**: `type RenderFeatureResourceDeclaration = | RenderFeatureFullscreenProgramDeclaration | { readonly kind: 'feature-texture-reference'; readonly name: string; readonly source: RenderFeatureTextureSource;…`

### RenderFeatureSamplerDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeatureSamplerDescriptor = Omit<GPUSamplerDescriptor, 'label'>`

### RenderFeatureSceneSdfDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeatureSceneSdfDescriptor = Readonly< Record<'spacing' | 'maxDistance' | 'maxInstances' | 'maxFieldBytes', number> > & { readonly origin: readonly [number, number, number]; readonly dimens…`

### RenderFeatureShaderModuleMode

- **Kind**: `type`
- **Signature**: `type RenderFeatureShaderModuleMode = 'validated' | 'immediate'`

### RenderFeatureStatus

- **Kind**: `type`
- **Signature**: `type RenderFeatureStatus = 'active' | 'failed' | 'disabled' | 'disposed'`

### RenderFeatureSubmission

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureSubmission { works }`

| Member | Required | Type |
|---|---|---|
| `works` | yes | `readonly { readonly scope: RenderFeatureWorkScope; readonly passes: readonly { readonly name: strin…` |

### RenderFeatureTemporalStage

- **Kind**: `type`
- **Signature**: `type RenderFeatureTemporalStage = Readonly<Record<'epoch' | 'tick', number>> & { readonly timeline: string; readonly phase: 'restore' | 'producer' | 'consumer'; }`

### RenderFeatureTextureDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeatureTextureDescriptor = Readonly<Record<'width' | 'height', number>> & { readonly layers?: number; readonly format: TextureFormat; readonly dimension?: '2d' | '2d-array'; readonly usage…`

### RenderFeatureTextureReference

- **Kind**: `type`
- **Signature**: `type RenderFeatureTextureReference = Readonly< Record<'featureIdentity' | 'name' | 'viewIdentity', string> > & { readonly sampleCount: 1; readonly format: TextureFormat; readonly kind: 'feature-textu…`

### renderFeatureTextureSource

- **Kind**: `function`
- **Signature**: `(targetName: string) => RenderTextureSourceToken & { readonly source: "feature"; }`

### RenderFeatureTextureSource

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureTextureSource { source; name }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'feature'` |
| `name` | yes | `string` |

### RenderFeatureViewContext

- **Kind**: `type`
- **Signature**: `type RenderFeatureViewContext = Readonly< Record<'width' | 'height' | 'cameraRevision' | 'deviceGeneration', number> > & ({ readonly [K in 'cameraCut' | 'recovery']?: boolean } & { readonly cameraPos…`

### RenderFeatureWork

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureWork { scope }`

| Member | Required | Type |
|---|---|---|
| `scope` | yes | `RenderFeatureWorkScope` |

### RenderFeatureWorkPlan

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureWorkPlan { submission?; placement?; waterView?; resources; passes }`

| Member | Required | Type |
|---|---|---|
| `submission` | no | `'atomic'` |
| `placement` | no | `RenderFeaturePlacement` |
| `waterView` | no | `unknown` |
| `resources` | yes | `readonly RenderFeatureResourceDeclaration[]` |
| `passes` | yes | `readonly RenderFeaturePassDeclaration[]` |

### RenderFeatureWorkScope

- **Kind**: `type`
- **Signature**: `type RenderFeatureWorkScope = 'frame' | { readonly view: string }`

### RenderFrameCacheInspection

- **Kind**: `type`
- **Signature**: `type RenderFrameCacheInspection = Readonly< Record<'visibilityProjection' | 'temporalSnapshots', FrameCacheCounters> > & { readonly materialPipelineRequests?: FrameCacheCounters & { readonly keyChara…`

### RenderFrameInput

- **Kind**: `type`
- **Signature**: `type RenderFrameInput = ( | { readonly source: RenderWorldLease; readonly camera?: K.FrameCamera } | { readonly source: null; readonly camera?: never } ) & FrameDrawCommonOptions & { readonly fixedSt…`

### RenderGraphGenerationAllocationInspection

- **Kind**: `type`
- **Signature**: `type RenderGraphGenerationAllocationInspection = Readonly<Record<'generation', number>> & RenderGraphResourceAllocationInspection`

### RenderGraphResourceAllocationInspection

- **Kind**: `type`
- **Signature**: `type RenderGraphResourceAllocationInspection = Readonly< Record<'liveBytes' | 'pendingRetirementBytes' | 'peakBytes', number> > & Readonly<Record<'successfulAllocationCount' | 'successfulAllocationBy…`

### RenderingRequirements

- **Kind**: `type`
- **Signature**: `type RenderingRequirements = Partial< Pick<RenderProfile, Exclude<(typeof RENDERING_REQUIREMENT_KEYS)[number], 'ambientOcclusion'>> > & { readonly ambientOcclusion?: (SsaoParameterConfig & { readonly…`

### RenderInspection

- **Kind**: `type`
- **Signature**: `type RenderInspection = K.RenderInspectionCore< ReturnType<ShaderRegistry['programTemplateInspection']>, RhiCaps, WaterRenderGraphInspection >`

### RenderInspectionOptions

- **Kind**: `interface`
- **Signature**: `interface RenderInspectionOptions { fields?; receipt? }`

| Member | Required | Type |
|---|---|---|
| `fields` | no | `readonly K[]` |
| `receipt` | no | `\| { readonly frameId: number; readonly deviceGeneration: number; readonly graphGeneration?: number …` |

### renderPipelineContribution

- **Kind**: `const`
- **Signature**: `T.AssetDecoderContribution<T.RenderPipelineAsset, "render-pipeline">`

### RenderProfile

- **Kind**: `type`
- **Signature**: `type RenderProfile = Omit<StandardProfile, 'renderPath'> & { readonly contactShadows?: boolean | undefined; readonly renderPath: StandardProfile['renderPath'] | 'auto'; }`

### RenderPublicationError

- **Kind**: `class`
- **Signature**: `class RenderPublicationError`

### RenderPublicationIdentity

- **Kind**: `interface`
- **Signature**: `interface RenderPublicationIdentity { source; epoch }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `epoch` | yes | `number` |

### RenderQualityLimits

- **Kind**: `type`
- **Signature**: `type RenderQualityLimits = Partial< Omit< RenderQualityBudgets, | 'ambientOcclusion' | 'ssr' | 'sceneShortSide' | 'defaultDirectionalShadowFilter' | 'fastAerialDepth' > > & { readonly ambientOcclusio…`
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

| Member | Required | Type |
|---|---|---|
| `[RenderTargetBrand]` | yes | `'RenderTarget'` |

### RenderTargetAuthoring

- **Kind**: `interface`
- **Signature**: `interface RenderTargetAuthoring { createRenderTarget; resizeRenderTarget; createRenderTargetTextureSource; destroyRenderTarget }`

| Member | Required | Type |
|---|---|---|
| `createRenderTarget` | yes | `(descriptor: RenderTargetDescriptor) => RenderResult<RenderTarget, RenderError>` |
| `resizeRenderTarget` | yes | `(target: RenderTarget, descriptor: RenderTargetDescriptor) => RenderResult<void, RenderError>` |
| `createRenderTargetTextureSource` | yes | `(target: RenderTarget, sourceOptions: RenderTargetTextureSourceOptions) => RenderResult<RenderTargetTextureSource, RenderError>` |
| `destroyRenderTarget` | yes | `(target: RenderTarget) => RenderResult<void, RenderError>` |

### RenderTargetDescriptor

- **Kind**: `type`
- **Signature**: `type RenderTargetDescriptor = | (RenderTargetDescriptorFacts & { readonly shape: '2d' | 'cube'; readonly depthOrArrayLayers?: never; }) | (RenderTargetDescriptorFacts & { readonly shape: RenderTarget…`

### RenderTargetEnvironment

- **Kind**: `component`
- **Signature**: `Component<"RenderTargetEnvironment", { readonly source: "shared<RenderTargetEnvironmentSource>"; }>`

### RenderTargetEnvironmentSource

- **Kind**: `interface`
- **Signature**: `interface RenderTargetEnvironmentSource { kind }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'render-target-environment'` |

### RenderTargetReadbackData

- **Kind**: `type`
- **Signature**: `type RenderTargetReadbackData = Readonly< Record<'frameId' | 'deviceGeneration' | 'mipLevel' | 'bytesPerRow' | 'byteLength', number> > & { readonly bytes: Uint8Array; readonly ticket: RenderTargetRea…`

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

| Member | Required | Type |
|---|---|---|
| `[RenderTargetReadbackTicketBrand]` | yes | `'RenderTargetReadbackTicket'` |

### RenderTargetTextureSource

- **Kind**: `interface`
- **Signature**: `interface RenderTargetTextureSource { source }`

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

### RenderWorldLease

- **Kind**: `type`
- **Signature**: `type RenderWorldLease = RenderReadLease`

### resolveBakeData

- **Kind**: `const`
- **Signature**: `(records: readonly BakeDataRecord[], current: (key: BakeDataKey) => BakeFingerprintInput | undefined) => BakeDataResolution`

### resolveLensEffects

- **Kind**: `function`
- **Signature**: `(input: LensEffectsDataLike | undefined) => Result<LensEffectsSnapshot | undefined, LensEffectsInvalidParameterError>`

### resolveLensFlare

- **Kind**: `function`
- **Signature**: `(input: LensFlareDataLike | undefined) => Result<LensFlareSnapshot | undefined, LensFlareInvalidParameterError>`

### resolveLightShafts

- **Kind**: `function`
- **Signature**: `(input: LightShaftsDataLike | undefined) => Result<LightShaftsSnapshot | undefined, LightShaftsInvalidParameterError>`

### resolveVisibility

- **Kind**: `function`
- **Signature**: `(world: World, hierarchy?: SceneHierarchySnapshot) => VisibilitySnapshot`

### resolveVisibleSurface

- **Kind**: `function`
- **Signature**: `(projection: Pick<VisibleSurfaceProjection, "records">, row: number, primitive: number) => Result<VisibleSurfaceIdentity | undefined, RhiError>`

### samplerContribution

- **Kind**: `const`
- **Signature**: `T.AssetDecoderContribution<T.SamplerAsset, "sampler">`

### SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax::scene-data::standard-gbuffer-normal-v2"`

### SCENE_DATA_STANDARD_SURFACE_DEPTH_V1_SCHEMA

- **Kind**: `const`
- **Signature**: `"forgeax::scene-data::standard-surface-depth-v1"`

### SceneInstance

- **Kind**: `component`
- **Signature**: `Component<"SceneInstance", { readonly source: "asset<scene>"; readonly mapping: "array<entity>"; readonly state: "unique<SceneInstanceState>"; }>`

### ScreenSpaceReflection

- **Kind**: `component`
- **Signature**: `Component<"ScreenSpaceReflection", { readonly maxDistance: "f32"; readonly thickness: "f32"; readonly maxRoughness: "f32"; }>`

### ScreenSpaceReflectionData

- **Kind**: `type`
- **Signature**: `type ScreenSpaceReflectionData = ShapeOf<SchemaOf<typeof ScreenSpaceReflection>>`

### setActiveCamera

- **Kind**: `function`
- **Signature**: `(world: World, entity: number, viewEntity?: number) => void`

### setLightFunctionAtlasSettings

- **Kind**: `function`
- **Signature**: `(world: World, patch: LightFunctionAtlasSettingsPatch) => LightFunctionAtlasSettingsData`

### setRenderAblation

- **Kind**: `function`
- **Signature**: `(ablation: RenderAblation | undefined) => Result<RenderAblation | undefined, RenderAblationInvalidError>`

### SHADOW_ATLAS_DEFAULT_LAYERS

- **Kind**: `const`
- **Signature**: `4`

### ShadowParticipation

- **Kind**: `component`
- **Signature**: `Component<"ShadowParticipation", { readonly channels: "f64"; readonly cast: "bool"; readonly receive: "bool"; }>`

### ShadowRasterInspection

- **Kind**: `type`
- **Signature**: `type ShadowRasterInspection = Readonly<Record<'passCount' | 'drawCount', number>> & { readonly views: readonly ShadowRasterViewInspection[]; }`

### ShadowWorkloadObservation

- **Kind**: `interface`
- **Signature**: `interface ShadowWorkloadObservation { status; reason?; scope; views }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'complete' \| 'unavailable'` |
| `reason` | no | `'ui-only' \| 'view-not-captured' \| 'held-view' \| 'observation-budget'` |
| `scope` | yes | `'display-views'` |
| `views` | yes | `readonly (Readonly<Record<'viewKey' \| 'attachmentId', string>> & Readonly<Record<'viewId' \| 'viewGe…` |

### SKYBOX_MODE_CUBEMAP

- **Kind**: `const`
- **Signature**: `0`

### SkyboxBackground

- **Kind**: `component`
- **Signature**: `Component<"SkyboxBackground", { readonly equirect: "asset<equirect>"; readonly generatedEquirect: "asset<gpu-texture>"; readonly mode: "f32"; readonly rotation: "array<f32, 4>"; }>`

### SkyboxMode

- **Kind**: `type`
- **Signature**: `type SkyboxMode = 'cubemap'`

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

### SortKey

- **Kind**: `component`
- **Signature**: `Component<"SortKey", { readonly value: "f32"; }>`

### SpotLight

- **Kind**: `component`
- **Signature**: `Component<"SpotLight", { readonly lightingChannels: "f64"; readonly direction: "array<f32, 3>"; readonly color: "array<f32, 3>"; readonly useTemperature: "bool"; readonly temperature: "f32"; readonly…`

### srgb

- **Kind**: `function`
- **Signature**: `{ (input: MaterialColorTuple3): MaterialColorTuple3; (input: MaterialColorTuple4): MaterialColorTuple4; }`

### SsrAdmissionIdentity

- **Kind**: `type`
- **Signature**: `type SsrAdmissionIdentity = Readonly< Readonly<Record<'sourceHead' | 'sourceTree' | 'lockSha256' | 'buildSha256', string>> >`

### SsrDependenciesInspection

- **Kind**: `type`
- **Signature**: `type SsrDependenciesInspection = { readonly [K in 'reflectionFallback' | 'format' | 'temporal' | 'admission']?: unknown; } & { readonly failure: Readonly<Record<'code' | 'expected' | 'hint', string>>…`

### SsrSpatialInspection

- **Kind**: `type`
- **Signature**: `type SsrSpatialInspection = { readonly [K in 'lane' | 'fallbackSource']?: string } & { readonly status: 'not-requested' | 'requested' | 'admitted' | 'fallback-only' | 'structural-only'; readonly cove…`

### StandardGiLumenMode

- **Kind**: `type`
- **Signature**: `type StandardGiLumenMode = 'screen-probe' | 'irradiance-field'`

### StandardGiProfile

- **Kind**: `type`
- **Signature**: `type StandardGiProfile = { readonly mode: 'off' } | StandardLumenHwrtGi`

### SubmittedEditorAssistanceFrame

- **Kind**: `type`
- **Signature**: `type SubmittedEditorAssistanceFrame = KernelSubmittedFrame<EntityHandle>`

### SubmittedTerrainHeightRequest

- **Kind**: `type`
- **Signature**: `type SubmittedTerrainHeightRequest = Readonly<Record<'entity' | 'x' | 'z', number>> & { readonly view?: string; readonly expectedAsset?: number; readonly expectedVersion?: number; }`

### summarizeSkyGpuPassTiming

- **Kind**: `function`
- **Signature**: `(frame: GpuPassTimingFrame) => SkyGpuPassTimingSummary`

### SurfaceDynamicInputFrame

- **Kind**: `interface`
- **Signature**: `interface SurfaceDynamicInputFrame { page; ranges?; projectionRevision; frameTime }`

| Member | Required | Type |
|---|---|---|
| `page` | yes | `ReadonlyDynamicInputPage` |
| `ranges` | no | `readonly DynamicInputRange[]` |
| `projectionRevision` | yes | `number` |
| `frameTime` | yes | `number` |

### SurfaceDynamicInputMemberIdentity

- **Kind**: `interface`
- **Signature**: `interface SurfaceDynamicInputMemberIdentity { worldIdentity; entityKey; drawItemIndex; instanceOrdinal }`

| Member | Required | Type |
|---|---|---|
| `worldIdentity` | yes | `string` |
| `entityKey` | yes | `number` |
| `drawItemIndex` | yes | `number` |
| `instanceOrdinal` | yes | `number` |

### SurfaceMaterialOptions

- **Kind**: `type`
- **Signature**: `type SurfaceMaterialOptions = | ({ readonly shadingModel: 'eye'; readonly irisRegion?: readonly [number, number, number]; readonly irisDepth?: number; } & ( | Partial< Pick<DefaultStandardOptions, 'b…`

### TemporalResourceInspection

- **Kind**: `type`
- **Signature**: `type TemporalResourceInspection = Readonly< Record< 'active' | 'candidate' | 'retiring' | 'activeBytes' | 'candidateBytes' | 'retiringBytes', number > >`

### Tonemap

- **Kind**: `type`
- **Signature**: `type Tonemap = | 'none' | 'reinhard-extended' | 'reinhard' | 'linear' | 'cineon' | 'aces-filmic' | 'agx' | 'neutral' | 'ue-filmic'`

### TONEMAP_ACES_FILMIC

- **Kind**: `const`
- **Signature**: `4`

### TONEMAP_AGX

- **Kind**: `const`
- **Signature**: `5`

### TONEMAP_CINEON

- **Kind**: `const`
- **Signature**: `3`

### TONEMAP_LINEAR

- **Kind**: `const`
- **Signature**: `2`

### TONEMAP_NEUTRAL

- **Kind**: `const`
- **Signature**: `6`

### TONEMAP_NONE

- **Kind**: `const`
- **Signature**: `0`

### TONEMAP_REINHARD

- **Kind**: `const`
- **Signature**: `7`

### TONEMAP_REINHARD_EXTENDED

- **Kind**: `const`
- **Signature**: `1`

### TONEMAP_UE_FILMIC

- **Kind**: `const`
- **Signature**: `8`

### TRANSPARENCY_SORTED

- **Kind**: `const`
- **Signature**: `0`

### TRANSPARENCY_WEIGHTED_BLENDED

- **Kind**: `const`
- **Signature**: `1`

### validateCameraBloom

- **Kind**: `function`
- **Signature**: `(bloom: number, threshold: number, intensity: number, smoothWidth: number, radius: number) => BloomEnabled`

### validateCameraColorGrading

- **Kind**: `function`
- **Signature**: `(temperature: number, tint: number, colorLutStrength: number) => void`

### validateCameraExposure

- **Kind**: `function`
- **Signature**: `(exposure: CameraExposure) => CameraExposure`

### validateDynamicGeometryMeshBudget

- **Kind**: `function`
- **Signature**: `(maxMeshBytes: number) => void`

### validateRectAreaLightData

- **Kind**: `function`
- **Signature**: `(data: Readonly<Record<string, unknown>>) => LightValidationResult`

### validateRenderProfile

- **Kind**: `function`
- **Signature**: `(profile: RenderProfile) => string | undefined`

### validateVolumetricFog

- **Kind**: `function`
- **Signature**: `(input: VolumetricFogAuthoring) => Result<ValidatedVolumetricFog, VolumeError>`

### VIEWPORT_OUTPUT_MODES

- **Kind**: `const`
- **Signature**: `readonly ["lit", "base-color", "world-normal", "geometric-normal", "metallic", "roughness", "material-ao", "screen-ao", "emissive", "depth", "lighting-only", "overview", "indirect-gi", "reflections",…`

### ViewportHitRequest

- **Kind**: `type`
- **Signature**: `type ViewportHitRequest = Readonly< Record<'x' | 'y' | 'width' | 'height' | 'afterFrameId' | 'deviceGeneration', number> > & { readonly worldIdentity: string; }`

### ViewportHitResult

- **Kind**: `type`
- **Signature**: `type ViewportHitResult = | ({ readonly kind: 'hit'; readonly entity: number } & SampledViewportHit) | ({ readonly kind: 'miss'; readonly entity: null } & SampledViewportHit) | { readonly kind: 'unava…`

### ViewportOutputExtension

- **Kind**: `interface`
- **Signature**: `interface ViewportOutputExtension { kind; getMode; setMode; resolveView }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'viewport-output-extension/1'` |
| `getMode` | yes | `() => ViewportOutputMode` |
| `setMode` | yes | `(mode: ViewportOutputMode) => void` |
| `resolveView` | yes | `(input: ViewportOutputResolveInput) => ViewportOutputResolution` |

### ViewportOutputInspection

- **Kind**: `type`
- **Signature**: `type ViewportOutputInspection = Readonly< Record<'requestedMode' | 'effectiveMode', ViewportOutputMode> > & { readonly enabled: boolean; readonly activePath: 'native' | 'gbuffer-visualizer' | 'unavai…`

### ViewportOutputMode

- **Kind**: `type`
- **Signature**: `type ViewportOutputMode = (typeof VIEWPORT_OUTPUT_MODES)[number]`

### Visibility

- **Kind**: `component`
- **Signature**: `Component<"Visibility", { readonly state: "enum"; }>`

### VisibilityResolution

- **Kind**: `interface`
- **Signature**: `interface VisibilityResolution { intent; effective; source }`

| Member | Required | Type |
|---|---|---|
| `intent` | yes | `VisibilityState` |
| `effective` | yes | `'hidden' \| 'visible'` |
| `source` | yes | `VisibilitySource` |

### VisibilitySnapshot

- **Kind**: `type`
- **Signature**: `type VisibilitySnapshot = Readonly< Record<'hasAnyIntent' | 'hasAnyHiddenIntent', boolean> > & { get(entity: EntityHandle): VisibilityResolution | undefined; effective(entity: EntityHandle): 'hidden'…`

### VisibilitySource

- **Kind**: `type`
- **Signature**: `type VisibilitySource = 'default' | 'self' | 'parent'`

### VisibilityState

- **Kind**: `type`
- **Signature**: `type VisibilityState = keyof typeof VisibilityStateValue`

### visibilityStateFromU32

- **Kind**: `function`
- **Signature**: `(value: number) => VisibilityState | undefined`

### VisibilityStateValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly inherited: 0; readonly hidden: 1; readonly visible: 2; }>`

### VolumeRecoveryState

- **Kind**: `type`
- **Signature**: `type VolumeRecoveryState = Readonly<Record<'generation' | 'deviceEpoch', number>> & { readonly [K in 'candidateGeneration' | 'lkgGeneration']?: number; } & { readonly [K in 'selectedLight']?: VolumeS…`

### VolumeSelectedLightFacts

- **Kind**: `type`
- **Signature**: `type VolumeSelectedLightFacts = Readonly< Record<'entity' | 'revision' | 'shadowTile', number> > & { readonly kind: VolumetricFogLightKind; readonly pointLightEntity?: number; readonly spotLightEntit…`

### VolumetricCloudLayer

- **Kind**: `component`
- **Signature**: `Component<"VolumetricCloudLayer", { readonly material: "asset<cloud-material>"; readonly materialInstance: "asset<cloud-material-instance>"; readonly enabled: "bool"; readonly bottomMeters: "f32"; re…`

### VolumetricFog

- **Kind**: `component`
- **Signature**: `Component<"VolumetricFog", { readonly light: "entity"; readonly spotLight: "entity"; readonly density: "asset<texture>"; readonly generatedDensity: "asset<gpu-texture>"; readonly boundsMin: "array<f3…`

### VolumetricFogAuthoring

- **Kind**: `type`
- **Signature**: `type VolumetricFogAuthoring = KernelVolumetricFogAuthoring<EntityHandle>`

### VolumetricFogExtract

- **Kind**: `type`
- **Signature**: `type VolumetricFogExtract = | { readonly status: 'off' } | { readonly status: 'available'; readonly fogs: readonly ValidatedVolumetricFog<TEntity>[]; readonly kept: readonly number[]; readonly budget…`

### volumetricFogImportance

- **Kind**: `function`
- **Signature**: `(bounds: VolumeBounds, eye: ArrayLike<number>) => number`

### VolumetricFogInspection

- **Kind**: `type`
- **Signature**: `type VolumetricFogInspection = Readonly< Record<'ownerCount' | 'deviceEpoch' | 'passCount' | 'sampleCount' | 'memoryBytes', number> > & Readonly<Record<'guid' | 'digest' | 'candidateDigest', string |…`

### VolumetricFogInspectionInput

- **Kind**: `type`
- **Signature**: `type VolumetricFogInspectionInput = { readonly [K in 'passCount' | 'sampleCount' | 'memoryBytes']?: number; } & { readonly authored: boolean; readonly capability: 'available' | 'unavailable'; readonl…`

### VolumetricFogInspectionStatus

- **Kind**: `type`
- **Signature**: `type VolumetricFogInspectionStatus = 'off' | 'available' | 'unavailable' | 'degraded'`

### VolumetricFogResourceFacts

- **Kind**: `type`
- **Signature**: `type VolumetricFogResourceFacts = Readonly< Record< | 'generation' | 'liveResourceCount' | 'currentBytes' | 'historyBytes' | 'scratchBytes' | 'bufferBytes' | 'totalBytes' | 'physicalResourceCount' | …`

### VolumetricFogResourceStage

- **Kind**: `type`
- **Signature**: `type VolumetricFogResourceStage = 'none' | 'candidate' | 'accepted' | 'lkg' | 'recovering'`

### VolumetricFogSamplingValue

- **Kind**: `const`
- **Signature**: `{ readonly noise: 0; readonly density: 1; readonly densityAlbedo: 2; readonly uniform: 3; }`

### WaterFluidDescriptorInspection

- **Kind**: `interface`
- **Signature**: `interface WaterFluidDescriptorInspection {  }`

### WaterGraphPassAccess

- **Kind**: `interface`
- **Signature**: `interface WaterGraphPassAccess { resource; usage }`

| Member | Required | Type |
|---|---|---|
| `resource` | yes | `string` |
| `usage` | yes | `string` |

### WaterGraphPassInspection

- **Kind**: `interface`
- **Signature**: `interface WaterGraphPassInspection { name; kind; executionIndex; dependencies?; accesses }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `kind` | yes | `string` |
| `executionIndex` | yes | `number` |
| `dependencies` | no | `readonly string[]` |
| `accesses` | yes | `readonly WaterGraphPassAccess[]` |

### WaterGraphResourceDescriptor

- **Kind**: `interface`
- **Signature**: `interface WaterGraphResourceDescriptor { kind; format?; usage?; size? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `format` | no | `string` |
| `usage` | no | `number` |
| `size` | no | `unknown` |

### WaterGraphResourceInspection

- **Kind**: `interface`
- **Signature**: `interface WaterGraphResourceInspection { label; origin?; physicalAllocationKey?; descriptor }`

| Member | Required | Type |
|---|---|---|
| `label` | yes | `string` |
| `origin` | no | `string` |
| `physicalAllocationKey` | no | `string` |
| `descriptor` | yes | `WaterGraphResourceDescriptor` |

### WaterInfoDescriptorInspection

- **Kind**: `interface`
- **Signature**: `interface WaterInfoDescriptorInspection { ownerKey; worldId; worldIdentity; bodyGuid; bodyGeneration; outputGeneration; zoneGuid; zoneGeneration, … (+5) }`
- **Summary**: One WaterInfo descriptor a frame published for a body.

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

### WaterInfoPublicationInspection

- **Kind**: `interface`
- **Signature**: `interface WaterInfoPublicationInspection { viewIdentity; frameGeneration; deviceGeneration; graphResourceVersion; targets; rows; unavailable }`

| Member | Required | Type |
|---|---|---|
| `viewIdentity` | yes | `string` |
| `frameGeneration` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `graphResourceVersion` | yes | `string` |
| `targets` | yes | `readonly Readonly<{ targetName: string; targetFormat: 'rgba16float' \| 'rgba32float'; bank: 0 \| 1; e…` |
| `rows` | yes | `readonly WaterInfoDescriptorInspection[]` |
| `unavailable` | yes | `readonly WaterInfoSourceAvailability[]` |

### WaterInfoSourceAvailability

- **Kind**: `type`
- **Signature**: `type WaterInfoSourceAvailability = Readonly<{ bodyGuid: string; bodyGeneration: number; field: string; guid?: string; }> & ( | Readonly<{ kind: 'pending'; guid: string }> | Readonly<{ kind: 'failed';…`
- **Summary**: A source a body names that its WaterInfo row could not use this frame.

### WaterRenderGraphInspection

- **Kind**: `interface`
- **Signature**: `interface WaterRenderGraphInspection { generation; passes; resources; shared?; waterInfo?; fluidDescriptors? }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `passes` | yes | `readonly WaterGraphPassInspection[]` |
| `resources` | yes | `readonly WaterGraphResourceInspection[]` |
| `shared` | no | `Readonly<{ frameId: number; deviceGeneration: number; graph: WaterRenderGraphInspection; }>` |
| `waterInfo` | no | `readonly WaterInfoPublicationInspection[]` |
| `fluidDescriptors` | no | `readonly WaterFluidDescriptorInspection[]` |

### WEBGPU_MIN_SAMPLED_TEXTURES_PER_SHADER_STAGE

- **Kind**: `const`
- **Signature**: `16`

### withClipping

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, options: ClippingOptions) => MaterialAsset`
- **Summary**: Declare public clipping parameters and values on a supported material.

### XR_MOBILE_FORWARD_PROFILE

- **Kind**: `const`
- **Signature**: `StandardProfile`
