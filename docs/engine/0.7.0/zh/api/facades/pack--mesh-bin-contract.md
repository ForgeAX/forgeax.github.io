# @forgeax/engine/pack/mesh-bin-contract

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 13 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/mesh-bin-contract';
```

## 导出符号

### decodeMeshBinHeader

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, sourceKey?: string) => MeshBinHeaderResult`

### decodeMeshBinMorphs

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, vertexCount: number, masks: unknown) => ReadonlyArray<Record<string, Float32Array>> | undefined`
- **说明**: Decode v5 morph lanes into private arrays; both mesh readers use this wire contract.

### MESH_BIN_DIGEST_BYTES

- **类型**: `const`
- **签名**: `32`

### MESH_BIN_HEADER_BYTES

- **类型**: `const`
- **签名**: `80`

### MESH_BIN_MORPH_CHANNELS

- **类型**: `const`
- **签名**: `readonly [{ readonly key: "position"; readonly mask: 1; readonly components: 3; }, { readonly key: "normal"; readonly mask: 2; readonly components: 3; }, { readonly key: "tangent"; readonly mask: 4; …`
- **说明**: Low bits declare channels; corresponding bits shifted by three elide all-positive-zero lanes.

### MESH_BIN_PROJECTION_VERSION

- **类型**: `const`
- **签名**: `1`

### MESH_BIN_SKIN_WEIGHT_UNORM16

- **类型**: `const`
- **签名**: `number`

### MESH_BIN_SKIN_WEIGHT_UNORM8

- **类型**: `const`
- **签名**: `number`

### MESH_BIN_VERSION

- **类型**: `const`
- **签名**: `8`
- **说明**: Canonical mesh binary wire facts shared by build-time and runtime owners.

### MeshBinContractError

- **类型**: `interface`
- **签名**: `interface MeshBinContractError { code; subject; sourceKey; expected; actual; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'mesh-bin-header-truncated' \| 'mesh-bin-version-unsupported' \| 'mesh-bin-header-invalid'` |
| `subject` | 是 | `'mesh-bin'` |
| `sourceKey` | 是 | `string` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |
| `recovery` | 是 | `string` |

### MeshBinHeader

- **类型**: `interface`
- **签名**: `interface MeshBinHeader { version; projectionVersion; mask; digest; stride; vertexCount; vertexBytes; indexCount, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `4 \| 5 \| 6 \| 7 \| 8` |
| `projectionVersion` | 是 | `1` |
| `mask` | 是 | `number` |
| `digest` | 是 | `string` |
| `stride` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `vertexBytes` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `indexWidth` | 是 | `0 \| 2 \| 4` |
| `indexBytes` | 是 | `number` |
| `jsonBytes` | 是 | `number` |
| `morphBytes` | 是 | `number` |

### MeshBinHeaderResult

- **类型**: `type`
- **签名**: `type MeshBinHeaderResult = | { readonly ok: true; readonly value: MeshBinHeader } | { readonly ok: false; readonly error: MeshBinContractError }`

### writeMeshBinHeader

- **类型**: `function`
- **签名**: `(header: MeshBinHeader, out: Uint8Array) => void`
