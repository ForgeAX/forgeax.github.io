# @forgeax/engine/image/image-importer

> ForgeAX Engine 0.7.1 · Tier: `game` · 7 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image/image-importer';
```

## Exports

### createImageImporter

- **Kind**: `function`
- **Signature**: `(options: { readonly encode: ImageBasisEncoder; readonly maxInFlight: number; }) => Importer`
- **Summary**: Isolate producer encoding without changing default serial image semantics.

### cubeLutBytes

- **Kind**: `function`
- **Signature**: `(lut: CubeLut) => Uint8Array`

### decodeImageForImport

- **Kind**: `const`
- **Signature**: `(bytes: Uint8Array, mimeType: "image/png" | "image/jpeg" | "image/x-tga" | "image/ktx2", importSettings: Readonly<Record<string, unknown>>) => Promise<{ readonly ok: true; readonly value: { readonly …`

### imageImporter

- **Kind**: `const`
- **Signature**: `Importer`
- **Summary**: The image {@link Importer}.

### importCubeSource

- **Kind**: `function`
- **Signature**: `(ctx: ImportContext) => Promise<ImportResult>`

### parseCubeLut

- **Kind**: `function`
- **Signature**: `(source: string, sourceKey?: string) => CubeLutResult`

### produceCubeTexture

- **Kind**: `function`
- **Signature**: `(input: CubeTextureProducerInput, source: string) => CubeTextureProducerResult`
