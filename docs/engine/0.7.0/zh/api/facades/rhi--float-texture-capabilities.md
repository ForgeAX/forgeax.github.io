# @forgeax/engine/rhi/float-texture-capabilities

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 5 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/rhi/float-texture-capabilities';
```

## 导出符号

### probeFloatTextureCapabilities

- **类型**: `function`
- **签名**: `(device: Pick<GPUDevice, "createTexture"> & Partial<Pick<GPUDevice, "pushErrorScope" | "popErrorScope">>) => Promise<VerifiedFloatTextureCapabilities>`
- **说明**: Probe texture validation serially so each error scope owns exactly one descriptor.

### probeOptionalFloatFormats

- **类型**: `function`
- **签名**: `(device: SynchronousProbeDevice, features: Pick<ReadonlySet<GPUFeatureName>, "has">) => { rg11b10ufloatRenderable: boolean; float32Filterable: boolean; }`
- **说明**: Feature-gated probes used by both native WebGPU and wgpu's translated binding.

### probeSynchronousFloatTextureCapabilities

- **类型**: `function`
- **签名**: `(device: SynchronousProbeDevice) => VerifiedFloatTextureCapabilities`
- **说明**: Synchronous GL bindings report failures at creation; only the four base usages are qualified.

### UNVERIFIED_FLOAT_TEXTURE_CAPABILITIES

- **类型**: `const`
- **签名**: `VerifiedFloatTextureCapabilities`

### VerifiedFloatTextureCapabilities

- **类型**: `interface`
- **签名**: `interface VerifiedFloatTextureCapabilities { rgba16floatRenderable; rgba32floatRenderable; rgba16floatStorage; rgba32floatStorage; rgba16floatArrayRenderable?; rgba32floatArrayRenderable?; depth32floatSampled?; rg16floatRenderable? }`
- **说明**: Float texture usages verified against the owning WebGPU device.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rgba16floatRenderable` | 是 | `boolean` |
| `rgba32floatRenderable` | 是 | `boolean` |
| `rgba16floatStorage` | 是 | `boolean` |
| `rgba32floatStorage` | 是 | `boolean` |
| `rgba16floatArrayRenderable` | 否 | `boolean` |
| `rgba32floatArrayRenderable` | 否 | `boolean` |
| `depth32floatSampled` | 否 | `boolean` |
| `rg16floatRenderable` | 否 | `boolean` |
