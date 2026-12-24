# @forgeax/engine/render/internal

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 134 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal';
```

## 导出符号

### ACTIVE_CAMERA_KEY

- **类型**: `resource`
- **签名**: `Resource<ActiveCamera>`

### ActiveCamera

- **类型**: `interface`
- **签名**: `interface ActiveCamera { entity; viewEntity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `number` |
| `viewEntity` | 否 | `number` |

### admitRenderTargetDescriptor

- **类型**: `function`
- **签名**: `(d: RenderTargetDescriptor, limits: RenderTargetAdmissionLimits) => RenderResult<RenderTargetDescriptor, RenderError>`

### assertTextureMipSkip

- **类型**: `function`
- **签名**: `(value: number) => void`

### bindMeshVertexStreams

- **类型**: `function`
- **签名**: `(commands: Pick<GPURenderCommandsMixin, "setVertexBuffer">, buffer: GPUBuffer, streams: readonly MeshVertexStreamRange[] | undefined) => number`

### buildRectAreaWorldFrame

- **类型**: `function`
- **签名**: `(input: Readonly<Record<"center" | "axisX" | "axisY", ArrayLike<number>>> & Readonly<Record<"width" | "height", number>>) => RectAreaWorldFrame`

### cameraNearPlaneCornerDistanceM

- **类型**: `function`
- **签名**: `(camera: CameraSnapshot) => number`

### CameraSnapshot

- **类型**: `type`
- **签名**: `type CameraSnapshot = K.CameraSnapshotCore & { readonly world: Float32Array; readonly position: Vec3; readonly clipping?: ClippingOptions; readonly planarReflection?: Omit<PlanarReflectionData, 'targ…`

### cancelledDynamicGeometryPreparation

- **类型**: `const`
- **签名**: `() => Result<never, DynamicGeometryError>`

### captureFeatureSourceAssetVersion

- **类型**: `function`
- **签名**: `(context: RenderFeatureExtractContext, handle: number, captured?: Readonly<{ revision: number; value: Asset; }>) => Result<Readonly<{ handle: number; revision: number; value: Asset; contentRevision?:…`

### captureMaterialSource

- **类型**: `function`
- **签名**: `(scope: RenderResourceScope, root: number) => MaterialSourceSnapshot | undefined`

### createLightResourceUnavailable

- **类型**: `function`
- **签名**: `(input: Readonly<Record<"entity" | "generation", number>> & Readonly<Record<"sourceKey" | "expected" | "actual" | "hint", string>> & { readonly feature: LightResourceUnavailableDetail["feature"]; rea…`

### createRenderTargetMaterialSource

- **类型**: `function`
- **签名**: `(target: RenderTarget, descriptor: RenderTargetDescriptor, options: RenderTargetTextureSourceOptions & { readonly generation: number; readonly source: RenderTargetTextureSource; }) => RenderResult<Re…`

### createRenderTargetOwner

- **类型**: `function`
- **签名**: `(options: RenderTargetOwnerOptions) => RenderTargetOwner`

### createViewportHitCapture

- **类型**: `function`
- **签名**: `<TCamera extends object = Record<string, unknown>>(camera: TCamera, warmup?: boolean) => { camera: TCamera; draws: ViewportHitDraw[]; warmup: boolean; recipes: HitPipeline[]; readonly failure: PickFa…`

### DEFAULT_DYNAMIC_GEOMETRY_MESH_BUDGET_BYTES

- **类型**: `const`
- **签名**: `number`

### definedProps

- **类型**: `function`
- **签名**: `<T extends object>(source: T) => DefinedProps<T>`

### DirectionalShadowInspection

- **类型**: `type`
- **签名**: `type DirectionalShadowInspection = Readonly< Record<'cascadeCount' | 'mapSize' | 'shadowMapBytes' | 'writerPasses', number> > & Readonly<Record<'blockerTaps' | 'filterTapUpperBound' | 'seamTapUpperBo…`

### DirectionalShadowInspectionError

- **类型**: `type`
- **签名**: `type DirectionalShadowInspectionError = Readonly< Record<'code' | 'expected' | 'hint', string> > & { readonly detail?: unknown }`

### DirectionalShadowProfile

- **类型**: `type`
- **签名**: `type DirectionalShadowProfile = 'off' | DirectionalShadowFilterLabel`

### drawParameterComponent

- **类型**: `function`
- **签名**: `(world: World) => typeof MeshDrawParameters | undefined`

### DynamicGeometryCandidateState

- **类型**: `type`
- **签名**: `type DynamicGeometryCandidateState = | 'prepared' | 'accepted' | 'published' | 'cancelled' | 'retired'`

### DynamicGeometryContentInput

- **类型**: `type`
- **签名**: `type DynamicGeometryContentInput = Omit< DynamicGeometryPrepareInput<object>, 'meshHandle' | 'world' > & { readonly world: object; readonly mesh: MeshAsset; readonly meshHandle?: AssetHandle<'mesh'>;…`

### DynamicGeometryErrorCode

- **类型**: `type`
- **签名**: `type DynamicGeometryErrorCode = | 'dynamic-geometry-disposed' | 'dynamic-geometry-world-not-attached' | 'dynamic-geometry-invalid' | 'dynamic-geometry-gpu-failed' | 'dynamic-geometry-gpu-not-ready' |…`

### DynamicGeometryErrorDetail

- **类型**: `type`
- **签名**: `type DynamicGeometryErrorDetail = { readonly [K in 'revision' | 'generation' | 'requested' | 'used' | 'limit']?: number; } & { readonly reason?: 'batch-count' | 'retained-count' | 'mesh-bytes'; reado…`

### dynamicGeometryFailure

- **类型**: `const`
- **签名**: `(code: DynamicGeometryErrorCode, expected: string, hint: string, detail?: Omit<DynamicGeometryErrorDetail, "code">) => Result<never, DynamicGeometryError>`

### DynamicGeometryInspection

- **类型**: `type`
- **签名**: `type DynamicGeometryInspection = Readonly< Record< | 'generation' | 'prepared' | 'accepted' | 'published' | 'retired' | 'historyInvalidations' | 'invalidated' | 'meshBytes' | 'maxMeshBytes', number >…`

### DynamicGeometryLifecycleOptions

- **类型**: `type`
- **签名**: `type DynamicGeometryLifecycleOptions = { readonly maxRetainedCandidates?: number }`

### DynamicGeometryRecordStageLane

- **类型**: `type`
- **签名**: `type DynamicGeometryRecordStageLane = 'cpu' | 'gpu' | 'mixed'`

### ExtractedCloudLayer

- **类型**: `type`
- **签名**: `type ExtractedCloudLayer = ExtractedCookedCloudLayer`

### extractStandardCloudLayer

- **类型**: `function`
- **签名**: `(world: World, cache?: CloudLayerExtractionCache) => Result<ExtractedCloudLayer | undefined, CloudLayerError>`

### fullscreenRenderFeatureDeclaration

- **类型**: `function`
- **签名**: `(feature: object) => FullscreenRenderFeatureDeclaration | undefined`

### FullscreenRenderFeatureDeclaration

- **类型**: `type`
- **签名**: `type FullscreenRenderFeatureDeclaration = Readonly<Record<'identity' | 'source', string>> & { readonly params?: { readonly byteSize: number; readonly defaultValue: Uint8Array; }; readonly stage?: Ful…`

### getTransparentSortConfig

- **类型**: `function`
- **签名**: `(world: World) => TransparentSortConfig`

### GPU_TEXTURE_USAGE_COPY_SRC

- **类型**: `const`
- **签名**: `1`

### GPU_TEXTURE_USAGE_STORAGE_BINDING

- **类型**: `const`
- **签名**: `8`

### GPU_TEXTURE_USAGE_TEXTURE_BINDING

- **类型**: `const`
- **签名**: `4`

### GpuPassTimingIntervalSummary

- **类型**: `type`
- **签名**: `type GpuPassTimingIntervalSummary = Readonly< Record< | 'measuredPassCount' | 'unmeasuredPassCount' | 'sumNanoseconds' | 'unionNanoseconds' | 'envelopeNanoseconds' | 'overlapNanoseconds', number > >`

### GraphTargetCaptureReadbackValidation

- **类型**: `type`
- **签名**: `type GraphTargetCaptureReadbackValidation = | { readonly ok: true } | { readonly ok: false; readonly code: | 'capture-readback-length' | 'capture-readback-untouched-sentinel' | 'capture-readback-empt…`

### isCanonicalStandardPbrMaterialShader

- **类型**: `const`
- **签名**: `(shaderId: string | undefined) => boolean`

### isMaterialSourceSnapshot

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialSourceSnapshot`

### isObsoleteSourceViewFailure

- **类型**: `function`
- **签名**: `(view: SourceViewPreparation, cause: unknown) => boolean`

### isOwnedRenderFeatureProgramData

- **类型**: `function`
- **签名**: `(value: unknown) => boolean`

### isReflectedTransform

- **类型**: `function`
- **签名**: `(world: Float32Array, offset?: number) => boolean`

### isRenderTextureSourceToken

- **类型**: `function`
- **签名**: `(value: unknown) => value is T.RenderTextureSourceToken`

### LightValidationError

- **类型**: `type`
- **签名**: `type LightValidationError = SpawnLightInvalidBoundsError | ShadowInvalidConfigError`

### materialAlphaMask

- **类型**: `function`
- **签名**: `(paramSnapshot: Readonly<Record<string, unknown>> | undefined) => boolean`

### materialDepthStencil

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat, state?: MaterialRenderState) => GPUDepthStencilState`

### MaterialDrawObservation

- **类型**: `type`
- **签名**: `type MaterialDrawObservation = Readonly< Record<'entityKey' | 'submeshIndex' | 'materialHandle', number> > & { readonly pipeline: K.RecordedPipelineReference; readonly program: Readonly<Record<'pass'…`

### materialProgramInputs

- **类型**: `function`
- **签名**: `(artifact: { readonly program: { readonly entryPoints?: readonly ShaderEntryPointReads[] | undefined; readonly forwardFog?: "height-vertex/1" | undefined; }; readonly receipt?: MaterialProgramAbi | u…`

### materialProgramSelectionsForMaterial

- **类型**: `function`
- **签名**: `(material: MaterialAsset, assets: AssetRegistry, context: MaterialCookRasterContext | undefined, address?: "direct" | "scene-index", vertexColorAvailable?: boolean) => readonly MaterialProgramSelecti…`

### materialRasterSource

- **类型**: `function`
- **签名**: `(pipeline: GPURenderPipeline) => MaterialRasterSourceRecord | undefined`

### materialSourceMatchesCurrent

- **类型**: `function`
- **签名**: `(scope: RenderResourceScope, source: MaterialSourceSnapshot) => boolean`

### materialSourceReferences

- **类型**: `function`
- **签名**: `(source: MaterialSourceSnapshot) => MaterialSourceReferences`

### MaterialSourceReferences

- **类型**: `type`
- **签名**: `type MaterialSourceReferences = Readonly<{ root: number; revision: number; assets: readonly Readonly<{ handle: number; revision: number; source?: Readonly<{ guid: string; sourceKey?: string }>; }>[];…`

### MaterialSourceSnapshot

- **类型**: `type`
- **签名**: `type MaterialSourceSnapshot = Readonly<Record<'root' | 'revision', number>> & { readonly assets: readonly Readonly<{ handle: number; revision: number; value?: Asset; source?: Readonly<{ guid: string;…`

### materialUsesDirectDfgLut

- **类型**: `function`
- **签名**: `(schema: readonly { readonly name: string; readonly type: string; }[] | undefined) => boolean`

### materialUsesPlanarReflection

- **类型**: `function`
- **签名**: `(schema: readonly { readonly name: string; readonly type: string; }[] | undefined) => boolean`

### MESH_DRAW_PARAMETER_FLOATS

- **类型**: `const`
- **签名**: `4`

### meshAttributeChannels

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => VertexAttributeMap`
- **说明**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshMaterialBindingDiagnostic

- **类型**: `interface`
- **签名**: `interface MeshMaterialBindingDiagnostic { code; slotIndex; handle?; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'mesh-renderer-material-override-invalid' \| 'mesh-renderer-material-override-overflow'` |
| `slotIndex` | 是 | `number` |
| `handle` | 否 | `number` |
| `detail` | 否 | `Readonly<AssetErrorDetail>` |

### MeshMaterialBindingSource

- **类型**: `type`
- **签名**: `type MeshMaterialBindingSource = 'renderer-override' | 'mesh-default' | 'engine-default'`

### MeshResidencyErrorCode

- **类型**: `type`
- **签名**: `type MeshResidencyErrorCode = | 'mesh-residency-world-not-attached' | 'mesh-residency-invalid-handle' | 'mesh-residency-budget-exceeded' | 'mesh-residency-gpu-failed' | 'mesh-residency-gpu-not-ready'`

### ownRenderFeatureProgramData

- **类型**: `function`
- **签名**: `<T>(value: T) => T`

### PARTICLE_MESH_DEFAULTS

- **类型**: `const`
- **签名**: `{ readonly position: readonly [0, 0, 0]; readonly normal: readonly [0, 0, 1]; readonly uv: readonly [0, 0]; readonly tangent: readonly [1, 0, 0, 1]; readonly uv1: readonly [0, 0]; readonly color: rea…`

### PARTICLE_MESH_GEOMETRY

- **类型**: `const`
- **签名**: `Readonly<{ schemaVersion: 1; attributes: readonly (Readonly<{ key: "position"; shaderLocation: 0; offset: 0; format: "float32x3"; byteLength: 12; }> | Readonly<{ key: "normal"; shaderLocation: 1; off…`

### PARTICLE_MESH_VERTEX_BUFFER

- **类型**: `const`
- **签名**: `{ arrayStride: number; stepMode: "vertex"; attributes: ({ shaderLocation: number; offset: number; format: "float32x3"; } | { shaderLocation: number; offset: number; format: "float32x2"; } | { shaderL…`

### PreparedGraphicsResourceLease

- **类型**: `interface`
- **签名**: `interface PreparedGraphicsResourceLease { release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `release` | 是 | `(evict?: boolean) => Result<void, RenderError>` |

### PublishedCanvasFrame

- **类型**: `type`
- **签名**: `type PublishedCanvasFrame = Readonly<Record<'flipY' | 'disposed', boolean>> & { readonly id: string; readonly version: number; readonly snapshot?: 'replace' | 'reuse'; readonly frame?: VideoFrame; }`

### PublishedLevelPreparation

- **类型**: `interface`
- **签名**: `interface PublishedLevelPreparation { step; isCurrent; select; retireStep }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `step` | 是 | `() => boolean \| Promise<void>` |
| `isCurrent` | 是 | `() => boolean` |
| `select` | 是 | `(active: boolean) => () => void` |
| `retireStep` | 是 | `() => boolean \| Promise<void>` |

### PublishedSurfaceDynamicInput

- **类型**: `interface`
- **签名**: `interface PublishedSurfaceDynamicInput { page; ranges?; projectionRevision; frameTime }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `page` | 是 | `DynamicInputPageSnapshot` |
| `ranges` | 否 | `readonly DynamicInputRangeSnapshot[]` |
| `projectionRevision` | 是 | `number` |
| `frameTime` | 是 | `number` |

### readDrawParameters

- **类型**: `function`
- **签名**: `(world: World, component: typeof MeshDrawParameters, entity: EntityHandle, into?: number[]) => readonly number[] | undefined`

### ReceivedCanvasFrame

- **类型**: `interface`
- **签名**: `interface ReceivedCanvasFrame { frame?; version; flipY; key; signal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frame` | 否 | `VideoFrame \| undefined` |
| `version` | 是 | `number` |
| `flipY` | 是 | `boolean` |
| `key` | 是 | `object` |
| `signal` | 是 | `AbortSignal` |

### rectAreaFacesPoint

- **类型**: `const`
- **签名**: `(f: RectAreaWorldFrame, p: ArrayLike<number>) => boolean`

### RENDER_FEATURE_VERTEX_LAYOUTS

- **类型**: `const`
- **签名**: `Readonly<{ readonly clipPositionColor: "clip-position-color"; readonly positionSizeColorInstance: "position-size-color-instance"; readonly billboardMaterialInstance: "billboard-material-instance"; re…`

### RenderFeatureCapabilityMissingError

- **类型**: `class`
- **签名**: `class RenderFeatureCapabilityMissingError`

### RenderFeatureDrawCommand

- **类型**: `type`
- **签名**: `type RenderFeatureDrawCommand = Readonly<Record<'vertexCount' | 'instanceCount', number>> & { readonly [K in 'firstVertex' | 'firstInstance']?: number; }`

### RenderFeatureDrawDeclaration

- **类型**: `interface`
- **签名**: `interface RenderFeatureDrawDeclaration { enabled?; program; bindings; vertexData; vertexLayout?; indexData?; draw }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 否 | `boolean \| undefined` |
| `program` | 是 | `string` |
| `bindings` | 是 | `readonly string[]` |
| `vertexData` | 是 | `readonly { readonly slot: number; readonly resource: string }[]` |
| `vertexLayout` | 否 | `'none'` |
| `indexData` | 否 | `{ readonly resource: string; readonly format: 'uint16' \| 'uint32'; }` |
| `draw` | 是 | `RenderFeatureDraw` |

### RenderFeatureGpuBindingsRef

- **类型**: `interface`
- **签名**: `interface RenderFeatureGpuBindingsRef { [RenderFeatureGpuBindingsBrand]; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderFeatureGpuBindingsBrand]` | 是 | `void` |
| `generation` | 是 | `number` |

### RenderFeatureGpuBufferDescriptor

- **类型**: `interface`
- **签名**: `interface RenderFeatureGpuBufferDescriptor { allocationKey?; size; usage; data?; initialization?; uploads? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `allocationKey` | 否 | `string` |
| `size` | 是 | `number` |
| `usage` | 是 | `readonly RenderFeatureGpuBufferUsage[]` |
| `data` | 否 | `ArrayBufferView` |
| `initialization` | 否 | `RenderFeatureGpuBufferInitialization` |
| `uploads` | 否 | `readonly { readonly offset: number; readonly data: ArrayBufferView }[]` |

### RenderFeatureGpuBufferRef

- **类型**: `interface`
- **签名**: `interface RenderFeatureGpuBufferRef { [RenderFeatureGpuBufferBrand]; name; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderFeatureGpuBufferBrand]` | 是 | `void` |
| `name` | 是 | `string` |
| `generation` | 是 | `number` |

### RenderFeatureGpuBufferUsage

- **类型**: `type`
- **签名**: `type RenderFeatureGpuBufferUsage = keyof typeof BUFFER_USAGE`

### RenderFeatureGpuDispatch

- **类型**: `type`
- **签名**: `type RenderFeatureGpuDispatch = RenderFeatureGpuDispatchBase & ( | { readonly workgroups: readonly [number, number?, number?]; readonly indirect?: never; } | { readonly workgroups?: never; readonly i…`

### RenderFeatureGpuProgramDescriptor

- **类型**: `interface`
- **签名**: `interface RenderFeatureGpuProgramDescriptor { wgsl; entryPoints; bindings?; entryPointReads? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wgsl` | 是 | `string \| ShaderSource` |
| `entryPoints` | 是 | `readonly string[]` |
| `bindings` | 否 | `readonly BindGroupLayoutDescriptor[]` |
| `entryPointReads` | 否 | `readonly ShaderEntryPointReads[]` |

### RenderFeatureIndexDataDescriptor

- **类型**: `type`
- **签名**: `type RenderFeatureIndexDataDescriptor = { readonly format: 'uint16' | 'uint32'; } & GeometryDataSource<Uint16Array | Uint32Array, BufferRef>`

### RenderFeatureIndexedDrawCommand

- **类型**: `type`
- **签名**: `type RenderFeatureIndexedDrawCommand = Readonly< Record<'indexCount' | 'instanceCount', number> > & { readonly [K in 'firstIndex' | 'baseVertex' | 'firstInstance']?: number }`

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

### RenderFeatureNativeResourceAdmission

- **类型**: `interface`
- **签名**: `interface RenderFeatureNativeResourceAdmission { program; retain; admit; upload }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `program` | 是 | `(scope: RenderFeatureWorkScope, name: string, descriptor: RenderFeatureGpuProgra…) => void` |
| `retain` | 是 | `(scope: RenderFeatureWorkScope, domain: RenderFeatureNativeResourceDomain) => boolean` |
| `admit` | 是 | `(scope: RenderFeatureWorkScope, resources: readonly RenderFeatureResourceDeclara…) => RenderFeatureNativeResourceDomain` |
| `upload` | 是 | `(scope: RenderFeatureWorkScope, name: string, offset: number, data: ArrayBufferV…) => void` |

### RenderFeatureNativeResourceDomain

- **类型**: `interface`
- **签名**: `interface RenderFeatureNativeResourceDomain { [RenderFeatureNativeResourceDomainBrand] }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[RenderFeatureNativeResourceDomainBrand]` | 是 | `void` |

### RenderFeaturePipelineDescriptor

- **类型**: `type`
- **签名**: `type RenderFeaturePipelineDescriptor = Readonly< Record<'shader' | 'vertexLayout', string> > & { readonly preparePipelines?: boolean; readonly particleInputLanes?: number; readonly colorFormats: read…`

### RenderFeaturePreparationFailedError

- **类型**: `class`
- **签名**: `class RenderFeaturePreparationFailedError`

### RenderFeatureRegistrationConflictError

- **类型**: `class`
- **签名**: `class RenderFeatureRegistrationConflictError`

### RenderFeatureSourceFailure

- **类型**: `type`
- **签名**: `type RenderFeatureSourceFailure = Pick< RenderError, 'name' | 'message' | 'code' | 'expected' | 'hint' > & { readonly detail?: unknown; readonly cause?: unknown; readonly stack?: string }`

### RenderFeatureStageFailedError

- **类型**: `class`
- **签名**: `class RenderFeatureStageFailedError`

### RenderFeatureVertexDataDescriptor

- **类型**: `type`
- **签名**: `type RenderFeatureVertexDataDescriptor = { readonly layout: string; } & GeometryDataSource<ArrayBufferView | readonly number[], BufferRef>`

### RenderFeatureWaterMaterialInput

- **类型**: `interface`
- **签名**: `interface RenderFeatureWaterMaterialInput { bodyKey; viewIdentity; bodyGeneration; zoneGeneration; programInputs; surfaceSource? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bodyKey` | 是 | `string` |
| `viewIdentity` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `zoneGeneration` | 是 | `number` |
| `programInputs` | 是 | `{ readonly gbuffer?: MaterialProgramAbi['gbuffer'] \| undefined; readonly forwardFog?: 'height-verte…` |
| `surfaceSource` | 否 | `\| { readonly model: 'gerstner-fixed/1'; readonly waveSetDigest: string; } \| undefined` |

### renderGraphCompileCount

- **类型**: `function`
- **签名**: `() => number`

### renderMaterialContext

- **类型**: `function`
- **签名**: `(caps: Pick<RhiCaps, "backendKind" | "storageBuffer">, limits?: Readonly<{ maxSampledTexturesPerShaderStage?: number; }>, visibleSurface?: boolean) => { readonly materialContext?: MaterialCookRasterC…`

### renderOrderedViewBindCount

- **类型**: `function`
- **签名**: `() => number`

### RenderPublicationFailure

- **类型**: `type`
- **签名**: `type RenderPublicationFailure = | 'identity' | 'base' | 'revision' | 'shape' | 'unsupported' | 'in-flight' | 'disposed'`

### RenderResourceScope

- **类型**: `interface`
- **签名**: `interface RenderResourceScope { world?; revision?; drawParameters?; assetRevision; resolveMaterialTemplate?; time; transparentSort; lookupAsset, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `world` | 否 | `World` |
| `revision` | 否 | `number` |
| `drawParameters` | 否 | `\| ((entity: number, into?: number[]) => readonly number[] \| undefined) \| undefined` |
| `assetRevision` | 是 | `(handle: number) => number \| undefined` |
| `resolveMaterialTemplate` | 否 | `(handle: number, revision: number) => { readonly asset: MaterialAsset; readonly projection: Mater…` |
| `time` | 是 | `TimeResource` |
| `transparentSort` | 是 | `TransparentSortConfig` |
| `lookupAsset` | 是 | `(guid: string) => T \| undefined` |
| `canvasFrame` | 否 | `(id: string) => ReceivedCanvasFrame \| undefined` |
| `videoFrame` | 是 | `(entity: number, clip: number) => HTMLVideoElement \| VideoFrame \| undefined` |
| `handleForGuid` | 是 | `(guid: string) => number \| undefined` |
| `sourceForAsset` | 是 | `(handle: number) => { readonly guid: string; readonly sourceKey?: string } \| un…` |

### RenderTargetAdmissionLimits

- **类型**: `type`
- **签名**: `type RenderTargetAdmissionLimits = Readonly< Record< | 'maxTextureDimension2D' | 'maxTextureDimension3D' | 'maxTextureArrayLayers' | 'maxBytesPerTarget', number > > & { readonly depthFormats: readonl…`

### RenderTargetCapabilityMissingError

- **类型**: `class`
- **签名**: `class RenderTargetCapabilityMissingError`

### RenderTargetDescriptorInvalidError

- **类型**: `class`
- **签名**: `class RenderTargetDescriptorInvalidError`

### RenderTargetMaterialSourceBinding

- **类型**: `interface`
- **签名**: `interface RenderTargetMaterialSourceBinding { source; target; aspect; generation; shape; format; view; textureView? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `RenderTargetTextureSource` |
| `target` | 是 | `RenderTarget` |
| `aspect` | 是 | `RenderTargetTextureSourceOptions['aspect']` |
| `generation` | 是 | `number` |
| `shape` | 是 | `RenderTargetDescriptor['shape']` |
| `format` | 是 | `RenderTargetDescriptor['format']` |
| `view` | 是 | `RenderTargetMaterialSourceView` |
| `textureView` | 否 | `GPUTextureView` |

### RenderTargetStateInvalidError

- **类型**: `class`
- **签名**: `class RenderTargetStateInvalidError`

### renderTextureSourceKey

- **类型**: `function`
- **签名**: `(source: T.RenderTextureSourceToken) => string`

### requireWaterBodyBakedSources

- **类型**: `function`
- **签名**: `(water: Pick<WaterRenderSource, "hasBakedQueryGrid">, sources: readonly Readonly<{ guid: string; generation: number; }>[], inputs: readonly WaterMaterialProgramInputs[]) => void`

### resolveMeshMaterialBindings

- **类型**: `function`
- **签名**: `(mesh: Pick<MeshAsset, "materialSlots">, rendererOverrides: ArrayLike<number>, deps: { readonly isValidOverride: (handle: number) => boolean; readonly resolveMeshDefault: (reference: AssetGuid | Asse…`

### resolveRenderTargetMaterialSource

- **类型**: `function`
- **签名**: `(source: RenderTargetTextureSource) => RenderTargetMaterialSourceBinding | undefined`

### retireRenderTargetMaterialSources

- **类型**: `function`
- **签名**: `(owner: string) => void`

### sameCandidateCredential

- **类型**: `const`
- **签名**: `(a: DynamicGeometryCandidate, b: DynamicGeometryCandidate) => boolean`

### sameValue

- **类型**: `function`
- **签名**: `(left: unknown, right: unknown, ignore?: ReadonlySet<string>, proven?: Map<object, object>) => boolean`

### sourceMaterialProgramDemand

- **类型**: `function`
- **签名**: `(profile: RenderProfile | undefined, options?: { readonly deferSourceTemplates?: boolean; }) => SourceMaterialProgramDemand | undefined`

### SourceMaterialProgramDemand

- **类型**: `interface`
- **签名**: `interface SourceMaterialProgramDemand { deferred; ray; sceneIndex; deferSourceTemplates? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `deferred` | 是 | `boolean` |
| `ray` | 是 | `boolean` |
| `sceneIndex` | 是 | `boolean` |
| `deferSourceTemplates` | 否 | `boolean` |

### SourceViewPreparation

- **类型**: `interface`
- **签名**: `interface SourceViewPreparation { isCurrent; isObsolete; retire }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `isCurrent` | 是 | `() => boolean` |
| `isObsolete` | 是 | `() => boolean` |
| `retire` | 是 | `() => Promise<Result<void, RhiError>>` |

### StandardSceneDataContributorProgramFact

- **类型**: `type`
- **签名**: `type StandardSceneDataContributorProgramFact = Readonly<Record<string, unknown>>`

### streamingMaterialRejection

- **类型**: `function`
- **签名**: `(material: MaterialAsset) => StreamingMaterialRejection | undefined`

### StreamingMaterialRejection

- **类型**: `type`
- **签名**: `type StreamingMaterialRejection = | StreamingMaterialRejectionU0 | StreamingMaterialRejectionU1`

### summarizeGpuPassTimingIntervals

- **类型**: `function`
- **签名**: `(passes: readonly GpuPassTimingEntry[], timestampPeriodNanoseconds: number) => Result<GpuPassTimingIntervalSummary, GpuPassTimingError>`

### TransparentSortConfig

- **类型**: `type`
- **签名**: `type TransparentSortConfig = Readonly<Record<'mode' | 'yzAlpha', number>>`

### validateChannelMask

- **类型**: `function`
- **签名**: `(value: number, field?: string) => ResourceInvalidValueError | null`

### ValidatedVolumetricFog

- **类型**: `type`
- **签名**: `type ValidatedVolumetricFog = VolumetricFogAuthoring`

### validateGraphTargetCaptureReadback

- **类型**: `function`
- **签名**: `(input: { readonly format: "rgba8unorm" | "rgba16float"; readonly bytes: Uint8Array; readonly expectedByteLength: number; readonly sentinel?: Uint8Array; readonly allowZero?: boolean; }) => GraphTarg…`

### ViewportHitCapture

- **类型**: `type`
- **签名**: `type ViewportHitCapture = ReturnType<typeof createViewportHitCapture>`

### ViewportHitDraw

- **类型**: `type`
- **签名**: `type ViewportHitDraw = Readonly< Record<'first' | 'count' | 'baseVertex' | 'instanceCount' | 'firstInstance', number> > & { readonly indices: { readonly buffer: GPUBuffer; readonly format: 'uint16' |…`

### ViewportHitPixel

- **类型**: `type`
- **签名**: `type ViewportHitPixel = Readonly<Record<'x' | 'y' | 'width' | 'height', number>>`

### VolumeProjectorTuple

- **类型**: `type`
- **签名**: `type VolumeProjectorTuple = Readonly< Record<'guid' | 'view' | 'sampler' | 'projection', string> > & Readonly<Record<'generation' | 'revision', number>>`

### VolumetricFogLightKind

- **类型**: `type`
- **签名**: `type VolumetricFogLightKind = 'directional' | 'point' | 'spot'`

### waterMaterialEntryPointReferences

- **类型**: `function`
- **签名**: `(points: readonly ShaderEntryPointReads[]) => readonly Readonly<{ name: string; stage: "compute" | "vertex" | "fragment"; bindings: readonly Readonly<{ fields?: readonly string[] | undefined; group: …`

### waterProgramEntryPoints

- **类型**: `function`
- **签名**: `(inputs: WaterMaterialProgramInputs | undefined) => readonly ShaderEntryPointReads[] | undefined`

### WaterPublicationDependencies

- **类型**: `class`
- **签名**: `class WaterPublicationDependencies { handles() }`

### worldRenderResources

- **类型**: `function`
- **签名**: `(world: World) => RenderResourceScope`
