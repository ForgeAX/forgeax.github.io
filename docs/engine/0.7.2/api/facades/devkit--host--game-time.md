# @forgeax/engine/devkit/host/game-time

> ForgeAX Engine 0.7.2 · Tier: `game` · 6 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit/host/game-time';
```

## Exports

### createGameTimeControl

- **Kind**: `function`
- **Signature**: `(environment: PlayClockEnvironment) => GameTimeControl`

### GameClockRequest

- **Kind**: `type`
- **Signature**: `type GameClockRequest = | { readonly action: 'start'; readonly scale: number; readonly stepSeconds: number } | { readonly action: 'step'; readonly frames: number } | { readonly action: 'status' | 'st…`

### GameClockStatus

- **Kind**: `type`
- **Signature**: `type GameClockStatus = | PlayClockStatus | { readonly running: false; readonly error?: string }`
- **Summary**: A clock status, or the short form when the page has no clock.

### GameTimeAdvanceRequest

- **Kind**: `interface`
- **Signature**: `interface GameTimeAdvanceRequest { seconds; stepSeconds; timeoutMs; render?; signal? }`

| Member | Required | Type |
|---|---|---|
| `seconds` | yes | `number` |
| `stepSeconds` | yes | `number` |
| `timeoutMs` | yes | `number` |
| `render` | no | `boolean` |
| `signal` | no | `AbortSignal` |

### GameTimeAdvanceResult

- **Kind**: `interface`
- **Signature**: `interface GameTimeAdvanceResult { ok; frames; error? }`

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `boolean` |
| `frames` | yes | `number` |
| `error` | no | `string` |

### GameTimeControl

- **Kind**: `interface`
- **Signature**: `interface GameTimeControl { advance; clock }`

| Member | Required | Type |
|---|---|---|
| `advance` | yes | `(app: PlayClockApp, request: GameTimeAdvanceRequest) => Promise<GameTimeAdvanceResult>` |
| `clock` | yes | `(app: PlayClockApp, request: GameClockRequest \| undefined) => GameClockStatus \| Promise<PlayClockStatus>` |
