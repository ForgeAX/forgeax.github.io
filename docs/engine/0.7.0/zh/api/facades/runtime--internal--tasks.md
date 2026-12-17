# @forgeax/engine/runtime/internal/tasks

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 4 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/tasks';
```

## 导出符号

### MaterialSourceProgramBytes

- **类型**: `interface`
- **签名**: `interface MaterialSourceProgramBytes { bytes; bindings; reflection; uvSetCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array<ArrayBuffer>` |
| `bindings` | 是 | `CompileResult['bindings']` |
| `reflection` | 是 | `CompileResult['reflection']` |
| `uvSetCount` | 是 | `number` |

### runtimeTaskKinds

- **类型**: `const`
- **签名**: `Readonly<Record<string, TaskKindRegistration>>`
- **说明**: Use the same registry at the pool dispatcher and in its executing Workers.

### taskCompileMaterialSourcePrograms

- **类型**: `function`
- **签名**: `(tasks: TaskExecutor, request: MaterialSourceProgramRequest) => Promise<Result<readonly MaterialSourceProgramBytes[], MaterialCookError>>`
- **说明**: Send a source closure once for the exact programs demanded by one consumer.

### taskShaderProgramCompiler

- **类型**: `function`
- **签名**: `(compiler: ShaderProgramCompiler, tasks: TaskExecutor) => ShaderProgramCompiler`
