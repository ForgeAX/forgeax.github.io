# @forgeax/engine/render/internal

> ForgeAX Engine 0.7.0 · Tier: `game` · 208 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal';
```

## Exports

### admitProbeContributors

- **Kind**: `function`
- **Signature**: `(candidates: readonly ProbeBlendContributor[], radiusMinimum?: number) => ProbeAdmissionResult`
- **Summary**: Admission is the only owner allowed to order and bound probe candidates.

### adoptWorkerPublicationMaterials

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **Summary**: A Worker message already owns its cloned values.

### assertCameraProjectionOffset

- **Kind**: `function`
- **Signature**: `(value: ArrayLike<number>) => void`

### assertTextureMipSkip

- **Kind**: `function`
- **Signature**: `(value: number) => void`
- **Summary**: Validate `RendererOptions.textureMipSkip`; zero keeps every authored level.

### bakeIrradianceVolume

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: CompileShader, input: IrradianceBakeInput) => Promise<Result<IrradianceBakeResult, BakeFailure>>`
- **Summary**: Bake the probe lattice with the exact reference path integrator: every probe traces the same spherical Fibonacci directions through `samples` converged paths of `maxBounces` vertices, and the CPU inte

### blendLightProbes

- **Kind**: `function`
- **Signature**: `(input: ProbeBlendInput) => ProbeBlendResult`
- **Summary**: Evaluate the CPU analytic oracle.

### buildRayReferenceScene

- **Kind**: `function`
- **Signature**: `(instances: readonly RayMeshInstance[]) => Result<RayReferenceScene, RayReferenceError>`
- **Summary**: Builds a deterministic binned-SAH BVH in depth-first order.

### buildRaySurfaceScene

- **Kind**: `function`
- **Signature**: `(instances: readonly RaySurfaceInstance[]) => Result<RaySurfaceScene, RayReferenceError>`
- **Summary**: Geometry facts remain derived from the same indexed source as traversal.

### buildRectAreaWorldFrame

- **Kind**: `function`
- **Signature**: `(input: { readonly center: ArrayLike<number>; readonly axisX: ArrayLike<number>; readonly axisY: ArrayLike<number>; readonly width: number; readonly height: number; }) => RectAreaWorldFrame`
- **Summary**: Build the single normalized Rect frame shared by direct and cluster paths.

### captureLevelMaterialPrograms

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, rows: readonly RenderableSnapshot[], acknowledged: (key: string) => boolean) => RenderPublication["programs"]`
- **Summary**: Collect the immutable producer closure for candidate rows before sending them.

### captureMeshPipelinePreparation

- **Kind**: `function`
- **Signature**: `(input: { readonly world: World; readonly entity: number; readonly meshHandle: AssetHandle<"mesh">; readonly mesh: MeshAsset; readonly assets: AssetRegistry; readonly capabilities: RhiCaps; readonly …`
- **Summary**: Extract one real candidate through the ordinary material owner, without rebinding ECS.

### CARD_LOOKUP_STRIDE

- **Kind**: `const`
- **Signature**: `112`

### CARD_PLANES

- **Kind**: `const`
- **Signature**: `readonly ["albedoRoughness", "normals", "emissionMetallic", "f0Validity"]`

### CardLookupStatus

- **Kind**: `const`
- **Signature**: `{ readonly notSurface: 0; readonly mapped: 1; readonly unmapped: 2; readonly stale: 3; }`

### ClosedLevelAssetHold

- **Kind**: `interface`
- **Signature**: `interface ClosedLevelAssetHold { value; isCurrent; release }`

| Member | Required | Type |
|---|---|---|
| `value` | yes | `Asset` |
| `isCurrent` | yes | `() => boolean` |
| `release` | yes | `() => void` |

### ClosedLevelAssetPayload

- **Kind**: `type`
- **Signature**: `type ClosedLevelAssetPayload = PublishedAssetVersion & { readonly guid?: string }`

### ClosedLevelAssetPublication

- **Kind**: `type`
- **Signature**: `type ClosedLevelAssetPublication = | ClosedLevelAssetPayload | Pick<PublishedAssetVersion, 'handle' | 'revision'>`

### collectPublicationDependencies

- **Kind**: `function`
- **Signature**: `(row: DependencyRow, handles: Set<number>, exactVersionAvailable?: (handle: number, revision: number) => boolean) => void`
- **Summary**: Append to the receiver's or stream's own set across all contributing rows.

### createDiffuseGi

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, request: { readonly kernel: string; readonly kernelLut?: string; …`
- **Summary**: Opt-in bounded GI experiment, no runtime compiler or implicit World/Renderer installation.

### createDynamicGeometrySourceHost

- **Kind**: `function`
- **Signature**: `(options: Omit<DynamicGeometryHostOptions, "currentGeneration"> & { readonly currentGeneration: () => number | undefined; readonly residency: DynamicGeometryResidencyPort; }) => AsyncDynamicGeometryH…`
- **Summary**: Use the same candidate/World owner with an asynchronous physical residency port.

### createExtendedLightingState

- **Kind**: `function`
- **Signature**: `(generation: number) => ExtendedLightingState`

### createGlobalSdfCardLookup

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, composition: GlobalSdfComposition, query: GlobalSdfQuery, cache: …`
- **Summary**: Frozen association diagnostic.

### createGlobalSdfCardLookupRecorder

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, module: ShaderModule) => Promise<ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: GlobalSdfCardLookupInputs, rayCount: number, stage: (typeof CARD_STAGE…`
- **Summary**: The same two Card kernels for reference and caller-owned resources.

### createGlobalSdfComposition

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, source: readonly SdfMeshInstance[], grid: GlobalSdfGrid) => Promi…`
- **Summary**: Frozen, single-region mesh-to-world composition.

### createGlobalSdfCompositionRecorder

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, module: ShaderModule) => ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: GlobalSdfCompositionInputs, voxelCount: number, dispatchCount?: number): Resul…`
- **Summary**: Borrowed compute-pass composition.

### createGlobalSdfQuery

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, composition: GlobalSdfComposition, rays: readonly ReferenceRay[],…`
- **Summary**: Caller records composition before query, retains its buffers, then retires both after submission.

### createGlobalSdfQueryRecorder

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, module: ShaderModule) => Promise<ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: GlobalSdfQueryInputs, rayCount: number): Result<void, RhiError>; }>>`
- **Summary**: One query kernel for CPU-authored and GPU-produced rays.

### createIrradianceVolumeCooker

- **Kind**: `function`
- **Signature**: `() => NativeCooker<IrradianceVolumeCookPayload, IrradianceVolumeCookInput>`
- **Summary**: Explicit build-time producer of an `irradiance-volume` asset.

### createLightResourceUnavailable

- **Kind**: `function`
- **Signature**: `(input: { readonly entity: number; readonly feature: LightResourceUnavailableDetail["feature"]; readonly generation: number; readonly sourceKey: string; readonly reason: LightResourceFailureReason; r…`

### createProbeRayRecorder

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, module: ShaderModule) => Promise<ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: ProbeRayInputs, probeCount: number, resolution: number): Result<void, …`
- **Summary**: Borrowed-pass recorder.

### createRasterProbePlacement

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, module: ShaderModule) => ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: RasterProbePlacementInputs, probeCount: number): Result<void, RhiError>; }>`
- **Summary**: Records one 64-lane workgroup per probe.

### createRasterRayGenerator

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, module: ShaderModule, entryPoint?: "generateRasterRays" | "generateReflectionRays") => ResultErr<RhiError> | ResultOk<{ record(pass: RhiComputePassEncoder, input: RasterRayInputs,…`
- **Summary**: Unit-Lambert receiver rays produce D = E/pi independently of receiver albedo; `generateReflectionRays` produces the Lite reflection lobe from the same receivers.

### createRayDisplay

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, request: { kernel: string; buffer: Buffer; resolution: number; mo…`
- **Summary**: One shared output transform for raw GI or independent PT buffers.

### createRayPathTracer

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: CompileShader, request: RayTransportInputs & { readonly materials: readonly RayPathMaterial[]; readonly resolveTexture?: ResolveSurfaceTexture; }) => Promise<Result<RayPa…`
- **Summary**: Frozen source/reference transport; materials cross the linear snapshot boundary once.

### createRayReferenceQuery

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: CompileShader, kernel: string, scene: RayReferenceScene, rays: readonly ReferenceRay[]) => Promise<Result<RayReferenceQuery, RayReferenceError | RhiError>>`
- **Summary**: One immutable scene/ray batch, one device owner.

### createSdfCardLookup

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, query: SdfQuery, cache: SurfaceCapture, expected: readonly Surfac…`
- **Summary**: The expected sources are a frozen frame/batch input; stale captures stay explicit data.

### createSdfQuery

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, source: readonly SdfMeshInstance[], rays: readonly ReferenceRay[]…`
- **Summary**: One bounded snapshot.

### createSoftwareSdfQuery

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, composition: GlobalSdfComposition, source: readonly SdfMeshInstan…`
- **Summary**: Frozen complete-roster detail traversal followed by GPU-gated Global continuation.

### createSubmittedRayPathTracer

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: CompileShader, request: RayTransportInputs & { readonly generationFence: RendererGenerationFence; readonly materials: readonly { readonly id: number; readonly snapshot: M…`
- **Summary**: Accepted Renderer materials use the same transport without reconstructing author assets.

### createSurfaceCapture

- **Kind**: `function`
- **Signature**: `(device: RhiDevice, compile: (device: RhiDevice, desc: { code: string; label?: string; }) => Promise<Result<ShaderModule, RhiError>>, sources: readonly SurfaceCardSource[], request?: SurfaceCaptureRe…`
- **Summary**: Frozen real-mesh raster capture.

### createWaterInfoCaptureDeferralProbe

- **Kind**: `function`
- **Signature**: `() => Readonly<{ feature: WaterInfoFeature; deferNextCapture(next: WaterInfoCaptureDeferralRequest): void; inspect(): Readonly<{ request: Readonly<{ viewIdentity: string; deviceGeneration: number; }>…`
- **Summary**: Internal native-test control; ordinary feature construction has no fault state.

### createWaterInfoSourceFeature

- **Kind**: `function`
- **Signature**: `() => RenderFeature<WaterInfoPublicationInput>`
- **Summary**: Source-side WaterInfo feature.

### createWaterUnderwaterFeature

- **Kind**: `function`
- **Signature**: `() => RenderFeature<UnderwaterFeatureFrame>`
- **Summary**: The selected ordinary cooked material owns transport; the feature owns only scene inputs.

### decodeClosedLevelRows

- **Kind**: `function`
- **Signature**: `(chunk: RenderPublicationRows) => Result<readonly RenderableSnapshot[], RenderPublicationError>`
- **Summary**: Decode static rows whose payload ownership moved to this realm.

### decodeIrradianceVolume

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<IrradianceVolume, IrradianceVolumeError>`

### decodeRenderPublication

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage, accepted: RenderPublicationMetadata | undefined) => Result<RenderPublication, RenderPublicationError>`
- **Summary**: The single decoder: the in-realm publication over the received record, completing omitted metadata from the receiver's last accepted publication.

### deriveExtendedLightingCapability

- **Kind**: `function`
- **Signature**: `(device: Pick<RhiDevice, "caps" | "limits">) => ExtendedLightingCapabilityResult`
- **Summary**: Derive admission from the RHI facts; no backend-kind policy is involved.

### deriveLtcResourcePlan

- **Kind**: `function`
- **Signature**: `(input: LtcResourcePlanInput) => LtcResourcePlan`

### DeviceScope

- **Kind**: `class`
- **Signature**: `class DeviceScope { create(), createChild(), ref(), allocate(), accepts(), isAlive(), resourceDelta(), beginRetire() }`

### DiffuseGi

- **Kind**: `interface`
- **Signature**: `interface DiffuseGi { buffers; view; cards; diagnostics; record; dispose }`

| Member | Required | Type |
|---|---|---|
| `buffers` | yes | `Readonly<{ surface: Buffer; probes: Buffer; field: Buffer; reference: Buffer }>` |
| `view` | yes | `SurfaceCapture` |
| `cards` | yes | `SurfaceCapture` |
| `diagnostics` | yes | `Readonly<{ bytes: number; rayDistance: number; surfaceBias: number; probeCount: number; iterations:…` |
| `record` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `dispose` | yes | `() => void` |

### DiffuseGiSettings

- **Kind**: `interface`
- **Signature**: `interface DiffuseGiSettings { view; resolution; cardResolution; probeOrigin; probeSpacing; probeCounts; samples; iterations, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `view` | yes | `SurfaceViewProjection` |
| `resolution` | yes | `number` |
| `cardResolution` | yes | `number` |
| `probeOrigin` | yes | `readonly [number, number, number]` |
| `probeSpacing` | yes | `number` |
| `probeCounts` | yes | `readonly [number, number, number]` |
| `samples` | yes | `number` |
| `iterations` | yes | `number` |
| `environment` | yes | `readonly [number, number, number]` |

### DynamicGeometryResidencyPort

- **Kind**: `interface`
- **Signature**: `interface DynamicGeometryResidencyPort { maxConcurrentPreparations; currentnessToken?; prepare }`

| Member | Required | Type |
|---|---|---|
| `maxConcurrentPreparations` | yes | `number` |
| `currentnessToken` | no | `() => object \| undefined` |
| `prepare` | yes | `(input: { readonly world: World; readonly entity?: number; readonly meshHandle: …) => Promise<Result<DynamicGeometryResidency & { isCurrent(): bo…` |

### encodeClosedLevelRows

- **Kind**: `function`
- **Signature**: `(input: Pick<PreparedMeshSource, "renderables" | "dispatch" | "isCurrent">, rowsPerChunk: number) => Generator<{ upserts: Uint32Array<ArrayBuffer>; transformEntities: Uint32Array<ArrayBuffer>; transf…`
- **Summary**: Pack the inactive extraction in bounded row batches.

### encodeIrradianceVolume

- **Kind**: `function`
- **Signature**: `(volume: IrradianceVolumeContent) => Result<Uint8Array, IrradianceVolumeError>`

### encodeRenderPublication

- **Kind**: `function`
- **Signature**: `(packet: RenderPublication, accepted?: RenderPublicationMetadata) => RenderPublicationMessage`
- **Summary**: The single encoder.

### estimateSsrSpatialMemory

- **Kind**: `function`
- **Signature**: `(extent: DepthPyramidExtent, options?: { readonly execution?: "compute" | "fragment"; readonly forward?: boolean; readonly water?: boolean; readonly depthPyramidBytes?: number | undefined; readonly r…`
- **Summary**: Derive descriptor bytes for one admitted full-resolution SSR frame.

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **Kind**: `const`
- **Signature**: `27`
- **Summary**: Minimum per-stage sampled-texture limit for the shared PBR + extended- lighting pipeline-layout topology.

### ExtendedLightingCapabilityResult

- **Kind**: `interface`
- **Signature**: `interface ExtendedLightingCapabilityResult { admitted; topology; reason }`

| Member | Required | Type |
|---|---|---|
| `admitted` | yes | `boolean` |
| `topology` | yes | `typeof EXTENDED_LIGHTING_TOPOLOGY` |
| `reason` | yes | `string \| undefined` |

### ExtendedLightingResourceCandidate

- **Kind**: `interface`
- **Signature**: `interface ExtendedLightingResourceCandidate { topology; generation; scope; iesSliceCount; cookieSliceCount; cookieMatrices; sampler; iesTexture, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `topology` | yes | `typeof EXTENDED_LIGHTING_TOPOLOGY` |
| `generation` | yes | `number` |
| `scope` | yes | `DeviceScope` |
| `iesSliceCount` | yes | `number` |
| `cookieSliceCount` | yes | `number` |
| `cookieMatrices` | yes | `number` |
| `sampler` | yes | `Sampler` |
| `iesTexture` | yes | `Texture \| undefined` |
| `cookieTexture` | yes | `Texture \| undefined` |
| `cookieMatrixBuffer` | yes | `Buffer \| undefined` |
| `descriptorBytes` | yes | `number` |
| `uploadCount` | yes | `number` |

### extendedLightingSampledTextureCapacityAvailable

- **Kind**: `function`
- **Signature**: `(maxSampledTexturesPerShaderStage: number | undefined) => boolean`
- **Summary**: Keep shader-variant selection and resource admission on one capability fact.

### ExtendedLightingState

- **Kind**: `interface`
- **Signature**: `interface ExtendedLightingState { enabled; generation; status; candidate; accepted; lastKnownGood; resourceCount; descriptorBytes, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `generation` | yes | `number` |
| `status` | yes | `ExtendedLightingResourceStatus` |
| `candidate` | yes | `ExtendedLightingResourceCandidate \| undefined` |
| `accepted` | yes | `ExtendedLightingResourceCandidate \| undefined` |
| `lastKnownGood` | yes | `ExtendedLightingResourceCandidate \| undefined` |
| `resourceCount` | yes | `number` |
| `descriptorBytes` | yes | `number` |
| `uploadCount` | yes | `number` |
| `passCount` | yes | `number` |
| `bindGroupCount` | yes | `number` |
| `failure` | yes | `LightResourceUnavailableError \| undefined` |
| `failureKeys` | yes | `readonly string[]` |

### fullscreenRenderFeatureDeclaration

- **Kind**: `function`
- **Signature**: `(feature: RenderFeature<unknown>) => FullscreenRenderFeatureDeclaration | undefined`
- **Summary**: Engine-owned projection; producer callbacks never cross the Worker boundary.

### FullscreenRenderFeatureDeclaration

- **Kind**: `interface`
- **Signature**: `interface FullscreenRenderFeatureDeclaration { identity; source; stage?; reads?; params? }`
- **Summary**: Host-owned fullscreen effect declaration carried by one RenderFeature.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `source` | yes | `string` |
| `stage` | no | `FullscreenRenderFeatureStage` |
| `reads` | no | `readonly RenderFeatureFullscreenRead[]` |
| `params` | no | `{ readonly byteSize: number; readonly defaultValue: Uint8Array; }` |

### GI_PIXEL_STRIDE

- **Kind**: `const`
- **Signature**: `80`

### GI_PROBE_SAMPLE_STRIDE

- **Kind**: `const`
- **Signature**: `32`

### GI_SURFACE_STRIDE

- **Kind**: `const`
- **Signature**: `64`

### GLOBAL_CARD_CANDIDATE_STRIDE

- **Kind**: `const`
- **Signature**: `32`
- **Summary**: meta = retained count, refusal flags, query status, admitted count; then four instance IDs.

### GLOBAL_SDF_CARD_LOOKUP_WGSL

- **Kind**: `const`
- **Signature**: `string`

### GLOBAL_SDF_COMPOSE_WGSL

- **Kind**: `const`
- **Signature**: `string`

### GLOBAL_SDF_HIT_STRIDE

- **Kind**: `const`
- **Signature**: `64`

### GLOBAL_SDF_QUERY_WGSL

- **Kind**: `const`
- **Signature**: `string`

### GLOBAL_SDF_VOXEL_STRIDE

- **Kind**: `const`
- **Signature**: `16`

### GlobalCardCandidateFlags

- **Kind**: `const`
- **Signature**: `{ readonly missingField: 1; readonly overflow: 2; readonly invalidNormal: 4; }`

### GlobalSdfCardLookup

- **Kind**: `interface`
- **Signature**: `interface GlobalSdfCardLookup { buffer; candidateBuffer; record; dispose }`

| Member | Required | Type |
|---|---|---|
| `buffer` | yes | `Buffer` |
| `candidateBuffer` | yes | `Buffer` |
| `record` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | yes | `() => void` |

### GlobalSdfCardLookupInputs

- **Kind**: `type`
- **Signature**: `type GlobalSdfCardLookupInputs = Readonly< Record< Exclude<(typeof CARD_BUFFER_BINDINGS)[number][0], 'fields' | 'bounds'>, { readonly buffer: Buffer; readonly offset?: number; readonly size: number }…`
- **Summary**: Borrowed ranges in the existing Global query/composition and Card ABI.

### GlobalSdfComposition

- **Kind**: `interface`
- **Signature**: `interface GlobalSdfComposition { grid; voxelCount; sources; buffers; record; dispose }`

| Member | Required | Type |
|---|---|---|
| `grid` | yes | `GlobalSdfGrid` |
| `voxelCount` | yes | `number` |
| `sources` | yes | `readonly { readonly instanceId: number; readonly key: string; readonly geometryKey: string; }[]` |
| `buffers` | yes | `Readonly<{ instances: Buffer; fields: Buffer; bounds: Buffer; settings: Buffer; voxels: Buffer; }>` |
| `record` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | yes | `() => void` |

### GlobalSdfCompositionInputs

- **Kind**: `type`
- **Signature**: `type GlobalSdfCompositionInputs = Readonly< Record< keyof GlobalSdfComposition['buffers'], { readonly buffer: Buffer; readonly offset?: number; readonly size: number } > >`
- **Summary**: Exact borrowed ranges in the unchanged reference composition ABI.

### GlobalSdfGrid

- **Kind**: `interface`
- **Signature**: `interface GlobalSdfGrid { origin; dimensions; spacing; maxDistance; coverageDistance }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `FieldVec3` |
| `dimensions` | yes | `FieldVec3` |
| `spacing` | yes | `number` |
| `maxDistance` | yes | `number` |
| `coverageDistance` | yes | `number` |

### GlobalSdfQuery

- **Kind**: `interface`
- **Signature**: `interface GlobalSdfQuery { rayCount; buffers; record; dispose }`

| Member | Required | Type |
|---|---|---|
| `rayCount` | yes | `number` |
| `buffers` | yes | `Readonly<{ voxels: Buffer; grid: Buffer; rays: Buffer; hits: Buffer; settings: Buffer; }>` |
| `record` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | yes | `() => void` |

### GlobalSdfQueryInputs

- **Kind**: `type`
- **Signature**: `type GlobalSdfQueryInputs = Readonly< Record< (typeof GLOBAL_QUERY_BUFFER_SLOTS)[number][0], { readonly buffer: Buffer; readonly offset?: number; readonly size: number } > >`
- **Summary**: Exact borrowed ranges; the caller owns allocation, initialization and retirement.

### GlobalSdfQueryOptions

- **Kind**: `interface`
- **Signature**: `interface GlobalSdfQueryOptions { maxSteps?; minStepFactor? }`

| Member | Required | Type |
|---|---|---|
| `maxSteps` | no | `number` |
| `minStepFactor` | no | `number` |

### GlobalSdfQueryStatus

- **Kind**: `const`
- **Signature**: `{ readonly miss: 0; readonly hit: 1; readonly negativeStart: 2; readonly stepBudget: 3; readonly missingField: 4; readonly outsideRegion: 5; }`
- **Summary**: A frozen world region supplies approximate visibility, never a triangle or Card identity.

### GlobalSdfVoxelStatus

- **Kind**: `const`
- **Signature**: `{ readonly unwritten: 0; readonly complete: 1; readonly missingField: 2; }`

### GpuPassTimingIntervalSummary

- **Kind**: `interface`
- **Signature**: `interface GpuPassTimingIntervalSummary { measuredPassCount; unmeasuredPassCount; sumNanoseconds; unionNanoseconds; envelopeNanoseconds; overlapNanoseconds }`

| Member | Required | Type |
|---|---|---|
| `measuredPassCount` | yes | `number` |
| `unmeasuredPassCount` | yes | `number` |
| `sumNanoseconds` | yes | `number` |
| `unionNanoseconds` | yes | `number` |
| `envelopeNanoseconds` | yes | `number` |
| `overlapNanoseconds` | yes | `number` |

### GraphTargetCaptureReadbackValidation

- **Kind**: `type`
- **Signature**: `type GraphTargetCaptureReadbackValidation = | { readonly ok: true } | { readonly ok: false; readonly code: | 'capture-readback-length' | 'capture-readback-untouched-sentinel' | 'capture-readback-empt…`

### installPublishedLevelPrograms

- **Kind**: `function`
- **Signature**: `(renderer: Renderer, programs: RenderPublication["programs"]) => void`

### integrateIrradianceProbes

- **Kind**: `function`
- **Signature**: `(lattice: IrradianceVolumeLattice, rays: IrradianceProbeRays) => Result<IrradianceVolumeContent, IrradianceVolumeError>`
- **Summary**: Integrate traced probe rays into the field's probe records.

### IRRADIANCE_FIELD_COVERAGE_BYTES

- **Kind**: `const`
- **Signature**: `96`
- **Summary**: Coverage record of one diagnostic ray, 96 bytes: state (Global SDF status, candidate flags, candidates seen, Card lookup status), detail (Card index, instance id, march steps, Cards owned by the candi

### IRRADIANCE_FIELD_COVERAGE_WGSL

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Diagnostic world-trace over caller rays: the exact Global SDF march, Card candidate search and lookup the probe and reflection kernels consume, with every intermediate outcome kept instead of folded i

### IRRADIANCE_VOLUME_ARTIFACT

- **Kind**: `const`
- **Signature**: `"volume"`
- **Summary**: Artifact name holding the encoded volume inside the asset.

### IRRADIANCE_VOLUME_FORMAT

- **Kind**: `const`
- **Signature**: `1`
- **Summary**: Binary layout version; a change makes every cooked volume rebake.

### IRRADIANCE_VOLUME_KIND

- **Kind**: `const`
- **Signature**: `"irradiance-volume"`
- **Summary**: Pack asset kind of a baked irradiance volume.

### IRRADIANCE_VOLUME_MEDIA_TYPE

- **Kind**: `const`
- **Signature**: `"application/x-forgeax-irradiance-volume"`

### irradianceBakeFingerprint

- **Kind**: `function`
- **Signature**: `(input: IrradianceBakeInput) => string`
- **Summary**: Canonical build key of a bake: geometry bytes, material identities and values, lights, lattice, settings, kernel source and the volume format.

### IrradianceBakeInput

- **Kind**: `interface`
- **Signature**: `interface IrradianceBakeInput { kernel; kernelLut?; scene; materials; lights; resolveTexture?; lattice; settings }`
- **Summary**: Everything the bake reads; its canonical digest is the volume's input fingerprint.

| Member | Required | Type |
|---|---|---|
| `kernel` | yes | `string` |
| `kernelLut` | no | `string` |
| `scene` | yes | `RaySurfaceScene` |
| `materials` | yes | `readonly RayPathMaterial[]` |
| `lights` | yes | `readonly LightSnapshot[]` |
| `resolveTexture` | no | `ResolveSurfaceTexture` |
| `lattice` | yes | `IrradianceVolumeLattice` |
| `settings` | yes | `IrradianceBakeSettings` |

### IrradianceBakeResult

- **Kind**: `interface`
- **Signature**: `interface IrradianceBakeResult { volume; bytes; digest; fingerprint; rays; batches }`

| Member | Required | Type |
|---|---|---|
| `volume` | yes | `IrradianceVolumeContent` |
| `bytes` | yes | `Uint8Array` |
| `digest` | yes | `string` |
| `fingerprint` | yes | `string` |
| `rays` | yes | `number` |
| `batches` | yes | `number` |

### IrradianceBakeSettings

- **Kind**: `interface`
- **Signature**: `interface IrradianceBakeSettings { raysPerProbe; samples; maxBounces?; seed; environment; maxDistance }`

| Member | Required | Type |
|---|---|---|
| `raysPerProbe` | yes | `number` |
| `samples` | yes | `number` |
| `maxBounces` | no | `number` |
| `seed` | yes | `number` |
| `environment` | yes | `readonly [number, number, number]` |
| `maxDistance` | yes | `number` |

### irradianceProbePosition

- **Kind**: `function`
- **Signature**: `(lattice: IrradianceVolumeLattice, index: number) => readonly [number, number, number]`
- **Summary**: World position of probe `index` (x fastest), matching the sample shader.

### IrradianceProbeRays

- **Kind**: `interface`
- **Signature**: `interface IrradianceProbeRays { directions; radiance; distance; status }`
- **Summary**: Ray records of one bake, probe-major: `raysPerProbe` rays per probe.

| Member | Required | Type |
|---|---|---|
| `directions` | yes | `Float32Array` |
| `radiance` | yes | `Float32Array` |
| `distance` | yes | `Float32Array` |
| `status` | yes | `Uint8Array` |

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

### IrradianceVolumeContent

- **Kind**: `type`
- **Signature**: `type IrradianceVolumeContent = Omit<IrradianceVolume, 'digest'>`

### irradianceVolumeContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<IrradianceVolume, "irradiance-volume">`

### IrradianceVolumeCookInput

- **Kind**: `interface`
- **Signature**: `interface IrradianceVolumeCookInput { guid; device; compile }`
- **Summary**: Cook input: the bake request plus the existing volume GUID it publishes under.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `device` | yes | `RhiDevice` |
| `compile` | yes | `CompileShader` |

### IrradianceVolumeCookPayload

- **Kind**: `interface`
- **Signature**: `interface IrradianceVolumeCookPayload { artifact; digest; dimensions }`

| Member | Required | Type |
|---|---|---|
| `artifact` | yes | `typeof IRRADIANCE_VOLUME_ARTIFACT` |
| `digest` | yes | `string` |
| `dimensions` | yes | `readonly [number, number, number]` |

### irradianceVolumeDigest

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => string`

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

### IrradianceVolumeLattice

- **Kind**: `interface`
- **Signature**: `interface IrradianceVolumeLattice { origin; spacing; dimensions }`
- **Summary**: One fixed probe lattice: cell `c` sits at `origin + c * spacing`.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `readonly [number, number, number]` |
| `spacing` | yes | `number` |
| `dimensions` | yes | `readonly [number, number, number]` |

### irradianceVolumeProbeBlocks

- **Kind**: `function`
- **Signature**: `(volume: IrradianceVolumeContent) => Float32Array`
- **Summary**: GPU probe blocks in the field's 144-texel stride; only the D level is baked.

### isObsoleteSourceViewFailure

- **Kind**: `function`
- **Signature**: `(view: SourceViewPreparation, cause: unknown) => boolean`
- **Summary**: Only an obsolete View can retry its native admission after an ordinary frame changes demand.

### isOwnedRenderFeatureProgramData

- **Kind**: `function`
- **Signature**: `(value: unknown) => boolean`

### isPackedRowsMesh

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => mesh is PackedRowsMesh`

### levelSourceHost

- **Kind**: `function`
- **Signature**: `(renderer: Renderer, world: World) => LevelSourceHost | undefined`

### LevelSourceHost

- **Kind**: `interface`
- **Signature**: `interface LevelSourceHost { beginStagedGroup; current; prepareViews }`
- **Summary**: Internal routing to the actual Renderer assembly; no residency or readiness is stored here.

| Member | Required | Type |
|---|---|---|
| `beginStagedGroup` | yes | `(observation: SceneRosterObservation, content: AssetContentLease) => Result<StagedMeshSource, StagedMeshSourceError>` |
| `current` | yes | `() => boolean` |
| `prepareViews` | yes | `(group: RenderResidencyGroup, current: () => boolean) => SourceViewPreparation` |

### LocalMeshSource

- **Kind**: `class`
- **Signature**: `class LocalMeshSource { assertCurrent(), isCurrent(), extract(), advance(), stopped(), dispose() }`
- **Summary**: Source-realm ECS capture.

### LtcResourcePlan

- **Kind**: `interface`
- **Signature**: `interface LtcResourcePlan { topology; generation; rectAdmission; tableCount; uploadCount }`

| Member | Required | Type |
|---|---|---|
| `topology` | yes | `typeof EXTENDED_LIGHTING_TOPOLOGY` |
| `generation` | yes | `number` |
| `rectAdmission` | yes | `'admitted' \| 'omitted'` |
| `tableCount` | yes | `number` |
| `uploadCount` | yes | `number` |

### meshAttributeChannels

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => VertexAttributeMap`
- **Summary**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshPipelinePreparation

- **Kind**: `interface`
- **Signature**: `interface MeshPipelinePreparation { materials; entity; transform; template; programs }`
- **Summary**: Same producer snapshot/program vocabulary as a scene publication, without scene admission.

| Member | Required | Type |
|---|---|---|
| `materials` | yes | `RenderPublication['materials']` |
| `entity` | yes | `number` |
| `transform` | yes | `RenderableSnapshot['transform']` |
| `template` | yes | `RenderPublicationTemplate` |
| `programs` | yes | `RenderPublication['programs']` |

### meshSourceComponents

- **Kind**: `function`
- **Signature**: `(world: World) => (Component<"Transform", { readonly pos: "array<f32, 3>"; readonly quat: "array<f32, 4>"; readonly scale: "array<f32, 3>"; }> | Component<"MeshFilter", { readonly assetHandle: "asset…`

### MeshSourcePreparation

- **Kind**: `interface`
- **Signature**: `interface MeshSourcePreparation { members; authorDisabled; isCurrent; roster? }`

| Member | Required | Type |
|---|---|---|
| `members` | yes | `readonly EntityHandle[]` |
| `authorDisabled` | yes | `ReadonlySet<EntityHandle>` |
| `isCurrent` | yes | `() => boolean` |
| `roster` | no | `SceneRosterObservation` |

### MeshSourcePreparationError

- **Kind**: `class`
- **Signature**: `class MeshSourcePreparationError`

### MeshSourcePreparationReason

- **Kind**: `type`
- **Signature**: `type MeshSourcePreparationReason = | 'stale-input' | 'duplicate-member' | 'missing-member' | 'enabled-member' | 'missing-transform' | 'source-rejected' | 'roster-mismatch' | 'unsupported-component' |…`

### meshTransfers

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => ArrayBuffer[]`
- **Summary**: Only detached snapshot storage is transferred; retained version data stays with assets.

### ownReceivedPublicationMaterials

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => RenderPublicationMessage`
- **Summary**: Detach admitted material values and program facts at native receive; templates carry IDs.

### ownRenderFeatureProgramData

- **Kind**: `function`
- **Signature**: `<T>(value: T) => T`
- **Summary**: Detach cooked program data once; mutable declarations still use exact checks.

### packedRowsEligible

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => boolean`
- **Summary**: Pure mesh-derived eligibility: a static raster-only triangle mesh whose Render consumers need only its packed rows, indices, bounds and key set.

### PackedRowsMesh

- **Kind**: `type`
- **Signature**: `type PackedRowsMesh = MeshAsset & { readonly attributeStorage: 'interleaved' }`
- **Summary**: The renderer consumes the same single-row representation as managed assets.

### packReferenceRays

- **Kind**: `function`
- **Signature**: `(rays: readonly ReferenceRay[]) => Result<Uint8Array, RayReferenceError>`

### PreparedMeshSource

- **Kind**: `interface`
- **Signature**: `interface PreparedMeshSource { world; renderables; dispatch; hiddenEntities; materialSnapshots; isCurrent }`

| Member | Required | Type |
|---|---|---|
| `world` | yes | `World` |
| `renderables` | yes | `readonly RenderableSnapshot[]` |
| `dispatch` | yes | `readonly DispatchEntry[]` |
| `hiddenEntities` | yes | `ReadonlySet<EntityHandle>` |
| `materialSnapshots` | yes | `MaterialSnapshotContexts` |
| `isCurrent` | yes | `() => boolean` |

### prepareExtractContext

- **Kind**: `function`
- **Signature**: `(world: World, options?: ExtractContextOptions) => PreparedExtractContext`

### prepareMeshSourceSteps

- **Kind**: `function`
- **Signature**: `(world: World, context: PreparedExtractContext, input: MeshSourcePreparation) => Generator<void, Result<PreparedMeshSource, Error>>`
- **Summary**: Read the eligible Scene roster without making it query-visible.

### preparePublishedLevel

- **Kind**: `function`
- **Signature**: `(renderer: Renderer, input: PublishedLevelMeshInput) => PublishedLevelPreparation`

### prepareRenderPublicationTransfer

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage, budget: number) => { message: RenderPublicationMessage; transfers: ArrayBuffer[]; bytes: number; }`
- **Summary**: A registry artifact may be one view into a whole shader library.

### prepareSourceMeshPrograms

- **Kind**: `function`
- **Signature**: `(world: World, options: Pick<NonNullable<Parameters<typeof prepareExtractContext>[1]>, "assets" | "materialContext" | "materialProgramDemand">) => void`
- **Summary**: Select initial mesh programs without publishing a frame or routing scene errors.

### PROBE_BLEND_RECORD_CAPACITY

- **Kind**: `const`
- **Signature**: `64`

### PROBE_RAYS_WGSL

- **Kind**: `const`
- **Signature**: `string`

### ProbeRayInputs

- **Kind**: `interface`
- **Signature**: `interface ProbeRayInputs { probes; candidate; settings; rays; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `probes` | yes | `GlobalSdfQueryInputs['rays']` |
| `candidate` | yes | `GlobalSdfQueryInputs['rays']` |
| `settings` | yes | `GlobalSdfQueryInputs['settings']` |
| `rays` | yes | `GlobalSdfQueryInputs['rays']` |
| `diagnostics` | yes | `GlobalSdfQueryInputs['hits']` |

### ProbeRayStatus

- **Kind**: `const`
- **Signature**: `{ readonly emitted: 0; readonly untraced: 1; readonly invalidProbe: 2; readonly invalidRange: 3; }`
- **Summary**: Emission facts only.

### projectExtendedLightingInspection

- **Kind**: `function`
- **Signature**: `(state: ExtendedLightingState) => LightInspection`

### promoteExtendedLightingCandidate

- **Kind**: `function`
- **Signature**: `(state: ExtendedLightingState, candidate: ExtendedLightingResourceCandidate | undefined) => ExtendedLightingState`

### publicationAssetPayloadTransfers

- **Kind**: `function`
- **Signature**: `(value: Asset) => ArrayBuffer[]`
- **Summary**: Caller owns the copied payload.

### publicationDependencies

- **Kind**: `function`
- **Signature**: `(row: DependencyRow, exactVersionAvailable?: (handle: number, revision: number) => boolean) => number[]`
- **Summary**: Detached roots for one row at the admission boundary.

### PublishedAssetVersion

- **Kind**: `type`
- **Signature**: `type PublishedAssetVersion = Extract< NonNullable<RenderPublication['assetVersions']>[number], { readonly value: Asset } >`
- **Summary**: Exact CPU content in a publication namespace, independent of participation.

### PublishedLevelMeshInput

- **Kind**: `interface`
- **Signature**: `interface PublishedLevelMeshInput { members; chunks; content; isCurrent }`

| Member | Required | Type |
|---|---|---|
| `members` | yes | `readonly number[]` |
| `chunks` | yes | `readonly (readonly RenderableSnapshot[])[]` |
| `content` | yes | `MeshSourceContent` |
| `isCurrent` | yes | `() => boolean` |

### PublishedLevelPreparation

- **Kind**: `class`
- **Signature**: `class PublishedLevelPreparation { step(), advanceView(), releaseView(), isCurrent(), select(), retireStep() }`
- **Summary**: Advance the same scene and View owners used by local Levels at an idle render turn.

### RasterProbePlacementInputs

- **Kind**: `interface`
- **Signature**: `interface RasterProbePlacementInputs { probes; accepted; candidate; diagnostics; viewRect }`
- **Summary**: Borrowed native Standard G-buffer inputs from one submitted perspective frame.

| Member | Required | Type |
|---|---|---|
| `probes` | yes | `Buffer` |
| `accepted` | yes | `Buffer` |
| `candidate` | yes | `Buffer` |
| `diagnostics` | yes | `Buffer` |
| `viewRect` | yes | `Buffer` |

### RasterRayInputs

- **Kind**: `interface`
- **Signature**: `interface RasterRayInputs { depth; normal; identity; records; view; sample; rays }`
- **Summary**: Attachments, rows and View must belong to one submitted raster frame.

| Member | Required | Type |
|---|---|---|
| `depth` | yes | `TextureView` |
| `normal` | yes | `TextureView` |
| `identity` | yes | `TextureView` |
| `records` | yes | `{ readonly buffer: Buffer; readonly size: number }` |
| `view` | yes | `Extract<RhiBindingResource, { kind: 'buffer' }>['value']` |
| `sample` | yes | `Buffer` |
| `rays` | yes | `Buffer` |

### RayDisplayMode

- **Kind**: `type`
- **Signature**: `type RayDisplayMode = 'direct' | 'gi' | 'indirect' | 'coverage' | 'path'`

### RayMeshInstance

- **Kind**: `interface`
- **Signature**: `interface RayMeshInstance { instanceId; geometryId; materialId; mask; positions; indices; transform }`
- **Summary**: Experimental opaque reference profile.

| Member | Required | Type |
|---|---|---|
| `instanceId` | yes | `number` |
| `geometryId` | yes | `number` |
| `materialId` | yes | `number` |
| `mask` | yes | `number` |
| `positions` | yes | `ArrayLike<number>` |
| `indices` | yes | `ArrayLike<number>` |
| `transform` | yes | `ArrayLike<number>` |

### RayPathCamera

- **Kind**: `interface`
- **Signature**: `interface RayPathCamera { origin; target; up; verticalFov }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `readonly [number, number, number]` |
| `target` | yes | `readonly [number, number, number]` |
| `up` | yes | `readonly [number, number, number]` |
| `verticalFov` | yes | `number` |

### RayPathInitialRay

- **Kind**: `interface`
- **Signature**: `interface RayPathInitialRay { origin; direction; coneWidth; coneSpread; active }`
- **Summary**: An already located ray, including its carried texture footprint.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `readonly [number, number, number]` |
| `direction` | yes | `readonly [number, number, number]` |
| `coneWidth` | yes | `number` |
| `coneSpread` | yes | `number` |
| `active` | yes | `boolean` |

### RayPathMaterial

- **Kind**: `interface`
- **Signature**: `interface RayPathMaterial { id; program; asset }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `program` | yes | `RaySurfaceProgram` |
| `asset` | yes | `MaterialAsset` |

### RayPathSettings

- **Kind**: `type`
- **Signature**: `type RayPathSettings = { readonly width: number; readonly height: number; readonly maxBounces: number; readonly seed: number; readonly environment: readonly [number, number, number]; readonly maxDist…`

### RayPathTracer

- **Kind**: `interface`
- **Signature**: `interface RayPathTracer { buffers; pixelCount; dispatchCount; recordSample; addSampleToGraph; reset; updateScene; dispose }`

| Member | Required | Type |
|---|---|---|
| `buffers` | yes | `Readonly<Record<RayPathBufferName, Buffer>>` |
| `pixelCount` | yes | `number` |
| `dispatchCount` | yes | `number` |
| `recordSample` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `addSampleToGraph` | yes | `(graph: RenderGraphBuilder<Frame>, input: { readonly label: string; readonly buf…) => Result<GraphBuffer, RenderGraphError \| RayReferenceError>` |
| `reset` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `updateScene` | yes | `(scene: RaySurfaceScene, edit: { readonly triangles: readonly number[]; readonly…) => Result<void, RhiError \| RayReferenceError>` |
| `dispose` | yes | `() => void` |

### RayReferenceError

- **Kind**: `interface`
- **Signature**: `interface RayReferenceError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'ray-reference-invalid' \| 'ray-reference-limit' \| 'ray-reference-stale'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly cause: string }` |

### RayReferenceQuery

- **Kind**: `type`
- **Signature**: `type RayReferenceQuery = PackedRayQuery<'ray-reference'>`

### RayReferenceScene

- **Kind**: `interface`
- **Signature**: `interface RayReferenceScene { nodes }`

| Member | Required | Type |
|---|---|---|
| `nodes` | yes | `Uint8Array` |

### RaySurfaceInstance

- **Kind**: `interface`
- **Signature**: `interface RaySurfaceInstance { uvSets?; colors?; normals?; tangents? }`

| Member | Required | Type |
|---|---|---|
| `uvSets` | no | `readonly ArrayLike<number>[]` |
| `colors` | no | `ArrayLike<number>` |
| `normals` | no | `ArrayLike<number>` |
| `tangents` | no | `ArrayLike<number>` |

### RaySurfaceScene

- **Kind**: `interface`
- **Signature**: `interface RaySurfaceScene { instanceAttributes }`

| Member | Required | Type |
|---|---|---|
| `instanceAttributes` | yes | `ReadonlyMap< number, { readonly uvCount: number; readonly tangentFrame: boolean } >` |

### rebuildCardOwnerIndex

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, cardCount: number) => void`
- **Summary**: Keeps physical atlas tiles unchanged.

### recordExtendedLightingFailure

- **Kind**: `function`
- **Signature**: `(state: ExtendedLightingState, failure: LightResourceUnavailableError) => ExtendedLightingState`

### rectAreaFacesPoint

- **Kind**: `function`
- **Signature**: `(frame: RectAreaWorldFrame, point: ArrayLike<number>) => boolean`
- **Summary**: Return true only on the authored front side of a one-sided Rect.

### ReferenceHit

- **Kind**: `interface`
- **Signature**: `interface ReferenceHit { instanceId; geometryId; primitiveId; materialId; t; barycentrics; frontFace }`

| Member | Required | Type |
|---|---|---|
| `instanceId` | yes | `number` |
| `geometryId` | yes | `number` |
| `primitiveId` | yes | `number` |
| `materialId` | yes | `number` |
| `t` | yes | `number` |
| `barycentrics` | yes | `readonly [number, number]` |
| `frontFace` | yes | `boolean` |

### ReferenceRay

- **Kind**: `interface`
- **Signature**: `interface ReferenceRay { origin; direction; tMin; tMax; mask }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `readonly [number, number, number]` |
| `direction` | yes | `readonly [number, number, number]` |
| `tMin` | yes | `number` |
| `tMax` | yes | `number` |
| `mask` | yes | `number` |

### RenderFeatureNativePlanBuilder

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureNativePlanBuilder { scope; resourceAdmission?; finish }`

| Member | Required | Type |
|---|---|---|
| `scope` | yes | `(scope: RenderFeatureWorkScope) => RenderFeatureNativeScopeWork` |
| `resourceAdmission` | no | `RenderFeatureNativeResourceAdmission \| undefined` |
| `finish` | yes | `(finalWork: readonly RenderFeatureWork[], sourceFeedback?: unknown, options?: { …) => RenderFeaturePlan` |

### RenderFeatureNativePlanToken

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureNativePlanToken { [RenderFeatureNativePlanBrand] }`

| Member | Required | Type |
|---|---|---|
| `[RenderFeatureNativePlanBrand]` | yes | `void` |

### renderGraphCompileCount

- **Kind**: `function`
- **Signature**: `() => number`
- **Summary**: Realm-lifetime count of compiled or directly bound recordings (monotonic).

### renderMaterialContext

- **Kind**: `function`
- **Signature**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`
- **Summary**: The receiving device selects the immutable material program domain.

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

### RenderPublicationReceiver

- **Kind**: `class`
- **Signature**: `class RenderPublicationReceiver { inspectMeshStorage(), keepReleasedPrepared(), dropReleasedPrepared(), releasePreparedMeshBytes(), findPreparedMesh(), preparedMeshBudgetError(), rejectRetired(), sameIdentity() }`

### RenderPublicationRows

- **Kind**: `type`
- **Signature**: `type RenderPublicationRows = Pick< RenderPublication, 'materials' | 'templates' | 'upserts' | 'transformEntities' | 'transforms' >`
- **Summary**: One owned static row chunk.

### renderPublicationTiming

- **Kind**: `function`
- **Signature**: `(message: RenderPublicationMessage) => { readonly sampleTimeSeconds: number; readonly temporalReset: boolean; }`
- **Summary**: Transported sample time and temporal reset, read before the publication is adopted.

### resolveMeshMaterialBindings

- **Kind**: `function`
- **Signature**: `(mesh: Pick<MeshAsset, "materialSlots">, rendererOverrides: ArrayLike<number>, deps: { readonly isValidOverride: (handle: number) => boolean; readonly resolveMeshDefault: (reference: AssetGuid | Asse…`
- **Summary**: Single owner of the instance override -> mesh default -> engine default inheritance rule.

### retainPublishedLevelAsset

- **Kind**: `function`
- **Signature**: `(renderer: Renderer, identity: RenderPublicationIdentity, asset: ClosedLevelAssetPublication) => Result<ClosedLevelAssetHold, RenderPublicationError>`

### sameClosedLevelRows

- **Kind**: `function`
- **Signature**: `(left: RenderPublicationRows, right: RenderPublicationRows) => boolean`
- **Summary**: A repeated receipt still represents the exact immutable received chunk.

### scaledProbeWeight

- **Kind**: `function`
- **Signature**: `(distance: number, radius: number, radiusMinimum?: number) => { readonly coverage: number; readonly q: number; }`

### SceneComposition

- **Kind**: `class`
- **Signature**: `class SceneComposition { localLightingGate(), queueSkin(), beginStagedGroup(), beginPublishedStagedGroup(), sourceStageHost(), withSourceEdit(), publishSourceRows(), maintainStagedSources() }`
- **Summary**: The renderer's shared scene preparation.

### SdfCardLookup

- **Kind**: `interface`
- **Signature**: `interface SdfCardLookup { buffer; record; dispose }`

| Member | Required | Type |
|---|---|---|
| `buffer` | yes | `Buffer` |
| `record` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError>` |
| `dispose` | yes | `() => void` |

### SdfMeshInstance

- **Kind**: `interface`
- **Signature**: `interface SdfMeshInstance { instanceId; geometryId; mask; transform; surfaceCoverage?; fieldUpload?; field }`

| Member | Required | Type |
|---|---|---|
| `instanceId` | yes | `number` |
| `geometryId` | yes | `number` |
| `mask` | yes | `number` |
| `transform` | yes | `ArrayLike<number>` |
| `surfaceCoverage` | no | `SdfSurfaceCoverage` |
| `fieldUpload` | no | `SdfFieldUpload` |
| `field` | yes | `\| MeshDistanceField \| { readonly missing: true; readonly bounds: { readonly min: FieldVec3; readonl…` |

### SdfQuery

- **Kind**: `interface`
- **Signature**: `interface SdfQuery { sources }`

| Member | Required | Type |
|---|---|---|
| `sources` | yes | `readonly { readonly instanceId: number; readonly key: string }[]` |

### SdfQueryOptions

- **Kind**: `interface`
- **Signature**: `interface SdfQueryOptions { maxSteps?; visibilityExpansion? }`

| Member | Required | Type |
|---|---|---|
| `maxSteps` | no | `number` |
| `visibilityExpansion` | no | `'clearance' \| 'ray-distance'` |

### SdfQueryStatus

- **Kind**: `const`
- **Signature**: `{ readonly miss: 0; readonly surfaceBand: 1; readonly insideStart: 2; readonly stepBudget: 3; readonly missingField: 4; readonly visibilityHit: 5; }`

### setViewDrawOrder

- **Kind**: `function`
- **Signature**: `(world: World, order: ViewDrawOrderSelection | undefined) => void`
- **Summary**: The local producer supplies a new immutable view selection for each submission.

### SoftwareSdfQuery

- **Kind**: `interface`
- **Signature**: `interface SoftwareSdfQuery { detail; global; record; dispose }`
- **Summary**: Both stages retain their original result vocabulary; disabled Global work is not a scene miss.

| Member | Required | Type |
|---|---|---|
| `detail` | yes | `SdfQuery` |
| `global` | yes | `GlobalSdfQuery` |
| `record` | yes | `(encoder: RhiCommandEncoder) => Result<void, RayReferenceError \| RhiError>` |
| `dispose` | yes | `() => void` |

### sourceMaterialProgramDemand

- **Kind**: `function`
- **Signature**: `(profile: RenderProfile | undefined) => SourceMaterialProgramDemand | undefined`
- **Summary**: Unmanaged sources have no profile and retain the available program closure.

### SourceViewPreparation

- **Kind**: `interface`
- **Signature**: `interface SourceViewPreparation { isCurrent; isObsolete; retire }`

| Member | Required | Type |
|---|---|---|
| `isCurrent` | yes | `() => boolean` |
| `isObsolete` | yes | `() => boolean` |
| `retire` | yes | `() => Promise<Result<void, RhiError>>` |

### sphericalFibonacci

- **Kind**: `function`
- **Signature**: `(count: number) => Float32Array`
- **Summary**: Deterministic spherical Fibonacci directions (unit, f32-rounded).

### StagedMeshSource

- **Kind**: `interface`
- **Signature**: `interface StagedMeshSource { group; hasRasterRows; step; acceptSource; setActive; isCurrent; retireStep; inspect }`
- **Summary**: Internal CPU source admission only.

| Member | Required | Type |
|---|---|---|
| `group` | yes | `RenderResidencyGroup` |
| `hasRasterRows` | yes | `boolean` |
| `step` | yes | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `acceptSource` | yes | `(next: SceneRosterObservation) => Result<void, StagedMeshSourceError>` |
| `setActive` | yes | `(active: boolean) => Result<void, StagedMeshSourceError>` |
| `isCurrent` | yes | `() => boolean` |
| `retireStep` | yes | `() => Result<StagedMeshSourceStatus, StagedMeshSourceError>` |
| `inspect` | yes | `() => StagedMeshSourceStatus` |

### StagedMeshSourceError

- **Kind**: `class`
- **Signature**: `class StagedMeshSourceError`

### StagedMeshSourceFailure

- **Kind**: `type`
- **Signature**: `type StagedMeshSourceFailure = | 'source' | 'session' | 'collision' | 'material' | 'instances' | 'successor' | 'busy' | 'closed' | 'native-bridge-unavailable' | 'view-obsolete'`

### StagedMeshSourceStatus

- **Kind**: `interface`
- **Signature**: `interface StagedMeshSourceStatus { phase; resources?; pending?; members; admitted; reserved }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `\| 'extracting' \| 'reserving-rows' \| 'preparing-resources' \| 'admitting' \| 'resident-input' \| 'faile…` |
| `resources` | no | `MeshSourceResourceStatus` |
| `pending` | no | `Promise<void> \| undefined` |
| `members` | yes | `number` |
| `admitted` | yes | `number` |
| `reserved` | yes | `number` |

### streamingMaterialRejection

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset) => StreamingMaterialRejection | undefined`
- **Summary**: Content eligibility only; actual device, graph, bindings and pipelines still need staging.

### StreamingMaterialRejection

- **Kind**: `type`
- **Signature**: `type StreamingMaterialRejection = | 'blended-material' | 'transmission-material' | 'medium-material' | 'sprite-material'`

### summarizeGpuPassTimingIntervals

- **Kind**: `function`
- **Signature**: `(passes: readonly GpuPassTimingEntry[], timestampPeriodNanoseconds: number) => Result<GpuPassTimingIntervalSummary, GpuPassTimingError>`
- **Summary**: Derive coverage from raw ticks; neither coverage nor a pass is exclusive cost.

### SurfaceCapture

- **Kind**: `interface`
- **Signature**: `interface SurfaceCapture { adoptMaterial; adoptAsset; prepareTiles; materialWork; primitiveIndex; receivers; recordReceiverFacts; commitReceiverCapture, … (+28) }`

### SurfaceCardSource

- **Kind**: `interface`
- **Signature**: `interface SurfaceCardSource { instance; layout; sections }`

| Member | Required | Type |
|---|---|---|
| `instance` | yes | `Omit<RaySurfaceInstance, 'materialId'>` |
| `layout` | yes | `MeshCardLayout` |
| `sections` | yes | `readonly { readonly indexOffset: number; readonly indexCount: number; readonly material: RayPathMat…` |

### SurfaceViewProjection

- **Kind**: `type`
- **Signature**: `type SurfaceViewProjection = | SurfaceCardProjection | { readonly camera: RayPathCamera; readonly near: number; readonly far: number; }`
- **Summary**: Cards remain orthographic; the primary view can use the exact PT camera.

### TemporalFrameCoordinator

- **Kind**: `class`
- **Signature**: `class TemporalFrameCoordinator { begin(), commit(), abort(), run(), inspect(), prepareTemporalView(), reset() }`
- **Summary**: Renderer-owned temporal transaction.

### traceReferenceRay

- **Kind**: `function`
- **Signature**: `(scene: RayReferenceScene, ray: ReferenceRay) => ReferenceHit | null`
- **Summary**: Independent f64 plane/Gram-matrix oracle: deliberately does not traverse the GPU BVH.

### validateCameraPerspectiveFov

- **Kind**: `function`
- **Signature**: `(value: number) => number`
- **Summary**: Reject invalid Float32 lens angles before they invert or degenerate projection.

### validateGraphTargetCaptureReadback

- **Kind**: `function`
- **Signature**: `(input: { readonly format: "rgba8unorm" | "rgba16float"; readonly bytes: Uint8Array; readonly expectedByteLength: number; readonly sentinel?: Uint8Array; readonly allowZero?: boolean; }) => GraphTarg…`
- **Summary**: Validate a mapped color capture in its storage format before decoding.

### validateIrradianceLattice

- **Kind**: `function`
- **Signature**: `(lattice: IrradianceVolumeLattice) => Result<number, IrradianceVolumeError>`

### validateIrradianceVolume

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<IrradianceVolume, IrradianceVolumeError>`

### ViewDrawOrderSource

- **Kind**: `interface`
- **Signature**: `interface ViewDrawOrderSource { group; priority; x; y; z; tie; authoredWorld }`

| Member | Required | Type |
|---|---|---|
| `group` | yes | `number` |
| `priority` | yes | `number` |
| `x` | yes | `number` |
| `y` | yes | `number` |
| `z` | yes | `number` |
| `tie` | yes | `number` |
| `authoredWorld` | yes | `ArrayLike<number> \| undefined` |

### WATER_INFO_FEATURE_IDENTITY

- **Kind**: `const`
- **Signature**: `"water-info-producer"`

### WATER_UNDERWATER_FEATURE_IDENTITY

- **Kind**: `const`
- **Signature**: `"water-underwater-post-process"`

### WaterInfoPublicationInput

- **Kind**: `interface`
- **Signature**: `interface WaterInfoPublicationInput { kind; version; sourceSession; sourceFrameGeneration; views }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'forgeax-water-info-input'` |
| `version` | yes | `6` |
| `sourceSession` | yes | `string` |
| `sourceFrameGeneration` | yes | `number` |
| `views` | yes | `readonly WaterInfoPublicationInputView[]` |
