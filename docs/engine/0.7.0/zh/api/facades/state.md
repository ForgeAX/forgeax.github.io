# @forgeax/engine/state

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 28 个导出

Single-world typed-state machine with state-scoped entity lifecycle.

```ts
import { ... } from '@forgeax/engine/state';
```

## 导出符号

### addOnEnter

- **类型**: `function`
- **签名**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>, fn: StateCallback) => UnsubscribeHandle`
- **说明**: Register a callback to fire when `token` transitions into `variant`.

### addOnExit

- **类型**: `function`
- **签名**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>, fn: StateCallback) => UnsubscribeHandle`
- **说明**: Register a callback to fire when `token` transitions away from `variant`.

### defineState

- **类型**: `function`
- **签名**: `<Name extends string, const Variants extends readonly string[]>(name: Name, variants: Variants) => StateToken<Name, Variants[number]>`
- **说明**: Define a typed state machine.

### despawnOnEnter

- **类型**: `function`
- **签名**: `<T extends StateToken>(world: World, entity: EntityHandle, token: T, variant: StateTokenVariant<T>) => void`
- **说明**: Mark `entity` to be despawned when `token` enters `variant`.

### despawnOnExit

- **类型**: `function`
- **签名**: `<T extends StateToken>(world: World, entity: EntityHandle, token: T, variant: StateTokenVariant<T>) => void`

### getPreviousState

- **类型**: `function`
- **签名**: `(world: World, token: StateToken) => Result<string, StateError>`
- **说明**: Read the previous-frame state value for `token`.

### getState

- **类型**: `function`
- **签名**: `(world: World, token: StateToken) => Result<string, StateError>`
- **说明**: Read the current state value for `token`.

### inState

- **类型**: `function`
- **签名**: `(token: StateToken, variant: string) => (world: World) => boolean`
- **说明**: Create a run-condition predicate that passes when the state machine identified by `token` is in the given `variant`.

### InvalidVariantDetail

- **类型**: `interface`
- **签名**: `interface InvalidVariantDetail { name; got; valid }`
- **说明**: {@link invalid-variant } payload: carries the token name, the invalid variant string, and the valid variants list.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `got` | 是 | `string` |
| `valid` | 是 | `readonly string[]` |

### OnEnter

- **类型**: `function`
- **签名**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>) => string`
- **说明**: Returns a branded schedule-label string for an OnEnter hook.

### OnExit

- **类型**: `function`
- **签名**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>) => string`
- **说明**: Returns a branded schedule-label string for an OnExit hook.

### registerStatesPlugin

- **类型**: `function`
- **签名**: `(world: World) => () => void`
- **说明**: Register the state-machine plugin on a {@link World}.

### setNextState

- **类型**: `function`
- **签名**: `<T extends StateToken>(world: World, token: T, variant: StateTokenVariant<T>) => Result<void, StateError>`
- **说明**: Request a state transition for `token` to `variant` at the next frame.

### setNextStateForce

- **类型**: `function`
- **签名**: `<T extends StateToken>(world: World, token: T, variant: StateTokenVariant<T>) => Result<void, StateError>`
- **说明**: Like {@link setNextState} but with `force=true`.

### StateAlreadyDefinedDetail

- **类型**: `interface`
- **签名**: `interface StateAlreadyDefinedDetail { name; firstDefinedAt }`
- **说明**: {@link state-already-defined } payload: carries the conflicting name and optional first-definition site.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `firstDefinedAt` | 是 | `string \| undefined` |

### StateCallback

- **类型**: `type`
- **签名**: `type StateCallback = (world: World) => void`
- **说明**: Callback type for OnEnter / OnExit hooks.

### StateDefaultRequiredDetail

- **类型**: `interface`
- **签名**: `interface StateDefaultRequiredDetail { name }`
- **说明**: {@link state-default-required } payload: carries the token name whose variants array was empty.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |

### StateError

- **类型**: `type`
- **签名**: `type StateError = { [C in StateErrorCode]: StateErrorVariant<C>; }[StateErrorCode]`

### StateErrorCode

- **类型**: `type`
- **签名**: `type StateErrorCode = keyof StateErrorDetailByCode`
- **说明**: Closed {@link StateErrorCode} union -- 4 members, order-locked.

### StateErrorDetail

- **类型**: `type`
- **签名**: `type StateErrorDetail = StateErrorDetailByCode[StateErrorCode]`
- **说明**: Detail payload union for {@link StateError}, narrowed per `StateError.code`.

### StateNotRegisteredDetail

- **类型**: `interface`
- **签名**: `interface StateNotRegisteredDetail { name }`
- **说明**: {@link state-not-registered } payload: carries the token name that has no plugin registration.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |

### statePlugin

- **类型**: `function`
- **签名**: `() => Plugin`
- **说明**: statePlugin -- registers the state-machine systems + per-token Resources.

### stateResource

- **类型**: `function`
- **签名**: `(token: StateToken) => Resource<StatePayload>`

### StateSet

- **类型**: `system`
- **签名**: `SystemSet`

### StateToken

- **类型**: `interface`
- **签名**: `interface StateToken { __forgeaxState; name; variants; nameToIdx; defaultValue }`
- **说明**: Opaque branded type for type-level state-machine tokens.

| 成员 | 必填 | 类型 |
|---|---|---|
| `__forgeaxState` | 是 | `typeof FORGEAX_STATE_BRAND` |
| `name` | 是 | `Name` |
| `variants` | 是 | `readonly V[]` |
| `nameToIdx` | 是 | `ReadonlyMap<V, number>` |
| `defaultValue` | 是 | `V` |

### StateTokenName

- **类型**: `type`
- **签名**: `type StateTokenName = T extends StateToken<infer Name, infer _V> ? Name : never`
- **说明**: Extract the name literal from a {@link StateToken}.

### StateTokenVariant

- **类型**: `type`
- **签名**: `type StateTokenVariant = T extends StateToken<infer _Name, infer V> ? V : never`
- **说明**: Extract the variant union from a {@link StateToken}.

### UnsubscribeHandle

- **类型**: `type`
- **签名**: `type UnsubscribeHandle = () => void`
- **说明**: Unsubscribe handle returned by {@link addOnEnter} / {@link addOnExit}.
