# @forgeax/engine/assets-runtime/video-importer

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 2 个导出

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime/video-importer';
```

## 导出符号

### VIDEO_SOURCE_MEDIA_TYPES

- **类型**: `const`
- **签名**: `Readonly<Record<string, string>>`
- **说明**: Container extensions the browser `<video>` element decodes natively.

### videoImporter

- **类型**: `const`
- **签名**: `Importer`
- **说明**: The video {@link Importer}: `.mp4`, `.m4v`, `.webm` and `.ogv` sources become one `VideoAsset` whose container is published as a streamed artifact.
