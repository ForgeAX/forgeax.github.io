# @forgeax/engine/fbx

> ForgeAX Engine 0.7.2 · Tier: `game` · 51 exports

FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips).

```ts
import { ... } from '@forgeax/engine/fbx';
```

## Exports

### deriveFbxSourceKeys

- **Kind**: `function`
- **Signature**: `(outputs: readonly FbxSourceKeyOutput[]) => FbxSourceKeyResult`

### extractFbxMaterialFacts

- **Kind**: `function`
- **Signature**: `(raw: FbxRawMaterial, options?: Omit<ParseFbxMaterialOptions, "materialReplacements">) => FbxMaterialFacts`
- **Summary**: Extract truthful FBX source material facts and loss diagnostics without inferring or fitting DCC appearance parameters into PBR values.

### FBX_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof DetailFor, string>>`

### FBX_MATERIAL_FACTS_ARTIFACT

- **Kind**: `const`
- **Signature**: `"fbx-material-facts"`
- **Summary**: Local artifact key carrying serialized FbxMaterialFacts on imported FBX materials.

### FBX_NEUTRAL_BASE_COLOR

- **Kind**: `const`
- **Signature**: `readonly [0.5, 0.5, 0.5, 1]`
- **Summary**: Explicit neutral placeholders used only when a PBR channel is absent from source facts.

### FBX_NEUTRAL_METALLIC

- **Kind**: `const`
- **Signature**: `0`

### FBX_NEUTRAL_ROUGHNESS

- **Kind**: `const`
- **Signature**: `1`

### fbxErr

- **Kind**: `function`
- **Signature**: `<C extends FbxErrorCode>(code: C, detail: DetailFor[C]) => Extract<FbxError, { readonly code: C; }>`
- **Summary**: Build a fully-typed FbxError.

### FbxError

- **Kind**: `type`
- **Signature**: `type FbxError = { readonly [C in FbxErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: DetailFor[C]; }; }[FbxErrorCode]`

### FbxErrorCode

- **Kind**: `type`
- **Signature**: `type FbxErrorCode = keyof DetailFor`
- **Summary**: Closed `FbxErrorCode` union derived from the private `DetailFor` map below.

### FbxErrorDetail

- **Kind**: `type`
- **Signature**: `type FbxErrorDetail = DetailFor[FbxErrorCode]`
- **Summary**: Discriminated detail family unifying all FbxError variants.

### fbxImporter

- **Kind**: `const`
- **Signature**: `Importer`

### FbxLodGroupInput

- **Kind**: `interface`
- **Signature**: `interface FbxLodGroupInput { children?; threshold?; mode?; relative?; displayMode? }`

| Member | Required | Type |
|---|---|---|
| `children` | no | `readonly { readonly meshIndex?: unknown; readonly distance?: unknown; readonly display?: unknown; }…` |
| `threshold` | no | `unknown` |
| `mode` | no | `unknown` |
| `relative` | no | `unknown` |
| `displayMode` | no | `unknown` |

### FbxLodGroupPod

- **Kind**: `interface`
- **Signature**: `interface FbxLodGroupPod { childMeshIndices; nativeThreshold?; nativeMode?; nativeDistances?; nativeDisplays?; relativeDistances?; displayMode? }`

| Member | Required | Type |
|---|---|---|
| `childMeshIndices` | yes | `readonly number[]` |
| `nativeThreshold` | no | `number` |
| `nativeMode` | no | `string` |
| `nativeDistances` | no | `readonly number[]` |
| `nativeDisplays` | no | `readonly string[]` |
| `relativeDistances` | no | `boolean` |
| `displayMode` | no | `string` |

### FbxMaterialDiagnostic

- **Kind**: `interface`
- **Signature**: `interface FbxMaterialDiagnostic { code; slotIndex; materialName?; property?; detail }`
- **Summary**: Structured loss or unmapped-property diagnostic for one FBX material slot.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `FbxMaterialLossCode` |
| `slotIndex` | yes | `number` |
| `materialName` | no | `string` |
| `property` | no | `string` |
| `detail` | yes | `string` |

### FbxMaterialFacts

- **Kind**: `interface`
- **Signature**: `interface FbxMaterialFacts { slotIndex; name?; sourceKind; shadingModel; properties; textures; uvSets; diagnostics, … (+1) }`
- **Summary**: Complete truthful source facts for one FBX material slot.

| Member | Required | Type |
|---|---|---|
| `slotIndex` | yes | `number` |
| `name` | no | `string` |
| `sourceKind` | yes | `FbxRawMaterial['kind']` |
| `shadingModel` | yes | `string` |
| `properties` | yes | `FbxMaterialSourceProperties` |
| `textures` | yes | `readonly FbxMaterialTextureRef[]` |
| `uvSets` | yes | `readonly number[]` |
| `diagnostics` | yes | `readonly FbxMaterialDiagnostic[]` |
| `replaced` | yes | `boolean` |

### FbxMaterialLossCode

- **Kind**: `type`
- **Signature**: `type FbxMaterialLossCode = | 'fbx-material-shading-model-unmapped' | 'fbx-material-property-unmapped' | 'fbx-material-pbr-channel-missing' | 'fbx-material-texture-unmapped' | 'fbx-material-fallback-p…`
- **Summary**: Closed union of material translation loss/unmapped diagnostics.

### FbxMaterialReplacement

- **Kind**: `interface`
- **Signature**: `interface FbxMaterialReplacement { name?; baseColorFactor?; metallicFactor?; roughnessFactor?; textureBindings?; materialAsset?; materialGuid? }`
- **Summary**: Explicit caller/project replacement for an FBX material slot.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `baseColorFactor` | no | `readonly [number, number, number, number]` |
| `metallicFactor` | no | `number` |
| `roughnessFactor` | no | `number` |
| `textureBindings` | no | `readonly MaterialTextureBindingPod[]` |
| `materialAsset` | no | `MaterialAsset` |
| `materialGuid` | no | `string` |

### FbxMaterialReplacementResolver

- **Kind**: `type`
- **Signature**: `type FbxMaterialReplacementResolver = ( facts: FbxMaterialFacts, ) => FbxMaterialReplacement | undefined`

### FbxMaterialReplacements

- **Kind**: `type`
- **Signature**: `type FbxMaterialReplacements = | Readonly<Record<string, FbxMaterialReplacement>> | FbxMaterialReplacementResolver`

### FbxMaterialSourceProperties

- **Kind**: `interface`
- **Signature**: `interface FbxMaterialSourceProperties { baseColor?; diffuse?; specular?; shininess?; metallic?; roughness?; emissive?; extra? }`
- **Summary**: Unmodified DCC source properties preserved for caller/project material mapping.

| Member | Required | Type |
|---|---|---|
| `baseColor` | no | `readonly [number, number, number]` |
| `diffuse` | no | `readonly [number, number, number]` |
| `specular` | no | `readonly [number, number, number]` |
| `shininess` | no | `number` |
| `metallic` | no | `number` |
| `roughness` | no | `number` |
| `emissive` | no | `readonly [number, number, number]` |
| `extra` | no | `Readonly<Record<string, unknown>>` |

### FbxMaterialTextureRef

- **Kind**: `interface`
- **Signature**: `interface FbxMaterialTextureRef { channel; textureIndex?; filePath?; uvSet; uvSetName? }`
- **Summary**: Truthful source texture reference extracted from an FBX material.

| Member | Required | Type |
|---|---|---|
| `channel` | yes | `string` |
| `textureIndex` | no | `number` |
| `filePath` | no | `string` |
| `uvSet` | yes | `number` |
| `uvSetName` | no | `string` |

### FbxParsedMaterial

- **Kind**: `interface`
- **Signature**: `interface FbxParsedMaterial { facts; diagnostics; replacement? }`
- **Summary**: MaterialPod augmented with truthful FBX source facts, diagnostics, and explicit replacement.

| Member | Required | Type |
|---|---|---|
| `facts` | yes | `FbxMaterialFacts` |
| `diagnostics` | yes | `readonly FbxMaterialDiagnostic[]` |
| `replacement` | no | `FbxMaterialReplacement` |

### FbxRawAnimDoc

- **Kind**: `interface`
- **Signature**: `interface FbxRawAnimDoc { clips? }`

| Member | Required | Type |
|---|---|---|
| `clips` | no | `readonly FbxRawClip[]` |

### FbxRawClip

- **Kind**: `interface`
- **Signature**: `interface FbxRawClip { name?; duration; channels }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `duration` | yes | `number` |
| `channels` | yes | `readonly FbxRawAnimChannel[]` |

### FbxRawDocument

- **Kind**: `interface`
- **Signature**: `interface FbxRawDocument { meshes? }`

| Member | Required | Type |
|---|---|---|
| `meshes` | no | `readonly FbxRawMesh[]` |

### FbxRawMaterial

- **Kind**: `interface`
- **Signature**: `interface FbxRawMaterial { name?; sourceIndex?; kind; shadingModel?; baseColor?; diffuse?; shininess?; specular?, … (+5) }`
- **Summary**: JSON shape emitted by bridge.c write_materials (plus optional extended source facts).

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `sourceIndex` | no | `number` |
| `kind` | yes | `'stingray-pbs' \| 'phong' \| 'lambert' \| 'fallback'` |
| `shadingModel` | no | `string` |
| `baseColor` | no | `readonly [number, number, number]` |
| `diffuse` | no | `readonly [number, number, number]` |
| `shininess` | no | `number` |
| `specular` | no | `readonly [number, number, number]` |
| `emissive` | no | `readonly [number, number, number]` |
| `stingrayProps` | no | `{ readonly baseColor?: readonly [number, number, number]; readonly metallic?: number; readonly roug…` |
| `textures` | no | `readonly FbxRawMaterialTextureRef[]` |
| `uvSets` | no | `readonly number[]` |
| `properties` | no | `Readonly<Record<string, unknown>>` |

### FbxRawMaterialTextureRef

- **Kind**: `interface`
- **Signature**: `interface FbxRawMaterialTextureRef { channel; textureIndex?; filePath?; uvSet?; uvSetName? }`
- **Summary**: Raw texture binding reported on an FBX material node.

| Member | Required | Type |
|---|---|---|
| `channel` | yes | `string` |
| `textureIndex` | no | `number` |
| `filePath` | no | `string` |
| `uvSet` | no | `number` |
| `uvSetName` | no | `string` |

### FbxRawMesh

- **Kind**: `interface`
- **Signature**: `interface FbxRawMesh { name?; vertices; indices?; attributes; polygonCount; sourceIndex; materialIndex; morphTargets?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `vertices` | yes | `number[]` |
| `indices` | no | `number[]` |
| `attributes` | yes | `Record<string, number[]>` |
| `polygonCount` | yes | `number` |
| `sourceIndex` | yes | `number` |
| `materialIndex` | yes | `number` |
| `morphTargets` | no | `readonly { readonly position?: number[]; readonly normal?: number[]; readonly tangent?: number[]; }…` |
| `morphWeights` | no | `number[]` |

### FbxRawNode

- **Kind**: `interface`
- **Signature**: `interface FbxRawNode { name; transform; meshIndex; children }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `transform` | yes | `{ readonly translation: [number, number, number]; readonly rotation: [number, number, number, numbe…` |
| `meshIndex` | yes | `number` |
| `children` | yes | `readonly number[]` |

### FbxRawNodes

- **Kind**: `interface`
- **Signature**: `interface FbxRawNodes { nodes?; lodGroups? }`

| Member | Required | Type |
|---|---|---|
| `nodes` | no | `readonly FbxRawNode[]` |
| `lodGroups` | no | `readonly FbxLodGroupInput[]` |

### FbxRawSkeletonDoc

- **Kind**: `interface`
- **Signature**: `interface FbxRawSkeletonDoc { skeletons? }`

| Member | Required | Type |
|---|---|---|
| `skeletons` | no | `readonly FbxRawSkeleton[]` |

### FbxRawSkinDoc

- **Kind**: `interface`
- **Signature**: `interface FbxRawSkinDoc { skins? }`

| Member | Required | Type |
|---|---|---|
| `skins` | no | `readonly FbxRawSkin[]` |

### FbxRawTexture

- **Kind**: `interface`
- **Signature**: `interface FbxRawTexture { name?; filePath; sourceIndex }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `filePath` | yes | `string` |
| `sourceIndex` | yes | `number` |

### FbxRawTextures

- **Kind**: `interface`
- **Signature**: `interface FbxRawTextures { textures? }`

| Member | Required | Type |
|---|---|---|
| `textures` | no | `readonly FbxRawTexture[]` |

### initFbxWasm

- **Kind**: `function`
- **Signature**: `(wasmUrl?: string) => Promise<void>`
- **Summary**: Initialize the WASM module.

### isFbxParsedMaterial

- **Kind**: `function`
- **Signature**: `(value: MaterialPod) => value is FbxParsedMaterial`
- **Summary**: Type guard for FBX parsed materials carrying source facts and diagnostics.

### isFbxWasmReady

- **Kind**: `function`
- **Signature**: `() => boolean`
- **Summary**: Check if the WASM module is ready.

### parseAnimationClips

- **Kind**: `function`
- **Signature**: `(doc: FbxRawAnimDoc) => AnimationClipPod[]`
- **Summary**: Parse animation clips from a C++ JSON POD document.

### parseFbx

- **Kind**: `function`
- **Signature**: `(fbxBytes: Uint8Array) => string`
- **Summary**: Parse an FBX file in-memory and return the JSON POD string.

### parseFbxLodGroup

- **Kind**: `function`
- **Signature**: `(input: FbxLodGroupInput) => Result<FbxLodGroupPod, Extract<FbxError, { readonly code: "fbx-lod-display-mode-unsupported"; }>>`
- **Summary**: Project one native FbxLODGroup without inventing distance semantics.

### ParseFbxMaterialOptions

- **Kind**: `interface`
- **Signature**: `interface ParseFbxMaterialOptions { slotIndex?; textures?; materialReplacements? }`

| Member | Required | Type |
|---|---|---|
| `slotIndex` | no | `number` |
| `textures` | no | `readonly TexturePod[]` |
| `materialReplacements` | no | `FbxMaterialReplacements` |

### parseFbxToObject

- **Kind**: `function`
- **Signature**: `(fbxBytes: Uint8Array) => Record<string, unknown>`
- **Summary**: Convenience: parse FBX bytes and return the parsed POD object.

### parseMaterial

- **Kind**: `function`
- **Signature**: `(raw: FbxRawMaterial, options?: ParseFbxMaterialOptions) => FbxParsedMaterial`
- **Summary**: Project one FBX raw material node into truthful source facts, explicit loss diagnostics, and either direct authored channels or a caller-supplied replacement material.

### parseMesh

- **Kind**: `function`
- **Signature**: `(raw: FbxRawMesh, sourceIndex: number) => MeshPod`

### parseScene

- **Kind**: `function`
- **Signature**: `(rawNodes: FbxRawNodes) => ScenePod`

### parseSkeleton

- **Kind**: `function`
- **Signature**: `(doc: FbxRawSkeletonDoc) => SkeletonPod`
- **Summary**: Parse the first skeleton from a C++ JSON POD document.

### parseSkin

- **Kind**: `function`
- **Signature**: `(doc: FbxRawSkinDoc) => SkinPod`
- **Summary**: Parse the first skin from a C++ JSON POD document.

### parseTextures

- **Kind**: `function`
- **Signature**: `(raw: FbxRawTextures) => TexturePod[]`

### sourceKeyForFbxOutput

- **Kind**: `function`
- **Signature**: `(output: FbxSourceKeyOutput) => string | undefined`
- **Summary**: Derive FBX output identity from producer semantics, never from sourceIndex.

### toAssetPack

- **Kind**: `function`
- **Signature**: `(params: FbxAssetPackInput) => readonly ImportedAsset<unknown>[]`
