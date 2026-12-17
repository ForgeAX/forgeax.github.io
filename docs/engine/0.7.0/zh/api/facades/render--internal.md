# @forgeax/engine/render/internal

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 208 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal';
```

## 导出符号

### admitProbeContributors

- **类型**: `function`
- **签名**: `(candidates: readonly ProbeBlendContributor[], radiusMinimum?: number) => ProbeAdmissionResult`
- **说明**: Admission is the only owner allowed to order and bound probe candidates.

### adoptWorkerPublicationMaterials

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **说明**: A Worker message already owns its cloned values.

### assertCameraProjectionOffset

- **类型**: `function`
- **签名**: `(value: ArrayLike<number>) => void`

### assertTextureMipSkip

- **类型**: `function`
- **签名**: `(value: number) => void`
- **说明**: Validate `RendererOptions.textureMipSkip`; zero keeps every authored level.

### bakeIrradianceVolume

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: CompileShader, input: IrradianceBakeInput) => Promise<Result<IrradianceBakeResult, BakeFailure>>`
- **说明**: Bake the probe lattice with the exact reference path integrator: every probe traces the same spherical Fibonacci directions through `samples` converged paths of `maxBounces` vertices, and the CPU inte

### blendLightProbes

- **类型**: `function`
- **签名**: `(input: ProbeBlendInput) => ProbeBlendResult`
- **说明**: Evaluate the CPU analytic oracle.

### buildRayReferenceScene

- **类型**: `function`
- **签名**: `(instances: readonly RayMeshInstance[]) => Result<RayReferenceScene, RayReferenceError>`
- **说明**: Builds a deterministic binned-SAH BVH in depth-first order.

### buildRaySurfaceScene

- **类型**: `function`
- **签名**: `(instances: readonly RaySurfaceInstance[]) => Result<RaySurfaceScene, RayReferenceError>`
- **说明**: Geometry facts remain derived from the same indexed source as traversal.

### buildRectAreaWorldFrame

- **类型**: `function`
- **签名**: `(input: { readonly center: ArrayLike<number>; readonly axisX: ArrayLike<number>; readonly axisY: ArrayLike<number>; readonly width: number; readonly height: number; }) => RectAreaWorldFrame`
- **说明**: Build the single normalized Rect frame shared by direct and cluster paths.

### captureLevelMaterialPrograms

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, rows: readonly RenderableSnapshot[], acknowledged: (key: string) => boolean) => RenderPublication["programs"]`
- **说明**: Collect the immutable producer closure for candidate rows before sending them.

### captureMeshPipelinePreparation

- **类型**: `function`
- **签名**: `(input: { readonly world: World; readonly entity: number; readonly meshHandle: AssetHandle<"mesh">; readonly mesh: MeshAsset; readonly assets: AssetRegistry; readonly capabilities: RhiCaps; readonly …`
- **说明**: Extract one real candidate through the ordinary material owner, without rebinding ECS.

### CARD_LOOKUP_STRIDE

- **类型**: `const`
- **签名**: `112`

### CARD_PLANES

- **类型**: `const`
- **签名**: `readonly ["albedoRoughness", "normals", "emissionMetallic", "f0Validity"]`

### CardLookupStatus

- **类型**: `const`
- **签名**: `{ readonly notSurface: 0; readonly mapped: 1; readonly unmapped: 2; readonly stale: 3; }`

### ClosedLevelAssetHold

- **类型**: `interface`
- **签名**: `interface ClosedLevelAssetHold { value; isCurrent; release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `Asset` |
| `isCurrent` | 是 | `() => boolean` |
| `release` | 是 | `() => void` |

### ClosedLevelAssetPayload

- **类型**: `type`
- **签名**: `type ClosedLevelAssetPayload = PublishedAssetVersion & { readonly guid?: string }`

### ClosedLevelAssetPublication

- **类型**: `type`
- **签名**: `type ClosedLevelAssetPublication = | ClosedLevelAssetPayload | Pick<PublishedAssetVersion, 'handle' | 'revision'>`

### collectPublicationDependencies

- **类型**: `function`
- **签名**: `(row: DependencyRow, handles: Set<number>, exactVersionAvailable?: (handle: number, revision: number) => boolean) => void`
- **说明**: Append to the receiver's or stream's own set across all contributing rows.

### createDiffuseGi

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, request: { readonly kernel: string; readonly kernelLut?: string; …`
- **说明**: Opt-in bounded GI experiment, no runtime compiler or implicit World/Renderer installation.

### createDynamicGeometrySourceHost

- **类型**: `function`
- **签名**: `(options: Omit<DynamicGeometryHostOptions, "currentGeneration"> & { readonly currentGeneration: () => number | undefined; readonly residency: DynamicGeometryResidencyPort; }) => AsyncDynamicGeometryH…`
- **说明**: Use the same candidate/World owner with an asynchronous physical residency port.

### createExtendedLightingState

- **类型**: `function`
- **签名**: `(generation: number) => ExtendedLightingState`

### createGlobalSdfCardLookup

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, composition: GlobalSdfComposition, query: GlobalSdfQuery, cache: …`
- **说明**: Frozen association diagnostic.

### createGlobalSdfCardLookupRecorder

- **类型**: `function`
- **签名**: `(device: RhiDevice, module: ShaderModule) => Promise<ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: GlobalSdfCardLookupInputs, rayCount: number, stage: (typeof CARD_STAGE…`
- **说明**: The same two Card kernels for reference and caller-owned resources.

### createGlobalSdfComposition

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, source: readonly SdfMeshInstance[], grid: GlobalSdfGrid) => Promi…`
- **说明**: Frozen, single-region mesh-to-world composition.

### createGlobalSdfCompositionRecorder

- **类型**: `function`
- **签名**: `(device: RhiDevice, module: ShaderModule) => ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: GlobalSdfCompositionInputs, voxelCount: number, dispatchCount?: number): Resul…`
- **说明**: Borrowed compute-pass composition.

### createGlobalSdfQuery

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, composition: GlobalSdfComposition, rays: readonly ReferenceRay[],…`
- **说明**: Caller records composition before query, retains its buffers, then retires both after submission.

### createGlobalSdfQueryRecorder

- **类型**: `function`
- **签名**: `(device: RhiDevice, module: ShaderModule) => Promise<ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: GlobalSdfQueryInputs, rayCount: number): Result<void, RhiError>; }>>`
- **说明**: One query kernel for CPU-authored and GPU-produced rays.

### createIrradianceVolumeCooker

- **类型**: `function`
- **签名**: `() => NativeCooker<IrradianceVolumeCookPayload, IrradianceVolumeCookInput>`
- **说明**: Explicit build-time producer of an `irradiance-volume` asset.

### createLightResourceUnavailable

- **类型**: `function`
- **签名**: `(input: { readonly entity: number; readonly feature: LightResourceUnavailableDetail["feature"]; readonly generation: number; readonly sourceKey: string; readonly reason: LightResourceFailureReason; r…`

### createProbeRayRecorder

- **类型**: `function`
- **签名**: `(device: RhiDevice, module: ShaderModule) => Promise<ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: ProbeRayInputs, probeCount: number, resolution: number): Result<void, …`
- **说明**: Borrowed-pass recorder.

### createRasterProbePlacement

- **类型**: `function`
- **签名**: `(device: RhiDevice, module: ShaderModule) => ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: RasterProbePlacementInputs, probeCount: number): Result<void, RhiError>; }>`
- **说明**: Records one 64-lane workgroup per probe.

### createRasterRayGenerator

- **类型**: `function`
- **签名**: `(device: RhiDevice, module: ShaderModule, entryPoint?: "generateRasterRays" | "generateReflectionRays") => ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: RasterRayInputs,…`
- **说明**: Unit-Lambert receiver rays produce D = E/pi independently of receiver albedo; `generateReflectionRays` produces the Lite reflection lobe from the same receivers.

### createRayDisplay

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, request: { kernel: string; buffer: Buffer; resolution: number; mo…`
- **说明**: One shared output transform for raw GI or independent PT buffers.

### createRayPathTracer

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: CompileShader, request: RayTransportInputs & { readonly materials: readonly RayPathMaterial[]; readonly resolveTexture?: ResolveSurfaceTexture; }) => Promise<Result<RayPa…`
- **说明**: Frozen source/reference transport; materials cross the linear snapshot boundary once.

### createRayReferenceQuery

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: CompileShader, kernel: string, scene: RayReferenceScene, rays: readonly ReferenceRay[]) => Promise<Result<RayReferenceQuery, RayReferenceError | RhiError>>`
- **说明**: One immutable scene/ray batch, one device owner.

### createSdfCardLookup

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, query: SdfQuery, cache: SurfaceCapture, expected: readonly Surfac…`
- **说明**: The expected sources are a frozen frame/batch input; stale captures stay explicit data.

### createSdfQuery

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, source: readonly SdfMeshInstance[], rays: readonly ReferenceRay[]…`
- **说明**: One bounded snapshot.

### createSoftwareSdfQuery

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, composition: GlobalSdfComposition, source: readonly SdfMeshInstan…`
- **说明**: Frozen complete-roster detail traversal followed by GPU-gated Global continuation.

### createSubmittedRayPathTracer

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: CompileShader, request: RayTransportInputs & { readonly generationFence: RendererGenerationFence; readonly materials: readonly { readonly id: number; readonly snapshot: M…`
- **说明**: Accepted Renderer materials use the same transport without reconstructing author assets.

### createSurfaceCapture

- **类型**: `function`
- **签名**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, sources: readonly SurfaceCardSource[], request?: SurfaceCaptureRe…`
- **说明**: Frozen real-mesh raster capture.

### createWaterInfoCaptureDeferralProbe

- **类型**: `function`
- **签名**: `() => Readonly<{ feature: WaterInfoFeature; deferNextCapture(next: WaterInfoCaptureDeferralRequest): void; inspect(): Readonly<{ request: Readonly<{ viewIdentity: string; deviceGeneration: number; }>…`
- **说明**: Internal native-test control; ordinary feature construction has no fault state.

### createWaterInfoSourceFeature

- **类型**: `function`
- **签名**: `() => RenderFeature<WaterInfoPublicationInput>`
- **说明**: Source-side WaterInfo feature.

### createWaterUnderwaterFeature

- **类型**: `function`
- **签名**: `() => RenderFeature<UnderwaterFeatureFrame>`
- **说明**: The selected ordinary cooked material owns transport; the feature owns only scene inputs.

### decodeClosedLevelRows

- **类型**: `function`
- **签名**: `(chunk: RenderPublicationRows) => Result<readonly RenderableSnapshot[], RenderPublicationError>`
- **说明**: Decode static rows whose payload ownership moved to this realm.

### decodeIrradianceVolume

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<IrradianceVolume, IrradianceVolumeError>`

### decodeRenderPublication

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage, accepted: RenderPublicationMetadata | undefined) => Result<RenderPublication, RenderPublicationError>`
- **说明**: The single decoder: the in-realm publication over the received record, completing omitted metadata from the receiver's last accepted publication.

### deriveExtendedLightingCapability

- **类型**: `function`
- **签名**: `(device: Pick<RhiDevice, "caps" | "limits">) => ExtendedLightingCapabilityResult`
- **说明**: Derive admission from the RHI facts; no backend-kind policy is involved.

### deriveLtcResourcePlan

- **类型**: `function`
- **签名**: `(input: LtcResourcePlanInput) => LtcResourcePlan`

### DeviceScope

- **类型**: `class`
- **签名**: `class DeviceScope { create(), createChild(), ref(), allocate(), accepts(), isAlive(), resourceDelta(), beginRetire() }`

### DiffuseGi

- **类型**: `interface`
- **签名**: `interface DiffuseGi { buffers; view; cards; diagnostics; record; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buffers` | 是 | `Readonly<{ surface: Buffer; probes: Buffer; field: Buffer; reference: Buffer }>` |
| `view` | 是 | `SurfaceCapture` |
| `cards` | 是 | `SurfaceCapture` |
| `diagnostics` | 是 | `Readonly<{ bytes: number; rayDistance: number; surfaceBias: number; probeCount: number; iterations:…` |
| `record` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `dispose` | 是 | `() => void` |

### DiffuseGiSettings

- **类型**: `interface`
- **签名**: `interface DiffuseGiSettings { view; resolution; cardResolution; probeOrigin; probeSpacing; probeCounts; samples; iterations, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `view` | 是 | `SurfaceViewProjection` |
| `resolution` | 是 | `number` |
| `cardResolution` | 是 | `number` |
| `probeOrigin` | 是 | `readonly [number, number, number]` |
| `probeSpacing` | 是 | `number` |
| `probeCounts` | 是 | `readonly [number, number, number]` |
| `samples` | 是 | `number` |
| `iterations` | 是 | `number` |
| `environment` | 是 | `readonly [number, number, number]` |

### DynamicGeometryResidencyPort

- **类型**: `interface`
- **签名**: `interface DynamicGeometryResidencyPort { maxConcurrentPreparations; currentnessToken?; prepare }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxConcurrentPreparations` | 是 | `number` |
| `currentnessToken` | 否 | `() => object \| undefined` |
| `prepare` | 是 | `(input: { readonly world: World; readonly entity?: number; readonly meshHandle: …) => Promise<Result<DynamicGeometryResidency & { isCurrent(): bo…` |

### encodeClosedLevelRows

- **类型**: `function`
- **签名**: `(input: Pick<PreparedMeshSource, "renderables" | "dispatch" | "isCurrent">, rowsPerChunk: number) => Generator<{ upserts: Uint32Array<ArrayBuffer>; transformEntities: Uint32Array<ArrayBuffer>; transf…`
- **说明**: Pack the inactive extraction in bounded row batches.

### encodeIrradianceVolume

- **类型**: `function`
- **签名**: `(volume: IrradianceVolumeContent) => Result<Uint8Array, IrradianceVolumeError>`

### encodeRenderPublication

- **类型**: `function`
- **签名**: `(packet: RenderPublication, accepted?: RenderPublicationMetadata) => RenderPublicationMessage`
- **说明**: The single encoder.

### estimateSsrSpatialMemory

- **类型**: `function`
- **签名**: `(extent: DepthPyramidExtent, options?: { readonly execution?: "compute" | "fragment"; readonly forward?: boolean; readonly water?: boolean; readonly depthPyramidBytes?: number | undefined; readonly r…`
- **说明**: Derive descriptor bytes for one admitted full-resolution SSR frame.

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **类型**: `const`
- **签名**: `27`
- **说明**: Minimum per-stage sampled-texture limit for the shared PBR + extended- lighting pipeline-layout topology.

### ExtendedLightingCapabilityResult

- **类型**: `interface`
- **签名**: `interface ExtendedLightingCapabilityResult { admitted; topology; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `admitted` | 是 | `boolean` |
| `topology` | 是 | `typeof EXTENDED_LIGHTING_TOPOLOGY` |
| `reason` | 是 | `string \| undefined` |

### ExtendedLightingResourceCandidate

- **类型**: `interface`
- **签名**: `interface ExtendedLightingResourceCandidate { topology; generation; scope; iesSliceCount; cookieSliceCount; cookieMatrices; sampler; iesTexture, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `topology` | 是 | `typeof EXTENDED_LIGHTING_TOPOLOGY` |
| `generation` | 是 | `number` |
| `scope` | 是 | `DeviceScope` |
| `iesSliceCount` | 是 | `number` |
| `cookieSliceCount` | 是 | `number` |
| `cookieMatrices` | 是 | `number` |
| `sampler` | 是 | `Sampler` |
| `iesTexture` | 是 | `Texture \| undefined` |
| `cookieTexture` | 是 | `Texture \| undefined` |
| `cookieMatrixBuffer` | 是 | `Buffer \| undefined` |
| `descriptorBytes` | 是 | `number` |
| `uploadCount` | 是 | `number` |

### extendedLightingSampledTextureCapacityAvailable

- **类型**: `function`
- **签名**: `(maxSampledTexturesPerShaderStage: number | undefined) => boolean`
- **说明**: Keep shader-variant selection and resource admission on one capability fact.

### ExtendedLightingState

- **类型**: `interface`
- **签名**: `interface ExtendedLightingState { enabled; generation; status; candidate; accepted; lastKnownGood; resourceCount; descriptorBytes, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `generation` | 是 | `number` |
| `status` | 是 | `ExtendedLightingResourceStatus` |
| `candidate` | 是 | `ExtendedLightingResourceCandidate \| undefined` |
| `accepted` | 是 | `ExtendedLightingResourceCandidate \| undefined` |
| `lastKnownGood` | 是 | `ExtendedLightingResourceCandidate \| undefined` |
| `resourceCount` | 是 | `number` |
| `descriptorBytes` | 是 | `number` |
| `uploadCount` | 是 | `number` |
| `passCount` | 是 | `number` |
| `bindGroupCount` | 是 | `number` |
| `failure` | 是 | `LightResourceUnavailableError \| undefined` |
| `failureKeys` | 是 | `readonly string[]` |

### fullscreenRenderFeatureDeclaration

- **类型**: `function`
- **签名**: `(feature: RenderFeature<unknown>) => FullscreenRenderFeatureDeclaration | undefined`
- **说明**: Engine-owned projection; producer callbacks never cross the Worker boundary.

### FullscreenRenderFeatureDeclaration

- **类型**: `interface`
- **签名**: `interface FullscreenRenderFeatureDeclaration { identity; source; stage?; reads?; params? }`
- **说明**: Host-owned fullscreen effect declaration carried by one RenderFeature.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `source` | 是 | `string` |
| `stage` | 否 | `FullscreenRenderFeatureStage` |
| `reads` | 否 | `readonly RenderFeatureFullscreenRead[]` |
| `params` | 否 | `{ readonly byteSize: number; readonly defaultValue: Uint8Array; }` |

### GI_PIXEL_STRIDE

- **类型**: `const`
- **签名**: `80`

### GI_PROBE_SAMPLE_STRIDE

- **类型**: `const`
- **签名**: `32`

### GI_SURFACE_STRIDE

- **类型**: `const`
- **签名**: `64`

### GLOBAL_CARD_CANDIDATE_STRIDE

- **类型**: `const`
- **签名**: `32`
- **说明**: meta = retained count, refusal flags, query status, admitted count; then four instance IDs.

### GLOBAL_SDF_CARD_LOOKUP_WGSL

- **类型**: `const`
- **签名**: `string`

### GLOBAL_SDF_COMPOSE_WGSL

- **类型**: `const`
- **签名**: `string`

### GLOBAL_SDF_HIT_STRIDE

- **类型**: `const`
- **签名**: `64`

### GLOBAL_SDF_QUERY_WGSL

- **类型**: `const`
- **签名**: `string`

### GLOBAL_SDF_VOXEL_STRIDE

- **类型**: `const`
- **签名**: `16`

### GlobalCardCandidateFlags

- **类型**: `const`
- **签名**: `{ readonly missingField: 1; readonly overflow: 2; readonly invalidNormal: 4; }`

### GlobalSdfCardLookup

- **类型**: `interface`
- **签名**: `interface GlobalSdfCardLookup { buffer; candidateBuffer; record; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buffer` | 是 | `Buffer` |
| `candidateBuffer` | 是 | `Buffer` |
| `record` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | 是 | `() => void` |

### GlobalSdfCardLookupInputs

- **类型**: `type`
- **签名**: `type GlobalSdfCardLookupInputs = Readonly< Record< Exclude<(typeof CARD_BUFFER_BINDINGS)[number][0], 'fields' | 'bounds'>, { readonly buffer: Buffer; readonly offset?: number; readonly size: number }…`
- **说明**: Borrowed ranges in the existing Global query/composition and Card ABI.

### GlobalSdfComposition

- **类型**: `interface`
- **签名**: `interface GlobalSdfComposition { grid; voxelCount; sources; buffers; record; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `grid` | 是 | `GlobalSdfGrid` |
| `voxelCount` | 是 | `number` |
| `sources` | 是 | `readonly { readonly instanceId: number; readonly key: string; readonly geometryKey: string; }[]` |
| `buffers` | 是 | `Readonly<{ instances: Buffer; fields: Buffer; bounds: Buffer; settings: Buffer; voxels: Buffer; }>` |
| `record` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | 是 | `() => void` |

### GlobalSdfCompositionInputs

- **类型**: `type`
- **签名**: `type GlobalSdfCompositionInputs = Readonly< Record< keyof GlobalSdfComposition['buffers'], { readonly buffer: Buffer; readonly offset?: number; readonly size: number } > >`
- **说明**: Exact borrowed ranges in the unchanged reference composition ABI.

### GlobalSdfGrid

- **类型**: `interface`
- **签名**: `interface GlobalSdfGrid { origin; dimensions; spacing; maxDistance; coverageDistance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `FieldVec3` |
| `dimensions` | 是 | `FieldVec3` |
| `spacing` | 是 | `number` |
| `maxDistance` | 是 | `number` |
| `coverageDistance` | 是 | `number` |

### GlobalSdfQuery

- **类型**: `interface`
- **签名**: `interface GlobalSdfQuery { rayCount; buffers; record; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rayCount` | 是 | `number` |
| `buffers` | 是 | `Readonly<{ voxels: Buffer; grid: Buffer; rays: Buffer; hits: Buffer; settings: Buffer; }>` |
| `record` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | 是 | `() => void` |

### GlobalSdfQueryInputs

- **类型**: `type`
- **签名**: `type GlobalSdfQueryInputs = Readonly< Record< (typeof GLOBAL_QUERY_BUFFER_SLOTS)[number][0], { readonly buffer: Buffer; readonly offset?: number; readonly size: number } > >`
- **说明**: Exact borrowed ranges; the caller owns allocation, initialization and retirement.

### GlobalSdfQueryOptions

- **类型**: `interface`
- **签名**: `interface GlobalSdfQueryOptions { maxSteps?; minStepFactor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxSteps` | 否 | `number` |
| `minStepFactor` | 否 | `number` |

### GlobalSdfQueryStatus

- **类型**: `const`
- **签名**: `{ readonly miss: 0; readonly hit: 1; readonly negativeStart: 2; readonly stepBudget: 3; readonly missingField: 4; readonly outsideRegion: 5; }`
- **说明**: A frozen world region supplies approximate visibility, never a triangle or Card identity.

### GlobalSdfVoxelStatus

- **类型**: `const`
- **签名**: `{ readonly unwritten: 0; readonly complete: 1; readonly missingField: 2; }`

### GpuPassTimingIntervalSummary

- **类型**: `interface`
- **签名**: `interface GpuPassTimingIntervalSummary { measuredPassCount; unmeasuredPassCount; sumNanoseconds; unionNanoseconds; envelopeNanoseconds; overlapNanoseconds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `measuredPassCount` | 是 | `number` |
| `unmeasuredPassCount` | 是 | `number` |
| `sumNanoseconds` | 是 | `number` |
| `unionNanoseconds` | 是 | `number` |
| `envelopeNanoseconds` | 是 | `number` |
| `overlapNanoseconds` | 是 | `number` |

### GraphTargetCaptureReadbackValidation

- **类型**: `type`
- **签名**: `type GraphTargetCaptureReadbackValidation = | { readonly ok: true } | { readonly ok: false; readonly code: | 'capture-readback-length' | 'capture-readback-untouched-sentinel' | 'capture-readback-empt…`

### installPublishedLevelPrograms

- **类型**: `function`
- **签名**: `(renderer: Renderer, programs: RenderPublication["programs"]) => void`

### integrateIrradianceProbes

- **类型**: `function`
- **签名**: `(lattice: IrradianceVolumeLattice, rays: IrradianceProbeRays) => Result<IrradianceVolumeContent, IrradianceVolumeError>`
- **说明**: Integrate traced probe rays into the field's probe records.

### IRRADIANCE_FIELD_COVERAGE_BYTES

- **类型**: `const`
- **签名**: `96`
- **说明**: Coverage record of one diagnostic ray, 96 bytes: state (Global SDF status, candidate flags, candidates seen, Card lookup status), detail (Card index, instance id, march steps, Cards owned by the candi

### IRRADIANCE_FIELD_COVERAGE_WGSL

- **类型**: `const`
- **签名**: `string`
- **说明**: Diagnostic world-trace over caller rays: the exact Global SDF march, Card candidate search and lookup the probe and reflection kernels consume, with every intermediate outcome kept instead of folded i

### IRRADIANCE_VOLUME_ARTIFACT

- **类型**: `const`
- **签名**: `"volume"`
- **说明**: Artifact name holding the encoded volume inside the asset.

### IRRADIANCE_VOLUME_FORMAT

- **类型**: `const`
- **签名**: `1`
- **说明**: Binary layout version; a change makes every cooked volume rebake.

### IRRADIANCE_VOLUME_KIND

- **类型**: `const`
- **签名**: `"irradiance-volume"`
- **说明**: Pack asset kind of a baked irradiance volume.

### IRRADIANCE_VOLUME_MEDIA_TYPE

- **类型**: `const`
- **签名**: `"application/x-forgeax-irradiance-volume"`

### irradianceBakeFingerprint

- **类型**: `function`
- **签名**: `(input: IrradianceBakeInput) => string`
- **说明**: Canonical build key of a bake: geometry bytes, material identities and values, lights, lattice, settings, kernel source and the volume format.

### IrradianceBakeInput

- **类型**: `interface`
- **签名**: `interface IrradianceBakeInput { kernel; kernelLut?; scene; materials; lights; resolveTexture?; lattice; settings }`
- **说明**: Everything the bake reads; its canonical digest is the volume's input fingerprint.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 是 | `string` |
| `kernelLut` | 否 | `string` |
| `scene` | 是 | `RaySurfaceScene` |
| `materials` | 是 | `readonly RayPathMaterial[]` |
| `lights` | 是 | `readonly LightSnapshot[]` |
| `resolveTexture` | 否 | `ResolveSurfaceTexture` |
| `lattice` | 是 | `IrradianceVolumeLattice` |
| `settings` | 是 | `IrradianceBakeSettings` |

### IrradianceBakeResult

- **类型**: `interface`
- **签名**: `interface IrradianceBakeResult { volume; bytes; digest; fingerprint; rays; batches }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `volume` | 是 | `IrradianceVolumeContent` |
| `bytes` | 是 | `Uint8Array` |
| `digest` | 是 | `string` |
| `fingerprint` | 是 | `string` |
| `rays` | 是 | `number` |
| `batches` | 是 | `number` |

### IrradianceBakeSettings

- **类型**: `interface`
- **签名**: `interface IrradianceBakeSettings { raysPerProbe; samples; maxBounces?; seed; environment; maxDistance }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `raysPerProbe` | 是 | `number` |
| `samples` | 是 | `number` |
| `maxBounces` | 否 | `number` |
| `seed` | 是 | `number` |
| `environment` | 是 | `readonly [number, number, number]` |
| `maxDistance` | 是 | `number` |

### irradianceProbePosition

- **类型**: `function`
- **签名**: `(lattice: IrradianceVolumeLattice, index: number) => readonly [number, number, number]`
- **说明**: World position of probe `index` (x fastest), matching the sample shader.

### IrradianceProbeRays

- **类型**: `interface`
- **签名**: `interface IrradianceProbeRays { directions; radiance; distance; status }`
- **说明**: Ray records of one bake, probe-major: `raysPerProbe` rays per probe.

| 成员 | 必填 | 类型 |
|---|---|---|
| `directions` | 是 | `Float32Array` |
| `radiance` | 是 | `Float32Array` |
| `distance` | 是 | `Float32Array` |
| `status` | 是 | `Uint8Array` |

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

### IrradianceVolumeContent

- **类型**: `type`
- **签名**: `type IrradianceVolumeContent = Omit<IrradianceVolume, 'digest'>`

### irradianceVolumeContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<IrradianceVolume, "irradiance-volume">`

### IrradianceVolumeCookInput

- **类型**: `interface`
- **签名**: `interface IrradianceVolumeCookInput { guid; device; compile }`
- **说明**: Cook input: the bake request plus the existing volume GUID it publishes under.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `device` | 是 | `RhiDevice` |
| `compile` | 是 | `CompileShader` |

### IrradianceVolumeCookPayload

- **类型**: `interface`
- **签名**: `interface IrradianceVolumeCookPayload { artifact; digest; dimensions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifact` | 是 | `typeof IRRADIANCE_VOLUME_ARTIFACT` |
| `digest` | 是 | `string` |
| `dimensions` | 是 | `readonly [number, number, number]` |

### irradianceVolumeDigest

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`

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

### IrradianceVolumeLattice

- **类型**: `interface`
- **签名**: `interface IrradianceVolumeLattice { origin; spacing; dimensions }`
- **说明**: One fixed probe lattice: cell `c` sits at `origin + c * spacing`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `spacing` | 是 | `number` |
| `dimensions` | 是 | `readonly [number, number, number]` |

### irradianceVolumeProbeBlocks

- **类型**: `function`
- **签名**: `(volume: IrradianceVolumeContent) => Float32Array`
- **说明**: GPU probe blocks in the field's 144-texel stride; only the D level is baked.

### isObsoleteSourceViewFailure

- **类型**: `function`
- **签名**: `(view: SourceViewPreparation, cause: unknown) => boolean`
- **说明**: Only an obsolete View can retry its native admission after an ordinary frame changes demand.

### isOwnedRenderFeatureProgramData

- **类型**: `function`
- **签名**: `(value: unknown) => boolean`

### isPackedRowsMesh

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => mesh is PackedRowsMesh`

### levelSourceHost

- **类型**: `function`
- **签名**: `(renderer: Renderer, world: World) => LevelSourceHost | undefined`

### LevelSourceHost

- **类型**: `interface`
- **签名**: `interface LevelSourceHost { beginStagedGroup; current; prepareViews }`
- **说明**: Internal routing to the actual Renderer assembly; no residency or readiness is stored here.

| 成员 | 必填 | 类型 |
|---|---|---|
| `beginStagedGroup` | 是 | `(observation: SceneRosterObservation, content: AssetContentLease) => Result<StagedMeshSource, StagedMeshSourceError>` |
| `current` | 是 | `() => boolean` |
| `prepareViews` | 是 | `(group: RenderResidencyGroup, current: () => boolean) => SourceViewPreparation` |

### LocalMeshSource

- **类型**: `class`
- **签名**: `class LocalMeshSource { assertCurrent(), isCurrent(), extract(), advance(), stopped(), dispose() }`
- **说明**: Source-realm ECS capture.

### LtcResourcePlan

- **类型**: `interface`
- **签名**: `interface LtcResourcePlan { topology; generation; rectAdmission; tableCount; uploadCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `topology` | 是 | `typeof EXTENDED_LIGHTING_TOPOLOGY` |
| `generation` | 是 | `number` |
| `rectAdmission` | 是 | `'admitted' \| 'omitted'` |
| `tableCount` | 是 | `number` |
| `uploadCount` | 是 | `number` |

### meshAttributeChannels

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => VertexAttributeMap`
- **说明**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshPipelinePreparation

- **类型**: `interface`
- **签名**: `interface MeshPipelinePreparation { materials; entity; transform; template; programs }`
- **说明**: Same producer snapshot/program vocabulary as a scene publication, without scene admission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `materials` | 是 | `RenderPublication['materials']` |
| `entity` | 是 | `number` |
| `transform` | 是 | `RenderableSnapshot['transform']` |
| `template` | 是 | `RenderPublicationTemplate` |
| `programs` | 是 | `RenderPublication['programs']` |

### meshSourceComponents

- **类型**: `function`
- **签名**: `(world: World) => (Component<"Transform", { readonly pos: "array<f32, 3>"; readonly quat: "array<f32, 4>"; readonly scale: "array<f32, 3>"; }> | Component<"MeshFilter", { readonly assetHandle: "asset…`

### MeshSourcePreparation

- **类型**: `interface`
- **签名**: `interface MeshSourcePreparation { members; authorDisabled; isCurrent; roster? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `members` | 是 | `readonly EntityHandle[]` |
| `authorDisabled` | 是 | `ReadonlySet<EntityHandle>` |
| `isCurrent` | 是 | `() => boolean` |
| `roster` | 否 | `SceneRosterObservation` |

### MeshSourcePreparationError

- **类型**: `class`
- **签名**: `class MeshSourcePreparationError`

### MeshSourcePreparationReason

- **类型**: `type`
- **签名**: `type MeshSourcePreparationReason = | 'stale-input' | 'duplicate-member' | 'missing-member' | 'enabled-member' | 'missing-transform' | 'source-rejected' | 'roster-mismatch' | 'unsupported-component' |…`

### meshTransfers

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => ArrayBuffer[]`
- **说明**: Only detached snapshot storage is transferred; retained version data stays with assets.

### ownReceivedPublicationMaterials

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **说明**: Detach admitted material values and program facts at native receive; templates carry IDs.

### ownRenderFeatureProgramData

- **类型**: `function`
- **签名**: `<T>(value: T) => T`
- **说明**: Detach cooked program data once; mutable declarations still use exact checks.

### packedRowsEligible

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => boolean`
- **说明**: Pure mesh-derived eligibility: a static raster-only triangle mesh whose Render consumers need only its packed rows, indices, bounds and key set.

### PackedRowsMesh

- **类型**: `type`
- **签名**: `type PackedRowsMesh = MeshAsset & { readonly attributeStorage: 'interleaved' }`
- **说明**: The renderer consumes the same single-row representation as managed assets.

### packReferenceRays

- **类型**: `function`
- **签名**: `(rays: readonly ReferenceRay[]) => Result<Uint8Array, RayReferenceError>`

### PreparedMeshSource

- **类型**: `interface`
- **签名**: `interface PreparedMeshSource { world; renderables; dispatch; hiddenEntities; materialSnapshots; isCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 是 | `World` |
| `renderables` | 是 | `readonly RenderableSnapshot[]` |
| `dispatch` | 是 | `readonly DispatchEntry[]` |
| `hiddenEntities` | 是 | `ReadonlySet<EntityHandle>` |
| `materialSnapshots` | 是 | `MaterialSnapshotContexts` |
| `isCurrent` | 是 | `() => boolean` |

### prepareExtractContext

- **类型**: `function`
- **签名**: `(world: World, options?: ExtractContextOptions) => PreparedExtractContext`

### prepareMeshSourceSteps

- **类型**: `function`
- **签名**: `(world: World, context: PreparedExtractContext, input: MeshSourcePreparation) => Generator<void, Result<PreparedMeshSource, Error>>`
- **说明**: Read the eligible Scene roster without making it query-visible.

### preparePublishedLevel

- **类型**: `function`
- **签名**: `(renderer: Renderer, input: PublishedLevelMeshInput) => PublishedLevelPreparation`

### prepareRenderPublicationTransfer

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage, budget: number) => { message: RenderPublicationMessage; transfers: ArrayBuffer[]; bytes: number; }`
- **说明**: A registry artifact may be one view into a whole shader library.

### prepareSourceMeshPrograms

- **类型**: `function`
- **签名**: `(world: World, options: Pick<NonNullable<Parameters<typeof prepareExtractContext>[1]>, "assets" | "materialContext" | "materialProgramDemand">) => void`
- **说明**: Select initial mesh programs without publishing a frame or routing scene errors.

### PROBE_BLEND_RECORD_CAPACITY

- **类型**: `const`
- **签名**: `64`

### PROBE_RAYS_WGSL

- **类型**: `const`
- **签名**: `string`

### ProbeRayInputs

- **类型**: `interface`
- **签名**: `interface ProbeRayInputs { probes; candidate; settings; rays; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `probes` | 是 | `GlobalSdfQueryInputs['rays']` |
| `candidate` | 是 | `GlobalSdfQueryInputs['rays']` |
| `settings` | 是 | `GlobalSdfQueryInputs['settings']` |
| `rays` | 是 | `GlobalSdfQueryInputs['rays']` |
| `diagnostics` | 是 | `GlobalSdfQueryInputs['hits']` |

### ProbeRayStatus

- **类型**: `const`
- **签名**: `{ readonly emitted: 0; readonly untraced: 1; readonly invalidProbe: 2; readonly invalidRange: 3; }`
- **说明**: Emission facts only.

### projectExtendedLightingInspection

- **类型**: `function`
- **签名**: `(state: ExtendedLightingState) => LightInspection`

### promoteExtendedLightingCandidate

- **类型**: `function`
- **签名**: `(state: ExtendedLightingState, candidate: ExtendedLightingResourceCandidate | undefined) => ExtendedLightingState`

### publicationAssetPayloadTransfers

- **类型**: `function`
- **签名**: `(value: Asset) => ArrayBuffer[]`
- **说明**: Caller owns the copied payload.

### publicationDependencies

- **类型**: `function`
- **签名**: `(row: DependencyRow, exactVersionAvailable?: (handle: number, revision: number) => boolean) => number[]`
- **说明**: Detached roots for one row at the admission boundary.

### PublishedAssetVersion

- **类型**: `type`
- **签名**: `type PublishedAssetVersion = Extract< NonNullable<RenderPublication['assetVersions']>[number], { readonly value: Asset } >`
- **说明**: Exact CPU content in a publication namespace, independent of participation.

### PublishedLevelMeshInput

- **类型**: `interface`
- **签名**: `interface PublishedLevelMeshInput { members; chunks; content; isCurrent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `members` | 是 | `readonly number[]` |
| `chunks` | 是 | `readonly (readonly RenderableSnapshot[])[]` |
| `content` | 是 | `MeshSourceContent` |
| `isCurrent` | 是 | `() => boolean` |

### PublishedLevelPreparation

- **类型**: `class`
- **签名**: `class PublishedLevelPreparation { step(), advanceView(), releaseView(), isCurrent(), select(), retireStep() }`
- **说明**: Advance the same scene and View owners used by local Levels at an idle render turn.

### RasterProbePlacementInputs

- **类型**: `interface`
- **签名**: `interface RasterProbePlacementInputs { probes; accepted; candidate; diagnostics; viewRect }`
- **说明**: Borrowed native Standard G-buffer inputs from one submitted perspective frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `probes` | 是 | `Buffer` |
| `accepted` | 是 | `Buffer` |
| `candidate` | 是 | `Buffer` |
| `diagnostics` | 是 | `Buffer` |
| `viewRect` | 是 | `Buffer` |

### RasterRayInputs

- **类型**: `interface`
- **签名**: `interface RasterRayInputs { depth; normal; identity; records; view; sample; rays }`
- **说明**: Attachments, rows and View must belong to one submitted raster frame.

| 成员 | 必填 | 类型 |
|---|---|---|
| `depth` | 是 | `TextureView` |
| `normal` | 是 | `TextureView` |
| `identity` | 是 | `TextureView` |
| `records` | 是 | `{ readonly buffer: Buffer; readonly size: number }` |
| `view` | 是 | `Extract<RhiBindingResource, { kind: 'buffer' }>['value']` |
| `sample` | 是 | `Buffer` |
| `rays` | 是 | `Buffer` |

### RayDisplayMode

- **类型**: `type`
- **签名**: `type RayDisplayMode = 'direct' | 'gi' | 'indirect' | 'coverage' | 'path'`

### RayMeshInstance

- **类型**: `interface`
- **签名**: `interface RayMeshInstance { instanceId; geometryId; materialId; mask; positions; indices; transform }`
- **说明**: Experimental opaque reference profile.

| 成员 | 必填 | 类型 |
|---|---|---|
| `instanceId` | 是 | `number` |
| `geometryId` | 是 | `number` |
| `materialId` | 是 | `number` |
| `mask` | 是 | `number` |
| `positions` | 是 | `ArrayLike<number>` |
| `indices` | 是 | `ArrayLike<number>` |
| `transform` | 是 | `ArrayLike<number>` |

### RayPathCamera

- **类型**: `interface`
- **签名**: `interface RayPathCamera { origin; target; up; verticalFov }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `target` | 是 | `readonly [number, number, number]` |
| `up` | 是 | `readonly [number, number, number]` |
| `verticalFov` | 是 | `number` |

### RayPathInitialRay

- **类型**: `interface`
- **签名**: `interface RayPathInitialRay { origin; direction; coneWidth; coneSpread; active }`
- **说明**: An already located ray, including its carried texture footprint.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `direction` | 是 | `readonly [number, number, number]` |
| `coneWidth` | 是 | `number` |
| `coneSpread` | 是 | `number` |
| `active` | 是 | `boolean` |

### RayPathMaterial

- **类型**: `interface`
- **签名**: `interface RayPathMaterial { id; program; asset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `program` | 是 | `RaySurfaceProgram` |
| `asset` | 是 | `MaterialAsset` |

### RayPathSettings

- **类型**: `type`
- **签名**: `type RayPathSettings = { readonly width: number; readonly height: number; readonly maxBounces: number; readonly seed: number; readonly environment: readonly [number, number, number]; readonly maxDist…`

### RayPathTracer

- **类型**: `interface`
- **签名**: `interface RayPathTracer { buffers; pixelCount; dispatchCount; recordSample; addSampleToGraph; reset; updateScene; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buffers` | 是 | `Readonly<Record<RayPathBufferName, Buffer>>` |
| `pixelCount` | 是 | `number` |
| `dispatchCount` | 是 | `number` |
| `recordSample` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `addSampleToGraph` | 是 | `(graph: RenderGraphBuilder<Frame>, input: { readonly label: string; readonly buf…) => Result<GraphBuffer, RenderGraphError \| RayReferenceError>` |
| `reset` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `updateScene` | 是 | `(scene: RaySurfaceScene, edit: { readonly triangles: readonly number[]; readonly…) => Result<void, RhiError \| RayReferenceError>` |
| `dispose` | 是 | `() => void` |

### RayReferenceError

- **类型**: `interface`
- **签名**: `interface RayReferenceError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'ray-reference-invalid' \| 'ray-reference-limit' \| 'ray-reference-stale'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly cause: string }` |

### RayReferenceQuery

- **类型**: `type`
- **签名**: `type RayReferenceQuery = PackedRayQuery<'ray-reference'>`

### RayReferenceScene

- **类型**: `interface`
- **签名**: `interface RayReferenceScene { nodes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodes` | 是 | `Uint8Array` |

### RaySurfaceInstance

- **类型**: `interface`
- **签名**: `interface RaySurfaceInstance { uvSets?; colors?; normals?; tangents? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uvSets` | 否 | `readonly ArrayLike<number>[]` |
| `colors` | 否 | `ArrayLike<number>` |
| `normals` | 否 | `ArrayLike<number>` |
| `tangents` | 否 | `ArrayLike<number>` |

### RaySurfaceScene

- **类型**: `interface`
- **签名**: `interface RaySurfaceScene { instanceAttributes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instanceAttributes` | 是 | `ReadonlyMap< number, { readonly uvCount: number; readonly tangentFrame: boolean } >` |

### rebuildCardOwnerIndex

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, cardCount: number) => void`
- **说明**: Keeps physical atlas tiles unchanged.

### recordExtendedLightingFailure

- **类型**: `function`
- **签名**: `(state: ExtendedLightingState, failure: LightResourceUnavailableError) => ExtendedLightingState`

### rectAreaFacesPoint

- **类型**: `function`
- **签名**: `(frame: RectAreaWorldFrame, point: ArrayLike<number>) => boolean`
- **说明**: Return true only on the authored front side of a one-sided Rect.

### ReferenceHit

- **类型**: `interface`
- **签名**: `interface ReferenceHit { instanceId; geometryId; primitiveId; materialId; t; barycentrics; frontFace }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instanceId` | 是 | `number` |
| `geometryId` | 是 | `number` |
| `primitiveId` | 是 | `number` |
| `materialId` | 是 | `number` |
| `t` | 是 | `number` |
| `barycentrics` | 是 | `readonly [number, number]` |
| `frontFace` | 是 | `boolean` |

### ReferenceRay

- **类型**: `interface`
- **签名**: `interface ReferenceRay { origin; direction; tMin; tMax; mask }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `direction` | 是 | `readonly [number, number, number]` |
| `tMin` | 是 | `number` |
| `tMax` | 是 | `number` |
| `mask` | 是 | `number` |

### RenderFeatureNativePlanBuilder

- **类型**: `interface`
- **签名**: `interface RenderFeatureNativePlanBuilder { scope; resourceAdmission?; finish }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scope` | 是 | `(scope: RenderFeatureWorkScope) => RenderFeatureNativeScopeWork` |
| `resourceAdmission` | 否 | `RenderFeatureNativeResourceAdmission \| undefined` |
| `finish` | 是 | `(finalWork: readonly RenderFeatureWork[], sourceFeedback?: unknown, options?: { …) => RenderFeaturePlan` |

### RenderFeatureNativePlanToken

- **类型**: `interface`
- **签名**: `interface RenderFeatureNativePlanToken { [RenderFeatureNativePlanBrand] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderFeatureNativePlanBrand]` | 是 | `void` |

### renderGraphCompileCount

- **类型**: `function`
- **签名**: `() => number`
- **说明**: Realm-lifetime count of compiled or directly bound recordings (monotonic).

### renderMaterialContext

- **类型**: `function`
- **签名**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`
- **说明**: The receiving device selects the immutable material program domain.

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

### RenderPublicationReceiver

- **类型**: `class`
- **签名**: `class RenderPublicationReceiver { inspectMeshStorage(), keepReleasedPrepared(), dropReleasedPrepared(), releasePreparedMeshBytes(), findPreparedMesh(), preparedMeshBudgetError(), rejectRetired(), sameIdentity() }`

### RenderPublicationRows

- **类型**: `type`
- **签名**: `type RenderPublicationRows = Pick< RenderPublication, 'materials' | 'templates' | 'upserts' | 'transformEntities' | 'transforms' >`
- **说明**: One owned static row chunk.

### renderPublicationTiming

- **类型**: `function`
- **签名**: `(message: RenderPublicationMessage) => { readonly sampleTimeSeconds: number; readonly temporalReset: boolean; }`
- **说明**: Transported sample time and temporal reset, read before the publication is adopted.

### resolveMeshMaterialBindings

- **类型**: `function`
- **签名**: `(mesh: Pick<MeshAsset, "materialSlots">, rendererOverrides: ArrayLike<number>, deps: { readonly isValidOverride: (handle: number) => boolean; readonly resolveMeshDefault: (reference: AssetGuid | Asse…`
- **说明**: Single owner of the instance override -> mesh default -> engine default inheritance rule.

### retainPublishedLevelAsset

- **类型**: `function`
- **签名**: `(renderer: Renderer, identity: RenderPublicationIdentity, asset: ClosedLevelAssetPublication) => Result<ClosedLevelAssetHold, RenderPublicationError>`

### sameClosedLevelRows

- **类型**: `function`
- **签名**: `(left: RenderPublicationRows, right: RenderPublicationRows) => boolean`
- **说明**: A repeated receipt still represents the exact immutable received chunk.

### scaledProbeWeight

- **类型**: `function`
- **签名**: `(distance: number, radius: number, radiusMinimum?: number) => { readonly coverage: number; readonly q: number; }`

### SceneComposition

- **类型**: `class`
- **签名**: `class SceneComposition { localLightingGate(), queueSkin(), beginStagedGroup(), beginPublishedStagedGroup(), sourceStageHost(), withSourceEdit(), publishSourceRows(), maintainStagedSources() }`
- **说明**: The renderer's shared scene preparation.

### SdfCardLookup

- **类型**: `interface`
- **签名**: `interface SdfCardLookup { buffer; record; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buffer` | 是 | `Buffer` |
| `record` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `dispose` | 是 | `() => void` |

### SdfMeshInstance

- **类型**: `interface`
- **签名**: `interface SdfMeshInstance { instanceId; geometryId; mask; transform; surfaceCoverage?; fieldUpload?; field }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instanceId` | 是 | `number` |
| `geometryId` | 是 | `number` |
| `mask` | 是 | `number` |
| `transform` | 是 | `ArrayLike<number>` |
| `surfaceCoverage` | 否 | `SdfSurfaceCoverage` |
| `fieldUpload` | 否 | `SdfFieldUpload` |
| `field` | 是 | `\| MeshDistanceField \| { readonly missing: true; readonly bounds: { readonly min: FieldVec3; readonl…` |

### SdfQuery

- **类型**: `interface`
- **签名**: `interface SdfQuery { sources }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sources` | 是 | `readonly { readonly instanceId: number; readonly key: string }[]` |

### SdfQueryOptions

- **类型**: `interface`
- **签名**: `interface SdfQueryOptions { maxSteps?; visibilityExpansion? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxSteps` | 否 | `number` |
| `visibilityExpansion` | 否 | `'clearance' \| 'ray-distance'` |

### SdfQueryStatus

- **类型**: `const`
- **签名**: `{ readonly miss: 0; readonly surfaceBand: 1; readonly insideStart: 2; readonly stepBudget: 3; readonly missingField: 4; readonly visibilityHit: 5; }`

### setViewDrawOrder

- **类型**: `function`
- **签名**: `(world: World, order: ViewDrawOrderSelection | undefined) => void`
- **说明**: The local producer supplies a new immutable view selection for each submission.

### SoftwareSdfQuery

- **类型**: `interface`
- **签名**: `interface SoftwareSdfQuery { detail; global; record; dispose }`
- **说明**: Both stages retain their original result vocabulary; disabled Global work is not a scene miss.

| 成员 | 必填 | 类型 |
|---|---|---|
| `detail` | 是 | `SdfQuery` |
| `global` | 是 | `GlobalSdfQuery` |
| `record` | 是 | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | 是 | `() => void` |

### sourceMaterialProgramDemand

- **类型**: `function`
- **签名**: `(profile: RenderProfile | undefined) => SourceMaterialProgramDemand | undefined`
- **说明**: Unmanaged sources have no profile and retain the available program closure.

### SourceViewPreparation

- **类型**: `interface`
- **签名**: `interface SourceViewPreparation { isCurrent; isObsolete; retire }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isCurrent` | 是 | `() => boolean` |
| `isObsolete` | 是 | `() => boolean` |
| `retire` | 是 | `() => Promise<Result<void, RhiError>>` |

### sphericalFibonacci

- **类型**: `function`
- **签名**: `(count: number) => Float32Array`
- **说明**: Deterministic spherical Fibonacci directions (unit, f32-rounded).

### StagedMeshSource

- **类型**: `interface`
- **签名**: `interface StagedMeshSource { group; hasRasterRows; step; acceptSource; setActive; isCurrent; retireStep; inspect }`
- **说明**: Internal CPU source admission only.

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `RenderResidencyGroup` |
| `hasRasterRows` | 是 | `boolean` |
| `step` | 是 | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `acceptSource` | 是 | `(next: SceneRosterObservation) => Result<void, StagedMeshSourceError>` |
| `setActive` | 是 | `(active: boolean) => Result<void, StagedMeshSourceError>` |
| `isCurrent` | 是 | `() => boolean` |
| `retireStep` | 是 | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `inspect` | 是 | `() => StagedMeshSourceStatus` |

### StagedMeshSourceError

- **类型**: `class`
- **签名**: `class StagedMeshSourceError`

### StagedMeshSourceFailure

- **类型**: `type`
- **签名**: `type StagedMeshSourceFailure = | 'source' | 'session' | 'collision' | 'material' | 'instances' | 'successor' | 'busy' | 'closed' | 'native-bridge-unavailable' | 'view-obsolete'`

### StagedMeshSourceStatus

- **类型**: `interface`
- **签名**: `interface StagedMeshSourceStatus { phase; resources?; pending?; members; admitted; reserved }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `\| 'extracting' \| 'reserving-rows' \| 'preparing-resources' \| 'admitting' \| 'resident-input' \| 'faile…` |
| `resources` | 否 | `MeshSourceResourceStatus` |
| `pending` | 否 | `Promise<void> \| undefined` |
| `members` | 是 | `number` |
| `admitted` | 是 | `number` |
| `reserved` | 是 | `number` |

### streamingMaterialRejection

- **类型**: `function`
- **签名**: `(material: MaterialAsset) => StreamingMaterialRejection | undefined`
- **说明**: Content eligibility only; actual device, graph, bindings and pipelines still need staging.

### StreamingMaterialRejection

- **类型**: `type`
- **签名**: `type StreamingMaterialRejection = | 'blended-material' | 'transmission-material' | 'medium-material' | 'sprite-material'`

### summarizeGpuPassTimingIntervals

- **类型**: `function`
- **签名**: `(passes: readonly GpuPassTimingEntry[], timestampPeriodNanoseconds: number) => Result<GpuPassTimingIntervalSummary, GpuPassTimingError>`
- **说明**: Derive coverage from raw ticks; neither coverage nor a pass is exclusive cost.

### SurfaceCapture

- **类型**: `interface`
- **签名**: `interface SurfaceCapture { adoptMaterial; adoptAsset; prepareTiles; materialWork; primitiveIndex; receivers; recordReceiverFacts; commitReceiverCapture, … (+28) }`

### SurfaceCardSource

- **类型**: `interface`
- **签名**: `interface SurfaceCardSource { instance; layout; sections }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instance` | 是 | `Omit<RaySurfaceInstance, 'materialId'>` |
| `layout` | 是 | `MeshCardLayout` |
| `sections` | 是 | `readonly { readonly indexOffset: number; readonly indexCount: number; readonly material: RayPathMat…` |

### SurfaceViewProjection

- **类型**: `type`
- **签名**: `type SurfaceViewProjection = | SurfaceCardProjection | { readonly camera: RayPathCamera; readonly near: number; readonly far: number; }`
- **说明**: Cards remain orthographic; the primary view can use the exact PT camera.

### TemporalFrameCoordinator

- **类型**: `class`
- **签名**: `class TemporalFrameCoordinator { begin(), commit(), abort(), run(), inspect(), prepareTemporalView(), reset() }`
- **说明**: Renderer-owned temporal transaction.

### traceReferenceRay

- **类型**: `function`
- **签名**: `(scene: RayReferenceScene, ray: ReferenceRay) => ReferenceHit | null`
- **说明**: Independent f64 plane/Gram-matrix oracle: deliberately does not traverse the GPU BVH.

### validateCameraPerspectiveFov

- **类型**: `function`
- **签名**: `(value: number) => number`
- **说明**: Reject invalid Float32 lens angles before they invert or degenerate projection.

### validateGraphTargetCaptureReadback

- **类型**: `function`
- **签名**: `(input: { readonly format: "rgba8unorm" | "rgba16float"; readonly bytes: Uint8Array; readonly expectedByteLength: number; readonly sentinel?: Uint8Array; readonly allowZero?: boolean; }) => GraphTarg…`
- **说明**: Validate a mapped color capture in its storage format before decoding.

### validateIrradianceLattice

- **类型**: `function`
- **签名**: `(lattice: IrradianceVolumeLattice) => Result<number, IrradianceVolumeError>`

### validateIrradianceVolume

- **类型**: `function`
- **签名**: `(value: unknown) => Result<IrradianceVolume, IrradianceVolumeError>`

### ViewDrawOrderSource

- **类型**: `interface`
- **签名**: `interface ViewDrawOrderSource { group; priority; x; y; z; tie; authoredWorld }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `number` |
| `priority` | 是 | `number` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `z` | 是 | `number` |
| `tie` | 是 | `number` |
| `authoredWorld` | 是 | `ArrayLike<number> \| undefined` |

### WATER_INFO_FEATURE_IDENTITY

- **类型**: `const`
- **签名**: `"water-info-producer"`

### WATER_UNDERWATER_FEATURE_IDENTITY

- **类型**: `const`
- **签名**: `"water-underwater-post-process"`

### WaterInfoPublicationInput

- **类型**: `interface`
- **签名**: `interface WaterInfoPublicationInput { kind; version; sourceSession; sourceFrameGeneration; views }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'forgeax-water-info-input'` |
| `version` | 是 | `6` |
| `sourceSession` | 是 | `string` |
| `sourceFrameGeneration` | 是 | `number` |
| `views` | 是 | `readonly WaterInfoPublicationInputView[]` |
