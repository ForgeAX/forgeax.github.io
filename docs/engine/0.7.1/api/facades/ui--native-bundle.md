# @forgeax/engine/ui/native-bundle

> ForgeAX Engine 0.7.1 · Tier: `game` · 4 exports

```ts
import { ... } from '@forgeax/engine/ui/native-bundle';
```

## Exports

### createNativeUiBundle

- **Kind**: `function`
- **Signature**: `(options: { readonly stylesheet: string; readonly css: string; readonly emitted: readonly string[]; readonly stage: (path: string) => boolean; readonly dynamic?: readonly { readonly source: string; r…`
- **Summary**: Verify the browser bundler's output.

### NativeUiBundle

- **Kind**: `interface`
- **Signature**: `interface NativeUiBundle { version; stylesheet; resources }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `stylesheet` | yes | `string` |
| `resources` | yes | `readonly string[]` |

### nativeUiBundleFile

- **Kind**: `const`
- **Signature**: `"native-ui.json"`

### openNativeUiBundle

- **Kind**: `function`
- **Signature**: `(value: unknown, baseUrl: string, read: (path: string) => Promise<Uint8Array>) => { stylesheet: string; resolve: (url: string) => string | undefined; read(url: string): Promise<Uint8Array>; }`
- **Summary**: Exposes the original same-origin URLs through an injected native file reader.
