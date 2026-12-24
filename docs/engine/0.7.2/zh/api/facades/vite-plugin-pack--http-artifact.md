# @forgeax/engine/vite-plugin-pack/http-artifact

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 5 个导出

Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system.

```ts
import { ... } from '@forgeax/engine/vite-plugin-pack/http-artifact';
```

## 导出符号

### HttpArtifact

- **类型**: `interface`
- **签名**: `interface HttpArtifact { bytes; mimeType }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `mimeType` | 是 | `string` |

### HttpArtifactCompression

- **类型**: `class`
- **签名**: `class HttpArtifactCompression { prepare(), prepareWindowed(), prepareArtifact(), send() }`
- **说明**: Server-local representations weakly owned by the existing published raw body.

### identityAllowed

- **类型**: `function`
- **签名**: `(value: string | readonly string[] | undefined) => boolean`

### shareArtifactBodies

- **类型**: `function`
- **签名**: `(artifacts: Map<string, HttpArtifact>) => void`
- **说明**: Share only immutable bodies admitted to this still-private publication.

### varyEncoding

- **类型**: `function`
- **签名**: `(response: HttpResponse) => void`
