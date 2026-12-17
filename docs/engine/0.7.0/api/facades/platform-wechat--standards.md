# @forgeax/engine/platform-wechat/standards

> ForgeAX Engine 0.7.0 · Tier: `game` · 2 exports

WeChat Mini Game host facts and native domain adapters.

```ts
import { ... } from '@forgeax/engine/platform-wechat/standards';
```

## Exports

### installWechatStandards

- **Kind**: `function`
- **Signature**: `() => Result<void, PlatformError>`
- **Summary**: Install missing standards before loading the game.

### StructuredClone

- **Kind**: `type`
- **Signature**: `type StructuredClone = <T>(value: T, options?: { transfer?: object[] }) => T`
