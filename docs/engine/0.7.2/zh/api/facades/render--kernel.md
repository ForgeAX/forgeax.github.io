# @forgeax/engine/render/kernel

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 21 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/kernel';
```

## 导出符号

### AdaptedRenderFeatureRuntime

- **类型**: `type`
- **签名**: `type AdaptedRenderFeatureRuntime = K.AdaptedRenderFeatureRuntime<World>`

### adaptRenderFeatureToKernel

- **类型**: `function`
- **签名**: `<TFrame = unknown>(feature: RenderFeature<TFrame>, assets: K.KernelAssetApi & Partial<K.KernelOwnedAssetApi>, hdrFormat: GPUTextureFormat, options?: K.AdaptRenderFeatureOptions) => AdaptedRenderFeatu…`

### buildKernelVerticesFromMeshAsset

- **类型**: `function`
- **签名**: `(mesh: T.MeshAsset, uvChannel?: "uv" | "uv1", options?: { readonly preferTangentFrame32?: boolean | undefined; readonly includeSplitStreams?: boolean | undefined; }) => { readonly vertices: Float32Ar…`

### createEcsSceneSource

- **类型**: `function`
- **签名**: `(renderer: K.KernelStandardSceneRenderer, options?: EcsSceneSourceOptions) => K.Result<EcsSceneBridge<World>, K.KernelError>`

### createKernelRenderHost

- **类型**: `const`
- **签名**: `(kernel: K.RenderKernelExecutionTarget, options?: KernelRenderHostOptions) => K.Result<KernelRenderHost, K.KernelError>`

### CreateKernelWater

- **类型**: `type`
- **签名**: `type CreateKernelWater = (host: KernelWaterHost) => KernelWater`

### EcsEnvSync

- **类型**: `class`
- **签名**: `class EcsEnvSync`

### EcsMeshSyncStats

- **类型**: `interface`
- **签名**: `interface EcsMeshSyncStats { incrementalUpdates; fullUploads; unchangedChecks; packedVertexBytes; uploadedVertexBytes; uploadedIndexBytes; rangeWriteCount; lastFallbackReason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `incrementalUpdates` | 是 | `number` |
| `fullUploads` | 是 | `number` |
| `unchangedChecks` | 是 | `number` |
| `packedVertexBytes` | 是 | `number` |
| `uploadedVertexBytes` | 是 | `number` |
| `uploadedIndexBytes` | 是 | `number` |
| `rangeWriteCount` | 是 | `number` |
| `lastFallbackReason` | 是 | `MeshSyncFallbackReason \| undefined` |

### EcsSceneSource

- **类型**: `class`
- **签名**: `class EcsSceneBridge { setStreamingDevice(), emitMaterialAdmissionError(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setGpuVertexMeshOverride(), prepareEntityResources() }`

### extractWorldToKernelFrame

- **类型**: `function`
- **签名**: `(world: World, options: ExtractWorldToKernelOptions) => K.KernelStandardFrameInput`

### extractWorldViewToKernel

- **类型**: `function`
- **签名**: `(world: World, options: ExtractWorldToKernelOptions, selection?: K.EcsSkylightSelection) => ExtractedKernelWorldView`

### kernelObjectTint

- **类型**: `function`
- **签名**: `(tint: ArrayLike<number> | undefined) => KernelObjectTint | undefined`

### KernelObjectTint

- **类型**: `type`
- **签名**: `type KernelObjectTint = readonly [number, number, number, number]`

### KernelRenderHost

- **类型**: `class`
- **签名**: `class KernelRenderHost { create(), fromRenderer(), setAtmosphereAerialQuality(), getAtmosphereAerialQuality(), getAutowireAtmosphereAerial(), enableAtmosphereSky(), getFeatureDiagnostics(), installRenderFeature() }`

### KernelRenderHostOptions

- **类型**: `type`
- **签名**: `type KernelRenderHostOptions = K.KernelStandardRendererOptions & HostSyncOpts & { readonly sceneSourceNamespace?: string | undefined }`

### KernelRenderWorldOptions

- **类型**: `type`
- **签名**: `type KernelRenderWorldOptions = K.KernelRenderWorldBaseOptions & { readonly excludedEntities?: ReadonlySet<EntityHandle> | undefined; readonly cameraEntity?: EntityHandle | undefined; readonly displa…`

### KernelWater

- **类型**: `interface`
- **签名**: `interface KernelWater { hasSurfaces; syncFeatures; syncDraws; syncOpaqueDepth; bodyWaves; readbacks; submitted; diagnostics, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hasSurfaces` | 是 | `boolean` |
| `syncFeatures` | 是 | `(world: World, frame: KernelWaterFrame) => void` |
| `syncDraws` | 是 | `(world: World, elapsedSeconds: number, upserts: K.KernelStandardRenderObjectInpu…) => void` |
| `syncOpaqueDepth` | 是 | `(width: number, height: number) => void` |
| `bodyWaves` | 是 | `(bodyEntity: number) => \| readonly { readonly directionXZ: readonly [number, number…` |
| `readbacks` | 是 | `() => readonly K.KernelStandardExtraReadback[]` |
| `submitted` | 是 | `(frame: KernelWaterFrame) => void` |
| `diagnostics` | 是 | `() => readonly Pick<RenderFeatureDiagnostics, 'identity' \| 'statu…` |
| `clear` | 是 | `() => void` |

### KernelWaterFrame

- **类型**: `interface`
- **签名**: `interface KernelWaterFrame { frameNumber; elapsedSeconds; deltaSeconds; displayView; cameraPosition }`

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

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `K.KernelSceneSource` |
| `assets` | 是 | `K.KernelAssetApi & K.KernelOwnedAssetApi` |
| `supportsScene4Bgl` | 是 | `boolean` |
| `maxStorageBuffersPerShaderStage` | 是 | `number \| undefined` |
| `capabilities` | 是 | `() => HostFeatureCapabilityFlags` |
| `registerFeature` | 是 | `(created: K.Result<F, K.KernelError>) => K.Result<F, K.KernelError>` |
| `setFeatureEnabled` | 是 | `(name: string, enabled: boolean) => boolean` |
| `readbackTicket` | 是 | `(ticketId: number) => Promise<K.Result<K.KernelReadbackResult, K.KernelError>>` |
| `assetTexture` | 是 | `(world: World, guid: string) => K.TextureId \| undefined` |
| `sceneTexture` | 是 | `(key: string) => K.TextureId \| undefined` |
| `opaqueDepthTexture` | 是 | `(width: number, height: number) => K.TextureId \| undefined` |

### resolveCanonicalVertexLayouts

- **类型**: `function`
- **签名**: `(name: string, lanes?: number) => readonly GPUVertexBufferLayout[]`

### writePoseMatrixAt

- **类型**: `const`
- **签名**: `(gt: { readonly world?: Float32Array | ArrayLike<number>; } | undefined, t: Readonly<Record<"pos" | "quat" | "scale", ArrayLike<number>>> | undefined, out: Float32Array, o?: number) => void`
