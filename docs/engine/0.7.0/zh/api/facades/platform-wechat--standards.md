# @forgeax/engine/platform-wechat/standards

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 2 个导出

WeChat Mini Game host facts and native domain adapters.

```ts
import { ... } from '@forgeax/engine/platform-wechat/standards';
```

## 导出符号

### installWechatStandards

- **类型**: `function`
- **签名**: `() => Result<void, PlatformError>`
- **说明**: Install missing standards before loading the game.

### StructuredClone

- **类型**: `type`
- **签名**: `type StructuredClone = <T>(value: T, options?: { transfer?: object[] }) => T`
