# @forgeax/engine/vite-plugin-pack/http-artifact

> ForgeAX Engine 0.7.2 · Tier: `game` · 5 exports

Vite plugin: dev HMR, build-time Pack output, and explicit project/build DDC lifecycle roots for the forgeax engine asset package system.

```ts
import { ... } from '@forgeax/engine/vite-plugin-pack/http-artifact';
```

## Exports

### HttpArtifact

- **Kind**: `interface`
- **Signature**: `interface HttpArtifact { bytes; mimeType }`

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |
| `mimeType` | yes | `string` |

### HttpArtifactCompression

- **Kind**: `class`
- **Signature**: `class HttpArtifactCompression { prepare(), prepareWindowed(), prepareArtifact(), send() }`
- **Summary**: Server-local representations weakly owned by the existing published raw body.

### identityAllowed

- **Kind**: `function`
- **Signature**: `(value: string | readonly string[] | undefined) => boolean`

### shareArtifactBodies

- **Kind**: `function`
- **Signature**: `(artifacts: Map<string, HttpArtifact>) => void`
- **Summary**: Share only immutable bodies admitted to this still-private publication.

### varyEncoding

- **Kind**: `function`
- **Signature**: `(response: HttpResponse) => void`
