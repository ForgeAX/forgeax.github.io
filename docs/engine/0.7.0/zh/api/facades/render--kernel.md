# @forgeax/engine/render/kernel

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 19 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/kernel';
```

## 导出符号

### AdaptedRenderFeatureRuntime

- **类型**: `interface`
- **签名**: `interface AdaptedRenderFeatureRuntime { identity; stage; kernelFeature; prepareForFrame; notifySubmitted; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `stage` | 是 | `KernelRenderFeatureStage` |
| `kernelFeature` | 是 | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `prepareForFrame` | 是 | `(world: World, frameNumber: number, width: number, height: number) => boolean` |
| `notifySubmitted` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### adaptRenderFeatureToKernel

- **类型**: `function`
- **签名**: `<FrameData>(feature: RenderFeature<FrameData>, assets: KernelAssetApi, hdrFormat: GPUTextureFormat) => AdaptedRenderFeatureRuntime`
- **说明**: Adapts a declarative `@forgeax/engine-render` `RenderFeature<FrameData>` (using `fullscreen-program` declarations, per-frame `frameParams`, and placement stages) into a `KernelRenderFeature<KernelStan

### createEcsSceneSource

- **类型**: `function`
- **签名**: `(renderer: KernelStandardSceneRenderer, options?: EcsSceneSourceOptions) => Result<EcsSceneSource, KernelError>`

### createKernelRenderHost

- **类型**: `function`
- **签名**: `(kernel: RenderKernelExecutionTarget, options?: KernelRenderHostOptions) => Result<KernelRenderHost, KernelError>`

### createKernelRenderHostFromRenderer

- **类型**: `function`
- **签名**: `(renderer: KernelStandardSceneRenderer, options?: KernelRenderHostAttachOptions) => Result<KernelRenderHost, KernelError>`

### EcsSceneSource

- **类型**: `class`
- **签名**: `class EcsSceneSource { create(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setSkinPalette(), extractView(), sync() }`
- **说明**: Incremental ECS frontend backed by an isolated `KernelSceneSource` partition.

### EcsSceneSourceOptions

- **类型**: `interface`
- **签名**: `interface EcsSceneSourceOptions { namespace?; resolveSkin? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `namespace` | 否 | `string \| undefined` |
| `resolveSkin` | 否 | `\| ((entity: EntityHandle, world: World) => EcsSceneSourceSkinBinding \| undefined) \| undefined` |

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
- **签名**: `interface EcsSceneSourceSyncOptions { lights?; elapsedSeconds?; deltaSeconds? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `lights` | 否 | `readonly KernelStandardLightInput[] \| undefined` |
| `elapsedSeconds` | 否 | `number \| undefined` |
| `deltaSeconds` | 否 | `number \| undefined` |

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
- **签名**: `type ExtractedKernelWorldView = Omit<KernelStandardFrameInput, 'objects'>`

### extractWorldToKernelFrame

- **类型**: `function`
- **签名**: `(world: World, options: ExtractWorldToKernelOptions) => KernelStandardFrameInput`
- **说明**: Extracts a complete, immutable `KernelStandardFrameInput` from an ECS `World` using canonical `@forgeax/engine-render` and `@forgeax/engine-scene` components.

### ExtractWorldToKernelOptions

- **类型**: `interface`
- **签名**: `interface ExtractWorldToKernelOptions { width; height; skybox?; readbackTicketId?; userData?; defaultClearColor? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `skybox` | 否 | `KernelStandardSkyboxInput \| undefined` |
| `readbackTicketId` | 否 | `number \| undefined` |
| `userData` | 否 | `unknown` |
| `defaultClearColor` | 否 | `readonly [number, number, number, number] \| undefined` |

### extractWorldViewToKernel

- **类型**: `function`
- **签名**: `(world: World, options: ExtractWorldToKernelOptions) => ExtractedKernelWorldView`
- **说明**: Extracts only the O(1) camera/environment/fog and O(lights) light list from an ECS `World`, without scanning renderable scene entities (used alongside incremental `EcsSceneSource`).

### KernelRenderHost

- **类型**: `class`
- **签名**: `class KernelRenderHost { create(), fromRenderer(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setSkinPalette(), setSkinJoints() }`

### KernelRenderHostAttachOptions

- **类型**: `interface`
- **签名**: `interface KernelRenderHostAttachOptions { namespace?; resolveSkin?; hdrFormat? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `namespace` | 否 | `string \| undefined` |
| `resolveSkin` | 否 | `EcsSceneSourceOptions['resolveSkin']` |
| `hdrFormat` | 否 | `GPUTextureFormat \| undefined` |

### KernelRenderHostOptions

- **类型**: `interface`
- **签名**: `interface KernelRenderHostOptions { sceneSourceNamespace?; resolveSkin? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneSourceNamespace` | 否 | `string \| undefined` |
| `resolveSkin` | 否 | `EcsSceneSourceOptions['resolveSkin']` |

### KernelRenderWorldOptions

- **类型**: `interface`
- **签名**: `interface KernelRenderWorldOptions { width; height; skybox?; readbackTicketId?; userData?; deltaSeconds?; elapsedSeconds?; mrtGBuffer?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `skybox` | 否 | `KernelStandardSkyboxInput \| undefined` |
| `readbackTicketId` | 否 | `number \| undefined` |
| `userData` | 否 | `unknown` |
| `deltaSeconds` | 否 | `number \| undefined` |
| `elapsedSeconds` | 否 | `number \| undefined` |
| `mrtGBuffer` | 否 | `boolean \| undefined` |
| `gbufferNormalMode` | 否 | `'view' \| 'view-packed' \| 'world' \| undefined` |
| `extraLights` | 否 | `\| readonly KernelStandardLightInput[] \| undefined` |

### writePoseMatrixAt

- **类型**: `function`
- **签名**: `(gt: { readonly world?: Float32Array | ArrayLike<number> | undefined; } | undefined, t: { readonly pos: ArrayLike<number>; readonly quat: ArrayLike<number>; readonly scale: ArrayLike<number>; } | und…`
- **说明**: Writes an entity's 4x4 column-major world matrix directly into `out[offset..offset+16]` with zero heap allocation.
