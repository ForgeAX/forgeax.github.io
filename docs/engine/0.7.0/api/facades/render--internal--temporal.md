# @forgeax/engine/render/internal/temporal

> ForgeAX Engine 0.7.0 · Tier: `game` · 72 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal/temporal';
```

## Exports

### addStandardSceneDataPass

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, target: RenderPipelineTarget, depth: RenderPipelineTarget, gpuDriven?: RenderPipelineGpuDrivenProjection, surfaces?: "opaque" | "forward-only-opaque",…`

### addStandardSceneSurfaceDataPass

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, depth: RenderPipelineTarget, gpuDriven?: RenderPipelineGpuDrivenProjection, name?: string) => Result<void, RenderGraphError>`
- **Summary**: Produce depth for Forward scene consumers.

### aggregateTemporalDemand

- **Kind**: `function`
- **Signature**: `(input: StandardTemporalDemandInput) => StandardTemporalDemand`
- **Summary**: Aggregate all temporal consumers before any graph resource is allocated.

### bindStandardSceneDataTarget

- **Kind**: `function`
- **Signature**: `(target: RenderPipelineTarget, topology: RenderPipelineTopology, schema: typeof SCENE_DATA_TEMPORAL_V1_SCHEMA | typeof SCENE_DATA_STANDARD_GBUFFER_NORMAL_V2_SCHEMA | typeof SCENE_DATA_STANDARD_SURFAC…`

### classifySceneDataCoverage

- **Kind**: `function`
- **Signature**: `(input: { readonly contributors: readonly SceneDataContributor[]; readonly requiredContributorIds: readonly string[]; }) => { readonly exactContributorIds: readonly string[]; readonly reactiveContrib…`

### createSceneDataCatalog

- **Kind**: `function`
- **Signature**: `(options: SceneDataCatalogOptions) => SceneDataCatalog`

### createStandardSceneDataTarget

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, extent?: RenderExtent) => Result<StandardSceneDataTargets, RenderGraphError>`
- **Summary**: The single Standard TAA current-frame producer target.

### createStandardSceneSurfaceDepthTarget

- **Kind**: `function`
- **Signature**: `(graph: RenderGraphBuilder<RenderPipelineFrame>, size: GraphTextureDescriptor["size"]) => Result<RenderPipelineTarget, RenderGraphError>`
- **Summary**: The current-view surface depth alone, for a depth-only Forward prepass.

### createTemporalCoverage

- **Kind**: `function`
- **Signature**: `(width: number, height: number, flicker?: boolean) => TemporalCoverage`

### describeTemporalDemand

- **Kind**: `function`
- **Signature**: `(demand: StandardTemporalDemand) => StandardTemporalDemandDescription`

### isSceneDataTarget

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is SceneDataTarget`

### projectTemporalView

- **Kind**: `function`
- **Signature**: `(input: TemporalViewInput) => TemporalView`

### registerSceneDataTarget

- **Kind**: `function`
- **Signature**: `(target: SceneDataTarget, owner: SceneDataCatalogIdentity) => void`

### requireStandardTemporalLane

- **Kind**: `function`
- **Signature**: `(input: { readonly demand: StandardTemporalDemand; readonly compute: boolean; readonly storageBuffer: boolean; readonly rgba16floatRenderable: boolean; }) => Result<void, SceneDataUnavailableError>`
- **Summary**: Standard lanes fail the build when a temporal consumer demands scene data the lane cannot produce.

### scanSceneDataCoverage

- **Kind**: `function`
- **Signature**: `(input: { readonly schema: SceneDataSchemaId; readonly lane: SceneDataLane; readonly producerId: string; readonly contributorIds: readonly string[]; readonly requiredContributorIds: readonly string[]…`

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

### SceneDataCatalogIdentity

- **Kind**: `type`
- **Signature**: `type SceneDataCatalogIdentity = SceneDataTargetOwnerIdentity`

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

### SceneDataContributor

- **Kind**: `interface`
- **Signature**: `interface SceneDataContributor { id; kind }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `kind` | yes | `SceneDataContributorKind` |

### SceneDataContributorKind

- **Kind**: `type`
- **Signature**: `type SceneDataContributorKind = 'exact' | 'reactive'`

### SceneDataCoverage

- **Kind**: `interface`
- **Signature**: `interface SceneDataCoverage { schema; lane; producerId; complete; contributorIds; exactContributorIds; reactiveContributorIds; missingContributorIds, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `SceneDataSchemaId` |
| `lane` | yes | `SceneDataLane` |
| `producerId` | yes | `string` |
| `complete` | yes | `boolean` |
| `contributorIds` | yes | `readonly string[]` |
| `exactContributorIds` | yes | `readonly string[]` |
| `reactiveContributorIds` | yes | `readonly string[]` |
| `missingContributorIds` | yes | `readonly string[]` |
| `omittedMissingContributorCount` | yes | `number` |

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

### SceneDataSurfaceBinding

- **Kind**: `interface`
- **Signature**: `interface SceneDataSurfaceBinding { schema; owners }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `SceneDataSchemaId` |
| `owners` | yes | `readonly SceneDataTargetOwnerIdentity[]` |

### SceneDataTarget

- **Kind**: `type`
- **Signature**: `type SceneDataTarget = Schema extends SceneDataSchemaId ? SceneDataTargetBase<Schema> & DescriptorTargetFields<SceneDataDescriptorMap[Schema]> : never`
- **Summary**: Opaque, sampled-read-only semantic data token.

### sceneDataTargetOwner

- **Kind**: `function`
- **Signature**: `(target: SceneDataTarget) => SceneDataCatalogIdentity | undefined`

### SceneDataTargetOwnerIdentity

- **Kind**: `interface`
- **Signature**: `interface SceneDataTargetOwnerIdentity { featureIdentity; viewIdentity; planIdentity; generation; deviceGeneration; surfaceAdmissionIdentity?; surfaceAdmissionRevision? }`

| Member | Required | Type |
|---|---|---|
| `featureIdentity` | yes | `string` |
| `viewIdentity` | yes | `string` |
| `planIdentity` | yes | `string` |
| `generation` | yes | `number` |
| `deviceGeneration` | yes | `number` |
| `surfaceAdmissionIdentity` | no | `string` |
| `surfaceAdmissionRevision` | no | `number` |

### SceneDataTemporalV1Descriptor

- **Kind**: `type`
- **Signature**: `type SceneDataTemporalV1Descriptor = typeof SCENE_DATA_TEMPORAL_V1_DESCRIPTOR`

### sceneDataTokenMismatch

- **Kind**: `function`
- **Signature**: `(operation: string, reason: "foreign-feature" | "foreign-view" | "foreign-kind" | "generation-mismatch" | "device-generation-mismatch" | "layout-mismatch", owner: SceneDataCatalogIdentity, target: Pa…`

### snapshotSubmittedTemporalView

- **Kind**: `function`
- **Signature**: `(view: TemporalView) => SubmittedTemporalView`

### StandardSceneDataContributorProgramFact

- **Kind**: `interface`
- **Signature**: `interface StandardSceneDataContributorProgramFact { pass; authoredModule; authoredShaderId; selectedProgramKey; registryLookupKey; fragmentEntryPoints; publicationIdentity; program }`

| Member | Required | Type |
|---|---|---|
| `pass` | yes | `string` |
| `authoredModule` | yes | `string` |
| `authoredShaderId` | yes | `string \| undefined` |
| `selectedProgramKey` | yes | `string \| undefined` |
| `registryLookupKey` | yes | `string \| undefined` |
| `fragmentEntryPoints` | yes | `readonly string[]` |
| `publicationIdentity` | yes | `\| { readonly materialGuid: string; readonly publicationGeneration: number; readonly specializationK…` |
| `program` | yes | `\| { readonly context: MaterialCookProgramContext; readonly address: MaterialProgramAddress; readonl…` |

### StandardSceneDataContributorRejectedField

- **Kind**: `type`
- **Signature**: `type StandardSceneDataContributorRejectedField = | 'material-snapshot' | 'selected-pass' | 'authored-shader-id' | 'geometry' | 'deformation' | 'fragment-entry-point'`

### StandardSceneDataContributorRejectionReason

- **Kind**: `type`
- **Signature**: `type StandardSceneDataContributorRejectionReason = | 'material-snapshot-missing' | 'selected-pass-missing' | 'authored-program-not-standard-pbr' | 'unsupported-geometry' | 'unsupported-deformation' |…`

### StandardSceneDataContributorTuple

- **Kind**: `type`
- **Signature**: `type StandardSceneDataContributorTuple = readonly [ entityKey: number, materialHandle: number, passIndex: number, ]`

### StandardSceneDataMissingContributor

- **Kind**: `interface`
- **Signature**: `interface StandardSceneDataMissingContributor { id; sourceTuple; reason; rejectedField; dispatchProgramKey; authoredModule; authoredShaderId; canonicalStandardPbr, … (+12) }`
- **Summary**: Bounded facts explaining why one required view contribution was rejected.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `sourceTuple` | yes | `StandardSceneDataContributorTuple \| undefined` |
| `reason` | yes | `StandardSceneDataContributorRejectionReason` |
| `rejectedField` | yes | `StandardSceneDataContributorRejectedField` |
| `dispatchProgramKey` | yes | `string` |
| `authoredModule` | yes | `string \| undefined` |
| `authoredShaderId` | yes | `string \| undefined` |
| `canonicalStandardPbr` | yes | `boolean` |
| `materialContextGeometry` | yes | `string` |
| `deformation` | yes | `'rigid' \| 'skin' \| 'morph' \| 'unknown'` |
| `morphWeightsPresent` | yes | `boolean` |
| `skinBindingPresent` | yes | `boolean` |
| `selectedPass` | yes | `string \| undefined` |
| `expectedFragmentEntry` | yes | `string` |
| `publishedFragmentEntries` | yes | `readonly string[]` |
| `registryLookupKey` | yes | `string \| undefined` |
| `publicationIdentity` | yes | `StandardSceneDataContributorProgramFact['publicationIdentity']` |
| `selectedProgram` | yes | `StandardSceneDataContributorProgramFact['program']` |
| `programCandidates` | yes | `readonly StandardSceneDataContributorProgramFact[]` |
| `omittedProgramCandidateCount` | yes | `number` |

### StandardSceneDataTargets

- **Kind**: `interface`
- **Signature**: `interface StandardSceneDataTargets { temporal }`

| Member | Required | Type |
|---|---|---|
| `temporal` | yes | `RenderPipelineTarget` |

### StandardSceneSurfaceAdmission

- **Kind**: `type`
- **Signature**: `type StandardSceneSurfaceAdmission = StandardSceneSurfaceAdmissionBase & ( | { readonly renderPath: 'forward' | 'deferred'; readonly status: 'available'; readonly producer: StandardSceneSurfaceProduc…`

### StandardSceneSurfaceProducer

- **Kind**: `type`
- **Signature**: `type StandardSceneSurfaceProducer = | 'clear-background' | 'standard-forward-surface-pass' | 'standard-deferred-gbuffer'`

### standardSceneTemporalDemand

- **Kind**: `function`
- **Signature**: `(camera: Pick<CameraSnapshot, "antialias" | "motionBlur"> | undefined, sceneConsumer?: boolean) => boolean`
- **Summary**: Scene history and the motion producer must agree on every temporal consumer.

### StandardTemporalDemand

- **Kind**: `interface`
- **Signature**: `interface StandardTemporalDemand { consumerIds; targetCount; producerPassCount; historyCount }`

| Member | Required | Type |
|---|---|---|
| `consumerIds` | yes | `readonly ( \| 'taa' \| 'motion-blur' \| 'ssr' \| 'gtao' \| 'visible-surface' \| 'diffuse-gi' )[]` |
| `targetCount` | yes | `0 \| 1` |
| `producerPassCount` | yes | `0 \| 1` |
| `historyCount` | yes | `0 \| 1` |

### StandardTemporalDemandDescription

- **Kind**: `interface`
- **Signature**: `interface StandardTemporalDemandDescription { consumerCount; targetCount; producerPassCount; historyCount; byteLength }`

| Member | Required | Type |
|---|---|---|
| `consumerCount` | yes | `number` |
| `targetCount` | yes | `0 \| 1` |
| `producerPassCount` | yes | `0 \| 1` |
| `historyCount` | yes | `0 \| 1` |
| `byteLength` | yes | `0 \| 1` |

### StandardTemporalDemandInput

- **Kind**: `interface`
- **Signature**: `interface StandardTemporalDemandInput { taa; motionBlur; ssr?; gtao?; visibleSurface?; diffuseGi? }`

| Member | Required | Type |
|---|---|---|
| `taa` | yes | `boolean` |
| `motionBlur` | yes | `boolean` |
| `ssr` | no | `boolean` |
| `gtao` | no | `boolean` |
| `visibleSurface` | no | `boolean` |
| `diffuseGi` | no | `boolean` |

### StandardTemporalLane

- **Kind**: `type`
- **Signature**: `type StandardTemporalLane = 'direct' | 'clustered' | 'cpu-webgl2' | 'rhi-null'`

### standardTemporalLaneAdmission

- **Kind**: `function`
- **Signature**: `(input: { readonly lane: StandardTemporalLane; readonly demand: StandardTemporalDemand; readonly capabilities: { readonly compute: boolean; readonly storageBuffer: boolean; readonly rgba16floatRender…`

### StandardTemporalLaneAdmission

- **Kind**: `type`
- **Signature**: `type StandardTemporalLaneAdmission = | { readonly status: 'available'; readonly schema: typeof SCENE_DATA_TEMPORAL_V1_SCHEMA; readonly producerId: 'forgeax::standard::scene-data'; readonly structural…`

### standardTemporalPostOrder

- **Kind**: `function`
- **Signature**: `(input: { readonly taa: boolean; readonly motionBlur: boolean; readonly bloom: boolean; }) => readonly string[]`

### SubmittedTemporalView

- **Kind**: `interface`
- **Signature**: `interface SubmittedTemporalView { viewId; historyVersion; jitterUv; unjitteredViewProjection }`

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `historyVersion` | yes | `number` |
| `jitterUv` | yes | `readonly [number, number]` |
| `unjitteredViewProjection` | yes | `Float32Array` |

### TAA_FLICKER_HISTORY_BYTES_PER_PIXEL

- **Kind**: `const`
- **Signature**: `8`

### TEMPORAL_HISTORY_BYTES_PER_PIXEL

- **Kind**: `const`
- **Signature**: `34`
- **Summary**: Two ping-pong sets of rgba16float color (8) + rgba16float temporal (8) + r8unorm stability (1) = 2 * 17 bytes per pixel; TAA adds the rgba8unorm flickering history (2 * 4).

### TEMPORAL_TAAU_DEPENDENCY_STATUS

- **Kind**: `const`
- **Signature**: `"available"`
- **Summary**: TAAU shares the temporal view owner; its internal dimensions are optional.

### TemporalCoverage

- **Kind**: `interface`
- **Signature**: `interface TemporalCoverage { width; height; bytes; fullScreen }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `bytes` | yes | `number` |
| `fullScreen` | yes | `true` |

### TemporalFrameCoordinator

- **Kind**: `class`
- **Signature**: `class TemporalFrameCoordinator { begin(), commit(), abort(), run(), inspect(), prepareTemporalView(), reset() }`
- **Summary**: Renderer-owned temporal transaction.

### temporalJitterSample

- **Kind**: `function`
- **Signature**: `(sampleIndex: number) => Jitter`
- **Summary**: Subpixel offset of one temporal sample, `Halton(i + 1, 2|3) - 0.5` in input pixels.

### temporalJitterSampleCount

- **Kind**: `function`
- **Signature**: `(mode: "taa" | "tsr", resolutionFraction: number) => number`
- **Summary**: Temporal sequence length, following UE 5.8.1 SceneVisibility.cpp:5252-5296 with r.TemporalAASamples=8 and r.TemporalAAScaleSamples=1: scale by the inverse squared resolution fraction so every output p

### temporalMaterialTextureMipBias

- **Kind**: `function`
- **Signature**: `(resolutionFraction: number) => number`
- **Summary**: Automatic view material texture mip bias, following UE 5.8.1 SceneVisibility.cpp:5336-5351 with r.ViewTextureMipBias.Offset=-0.3, .Min=-2 and .Quantization=1024.

### TemporalView

- **Kind**: `interface`
- **Signature**: `interface TemporalView { viewId; historyVersion; temporalFrameIndex; historyValid; resetReason; currentJitterUv; internalWidth; internalHeight, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `viewId` | yes | `string` |
| `historyVersion` | yes | `number` |
| `temporalFrameIndex` | yes | `number` |
| `historyValid` | yes | `boolean` |
| `resetReason` | yes | `TemporalViewResetReason \| undefined` |
| `currentJitterUv` | yes | `readonly [number, number]` |
| `internalWidth` | yes | `number` |
| `internalHeight` | yes | `number` |
| `previousJitterUv` | yes | `readonly [number, number]` |
| `currentJitteredViewProjection` | yes | `Float32Array` |
| `currentUnjitteredViewProjection` | yes | `Float32Array` |
| `previousUnjitteredViewProjection` | yes | `Float32Array` |

### temporalViewId

- **Kind**: `function`
- **Signature**: `(entityKey: number) => string`

### TemporalViewInput

- **Kind**: `interface`
- **Signature**: `interface TemporalViewInput { camera; temporalFrameIndex; surfaceWidth; surfaceHeight; internalWidth?; internalHeight?; lastSubmitted? }`

| Member | Required | Type |
|---|---|---|
| `camera` | yes | `CameraSnapshot` |
| `temporalFrameIndex` | yes | `number` |
| `surfaceWidth` | yes | `number` |
| `surfaceHeight` | yes | `number` |
| `internalWidth` | no | `number` |
| `internalHeight` | no | `number` |
| `lastSubmitted` | no | `SubmittedTemporalView` |

### TemporalViewResetReason

- **Kind**: `type`
- **Signature**: `type TemporalViewResetReason = | 'first-frame' | 'camera-switch' | 'history-version-changed' | 'projection-kind-changed' | 'projection-range-changed'`
