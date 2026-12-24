# @forgeax/engine/app/internal

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 9 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/internal';
```

## 导出符号

### AppLevelCandidate

- **类型**: `interface`
- **签名**: `interface AppLevelCandidate { target; prioritize; inspect; phase; members }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `(target: LevelTarget) => Result<void, LevelCandidateError>` |
| `prioritize` | 是 | `(priority: number) => void` |
| `inspect` | 是 | `() => LevelCandidateStatus` |
| `phase` | 是 | `LevelCandidatePhase` |
| `members` | 是 | `LevelCandidate['members']` |

### appLevelOwner

- **类型**: `function`
- **签名**: `(app: App) => AppLevelOwner`

### coreEngineProfile

- **类型**: `function`
- **签名**: `(options: CoreEngineProfileOptions) => Plugin[]`
- **说明**: Narrow core Engine plugin profile without optional domain plugins (animation, audio, physics).

### CoreEngineProfileOptions

- **类型**: `interface`
- **签名**: `interface CoreEngineProfileOptions { renderer?; rendererDebugDrawHost?; rendererFeatureHost?; onDebugDrawReady?; input?; inputDispose?; pointerSurfaceSize?; water?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderer` | 否 | `Renderer` |
| `rendererDebugDrawHost` | 否 | `RendererDebugDrawHost` |
| `rendererFeatureHost` | 否 | `RenderFeatureHost` |
| `onDebugDrawReady` | 否 | `(debugDraw: DebugDrawSource) => void` |
| `input` | 否 | `InputBackend \| undefined` |
| `inputDispose` | 否 | `(() => void) \| undefined` |
| `pointerSurfaceSize` | 否 | `PointerSurfaceSize \| undefined` |
| `water` | 否 | `AppWater \| undefined` |
| `waterFluidImpulses` | 否 | `'publish' \| undefined` |

### createLevelCandidate

- **类型**: `function`
- **签名**: `(options: { readonly world: World; readonly assets: AssetRegistry; readonly scene: AssetHandle<"scene">; readonly render?: CandidateRenderHost; readonly physics?: unknown; readonly stopped?: () => bo…`
- **说明**: Internal App-owned candidate.

### LevelCandidate

- **类型**: `interface`
- **签名**: `interface LevelCandidate { phase; needsStop; members; authorDisabled; step; accept; visualChange; retireStep, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `LevelCandidatePhase` |
| `needsStop` | 是 | `boolean` |
| `members` | 是 | `readonly EntityHandle[]` |
| `authorDisabled` | 是 | `ReadonlySet<EntityHandle>` |
| `step` | 是 | `() => Result<LevelCandidateStatus, LevelCandidateError>` |
| `accept` | 是 | `(active: boolean) => Result<LevelCandidateStatus, LevelCandidateError>` |
| `visualChange` | 是 | `(active: boolean) => Result<VisualLevelChange, LevelCandidateError>` |
| `retireStep` | 是 | `(canContinue?: () => boolean) => Result<LevelCandidateStatus, LevelCandidateError>` |
| `workStatus` | 是 | `() => LevelCandidateWorkStatus` |
| `viewsCurrent` | 是 | `() => boolean` |
| `viewsStale` | 是 | `() => boolean` |
| `inspect` | 是 | `() => LevelCandidateStatus` |

### LevelCandidateError

- **类型**: `class`
- **签名**: `class LevelCandidateError`

### LevelCandidatePhase

- **类型**: `type`
- **签名**: `type LevelCandidatePhase = | 'capture-begin' | 'capture' | 'publication' | 'vocabulary' | 'materialize' | 'roster' | 'transforms' | 'source' | 'resident-source' | 'render-source' | 'native' | 'prepar…`

### LevelCandidateStatus

- **类型**: `interface`
- **签名**: `interface LevelCandidateStatus { render; pending?; renderSelection?; current; reusableSource; collisionAccepted?; needsStop; phase, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `render` | 是 | `StagedMeshSourceStatus \| undefined` |
| `pending` | 否 | `Promise<void> \| undefined` |
| `renderSelection` | 否 | `LevelRenderSelection` |
| `current` | 是 | `boolean` |
| `reusableSource` | 是 | `boolean` |
| `collisionAccepted` | 否 | `boolean` |
| `needsStop` | 是 | `boolean` |
| `phase` | 是 | `LevelCandidatePhase` |
| `members` | 是 | `number` |
| `contentBytes` | 是 | `number` |
| `failure` | 是 | `LevelCandidateError \| undefined` |
| `cleanupFailure` | 是 | `LevelCandidateError \| undefined` |
