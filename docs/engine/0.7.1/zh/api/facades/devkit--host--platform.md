# @forgeax/engine/devkit/host/platform

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 8 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/devkit/host/platform';
```

## 导出符号

### createBrowserFrame

- **类型**: `function`
- **签名**: `(document: Document, url: string) => FrontendFrame`
- **说明**: Browser document ownership, independent of panel placement.

### createBrowserFrontendPlatform

- **类型**: `function`
- **签名**: `(window?: Window & typeof globalThis) => FrontendPlatform`
- **说明**: Browser realm capabilities; document navigation is selected by its consuming host.

### createFrontendPlatformPlugin

- **类型**: `function`
- **签名**: `(platform: FrontendPlatform) => Plugin.Object`
- **说明**: The creator owns the platform lifetime; this native Fiber borrows and projects its capability.

### FrontendFrame

- **类型**: `type`
- **签名**: `type FrontendFrame = { readonly element: HTMLIFrameElement; readonly ready: Promise<void>; dispose(): Promise<void>; }`
- **说明**: One owned document; transport readiness is separate from Engine readiness.

### FrontendPlatform

- **类型**: `interface`
- **签名**: `interface FrontendPlatform { createPackProgramHost?; window; document; fetch; connectHost; createFrame; navigate?; writeClipboard, … (+2) }`
- **说明**: Browser realm capabilities.

| 成员 | 必填 | 类型 |
|---|---|---|
| `createPackProgramHost` | 否 | `PackProgramHostFactory` |
| `window` | 是 | `Window & typeof globalThis` |
| `document` | 是 | `Document` |
| `fetch` | 是 | `typeof globalThis.fetch` |
| `connectHost` | 是 | `(url: string) => Promise<HostTransportClient>` |
| `createFrame` | 是 | `(url: string) => FrontendFrame` |
| `navigate` | 否 | `( url: string, options?: { signal?: AbortSignal; replace?: boolean }, ) => Promise<void>` |
| `writeClipboard` | 是 | `(text: string) => Promise<void>` |
| `addConversationReference` | 否 | `(reference: { title: string; text: string }) => Promise<void>` |
| `theme` | 否 | `FrontendThemeSource` |

### FrontendTheme

- **类型**: `type`
- **签名**: `type FrontendTheme = 'light' | 'dark'`

### FrontendThemeSource

- **类型**: `type`
- **签名**: `type FrontendThemeSource = { getSnapshot(): FrontendTheme; subscribe(listener: () => void): () => void; }`

### writeBrowserClipboard

- **类型**: `function`
- **签名**: `(text: string, document?: Document, navigator?: Navigator) => Promise<void>`
- **说明**: Shared browser fallback for environments without the async Clipboard API.
