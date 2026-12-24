# @forgeax/engine/native-runtime/cabi

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 17 个导出

ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders.

```ts
import { ... } from '@forgeax/engine/native-runtime/cabi';
```

## 导出符号

### CabiCanvas2DHandle

- **类型**: `interface`
- **签名**: `interface CabiCanvas2DHandle { [FORGEAX_NATIVE_HANDLE]; width; height; flush; revision; resize; save; restore, … (+52) }`

### CabiDracoAttribute

- **类型**: `interface`
- **签名**: `interface CabiDracoAttribute { name; itemSize; arrayType; normalized; byteOffset; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `itemSize` | 是 | `number` |
| `arrayType` | 是 | `string` |
| `normalized` | 是 | `boolean` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### CabiDracoIndex

- **类型**: `interface`
- **签名**: `interface CabiDracoIndex { count; arrayType; byteOffset; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `arrayType` | 是 | `string` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### CabiDracoOutput

- **类型**: `interface`
- **签名**: `interface CabiDracoOutput { numPoints; index; attributes; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `numPoints` | 是 | `number` |
| `index` | 是 | `CabiDracoIndex \| null` |
| `attributes` | 是 | `readonly CabiDracoAttribute[]` |
| `data` | 是 | `Uint8Array` |

### CabiKtx2Output

- **类型**: `interface`
- **签名**: `interface CabiKtx2Output { format; width; height; isSrgb; hasAlpha; levels; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `isSrgb` | 是 | `boolean` |
| `hasAlpha` | 是 | `boolean` |
| `levels` | 是 | `readonly { readonly level: number; readonly width: number; readonly height: number; readonly byteOf…` |
| `data` | 是 | `Uint8Array` |

### CabiNativeAddonModule

- **类型**: `interface`
- **签名**: `interface CabiNativeAddonModule { abiVersion; abiHash; nativeKernelVersion; NativeRenderKernelHandle; NativeCanvas2D; NativeUiDocument; NativeVideoDecoder; decodeImageRgba, … (+25) }`

### CabiRenderKernelHandle

- **类型**: `interface`
- **签名**: `interface CabiRenderKernelHandle { [FORGEAX_NATIVE_HANDLE]; createOffscreen; importOffscreenTexture; pollWindowEvents; resizeWindow; windowSize; windowFacts; setWindowFullscreen, … (+50) }`

### CabiUiDocumentHandle

- **类型**: `interface`
- **签名**: `interface CabiUiDocumentHandle { [FORGEAX_NATIVE_HANDLE]; flushMutations; free; add_font; sync_canvas_node; set_canvas_layer_promoted; element_layer_rect; batch_geometry?, … (+99) }`

### CabiVideoDecoderHandle

- **类型**: `interface`
- **签名**: `interface CabiVideoDecoderHandle { [FORGEAX_NATIVE_HANDLE]; poll; pollIntoTexture?; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `[FORGEAX_NATIVE_HANDLE]` | 是 | `bigint` |
| `poll` | 是 | `(timeMs: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `pollIntoTexture` | 否 | `(timeMs: number, kernel: unknown, texId: number, revision: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `close` | 是 | `() => void` |

### createCabiNativeAddon

- **类型**: `function`
- **签名**: `(hostOverride?: ForgeaxNativeCAbiHostWithAsync) => CabiNativeAddonModule`
- **说明**: Adapts a Layer 2 C-ABI host (`globalThis.__forgeaxNative`) into the full ForgeAX native addon facade with automatic FXC2 (Canvas2D) and FXU1 (UiDocument) binary command batching and zero `node:*` depe

### createNativeExtensionRegistry

- **类型**: `function`
- **签名**: `(hostOverride?: ForgeaxNativeCAbiHost) => NativeExtensionRegistry | undefined`

### FORGEAX_NATIVE_HANDLE

- **类型**: `const`
- **签名**: `typeof FORGEAX_NATIVE_HANDLE`

### ForgeaxNativeCAbiHost

- **类型**: `interface`
- **签名**: `interface ForgeaxNativeCAbiHost { abiVersion; abiHash; runtimeVersion; runtimeFeaturesJson; runtimeConfigure?; kernelCreate?; kernelCreateOffscreen?; kernelImportOffscreenTexture?, … (+133) }`

### ForgeaxNativeCAbiHostWithAsync

- **类型**: `interface`
- **签名**: `interface ForgeaxNativeCAbiHostWithAsync { codecTranscodeKtx2Async?; codecUnpackNativeKtx2Async?; codecZstdDecompressAsync?; codecDecodeMeshoptAsync?; codecDecodeImageRgbaAsync?; codecDecodeDracoAsync? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `codecTranscodeKtx2Async` | 否 | `(bytes: Uint8Array, targetFormat: string) => Promise<Uint8Array>` |
| `codecUnpackNativeKtx2Async` | 否 | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `codecZstdDecompressAsync` | 否 | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `codecDecodeMeshoptAsync` | 否 | `(count: number, stride: number, source: Uint8Array, mode: string, filter?: string) => Promise<Uint8Array>` |
| `codecDecodeImageRgbaAsync` | 否 | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `codecDecodeDracoAsync` | 否 | `(bytes: Uint8Array, configJson?: string) => Promise<Uint8Array>` |

### getGlobalForgeaxNative

- **类型**: `function`
- **签名**: `() => ForgeaxNativeCAbiHostWithAsync | undefined`

### hasGlobalForgeaxNative

- **类型**: `function`
- **签名**: `() => boolean`

### NativeExtensionRegistry

- **类型**: `interface`
- **签名**: `interface NativeExtensionRegistry { loadLibrary; list; has; invoke; unregister }`
- **说明**: Lightweight Game Native Extension Registry SPI (Layer 1/2).

| 成员 | 必填 | 类型 |
|---|---|---|
| `loadLibrary` | 是 | `(path: string) => string` |
| `list` | 是 | `() => string[]` |
| `has` | 是 | `(name: string) => boolean` |
| `invoke` | 是 | `(name: string, method: string, payload?: ArrayBufferView \| Uint8Array) => Uint8Array` |
| `unregister` | 是 | `(name: string) => boolean` |
