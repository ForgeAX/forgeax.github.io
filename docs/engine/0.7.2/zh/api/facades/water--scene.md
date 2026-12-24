# @forgeax/engine/water/scene

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 24 个导出

```ts
import { ... } from '@forgeax/engine/water/scene';
```

## 导出符号

### acceptWaterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, groundGeneration: number) => Result<boolean, WaterError>`

### inspectWaterScene

- **类型**: `function`
- **签名**: `(world: World, options?: WaterSceneInspectOptions) => WaterSceneInspection`

### installWaterRenderWorld

- **类型**: `function`
- **签名**: `(world: World, assets: AssetRegistry) => ReceivedWorldSystems`

### invalidateWaterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, zoneGeneration: number) => Result<unknown, WaterError>`

### registryWaterMaterialReference

- **类型**: `function`
- **签名**: `(assets: AssetRegistry, guid: string) => WaterMaterialResolution`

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
- **签名**: `(world: World, zoneGuid: string, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`

### waterSceneBuildMeshViews

- **类型**: `function`
- **签名**: `(world: World, view: WaterMeshViewInput) => readonly WaterZoneMeshPublication[]`

### WaterSceneCollisionReconcile

- **类型**: `system`
- **签名**: `SystemSet`

### WaterSceneDependencyFailure

- **类型**: `type`
- **签名**: `type WaterSceneDependencyFailure = Readonly<{ guid: string; kind: string; code: string; expected: string; hint: string; detail?: unknown; }>`

### WaterSceneInspection

- **类型**: `type`
- **签名**: `type WaterSceneInspection = { readonly admitted: boolean; readonly zones: readonly { readonly zoneId: string; readonly extentM: readonly [number, number]; readonly renderTargetResolution: readonly [n…`

### WaterSceneInspectOptions

- **类型**: `interface`
- **签名**: `interface WaterSceneInspectOptions { viewId? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `viewId` | 否 | `string` |

### WaterSceneIssue

- **类型**: `type`
- **签名**: `type WaterSceneIssue = { readonly code: string; readonly severity: 'error' | 'warning'; readonly subjectId: string | null; readonly message: string; }`

### waterSceneMeshView

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`

### waterScenePlugin

- **类型**: `function`
- **签名**: `(options?: WaterScenePluginOptions) => Plugin`

### WaterScenePluginOptions

- **类型**: `interface`
- **签名**: `interface WaterScenePluginOptions { fluidImpulses? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fluidImpulses` | 否 | `'publish'` |

### WaterSceneReconcile

- **类型**: `system`
- **签名**: `SystemSet`

### waterSceneSnapshot

- **类型**: `function`
- **签名**: `(world: World, entity: number) => WaterBodySnapshot | undefined`

### WaterSceneStatus

- **类型**: `type`
- **签名**: `type WaterSceneStatus = { duplicateZoneAssetGuids: readonly string[]; invalidBodyTransforms: readonly string[]; invalidZoneTransforms: readonly string[]; invalidExclusionTransforms: readonly string[]…`

### waterSceneZoneGround

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string) => Readonly<{ zoneGuid: string; zoneGeneration: number; generation: number; providers: readonly WaterZoneTerrainProviderInput[]; dirty: boolean; }> | undefined`

### waterSceneZoneSnapshot

- **类型**: `function`
- **签名**: `(world: World, zoneGuid: string) => Readonly<{ guid: string; generation: number; worldMatrixM: readonly number[]; asset: WaterZoneAsset; }> | undefined`
