# @forgeax/engine/water/scene

> ForgeAX Engine 0.7.2 · Tier: `game` · 24 exports

```ts
import { ... } from '@forgeax/engine/water/scene';
```

## Exports

### acceptWaterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, groundGeneration: number) => Result<boolean, WaterError>`

### inspectWaterScene

- **Kind**: `function`
- **Signature**: `(world: World, options?: WaterSceneInspectOptions) => WaterSceneInspection`

### installWaterRenderWorld

- **Kind**: `function`
- **Signature**: `(world: World, assets: AssetRegistry) => ReceivedWorldSystems`

### invalidateWaterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, zoneGeneration: number) => Result<unknown, WaterError>`

### registryWaterMaterialReference

- **Kind**: `function`
- **Signature**: `(assets: AssetRegistry, guid: string) => WaterMaterialResolution`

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
- **Signature**: `(world: World, zoneGuid: string, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`

### waterSceneBuildMeshViews

- **Kind**: `function`
- **Signature**: `(world: World, view: WaterMeshViewInput) => readonly WaterZoneMeshPublication[]`

### WaterSceneCollisionReconcile

- **Kind**: `system`
- **Signature**: `SystemSet`

### WaterSceneDependencyFailure

- **Kind**: `type`
- **Signature**: `type WaterSceneDependencyFailure = Readonly<{ guid: string; kind: string; code: string; expected: string; hint: string; detail?: unknown; }>`

### WaterSceneInspection

- **Kind**: `type`
- **Signature**: `type WaterSceneInspection = { readonly admitted: boolean; readonly zones: readonly { readonly zoneId: string; readonly extentM: readonly [number, number]; readonly renderTargetResolution: readonly [n…`

### WaterSceneInspectOptions

- **Kind**: `interface`
- **Signature**: `interface WaterSceneInspectOptions { viewId? }`

| Member | Required | Type |
|---|---|---|
| `viewId` | no | `string` |

### WaterSceneIssue

- **Kind**: `type`
- **Signature**: `type WaterSceneIssue = { readonly code: string; readonly severity: 'error' | 'warning'; readonly subjectId: string | null; readonly message: string; }`

### waterSceneMeshView

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`

### waterScenePlugin

- **Kind**: `function`
- **Signature**: `(options?: WaterScenePluginOptions) => Plugin`

### WaterScenePluginOptions

- **Kind**: `interface`
- **Signature**: `interface WaterScenePluginOptions { fluidImpulses? }`

| Member | Required | Type |
|---|---|---|
| `fluidImpulses` | no | `'publish'` |

### WaterSceneReconcile

- **Kind**: `system`
- **Signature**: `SystemSet`

### waterSceneSnapshot

- **Kind**: `function`
- **Signature**: `(world: World, entity: number) => WaterBodySnapshot | undefined`

### WaterSceneStatus

- **Kind**: `type`
- **Signature**: `type WaterSceneStatus = { duplicateZoneAssetGuids: readonly string[]; invalidBodyTransforms: readonly string[]; invalidZoneTransforms: readonly string[]; invalidExclusionTransforms: readonly string[]…`

### waterSceneZoneGround

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string) => Readonly<{ zoneGuid: string; zoneGeneration: number; generation: number; providers: readonly WaterZoneTerrainProviderInput[]; dirty: boolean; }> | undefined`

### waterSceneZoneSnapshot

- **Kind**: `function`
- **Signature**: `(world: World, zoneGuid: string) => Readonly<{ guid: string; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneAsset; }> | undefined`
