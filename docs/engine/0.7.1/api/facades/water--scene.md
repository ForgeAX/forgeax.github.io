# @forgeax/engine/water/scene

> ForgeAX Engine 0.7.1 · Tier: `game` · 25 exports

```ts
import { ... } from '@forgeax/engine/water/scene';
```

## Exports

### acceptWaterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, generation: number) => Result<boolean, WaterError>`

### installWaterRenderWorld

- **Kind**: `function`
- **Signature**: `(world: World, assets: AssetRegistry) => ReceivedWorldSystems`
- **Summary**: A render World that receives authored water components by replication owns its own water system: the same reconcile as the Scene plugin's, run by the receiver after each applied delta.

### invalidateWaterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, zoneGeneration: number) => Result<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly Wat…`

### publishWaterRiverBake

- **Kind**: `function`
- **Signature**: `(world: World, guid: string, bodyGeneration: number, grid: WaterBakedQueryGrid, normalTextureHandle: AssetHandle<"texture">) => Result<void, AssetError | WaterError>`
- **Summary**: Publish a decoded /2 pair while Runtime holds its exact normal Asset version through admission.

### registryWaterMaterialReference

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, guid: string) => WaterMaterialResolution`
- **Summary**: Resolve admitted material references through the Registry's owned asset closure.

### WATER_SCENE_STATUS_RESOURCE

- **Kind**: `resource`
- **Signature**: `Resource<WaterSceneStatus>`

### WaterBuoyancy

- **Kind**: `system`
- **Signature**: `SystemSet`

### WaterBuoyancyCompletion

- **Kind**: `system`
- **Signature**: `SystemSet`

### WaterContactProbes

- **Kind**: `system`
- **Signature**: `SystemSet`

### waterSceneBuildMeshView

- **Kind**: `function`
- **Signature**: `(world: World, zoneEntity: number, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`

### waterSceneBuildMeshViews

- **Kind**: `function`
- **Signature**: `(world: World, view: WaterMeshViewInput) => readonly WaterZoneMeshPublication[]`

### WaterSceneDependencyFailure

- **Kind**: `type`
- **Signature**: `type WaterSceneDependencyFailure = Readonly<{ guid: string; kind: string; code: string; expected: string; hint: string; detail?: unknown; }>`

### waterSceneMeshView

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`

### waterScenePlugin

- **Kind**: `function`
- **Signature**: `(options?: WaterScenePluginOptions) => Plugin`

### WaterSceneReconcile

- **Kind**: `system`
- **Signature**: `SystemSet`

### waterSceneRiverBakeNormalTexture

- **Kind**: `function`
- **Signature**: `(world: World, entity: number) => WaterSceneRiverBakeNormalTexture | undefined`

### WaterSceneRiverBakeNormalTexture

- **Kind**: `type`
- **Signature**: `type WaterSceneRiverBakeNormalTexture = Readonly<{ guid: string; handle: AssetHandle<'texture'>; revision: number; texture: TextureAsset; }>`

### waterSceneSnapshot

- **Kind**: `function`
- **Signature**: `(world: World, entity: number) => WaterBodySnapshot | undefined`

### WaterSceneStatus

- **Kind**: `type`
- **Signature**: `type WaterSceneStatus = { duplicateZoneAssetGuids: readonly string[]; invalidBodyTransforms: readonly string[]; invalidZoneTransforms: readonly string[]; invalidExclusionTransforms: readonly string[]…`

### waterSceneWaterInfoGeometry

- **Kind**: `function`
- **Signature**: `(world: World, entity: number) => WaterSceneWaterInfoGeometry | undefined`

### WaterSceneWaterInfoGeometry

- **Kind**: `type`
- **Signature**: `type WaterSceneWaterInfoGeometry = Readonly<{ bodyEntity: number; bodyGuid: string; sourceAssetGuid: string; bodyTransformM: readonly number[]; geometryGeneration: number; geometryReceipt: NonNullabl…`

### WaterSceneWaterInfoMesh

- **Kind**: `type`
- **Signature**: `type WaterSceneWaterInfoMesh = Readonly<{ guid: string; version: string; mesh: MeshAsset }>`

### waterSceneWaterSurfaceSource

- **Kind**: `function`
- **Signature**: `(world: World, bodyGuid: string, source: "live" | "baked", sourceRecipeGuid?: string) => WaterSurfaceSourceDescriptor | undefined`

### waterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string) => ResultErr<WaterError> | ResultOk<Readonly<{ readonly zoneGuid: string; readonly zoneGeneration: number; readonly generation: number; readonly providers: readonly W…`
- **Summary**: Zone-owned Landscape input state for WaterInfo ground capture.

### waterSceneZoneSnapshot

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string) => Readonly<{ guid: string; sourceRevision: number; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneSource; }> | undefined`
