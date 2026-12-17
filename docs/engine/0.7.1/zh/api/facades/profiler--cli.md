# @forgeax/engine/profiler/cli

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 6 个导出

CPU profile capture, bounded recording, and deterministic offline analysis for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/profiler/cli';
```

## 导出符号

### main

- **类型**: `function`
- **签名**: `() => void`

### ProfilerCliResult

- **类型**: `interface`
- **签名**: `interface ProfilerCliResult { stdout; stderr; exitCode }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stdout` | 是 | `string` |
| `stderr` | 是 | `string` |
| `exitCode` | 是 | `number` |

### readCliInput

- **类型**: `function`
- **签名**: `(args: readonly string[], readStdin: () => string) => string`

### runProfilerCli

- **类型**: `function`
- **签名**: `(args: readonly string[], stdin: string) => ProfilerCliResult`

### runProfilerQuery

- **类型**: `function`
- **签名**: `(args: readonly string[], stdin: string) => { ok: false; error: ProfileArtifactError | ProfileComparisonError | CliError; exitCode: 1 | 2; } | { ok: true; value: Record<string, unknown>; }`
- **说明**: Run the CLI query without serializing the result for an in-process consumer.

### runProfilerToolQuery

- **类型**: `function`
- **签名**: `(kind: CliArguments["kind"], input: Readonly<Record<string, unknown>>) => { ok: false; error: ProfileArtifactError | ProfileComparisonError | CliError; exitCode: 1 | 2; } | { ok: true; value: Record<…`
- **说明**: Use the profiler's selection and artifact rules from an in-process tool.
