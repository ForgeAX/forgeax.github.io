# @forgeax/engine/font/cli-font

> ForgeAX Engine 0.7.0 · Tier: `game` · 12 exports

Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/font/cli-font';
```

## Exports

### atlasToSidecar

- **Kind**: `const`
- **Signature**: `(atlas: BakeAtlas, sourcePng: string) => BakeSidecar`

### BakeAtlas

- **Kind**: `interface`
- **Signature**: `interface BakeAtlas { texture; glyphs; metrics; textureSize; fieldRange }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `{ readonly width: number; readonly height: number; readonly data: Uint8Array }` |
| `glyphs` | yes | `readonly BakeGlyph[]` |
| `metrics` | yes | `Readonly<Pick<MSDFAtlas['metrics'], 'lineHeight' \| 'ascender'>>` |
| `textureSize` | yes | `Readonly<MSDFAtlas['textureSize']>` |
| `fieldRange` | yes | `MSDFAtlas['fieldRange']` |

### bakeFont

- **Kind**: `function`
- **Signature**: `(source: string, outDir: string, generatorFactory?: () => Promise<MsdfGenerator>) => Promise<BakeResult>`

### BakeGlyph

- **Kind**: `interface`
- **Signature**: `interface BakeGlyph { atlasPosition; atlasSize }`

| Member | Required | Type |
|---|---|---|
| `atlasPosition` | yes | `Readonly<GlyphInfo['atlasPosition']>` |
| `atlasSize` | yes | `Readonly<GlyphInfo['atlasSize']>` |

### BakeResult

- **Kind**: `interface`
- **Signature**: `interface BakeResult { atlasPath; sidecarPath }`

| Member | Required | Type |
|---|---|---|
| `atlasPath` | yes | `string` |
| `sidecarPath` | yes | `string` |

### BakeSidecar

- **Kind**: `interface`
- **Signature**: `interface BakeSidecar { schemaVersion; kind; importer; source; importSettings }`
- **Summary**: Bake-time sidecar JSON shape (importer: 'font').

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `string` |
| `kind` | yes | `'external-asset-package'` |
| `importer` | yes | `'font'` |
| `source` | yes | `string` |
| `importSettings` | yes | `{ readonly colorSpace: 'linear'; readonly mipmap: 'none' }` |

### FontAtlasOptions

- **Kind**: `interface`
- **Signature**: `interface FontAtlasOptions { charset?; fieldRange? }`

| Member | Required | Type |
|---|---|---|
| `charset` | no | `string` |
| `fieldRange` | no | `number` |

### MsdfGenerator

- **Kind**: `interface`
- **Signature**: `interface MsdfGenerator { generateAtlas; dispose }`

| Member | Required | Type |
|---|---|---|
| `generateAtlas` | yes | `(ttf: Uint8Array, options?: FontAtlasOptions) => Promise<BakeAtlas>` |
| `dispose` | yes | `() => Promise<void>` |

### resolveDefaultSystemFont

- **Kind**: `function`
- **Signature**: `(platform?: NodeJS.Platform) => Promise<string | undefined>`

### resolveFontSource

- **Kind**: `function`
- **Signature**: `(source: string) => Promise<string>`

### resolveSystemFont

- **Kind**: `function`
- **Signature**: `(name: string, dirs?: readonly string[]) => Promise<string | undefined>`

### systemFontDirs

- **Kind**: `function`
- **Signature**: `(platform?: NodeJS.Platform) => readonly string[]`
