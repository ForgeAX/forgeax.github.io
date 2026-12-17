# @forgeax/engine/content

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 13 个导出

Engine Content asset library: authored meshes, textures and materials mounted by projects through forge.json assetLibraries.

```ts
import { ... } from '@forgeax/engine/content';
```

## 导出符号

### CONTENT_MESH_NAMES

- **类型**: `const`
- **签名**: `readonly ["cube", "sphere", "cylinder", "cone", "torus", "capsule", "plane", "quad", "nine-slice-quad", "triangle"]`
- **说明**: Unit primitives, each fitting the [-0.5, 0.5] cube unless its name says otherwise.

### CONTENT_PACKAGE_IDS

- **类型**: `const`
- **签名**: `Readonly<{ meshes: PackageId; textures: PackageId; materials: PackageId; water: PackageId; waterVolume: PackageId; waterImpulse: PackageId; waterSurface: PackageId; sounds: PackageId; }>`
- **说明**: Fixed Pack namespaces of the Engine Content library; GUIDs derive from these and source keys.

### CONTENT_SOUND_NAMES

- **类型**: `const`
- **签名**: `readonly ["jump", "land", "step-1", "step-2", "step-3", "pickup", "confirm", "cancel", "hit", "error"]`
- **说明**: Short synthesized starter sounds; `step-1..3` are variants for one footstep cue.

### CONTENT_SOURCE_KEYS

- **类型**: `const`
- **签名**: `Readonly<{ mesh: (name: ContentMeshName) => string; checkerTexture: "texture/checker"; checkerSampler: "sampler/checker"; defaultMaterial: "material/default"; waterMaterial: (name: ContentWaterMateri…`

### CONTENT_WATER_MATERIAL_NAMES

- **类型**: `const`
- **签名**: `readonly ["root", "instance", "river", "lake", "ocean", "custom", "river-to-lake", "river-to-ocean", "river-lod", "lake-lod", "ocean-lod", "custom-lod", "far", "hlod", "water-info", "underwater", "cu…`

### CONTENT_WATER_TEXTURE_NAMES

- **类型**: `const`
- **签名**: `readonly ["normal", "river-diffuse", "river-normal", "foam", "foam-normal", "surf-foam", "noise", "volume-noise", "impulse-noise"]`

### contentGuid

- **类型**: `function`
- **签名**: `(packageIdValue: PackageId, sourceKey: string) => AssetGuidBytes`

### ContentMeshName

- **类型**: `type`
- **签名**: `type ContentMeshName = (typeof CONTENT_MESH_NAMES)[number]`

### ContentSoundName

- **类型**: `type`
- **签名**: `type ContentSoundName = (typeof CONTENT_SOUND_NAMES)[number]`

### contentWaterTextureGuid

- **类型**: `function`
- **签名**: `(name: ContentWaterTextureName) => AssetGuidBytes`

### ContentWaterTextureName

- **类型**: `type`
- **签名**: `type ContentWaterTextureName = (typeof CONTENT_WATER_TEXTURE_NAMES)[number]`

### ENGINE_CONTENT_LIBRARY

- **类型**: `const`
- **签名**: `"@forgeax/engine/content"`
- **说明**: The forge.json `assetLibraries` specifier that mounts this library.

### EngineContent

- **类型**: `const`
- **签名**: `Readonly<{ meshes: Readonly<Record<"cube" | "triangle" | "quad" | "sphere" | "cylinder" | "nine-slice-quad" | "plane" | "cone" | "torus" | "capsule", string>>; textures: Readonly<{ checker: string; }…`
- **说明**: Stable GUID strings of every Engine Content asset.
