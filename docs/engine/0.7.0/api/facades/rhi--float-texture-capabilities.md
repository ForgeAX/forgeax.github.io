# @forgeax/engine/rhi/float-texture-capabilities

> ForgeAX Engine 0.7.0 · Tier: `game` · 5 exports

Pure-interface RHI surface for forgeax-engine — shape-aligned with @webgpu/types, op-set is wgpu superset capability-gated, opaque handles, math-free.

```ts
import { ... } from '@forgeax/engine/rhi/float-texture-capabilities';
```

## Exports

### probeFloatTextureCapabilities

- **Kind**: `function`
- **Signature**: `(device: Pick<GPUDevice, "createTexture"> & Partial<Pick<GPUDevice, "pushErrorScope" | "popErrorScope">>) => Promise<VerifiedFloatTextureCapabilities>`
- **Summary**: Probe texture validation serially so each error scope owns exactly one descriptor.

### probeOptionalFloatFormats

- **Kind**: `function`
- **Signature**: `(device: SynchronousProbeDevice, features: Pick<ReadonlySet<GPUFeatureName>, "has">) => { rg11b10ufloatRenderable: boolean; float32Filterable: boolean; }`
- **Summary**: Feature-gated probes used by both native WebGPU and wgpu's translated binding.

### probeSynchronousFloatTextureCapabilities

- **Kind**: `function`
- **Signature**: `(device: SynchronousProbeDevice) => VerifiedFloatTextureCapabilities`
- **Summary**: Synchronous GL bindings report failures at creation; only the four base usages are qualified.

### UNVERIFIED_FLOAT_TEXTURE_CAPABILITIES

- **Kind**: `const`
- **Signature**: `VerifiedFloatTextureCapabilities`

### VerifiedFloatTextureCapabilities

- **Kind**: `interface`
- **Signature**: `interface VerifiedFloatTextureCapabilities { rgba16floatRenderable; rgba32floatRenderable; rgba16floatStorage; rgba32floatStorage; rgba16floatArrayRenderable?; rgba32floatArrayRenderable?; depth32floatSampled?; rg16floatRenderable? }`
- **Summary**: Float texture usages verified against the owning WebGPU device.

| Member | Required | Type |
|---|---|---|
| `rgba16floatRenderable` | yes | `boolean` |
| `rgba32floatRenderable` | yes | `boolean` |
| `rgba16floatStorage` | yes | `boolean` |
| `rgba32floatStorage` | yes | `boolean` |
| `rgba16floatArrayRenderable` | no | `boolean` |
| `rgba32floatArrayRenderable` | no | `boolean` |
| `depth32floatSampled` | no | `boolean` |
| `rg16floatRenderable` | no | `boolean` |
