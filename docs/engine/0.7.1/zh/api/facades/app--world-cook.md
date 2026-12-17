# @forgeax/engine/app/world-cook

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 6 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/world-cook';
```

## 导出符号

### cookWorld

- **类型**: `function`
- **签名**: `(input: WorldCookInput) => Result<WorldCookOutput, WorldCookError>`
- **说明**: Cooks one authored Scene into a streamed world: a static Scene and an object Scene per grid cell, a Scene that stays loaded, collision-only meshes for colliders wider than a cell, a cell per authored 

### WORLD_OBJECT_COMPONENT

- **类型**: `const`
- **签名**: `"WorldObject"`
- **说明**: Name of the component that marks an entity as a gameplay object of the world.

### WorldCookError

- **类型**: `class`
- **签名**: `class WorldCookError`

### WorldCookErrorCode

- **类型**: `type`
- **签名**: `type WorldCookErrorCode = | 'world-cook-invalid-input' | 'world-cook-unresolved-asset' | 'world-cook-limit'`

### WorldCookInput

- **类型**: `interface`
- **签名**: `interface WorldCookInput { packageId; name?; scene; resolve; cellSize; maxLevel?; detail; proxies?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `string` |
| `name` | 否 | `string` |
| `scene` | 是 | `SceneAsset` |
| `resolve` | 是 | `ResolveAsset` |
| `cellSize` | 是 | `number` |
| `maxLevel` | 否 | `number` |
| `detail` | 是 | `{ readonly activeRadius: number; readonly preparedRadius: number; readonly hysteresis?: number; }` |
| `proxies` | 否 | `{ readonly activeRadius: number; readonly preparedRadius: number; readonly hysteresis?: number; rea…` |
| `persistent` | 否 | `(key: string, entity: SceneEntity) => boolean` |
| `entityReferences` | 否 | `readonly string[]` |
| `limits` | 否 | `{ readonly cellBytes?: number; readonly cellEntities?: number }` |

### WorldCookOutput

- **类型**: `interface`
- **签名**: `interface WorldCookOutput { outputs; world; guid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputs` | 是 | `Readonly<Record<string, Asset>>` |
| `world` | 是 | `WorldAsset` |
| `guid` | 是 | `string` |
