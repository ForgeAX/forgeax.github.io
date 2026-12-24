# @forgeax/engine/render-wasm/native-host

> ForgeAX Engine 0.7.2 · Tier: `game` · 6 exports

Merged wgpu 30 + naga 30 wasm-bindgen crate exposing the render kernel and shader-pipeline raw bindings to JS; consumed by @forgeax/engine-render-kernel and @forgeax/engine-naga. AI engine users do not import this package directly.

```ts
import { ... } from '@forgeax/engine/render-wasm/native-host';
```

## Exports

### NativeWgpuCanvas

- **Kind**: `interface`
- **Signature**: `interface NativeWgpuCanvas { getContext }`
- **Summary**: Native objects remain in the current realm.

| Member | Required | Type |
|---|---|---|
| `getContext` | yes | `(kind: 'webgl2', options?: Readonly<Record<string, unknown>>) => { readonly VERSION: number; getParameter(parameter: number)…` |

### NativeWgpuHost

- **Kind**: `interface`
- **Signature**: `interface NativeWgpuHost { surfaces; readWasm; instantiate }`
- **Summary**: The package path is supplied by the build owner; instantiate reads that same immutable file.

| Member | Required | Type |
|---|---|---|
| `surfaces` | yes | `readonly NativeWgpuCanvas[]` |
| `readWasm` | yes | `() => Promise<Uint8Array>` |
| `instantiate` | yes | `(imports: NativeWgpuImports) => Promise<NativeWgpuInstance>` |

### NativeWgpuImports

- **Kind**: `type`
- **Signature**: `type NativeWgpuImports = Readonly<Record<string, Readonly<Record<string, unknown>>>>`

### NativeWgpuInitializer

- **Kind**: `interface`
- **Signature**: `interface NativeWgpuInitializer { initializeNativeWgpu }`
- **Summary**: Export implemented by the producer-derived binding, alongside the original raw classes.

| Member | Required | Type |
|---|---|---|
| `initializeNativeWgpu` | yes | `(host: NativeWgpuHost) => Promise<Record<string, unknown>>` |

### NativeWgpuInstance

- **Kind**: `interface`
- **Signature**: `interface NativeWgpuInstance { instance; module? }`

| Member | Required | Type |
|---|---|---|
| `instance` | yes | `{ readonly exports: Record<string, unknown> }` |
| `module` | no | `unknown` |

### sha256

- **Kind**: `value`
- **Signature**: `any`
