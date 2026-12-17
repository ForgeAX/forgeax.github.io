# @forgeax/engine/fbx

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 40 个导出

FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips).

```ts
import { ... } from '@forgeax/engine/fbx';
```

## 导出符号

### applyFbxImportSettingsBounds

- **类型**: `function`
- **签名**: `(skeleton: SkeletonPod, importSettings: Readonly<Record<string, unknown>>) => SkeletonPod`
- **说明**: Apply the explicit sidecar producer row when an FBX source cannot carry ForgeAX extras.

### deriveFbxSourceKeys

- **类型**: `function`
- **签名**: `(outputs: readonly FbxSourceKeyOutput[]) => FbxSourceKeyResult`

### FBX_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<keyof DetailFor, string>>`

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
- **签名**: `interface FbxRawMaterial { name?; kind; baseColor?; diffuse?; shininess?; specular?; stingrayProps? }`
- **说明**: JSON shape emitted by binding.cc WriteMaterials for a single material.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `kind` | 是 | `'stingray-pbs' \| 'phong' \| 'lambert' \| 'fallback'` |
| `baseColor` | 否 | `readonly [number, number, number]` |
| `diffuse` | 否 | `readonly [number, number, number]` |
| `shininess` | 否 | `number` |
| `specular` | 否 | `readonly [number, number, number]` |
| `stingrayProps` | 否 | `{ readonly baseColor?: readonly [number, number, number]; readonly metallic?: number; readonly roug…` |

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

### FbxTextureCandidate

- **类型**: `interface`
- **签名**: `interface FbxTextureCandidate { relativePath }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `relativePath` | 是 | `string` |

### FbxTexturePathRequest

- **类型**: `interface`
- **签名**: `interface FbxTexturePathRequest { declaredRelativePath?; declaredFilename?; declaredAbsolutePath? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `declaredRelativePath` | 否 | `string` |
| `declaredFilename` | 否 | `string` |
| `declaredAbsolutePath` | 否 | `string` |

### FbxTextureResolution

- **类型**: `type`
- **签名**: `type FbxTextureResolution = | { readonly ok: true; readonly relativePath: string; readonly readUri: string; readonly strategy: FbxTextureResolutionStrategy; } | { readonly ok: false; readonly code: '…`

### FbxTextureResolutionStrategy

- **类型**: `type`
- **签名**: `type FbxTextureResolutionStrategy = 'exact' | 'case-folded' | 'suffix' | 'basename'`

### initFbxWasm

- **类型**: `function`
- **签名**: `(wasmUrl?: string) => Promise<void>`
- **说明**: Initialize the WASM module.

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

### parseFbxToObject

- **类型**: `function`
- **签名**: `(fbxBytes: Uint8Array) => Record<string, unknown>`
- **说明**: Convenience: parse FBX bytes and return the parsed POD object.

### parseMaterial

- **类型**: `function`
- **签名**: `(raw: FbxRawMaterial) => MaterialPod`
- **说明**: Parse a single FBX raw material JSON node into a MaterialPod.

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

### resolveFbxTexturePath

- **类型**: `function`
- **签名**: `(request: FbxTexturePathRequest, candidates: readonly FbxTextureCandidate[]) => FbxTextureResolution`
- **说明**: Resolve an FBX-declared texture against a caller-authorized candidate tree.

### sourceKeyForFbxOutput

- **类型**: `function`
- **签名**: `(output: FbxSourceKeyOutput) => string | undefined`
- **说明**: Derive FBX output identity from producer semantics, never from sourceIndex.

### toAssetPack

- **类型**: `function`
- **签名**: `(params: FbxAssetPackInput) => readonly ImportedAsset<unknown>[]`
