# @forgeax/engine/fbx

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 51 个导出

FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips).

```ts
import { ... } from '@forgeax/engine/fbx';
```

## 导出符号

### deriveFbxSourceKeys

- **类型**: `function`
- **签名**: `(outputs: readonly FbxSourceKeyOutput[]) => FbxSourceKeyResult`

### extractFbxMaterialFacts

- **类型**: `function`
- **签名**: `(raw: FbxRawMaterial, options?: Omit<ParseFbxMaterialOptions, "materialReplacements">) => FbxMaterialFacts`
- **说明**: Extract truthful FBX source material facts and loss diagnostics without inferring or fitting DCC appearance parameters into PBR values.

### FBX_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<keyof DetailFor, string>>`

### FBX_MATERIAL_FACTS_ARTIFACT

- **类型**: `const`
- **签名**: `"fbx-material-facts"`
- **说明**: Local artifact key carrying serialized FbxMaterialFacts on imported FBX materials.

### FBX_NEUTRAL_BASE_COLOR

- **类型**: `const`
- **签名**: `readonly [0.5, 0.5, 0.5, 1]`
- **说明**: Explicit neutral placeholders used only when a PBR channel is absent from source facts.

### FBX_NEUTRAL_METALLIC

- **类型**: `const`
- **签名**: `0`

### FBX_NEUTRAL_ROUGHNESS

- **类型**: `const`
- **签名**: `1`

### fbxErr

- **类型**: `function`
- **签名**: `<C extends FbxErrorCode>(code: C, detail: DetailFor[C]) => Extract<FbxError, { readonly code: C; }>`
- **说明**: Build a fully-typed FbxError.

### FbxError

- **类型**: `type`
- **签名**: `type FbxError = { readonly [C in FbxErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: DetailFor[C]; }; }[FbxErrorCode]`

### FbxErrorCode

- **类型**: `type`
- **签名**: `type FbxErrorCode = keyof DetailFor`
- **说明**: Closed `FbxErrorCode` union derived from the private `DetailFor` map below.

### FbxErrorDetail

- **类型**: `type`
- **签名**: `type FbxErrorDetail = DetailFor[FbxErrorCode]`
- **说明**: Discriminated detail family unifying all FbxError variants.

### fbxImporter

- **类型**: `const`
- **签名**: `Importer`

### FbxLodGroupInput

- **类型**: `interface`
- **签名**: `interface FbxLodGroupInput { children?; threshold?; mode?; relative?; displayMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `children` | 否 | `readonly { readonly meshIndex?: unknown; readonly distance?: unknown; readonly display?: unknown; }…` |
| `threshold` | 否 | `unknown` |
| `mode` | 否 | `unknown` |
| `relative` | 否 | `unknown` |
| `displayMode` | 否 | `unknown` |

### FbxLodGroupPod

- **类型**: `interface`
- **签名**: `interface FbxLodGroupPod { childMeshIndices; nativeThreshold?; nativeMode?; nativeDistances?; nativeDisplays?; relativeDistances?; displayMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `childMeshIndices` | 是 | `readonly number[]` |
| `nativeThreshold` | 否 | `number` |
| `nativeMode` | 否 | `string` |
| `nativeDistances` | 否 | `readonly number[]` |
| `nativeDisplays` | 否 | `readonly string[]` |
| `relativeDistances` | 否 | `boolean` |
| `displayMode` | 否 | `string` |

### FbxMaterialDiagnostic

- **类型**: `interface`
- **签名**: `interface FbxMaterialDiagnostic { code; slotIndex; materialName?; property?; detail }`
- **说明**: Structured loss or unmapped-property diagnostic for one FBX material slot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `FbxMaterialLossCode` |
| `slotIndex` | 是 | `number` |
| `materialName` | 否 | `string` |
| `property` | 否 | `string` |
| `detail` | 是 | `string` |

### FbxMaterialFacts

- **类型**: `interface`
- **签名**: `interface FbxMaterialFacts { slotIndex; name?; sourceKind; shadingModel; properties; textures; uvSets; diagnostics, … (+1) }`
- **说明**: Complete truthful source facts for one FBX material slot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotIndex` | 是 | `number` |
| `name` | 否 | `string` |
| `sourceKind` | 是 | `FbxRawMaterial['kind']` |
| `shadingModel` | 是 | `string` |
| `properties` | 是 | `FbxMaterialSourceProperties` |
| `textures` | 是 | `readonly FbxMaterialTextureRef[]` |
| `uvSets` | 是 | `readonly number[]` |
| `diagnostics` | 是 | `readonly FbxMaterialDiagnostic[]` |
| `replaced` | 是 | `boolean` |

### FbxMaterialLossCode

- **类型**: `type`
- **签名**: `type FbxMaterialLossCode = | 'fbx-material-shading-model-unmapped' | 'fbx-material-property-unmapped' | 'fbx-material-pbr-channel-missing' | 'fbx-material-texture-unmapped' | 'fbx-material-fallback-p…`
- **说明**: Closed union of material translation loss/unmapped diagnostics.

### FbxMaterialReplacement

- **类型**: `interface`
- **签名**: `interface FbxMaterialReplacement { name?; baseColorFactor?; metallicFactor?; roughnessFactor?; textureBindings?; materialAsset?; materialGuid? }`
- **说明**: Explicit caller/project replacement for an FBX material slot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `baseColorFactor` | 否 | `readonly [number, number, number, number]` |
| `metallicFactor` | 否 | `number` |
| `roughnessFactor` | 否 | `number` |
| `textureBindings` | 否 | `readonly MaterialTextureBindingPod[]` |
| `materialAsset` | 否 | `MaterialAsset` |
| `materialGuid` | 否 | `string` |

### FbxMaterialReplacementResolver

- **类型**: `type`
- **签名**: `type FbxMaterialReplacementResolver = ( facts: FbxMaterialFacts, ) => FbxMaterialReplacement | undefined`

### FbxMaterialReplacements

- **类型**: `type`
- **签名**: `type FbxMaterialReplacements = | Readonly<Record<string, FbxMaterialReplacement>> | FbxMaterialReplacementResolver`

### FbxMaterialSourceProperties

- **类型**: `interface`
- **签名**: `interface FbxMaterialSourceProperties { baseColor?; diffuse?; specular?; shininess?; metallic?; roughness?; emissive?; extra? }`
- **说明**: Unmodified DCC source properties preserved for caller/project material mapping.

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseColor` | 否 | `readonly [number, number, number]` |
| `diffuse` | 否 | `readonly [number, number, number]` |
| `specular` | 否 | `readonly [number, number, number]` |
| `shininess` | 否 | `number` |
| `metallic` | 否 | `number` |
| `roughness` | 否 | `number` |
| `emissive` | 否 | `readonly [number, number, number]` |
| `extra` | 否 | `Readonly<Record<string, unknown>>` |

### FbxMaterialTextureRef

- **类型**: `interface`
- **签名**: `interface FbxMaterialTextureRef { channel; textureIndex?; filePath?; uvSet; uvSetName? }`
- **说明**: Truthful source texture reference extracted from an FBX material.

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 是 | `string` |
| `textureIndex` | 否 | `number` |
| `filePath` | 否 | `string` |
| `uvSet` | 是 | `number` |
| `uvSetName` | 否 | `string` |

### FbxParsedMaterial

- **类型**: `interface`
- **签名**: `interface FbxParsedMaterial { facts; diagnostics; replacement? }`
- **说明**: MaterialPod augmented with truthful FBX source facts, diagnostics, and explicit replacement.

| 成员 | 必填 | 类型 |
|---|---|---|
| `facts` | 是 | `FbxMaterialFacts` |
| `diagnostics` | 是 | `readonly FbxMaterialDiagnostic[]` |
| `replacement` | 否 | `FbxMaterialReplacement` |

### FbxRawAnimDoc

- **类型**: `interface`
- **签名**: `interface FbxRawAnimDoc { clips? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `clips` | 否 | `readonly FbxRawClip[]` |

### FbxRawClip

- **类型**: `interface`
- **签名**: `interface FbxRawClip { name?; duration; channels }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `duration` | 是 | `number` |
| `channels` | 是 | `readonly FbxRawAnimChannel[]` |

### FbxRawDocument

- **类型**: `interface`
- **签名**: `interface FbxRawDocument { meshes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshes` | 否 | `readonly FbxRawMesh[]` |

### FbxRawMaterial

- **类型**: `interface`
- **签名**: `interface FbxRawMaterial { name?; sourceIndex?; kind; shadingModel?; baseColor?; diffuse?; shininess?; specular?, … (+5) }`
- **说明**: JSON shape emitted by bridge.c write_materials (plus optional extended source facts).

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `sourceIndex` | 否 | `number` |
| `kind` | 是 | `'stingray-pbs' \| 'phong' \| 'lambert' \| 'fallback'` |
| `shadingModel` | 否 | `string` |
| `baseColor` | 否 | `readonly [number, number, number]` |
| `diffuse` | 否 | `readonly [number, number, number]` |
| `shininess` | 否 | `number` |
| `specular` | 否 | `readonly [number, number, number]` |
| `emissive` | 否 | `readonly [number, number, number]` |
| `stingrayProps` | 否 | `{ readonly baseColor?: readonly [number, number, number]; readonly metallic?: number; readonly roug…` |
| `textures` | 否 | `readonly FbxRawMaterialTextureRef[]` |
| `uvSets` | 否 | `readonly number[]` |
| `properties` | 否 | `Readonly<Record<string, unknown>>` |

### FbxRawMaterialTextureRef

- **类型**: `interface`
- **签名**: `interface FbxRawMaterialTextureRef { channel; textureIndex?; filePath?; uvSet?; uvSetName? }`
- **说明**: Raw texture binding reported on an FBX material node.

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 是 | `string` |
| `textureIndex` | 否 | `number` |
| `filePath` | 否 | `string` |
| `uvSet` | 否 | `number` |
| `uvSetName` | 否 | `string` |

### FbxRawMesh

- **类型**: `interface`
- **签名**: `interface FbxRawMesh { name?; vertices; indices?; attributes; polygonCount; sourceIndex; materialIndex; morphTargets?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `vertices` | 是 | `number[]` |
| `indices` | 否 | `number[]` |
| `attributes` | 是 | `Record<string, number[]>` |
| `polygonCount` | 是 | `number` |
| `sourceIndex` | 是 | `number` |
| `materialIndex` | 是 | `number` |
| `morphTargets` | 否 | `readonly { readonly position?: number[]; readonly normal?: number[]; readonly tangent?: number[]; }…` |
| `morphWeights` | 否 | `number[]` |

### FbxRawNode

- **类型**: `interface`
- **签名**: `interface FbxRawNode { name; transform; meshIndex; children }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `transform` | 是 | `{ readonly translation: [number, number, number]; readonly rotation: [number, number, number, numbe…` |
| `meshIndex` | 是 | `number` |
| `children` | 是 | `readonly number[]` |

### FbxRawNodes

- **类型**: `interface`
- **签名**: `interface FbxRawNodes { nodes?; lodGroups? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodes` | 否 | `readonly FbxRawNode[]` |
| `lodGroups` | 否 | `readonly FbxLodGroupInput[]` |

### FbxRawSkeletonDoc

- **类型**: `interface`
- **签名**: `interface FbxRawSkeletonDoc { skeletons? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skeletons` | 否 | `readonly FbxRawSkeleton[]` |

### FbxRawSkinDoc

- **类型**: `interface`
- **签名**: `interface FbxRawSkinDoc { skins? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `skins` | 否 | `readonly FbxRawSkin[]` |

### FbxRawTexture

- **类型**: `interface`
- **签名**: `interface FbxRawTexture { name?; filePath; sourceIndex }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `filePath` | 是 | `string` |
| `sourceIndex` | 是 | `number` |

### FbxRawTextures

- **类型**: `interface`
- **签名**: `interface FbxRawTextures { textures? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textures` | 否 | `readonly FbxRawTexture[]` |

### initFbxWasm

- **类型**: `function`
- **签名**: `(wasmUrl?: string) => Promise<void>`
- **说明**: Initialize the WASM module.

### isFbxParsedMaterial

- **类型**: `function`
- **签名**: `(value: MaterialPod) => value is FbxParsedMaterial`
- **说明**: Type guard for FBX parsed materials carrying source facts and diagnostics.

### isFbxWasmReady

- **类型**: `function`
- **签名**: `() => boolean`
- **说明**: Check if the WASM module is ready.

### parseAnimationClips

- **类型**: `function`
- **签名**: `(doc: FbxRawAnimDoc) => AnimationClipPod[]`
- **说明**: Parse animation clips from a C++ JSON POD document.

### parseFbx

- **类型**: `function`
- **签名**: `(fbxBytes: Uint8Array) => string`
- **说明**: Parse an FBX file in-memory and return the JSON POD string.

### parseFbxLodGroup

- **类型**: `function`
- **签名**: `(input: FbxLodGroupInput) => Result<FbxLodGroupPod, Extract<FbxError, { readonly code: "fbx-lod-display-mode-unsupported"; }>>`
- **说明**: Project one native FbxLODGroup without inventing distance semantics.

### ParseFbxMaterialOptions

- **类型**: `interface`
- **签名**: `interface ParseFbxMaterialOptions { slotIndex?; textures?; materialReplacements? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotIndex` | 否 | `number` |
| `textures` | 否 | `readonly TexturePod[]` |
| `materialReplacements` | 否 | `FbxMaterialReplacements` |

### parseFbxToObject

- **类型**: `function`
- **签名**: `(fbxBytes: Uint8Array) => Record<string, unknown>`
- **说明**: Convenience: parse FBX bytes and return the parsed POD object.

### parseMaterial

- **类型**: `function`
- **签名**: `(raw: FbxRawMaterial, options?: ParseFbxMaterialOptions) => FbxParsedMaterial`
- **说明**: Project one FBX raw material node into truthful source facts, explicit loss diagnostics, and either direct authored channels or a caller-supplied replacement material.

### parseMesh

- **类型**: `function`
- **签名**: `(raw: FbxRawMesh, sourceIndex: number) => MeshPod`

### parseScene

- **类型**: `function`
- **签名**: `(rawNodes: FbxRawNodes) => ScenePod`

### parseSkeleton

- **类型**: `function`
- **签名**: `(doc: FbxRawSkeletonDoc) => SkeletonPod`
- **说明**: Parse the first skeleton from a C++ JSON POD document.

### parseSkin

- **类型**: `function`
- **签名**: `(doc: FbxRawSkinDoc) => SkinPod`
- **说明**: Parse the first skin from a C++ JSON POD document.

### parseTextures

- **类型**: `function`
- **签名**: `(raw: FbxRawTextures) => TexturePod[]`

### sourceKeyForFbxOutput

- **类型**: `function`
- **签名**: `(output: FbxSourceKeyOutput) => string | undefined`
- **说明**: Derive FBX output identity from producer semantics, never from sourceIndex.

### toAssetPack

- **类型**: `function`
- **签名**: `(params: FbxAssetPackInput) => readonly ImportedAsset<unknown>[]`
