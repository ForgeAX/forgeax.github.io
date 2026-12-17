# @forgeax/engine/gltf

> ForgeAX Engine 0.7.0 · Tier: `game` · 116 exports

Runtime glTF 2.0 importer and build-time producer. Pure-function parseGlb / parseGltf / toAssetPack is invoked by the unified ForgeAX asset command and writes <source>.meta.json for runtime loadByGuid<SceneAsset>.

```ts
import { ... } from '@forgeax/engine/gltf';
```

## Exports

### AccessorJson

- **Kind**: `interface`
- **Signature**: `interface AccessorJson { bufferView?; byteOffset?; componentType; count; normalized?; type; sparse? }`

| Member | Required | Type |
|---|---|---|
| `bufferView` | no | `number` |
| `byteOffset` | no | `number` |
| `componentType` | yes | `number` |
| `count` | yes | `number` |
| `normalized` | no | `boolean` |
| `type` | yes | `string` |
| `sparse` | no | `{ readonly count: number; readonly indices: { readonly bufferView: number; readonly byteOffset?: nu…` |

### AccessorRole

- **Kind**: `type`
- **Signature**: `type AccessorRole = 'attribute' | 'indices' | 'joints' | 'weights'`

### AnimationClipPod

- **Kind**: `interface`
- **Signature**: `interface AnimationClipPod { name?; duration; channels }`
- **Summary**: AnimationClipPod: keyframe animation clip IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `duration` | yes | `number` |
| `channels` | yes | `readonly AnimationTransformChannel[]` |

### AnimationSampler

- **Kind**: `interface`
- **Signature**: `interface AnimationSampler { input; output; interpolation }`
- **Summary**: Animation sampler — keyframe curve for a single animation-target-property pair.

| Member | Required | Type |
|---|---|---|
| `input` | yes | `Float32Array` |
| `output` | yes | `Float32Array` |
| `interpolation` | yes | `'LINEAR' \| 'STEP' \| 'CUBICSPLINE'` |

### AnimationTransformChannel

- **Kind**: `interface`
- **Signature**: `interface AnimationTransformChannel { targetId; property; sampler }`
- **Summary**: Stable target identity linking a sampler to a scene entity.

| Member | Required | Type |
|---|---|---|
| `targetId` | yes | `AnimationTargetIdValue` |
| `property` | yes | `'translation' \| 'rotation' \| 'scale' \| 'weights'` |
| `sampler` | yes | `AnimationSampler` |

### BufferViewJson

- **Kind**: `interface`
- **Signature**: `interface BufferViewJson { buffer; byteOffset?; byteLength; byteStride? }`

| Member | Required | Type |
|---|---|---|
| `buffer` | yes | `number` |
| `byteOffset` | no | `number` |
| `byteLength` | yes | `number` |
| `byteStride` | no | `number` |

### checkExtensions

- **Kind**: `function`
- **Signature**: `(json: GltfExtensionsJson) => Result<ExtensionsCheckResult, GltfError>`
- **Summary**: Validate the glTF JSON's extension declarations against the supported set.

### COMPONENT_TYPE

- **Kind**: `const`
- **Signature**: `{ readonly I8: 5120; readonly U8: 5121; readonly I16: 5122; readonly U16: 5123; readonly U32: 5125; readonly F32: 5126; }`

### ComponentTypeId

- **Kind**: `type`
- **Signature**: `type ComponentTypeId = (typeof COMPONENT_TYPE)[keyof typeof COMPONENT_TYPE]`

### createDracoDecoder

- **Kind**: `function`
- **Signature**: `(loadModule: () => Promise<DecoderModule>) => GltfDracoDecodeCapability`
- **Summary**: Build-only adapter; WASM initializes on the first compressed primitive.

### decodeAccessor

- **Kind**: `function`
- **Signature**: `(input: DecodeAccessorInput) => Result<DecodedAccessor, GltfError>`
- **Summary**: A single decoder for attributes, indices, skin, morph and animation.

### DecodeAccessorInput

- **Kind**: `interface`
- **Signature**: `interface DecodeAccessorInput { accessorIndex; accessor; bufferViews; buffers; role }`

| Member | Required | Type |
|---|---|---|
| `accessorIndex` | yes | `number` |
| `accessor` | yes | `AccessorJson` |
| `bufferViews` | yes | `readonly BufferViewJson[]` |
| `buffers` | yes | `readonly Uint8Array[]` |
| `role` | yes | `AccessorRole` |

### decodeColorAccessor

- **Kind**: `function`
- **Signature**: `(input: DecodeColorAccessorInput, flags?: { readonly morph?: boolean; }) => Result<Float32Array, GltfError>`
- **Summary**: COLOR_0 validation wraps the shared sparse/stride decoder; output is linear RGBA.

### DecodeColorAccessorInput

- **Kind**: `type`
- **Signature**: `type DecodeColorAccessorInput = Omit<DecodeAccessorInput, 'role'> & { readonly semantic: 'COLOR_0'; }`

### DecodedAccessor

- **Kind**: `type`
- **Signature**: `type DecodedAccessor = | { readonly kind: 'f32'; readonly data: Float32Array } | { readonly kind: 'u8'; readonly data: Uint8Array } | { readonly kind: 'u16'; readonly data: Uint16Array } | { readonly…`

### DecomposedTransform

- **Kind**: `interface`
- **Signature**: `interface DecomposedTransform { translation; rotation; scale }`

| Member | Required | Type |
|---|---|---|
| `translation` | yes | `Vec3Tuple` |
| `rotation` | yes | `Vec4Tuple` |
| `scale` | yes | `Vec3Tuple` |

### decomposeNodeTransform

- **Kind**: `function`
- **Signature**: `(node: NodeTransformJson, nodeIndex: number, diagnostics: TransformDiagnostics) => DecomposedTransform`
- **Summary**: Decompose a glTF node's transform into a POD readonly TRS triple.

### deriveGltfSourceKeys

- **Kind**: `function`
- **Signature**: `(items: readonly GltfDocItem[]) => GltfSourceKeyResult`
- **Summary**: Require every output in a multi-output declaration to carry a unique key.

### DracoAttributeArray

- **Kind**: `type`
- **Signature**: `type DracoAttributeArray = InstanceType<NonNullable<ReturnType<typeof accessorStorage>>>`

### DracoCompressionJson

- **Kind**: `interface`
- **Signature**: `interface DracoCompressionJson { bufferView; attributes }`

| Member | Required | Type |
|---|---|---|
| `bufferView` | yes | `number` |
| `attributes` | yes | `Readonly<Record<string, number>>` |

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### EXTENSION_ALLOWLIST

- **Kind**: `const`
- **Signature**: `readonly string[]`
- **Summary**: Public supported extension list used by the required/used declaration gate.

### ExtensionsCheckResult

- **Kind**: `interface`
- **Signature**: `interface ExtensionsCheckResult { unsupportedUsed }`

| Member | Required | Type |
|---|---|---|
| `unsupportedUsed` | yes | `readonly string[]` |

### ExternalLoader

- **Kind**: `type`
- **Signature**: `type ExternalLoader = (uri: string) => Promise<ArrayBuffer>`

### GlbChunks

- **Kind**: `interface`
- **Signature**: `interface GlbChunks { version; length; jsonChunk; binChunk? }`
- **Summary**: Result payload of {@link parseGlbChunks}.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `number` |
| `length` | yes | `number` |
| `jsonChunk` | yes | `Uint8Array` |
| `binChunk` | no | `Uint8Array` |

### GLTF_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof DetailFor, string>>`

### GltfAccessorTypeMismatchDetail

- **Kind**: `interface`
- **Signature**: `interface GltfAccessorTypeMismatchDetail { accessorIndex; reason }`
- **Summary**: `gltf-accessor-type-mismatch` payload with a closed reason discriminator.

| Member | Required | Type |
|---|---|---|
| `accessorIndex` | yes | `number` |
| `reason` | yes | `'sparse' \| 'layout' \| 'unknownComponentType'` |

### GltfAnimationCubicsplineUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfAnimationCubicsplineUnsupportedDetail { animationIndex; samplerIndex }`
- **Summary**: `gltf-animation-cubicspline-unsupported` payload: CUBICSPLINE sampler.

| Member | Required | Type |
|---|---|---|
| `animationIndex` | yes | `number` |
| `samplerIndex` | yes | `number` |

### GltfAssetPack

- **Kind**: `interface`
- **Signature**: `interface GltfAssetPack { meta; subAssets }`

| Member | Required | Type |
|---|---|---|
| `meta` | yes | `GltfMetaJson` |
| `subAssets` | yes | `readonly ImportSubAsset[]` |

### GltfAssetPackResult

- **Kind**: `type`
- **Signature**: `type GltfAssetPackResult = Result<GltfAssetPack, GltfSourceKeyError | GltfError>`

### GltfBridgeContext

- **Kind**: `interface`
- **Signature**: `interface GltfBridgeContext { meshHandles; materialHandles; skeletonGuidBySkinIndex? }`

| Member | Required | Type |
|---|---|---|
| `meshHandles` | yes | `ReadonlyMap<number, AssetHandle<'mesh'>>` |
| `materialHandles` | yes | `ReadonlyMap<number, AssetHandle<'material'>>` |
| `skeletonGuidBySkinIndex` | no | `ReadonlyMap<number, string>` |

### GltfBufferOutOfBoundsDetail

- **Kind**: `interface`
- **Signature**: `interface GltfBufferOutOfBoundsDetail { accessor; byteOffset; byteLength; bufferIndex }`
- **Summary**: `gltf-buffer-out-of-bounds` payload: accessor + bufferView coordinates.

| Member | Required | Type |
|---|---|---|
| `accessor` | yes | `number` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |
| `bufferIndex` | yes | `number` |

### GltfCameraIr

- **Kind**: `type`
- **Signature**: `type GltfCameraIr = | { readonly projection: 0; readonly autoAspect: boolean; readonly fov: number; readonly aspect: number; readonly near: number; readonly far: number; } | { readonly projection: 1;…`

### GltfColorAccessorMalformedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfColorAccessorMalformedDetail { semantic; accessorIndex; reason; expectedCount?; expectedRange? }`

| Member | Required | Type |
|---|---|---|
| `semantic` | yes | `'COLOR_0'` |
| `accessorIndex` | yes | `number` |
| `reason` | yes | `'count' \| 'bounds' \| 'finite' \| 'range' \| 'reference'` |
| `expectedCount` | no | `string` |
| `expectedRange` | no | `string` |

### GltfColorAccessorUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfColorAccessorUnsupportedDetail { semantic; accessorIndex; reason; expectedType?; expectedComponent?; expectedNormalized? }`

| Member | Required | Type |
|---|---|---|
| `semantic` | yes | `'COLOR_0'` |
| `accessorIndex` | yes | `number` |
| `reason` | yes | `'component' \| 'type' \| 'normalized' \| 'sparse' \| 'morph'` |
| `expectedType` | no | `string` |
| `expectedComponent` | no | `string` |
| `expectedNormalized` | no | `boolean` |

### GltfDiagnosticsIr

- **Kind**: `interface`
- **Signature**: `interface GltfDiagnosticsIr { nodeNames; unsupportedExtensions; matrixTrsCoexistNodes }`

| Member | Required | Type |
|---|---|---|
| `nodeNames` | yes | `readonly string[]` |
| `unsupportedExtensions` | yes | `readonly string[]` |
| `matrixTrsCoexistNodes` | yes | `readonly number[]` |

### GltfDoc

- **Kind**: `interface`
- **Signature**: `interface GltfDoc { meshes; materials; nodes; scenes; textures; images; samplers; skeletons, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `meshes` | yes | `readonly GltfMeshIr[]` |
| `materials` | yes | `readonly GltfMaterialIr[]` |
| `nodes` | yes | `readonly GltfNodeIr[]` |
| `scenes` | yes | `readonly GltfSceneIr[]` |
| `textures` | yes | `readonly GltfTextureIr[] \| undefined` |
| `images` | yes | `readonly GltfImageIr[] \| undefined` |
| `samplers` | yes | `readonly GltfSamplerIr[] \| undefined` |
| `skeletons` | yes | `readonly SkeletonPod[]` |
| `animationClips` | yes | `readonly GltfAnimationClipRecord[]` |
| `defaultSceneIndex` | yes | `number` |
| `diagnostics` | yes | `GltfDiagnosticsIr` |
| `lights` | no | `readonly GltfPunctualLightIr[]` |
| `extensions` | no | `{ readonly KHR_lights_punctual?: { readonly lights?: readonly GltfPunctualLightIr[] }; }` |
| `lod` | no | `GltfLodRelation` |

### GltfDocItem

- **Kind**: `interface`
- **Signature**: `interface GltfDocItem { kind; sourceIndex; name? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `sourceIndex` | yes | `number` |
| `name` | no | `string` |

### gltfDocToSceneAsset

- **Kind**: `function`
- **Signature**: `(doc: GltfDoc, ctx: GltfBridgeContext) => SceneAsset`
- **Summary**: Convert a parsed GltfDoc into a SceneAsset POD.

### GltfDracoDecodeCapability

- **Kind**: `interface`
- **Signature**: `interface GltfDracoDecodeCapability { decode }`
- **Summary**: Decoder produces raw accessor components; normalized integer attributes stay integers.

| Member | Required | Type |
|---|---|---|
| `decode` | yes | `(input: { readonly source: Uint8Array; readonly attributes: Readonly< Record<string, { readonly id:…` |

### gltfErr

- **Kind**: `function`
- **Signature**: `<C extends GltfErrorCode>(code: C, detail: DetailFor[C]) => Extract<GltfError, { readonly code: C; }>`
- **Summary**: Build a fully-typed GltfError.

### GltfError

- **Kind**: `type`
- **Signature**: `type GltfError = { readonly [C in GltfErrorCode]: { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: DetailFor[C]; }; }[GltfErrorCode]`

### GltfErrorCode

- **Kind**: `type`
- **Signature**: `type GltfErrorCode = keyof DetailFor`

### GltfErrorDetail

- **Kind**: `type`
- **Signature**: `type GltfErrorDetail = DetailFor[GltfErrorCode]`
- **Summary**: Discriminated detail family unifying all 19 GltfError variants.

### GltfExtensionsJson

- **Kind**: `interface`
- **Signature**: `interface GltfExtensionsJson { extensionsRequired?; extensionsUsed? }`

| Member | Required | Type |
|---|---|---|
| `extensionsRequired` | no | `readonly string[]` |
| `extensionsUsed` | no | `readonly string[]` |

### GltfExtensionUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfExtensionUnsupportedDetail { extension; source }`
- **Summary**: `gltf-extension-unsupported` payload: extension name + which array it appeared in.

| Member | Required | Type |
|---|---|---|
| `extension` | yes | `string` |
| `source` | yes | `'extensionsRequired' \| 'extensionsUsed'` |

### GltfHeaderJson

- **Kind**: `interface`
- **Signature**: `interface GltfHeaderJson { asset? }`
- **Summary**: Minimal JSON shape touched by the version gate.

| Member | Required | Type |
|---|---|---|
| `asset` | no | `{ readonly version?: string }` |

### GltfImageExtractFailedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfImageExtractFailedDetail { imageIndex; source; reason }`
- **Summary**: `gltf-image-extract-failed` payload: image bytes extraction failure.

| Member | Required | Type |
|---|---|---|
| `imageIndex` | yes | `number` |
| `source` | yes | `'bufferView' \| 'data-uri' \| 'external-uri'` |
| `reason` | yes | `string` |

### GltfImageIr

- **Kind**: `interface`
- **Signature**: `interface GltfImageIr { name?; mimeType?; source }`
- **Summary**: Source locators are resolved while the parser owns their backing buffers.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `mimeType` | no | `string` |
| `source` | yes | `\| { readonly kind: 'bufferView'; readonly bytes: Result<Uint8Array, string> } \| { readonly kind: 'd…` |

### GltfImageMimeUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfImageMimeUnsupportedDetail { mimeType }`
- **Summary**: `gltf-image-mime-unsupported` payload: rejected MIME type.

| Member | Required | Type |
|---|---|---|
| `mimeType` | yes | `string` |

### gltfImporter

- **Kind**: `const`
- **Signature**: `Importer`
- **Summary**: Importer for hosts that provide an optional build-only Meshopt decoder.

### GltfInstancingCountMismatchDetail

- **Kind**: `interface`
- **Signature**: `interface GltfInstancingCountMismatchDetail { nodeIndex; accessor; expectedCount; actualCount }`
- **Summary**: `gltf-instancing-count-mismatch` payload: TRS accessor count disagreement.

| Member | Required | Type |
|---|---|---|
| `nodeIndex` | yes | `number` |
| `accessor` | yes | `'TRANSLATION' \| 'ROTATION' \| 'SCALE'` |
| `expectedCount` | yes | `number` |
| `actualCount` | yes | `number` |

### GltfLodRelation

- **Kind**: `interface`
- **Signature**: `interface GltfLodRelation { rootNode; lodNodeIds; screenSizes; groups }`

| Member | Required | Type |
|---|---|---|
| `rootNode` | yes | `number` |
| `lodNodeIds` | yes | `readonly number[]` |
| `screenSizes` | yes | `readonly number[]` |
| `groups` | yes | `readonly GltfLodGroup[]` |

### GltfMalformedHeaderDetail

- **Kind**: `interface`
- **Signature**: `interface GltfMalformedHeaderDetail { filePath; byteOffset; magic? }`
- **Summary**: `gltf-malformed-header` payload: GLB magic / chunk header surface.

| Member | Required | Type |
|---|---|---|
| `filePath` | yes | `string` |
| `byteOffset` | yes | `number` |
| `magic` | no | `number` |

### GltfMaterialIr

- **Kind**: `interface`
- **Signature**: `interface GltfMaterialIr { name?; baseColorFactor; emissiveFactor?; emissiveStrength?; unlit?; baseColorTexture?; emissiveTexture?; metallicFactor, … (+53) }`

### GltfMaterialPhysicalInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface GltfMaterialPhysicalInvalidDetail { extension; field; reason; actual? }`

| Member | Required | Type |
|---|---|---|
| `extension` | yes | `\| 'KHR_materials_clearcoat' \| 'KHR_materials_anisotropy' \| 'KHR_materials_sheen' \| 'KHR_materials_i…` |
| `field` | yes | `string` |
| `reason` | yes | `'type' \| 'range' \| 'non-finite'` |
| `actual` | no | `unknown` |

### GltfMaterialTransmissionInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface GltfMaterialTransmissionInvalidDetail { extension; field; reason; actual? }`

| Member | Required | Type |
|---|---|---|
| `extension` | yes | `'KHR_materials_transmission' \| 'KHR_materials_ior' \| 'KHR_materials_volume'` |
| `field` | yes | `string` |
| `reason` | yes | `'type' \| 'range' \| 'non-finite' \| 'blend'` |
| `actual` | no | `unknown` |

### GltfMeshIr

- **Kind**: `interface`
- **Signature**: `interface GltfMeshIr { name?; positions; normals?; texcoord0?; texcoord1?; texcoord2?; texcoord3?; texcoord4?, … (+12) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `positions` | yes | `Float32Array` |
| `normals` | no | `Float32Array` |
| `texcoord0` | no | `Float32Array` |
| `texcoord1` | no | `Float32Array` |
| `texcoord2` | no | `Float32Array` |
| `texcoord3` | no | `Float32Array` |
| `texcoord4` | no | `Float32Array` |
| `texcoord5` | no | `Float32Array` |
| `texcoord6` | no | `Float32Array` |
| `texcoord7` | no | `Float32Array` |
| `tangents` | no | `Float32Array` |
| `colors0` | no | `Float32Array` |
| `joints0` | no | `Uint16Array` |
| `weights0` | no | `GltfSkinWeights` |
| `morphTargets` | no | `readonly { readonly position?: Float32Array; readonly normal?: Float32Array; readonly tangent?: Flo…` |
| `morphWeights` | no | `Float32Array` |
| `indices` | no | `Uint16Array \| Uint32Array` |
| `materialIndex` | yes | `number \| null` |
| `meshIndex` | yes | `number` |

### GltfMetaJson

- **Kind**: `interface`
- **Signature**: `interface GltfMetaJson { schemaVersion; kind; importer; source; subAssets; sourceOverrides?; sourceOverrideDescriptors?; importSettings }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `1` |
| `kind` | yes | `'external-asset-package'` |
| `importer` | yes | `'gltf'` |
| `source` | yes | `string` |
| `subAssets` | yes | `readonly ImportSubAsset[]` |
| `sourceOverrides` | no | `\| Readonly<Record<string, Readonly<Record<string, unknown>>>> \| undefined` |
| `sourceOverrideDescriptors` | no | `readonly SourceOverrideDescriptor[]` |
| `importSettings` | yes | `{ readonly defaultSceneIndex: number; readonly standardMaterialGuid?: string; readonly downscaleMax…` |

### GltfMetaMissingDetail

- **Kind**: `interface`
- **Signature**: `interface GltfMetaMissingDetail { filePath; expectedMetaPath }`
- **Summary**: `gltf-meta-missing` payload: source path + expected sidecar path.

| Member | Required | Type |
|---|---|---|
| `filePath` | yes | `string` |
| `expectedMetaPath` | yes | `string` |

### GltfMorphInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface GltfMorphInvalidDetail { meshIndex; primitiveIndex; reason; targetCount; attributeCount; vertexCount }`

| Member | Required | Type |
|---|---|---|
| `meshIndex` | yes | `number` |
| `primitiveIndex` | yes | `number` |
| `reason` | yes | `\| 'target-count-exceeded' \| 'attribute-count-exceeded' \| 'attribute-length-mismatch' \| 'weights-len…` |
| `targetCount` | yes | `number` |
| `attributeCount` | yes | `number` |
| `vertexCount` | yes | `number` |

### GltfMorphUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfMorphUnsupportedDetail { animationIndex; channelIndex; nodeIndex }`
- **Summary**: `gltf-morph-unsupported` payload: channel targeting morph weights.

| Member | Required | Type |
|---|---|---|
| `animationIndex` | yes | `number` |
| `channelIndex` | yes | `number` |
| `nodeIndex` | yes | `number` |

### GltfNodeIr

- **Kind**: `interface`
- **Signature**: `interface GltfNodeIr { name?; transform; meshIndex; morphWeights?; skinIndex; children; instancing?; camera, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `transform` | yes | `DecomposedTransform` |
| `meshIndex` | yes | `number \| null` |
| `morphWeights` | no | `Float32Array` |
| `skinIndex` | yes | `number \| null` |
| `children` | yes | `readonly number[]` |
| `instancing` | no | `NodeInstancingIr` |
| `camera` | yes | `GltfCameraIr \| null` |
| `lightIndex` | no | `number \| null` |

### GltfNormalTextureInfoIr

- **Kind**: `interface`
- **Signature**: `interface GltfNormalTextureInfoIr { scale? }`

| Member | Required | Type |
|---|---|---|
| `scale` | no | `number` |

### GltfOcclusionTextureInfoIr

- **Kind**: `interface`
- **Signature**: `interface GltfOcclusionTextureInfoIr { strength? }`

| Member | Required | Type |
|---|---|---|
| `strength` | no | `number` |

### GltfParseError

- **Kind**: `type`
- **Signature**: `type GltfParseError = GltfError | ImportError`

### GltfSamplerIr

- **Kind**: `interface`
- **Signature**: `interface GltfSamplerIr { magFilter?; minFilter?; wrapS; wrapT; name? }`

| Member | Required | Type |
|---|---|---|
| `magFilter` | no | `number` |
| `minFilter` | no | `number` |
| `wrapS` | yes | `number` |
| `wrapT` | yes | `number` |
| `name` | no | `string` |

### GltfSceneIr

- **Kind**: `interface`
- **Signature**: `interface GltfSceneIr { name?; nodes }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `nodes` | yes | `readonly number[]` |

### GltfSkinAttrAsymmetricDetail

- **Kind**: `interface`
- **Signature**: `interface GltfSkinAttrAsymmetricDetail { meshIndex; primitiveIndex; hasJoints; hasWeights }`
- **Summary**: `gltf-skin-attr-asymmetric` payload: JOINTS_0/WEIGHTS_0 paired-presence fail.

| Member | Required | Type |
|---|---|---|
| `meshIndex` | yes | `number` |
| `primitiveIndex` | yes | `number` |
| `hasJoints` | yes | `boolean` |
| `hasWeights` | yes | `boolean` |

### GltfSkinJointCountExceededDetail

- **Kind**: `interface`
- **Signature**: `interface GltfSkinJointCountExceededDetail { skinIndex; jointCount; maxJoints }`
- **Summary**: `gltf-skin-joint-count-exceeded` payload: skin joint count exceeds MAX_JOINTS.

| Member | Required | Type |
|---|---|---|
| `skinIndex` | yes | `number` |
| `jointCount` | yes | `number` |
| `maxJoints` | yes | `number` |

### GltfSkinJointNameMissingDetail

- **Kind**: `interface`
- **Signature**: `interface GltfSkinJointNameMissingDetail { reason; skinIndex; jointPathIndex; nodeIndex }`
- **Summary**: `gltf-skin-joint-name-missing` payload: joint node has no name.

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `'name-missing' \| 'hierarchy-cycle'` |
| `skinIndex` | yes | `number` |
| `jointPathIndex` | yes | `number` |
| `nodeIndex` | yes | `number` |

### GltfSourceKeyConflictEntry

- **Kind**: `interface`
- **Signature**: `interface GltfSourceKeyConflictEntry { kind; name; sourceIndex }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `name` | yes | `string \| null` |
| `sourceIndex` | yes | `number` |

### GltfSourceKeyError

- **Kind**: `type`
- **Signature**: `type GltfSourceKeyError = | (GltfSourceKeyErrorBase & { readonly code: 'missing-source-key'; readonly detail: { readonly sourceIndices: readonly number[] }; }) | (GltfSourceKeyErrorBase & { readonly …`

### GltfSourceKeyErrorCode

- **Kind**: `type`
- **Signature**: `type GltfSourceKeyErrorCode = GltfSourceKeyError['code']`

### GltfSourceKeyResult

- **Kind**: `type`
- **Signature**: `type GltfSourceKeyResult = | { readonly ok: true; readonly items: readonly (GltfDocItem & { readonly sourceKey: string })[]; } | { readonly ok: false; readonly error: GltfSourceKeyError }`

### GltfTextureInfoIr

- **Kind**: `interface`
- **Signature**: `interface GltfTextureInfoIr { texture; sampler?; texCoord?; transform? }`

| Member | Required | Type |
|---|---|---|
| `texture` | yes | `number` |
| `sampler` | no | `number` |
| `texCoord` | no | `number` |
| `transform` | no | `GltfTextureTransformIr` |

### GltfTextureIr

- **Kind**: `interface`
- **Signature**: `interface GltfTextureIr { sampler?; source; name? }`

| Member | Required | Type |
|---|---|---|
| `sampler` | no | `number` |
| `source` | yes | `number` |
| `name` | no | `string` |

### GltfTextureLoadFailedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfTextureLoadFailedDetail { uri }`
- **Summary**: `gltf-texture-load-failed` payload: URI that failed to load.

| Member | Required | Type |
|---|---|---|
| `uri` | yes | `string` |

### GltfTextureTransformIr

- **Kind**: `interface`
- **Signature**: `interface GltfTextureTransformIr { offset?; rotation?; scale? }`

| Member | Required | Type |
|---|---|---|
| `offset` | no | `readonly [number, number]` |
| `rotation` | no | `number` |
| `scale` | no | `readonly [number, number]` |

### GltfVersionUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface GltfVersionUnsupportedDetail { filePath; actualVersion }`
- **Summary**: `gltf-version-unsupported` payload: surfaced asset.version literal.

| Member | Required | Type |
|---|---|---|
| `filePath` | yes | `string` |
| `actualVersion` | yes | `string` |

### MaterialBridgeContext

- **Kind**: `interface`
- **Signature**: `interface MaterialBridgeContext { textureHandles?; samplerHandles?; standardRootGuid?; skinned? }`

| Member | Required | Type |
|---|---|---|
| `textureHandles` | no | `ReadonlyMap<number, MaterialTextureValue['texture']>` |
| `samplerHandles` | no | `ReadonlyMap<number, NonNullable<MaterialTextureValue['sampler']>>` |
| `standardRootGuid` | no | `AssetGuid` |
| `skinned` | no | `boolean` |

### MaterialPod

- **Kind**: `interface`
- **Signature**: `interface MaterialPod { name?; baseColorFactor; metallicFactor; roughnessFactor; baseColorTextureIndex?; metallicRoughnessTextureIndex?; normalTextureIndex?; occlusionTextureIndex?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `baseColorFactor` | yes | `readonly [number, number, number, number]` |
| `metallicFactor` | yes | `number` |
| `roughnessFactor` | yes | `number` |
| `baseColorTextureIndex` | no | `number` |
| `metallicRoughnessTextureIndex` | no | `number` |
| `normalTextureIndex` | no | `number` |
| `occlusionTextureIndex` | no | `number` |
| `emissiveTextureIndex` | no | `number` |
| `specularTintTextureIndex` | no | `number` |
| `textureBindings` | no | `readonly MaterialTextureBindingPod[]` |

### meshIrToMeshAsset

- **Kind**: `function`
- **Signature**: `(prims: readonly GltfMeshIr[], materials?: MeshMaterialSlotSource) => Result<MeshAsset, GltfError>`
- **Summary**: Convert parsed `GltfMeshIr` primitives sharing a meshIndex into one `MeshAsset` POD.

### MeshJson

- **Kind**: `interface`
- **Signature**: `interface MeshJson { name?; weights?; primitives }`

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `weights` | no | `readonly number[]` |
| `primitives` | yes | `readonly MeshPrimitiveJson[]` |

### MeshPod

- **Kind**: `interface`
- **Signature**: `interface MeshPod { name?; vertices; indices?; attributes; morphTargets?; morphWeights?; submeshes; sourceIndex }`
- **Summary**: MeshPod: pre-kind geometric data IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `vertices` | yes | `Float32Array` |
| `indices` | no | `Uint16Array \| Uint32Array` |
| `attributes` | yes | `Record<string, Float32Array \| Uint16Array \| Uint32Array>` |
| `morphTargets` | no | `readonly MorphTarget[]` |
| `morphWeights` | no | `Float32Array` |
| `submeshes` | yes | `readonly MeshSubmeshPod[]` |
| `sourceIndex` | yes | `number` |

### MeshPrimitiveJson

- **Kind**: `interface`
- **Signature**: `interface MeshPrimitiveJson { extensions?; attributes?; indices?; material?; mode?; targets? }`

| Member | Required | Type |
|---|---|---|
| `extensions` | no | `{ readonly KHR_draco_mesh_compression?: DracoCompressionJson }` |
| `attributes` | no | `Record<string, number>` |
| `indices` | no | `number` |
| `material` | no | `number` |
| `mode` | no | `number` |
| `targets` | no | `ReadonlyArray<Record<string, number>>` |

### MeshSubmeshPod

- **Kind**: `interface`
- **Signature**: `interface MeshSubmeshPod { vertexCount; indexCount; indexOffset; materialIndex; topology }`
- **Summary**: Per-submesh descriptor within a MeshPod.

| Member | Required | Type |
|---|---|---|
| `vertexCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `indexOffset` | yes | `number` |
| `materialIndex` | yes | `number \| null` |
| `topology` | yes | `'triangle-list' \| 'line-list' \| 'line-strip' \| 'point-list'` |

### NodeInstancingIr

- **Kind**: `interface`
- **Signature**: `interface NodeInstancingIr { count; transforms }`

| Member | Required | Type |
|---|---|---|
| `count` | yes | `number` |
| `transforms` | yes | `Float32Array` |

### NodeTransformJson

- **Kind**: `interface`
- **Signature**: `interface NodeTransformJson { matrix?; translation?; rotation?; scale? }`
- **Summary**: Minimal node JSON shape touched by the decomposer.

| Member | Required | Type |
|---|---|---|
| `matrix` | no | `readonly number[]` |
| `translation` | no | `readonly number[]` |
| `rotation` | no | `readonly number[]` |
| `scale` | no | `readonly number[]` |

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### parseGlb

- **Kind**: `function`
- **Signature**: `(buffer: ArrayBuffer, filePath: string, options?: GltfParseOptions) => Promise<Result<GltfDoc, GltfParseError>>`
- **Summary**: Parse a GLB 2.0 binary container.

### parseGlbChunks

- **Kind**: `function`
- **Signature**: `(buffer: ArrayBuffer, filePath: string) => Result<GlbChunks, GltfError>`
- **Summary**: Split a GLB 2.0 binary container into its `JSON` chunk and optional `BIN` chunk.

### parseGltf

- **Kind**: `function`
- **Signature**: `(json: unknown, externalLoader: ExternalLoader, filePath: string, options?: GltfParseOptions) => Promise<Result<GltfDoc, GltfParseError>>`
- **Summary**: Parse a glTF 2.0 JSON document.

### parseGltfHeader

- **Kind**: `function`
- **Signature**: `(json: unknown, filePath: string) => Result<GltfHeaderJson, GltfError>`
- **Summary**: Validate the top-level `asset.version` field of a parsed glTF document.

### parseGltfLodExtension

- **Kind**: `function`
- **Signature**: `(json: unknown) => Result<GltfLodRelation, ReturnType<typeof gltfErr<"gltf-lod-invalid">>>`

### projectDracoPrimitives

- **Kind**: `function`
- **Signature**: `(sourceMeshes: readonly MeshJson[], sourceAccessors: readonly AccessorJson[], sourceViews: readonly BufferViewJson[], sourceBuffers: readonly Uint8Array[], required: readonly string[], capability?: G…`
- **Summary**: Project compressed primitives onto the ordinary accessor path, without mutating source facts.

### reimportReuseMeta

- **Kind**: `function`
- **Signature**: `(items: readonly GltfDocItem[], existingMeta: GltfMetaJson | undefined) => ReimportReuseResult`
- **Summary**: Apply the two-stage reuse algorithm to a freshly parsed item list.

### ReimportReuseResult

- **Kind**: `type`
- **Signature**: `type ReimportReuseResult = Result<ReimportReuseValue, GltfSourceKeyError>`

### ReimportReuseValue

- **Kind**: `interface`
- **Signature**: `interface ReimportReuseValue { subAssets }`

| Member | Required | Type |
|---|---|---|
| `subAssets` | yes | `readonly ImportSubAsset[]` |

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### SceneEntityPod

- **Kind**: `interface`
- **Signature**: `interface SceneEntityPod { name; transform; meshIndex; children }`
- **Summary**: A single entity node within a ScenePod hierarchy.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `transform` | yes | `{ readonly translation: readonly [number, number, number]; readonly rotation: readonly [number, num…` |
| `meshIndex` | yes | `number \| null` |
| `children` | yes | `readonly number[]` |

### ScenePod

- **Kind**: `interface`
- **Signature**: `interface ScenePod { name?; entities; rootEntityIndex }`
- **Summary**: ScenePod: entity hierarchy IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `entities` | yes | `readonly SceneEntityPod[]` |
| `rootEntityIndex` | yes | `number` |

### SkeletonPod

- **Kind**: `interface`
- **Signature**: `interface SkeletonPod { jointPaths }`
- **Summary**: SkeletonPod: skeleton joint data IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `jointPaths` | yes | `readonly string[]` |

### SkinPod

- **Kind**: `interface`
- **Signature**: `interface SkinPod { jointPaths; vertexCount; influences }`
- **Summary**: SkinPod: vertex skinning data IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `jointPaths` | yes | `readonly string[]` |
| `vertexCount` | yes | `number` |
| `influences` | yes | `readonly SkinVertexInfluencePod[]` |

### SkinVertexInfluencePod

- **Kind**: `interface`
- **Signature**: `interface SkinVertexInfluencePod { jointIndices; jointWeights }`
- **Summary**: Per-vertex joint influence descriptor.

| Member | Required | Type |
|---|---|---|
| `jointIndices` | yes | `Uint16Array` |
| `jointWeights` | yes | `Float32Array` |

### sourceKeyForGltfOutput

- **Kind**: `function`
- **Signature**: `(item: Pick<GltfDocItem, "kind" | "name">) => string | undefined`
- **Summary**: Derive a semantic glTF key; sourceIndex and source path are never inputs.

### subAssetKey

- **Kind**: `function`
- **Signature**: `(item: GltfDocItem) => SubAssetKey`

### SubAssetKey

- **Kind**: `interface`
- **Signature**: `interface SubAssetKey { kind; name; indexFallback }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `name` | yes | `string \| null` |
| `indexFallback` | yes | `string` |

### TexturePod

- **Kind**: `interface`
- **Signature**: `interface TexturePod { name?; filePath; relativeFilePath?; absoluteFilePath?; embeddedBytes?; type?; sourceIndex }`
- **Summary**: TexturePod: external texture reference IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `filePath` | yes | `string` |
| `relativeFilePath` | no | `string` |
| `absoluteFilePath` | no | `string` |
| `embeddedBytes` | no | `Uint8Array` |
| `type` | no | `'file' \| 'layered' \| 'procedural' \| 'shader' \| 'unknown'` |
| `sourceIndex` | yes | `number` |

### toAssetPack

- **Kind**: `function`
- **Signature**: `(doc: GltfDoc, existingMeta: GltfMetaJson | undefined, source: string) => GltfAssetPackResult`
- **Summary**: Project a parsed `GltfDoc` into the disk-shape `<source>.meta.json` plus `subAssets[]`.

### toMaterialAsset

- **Kind**: `function`
- **Signature**: `(mat: GltfMaterialIr, ctx?: MaterialBridgeContext) => MaterialAsset`
- **Summary**: Convert a parsed GltfMaterialIr into a standard-root derived MaterialAsset.

### TransformDiagnostics

- **Kind**: `interface`
- **Signature**: `interface TransformDiagnostics { matrixTrsCoexistNodes }`
- **Summary**: Mutable diagnostics accumulator (writes to .matrixTrsCoexistNodes only).

| Member | Required | Type |
|---|---|---|
| `matrixTrsCoexistNodes` | yes | `number[]` |

### validateMaterialTangentInputs

- **Kind**: `function`
- **Signature**: `(mat: GltfMaterialIr, mesh: GltfMeshIr, layer?: string) => Result<void, MaterialError>`

### validateMaterialUvSets

- **Kind**: `function`
- **Signature**: `(mat: GltfMaterialIr, primitive: string, availableSets: readonly number[]) => Result<void, MaterialError>`

### Vec3Tuple

- **Kind**: `type`
- **Signature**: `type Vec3Tuple = readonly [number, number, number]`
- **Summary**: glTF VEC3 literal accepted by node.translation / node.scale.

### Vec4Tuple

- **Kind**: `type`
- **Signature**: `type Vec4Tuple = readonly [number, number, number, number]`
- **Summary**: glTF VEC4 quaternion literal accepted by node.rotation.
