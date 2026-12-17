# @forgeax/engine/gltf

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 116 个导出

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf';
```

## 导出符号

### AccessorJson

- **类型**: `interface`
- **签名**: `interface AccessorJson { bufferView?; byteOffset?; componentType; count; normalized?; type; sparse? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bufferView` | 否 | `number` |
| `byteOffset` | 否 | `number` |
| `componentType` | 是 | `number` |
| `count` | 是 | `number` |
| `normalized` | 否 | `boolean` |
| `type` | 是 | `string` |
| `sparse` | 否 | `{ readonly count: number; readonly indices: { readonly bufferView: number; readonly byteOffset?: nu…` |

### AccessorRole

- **类型**: `type`
- **签名**: `type AccessorRole = 'attribute' | 'indices' | 'joints' | 'weights'`

### AnimationClipPod

- **类型**: `interface`
- **签名**: `interface AnimationClipPod { name?; duration; channels }`
- **说明**: AnimationClipPod: keyframe animation clip IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `duration` | 是 | `number` |
| `channels` | 是 | `readonly AnimationTransformChannel[]` |

### AnimationSampler

- **类型**: `interface`
- **签名**: `interface AnimationSampler { input; output; interpolation }`
- **说明**: Animation sampler — keyframe curve for a single animation-target-property pair.

| 成员 | 必填 | 类型 |
|---|---|---|
| `input` | 是 | `Float32Array` |
| `output` | 是 | `Float32Array` |
| `interpolation` | 是 | `'LINEAR' \| 'STEP' \| 'CUBICSPLINE'` |

### AnimationTransformChannel

- **类型**: `interface`
- **签名**: `interface AnimationTransformChannel { targetId; property; sampler }`
- **说明**: Stable target identity linking a sampler to a scene entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetId` | 是 | `AnimationTargetIdValue` |
| `property` | 是 | `'translation' \| 'rotation' \| 'scale' \| 'weights'` |
| `sampler` | 是 | `AnimationSampler` |

### BufferViewJson

- **类型**: `interface`
- **签名**: `interface BufferViewJson { buffer; byteOffset?; byteLength; byteStride? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `buffer` | 是 | `number` |
| `byteOffset` | 否 | `number` |
| `byteLength` | 是 | `number` |
| `byteStride` | 否 | `number` |

### checkExtensions

- **类型**: `function`
- **签名**: `(json: GltfExtensionsJson) => Result<ExtensionsCheckResult, GltfError>`
- **说明**: Validate the glTF JSON's extension declarations against the supported set.

### COMPONENT_TYPE

- **类型**: `const`
- **签名**: `{ readonly I8: 5120; readonly U8: 5121; readonly I16: 5122; readonly U16: 5123; readonly U32: 5125; readonly F32: 5126; }`

### ComponentTypeId

- **类型**: `type`
- **签名**: `type ComponentTypeId = (typeof COMPONENT_TYPE)[keyof typeof COMPONENT_TYPE]`

### createDracoDecoder

- **类型**: `function`
- **签名**: `(loadModule: () => Promise<DecoderModule>) => GltfDracoDecodeCapability`
- **说明**: Build-only adapter; WASM initializes on the first compressed primitive.

### decodeAccessor

- **类型**: `function`
- **签名**: `(input: DecodeAccessorInput) => Result<DecodedAccessor, GltfError>`
- **说明**: A single decoder for attributes, indices, skin, morph and animation.

### DecodeAccessorInput

- **类型**: `interface`
- **签名**: `interface DecodeAccessorInput { accessorIndex; accessor; bufferViews; buffers; role }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `accessorIndex` | 是 | `number` |
| `accessor` | 是 | `AccessorJson` |
| `bufferViews` | 是 | `readonly BufferViewJson[]` |
| `buffers` | 是 | `readonly Uint8Array[]` |
| `role` | 是 | `AccessorRole` |

### decodeColorAccessor

- **类型**: `function`
- **签名**: `(input: DecodeColorAccessorInput, flags?: { readonly morph?: boolean; }) => Result<Float32Array, GltfError>`
- **说明**: COLOR_0 validation wraps the shared sparse/stride decoder; output is linear RGBA.

### DecodeColorAccessorInput

- **类型**: `type`
- **签名**: `type DecodeColorAccessorInput = Omit<DecodeAccessorInput, 'role'> & { readonly semantic: 'COLOR_0'; }`

### DecodedAccessor

- **类型**: `type`
- **签名**: `type DecodedAccessor = | { readonly kind: 'f32'; readonly data: Float32Array } | { readonly kind: 'u8'; readonly data: Uint8Array } | { readonly kind: 'u16'; readonly data: Uint16Array } | { readonly…`

### DecomposedTransform

- **类型**: `interface`
- **签名**: `interface DecomposedTransform { translation; rotation; scale }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `translation` | 是 | `Vec3Tuple` |
| `rotation` | 是 | `Vec4Tuple` |
| `scale` | 是 | `Vec3Tuple` |

### decomposeNodeTransform

- **类型**: `function`
- **签名**: `(node: NodeTransformJson, nodeIndex: number, diagnostics: TransformDiagnostics) => DecomposedTransform`
- **说明**: Decompose a glTF node's transform into a POD readonly TRS triple.

### deriveGltfSourceKeys

- **类型**: `function`
- **签名**: `(items: readonly GltfDocItem[]) => GltfSourceKeyResult`
- **说明**: Require every output in a multi-output declaration to carry a unique key.

### DracoAttributeArray

- **类型**: `type`
- **签名**: `type DracoAttributeArray = InstanceType<NonNullable<ReturnType<typeof accessorStorage>>>`

### DracoCompressionJson

- **类型**: `interface`
- **签名**: `interface DracoCompressionJson { bufferView; attributes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bufferView` | 是 | `number` |
| `attributes` | 是 | `Readonly<Record<string, number>>` |

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### EXTENSION_ALLOWLIST

- **类型**: `const`
- **签名**: `readonly string[]`
- **说明**: Public supported extension list used by the required/used declaration gate.

### ExtensionsCheckResult

- **类型**: `interface`
- **签名**: `interface ExtensionsCheckResult { unsupportedUsed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `unsupportedUsed` | 是 | `readonly string[]` |

### ExternalLoader

- **类型**: `type`
- **签名**: `type ExternalLoader = (uri: string) => Promise<ArrayBuffer>`

### GlbChunks

- **类型**: `interface`
- **签名**: `interface GlbChunks { version; length; jsonChunk; binChunk? }`
- **说明**: Result payload of {@link parseGlbChunks}.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `number` |
| `length` | 是 | `number` |
| `jsonChunk` | 是 | `Uint8Array` |
| `binChunk` | 否 | `Uint8Array` |

### GLTF_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<keyof DetailFor, string>>`

### GltfAccessorTypeMismatchDetail

- **类型**: `interface`
- **签名**: `interface GltfAccessorTypeMismatchDetail { accessorIndex; reason }`
- **说明**: `gltf-accessor-type-mismatch` payload with a closed reason discriminator.

| 成员 | 必填 | 类型 |
|---|---|---|
| `accessorIndex` | 是 | `number` |
| `reason` | 是 | `'sparse' \| 'layout' \| 'unknownComponentType'` |

### GltfAnimationCubicsplineUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface GltfAnimationCubicsplineUnsupportedDetail { animationIndex; samplerIndex }`
- **说明**: `gltf-animation-cubicspline-unsupported` payload: CUBICSPLINE sampler.

| 成员 | 必填 | 类型 |
|---|---|---|
| `animationIndex` | 是 | `number` |
| `samplerIndex` | 是 | `number` |

### GltfAssetPack

- **类型**: `interface`
- **签名**: `interface GltfAssetPack { meta; subAssets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meta` | 是 | `GltfMetaJson` |
| `subAssets` | 是 | `readonly ImportSubAsset[]` |

### GltfAssetPackResult

- **类型**: `type`
- **签名**: `type GltfAssetPackResult = Result<GltfAssetPack, GltfSourceKeyError | GltfError>`

### GltfBridgeContext

- **类型**: `interface`
- **签名**: `interface GltfBridgeContext { meshHandles; materialHandles; skeletonGuidBySkinIndex? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshHandles` | 是 | `ReadonlyMap<number, AssetHandle<'mesh'>>` |
| `materialHandles` | 是 | `ReadonlyMap<number, AssetHandle<'material'>>` |
| `skeletonGuidBySkinIndex` | 否 | `ReadonlyMap<number, string>` |

### GltfBufferOutOfBoundsDetail

- **类型**: `interface`
- **签名**: `interface GltfBufferOutOfBoundsDetail { accessor; byteOffset; byteLength; bufferIndex }`
- **说明**: `gltf-buffer-out-of-bounds` payload: accessor + bufferView coordinates.

| 成员 | 必填 | 类型 |
|---|---|---|
| `accessor` | 是 | `number` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |
| `bufferIndex` | 是 | `number` |

### GltfCameraIr

- **类型**: `type`
- **签名**: `type GltfCameraIr = | { readonly projection: 0; readonly autoAspect: boolean; readonly fov: number; readonly aspect: number; readonly near: number; readonly far: number; } | { readonly projection: 1;…`

### GltfColorAccessorMalformedDetail

- **类型**: `interface`
- **签名**: `interface GltfColorAccessorMalformedDetail { semantic; accessorIndex; reason; expectedCount?; expectedRange? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `semantic` | 是 | `'COLOR_0'` |
| `accessorIndex` | 是 | `number` |
| `reason` | 是 | `'count' \| 'bounds' \| 'finite' \| 'range' \| 'reference'` |
| `expectedCount` | 否 | `string` |
| `expectedRange` | 否 | `string` |

### GltfColorAccessorUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface GltfColorAccessorUnsupportedDetail { semantic; accessorIndex; reason; expectedType?; expectedComponent?; expectedNormalized? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `semantic` | 是 | `'COLOR_0'` |
| `accessorIndex` | 是 | `number` |
| `reason` | 是 | `'component' \| 'type' \| 'normalized' \| 'sparse' \| 'morph'` |
| `expectedType` | 否 | `string` |
| `expectedComponent` | 否 | `string` |
| `expectedNormalized` | 否 | `boolean` |

### GltfDiagnosticsIr

- **类型**: `interface`
- **签名**: `interface GltfDiagnosticsIr { nodeNames; unsupportedExtensions; matrixTrsCoexistNodes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodeNames` | 是 | `readonly string[]` |
| `unsupportedExtensions` | 是 | `readonly string[]` |
| `matrixTrsCoexistNodes` | 是 | `readonly number[]` |

### GltfDoc

- **类型**: `interface`
- **签名**: `interface GltfDoc { meshes; materials; nodes; scenes; textures; images; samplers; skeletons, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshes` | 是 | `readonly GltfMeshIr[]` |
| `materials` | 是 | `readonly GltfMaterialIr[]` |
| `nodes` | 是 | `readonly GltfNodeIr[]` |
| `scenes` | 是 | `readonly GltfSceneIr[]` |
| `textures` | 是 | `readonly GltfTextureIr[] \| undefined` |
| `images` | 是 | `readonly GltfImageIr[] \| undefined` |
| `samplers` | 是 | `readonly GltfSamplerIr[] \| undefined` |
| `skeletons` | 是 | `readonly SkeletonPod[]` |
| `animationClips` | 是 | `readonly GltfAnimationClipRecord[]` |
| `defaultSceneIndex` | 是 | `number` |
| `diagnostics` | 是 | `GltfDiagnosticsIr` |
| `lights` | 否 | `readonly GltfPunctualLightIr[]` |
| `extensions` | 否 | `{ readonly KHR_lights_punctual?: { readonly lights?: readonly GltfPunctualLightIr[] }; }` |
| `lod` | 否 | `GltfLodRelation` |

### GltfDocItem

- **类型**: `interface`
- **签名**: `interface GltfDocItem { kind; sourceIndex; name? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `sourceIndex` | 是 | `number` |
| `name` | 否 | `string` |

### gltfDocToSceneAsset

- **类型**: `function`
- **签名**: `(doc: GltfDoc, ctx: GltfBridgeContext) => SceneAsset`
- **说明**: Convert a parsed GltfDoc into a SceneAsset POD.

### GltfDracoDecodeCapability

- **类型**: `interface`
- **签名**: `interface GltfDracoDecodeCapability { decode }`
- **说明**: Decoder produces raw accessor components; normalized integer attributes stay integers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `decode` | 是 | `(input: { readonly source: Uint8Array; readonly attributes: Readonly< Record<string, { readonly id:…` |

### gltfErr

- **类型**: `function`
- **签名**: `<C extends GltfErrorCode>(code: C, detail: DetailFor[C]) => Extract<GltfError, { readonly code: C; }>`
- **说明**: Build a fully-typed GltfError.

### GltfError

- **类型**: `type`
- **签名**: `type GltfError = { readonly [C in GltfErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: DetailFor[C]; }; }[GltfErrorCode]`

### GltfErrorCode

- **类型**: `type`
- **签名**: `type GltfErrorCode = keyof DetailFor`

### GltfErrorDetail

- **类型**: `type`
- **签名**: `type GltfErrorDetail = DetailFor[GltfErrorCode]`
- **说明**: Discriminated detail family unifying all 19 GltfError variants.

### GltfExtensionsJson

- **类型**: `interface`
- **签名**: `interface GltfExtensionsJson { extensionsRequired?; extensionsUsed? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `extensionsRequired` | 否 | `readonly string[]` |
| `extensionsUsed` | 否 | `readonly string[]` |

### GltfExtensionUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface GltfExtensionUnsupportedDetail { extension; source }`
- **说明**: `gltf-extension-unsupported` payload: extension name + which array it appeared in.

| 成员 | 必填 | 类型 |
|---|---|---|
| `extension` | 是 | `string` |
| `source` | 是 | `'extensionsRequired' \| 'extensionsUsed'` |

### GltfHeaderJson

- **类型**: `interface`
- **签名**: `interface GltfHeaderJson { asset? }`
- **说明**: Minimal JSON shape touched by the version gate.

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 否 | `{ readonly version?: string }` |

### GltfImageExtractFailedDetail

- **类型**: `interface`
- **签名**: `interface GltfImageExtractFailedDetail { imageIndex; source; reason }`
- **说明**: `gltf-image-extract-failed` payload: image bytes extraction failure.

| 成员 | 必填 | 类型 |
|---|---|---|
| `imageIndex` | 是 | `number` |
| `source` | 是 | `'bufferView' \| 'data-uri' \| 'external-uri'` |
| `reason` | 是 | `string` |

### GltfImageIr

- **类型**: `interface`
- **签名**: `interface GltfImageIr { name?; mimeType?; source }`
- **说明**: Source locators are resolved while the parser owns their backing buffers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `mimeType` | 否 | `string` |
| `source` | 是 | `\| { readonly kind: 'bufferView'; readonly bytes: Result<Uint8Array, string> } \| { readonly kind: 'd…` |

### GltfImageMimeUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface GltfImageMimeUnsupportedDetail { mimeType }`
- **说明**: `gltf-image-mime-unsupported` payload: rejected MIME type.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mimeType` | 是 | `string` |

### gltfImporter

- **类型**: `const`
- **签名**: `Importer`
- **说明**: Importer for hosts that provide an optional build-only Meshopt decoder.

### GltfInstancingCountMismatchDetail

- **类型**: `interface`
- **签名**: `interface GltfInstancingCountMismatchDetail { nodeIndex; accessor; expectedCount; actualCount }`
- **说明**: `gltf-instancing-count-mismatch` payload: TRS accessor count disagreement.

| 成员 | 必填 | 类型 |
|---|---|---|
| `nodeIndex` | 是 | `number` |
| `accessor` | 是 | `'TRANSLATION' \| 'ROTATION' \| 'SCALE'` |
| `expectedCount` | 是 | `number` |
| `actualCount` | 是 | `number` |

### GltfLodRelation

- **类型**: `interface`
- **签名**: `interface GltfLodRelation { rootNode; lodNodeIds; screenSizes; groups }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootNode` | 是 | `number` |
| `lodNodeIds` | 是 | `readonly number[]` |
| `screenSizes` | 是 | `readonly number[]` |
| `groups` | 是 | `readonly GltfLodGroup[]` |

### GltfMalformedHeaderDetail

- **类型**: `interface`
- **签名**: `interface GltfMalformedHeaderDetail { filePath; byteOffset; magic? }`
- **说明**: `gltf-malformed-header` payload: GLB magic / chunk header surface.

| 成员 | 必填 | 类型 |
|---|---|---|
| `filePath` | 是 | `string` |
| `byteOffset` | 是 | `number` |
| `magic` | 否 | `number` |

### GltfMaterialIr

- **类型**: `interface`
- **签名**: `interface GltfMaterialIr { name?; baseColorFactor; emissiveFactor?; emissiveStrength?; unlit?; baseColorTexture?; emissiveTexture?; metallicFactor, … (+53) }`

### GltfMaterialPhysicalInvalidDetail

- **类型**: `interface`
- **签名**: `interface GltfMaterialPhysicalInvalidDetail { extension; field; reason; actual? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `extension` | 是 | `\| 'KHR_materials_clearcoat' \| 'KHR_materials_anisotropy' \| 'KHR_materials_sheen' \| 'KHR_materials_i…` |
| `field` | 是 | `string` |
| `reason` | 是 | `'type' \| 'range' \| 'non-finite'` |
| `actual` | 否 | `unknown` |

### GltfMaterialTransmissionInvalidDetail

- **类型**: `interface`
- **签名**: `interface GltfMaterialTransmissionInvalidDetail { extension; field; reason; actual? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `extension` | 是 | `'KHR_materials_transmission' \| 'KHR_materials_ior' \| 'KHR_materials_volume'` |
| `field` | 是 | `string` |
| `reason` | 是 | `'type' \| 'range' \| 'non-finite' \| 'blend'` |
| `actual` | 否 | `unknown` |

### GltfMeshIr

- **类型**: `interface`
- **签名**: `interface GltfMeshIr { name?; positions; normals?; texcoord0?; texcoord1?; texcoord2?; texcoord3?; texcoord4?, … (+12) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `positions` | 是 | `Float32Array` |
| `normals` | 否 | `Float32Array` |
| `texcoord0` | 否 | `Float32Array` |
| `texcoord1` | 否 | `Float32Array` |
| `texcoord2` | 否 | `Float32Array` |
| `texcoord3` | 否 | `Float32Array` |
| `texcoord4` | 否 | `Float32Array` |
| `texcoord5` | 否 | `Float32Array` |
| `texcoord6` | 否 | `Float32Array` |
| `texcoord7` | 否 | `Float32Array` |
| `tangents` | 否 | `Float32Array` |
| `colors0` | 否 | `Float32Array` |
| `joints0` | 否 | `Uint16Array` |
| `weights0` | 否 | `GltfSkinWeights` |
| `morphTargets` | 否 | `readonly { readonly position?: Float32Array; readonly normal?: Float32Array; readonly tangent?: Flo…` |
| `morphWeights` | 否 | `Float32Array` |
| `indices` | 否 | `Uint16Array \| Uint32Array` |
| `materialIndex` | 是 | `number \| null` |
| `meshIndex` | 是 | `number` |

### GltfMetaJson

- **类型**: `interface`
- **签名**: `interface GltfMetaJson { schemaVersion; kind; importer; source; subAssets; sourceOverrides?; sourceOverrideDescriptors?; importSettings }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `1` |
| `kind` | 是 | `'external-asset-package'` |
| `importer` | 是 | `'gltf'` |
| `source` | 是 | `string` |
| `subAssets` | 是 | `readonly ImportSubAsset[]` |
| `sourceOverrides` | 否 | `\| Readonly<Record<string, Readonly<Record<string, unknown>>>> \| undefined` |
| `sourceOverrideDescriptors` | 否 | `readonly SourceOverrideDescriptor[]` |
| `importSettings` | 是 | `{ readonly defaultSceneIndex: number; readonly standardMaterialGuid?: string; readonly downscaleMax…` |

### GltfMetaMissingDetail

- **类型**: `interface`
- **签名**: `interface GltfMetaMissingDetail { filePath; expectedMetaPath }`
- **说明**: `gltf-meta-missing` payload: source path + expected sidecar path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `filePath` | 是 | `string` |
| `expectedMetaPath` | 是 | `string` |

### GltfMorphInvalidDetail

- **类型**: `interface`
- **签名**: `interface GltfMorphInvalidDetail { meshIndex; primitiveIndex; reason; targetCount; attributeCount; vertexCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshIndex` | 是 | `number` |
| `primitiveIndex` | 是 | `number` |
| `reason` | 是 | `\| 'target-count-exceeded' \| 'attribute-count-exceeded' \| 'attribute-length-mismatch' \| 'weights-len…` |
| `targetCount` | 是 | `number` |
| `attributeCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |

### GltfMorphUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface GltfMorphUnsupportedDetail { animationIndex; channelIndex; nodeIndex }`
- **说明**: `gltf-morph-unsupported` payload: channel targeting morph weights.

| 成员 | 必填 | 类型 |
|---|---|---|
| `animationIndex` | 是 | `number` |
| `channelIndex` | 是 | `number` |
| `nodeIndex` | 是 | `number` |

### GltfNodeIr

- **类型**: `interface`
- **签名**: `interface GltfNodeIr { name?; transform; meshIndex; morphWeights?; skinIndex; children; instancing?; camera, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `transform` | 是 | `DecomposedTransform` |
| `meshIndex` | 是 | `number \| null` |
| `morphWeights` | 否 | `Float32Array` |
| `skinIndex` | 是 | `number \| null` |
| `children` | 是 | `readonly number[]` |
| `instancing` | 否 | `NodeInstancingIr` |
| `camera` | 是 | `GltfCameraIr \| null` |
| `lightIndex` | 否 | `number \| null` |

### GltfNormalTextureInfoIr

- **类型**: `interface`
- **签名**: `interface GltfNormalTextureInfoIr { scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `scale` | 否 | `number` |

### GltfOcclusionTextureInfoIr

- **类型**: `interface`
- **签名**: `interface GltfOcclusionTextureInfoIr { strength? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `strength` | 否 | `number` |

### GltfParseError

- **类型**: `type`
- **签名**: `type GltfParseError = GltfError | ImportError`

### GltfSamplerIr

- **类型**: `interface`
- **签名**: `interface GltfSamplerIr { magFilter?; minFilter?; wrapS; wrapT; name? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `magFilter` | 否 | `number` |
| `minFilter` | 否 | `number` |
| `wrapS` | 是 | `number` |
| `wrapT` | 是 | `number` |
| `name` | 否 | `string` |

### GltfSceneIr

- **类型**: `interface`
- **签名**: `interface GltfSceneIr { name?; nodes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `nodes` | 是 | `readonly number[]` |

### GltfSkinAttrAsymmetricDetail

- **类型**: `interface`
- **签名**: `interface GltfSkinAttrAsymmetricDetail { meshIndex; primitiveIndex; hasJoints; hasWeights }`
- **说明**: `gltf-skin-attr-asymmetric` payload: JOINTS_0/WEIGHTS_0 paired-presence fail.

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshIndex` | 是 | `number` |
| `primitiveIndex` | 是 | `number` |
| `hasJoints` | 是 | `boolean` |
| `hasWeights` | 是 | `boolean` |

### GltfSkinJointCountExceededDetail

- **类型**: `interface`
- **签名**: `interface GltfSkinJointCountExceededDetail { skinIndex; jointCount; maxJoints }`
- **说明**: `gltf-skin-joint-count-exceeded` payload: skin joint count exceeds MAX_JOINTS.

| 成员 | 必填 | 类型 |
|---|---|---|
| `skinIndex` | 是 | `number` |
| `jointCount` | 是 | `number` |
| `maxJoints` | 是 | `number` |

### GltfSkinJointNameMissingDetail

- **类型**: `interface`
- **签名**: `interface GltfSkinJointNameMissingDetail { reason; skinIndex; jointPathIndex; nodeIndex }`
- **说明**: `gltf-skin-joint-name-missing` payload: joint node has no name.

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `'name-missing' \| 'hierarchy-cycle'` |
| `skinIndex` | 是 | `number` |
| `jointPathIndex` | 是 | `number` |
| `nodeIndex` | 是 | `number` |

### GltfSourceKeyConflictEntry

- **类型**: `interface`
- **签名**: `interface GltfSourceKeyConflictEntry { kind; name; sourceIndex }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `name` | 是 | `string \| null` |
| `sourceIndex` | 是 | `number` |

### GltfSourceKeyError

- **类型**: `type`
- **签名**: `type GltfSourceKeyError = | (GltfSourceKeyErrorBase & { readonly code: 'missing-source-key'; readonly detail: { readonly sourceIndices: readonly number[] }; }) | (GltfSourceKeyErrorBase & { readonly …`

### GltfSourceKeyErrorCode

- **类型**: `type`
- **签名**: `type GltfSourceKeyErrorCode = GltfSourceKeyError['code']`

### GltfSourceKeyResult

- **类型**: `type`
- **签名**: `type GltfSourceKeyResult = | { readonly ok: true; readonly items: readonly (GltfDocItem & { readonly sourceKey: string })[]; } | { readonly ok: false; readonly error: GltfSourceKeyError }`

### GltfTextureInfoIr

- **类型**: `interface`
- **签名**: `interface GltfTextureInfoIr { texture; sampler?; texCoord?; transform? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `texture` | 是 | `number` |
| `sampler` | 否 | `number` |
| `texCoord` | 否 | `number` |
| `transform` | 否 | `GltfTextureTransformIr` |

### GltfTextureIr

- **类型**: `interface`
- **签名**: `interface GltfTextureIr { sampler?; source; name? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sampler` | 否 | `number` |
| `source` | 是 | `number` |
| `name` | 否 | `string` |

### GltfTextureLoadFailedDetail

- **类型**: `interface`
- **签名**: `interface GltfTextureLoadFailedDetail { uri }`
- **说明**: `gltf-texture-load-failed` payload: URI that failed to load.

| 成员 | 必填 | 类型 |
|---|---|---|
| `uri` | 是 | `string` |

### GltfTextureTransformIr

- **类型**: `interface`
- **签名**: `interface GltfTextureTransformIr { offset?; rotation?; scale? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 否 | `readonly [number, number]` |
| `rotation` | 否 | `number` |
| `scale` | 否 | `readonly [number, number]` |

### GltfVersionUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface GltfVersionUnsupportedDetail { filePath; actualVersion }`
- **说明**: `gltf-version-unsupported` payload: surfaced asset.version literal.

| 成员 | 必填 | 类型 |
|---|---|---|
| `filePath` | 是 | `string` |
| `actualVersion` | 是 | `string` |

### MaterialBridgeContext

- **类型**: `interface`
- **签名**: `interface MaterialBridgeContext { textureHandles?; samplerHandles?; standardRootGuid?; skinned? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `textureHandles` | 否 | `ReadonlyMap<number, MaterialTextureValue['texture']>` |
| `samplerHandles` | 否 | `ReadonlyMap<number, NonNullable<MaterialTextureValue['sampler']>>` |
| `standardRootGuid` | 否 | `AssetGuid` |
| `skinned` | 否 | `boolean` |

### MaterialPod

- **类型**: `interface`
- **签名**: `interface MaterialPod { name?; baseColorFactor; metallicFactor; roughnessFactor; baseColorTextureIndex?; metallicRoughnessTextureIndex?; normalTextureIndex?; occlusionTextureIndex?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `baseColorFactor` | 是 | `readonly [number, number, number, number]` |
| `metallicFactor` | 是 | `number` |
| `roughnessFactor` | 是 | `number` |
| `baseColorTextureIndex` | 否 | `number` |
| `metallicRoughnessTextureIndex` | 否 | `number` |
| `normalTextureIndex` | 否 | `number` |
| `occlusionTextureIndex` | 否 | `number` |
| `emissiveTextureIndex` | 否 | `number` |
| `specularTintTextureIndex` | 否 | `number` |
| `textureBindings` | 否 | `readonly MaterialTextureBindingPod[]` |

### meshIrToMeshAsset

- **类型**: `function`
- **签名**: `(prims: readonly GltfMeshIr[], materials?: MeshMaterialSlotSource) => Result<MeshAsset, GltfError>`
- **说明**: Convert parsed `GltfMeshIr` primitives sharing a meshIndex into one `MeshAsset` POD.

### MeshJson

- **类型**: `interface`
- **签名**: `interface MeshJson { name?; weights?; primitives }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `weights` | 否 | `readonly number[]` |
| `primitives` | 是 | `readonly MeshPrimitiveJson[]` |

### MeshPod

- **类型**: `interface`
- **签名**: `interface MeshPod { name?; vertices; indices?; attributes; morphTargets?; morphWeights?; submeshes; sourceIndex }`
- **说明**: MeshPod: pre-kind geometric data IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `vertices` | 是 | `Float32Array` |
| `indices` | 否 | `Uint16Array \| Uint32Array` |
| `attributes` | 是 | `Record<string, Float32Array \| Uint16Array \| Uint32Array>` |
| `morphTargets` | 否 | `readonly MorphTarget[]` |
| `morphWeights` | 否 | `Float32Array` |
| `submeshes` | 是 | `readonly MeshSubmeshPod[]` |
| `sourceIndex` | 是 | `number` |

### MeshPrimitiveJson

- **类型**: `interface`
- **签名**: `interface MeshPrimitiveJson { extensions?; attributes?; indices?; material?; mode?; targets? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `extensions` | 否 | `{ readonly KHR_draco_mesh_compression?: DracoCompressionJson }` |
| `attributes` | 否 | `Record<string, number>` |
| `indices` | 否 | `number` |
| `material` | 否 | `number` |
| `mode` | 否 | `number` |
| `targets` | 否 | `ReadonlyArray<Record<string, number>>` |

### MeshSubmeshPod

- **类型**: `interface`
- **签名**: `interface MeshSubmeshPod { vertexCount; indexCount; indexOffset; materialIndex; topology }`
- **说明**: Per-submesh descriptor within a MeshPod.

| 成员 | 必填 | 类型 |
|---|---|---|
| `vertexCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `indexOffset` | 是 | `number` |
| `materialIndex` | 是 | `number \| null` |
| `topology` | 是 | `'triangle-list' \| 'line-list' \| 'line-strip' \| 'point-list'` |

### NodeInstancingIr

- **类型**: `interface`
- **签名**: `interface NodeInstancingIr { count; transforms }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `count` | 是 | `number` |
| `transforms` | 是 | `Float32Array` |

### NodeTransformJson

- **类型**: `interface`
- **签名**: `interface NodeTransformJson { matrix?; translation?; rotation?; scale? }`
- **说明**: Minimal node JSON shape touched by the decomposer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `matrix` | 否 | `readonly number[]` |
| `translation` | 否 | `readonly number[]` |
| `rotation` | 否 | `readonly number[]` |
| `scale` | 否 | `readonly number[]` |

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### parseGlb

- **类型**: `function`
- **签名**: `(buffer: ArrayBuffer, filePath: string, options?: GltfParseOptions) => Promise<Result<GltfDoc, GltfParseError>>`
- **说明**: Parse a GLB 2.0 binary container.

### parseGlbChunks

- **类型**: `function`
- **签名**: `(buffer: ArrayBuffer, filePath: string) => Result<GlbChunks, GltfError>`
- **说明**: Split a GLB 2.0 binary container into its `JSON` chunk and optional `BIN` chunk.

### parseGltf

- **类型**: `function`
- **签名**: `(json: unknown, externalLoader: ExternalLoader, filePath: string, options?: GltfParseOptions) => Promise<Result<GltfDoc, GltfParseError>>`
- **说明**: Parse a glTF 2.0 JSON document.

### parseGltfHeader

- **类型**: `function`
- **签名**: `(json: unknown, filePath: string) => Result<GltfHeaderJson, GltfError>`
- **说明**: Validate the top-level `asset.version` field of a parsed glTF document.

### parseGltfLodExtension

- **类型**: `function`
- **签名**: `(json: unknown) => Result<GltfLodRelation, ReturnType<typeof gltfErr<"gltf-lod-invalid">>>`

### projectDracoPrimitives

- **类型**: `function`
- **签名**: `(sourceMeshes: readonly MeshJson[], sourceAccessors: readonly AccessorJson[], sourceViews: readonly BufferViewJson[], sourceBuffers: readonly Uint8Array[], required: readonly string[], capability?: G…`
- **说明**: Project compressed primitives onto the ordinary accessor path, without mutating source facts.

### reimportReuseMeta

- **类型**: `function`
- **签名**: `(items: readonly GltfDocItem[], existingMeta: GltfMetaJson | undefined) => ReimportReuseResult`
- **说明**: Apply the two-stage reuse algorithm to a freshly parsed item list.

### ReimportReuseResult

- **类型**: `type`
- **签名**: `type ReimportReuseResult = Result<ReimportReuseValue, GltfSourceKeyError>`

### ReimportReuseValue

- **类型**: `interface`
- **签名**: `interface ReimportReuseValue { subAssets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subAssets` | 是 | `readonly ImportSubAsset[]` |

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### SceneEntityPod

- **类型**: `interface`
- **签名**: `interface SceneEntityPod { name; transform; meshIndex; children }`
- **说明**: A single entity node within a ScenePod hierarchy.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `transform` | 是 | `{ readonly translation: readonly [number, number, number]; readonly rotation: readonly [number, num…` |
| `meshIndex` | 是 | `number \| null` |
| `children` | 是 | `readonly number[]` |

### ScenePod

- **类型**: `interface`
- **签名**: `interface ScenePod { name?; entities; rootEntityIndex }`
- **说明**: ScenePod: entity hierarchy IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `entities` | 是 | `readonly SceneEntityPod[]` |
| `rootEntityIndex` | 是 | `number` |

### SkeletonPod

- **类型**: `interface`
- **签名**: `interface SkeletonPod { jointPaths }`
- **说明**: SkeletonPod: skeleton joint data IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `jointPaths` | 是 | `readonly string[]` |

### SkinPod

- **类型**: `interface`
- **签名**: `interface SkinPod { jointPaths; vertexCount; influences }`
- **说明**: SkinPod: vertex skinning data IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `jointPaths` | 是 | `readonly string[]` |
| `vertexCount` | 是 | `number` |
| `influences` | 是 | `readonly SkinVertexInfluencePod[]` |

### SkinVertexInfluencePod

- **类型**: `interface`
- **签名**: `interface SkinVertexInfluencePod { jointIndices; jointWeights }`
- **说明**: Per-vertex joint influence descriptor.

| 成员 | 必填 | 类型 |
|---|---|---|
| `jointIndices` | 是 | `Uint16Array` |
| `jointWeights` | 是 | `Float32Array` |

### sourceKeyForGltfOutput

- **类型**: `function`
- **签名**: `(item: Pick<GltfDocItem, "kind" | "name">) => string | undefined`
- **说明**: Derive a semantic glTF key; sourceIndex and source path are never inputs.

### subAssetKey

- **类型**: `function`
- **签名**: `(item: GltfDocItem) => SubAssetKey`

### SubAssetKey

- **类型**: `interface`
- **签名**: `interface SubAssetKey { kind; name; indexFallback }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `name` | 是 | `string \| null` |
| `indexFallback` | 是 | `string` |

### TexturePod

- **类型**: `interface`
- **签名**: `interface TexturePod { name?; filePath; relativeFilePath?; absoluteFilePath?; embeddedBytes?; type?; sourceIndex }`
- **说明**: TexturePod: external texture reference IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `filePath` | 是 | `string` |
| `relativeFilePath` | 否 | `string` |
| `absoluteFilePath` | 否 | `string` |
| `embeddedBytes` | 否 | `Uint8Array` |
| `type` | 否 | `'file' \| 'layered' \| 'procedural' \| 'shader' \| 'unknown'` |
| `sourceIndex` | 是 | `number` |

### toAssetPack

- **类型**: `function`
- **签名**: `(doc: GltfDoc, existingMeta: GltfMetaJson | undefined, source: string) => GltfAssetPackResult`
- **说明**: Project a parsed `GltfDoc` into the disk-shape `<source>.meta.json` plus `subAssets[]`.

### toMaterialAsset

- **类型**: `function`
- **签名**: `(mat: GltfMaterialIr, ctx?: MaterialBridgeContext) => MaterialAsset`
- **说明**: Convert a parsed GltfMaterialIr into a standard-root derived MaterialAsset.

### TransformDiagnostics

- **类型**: `interface`
- **签名**: `interface TransformDiagnostics { matrixTrsCoexistNodes }`
- **说明**: Mutable diagnostics accumulator (writes to .matrixTrsCoexistNodes only).

| 成员 | 必填 | 类型 |
|---|---|---|
| `matrixTrsCoexistNodes` | 是 | `number[]` |

### validateMaterialTangentInputs

- **类型**: `function`
- **签名**: `(mat: GltfMaterialIr, mesh: GltfMeshIr, layer?: string) => Result<void, MaterialError>`

### validateMaterialUvSets

- **类型**: `function`
- **签名**: `(mat: GltfMaterialIr, primitive: string, availableSets: readonly number[]) => Result<void, MaterialError>`

### Vec3Tuple

- **类型**: `type`
- **签名**: `type Vec3Tuple = readonly [number, number, number]`
- **说明**: glTF VEC3 literal accepted by node.translation / node.scale.

### Vec4Tuple

- **类型**: `type`
- **签名**: `type Vec4Tuple = readonly [number, number, number, number]`
- **说明**: glTF VEC4 quaternion literal accepted by node.rotation.
