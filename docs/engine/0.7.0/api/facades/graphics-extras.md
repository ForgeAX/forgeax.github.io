# @forgeax/engine/graphics-extras

> ForgeAX Engine 0.7.0 · Tier: `game` · 42 exports

Pure-logic graphics-adjacent modules -- text glyph layout + mesh bake, tilemap bit encoding, and video playback -- for forgeax-engine (Tier 2.3 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/graphics-extras';
```

## Exports

### buildGlyphFamilyMeshAsset

- **Kind**: `function`
- **Signature**: `(layout: GlyphFamilyLayout, fontCount: number) => MeshAsset`

### buildGlyphMeshAsset

- **Kind**: `function`
- **Signature**: `(layout: GlyphLayoutResult) => MeshAsset`
- **Summary**: Build the MeshAsset POD (12-float stride) from a glyph layout.

### closeFrameSource

- **Kind**: `function`
- **Signature**: `(source: VideoFrame | ImageBitmap) => void`

### conservativeCubeAabb

- **Kind**: `function`
- **Signature**: `(radius: number) => Float32Array`
- **Summary**: Conservative cube AABB centered at the anchor with half-side = layout radius.

### createVideoFrameEndpoint

- **Kind**: `function`
- **Signature**: `(port: VideoFramePort) => VideoFrameEndpoint`
- **Summary**: Wrap the Worker end of a page `MessagePort`.

### createVideoFrameHost

- **Kind**: `function`
- **Signature**: `(port: VideoFramePort, options?: VideoFrameHostOptions) => VideoFrameHost`
- **Summary**: Serve an Engine Worker's video demand from the page.

### decodeTileBits

- **Kind**: `function`
- **Signature**: `(packed: number) => { readonly tileId: number; readonly flipH: boolean; readonly flipV: boolean; readonly flipDiagonal: boolean; readonly flipHex120: boolean; }`

### defaultVideoFrameCapture

- **Kind**: `function`
- **Signature**: `() => FrameCapture | undefined`

### DomVideoSourceOptions

- **Kind**: `interface`
- **Signature**: `interface DomVideoSourceOptions { document?; muted?; crossOrigin? }`

| Member | Required | Type |
|---|---|---|
| `document` | no | `Pick<Document, 'createElement'>` |
| `muted` | no | `boolean` |
| `crossOrigin` | no | `'' \| 'anonymous' \| 'use-credentials'` |

### DomVideoSourceProvider

- **Kind**: `interface`
- **Signature**: `interface DomVideoSourceProvider { element; release; dispose }`

| Member | Required | Type |
|---|---|---|
| `element` | yes | `(entity: EntityHandle, clip: AssetHandle<'video'>) => HTMLVideoElement \| undefined` |
| `release` | yes | `(entity: EntityHandle) => void` |
| `dispose` | yes | `() => void` |

### encodeTileBits

- **Kind**: `function`
- **Signature**: `(tileId: number, flipH: boolean, flipV: boolean, flipDiagonal: boolean, flipHex120: boolean) => number`

### GlyphFamilyLayout

- **Kind**: `interface`
- **Signature**: `interface GlyphFamilyLayout { runs; advance; ascent; descent }`

| Member | Required | Type |
|---|---|---|
| `runs` | yes | `readonly GlyphFontRun[]` |
| `advance` | yes | `number` |
| `ascent` | yes | `number` |
| `descent` | yes | `number` |

### GlyphFamilyLayoutOptions

- **Kind**: `interface`
- **Signature**: `interface GlyphFamilyLayoutOptions { scale; baseline?; alignment?; letterSpacing?; kerning? }`

| Member | Required | Type |
|---|---|---|
| `scale` | yes | `number` |
| `baseline` | no | `number` |
| `alignment` | no | `'left' \| 'center'` |
| `letterSpacing` | no | `number` |
| `kerning` | no | `readonly Readonly<Record<string, number>>[]` |

### GlyphFontRun

- **Kind**: `interface`
- **Signature**: `interface GlyphFontRun { fontIndex; indexOffset; indexCount; vertexCount }`

| Member | Required | Type |
|---|---|---|
| `fontIndex` | yes | `number` |
| `indexOffset` | yes | `number` |
| `indexCount` | yes | `number` |
| `vertexCount` | yes | `number` |

### GlyphLayoutResult

- **Kind**: `interface`
- **Signature**: `interface GlyphLayoutResult { attributes; indices; radius }`
- **Summary**: Layout output: per-glyph quad geometry + conservative sphere radius.

| Member | Required | Type |
|---|---|---|
| `attributes` | yes | `Readonly<Record<'position' \| 'normal' \| 'uv' \| 'tangent', Float32Array>>` |
| `indices` | yes | `Uint16Array \| Uint32Array` |
| `radius` | yes | `number` |

### installDomVideoSourceProvider

- **Kind**: `function`
- **Signature**: `(world: World, options?: DomVideoSourceOptions) => Result<DomVideoSourceProvider, VideoDomUnavailableError>`

### installWorkerVideoSourceProvider

- **Kind**: `function`
- **Signature**: `(world: World, endpoint: VideoFrameEndpoint, options?: WorkerVideoSourceOptions) => Result<WorkerVideoSourceProvider, VideoFrameBridgeError>`
- **Summary**: Install the Engine Worker `VideoSourceProvider`.

### isBrowserResolvableVideoUrl

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is string`

### isVideoFrameNotice

- **Kind**: `function`
- **Signature**: `(v: unknown) => v is VideoFrameNotice`

### isVideoFrameRequest

- **Kind**: `function`
- **Signature**: `(v: unknown) => v is VideoFrameRequest`

### layoutGlyphFamilyText

- **Kind**: `function`
- **Signature**: `(fonts: readonly FontAsset[], text: string, o: GlyphFamilyLayoutOptions) => ResultErr<{ code: "glyph-family-options-invalid"; expected: string; hint: string; }> | ResultErr<{ code: "glyph-family-glyp…`

### layoutGlyphText

- **Kind**: `function`
- **Signature**: `(font: FontAsset, text: string, fontSize: number) => GlyphLayoutResult`

### probeVideoHighPerfUpload

- **Kind**: `function`
- **Signature**: `(device: VideoCapabilityDevice | undefined) => boolean`

### tilesetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<TilesetAsset, "tileset">`
- **Summary**: Decode source atlas edges; AssetsRuntime owns complete admission validation.

### VIDEO_SOURCE_PROVIDER_KEY

- **Kind**: `resource`
- **Signature**: `Resource<VideoSourceProvider>`

### videoContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<VideoAsset, "video">`

### VideoDomUnavailableError

- **Kind**: `interface`
- **Signature**: `interface VideoDomUnavailableError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'video-dom-unavailable'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly realm: 'worker' \| 'non-browser' }` |

### videoFrameBridgeError

- **Kind**: `const`
- **Signature**: `(code: VideoFrameBridgeErrorCode, detail?: VideoFrameBridgeError["detail"]) => VideoFrameBridgeError`

### VideoFrameBridgeError

- **Kind**: `interface`
- **Signature**: `interface VideoFrameBridgeError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `VideoFrameBridgeErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly url?: string; readonly reason?: string }` |

### VideoFrameBridgeErrorCode

- **Kind**: `type`
- **Signature**: `type VideoFrameBridgeErrorCode = | 'video-autoplay-blocked' | 'video-load-failed' | 'video-frame-unsupported' | 'video-frame-capture-failed'`
- **Summary**: Expected bridge failures.

### VideoFrameConsumerStatus

- **Kind**: `interface`
- **Signature**: `interface VideoFrameConsumerStatus { id; hasFrame; received; dropped }`
- **Summary**: Observable bridge state for one consumer.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `hasFrame` | yes | `boolean` |
| `received` | yes | `number` |
| `dropped` | yes | `number` |

### VideoFrameEndpoint

- **Kind**: `interface`
- **Signature**: `interface VideoFrameEndpoint { send; claim; drop; nextId; close }`
- **Summary**: Worker end of one page port: id allocation and notice routing for every provider on it.

| Member | Required | Type |
|---|---|---|
| `send` | yes | `(request: VideoFrameRequest) => void` |
| `claim` | yes | `(id: number, sink: (notice: VideoFrameNotice) => void) => void` |
| `drop` | yes | `(id: number) => void` |
| `nextId` | yes | `() => number` |
| `close` | yes | `() => void` |

### VideoFrameHost

- **Kind**: `interface`
- **Signature**: `interface VideoFrameHost { resume; size; dispose }`

| Member | Required | Type |
|---|---|---|
| `resume` | yes | `() => void` |
| `size` | yes | `number` |
| `dispose` | yes | `() => void` |

### VideoFrameHostOptions

- **Kind**: `interface`
- **Signature**: `interface VideoFrameHostOptions { document?; muted?; crossOrigin?; gestureTarget?; capture?; requestAnimationFrame?; cancelAnimationFrame? }`

| Member | Required | Type |
|---|---|---|
| `document` | no | `Pick<Document, 'createElement'>` |
| `muted` | no | `boolean` |
| `crossOrigin` | no | `'' \| 'anonymous' \| 'use-credentials'` |
| `gestureTarget` | no | `Pick<EventTarget, 'addEventListener' \| 'removeEventListener'>` |
| `capture` | no | `FrameCapture` |
| `requestAnimationFrame` | no | `(callback: () => void) => number` |
| `cancelAnimationFrame` | no | `(handle: number) => void` |

### VideoFrameNotice

- **Kind**: `type`
- **Signature**: `type VideoFrameNotice = | { readonly kind: 'video-frame'; readonly id: number; readonly frame: VideoFrame | ImageBitmap; readonly timestamp: number; } | { readonly kind: 'video-status'; readonly id: …`

### VideoFramePort

- **Kind**: `interface`
- **Signature**: `interface VideoFramePort { postMessage; addEventListener; removeEventListener; start?; close }`

| Member | Required | Type |
|---|---|---|
| `postMessage` | yes | `(message: unknown, transfer?: Transferable[]) => void` |
| `addEventListener` | yes | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `removeEventListener` | yes | `(type: 'message', listener: (event: MessageEvent) => void) => void` |
| `start` | no | `() => void` |
| `close` | yes | `() => void` |

### VideoFrameRequest

- **Kind**: `type`
- **Signature**: `type VideoFrameRequest = | { readonly kind: 'video-open'; readonly id: number; readonly url: string; readonly playing: boolean; readonly loop: boolean; } | { readonly kind: 'video-state'; readonly id…`

### VideoPlayer

- **Kind**: `component`
- **Signature**: `Component<"VideoPlayer", { readonly clip: "asset<video>"; readonly playing: "bool"; readonly loop: "bool"; readonly currentTime: "f32"; }>`

### videoSourceExtent

- **Kind**: `function`
- **Signature**: `(source: HTMLVideoElement | VideoFrame) => { width: number; height: number; } | undefined`
- **Summary**: A video element can have dimensions before a decoded frame is available.

### VideoSourceProvider

- **Kind**: `interface`
- **Signature**: `interface VideoSourceProvider { getSource }`
- **Summary**: Host owns decoding and lifetime.

| Member | Required | Type |
|---|---|---|
| `getSource` | yes | `(entity: EntityHandle, clipHandle: AssetHandle<'video'>) => HTMLVideoElement \| VideoFrame \| undefined` |

### WorkerVideoSourceOptions

- **Kind**: `interface`
- **Signature**: `interface WorkerVideoSourceOptions { videoFrame? }`

| Member | Required | Type |
|---|---|---|
| `videoFrame` | no | `typeof VideoFrame` |

### WorkerVideoSourceProvider

- **Kind**: `interface`
- **Signature**: `interface WorkerVideoSourceProvider { status; resume; sync; release; dispose }`

| Member | Required | Type |
|---|---|---|
| `status` | yes | `(entity: EntityHandle, clip: AssetHandle<'video'>) => Result<VideoFrameConsumerStatus \| undefined, VideoFrameBrid…` |
| `resume` | yes | `() => void` |
| `sync` | yes | `() => void` |
| `release` | yes | `(entity: EntityHandle) => void` |
| `dispose` | yes | `() => void` |
