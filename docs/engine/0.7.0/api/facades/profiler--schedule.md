# @forgeax/engine/profiler/schedule

> ForgeAX Engine 0.7.0 · Tier: `game` · 5 exports

CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/profiler/schedule';
```

## Exports

### createScheduleRunObserver

- **Kind**: `function`
- **Signature**: `(source: ProfileSource, session: RecorderSession) => { onSystemStart(schedule: string, system: string): void; onSystemEnd(schedule: string, system: string, outcome: string): void; onSystemFunctionSta…`
- **Summary**: Only successfully opened phases close; a recorder failure cannot interrupt a scheduler.

### schedulePhaseCatalog

- **Kind**: `function`
- **Signature**: `(workNames: Iterable<string>, schedules: Iterable<{ readonly name: string; readonly systems: Iterable<{ readonly name: string; }>; }>) => readonly string[]`
- **Summary**: Catalog the same phase identities that the schedule observer publishes.

### scheduleSystemInvocationPhase

- **Kind**: `function`
- **Signature**: `(schedule: string, system: string) => string`

### scheduleSystemPhase

- **Kind**: `function`
- **Signature**: `(schedule: string, system: string) => string`

### scheduleWorkPhase

- **Kind**: `function`
- **Signature**: `(work: string) => string`
