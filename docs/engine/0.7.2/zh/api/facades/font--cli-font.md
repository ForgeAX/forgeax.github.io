# @forgeax/engine/font/cli-font

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 12 个导出

Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/font/cli-font';
```

## 导出符号

### atlasToSidecar

- **类型**: `const`
- **签名**: `(atlas: BakeAtlas, sourcePng: string) => BakeSidecar`

### BakeAtlas

- **类型**: `interface`
- **签名**: `interface BakeAtlas { texture; glyphs; metrics; textureSize; fieldRange }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `{ readonly width: number; readonly height: number; readonly data: Uint8Array }` |
| `glyphs` | 是 | `readonly BakeGlyph[]` |
| `metrics` | 是 | `Readonly<Pick<MSDFAtlas['metrics'], 'lineHeight' \| 'ascender'>>` |
| `textureSize` | 是 | `Readonly<MSDFAtlas['textureSize']>` |
| `fieldRange` | 是 | `MSDFAtlas['fieldRange']` |

### bakeFont

- **类型**: `function`
- **签名**: `(source: string, outDir: string, generatorFactory?: () => Promise<MsdfGenerator>) => Promise<BakeResult>`

### BakeGlyph

- **类型**: `interface`
- **签名**: `interface BakeGlyph { atlasPosition; atlasSize }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlasPosition` | 是 | `Readonly<GlyphInfo['atlasPosition']>` |
| `atlasSize` | 是 | `Readonly<GlyphInfo['atlasSize']>` |

### BakeResult

- **类型**: `interface`
- **签名**: `interface BakeResult { atlasPath; sidecarPath }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `atlasPath` | 是 | `string` |
| `sidecarPath` | 是 | `string` |

### BakeSidecar

- **类型**: `interface`
- **签名**: `interface BakeSidecar { schemaVersion; kind; importer; source; importSettings }`
- **说明**: Bake-time sidecar JSON shape (importer: 'font').

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `string` |
| `kind` | 是 | `'external-asset-package'` |
| `importer` | 是 | `'font'` |
| `source` | 是 | `string` |
| `importSettings` | 是 | `{ readonly colorSpace: 'linear'; readonly mipmap: 'none' }` |

### FontAtlasOptions

- **类型**: `interface`
- **签名**: `interface FontAtlasOptions { charset?; fieldRange? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `charset` | 否 | `string` |
| `fieldRange` | 否 | `number` |

### MsdfGenerator

- **类型**: `interface`
- **签名**: `interface MsdfGenerator { generateAtlas; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generateAtlas` | 是 | `(ttf: Uint8Array, options?: FontAtlasOptions) => Promise<BakeAtlas>` |
| `dispose` | 是 | `() => Promise<void>` |

### resolveDefaultSystemFont

- **类型**: `function`
- **签名**: `(platform?: NodeJS.Platform) => Promise<string | undefined>`

### resolveFontSource

- **类型**: `function`
- **签名**: `(source: string) => Promise<string>`

### resolveSystemFont

- **类型**: `function`
- **签名**: `(name: string, dirs?: readonly string[]) => Promise<string | undefined>`

### systemFontDirs

- **类型**: `function`
- **签名**: `(platform?: NodeJS.Platform) => readonly string[]`
