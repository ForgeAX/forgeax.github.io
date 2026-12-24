# @forgeax/engine/ui-blitz

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 44 个导出

Persistent Blitz HTML/CSS binding and standard DOM facade for native hosts.

```ts
import { ... } from '@forgeax/engine/ui-blitz';
```

## 导出符号

### BlitzCanvasLayer

- **类型**: `interface`
- **签名**: `interface BlitzCanvasLayer { texId; x; y; width; height; borderRadius; viewportRect; compositedInNativeUi? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texId` | 是 | `number` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `borderRadius` | 是 | `number` |
| `viewportRect` | 是 | `readonly [number, number, number, number]` |
| `compositedInNativeUi` | 否 | `boolean` |

### BlitzDesktopInput

- **类型**: `interface`
- **签名**: `interface BlitzDesktopInput { composition; focusedTextArea }`
- **说明**: Text composition handled by an operating system desktop IME.

| 成员 | 必填 | 类型 |
|---|---|---|
| `composition` | 是 | `(event: { readonly kind: 'preedit' \| 'commit' \| 'cancel'; readonly text?: string…) => void` |
| `focusedTextArea` | 是 | `() => readonly [number, number, number, number] \| null` |

### BlitzUi

- **类型**: `interface`
- **签名**: `interface BlitzUi { document; customElements; ResizeObserver; Path2D; input; loadResources; setCanvasTexture; addFont, … (+14) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `document` | 是 | `Document` |
| `customElements` | 是 | `BlitzDocument['customElements']` |
| `ResizeObserver` | 是 | `typeof ResizeObserver` |
| `Path2D` | 是 | `typeof NativePath2D` |
| `input` | 是 | `BlitzDesktopInput` |
| `loadResources` | 是 | `() => Promise<void>` |
| `setCanvasTexture` | 是 | `(element: Element, texture: { id: number; width: number; height: number; dynamic…) => void` |
| `addFont` | 是 | `(bytes: Uint8Array, familyName?: string) => void` |
| `paint` | 是 | `(timeMs: number) => Uint8Array \| null` |
| `paintIntoKernel` | 是 | `(timeMs: number, kernel: unknown, texId: number, revision: number, backdrop?: bo…) => boolean` |
| `syncPromotedCanvases` | 是 | `(kernel: unknown, allocateTexture: (width: number, height: number) => number, de…) => readonly BlitzCanvasLayer[]` |
| `paintBackend` | 是 | `() => string` |
| `isCompositorActive` | 否 | `() => boolean` |
| `setCompositorEnabled` | 否 | `(enabled: boolean) => void` |
| `paintProfile` | 否 | `() => { readonly resolveUs: number; readonly paintSceneUs: number…` |
| `paintGpu` | 是 | `(timeMs: number) => UiGpuFrame \| null` |
| `resize` | 是 | `(width: number, height: number, pixelRatio?: number) => void` |
| `setReducedMotion` | 是 | `(reduce: boolean) => void` |
| `setSafeAreaInsets` | 是 | `(insets: UiSafeAreaInsets) => void` |
| `elementFromPoint` | 是 | `(x: number, y: number) => Element \| null` |
| `getComputedStyle` | 是 | `(element: Element) => Pick<CSSStyleDeclaration, 'getPropertyValue'>` |
| `dispose` | 是 | `() => void` |

### BlitzUiInput

- **类型**: `interface`
- **签名**: `interface BlitzUiInput { pointer; wheel; key; text; commitText; confirm; cancel; focusedText, … (+3) }`
- **说明**: Native providers supply facts; the document owns defaults, focus, values and validation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pointer` | 是 | `(event: UiPointerInput) => boolean` |
| `wheel` | 是 | `(event: UiWheelInput) => boolean` |
| `key` | 是 | `(event: UiKeyInput) => boolean` |
| `text` | 是 | `(value: string) => void` |
| `commitText` | 是 | `() => void` |
| `confirm` | 是 | `() => void` |
| `cancel` | 是 | `(options?: { readonly preserveFocus?: boolean; readonly silent?: boolean }) => void` |
| `focusedText` | 是 | `() => UiTextEditor \| null` |
| `subscribeFocus` | 是 | `(listener: () => void) => () => void` |
| `subscribeTextEdit` | 是 | `(listener: () => void) => () => void` |
| `ownsInput` | 是 | `() => boolean` |

### BlitzUiOptions

- **类型**: `interface`
- **签名**: `interface BlitzUiOptions { wasm?; native?; nativeCanvas?; portableCheck?; html; width; height; pixelRatio?, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `wasm` | 否 | `UiWasmHost` |
| `native` | 否 | `NativeUiDocumentBinding` |
| `nativeCanvas` | 否 | `NativeCanvas2DConstructor` |
| `portableCheck` | 否 | `boolean` |
| `html` | 是 | `string` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `pixelRatio` | 否 | `number` |
| `reducedMotion` | 否 | `boolean` |
| `font` | 否 | `Uint8Array` |
| `fontFamily` | 否 | `string` |
| `resources` | 否 | `UiResources` |
| `onError` | 是 | `(error: unknown) => void` |
| `signal` | 否 | `AbortSignal` |

### bumpCanvasMeasureTextFontEpoch

- **类型**: `function`
- **签名**: `() => void`
- **说明**: Invalidates all Canvas2D `measureText` caches after a custom font is registered.

### clearDecodedImageCanvasCache

- **类型**: `function`
- **签名**: `() => void`
- **说明**: Releases all cached Rust Canvas2D image-draw backings (used in tests and memory pressure trims).

### createBlitzUi

- **类型**: `function`
- **签名**: `(options: BlitzUiOptions) => Promise<BlitzUi>`
- **说明**: A document-local standard subset; it never replaces browser globals.

### createNativeCanvas

- **类型**: `function`
- **签名**: `(Ctor: NativeCanvas2DConstructor, width?: number, height?: number) => NativeOffscreenCanvas`

### createNativeDOMMatrix2D

- **类型**: `function`
- **签名**: `(a: number, b: number, c: number, d: number, e: number, f: number) => NativeDOMMatrix2D`

### createNativeImage

- **类型**: `function`
- **签名**: `(load: (source: string) => Promise<NativeImagePixels>) => new (width?: number, height?: number) => NativeImageElement`
- **说明**: Creates an image constructor backed by the host's resource reader and decoder.

### createSessionHistory

- **类型**: `function`
- **签名**: `(url: string, onTraverse: (state: unknown) => void) => { history: { readonly length: number; readonly state: unknown; pushState(state: unknown, _title: string, url?: string | URL | null): void; repla…`
- **说明**: Same-document session entries for a native window with a single document.

### ensureGlobalPath2D

- **类型**: `function`
- **签名**: `() => typeof NativePath2D`
- **说明**: Installs `NativePath2D` as `globalThis.Path2D` when running in a native (non-browser) runtime where `Path2D` is not already provided by the host.

### escapeCssIdentifier

- **类型**: `function`
- **签名**: `(value: string) => string`

### gpuShaders

- **类型**: `const`
- **签名**: `Readonly<Record<"filter" | "copy" | "blend" | "strip" | "clear", string>>`

### NATIVE_CANVAS_HANDLE

- **类型**: `const`
- **签名**: `typeof NATIVE_CANVAS_HANDLE`

### NativeCanvas2DConstructor

- **类型**: `interface`
- **签名**: `interface NativeCanvas2DConstructor {  }`

### NativeCanvas2DHandle

- **类型**: `interface`
- **签名**: `interface NativeCanvas2DHandle { width; height; revision; resize; dispose?; save; restore; setTransform, … (+50) }`

### NativeCanvasGradient

- **类型**: `class`
- **签名**: `class NativeCanvasGradient { addColorStop() }`

### NativeCanvasRenderingContext2D

- **类型**: `class`
- **签名**: `class NativeCanvasRenderingContext2D { flushStyles(), setLineDash(), getLineDash(), save(), restore(), getTransform(), applyTransformValues(), setTransform() }`

### NativeDOMMatrix2D

- **类型**: `interface`
- **签名**: `interface NativeDOMMatrix2D { a; b; c; d; e; f; m11; m12, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `a` | 是 | `number` |
| `b` | 是 | `number` |
| `c` | 是 | `number` |
| `d` | 是 | `number` |
| `e` | 是 | `number` |
| `f` | 是 | `number` |
| `m11` | 是 | `number` |
| `m12` | 是 | `number` |
| `m21` | 是 | `number` |
| `m22` | 是 | `number` |
| `m41` | 是 | `number` |
| `m42` | 是 | `number` |
| `is2D` | 是 | `true` |
| `isIdentity` | 是 | `boolean` |

### NativeImageData

- **类型**: `interface`
- **签名**: `interface NativeImageData { width; height; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Uint8ClampedArray` |

### NativeImagePixels

- **类型**: `interface`
- **签名**: `interface NativeImagePixels { width; height; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Uint8Array` |

### NativeOffscreenCanvas

- **类型**: `interface`
- **签名**: `interface NativeOffscreenCanvas { width; height; [NATIVE_CANVAS_HANDLE]; getContext; getContext }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `[NATIVE_CANVAS_HANDLE]` | 是 | `NativeCanvas2DHandle` |
| `getContext` | 是 | `(kind: '2d', opts?: unknown) => NativeCanvasRenderingContext2D \| null` |
| `getContext` | 是 | `(kind: string, opts?: unknown) => NativeCanvasRenderingContext2D \| null` |

### NativePath2D

- **类型**: `class`
- **签名**: `class NativePath2D { addPath(), closePath(), moveTo(), lineTo(), quadraticCurveTo(), bezierCurveTo(), rect(), roundRect() }`

### NativeUiDocumentBinding

- **类型**: `interface`
- **签名**: `interface NativeUiDocumentBinding { with_resources }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `with_resources` | 是 | `(html: string, width: number, height: number, scale: number, font: Uint8Array, f…) => unknown` |

### Path2DTarget

- **类型**: `interface`
- **签名**: `interface Path2DTarget { save; restore; transform; closePath; moveTo; lineTo; quadraticCurveTo; bezierCurveTo, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `save` | 是 | `() => void` |
| `restore` | 是 | `() => void` |
| `transform` | 是 | `(a: number, b: number, c: number, d: number, e: number, f: number) => void` |
| `closePath` | 是 | `() => void` |
| `moveTo` | 是 | `(x: number, y: number) => void` |
| `lineTo` | 是 | `(x: number, y: number) => void` |
| `quadraticCurveTo` | 是 | `(cpx: number, cpy: number, x: number, y: number) => void` |
| `bezierCurveTo` | 是 | `(cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number) => void` |
| `rect` | 是 | `(x: number, y: number, w: number, h: number) => void` |
| `roundRect` | 是 | `(x: number, y: number, w: number, h: number, radius: number) => void` |
| `arc` | 是 | `(cx: number, cy: number, radius: number, start: number, end: number, ccw: boolean) => void` |
| `ellipse` | 是 | `(cx: number, cy: number, rx: number, ry: number, rotation: number, start: number…) => void` |
| `arcTo` | 是 | `(x1: number, y1: number, x2: number, y2: number, radius: number) => void` |

### UiComment

- **类型**: `class`
- **签名**: `class UiComment { setCommentParent(), cloneNode(), remove() }`

### UiDomError

- **类型**: `class`
- **签名**: `class UiDomError`

### UiElement

- **类型**: `class`
- **签名**: `class UiElement { getClassTokens(), commitClassTokens(), clearReplacedImportantStyle(), restoreIfImportantReplacementRejected(), bumpStyleMutationEpoch(), recordStyleCacheWrite(), setStyleFast(), getStyleFast() }`

### UiEvent

- **类型**: `class`
- **签名**: `class UiEvent { preventDefault(), stopPropagation(), stopImmediatePropagation(), composedPath() }`

### UiKeyInput

- **类型**: `interface`
- **签名**: `interface UiKeyInput { type; key; code?; repeat?; shiftKey?; ctrlKey?; altKey?; metaKey?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'keydown' \| 'keyup'` |
| `key` | 是 | `string` |
| `code` | 否 | `string` |
| `repeat` | 否 | `boolean` |
| `shiftKey` | 否 | `boolean` |
| `ctrlKey` | 否 | `boolean` |
| `altKey` | 否 | `boolean` |
| `metaKey` | 否 | `boolean` |
| `nativeText` | 否 | `{ readonly text?: string }` |

### UiNode

- **类型**: `class`
- **签名**: `class UiNode { bumpSubtreeStructEpoch(), clearAncestorTextCaches(), setCachedParentId(), invalidateLeafTextState(), clearLocalTextCache(), read(), primeNodeType(), checkPortableTextContent() }`

### UiNodeFilter

- **类型**: `const`
- **签名**: `{ readonly FILTER_ACCEPT: 1; readonly FILTER_REJECT: 2; readonly FILTER_SKIP: 3; readonly SHOW_ALL: 4294967295; readonly SHOW_ELEMENT: 1; readonly SHOW_TEXT: 4; readonly SHOW_COMMENT: 128; readonly S…`

### UiPointerInput

- **类型**: `interface`
- **签名**: `interface UiPointerInput { phase; pointerId; x; y; pointerType?; pressure? }`
- **说明**: Logical viewport coordinates, independent of the display drawing-buffer scale.

| 成员 | 必填 | 类型 |
|---|---|---|
| `phase` | 是 | `'down' \| 'move' \| 'up' \| 'cancel'` |
| `pointerId` | 是 | `number` |
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `pointerType` | 否 | `'touch' \| 'mouse' \| 'pen'` |
| `pressure` | 否 | `number` |

### UiResourceError

- **类型**: `class`
- **签名**: `class UiResourceError`

### UiResources

- **类型**: `interface`
- **签名**: `interface UiResources { baseUrl; read }`
- **说明**: The host owns transport and package policy; Blitz owns URL discovery and decoding.

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseUrl` | 是 | `string` |
| `read` | 是 | `(url: string, signal: AbortSignal) => Promise<Uint8Array>` |

### UiSafeAreaInsets

- **类型**: `interface`
- **签名**: `interface UiSafeAreaInsets { top; right; bottom; left }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `top` | 是 | `number` |
| `right` | 是 | `number` |
| `bottom` | 是 | `number` |
| `left` | 是 | `number` |

### UiShadowRoot

- **类型**: `class`
- **签名**: `class UiShadowRoot { setCachedHostId(), elementFromPoint() }`

### UiStyleSheet

- **类型**: `class`
- **签名**: `class UiStyleSheet { replaceSync(), adopt() }`
- **说明**: Constructed sheets share their CSS with each document or shadow root that adopts them.

### UiTextEditor

- **类型**: `interface`
- **签名**: `interface UiTextEditor { value; type; multiline; maxLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `string` |
| `type` | 是 | `string` |
| `multiline` | 是 | `boolean` |
| `maxLength` | 是 | `number` |

### UiWasmHost

- **类型**: `interface`
- **签名**: `interface UiWasmHost { readWasm; instantiate }`
- **说明**: One immutable module per realm.

| 成员 | 必填 | 类型 |
|---|---|---|
| `readWasm` | 是 | `() => Promise<Uint8Array>` |
| `instantiate` | 是 | `(imports: Readonly<Record<string, Readonly<Record<string, unknown>>>>) => Promise<{ readonly instance: { readonly exports: Record<str…` |

### UiWheelEvent

- **类型**: `class`
- **签名**: `class UiWheelEvent`
- **说明**: A wheel event for native DOM hosts, with deltas expressed in CSS pixels by default.

### UiWheelInput

- **类型**: `interface`
- **签名**: `interface UiWheelInput { x; y; deltaX; deltaY; shiftKey?; ctrlKey?; altKey?; metaKey? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `deltaX` | 是 | `number` |
| `deltaY` | 是 | `number` |
| `shiftKey` | 否 | `boolean` |
| `ctrlKey` | 否 | `boolean` |
| `altKey` | 否 | `boolean` |
| `metaKey` | 否 | `boolean` |
