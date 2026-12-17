# @forgeax/engine/animation

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 73 个导出

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation';
```

## 导出符号

### advanceAnimationPlayer

- **类型**: `function`
- **签名**: `(world: World, dt: number) => void`
- **说明**: Advance all AnimationPlayer components by dt, blend N active clips, and write one Transform per joint.

### AdvanceAnimationPlayer

- **类型**: `system`
- **签名**: `System<readonly []>`

### AnimatedBy

- **类型**: `const`
- **签名**: `Component<"AnimatedBy", { player: "entity"; }>`

### AnimationAssetError

- **类型**: `class`
- **签名**: `class AnimationAssetError`
- **说明**: Structured failure at the animation consumer boundary.

### AnimationAssetErrorCode

- **类型**: `type`
- **签名**: `type AnimationAssetErrorCode = | 'animation-asset-not-found' | 'animation-asset-stale' | 'animation-asset-kind-mismatch'`
- **说明**: Closed animation-domain failure codes for durable GUID projection.

### AnimationAssetErrorDetail

- **类型**: `interface`
- **签名**: `interface AnimationAssetErrorDetail { guid; expectedKind; actualKind?; lookupCode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `expectedKind` | 是 | `string` |
| `actualKind` | 否 | `string` |
| `lookupCode` | 是 | `string` |

### AnimationBindingError

- **类型**: `class`
- **签名**: `class AnimationBindingError`

### AnimationBindingErrorCode

- **类型**: `type`
- **签名**: `type AnimationBindingErrorCode = keyof AnimationErrorDetails`

### AnimationBlendError

- **类型**: `class`
- **签名**: `class AnimationBlendError`
- **说明**: Input failures leave the caller's weights, player clocks and pose untouched.

### AnimationBlendErrorCode

- **类型**: `type`
- **签名**: `type AnimationBlendErrorCode = keyof AnimationBlendErrorDetails`

### AnimationBlendFailure

- **类型**: `type`
- **签名**: `type AnimationBlendFailure = { [Code in AnimationBlendErrorCode]: AnimationBlendError<Code>; }[AnimationBlendErrorCode]`

### animationClipContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<AnimationClip, "animation-clip">`

### AnimationDiagnostic

- **类型**: `interface`
- **签名**: `interface AnimationDiagnostic { code; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `AnimationDiagnosticCode` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<AnimationDiagnosticDetail>` |

### AnimationDiagnosticCode

- **类型**: `type`
- **签名**: `type AnimationDiagnosticCode = (typeof DIAGNOSTIC_CODES)[keyof typeof DIAGNOSTIC_CODES]`

### AnimationDiagnosticDetail

- **类型**: `interface`
- **签名**: `interface AnimationDiagnosticDetail { player; clip; channel; targetId; reason; target?; property?; binding?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `player` | 是 | `number` |
| `clip` | 是 | `number` |
| `channel` | 是 | `number` |
| `targetId` | 是 | `string` |
| `reason` | 是 | `keyof typeof DIAGNOSTIC_CODES` |
| `target` | 否 | `number` |
| `property` | 否 | `AnimationChannel['property']` |
| `binding` | 否 | `string` |
| `cause` | 否 | `string` |
| `expectedWeightCount` | 否 | `number` |
| `actualWeightCount` | 否 | `number` |

### AnimationDiagnosticListener

- **类型**: `type`
- **签名**: `type AnimationDiagnosticListener = ( world: World, diagnostic: Readonly<AnimationDiagnostic>, ) => void`

### AnimationError

- **类型**: `type`
- **签名**: `type AnimationError = { [Code in AnimationBindingErrorCode]: AnimationBindingError<Code>; }[AnimationBindingErrorCode]`
- **说明**: Discriminated public failure union; detail narrows with code.

### animationGraphContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<AnimationGraph, "animation-graph">`

### AnimationGraphEvaluation

- **类型**: `system`
- **签名**: `SystemSet`

### animationGraphNodeChildren

- **类型**: `function`
- **签名**: `(node: AnimationGraphNode) => readonly number[]`

### AnimationGraphNodeRef

- **类型**: `type`
- **签名**: `type AnimationGraphNodeRef = number & { readonly __animationGraphNodeRef: unique symbol; }`

### AnimationMask

- **类型**: `interface`
- **签名**: `interface AnimationMask { defaultWeight; targets }`
- **说明**: Reusable per-target influence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `defaultWeight` | 是 | `number` |
| `targets` | 是 | `readonly { readonly targetId: AnimationTargetIdValue; readonly weight: number; }[]` |

### AnimationPlayback

- **类型**: `system`
- **签名**: `SystemSet`

### AnimationPlaybackError

- **类型**: `class`
- **签名**: `class AnimationPlaybackError`

### AnimationPlaybackErrorCode

- **类型**: `type`
- **签名**: `type AnimationPlaybackErrorCode = keyof PlaybackErrorDetails`

### AnimationPlaybackFailure

- **类型**: `type`
- **签名**: `type AnimationPlaybackFailure = { [Code in AnimationPlaybackErrorCode]: AnimationPlaybackError<Code>; }[AnimationPlaybackErrorCode]`

### AnimationPlaybackOptions

- **类型**: `interface`
- **签名**: `interface AnimationPlaybackOptions { cadence? }`
- **说明**: Serializable assembly choice; World remains the sole clock.

| 成员 | 必填 | 类型 |
|---|---|---|
| `cadence` | 否 | `'update' \| 'fixed'` |

### AnimationPlayer

- **类型**: `component`
- **签名**: `Component<"AnimationPlayer", { readonly clips: "array<asset<animation-clip>>"; readonly times: "array<f64>"; readonly weights: "array<f32>"; readonly speeds: "array<f32>"; readonly masks: "array<shar…`

### animationPlugin

- **类型**: `function`
- **签名**: `(options?: AnimationPlaybackOptions) => Plugin`
- **说明**: Install animation against the World's native asset owner and schedule.

### AnimationRootMotion

- **类型**: `component`
- **签名**: `Component<"AnimationRootMotion", { readonly targetId: "string"; readonly position: "array<f32, 3>"; readonly rotation: "array<f32, 4>"; readonly accumulatedPosition: "array<f32, 3>"; readonly accumul…`
- **说明**: Opt-in extraction; ordinary movement/physics owns applying the local delta.

### AnimationSet

- **类型**: `system`
- **签名**: `SystemSet`
- **说明**: The animation owner groups its installed simulation work.

### AnimationTargetId

- **类型**: `component`
- **签名**: `Component<"AnimationTargetId", { readonly value: "string"; }>`

### AnimationTargets

- **类型**: `const`
- **签名**: `RelationshipTargetComponent<Component<"AnimationTargets", { targets: "array<entity>"; }>>`

### AnimationTimelineAction

- **类型**: `type`
- **签名**: `type AnimationTimelineAction = | { readonly kind: 'method'; readonly name: string; readonly args: readonly (number | string | boolean | null)[]; } | { readonly kind: 'audio'; readonly clip: string | …`
- **说明**: Realm-neutral timeline commands.

### AnimationTimelineEvent

- **类型**: `interface`
- **签名**: `interface AnimationTimelineEvent { player; clip; slot; key; cycle; direction; fraction }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `player` | 是 | `number` |
| `clip` | 是 | `number` |
| `slot` | 是 | `number` |
| `key` | 是 | `number` |
| `cycle` | 是 | `number` |
| `direction` | 是 | `1 \| -1` |
| `fraction` | 是 | `number` |

### AnimationTimelineKey

- **类型**: `interface`
- **签名**: `interface AnimationTimelineKey { time; targetId; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `time` | 是 | `number` |
| `targetId` | 是 | `AnimationTargetIdValue` |
| `action` | 是 | `AnimationTimelineAction` |

### bindAnimationTargets

- **类型**: `function`
- **签名**: `(world: World, player: EntityHandle, targets: readonly EntityHandle[]) => Result<void, BindAnimationTargetsError>`

### BindAnimationTargetsErrorCode

- **类型**: `type`
- **签名**: `type BindAnimationTargetsErrorCode = | 'animation-target-player-invalid' | 'animation-target-invalid' | 'animation-target-outside-player-root' | 'animation-target-name-missing' | 'animation-target-id…`

### bindComponentProperty

- **类型**: `function`
- **签名**: `(world: World, player: EntityHandle, target: AnimationTargetIdValue, name: string, options: { readonly entity: EntityHandle; readonly component: Component; readonly field: string; readonly quaternion…`
- **说明**: The schema and World.set own the value and change evidence, never a snapshot mutation.

### bindObjectProperty

- **类型**: `function`
- **签名**: `(world: World, player: EntityHandle, target: AnimationTargetIdValue, name: string, options: { readonly object: object; readonly path: readonly (string | number)[]; readonly quaternion?: boolean; }) =…`
- **说明**: Compile a property path once.

### BlendSpace1D

- **类型**: `interface`
- **签名**: `interface BlendSpace1D { sampleCount; sample }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sampleCount` | 是 | `number` |
| `sample` | 是 | `(weights: Float32Array, position: number) => Result<void, SpaceError>` |

### BlendSpace2D

- **类型**: `interface`
- **签名**: `interface BlendSpace2D { sampleCount; sample }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sampleCount` | 是 | `number` |
| `sample` | 是 | `(weights: Float32Array, x: number, y: number) => Result<void, SpaceError>` |

### BlendSpace2DOptions

- **类型**: `interface`
- **签名**: `interface BlendSpace2DOptions { points; triangles }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `points` | 是 | `readonly (readonly [number, number])[]` |
| `triangles` | 是 | `readonly (readonly [number, number, number])[]` |

### createBlendSpace1D

- **类型**: `function`
- **签名**: `(samples: readonly number[]) => Result<BlendSpace1D, SpaceError>`
- **说明**: Compile a bounded, copied sample layout; only the nearest two samples contribute.

### createBlendSpace2D

- **类型**: `function`
- **签名**: `(options: BlendSpace2DOptions) => Result<BlendSpace2D, SpaceError>`
- **说明**: Compile explicit topology once, preserving sample order and either winding.

### createIKSolver

- **类型**: `function`
- **签名**: `(world: World, options: { readonly joints: readonly EntityHandle[]; readonly maxIterations?: number; readonly tolerance?: number; readonly maxAngle?: number; readonly limits?: readonly IKJointLimit[]…`
- **说明**: Compile a contiguous root-to-effector chain; reread its current local pose on every solve.

### createSkeletonRetargeter

- **类型**: `function`
- **签名**: `(world: World, options: SkeletonRetargetOptions) => Result<SkeletonRetargeter, AnimationError>`
- **说明**: Capture both reference poses before playback; map explicit joint pairs rather than names.

### defineAnimationGraph

- **类型**: `function`
- **签名**: `(build: (builder: AnimationGraphBuilder) => AnimationGraphNodeRef) => Result<AnimationGraph, AnimationGraphError>`
- **说明**: Construct and topology-validate an {@link AnimationGraph}.

### defineAnimationMask

- **类型**: `function`
- **签名**: `(targets: AnimationMask["targets"], defaultWeight?: number) => Result<AnimationMask, MaskError>`
- **说明**: Snapshot reusable mask data.

### deriveAnimationTargetId

- **类型**: `function`
- **签名**: `(path: readonly string[]) => AnimationTargetIdValue`

### describeAnimationGraph

- **类型**: `function`
- **签名**: `(graph: AnimationGraph) => AnimationGraphDescription`
- **说明**: Enumerate a validated {@link AnimationGraph}'s nodes, topology, root, and static weights.

### drainAnimationEvents

- **类型**: `function`
- **签名**: `(world: World, player: number) => readonly AnimationTimelineEvent[]`
- **说明**: Consume after advanceAnimationPlayer.

### evaluateAnimationGraph

- **类型**: `function`
- **签名**: `(world: World, dt: number) => void`
- **说明**: Evaluate every graph-carrying AnimationPlayer for one frame into derived N-slot columns.

### EvaluateAnimationGraph

- **类型**: `system`
- **签名**: `System<readonly []>`

### IKJointLimit

- **类型**: `interface`
- **签名**: `interface IKJointLimit { joint; min; max }`
- **说明**: Intrinsic XYZ radians relative to the compiled local reference rotation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `joint` | 是 | `EntityHandle` |
| `min` | 是 | `Vec3Like` |
| `max` | 是 | `Vec3Like` |

### IKOptions

- **类型**: `interface`
- **签名**: `interface IKOptions { weight?; pole? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `weight` | 否 | `number` |
| `pole` | 否 | `Vec3Like` |

### IKResult

- **类型**: `interface`
- **签名**: `interface IKResult { error; reached; iterations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `error` | 是 | `number` |
| `reached` | 是 | `boolean` |
| `iterations` | 是 | `number` |

### IKSolver

- **类型**: `interface`
- **签名**: `interface IKSolver { solve }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `solve` | 是 | `(target: Vec3Like, options?: IKOptions) => Result<IKResult, AnimationError>` |

### isAnimationTargetId

- **类型**: `function`
- **签名**: `(value: unknown) => value is AnimationTargetIdValue`

### registerAdvanceAnimationPlayer

- **类型**: `function`
- **签名**: `(world: World, schedule?: ScheduleToken) => () => void`
- **说明**: Register `advanceAnimationPlayer` into the ECS schedule before `propagateTransforms`.

### resolveAnimationAsset

- **类型**: `function`
- **签名**: `<T extends Asset>(world: World, reference: string | number, expectedKind: T["kind"]) => Result<ResolvedAnimationAsset<T>, AnimationAssetError>`
- **说明**: Resolve directly through the World asset owner; resolving grants no producer hold.

### retargetAnimationClip

- **类型**: `function`
- **签名**: `(world: World, options: SkeletonRetargetOptions & { readonly clip: AnimationClip; readonly fps: number; }) => Result<AnimationClip, AnimationError>`
- **说明**: Bake an ordinary clip without changing any World pose, player clock or asset.

### serializeAnimationGraph

- **类型**: `function`
- **签名**: `(graph: AnimationGraph, resolveClipGuid?: ClipGuidResolver) => SerializedAnimationGraph | undefined`
- **说明**: Serialize an {@link AnimationGraph} POD into a pack payload + deduped clip GUID refs.

### SkeletalMotionCapture

- **类型**: `system`
- **签名**: `SystemSet`

### SkeletalMotionCompose

- **类型**: `system`
- **签名**: `SystemSet`

### SkeletalMotionPrepare

- **类型**: `system`
- **签名**: `SystemSet`

### SkeletalMotionResource

- **类型**: `resource`
- **签名**: `Resource<MotionOwner>`

### SkeletalMotionRestore

- **类型**: `system`
- **签名**: `SystemSet`

### SkeletonRetargeter

- **类型**: `interface`
- **签名**: `interface SkeletonRetargeter { retarget }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `retarget` | 是 | `(weight?: number) => Result<void, AnimationError>` |

### SkeletonRetargetOptions

- **类型**: `interface`
- **签名**: `interface SkeletonRetargetOptions { pairs; rootTranslationScale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pairs` | 是 | `readonly { readonly source: EntityHandle; readonly target: EntityHandle }[]` |
| `rootTranslationScale` | 否 | `number` |

### SplineIKRestore

- **类型**: `system`
- **签名**: `SystemSet`

### SplineIKSolve

- **类型**: `system`
- **签名**: `SystemSet`

### subscribeAnimationDiagnostics

- **类型**: `function`
- **签名**: `(listener: AnimationDiagnosticListener) => () => void`
- **说明**: Observe unique channel-level diagnostic facts for editor/runtime projection.
