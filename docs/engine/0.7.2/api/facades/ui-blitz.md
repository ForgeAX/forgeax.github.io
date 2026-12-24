# @forgeax/engine/ui-blitz

> ForgeAX Engine 0.7.2 · Tier: `game` · 44 exports

Persistent Blitz HTML/CSS binding and standard DOM facade for native hosts.

```ts
import { ... } from '@forgeax/engine/ui-blitz';
```

## Exports

### BlitzCanvasLayer

- **Kind**: `interface`
- **Signature**: `interface BlitzCanvasLayer { texId; x; y; width; height; borderRadius; viewportRect; compositedInNativeUi? }`

| Member | Required | Type |
|---|---|---|
| `texId` | yes | `number` |
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `borderRadius` | yes | `number` |
| `viewportRect` | yes | `readonly [number, number, number, number]` |
| `compositedInNativeUi` | no | `boolean` |

### BlitzDesktopInput

- **Kind**: `interface`
- **Signature**: `interface BlitzDesktopInput { composition; focusedTextArea }`
- **Summary**: Text composition handled by an operating system desktop IME.

| Member | Required | Type |
|---|---|---|
| `composition` | yes | `(event: { readonly kind: 'preedit' \| 'commit' \| 'cancel'; readonly text?: string…) => void` |
| `focusedTextArea` | yes | `() => readonly [number, number, number, number] \| null` |

### BlitzUi

- **Kind**: `interface`
- **Signature**: `interface BlitzUi { document; customElements; ResizeObserver; Path2D; input; loadResources; setCanvasTexture; addFont, … (+14) }`

| Member | Required | Type |
|---|---|---|
| `document` | yes | `Document` |
| `customElements` | yes | `BlitzDocument['customElements']` |
| `ResizeObserver` | yes | `typeof ResizeObserver` |
| `Path2D` | yes | `typeof NativePath2D` |
| `input` | yes | `BlitzDesktopInput` |
| `loadResources` | yes | `() => Promise<void>` |
| `setCanvasTexture` | yes | `(element: Element, texture: { id: number; width: number; height: number; dynamic…) => void` |
| `addFont` | yes | `(bytes: Uint8Array, familyName?: string) => void` |
| `paint` | yes | `(timeMs: number) => Uint8Array \| null` |
| `paintIntoKernel` | yes | `(timeMs: number, kernel: unknown, texId: number, revision: number, backdrop?: bo…) => boolean` |
| `syncPromotedCanvases` | yes | `(kernel: unknown, allocateTexture: (width: number, height: number) => number, de…) => readonly BlitzCanvasLayer[]` |
| `paintBackend` | yes | `() => string` |
| `isCompositorActive` | no | `() => boolean` |
| `setCompositorEnabled` | no | `(enabled: boolean) => void` |
| `paintProfile` | no | `() => { readonly resolveUs: number; readonly paintSceneUs: number…` |
| `paintGpu` | yes | `(timeMs: number) => UiGpuFrame \| null` |
| `resize` | yes | `(width: number, height: number, pixelRatio?: number) => void` |
| `setReducedMotion` | yes | `(reduce: boolean) => void` |
| `setSafeAreaInsets` | yes | `(insets: UiSafeAreaInsets) => void` |
| `elementFromPoint` | yes | `(x: number, y: number) => Element \| null` |
| `getComputedStyle` | yes | `(element: Element) => Pick<CSSStyleDeclaration, 'getPropertyValue'>` |
| `dispose` | yes | `() => void` |

### BlitzUiInput

- **Kind**: `interface`
- **Signature**: `interface BlitzUiInput { pointer; wheel; key; text; commitText; confirm; cancel; focusedText, … (+3) }`
- **Summary**: Native providers supply facts; the document owns defaults, focus, values and validation.

| Member | Required | Type |
|---|---|---|
| `pointer` | yes | `(event: UiPointerInput) => boolean` |
| `wheel` | yes | `(event: UiWheelInput) => boolean` |
| `key` | yes | `(event: UiKeyInput) => boolean` |
| `text` | yes | `(value: string) => void` |
| `commitText` | yes | `() => void` |
| `confirm` | yes | `() => void` |
| `cancel` | yes | `(options?: { readonly preserveFocus?: boolean; readonly silent?: boolean }) => void` |
| `focusedText` | yes | `() => UiTextEditor \| null` |
| `subscribeFocus` | yes | `(listener: () => void) => () => void` |
| `subscribeTextEdit` | yes | `(listener: () => void) => () => void` |
| `ownsInput` | yes | `() => boolean` |

### BlitzUiOptions

- **Kind**: `interface`
- **Signature**: `interface BlitzUiOptions { wasm?; native?; nativeCanvas?; portableCheck?; html; width; height; pixelRatio?, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `wasm` | no | `UiWasmHost` |
| `native` | no | `NativeUiDocumentBinding` |
| `nativeCanvas` | no | `NativeCanvas2DConstructor` |
| `portableCheck` | no | `boolean` |
| `html` | yes | `string` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `pixelRatio` | no | `number` |
| `reducedMotion` | no | `boolean` |
| `font` | no | `Uint8Array` |
| `fontFamily` | no | `string` |
| `resources` | no | `UiResources` |
| `onError` | yes | `(error: unknown) => void` |
| `signal` | no | `AbortSignal` |

### bumpCanvasMeasureTextFontEpoch

- **Kind**: `function`
- **Signature**: `() => void`
- **Summary**: Invalidates all Canvas2D `measureText` caches after a custom font is registered.

### clearDecodedImageCanvasCache

- **Kind**: `function`
- **Signature**: `() => void`
- **Summary**: Releases all cached Rust Canvas2D image-draw backings (used in tests and memory pressure trims).

### createBlitzUi

- **Kind**: `function`
- **Signature**: `(options: BlitzUiOptions) => Promise<BlitzUi>`
- **Summary**: A document-local standard subset; it never replaces browser globals.

### createNativeCanvas

- **Kind**: `function`
- **Signature**: `(Ctor: NativeCanvas2DConstructor, width?: number, height?: number) => NativeOffscreenCanvas`

### createNativeDOMMatrix2D

- **Kind**: `function`
- **Signature**: `(a: number, b: number, c: number, d: number, e: number, f: number) => NativeDOMMatrix2D`

### createNativeImage

- **Kind**: `function`
- **Signature**: `(load: (source: string) => Promise<NativeImagePixels>) => new (width?: number, height?: number) => NativeImageElement`
- **Summary**: Creates an image constructor backed by the host's resource reader and decoder.

### createSessionHistory

- **Kind**: `function`
- **Signature**: `(url: string, onTraverse: (state: unknown) => void) => { history: { readonly length: number; readonly state: unknown; pushState(state: unknown, _title: string, url?: string | URL | null): void; repla…`
- **Summary**: Same-document session entries for a native window with a single document.

### ensureGlobalPath2D

- **Kind**: `function`
- **Signature**: `() => typeof NativePath2D`
- **Summary**: Installs `NativePath2D` as `globalThis.Path2D` when running in a native (non-browser) runtime where `Path2D` is not already provided by the host.

### escapeCssIdentifier

- **Kind**: `function`
- **Signature**: `(value: string) => string`

### gpuShaders

- **Kind**: `const`
- **Signature**: `Readonly<Record<"filter" | "copy" | "blend" | "strip" | "clear", string>>`

### NATIVE_CANVAS_HANDLE

- **Kind**: `const`
- **Signature**: `typeof NATIVE_CANVAS_HANDLE`

### NativeCanvas2DConstructor

- **Kind**: `interface`
- **Signature**: `interface NativeCanvas2DConstructor {  }`

### NativeCanvas2DHandle

- **Kind**: `interface`
- **Signature**: `interface NativeCanvas2DHandle { width; height; revision; resize; dispose?; save; restore; setTransform, … (+50) }`

### NativeCanvasGradient

- **Kind**: `class`
- **Signature**: `class NativeCanvasGradient { addColorStop() }`

### NativeCanvasRenderingContext2D

- **Kind**: `class`
- **Signature**: `class NativeCanvasRenderingContext2D { flushStyles(), setLineDash(), getLineDash(), save(), restore(), getTransform(), applyTransformValues(), setTransform() }`

### NativeDOMMatrix2D

- **Kind**: `interface`
- **Signature**: `interface NativeDOMMatrix2D { a; b; c; d; e; f; m11; m12, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `a` | yes | `number` |
| `b` | yes | `number` |
| `c` | yes | `number` |
| `d` | yes | `number` |
| `e` | yes | `number` |
| `f` | yes | `number` |
| `m11` | yes | `number` |
| `m12` | yes | `number` |
| `m21` | yes | `number` |
| `m22` | yes | `number` |
| `m41` | yes | `number` |
| `m42` | yes | `number` |
| `is2D` | yes | `true` |
| `isIdentity` | yes | `boolean` |

### NativeImageData

- **Kind**: `interface`
- **Signature**: `interface NativeImageData { width; height; data }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Uint8ClampedArray` |

### NativeImagePixels

- **Kind**: `interface`
- **Signature**: `interface NativeImagePixels { width; height; data }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Uint8Array` |

### NativeOffscreenCanvas

- **Kind**: `interface`
- **Signature**: `interface NativeOffscreenCanvas { width; height; [NATIVE_CANVAS_HANDLE]; getContext; getContext }`

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `[NATIVE_CANVAS_HANDLE]` | yes | `NativeCanvas2DHandle` |
| `getContext` | yes | `(kind: '2d', opts?: unknown) => NativeCanvasRenderingContext2D \| null` |
| `getContext` | yes | `(kind: string, opts?: unknown) => NativeCanvasRenderingContext2D \| null` |

### NativePath2D

- **Kind**: `class`
- **Signature**: `class NativePath2D { addPath(), closePath(), moveTo(), lineTo(), quadraticCurveTo(), bezierCurveTo(), rect(), roundRect() }`

### NativeUiDocumentBinding

- **Kind**: `interface`
- **Signature**: `interface NativeUiDocumentBinding { with_resources }`

| Member | Required | Type |
|---|---|---|
| `with_resources` | yes | `(html: string, width: number, height: number, scale: number, font: Uint8Array, f…) => unknown` |

### Path2DTarget

- **Kind**: `interface`
- **Signature**: `interface Path2DTarget { save; restore; transform; closePath; moveTo; lineTo; quadraticCurveTo; bezierCurveTo, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `save` | yes | `() => void` |
| `restore` | yes | `() => void` |
| `transform` | yes | `(a: number, b: number, c: number, d: number, e: number, f: number) => void` |
| `closePath` | yes | `() => void` |
| `moveTo` | yes | `(x: number, y: number) => void` |
| `lineTo` | yes | `(x: number, y: number) => void` |
| `quadraticCurveTo` | yes | `(cpx: number, cpy: number, x: number, y: number) => void` |
| `bezierCurveTo` | yes | `(cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number) => void` |
| `rect` | yes | `(x: number, y: number, w: number, h: number) => void` |
| `roundRect` | yes | `(x: number, y: number, w: number, h: number, radius: number) => void` |
| `arc` | yes | `(cx: number, cy: number, radius: number, start: number, end: number, ccw: boolean) => void` |
| `ellipse` | yes | `(cx: number, cy: number, rx: number, ry: number, rotation: number, start: number…) => void` |
| `arcTo` | yes | `(x1: number, y1: number, x2: number, y2: number, radius: number) => void` |

### UiComment

- **Kind**: `class`
- **Signature**: `class UiComment { setCommentParent(), cloneNode(), remove() }`

### UiDomError

- **Kind**: `class`
- **Signature**: `class UiDomError`

### UiElement

- **Kind**: `class`
- **Signature**: `class UiElement { getClassTokens(), commitClassTokens(), clearReplacedImportantStyle(), restoreIfImportantReplacementRejected(), bumpStyleMutationEpoch(), recordStyleCacheWrite(), setStyleFast(), getStyleFast() }`

### UiEvent

- **Kind**: `class`
- **Signature**: `class UiEvent { preventDefault(), stopPropagation(), stopImmediatePropagation(), composedPath() }`

### UiKeyInput

- **Kind**: `interface`
- **Signature**: `interface UiKeyInput { type; key; code?; repeat?; shiftKey?; ctrlKey?; altKey?; metaKey?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'keydown' \| 'keyup'` |
| `key` | yes | `string` |
| `code` | no | `string` |
| `repeat` | no | `boolean` |
| `shiftKey` | no | `boolean` |
| `ctrlKey` | no | `boolean` |
| `altKey` | no | `boolean` |
| `metaKey` | no | `boolean` |
| `nativeText` | no | `{ readonly text?: string }` |

### UiNode

- **Kind**: `class`
- **Signature**: `class UiNode { bumpSubtreeStructEpoch(), clearAncestorTextCaches(), setCachedParentId(), invalidateLeafTextState(), clearLocalTextCache(), read(), primeNodeType(), checkPortableTextContent() }`

### UiNodeFilter

- **Kind**: `const`
- **Signature**: `{ readonly FILTER_ACCEPT: 1; readonly FILTER_REJECT: 2; readonly FILTER_SKIP: 3; readonly SHOW_ALL: 4294967295; readonly SHOW_ELEMENT: 1; readonly SHOW_TEXT: 4; readonly SHOW_COMMENT: 128; readonly S…`

### UiPointerInput

- **Kind**: `interface`
- **Signature**: `interface UiPointerInput { phase; pointerId; x; y; pointerType?; pressure? }`
- **Summary**: Logical viewport coordinates, independent of the display drawing-buffer scale.

| Member | Required | Type |
|---|---|---|
| `phase` | yes | `'down' \| 'move' \| 'up' \| 'cancel'` |
| `pointerId` | yes | `number` |
| `x` | yes | `number` |
| `y` | yes | `number` |
| `pointerType` | no | `'touch' \| 'mouse' \| 'pen'` |
| `pressure` | no | `number` |

### UiResourceError

- **Kind**: `class`
- **Signature**: `class UiResourceError`

### UiResources

- **Kind**: `interface`
- **Signature**: `interface UiResources { baseUrl; read }`
- **Summary**: The host owns transport and package policy; Blitz owns URL discovery and decoding.

| Member | Required | Type |
|---|---|---|
| `baseUrl` | yes | `string` |
| `read` | yes | `(url: string, signal: AbortSignal) => Promise<Uint8Array>` |

### UiSafeAreaInsets

- **Kind**: `interface`
- **Signature**: `interface UiSafeAreaInsets { top; right; bottom; left }`

| Member | Required | Type |
|---|---|---|
| `top` | yes | `number` |
| `right` | yes | `number` |
| `bottom` | yes | `number` |
| `left` | yes | `number` |

### UiShadowRoot

- **Kind**: `class`
- **Signature**: `class UiShadowRoot { setCachedHostId(), elementFromPoint() }`

### UiStyleSheet

- **Kind**: `class`
- **Signature**: `class UiStyleSheet { replaceSync(), adopt() }`
- **Summary**: Constructed sheets share their CSS with each document or shadow root that adopts them.

### UiTextEditor

- **Kind**: `interface`
- **Signature**: `interface UiTextEditor { value; type; multiline; maxLength }`

| Member | Required | Type |
|---|---|---|
| `value` | yes | `string` |
| `type` | yes | `string` |
| `multiline` | yes | `boolean` |
| `maxLength` | yes | `number` |

### UiWasmHost

- **Kind**: `interface`
- **Signature**: `interface UiWasmHost { readWasm; instantiate }`
- **Summary**: One immutable module per realm.

| Member | Required | Type |
|---|---|---|
| `readWasm` | yes | `() => Promise<Uint8Array>` |
| `instantiate` | yes | `(imports: Readonly<Record<string, Readonly<Record<string, unknown>>>>) => Promise<{ readonly instance: { readonly exports: Record<str…` |

### UiWheelEvent

- **Kind**: `class`
- **Signature**: `class UiWheelEvent`
- **Summary**: A wheel event for native DOM hosts, with deltas expressed in CSS pixels by default.

### UiWheelInput

- **Kind**: `interface`
- **Signature**: `interface UiWheelInput { x; y; deltaX; deltaY; shiftKey?; ctrlKey?; altKey?; metaKey? }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `deltaX` | yes | `number` |
| `deltaY` | yes | `number` |
| `shiftKey` | no | `boolean` |
| `ctrlKey` | no | `boolean` |
| `altKey` | no | `boolean` |
| `metaKey` | no | `boolean` |
