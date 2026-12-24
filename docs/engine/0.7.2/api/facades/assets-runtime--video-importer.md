# @forgeax/engine/assets-runtime/video-importer

> ForgeAX Engine 0.7.2 · Tier: `game` · 2 exports

Asset registry, loader registry, GUID resolution, and default loader wiring for forgeax-engine (Tier 2.1 -- extracted from @forgeax/engine-runtime).

```ts
import { ... } from '@forgeax/engine/assets-runtime/video-importer';
```

## Exports

### VIDEO_SOURCE_MEDIA_TYPES

- **Kind**: `const`
- **Signature**: `Readonly<Record<string, string>>`
- **Summary**: Container extensions the browser `<video>` element decodes natively.

### videoImporter

- **Kind**: `const`
- **Signature**: `Importer`
- **Summary**: The video {@link Importer}: `.mp4`, `.m4v`, `.webm` and `.ogv` sources become one `VideoAsset` whose container is published as a streamed artifact.
