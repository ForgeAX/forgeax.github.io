# @forgeax/engine/app/texture-view

> ForgeAX Engine 0.7.1 · Tier: `game` · 7 exports

Host assembly and execution tiers for ForgeAX: frame credit, input, Engine Worker, shared Kernels, reports, and rebuild.

```ts
import { ... } from '@forgeax/engine/app/texture-view';
```

## Exports

### createTextureViewMaterial

- **Kind**: `function`
- **Signature**: `(dimension: TextureAsset["shape"]["viewDimension"]) => MaterialAsset`
- **Summary**: Shared by the build-time shader contract and the preview's runtime material.

### describeTextureView

- **Kind**: `function`
- **Signature**: `(asset: SampledTextureAsset | EquirectAsset) => TextureViewInfo`

### TextureViewControl

- **Kind**: `interface`
- **Signature**: `interface TextureViewControl { get; set }`

| Member | Required | Type |
|---|---|---|
| `get` | yes | `() => TextureViewInfo \| Promise<TextureViewInfo>` |
| `set` | yes | `(options: unknown) => TextureViewInfo \| Promise<TextureViewInfo>` |

### TextureViewInfo

- **Kind**: `interface`
- **Signature**: `interface TextureViewInfo { kind; dimension; width; height; depth; format; colorSpace; mipCount, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture' \| 'gpu-texture' \| 'equirect'` |
| `dimension` | yes | `TextureAsset['shape']['viewDimension']` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `depth` | yes | `number` |
| `format` | yes | `GPUTextureFormat` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mipCount` | yes | `number` |
| `sourceBytes` | yes | `number` |
| `options` | yes | `TextureViewOptions` |
| `generator` | no | `{ readonly guid: string; readonly outputs: readonly string[]; readonly status?: string; readonly er…` |
| `storage` | no | `'gpu-generated' \| 'bytes'` |

### TextureViewOptions

- **Kind**: `interface`
- **Signature**: `interface TextureViewOptions { output?; channels; mip; layer; projection; face; exposure; filter, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `output` | no | `string` |
| `channels` | yes | `readonly [boolean, boolean, boolean, boolean]` |
| `mip` | yes | `number` |
| `layer` | yes | `number` |
| `projection` | yes | `'flat' \| 'environment' \| 'cross' \| 'face' \| 'atlas' \| 'volume'` |
| `face` | yes | `number` |
| `exposure` | yes | `number` |
| `filter` | yes | `'nearest' \| 'linear'` |
| `background` | yes | `'checker' \| 'black' \| 'white' \| 'transparent'` |
| `desaturate` | yes | `boolean` |
| `zoom` | yes | `'fit' \| number` |
| `pan` | yes | `readonly [number, number]` |
| `rotation` | yes | `readonly [number, number]` |

### textureViewSource

- **Kind**: `function`
- **Signature**: `{ (asset: EquirectAsset): TextureAsset; (asset: TextureAsset): TextureAsset; (asset: GpuTextureAsset): GpuTextureAsset; (asset: SampledTextureAsset | EquirectAsset): SampledTextureAsset; }`

### validateTextureViewOptions

- **Kind**: `function`
- **Signature**: `(info: TextureViewInfo, input: unknown) => TextureViewOptions`
