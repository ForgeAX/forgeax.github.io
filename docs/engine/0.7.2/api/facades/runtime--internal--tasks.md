# @forgeax/engine/runtime/internal/tasks

> ForgeAX Engine 0.7.2 · Tier: `game` · 4 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/tasks';
```

## Exports

### MaterialSourceProgramBytes

- **Kind**: `interface`
- **Signature**: `interface MaterialSourceProgramBytes { bytes; bindings; reflection; uvSetCount }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array<ArrayBuffer>` |
| `bindings` | yes | `CompileResult['bindings']` |
| `reflection` | yes | `CompileResult['reflection']` |
| `uvSetCount` | yes | `number` |

### runtimeTaskKinds

- **Kind**: `const`
- **Signature**: `Readonly<Record<string, TaskKindRegistration>>`
- **Summary**: Use the same registry at the pool dispatcher and in its executing Workers.

### taskCompileMaterialSourcePrograms

- **Kind**: `function`
- **Signature**: `(tasks: TaskExecutor, request: MaterialSourceProgramRequest) => Promise<Result<readonly MaterialSourceProgramBytes[], MaterialCookError>>`
- **Summary**: Send a source closure once for the exact programs demanded by one consumer.

### taskShaderProgramCompiler

- **Kind**: `function`
- **Signature**: `(compiler: ShaderProgramCompiler, tasks: TaskExecutor) => ShaderProgramCompiler`
