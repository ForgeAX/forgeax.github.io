# @forgeax/engine/platform/browser

> ForgeAX Engine 0.7.2 · Tier: `game` · 11 exports

Realm-neutral host clock, native frame, display and lifecycle contracts.

```ts
import { ... } from '@forgeax/engine/platform/browser';
```

## Exports

### BrowserPlatform

- **Kind**: `interface`
- **Signature**: `interface BrowserPlatform { canvas }`

| Member | Required | Type |
|---|---|---|
| `canvas` | yes | `HTMLCanvasElement` |

### createBrowserFileStore

- **Kind**: `function`
- **Signature**: `(projectId: string, purpose: string) => FileStore`

### createBrowserPlatform

- **Kind**: `function`
- **Signature**: `(canvas: HTMLCanvasElement) => Result<BrowserPlatform, PlatformError>`
- **Summary**: Bind the canvas's actual Window, including when it belongs to an iframe.

### createBrowserRecordStore

- **Kind**: `function`
- **Signature**: `(projectId: string, purpose: string) => RecordStore`
- **Summary**: Binary records for consumers that own their own versioned namespace.

### createBrowserRuntimePackCache

- **Kind**: `const`
- **Signature**: `(projectId: string) => { read(key: string, signal: AbortSignal): Promise<Bytes | undefined>; write(key: string, bytes: Bytes, signal: AbortSignal): Promise<void>; }`

### createBrowserRuntimePackRecords

- **Kind**: `function`
- **Signature**: `(projectId: string) => RecordStore`

### createBrowserSaveRecords

- **Kind**: `function`
- **Signature**: `(factory: () => IDBFactory | undefined, projectId: string) => RecordStore`
- **Summary**: Reads the original JSON strings so old save slots retain their exact storage identity.

### createTauriFileStore

- **Kind**: `function`
- **Signature**: `(channel?: string) => FileStore`

### createTauriRecordStore

- **Kind**: `function`
- **Signature**: `(space: "cache" | "saves", channel?: string, legacy?: RecordStore) => RecordStore`

### createTauriRuntimePackCache

- **Kind**: `const`
- **Signature**: `(channel?: string) => { read(key: string, signal: AbortSignal): Promise<Bytes | undefined>; write(key: string, bytes: Bytes, signal: AbortSignal): Promise<void>; }`

### serveTauriStorage

- **Kind**: `function`
- **Signature**: `(name: string) => () => Promise<void>`
