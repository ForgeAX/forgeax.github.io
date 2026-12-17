# @forgeax/engine/xr

> ForgeAX Engine 0.7.1 · Tier: `game` · 109 exports

Vendor-neutral OpenXR 1.1 Full-Space ECS core, FXR1 zero-allocation binary frame codec, spatial UI ray bridge, and Tier 1 mock XR transport.

```ts
import { ... } from '@forgeax/engine/xr';
```

## Exports

### applySnapTurnToXrOrigin

- **Kind**: `function`
- **Signature**: `(world: World, originEntity: EntityHandle, headTrackingPos: readonly [number, number, number], deltaYawRadians: number) => boolean`
- **Summary**: Applies a comfort snap-turn around the user's current head XZ pivot in world space (so turning in place never swings the user laterally around the room origin).

### applyTeleportToXrOrigin

- **Kind**: `function`
- **Signature**: `(world: World, originEntity: EntityHandle, headTrackingPos: readonly [number, number, number], targetWorldPos: readonly [number, number, number]) => boolean`
- **Summary**: Teleports `XrOrigin` so the user's current physical head XZ lands precisely at `targetWorldPos` without resetting or fighting the OpenXR tracking space.

### computeIso9241Throughput

- **Kind**: `function`
- **Signature**: `(trials: readonly FittsLawTrial[]) => Iso9241Summary`
- **Summary**: Computes ISO 9241-9 Index of Difficulty (`log2(D/W + 1)`) and Throughput (`bits/s`).

### createFxr1FrameState

- **Kind**: `function`
- **Signature**: `() => Fxr1FrameState`

### createNativeXrTransport

- **Kind**: `function`
- **Signature**: `(host: ForgeaxNativeXrHost, options?: NativeXrTransportOptions) => Result<NativeXrTransport, XrError>`
- **Summary**: Probes capabilities and opens a Layer 1 native XR session (`'openxr'` or Tier 1 `'simulated'`) returning a ready `NativeXrTransport` or a structured `XrError`.

### createXrPlugin

- **Kind**: `function`
- **Signature**: `(transport: XrTransport) => XrWorldPlugin`
- **Summary**: Creates the vendor-neutral `@forgeax/engine-xr` plugin registering frame ingestion and tracking-space rig synchronization on the ECS `Update` schedule.

### createXrStereoCameraPair

- **Kind**: `function`
- **Signature**: `() => XrStereoCameraPairMutable`

### decodeFxr1Frame

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, out: Fxr1FrameState) => Result<Fxr1FrameState, XrError<"xr-abi-version-mismatch">>`
- **Summary**: Decodes an `FXR1` binary packet into a pre-allocated `Fxr1FrameState` with zero heap allocation.

### encodeFxr1Frame

- **Kind**: `function`
- **Signature**: `(state: Fxr1FrameState, out: Uint8Array) => Result<number, XrError<"xr-abi-version-mismatch">>`
- **Summary**: Encodes an `Fxr1FrameState` into a pre-allocated byte buffer (`length >= FXR1_TOTAL_BYTES`).

### encodeFxs1Submit

- **Kind**: `function`
- **Signature**: `(desc: Fxs1SubmitDesc, out: Uint8Array) => Result<number, XrError<"xr-abi-version-mismatch">>`

### evaluateHandPinch

- **Kind**: `function`
- **Signature**: `(joints: Float32Array, tracked: boolean, prevPinching?: boolean) => XrHandPinchState`
- **Summary**: Evaluates thumb-tip (`5`) to index-tip (`10`) pinch state from an `FXR1` 26-joint hand buffer (`8` floats per joint: `pos[3], quat[4], radius`).

### FittsLawTrial

- **Kind**: `interface`
- **Signature**: `interface FittsLawTrial { amplitudeMeters; targetWidthMeters; movementTimeSeconds; hit }`
- **Summary**: One completed ISO 9241-9 3D Fitts' Law target-selection trial.

| Member | Required | Type |
|---|---|---|
| `amplitudeMeters` | yes | `number` |
| `targetWidthMeters` | yes | `number` |
| `movementTimeSeconds` | yes | `number` |
| `hit` | yes | `boolean` |

### ForgeaxNativeXrHost

- **Kind**: `interface`
- **Signature**: `interface ForgeaxNativeXrHost { xrProbeCapabilitiesJson?; xrSessionCreate?; xrSessionDispose?; xrWaitAndPollFrameFxr1?; xrSubmitFrameFxs1?; xrSetReferenceSpace?; xrSetPassthrough?; xrTriggerHaptics?, … (+2) }`
- **Summary**: Minimal duck-typed subset of `ForgeaxNativeCAbiHost` (`@forgeax/engine-native-runtime`) required by `NativeXrTransport`.

| Member | Required | Type |
|---|---|---|
| `xrProbeCapabilitiesJson` | no | `() => string` |
| `xrSessionCreate` | no | `(configJson: string) => bigint` |
| `xrSessionDispose` | no | `(session: bigint) => void` |
| `xrWaitAndPollFrameFxr1` | no | `(session: bigint) => Uint8Array` |
| `xrSubmitFrameFxs1` | no | `(session: bigint, submitBytes: Uint8Array) => number` |
| `xrSetReferenceSpace` | no | `(session: bigint, spaceKind: number) => number` |
| `xrSetPassthrough` | no | `(session: bigint, enabled: boolean) => number` |
| `xrTriggerHaptics` | no | `( session: bigint, hand: number, amplitude: number, durationNs: bigint, frequencyHz: number, ) => n…` |
| `xrUiLayerCreate` | no | `(session: bigint, width: number, height: number) => bigint` |
| `xrUiLayerDestroy` | no | `(session: bigint, layer: bigint) => void` |

### FXR1_CONTROLLER_ACTIVE

- **Kind**: `const`
- **Signature**: `number`

### FXR1_CONTROLLER_AIM_VALID

- **Kind**: `const`
- **Signature**: `number`

### FXR1_CONTROLLER_GRIP_VALID

- **Kind**: `const`
- **Signature**: `number`

### FXR1_FLAG_LEFT_HAND_TRACKED

- **Kind**: `const`
- **Signature**: `number`

### FXR1_FLAG_REF_SPACE_RESET

- **Kind**: `const`
- **Signature**: `number`

### FXR1_FLAG_RIGHT_HAND_TRACKED

- **Kind**: `const`
- **Signature**: `number`

### FXR1_FLAG_SHOULD_RENDER

- **Kind**: `const`
- **Signature**: `number`

### FXR1_FLAG_VIEWS_VALID

- **Kind**: `const`
- **Signature**: `number`

### FXR1_HEADER_AND_BODY_BYTES

- **Kind**: `const`
- **Signature**: `348`

### FXR1_MAGIC

- **Kind**: `const`
- **Signature**: `827480134`
- **Summary**: ASCII `"FXR1"` (`0x31525846`) little-endian magic for runtime -> JS XR frame packets.

### FXR1_TOTAL_BYTES

- **Kind**: `const`
- **Signature**: `number`

### FXR1_VERSION

- **Kind**: `const`
- **Signature**: `1`

### Fxr1FrameState

- **Kind**: `interface`
- **Signature**: `interface Fxr1FrameState { frameToken; predictedDisplayTimeNs; predictedDisplayPeriodNs; sessionState; flags; shouldRender; viewsValid; leftHandTracked, … (+8) }`
- **Summary**: Reusable zero-allocation decoded view of one `FXR1` binary XR frame packet.

| Member | Required | Type |
|---|---|---|
| `frameToken` | yes | `bigint` |
| `predictedDisplayTimeNs` | yes | `bigint` |
| `predictedDisplayPeriodNs` | yes | `bigint` |
| `sessionState` | yes | `XrSessionState` |
| `flags` | yes | `number` |
| `shouldRender` | yes | `boolean` |
| `viewsValid` | yes | `boolean` |
| `leftHandTracked` | yes | `boolean` |
| `rightHandTracked` | yes | `boolean` |
| `referenceSpaceReset` | yes | `boolean` |
| `viewCount` | yes | `number` |
| `head` | yes | `XrPoseMutable` |
| `views` | yes | `readonly [XrEyeViewMutable, XrEyeViewMutable]` |
| `controllers` | yes | `readonly [XrControllerStateMutable, XrControllerStateMutable]` |
| `leftHandJoints` | yes | `Float32Array` |
| `rightHandJoints` | yes | `Float32Array` |

### FXS1_FLAG_ALPHA_BLEND

- **Kind**: `const`
- **Signature**: `number`

### FXS1_FLAG_SUBMIT_DEPTH

- **Kind**: `const`
- **Signature**: `number`

### FXS1_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `24`

### FXS1_MAGIC

- **Kind**: `const`
- **Signature**: `827545670`
- **Summary**: ASCII `"FXS1"` (`0x31535846`) little-endian magic for JS -> runtime XR submit packets.

### FXS1_UI_LAYER_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `48`

### FXS1_VERSION

- **Kind**: `const`
- **Signature**: `1`

### Fxs1SubmitDesc

- **Kind**: `interface`
- **Signature**: `interface Fxs1SubmitDesc { frameToken; submitDepth; alphaBlend; uiLayers }`

| Member | Required | Type |
|---|---|---|
| `frameToken` | yes | `bigint` |
| `submitDepth` | yes | `boolean` |
| `alphaBlend` | yes | `boolean` |
| `uiLayers` | yes | `readonly Fxs1UiQuadLayerDesc[]` |

### Fxs1UiQuadLayerDesc

- **Kind**: `interface`
- **Signature**: `interface Fxs1UiQuadLayerDesc { layerHandle; pos; quat; widthMeters; heightMeters; opacity }`

| Member | Required | Type |
|---|---|---|
| `layerHandle` | yes | `number` |
| `pos` | yes | `readonly [number, number, number]` |
| `quat` | yes | `readonly [number, number, number, number]` |
| `widthMeters` | yes | `number` |
| `heightMeters` | yes | `number` |
| `opacity` | yes | `number` |

### intersectRayXrUiPanel

- **Kind**: `function`
- **Signature**: `(ray: XrRay3, panel: XrUiPanelHitTarget) => XrUiPanelRayHit | null`
- **Summary**: Intersects a 3D world ray with an `XrUiPanel` centered at its entity origin on the local XY plane facing `+Z` (`+X` right, `+Y` up).

### Iso9241Summary

- **Kind**: `interface`
- **Signature**: `interface Iso9241Summary { trialCount; hitRate; meanIndexOfDifficultyBits; meanMovementTimeSeconds; throughputBitsPerSecond }`

| Member | Required | Type |
|---|---|---|
| `trialCount` | yes | `number` |
| `hitRate` | yes | `number` |
| `meanIndexOfDifficultyBits` | yes | `number` |
| `meanMovementTimeSeconds` | yes | `number` |
| `throughputBitsPerSecond` | yes | `number` |

### MockXrHapticsRecord

- **Kind**: `interface`
- **Signature**: `interface MockXrHapticsRecord { hand; intent }`

| Member | Required | Type |
|---|---|---|
| `hand` | yes | `XrHandSide` |
| `intent` | yes | `XrHapticsIntent` |

### MockXrTransport

- **Kind**: `class`
- **Signature**: `class MockXrTransport { pollFrame(), submitFrame(), setReferenceSpace(), setPassthrough(), triggerHaptics() }`
- **Summary**: Tier 1 deterministic desktop/CI OpenXR transport.

### MockXrTransportOptions

- **Kind**: `interface`
- **Signature**: `interface MockXrTransportOptions { capabilities?; displayRefreshRateHz?; referenceSpace? }`

| Member | Required | Type |
|---|---|---|
| `capabilities` | no | `Partial<XrCapabilities>` |
| `displayRefreshRateHz` | no | `number` |
| `referenceSpace` | no | `XrReferenceSpace` |

### NativeXrTransport

- **Kind**: `class`
- **Signature**: `class NativeXrTransport { pollFrame(), submitFrame(), setReferenceSpace(), setPassthrough(), triggerHaptics(), createUiLayer(), destroyUiLayer(), dispose() }`
- **Summary**: Layer 1 C-ABI `XrTransport` backed by `@forgeax/engine-native-runtime`.

### NativeXrTransportOptions

- **Kind**: `interface`
- **Signature**: `interface NativeXrTransportOptions { mode?; referenceSpace?; displayRefreshRateHz? }`

| Member | Required | Type |
|---|---|---|
| `mode` | no | `'openxr' \| 'simulated'` |
| `referenceSpace` | no | `XrReferenceSpace` |
| `displayRefreshRateHz` | no | `number` |

### sampleParabolicTeleportArc

- **Kind**: `function`
- **Signature**: `(origin: readonly [number, number, number], forward: readonly [number, number, number], options?: XrParabolicArcOptions, outSamples?: Float32Array) => XrTeleportHit`
- **Summary**: Samples a ballistic parabolic teleport arc from a controller aim pose in world space.

### setFxr1HandJoint

- **Kind**: `function`
- **Signature**: `(joints: Float32Array, jointIndex: number, pos: readonly [number, number, number], radius?: number) => void`
- **Summary**: Writes one joint pose into a 26-joint `FXR1` hand buffer (helper for Tier 1 scripts).

### setXrEnvironmentBlendMode

- **Kind**: `function`
- **Signature**: `(session: XrSessionResource, mode: XrEnvironmentBlendMode) => Result<XrEnvironmentBlendMode, XrError>`
- **Summary**: Capability-gated MR Passthrough blend mode helper (`XR_ENVIRONMENT_BLEND_MODE_ALPHA_BLEND`).

### spawnXrSpatialSurfaceEntity

- **Kind**: `function`
- **Signature**: `(world: World, desc: XrSpatialPlaneDesc) => EntityHandle`
- **Summary**: Spawns an ECS `XrSpatialMesh` entity representing a reconstructed real-world surface (e.g.

### stepXrGrabInteraction

- **Kind**: `function`
- **Signature**: `(world: World, frame: Fxr1FrameState, tracker: XrGrabTracker, dtSeconds: number, session?: XrSessionResource) => XrGrabEventLog`
- **Summary**: Updates direct 6DoF grab/hold/throw for both hands against all `XrGrabbable` entities.

### stepXrHandPinchGrab

- **Kind**: `function`
- **Signature**: `(world: World, originEntity: EntityHandle, frame: Fxr1FrameState, pinchTracker: XrHandPinchTracker, grabTracker: XrGrabTracker, dtSeconds: number) => XrGrabEventLog`

### stepXrUiPointerRouting

- **Kind**: `function`
- **Signature**: `(world: World, frame: Fxr1FrameState, tracker: XrUiPointerTracker) => XrUiPointerEvent[]`
- **Summary**: Routes 6DoF controller aim rays onto all visible, interactive `XrUiPanel` entities in world space and produces structured logical-pixel pointer events consumable by headless `@forgeax/engine/ui-blitz`

### syncXrStereoCameras

- **Kind**: `function`
- **Signature**: `(world: World, originEntity: EntityHandle, frame: Fxr1FrameState, out: XrStereoCameraPairMutable) => boolean`
- **Summary**: Composes `XrOrigin.GlobalTransform.world × FXR1.views[0|1]` into reusable stereo world-space camera descriptors with zero heap allocation per frame.

### XR_FRAME_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<Fxr1FrameState>`

### XR_HAND_JOINT_COUNT

- **Kind**: `const`
- **Signature**: `26`

### XR_SESSION_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<XrSessionResource>`

### XR_TRANSPORT_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<XrTransport>`

### XrCapabilities

- **Kind**: `interface`
- **Signature**: `interface XrCapabilities { multiview; foveation; handTracking; depthLayer; passthrough; bodyTracking; maxLayerCount; supportedReferenceSpaces }`
- **Summary**: Capability snapshot discovered dynamically from the active OpenXR 1.1 runtime.

| Member | Required | Type |
|---|---|---|
| `multiview` | yes | `boolean` |
| `foveation` | yes | `boolean` |
| `handTracking` | yes | `boolean` |
| `depthLayer` | yes | `boolean` |
| `passthrough` | yes | `boolean` |
| `bodyTracking` | yes | `boolean` |
| `maxLayerCount` | yes | `number` |
| `supportedReferenceSpaces` | yes | `readonly XrReferenceSpace[]` |

### XrController

- **Kind**: `component`
- **Signature**: `Component<"XrController", { readonly hand: "enum"; readonly poseSpace: "enum"; }>`
- **Summary**: 6DoF spatial controller anchor synced from `FXR1.controllers[hand]`.

### XrControllerData

- **Kind**: `type`
- **Signature**: `type XrControllerData = ShapeOf<SchemaOf<typeof XrController>>`

### XrControllerStateMutable

- **Kind**: `interface`
- **Signature**: `interface XrControllerStateMutable { flags; grip; aim; trigger; squeeze; thumbstickX; thumbstickY; buttonsPressed, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `flags` | yes | `number` |
| `grip` | yes | `XrPoseMutable` |
| `aim` | yes | `XrPoseMutable` |
| `trigger` | yes | `number` |
| `squeeze` | yes | `number` |
| `thumbstickX` | yes | `number` |
| `thumbstickY` | yes | `number` |
| `buttonsPressed` | yes | `number` |
| `buttonsTouched` | yes | `number` |
| `linearVelocity` | yes | `Float32Array` |

### XrEnvironmentBlendMode

- **Kind**: `type`
- **Signature**: `type XrEnvironmentBlendMode = 'opaque' | 'alpha-blend'`

### xrErr

- **Kind**: `function`
- **Signature**: `<Code extends XrErrorCode>(code: Code, expected: string, hint: string, detail?: XrErrorDetail) => Result<never, XrError<Code>>`

### XrError

- **Kind**: `interface`
- **Signature**: `interface XrError { code; expected; hint; detail? }`
- **Summary**: Structured XR failure returned through `Result<T, XrError>`.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `Code` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `XrErrorDetail` |

### XrErrorCode

- **Kind**: `type`
- **Signature**: `type XrErrorCode = | 'xr-runtime-unavailable' | 'xr-loader-init-failed' | 'xr-vulkan-interop-failed' | 'xr-session-lost' | 'xr-session-not-running' | 'xr-swapchain-acquire-failed' | 'xr-swapchain-for…`
- **Summary**: Closed XR error code union aligned with the Native OpenXR 1.1 ECS contract.

### XrEyeCameraOutputMutable

- **Kind**: `interface`
- **Signature**: `interface XrEyeCameraOutputMutable { worldPos; worldQuat; tanLeft; tanRight; tanUp; tanDown }`

| Member | Required | Type |
|---|---|---|
| `worldPos` | yes | `Float32Array` |
| `worldQuat` | yes | `Float32Array` |
| `tanLeft` | yes | `number` |
| `tanRight` | yes | `number` |
| `tanUp` | yes | `number` |
| `tanDown` | yes | `number` |

### XrEyeViewMutable

- **Kind**: `interface`
- **Signature**: `interface XrEyeViewMutable { pose; tanLeft; tanRight; tanUp; tanDown }`

| Member | Required | Type |
|---|---|---|
| `pose` | yes | `XrPoseMutable` |
| `tanLeft` | yes | `number` |
| `tanRight` | yes | `number` |
| `tanUp` | yes | `number` |
| `tanDown` | yes | `number` |

### XrGrabbable

- **Kind**: `component`
- **Signature**: `Component<"XrGrabbable", { readonly grabRadius: "f32"; readonly throwVelocityScale: "f32"; readonly grabbedByHand: "i32"; }>`
- **Summary**: Marks a world entity as directly grabbable by 6DoF XR controllers or pinched hands.

### XrGrabbableData

- **Kind**: `type`
- **Signature**: `type XrGrabbableData = ShapeOf<SchemaOf<typeof XrGrabbable>>`

### XrGrabEventLog

- **Kind**: `interface`
- **Signature**: `interface XrGrabEventLog { grabbed; released }`

| Member | Required | Type |
|---|---|---|
| `grabbed` | yes | `Array<{ readonly entity: EntityHandle; readonly hand: XrHandSide }>` |
| `released` | yes | `XrGrabReleaseEvent[]` |

### XrGrabReleaseEvent

- **Kind**: `interface`
- **Signature**: `interface XrGrabReleaseEvent { entity; hand; linearVelocity }`

| Member | Required | Type |
|---|---|---|
| `entity` | yes | `EntityHandle` |
| `hand` | yes | `XrHandSide` |
| `linearVelocity` | yes | `readonly [number, number, number]` |

### XrGrabTracker

- **Kind**: `class`
- **Signature**: `class XrGrabTracker { recordPosition(), resetHistory(), computeReleaseVelocity() }`

### XrHand

- **Kind**: `component`
- **Signature**: `Component<"XrHand", { readonly hand: "enum"; }>`
- **Summary**: 26-joint articulated hand tracking marker synced from `FXR1.{left,right}HandJoints`.

### XrHandData

- **Kind**: `type`
- **Signature**: `type XrHandData = ShapeOf<SchemaOf<typeof XrHand>>`

### XrHandJointIndex

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly palm: 0; readonly wrist: 1; readonly thumbMetacarpal: 2; readonly thumbProximal: 3; readonly thumbDistal: 4; readonly thumbTip: 5; readonly indexMetacarpal: 6; readonly indexProxi…`
- **Summary**: Standard Khronos `XR_EXT_hand_tracking` 26-joint indices (`XrHandJointEXT`).

### XrHandPinchState

- **Kind**: `interface`
- **Signature**: `interface XrHandPinchState { tracked; pinching; pinchStrength; distanceMeters; midpoint }`

| Member | Required | Type |
|---|---|---|
| `tracked` | yes | `boolean` |
| `pinching` | yes | `boolean` |
| `pinchStrength` | yes | `number` |
| `distanceMeters` | yes | `number` |
| `midpoint` | yes | `readonly [number, number, number]` |

### XrHandPinchTracker

- **Kind**: `class`
- **Signature**: `class XrHandPinchTracker`

### XrHandSide

- **Kind**: `type`
- **Signature**: `type XrHandSide = 'left' | 'right'`

### XrHandValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly left: 0; readonly right: 1; }>`

### XrHapticsIntent

- **Kind**: `interface`
- **Signature**: `interface XrHapticsIntent { amplitude; durationNs; frequencyHz }`

| Member | Required | Type |
|---|---|---|
| `amplitude` | yes | `number` |
| `durationNs` | yes | `bigint` |
| `frequencyHz` | yes | `number` |

### XrHead

- **Kind**: `component`
- **Signature**: `Component<"XrHead", { readonly active: "bool"; }>`
- **Summary**: Head-mounted display tracking anchor synced from `FXR1.head`.

### XrHeadData

- **Kind**: `type`
- **Signature**: `type XrHeadData = ShapeOf<SchemaOf<typeof XrHead>>`

### XrOrigin

- **Kind**: `component`
- **Signature**: `Component<"XrOrigin", { readonly trackingScale: "f32"; }>`
- **Summary**: Tracking-space root entity in the World.

### XrOriginData

- **Kind**: `type`
- **Signature**: `type XrOriginData = ShapeOf<SchemaOf<typeof XrOrigin>>`

### XrParabolicArcOptions

- **Kind**: `interface`
- **Signature**: `interface XrParabolicArcOptions { speed?; gravity?; stepDt?; maxSteps?; floorY?; testSegment? }`

| Member | Required | Type |
|---|---|---|
| `speed` | no | `number` |
| `gravity` | no | `number` |
| `stepDt` | no | `number` |
| `maxSteps` | no | `number` |
| `floorY` | no | `number` |
| `testSegment` | no | `( from: readonly [number, number, number], to: readonly [number, number, number], ) => readonly [nu…` |

### XrPoseMutable

- **Kind**: `interface`
- **Signature**: `interface XrPoseMutable { pos; quat }`

| Member | Required | Type |
|---|---|---|
| `pos` | yes | `Float32Array` |
| `quat` | yes | `Float32Array` |

### XrPoseSpaceValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly grip: 0; readonly aim: 1; }>`

### XrRay3

- **Kind**: `interface`
- **Signature**: `interface XrRay3 { origin; direction }`
- **Summary**: 3D ray -> oriented `XrUiPanel` intersection producing normalized UV and `@forgeax/engine/ui-blitz` logical viewport pixel coordinates (top-left origin).

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `readonly [number, number, number]` |
| `direction` | yes | `readonly [number, number, number]` |

### XrReferenceSpace

- **Kind**: `type`
- **Signature**: `type XrReferenceSpace = 'local' | 'local-floor' | 'stage'`

### XrSessionResource

- **Kind**: `interface`
- **Signature**: `interface XrSessionResource { state; capabilities; referenceSpace; displayRefreshRateHz; passthroughEnabled; historyInvalidatedThisFrame; setReferenceSpace; setPassthrough, … (+1) }`
- **Summary**: Public session control resource inserted into the ECS `World`.

| Member | Required | Type |
|---|---|---|
| `state` | yes | `XrSessionState` |
| `capabilities` | yes | `XrCapabilities` |
| `referenceSpace` | yes | `XrReferenceSpace` |
| `displayRefreshRateHz` | yes | `number` |
| `passthroughEnabled` | yes | `boolean` |
| `historyInvalidatedThisFrame` | yes | `boolean` |
| `setReferenceSpace` | yes | `(space: XrReferenceSpace) => Result<void, XrError>` |
| `setPassthrough` | yes | `(enabled: boolean) => Result<void, XrError>` |
| `triggerHaptics` | yes | `(hand: XrHandSide, intent: XrHapticsIntent) => Result<void, XrError>` |

### XrSessionState

- **Kind**: `type`
- **Signature**: `type XrSessionState = | 'idle' | 'ready' | 'synchronized' | 'visible' | 'focused' | 'stopping' | 'loss-pending' | 'exiting'`

### xrSessionStateFromU32

- **Kind**: `function`
- **Signature**: `(code: number) => XrSessionState`

### xrSessionStateToU32

- **Kind**: `function`
- **Signature**: `(state: XrSessionState) => number`

### XrSpatialAnchorRecord

- **Kind**: `interface`
- **Signature**: `interface XrSpatialAnchorRecord { uuid; label; position; quaternion; createdAtMs }`

| Member | Required | Type |
|---|---|---|
| `uuid` | yes | `string` |
| `label` | yes | `string` |
| `position` | yes | `readonly [number, number, number]` |
| `quaternion` | yes | `readonly [number, number, number, number]` |
| `createdAtMs` | yes | `number` |

### XrSpatialAnchorStore

- **Kind**: `class`
- **Signature**: `class XrSpatialAnchorStore { createAnchor(), getAnchor(), listAnchors(), deleteAnchor(), serializeJson(), loadFromJson() }`
- **Summary**: Capability-gated persistent Spatial Anchor store (Tier 1 deterministic persistence and OpenXR `XR_FB_spatial_entity_storage` / `XR_EXT_spatial_anchor` contract).

### XrSpatialMesh

- **Kind**: `component`
- **Signature**: `Component<"XrSpatialMesh", { readonly surfaceKind: "enum"; readonly meshVersion: "u32"; }>`
- **Summary**: Marks a world entity representing a reconstructed real-world MR spatial surface.

### XrSpatialMeshData

- **Kind**: `type`
- **Signature**: `type XrSpatialMeshData = ShapeOf<SchemaOf<typeof XrSpatialMesh>>`

### XrSpatialPlaneDesc

- **Kind**: `interface`
- **Signature**: `interface XrSpatialPlaneDesc { id; kind; center; halfExtents }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `kind` | yes | `XrSpatialSurfaceKind` |
| `center` | yes | `readonly [number, number, number]` |
| `halfExtents` | yes | `readonly [number, number, number]` |

### XrSpatialSurfaceKind

- **Kind**: `type`
- **Signature**: `type XrSpatialSurfaceKind = 'unknown' | 'floor' | 'ceiling' | 'wall' | 'table'`

### XrSpatialSurfaceKindValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly unknown: 0; readonly floor: 1; readonly ceiling: 2; readonly wall: 3; readonly table: 4; }>`

### XrStereoCameraPairMutable

- **Kind**: `interface`
- **Signature**: `interface XrStereoCameraPairMutable { left; right }`

| Member | Required | Type |
|---|---|---|
| `left` | yes | `XrEyeCameraOutputMutable` |
| `right` | yes | `XrEyeCameraOutputMutable` |

### XrTeleportHit

- **Kind**: `interface`
- **Signature**: `interface XrTeleportHit { hit; point; sampleCount }`

| Member | Required | Type |
|---|---|---|
| `hit` | yes | `boolean` |
| `point` | yes | `readonly [number, number, number]` |
| `sampleCount` | yes | `number` |

### XrTransport

- **Kind**: `interface`
- **Signature**: `interface XrTransport { capabilities; displayRefreshRateHz; referenceSpace; passthroughEnabled; pollFrame; submitFrame; setReferenceSpace; setPassthrough, … (+1) }`
- **Summary**: Backend transport implemented by `native-runtime` OpenXR and Tier 1 `MockXrTransport`.

| Member | Required | Type |
|---|---|---|
| `capabilities` | yes | `XrCapabilities` |
| `displayRefreshRateHz` | yes | `number` |
| `referenceSpace` | yes | `XrReferenceSpace` |
| `passthroughEnabled` | yes | `boolean` |
| `pollFrame` | yes | `(outBytes: Uint8Array) => Result<number, XrError>` |
| `submitFrame` | yes | `(desc: Fxs1SubmitDesc) => Result<void, XrError>` |
| `setReferenceSpace` | yes | `(space: XrReferenceSpace) => Result<void, XrError>` |
| `setPassthrough` | yes | `(enabled: boolean) => Result<void, XrError>` |
| `triggerHaptics` | yes | `(hand: XrHandSide, intent: XrHapticsIntent) => Result<void, XrError>` |

### XrUiPaintScheduler

- **Kind**: `class`
- **Signature**: `class XrUiPaintScheduler { markDirty(), getRasterCount(), stepPaint() }`
- **Summary**: Tracks per-panel dirty state so `XrUiPaint` only triggers `vello_gpu` rasterization on dirty frames (`rasterCount` delta == `0` on static HUD frames).

### XrUiPanel

- **Kind**: `component`
- **Signature**: `Component<"XrUiPanel", { readonly widthMeters: "f32"; readonly heightMeters: "f32"; readonly pixelWidth: "u32"; readonly pixelHeight: "u32"; readonly mode: "enum"; readonly interactive: "bool"; reado…`
- **Summary**: Spatial UI surface binding a headless `@forgeax/engine/ui-blitz` document to a physical-meter world panel (submitted as an OpenXR `XrCompositionLayerQuad` or world-space textured mesh).

### XrUiPanelData

- **Kind**: `type`
- **Signature**: `type XrUiPanelData = ShapeOf<SchemaOf<typeof XrUiPanel>>`

### XrUiPanelHitTarget

- **Kind**: `interface`
- **Signature**: `interface XrUiPanelHitTarget { worldMatrix; widthMeters; heightMeters; pixelWidth; pixelHeight; doubleSided? }`

| Member | Required | Type |
|---|---|---|
| `worldMatrix` | yes | `ArrayLike<number>` |
| `widthMeters` | yes | `number` |
| `heightMeters` | yes | `number` |
| `pixelWidth` | yes | `number` |
| `pixelHeight` | yes | `number` |
| `doubleSided` | no | `boolean` |

### XrUiPanelModeValue

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly 'compositor-quad': 0; readonly 'world-mesh': 1; }>`

### XrUiPanelRayHit

- **Kind**: `interface`
- **Signature**: `interface XrUiPanelRayHit { distance; u; v; logicalX; logicalY }`

| Member | Required | Type |
|---|---|---|
| `distance` | yes | `number` |
| `u` | yes | `number` |
| `v` | yes | `number` |
| `logicalX` | yes | `number` |
| `logicalY` | yes | `number` |

### XrUiPointerEvent

- **Kind**: `interface`
- **Signature**: `interface XrUiPointerEvent { kind; hand; panelEntity; logicalX; logicalY; distance; worldPoint }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `XrUiPointerEventKind` |
| `hand` | yes | `XrHandSide` |
| `panelEntity` | yes | `EntityHandle` |
| `logicalX` | yes | `number` |
| `logicalY` | yes | `number` |
| `distance` | yes | `number` |
| `worldPoint` | yes | `readonly [number, number, number]` |

### XrUiPointerEventKind

- **Kind**: `type`
- **Signature**: `type XrUiPointerEventKind = 'hover' | 'down' | 'up' | 'leave'`

### XrUiPointerTracker

- **Kind**: `class`
- **Signature**: `class XrUiPointerTracker`

### XrWorldPlugin

- **Kind**: `interface`
- **Signature**: `interface XrWorldPlugin { name; install }`
- **Summary**: ECS world installer returned by `createXrPlugin`.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `install` | yes | `(world: World) => void` |
