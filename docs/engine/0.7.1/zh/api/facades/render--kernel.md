# @forgeax/engine/render/kernel

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 43 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/kernel';
```

## 导出符号

### ActiveMediumSurfaceArtifact

- **类型**: `interface`
- **签名**: `interface ActiveMediumSurfaceArtifact { material; specializationKey; variantSet; layoutIdentity; receiptIdentity; receiptGeneration; directEntry; sceneIndexEntry }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `specializationKey` | 是 | `string` |
| `variantSet` | 是 | `string \| undefined` |
| `layoutIdentity` | 是 | `string` |
| `receiptIdentity` | 是 | `string` |
| `receiptGeneration` | 是 | `number` |
| `directEntry` | 是 | `string` |
| `sceneIndexEntry` | 是 | `string` |

### AdaptedFeatureBatchView

- **类型**: `interface`
- **签名**: `interface AdaptedFeatureBatchView { identity; render; width; height; selectedView? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `render` | 是 | `boolean` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `selectedView` | 否 | `AdaptedFeatureSelectedView \| undefined` |

### AdaptedFeatureFrameViewContext

- **类型**: `interface`
- **签名**: `interface AdaptedFeatureFrameViewContext { viewIdentity?; renderView?; selectedView?; publishedData? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewIdentity` | 否 | `string \| undefined` |
| `renderView` | 否 | `boolean \| undefined` |
| `selectedView` | 否 | `AdaptedFeatureSelectedView \| undefined` |
| `publishedData` | 否 | `unknown` |

### AdaptedFeatureSelectedView

- **类型**: `interface`
- **签名**: `interface AdaptedFeatureSelectedView { position; right; up; viewProjection; cullMask? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Float32Array` |
| `right` | 是 | `Float32Array` |
| `up` | 是 | `Float32Array` |
| `viewProjection` | 是 | `Float32Array` |
| `cullMask` | 否 | `number \| undefined` |

### AdaptedRenderFeatureRuntime

- **类型**: `interface`
- **签名**: `interface AdaptedRenderFeatureRuntime { identity; stage; kernelFeature; preShadowFeature?; shadowCasterFeature?; hasShadowCasters?; prepareForFrame; prepareForBatch?, … (+11) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `stage` | 是 | `KernelRenderFeatureStage` |
| `kernelFeature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `preShadowFeature` | 否 | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `shadowCasterFeature` | 否 | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `hasShadowCasters` | 否 | `() => boolean` |
| `prepareForFrame` | 是 | `(world: World, frameNumber: number, width: number, height: number, viewContext?:…) => boolean` |
| `prepareForBatch` | 否 | `(world: World, frameNumber: number, views: readonly AdaptedFeatureBatchView[], p…) => boolean` |
| `selectExecution` | 否 | `(runFrameScope: boolean, activeViewIdentity: string \| undefined) => void` |
| `getSourceFeedback` | 否 | `() => \| { readonly feedback: unknown; readonly submission: Render…` |
| `notifySubmitted` | 是 | `() => void` |
| `isFailed` | 是 | `() => boolean` |
| `getDiagnostics` | 是 | `(order: number) => RenderFeatureDiagnostics` |
| `getBufferId` | 否 | `(name: string) => BufferId \| undefined` |
| `getTextureId` | 否 | `(name: string) => TextureId \| undefined` |
| `getMaterialTextureId` | 否 | `(name: string) => TextureId \| undefined` |
| `pendingTextureReadbacks` | 否 | `() => readonly AdaptedTextureReadbackTicket[]` |
| `resolveBufferReadbacks` | 否 | `(reader: FeatureBridgeBufferReader) => Promise<void>` |
| `dispose` | 是 | `() => void` |

### adaptRenderFeatureToKernel

- **类型**: `const`
- **签名**: `(<FrameData>(feature: RenderFeature<FrameData>, assets: KernelAssetApi, hdrFormat: GPUTextureFormat, options?: AdaptRenderFeatureOptions & { readonly deviceLimits?: Readonly<Record<string, number>> |…`
- **说明**: Adapts a declarative `@forgeax/engine-render` `RenderFeature<FrameData>` (fullscreen post passes, compute passes, storage buffers, multi-pass intermediate render targets, custom draw passes, buffer/te

### buildKernelVerticesFromMeshAsset

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, uvChannel?: "uv" | "uv1", options?: { readonly preferTangentFrame32?: boolean | undefined; }) => { readonly vertices: Float32Array; readonly skinned: boolean; readonly hasVertexColo…`

### createEcsSceneSource

- **类型**: `function`
- **签名**: `(renderer: KernelStandardSceneRenderer, options?: EcsSceneSourceOptions) => Result<EcsSceneSource, KernelError>`

### createKernelRenderHost

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget, options?: KernelRenderHostOptions) => Result<KernelRenderHost, KernelError>`

### createKernelRenderHostForCanvas

- **类型**: `function`
- **签名**: `(canvas: WasmWgpuKernelCanvas | null, options: CreateKernelRenderHostForCanvasOptions) => Promise<Result<OwnedKernelRenderHost, KernelError>>`
- **说明**: Bootstraps a `KernelRenderHost` on a kernel that creates its own device.

### CreateKernelRenderHostForCanvasOptions

- **类型**: `interface`
- **签名**: `interface CreateKernelRenderHostForCanvasOptions {  }`

### createKernelRenderHostFromRenderer

- **类型**: `function`
- **签名**: `(renderer: KernelStandardSceneRenderer, options?: KernelRenderHostAttachOptions) => Result<KernelRenderHost, KernelError>`

### CreateKernelWater

- **类型**: `type`
- **签名**: `type CreateKernelWater = (host: KernelWaterHost) => KernelWater`
- **说明**: Creates the water of a host; `kernelWater` of `@forgeax/engine-water/render`.

### EcsAssetSync

- **类型**: `class`
- **签名**: `class EcsAssetSync { consumeUnresolvedVideoErrorCount(), markManualMesh(), markManualMaterial(), markManualTexture(), getMeshDefaultMaterials(), getMeshSubmeshCount(), getMeshSubmeshMeta(), isMeshSkinned() }`

### EcsCapsuleShadowFrameState

- **类型**: `interface`
- **签名**: `interface EcsCapsuleShadowFrameState { requested; admitted; capsules; capsuleCount; fallbacks; hasShadowReceiver? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `requested` | 是 | `number` |
| `admitted` | 是 | `number` |
| `capsules` | 是 | `Float32Array` |
| `capsuleCount` | 是 | `number` |
| `fallbacks` | 是 | `Readonly<Partial<Record<CapsuleShadowFallbackReason, number>>>` |
| `hasShadowReceiver` | 否 | `boolean \| undefined` |

### EcsEnvFeatureHostAdapter

- **类型**: `interface`
- **签名**: `interface EcsEnvFeatureHostAdapter { kernel?; rgba16floatRenderable?; installKernelFeature; setFeatureEnabled }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kernel` | 否 | `RenderKernelExecutionTarget \| undefined` |
| `rgba16floatRenderable` | 否 | `boolean \| undefined` |
| `installKernelFeature` | 是 | `(feature: KernelRenderFeature<KernelStandardPipelineFrame>) => Result<void, KernelError>` |
| `setFeatureEnabled` | 是 | `(name: string, enabled: boolean) => boolean` |

### EcsEnvFrameBinding

- **类型**: `interface`
- **签名**: `interface EcsEnvFrameBinding { envCubeTextureId?; envCubeIntensity?; envCubeMipCount?; envCubePrefiltered?; envCubeRotation?; envPrefilter2dTextureId?; envSkySh?; backgroundCubeTextureId?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `envCubeTextureId` | 否 | `TextureId \| undefined` |
| `envCubeIntensity` | 否 | `number \| undefined` |
| `envCubeMipCount` | 否 | `number \| undefined` |
| `envCubePrefiltered` | 否 | `boolean \| undefined` |
| `envCubeRotation` | 否 | `readonly [number, number, number, number] \| undefined` |
| `envPrefilter2dTextureId` | 否 | `TextureId \| undefined` |
| `envSkySh` | 否 | `Float32Array \| undefined` |
| `backgroundCubeTextureId` | 否 | `TextureId \| undefined` |
| `backgroundCubeMipCount` | 否 | `number \| undefined` |
| `backgroundCubePrefiltered` | 否 | `boolean \| undefined` |
| `backgroundRotationRows` | 否 | `\| readonly [number, number, number, number, number, number, number, number, number] \| undefined` |

### EcsEnvSync

- **类型**: `class`
- **签名**: `class EcsEnvSync { sync(), syncSkylightEquirect(), syncSkyboxBackground(), buildGpuPrefilter2dAtlas(), ensureEquirectCube(), dispose() }`
- **说明**: Synchronizes ECS `Skylight.equirect` (GGX PMREM + cosine irradiance cubemap IBL) and `SkyboxBackground.equirect` (cubemap skybox pass) onto `KernelRenderHost`.

### EcsMeshSubmeshMeta

- **类型**: `interface`
- **签名**: `interface EcsMeshSubmeshMeta { indexed; firstElement; elementCount; materialSlot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `indexed` | 是 | `boolean` |
| `firstElement` | 是 | `number` |
| `elementCount` | 是 | `number` |
| `materialSlot` | 是 | `number` |

### EcsSceneSource

- **类型**: `class`
- **签名**: `class EcsSceneSource { create(), prepareTextureBakes(), notifyFrameReceipt(), setExternalTextureResolver(), setGpuVertexBufferResolver(), setMorphGeometryFeature(), getMeshLocalAabb(), registerMesh() }`

### EcsSceneSourceOptions

- **类型**: `interface`
- **签名**: `interface EcsSceneSourceOptions { namespace?; resolveSkin?; autoSyncAssets?; autoPropagateTransforms? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `namespace` | 否 | `string \| undefined` |
| `resolveSkin` | 否 | `\| ((entity: EntityHandle, world: World) => EcsSceneSourceSkinBinding \| undefined) \| undefined` |
| `autoSyncAssets` | 否 | `boolean \| undefined` |
| `autoPropagateTransforms` | 否 | `boolean \| undefined` |

### EcsSceneSourceSkinBinding

- **类型**: `interface`
- **签名**: `interface EcsSceneSourceSkinBinding { skinKey?; skinSlot?; skinInLocalSpace? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinKey` | 否 | `KernelResourceKey \| undefined` |
| `skinSlot` | 否 | `number \| undefined` |
| `skinInLocalSpace` | 否 | `boolean \| undefined` |

### EcsSceneSourceSyncOptions

- **类型**: `interface`
- **签名**: `interface EcsSceneSourceSyncOptions { lights?; elapsedSeconds?; deltaSeconds?; excludedEntities?; hasDirectionalShadow?; forwardPrepassDisabled?; forceCpuMorph?; cameraEntity?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lights` | 否 | `readonly KernelStandardLightInput[] \| undefined` |
| `elapsedSeconds` | 否 | `number \| undefined` |
| `deltaSeconds` | 否 | `number \| undefined` |
| `excludedEntities` | 否 | `ReadonlySet<EntityHandle> \| undefined` |
| `hasDirectionalShadow` | 否 | `boolean \| undefined` |
| `forwardPrepassDisabled` | 否 | `boolean \| undefined` |
| `forceCpuMorph` | 否 | `boolean \| undefined` |
| `cameraEntity` | 否 | `EntityHandle \| undefined` |
| `keepMeshLevels` | 否 | `boolean \| undefined` |
| `preViewTranslation` | 否 | `readonly [number, number, number] \| undefined` |

### EcsSceneSourceSyncStats

- **类型**: `interface`
- **签名**: `interface EcsSceneSourceSyncStats { upserts; dirtyTransforms; removed; trackedEntities; fullScan }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `upserts` | 是 | `number` |
| `dirtyTransforms` | 是 | `number` |
| `removed` | 是 | `number` |
| `trackedEntities` | 是 | `number` |
| `fullScan` | 是 | `boolean` |

### ExtractedKernelWorldView

- **类型**: `type`
- **签名**: `type ExtractedKernelWorldView = Omit<KernelStandardFrameInput, 'objects'> & { readonly lightEntities?: readonly (number | undefined)[]; readonly lightFunctionCandidates?: readonly LightFunctionAtlasC…`

### extractWorldToKernelFrame

- **类型**: `function`
- **签名**: `(world: World, options: ExtractWorldToKernelOptions) => KernelStandardFrameInput`
- **说明**: Extracts a complete, immutable `KernelStandardFrameInput` from an ECS `World` using canonical `@forgeax/engine-render` and `@forgeax/engine-scene` components.

### ExtractWorldToKernelOptions

- **类型**: `interface`
- **签名**: `interface ExtractWorldToKernelOptions { width; height; skybox?; readbackTicketId?; userData?; defaultClearColor?; cameraEntity?; contactShadows? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `skybox` | 否 | `KernelStandardSkyboxInput \| undefined` |
| `readbackTicketId` | 否 | `number \| undefined` |
| `userData` | 否 | `unknown` |
| `defaultClearColor` | 否 | `readonly [number, number, number, number] \| undefined` |
| `cameraEntity` | 否 | `EntityHandle \| undefined` |
| `contactShadows` | 否 | `boolean \| undefined` |

### extractWorldViewToKernel

- **类型**: `function`
- **签名**: `(world: World, options: ExtractWorldToKernelOptions) => ExtractedKernelWorldView`

### HardwareRayQueryCapabilityResult

- **类型**: `type`
- **签名**: `type HardwareRayQueryCapabilityResult = | { readonly supported: true } | { readonly supported: false; readonly reason: Exclude<GiFallbackReason, 'disabled-by-config' | 'feature-init-failed'>; }`

### KernelOcclusionStatistics

- **类型**: `interface`
- **签名**: `interface KernelOcclusionStatistics { tested; candidates; rejectedByFirstTest; culled; visible }`
- **说明**: What the GPU occlusion test did in one frame's main opaque list.

| 成员 | 必填 | 类型 |
|---|---|---|
| `tested` | 是 | `boolean` |
| `candidates` | 是 | `number` |
| `rejectedByFirstTest` | 是 | `number` |
| `culled` | 是 | `number` |
| `visible` | 是 | `number` |

### KernelRenderHost

- **类型**: `class`
- **签名**: `class KernelRenderHost { create(), fromRenderer(), prepareEntityResources(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setRenderTargetTextureResolver() }`

### KernelRenderHostAttachOptions

- **类型**: `interface`
- **签名**: `interface KernelRenderHostAttachOptions { namespace?; resolveSkin?; hdrFormat?; outputFormat?; autoSyncAssets?; autoSyncEcsFeatures?; lumenHwrt?; gi?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `namespace` | 否 | `string \| undefined` |
| `resolveSkin` | 否 | `EcsSceneSourceOptions['resolveSkin']` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |
| `outputFormat` | 否 | `GPUTextureFormat \| undefined` |
| `autoSyncAssets` | 否 | `boolean \| undefined` |
| `autoSyncEcsFeatures` | 否 | `boolean \| undefined` |
| `lumenHwrt` | 否 | `EcsLumenAutowireConfig \| undefined` |
| `gi` | 否 | `StandardGiProfile \| undefined` |
| `water` | 否 | `CreateKernelWater \| undefined` |

### KernelRenderHostOptions

- **类型**: `interface`
- **签名**: `interface KernelRenderHostOptions { sceneSourceNamespace?; resolveSkin?; autoSyncAssets?; autoSyncEcsFeatures?; lumenHwrt?; gi?; water? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneSourceNamespace` | 否 | `string \| undefined` |
| `resolveSkin` | 否 | `EcsSceneSourceOptions['resolveSkin']` |
| `autoSyncAssets` | 否 | `boolean \| undefined` |
| `autoSyncEcsFeatures` | 否 | `boolean \| undefined` |
| `lumenHwrt` | 否 | `EcsLumenAutowireConfig \| undefined` |
| `gi` | 否 | `StandardGiProfile \| undefined` |
| `water` | 否 | `CreateKernelWater \| undefined` |

### KernelRenderWorldOptions

- **类型**: `interface`
- **签名**: `interface KernelRenderWorldOptions { width; height; skybox?; readbackTicketId?; hdrReadbackTicketId?; ldrReadbackTicketId?; visibleSurfaceReadbackTicketId?; outputTextureId?, … (+44) }`

### KernelWater

- **类型**: `interface`
- **签名**: `interface KernelWater { hasSurfaces; syncFeatures; syncDraws; syncOpaqueDepth; bodyWaves; readbacks; submitted; diagnostics, … (+1) }`
- **说明**: The water of one kernel host.

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasSurfaces` | 是 | `boolean` |
| `syncFeatures` | 是 | `(world: World, frame: KernelWaterFrame) => void` |
| `syncDraws` | 是 | `(world: World, elapsedSeconds: number, upserts: KernelStandardRenderObjectInput[…) => void` |
| `syncOpaqueDepth` | 是 | `(width: number, height: number) => void` |
| `bodyWaves` | 是 | `(bodyEntity: number) => \| readonly { readonly directionXZ: readonly [number, number…` |
| `readbacks` | 是 | `() => readonly KernelStandardExtraReadback[]` |
| `submitted` | 是 | `(frame: KernelWaterFrame) => void` |
| `diagnostics` | 是 | `() => readonly Pick<RenderFeatureDiagnostics, 'identity' \| 'statu…` |
| `clear` | 是 | `() => void` |

### KernelWaterFrame

- **类型**: `interface`
- **签名**: `interface KernelWaterFrame { frameNumber; elapsedSeconds; deltaSeconds; displayView; cameraPosition }`
- **说明**: One frame of a host, as the simulation features read it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameNumber` | 是 | `number` |
| `elapsedSeconds` | 是 | `number \| undefined` |
| `deltaSeconds` | 是 | `number \| undefined` |
| `displayView` | 是 | `string \| undefined` |
| `cameraPosition` | 是 | `readonly [number, number, number]` |

### KernelWaterHost

- **类型**: `interface`
- **签名**: `interface KernelWaterHost { source; assets; supportsScene4Bgl; maxStorageBuffersPerShaderStage; capabilities; registerFeature; setFeatureEnabled; readbackTicket, … (+3) }`
- **说明**: What a kernel host lends the water it renders.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `KernelSceneSource` |
| `assets` | 是 | `KernelAssetApi & KernelOwnedAssetApi` |
| `supportsScene4Bgl` | 是 | `boolean` |
| `maxStorageBuffersPerShaderStage` | 是 | `number \| undefined` |
| `capabilities` | 是 | `() => HostFeatureCapabilityFlags` |
| `registerFeature` | 是 | `(created: Result<T, KernelError>) => Result<T, KernelError>` |
| `setFeatureEnabled` | 是 | `(name: string, enabled: boolean) => boolean` |
| `readbackTicket` | 是 | `(ticketId: number) => Promise<Result<KernelReadbackResult, KernelError>>` |
| `assetTexture` | 是 | `(world: World, guid: string) => TextureId \| undefined` |
| `sceneTexture` | 是 | `(key: string) => TextureId \| undefined` |
| `opaqueDepthTexture` | 是 | `(width: number, height: number) => TextureId \| undefined` |

### lumenOptionsFromStandardGi

- **类型**: `function`
- **签名**: `(gi: StandardGiProfile | undefined) => LumenFeatureInstallOptions | undefined`

### OwnedKernelRenderHost

- **类型**: `type`
- **签名**: `type OwnedKernelRenderHost = OwnedKernelRenderHostLike<KernelRenderHost>`

### PublishedCanvasFrameInput

- **类型**: `interface`
- **签名**: `interface PublishedCanvasFrameInput { id; flipY; version; disposed; snapshot?; frame? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `flipY` | 是 | `boolean` |
| `version` | 是 | `number` |
| `disposed` | 是 | `boolean` |
| `snapshot` | 否 | `'replace' \| 'reuse' \| undefined` |
| `frame` | 否 | `VideoFrame \| undefined` |

### resolveKernelHwrtCapability

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget) => HardwareRayQueryCapabilityResult`
- **说明**: Evaluates whether `kernel` can execute `LumenHwrt` shaders (`enable wgpu_ray_query;` + `BINDING_KIND_SCENE_TLAS`) before compiling any shader or mutating the graph.

### standardGiFromLumenConfig

- **类型**: `function`
- **签名**: `(config: EcsLumenAutowireConfig | undefined) => StandardGiProfile | undefined`

### writePoseMatrixAt

- **类型**: `function`
- **签名**: `(gt: { readonly world?: Float32Array | ArrayLike<number> | undefined; } | undefined, t: { readonly pos: ArrayLike<number>; readonly quat: ArrayLike<number>; readonly scale: ArrayLike<number>; } | und…`
- **说明**: Writes an entity's 4x4 column-major world matrix directly into `out[offset..offset+16]` with zero heap allocation.
