# @forgeax/engine/ui/native-bundle

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 4 个导出

```ts
import { ... } from '@forgeax/engine/ui/native-bundle';
```

## 导出符号

### createNativeUiBundle

- **类型**: `function`
- **签名**: `(options: { readonly stylesheet: string; readonly css: string; readonly emitted: readonly string[]; readonly stage: (path: string) => boolean; readonly dynamic?: readonly { readonly source: string; r…`
- **说明**: Verify the browser bundler's output.

### NativeUiBundle

- **类型**: `interface`
- **签名**: `interface NativeUiBundle { version; stylesheet; resources }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `stylesheet` | 是 | `string` |
| `resources` | 是 | `readonly string[]` |

### nativeUiBundleFile

- **类型**: `const`
- **签名**: `"native-ui.json"`

### openNativeUiBundle

- **类型**: `function`
- **签名**: `(value: unknown, baseUrl: string, read: (path: string) => Promise<Uint8Array>) => { stylesheet: string; resolve: (url: string) => string | undefined; read(url: string): Promise<Uint8Array>; }`
- **说明**: Exposes the original same-origin URLs through an injected native file reader.
