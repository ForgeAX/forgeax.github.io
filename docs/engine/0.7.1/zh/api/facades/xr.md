# @forgeax/engine/xr

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 109 个导出

Vendor-neutral OpenXR 1.1 Full-Space ECS core, FXR1 zero-allocation binary frame codec, spatial UI ray bridge, and Tier 1 mock XR transport.

```ts
import { ... } from '@forgeax/engine/xr';
```

## 导出符号

### applySnapTurnToXrOrigin

- **类型**: `function`
- **签名**: `(world: World, originEntity: EntityHandle, headTrackingPos: readonly [number, number, number], deltaYawRadians: number) => boolean`
- **说明**: Applies a comfort snap-turn around the user's current head XZ pivot in world space (so turning in place never swings the user laterally around the room origin).

### applyTeleportToXrOrigin

- **类型**: `function`
- **签名**: `(world: World, originEntity: EntityHandle, headTrackingPos: readonly [number, number, number], targetWorldPos: readonly [number, number, number]) => boolean`
- **说明**: Teleports `XrOrigin` so the user's current physical head XZ lands precisely at `targetWorldPos` without resetting or fighting the OpenXR tracking space.

### computeIso9241Throughput

- **类型**: `function`
- **签名**: `(trials: readonly FittsLawTrial[]) => Iso9241Summary`
- **说明**: Computes ISO 9241-9 Index of Difficulty (`log2(D/W + 1)`) and Throughput (`bits/s`).

### createFxr1FrameState

- **类型**: `function`
- **签名**: `() => Fxr1FrameState`

### createNativeXrTransport

- **类型**: `function`
- **签名**: `(host: ForgeaxNativeXrHost, options?: NativeXrTransportOptions) => Result<NativeXrTransport, XrError>`
- **说明**: Probes capabilities and opens a Layer 1 native XR session (`'openxr'` or Tier 1 `'simulated'`) returning a ready `NativeXrTransport` or a structured `XrError`.

### createXrPlugin

- **类型**: `function`
- **签名**: `(transport: XrTransport) => XrWorldPlugin`
- **说明**: Creates the vendor-neutral `@forgeax/engine-xr` plugin registering frame ingestion and tracking-space rig synchronization on the ECS `Update` schedule.

### createXrStereoCameraPair

- **类型**: `function`
- **签名**: `() => XrStereoCameraPairMutable`

### decodeFxr1Frame

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, out: Fxr1FrameState) => Result<Fxr1FrameState, XrError<"xr-abi-version-mismatch">>`
- **说明**: Decodes an `FXR1` binary packet into a pre-allocated `Fxr1FrameState` with zero heap allocation.

### encodeFxr1Frame

- **类型**: `function`
- **签名**: `(state: Fxr1FrameState, out: Uint8Array) => Result<number, XrError<"xr-abi-version-mismatch">>`
- **说明**: Encodes an `Fxr1FrameState` into a pre-allocated byte buffer (`length >= FXR1_TOTAL_BYTES`).

### encodeFxs1Submit

- **类型**: `function`
- **签名**: `(desc: Fxs1SubmitDesc, out: Uint8Array) => Result<number, XrError<"xr-abi-version-mismatch">>`

### evaluateHandPinch

- **类型**: `function`
- **签名**: `(joints: Float32Array, tracked: boolean, prevPinching?: boolean) => XrHandPinchState`
- **说明**: Evaluates thumb-tip (`5`) to index-tip (`10`) pinch state from an `FXR1` 26-joint hand buffer (`8` floats per joint: `pos[3], quat[4], radius`).

### FittsLawTrial

- **类型**: `interface`
- **签名**: `interface FittsLawTrial { amplitudeMeters; targetWidthMeters; movementTimeSeconds; hit }`
- **说明**: One completed ISO 9241-9 3D Fitts' Law target-selection trial.

| 成员 | 必填 | 类型 |
|---|---|---|
| `amplitudeMeters` | 是 | `number` |
| `targetWidthMeters` | 是 | `number` |
| `movementTimeSeconds` | 是 | `number` |
| `hit` | 是 | `boolean` |

### ForgeaxNativeXrHost

- **类型**: `interface`
- **签名**: `interface ForgeaxNativeXrHost { xrProbeCapabilitiesJson?; xrSessionCreate?; xrSessionDispose?; xrWaitAndPollFrameFxr1?; xrSubmitFrameFxs1?; xrSetReferenceSpace?; xrSetPassthrough?; xrTriggerHaptics?, … (+2) }`
- **说明**: Minimal duck-typed subset of `ForgeaxNativeCAbiHost` (`@forgeax/engine-native-runtime`) required by `NativeXrTransport`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `xrProbeCapabilitiesJson` | 否 | `() => string` |
| `xrSessionCreate` | 否 | `(configJson: string) => bigint` |
| `xrSessionDispose` | 否 | `(session: bigint) => void` |
| `xrWaitAndPollFrameFxr1` | 否 | `(session: bigint) => Uint8Array` |
| `xrSubmitFrameFxs1` | 否 | `(session: bigint, submitBytes: Uint8Array) => number` |
| `xrSetReferenceSpace` | 否 | `(session: bigint, spaceKind: number) => number` |
| `xrSetPassthrough` | 否 | `(session: bigint, enabled: boolean) => number` |
| `xrTriggerHaptics` | 否 | `( session: bigint, hand: number, amplitude: number, durationNs: bigint, frequencyHz: number, ) => n…` |
| `xrUiLayerCreate` | 否 | `(session: bigint, width: number, height: number) => bigint` |
| `xrUiLayerDestroy` | 否 | `(session: bigint, layer: bigint) => void` |

### FXR1_CONTROLLER_ACTIVE

- **类型**: `const`
- **签名**: `number`

### FXR1_CONTROLLER_AIM_VALID

- **类型**: `const`
- **签名**: `number`

### FXR1_CONTROLLER_GRIP_VALID

- **类型**: `const`
- **签名**: `number`

### FXR1_FLAG_LEFT_HAND_TRACKED

- **类型**: `const`
- **签名**: `number`

### FXR1_FLAG_REF_SPACE_RESET

- **类型**: `const`
- **签名**: `number`

### FXR1_FLAG_RIGHT_HAND_TRACKED

- **类型**: `const`
- **签名**: `number`

### FXR1_FLAG_SHOULD_RENDER

- **类型**: `const`
- **签名**: `number`

### FXR1_FLAG_VIEWS_VALID

- **类型**: `const`
- **签名**: `number`

### FXR1_HEADER_AND_BODY_BYTES

- **类型**: `const`
- **签名**: `348`

### FXR1_MAGIC

- **类型**: `const`
- **签名**: `827480134`
- **说明**: ASCII `"FXR1"` (`0x31525846`) little-endian magic for runtime -> JS XR frame packets.

### FXR1_TOTAL_BYTES

- **类型**: `const`
- **签名**: `number`

### FXR1_VERSION

- **类型**: `const`
- **签名**: `1`

### Fxr1FrameState

- **类型**: `interface`
- **签名**: `interface Fxr1FrameState { frameToken; predictedDisplayTimeNs; predictedDisplayPeriodNs; sessionState; flags; shouldRender; viewsValid; leftHandTracked, … (+8) }`
- **说明**: Reusable zero-allocation decoded view of one `FXR1` binary XR frame packet.

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameToken` | 是 | `bigint` |
| `predictedDisplayTimeNs` | 是 | `bigint` |
| `predictedDisplayPeriodNs` | 是 | `bigint` |
| `sessionState` | 是 | `XrSessionState` |
| `flags` | 是 | `number` |
| `shouldRender` | 是 | `boolean` |
| `viewsValid` | 是 | `boolean` |
| `leftHandTracked` | 是 | `boolean` |
| `rightHandTracked` | 是 | `boolean` |
| `referenceSpaceReset` | 是 | `boolean` |
| `viewCount` | 是 | `number` |
| `head` | 是 | `XrPoseMutable` |
| `views` | 是 | `readonly [XrEyeViewMutable, XrEyeViewMutable]` |
| `controllers` | 是 | `readonly [XrControllerStateMutable, XrControllerStateMutable]` |
| `leftHandJoints` | 是 | `Float32Array` |
| `rightHandJoints` | 是 | `Float32Array` |

### FXS1_FLAG_ALPHA_BLEND

- **类型**: `const`
- **签名**: `number`

### FXS1_FLAG_SUBMIT_DEPTH

- **类型**: `const`
- **签名**: `number`

### FXS1_HEADER_BYTES

- **类型**: `const`
- **签名**: `24`

### FXS1_MAGIC

- **类型**: `const`
- **签名**: `827545670`
- **说明**: ASCII `"FXS1"` (`0x31535846`) little-endian magic for JS -> runtime XR submit packets.

### FXS1_UI_LAYER_STRIDE_BYTES

- **类型**: `const`
- **签名**: `48`

### FXS1_VERSION

- **类型**: `const`
- **签名**: `1`

### Fxs1SubmitDesc

- **类型**: `interface`
- **签名**: `interface Fxs1SubmitDesc { frameToken; submitDepth; alphaBlend; uiLayers }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameToken` | 是 | `bigint` |
| `submitDepth` | 是 | `boolean` |
| `alphaBlend` | 是 | `boolean` |
| `uiLayers` | 是 | `readonly Fxs1UiQuadLayerDesc[]` |

### Fxs1UiQuadLayerDesc

- **类型**: `interface`
- **签名**: `interface Fxs1UiQuadLayerDesc { layerHandle; pos; quat; widthMeters; heightMeters; opacity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layerHandle` | 是 | `number` |
| `pos` | 是 | `readonly [number, number, number]` |
| `quat` | 是 | `readonly [number, number, number, number]` |
| `widthMeters` | 是 | `number` |
| `heightMeters` | 是 | `number` |
| `opacity` | 是 | `number` |

### intersectRayXrUiPanel

- **类型**: `function`
- **签名**: `(ray: XrRay3, panel: XrUiPanelHitTarget) => XrUiPanelRayHit | null`
- **说明**: Intersects a 3D world ray with an `XrUiPanel` centered at its entity origin on the local XY plane facing `+Z` (`+X` right, `+Y` up).

### Iso9241Summary

- **类型**: `interface`
- **签名**: `interface Iso9241Summary { trialCount; hitRate; meanIndexOfDifficultyBits; meanMovementTimeSeconds; throughputBitsPerSecond }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `trialCount` | 是 | `number` |
| `hitRate` | 是 | `number` |
| `meanIndexOfDifficultyBits` | 是 | `number` |
| `meanMovementTimeSeconds` | 是 | `number` |
| `throughputBitsPerSecond` | 是 | `number` |

### MockXrHapticsRecord

- **类型**: `interface`
- **签名**: `interface MockXrHapticsRecord { hand; intent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hand` | 是 | `XrHandSide` |
| `intent` | 是 | `XrHapticsIntent` |

### MockXrTransport

- **类型**: `class`
- **签名**: `class MockXrTransport { pollFrame(), submitFrame(), setReferenceSpace(), setPassthrough(), triggerHaptics() }`
- **说明**: Tier 1 deterministic desktop/CI OpenXR transport.

### MockXrTransportOptions

- **类型**: `interface`
- **签名**: `interface MockXrTransportOptions { capabilities?; displayRefreshRateHz?; referenceSpace? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `capabilities` | 否 | `Partial<XrCapabilities>` |
| `displayRefreshRateHz` | 否 | `number` |
| `referenceSpace` | 否 | `XrReferenceSpace` |

### NativeXrTransport

- **类型**: `class`
- **签名**: `class NativeXrTransport { pollFrame(), submitFrame(), setReferenceSpace(), setPassthrough(), triggerHaptics(), createUiLayer(), destroyUiLayer(), dispose() }`
- **说明**: Layer 1 C-ABI `XrTransport` backed by `@forgeax/engine-native-runtime`.

### NativeXrTransportOptions

- **类型**: `interface`
- **签名**: `interface NativeXrTransportOptions { mode?; referenceSpace?; displayRefreshRateHz? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 否 | `'openxr' \| 'simulated'` |
| `referenceSpace` | 否 | `XrReferenceSpace` |
| `displayRefreshRateHz` | 否 | `number` |

### sampleParabolicTeleportArc

- **类型**: `function`
- **签名**: `(origin: readonly [number, number, number], forward: readonly [number, number, number], options?: XrParabolicArcOptions, outSamples?: Float32Array) => XrTeleportHit`
- **说明**: Samples a ballistic parabolic teleport arc from a controller aim pose in world space.

### setFxr1HandJoint

- **类型**: `function`
- **签名**: `(joints: Float32Array, jointIndex: number, pos: readonly [number, number, number], radius?: number) => void`
- **说明**: Writes one joint pose into a 26-joint `FXR1` hand buffer (helper for Tier 1 scripts).

### setXrEnvironmentBlendMode

- **类型**: `function`
- **签名**: `(session: XrSessionResource, mode: XrEnvironmentBlendMode) => Result<XrEnvironmentBlendMode, XrError>`
- **说明**: Capability-gated MR Passthrough blend mode helper (`XR_ENVIRONMENT_BLEND_MODE_ALPHA_BLEND`).

### spawnXrSpatialSurfaceEntity

- **类型**: `function`
- **签名**: `(world: World, desc: XrSpatialPlaneDesc) => EntityHandle`
- **说明**: Spawns an ECS `XrSpatialMesh` entity representing a reconstructed real-world surface (e.g.

### stepXrGrabInteraction

- **类型**: `function`
- **签名**: `(world: World, frame: Fxr1FrameState, tracker: XrGrabTracker, dtSeconds: number, session?: XrSessionResource) => XrGrabEventLog`
- **说明**: Updates direct 6DoF grab/hold/throw for both hands against all `XrGrabbable` entities.

### stepXrHandPinchGrab

- **类型**: `function`
- **签名**: `(world: World, originEntity: EntityHandle, frame: Fxr1FrameState, pinchTracker: XrHandPinchTracker, grabTracker: XrGrabTracker, dtSeconds: number) => XrGrabEventLog`

### stepXrUiPointerRouting

- **类型**: `function`
- **签名**: `(world: World, frame: Fxr1FrameState, tracker: XrUiPointerTracker) => XrUiPointerEvent[]`
- **说明**: Routes 6DoF controller aim rays onto all visible, interactive `XrUiPanel` entities in world space and produces structured logical-pixel pointer events consumable by headless `@forgeax/engine/ui-blitz`

### syncXrStereoCameras

- **类型**: `function`
- **签名**: `(world: World, originEntity: EntityHandle, frame: Fxr1FrameState, out: XrStereoCameraPairMutable) => boolean`
- **说明**: Composes `XrOrigin.GlobalTransform.world × FXR1.views[0|1]` into reusable stereo world-space camera descriptors with zero heap allocation per frame.

### XR_FRAME_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<Fxr1FrameState>`

### XR_HAND_JOINT_COUNT

- **类型**: `const`
- **签名**: `26`

### XR_SESSION_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<XrSessionResource>`

### XR_TRANSPORT_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<XrTransport>`

### XrCapabilities

- **类型**: `interface`
- **签名**: `interface XrCapabilities { multiview; foveation; handTracking; depthLayer; passthrough; bodyTracking; maxLayerCount; supportedReferenceSpaces }`
- **说明**: Capability snapshot discovered dynamically from the active OpenXR 1.1 runtime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `multiview` | 是 | `boolean` |
| `foveation` | 是 | `boolean` |
| `handTracking` | 是 | `boolean` |
| `depthLayer` | 是 | `boolean` |
| `passthrough` | 是 | `boolean` |
| `bodyTracking` | 是 | `boolean` |
| `maxLayerCount` | 是 | `number` |
| `supportedReferenceSpaces` | 是 | `readonly XrReferenceSpace[]` |

### XrController

- **类型**: `component`
- **签名**: `Component<"XrController", { readonly hand: "enum"; readonly poseSpace: "enum"; }>`
- **说明**: 6DoF spatial controller anchor synced from `FXR1.controllers[hand]`.

### XrControllerData

- **类型**: `type`
- **签名**: `type XrControllerData = ShapeOf<SchemaOf<typeof XrController>>`

### XrControllerStateMutable

- **类型**: `interface`
- **签名**: `interface XrControllerStateMutable { flags; grip; aim; trigger; squeeze; thumbstickX; thumbstickY; buttonsPressed, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `flags` | 是 | `number` |
| `grip` | 是 | `XrPoseMutable` |
| `aim` | 是 | `XrPoseMutable` |
| `trigger` | 是 | `number` |
| `squeeze` | 是 | `number` |
| `thumbstickX` | 是 | `number` |
| `thumbstickY` | 是 | `number` |
| `buttonsPressed` | 是 | `number` |
| `buttonsTouched` | 是 | `number` |
| `linearVelocity` | 是 | `Float32Array` |

### XrEnvironmentBlendMode

- **类型**: `type`
- **签名**: `type XrEnvironmentBlendMode = 'opaque' | 'alpha-blend'`

### xrErr

- **类型**: `function`
- **签名**: `<Code extends XrErrorCode>(code: Code, expected: string, hint: string, detail?: XrErrorDetail) => Result<never, XrError<Code>>`

### XrError

- **类型**: `interface`
- **签名**: `interface XrError { code; expected; hint; detail? }`
- **说明**: Structured XR failure returned through `Result<T, XrError>`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `Code` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `XrErrorDetail` |

### XrErrorCode

- **类型**: `type`
- **签名**: `type XrErrorCode = | 'xr-runtime-unavailable' | 'xr-loader-init-failed' | 'xr-vulkan-interop-failed' | 'xr-session-lost' | 'xr-session-not-running' | 'xr-swapchain-acquire-failed' | 'xr-swapchain-for…`
- **说明**: Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract.

### XrEyeCameraOutputMutable

- **类型**: `interface`
- **签名**: `interface XrEyeCameraOutputMutable { worldPos; worldQuat; tanLeft; tanRight; tanUp; tanDown }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldPos` | 是 | `Float32Array` |
| `worldQuat` | 是 | `Float32Array` |
| `tanLeft` | 是 | `number` |
| `tanRight` | 是 | `number` |
| `tanUp` | 是 | `number` |
| `tanDown` | 是 | `number` |

### XrEyeViewMutable

- **类型**: `interface`
- **签名**: `interface XrEyeViewMutable { pose; tanLeft; tanRight; tanUp; tanDown }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pose` | 是 | `XrPoseMutable` |
| `tanLeft` | 是 | `number` |
| `tanRight` | 是 | `number` |
| `tanUp` | 是 | `number` |
| `tanDown` | 是 | `number` |

### XrGrabbable

- **类型**: `component`
- **签名**: `Component<"XrGrabbable", { readonly grabRadius: "f32"; readonly throwVelocityScale: "f32"; readonly grabbedByHand: "i32"; }>`
- **说明**: Marks a world entity as directly grabbable by 6DoF XR controllers or pinched hands.

### XrGrabbableData

- **类型**: `type`
- **签名**: `type XrGrabbableData = ShapeOf<SchemaOf<typeof XrGrabbable>>`

### XrGrabEventLog

- **类型**: `interface`
- **签名**: `interface XrGrabEventLog { grabbed; released }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `grabbed` | 是 | `Array<{ readonly entity: EntityHandle; readonly hand: XrHandSide }>` |
| `released` | 是 | `XrGrabReleaseEvent[]` |

### XrGrabReleaseEvent

- **类型**: `interface`
- **签名**: `interface XrGrabReleaseEvent { entity; hand; linearVelocity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entity` | 是 | `EntityHandle` |
| `hand` | 是 | `XrHandSide` |
| `linearVelocity` | 是 | `readonly [number, number, number]` |

### XrGrabTracker

- **类型**: `class`
- **签名**: `class XrGrabTracker { recordPosition(), resetHistory(), computeReleaseVelocity() }`

### XrHand

- **类型**: `component`
- **签名**: `Component<"XrHand", { readonly hand: "enum"; }>`
- **说明**: 26-joint articulated hand tracking marker synced from `FXR1.{left,right}HandJoints`.

### XrHandData

- **类型**: `type`
- **签名**: `type XrHandData = ShapeOf<SchemaOf<typeof XrHand>>`

### XrHandJointIndex

- **类型**: `const`
- **签名**: `Readonly<{ readonly palm: 0; readonly wrist: 1; readonly thumbMetacarpal: 2; readonly thumbProximal: 3; readonly thumbDistal: 4; readonly thumbTip: 5; readonly indexMetacarpal: 6; readonly indexProxi…`
- **说明**: Standard Khronos `XR_EXT_hand_tracking` 26-joint indices (`XrHandJointEXT`).

### XrHandPinchState

- **类型**: `interface`
- **签名**: `interface XrHandPinchState { tracked; pinching; pinchStrength; distanceMeters; midpoint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tracked` | 是 | `boolean` |
| `pinching` | 是 | `boolean` |
| `pinchStrength` | 是 | `number` |
| `distanceMeters` | 是 | `number` |
| `midpoint` | 是 | `readonly [number, number, number]` |

### XrHandPinchTracker

- **类型**: `class`
- **签名**: `class XrHandPinchTracker`

### XrHandSide

- **类型**: `type`
- **签名**: `type XrHandSide = 'left' | 'right'`

### XrHandValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly left: 0; readonly right: 1; }>`

### XrHapticsIntent

- **类型**: `interface`
- **签名**: `interface XrHapticsIntent { amplitude; durationNs; frequencyHz }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `amplitude` | 是 | `number` |
| `durationNs` | 是 | `bigint` |
| `frequencyHz` | 是 | `number` |

### XrHead

- **类型**: `component`
- **签名**: `Component<"XrHead", { readonly active: "bool"; }>`
- **说明**: Head-mounted display tracking anchor synced from `FXR1.head`.

### XrHeadData

- **类型**: `type`
- **签名**: `type XrHeadData = ShapeOf<SchemaOf<typeof XrHead>>`

### XrOrigin

- **类型**: `component`
- **签名**: `Component<"XrOrigin", { readonly trackingScale: "f32"; }>`
- **说明**: Tracking-space root entity in the World.

### XrOriginData

- **类型**: `type`
- **签名**: `type XrOriginData = ShapeOf<SchemaOf<typeof XrOrigin>>`

### XrParabolicArcOptions

- **类型**: `interface`
- **签名**: `interface XrParabolicArcOptions { speed?; gravity?; stepDt?; maxSteps?; floorY?; testSegment? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `speed` | 否 | `number` |
| `gravity` | 否 | `number` |
| `stepDt` | 否 | `number` |
| `maxSteps` | 否 | `number` |
| `floorY` | 否 | `number` |
| `testSegment` | 否 | `( from: readonly [number, number, number], to: readonly [number, number, number], ) => readonly [nu…` |

### XrPoseMutable

- **类型**: `interface`
- **签名**: `interface XrPoseMutable { pos; quat }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pos` | 是 | `Float32Array` |
| `quat` | 是 | `Float32Array` |

### XrPoseSpaceValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly grip: 0; readonly aim: 1; }>`

### XrRay3

- **类型**: `interface`
- **签名**: `interface XrRay3 { origin; direction }`
- **说明**: 3D ray -> oriented `XrUiPanel` intersection producing normalized UV and `@forgeax/engine/ui-blitz` logical viewport pixel coordinates (top-left origin).

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `direction` | 是 | `readonly [number, number, number]` |

### XrReferenceSpace

- **类型**: `type`
- **签名**: `type XrReferenceSpace = 'local' | 'local-floor' | 'stage'`

### XrSessionResource

- **类型**: `interface`
- **签名**: `interface XrSessionResource { state; capabilities; referenceSpace; displayRefreshRateHz; passthroughEnabled; historyInvalidatedThisFrame; setReferenceSpace; setPassthrough, … (+1) }`
- **说明**: Public session control resource inserted into the ECS `World`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `state` | 是 | `XrSessionState` |
| `capabilities` | 是 | `XrCapabilities` |
| `referenceSpace` | 是 | `XrReferenceSpace` |
| `displayRefreshRateHz` | 是 | `number` |
| `passthroughEnabled` | 是 | `boolean` |
| `historyInvalidatedThisFrame` | 是 | `boolean` |
| `setReferenceSpace` | 是 | `(space: XrReferenceSpace) => Result<void, XrError>` |
| `setPassthrough` | 是 | `(enabled: boolean) => Result<void, XrError>` |
| `triggerHaptics` | 是 | `(hand: XrHandSide, intent: XrHapticsIntent) => Result<void, XrError>` |

### XrSessionState

- **类型**: `type`
- **签名**: `type XrSessionState = | 'idle' | 'ready' | 'synchronized' | 'visible' | 'focused' | 'stopping' | 'loss-pending' | 'exiting'`

### xrSessionStateFromU32

- **类型**: `function`
- **签名**: `(code: number) => XrSessionState`

### xrSessionStateToU32

- **类型**: `function`
- **签名**: `(state: XrSessionState) => number`

### XrSpatialAnchorRecord

- **类型**: `interface`
- **签名**: `interface XrSpatialAnchorRecord { uuid; label; position; quaternion; createdAtMs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `uuid` | 是 | `string` |
| `label` | 是 | `string` |
| `position` | 是 | `readonly [number, number, number]` |
| `quaternion` | 是 | `readonly [number, number, number, number]` |
| `createdAtMs` | 是 | `number` |

### XrSpatialAnchorStore

- **类型**: `class`
- **签名**: `class XrSpatialAnchorStore { createAnchor(), getAnchor(), listAnchors(), deleteAnchor(), serializeJson(), loadFromJson() }`
- **说明**: Capability-gated persistent Spatial Anchor store (Tier 1 deterministic persistence and OpenXR `XR_FB_spatial_entity_storage` / `XR_EXT_spatial_anchor` contract).

### XrSpatialMesh

- **类型**: `component`
- **签名**: `Component<"XrSpatialMesh", { readonly surfaceKind: "enum"; readonly meshVersion: "u32"; }>`
- **说明**: Marks a world entity representing a reconstructed real-world MR spatial surface.

### XrSpatialMeshData

- **类型**: `type`
- **签名**: `type XrSpatialMeshData = ShapeOf<SchemaOf<typeof XrSpatialMesh>>`

### XrSpatialPlaneDesc

- **类型**: `interface`
- **签名**: `interface XrSpatialPlaneDesc { id; kind; center; halfExtents }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `kind` | 是 | `XrSpatialSurfaceKind` |
| `center` | 是 | `readonly [number, number, number]` |
| `halfExtents` | 是 | `readonly [number, number, number]` |

### XrSpatialSurfaceKind

- **类型**: `type`
- **签名**: `type XrSpatialSurfaceKind = 'unknown' | 'floor' | 'ceiling' | 'wall' | 'table'`

### XrSpatialSurfaceKindValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly unknown: 0; readonly floor: 1; readonly ceiling: 2; readonly wall: 3; readonly table: 4; }>`

### XrStereoCameraPairMutable

- **类型**: `interface`
- **签名**: `interface XrStereoCameraPairMutable { left; right }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `left` | 是 | `XrEyeCameraOutputMutable` |
| `right` | 是 | `XrEyeCameraOutputMutable` |

### XrTeleportHit

- **类型**: `interface`
- **签名**: `interface XrTeleportHit { hit; point; sampleCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hit` | 是 | `boolean` |
| `point` | 是 | `readonly [number, number, number]` |
| `sampleCount` | 是 | `number` |

### XrTransport

- **类型**: `interface`
- **签名**: `interface XrTransport { capabilities; displayRefreshRateHz; referenceSpace; passthroughEnabled; pollFrame; submitFrame; setReferenceSpace; setPassthrough, … (+1) }`
- **说明**: Backend transport implemented by `native-runtime` OpenXR and Tier 1 `MockXrTransport`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `capabilities` | 是 | `XrCapabilities` |
| `displayRefreshRateHz` | 是 | `number` |
| `referenceSpace` | 是 | `XrReferenceSpace` |
| `passthroughEnabled` | 是 | `boolean` |
| `pollFrame` | 是 | `(outBytes: Uint8Array) => Result<number, XrError>` |
| `submitFrame` | 是 | `(desc: Fxs1SubmitDesc) => Result<void, XrError>` |
| `setReferenceSpace` | 是 | `(space: XrReferenceSpace) => Result<void, XrError>` |
| `setPassthrough` | 是 | `(enabled: boolean) => Result<void, XrError>` |
| `triggerHaptics` | 是 | `(hand: XrHandSide, intent: XrHapticsIntent) => Result<void, XrError>` |

### XrUiPaintScheduler

- **类型**: `class`
- **签名**: `class XrUiPaintScheduler { markDirty(), getRasterCount(), stepPaint() }`
- **说明**: Tracks per-panel dirty state so `XrUiPaint` only triggers `vello_gpu` rasterization on dirty frames (`rasterCount` delta == `0` on static HUD frames).

### XrUiPanel

- **类型**: `component`
- **签名**: `Component<"XrUiPanel", { readonly widthMeters: "f32"; readonly heightMeters: "f32"; readonly pixelWidth: "u32"; readonly pixelHeight: "u32"; readonly mode: "enum"; readonly interactive: "bool"; reado…`
- **说明**: Spatial UI surface binding a headless `@forgeax/engine/ui-blitz` document to a physical-meter world panel (submitted as an OpenXR `XrCompositionLayerQuad` or world-space textured mesh).

### XrUiPanelData

- **类型**: `type`
- **签名**: `type XrUiPanelData = ShapeOf<SchemaOf<typeof XrUiPanel>>`

### XrUiPanelHitTarget

- **类型**: `interface`
- **签名**: `interface XrUiPanelHitTarget { worldMatrix; widthMeters; heightMeters; pixelWidth; pixelHeight; doubleSided? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `worldMatrix` | 是 | `ArrayLike<number>` |
| `widthMeters` | 是 | `number` |
| `heightMeters` | 是 | `number` |
| `pixelWidth` | 是 | `number` |
| `pixelHeight` | 是 | `number` |
| `doubleSided` | 否 | `boolean` |

### XrUiPanelModeValue

- **类型**: `const`
- **签名**: `Readonly<{ readonly 'compositor-quad': 0; readonly 'world-mesh': 1; }>`

### XrUiPanelRayHit

- **类型**: `interface`
- **签名**: `interface XrUiPanelRayHit { distance; u; v; logicalX; logicalY }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `distance` | 是 | `number` |
| `u` | 是 | `number` |
| `v` | 是 | `number` |
| `logicalX` | 是 | `number` |
| `logicalY` | 是 | `number` |

### XrUiPointerEvent

- **类型**: `interface`
- **签名**: `interface XrUiPointerEvent { kind; hand; panelEntity; logicalX; logicalY; distance; worldPoint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `XrUiPointerEventKind` |
| `hand` | 是 | `XrHandSide` |
| `panelEntity` | 是 | `EntityHandle` |
| `logicalX` | 是 | `number` |
| `logicalY` | 是 | `number` |
| `distance` | 是 | `number` |
| `worldPoint` | 是 | `readonly [number, number, number]` |

### XrUiPointerEventKind

- **类型**: `type`
- **签名**: `type XrUiPointerEventKind = 'hover' | 'down' | 'up' | 'leave'`

### XrUiPointerTracker

- **类型**: `class`
- **签名**: `class XrUiPointerTracker`

### XrWorldPlugin

- **类型**: `interface`
- **签名**: `interface XrWorldPlugin { name; install }`
- **说明**: ECS world installer returned by `createXrPlugin`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `install` | 是 | `(world: World) => void` |
