# @forgeax/engine/fbx

> ForgeAX Engine 0.7.0 · Tier: `game` · 40 exports

FBX importer for the forgeax engine via ufbx compiled to WebAssembly. Single parser for both browser and Node; no Autodesk FBX SDK or native addon. Emits the engine FBX POD schema (meshes, nodes, materials, skeletons, skins, clips).

```ts
import { ... } from '@forgeax/engine/fbx';
```

## Exports

### applyFbxImportSettingsBounds

- **Kind**: `function`
- **Signature**: `(skeleton: SkeletonPod, importSettings: Readonly<Record<string, unknown>>) => SkeletonPod`
- **Summary**: Apply the explicit sidecar producer row when an FBX source cannot carry ForgeAX extras.

### deriveFbxSourceKeys

- **Kind**: `function`
- **Signature**: `(outputs: readonly FbxSourceKeyOutput[]) => FbxSourceKeyResult`

### FBX_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof DetailFor, string>>`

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
- **Signature**: `interface FbxRawMaterial { name?; kind; baseColor?; diffuse?; shininess?; specular?; stingrayProps? }`
- **Summary**: JSON shape emitted by binding.cc WriteMaterials for a single material.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `kind` | yes | `'stingray-pbs' \| 'phong' \| 'lambert' \| 'fallback'` |
| `baseColor` | no | `readonly [number, number, number]` |
| `diffuse` | no | `readonly [number, number, number]` |
| `shininess` | no | `number` |
| `specular` | no | `readonly [number, number, number]` |
| `stingrayProps` | no | `{ readonly baseColor?: readonly [number, number, number]; readonly metallic?: number; readonly roug…` |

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

### FbxTextureCandidate

- **Kind**: `interface`
- **Signature**: `interface FbxTextureCandidate { relativePath }`

| Member | Required | Type |
|---|---|---|
| `relativePath` | yes | `string` |

### FbxTexturePathRequest

- **Kind**: `interface`
- **Signature**: `interface FbxTexturePathRequest { declaredRelativePath?; declaredFilename?; declaredAbsolutePath? }`

| Member | Required | Type |
|---|---|---|
| `declaredRelativePath` | no | `string` |
| `declaredFilename` | no | `string` |
| `declaredAbsolutePath` | no | `string` |

### FbxTextureResolution

- **Kind**: `type`
- **Signature**: `type FbxTextureResolution = | { readonly ok: true; readonly relativePath: string; readonly readUri: string; readonly strategy: FbxTextureResolutionStrategy; } | { readonly ok: false; readonly code: '…`

### FbxTextureResolutionStrategy

- **Kind**: `type`
- **Signature**: `type FbxTextureResolutionStrategy = 'exact' | 'case-folded' | 'suffix' | 'basename'`

### initFbxWasm

- **Kind**: `function`
- **Signature**: `(wasmUrl?: string) => Promise<void>`
- **Summary**: Initialize the WASM module.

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

### parseFbxToObject

- **Kind**: `function`
- **Signature**: `(fbxBytes: Uint8Array) => Record<string, unknown>`
- **Summary**: Convenience: parse FBX bytes and return the parsed POD object.

### parseMaterial

- **Kind**: `function`
- **Signature**: `(raw: FbxRawMaterial) => MaterialPod`
- **Summary**: Parse a single FBX raw material JSON node into a MaterialPod.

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

### resolveFbxTexturePath

- **Kind**: `function`
- **Signature**: `(request: FbxTexturePathRequest, candidates: readonly FbxTextureCandidate[]) => FbxTextureResolution`
- **Summary**: Resolve an FBX-declared texture against a caller-authorized candidate tree.

### sourceKeyForFbxOutput

- **Kind**: `function`
- **Signature**: `(output: FbxSourceKeyOutput) => string | undefined`
- **Summary**: Derive FBX output identity from producer semantics, never from sourceIndex.

### toAssetPack

- **Kind**: `function`
- **Signature**: `(params: FbxAssetPackInput) => readonly ImportedAsset<unknown>[]`
