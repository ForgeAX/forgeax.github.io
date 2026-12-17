# @forgeax/engine/animation

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 102 个导出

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

### ANIMATION_TIER_HIDDEN

- **类型**: `const`
- **签名**: `5`

### ANIMATION_TIER_SHADOW

- **类型**: `const`
- **签名**: `4`
- **说明**: Visible tiers 0 to 3, then shadow-only and hidden.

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

### AnimationLod

- **类型**: `component`
- **签名**: `Component<"AnimationLod", { readonly thresholds: "array<f32>"; readonly rates: "array<u8>"; readonly shadowRate: "u8"; readonly hysteresis: "f32"; readonly boundsScale: "f32"; readonly screenFraction…`

### animationLodStats

- **类型**: `function`
- **签名**: `(world: World) => AnimationLodStats`
- **说明**: Counters of the World's last animation update.

### AnimationLodStats

- **类型**: `interface`
- **签名**: `interface AnimationLodStats { evaluated; skipped; tiers }`
- **说明**: Rig evaluations and skips of the last animation update, and the players per tier.

| 成员 | 必填 | 类型 |
|---|---|---|
| `evaluated` | 是 | `number` |
| `skipped` | 是 | `number` |
| `tiers` | 是 | `Uint32Array` |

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

### AnimationStateCondition

- **类型**: `type`
- **签名**: `type AnimationStateCondition = | { readonly parameter: string; readonly op: '>' | '<' | '=='; readonly value: number | boolean; } | { readonly trigger: string } | { readonly timeRemaining: number }`
- **说明**: A closed condition vocabulary.

### AnimationStateDefinition

- **类型**: `interface`
- **签名**: `interface AnimationStateDefinition { clip; layer?; loop?; speed?; mask? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clip` | 是 | `AssetHandle<'animation-clip'>` |
| `layer` | 否 | `string` |
| `loop` | 否 | `boolean` |
| `speed` | 否 | `number` |
| `mask` | 否 | `number` |

### AnimationStateInputs

- **类型**: `interface`
- **签名**: `interface AnimationStateInputs { parameters?; triggers? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parameters` | 否 | `Readonly<Record<string, number \| boolean>>` |
| `triggers` | 否 | `readonly string[]` |

### AnimationStates

- **类型**: `interface`
- **签名**: `interface AnimationStates { definition; start; step }`
- **说明**: A compiled, reusable state table.

| 成员 | 必填 | 类型 |
|---|---|---|
| `definition` | 是 | `AnimationStatesDefinition` |
| `start` | 是 | `(world: World, rig: Rig) => Result<string, AnimationStatesError>` |
| `step` | 是 | `(world: World, rig: Rig, current: string, inputs?: AnimationStateInputs) => Result<string, AnimationStatesError>` |

### AnimationStatesDefinition

- **类型**: `interface`
- **签名**: `interface AnimationStatesDefinition { initial; states; transitions }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `initial` | 是 | `string` |
| `states` | 是 | `Readonly<Record<string, AnimationStateDefinition>>` |
| `transitions` | 是 | `readonly AnimationStateTransition[]` |

### AnimationStatesError

- **类型**: `type`
- **签名**: `type AnimationStatesError = AnimationBindingError< 'animation-states-invalid' | 'animation-rig-invalid' >`

### AnimationStateTransition

- **类型**: `interface`
- **签名**: `interface AnimationStateTransition { from; to; duration?; priority?; when? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `from` | 是 | `string` |
| `to` | 是 | `string` |
| `duration` | 否 | `number` |
| `priority` | 否 | `number` |
| `when` | 否 | `readonly AnimationStateCondition[]` |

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

### bindRig

- **类型**: `function`
- **签名**: `(world: World, player: EntityHandle, definition?: RigDefinition) => Result<Rig, AnimationBindingError<"animation-rig-invalid">>`
- **说明**: Compile a rig from the player's bound Transform targets and capture their current local Transforms as the reference pose.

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

### defineAnimationStates

- **类型**: `function`
- **签名**: `(definition: AnimationStatesDefinition) => Result<AnimationStates, AnimationStatesError>`
- **说明**: Validate and compile a state table.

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

### getRig

- **类型**: `function`
- **签名**: `(world: World, player: EntityHandle) => Rig | undefined`
- **说明**: The live rig bound to a player, if any.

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

### physicsGroundQuery

- **类型**: `function`
- **签名**: `(world: World, options?: { readonly exclude?: readonly EntityHandle[]; readonly filterMask?: number; }) => RigGroundQuery`
- **说明**: A ground query over the World's 3D physics: one ray cast per placed foot through `PhysicsWorld.raycast`.

### Pose

- **类型**: `interface`
- **签名**: `interface Pose { t; r; s }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `t` | 是 | `Float64Array` |
| `r` | 是 | `Float64Array` |
| `s` | 是 | `Float64Array` |

### registerAdvanceAnimationPlayer

- **类型**: `function`
- **签名**: `(world: World, schedule?: ScheduleToken) => () => void`
- **说明**: Register `advanceAnimationPlayer` into the ECS schedule before `propagateTransforms`.

### requestAnimationLodRefresh

- **类型**: `function`
- **签名**: `(world: World) => void`
- **说明**: Evaluate every LOD-gated rig on the next update regardless of tier, so a camera cut shows no pose from before the cut.

### resolveAnimationAsset

- **类型**: `function`
- **签名**: `<T extends Asset>(world: World, reference: string | number, expectedKind: T["kind"]) => Result<ResolvedAnimationAsset<T>, AnimationAssetError>`
- **说明**: Resolve directly through the World asset owner; resolving grants no producer hold.

### retargetAnimationClip

- **类型**: `function`
- **签名**: `(world: World, options: SkeletonRetargetOptions & { readonly clip: AnimationClip; readonly fps: number; }) => Result<AnimationClip, AnimationError>`
- **说明**: Bake an ordinary clip without changing any World pose, player clock or asset.

### Rig

- **类型**: `interface`
- **签名**: `interface Rig { player; definition; joints; targetIds; parents; reference; output; jointIndex, … (+10) }`
- **说明**: Read-only view of a bound rig.

| 成员 | 必填 | 类型 |
|---|---|---|
| `player` | 是 | `EntityHandle` |
| `definition` | 是 | `RigDefinition` |
| `joints` | 是 | `readonly EntityHandle[]` |
| `targetIds` | 是 | `readonly string[]` |
| `parents` | 是 | `Int32Array` |
| `reference` | 是 | `Pose` |
| `output` | 是 | `Pose` |
| `jointIndex` | 是 | `(targetId: string) => number` |
| `transition` | 是 | `(seconds: number) => void` |
| `play` | 是 | `(layer: string \| undefined, clip: AssetHandle<'animation-clip'>, options?: RigPl…) => Result<boolean, AnimationBindingError<'animation-rig-invali…` |
| `setLimbTarget` | 是 | `(name: string, target: RigLimbTarget \| undefined) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `setLookAtTarget` | 是 | `(target: RigLookAtTarget \| undefined) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `setFootPlacement` | 是 | `(options: RigFootPlacement \| undefined) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `socket` | 是 | `(name: string) => EntityHandle \| undefined` |
| `setGroupEnabled` | 是 | `(name: string, enabled: boolean) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `sampledJoints` | 是 | `number` |
| `stop` | 是 | `(layer: string \| undefined, options?: RigStopOptions) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `dispose` | 是 | `() => void` |

### RigDefinition

- **类型**: `interface`
- **签名**: `interface RigDefinition { layers?; sockets?; limbs?; lookAt?; feet?; pelvis?; groups? }`
- **说明**: Plain JSON rig configuration keyed by stable AnimationTargetId values.

| 成员 | 必填 | 类型 |
|---|---|---|
| `layers` | 否 | `readonly RigLayerDefinition[]` |
| `sockets` | 否 | `readonly RigSocketDefinition[]` |
| `limbs` | 否 | `readonly RigLimbDefinition[]` |
| `lookAt` | 否 | `RigLookAtDefinition` |
| `feet` | 否 | `readonly RigFootDefinition[]` |
| `pelvis` | 否 | `string` |
| `groups` | 否 | `readonly RigGroupDefinition[]` |

### RigFootDefinition

- **类型**: `interface`
- **签名**: `interface RigFootDefinition { name; limb }`
- **说明**: A foot: a declared limb whose end joint is the ankle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `limb` | 是 | `string` |

### RigFootPlacement

- **类型**: `interface`
- **签名**: `interface RigFootPlacement { ground; weight?; maxStep?; tiltLimit?; pelvisHalflife?; lock?; lockHeight?; lockSpeed?, … (+1) }`
- **说明**: Foot placement options for {@link Rig.setFootPlacement}.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ground` | 是 | `RigGroundQuery` |
| `weight` | 否 | `number` |
| `maxStep` | 否 | `number` |
| `tiltLimit` | 否 | `number` |
| `pelvisHalflife` | 否 | `number` |
| `lock` | 否 | `boolean` |
| `lockHeight` | 否 | `number` |
| `lockSpeed` | 否 | `number` |
| `releaseDuration` | 否 | `number` |

### RigGroundQuery

- **类型**: `interface`
- **签名**: `interface RigGroundQuery { cast }`
- **说明**: World-space ground ray.

| 成员 | 必填 | 类型 |
|---|---|---|
| `cast` | 是 | `(ray: Float64Array, hit: Float64Array) => boolean` |

### RigGroupDefinition

- **类型**: `interface`
- **签名**: `interface RigGroupDefinition { name; roots; heldFromTier? }`
- **说明**: A named group: every rig joint in the subtree of each root.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `roots` | 是 | `readonly string[]` |
| `heldFromTier` | 否 | `number` |

### RigLayerDefinition

- **类型**: `interface`
- **签名**: `interface RigLayerDefinition { name; mode; space; referenceTime? }`
- **说明**: One upper layer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `mode` | 是 | `'override' \| 'additive'` |
| `space` | 是 | `'local' \| 'model'` |
| `referenceTime` | 否 | `number` |

### RigLimbDefinition

- **类型**: `interface`
- **签名**: `interface RigLimbDefinition { name; upper; lower; end; hingeAxis? }`
- **说明**: A two-bone limb: upper → lower → end must be consecutive rig joints.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `upper` | 是 | `string` |
| `lower` | 是 | `string` |
| `end` | 是 | `string` |
| `hingeAxis` | 否 | `readonly [number, number, number]` |

### RigLimbTarget

- **类型**: `interface`
- **签名**: `interface RigLimbTarget { position; weight?; pole?; rotation? }`
- **说明**: A limb request in rig model space (the player's local space).

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `readonly [number, number, number]` |
| `weight` | 否 | `number` |
| `pole` | 否 | `readonly [number, number, number]` |
| `rotation` | 否 | `readonly [number, number, number, number]` |

### RigLookAtDefinition

- **类型**: `interface`
- **签名**: `interface RigLookAtDefinition { chain; forward; up?; yawLimit; pitchLimit; halflife?; rate? }`
- **说明**: Gaze for an ancestor line of joints, root-most first (e.g.

| 成员 | 必填 | 类型 |
|---|---|---|
| `chain` | 是 | `readonly { readonly joint: string; readonly weight: number }[]` |
| `forward` | 是 | `readonly [number, number, number]` |
| `up` | 否 | `readonly [number, number, number]` |
| `yawLimit` | 是 | `number` |
| `pitchLimit` | 是 | `number` |
| `halflife` | 否 | `number` |
| `rate` | 否 | `number` |

### RigLookAtTarget

- **类型**: `interface`
- **签名**: `interface RigLookAtTarget { position; weight? }`
- **说明**: A gaze request in rig model space.

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `readonly [number, number, number]` |
| `weight` | 否 | `number` |

### RigPlayOptions

- **类型**: `interface`
- **签名**: `interface RigPlayOptions { duration?; priority?; loop?; speed?; weight?; time?; mask? }`
- **说明**: Options of {@link Rig.play }.

| 成员 | 必填 | 类型 |
|---|---|---|
| `duration` | 否 | `number` |
| `priority` | 否 | `number` |
| `loop` | 否 | `boolean` |
| `speed` | 否 | `number` |
| `weight` | 否 | `number` |
| `time` | 否 | `number` |
| `mask` | 否 | `number` |

### RigSocketDefinition

- **类型**: `interface`
- **签名**: `interface RigSocketDefinition { name; joint; translation?; rotation?; scale? }`
- **说明**: A named attachment point: an entity parented to `joint` at a fixed local offset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `joint` | 是 | `string` |
| `translation` | 否 | `readonly [number, number, number]` |
| `rotation` | 否 | `readonly [number, number, number, number]` |
| `scale` | 否 | `readonly [number, number, number]` |

### RigStopOptions

- **类型**: `interface`
- **签名**: `interface RigStopOptions { duration? }`
- **说明**: Options of {@link Rig.stop }.

| 成员 | 必填 | 类型 |
|---|---|---|
| `duration` | 否 | `number` |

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
- **签名**: `interface SkeletonRetargetOptions { pairs; rootTranslationScale?; alignReference?; chains?; feet? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pairs` | 是 | `readonly { readonly source: EntityHandle; readonly target: EntityHandle }[]` |
| `rootTranslationScale` | 否 | `number \| 'hip-height'` |
| `alignReference` | 否 | `boolean` |
| `chains` | 否 | `readonly RetargetChain[]` |
| `feet` | 否 | `readonly RetargetFoot[]` |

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
