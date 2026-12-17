# @forgeax/engine/types

> ForgeAX Engine 0.7.0 · Tier: `game` · 814 exports

POD types, union aliases, and the project-wide Result<T, E> SSOT (with `ok` / `err` factories) shared by @forgeax/engine-rhi / ecs / naga / image / gltf / console / render-graph / shader / future renderer packages (math-free).

```ts
import { ... } from '@forgeax/engine/types';
```

## Exports

### addLoadPhases

- **Kind**: `function`
- **Signature**: `(phases: readonly LoadPhaseDefinition[]) => void`
- **Summary**: Append App-defined phases to the active session.

### addLoadWork

- **Kind**: `function`
- **Signature**: `(phase: string, work: LoadWork) => void`
- **Summary**: Add work to `phase` in this realm.

### AddressMode

- **Kind**: `type`
- **Signature**: `type AddressMode = GPUAddressMode`
- **Summary**: GPU address mode ('clamp-to-edge' / 'repeat' / 'mirror-repeat').

### AnimationChannel

- **Kind**: `type`
- **Signature**: `type AnimationChannel = AnimationTransformChannel | AnimationPropertyChannel`

### AnimationClip

- **Kind**: `interface`
- **Signature**: `interface AnimationClip { kind; duration; channels; events? }`
- **Summary**: Animation clip asset POD shape.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'animation-clip'` |
| `duration` | yes | `number` |
| `channels` | yes | `readonly AnimationChannel[]` |
| `events` | no | `readonly AnimationTimelineKey[]` |

### AnimationClipPod

- **Kind**: `interface`
- **Signature**: `interface AnimationClipPod { name?; duration; channels }`
- **Summary**: AnimationClipPod: keyframe animation clip IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `duration` | yes | `number` |
| `channels` | yes | `readonly AnimationTransformChannel[]` |

### AnimationGraph

- **Kind**: `interface`
- **Signature**: `interface AnimationGraph { kind; nodes; root }`
- **Summary**: AnimationGraph asset POD — a Clip/Blend/Add DAG with per-node static weights.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'animation-graph'` |
| `nodes` | yes | `readonly AnimationGraphNode[]` |
| `root` | yes | `number` |

### AnimationGraphAddNode

- **Kind**: `interface`
- **Signature**: `interface AnimationGraphAddNode { type; base; additive; weight }`
- **Summary**: Add node — non-normalizing additive stack (requirements AC-05).

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'add'` |
| `base` | yes | `number` |
| `additive` | yes | `readonly number[]` |
| `weight` | yes | `number` |

### AnimationGraphBlendNode

- **Kind**: `interface`
- **Signature**: `interface AnimationGraphBlendNode { type; children; weight }`
- **Summary**: Blend node — normalizing lerp over its children (requirements AC-04).

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'blend'` |
| `children` | yes | `readonly number[]` |
| `weight` | yes | `number` |

### AnimationGraphClipNode

- **Kind**: `interface`
- **Signature**: `interface AnimationGraphClipNode { type; clip; weight }`
- **Summary**: Clip leaf node — samples a single `asset<animation-clip>` at the node's runtime seek-time (M3 evaluation).

| Member | Required | Type |
|---|---|---|
| `type` | yes | `'clip'` |
| `clip` | yes | `string \| AssetHandle<'animation-clip'>` |
| `weight` | yes | `number` |

### AnimationGraphNode

- **Kind**: `type`
- **Signature**: `type AnimationGraphNode = | AnimationGraphClipNode | AnimationGraphBlendNode | AnimationGraphAddNode`
- **Summary**: Closed node union — exactly three variants (clip / blend / add).

### AnimationMask

- **Kind**: `interface`
- **Signature**: `interface AnimationMask { defaultWeight; targets }`
- **Summary**: Reusable per-target influence.

| Member | Required | Type |
|---|---|---|
| `defaultWeight` | yes | `number` |
| `targets` | yes | `readonly { readonly targetId: AnimationTargetIdValue; readonly weight: number; }[]` |

### AnimationPropertyChannel

- **Kind**: `interface`
- **Signature**: `interface AnimationPropertyChannel { targetId; property; binding; sampler }`
- **Summary**: An explicitly bound object/component property, using the same player clock.

| Member | Required | Type |
|---|---|---|
| `targetId` | yes | `AnimationTargetIdValue` |
| `property` | yes | `'property'` |
| `binding` | yes | `string` |
| `sampler` | yes | `\| AnimationSampler \| { readonly input: Float32Array; readonly output: readonly string[] \| readonly …` |

### AnimationSampler

- **Kind**: `interface`
- **Signature**: `interface AnimationSampler { input; output; interpolation }`
- **Summary**: Animation sampler — keyframe curve for a single animation-target-property pair.

| Member | Required | Type |
|---|---|---|
| `input` | yes | `Float32Array` |
| `output` | yes | `Float32Array` |
| `interpolation` | yes | `'LINEAR' \| 'STEP' \| 'CUBICSPLINE'` |

### AnimationTargetIdValue

- **Kind**: `type`
- **Signature**: `type AnimationTargetIdValue = string & { readonly [animationTargetIdBrand]: true; }`

### AnimationTimelineAction

- **Kind**: `type`
- **Signature**: `type AnimationTimelineAction = | { readonly kind: 'method'; readonly name: string; readonly args: readonly (number | string | boolean | null)[]; } | { readonly kind: 'audio'; readonly clip: string | …`
- **Summary**: Realm-neutral timeline commands.

### AnimationTimelineKey

- **Kind**: `interface`
- **Signature**: `interface AnimationTimelineKey { time; targetId; action }`

| Member | Required | Type |
|---|---|---|
| `time` | yes | `number` |
| `targetId` | yes | `AnimationTargetIdValue` |
| `action` | yes | `AnimationTimelineAction` |

### AnimationTransformChannel

- **Kind**: `interface`
- **Signature**: `interface AnimationTransformChannel { targetId; property; sampler }`
- **Summary**: Stable target identity linking a sampler to a scene entity.

| Member | Required | Type |
|---|---|---|
| `targetId` | yes | `AnimationTargetIdValue` |
| `property` | yes | `'translation' \| 'rotation' \| 'scale' \| 'weights'` |
| `sampler` | yes | `AnimationSampler` |

### ArtifactDescriptor

- **Kind**: `interface`
- **Signature**: `interface ArtifactDescriptor { delivery?; path; mediaType; assetCodec?; contentEncoding?; byteLength?; integrity?; decodedRange?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `delivery` | no | `'stream'` |
| `path` | yes | `string` |
| `mediaType` | yes | `string` |
| `assetCodec` | no | `AssetCodec` |
| `contentEncoding` | no | `ContentEncoding` |
| `byteLength` | no | `number` |
| `integrity` | no | `Integrity` |
| `decodedRange` | no | `{ readonly offset: number; readonly length: number; }` |
| `byteRange` | no | `{ readonly offset: number; readonly length: number; readonly bundleDigest: string; }` |

### ArtifactVerificationStatus

- **Kind**: `type`
- **Signature**: `type ArtifactVerificationStatus = 'notChecked' | 'passed' | 'failed'`

### assertMaterialAsset

- **Kind**: `function`
- **Signature**: `(value: unknown, context?: string) => asserts value is MaterialAsset`
- **Summary**: Validate JSON-authored material descriptors at their loading boundary.

### Asset

- **Kind**: `type`
- **Signature**: `type Asset = | PluginAsset | MeshAsset | TextureAsset | GpuTextureAsset | TextureGeneratorAsset | EquirectAsset | SamplerAsset | MaterialAsset | SceneAsset | SkeletonAsset | ClothAsset | SoftBodyAsse…`
- **Summary**: Asset discriminated union - 13 variants keyed on `.kind`.

### ASSET_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"material-circular-inheritance" | "asset-not-found" | "asset-not-ready" | "asset-fetch-failed" | "asset-reference-invalid" | "asset-cpu-data-unavailable" | "asset-owner-closed" | "ass…`

### ASSET_EVIDENCE_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `{ 'asset-evidence-capability-missing': string; 'asset-evidence-source-conflict': string; 'asset-evidence-locator-conflict': string; 'asset-evidence-receipt-conflict': string; 'asset-evidence-digest-m…`

### ASSET_STAGE_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"import-failed" | "author-validation-failed" | "external-declaration-invalid" | "native-cook-failed" | "ddc-validation-failed" | "runtime-parse-failed" | "editor-capability-unavailabl…`

### AssetArtifactError

- **Kind**: `type`
- **Signature**: `type AssetArtifactError = | ErrorFields< 'asset-artifact-path-invalid', Extract<AssetArtifactErrorDetail, { readonly artifactKey: string }> > | ErrorFields< 'asset-artifact-missing', Extract<AssetArt…`

### AssetArtifactErrorCode

- **Kind**: `type`
- **Signature**: `type AssetArtifactErrorCode = | 'asset-artifact-path-invalid' | 'asset-artifact-missing' | 'asset-artifact-integrity-mismatch' | 'asset-artifact-media-unsupported' | 'asset-artifact-codec-unsupported…`

### AssetArtifactErrorDetail

- **Kind**: `type`
- **Signature**: `type AssetArtifactErrorDetail = | { readonly guid: string; readonly artifactKey: string; readonly observed: string; readonly expected: string; } | { readonly guid: string; readonly artifactKey: strin…`

### AssetArtifactReader

- **Kind**: `interface`
- **Signature**: `interface AssetArtifactReader { locate?; program?; read }`
- **Summary**: Only verified, device-neutral input is visible to a decoder.

| Member | Required | Type |
|---|---|---|
| `locate` | no | `(descriptor: ArtifactDescriptor) => string \| undefined` |
| `program` | no | `(descriptor: ArtifactDescriptor) => Promise<Result<Uint8Array, AssetLoadError>>` |
| `read` | yes | `(descriptor: ArtifactDescriptor) => Promise<Result<Uint8Array, AssetLoadError>>` |

### AssetAuthoringCapability

- **Kind**: `interface`
- **Signature**: `interface AssetAuthoringCapability { placement; binding; ui?; sourceOverrides? }`
- **Summary**: Producer-owned placement and binding facts for one catalog asset.

| Member | Required | Type |
|---|---|---|
| `placement` | yes | `AssetPlacementCapability` |
| `binding` | yes | `AssetBindingCapability` |
| `ui` | no | `UiAuthoringCapability` |
| `sourceOverrides` | no | `readonly SourceOverrideDescriptor[]` |

### AssetAuthoringUnavailableReason

- **Kind**: `interface`
- **Signature**: `interface AssetAuthoringUnavailableReason { code; hint }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'unsupported-asset-kind' \| 'missing-producer-capability'` |
| `hint` | yes | `string` |

### AssetBindingCapability

- **Kind**: `type`
- **Signature**: `type AssetBindingCapability = | { readonly operation: 'bindAssetRef' | 'createMaterialThenBindAssetRef'; readonly target: AssetBindingTarget; readonly requiredSlots: 1; } | { readonly operation: 'una…`

### AssetBindingTarget

- **Kind**: `interface`
- **Signature**: `interface AssetBindingTarget { component; field; assetType; cardinality }`

| Member | Required | Type |
|---|---|---|
| `component` | yes | `string` |
| `field` | yes | `string` |
| `assetType` | yes | `string` |
| `cardinality` | yes | `'single' \| 'array'` |

### AssetCodec

- **Kind**: `interface`
- **Signature**: `interface AssetCodec { name; container?; profile?; version? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `container` | no | `'ktx2' \| 'basis'` |
| `profile` | no | `string` |
| `version` | no | `string` |

### AssetCodecFailureDetail

- **Kind**: `interface`
- **Signature**: `interface AssetCodecFailureDetail { sourcePath; codecCode; codecExpected; codecHint; codecDetail; container; profile?; targetFormat?, … (+1) }`
- **Summary**: Runtime projection of a codec failure without losing recovery context.

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `codecCode` | yes | `string` |
| `codecExpected` | yes | `string` |
| `codecHint` | yes | `string` |
| `codecDetail` | yes | `Readonly<Record<string, unknown>>` |
| `container` | yes | `NonNullable<AssetCodec['container']>` |
| `profile` | no | `string` |
| `targetFormat` | no | `string` |
| `capabilities` | yes | `Readonly<{ readonly bc: boolean; readonly etc2: boolean; readonly astc: boolean; }>` |

### AssetCompression

- **Kind**: `type`
- **Signature**: `type AssetCompression = 'none' | 'zstd' | 'basis-etc1s' | 'basis-uastc' | 'basis-uastc-hdr'`
- **Summary**: Asset compression strategy — closed literal union (SSOT, D-3 / D-9).

### AssetDecoder

- **Kind**: `interface`
- **Signature**: `interface AssetDecoder { references?; decode; prepare? }`

| Member | Required | Type |
|---|---|---|
| `references` | no | `'eager' \| 'deferred'` |
| `decode` | yes | `(input: AssetDecoderInput<P>) => Promise<AssetDecoderResult<P>>` |
| `prepare` | no | `(value: P, context: AssetPreparationContext) => Result<P, AssetError>` |

### AssetDecoderContribution

- **Kind**: `interface`
- **Signature**: `interface AssetDecoderContribution { kind; decoder; consumer }`
- **Summary**: Owner contribution installed into one host decoder map.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `AssetKind<P, K>` |
| `decoder` | yes | `AssetDecoder<P>` |
| `consumer` | yes | `string` |

### AssetDecoderContributionRef

- **Kind**: `interface`
- **Signature**: `interface AssetDecoderContributionRef { kind; decoder; consumer }`
- **Summary**: Erased view used when one realm stores contributions for heterogeneous kinds.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `{ readonly kind: string }` |
| `decoder` | yes | `AssetDecoder<unknown>` |
| `consumer` | yes | `string` |

### AssetDecoderInput

- **Kind**: `interface`
- **Signature**: `interface AssetDecoderInput { envelope; artifacts; signal }`

| Member | Required | Type |
|---|---|---|
| `envelope` | yes | `AssetEnvelopeV2<P>` |
| `artifacts` | yes | `AssetArtifactReader` |
| `signal` | yes | `AbortSignal` |

### AssetDecoderLease

- **Kind**: `interface`
- **Signature**: `interface AssetDecoderLease { kind; dispose }`
- **Summary**: Releasing a lease is intentionally idempotent and has one public action.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `dispose` | yes | `() => void` |

### AssetDecoderResult

- **Kind**: `type`
- **Signature**: `type AssetDecoderResult = Result<P, AssetLoadError>`

### AssetEnvelope

- **Kind**: `interface`
- **Signature**: `interface AssetEnvelope { guid; kind; name?; payload; refs? }`
- **Summary**: Self-contained asset envelope used from import through catalog loading.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `kind` | yes | `string` |
| `name` | no | `string` |
| `payload` | yes | `P` |
| `refs` | no | `readonly AssetRef[]` |

### AssetEnvelopeV2

- **Kind**: `interface`
- **Signature**: `interface AssetEnvelopeV2 { refs; artifacts }`
- **Summary**: The canonical verified asset envelope consumed by runtime decoders.

| Member | Required | Type |
|---|---|---|
| `refs` | yes | `readonly string[]` |
| `artifacts` | yes | `Readonly<Record<string, AssetRuntimeArtifactDescriptor>>` |

### AssetError

- **Kind**: `class`
- **Signature**: `class AssetError`
- **Summary**: Structured asset error -- four-field surface (`.code` / `.expected` / `.hint` / `.message`) structurally parallel to `@forgeax/engine-rhi` `RhiError` + `@forgeax/engine-remote` `InspectorError` + `Met

### AssetErrorCode

- **Kind**: `type`
- **Signature**: `type AssetErrorCode = keyof typeof assetErrorHints`
- **Summary**: Closed `AssetErrorCode` union — 23 members (D-P1 + feat-20260518 D-1 minor evolution + feat-20260520-skylight-ibl-cubemap 5 members + feat-20260523 mesh-upload-fix 1 member + feat-20260523-shader-temp

### AssetErrorDetail

- **Kind**: `type`
- **Signature**: `type AssetErrorDetail = | { readonly handle: number; readonly revision: number; readonly fields?: readonly string[] } | { readonly guid: string; readonly dependencyGuid: string; readonly expectedKind…`
- **Summary**: Discriminated detail union for AssetError, narrowed per AssetErrorCode.

### AssetErrorStage

- **Kind**: `type`
- **Signature**: `type AssetErrorStage = | 'author-validation' | 'external-declaration' | 'import' | 'native-cook' | 'ddc-validation' | 'runtime-parse' | 'editor-capability'`
- **Summary**: Ordered author-to-runtime stages used by structured recovery errors.

### AssetEvidence

- **Kind**: `interface`
- **Signature**: `interface AssetEvidence { guid; packageUrl?; cookReceiptUrl?; source?; cook; package?; artifacts; runtime }`
- **Summary**: Derived GUID evidence; use the closed states literally and follow error hints.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `packageUrl` | no | `string` |
| `cookReceiptUrl` | no | `string` |
| `source` | no | `SourceDeclarationEvidence` |
| `cook` | yes | `{ readonly status: CookStatus; readonly freshness: CookFreshness; readonly receipt?: CookReceipt; }` |
| `package` | no | `PackageVerificationEvidence` |
| `artifacts` | yes | `Readonly<Record<string, AssetEvidenceArtifact>>` |
| `runtime` | yes | `{ readonly status: RuntimeEvidenceStatus; }` |

### AssetEvidenceArtifact

- **Kind**: `interface`
- **Signature**: `interface AssetEvidenceArtifact { descriptor; verification }`
- **Summary**: Descriptor plus the explicit verification result for one package artifact.

| Member | Required | Type |
|---|---|---|
| `descriptor` | yes | `ArtifactDescriptor` |
| `verification` | yes | `ArtifactVerificationStatus` |

### AssetEvidenceError

- **Kind**: `interface`
- **Signature**: `interface AssetEvidenceError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `AssetEvidenceErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `AssetEvidenceErrorDetail` |

### AssetEvidenceErrorCode

- **Kind**: `type`
- **Signature**: `type AssetEvidenceErrorCode = keyof typeof ASSET_EVIDENCE_ERROR_HINTS`

### AssetEvidenceErrorDetail

- **Kind**: `type`
- **Signature**: `type AssetEvidenceErrorDetail = | { readonly capability: string; readonly stage: string } | { readonly guid: string; readonly observed: string; readonly expected: string }`

### AssetEvidenceInputs

- **Kind**: `interface`
- **Signature**: `interface AssetEvidenceInputs { guid; source?; sources?; locator?; locators?; receipt?; receipts?; packageVerification?, … (+4) }`
- **Summary**: Inputs accepted by the pure projector; producers supply facts, not inferred status.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `source` | no | `SourceDeclarationEvidence` |
| `sources` | no | `readonly SourceDeclarationEvidence[]` |
| `locator` | no | `AssetEvidenceLocator` |
| `locators` | no | `readonly AssetEvidenceLocator[]` |
| `receipt` | no | `CookReceipt` |
| `receipts` | no | `readonly CookReceipt[]` |
| `packageVerification` | no | `PackageVerificationEvidence` |
| `package` | no | `AssetEvidencePackageInput` |
| `artifacts` | no | `Readonly<Record<string, ArtifactDescriptor>>` |
| `artifactVerification` | no | `Readonly<Record<string, ArtifactVerificationStatus>>` |
| `runtime` | no | `{ readonly status: RuntimeEvidenceStatus }` |

### AssetEvidenceLocator

- **Kind**: `interface`
- **Signature**: `interface AssetEvidenceLocator { packageUrl; cookReceiptUrl? }`
- **Summary**: Catalog navigation only; the URLs locate evidence but do not prove readiness.

| Member | Required | Type |
|---|---|---|
| `packageUrl` | yes | `string` |
| `cookReceiptUrl` | no | `string` |

### AssetEvidencePackageInput

- **Kind**: `interface`
- **Signature**: `interface AssetEvidencePackageInput { guid; digest?; artifacts }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `digest` | no | `string` |
| `artifacts` | yes | `Readonly< Record< string, { readonly descriptor: ArtifactDescriptor; readonly verification?: Artifa…` |

### AssetEvidenceStatus

- **Kind**: `type`
- **Signature**: `type AssetEvidenceStatus = 'passed' | 'notChecked' | 'failed' | 'unknown'`

### AssetGuid

- **Kind**: `type`
- **Signature**: `type AssetGuid = Uint8Array & { readonly __guidBrand: 'AssetGuid' }`
- **Summary**: 16-byte UUID brand for disk-layer asset identification.

### AssetHandle

- **Kind**: `type`
- **Signature**: `type AssetHandle = number & { readonly __assetTarget: Target; readonly __assetPayload: Payload; }`
- **Summary**: A realm-local asset identity.

### AssetKind

- **Kind**: `interface`
- **Signature**: `interface AssetKind { kind; [assetKindPayload] }`
- **Summary**: A host kind token binds its payload type to both decoder installation and load.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `K` |
| `[assetKindPayload]` | yes | `(value: P) => P` |

### AssetKindPayload

- **Kind**: `type`
- **Signature**: `type AssetKindPayload = K extends AssetKind<infer P, string> ? P : never`

### AssetLoadError

- **Kind**: `type`
- **Signature**: `type AssetLoadError = | AssetLoadErrorBase<'asset-guid-invalid', { readonly guid: string }> | AssetLoadErrorBase< 'asset-kind-mismatch', { readonly guid: string; readonly expectedKind: string; readon…`

### AssetLoadErrorCode

- **Kind**: `type`
- **Signature**: `type AssetLoadErrorCode = | 'asset-guid-invalid' | 'asset-kind-mismatch' | 'asset-not-found' | 'asset-not-ready' | 'catalog-unavailable' | 'catalog-discontinuous' | 'asset-fetch-failed' | 'asset-inte…`

### AssetMaterialShaderRefBrokenDetail

- **Kind**: `interface`
- **Signature**: `interface AssetMaterialShaderRefBrokenDetail { code; materialAssetGuid; missingShaderId; materialShaderPath? }`
- **Summary**: Detail for `material-shader-ref-broken` — materialShader identifier (path or GUID) could not be resolved to a registered shader.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-shader-ref-broken'` |
| `materialAssetGuid` | yes | `string` |
| `missingShaderId` | yes | `string` |
| `materialShaderPath` | no | `string` |

### AssetMeshBinContractFacts

- **Kind**: `interface`
- **Signature**: `interface AssetMeshBinContractFacts { field?; attribute?; elementIndex?; expectedLength?; actualLength?; actualValue?; version?; projectionVersion?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `field` | no | `\| 'byteLength' \| 'version' \| 'projectionVersion' \| 'mask' \| 'stride' \| 'digest' \| 'vertexBytes' \| '…` |
| `attribute` | no | `keyof VertexAttributeMap` |
| `elementIndex` | no | `number` |
| `expectedLength` | no | `number` |
| `actualLength` | no | `number` |
| `actualValue` | no | `'nan' \| 'positive-infinity' \| 'negative-infinity'` |
| `version` | no | `number` |
| `projectionVersion` | no | `number` |
| `mask` | no | `number` |
| `digest` | no | `string` |
| `stride` | no | `number` |
| `vertexCount` | no | `number` |
| `vertexBytes` | no | `number` |
| `indexCount` | no | `number` |
| `indexWidth` | no | `number` |
| `indexBytes` | no | `number` |
| `jsonBytes` | no | `number` |
| `byteLength` | no | `number` |

### AssetMeshBinContractViolationDetail

- **Kind**: `interface`
- **Signature**: `interface AssetMeshBinContractViolationDetail { code; sourceKey; reason; expected; actual }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'mesh-bin-contract-violation'` |
| `sourceKey` | yes | `string` |
| `reason` | yes | `AssetMeshBinContractViolationReason` |
| `expected` | yes | `Readonly<AssetMeshBinContractFacts>` |
| `actual` | yes | `Readonly<AssetMeshBinContractFacts>` |

### AssetMeshBinContractViolationReason

- **Kind**: `type`
- **Signature**: `type AssetMeshBinContractViolationReason = | 'header-truncated' | 'version-unsupported' | 'header-invalid' | 'projection-mismatch' | 'payload-length-mismatch' | 'metadata-invalid' | 'attribute-invali…`
- **Summary**: Detail for `mesh-bin-contract-violation`.

### AssetPlacementCapability

- **Kind**: `type`
- **Signature**: `type AssetPlacementCapability = | { readonly operation: 'spawnEntity' } | { readonly operation: 'addSceneAssetToScene' } | { readonly operation: 'unavailable'; readonly reason: AssetAuthoringUnavaila…`
- **Summary**: Engine-facing operation shape exposed by a producer-owned catalog row.

### AssetPreparationContext

- **Kind**: `interface`
- **Signature**: `interface AssetPreparationContext { reference; read }`
- **Summary**: References visited by preparation become the accepted content's owned dependencies.

| Member | Required | Type |
|---|---|---|
| `reference` | yes | `(value: string \| AssetHandle<K>, kind: K) => Result<AssetHandle<K>, AssetError>` |
| `read` | yes | `(handle: AssetHandle<K, P>) => Result<P, AssetError>` |

### AssetPublicationEnvelope

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationEnvelope { schemaVersion; sourcePath; sourceRevision; generation; digest; outputSetDigest; outputs; receipt, … (+6) }`
- **Summary**: Engine-owned publication SSOT shared by pack, import, Catalog, and consumers.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'asset-publication/1'` |
| `sourcePath` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `generation` | yes | `number` |
| `digest` | yes | `string` |
| `outputSetDigest` | yes | `string` |
| `outputs` | yes | `readonly AssetPublicationOutput[]` |
| `receipt` | yes | `AssetPublicationReceipt` |
| `externalEvidence` | yes | `readonly AssetPublicationExternalEvidence[]` |
| `failureStage` | no | `AssetPublicationFailureStage` |
| `failure` | no | `AssetPublicationFailure` |
| `current` | no | `AssetPublicationLocator` |
| `lastKnownGood` | no | `AssetPublicationLocator` |
| `recovery` | no | `AssetPublicationRecovery` |

### AssetPublicationEvidenceUsage

- **Kind**: `type`
- **Signature**: `type AssetPublicationEvidenceUsage = 'reference' | 'content' | 'both'`
- **Summary**: Usage derived from producer refs and build-time content reads.

### AssetPublicationExternalEvidence

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationExternalEvidence { guid; usage; generation?; digest? }`
- **Summary**: One external dependency observed while publishing a source package.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `usage` | yes | `AssetPublicationEvidenceUsage` |
| `generation` | no | `number` |
| `digest` | no | `string` |

### AssetPublicationFailure

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationFailure { code; stage; sourcePath; sourceRevision?; generation?; outputGuid?; reason }`
- **Summary**: Machine-readable failure and recovery facts; messages are not a protocol.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `stage` | yes | `AssetPublicationFailureStage` |
| `sourcePath` | yes | `string` |
| `sourceRevision` | no | `string` |
| `generation` | no | `number` |
| `outputGuid` | no | `string` |
| `reason` | yes | `string` |

### AssetPublicationFailureStage

- **Kind**: `type`
- **Signature**: `type AssetPublicationFailureStage = | 'source' | 'output' | 'receipt' | 'route' | 'catalog' | 'cancelled'`

### assetPublicationGeneration

- **Kind**: `function`
- **Signature**: `(input: { readonly sourceRevision: string; readonly digest: string; readonly outputSetDigest: string; }) => number`
- **Summary**: Derive a stable positive generation from the accepted publication tuple.

### AssetPublicationInput

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationInput { sourcePath; sourceRevision; generation?; digest; packageUrl; inputFingerprint; outputs; externalEvidence }`

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `generation` | no | `number` |
| `digest` | yes | `string` |
| `packageUrl` | yes | `string` |
| `inputFingerprint` | yes | `string` |
| `outputs` | yes | `readonly AssetPublicationOutput[]` |
| `externalEvidence` | yes | `readonly AssetPublicationExternalEvidence[]` |

### AssetPublicationLocator

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationLocator { generation; digest; outputSetDigest; packageUrl; receiptKey }`
- **Summary**: Stable locator for current or last-known-good publication recovery.

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `digest` | yes | `string` |
| `outputSetDigest` | yes | `string` |
| `packageUrl` | yes | `string` |
| `receiptKey` | yes | `string` |

### AssetPublicationOutput

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationOutput { guid; sourceKey; kind; digest; refs }`
- **Summary**: One ordinary asset output in an atomic source-package publication.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `sourceKey` | yes | `string` |
| `kind` | yes | `string` |
| `digest` | yes | `string` |
| `refs` | yes | `readonly string[]` |

### assetPublicationOutputSetDigest

- **Kind**: `function`
- **Signature**: `(outputs: readonly AssetPublicationOutput[]) => string`

### AssetPublicationReceipt

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationReceipt { schemaVersion; sourcePath; sourceRevision; inputFingerprint; outputDigest; outputSetDigest; externalEvidence }`
- **Summary**: Receipt facts that prove the complete output set and dependency closure.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'asset-publication-receipt/1'` |
| `sourcePath` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `inputFingerprint` | yes | `string` |
| `outputDigest` | yes | `string` |
| `outputSetDigest` | yes | `string` |
| `externalEvidence` | yes | `readonly AssetPublicationExternalEvidence[]` |

### assetPublicationReceiptMatches

- **Kind**: `function`
- **Signature**: `(publication: AssetPublicationEnvelope) => boolean`
- **Summary**: Compare the receipt fields common to every publication reader.

### AssetPublicationRecovery

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationRecovery { retryable; preserveCurrent; useLastKnownGood; actions }`
- **Summary**: Actions a consumer can execute after a candidate publication is rejected.

| Member | Required | Type |
|---|---|---|
| `retryable` | yes | `boolean` |
| `preserveCurrent` | yes | `boolean` |
| `useLastKnownGood` | yes | `boolean` |
| `actions` | yes | `readonly string[]` |

### AssetPublicationTuple

- **Kind**: `interface`
- **Signature**: `interface AssetPublicationTuple { scopeId; generation; digest; outputSetDigest }`
- **Summary**: The publication identity shared by one Catalog row and one Pack envelope.

| Member | Required | Type |
|---|---|---|
| `scopeId` | yes | `string` |
| `generation` | yes | `number` |
| `digest` | yes | `string` |
| `outputSetDigest` | yes | `string` |

### AssetRef

- **Kind**: `type`
- **Signature**: `type AssetRef = [K] extends [never] ? LegacyAssetRef : LegacyAssetRef & { readonly kind: K; readonly sourceKey: string; }`

### AssetReferenceOwner

- **Kind**: `interface`
- **Signature**: `interface AssetReferenceOwner { identity; attach; read; validate; retain; release }`
- **Summary**: ECS holds references through this seam; asset payloads never enter its stores.

| Member | Required | Type |
|---|---|---|
| `identity` | yes | `string` |
| `attach` | yes | `(scope: object) => Result<void, AssetError>` |
| `read` | yes | `(handle: AssetHandle<K, P>) => Result<P, AssetError>` |
| `validate` | yes | `(handle: number, target?: string) => Result<void, AssetError>` |
| `retain` | yes | `(handle: number, target?: string) => Result<void, AssetError>` |
| `release` | yes | `(handle: number) => Result<void, AssetError>` |

### AssetRegistryAction

- **Kind**: `type`
- **Signature**: `type AssetRegistryAction = 'load' | 'snapshot' | 'subscribe' | 'installDecoder' | 'dispose'`

### AssetRelation

- **Kind**: `interface`
- **Signature**: `interface AssetRelation { from; to; type; policy?; provenance }`
- **Summary**: Structured graph edge emitted by a producer; consumers must preserve its fields.

| Member | Required | Type |
|---|---|---|
| `from` | yes | `AssetSubjectRef` |
| `to` | yes | `AssetSubjectRef` |
| `type` | yes | `AssetRelationType` |
| `policy` | no | `AssetRelationPolicy` |
| `provenance` | yes | `ProviderProvenance` |

### AssetRelationPolicy

- **Kind**: `interface`
- **Signature**: `interface AssetRelationPolicy { ownership?; lifecycle?; strength? }`

| Member | Required | Type |
|---|---|---|
| `ownership` | no | `'owned' \| 'shared'` |
| `lifecycle` | no | `'authored' \| 'derived'` |
| `strength` | no | `'required' \| 'optional'` |

### AssetRelationType

- **Kind**: `type`
- **Signature**: `type AssetRelationType = | 'references' | 'reads' | 'depends-on' | 'owns' | 'contains' | 'produces' | 'materialized-as' | (string & {})`

### AssetRuntimeApiGroups

- **Kind**: `interface`
- **Signature**: `interface AssetRuntimeApiGroups { registry; catalog; decoder; failure; observation }`
- **Summary**: Machine-readable grouping used by the root API manifest and static gates.

| Member | Required | Type |
|---|---|---|
| `registry` | yes | `'AssetRegistry'` |
| `catalog` | yes | `'CatalogSource'` |
| `decoder` | yes | `'AssetDecoder'` |
| `failure` | yes | `'AssetLoadError'` |
| `observation` | yes | `'AssetSnapshot'` |

### AssetRuntimeArtifactDescriptor

- **Kind**: `interface`
- **Signature**: `interface AssetRuntimeArtifactDescriptor { contentEncoding; byteLength; integrity }`
- **Summary**: Runtime validation requires every artifact integrity fact before decode.

| Member | Required | Type |
|---|---|---|
| `contentEncoding` | yes | `ContentEncoding` |
| `byteLength` | yes | `number` |
| `integrity` | yes | `Integrity` |

### AssetStageError

- **Kind**: `type`
- **Signature**: `type AssetStageError = | AuthorValidationError | ExternalDeclarationError | ImportStageError | NativeCookError | DdcValidationError | RuntimeParseError | EditorCapabilityError`

### AssetStageErrorBase

- **Kind**: `interface`
- **Signature**: `interface AssetStageErrorBase { stage; code; expected; hint; detail; recovery }`

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `S` |
| `code` | yes | `C` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `AssetStageErrorDetail` |
| `recovery` | yes | `AssetStageRecovery` |

### AssetStageErrorCode

- **Kind**: `type`
- **Signature**: `type AssetStageErrorCode = AssetStageError['code']`

### AssetStageErrorDetail

- **Kind**: `type`
- **Signature**: `type AssetStageErrorDetail = | { readonly authoringPath: string; readonly rule: string } | { readonly sourceKey: string; readonly sourceIndex?: number } | { readonly sourcePath: string; readonly impo…`

### AssetStageRecovery

- **Kind**: `interface`
- **Signature**: `interface AssetStageRecovery { action; command?; retryable }`
- **Summary**: AI-readable next action; it does not grant a cache or runtime write authority.

| Member | Required | Type |
|---|---|---|
| `action` | yes | `string` |
| `command` | no | `string` |
| `retryable` | yes | `boolean` |

### AssetSubjectRef

- **Kind**: `interface`
- **Signature**: `interface AssetSubjectRef { type; id }`
- **Summary**: Stable producer subject identity used by relations and diagnostics.

| Member | Required | Type |
|---|---|---|
| `type` | yes | `AssetSubjectType` |
| `id` | yes | `string` |

### AssetSubjectType

- **Kind**: `type`
- **Signature**: `type AssetSubjectType = 'asset' | 'package' | 'resource'`

### AssetTagMap

- **Kind**: `interface`
- **Signature**: `interface AssetTagMap { plugin; mesh; terrain; 'navigation-mesh'; texture; equirect; sampler; material, … (+15) }`
- **Summary**: Asset.kind tag map - 13-member closed map keying each Asset variant `kind` literal to its TS type name string literal (D-1 path (a)).

| Member | Required | Type |
|---|---|---|
| `plugin` | yes | `'PluginAsset'` |
| `mesh` | yes | `'MeshAsset'` |
| `terrain` | yes | `'TerrainAsset'` |
| `'navigation-mesh'` | yes | `'NavigationMeshAsset'` |
| `texture` | yes | `'TextureAsset'` |
| `equirect` | yes | `'EquirectAsset'` |
| `sampler` | yes | `'SamplerAsset'` |
| `material` | yes | `'MaterialAsset'` |
| `scene` | yes | `'SceneAsset'` |
| `audio` | yes | `'AudioClipAsset'` |
| `cloth` | yes | `'ClothAsset'` |
| `'soft-body'` | yes | `'SoftBodyAsset'` |
| `skin` | yes | `'SkinAsset'` |
| `skeleton` | yes | `'SkeletonAsset'` |
| `'animation-clip'` | yes | `'AnimationClip'` |
| `'animation-graph'` | yes | `'AnimationGraph'` |
| `font` | yes | `'FontAsset'` |
| `'render-pipeline'` | yes | `'RenderPipelineAsset'` |
| `tileset` | yes | `'TilesetAsset'` |
| `video` | yes | `'VideoAsset'` |
| `'particle-effect'` | yes | `'ParticleEffectAsset'` |
| `'subsurface-profile'` | yes | `'SubsurfaceProfileAsset'` |
| `'ies-profile'` | yes | `'IesProfileAsset'` |

### AssetTilesetRegionIndexOutOfRangeDetail

- **Kind**: `interface`
- **Signature**: `interface AssetTilesetRegionIndexOutOfRangeDetail { code; tilesetGuid; tileId; regionIndex; regionCount }`
- **Summary**: Detail for `tileset-region-index-out-of-range` (feat-20260608 M0 baseline rebuild).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'tileset-region-index-out-of-range'` |
| `tilesetGuid` | yes | `string` |
| `tileId` | yes | `number` |
| `regionIndex` | yes | `number` |
| `regionCount` | yes | `number` |

### AssetTilesetTileEntryMalformedDetail

- **Kind**: `interface`
- **Signature**: `interface AssetTilesetTileEntryMalformedDetail { code; field; scope?; tileEntryIndex?; tilesetGuid; expected?; hint? }`
- **Summary**: Detail for `tileset-tile-entry-malformed` (feat-20260608 M1 schema extension; plan-strategy §D-6).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'tileset-tile-entry-malformed'` |
| `field` | yes | `\| 'widthCells' \| 'heightCells' \| 'pivotX' \| 'pivotY' \| 'collider' \| 'atlases' \| 'atlasIndex'` |
| `scope` | no | `'tileset-asset' \| 'tile-entry'` |
| `tileEntryIndex` | no | `number` |
| `tilesetGuid` | yes | `string` |
| `expected` | no | `string` |
| `hint` | no | `string` |

### AUDIO_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"stream-failed" | "context-creation-failed" | "decode-failed" | "context-suspended" | "invalid-clip-handle" | "bus-not-found" | "control-failed", string>>`
- **Summary**: Per-code `.hint` string literals SSOT (plan-strategy D-7 lock-in).

### AudioBusNotFoundDetail

- **Kind**: `interface`
- **Signature**: `interface AudioBusNotFoundDetail { code; attemptedBus }`
- **Summary**: `bus-not-found` payload: carries the invalid bus name attempted.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'bus-not-found'` |
| `attemptedBus` | yes | `string` |

### AudioClipAsset

- **Kind**: `type`
- **Signature**: `type AudioClipAsset = { readonly kind: 'audio'; readonly sourceKey: string; readonly mediaType: `audio/${string}`; } & ( | { readonly bytes: Uint8Array; readonly stream?: never } | { readonly bytes?:…`

### AudioCtxCreationFailedDetail

- **Kind**: `interface`
- **Signature**: `interface AudioCtxCreationFailedDetail { code; reason }`
- **Summary**: `context-creation-failed` payload: carries the original error reason.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'context-creation-failed'` |
| `reason` | yes | `string` |

### AudioCtxSuspendedDetail

- **Kind**: `interface`
- **Signature**: `interface AudioCtxSuspendedDetail { code }`
- **Summary**: `context-suspended` payload: empty marker detail (no extra fields).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'context-suspended'` |

### AudioDecodeFailedDetail

- **Kind**: `interface`
- **Signature**: `interface AudioDecodeFailedDetail { code; reason }`
- **Summary**: `decode-failed` payload: carries the original decode error reason.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'decode-failed'` |
| `reason` | yes | `string` |

### AudioError

- **Kind**: `class`
- **Signature**: `class AudioError { fromDetail() }`
- **Summary**: Structured audio error -- four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `@forgeax/engine-types` `AssetError` + `ImageError` + `GltfError` same-shape errors 

### AudioErrorCode

- **Kind**: `type`
- **Signature**: `type AudioErrorCode = AudioErrorDetail['code']`
- **Summary**: Closed `AudioErrorCode` union (plan-strategy D-7; requirements S-8).

### AudioErrorDetail

- **Kind**: `type`
- **Signature**: `type AudioErrorDetail = | { readonly code: 'stream-failed'; readonly reason: | 'unsupported-format' | 'range-unsupported' | 'range-oversized' | 'integrity-failed' | 'network-failed' | 'budget-exceede…`
- **Summary**: Discriminated detail union for `AudioError`, narrowed per `AudioError.code`.

### AudioInvalidClipHandleDetail

- **Kind**: `interface`
- **Signature**: `interface AudioInvalidClipHandleDetail { code; clipHandleId }`
- **Summary**: `invalid-clip-handle` payload: carries the dangling handle identifier.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'invalid-clip-handle'` |
| `clipHandleId` | yes | `number` |

### AudioStreamManifest

- **Kind**: `interface`
- **Signature**: `interface AudioStreamManifest { format; sampleRate; channels; frames; dataOffset; chunkFrames; hashes }`
- **Summary**: Cooked PCM16 little-endian WAV window index.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'wav-pcm16/1'` |
| `sampleRate` | yes | `number` |
| `channels` | yes | `1 \| 2` |
| `frames` | yes | `number` |
| `dataOffset` | yes | `number` |
| `chunkFrames` | yes | `number` |
| `hashes` | yes | `readonly string[]` |

### authoringCapabilityForAssetKind

- **Kind**: `function`
- **Signature**: `(kind: string) => AssetAuthoringCapability`
- **Summary**: Built-in defaults for legacy rows that do not carry an explicit override.

### AuthorValidationError

- **Kind**: `type`
- **Signature**: `type AuthorValidationError = AssetStageErrorWithDetail< 'author-validation', 'author-validation-failed', Extract<AssetStageErrorDetail, { readonly authoringPath: string }> >`

### beginLoadSession

- **Kind**: `function`
- **Signature**: `(id: string, phases: readonly LoadPhaseDefinition[], options?: { readonly startedAt?: number; }) => void`
- **Summary**: Start measuring a load on this page.

### beginLoadTimeline

- **Kind**: `function`
- **Signature**: `(kind: Exclude<LoadTimelineKind, "mark">, name: string, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => (bytes?: number, endDetail?: Readonly<Record<string, LoadTimelineDetailValue>>) …`
- **Summary**: Start a span and return its completion.

### beginLoadWork

- **Kind**: `function`
- **Signature**: `(phase: string, item?: string) => () => void`
- **Summary**: Report one indeterminate unit of work and return its completion; calling the completion twice finishes once.

### BindGroupLayoutDescriptor

- **Kind**: `interface`
- **Signature**: `interface BindGroupLayoutDescriptor { label?; entries }`
- **Summary**: Bind group layout descriptor — shape-aligned with `Pick<GPUBindGroupLayoutDescriptor, 'entries' | 'label'>` (S-9 / AC-04).

| Member | Required | Type |
|---|---|---|
| `label` | no | `string \| undefined` |
| `entries` | yes | `readonly BindGroupLayoutEntry[]` |

### BindGroupLayoutEntry

- **Kind**: `interface`
- **Signature**: `interface BindGroupLayoutEntry { binding; visibility; buffer?; sampler?; texture?; storageTexture?; externalTexture? }`
- **Summary**: Single bind group layout entry — shape-aligned with `@webgpu/types.GPUBindGroupLayoutEntry`.

| Member | Required | Type |
|---|---|---|
| `binding` | yes | `GPUIndex32` |
| `visibility` | yes | `GPUShaderStageFlags` |
| `buffer` | no | `GPUBufferBindingLayout \| undefined` |
| `sampler` | no | `GPUSamplerBindingLayout \| undefined` |
| `texture` | no | `GPUTextureBindingLayout \| undefined` |
| `storageTexture` | no | `GPUStorageTextureBindingLayout \| undefined` |
| `externalTexture` | no | `GPUExternalTextureBindingLayout \| undefined` |

### bindLoadProgressScope

- **Kind**: `function`
- **Signature**: `(page: string) => void`
- **Summary**: Bind a Worker realm to its page; earlier work is posted on binding.

### BuiltinAssetKind

- **Kind**: `type`
- **Signature**: `type BuiltinAssetKind = Asset['kind']`
- **Summary**: The built-in kind vocabulary is derived from the authoritative Asset union.

### builtinAssetKinds

- **Kind**: `function`
- **Signature**: `() => readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton", "cloth", "soft-…`
- **Summary**: The ordered built-in vocabulary.

### BuiltinAssetKindToken

- **Kind**: `type`
- **Signature**: `type BuiltinAssetKindToken = AssetKind< BuiltinAssetPayload<K>, K >`

### BuiltinAssetPayload

- **Kind**: `type`
- **Signature**: `type BuiltinAssetPayload = Extract<Asset, { kind: K }>`

### ByteCache

- **Kind**: `interface`
- **Signature**: `interface ByteCache { get; put }`
- **Summary**: Build-only opaque byte store by string key (a host's derived data cache).

| Member | Required | Type |
|---|---|---|
| `get` | yes | `(key: string) => Uint8Array \| undefined` |
| `put` | yes | `(key: string, bytes: Uint8Array) => void` |

### canonicalizeSourceOverrides

- **Kind**: `function`
- **Signature**: `(value: unknown) => SourceOverrideMap | undefined`
- **Summary**: Canonicalize legacy/empty override maps without changing producer payloads.

### canonicalJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`
- **Summary**: Key-order independent POD spelling used by Catalog and fixed asset artifacts.

### CatalogDelta

- **Kind**: `interface`
- **Signature**: `interface CatalogDelta { scopeId?; generation?; added; changed; removed; topology?; authority?; diagnostics?, … (+1) }`
- **Summary**: A folded, neutral set of catalog-row changes keyed by stable GUID.

| Member | Required | Type |
|---|---|---|
| `scopeId` | no | `string` |
| `generation` | no | `number` |
| `added` | yes | `readonly CatalogEntry[]` |
| `changed` | yes | `readonly CatalogEntry[]` |
| `removed` | yes | `readonly CatalogEntry['guid'][]` |
| `topology` | no | `readonly TopologyDiff[]` |
| `authority` | no | `'authoritative' \| 'degraded'` |
| `diagnostics` | no | `readonly CatalogDiagnostic[]` |
| `revisions` | no | `CatalogRevisionWindow` |

### catalogDeltaDigest

- **Kind**: `function`
- **Signature**: `(delta: CatalogDelta) => string`

### CatalogDeltaValidationError

- **Kind**: `type`
- **Signature**: `type CatalogDeltaValidationError = ErrorFields< 'catalog-delta-invalid', { readonly field: string } >`

### CatalogDiagnostic

- **Kind**: `interface`
- **Signature**: `interface CatalogDiagnostic { cause?; code; severity; message?; subject?; expected?; actual?; hint?, … (+3) }`
- **Summary**: Machine-readable catalog problem; consumers branch on fields, never message text.

| Member | Required | Type |
|---|---|---|
| `cause` | no | `CatalogDiagnosticCause` |
| `code` | yes | `string` |
| `severity` | yes | `CatalogDiagnosticSeverity` |
| `message` | no | `string` |
| `subject` | no | `AssetSubjectRef` |
| `expected` | no | `string` |
| `actual` | no | `string` |
| `hint` | no | `string` |
| `authority` | no | `'producer' \| 'pack' \| 'catalog'` |
| `evidence` | no | `readonly AssetSubjectRef[]` |
| `recoveryIntents` | no | `readonly string[]` |

### CatalogDiagnosticCause

- **Kind**: `type`
- **Signature**: `type CatalogDiagnosticCause = | { readonly code?: string; readonly message?: string; readonly expected?: string; readonly actual?: string; readonly hint?: string; readonly path?: string; readonly det…`
- **Summary**: Bounded, JSON-safe producer failure evidence retained by the catalog transport.

### CatalogDiagnosticSeverity

- **Kind**: `type`
- **Signature**: `type CatalogDiagnosticSeverity = 'info' | 'warning' | 'blocking'`

### CatalogEntry

- **Kind**: `interface`
- **Signature**: `interface CatalogEntry { guid; packageUrl; kind; authoring?; sourcePath; packageId?; provenance?; revision?, … (+14) }`
- **Summary**: One stable row from a development or build catalog snapshot.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `packageUrl` | yes | `string` |
| `kind` | yes | `string` |
| `authoring` | no | `AssetAuthoringCapability` |
| `sourcePath` | yes | `string` |
| `packageId` | no | `string` |
| `provenance` | no | `ProviderProvenance` |
| `revision` | no | `ResourceRevision` |
| `sourceKey` | no | `string` |
| `sourceIndex` | no | `number` |
| `sourceOverrides` | no | `SourceOverrideMap` |
| `sourceOverrideDescriptors` | no | `readonly SourceOverrideDescriptor[]` |
| `relations` | no | `readonly AssetRelation[]` |
| `diagnostics` | no | `readonly CatalogDiagnostic[]` |
| `name` | no | `string` |
| `cookReceiptUrl` | no | `string` |
| `refs` | no | `readonly string[]` |
| `subject` | no | `CatalogSubject` |
| `execution` | no | `CookExecution` |
| `lifecycle` | no | `CatalogLifecycle` |
| `projection` | no | `CatalogProjection` |
| `publication` | no | `AssetPublicationEnvelope` |

### catalogEntryDigest

- **Kind**: `function`
- **Signature**: `(entry: CatalogEntry) => string`
- **Summary**: Canonical semantic identity for one Catalog row, independent of object key order.

### CatalogLifecycle

- **Kind**: `type`
- **Signature**: `type CatalogLifecycle = 'missing' | 'cooking' | 'current' | 'stale' | 'failed'`
- **Summary**: Derived lifecycle states exposed by the catalog.

### CatalogOperationDescriptor

- **Kind**: `interface`
- **Signature**: `interface CatalogOperationDescriptor { operation; enabled; reason? }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `CatalogOperationName` |
| `enabled` | yes | `boolean` |
| `reason` | no | `string` |

### CatalogOperationName

- **Kind**: `type`
- **Signature**: `type CatalogOperationName = | 'preview' | 'save' | 'rebuild' | 'sourceOverride' | 'instanceOverride' | 'promote'`

### CatalogOperations

- **Kind**: `type`
- **Signature**: `type CatalogOperations = Readonly<Record<CatalogOperationName, CatalogOperationDescriptor>>`

### catalogOperationsFor

- **Kind**: `function`
- **Signature**: `(input: CatalogProjectionInput) => CatalogOperations`
- **Summary**: Derive operation descriptors from catalog facts only.

### CatalogProjection

- **Kind**: `interface`
- **Signature**: `interface CatalogProjection { operations; lastKnownGood? }`
- **Summary**: The explicit three-axis projection consumed by AI-facing catalog clients.

| Member | Required | Type |
|---|---|---|
| `operations` | yes | `CatalogOperations` |
| `lastKnownGood` | no | `{ readonly packageUrl: string; readonly receiptUrl?: string; }` |

### CatalogProjectionInput

- **Kind**: `interface`
- **Signature**: `interface CatalogProjectionInput { subject; execution; lifecycle }`

| Member | Required | Type |
|---|---|---|
| `subject` | yes | `CatalogSubject` |
| `execution` | yes | `CookExecution` |
| `lifecycle` | yes | `CatalogLifecycle` |

### CatalogRevisionPoint

- **Kind**: `interface`
- **Signature**: `interface CatalogRevisionPoint { rootId; revision }`
- **Summary**: One producer revision point in a catalog continuity window.

| Member | Required | Type |
|---|---|---|
| `rootId` | yes | `string` |
| `revision` | yes | `number` |

### CatalogRevisionWindow

- **Kind**: `interface`
- **Signature**: `interface CatalogRevisionWindow { baseline; current }`
- **Summary**: Baseline/current revision sets used to reject stale or partial updates.

| Member | Required | Type |
|---|---|---|
| `baseline` | yes | `readonly CatalogRevisionPoint[]` |
| `current` | yes | `readonly CatalogRevisionPoint[]` |

### CatalogSubject

- **Kind**: `type`
- **Signature**: `type CatalogSubject = 'internal-asset' | 'imported-output'`
- **Summary**: The producer-owned subject behind a catalog row.

### checkCatalogRevisionContinuity

- **Kind**: `function`
- **Signature**: `(window: CatalogRevisionWindow, hasChanges: boolean) => CatalogDiagnostic | undefined`

### ClippingContractError

- **Kind**: `class`
- **Signature**: `class ClippingContractError`

### ClippingOptions

- **Kind**: `interface`
- **Signature**: `interface ClippingOptions { planes; intersection?; clipShadows?; caps? }`

| Member | Required | Type |
|---|---|---|
| `planes` | yes | `readonly ClippingPlane[]` |
| `intersection` | no | `boolean` |
| `clipShadows` | no | `boolean` |
| `caps` | no | `boolean` |

### ClippingPlane

- **Kind**: `type`
- **Signature**: `type ClippingPlane = readonly [x: number, y: number, z: number, constant: number]`
- **Summary**: World-space Hessian plane: dot(normal, position) + constant < 0 is clipped.

### ClothAsset

- **Kind**: `interface`
- **Signature**: `interface ClothAsset { kind; version; meshGuid; meshSignature; rest; triangles; bindings }`
- **Summary**: Single-layer triangular surface, baked in the display mesh's local space.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'cloth'` |
| `version` | yes | `1` |
| `meshGuid` | yes | `string` |
| `meshSignature` | yes | `string` |
| `rest` | yes | `readonly number[]` |
| `triangles` | yes | `readonly number[]` |
| `bindings` | yes | `readonly number[]` |

### collectLoadTimeline

- **Kind**: `function`
- **Signature**: `(options?: { readonly timeoutMs?: number; }) => Promise<LoadTimelineSnapshot>`
- **Summary**: Collect this page's live realms.

### CompactGBufferLayout

- **Kind**: `type`
- **Signature**: `type CompactGBufferLayout = typeof STANDARD_GBUFFER_COMPACT_LAYOUT`

### CompareFunction

- **Kind**: `type`
- **Signature**: `type CompareFunction = GPUCompareFunction`
- **Summary**: GPU compare function ('never' / 'less' / 'equal' / 'less-equal' / 'greater' / 'not-equal' / 'greater-equal' / 'always').

### compileMaterialColorProjection

- **Kind**: `function`
- **Signature**: `(parameters: readonly MaterialColorParameterSchema[], assetColorSpace?: MaterialColorSpace, overrides?: readonly MaterialColorParameterSchema[]) => (values: Readonly<Record<string, MaterialValue | nu…`
- **Summary**: Bind authored transfer functions to their declaration once.

### ComponentValuesMap

- **Kind**: `type`
- **Signature**: `type ComponentValuesMap = { readonly [componentName: string]: Readonly<Record<string, unknown>>; }`
- **Summary**: Open map shape from component name to the per-component value record authored on a `SceneEntity` (feat-20260514 w2).

### CompressedTextureFormat

- **Kind**: `type`
- **Signature**: `type CompressedTextureFormat = Extract< GPUTextureFormat, `bc${string}` | `etc2-${string}` | `eac-${string}` | `astc-${string}` >`

### ContentEncoding

- **Kind**: `type`
- **Signature**: `type ContentEncoding = 'identity' | 'zstd'`
- **Summary**: Pack v2 asset-local artifact contract.

### CookExecution

- **Kind**: `type`
- **Signature**: `type CookExecution = 'direct' | 'cooked'`
- **Summary**: Whether the runtime projection is validated directly or cooked.

### CookFreshness

- **Kind**: `type`
- **Signature**: `type CookFreshness = 'notApplicable' | 'current' | 'stale' | 'unknown'`

### CookOrigin

- **Kind**: `type`
- **Signature**: `type CookOrigin = 'authoredPack' | 'sourceMeta'`

### CookProduct

- **Kind**: `interface`
- **Signature**: `interface CookProduct { guid; payload; refs; artifacts; digest; receipt }`
- **Summary**: Shared completed output produced by every build-time asset producer.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `payload` | yes | `P` |
| `refs` | yes | `readonly string[]` |
| `artifacts` | yes | `Readonly<Record<string, ArtifactDescriptor>>` |
| `digest` | yes | `string` |
| `receipt` | yes | `CookReceipt` |

### CookReceipt

- **Kind**: `interface`
- **Signature**: `interface CookReceipt { guid; origin; status; inputFingerprint; outputDigest?; error? }`
- **Summary**: Producer-owned cook attempt; a receipt is evidence only for its own input fingerprint.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `origin` | yes | `CookOrigin` |
| `status` | yes | `CookReceiptStatus` |
| `inputFingerprint` | yes | `string` |
| `outputDigest` | no | `string` |
| `error` | no | `{ readonly code: string; readonly expected: string; readonly hint: string; readonly detail?: unknow…` |

### CookReceiptStatus

- **Kind**: `type`
- **Signature**: `type CookReceiptStatus = 'loading' | 'succeeded' | 'failed'`

### CookStatus

- **Kind**: `type`
- **Signature**: `type CookStatus = 'notRequired' | 'notCooked' | 'failed' | 'ready' | 'unknown'`

### countExtraUvSets

- **Kind**: `function`
- **Signature**: `(attrs: UvAttributeSource | undefined) => number`
- **Summary**: Extra UV sets beyond set 0 (= `countUvSets - 1`, floored at 0).

### countUvSets

- **Kind**: `function`
- **Signature**: `(attrs: UvAttributeSource | undefined) => number`
- **Summary**: Total number of UV sets present in an attribute map: the highest populated `uv`/`uv1..uv7` index + 1, or 0 when none are present.

### createAssetPublication

- **Kind**: `function`
- **Signature**: `(input: AssetPublicationInput) => AssetPublicationEnvelope`
- **Summary**: Build the complete producer-owned tuple after the package route is finalized.

### createMaterialError

- **Kind**: `function`
- **Signature**: `<C extends MaterialErrorCode>(code: C, detail: MaterialErrorDetailByCode[C], message?: string) => MaterialErrorFor<C>`

### createMeshMaterialSlotTable

- **Kind**: `function`
- **Signature**: `(prefix: string, source?: MeshMaterialSlotSource) => { slots: MeshMaterialSlotTopologyEntry[]; slotFor(materialIndex: number | null): number; }`
- **Summary**: Assign one stable slot per source material, in first-use order.

### createStandaloneRuntimeAssetBinding

- **Kind**: `function`
- **Signature**: `(gameId: string, scopeId?: string, basePath?: string) => RuntimeAssetBinding`

### CustomTextureMipPolicy

- **Kind**: `interface`
- **Signature**: `interface CustomTextureMipPolicy { kind; levelCount }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'custom'` |
| `levelCount` | yes | `number` |

### DdcValidationError

- **Kind**: `type`
- **Signature**: `type DdcValidationError = AssetStageErrorWithDetail< 'ddc-validation', 'ddc-validation-failed', Extract<AssetStageErrorDetail, { readonly observedDigest: string }> >`

### decodeBase64

- **Kind**: `function`
- **Signature**: `(text: string) => Uint8Array<ArrayBuffer>`
- **Summary**: Decode the standard alphabet with the same padding and whitespace rules as atob.

### DecodedImage

- **Kind**: `interface`
- **Signature**: `interface DecodedImage { bytes; width; height; mime; colorSpace; mipmap }`
- **Summary**: Decoded image POD (plan-strategy section 2.2 + section 3.3; AC-26).

| Member | Required | Type |
|---|---|---|
| `bytes` | yes | `Uint8Array` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `mime` | yes | `'image/jpeg' \| 'image/png' \| 'image/x-tga'` |
| `colorSpace` | yes | `ImageColorSpace` |
| `mipmap` | yes | `boolean` |

### DEFAULT_LOAD_PROGRESS_LABELS

- **Kind**: `const`
- **Signature**: `LoadProgressLabels & { readonly host: HostPageLabels; }`

### DEFAULT_SKIN_PROFILE

- **Kind**: `const`
- **Signature**: `SubsurfaceProfileAsset`

### derive

- **Kind**: `function`
- **Signature**: `(schema: readonly ParamSchemaEntry[], admittedReference?: readonly ParamSchemaEntry[]) => DeriveOutput`
- **Summary**: Deterministic derivation: paramSchema -> BGL entries + UBO byte layout + field maps.

### DerivedMaterialInterface

- **Kind**: `interface`
- **Signature**: `interface DerivedMaterialInterface { schemaVersion; group; visibility; bglEntries; uboLayout; numericMembers; coordinateRecords; resourceBindings, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-abi/1'` |
| `group` | yes | `number` |
| `visibility` | yes | `GPUShaderStageFlags` |
| `bglEntries` | yes | `readonly BindGroupLayoutEntry[]` |
| `uboLayout` | yes | `UboLayout` |
| `numericMembers` | yes | `readonly DerivedNumericMember[]` |
| `coordinateRecords` | yes | `readonly MaterialCoordinateRecordLayout[]` |
| `resourceBindings` | yes | `readonly MaterialResourceBindingLayout[]` |
| `totalBytes` | yes | `number` |
| `layoutIdentity` | yes | `string` |
| `parameterTypes` | yes | `ReadonlyMap<string, MaterialParamType>` |
| `textureFieldNames` | yes | `ReadonlySet<string>` |
| `samplerForTexture` | yes | `ReadonlyMap<string, string>` |
| `userRegionBindingEnd` | yes | `number` |
| `bindingSpans` | yes | `readonly MaterialBindingSpan[]` |
| `userRegion` | yes | `MaterialUserRegion` |

### DerivedNumericMember

- **Kind**: `interface`
- **Signature**: `interface DerivedNumericMember { alignment }`

| Member | Required | Type |
|---|---|---|
| `alignment` | yes | `number` |

### deriveMaterialDynamicInputLayout

- **Kind**: `function`
- **Signature**: `(schema: MaterialDynamicInputSchema) => Result<MaterialDynamicInputLayout, MaterialDynamicInputLayoutError>`
- **Summary**: Derive the one record layout used by the producer encoder and Surface accessor.

### deriveObserved

- **Kind**: `function`
- **Signature**: `(schema: readonly ParamSchemaEntry[], observer: ParamSchemaDeriveObserver, site: string) => DeriveOutput`
- **Summary**: Debug-only observation seam for runtime compatibility consumers.

### DeriveOutput

- **Kind**: `type`
- **Signature**: `type DeriveOutput = DerivedMaterialInterface`

### deriveStandardLayerPlan

- **Kind**: `function`
- **Signature**: `(parameters: readonly MaterialParameter[], passes?: readonly MaterialPass[], staticSwitches?: MaterialStaticSwitches) => StandardLayerPlan`
- **Summary**: Derive the transient layer and pass projection from one effective root contract.

### deriveTextureLayout

- **Kind**: `function`
- **Signature**: `(input: TextureLayoutInput) => Result<TextureLayout, TextureError>`
- **Summary**: Derive the canonical mip-major, image-major, row-major texture layout.

### describeLoadProgress

- **Kind**: `function`
- **Signature**: `(snapshot: LoadProgressSnapshot, labels?: LoadProgressLabels) => LoadProgressView`
- **Summary**: Plain-words view of a snapshot for a loading screen.

### DistanceFieldPolicy

- **Kind**: `type`
- **Signature**: `type DistanceFieldPolicy = | { readonly kind: 'signed-solid' | 'two-sided'; readonly errorBound: number } | { readonly kind: 'sampled-visibility'; readonly sourceDigest: string; readonly mostlyTwoSid…`

### DomainError

- **Kind**: `class`
- **Signature**: `class DomainError`
- **Summary**: Shared storage and message format for native errors with Engine recovery guidance.

### EditorCapabilityError

- **Kind**: `type`
- **Signature**: `type EditorCapabilityError = AssetStageErrorWithDetail< 'editor-capability', 'editor-capability-unavailable', Extract<AssetStageErrorDetail, { readonly capability: string }> >`

### encodeBase64

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => string`
- **Summary**: Encode the selected byte view as canonical RFC 4648 Base64, without DOM dependencies.

### endLoadSession

- **Kind**: `function`
- **Signature**: `(id: string) => void`
- **Summary**: Finish session `id`: overall progress becomes 1 and subscribers hear it at once.

### ENGINE_STARTUP_PHASES

- **Kind**: `const`
- **Signature**: `readonly LoadPhaseDefinition[]`
- **Summary**: Engine startup phases in work order, weighted by their usual share of a cold start.

### EngineMetrics

- **Kind**: `interface`
- **Signature**: `interface EngineMetrics { increment; snapshot; reset }`
- **Summary**: Per-Renderer metrics counter API.

| Member | Required | Type |
|---|---|---|
| `increment` | yes | `(name: string) => void` |
| `snapshot` | yes | `() => Readonly<Record<string, number>>` |
| `reset` | yes | `() => void` |

### EquirectAsset

- **Kind**: `interface`
- **Signature**: `interface EquirectAsset { kind; width; height; format; data; colorSpace }`
- **Summary**: Equirectangular environment-map asset POD shape -- a single 2D HDR image in latitude-longitude projection (feat-20260630-equirect-kind-internalized-ibl- declarative-skyligh M1, replacing the prior `Cu

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'equirect'` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `format` | yes | `GPUTextureFormat` |
| `data` | yes | `Uint8Array \| Uint8ClampedArray` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |

### err

- **Kind**: `function`
- **Signature**: `<E>(error: E) => ResultErr<E>`
- **Summary**: Construct a failure branch.

### ErrorFields

- **Kind**: `interface`
- **Signature**: `interface ErrorFields { code; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `C` |
| `detail` | yes | `D` |

### ErrorGuidance

- **Kind**: `interface`
- **Signature**: `interface ErrorGuidance { expected; hint }`

| Member | Required | Type |
|---|---|---|
| `expected` | yes | `string` |
| `hint` | yes | `string` |

### errorGuidanceTables

- **Kind**: `function`
- **Signature**: `<C extends string>(policy: Record<C, ErrorGuidance>, codes?: readonly C[]) => { expected: Readonly<Record<C, string>>; hints: Readonly<Record<C, string>>; }`
- **Summary**: The public tables keep the order and guidance of their owning error codes.

### EvalResultNotSerializableDetail

- **Kind**: `interface`
- **Signature**: `interface EvalResultNotSerializableDetail { code; shape }`
- **Summary**: `eval-result-not-serializable` discriminator variant.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'eval-result-not-serializable'` |
| `shape` | yes | `'bigint' \| 'cyclic-object' \| 'unsupported'` |

### ExternalDeclarationError

- **Kind**: `type`
- **Signature**: `type ExternalDeclarationError = AssetStageErrorWithDetail< 'external-declaration', 'external-declaration-invalid', Extract<AssetStageErrorDetail, { readonly sourceKey: string }> >`

### FieldBounds

- **Kind**: `type`
- **Signature**: `type FieldBounds = { readonly min: FieldVec3; readonly max: FieldVec3 }`

### FieldVec3

- **Kind**: `type`
- **Signature**: `type FieldVec3 = readonly [number, number, number]`

### FilterMode

- **Kind**: `type`
- **Signature**: `type FilterMode = GPUFilterMode`
- **Summary**: GPU filter mode ('nearest' / 'linear').

### findReferenceCycle

- **Kind**: `function`
- **Signature**: `<T>(roots: Iterable<T>, references: (id: T) => readonly T[] | ReadonlySet<T> | undefined) => T[] | undefined`
- **Summary**: First closed reference cycle in root and sibling order, including its repeated endpoint.

### findUndeclaredSampledTextures

- **Kind**: `function`
- **Signature**: `(wgslSource: string, schema: readonly ParamSchemaEntry[]) => readonly string[]`
- **Summary**: Detect user-region material textures a shader actually `textureSample`s but its paramSchema fails to declare as a texture entry.

### fnv1a32

- **Kind**: `function`
- **Signature**: `(values: Iterable<number>) => number`
- **Summary**: Non-cryptographic FNV-1a recurrence over numeric words (bytes are one case).

### fnv1aUtf16

- **Kind**: `function`
- **Signature**: `(value: string) => number`
- **Summary**: FNV-1a over JavaScript UTF-16 code units, not UTF-8 bytes or code points.

### FontAsset

- **Kind**: `interface`
- **Signature**: `interface FontAsset { kind; atlas; sampler; glyphs; common; notdef? }`
- **Summary**: Font metrics plus atlas/sampler dependencies.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'font'` |
| `atlas` | yes | `AssetGuid \| AssetHandle<'texture'>` |
| `sampler` | yes | `AssetGuid \| AssetHandle<'sampler'>` |
| `glyphs` | yes | `Record<number, GlyphMetric>` |
| `common` | yes | `{ readonly lineHeight: number; readonly base: number; readonly distanceRange: number; readonly pxRa…` |
| `notdef` | no | `GlyphMetric` |

### FontError

- **Kind**: `class`
- **Signature**: `class FontError`
- **Summary**: Structured font error — four-field surface (`.code` / `.expected` / `.hint` / `.message`) in the style of {@link AssetError}.

### FontErrorCode

- **Kind**: `type`
- **Signature**: `type FontErrorCode = | 'unsupported-font-format' | 'font-atlas-missing' | 'font-atlas-corrupted' | 'bake-failed'`
- **Summary**: Closed `FontErrorCode` union — build-time bake + load-time resolution errors (plan-strategy D-11).

### freezeJson

- **Kind**: `function`
- **Signature**: `<T extends object>(node: T) => T`
- **Summary**: Freezes a freshly owned plain JSON tree in place and returns it.

### GeneratedTextureDescriptor

- **Kind**: `interface`
- **Signature**: `interface GeneratedTextureDescriptor { shape; format; colorSpace; mipFilter?; mips }`

| Member | Required | Type |
|---|---|---|
| `shape` | yes | `TextureShape` |
| `format` | yes | `GPUTextureFormat` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mipFilter` | no | `GpuTextureMipFilter` |
| `mips` | yes | `Exclude<TextureMipPolicy, { readonly kind: 'packed' }> \| CustomTextureMipPolicy` |

### GeneratedTextureSource

- **Kind**: `interface`
- **Signature**: `interface GeneratedTextureSource { kind; generator; output }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'generated'` |
| `generator` | yes | `string` |
| `output` | yes | `string` |

### getAdmittedParamSchemaInterface

- **Kind**: `function`
- **Signature**: `(schema: readonly ParamSchemaEntry[]) => DerivedMaterialInterface | undefined`
- **Summary**: Read only an existing immutable admission; compatibility inputs remain unadmitted.

### GltfMaterialUvSetMissingDetail

- **Kind**: `interface`
- **Signature**: `interface GltfMaterialUvSetMissingDetail { material; primitive; slot; requestedSet; availableSets }`

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `primitive` | yes | `string` |
| `slot` | yes | `string` |
| `requestedSet` | yes | `number` |
| `availableSets` | yes | `readonly number[]` |

### GlyphMetric

- **Kind**: `interface`
- **Signature**: `interface GlyphMetric { advance; bearingX; bearingY; size; region }`
- **Summary**: Per-glyph metric layout — 1:1 mirror of BMFont char block fields (toolchain wiki §4).

| Member | Required | Type |
|---|---|---|
| `advance` | yes | `number` |
| `bearingX` | yes | `number` |
| `bearingY` | yes | `number` |
| `size` | yes | `{ readonly w: number; readonly h: number }` |
| `region` | yes | `{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; }` |

### GpuTextureAsset

- **Kind**: `interface`
- **Signature**: `interface GpuTextureAsset { kind; source }`
- **Summary**: GPU-only texture identity; pixels and mip levels belong to its consuming Renderer.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'gpu-texture'` |
| `source` | yes | `GeneratedTextureSource` |

### GpuTextureMipFilter

- **Kind**: `type`
- **Signature**: `type GpuTextureMipFilter = | 'box' | 'gaussian' | 'normal-roughness' | { readonly kind: 'sharpen'; readonly strength: number }`

### GuidString

- **Kind**: `type`
- **Signature**: `type GuidString = string`
- **Summary**: Canonical UUID text at serialized boundaries; AssetGuid remains a byte token.

### Handle

- **Kind**: `type`
- **Signature**: `type Handle = number & { readonly __handle: { readonly target: T; readonly mode: M }; }`
- **Summary**: Phantom-branded Handle: a `number` carrying two type tags.

### handleGeneration

- **Kind**: `function`
- **Signature**: `<T extends string, M extends "unique" | "shared">(h: Handle<T, M>) => number`
- **Summary**: Extract the generation (high 8 bits) from a branded Handle.

### handleSlot

- **Kind**: `function`
- **Signature**: `<T extends string, M extends "unique" | "shared">(h: Handle<T, M>) => number`
- **Summary**: Extract the slot (low 24 bits) from a branded Handle.

### hasErrorGuidance

- **Kind**: `function`
- **Signature**: `<T>(value: T) => value is T & ErrorGuidance & { readonly code: string; }`
- **Summary**: Native errors and transported records use the same three recovery fields.

### IES_PROFILE_BYTE_LENGTH

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Byte length required by one cooked IES profile.

### IES_PROFILE_BYTES_PER_SAMPLE

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: Bytes per little-endian float16 sample in a cooked IES profile.

### IES_PROFILE_HEIGHT

- **Kind**: `const`
- **Signature**: `128`
- **Summary**: Fixed polar samples in a cooked LM-63 Type C IES profile.

### IES_PROFILE_WIDTH

- **Kind**: `const`
- **Signature**: `256`
- **Summary**: Fixed azimuth samples in a cooked LM-63 Type C IES profile.

### IesProfileAsset

- **Kind**: `interface`
- **Signature**: `interface IesProfileAsset { kind; data }`
- **Summary**: Build-time cooked LM-63 Type C photometric profile.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'ies-profile'` |
| `data` | yes | `Uint8Array` |

### IMAGE_ERROR_EXPECTED

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof ImageErrorDetailByCode, string>>`

### IMAGE_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof ImageErrorDetailByCode, string>>`
- **Summary**: Per-code `.hint` string literals SSOT (plan-strategy section 2.3 / Tier 2 documentation).

### ImageColorSpace

- **Kind**: `type`
- **Signature**: `type ImageColorSpace = 'srgb' | 'linear'`
- **Summary**: Image color-space discriminator (plan-strategy section 2.5 D Open Q-4 (c)).

### imageError

- **Kind**: `function`
- **Signature**: `<C extends ImageErrorCode>(detail: ImageErrorDetailFor<C>, expected?: string) => ImageErrorFor<C>`
- **Summary**: Construct a structured image error while preserving its code/detail pair.

### ImageError

- **Kind**: `type`
- **Signature**: `type ImageError = { [C in ImageErrorCode]: ImageErrorFor<C>; }[ImageErrorCode]`

### ImageErrorCode

- **Kind**: `type`
- **Signature**: `type ImageErrorCode = keyof ImageErrorDetailByCode`

### ImageErrorDetail

- **Kind**: `type`
- **Signature**: `type ImageErrorDetail = { [C in ImageErrorCode]: ImageErrorDetailFor<C>; }[ImageErrorCode]`

### ImageErrorDetailFor

- **Kind**: `type`
- **Signature**: `type ImageErrorDetailFor = Readonly<{ code: C }> & ImageErrorDetailByCode[C]`
- **Summary**: Detail union projected from one code-to-payload map.

### ImageErrorFor

- **Kind**: `type`
- **Signature**: `type ImageErrorFor = Error & { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: ImageErrorDetailFor<C>; }`
- **Summary**: Correlated error envelope.

### ImageErrorImpl

- **Kind**: `class`
- **Signature**: `class ImageErrorImpl`
- **Summary**: Runtime implementation of the correlated `ImageErrorFor<C>` envelope.

### ImageMeta

- **Kind**: `interface`
- **Signature**: `interface ImageMeta { guid; colorSpace; mipmap; addressMode; filterMode; downscaleMaxDimension? }`
- **Summary**: Image importer settings POD (plan-strategy section 2.2 D-4 image disk schema; AC-26).

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `colorSpace` | yes | `ImageColorSpace` |
| `mipmap` | yes | `'auto' \| 'none'` |
| `addressMode` | yes | `'repeat' \| 'clamp-to-edge' \| 'mirror-repeat'` |
| `filterMode` | yes | `'nearest' \| 'linear'` |
| `downscaleMaxDimension` | no | `number` |

### ImageMetadata

- **Kind**: `interface`
- **Signature**: `interface ImageMetadata { kind; width?; height?; format; colorSpace; mipmap; compression?; compressionMode?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `width` | no | `number` |
| `height` | no | `number` |
| `format` | yes | `GPUTextureFormat` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mipmap` | yes | `boolean` |
| `compression` | no | `AssetCompression` |
| `compressionMode` | no | `'auto' \| 'etc1s' \| 'uastc' \| 'none'` |
| `downscaleMaxDimension` | no | `number` |

### ImmutableParamSchemaProjection

- **Kind**: `interface`
- **Signature**: `interface ImmutableParamSchemaProjection { ownerId; revision; schema; derivedInterface }`

| Member | Required | Type |
|---|---|---|
| `ownerId` | yes | `string` |
| `revision` | yes | `number` |
| `schema` | yes | `readonly ParamSchemaEntry[]` |
| `derivedInterface` | yes | `DerivedMaterialInterface` |

### IMPORT_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<ImportErrorCode, string>>`
- **Summary**: Per-code `.hint` string literals SSOT.

### ImportContext

- **Kind**: `interface`
- **Signature**: `interface ImportContext { source; readSource; readSibling; decodeImage; subAssets; importSettings; sourceOverrides? }`
- **Summary**: Capabilities + declarations the import runner wires into an {@link Importer.import} call.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string` |
| `readSource` | yes | `() => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `readSibling` | yes | `(uri: string) => Promise< \| { readonly ok: true; readonly value: Uint8Array …` |
| `decodeImage` | yes | `(bytes: Uint8Array, mimeType: 'image/png' \| 'image/jpeg' \| 'image/x-tga' \| 'imag…) => Promise< \| { readonly ok: true; readonly value: { readonly …` |
| `subAssets` | yes | `readonly ImportSubAsset[]` |
| `importSettings` | yes | `Readonly<Record<string, unknown>>` |
| `sourceOverrides` | no | `SourceOverrideMap` |

### ImportDiagnostic

- **Kind**: `interface`
- **Signature**: `interface ImportDiagnostic { code; severity; sourcePath; sourceRange; rule; expected; actual; hint, … (+1) }`
- **Summary**: Machine-readable provenance for one blocking or quality import finding.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `severity` | yes | `'error' \| 'warning'` |
| `sourcePath` | yes | `string` |
| `sourceRange` | yes | `ImportSourceRange` |
| `rule` | yes | `string` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |
| `hint` | yes | `string` |
| `relatedLocations` | no | `readonly ImportDiagnosticLocation[]` |

### ImportDiagnosticLocation

- **Kind**: `interface`
- **Signature**: `interface ImportDiagnosticLocation { sourcePath; sourceRange }`
- **Summary**: A related source location for a cross-file import diagnostic.

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `sourceRange` | yes | `ImportSourceRange` |

### ImportedArtifactBody

- **Kind**: `interface`
- **Signature**: `interface ImportedArtifactBody { delivery?; mediaType; assetCodec?; bytes }`
- **Summary**: Logical artifact content emitted by one imported asset.

| Member | Required | Type |
|---|---|---|
| `delivery` | no | `'stream'` |
| `mediaType` | yes | `string` |
| `assetCodec` | no | `AssetCodec` |
| `bytes` | yes | `Uint8Array` |

### ImportedAsset

- **Kind**: `interface`
- **Signature**: `interface ImportedAsset { refs; artifacts }`
- **Summary**: One asset produced by an {@link Importer}: the meta-declared `guid`, the in-memory `Asset` POD, and its outbound GUID cross-references (`refs`).

| Member | Required | Type |
|---|---|---|
| `refs` | yes | `readonly AssetRef[]` |
| `artifacts` | yes | `Readonly<Record<string, ImportedArtifactBody>>` |

### ImportedOutputDeclaration

- **Kind**: `interface`
- **Signature**: `interface ImportedOutputDeclaration { compatiblePreviousKinds? }`
- **Summary**: Canonical producer output declaration used for topology matching and recovery.

| Member | Required | Type |
|---|---|---|
| `compatiblePreviousKinds` | no | `readonly string[]` |

### Importer

- **Kind**: `interface`
- **Signature**: `interface Importer { key; import; capabilities?; finalize? }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `string` |
| `import` | yes | `(ctx: ImportContext) => Promise<any> \| any` |
| `capabilities` | no | `ImporterCapabilities` |
| `finalize` | no | `( product: ImportProduct<unknown>, options: ImportProductFinalizeOptions, ) => ImportProductFinaliz…` |

### ImporterCapabilities

- **Kind**: `interface`
- **Signature**: `interface ImporterCapabilities { parallelPreparation?; sourceFormats?; decodeImage?; catalog? }`
- **Summary**: Optional producer capability exposed to the generic import runner.

| Member | Required | Type |
|---|---|---|
| `parallelPreparation` | no | `true` |
| `sourceFormats` | no | `readonly { readonly extensions: readonly string[]; readonly kind: ImportSubAsset['kind']; readonly …` |
| `decodeImage` | no | `ImportContext['decodeImage']` |
| `catalog` | no | `{ readonly publish?: (input: { readonly importSettings: Readonly<Record<string, unknown>>; readonly…` |

### ImportError

- **Kind**: `class`
- **Signature**: `class ImportError { internal(), readFailed(), sourceDiagnostic() }`
- **Summary**: Structured import error — four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `PackError` / `AssetError` (charter P4 consistent abstraction).

### ImportErrorCode

- **Kind**: `type`
- **Signature**: `type ImportErrorCode = | SourceOverrideErrorCode | 'importer-not-registered' | 'source-read-failed' | 'import-produced-no-assets' | 'guid-mismatch' | 'mesh-material-slot-topology-change' | 'mesh-lod-…`
- **Summary**: Closed `ImportErrorCode` union for build-time import failures.

### ImportErrorDetail

- **Kind**: `type`
- **Signature**: `type ImportErrorDetail = | { readonly importer: string; readonly registeredImporters: readonly string[]; } | { readonly source: string; readonly reason: string; } | { readonly missingGuids: readonly …`
- **Summary**: Discriminated detail union for {@link ImportError} — narrowed per `ImportError.code`.

### ImportProduct

- **Kind**: `interface`
- **Signature**: `interface ImportProduct { assets; sourceDependencies }`
- **Summary**: Generic import output shared by every importer and transport.

| Member | Required | Type |
|---|---|---|
| `assets` | yes | `readonly ImportedAsset<P>[]` |
| `sourceDependencies` | yes | `readonly SourceDependency[]` |

### ImportProductFinalizeArtifact

- **Kind**: `interface`
- **Signature**: `interface ImportProductFinalizeArtifact { path; mimeType; bytes }`
- **Summary**: Build-time importer injected into the `ImporterRegistry`.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `mimeType` | yes | `string` |
| `bytes` | yes | `Uint8Array` |

### ImportProductFinalizeOptions

- **Kind**: `interface`
- **Signature**: `interface ImportProductFinalizeOptions { artifactUrl }`

| Member | Required | Type |
|---|---|---|
| `artifactUrl` | yes | `(artifact: ImportProductFinalizeArtifact) => string` |

### ImportProductFinalizeResult

- **Kind**: `type`
- **Signature**: `type ImportProductFinalizeResult = | { readonly ok: true; readonly value: { readonly asset: unknown; readonly artifacts: readonly { readonly path: string; readonly mimeType: string }[]; }; } | { read…`

### ImportResult

- **Kind**: `type`
- **Signature**: `type ImportResult = | { readonly ok: true; readonly value: ImportProduct<P> } | { readonly ok: false; readonly error: ImportError }`
- **Summary**: Structured result returned by an importer.

### ImportSourceRange

- **Kind**: `interface`
- **Signature**: `interface ImportSourceRange { start; end; line; column }`
- **Summary**: A source range shared by all import diagnostics.

| Member | Required | Type |
|---|---|---|
| `start` | yes | `number` |
| `end` | yes | `number` |
| `line` | yes | `number` |
| `column` | yes | `number` |

### ImportStageError

- **Kind**: `type`
- **Signature**: `type ImportStageError = AssetStageErrorWithDetail< 'import', 'import-failed', Extract<AssetStageErrorDetail, { readonly sourcePath: string }> >`

### ImportSubAsset

- **Kind**: `interface`
- **Signature**: `interface ImportSubAsset { guid; sourceIndex; sourceKey?; kind; name? }`
- **Summary**: One declared sub-asset entry the import runner hands to an {@link Importer.import} call — the meta-declared `guid` + its `sourceIndex` + `kind`.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `sourceIndex` | yes | `number` |
| `sourceKey` | no | `string` |
| `kind` | yes | `string` |
| `name` | no | `string` |

### ImportTransport

- **Kind**: `interface`
- **Signature**: `interface ImportTransport { fetchPack }`
- **Summary**: Interface slot for the M4 lazy-import transport (OOS-2).

| Member | Required | Type |
|---|---|---|
| `fetchPack` | yes | `(guid: string, scope?: Pick< RuntimeAssetBinding, 'scopeId' \| 'generation' \| 'st…) => Promise< { readonly ok: true; readonly entries?: readonly P…` |

### inferMaterialParameterKind

- **Kind**: `function`
- **Signature**: `(entry: ParamSchemaEntry) => MaterialParameterProjection["kind"]`

### InspectEntry

- **Kind**: `interface`
- **Signature**: `interface InspectEntry { guid; kind; name }`
- **Summary**: One row in the inspector's `assets[]` snapshot (JSON-RPC over WS).

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `kind` | yes | `string` |
| `name` | yes | `string` |

### InspectSnapshot

- **Kind**: `interface`
- **Signature**: `interface InspectSnapshot { assets }`
- **Summary**: Snapshot returned by `AssetRegistry.inspect()` -- the inspector root.

| Member | Required | Type |
|---|---|---|
| `assets` | yes | `ReadonlyArray<InspectEntry>` |

### Integrity

- **Kind**: `interface`
- **Signature**: `interface Integrity { algorithm; digest }`

| Member | Required | Type |
|---|---|---|
| `algorithm` | yes | `'sha256'` |
| `digest` | yes | `string` |

### isBuiltinAssetKind

- **Kind**: `function`
- **Signature**: `(kind: string) => kind is BuiltinAssetKind`
- **Summary**: Custom decoder payloads never select built-in admission by their optional kind field.

### isCatalogProjectionValid

- **Kind**: `function`
- **Signature**: `(input: CatalogProjection) => boolean`
- **Summary**: Reject impossible axis combinations before a catalog row is published.

### isCompressedFormat

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => format is CompressedTextureFormat`
- **Summary**: True iff `format` is a WebGPU block-compressed format.

### isCurrentOutputPostProcessAbi

- **Kind**: `function`
- **Signature**: `(abi: MaterialProgramAbi | undefined) => abi is MaterialProgramAbi`

### isDeepFrozenJson

- **Kind**: `function`
- **Signature**: `(value: object) => boolean`
- **Summary**: True when `value` is a deep-frozen plain JSON tree: every node is frozen, has the plain array or object prototype, and exposes only enumerable string-keyed data properties whose values are JSON primit

### isFiniteBounds3

- **Kind**: `function`
- **Signature**: `(bounds: ArrayLike<number> | undefined) => bounds is ArrayLike<number>`
- **Summary**: Finite, ordered XYZ bounds in the first six lanes; zero-volume boxes are valid.

### isGpuTextureAsset

- **Kind**: `function`
- **Signature**: `(asset: { readonly kind: string; }) => asset is GpuTextureAsset`

### isMaterialDeformationDeclaration

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialDeformationDeclaration`

### isMaterialDeformationProgramAbi

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialDeformationProgramAbi`

### isMaterialPhysicalContractError

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialPhysicalContractError | MaterialErrorFor<"material-physical-contract-invalid">`

### isMaterialPostProcessContract

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialPostProcessContract`

### isMaterialProgramAbi

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialProgramAbi`
- **Summary**: Runtime-safe boundary check for ABI facts carried by a cooked publication.

### isMaterialProgramBindingContract

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialProgramBindingContract`

### isMaterialProgramSystemInputs

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialProgramSystemInputs`

### isMaterialRootDomain

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialRootDomain`

### isMaterialStaticSwitches

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialStaticSwitches`
- **Summary**: Validate the closed author vocabulary at source and publication boundaries.

### isMaterialSurfaceAbiVersion

- **Kind**: `function`
- **Signature**: `(model: MaterialSurfaceModel, version: unknown) => boolean`
- **Summary**: Only the medium template publishes the extended v2 optical contract.

### isMaterialSurfaceDeclaration

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialSurfaceDeclaration`
- **Summary**: Runtime shape guard used by pack and catalog boundaries before projection.

### isMaterialSurfaceModel

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialSurfaceModel`

### isMaterialSurfaceProgramAbi

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is MaterialSurfaceProgramAbi`
- **Summary**: Validate the Surface model portion of a published material ABI.

### isMaterialTextureParameterType

- **Kind**: `function`
- **Signature**: `(type: unknown) => type is MaterialTextureParameterType`
- **Summary**: Narrow a parameter type to the texture family.

### isOpticalSurfaceModel

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is "single-layer-medium" | "single-layer-water"`
- **Summary**: Both optical models consume the renderer-owned paired scene/depth resources.

### isPostProcessBinding

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is "post-process" | "post-process-color"`

### isRetiredSlot

- **Kind**: `function`
- **Signature**: `(gen: number) => boolean`
- **Summary**: Retire-when-gen-exceeds-MAX_GEN semantic: returns `true` when gen has exceeded MAX_GEN (255), i.e.

### isShaderBuiltinRole

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ShaderBuiltinRole`

### isShaderCompilerProfile

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ShaderCompilerProfile`

### isShaderEntryPointReads

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is readonly ShaderEntryPointReads[]`

### isShaderProgramContract

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ShaderProgramContract`

### isShaderReflection

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ShaderReflection`

### isStandardRootModule

- **Kind**: `function`
- **Signature**: `(module: string) => boolean`
- **Summary**: Shared ownership predicate for Standard authoring and publication.

### isStripTopology

- **Kind**: `function`
- **Signature**: `(topology: PrimitiveTopology) => boolean`
- **Summary**: True for strip topologies: they need an index buffer and a pipeline `stripIndexFormat`.

### isTriangleTopology

- **Kind**: `function`
- **Signature**: `(topology: PrimitiveTopology) => boolean`
- **Summary**: True for topologies that rasterize filled triangles (shadow casting, picking, UV charts).

### isValidAssetGuidString

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is string`
- **Summary**: UUID dash-form spelling shared by authoring and runtime admission; case and version are unrestricted.

### KindChange

- **Kind**: `interface`
- **Signature**: `interface KindChange { guid; oldKind; newKind; sourceKey?; action }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `oldKind` | yes | `string` |
| `newKind` | yes | `string` |
| `sourceKey` | no | `string` |
| `action` | yes | `'remove-add' \| 'preserve-guid'` |

### KNOWN_PASS_KINDS

- **Kind**: `const`
- **Signature**: `readonly string[]`
- **Summary**: Engine-shipped pass kinds -- discoverable constant catalogue (D-10).

### linearChannelToSrgb

- **Kind**: `function`
- **Signature**: `(value: number) => number`
- **Summary**: IEC 61966-2-1 inverse transfer function.

### LOAD_PROGRESS_INTERVAL_MS

- **Kind**: `const`
- **Signature**: `100`
- **Summary**: Coalescing interval for Worker posts and page notifications.

### LOAD_TIMELINE_CAPACITY

- **Kind**: `const`
- **Signature**: `16384`
- **Summary**: Records per realm; a full-map game load records a few thousand.

### LoadPhaseDefinition

- **Kind**: `interface`
- **Signature**: `interface LoadPhaseDefinition { id; weight; bounded? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `weight` | yes | `number` |
| `bounded` | no | `boolean` |

### LoadPhaseProgress

- **Kind**: `interface`
- **Signature**: `interface LoadPhaseProgress { id; weight; state; done; total; bytes; totalBytes; item?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `weight` | yes | `number` |
| `state` | yes | `LoadPhaseState` |
| `done` | yes | `number` |
| `total` | yes | `number` |
| `bytes` | yes | `number` |
| `totalBytes` | yes | `number` |
| `item` | no | `string` |
| `fraction` | yes | `number` |

### LoadPhaseState

- **Kind**: `type`
- **Signature**: `type LoadPhaseState = 'pending' | 'active' | 'done'`

### LoadProgressLabelInput

- **Kind**: `type`
- **Signature**: `type LoadProgressLabelInput = Partial<Omit<LoadProgressLabels, 'phases'>> & { readonly phases?: Readonly<Record<string, string>>; }`

### LoadProgressLabels

- **Kind**: `interface`
- **Signature**: `interface LoadProgressLabels { lang; phases; loading; elapsed; slow; reload; host? }`
- **Summary**: Text shown for a snapshot.

| Member | Required | Type |
|---|---|---|
| `lang` | yes | `string` |
| `phases` | yes | `Readonly<Record<string, string>>` |
| `loading` | yes | `string` |
| `elapsed` | yes | `string` |
| `slow` | yes | `string` |
| `reload` | yes | `string` |
| `host` | no | `Partial<HostPageLabels>` |

### loadProgressScope

- **Kind**: `function`
- **Signature**: `() => string | undefined`
- **Summary**: Page identity a Worker realm needs to reach this page's progress model; a bound Worker returns its page so nested Workers report to the same page.

### LoadProgressSnapshot

- **Kind**: `interface`
- **Signature**: `interface LoadProgressSnapshot { session; startedAt; elapsedMs; finished; fraction; current?; phases }`

| Member | Required | Type |
|---|---|---|
| `session` | yes | `string` |
| `startedAt` | yes | `number` |
| `elapsedMs` | yes | `number` |
| `finished` | yes | `boolean` |
| `fraction` | yes | `number` |
| `current` | no | `string` |
| `phases` | yes | `readonly LoadPhaseProgress[]` |

### LoadProgressView

- **Kind**: `interface`
- **Signature**: `interface LoadProgressView { percent; activity; detail; elapsed }`

| Member | Required | Type |
|---|---|---|
| `percent` | yes | `number` |
| `activity` | yes | `string` |
| `detail` | yes | `string` |
| `elapsed` | yes | `string` |

### LoadTimelineDetailValue

- **Kind**: `type`
- **Signature**: `type LoadTimelineDetailValue = string | number | boolean | null`

### LoadTimelineInspection

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineInspection { collect; snapshot; mark }`
- **Summary**: `globalThis.__forgeaxLoadTimeline`, installed by each realm's first record.

| Member | Required | Type |
|---|---|---|
| `collect` | yes | `typeof collectLoadTimeline` |
| `snapshot` | yes | `typeof snapshotLoadTimeline` |
| `mark` | yes | `typeof markLoadTimeline` |

### LoadTimelineKind

- **Kind**: `type`
- **Signature**: `type LoadTimelineKind = | 'mark' | 'boot' | 'fetch' | 'decode' | 'shader' | 'pipeline' | 'frame'`
- **Summary**: Stable record categories.

### loadTimelineNow

- **Kind**: `const`
- **Signature**: `() => number`
- **Summary**: Current epoch-millisecond clock used by every record.

### LoadTimelineRealmSnapshot

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineRealmSnapshot { realm; timeOrigin; records; dropped }`

| Member | Required | Type |
|---|---|---|
| `realm` | yes | `string` |
| `timeOrigin` | yes | `number` |
| `records` | yes | `readonly LoadTimelineRecord[]` |
| `dropped` | yes | `number` |

### LoadTimelineRecord

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineRecord { kind; name; realm; start; end; bytes?; detail? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `LoadTimelineKind` |
| `name` | yes | `string` |
| `realm` | yes | `string` |
| `start` | yes | `number` |
| `end` | yes | `number` |
| `bytes` | no | `number` |
| `detail` | no | `Readonly<Record<string, LoadTimelineDetailValue>>` |

### LoadTimelineSnapshot

- **Kind**: `interface`
- **Signature**: `interface LoadTimelineSnapshot { version; timeOrigin; realms }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `timeOrigin` | yes | `number` |
| `realms` | yes | `readonly LoadTimelineRealmSnapshot[]` |

### LoadWork

- **Kind**: `interface`
- **Signature**: `interface LoadWork { done?; total?; bytes?; totalBytes?; item? }`
- **Summary**: Increments reported by one producer.

| Member | Required | Type |
|---|---|---|
| `done` | no | `number` |
| `total` | no | `number` |
| `bytes` | no | `number` |
| `totalBytes` | no | `number` |
| `item` | no | `string` |

### LocalEntityId

- **Kind**: `type`
- **Signature**: `type LocalEntityId = number & { readonly [LocalEntityIdBrand]: void }`
- **Summary**: Runtime SceneInstance slot brand (u32).

### lodScreenSize

- **Kind**: `function`
- **Signature**: `(input: LodScreenSizeInput) => number`
- **Summary**: The `MeshLodLevel.screenSize` at which a perspective view of vertical field of view `fovY` reaches a sphere of `radius` at `distance`: `radius / (distance * tan(fovY / 2))`.

### LodScreenSizeInput

- **Kind**: `interface`
- **Signature**: `interface LodScreenSizeInput { radius; distance; fovY }`

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `distance` | yes | `number` |
| `fovY` | yes | `number` |

### ManifestEntry

- **Kind**: `interface`
- **Signature**: `interface ManifestEntry { role?; identifier?; defines?; entryPoints?; reflection?; sourceDigest?; compilerProfile?; programContract?, … (+4) }`

| Member | Required | Type |
|---|---|---|
| `role` | no | `ShaderBuiltinRole` |
| `identifier` | no | `string` |
| `defines` | no | `Readonly<Record<string, boolean>>` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |
| `reflection` | no | `ShaderReflection` |
| `sourceDigest` | no | `string` |
| `compilerProfile` | no | `ShaderCompilerProfile` |
| `programContract` | no | `ShaderProgramContract` |
| `hash` | yes | `string` |
| `wgsl` | yes | `string` |
| `glsl` | yes | `string \| undefined` |
| `bindings` | yes | `string` |

### markLoadTimeline

- **Kind**: `function`
- **Signature**: `(name: string, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => void`
- **Summary**: Record an App- or Engine-defined instant such as `home-ready` or `map-ready`.

### MatchConflict

- **Kind**: `interface`
- **Signature**: `interface MatchConflict { reason; sourceKey?; previous; next }`

| Member | Required | Type |
|---|---|---|
| `reason` | yes | `TopologyConflictReason` |
| `sourceKey` | no | `string` |
| `previous` | yes | `readonly ImportedOutputDeclaration[]` |
| `next` | yes | `readonly ImportedOutputDeclaration[]` |

### MATERIAL_CHILD_FORBIDDEN_FIELDS

- **Kind**: `const`
- **Signature**: `readonly ["domain", "colorSpace", "passes", "parameters", "surface"]`

### MATERIAL_LIGHTING_INPUT_MODULE

- **Kind**: `const`
- **Signature**: `"forgeax_material::lighting_inputs"`
- **Summary**: Engine lighting follows the complete author-owned material binding region.

### MATERIAL_NUMERIC_LAYOUT

- **Kind**: `const`
- **Signature**: `{ readonly f32: { readonly wgslType: "f32"; readonly size: 4; readonly alignment: 4; }; readonly i32: { readonly wgslType: "i32"; readonly size: 4; readonly alignment: 4; }; readonly u32: { readonly …`
- **Summary**: Numeric material ABI shared by layout derivation, WGSL emission and reflection.

### MATERIAL_PARALLAX_HINTS

- **Kind**: `const`
- **Signature**: `{ readonly normalTexture: "parallax needs normalTexture; bumpTexture is ignored in parallax mode"; readonly metallicTexture: "parallax hosts its fragment height in the metallic pair; use packed metal…`
- **Summary**: Per-field hints for `material-parallax-contract-invalid`; the policy hint is the normal-map case.

### MATERIAL_PARAM_TYPES

- **Kind**: `const`
- **Signature**: `readonly ["f32", "i32", "u32", "vec2", "vec3", "vec4", "color", "texture2d", "texture2d_array", "texture3d", "texture_cube", "texture_depth_2d", "texture_cube_array", "texture_external", "sampler", "…`
- **Summary**: v2 material parameter type whitelist — 17 ordered literal tuple (D-7).

### MATERIAL_POST_PROCESS_COLOR_LAYOUT

- **Kind**: `const`
- **Signature**: `Readonly<{ entries: readonly ({ binding: 0; visibility: number; buffer: { type: "uniform"; minBindingSize?: undefined; }; texture?: undefined; } | { binding: 1; visibility: number; texture: { sampleT…`

### MATERIAL_POST_PROCESS_SCENE_INPUTS

- **Kind**: `const`
- **Signature**: `Readonly<{ view: 0; color: 1; depth: 2; passInputs: 3; }>`
- **Summary**: Group 1 retains the ordinary material schema; group 0 belongs to this pass.

### MATERIAL_POST_PROCESS_SCENE_LAYOUT

- **Kind**: `const`
- **Signature**: `Readonly<{ entries: readonly ({ binding: 0; visibility: number; buffer: { type: "uniform"; minBindingSize?: undefined; }; texture?: undefined; } | { binding: 1; visibility: number; texture: { sampleT…`

### MATERIAL_SCENE_ADDRESS_UNIT_BYTES

- **Kind**: `const`
- **Signature**: `16`

### MATERIAL_STATIC_SWITCH_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["textures", "normalMapping", "displacement", "clearcoat", "sheen", "anisotropy", "iridescence", "diffuseTransmission", "twoSidedFoliage", "cloth", "hair", "eye", "subsurface", "preintegrate…`
- **Summary**: Author choices select compiled material features; they never enter uniform values.

### MATERIAL_SURFACE_MODEL_PASSES

- **Kind**: `const`
- **Signature**: `Readonly<Record<"standard" | "single-layer-medium" | "single-layer-water", readonly MaterialSurfacePassKind[]>>`
- **Summary**: Ordered Surface passes each model's program publishes.

### MATERIAL_SURFACE_MODELS

- **Kind**: `const`
- **Signature**: `readonly ["standard", "single-layer-medium", "single-layer-water"]`
- **Summary**: Built-in Surface model templates.

### MATERIAL_TEXTURE_LAYOUT

- **Kind**: `const`
- **Signature**: `{ readonly texture2d: { readonly sampleType: "float"; readonly viewDimension: "2d"; readonly external: false; readonly wgslType: "texture_2d<f32>"; }; readonly texture2d_array: { readonly sampleType:…`
- **Summary**: Sampled texture ABI; sampler declarations are a separate parameter family.

### MATERIAL_TEXTURE_SLOTS

- **Kind**: `const`
- **Signature**: `readonly ["baseColorTexture", "normalTexture", "specularTintTexture", "metallicRoughnessTexture", "metallicTexture", "roughnessTexture", "alphaTexture", "emissiveTexture", "occlusionTexture"]`
- **Summary**: MaterialPod: pre-kind PBR material data IR shared across importers.

### MaterialAsset

- **Kind**: `type`
- **Signature**: `type MaterialAsset = MaterialRootAsset | MaterialChildAsset`
- **Summary**: One authored material subject.

### MaterialAssetContractError

- **Kind**: `class`
- **Signature**: `class MaterialAssetContractError`

### MaterialAuthoringErrorDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialAuthoringErrorDetail { code; owner; field; actual; action }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-authoring-field-forbidden'` |
| `owner` | yes | `'material-runtime' \| 'material-authoring'` |
| `field` | yes | `string` |
| `actual` | yes | `unknown` |
| `action` | yes | `'remove-field'` |

### MaterialBindingSpan

- **Kind**: `interface`
- **Signature**: `interface MaterialBindingSpan { group; binding; start; end }`

| Member | Required | Type |
|---|---|---|
| `group` | yes | `number` |
| `binding` | yes | `number` |
| `start` | yes | `number` |
| `end` | yes | `number` |

### MaterialChildAsset

- **Kind**: `interface`
- **Signature**: `interface MaterialChildAsset { domain?; subsurfaceProfile?; kind; parent; colorSpace?; passes?; parameters?; staticSwitches?, … (+3) }`
- **Summary**: Minimal parent-bearing material contract.

| Member | Required | Type |
|---|---|---|
| `domain` | no | `never` |
| `subsurfaceProfile` | no | `string` |
| `kind` | yes | `'material'` |
| `parent` | yes | `AssetGuid \| string` |
| `colorSpace` | no | `never` |
| `passes` | no | `never` |
| `parameters` | no | `never` |
| `staticSwitches` | no | `MaterialStaticSwitches` |
| `values` | no | `Readonly<Record<string, MaterialValue \| null>>` |
| `particleInputs` | no | `readonly MaterialParticleInput[]` |
| `surface` | no | `never` |

### MaterialChildContractError

- **Kind**: `class`
- **Signature**: `class MaterialChildContractError`
- **Summary**: Structured loading-boundary failure for a non-minimal derived material.

### MaterialChildForbiddenField

- **Kind**: `type`
- **Signature**: `type MaterialChildForbiddenField = (typeof MATERIAL_CHILD_FORBIDDEN_FIELDS)[number]`

### materialChildForbiddenFields

- **Kind**: `function`
- **Signature**: `(asset: MaterialAsset) => readonly MaterialChildForbiddenField[]`
- **Summary**: Return the root-owned fields that make a parent-bearing child invalid.

### MaterialColorOutput

- **Kind**: `interface`
- **Signature**: `interface MaterialColorOutput { name; format; blend?; writeMask? }`
- **Summary**: Ordered fragment outputs: array index is WGSL

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `format` | yes | `GPUTextureFormat` |
| `blend` | no | `GPUBlendState` |
| `writeMask` | no | `GPUColorWriteFlags` |

### MaterialColorParameterSchema

- **Kind**: `interface`
- **Signature**: `interface MaterialColorParameterSchema { name; type; colorSpace? }`
- **Summary**: Minimal schema shape needed to identify authored color values.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `string` |
| `colorSpace` | no | `MaterialColorSpace` |

### MaterialColorSpace

- **Kind**: `type`
- **Signature**: `type MaterialColorSpace = 'srgb' | 'linear'`
- **Summary**: Transfer function attached to an authored material color.

### MaterialCookProgramContext

- **Kind**: `type`
- **Signature**: `type MaterialCookProgramContext = MaterialCookRasterContext | MaterialCookRayContext`

### MaterialCookRasterContext

- **Kind**: `interface`
- **Signature**: `interface MaterialCookRasterContext { backend; capability; pipeline; visibleSurface?; viewClipping?; lodCoverage?; inlineReflection?; geometry, … (+4) }`
- **Summary**: Domain-owned inputs used to select a raster material program.

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `'webgpu' \| 'webgl2' \| 'wgpu-native'` |
| `capability` | yes | `\| 'storage-buffer-minimum' \| 'storage-buffer-projector' \| 'storage-buffer' \| 'storage-buffer-atmosp…` |
| `pipeline` | yes | `'forward' \| 'deferred'` |
| `visibleSurface` | no | `true` |
| `viewClipping` | no | `true` |
| `lodCoverage` | no | `true` |
| `inlineReflection` | no | `true` |
| `geometry` | yes | `'mesh' \| 'skinned' \| 'sprite' \| 'sprite-instances' \| 'terrain'` |
| `pass` | yes | `'forward' \| 'shadow' \| 'depth'` |
| `profile` | yes | `'forgeax-material-wgsl-v1'` |
| `toolchain` | yes | `'naga-oil'` |
| `instrumentation` | yes | `'none' \| 'validation'` |

### MaterialCookRayContext

- **Kind**: `type`
- **Signature**: `type MaterialCookRayContext = { readonly backend: 'webgpu' | 'wgpu-native'; readonly capability: 'storage-buffer'; readonly pipeline: 'ray'; readonly geometry: 'mesh'; readonly toolchain: 'naga-oil';…`
- **Summary**: The authored Surface evaluated at a ray hit or Card capture.

### MaterialCoordinateRecordLayout

- **Kind**: `interface`
- **Signature**: `interface MaterialCoordinateRecordLayout { parameter; offset; size; alignment; transformMember; metadataMember; rotationMember }`

| Member | Required | Type |
|---|---|---|
| `parameter` | yes | `string` |
| `offset` | yes | `number` |
| `size` | yes | `48` |
| `alignment` | yes | `16` |
| `transformMember` | yes | `string` |
| `metadataMember` | yes | `string` |
| `rotationMember` | yes | `string` |

### MaterialDeformationDeclaration

- **Kind**: `interface`
- **Signature**: `interface MaterialDeformationDeclaration { module; version; inputs }`
- **Summary**: Root-owned source and its immutable, versioned vertex contract.

| Member | Required | Type |
|---|---|---|
| `module` | yes | `string` |
| `version` | yes | `typeof WATER_DEFORMATION_VERSION` |
| `inputs` | yes | `readonly MaterialDynamicInputField[]` |

### MaterialDeformationProgramAbi

- **Kind**: `interface`
- **Signature**: `interface MaterialDeformationProgramAbi { inputLayout; inputLayoutHash; outputAbi; variants }`

| Member | Required | Type |
|---|---|---|
| `inputLayout` | yes | `MaterialDynamicInputLayout` |
| `inputLayoutHash` | yes | `string` |
| `outputAbi` | yes | `'WaterDeformationOutput'` |
| `variants` | yes | `readonly ['color', 'depth', 'shadow', 'velocity']` |

### MaterialDerivedInterfaceMismatchDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialDerivedInterfaceMismatchDetail { code; stage; material; layoutIdentity; expectedIdentity?; actualIdentity?; parameter?; action, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-derived-interface-mismatch'` |
| `stage` | yes | `'compile' \| 'cook' \| 'extract' \| 'record'` |
| `material` | yes | `string` |
| `layoutIdentity` | yes | `string` |
| `expectedIdentity` | no | `string` |
| `actualIdentity` | no | `string` |
| `parameter` | no | `string` |
| `action` | yes | `'recook'` |
| `pass` | no | `string` |
| `module` | no | `string` |
| `source` | no | `string` |
| `context` | no | `Readonly<Record<string, string>>` |
| `expected` | no | `MaterialInterfaceFacts` |
| `actual` | no | `MaterialInterfaceFacts` |

### MaterialDomain

- **Kind**: `type`
- **Signature**: `type MaterialDomain = 'surface' | 'decal' | 'volume' | 'post-process'`
- **Summary**: Root-owned material contract.

### MaterialDynamicFieldType

- **Kind**: `type`
- **Signature**: `type MaterialDynamicFieldType = keyof typeof FIELD_FACTS`
- **Summary**: POD scalar/vector shapes accepted by a read-only dynamic record.

### MaterialDynamicInputField

- **Kind**: `interface`
- **Signature**: `interface MaterialDynamicInputField { name; type }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `MaterialDynamicFieldType` |

### MaterialDynamicInputLayout

- **Kind**: `interface`
- **Signature**: `interface MaterialDynamicInputLayout { stride; fields; identity }`
- **Summary**: Compiler-derived record layout shared by CPU encoding and WGSL accessors.

| Member | Required | Type |
|---|---|---|
| `stride` | yes | `number` |
| `fields` | yes | `readonly MaterialDynamicInputLayoutField[]` |
| `identity` | yes | `string` |

### MaterialDynamicInputLayoutError

- **Kind**: `interface`
- **Signature**: `interface MaterialDynamicInputLayoutError { code; expected; hint; field?; actual? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `MaterialDynamicInputLayoutErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `field` | no | `string` |
| `actual` | no | `unknown` |

### MaterialDynamicInputLayoutErrorCode

- **Kind**: `type`
- **Signature**: `type MaterialDynamicInputLayoutErrorCode = | 'invalid-name' | 'duplicate-field' | 'invalid-field' | 'invalid-limit' | 'page-too-small'`

### MaterialDynamicInputLayoutField

- **Kind**: `interface`
- **Signature**: `interface MaterialDynamicInputLayoutField { offset; size; alignment }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `size` | yes | `number` |
| `alignment` | yes | `number` |

### MaterialDynamicInputSchema

- **Kind**: `interface`
- **Signature**: `interface MaterialDynamicInputSchema { name; fields; maxRecords; maxDomains; maxPageBytes; maxBindings; maxEventsPerSample }`
- **Summary**: Root-authored declaration for a bounded, read-only runtime record page.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `readonly MaterialDynamicInputField[]` |
| `maxRecords` | yes | `number` |
| `maxDomains` | yes | `number` |
| `maxPageBytes` | yes | `number` |
| `maxBindings` | yes | `number` |
| `maxEventsPerSample` | yes | `number` |

### MaterialError

- **Kind**: `type`
- **Signature**: `type MaterialError = { [C in MaterialErrorCode]: MaterialErrorFor<C>; }[MaterialErrorCode]`

### MaterialErrorCode

- **Kind**: `type`
- **Signature**: `type MaterialErrorCode = (typeof MATERIAL_ERROR_CODES)[number]`

### MaterialErrorDetail

- **Kind**: `type`
- **Signature**: `type MaterialErrorDetail = MaterialErrorDetailByCode[MaterialErrorCode]`

### MaterialErrorFor

- **Kind**: `type`
- **Signature**: `type MaterialErrorFor = { readonly code: C; readonly expected: string; readonly hint: string; readonly detail: MaterialErrorDetailByCode[C]; readonly message: string; }`

### MaterialGBufferLayout

- **Kind**: `type`
- **Signature**: `type MaterialGBufferLayout = typeof STANDARD_GBUFFER_V2_LAYOUT`

### MaterialGenerationVector

- **Kind**: `interface`
- **Signature**: `interface MaterialGenerationVector { dependencies }`

| Member | Required | Type |
|---|---|---|
| `dependencies` | yes | `Readonly<Record<string, number>>` |

### materialGuidText

- **Kind**: `function`
- **Signature**: `(value: string | Uint8Array) => string`

### MaterialLayerUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialLayerUnsupportedDetail { code; material; layer; parameters; program; path; reason }`
- **Summary**: A selected program silently cannot evaluate an authored layer.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-layer-unsupported'` |
| `material` | yes | `string` |
| `layer` | yes | `MaterialPhysicalLayer` |
| `parameters` | yes | `readonly string[]` |
| `program` | yes | `string` |
| `path` | yes | `'forward-and-deferred' \| 'deferred'` |
| `reason` | yes | `'layer-free-root' \| 'custom-data-owned-by-subsurface'` |

### materialLightingInputBindings

- **Kind**: `function`
- **Signature**: `(userRegionBindingEnd: number) => { readonly skySh: number; readonly irradianceSampler: number; readonly prefilterMap: number; readonly prefilterSampler: number; readonly brdfLut: number; readonly sk…`

### MaterialParallaxContractInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialParallaxContractInvalidDetail { code; material; parameter; field; action }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-parallax-contract-invalid'` |
| `material` | yes | `string` |
| `parameter` | yes | `'displacementMode'` |
| `field` | yes | `'normalTexture' \| 'metallicTexture'` |
| `action` | yes | `'provide-normal-texture' \| 'use-packed-metallic-roughness'` |

### MaterialParameter

- **Kind**: `interface`
- **Signature**: `interface MaterialParameter { name; type; colorSpace?; sampleType?; default?; optional? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `MaterialParameterType` |
| `colorSpace` | no | `MaterialColorSpace` |
| `sampleType` | no | `'float' \| 'unfilterable-float'` |
| `default` | no | `MaterialValue` |
| `optional` | no | `boolean` |

### MaterialParameterProjection

- **Kind**: `type`
- **Signature**: `type MaterialParameterProjection = | MaterialParameterNumericProjection | MaterialParameterTextureProjection | MaterialParameterResourceProjection`

### MaterialParameterResourceProjection

- **Kind**: `interface`
- **Signature**: `interface MaterialParameterResourceProjection { kind; name; type; resource; coordinates? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'sampler' \| 'storage-buffer'` |
| `name` | yes | `string` |
| `type` | yes | `'sampler' \| 'sampler_comparison' \| 'storage_buffer'` |
| `resource` | yes | `MaterialResourceBindingLayout` |
| `coordinates` | no | `never` |

### MaterialParameterTextureProjection

- **Kind**: `interface`
- **Signature**: `interface MaterialParameterTextureProjection { kind; name; type; coordinates; resource }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `name` | yes | `string` |
| `type` | yes | `TextureViewParamType` |
| `coordinates` | yes | `MaterialCoordinateRecordLayout` |
| `resource` | yes | `{ readonly parameter: string; readonly texture: MaterialResourceBindingLayout; readonly sampler: Ma…` |

### MaterialParameterType

- **Kind**: `type`
- **Signature**: `type MaterialParameterType = | 'bool' | 'f32' | 'i32' | 'u32' | 'vec2' | 'vec3' | 'vec4' | 'color' | MaterialTextureParameterType`

### MaterialParameterTypeUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialParameterTypeUnsupportedDetail { code; stage; material; parameter; type; action }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-parameter-type-unsupported'` |
| `stage` | yes | `'cook' \| 'runtime'` |
| `material` | yes | `string` |
| `parameter` | yes | `string` |
| `type` | yes | `string` |
| `action` | yes | `'use-supported-type'` |

### MaterialParamMissingRequiredDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialParamMissingRequiredDetail { code; paramName }`
- **Summary**: Detail for `material-param-missing-required` — material values miss a key that paramSchema declares without a default.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-param-missing-required'` |
| `paramName` | yes | `string` |

### MaterialParamType

- **Kind**: `type`
- **Signature**: `type MaterialParamType = | NumericParamType | TextureBindingParamType | StorageBindingParamType`
- **Summary**: Closed union of WGSL material-parameter type literals (17 members).

### MaterialParamTypeMismatchDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialParamTypeMismatchDetail { code; paramName; expectedType; actualValue }`
- **Summary**: Detail for `material-param-type-mismatch` — a material value does not match paramSchema expected type at runtime register.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-param-type-mismatch'` |
| `paramName` | yes | `string` |
| `expectedType` | yes | `string` |
| `actualValue` | yes | `unknown` |

### MaterialParamUnknownDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialParamUnknownDetail { code; paramName }`
- **Summary**: Detail for `material-param-unknown` — material values contain a key not in paramSchema.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-param-unknown'` |
| `paramName` | yes | `string` |

### MaterialParticleInput

- **Kind**: `interface`
- **Signature**: `interface MaterialParticleInput { name; type; visibility; lane }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `MaterialParticleInputType` |
| `visibility` | yes | `MaterialParticleInputVisibility` |
| `lane` | yes | `number` |

### MaterialParticleInputType

- **Kind**: `type`
- **Signature**: `type MaterialParticleInputType = 'f32' | 'vec2<f32>' | 'vec3<f32>' | 'vec4<f32>'`

### MaterialParticleInputVisibility

- **Kind**: `type`
- **Signature**: `type MaterialParticleInputVisibility = 'vertex' | 'fragment' | 'vertex-fragment'`

### MaterialPass

- **Kind**: `interface`
- **Signature**: `interface MaterialPass { name; program; outputs?; renderState? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `program` | yes | `MaterialProgram` |
| `outputs` | no | `readonly MaterialColorOutput[]` |
| `renderState` | no | `Readonly<Record<string, unknown>>` |

### materialPassLightMode

- **Kind**: `function`
- **Signature**: `(pass: Pick<MaterialPass, "renderState">) => string | undefined`

### MaterialPassList

- **Kind**: `type`
- **Signature**: `type MaterialPassList = readonly [MaterialPass, ...MaterialPass[]]`

### materialPassTags

- **Kind**: `function`
- **Signature**: `(pass: Pick<MaterialPass, "renderState">) => Readonly<Record<string, string>>`
- **Summary**: Pass tags are the explicit domain authority.

### MaterialPayloadBoundsDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialPayloadBoundsDetail { code; stage; material; layoutIdentity; slot; byteOffset; byteLength; payloadBytes, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-payload-bounds'` |
| `stage` | yes | `'compile' \| 'cook' \| 'extract' \| 'record'` |
| `material` | yes | `string` |
| `layoutIdentity` | yes | `string` |
| `slot` | yes | `string` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |
| `payloadBytes` | yes | `number` |
| `action` | yes | `'stop-draw'` |

### MaterialPhysicalContractError

- **Kind**: `class`
- **Signature**: `class MaterialPhysicalContractError`

### MaterialPhysicalContractInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialPhysicalContractInvalidDetail { code; material; layer; missing?; conflicting?; pass?; reason }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-physical-contract-invalid'` |
| `material` | yes | `string` |
| `layer` | yes | `MaterialPhysicalLayer` |
| `missing` | no | `readonly string[]` |
| `conflicting` | no | `readonly string[]` |
| `pass` | no | `string` |
| `reason` | yes | `'incomplete-layer' \| 'child-parameter' \| 'deferred-pass'` |

### materialPhysicalContractResult

- **Kind**: `function`
- **Signature**: `(detail: Omit<MaterialPhysicalContractInvalidDetail, "code">) => MaterialErrorFor<"material-physical-contract-invalid">`

### MaterialPhysicalLayer

- **Kind**: `type`
- **Signature**: `type MaterialPhysicalLayer = | 'clearcoat' | 'anisotropy' | 'sheen' | 'iridescence' | 'specular' | 'diffuseTransmission' | 'root'`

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

### MaterialPostProcessContract

- **Kind**: `interface`
- **Signature**: `interface MaterialPostProcessContract { placement; input; output }`

| Member | Required | Type |
|---|---|---|
| `placement` | yes | `'after-tonemap'` |
| `input` | yes | `'current-output'` |
| `output` | yes | `'current-output'` |

### MaterialProgram

- **Kind**: `interface`
- **Signature**: `interface MaterialProgram { gbuffer?; forwardFog?; bindings?; sceneDepth?; postProcess?; module; vertexEntry?; fragmentEntry?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `gbuffer` | no | `MaterialGBufferLayout` |
| `forwardFog` | no | `'height-vertex/1'` |
| `bindings` | no | `MaterialProgramBindingContract` |
| `sceneDepth` | no | `MaterialSceneDepth` |
| `postProcess` | no | `MaterialPostProcessContract` |
| `module` | yes | `string` |
| `vertexEntry` | no | `string` |
| `fragmentEntry` | no | `string` |
| `moduleSlots` | no | `Readonly<Record<string, string>>` |

### MaterialProgramAbi

- **Kind**: `interface`
- **Signature**: `interface MaterialProgramAbi { gbuffer?; compactGbuffer?; forwardFog?; positionBounds?; entryPoints?; bindings?; systemInputs?; sceneDepth?, … (+13) }`

| Member | Required | Type |
|---|---|---|
| `gbuffer` | no | `MaterialGBufferLayout` |
| `compactGbuffer` | no | `CompactGBufferLayout` |
| `forwardFog` | no | `'height-vertex/1'` |
| `positionBounds` | no | `'standard-input' \| 'standard-surface'` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |
| `bindings` | no | `MaterialProgramBindingContract` |
| `systemInputs` | no | `MaterialProgramSystemInputs` |
| `sceneDepth` | no | `MaterialSceneDepth` |
| `tangentFrame32` | no | `{ readonly directEntry: string; readonly sceneIndexEntry?: string; readonly vertexInputs: readonly …` |
| `postProcess` | no | `MaterialPostProcessContract` |
| `directEntry` | yes | `string` |
| `sceneIndexEntry` | no | `string` |
| `materialRow` | yes | `{ readonly byteLength: number; readonly addressUnitBytes?: typeof MATERIAL_SCENE_ADDRESS_UNIT_BYTES…` |
| `resourceSlots` | yes | `readonly MaterialProgramResourceSlot[]` |
| `uvSets` | yes | `readonly { readonly parameter: string; readonly set: number }[]` |
| `vertexInputs` | yes | `readonly MaterialProgramVertexInput[]` |
| `alphaMask` | yes | `{ readonly cutoff: string; readonly source: string }` |
| `reflection` | yes | `{ readonly layoutIdentity: string; readonly resourceSlots: readonly MaterialProgramResourceSlot[]; …` |
| `receiptIdentity` | yes | `string` |
| `generation` | yes | `number` |
| `surface` | no | `MaterialSurfaceProgramAbi` |

### MaterialProgramAddress

- **Kind**: `type`
- **Signature**: `type MaterialProgramAddress = 'direct' | 'scene-index'`

### MaterialProgramBindingContract

- **Kind**: `type`
- **Signature**: `type MaterialProgramBindingContract = (typeof BINDING_CONTRACTS)[number]`

### MaterialProgramResourceSlot

- **Kind**: `interface`
- **Signature**: `interface MaterialProgramResourceSlot { name; parameter; kind; group; binding }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `parameter` | yes | `string` |
| `kind` | yes | `MaterialResourceKind` |
| `group` | yes | `number` |
| `binding` | yes | `number` |

### MaterialProgramSystemInputs

- **Kind**: `interface`
- **Signature**: `interface MaterialProgramSystemInputs { water }`
- **Summary**: Compiler-certified engine resources, independent of Surface deformation.

| Member | Required | Type |
|---|---|---|
| `water` | yes | `'water-frame/3'` |

### materialProgramUsesSkin

- **Kind**: `function`
- **Signature**: `(abi: Pick<MaterialProgramAbi, "vertexInputs"> | undefined) => boolean`
- **Summary**: Skin capability derives from the admitted vertex contract, not a second flag.

### MaterialProgramVertexInput

- **Kind**: `interface`
- **Signature**: `interface MaterialProgramVertexInput { semantic; location; format }`

| Member | Required | Type |
|---|---|---|
| `semantic` | yes | `string` |
| `location` | yes | `number` |
| `format` | yes | `string` |

### MaterialRasterSourceInputs

- **Kind**: `interface`
- **Signature**: `interface MaterialRasterSourceInputs { modules; materials }`
- **Summary**: One source closure shared by all runtime selections for an authored material.

| Member | Required | Type |
|---|---|---|
| `modules` | yes | `MaterialSourcePublication` |
| `materials` | yes | `MaterialTable` |

### MaterialRasterSourceRecipe

- **Kind**: `interface`
- **Signature**: `interface MaterialRasterSourceRecipe { inputs; selection }`
- **Summary**: Device-independent program declaration carried by render publication.

| Member | Required | Type |
|---|---|---|
| `inputs` | yes | `MaterialRasterSourceInputs` |
| `selection` | yes | `MaterialRasterSourceSelection` |

### MaterialRasterSourceSelection

- **Kind**: `interface`
- **Signature**: `interface MaterialRasterSourceSelection { material; pass; context; address; artifactDigest; vertexColorAvailable? }`
- **Summary**: Exact producer-selected compilation input with the expected output identity.

| Member | Required | Type |
|---|---|---|
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `context` | yes | `MaterialCookRasterContext` |
| `address` | yes | `MaterialProgramAddress` |
| `artifactDigest` | yes | `string` |
| `vertexColorAvailable` | no | `boolean` |

### MaterialRenderState

- **Kind**: `interface`
- **Signature**: `interface MaterialRenderState { outputs?; cullMode?; depthCompare?; depthWriteEnabled?; colorWriteMask?; depthBias?; depthBiasSlopeScale?; depthBiasClamp?, … (+7) }`
- **Summary**: Material render-state POD interface — all fields optional (AC-03).

| Member | Required | Type |
|---|---|---|
| `outputs` | no | `readonly MaterialColorOutput[]` |
| `cullMode` | no | `'none' \| 'front' \| 'back'` |
| `depthCompare` | no | `GPUCompareFunction` |
| `depthWriteEnabled` | no | `boolean` |
| `colorWriteMask` | no | `GPUColorWriteFlags` |
| `depthBias` | no | `number` |
| `depthBiasSlopeScale` | no | `number` |
| `depthBiasClamp` | no | `number` |
| `blend` | no | `GPUBlendState` |
| `fog` | no | `boolean` |
| `alphaToCoverageEnabled` | no | `boolean` |
| `stencil` | no | `StencilFaceState` |
| `stencilReadMask` | no | `number` |
| `stencilWriteMask` | no | `number` |
| `frontFace` | no | `'ccw' \| 'cw'` |

### MaterialResourceBindingLayout

- **Kind**: `interface`
- **Signature**: `interface MaterialResourceBindingLayout { name; parameter?; kind; binding }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `parameter` | no | `string` |
| `kind` | yes | `MaterialResourceKind` |
| `binding` | yes | `number` |

### MaterialResourceKind

- **Kind**: `type`
- **Signature**: `type MaterialResourceKind = (typeof MATERIAL_RESOURCE_KINDS)[number]`

### MaterialRootAsset

- **Kind**: `interface`
- **Signature**: `interface MaterialRootAsset { domain?; subsurfaceProfile?; kind; colorSpace?; parent?; passes?; parameters?; staticSwitches?, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `domain` | no | `MaterialRootDomain` |
| `subsurfaceProfile` | no | `string` |
| `kind` | yes | `'material'` |
| `colorSpace` | no | `MaterialColorSpace` |
| `parent` | no | `never` |
| `passes` | no | `MaterialPassList` |
| `parameters` | no | `readonly MaterialParameter[]` |
| `staticSwitches` | no | `MaterialStaticSwitches` |
| `values` | no | `Readonly<Record<string, MaterialValue \| null>>` |
| `particleInputs` | no | `readonly MaterialParticleInput[]` |
| `surface` | no | `MaterialSurfaceDeclaration` |

### MaterialRootDomain

- **Kind**: `type`
- **Signature**: `type MaterialRootDomain = Exclude<MaterialDomain, 'volume'>`

### MaterialSceneDepth

- **Kind**: `type`
- **Signature**: `type MaterialSceneDepth = 'read-only' | 'before-pass'`

### MaterialSchemaMismatchDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialSchemaMismatchDetail { code; mismatchKind; materialShaderPath; expectedParam?; actualBinding?; actualCount?; maxAllowed?; expectedBytes?, … (+2) }`
- **Summary**: Detail for `material-schema-mismatch` — paramSchema vs BGL mismatch at build-time.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-schema-mismatch'` |
| `mismatchKind` | yes | `'schema-extra' \| 'shader-extra' \| 'type-mismatch' \| 'bg-overflow'` |
| `materialShaderPath` | yes | `string` |
| `expectedParam` | no | `string` |
| `actualBinding` | no | `number` |
| `actualCount` | no | `number` |
| `maxAllowed` | no | `number` |
| `expectedBytes` | no | `number` |
| `availableBytes` | no | `number` |
| `owner` | no | `string` |

### MaterialShaderBindingMismatchDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderBindingMismatchDetail { code; mismatchKind; materialShaderPath; expected; actual?; expectedParam }`
- **Summary**: Detail for `material-shader-binding-mismatch` — vite-plugin-shader build-time single-direction superset gate (feat-20260613-material-paramschema-driven- binding M2 / D-9 / D-10).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-shader-binding-mismatch'` |
| `mismatchKind` | yes | `'binding-missing' \| 'binding-type-mismatch'` |
| `materialShaderPath` | yes | `string` |
| `expected` | yes | `BindGroupLayoutEntry` |
| `actual` | no | `BindGroupLayoutEntry` |
| `expectedParam` | yes | `string` |

### MaterialShaderNotFoundDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialShaderNotFoundDetail { code; identifier; registeredShaderIds }`
- **Summary**: Detail for `material-shader-not-found` — ShaderRegistry lookup miss.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-shader-not-found'` |
| `identifier` | yes | `string` |
| `registeredShaderIds` | yes | `readonly string[]` |

### MaterialSourcePublication

- **Kind**: `interface`
- **Signature**: `interface MaterialSourcePublication { schemaVersion; modules }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'material-source-modules/1'` |
| `modules` | yes | `readonly ( \| { readonly kind: 'engine'; readonly module: string; readonly digest: string } \| { read…` |

### MaterialStaticSwitches

- **Kind**: `type`
- **Signature**: `type MaterialStaticSwitches = Readonly<Partial<Record<MaterialStaticSwitchName, boolean>>>`

### MaterialStaticSwitchName

- **Kind**: `type`
- **Signature**: `type MaterialStaticSwitchName = (typeof MATERIAL_STATIC_SWITCH_NAMES)[number]`

### MaterialSurfaceAbiMismatchDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialSurfaceAbiMismatchDetail { code; material; pass; source; slot; expected; actual; action }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-surface-abi-mismatch'` |
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `source` | yes | `string` |
| `slot` | yes | `'surface'` |
| `expected` | yes | `string` |
| `actual` | yes | `string` |
| `action` | yes | `'repair-surface-export'` |

### MaterialSurfaceDeclaration

- **Kind**: `interface`
- **Signature**: `interface MaterialSurfaceDeclaration { abiVersion?; model; module; dynamicInput?; deformation? }`
- **Summary**: Root-owned model selection and imported Surface module.

| Member | Required | Type |
|---|---|---|
| `abiVersion` | no | `1 \| 2` |
| `model` | yes | `MaterialSurfaceModel` |
| `module` | yes | `string` |
| `dynamicInput` | no | `MaterialDynamicInputSchema` |
| `deformation` | no | `MaterialDeformationDeclaration` |

### MaterialSurfaceForbiddenInterfaceDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialSurfaceForbiddenInterfaceDetail { code; material; pass; source; slot; interface; action }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-surface-forbidden-interface'` |
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `source` | yes | `string` |
| `slot` | yes | `'surface'` |
| `interface` | yes | `\| 'fragment-entry' \| 'vertex-entry' \| 'compute-entry' \| 'resource-binding' \| 'engine-entry' \| 'vert…` |
| `action` | yes | `'remove-forbidden-interface'` |

### MaterialSurfaceModel

- **Kind**: `type`
- **Signature**: `type MaterialSurfaceModel = (typeof MATERIAL_SURFACE_MODELS)[number]`

### MaterialSurfacePassKind

- **Kind**: `type`
- **Signature**: `type MaterialSurfacePassKind = | 'nearest-layer' | 'color' | 'depth' | 'visibility' | 'coverage' | 'depth-velocity' | 'forward-color' | 'forward-color-temporal' | 'forward-color-velocity' | 'deferred…`

### MaterialSurfaceProgramAbi

- **Kind**: `interface`
- **Signature**: `interface MaterialSurfaceProgramAbi { abiVersion?; model; module; inputAbi; outputAbi; passes; deformation?; dynamicInput? }`
- **Summary**: Producer-owned model facts shared by the direct and scene-index entries.

| Member | Required | Type |
|---|---|---|
| `abiVersion` | no | `1 \| 2` |
| `model` | yes | `MaterialSurfaceModel` |
| `module` | yes | `string` |
| `inputAbi` | yes | `string` |
| `outputAbi` | yes | `string` |
| `passes` | yes | `readonly MaterialSurfacePassKind[]` |
| `deformation` | no | `MaterialDeformationProgramAbi` |
| `dynamicInput` | no | `{ readonly layout: MaterialDynamicInputLayout; readonly group: number; readonly binding: number; re…` |

### MaterialSurfaceSlotMissingDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialSurfaceSlotMissingDetail { code; material; pass; source; slot; action }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-surface-slot-missing'` |
| `material` | yes | `string` |
| `pass` | yes | `string` |
| `source` | yes | `string` |
| `slot` | yes | `'surface'` |
| `action` | yes | `'add-surface-slot'` |

### MaterialTable

- **Kind**: `type`
- **Signature**: `type MaterialTable = Readonly<Record<string, MaterialAsset | SubsurfaceProfileAsset>>`

### MaterialTangentRequiredDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialTangentRequiredDetail { code; material; mesh; layer; uv; attributes; reason }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-tangent-required'` |
| `material` | yes | `string` |
| `mesh` | yes | `string` |
| `layer` | yes | `string` |
| `uv` | yes | `string` |
| `attributes` | yes | `readonly string[]` |
| `reason` | yes | `string` |

### MaterialTemplateSources

- **Kind**: `interface`
- **Signature**: `interface MaterialTemplateSources { engine; project }`
- **Summary**: Module identities and provenance retained for deferred shader selection.

| Member | Required | Type |
|---|---|---|
| `engine` | yes | `Readonly<Record<string, string>>` |
| `project` | yes | `Readonly<Record<string, string>>` |

### MaterialTextureBindingPod

- **Kind**: `interface`
- **Signature**: `interface MaterialTextureBindingPod { slot; textureIndex; texCoord? }`

| Member | Required | Type |
|---|---|---|
| `slot` | yes | `MaterialTextureSlot` |
| `textureIndex` | yes | `number` |
| `texCoord` | no | `number` |

### materialTextureBindingType

- **Kind**: `function`
- **Signature**: `(type: MaterialTextureParameterType) => (typeof TEXTURE_BINDING_TYPES)[MaterialTextureParameterType]`
- **Summary**: The derived binding type of one texture parameter.

### MaterialTextureCoordinateInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface MaterialTextureCoordinateInvalidDetail { code; stage; material; layoutIdentity; parameter; slot; reason; action }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'material-texture-coordinate-invalid'` |
| `stage` | yes | `'compile' \| 'cook' \| 'extract' \| 'record'` |
| `material` | yes | `string` |
| `layoutIdentity` | yes | `string` |
| `parameter` | yes | `string` |
| `slot` | yes | `string` |
| `reason` | yes | `'missing' \| 'non-finite' \| 'shape'` |
| `action` | yes | `'recook'` |

### MaterialTextureCoordinates

- **Kind**: `interface`
- **Signature**: `interface MaterialTextureCoordinates { set?; physicalUvScale?; transform? }`

| Member | Required | Type |
|---|---|---|
| `set` | no | `number` |
| `physicalUvScale` | no | `readonly [number, number]` |
| `transform` | no | `{ readonly offset?: readonly [number, number]; readonly scale?: readonly [number, number]; readonly…` |

### MaterialTextureParameterType

- **Kind**: `type`
- **Signature**: `type MaterialTextureParameterType = keyof typeof TEXTURE_BINDING_TYPES`

### MaterialTextureReference

- **Kind**: `type`
- **Signature**: `type MaterialTextureReference = | AssetGuid | AssetHandle<'texture' | 'gpu-texture' | 'video'> | string`

### MaterialTextureSlot

- **Kind**: `type`
- **Signature**: `type MaterialTextureSlot = (typeof MATERIAL_TEXTURE_SLOTS)[number]`

### MaterialTextureValue

- **Kind**: `type`
- **Signature**: `type MaterialTextureValue = { readonly sampler?: AssetGuid | AssetHandle<'sampler'> | string; readonly coordinates?: MaterialTextureCoordinates; readonly occlusionStrength?: number; } & ( | { readonl…`

### MaterialValue

- **Kind**: `type`
- **Signature**: `type MaterialValue = boolean | number | readonly number[] | string | MaterialTextureValue`

### materialValuesToLinearRuntime

- **Kind**: `function`
- **Signature**: `(values: Readonly<Record<string, MaterialValue | null>> | undefined, parameters: readonly MaterialColorParameterSchema[], assetColorSpace?: MaterialColorSpace, overrides?: readonly MaterialColorParam…`
- **Summary**: Project authored MaterialAsset values into a fresh runtime value map.

### MAX_CLIPPING_PLANES

- **Kind**: `const`
- **Signature**: `6`

### MAX_GEN

- **Kind**: `const`
- **Signature**: `255`
- **Summary**: Maximum generation value (2^8 - 1 = 255).

### MAX_SHADOW_CAPSULES_PER_SKELETON

- **Kind**: `const`
- **Signature**: `64`
- **Summary**: Upper bound on `SkeletonAsset.shadowCapsules` entries, checked at load.

### MAX_SLOT

- **Kind**: `const`
- **Signature**: `number`
- **Summary**: Maximum slot index (2^24 - 1 = 16_777_215).

### MESH_MATERIAL_SLOT_SOURCE_OVERRIDE_PAYLOAD_SCHEMA

- **Kind**: `const`
- **Signature**: `{ readonly type: "object"; readonly properties: { readonly materialSlots: { readonly type: "array"; readonly items: { readonly type: "object"; readonly properties: { readonly slotName: { readonly typ…`
- **Summary**: Shared payload contract explicitly published by Mesh-producing importers.

### MeshAsset

- **Kind**: `interface`
- **Signature**: `interface MeshAsset { kind; collision?; vertices; attributeStorage?; indices?; attributes; aabb?; submeshes, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'mesh'` |
| `collision` | no | `MeshCollision` |
| `vertices` | yes | `Float32Array` |
| `attributeStorage` | no | `'interleaved' \| 'static-streams' \| undefined` |
| `indices` | no | `Uint16Array \| Uint32Array` |
| `attributes` | yes | `VertexAttributeMap` |
| `aabb` | no | `Float32Array` |
| `submeshes` | yes | `readonly Submesh[]` |
| `cardLayout` | no | `MeshCardLayout` |
| `distanceField` | no | `MeshDistanceField & { readonly sectionSidedness: readonly (0 \| 1)[]; readonly artifact?: { readonly…` |
| `materialSlots` | yes | `readonly MeshMaterialSlot[]` |
| `lods` | no | `readonly MeshLodLevel[]` |
| `lodHysteresis` | no | `number` |
| `morphTargets` | no | `readonly MorphTarget[]` |
| `morphWeights` | no | `Float32Array` |

### MeshCardLayout

- **Kind**: `interface`
- **Signature**: `interface MeshCardLayout { meshDigest; bounds; cards; sidednessDigest; sampling }`

| Member | Required | Type |
|---|---|---|
| `meshDigest` | yes | `string` |
| `bounds` | yes | `{ readonly min: readonly [number, number, number]; readonly max: readonly [number, number, number];…` |
| `cards` | yes | `readonly MeshCardProjection[]` |
| `sidednessDigest` | yes | `string` |
| `sampling` | yes | `{ readonly resolution: number; readonly spacing: number; readonly rays: number; readonly surfels: n…` |

### MeshCardProjection

- **Kind**: `interface`
- **Signature**: `interface MeshCardProjection { origin; u; v; n; width; height; depth }`

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `readonly [number, number, number]` |
| `u` | yes | `readonly [number, number, number]` |
| `v` | yes | `readonly [number, number, number]` |
| `n` | yes | `readonly [number, number, number]` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `depth` | yes | `number` |

### MeshCollision

- **Kind**: `interface`
- **Signature**: `interface MeshCollision { positions; indices }`
- **Summary**: Static, welded collision geometry produced from the mesh's triangle sections.

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `indices` | yes | `Uint32Array` |

### MeshDistanceField

- **Kind**: `type`
- **Signature**: `type MeshDistanceField = MeshDistanceFieldData & ( | { readonly policy: Extract< DistanceFieldPolicy, { readonly kind: 'signed-solid' | 'two-sided' } >; readonly surface?: never; } | { readonly polic…`
- **Summary**: Sampled visibility requires the same canonical source surface as its samples.

### MeshDistanceFieldSurface

- **Kind**: `interface`
- **Signature**: `interface MeshDistanceFieldSurface { positions; indices; triangleSidedness; nodes; primitiveOrder }`
- **Summary**: Flat canonical source geometry and a complete derived BVH.

| Member | Required | Type |
|---|---|---|
| `positions` | yes | `Float32Array` |
| `indices` | yes | `Uint32Array` |
| `triangleSidedness` | yes | `Uint32Array` |
| `nodes` | yes | `Uint8Array` |
| `primitiveOrder` | yes | `Uint32Array` |

### MeshLodLevel

- **Kind**: `interface`
- **Signature**: `interface MeshLodLevel { mesh; screenSize }`
- **Summary**: One lower-detail geometry selected from a root MeshAsset.

| Member | Required | Type |
|---|---|---|
| `mesh` | yes | `AssetGuid \| AssetHandle<'mesh'>` |
| `screenSize` | yes | `number` |

### MeshMaterialSlot

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialSlot { slotName; sourceKey?; defaultMaterial? }`
- **Summary**: Mesh-owned default binding for one stable material slot.

| Member | Required | Type |
|---|---|---|
| `slotName` | yes | `string` |
| `sourceKey` | no | `string` |
| `defaultMaterial` | no | `AssetGuid \| AssetHandle<'material'>` |

### MeshMaterialSlotReconcileResult

- **Kind**: `type`
- **Signature**: `type MeshMaterialSlotReconcileResult = | { readonly ok: true; readonly slots: readonly MeshMaterialSlotTopologyEntry[]; readonly currentToStableSlot: readonly number[]; } | { readonly ok: false; read…`

### MeshMaterialSlotSource

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialSlotSource { guidByIndex?; nameByIndex?; sourceKeyByIndex? }`
- **Summary**: Source material facts shared by mesh and sidecar producers.

| Member | Required | Type |
|---|---|---|
| `guidByIndex` | no | `ReadonlyMap<number, string>` |
| `nameByIndex` | no | `ReadonlyMap<number, string>` |
| `sourceKeyByIndex` | no | `ReadonlyMap<number, string>` |

### MeshMaterialSlotTopologyChange

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialSlotTopologyChange { code; previousIndices; nextIndices; hint }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'mesh-material-slot-topology-change'` |
| `previousIndices` | yes | `readonly number[]` |
| `nextIndices` | yes | `readonly number[]` |
| `hint` | yes | `string` |

### MeshMaterialSlotTopologyEntry

- **Kind**: `interface`
- **Signature**: `interface MeshMaterialSlotTopologyEntry { slotName; sourceKey?; defaultMaterialGuid?; tombstone? }`
- **Summary**: JSON-safe producer topology persisted beside an imported Mesh output.

| Member | Required | Type |
|---|---|---|
| `slotName` | yes | `string` |
| `sourceKey` | no | `string` |
| `defaultMaterialGuid` | no | `string` |
| `tombstone` | no | `true` |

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

### MetricError

- **Kind**: `type`
- **Signature**: `type MetricError = | (MetricErrorBase & { readonly code: | 'metric-not-declared' | 'metric-kind-unknown' | 'metric-status-not-ok' | 'metric-schema-malformed'; readonly detail?: MetricLegacyDetail | u…`
- **Summary**: Structural shape of a forgeax metric error (feat-20260512 T-002).

### MetricErrorCode

- **Kind**: `type`
- **Signature**: `type MetricErrorCode = MetricError['code']`
- **Summary**: Closed `MetricErrorCode` union — 4 members (M1 T-001 elevation of the pre-existing 4 `.mjs` producer literals to a TS alias; research Finding 9 §6 g9 checklist item 1).

### MetricErrorDetail

- **Kind**: `type`
- **Signature**: `type MetricErrorDetail = NonNullable<MetricError['detail']>`
- **Summary**: Non-optional detail projection carried by `MetricError`.

### MetricLegacyDetail

- **Kind**: `interface`
- **Signature**: `interface MetricLegacyDetail { stage? }`
- **Summary**: Per-code detail shape for the four legacy `MetricErrorCode` members (`'metric-not-declared'` / `'metric-kind-unknown'` / `'metric-status-not-ok'` / `'metric-schema-malformed'`).

| Member | Required | Type |
|---|---|---|
| `stage` | no | `undefined` |

### mipDimension

- **Kind**: `function`
- **Signature**: `(size: number, level: number) => number`
- **Summary**: One mip axis, without signed 32-bit coercion or wrapped shift counts.

### MorphTarget

- **Kind**: `interface`
- **Signature**: `interface MorphTarget { position?; normal?; tangent? }`

| Member | Required | Type |
|---|---|---|
| `position` | no | `Float32Array` |
| `normal` | no | `Float32Array` |
| `tangent` | no | `Float32Array` |

### NativeCookError

- **Kind**: `type`
- **Signature**: `type NativeCookError = AssetStageErrorWithDetail< 'native-cook', 'native-cook-failed', Extract<AssetStageErrorDetail, { readonly guid: string; readonly producer: string }> >`

### NavigationBakeSettings

- **Kind**: `interface`
- **Signature**: `interface NavigationBakeSettings { radius; height; maxSlopeDeg; maxStep; cellSize; cellHeight }`
- **Summary**: Metres, Y-up, finite ground agents.

| Member | Required | Type |
|---|---|---|
| `radius` | yes | `number` |
| `height` | yes | `number` |
| `maxSlopeDeg` | yes | `number` |
| `maxStep` | yes | `number` |
| `cellSize` | yes | `number` |
| `cellHeight` | yes | `number` |

### NavigationMeshAsset

- **Kind**: `interface`
- **Signature**: `interface NavigationMeshAsset { kind; version; sourceDigest; settings; vertices; polygons }`
- **Summary**: Compiler-free, portable convex polygons in world coordinates.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'navigation-mesh'` |
| `version` | yes | `'recast-poly/1'` |
| `sourceDigest` | yes | `string` |
| `settings` | yes | `NavigationBakeSettings` |
| `vertices` | yes | `readonly number[]` |
| `polygons` | yes | `readonly (readonly number[])[]` |

### normalizeClippingPlanes

- **Kind**: `function`
- **Signature**: `(planes: readonly ClippingPlane[]) => readonly ClippingPlane[]`
- **Summary**: Detach and normalize coefficients together, preserving the signed half-space.

### NumericParamSchemaEntry

- **Kind**: `interface`
- **Signature**: `interface NumericParamSchemaEntry { name; type; colorSpace?; default? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `NumericParamType` |
| `colorSpace` | no | `'srgb' \| 'linear'` |
| `default` | no | `number \| readonly number[]` |

### NumericParamType

- **Kind**: `type`
- **Signature**: `type NumericParamType = 'f32' | 'i32' | 'u32' | 'vec2' | 'vec3' | 'vec4' | 'color'`
- **Summary**: 7 numeric WGSL types — std140-packed into one merged UBO entry (D-3).

### numMipLevels

- **Kind**: `function`
- **Signature**: `(size: { readonly width: number; readonly height: number; }, depth?: number) => number`
- **Summary**: Full mip chain for an admitted extent; array layer counts never enter the calculation.

### ok

- **Kind**: `function`
- **Signature**: `<T>(value: T) => ResultOk<T>`
- **Summary**: Construct a success branch.

### pack

- **Kind**: `function`
- **Signature**: `(slot: number, gen: number) => number`
- **Summary**: Pack (slot, gen) into a u32 handle.

### PACK_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `{ readonly 'pack-module-not-found': "correct the import relative to detail.sourcePath, or install the named package in the project, then rebuild"; readonly 'pack-malformed-meta': "repair detail.path …`
- **Summary**: Per-code .hint string literals SSOT.

### Package

- **Kind**: `interface`
- **Signature**: `interface Package { path; assetGuids; assetCount }`
- **Summary**: Runtime view of one import-source package -- the grouping unit for the two-segment asset identity (`<packagePath>.<name>`).

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `assetGuids` | yes | `ReadonlySet<string>` |
| `assetCount` | yes | `number` |

### PackageFetcher

- **Kind**: `type`
- **Signature**: `type PackageFetcher = (url: string, init?: PackageRequest) => Promise<PackageResponse>`
- **Summary**: Browser fetch satisfies this contract; native hosts need no DOM Request/Response objects.

### PackageRequest

- **Kind**: `interface`
- **Signature**: `interface PackageRequest { method?; signal?; cache?; headers? }`
- **Summary**: Resource options shared by DOM and native hosts.

| Member | Required | Type |
|---|---|---|
| `method` | no | `string` |
| `signal` | no | `AbortSignal \| null` |
| `cache` | no | `'default' \| 'reload' \| 'no-store'` |
| `headers` | no | `Readonly<Record<string, string>>` |

### PackageResponse

- **Kind**: `interface`
- **Signature**: `interface PackageResponse { ok; status; bodyUsed?; body?; arrayBuffer; json; text; headers }`
- **Summary**: The response operations consumed by Catalog, Pack and binary asset readers.

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `boolean` |
| `status` | yes | `number` |
| `bodyUsed` | no | `boolean` |
| `body` | no | `{ cancel(): Promise<void> } \| null` |
| `arrayBuffer` | yes | `() => Promise<ArrayBuffer>` |
| `json` | yes | `() => Promise<unknown>` |
| `text` | yes | `() => Promise<string>` |
| `headers` | yes | `{ get(name: string): string \| null }` |

### PackageVerificationEvidence

- **Kind**: `interface`
- **Signature**: `interface PackageVerificationEvidence { status; digest? }`
- **Summary**: Verification state for the Pack v2 package envelope, independent of cook freshness.

| Member | Required | Type |
|---|---|---|
| `status` | yes | `ArtifactVerificationStatus` |
| `digest` | no | `string` |

### PackErrorCode

- **Kind**: `type`
- **Signature**: `type PackErrorCode = keyof typeof PACK_ERROR_HINTS`
- **Summary**: Closed PackErrorCode union — 14 members.

### PackErrorDetail

- **Kind**: `type`
- **Signature**: `type PackErrorDetail = | { readonly code: 'pack-module-not-found'; readonly sourcePath: string; readonly specifier: string; } | { readonly path: string; readonly ajvErrors: readonly PackSchemaDiagnos…`

### PackIndexEntry

- **Kind**: `interface`
- **Signature**: `interface CatalogEntry { guid; packageUrl; kind; authoring?; sourcePath; packageId?; provenance?; revision?, … (+14) }`
- **Summary**: One stable row from a development or build catalog snapshot.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `packageUrl` | yes | `string` |
| `kind` | yes | `string` |
| `authoring` | no | `AssetAuthoringCapability` |
| `sourcePath` | yes | `string` |
| `packageId` | no | `string` |
| `provenance` | no | `ProviderProvenance` |
| `revision` | no | `ResourceRevision` |
| `sourceKey` | no | `string` |
| `sourceIndex` | no | `number` |
| `sourceOverrides` | no | `SourceOverrideMap` |
| `sourceOverrideDescriptors` | no | `readonly SourceOverrideDescriptor[]` |
| `relations` | no | `readonly AssetRelation[]` |
| `diagnostics` | no | `readonly CatalogDiagnostic[]` |
| `name` | no | `string` |
| `cookReceiptUrl` | no | `string` |
| `refs` | no | `readonly string[]` |
| `subject` | no | `CatalogSubject` |
| `execution` | no | `CookExecution` |
| `lifecycle` | no | `CatalogLifecycle` |
| `projection` | no | `CatalogProjection` |
| `publication` | no | `AssetPublicationEnvelope` |

### PackSchemaDiagnostic

- **Kind**: `interface`
- **Signature**: `interface PackSchemaDiagnostic { instancePath; message; keyword?; schemaPath?; params? }`
- **Summary**: Discriminated detail union for PackError — narrowed per PackError.code.

| Member | Required | Type |
|---|---|---|
| `instancePath` | yes | `string` |
| `message` | yes | `string` |
| `keyword` | no | `string` |
| `schemaPath` | no | `string` |
| `params` | no | `Readonly<Record<string, unknown>>` |

### PackV2

- **Kind**: `interface`
- **Signature**: `interface PackV2 { schemaVersion; kind; assets }`
- **Summary**: The canonical Pack v2 envelope; its publication tuple is atomic.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `kind` | yes | `'internal-text-package'` |
| `assets` | yes | `readonly AssetEnvelopeV2<P>[]` |

### PackV2Error

- **Kind**: `interface`
- **Signature**: `interface PackV2Error { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `PackV2ErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `PackV2ErrorDetail` |

### PackV2ErrorCode

- **Kind**: `type`
- **Signature**: `type PackV2ErrorCode = | 'pack-v2-version-unsupported' | 'pack-v2-envelope-invalid' | 'pack-v2-duplicate-guid' | 'pack-v2-duplicate-artifact-key' | 'pack-v2-artifact-descriptor-invalid'`

### PackV2ErrorDetail

- **Kind**: `type`
- **Signature**: `type PackV2ErrorDetail = | { readonly observed: string; readonly expected: string } | { readonly guid: string; readonly paths: readonly string[] } | { readonly guid: string; readonly artifactKey: str…`

### ParamSchemaDeriveObservationKind

- **Kind**: `type`
- **Signature**: `type ParamSchemaDeriveObservationKind = | 'admitted-identity-hit' | 'fallback-cache-hit' | 'unregistered-fallback-derive' | 'fallback-layout-sha'`

### ParamSchemaDeriveObserver

- **Kind**: `interface`
- **Signature**: `interface ParamSchemaDeriveObserver { enabled; observe }`

| Member | Required | Type |
|---|---|---|
| `enabled` | yes | `boolean` |
| `observe` | yes | `(event: { readonly kind: ParamSchemaDeriveObservationKind; readonly site: string; }) => void` |

### ParamSchemaEntry

- **Kind**: `type`
- **Signature**: `type ParamSchemaEntry = | NumericParamSchemaEntry | TextureBindingParamSchemaEntry | StorageBindingParamSchemaEntry`
- **Summary**: Single material parameter schema entry — discriminated union over the three families (Numeric / TextureBinding / StorageBinding).

### ParamSchemaProjectionOwner

- **Kind**: `class`
- **Signature**: `class ParamSchemaProjectionOwner { admit(), get(), stats() }`
- **Summary**: Immutable/revision owner for runtime ParamSchema projections.

### ParamSchemaProjectionOwnerStats

- **Kind**: `interface`
- **Signature**: `interface ParamSchemaProjectionOwnerStats { admissions; derivations; projections }`

| Member | Required | Type |
|---|---|---|
| `admissions` | yes | `number` |
| `derivations` | yes | `number` |
| `projections` | yes | `number` |

### ParityCaptureDetail

- **Kind**: `interface`
- **Signature**: `interface ParityCaptureDetail { stage; leftSize?; rightSize?; cause? }`
- **Summary**: Detail shape exclusive to the `'pixel-parity-capture-failed'` path (M1 T-002 / D-P11).

| Member | Required | Type |
|---|---|---|
| `stage` | yes | `'chromium-launch' \| 'vite-preview' \| 'pixel-readback' \| 'size-mismatch' \| 'diff'` |
| `leftSize` | no | `number` |
| `rightSize` | no | `number` |
| `cause` | no | `string` |

### ParityThresholdDetail

- **Kind**: `interface`
- **Signature**: `interface ParityThresholdDetail { diffPixelCount; diffPercent; maxChannelDelta; threshold; perPixelThreshold }`
- **Summary**: Detail shape exclusive to the `'pixel-parity-threshold-exceeded'` path (M1 T-002 / D-P11).

| Member | Required | Type |
|---|---|---|
| `diffPixelCount` | yes | `number` |
| `diffPercent` | yes | `number` |
| `maxChannelDelta` | yes | `number` |
| `threshold` | yes | `number` |
| `perPixelThreshold` | yes | `number` |

### parseConservativeAnimatedBounds

- **Kind**: `function`
- **Signature**: `(value: unknown) => Float32Array | undefined`
- **Summary**: Validate one producer-authored `[minX, minY, minZ, maxX, maxY, maxZ]` bounds row and copy it into the runtime POD.

### ParseErrorDetail

- **Kind**: `interface`
- **Signature**: `interface ParseErrorDetail { entityKey; component; field; index; refsLength }`
- **Summary**: Keyed SceneAsset parse failure context.

| Member | Required | Type |
|---|---|---|
| `entityKey` | yes | `string` |
| `component` | yes | `string` |
| `field` | yes | `string` |
| `index` | yes | `number` |
| `refsLength` | yes | `number` |

### parseShadowCapsuleSet

- **Kind**: `function`
- **Signature**: `(value: unknown, jointCount: number) => ShadowCapsuleSet | undefined`
- **Summary**: Validate a skeleton's shadow capsules and copy them into the runtime POD.

### ParticleEffectAsset

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **Summary**: Cooked particle effect payload shared by asset and ECS consumers.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'particle-effect'` |
| `schemaVersion` | yes | `3` |
| `programFingerprint` | yes | `string` |
| `emitters` | yes | `readonly ParticleEmitterDefinition[]` |
| `program` | yes | `ParticleEffectProgram` |

### ParticleEffectAssetV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAssetV3 { schemaVersion; program }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `3` |
| `program` | yes | `ParticleEffectProgramV3` |

### ParticleEffectInput

- **Kind**: `type`
- **Signature**: `type ParticleEffectInput = Omit< ParticleEffectAsset, 'programFingerprint' | 'emitters' | 'program' > & { readonly program: Omit<ParticleEffectProgram, 'fingerprint'>; }`
- **Summary**: Runtime author content.

### ParticleEffectProgram

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectProgram { format; fingerprint; emitters }`
- **Summary**: Serializable cooked GPU program carried by the ordinary particle asset.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'forgeax-vfx-program-5'` |
| `fingerprint` | yes | `string` |
| `emitters` | yes | `readonly ParticleEffectProgramEmitter[]` |

### ParticleEffectProgramEmitter

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectProgramEmitter { id; module; capacity; backend; forceFields?; space; schedule; bounds, … (+6) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `module` | yes | `string` |
| `capacity` | yes | `number` |
| `backend` | yes | `{ readonly required: 'gpu' }` |
| `forceFields` | no | `readonly VfxForceField[]` |
| `space` | yes | `'local' \| 'world'` |
| `schedule` | yes | `object` |
| `bounds` | yes | `object` |
| `renderers` | yes | `readonly { readonly kind: 'billboard' \| 'mesh' \| 'ribbon' \| 'trail' \| 'beam'; readonly material: st…` |
| `simulationWhenCulled` | yes | `'continue' \| 'pause' \| 'restart-on-visible'` |
| `wgsl` | yes | `string` |
| `reflection` | yes | `object` |
| `channels` | no | `readonly object[]` |
| `events` | no | `readonly object[]` |

### ParticleEffectProgramV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectProgramV3 { format }`
- **Summary**: Narrow Program v3 payload used by the new code-first compiler boundary.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'forgeax-vfx-program-5'` |

### ParticleEmitterDefinition

- **Kind**: `interface`
- **Signature**: `interface ParticleEmitterDefinition { id; capacity }`
- **Summary**: Runtime-ready definition for one cooked particle emitter.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `capacity` | yes | `number` |

### PassKind

- **Kind**: `type`
- **Signature**: `type PassKind = string`
- **Summary**: Render-pass kind -- open string, no longer a closed union.

### PassSelector

- **Kind**: `type`
- **Signature**: `type PassSelector = Record<string, readonly string[]>`
- **Summary**: Pass selector — maps tag keys to allowed value lists (AC-05).

### PHYSICS_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"wasm-load-failed" | "wasm-simd-unsupported" | "step-failed" | "invalid-body-config" | "body-not-found" | "collider-not-found" | "backend-not-registered" | "controller-requires-kinema…`
- **Summary**: Per-code `.hint` string literals SSOT (plan-strategy D-5 lock-in).

### PhysicsBackendNotRegisteredDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsBackendNotRegisteredDetail { code; attemptedBackend }`
- **Summary**: `backend-not-registered` payload: carries the attempted backend name.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'backend-not-registered'` |
| `attemptedBackend` | yes | `string` |

### PhysicsBodyNotFoundDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsBodyNotFoundDetail { code; entity }`
- **Summary**: `body-not-found` payload: carries the entity that was not found.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'body-not-found'` |
| `entity` | yes | `number` |

### PhysicsColliderNotFoundDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsColliderNotFoundDetail { code; entity }`
- **Summary**: `collider-not-found` payload: carries the entity that was not found.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'collider-not-found'` |
| `entity` | yes | `number` |

### PhysicsControllerRequiresKinematicDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsControllerRequiresKinematicDetail { code; entity; bodyType }`
- **Summary**: `controller-requires-kinematic` payload: carries the entity + actual body type.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'controller-requires-kinematic'` |
| `entity` | yes | `number` |
| `bodyType` | yes | `RigidBodyType` |

### PhysicsError

- **Kind**: `class`
- **Signature**: `class PhysicsError { fromDetail() }`
- **Summary**: Structured physics error -- four-field surface (`.code` / `.expected` / `.hint` / `.detail`) structurally parallel to `@forgeax/engine-types` `AssetError` + `AudioError` + `GltfError` (charter P4 cons

### PhysicsErrorCode

- **Kind**: `type`
- **Signature**: `type PhysicsErrorCode = PhysicsErrorDetail['code']`
- **Summary**: Closed `PhysicsErrorCode` union -- 8 members (plan-strategy D-5; requirements AC-11).

### PhysicsErrorDetail

- **Kind**: `type`
- **Signature**: `type PhysicsErrorDetail = | PhysicsWasmLoadFailedDetail | PhysicsWasmSimdUnsupportedDetail | PhysicsStepFailedDetail | PhysicsInvalidBodyConfigDetail | PhysicsBodyNotFoundDetail | PhysicsColliderNotF…`
- **Summary**: Discriminated detail union for `PhysicsError`, narrowed per `PhysicsError.code`.

### PhysicsInvalidBodyConfigDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsInvalidBodyConfigDetail { code; field; value }`
- **Summary**: `invalid-body-config` payload: carries the violating field + value.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'invalid-body-config'` |
| `field` | yes | `string` |
| `value` | yes | `unknown` |

### PhysicsStepFailedDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsStepFailedDetail { code; reason }`
- **Summary**: `step-failed` payload: carries the WASM trap reason.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'step-failed'` |
| `reason` | yes | `string` |

### PhysicsWasmLoadFailedDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsWasmLoadFailedDetail { code; reason }`
- **Summary**: `wasm-load-failed` payload: carries the original error reason.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'wasm-load-failed'` |
| `reason` | yes | `string` |

### PhysicsWasmSimdUnsupportedDetail

- **Kind**: `interface`
- **Signature**: `interface PhysicsWasmSimdUnsupportedDetail { code; reason }`
- **Summary**: `wasm-simd-unsupported` payload: carries the detection failure reason.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'wasm-simd-unsupported'` |
| `reason` | yes | `string` |

### pipelineDescriptorJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => string`
- **Summary**: Shared producer/runtime spelling.

### PluginAsset

- **Kind**: `interface`
- **Signature**: `interface PluginAsset { kind; program; config? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'plugin'` |
| `program` | yes | `string` |
| `config` | no | `PluginConfigValue` |

### PluginAssetDefinition

- **Kind**: `interface`
- **Signature**: `interface PluginAssetDefinition { guid; asset; evidence }`
- **Summary**: Captured with the payload, never reconstructed from a later Catalog read.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `GuidString` |
| `asset` | yes | `PluginAsset` |
| `evidence` | yes | `\| { readonly kind: 'publication'; readonly publication: AssetPublicationTuple } \| { readonly kind: …` |

### PluginBuildTarget

- **Kind**: `type`
- **Signature**: `type PluginBuildTarget = 'host' | 'engine' | 'build' | 'frontend'`

### PluginConfigValue

- **Kind**: `type`
- **Signature**: `type PluginConfigValue = | null | boolean | number | string | readonly PluginConfigValue[] | { readonly [key: string]: PluginConfigValue }`

### PrimitiveTopology

- **Kind**: `type`
- **Signature**: `type PrimitiveTopology = GPUPrimitiveTopology`
- **Summary**: WebGPU primitive topology vocabulary shared by asset and render contracts.

### ProducerContractDiagnostic

- **Kind**: `interface`
- **Signature**: `interface ProducerContractDiagnostic { code; subject; expected; actual?; hint; authority }`
- **Summary**: Structured producer validation failure with its owning authority.

| Member | Required | Type |
|---|---|---|
| `code` | yes | `ProducerContractErrorCode` |
| `subject` | yes | `AssetSubjectRef` |
| `expected` | yes | `string` |
| `actual` | no | `string` |
| `hint` | yes | `string` |
| `authority` | yes | `'producer' \| 'pack'` |

### ProducerContractErrorCode

- **Kind**: `type`
- **Signature**: `type ProducerContractErrorCode = | SourceOverrideErrorCode | TopologyConflictReason | 'invalid-source-key' | 'invalid-source-index' | 'invalid-producer-fact'`
- **Summary**: Closed set of contract failures returned by producer validation.

### ProducerContractResult

- **Kind**: `type`
- **Signature**: `type ProducerContractResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: ProducerContractDiagnostic }`
- **Summary**: Result boundary for producer validation; success and failure are discriminated by `ok`.

### projectAssetEvidence

- **Kind**: `function`
- **Signature**: `(inputs: AssetEvidenceInputs) => Result<AssetEvidence, AssetEvidenceError>`
- **Summary**: Join source, locator, receipt, package, artifact, and runtime facts into one view.

### projectCookProductEvidence

- **Kind**: `function`
- **Signature**: `(product: CookProduct, locator?: AssetEvidenceLocator) => Result<AssetEvidence, AssetEvidenceError>`
- **Summary**: Project the one public producer product into the shared evidence view.

### projectMaterialParameterSchema

- **Kind**: `function`
- **Signature**: `(parameters: readonly MaterialParameter[], material: string, stage: "cook" | "runtime", staticSwitches?: MaterialStaticSwitches) => Result<readonly ParamSchemaEntry[], MaterialError>`
- **Summary**: Lower authored MaterialParameter declarations to the generic ParamSchema ABI.

### ProviderProvenance

- **Kind**: `interface`
- **Signature**: `interface ProviderProvenance { provider; version; source? }`
- **Summary**: Provider identity carried with producer-owned facts; not a catalog locator.

| Member | Required | Type |
|---|---|---|
| `provider` | yes | `string` |
| `version` | yes | `string` |
| `source` | no | `string` |

### R_MIN

- **Kind**: `const`
- **Signature**: `0.0001`
- **Summary**: Minimum valid LightProbe radius in world units.

### readConservativeAnimatedBounds

- **Kind**: `function`
- **Signature**: `(importSettings: Readonly<Record<string, unknown>>, sourceIndex: number) => Float32Array | undefined`
- **Summary**: Read the source-indexed bounds row from the shared importSettings schema.

### readLoadProgress

- **Kind**: `function`
- **Signature**: `() => LoadProgressSnapshot | undefined`
- **Summary**: Current page snapshot of the active or last session, or `undefined` before any session.

### reconcileMeshMaterialSlotTopology

- **Kind**: `function`
- **Signature**: `(current: readonly MeshMaterialSlotTopologyEntry[], previous?: readonly MeshMaterialSlotTopologyEntry[]) => MeshMaterialSlotReconcileResult`
- **Summary**: Preserve positional renderer overrides across source reimport.

### recordLoadTimeline

- **Kind**: `function`
- **Signature**: `(kind: LoadTimelineKind, name: string, start: number, end?: number, bytes?: number, detail?: Readonly<Record<string, LoadTimelineDetailValue>>) => void`
- **Summary**: Append one completed record.

### RemoteError

- **Kind**: `interface`
- **Signature**: `interface RemoteError { code; expected; hint; detail? }`
- **Summary**: Structural shape of a forgeax remote error (feat-20260629-inspector-two-layer-model D-5).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `RemoteErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `RemoteErrorDetail` |

### RemoteErrorCode

- **Kind**: `type`
- **Signature**: `type RemoteErrorCode = | 'script-syntax-error' | 'script-runtime-error' | 'server-startup-failed' | 'server-not-running' | 'eval-result-not-serializable'`
- **Summary**: Closed `RemoteErrorCode` union — 5 members (feat-20260629-inspector-two-layer-model D-5; requirements AC-05).

### RemoteErrorDetail

- **Kind**: `type`
- **Signature**: `type RemoteErrorDetail = EvalResultNotSerializableDetail`
- **Summary**: Discriminated detail union for {@link RemoteError} (feat-20260517 D-7).

### RemoteHandle

- **Kind**: `interface`
- **Signature**: `interface RemoteHandle { port; close }`
- **Summary**: Handle for a running remote eval server (feat-20260629-inspector-two-layer-model M4).

| Member | Required | Type |
|---|---|---|
| `port` | yes | `number` |
| `close` | yes | `() => Promise<void>` |

### RenderPipelineAsset

- **Kind**: `interface`
- **Signature**: `interface RenderPipelineAsset { kind; pipelineId; renderPath?; config? }`
- **Summary**: Asset-layer descriptor for an installable render pipeline.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'render-pipeline'` |
| `pipelineId` | yes | `'forgeax::urp' \| 'forgeax::hdrp' \| (string & {})` |
| `renderPath` | no | `'forward' \| 'deferred'` |
| `config` | no | `{ readonly passCount?: number; readonly clusterGrid?: { readonly x: number; readonly y: number; rea…` |

### RenderQueue

- **Kind**: `const`
- **Signature**: `{ readonly Background: 1000; readonly Geometry: 2000; readonly AlphaTest: 2450; readonly Transparent: 3000; readonly Overlay: 4000; }`
- **Summary**: Standard render queue constants (AC-04).

### RenderTextureSourceToken

- **Kind**: `interface`
- **Signature**: `interface RenderTextureSourceToken { kind; owner; id; source; name? }`
- **Summary**: Copyable reference to one native texture producer; its owner retains native lifetime.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'render-texture-source'` |
| `owner` | yes | `string` |
| `id` | yes | `number` |
| `source` | yes | `'target' \| 'canvas' \| 'external' \| 'feature'` |
| `name` | no | `string` |

### ResolvedMaterial

- **Kind**: `interface`
- **Signature**: `interface ResolvedMaterial { leaf; chain; asset }`

| Member | Required | Type |
|---|---|---|
| `leaf` | yes | `string` |
| `chain` | yes | `readonly string[]` |
| `asset` | yes | `MaterialAsset` |

### ResolvedMaterialTextureCoordinates

- **Kind**: `interface`
- **Signature**: `interface ResolvedMaterialTextureCoordinates { set; transform }`

| Member | Required | Type |
|---|---|---|
| `set` | yes | `number` |
| `transform` | yes | `{ readonly offset: readonly [number, number]; readonly scale: readonly [number, number]; readonly r…` |

### resolveLoadProgressLabels

- **Kind**: `function`
- **Signature**: `(input?: LoadProgressLabelInput) => LoadProgressLabels & { readonly host: HostPageLabels; }`
- **Summary**: English defaults overlaid with App-supplied labels.

### resolveMaterialAsset

- **Kind**: `function`
- **Signature**: `(leaf: string, table: MaterialSource) => Result<ResolvedMaterial, MaterialError>`

### resolveMaterialTextureCoordinates

- **Kind**: `function`
- **Signature**: `(coordinates?: MaterialTextureCoordinates) => ResolvedMaterialTextureCoordinates`

### resolveMeshMaterialSlotDefaultGuid

- **Kind**: `function`
- **Signature**: `(slot: MeshMaterialSlotTopologyEntry, authoredDefaultMaterialGuid?: string | null) => string | undefined`
- **Summary**: Resolve the persisted source/authoring layers to the one runtime Mesh default.

### ResourceRevision

- **Kind**: `interface`
- **Signature**: `interface ResourceRevision { digest; observedAt; rootId }`
- **Summary**: Monotonic producer observation used to validate catalog continuity.

| Member | Required | Type |
|---|---|---|
| `digest` | yes | `string` |
| `observedAt` | yes | `number` |
| `rootId` | yes | `string` |

### Result

- **Kind**: `type`
- **Signature**: `type Result = ResultOk<T> | ResultErr<E>`
- **Summary**: Discriminated union: either `ResultOk<T>` or `ResultErr<E>`.

### ResultErr

- **Kind**: `interface`
- **Signature**: `interface ResultErr { ok; error; unwrap; unwrapOr }`
- **Summary**: Failure branch — plain field access (`.ok === false`, `.error: E`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `false` |
| `error` | yes | `E` |
| `unwrap` | yes | `() => never` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### ResultOk

- **Kind**: `interface`
- **Signature**: `interface ResultOk { ok; value; unwrap; unwrapOr }`
- **Summary**: Success branch — plain field access (`.ok === true`, `.value: T`) plus method chain (`.unwrap()` / `.unwrapOr(default)`).

| Member | Required | Type |
|---|---|---|
| `ok` | yes | `true` |
| `value` | yes | `T` |
| `unwrap` | yes | `() => T` |
| `unwrapOr` | yes | `(defaultValue: T) => T` |

### RigidBodyType

- **Kind**: `type`
- **Signature**: `type RigidBodyType = 'static' | 'dynamic' | 'kinematic'`
- **Summary**: RigidBody motion type — 3-state discriminant mirroring Rapier's Dynamic / Fixed / KinematicPositionBased triplet.

### RUNTIME_ASSET_BINDING_SCHEMA

- **Kind**: `const`
- **Signature**: `"runtime-asset-binding-v1"`
- **Summary**: Versioned wire shape shared by the asset producer and browser consumers.

### RUNTIME_CATALOG_SNAPSHOT_SCHEMA

- **Kind**: `const`
- **Signature**: `"runtime-catalog-snapshot-v1"`

### RuntimeAssetBinding

- **Kind**: `interface`
- **Signature**: `interface RuntimeAssetBinding { schemaVersion; gameId; scopeId; generation; status; catalogUrl; importUrlBase; packageUrlBase, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof RUNTIME_ASSET_BINDING_SCHEMA` |
| `gameId` | yes | `string` |
| `scopeId` | yes | `string` |
| `generation` | yes | `number` |
| `status` | yes | `RuntimeScopeStatus` |
| `catalogUrl` | yes | `string` |
| `importUrlBase` | yes | `string` |
| `packageUrlBase` | yes | `string` |
| `catalogRoots` | no | `readonly RuntimeCatalogRoot[]` |
| `authority` | no | `'authoritative' \| 'degraded'` |
| `diagnostics` | no | `readonly CatalogDiagnostic[]` |

### RuntimeCatalogRoot

- **Kind**: `interface`
- **Signature**: `interface RuntimeCatalogRoot { root; catalogPrefix }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `string` |
| `catalogPrefix` | yes | `string` |

### RuntimeCatalogSnapshot

- **Kind**: `interface`
- **Signature**: `interface RuntimeCatalogSnapshot { schemaVersion; scopeId; generation; authority; entries; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `typeof RUNTIME_CATALOG_SNAPSHOT_SCHEMA` |
| `scopeId` | yes | `string` |
| `generation` | yes | `number` |
| `authority` | yes | `'authoritative' \| 'degraded'` |
| `entries` | yes | `readonly CatalogEntry[]` |
| `diagnostics` | yes | `readonly CatalogDiagnostic[]` |

### RuntimeEvidenceStatus

- **Kind**: `type`
- **Signature**: `type RuntimeEvidenceStatus = 'ready' | 'provisional' | 'unknown' | 'notChecked'`

### RuntimeParseError

- **Kind**: `type`
- **Signature**: `type RuntimeParseError = AssetStageErrorWithDetail< 'runtime-parse', 'runtime-parse-failed', Extract<AssetStageErrorDetail, { readonly packageUrl: string }> >`

### runtimeScopePath

- **Kind**: `function`
- **Signature**: `(binding: Pick<RuntimeAssetBinding, "scopeId" | "generation">, suffix?: string) => string`

### RuntimeScopeStatus

- **Kind**: `type`
- **Signature**: `type RuntimeScopeStatus = 'unbound' | 'transitioning' | 'ready' | 'degraded' | 'unavailable'`

### SampledTextureAsset

- **Kind**: `type`
- **Signature**: `type SampledTextureAsset = TextureAsset | GpuTextureAsset`
- **Summary**: Texture assets accepted by GPU sampling consumers.

### SamplerAsset

- **Kind**: `interface`
- **Signature**: `interface SamplerAsset { kind; magFilter?; minFilter?; mipmapFilter?; addressModeU?; addressModeV?; addressModeW?; lodMinClamp?, … (+3) }`
- **Summary**: Sampler asset POD shape aligned with `@webgpu/types ^0.1.69` `GPUSamplerDescriptor` subset.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'sampler'` |
| `magFilter` | no | `GPUFilterMode` |
| `minFilter` | no | `GPUFilterMode` |
| `mipmapFilter` | no | `GPUMipmapFilterMode` |
| `addressModeU` | no | `GPUAddressMode` |
| `addressModeV` | no | `GPUAddressMode` |
| `addressModeW` | no | `GPUAddressMode` |
| `lodMinClamp` | no | `number` |
| `lodMaxClamp` | no | `number` |
| `compare` | no | `GPUCompareFunction` |
| `maxAnisotropy` | no | `number` |

### SceneAsset

- **Kind**: `interface`
- **Signature**: `interface SceneAsset { kind; entities; skinGuids? }`
- **Summary**: Scene asset POD shape.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'scene'` |
| `entities` | yes | `Readonly<Record<SceneEntityKey, SceneEntity>>` |
| `skinGuids` | no | `readonly string[]` |

### SceneEntity

- **Kind**: `interface`
- **Signature**: `interface SceneEntity { components; instance? }`
- **Summary**: Single keyed SceneEntity POD shape.

| Member | Required | Type |
|---|---|---|
| `components` | yes | `Partial<ComponentValuesMap>` |
| `instance` | no | `SceneInstanceDeclaration` |

### SceneEntityAddress

- **Kind**: `type`
- **Signature**: `type SceneEntityAddress = string | readonly [string, ...string[]]`
- **Summary**: An entity address in the scene that declares the reference.

### SceneEntityKey

- **Kind**: `type`
- **Signature**: `type SceneEntityKey = string`
- **Summary**: A stable, non-empty scene-local author key.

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

### SceneEntityRef

- **Kind**: `interface`
- **Signature**: `interface SceneEntityRef { sceneSourceKey; address }`

| Member | Required | Type |
|---|---|---|
| `sceneSourceKey` | yes | `string` |
| `address` | yes | `SceneEntityAddress` |

### SceneInstanceDeclaration

- **Kind**: `interface`
- **Signature**: `interface SceneInstanceDeclaration { source; overrides? }`
- **Summary**: Nested scene declaration attached to a named entity.

| Member | Required | Type |
|---|---|---|
| `source` | yes | `string \| AssetHandle<'scene'>` |
| `overrides` | no | `readonly SceneInstanceOverride[]` |

### SceneInstanceOverride

- **Kind**: `interface`
- **Signature**: `interface SceneInstanceOverride { target; components }`
- **Summary**: Ordered explicit component updates applied to a nested scene instance.

| Member | Required | Type |
|---|---|---|
| `target` | yes | `readonly [string, ...string[]]` |
| `components` | yes | `Partial<ComponentValuesMap>` |

### ScenePod

- **Kind**: `interface`
- **Signature**: `interface ScenePod { name?; entities; rootEntityIndex }`
- **Summary**: ScenePod: entity hierarchy IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `name` | no | `string` |
| `entities` | yes | `readonly SceneEntityPod[]` |
| `rootEntityIndex` | yes | `number` |

### ScenePublicationFence

- **Kind**: `interface`
- **Signature**: `interface ScenePublicationFence { schemaVersion; sourcePath; sourceRevision; publicationGeneration; outputDigest; outputSetDigest; receiptIdentity }`
- **Summary**: Immutable source-level identity carried by an authored generated Scene mount.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'scene-publication-fence/1'` |
| `sourcePath` | yes | `string` |
| `sourceRevision` | yes | `string` |
| `publicationGeneration` | yes | `number` |
| `outputDigest` | yes | `string` |
| `outputSetDigest` | yes | `string` |
| `receiptIdentity` | yes | `string` |

### selectMaterialStaticContract

- **Kind**: `function`
- **Signature**: `(asset: MaterialAsset, standardSource?: boolean) => MaterialAsset`
- **Summary**: Cook the active contract without mutating author assets or inherited values.

### sha256

- **Kind**: `function`
- **Signature**: `(input: string | Uint8Array | Iterable<string | Uint8Array>) => string`
- **Summary**: Deterministic synchronous SHA-256 hex for runtime contract identities.

### sha256Async

- **Kind**: `function`
- **Signature**: `(input: Uint8Array) => Promise<string>`
- **Summary**: Compute a hex digest with Web Crypto.

### sha256Bytes

- **Kind**: `function`
- **Signature**: `(input: Uint8Array) => string`
- **Summary**: Deterministic synchronous SHA-256 for raw runtime readback bytes.

### SHADER_BUILTIN_ROLES

- **Kind**: `const`
- **Signature**: `readonly ["pbr", "pbrSkin", "unlit", "shadowCaster", "tonemap", "motionBlur", "taaResolve", "spriteLit", "sprite", "iblEquirect", "iblIrradiance", "iblPrefilter", "iblBrdfLut", "probeBackground", "fx…`
- **Summary**: Semantic roles of Engine programs; source delivery never infers them by compiling WGSL.

### ShaderBindingReads

- **Kind**: `interface`
- **Signature**: `interface ShaderBindingReads { group; binding; fields? }`
- **Summary**: Compile-time reads from one selected shader entry and its reachable helpers.

| Member | Required | Type |
|---|---|---|
| `group` | yes | `number` |
| `binding` | yes | `number` |
| `fields` | no | `readonly string[]` |

### ShaderBuiltinRole

- **Kind**: `type`
- **Signature**: `type ShaderBuiltinRole = (typeof SHADER_BUILTIN_ROLES)[number]`

### ShaderCircularImportDetail

- **Kind**: `interface`
- **Signature**: `interface ShaderCircularImportDetail { code; cycle }`
- **Summary**: Detail for the `shader-circular-import` path (D-08 + D-04).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'shader-circular-import'` |
| `cycle` | yes | `readonly string[]` |

### ShaderColorTargetContract

- **Kind**: `interface`
- **Signature**: `interface ShaderColorTargetContract { location; format; numericType }`

| Member | Required | Type |
|---|---|---|
| `location` | yes | `number` |
| `format` | yes | `string` |
| `numericType` | yes | `'float' \| 'sint' \| 'uint'` |

### ShaderCompileFailedDetail

- **Kind**: `interface`
- **Signature**: `interface ShaderCompileFailedDetail { code; compilerMessages; reason? }`
- **Summary**: Detail for the `shader-compile-failed` path (feat-small-20260513-dx-docs-types-cleanup D-9 / requirements §3.1.7 (A)).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'shader-compile-failed'` |
| `compilerMessages` | yes | `readonly GPUCompilationMessage[]` |
| `reason` | no | `string` |

### ShaderCompilerProfile

- **Kind**: `interface`
- **Signature**: `interface ShaderCompilerProfile { id; language; profileVersion; adapterVersion; compilerVersion; nagaVersion }`
- **Summary**: Compiler identity that qualifies a published shader artifact and its reflection.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `language` | yes | `'wgsl'` |
| `profileVersion` | yes | `string` |
| `adapterVersion` | yes | `string` |
| `compilerVersion` | yes | `string` |
| `nagaVersion` | yes | `string` |

### ShaderConsumerGlobal

- **Kind**: `type`
- **Signature**: `type ShaderConsumerGlobal = | { readonly kind: 'bound'; readonly group: number; readonly binding: number } | { readonly kind: 'unbound'; readonly name: string; readonly addressSpace: string }`

### ShaderDefineConflictDetail

- **Kind**: `interface`
- **Signature**: `interface ShaderDefineConflictDetail { code; defineName; sites }`
- **Summary**: Detail for the `shader-define-conflict` path (D-08 + D-07).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'shader-define-conflict'` |
| `defineName` | yes | `string` |
| `sites` | yes | `readonly { readonly moduleId: string }[]` |

### ShaderEntryPointEffects

- **Kind**: `interface`
- **Signature**: `interface ShaderEntryPointEffects { mayDiscard; writesDepth; writesSampleMask; writesStorage }`
- **Summary**: Native validated entry effects, including reachable helper calls.

| Member | Required | Type |
|---|---|---|
| `mayDiscard` | yes | `boolean` |
| `writesDepth` | yes | `boolean` |
| `writesSampleMask` | yes | `boolean` |
| `writesStorage` | yes | `boolean` |

### ShaderEntryPointReads

- **Kind**: `interface`
- **Signature**: `interface ShaderEntryPointReads { name; stage; bindings; effects?; valueReads? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `stage` | yes | `'vertex' \| 'fragment' \| 'compute'` |
| `bindings` | yes | `readonly ShaderBindingReads[]` |
| `effects` | no | `ShaderEntryPointEffects` |
| `valueReads` | no | `ShaderValueMemberReads` |

### ShaderErrorCode

- **Kind**: `type`
- **Signature**: `type ShaderErrorCode = | 'shader-compile-failed' | 'compiler-init-failed' | 'manifest-malformed' | 'shader-not-found' | 'shader-import-not-found' | 'shader-circular-import' | 'shader-define-conflict'…`
- **Summary**: Shader compile-time error-code closed union — 7 members (feat-20260512-naga-oil-composition-hmr M3 T-09 extension; D-R7 / S-7 / OQ-2 legacy 4 + D-08 new 3 for naga_oil composition).

### ShaderErrorDetail

- **Kind**: `type`
- **Signature**: `type ShaderErrorDetail = | ShaderImportNotFoundDetail | ShaderCircularImportDetail | ShaderDefineConflictDetail | ShaderCompileFailedDetail | ShaderInitFailedDetail | ShaderManifestMalformedDetail | …`
- **Summary**: Discriminated union of the 6 typed `.detail` variants keyed on `code` (D-08 legacy 3 variants + feat-small-20260513-dx-docs-types-cleanup D-9 minor-add 3 variants; parallel to `RhiErrorDetail` lines 1

### ShaderImportNotFoundDetail

- **Kind**: `interface`
- **Signature**: `interface ShaderImportNotFoundDetail { code; importPath; fromModuleId; offset? }`
- **Summary**: Detail for the `shader-import-not-found` path (D-08 + D-12).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'shader-import-not-found'` |
| `importPath` | yes | `string` |
| `fromModuleId` | yes | `string` |
| `offset` | no | `number` |

### ShaderInitFailedDetail

- **Kind**: `interface`
- **Signature**: `interface ShaderInitFailedDetail { code; reason? }`
- **Summary**: Detail for the `compiler-init-failed` path (feat-small-20260513-dx-docs-types-cleanup D-9 / requirements §3.1.7 (A)).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'compiler-init-failed'` |
| `reason` | no | `string` |

### ShaderManifestMalformedDetail

- **Kind**: `interface`
- **Signature**: `interface ShaderManifestMalformedDetail { code; reason? }`
- **Summary**: Detail for the `manifest-malformed` path (feat-small-20260513-dx-docs-types-cleanup D-9 / requirements §3.1.7 (A)).

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'manifest-malformed'` |
| `reason` | no | `string` |

### ShaderProgramContract

- **Kind**: `interface`
- **Signature**: `interface ShaderProgramContract { schemaVersion; gbuffer?; compactGbuffer?; colorTargets?; publicationFormat?; numerical? }`
- **Summary**: Source-published facts WGSL reflection cannot express, such as target formats and numeric budgets.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'shader-program-contract/1'` |
| `gbuffer` | no | `MaterialGBufferLayout` |
| `compactGbuffer` | no | `CompactGBufferLayout` |
| `colorTargets` | no | `readonly ShaderColorTargetContract[]` |
| `publicationFormat` | no | `string` |
| `numerical` | no | `{ readonly intermediatePrecision?: 'f16' \| 'f32'; readonly outputRange?: readonly [number, number];…` |

### ShaderReflection

- **Kind**: `interface`
- **Signature**: `interface ShaderReflection { schemaVersion; boundGlobals; uvSetCount; entryPoints? }`
- **Summary**: Immutable compiler reflection published with the exact selected WGSL.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'shader-reflection/3'` |
| `boundGlobals` | yes | `readonly ShaderReflectionBoundGlobal[]` |
| `uvSetCount` | yes | `number` |
| `entryPoints` | no | `readonly ShaderEntryPointReads[]` |

### ShaderReflectionArraySize

- **Kind**: `type`
- **Signature**: `type ShaderReflectionArraySize = | { readonly kind: 'constant'; readonly count: number } | { readonly kind: 'pending'; readonly overrideId: number } | { readonly kind: 'dynamic' }`

### ShaderReflectionBoundGlobal

- **Kind**: `interface`
- **Signature**: `interface ShaderReflectionBoundGlobal { group; binding; addressSpace; resourceKind; resourceAccess?; textureClass?; sampleType?; viewDimension?, … (+11) }`
- **Summary**: Naga-derived layout facts for one bound global in a compiled shader.

| Member | Required | Type |
|---|---|---|
| `group` | yes | `number` |
| `binding` | yes | `number` |
| `addressSpace` | yes | `string` |
| `resourceKind` | yes | `string` |
| `resourceAccess` | no | `ShaderResourceAccess` |
| `textureClass` | no | `ShaderTextureClass` |
| `sampleType` | no | `ShaderTextureSampleType` |
| `viewDimension` | no | `ShaderTextureViewDimension` |
| `multisampled` | no | `boolean` |
| `storageFormat` | no | `string` |
| `samplerType` | no | `'filtering' \| 'non-filtering' \| 'comparison'` |
| `visibility` | yes | `number` |
| `name` | no | `string` |
| `members` | no | `readonly ShaderReflectionMember[]` |
| `span` | no | `number` |
| `elementStride` | no | `number` |
| `elementType` | no | `string` |
| `arrayLength` | no | `number` |
| `typeDescriptor` | no | `ShaderReflectionTypeDescriptor` |

### ShaderReflectionMember

- **Kind**: `interface`
- **Signature**: `interface ShaderReflectionMember { name; type; offset; size; alignment; typeDescriptor }`
- **Summary**: Naga-derived byte layout for one member of a bound shader resource.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `string` |
| `offset` | yes | `number` |
| `size` | yes | `number` |
| `alignment` | yes | `number` |
| `typeDescriptor` | yes | `ShaderReflectionTypeDescriptor` |

### ShaderReflectionTypeDescriptor

- **Kind**: `type`
- **Signature**: `type ShaderReflectionTypeDescriptor = { readonly byteSize: number; readonly alignment: number; } & ( | { readonly kind: 'scalar' | 'atomic'; readonly scalarKind: string; readonly width: number; } | {…`

### ShaderResourceAccess

- **Kind**: `type`
- **Signature**: `type ShaderResourceAccess = 'read-only' | 'write-only' | 'read-write'`

### ShaderSource

- **Kind**: `class`
- **Signature**: `class ShaderSource { fromVerifiedUtf8(), sameText(), is(), read(), matches(), descriptor() }`
- **Summary**: Immutable CPU source owner.

### shaderSourceDescriptor

- **Kind**: `function`
- **Signature**: `(source: string | ShaderSource, label?: string) => { readonly code: string; readonly label?: string; }`
- **Summary**: Preserve an admitted owner through the existing factory code/label seam.

### shaderSourceForDescriptor

- **Kind**: `function`
- **Signature**: `(descriptor: object) => ShaderSource | undefined`

### ShaderTextureClass

- **Kind**: `type`
- **Signature**: `type ShaderTextureClass = 'sampled' | 'storage' | 'external'`

### ShaderTextureSampleType

- **Kind**: `type`
- **Signature**: `type ShaderTextureSampleType = 'float' | 'unfilterable-float' | 'depth' | 'sint' | 'uint'`

### ShaderTextureViewDimension

- **Kind**: `type`
- **Signature**: `type ShaderTextureViewDimension = '1d' | '2d' | '2d-array' | '3d' | 'cube' | 'cube-array'`

### ShaderValueMemberReads

- **Kind**: `interface`
- **Signature**: `interface ShaderValueMemberReads { schemaVersion; structs }`
- **Summary**: Typed value reads in one entry's actual helper call closure, independent of buffer origins.

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'shader-value-member-reads/1'` |
| `structs` | yes | `readonly { readonly typeDescriptor: Extract<ShaderReflectionTypeDescriptor, { kind: 'struct' }>; re…` |

### SHADOW_CAPSULE_STRIDE

- **Kind**: `const`
- **Signature**: `7`
- **Summary**: Floats per capsule in `ShadowCapsuleSet.shapes`: start xyz, end xyz, radius.

### ShadowCapsuleSet

- **Kind**: `interface`
- **Signature**: `interface ShadowCapsuleSet { joints; shapes }`
- **Summary**: Capsules approximating a skinned mesh volume for shadow casting.

| Member | Required | Type |
|---|---|---|
| `joints` | yes | `Uint16Array` |
| `shapes` | yes | `Float32Array` |

### SharedHandle

- **Kind**: `type`
- **Signature**: `type SharedHandle = Handle<T, 'shared'>`
- **Summary**: Convenience alias - shared-mode handle for asset target `T`.

### SINGLE_LAYER_WATER_PASS_OUTPUTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"color" | "shadow" | "coverage" | "depth" | "visibility" | "depth-velocity" | "forward-color" | "forward-color-temporal" | "forward-color-velocity" | "deferred-compact" | "deferred-co…`
- **Summary**: The versioned Water template owns these outputs in WGSL location order.

### SkeletonAsset

- **Kind**: `interface`
- **Signature**: `interface SkeletonAsset { kind; inverseBindMatrices; jointCount; bounds?; shadowCapsules? }`
- **Summary**: Skeleton asset POD shape — pure rig data, no mesh attachment.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'skeleton'` |
| `inverseBindMatrices` | yes | `Float32Array` |
| `jointCount` | yes | `number` |
| `bounds` | no | `Float32Array` |
| `shadowCapsules` | no | `ShadowCapsuleSet` |

### SkeletonPod

- **Kind**: `interface`
- **Signature**: `interface SkeletonPod { jointPaths }`
- **Summary**: SkeletonPod: skeleton joint data IR shared across importers.

| Member | Required | Type |
|---|---|---|
| `jointPaths` | yes | `readonly string[]` |

### SkinAsset

- **Kind**: `interface`
- **Signature**: `interface SkinAsset { kind; skeletonGuid; jointPaths }`
- **Summary**: Skin sub-asset — the binding between a skeleton and a scene node hierarchy.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'skin'` |
| `skeletonGuid` | yes | `string` |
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

### snapshotLoadTimeline

- **Kind**: `function`
- **Signature**: `() => LoadTimelineRealmSnapshot`
- **Summary**: This realm's records only; synchronous.

### snapshotPipelineDescriptor

- **Kind**: `function`
- **Signature**: `(value: unknown, depth?: number) => unknown`
- **Summary**: Snapshot finite native descriptor dictionaries while preserving ordered slots.

### SoftBodyAsset

- **Kind**: `interface`
- **Signature**: `interface SoftBodyAsset { kind; version; meshGuid; meshSignature; rest; tetrahedra; bindings }`
- **Summary**: Embedded LOD0 display surface in a positively oriented tetrahedral control volume.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'soft-body'` |
| `version` | yes | `1` |
| `meshGuid` | yes | `string` |
| `meshSignature` | yes | `string` |
| `rest` | yes | `readonly number[]` |
| `tetrahedra` | yes | `readonly number[]` |
| `bindings` | yes | `readonly number[]` |

### SourceDeclarationEvidence

- **Kind**: `interface`
- **Signature**: `interface SourceDeclarationEvidence { origin; sourcePath?; inputFingerprint? }`
- **Summary**: Source-side declaration used to compare current input with a producer receipt.

| Member | Required | Type |
|---|---|---|
| `origin` | yes | `CookOrigin` |
| `sourcePath` | no | `string` |
| `inputFingerprint` | no | `string` |

### SourceDependency

- **Kind**: `type`
- **Signature**: `type SourceDependency = string`
- **Summary**: A normalized filesystem path observed by an importer read attempt.

### SourceOverrideDescriptor

- **Kind**: `interface`
- **Signature**: `interface SourceOverrideDescriptor { sourceKey; semantic?; payloadSchema? }`

| Member | Required | Type |
|---|---|---|
| `sourceKey` | yes | `string` |
| `semantic` | no | `'mesh-material-slot-defaults'` |
| `payloadSchema` | no | `unknown` |

### SourceOverrideDiagnostic

- **Kind**: `interface`
- **Signature**: `interface SourceOverrideDiagnostic { code; expected; actual?; hint }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `SourceOverrideErrorCode` |
| `expected` | yes | `string` |
| `actual` | no | `string` |
| `hint` | yes | `string` |

### SourceOverrideErrorCode

- **Kind**: `type`
- **Signature**: `type SourceOverrideErrorCode = | 'unknown-source-key' | 'duplicate-source-key' | 'invalid-source-overrides' | 'invalid-source-override-payload'`

### SourceOverrideMap

- **Kind**: `type`
- **Signature**: `type SourceOverrideMap = Readonly<Record<string, SourceOverridePayload>>`
- **Summary**: Optional Meta author facts keyed by the producer's stable sourceKey.

### SourceOverridePayload

- **Kind**: `type`
- **Signature**: `type SourceOverridePayload = Readonly<Record<string, unknown>>`
- **Summary**: Producer-owned JSON payload for one stable imported-output source key.

### SourceOverrideValidationResult

- **Kind**: `type`
- **Signature**: `type SourceOverrideValidationResult = | { readonly ok: true; readonly value: SourceOverrideMap | undefined } | { readonly ok: false; readonly error: SourceOverrideDiagnostic }`

### srgbChannelToLinear

- **Kind**: `function`
- **Signature**: `(value: number) => number`
- **Summary**: IEC 61966-2-1 sRGB electro-optical transfer function.

### STANDARD_DISPLACEMENT_MODES

- **Kind**: `const`
- **Signature**: `{ readonly vertex: 0; readonly parallax: 1; }`
- **Summary**: Closed `displacementMode` domain: authors name the technique, the ABI carries its u32.

### STANDARD_GBUFFER_COMPACT_LAYOUT

- **Kind**: `const`
- **Signature**: `"standard-gbuffer/4"`

### STANDARD_GBUFFER_V2_LAYOUT

- **Kind**: `const`
- **Signature**: `"standard-gbuffer/2"`
- **Summary**: Complete immutable ABI projection for one material program family.

### STANDARD_LAYER_PARAMETER_GROUPS

- **Kind**: `const`
- **Signature**: `Readonly<{ anisotropy: readonly ["anisotropyStrength", "anisotropyRotation"]; iridescence: readonly ["iridescence", "iridescenceIor", "iridescenceThicknessMinimum", "iridescenceThicknessMaximum"]; sh…`
- **Summary**: Root-parameter groups used by the Standard physical projection.

### STANDARD_MATERIAL_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`
- **Summary**: The single Standard material parameter vocabulary shared by shader, cookers, and importers.

### STANDARD_OPTIONAL_LAYER_SWITCHES

- **Kind**: `const`
- **Signature**: `{ readonly clearcoat: false; readonly sheen: false; readonly anisotropy: false; readonly iridescence: false; }`
- **Summary**: Optional physical layers are compiled only after an explicit author opt-in.

### STANDARD_PHYSICAL_PARAMETER_NAMES

- **Kind**: `const`
- **Signature**: `Set<string>`
- **Summary**: Scalar + texture names whose declaration selects a physical Standard layer.

### STANDARD_PHYSICAL_TEXTURE_FIELDS

- **Kind**: `const`
- **Signature**: `readonly ["clearcoatTexture", "clearcoatRoughnessTexture", "clearcoatNormalTexture", "anisotropyTexture", "sheenColorTexture", "sheenRoughnessTexture", "iridescenceTexture", "iridescenceThicknessText…`
- **Summary**: Physical texture slots are part of the Standard root vocabulary, not a renderer or compiler inventory.

### STANDARD_SURFACE_PARAM_SCHEMA

- **Kind**: `const`
- **Signature**: `readonly ParamSchemaEntry[]`
- **Summary**: Engine-owned Standard fields required by the shared template even when an import-first Surface does not author those values.

### STANDARD_TRANSMISSION_PARAMETER_NAMES

- **Kind**: `const`
- **Signature**: `Set<string>`
- **Summary**: Existing transmission owner fields; they are not a physical layer.

### StandardDisplacementMode

- **Kind**: `type`
- **Signature**: `type StandardDisplacementMode = keyof typeof STANDARD_DISPLACEMENT_MODES`

### StandardLayerMode

- **Kind**: `type`
- **Signature**: `type StandardLayerMode = 'base-only' | 'physical'`

### StandardLayerPlan

- **Kind**: `interface`
- **Signature**: `interface StandardLayerPlan { mode; layers; passFamily; identity }`

| Member | Required | Type |
|---|---|---|
| `mode` | yes | `StandardLayerMode` |
| `layers` | yes | `readonly StandardLayerPlanEntry[]` |
| `passFamily` | yes | `readonly StandardPassFamily[]` |
| `identity` | yes | `string` |

### StandardLayerPlanEntry

- **Kind**: `interface`
- **Signature**: `interface StandardLayerPlanEntry { name; parameters }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `MaterialPhysicalLayer` |
| `parameters` | yes | `readonly string[]` |

### standardMaterialParameterEnabled

- **Kind**: `function`
- **Signature**: `(parameter: { readonly name: string; readonly type: string; }, switches: MaterialStaticSwitches | undefined) => boolean`
- **Summary**: Authored declarations survive; the selected graph derives the compiled ABI.

### standardMaterialParameters

- **Kind**: `function`
- **Signature**: `(names: ReadonlySet<string>) => readonly MaterialParameter[]`
- **Summary**: Project a selected Standard root contract into the authoring vocabulary.

### standardMaterialStaticSwitches

- **Kind**: `function`
- **Signature**: `(authored?: MaterialStaticSwitches) => MaterialStaticSwitches`
- **Summary**: Resolve choices after inheritance; runtime weights never select a layer.

### StandardPassFamily

- **Kind**: `type`
- **Signature**: `type StandardPassFamily = 'forward' | 'deferred' | 'shadow'`

### StandardPhysicalTextureField

- **Kind**: `type`
- **Signature**: `type StandardPhysicalTextureField = (typeof STANDARD_PHYSICAL_TEXTURE_FIELDS)[number]`

### standardPhysicalTextureFields

- **Kind**: `function`
- **Signature**: `(schema: readonly { readonly name: string; }[]) => readonly StandardPhysicalTextureField[]`

### standardSurfaceParameters

- **Kind**: `function`
- **Signature**: `(parameters: readonly MaterialParameter[]) => readonly MaterialParameter[]`
- **Summary**: Complete the Standard template contract at the authoring boundary.

### StencilFaceState

- **Kind**: `interface`
- **Signature**: `interface StencilFaceState { compare?; failOp?; depthFailOp?; passOp? }`
- **Summary**: Stencil face state sub-interface — mirrors `@webgpu/types.GPUStencilFaceState` field-by-field (spec-aligned per RHI form rules).

| Member | Required | Type |
|---|---|---|
| `compare` | no | `GPUCompareFunction` |
| `failOp` | no | `GPUStencilOperation` |
| `depthFailOp` | no | `GPUStencilOperation` |
| `passOp` | no | `GPUStencilOperation` |

### StorageBindingParamSchemaEntry

- **Kind**: `interface`
- **Signature**: `interface StorageBindingParamSchemaEntry { name; type }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `StorageBindingParamType` |

### StorageBindingParamType

- **Kind**: `type`
- **Signature**: `type StorageBindingParamType = 'storage_buffer'`
- **Summary**: 1 storage-binding type (e.g.

### stripWgslComments

- **Kind**: `function`
- **Signature**: `(source: string) => string`
- **Summary**: Blank WGSL comments while retaining quoted imports and UTF-16 source/line offsets.

### Submesh

- **Kind**: `interface`
- **Signature**: `interface Submesh { indexOffset; indexCount; vertexCount; topology; materialSlot }`
- **Summary**: Submesh partitions a mesh's index/vertex range into an independent draw call with its own primitive topology.

| Member | Required | Type |
|---|---|---|
| `indexOffset` | yes | `number` |
| `indexCount` | yes | `number` |
| `vertexCount` | yes | `number` |
| `topology` | yes | `PrimitiveTopology` |
| `materialSlot` | yes | `number` |

### subscribeLoadProgress

- **Kind**: `function`
- **Signature**: `(listener: (snapshot: LoadProgressSnapshot) => void) => () => void`
- **Summary**: Observe the active session; called at most every 100 ms and once at its end.

### SubsurfaceProfileAsset

- **Kind**: `interface`
- **Signature**: `interface SubsurfaceProfileAsset { kind; surfaceAlbedo; meanFreePathMm }`
- **Summary**: Shared tissue properties in linear RGB and physical millimetres.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'subsurface-profile'` |
| `surfaceAlbedo` | yes | `readonly [number, number, number]` |
| `meanFreePathMm` | yes | `readonly [number, number, number]` |

### subsurfaceProfileShape

- **Kind**: `function`
- **Signature**: `(profile: SubsurfaceProfileAsset) => [number, number, number] | undefined`
- **Summary**: UE converts MFP to diffuse MFP using the searchlight/perpendicular ratio.

### TagOf

- **Kind**: `type`
- **Signature**: `type TagOf = T extends { kind: infer K } ? K extends keyof AssetTagMap ? AssetTagMap[K] : never : never`
- **Summary**: Distributive conditional - maps an Asset variant TS type to its brand `target` tag string literal (D-1 path (a)).

### taskAbortError

- **Kind**: `function`
- **Signature**: `(message?: string) => Error`
- **Summary**: The rejection reason of a cancelled task.

### TaskContext

- **Kind**: `interface`
- **Signature**: `interface TaskContext { aborted; yield }`

| Member | Required | Type |
|---|---|---|
| `aborted` | yes | `boolean` |
| `yield` | yes | `() => Promise<void>` |

### TaskExecutor

- **Kind**: `interface`
- **Signature**: `interface TaskExecutor { submit }`

| Member | Required | Type |
|---|---|---|
| `submit` | yes | `(kind: string, input: I, options?: TaskSubmitOptions) => TaskHandle<O>` |

### TaskHandle

- **Kind**: `interface`
- **Signature**: `interface TaskHandle { result; cancel }`

| Member | Required | Type |
|---|---|---|
| `result` | yes | `Promise<O>` |
| `cancel` | yes | `() => boolean` |

### TaskInitContext

- **Kind**: `interface`
- **Signature**: `interface TaskInitContext { shared }`

| Member | Required | Type |
|---|---|---|
| `shared` | yes | `S \| undefined` |

### TaskKindRegistration

- **Kind**: `interface`
- **Signature**: `interface TaskKindRegistration { load; maxInFlight?; workerOnly? }`
- **Summary**: Built-in kinds are registered statically so every realm resolves them alike.

| Member | Required | Type |
|---|---|---|
| `load` | yes | `() => TaskModule<any, any, any> \| Promise<TaskModule<any, any, any>>` |
| `maxInFlight` | no | `number` |
| `workerOnly` | no | `boolean` |

### TaskModule

- **Kind**: `interface`
- **Signature**: `interface TaskModule { shared?; init?; run }`
- **Summary**: One task kind.

| Member | Required | Type |
|---|---|---|
| `shared` | no | `() => S \| undefined \| Promise<S \| undefined>` |
| `init` | no | `(context: TaskInitContext<S>) => void \| Promise<void>` |
| `run` | yes | `(input: I, context: TaskContext) => TaskResult<O> \| Promise<TaskResult<O>>` |

### TaskPriority

- **Kind**: `type`
- **Signature**: `type TaskPriority = 'critical' | 'normal' | 'background'`
- **Summary**: Dispatch order: critical before normal before background, FIFO within one.

### TaskRegistry

- **Kind**: `type`
- **Signature**: `type TaskRegistry = Readonly<Record<string, TaskKindRegistration>>`

### TaskResult

- **Kind**: `interface`
- **Signature**: `interface TaskResult { value; transfer? }`
- **Summary**: A task's value plus the objects whose ownership moves back with it.

| Member | Required | Type |
|---|---|---|
| `value` | yes | `O` |
| `transfer` | no | `readonly TaskTransferable[]` |

### TaskSubmitOptions

- **Kind**: `interface`
- **Signature**: `interface TaskSubmitOptions { priority?; transfer?; signal?; replyTo?; debugName? }`

| Member | Required | Type |
|---|---|---|
| `priority` | no | `TaskPriority` |
| `transfer` | no | `readonly TaskTransferable[]` |
| `signal` | no | `AbortSignal` |
| `replyTo` | no | `TaskReplyPort` |
| `debugName` | no | `string` |

### TERRAIN_MATERIAL_PARAMETERS

- **Kind**: `const`
- **Signature**: `readonly MaterialParameter[]`
- **Summary**: Fixed Terrain material ABI.

### TERRAIN_WEIGHT_DETAIL_PARAMETERS

- **Kind**: `const`
- **Signature**: `readonly MaterialParameter[]`

### TerrainAsset

- **Kind**: `interface`
- **Signature**: `interface TerrainAsset { kind; materialEncoding; heightRange; sections; grids }`
- **Summary**: Controlled-size Landscape closure; per-view state never enters this asset.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'terrain'` |
| `materialEncoding` | yes | `TerrainMaterialEncoding` |
| `heightRange` | yes | `readonly [number, number]` |
| `sections` | yes | `readonly TerrainSection[]` |
| `grids` | yes | `readonly TerrainReference<'mesh'>[]` |

### TerrainError

- **Kind**: `interface`
- **Signature**: `interface TerrainError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `TerrainErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly field: string; readonly actual?: unknown }` |

### TerrainErrorCode

- **Kind**: `type`
- **Signature**: `type TerrainErrorCode = | 'terrain-input-invalid' | 'terrain-layer-invalid' | 'terrain-layer-budget-exceeded' | 'terrain-pose-unsupported' | 'terrain-query-unavailable'`

### TerrainLayer

- **Kind**: `type`
- **Signature**: `type TerrainLayer = | (TerrainLayerSurface & { readonly blend: 'weight' | 'alpha' }) | (TerrainLayerSurface & { readonly blend: 'height'; readonly height: TerrainReference<'texture'>; readonly height…`
- **Summary**: Ordered Landscape layer semantics; alpha layers composite after the weight group.

### TerrainMaterialEncoding

- **Kind**: `type`
- **Signature**: `type TerrainMaterialEncoding = | { readonly kind: 'weights' } | { readonly kind: 'ids'; readonly maxWeightError: number }`
- **Summary**: Cook policy; compact controls are derived data, never the author painting format.

### TerrainSection

- **Kind**: `interface`
- **Signature**: `interface TerrainSection { x; z; minHeight; maxHeight; activeLayers; heightTexture; weightTexture; material }`
- **Summary**: Cooked subsection.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `z` | yes | `number` |
| `minHeight` | yes | `number` |
| `maxHeight` | yes | `number` |
| `activeLayers` | yes | `readonly number[]` |
| `heightTexture` | yes | `TerrainReference<'texture'>` |
| `weightTexture` | yes | `TerrainReference<'texture'>` |
| `material` | yes | `TerrainReference<'material'>` |

### TerrainSource

- **Kind**: `interface`
- **Signature**: `interface TerrainSource { columns; rows; spacing; subsectionVertices; heights; weights; layers; weightDetail? }`
- **Summary**: Author input.

| Member | Required | Type |
|---|---|---|
| `columns` | yes | `number` |
| `rows` | yes | `number` |
| `spacing` | yes | `number` |
| `subsectionVertices` | yes | `number` |
| `heights` | yes | `Float32Array` |
| `weights` | yes | `Float32Array` |
| `layers` | yes | `readonly TerrainLayer[]` |
| `weightDetail` | no | `{ readonly texture: TerrainReference<'texture' \| 'gpu-texture'>; readonly period: number; readonly …` |

### TextError

- **Kind**: `class`
- **Signature**: `class TextError`
- **Summary**: Structured text error — four-field surface (`.code` / `.expected` / `.hint` / `.message`) in the style of {@link AssetError}.

### TextErrorCode

- **Kind**: `type`
- **Signature**: `type TextErrorCode = | 'font-concurrency-exceeded' | 'font-atlas-missing' | 'glyph-layout-failed'`
- **Summary**: Closed `TextErrorCode` union — runtime glyph layout and text rendering errors (plan-strategy D-11).

### TEXTURE_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<keyof TextureErrorDetailMap, string>>`

### TEXTURE_GENERATOR_VOLUME_ENTRY

- **Kind**: `const`
- **Signature**: `"cs_generator_volume"`

### TextureAsset

- **Kind**: `interface`
- **Signature**: `interface TextureAsset { kind; shape; format; data; encoding?; colorSpace; mips; skippableMips? }`
- **Summary**: One logical texture identity; shape and mips are the only dimension facts.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture'` |
| `shape` | yes | `TextureShape` |
| `format` | yes | `GPUTextureFormat` |
| `data` | yes | `Uint8Array` |
| `encoding` | no | `'basis' \| 'ktx2'` |
| `colorSpace` | yes | `'srgb' \| 'linear'` |
| `mips` | yes | `TextureMipPolicy` |
| `skippableMips` | no | `boolean` |

### TextureBindingParamSchemaEntry

- **Kind**: `interface`
- **Signature**: `interface TextureBindingParamSchemaEntry { name; type; sampleType? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `TextureBindingParamType` |
| `sampleType` | no | `'float' \| 'unfilterable-float'` |

### TextureBindingParamType

- **Kind**: `type`
- **Signature**: `type TextureBindingParamType = | 'texture2d' | 'texture2d_array' | 'texture3d' | 'texture_cube' | 'texture_depth_2d' | 'texture_cube_array' | 'texture_external' | 'sampler' | 'sampler_comparison'`
- **Summary**: 9 texture-binding-family WGSL types: 7 texture views + 2 sampler kinds.

### textureCompressionFeature

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => "texture-compression-bc" | "texture-compression-etc2" | "texture-compression-astc" | undefined`
- **Summary**: Optional device feature required by a supported block-compressed format.

### textureError

- **Kind**: `function`
- **Signature**: `<C extends TextureErrorCode>(code: C, detail: TextureErrorDetail<C>, expected: string) => TextureError`

### TextureError

- **Kind**: `type`
- **Signature**: `type TextureError = { [C in TextureErrorCode]: ErrorFields<C, TextureErrorDetail<C>>; }[TextureErrorCode]`

### TextureErrorCode

- **Kind**: `type`
- **Signature**: `type TextureErrorCode = keyof TextureErrorDetailMap`

### TextureErrorDetail

- **Kind**: `type`
- **Signature**: `type TextureErrorDetail = { readonly code: C; } & TextureErrorDetailMap[C]`

### TextureFormat

- **Kind**: `type`
- **Signature**: `type TextureFormat = GPUTextureFormat`
- **Summary**: GPU texture format enum (e.g.

### textureFormatBlock

- **Kind**: `function`
- **Signature**: `(format: GPUTextureFormat) => TextureFormatBlock`
- **Summary**: Texel block footprint and byte size of one `format` block.

### TextureFormatBlock

- **Kind**: `interface`
- **Signature**: `interface TextureFormatBlock { blockWidth; blockHeight; bytesPerBlock }`
- **Summary**: One texel block: 1x1 for uncompressed formats, the compression block otherwise.

| Member | Required | Type |
|---|---|---|
| `blockWidth` | yes | `number` |
| `blockHeight` | yes | `number` |
| `bytesPerBlock` | yes | `number` |

### textureFormatNames

- **Kind**: `function`
- **Signature**: `() => readonly GPUTextureFormat[]`
- **Summary**: WebGPU descriptor vocabulary in diagnostic order.

### textureGenerationMipShape

- **Kind**: `function`
- **Signature**: `(shape: TextureShape, level: number) => TextureShape`
- **Summary**: Shape seen by a generator pass whose destination selects one mip.

### TextureGenerationPass

- **Kind**: `type`
- **Signature**: `type TextureGenerationPass = TextureGenerationRasterPass | TextureGenerationVolumePass`

### TextureGenerationRasterPass

- **Kind**: `interface`
- **Signature**: `interface TextureGenerationRasterPass { kind; mipLevel?; program; reads; writes }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'raster'` |
| `mipLevel` | no | `number` |
| `program` | yes | `{ readonly module: string; readonly fragmentEntry: string }` |
| `reads` | yes | `Readonly<Record<string, TextureGenerationRead>>` |
| `writes` | yes | `readonly string[]` |

### TextureGenerationRead

- **Kind**: `type`
- **Signature**: `type TextureGenerationRead = | { readonly kind: 'input'; readonly name: string } | { readonly kind: 'local'; readonly name: string; readonly mipLevel?: number }`

### TextureGenerationVolumePass

- **Kind**: `interface`
- **Signature**: `interface TextureGenerationVolumePass { kind; program; reads; writes }`
- **Summary**: Evaluate a scalar WGSL volumeValue function over a 3D R8 target.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'compute-volume'` |
| `program` | yes | `{ readonly module: string }` |
| `reads` | yes | `Readonly<Record<string, never>>` |
| `writes` | yes | `readonly [string]` |

### TextureGeneratorAsset

- **Kind**: `interface`
- **Signature**: `interface TextureGeneratorAsset { kind; programs?; values; inputs; outputs; transient; passes }`
- **Summary**: Durable GPU work description.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'texture-generator'` |
| `programs` | no | `TextureGeneratorPrograms` |
| `values` | yes | `Readonly<Record<string, number \| readonly number[]>>` |
| `inputs` | yes | `Readonly<Record<string, string>>` |
| `outputs` | yes | `Readonly<Record<string, GeneratedTextureDescriptor>>` |
| `transient` | yes | `Readonly< Record< string, Pick<GeneratedTextureDescriptor, 'shape' \| 'format'> & { readonly mips?: …` |
| `passes` | yes | `readonly TextureGenerationPass[]` |

### textureGeneratorParameterLayout

- **Kind**: `function`
- **Signature**: `(type: ShaderReflectionTypeDescriptor) => { readonly components: number; readonly count: number; readonly stride: number; readonly scalarKind: string; } | undefined`
- **Summary**: Host and renderer agree on the layout of a generator's flat numeric parameters.

### TextureGeneratorPrograms

- **Kind**: `interface`
- **Signature**: `interface TextureGeneratorPrograms { compilerFingerprint; passes; entries }`

| Member | Required | Type |
|---|---|---|
| `compilerFingerprint` | yes | `string` |
| `passes` | yes | `readonly ( \| { readonly module: string; readonly fragmentEntry: string; readonly colorFormats: read…` |
| `entries` | yes | `readonly ManifestEntry[]` |

### TextureLayout

- **Kind**: `interface`
- **Signature**: `interface TextureLayout { shape; format; levels; byteLength }`

| Member | Required | Type |
|---|---|---|
| `shape` | yes | `TextureShape` |
| `format` | yes | `GPUTextureFormat` |
| `levels` | yes | `readonly TextureMipLayout[]` |
| `byteLength` | yes | `number` |

### TextureLayoutInput

- **Kind**: `interface`
- **Signature**: `interface TextureLayoutInput { shape; format; mips; actualByteLength?; order? }`

| Member | Required | Type |
|---|---|---|
| `shape` | yes | `TextureShape` |
| `format` | yes | `GPUTextureFormat` |
| `mips` | yes | `TextureMipPolicy \| CustomTextureMipPolicy` |
| `actualByteLength` | no | `number` |
| `order` | no | `string` |

### TextureMipLayout

- **Kind**: `interface`
- **Signature**: `interface TextureMipLayout { level; width; height; physicalWidth; physicalHeight; imagesPerMip; bytesPerRow; rowsPerImage, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `level` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `physicalWidth` | yes | `number` |
| `physicalHeight` | yes | `number` |
| `imagesPerMip` | yes | `number` |
| `bytesPerRow` | yes | `number` |
| `rowsPerImage` | yes | `number` |
| `byteOffset` | yes | `number` |
| `byteLength` | yes | `number` |

### TextureMipPolicy

- **Kind**: `type`
- **Signature**: `type TextureMipPolicy = | { readonly kind: 'none' } | { readonly kind: 'generate' } | { readonly kind: 'packed'; readonly levelCount: number }`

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

### TextureShape

- **Kind**: `type`
- **Signature**: `type TextureShape = | { readonly viewDimension: '2d'; readonly extent: { readonly width: number; readonly height: number }; } | { readonly viewDimension: '2d-array'; readonly extent: { readonly width…`
- **Summary**: Public sampled texture contract shared by producers and GPU consumers.

### TilesetAsset

- **Kind**: `interface`
- **Signature**: `interface TilesetAsset { kind; atlases; tileWidth; tileHeight; columns; rows; atlasSizes?; regions, … (+1) }`
- **Summary**: Shared runtime tile definitions.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'tileset'` |
| `atlases` | yes | `readonly (AssetGuid \| string \| AssetHandle<'texture'>)[]` |
| `tileWidth` | yes | `number` |
| `tileHeight` | yes | `number` |
| `columns` | yes | `number` |
| `rows` | yes | `number` |
| `atlasSizes` | no | `readonly TilesetAtlasSize[]` |
| `regions` | yes | `readonly TilesetRegion[]` |
| `tiles` | yes | `readonly TilesetTileEntry[]` |

### TilesetAtlasSize

- **Kind**: `interface`
- **Signature**: `interface TilesetAtlasSize { pixelWidth; pixelHeight }`

| Member | Required | Type |
|---|---|---|
| `pixelWidth` | yes | `number` |
| `pixelHeight` | yes | `number` |

### TilesetRegion

- **Kind**: `interface`
- **Signature**: `interface TilesetRegion { x; y; width; height; atlasIndex? }`
- **Summary**: Pixel rectangle in one atlas; atlasIndex defaults to zero.

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `atlasIndex` | no | `number` |

### TilesetTileCollider

- **Kind**: `type`
- **Signature**: `type TilesetTileCollider = | { readonly type: 'none' } | { readonly type: 'rect'; readonly rect: readonly [number, number, number, number] } | { readonly type: 'polygon'; readonly points: readonly (r…`
- **Summary**: Optional per-tile collision source in normalized cell coordinates.

### TilesetTileEntry

- **Kind**: `interface`
- **Signature**: `interface TilesetTileEntry { regionIndex; widthCells?; heightCells?; pivotX?; pivotY?; collider? }`
- **Summary**: A tile id is its index + 1; zero is an empty Tilemap cell.

| Member | Required | Type |
|---|---|---|
| `regionIndex` | yes | `number` |
| `widthCells` | no | `number` |
| `heightCells` | no | `number` |
| `pivotX` | no | `number` |
| `pivotY` | no | `number` |
| `collider` | no | `TilesetTileCollider` |

### TopologyConflictReason

- **Kind**: `type`
- **Signature**: `type TopologyConflictReason = | 'duplicate-source-key' | 'missing-source-key' | 'source-index-ambiguous'`

### TopologyDiff

- **Kind**: `interface`
- **Signature**: `interface TopologyDiff { preserved; added; removed; changedKind; ambiguous }`

| Member | Required | Type |
|---|---|---|
| `preserved` | yes | `readonly TopologyPreserved[]` |
| `added` | yes | `readonly ImportedOutputDeclaration[]` |
| `removed` | yes | `readonly ImportedOutputDeclaration[]` |
| `changedKind` | yes | `readonly KindChange[]` |
| `ambiguous` | yes | `readonly MatchConflict[]` |

### TopologyPreserved

- **Kind**: `interface`
- **Signature**: `interface TopologyPreserved { guid; oldKey; newKey }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `oldKey` | yes | `string` |
| `newKey` | yes | `string` |

### toShared

- **Kind**: `function`
- **Signature**: `<T extends string>(raw: number) => Handle<T, "shared">`
- **Summary**: Construct a `Handle<T, 'shared'>` from a raw u32.

### toUnique

- **Kind**: `function`
- **Signature**: `<T extends string>(raw: number) => Handle<T, "unique">`
- **Summary**: Construct a `Handle<T, 'unique'>` from a raw u32.

### TranscodeCaps

- **Kind**: `interface`
- **Signature**: `interface TranscodeCaps { bc; etc2; astc }`
- **Summary**: Device texture-compression capabilities the transcode target selector reads (feat-20260707 M5 / D-8, D-11).

| Member | Required | Type |
|---|---|---|
| `bc` | yes | `boolean` |
| `etc2` | yes | `boolean` |
| `astc` | yes | `boolean` |

### UboFieldLayout

- **Kind**: `interface`
- **Signature**: `interface UboFieldLayout { name; offset; size; type }`
- **Summary**: Single UBO sub-entry — one merged std140 slot.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `offset` | yes | `number` |
| `size` | yes | `number` |
| `type` | yes | `NumericParamType` |

### UboLayout

- **Kind**: `interface`
- **Signature**: `interface UboLayout { entries; totalBytes }`

| Member | Required | Type |
|---|---|---|
| `entries` | yes | `readonly UboFieldLayout[]` |
| `totalBytes` | yes | `number` |

### UiAuthoringCapability

- **Kind**: `interface`
- **Signature**: `interface UiAuthoringCapability { contractVersion; profileVersion; preview; mount; state; actions; reads; input, … (+3) }`
- **Summary**: Versioned UI authoring facts published beside every `kind: 'ui'` catalog row.

| Member | Required | Type |
|---|---|---|
| `contractVersion` | yes | `'1'` |
| `profileVersion` | yes | `'1'` |
| `preview` | yes | `{ readonly operation: 'createUiPreviewSession'; readonly lifecycle: 'open-rebuild-retry-dispose'; }` |
| `mount` | yes | `{ readonly operation: 'mountUi'; readonly lifecycle: 'mount-dispose'; readonly actionPort: 'onActio…` |
| `state` | yes | `UiAuthoringProjection` |
| `actions` | yes | `UiAuthoringProjection` |
| `reads` | yes | `UiAuthoringProjection` |
| `input` | yes | `UiAuthoringProjection` |
| `navigation` | yes | `UiAuthoringProjection` |
| `font` | yes | `UiAuthoringProjection` |
| `localization` | yes | `UiAuthoringProjection` |

### UiAuthoringProjection

- **Kind**: `type`
- **Signature**: `type UiAuthoringProjection = | { readonly status: 'supported'; readonly operation: | 'createUiPreviewSession' | 'mountUi' | 'gameProjection' | 'dom-native' | 'ui-artifact-companion' | 'i18next'; read…`
- **Summary**: One projection exposed by the producer-owned UI authoring contract.

### UiGpuDataTexture

- **Kind**: `interface`
- **Signature**: `interface UiGpuDataTexture { width; height; data }`
- **Summary**: Owned, immutable-after-publication UI raster preparation; no native handles.

| Member | Required | Type |
|---|---|---|
| `width` | yes | `number` |
| `height` | yes | `number` |
| `data` | yes | `Uint8Array` |

### UiGpuFrame

- **Kind**: `interface`
- **Signature**: `interface UiGpuFrame { version; width; height; layerWidth; layerHeight; layerPages; scratch; alphas, … (+5) }`
- **Summary**: Versioned sparse-strip scene, prepared without a GPU device or submission.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `width` | yes | `number` |
| `height` | yes | `number` |
| `layerWidth` | yes | `number` |
| `layerHeight` | yes | `number` |
| `layerPages` | yes | `readonly [number, number]` |
| `scratch` | yes | `boolean` |
| `alphas` | yes | `UiGpuDataTexture` |
| `paints` | yes | `UiGpuDataTexture` |
| `gradients` | yes | `UiGpuDataTexture` |
| `filterData` | yes | `UiGpuDataTexture` |
| `images` | yes | `readonly UiGpuImage[]` |
| `passes` | yes | `readonly UiGpuPass[]` |

### UiGpuImage

- **Kind**: `interface`
- **Signature**: `interface UiGpuImage { id }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |

### UiGpuPass

- **Kind**: `type`
- **Signature**: `type UiGpuPass = | { readonly kind: 'strip'; readonly target: number; readonly child: number | null; readonly image: number | null; readonly instances: Uint8Array; } | { readonly kind: 'clear'; reado…`

### UiGpuShaders

- **Kind**: `type`
- **Signature**: `type UiGpuShaders = Readonly<Record<UiGpuPass['kind'], string>>`

### UiPaintSource

- **Kind**: `type`
- **Signature**: `type UiPaintSource = | { readonly kind: 'rgba'; readonly paint: (timeMs: number, width: number, height: number) => Uint8Array | null; } | { readonly kind: 'sparse-strips'; readonly shaders: UiGpuShad…`
- **Summary**: Paint transfers owned bytes; unchanged frames retain the last accepted image.

### UniqueHandle

- **Kind**: `type`
- **Signature**: `type UniqueHandle = Handle<T, 'unique'>`
- **Summary**: Convenience alias - unique-mode handle for asset target `T`.

### unlitMaterialParameters

- **Kind**: `function`
- **Signature**: `(colorSpace: MaterialColorSpace) => readonly MaterialParameter[]`
- **Summary**: Shared authored contract for engine factories and format producers.

### unpackGen

- **Kind**: `function`
- **Signature**: `(v: number) => number`
- **Summary**: Extract the high 8 bits (generation) from a packed u32 handle.

### unpackSlot

- **Kind**: `function`
- **Signature**: `(v: number) => number`
- **Summary**: Extract the low 24 bits (slot) from a packed u32 handle.

### unwrapHandle

- **Kind**: `function`
- **Signature**: `<T extends string, M extends "unique" | "shared">(h: Handle<T, M>) => number`
- **Summary**: Remove the `Handle<T, M>` brand and recover the raw u32 carried inside.

### UV_ATTRIBUTE_KEYS

- **Kind**: `const`
- **Signature**: `readonly ["uv", "uv1", "uv2", "uv3", "uv4", "uv5", "uv6", "uv7"]`
- **Summary**: Canonical UV attribute key order (set 0 = `uv`, sets 1..7 = `uv1..uv7`), matching the VertexAttributeMap declaration +

### UvAttributeSource

- **Kind**: `type`
- **Signature**: `type UvAttributeSource = Partial<Record<(typeof UV_ATTRIBUTE_KEYS)[number], unknown>>`
- **Summary**: Structural input for the UV-set counters: any object that may carry the canonical UV attribute keys.

### validateCatalogDelta

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<CatalogDelta, CatalogDeltaValidationError>`

### validateMaterialOutputs

- **Kind**: `function`
- **Signature**: `(outputs: unknown, material: string, pass: string) => Result<void, MaterialError>`
- **Summary**: Validate the asset declaration before shader publication or GPU allocation.

### validateMaterialValues

- **Kind**: `function`
- **Signature**: `(material: string, values: Readonly<Record<string, MaterialValue | null>>, declarations: ReadonlyMap<string, MaterialParameter> | undefined) => Result<true, MaterialError>`
- **Summary**: Validate only the supplied values against a prepared parameter index.

### validateSourceOverrideMap

- **Kind**: `function`
- **Signature**: `(value: unknown, declaredSourceKeys: readonly string[]) => SourceOverrideValidationResult`
- **Summary**: Validate source override identity while leaving payload interpretation to the producer.

### validateTextureGenerator

- **Kind**: `function`
- **Signature**: `(value: unknown, requirePrograms?: boolean) => Result<TextureGeneratorAsset, AssetError>`
- **Summary**: Pure admission; device-specific limits are checked before GPU allocation.

### validateTextureLayout

- **Kind**: `function`
- **Signature**: `(input: TextureLayoutInput) => Result<void, TextureError>`
- **Summary**: Validate the canonical layout without retaining unused per-mip records.

### validateTextureShape

- **Kind**: `function`
- **Signature**: `(shape: TextureShape, mips?: TextureMipPolicy | CustomTextureMipPolicy, format?: GPUTextureFormat) => Result<void, TextureError>`
- **Summary**: Validate the sampled shape and source mip policy before layout derivation.

### VertexAttributeMap

- **Kind**: `interface`
- **Signature**: `interface VertexAttributeMap { position?; normal?; uv?; tangent?; skinIndex?; skinWeight?; uv1?; uv2?, … (+7) }`
- **Summary**: VertexAttributeMap — 14-key closed set (feat-20260823 vertex-color asset closure).

| Member | Required | Type |
|---|---|---|
| `position` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `normal` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `tangent` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinIndex` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `skinWeight` | no | `ArrayBuffer \| Float32Array \| Uint8Array \| Uint16Array` |
| `uv1` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv2` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv3` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv4` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv5` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv6` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `uv7` | no | `ArrayBuffer \| Float32Array \| Uint16Array` |
| `color` | no | `Float32Array` |
| `tangentFrame` | no | `Uint32Array` |

### VertexAttributePackDetail

- **Kind**: `type`
- **Signature**: `type VertexAttributePackDetail = | { readonly field: 'tangentFrame'; readonly reason: 'attribute-conflict'; readonly actualKeys: readonly string[]; } | { readonly field: 'vertexCount'; readonly reaso…`
- **Summary**: Lossless detail for one rejected canonical vertex attribute pack.

### VertexAttributeStorage

- **Kind**: `type`
- **Signature**: `type VertexAttributeStorage = | 'array-buffer' | 'float32' | 'uint8' | 'uint16' | 'uint32' | 'other'`
- **Summary**: Closed storage vocabulary used by the geometry pack boundary.

### VfxForceField

- **Kind**: `type`
- **Signature**: `type VfxForceField = | (VfxForceFieldBase & { readonly kind: 'sphere' | 'box' }) | (VfxForceFieldBase & { readonly kind: 'vector'; readonly texture: string | AssetHandle<'texture'>; readonly sampling…`

### VideoAsset

- **Kind**: `interface`
- **Signature**: `interface VideoAsset { kind; url }`
- **Summary**: Video asset POD shape -- pure `{url}` descriptor.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'video'` |
| `url` | yes | `string` |

### WATER_ADVANCED_DEBUG_WRITER_ORDER

- **Kind**: `const`
- **Signature**: `{ readonly 'water-body-shallow/2': readonly ["height-collider-speed", "normal", "cell-speed"]; readonly 'river-shallow/2': readonly ["depth-collider", "water-info-speed", "bottom-contour"]; }`

### WATER_BODY_DEFAULT_FIXED_WATER_DEPTH_M

- **Kind**: `const`
- **Signature**: `5.12`

### WATER_BODY_DEFAULT_SHAPE_DILATION_M

- **Kind**: `const`
- **Signature**: `40.96`

### WATER_BUOYANCY_DEFAULTS

- **Kind**: `const`
- **Signature**: `Readonly<{ buoyancyCoefficientNPerM3: 1000; dampingNPerMps: 1000; dampingNPerMpsSquared: 100; rampMinSpeedMps: number; rampMaxSpeedMps: number; rampMax: 1; maxBuoyantForceN: 50000; centerPontoonsOnCO…`
- **Summary**: Synchronous water buoyancy defaults in SI units.

### WATER_DEFORMATION_INPUTS

- **Kind**: `const`
- **Signature**: `readonly ({ name: string; type: "vec3<f32>"; } | { name: string; type: "vec2<f32>"; } | { name: string; type: "f32"; } | { name: string; type: "u32"; })[]`

### WATER_DEFORMATION_VERSION

- **Kind**: `const`
- **Signature**: `"water-deformation/1"`

### WATER_UNDERWATER_POST_PROCESS_DEFAULTS

- **Kind**: `const`
- **Signature**: `Readonly<{ enabled: true; priority: 0; blendRadiusM: 1; blendWeight: 1; }>`

### WaterAdvancedDebugWriter

- **Kind**: `type`
- **Signature**: `type WaterAdvancedDebugWriter = | { readonly kind: 'height-collider-speed'; readonly speedMultiplier: number } | { readonly kind: | 'normal' | 'cell-speed' | 'depth-collider' | 'water-info-speed' | '…`

### WaterAdvancedShallowStage

- **Kind**: `type`
- **Signature**: `type WaterAdvancedShallowStage = | 'Create Vertices' | 'Create Triangles' | 'Init' | 'Init Foam' | 'Pre Sim' | 'River Source and Sink' | 'Distribute Overlap Volume' | 'Extrapolate Velocities' | 'Adve…`

### WaterAdvancedSimulationSource

- **Kind**: `type`
- **Signature**: `type WaterAdvancedSimulationSource = | WaterAdvancedSimulationV1Source | WaterAdvancedSimulationV2Source`

### WaterAdvancedSimulationV1Source

- **Kind**: `type`
- **Signature**: `type WaterAdvancedSimulationV1Source = WaterAdvancedSimulationBase & Readonly<{ readonly configurationVersion: 1; readonly oceanPatchConfig?: WaterDispersiveOceanConfig | WaterSpectrumOceanConfig; }>`
- **Summary**: Version 1 supports mode-projected residual waves and standalone spectral FFT.

### WaterAdvancedSimulationV2Source

- **Kind**: `type`
- **Signature**: `type WaterAdvancedSimulationV2Source = WaterAdvancedSimulationBase & Readonly<{ readonly configurationVersion: 2; readonly oceanPatchConfig: WaterDispersiveOceanVisualConfig; }>`
- **Summary**: Version 2 opts the mode-projected World owner into its independent visual FFT child.

### WaterAdvancedStageProfile

- **Kind**: `type`
- **Signature**: `type WaterAdvancedStageProfile = 'water-body-shallow/2' | 'river-shallow/2'`

### WaterAdvancedTextureFormat

- **Kind**: `type`
- **Signature**: `type WaterAdvancedTextureFormat = 'rgba16float' | 'rgba32float'`

### WaterBodyAsset

- **Kind**: `type`
- **Signature**: `type WaterBodyAsset = WaterBodySource & { readonly riverSegmentMeshGuids?: readonly string[]; readonly visibleMeshGuid?: string; readonly waterInfoMeshGuid?: string; readonly dilatedWaterInfoMeshGuid…`
- **Summary**: Cooked output references and authoritative geometry facts owned by Pack.

### WaterBodyCollisionDescriptorV1

- **Kind**: `type`
- **Signature**: `type WaterBodyCollisionDescriptorV1 = Readonly<{ version: 1; digest: string; footprint: Readonly<{ outer: readonly WaterVec2[]; holes: readonly (readonly WaterVec2[])[] }>; minimumYM: number; maximum…`

### WaterBodyCollisionDescriptorV2

- **Kind**: `type`
- **Signature**: `type WaterBodyCollisionDescriptorV2 = Readonly<{ version: 2; digest: string; footprint: Readonly<{ outer: readonly WaterVec2[]; holes: readonly (readonly WaterVec2[])[] }>; minimumYM: number; maximum…`

### WaterBodyGeometrySnapshot

- **Kind**: `type`
- **Signature**: `type WaterBodyGeometrySnapshot = Readonly<{ queryFootprint: Readonly<{ version: 1; digest: string; outer: readonly WaterVec2[]; holes: readonly (readonly WaterVec2[])[]; }>; queryVolume: Readonly<{ v…`

### waterBodyReferenceLayout

- **Kind**: `function`
- **Signature**: `() => ReturnType<typeof createWaterBodyReferenceLayout>`

### WaterBodySource

- **Kind**: `type`
- **Signature**: `type WaterBodySource = { readonly kind: 'water-body'; readonly type: 'river' | 'lake' | 'ocean' | 'custom'; readonly spline: { readonly closed: boolean; readonly points: readonly WaterSplineSourcePoi…`

### WaterBrushActor

- **Kind**: `type`
- **Signature**: `type WaterBrushActor = WaterBrushBodyActor | WaterBrushIslandActor | WaterBrushLegacyActor`

### WaterBrushActorRules

- **Kind**: `type`
- **Signature**: `type WaterBrushActorRules = Readonly<{ falloff: Readonly<{ mode: WaterBrushFalloffType; widthM: number; angleDegrees: number; edgeOffsetM: number; zOffsetM: number; }>; blend: Readonly<{ type: WaterB…`

### WaterBrushBlendType

- **Kind**: `type`
- **Signature**: `type WaterBrushBlendType = 'alpha' | 'min' | 'max' | 'additive'`

### WaterBrushBodyActor

- **Kind**: `type`
- **Signature**: `type WaterBrushBodyActor = Readonly<{ kind: 'body'; actorId?: string; fullName: string; bodyType: 'ocean' | 'lake' | 'river' | 'custom'; bodyGuid: string; rules: WaterBrushActorRules; }>`

### WaterBrushFalloffType

- **Kind**: `type`
- **Signature**: `type WaterBrushFalloffType = 'width' | 'angle'`

### WaterBrushIslandActor

- **Kind**: `type`
- **Signature**: `type WaterBrushIslandActor = { readonly kind: 'island'; readonly actorId?: string; readonly fullName: string; readonly sourceKey: string; readonly heightOffsetM: number; readonly spline: WaterBodySou…`

### WaterBrushLegacyActor

- **Kind**: `type`
- **Signature**: `type WaterBrushLegacyActor = string | WaterBrushLegacyIslandActor`

### WaterBrushLegacyIslandActor

- **Kind**: `type`
- **Signature**: `type WaterBrushLegacyIslandActor = Omit< WaterBrushIslandActor, 'actorId' | 'fullName' | 'heightOffsetM' | 'rules' > & { readonly actorId?: string; readonly fullName?: string; readonly heightOffsetM?…`
- **Summary**: Legacy source-key actor accepted only by the v0 migration path.

### WaterBrushRecipeAsset

- **Kind**: `type`
- **Signature**: `type WaterBrushRecipeAsset = WaterBrushRecipeSource`

### WaterBrushRecipeSource

- **Kind**: `type`
- **Signature**: `type WaterBrushRecipeSource = { readonly kind: 'water-brush-recipe'; readonly actorVersion?: 0 | 1; readonly baseTerrainGuid: string; readonly sourceBodyGuids: readonly string[]; readonly orderedActo…`

### WaterBrushRulesSource

- **Kind**: `type`
- **Signature**: `type WaterBrushRulesSource = { readonly falloff: { readonly type: string; readonly widthM: number; readonly strength: number }; readonly blend: { readonly type: string; readonly alpha: number }; read…`

### WaterBrushTerrainCapture

- **Kind**: `type`
- **Signature**: `type WaterBrushTerrainCapture = Readonly<{ worldMatrixM: readonly number[]; boundsXZ: Readonly<{ minM: WaterVec2; maxM: WaterVec2 }>; resolutionPx: readonly [number, number]; layerNameToIndex: Readon…`

### WaterCollisionSource

- **Kind**: `type`
- **Signature**: `type WaterCollisionSource = { readonly type: 'none' | 'river-prism' | 'polygon' | 'custom-mesh'; readonly enabled: boolean; readonly collisionGroups?: number; readonly points?: readonly WaterVec2[]; …`

### waterDeformationInputLayout

- **Kind**: `function`
- **Signature**: `() => MaterialDynamicInputLayout`
- **Summary**: One input manifest derives the CPU metadata and the canonical WGSL struct.

### waterDeformationInputLayoutHash

- **Kind**: `function`
- **Signature**: `() => string`

### WaterDispersiveOceanConfig

- **Kind**: `type`
- **Signature**: `type WaterDispersiveOceanConfig = { readonly algorithm: 'mode-projected-gravity/1'; readonly fftResolution: number; readonly domainLengthM: number; readonly centerXZ: WaterVec2; readonly baseHeightM:…`

### WaterDispersiveOceanVisualConfig

- **Kind**: `type`
- **Signature**: `type WaterDispersiveOceanVisualConfig = WaterDispersiveOceanConfig & Readonly<{ readonly visualNormalDetailFft: WaterVisualNormalDetailFftConfig }>`

### WaterFlags

- **Kind**: `type`
- **Signature**: `type WaterFlags = { readonly affectsWaterInfo: boolean; readonly affectsWaterMesh: boolean; readonly affectsLandscape: boolean; }`

### WaterFluidSimulationSource

- **Kind**: `type`
- **Signature**: `type WaterFluidSimulationSource = { readonly system: 'fluid-simulation'; readonly configurationVersion: 1 | 2; readonly solverMode: 'ripple' | 'shallow'; readonly terrainMode: 'none' | 'constant-dept…`

### WaterFluidTarget

- **Kind**: `type`
- **Signature**: `type WaterFluidTarget = | 'height' | 'velocity' | 'normalHeight' | 'forces' | 'velocityForces' | 'wave' | 'foam'`

### WaterFluidTargetChannels

- **Kind**: `type`
- **Signature**: `type WaterFluidTargetChannels = | 'ripple-height-m' | 'shallow-depth-bed-m' | 'velocity-xz-m/s' | 'normal-xz-height-m' | 'height-foam-mask' | 'wave-foam' | 'foam'`

### WaterFluidTargetSource

- **Kind**: `interface`
- **Signature**: `interface WaterFluidTargetSource { format; filter; address; origin; channels; clear }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'rgba16float' \| 'rgba32float' \| 'rg32float' \| 'rg16float'` |
| `filter` | yes | `'nearest' \| 'linear'` |
| `address` | yes | `'clamp-to-edge' \| 'repeat'` |
| `origin` | yes | `'top-left'` |
| `channels` | yes | `WaterFluidTargetChannels` |
| `clear` | yes | `readonly [number, number, number, number]` |

### WaterQuat

- **Kind**: `type`
- **Signature**: `type WaterQuat = readonly [number, number, number, number]`

### WaterRiverBakeGridMetadata

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeGridMetadata = | WaterRiverBakeGridMetadataV1 | WaterRiverBakeGridMetadataV2`

### WaterRiverBakeGridMetadataV1

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeGridMetadataV1 = WaterRiverBakeGridMetadataBase & Readonly<{ readonly version: 'water-river-bake/1' }>`
- **Summary**: Original Bake lineage and lattice.

### WaterRiverBakeGridMetadataV2

- **Kind**: `type`
- **Signature**: `type WaterRiverBakeGridMetadataV2 = WaterRiverBakeGridMetadataBase & Readonly<{ readonly version: 'water-river-bake/2'; readonly normalTextureGuid: string; readonly normalBasis: 'lattice-axis0-axis1-…`
- **Summary**: Cold-load qualifications kept separate from the existing world-lattice mapping.

### WaterSimulationRecipeAsset

- **Kind**: `type`
- **Signature**: `type WaterSimulationRecipeAsset = WaterSimulationRecipeSource`

### WaterSimulationRecipeSource

- **Kind**: `type`
- **Signature**: `type WaterSimulationRecipeSource = { readonly kind: 'water-simulation-recipe' } & ( | WaterFluidSimulationSource | WaterAdvancedSimulationSource )`

### WaterSplineInterpolationVersion

- **Kind**: `type`
- **Signature**: `type WaterSplineInterpolationVersion = 'water-spline/2'`

### WaterSplineMetadataDefaults

- **Kind**: `type`
- **Signature**: `type WaterSplineMetadataDefaults = Readonly< Pick<WaterSplineSourcePoint, 'widthM' | 'depthM' | 'velocityMPerSec' | 'audioIntensity'> >`

### WaterSplineSourcePoint

- **Kind**: `type`
- **Signature**: `type WaterSplineSourcePoint = { readonly inputKey: number; readonly interpolationMode?: 'linear' | 'curve' | 'curve-clamped' | 'curve-custom-tangent'; readonly rotationQuat?: WaterQuat; readonly arri…`

### WaterVec2

- **Kind**: `type`
- **Signature**: `type WaterVec2 = readonly [number, number]`

### WaterVec3

- **Kind**: `type`
- **Signature**: `type WaterVec3 = readonly [number, number, number]`

### WaterVisualNormalDetailFftConfig

- **Kind**: `type`
- **Signature**: `type WaterVisualNormalDetailFftConfig = Readonly<{ readonly noiseTextureGuid: string; readonly fftResolution: number; readonly domainLengthM: number; readonly normalDomainSizeM: number; readonly grav…`
- **Summary**: Authored input for the independent River material normal/height detail producer.

### WaterWaveSetAsset

- **Kind**: `type`
- **Signature**: `type WaterWaveSetAsset = { readonly kind: 'water-wave-set'; readonly sourceMode: 'generated' | 'predefined'; readonly sourceSeed?: number; readonly generatorId?: string; readonly generatorVersion?: s…`

### WaterWaveSetSource

- **Kind**: `type`
- **Signature**: `type WaterWaveSetSource = { readonly kind: 'water-wave-set'; readonly waveSource: | { readonly kind: 'generated'; readonly seed: number; readonly generatorId: string; readonly generatorVersion: strin…`

### WaterWaveSource

- **Kind**: `type`
- **Signature**: `type WaterWaveSource = { readonly directionXZ: WaterVec2; readonly wavelengthM: number; readonly amplitudeM: number; readonly steepness: number; }`

### WaterZoneAsset

- **Kind**: `type`
- **Signature**: `type WaterZoneAsset = WaterZoneSource`

### WaterZoneSource

- **Kind**: `type`
- **Signature**: `type WaterZoneSource = { readonly kind: 'water-zone'; readonly extentM: { readonly spanXM: number; readonly spanZM: number }; readonly tileSizeM: number; readonly tessellationFactor: number; readonly…`

### WGSL_NUMERIC_LAYOUT

- **Kind**: `const`
- **Signature**: `{ readonly f32: { readonly size: 4; readonly alignment: 4; }; readonly i32: { readonly size: 4; readonly alignment: 4; }; readonly u32: { readonly size: 4; readonly alignment: 4; }; readonly 'vec2<f3…`
- **Summary**: WGSL host-shareable scalar and float-vector byte layout; struct padding is caller-owned.

### withClipping

- **Kind**: `function`
- **Signature**: `(material: MaterialAsset, options: ClippingOptions) => MaterialAsset`
- **Summary**: Declare public clipping once on a root; children can override these ordinary values.
