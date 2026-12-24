# @forgeax/engine/input

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 48 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/input';
```

## 导出符号

### attachBrowserInputBackend

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement, options?: BrowserInputBackendOptions) => (() => void) & { backend: InputBackend; }`
- **说明**: Attach DOM listeners (keydown / keyup / mousedown / mouseup / pointerlockchange / mousemove inside lock / blur) to `canvas` and the surrounding window.

### BrowserInputBackendOptions

- **类型**: `interface`
- **签名**: `interface BrowserInputBackendOptions { uiRoot?; document?; window?; pointerLockAllowed?; navigator?; loadControllerDb?; lockProvider?; onLockError? }`
- **说明**: Options accepted by `attachBrowserInputBackend`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `uiRoot` | 否 | `Node` |
| `document` | 否 | `Document` |
| `window` | 否 | `Window` |
| `pointerLockAllowed` | 否 | `() => boolean` |
| `navigator` | 否 | `{ getGamepads?(): (Gamepad \| null)[] }` |
| `loadControllerDb` | 否 | `() => Promise<string>` |
| `lockProvider` | 否 | `PointerLockProvider` |
| `onLockError` | 否 | `(detail: { path: 'w3c' \| 'provider'; cause: unknown }) => void` |

### CanvasInputBoundary

- **类型**: `interface`
- **签名**: `interface CanvasInputBoundary { preview; game; owner; grantGame; revokeGame; handleUiEvent; detach }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `preview` | 是 | `InputBackend` |
| `game` | 是 | `InputBackend` |
| `owner` | 是 | `() => 'preview' \| 'game'` |
| `grantGame` | 是 | `() => void` |
| `revokeGame` | 是 | `() => void` |
| `handleUiEvent` | 是 | `(event: Event, host: Node) => boolean` |
| `detach` | 是 | `() => void` |

### Capabilities

- **类型**: `interface`
- **签名**: `interface Capabilities { gamepad; pointer }`
- **说明**: Capability snapshot (frozen at backend attach time).

| 成员 | 必填 | 类型 |
|---|---|---|
| `gamepad` | 是 | `boolean` |
| `pointer` | 是 | `boolean` |

### CompositeBackendOptions

- **类型**: `interface`
- **签名**: `interface CompositeBackendOptions { yieldToHuman? }`
- **说明**: Options controlling the composite merge policy.

| 成员 | 必填 | 类型 |
|---|---|---|
| `yieldToHuman` | 否 | `boolean` |

### CompositeInputBackend

- **类型**: `interface`
- **签名**: `interface CompositeInputBackend { press; release; setButton; addMovement; addWheel; clearInjected; beginInjectedLease; revokeInjectedLease, … (+2) }`
- **说明**: A composite backend: an `InputBackend` (drop-in for `INPUT_BACKEND_KEY`) plus a programmatic injection surface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `press` | 是 | `(key: string) => void` |
| `release` | 是 | `(key: string) => void` |
| `setButton` | 是 | `(slot: 0 \| 1 \| 2, down: boolean) => void` |
| `addMovement` | 是 | `(dx: number, dy: number) => void` |
| `addWheel` | 是 | `(notches: number) => void` |
| `clearInjected` | 是 | `() => void` |
| `beginInjectedLease` | 是 | `() => void` |
| `revokeInjectedLease` | 是 | `() => void` |
| `createInjectedLease` | 是 | `() => CompositeInputLease` |
| `setYieldToHuman` | 是 | `(yield_: boolean) => void` |

### CompositeInputLease

- **类型**: `interface`
- **签名**: `interface CompositeInputLease { press; release; setButton; addMovement; addWheel; clearInjected; revokeInjectedLease }`
- **说明**: Synthetic input exposed to one eval/execution.

| 成员 | 必填 | 类型 |
|---|---|---|
| `press` | 是 | `(key: string) => void` |
| `release` | 是 | `(key: string) => void` |
| `setButton` | 是 | `(slot: 0 \| 1 \| 2, down: boolean) => void` |
| `addMovement` | 是 | `(dx: number, dy: number) => void` |
| `addWheel` | 是 | `(notches: number) => void` |
| `clearInjected` | 是 | `() => void` |
| `revokeInjectedLease` | 是 | `() => void` |

### createCanvasInputBoundary

- **类型**: `function`
- **签名**: `(source: InputBackend) => CanvasInputBoundary`

### createGamepadFeedback

- **类型**: `function`
- **签名**: `() => GamepadFeedback`

### createInputSnapshot

- **类型**: `function`
- **签名**: `() => InputSnapshot`
- **说明**: Construct an empty snapshot for the pre-start window (`engine.run()` has not yet attached a backend).

### diffGamepadFrame

- **类型**: `function`
- **签名**: `(prev: ReadonlyMap<number, GamepadSlotSample>, curGamepads: readonly RawGamepadStub[], remapLookup?: (gamepadId: string) => MappingTokens | null) => GamepadSlotSample[]`
- **说明**: Diff prev vs cur frames for all gamepad slots.

### GAMEPAD_FEEDBACK_CAPACITY

- **类型**: `const`
- **签名**: `32`

### GAMEPAD_FEEDBACK_KEY

- **类型**: `resource`
- **签名**: `Resource<GamepadFeedback>`

### GamepadAxisIndex

- **类型**: `type`
- **签名**: `type GamepadAxisIndex = 0 | 1 | 2 | 3`

### GamepadButtonIndex

- **类型**: `type`
- **签名**: `type GamepadButtonIndex = | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16`
- **说明**: Standard-layout gamepad button index (0-16 per W3C Gamepad spec).

### GamepadFeedback

- **类型**: `interface`
- **签名**: `interface GamepadFeedback { play; stop; readResults; drainIntents; acceptResults; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `play` | 是 | `(target: GamepadFeedbackTarget, effect: GamepadRumble) => GamepadFeedbackAdmission` |
| `stop` | 是 | `(target: GamepadFeedbackTarget) => GamepadFeedbackAdmission` |
| `readResults` | 是 | `() => readonly GamepadFeedbackResult[]` |
| `drainIntents` | 是 | `() => readonly GamepadFeedbackIntent[]` |
| `acceptResults` | 是 | `(results: readonly GamepadFeedbackResult[], lost?: number) => void` |
| `dispose` | 是 | `() => void` |

### GamepadFeedbackAdmission

- **类型**: `type`
- **签名**: `type GamepadFeedbackAdmission = | { readonly ok: true; readonly id: number } | { readonly ok: false; readonly reason: 'invalid' | 'capacity' | 'disposed' }`

### GamepadFeedbackIntent

- **类型**: `type`
- **签名**: `type GamepadFeedbackIntent = { readonly id: number; readonly target: GamepadFeedbackTarget; } & ({ readonly kind: 'play'; readonly effect: GamepadRumble } | { readonly kind: 'stop' })`

### GamepadFeedbackResult

- **类型**: `interface`
- **签名**: `interface GamepadFeedbackResult { id; status; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `status` | 是 | `GamepadFeedbackStatus` |
| `detail` | 否 | `string` |

### GamepadFeedbackStatus

- **类型**: `type`
- **签名**: `type GamepadFeedbackStatus = | 'complete' | 'preempted' | 'invalid' | 'unsupported' | 'disconnected' | 'stale' | 'hidden' | 'busy' | 'rejected' | 'timeout' | 'disposed' | 'result-overflow'`

### GamepadFeedbackTarget

- **类型**: `interface`
- **签名**: `interface GamepadFeedbackTarget { attachment; index; generation }`
- **说明**: Realm-neutral, bounded output.

| 成员 | 必填 | 类型 |
|---|---|---|
| `attachment` | 是 | `number` |
| `index` | 是 | `number` |
| `generation` | 是 | `number` |

### GamepadRumble

- **类型**: `interface`
- **签名**: `interface GamepadRumble { durationMs; strongMagnitude; weakMagnitude }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `durationMs` | 是 | `number` |
| `strongMagnitude` | 是 | `number` |
| `weakMagnitude` | 是 | `number` |

### GamepadSlotSample

- **类型**: `interface`
- **签名**: `interface GamepadSlotSample { feedbackTarget?; dualRumble?; index; standardMapping; pressed; justPressed; justReleased; buttonValues, … (+1) }`
- **说明**: Per-slot gamepad frame data produced by `sample()`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `feedbackTarget` | 否 | `GamepadFeedbackTarget` |
| `dualRumble` | 否 | `boolean` |
| `index` | 是 | `number` |
| `standardMapping` | 是 | `boolean` |
| `pressed` | 是 | `ReadonlySet<number>` |
| `justPressed` | 是 | `ReadonlySet<number>` |
| `justReleased` | 是 | `ReadonlySet<number>` |
| `buttonValues` | 是 | `ReadonlyMap<number, number>` |
| `axes` | 是 | `readonly [number, number, number, number]` |

### INPUT_BACKEND_KEY

- **类型**: `resource`
- **签名**: `Resource<InputBackend>`

### INPUT_SNAPSHOT_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<InputSnapshot>`

### InputBackend

- **类型**: `interface`
- **签名**: `interface InputBackend { feedback?; dispatchFeedback?; sample; setPointerLockAllowed?; setInputAllowed?; clear?; detach }`
- **说明**: Backend protocol consumed by the frame-start scan system.

| 成员 | 必填 | 类型 |
|---|---|---|
| `feedback` | 否 | `GamepadFeedback` |
| `dispatchFeedback` | 否 | `(intents: readonly GamepadFeedbackIntent[]) => void` |
| `sample` | 是 | `() => InputBackendSample` |
| `setPointerLockAllowed` | 否 | `(allowed: boolean) => void` |
| `setInputAllowed` | 否 | `(allowed: boolean) => void` |
| `clear` | 否 | `() => void` |
| `detach` | 是 | `() => void` |

### inputBackendPlugin

- **类型**: `function`
- **签名**: `(backend: InputBackend) => Plugin`

### InputBackendSample

- **类型**: `interface`
- **签名**: `interface InputBackendSample { feedbackResults?; feedbackLostResults?; downKeys; upKeys; downCodes?; upCodes?; pressedKeys?; pressedCodes?, … (+16) }`
- **说明**: Snapshot value returned by `InputBackend.sample()` (POD).

| 成员 | 必填 | 类型 |
|---|---|---|
| `feedbackResults` | 否 | `readonly GamepadFeedbackResult[]` |
| `feedbackLostResults` | 否 | `number` |
| `downKeys` | 是 | `ReadonlySet<string>` |
| `upKeys` | 是 | `ReadonlySet<string>` |
| `downCodes` | 否 | `ReadonlySet<string>` |
| `upCodes` | 否 | `ReadonlySet<string>` |
| `pressedKeys` | 否 | `ReadonlySet<string>` |
| `pressedCodes` | 否 | `ReadonlySet<string>` |
| `buttons` | 是 | `readonly [boolean, boolean, boolean]` |
| `xr` | 否 | `XrInputSample` |
| `pressedButtons` | 否 | `readonly [boolean, boolean, boolean]` |
| `releasedButtons` | 否 | `readonly [boolean, boolean, boolean]` |
| `movementX` | 是 | `number` |
| `movementY` | 是 | `number` |
| `mouseX` | 否 | `number` |
| `mouseY` | 否 | `number` |
| `wheelDelta` | 是 | `number` |
| `focusReset` | 否 | `boolean` |
| `focused` | 是 | `boolean` |
| `gamepads` | 否 | `readonly GamepadSlotSample[]` |
| `capabilities` | 否 | `Capabilities` |
| `pointers` | 否 | `readonly PointerSample[]` |
| `pointerEvents` | 否 | `readonly PointerPhaseEvent[]` |
| `pointerLocked` | 是 | `boolean` |

### InputFrameStartScan

- **类型**: `system`
- **签名**: `System<readonly []>`
- **说明**: The frame-start scan system token (M2 — full resource-ification, D-4).

### InputSet

- **类型**: `system`
- **签名**: `SystemSet`

### InputSnapshot

- **类型**: `interface`
- **签名**: `interface InputSnapshot { focused; focusReset; keyboard; mouse; gamepad; capabilities; pointer; pointerEvents, … (+1) }`
- **说明**: Frozen value-shape view exposed to user systems via the `InputSnapshot` Resource.

| 成员 | 必填 | 类型 |
|---|---|---|
| `focused` | 是 | `boolean` |
| `focusReset` | 是 | `boolean` |
| `keyboard` | 是 | `{ down(key: string): boolean; justPressed(key: string): boolean; up(key: string): boolean; downCode…` |
| `mouse` | 是 | `{ readonly position: { readonly x: number; readonly y: number } \| undefined; readonly movementDelta…` |
| `gamepad` | 是 | `(i: number) => { readonly feedbackTarget: GamepadFeedbackTarget \| undefine…` |
| `capabilities` | 是 | `Capabilities` |
| `pointer` | 是 | `(id: number) => PointerSample & { readonly delta: { readonly x: number; rea…` |
| `pointerEvents` | 是 | `readonly PointerPhaseEvent[]` |
| `xr` | 是 | `XrInputReader` |

### isUiOwnedEvent

- **类型**: `function`
- **签名**: `(event: Event, host: Node) => boolean`

### makeCompositeBackend

- **类型**: `function`
- **签名**: `(inner: InputBackend, options?: CompositeBackendOptions) => CompositeInputBackend`

### MouseButtonIndex

- **类型**: `type`
- **签名**: `type MouseButtonIndex = 0 | 1 | 2`
- **说明**: W3C MouseEvent.button index (0=primary, 1=auxiliary, 2=secondary).

### ownedInputBackendPlugin

- **类型**: `function`
- **签名**: `(backend: InputBackend, dispose?: () => void) => Plugin`
- **说明**: Provide an App-acquired input backend and release its Host listeners with the Fiber.

### PointerLockProvider

- **类型**: `interface`
- **签名**: `interface PointerLockProvider { requestLock; exitLock }`
- **说明**: Lock provider interface (D-2).

| 成员 | 必填 | 类型 |
|---|---|---|
| `requestLock` | 是 | `() => void \| Promise<void>` |
| `exitLock` | 是 | `() => void` |

### PointerPhaseEvent

- **类型**: `interface`
- **签名**: `interface PointerPhaseEvent { pointerId; phase; x; y; pressure; pointerType }`
- **说明**: Per-frame phase event (down/move/up/cancel queue, one-frame lifecycle).

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointerId` | 是 | `number` |
| `phase` | 是 | `'down' \| 'move' \| 'up' \| 'cancel'` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `pressure` | 是 | `number` |
| `pointerType` | 是 | `PointerType` |

### PointerSample

- **类型**: `interface`
- **签名**: `interface PointerSample { pointerId; x; y; pressure; pointerType; active; delta }`
- **说明**: Per-pointer live state (active contacts tracked by pointerId).

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointerId` | 是 | `number` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `pressure` | 是 | `number` |
| `pointerType` | 是 | `PointerType` |
| `active` | 是 | `boolean` |
| `delta` | 是 | `{ readonly x: number; readonly y: number }` |

### PointerType

- **类型**: `type`
- **签名**: `type PointerType = 'mouse' | 'pen' | 'touch'`

### resolveUiOwnership

- **类型**: `function`
- **签名**: `(event: Event, host: Node) => UiOwnershipResult`

### snapshotFromSample

- **类型**: `function`
- **签名**: `(sample: InputBackendSample, previousSnapshot?: InputSnapshot) => InputSnapshot`

### UiOwnershipResult

- **类型**: `interface`
- **签名**: `interface UiOwnershipResult { owned; source }`
- **说明**: Event-path ownership primitives for browser hosts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `owned` | 是 | `boolean` |
| `source` | 是 | `'composed-path' \| 'target-fallback' \| 'unknown'` |

### XrControllerInputSample

- **类型**: `interface`
- **签名**: `interface XrControllerInputSample { connected; grip; aim; trigger; squeeze; thumbstick; buttonsPressed; buttonsTouched }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `connected` | 是 | `boolean` |
| `grip` | 是 | `XrPoseSnapshot` |
| `aim` | 是 | `XrPoseSnapshot` |
| `trigger` | 是 | `number` |
| `squeeze` | 是 | `number` |
| `thumbstick` | 是 | `readonly [number, number]` |
| `buttonsPressed` | 是 | `number` |
| `buttonsTouched` | 是 | `number` |

### XrHandInputSample

- **类型**: `interface`
- **签名**: `interface XrHandInputSample { tracked; pinchStrength; pinchPosition }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `tracked` | 是 | `boolean` |
| `pinchStrength` | 是 | `number` |
| `pinchPosition` | 是 | `readonly [number, number, number]` |

### XrInputHand

- **类型**: `type`
- **签名**: `type XrInputHand = 'left' | 'right'`

### XrInputReader

- **类型**: `interface`
- **签名**: `interface XrInputReader { connected; head; controller; hand }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `connected` | 是 | `boolean` |
| `head` | 是 | `XrPoseSnapshot` |
| `controller` | 是 | `(hand: XrInputHand) => XrControllerInputSample` |
| `hand` | 是 | `(hand: XrInputHand) => XrHandInputSample` |

### XrInputSample

- **类型**: `interface`
- **签名**: `interface XrInputSample { connected; head; controllers?; hands? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `connected` | 是 | `boolean` |
| `head` | 是 | `XrPoseSnapshot` |
| `controllers` | 否 | `Readonly<Partial<Record<XrInputHand, XrControllerInputSample>>>` |
| `hands` | 否 | `Readonly<Partial<Record<XrInputHand, XrHandInputSample>>>` |

### XrPoseSnapshot

- **类型**: `interface`
- **签名**: `interface XrPoseSnapshot { valid; position; quaternion }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `valid` | 是 | `boolean` |
| `position` | 是 | `readonly [number, number, number]` |
| `quaternion` | 是 | `readonly [number, number, number, number]` |
