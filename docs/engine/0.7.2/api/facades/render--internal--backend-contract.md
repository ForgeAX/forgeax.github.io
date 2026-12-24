# @forgeax/engine/render/internal/backend-contract

> ForgeAX Engine 0.7.2 · Tier: `game` · 3 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal/backend-contract';
```

## Exports

### EngineEnvironmentError

- **Kind**: `class`
- **Signature**: `class EngineEnvironmentError`

### EngineEnvironmentErrorDetail

- **Kind**: `type`
- **Signature**: `type EngineEnvironmentErrorDetail = { readonly [K in 'webgpuError' | 'wgpuError']?: RhiError | Error | undefined; }`

### EXTENDED_LIGHTING_REQUIRED_SAMPLED_TEXTURES

- **Kind**: `const`
- **Signature**: `28`
- **Summary**: Required sampled-texture limit for the extended lighting scene layout.
