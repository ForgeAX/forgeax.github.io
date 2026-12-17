# @forgeax/engine/pack/mesh-bin-contract

> ForgeAX Engine 0.7.0 · Tier: `game` · 13 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/mesh-bin-contract';
```

## Exports

### decodeMeshBinHeader

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, sourceKey?: string) => MeshBinHeaderResult`

### decodeMeshBinMorphs

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, vertexCount: number, masks: unknown) => ReadonlyArray<Record<string, Float32Array>> | undefined`
- **Summary**: Decode v5 morph lanes into private arrays; both mesh readers use this wire contract.

### MESH_BIN_DIGEST_BYTES

- **Kind**: `const`
- **Signature**: `32`

### MESH_BIN_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `80`

### MESH_BIN_MORPH_CHANNELS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly key: "position"; readonly mask: 1; readonly components: 3; }, { readonly key: "normal"; readonly mask: 2; readonly components: 3; }, { readonly key: "tangent"; readonly mask: 4; …`
- **Summary**: Low bits declare channels; corresponding bits shifted by three elide all-positive-zero lanes.

### MESH_BIN_PROJECTION_VERSION

- **Kind**: `const`
- **Signature**: `1`

### MESH_BIN_SKIN_WEIGHT_UNORM16

- **Kind**: `const`
- **Signature**: `number`

### MESH_BIN_SKIN_WEIGHT_UNORM8

- **Kind**: `const`
- **Signature**: `number`

### MESH_BIN_VERSION

- **Kind**: `const`
- **Signature**: `8`
- **Summary**: Canonical mesh binary wire facts shared by build-time and runtime owners.

### MeshBinContractError

- **Kind**: `interface`
- **Signature**: `interface MeshBinContractError { code; subject; sourceKey; expected; actual; recovery }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'mesh-bin-header-truncated' \| 'mesh-bin-version-unsupported' \| 'mesh-bin-header-invalid'` |
| `subject` | yes | `'mesh-bin'` |
| `sourceKey` | yes | `string` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |
| `recovery` | yes | `string` |

### MeshBinHeader

- **Kind**: `interface`
- **Signature**: `interface MeshBinHeader { version; projectionVersion; mask; digest; stride; vertexCount; vertexBytes; indexCount, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `4 \| 5 \| 6 \| 7 \| 8` |
| `projectionVersion` | yes | `1` |
| `mask` | yes | `number` |
| `digest` | yes | `string` |
| `stride` | yes | `number` |
| `vertexCount` | yes | `number` |
| `vertexBytes` | yes | `number` |
| `indexCount` | yes | `number` |
| `indexWidth` | yes | `0 \| 2 \| 4` |
| `indexBytes` | yes | `number` |
| `jsonBytes` | yes | `number` |
| `morphBytes` | yes | `number` |

### MeshBinHeaderResult

- **Kind**: `type`
- **Signature**: `type MeshBinHeaderResult = | { readonly ok: true; readonly value: MeshBinHeader } | { readonly ok: false; readonly error: MeshBinContractError }`

### writeMeshBinHeader

- **Kind**: `function`
- **Signature**: `(header: MeshBinHeader, out: Uint8Array) => void`
