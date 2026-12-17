# @forgeax/engine/types

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 814 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/types';
```

## 导出符号

### addLoadPhases

- **类型**: `function`
- **签名**: `(phases: readonly LoadPhaseDefinition[]) => void`
- **说明**: Append App-defined phases to the active session.

### addLoadWork

- **类型**: `function`
- **签名**: `(phase: string, work: LoadWork) => void`
- **说明**: Add work to `phase` in this realm.

### AddressMode

- **类型**: `type`
- **签名**: `type AddressMode = GPUAddressMode`
- **说明**: GPU address mode ('clamp-to-edge' / 'repeat' / 'mirror-repeat').

### AnimationChannel

- **类型**: `type`
- **签名**: `type AnimationChannel = AnimationTransformChannel | AnimationPropertyChannel`

### AnimationClip

- **类型**: `interface`
- **签名**: `interface AnimationClip { kind; duration; channels; events? }`
- **说明**: Animation clip asset POD shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'animation-clip'` |
| `duration` | 是 | `number` |
| `channels` | 是 | `readonly AnimationChannel[]` |
| `events` | 否 | `readonly AnimationTimelineKey[]` |

### AnimationClipPod

- **类型**: `interface`
- **签名**: `interface AnimationClipPod { name?; duration; channels }`
- **说明**: AnimationClipPod: keyframe animation clip IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `duration` | 是 | `number` |
| `channels` | 是 | `readonly AnimationTransformChannel[]` |

### AnimationGraph

- **类型**: `interface`
- **签名**: `interface AnimationGraph { kind; nodes; root }`
- **说明**: AnimationGraph asset POD — a Clip/Blend/Add DAG with per-node static weights.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'animation-graph'` |
| `nodes` | 是 | `readonly AnimationGraphNode[]` |
| `root` | 是 | `number` |

### AnimationGraphAddNode

- **类型**: `interface`
- **签名**: `interface AnimationGraphAddNode { type; base; additive; weight }`
- **说明**: Add node — non-normalizing additive stack (requirements AC-05).

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'add'` |
| `base` | 是 | `number` |
| `additive` | 是 | `readonly number[]` |
| `weight` | 是 | `number` |

### AnimationGraphBlendNode

- **类型**: `interface`
- **签名**: `interface AnimationGraphBlendNode { type; children; weight }`
- **说明**: Blend node — normalizing lerp over its children (requirements AC-04).

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'blend'` |
| `children` | 是 | `readonly number[]` |
| `weight` | 是 | `number` |

### AnimationGraphClipNode

- **类型**: `interface`
- **签名**: `interface AnimationGraphClipNode { type; clip; weight }`
- **说明**: Clip leaf node — samples a single `asset<animation-clip>` at the node's runtime seek-time (M3 evaluation).

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `'clip'` |
| `clip` | 是 | `string \| AssetHandle<'animation-clip'>` |
| `weight` | 是 | `number` |

### AnimationGraphNode

- **类型**: `type`
- **签名**: `type AnimationGraphNode = | AnimationGraphClipNode | AnimationGraphBlendNode | AnimationGraphAddNode`
- **说明**: Closed node union — exactly three variants (clip / blend / add).

### AnimationMask

- **类型**: `interface`
- **签名**: `interface AnimationMask { defaultWeight; targets }`
- **说明**: Reusable per-target influence.

| 成员 | 必填 | 类型 |
|---|---|---|
| `defaultWeight` | 是 | `number` |
| `targets` | 是 | `readonly { readonly targetId: AnimationTargetIdValue; readonly weight: number; }[]` |

### AnimationPropertyChannel

- **类型**: `interface`
- **签名**: `interface AnimationPropertyChannel { targetId; property; binding; sampler }`
- **说明**: An explicitly bound object/component property, using the same player clock.

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetId` | 是 | `AnimationTargetIdValue` |
| `property` | 是 | `'property'` |
| `binding` | 是 | `string` |
| `sampler` | 是 | `\| AnimationSampler \| { readonly input: Float32Array; readonly output: readonly string[] \| readonly …` |

### AnimationSampler

- **类型**: `interface`
- **签名**: `interface AnimationSampler { input; output; interpolation }`
- **说明**: Animation sampler — keyframe curve for a single animation-target-property pair.

| 成员 | 必填 | 类型 |
|---|---|---|
| `input` | 是 | `Float32Array` |
| `output` | 是 | `Float32Array` |
| `interpolation` | 是 | `'LINEAR' \| 'STEP' \| 'CUBICSPLINE'` |

### AnimationTargetIdValue

- **类型**: `type`
- **签名**: `type AnimationTargetIdValue = string & { readonly [animationTargetIdBrand]: true; }`

### AnimationTimelineAction

- **类型**: `type`
- **签名**: `type AnimationTimelineAction = | { readonly kind: 'method'; readonly name: string; readonly args: readonly (number | string | boolean | null)[]; } | { readonly kind: 'audio'; readonly clip: string | …`
- **说明**: Realm-neutral timeline commands.

### AnimationTimelineKey

- **类型**: `interface`
- **签名**: `interface AnimationTimelineKey { time; targetId; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `time` | 是 | `number` |
| `targetId` | 是 | `AnimationTargetIdValue` |
| `action` | 是 | `AnimationTimelineAction` |

### AnimationTransformChannel

- **类型**: `interface`
- **签名**: `interface AnimationTransformChannel { targetId; property; sampler }`
- **说明**: Stable target identity linking a sampler to a scene entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `targetId` | 是 | `AnimationTargetIdValue` |
| `property` | 是 | `'translation' \| 'rotation' \| 'scale' \| 'weights'` |
| `sampler` | 是 | `AnimationSampler` |

### ArtifactDescriptor

- **类型**: `interface`
- **签名**: `interface ArtifactDescriptor { delivery?; path; mediaType; assetCodec?; contentEncoding?; byteLength?; integrity?; decodedRange?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `delivery` | 否 | `'stream'` |
| `path` | 是 | `string` |
| `mediaType` | 是 | `string` |
| `assetCodec` | 否 | `AssetCodec` |
| `contentEncoding` | 否 | `ContentEncoding` |
| `byteLength` | 否 | `number` |
| `integrity` | 否 | `Integrity` |
| `decodedRange` | 否 | `{ readonly offset: number; readonly length: number; }` |
| `byteRange` | 否 | `{ readonly offset: number; readonly length: number; readonly bundleDigest: string; }` |

### ArtifactVerificationStatus

- **类型**: `type`
- **签名**: `type ArtifactVerificationStatus = 'notChecked' | 'passed' | 'failed'`

### assertMaterialAsset

- **类型**: `function`
- **签名**: `(value: unknown, context?: string) => asserts value is MaterialAsset`
- **说明**: Validate JSON-authored material descriptors at their loading boundary.

### Asset

- **类型**: `type`
- **签名**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | SoftBodyAsse…`
- **说明**: Asset discriminated union - 13 variants keyed on `.kind`.

### ASSET_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"material-circular-inheritance" | "asset-not-found" | "asset-not-ready" | "asset-fetch-failed" | "asset-reference-invalid" | "asset-cpu-data-unavailable" | "asset-owner-closed" | "ass…`

### ASSET_EVIDENCE_ERROR_HINTS

- **类型**: `const`
- **签名**: `{ 'asset-evidence-capability-missing': string; 'asset-evidence-source-conflict': string; 'asset-evidence-locator-conflict': string; 'asset-evidence-receipt-conflict': string; 'asset-evidence-digest-m…`

### ASSET_STAGE_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"import-failed" | "author-validation-failed" | "external-declaration-invalid" | "native-cook-failed" | "ddc-validation-failed" | "runtime-parse-failed" | "editor-capability-unavailabl…`

### AssetArtifactError

- **类型**: `type`
- **签名**: `type AssetArtifactError = | ErrorFields< 'asset-artifact-path-invalid', Extract<AssetArtifactErrorDetail, { readonly artifactKey: string }> > | ErrorFields< 'asset-artifact-missing', Extract<AssetArt…`

### AssetArtifactErrorCode

- **类型**: `type`
- **签名**: `type AssetArtifactErrorCode = | 'asset-artifact-path-invalid' | 'asset-artifact-missing' | 'asset-artifact-integrity-mismatch' | 'asset-artifact-media-unsupported' | 'asset-artifact-codec-unsupported…`

### AssetArtifactErrorDetail

- **类型**: `type`
- **签名**: `type AssetArtifactErrorDetail = | { readonly guid: string; readonly artifactKey: string; readonly observed: string; readonly expected: string; } | { readonly guid: string; readonly artifactKey: strin…`

### AssetArtifactReader

- **类型**: `interface`
- **签名**: `interface AssetArtifactReader { locate?; program?; read }`
- **说明**: Only verified, device-neutral input is visible to a decoder.

| 成员 | 必填 | 类型 |
|---|---|---|
| `locate` | 否 | `(descriptor: ArtifactDescriptor) => string \| undefined` |
| `program` | 否 | `(descriptor: ArtifactDescriptor) => Promise<Result<Uint8Array, AssetLoadError>>` |
| `read` | 是 | `(descriptor: ArtifactDescriptor) => Promise<Result<Uint8Array, AssetLoadError>>` |

### AssetAuthoringCapability

- **类型**: `interface`
- **签名**: `interface AssetAuthoringCapability { placement; binding; ui?; sourceOverrides? }`
- **说明**: Producer-owned placement and binding facts for one catalog asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `placement` | 是 | `AssetPlacementCapability` |
| `binding` | 是 | `AssetBindingCapability` |
| `ui` | 否 | `UiAuthoringCapability` |
| `sourceOverrides` | 否 | `readonly SourceOverrideDescriptor[]` |

### AssetAuthoringUnavailableReason

- **类型**: `interface`
- **签名**: `interface AssetAuthoringUnavailableReason { code; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'unsupported-asset-kind' \| 'missing-producer-capability'` |
| `hint` | 是 | `string` |

### AssetBindingCapability

- **类型**: `type`
- **签名**: `type AssetBindingCapability = | { readonly operation: 'bindAssetRef' | 'createMaterialThenBindAssetRef'; readonly target: AssetBindingTarget; readonly requiredSlots: 1; } | { readonly operation: 'una…`

### AssetBindingTarget

- **类型**: `interface`
- **签名**: `interface AssetBindingTarget { component; field; assetType; cardinality }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `component` | 是 | `string` |
| `field` | 是 | `string` |
| `assetType` | 是 | `string` |
| `cardinality` | 是 | `'single' \| 'array'` |

### AssetCodec

- **类型**: `interface`
- **签名**: `interface AssetCodec { name; container?; profile?; version? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `container` | 否 | `'ktx2' \| 'basis'` |
| `profile` | 否 | `string` |
| `version` | 否 | `string` |

### AssetCodecFailureDetail

- **类型**: `interface`
- **签名**: `interface AssetCodecFailureDetail { sourcePath; codecCode; codecExpected; codecHint; codecDetail; container; profile?; targetFormat?, … (+1) }`
- **说明**: Runtime projection of a codec failure without losing recovery context.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `codecCode` | 是 | `string` |
| `codecExpected` | 是 | `string` |
| `codecHint` | 是 | `string` |
| `codecDetail` | 是 | `Readonly<Record<string, unknown>>` |
| `container` | 是 | `NonNullable<AssetCodec['container']>` |
| `profile` | 否 | `string` |
| `targetFormat` | 否 | `string` |
| `capabilities` | 是 | `Readonly<{ readonly bc: boolean; readonly etc2: boolean; readonly astc: boolean; }>` |

### AssetCompression

- **类型**: `type`
- **签名**: `type AssetCompression = 'none' | 'zstd' | 'basis-etc1s' | 'basis-uastc' | 'basis-uastc-hdr'`
- **说明**: Asset compression strategy — closed literal union (SSOT, D-3 / D-9).

### AssetDecoder

- **类型**: `interface`
- **签名**: `interface AssetDecoder { references?; decode; prepare? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `references` | 否 | `'eager' \| 'deferred'` |
| `decode` | 是 | `(input: AssetDecoderInput<P>) => Promise<AssetDecoderResult<P>>` |
| `prepare` | 否 | `(value: P, context: AssetPreparationContext) => Result<P, AssetError>` |

### AssetDecoderContribution

- **类型**: `interface`
- **签名**: `interface AssetDecoderContribution { kind; decoder; consumer }`
- **说明**: Owner contribution installed into one host decoder map.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `AssetKind<P, K>` |
| `decoder` | 是 | `AssetDecoder<P>` |
| `consumer` | 是 | `string` |

### AssetDecoderContributionRef

- **类型**: `interface`
- **签名**: `interface AssetDecoderContributionRef { kind; decoder; consumer }`
- **说明**: Erased view used when one realm stores contributions for heterogeneous kinds.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `{ readonly kind: string }` |
| `decoder` | 是 | `AssetDecoder<unknown>` |
| `consumer` | 是 | `string` |

### AssetDecoderInput

- **类型**: `interface`
- **签名**: `interface AssetDecoderInput { envelope; artifacts; signal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `envelope` | 是 | `AssetEnvelopeV2<P>` |
| `artifacts` | 是 | `AssetArtifactReader` |
| `signal` | 是 | `AbortSignal` |

### AssetDecoderLease

- **类型**: `interface`
- **签名**: `interface AssetDecoderLease { kind; dispose }`
- **说明**: Releasing a lease is intentionally idempotent and has one public action.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `dispose` | 是 | `() => void` |

### AssetDecoderResult

- **类型**: `type`
- **签名**: `type AssetDecoderResult = Result<P, AssetLoadError>`

### AssetEnvelope

- **类型**: `interface`
- **签名**: `interface AssetEnvelope { guid; kind; name?; payload; refs? }`
- **说明**: Self-contained asset envelope used from import through catalog loading.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `kind` | 是 | `string` |
| `name` | 否 | `string` |
| `payload` | 是 | `P` |
| `refs` | 否 | `readonly AssetRef[]` |

### AssetEnvelopeV2

- **类型**: `interface`
- **签名**: `interface AssetEnvelopeV2 { refs; artifacts }`
- **说明**: The canonical verified asset envelope consumed by runtime decoders.

| 成员 | 必填 | 类型 |
|---|---|---|
| `refs` | 是 | `readonly string[]` |
| `artifacts` | 是 | `Readonly<Record<string, AssetRuntimeArtifactDescriptor>>` |

### AssetError

- **类型**: `class`
- **签名**: `class AssetError`
- **说明**: Structured asset error -- four-field surface (`.code` / `.expected` / `.hint` / `.message`) structurally parallel to `@forgeax/engine-rhi` `RhiError` + `@forgeax/engine-remote` `InspectorError` + `Met

### AssetErrorCode

- **类型**: `type`
- **签名**: `type AssetErrorCode = keyof typeof assetErrorHints`
- **说明**: Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp

### AssetErrorDetail

- **类型**: `type`
- **签名**: `type AssetErrorDetail = | { readonly handle: number; readonly revision: number; readonly fields?: readonly string[] } | { readonly guid: string; readonly dependencyGuid: string; readonly expectedKind…`
- **说明**: Discriminated detail union for AssetError, narrowed per AssetErrorCode.

### AssetErrorStage

- **类型**: `type`
- **签名**: `type AssetErrorStage = | 'author-validation' | 'external-declaration' | 'import' | 'native-cook' | 'ddc-validation' | 'runtime-parse' | 'editor-capability'`
- **说明**: Ordered author-to-runtime stages used by structured recovery errors.

### AssetEvidence

- **类型**: `interface`
- **签名**: `interface AssetEvidence { guid; packageUrl?; cookReceiptUrl?; source?; cook; package?; artifacts; runtime }`
- **说明**: Derived GUID evidence; use the closed states literally and follow error hints.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `packageUrl` | 否 | `string` |
| `cookReceiptUrl` | 否 | `string` |
| `source` | 否 | `SourceDeclarationEvidence` |
| `cook` | 是 | `{ readonly status: CookStatus; readonly freshness: CookFreshness; readonly receipt?: CookReceipt; }` |
| `package` | 否 | `PackageVerificationEvidence` |
| `artifacts` | 是 | `Readonly<Record<string, AssetEvidenceArtifact>>` |
| `runtime` | 是 | `{ readonly status: RuntimeEvidenceStatus; }` |

### AssetEvidenceArtifact

- **类型**: `interface`
- **签名**: `interface AssetEvidenceArtifact { descriptor; verification }`
- **说明**: Descriptor plus the explicit verification result for one package artifact.

| 成员 | 必填 | 类型 |
|---|---|---|
| `descriptor` | 是 | `ArtifactDescriptor` |
| `verification` | 是 | `ArtifactVerificationStatus` |

### AssetEvidenceError

- **类型**: `interface`
- **签名**: `interface AssetEvidenceError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `AssetEvidenceErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `AssetEvidenceErrorDetail` |

### AssetEvidenceErrorCode

- **类型**: `type`
- **签名**: `type AssetEvidenceErrorCode = keyof typeof ASSET_EVIDENCE_ERROR_HINTS`

### AssetEvidenceErrorDetail

- **类型**: `type`
- **签名**: `type AssetEvidenceErrorDetail = | { readonly capability: string; readonly stage: string } | { readonly guid: string; readonly observed: string; readonly expected: string }`

### AssetEvidenceInputs

- **类型**: `interface`
- **签名**: `interface AssetEvidenceInputs { guid; source?; sources?; locator?; locators?; receipt?; receipts?; packageVerification?, … (+4) }`
- **说明**: Inputs accepted by the pure projector; producers supply facts, not inferred status.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `source` | 否 | `SourceDeclarationEvidence` |
| `sources` | 否 | `readonly SourceDeclarationEvidence[]` |
| `locator` | 否 | `AssetEvidenceLocator` |
| `locators` | 否 | `readonly AssetEvidenceLocator[]` |
| `receipt` | 否 | `CookReceipt` |
| `receipts` | 否 | `readonly CookReceipt[]` |
| `packageVerification` | 否 | `PackageVerificationEvidence` |
| `package` | 否 | `AssetEvidencePackageInput` |
| `artifacts` | 否 | `Readonly<Record<string, ArtifactDescriptor>>` |
| `artifactVerification` | 否 | `Readonly<Record<string, ArtifactVerificationStatus>>` |
| `runtime` | 否 | `{ readonly status: RuntimeEvidenceStatus }` |

### AssetEvidenceLocator

- **类型**: `interface`
- **签名**: `interface AssetEvidenceLocator { packageUrl; cookReceiptUrl? }`
- **说明**: Catalog navigation only; the URLs locate evidence but do not prove readiness.

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageUrl` | 是 | `string` |
| `cookReceiptUrl` | 否 | `string` |

### AssetEvidencePackageInput

- **类型**: `interface`
- **签名**: `interface AssetEvidencePackageInput { guid; digest?; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `digest` | 否 | `string` |
| `artifacts` | 是 | `Readonly< Record< string, { readonly descriptor: ArtifactDescriptor; readonly verification?: Artifa…` |

### AssetEvidenceStatus

- **类型**: `type`
- **签名**: `type AssetEvidenceStatus = 'passed' | 'notChecked' | 'failed' | 'unknown'`

### AssetGuid

- **类型**: `type`
- **签名**: `type AssetGuid = Uint8Array & { readonly __guidBrand: 'AssetGuid' }`
- **说明**: 16-byte UUID brand for disk-layer asset identification.

### AssetHandle

- **类型**: `type`
- **签名**: `type AssetHandle = number & { readonly __assetTarget: Target; readonly __assetPayload: Payload; }`
- **说明**: A realm-local asset identity.

### AssetKind

- **类型**: `interface`
- **签名**: `interface AssetKind { kind; [assetKindPayload] }`
- **说明**: A host kind token binds its payload type to both decoder installation and load.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `K` |
| `[assetKindPayload]` | 是 | `(value: P) => P` |

### AssetKindPayload

- **类型**: `type`
- **签名**: `type AssetKindPayload = K extends AssetKind<infer P, string> ? P : never`

### AssetLoadError

- **类型**: `type`
- **签名**: `type AssetLoadError = | AssetLoadErrorBase<'asset-guid-invalid', { readonly guid: string }> | AssetLoadErrorBase< 'asset-kind-mismatch', { readonly guid: string; readonly expectedKind: string; readon…`

### AssetLoadErrorCode

- **类型**: `type`
- **签名**: `type AssetLoadErrorCode = | 'asset-guid-invalid' | 'asset-kind-mismatch' | 'asset-not-found' | 'asset-not-ready' | 'catalog-unavailable' | 'catalog-discontinuous' | 'asset-fetch-failed' | 'asset-inte…`

### AssetMaterialShaderRefBrokenDetail

- **类型**: `interface`
- **签名**: `interface AssetMaterialShaderRefBrokenDetail { code; materialAssetGuid; missingShaderId; materialShaderPath? }`
- **说明**: Detail for `material-shader-ref-broken` — materialShader identifier (path or GUID) could not be resolved to a registered shader.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-shader-ref-broken'` |
| `materialAssetGuid` | 是 | `string` |
| `missingShaderId` | 是 | `string` |
| `materialShaderPath` | 否 | `string` |

### AssetMeshBinContractFacts

- **类型**: `interface`
- **签名**: `interface AssetMeshBinContractFacts { field?; attribute?; elementIndex?; expectedLength?; actualLength?; actualValue?; version?; projectionVersion?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 否 | `\| 'byteLength' \| 'version' \| 'projectionVersion' \| 'mask' \| 'stride' \| 'digest' \| 'vertexBytes' \| '…` |
| `attribute` | 否 | `keyof VertexAttributeMap` |
| `elementIndex` | 否 | `number` |
| `expectedLength` | 否 | `number` |
| `actualLength` | 否 | `number` |
| `actualValue` | 否 | `'nan' \| 'positive-infinity' \| 'negative-infinity'` |
| `version` | 否 | `number` |
| `projectionVersion` | 否 | `number` |
| `mask` | 否 | `number` |
| `digest` | 否 | `string` |
| `stride` | 否 | `number` |
| `vertexCount` | 否 | `number` |
| `vertexBytes` | 否 | `number` |
| `indexCount` | 否 | `number` |
| `indexWidth` | 否 | `number` |
| `indexBytes` | 否 | `number` |
| `jsonBytes` | 否 | `number` |
| `byteLength` | 否 | `number` |

### AssetMeshBinContractViolationDetail

- **类型**: `interface`
- **签名**: `interface AssetMeshBinContractViolationDetail { code; sourceKey; reason; expected; actual }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'mesh-bin-contract-violation'` |
| `sourceKey` | 是 | `string` |
| `reason` | 是 | `AssetMeshBinContractViolationReason` |
| `expected` | 是 | `Readonly<AssetMeshBinContractFacts>` |
| `actual` | 是 | `Readonly<AssetMeshBinContractFacts>` |

### AssetMeshBinContractViolationReason

- **类型**: `type`
- **签名**: `type AssetMeshBinContractViolationReason = | 'header-truncated' | 'version-unsupported' | 'header-invalid' | 'projection-mismatch' | 'payload-length-mismatch' | 'metadata-invalid' | 'attribute-invali…`
- **说明**: Detail for `mesh-bin-contract-violation`.

### AssetPlacementCapability

- **类型**: `type`
- **签名**: `type AssetPlacementCapability = | { readonly operation: 'spawnEntity' } | { readonly operation: 'addSceneAssetToScene' } | { readonly operation: 'unavailable'; readonly reason: AssetAuthoringUnavaila…`
- **说明**: Engine-facing operation shape exposed by a producer-owned catalog row.

### AssetPreparationContext

- **类型**: `interface`
- **签名**: `interface AssetPreparationContext { reference; read }`
- **说明**: References visited by preparation become the accepted content's owned dependencies.

| 成员 | 必填 | 类型 |
|---|---|---|
| `reference` | 是 | `(value: string \| AssetHandle<K>, kind: K) => Result<AssetHandle<K>, AssetError>` |
| `read` | 是 | `(handle: AssetHandle<K, P>) => Result<P, AssetError>` |

### AssetPublicationEnvelope

- **类型**: `interface`
- **签名**: `interface AssetPublicationEnvelope { schemaVersion; sourcePath; sourceRevision; generation; digest; outputSetDigest; outputs; receipt, … (+6) }`
- **说明**: Engine-owned publication SSOT shared by pack, import, Catalog, and consumers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'asset-publication/1'` |
| `sourcePath` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `generation` | 是 | `number` |
| `digest` | 是 | `string` |
| `outputSetDigest` | 是 | `string` |
| `outputs` | 是 | `readonly AssetPublicationOutput[]` |
| `receipt` | 是 | `AssetPublicationReceipt` |
| `externalEvidence` | 是 | `readonly AssetPublicationExternalEvidence[]` |
| `failureStage` | 否 | `AssetPublicationFailureStage` |
| `failure` | 否 | `AssetPublicationFailure` |
| `current` | 否 | `AssetPublicationLocator` |
| `lastKnownGood` | 否 | `AssetPublicationLocator` |
| `recovery` | 否 | `AssetPublicationRecovery` |

### AssetPublicationEvidenceUsage

- **类型**: `type`
- **签名**: `type AssetPublicationEvidenceUsage = 'reference' | 'content' | 'both'`
- **说明**: Usage derived from producer refs and build-time content reads.

### AssetPublicationExternalEvidence

- **类型**: `interface`
- **签名**: `interface AssetPublicationExternalEvidence { guid; usage; generation?; digest? }`
- **说明**: One external dependency observed while publishing a source package.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `usage` | 是 | `AssetPublicationEvidenceUsage` |
| `generation` | 否 | `number` |
| `digest` | 否 | `string` |

### AssetPublicationFailure

- **类型**: `interface`
- **签名**: `interface AssetPublicationFailure { code; stage; sourcePath; sourceRevision?; generation?; outputGuid?; reason }`
- **说明**: Machine-readable failure and recovery facts; messages are not a protocol.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `stage` | 是 | `AssetPublicationFailureStage` |
| `sourcePath` | 是 | `string` |
| `sourceRevision` | 否 | `string` |
| `generation` | 否 | `number` |
| `outputGuid` | 否 | `string` |
| `reason` | 是 | `string` |

### AssetPublicationFailureStage

- **类型**: `type`
- **签名**: `type AssetPublicationFailureStage = | 'source' | 'output' | 'receipt' | 'route' | 'catalog' | 'cancelled'`

### assetPublicationGeneration

- **类型**: `function`
- **签名**: `(input: { readonly sourceRevision: string; readonly digest: string; readonly outputSetDigest: string; }) => number`
- **说明**: Derive a stable positive generation from the accepted publication tuple.

### AssetPublicationInput

- **类型**: `interface`
- **签名**: `interface AssetPublicationInput { sourcePath; sourceRevision; generation?; digest; packageUrl; inputFingerprint; outputs; externalEvidence }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `generation` | 否 | `number` |
| `digest` | 是 | `string` |
| `packageUrl` | 是 | `string` |
| `inputFingerprint` | 是 | `string` |
| `outputs` | 是 | `readonly AssetPublicationOutput[]` |
| `externalEvidence` | 是 | `readonly AssetPublicationExternalEvidence[]` |

### AssetPublicationLocator

- **类型**: `interface`
- **签名**: `interface AssetPublicationLocator { generation; digest; outputSetDigest; packageUrl; receiptKey }`
- **说明**: Stable locator for current or last-known-good publication recovery.

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `digest` | 是 | `string` |
| `outputSetDigest` | 是 | `string` |
| `packageUrl` | 是 | `string` |
| `receiptKey` | 是 | `string` |

### AssetPublicationOutput

- **类型**: `interface`
- **签名**: `interface AssetPublicationOutput { guid; sourceKey; kind; digest; refs }`
- **说明**: One ordinary asset output in an atomic source-package publication.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `sourceKey` | 是 | `string` |
| `kind` | 是 | `string` |
| `digest` | 是 | `string` |
| `refs` | 是 | `readonly string[]` |

### assetPublicationOutputSetDigest

- **类型**: `function`
- **签名**: `(outputs: readonly AssetPublicationOutput[]) => string`

### AssetPublicationReceipt

- **类型**: `interface`
- **签名**: `interface AssetPublicationReceipt { schemaVersion; sourcePath; sourceRevision; inputFingerprint; outputDigest; outputSetDigest; externalEvidence }`
- **说明**: Receipt facts that prove the complete output set and dependency closure.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'asset-publication-receipt/1'` |
| `sourcePath` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `inputFingerprint` | 是 | `string` |
| `outputDigest` | 是 | `string` |
| `outputSetDigest` | 是 | `string` |
| `externalEvidence` | 是 | `readonly AssetPublicationExternalEvidence[]` |

### assetPublicationReceiptMatches

- **类型**: `function`
- **签名**: `(publication: AssetPublicationEnvelope) => boolean`
- **说明**: Compare the receipt fields common to every publication reader.

### AssetPublicationRecovery

- **类型**: `interface`
- **签名**: `interface AssetPublicationRecovery { retryable; preserveCurrent; useLastKnownGood; actions }`
- **说明**: Actions a consumer can execute after a candidate publication is rejected.

| 成员 | 必填 | 类型 |
|---|---|---|
| `retryable` | 是 | `boolean` |
| `preserveCurrent` | 是 | `boolean` |
| `useLastKnownGood` | 是 | `boolean` |
| `actions` | 是 | `readonly string[]` |

### AssetPublicationTuple

- **类型**: `interface`
- **签名**: `interface AssetPublicationTuple { scopeId; generation; digest; outputSetDigest }`
- **说明**: The publication identity shared by one Catalog row and one Pack envelope.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scopeId` | 是 | `string` |
| `generation` | 是 | `number` |
| `digest` | 是 | `string` |
| `outputSetDigest` | 是 | `string` |

### AssetRef

- **类型**: `type`
- **签名**: `type AssetRef = [K] extends [never] ? LegacyAssetRef : LegacyAssetRef & { readonly kind: K; readonly sourceKey: string; }`

### AssetReferenceOwner

- **类型**: `interface`
- **签名**: `interface AssetReferenceOwner { identity; attach; read; validate; retain; release }`
- **说明**: ECS holds references through this seam; asset payloads never enter its stores.

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 是 | `string` |
| `attach` | 是 | `(scope: object) => Result<void, AssetError>` |
| `read` | 是 | `(handle: AssetHandle<K, P>) => Result<P, AssetError>` |
| `validate` | 是 | `(handle: number, target?: string) => Result<void, AssetError>` |
| `retain` | 是 | `(handle: number, target?: string) => Result<void, AssetError>` |
| `release` | 是 | `(handle: number) => Result<void, AssetError>` |

### AssetRegistryAction

- **类型**: `type`
- **签名**: `type AssetRegistryAction = 'load' | 'snapshot' | 'subscribe' | 'installDecoder' | 'dispose'`

### AssetRelation

- **类型**: `interface`
- **签名**: `interface AssetRelation { from; to; type; policy?; provenance }`
- **说明**: Structured graph edge emitted by a producer; consumers must preserve its fields.

| 成员 | 必填 | 类型 |
|---|---|---|
| `from` | 是 | `AssetSubjectRef` |
| `to` | 是 | `AssetSubjectRef` |
| `type` | 是 | `AssetRelationType` |
| `policy` | 否 | `AssetRelationPolicy` |
| `provenance` | 是 | `ProviderProvenance` |

### AssetRelationPolicy

- **类型**: `interface`
- **签名**: `interface AssetRelationPolicy { ownership?; lifecycle?; strength? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ownership` | 否 | `'owned' \| 'shared'` |
| `lifecycle` | 否 | `'authored' \| 'derived'` |
| `strength` | 否 | `'required' \| 'optional'` |

### AssetRelationType

- **类型**: `type`
- **签名**: `type AssetRelationType = | 'references' | 'reads' | 'depends-on' | 'owns' | 'contains' | 'produces' | 'materialized-as' | (string & {})`

### AssetRuntimeApiGroups

- **类型**: `interface`
- **签名**: `interface AssetRuntimeApiGroups { registry; catalog; decoder; failure; observation }`
- **说明**: Machine-readable grouping used by the root API manifest and static gates.

| 成员 | 必填 | 类型 |
|---|---|---|
| `registry` | 是 | `'AssetRegistry'` |
| `catalog` | 是 | `'CatalogSource'` |
| `decoder` | 是 | `'AssetDecoder'` |
| `failure` | 是 | `'AssetLoadError'` |
| `observation` | 是 | `'AssetSnapshot'` |

### AssetRuntimeArtifactDescriptor

- **类型**: `interface`
- **签名**: `interface AssetRuntimeArtifactDescriptor { contentEncoding; byteLength; integrity }`
- **说明**: Runtime validation requires every artifact integrity fact before decode.

| 成员 | 必填 | 类型 |
|---|---|---|
| `contentEncoding` | 是 | `ContentEncoding` |
| `byteLength` | 是 | `number` |
| `integrity` | 是 | `Integrity` |

### AssetStageError

- **类型**: `type`
- **签名**: `type AssetStageError = | AuthorValidationError | ExternalDeclarationError | ImportStageError | NativeCookError | DdcValidationError | RuntimeParseError | EditorCapabilityError`

### AssetStageErrorBase

- **类型**: `interface`
- **签名**: `interface AssetStageErrorBase { stage; code; expected; hint; detail; recovery }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `S` |
| `code` | 是 | `C` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `AssetStageErrorDetail` |
| `recovery` | 是 | `AssetStageRecovery` |

### AssetStageErrorCode

- **类型**: `type`
- **签名**: `type AssetStageErrorCode = AssetStageError['code']`

### AssetStageErrorDetail

- **类型**: `type`
- **签名**: `type AssetStageErrorDetail = | { readonly authoringPath: string; readonly rule: string } | { readonly sourceKey: string; readonly sourceIndex?: number } | { readonly sourcePath: string; readonly impo…`

### AssetStageRecovery

- **类型**: `interface`
- **签名**: `interface AssetStageRecovery { action; command?; retryable }`
- **说明**: AI-readable next action; it does not grant a cache or runtime write authority.

| 成员 | 必填 | 类型 |
|---|---|---|
| `action` | 是 | `string` |
| `command` | 否 | `string` |
| `retryable` | 是 | `boolean` |

### AssetSubjectRef

- **类型**: `interface`
- **签名**: `interface AssetSubjectRef { type; id }`
- **说明**: Stable producer subject identity used by relations and diagnostics.

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `AssetSubjectType` |
| `id` | 是 | `string` |

### AssetSubjectType

- **类型**: `type`
- **签名**: `type AssetSubjectType = 'asset' | 'package' | 'resource'`

### AssetTagMap

- **类型**: `interface`
- **签名**: `interface AssetTagMap { plugin; mesh; terrain; 'navigation-mesh'; texture; equirect; sampler; material, … (+15) }`
- **说明**: Asset.kind tag map - 13-member closed map keying each Asset variant `kind` literal to its TS type name string literal (D-1 path (a)).

| 成员 | 必填 | 类型 |
|---|---|---|
| `plugin` | 是 | `'PluginAsset'` |
| `mesh` | 是 | `'MeshAsset'` |
| `terrain` | 是 | `'TerrainAsset'` |
| `'navigation-mesh'` | 是 | `'NavigationMeshAsset'` |
| `texture` | 是 | `'TextureAsset'` |
| `equirect` | 是 | `'EquirectAsset'` |
| `sampler` | 是 | `'SamplerAsset'` |
| `material` | 是 | `'MaterialAsset'` |
| `scene` | 是 | `'SceneAsset'` |
| `audio` | 是 | `'AudioClipAsset'` |
| `cloth` | 是 | `'ClothAsset'` |
| `'soft-body'` | 是 | `'SoftBodyAsset'` |
| `skin` | 是 | `'SkinAsset'` |
| `skeleton` | 是 | `'SkeletonAsset'` |
| `'animation-clip'` | 是 | `'AnimationClip'` |
| `'animation-graph'` | 是 | `'AnimationGraph'` |
| `font` | 是 | `'FontAsset'` |
| `'render-pipeline'` | 是 | `'RenderPipelineAsset'` |
| `tileset` | 是 | `'TilesetAsset'` |
| `video` | 是 | `'VideoAsset'` |
| `'particle-effect'` | 是 | `'ParticleEffectAsset'` |
| `'subsurface-profile'` | 是 | `'SubsurfaceProfileAsset'` |
| `'ies-profile'` | 是 | `'IesProfileAsset'` |

### AssetTilesetRegionIndexOutOfRangeDetail

- **类型**: `interface`
- **签名**: `interface AssetTilesetRegionIndexOutOfRangeDetail { code; tilesetGuid; tileId; regionIndex; regionCount }`
- **说明**: Detail for `tileset-region-index-out-of-range` (feat-20260608 M0 baseline rebuild).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'tileset-region-index-out-of-range'` |
| `tilesetGuid` | 是 | `string` |
| `tileId` | 是 | `number` |
| `regionIndex` | 是 | `number` |
| `regionCount` | 是 | `number` |

### AssetTilesetTileEntryMalformedDetail

- **类型**: `interface`
- **签名**: `interface AssetTilesetTileEntryMalformedDetail { code; field; scope?; tileEntryIndex?; tilesetGuid; expected?; hint? }`
- **说明**: Detail for `tileset-tile-entry-malformed` (feat-20260608 M1 schema extension; plan-strategy §D-6).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'tileset-tile-entry-malformed'` |
| `field` | 是 | `\| 'widthCells' \| 'heightCells' \| 'pivotX' \| 'pivotY' \| 'collider' \| 'atlases' \| 'atlasIndex'` |
| `scope` | 否 | `'tileset-asset' \| 'tile-entry'` |
| `tileEntryIndex` | 否 | `number` |
| `tilesetGuid` | 是 | `string` |
| `expected` | 否 | `string` |
| `hint` | 否 | `string` |

### AUDIO_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"stream-failed" | "context-creation-failed" | "decode-failed" | "context-suspended" | "invalid-clip-handle" | "bus-not-found" | "control-failed", string>>`
- **说明**: Per-code `.hint` string literals SSOT (plan-strategy D-7 lock-in).

### AudioBusNotFoundDetail

- **类型**: `interface`
- **签名**: `interface AudioBusNotFoundDetail { code; attemptedBus }`
- **说明**: `bus-not-found` payload: carries the invalid bus name attempted.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'bus-not-found'` |
| `attemptedBus` | 是 | `string` |

### AudioClipAsset

- **类型**: `type`
- **签名**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### AudioCtxCreationFailedDetail

- **类型**: `interface`
- **签名**: `interface AudioCtxCreationFailedDetail { code; reason }`
- **说明**: `context-creation-failed` payload: carries the original error reason.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'context-creation-failed'` |
| `reason` | 是 | `string` |

### AudioCtxSuspendedDetail

- **类型**: `interface`
- **签名**: `interface AudioCtxSuspendedDetail { code }`
- **说明**: `context-suspended` payload: empty marker detail (no extra fields).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'context-suspended'` |

### AudioDecodeFailedDetail

- **类型**: `interface`
- **签名**: `interface AudioDecodeFailedDetail { code; reason }`
- **说明**: `decode-failed` payload: carries the original decode error reason.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'decode-failed'` |
| `reason` | 是 | `string` |

### AudioError

- **类型**: `class`
- **签名**: `class AudioError { fromDetail() }`
- **说明**: Structured audio error -- four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `@forgeax/engine-types` `AssetError` + `ImageError` + `GltfError` same-shape errors 

### AudioErrorCode

- **类型**: `type`
- **签名**: `type AudioErrorCode = AudioErrorDetail['code']`
- **说明**: Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8).

### AudioErrorDetail

- **类型**: `type`
- **签名**: `type AudioErrorDetail = | { readonly code: 'stream-failed'; readonly reason: | 'unsupported-format' | 'range-unsupported' | 'range-oversized' | 'integrity-failed' | 'network-failed' | 'budget-exceede…`
- **说明**: Discriminated detail union for `AudioError`, narrowed per `AudioError.code`.

### AudioInvalidClipHandleDetail

- **类型**: `interface`
- **签名**: `interface AudioInvalidClipHandleDetail { code; clipHandleId }`
- **说明**: `invalid-clip-handle` payload: carries the dangling handle identifier.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'invalid-clip-handle'` |
| `clipHandleId` | 是 | `number` |

### AudioStreamManifest

- **类型**: `interface`
- **签名**: `interface AudioStreamManifest { format; sampleRate; channels; frames; dataOffset; chunkFrames; hashes }`
- **说明**: Cooked PCM16 little-endian WAV window index.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'wav-pcm16/1'` |
| `sampleRate` | 是 | `number` |
| `channels` | 是 | `1 \| 2` |
| `frames` | 是 | `number` |
| `dataOffset` | 是 | `number` |
| `chunkFrames` | 是 | `number` |
| `hashes` | 是 | `readonly string[]` |

### authoringCapabilityForAssetKind

- **类型**: `function`
- **签名**: `(kind: string) => AssetAuthoringCapability`
- **说明**: Built-in defaults for legacy rows that do not carry an explicit override.

### AuthorValidationError

- **类型**: `type`
- **签名**: `type AuthorValidationError = AssetStageErrorWithDetail< 'author-validation', 'author-validation-failed', Extract<AssetStageErrorDetail, { readonly authoringPath: string }> >`

### beginLoadSession

- **类型**: `function`
- **签名**: `(id: string, phases: readonly LoadPhaseDefinition[], options?: { readonly startedAt?: number; }) => void`
- **说明**: Start measuring a load on this page.

### beginLoadTimeline

- **类型**: `function`
- **签名**: `(kind: Exclude<LoadTimelineKind, "mark">, name: string, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => (bytes?: number, endDetail?: Readonly<Record<string, LoadTimelineDetailValue>>) …`
- **说明**: Start a span and return its completion.

### beginLoadWork

- **类型**: `function`
- **签名**: `(phase: string, item?: string) => () => void`
- **说明**: Report one indeterminate unit of work and return its completion; calling the completion twice finishes once.

### BindGroupLayoutDescriptor

- **类型**: `interface`
- **签名**: `interface BindGroupLayoutDescriptor { label?; entries }`
- **说明**: Bind group layout descriptor — shape-aligned with `Pick<GPUBindGroupLayoutDescriptor, 'entries' | 'label'>` (S-9 / AC-04).

| 成员 | 必填 | 类型 |
|---|---|---|
| `label` | 否 | `string \| undefined` |
| `entries` | 是 | `readonly BindGroupLayoutEntry[]` |

### BindGroupLayoutEntry

- **类型**: `interface`
- **签名**: `interface BindGroupLayoutEntry { binding; visibility; buffer?; sampler?; texture?; storageTexture?; externalTexture? }`
- **说明**: Single bind group layout entry — shape-aligned with `@webgpu/types.GPUBindGroupLayoutEntry`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `binding` | 是 | `GPUIndex32` |
| `visibility` | 是 | `GPUShaderStageFlags` |
| `buffer` | 否 | `GPUBufferBindingLayout \| undefined` |
| `sampler` | 否 | `GPUSamplerBindingLayout \| undefined` |
| `texture` | 否 | `GPUTextureBindingLayout \| undefined` |
| `storageTexture` | 否 | `GPUStorageTextureBindingLayout \| undefined` |
| `externalTexture` | 否 | `GPUExternalTextureBindingLayout \| undefined` |

### bindLoadProgressScope

- **类型**: `function`
- **签名**: `(page: string) => void`
- **说明**: Bind a Worker realm to its page; earlier work is posted on binding.

### BuiltinAssetKind

- **类型**: `type`
- **签名**: `type BuiltinAssetKind = Asset['kind']`
- **说明**: The built-in kind vocabulary is derived from the authoritative Asset union.

### builtinAssetKinds

- **类型**: `function`
- **签名**: `() => readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton", "cloth", "soft-…`
- **说明**: The ordered built-in vocabulary.

### BuiltinAssetKindToken

- **类型**: `type`
- **签名**: `type BuiltinAssetKindToken = AssetKind< BuiltinAssetPayload<K>, K >`

### BuiltinAssetPayload

- **类型**: `type`
- **签名**: `type BuiltinAssetPayload = Extract<Asset, { kind: K }>`

### ByteCache

- **类型**: `interface`
- **签名**: `interface ByteCache { get; put }`
- **说明**: Build-only opaque byte store by string key (a host's derived data cache).

| 成员 | 必填 | 类型 |
|---|---|---|
| `get` | 是 | `(key: string) => Uint8Array \| undefined` |
| `put` | 是 | `(key: string, bytes: Uint8Array) => void` |

### canonicalizeSourceOverrides

- **类型**: `function`
- **签名**: `(value: unknown) => SourceOverrideMap | undefined`
- **说明**: Canonicalize legacy/empty override maps without changing producer payloads.

### canonicalJson

- **类型**: `function`
- **签名**: `(value: unknown) => string`
- **说明**: Key-order independent POD spelling used by Catalog and fixed asset artifacts.

### CatalogDelta

- **类型**: `interface`
- **签名**: `interface CatalogDelta { scopeId?; generation?; added; changed; removed; topology?; authority?; diagnostics?, … (+1) }`
- **说明**: A folded, neutral set of catalog-row changes keyed by stable GUID.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scopeId` | 否 | `string` |
| `generation` | 否 | `number` |
| `added` | 是 | `readonly CatalogEntry[]` |
| `changed` | 是 | `readonly CatalogEntry[]` |
| `removed` | 是 | `readonly CatalogEntry['guid'][]` |
| `topology` | 否 | `readonly TopologyDiff[]` |
| `authority` | 否 | `'authoritative' \| 'degraded'` |
| `diagnostics` | 否 | `readonly CatalogDiagnostic[]` |
| `revisions` | 否 | `CatalogRevisionWindow` |

### catalogDeltaDigest

- **类型**: `function`
- **签名**: `(delta: CatalogDelta) => string`

### CatalogDeltaValidationError

- **类型**: `type`
- **签名**: `type CatalogDeltaValidationError = ErrorFields< 'catalog-delta-invalid', { readonly field: string } >`

### CatalogDiagnostic

- **类型**: `interface`
- **签名**: `interface CatalogDiagnostic { cause?; code; severity; message?; subject?; expected?; actual?; hint?, … (+3) }`
- **说明**: Machine-readable catalog problem; consumers branch on fields, never message text.

| 成员 | 必填 | 类型 |
|---|---|---|
| `cause` | 否 | `CatalogDiagnosticCause` |
| `code` | 是 | `string` |
| `severity` | 是 | `CatalogDiagnosticSeverity` |
| `message` | 否 | `string` |
| `subject` | 否 | `AssetSubjectRef` |
| `expected` | 否 | `string` |
| `actual` | 否 | `string` |
| `hint` | 否 | `string` |
| `authority` | 否 | `'producer' \| 'pack' \| 'catalog'` |
| `evidence` | 否 | `readonly AssetSubjectRef[]` |
| `recoveryIntents` | 否 | `readonly string[]` |

### CatalogDiagnosticCause

- **类型**: `type`
- **签名**: `type CatalogDiagnosticCause = | { readonly code?: string; readonly message?: string; readonly expected?: string; readonly actual?: string; readonly hint?: string; readonly path?: string; readonly det…`
- **说明**: Bounded, JSON-safe producer failure evidence retained by the catalog transport.

### CatalogDiagnosticSeverity

- **类型**: `type`
- **签名**: `type CatalogDiagnosticSeverity = 'info' | 'warning' | 'blocking'`

### CatalogEntry

- **类型**: `interface`
- **签名**: `interface CatalogEntry { guid; packageUrl; kind; authoring?; sourcePath; packageId?; provenance?; revision?, … (+14) }`
- **说明**: One stable row from a development or build catalog snapshot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `packageUrl` | 是 | `string` |
| `kind` | 是 | `string` |
| `authoring` | 否 | `AssetAuthoringCapability` |
| `sourcePath` | 是 | `string` |
| `packageId` | 否 | `string` |
| `provenance` | 否 | `ProviderProvenance` |
| `revision` | 否 | `ResourceRevision` |
| `sourceKey` | 否 | `string` |
| `sourceIndex` | 否 | `number` |
| `sourceOverrides` | 否 | `SourceOverrideMap` |
| `sourceOverrideDescriptors` | 否 | `readonly SourceOverrideDescriptor[]` |
| `relations` | 否 | `readonly AssetRelation[]` |
| `diagnostics` | 否 | `readonly CatalogDiagnostic[]` |
| `name` | 否 | `string` |
| `cookReceiptUrl` | 否 | `string` |
| `refs` | 否 | `readonly string[]` |
| `subject` | 否 | `CatalogSubject` |
| `execution` | 否 | `CookExecution` |
| `lifecycle` | 否 | `CatalogLifecycle` |
| `projection` | 否 | `CatalogProjection` |
| `publication` | 否 | `AssetPublicationEnvelope` |

### catalogEntryDigest

- **类型**: `function`
- **签名**: `(entry: CatalogEntry) => string`
- **说明**: Canonical semantic identity for one Catalog row, independent of object key order.

### CatalogLifecycle

- **类型**: `type`
- **签名**: `type CatalogLifecycle = 'missing' | 'cooking' | 'current' | 'stale' | 'failed'`
- **说明**: Derived lifecycle states exposed by the catalog.

### CatalogOperationDescriptor

- **类型**: `interface`
- **签名**: `interface CatalogOperationDescriptor { operation; enabled; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `CatalogOperationName` |
| `enabled` | 是 | `boolean` |
| `reason` | 否 | `string` |

### CatalogOperationName

- **类型**: `type`
- **签名**: `type CatalogOperationName = | 'preview' | 'save' | 'rebuild' | 'sourceOverride' | 'instanceOverride' | 'promote'`

### CatalogOperations

- **类型**: `type`
- **签名**: `type CatalogOperations = Readonly<Record<CatalogOperationName, CatalogOperationDescriptor>>`

### catalogOperationsFor

- **类型**: `function`
- **签名**: `(input: CatalogProjectionInput) => CatalogOperations`
- **说明**: Derive operation descriptors from catalog facts only.

### CatalogProjection

- **类型**: `interface`
- **签名**: `interface CatalogProjection { operations; lastKnownGood? }`
- **说明**: The explicit three-axis projection consumed by AI-facing catalog clients.

| 成员 | 必填 | 类型 |
|---|---|---|
| `operations` | 是 | `CatalogOperations` |
| `lastKnownGood` | 否 | `{ readonly packageUrl: string; readonly receiptUrl?: string; }` |

### CatalogProjectionInput

- **类型**: `interface`
- **签名**: `interface CatalogProjectionInput { subject; execution; lifecycle }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `subject` | 是 | `CatalogSubject` |
| `execution` | 是 | `CookExecution` |
| `lifecycle` | 是 | `CatalogLifecycle` |

### CatalogRevisionPoint

- **类型**: `interface`
- **签名**: `interface CatalogRevisionPoint { rootId; revision }`
- **说明**: One producer revision point in a catalog continuity window.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rootId` | 是 | `string` |
| `revision` | 是 | `number` |

### CatalogRevisionWindow

- **类型**: `interface`
- **签名**: `interface CatalogRevisionWindow { baseline; current }`
- **说明**: Baseline/current revision sets used to reject stale or partial updates.

| 成员 | 必填 | 类型 |
|---|---|---|
| `baseline` | 是 | `readonly CatalogRevisionPoint[]` |
| `current` | 是 | `readonly CatalogRevisionPoint[]` |

### CatalogSubject

- **类型**: `type`
- **签名**: `type CatalogSubject = 'internal-asset' | 'imported-output'`
- **说明**: The producer-owned subject behind a catalog row.

### checkCatalogRevisionContinuity

- **类型**: `function`
- **签名**: `(window: CatalogRevisionWindow, hasChanges: boolean) => CatalogDiagnostic | undefined`

### ClippingContractError

- **类型**: `class`
- **签名**: `class ClippingContractError`

### ClippingOptions

- **类型**: `interface`
- **签名**: `interface ClippingOptions { planes; intersection?; clipShadows?; caps? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `planes` | 是 | `readonly ClippingPlane[]` |
| `intersection` | 否 | `boolean` |
| `clipShadows` | 否 | `boolean` |
| `caps` | 否 | `boolean` |

### ClippingPlane

- **类型**: `type`
- **签名**: `type ClippingPlane = readonly [x: number, y: number, z: number, constant: number]`
- **说明**: World-space Hessian plane: dot(normal, position) + constant < 0 is clipped.

### ClothAsset

- **类型**: `interface`
- **签名**: `interface ClothAsset { kind; version; meshGuid; meshSignature; rest; triangles; bindings }`
- **说明**: Single-layer triangular surface, baked in the display mesh's local space.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'cloth'` |
| `version` | 是 | `1` |
| `meshGuid` | 是 | `string` |
| `meshSignature` | 是 | `string` |
| `rest` | 是 | `readonly number[]` |
| `triangles` | 是 | `readonly number[]` |
| `bindings` | 是 | `readonly number[]` |

### collectLoadTimeline

- **类型**: `function`
- **签名**: `(options?: { readonly timeoutMs?: number; }) => Promise<LoadTimelineSnapshot>`
- **说明**: Collect this page's live realms.

### CompactGBufferLayout

- **类型**: `type`
- **签名**: `type CompactGBufferLayout = typeof STANDARD_GBUFFER_COMPACT_LAYOUT`

### CompareFunction

- **类型**: `type`
- **签名**: `type CompareFunction = GPUCompareFunction`
- **说明**: GPU compare function ('never' / 'less' / 'equal' / 'less-equal' / 'greater' / 'not-equal' / 'greater-equal' / 'always').

### compileMaterialColorProjection

- **类型**: `function`
- **签名**: `(parameters: readonly MaterialColorParameterSchema[], assetColorSpace?: MaterialColorSpace, overrides?: readonly MaterialColorParameterSchema[]) => (values: Readonly<Record<string, MaterialValue | nu…`
- **说明**: Bind authored transfer functions to their declaration once.

### ComponentValuesMap

- **类型**: `type`
- **签名**: `type ComponentValuesMap = { readonly [componentName: string]: Readonly<Record<string, unknown>>; }`
- **说明**: Open map shape from component name to the per-component value record authored on a `SceneEntity` (feat-20260514 w2).

### CompressedTextureFormat

- **类型**: `type`
- **签名**: `type CompressedTextureFormat = Extract< GPUTextureFormat, `bc${string}` | `etc2-${string}` | `eac-${string}` | `astc-${string}` >`

### ContentEncoding

- **类型**: `type`
- **签名**: `type ContentEncoding = 'identity' | 'zstd'`
- **说明**: Pack v2 asset-local artifact contract.

### CookExecution

- **类型**: `type`
- **签名**: `type CookExecution = 'direct' | 'cooked'`
- **说明**: Whether the runtime projection is validated directly or cooked.

### CookFreshness

- **类型**: `type`
- **签名**: `type CookFreshness = 'notApplicable' | 'current' | 'stale' | 'unknown'`

### CookOrigin

- **类型**: `type`
- **签名**: `type CookOrigin = 'authoredPack' | 'sourceMeta'`

### CookProduct

- **类型**: `interface`
- **签名**: `interface CookProduct { guid; payload; refs; artifacts; digest; receipt }`
- **说明**: Shared completed output produced by every build-time asset producer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `payload` | 是 | `P` |
| `refs` | 是 | `readonly string[]` |
| `artifacts` | 是 | `Readonly<Record<string, ArtifactDescriptor>>` |
| `digest` | 是 | `string` |
| `receipt` | 是 | `CookReceipt` |

### CookReceipt

- **类型**: `interface`
- **签名**: `interface CookReceipt { guid; origin; status; inputFingerprint; outputDigest?; error? }`
- **说明**: Producer-owned cook attempt; a receipt is evidence only for its own input fingerprint.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `origin` | 是 | `CookOrigin` |
| `status` | 是 | `CookReceiptStatus` |
| `inputFingerprint` | 是 | `string` |
| `outputDigest` | 否 | `string` |
| `error` | 否 | `{ readonly code: string; readonly expected: string; readonly hint: string; readonly detail?: unknow…` |

### CookReceiptStatus

- **类型**: `type`
- **签名**: `type CookReceiptStatus = 'loading' | 'succeeded' | 'failed'`

### CookStatus

- **类型**: `type`
- **签名**: `type CookStatus = 'notRequired' | 'notCooked' | 'failed' | 'ready' | 'unknown'`

### countExtraUvSets

- **类型**: `function`
- **签名**: `(attrs: UvAttributeSource | undefined) => number`
- **说明**: Extra UV sets beyond set 0 (= `countUvSets - 1`, floored at 0).

### countUvSets

- **类型**: `function`
- **签名**: `(attrs: UvAttributeSource | undefined) => number`
- **说明**: Total number of UV sets present in an attribute map: the highest populated `uv`/`uv1..uv7` index + 1, or 0 when none are present.

### createAssetPublication

- **类型**: `function`
- **签名**: `(input: AssetPublicationInput) => AssetPublicationEnvelope`
- **说明**: Build the complete producer-owned tuple after the package route is finalized.

### createMaterialError

- **类型**: `function`
- **签名**: `<C extends MaterialErrorCode>(code: C, detail: MaterialErrorDetailByCode[C], message?: string) => MaterialErrorFor<C>`

### createMeshMaterialSlotTable

- **类型**: `function`
- **签名**: `(prefix: string, source?: MeshMaterialSlotSource) => { slots: MeshMaterialSlotTopologyEntry[]; slotFor(materialIndex: number | null): number; }`
- **说明**: Assign one stable slot per source material, in first-use order.

### createStandaloneRuntimeAssetBinding

- **类型**: `function`
- **签名**: `(gameId: string, scopeId?: string, basePath?: string) => RuntimeAssetBinding`

### CustomTextureMipPolicy

- **类型**: `interface`
- **签名**: `interface CustomTextureMipPolicy { kind; levelCount }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'custom'` |
| `levelCount` | 是 | `number` |

### DdcValidationError

- **类型**: `type`
- **签名**: `type DdcValidationError = AssetStageErrorWithDetail< 'ddc-validation', 'ddc-validation-failed', Extract<AssetStageErrorDetail, { readonly observedDigest: string }> >`

### decodeBase64

- **类型**: `function`
- **签名**: `(text: string) => Uint8Array<ArrayBuffer>`
- **说明**: Decode the standard alphabet with the same padding and whitespace rules as atob.

### DecodedImage

- **类型**: `interface`
- **签名**: `interface DecodedImage { bytes; width; height; mime; colorSpace; mipmap }`
- **说明**: Decoded image POD (plan-strategy section 2.2 + section 3.3; AC-26).

| 成员 | 必填 | 类型 |
|---|---|---|
| `bytes` | 是 | `Uint8Array` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `mime` | 是 | `'image/jpeg' \| 'image/png' \| 'image/x-tga'` |
| `colorSpace` | 是 | `ImageColorSpace` |
| `mipmap` | 是 | `boolean` |

### DEFAULT_LOAD_PROGRESS_LABELS

- **类型**: `const`
- **签名**: `LoadProgressLabels & { readonly host: HostPageLabels; }`

### DEFAULT_SKIN_PROFILE

- **类型**: `const`
- **签名**: `SubsurfaceProfileAsset`

### derive

- **类型**: `function`
- **签名**: `(schema: readonly ParamSchemaEntry[], admittedReference?: readonly ParamSchemaEntry[]) => DeriveOutput`
- **说明**: Deterministic derivation: paramSchema -> BGL entries + UBO byte layout + field maps.

### DerivedMaterialInterface

- **类型**: `interface`
- **签名**: `interface DerivedMaterialInterface { schemaVersion; group; visibility; bglEntries; uboLayout; numericMembers; coordinateRecords; resourceBindings, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-abi/1'` |
| `group` | 是 | `number` |
| `visibility` | 是 | `GPUShaderStageFlags` |
| `bglEntries` | 是 | `readonly BindGroupLayoutEntry[]` |
| `uboLayout` | 是 | `UboLayout` |
| `numericMembers` | 是 | `readonly DerivedNumericMember[]` |
| `coordinateRecords` | 是 | `readonly MaterialCoordinateRecordLayout[]` |
| `resourceBindings` | 是 | `readonly MaterialResourceBindingLayout[]` |
| `totalBytes` | 是 | `number` |
| `layoutIdentity` | 是 | `string` |
| `parameterTypes` | 是 | `ReadonlyMap<string, MaterialParamType>` |
| `textureFieldNames` | 是 | `ReadonlySet<string>` |
| `samplerForTexture` | 是 | `ReadonlyMap<string, string>` |
| `userRegionBindingEnd` | 是 | `number` |
| `bindingSpans` | 是 | `readonly MaterialBindingSpan[]` |
| `userRegion` | 是 | `MaterialUserRegion` |

### DerivedNumericMember

- **类型**: `interface`
- **签名**: `interface DerivedNumericMember { alignment }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `alignment` | 是 | `number` |

### deriveMaterialDynamicInputLayout

- **类型**: `function`
- **签名**: `(schema: MaterialDynamicInputSchema) => Result<MaterialDynamicInputLayout, MaterialDynamicInputLayoutError>`
- **说明**: Derive the one record layout used by the producer encoder and Surface accessor.

### deriveObserved

- **类型**: `function`
- **签名**: `(schema: readonly ParamSchemaEntry[], observer: ParamSchemaDeriveObserver, site: string) => DeriveOutput`
- **说明**: Debug-only observation seam for runtime compatibility consumers.

### DeriveOutput

- **类型**: `type`
- **签名**: `type DeriveOutput = DerivedMaterialInterface`

### deriveStandardLayerPlan

- **类型**: `function`
- **签名**: `(parameters: readonly MaterialParameter[], passes?: readonly MaterialPass[], staticSwitches?: MaterialStaticSwitches) => StandardLayerPlan`
- **说明**: Derive the transient layer and pass projection from one effective root contract.

### deriveTextureLayout

- **类型**: `function`
- **签名**: `(input: TextureLayoutInput) => Result<TextureLayout, TextureError>`
- **说明**: Derive the canonical mip-major, image-major, row-major texture layout.

### describeLoadProgress

- **类型**: `function`
- **签名**: `(snapshot: LoadProgressSnapshot, labels?: LoadProgressLabels) => LoadProgressView`
- **说明**: Plain-words view of a snapshot for a loading screen.

### DistanceFieldPolicy

- **类型**: `type`
- **签名**: `type DistanceFieldPolicy = | { readonly kind: 'signed-solid' | 'two-sided'; readonly errorBound: number } | { readonly kind: 'sampled-visibility'; readonly sourceDigest: string; readonly mostlyTwoSid…`

### DomainError

- **类型**: `class`
- **签名**: `class DomainError`
- **说明**: Shared storage and message format for native errors with Engine recovery guidance.

### EditorCapabilityError

- **类型**: `type`
- **签名**: `type EditorCapabilityError = AssetStageErrorWithDetail< 'editor-capability', 'editor-capability-unavailable', Extract<AssetStageErrorDetail, { readonly capability: string }> >`

### encodeBase64

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => string`
- **说明**: Encode the selected byte view as canonical RFC 4648 Base64, without DOM dependencies.

### endLoadSession

- **类型**: `function`
- **签名**: `(id: string) => void`
- **说明**: Finish session `id`: overall progress becomes 1 and subscribers hear it at once.

### ENGINE_STARTUP_PHASES

- **类型**: `const`
- **签名**: `readonly LoadPhaseDefinition[]`
- **说明**: Engine startup phases in work order, weighted by their usual share of a cold start.

### EngineMetrics

- **类型**: `interface`
- **签名**: `interface EngineMetrics { increment; snapshot; reset }`
- **说明**: Per-Renderer metrics counter API.

| 成员 | 必填 | 类型 |
|---|---|---|
| `increment` | 是 | `(name: string) => void` |
| `snapshot` | 是 | `() => Readonly<Record<string, number>>` |
| `reset` | 是 | `() => void` |

### EquirectAsset

- **类型**: `interface`
- **签名**: `interface EquirectAsset { kind; width; height; format; data; colorSpace }`
- **说明**: Equirectangular environment-map asset POD shape -- a single 2D HDR image in latitude-longitude projection (feat-20260630-equirect-kind-internalized-ibl- declarative-skyligh M1, replacing the prior `Cu

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'equirect'` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `format` | 是 | `GPUTextureFormat` |
| `data` | 是 | `Uint8Array \| Uint8ClampedArray` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |

### err

- **类型**: `function`
- **签名**: `<E>(error: E) => ResultErr<E>`
- **说明**: Construct a failure branch.

### ErrorFields

- **类型**: `interface`
- **签名**: `interface ErrorFields { code; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `C` |
| `detail` | 是 | `D` |

### ErrorGuidance

- **类型**: `interface`
- **签名**: `interface ErrorGuidance { expected; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |

### errorGuidanceTables

- **类型**: `function`
- **签名**: `<C extends string>(policy: Record<C, ErrorGuidance>, codes?: readonly C[]) => { expected: Readonly<Record<C, string>>; hints: Readonly<Record<C, string>>; }`
- **说明**: The public tables keep the order and guidance of their owning error codes.

### EvalResultNotSerializableDetail

- **类型**: `interface`
- **签名**: `interface EvalResultNotSerializableDetail { code; shape }`
- **说明**: `eval-result-not-serializable` discriminator variant.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'eval-result-not-serializable'` |
| `shape` | 是 | `'bigint' \| 'cyclic-object' \| 'unsupported'` |

### ExternalDeclarationError

- **类型**: `type`
- **签名**: `type ExternalDeclarationError = AssetStageErrorWithDetail< 'external-declaration', 'external-declaration-invalid', Extract<AssetStageErrorDetail, { readonly sourceKey: string }> >`

### FieldBounds

- **类型**: `type`
- **签名**: `type FieldBounds = { readonly min: FieldVec3; readonly max: FieldVec3 }`

### FieldVec3

- **类型**: `type`
- **签名**: `type FieldVec3 = readonly [number, number, number]`

### FilterMode

- **类型**: `type`
- **签名**: `type FilterMode = GPUFilterMode`
- **说明**: GPU filter mode ('nearest' / 'linear').

### findReferenceCycle

- **类型**: `function`
- **签名**: `<T>(roots: Iterable<T>, references: (id: T) => readonly T[] | ReadonlySet<T> | undefined) => T[] | undefined`
- **说明**: First closed reference cycle in root and sibling order, including its repeated endpoint.

### findUndeclaredSampledTextures

- **类型**: `function`
- **签名**: `(wgslSource: string, schema: readonly ParamSchemaEntry[]) => readonly string[]`
- **说明**: Detect user-region material textures a shader actually `textureSample`s but its paramSchema fails to declare as a texture entry.

### fnv1a32

- **类型**: `function`
- **签名**: `(values: Iterable<number>) => number`
- **说明**: Non-cryptographic FNV-1a recurrence over numeric words (bytes are one case).

### fnv1aUtf16

- **类型**: `function`
- **签名**: `(value: string) => number`
- **说明**: FNV-1a over JavaScript UTF-16 code units, not UTF-8 bytes or code points.

### FontAsset

- **类型**: `interface`
- **签名**: `interface FontAsset { kind; atlas; sampler; glyphs; common; notdef? }`
- **说明**: Font metrics plus atlas/sampler dependencies.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'font'` |
| `atlas` | 是 | `AssetGuid \| AssetHandle<'texture'>` |
| `sampler` | 是 | `AssetGuid \| AssetHandle<'sampler'>` |
| `glyphs` | 是 | `Record<number, GlyphMetric>` |
| `common` | 是 | `{ readonly lineHeight: number; readonly base: number; readonly distanceRange: number; readonly pxRa…` |
| `notdef` | 否 | `GlyphMetric` |

### FontError

- **类型**: `class`
- **签名**: `class FontError`
- **说明**: Structured font error — four-field surface (`.code` / `.expected` / `.hint` / `.message`) in the style of {@link AssetError}.

### FontErrorCode

- **类型**: `type`
- **签名**: `type FontErrorCode = | 'unsupported-font-format' | 'font-atlas-missing' | 'font-atlas-corrupted' | 'bake-failed'`
- **说明**: Closed `FontErrorCode` union — build-time bake + load-time resolution errors (plan-strategy D-11).

### freezeJson

- **类型**: `function`
- **签名**: `<T extends object>(node: T) => T`
- **说明**: Freezes a freshly owned plain JSON tree in place and returns it.

### GeneratedTextureDescriptor

- **类型**: `interface`
- **签名**: `interface GeneratedTextureDescriptor { shape; format; colorSpace; mipFilter?; mips }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shape` | 是 | `TextureShape` |
| `format` | 是 | `GPUTextureFormat` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mipFilter` | 否 | `GpuTextureMipFilter` |
| `mips` | 是 | `Exclude<TextureMipPolicy, { readonly kind: 'packed' }> \| CustomTextureMipPolicy` |

### GeneratedTextureSource

- **类型**: `interface`
- **签名**: `interface GeneratedTextureSource { kind; generator; output }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'generated'` |
| `generator` | 是 | `string` |
| `output` | 是 | `string` |

### getAdmittedParamSchemaInterface

- **类型**: `function`
- **签名**: `(schema: readonly ParamSchemaEntry[]) => DerivedMaterialInterface | undefined`
- **说明**: Read only an existing immutable admission; compatibility inputs remain unadmitted.

### GltfMaterialUvSetMissingDetail

- **类型**: `interface`
- **签名**: `interface GltfMaterialUvSetMissingDetail { material; primitive; slot; requestedSet; availableSets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `primitive` | 是 | `string` |
| `slot` | 是 | `string` |
| `requestedSet` | 是 | `number` |
| `availableSets` | 是 | `readonly number[]` |

### GlyphMetric

- **类型**: `interface`
- **签名**: `interface GlyphMetric { advance; bearingX; bearingY; size; region }`
- **说明**: Per-glyph metric layout — 1:1 mirror of BMFont char block fields (toolchain wiki §4).

| 成员 | 必填 | 类型 |
|---|---|---|
| `advance` | 是 | `number` |
| `bearingX` | 是 | `number` |
| `bearingY` | 是 | `number` |
| `size` | 是 | `{ readonly w: number; readonly h: number }` |
| `region` | 是 | `{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; }` |

### GpuTextureAsset

- **类型**: `interface`
- **签名**: `interface GpuTextureAsset { kind; source }`
- **说明**: GPU-only texture identity; pixels and mip levels belong to its consuming Renderer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'gpu-texture'` |
| `source` | 是 | `GeneratedTextureSource` |

### GpuTextureMipFilter

- **类型**: `type`
- **签名**: `type GpuTextureMipFilter = | 'box' | 'gaussian' | 'normal-roughness' | { readonly kind: 'sharpen'; readonly strength: number }`

### GuidString

- **类型**: `type`
- **签名**: `type GuidString = string`
- **说明**: Canonical UUID text at serialized boundaries; AssetGuid remains a byte token.

### Handle

- **类型**: `type`
- **签名**: `type Handle = number & { readonly __handle: { readonly target: T; readonly mode: M }; }`
- **说明**: Phantom-branded Handle: a `number` carrying two type tags.

### handleGeneration

- **类型**: `function`
- **签名**: `<T extends string, M extends "unique" | "shared">(h: Handle<T, M>) => number`
- **说明**: Extract the generation (high 8 bits) from a branded Handle.

### handleSlot

- **类型**: `function`
- **签名**: `<T extends string, M extends "unique" | "shared">(h: Handle<T, M>) => number`
- **说明**: Extract the slot (low 24 bits) from a branded Handle.

### hasErrorGuidance

- **类型**: `function`
- **签名**: `<T>(value: T) => value is T & ErrorGuidance & { readonly code: string; }`
- **说明**: Native errors and transported records use the same three recovery fields.

### IES_PROFILE_BYTE_LENGTH

- **类型**: `const`
- **签名**: `number`
- **说明**: Byte length required by one cooked IES profile.

### IES_PROFILE_BYTES_PER_SAMPLE

- **类型**: `const`
- **签名**: `2`
- **说明**: Bytes per little-endian float16 sample in a cooked IES profile.

### IES_PROFILE_HEIGHT

- **类型**: `const`
- **签名**: `128`
- **说明**: Fixed polar samples in a cooked LM-63 Type C IES profile.

### IES_PROFILE_WIDTH

- **类型**: `const`
- **签名**: `256`
- **说明**: Fixed azimuth samples in a cooked LM-63 Type C IES profile.

### IesProfileAsset

- **类型**: `interface`
- **签名**: `interface IesProfileAsset { kind; data }`
- **说明**: Build-time cooked LM-63 Type C photometric profile.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'ies-profile'` |
| `data` | 是 | `Uint8Array` |

### IMAGE_ERROR_EXPECTED

- **类型**: `const`
- **签名**: `Readonly<Record<keyof ImageErrorDetailByCode, string>>`

### IMAGE_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<keyof ImageErrorDetailByCode, string>>`
- **说明**: Per-code `.hint` string literals SSOT (plan-strategy section 2.3 / Tier 2 documentation).

### ImageColorSpace

- **类型**: `type`
- **签名**: `type ImageColorSpace = 'srgb' | 'linear'`
- **说明**: Image color-space discriminator (plan-strategy section 2.5 D Open Q-4 (c)).

### imageError

- **类型**: `function`
- **签名**: `<C extends ImageErrorCode>(detail: ImageErrorDetailFor<C>, expected?: string) => ImageErrorFor<C>`
- **说明**: Construct a structured image error while preserving its code/detail pair.

### ImageError

- **类型**: `type`
- **签名**: `type ImageError = { [C in ImageErrorCode]: ImageErrorFor<C>; }[ImageErrorCode]`

### ImageErrorCode

- **类型**: `type`
- **签名**: `type ImageErrorCode = keyof ImageErrorDetailByCode`

### ImageErrorDetail

- **类型**: `type`
- **签名**: `type ImageErrorDetail = { [C in ImageErrorCode]: ImageErrorDetailFor<C>; }[ImageErrorCode]`

### ImageErrorDetailFor

- **类型**: `type`
- **签名**: `type ImageErrorDetailFor = Readonly<{ code: C }> & ImageErrorDetailByCode[C]`
- **说明**: Detail union projected from one code-to-payload map.

### ImageErrorFor

- **类型**: `type`
- **签名**: `type ImageErrorFor = Error & { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: ImageErrorDetailFor<C>; }`
- **说明**: Correlated error envelope.

### ImageErrorImpl

- **类型**: `class`
- **签名**: `class ImageErrorImpl`
- **说明**: Runtime implementation of the correlated `ImageErrorFor<C>` envelope.

### ImageMeta

- **类型**: `interface`
- **签名**: `interface ImageMeta { guid; colorSpace; mipmap; addressMode; filterMode; downscaleMaxDimension? }`
- **说明**: Image importer settings POD (plan-strategy section 2.2 D-4 image disk schema; AC-26).

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `colorSpace` | 是 | `ImageColorSpace` |
| `mipmap` | 是 | `'auto' \| 'none'` |
| `addressMode` | 是 | `'repeat' \| 'clamp-to-edge' \| 'mirror-repeat'` |
| `filterMode` | 是 | `'nearest' \| 'linear'` |
| `downscaleMaxDimension` | 否 | `number` |

### ImageMetadata

- **类型**: `interface`
- **签名**: `interface ImageMetadata { kind; width?; height?; format; colorSpace; mipmap; compression?; compressionMode?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `width` | 否 | `number` |
| `height` | 否 | `number` |
| `format` | 是 | `GPUTextureFormat` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mipmap` | 是 | `boolean` |
| `compression` | 否 | `AssetCompression` |
| `compressionMode` | 否 | `'auto' \| 'etc1s' \| 'uastc' \| 'none'` |
| `downscaleMaxDimension` | 否 | `number` |

### ImmutableParamSchemaProjection

- **类型**: `interface`
- **签名**: `interface ImmutableParamSchemaProjection { ownerId; revision; schema; derivedInterface }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `ownerId` | 是 | `string` |
| `revision` | 是 | `number` |
| `schema` | 是 | `readonly ParamSchemaEntry[]` |
| `derivedInterface` | 是 | `DerivedMaterialInterface` |

### IMPORT_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<ImportErrorCode, string>>`
- **说明**: Per-code `.hint` string literals SSOT.

### ImportContext

- **类型**: `interface`
- **签名**: `interface ImportContext { source; readSource; readSibling; decodeImage; subAssets; importSettings; sourceOverrides? }`
- **说明**: Capabilities + declarations the import runner wires into an {@link Importer.import} call.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string` |
| `readSource` | 是 | `() => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `readSibling` | 是 | `(uri: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `decodeImage` | 是 | `(bytes: Uint8Array, mimeType: 'image/png' \| 'image/jpeg' \| 'image/x-tga' \| 'imag…) => Promise< \| { readonly ok: true; readonly value: { readonly …` |
| `subAssets` | 是 | `readonly ImportSubAsset[]` |
| `importSettings` | 是 | `Readonly<Record<string, unknown>>` |
| `sourceOverrides` | 否 | `SourceOverrideMap` |

### ImportDiagnostic

- **类型**: `interface`
- **签名**: `interface ImportDiagnostic { code; severity; sourcePath; sourceRange; rule; expected; actual; hint, … (+1) }`
- **说明**: Machine-readable provenance for one blocking or quality import finding.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `severity` | 是 | `'error' \| 'warning'` |
| `sourcePath` | 是 | `string` |
| `sourceRange` | 是 | `ImportSourceRange` |
| `rule` | 是 | `string` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |
| `hint` | 是 | `string` |
| `relatedLocations` | 否 | `readonly ImportDiagnosticLocation[]` |

### ImportDiagnosticLocation

- **类型**: `interface`
- **签名**: `interface ImportDiagnosticLocation { sourcePath; sourceRange }`
- **说明**: A related source location for a cross-file import diagnostic.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `sourceRange` | 是 | `ImportSourceRange` |

### ImportedArtifactBody

- **类型**: `interface`
- **签名**: `interface ImportedArtifactBody { delivery?; mediaType; assetCodec?; bytes }`
- **说明**: Logical artifact content emitted by one imported asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `delivery` | 否 | `'stream'` |
| `mediaType` | 是 | `string` |
| `assetCodec` | 否 | `AssetCodec` |
| `bytes` | 是 | `Uint8Array` |

### ImportedAsset

- **类型**: `interface`
- **签名**: `interface ImportedAsset { refs; artifacts }`
- **说明**: One asset produced by an {@link Importer}: the meta-declared `guid`, the in-memory `Asset` POD, and its outbound GUID cross-references (`refs`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `refs` | 是 | `readonly AssetRef[]` |
| `artifacts` | 是 | `Readonly<Record<string, ImportedArtifactBody>>` |

### ImportedOutputDeclaration

- **类型**: `interface`
- **签名**: `interface ImportedOutputDeclaration { compatiblePreviousKinds? }`
- **说明**: Canonical producer output declaration used for topology matching and recovery.

| 成员 | 必填 | 类型 |
|---|---|---|
| `compatiblePreviousKinds` | 否 | `readonly string[]` |

### Importer

- **类型**: `interface`
- **签名**: `interface Importer { key; import; capabilities?; finalize? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `string` |
| `import` | 是 | `(ctx: ImportContext) => Promise<any> \| any` |
| `capabilities` | 否 | `ImporterCapabilities` |
| `finalize` | 否 | `( product: ImportProduct<unknown>, options: ImportProductFinalizeOptions, ) => ImportProductFinaliz…` |

### ImporterCapabilities

- **类型**: `interface`
- **签名**: `interface ImporterCapabilities { parallelPreparation?; sourceFormats?; decodeImage?; catalog? }`
- **说明**: Optional producer capability exposed to the generic import runner.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parallelPreparation` | 否 | `true` |
| `sourceFormats` | 否 | `readonly { readonly extensions: readonly string[]; readonly kind: ImportSubAsset['kind']; readonly …` |
| `decodeImage` | 否 | `ImportContext['decodeImage']` |
| `catalog` | 否 | `{ readonly publish?: (input: { readonly importSettings: Readonly<Record<string, unknown>>; readonly…` |

### ImportError

- **类型**: `class`
- **签名**: `class ImportError { internal(), readFailed(), sourceDiagnostic() }`
- **说明**: Structured import error — four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `PackError` / `AssetError` (charter P4 consistent abstraction).

### ImportErrorCode

- **类型**: `type`
- **签名**: `type ImportErrorCode = | SourceOverrideErrorCode | 'importer-not-registered' | 'source-read-failed' | 'import-produced-no-assets' | 'guid-mismatch' | 'mesh-material-slot-topology-change' | 'mesh-lod-…`
- **说明**: Closed `ImportErrorCode` union for build-time import failures.

### ImportErrorDetail

- **类型**: `type`
- **签名**: `type ImportErrorDetail = | { readonly importer: string; readonly registeredImporters: readonly string[]; } | { readonly source: string; readonly reason: string; } | { readonly missingGuids: readonly …`
- **说明**: Discriminated detail union for {@link ImportError} — narrowed per `ImportError.code`.

### ImportProduct

- **类型**: `interface`
- **签名**: `interface ImportProduct { assets; sourceDependencies }`
- **说明**: Generic import output shared by every importer and transport.

| 成员 | 必填 | 类型 |
|---|---|---|
| `assets` | 是 | `readonly ImportedAsset<P>[]` |
| `sourceDependencies` | 是 | `readonly SourceDependency[]` |

### ImportProductFinalizeArtifact

- **类型**: `interface`
- **签名**: `interface ImportProductFinalizeArtifact { path; mimeType; bytes }`
- **说明**: Build-time importer injected into the `ImporterRegistry`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `mimeType` | 是 | `string` |
| `bytes` | 是 | `Uint8Array` |

### ImportProductFinalizeOptions

- **类型**: `interface`
- **签名**: `interface ImportProductFinalizeOptions { artifactUrl }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifactUrl` | 是 | `(artifact: ImportProductFinalizeArtifact) => string` |

### ImportProductFinalizeResult

- **类型**: `type`
- **签名**: `type ImportProductFinalizeResult = | { readonly ok: true; readonly value: { readonly asset: unknown; readonly artifacts: readonly { readonly path: string; readonly mimeType: string }[]; }; } | { read…`

### ImportResult

- **类型**: `type`
- **签名**: `type ImportResult = | { readonly ok: true; readonly value: ImportProduct<P> } | { readonly ok: false; readonly error: ImportError }`
- **说明**: Structured result returned by an importer.

### ImportSourceRange

- **类型**: `interface`
- **签名**: `interface ImportSourceRange { start; end; line; column }`
- **说明**: A source range shared by all import diagnostics.

| 成员 | 必填 | 类型 |
|---|---|---|
| `start` | 是 | `number` |
| `end` | 是 | `number` |
| `line` | 是 | `number` |
| `column` | 是 | `number` |

### ImportStageError

- **类型**: `type`
- **签名**: `type ImportStageError = AssetStageErrorWithDetail< 'import', 'import-failed', Extract<AssetStageErrorDetail, { readonly sourcePath: string }> >`

### ImportSubAsset

- **类型**: `interface`
- **签名**: `interface ImportSubAsset { guid; sourceIndex; sourceKey?; kind; name? }`
- **说明**: One declared sub-asset entry the import runner hands to an {@link Importer.import} call — the meta-declared `guid` + its `sourceIndex` + `kind`.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `sourceIndex` | 是 | `number` |
| `sourceKey` | 否 | `string` |
| `kind` | 是 | `string` |
| `name` | 否 | `string` |

### ImportTransport

- **类型**: `interface`
- **签名**: `interface ImportTransport { fetchPack }`
- **说明**: Interface slot for the M4 lazy-import transport (OOS-2).

| 成员 | 必填 | 类型 |
|---|---|---|
| `fetchPack` | 是 | `(guid: string, scope?: Pick< RuntimeAssetBinding, 'scopeId' \| 'generation' \| 'st…) => Promise< { readonly ok: true; readonly entries?: readonly P…` |

### inferMaterialParameterKind

- **类型**: `function`
- **签名**: `(entry: ParamSchemaEntry) => MaterialParameterProjection["kind"]`

### InspectEntry

- **类型**: `interface`
- **签名**: `interface InspectEntry { guid; kind; name }`
- **说明**: One row in the inspector's `assets[]` snapshot (JSON-RPC over WS).

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `kind` | 是 | `string` |
| `name` | 是 | `string` |

### InspectSnapshot

- **类型**: `interface`
- **签名**: `interface InspectSnapshot { assets }`
- **说明**: Snapshot returned by `AssetRegistry.inspect()` -- the inspector root.

| 成员 | 必填 | 类型 |
|---|---|---|
| `assets` | 是 | `ReadonlyArray<InspectEntry>` |

### Integrity

- **类型**: `interface`
- **签名**: `interface Integrity { algorithm; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `algorithm` | 是 | `'sha256'` |
| `digest` | 是 | `string` |

### isBuiltinAssetKind

- **类型**: `function`
- **签名**: `(kind: string) => kind is BuiltinAssetKind`
- **说明**: Custom decoder payloads never select built-in admission by their optional kind field.

### isCatalogProjectionValid

- **类型**: `function`
- **签名**: `(input: CatalogProjection) => boolean`
- **说明**: Reject impossible axis combinations before a catalog row is published.

### isCompressedFormat

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => format is CompressedTextureFormat`
- **说明**: True iff `format` is a WebGPU block-compressed format.

### isCurrentOutputPostProcessAbi

- **类型**: `function`
- **签名**: `(abi: MaterialProgramAbi | undefined) => abi is MaterialProgramAbi`

### isDeepFrozenJson

- **类型**: `function`
- **签名**: `(value: object) => boolean`
- **说明**: True when `value` is a deep-frozen plain JSON tree: every node is frozen, has the plain array or object prototype, and exposes only enumerable string-keyed data properties whose values are JSON primit

### isFiniteBounds3

- **类型**: `function`
- **签名**: `(bounds: ArrayLike<number> | undefined) => bounds is ArrayLike<number>`
- **说明**: Finite, ordered XYZ bounds in the first six lanes; zero-volume boxes are valid.

### isGpuTextureAsset

- **类型**: `function`
- **签名**: `(asset: { readonly kind: string; }) => asset is GpuTextureAsset`

### isMaterialDeformationDeclaration

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialDeformationDeclaration`

### isMaterialDeformationProgramAbi

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialDeformationProgramAbi`

### isMaterialPhysicalContractError

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialPhysicalContractError | MaterialErrorFor<"material-physical-contract-invalid">`

### isMaterialPostProcessContract

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialPostProcessContract`

### isMaterialProgramAbi

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialProgramAbi`
- **说明**: Runtime-safe boundary check for ABI facts carried by a cooked publication.

### isMaterialProgramBindingContract

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialProgramBindingContract`

### isMaterialProgramSystemInputs

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialProgramSystemInputs`

### isMaterialRootDomain

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialRootDomain`

### isMaterialStaticSwitches

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialStaticSwitches`
- **说明**: Validate the closed author vocabulary at source and publication boundaries.

### isMaterialSurfaceAbiVersion

- **类型**: `function`
- **签名**: `(model: MaterialSurfaceModel, version: unknown) => boolean`
- **说明**: Only the medium template publishes the extended v2 optical contract.

### isMaterialSurfaceDeclaration

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialSurfaceDeclaration`
- **说明**: Runtime shape guard used by pack and catalog boundaries before projection.

### isMaterialSurfaceModel

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialSurfaceModel`

### isMaterialSurfaceProgramAbi

- **类型**: `function`
- **签名**: `(value: unknown) => value is MaterialSurfaceProgramAbi`
- **说明**: Validate the Surface model portion of a published material ABI.

### isMaterialTextureParameterType

- **类型**: `function`
- **签名**: `(type: unknown) => type is MaterialTextureParameterType`
- **说明**: Narrow a parameter type to the texture family.

### isOpticalSurfaceModel

- **类型**: `function`
- **签名**: `(value: unknown) => value is "single-layer-medium" | "single-layer-water"`
- **说明**: Both optical models consume the renderer-owned paired scene/depth resources.

### isPostProcessBinding

- **类型**: `function`
- **签名**: `(value: unknown) => value is "post-process" | "post-process-color"`

### isRetiredSlot

- **类型**: `function`
- **签名**: `(gen: number) => boolean`
- **说明**: Retire-when-gen-exceeds-MAX_GEN semantic: returns `true` when gen has exceeded MAX_GEN (255), i.e.

### isShaderBuiltinRole

- **类型**: `function`
- **签名**: `(value: unknown) => value is ShaderBuiltinRole`

### isShaderCompilerProfile

- **类型**: `function`
- **签名**: `(value: unknown) => value is ShaderCompilerProfile`

### isShaderEntryPointReads

- **类型**: `function`
- **签名**: `(value: unknown) => value is readonly ShaderEntryPointReads[]`

### isShaderProgramContract

- **类型**: `function`
- **签名**: `(value: unknown) => value is ShaderProgramContract`

### isShaderReflection

- **类型**: `function`
- **签名**: `(value: unknown) => value is ShaderReflection`

### isStandardRootModule

- **类型**: `function`
- **签名**: `(module: string) => boolean`
- **说明**: Shared ownership predicate for Standard authoring and publication.

### isStripTopology

- **类型**: `function`
- **签名**: `(topology: PrimitiveTopology) => boolean`
- **说明**: True for strip topologies: they need an index buffer and a pipeline `stripIndexFormat`.

### isTriangleTopology

- **类型**: `function`
- **签名**: `(topology: PrimitiveTopology) => boolean`
- **说明**: True for topologies that rasterize filled triangles (shadow casting, picking, UV charts).

### isValidAssetGuidString

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`
- **说明**: UUID dash-form spelling shared by authoring and runtime admission; case and version are unrestricted.

### KindChange

- **类型**: `interface`
- **签名**: `interface KindChange { guid; oldKind; newKind; sourceKey?; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `oldKind` | 是 | `string` |
| `newKind` | 是 | `string` |
| `sourceKey` | 否 | `string` |
| `action` | 是 | `'remove-add' \| 'preserve-guid'` |

### KNOWN_PASS_KINDS

- **类型**: `const`
- **签名**: `readonly string[]`
- **说明**: Engine-shipped pass kinds -- discoverable constant catalogue (D-10).

### linearChannelToSrgb

- **类型**: `function`
- **签名**: `(value: number) => number`
- **说明**: IEC 61966-2-1 inverse transfer function.

### LOAD_PROGRESS_INTERVAL_MS

- **类型**: `const`
- **签名**: `100`
- **说明**: Coalescing interval for Worker posts and page notifications.

### LOAD_TIMELINE_CAPACITY

- **类型**: `const`
- **签名**: `16384`
- **说明**: Records per realm; a full-map game load records a few thousand.

### LoadPhaseDefinition

- **类型**: `interface`
- **签名**: `interface LoadPhaseDefinition { id; weight; bounded? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `weight` | 是 | `number` |
| `bounded` | 否 | `boolean` |

### LoadPhaseProgress

- **类型**: `interface`
- **签名**: `interface LoadPhaseProgress { id; weight; state; done; total; bytes; totalBytes; item?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `weight` | 是 | `number` |
| `state` | 是 | `LoadPhaseState` |
| `done` | 是 | `number` |
| `total` | 是 | `number` |
| `bytes` | 是 | `number` |
| `totalBytes` | 是 | `number` |
| `item` | 否 | `string` |
| `fraction` | 是 | `number` |

### LoadPhaseState

- **类型**: `type`
- **签名**: `type LoadPhaseState = 'pending' | 'active' | 'done'`

### LoadProgressLabelInput

- **类型**: `type`
- **签名**: `type LoadProgressLabelInput = Partial<Omit<LoadProgressLabels, 'phases'>> & { readonly phases?: Readonly<Record<string, string>>; }`

### LoadProgressLabels

- **类型**: `interface`
- **签名**: `interface LoadProgressLabels { lang; phases; loading; elapsed; slow; reload; host? }`
- **说明**: Text shown for a snapshot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `lang` | 是 | `string` |
| `phases` | 是 | `Readonly<Record<string, string>>` |
| `loading` | 是 | `string` |
| `elapsed` | 是 | `string` |
| `slow` | 是 | `string` |
| `reload` | 是 | `string` |
| `host` | 否 | `Partial<HostPageLabels>` |

### loadProgressScope

- **类型**: `function`
- **签名**: `() => string | undefined`
- **说明**: Page identity a Worker realm needs to reach this page's progress model; a bound Worker returns its page so nested Workers report to the same page.

### LoadProgressSnapshot

- **类型**: `interface`
- **签名**: `interface LoadProgressSnapshot { session; startedAt; elapsedMs; finished; fraction; current?; phases }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `session` | 是 | `string` |
| `startedAt` | 是 | `number` |
| `elapsedMs` | 是 | `number` |
| `finished` | 是 | `boolean` |
| `fraction` | 是 | `number` |
| `current` | 否 | `string` |
| `phases` | 是 | `readonly LoadPhaseProgress[]` |

### LoadProgressView

- **类型**: `interface`
- **签名**: `interface LoadProgressView { percent; activity; detail; elapsed }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `percent` | 是 | `number` |
| `activity` | 是 | `string` |
| `detail` | 是 | `string` |
| `elapsed` | 是 | `string` |

### LoadTimelineDetailValue

- **类型**: `type`
- **签名**: `type LoadTimelineDetailValue = string | number | boolean | null`

### LoadTimelineInspection

- **类型**: `interface`
- **签名**: `interface LoadTimelineInspection { collect; snapshot; mark }`
- **说明**: `globalThis.__forgeaxLoadTimeline`, installed by each realm's first record.

| 成员 | 必填 | 类型 |
|---|---|---|
| `collect` | 是 | `typeof collectLoadTimeline` |
| `snapshot` | 是 | `typeof snapshotLoadTimeline` |
| `mark` | 是 | `typeof markLoadTimeline` |

### LoadTimelineKind

- **类型**: `type`
- **签名**: `type LoadTimelineKind = | 'mark' | 'boot' | 'fetch' | 'decode' | 'shader' | 'pipeline' | 'frame'`
- **说明**: Stable record categories.

### loadTimelineNow

- **类型**: `const`
- **签名**: `() => number`
- **说明**: Current epoch-millisecond clock used by every record.

### LoadTimelineRealmSnapshot

- **类型**: `interface`
- **签名**: `interface LoadTimelineRealmSnapshot { realm; timeOrigin; records; dropped }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `realm` | 是 | `string` |
| `timeOrigin` | 是 | `number` |
| `records` | 是 | `readonly LoadTimelineRecord[]` |
| `dropped` | 是 | `number` |

### LoadTimelineRecord

- **类型**: `interface`
- **签名**: `interface LoadTimelineRecord { kind; name; realm; start; end; bytes?; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `LoadTimelineKind` |
| `name` | 是 | `string` |
| `realm` | 是 | `string` |
| `start` | 是 | `number` |
| `end` | 是 | `number` |
| `bytes` | 否 | `number` |
| `detail` | 否 | `Readonly<Record<string, LoadTimelineDetailValue>>` |

### LoadTimelineSnapshot

- **类型**: `interface`
- **签名**: `interface LoadTimelineSnapshot { version; timeOrigin; realms }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `timeOrigin` | 是 | `number` |
| `realms` | 是 | `readonly LoadTimelineRealmSnapshot[]` |

### LoadWork

- **类型**: `interface`
- **签名**: `interface LoadWork { done?; total?; bytes?; totalBytes?; item? }`
- **说明**: Increments reported by one producer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `done` | 否 | `number` |
| `total` | 否 | `number` |
| `bytes` | 否 | `number` |
| `totalBytes` | 否 | `number` |
| `item` | 否 | `string` |

### LocalEntityId

- **类型**: `type`
- **签名**: `type LocalEntityId = number & { readonly [LocalEntityIdBrand]: void }`
- **说明**: Runtime SceneInstance slot brand (u32).

### lodScreenSize

- **类型**: `function`
- **签名**: `(input: LodScreenSizeInput) => number`
- **说明**: The `MeshLodLevel.screenSize` at which a perspective view of vertical field of view `fovY` reaches a sphere of `radius` at `distance`: `radius / (distance * tan(fovY / 2))`.

### LodScreenSizeInput

- **类型**: `interface`
- **签名**: `interface LodScreenSizeInput { radius; distance; fovY }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `distance` | 是 | `number` |
| `fovY` | 是 | `number` |

### ManifestEntry

- **类型**: `interface`
- **签名**: `interface ManifestEntry { role?; identifier?; defines?; entryPoints?; reflection?; sourceDigest?; compilerProfile?; programContract?, … (+4) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `role` | 否 | `ShaderBuiltinRole` |
| `identifier` | 否 | `string` |
| `defines` | 否 | `Readonly<Record<string, boolean>>` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |
| `reflection` | 否 | `ShaderReflection` |
| `sourceDigest` | 否 | `string` |
| `compilerProfile` | 否 | `ShaderCompilerProfile` |
| `programContract` | 否 | `ShaderProgramContract` |
| `hash` | 是 | `string` |
| `wgsl` | 是 | `string` |
| `glsl` | 是 | `string \| undefined` |
| `bindings` | 是 | `string` |

### markLoadTimeline

- **类型**: `function`
- **签名**: `(name: string, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => void`
- **说明**: Record an App- or Engine-defined instant such as `home-ready` or `map-ready`.

### MatchConflict

- **类型**: `interface`
- **签名**: `interface MatchConflict { reason; sourceKey?; previous; next }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reason` | 是 | `TopologyConflictReason` |
| `sourceKey` | 否 | `string` |
| `previous` | 是 | `readonly ImportedOutputDeclaration[]` |
| `next` | 是 | `readonly ImportedOutputDeclaration[]` |

### MATERIAL_CHILD_FORBIDDEN_FIELDS

- **类型**: `const`
- **签名**: `readonly ["domain", "colorSpace", "passes", "parameters", "surface"]`

### MATERIAL_LIGHTING_INPUT_MODULE

- **类型**: `const`
- **签名**: `"forgeax_material::lighting_inputs"`
- **说明**: Engine lighting follows the complete author-owned material binding region.

### MATERIAL_NUMERIC_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly f32: { readonly wgslType: "f32"; readonly size: 4; readonly alignment: 4; }; readonly i32: { readonly wgslType: "i32"; readonly size: 4; readonly alignment: 4; }; readonly u32: { readonly …`
- **说明**: Numeric material ABI shared by layout derivation, WGSL emission and reflection.

### MATERIAL_PARALLAX_HINTS

- **类型**: `const`
- **签名**: `{ readonly normalTexture: "parallax needs normalTexture; bumpTexture is ignored in parallax mode"; readonly metallicTexture: "parallax hosts its fragment height in the metallic pair; use packed metal…`
- **说明**: Per-field hints for `material-parallax-contract-invalid`; the policy hint is the normal-map case.

### MATERIAL_PARAM_TYPES

- **类型**: `const`
- **签名**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **说明**: v2 material parameter type whitelist — 17 ordered literal tuple (D-7).

### MATERIAL_POST_PROCESS_COLOR_LAYOUT

- **类型**: `const`
- **签名**: `Readonly<{ entries: readonly ({ binding: 0; visibility: number; buffer: { type: "uniform"; minBindingSize?: undefined; }; texture?: undefined; } | { binding: 1; visibility: number; texture: { sampleT…`

### MATERIAL_POST_PROCESS_SCENE_INPUTS

- **类型**: `const`
- **签名**: `Readonly<{ view: 0; color: 1; depth: 2; passInputs: 3; }>`
- **说明**: Group 1 retains the ordinary material schema; group 0 belongs to this pass.

### MATERIAL_POST_PROCESS_SCENE_LAYOUT

- **类型**: `const`
- **签名**: `Readonly<{ entries: readonly ({ binding: 0; visibility: number; buffer: { type: "uniform"; minBindingSize?: undefined; }; texture?: undefined; } | { binding: 1; visibility: number; texture: { sampleT…`

### MATERIAL_SCENE_ADDRESS_UNIT_BYTES

- **类型**: `const`
- **签名**: `16`

### MATERIAL_STATIC_SWITCH_NAMES

- **类型**: `const`
- **签名**: `readonly ["textures", "normalMapping", "displacement", "clearcoat", "sheen", "anisotropy", "iridescence", "diffuseTransmission", "twoSidedFoliage", "cloth", "hair", "eye", "subsurface", "preintegrate…`
- **说明**: Author choices select compiled material features; they never enter uniform values.

### MATERIAL_SURFACE_MODEL_PASSES

- **类型**: `const`
- **签名**: `Readonly<Record<"standard" | "single-layer-medium" | "single-layer-water", readonly MaterialSurfacePassKind[]>>`
- **说明**: Ordered Surface passes each model's program publishes.

### MATERIAL_SURFACE_MODELS

- **类型**: `const`
- **签名**: `readonly ["standard", "single-layer-medium", "single-layer-water"]`
- **说明**: Built-in Surface model templates.

### MATERIAL_TEXTURE_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly texture2d: { readonly sampleType: "float"; readonly viewDimension: "2d"; readonly external: false; readonly wgslType: "texture_2d<f32>"; }; readonly texture2d_array: { readonly sampleType:…`
- **说明**: Sampled texture ABI; sampler declarations are a separate parameter family.

### MATERIAL_TEXTURE_SLOTS

- **类型**: `const`
- **签名**: `readonly ["baseColorTexture", "normalTexture", "specularTintTexture", "metallicRoughnessTexture", "metallicTexture", "roughnessTexture", "alphaTexture", "emissiveTexture", "occlusionTexture"]`
- **说明**: MaterialPod: pre-kind PBR material data IR shared across importers.

### MaterialAsset

- **类型**: `type`
- **签名**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **说明**: One authored material subject.

### MaterialAssetContractError

- **类型**: `class`
- **签名**: `class MaterialAssetContractError`

### MaterialAuthoringErrorDetail

- **类型**: `interface`
- **签名**: `interface MaterialAuthoringErrorDetail { code; owner; field; actual; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-authoring-field-forbidden'` |
| `owner` | 是 | `'material-runtime' \| 'material-authoring'` |
| `field` | 是 | `string` |
| `actual` | 是 | `unknown` |
| `action` | 是 | `'remove-field'` |

### MaterialBindingSpan

- **类型**: `interface`
- **签名**: `interface MaterialBindingSpan { group; binding; start; end }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `number` |
| `binding` | 是 | `number` |
| `start` | 是 | `number` |
| `end` | 是 | `number` |

### MaterialChildAsset

- **类型**: `interface`
- **签名**: `interface MaterialChildAsset { domain?; subsurfaceProfile?; kind; parent; colorSpace?; passes?; parameters?; staticSwitches?, … (+3) }`
- **说明**: Minimal parent-bearing material contract.

| 成员 | 必填 | 类型 |
|---|---|---|
| `domain` | 否 | `never` |
| `subsurfaceProfile` | 否 | `string` |
| `kind` | 是 | `'material'` |
| `parent` | 是 | `AssetGuid \| string` |
| `colorSpace` | 否 | `never` |
| `passes` | 否 | `never` |
| `parameters` | 否 | `never` |
| `staticSwitches` | 否 | `MaterialStaticSwitches` |
| `values` | 否 | `Readonly<Record<string, MaterialValue \| null>>` |
| `particleInputs` | 否 | `readonly MaterialParticleInput[]` |
| `surface` | 否 | `never` |

### MaterialChildContractError

- **类型**: `class`
- **签名**: `class MaterialChildContractError`
- **说明**: Structured loading-boundary failure for a non-minimal derived material.

### MaterialChildForbiddenField

- **类型**: `type`
- **签名**: `type MaterialChildForbiddenField = (typeof MATERIAL_CHILD_FORBIDDEN_FIELDS)[number]`

### materialChildForbiddenFields

- **类型**: `function`
- **签名**: `(asset: MaterialAsset) => readonly MaterialChildForbiddenField[]`
- **说明**: Return the root-owned fields that make a parent-bearing child invalid.

### MaterialColorOutput

- **类型**: `interface`
- **签名**: `interface MaterialColorOutput { name; format; blend?; writeMask? }`
- **说明**: Ordered fragment outputs: array index is WGSL

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `format` | 是 | `GPUTextureFormat` |
| `blend` | 否 | `GPUBlendState` |
| `writeMask` | 否 | `GPUColorWriteFlags` |

### MaterialColorParameterSchema

- **类型**: `interface`
- **签名**: `interface MaterialColorParameterSchema { name; type; colorSpace? }`
- **说明**: Minimal schema shape needed to identify authored color values.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `string` |
| `colorSpace` | 否 | `MaterialColorSpace` |

### MaterialColorSpace

- **类型**: `type`
- **签名**: `type MaterialColorSpace = 'srgb' | 'linear'`
- **说明**: Transfer function attached to an authored material color.

### MaterialCookProgramContext

- **类型**: `type`
- **签名**: `type MaterialCookProgramContext = MaterialCookRasterContext | MaterialCookRayContext`

### MaterialCookRasterContext

- **类型**: `interface`
- **签名**: `interface MaterialCookRasterContext { backend; capability; pipeline; visibleSurface?; viewClipping?; lodCoverage?; inlineReflection?; geometry, … (+4) }`
- **说明**: Domain-owned inputs used to select a raster material program.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `'webgpu' \| 'webgl2' \| 'wgpu-native'` |
| `capability` | 是 | `\| 'storage-buffer-minimum' \| 'storage-buffer-projector' \| 'storage-buffer' \| 'storage-buffer-atmosp…` |
| `pipeline` | 是 | `'forward' \| 'deferred'` |
| `visibleSurface` | 否 | `true` |
| `viewClipping` | 否 | `true` |
| `lodCoverage` | 否 | `true` |
| `inlineReflection` | 否 | `true` |
| `geometry` | 是 | `'mesh' \| 'skinned' \| 'sprite' \| 'sprite-instances' \| 'terrain'` |
| `pass` | 是 | `'forward' \| 'shadow' \| 'depth'` |
| `profile` | 是 | `'forgeax-material-wgsl-v1'` |
| `toolchain` | 是 | `'naga-oil'` |
| `instrumentation` | 是 | `'none' \| 'validation'` |

### MaterialCookRayContext

- **类型**: `type`
- **签名**: `type MaterialCookRayContext = { readonly backend: 'webgpu' | 'wgpu-native'; readonly capability: 'storage-buffer'; readonly pipeline: 'ray'; readonly geometry: 'mesh'; readonly toolchain: 'naga-oil';…`
- **说明**: The authored Surface evaluated at a ray hit or Card capture.

### MaterialCoordinateRecordLayout

- **类型**: `interface`
- **签名**: `interface MaterialCoordinateRecordLayout { parameter; offset; size; alignment; transformMember; metadataMember; rotationMember }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parameter` | 是 | `string` |
| `offset` | 是 | `number` |
| `size` | 是 | `48` |
| `alignment` | 是 | `16` |
| `transformMember` | 是 | `string` |
| `metadataMember` | 是 | `string` |
| `rotationMember` | 是 | `string` |

### MaterialDeformationDeclaration

- **类型**: `interface`
- **签名**: `interface MaterialDeformationDeclaration { module; version; inputs }`
- **说明**: Root-owned source and its immutable, versioned vertex contract.

| 成员 | 必填 | 类型 |
|---|---|---|
| `module` | 是 | `string` |
| `version` | 是 | `typeof WATER_DEFORMATION_VERSION` |
| `inputs` | 是 | `readonly MaterialDynamicInputField[]` |

### MaterialDeformationProgramAbi

- **类型**: `interface`
- **签名**: `interface MaterialDeformationProgramAbi { inputLayout; inputLayoutHash; outputAbi; variants }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `inputLayout` | 是 | `MaterialDynamicInputLayout` |
| `inputLayoutHash` | 是 | `string` |
| `outputAbi` | 是 | `'WaterDeformationOutput'` |
| `variants` | 是 | `readonly ['color', 'depth', 'shadow', 'velocity']` |

### MaterialDerivedInterfaceMismatchDetail

- **类型**: `interface`
- **签名**: `interface MaterialDerivedInterfaceMismatchDetail { code; stage; material; layoutIdentity; expectedIdentity?; actualIdentity?; parameter?; action, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-derived-interface-mismatch'` |
| `stage` | 是 | `'compile' \| 'cook' \| 'extract' \| 'record'` |
| `material` | 是 | `string` |
| `layoutIdentity` | 是 | `string` |
| `expectedIdentity` | 否 | `string` |
| `actualIdentity` | 否 | `string` |
| `parameter` | 否 | `string` |
| `action` | 是 | `'recook'` |
| `pass` | 否 | `string` |
| `module` | 否 | `string` |
| `source` | 否 | `string` |
| `context` | 否 | `Readonly<Record<string, string>>` |
| `expected` | 否 | `MaterialInterfaceFacts` |
| `actual` | 否 | `MaterialInterfaceFacts` |

### MaterialDomain

- **类型**: `type`
- **签名**: `type MaterialDomain = 'surface' | 'decal' | 'volume' | 'post-process'`
- **说明**: Root-owned material contract.

### MaterialDynamicFieldType

- **类型**: `type`
- **签名**: `type MaterialDynamicFieldType = keyof typeof FIELD_FACTS`
- **说明**: POD scalar/vector shapes accepted by a read-only dynamic record.

### MaterialDynamicInputField

- **类型**: `interface`
- **签名**: `interface MaterialDynamicInputField { name; type }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `MaterialDynamicFieldType` |

### MaterialDynamicInputLayout

- **类型**: `interface`
- **签名**: `interface MaterialDynamicInputLayout { stride; fields; identity }`
- **说明**: Compiler-derived record layout shared by CPU encoding and WGSL accessors.

| 成员 | 必填 | 类型 |
|---|---|---|
| `stride` | 是 | `number` |
| `fields` | 是 | `readonly MaterialDynamicInputLayoutField[]` |
| `identity` | 是 | `string` |

### MaterialDynamicInputLayoutError

- **类型**: `interface`
- **签名**: `interface MaterialDynamicInputLayoutError { code; expected; hint; field?; actual? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `MaterialDynamicInputLayoutErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `field` | 否 | `string` |
| `actual` | 否 | `unknown` |

### MaterialDynamicInputLayoutErrorCode

- **类型**: `type`
- **签名**: `type MaterialDynamicInputLayoutErrorCode = | 'invalid-name' | 'duplicate-field' | 'invalid-field' | 'invalid-limit' | 'page-too-small'`

### MaterialDynamicInputLayoutField

- **类型**: `interface`
- **签名**: `interface MaterialDynamicInputLayoutField { offset; size; alignment }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `size` | 是 | `number` |
| `alignment` | 是 | `number` |

### MaterialDynamicInputSchema

- **类型**: `interface`
- **签名**: `interface MaterialDynamicInputSchema { name; fields; maxRecords; maxDomains; maxPageBytes; maxBindings; maxEventsPerSample }`
- **说明**: Root-authored declaration for a bounded, read-only runtime record page.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `readonly MaterialDynamicInputField[]` |
| `maxRecords` | 是 | `number` |
| `maxDomains` | 是 | `number` |
| `maxPageBytes` | 是 | `number` |
| `maxBindings` | 是 | `number` |
| `maxEventsPerSample` | 是 | `number` |

### MaterialError

- **类型**: `type`
- **签名**: `type MaterialError = { [C in MaterialErrorCode]: MaterialErrorFor<C>; }[MaterialErrorCode]`

### MaterialErrorCode

- **类型**: `type`
- **签名**: `type MaterialErrorCode = (typeof MATERIAL_ERROR_CODES)[number]`

### MaterialErrorDetail

- **类型**: `type`
- **签名**: `type MaterialErrorDetail = MaterialErrorDetailByCode[MaterialErrorCode]`

### MaterialErrorFor

- **类型**: `type`
- **签名**: `type MaterialErrorFor = { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: MaterialErrorDetailByCode[C]; readonly message: string; }`

### MaterialGBufferLayout

- **类型**: `type`
- **签名**: `type MaterialGBufferLayout = typeof STANDARD_GBUFFER_V2_LAYOUT`

### MaterialGenerationVector

- **类型**: `interface`
- **签名**: `interface MaterialGenerationVector { dependencies }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dependencies` | 是 | `Readonly<Record<string, number>>` |

### materialGuidText

- **类型**: `function`
- **签名**: `(value: string | Uint8Array) => string`

### MaterialLayerUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface MaterialLayerUnsupportedDetail { code; material; layer; parameters; program; path; reason }`
- **说明**: A selected program silently cannot evaluate an authored layer.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-layer-unsupported'` |
| `material` | 是 | `string` |
| `layer` | 是 | `MaterialPhysicalLayer` |
| `parameters` | 是 | `readonly string[]` |
| `program` | 是 | `string` |
| `path` | 是 | `'forward-and-deferred' \| 'deferred'` |
| `reason` | 是 | `'layer-free-root' \| 'custom-data-owned-by-subsurface'` |

### materialLightingInputBindings

- **类型**: `function`
- **签名**: `(userRegionBindingEnd: number) => { readonly skySh: number; readonly irradianceSampler: number; readonly prefilterMap: number; readonly prefilterSampler: number; readonly brdfLut: number; readonly sk…`

### MaterialParallaxContractInvalidDetail

- **类型**: `interface`
- **签名**: `interface MaterialParallaxContractInvalidDetail { code; material; parameter; field; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-parallax-contract-invalid'` |
| `material` | 是 | `string` |
| `parameter` | 是 | `'displacementMode'` |
| `field` | 是 | `'normalTexture' \| 'metallicTexture'` |
| `action` | 是 | `'provide-normal-texture' \| 'use-packed-metallic-roughness'` |

### MaterialParameter

- **类型**: `interface`
- **签名**: `interface MaterialParameter { name; type; colorSpace?; sampleType?; default?; optional? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `MaterialParameterType` |
| `colorSpace` | 否 | `MaterialColorSpace` |
| `sampleType` | 否 | `'float' \| 'unfilterable-float'` |
| `default` | 否 | `MaterialValue` |
| `optional` | 否 | `boolean` |

### MaterialParameterProjection

- **类型**: `type`
- **签名**: `type MaterialParameterProjection = | MaterialParameterNumericProjection | MaterialParameterTextureProjection | MaterialParameterResourceProjection`

### MaterialParameterResourceProjection

- **类型**: `interface`
- **签名**: `interface MaterialParameterResourceProjection { kind; name; type; resource; coordinates? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'sampler' \| 'storage-buffer'` |
| `name` | 是 | `string` |
| `type` | 是 | `'sampler' \| 'sampler_comparison' \| 'storage_buffer'` |
| `resource` | 是 | `MaterialResourceBindingLayout` |
| `coordinates` | 否 | `never` |

### MaterialParameterTextureProjection

- **类型**: `interface`
- **签名**: `interface MaterialParameterTextureProjection { kind; name; type; coordinates; resource }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `name` | 是 | `string` |
| `type` | 是 | `TextureViewParamType` |
| `coordinates` | 是 | `MaterialCoordinateRecordLayout` |
| `resource` | 是 | `{ readonly parameter: string; readonly texture: MaterialResourceBindingLayout; readonly sampler: Ma…` |

### MaterialParameterType

- **类型**: `type`
- **签名**: `type MaterialParameterType = | 'bool' | 'f32' | 'i32' | 'u32' | 'vec2' | 'vec3' | 'vec4' | 'color' | MaterialTextureParameterType`

### MaterialParameterTypeUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface MaterialParameterTypeUnsupportedDetail { code; stage; material; parameter; type; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-parameter-type-unsupported'` |
| `stage` | 是 | `'cook' \| 'runtime'` |
| `material` | 是 | `string` |
| `parameter` | 是 | `string` |
| `type` | 是 | `string` |
| `action` | 是 | `'use-supported-type'` |

### MaterialParamMissingRequiredDetail

- **类型**: `interface`
- **签名**: `interface MaterialParamMissingRequiredDetail { code; paramName }`
- **说明**: Detail for `material-param-missing-required` — material values miss a key that paramSchema declares without a default.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-param-missing-required'` |
| `paramName` | 是 | `string` |

### MaterialParamType

- **类型**: `type`
- **签名**: `type MaterialParamType = | NumericParamType | TextureBindingParamType | StorageBindingParamType`
- **说明**: Closed union of WGSL material-parameter type literals (17 members).

### MaterialParamTypeMismatchDetail

- **类型**: `interface`
- **签名**: `interface MaterialParamTypeMismatchDetail { code; paramName; expectedType; actualValue }`
- **说明**: Detail for `material-param-type-mismatch` — a material value does not match paramSchema expected type at runtime register.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-param-type-mismatch'` |
| `paramName` | 是 | `string` |
| `expectedType` | 是 | `string` |
| `actualValue` | 是 | `unknown` |

### MaterialParamUnknownDetail

- **类型**: `interface`
- **签名**: `interface MaterialParamUnknownDetail { code; paramName }`
- **说明**: Detail for `material-param-unknown` — material values contain a key not in paramSchema.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-param-unknown'` |
| `paramName` | 是 | `string` |

### MaterialParticleInput

- **类型**: `interface`
- **签名**: `interface MaterialParticleInput { name; type; visibility; lane }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `MaterialParticleInputType` |
| `visibility` | 是 | `MaterialParticleInputVisibility` |
| `lane` | 是 | `number` |

### MaterialParticleInputType

- **类型**: `type`
- **签名**: `type MaterialParticleInputType = 'f32' | 'vec2<f32>' | 'vec3<f32>' | 'vec4<f32>'`

### MaterialParticleInputVisibility

- **类型**: `type`
- **签名**: `type MaterialParticleInputVisibility = 'vertex' | 'fragment' | 'vertex-fragment'`

### MaterialPass

- **类型**: `interface`
- **签名**: `interface MaterialPass { name; program; outputs?; renderState? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `program` | 是 | `MaterialProgram` |
| `outputs` | 否 | `readonly MaterialColorOutput[]` |
| `renderState` | 否 | `Readonly<Record<string, unknown>>` |

### materialPassLightMode

- **类型**: `function`
- **签名**: `(pass: Pick<MaterialPass, "renderState">) => string | undefined`

### MaterialPassList

- **类型**: `type`
- **签名**: `type MaterialPassList = readonly [MaterialPass, ...MaterialPass[]]`

### materialPassTags

- **类型**: `function`
- **签名**: `(pass: Pick<MaterialPass, "renderState">) => Readonly<Record<string, string>>`
- **说明**: Pass tags are the explicit domain authority.

### MaterialPayloadBoundsDetail

- **类型**: `interface`
- **签名**: `interface MaterialPayloadBoundsDetail { code; stage; material; layoutIdentity; slot; byteOffset; byteLength; payloadBytes, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-payload-bounds'` |
| `stage` | 是 | `'compile' \| 'cook' \| 'extract' \| 'record'` |
| `material` | 是 | `string` |
| `layoutIdentity` | 是 | `string` |
| `slot` | 是 | `string` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |
| `payloadBytes` | 是 | `number` |
| `action` | 是 | `'stop-draw'` |

### MaterialPhysicalContractError

- **类型**: `class`
- **签名**: `class MaterialPhysicalContractError`

### MaterialPhysicalContractInvalidDetail

- **类型**: `interface`
- **签名**: `interface MaterialPhysicalContractInvalidDetail { code; material; layer; missing?; conflicting?; pass?; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-physical-contract-invalid'` |
| `material` | 是 | `string` |
| `layer` | 是 | `MaterialPhysicalLayer` |
| `missing` | 否 | `readonly string[]` |
| `conflicting` | 否 | `readonly string[]` |
| `pass` | 否 | `string` |
| `reason` | 是 | `'incomplete-layer' \| 'child-parameter' \| 'deferred-pass'` |

### materialPhysicalContractResult

- **类型**: `function`
- **签名**: `(detail: Omit<MaterialPhysicalContractInvalidDetail, "code">) => MaterialErrorFor<"material-physical-contract-invalid">`

### MaterialPhysicalLayer

- **类型**: `type`
- **签名**: `type MaterialPhysicalLayer = | 'clearcoat' | 'anisotropy' | 'sheen' | 'iridescence' | 'specular' | 'diffuseTransmission' | 'root'`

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

### MaterialPostProcessContract

- **类型**: `interface`
- **签名**: `interface MaterialPostProcessContract { placement; input; output }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `placement` | 是 | `'after-tonemap'` |
| `input` | 是 | `'current-output'` |
| `output` | 是 | `'current-output'` |

### MaterialProgram

- **类型**: `interface`
- **签名**: `interface MaterialProgram { gbuffer?; forwardFog?; bindings?; sceneDepth?; postProcess?; module; vertexEntry?; fragmentEntry?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gbuffer` | 否 | `MaterialGBufferLayout` |
| `forwardFog` | 否 | `'height-vertex/1'` |
| `bindings` | 否 | `MaterialProgramBindingContract` |
| `sceneDepth` | 否 | `MaterialSceneDepth` |
| `postProcess` | 否 | `MaterialPostProcessContract` |
| `module` | 是 | `string` |
| `vertexEntry` | 否 | `string` |
| `fragmentEntry` | 否 | `string` |
| `moduleSlots` | 否 | `Readonly<Record<string, string>>` |

### MaterialProgramAbi

- **类型**: `interface`
- **签名**: `interface MaterialProgramAbi { gbuffer?; compactGbuffer?; forwardFog?; positionBounds?; entryPoints?; bindings?; systemInputs?; sceneDepth?, … (+13) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `gbuffer` | 否 | `MaterialGBufferLayout` |
| `compactGbuffer` | 否 | `CompactGBufferLayout` |
| `forwardFog` | 否 | `'height-vertex/1'` |
| `positionBounds` | 否 | `'standard-input' \| 'standard-surface'` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |
| `bindings` | 否 | `MaterialProgramBindingContract` |
| `systemInputs` | 否 | `MaterialProgramSystemInputs` |
| `sceneDepth` | 否 | `MaterialSceneDepth` |
| `tangentFrame32` | 否 | `{ readonly directEntry: string; readonly sceneIndexEntry?: string; readonly vertexInputs: readonly …` |
| `postProcess` | 否 | `MaterialPostProcessContract` |
| `directEntry` | 是 | `string` |
| `sceneIndexEntry` | 否 | `string` |
| `materialRow` | 是 | `{ readonly byteLength: number; readonly addressUnitBytes?: typeof MATERIAL_SCENE_ADDRESS_UNIT_BYTES…` |
| `resourceSlots` | 是 | `readonly MaterialProgramResourceSlot[]` |
| `uvSets` | 是 | `readonly { readonly parameter: string; readonly set: number }[]` |
| `vertexInputs` | 是 | `readonly MaterialProgramVertexInput[]` |
| `alphaMask` | 是 | `{ readonly cutoff: string; readonly source: string }` |
| `reflection` | 是 | `{ readonly layoutIdentity: string; readonly resourceSlots: readonly MaterialProgramResourceSlot[]; …` |
| `receiptIdentity` | 是 | `string` |
| `generation` | 是 | `number` |
| `surface` | 否 | `MaterialSurfaceProgramAbi` |

### MaterialProgramAddress

- **类型**: `type`
- **签名**: `type MaterialProgramAddress = 'direct' | 'scene-index'`

### MaterialProgramBindingContract

- **类型**: `type`
- **签名**: `type MaterialProgramBindingContract = (typeof BINDING_CONTRACTS)[number]`

### MaterialProgramResourceSlot

- **类型**: `interface`
- **签名**: `interface MaterialProgramResourceSlot { name; parameter; kind; group; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `parameter` | 是 | `string` |
| `kind` | 是 | `MaterialResourceKind` |
| `group` | 是 | `number` |
| `binding` | 是 | `number` |

### MaterialProgramSystemInputs

- **类型**: `interface`
- **签名**: `interface MaterialProgramSystemInputs { water }`
- **说明**: Compiler-certified engine resources, independent of Surface deformation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `water` | 是 | `'water-frame/3'` |

### materialProgramUsesSkin

- **类型**: `function`
- **签名**: `(abi: Pick<MaterialProgramAbi, "vertexInputs"> | undefined) => boolean`
- **说明**: Skin capability derives from the admitted vertex contract, not a second flag.

### MaterialProgramVertexInput

- **类型**: `interface`
- **签名**: `interface MaterialProgramVertexInput { semantic; location; format }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `semantic` | 是 | `string` |
| `location` | 是 | `number` |
| `format` | 是 | `string` |

### MaterialRasterSourceInputs

- **类型**: `interface`
- **签名**: `interface MaterialRasterSourceInputs { modules; materials }`
- **说明**: One source closure shared by all runtime selections for an authored material.

| 成员 | 必填 | 类型 |
|---|---|---|
| `modules` | 是 | `MaterialSourcePublication` |
| `materials` | 是 | `MaterialTable` |

### MaterialRasterSourceRecipe

- **类型**: `interface`
- **签名**: `interface MaterialRasterSourceRecipe { inputs; selection }`
- **说明**: Device-independent program declaration carried by render publication.

| 成员 | 必填 | 类型 |
|---|---|---|
| `inputs` | 是 | `MaterialRasterSourceInputs` |
| `selection` | 是 | `MaterialRasterSourceSelection` |

### MaterialRasterSourceSelection

- **类型**: `interface`
- **签名**: `interface MaterialRasterSourceSelection { material; pass; context; address; artifactDigest; vertexColorAvailable? }`
- **说明**: Exact producer-selected compilation input with the expected output identity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `context` | 是 | `MaterialCookRasterContext` |
| `address` | 是 | `MaterialProgramAddress` |
| `artifactDigest` | 是 | `string` |
| `vertexColorAvailable` | 否 | `boolean` |

### MaterialRenderState

- **类型**: `interface`
- **签名**: `interface MaterialRenderState { outputs?; cullMode?; depthCompare?; depthWriteEnabled?; colorWriteMask?; depthBias?; depthBiasSlopeScale?; depthBiasClamp?, … (+7) }`
- **说明**: Material render-state POD interface — all fields optional (AC-03).

| 成员 | 必填 | 类型 |
|---|---|---|
| `outputs` | 否 | `readonly MaterialColorOutput[]` |
| `cullMode` | 否 | `'none' \| 'front' \| 'back'` |
| `depthCompare` | 否 | `GPUCompareFunction` |
| `depthWriteEnabled` | 否 | `boolean` |
| `colorWriteMask` | 否 | `GPUColorWriteFlags` |
| `depthBias` | 否 | `number` |
| `depthBiasSlopeScale` | 否 | `number` |
| `depthBiasClamp` | 否 | `number` |
| `blend` | 否 | `GPUBlendState` |
| `fog` | 否 | `boolean` |
| `alphaToCoverageEnabled` | 否 | `boolean` |
| `stencil` | 否 | `StencilFaceState` |
| `stencilReadMask` | 否 | `number` |
| `stencilWriteMask` | 否 | `number` |
| `frontFace` | 否 | `'ccw' \| 'cw'` |

### MaterialResourceBindingLayout

- **类型**: `interface`
- **签名**: `interface MaterialResourceBindingLayout { name; parameter?; kind; binding }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `parameter` | 否 | `string` |
| `kind` | 是 | `MaterialResourceKind` |
| `binding` | 是 | `number` |

### MaterialResourceKind

- **类型**: `type`
- **签名**: `type MaterialResourceKind = (typeof MATERIAL_RESOURCE_KINDS)[number]`

### MaterialRootAsset

- **类型**: `interface`
- **签名**: `interface MaterialRootAsset { domain?; subsurfaceProfile?; kind; colorSpace?; parent?; passes?; parameters?; staticSwitches?, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `domain` | 否 | `MaterialRootDomain` |
| `subsurfaceProfile` | 否 | `string` |
| `kind` | 是 | `'material'` |
| `colorSpace` | 否 | `MaterialColorSpace` |
| `parent` | 否 | `never` |
| `passes` | 否 | `MaterialPassList` |
| `parameters` | 否 | `readonly MaterialParameter[]` |
| `staticSwitches` | 否 | `MaterialStaticSwitches` |
| `values` | 否 | `Readonly<Record<string, MaterialValue \| null>>` |
| `particleInputs` | 否 | `readonly MaterialParticleInput[]` |
| `surface` | 否 | `MaterialSurfaceDeclaration` |

### MaterialRootDomain

- **类型**: `type`
- **签名**: `type MaterialRootDomain = Exclude<MaterialDomain, 'volume'>`

### MaterialSceneDepth

- **类型**: `type`
- **签名**: `type MaterialSceneDepth = 'read-only' | 'before-pass'`

### MaterialSchemaMismatchDetail

- **类型**: `interface`
- **签名**: `interface MaterialSchemaMismatchDetail { code; mismatchKind; materialShaderPath; expectedParam?; actualBinding?; actualCount?; maxAllowed?; expectedBytes?, … (+2) }`
- **说明**: Detail for `material-schema-mismatch` — paramSchema vs BGL mismatch at build-time.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-schema-mismatch'` |
| `mismatchKind` | 是 | `'schema-extra' \| 'shader-extra' \| 'type-mismatch' \| 'bg-overflow'` |
| `materialShaderPath` | 是 | `string` |
| `expectedParam` | 否 | `string` |
| `actualBinding` | 否 | `number` |
| `actualCount` | 否 | `number` |
| `maxAllowed` | 否 | `number` |
| `expectedBytes` | 否 | `number` |
| `availableBytes` | 否 | `number` |
| `owner` | 否 | `string` |

### MaterialShaderBindingMismatchDetail

- **类型**: `interface`
- **签名**: `interface MaterialShaderBindingMismatchDetail { code; mismatchKind; materialShaderPath; expected; actual?; expectedParam }`
- **说明**: Detail for `material-shader-binding-mismatch` — vite-plugin-shader build-time single-direction superset gate (feat-20260613-material-paramschema-driven- binding M2 / D-9 / D-10).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-shader-binding-mismatch'` |
| `mismatchKind` | 是 | `'binding-missing' \| 'binding-type-mismatch'` |
| `materialShaderPath` | 是 | `string` |
| `expected` | 是 | `BindGroupLayoutEntry` |
| `actual` | 否 | `BindGroupLayoutEntry` |
| `expectedParam` | 是 | `string` |

### MaterialShaderNotFoundDetail

- **类型**: `interface`
- **签名**: `interface MaterialShaderNotFoundDetail { code; identifier; registeredShaderIds }`
- **说明**: Detail for `material-shader-not-found` — ShaderRegistry lookup miss.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-shader-not-found'` |
| `identifier` | 是 | `string` |
| `registeredShaderIds` | 是 | `readonly string[]` |

### MaterialSourcePublication

- **类型**: `interface`
- **签名**: `interface MaterialSourcePublication { schemaVersion; modules }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'material-source-modules/1'` |
| `modules` | 是 | `readonly ( \| { readonly kind: 'engine'; readonly module: string; readonly digest: string } \| { read…` |

### MaterialStaticSwitches

- **类型**: `type`
- **签名**: `type MaterialStaticSwitches = Readonly<Partial<Record<MaterialStaticSwitchName, boolean>>>`

### MaterialStaticSwitchName

- **类型**: `type`
- **签名**: `type MaterialStaticSwitchName = (typeof MATERIAL_STATIC_SWITCH_NAMES)[number]`

### MaterialSurfaceAbiMismatchDetail

- **类型**: `interface`
- **签名**: `interface MaterialSurfaceAbiMismatchDetail { code; material; pass; source; slot; expected; actual; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-surface-abi-mismatch'` |
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `source` | 是 | `string` |
| `slot` | 是 | `'surface'` |
| `expected` | 是 | `string` |
| `actual` | 是 | `string` |
| `action` | 是 | `'repair-surface-export'` |

### MaterialSurfaceDeclaration

- **类型**: `interface`
- **签名**: `interface MaterialSurfaceDeclaration { abiVersion?; model; module; dynamicInput?; deformation? }`
- **说明**: Root-owned model selection and imported Surface module.

| 成员 | 必填 | 类型 |
|---|---|---|
| `abiVersion` | 否 | `1 \| 2` |
| `model` | 是 | `MaterialSurfaceModel` |
| `module` | 是 | `string` |
| `dynamicInput` | 否 | `MaterialDynamicInputSchema` |
| `deformation` | 否 | `MaterialDeformationDeclaration` |

### MaterialSurfaceForbiddenInterfaceDetail

- **类型**: `interface`
- **签名**: `interface MaterialSurfaceForbiddenInterfaceDetail { code; material; pass; source; slot; interface; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-surface-forbidden-interface'` |
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `source` | 是 | `string` |
| `slot` | 是 | `'surface'` |
| `interface` | 是 | `\| 'fragment-entry' \| 'vertex-entry' \| 'compute-entry' \| 'resource-binding' \| 'engine-entry' \| 'vert…` |
| `action` | 是 | `'remove-forbidden-interface'` |

### MaterialSurfaceModel

- **类型**: `type`
- **签名**: `type MaterialSurfaceModel = (typeof MATERIAL_SURFACE_MODELS)[number]`

### MaterialSurfacePassKind

- **类型**: `type`
- **签名**: `type MaterialSurfacePassKind = | 'nearest-layer' | 'color' | 'depth' | 'visibility' | 'coverage' | 'depth-velocity' | 'forward-color' | 'forward-color-temporal' | 'forward-color-velocity' | 'deferred…`

### MaterialSurfaceProgramAbi

- **类型**: `interface`
- **签名**: `interface MaterialSurfaceProgramAbi { abiVersion?; model; module; inputAbi; outputAbi; passes; deformation?; dynamicInput? }`
- **说明**: Producer-owned model facts shared by the direct and scene-index entries.

| 成员 | 必填 | 类型 |
|---|---|---|
| `abiVersion` | 否 | `1 \| 2` |
| `model` | 是 | `MaterialSurfaceModel` |
| `module` | 是 | `string` |
| `inputAbi` | 是 | `string` |
| `outputAbi` | 是 | `string` |
| `passes` | 是 | `readonly MaterialSurfacePassKind[]` |
| `deformation` | 否 | `MaterialDeformationProgramAbi` |
| `dynamicInput` | 否 | `{ readonly layout: MaterialDynamicInputLayout; readonly group: number; readonly binding: number; re…` |

### MaterialSurfaceSlotMissingDetail

- **类型**: `interface`
- **签名**: `interface MaterialSurfaceSlotMissingDetail { code; material; pass; source; slot; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-surface-slot-missing'` |
| `material` | 是 | `string` |
| `pass` | 是 | `string` |
| `source` | 是 | `string` |
| `slot` | 是 | `'surface'` |
| `action` | 是 | `'add-surface-slot'` |

### MaterialTable

- **类型**: `type`
- **签名**: `type MaterialTable = Readonly<Record<string, MaterialAsset | SubsurfaceProfileAsset>>`

### MaterialTangentRequiredDetail

- **类型**: `interface`
- **签名**: `interface MaterialTangentRequiredDetail { code; material; mesh; layer; uv; attributes; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-tangent-required'` |
| `material` | 是 | `string` |
| `mesh` | 是 | `string` |
| `layer` | 是 | `string` |
| `uv` | 是 | `string` |
| `attributes` | 是 | `readonly string[]` |
| `reason` | 是 | `string` |

### MaterialTemplateSources

- **类型**: `interface`
- **签名**: `interface MaterialTemplateSources { engine; project }`
- **说明**: Module identities and provenance retained for deferred shader selection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `engine` | 是 | `Readonly<Record<string, string>>` |
| `project` | 是 | `Readonly<Record<string, string>>` |

### MaterialTextureBindingPod

- **类型**: `interface`
- **签名**: `interface MaterialTextureBindingPod { slot; textureIndex; texCoord? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `slot` | 是 | `MaterialTextureSlot` |
| `textureIndex` | 是 | `number` |
| `texCoord` | 否 | `number` |

### materialTextureBindingType

- **类型**: `function`
- **签名**: `(type: MaterialTextureParameterType) => (typeof TEXTURE_BINDING_TYPES)[MaterialTextureParameterType]`
- **说明**: The derived binding type of one texture parameter.

### MaterialTextureCoordinateInvalidDetail

- **类型**: `interface`
- **签名**: `interface MaterialTextureCoordinateInvalidDetail { code; stage; material; layoutIdentity; parameter; slot; reason; action }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'material-texture-coordinate-invalid'` |
| `stage` | 是 | `'compile' \| 'cook' \| 'extract' \| 'record'` |
| `material` | 是 | `string` |
| `layoutIdentity` | 是 | `string` |
| `parameter` | 是 | `string` |
| `slot` | 是 | `string` |
| `reason` | 是 | `'missing' \| 'non-finite' \| 'shape'` |
| `action` | 是 | `'recook'` |

### MaterialTextureCoordinates

- **类型**: `interface`
- **签名**: `interface MaterialTextureCoordinates { set?; physicalUvScale?; transform? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `set` | 否 | `number` |
| `physicalUvScale` | 否 | `readonly [number, number]` |
| `transform` | 否 | `{ readonly offset?: readonly [number, number]; readonly scale?: readonly [number, number]; readonly…` |

### MaterialTextureParameterType

- **类型**: `type`
- **签名**: `type MaterialTextureParameterType = keyof typeof TEXTURE_BINDING_TYPES`

### MaterialTextureReference

- **类型**: `type`
- **签名**: `type MaterialTextureReference = | AssetGuid | AssetHandle<'texture' | 'gpu-texture' | 'video'> | string`

### MaterialTextureSlot

- **类型**: `type`
- **签名**: `type MaterialTextureSlot = (typeof MATERIAL_TEXTURE_SLOTS)[number]`

### MaterialTextureValue

- **类型**: `type`
- **签名**: `type MaterialTextureValue = { readonly sampler?: AssetGuid | AssetHandle<'sampler'> | string; readonly coordinates?: MaterialTextureCoordinates; readonly occlusionStrength?: number; } & ( | { readonl…`

### MaterialValue

- **类型**: `type`
- **签名**: `type MaterialValue = boolean | number | readonly number[] | string | MaterialTextureValue`

### materialValuesToLinearRuntime

- **类型**: `function`
- **签名**: `(values: Readonly<Record<string, MaterialValue | null>> | undefined, parameters: readonly MaterialColorParameterSchema[], assetColorSpace?: MaterialColorSpace, overrides?: readonly MaterialColorParam…`
- **说明**: Project authored MaterialAsset values into a fresh runtime value map.

### MAX_CLIPPING_PLANES

- **类型**: `const`
- **签名**: `6`

### MAX_GEN

- **类型**: `const`
- **签名**: `255`
- **说明**: Maximum generation value (2^8 - 1 = 255).

### MAX_SHADOW_CAPSULES_PER_SKELETON

- **类型**: `const`
- **签名**: `64`
- **说明**: Upper bound on `SkeletonAsset.shadowCapsules` entries, checked at load.

### MAX_SLOT

- **类型**: `const`
- **签名**: `number`
- **说明**: Maximum slot index (2^24 - 1 = 16_777_215).

### MESH_MATERIAL_SLOT_SOURCE_OVERRIDE_PAYLOAD_SCHEMA

- **类型**: `const`
- **签名**: `{ readonly type: "object"; readonly properties: { readonly materialSlots: { readonly type: "array"; readonly items: { readonly type: "object"; readonly properties: { readonly slotName: { readonly typ…`
- **说明**: Shared payload contract explicitly published by Mesh-producing importers.

### MeshAsset

- **类型**: `interface`
- **签名**: `interface MeshAsset { kind; collision?; vertices; attributeStorage?; indices?; attributes; aabb?; submeshes, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'mesh'` |
| `collision` | 否 | `MeshCollision` |
| `vertices` | 是 | `Float32Array` |
| `attributeStorage` | 否 | `'interleaved' \| 'static-streams' \| undefined` |
| `indices` | 否 | `Uint16Array \| Uint32Array` |
| `attributes` | 是 | `VertexAttributeMap` |
| `aabb` | 否 | `Float32Array` |
| `submeshes` | 是 | `readonly Submesh[]` |
| `cardLayout` | 否 | `MeshCardLayout` |
| `distanceField` | 否 | `MeshDistanceField & { readonly sectionSidedness: readonly (0 \| 1)[]; readonly artifact?: { readonly…` |
| `materialSlots` | 是 | `readonly MeshMaterialSlot[]` |
| `lods` | 否 | `readonly MeshLodLevel[]` |
| `lodHysteresis` | 否 | `number` |
| `morphTargets` | 否 | `readonly MorphTarget[]` |
| `morphWeights` | 否 | `Float32Array` |

### MeshCardLayout

- **类型**: `interface`
- **签名**: `interface MeshCardLayout { meshDigest; bounds; cards; sidednessDigest; sampling }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshDigest` | 是 | `string` |
| `bounds` | 是 | `{ readonly min: readonly [number, number, number]; readonly max: readonly [number, number, number];…` |
| `cards` | 是 | `readonly MeshCardProjection[]` |
| `sidednessDigest` | 是 | `string` |
| `sampling` | 是 | `{ readonly resolution: number; readonly spacing: number; readonly rays: number; readonly surfels: n…` |

### MeshCardProjection

- **类型**: `interface`
- **签名**: `interface MeshCardProjection { origin; u; v; n; width; height; depth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `u` | 是 | `readonly [number, number, number]` |
| `v` | 是 | `readonly [number, number, number]` |
| `n` | 是 | `readonly [number, number, number]` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |

### MeshCollision

- **类型**: `interface`
- **签名**: `interface MeshCollision { positions; indices }`
- **说明**: Static, welded collision geometry produced from the mesh's triangle sections.

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `indices` | 是 | `Uint32Array` |

### MeshDistanceField

- **类型**: `type`
- **签名**: `type MeshDistanceField = MeshDistanceFieldData & ( | { readonly policy: Extract< DistanceFieldPolicy, { readonly kind: 'signed-solid' | 'two-sided' } >; readonly surface?: never; } | { readonly polic…`
- **说明**: Sampled visibility requires the same canonical source surface as its samples.

### MeshDistanceFieldSurface

- **类型**: `interface`
- **签名**: `interface MeshDistanceFieldSurface { positions; indices; triangleSidedness; nodes; primitiveOrder }`
- **说明**: Flat canonical source geometry and a complete derived BVH.

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `indices` | 是 | `Uint32Array` |
| `triangleSidedness` | 是 | `Uint32Array` |
| `nodes` | 是 | `Uint8Array` |
| `primitiveOrder` | 是 | `Uint32Array` |

### MeshLodLevel

- **类型**: `interface`
- **签名**: `interface MeshLodLevel { mesh; screenSize }`
- **说明**: One lower-detail geometry selected from a root MeshAsset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mesh` | 是 | `AssetGuid \| AssetHandle<'mesh'>` |
| `screenSize` | 是 | `number` |

### MeshMaterialSlot

- **类型**: `interface`
- **签名**: `interface MeshMaterialSlot { slotName; sourceKey?; defaultMaterial? }`
- **说明**: Mesh-owned default binding for one stable material slot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotName` | 是 | `string` |
| `sourceKey` | 否 | `string` |
| `defaultMaterial` | 否 | `AssetGuid \| AssetHandle<'material'>` |

### MeshMaterialSlotReconcileResult

- **类型**: `type`
- **签名**: `type MeshMaterialSlotReconcileResult = | { readonly ok: true; readonly slots: readonly MeshMaterialSlotTopologyEntry[]; readonly currentToStableSlot: readonly number[]; } | { readonly ok: false; read…`

### MeshMaterialSlotSource

- **类型**: `interface`
- **签名**: `interface MeshMaterialSlotSource { guidByIndex?; nameByIndex?; sourceKeyByIndex? }`
- **说明**: Source material facts shared by mesh and sidecar producers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guidByIndex` | 否 | `ReadonlyMap<number, string>` |
| `nameByIndex` | 否 | `ReadonlyMap<number, string>` |
| `sourceKeyByIndex` | 否 | `ReadonlyMap<number, string>` |

### MeshMaterialSlotTopologyChange

- **类型**: `interface`
- **签名**: `interface MeshMaterialSlotTopologyChange { code; previousIndices; nextIndices; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'mesh-material-slot-topology-change'` |
| `previousIndices` | 是 | `readonly number[]` |
| `nextIndices` | 是 | `readonly number[]` |
| `hint` | 是 | `string` |

### MeshMaterialSlotTopologyEntry

- **类型**: `interface`
- **签名**: `interface MeshMaterialSlotTopologyEntry { slotName; sourceKey?; defaultMaterialGuid?; tombstone? }`
- **说明**: JSON-safe producer topology persisted beside an imported Mesh output.

| 成员 | 必填 | 类型 |
|---|---|---|
| `slotName` | 是 | `string` |
| `sourceKey` | 否 | `string` |
| `defaultMaterialGuid` | 否 | `string` |
| `tombstone` | 否 | `true` |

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

### MetricError

- **类型**: `type`
- **签名**: `type MetricError = | (MetricErrorBase & { readonly code: | 'metric-not-declared' | 'metric-kind-unknown' | 'metric-status-not-ok' | 'metric-schema-malformed'; readonly detail?: MetricLegacyDetail | u…`
- **说明**: Structural shape of a forgeax metric error (feat-20260512 T-002).

### MetricErrorCode

- **类型**: `type`
- **签名**: `type MetricErrorCode = MetricError['code']`
- **说明**: Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1).

### MetricErrorDetail

- **类型**: `type`
- **签名**: `type MetricErrorDetail = NonNullable<MetricError['detail']>`
- **说明**: Non-optional detail projection carried by `MetricError`.

### MetricLegacyDetail

- **类型**: `interface`
- **签名**: `interface MetricLegacyDetail { stage? }`
- **说明**: Per-code detail shape for the four legacy `MetricErrorCode` members (`'metric-not-declared'` / `'metric-kind-unknown'` / `'metric-status-not-ok'` / `'metric-schema-malformed'`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 否 | `undefined` |

### mipDimension

- **类型**: `function`
- **签名**: `(size: number, level: number) => number`
- **说明**: One mip axis, without signed 32-bit coercion or wrapped shift counts.

### MorphTarget

- **类型**: `interface`
- **签名**: `interface MorphTarget { position?; normal?; tangent? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `Float32Array` |
| `normal` | 否 | `Float32Array` |
| `tangent` | 否 | `Float32Array` |

### NativeCookError

- **类型**: `type`
- **签名**: `type NativeCookError = AssetStageErrorWithDetail< 'native-cook', 'native-cook-failed', Extract<AssetStageErrorDetail, { readonly guid: string; readonly producer: string }> >`

### NavigationBakeSettings

- **类型**: `interface`
- **签名**: `interface NavigationBakeSettings { radius; height; maxSlopeDeg; maxStep; cellSize; cellHeight }`
- **说明**: Metres, Y-up, finite ground agents.

| 成员 | 必填 | 类型 |
|---|---|---|
| `radius` | 是 | `number` |
| `height` | 是 | `number` |
| `maxSlopeDeg` | 是 | `number` |
| `maxStep` | 是 | `number` |
| `cellSize` | 是 | `number` |
| `cellHeight` | 是 | `number` |

### NavigationMeshAsset

- **类型**: `interface`
- **签名**: `interface NavigationMeshAsset { kind; version; sourceDigest; settings; vertices; polygons }`
- **说明**: Compiler-free, portable convex polygons in world coordinates.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'navigation-mesh'` |
| `version` | 是 | `'recast-poly/1'` |
| `sourceDigest` | 是 | `string` |
| `settings` | 是 | `NavigationBakeSettings` |
| `vertices` | 是 | `readonly number[]` |
| `polygons` | 是 | `readonly (readonly number[])[]` |

### normalizeClippingPlanes

- **类型**: `function`
- **签名**: `(planes: readonly ClippingPlane[]) => readonly ClippingPlane[]`
- **说明**: Detach and normalize coefficients together, preserving the signed half-space.

### NumericParamSchemaEntry

- **类型**: `interface`
- **签名**: `interface NumericParamSchemaEntry { name; type; colorSpace?; default? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `NumericParamType` |
| `colorSpace` | 否 | `'srgb' \| 'linear'` |
| `default` | 否 | `number \| readonly number[]` |

### NumericParamType

- **类型**: `type`
- **签名**: `type NumericParamType = 'f32' | 'i32' | 'u32' | 'vec2' | 'vec3' | 'vec4' | 'color'`
- **说明**: 7 numeric WGSL types — std140-packed into one merged UBO entry (D-3).

### numMipLevels

- **类型**: `function`
- **签名**: `(size: { readonly width: number; readonly height: number; }, depth?: number) => number`
- **说明**: Full mip chain for an admitted extent; array layer counts never enter the calculation.

### ok

- **类型**: `function`
- **签名**: `<T>(value: T) => ResultOk<T>`
- **说明**: Construct a success branch.

### pack

- **类型**: `function`
- **签名**: `(slot: number, gen: number) => number`
- **说明**: Pack (slot, gen) into a u32 handle.

### PACK_ERROR_HINTS

- **类型**: `const`
- **签名**: `{ readonly 'pack-module-not-found': "correct the import relative to detail.sourcePath, or install the named package in the project, then rebuild"; readonly 'pack-malformed-meta': "repair detail.path …`
- **说明**: Per-code .hint string literals SSOT.

### Package

- **类型**: `interface`
- **签名**: `interface Package { path; assetGuids; assetCount }`
- **说明**: Runtime view of one import-source package -- the grouping unit for the two-segment asset identity (`<packagePath>.<name>`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `assetGuids` | 是 | `ReadonlySet<string>` |
| `assetCount` | 是 | `number` |

### PackageFetcher

- **类型**: `type`
- **签名**: `type PackageFetcher = (url: string, init?: PackageRequest) => Promise<PackageResponse>`
- **说明**: Browser fetch satisfies this contract; native hosts need no DOM Request/Response objects.

### PackageRequest

- **类型**: `interface`
- **签名**: `interface PackageRequest { method?; signal?; cache?; headers? }`
- **说明**: Resource options shared by DOM and native hosts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `method` | 否 | `string` |
| `signal` | 否 | `AbortSignal \| null` |
| `cache` | 否 | `'default' \| 'reload' \| 'no-store'` |
| `headers` | 否 | `Readonly<Record<string, string>>` |

### PackageResponse

- **类型**: `interface`
- **签名**: `interface PackageResponse { ok; status; bodyUsed?; body?; arrayBuffer; json; text; headers }`
- **说明**: The response operations consumed by Catalog, Pack and binary asset readers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `boolean` |
| `status` | 是 | `number` |
| `bodyUsed` | 否 | `boolean` |
| `body` | 否 | `{ cancel(): Promise<void> } \| null` |
| `arrayBuffer` | 是 | `() => Promise<ArrayBuffer>` |
| `json` | 是 | `() => Promise<unknown>` |
| `text` | 是 | `() => Promise<string>` |
| `headers` | 是 | `{ get(name: string): string \| null }` |

### PackageVerificationEvidence

- **类型**: `interface`
- **签名**: `interface PackageVerificationEvidence { status; digest? }`
- **说明**: Verification state for the Pack v2 package envelope, independent of cook freshness.

| 成员 | 必填 | 类型 |
|---|---|---|
| `status` | 是 | `ArtifactVerificationStatus` |
| `digest` | 否 | `string` |

### PackErrorCode

- **类型**: `type`
- **签名**: `type PackErrorCode = keyof typeof PACK_ERROR_HINTS`
- **说明**: Closed PackErrorCode union — 14 members.

### PackErrorDetail

- **类型**: `type`
- **签名**: `type PackErrorDetail = | { readonly code: 'pack-module-not-found'; readonly sourcePath: string; readonly specifier: string; } | { readonly path: string; readonly ajvErrors: readonly PackSchemaDiagnos…`

### PackIndexEntry

- **类型**: `interface`
- **签名**: `interface CatalogEntry { guid; packageUrl; kind; authoring?; sourcePath; packageId?; provenance?; revision?, … (+14) }`
- **说明**: One stable row from a development or build catalog snapshot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `packageUrl` | 是 | `string` |
| `kind` | 是 | `string` |
| `authoring` | 否 | `AssetAuthoringCapability` |
| `sourcePath` | 是 | `string` |
| `packageId` | 否 | `string` |
| `provenance` | 否 | `ProviderProvenance` |
| `revision` | 否 | `ResourceRevision` |
| `sourceKey` | 否 | `string` |
| `sourceIndex` | 否 | `number` |
| `sourceOverrides` | 否 | `SourceOverrideMap` |
| `sourceOverrideDescriptors` | 否 | `readonly SourceOverrideDescriptor[]` |
| `relations` | 否 | `readonly AssetRelation[]` |
| `diagnostics` | 否 | `readonly CatalogDiagnostic[]` |
| `name` | 否 | `string` |
| `cookReceiptUrl` | 否 | `string` |
| `refs` | 否 | `readonly string[]` |
| `subject` | 否 | `CatalogSubject` |
| `execution` | 否 | `CookExecution` |
| `lifecycle` | 否 | `CatalogLifecycle` |
| `projection` | 否 | `CatalogProjection` |
| `publication` | 否 | `AssetPublicationEnvelope` |

### PackSchemaDiagnostic

- **类型**: `interface`
- **签名**: `interface PackSchemaDiagnostic { instancePath; message; keyword?; schemaPath?; params? }`
- **说明**: Discriminated detail union for PackError — narrowed per PackError.code.

| 成员 | 必填 | 类型 |
|---|---|---|
| `instancePath` | 是 | `string` |
| `message` | 是 | `string` |
| `keyword` | 否 | `string` |
| `schemaPath` | 否 | `string` |
| `params` | 否 | `Readonly<Record<string, unknown>>` |

### PackV2

- **类型**: `interface`
- **签名**: `interface PackV2 { schemaVersion; kind; assets }`
- **说明**: The canonical Pack v2 envelope; its publication tuple is atomic.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `kind` | 是 | `'internal-text-package'` |
| `assets` | 是 | `readonly AssetEnvelopeV2<P>[]` |

### PackV2Error

- **类型**: `interface`
- **签名**: `interface PackV2Error { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `PackV2ErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `PackV2ErrorDetail` |

### PackV2ErrorCode

- **类型**: `type`
- **签名**: `type PackV2ErrorCode = | 'pack-v2-version-unsupported' | 'pack-v2-envelope-invalid' | 'pack-v2-duplicate-guid' | 'pack-v2-duplicate-artifact-key' | 'pack-v2-artifact-descriptor-invalid'`

### PackV2ErrorDetail

- **类型**: `type`
- **签名**: `type PackV2ErrorDetail = | { readonly observed: string; readonly expected: string } | { readonly guid: string; readonly paths: readonly string[] } | { readonly guid: string; readonly artifactKey: str…`

### ParamSchemaDeriveObservationKind

- **类型**: `type`
- **签名**: `type ParamSchemaDeriveObservationKind = | 'admitted-identity-hit' | 'fallback-cache-hit' | 'unregistered-fallback-derive' | 'fallback-layout-sha'`

### ParamSchemaDeriveObserver

- **类型**: `interface`
- **签名**: `interface ParamSchemaDeriveObserver { enabled; observe }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `enabled` | 是 | `boolean` |
| `observe` | 是 | `(event: { readonly kind: ParamSchemaDeriveObservationKind; readonly site: string; }) => void` |

### ParamSchemaEntry

- **类型**: `type`
- **签名**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`
- **说明**: Single material parameter schema entry — discriminated union over the three families (Numeric / TextureBinding / StorageBinding).

### ParamSchemaProjectionOwner

- **类型**: `class`
- **签名**: `class ParamSchemaProjectionOwner { admit(), get(), stats() }`
- **说明**: Immutable/revision owner for runtime ParamSchema projections.

### ParamSchemaProjectionOwnerStats

- **类型**: `interface`
- **签名**: `interface ParamSchemaProjectionOwnerStats { admissions; derivations; projections }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `admissions` | 是 | `number` |
| `derivations` | 是 | `number` |
| `projections` | 是 | `number` |

### ParityCaptureDetail

- **类型**: `interface`
- **签名**: `interface ParityCaptureDetail { stage; leftSize?; rightSize?; cause? }`
- **说明**: Detail shape exclusive to the `'pixel-parity-capture-failed'` path (M1 T-002 / D-P11).

| 成员 | 必填 | 类型 |
|---|---|---|
| `stage` | 是 | `'chromium-launch' \| 'vite-preview' \| 'pixel-readback' \| 'size-mismatch' \| 'diff'` |
| `leftSize` | 否 | `number` |
| `rightSize` | 否 | `number` |
| `cause` | 否 | `string` |

### ParityThresholdDetail

- **类型**: `interface`
- **签名**: `interface ParityThresholdDetail { diffPixelCount; diffPercent; maxChannelDelta; threshold; perPixelThreshold }`
- **说明**: Detail shape exclusive to the `'pixel-parity-threshold-exceeded'` path (M1 T-002 / D-P11).

| 成员 | 必填 | 类型 |
|---|---|---|
| `diffPixelCount` | 是 | `number` |
| `diffPercent` | 是 | `number` |
| `maxChannelDelta` | 是 | `number` |
| `threshold` | 是 | `number` |
| `perPixelThreshold` | 是 | `number` |

### parseConservativeAnimatedBounds

- **类型**: `function`
- **签名**: `(value: unknown) => Float32Array | undefined`
- **说明**: Validate one producer-authored `[minX, minY, minZ, maxX, maxY, maxZ]` bounds row and copy it into the runtime POD.

### ParseErrorDetail

- **类型**: `interface`
- **签名**: `interface ParseErrorDetail { entityKey; component; field; index; refsLength }`
- **说明**: Keyed SceneAsset parse failure context.

| 成员 | 必填 | 类型 |
|---|---|---|
| `entityKey` | 是 | `string` |
| `component` | 是 | `string` |
| `field` | 是 | `string` |
| `index` | 是 | `number` |
| `refsLength` | 是 | `number` |

### parseShadowCapsuleSet

- **类型**: `function`
- **签名**: `(value: unknown, jointCount: number) => ShadowCapsuleSet | undefined`
- **说明**: Validate a skeleton's shadow capsules and copy them into the runtime POD.

### ParticleEffectAsset

- **类型**: `interface`
- **签名**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **说明**: Cooked particle effect payload shared by asset and ECS consumers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'particle-effect'` |
| `schemaVersion` | 是 | `3` |
| `programFingerprint` | 是 | `string` |
| `emitters` | 是 | `readonly ParticleEmitterDefinition[]` |
| `program` | 是 | `ParticleEffectProgram` |

### ParticleEffectAssetV3

- **类型**: `interface`
- **签名**: `interface ParticleEffectAssetV3 { schemaVersion; program }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `3` |
| `program` | 是 | `ParticleEffectProgramV3` |

### ParticleEffectInput

- **类型**: `type`
- **签名**: `type ParticleEffectInput = Omit< ParticleEffectAsset, 'programFingerprint' | 'emitters' | 'program' > & { readonly program: Omit<ParticleEffectProgram, 'fingerprint'>; }`
- **说明**: Runtime author content.

### ParticleEffectProgram

- **类型**: `interface`
- **签名**: `interface ParticleEffectProgram { format; fingerprint; emitters }`
- **说明**: Serializable cooked GPU program carried by the ordinary particle asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'forgeax-vfx-program-5'` |
| `fingerprint` | 是 | `string` |
| `emitters` | 是 | `readonly ParticleEffectProgramEmitter[]` |

### ParticleEffectProgramEmitter

- **类型**: `interface`
- **签名**: `interface ParticleEffectProgramEmitter { id; module; capacity; backend; forceFields?; space; schedule; bounds, … (+6) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `module` | 是 | `string` |
| `capacity` | 是 | `number` |
| `backend` | 是 | `{ readonly required: 'gpu' }` |
| `forceFields` | 否 | `readonly VfxForceField[]` |
| `space` | 是 | `'local' \| 'world'` |
| `schedule` | 是 | `object` |
| `bounds` | 是 | `object` |
| `renderers` | 是 | `readonly { readonly kind: 'billboard' \| 'mesh' \| 'ribbon' \| 'trail' \| 'beam'; readonly material: st…` |
| `simulationWhenCulled` | 是 | `'continue' \| 'pause' \| 'restart-on-visible'` |
| `wgsl` | 是 | `string` |
| `reflection` | 是 | `object` |
| `channels` | 否 | `readonly object[]` |
| `events` | 否 | `readonly object[]` |

### ParticleEffectProgramV3

- **类型**: `interface`
- **签名**: `interface ParticleEffectProgramV3 { format }`
- **说明**: Narrow Program v3 payload used by the new code-first compiler boundary.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'forgeax-vfx-program-5'` |

### ParticleEmitterDefinition

- **类型**: `interface`
- **签名**: `interface ParticleEmitterDefinition { id; capacity }`
- **说明**: Runtime-ready definition for one cooked particle emitter.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `capacity` | 是 | `number` |

### PassKind

- **类型**: `type`
- **签名**: `type PassKind = string`
- **说明**: Render-pass kind -- open string, no longer a closed union.

### PassSelector

- **类型**: `type`
- **签名**: `type PassSelector = Record<string, readonly string[]>`
- **说明**: Pass selector — maps tag keys to allowed value lists (AC-05).

### PHYSICS_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<"wasm-load-failed" | "wasm-simd-unsupported" | "step-failed" | "invalid-body-config" | "body-not-found" | "collider-not-found" | "backend-not-registered" | "controller-requires-kinema…`
- **说明**: Per-code `.hint` string literals SSOT (plan-strategy D-5 lock-in).

### PhysicsBackendNotRegisteredDetail

- **类型**: `interface`
- **签名**: `interface PhysicsBackendNotRegisteredDetail { code; attemptedBackend }`
- **说明**: `backend-not-registered` payload: carries the attempted backend name.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'backend-not-registered'` |
| `attemptedBackend` | 是 | `string` |

### PhysicsBodyNotFoundDetail

- **类型**: `interface`
- **签名**: `interface PhysicsBodyNotFoundDetail { code; entity }`
- **说明**: `body-not-found` payload: carries the entity that was not found.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'body-not-found'` |
| `entity` | 是 | `number` |

### PhysicsColliderNotFoundDetail

- **类型**: `interface`
- **签名**: `interface PhysicsColliderNotFoundDetail { code; entity }`
- **说明**: `collider-not-found` payload: carries the entity that was not found.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'collider-not-found'` |
| `entity` | 是 | `number` |

### PhysicsControllerRequiresKinematicDetail

- **类型**: `interface`
- **签名**: `interface PhysicsControllerRequiresKinematicDetail { code; entity; bodyType }`
- **说明**: `controller-requires-kinematic` payload: carries the entity + actual body type.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'controller-requires-kinematic'` |
| `entity` | 是 | `number` |
| `bodyType` | 是 | `RigidBodyType` |

### PhysicsError

- **类型**: `class`
- **签名**: `class PhysicsError { fromDetail() }`
- **说明**: Structured physics error -- four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `@forgeax/engine-types` `AssetError` + `AudioError` + `GltfError` (charter P4 cons

### PhysicsErrorCode

- **类型**: `type`
- **签名**: `type PhysicsErrorCode = PhysicsErrorDetail['code']`
- **说明**: Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11).

### PhysicsErrorDetail

- **类型**: `type`
- **签名**: `type PhysicsErrorDetail = | PhysicsWasmLoadFailedDetail | PhysicsWasmSimdUnsupportedDetail | PhysicsStepFailedDetail | PhysicsInvalidBodyConfigDetail | PhysicsBodyNotFoundDetail | PhysicsColliderNotF…`
- **说明**: Discriminated detail union for `PhysicsError`, narrowed per `PhysicsError.code`.

### PhysicsInvalidBodyConfigDetail

- **类型**: `interface`
- **签名**: `interface PhysicsInvalidBodyConfigDetail { code; field; value }`
- **说明**: `invalid-body-config` payload: carries the violating field + value.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'invalid-body-config'` |
| `field` | 是 | `string` |
| `value` | 是 | `unknown` |

### PhysicsStepFailedDetail

- **类型**: `interface`
- **签名**: `interface PhysicsStepFailedDetail { code; reason }`
- **说明**: `step-failed` payload: carries the WASM trap reason.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'step-failed'` |
| `reason` | 是 | `string` |

### PhysicsWasmLoadFailedDetail

- **类型**: `interface`
- **签名**: `interface PhysicsWasmLoadFailedDetail { code; reason }`
- **说明**: `wasm-load-failed` payload: carries the original error reason.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'wasm-load-failed'` |
| `reason` | 是 | `string` |

### PhysicsWasmSimdUnsupportedDetail

- **类型**: `interface`
- **签名**: `interface PhysicsWasmSimdUnsupportedDetail { code; reason }`
- **说明**: `wasm-simd-unsupported` payload: carries the detection failure reason.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'wasm-simd-unsupported'` |
| `reason` | 是 | `string` |

### pipelineDescriptorJson

- **类型**: `function`
- **签名**: `(value: unknown) => string`
- **说明**: Shared producer/runtime spelling.

### PluginAsset

- **类型**: `interface`
- **签名**: `interface PluginAsset { kind; program; config? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'plugin'` |
| `program` | 是 | `string` |
| `config` | 否 | `PluginConfigValue` |

### PluginAssetDefinition

- **类型**: `interface`
- **签名**: `interface PluginAssetDefinition { guid; asset; evidence }`
- **说明**: Captured with the payload, never reconstructed from a later Catalog read.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `GuidString` |
| `asset` | 是 | `PluginAsset` |
| `evidence` | 是 | `\| { readonly kind: 'publication'; readonly publication: AssetPublicationTuple } \| { readonly kind: …` |

### PluginBuildTarget

- **类型**: `type`
- **签名**: `type PluginBuildTarget = 'host' | 'engine' | 'build' | 'frontend'`

### PluginConfigValue

- **类型**: `type`
- **签名**: `type PluginConfigValue = | null | boolean | number | string | readonly PluginConfigValue[] | { readonly [key: string]: PluginConfigValue }`

### PrimitiveTopology

- **类型**: `type`
- **签名**: `type PrimitiveTopology = GPUPrimitiveTopology`
- **说明**: WebGPU primitive topology vocabulary shared by asset and render contracts.

### ProducerContractDiagnostic

- **类型**: `interface`
- **签名**: `interface ProducerContractDiagnostic { code; subject; expected; actual?; hint; authority }`
- **说明**: Structured producer validation failure with its owning authority.

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `ProducerContractErrorCode` |
| `subject` | 是 | `AssetSubjectRef` |
| `expected` | 是 | `string` |
| `actual` | 否 | `string` |
| `hint` | 是 | `string` |
| `authority` | 是 | `'producer' \| 'pack'` |

### ProducerContractErrorCode

- **类型**: `type`
- **签名**: `type ProducerContractErrorCode = | SourceOverrideErrorCode | TopologyConflictReason | 'invalid-source-key' | 'invalid-source-index' | 'invalid-producer-fact'`
- **说明**: Closed set of contract failures returned by producer validation.

### ProducerContractResult

- **类型**: `type`
- **签名**: `type ProducerContractResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: ProducerContractDiagnostic }`
- **说明**: Result boundary for producer validation; success and failure are discriminated by `ok`.

### projectAssetEvidence

- **类型**: `function`
- **签名**: `(inputs: AssetEvidenceInputs) => Result<AssetEvidence, AssetEvidenceError>`
- **说明**: Join source, locator, receipt, package, artifact, and runtime facts into one view.

### projectCookProductEvidence

- **类型**: `function`
- **签名**: `(product: CookProduct, locator?: AssetEvidenceLocator) => Result<AssetEvidence, AssetEvidenceError>`
- **说明**: Project the one public producer product into the shared evidence view.

### projectMaterialParameterSchema

- **类型**: `function`
- **签名**: `(parameters: readonly MaterialParameter[], material: string, stage: "cook" | "runtime", staticSwitches?: MaterialStaticSwitches) => Result<readonly ParamSchemaEntry[], MaterialError>`
- **说明**: Lower authored MaterialParameter declarations to the generic ParamSchema ABI.

### ProviderProvenance

- **类型**: `interface`
- **签名**: `interface ProviderProvenance { provider; version; source? }`
- **说明**: Provider identity carried with producer-owned facts; not a catalog locator.

| 成员 | 必填 | 类型 |
|---|---|---|
| `provider` | 是 | `string` |
| `version` | 是 | `string` |
| `source` | 否 | `string` |

### R_MIN

- **类型**: `const`
- **签名**: `0.0001`
- **说明**: Minimum valid LightProbe radius in world units.

### readConservativeAnimatedBounds

- **类型**: `function`
- **签名**: `(importSettings: Readonly<Record<string, unknown>>, sourceIndex: number) => Float32Array | undefined`
- **说明**: Read the source-indexed bounds row from the shared importSettings schema.

### readLoadProgress

- **类型**: `function`
- **签名**: `() => LoadProgressSnapshot | undefined`
- **说明**: Current page snapshot of the active or last session, or `undefined` before any session.

### reconcileMeshMaterialSlotTopology

- **类型**: `function`
- **签名**: `(current: readonly MeshMaterialSlotTopologyEntry[], previous?: readonly MeshMaterialSlotTopologyEntry[]) => MeshMaterialSlotReconcileResult`
- **说明**: Preserve positional renderer overrides across source reimport.

### recordLoadTimeline

- **类型**: `function`
- **签名**: `(kind: LoadTimelineKind, name: string, start: number, end?: number, bytes?: number, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => void`
- **说明**: Append one completed record.

### RemoteError

- **类型**: `interface`
- **签名**: `interface RemoteError { code; expected; hint; detail? }`
- **说明**: Structural shape of a forgeax remote error (feat-20260629-inspector-two-layer-model D-5).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `RemoteErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `RemoteErrorDetail` |

### RemoteErrorCode

- **类型**: `type`
- **签名**: `type RemoteErrorCode = | 'script-syntax-error' | 'script-runtime-error' | 'server-startup-failed' | 'server-not-running' | 'eval-result-not-serializable'`
- **说明**: Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05).

### RemoteErrorDetail

- **类型**: `type`
- **签名**: `type RemoteErrorDetail = EvalResultNotSerializableDetail`
- **说明**: Discriminated detail union for {@link RemoteError} (feat-20260517 D-7).

### RemoteHandle

- **类型**: `interface`
- **签名**: `interface RemoteHandle { port; close }`
- **说明**: Handle for a running remote eval server (feat-20260629-inspector-two-layer-model M4).

| 成员 | 必填 | 类型 |
|---|---|---|
| `port` | 是 | `number` |
| `close` | 是 | `() => Promise<void>` |

### RenderPipelineAsset

- **类型**: `interface`
- **签名**: `interface RenderPipelineAsset { kind; pipelineId; renderPath?; config? }`
- **说明**: Asset-layer descriptor for an installable render pipeline.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'render-pipeline'` |
| `pipelineId` | 是 | `'forgeax::urp' \| 'forgeax::hdrp' \| (string & {})` |
| `renderPath` | 否 | `'forward' \| 'deferred'` |
| `config` | 否 | `{ readonly passCount?: number; readonly clusterGrid?: { readonly x: number; readonly y: number; rea…` |

### RenderQueue

- **类型**: `const`
- **签名**: `{ readonly Background: 1000; readonly Geometry: 2000; readonly AlphaTest: 2450; readonly Transparent: 3000; readonly Overlay: 4000; }`
- **说明**: Standard render queue constants (AC-04).

### RenderTextureSourceToken

- **类型**: `interface`
- **签名**: `interface RenderTextureSourceToken { kind; owner; id; source; name? }`
- **说明**: Copyable reference to one native texture producer; its owner retains native lifetime.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'render-texture-source'` |
| `owner` | 是 | `string` |
| `id` | 是 | `number` |
| `source` | 是 | `'target' \| 'canvas' \| 'external' \| 'feature'` |
| `name` | 否 | `string` |

### ResolvedMaterial

- **类型**: `interface`
- **签名**: `interface ResolvedMaterial { leaf; chain; asset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `leaf` | 是 | `string` |
| `chain` | 是 | `readonly string[]` |
| `asset` | 是 | `MaterialAsset` |

### ResolvedMaterialTextureCoordinates

- **类型**: `interface`
- **签名**: `interface ResolvedMaterialTextureCoordinates { set; transform }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `set` | 是 | `number` |
| `transform` | 是 | `{ readonly offset: readonly [number, number]; readonly scale: readonly [number, number]; readonly r…` |

### resolveLoadProgressLabels

- **类型**: `function`
- **签名**: `(input?: LoadProgressLabelInput) => LoadProgressLabels & { readonly host: HostPageLabels; }`
- **说明**: English defaults overlaid with App-supplied labels.

### resolveMaterialAsset

- **类型**: `function`
- **签名**: `(leaf: string, table: MaterialSource) => Result<ResolvedMaterial, MaterialError>`

### resolveMaterialTextureCoordinates

- **类型**: `function`
- **签名**: `(coordinates?: MaterialTextureCoordinates) => ResolvedMaterialTextureCoordinates`

### resolveMeshMaterialSlotDefaultGuid

- **类型**: `function`
- **签名**: `(slot: MeshMaterialSlotTopologyEntry, authoredDefaultMaterialGuid?: string | null) => string | undefined`
- **说明**: Resolve the persisted source/authoring layers to the one runtime Mesh default.

### ResourceRevision

- **类型**: `interface`
- **签名**: `interface ResourceRevision { digest; observedAt; rootId }`
- **说明**: Monotonic producer observation used to validate catalog continuity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `digest` | 是 | `string` |
| `observedAt` | 是 | `number` |
| `rootId` | 是 | `string` |

### Result

- **类型**: `type`
- **签名**: `type Result = ResultOk<T> | ResultErr<E>`
- **说明**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **类型**: `interface`
- **签名**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **说明**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `false` |
| `error` | 是 | `E` |
| `unwrap` | 是 | `() => never` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### ResultOk

- **类型**: `interface`
- **签名**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **说明**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| 成员 | 必填 | 类型 |
|---|---|---|
| `ok` | 是 | `true` |
| `value` | 是 | `T` |
| `unwrap` | 是 | `() => T` |
| `unwrapOr` | 是 | `(defaultValue: T) => T` |

### RigidBodyType

- **类型**: `type`
- **签名**: `type RigidBodyType = 'static' | 'dynamic' | 'kinematic'`
- **说明**: RigidBody motion type — 3-state discriminant mirroring Rapier's Dynamic / Fixed / KinematicPositionBased triplet.

### RUNTIME_ASSET_BINDING_SCHEMA

- **类型**: `const`
- **签名**: `"runtime-asset-binding-v1"`
- **说明**: Versioned wire shape shared by the asset producer and browser consumers.

### RUNTIME_CATALOG_SNAPSHOT_SCHEMA

- **类型**: `const`
- **签名**: `"runtime-catalog-snapshot-v1"`

### RuntimeAssetBinding

- **类型**: `interface`
- **签名**: `interface RuntimeAssetBinding { schemaVersion; gameId; scopeId; generation; status; catalogUrl; importUrlBase; packageUrlBase, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof RUNTIME_ASSET_BINDING_SCHEMA` |
| `gameId` | 是 | `string` |
| `scopeId` | 是 | `string` |
| `generation` | 是 | `number` |
| `status` | 是 | `RuntimeScopeStatus` |
| `catalogUrl` | 是 | `string` |
| `importUrlBase` | 是 | `string` |
| `packageUrlBase` | 是 | `string` |
| `catalogRoots` | 否 | `readonly RuntimeCatalogRoot[]` |
| `authority` | 否 | `'authoritative' \| 'degraded'` |
| `diagnostics` | 否 | `readonly CatalogDiagnostic[]` |

### RuntimeCatalogRoot

- **类型**: `interface`
- **签名**: `interface RuntimeCatalogRoot { root; catalogPrefix }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `string` |
| `catalogPrefix` | 是 | `string` |

### RuntimeCatalogSnapshot

- **类型**: `interface`
- **签名**: `interface RuntimeCatalogSnapshot { schemaVersion; scopeId; generation; authority; entries; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `typeof RUNTIME_CATALOG_SNAPSHOT_SCHEMA` |
| `scopeId` | 是 | `string` |
| `generation` | 是 | `number` |
| `authority` | 是 | `'authoritative' \| 'degraded'` |
| `entries` | 是 | `readonly CatalogEntry[]` |
| `diagnostics` | 是 | `readonly CatalogDiagnostic[]` |

### RuntimeEvidenceStatus

- **类型**: `type`
- **签名**: `type RuntimeEvidenceStatus = 'ready' | 'provisional' | 'unknown' | 'notChecked'`

### RuntimeParseError

- **类型**: `type`
- **签名**: `type RuntimeParseError = AssetStageErrorWithDetail< 'runtime-parse', 'runtime-parse-failed', Extract<AssetStageErrorDetail, { readonly packageUrl: string }> >`

### runtimeScopePath

- **类型**: `function`
- **签名**: `(binding: Pick<RuntimeAssetBinding, "scopeId" | "generation">, suffix?: string) => string`

### RuntimeScopeStatus

- **类型**: `type`
- **签名**: `type RuntimeScopeStatus = 'unbound' | 'transitioning' | 'ready' | 'degraded' | 'unavailable'`

### SampledTextureAsset

- **类型**: `type`
- **签名**: `type SampledTextureAsset = TextureAsset | GpuTextureAsset`
- **说明**: Texture assets accepted by GPU sampling consumers.

### SamplerAsset

- **类型**: `interface`
- **签名**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`
- **说明**: Sampler asset POD shape aligned with `@webgpu/types ^0.1.69` `GPUSamplerDescriptor` subset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'sampler'` |
| `magFilter` | 否 | `GPUFilterMode` |
| `minFilter` | 否 | `GPUFilterMode` |
| `mipmapFilter` | 否 | `GPUMipmapFilterMode` |
| `addressModeU` | 否 | `GPUAddressMode` |
| `addressModeV` | 否 | `GPUAddressMode` |
| `addressModeW` | 否 | `GPUAddressMode` |
| `lodMinClamp` | 否 | `number` |
| `lodMaxClamp` | 否 | `number` |
| `compare` | 否 | `GPUCompareFunction` |
| `maxAnisotropy` | 否 | `number` |

### SceneAsset

- **类型**: `interface`
- **签名**: `interface SceneAsset { kind; entities; skinGuids? }`
- **说明**: Scene asset POD shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'scene'` |
| `entities` | 是 | `Readonly<Record<SceneEntityKey, SceneEntity>>` |
| `skinGuids` | 否 | `readonly string[]` |

### SceneEntity

- **类型**: `interface`
- **签名**: `interface SceneEntity { components; instance? }`
- **说明**: Single keyed SceneEntity POD shape.

| 成员 | 必填 | 类型 |
|---|---|---|
| `components` | 是 | `Partial<ComponentValuesMap>` |
| `instance` | 否 | `SceneInstanceDeclaration` |

### SceneEntityAddress

- **类型**: `type`
- **签名**: `type SceneEntityAddress = string | readonly [string, ...string[]]`
- **说明**: An entity address in the scene that declares the reference.

### SceneEntityKey

- **类型**: `type`
- **签名**: `type SceneEntityKey = string`
- **说明**: A stable, non-empty scene-local author key.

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

### SceneEntityRef

- **类型**: `interface`
- **签名**: `interface SceneEntityRef { sceneSourceKey; address }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sceneSourceKey` | 是 | `string` |
| `address` | 是 | `SceneEntityAddress` |

### SceneInstanceDeclaration

- **类型**: `interface`
- **签名**: `interface SceneInstanceDeclaration { source; overrides? }`
- **说明**: Nested scene declaration attached to a named entity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `string \| AssetHandle<'scene'>` |
| `overrides` | 否 | `readonly SceneInstanceOverride[]` |

### SceneInstanceOverride

- **类型**: `interface`
- **签名**: `interface SceneInstanceOverride { target; components }`
- **说明**: Ordered explicit component updates applied to a nested scene instance.

| 成员 | 必填 | 类型 |
|---|---|---|
| `target` | 是 | `readonly [string, ...string[]]` |
| `components` | 是 | `Partial<ComponentValuesMap>` |

### ScenePod

- **类型**: `interface`
- **签名**: `interface ScenePod { name?; entities; rootEntityIndex }`
- **说明**: ScenePod: entity hierarchy IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 否 | `string` |
| `entities` | 是 | `readonly SceneEntityPod[]` |
| `rootEntityIndex` | 是 | `number` |

### ScenePublicationFence

- **类型**: `interface`
- **签名**: `interface ScenePublicationFence { schemaVersion; sourcePath; sourceRevision; publicationGeneration; outputDigest; outputSetDigest; receiptIdentity }`
- **说明**: Immutable source-level identity carried by an authored generated Scene mount.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'scene-publication-fence/1'` |
| `sourcePath` | 是 | `string` |
| `sourceRevision` | 是 | `string` |
| `publicationGeneration` | 是 | `number` |
| `outputDigest` | 是 | `string` |
| `outputSetDigest` | 是 | `string` |
| `receiptIdentity` | 是 | `string` |

### selectMaterialStaticContract

- **类型**: `function`
- **签名**: `(asset: MaterialAsset, standardSource?: boolean) => MaterialAsset`
- **说明**: Cook the active contract without mutating author assets or inherited values.

### sha256

- **类型**: `function`
- **签名**: `(input: string | Uint8Array | Iterable<string | Uint8Array>) => string`
- **说明**: Deterministic synchronous SHA-256 hex for runtime contract identities.

### sha256Async

- **类型**: `function`
- **签名**: `(input: Uint8Array) => Promise<string>`
- **说明**: Compute a hex digest with Web Crypto.

### sha256Bytes

- **类型**: `function`
- **签名**: `(input: Uint8Array) => string`
- **说明**: Deterministic synchronous SHA-256 for raw runtime readback bytes.

### SHADER_BUILTIN_ROLES

- **类型**: `const`
- **签名**: `readonly ["pbr", "pbrSkin", "unlit", "shadowCaster", "tonemap", "motionBlur", "taaResolve", "spriteLit", "sprite", "iblEquirect", "iblIrradiance", "iblPrefilter", "iblBrdfLut", "probeBackground", "fx…`
- **说明**: Semantic roles of Engine programs; source delivery never infers them by compiling WGSL.

### ShaderBindingReads

- **类型**: `interface`
- **签名**: `interface ShaderBindingReads { group; binding; fields? }`
- **说明**: Compile-time reads from one selected shader entry and its reachable helpers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `number` |
| `binding` | 是 | `number` |
| `fields` | 否 | `readonly string[]` |

### ShaderBuiltinRole

- **类型**: `type`
- **签名**: `type ShaderBuiltinRole = (typeof SHADER_BUILTIN_ROLES)[number]`

### ShaderCircularImportDetail

- **类型**: `interface`
- **签名**: `interface ShaderCircularImportDetail { code; cycle }`
- **说明**: Detail for the `shader-circular-import` path (D-08 + D-04).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'shader-circular-import'` |
| `cycle` | 是 | `readonly string[]` |

### ShaderColorTargetContract

- **类型**: `interface`
- **签名**: `interface ShaderColorTargetContract { location; format; numericType }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `location` | 是 | `number` |
| `format` | 是 | `string` |
| `numericType` | 是 | `'float' \| 'sint' \| 'uint'` |

### ShaderCompileFailedDetail

- **类型**: `interface`
- **签名**: `interface ShaderCompileFailedDetail { code; compilerMessages; reason? }`
- **说明**: Detail for the `shader-compile-failed` path (feat-small-20260513-dx-docs-types-cleanup D-9 / requirements §3.1.7 (A)).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'shader-compile-failed'` |
| `compilerMessages` | 是 | `readonly GPUCompilationMessage[]` |
| `reason` | 否 | `string` |

### ShaderCompilerProfile

- **类型**: `interface`
- **签名**: `interface ShaderCompilerProfile { id; language; profileVersion; adapterVersion; compilerVersion; nagaVersion }`
- **说明**: Compiler identity that qualifies a published shader artifact and its reflection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `language` | 是 | `'wgsl'` |
| `profileVersion` | 是 | `string` |
| `adapterVersion` | 是 | `string` |
| `compilerVersion` | 是 | `string` |
| `nagaVersion` | 是 | `string` |

### ShaderConsumerGlobal

- **类型**: `type`
- **签名**: `type ShaderConsumerGlobal = | { readonly kind: 'bound'; readonly group: number; readonly binding: number } | { readonly kind: 'unbound'; readonly name: string; readonly addressSpace: string }`

### ShaderDefineConflictDetail

- **类型**: `interface`
- **签名**: `interface ShaderDefineConflictDetail { code; defineName; sites }`
- **说明**: Detail for the `shader-define-conflict` path (D-08 + D-07).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'shader-define-conflict'` |
| `defineName` | 是 | `string` |
| `sites` | 是 | `readonly { readonly moduleId: string }[]` |

### ShaderEntryPointEffects

- **类型**: `interface`
- **签名**: `interface ShaderEntryPointEffects { mayDiscard; writesDepth; writesSampleMask; writesStorage }`
- **说明**: Native validated entry effects, including reachable helper calls.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mayDiscard` | 是 | `boolean` |
| `writesDepth` | 是 | `boolean` |
| `writesSampleMask` | 是 | `boolean` |
| `writesStorage` | 是 | `boolean` |

### ShaderEntryPointReads

- **类型**: `interface`
- **签名**: `interface ShaderEntryPointReads { name; stage; bindings; effects?; valueReads? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `stage` | 是 | `'vertex' \| 'fragment' \| 'compute'` |
| `bindings` | 是 | `readonly ShaderBindingReads[]` |
| `effects` | 否 | `ShaderEntryPointEffects` |
| `valueReads` | 否 | `ShaderValueMemberReads` |

### ShaderErrorCode

- **类型**: `type`
- **签名**: `type ShaderErrorCode = | 'shader-compile-failed' | 'compiler-init-failed' | 'manifest-malformed' | 'shader-not-found' | 'shader-import-not-found' | 'shader-circular-import' | 'shader-define-conflict'…`
- **说明**: Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition).

### ShaderErrorDetail

- **类型**: `type`
- **签名**: `type ShaderErrorDetail = | ShaderImportNotFoundDetail | ShaderCircularImportDetail | ShaderDefineConflictDetail | ShaderCompileFailedDetail | ShaderInitFailedDetail | ShaderManifestMalformedDetail | …`
- **说明**: Discriminated union of the 6 typed `.detail` variants keyed on `code` (D-08 legacy 3 variants + feat-small-20260513-dx-docs-types-cleanup D-9 minor-add 3 variants; parallel to `RhiErrorDetail` lines 1

### ShaderImportNotFoundDetail

- **类型**: `interface`
- **签名**: `interface ShaderImportNotFoundDetail { code; importPath; fromModuleId; offset? }`
- **说明**: Detail for the `shader-import-not-found` path (D-08 + D-12).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'shader-import-not-found'` |
| `importPath` | 是 | `string` |
| `fromModuleId` | 是 | `string` |
| `offset` | 否 | `number` |

### ShaderInitFailedDetail

- **类型**: `interface`
- **签名**: `interface ShaderInitFailedDetail { code; reason? }`
- **说明**: Detail for the `compiler-init-failed` path (feat-small-20260513-dx-docs-types-cleanup D-9 / requirements §3.1.7 (A)).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'compiler-init-failed'` |
| `reason` | 否 | `string` |

### ShaderManifestMalformedDetail

- **类型**: `interface`
- **签名**: `interface ShaderManifestMalformedDetail { code; reason? }`
- **说明**: Detail for the `manifest-malformed` path (feat-small-20260513-dx-docs-types-cleanup D-9 / requirements §3.1.7 (A)).

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'manifest-malformed'` |
| `reason` | 否 | `string` |

### ShaderProgramContract

- **类型**: `interface`
- **签名**: `interface ShaderProgramContract { schemaVersion; gbuffer?; compactGbuffer?; colorTargets?; publicationFormat?; numerical? }`
- **说明**: Source-published facts WGSL reflection cannot express, such as target formats and numeric budgets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'shader-program-contract/1'` |
| `gbuffer` | 否 | `MaterialGBufferLayout` |
| `compactGbuffer` | 否 | `CompactGBufferLayout` |
| `colorTargets` | 否 | `readonly ShaderColorTargetContract[]` |
| `publicationFormat` | 否 | `string` |
| `numerical` | 否 | `{ readonly intermediatePrecision?: 'f16' \| 'f32'; readonly outputRange?: readonly [number, number];…` |

### ShaderReflection

- **类型**: `interface`
- **签名**: `interface ShaderReflection { schemaVersion; boundGlobals; uvSetCount; entryPoints? }`
- **说明**: Immutable compiler reflection published with the exact selected WGSL.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'shader-reflection/3'` |
| `boundGlobals` | 是 | `readonly ShaderReflectionBoundGlobal[]` |
| `uvSetCount` | 是 | `number` |
| `entryPoints` | 否 | `readonly ShaderEntryPointReads[]` |

### ShaderReflectionArraySize

- **类型**: `type`
- **签名**: `type ShaderReflectionArraySize = | { readonly kind: 'constant'; readonly count: number } | { readonly kind: 'pending'; readonly overrideId: number } | { readonly kind: 'dynamic' }`

### ShaderReflectionBoundGlobal

- **类型**: `interface`
- **签名**: `interface ShaderReflectionBoundGlobal { group; binding; addressSpace; resourceKind; resourceAccess?; textureClass?; sampleType?; viewDimension?, … (+11) }`
- **说明**: Naga-derived layout facts for one bound global in a compiled shader.

| 成员 | 必填 | 类型 |
|---|---|---|
| `group` | 是 | `number` |
| `binding` | 是 | `number` |
| `addressSpace` | 是 | `string` |
| `resourceKind` | 是 | `string` |
| `resourceAccess` | 否 | `ShaderResourceAccess` |
| `textureClass` | 否 | `ShaderTextureClass` |
| `sampleType` | 否 | `ShaderTextureSampleType` |
| `viewDimension` | 否 | `ShaderTextureViewDimension` |
| `multisampled` | 否 | `boolean` |
| `storageFormat` | 否 | `string` |
| `samplerType` | 否 | `'filtering' \| 'non-filtering' \| 'comparison'` |
| `visibility` | 是 | `number` |
| `name` | 否 | `string` |
| `members` | 否 | `readonly ShaderReflectionMember[]` |
| `span` | 否 | `number` |
| `elementStride` | 否 | `number` |
| `elementType` | 否 | `string` |
| `arrayLength` | 否 | `number` |
| `typeDescriptor` | 否 | `ShaderReflectionTypeDescriptor` |

### ShaderReflectionMember

- **类型**: `interface`
- **签名**: `interface ShaderReflectionMember { name; type; offset; size; alignment; typeDescriptor }`
- **说明**: Naga-derived byte layout for one member of a bound shader resource.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `string` |
| `offset` | 是 | `number` |
| `size` | 是 | `number` |
| `alignment` | 是 | `number` |
| `typeDescriptor` | 是 | `ShaderReflectionTypeDescriptor` |

### ShaderReflectionTypeDescriptor

- **类型**: `type`
- **签名**: `type ShaderReflectionTypeDescriptor = { readonly byteSize: number; readonly alignment: number; } & ( | { readonly kind: 'scalar' | 'atomic'; readonly scalarKind: string; readonly width: number; } | {…`

### ShaderResourceAccess

- **类型**: `type`
- **签名**: `type ShaderResourceAccess = 'read-only' | 'write-only' | 'read-write'`

### ShaderSource

- **类型**: `class`
- **签名**: `class ShaderSource { fromVerifiedUtf8(), sameText(), is(), read(), matches(), descriptor() }`
- **说明**: Immutable CPU source owner.

### shaderSourceDescriptor

- **类型**: `function`
- **签名**: `(source: string | ShaderSource, label?: string) => { readonly code: string; readonly label?: string; }`
- **说明**: Preserve an admitted owner through the existing factory code/label seam.

### shaderSourceForDescriptor

- **类型**: `function`
- **签名**: `(descriptor: object) => ShaderSource | undefined`

### ShaderTextureClass

- **类型**: `type`
- **签名**: `type ShaderTextureClass = 'sampled' | 'storage' | 'external'`

### ShaderTextureSampleType

- **类型**: `type`
- **签名**: `type ShaderTextureSampleType = 'float' | 'unfilterable-float' | 'depth' | 'sint' | 'uint'`

### ShaderTextureViewDimension

- **类型**: `type`
- **签名**: `type ShaderTextureViewDimension = '1d' | '2d' | '2d-array' | '3d' | 'cube' | 'cube-array'`

### ShaderValueMemberReads

- **类型**: `interface`
- **签名**: `interface ShaderValueMemberReads { schemaVersion; structs }`
- **说明**: Typed value reads in one entry's actual helper call closure, independent of buffer origins.

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'shader-value-member-reads/1'` |
| `structs` | 是 | `readonly { readonly typeDescriptor: Extract<ShaderReflectionTypeDescriptor, { kind: 'struct' }>; re…` |

### SHADOW_CAPSULE_STRIDE

- **类型**: `const`
- **签名**: `7`
- **说明**: Floats per capsule in `ShadowCapsuleSet.shapes`: start xyz, end xyz, radius.

### ShadowCapsuleSet

- **类型**: `interface`
- **签名**: `interface ShadowCapsuleSet { joints; shapes }`
- **说明**: Capsules approximating a skinned mesh volume for shadow casting.

| 成员 | 必填 | 类型 |
|---|---|---|
| `joints` | 是 | `Uint16Array` |
| `shapes` | 是 | `Float32Array` |

### SharedHandle

- **类型**: `type`
- **签名**: `type SharedHandle = Handle<T, 'shared'>`
- **说明**: Convenience alias - shared-mode handle for asset target `T`.

### SINGLE_LAYER_WATER_PASS_OUTPUTS

- **类型**: `const`
- **签名**: `Readonly<Record<"color" | "shadow" | "coverage" | "depth" | "visibility" | "depth-velocity" | "forward-color" | "forward-color-temporal" | "forward-color-velocity" | "deferred-compact" | "deferred-co…`
- **说明**: The versioned Water template owns these outputs in WGSL location order.

### SkeletonAsset

- **类型**: `interface`
- **签名**: `interface SkeletonAsset { kind; inverseBindMatrices; jointCount; bounds?; shadowCapsules? }`
- **说明**: Skeleton asset POD shape — pure rig data, no mesh attachment.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'skeleton'` |
| `inverseBindMatrices` | 是 | `Float32Array` |
| `jointCount` | 是 | `number` |
| `bounds` | 否 | `Float32Array` |
| `shadowCapsules` | 否 | `ShadowCapsuleSet` |

### SkeletonPod

- **类型**: `interface`
- **签名**: `interface SkeletonPod { jointPaths }`
- **说明**: SkeletonPod: skeleton joint data IR shared across importers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `jointPaths` | 是 | `readonly string[]` |

### SkinAsset

- **类型**: `interface`
- **签名**: `interface SkinAsset { kind; skeletonGuid; jointPaths }`
- **说明**: Skin sub-asset — the binding between a skeleton and a scene node hierarchy.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'skin'` |
| `skeletonGuid` | 是 | `string` |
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

### snapshotLoadTimeline

- **类型**: `function`
- **签名**: `() => LoadTimelineRealmSnapshot`
- **说明**: This realm's records only; synchronous.

### snapshotPipelineDescriptor

- **类型**: `function`
- **签名**: `(value: unknown, depth?: number) => unknown`
- **说明**: Snapshot finite native descriptor dictionaries while preserving ordered slots.

### SoftBodyAsset

- **类型**: `interface`
- **签名**: `interface SoftBodyAsset { kind; version; meshGuid; meshSignature; rest; tetrahedra; bindings }`
- **说明**: Embedded LOD0 display surface in a positively oriented tetrahedral control volume.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'soft-body'` |
| `version` | 是 | `1` |
| `meshGuid` | 是 | `string` |
| `meshSignature` | 是 | `string` |
| `rest` | 是 | `readonly number[]` |
| `tetrahedra` | 是 | `readonly number[]` |
| `bindings` | 是 | `readonly number[]` |

### SourceDeclarationEvidence

- **类型**: `interface`
- **签名**: `interface SourceDeclarationEvidence { origin; sourcePath?; inputFingerprint? }`
- **说明**: Source-side declaration used to compare current input with a producer receipt.

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `CookOrigin` |
| `sourcePath` | 否 | `string` |
| `inputFingerprint` | 否 | `string` |

### SourceDependency

- **类型**: `type`
- **签名**: `type SourceDependency = string`
- **说明**: A normalized filesystem path observed by an importer read attempt.

### SourceOverrideDescriptor

- **类型**: `interface`
- **签名**: `interface SourceOverrideDescriptor { sourceKey; semantic?; payloadSchema? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourceKey` | 是 | `string` |
| `semantic` | 否 | `'mesh-material-slot-defaults'` |
| `payloadSchema` | 否 | `unknown` |

### SourceOverrideDiagnostic

- **类型**: `interface`
- **签名**: `interface SourceOverrideDiagnostic { code; expected; actual?; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `SourceOverrideErrorCode` |
| `expected` | 是 | `string` |
| `actual` | 否 | `string` |
| `hint` | 是 | `string` |

### SourceOverrideErrorCode

- **类型**: `type`
- **签名**: `type SourceOverrideErrorCode = | 'unknown-source-key' | 'duplicate-source-key' | 'invalid-source-overrides' | 'invalid-source-override-payload'`

### SourceOverrideMap

- **类型**: `type`
- **签名**: `type SourceOverrideMap = Readonly<Record<string, SourceOverridePayload>>`
- **说明**: Optional Meta author facts keyed by the producer's stable sourceKey.

### SourceOverridePayload

- **类型**: `type`
- **签名**: `type SourceOverridePayload = Readonly<Record<string, unknown>>`
- **说明**: Producer-owned JSON payload for one stable imported-output source key.

### SourceOverrideValidationResult

- **类型**: `type`
- **签名**: `type SourceOverrideValidationResult = | { readonly ok: true; readonly value: SourceOverrideMap | undefined } | { readonly ok: false; readonly error: SourceOverrideDiagnostic }`

### srgbChannelToLinear

- **类型**: `function`
- **签名**: `(value: number) => number`
- **说明**: IEC 61966-2-1 sRGB electro-optical transfer function.

### STANDARD_DISPLACEMENT_MODES

- **类型**: `const`
- **签名**: `{ readonly vertex: 0; readonly parallax: 1; }`
- **说明**: Closed `displacementMode` domain: authors name the technique, the ABI carries its u32.

### STANDARD_GBUFFER_COMPACT_LAYOUT

- **类型**: `const`
- **签名**: `"standard-gbuffer/4"`

### STANDARD_GBUFFER_V2_LAYOUT

- **类型**: `const`
- **签名**: `"standard-gbuffer/2"`
- **说明**: Complete immutable ABI projection for one material program family.

### STANDARD_LAYER_PARAMETER_GROUPS

- **类型**: `const`
- **签名**: `Readonly<{ anisotropy: readonly ["anisotropyStrength", "anisotropyRotation"]; iridescence: readonly ["iridescence", "iridescenceIor", "iridescenceThicknessMinimum", "iridescenceThicknessMaximum"]; sh…`
- **说明**: Root-parameter groups used by the Standard physical projection.

### STANDARD_MATERIAL_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`
- **说明**: The single Standard material parameter vocabulary shared by shader, cookers, and importers.

### STANDARD_OPTIONAL_LAYER_SWITCHES

- **类型**: `const`
- **签名**: `{ readonly clearcoat: false; readonly sheen: false; readonly anisotropy: false; readonly iridescence: false; }`
- **说明**: Optional physical layers are compiled only after an explicit author opt-in.

### STANDARD_PHYSICAL_PARAMETER_NAMES

- **类型**: `const`
- **签名**: `Set<string>`
- **说明**: Scalar + texture names whose declaration selects a physical Standard layer.

### STANDARD_PHYSICAL_TEXTURE_FIELDS

- **类型**: `const`
- **签名**: `readonly ["clearcoatTexture", "clearcoatRoughnessTexture", "clearcoatNormalTexture", "anisotropyTexture", "sheenColorTexture", "sheenRoughnessTexture", "iridescenceTexture", "iridescenceThicknessText…`
- **说明**: Physical texture slots are part of the Standard root vocabulary, not a renderer or compiler inventory.

### STANDARD_SURFACE_PARAM_SCHEMA

- **类型**: `const`
- **签名**: `readonly ParamSchemaEntry[]`
- **说明**: Engine-owned Standard fields required by the shared template even when an import-first Surface does not author those values.

### STANDARD_TRANSMISSION_PARAMETER_NAMES

- **类型**: `const`
- **签名**: `Set<string>`
- **说明**: Existing transmission owner fields; they are not a physical layer.

### StandardDisplacementMode

- **类型**: `type`
- **签名**: `type StandardDisplacementMode = keyof typeof STANDARD_DISPLACEMENT_MODES`

### StandardLayerMode

- **类型**: `type`
- **签名**: `type StandardLayerMode = 'base-only' | 'physical'`

### StandardLayerPlan

- **类型**: `interface`
- **签名**: `interface StandardLayerPlan { mode; layers; passFamily; identity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 是 | `StandardLayerMode` |
| `layers` | 是 | `readonly StandardLayerPlanEntry[]` |
| `passFamily` | 是 | `readonly StandardPassFamily[]` |
| `identity` | 是 | `string` |

### StandardLayerPlanEntry

- **类型**: `interface`
- **签名**: `interface StandardLayerPlanEntry { name; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `MaterialPhysicalLayer` |
| `parameters` | 是 | `readonly string[]` |

### standardMaterialParameterEnabled

- **类型**: `function`
- **签名**: `(parameter: { readonly name: string; readonly type: string; }, switches: MaterialStaticSwitches | undefined) => boolean`
- **说明**: Authored declarations survive; the selected graph derives the compiled ABI.

### standardMaterialParameters

- **类型**: `function`
- **签名**: `(names: ReadonlySet<string>) => readonly MaterialParameter[]`
- **说明**: Project a selected Standard root contract into the authoring vocabulary.

### standardMaterialStaticSwitches

- **类型**: `function`
- **签名**: `(authored?: MaterialStaticSwitches) => MaterialStaticSwitches`
- **说明**: Resolve choices after inheritance; runtime weights never select a layer.

### StandardPassFamily

- **类型**: `type`
- **签名**: `type StandardPassFamily = 'forward' | 'deferred' | 'shadow'`

### StandardPhysicalTextureField

- **类型**: `type`
- **签名**: `type StandardPhysicalTextureField = (typeof STANDARD_PHYSICAL_TEXTURE_FIELDS)[number]`

### standardPhysicalTextureFields

- **类型**: `function`
- **签名**: `(schema: readonly { readonly name: string; }[]) => readonly StandardPhysicalTextureField[]`

### standardSurfaceParameters

- **类型**: `function`
- **签名**: `(parameters: readonly MaterialParameter[]) => readonly MaterialParameter[]`
- **说明**: Complete the Standard template contract at the authoring boundary.

### StencilFaceState

- **类型**: `interface`
- **签名**: `interface StencilFaceState { compare?; failOp?; depthFailOp?; passOp? }`
- **说明**: Stencil face state sub-interface — mirrors `@webgpu/types.GPUStencilFaceState` field-by-field (spec-aligned per RHI form rules).

| 成员 | 必填 | 类型 |
|---|---|---|
| `compare` | 否 | `GPUCompareFunction` |
| `failOp` | 否 | `GPUStencilOperation` |
| `depthFailOp` | 否 | `GPUStencilOperation` |
| `passOp` | 否 | `GPUStencilOperation` |

### StorageBindingParamSchemaEntry

- **类型**: `interface`
- **签名**: `interface StorageBindingParamSchemaEntry { name; type }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `StorageBindingParamType` |

### StorageBindingParamType

- **类型**: `type`
- **签名**: `type StorageBindingParamType = 'storage_buffer'`
- **说明**: 1 storage-binding type (e.g.

### stripWgslComments

- **类型**: `function`
- **签名**: `(source: string) => string`
- **说明**: Blank WGSL comments while retaining quoted imports and UTF-16 source/line offsets.

### Submesh

- **类型**: `interface`
- **签名**: `interface Submesh { indexOffset; indexCount; vertexCount; topology; materialSlot }`
- **说明**: Submesh partitions a mesh's index/vertex range into an independent draw call with its own primitive topology.

| 成员 | 必填 | 类型 |
|---|---|---|
| `indexOffset` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `vertexCount` | 是 | `number` |
| `topology` | 是 | `PrimitiveTopology` |
| `materialSlot` | 是 | `number` |

### subscribeLoadProgress

- **类型**: `function`
- **签名**: `(listener: (snapshot: LoadProgressSnapshot) => void) => () => void`
- **说明**: Observe the active session; called at most every 100 ms and once at its end.

### SubsurfaceProfileAsset

- **类型**: `interface`
- **签名**: `interface SubsurfaceProfileAsset { kind; surfaceAlbedo; meanFreePathMm }`
- **说明**: Shared tissue properties in linear RGB and physical millimetres.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'subsurface-profile'` |
| `surfaceAlbedo` | 是 | `readonly [number, number, number]` |
| `meanFreePathMm` | 是 | `readonly [number, number, number]` |

### subsurfaceProfileShape

- **类型**: `function`
- **签名**: `(profile: SubsurfaceProfileAsset) => [number, number, number] | undefined`
- **说明**: UE converts MFP to diffuse MFP using the searchlight/perpendicular ratio.

### TagOf

- **类型**: `type`
- **签名**: `type TagOf = T extends { kind: infer K } ? K extends keyof AssetTagMap ? AssetTagMap[K] : never : never`
- **说明**: Distributive conditional - maps an Asset variant TS type to its brand `target` tag string literal (D-1 path (a)).

### taskAbortError

- **类型**: `function`
- **签名**: `(message?: string) => Error`
- **说明**: The rejection reason of a cancelled task.

### TaskContext

- **类型**: `interface`
- **签名**: `interface TaskContext { aborted; yield }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `aborted` | 是 | `boolean` |
| `yield` | 是 | `() => Promise<void>` |

### TaskExecutor

- **类型**: `interface`
- **签名**: `interface TaskExecutor { submit }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `submit` | 是 | `(kind: string, input: I, options?: TaskSubmitOptions) => TaskHandle<O>` |

### TaskHandle

- **类型**: `interface`
- **签名**: `interface TaskHandle { result; cancel }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `result` | 是 | `Promise<O>` |
| `cancel` | 是 | `() => boolean` |

### TaskInitContext

- **类型**: `interface`
- **签名**: `interface TaskInitContext { shared }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shared` | 是 | `S \| undefined` |

### TaskKindRegistration

- **类型**: `interface`
- **签名**: `interface TaskKindRegistration { load; maxInFlight?; workerOnly? }`
- **说明**: Built-in kinds are registered statically so every realm resolves them alike.

| 成员 | 必填 | 类型 |
|---|---|---|
| `load` | 是 | `() => TaskModule<any, any, any> \| Promise<TaskModule<any, any, any>>` |
| `maxInFlight` | 否 | `number` |
| `workerOnly` | 否 | `boolean` |

### TaskModule

- **类型**: `interface`
- **签名**: `interface TaskModule { shared?; init?; run }`
- **说明**: One task kind.

| 成员 | 必填 | 类型 |
|---|---|---|
| `shared` | 否 | `() => S \| undefined \| Promise<S \| undefined>` |
| `init` | 否 | `(context: TaskInitContext<S>) => void \| Promise<void>` |
| `run` | 是 | `(input: I, context: TaskContext) => TaskResult<O> \| Promise<TaskResult<O>>` |

### TaskPriority

- **类型**: `type`
- **签名**: `type TaskPriority = 'critical' | 'normal' | 'background'`
- **说明**: Dispatch order: critical before normal before background, FIFO within one.

### TaskRegistry

- **类型**: `type`
- **签名**: `type TaskRegistry = Readonly<Record<string, TaskKindRegistration>>`

### TaskResult

- **类型**: `interface`
- **签名**: `interface TaskResult { value; transfer? }`
- **说明**: A task's value plus the objects whose ownership moves back with it.

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `O` |
| `transfer` | 否 | `readonly TaskTransferable[]` |

### TaskSubmitOptions

- **类型**: `interface`
- **签名**: `interface TaskSubmitOptions { priority?; transfer?; signal?; replyTo?; debugName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `priority` | 否 | `TaskPriority` |
| `transfer` | 否 | `readonly TaskTransferable[]` |
| `signal` | 否 | `AbortSignal` |
| `replyTo` | 否 | `TaskReplyPort` |
| `debugName` | 否 | `string` |

### TERRAIN_MATERIAL_PARAMETERS

- **类型**: `const`
- **签名**: `readonly MaterialParameter[]`
- **说明**: Fixed Terrain material ABI.

### TERRAIN_WEIGHT_DETAIL_PARAMETERS

- **类型**: `const`
- **签名**: `readonly MaterialParameter[]`

### TerrainAsset

- **类型**: `interface`
- **签名**: `interface TerrainAsset { kind; materialEncoding; heightRange; sections; grids }`
- **说明**: Controlled-size Landscape closure; per-view state never enters this asset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'terrain'` |
| `materialEncoding` | 是 | `TerrainMaterialEncoding` |
| `heightRange` | 是 | `readonly [number, number]` |
| `sections` | 是 | `readonly TerrainSection[]` |
| `grids` | 是 | `readonly TerrainReference<'mesh'>[]` |

### TerrainError

- **类型**: `interface`
- **签名**: `interface TerrainError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `TerrainErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly field: string; readonly actual?: unknown }` |

### TerrainErrorCode

- **类型**: `type`
- **签名**: `type TerrainErrorCode = | 'terrain-input-invalid' | 'terrain-layer-invalid' | 'terrain-layer-budget-exceeded' | 'terrain-pose-unsupported' | 'terrain-query-unavailable'`

### TerrainLayer

- **类型**: `type`
- **签名**: `type TerrainLayer = | (TerrainLayerSurface & { readonly blend: 'weight' | 'alpha' }) | (TerrainLayerSurface & { readonly blend: 'height'; readonly height: TerrainReference<'texture'>; readonly height…`
- **说明**: Ordered Landscape layer semantics; alpha layers composite after the weight group.

### TerrainMaterialEncoding

- **类型**: `type`
- **签名**: `type TerrainMaterialEncoding = | { readonly kind: 'weights' } | { readonly kind: 'ids'; readonly maxWeightError: number }`
- **说明**: Cook policy; compact controls are derived data, never the author painting format.

### TerrainSection

- **类型**: `interface`
- **签名**: `interface TerrainSection { x; z; minHeight; maxHeight; activeLayers; heightTexture; weightTexture; material }`
- **说明**: Cooked subsection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `z` | 是 | `number` |
| `minHeight` | 是 | `number` |
| `maxHeight` | 是 | `number` |
| `activeLayers` | 是 | `readonly number[]` |
| `heightTexture` | 是 | `TerrainReference<'texture'>` |
| `weightTexture` | 是 | `TerrainReference<'texture'>` |
| `material` | 是 | `TerrainReference<'material'>` |

### TerrainSource

- **类型**: `interface`
- **签名**: `interface TerrainSource { columns; rows; spacing; subsectionVertices; heights; weights; layers; weightDetail? }`
- **说明**: Author input.

| 成员 | 必填 | 类型 |
|---|---|---|
| `columns` | 是 | `number` |
| `rows` | 是 | `number` |
| `spacing` | 是 | `number` |
| `subsectionVertices` | 是 | `number` |
| `heights` | 是 | `Float32Array` |
| `weights` | 是 | `Float32Array` |
| `layers` | 是 | `readonly TerrainLayer[]` |
| `weightDetail` | 否 | `{ readonly texture: TerrainReference<'texture' \| 'gpu-texture'>; readonly period: number; readonly …` |

### TextError

- **类型**: `class`
- **签名**: `class TextError`
- **说明**: Structured text error — four-field surface (`.code` / `.expected` / `.hint` / `.message`) in the style of {@link AssetError}.

### TextErrorCode

- **类型**: `type`
- **签名**: `type TextErrorCode = | 'font-concurrency-exceeded' | 'font-atlas-missing' | 'glyph-layout-failed'`
- **说明**: Closed `TextErrorCode` union — runtime glyph layout and text rendering errors (plan-strategy D-11).

### TEXTURE_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<keyof TextureErrorDetailMap, string>>`

### TEXTURE_GENERATOR_VOLUME_ENTRY

- **类型**: `const`
- **签名**: `"cs_generator_volume"`

### TextureAsset

- **类型**: `interface`
- **签名**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **说明**: One logical texture identity; shape and mips are the only dimension facts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture'` |
| `shape` | 是 | `TextureShape` |
| `format` | 是 | `GPUTextureFormat` |
| `data` | 是 | `Uint8Array` |
| `encoding` | 否 | `'basis' \| 'ktx2'` |
| `colorSpace` | 是 | `'srgb' \| 'linear'` |
| `mips` | 是 | `TextureMipPolicy` |
| `skippableMips` | 否 | `boolean` |

### TextureBindingParamSchemaEntry

- **类型**: `interface`
- **签名**: `interface TextureBindingParamSchemaEntry { name; type; sampleType? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `TextureBindingParamType` |
| `sampleType` | 否 | `'float' \| 'unfilterable-float'` |

### TextureBindingParamType

- **类型**: `type`
- **签名**: `type TextureBindingParamType = | 'texture2d' | 'texture2d_array' | 'texture3d' | 'texture_cube' | 'texture_depth_2d' | 'texture_cube_array' | 'texture_external' | 'sampler' | 'sampler_comparison'`
- **说明**: 9 texture-binding-family WGSL types: 7 texture views + 2 sampler kinds.

### textureCompressionFeature

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => "texture-compression-bc" | "texture-compression-etc2" | "texture-compression-astc" | undefined`
- **说明**: Optional device feature required by a supported block-compressed format.

### textureError

- **类型**: `function`
- **签名**: `<C extends TextureErrorCode>(code: C, detail: TextureErrorDetail<C>, expected: string) => TextureError`

### TextureError

- **类型**: `type`
- **签名**: `type TextureError = { [C in TextureErrorCode]: ErrorFields<C, TextureErrorDetail<C>>; }[TextureErrorCode]`

### TextureErrorCode

- **类型**: `type`
- **签名**: `type TextureErrorCode = keyof TextureErrorDetailMap`

### TextureErrorDetail

- **类型**: `type`
- **签名**: `type TextureErrorDetail = { readonly code: C; } & TextureErrorDetailMap[C]`

### TextureFormat

- **类型**: `type`
- **签名**: `type TextureFormat = GPUTextureFormat`
- **说明**: GPU texture format enum (e.g.

### textureFormatBlock

- **类型**: `function`
- **签名**: `(format: GPUTextureFormat) => TextureFormatBlock`
- **说明**: Texel block footprint and byte size of one `format` block.

### TextureFormatBlock

- **类型**: `interface`
- **签名**: `interface TextureFormatBlock { blockWidth; blockHeight; bytesPerBlock }`
- **说明**: One texel block: 1x1 for uncompressed formats, the compression block otherwise.

| 成员 | 必填 | 类型 |
|---|---|---|
| `blockWidth` | 是 | `number` |
| `blockHeight` | 是 | `number` |
| `bytesPerBlock` | 是 | `number` |

### textureFormatNames

- **类型**: `function`
- **签名**: `() => readonly GPUTextureFormat[]`
- **说明**: WebGPU descriptor vocabulary in diagnostic order.

### textureGenerationMipShape

- **类型**: `function`
- **签名**: `(shape: TextureShape, level: number) => TextureShape`
- **说明**: Shape seen by a generator pass whose destination selects one mip.

### TextureGenerationPass

- **类型**: `type`
- **签名**: `type TextureGenerationPass = TextureGenerationRasterPass | TextureGenerationVolumePass`

### TextureGenerationRasterPass

- **类型**: `interface`
- **签名**: `interface TextureGenerationRasterPass { kind; mipLevel?; program; reads; writes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'raster'` |
| `mipLevel` | 否 | `number` |
| `program` | 是 | `{ readonly module: string; readonly fragmentEntry: string }` |
| `reads` | 是 | `Readonly<Record<string, TextureGenerationRead>>` |
| `writes` | 是 | `readonly string[]` |

### TextureGenerationRead

- **类型**: `type`
- **签名**: `type TextureGenerationRead = | { readonly kind: 'input'; readonly name: string } | { readonly kind: 'local'; readonly name: string; readonly mipLevel?: number }`

### TextureGenerationVolumePass

- **类型**: `interface`
- **签名**: `interface TextureGenerationVolumePass { kind; program; reads; writes }`
- **说明**: Evaluate a scalar WGSL volumeValue function over a 3D R8 target.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'compute-volume'` |
| `program` | 是 | `{ readonly module: string }` |
| `reads` | 是 | `Readonly<Record<string, never>>` |
| `writes` | 是 | `readonly [string]` |

### TextureGeneratorAsset

- **类型**: `interface`
- **签名**: `interface TextureGeneratorAsset { kind; programs?; values; inputs; outputs; transient; passes }`
- **说明**: Durable GPU work description.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'texture-generator'` |
| `programs` | 否 | `TextureGeneratorPrograms` |
| `values` | 是 | `Readonly<Record<string, number \| readonly number[]>>` |
| `inputs` | 是 | `Readonly<Record<string, string>>` |
| `outputs` | 是 | `Readonly<Record<string, GeneratedTextureDescriptor>>` |
| `transient` | 是 | `Readonly< Record< string, Pick<GeneratedTextureDescriptor, 'shape' \| 'format'> & { readonly mips?: …` |
| `passes` | 是 | `readonly TextureGenerationPass[]` |

### textureGeneratorParameterLayout

- **类型**: `function`
- **签名**: `(type: ShaderReflectionTypeDescriptor) => { readonly components: number; readonly count: number; readonly stride: number; readonly scalarKind: string; } | undefined`
- **说明**: Host and renderer agree on the layout of a generator's flat numeric parameters.

### TextureGeneratorPrograms

- **类型**: `interface`
- **签名**: `interface TextureGeneratorPrograms { compilerFingerprint; passes; entries }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `compilerFingerprint` | 是 | `string` |
| `passes` | 是 | `readonly ( \| { readonly module: string; readonly fragmentEntry: string; readonly colorFormats: read…` |
| `entries` | 是 | `readonly ManifestEntry[]` |

### TextureLayout

- **类型**: `interface`
- **签名**: `interface TextureLayout { shape; format; levels; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shape` | 是 | `TextureShape` |
| `format` | 是 | `GPUTextureFormat` |
| `levels` | 是 | `readonly TextureMipLayout[]` |
| `byteLength` | 是 | `number` |

### TextureLayoutInput

- **类型**: `interface`
- **签名**: `interface TextureLayoutInput { shape; format; mips; actualByteLength?; order? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `shape` | 是 | `TextureShape` |
| `format` | 是 | `GPUTextureFormat` |
| `mips` | 是 | `TextureMipPolicy \| CustomTextureMipPolicy` |
| `actualByteLength` | 否 | `number` |
| `order` | 否 | `string` |

### TextureMipLayout

- **类型**: `interface`
- **签名**: `interface TextureMipLayout { level; width; height; physicalWidth; physicalHeight; imagesPerMip; bytesPerRow; rowsPerImage, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `level` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `physicalWidth` | 是 | `number` |
| `physicalHeight` | 是 | `number` |
| `imagesPerMip` | 是 | `number` |
| `bytesPerRow` | 是 | `number` |
| `rowsPerImage` | 是 | `number` |
| `byteOffset` | 是 | `number` |
| `byteLength` | 是 | `number` |

### TextureMipPolicy

- **类型**: `type`
- **签名**: `type TextureMipPolicy = | { readonly kind: 'none' } | { readonly kind: 'generate' } | { readonly kind: 'packed'; readonly levelCount: number }`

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

### TextureShape

- **类型**: `type`
- **签名**: `type TextureShape = | { readonly viewDimension: '2d'; readonly extent: { readonly width: number; readonly height: number }; } | { readonly viewDimension: '2d-array'; readonly extent: { readonly width…`
- **说明**: Public sampled texture contract shared by producers and GPU consumers.

### TilesetAsset

- **类型**: `interface`
- **签名**: `interface TilesetAsset { kind; atlases; tileWidth; tileHeight; columns; rows; atlasSizes?; regions, … (+1) }`
- **说明**: Shared runtime tile definitions.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'tileset'` |
| `atlases` | 是 | `readonly (AssetGuid \| string \| AssetHandle<'texture'>)[]` |
| `tileWidth` | 是 | `number` |
| `tileHeight` | 是 | `number` |
| `columns` | 是 | `number` |
| `rows` | 是 | `number` |
| `atlasSizes` | 否 | `readonly TilesetAtlasSize[]` |
| `regions` | 是 | `readonly TilesetRegion[]` |
| `tiles` | 是 | `readonly TilesetTileEntry[]` |

### TilesetAtlasSize

- **类型**: `interface`
- **签名**: `interface TilesetAtlasSize { pixelWidth; pixelHeight }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `pixelWidth` | 是 | `number` |
| `pixelHeight` | 是 | `number` |

### TilesetRegion

- **类型**: `interface`
- **签名**: `interface TilesetRegion { x; y; width; height; atlasIndex? }`
- **说明**: Pixel rectangle in one atlas; atlasIndex defaults to zero.

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `atlasIndex` | 否 | `number` |

### TilesetTileCollider

- **类型**: `type`
- **签名**: `type TilesetTileCollider = | { readonly type: 'none' } | { readonly type: 'rect'; readonly rect: readonly [number, number, number, number] } | { readonly type: 'polygon'; readonly points: readonly (r…`
- **说明**: Optional per-tile collision source in normalized cell coordinates.

### TilesetTileEntry

- **类型**: `interface`
- **签名**: `interface TilesetTileEntry { regionIndex; widthCells?; heightCells?; pivotX?; pivotY?; collider? }`
- **说明**: A tile id is its index + 1; zero is an empty Tilemap cell.

| 成员 | 必填 | 类型 |
|---|---|---|
| `regionIndex` | 是 | `number` |
| `widthCells` | 否 | `number` |
| `heightCells` | 否 | `number` |
| `pivotX` | 否 | `number` |
| `pivotY` | 否 | `number` |
| `collider` | 否 | `TilesetTileCollider` |

### TopologyConflictReason

- **类型**: `type`
- **签名**: `type TopologyConflictReason = | 'duplicate-source-key' | 'missing-source-key' | 'source-index-ambiguous'`

### TopologyDiff

- **类型**: `interface`
- **签名**: `interface TopologyDiff { preserved; added; removed; changedKind; ambiguous }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `preserved` | 是 | `readonly TopologyPreserved[]` |
| `added` | 是 | `readonly ImportedOutputDeclaration[]` |
| `removed` | 是 | `readonly ImportedOutputDeclaration[]` |
| `changedKind` | 是 | `readonly KindChange[]` |
| `ambiguous` | 是 | `readonly MatchConflict[]` |

### TopologyPreserved

- **类型**: `interface`
- **签名**: `interface TopologyPreserved { guid; oldKey; newKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `oldKey` | 是 | `string` |
| `newKey` | 是 | `string` |

### toShared

- **类型**: `function`
- **签名**: `<T extends string>(raw: number) => Handle<T, "shared">`
- **说明**: Construct a `Handle<T, 'shared'>` from a raw u32.

### toUnique

- **类型**: `function`
- **签名**: `<T extends string>(raw: number) => Handle<T, "unique">`
- **说明**: Construct a `Handle<T, 'unique'>` from a raw u32.

### TranscodeCaps

- **类型**: `interface`
- **签名**: `interface TranscodeCaps { bc; etc2; astc }`
- **说明**: Device texture-compression capabilities the transcode target selector reads (feat-20260707 M5 / D-8, D-11).

| 成员 | 必填 | 类型 |
|---|---|---|
| `bc` | 是 | `boolean` |
| `etc2` | 是 | `boolean` |
| `astc` | 是 | `boolean` |

### UboFieldLayout

- **类型**: `interface`
- **签名**: `interface UboFieldLayout { name; offset; size; type }`
- **说明**: Single UBO sub-entry — one merged std140 slot.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `offset` | 是 | `number` |
| `size` | 是 | `number` |
| `type` | 是 | `NumericParamType` |

### UboLayout

- **类型**: `interface`
- **签名**: `interface UboLayout { entries; totalBytes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entries` | 是 | `readonly UboFieldLayout[]` |
| `totalBytes` | 是 | `number` |

### UiAuthoringCapability

- **类型**: `interface`
- **签名**: `interface UiAuthoringCapability { contractVersion; profileVersion; preview; mount; state; actions; reads; input, … (+3) }`
- **说明**: Versioned UI authoring facts published beside every `kind: 'ui'` catalog row.

| 成员 | 必填 | 类型 |
|---|---|---|
| `contractVersion` | 是 | `'1'` |
| `profileVersion` | 是 | `'1'` |
| `preview` | 是 | `{ readonly operation: 'createUiPreviewSession'; readonly lifecycle: 'open-rebuild-retry-dispose'; }` |
| `mount` | 是 | `{ readonly operation: 'mountUi'; readonly lifecycle: 'mount-dispose'; readonly actionPort: 'onActio…` |
| `state` | 是 | `UiAuthoringProjection` |
| `actions` | 是 | `UiAuthoringProjection` |
| `reads` | 是 | `UiAuthoringProjection` |
| `input` | 是 | `UiAuthoringProjection` |
| `navigation` | 是 | `UiAuthoringProjection` |
| `font` | 是 | `UiAuthoringProjection` |
| `localization` | 是 | `UiAuthoringProjection` |

### UiAuthoringProjection

- **类型**: `type`
- **签名**: `type UiAuthoringProjection = | { readonly status: 'supported'; readonly operation: | 'createUiPreviewSession' | 'mountUi' | 'gameProjection' | 'dom-native' | 'ui-artifact-companion' | 'i18next'; read…`
- **说明**: One projection exposed by the producer-owned UI authoring contract.

### UiGpuDataTexture

- **类型**: `interface`
- **签名**: `interface UiGpuDataTexture { width; height; data }`
- **说明**: Owned, immutable-after-publication UI raster preparation; no native handles.

| 成员 | 必填 | 类型 |
|---|---|---|
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `data` | 是 | `Uint8Array` |

### UiGpuFrame

- **类型**: `interface`
- **签名**: `interface UiGpuFrame { version; width; height; layerWidth; layerHeight; layerPages; scratch; alphas, … (+5) }`
- **说明**: Versioned sparse-strip scene, prepared without a GPU device or submission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `layerWidth` | 是 | `number` |
| `layerHeight` | 是 | `number` |
| `layerPages` | 是 | `readonly [number, number]` |
| `scratch` | 是 | `boolean` |
| `alphas` | 是 | `UiGpuDataTexture` |
| `paints` | 是 | `UiGpuDataTexture` |
| `gradients` | 是 | `UiGpuDataTexture` |
| `filterData` | 是 | `UiGpuDataTexture` |
| `images` | 是 | `readonly UiGpuImage[]` |
| `passes` | 是 | `readonly UiGpuPass[]` |

### UiGpuImage

- **类型**: `interface`
- **签名**: `interface UiGpuImage { id }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |

### UiGpuPass

- **类型**: `type`
- **签名**: `type UiGpuPass = | { readonly kind: 'strip'; readonly target: number; readonly child: number | null; readonly image: number | null; readonly instances: Uint8Array; } | { readonly kind: 'clear'; reado…`

### UiGpuShaders

- **类型**: `type`
- **签名**: `type UiGpuShaders = Readonly<Record<UiGpuPass['kind'], string>>`

### UiPaintSource

- **类型**: `type`
- **签名**: `type UiPaintSource = | { readonly kind: 'rgba'; readonly paint: (timeMs: number, width: number, height: number) => Uint8Array | null; } | { readonly kind: 'sparse-strips'; readonly shaders: UiGpuShad…`
- **说明**: Paint transfers owned bytes; unchanged frames retain the last accepted image.

### UniqueHandle

- **类型**: `type`
- **签名**: `type UniqueHandle = Handle<T, 'unique'>`
- **说明**: Convenience alias - unique-mode handle for asset target `T`.

### unlitMaterialParameters

- **类型**: `function`
- **签名**: `(colorSpace: MaterialColorSpace) => readonly MaterialParameter[]`
- **说明**: Shared authored contract for engine factories and format producers.

### unpackGen

- **类型**: `function`
- **签名**: `(v: number) => number`
- **说明**: Extract the high 8 bits (generation) from a packed u32 handle.

### unpackSlot

- **类型**: `function`
- **签名**: `(v: number) => number`
- **说明**: Extract the low 24 bits (slot) from a packed u32 handle.

### unwrapHandle

- **类型**: `function`
- **签名**: `<T extends string, M extends "unique" | "shared">(h: Handle<T, M>) => number`
- **说明**: Remove the `Handle<T, M>` brand and recover the raw u32 carried inside.

### UV_ATTRIBUTE_KEYS

- **类型**: `const`
- **签名**: `readonly ["uv", "uv1", "uv2", "uv3", "uv4", "uv5", "uv6", "uv7"]`
- **说明**: Canonical UV attribute key order (set 0 = `uv`, sets 1..7 = `uv1..uv7`), matching the VertexAttributeMap declaration +

### UvAttributeSource

- **类型**: `type`
- **签名**: `type UvAttributeSource = Partial<Record<(typeof UV_ATTRIBUTE_KEYS)[number], unknown>>`
- **说明**: Structural input for the UV-set counters: any object that may carry the canonical UV attribute keys.

### validateCatalogDelta

- **类型**: `function`
- **签名**: `(value: unknown) => Result<CatalogDelta, CatalogDeltaValidationError>`

### validateMaterialOutputs

- **类型**: `function`
- **签名**: `(outputs: unknown, material: string, pass: string) => Result<void, MaterialError>`
- **说明**: Validate the asset declaration before shader publication or GPU allocation.

### validateMaterialValues

- **类型**: `function`
- **签名**: `(material: string, values: Readonly<Record<string, MaterialValue | null>>, declarations: ReadonlyMap<string, MaterialParameter> | undefined) => Result<true, MaterialError>`
- **说明**: Validate only the supplied values against a prepared parameter index.

### validateSourceOverrideMap

- **类型**: `function`
- **签名**: `(value: unknown, declaredSourceKeys: readonly string[]) => SourceOverrideValidationResult`
- **说明**: Validate source override identity while leaving payload interpretation to the producer.

### validateTextureGenerator

- **类型**: `function`
- **签名**: `(value: unknown, requirePrograms?: boolean) => Result<TextureGeneratorAsset, AssetError>`
- **说明**: Pure admission; device-specific limits are checked before GPU allocation.

### validateTextureLayout

- **类型**: `function`
- **签名**: `(input: TextureLayoutInput) => Result<void, TextureError>`
- **说明**: Validate the canonical layout without retaining unused per-mip records.

### validateTextureShape

- **类型**: `function`
- **签名**: `(shape: TextureShape, mips?: TextureMipPolicy | CustomTextureMipPolicy, format?: GPUTextureFormat) => Result<void, TextureError>`
- **说明**: Validate the sampled shape and source mip policy before layout derivation.

### VertexAttributeMap

- **类型**: `interface`
- **签名**: `interface VertexAttributeMap { position?; normal?; uv?; tangent?; skinIndex?; skinWeight?; uv1?; uv2?, … (+7) }`
- **说明**: VertexAttributeMap — 14-key closed set (feat-20260823 vertex-color asset closure).

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `normal` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `tangent` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinIndex` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinWeight` | 否 | `ArrayBuffer \| Float32Array \| Uint8Array \| Uint16Array` |
| `uv1` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv2` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv3` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv4` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv5` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv6` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv7` | 否 | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `color` | 否 | `Float32Array` |
| `tangentFrame` | 否 | `Uint32Array` |

### VertexAttributePackDetail

- **类型**: `type`
- **签名**: `type VertexAttributePackDetail = | { readonly field: 'tangentFrame'; readonly reason: 'attribute-conflict'; readonly actualKeys: readonly string[]; } | { readonly field: 'vertexCount'; readonly reaso…`
- **说明**: Lossless detail for one rejected canonical vertex attribute pack.

### VertexAttributeStorage

- **类型**: `type`
- **签名**: `type VertexAttributeStorage = | 'array-buffer' | 'float32' | 'uint8' | 'uint16' | 'uint32' | 'other'`
- **说明**: Closed storage vocabulary used by the geometry pack boundary.

### VfxForceField

- **类型**: `type`
- **签名**: `type VfxForceField = | (VfxForceFieldBase & { readonly kind: 'sphere' | 'box' }) | (VfxForceFieldBase & { readonly kind: 'vector'; readonly texture: string | AssetHandle<'texture'>; readonly sampling…`

### VideoAsset

- **类型**: `interface`
- **签名**: `interface VideoAsset { kind; url }`
- **说明**: Video asset POD shape -- pure `{url}` descriptor.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'video'` |
| `url` | 是 | `string` |

### WATER_ADVANCED_DEBUG_WRITER_ORDER

- **类型**: `const`
- **签名**: `{ readonly 'water-body-shallow/2': readonly ["height-collider-speed", "normal", "cell-speed"]; readonly 'river-shallow/2': readonly ["depth-collider", "water-info-speed", "bottom-contour"]; }`

### WATER_BODY_DEFAULT_FIXED_WATER_DEPTH_M

- **类型**: `const`
- **签名**: `5.12`

### WATER_BODY_DEFAULT_SHAPE_DILATION_M

- **类型**: `const`
- **签名**: `40.96`

### WATER_BUOYANCY_DEFAULTS

- **类型**: `const`
- **签名**: `Readonly<{ buoyancyCoefficientNPerM3: 1000; dampingNPerMps: 1000; dampingNPerMpsSquared: 100; rampMinSpeedMps: number; rampMaxSpeedMps: number; rampMax: 1; maxBuoyantForceN: 50000; centerPontoonsOnCO…`
- **说明**: Synchronous water buoyancy defaults in SI units.

### WATER_DEFORMATION_INPUTS

- **类型**: `const`
- **签名**: `readonly ({ name: string; type: "vec3<f32>"; } | { name: string; type: "vec2<f32>"; } | { name: string; type: "f32"; } | { name: string; type: "u32"; })[]`

### WATER_DEFORMATION_VERSION

- **类型**: `const`
- **签名**: `"water-deformation/1"`

### WATER_UNDERWATER_POST_PROCESS_DEFAULTS

- **类型**: `const`
- **签名**: `Readonly<{ enabled: true; priority: 0; blendRadiusM: 1; blendWeight: 1; }>`

### WaterAdvancedDebugWriter

- **类型**: `type`
- **签名**: `type WaterAdvancedDebugWriter = | { readonly kind: 'height-collider-speed'; readonly speedMultiplier: number } | { readonly kind: | 'normal' | 'cell-speed' | 'depth-collider' | 'water-info-speed' | '…`

### WaterAdvancedShallowStage

- **类型**: `type`
- **签名**: `type WaterAdvancedShallowStage = | 'Create Vertices' | 'Create Triangles' | 'Init' | 'Init Foam' | 'Pre Sim' | 'River Source and Sink' | 'Distribute Overlap Volume' | 'Extrapolate Velocities' | 'Adve…`

### WaterAdvancedSimulationSource

- **类型**: `type`
- **签名**: `type WaterAdvancedSimulationSource = | WaterAdvancedSimulationV1Source | WaterAdvancedSimulationV2Source`

### WaterAdvancedSimulationV1Source

- **类型**: `type`
- **签名**: `type WaterAdvancedSimulationV1Source = WaterAdvancedSimulationBase & Readonly<{ readonly configurationVersion: 1; readonly oceanPatchConfig?: WaterDispersiveOceanConfig | WaterSpectrumOceanConfig; }>`
- **说明**: Version 1 supports mode-projected residual waves and standalone spectral FFT.

### WaterAdvancedSimulationV2Source

- **类型**: `type`
- **签名**: `type WaterAdvancedSimulationV2Source = WaterAdvancedSimulationBase & Readonly<{ readonly configurationVersion: 2; readonly oceanPatchConfig: WaterDispersiveOceanVisualConfig; }>`
- **说明**: Version 2 opts the mode-projected World owner into its independent visual FFT child.

### WaterAdvancedStageProfile

- **类型**: `type`
- **签名**: `type WaterAdvancedStageProfile = 'water-body-shallow/2' | 'river-shallow/2'`

### WaterAdvancedTextureFormat

- **类型**: `type`
- **签名**: `type WaterAdvancedTextureFormat = 'rgba16float' | 'rgba32float'`

### WaterBodyAsset

- **类型**: `type`
- **签名**: `type WaterBodyAsset = WaterBodySource & { readonly riverSegmentMeshGuids?: readonly string[]; readonly visibleMeshGuid?: string; readonly waterInfoMeshGuid?: string; readonly dilatedWaterInfoMeshGuid…`
- **说明**: Cooked output references and authoritative geometry facts owned by Pack.

### WaterBodyCollisionDescriptorV1

- **类型**: `type`
- **签名**: `type WaterBodyCollisionDescriptorV1 = Readonly<{ version: 1; digest: string; footprint: Readonly<{ outer: readonly WaterVec2[]; holes: readonly (readonly WaterVec2[])[] }>; minimumYM: number; maximum…`

### WaterBodyCollisionDescriptorV2

- **类型**: `type`
- **签名**: `type WaterBodyCollisionDescriptorV2 = Readonly<{ version: 2; digest: string; footprint: Readonly<{ outer: readonly WaterVec2[]; holes: readonly (readonly WaterVec2[])[] }>; minimumYM: number; maximum…`

### WaterBodyGeometrySnapshot

- **类型**: `type`
- **签名**: `type WaterBodyGeometrySnapshot = Readonly<{ queryFootprint: Readonly<{ version: 1; digest: string; outer: readonly WaterVec2[]; holes: readonly (readonly WaterVec2[])[]; }>; queryVolume: Readonly<{ v…`

### waterBodyReferenceLayout

- **类型**: `function`
- **签名**: `() => ReturnType<typeof createWaterBodyReferenceLayout>`

### WaterBodySource

- **类型**: `type`
- **签名**: `type WaterBodySource = { readonly kind: 'water-body'; readonly type: 'river' | 'lake' | 'ocean' | 'custom'; readonly spline: { readonly closed: boolean; readonly points: readonly WaterSplineSourcePoi…`

### WaterBrushActor

- **类型**: `type`
- **签名**: `type WaterBrushActor = WaterBrushBodyActor | WaterBrushIslandActor | WaterBrushLegacyActor`

### WaterBrushActorRules

- **类型**: `type`
- **签名**: `type WaterBrushActorRules = Readonly<{ falloff: Readonly<{ mode: WaterBrushFalloffType; widthM: number; angleDegrees: number; edgeOffsetM: number; zOffsetM: number; }>; blend: Readonly<{ type: WaterB…`

### WaterBrushBlendType

- **类型**: `type`
- **签名**: `type WaterBrushBlendType = 'alpha' | 'min' | 'max' | 'additive'`

### WaterBrushBodyActor

- **类型**: `type`
- **签名**: `type WaterBrushBodyActor = Readonly<{ kind: 'body'; actorId?: string; fullName: string; bodyType: 'ocean' | 'lake' | 'river' | 'custom'; bodyGuid: string; rules: WaterBrushActorRules; }>`

### WaterBrushFalloffType

- **类型**: `type`
- **签名**: `type WaterBrushFalloffType = 'width' | 'angle'`

### WaterBrushIslandActor

- **类型**: `type`
- **签名**: `type WaterBrushIslandActor = { readonly kind: 'island'; readonly actorId?: string; readonly fullName: string; readonly sourceKey: string; readonly heightOffsetM: number; readonly spline: WaterBodySou…`

### WaterBrushLegacyActor

- **类型**: `type`
- **签名**: `type WaterBrushLegacyActor = string | WaterBrushLegacyIslandActor`

### WaterBrushLegacyIslandActor

- **类型**: `type`
- **签名**: `type WaterBrushLegacyIslandActor = Omit< WaterBrushIslandActor, 'actorId' | 'fullName' | 'heightOffsetM' | 'rules' > & { readonly actorId?: string; readonly fullName?: string; readonly heightOffsetM?…`
- **说明**: Legacy source-key actor accepted only by the v0 migration path.

### WaterBrushRecipeAsset

- **类型**: `type`
- **签名**: `type WaterBrushRecipeAsset = WaterBrushRecipeSource`

### WaterBrushRecipeSource

- **类型**: `type`
- **签名**: `type WaterBrushRecipeSource = { readonly kind: 'water-brush-recipe'; readonly actorVersion?: 0 | 1; readonly baseTerrainGuid: string; readonly sourceBodyGuids: readonly string[]; readonly orderedActo…`

### WaterBrushRulesSource

- **类型**: `type`
- **签名**: `type WaterBrushRulesSource = { readonly falloff: { readonly type: string; readonly widthM: number; readonly strength: number }; readonly blend: { readonly type: string; readonly alpha: number }; read…`

### WaterBrushTerrainCapture

- **类型**: `type`
- **签名**: `type WaterBrushTerrainCapture = Readonly<{ worldMatrixM: readonly number[]; boundsXZ: Readonly<{ minM: WaterVec2; maxM: WaterVec2 }>; resolutionPx: readonly [number, number]; layerNameToIndex: Readon…`

### WaterCollisionSource

- **类型**: `type`
- **签名**: `type WaterCollisionSource = { readonly type: 'none' | 'river-prism' | 'polygon' | 'custom-mesh'; readonly enabled: boolean; readonly collisionGroups?: number; readonly points?: readonly WaterVec2[]; …`

### waterDeformationInputLayout

- **类型**: `function`
- **签名**: `() => MaterialDynamicInputLayout`
- **说明**: One input manifest derives the CPU metadata and the canonical WGSL struct.

### waterDeformationInputLayoutHash

- **类型**: `function`
- **签名**: `() => string`

### WaterDispersiveOceanConfig

- **类型**: `type`
- **签名**: `type WaterDispersiveOceanConfig = { readonly algorithm: 'mode-projected-gravity/1'; readonly fftResolution: number; readonly domainLengthM: number; readonly centerXZ: WaterVec2; readonly baseHeightM:…`

### WaterDispersiveOceanVisualConfig

- **类型**: `type`
- **签名**: `type WaterDispersiveOceanVisualConfig = WaterDispersiveOceanConfig & Readonly<{ readonly visualNormalDetailFft: WaterVisualNormalDetailFftConfig }>`

### WaterFlags

- **类型**: `type`
- **签名**: `type WaterFlags = { readonly affectsWaterInfo: boolean; readonly affectsWaterMesh: boolean; readonly affectsLandscape: boolean; }`

### WaterFluidSimulationSource

- **类型**: `type`
- **签名**: `type WaterFluidSimulationSource = { readonly system: 'fluid-simulation'; readonly configurationVersion: 1 | 2; readonly solverMode: 'ripple' | 'shallow'; readonly terrainMode: 'none' | 'constant-dept…`

### WaterFluidTarget

- **类型**: `type`
- **签名**: `type WaterFluidTarget = | 'height' | 'velocity' | 'normalHeight' | 'forces' | 'velocityForces' | 'wave' | 'foam'`

### WaterFluidTargetChannels

- **类型**: `type`
- **签名**: `type WaterFluidTargetChannels = | 'ripple-height-m' | 'shallow-depth-bed-m' | 'velocity-xz-m/s' | 'normal-xz-height-m' | 'height-foam-mask' | 'wave-foam' | 'foam'`

### WaterFluidTargetSource

- **类型**: `interface`
- **签名**: `interface WaterFluidTargetSource { format; filter; address; origin; channels; clear }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'rgba16float' \| 'rgba32float' \| 'rg32float' \| 'rg16float'` |
| `filter` | 是 | `'nearest' \| 'linear'` |
| `address` | 是 | `'clamp-to-edge' \| 'repeat'` |
| `origin` | 是 | `'top-left'` |
| `channels` | 是 | `WaterFluidTargetChannels` |
| `clear` | 是 | `readonly [number, number, number, number]` |

### WaterQuat

- **类型**: `type`
- **签名**: `type WaterQuat = readonly [number, number, number, number]`

### WaterRiverBakeGridMetadata

- **类型**: `type`
- **签名**: `type WaterRiverBakeGridMetadata = | WaterRiverBakeGridMetadataV1 | WaterRiverBakeGridMetadataV2`

### WaterRiverBakeGridMetadataV1

- **类型**: `type`
- **签名**: `type WaterRiverBakeGridMetadataV1 = WaterRiverBakeGridMetadataBase & Readonly<{ readonly version: 'water-river-bake/1' }>`
- **说明**: Original Bake lineage and lattice.

### WaterRiverBakeGridMetadataV2

- **类型**: `type`
- **签名**: `type WaterRiverBakeGridMetadataV2 = WaterRiverBakeGridMetadataBase & Readonly<{ readonly version: 'water-river-bake/2'; readonly normalTextureGuid: string; readonly normalBasis: 'lattice-axis0-axis1-…`
- **说明**: Cold-load qualifications kept separate from the existing world-lattice mapping.

### WaterSimulationRecipeAsset

- **类型**: `type`
- **签名**: `type WaterSimulationRecipeAsset = WaterSimulationRecipeSource`

### WaterSimulationRecipeSource

- **类型**: `type`
- **签名**: `type WaterSimulationRecipeSource = { readonly kind: 'water-simulation-recipe' } & ( | WaterFluidSimulationSource | WaterAdvancedSimulationSource )`

### WaterSplineInterpolationVersion

- **类型**: `type`
- **签名**: `type WaterSplineInterpolationVersion = 'water-spline/2'`

### WaterSplineMetadataDefaults

- **类型**: `type`
- **签名**: `type WaterSplineMetadataDefaults = Readonly< Pick<WaterSplineSourcePoint, 'widthM' | 'depthM' | 'velocityMPerSec' | 'audioIntensity'> >`

### WaterSplineSourcePoint

- **类型**: `type`
- **签名**: `type WaterSplineSourcePoint = { readonly inputKey: number; readonly interpolationMode?: 'linear' | 'curve' | 'curve-clamped' | 'curve-custom-tangent'; readonly rotationQuat?: WaterQuat; readonly arri…`

### WaterVec2

- **类型**: `type`
- **签名**: `type WaterVec2 = readonly [number, number]`

### WaterVec3

- **类型**: `type`
- **签名**: `type WaterVec3 = readonly [number, number, number]`

### WaterVisualNormalDetailFftConfig

- **类型**: `type`
- **签名**: `type WaterVisualNormalDetailFftConfig = Readonly<{ readonly noiseTextureGuid: string; readonly fftResolution: number; readonly domainLengthM: number; readonly normalDomainSizeM: number; readonly grav…`
- **说明**: Authored input for the independent River material normal/height detail producer.

### WaterWaveSetAsset

- **类型**: `type`
- **签名**: `type WaterWaveSetAsset = { readonly kind: 'water-wave-set'; readonly sourceMode: 'generated' | 'predefined'; readonly sourceSeed?: number; readonly generatorId?: string; readonly generatorVersion?: s…`

### WaterWaveSetSource

- **类型**: `type`
- **签名**: `type WaterWaveSetSource = { readonly kind: 'water-wave-set'; readonly waveSource: | { readonly kind: 'generated'; readonly seed: number; readonly generatorId: string; readonly generatorVersion: strin…`

### WaterWaveSource

- **类型**: `type`
- **签名**: `type WaterWaveSource = { readonly directionXZ: WaterVec2; readonly wavelengthM: number; readonly amplitudeM: number; readonly steepness: number; }`

### WaterZoneAsset

- **类型**: `type`
- **签名**: `type WaterZoneAsset = WaterZoneSource`

### WaterZoneSource

- **类型**: `type`
- **签名**: `type WaterZoneSource = { readonly kind: 'water-zone'; readonly extentM: { readonly spanXM: number; readonly spanZM: number }; readonly tileSizeM: number; readonly tessellationFactor: number; readonly…`

### WGSL_NUMERIC_LAYOUT

- **类型**: `const`
- **签名**: `{ readonly f32: { readonly size: 4; readonly alignment: 4; }; readonly i32: { readonly size: 4; readonly alignment: 4; }; readonly u32: { readonly size: 4; readonly alignment: 4; }; readonly 'vec2<f3…`
- **说明**: WGSL host-shareable scalar and float-vector byte layout; struct padding is caller-owned.

### withClipping

- **类型**: `function`
- **签名**: `(material: MaterialAsset, options: ClippingOptions) => MaterialAsset`
- **说明**: Declare public clipping once on a root; children can override these ordinary values.
