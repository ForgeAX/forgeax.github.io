# @forgeax/engine/render/internal

> ForgeAX Engine 0.7.2 · Tier: `game` · 134 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal';
```

## Exports

### ACTIVE_CAMERA_KEY

- **Kind**: `resource`
- **Signature**: `Resource<ActiveCamera>`

### ActiveCamera

- **Kind**: `interface`
- **Signature**: `interface ActiveCamera { entity; viewEntity? }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `number` |
| `viewEntity` | no | `number` |

### admitRenderTargetDescriptor

- **Kind**: `function`
- **Signature**: `(d: RenderTargetDescriptor, limits: RenderTargetAdmissionLimits) => RenderResult<RenderTargetDescriptor, RenderError>`

### assertTextureMipSkip

- **Kind**: `function`
- **Signature**: `(value: number) => void`

### bindMeshVertexStreams

- **Kind**: `function`
- **Signature**: `(commands: Pick<GPURenderCommandsMixin, "setVertexBuffer">, buffer: GPUBuffer, streams: readonly MeshVertexStreamRange[] | undefined) => number`

### buildRectAreaWorldFrame

- **Kind**: `function`
- **Signature**: `(input: Readonly<Record<"center" | "axisX" | "axisY", ArrayLike<number>>> & Readonly<Record<"width" | "height", number>>) => RectAreaWorldFrame`

### cameraNearPlaneCornerDistanceM

- **Kind**: `function`
- **Signature**: `(camera: CameraSnapshot) => number`

### CameraSnapshot

- **Kind**: `type`
- **Signature**: `type CameraSnapshot = K.CameraSnapshotCore & { readonly world: Float32Array; readonly position: Vec3; readonly clipping?: ClippingOptions; readonly planarReflection?: Omit<PlanarReflectionData, 'targ…`

### cancelledDynamicGeometryPreparation

- **Kind**: `const`
- **Signature**: `() => Result<never, DynamicGeometryError>`

### captureFeatureSourceAssetVersion

- **Kind**: `function`
- **Signature**: `(context: RenderFeatureExtractContext, handle: number, captured?: Readonly<{ revision: number; value: Asset; }>) => Result<Readonly<{ handle: number; revision: number; value: Asset; contentRevision?:…`

### captureMaterialSource

- **Kind**: `function`
- **Signature**: `(scope: RenderResourceScope, root: number) => MaterialSourceSnapshot | undefined`

### createLightResourceUnavailable

- **Kind**: `function`
- **Signature**: `(input: Readonly<Record<"entity" | "generation", number>> & Readonly<Record<"sourceKey" | "expected" | "actual" | "hint", string>> & { readonly feature: LightResourceUnavailableDetail["feature"]; rea…`

### createRenderTargetMaterialSource

- **Kind**: `function`
- **Signature**: `(target: RenderTarget, descriptor: RenderTargetDescriptor, options: RenderTargetTextureSourceOptions & { readonly generation: number; readonly source: RenderTargetTextureSource; }) => RenderResult<Re…`

### createRenderTargetOwner

- **Kind**: `function`
- **Signature**: `(options: RenderTargetOwnerOptions) => RenderTargetOwner`

### createViewportHitCapture

- **Kind**: `function`
- **Signature**: `<TCamera extends object = Record<string, unknown>>(camera: TCamera, warmup?: boolean) => { camera: TCamera; draws: ViewportHitDraw[]; warmup: boolean; recipes: HitPipeline[]; readonly failure: PickFa…`

### DEFAULT_DYNAMIC_GEOMETRY_MESH_BUDGET_BYTES

- **Kind**: `const`
- **Signature**: `number`

### definedProps

- **Kind**: `function`
- **Signature**: `<T extends object>(source: T) => DefinedProps<T>`

### DirectionalShadowInspection

- **Kind**: `type`
- **Signature**: `type DirectionalShadowInspection = Readonly< Record<'cascadeCount' | 'mapSize' | 'shadowMapBytes' | 'writerPasses', number> > & Readonly<Record<'blockerTaps' | 'filterTapUpperBound' | 'seamTapUpperBo…`

### DirectionalShadowInspectionError

- **Kind**: `type`
- **Signature**: `type DirectionalShadowInspectionError = Readonly< Record<'code' | 'expected' | 'hint', string> > & { readonly detail?: unknown }`

### DirectionalShadowProfile

- **Kind**: `type`
- **Signature**: `type DirectionalShadowProfile = 'off' | DirectionalShadowFilterLabel`

### drawParameterComponent

- **Kind**: `function`
- **Signature**: `(world: World) => typeof MeshDrawParameters | undefined`

### DynamicGeometryCandidateState

- **Kind**: `type`
- **Signature**: `type DynamicGeometryCandidateState = | 'prepared' | 'accepted' | 'published' | 'cancelled' | 'retired'`

### DynamicGeometryContentInput

- **Kind**: `type`
- **Signature**: `type DynamicGeometryContentInput = Omit< DynamicGeometryPrepareInput<object>, 'meshHandle' | 'world' > & { readonly world: object; readonly mesh: MeshAsset; readonly meshHandle?: AssetHandle<'mesh'>;…`

### DynamicGeometryErrorCode

- **Kind**: `type`
- **Signature**: `type DynamicGeometryErrorCode = | 'dynamic-geometry-disposed' | 'dynamic-geometry-world-not-attached' | 'dynamic-geometry-invalid' | 'dynamic-geometry-gpu-failed' | 'dynamic-geometry-gpu-not-ready' |…`

### DynamicGeometryErrorDetail

- **Kind**: `type`
- **Signature**: `type DynamicGeometryErrorDetail = { readonly [K in 'revision' | 'generation' | 'requested' | 'used' | 'limit']?: number; } & { readonly reason?: 'batch-count' | 'retained-count' | 'mesh-bytes'; reado…`

### dynamicGeometryFailure

- **Kind**: `const`
- **Signature**: `(code: DynamicGeometryErrorCode, expected: string, hint: string, detail?: Omit<DynamicGeometryErrorDetail, "code">) => Result<never, DynamicGeometryError>`

### DynamicGeometryInspection

- **Kind**: `type`
- **Signature**: `type DynamicGeometryInspection = Readonly< Record< | 'generation' | 'prepared' | 'accepted' | 'published' | 'retired' | 'historyInvalidations' | 'invalidated' | 'meshBytes' | 'maxMeshBytes', number >…`

### DynamicGeometryLifecycleOptions

- **Kind**: `type`
- **Signature**: `type DynamicGeometryLifecycleOptions = { readonly maxRetainedCandidates?: number }`

### DynamicGeometryRecordStageLane

- **Kind**: `type`
- **Signature**: `type DynamicGeometryRecordStageLane = 'cpu' | 'gpu' | 'mixed'`

### ExtractedCloudLayer

- **Kind**: `type`
- **Signature**: `type ExtractedCloudLayer = ExtractedCookedCloudLayer`

### extractStandardCloudLayer

- **Kind**: `function`
- **Signature**: `(world: World, cache?: CloudLayerExtractionCache) => Result<ExtractedCloudLayer | undefined, CloudLayerError>`

### fullscreenRenderFeatureDeclaration

- **Kind**: `function`
- **Signature**: `(feature: object) => FullscreenRenderFeatureDeclaration | undefined`

### FullscreenRenderFeatureDeclaration

- **Kind**: `type`
- **Signature**: `type FullscreenRenderFeatureDeclaration = Readonly<Record<'identity' | 'source', string>> & { readonly params?: { readonly byteSize: number; readonly defaultValue: Uint8Array; }; readonly stage?: Ful…`

### getTransparentSortConfig

- **Kind**: `function`
- **Signature**: `(world: World) => TransparentSortConfig`

### GPU_TEXTURE_USAGE_COPY_SRC

- **Kind**: `const`
- **Signature**: `1`

### GPU_TEXTURE_USAGE_STORAGE_BINDING

- **Kind**: `const`
- **Signature**: `8`

### GPU_TEXTURE_USAGE_TEXTURE_BINDING

- **Kind**: `const`
- **Signature**: `4`

### GpuPassTimingIntervalSummary

- **Kind**: `type`
- **Signature**: `type GpuPassTimingIntervalSummary = Readonly< Record< | 'measuredPassCount' | 'unmeasuredPassCount' | 'sumNanoseconds' | 'unionNanoseconds' | 'envelopeNanoseconds' | 'overlapNanoseconds', number > >`

### GraphTargetCaptureReadbackValidation

- **Kind**: `type`
- **Signature**: `type GraphTargetCaptureReadbackValidation = | { readonly ok: true } | { readonly ok: false; readonly code: | 'capture-readback-length' | 'capture-readback-untouched-sentinel' | 'capture-readback-empt…`

### isCanonicalStandardPbrMaterialShader

- **Kind**: `const`
- **Signature**: `(shaderId: string | undefined) => boolean`

### isMaterialSourceSnapshot

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialSourceSnapshot`

### isObsoleteSourceViewFailure

- **Kind**: `function`
- **Signature**: `(view: SourceViewPreparation, cause: unknown) => boolean`

### isOwnedRenderFeatureProgramData

- **Kind**: `function`
- **Signature**: `(value: unknown) => boolean`

### isReflectedTransform

- **Kind**: `function`
- **Signature**: `(world: Float32Array, offset?: number) => boolean`

### isRenderTextureSourceToken

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is T.RenderTextureSourceToken`

### LightValidationError

- **Kind**: `type`
- **Signature**: `type LightValidationError = SpawnLightInvalidBoundsError | ShadowInvalidConfigError`

### materialAlphaMask

- **Kind**: `function`
- **Signature**: `(paramSnapshot: Readonly<Record<string, unknown>> | undefined) => boolean`

### materialDepthStencil

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat, state?: MaterialRenderState) => GPUDepthStencilState`

### MaterialDrawObservation

- **Kind**: `type`
- **Signature**: `type MaterialDrawObservation = Readonly< Record<'entityKey' | 'submeshIndex' | 'materialHandle', number> > & { readonly pipeline: K.RecordedPipelineReference; readonly program: Readonly<Record<'pass'…`

### materialProgramInputs

- **Kind**: `function`
- **Signature**: `(artifact: { readonly program: { readonly entryPoints?: readonly ShaderEntryPointReads[] | undefined; readonly forwardFog?: "height-vertex/1" | undefined; }; readonly receipt?: MaterialProgramAbi | u…`

### materialProgramSelectionsForMaterial

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, address?: "direct" | "scene-index", vertexColorAvailable?: boolean) => readonly MaterialProgramSelecti…`

### materialRasterSource

- **Kind**: `function`
- **Signature**: `(pipeline: GPURenderPipeline) => MaterialRasterSourceRecord | undefined`

### materialSourceMatchesCurrent

- **Kind**: `function`
- **Signature**: `(scope: RenderResourceScope, source: MaterialSourceSnapshot) => boolean`

### materialSourceReferences

- **Kind**: `function`
- **Signature**: `(source: MaterialSourceSnapshot) => MaterialSourceReferences`

### MaterialSourceReferences

- **Kind**: `type`
- **Signature**: `type MaterialSourceReferences = Readonly<{ root: number; revision: number; assets: readonly Readonly<{ handle: number; revision: number; source?: Readonly<{ guid: string; sourceKey?: string }>; }>[];…`

### MaterialSourceSnapshot

- **Kind**: `type`
- **Signature**: `type MaterialSourceSnapshot = Readonly<Record<'root' | 'revision', number>> & { readonly assets: readonly Readonly<{ handle: number; revision: number; value?: Asset; source?: Readonly<{ guid: string;…`

### materialUsesDirectDfgLut

- **Kind**: `function`
- **Signature**: `(schema: readonly { readonly name: string; readonly type: string; }[] | undefined) => boolean`

### materialUsesPlanarReflection

- **Kind**: `function`
- **Signature**: `(schema: readonly { readonly name: string; readonly type: string; }[] | undefined) => boolean`

### MESH_DRAW_PARAMETER_FLOATS

- **Kind**: `const`
- **Signature**: `4`

### meshAttributeChannels

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => VertexAttributeMap`
- **Summary**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshMaterialBindingDiagnostic

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialBindingDiagnostic { code; slotIndex; handle?; detail? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'mesh-renderer-material-override-invalid' \| 'mesh-renderer-material-override-overflow'` |
| `slotIndex` | yes | `number` |
| `handle` | no | `number` |
| `detail` | no | `Readonly<AssetErrorDetail>` |

### MeshMaterialBindingSource

- **Kind**: `type`
- **Signature**: `type MeshMaterialBindingSource = 'renderer-override' | 'mesh-default' | 'engine-default'`

### MeshResidencyErrorCode

- **Kind**: `type`
- **Signature**: `type MeshResidencyErrorCode = | 'mesh-residency-world-not-attached' | 'mesh-residency-invalid-handle' | 'mesh-residency-budget-exceeded' | 'mesh-residency-gpu-failed' | 'mesh-residency-gpu-not-ready'`

### ownRenderFeatureProgramData

- **Kind**: `function`
- **Signature**: `<T>(value: T) => T`

### PARTICLE_MESH_DEFAULTS

- **Kind**: `const`
- **Signature**: `{ readonly position: readonly [0, 0, 0]; readonly normal: readonly [0, 0, 1]; readonly uv: readonly [0, 0]; readonly tangent: readonly [1, 0, 0, 1]; readonly uv1: readonly [0, 0]; readonly color: rea…`

### PARTICLE_MESH_GEOMETRY

- **Kind**: `const`
- **Signature**: `Readonly<{ schemaVersion: 1; attributes: readonly (Readonly<{ key: "position"; shaderLocation: 0; offset: 0; format: "float32x3"; byteLength: 12; }> | Readonly<{ key: "normal"; shaderLocation: 1; off…`

### PARTICLE_MESH_VERTEX_BUFFER

- **Kind**: `const`
- **Signature**: `{ arrayStride: number; stepMode: "vertex"; attributes: ({ shaderLocation: number; offset: number; format: "float32x3"; } | { shaderLocation: number; offset: number; format: "float32x2"; } | { shaderL…`

### PreparedGraphicsResourceLease

- **Kind**: `interface`
- **Signature**: `interface PreparedGraphicsResourceLease { release }`

| Member | Required | Type |
|---|---|---|
| `release` | yes | `(evict?: boolean) => Result<void, RenderError>` |

### PublishedCanvasFrame

- **Kind**: `type`
- **Signature**: `type PublishedCanvasFrame = Readonly<Record<'flipY' | 'disposed', boolean>> & { readonly id: string; readonly version: number; readonly snapshot?: 'replace' | 'reuse'; readonly frame?: VideoFrame; }`

### PublishedLevelPreparation

- **Kind**: `interface`
- **Signature**: `interface PublishedLevelPreparation { step; isCurrent; select; retireStep }`

| Member | Required | Type |
|---|---|---|
| `step` | yes | `() => boolean \| Promise<void>` |
| `isCurrent` | yes | `() => boolean` |
| `select` | yes | `(active: boolean) => () => void` |
| `retireStep` | yes | `() => boolean \| Promise<void>` |

### PublishedSurfaceDynamicInput

- **Kind**: `interface`
- **Signature**: `interface PublishedSurfaceDynamicInput { page; ranges?; projectionRevision; frameTime }`

| Member | Required | Type |
|---|---|---|
| `page` | yes | `DynamicInputPageSnapshot` |
| `ranges` | no | `readonly DynamicInputRangeSnapshot[]` |
| `projectionRevision` | yes | `number` |
| `frameTime` | yes | `number` |

### readDrawParameters

- **Kind**: `function`
- **Signature**: `(world: World, component: typeof MeshDrawParameters, entity: EntityHandle, into?: number[]) => readonly number[] | undefined`

### ReceivedCanvasFrame

- **Kind**: `interface`
- **Signature**: `interface ReceivedCanvasFrame { frame?; version; flipY; key; signal }`

| Member | Required | Type |
|---|---|---|
| `frame` | no | `VideoFrame \| undefined` |
| `version` | yes | `number` |
| `flipY` | yes | `boolean` |
| `key` | yes | `object` |
| `signal` | yes | `AbortSignal` |

### rectAreaFacesPoint

- **Kind**: `const`
- **Signature**: `(f: RectAreaWorldFrame, p: ArrayLike<number>) => boolean`

### RENDER_FEATURE_VERTEX_LAYOUTS

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly clipPositionColor: "clip-position-color"; readonly positionSizeColorInstance: "position-size-color-instance"; readonly billboardMaterialInstance: "billboard-material-instance"; re…`

### RenderFeatureCapabilityMissingError

- **Kind**: `class`
- **Signature**: `class RenderFeatureCapabilityMissingError`

### RenderFeatureDrawCommand

- **Kind**: `type`
- **Signature**: `type RenderFeatureDrawCommand = Readonly<Record<'vertexCount' | 'instanceCount', number>> & { readonly [K in 'firstVertex' | 'firstInstance']?: number; }`

### RenderFeatureDrawDeclaration

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureDrawDeclaration { enabled?; program; bindings; vertexData; vertexLayout?; indexData?; draw }`

| Member | Required | Type |
|---|---|---|
| `enabled` | no | `boolean \| undefined` |
| `program` | yes | `string` |
| `bindings` | yes | `readonly string[]` |
| `vertexData` | yes | `readonly { readonly slot: number; readonly resource: string }[]` |
| `vertexLayout` | no | `'none'` |
| `indexData` | no | `{ readonly resource: string; readonly format: 'uint16' \| 'uint32'; }` |
| `draw` | yes | `RenderFeatureDraw` |

### RenderFeatureGpuBindingsRef

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureGpuBindingsRef { [RenderFeatureGpuBindingsBrand]; generation }`

| Member | Required | Type |
|---|---|---|
| `[RenderFeatureGpuBindingsBrand]` | yes | `void` |
| `generation` | yes | `number` |

### RenderFeatureGpuBufferDescriptor

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureGpuBufferDescriptor { allocationKey?; size; usage; data?; initialization?; uploads? }`

| Member | Required | Type |
|---|---|---|
| `allocationKey` | no | `string` |
| `size` | yes | `number` |
| `usage` | yes | `readonly RenderFeatureGpuBufferUsage[]` |
| `data` | no | `ArrayBufferView` |
| `initialization` | no | `RenderFeatureGpuBufferInitialization` |
| `uploads` | no | `readonly { readonly offset: number; readonly data: ArrayBufferView }[]` |

### RenderFeatureGpuBufferRef

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureGpuBufferRef { [RenderFeatureGpuBufferBrand]; name; generation }`

| Member | Required | Type |
|---|---|---|
| `[RenderFeatureGpuBufferBrand]` | yes | `void` |
| `name` | yes | `string` |
| `generation` | yes | `number` |

### RenderFeatureGpuBufferUsage

- **Kind**: `type`
- **Signature**: `type RenderFeatureGpuBufferUsage = keyof typeof BUFFER_USAGE`

### RenderFeatureGpuDispatch

- **Kind**: `type`
- **Signature**: `type RenderFeatureGpuDispatch = RenderFeatureGpuDispatchBase & ( | { readonly workgroups: readonly [number, number?, number?]; readonly indirect?: never; } | { readonly workgroups?: never; readonly i…`

### RenderFeatureGpuProgramDescriptor

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureGpuProgramDescriptor { wgsl; entryPoints; bindings?; entryPointReads? }`

| Member | Required | Type |
|---|---|---|
| `wgsl` | yes | `string \| ShaderSource` |
| `entryPoints` | yes | `readonly string[]` |
| `bindings` | no | `readonly BindGroupLayoutDescriptor[]` |
| `entryPointReads` | no | `readonly ShaderEntryPointReads[]` |

### RenderFeatureIndexDataDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeatureIndexDataDescriptor = { readonly format: 'uint16' | 'uint32'; } & GeometryDataSource<Uint16Array | Uint32Array, BufferRef>`

### RenderFeatureIndexedDrawCommand

- **Kind**: `type`
- **Signature**: `type RenderFeatureIndexedDrawCommand = Readonly< Record<'indexCount' | 'instanceCount', number> > & { readonly [K in 'firstIndex' | 'baseVertex' | 'firstInstance']?: number }`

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

### RenderFeatureNativeResourceAdmission

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureNativeResourceAdmission { program; retain; admit; upload }`

| Member | Required | Type |
|---|---|---|
| `program` | yes | `(scope: RenderFeatureWorkScope, name: string, descriptor: RenderFeatureGpuProgra…) => void` |
| `retain` | yes | `(scope: RenderFeatureWorkScope, domain: RenderFeatureNativeResourceDomain) => boolean` |
| `admit` | yes | `(scope: RenderFeatureWorkScope, resources: readonly RenderFeatureResourceDeclara…) => RenderFeatureNativeResourceDomain` |
| `upload` | yes | `(scope: RenderFeatureWorkScope, name: string, offset: number, data: ArrayBufferV…) => void` |

### RenderFeatureNativeResourceDomain

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureNativeResourceDomain { [RenderFeatureNativeResourceDomainBrand] }`

| Member | Required | Type |
|---|---|---|
| `[RenderFeatureNativeResourceDomainBrand]` | yes | `void` |

### RenderFeaturePipelineDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeaturePipelineDescriptor = Readonly< Record<'shader' | 'vertexLayout', string> > & { readonly preparePipelines?: boolean; readonly particleInputLanes?: number; readonly colorFormats: read…`

### RenderFeaturePreparationFailedError

- **Kind**: `class`
- **Signature**: `class RenderFeaturePreparationFailedError`

### RenderFeatureRegistrationConflictError

- **Kind**: `class`
- **Signature**: `class RenderFeatureRegistrationConflictError`

### RenderFeatureSourceFailure

- **Kind**: `type`
- **Signature**: `type RenderFeatureSourceFailure = Pick< RenderError, 'name' | 'message' | 'code' | 'expected' | 'hint' > & { readonly detail?: unknown; readonly cause?: unknown; readonly stack?: string }`

### RenderFeatureStageFailedError

- **Kind**: `class`
- **Signature**: `class RenderFeatureStageFailedError`

### RenderFeatureVertexDataDescriptor

- **Kind**: `type`
- **Signature**: `type RenderFeatureVertexDataDescriptor = { readonly layout: string; } & GeometryDataSource<ArrayBufferView | readonly number[], BufferRef>`

### RenderFeatureWaterMaterialInput

- **Kind**: `interface`
- **Signature**: `interface RenderFeatureWaterMaterialInput { bodyKey; viewIdentity; bodyGeneration; zoneGeneration; programInputs; surfaceSource? }`

| Member | Required | Type |
|---|---|---|
| `bodyKey` | yes | `string` |
| `viewIdentity` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `zoneGeneration` | yes | `number` |
| `programInputs` | yes | `{ readonly gbuffer?: MaterialProgramAbi['gbuffer'] \| undefined; readonly forwardFog?: 'height-verte…` |
| `surfaceSource` | no | `\| { readonly model: 'gerstner-fixed/1'; readonly waveSetDigest: string; } \| undefined` |

### renderGraphCompileCount

- **Kind**: `function`
- **Signature**: `() => number`

### renderMaterialContext

- **Kind**: `function`
- **Signature**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`

### renderOrderedViewBindCount

- **Kind**: `function`
- **Signature**: `() => number`

### RenderPublicationFailure

- **Kind**: `type`
- **Signature**: `type RenderPublicationFailure = | 'identity' | 'base' | 'revision' | 'shape' | 'unsupported' | 'in-flight' | 'disposed'`

### RenderResourceScope

- **Kind**: `interface`
- **Signature**: `interface RenderResourceScope { world?; revision?; drawParameters?; assetRevision; resolveMaterialTemplate?; time; transparentSort; lookupAsset, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `world` | no | `World` |
| `revision` | no | `number` |
| `drawParameters` | no | `\| ((entity: number, into?: number[]) => readonly number[] \| undefined) \| undefined` |
| `assetRevision` | yes | `(handle: number) => number \| undefined` |
| `resolveMaterialTemplate` | no | `(handle: number, revision: number) => { readonly asset: MaterialAsset; readonly projection: Mater…` |
| `time` | yes | `TimeResource` |
| `transparentSort` | yes | `TransparentSortConfig` |
| `lookupAsset` | yes | `(guid: string) => T \| undefined` |
| `canvasFrame` | no | `(id: string) => ReceivedCanvasFrame \| undefined` |
| `videoFrame` | yes | `(entity: number, clip: number) => HTMLVideoElement \| VideoFrame \| undefined` |
| `handleForGuid` | yes | `(guid: string) => number \| undefined` |
| `sourceForAsset` | yes | `(handle: number) => { readonly guid: string; readonly sourceKey?: string } \| un…` |

### RenderTargetAdmissionLimits

- **Kind**: `type`
- **Signature**: `type RenderTargetAdmissionLimits = Readonly< Record< | 'maxTextureDimension2D' | 'maxTextureDimension3D' | 'maxTextureArrayLayers' | 'maxBytesPerTarget', number > > & { readonly depthFormats: readonl…`

### RenderTargetCapabilityMissingError

- **Kind**: `class`
- **Signature**: `class RenderTargetCapabilityMissingError`

### RenderTargetDescriptorInvalidError

- **Kind**: `class`
- **Signature**: `class RenderTargetDescriptorInvalidError`

### RenderTargetMaterialSourceBinding

- **Kind**: `interface`
- **Signature**: `interface RenderTargetMaterialSourceBinding { source; target; aspect; generation; shape; format; view; textureView? }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `RenderTargetTextureSource` |
| `target` | yes | `RenderTarget` |
| `aspect` | yes | `RenderTargetTextureSourceOptions['aspect']` |
| `generation` | yes | `number` |
| `shape` | yes | `RenderTargetDescriptor['shape']` |
| `format` | yes | `RenderTargetDescriptor['format']` |
| `view` | yes | `RenderTargetMaterialSourceView` |
| `textureView` | no | `GPUTextureView` |

### RenderTargetStateInvalidError

- **Kind**: `class`
- **Signature**: `class RenderTargetStateInvalidError`

### renderTextureSourceKey

- **Kind**: `function`
- **Signature**: `(source: T.RenderTextureSourceToken) => string`

### requireWaterBodyBakedSources

- **Kind**: `function`
- **Signature**: `(water: Pick<WaterRenderSource, "hasBakedQueryGrid">, sources: readonly Readonly<{ guid: string; generation: number; }>[], inputs: readonly WaterMaterialProgramInputs[]) => void`

### resolveMeshMaterialBindings

- **Kind**: `function`
- **Signature**: `(mesh: Pick<MeshAsset, "materialSlots">, rendererOverrides: ArrayLike<number>, deps: { readonly isValidOverride: (handle: number) => boolean; readonly resolveMeshDefault: (reference: AssetGuid | Asse…`

### resolveRenderTargetMaterialSource

- **Kind**: `function`
- **Signature**: `(source: RenderTargetTextureSource) => RenderTargetMaterialSourceBinding | undefined`

### retireRenderTargetMaterialSources

- **Kind**: `function`
- **Signature**: `(owner: string) => void`

### sameCandidateCredential

- **Kind**: `const`
- **Signature**: `(a: DynamicGeometryCandidate, b: DynamicGeometryCandidate) => boolean`

### sameValue

- **Kind**: `function`
- **Signature**: `(left: unknown, right: unknown, ignore?: ReadonlySet<string>, proven?: Map<object, object>) => boolean`

### sourceMaterialProgramDemand

- **Kind**: `function`
- **Signature**: `(profile: RenderProfile | undefined, options?: { readonly deferSourceTemplates?: boolean; }) => SourceMaterialProgramDemand | undefined`

### SourceMaterialProgramDemand

- **Kind**: `interface`
- **Signature**: `interface SourceMaterialProgramDemand { deferred; ray; sceneIndex; deferSourceTemplates? }`

| Member | Required | Type |
|---|---|---|
| `deferred` | yes | `boolean` |
| `ray` | yes | `boolean` |
| `sceneIndex` | yes | `boolean` |
| `deferSourceTemplates` | no | `boolean` |

### SourceViewPreparation

- **Kind**: `interface`
- **Signature**: `interface SourceViewPreparation { isCurrent; isObsolete; retire }`

| Member | Required | Type |
|---|---|---|
| `isCurrent` | yes | `() => boolean` |
| `isObsolete` | yes | `() => boolean` |
| `retire` | yes | `() => Promise<Result<void, RhiError>>` |

### StandardSceneDataContributorProgramFact

- **Kind**: `type`
- **Signature**: `type StandardSceneDataContributorProgramFact = Readonly<Record<string, unknown>>`

### streamingMaterialRejection

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset) => StreamingMaterialRejection | undefined`

### StreamingMaterialRejection

- **Kind**: `type`
- **Signature**: `type StreamingMaterialRejection = | StreamingMaterialRejectionU0 | StreamingMaterialRejectionU1`

### summarizeGpuPassTimingIntervals

- **Kind**: `function`
- **Signature**: `(passes: readonly GpuPassTimingEntry[], timestampPeriodNanoseconds: number) => Result<GpuPassTimingIntervalSummary, GpuPassTimingError>`

### TransparentSortConfig

- **Kind**: `type`
- **Signature**: `type TransparentSortConfig = Readonly<Record<'mode' | 'yzAlpha', number>>`

### validateChannelMask

- **Kind**: `function`
- **Signature**: `(value: number, field?: string) => ResourceInvalidValueError | null`

### ValidatedVolumetricFog

- **Kind**: `type`
- **Signature**: `type ValidatedVolumetricFog = VolumetricFogAuthoring`

### validateGraphTargetCaptureReadback

- **Kind**: `function`
- **Signature**: `(input: { readonly format: "rgba8unorm" | "rgba16float"; readonly bytes: Uint8Array; readonly expectedByteLength: number; readonly sentinel?: Uint8Array; readonly allowZero?: boolean; }) => GraphTarg…`

### ViewportHitCapture

- **Kind**: `type`
- **Signature**: `type ViewportHitCapture = ReturnType<typeof createViewportHitCapture>`

### ViewportHitDraw

- **Kind**: `type`
- **Signature**: `type ViewportHitDraw = Readonly< Record<'first' | 'count' | 'baseVertex' | 'instanceCount' | 'firstInstance', number> > & { readonly indices: { readonly buffer: GPUBuffer; readonly format: 'uint16' |…`

### ViewportHitPixel

- **Kind**: `type`
- **Signature**: `type ViewportHitPixel = Readonly<Record<'x' | 'y' | 'width' | 'height', number>>`

### VolumeProjectorTuple

- **Kind**: `type`
- **Signature**: `type VolumeProjectorTuple = Readonly< Record<'guid' | 'view' | 'sampler' | 'projection', string> > & Readonly<Record<'generation' | 'revision', number>>`

### VolumetricFogLightKind

- **Kind**: `type`
- **Signature**: `type VolumetricFogLightKind = 'directional' | 'point' | 'spot'`

### waterMaterialEntryPointReferences

- **Kind**: `function`
- **Signature**: `(points: readonly ShaderEntryPointReads[]) => readonly Readonly<{ name: string; stage: "compute" | "vertex" | "fragment"; bindings: readonly Readonly<{ fields?: readonly string[] | undefined; group: …`

### waterProgramEntryPoints

- **Kind**: `function`
- **Signature**: `(inputs: WaterMaterialProgramInputs | undefined) => readonly ShaderEntryPointReads[] | undefined`

### WaterPublicationDependencies

- **Kind**: `class`
- **Signature**: `class WaterPublicationDependencies { handles() }`

### worldRenderResources

- **Kind**: `function`
- **Signature**: `(world: World) => RenderResourceScope`
