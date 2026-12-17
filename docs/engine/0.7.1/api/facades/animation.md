# @forgeax/engine/animation

> ForgeAX Engine 0.7.1 · Tier: `game` · 102 exports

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

### ANIMATION_TIER_HIDDEN

- **Kind**: `const`
- **Signature**: `5`

### ANIMATION_TIER_SHADOW

- **Kind**: `const`
- **Signature**: `4`
- **Summary**: Visible tiers 0 to 3, then shadow-only and hidden.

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

### AnimationLod

- **Kind**: `component`
- **Signature**: `Component<"AnimationLod", { readonly thresholds: "array<f32>"; readonly rates: "array<u8>"; readonly shadowRate: "u8"; readonly hysteresis: "f32"; readonly boundsScale: "f32"; readonly screenFraction…`

### animationLodStats

- **Kind**: `function`
- **Signature**: `(world: World) => AnimationLodStats`
- **Summary**: Counters of the World's last animation update.

### AnimationLodStats

- **Kind**: `interface`
- **Signature**: `interface AnimationLodStats { evaluated; skipped; tiers }`
- **Summary**: Rig evaluations and skips of the last animation update, and the players per tier.

| Member | Required | Type |
|---|---|---|
| `evaluated` | yes | `number` |
| `skipped` | yes | `number` |
| `tiers` | yes | `Uint32Array` |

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

### AnimationStateCondition

- **Kind**: `type`
- **Signature**: `type AnimationStateCondition = | { readonly parameter: string; readonly op: '>' | '<' | '=='; readonly value: number | boolean; } | { readonly trigger: string } | { readonly timeRemaining: number }`
- **Summary**: A closed condition vocabulary.

### AnimationStateDefinition

- **Kind**: `interface`
- **Signature**: `interface AnimationStateDefinition { clip; layer?; loop?; speed?; mask? }`

| Member | Required | Type |
|---|---|---|
| `clip` | yes | `AssetHandle<'animation-clip'>` |
| `layer` | no | `string` |
| `loop` | no | `boolean` |
| `speed` | no | `number` |
| `mask` | no | `number` |

### AnimationStateInputs

- **Kind**: `interface`
- **Signature**: `interface AnimationStateInputs { parameters?; triggers? }`

| Member | Required | Type |
|---|---|---|
| `parameters` | no | `Readonly<Record<string, number \| boolean>>` |
| `triggers` | no | `readonly string[]` |

### AnimationStates

- **Kind**: `interface`
- **Signature**: `interface AnimationStates { definition; start; step }`
- **Summary**: A compiled, reusable state table.

| Member | Required | Type |
|---|---|---|
| `definition` | yes | `AnimationStatesDefinition` |
| `start` | yes | `(world: World, rig: Rig) => Result<string, AnimationStatesError>` |
| `step` | yes | `(world: World, rig: Rig, current: string, inputs?: AnimationStateInputs) => Result<string, AnimationStatesError>` |

### AnimationStatesDefinition

- **Kind**: `interface`
- **Signature**: `interface AnimationStatesDefinition { initial; states; transitions }`

| Member | Required | Type |
|---|---|---|
| `initial` | yes | `string` |
| `states` | yes | `Readonly<Record<string, AnimationStateDefinition>>` |
| `transitions` | yes | `readonly AnimationStateTransition[]` |

### AnimationStatesError

- **Kind**: `type`
- **Signature**: `type AnimationStatesError = AnimationBindingError< 'animation-states-invalid' | 'animation-rig-invalid' >`

### AnimationStateTransition

- **Kind**: `interface`
- **Signature**: `interface AnimationStateTransition { from; to; duration?; priority?; when? }`

| Member | Required | Type |
|---|---|---|
| `from` | yes | `string` |
| `to` | yes | `string` |
| `duration` | no | `number` |
| `priority` | no | `number` |
| `when` | no | `readonly AnimationStateCondition[]` |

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

### bindRig

- **Kind**: `function`
- **Signature**: `(world: World, player: EntityHandle, definition?: RigDefinition) => Result<Rig, AnimationBindingError<"animation-rig-invalid">>`
- **Summary**: Compile a rig from the player's bound Transform targets and capture their current local Transforms as the reference pose.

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

### defineAnimationStates

- **Kind**: `function`
- **Signature**: `(definition: AnimationStatesDefinition) => Result<AnimationStates, AnimationStatesError>`
- **Summary**: Validate and compile a state table.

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

### getRig

- **Kind**: `function`
- **Signature**: `(world: World, player: EntityHandle) => Rig | undefined`
- **Summary**: The live rig bound to a player, if any.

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

### physicsGroundQuery

- **Kind**: `function`
- **Signature**: `(world: World, options?: { readonly exclude?: readonly EntityHandle[]; readonly filterMask?: number; }) => RigGroundQuery`
- **Summary**: A ground query over the World's 3D physics: one ray cast per placed foot through `PhysicsWorld.raycast`.

### Pose

- **Kind**: `interface`
- **Signature**: `interface Pose { t; r; s }`

| Member | Required | Type |
|---|---|---|
| `t` | yes | `Float64Array` |
| `r` | yes | `Float64Array` |
| `s` | yes | `Float64Array` |

### registerAdvanceAnimationPlayer

- **Kind**: `function`
- **Signature**: `(world: World, schedule?: ScheduleToken) => () => void`
- **Summary**: Register `advanceAnimationPlayer` into the ECS schedule before `propagateTransforms`.

### requestAnimationLodRefresh

- **Kind**: `function`
- **Signature**: `(world: World) => void`
- **Summary**: Evaluate every LOD-gated rig on the next update regardless of tier, so a camera cut shows no pose from before the cut.

### resolveAnimationAsset

- **Kind**: `function`
- **Signature**: `<T extends Asset>(world: World, reference: string | number, expectedKind: T["kind"]) => Result<ResolvedAnimationAsset<T>, AnimationAssetError>`
- **Summary**: Resolve directly through the World asset owner; resolving grants no producer hold.

### retargetAnimationClip

- **Kind**: `function`
- **Signature**: `(world: World, options: SkeletonRetargetOptions & { readonly clip: AnimationClip; readonly fps: number; }) => Result<AnimationClip, AnimationError>`
- **Summary**: Bake an ordinary clip without changing any World pose, player clock or asset.

### Rig

- **Kind**: `interface`
- **Signature**: `interface Rig { player; definition; joints; targetIds; parents; reference; output; jointIndex, … (+10) }`
- **Summary**: Read-only view of a bound rig.

| Member | Required | Type |
|---|---|---|
| `player` | yes | `EntityHandle` |
| `definition` | yes | `RigDefinition` |
| `joints` | yes | `readonly EntityHandle[]` |
| `targetIds` | yes | `readonly string[]` |
| `parents` | yes | `Int32Array` |
| `reference` | yes | `Pose` |
| `output` | yes | `Pose` |
| `jointIndex` | yes | `(targetId: string) => number` |
| `transition` | yes | `(seconds: number) => void` |
| `play` | yes | `(layer: string \| undefined, clip: AssetHandle<'animation-clip'>, options?: RigPl…) => Result<boolean, AnimationBindingError<'animation-rig-invali…` |
| `setLimbTarget` | yes | `(name: string, target: RigLimbTarget \| undefined) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `setLookAtTarget` | yes | `(target: RigLookAtTarget \| undefined) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `setFootPlacement` | yes | `(options: RigFootPlacement \| undefined) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `socket` | yes | `(name: string) => EntityHandle \| undefined` |
| `setGroupEnabled` | yes | `(name: string, enabled: boolean) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `sampledJoints` | yes | `number` |
| `stop` | yes | `(layer: string \| undefined, options?: RigStopOptions) => Result<undefined, AnimationBindingError<'animation-rig-inva…` |
| `dispose` | yes | `() => void` |

### RigDefinition

- **Kind**: `interface`
- **Signature**: `interface RigDefinition { layers?; sockets?; limbs?; lookAt?; feet?; pelvis?; groups? }`
- **Summary**: Plain JSON rig configuration keyed by stable AnimationTargetId values.

| Member | Required | Type |
|---|---|---|
| `layers` | no | `readonly RigLayerDefinition[]` |
| `sockets` | no | `readonly RigSocketDefinition[]` |
| `limbs` | no | `readonly RigLimbDefinition[]` |
| `lookAt` | no | `RigLookAtDefinition` |
| `feet` | no | `readonly RigFootDefinition[]` |
| `pelvis` | no | `string` |
| `groups` | no | `readonly RigGroupDefinition[]` |

### RigFootDefinition

- **Kind**: `interface`
- **Signature**: `interface RigFootDefinition { name; limb }`
- **Summary**: A foot: a declared limb whose end joint is the ankle.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `limb` | yes | `string` |

### RigFootPlacement

- **Kind**: `interface`
- **Signature**: `interface RigFootPlacement { ground; weight?; maxStep?; tiltLimit?; pelvisHalflife?; lock?; lockHeight?; lockSpeed?, … (+1) }`
- **Summary**: Foot placement options for {@link Rig.setFootPlacement}.

| Member | Required | Type |
|---|---|---|
| `ground` | yes | `RigGroundQuery` |
| `weight` | no | `number` |
| `maxStep` | no | `number` |
| `tiltLimit` | no | `number` |
| `pelvisHalflife` | no | `number` |
| `lock` | no | `boolean` |
| `lockHeight` | no | `number` |
| `lockSpeed` | no | `number` |
| `releaseDuration` | no | `number` |

### RigGroundQuery

- **Kind**: `interface`
- **Signature**: `interface RigGroundQuery { cast }`
- **Summary**: World-space ground ray.

| Member | Required | Type |
|---|---|---|
| `cast` | yes | `(ray: Float64Array, hit: Float64Array) => boolean` |

### RigGroupDefinition

- **Kind**: `interface`
- **Signature**: `interface RigGroupDefinition { name; roots; heldFromTier? }`
- **Summary**: A named group: every rig joint in the subtree of each root.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `roots` | yes | `readonly string[]` |
| `heldFromTier` | no | `number` |

### RigLayerDefinition

- **Kind**: `interface`
- **Signature**: `interface RigLayerDefinition { name; mode; space; referenceTime? }`
- **Summary**: One upper layer.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `mode` | yes | `'override' \| 'additive'` |
| `space` | yes | `'local' \| 'model'` |
| `referenceTime` | no | `number` |

### RigLimbDefinition

- **Kind**: `interface`
- **Signature**: `interface RigLimbDefinition { name; upper; lower; end; hingeAxis? }`
- **Summary**: A two-bone limb: upper → lower → end must be consecutive rig joints.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `upper` | yes | `string` |
| `lower` | yes | `string` |
| `end` | yes | `string` |
| `hingeAxis` | no | `readonly [number, number, number]` |

### RigLimbTarget

- **Kind**: `interface`
- **Signature**: `interface RigLimbTarget { position; weight?; pole?; rotation? }`
- **Summary**: A limb request in rig model space (the player's local space).

| Member | Required | Type |
|---|---|---|
| `position` | yes | `readonly [number, number, number]` |
| `weight` | no | `number` |
| `pole` | no | `readonly [number, number, number]` |
| `rotation` | no | `readonly [number, number, number, number]` |

### RigLookAtDefinition

- **Kind**: `interface`
- **Signature**: `interface RigLookAtDefinition { chain; forward; up?; yawLimit; pitchLimit; halflife?; rate? }`
- **Summary**: Gaze for an ancestor line of joints, root-most first (e.g.

| Member | Required | Type |
|---|---|---|
| `chain` | yes | `readonly { readonly joint: string; readonly weight: number }[]` |
| `forward` | yes | `readonly [number, number, number]` |
| `up` | no | `readonly [number, number, number]` |
| `yawLimit` | yes | `number` |
| `pitchLimit` | yes | `number` |
| `halflife` | no | `number` |
| `rate` | no | `number` |

### RigLookAtTarget

- **Kind**: `interface`
- **Signature**: `interface RigLookAtTarget { position; weight? }`
- **Summary**: A gaze request in rig model space.

| Member | Required | Type |
|---|---|---|
| `position` | yes | `readonly [number, number, number]` |
| `weight` | no | `number` |

### RigPlayOptions

- **Kind**: `interface`
- **Signature**: `interface RigPlayOptions { duration?; priority?; loop?; speed?; weight?; time?; mask? }`
- **Summary**: Options of {@link Rig.play }.

| Member | Required | Type |
|---|---|---|
| `duration` | no | `number` |
| `priority` | no | `number` |
| `loop` | no | `boolean` |
| `speed` | no | `number` |
| `weight` | no | `number` |
| `time` | no | `number` |
| `mask` | no | `number` |

### RigSocketDefinition

- **Kind**: `interface`
- **Signature**: `interface RigSocketDefinition { name; joint; translation?; rotation?; scale? }`
- **Summary**: A named attachment point: an entity parented to `joint` at a fixed local offset.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `joint` | yes | `string` |
| `translation` | no | `readonly [number, number, number]` |
| `rotation` | no | `readonly [number, number, number, number]` |
| `scale` | no | `readonly [number, number, number]` |

### RigStopOptions

- **Kind**: `interface`
- **Signature**: `interface RigStopOptions { duration? }`
- **Summary**: Options of {@link Rig.stop }.

| Member | Required | Type |
|---|---|---|
| `duration` | no | `number` |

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
- **Signature**: `interface SkeletonRetargetOptions { pairs; rootTranslationScale?; alignReference?; chains?; feet? }`

| Member | Required | Type |
|---|---|---|
| `pairs` | yes | `readonly { readonly source: EntityHandle; readonly target: EntityHandle }[]` |
| `rootTranslationScale` | no | `number \| 'hip-height'` |
| `alignReference` | no | `boolean` |
| `chains` | no | `readonly RetargetChain[]` |
| `feet` | no | `readonly RetargetFoot[]` |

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
