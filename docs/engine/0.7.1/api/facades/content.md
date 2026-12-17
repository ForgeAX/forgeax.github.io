# @forgeax/engine/content

> ForgeAX Engine 0.7.1 · Tier: `game` · 13 exports

Engine Content asset library: authored meshes, textures and materials mounted by projects through forge.json assetLibraries.

```ts
import { ... } from '@forgeax/engine/content';
```

## Exports

### CONTENT_MESH_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["cube", "sphere", "cylinder", "cone", "torus", "capsule", "plane", "quad", "nine-slice-quad", "triangle"]`
- **Summary**: Unit primitives, each fitting the [-0.5, 0.5] cube unless its name says otherwise.

### CONTENT_PACKAGE_IDS

- **Kind**: `const`
- **Signature**: `Readonly<{ meshes: PackageId; textures: PackageId; materials: PackageId; water: PackageId; waterVolume: PackageId; waterImpulse: PackageId; waterSurface: PackageId; sounds: PackageId; }>`
- **Summary**: Fixed Pack namespaces of the Engine Content library; GUIDs derive from these and source keys.

### CONTENT_SOUND_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["jump", "land", "step-1", "step-2", "step-3", "pickup", "confirm", "cancel", "hit", "error"]`
- **Summary**: Short synthesized starter sounds; `step-1..3` are variants for one footstep cue.

### CONTENT_SOURCE_KEYS

- **Kind**: `const`
- **Signature**: `Readonly<{ mesh: (name: ContentMeshName) => string; checkerTexture: "texture/checker"; checkerSampler: "sampler/checker"; defaultMaterial: "material/default"; waterMaterial: (name: ContentWaterMateri…`

### CONTENT_WATER_MATERIAL_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["root", "instance", "river", "lake", "ocean", "custom", "river-to-lake", "river-to-ocean", "river-lod", "lake-lod", "ocean-lod", "custom-lod", "far", "hlod", "water-info", "underwater", "cu…`

### CONTENT_WATER_TEXTURE_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["normal", "river-diffuse", "river-normal", "foam", "foam-normal", "surf-foam", "noise", "volume-noise", "impulse-noise"]`

### contentGuid

- **Kind**: `function`
- **Signature**: `(packageIdValue: PackageId, sourceKey: string) => AssetGuidBytes`

### ContentMeshName

- **Kind**: `type`
- **Signature**: `type ContentMeshName = (typeof CONTENT_MESH_NAMES)[number]`

### ContentSoundName

- **Kind**: `type`
- **Signature**: `type ContentSoundName = (typeof CONTENT_SOUND_NAMES)[number]`

### contentWaterTextureGuid

- **Kind**: `function`
- **Signature**: `(name: ContentWaterTextureName) => AssetGuidBytes`

### ContentWaterTextureName

- **Kind**: `type`
- **Signature**: `type ContentWaterTextureName = (typeof CONTENT_WATER_TEXTURE_NAMES)[number]`

### ENGINE_CONTENT_LIBRARY

- **Kind**: `const`
- **Signature**: `"@forgeax/engine/content"`
- **Summary**: The forge.json `assetLibraries` specifier that mounts this library.

### EngineContent

- **Kind**: `const`
- **Signature**: `Readonly<{ meshes: Readonly<Record<"cube" | "triangle" | "quad" | "sphere" | "cylinder" | "nine-slice-quad" | "plane" | "cone" | "torus" | "capsule", string>>; textures: Readonly<{ checker: string; }…`
- **Summary**: Stable GUID strings of every Engine Content asset.
