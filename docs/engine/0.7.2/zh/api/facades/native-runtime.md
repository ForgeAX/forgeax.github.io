# @forgeax/engine/native-runtime

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 39 个导出

ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders.

```ts
import { ... } from '@forgeax/engine/native-runtime';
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

### CANVAS2D_BATCH_MAGIC

- **类型**: `const`
- **签名**: `"FXC2"`

### CANVAS2D_BATCH_VERSION

- **类型**: `const`
- **签名**: `1`

### CANVAS2D_OP

- **类型**: `const`
- **签名**: `{ readonly SAVE: 1; readonly RESTORE: 2; readonly SET_TRANSFORM: 3; readonly RESET_TRANSFORM: 4; readonly TRANSFORM: 5; readonly TRANSLATE: 6; readonly ROTATE: 7; readonly SCALE: 8; readonly SET_GLOB…`

### Canvas2DBatchEncoder

- **类型**: `class`
- **签名**: `class Canvas2DBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putU64(), putF64(), putBytes() }`

### createCabiNativeAddon

- **类型**: `function`
- **签名**: `(hostOverride?: ForgeaxNativeCAbiHostWithAsync) => CabiNativeAddonModule`
- **说明**: Adapts a Layer 2 C-ABI host (`globalThis.__forgeaxNative`) into the full ForgeAX native addon facade with automatic FXC2 (Canvas2D) and FXU1 (UiDocument) binary command batching and zero `node:*` depe

### createNativeExtensionRegistry

- **类型**: `function`
- **签名**: `(hostOverride?: ForgeaxNativeCAbiHost) => NativeExtensionRegistry | undefined`

### decodeWindowEventBatch

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => NativeWindowEventRecord[]`
- **说明**: Decodes one poll's events.

### FORGEAX_NATIVE_ABI_HASH

- **类型**: `const`
- **签名**: `16078294177064433001n`

### FORGEAX_NATIVE_ABI_HASH_HEX

- **类型**: `const`
- **签名**: `"0xdf21935e1a283569"`

### FORGEAX_NATIVE_ABI_VERSION

- **类型**: `const`
- **签名**: `2`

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

### HANDLE_TAG

- **类型**: `const`
- **签名**: `{ readonly Kernel: 1; readonly UiDoc: 2; readonly Canvas2D: 3; readonly Video: 4; readonly XrSession: 5; readonly XrUiLayer: 6; readonly PhysicsWorld: 7; }`

### hasGlobalForgeaxNative

- **类型**: `function`
- **签名**: `() => boolean`

### legacyRenderKernelAddonFileName

- **类型**: `function`
- **签名**: `(target: NativeRuntimeTarget) => string`

### nativeAddonFileName

- **类型**: `function`
- **签名**: `(target: NativeRuntimeTarget) => string`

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

### NativeRuntimeAddonManifest

- **类型**: `interface`
- **签名**: `interface NativeRuntimeAddonManifest { schemaVersion; targets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'forgeax-native-runtime/1'` |
| `targets` | 是 | `Readonly<Record<string, NativeRuntimeAddonManifestEntry>>` |

### NativeRuntimeAddonManifestEntry

- **类型**: `interface`
- **签名**: `interface NativeRuntimeAddonManifestEntry { triple; file; bytes; sha256; abiVersion; abiHash; features; builtAt }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `triple` | 是 | `string` |
| `file` | 是 | `string` |
| `bytes` | 是 | `number` |
| `sha256` | 是 | `string` |
| `abiVersion` | 是 | `number` |
| `abiHash` | 是 | `string` |
| `features` | 是 | `readonly string[]` |
| `builtAt` | 是 | `string` |

### NativeRuntimeTarget

- **类型**: `type`
- **签名**: `type NativeRuntimeTarget = | 'darwin-arm64' | 'darwin-x64' | 'win32-x64' | 'linux-x64' | 'android-arm64' | 'ios-arm64'`

### NativeWindowEventRecord

- **类型**: `type`
- **签名**: `type NativeWindowEventRecord = { readonly kind: string } & { readonly [Field in (typeof EVENT_FIELDS)[number] as Field[0]]?: EventFieldType[Field[1]]; }`

### PHYSICS_BATCH_MAGIC

- **类型**: `const`
- **签名**: `"FXP1"`

### PHYSICS_BATCH_VERSION

- **类型**: `const`
- **签名**: `1`

### PHYSICS_OP

- **类型**: `const`
- **签名**: `{ readonly SET_WORLD_CONFIG: 1; readonly UPSERT_RIGID_BODY: 2; readonly REMOVE_RIGID_BODY: 3; readonly SET_BODY_POSE_VEL_BATCH: 4; readonly APPLY_FORCES_IMPULSES_BATCH: 5; readonly UPSERT_SHARED_GEOM…`

### UI_BATCH_MAGIC

- **类型**: `const`
- **签名**: `"FXU1"`

### UI_BATCH_VERSION

- **类型**: `const`
- **签名**: `1`

### UI_OP

- **类型**: `const`
- **签名**: `{ readonly SET_ATTRIBUTE: 1; readonly REMOVE_ATTRIBUTE: 2; readonly INSERT: 3; readonly REMOVE: 4; readonly SET_TEXT_CONTENT: 5; readonly SET_INNER_HTML: 6; readonly SET_STYLE: 7; readonly SET_VIEWPO…`

### UiMutationBatchEncoder

- **类型**: `class`
- **签名**: `class UiMutationBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putI32(), putU64(), putF64() }`
