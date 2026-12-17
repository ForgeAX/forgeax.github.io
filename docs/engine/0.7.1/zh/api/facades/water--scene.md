# @forgeax/engine/water/scene

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 25 个导出

```ts
import { ... } from '@forgeax/engine/water/scene';
```

## 导出符号

### acceptWaterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, generation: number) => Result<boolean, WaterError>`

### installWaterRenderWorld

- **类型**: `function`
- **签名**: `(world: World, assets: AssetRegistry) => ReceivedWorldSystems`
- **说明**: A render World that receives authored water components by replication owns its own water system: the same reconcile as the Scene plugin's, run by the receiver after each applied delta.

### invalidateWaterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, zoneGeneration: number) => Result<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly Wat…`

### publishWaterRiverBake

- **类型**: `function`
- **签名**: `(world: World, guid: string, bodyGeneration: number, grid: WaterBakedQueryGrid, normalTextureHandle: AssetHandle<"texture">) => Result<void, AssetError | WaterError>`
- **说明**: Publish a decoded /2 pair while Runtime holds its exact normal Asset version through admission.

### registryWaterMaterialReference

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, guid: string) => WaterMaterialResolution`
- **说明**: Resolve admitted material references through the Registry's owned asset closure.

### WATER_SCENE_STATUS_RESOURCE

- **类型**: `resource`
- **签名**: `Resource<WaterSceneStatus>`

### WaterBuoyancy

- **类型**: `system`
- **签名**: `SystemSet`

### WaterBuoyancyCompletion

- **类型**: `system`
- **签名**: `SystemSet`

### WaterContactProbes

- **类型**: `system`
- **签名**: `SystemSet`

### waterSceneBuildMeshView

- **类型**: `function`
- **签名**: `(world: World, zoneEntity: number, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`

### waterSceneBuildMeshViews

- **类型**: `function`
- **签名**: `(world: World, view: WaterMeshViewInput) => readonly WaterZoneMeshPublication[]`

### WaterSceneDependencyFailure

- **类型**: `type`
- **签名**: `type WaterSceneDependencyFailure = Readonly<{ guid: string; kind: string; code: string; expected: string; hint: string; detail?: unknown; }>`

### waterSceneMeshView

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`

### waterScenePlugin

- **类型**: `function`
- **签名**: `(options?: WaterScenePluginOptions) => Plugin`

### WaterSceneReconcile

- **类型**: `system`
- **签名**: `SystemSet`

### waterSceneRiverBakeNormalTexture

- **类型**: `function`
- **签名**: `(world: World, entity: number) => WaterSceneRiverBakeNormalTexture | undefined`

### WaterSceneRiverBakeNormalTexture

- **类型**: `type`
- **签名**: `type WaterSceneRiverBakeNormalTexture = Readonly<{ guid: string; handle: AssetHandle<'texture'>; revision: number; texture: TextureAsset; }>`

### waterSceneSnapshot

- **类型**: `function`
- **签名**: `(world: World, entity: number) => WaterBodySnapshot | undefined`

### WaterSceneStatus

- **类型**: `type`
- **签名**: `type WaterSceneStatus = { duplicateZoneAssetGuids: readonly string[]; invalidBodyTransforms: readonly string[]; invalidZoneTransforms: readonly string[]; invalidExclusionTransforms: readonly string[]…`

### waterSceneWaterInfoGeometry

- **类型**: `function`
- **签名**: `(world: World, entity: number) => WaterSceneWaterInfoGeometry | undefined`

### WaterSceneWaterInfoGeometry

- **类型**: `type`
- **签名**: `type WaterSceneWaterInfoGeometry = Readonly<{ bodyEntity: number; bodyGuid: string; sourceAssetGuid: string; bodyTransformM: readonly number[]; geometryGeneration: number; geometryReceipt: NonNullabl…`

### WaterSceneWaterInfoMesh

- **类型**: `type`
- **签名**: `type WaterSceneWaterInfoMesh = Readonly<{ guid: string; version: string; mesh: MeshAsset }>`

### waterSceneWaterSurfaceSource

- **类型**: `function`
- **签名**: `(world: World, bodyGuid: string, source: "live" | "baked", sourceRecipeGuid?: string) => WaterSurfaceSourceDescriptor | undefined`

### waterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string) => ResultErr<WaterError> | ResultOk<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly W…`
- **说明**: Zone-owned Landscape input state for WaterInfo ground capture.

### waterSceneZoneSnapshot

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string) => Readonly<{ guid: string; sourceRevision: number; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneSource; }> | undefined`
