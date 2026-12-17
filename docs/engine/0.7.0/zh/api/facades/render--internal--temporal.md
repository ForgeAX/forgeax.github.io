# @forgeax/engine/render/internal/temporal

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 72 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal/temporal';
```

## 导出符号

### addStandardSceneDataPass

- **类型**: `function`
- **签名**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, target: RenderPipelineTarget, depth: RenderPipelineTarget, gpuDriven?: RenderPipelineGpuDrivenProjection, surfaces?: "opaque" | "forward-only-opaque",…`

### addStandardSceneSurfaceDataPass

- **类型**: `function`
- **签名**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, depth: RenderPipelineTarget, gpuDriven?: RenderPipelineGpuDrivenProjection, name?: string) => Result<void, RenderGraphError>`
- **说明**: Produce depth for Forward scene consumers.

### aggregateTemporalDemand

- **类型**: `function`
- **签名**: `(input: StandardTemporalDemandInput) => StandardTemporalDemand`
- **说明**: Aggregate all temporal consumers before any graph resource is allocated.

### bindStandardSceneDataTarget

- **类型**: `function`
- **签名**: `(target: RenderPipelineTarget, topology: RenderPipelineTopology, schema: typeof SCENE_DATA_TEMPORAL_V1_SCHEMA | typeof SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA | typeof SCENE_DATA_STANDARD_SURFAC…`

### classifySceneDataCoverage

- **类型**: `function`
- **签名**: `(input: { readonly contributors: readonly SceneDataContributor[]; readonly requiredContributorIds: readonly string[]; }) => { readonly exactContributorIds: readonly string[]; readonly reactiveContrib…`

### createSceneDataCatalog

- **类型**: `function`
- **签名**: `(options: SceneDataCatalogOptions) => SceneDataCatalog`

### createStandardSceneDataTarget

- **类型**: `function`
- **签名**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, extent?: RenderExtent) => Result<StandardSceneDataTargets, RenderGraphError>`
- **说明**: The single Standard TAA current-frame producer target.

### createStandardSceneSurfaceDepthTarget

- **类型**: `function`
- **签名**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, size: GraphTextureDescriptor["size"]) => Result<RenderPipelineTarget, RenderGraphError>`
- **说明**: The current-view surface depth alone, for a depth-only Forward prepass.

### createTemporalCoverage

- **类型**: `function`
- **签名**: `(width: number, height: number, flicker?: boolean) => TemporalCoverage`

### describeTemporalDemand

- **类型**: `function`
- **签名**: `(demand: StandardTemporalDemand) => StandardTemporalDemandDescription`

### isSceneDataTarget

- **类型**: `function`
- **签名**: `(value: unknown) => value is SceneDataTarget`

### projectTemporalView

- **类型**: `function`
- **签名**: `(input: TemporalViewInput) => TemporalView`

### registerSceneDataTarget

- **类型**: `function`
- **签名**: `(target: SceneDataTarget, owner: SceneDataCatalogIdentity) => void`

### requireStandardTemporalLane

- **类型**: `function`
- **签名**: `(input: { readonly demand: StandardTemporalDemand; readonly compute: boolean; readonly storageBuffer: boolean; readonly rgba16floatRenderable: boolean; }) => Result<void, SceneDataUnavailableError>`
- **说明**: Standard lanes fail the build when a temporal consumer demands scene data the lane cannot produce.

### scanSceneDataCoverage

- **类型**: `function`
- **签名**: `(input: { readonly schema: SceneDataSchemaId; readonly lane: SceneDataLane; readonly producerId: string; readonly contributorIds: readonly string[]; readonly requiredContributorIds: readonly string[]…`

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

### SceneDataCatalogIdentity

- **类型**: `type`
- **签名**: `type SceneDataCatalogIdentity = SceneDataTargetOwnerIdentity`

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

### SceneDataContributor

- **类型**: `interface`
- **签名**: `interface SceneDataContributor { id; kind }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `kind` | 是 | `SceneDataContributorKind` |

### SceneDataContributorKind

- **类型**: `type`
- **签名**: `type SceneDataContributorKind = 'exact' | 'reactive'`

### SceneDataCoverage

- **类型**: `interface`
- **签名**: `interface SceneDataCoverage { schema; lane; producerId; complete; contributorIds; exactContributorIds; reactiveContributorIds; missingContributorIds, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `SceneDataSchemaId` |
| `lane` | 是 | `SceneDataLane` |
| `producerId` | 是 | `string` |
| `complete` | 是 | `boolean` |
| `contributorIds` | 是 | `readonly string[]` |
| `exactContributorIds` | 是 | `readonly string[]` |
| `reactiveContributorIds` | 是 | `readonly string[]` |
| `missingContributorIds` | 是 | `readonly string[]` |
| `omittedMissingContributorCount` | 是 | `number` |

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

### SceneDataSurfaceBinding

- **类型**: `interface`
- **签名**: `interface SceneDataSurfaceBinding { schema; owners }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `SceneDataSchemaId` |
| `owners` | 是 | `readonly SceneDataTargetOwnerIdentity[]` |

### SceneDataTarget

- **类型**: `type`
- **签名**: `type SceneDataTarget = Schema extends SceneDataSchemaId ? SceneDataTargetBase<Schema> & DescriptorTargetFields<SceneDataDescriptorMap[Schema]> : never`
- **说明**: Opaque, sampled-read-only semantic data token.

### sceneDataTargetOwner

- **类型**: `function`
- **签名**: `(target: SceneDataTarget) => SceneDataCatalogIdentity | undefined`

### SceneDataTargetOwnerIdentity

- **类型**: `interface`
- **签名**: `interface SceneDataTargetOwnerIdentity { featureIdentity; viewIdentity; planIdentity; generation; deviceGeneration; surfaceAdmissionIdentity?; surfaceAdmissionRevision? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `featureIdentity` | 是 | `string` |
| `viewIdentity` | 是 | `string` |
| `planIdentity` | 是 | `string` |
| `generation` | 是 | `number` |
| `deviceGeneration` | 是 | `number` |
| `surfaceAdmissionIdentity` | 否 | `string` |
| `surfaceAdmissionRevision` | 否 | `number` |

### SceneDataTemporalV1Descriptor

- **类型**: `type`
- **签名**: `type SceneDataTemporalV1Descriptor = typeof SCENE_DATA_TEMPORAL_V1_DESCRIPTOR`

### sceneDataTokenMismatch

- **类型**: `function`
- **签名**: `(operation: string, reason: "foreign-feature" | "foreign-view" | "foreign-kind" | "generation-mismatch" | "device-generation-mismatch" | "layout-mismatch", owner: SceneDataCatalogIdentity, target: Pa…`

### snapshotSubmittedTemporalView

- **类型**: `function`
- **签名**: `(view: TemporalView) => SubmittedTemporalView`

### StandardSceneDataContributorProgramFact

- **类型**: `interface`
- **签名**: `interface StandardSceneDataContributorProgramFact { pass; authoredModule; authoredShaderId; selectedProgramKey; registryLookupKey; fragmentEntryPoints; publicationIdentity; program }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pass` | 是 | `string` |
| `authoredModule` | 是 | `string` |
| `authoredShaderId` | 是 | `string \| undefined` |
| `selectedProgramKey` | 是 | `string \| undefined` |
| `registryLookupKey` | 是 | `string \| undefined` |
| `fragmentEntryPoints` | 是 | `readonly string[]` |
| `publicationIdentity` | 是 | `\| { readonly materialGuid: string; readonly publicationGeneration: number; readonly specializationK…` |
| `program` | 是 | `\| { readonly context: MaterialCookProgramContext; readonly address: MaterialProgramAddress; readonl…` |

### StandardSceneDataContributorRejectedField

- **类型**: `type`
- **签名**: `type StandardSceneDataContributorRejectedField = | 'material-snapshot' | 'selected-pass' | 'authored-shader-id' | 'geometry' | 'deformation' | 'fragment-entry-point'`

### StandardSceneDataContributorRejectionReason

- **类型**: `type`
- **签名**: `type StandardSceneDataContributorRejectionReason = | 'material-snapshot-missing' | 'selected-pass-missing' | 'authored-program-not-standard-pbr' | 'unsupported-geometry' | 'unsupported-deformation' |…`

### StandardSceneDataContributorTuple

- **类型**: `type`
- **签名**: `type StandardSceneDataContributorTuple = readonly [ entityKey: number, materialHandle: number, passIndex: number, ]`

### StandardSceneDataMissingContributor

- **类型**: `interface`
- **签名**: `interface StandardSceneDataMissingContributor { id; sourceTuple; reason; rejectedField; dispatchProgramKey; authoredModule; authoredShaderId; canonicalStandardPbr, … (+12) }`
- **说明**: Bounded facts explaining why one required view contribution was rejected.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `sourceTuple` | 是 | `StandardSceneDataContributorTuple \| undefined` |
| `reason` | 是 | `StandardSceneDataContributorRejectionReason` |
| `rejectedField` | 是 | `StandardSceneDataContributorRejectedField` |
| `dispatchProgramKey` | 是 | `string` |
| `authoredModule` | 是 | `string \| undefined` |
| `authoredShaderId` | 是 | `string \| undefined` |
| `canonicalStandardPbr` | 是 | `boolean` |
| `materialContextGeometry` | 是 | `string` |
| `deformation` | 是 | `'rigid' \| 'skin' \| 'morph' \| 'unknown'` |
| `morphWeightsPresent` | 是 | `boolean` |
| `skinBindingPresent` | 是 | `boolean` |
| `selectedPass` | 是 | `string \| undefined` |
| `expectedFragmentEntry` | 是 | `string` |
| `publishedFragmentEntries` | 是 | `readonly string[]` |
| `registryLookupKey` | 是 | `string \| undefined` |
| `publicationIdentity` | 是 | `StandardSceneDataContributorProgramFact['publicationIdentity']` |
| `selectedProgram` | 是 | `StandardSceneDataContributorProgramFact['program']` |
| `programCandidates` | 是 | `readonly StandardSceneDataContributorProgramFact[]` |
| `omittedProgramCandidateCount` | 是 | `number` |

### StandardSceneDataTargets

- **类型**: `interface`
- **签名**: `interface StandardSceneDataTargets { temporal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `temporal` | 是 | `RenderPipelineTarget` |

### StandardSceneSurfaceAdmission

- **类型**: `type`
- **签名**: `type StandardSceneSurfaceAdmission = StandardSceneSurfaceAdmissionBase & ( | { readonly renderPath: 'forward' | 'deferred'; readonly status: 'available'; readonly producer: StandardSceneSurfaceProduc…`

### StandardSceneSurfaceProducer

- **类型**: `type`
- **签名**: `type StandardSceneSurfaceProducer = | 'clear-background' | 'standard-forward-surface-pass' | 'standard-deferred-gbuffer'`

### standardSceneTemporalDemand

- **类型**: `function`
- **签名**: `(camera: Pick<CameraSnapshot, "antialias" | "motionBlur"> | undefined, sceneConsumer?: boolean) => boolean`
- **说明**: Scene history and the motion producer must agree on every temporal consumer.

### StandardTemporalDemand

- **类型**: `interface`
- **签名**: `interface StandardTemporalDemand { consumerIds; targetCount; producerPassCount; historyCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `consumerIds` | 是 | `readonly ( \| 'taa' \| 'motion-blur' \| 'ssr' \| 'gtao' \| 'visible-surface' \| 'diffuse-gi' )[]` |
| `targetCount` | 是 | `0 \| 1` |
| `producerPassCount` | 是 | `0 \| 1` |
| `historyCount` | 是 | `0 \| 1` |

### StandardTemporalDemandDescription

- **类型**: `interface`
- **签名**: `interface StandardTemporalDemandDescription { consumerCount; targetCount; producerPassCount; historyCount; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `consumerCount` | 是 | `number` |
| `targetCount` | 是 | `0 \| 1` |
| `producerPassCount` | 是 | `0 \| 1` |
| `historyCount` | 是 | `0 \| 1` |
| `byteLength` | 是 | `0 \| 1` |

### StandardTemporalDemandInput

- **类型**: `interface`
- **签名**: `interface StandardTemporalDemandInput { taa; motionBlur; ssr?; gtao?; visibleSurface?; diffuseGi? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `taa` | 是 | `boolean` |
| `motionBlur` | 是 | `boolean` |
| `ssr` | 否 | `boolean` |
| `gtao` | 否 | `boolean` |
| `visibleSurface` | 否 | `boolean` |
| `diffuseGi` | 否 | `boolean` |

### StandardTemporalLane

- **类型**: `type`
- **签名**: `type StandardTemporalLane = 'direct' | 'clustered' | 'cpu-webgl2' | 'rhi-null'`

### standardTemporalLaneAdmission

- **类型**: `function`
- **签名**: `(input: { readonly lane: StandardTemporalLane; readonly demand: StandardTemporalDemand; readonly capabilities: { readonly compute: boolean; readonly storageBuffer: boolean; readonly rgba16floatRender…`

### StandardTemporalLaneAdmission

- **类型**: `type`
- **签名**: `type StandardTemporalLaneAdmission = | { readonly status: 'available'; readonly schema: typeof SCENE_DATA_TEMPORAL_V1_SCHEMA; readonly producerId: 'forgeax::standard::scene-data'; readonly structural…`

### standardTemporalPostOrder

- **类型**: `function`
- **签名**: `(input: { readonly taa: boolean; readonly motionBlur: boolean; readonly bloom: boolean; }) => readonly string[]`

### SubmittedTemporalView

- **类型**: `interface`
- **签名**: `interface SubmittedTemporalView { viewId; historyVersion; jitterUv; unjitteredViewProjection }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `historyVersion` | 是 | `number` |
| `jitterUv` | 是 | `readonly [number, number]` |
| `unjitteredViewProjection` | 是 | `Float32Array` |

### TAA_FLICKER_HISTORY_BYTES_PER_PIXEL

- **类型**: `const`
- **签名**: `8`

### TEMPORAL_HISTORY_BYTES_PER_PIXEL

- **类型**: `const`
- **签名**: `34`
- **说明**: Two ping-pong sets of rgba16float color (8) + rgba16float temporal (8) + r8unorm stability (1) = 2 * 17 bytes per pixel; TAA adds the rgba8unorm flickering history (2 * 4).

### TEMPORAL_TAAU_DEPENDENCY_STATUS

- **类型**: `const`
- **签名**: `"available"`
- **说明**: TAAU shares the temporal view owner; its internal dimensions are optional.

### TemporalCoverage

- **类型**: `interface`
- **签名**: `interface TemporalCoverage { width; height; bytes; fullScreen }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `bytes` | 是 | `number` |
| `fullScreen` | 是 | `true` |

### TemporalFrameCoordinator

- **类型**: `class`
- **签名**: `class TemporalFrameCoordinator { begin(), commit(), abort(), run(), inspect(), prepareTemporalView(), reset() }`
- **说明**: Renderer-owned temporal transaction.

### temporalJitterSample

- **类型**: `function`
- **签名**: `(sampleIndex: number) => Jitter`
- **说明**: Subpixel offset of one temporal sample, `Halton(i + 1, 2|3) - 0.5` in input pixels.

### temporalJitterSampleCount

- **类型**: `function`
- **签名**: `(mode: "taa" | "tsr", resolutionFraction: number) => number`
- **说明**: Temporal sequence length, following UE 5.8.1 SceneVisibility.cpp:5252-5296 with r.TemporalAASamples=8 and r.TemporalAAScaleSamples=1: scale by the inverse squared resolution fraction so every output p

### temporalMaterialTextureMipBias

- **类型**: `function`
- **签名**: `(resolutionFraction: number) => number`
- **说明**: Automatic view material texture mip bias, following UE 5.8.1 SceneVisibility.cpp:5336-5351 with r.ViewTextureMipBias.Offset=-0.3, .Min=-2 and .Quantization=1024.

### TemporalView

- **类型**: `interface`
- **签名**: `interface TemporalView { viewId; historyVersion; temporalFrameIndex; historyValid; resetReason; currentJitterUv; internalWidth; internalHeight, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 是 | `string` |
| `historyVersion` | 是 | `number` |
| `temporalFrameIndex` | 是 | `number` |
| `historyValid` | 是 | `boolean` |
| `resetReason` | 是 | `TemporalViewResetReason \| undefined` |
| `currentJitterUv` | 是 | `readonly [number, number]` |
| `internalWidth` | 是 | `number` |
| `internalHeight` | 是 | `number` |
| `previousJitterUv` | 是 | `readonly [number, number]` |
| `currentJitteredViewProjection` | 是 | `Float32Array` |
| `currentUnjitteredViewProjection` | 是 | `Float32Array` |
| `previousUnjitteredViewProjection` | 是 | `Float32Array` |

### temporalViewId

- **类型**: `function`
- **签名**: `(entityKey: number) => string`

### TemporalViewInput

- **类型**: `interface`
- **签名**: `interface TemporalViewInput { camera; temporalFrameIndex; surfaceWidth; surfaceHeight; internalWidth?; internalHeight?; lastSubmitted? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `camera` | 是 | `CameraSnapshot` |
| `temporalFrameIndex` | 是 | `number` |
| `surfaceWidth` | 是 | `number` |
| `surfaceHeight` | 是 | `number` |
| `internalWidth` | 否 | `number` |
| `internalHeight` | 否 | `number` |
| `lastSubmitted` | 否 | `SubmittedTemporalView` |

### TemporalViewResetReason

- **类型**: `type`
- **签名**: `type TemporalViewResetReason = | 'first-frame' | 'camera-switch' | 'history-version-changed' | 'projection-kind-changed' | 'projection-range-changed'`
