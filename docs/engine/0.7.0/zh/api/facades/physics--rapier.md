# @forgeax/engine/physics/rapier

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 10 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/physics/rapier';
```

## 导出符号

### createNativeRapierLoader

- **类型**: `function`
- **签名**: `<M>(label: string, loadBinding: () => Promise<{ initialize(host: PhysicsWasmHost): Promise<M>; }>) => { initialize(host: PhysicsWasmHost): Promise<M | PhysicsError>; load(): Promise<M | PhysicsError>…`

### definePhysicsStepSystem

- **类型**: `function`
- **签名**: `(name: string, after: System<readonly []>, simulationSet: SystemSet, runIf: (world: World) => boolean, getWorld: (world: World) => { step(dt: number): void; } | undefined) => System<readonly []>`

### PHYSICS_DT_MAX

- **类型**: `const`
- **签名**: `0.1`
- **说明**: dt upper bound (plan-strategy D-4): skip step if dt exceeds this.

### PhysicsRigidBodyConfig

- **类型**: `interface`
- **签名**: `interface PhysicsRigidBodyConfig { type; mass; linearDamping; angularDamping; gravityScale; ccdEnabled; canSleep?; lockRotation?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `number` |
| `mass` | 是 | `number` |
| `linearDamping` | 是 | `number` |
| `angularDamping` | 是 | `number` |
| `gravityScale` | 是 | `number` |
| `ccdEnabled` | 是 | `number` |
| `canSleep` | 否 | `boolean` |
| `lockRotation` | 否 | `boolean` |
| `translationAxes` | 否 | `number` |
| `rotationAxes` | 否 | `number` |
| `additionalSolverIterations` | 否 | `number` |

### rapierBodyTypeFromString

- **类型**: `function`
- **签名**: `(rapier: RapierBodyTypes, type: RigidBodyType) => number`

### rapierBodyTypeToString

- **类型**: `function`
- **签名**: `(rapier: RapierBodyTypes, type: number) => RigidBodyType`

### RapierCharacterControllers

- **类型**: `class`
- **签名**: `class RapierCharacterControllers { create(), configure(), reconcile(), removeFrom(), clear(), states() }`
- **说明**: The world is supplied at use time because worker snapshot acceptance replaces the native world.

### registerRapierSystems

- **类型**: `function`
- **签名**: `(world: World, physicsSet: SystemSet, registerComponents: (world: World) => () => void, systems: readonly System<readonly []>[], getWorld: (world: World) => { setMoveContext(world: World, transform: …`

### requireCharacterBody

- **类型**: `function`
- **签名**: `<B extends { numColliders(): number; bodyType(): number; }>(entity: number, body: B | null | undefined, rapier: RapierBodyTypes) => B`

### STATIC_RIGID_BODY_DEFAULTS

- **类型**: `const`
- **签名**: `PhysicsRigidBodyConfig`
