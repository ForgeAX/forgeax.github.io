# @forgeax/engine/input/controller-db-data

> ForgeAX Engine 0.7.2 · Tier: `game` · 1 exports

Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0|1|2)) + browser PointerLock backend for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/input/controller-db-data';
```

## Exports

### loadBundledControllerDb

- **Kind**: `function`
- **Signature**: `() => Promise<string>`
- **Summary**: Default loader used by the backend when no override is supplied (D-13).
