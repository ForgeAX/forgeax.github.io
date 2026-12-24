# @forgeax/engine/render-wasm/native-host

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 6 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render-wasm/native-host';
```

## 导出符号

### NativeWgpuCanvas

- **类型**: `interface`
- **签名**: `interface NativeWgpuCanvas { getContext }`
- **说明**: Native objects remain in the current realm.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getContext` | 是 | `(kind: 'webgl2', options?: Readonly<Record<string, unknown>>) => { readonly VERSION: number; getParameter(parameter: number)…` |

### NativeWgpuHost

- **类型**: `interface`
- **签名**: `interface NativeWgpuHost { surfaces; readWasm; instantiate }`
- **说明**: The package path is supplied by the build owner; instantiate reads that same immutable file.

| 成员 | 必填 | 类型 |
|---|---|---|
| `surfaces` | 是 | `readonly NativeWgpuCanvas[]` |
| `readWasm` | 是 | `() => Promise<Uint8Array>` |
| `instantiate` | 是 | `(imports: NativeWgpuImports) => Promise<NativeWgpuInstance>` |

### NativeWgpuImports

- **类型**: `type`
- **签名**: `type NativeWgpuImports = Readonly<Record<string, Readonly<Record<string, unknown>>>>`

### NativeWgpuInitializer

- **类型**: `interface`
- **签名**: `interface NativeWgpuInitializer { initializeNativeWgpu }`
- **说明**: Export implemented by the producer-derived binding, alongside the original raw classes.

| 成员 | 必填 | 类型 |
|---|---|---|
| `initializeNativeWgpu` | 是 | `(host: NativeWgpuHost) => Promise<Record<string, unknown>>` |

### NativeWgpuInstance

- **类型**: `interface`
- **签名**: `interface NativeWgpuInstance { instance; module? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `instance` | 是 | `{ readonly exports: Record<string, unknown> }` |
| `module` | 否 | `unknown` |

### sha256

- **类型**: `value`
- **签名**: `any`
