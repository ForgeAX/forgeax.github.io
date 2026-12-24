# @forgeax/engine/image

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 23 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/image';
```

## 导出符号

### decodeHdr

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Result<HdrDecoded, ImageError>`
- **说明**: Decode a Radiance RGBE (.hdr) byte stream into linear RGBA float pixels.

### decodeImageInBrowser

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, mime: "image/png" | "image/jpeg", opts?: { colorSpace?: ImageColorSpace; mipmap?: boolean; }) => Promise<Result<DecodedImage, ImageError>>`
- **说明**: Browser image decoder (plan-strategy section 3.3 + section 2.4 D Open Q-3).

### deriveImageSourceKey

- **类型**: `function`
- **签名**: `{ (role: "texture" | "equirect"): string; (role: string): string | undefined; }`
- **说明**: Derive the semantic identity for an image producer output.

### equirectContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<EquirectAsset, "equirect">`

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### ExistingExternalAssetPackage

- **类型**: `interface`
- **签名**: `interface ExistingExternalAssetPackage { importSettings }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `importSettings` | 是 | `Readonly<Record<string, unknown>>` |

### ExternalAssetPackage

- **类型**: `interface`
- **签名**: `interface ExternalAssetPackage { schemaVersion; kind; importer; source; importSettings; subAssets }`
- **说明**: External-asset-package envelope shape mirroring the `packages/pack/schema/meta.schema.json` $defs/ExternalAssetPackage.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `string` |
| `kind` | 是 | `'external-asset-package'` |
| `importer` | 是 | `'image'` |
| `source` | 是 | `string` |
| `importSettings` | 是 | `ImageImportSettings` |
| `subAssets` | 是 | `readonly ImportSubAsset[]` |

### IMAGE_ERROR_EXPECTED

- **类型**: `const`
- **签名**: `Readonly<Record<keyof ImageErrorDetailByCode, string>>`

### imageError

- **类型**: `function`
- **签名**: `<C extends ImageErrorCode>(detail: ImageErrorDetailFor<C>, expected?: string) => ImageErrorFor<C>`
- **说明**: Construct a structured image error while preserving its code/detail pair.

### ImageErrorImpl

- **类型**: `class`
- **签名**: `class ImageErrorImpl`
- **说明**: Runtime implementation of the correlated `ImageErrorFor<C>` envelope.

### ImageImportSettings

- **类型**: `interface`
- **签名**: `interface ImageImportSettings { compression? }`
- **说明**: Free-form image importer settings persisted into `*.meta.json` (importer: 'image') `importSettings`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `compression` | 否 | `AssetCompression` |

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### prepareRuntimeTexture

- **类型**: `function`
- **签名**: `(value: TextureAsset) => Result<TextureAsset, AssetError>`
- **说明**: Validates runtime source structure without copying pixels or initializing a codec.

### reimportReuseMeta

- **类型**: `function`
- **签名**: `(existing: ExistingExternalAssetPackage | undefined) => readonly ImportSubAsset[]`
- **说明**: Preserve the first matching source identity or unnamed legacy texture locator.

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **类型**: `interface`
- **签名**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **说明**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `false` |
| `error` | 是 | `E` |
| `unwrap` | 是 | `() => never` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### ResultOk

- **类型**: `interface`
- **签名**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **说明**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `true` |
| `value` | 是 | `T` |
| `unwrap` | 是 | `() => T` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### subAssetKey

- **类型**: `function`
- **签名**: `(input: SubAssetKeyInput) => SubAssetKey`
- **说明**: Construct a sub-asset key from importer input.

### SubAssetKey

- **类型**: `interface`
- **签名**: `interface SubAssetKey { kind; name?; indexFallback }`
- **说明**: Sub-asset-key shape mirroring the in-flight gltf-loader feat (plan-strategy section 2.2 D-4 same-shape).

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `name` | 否 | `string` |
| `indexFallback` | 是 | `string` |

### subAssetKeyEqual

- **类型**: `function`
- **签名**: `(a: SubAssetKey, b: SubAssetKey) => boolean`
- **说明**: Two-phase equality predicate used by reimportReuseMeta for GUID preservation across reimports: Phase 1 -- (kind + name + idx) full match: identical in all three fields Phase 2 -- (kind + idx) match: s

### SubAssetKeyInput

- **类型**: `interface`
- **签名**: `interface SubAssetKeyInput { kind; sourceIndex; name? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `sourceIndex` | 是 | `number` |
| `name` | 否 | `string` |

### textureContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<TextureAsset, "texture">`

### toAssetPack

- **类型**: `function`
- **签名**: `(meta: ImageMeta) => ExternalAssetPackage`
- **说明**: Pure function that translates an ImageMeta POD into an external-asset-package envelope ready to be JSON-stringified into a `*.meta.json` sidecar with importer: 'image' (plan-strategy section 3.2 seque
