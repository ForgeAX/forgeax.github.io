# @forgeax/engine/native-runtime

> ForgeAX Engine 0.7.2 · Tier: `game` · 39 exports

ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders.

```ts
import { ... } from '@forgeax/engine/native-runtime';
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
- **Signature**: `interface CabiRenderKernelHandle { [FORGEAX_NATIVE_HANDLE]; createOffscreen; importOffscreenTexture; pollWindowEvents; resizeWindow; windowSize; windowFacts; setWindowFullscreen, … (+50) }`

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

### CANVAS2D_BATCH_MAGIC

- **Kind**: `const`
- **Signature**: `"FXC2"`

### CANVAS2D_BATCH_VERSION

- **Kind**: `const`
- **Signature**: `1`

### CANVAS2D_OP

- **Kind**: `const`
- **Signature**: `{ readonly SAVE: 1; readonly RESTORE: 2; readonly SET_TRANSFORM: 3; readonly RESET_TRANSFORM: 4; readonly TRANSFORM: 5; readonly TRANSLATE: 6; readonly ROTATE: 7; readonly SCALE: 8; readonly SET_GLOB…`

### Canvas2DBatchEncoder

- **Kind**: `class`
- **Signature**: `class Canvas2DBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putU64(), putF64(), putBytes() }`

### createCabiNativeAddon

- **Kind**: `function`
- **Signature**: `(hostOverride?: ForgeaxNativeCAbiHostWithAsync) => CabiNativeAddonModule`
- **Summary**: Adapts a Layer 2 C-ABI host (`globalThis.__forgeaxNative`) into the full ForgeAX native addon facade with automatic FXC2 (Canvas2D) and FXU1 (UiDocument) binary command batching and zero `node:*` depe

### createNativeExtensionRegistry

- **Kind**: `function`
- **Signature**: `(hostOverride?: ForgeaxNativeCAbiHost) => NativeExtensionRegistry | undefined`

### decodeWindowEventBatch

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => NativeWindowEventRecord[]`
- **Summary**: Decodes one poll's events.

### FORGEAX_NATIVE_ABI_HASH

- **Kind**: `const`
- **Signature**: `16078294177064433001n`

### FORGEAX_NATIVE_ABI_HASH_HEX

- **Kind**: `const`
- **Signature**: `"0xdf21935e1a283569"`

### FORGEAX_NATIVE_ABI_VERSION

- **Kind**: `const`
- **Signature**: `2`

### FORGEAX_NATIVE_HANDLE

- **Kind**: `const`
- **Signature**: `typeof FORGEAX_NATIVE_HANDLE`

### ForgeaxNativeCAbiHost

- **Kind**: `interface`
- **Signature**: `interface ForgeaxNativeCAbiHost { abiVersion; abiHash; runtimeVersion; runtimeFeaturesJson; runtimeConfigure?; kernelCreate?; kernelCreateOffscreen?; kernelImportOffscreenTexture?, … (+133) }`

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

### HANDLE_TAG

- **Kind**: `const`
- **Signature**: `{ readonly Kernel: 1; readonly UiDoc: 2; readonly Canvas2D: 3; readonly Video: 4; readonly XrSession: 5; readonly XrUiLayer: 6; readonly PhysicsWorld: 7; }`

### hasGlobalForgeaxNative

- **Kind**: `function`
- **Signature**: `() => boolean`

### legacyRenderKernelAddonFileName

- **Kind**: `function`
- **Signature**: `(target: NativeRuntimeTarget) => string`

### nativeAddonFileName

- **Kind**: `function`
- **Signature**: `(target: NativeRuntimeTarget) => string`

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

### NativeRuntimeAddonManifest

- **Kind**: `interface`
- **Signature**: `interface NativeRuntimeAddonManifest { schemaVersion; targets }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'forgeax-native-runtime/1'` |
| `targets` | yes | `Readonly<Record<string, NativeRuntimeAddonManifestEntry>>` |

### NativeRuntimeAddonManifestEntry

- **Kind**: `interface`
- **Signature**: `interface NativeRuntimeAddonManifestEntry { triple; file; bytes; sha256; abiVersion; abiHash; features; builtAt }`

| Member | Required | Type |
|---|---|---|
| `triple` | yes | `string` |
| `file` | yes | `string` |
| `bytes` | yes | `number` |
| `sha256` | yes | `string` |
| `abiVersion` | yes | `number` |
| `abiHash` | yes | `string` |
| `features` | yes | `readonly string[]` |
| `builtAt` | yes | `string` |

### NativeRuntimeTarget

- **Kind**: `type`
- **Signature**: `type NativeRuntimeTarget = | 'darwin-arm64' | 'darwin-x64' | 'win32-x64' | 'linux-x64' | 'android-arm64' | 'ios-arm64'`

### NativeWindowEventRecord

- **Kind**: `type`
- **Signature**: `type NativeWindowEventRecord = { readonly kind: string } & { readonly [Field in (typeof EVENT_FIELDS)[number] as Field[0]]?: EventFieldType[Field[1]]; }`

### PHYSICS_BATCH_MAGIC

- **Kind**: `const`
- **Signature**: `"FXP1"`

### PHYSICS_BATCH_VERSION

- **Kind**: `const`
- **Signature**: `1`

### PHYSICS_OP

- **Kind**: `const`
- **Signature**: `{ readonly SET_WORLD_CONFIG: 1; readonly UPSERT_RIGID_BODY: 2; readonly REMOVE_RIGID_BODY: 3; readonly SET_BODY_POSE_VEL_BATCH: 4; readonly APPLY_FORCES_IMPULSES_BATCH: 5; readonly UPSERT_SHARED_GEOM…`

### UI_BATCH_MAGIC

- **Kind**: `const`
- **Signature**: `"FXU1"`

### UI_BATCH_VERSION

- **Kind**: `const`
- **Signature**: `1`

### UI_OP

- **Kind**: `const`
- **Signature**: `{ readonly SET_ATTRIBUTE: 1; readonly REMOVE_ATTRIBUTE: 2; readonly INSERT: 3; readonly REMOVE: 4; readonly SET_TEXT_CONTENT: 5; readonly SET_INNER_HTML: 6; readonly SET_STYLE: 7; readonly SET_VIEWPO…`

### UiMutationBatchEncoder

- **Kind**: `class`
- **Signature**: `class UiMutationBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putI32(), putU64(), putF64() }`
