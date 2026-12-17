# @forgeax/engine/render/kernel

> ForgeAX Engine 0.7.1 · Tier: `game` · 43 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/kernel';
```

## Exports

### ActiveMediumSurfaceArtifact

- **Kind**: `interface`
- **Signature**: `interface ActiveMediumSurfaceArtifact { material; specializationKey; variantSet; layoutIdentity; receiptIdentity; receiptGeneration; directEntry; sceneIndexEntry }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `specializationKey` | yes | `string` |
| `variantSet` | yes | `string \| undefined` |
| `layoutIdentity` | yes | `string` |
| `receiptIdentity` | yes | `string` |
| `receiptGeneration` | yes | `number` |
| `directEntry` | yes | `string` |
| `sceneIndexEntry` | yes | `string` |

### AdaptedFeatureBatchView

- **Kind**: `interface`
- **Signature**: `interface AdaptedFeatureBatchView { identity; render; width; height; selectedView? }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `render` | yes | `boolean` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `selectedView` | no | `AdaptedFeatureSelectedView \| undefined` |

### AdaptedFeatureFrameViewContext

- **Kind**: `interface`
- **Signature**: `interface AdaptedFeatureFrameViewContext { viewIdentity?; renderView?; selectedView?; publishedData? }`

| Member | Required | Type |
|---|---|---|
| `viewIdentity` | no | `string \| undefined` |
| `renderView` | no | `boolean \| undefined` |
| `selectedView` | no | `AdaptedFeatureSelectedView \| undefined` |
| `publishedData` | no | `unknown` |

### AdaptedFeatureSelectedView

- **Kind**: `interface`
- **Signature**: `interface AdaptedFeatureSelectedView { position; right; up; viewProjection; cullMask? }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Float32Array` |
| `right` | yes | `Float32Array` |
| `up` | yes | `Float32Array` |
| `viewProjection` | yes | `Float32Array` |
| `cullMask` | no | `number \| undefined` |

### AdaptedRenderFeatureRuntime

- **Kind**: `interface`
- **Signature**: `interface AdaptedRenderFeatureRuntime { identity; stage; kernelFeature; preShadowFeature?; shadowCasterFeature?; hasShadowCasters?; prepareForFrame; prepareForBatch?, … (+11) }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `stage` | yes | `KernelRenderFeatureStage` |
| `kernelFeature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `preShadowFeature` | no | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `shadowCasterFeature` | no | `KernelRenderFeature<KernelStandardPipelineFrame> \| undefined` |
| `hasShadowCasters` | no | `() => boolean` |
| `prepareForFrame` | yes | `(world: World, frameNumber: number, width: number, height: number, viewContext?:…) => boolean` |
| `prepareForBatch` | no | `(world: World, frameNumber: number, views: readonly AdaptedFeatureBatchView[], p…) => boolean` |
| `selectExecution` | no | `(runFrameScope: boolean, activeViewIdentity: string \| undefined) => void` |
| `getSourceFeedback` | no | `() => \| { readonly feedback: unknown; readonly submission: Render…` |
| `notifySubmitted` | yes | `() => void` |
| `isFailed` | yes | `() => boolean` |
| `getDiagnostics` | yes | `(order: number) => RenderFeatureDiagnostics` |
| `getBufferId` | no | `(name: string) => BufferId \| undefined` |
| `getTextureId` | no | `(name: string) => TextureId \| undefined` |
| `getMaterialTextureId` | no | `(name: string) => TextureId \| undefined` |
| `pendingTextureReadbacks` | no | `() => readonly AdaptedTextureReadbackTicket[]` |
| `resolveBufferReadbacks` | no | `(reader: FeatureBridgeBufferReader) => Promise<void>` |
| `dispose` | yes | `() => void` |

### adaptRenderFeatureToKernel

- **Kind**: `const`
- **Signature**: `(<FrameData>(feature: RenderFeature<FrameData>, assets: KernelAssetApi, hdrFormat: GPUTextureFormat, options?: AdaptRenderFeatureOptions & { readonly deviceLimits?: Readonly<Record<string, number>> |…`
- **Summary**: Adapts a declarative `@forgeax/engine-render` `RenderFeature<FrameData>` (fullscreen post passes, compute passes, storage buffers, multi-pass intermediate render targets, custom draw passes, buffer/te

### buildKernelVerticesFromMeshAsset

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, uvChannel?: "uv" | "uv1", options?: { readonly preferTangentFrame32?: boolean | undefined; }) => { readonly vertices: Float32Array; readonly skinned: boolean; readonly hasVertexColo…`

### createEcsSceneSource

- **Kind**: `function`
- **Signature**: `(renderer: KernelStandardSceneRenderer, options?: EcsSceneSourceOptions) => Result<EcsSceneSource, KernelError>`

### createKernelRenderHost

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget, options?: KernelRenderHostOptions) => Result<KernelRenderHost, KernelError>`

### createKernelRenderHostForCanvas

- **Kind**: `function`
- **Signature**: `(canvas: WasmWgpuKernelCanvas | null, options: CreateKernelRenderHostForCanvasOptions) => Promise<Result<OwnedKernelRenderHost, KernelError>>`
- **Summary**: Bootstraps a `KernelRenderHost` on a kernel that creates its own device.

### CreateKernelRenderHostForCanvasOptions

- **Kind**: `interface`
- **Signature**: `interface CreateKernelRenderHostForCanvasOptions {  }`

### createKernelRenderHostFromRenderer

- **Kind**: `function`
- **Signature**: `(renderer: KernelStandardSceneRenderer, options?: KernelRenderHostAttachOptions) => Result<KernelRenderHost, KernelError>`

### CreateKernelWater

- **Kind**: `type`
- **Signature**: `type CreateKernelWater = (host: KernelWaterHost) => KernelWater`
- **Summary**: Creates the water of a host; `kernelWater` of `@forgeax/engine-water/render`.

### EcsAssetSync

- **Kind**: `class`
- **Signature**: `class EcsAssetSync { consumeUnresolvedVideoErrorCount(), markManualMesh(), markManualMaterial(), markManualTexture(), getMeshDefaultMaterials(), getMeshSubmeshCount(), getMeshSubmeshMeta(), isMeshSkinned() }`

### EcsCapsuleShadowFrameState

- **Kind**: `interface`
- **Signature**: `interface EcsCapsuleShadowFrameState { requested; admitted; capsules; capsuleCount; fallbacks; hasShadowReceiver? }`

| Member | Required | Type |
|---|---|---|
| `requested` | yes | `number` |
| `admitted` | yes | `number` |
| `capsules` | yes | `Float32Array` |
| `capsuleCount` | yes | `number` |
| `fallbacks` | yes | `Readonly<Partial<Record<CapsuleShadowFallbackReason, number>>>` |
| `hasShadowReceiver` | no | `boolean \| undefined` |

### EcsEnvFeatureHostAdapter

- **Kind**: `interface`
- **Signature**: `interface EcsEnvFeatureHostAdapter { kernel?; rgba16floatRenderable?; installKernelFeature; setFeatureEnabled }`

| Member | Required | Type |
|---|---|---|
| `kernel` | no | `RenderKernelExecutionTarget \| undefined` |
| `rgba16floatRenderable` | no | `boolean \| undefined` |
| `installKernelFeature` | yes | `(feature: KernelRenderFeature<KernelStandardPipelineFrame>) => Result<void, KernelError>` |
| `setFeatureEnabled` | yes | `(name: string, enabled: boolean) => boolean` |

### EcsEnvFrameBinding

- **Kind**: `interface`
- **Signature**: `interface EcsEnvFrameBinding { envCubeTextureId?; envCubeIntensity?; envCubeMipCount?; envCubePrefiltered?; envCubeRotation?; envPrefilter2dTextureId?; envSkySh?; backgroundCubeTextureId?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `envCubeTextureId` | no | `TextureId \| undefined` |
| `envCubeIntensity` | no | `number \| undefined` |
| `envCubeMipCount` | no | `number \| undefined` |
| `envCubePrefiltered` | no | `boolean \| undefined` |
| `envCubeRotation` | no | `readonly [number, number, number, number] \| undefined` |
| `envPrefilter2dTextureId` | no | `TextureId \| undefined` |
| `envSkySh` | no | `Float32Array \| undefined` |
| `backgroundCubeTextureId` | no | `TextureId \| undefined` |
| `backgroundCubeMipCount` | no | `number \| undefined` |
| `backgroundCubePrefiltered` | no | `boolean \| undefined` |
| `backgroundRotationRows` | no | `\| readonly [number, number, number, number, number, number, number, number, number] \| undefined` |

### EcsEnvSync

- **Kind**: `class`
- **Signature**: `class EcsEnvSync { sync(), syncSkylightEquirect(), syncSkyboxBackground(), buildGpuPrefilter2dAtlas(), ensureEquirectCube(), dispose() }`
- **Summary**: Synchronizes ECS `Skylight.equirect` (GGX PMREM + cosine irradiance cubemap IBL) and `SkyboxBackground.equirect` (cubemap skybox pass) onto `KernelRenderHost`.

### EcsMeshSubmeshMeta

- **Kind**: `interface`
- **Signature**: `interface EcsMeshSubmeshMeta { indexed; firstElement; elementCount; materialSlot }`

| Member | Required | Type |
|---|---|---|
| `indexed` | yes | `boolean` |
| `firstElement` | yes | `number` |
| `elementCount` | yes | `number` |
| `materialSlot` | yes | `number` |

### EcsSceneSource

- **Kind**: `class`
- **Signature**: `class EcsSceneSource { create(), prepareTextureBakes(), notifyFrameReceipt(), setExternalTextureResolver(), setGpuVertexBufferResolver(), setMorphGeometryFeature(), getMeshLocalAabb(), registerMesh() }`

### EcsSceneSourceOptions

- **Kind**: `interface`
- **Signature**: `interface EcsSceneSourceOptions { namespace?; resolveSkin?; autoSyncAssets?; autoPropagateTransforms? }`

| Member | Required | Type |
|---|---|---|
| `namespace` | no | `string \| undefined` |
| `resolveSkin` | no | `\| ((entity: EntityHandle, world: World) => EcsSceneSourceSkinBinding \| undefined) \| undefined` |
| `autoSyncAssets` | no | `boolean \| undefined` |
| `autoPropagateTransforms` | no | `boolean \| undefined` |

### EcsSceneSourceSkinBinding

- **Kind**: `interface`
- **Signature**: `interface EcsSceneSourceSkinBinding { skinKey?; skinSlot?; skinInLocalSpace? }`

| Member | Required | Type |
|---|---|---|
| `skinKey` | no | `KernelResourceKey \| undefined` |
| `skinSlot` | no | `number \| undefined` |
| `skinInLocalSpace` | no | `boolean \| undefined` |

### EcsSceneSourceSyncOptions

- **Kind**: `interface`
- **Signature**: `interface EcsSceneSourceSyncOptions { lights?; elapsedSeconds?; deltaSeconds?; excludedEntities?; hasDirectionalShadow?; forwardPrepassDisabled?; forceCpuMorph?; cameraEntity?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `lights` | no | `readonly KernelStandardLightInput[] \| undefined` |
| `elapsedSeconds` | no | `number \| undefined` |
| `deltaSeconds` | no | `number \| undefined` |
| `excludedEntities` | no | `ReadonlySet<EntityHandle> \| undefined` |
| `hasDirectionalShadow` | no | `boolean \| undefined` |
| `forwardPrepassDisabled` | no | `boolean \| undefined` |
| `forceCpuMorph` | no | `boolean \| undefined` |
| `cameraEntity` | no | `EntityHandle \| undefined` |
| `keepMeshLevels` | no | `boolean \| undefined` |
| `preViewTranslation` | no | `readonly [number, number, number] \| undefined` |

### EcsSceneSourceSyncStats

- **Kind**: `interface`
- **Signature**: `interface EcsSceneSourceSyncStats { upserts; dirtyTransforms; removed; trackedEntities; fullScan }`

| Member | Required | Type |
|---|---|---|
| `upserts` | yes | `number` |
| `dirtyTransforms` | yes | `number` |
| `removed` | yes | `number` |
| `trackedEntities` | yes | `number` |
| `fullScan` | yes | `boolean` |

### ExtractedKernelWorldView

- **Kind**: `type`
- **Signature**: `type ExtractedKernelWorldView = Omit<KernelStandardFrameInput, 'objects'> & { readonly lightEntities?: readonly (number | undefined)[]; readonly lightFunctionCandidates?: readonly LightFunctionAtlasC…`

### extractWorldToKernelFrame

- **Kind**: `function`
- **Signature**: `(world: World, options: ExtractWorldToKernelOptions) => KernelStandardFrameInput`
- **Summary**: Extracts a complete, immutable `KernelStandardFrameInput` from an ECS `World` using canonical `@forgeax/engine-render` and `@forgeax/engine-scene` components.

### ExtractWorldToKernelOptions

- **Kind**: `interface`
- **Signature**: `interface ExtractWorldToKernelOptions { width; height; skybox?; readbackTicketId?; userData?; defaultClearColor?; cameraEntity?; contactShadows? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `skybox` | no | `KernelStandardSkyboxInput \| undefined` |
| `readbackTicketId` | no | `number \| undefined` |
| `userData` | no | `unknown` |
| `defaultClearColor` | no | `readonly [number, number, number, number] \| undefined` |
| `cameraEntity` | no | `EntityHandle \| undefined` |
| `contactShadows` | no | `boolean \| undefined` |

### extractWorldViewToKernel

- **Kind**: `function`
- **Signature**: `(world: World, options: ExtractWorldToKernelOptions) => ExtractedKernelWorldView`

### HardwareRayQueryCapabilityResult

- **Kind**: `type`
- **Signature**: `type HardwareRayQueryCapabilityResult = | { readonly supported: true } | { readonly supported: false; readonly reason: Exclude<GiFallbackReason, 'disabled-by-config' | 'feature-init-failed'>; }`

### KernelOcclusionStatistics

- **Kind**: `interface`
- **Signature**: `interface KernelOcclusionStatistics { tested; candidates; rejectedByFirstTest; culled; visible }`
- **Summary**: What the GPU occlusion test did in one frame's main opaque list.

| Member | Required | Type |
|---|---|---|
| `tested` | yes | `boolean` |
| `candidates` | yes | `number` |
| `rejectedByFirstTest` | yes | `number` |
| `culled` | yes | `number` |
| `visible` | yes | `number` |

### KernelRenderHost

- **Kind**: `class`
- **Signature**: `class KernelRenderHost { create(), fromRenderer(), prepareEntityResources(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setRenderTargetTextureResolver() }`

### KernelRenderHostAttachOptions

- **Kind**: `interface`
- **Signature**: `interface KernelRenderHostAttachOptions { namespace?; resolveSkin?; hdrFormat?; outputFormat?; autoSyncAssets?; autoSyncEcsFeatures?; lumenHwrt?; gi?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `namespace` | no | `string \| undefined` |
| `resolveSkin` | no | `EcsSceneSourceOptions['resolveSkin']` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |
| `outputFormat` | no | `GPUTextureFormat \| undefined` |
| `autoSyncAssets` | no | `boolean \| undefined` |
| `autoSyncEcsFeatures` | no | `boolean \| undefined` |
| `lumenHwrt` | no | `EcsLumenAutowireConfig \| undefined` |
| `gi` | no | `StandardGiProfile \| undefined` |
| `water` | no | `CreateKernelWater \| undefined` |

### KernelRenderHostOptions

- **Kind**: `interface`
- **Signature**: `interface KernelRenderHostOptions { sceneSourceNamespace?; resolveSkin?; autoSyncAssets?; autoSyncEcsFeatures?; lumenHwrt?; gi?; water? }`

| Member | Required | Type |
|---|---|---|
| `sceneSourceNamespace` | no | `string \| undefined` |
| `resolveSkin` | no | `EcsSceneSourceOptions['resolveSkin']` |
| `autoSyncAssets` | no | `boolean \| undefined` |
| `autoSyncEcsFeatures` | no | `boolean \| undefined` |
| `lumenHwrt` | no | `EcsLumenAutowireConfig \| undefined` |
| `gi` | no | `StandardGiProfile \| undefined` |
| `water` | no | `CreateKernelWater \| undefined` |

### KernelRenderWorldOptions

- **Kind**: `interface`
- **Signature**: `interface KernelRenderWorldOptions { width; height; skybox?; readbackTicketId?; hdrReadbackTicketId?; ldrReadbackTicketId?; visibleSurfaceReadbackTicketId?; outputTextureId?, … (+44) }`

### KernelWater

- **Kind**: `interface`
- **Signature**: `interface KernelWater { hasSurfaces; syncFeatures; syncDraws; syncOpaqueDepth; bodyWaves; readbacks; submitted; diagnostics, … (+1) }`
- **Summary**: The water of one kernel host.

| Member | Required | Type |
|---|---|---|
| `hasSurfaces` | yes | `boolean` |
| `syncFeatures` | yes | `(world: World, frame: KernelWaterFrame) => void` |
| `syncDraws` | yes | `(world: World, elapsedSeconds: number, upserts: KernelStandardRenderObjectInput[…) => void` |
| `syncOpaqueDepth` | yes | `(width: number, height: number) => void` |
| `bodyWaves` | yes | `(bodyEntity: number) => \| readonly { readonly directionXZ: readonly [number, number…` |
| `readbacks` | yes | `() => readonly KernelStandardExtraReadback[]` |
| `submitted` | yes | `(frame: KernelWaterFrame) => void` |
| `diagnostics` | yes | `() => readonly Pick<RenderFeatureDiagnostics, 'identity' \| 'statu…` |
| `clear` | yes | `() => void` |

### KernelWaterFrame

- **Kind**: `interface`
- **Signature**: `interface KernelWaterFrame { frameNumber; elapsedSeconds; deltaSeconds; displayView; cameraPosition }`
- **Summary**: One frame of a host, as the simulation features read it.

| Member | Required | Type |
|---|---|---|
| `frameNumber` | yes | `number` |
| `elapsedSeconds` | yes | `number \| undefined` |
| `deltaSeconds` | yes | `number \| undefined` |
| `displayView` | yes | `string \| undefined` |
| `cameraPosition` | yes | `readonly [number, number, number]` |

### KernelWaterHost

- **Kind**: `interface`
- **Signature**: `interface KernelWaterHost { source; assets; supportsScene4Bgl; maxStorageBuffersPerShaderStage; capabilities; registerFeature; setFeatureEnabled; readbackTicket, … (+3) }`
- **Summary**: What a kernel host lends the water it renders.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `KernelSceneSource` |
| `assets` | yes | `KernelAssetApi & KernelOwnedAssetApi` |
| `supportsScene4Bgl` | yes | `boolean` |
| `maxStorageBuffersPerShaderStage` | yes | `number \| undefined` |
| `capabilities` | yes | `() => HostFeatureCapabilityFlags` |
| `registerFeature` | yes | `(created: Result<T, KernelError>) => Result<T, KernelError>` |
| `setFeatureEnabled` | yes | `(name: string, enabled: boolean) => boolean` |
| `readbackTicket` | yes | `(ticketId: number) => Promise<Result<KernelReadbackResult, KernelError>>` |
| `assetTexture` | yes | `(world: World, guid: string) => TextureId \| undefined` |
| `sceneTexture` | yes | `(key: string) => TextureId \| undefined` |
| `opaqueDepthTexture` | yes | `(width: number, height: number) => TextureId \| undefined` |

### lumenOptionsFromStandardGi

- **Kind**: `function`
- **Signature**: `(gi: StandardGiProfile | undefined) => LumenFeatureInstallOptions | undefined`

### OwnedKernelRenderHost

- **Kind**: `type`
- **Signature**: `type OwnedKernelRenderHost = OwnedKernelRenderHostLike<KernelRenderHost>`

### PublishedCanvasFrameInput

- **Kind**: `interface`
- **Signature**: `interface PublishedCanvasFrameInput { id; flipY; version; disposed; snapshot?; frame? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `flipY` | yes | `boolean` |
| `version` | yes | `number` |
| `disposed` | yes | `boolean` |
| `snapshot` | no | `'replace' \| 'reuse' \| undefined` |
| `frame` | no | `VideoFrame \| undefined` |

### resolveKernelHwrtCapability

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget) => HardwareRayQueryCapabilityResult`
- **Summary**: Evaluates whether `kernel` can execute `LumenHwrt` shaders (`enable wgpu_ray_query;` + `BINDING_KIND_SCENE_TLAS`) before compiling any shader or mutating the graph.

### standardGiFromLumenConfig

- **Kind**: `function`
- **Signature**: `(config: EcsLumenAutowireConfig | undefined) => StandardGiProfile | undefined`

### writePoseMatrixAt

- **Kind**: `function`
- **Signature**: `(gt: { readonly world?: Float32Array | ArrayLike<number> | undefined; } | undefined, t: { readonly pos: ArrayLike<number>; readonly quat: ArrayLike<number>; readonly scale: ArrayLike<number>; } | und…`
- **Summary**: Writes an entity's 4x4 column-major world matrix directly into `out[offset..offset+16]` with zero heap allocation.
