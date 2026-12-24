# @forgeax/engine/app/internal

> ForgeAX Engine 0.7.2 · Tier: `game` · 9 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/internal';
```

## Exports

### AppLevelCandidate

- **Kind**: `interface`
- **Signature**: `interface AppLevelCandidate { target; prioritize; inspect; phase; members }`

| Member | Required | Type |
|---|---|---|
| `target` | yes | `(target: LevelTarget) => Result<void, LevelCandidateError>` |
| `prioritize` | yes | `(priority: number) => void` |
| `inspect` | yes | `() => LevelCandidateStatus` |
| `phase` | yes | `LevelCandidatePhase` |
| `members` | yes | `LevelCandidate['members']` |

### appLevelOwner

- **Kind**: `function`
- **Signature**: `(app: App) => AppLevelOwner`

### coreEngineProfile

- **Kind**: `function`
- **Signature**: `(options: CoreEngineProfileOptions) => Plugin[]`
- **Summary**: Narrow core Engine plugin profile without optional domain plugins (animation, audio, physics).

### CoreEngineProfileOptions

- **Kind**: `interface`
- **Signature**: `interface CoreEngineProfileOptions { renderer?; rendererDebugDrawHost?; rendererFeatureHost?; onDebugDrawReady?; input?; inputDispose?; pointerSurfaceSize?; water?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `renderer` | no | `Renderer` |
| `rendererDebugDrawHost` | no | `RendererDebugDrawHost` |
| `rendererFeatureHost` | no | `RenderFeatureHost` |
| `onDebugDrawReady` | no | `(debugDraw: DebugDrawSource) => void` |
| `input` | no | `InputBackend \| undefined` |
| `inputDispose` | no | `(() => void) \| undefined` |
| `pointerSurfaceSize` | no | `PointerSurfaceSize \| undefined` |
| `water` | no | `AppWater \| undefined` |
| `waterFluidImpulses` | no | `'publish' \| undefined` |

### createLevelCandidate

- **Kind**: `function`
- **Signature**: `(options: { readonly world: World; readonly assets: AssetRegistry; readonly scene: AssetHandle<"scene">; readonly render?: CandidateRenderHost; readonly physics?: unknown; readonly stopped?: () => bo…`
- **Summary**: Internal App-owned candidate.

### LevelCandidate

- **Kind**: `interface`
- **Signature**: `interface LevelCandidate { phase; needsStop; members; authorDisabled; step; accept; visualChange; retireStep, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `LevelCandidatePhase` |
| `needsStop` | yes | `boolean` |
| `members` | yes | `readonly EntityHandle[]` |
| `authorDisabled` | yes | `ReadonlySet<EntityHandle>` |
| `step` | yes | `() => Result<LevelCandidateStatus, LevelCandidateError>` |
| `accept` | yes | `(active: boolean) => Result<LevelCandidateStatus, LevelCandidateError>` |
| `visualChange` | yes | `(active: boolean) => Result<VisualLevelChange, LevelCandidateError>` |
| `retireStep` | yes | `(canContinue?: () => boolean) => Result<LevelCandidateStatus, LevelCandidateError>` |
| `workStatus` | yes | `() => LevelCandidateWorkStatus` |
| `viewsCurrent` | yes | `() => boolean` |
| `viewsStale` | yes | `() => boolean` |
| `inspect` | yes | `() => LevelCandidateStatus` |

### LevelCandidateError

- **Kind**: `class`
- **Signature**: `class LevelCandidateError`

### LevelCandidatePhase

- **Kind**: `type`
- **Signature**: `type LevelCandidatePhase = | 'capture-begin' | 'capture' | 'publication' | 'vocabulary' | 'materialize' | 'roster' | 'transforms' | 'source' | 'resident-source' | 'render-source' | 'native' | 'prepar…`

### LevelCandidateStatus

- **Kind**: `interface`
- **Signature**: `interface LevelCandidateStatus { render; pending?; renderSelection?; current; reusableSource; collisionAccepted?; needsStop; phase, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `render` | yes | `StagedMeshSourceStatus \| undefined` |
| `pending` | no | `Promise<void> \| undefined` |
| `renderSelection` | no | `LevelRenderSelection` |
| `current` | yes | `boolean` |
| `reusableSource` | yes | `boolean` |
| `collisionAccepted` | no | `boolean` |
| `needsStop` | yes | `boolean` |
| `phase` | yes | `LevelCandidatePhase` |
| `members` | yes | `number` |
| `contentBytes` | yes | `number` |
| `failure` | yes | `LevelCandidateError \| undefined` |
| `cleanupFailure` | yes | `LevelCandidateError \| undefined` |
