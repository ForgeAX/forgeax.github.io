# @forgeax/engine/pack/artifact-path

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 3 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/artifact-path';
```

## 导出符号

### ArtifactPathContext

- **类型**: `interface`
- **签名**: `interface ArtifactPathContext { packageRoot; guid; artifactKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageRoot` | 是 | `string` |
| `guid` | 是 | `string` |
| `artifactKey` | 是 | `string` |

### validateArtifactPath

- **类型**: `function`
- **签名**: `(locator: string, context: ArtifactPathContext) => Result<string, AssetArtifactError>`

### visitPackArtifactDescriptors

- **类型**: `function`
- **签名**: `(pack: unknown, visit: (descriptor: Readonly<Record<string, unknown>> & { readonly path: string; }) => string | undefined, requireMaps?: boolean) => string | undefined`
- **说明**: Inspect decoded Pack descriptors without opening or copying artifact bodies.
