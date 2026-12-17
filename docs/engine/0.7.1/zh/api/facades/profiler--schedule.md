# @forgeax/engine/profiler/schedule

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 5 个导出

CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/profiler/schedule';
```

## 导出符号

### createScheduleRunObserver

- **类型**: `function`
- **签名**: `(source: ProfileSource, session: RecorderSession) => { onSystemStart(schedule: string, system: string): void; onSystemEnd(schedule: string, system: string, outcome: string): void; onSystemFunctionSta…`
- **说明**: Only successfully opened phases close; a recorder failure cannot interrupt a scheduler.

### schedulePhaseCatalog

- **类型**: `function`
- **签名**: `(workNames: Iterable<string>, schedules: Iterable<{ readonly name: string; readonly systems: Iterable<{ readonly name: string; }>; }>) => readonly string[]`
- **说明**: Catalog the same phase identities that the schedule observer publishes.

### scheduleSystemInvocationPhase

- **类型**: `function`
- **签名**: `(schedule: string, system: string) => string`

### scheduleSystemPhase

- **类型**: `function`
- **签名**: `(schedule: string, system: string) => string`

### scheduleWorkPhase

- **类型**: `function`
- **签名**: `(work: string) => string`
