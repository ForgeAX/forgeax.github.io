# @forgeax/engine/font

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 9 个导出

Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/font';
```

## 导出符号

### buildGlyphMeshAsset

- **类型**: `function`
- **签名**: `(layout: GlyphLayoutResult) => MeshAsset`
- **说明**: Build the MeshAsset POD (12-float stride) from a glyph layout.

### conservativeCubeAabb

- **类型**: `function`
- **签名**: `(radius: number) => Float32Array`
- **说明**: Conservative cube AABB centered at the anchor with half-side = layout radius.

### fontContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<FontAsset, "font">`

### GlyphFamilyLayout

- **类型**: `interface`
- **签名**: `interface GlyphFamilyLayout { runs; advance; ascent; descent }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runs` | 是 | `readonly GlyphFontRun[]` |
| `advance` | 是 | `number` |
| `ascent` | 是 | `number` |
| `descent` | 是 | `number` |

### GlyphFamilyLayoutOptions

- **类型**: `interface`
- **签名**: `interface GlyphFamilyLayoutOptions { scale; baseline?; alignment?; letterSpacing?; kerning? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scale` | 是 | `number` |
| `baseline` | 否 | `number` |
| `alignment` | 否 | `'left' \| 'center'` |
| `letterSpacing` | 否 | `number` |
| `kerning` | 否 | `readonly Readonly<Record<string, number>>[]` |

### GlyphFontRun

- **类型**: `interface`
- **签名**: `interface GlyphFontRun { fontIndex; indexOffset; indexCount; vertexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fontIndex` | 是 | `number` |
| `indexOffset` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |

### GlyphLayoutResult

- **类型**: `interface`
- **签名**: `interface GlyphLayoutResult { attributes; indices; radius }`
- **说明**: Layout output: per-glyph quad geometry + conservative sphere radius.

| 成员 | 必填 | 类型 |
|---|---|---|
| `attributes` | 是 | `Readonly<Record<'position' \| 'normal' \| 'uv' \| 'tangent', Float32Array>>` |
| `indices` | 是 | `Uint16Array \| Uint32Array` |
| `radius` | 是 | `number` |

### layoutGlyphFamilyText

- **类型**: `function`
- **签名**: `(fonts: readonly FontAsset[], text: string, o: GlyphFamilyLayoutOptions) => ResultErr<{ code: "glyph-family-options-invalid"; expected: string; hint: string; }> | ResultErr<{ code: "glyph-family-glyp…`

### layoutGlyphText

- **类型**: `function`
- **签名**: `(font: FontAsset, text: string, fontSize: number) => GlyphLayoutResult`
