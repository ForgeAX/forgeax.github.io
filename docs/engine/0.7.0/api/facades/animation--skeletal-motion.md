# @forgeax/engine/animation/skeletal-motion

> ForgeAX Engine 0.7.0 · Tier: `game` · 17 exports

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation/skeletal-motion';
```

## Exports

### bindSkeletalMotion

- **Kind**: `function`
- **Signature**: `(world: World, player: EntityHandle, definition: SkeletalMotionDefinition) => Result<SkeletalMotionBinding, SkeletalMotionFailure>`

### CAPTURE_SKELETAL_MOTION_BASE

- **Kind**: `const`
- **Signature**: `"captureSkeletalMotionBase"`

### COMPOSE_SKELETAL_MOTION

- **Kind**: `const`
- **Signature**: `"composeSkeletalMotion"`

### PhysicalBone

- **Kind**: `interface`
- **Signature**: `interface PhysicalBone { target; offset; rotation; mass; additionalSolverIterations?; shape; collisionGroups? }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `AnimationTargetIdValue` |
| `offset` | yes | `PhysicsVector` |
| `rotation` | yes | `PhysicsQuaternion` |
| `mass` | yes | `number` |
| `additionalSolverIterations` | no | `number` |
| `shape` | yes | `\| { readonly kind: 'capsule'; readonly radius: number; readonly halfHeight: number } \| { readonly k…` |
| `collisionGroups` | no | `number` |

### PhysicalBoneJoint

- **Kind**: `interface`
- **Signature**: `interface PhysicalBoneJoint { bodyA; bodyB; anchorA; anchorB; axisA; axisB; limits }`

| Member | Required | Type |
|---|---|---|
| `bodyA` | yes | `number` |
| `bodyB` | yes | `number` |
| `anchorA` | yes | `PhysicsVector` |
| `anchorB` | yes | `PhysicsVector` |
| `axisA` | yes | `PhysicsVector` |
| `axisB` | yes | `PhysicsVector` |
| `limits` | yes | `readonly [number, number]` |

### PREPARE_SKELETAL_MOTION_JOINTS

- **Kind**: `const`
- **Signature**: `"prepareSkeletalMotionJoints"`

### RESTORE_SKELETAL_MOTION_BASE

- **Kind**: `const`
- **Signature**: `"restoreSkeletalMotionBase"`

### SkeletalMotionBinding

- **Kind**: `interface`
- **Signature**: `interface SkeletalMotionBinding { status; failure; fixedSteps; bodyEntities; writerEntities; springEvidence; simulate; setPhysicsWeight, … (+3) }`
- **Summary**: One player lease owns simulation state, bodies and the final local pose commit.

| Member | Required | Type |
|---|---|---|
| `status` | yes | `'bound' \| 'waiting-physics' \| 'active' \| 'failed' \| 'disposed'` |
| `failure` | yes | `SkeletalMotionFailure \| undefined` |
| `fixedSteps` | yes | `number` |
| `bodyEntities` | yes | `readonly EntityHandle[]` |
| `writerEntities` | yes | `readonly EntityHandle[]` |
| `springEvidence` | yes | `readonly { readonly lengthError: number; readonly penetration: number; }[]` |
| `simulate` | yes | `(targets: readonly AnimationTargetIdValue[]) => Result<void, SkeletalMotionFailure>` |
| `setPhysicsWeight` | yes | `(weight: number) => Result<void, SkeletalMotionFailure>` |
| `setSpringWeight` | yes | `(index: number, weight: number) => Result<void, SkeletalMotionFailure>` |
| `reset` | yes | `() => void` |
| `dispose` | yes | `() => void` |

### SkeletalMotionDefinition

- **Kind**: `interface`
- **Signature**: `interface SkeletalMotionDefinition { springs?; physical? }`
- **Summary**: Save as ordinary PluginAsset configuration alongside an authored Scene rig.

| Member | Required | Type |
|---|---|---|
| `springs` | no | `readonly SpringBoneChain[]` |
| `physical` | no | `{ readonly bones: readonly PhysicalBone[]; readonly joints: readonly PhysicalBoneJoint[]; }` |

### SkeletalMotionError

- **Kind**: `class`
- **Signature**: `class SkeletalMotionError`

### SkeletalMotionErrorCode

- **Kind**: `type`
- **Signature**: `type SkeletalMotionErrorCode = keyof MotionErrorDetails`

### SkeletalMotionFailure

- **Kind**: `type`
- **Signature**: `type SkeletalMotionFailure = { [Code in SkeletalMotionErrorCode]: SkeletalMotionError<Code>; }[SkeletalMotionErrorCode]`

### skeletalMotionPlugin

- **Kind**: `function`
- **Signature**: `(options?: { readonly physics?: boolean; }) => Plugin`
- **Summary**: Install once in the same realm as fixed animation, Scene and optional Physics.

### SkeletalMotionResource

- **Kind**: `resource`
- **Signature**: `Resource<MotionOwner>`

### skeletalMotionWriterEntities

- **Kind**: `function`
- **Signature**: `(world: World) => readonly EntityHandle[]`
- **Summary**: Current World-local Scene writers, including zero-weight and waiting-physics bindings.

### SpringBoneChain

- **Kind**: `interface`
- **Signature**: `interface SpringBoneChain { targets; stiffness; damping; gravity; radius; maxAngle; collisions?; iterations? }`

| Member | Required | Type |
|---|---|---|
| `targets` | yes | `readonly AnimationTargetIdValue[]` |
| `stiffness` | yes | `number` |
| `damping` | yes | `number` |
| `gravity` | yes | `PhysicsVector` |
| `radius` | yes | `number` |
| `maxAngle` | yes | `number` |
| `collisions` | no | `readonly { readonly target: AnimationTargetIdValue; readonly center: PhysicsVector; readonly radius…` |
| `iterations` | no | `number` |

### validateSkeletalMotionDefinition

- **Kind**: `function`
- **Signature**: `(input: SkeletalMotionDefinition) => Result<void, SkeletalMotionFailure>`
- **Summary**: Runtime admission also protects plain JSON callers, before entities or writes exist.
