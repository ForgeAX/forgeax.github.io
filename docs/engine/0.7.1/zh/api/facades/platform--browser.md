# @forgeax/engine/platform/browser

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 11 个导出

Realm-neutral host clock, native frame, display and lifecycle contracts.

```ts
import { ... } from '@forgeax/engine/platform/browser';
```

## 导出符号

### BrowserPlatform

- **类型**: `interface`
- **签名**: `interface BrowserPlatform { canvas }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `canvas` | 是 | `HTMLCanvasElement` |

### createBrowserFileStore

- **类型**: `function`
- **签名**: `(projectId: string, purpose: string) => FileStore`

### createBrowserPlatform

- **类型**: `function`
- **签名**: `(canvas: HTMLCanvasElement) => Result<BrowserPlatform, PlatformError>`
- **说明**: Bind the canvas's actual Window, including when it belongs to an iframe.

### createBrowserRecordStore

- **类型**: `function`
- **签名**: `(projectId: string, purpose: string) => RecordStore`
- **说明**: Binary records for consumers that own their own versioned namespace.

### createBrowserRuntimePackCache

- **类型**: `const`
- **签名**: `(projectId: string) => { read(key: string, signal: AbortSignal): Promise<Bytes | undefined>; write(key: string, bytes: Bytes, signal: AbortSignal): Promise<void>; }`

### createBrowserRuntimePackRecords

- **类型**: `function`
- **签名**: `(projectId: string) => RecordStore`

### createBrowserSaveRecords

- **类型**: `function`
- **签名**: `(factory: () => IDBFactory | undefined, projectId: string) => RecordStore`
- **说明**: Reads the original JSON strings so old save slots retain their exact storage identity.

### createTauriFileStore

- **类型**: `function`
- **签名**: `(channel?: string) => FileStore`

### createTauriRecordStore

- **类型**: `function`
- **签名**: `(space: "cache" | "saves", channel?: string, legacy?: RecordStore) => RecordStore`

### createTauriRuntimePackCache

- **类型**: `const`
- **签名**: `(channel?: string) => { read(key: string, signal: AbortSignal): Promise<Bytes | undefined>; write(key: string, bytes: Bytes, signal: AbortSignal): Promise<void>; }`

### serveTauriStorage

- **类型**: `function`
- **签名**: `(name: string) => () => Promise<void>`
