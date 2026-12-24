# @forgeax/engine/render/kernel

> ForgeAX Engine 0.7.2 · Tier: `game` · 21 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/kernel';
```

## Exports

### AdaptedRenderFeatureRuntime

- **Kind**: `type`
- **Signature**: `type AdaptedRenderFeatureRuntime = K.AdaptedRenderFeatureRuntime<World>`

### adaptRenderFeatureToKernel

- **Kind**: `function`
- **Signature**: `<TFrame = unknown>(feature: RenderFeature<TFrame>, assets: K.KernelAssetApi & Partial<K.KernelOwnedAssetApi>, hdrFormat: GPUTextureFormat, options?: K.AdaptRenderFeatureOptions) => AdaptedRenderFeatu…`

### buildKernelVerticesFromMeshAsset

- **Kind**: `function`
- **Signature**: `(mesh: T.MeshAsset, uvChannel?: "uv" | "uv1", options?: { readonly preferTangentFrame32?: boolean | undefined; readonly includeSplitStreams?: boolean | undefined; }) => { readonly vertices: Float32Ar…`

### createEcsSceneSource

- **Kind**: `function`
- **Signature**: `(renderer: K.KernelStandardSceneRenderer, options?: EcsSceneSourceOptions) => K.Result<EcsSceneBridge<World>, K.KernelError>`

### createKernelRenderHost

- **Kind**: `const`
- **Signature**: `(kernel: K.RenderKernelExecutionTarget, options?: KernelRenderHostOptions) => K.Result<KernelRenderHost, K.KernelError>`

### CreateKernelWater

- **Kind**: `type`
- **Signature**: `type CreateKernelWater = (host: KernelWaterHost) => KernelWater`

### EcsEnvSync

- **Kind**: `class`
- **Signature**: `class EcsEnvSync`

### EcsMeshSyncStats

- **Kind**: `interface`
- **Signature**: `interface EcsMeshSyncStats { incrementalUpdates; fullUploads; unchangedChecks; packedVertexBytes; uploadedVertexBytes; uploadedIndexBytes; rangeWriteCount; lastFallbackReason }`

| Member | Required | Type |
|---|---|---|
| `incrementalUpdates` | yes | `number` |
| `fullUploads` | yes | `number` |
| `unchangedChecks` | yes | `number` |
| `packedVertexBytes` | yes | `number` |
| `uploadedVertexBytes` | yes | `number` |
| `uploadedIndexBytes` | yes | `number` |
| `rangeWriteCount` | yes | `number` |
| `lastFallbackReason` | yes | `MeshSyncFallbackReason \| undefined` |

### EcsSceneSource

- **Kind**: `class`
- **Signature**: `class EcsSceneBridge { setStreamingDevice(), emitMaterialAdmissionError(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setGpuVertexMeshOverride(), prepareEntityResources() }`

### extractWorldToKernelFrame

- **Kind**: `function`
- **Signature**: `(world: World, options: ExtractWorldToKernelOptions) => K.KernelStandardFrameInput`

### extractWorldViewToKernel

- **Kind**: `function`
- **Signature**: `(world: World, options: ExtractWorldToKernelOptions, selection?: K.EcsSkylightSelection) => ExtractedKernelWorldView`

### kernelObjectTint

- **Kind**: `function`
- **Signature**: `(tint: ArrayLike<number> | undefined) => KernelObjectTint | undefined`

### KernelObjectTint

- **Kind**: `type`
- **Signature**: `type KernelObjectTint = readonly [number, number, number, number]`

### KernelRenderHost

- **Kind**: `class`
- **Signature**: `class KernelRenderHost { create(), fromRenderer(), setAtmosphereAerialQuality(), getAtmosphereAerialQuality(), getAutowireAtmosphereAerial(), enableAtmosphereSky(), getFeatureDiagnostics(), installRenderFeature() }`

### KernelRenderHostOptions

- **Kind**: `type`
- **Signature**: `type KernelRenderHostOptions = K.KernelStandardRendererOptions & HostSyncOpts & { readonly sceneSourceNamespace?: string | undefined }`

### KernelRenderWorldOptions

- **Kind**: `type`
- **Signature**: `type KernelRenderWorldOptions = K.KernelRenderWorldBaseOptions & { readonly excludedEntities?: ReadonlySet<EntityHandle> | undefined; readonly cameraEntity?: EntityHandle | undefined; readonly displa…`

### KernelWater

- **Kind**: `interface`
- **Signature**: `interface KernelWater { hasSurfaces; syncFeatures; syncDraws; syncOpaqueDepth; bodyWaves; readbacks; submitted; diagnostics, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `hasSurfaces` | yes | `boolean` |
| `syncFeatures` | yes | `(world: World, frame: KernelWaterFrame) => void` |
| `syncDraws` | yes | `(world: World, elapsedSeconds: number, upserts: K.KernelStandardRenderObjectInpu…) => void` |
| `syncOpaqueDepth` | yes | `(width: number, height: number) => void` |
| `bodyWaves` | yes | `(bodyEntity: number) => \| readonly { readonly directionXZ: readonly [number, number…` |
| `readbacks` | yes | `() => readonly K.KernelStandardExtraReadback[]` |
| `submitted` | yes | `(frame: KernelWaterFrame) => void` |
| `diagnostics` | yes | `() => readonly Pick<RenderFeatureDiagnostics, 'identity' \| 'statu…` |
| `clear` | yes | `() => void` |

### KernelWaterFrame

- **Kind**: `interface`
- **Signature**: `interface KernelWaterFrame { frameNumber; elapsedSeconds; deltaSeconds; displayView; cameraPosition }`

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

| Member | Required | Type |
|---|---|---|
| `source` | yes | `K.KernelSceneSource` |
| `assets` | yes | `K.KernelAssetApi & K.KernelOwnedAssetApi` |
| `supportsScene4Bgl` | yes | `boolean` |
| `maxStorageBuffersPerShaderStage` | yes | `number \| undefined` |
| `capabilities` | yes | `() => HostFeatureCapabilityFlags` |
| `registerFeature` | yes | `(created: K.Result<F, K.KernelError>) => K.Result<F, K.KernelError>` |
| `setFeatureEnabled` | yes | `(name: string, enabled: boolean) => boolean` |
| `readbackTicket` | yes | `(ticketId: number) => Promise<K.Result<K.KernelReadbackResult, K.KernelError>>` |
| `assetTexture` | yes | `(world: World, guid: string) => K.TextureId \| undefined` |
| `sceneTexture` | yes | `(key: string) => K.TextureId \| undefined` |
| `opaqueDepthTexture` | yes | `(width: number, height: number) => K.TextureId \| undefined` |

### resolveCanonicalVertexLayouts

- **Kind**: `function`
- **Signature**: `(name: string, lanes?: number) => readonly GPUVertexBufferLayout[]`

### writePoseMatrixAt

- **Kind**: `const`
- **Signature**: `(gt: { readonly world?: Float32Array | ArrayLike<number>; } | undefined, t: Readonly<Record<"pos" | "quat" | "scale", ArrayLike<number>>> | undefined, out: Float32Array, o?: number) => void`
