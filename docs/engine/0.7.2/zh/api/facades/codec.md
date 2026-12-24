# @forgeax/engine/codec

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 73 个导出

Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline.

```ts
import { ... } from '@forgeax/engine/codec';
```

## 导出符号

### BasisSourceInspection

- **类型**: `interface`
- **签名**: `interface BasisSourceInspection { colorSpace; profile; width; height; levelCount; imageCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorSpace` | 是 | `BasisSourceMeta['colorSpace']` |
| `profile` | 是 | `'etc1s' \| 'uastc-ldr'` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `levelCount` | 是 | `number` |
| `imageCount` | 是 | `number` |

### BasisSourceMeta

- **类型**: `interface`
- **签名**: `interface BasisSourceMeta { colorSpace }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `colorSpace` | 是 | `'srgb' \| 'linear'` |

### BasisWasmHost

- **类型**: `interface`
- **签名**: `interface BasisWasmHost { readWasm; instantiate }`
- **说明**: Instantiate the published transcoder with the complete imports its factory supplies.

| 成员 | 必填 | 类型 |
|---|---|---|
| `readWasm` | 是 | `() => Promise<Uint8Array>` |
| `instantiate` | 是 | `(imports: Readonly<Record<string, Readonly<Record<string, unknown>>>>) => Promise<{ readonly instance: { readonly exports: Record<str…` |

### codecError

- **类型**: `function`
- **签名**: `<C extends CodecErrorCode>(code: C, detail: CodecErrorDetails[C]) => CodecErrorFor<C>`
- **说明**: Error factory — produces a full CodecError object for the given code + detail.

### CodecError

- **类型**: `type`
- **签名**: `type CodecError = { [C in CodecErrorCode]: { readonly ok: false; readonly error: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: CodecErrorDetails[C]; }; }; }[C…`
- **说明**: Structured codec error with executable hint + per-code narrowed detail.

### CodecErrorCode

- **类型**: `type`
- **签名**: `type CodecErrorCode = keyof CodecErrorDetails`
- **说明**: Order-locked closed union of codec error codes.

### CodecOk

- **类型**: `interface`
- **签名**: `interface CodecOk { ok; value }`
- **说明**: Success branch of a Result<T, CodecError>.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `true` |
| `value` | 是 | `T` |

### CodecResult

- **类型**: `type`
- **签名**: `type CodecResult = CodecOk<T> | CodecError`
- **说明**: Result type for codec operations — discriminated union on `.ok`.

### compileBasisTranscoderWasm

- **类型**: `function`
- **签名**: `() => Promise<WebAssembly.Module | undefined>`
- **说明**: The transcoder WASM compiled once per realm, or `undefined` where the Host loads it another way.

### compiledBasisHost

- **类型**: `function`
- **签名**: `(module: WebAssembly.Module) => BasisWasmHost`
- **说明**: A Host that instantiates an already compiled transcoder module.

### copyRetainedZstdBytes

- **类型**: `function`
- **签名**: `(source: Uint8Array, copy: Uint8Array, offset?: number) => void`
- **说明**: Carry provenance to an exact independent copy or member window.

### decodeBc5ToRg8

- **类型**: `function`
- **签名**: `(blocks: Uint8Array, width: number, height: number) => Uint8Array`
- **说明**: Decode one BC5 level into tight RG8 texels (two BC4 channel blocks per 4x4 block).

### decodeDocumentText

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => Promise<CodecResult<string>>`
- **说明**: Text of a delivered document stored as UTF-8 or as one zstd frame.

### decompressRetainedZstd

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, options?: DecompressZstdOptions) => Promise<CodecResult<Uint8Array>>`
- **说明**: Decode and retain the already-compressed delivery frame.

### decompressZstd

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, options?: DecompressZstdOptions) => Promise<CodecResult<Uint8Array>>`

### DecompressZstdOptions

- **类型**: `interface`
- **签名**: `interface DecompressZstdOptions { maxOutputBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxOutputBytes` | 否 | `number` |

### DEFAULT_MAX_TRANSCODE_OUTPUT_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Default upper bound for one transcoded texture output buffer (256 MiB).

### DEFAULT_MAX_ZSTD_OUTPUT_BYTES

- **类型**: `const`
- **签名**: `number`
- **说明**: Default upper bound for one decoded Zstd payload (256 MiB).

### DracoTypedArrayName

- **类型**: `type`
- **签名**: `type DracoTypedArrayName = | 'Float32Array' | 'Int8Array' | 'Uint8Array' | 'Int16Array' | 'Uint16Array' | 'Int32Array' | 'Uint32Array'`

### getNativeBasisTranscoder

- **类型**: `function`
- **签名**: `() => NativeBasisTranscoderBackend | undefined`

### getNativeCodecHost

- **类型**: `function`
- **签名**: `() => NativeCodecHost | undefined`
- **说明**: Returns the active native codec host, preferring an explicitly registered host and otherwise auto-adapting Layer 2 C-ABI bindings (`globalThis.__forgeaxNative`) when running inside `forgeax-v8-host`.

### hasNativeBasisTranscoder

- **类型**: `function`
- **签名**: `() => boolean`

### hasNativeCodecHost

- **类型**: `function`
- **签名**: `() => boolean`

### initBasisTranscoder

- **类型**: `function`
- **签名**: `(host?: BasisWasmHost) => Promise<BasisTranscoderModule>`
- **说明**: Lazy-init the Basis transcoder WASM module (D-10 main-thread singleton).

### inspectBasisSource

- **类型**: `function`
- **签名**: `(file: BasisFile, meta: Partial<BasisSourceMeta>, profile: BasisSourceInspection["profile"]) => CodecResult<BasisSourceInspection>`
- **说明**: Inspect a raw Basis source without inferring color from the binary payload.

### inspectKtx2Native

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed) => CodecResult<Ktx2NativeInspection>`
- **说明**: Validate a non-Basis RG8 / BC5 KTX2 without touching level payloads beyond their declared lengths.

### KTX2_IDENTIFIER

- **类型**: `const`
- **签名**: `Uint8Array<ArrayBuffer>`
- **说明**: KTX2 2.0 identifier magic (12 bytes per spec section 1).

### ktx2Bc5SourceMismatch

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, declared: { readonly width: number; readonly height: number; readonly levelCount: number; }) => string | undefined`
- **说明**: Admit encoded KTX2 bytes declared as a BC5 TextureAsset source: the container must be a valid linear BC5 payload whose shape and complete mip count equal the declared metadata.

### ktx2ChannelLanes

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed) => { readonly channels: TranscodeChannels; readonly lanes: readonly number[]; }`
- **说明**: Project the DFD sample channel ids into the transcode channel arm and the RGBA decode lanes that carry each channel (KTX 2.0 section 3.10.2).

### ktx2ColorSpace

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed) => "srgb" | "linear" | undefined`
- **说明**: Project the KTX2 DFD transfer function into the engine texture color contract.

### ktx2IsNative

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed) => boolean`
- **说明**: True for a payload that is not Basis: Basis is vkFormat 0, or ASTC 4x4 SFLOAT for UASTC HDR.

### ktx2LevelsToRGBA

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed, level?: number) => Promise<CodecResult<Uint8Array>>`

### ktx2NativeFormat

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed) => Ktx2NativeFormat | undefined`
- **说明**: The non-Basis format of `parsed`, or `undefined` for Basis (vkFormat 0) and others.

### Ktx2NativeFormat

- **类型**: `type`
- **签名**: `type Ktx2NativeFormat = 'rg8unorm' | 'bc5-rg-unorm'`
- **说明**: GPU format of an admitted non-Basis KTX2 payload, keyed by its vkFormat.

### Ktx2NativeInspection

- **类型**: `interface`
- **签名**: `interface Ktx2NativeInspection { format; width; height; levelCount }`
- **说明**: Shape facts of an admitted non-Basis KTX2 payload.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `Ktx2NativeFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `levelCount` | 是 | `number` |

### Ktx2NativeRejection

- **类型**: `type`
- **签名**: `type Ktx2NativeRejection = | 'format' | 'srgb-transfer' | 'transfer-function' | 'shape' | 'scheme' | 'level-length'`
- **说明**: Why a non-Basis KTX2 payload is outside the admitted RG8 / BC5 normal-map contract.

### ktx2NativeTexture

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed, target?: GPUTextureFormat) => Promise<CodecResult<TranscodedTexture>>`
- **说明**: Unwrap every level of an admitted RG8 / BC5 KTX2 (base level first), Zstd levels included.

### Ktx2Parsed

- **类型**: `interface`
- **签名**: `interface Ktx2Parsed { header; index; levelIndex; dfd; kvEntries; sgd; rawBytes }`
- **说明**: Fully parsed KTX2 container structure (five parts per AC-03).

| 成员 | 必填 | 类型 |
|---|---|---|
| `header` | 是 | `Ktx2Header` |
| `index` | 是 | `Ktx2Index` |
| `levelIndex` | 是 | `readonly Ktx2LevelEntry[]` |
| `dfd` | 是 | `Ktx2Dfd \| null` |
| `kvEntries` | 是 | `readonly Ktx2KvEntry[]` |
| `sgd` | 是 | `Uint8Array \| null` |
| `rawBytes` | 是 | `Uint8Array` |

### ktx2PrecompressedFormat

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed) => Ktx2PrecompressedFormat | undefined`

### Ktx2PrecompressedFormat

- **类型**: `type`
- **签名**: `type Ktx2PrecompressedFormat = | 'rg8unorm' | 'rgba8unorm' | 'rgba8unorm-srgb' | 'bc1-rgba-unorm' | 'bc1-rgba-unorm-srgb' | 'bc2-rgba-unorm' | 'bc2-rgba-unorm-srgb' | 'bc3-rgba-unorm' | 'bc3-rgba-uno…`

### MeshoptDecodeFilter

- **类型**: `type`
- **签名**: `type MeshoptDecodeFilter = 'NONE' | 'OCTAHEDRAL' | 'QUATERNION' | 'EXPONENTIAL'`

### MeshoptDecodeMode

- **类型**: `type`
- **签名**: `type MeshoptDecodeMode = 'ATTRIBUTES' | 'TRIANGLES' | 'INDICES'`

### NativeBasisTranscoderBackend

- **类型**: `interface`
- **签名**: `interface NativeBasisTranscoderBackend { transcodeKtx2Async }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `transcodeKtx2Async` | 是 | `(bytes: Uint8Array, targetFormat: GPUTextureFormat) => Promise<NativeKtx2TranscodeResult>` |

### NativeCodecHost

- **类型**: `interface`
- **签名**: `interface NativeCodecHost { unpackNativeKtx2Async?; decompressZstdSync?; decompressZstdAsync?; decodeMeshoptBufferSync?; decodeMeshoptBufferAsync?; decodeDracoAsync? }`
- **说明**: Unified native codec host bridge (Layer 1/2 C-ABI or Phase 1 N-API).

| 成员 | 必填 | 类型 |
|---|---|---|
| `unpackNativeKtx2Async` | 否 | `(bytes: Uint8Array) => Promise<NativeKtx2TranscodeResult>` |
| `decompressZstdSync` | 否 | `(bytes: Uint8Array) => Uint8Array` |
| `decompressZstdAsync` | 否 | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `decodeMeshoptBufferSync` | 否 | `( count: number, stride: number, source: Uint8Array, mode: MeshoptDecodeMode, filter?: MeshoptDecod…` |
| `decodeMeshoptBufferAsync` | 否 | `( count: number, stride: number, source: Uint8Array, mode: MeshoptDecodeMode, filter?: MeshoptDecod…` |
| `decodeDracoAsync` | 否 | `( bytes: Uint8Array, configJson?: string, ) => Promise<NativeDracoDecodeResult>` |

### NativeDracoAttribute

- **类型**: `interface`
- **签名**: `interface NativeDracoAttribute { name; itemSize; arrayType; normalized; byteOffset; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `itemSize` | 是 | `number` |
| `arrayType` | 是 | `DracoTypedArrayName \| string` |
| `normalized` | 是 | `boolean` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### NativeDracoDecodeResult

- **类型**: `interface`
- **签名**: `interface NativeDracoDecodeResult { numPoints; index; attributes; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `numPoints` | 是 | `number` |
| `index` | 是 | `NativeDracoIndex \| null` |
| `attributes` | 是 | `readonly NativeDracoAttribute[]` |
| `data` | 是 | `Uint8Array` |

### NativeDracoIndex

- **类型**: `interface`
- **签名**: `interface NativeDracoIndex { count; arrayType; byteOffset; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `arrayType` | 是 | `'Uint16Array' \| 'Uint32Array' \| string` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### NativeKtx2TranscodeResult

- **类型**: `interface`
- **签名**: `interface NativeKtx2TranscodeResult { format; width; height; isSrgb; hasAlpha; levels; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `isSrgb` | 是 | `boolean` |
| `hasAlpha` | 是 | `boolean` |
| `levels` | 是 | `readonly PackedTextureLevel[]` |
| `data` | 是 | `Uint8Array` |

### PackedTextureLevel

- **类型**: `interface`
- **签名**: `interface PackedTextureLevel { width; height; byteLength }`
- **说明**: One level of a packed texture; levels follow each other base first.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `byteLength` | 是 | `number` |

### PackedTranscodedTexture

- **类型**: `interface`
- **签名**: `interface PackedTranscodedTexture { format; width; height; levels; data }`
- **说明**: A transcoded texture whose levels share one contiguous buffer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `levels` | 是 | `readonly PackedTextureLevel[]` |
| `data` | 是 | `Uint8Array` |

### packTranscodedTexture

- **类型**: `function`
- **签名**: `(texture: TranscodedTexture) => PackedTranscodedTexture`
- **说明**: Concatenate per-level output into one buffer.

### parseKtx2

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => CodecResult<Ktx2Parsed>`

### prepareRetainedZstdDecoder

- **类型**: `function`
- **签名**: `(options?: DecompressZstdOptions) => Promise<(bytes: Uint8Array) => CodecResult<Uint8Array>>`
- **说明**: Initialize once before a synchronous consumer selects an embedded compressed record.

### registerNativeBasisTranscoder

- **类型**: `function`
- **签名**: `(backend: NativeBasisTranscoderBackend | undefined) => void`

### registerNativeCodecHost

- **类型**: `function`
- **签名**: `(host: NativeCodecHost | undefined) => void`

### retainedZstdBytes

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => RetainedZstdBytes | undefined`
- **说明**: Private transport provenance, not proof of an artifact's digest or ABI.

### RetainedZstdBytes

- **类型**: `interface`
- **签名**: `interface RetainedZstdBytes { byteLength; storedByteLength; storageIdentity; read }`
- **说明**: A verified transport can retain compressed storage without pinning decoded output.

| 成员 | 必填 | 类型 |
|---|---|---|
| `byteLength` | 是 | `number` |
| `storedByteLength` | 是 | `number` |
| `storageIdentity` | 是 | `object` |
| `read` | 是 | `() => Uint8Array` |

### selectTranscodeTarget

- **类型**: `function`
- **签名**: `(source: TranscodeSource, caps: TranscodeCaps) => TranscodeTargetFormat`

### TextureTranscodeRequest

- **类型**: `interface`
- **签名**: `interface TextureTranscodeRequest { encoding; data; target }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `encoding` | 是 | `'basis' \| 'ktx2'` |
| `data` | 是 | `Uint8Array` |
| `target` | 是 | `GPUTextureFormat` |

### textureTranscodeTask

- **类型**: `const`
- **签名**: `TaskModule<TextureTranscodeRequest, CodecResult<PackedTranscodedTexture>, WebAssembly.Module>`

### transcodeBasis

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, targetFormat: GPUTextureFormat, checkpoint?: TranscodeCheckpoint) => Promise<CodecResult<TranscodedTexture>>`
- **说明**: Transcode a raw `.basis` file; source color remains a Meta author fact.

### TranscodeCaps

- **类型**: `interface`
- **签名**: `interface TranscodeCaps { bc; etc2; astc }`
- **说明**: Device texture-compression capabilities the transcode target selector reads.

| 成员 | 必填 | 类型 |
|---|---|---|
| `bc` | 是 | `boolean` |
| `etc2` | 是 | `boolean` |
| `astc` | 是 | `boolean` |

### TranscodeChannels

- **类型**: `type`
- **签名**: `type TranscodeChannels = 'rgba' | 'rg' | 'r'`
- **说明**: Which channels the source carries, deciding the LDR arm (data vs color).

### TranscodeCheckpoint

- **类型**: `interface`
- **签名**: `interface TranscodeCheckpoint { aborted; yield }`
- **说明**: Cooperative checkpoint offered between levels.

| 成员 | 必填 | 类型 |
|---|---|---|
| `aborted` | 是 | `boolean` |
| `yield` | 是 | `() => Promise<void>` |

### TranscodedMip

- **类型**: `interface`
- **签名**: `interface TranscodedMip { level; width; height; data }`
- **说明**: One transcoded mip level (mip-major output).

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Uint8Array` |

### TranscodedTexture

- **类型**: `interface`
- **签名**: `interface TranscodedTexture { format; width; height; mips }`
- **说明**: Result of transcoding a KTX2 container into a target GPU format.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `GPUTextureFormat` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `mips` | 是 | `readonly TranscodedMip[]` |

### transcodeKtx2

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed, targetFormat: GPUTextureFormat) => Promise<CodecResult<TranscodedTexture>>`

### transcodeKtx2Packed

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed, targetFormat: GPUTextureFormat, checkpoint?: TranscodeCheckpoint) => Promise<CodecResult<PackedTranscodedTexture>>`

### TranscodeModel

- **类型**: `type`
- **签名**: `type TranscodeModel = 'etc1s' | 'uastc-ldr' | 'uastc-hdr'`
- **说明**: The DFD-derived source encoding of the Basis payload (D-3 delivery encodings).

### TranscodeSource

- **类型**: `interface`
- **签名**: `interface TranscodeSource { model; srgb; channels; hasAlpha? }`
- **说明**: Source descriptor for target selection; all fields DFD-derived upstream.

| 成员 | 必填 | 类型 |
|---|---|---|
| `model` | 是 | `TranscodeModel` |
| `srgb` | 是 | `boolean` |
| `channels` | 是 | `TranscodeChannels` |
| `hasAlpha` | 否 | `boolean` |

### TranscodeTargetFormat

- **类型**: `type`
- **签名**: `type TranscodeTargetFormat = keyof typeof TRANSCODE_TARGETS`

### transcodeTexturePacked

- **类型**: `function`
- **签名**: `(request: TextureTranscodeRequest, checkpoint?: TranscodeCheckpoint) => Promise<CodecResult<PackedTranscodedTexture>>`
- **说明**: Derive `request.target` from encoded Basis or KTX2 bytes, levels packed base first.

### unpackKtx2Precompressed

- **类型**: `function`
- **签名**: `(parsed: Ktx2Parsed) => Promise<CodecResult<TranscodedTexture>>`
- **说明**: Unpack any non-Basis pre-compressed or uncompressed KTX2 container (`BC1/BC2/BC3/BC4/BC5/BC7`, `ETC2`, `ASTC 4x4/6x6`, `RGBA8`, `RG8`, scheme 0 or Zstd scheme 2).
