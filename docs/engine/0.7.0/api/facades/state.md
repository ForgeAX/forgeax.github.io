# @forgeax/engine/state

> ForgeAX Engine 0.7.0 · Tier: `game` · 28 exports

Single-world typed-state machine with state-scoped entity lifecycle.

```ts
import { ... } from '@forgeax/engine/state';
```

## Exports

### addOnEnter

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>, fn: StateCallback) => UnsubscribeHandle`
- **Summary**: Register a callback to fire when `token` transitions into `variant`.

### addOnExit

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>, fn: StateCallback) => UnsubscribeHandle`
- **Summary**: Register a callback to fire when `token` transitions away from `variant`.

### defineState

- **Kind**: `function`
- **Signature**: `<Name extends string, const Variants extends readonly string[]>(name: Name, variants: Variants) => StateToken<Name, Variants[number]>`
- **Summary**: Define a typed state machine.

### despawnOnEnter

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(world: World, entity: EntityHandle, token: T, variant: StateTokenVariant<T>) => void`
- **Summary**: Mark `entity` to be despawned when `token` enters `variant`.

### despawnOnExit

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(world: World, entity: EntityHandle, token: T, variant: StateTokenVariant<T>) => void`

### getPreviousState

- **Kind**: `function`
- **Signature**: `(world: World, token: StateToken) => Result<string, StateError>`
- **Summary**: Read the previous-frame state value for `token`.

### getState

- **Kind**: `function`
- **Signature**: `(world: World, token: StateToken) => Result<string, StateError>`
- **Summary**: Read the current state value for `token`.

### inState

- **Kind**: `function`
- **Signature**: `(token: StateToken, variant: string) => (world: World) => boolean`
- **Summary**: Create a run-condition predicate that passes when the state machine identified by `token` is in the given `variant`.

### InvalidVariantDetail

- **Kind**: `interface`
- **Signature**: `interface InvalidVariantDetail { name; got; valid }`
- **Summary**: {@link invalid-variant } payload: carries the token name, the invalid variant string, and the valid variants list.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `got` | yes | `string` |
| `valid` | yes | `readonly string[]` |

### OnEnter

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>) => string`
- **Summary**: Returns a branded schedule-label string for an OnEnter hook.

### OnExit

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(token: T, variant: StateTokenVariant<T>) => string`
- **Summary**: Returns a branded schedule-label string for an OnExit hook.

### registerStatesPlugin

- **Kind**: `function`
- **Signature**: `(world: World) => () => void`
- **Summary**: Register the state-machine plugin on a {@link World}.

### setNextState

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(world: World, token: T, variant: StateTokenVariant<T>) => Result<void, StateError>`
- **Summary**: Request a state transition for `token` to `variant` at the next frame.

### setNextStateForce

- **Kind**: `function`
- **Signature**: `<T extends StateToken>(world: World, token: T, variant: StateTokenVariant<T>) => Result<void, StateError>`
- **Summary**: Like {@link setNextState} but with `force=true`.

### StateAlreadyDefinedDetail

- **Kind**: `interface`
- **Signature**: `interface StateAlreadyDefinedDetail { name; firstDefinedAt }`
- **Summary**: {@link state-already-defined } payload: carries the conflicting name and optional first-definition site.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `firstDefinedAt` | yes | `string \| undefined` |

### StateCallback

- **Kind**: `type`
- **Signature**: `type StateCallback = (world: World) => void`
- **Summary**: Callback type for OnEnter / OnExit hooks.

### StateDefaultRequiredDetail

- **Kind**: `interface`
- **Signature**: `interface StateDefaultRequiredDetail { name }`
- **Summary**: {@link state-default-required } payload: carries the token name whose variants array was empty.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |

### StateError

- **Kind**: `type`
- **Signature**: `type StateError = { [C in StateErrorCode]: StateErrorVariant<C>; }[StateErrorCode]`

### StateErrorCode

- **Kind**: `type`
- **Signature**: `type StateErrorCode = keyof StateErrorDetailByCode`
- **Summary**: Closed {@link StateErrorCode} union -- 4 members, order-locked.

### StateErrorDetail

- **Kind**: `type`
- **Signature**: `type StateErrorDetail = StateErrorDetailByCode[StateErrorCode]`
- **Summary**: Detail payload union for {@link StateError}, narrowed per `StateError.code`.

### StateNotRegisteredDetail

- **Kind**: `interface`
- **Signature**: `interface StateNotRegisteredDetail { name }`
- **Summary**: {@link state-not-registered } payload: carries the token name that has no plugin registration.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |

### statePlugin

- **Kind**: `function`
- **Signature**: `() => Plugin`
- **Summary**: statePlugin -- registers the state-machine systems + per-token Resources.

### stateResource

- **Kind**: `function`
- **Signature**: `(token: StateToken) => Resource<StatePayload>`

### StateSet

- **Kind**: `system`
- **Signature**: `SystemSet`

### StateToken

- **Kind**: `interface`
- **Signature**: `interface StateToken { __forgeaxState; name; variants; nameToIdx; defaultValue }`
- **Summary**: Opaque branded type for type-level state-machine tokens.

| Member | Required | Type |
|---|---|---|
| `__forgeaxState` | yes | `typeof FORGEAX_STATE_BRAND` |
| `name` | yes | `Name` |
| `variants` | yes | `readonly V[]` |
| `nameToIdx` | yes | `ReadonlyMap<V, number>` |
| `defaultValue` | yes | `V` |

### StateTokenName

- **Kind**: `type`
- **Signature**: `type StateTokenName = T extends StateToken<infer Name, infer _V> ? Name : never`
- **Summary**: Extract the name literal from a {@link StateToken}.

### StateTokenVariant

- **Kind**: `type`
- **Signature**: `type StateTokenVariant = T extends StateToken<infer _Name, infer V> ? V : never`
- **Summary**: Extract the variant union from a {@link StateToken}.

### UnsubscribeHandle

- **Kind**: `type`
- **Signature**: `type UnsubscribeHandle = () => void`
- **Summary**: Unsubscribe handle returned by {@link addOnEnter} / {@link addOnExit}.
