# @forgeax/engine/graphics-extras

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 42 个导出

Pure-logic graphics-adjacent modules -- text glyph layout + mesh bake, tilemap bit encoding, and video playback -- for forgeax-engine (Tier 2.3 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/graphics-extras';
```

## 导出符号

### buildGlyphFamilyMeshAsset

- **类型**: `function`
- **签名**: `(layout: GlyphFamilyLayout, fontCount: number) => MeshAsset`

### buildGlyphMeshAsset

- **类型**: `function`
- **签名**: `(layout: GlyphLayoutResult) => MeshAsset`
- **说明**: Build the MeshAsset POD (12-float stride) from a glyph layout.

### closeFrameSource

- **类型**: `function`
- **签名**: `(source: VideoFrame | ImageBitmap) => void`

### conservativeCubeAabb

- **类型**: `function`
- **签名**: `(radius: number) => Float32Array`
- **说明**: Conservative cube AABB centered at the anchor with half-side = layout radius.

### createVideoFrameEndpoint

- **类型**: `function`
- **签名**: `(port: VideoFramePort) => VideoFrameEndpoint`
- **说明**: Wrap the Worker end of a page `MessagePort`.

### createVideoFrameHost

- **类型**: `function`
- **签名**: `(port: VideoFramePort, options?: VideoFrameHostOptions) => VideoFrameHost`
- **说明**: Serve an Engine Worker's video demand from the page.

### decodeTileBits

- **类型**: `function`
- **签名**: `(packed: number) => { readonly tileId: number; readonly flipH: boolean; readonly flipV: boolean; readonly flipDiagonal: boolean; readonly flipHex120: boolean; }`

### defaultVideoFrameCapture

- **类型**: `function`
- **签名**: `() => FrameCapture | undefined`

### DomVideoSourceOptions

- **类型**: `interface`
- **签名**: `interface DomVideoSourceOptions { document?; muted?; crossOrigin? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `document` | 否 | `Pick<Document, 'createElement'>` |
| `muted` | 否 | `boolean` |
| `crossOrigin` | 否 | `'' \| 'anonymous' \| 'use-credentials'` |

### DomVideoSourceProvider

- **类型**: `interface`
- **签名**: `interface DomVideoSourceProvider { element; release; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `element` | 是 | `(entity: EntityHandle, clip: AssetHandle<'video'>) => HTMLVideoElement \| undefined` |
| `release` | 是 | `(entity: EntityHandle) => void` |
| `dispose` | 是 | `() => void` |

### encodeTileBits

- **类型**: `function`
- **签名**: `(tileId: number, flipH: boolean, flipV: boolean, flipDiagonal: boolean, flipHex120: boolean) => number`

### GlyphFamilyLayout

- **类型**: `interface`
- **签名**: `interface GlyphFamilyLayout { runs; advance; ascent; descent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runs` | 是 | `readonly GlyphFontRun[]` |
| `advance` | 是 | `number` |
| `ascent` | 是 | `number` |
| `descent` | 是 | `number` |

### GlyphFamilyLayoutOptions

- **类型**: `interface`
- **签名**: `interface GlyphFamilyLayoutOptions { scale; baseline?; alignment?; letterSpacing?; kerning? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scale` | 是 | `number` |
| `baseline` | 否 | `number` |
| `alignment` | 否 | `'left' \| 'center'` |
| `letterSpacing` | 否 | `number` |
| `kerning` | 否 | `readonly Readonly<Record<string, number>>[]` |

### GlyphFontRun

- **类型**: `interface`
- **签名**: `interface GlyphFontRun { fontIndex; indexOffset; indexCount; vertexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fontIndex` | 是 | `number` |
| `indexOffset` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |

### GlyphLayoutResult

- **类型**: `interface`
- **签名**: `interface GlyphLayoutResult { attributes; indices; radius }`
- **说明**: Layout output: per-glyph quad geometry + conservative sphere radius.

| 成员 | 必填 | 类型 |
|---|---|---|
| `attributes` | 是 | `Readonly<Record<'position' \| 'normal' \| 'uv' \| 'tangent', Float32Array>>` |
| `indices` | 是 | `Uint16Array \| Uint32Array` |
| `radius` | 是 | `number` |

### installDomVideoSourceProvider

- **类型**: `function`
- **签名**: `(world: World, options?: DomVideoSourceOptions) => Result<DomVideoSourceProvider, VideoDomUnavailableError>`

### installWorkerVideoSourceProvider

- **类型**: `function`
- **签名**: `(world: World, endpoint: VideoFrameEndpoint, options?: WorkerVideoSourceOptions) => Result<WorkerVideoSourceProvider, VideoFrameBridgeError>`
- **说明**: Install the Engine Worker `VideoSourceProvider`.

### isBrowserResolvableVideoUrl

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`

### isVideoFrameNotice

- **类型**: `function`
- **签名**: `(v: unknown) => v is VideoFrameNotice`

### isVideoFrameRequest

- **类型**: `function`
- **签名**: `(v: unknown) => v is VideoFrameRequest`

### layoutGlyphFamilyText

- **类型**: `function`
- **签名**: `(fonts: readonly FontAsset[], text: string, o: GlyphFamilyLayoutOptions) => ResultErr<{ code: "glyph-family-options-invalid"; expected: string; hint: string; }> | ResultErr<{ code: "glyph-family-glyp…`

### layoutGlyphText

- **类型**: `function`
- **签名**: `(font: FontAsset, text: string, fontSize: number) => GlyphLayoutResult`

### probeVideoHighPerfUpload

- **类型**: `function`
- **签名**: `(device: VideoCapabilityDevice | undefined) => boolean`

### tilesetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<TilesetAsset, "tileset">`
- **说明**: Decode source atlas edges; AssetsRuntime owns complete admission validation.

### VIDEO_SOURCE_PROVIDER_KEY

- **类型**: `resource`
- **签名**: `Resource<VideoSourceProvider>`

### videoContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<VideoAsset, "video">`

### VideoDomUnavailableError

- **类型**: `interface`
- **签名**: `interface VideoDomUnavailableError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'video-dom-unavailable'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly realm: 'worker' \| 'non-browser' }` |

### videoFrameBridgeError

- **类型**: `const`
- **签名**: `(code: VideoFrameBridgeErrorCode, detail?: VideoFrameBridgeError["detail"]) => VideoFrameBridgeError`

### VideoFrameBridgeError

- **类型**: `interface`
- **签名**: `interface VideoFrameBridgeError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `VideoFrameBridgeErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly url?: string; readonly reason?: string }` |

### VideoFrameBridgeErrorCode

- **类型**: `type`
- **签名**: `type VideoFrameBridgeErrorCode = | 'video-autoplay-blocked' | 'video-load-failed' | 'video-frame-unsupported' | 'video-frame-capture-failed'`
- **说明**: Expected bridge failures.

### VideoFrameConsumerStatus

- **类型**: `interface`
- **签名**: `interface VideoFrameConsumerStatus { id; hasFrame; received; dropped }`
- **说明**: Observable bridge state for one consumer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `hasFrame` | 是 | `boolean` |
| `received` | 是 | `number` |
| `dropped` | 是 | `number` |

### VideoFrameEndpoint

- **类型**: `interface`
- **签名**: `interface VideoFrameEndpoint { send; claim; drop; nextId; close }`
- **说明**: Worker end of one page port: id allocation and notice routing for every provider on it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `send` | 是 | `(request: VideoFrameRequest) => void` |
| `claim` | 是 | `(id: number, sink: (notice: VideoFrameNotice) => void) => void` |
| `drop` | 是 | `(id: number) => void` |
| `nextId` | 是 | `() => number` |
| `close` | 是 | `() => void` |

### VideoFrameHost

- **类型**: `interface`
- **签名**: `interface VideoFrameHost { resume; size; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `resume` | 是 | `() => void` |
| `size` | 是 | `number` |
| `dispose` | 是 | `() => void` |

### VideoFrameHostOptions

- **类型**: `interface`
- **签名**: `interface VideoFrameHostOptions { document?; muted?; crossOrigin?; gestureTarget?; capture?; requestAnimationFrame?; cancelAnimationFrame? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `document` | 否 | `Pick<Document, 'createElement'>` |
| `muted` | 否 | `boolean` |
| `crossOrigin` | 否 | `'' \| 'anonymous' \| 'use-credentials'` |
| `gestureTarget` | 否 | `Pick<EventTarget, 'addEventListener' \| 'removeEventListener'>` |
| `capture` | 否 | `FrameCapture` |
| `requestAnimationFrame` | 否 | `(callback: () => void) => number` |
| `cancelAnimationFrame` | 否 | `(handle: number) => void` |

### VideoFrameNotice

- **类型**: `type`
- **签名**: `type VideoFrameNotice = | { readonly kind: 'video-frame'; readonly id: number; readonly frame: VideoFrame | ImageBitmap; readonly timestamp: number; } | { readonly kind: 'video-status'; readonly id: …`

### VideoFramePort

- **类型**: `interface`
- **签名**: `interface VideoFramePort { postMessage; addEventListener; removeEventListener; start?; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `postMessage` | 是 | `(message: unknown, transfer?: Transferable[]) => void` |
| `addEventListener` | 是 | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `removeEventListener` | 是 | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `start` | 否 | `() => void` |
| `close` | 是 | `() => void` |

### VideoFrameRequest

- **类型**: `type`
- **签名**: `type VideoFrameRequest = | { readonly kind: 'video-open'; readonly id: number; readonly url: string; readonly playing: boolean; readonly loop: boolean; } | { readonly kind: 'video-state'; readonly id…`

### VideoPlayer

- **类型**: `component`
- **签名**: `Component<"VideoPlayer", { readonly clip: "asset<video>"; readonly playing: "bool"; readonly loop: "bool"; readonly currentTime: "f32"; }>`

### videoSourceExtent

- **类型**: `function`
- **签名**: `(source: HTMLVideoElement | VideoFrame) => { width: number; height: number; } | undefined`
- **说明**: A video element can have dimensions before a decoded frame is available.

### VideoSourceProvider

- **类型**: `interface`
- **签名**: `interface VideoSourceProvider { getSource }`
- **说明**: Host owns decoding and lifetime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `getSource` | 是 | `(entity: EntityHandle, clipHandle: AssetHandle<'video'>) => HTMLVideoElement \| VideoFrame \| undefined` |

### WorkerVideoSourceOptions

- **类型**: `interface`
- **签名**: `interface WorkerVideoSourceOptions { videoFrame? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `videoFrame` | 否 | `typeof VideoFrame` |

### WorkerVideoSourceProvider

- **类型**: `interface`
- **签名**: `interface WorkerVideoSourceProvider { status; resume; sync; release; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `(entity: EntityHandle, clip: AssetHandle<'video'>) => Result<VideoFrameConsumerStatus \| undefined, VideoFrameBrid…` |
| `resume` | 是 | `() => void` |
| `sync` | 是 | `() => void` |
| `release` | 是 | `(entity: EntityHandle) => void` |
| `dispose` | 是 | `() => void` |
