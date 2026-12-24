# @forgeax/engine/water/content

> ForgeAX Engine 0.7.2 · Tier: `game` · 16 exports

```ts
import { ... } from '@forgeax/engine/water/content';
```

## Exports

### createWaterContentImpulseNoisePack

- **Kind**: `function`
- **Signature**: `() => ScriptablePackDefinition<undefined>`

### createWaterContentMaterialsPack

- **Kind**: `function`
- **Signature**: `() => ScriptablePackDefinition<undefined>`

### createWaterContentPacks

- **Kind**: `function`
- **Signature**: `() => readonly [ScriptablePackDefinition<undefined>, ScriptablePackDefinition<undefined>, ScriptablePackDefinition<undefined>, ScriptablePackDefinition<undefined>]`
- **Summary**: Lazy factory for all four Water library packs; keeps base content independent of water.

### createWaterContentSurfaceTexturesPack

- **Kind**: `function`
- **Signature**: `() => ScriptablePackDefinition<undefined>`

### createWaterContentVolumeNoisePack

- **Kind**: `function`
- **Signature**: `() => ScriptablePackDefinition<undefined>`

### WATER_CONTENT_MATERIAL_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["root", "instance", "river", "lake", "ocean", "custom", "river-to-lake", "river-to-ocean", "river-lod", "lake-lod", "ocean-lod", "custom-lod", "far", "hlod", "water-info", "underwater", "cu…`

### WATER_CONTENT_PACKAGE_IDS

- **Kind**: `const`
- **Signature**: `Readonly<{ water: PackageId; waterVolume: PackageId; waterImpulse: PackageId; waterSurface: PackageId; }>`
- **Summary**: Fixed Pack namespaces of the Water content library; GUIDs derive from these and source keys.

### WATER_CONTENT_SOURCE_KEYS

- **Kind**: `const`
- **Signature**: `Readonly<{ material: (name: WaterContentMaterialName) => string; texture: (name: WaterContentTextureName) => string; sampler: "sampler/water-repeat"; }>`

### WATER_CONTENT_TEXTURE_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["normal", "river-diffuse", "river-normal", "foam", "foam-normal", "surf-foam", "noise", "volume-noise", "impulse-noise"]`

### WaterContent

- **Kind**: `const`
- **Signature**: `Readonly<{ materials: Readonly<Record<"root" | "far" | "river" | "lake" | "ocean" | "custom" | "water-info" | "instance" | "river-to-lake" | "river-to-ocean" | "river-lod" | "lake-lod" | "ocean-lod" …`
- **Summary**: Stable GUID strings for all Water library assets, usable without eager Engine Content coupling.

### waterContentGuid

- **Kind**: `function`
- **Signature**: `(packageIdValue: PackageId, sourceKey: string) => AssetGuidBytes`

### waterContentMaterialGuid

- **Kind**: `function`
- **Signature**: `(name: WaterContentMaterialName) => AssetGuidBytes`

### WaterContentMaterialName

- **Kind**: `type`
- **Signature**: `type WaterContentMaterialName = (typeof WATER_CONTENT_MATERIAL_NAMES)[number]`

### waterContentSamplerGuid

- **Kind**: `function`
- **Signature**: `() => AssetGuidBytes`

### waterContentTextureGuid

- **Kind**: `function`
- **Signature**: `(name: WaterContentTextureName) => AssetGuidBytes`

### WaterContentTextureName

- **Kind**: `type`
- **Signature**: `type WaterContentTextureName = (typeof WATER_CONTENT_TEXTURE_NAMES)[number]`
