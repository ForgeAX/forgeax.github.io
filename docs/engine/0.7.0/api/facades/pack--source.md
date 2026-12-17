# @forgeax/engine/pack/source

> ForgeAX Engine 0.7.0 · Tier: `game` · 101 exports

Disk schema, GUID tools, scanner, and fail-fast error chain for the ForgeAX asset package system. The unified ForgeAX asset command owns the public producer entry.

```ts
import { ... } from '@forgeax/engine/pack/source';
```

## Exports

### AnyScriptablePackDefinition

- **Kind**: `type`
- **Signature**: `type AnyScriptablePackDefinition = | ScriptablePackDefinition<PackParameterList> | ScriptablePackDefinition<undefined>`
- **Summary**: Union used only at orchestration boundaries that accept either source form.

### applyPackParameterBindings

- **Kind**: `function`
- **Signature**: `(parameters: readonly PackParameterDefinition[], outputs: PackOutputMap, values: Readonly<Record<string, PackParameterValue>>) => Result<PackOutputMap, PackAuthoringError>`
- **Summary**: Copy touched paths only.

### AssetGuid

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **Summary**: Asset byte identity is declared by the realm-neutral Types contract.

### AssetReader

- **Kind**: `interface`
- **Signature**: `interface AssetReader { readByGuid }`
- **Summary**: AssetReader is intentionally a small, realm-neutral source boundary.

| Member | Required | Type |
|---|---|---|
| `readByGuid` | yes | `(guid: AssetGuidBrand) => Promise<Result<TAsset, ScriptablePackReadError>>` |

### createPackAuthoringGateway

- **Kind**: `function`
- **Signature**: `<TResult = unknown>(port: PackAuthoringGatewayPort<TResult>) => PackAuthoringGatewayPort<TResult>`
- **Summary**: One idempotent gateway wrapper shared by Editor and CLI adapters.

### definePack

- **Kind**: `function`
- **Signature**: `{ (definition: NoParameterPackInput): ScriptablePackDefinition<undefined>; <const TParameters extends NonEmptyParameters>(definition: ScriptablePackDefinitionInput<TParameters>): ScriptablePackDefini…`
- **Summary**: Define the only executable authoring shape.

### definePackageId

- **Kind**: `function`
- **Signature**: `(value: string | PackageId) => PackageId`
- **Summary**: Convert a UUID literal into the distinct Pack-level identity brand.

### DirectPackAssetProjection

- **Kind**: `interface`
- **Signature**: `interface DirectPackAssetProjection { guid; sourceKey }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `sourceKey` | yes | `string` |

### DirectPackJson

- **Kind**: `interface`
- **Signature**: `interface DirectPackJson { schemaVersion; packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `string` |
| `assets` | yes | `Readonly< Record<string, Omit<DirectPackJsonAsset, 'refs'> & { readonly refs?: readonly string[] }>…` |

### DirectPackJsonAsset

- **Kind**: `interface`
- **Signature**: `interface DirectPackJsonAsset { kind; payload; refs; name?; artifacts? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `payload` | yes | `Readonly<Record<string, unknown>>` |
| `refs` | yes | `readonly string[]` |
| `name` | no | `string` |
| `artifacts` | no | `Readonly<Record<string, Readonly<Record<string, unknown>>>>` |

### DirectPackProjection

- **Kind**: `interface`
- **Signature**: `interface DirectPackProjection { packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `string` |
| `assets` | yes | `readonly DirectPackAssetProjection[]` |

### executePackBuild

- **Kind**: `function`
- **Signature**: `(definition: AnyScriptablePackDefinition, context: PackBuildContextWithoutParameters & { readonly values?: Readonly<Record<string, PackParameterValue>>; }, phase?: "build" | "runtime") => Promise<Res…`
- **Summary**: Shared by offline and runtime producers; user build functions stay unchanged.

### gpuTextureOutputs

- **Kind**: `function`
- **Signature**: `(packageId: PackageId, name: string, recipe: Omit<TextureGeneratorAsset, "kind">) => Readonly<Record<string, Asset>>`
- **Summary**: Expand declarations only.

### GuidResult

- **Kind**: `type`
- **Signature**: `type GuidResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`
- **Summary**: Minimal Result alias for this module (structurally compatible with ScanResult).

### isScriptablePackAssetKind

- **Kind**: `function`
- **Signature**: `(value: string) => value is ScriptablePackAssetKind`

### isTextureContentDeclaration

- **Kind**: `function`
- **Signature**: `(output: { readonly guid: string; readonly kind: string; readonly sourceKey?: string | undefined; }) => boolean`
- **Summary**: True when a declared output is a content-identified texture whose GUID is the one its sourceKey derives.

### isValidPackSourceKey

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is string`

### lowerPluginConfig

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<{ readonly config: PluginConfigValue; readonly refs: readonly string[]; }, PluginSourceError>`

### lowerPluginToolContract

- **Kind**: `function`
- **Signature**: `(contract: ToolCommandContract, resolve: (module: PluginModuleReference) => string) => Result<ToolCommandContract, PluginSourceError>`
- **Summary**: Pure executor-reference lowering shared by static delivery and runtime source admission.

### normalizeParameterValue

- **Kind**: `function`
- **Signature**: `(parameter: PackParameterDefinition, value: unknown, propertyPath: string) => Result<PackParameterValue, PackAuthoringError>`

### PACK_AUTHORING_OPERATION_DESCRIPTORS

- **Kind**: `const`
- **Signature**: `readonly [{ readonly id: "asset.list"; readonly domain: "asset"; readonly readOnly: true; readonly requiresRevision: false; }, { readonly id: "asset.inspect"; readonly domain: "asset"; readonly readO…`
- **Summary**: Operation semantics are owned here; adapters derive discovery from these facts.

### PACK_AUTHORING_OPERATION_IDS

- **Kind**: `const`
- **Signature**: `("asset.list" | "asset.inspect" | "asset.resolve" | "asset.verify" | "asset.source.create" | "asset.source.clone" | "asset.source.import" | "asset.source.instance.create" | "asset.source.values.apply…`

### PACK_DRAFT_CHANGED_TOPIC

- **Kind**: `const`
- **Signature**: `"engine.workspace.pack-draft.changed"`

### PACK_PARAMETER_TYPES

- **Kind**: `const`
- **Signature**: `readonly ["bool", "u32", "i32", "f32", "f64", "string", "enum", "vec2", "vec3", "vec4", "color", "asset-guid"]`

### PACK_SOURCE_KEY_RE

- **Kind**: `const`
- **Signature**: `RegExp`
- **Summary**: Stable author-owned output identity.

### PackageId

- **Kind**: `const`
- **Signature**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **Summary**: Pack-level identity.

### PackAuthoringDraft

- **Kind**: `class`
- **Signature**: `class PackAuthoringDraft { indexFields(), value(), values(), generationKey(), assertOpen(), state(), snapshot(), apply() }`
- **Summary**: One bounded edit history and sparse changes.

### PackAuthoringError

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringError { code; expected; hint; actual?; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `PackAuthoringErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `actual` | no | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### PackAuthoringErrorCode

- **Kind**: `type`
- **Signature**: `type PackAuthoringErrorCode = | 'pack-module-not-found' | 'pack-package-id-invalid' | 'pack-package-id-collision' | 'pack-source-key-invalid' | 'pack-guid-collision' | 'pack-parent-not-found' | 'pack…`

### PackAuthoringGatewayPort

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringGatewayPort { execute; dispose? }`

| Member | Required | Type |
|---|---|---|
| `execute` | yes | `(operation: PackAuthoringOperation) => Promise<Result<TResult, PackAuthoringError>>` |
| `dispose` | no | `() => void` |

### PackAuthoringOperation

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringOperation { parametersOnly?; draft?; requestId; expectedRevision?; operation; subject?; sourcePath?; sourceRoot?, … (+10) }`

| Member | Required | Type |
|---|---|---|
| `parametersOnly` | no | `boolean` |
| `draft` | no | `PackDraftRequest` |
| `requestId` | yes | `string` |
| `expectedRevision` | no | `string` |
| `operation` | yes | `PackAuthoringOperationId` |
| `subject` | no | `string` |
| `sourcePath` | no | `string` |
| `sourceRoot` | no | `string` |
| `targetPath` | no | `string` |
| `packageId` | no | `string` |
| `parentPackageId` | no | `string` |
| `parent` | no | `string` |
| `sourceKey` | no | `string` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `format` | no | `'pack.ts' \| 'pack.json'` |
| `initialAssets` | no | `Readonly<Record<string, DirectPackJsonAsset>>` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `require` | no | `'identity' \| 'present' \| 'ready'` |

### PackAuthoringOperationId

- **Kind**: `type`
- **Signature**: `type PackAuthoringOperationId = (typeof PACK_AUTHORING_OPERATION_DESCRIPTORS)[number]['id']`

### PackAuthoringOperationResult

- **Kind**: `interface`
- **Signature**: `interface PackAuthoringOperationResult { draft?; operation; requestId; schemaVersion?; sourcePath?; targetPath?; revision?; packageId?, … (+19) }`

| Member | Required | Type |
|---|---|---|
| `draft` | no | `PackDraftSnapshot \| PackDraftUpdate \| { readonly closed: string }` |
| `operation` | yes | `PackAuthoringOperationId` |
| `requestId` | yes | `string` |
| `schemaVersion` | no | `AssetVerificationReport['schemaVersion']` |
| `sourcePath` | no | `string` |
| `targetPath` | no | `string` |
| `revision` | no | `string` |
| `packageId` | no | `string` |
| `parentPackageId` | no | `string` |
| `sourceKey` | no | `string` |
| `guid` | no | `string` |
| `format` | no | `'pack.ts' \| 'pack.json' \| 'direct' \| 'instance'` |
| `status` | no | `PackAuthoringResolutionStatus` |
| `kind` | no | `string` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `values` | no | `Readonly<Record<string, unknown>>` |
| `payload` | no | `Readonly<Record<string, unknown>>` |
| `catalogSubject` | no | `Readonly<Record<string, unknown>>` |
| `effectiveValues` | no | `Readonly<Record<string, unknown>>` |
| `parentChain` | no | `readonly string[]` |
| `assets` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `sources` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `diagnostics` | no | `readonly { readonly sourcePath: string; readonly error: PackAuthoringError; }[]` |
| `capabilities` | no | `readonly PackAuthoringOperationId[]` |
| `snapshot` | no | `{ readonly sourceCount: number; readonly assetCount: number; }` |
| `scope` | no | `AssetVerificationReport['scope']` |
| `summary` | no | `AssetVerificationReport['summary']` |

### PackAuthoringResolutionStatus

- **Kind**: `type`
- **Signature**: `type PackAuthoringResolutionStatus = 'identity' | 'present' | 'ready'`

### PackBuildContextWithoutParameters

- **Kind**: `interface`
- **Signature**: `interface PackBuildContextWithoutParameters { packageId }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |

### PackBuildContextWithParameters

- **Kind**: `interface`
- **Signature**: `interface PackBuildContextWithParameters { packageId; values }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `values` | yes | `PackBuildParameterValues<TParameters>` |

### PackBuildParameterValues

- **Kind**: `type`
- **Signature**: `type PackBuildParameterValues = PackParameterValues<Exclude<T[number], { readonly apply: PackParameterBinding }>[]>`

### PackBuildReadContext

- **Kind**: `interface`
- **Signature**: `interface PackBuildReadContext { task?; readByGuid }`

| Member | Required | Type |
|---|---|---|
| `task` | no | `Pick<TaskContext, 'aborted' \| 'yield'>` |
| `readByGuid` | yes | `(guid: AssetGuid) => Promise<Result<TAsset, unknown>>` |

### PackBuildResult

- **Kind**: `type`
- **Signature**: `type PackBuildResult = | Result<PackOutputMap, TError> | Promise<Result<PackOutputMap, TError>>`

### PackCookSource

- **Kind**: `interface`
- **Signature**: `interface PackCookSource { kind; execution; source }`
- **Summary**: Build-only custom source.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `execution` | yes | `'cooked'` |
| `source` | yes | `unknown` |

### PackDirectSubject

- **Kind**: `interface`
- **Signature**: `interface PackDirectSubject { format; packageId }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'direct'` |
| `packageId` | yes | `PackageId` |

### PackDraftAction

- **Kind**: `type`
- **Signature**: `type PackDraftAction = | 'open' | 'get' | 'edit' | 'generate' | 'save' | 'undo' | 'redo' | 'discard' | 'refresh' | 'close'`

### PackDraftDocument

- **Kind**: `interface`
- **Signature**: `interface PackDraftDocument { sourcePath; revision; packageId; format; fields; generationIdentity }`

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `revision` | yes | `string` |
| `packageId` | yes | `string` |
| `format` | yes | `'pack.ts' \| 'direct' \| 'instance'` |
| `fields` | yes | `readonly PackDraftField[]` |
| `generationIdentity` | yes | `string` |

### PackDraftField

- **Kind**: `interface`
- **Signature**: `interface PackDraftField { path }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `readonly string[]` |

### PackDraftGenerationInput

- **Kind**: `interface`
- **Signature**: `interface PackDraftGenerationInput { document; values; signal }`

| Member | Required | Type |
|---|---|---|
| `document` | yes | `PackDraftDocument` |
| `values` | yes | `Readonly<Record<string, PackParameterValue>>` |
| `signal` | yes | `AbortSignal` |

### PackDraftOwner

- **Kind**: `interface`
- **Signature**: `interface PackDraftOwner { generate; adopt; preview?; release?; save }`
- **Summary**: Source/build/preview owners are injected; this domain is equally usable from CLI and View.

| Member | Required | Type |
|---|---|---|
| `generate` | yes | `(input: PackDraftGenerationInput) => Promise<T>` |
| `adopt` | yes | `(result: T, values: Readonly<Record<string, PackParameterValue>>, signal: AbortS…) => Promise<void \| boolean>` |
| `preview` | no | `(field: PackDraftField, value: PackParameterValue) => Promise<void>` |
| `release` | no | `(result: T) => void` |
| `save` | yes | `(document: PackDraftDocument, changes: ReadonlyMap<string, PackParameterValue>) => Promise<PackDraftDocument>` |

### PackDraftReply

- **Kind**: `type`
- **Signature**: `type PackDraftReply = PackDraftSnapshot | PackDraftUpdate | { readonly closed: string }`

### PackDraftRequest

- **Kind**: `interface`
- **Signature**: `interface PackDraftRequest { action; sourcePath?; draftId?; field?; value?; discard? }`

| Member | Required | Type |
|---|---|---|
| `action` | yes | `PackDraftAction` |
| `sourcePath` | no | `string` |
| `draftId` | no | `string` |
| `field` | no | `string` |
| `value` | no | `unknown` |
| `discard` | no | `boolean` |

### PackDraftSnapshot

- **Kind**: `interface`
- **Signature**: `interface PackDraftSnapshot { id; sequence; sourcePath; revision; packageId; format; fields; values, … (+8) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `sequence` | yes | `number` |
| `sourcePath` | yes | `string` |
| `revision` | yes | `string` |
| `packageId` | yes | `string` |
| `format` | yes | `PackDraftDocument['format']` |
| `fields` | yes | `readonly PackDraftField[]` |
| `values` | yes | `Readonly<Record<string, PackParameterValue>>` |
| `unsaved` | yes | `boolean` |
| `needsGeneration` | yes | `boolean` |
| `generating` | yes | `boolean` |
| `canUndo` | yes | `boolean` |
| `canRedo` | yes | `boolean` |
| `conflicts` | yes | `readonly string[]` |
| `preview` | yes | `'ready' \| 'unavailable' \| 'pending'` |
| `error` | no | `PackAuthoringError` |

### PackDraftUpdate

- **Kind**: `type`
- **Signature**: `type PackDraftUpdate = Pick< PackDraftSnapshot, | 'id' | 'sequence' | 'revision' | 'unsaved' | 'needsGeneration' | 'generating' | 'canUndo' | 'canRedo' | 'conflicts' | 'preview' | 'error' > & { reado…`

### packGenerationValues

- **Kind**: `function`
- **Signature**: `(parameters: readonly PackParameterDefinition[], values: Readonly<Record<string, PackParameterValue>>) => Readonly<Record<string, PackParameterValue>>`
- **Summary**: Only opted-in live parameters are withheld.

### PackInstanceJson

- **Kind**: `interface`
- **Signature**: `interface PackInstanceJson { schemaVersion; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `string` |
| `parent` | yes | `string` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### PackOutput

- **Kind**: `type`
- **Signature**: `type PackOutput = Asset | PluginAssetSource | ParticleEffectAssetSource | PackCookSource`

### PackOutputMap

- **Kind**: `type`
- **Signature**: `type PackOutputMap = Readonly<Record<string, PackOutput>>`

### PackParameterBinding

- **Kind**: `interface`
- **Signature**: `interface PackParameterBinding { asset; path }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `string` |
| `path` | yes | `readonly string[]` |

### PackParameterDefinition

- **Kind**: `interface`
- **Signature**: `interface PackParameterDefinition { name; type; default; minimum?; maximum?; values?; kind?; apply? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `TName` |
| `type` | yes | `TType` |
| `default` | yes | `TDefault` |
| `minimum` | no | `number` |
| `maximum` | no | `number` |
| `values` | no | `readonly PackParameterScalar[]` |
| `kind` | no | `Asset['kind']` |
| `apply` | no | `'build' \| PackParameterBinding` |

### PackParameterInheritanceSubject

- **Kind**: `type`
- **Signature**: `type PackParameterInheritanceSubject = | PackParameterRootSubject | PackParameterInstanceSubject | PackDirectSubject`

### PackParameterInstanceSubject

- **Kind**: `interface`
- **Signature**: `interface PackParameterInstanceSubject { format; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'instance'` |
| `packageId` | yes | `PackageId` |
| `parent` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### PackParameterList

- **Kind**: `type`
- **Signature**: `type PackParameterList = readonly [PackParameterDefinition, ...PackParameterDefinition[]]`

### PackParameterRootSubject

- **Kind**: `interface`
- **Signature**: `interface PackParameterRootSubject { format; packageId; parameters }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'source'` |
| `packageId` | yes | `PackageId` |
| `parameters` | yes | `readonly PackParameterDefinition[]` |

### PackParameterScalar

- **Kind**: `type`
- **Signature**: `type PackParameterScalar = boolean | number | string`
- **Summary**: Values deliberately stay finite and serialisable at the authoring boundary.

### PackParameterSubjectReader

- **Kind**: `type`
- **Signature**: `type PackParameterSubjectReader = ( packageId: PackageId, ) => | PackParameterInheritanceSubject | undefined | Promise<PackParameterInheritanceSubject | undefined>`

### PackParameterType

- **Kind**: `type`
- **Signature**: `type PackParameterType = (typeof PACK_PARAMETER_TYPES)[number]`

### PackParameterValue

- **Kind**: `type`
- **Signature**: `type PackParameterValue = PackParameterScalar | readonly number[] | AssetGuid`

### PackParameterValueFor

- **Kind**: `type`
- **Signature**: `type PackParameterValueFor = T extends 'bool' ? boolean : T extends 'u32' | 'i32' | 'f32' | 'f64' ? number : T extends 'string' | 'enum' ? string : T extends 'vec2' ? readonly [number, number] : T ex…`

### PackParameterValues

- **Kind**: `type`
- **Signature**: `type PackParameterValues = Readonly<{ [TParameter in TParameters[number] as TParameter['name']]: TParameter extends { readonly type: infer TType extends PackParameterType; } ? TType extends 'enum' ? …`

### packSourceKeyFailure

- **Kind**: `function`
- **Signature**: `(sourceKey: unknown, where?: Readonly<Record<string, unknown>>) => { readonly code: "pack-source-key-invalid"; readonly expected: string; readonly hint: string; readonly detail: Readonly<Record<strin…`
- **Summary**: The one `pack-source-key-invalid` report; callers add where the key came from.

### ParsedDirectPackJson

- **Kind**: `interface`
- **Signature**: `interface ParsedDirectPackJson { format; schemaVersion; packageId; assets }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'direct'` |
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `PackageId` |
| `assets` | yes | `Readonly<Record<string, DirectPackJsonAsset>>` |

### ParsedPackInstanceJson

- **Kind**: `interface`
- **Signature**: `interface ParsedPackInstanceJson { format; schemaVersion; packageId; parent; values }`

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'instance'` |
| `schemaVersion` | yes | `'3.0.0'` |
| `packageId` | yes | `PackageId` |
| `parent` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, unknown>>` |

### ParsedPackJson

- **Kind**: `type`
- **Signature**: `type ParsedPackJson = ParsedDirectPackJson | ParsedPackInstanceJson`

### parsePackSourceJson

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<ParsedPackJson, PackAuthoringError>`
- **Summary**: Parse the two mutually exclusive v3 pack.json branches.

### ParticleEffectAssetSource

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAssetSource { kind; source }`
- **Summary**: Built-in particle authoring data; its standard producer owns Native Cook.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'particle-effect'` |
| `source` | yes | `unknown` |

### PluginAssetSource

- **Kind**: `interface`
- **Signature**: `interface PluginAssetSource { kind; module; config?; toolContract? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'plugin'` |
| `module` | yes | `PluginModuleReference` |
| `config` | no | `PluginConfigValue` |
| `toolContract` | no | `PluginModuleReference \| ToolCommandContract` |

### PluginModuleReference

- **Kind**: `interface`
- **Signature**: `interface PluginModuleReference { specifier; export? }`

| Member | Required | Type |
|---|---|---|
| `specifier` | yes | `string` |
| `export` | no | `string` |

### PluginSourceError

- **Kind**: `interface`
- **Signature**: `interface PluginSourceError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'plugin-source-invalid'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly path: string; readonly reason: string }` |

### projectDirectPackJson

- **Kind**: `function`
- **Signature**: `(value: ParsedDirectPackJson) => DirectPackProjection`
- **Summary**: Add the computed GUIDs needed by the ordinary Pack v2 publication path.

### projectScriptablePackMeta

- **Kind**: `function`
- **Signature**: `(definition: AnyScriptablePackDefinition, sourcePath: string) => ScriptablePackSourceMeta`
- **Summary**: Ephemeral scan evidence; it intentionally contains no output GUID table.

### projectScriptablePackRuntimeOutputs

- **Kind**: `function`
- **Signature**: `(definition: Pick<AnyScriptablePackDefinition, "packageId" | "runtime">) => readonly { readonly guid: string; readonly sourceKey: string; readonly kind: string; }[]`

### projectScriptablePackSceneComponents

- **Kind**: `function`
- **Signature**: `(components: readonly ScriptablePackSceneComponentInput[] | undefined) => readonly ScriptablePackSceneComponent[]`

### ResolvedPackParameterInheritance

- **Kind**: `interface`
- **Signature**: `interface ResolvedPackParameterInheritance { packageId; rootPackageId; values; parentChain; parameters }`

| Member | Required | Type |
|---|---|---|
| `packageId` | yes | `PackageId` |
| `rootPackageId` | yes | `PackageId` |
| `values` | yes | `Readonly<Record<string, PackParameterValue>>` |
| `parentChain` | yes | `readonly string[]` |
| `parameters` | yes | `readonly PackParameterDefinition[]` |

### resolvePackParameterInheritance

- **Kind**: `function`
- **Signature**: `(subject: PackParameterInheritanceSubject, readParent: PackParameterSubjectReader) => Promise<Result<ResolvedPackParameterInheritance, PackAuthoringError>>`
- **Summary**: Resolve one finite parent chain.

### resolvePackParameterValues

- **Kind**: `function`
- **Signature**: `(definition: ScriptablePackDefinition<NonEmptyParameters>, overrides?: unknown, inheritedValues?: Readonly<Record<string, PackParameterValue>>) => Result<PackParameterValues<NonEmptyParameters>, Pack…`
- **Summary**: Resolve defaults plus a sparse instance override with shallow replacement.

### SCRIPTABLE_PACK_ASSET_KINDS

- **Kind**: `const`
- **Signature**: `readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton", "cloth", "soft-body",…`

### SCRIPTABLE_PACK_CAPABILITY_MANIFEST

- **Kind**: `const`
- **Signature**: `{ readonly assetKinds: readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton"…`

### ScriptablePackAssetKind

- **Kind**: `type`
- **Signature**: `type ScriptablePackAssetKind = Asset['kind']`
- **Summary**: Pack discovery and producers expose the same ordered vocabulary as built-in assets.

### ScriptablePackDefinition

- **Kind**: `type`
- **Signature**: `type ScriptablePackDefinition = PackDefinitionBase & (TParameters extends readonly PackParameterDefinition[] ? { readonly parameters: TParameters; readonly build: (context: PackBuildContextWithParame…`

### ScriptablePackReadError

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackReadError { code; expected; hint; detail? }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `string` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | no | `unknown` |

### ScriptablePackRuntime

- **Kind**: `type`
- **Signature**: `type ScriptablePackRuntime = ScriptablePackRuntimeBase & ( | { readonly execution?: 'task-worker'; readonly outputs?: never; readonly export?: never; } | { readonly execution?: 'task-worker'; readonl…`

### ScriptablePackRuntimeOutputs

- **Kind**: `type`
- **Signature**: `type ScriptablePackRuntimeOutputs = Readonly< Record<string, Exclude<Asset['kind'], 'plugin'>> >`

### ScriptablePackSceneComponent

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSceneComponent { name; fields }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `Readonly<Record<string, string>>` |

### ScriptablePackSceneComponentInput

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSceneComponentInput { name; fields }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `Readonly<Record<string, string \| { readonly type: string }>>` |

### ScriptablePackSourceClosureEntry

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **Summary**: Source closure evidence used to fence one isolated build generation.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `digest` | yes | `string` |

### ScriptablePackSourceMeta

- **Kind**: `interface`
- **Signature**: `interface ScriptablePackSourceMeta { schemaVersion; kind; packageId; source; plugins?; parameters?; runtime? }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `kind` | yes | `'scriptable-pack-source'` |
| `packageId` | yes | `string` |
| `source` | yes | `string` |
| `plugins` | no | `true` |
| `parameters` | no | `readonly Readonly<Record<string, unknown>>[]` |
| `runtime` | no | `ScriptablePackRuntime` |

### suggestPackSourceKey

- **Kind**: `function`
- **Signature**: `(value: string) => string | undefined`
- **Summary**: Nearest valid key for a rejected one: camelCase and spaces become kebab-case.

### TEXTURE_CONTENT_SOURCE_KEY_PREFIX

- **Kind**: `const`
- **Signature**: `"texture-content/"`
- **Summary**: Prefix of the sourceKey that names a texture by its content instead of its source.

### textureContentIdentity

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, settings: Readonly<Record<string, string | number | boolean>>) => { readonly sourceKey: string; readonly guid: string; }`
- **Summary**: Identity of a texture defined only by what the runtime receives: the source bytes and every setting that changes how they decode.

### validatePackDefinition

- **Kind**: `function`
- **Signature**: `(value: unknown, sourcePath?: string) => Result<AnyScriptablePackDefinition, PackAuthoringError>`
- **Summary**: Runtime validation used by the isolated module loader and source scanner.

### validateParameterDefinitions

- **Kind**: `function`
- **Signature**: `(parameters: unknown, propertyPath?: string) => Result<readonly PackParameterDefinition[], PackAuthoringError>`

### validatePhaseOutputs

- **Kind**: `function`
- **Signature**: `(generated: PackOutputMap, declared: ScriptablePackRuntimeOutputs, phase: "build" | "runtime") => Result<PackOutputMap, PackAuthoringError>`

### validatePluginAsset

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<PluginAsset, PluginSourceError>`

### validatePluginAssetSource

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<PluginAssetSource, PluginSourceError>`
