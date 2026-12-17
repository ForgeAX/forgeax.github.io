# @forgeax/engine/three/addons/loaders/KTX2Loader.js

> ForgeAX Engine 0.7.1 · Tier: `compat` · 2 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/addons/loaders/KTX2Loader.js';
```

## Exports

### KTX2Loader

- **Kind**: `class`
- **Signature**: `class KTX2Loader { setTranscoderPath(), setWorkerLimit(), setMaxMipDimension(), resolveMaxMipDimension(), detectSupportAsync(), detectSupport(), init(), load() }`

### KTX2WorkerConfig

- **Kind**: `interface`
- **Signature**: `interface KTX2WorkerConfig { astcSupported; astcHDRSupported?; etc1Supported; etc2Supported; dxtSupported; bptcSupported; pvrtcSupported }`
