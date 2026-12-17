# @forgeax/engine/platform-native/node-spi

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 2 个导出

ForgeAX Layer 3 native platform adapter (Platform, NativeHostSpi, V8HostSpi, binary IDB/OPFS, bounded Worker pool, NativeBridge, zero node:* in runtime core).

```ts
import { ... } from '@forgeax/engine/platform-native/node-spi';
```

## 导出符号

### createNodeHostSpi

- **类型**: `function`
- **签名**: `(options: NodeHostSpiOptions) => NativeHostSpi`

### NodeHostSpiOptions

- **类型**: `interface`
- **签名**: `interface NodeHostSpiOptions { assetRoot; dataRoot; platform?; arch?; bridge? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `assetRoot` | 是 | `string` |
| `dataRoot` | 是 | `string` |
| `platform` | 否 | `NativeOsPlatform` |
| `arch` | 否 | `'arm64' \| 'x64'` |
| `bridge` | 否 | `NativeBridgeTransport` |
