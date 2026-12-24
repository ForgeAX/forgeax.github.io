# @forgeax/engine/image/image-importer

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 7 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image/image-importer';
```

## 导出符号

### createImageImporter

- **类型**: `function`
- **签名**: `(options: { readonly encode: ImageBasisEncoder; readonly maxInFlight: number; }) => Importer`
- **说明**: Isolate producer encoding without changing default serial image semantics.

### cubeLutBytes

- **类型**: `function`
- **签名**: `(lut: CubeLut) => Uint8Array`

### decodeImageForImport

- **类型**: `const`
- **签名**: `(bytes: Uint8Array, mimeType: "image/png" | "image/jpeg" | "image/x-tga" | "image/ktx2", importSettings: Readonly<Record<string, unknown>>) => Promise<{ readonly ok: true; readonly value: { readonly …`

### imageImporter

- **类型**: `const`
- **签名**: `Importer`
- **说明**: The image {@link Importer}.

### importCubeSource

- **类型**: `function`
- **签名**: `(ctx: ImportContext) => Promise<ImportResult>`

### parseCubeLut

- **类型**: `function`
- **签名**: `(source: string, sourceKey?: string) => CubeLutResult`

### produceCubeTexture

- **类型**: `function`
- **签名**: `(input: CubeTextureProducerInput, source: string) => CubeTextureProducerResult`
