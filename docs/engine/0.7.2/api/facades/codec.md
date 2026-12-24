# @forgeax/engine/codec

> ForgeAX Engine 0.7.2 · Tier: `game` · 73 exports

Runtime-safe zstd decode + KTX2 container parse + build-time zstd encode for the forgeax asset pipeline.

```ts
import { ... } from '@forgeax/engine/codec';
```

## Exports

### BasisSourceInspection

- **Kind**: `interface`
- **Signature**: `interface BasisSourceInspection { colorSpace; profile; width; height; levelCount; imageCount }`

| Member | Required | Type |
|---|---|---|
| `colorSpace` | yes | `BasisSourceMeta['colorSpace']` |
| `profile` | yes | `'etc1s' \| 'uastc-ldr'` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `levelCount` | yes | `number` |
| `imageCount` | yes | `number` |

### BasisSourceMeta

- **Kind**: `interface`
- **Signature**: `interface BasisSourceMeta { colorSpace }`

| Member | Required | Type |
|---|---|---|
| `colorSpace` | yes | `'srgb' \| 'linear'` |

### BasisWasmHost

- **Kind**: `interface`
- **Signature**: `interface BasisWasmHost { readWasm; instantiate }`
- **Summary**: Instantiate the published transcoder with the complete imports its factory supplies.

| Member | Required | Type |
|---|---|---|
| `readWasm` | yes | `() => Promise<Uint8Array>` |
| `instantiate` | yes | `(imports: Readonly<Record<string, Readonly<Record<string, unknown>>>>) => Promise<{ readonly instance: { readonly exports: Record<str…` |

### codecError

- **Kind**: `function`
- **Signature**: `<C extends CodecErrorCode>(code: C, detail: CodecErrorDetails[C]) => CodecErrorFor<C>`
- **Summary**: Error factory — produces a full CodecError object for the given code + detail.

### CodecError

- **Kind**: `type`
- **Signature**: `type CodecError = { [C in CodecErrorCode]: { readonly ok: false; readonly error: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: CodecErrorDetails[C]; }; }; }[C…`
- **Summary**: Structured codec error with executable hint + per-code narrowed detail.

### CodecErrorCode

- **Kind**: `type`
- **Signature**: `type CodecErrorCode = keyof CodecErrorDetails`
- **Summary**: Order-locked closed union of codec error codes.

### CodecOk

- **Kind**: `interface`
- **Signature**: `interface CodecOk { ok; value }`
- **Summary**: Success branch of a Result<T, CodecError>.

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `true` |
| `value` | yes | `T` |

### CodecResult

- **Kind**: `type`
- **Signature**: `type CodecResult = CodecOk<T> | CodecError`
- **Summary**: Result type for codec operations — discriminated union on `.ok`.

### compileBasisTranscoderWasm

- **Kind**: `function`
- **Signature**: `() => Promise<WebAssembly.Module | undefined>`
- **Summary**: The transcoder WASM compiled once per realm, or `undefined` where the Host loads it another way.

### compiledBasisHost

- **Kind**: `function`
- **Signature**: `(module: WebAssembly.Module) => BasisWasmHost`
- **Summary**: A Host that instantiates an already compiled transcoder module.

### copyRetainedZstdBytes

- **Kind**: `function`
- **Signature**: `(source: Uint8Array, copy: Uint8Array, offset?: number) => void`
- **Summary**: Carry provenance to an exact independent copy or member window.

### decodeBc5ToRg8

- **Kind**: `function`
- **Signature**: `(blocks: Uint8Array, width: number, height: number) => Uint8Array`
- **Summary**: Decode one BC5 level into tight RG8 texels (two BC4 channel blocks per 4x4 block).

### decodeDocumentText

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => Promise<CodecResult<string>>`
- **Summary**: Text of a delivered document stored as UTF-8 or as one zstd frame.

### decompressRetainedZstd

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, options?: DecompressZstdOptions) => Promise<CodecResult<Uint8Array>>`
- **Summary**: Decode and retain the already-compressed delivery frame.

### decompressZstd

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, options?: DecompressZstdOptions) => Promise<CodecResult<Uint8Array>>`

### DecompressZstdOptions

- **Kind**: `interface`
- **Signature**: `interface DecompressZstdOptions { maxOutputBytes? }`

| Member | Required | Type |
|---|---|---|
| `maxOutputBytes` | no | `number` |

### DEFAULT_MAX_TRANSCODE_OUTPUT_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Default upper bound for one transcoded texture output buffer (256 MiB).

### DEFAULT_MAX_ZSTD_OUTPUT_BYTES

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Default upper bound for one decoded Zstd payload (256 MiB).

### DracoTypedArrayName

- **Kind**: `type`
- **Signature**: `type DracoTypedArrayName = | 'Float32Array' | 'Int8Array' | 'Uint8Array' | 'Int16Array' | 'Uint16Array' | 'Int32Array' | 'Uint32Array'`

### getNativeBasisTranscoder

- **Kind**: `function`
- **Signature**: `() => NativeBasisTranscoderBackend | undefined`

### getNativeCodecHost

- **Kind**: `function`
- **Signature**: `() => NativeCodecHost | undefined`
- **Summary**: Returns the active native codec host, preferring an explicitly registered host and otherwise auto-adapting Layer 2 C-ABI bindings (`globalThis.__forgeaxNative`) when running inside `forgeax-v8-host`.

### hasNativeBasisTranscoder

- **Kind**: `function`
- **Signature**: `() => boolean`

### hasNativeCodecHost

- **Kind**: `function`
- **Signature**: `() => boolean`

### initBasisTranscoder

- **Kind**: `function`
- **Signature**: `(host?: BasisWasmHost) => Promise<BasisTranscoderModule>`
- **Summary**: Lazy-init the Basis transcoder WASM module (D-10 main-thread singleton).

### inspectBasisSource

- **Kind**: `function`
- **Signature**: `(file: BasisFile, meta: Partial<BasisSourceMeta>, profile: BasisSourceInspection["profile"]) => CodecResult<BasisSourceInspection>`
- **Summary**: Inspect a raw Basis source without inferring color from the binary payload.

### inspectKtx2Native

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed) => CodecResult<Ktx2NativeInspection>`
- **Summary**: Validate a non-Basis RG8 / BC5 KTX2 without touching level payloads beyond their declared lengths.

### KTX2_IDENTIFIER

- **Kind**: `const`
- **Signature**: `Uint8Array<ArrayBuffer>`
- **Summary**: KTX2 2.0 identifier magic (12 bytes per spec section 1).

### ktx2Bc5SourceMismatch

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, declared: { readonly width: number; readonly height: number; readonly levelCount: number; }) => string | undefined`
- **Summary**: Admit encoded KTX2 bytes declared as a BC5 TextureAsset source: the container must be a valid linear BC5 payload whose shape and complete mip count equal the declared metadata.

### ktx2ChannelLanes

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed) => { readonly channels: TranscodeChannels; readonly lanes: readonly number[]; }`
- **Summary**: Project the DFD sample channel ids into the transcode channel arm and the RGBA decode lanes that carry each channel (KTX 2.0 section 3.10.2).

### ktx2ColorSpace

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed) => "srgb" | "linear" | undefined`
- **Summary**: Project the KTX2 DFD transfer function into the engine texture color contract.

### ktx2IsNative

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed) => boolean`
- **Summary**: True for a payload that is not Basis: Basis is vkFormat 0, or ASTC 4x4 SFLOAT for UASTC HDR.

### ktx2LevelsToRGBA

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed, level?: number) => Promise<CodecResult<Uint8Array>>`

### ktx2NativeFormat

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed) => Ktx2NativeFormat | undefined`
- **Summary**: The non-Basis format of `parsed`, or `undefined` for Basis (vkFormat 0) and others.

### Ktx2NativeFormat

- **Kind**: `type`
- **Signature**: `type Ktx2NativeFormat = 'rg8unorm' | 'bc5-rg-unorm'`
- **Summary**: GPU format of an admitted non-Basis KTX2 payload, keyed by its vkFormat.

### Ktx2NativeInspection

- **Kind**: `interface`
- **Signature**: `interface Ktx2NativeInspection { format; width; height; levelCount }`
- **Summary**: Shape facts of an admitted non-Basis KTX2 payload.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `Ktx2NativeFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `levelCount` | yes | `number` |

### Ktx2NativeRejection

- **Kind**: `type`
- **Signature**: `type Ktx2NativeRejection = | 'format' | 'srgb-transfer' | 'transfer-function' | 'shape' | 'scheme' | 'level-length'`
- **Summary**: Why a non-Basis KTX2 payload is outside the admitted RG8 / BC5 normal-map contract.

### ktx2NativeTexture

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed, target?: GPUTextureFormat) => Promise<CodecResult<TranscodedTexture>>`
- **Summary**: Unwrap every level of an admitted RG8 / BC5 KTX2 (base level first), Zstd levels included.

### Ktx2Parsed

- **Kind**: `interface`
- **Signature**: `interface Ktx2Parsed { header; index; levelIndex; dfd; kvEntries; sgd; rawBytes }`
- **Summary**: Fully parsed KTX2 container structure (five parts per AC-03).

| Member | Required | Type |
|---|---|---|
| `header` | yes | `Ktx2Header` |
| `index` | yes | `Ktx2Index` |
| `levelIndex` | yes | `readonly Ktx2LevelEntry[]` |
| `dfd` | yes | `Ktx2Dfd \| null` |
| `kvEntries` | yes | `readonly Ktx2KvEntry[]` |
| `sgd` | yes | `Uint8Array \| null` |
| `rawBytes` | yes | `Uint8Array` |

### ktx2PrecompressedFormat

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed) => Ktx2PrecompressedFormat | undefined`

### Ktx2PrecompressedFormat

- **Kind**: `type`
- **Signature**: `type Ktx2PrecompressedFormat = | 'rg8unorm' | 'rgba8unorm' | 'rgba8unorm-srgb' | 'bc1-rgba-unorm' | 'bc1-rgba-unorm-srgb' | 'bc2-rgba-unorm' | 'bc2-rgba-unorm-srgb' | 'bc3-rgba-unorm' | 'bc3-rgba-uno…`

### MeshoptDecodeFilter

- **Kind**: `type`
- **Signature**: `type MeshoptDecodeFilter = 'NONE' | 'OCTAHEDRAL' | 'QUATERNION' | 'EXPONENTIAL'`

### MeshoptDecodeMode

- **Kind**: `type`
- **Signature**: `type MeshoptDecodeMode = 'ATTRIBUTES' | 'TRIANGLES' | 'INDICES'`

### NativeBasisTranscoderBackend

- **Kind**: `interface`
- **Signature**: `interface NativeBasisTranscoderBackend { transcodeKtx2Async }`

| Member | Required | Type |
|---|---|---|
| `transcodeKtx2Async` | yes | `(bytes: Uint8Array, targetFormat: GPUTextureFormat) => Promise<NativeKtx2TranscodeResult>` |

### NativeCodecHost

- **Kind**: `interface`
- **Signature**: `interface NativeCodecHost { unpackNativeKtx2Async?; decompressZstdSync?; decompressZstdAsync?; decodeMeshoptBufferSync?; decodeMeshoptBufferAsync?; decodeDracoAsync? }`
- **Summary**: Unified native codec host bridge (Layer 1/2 C-ABI or Phase 1 N-API).

| Member | Required | Type |
|---|---|---|
| `unpackNativeKtx2Async` | no | `(bytes: Uint8Array) => Promise<NativeKtx2TranscodeResult>` |
| `decompressZstdSync` | no | `(bytes: Uint8Array) => Uint8Array` |
| `decompressZstdAsync` | no | `(bytes: Uint8Array) => Promise<Uint8Array>` |
| `decodeMeshoptBufferSync` | no | `( count: number, stride: number, source: Uint8Array, mode: MeshoptDecodeMode, filter?: MeshoptDecod…` |
| `decodeMeshoptBufferAsync` | no | `( count: number, stride: number, source: Uint8Array, mode: MeshoptDecodeMode, filter?: MeshoptDecod…` |
| `decodeDracoAsync` | no | `( bytes: Uint8Array, configJson?: string, ) => Promise<NativeDracoDecodeResult>` |

### NativeDracoAttribute

- **Kind**: `interface`
- **Signature**: `interface NativeDracoAttribute { name; itemSize; arrayType; normalized; byteOffset; byteLength }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `itemSize` | yes | `number` |
| `arrayType` | yes | `DracoTypedArrayName \| string` |
| `normalized` | yes | `boolean` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### NativeDracoDecodeResult

- **Kind**: `interface`
- **Signature**: `interface NativeDracoDecodeResult { numPoints; index; attributes; data }`

| Member | Required | Type |
|---|---|---|
| `numPoints` | yes | `number` |
| `index` | yes | `NativeDracoIndex \| null` |
| `attributes` | yes | `readonly NativeDracoAttribute[]` |
| `data` | yes | `Uint8Array` |

### NativeDracoIndex

- **Kind**: `interface`
- **Signature**: `interface NativeDracoIndex { count; arrayType; byteOffset; byteLength }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `arrayType` | yes | `'Uint16Array' \| 'Uint32Array' \| string` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### NativeKtx2TranscodeResult

- **Kind**: `interface`
- **Signature**: `interface NativeKtx2TranscodeResult { format; width; height; isSrgb; hasAlpha; levels; data }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `isSrgb` | yes | `boolean` |
| `hasAlpha` | yes | `boolean` |
| `levels` | yes | `readonly PackedTextureLevel[]` |
| `data` | yes | `Uint8Array` |

### PackedTextureLevel

- **Kind**: `interface`
- **Signature**: `interface PackedTextureLevel { width; height; byteLength }`
- **Summary**: One level of a packed texture; levels follow each other base first.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `byteLength` | yes | `number` |

### PackedTranscodedTexture

- **Kind**: `interface`
- **Signature**: `interface PackedTranscodedTexture { format; width; height; levels; data }`
- **Summary**: A transcoded texture whose levels share one contiguous buffer.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `levels` | yes | `readonly PackedTextureLevel[]` |
| `data` | yes | `Uint8Array` |

### packTranscodedTexture

- **Kind**: `function`
- **Signature**: `(texture: TranscodedTexture) => PackedTranscodedTexture`
- **Summary**: Concatenate per-level output into one buffer.

### parseKtx2

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => CodecResult<Ktx2Parsed>`

### prepareRetainedZstdDecoder

- **Kind**: `function`
- **Signature**: `(options?: DecompressZstdOptions) => Promise<(bytes: Uint8Array) => CodecResult<Uint8Array>>`
- **Summary**: Initialize once before a synchronous consumer selects an embedded compressed record.

### registerNativeBasisTranscoder

- **Kind**: `function`
- **Signature**: `(backend: NativeBasisTranscoderBackend | undefined) => void`

### registerNativeCodecHost

- **Kind**: `function`
- **Signature**: `(host: NativeCodecHost | undefined) => void`

### retainedZstdBytes

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => RetainedZstdBytes | undefined`
- **Summary**: Private transport provenance, not proof of an artifact's digest or ABI.

### RetainedZstdBytes

- **Kind**: `interface`
- **Signature**: `interface RetainedZstdBytes { byteLength; storedByteLength; storageIdentity; read }`
- **Summary**: A verified transport can retain compressed storage without pinning decoded output.

| Member | Required | Type |
|---|---|---|
| `byteLength` | yes | `number` |
| `storedByteLength` | yes | `number` |
| `storageIdentity` | yes | `object` |
| `read` | yes | `() => Uint8Array` |

### selectTranscodeTarget

- **Kind**: `function`
- **Signature**: `(source: TranscodeSource, caps: TranscodeCaps) => TranscodeTargetFormat`

### TextureTranscodeRequest

- **Kind**: `interface`
- **Signature**: `interface TextureTranscodeRequest { encoding; data; target }`

| Member | Required | Type |
|---|---|---|
| `encoding` | yes | `'basis' \| 'ktx2'` |
| `data` | yes | `Uint8Array` |
| `target` | yes | `GPUTextureFormat` |

### textureTranscodeTask

- **Kind**: `const`
- **Signature**: `TaskModule<TextureTranscodeRequest, CodecResult<PackedTranscodedTexture>, WebAssembly.Module>`

### transcodeBasis

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, targetFormat: GPUTextureFormat, checkpoint?: TranscodeCheckpoint) => Promise<CodecResult<TranscodedTexture>>`
- **Summary**: Transcode a raw `.basis` file; source color remains a Meta author fact.

### TranscodeCaps

- **Kind**: `interface`
- **Signature**: `interface TranscodeCaps { bc; etc2; astc }`
- **Summary**: Device texture-compression capabilities the transcode target selector reads.

| Member | Required | Type |
|---|---|---|
| `bc` | yes | `boolean` |
| `etc2` | yes | `boolean` |
| `astc` | yes | `boolean` |

### TranscodeChannels

- **Kind**: `type`
- **Signature**: `type TranscodeChannels = 'rgba' | 'rg' | 'r'`
- **Summary**: Which channels the source carries, deciding the LDR arm (data vs color).

### TranscodeCheckpoint

- **Kind**: `interface`
- **Signature**: `interface TranscodeCheckpoint { aborted; yield }`
- **Summary**: Cooperative checkpoint offered between levels.

| Member | Required | Type |
|---|---|---|
| `aborted` | yes | `boolean` |
| `yield` | yes | `() => Promise<void>` |

### TranscodedMip

- **Kind**: `interface`
- **Signature**: `interface TranscodedMip { level; width; height; data }`
- **Summary**: One transcoded mip level (mip-major output).

| Member | Required | Type |
|---|---|---|
| `level` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Uint8Array` |

### TranscodedTexture

- **Kind**: `interface`
- **Signature**: `interface TranscodedTexture { format; width; height; mips }`
- **Summary**: Result of transcoding a KTX2 container into a target GPU format.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `GPUTextureFormat` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `mips` | yes | `readonly TranscodedMip[]` |

### transcodeKtx2

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed, targetFormat: GPUTextureFormat) => Promise<CodecResult<TranscodedTexture>>`

### transcodeKtx2Packed

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed, targetFormat: GPUTextureFormat, checkpoint?: TranscodeCheckpoint) => Promise<CodecResult<PackedTranscodedTexture>>`

### TranscodeModel

- **Kind**: `type`
- **Signature**: `type TranscodeModel = 'etc1s' | 'uastc-ldr' | 'uastc-hdr'`
- **Summary**: The DFD-derived source encoding of the Basis payload (D-3 delivery encodings).

### TranscodeSource

- **Kind**: `interface`
- **Signature**: `interface TranscodeSource { model; srgb; channels; hasAlpha? }`
- **Summary**: Source descriptor for target selection; all fields DFD-derived upstream.

| Member | Required | Type |
|---|---|---|
| `model` | yes | `TranscodeModel` |
| `srgb` | yes | `boolean` |
| `channels` | yes | `TranscodeChannels` |
| `hasAlpha` | no | `boolean` |

### TranscodeTargetFormat

- **Kind**: `type`
- **Signature**: `type TranscodeTargetFormat = keyof typeof TRANSCODE_TARGETS`

### transcodeTexturePacked

- **Kind**: `function`
- **Signature**: `(request: TextureTranscodeRequest, checkpoint?: TranscodeCheckpoint) => Promise<CodecResult<PackedTranscodedTexture>>`
- **Summary**: Derive `request.target` from encoded Basis or KTX2 bytes, levels packed base first.

### unpackKtx2Precompressed

- **Kind**: `function`
- **Signature**: `(parsed: Ktx2Parsed) => Promise<CodecResult<TranscodedTexture>>`
- **Summary**: Unpack any non-Basis pre-compressed or uncompressed KTX2 container (`BC1/BC2/BC3/BC4/BC5/BC7`, `ETC2`, `ASTC 4x4/6x6`, `RGBA8`, `RG8`, scheme 0 or Zstd scheme 2).
