# @forgeax/engine/profiler/cli

> ForgeAX Engine 0.7.0 · Tier: `game` · 6 exports

CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/profiler/cli';
```

## Exports

### main

- **Kind**: `function`
- **Signature**: `() => void`

### ProfilerCliResult

- **Kind**: `interface`
- **Signature**: `interface ProfilerCliResult { stdout; stderr; exitCode }`

| Member | Required | Type |
|---|---|---|
| `stdout` | yes | `string` |
| `stderr` | yes | `string` |
| `exitCode` | yes | `number` |

### readCliInput

- **Kind**: `function`
- **Signature**: `(args: readonly string[], readStdin: () => string) => string`

### runProfilerCli

- **Kind**: `function`
- **Signature**: `(args: readonly string[], stdin: string) => ProfilerCliResult`

### runProfilerQuery

- **Kind**: `function`
- **Signature**: `(args: readonly string[], stdin: string) => { ok: false; error: ProfileArtifactError | ProfileComparisonError | CliError; exitCode: 2 | 1; } | { ok: true; value: Record<string, unknown>; }`
- **Summary**: Run the CLI query without serializing the result for an in-process consumer.

### runProfilerToolQuery

- **Kind**: `function`
- **Signature**: `(kind: CliArguments["kind"], input: Readonly<Record<string, unknown>>) => { ok: false; error: ProfileArtifactError | ProfileComparisonError | CliError; exitCode: 2 | 1; } | { ok: true; value: Record<…`
- **Summary**: Use the profiler's selection and artifact rules from an in-process tool.
