# @forgeax/engine/input

> ForgeAX Engine 0.7.1 · Tier: `game` · 70 exports

Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0|1|2)) + browser PointerLock backend for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/input';
```

## Exports

### ActionBinding

- **Kind**: `type`
- **Signature**: `type ActionBinding = | { readonly type: 'key'; readonly key: string } | { readonly type: 'code'; readonly code: string } | { readonly type: 'mouseButton'; readonly button: 0 | 1 | 2 } | { readonly ty…`
- **Summary**: Closed discriminant union for mapping raw input sources to actions.

### ActionConfig

- **Kind**: `interface`
- **Signature**: `interface ActionConfig { action; bindings; deadzone? }`
- **Summary**: An action definition in the InputMap: a semantic name + one or more bindings to raw input sources, plus an optional per-action deadzone override.

| Member | Required | Type |
|---|---|---|
| `action` | yes | `string` |
| `bindings` | yes | `readonly ActionBinding[]` |
| `deadzone` | no | `number` |

### ActionState

- **Kind**: `interface`
- **Signature**: `interface ActionState { action; deadzone; pressed; justPressed; justReleased; strength; raw }`
- **Summary**: Per-frame derived action state.

| Member | Required | Type |
|---|---|---|
| `action` | yes | `string` |
| `deadzone` | yes | `number` |
| `pressed` | yes | `boolean` |
| `justPressed` | yes | `boolean` |
| `justReleased` | yes | `boolean` |
| `strength` | yes | `number` |
| `raw` | yes | `number` |

### attachBrowserInputBackend

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement, options?: BrowserInputBackendOptions) => (() => void) & { backend: InputBackend; }`
- **Summary**: Attach DOM listeners (keydown / keyup / mousedown / mouseup / pointerlockchange / mousemove inside lock / blur) to `canvas` and the surrounding window.

### BrowserInputBackendOptions

- **Kind**: `interface`
- **Signature**: `interface BrowserInputBackendOptions { uiRoot?; document?; window?; pointerLockAllowed?; navigator?; virtualJoysticks?; loadControllerDb?; now?, … (+2) }`
- **Summary**: Options accepted by `attachBrowserInputBackend`.

| Member | Required | Type |
|---|---|---|
| `uiRoot` | no | `Node` |
| `document` | no | `Document` |
| `window` | no | `Window` |
| `pointerLockAllowed` | no | `() => boolean` |
| `navigator` | no | `{ getGamepads?(): (Gamepad \| null)[] }` |
| `virtualJoysticks` | no | `readonly VirtualJoystickConfig[]` |
| `loadControllerDb` | no | `() => Promise<string>` |
| `now` | no | `() => number` |
| `lockProvider` | no | `PointerLockProvider` |
| `onLockError` | no | `(detail: { path: 'w3c' \| 'provider'; cause: unknown }) => void` |

### CanvasInputBoundary

- **Kind**: `interface`
- **Signature**: `interface CanvasInputBoundary { preview; game; owner; grantGame; revokeGame; handleUiEvent; detach }`

| Member | Required | Type |
|---|---|---|
| `preview` | yes | `InputBackend` |
| `game` | yes | `InputBackend` |
| `owner` | yes | `() => 'preview' \| 'game'` |
| `grantGame` | yes | `() => void` |
| `revokeGame` | yes | `() => void` |
| `handleUiEvent` | yes | `(event: Event, host: Node) => boolean` |
| `detach` | yes | `() => void` |

### Capabilities

- **Kind**: `interface`
- **Signature**: `interface Capabilities { gamepad; pointer }`
- **Summary**: Capability snapshot (frozen at backend attach time).

| Member | Required | Type |
|---|---|---|
| `gamepad` | yes | `boolean` |
| `pointer` | yes | `boolean` |

### CompositeBackendOptions

- **Kind**: `interface`
- **Signature**: `interface CompositeBackendOptions { yieldToHuman? }`
- **Summary**: Options controlling the composite merge policy.

| Member | Required | Type |
|---|---|---|
| `yieldToHuman` | no | `boolean` |

### CompositeInputBackend

- **Kind**: `interface`
- **Signature**: `interface CompositeInputBackend { virtualControls; press; release; setButton; addMovement; addWheel; clearInjected; beginInjectedLease, … (+3) }`
- **Summary**: A composite backend: an `InputBackend` (drop-in for `INPUT_BACKEND_KEY`) plus a programmatic injection surface.

| Member | Required | Type |
|---|---|---|
| `virtualControls` | yes | `VirtualControls` |
| `press` | yes | `(key: string) => void` |
| `release` | yes | `(key: string) => void` |
| `setButton` | yes | `(slot: 0 \| 1 \| 2, down: boolean) => void` |
| `addMovement` | yes | `(dx: number, dy: number) => void` |
| `addWheel` | yes | `(notches: number) => void` |
| `clearInjected` | yes | `() => void` |
| `beginInjectedLease` | yes | `() => void` |
| `revokeInjectedLease` | yes | `() => void` |
| `createInjectedLease` | yes | `() => CompositeInputLease` |
| `setYieldToHuman` | yes | `(yield_: boolean) => void` |

### CompositeInputLease

- **Kind**: `interface`
- **Signature**: `interface CompositeInputLease { press; release; setButton; addMovement; addWheel; clearInjected; revokeInjectedLease }`
- **Summary**: Synthetic input exposed to one eval/execution.

| Member | Required | Type |
|---|---|---|
| `press` | yes | `(key: string) => void` |
| `release` | yes | `(key: string) => void` |
| `setButton` | yes | `(slot: 0 \| 1 \| 2, down: boolean) => void` |
| `addMovement` | yes | `(dx: number, dy: number) => void` |
| `addWheel` | yes | `(notches: number) => void` |
| `clearInjected` | yes | `() => void` |
| `revokeInjectedLease` | yes | `() => void` |

### createCanvasInputBoundary

- **Kind**: `function`
- **Signature**: `(source: InputBackend) => CanvasInputBoundary`

### createGamepadFeedback

- **Kind**: `function`
- **Signature**: `() => GamepadFeedback`

### createInputSnapshot

- **Kind**: `function`
- **Signature**: `() => InputSnapshot`
- **Summary**: Construct an empty snapshot for the pre-start window (`engine.run()` has not yet attached a backend).

### deriveActionStates

- **Kind**: `function`
- **Signature**: `(sample: InputBackendSample, inputMap: readonly ActionConfig[], previouslyPressed?: (action: string) => boolean) => ActionState[]`
- **Summary**: Derive per-frame action states from a backend sample and an InputMap.

### diffGamepadFrame

- **Kind**: `function`
- **Signature**: `(prev: ReadonlyMap<number, GamepadSlotSample>, curGamepads: readonly RawGamepadStub[], remapLookup?: (gamepadId: string) => MappingTokens | null) => GamepadSlotSample[]`
- **Summary**: Diff prev vs cur frames for all gamepad slots.

### DOUBLE_TAP_DISTANCE

- **Kind**: `const`
- **Signature**: `10`

### DOUBLE_TAP_INTERVAL_MS

- **Kind**: `const`
- **Signature**: `350`

### GAMEPAD_FEEDBACK_CAPACITY

- **Kind**: `const`
- **Signature**: `32`

### GAMEPAD_FEEDBACK_KEY

- **Kind**: `resource`
- **Signature**: `Resource<GamepadFeedback>`

### GamepadAxisIndex

- **Kind**: `type`
- **Signature**: `type GamepadAxisIndex = 0 | 1 | 2 | 3`

### GamepadButtonIndex

- **Kind**: `type`
- **Signature**: `type GamepadButtonIndex = | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16`
- **Summary**: Standard-layout gamepad button index (0-16 per W3C Gamepad spec).

### GamepadFeedback

- **Kind**: `interface`
- **Signature**: `interface GamepadFeedback { play; stop; readResults; drainIntents; acceptResults; dispose }`

| Member | Required | Type |
|---|---|---|
| `play` | yes | `(target: GamepadFeedbackTarget, effect: GamepadRumble) => GamepadFeedbackAdmission` |
| `stop` | yes | `(target: GamepadFeedbackTarget) => GamepadFeedbackAdmission` |
| `readResults` | yes | `() => readonly GamepadFeedbackResult[]` |
| `drainIntents` | yes | `() => readonly GamepadFeedbackIntent[]` |
| `acceptResults` | yes | `(results: readonly GamepadFeedbackResult[], lost?: number) => void` |
| `dispose` | yes | `() => void` |

### GamepadFeedbackAdmission

- **Kind**: `type`
- **Signature**: `type GamepadFeedbackAdmission = | { readonly ok: true; readonly id: number } | { readonly ok: false; readonly reason: 'invalid' | 'capacity' | 'disposed' }`

### GamepadFeedbackIntent

- **Kind**: `type`
- **Signature**: `type GamepadFeedbackIntent = { readonly id: number; readonly target: GamepadFeedbackTarget; } & ({ readonly kind: 'play'; readonly effect: GamepadRumble } | { readonly kind: 'stop' })`

### GamepadFeedbackResult

- **Kind**: `interface`
- **Signature**: `interface GamepadFeedbackResult { id; status; detail? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `status` | yes | `GamepadFeedbackStatus` |
| `detail` | no | `string` |

### GamepadFeedbackStatus

- **Kind**: `type`
- **Signature**: `type GamepadFeedbackStatus = | 'complete' | 'preempted' | 'invalid' | 'unsupported' | 'disconnected' | 'stale' | 'hidden' | 'busy' | 'rejected' | 'timeout' | 'disposed' | 'result-overflow'`

### GamepadFeedbackTarget

- **Kind**: `interface`
- **Signature**: `interface GamepadFeedbackTarget { attachment; index; generation }`
- **Summary**: Realm-neutral, bounded output.

| Member | Required | Type |
|---|---|---|
| `attachment` | yes | `number` |
| `index` | yes | `number` |
| `generation` | yes | `number` |

### GamepadRumble

- **Kind**: `interface`
- **Signature**: `interface GamepadRumble { durationMs; strongMagnitude; weakMagnitude }`

| Member | Required | Type |
|---|---|---|
| `durationMs` | yes | `number` |
| `strongMagnitude` | yes | `number` |
| `weakMagnitude` | yes | `number` |

### GamepadSlotSample

- **Kind**: `interface`
- **Signature**: `interface GamepadSlotSample { feedbackTarget?; dualRumble?; index; standardMapping; pressed; justPressed; justReleased; buttonValues, … (+1) }`
- **Summary**: Per-slot gamepad frame data produced by `sample()`.

| Member | Required | Type |
|---|---|---|
| `feedbackTarget` | no | `GamepadFeedbackTarget` |
| `dualRumble` | no | `boolean` |
| `index` | yes | `number` |
| `standardMapping` | yes | `boolean` |
| `pressed` | yes | `ReadonlySet<number>` |
| `justPressed` | yes | `ReadonlySet<number>` |
| `justReleased` | yes | `ReadonlySet<number>` |
| `buttonValues` | yes | `ReadonlyMap<number, number>` |
| `axes` | yes | `readonly [number, number, number, number]` |

### GestureEvent

- **Kind**: `type`
- **Signature**: `type GestureEvent = { readonly pointerType: PointerType; readonly timestamp: number; } & ( | { readonly kind: `${'pinch' | 'rotate'}-${'begin' | 'end' | 'cancel'}`; readonly pointerIds: readonly [num…`
- **Summary**: Closed discriminant union of gesture lifecycle + instantaneous events (AC-13).

### GestureState

- **Kind**: `interface`
- **Signature**: `interface GestureState { pinchScale; rotationAngle }`
- **Summary**: Continuous gesture values read each frame via `snap.gesture` (D-4).

| Member | Required | Type |
|---|---|---|
| `pinchScale` | yes | `number` |
| `rotationAngle` | yes | `number` |

### getAxis

- **Kind**: `function`
- **Signature**: `(actionStates: readonly ActionState[], neg: string, pos: string) => number`
- **Summary**: Compose a 1D axis value from two opposing actions.

### getVector

- **Kind**: `function`
- **Signature**: `(actionStates: readonly ActionState[], negX: string, posX: string, negY: string, posY: string, opts?: GetVectorOptions) => { readonly x: number; readonly y: number; }`

### GetVectorOptions

- **Kind**: `interface`
- **Signature**: `interface GetVectorOptions { deadzone? }`
- **Summary**: Options for getVector deadzone override.

| Member | Required | Type |
|---|---|---|
| `deadzone` | no | `number` |

### IDENTITY_GESTURE

- **Kind**: `const`
- **Signature**: `GestureState`
- **Summary**: Identity continuous value (AC-12): no scale, no rotation.

### INPUT_BACKEND_KEY

- **Kind**: `resource`
- **Signature**: `Resource<InputBackend>`

### INPUT_MAP_KEY

- **Kind**: `resource`
- **Signature**: `Resource<readonly ActionConfig[]>`

### INPUT_SNAPSHOT_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<InputSnapshot>`

### InputBackend

- **Kind**: `interface`
- **Signature**: `interface InputBackend { feedback?; virtualControls?; dispatchFeedback?; sample; setPointerLockAllowed?; setInputAllowed?; clear?; detach }`
- **Summary**: Backend protocol consumed by the frame-start scan system.

| Member | Required | Type |
|---|---|---|
| `feedback` | no | `GamepadFeedback` |
| `virtualControls` | no | `VirtualControls` |
| `dispatchFeedback` | no | `(intents: readonly GamepadFeedbackIntent[]) => void` |
| `sample` | yes | `() => InputBackendSample` |
| `setPointerLockAllowed` | no | `(allowed: boolean) => void` |
| `setInputAllowed` | no | `(allowed: boolean) => void` |
| `clear` | no | `() => void` |
| `detach` | yes | `() => void` |

### inputBackendPlugin

- **Kind**: `function`
- **Signature**: `(backend: InputBackend) => Plugin`

### InputBackendSample

- **Kind**: `interface`
- **Signature**: `interface InputBackendSample { feedbackResults?; feedbackLostResults?; downKeys; upKeys; downCodes?; upCodes?; pressedKeys?; pressedCodes?, … (+20) }`
- **Summary**: Snapshot value returned by `InputBackend.sample()` (POD).

| Member | Required | Type |
|---|---|---|
| `feedbackResults` | no | `readonly GamepadFeedbackResult[]` |
| `feedbackLostResults` | no | `number` |
| `downKeys` | yes | `ReadonlySet<string>` |
| `upKeys` | yes | `ReadonlySet<string>` |
| `downCodes` | no | `ReadonlySet<string>` |
| `upCodes` | no | `ReadonlySet<string>` |
| `pressedKeys` | no | `ReadonlySet<string>` |
| `pressedCodes` | no | `ReadonlySet<string>` |
| `buttons` | yes | `readonly [boolean, boolean, boolean]` |
| `xr` | no | `XrInputSample` |
| `pressedButtons` | no | `readonly [boolean, boolean, boolean]` |
| `releasedButtons` | no | `readonly [boolean, boolean, boolean]` |
| `movementX` | yes | `number` |
| `movementY` | yes | `number` |
| `mouseX` | no | `number` |
| `mouseY` | no | `number` |
| `wheelDelta` | yes | `number` |
| `focusReset` | no | `boolean` |
| `focused` | yes | `boolean` |
| `gamepads` | no | `readonly GamepadSlotSample[]` |
| `capabilities` | no | `Capabilities` |
| `pointers` | no | `readonly PointerSample[]` |
| `pointerEvents` | no | `readonly PointerPhaseEvent[]` |
| `virtualAxes` | no | `readonly VirtualAxisSample[]` |
| `virtualButtons` | no | `ReadonlySet<string>` |
| `gestures` | no | `GestureState` |
| `gestureEvents` | no | `readonly GestureEvent[]` |
| `pointerLocked` | yes | `boolean` |

### InputFrameStartScan

- **Kind**: `system`
- **Signature**: `System<readonly []>`
- **Summary**: The frame-start scan system token (M2 — full resource-ification, D-4).

### InputSet

- **Kind**: `system`
- **Signature**: `SystemSet`

### InputSnapshot

- **Kind**: `interface`
- **Signature**: `interface InputSnapshot { focused; focusReset; keyboard; mouse; gamepad; capabilities; pointer; virtualAxis, … (+7) }`
- **Summary**: Frozen value-shape view exposed to user systems via the `InputSnapshot` Resource.

| Member | Required | Type |
|---|---|---|
| `focused` | yes | `boolean` |
| `focusReset` | yes | `boolean` |
| `keyboard` | yes | `{ down(key: string): boolean; justPressed(key: string): boolean; up(key: string): boolean; downCode…` |
| `mouse` | yes | `{ readonly position: { readonly x: number; readonly y: number } \| undefined; readonly movementDelta…` |
| `gamepad` | yes | `(i: number) => { readonly feedbackTarget: GamepadFeedbackTarget \| undefine…` |
| `capabilities` | yes | `Capabilities` |
| `pointer` | yes | `(id: number) => PointerSample & { readonly delta: { readonly x: number; rea…` |
| `virtualAxis` | yes | `(name: string) => { readonly x: number; readonly y: number }` |
| `pointerEvents` | yes | `readonly PointerPhaseEvent[]` |
| `gesture` | yes | `GestureState` |
| `gestureEvents` | yes | `readonly GestureEvent[]` |
| `xr` | yes | `XrInputReader` |
| `action` | yes | `(name: string) => { readonly isPressed: () => boolean; readonly justPressed: …` |
| `getAxis` | yes | `(neg: string, pos: string) => number` |
| `getVector` | yes | `(negX: string, posX: string, negY: string, posY: string, opts?: GetVectorOptions) => { readonly x: number; readonly y: number }` |

### installInputMap

- **Kind**: `function`
- **Signature**: `(world: World, map: readonly ActionConfig[]) => () => void`
- **Summary**: Declare this World's actions and return the release.

### isUiOwnedEvent

- **Kind**: `function`
- **Signature**: `(event: Event, host: Node) => boolean`

### LONG_PRESS_DURATION_MS

- **Kind**: `const`
- **Signature**: `500`

### LONG_PRESS_SLOP

- **Kind**: `const`
- **Signature**: `10`

### makeCompositeBackend

- **Kind**: `function`
- **Signature**: `(inner: InputBackend, options?: CompositeBackendOptions) => CompositeInputBackend`

### MouseButtonIndex

- **Kind**: `type`
- **Signature**: `type MouseButtonIndex = 0 | 1 | 2`
- **Summary**: W3C MouseEvent.button index (0=primary, 1=auxiliary, 2=secondary).

### ownedInputBackendPlugin

- **Kind**: `function`
- **Signature**: `(backend: InputBackend, dispose?: () => void) => Plugin`
- **Summary**: Provide an App-acquired input backend and release its Host listeners with the Fiber.

### PointerLockProvider

- **Kind**: `interface`
- **Signature**: `interface PointerLockProvider { requestLock; exitLock }`
- **Summary**: Lock provider interface (D-2).

| Member | Required | Type |
|---|---|---|
| `requestLock` | yes | `() => void \| Promise<void>` |
| `exitLock` | yes | `() => void` |

### PointerPhaseEvent

- **Kind**: `interface`
- **Signature**: `interface PointerPhaseEvent { pointerId; phase; x; y; pressure; pointerType }`
- **Summary**: Per-frame phase event (down/move/up/cancel queue, one-frame lifecycle).

| Member | Required | Type |
|---|---|---|
| `pointerId` | yes | `number` |
| `phase` | yes | `'down' \| 'move' \| 'up' \| 'cancel'` |
| `x` | yes | `number` |
| `y` | yes | `number` |
| `pressure` | yes | `number` |
| `pointerType` | yes | `PointerType` |

### PointerSample

- **Kind**: `interface`
- **Signature**: `interface PointerSample { pointerId; x; y; pressure; pointerType; active; delta }`
- **Summary**: Per-pointer live state (active contacts tracked by pointerId).

| Member | Required | Type |
|---|---|---|
| `pointerId` | yes | `number` |
| `x` | yes | `number` |
| `y` | yes | `number` |
| `pressure` | yes | `number` |
| `pointerType` | yes | `PointerType` |
| `active` | yes | `boolean` |
| `delta` | yes | `{ readonly x: number; readonly y: number }` |

### PointerType

- **Kind**: `type`
- **Signature**: `type PointerType = 'mouse' | 'pen' | 'touch'`

### resolveUiOwnership

- **Kind**: `function`
- **Signature**: `(event: Event, host: Node) => UiOwnershipResult`

### snapshotFromSample

- **Kind**: `function`
- **Signature**: `(sample: InputBackendSample, actionStates?: readonly ActionState[], previousSnapshot?: InputSnapshot) => InputSnapshot`

### SWIPE_VELOCITY_THRESHOLD

- **Kind**: `const`
- **Signature**: `0.5`

### SWIPE_WINDOW_MS

- **Kind**: `const`
- **Signature**: `100`

### SwipeDirection

- **Kind**: `type`
- **Signature**: `type SwipeDirection = (typeof SWIPE_DIRECTIONS)[number]`

### UiOwnershipResult

- **Kind**: `interface`
- **Signature**: `interface UiOwnershipResult { owned; source }`
- **Summary**: Event-path ownership primitives for browser hosts.

| Member | Required | Type |
|---|---|---|
| `owned` | yes | `boolean` |
| `source` | yes | `'composed-path' \| 'target-fallback' \| 'unknown'` |

### VirtualAxisSample

- **Kind**: `interface`
- **Signature**: `interface VirtualAxisSample { name; x; y }`
- **Summary**: Per-frame virtual axis output (named joystick derived from pointer input).

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `x` | yes | `number` |
| `y` | yes | `number` |

### VirtualControls

- **Kind**: `interface`
- **Signature**: `interface VirtualControls { setAxis; addAxis; setButton; reset }`
- **Summary**: Writer for on-screen controls.

| Member | Required | Type |
|---|---|---|
| `setAxis` | yes | `(name: string, x: number, y: number) => void` |
| `addAxis` | yes | `(name: string, dx: number, dy: number) => void` |
| `setButton` | yes | `(name: string, held: boolean) => void` |
| `reset` | yes | `() => void` |

### VirtualJoystickConfig

- **Kind**: `interface`
- **Signature**: `interface VirtualJoystickConfig { name; mode; region; anchor?; radius; deadzone }`
- **Summary**: Configuration for an on-screen virtual joystick (M3).

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `mode` | yes | `'fixed' \| 'floating'` |
| `region` | yes | `{ readonly x: number; readonly y: number; readonly width: number; readonly height: number; }` |
| `anchor` | no | `{ readonly x: number; readonly y: number } \| undefined` |
| `radius` | yes | `number` |
| `deadzone` | yes | `number` |

### XrControllerInputSample

- **Kind**: `interface`
- **Signature**: `interface XrControllerInputSample { connected; grip; aim; trigger; squeeze; thumbstick; buttonsPressed; buttonsTouched }`

| Member | Required | Type |
|---|---|---|
| `connected` | yes | `boolean` |
| `grip` | yes | `XrPoseSnapshot` |
| `aim` | yes | `XrPoseSnapshot` |
| `trigger` | yes | `number` |
| `squeeze` | yes | `number` |
| `thumbstick` | yes | `readonly [number, number]` |
| `buttonsPressed` | yes | `number` |
| `buttonsTouched` | yes | `number` |

### XrHandInputSample

- **Kind**: `interface`
- **Signature**: `interface XrHandInputSample { tracked; pinchStrength; pinchPosition }`

| Member | Required | Type |
|---|---|---|
| `tracked` | yes | `boolean` |
| `pinchStrength` | yes | `number` |
| `pinchPosition` | yes | `readonly [number, number, number]` |

### XrInputHand

- **Kind**: `type`
- **Signature**: `type XrInputHand = 'left' | 'right'`

### XrInputReader

- **Kind**: `interface`
- **Signature**: `interface XrInputReader { connected; head; controller; hand }`

| Member | Required | Type |
|---|---|---|
| `connected` | yes | `boolean` |
| `head` | yes | `XrPoseSnapshot` |
| `controller` | yes | `(hand: XrInputHand) => XrControllerInputSample` |
| `hand` | yes | `(hand: XrInputHand) => XrHandInputSample` |

### XrInputSample

- **Kind**: `interface`
- **Signature**: `interface XrInputSample { connected; head; controllers?; hands? }`

| Member | Required | Type |
|---|---|---|
| `connected` | yes | `boolean` |
| `head` | yes | `XrPoseSnapshot` |
| `controllers` | no | `Readonly<Partial<Record<XrInputHand, XrControllerInputSample>>>` |
| `hands` | no | `Readonly<Partial<Record<XrInputHand, XrHandInputSample>>>` |

### XrPoseSnapshot

- **Kind**: `interface`
- **Signature**: `interface XrPoseSnapshot { valid; position; quaternion }`

| Member | Required | Type |
|---|---|---|
| `valid` | yes | `boolean` |
| `position` | yes | `readonly [number, number, number]` |
| `quaternion` | yes | `readonly [number, number, number, number]` |
