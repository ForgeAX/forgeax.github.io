# @forgeax/engine/runtime/internal/shader-publication

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Renderer + Backend (WebGPU/WebGL2) async factory entry for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/runtime/internal/shader-publication';
```

## Exports

### prepareProgramCompiler

- **Kind**: `const`
- **Signature**: `() => Promise<Result<ShaderProgramCompiler, ShaderError>>`

### stagePublicationShaders

- **Kind**: `function`
- **Signature**: `(bundler?: BundlerOptions & { readonly sourceOnly?: boolean; }) => { catalog: ShaderRegistry; ready: Promise<ShaderRegistry>; }`
- **Summary**: Begin CPU admission independently of a device or World.
