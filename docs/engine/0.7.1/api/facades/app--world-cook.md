# @forgeax/engine/app/world-cook

> ForgeAX Engine 0.7.1 · Tier: `game` · 6 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/world-cook';
```

## Exports

### cookWorld

- **Kind**: `function`
- **Signature**: `(input: WorldCookInput) => Result<WorldCookOutput, WorldCookError>`
- **Summary**: Cooks one authored Scene into a streamed world: a static Scene and an object Scene per grid cell, a Scene that stays loaded, collision-only meshes for colliders wider than a cell, a cell per authored 

### WORLD_OBJECT_COMPONENT

- **Kind**: `const`
- **Signature**: `"WorldObject"`
- **Summary**: Name of the component that marks an entity as a gameplay object of the world.

### WorldCookError

- **Kind**: `class`
- **Signature**: `class WorldCookError`

### WorldCookErrorCode

- **Kind**: `type`
- **Signature**: `type WorldCookErrorCode = | 'world-cook-invalid-input' | 'world-cook-unresolved-asset' | 'world-cook-limit'`

### WorldCookInput

- **Kind**: `interface`
- **Signature**: `interface WorldCookInput { packageId; name?; scene; resolve; cellSize; maxLevel?; detail; proxies?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `string` |
| `name` | no | `string` |
| `scene` | yes | `SceneAsset` |
| `resolve` | yes | `ResolveAsset` |
| `cellSize` | yes | `number` |
| `maxLevel` | no | `number` |
| `detail` | yes | `{ readonly activeRadius: number; readonly preparedRadius: number; readonly hysteresis?: number; }` |
| `proxies` | no | `{ readonly activeRadius: number; readonly preparedRadius: number; readonly hysteresis?: number; rea…` |
| `persistent` | no | `(key: string, entity: SceneEntity) => boolean` |
| `entityReferences` | no | `readonly string[]` |
| `limits` | no | `{ readonly cellBytes?: number; readonly cellEntities?: number }` |

### WorldCookOutput

- **Kind**: `interface`
- **Signature**: `interface WorldCookOutput { outputs; world; guid }`

| Member | Required | Type |
|---|---|---|
| `outputs` | yes | `Readonly<Record<string, Asset>>` |
| `world` | yes | `WorldAsset` |
| `guid` | yes | `string` |
