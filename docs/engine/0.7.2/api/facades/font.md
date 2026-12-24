# @forgeax/engine/font

> ForgeAX Engine 0.7.2 · Tier: `game` · 9 exports

Build-time MSDF font atlas baking and runtime font asset loading for the ForgeAX engine. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/font';
```

## Exports

### buildGlyphMeshAsset

- **Kind**: `function`
- **Signature**: `(layout: GlyphLayoutResult) => MeshAsset`
- **Summary**: Build the MeshAsset POD (12-float stride) from a glyph layout.

### conservativeCubeAabb

- **Kind**: `function`
- **Signature**: `(radius: number) => Float32Array`
- **Summary**: Conservative cube AABB centered at the anchor with half-side = layout radius.

### fontContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<FontAsset, "font">`

### GlyphFamilyLayout

- **Kind**: `interface`
- **Signature**: `interface GlyphFamilyLayout { runs; advance; ascent; descent }`

| Member | Required | Type |
|---|---|---|
| `runs` | yes | `readonly GlyphFontRun[]` |
| `advance` | yes | `number` |
| `ascent` | yes | `number` |
| `descent` | yes | `number` |

### GlyphFamilyLayoutOptions

- **Kind**: `interface`
- **Signature**: `interface GlyphFamilyLayoutOptions { scale; baseline?; alignment?; letterSpacing?; kerning? }`

| Member | Required | Type |
|---|---|---|
| `scale` | yes | `number` |
| `baseline` | no | `number` |
| `alignment` | no | `'left' \| 'center'` |
| `letterSpacing` | no | `number` |
| `kerning` | no | `readonly Readonly<Record<string, number>>[]` |

### GlyphFontRun

- **Kind**: `interface`
- **Signature**: `interface GlyphFontRun { fontIndex; indexOffset; indexCount; vertexCount }`

| Member | Required | Type |
|---|---|---|
| `fontIndex` | yes | `number` |
| `indexOffset` | yes | `number` |
| `indexCount` | yes | `number` |
| `vertexCount` | yes | `number` |

### GlyphLayoutResult

- **Kind**: `interface`
- **Signature**: `interface GlyphLayoutResult { attributes; indices; radius }`
- **Summary**: Layout output: per-glyph quad geometry + conservative sphere radius.

| Member | Required | Type |
|---|---|---|
| `attributes` | yes | `Readonly<Record<'position' \| 'normal' \| 'uv' \| 'tangent', Float32Array>>` |
| `indices` | yes | `Uint16Array \| Uint32Array` |
| `radius` | yes | `number` |

### layoutGlyphFamilyText

- **Kind**: `function`
- **Signature**: `(fonts: readonly FontAsset[], text: string, o: GlyphFamilyLayoutOptions) => ResultErr<{ code: "glyph-family-options-invalid"; expected: string; hint: string; }> | ResultErr<{ code: "glyph-family-glyp…`

### layoutGlyphText

- **Kind**: `function`
- **Signature**: `(font: FontAsset, text: string, fontSize: number) => GlyphLayoutResult`
