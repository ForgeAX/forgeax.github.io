# @forgeax/engine/runtime/internal/shader-publication

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 2 个导出

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/shader-publication';
```

## 导出符号

### prepareProgramCompiler

- **类型**: `const`
- **签名**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`

### stagePublicationShaders

- **类型**: `function`
- **签名**: `(bundler?: BundlerOptions & { readonly sourceOnly?: boolean; }) => { catalog: ShaderRegistry; ready: Promise<ShaderRegistry>; }`
- **说明**: Begin CPU admission independently of a device or World.
