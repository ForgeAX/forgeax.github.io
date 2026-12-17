# @forgeax/engine/render/kernel

> ForgeAX Engine 0.7.0 · Tier: `game` · 19 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/kernel';
```

## Exports

### AdaptedRenderFeatureRuntime

- **Kind**: `interface`
- **Signature**: `interface AdaptedRenderFeatureRuntime { identity; stage; kernelFeature; prepareForFrame; notifySubmitted; dispose }`

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `stage` | yes | `KernelRenderFeatureStage` |
| `kernelFeature` | yes | `KernelRenderFeature<KernelStandardPipelineFrame>` |
| `prepareForFrame` | yes | `(world: World, frameNumber: number, width: number, height: number) => boolean` |
| `notifySubmitted` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### adaptRenderFeatureToKernel

- **Kind**: `function`
- **Signature**: `<FrameData>(feature: RenderFeature<FrameData>, assets: KernelAssetApi, hdrFormat: GPUTextureFormat) => AdaptedRenderFeatureRuntime`
- **Summary**: Adapts a declarative `@forgeax/engine-render` `RenderFeature<FrameData>` (using `fullscreen-program` declarations, per-frame `frameParams`, and placement stages) into a `KernelRenderFeature<KernelStan

### createEcsSceneSource

- **Kind**: `function`
- **Signature**: `(renderer: KernelStandardSceneRenderer, options?: EcsSceneSourceOptions) => Result<EcsSceneSource, KernelError>`

### createKernelRenderHost

- **Kind**: `function`
- **Signature**: `(kernel: RenderKernelExecutionTarget, options?: KernelRenderHostOptions) => Result<KernelRenderHost, KernelError>`

### createKernelRenderHostFromRenderer

- **Kind**: `function`
- **Signature**: `(renderer: KernelStandardSceneRenderer, options?: KernelRenderHostAttachOptions) => Result<KernelRenderHost, KernelError>`

### EcsSceneSource

- **Kind**: `class`
- **Signature**: `class EcsSceneSource { create(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setSkinPalette(), extractView(), sync() }`
- **Summary**: Incremental ECS frontend backed by an isolated `KernelSceneSource` partition.

### EcsSceneSourceOptions

- **Kind**: `interface`
- **Signature**: `interface EcsSceneSourceOptions { namespace?; resolveSkin? }`

| Member | Required | Type |
|---|---|---|
| `namespace` | no | `string \| undefined` |
| `resolveSkin` | no | `\| ((entity: EntityHandle, world: World) => EcsSceneSourceSkinBinding \| undefined) \| undefined` |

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
- **Signature**: `interface EcsSceneSourceSyncOptions { lights?; elapsedSeconds?; deltaSeconds? }`

| Member | Required | Type |
|---|---|---|
| `lights` | no | `readonly KernelStandardLightInput[] \| undefined` |
| `elapsedSeconds` | no | `number \| undefined` |
| `deltaSeconds` | no | `number \| undefined` |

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
- **Signature**: `type ExtractedKernelWorldView = Omit<KernelStandardFrameInput, 'objects'>`

### extractWorldToKernelFrame

- **Kind**: `function`
- **Signature**: `(world: World, options: ExtractWorldToKernelOptions) => KernelStandardFrameInput`
- **Summary**: Extracts a complete, immutable `KernelStandardFrameInput` from an ECS `World` using canonical `@forgeax/engine-render` and `@forgeax/engine-scene` components.

### ExtractWorldToKernelOptions

- **Kind**: `interface`
- **Signature**: `interface ExtractWorldToKernelOptions { width; height; skybox?; readbackTicketId?; userData?; defaultClearColor? }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `skybox` | no | `KernelStandardSkyboxInput \| undefined` |
| `readbackTicketId` | no | `number \| undefined` |
| `userData` | no | `unknown` |
| `defaultClearColor` | no | `readonly [number, number, number, number] \| undefined` |

### extractWorldViewToKernel

- **Kind**: `function`
- **Signature**: `(world: World, options: ExtractWorldToKernelOptions) => ExtractedKernelWorldView`
- **Summary**: Extracts only the O(1) camera/environment/fog and O(lights) light list from an ECS `World`, without scanning renderable scene entities (used alongside incremental `EcsSceneSource`).

### KernelRenderHost

- **Kind**: `class`
- **Signature**: `class KernelRenderHost { create(), fromRenderer(), registerMesh(), registerTexture(), registerMaterial(), registerCustomShader(), setSkinPalette(), setSkinJoints() }`

### KernelRenderHostAttachOptions

- **Kind**: `interface`
- **Signature**: `interface KernelRenderHostAttachOptions { namespace?; resolveSkin?; hdrFormat? }`

| Member | Required | Type |
|---|---|---|
| `namespace` | no | `string \| undefined` |
| `resolveSkin` | no | `EcsSceneSourceOptions['resolveSkin']` |
| `hdrFormat` | no | `GPUTextureFormat \| undefined` |

### KernelRenderHostOptions

- **Kind**: `interface`
- **Signature**: `interface KernelRenderHostOptions { sceneSourceNamespace?; resolveSkin? }`

| Member | Required | Type |
|---|---|---|
| `sceneSourceNamespace` | no | `string \| undefined` |
| `resolveSkin` | no | `EcsSceneSourceOptions['resolveSkin']` |

### KernelRenderWorldOptions

- **Kind**: `interface`
- **Signature**: `interface KernelRenderWorldOptions { width; height; skybox?; readbackTicketId?; userData?; deltaSeconds?; elapsedSeconds?; mrtGBuffer?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `skybox` | no | `KernelStandardSkyboxInput \| undefined` |
| `readbackTicketId` | no | `number \| undefined` |
| `userData` | no | `unknown` |
| `deltaSeconds` | no | `number \| undefined` |
| `elapsedSeconds` | no | `number \| undefined` |
| `mrtGBuffer` | no | `boolean \| undefined` |
| `gbufferNormalMode` | no | `'view' \| 'view-packed' \| 'world' \| undefined` |
| `extraLights` | no | `\| readonly KernelStandardLightInput[] \| undefined` |

### writePoseMatrixAt

- **Kind**: `function`
- **Signature**: `(gt: { readonly world?: Float32Array | ArrayLike<number> | undefined; } | undefined, t: { readonly pos: ArrayLike<number>; readonly quat: ArrayLike<number>; readonly scale: ArrayLike<number>; } | und…`
- **Summary**: Writes an entity's 4x4 column-major world matrix directly into `out[offset..offset+16]` with zero heap allocation.
