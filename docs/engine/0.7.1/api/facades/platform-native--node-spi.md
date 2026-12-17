# @forgeax/engine/platform-native/node-spi

> ForgeAX Engine 0.7.1 · Tier: `game` · 2 exports

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native/node-spi';
```

## Exports

### createNodeHostSpi

- **Kind**: `function`
- **Signature**: `(options: NodeHostSpiOptions) => NativeHostSpi`

### NodeHostSpiOptions

- **Kind**: `interface`
- **Signature**: `interface NodeHostSpiOptions { assetRoot; dataRoot; platform?; arch?; bridge? }`

| Member | Required | Type |
|---|---|---|
| `assetRoot` | yes | `string` |
| `dataRoot` | yes | `string` |
| `platform` | no | `NativeOsPlatform` |
| `arch` | no | `'arm64' \| 'x64'` |
| `bridge` | no | `NativeBridgeTransport` |
