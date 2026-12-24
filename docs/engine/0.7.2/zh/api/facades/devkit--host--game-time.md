# @forgeax/engine/devkit/host/game-time

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 6 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/devkit/host/game-time';
```

## 导出符号

### createGameTimeControl

- **类型**: `function`
- **签名**: `(environment: PlayClockEnvironment) => GameTimeControl`

### GameClockRequest

- **类型**: `type`
- **签名**: `type GameClockRequest = | { readonly action: 'start'; readonly scale: number; readonly stepSeconds: number } | { readonly action: 'step'; readonly frames: number } | { readonly action: 'status' | 'st…`

### GameClockStatus

- **类型**: `type`
- **签名**: `type GameClockStatus = | PlayClockStatus | { readonly running: false; readonly error?: string }`
- **说明**: A clock status, or the short form when the page has no clock.

### GameTimeAdvanceRequest

- **类型**: `interface`
- **签名**: `interface GameTimeAdvanceRequest { seconds; stepSeconds; timeoutMs; render?; signal? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seconds` | 是 | `number` |
| `stepSeconds` | 是 | `number` |
| `timeoutMs` | 是 | `number` |
| `render` | 否 | `boolean` |
| `signal` | 否 | `AbortSignal` |

### GameTimeAdvanceResult

- **类型**: `interface`
- **签名**: `interface GameTimeAdvanceResult { ok; frames; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `boolean` |
| `frames` | 是 | `number` |
| `error` | 否 | `string` |

### GameTimeControl

- **类型**: `interface`
- **签名**: `interface GameTimeControl { advance; clock }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `advance` | 是 | `(app: PlayClockApp, request: GameTimeAdvanceRequest) => Promise<GameTimeAdvanceResult>` |
| `clock` | 是 | `(app: PlayClockApp, request: GameClockRequest \| undefined) => GameClockStatus \| Promise<PlayClockStatus>` |
