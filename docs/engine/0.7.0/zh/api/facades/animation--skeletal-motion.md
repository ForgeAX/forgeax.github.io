# @forgeax/engine/animation/skeletal-motion

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 17 个导出

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation/skeletal-motion';
```

## 导出符号

### bindSkeletalMotion

- **类型**: `function`
- **签名**: `(world: World, player: EntityHandle, definition: SkeletalMotionDefinition) => Result<SkeletalMotionBinding, SkeletalMotionFailure>`

### CAPTURE_SKELETAL_MOTION_BASE

- **类型**: `const`
- **签名**: `"captureSkeletalMotionBase"`

### COMPOSE_SKELETAL_MOTION

- **类型**: `const`
- **签名**: `"composeSkeletalMotion"`

### PhysicalBone

- **类型**: `interface`
- **签名**: `interface PhysicalBone { target; offset; rotation; mass; additionalSolverIterations?; shape; collisionGroups? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `AnimationTargetIdValue` |
| `offset` | 是 | `PhysicsVector` |
| `rotation` | 是 | `PhysicsQuaternion` |
| `mass` | 是 | `number` |
| `additionalSolverIterations` | 否 | `number` |
| `shape` | 是 | `\| { readonly kind: 'capsule'; readonly radius: number; readonly halfHeight: number } \| { readonly k…` |
| `collisionGroups` | 否 | `number` |

### PhysicalBoneJoint

- **类型**: `interface`
- **签名**: `interface PhysicalBoneJoint { bodyA; bodyB; anchorA; anchorB; axisA; axisB; limits }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bodyA` | 是 | `number` |
| `bodyB` | 是 | `number` |
| `anchorA` | 是 | `PhysicsVector` |
| `anchorB` | 是 | `PhysicsVector` |
| `axisA` | 是 | `PhysicsVector` |
| `axisB` | 是 | `PhysicsVector` |
| `limits` | 是 | `readonly [number, number]` |

### PREPARE_SKELETAL_MOTION_JOINTS

- **类型**: `const`
- **签名**: `"prepareSkeletalMotionJoints"`

### RESTORE_SKELETAL_MOTION_BASE

- **类型**: `const`
- **签名**: `"restoreSkeletalMotionBase"`

### SkeletalMotionBinding

- **类型**: `interface`
- **签名**: `interface SkeletalMotionBinding { status; failure; fixedSteps; bodyEntities; writerEntities; springEvidence; simulate; setPhysicsWeight, … (+3) }`
- **说明**: One player lease owns simulation state, bodies and the final local pose commit.

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `'bound' \| 'waiting-physics' \| 'active' \| 'failed' \| 'disposed'` |
| `failure` | 是 | `SkeletalMotionFailure \| undefined` |
| `fixedSteps` | 是 | `number` |
| `bodyEntities` | 是 | `readonly EntityHandle[]` |
| `writerEntities` | 是 | `readonly EntityHandle[]` |
| `springEvidence` | 是 | `readonly { readonly lengthError: number; readonly penetration: number; }[]` |
| `simulate` | 是 | `(targets: readonly AnimationTargetIdValue[]) => Result<void, SkeletalMotionFailure>` |
| `setPhysicsWeight` | 是 | `(weight: number) => Result<void, SkeletalMotionFailure>` |
| `setSpringWeight` | 是 | `(index: number, weight: number) => Result<void, SkeletalMotionFailure>` |
| `reset` | 是 | `() => void` |
| `dispose` | 是 | `() => void` |

### SkeletalMotionDefinition

- **类型**: `interface`
- **签名**: `interface SkeletalMotionDefinition { springs?; physical? }`
- **说明**: Save as ordinary PluginAsset configuration alongside an authored Scene rig.

| 成员 | 必填 | 类型 |
|---|---|---|
| `springs` | 否 | `readonly SpringBoneChain[]` |
| `physical` | 否 | `{ readonly bones: readonly PhysicalBone[]; readonly joints: readonly PhysicalBoneJoint[]; }` |

### SkeletalMotionError

- **类型**: `class`
- **签名**: `class SkeletalMotionError`

### SkeletalMotionErrorCode

- **类型**: `type`
- **签名**: `type SkeletalMotionErrorCode = keyof MotionErrorDetails`

### SkeletalMotionFailure

- **类型**: `type`
- **签名**: `type SkeletalMotionFailure = { [Code in SkeletalMotionErrorCode]: SkeletalMotionError<Code>; }[SkeletalMotionErrorCode]`

### skeletalMotionPlugin

- **类型**: `function`
- **签名**: `(options?: { readonly physics?: boolean; }) => Plugin`
- **说明**: Install once in the same realm as fixed animation, Scene and optional Physics.

### SkeletalMotionResource

- **类型**: `resource`
- **签名**: `Resource<MotionOwner>`

### skeletalMotionWriterEntities

- **类型**: `function`
- **签名**: `(world: World) => readonly EntityHandle[]`
- **说明**: Current World-local Scene writers, including zero-weight and waiting-physics bindings.

### SpringBoneChain

- **类型**: `interface`
- **签名**: `interface SpringBoneChain { targets; stiffness; damping; gravity; radius; maxAngle; collisions?; iterations? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `targets` | 是 | `readonly AnimationTargetIdValue[]` |
| `stiffness` | 是 | `number` |
| `damping` | 是 | `number` |
| `gravity` | 是 | `PhysicsVector` |
| `radius` | 是 | `number` |
| `maxAngle` | 是 | `number` |
| `collisions` | 否 | `readonly { readonly target: AnimationTargetIdValue; readonly center: PhysicsVector; readonly radius…` |
| `iterations` | 否 | `number` |

### validateSkeletalMotionDefinition

- **类型**: `function`
- **签名**: `(input: SkeletalMotionDefinition) => Result<void, SkeletalMotionFailure>`
- **说明**: Runtime admission also protects plain JSON callers, before entities or writes exist.
