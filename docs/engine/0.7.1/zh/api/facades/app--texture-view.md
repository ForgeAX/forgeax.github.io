# @forgeax/engine/app/texture-view

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 7 个导出

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/texture-view';
```

## 导出符号

### createTextureViewMaterial

- **类型**: `function`
- **签名**: `(dimension: TextureAsset["shape"]["viewDimension"]) => MaterialAsset`
- **说明**: Shared by the build-time shader contract and the preview's runtime material.

### describeTextureView

- **类型**: `function`
- **签名**: `(asset: SampledTextureAsset | EquirectAsset) => TextureViewInfo`

### TextureViewControl

- **类型**: `interface`
- **签名**: `interface TextureViewControl { get; set }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `get` | 是 | `() => TextureViewInfo \| Promise<TextureViewInfo>` |
| `set` | 是 | `(options: unknown) => TextureViewInfo \| Promise<TextureViewInfo>` |

### TextureViewInfo

- **类型**: `interface`
- **签名**: `interface TextureViewInfo { kind; dimension; width; height; depth; format; colorSpace; mipCount, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture' \| 'gpu-texture' \| 'equirect'` |
| `dimension` | 是 | `TextureAsset['shape']['viewDimension']` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |
| `format` | 是 | `GPUTextureFormat` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mipCount` | 是 | `number` |
| `sourceBytes` | 是 | `number` |
| `options` | 是 | `TextureViewOptions` |
| `generator` | 否 | `{ readonly guid: string; readonly outputs: readonly string[]; readonly status?: string; readonly er…` |
| `storage` | 否 | `'gpu-generated' \| 'bytes'` |

### TextureViewOptions

- **类型**: `interface`
- **签名**: `interface TextureViewOptions { output?; channels; mip; layer; projection; face; exposure; filter, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `output` | 否 | `string` |
| `channels` | 是 | `readonly [boolean, boolean, boolean, boolean]` |
| `mip` | 是 | `number` |
| `layer` | 是 | `number` |
| `projection` | 是 | `'flat' \| 'environment' \| 'cross' \| 'face' \| 'atlas' \| 'volume'` |
| `face` | 是 | `number` |
| `exposure` | 是 | `number` |
| `filter` | 是 | `'nearest' \| 'linear'` |
| `background` | 是 | `'checker' \| 'black' \| 'white' \| 'transparent'` |
| `desaturate` | 是 | `boolean` |
| `zoom` | 是 | `'fit' \| number` |
| `pan` | 是 | `readonly [number, number]` |
| `rotation` | 是 | `readonly [number, number]` |

### textureViewSource

- **类型**: `function`
- **签名**: `{ (asset: EquirectAsset): TextureAsset; (asset: TextureAsset): TextureAsset; (asset: GpuTextureAsset): GpuTextureAsset; (asset: SampledTextureAsset | EquirectAsset): SampledTextureAsset; }`

### validateTextureViewOptions

- **类型**: `function`
- **签名**: `(info: TextureViewInfo, input: unknown) => TextureViewOptions`
