# @forgeax/engine/rhi/webgpu-dictionaries

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 7 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/rhi/webgpu-dictionaries';
```

## 导出符号

### createWebGpuFlags

- **类型**: `function`
- **签名**: `() => { readonly GPUBufferUsage: { readonly MAP_READ: 1; readonly MAP_WRITE: 2; readonly COPY_SRC: 4; readonly COPY_DST: 8; readonly INDEX: 16; readonly VERTEX: 32; readonly UNIFORM: 64; readonly STO…`
- **说明**: Numeric WebGPU IDL constants for hosts without native globals.

### DescriptorField

- **类型**: `type`
- **签名**: `type DescriptorField = (typeof descriptorFields)[K][number]`

### nativeBindGroupEntry

- **类型**: `function`
- **签名**: `({ binding, resource }: BindGroupEntry, nativeBuffer: (buffer: Buffer) => unknown) => GPUBindGroupEntry | undefined`
- **说明**: Buffer wrappers are backend-owned.

### projectAdapterCapabilities

- **类型**: `function`
- **签名**: `(rawFeatures: ReadonlySet<GPUFeatureName> | null | undefined, rawLimits: Readonly<Record<string, unknown>> | null | undefined) => Pick<RhiAdapter, "features" | "limits">`
- **说明**: Snapshot WebGPU-shaped adapter facts without retaining mutable native collections.

### projectAdapterInfo

- **类型**: `function`
- **签名**: `(rawAdapter: RawAdapterInfoSource | null | undefined) => RhiAdapterInfo | undefined`
- **说明**: Snapshot WebGPU-shaped adapter identity without retaining live native adapter objects.

### projectWebGpuDescriptor

- **类型**: `function`
- **签名**: `(kind: keyof typeof descriptorFields, source: object, includeUndefined?: boolean) => Record<string, unknown>`
- **说明**: Copy admitted WebGPU dictionary members, including inherited and explicitly undefined members.

### RawAdapterInfoSource

- **类型**: `interface`
- **签名**: `interface RawAdapterInfoSource { info?; isFallbackAdapter? }`
- **说明**: Structural adapter metadata source accepted by `projectAdapterInfo`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `info` | 否 | `\| { readonly vendor?: unknown; readonly architecture?: unknown; readonly device?: unknown; readonly…` |
| `isFallbackAdapter` | 否 | `unknown` |
