# @forgeax/engine/tool-runtime

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 98 个导出

Realm-neutral typed tool contributions and terminal contracts for AI authoring.

```ts
import { ... } from '@forgeax/engine/tool-runtime';
```

## 导出符号

### artifactIncompleteError

- **类型**: `const`
- **签名**: `(missing: readonly ToolEvidenceKind[], runId: string) => ToolRuntimeError`

### ArtifactRef

- **类型**: `interface`
- **签名**: `interface ArtifactRef { kind; digest; uri?; mediaType?; sizeBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `ToolEvidenceKind \| 'tool-result' \| 'receipt'` |
| `digest` | 是 | `string` |
| `uri` | 否 | `string` |
| `mediaType` | 否 | `string` |
| `sizeBytes` | 否 | `number` |

### cancellationError

- **类型**: `const`
- **签名**: `(reason: string) => ToolRuntimeError`

### capabilityUnavailableError

- **类型**: `const`
- **签名**: `(capability: string, realm: ToolRealm) => ToolRuntimeError`

### cleanupError

- **类型**: `const`
- **签名**: `(runId: string, message: string) => ToolRuntimeError`

### commandContribution

- **类型**: `function`
- **签名**: `(declaration: ToolCommandDeclaration, load?: () => Promise<ToolExecutor<unknown, unknown>>) => ToolContribution<unknown, unknown>`
- **说明**: One descriptor projection for discovery and delivered native registration.

### commandPath

- **类型**: `function`
- **签名**: `(descriptor: ToolDescriptor) => ToolCommandPath`

### createArtifactRef

- **类型**: `function`
- **签名**: `(input: ArtifactRef) => ArtifactRef`

### createCapabilityResolver

- **类型**: `function`
- **签名**: `(resolve: <T>(capability: ToolCapability<T>) => T | undefined) => ToolCapabilityResolver`

### createPreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createSnapshotRef

- **类型**: `function`
- **签名**: `(input: SnapshotRef) => SnapshotRef`

### createToolApi

- **类型**: `function`
- **签名**: `() => ToolApi`
- **说明**: Create the one effective Tool API capability for a Context/owner.

### createToolCommandRegistry

- **类型**: `function`
- **签名**: `(contributions: readonly ToolContribution[]) => ToolCommandRegistry`

### createToolRuntime

- **类型**: `function`
- **签名**: `{ <TArgs, TResult>(contributions: readonly ToolContribution<TArgs, TResult>[]): ToolRuntime; (contributions: readonly unknown[]): ToolRuntime; }`

### defineCommand

- **类型**: `function`
- **签名**: `<TArgs, TResult>(descriptor: Omit<ToolCommandDescriptor<TArgs, TResult>, "id"> & { readonly id?: string; }, execute: ToolExecutor<TArgs, TResult>) => ToolContribution<TArgs, TResult>`

### defineTool

- **类型**: `function`
- **签名**: `<TArgs, TResult>(descriptor: ToolDescriptor<TArgs, TResult>, execute: ToolExecutor<TArgs, TResult>) => ToolContribution<TArgs, TResult>`

### defineToolCapability

- **类型**: `function`
- **签名**: `<T>(id: string) => ToolCapability<T>`
- **说明**: A static service identity.

### defineToolCommandContract

- **类型**: `function`
- **签名**: `(commands: readonly ToolCommandDeclaration[]) => ToolCommandContract`

### disconnectedError

- **类型**: `const`
- **签名**: `(transport: string) => ToolRuntimeError`

### domainFailureError

- **类型**: `const`
- **签名**: `(code: string, expected?: string, hint?: string, payload?: JsonValue) => ToolRuntimeError`

### invalidArgsError

- **类型**: `const`
- **签名**: `(message: string, value: JsonValue) => ToolRuntimeError`

### isPreviewArtifactRole

- **类型**: `function`
- **签名**: `(value: unknown) => value is PreviewArtifactRole`

### isSerializableValue

- **类型**: `function`
- **签名**: `(value: unknown, ancestors?: Set<object>) => value is JsonValue`

### isSnapshotRef

- **类型**: `function`
- **签名**: `(value: unknown) => value is SnapshotRef`

### isToolCommandContract

- **类型**: `function`
- **签名**: `(value: unknown) => value is ToolCommandContract`

### isToolEvidenceKind

- **类型**: `function`
- **签名**: `(value: unknown) => value is ToolEvidenceKind`

### JsonPrimitive

- **类型**: `type`
- **签名**: `type JsonPrimitive = string | number | boolean | null`

### JsonValue

- **类型**: `type`
- **签名**: `type JsonValue = | JsonPrimitive | readonly JsonValue[] | { readonly [key: string]: JsonValue }`

### operationCommandPath

- **类型**: `function`
- **签名**: `(id: string) => readonly string[]`
- **说明**: Transport spellings of one public domain operation ID.

### operationMcpName

- **类型**: `function`
- **签名**: `(id: string) => string`

### parseToolJsonSchema

- **类型**: `function`
- **签名**: `<T = unknown>(value: unknown, schema: ToolJsonSchema) => ToolSchemaResult<T>`

### PreviewArtifactIdentity

- **类型**: `interface`
- **签名**: `interface PreviewArtifactIdentity { runId; snapshotDigest; subjectDigest; presentationDigest; captureId; frameId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `snapshotDigest` | 是 | `string` |
| `subjectDigest` | 是 | `string` |
| `presentationDigest` | 是 | `string` |
| `captureId` | 是 | `string` |
| `frameId` | 是 | `number` |

### PreviewArtifactKind

- **类型**: `type`
- **签名**: `type PreviewArtifactKind = (typeof PREVIEW_ROLE_KINDS)[PreviewArtifactRole]`

### PreviewArtifactManifest

- **类型**: `interface`
- **签名**: `interface PreviewArtifactManifest { schemaVersion; identity; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'2.0.0'` |
| `identity` | 是 | `PreviewArtifactIdentity` |
| `artifacts` | 是 | `readonly PreviewArtifactManifestEntry[]` |

### PreviewArtifactManifestEntry

- **类型**: `interface`
- **签名**: `interface PreviewArtifactManifestEntry { owner; kind; role; uri; digest; byteLength; mediaType; derivedFrom }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `string` |
| `kind` | 是 | `PreviewArtifactKind` |
| `role` | 是 | `PreviewArtifactRole` |
| `uri` | 是 | `string` |
| `digest` | 是 | `string` |
| `byteLength` | 是 | `number` |
| `mediaType` | 是 | `string` |
| `derivedFrom` | 是 | `readonly string[]` |

### PreviewArtifactManifestValidation

- **类型**: `type`
- **签名**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **类型**: `type`
- **签名**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### SnapshotRef

- **类型**: `interface`
- **签名**: `interface SnapshotRef { revision; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `revision` | 是 | `number` |
| `digest` | 是 | `string` |

### snapshotStaleError

- **类型**: `const`
- **签名**: `(expectedDigest: string, actualDigest: string) => ToolRuntimeError`

### terminalError

- **类型**: `const`
- **签名**: `(runId: string, outcome: "succeeded" | "failed") => ToolRuntimeError`

### terminalSnapshot

- **类型**: `function`
- **签名**: `<TResult>(terminal: ToolTerminal<TResult>) => SnapshotRef | undefined`

### timeoutError

- **类型**: `const`
- **签名**: `(deadlineMs: number) => ToolRuntimeError`

### TOOL_EVIDENCE_KINDS

- **类型**: `const`
- **签名**: `readonly ["rhi-tape", "profile-capture", "png"]`

### TOOL_REALMS

- **类型**: `const`
- **签名**: `readonly ["build", "host", "engine", "frontend"]`

### ToolApi

- **类型**: `interface`
- **签名**: `interface ToolApi { snapshot; list; describe; registerProvider; run; subscribe; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `snapshot` | 是 | `() => ToolApiSnapshot` |
| `list` | 是 | `() => readonly ToolApiRecord[]` |
| `describe` | 是 | `(id: string, sourceId?: string) => readonly ToolApiRecord[]` |
| `registerProvider` | 是 | `(input: ToolApiProviderInput) => ToolApiProviderHandle` |
| `run` | 是 | `<TResult = unknown>( id: string, args: unknown, options?: ToolApiRunOptions, ) => ToolRun<TResult>` |
| `subscribe` | 是 | `(listener: (snapshot: ToolApiSnapshot) => void) => () => void` |
| `dispose` | 是 | `() => Promise<void>` |

### ToolApiProviderHandle

- **类型**: `interface`
- **签名**: `interface ToolApiProviderHandle { owner; snapshot; activate; fail; revoke }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `ToolExecutionOwner` |
| `snapshot` | 是 | `() => ToolApiProviderSnapshot` |
| `activate` | 是 | `(fiberState?: string) => void` |
| `fail` | 是 | `(reason?: string, fiberState?: string) => void` |
| `revoke` | 是 | `(reason?: string) => Promise<void>` |

### ToolApiProviderInput

- **类型**: `interface`
- **签名**: `interface ToolApiProviderInput { generation?; fiberState?; initialState?; tools; authorize? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 否 | `ToolExecutionOwner['generation']` |
| `fiberState` | 否 | `string` |
| `initialState` | 否 | `'pending' \| 'active'` |
| `tools` | 是 | `readonly ToolContribution[]` |
| `authorize` | 否 | `( caller: ToolCallerIdentity \| undefined, operation: ToolDescriptor, ) => boolean` |

### ToolApiProviderSnapshot

- **类型**: `interface`
- **签名**: `interface ToolApiProviderSnapshot { owner; state; fiberState?; callable; operationIds }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `ToolExecutionOwner` |
| `state` | 是 | `ToolApiProviderState` |
| `fiberState` | 否 | `string` |
| `callable` | 是 | `boolean` |
| `operationIds` | 是 | `readonly string[]` |

### ToolApiProviderState

- **类型**: `type`
- **签名**: `type ToolApiProviderState = 'pending' | 'active' | 'revoking' | 'revoked' | 'failed'`

### ToolApiRecord

- **类型**: `interface`
- **签名**: `interface ToolApiRecord { descriptor; owner; providerState; declared; callable; fiberState? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `descriptor` | 是 | `ToolDescriptor` |
| `owner` | 是 | `ToolExecutionOwner` |
| `providerState` | 是 | `ToolApiProviderState` |
| `declared` | 是 | `true` |
| `callable` | 是 | `boolean` |
| `fiberState` | 否 | `string` |

### ToolApiRunOptions

- **类型**: `type`
- **签名**: `type ToolApiRunOptions = Omit<ToolRunOptions, 'owner'>`

### ToolApiSnapshot

- **类型**: `interface`
- **签名**: `interface ToolApiSnapshot { providers; operations }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `providers` | 是 | `readonly ToolApiProviderSnapshot[]` |
| `operations` | 是 | `readonly ToolApiRecord[]` |

### ToolCallerIdentity

- **类型**: `interface`
- **签名**: `interface ToolCallerIdentity { connectionId; kind?; sourceId?; sourceGeneration? }`
- **说明**: Identity attached by a Host connection, rather than supplied in payload.

| 成员 | 必填 | 类型 |
|---|---|---|
| `connectionId` | 是 | `string` |
| `kind` | 否 | `'in-process' \| 'websocket' \| 'cli' \| 'frontend' \| 'unknown'` |
| `sourceId` | 否 | `string` |
| `sourceGeneration` | 否 | `number` |

### ToolCapability

- **类型**: `interface`
- **签名**: `interface ToolCapability { id; __toolCapability? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `__toolCapability` | 否 | `T` |

### ToolCapabilityResolver

- **类型**: `type`
- **签名**: `type ToolCapabilityResolver = <T>( capability: ToolCapability<T>, ) => ToolCapabilityResult<T> | undefined`

### ToolCapabilityResult

- **类型**: `type`
- **签名**: `type ToolCapabilityResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: ToolRuntimeError }`

### ToolCleanupCensus

- **类型**: `interface`
- **签名**: `interface ToolCleanupCensus { worlds; renderers; canvases; leases }`
- **说明**: Resource census captured after a lexical ToolRun lease has terminated.

| 成员 | 必填 | 类型 |
|---|---|---|
| `worlds` | 是 | `number` |
| `renderers` | 是 | `number` |
| `canvases` | 是 | `number` |
| `leases` | 是 | `number` |

### toolCleanupFailure

- **类型**: `function`
- **签名**: `(report: ToolCleanupReport) => string | undefined`
- **说明**: First cleanup failure, including a non-zero post-disposal resource census.

### ToolCleanupReport

- **类型**: `interface`
- **签名**: `interface ToolCleanupReport { census; failures }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `census` | 是 | `ToolCleanupCensus` |
| `failures` | 是 | `readonly string[]` |

### ToolCommandContract

- **类型**: `interface`
- **签名**: `interface ToolCommandContract { schemaVersion; commands }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `commands` | 是 | `readonly ToolCommandDeclaration[]` |

### ToolCommandDeclaration

- **类型**: `interface`
- **签名**: `interface ToolCommandDeclaration { argsSchema?; resultSchema?; evidence?; executor?; exportName? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `argsSchema` | 否 | `string` |
| `resultSchema` | 否 | `string` |
| `evidence` | 否 | `readonly ToolEvidenceKind[]` |
| `executor` | 否 | `string` |
| `exportName` | 否 | `string` |

### ToolCommandDescriptor

- **类型**: `interface`
- **签名**: `interface ToolCommandDescriptor { path }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `ToolCommandPath` |

### ToolCommandError

- **类型**: `class`
- **签名**: `class ToolCommandError`

### ToolCommandErrorCode

- **类型**: `type`
- **签名**: `type ToolCommandErrorCode = | 'tool-command-invalid-path' | 'tool-command-conflict' | 'tool-command-not-found'`

### ToolCommandHelp

- **类型**: `interface`
- **签名**: `interface ToolCommandHelp { path; summary?; nodes; leaf? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `summary` | 否 | `string` |
| `nodes` | 是 | `readonly ToolCommandNode[]` |
| `leaf` | 否 | `ToolCommandNode['leaf']` |

### ToolCommandNode

- **类型**: `interface`
- **签名**: `interface ToolCommandNode { name; path; summary; children?; leaf? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `path` | 是 | `string` |
| `summary` | 是 | `string` |
| `children` | 否 | `readonly ToolCommandNode[]` |
| `leaf` | 否 | `Pick< ToolDescriptor, 'title' \| 'realm' \| 'inputSchema' \| 'outputSchema' \| 'example' > & { readonly…` |

### ToolCommandPath

- **类型**: `type`
- **签名**: `type ToolCommandPath = readonly string[]`

### ToolCommandRegistry

- **类型**: `interface`
- **签名**: `interface ToolCommandRegistry { contributions; list; tree; describe; help; get; run }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `contributions` | 是 | `readonly ToolContribution[]` |
| `list` | 是 | `(path?: ToolCommandPath) => readonly ToolCommandNode[]` |
| `tree` | 是 | `(path?: ToolCommandPath \| string) => readonly ToolCommandNode[]` |
| `describe` | 是 | `(path: ToolCommandPath \| string) => ToolCommandDescriptor \| undefined` |
| `help` | 是 | `(path?: ToolCommandPath \| string, tree?: boolean) => ToolCommandHelp` |
| `get` | 是 | `(path: ToolCommandPath \| string) => ToolContribution \| undefined` |
| `run` | 是 | `<TResult = unknown>( path: ToolCommandPath \| string, args: unknown, options?: ToolRunOptions, ) => …` |

### ToolContribution

- **类型**: `interface`
- **签名**: `interface ToolContribution { descriptor; execute }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `descriptor` | 是 | `ToolDescriptor<TArgs, TResult>` |
| `execute` | 是 | `ToolExecutor<TArgs, TResult>` |

### ToolDescriptor

- **类型**: `interface`
- **签名**: `interface ToolDescriptor { id; path?; title; summary; realm; argsSchema; resultSchema; evidence, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `path` | 否 | `readonly string[]` |
| `title` | 是 | `string` |
| `summary` | 是 | `string` |
| `realm` | 是 | `ToolRealm` |
| `argsSchema` | 是 | `ToolSchema<TArgs>` |
| `resultSchema` | 是 | `ToolSchema<TResult>` |
| `evidence` | 是 | `readonly ToolEvidenceKind[]` |
| `inputSchema` | 否 | `JsonValue` |
| `outputSchema` | 否 | `JsonValue` |
| `capabilities` | 否 | `readonly string[]` |
| `errors` | 否 | `readonly string[]` |
| `example` | 否 | `JsonValue` |

### ToolDomainFailure

- **类型**: `type`
- **签名**: `type ToolDomainFailure = { readonly code: string; readonly expected?: string; readonly hint?: string; readonly detail?: JsonValue; }`

### ToolEvidenceKind

- **类型**: `type`
- **签名**: `type ToolEvidenceKind = (typeof TOOL_EVIDENCE_KINDS)[number]`

### ToolExecutionContext

- **类型**: `interface`
- **签名**: `interface ToolExecutionContext { runId; signal; owner?; caller?; snapshot?; emit; addCleanup; setCleanupReport, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `signal` | 是 | `AbortSignal` |
| `owner` | 否 | `ToolExecutionOwner` |
| `caller` | 否 | `ToolCallerIdentity` |
| `snapshot` | 否 | `SnapshotRef` |
| `emit` | 是 | `(event: ToolRunEvent) => void` |
| `addCleanup` | 是 | `(cleanup: () => void \| Promise<void>) => void` |
| `setCleanupReport` | 是 | `(report: ToolCleanupReport) => void` |
| `require` | 是 | `<T>(capability: ToolCapability<T>) => ToolCapabilityResult<T>` |
| `runChild` | 是 | `<TChildArgs, TChildResult>( contribution: ToolContribution<TChildArgs, TChildResult>, args: TChildA…` |

### ToolExecutionOwner

- **类型**: `interface`
- **签名**: `interface ToolExecutionOwner { providerId; sourceId; generation; realm; fiberId?; module? }`
- **说明**: Trusted identity of the plugin fiber that owns a callable contribution.

| 成员 | 必填 | 类型 |
|---|---|---|
| `providerId` | 是 | `string` |
| `sourceId` | 是 | `string` |
| `generation` | 是 | `number` |
| `realm` | 是 | `ToolRealm` |
| `fiberId` | 否 | `string \| number` |
| `module` | 否 | `string` |

### ToolExecutor

- **类型**: `type`
- **签名**: `type ToolExecutor = ( args: TArgs, context: ToolExecutionContext, ) => ToolExecutorResult<TResult>`

### ToolExecutorResult

- **类型**: `type`
- **签名**: `type ToolExecutorResult = | ToolExecutorValue<TResult> | Promise<ToolExecutorValue<TResult>>`

### toolJsonSchema

- **类型**: `function`
- **签名**: `<T = unknown>(schema: ToolJsonSchema) => ToolSchema<T>`

### ToolJsonSchema

- **类型**: `interface`
- **签名**: `interface ToolJsonSchema { type?; properties?; required?; additionalProperties?; items?; enum?; const?; minLength?, … (+6) }`
- **说明**: The small JSON Schema vocabulary shared by command contracts.

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 否 | `JsonSchemaType \| readonly JsonSchemaType[]` |
| `properties` | 否 | `Readonly<Record<string, ToolJsonSchema>>` |
| `required` | 否 | `readonly string[]` |
| `additionalProperties` | 否 | `boolean` |
| `items` | 否 | `ToolJsonSchema` |
| `enum` | 否 | `readonly JsonValue[]` |
| `const` | 否 | `JsonValue` |
| `minLength` | 否 | `number` |
| `minItems` | 否 | `number` |
| `maxItems` | 否 | `number` |
| `uniqueItems` | 否 | `boolean` |
| `minimum` | 否 | `number` |
| `maximum` | 否 | `number` |
| `description` | 否 | `string` |

### ToolPhaseObservation

- **类型**: `type`
- **签名**: `type ToolPhaseObservation = | { readonly status: 'observed'; readonly durationMs: number; readonly workUnits?: number } | { readonly status: 'not-applicable' } | { readonly status: 'unavailable'; rea…`

### ToolRealm

- **类型**: `type`
- **签名**: `type ToolRealm = (typeof TOOL_REALMS)[number]`

### ToolRecoveryAction

- **类型**: `interface`
- **签名**: `interface ToolRecoveryAction { action; hint; operation? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `action` | 是 | `'retry' \| 'switch-operation' \| 'repair-owner' \| 'inspect-evidence' \| 'stop'` |
| `hint` | 是 | `string` |
| `operation` | 否 | `string` |

### ToolResourceKind

- **类型**: `type`
- **签名**: `type ToolResourceKind = 'node-rss' | 'browser-js-heap' | 'artifact-bytes' | 'gpu-memory'`

### ToolResourceObservation

- **类型**: `type`
- **签名**: `type ToolResourceObservation = | { readonly status: 'observed'; readonly bytes: number; readonly source: string } | { readonly status: 'not-applicable' } | { readonly status: 'unavailable'; readonly …`

### ToolRun

- **类型**: `interface`
- **签名**: `interface ToolRun { id; events; terminal; executorExited; cancel; disconnect; providerExit }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `events` | 是 | `AsyncIterable<ToolRunEvent>` |
| `terminal` | 是 | `Promise<ToolTerminal<TResult>>` |
| `executorExited` | 是 | `Promise<void>` |
| `cancel` | 是 | `(reason?: string) => void` |
| `disconnect` | 是 | `(transport?: string) => void` |
| `providerExit` | 是 | `(provider?: string) => void` |

### ToolRunEvent

- **类型**: `type`
- **签名**: `type ToolRunEvent = | { readonly kind: 'started'; readonly runId: string; readonly atMs: number } | { readonly kind: 'progress'; readonly runId: string; readonly message: string; readonly atMs: numbe…`

### ToolRunOptions

- **类型**: `interface`
- **签名**: `interface ToolRunOptions { signal?; deadlineMs?; evidence?; capabilityResolver?; providerId?; sourceId?; generation?; owner?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `signal` | 否 | `AbortSignal` |
| `deadlineMs` | 否 | `number` |
| `evidence` | 否 | `readonly ToolEvidenceKind[]` |
| `capabilityResolver` | 否 | `ToolCapabilityResolver` |
| `providerId` | 否 | `string` |
| `sourceId` | 否 | `string` |
| `generation` | 否 | `number` |
| `owner` | 否 | `ToolExecutionOwner` |
| `caller` | 否 | `ToolCallerIdentity` |

### ToolRuntime

- **类型**: `interface`
- **签名**: `interface ToolRuntime { list; describe; get; run }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `list` | 是 | `() => readonly ToolDescriptor[]` |
| `describe` | 是 | `(id: string) => ToolDescriptor \| undefined` |
| `get` | 是 | `(id: string) => ToolContribution<unknown, unknown> \| undefined` |
| `run` | 是 | `<TArgs, TResult>( contribution: ToolContribution<TArgs, TResult>, args: TArgs, options?: ToolRunOpt…` |

### ToolRuntimeError

- **类型**: `type`
- **签名**: `type ToolRuntimeError = | ToolFailure<'tool-invalid-args', { readonly message: string; readonly value: JsonValue }> | ToolFailure< 'tool-capability-unavailable', { readonly capability: string; readon…`

### ToolRuntimeErrorCode

- **类型**: `type`
- **签名**: `type ToolRuntimeErrorCode = ToolRuntimeError['code']`

### ToolSchema

- **类型**: `interface`
- **签名**: `interface ToolSchema { parse; describe? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parse` | 是 | `(value: unknown) => ToolSchemaResult<T>` |
| `describe` | 否 | `string` |

### ToolSchemaFailure

- **类型**: `interface`
- **签名**: `interface ToolSchemaFailure { path; message }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `message` | 是 | `string` |

### ToolSchemaResult

- **类型**: `type`
- **签名**: `type ToolSchemaResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: string }`

### ToolSnapshotInput

- **类型**: `interface`
- **签名**: `interface ToolSnapshotInput { snapshot?; projectRoot? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `snapshot` | 否 | `SnapshotRef` |
| `projectRoot` | 否 | `string` |

### ToolTerminal

- **类型**: `type`
- **签名**: `type ToolTerminal = | { readonly outcome: 'succeeded'; readonly result: TResult; readonly snapshotAfter?: SnapshotRef; readonly artifacts: readonly ArtifactRef[]; readonly cleanup?: ToolCleanupReport…`

### ToolTiming

- **类型**: `interface`
- **签名**: `interface ToolTiming { startedAtMs; endedAtMs; durationMs; phases?; unattributedMs?; resources? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `startedAtMs` | 是 | `number` |
| `endedAtMs` | 是 | `number` |
| `durationMs` | 是 | `number` |
| `phases` | 否 | `Readonly<Record<ToolTimingPhase, ToolPhaseObservation>>` |
| `unattributedMs` | 否 | `number` |
| `resources` | 否 | `Readonly<Partial<Record<ToolResourceKind, ToolResourceObservation>>>` |

### ToolTimingPhase

- **类型**: `type`
- **签名**: `type ToolTimingPhase = | 'lookup' | 'lease' | 'transport' | 'execute' | 'capture' | 'finalize' | 'analyze'`

### validateArtifactRefs

- **类型**: `function`
- **签名**: `(value: unknown) => value is readonly ArtifactRef[]`

### validatePreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`
