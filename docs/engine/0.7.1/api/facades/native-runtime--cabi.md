# @forgeax/engine/native-runtime/cabi

> ForgeAX Engine 0.7.1 · Tier: `game` · 17 exports

ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders.

```ts
import { ... } from '@forgeax/engine/native-runtime/cabi';
```

## Exports

### CabiCanvas2DHandle

- **Kind**: `interface`
- **Signature**: `interface CabiCanvas2DHandle { [FORGEAX_NATIVE_HANDLE]; width; height; flush; revision; resize; save; restore, … (+52) }`

### CabiDracoAttribute

- **Kind**: `interface`
- **Signature**: `interface CabiDracoAttribute { name; itemSize; arrayType; normalized; byteOffset; byteLength }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `itemSize` | yes | `number` |
| `arrayType` | yes | `string` |
| `normalized` | yes | `boolean` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### CabiDracoIndex

- **Kind**: `interface`
- **Signature**: `interface CabiDracoIndex { count; arrayType; byteOffset; byteLength }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `arrayType` | yes | `string` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### CabiDracoOutput

- **Kind**: `interface`
- **Signature**: `interface CabiDracoOutput { numPoints; index; attributes; data }`

| Member | Required | Type |
|---|---|---|
| `numPoints` | yes | `number` |
| `index` | yes | `CabiDracoIndex \| null` |
| `attributes` | yes | `readonly CabiDracoAttribute[]` |
| `data` | yes | `Uint8Array` |

### CabiKtx2Output

- **Kind**: `interface`
- **Signature**: `interface CabiKtx2Output { format; width; height; isSrgb; hasAlpha; levels; data }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `isSrgb` | yes | `boolean` |
| `hasAlpha` | yes | `boolean` |
| `levels` | yes | `readonly { readonly level: number; readonly width: number; readonly height: number; readonly byteOf…` |
| `data` | yes | `Uint8Array` |

### CabiNativeAddonModule

- **Kind**: `interface`
- **Signature**: `interface CabiNativeAddonModule { abiVersion; abiHash; nativeKernelVersion; NativeRenderKernelHandle; NativeCanvas2D; NativeUiDocument; NativeVideoDecoder; decodeImageRgba, … (+25) }`

### CabiRenderKernelHandle

- **Kind**: `interface`
- **Signature**: `interface CabiRenderKernelHandle { [FORGEAX_NATIVE_HANDLE]; createOffscreen; importOffscreenTexture; pollWindowEvents; resizeWindow; windowSize; windowFacts; setWindowFullscreen, … (+45) }`

### CabiUiDocumentHandle

- **Kind**: `interface`
- **Signature**: `interface CabiUiDocumentHandle { [FORGEAX_NATIVE_HANDLE]; flushMutations; free; add_font; sync_canvas_node; set_canvas_layer_promoted; element_layer_rect; batch_geometry?, … (+99) }`

### CabiVideoDecoderHandle

- **Kind**: `interface`
- **Signature**: `interface CabiVideoDecoderHandle { [FORGEAX_NATIVE_HANDLE]; poll; pollIntoTexture?; close }`

| Member | Required | Type |
|---|---|---|
| `[FORGEAX_NATIVE_HANDLE]` | yes | `bigint` |
| `poll` | yes | `(timeMs: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `pollIntoTexture` | no | `(timeMs: number, kernel: unknown, texId: number, revision: number) => { readonly timeMs: number; readonly width: number; readonly…` |
| `close` | yes | `() => void` |

### createCabiNativeAddon

- **Kind**: `function`
- **Signature**: `(hostOverride?: ForgeaxNativeCAbiHostWithAsync) => CabiNativeAddonModule`
- **Summary**: Adapts a Layer 2 C-ABI host (`globalThis.__forgeaxNative`) into the full ForgeAX native addon facade with automatic FXC2 (Canvas2D) and FXU1 (UiDocument) binary command batching and zero `node:*` depe

### createNativeExtensionRegistry

- **Kind**: `function`
- **Signature**: `(hostOverride?: ForgeaxNativeCAbiHost) => NativeExtensionRegistry | undefined`

### FORGEAX_NATIVE_HANDLE

- **Kind**: `const`
- **Signature**: `typeof FORGEAX_NATIVE_HANDLE`

### ForgeaxNativeCAbiHost

- **Kind**: `interface`
- **Signature**: `interface ForgeaxNativeCAbiHost { abiVersion; abiHash; runtimeVersion; runtimeFeaturesJson; runtimeConfigure?; kernelCreate?; kernelCreateOffscreen?; kernelImportOffscreenTexture?, … (+127) }`

### ForgeaxNativeCAbiHostWithAsync

- **Kind**: `interface`
- **Signature**: `interface ForgeaxNativeCAbiHostWithAsync { codecTranscodeKtx2Async?; codecUnpackNativeKtx2Async?; codecZstdDecompressAsync?; codecDecodeMeshoptAsync?; codecDecodeImageRgbaAsync?; codecDecodeDracoAsync? }`

| Member | Required | Type |
|---|---|---|
| `codecTranscodeKtx2Async` | no | `(bytes: Uint8Array, targetFormat: string) => Promise<Uint8Array>` |
| `codecUnpackNativeKtx2Async` | no | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `codecZstdDecompressAsync` | no | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `codecDecodeMeshoptAsync` | no | `(count: number, stride: number, source: Uint8Array, mode: string, filter?: string) => Promise<Uint8Array>` |
| `codecDecodeImageRgbaAsync` | no | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `codecDecodeDracoAsync` | no | `(bytes: Uint8Array, configJson?: string) => Promise<Uint8Array>` |

### getGlobalForgeaxNative

- **Kind**: `function`
- **Signature**: `() => ForgeaxNativeCAbiHostWithAsync | undefined`

### hasGlobalForgeaxNative

- **Kind**: `function`
- **Signature**: `() => boolean`

### NativeExtensionRegistry

- **Kind**: `interface`
- **Signature**: `interface NativeExtensionRegistry { loadLibrary; list; has; invoke; unregister }`
- **Summary**: Lightweight Game Native Extension Registry SPI (Layer 1/2).

| Member | Required | Type |
|---|---|---|
| `loadLibrary` | yes | `(path: string) => string` |
| `list` | yes | `() => string[]` |
| `has` | yes | `(name: string) => boolean` |
| `invoke` | yes | `(name: string, method: string, payload?: ArrayBufferView \| Uint8Array) => Uint8Array` |
| `unregister` | yes | `(name: string) => boolean` |
