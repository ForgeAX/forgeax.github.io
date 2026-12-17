# @forgeax/engine/rhi/webgpu-dictionaries

> ForgeAX Engine 0.7.0 · Tier: `game` · 7 exports

Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free.

```ts
import { ... } from '@forgeax/engine/rhi/webgpu-dictionaries';
```

## Exports

### createWebGpuFlags

- **Kind**: `function`
- **Signature**: `() => { readonly GPUBufferUsage: { readonly MAP_READ: 1; readonly MAP_WRITE: 2; readonly COPY_SRC: 4; readonly COPY_DST: 8; readonly INDEX: 16; readonly VERTEX: 32; readonly UNIFORM: 64; readonly STO…`
- **Summary**: Numeric WebGPU IDL constants for hosts without native globals.

### DescriptorField

- **Kind**: `type`
- **Signature**: `type DescriptorField = (typeof descriptorFields)[K][number]`

### nativeBindGroupEntry

- **Kind**: `function`
- **Signature**: `({ binding, resource }: BindGroupEntry, nativeBuffer: (buffer: Buffer) => unknown) => GPUBindGroupEntry | undefined`
- **Summary**: Buffer wrappers are backend-owned.

### projectAdapterCapabilities

- **Kind**: `function`
- **Signature**: `(rawFeatures: ReadonlySet<GPUFeatureName> | null | undefined, rawLimits: Readonly<Record<string, unknown>> | null | undefined) => Pick<RhiAdapter, "features" | "limits">`
- **Summary**: Snapshot WebGPU-shaped adapter facts without retaining mutable native collections.

### projectAdapterInfo

- **Kind**: `function`
- **Signature**: `(rawAdapter: RawAdapterInfoSource | null | undefined) => RhiAdapterInfo | undefined`
- **Summary**: Snapshot WebGPU-shaped adapter identity without retaining live native adapter objects.

### projectWebGpuDescriptor

- **Kind**: `function`
- **Signature**: `(kind: keyof typeof descriptorFields, source: object, includeUndefined?: boolean) => Record<string, unknown>`
- **Summary**: Copy admitted WebGPU dictionary members, including inherited and explicitly undefined members.

### RawAdapterInfoSource

- **Kind**: `interface`
- **Signature**: `interface RawAdapterInfoSource { info?; isFallbackAdapter? }`
- **Summary**: Structural adapter metadata source accepted by `projectAdapterInfo`.

| Member | Required | Type |
|---|---|---|
| `info` | no | `\| { readonly vendor?: unknown; readonly architecture?: unknown; readonly device?: unknown; readonly…` |
| `isFallbackAdapter` | no | `unknown` |
