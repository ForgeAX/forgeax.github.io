# @forgeax/engine/pack/source

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 101 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/pack/source';
```

## 导出符号

### AnyScriptablePackDefinition

- **类型**: `type`
- **签名**: `type AnyScriptablePackDefinition = | ScriptablePackDefinition<PackParameterList> | ScriptablePackDefinition<undefined>`
- **说明**: Union used only at orchestration boundaries that accept either source form.

### applyPackParameterBindings

- **类型**: `function`
- **签名**: `(parameters: readonly PackParameterDefinition[], outputs: PackOutputMap, values: Readonly<Record<string, PackParameterValue>>) => Result<PackOutputMap, PackAuthoringError>`
- **说明**: Copy touched paths only.

### AssetGuid

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<AssetGuid, PackError>; readonly format: (guid: AssetGuid) => string; readonly equals: (a: AssetGuid, b: AssetGuid) => boolean; readonly random: () =…`
- **说明**: Asset byte identity is declared by the realm-neutral Types contract.

### AssetReader

- **类型**: `interface`
- **签名**: `interface AssetReader { readByGuid }`
- **说明**: AssetReader is intentionally a small, realm-neutral source boundary.

| 成员 | 必填 | 类型 |
|---|---|---|
| `readByGuid` | 是 | `(guid: AssetGuidBrand) => Promise<Result<TAsset, ScriptablePackReadError>>` |

### createPackAuthoringGateway

- **类型**: `function`
- **签名**: `<TResult = unknown>(port: PackAuthoringGatewayPort<TResult>) => PackAuthoringGatewayPort<TResult>`
- **说明**: One idempotent gateway wrapper shared by Editor and CLI adapters.

### definePack

- **类型**: `function`
- **签名**: `{ (definition: NoParameterPackInput): ScriptablePackDefinition<undefined>; <const TParameters extends NonEmptyParameters>(definition: ScriptablePackDefinitionInput<TParameters>): ScriptablePackDefini…`
- **说明**: Define the only executable authoring shape.

### definePackageId

- **类型**: `function`
- **签名**: `(value: string | PackageId) => PackageId`
- **说明**: Convert a UUID literal into the distinct Pack-level identity brand.

### DirectPackAssetProjection

- **类型**: `interface`
- **签名**: `interface DirectPackAssetProjection { guid; sourceKey }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `sourceKey` | 是 | `string` |

### DirectPackJson

- **类型**: `interface`
- **签名**: `interface DirectPackJson { schemaVersion; packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `string` |
| `assets` | 是 | `Readonly< Record<string, Omit<DirectPackJsonAsset, 'refs'> & { readonly refs?: readonly string[] }>…` |

### DirectPackJsonAsset

- **类型**: `interface`
- **签名**: `interface DirectPackJsonAsset { kind; payload; refs; name?; artifacts? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `payload` | 是 | `Readonly<Record<string, unknown>>` |
| `refs` | 是 | `readonly string[]` |
| `name` | 否 | `string` |
| `artifacts` | 否 | `Readonly<Record<string, Readonly<Record<string, unknown>>>>` |

### DirectPackProjection

- **类型**: `interface`
- **签名**: `interface DirectPackProjection { packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `string` |
| `assets` | 是 | `readonly DirectPackAssetProjection[]` |

### executePackBuild

- **类型**: `function`
- **签名**: `(definition: AnyScriptablePackDefinition, context: PackBuildContextWithoutParameters & { readonly values?: Readonly<Record<string, PackParameterValue>>; }, phase?: "build" | "runtime") => Promise<Res…`
- **说明**: Shared by offline and runtime producers; user build functions stay unchanged.

### gpuTextureOutputs

- **类型**: `function`
- **签名**: `(packageId: PackageId, name: string, recipe: Omit<TextureGeneratorAsset, "kind">) => Readonly<Record<string, Asset>>`
- **说明**: Expand declarations only.

### GuidResult

- **类型**: `type`
- **签名**: `type GuidResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E }`
- **说明**: Minimal Result alias for this module (structurally compatible with ScanResult).

### isScriptablePackAssetKind

- **类型**: `function`
- **签名**: `(value: string) => value is ScriptablePackAssetKind`

### isTextureContentDeclaration

- **类型**: `function`
- **签名**: `(output: { readonly guid: string; readonly kind: string; readonly sourceKey?: string | undefined; }) => boolean`
- **说明**: True when a declared output is a content-identified texture whose GUID is the one its sourceKey derives.

### isValidPackSourceKey

- **类型**: `function`
- **签名**: `(value: unknown) => value is string`

### lowerPluginConfig

- **类型**: `function`
- **签名**: `(value: unknown) => Result<{ readonly config: PluginConfigValue; readonly refs: readonly string[]; }, PluginSourceError>`

### lowerPluginToolContract

- **类型**: `function`
- **签名**: `(contract: ToolCommandContract, resolve: (module: PluginModuleReference) => string) => Result<ToolCommandContract, PluginSourceError>`
- **说明**: Pure executor-reference lowering shared by static delivery and runtime source admission.

### normalizeParameterValue

- **类型**: `function`
- **签名**: `(parameter: PackParameterDefinition, value: unknown, propertyPath: string) => Result<PackParameterValue, PackAuthoringError>`

### PACK_AUTHORING_OPERATION_DESCRIPTORS

- **类型**: `const`
- **签名**: `readonly [{ readonly id: "asset.list"; readonly domain: "asset"; readonly readOnly: true; readonly requiresRevision: false; }, { readonly id: "asset.inspect"; readonly domain: "asset"; readonly readO…`
- **说明**: Operation semantics are owned here; adapters derive discovery from these facts.

### PACK_AUTHORING_OPERATION_IDS

- **类型**: `const`
- **签名**: `("asset.list" | "asset.inspect" | "asset.resolve" | "asset.verify" | "asset.source.create" | "asset.source.clone" | "asset.source.import" | "asset.source.instance.create" | "asset.source.values.apply…`

### PACK_DRAFT_CHANGED_TOPIC

- **类型**: `const`
- **签名**: `"engine.workspace.pack-draft.changed"`

### PACK_PARAMETER_TYPES

- **类型**: `const`
- **签名**: `readonly ["bool", "u32", "i32", "f32", "f64", "string", "enum", "vec2", "vec3", "vec4", "color", "asset-guid"]`

### PACK_SOURCE_KEY_RE

- **类型**: `const`
- **签名**: `RegExp`
- **说明**: Stable author-owned output identity.

### PackageId

- **类型**: `const`
- **签名**: `{ readonly parse: (dashForm: string) => GuidResult<PackageId, PackError>; readonly format: (value: PackageId) => string; readonly random: () => PackageId; }`
- **说明**: Pack-level identity.

### PackAuthoringDraft

- **类型**: `class`
- **签名**: `class PackAuthoringDraft { indexFields(), value(), values(), generationKey(), assertOpen(), state(), snapshot(), apply() }`
- **说明**: One bounded edit history and sparse changes.

### PackAuthoringError

- **类型**: `interface`
- **签名**: `interface PackAuthoringError { code; expected; hint; actual?; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `PackAuthoringErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `actual` | 否 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### PackAuthoringErrorCode

- **类型**: `type`
- **签名**: `type PackAuthoringErrorCode = | 'pack-module-not-found' | 'pack-package-id-invalid' | 'pack-package-id-collision' | 'pack-source-key-invalid' | 'pack-guid-collision' | 'pack-parent-not-found' | 'pack…`

### PackAuthoringGatewayPort

- **类型**: `interface`
- **签名**: `interface PackAuthoringGatewayPort { execute; dispose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `execute` | 是 | `(operation: PackAuthoringOperation) => Promise<Result<TResult, PackAuthoringError>>` |
| `dispose` | 否 | `() => void` |

### PackAuthoringOperation

- **类型**: `interface`
- **签名**: `interface PackAuthoringOperation { parametersOnly?; draft?; requestId; expectedRevision?; operation; subject?; sourcePath?; sourceRoot?, … (+10) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parametersOnly` | 否 | `boolean` |
| `draft` | 否 | `PackDraftRequest` |
| `requestId` | 是 | `string` |
| `expectedRevision` | 否 | `string` |
| `operation` | 是 | `PackAuthoringOperationId` |
| `subject` | 否 | `string` |
| `sourcePath` | 否 | `string` |
| `sourceRoot` | 否 | `string` |
| `targetPath` | 否 | `string` |
| `packageId` | 否 | `string` |
| `parentPackageId` | 否 | `string` |
| `parent` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `format` | 否 | `'pack.ts' \| 'pack.json'` |
| `initialAssets` | 否 | `Readonly<Record<string, DirectPackJsonAsset>>` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `require` | 否 | `'identity' \| 'present' \| 'ready'` |

### PackAuthoringOperationId

- **类型**: `type`
- **签名**: `type PackAuthoringOperationId = (typeof PACK_AUTHORING_OPERATION_DESCRIPTORS)[number]['id']`

### PackAuthoringOperationResult

- **类型**: `interface`
- **签名**: `interface PackAuthoringOperationResult { draft?; operation; requestId; schemaVersion?; sourcePath?; targetPath?; revision?; packageId?, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `draft` | 否 | `PackDraftSnapshot \| PackDraftUpdate \| { readonly closed: string }` |
| `operation` | 是 | `PackAuthoringOperationId` |
| `requestId` | 是 | `string` |
| `schemaVersion` | 否 | `AssetVerificationReport['schemaVersion']` |
| `sourcePath` | 否 | `string` |
| `targetPath` | 否 | `string` |
| `revision` | 否 | `string` |
| `packageId` | 否 | `string` |
| `parentPackageId` | 否 | `string` |
| `sourceKey` | 否 | `string` |
| `guid` | 否 | `string` |
| `format` | 否 | `'pack.ts' \| 'pack.json' \| 'direct' \| 'instance'` |
| `status` | 否 | `PackAuthoringResolutionStatus` |
| `kind` | 否 | `string` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `values` | 否 | `Readonly<Record<string, unknown>>` |
| `payload` | 否 | `Readonly<Record<string, unknown>>` |
| `catalogSubject` | 否 | `Readonly<Record<string, unknown>>` |
| `effectiveValues` | 否 | `Readonly<Record<string, unknown>>` |
| `parentChain` | 否 | `readonly string[]` |
| `assets` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `sources` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `diagnostics` | 否 | `readonly { readonly sourcePath: string; readonly error: PackAuthoringError; }[]` |
| `capabilities` | 否 | `readonly PackAuthoringOperationId[]` |
| `snapshot` | 否 | `{ readonly sourceCount: number; readonly assetCount: number; }` |
| `scope` | 否 | `AssetVerificationReport['scope']` |
| `summary` | 否 | `AssetVerificationReport['summary']` |

### PackAuthoringResolutionStatus

- **类型**: `type`
- **签名**: `type PackAuthoringResolutionStatus = 'identity' | 'present' | 'ready'`

### PackBuildContextWithoutParameters

- **类型**: `interface`
- **签名**: `interface PackBuildContextWithoutParameters { packageId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |

### PackBuildContextWithParameters

- **类型**: `interface`
- **签名**: `interface PackBuildContextWithParameters { packageId; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `values` | 是 | `PackBuildParameterValues<TParameters>` |

### PackBuildParameterValues

- **类型**: `type`
- **签名**: `type PackBuildParameterValues = PackParameterValues<Exclude<T[number], { readonly apply: PackParameterBinding }>[]>`

### PackBuildReadContext

- **类型**: `interface`
- **签名**: `interface PackBuildReadContext { task?; readByGuid }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `task` | 否 | `Pick<TaskContext, 'aborted' \| 'yield'>` |
| `readByGuid` | 是 | `(guid: AssetGuid) => Promise<Result<TAsset, unknown>>` |

### PackBuildResult

- **类型**: `type`
- **签名**: `type PackBuildResult = | Result<PackOutputMap, TError> | Promise<Result<PackOutputMap, TError>>`

### PackCookSource

- **类型**: `interface`
- **签名**: `interface PackCookSource { kind; execution; source }`
- **说明**: Build-only custom source.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `execution` | 是 | `'cooked'` |
| `source` | 是 | `unknown` |

### PackDirectSubject

- **类型**: `interface`
- **签名**: `interface PackDirectSubject { format; packageId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'direct'` |
| `packageId` | 是 | `PackageId` |

### PackDraftAction

- **类型**: `type`
- **签名**: `type PackDraftAction = | 'open' | 'get' | 'edit' | 'generate' | 'save' | 'undo' | 'redo' | 'discard' | 'refresh' | 'close'`

### PackDraftDocument

- **类型**: `interface`
- **签名**: `interface PackDraftDocument { sourcePath; revision; packageId; format; fields; generationIdentity }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `revision` | 是 | `string` |
| `packageId` | 是 | `string` |
| `format` | 是 | `'pack.ts' \| 'direct' \| 'instance'` |
| `fields` | 是 | `readonly PackDraftField[]` |
| `generationIdentity` | 是 | `string` |

### PackDraftField

- **类型**: `interface`
- **签名**: `interface PackDraftField { path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `readonly string[]` |

### PackDraftGenerationInput

- **类型**: `interface`
- **签名**: `interface PackDraftGenerationInput { document; values; signal }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `document` | 是 | `PackDraftDocument` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `signal` | 是 | `AbortSignal` |

### PackDraftOwner

- **类型**: `interface`
- **签名**: `interface PackDraftOwner { generate; adopt; preview?; release?; save }`
- **说明**: Source/build/preview owners are injected; this domain is equally usable from CLI and View.

| 成员 | 必填 | 类型 |
|---|---|---|
| `generate` | 是 | `(input: PackDraftGenerationInput) => Promise<T>` |
| `adopt` | 是 | `(result: T, values: Readonly<Record<string, PackParameterValue>>, signal: AbortS…) => Promise<void \| boolean>` |
| `preview` | 否 | `(field: PackDraftField, value: PackParameterValue) => Promise<void>` |
| `release` | 否 | `(result: T) => void` |
| `save` | 是 | `(document: PackDraftDocument, changes: ReadonlyMap<string, PackParameterValue>) => Promise<PackDraftDocument>` |

### PackDraftReply

- **类型**: `type`
- **签名**: `type PackDraftReply = PackDraftSnapshot | PackDraftUpdate | { readonly closed: string }`

### PackDraftRequest

- **类型**: `interface`
- **签名**: `interface PackDraftRequest { action; sourcePath?; draftId?; field?; value?; discard? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `action` | 是 | `PackDraftAction` |
| `sourcePath` | 否 | `string` |
| `draftId` | 否 | `string` |
| `field` | 否 | `string` |
| `value` | 否 | `unknown` |
| `discard` | 否 | `boolean` |

### PackDraftSnapshot

- **类型**: `interface`
- **签名**: `interface PackDraftSnapshot { id; sequence; sourcePath; revision; packageId; format; fields; values, … (+8) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `sequence` | 是 | `number` |
| `sourcePath` | 是 | `string` |
| `revision` | 是 | `string` |
| `packageId` | 是 | `string` |
| `format` | 是 | `PackDraftDocument['format']` |
| `fields` | 是 | `readonly PackDraftField[]` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `unsaved` | 是 | `boolean` |
| `needsGeneration` | 是 | `boolean` |
| `generating` | 是 | `boolean` |
| `canUndo` | 是 | `boolean` |
| `canRedo` | 是 | `boolean` |
| `conflicts` | 是 | `readonly string[]` |
| `preview` | 是 | `'ready' \| 'unavailable' \| 'pending'` |
| `error` | 否 | `PackAuthoringError` |

### PackDraftUpdate

- **类型**: `type`
- **签名**: `type PackDraftUpdate = Pick< PackDraftSnapshot, | 'id' | 'sequence' | 'revision' | 'unsaved' | 'needsGeneration' | 'generating' | 'canUndo' | 'canRedo' | 'conflicts' | 'preview' | 'error' > & { reado…`

### packGenerationValues

- **类型**: `function`
- **签名**: `(parameters: readonly PackParameterDefinition[], values: Readonly<Record<string, PackParameterValue>>) => Readonly<Record<string, PackParameterValue>>`
- **说明**: Only opted-in live parameters are withheld.

### PackInstanceJson

- **类型**: `interface`
- **签名**: `interface PackInstanceJson { schemaVersion; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `string` |
| `parent` | 是 | `string` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### PackOutput

- **类型**: `type`
- **签名**: `type PackOutput = Asset | PluginAssetSource | ParticleEffectAssetSource | PackCookSource`

### PackOutputMap

- **类型**: `type`
- **签名**: `type PackOutputMap = Readonly<Record<string, PackOutput>>`

### PackParameterBinding

- **类型**: `interface`
- **签名**: `interface PackParameterBinding { asset; path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `string` |
| `path` | 是 | `readonly string[]` |

### PackParameterDefinition

- **类型**: `interface`
- **签名**: `interface PackParameterDefinition { name; type; default; minimum?; maximum?; values?; kind?; apply? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `TName` |
| `type` | 是 | `TType` |
| `default` | 是 | `TDefault` |
| `minimum` | 否 | `number` |
| `maximum` | 否 | `number` |
| `values` | 否 | `readonly PackParameterScalar[]` |
| `kind` | 否 | `Asset['kind']` |
| `apply` | 否 | `'build' \| PackParameterBinding` |

### PackParameterInheritanceSubject

- **类型**: `type`
- **签名**: `type PackParameterInheritanceSubject = | PackParameterRootSubject | PackParameterInstanceSubject | PackDirectSubject`

### PackParameterInstanceSubject

- **类型**: `interface`
- **签名**: `interface PackParameterInstanceSubject { format; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'instance'` |
| `packageId` | 是 | `PackageId` |
| `parent` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### PackParameterList

- **类型**: `type`
- **签名**: `type PackParameterList = readonly [PackParameterDefinition, ...PackParameterDefinition[]]`

### PackParameterRootSubject

- **类型**: `interface`
- **签名**: `interface PackParameterRootSubject { format; packageId; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'source'` |
| `packageId` | 是 | `PackageId` |
| `parameters` | 是 | `readonly PackParameterDefinition[]` |

### PackParameterScalar

- **类型**: `type`
- **签名**: `type PackParameterScalar = boolean | number | string`
- **说明**: Values deliberately stay finite and serialisable at the authoring boundary.

### PackParameterSubjectReader

- **类型**: `type`
- **签名**: `type PackParameterSubjectReader = ( packageId: PackageId, ) => | PackParameterInheritanceSubject | undefined | Promise<PackParameterInheritanceSubject | undefined>`

### PackParameterType

- **类型**: `type`
- **签名**: `type PackParameterType = (typeof PACK_PARAMETER_TYPES)[number]`

### PackParameterValue

- **类型**: `type`
- **签名**: `type PackParameterValue = PackParameterScalar | readonly number[] | AssetGuid`

### PackParameterValueFor

- **类型**: `type`
- **签名**: `type PackParameterValueFor = T extends 'bool' ? boolean : T extends 'u32' | 'i32' | 'f32' | 'f64' ? number : T extends 'string' | 'enum' ? string : T extends 'vec2' ? readonly [number, number] : T ex…`

### PackParameterValues

- **类型**: `type`
- **签名**: `type PackParameterValues = Readonly<{ [TParameter in TParameters[number] as TParameter['name']]: TParameter extends { readonly type: infer TType extends PackParameterType; } ? TType extends 'enum' ? …`

### packSourceKeyFailure

- **类型**: `function`
- **签名**: `(sourceKey: unknown, where?: Readonly<Record<string, unknown>>) => { readonly code: "pack-source-key-invalid"; readonly expected: string; readonly hint: string; readonly detail: Readonly<Record<strin…`
- **说明**: The one `pack-source-key-invalid` report; callers add where the key came from.

### ParsedDirectPackJson

- **类型**: `interface`
- **签名**: `interface ParsedDirectPackJson { format; schemaVersion; packageId; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'direct'` |
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `PackageId` |
| `assets` | 是 | `Readonly<Record<string, DirectPackJsonAsset>>` |

### ParsedPackInstanceJson

- **类型**: `interface`
- **签名**: `interface ParsedPackInstanceJson { format; schemaVersion; packageId; parent; values }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'instance'` |
| `schemaVersion` | 是 | `'3.0.0'` |
| `packageId` | 是 | `PackageId` |
| `parent` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, unknown>>` |

### ParsedPackJson

- **类型**: `type`
- **签名**: `type ParsedPackJson = ParsedDirectPackJson | ParsedPackInstanceJson`

### parsePackSourceJson

- **类型**: `function`
- **签名**: `(value: unknown) => Result<ParsedPackJson, PackAuthoringError>`
- **说明**: Parse the two mutually exclusive v3 pack.json branches.

### ParticleEffectAssetSource

- **类型**: `interface`
- **签名**: `interface ParticleEffectAssetSource { kind; source }`
- **说明**: Built-in particle authoring data; its standard producer owns Native Cook.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'particle-effect'` |
| `source` | 是 | `unknown` |

### PluginAssetSource

- **类型**: `interface`
- **签名**: `interface PluginAssetSource { kind; module; config?; toolContract? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'plugin'` |
| `module` | 是 | `PluginModuleReference` |
| `config` | 否 | `PluginConfigValue` |
| `toolContract` | 否 | `PluginModuleReference \| ToolCommandContract` |

### PluginModuleReference

- **类型**: `interface`
- **签名**: `interface PluginModuleReference { specifier; export? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `specifier` | 是 | `string` |
| `export` | 否 | `string` |

### PluginSourceError

- **类型**: `interface`
- **签名**: `interface PluginSourceError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'plugin-source-invalid'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly path: string; readonly reason: string }` |

### projectDirectPackJson

- **类型**: `function`
- **签名**: `(value: ParsedDirectPackJson) => DirectPackProjection`
- **说明**: Add the computed GUIDs needed by the ordinary Pack v2 publication path.

### projectScriptablePackMeta

- **类型**: `function`
- **签名**: `(definition: AnyScriptablePackDefinition, sourcePath: string) => ScriptablePackSourceMeta`
- **说明**: Ephemeral scan evidence; it intentionally contains no output GUID table.

### projectScriptablePackRuntimeOutputs

- **类型**: `function`
- **签名**: `(definition: Pick<AnyScriptablePackDefinition, "packageId" | "runtime">) => readonly { readonly guid: string; readonly sourceKey: string; readonly kind: string; }[]`

### projectScriptablePackSceneComponents

- **类型**: `function`
- **签名**: `(components: readonly ScriptablePackSceneComponentInput[] | undefined) => readonly ScriptablePackSceneComponent[]`

### ResolvedPackParameterInheritance

- **类型**: `interface`
- **签名**: `interface ResolvedPackParameterInheritance { packageId; rootPackageId; values; parentChain; parameters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `packageId` | 是 | `PackageId` |
| `rootPackageId` | 是 | `PackageId` |
| `values` | 是 | `Readonly<Record<string, PackParameterValue>>` |
| `parentChain` | 是 | `readonly string[]` |
| `parameters` | 是 | `readonly PackParameterDefinition[]` |

### resolvePackParameterInheritance

- **类型**: `function`
- **签名**: `(subject: PackParameterInheritanceSubject, readParent: PackParameterSubjectReader) => Promise<Result<ResolvedPackParameterInheritance, PackAuthoringError>>`
- **说明**: Resolve one finite parent chain.

### resolvePackParameterValues

- **类型**: `function`
- **签名**: `(definition: ScriptablePackDefinition<NonEmptyParameters>, overrides?: unknown, inheritedValues?: Readonly<Record<string, PackParameterValue>>) => Result<PackParameterValues<NonEmptyParameters>, Pack…`
- **说明**: Resolve defaults plus a sparse instance override with shallow replacement.

### SCRIPTABLE_PACK_ASSET_KINDS

- **类型**: `const`
- **签名**: `readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton", "cloth", "soft-body",…`

### SCRIPTABLE_PACK_CAPABILITY_MANIFEST

- **类型**: `const`
- **签名**: `{ readonly assetKinds: readonly ["plugin", "mesh", "material", "scene", "texture", "texture-generator", "gpu-texture", "equirect", "sampler", "font", "render-pipeline", "tileset", "video", "skeleton"…`

### ScriptablePackAssetKind

- **类型**: `type`
- **签名**: `type ScriptablePackAssetKind = Asset['kind']`
- **说明**: Pack discovery and producers expose the same ordered vocabulary as built-in assets.

### ScriptablePackDefinition

- **类型**: `type`
- **签名**: `type ScriptablePackDefinition = PackDefinitionBase & (TParameters extends readonly PackParameterDefinition[] ? { readonly parameters: TParameters; readonly build: (context: PackBuildContextWithParame…`

### ScriptablePackReadError

- **类型**: `interface`
- **签名**: `interface ScriptablePackReadError { code; expected; hint; detail? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `string` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 否 | `unknown` |

### ScriptablePackRuntime

- **类型**: `type`
- **签名**: `type ScriptablePackRuntime = ScriptablePackRuntimeBase & ( | { readonly execution?: 'task-worker'; readonly outputs?: never; readonly export?: never; } | { readonly execution?: 'task-worker'; readonl…`

### ScriptablePackRuntimeOutputs

- **类型**: `type`
- **签名**: `type ScriptablePackRuntimeOutputs = Readonly< Record<string, Exclude<Asset['kind'], 'plugin'>> >`

### ScriptablePackSceneComponent

- **类型**: `interface`
- **签名**: `interface ScriptablePackSceneComponent { name; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `Readonly<Record<string, string>>` |

### ScriptablePackSceneComponentInput

- **类型**: `interface`
- **签名**: `interface ScriptablePackSceneComponentInput { name; fields }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `Readonly<Record<string, string \| { readonly type: string }>>` |

### ScriptablePackSourceClosureEntry

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceClosureEntry { path; digest }`
- **说明**: Source closure evidence used to fence one isolated build generation.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `digest` | 是 | `string` |

### ScriptablePackSourceMeta

- **类型**: `interface`
- **签名**: `interface ScriptablePackSourceMeta { schemaVersion; kind; packageId; source; plugins?; parameters?; runtime? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `kind` | 是 | `'scriptable-pack-source'` |
| `packageId` | 是 | `string` |
| `source` | 是 | `string` |
| `plugins` | 否 | `true` |
| `parameters` | 否 | `readonly Readonly<Record<string, unknown>>[]` |
| `runtime` | 否 | `ScriptablePackRuntime` |

### suggestPackSourceKey

- **类型**: `function`
- **签名**: `(value: string) => string | undefined`
- **说明**: Nearest valid key for a rejected one: camelCase and spaces become kebab-case.

### TEXTURE_CONTENT_SOURCE_KEY_PREFIX

- **类型**: `const`
- **签名**: `"texture-content/"`
- **说明**: Prefix of the sourceKey that names a texture by its content instead of its source.

### textureContentIdentity

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, settings: Readonly<Record<string, string | number | boolean>>) => { readonly sourceKey: string; readonly guid: string; }`
- **说明**: Identity of a texture defined only by what the runtime receives: the source bytes and every setting that changes how they decode.

### validatePackDefinition

- **类型**: `function`
- **签名**: `(value: unknown, sourcePath?: string) => Result<AnyScriptablePackDefinition, PackAuthoringError>`
- **说明**: Runtime validation used by the isolated module loader and source scanner.

### validateParameterDefinitions

- **类型**: `function`
- **签名**: `(parameters: unknown, propertyPath?: string) => Result<readonly PackParameterDefinition[], PackAuthoringError>`

### validatePhaseOutputs

- **类型**: `function`
- **签名**: `(generated: PackOutputMap, declared: ScriptablePackRuntimeOutputs, phase: "build" | "runtime") => Result<PackOutputMap, PackAuthoringError>`

### validatePluginAsset

- **类型**: `function`
- **签名**: `(value: unknown) => Result<PluginAsset, PluginSourceError>`

### validatePluginAssetSource

- **类型**: `function`
- **签名**: `(value: unknown) => Result<PluginAssetSource, PluginSourceError>`
