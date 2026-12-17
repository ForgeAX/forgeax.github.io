# @forgeax/engine/animation

> ForgeAX Engine 0.7.0 · Tier: `game` · 73 exports

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation';
```

## Exports

### advanceAnimationPlayer

- **Kind**: `function`
- **Signature**: `(world: World, dt: number) => void`
- **Summary**: Advance all AnimationPlayer components by dt, blend N active clips, and write one Transform per joint.

### AdvanceAnimationPlayer

- **Kind**: `system`
- **Signature**: `System<readonly []>`

### AnimatedBy

- **Kind**: `const`
- **Signature**: `Component<"AnimatedBy", { player: "entity"; }>`

### AnimationAssetError

- **Kind**: `class`
- **Signature**: `class AnimationAssetError`
- **Summary**: Structured failure at the animation consumer boundary.

### AnimationAssetErrorCode

- **Kind**: `type`
- **Signature**: `type AnimationAssetErrorCode = | 'animation-asset-not-found' | 'animation-asset-stale' | 'animation-asset-kind-mismatch'`
- **Summary**: Closed animation-domain failure codes for durable GUID projection.

### AnimationAssetErrorDetail

- **Kind**: `interface`
- **Signature**: `interface AnimationAssetErrorDetail { guid; expectedKind; actualKind?; lookupCode }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `expectedKind` | yes | `string` |
| `actualKind` | no | `string` |
| `lookupCode` | yes | `string` |

### AnimationBindingError

- **Kind**: `class`
- **Signature**: `class AnimationBindingError`

### AnimationBindingErrorCode

- **Kind**: `type`
- **Signature**: `type AnimationBindingErrorCode = keyof AnimationErrorDetails`

### AnimationBlendError

- **Kind**: `class`
- **Signature**: `class AnimationBlendError`
- **Summary**: Input failures leave the caller's weights, player clocks and pose untouched.

### AnimationBlendErrorCode

- **Kind**: `type`
- **Signature**: `type AnimationBlendErrorCode = keyof AnimationBlendErrorDetails`

### AnimationBlendFailure

- **Kind**: `type`
- **Signature**: `type AnimationBlendFailure = { [Code in AnimationBlendErrorCode]: AnimationBlendError<Code>; }[AnimationBlendErrorCode]`

### animationClipContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<AnimationClip, "animation-clip">`

### AnimationDiagnostic

- **Kind**: `interface`
- **Signature**: `interface AnimationDiagnostic { code; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `AnimationDiagnosticCode` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<AnimationDiagnosticDetail>` |

### AnimationDiagnosticCode

- **Kind**: `type`
- **Signature**: `type AnimationDiagnosticCode = (typeof DIAGNOSTIC_CODES)[keyof typeof DIAGNOSTIC_CODES]`

### AnimationDiagnosticDetail

- **Kind**: `interface`
- **Signature**: `interface AnimationDiagnosticDetail { player; clip; channel; targetId; reason; target?; property?; binding?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `player` | yes | `number` |
| `clip` | yes | `number` |
| `channel` | yes | `number` |
| `targetId` | yes | `string` |
| `reason` | yes | `keyof typeof DIAGNOSTIC_CODES` |
| `target` | no | `number` |
| `property` | no | `AnimationChannel['property']` |
| `binding` | no | `string` |
| `cause` | no | `string` |
| `expectedWeightCount` | no | `number` |
| `actualWeightCount` | no | `number` |

### AnimationDiagnosticListener

- **Kind**: `type`
- **Signature**: `type AnimationDiagnosticListener = ( world: World, diagnostic: Readonly<AnimationDiagnostic>, ) => void`

### AnimationError

- **Kind**: `type`
- **Signature**: `type AnimationError = { [Code in AnimationBindingErrorCode]: AnimationBindingError<Code>; }[AnimationBindingErrorCode]`
- **Summary**: Discriminated public failure union; detail narrows with code.

### animationGraphContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<AnimationGraph, "animation-graph">`

### AnimationGraphEvaluation

- **Kind**: `system`
- **Signature**: `SystemSet`

### animationGraphNodeChildren

- **Kind**: `function`
- **Signature**: `(node: AnimationGraphNode) => readonly number[]`

### AnimationGraphNodeRef

- **Kind**: `type`
- **Signature**: `type AnimationGraphNodeRef = number & { readonly __animationGraphNodeRef: unique symbol; }`

### AnimationMask

- **Kind**: `interface`
- **Signature**: `interface AnimationMask { defaultWeight; targets }`
- **Summary**: Reusable per-target influence.

| Member | Required | Type |
|---|---|---|
| `defaultWeight` | yes | `number` |
| `targets` | yes | `readonly { readonly targetId: AnimationTargetIdValue; readonly weight: number; }[]` |

### AnimationPlayback

- **Kind**: `system`
- **Signature**: `SystemSet`

### AnimationPlaybackError

- **Kind**: `class`
- **Signature**: `class AnimationPlaybackError`

### AnimationPlaybackErrorCode

- **Kind**: `type`
- **Signature**: `type AnimationPlaybackErrorCode = keyof PlaybackErrorDetails`

### AnimationPlaybackFailure

- **Kind**: `type`
- **Signature**: `type AnimationPlaybackFailure = { [Code in AnimationPlaybackErrorCode]: AnimationPlaybackError<Code>; }[AnimationPlaybackErrorCode]`

### AnimationPlaybackOptions

- **Kind**: `interface`
- **Signature**: `interface AnimationPlaybackOptions { cadence? }`
- **Summary**: Serializable assembly choice; World remains the sole clock.

| Member | Required | Type |
|---|---|---|
| `cadence` | no | `'update' \| 'fixed'` |

### AnimationPlayer

- **Kind**: `component`
- **Signature**: `Component<"AnimationPlayer", { readonly clips: "array<asset<animation-clip>>"; readonly times: "array<f64>"; readonly weights: "array<f32>"; readonly speeds: "array<f32>"; readonly masks: "array<shar…`

### animationPlugin

- **Kind**: `function`
- **Signature**: `(options?: AnimationPlaybackOptions) => Plugin`
- **Summary**: Install animation against the World's native asset owner and schedule.

### AnimationRootMotion

- **Kind**: `component`
- **Signature**: `Component<"AnimationRootMotion", { readonly targetId: "string"; readonly position: "array<f32, 3>"; readonly rotation: "array<f32, 4>"; readonly accumulatedPosition: "array<f32, 3>"; readonly accumul…`
- **Summary**: Opt-in extraction; ordinary movement/physics owns applying the local delta.

### AnimationSet

- **Kind**: `system`
- **Signature**: `SystemSet`
- **Summary**: The animation owner groups its installed simulation work.

### AnimationTargetId

- **Kind**: `component`
- **Signature**: `Component<"AnimationTargetId", { readonly value: "string"; }>`

### AnimationTargets

- **Kind**: `const`
- **Signature**: `RelationshipTargetComponent<Component<"AnimationTargets", { targets: "array<entity>"; }>>`

### AnimationTimelineAction

- **Kind**: `type`
- **Signature**: `type AnimationTimelineAction = | { readonly kind: 'method'; readonly name: string; readonly args: readonly (number | string | boolean | null)[]; } | { readonly kind: 'audio'; readonly clip: string | …`
- **Summary**: Realm-neutral timeline commands.

### AnimationTimelineEvent

- **Kind**: `interface`
- **Signature**: `interface AnimationTimelineEvent { player; clip; slot; key; cycle; direction; fraction }`

| Member | Required | Type |
|---|---|---|
| `player` | yes | `number` |
| `clip` | yes | `number` |
| `slot` | yes | `number` |
| `key` | yes | `number` |
| `cycle` | yes | `number` |
| `direction` | yes | `1 \| -1` |
| `fraction` | yes | `number` |

### AnimationTimelineKey

- **Kind**: `interface`
- **Signature**: `interface AnimationTimelineKey { time; targetId; action }`

| Member | Required | Type |
|---|---|---|
| `time` | yes | `number` |
| `targetId` | yes | `AnimationTargetIdValue` |
| `action` | yes | `AnimationTimelineAction` |

### bindAnimationTargets

- **Kind**: `function`
- **Signature**: `(world: World, player: EntityHandle, targets: readonly EntityHandle[]) => Result<void, BindAnimationTargetsError>`

### BindAnimationTargetsErrorCode

- **Kind**: `type`
- **Signature**: `type BindAnimationTargetsErrorCode = | 'animation-target-player-invalid' | 'animation-target-invalid' | 'animation-target-outside-player-root' | 'animation-target-name-missing' | 'animation-target-id…`

### bindComponentProperty

- **Kind**: `function`
- **Signature**: `(world: World, player: EntityHandle, target: AnimationTargetIdValue, name: string, options: { readonly entity: EntityHandle; readonly component: Component; readonly field: string; readonly quaternion…`
- **Summary**: The schema and World.set own the value and change evidence, never a snapshot mutation.

### bindObjectProperty

- **Kind**: `function`
- **Signature**: `(world: World, player: EntityHandle, target: AnimationTargetIdValue, name: string, options: { readonly object: object; readonly path: readonly (string | number)[]; readonly quaternion?: boolean; }) =…`
- **Summary**: Compile a property path once.

### BlendSpace1D

- **Kind**: `interface`
- **Signature**: `interface BlendSpace1D { sampleCount; sample }`

| Member | Required | Type |
|---|---|---|
| `sampleCount` | yes | `number` |
| `sample` | yes | `(weights: Float32Array, position: number) => Result<void, SpaceError>` |

### BlendSpace2D

- **Kind**: `interface`
- **Signature**: `interface BlendSpace2D { sampleCount; sample }`

| Member | Required | Type |
|---|---|---|
| `sampleCount` | yes | `number` |
| `sample` | yes | `(weights: Float32Array, x: number, y: number) => Result<void, SpaceError>` |

### BlendSpace2DOptions

- **Kind**: `interface`
- **Signature**: `interface BlendSpace2DOptions { points; triangles }`

| Member | Required | Type |
|---|---|---|
| `points` | yes | `readonly (readonly [number, number])[]` |
| `triangles` | yes | `readonly (readonly [number, number, number])[]` |

### createBlendSpace1D

- **Kind**: `function`
- **Signature**: `(samples: readonly number[]) => Result<BlendSpace1D, SpaceError>`
- **Summary**: Compile a bounded, copied sample layout; only the nearest two samples contribute.

### createBlendSpace2D

- **Kind**: `function`
- **Signature**: `(options: BlendSpace2DOptions) => Result<BlendSpace2D, SpaceError>`
- **Summary**: Compile explicit topology once, preserving sample order and either winding.

### createIKSolver

- **Kind**: `function`
- **Signature**: `(world: World, options: { readonly joints: readonly EntityHandle[]; readonly maxIterations?: number; readonly tolerance?: number; readonly maxAngle?: number; readonly limits?: readonly IKJointLimit[]…`
- **Summary**: Compile a contiguous root-to-effector chain; reread its current local pose on every solve.

### createSkeletonRetargeter

- **Kind**: `function`
- **Signature**: `(world: World, options: SkeletonRetargetOptions) => Result<SkeletonRetargeter, AnimationError>`
- **Summary**: Capture both reference poses before playback; map explicit joint pairs rather than names.

### defineAnimationGraph

- **Kind**: `function`
- **Signature**: `(build: (builder: AnimationGraphBuilder) => AnimationGraphNodeRef) => Result<AnimationGraph, AnimationGraphError>`
- **Summary**: Construct and topology-validate an {@link AnimationGraph}.

### defineAnimationMask

- **Kind**: `function`
- **Signature**: `(targets: AnimationMask["targets"], defaultWeight?: number) => Result<AnimationMask, MaskError>`
- **Summary**: Snapshot reusable mask data.

### deriveAnimationTargetId

- **Kind**: `function`
- **Signature**: `(path: readonly string[]) => AnimationTargetIdValue`

### describeAnimationGraph

- **Kind**: `function`
- **Signature**: `(graph: AnimationGraph) => AnimationGraphDescription`
- **Summary**: Enumerate a validated {@link AnimationGraph}'s nodes, topology, root, and static weights.

### drainAnimationEvents

- **Kind**: `function`
- **Signature**: `(world: World, player: number) => readonly AnimationTimelineEvent[]`
- **Summary**: Consume after advanceAnimationPlayer.

### evaluateAnimationGraph

- **Kind**: `function`
- **Signature**: `(world: World, dt: number) => void`
- **Summary**: Evaluate every graph-carrying AnimationPlayer for one frame into derived N-slot columns.

### EvaluateAnimationGraph

- **Kind**: `system`
- **Signature**: `System<readonly []>`

### IKJointLimit

- **Kind**: `interface`
- **Signature**: `interface IKJointLimit { joint; min; max }`
- **Summary**: Intrinsic XYZ radians relative to the compiled local reference rotation.

| Member | Required | Type |
|---|---|---|
| `joint` | yes | `EntityHandle` |
| `min` | yes | `Vec3Like` |
| `max` | yes | `Vec3Like` |

### IKOptions

- **Kind**: `interface`
- **Signature**: `interface IKOptions { weight?; pole? }`

| Member | Required | Type |
|---|---|---|
| `weight` | no | `number` |
| `pole` | no | `Vec3Like` |

### IKResult

- **Kind**: `interface`
- **Signature**: `interface IKResult { error; reached; iterations }`

| Member | Required | Type |
|---|---|---|
| `error` | yes | `number` |
| `reached` | yes | `boolean` |
| `iterations` | yes | `number` |

### IKSolver

- **Kind**: `interface`
- **Signature**: `interface IKSolver { solve }`

| Member | Required | Type |
|---|---|---|
| `solve` | yes | `(target: Vec3Like, options?: IKOptions) => Result<IKResult, AnimationError>` |

### isAnimationTargetId

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is AnimationTargetIdValue`

### registerAdvanceAnimationPlayer

- **Kind**: `function`
- **Signature**: `(world: World, schedule?: ScheduleToken) => () => void`
- **Summary**: Register `advanceAnimationPlayer` into the ECS schedule before `propagateTransforms`.

### resolveAnimationAsset

- **Kind**: `function`
- **Signature**: `<T extends Asset>(world: World, reference: string | number, expectedKind: T["kind"]) => Result<ResolvedAnimationAsset<T>, AnimationAssetError>`
- **Summary**: Resolve directly through the World asset owner; resolving grants no producer hold.

### retargetAnimationClip

- **Kind**: `function`
- **Signature**: `(world: World, options: SkeletonRetargetOptions & { readonly clip: AnimationClip; readonly fps: number; }) => Result<AnimationClip, AnimationError>`
- **Summary**: Bake an ordinary clip without changing any World pose, player clock or asset.

### serializeAnimationGraph

- **Kind**: `function`
- **Signature**: `(graph: AnimationGraph, resolveClipGuid?: ClipGuidResolver) => SerializedAnimationGraph | undefined`
- **Summary**: Serialize an {@link AnimationGraph} POD into a pack payload + deduped clip GUID refs.

### SkeletalMotionCapture

- **Kind**: `system`
- **Signature**: `SystemSet`

### SkeletalMotionCompose

- **Kind**: `system`
- **Signature**: `SystemSet`

### SkeletalMotionPrepare

- **Kind**: `system`
- **Signature**: `SystemSet`

### SkeletalMotionResource

- **Kind**: `resource`
- **Signature**: `Resource<MotionOwner>`

### SkeletalMotionRestore

- **Kind**: `system`
- **Signature**: `SystemSet`

### SkeletonRetargeter

- **Kind**: `interface`
- **Signature**: `interface SkeletonRetargeter { retarget }`

| Member | Required | Type |
|---|---|---|
| `retarget` | yes | `(weight?: number) => Result<void, AnimationError>` |

### SkeletonRetargetOptions

- **Kind**: `interface`
- **Signature**: `interface SkeletonRetargetOptions { pairs; rootTranslationScale? }`

| Member | Required | Type |
|---|---|---|
| `pairs` | yes | `readonly { readonly source: EntityHandle; readonly target: EntityHandle }[]` |
| `rootTranslationScale` | no | `number` |

### SplineIKRestore

- **Kind**: `system`
- **Signature**: `SystemSet`

### SplineIKSolve

- **Kind**: `system`
- **Signature**: `SystemSet`

### subscribeAnimationDiagnostics

- **Kind**: `function`
- **Signature**: `(listener: AnimationDiagnosticListener) => () => void`
- **Summary**: Observe unique channel-level diagnostic facts for editor/runtime projection.
