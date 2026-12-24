# @forgeax/engine/devkit/host/platform

> ForgeAX Engine 0.7.2 · Tier: `game` · 8 exports

ForgeAX external game project CLI and build orchestration.

```ts
import { ... } from '@forgeax/engine/devkit/host/platform';
```

## Exports

### createBrowserFrame

- **Kind**: `function`
- **Signature**: `(document: Document, url: string) => FrontendFrame`
- **Summary**: Browser document ownership, independent of panel placement.

### createBrowserFrontendPlatform

- **Kind**: `function`
- **Signature**: `(window?: Window & typeof globalThis) => FrontendPlatform`
- **Summary**: Browser realm capabilities; document navigation is selected by its consuming host.

### createFrontendPlatformPlugin

- **Kind**: `function`
- **Signature**: `(platform: FrontendPlatform) => Plugin.Object`
- **Summary**: The creator owns the platform lifetime; this native Fiber borrows and projects its capability.

### FrontendFrame

- **Kind**: `type`
- **Signature**: `type FrontendFrame = { readonly element: HTMLIFrameElement; readonly ready: Promise<void>; dispose(): Promise<void>; }`
- **Summary**: One owned document; transport readiness is separate from Engine readiness.

### FrontendPlatform

- **Kind**: `interface`
- **Signature**: `interface FrontendPlatform { createPackProgramHost?; window; document; fetch; connectHost; createFrame; navigate?; writeClipboard, … (+2) }`
- **Summary**: Browser realm capabilities.

| Member | Required | Type |
|---|---|---|
| `createPackProgramHost` | no | `PackProgramHostFactory` |
| `window` | yes | `Window & typeof globalThis` |
| `document` | yes | `Document` |
| `fetch` | yes | `typeof globalThis.fetch` |
| `connectHost` | yes | `(url: string) => Promise<HostTransportClient>` |
| `createFrame` | yes | `(url: string) => FrontendFrame` |
| `navigate` | no | `( url: string, options?: { signal?: AbortSignal; replace?: boolean }, ) => Promise<void>` |
| `writeClipboard` | yes | `(text: string) => Promise<void>` |
| `addConversationReference` | no | `(reference: { title: string; text: string }) => Promise<void>` |
| `theme` | no | `FrontendThemeSource` |

### FrontendTheme

- **Kind**: `type`
- **Signature**: `type FrontendTheme = 'light' | 'dark'`

### FrontendThemeSource

- **Kind**: `type`
- **Signature**: `type FrontendThemeSource = { getSnapshot(): FrontendTheme; subscribe(listener: () => void): () => void; }`

### writeBrowserClipboard

- **Kind**: `function`
- **Signature**: `(text: string, document?: Document, navigator?: Navigator) => Promise<void>`
- **Summary**: Shared browser fallback for environments without the async Clipboard API.
