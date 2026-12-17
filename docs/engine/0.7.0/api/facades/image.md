# @forgeax/engine/image

> ForgeAX Engine 0.7.0 · Tier: `game` · 29 exports

Disk-to-memory image importer for forgeax-engine: parseImage / decodeImageFromFile / toAssetPack three pure functions + sub-asset-key + reimport-reuse-meta + correlated ImageError closed union.

```ts
import { ... } from '@forgeax/engine/image';
```

## Exports

### createPixelSurface

- **Kind**: `function`
- **Signature**: `(options: PixelSurfaceOptions) => Result<PixelSurface, ImageError>`
- **Summary**: Create a deterministic, image-owned RGBA8 authoring surface.

### decodeHdr

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Result<HdrDecoded, ImageError>`
- **Summary**: Decode a Radiance RGBE (.hdr) byte stream into linear RGBA float pixels.

### decodeImageInBrowser

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, mime: "image/png" | "image/jpeg", opts?: { colorSpace?: ImageColorSpace; mipmap?: boolean; }) => Promise<Result<DecodedImage, ImageError>>`
- **Summary**: Browser image decoder (plan-strategy section 3.3 + section 2.4 D Open Q-3).

### deriveImageSourceKey

- **Kind**: `function`
- **Signature**: `{ (role: "texture" | "equirect"): string; (role: string): string | undefined; }`
- **Summary**: Derive the semantic identity for an image producer output.

### equirectContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<EquirectAsset, "equirect">`

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### ExistingExternalAssetPackage

- **Kind**: `interface`
- **Signature**: `interface ExistingExternalAssetPackage { importSettings }`

| Member | Required | Type |
|---|---|---|
| `importSettings` | yes | `Readonly<Record<string, unknown>>` |

### ExternalAssetPackage

- **Kind**: `interface`
- **Signature**: `interface ExternalAssetPackage { schemaVersion; kind; importer; source; importSettings; subAssets }`
- **Summary**: External-asset-package envelope shape mirroring the `packages/pack/schema/meta.schema.json` $defs/ExternalAssetPackage.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `string` |
| `kind` | yes | `'external-asset-package'` |
| `importer` | yes | `'image'` |
| `source` | yes | `string` |
| `importSettings` | yes | `ImageImportSettings` |
| `subAssets` | yes | `readonly ImportSubAsset[]` |

### IMAGE_ERROR_EXPECTED

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof ImageErrorDetailByCode, string>>`

### imageError

- **Kind**: `function`
- **Signature**: `<C extends ImageErrorCode>(detail: ImageErrorDetailFor<C>, expected?: string) => ImageErrorFor<C>`
- **Summary**: Construct a structured image error while preserving its code/detail pair.

### ImageErrorImpl

- **Kind**: `class`
- **Signature**: `class ImageErrorImpl`
- **Summary**: Runtime implementation of the correlated `ImageErrorFor<C>` envelope.

### ImageImportSettings

- **Kind**: `interface`
- **Signature**: `interface ImageImportSettings { compression? }`
- **Summary**: Free-form image importer settings persisted into `*.meta.json` (importer: 'image') `importSettings`.

| Member | Required | Type |
|---|---|---|
| `compression` | no | `AssetCompression` |

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### PixelColor

- **Kind**: `type`
- **Signature**: `type PixelColor = | readonly [number, number, number, number] | Readonly<{ r: number; g: number; b: number; a: number }>`
- **Summary**: Four finite RGBA8 channels in source order.

### PixelSurface

- **Kind**: `interface`
- **Signature**: `interface PixelSurface { data; setPixel; fillRect; fillCircle; blit; noise; toDecodedImage; toTextureAsset }`

| Member | Required | Type |
|---|---|---|
| `data` | yes | `Uint8Array` |
| `setPixel` | yes | `(x: number, y: number, color: PixelColor) => Result<void, ImageError>` |
| `fillRect` | yes | `(x: number, y: number, width: number, height: number, color: PixelColor) => Result<void, ImageError>` |
| `fillCircle` | yes | `(cx: number, cy: number, radius: number, color: PixelColor) => Result<void, ImageError>` |
| `blit` | yes | `(source: PixelSurface, destinationX: number, destinationY: number, sourceRect?: …) => Result<void, ImageError>` |
| `noise` | yes | `(seed: number, options?: PixelSurfaceNoiseOptions) => Result<void, ImageError>` |
| `toDecodedImage` | yes | `() => DecodedImage` |
| `toTextureAsset` | yes | `() => TextureAsset` |

### PixelSurfaceNoiseOptions

- **Kind**: `interface`
- **Signature**: `interface PixelSurfaceNoiseOptions { min?; max?; alpha? }`

| Member | Required | Type |
|---|---|---|
| `min` | no | `number` |
| `max` | no | `number` |
| `alpha` | no | `number` |

### PixelSurfaceOptions

- **Kind**: `interface`
- **Signature**: `interface PixelSurfaceOptions {  }`

### PixelSurfaceRect

- **Kind**: `interface`
- **Signature**: `interface PixelSurfaceRect { x?; y?; width?; height? }`
- **Summary**: Optional source rectangle for a blit; coordinates are rounded and clipped.

| Member | Required | Type |
|---|---|---|
| `x` | no | `number` |
| `y` | no | `number` |
| `width` | no | `number` |
| `height` | no | `number` |

### prepareRuntimeTexture

- **Kind**: `function`
- **Signature**: `(value: TextureAsset) => Result<TextureAsset, AssetError>`
- **Summary**: Validates runtime source structure without copying pixels or initializing a codec.

### reimportReuseMeta

- **Kind**: `function`
- **Signature**: `(existing: ExistingExternalAssetPackage | undefined) => readonly ImportSubAsset[]`
- **Summary**: Preserve the first matching source identity or unnamed legacy texture locator.

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **Kind**: `interface`
- **Signature**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **Summary**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `false` |
| `error` | yes | `E` |
| `unwrap` | yes | `() => never` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### ResultOk

- **Kind**: `interface`
- **Signature**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **Summary**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `true` |
| `value` | yes | `T` |
| `unwrap` | yes | `() => T` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### subAssetKey

- **Kind**: `function`
- **Signature**: `(input: SubAssetKeyInput) => SubAssetKey`
- **Summary**: Construct a sub-asset key from importer input.

### SubAssetKey

- **Kind**: `interface`
- **Signature**: `interface SubAssetKey { kind; name?; indexFallback }`
- **Summary**: Sub-asset-key shape mirroring the in-flight gltf-loader feat (plan-strategy section 2.2 D-4 same-shape).

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `name` | no | `string` |
| `indexFallback` | yes | `string` |

### subAssetKeyEqual

- **Kind**: `function`
- **Signature**: `(a: SubAssetKey, b: SubAssetKey) => boolean`
- **Summary**: Two-phase equality predicate used by reimportReuseMeta for GUID preservation across reimports: Phase 1 -- (kind + name + idx) full match: identical in all three fields Phase 2 -- (kind + idx) match: s

### SubAssetKeyInput

- **Kind**: `interface`
- **Signature**: `interface SubAssetKeyInput { kind; sourceIndex; name? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `sourceIndex` | yes | `number` |
| `name` | no | `string` |

### textureContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<TextureAsset, "texture">`

### toAssetPack

- **Kind**: `function`
- **Signature**: `(meta: ImageMeta) => ExternalAssetPackage`
- **Summary**: Pure function that translates an ImageMeta POD into an external-asset-package envelope ready to be JSON-stringified into a `*.meta.json` sidecar with importer: 'image' (plan-strategy section 3.2 seque
