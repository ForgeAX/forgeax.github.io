# @forgeax/engine/water/content

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 16 个导出

```ts
import { ... } from '@forgeax/engine/water/content';
```

## 导出符号

### createWaterContentImpulseNoisePack

- **类型**: `function`
- **签名**: `() => ScriptablePackDefinition<undefined>`

### createWaterContentMaterialsPack

- **类型**: `function`
- **签名**: `() => ScriptablePackDefinition<undefined>`

### createWaterContentPacks

- **类型**: `function`
- **签名**: `() => readonly [ScriptablePackDefinition<undefined>, ScriptablePackDefinition<undefined>, ScriptablePackDefinition<undefined>, ScriptablePackDefinition<undefined>]`
- **说明**: Lazy factory for all four Water library packs; keeps base content independent of water.

### createWaterContentSurfaceTexturesPack

- **类型**: `function`
- **签名**: `() => ScriptablePackDefinition<undefined>`

### createWaterContentVolumeNoisePack

- **类型**: `function`
- **签名**: `() => ScriptablePackDefinition<undefined>`

### WATER_CONTENT_MATERIAL_NAMES

- **类型**: `const`
- **签名**: `readonly ["root", "instance", "river", "lake", "ocean", "custom", "river-to-lake", "river-to-ocean", "river-lod", "lake-lod", "ocean-lod", "custom-lod", "far", "hlod", "water-info", "underwater", "cu…`

### WATER_CONTENT_PACKAGE_IDS

- **类型**: `const`
- **签名**: `Readonly<{ water: PackageId; waterVolume: PackageId; waterImpulse: PackageId; waterSurface: PackageId; }>`
- **说明**: Fixed Pack namespaces of the Water content library; GUIDs derive from these and source keys.

### WATER_CONTENT_SOURCE_KEYS

- **类型**: `const`
- **签名**: `Readonly<{ material: (name: WaterContentMaterialName) => string; texture: (name: WaterContentTextureName) => string; sampler: "sampler/water-repeat"; }>`

### WATER_CONTENT_TEXTURE_NAMES

- **类型**: `const`
- **签名**: `readonly ["normal", "river-diffuse", "river-normal", "foam", "foam-normal", "surf-foam", "noise", "volume-noise", "impulse-noise"]`

### WaterContent

- **类型**: `const`
- **签名**: `Readonly<{ materials: Readonly<Record<"root" | "far" | "river" | "lake" | "ocean" | "custom" | "water-info" | "instance" | "river-to-lake" | "river-to-ocean" | "river-lod" | "lake-lod" | "ocean-lod" …`
- **说明**: Stable GUID strings for all Water library assets, usable without eager Engine Content coupling.

### waterContentGuid

- **类型**: `function`
- **签名**: `(packageIdValue: PackageId, sourceKey: string) => AssetGuidBytes`

### waterContentMaterialGuid

- **类型**: `function`
- **签名**: `(name: WaterContentMaterialName) => AssetGuidBytes`

### WaterContentMaterialName

- **类型**: `type`
- **签名**: `type WaterContentMaterialName = (typeof WATER_CONTENT_MATERIAL_NAMES)[number]`

### waterContentSamplerGuid

- **类型**: `function`
- **签名**: `() => AssetGuidBytes`

### waterContentTextureGuid

- **类型**: `function`
- **签名**: `(name: WaterContentTextureName) => AssetGuidBytes`

### WaterContentTextureName

- **类型**: `type`
- **签名**: `type WaterContentTextureName = (typeof WATER_CONTENT_TEXTURE_NAMES)[number]`
