# @forgeax/engine/physics/rapier

> ForgeAX Engine 0.7.0 · Tier: `game` · 10 exports

Physics component schemas, resource contracts, and backend-neutral plugin lifetime.

```ts
import { ... } from '@forgeax/engine/physics/rapier';
```

## Exports

### createNativeRapierLoader

- **Kind**: `function`
- **Signature**: `<M>(label: string, loadBinding: () => Promise<{ initialize(host: PhysicsWasmHost): Promise<M>; }>) => { initialize(host: PhysicsWasmHost): Promise<M | PhysicsError>; load(): Promise<M | PhysicsError>…`

### definePhysicsStepSystem

- **Kind**: `function`
- **Signature**: `(name: string, after: System<readonly []>, simulationSet: SystemSet, runIf: (world: World) => boolean, getWorld: (world: World) => { step(dt: number): void; } | undefined) => System<readonly []>`

### PHYSICS_DT_MAX

- **Kind**: `const`
- **Signature**: `0.1`
- **Summary**: dt upper bound (plan-strategy D-4): skip step if dt exceeds this.

### PhysicsRigidBodyConfig

- **Kind**: `interface`
- **Signature**: `interface PhysicsRigidBodyConfig { type; mass; linearDamping; angularDamping; gravityScale; ccdEnabled; canSleep?; lockRotation?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `type` | yes | `number` |
| `mass` | yes | `number` |
| `linearDamping` | yes | `number` |
| `angularDamping` | yes | `number` |
| `gravityScale` | yes | `number` |
| `ccdEnabled` | yes | `number` |
| `canSleep` | no | `boolean` |
| `lockRotation` | no | `boolean` |
| `translationAxes` | no | `number` |
| `rotationAxes` | no | `number` |
| `additionalSolverIterations` | no | `number` |

### rapierBodyTypeFromString

- **Kind**: `function`
- **Signature**: `(rapier: RapierBodyTypes, type: RigidBodyType) => number`

### rapierBodyTypeToString

- **Kind**: `function`
- **Signature**: `(rapier: RapierBodyTypes, type: number) => RigidBodyType`

### RapierCharacterControllers

- **Kind**: `class`
- **Signature**: `class RapierCharacterControllers { create(), configure(), reconcile(), removeFrom(), clear(), states() }`
- **Summary**: The world is supplied at use time because worker snapshot acceptance replaces the native world.

### registerRapierSystems

- **Kind**: `function`
- **Signature**: `(world: World, physicsSet: SystemSet, registerComponents: (world: World) => () => void, systems: readonly System<readonly []>[], getWorld: (world: World) => { setMoveContext(world: World, transform: …`

### requireCharacterBody

- **Kind**: `function`
- **Signature**: `<B extends { numColliders(): number; bodyType(): number; }>(entity: number, body: B | null | undefined, rapier: RapierBodyTypes) => B`

### STATIC_RIGID_BODY_DEFAULTS

- **Kind**: `const`
- **Signature**: `PhysicsRigidBodyConfig`
