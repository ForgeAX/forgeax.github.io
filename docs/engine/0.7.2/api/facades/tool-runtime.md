# @forgeax/engine/tool-runtime

> ForgeAX Engine 0.7.2 · Tier: `game` · 98 exports

Realm-neutral typed tool contributions and terminal contracts for AI authoring.

```ts
import { ... } from '@forgeax/engine/tool-runtime';
```

## Exports

### artifactIncompleteError

- **Kind**: `const`
- **Signature**: `(missing: readonly ToolEvidenceKind[], runId: string) => ToolRuntimeError`

### ArtifactRef

- **Kind**: `interface`
- **Signature**: `interface ArtifactRef { kind; digest; uri?; mediaType?; sizeBytes? }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `ToolEvidenceKind \| 'tool-result' \| 'receipt'` |
| `digest` | yes | `string` |
| `uri` | no | `string` |
| `mediaType` | no | `string` |
| `sizeBytes` | no | `number` |

### cancellationError

- **Kind**: `const`
- **Signature**: `(reason: string) => ToolRuntimeError`

### capabilityUnavailableError

- **Kind**: `const`
- **Signature**: `(capability: string, realm: ToolRealm) => ToolRuntimeError`

### cleanupError

- **Kind**: `const`
- **Signature**: `(runId: string, message: string) => ToolRuntimeError`

### commandContribution

- **Kind**: `function`
- **Signature**: `(declaration: ToolCommandDeclaration, load?: () => Promise<ToolExecutor<unknown, unknown>>) => ToolContribution<unknown, unknown>`
- **Summary**: One descriptor projection for discovery and delivered native registration.

### commandPath

- **Kind**: `function`
- **Signature**: `(descriptor: ToolDescriptor) => ToolCommandPath`

### createArtifactRef

- **Kind**: `function`
- **Signature**: `(input: ArtifactRef) => ArtifactRef`

### createCapabilityResolver

- **Kind**: `function`
- **Signature**: `(resolve: <T>(capability: ToolCapability<T>) => T | undefined) => ToolCapabilityResolver`

### createPreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createSnapshotRef

- **Kind**: `function`
- **Signature**: `(input: SnapshotRef) => SnapshotRef`

### createToolApi

- **Kind**: `function`
- **Signature**: `() => ToolApi`
- **Summary**: Create the one effective Tool API capability for a Context/owner.

### createToolCommandRegistry

- **Kind**: `function`
- **Signature**: `(contributions: readonly ToolContribution[]) => ToolCommandRegistry`

### createToolRuntime

- **Kind**: `function`
- **Signature**: `{ <TArgs, TResult>(contributions: readonly ToolContribution<TArgs, TResult>[]): ToolRuntime; (contributions: readonly unknown[]): ToolRuntime; }`

### defineCommand

- **Kind**: `function`
- **Signature**: `<TArgs, TResult>(descriptor: Omit<ToolCommandDescriptor<TArgs, TResult>, "id"> & { readonly id?: string; }, execute: ToolExecutor<TArgs, TResult>) => ToolContribution<TArgs, TResult>`

### defineTool

- **Kind**: `function`
- **Signature**: `<TArgs, TResult>(descriptor: ToolDescriptor<TArgs, TResult>, execute: ToolExecutor<TArgs, TResult>) => ToolContribution<TArgs, TResult>`

### defineToolCapability

- **Kind**: `function`
- **Signature**: `<T>(id: string) => ToolCapability<T>`
- **Summary**: A static service identity.

### defineToolCommandContract

- **Kind**: `function`
- **Signature**: `(commands: readonly ToolCommandDeclaration[]) => ToolCommandContract`

### disconnectedError

- **Kind**: `const`
- **Signature**: `(transport: string) => ToolRuntimeError`

### domainFailureError

- **Kind**: `const`
- **Signature**: `(code: string, expected?: string, hint?: string, payload?: JsonValue) => ToolRuntimeError`

### invalidArgsError

- **Kind**: `const`
- **Signature**: `(message: string, value: JsonValue) => ToolRuntimeError`

### isPreviewArtifactRole

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is PreviewArtifactRole`

### isSerializableValue

- **Kind**: `function`
- **Signature**: `(value: unknown, ancestors?: Set<object>) => value is JsonValue`

### isSnapshotRef

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is SnapshotRef`

### isToolCommandContract

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ToolCommandContract`

### isToolEvidenceKind

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ToolEvidenceKind`

### JsonPrimitive

- **Kind**: `type`
- **Signature**: `type JsonPrimitive = string | number | boolean | null`

### JsonValue

- **Kind**: `type`
- **Signature**: `type JsonValue = | JsonPrimitive | readonly JsonValue[] | { readonly [key: string]: JsonValue }`

### operationCommandPath

- **Kind**: `function`
- **Signature**: `(id: string) => readonly string[]`
- **Summary**: Transport spellings of one public domain operation ID.

### operationMcpName

- **Kind**: `function`
- **Signature**: `(id: string) => string`

### parseToolJsonSchema

- **Kind**: `function`
- **Signature**: `<T = unknown>(value: unknown, schema: ToolJsonSchema) => ToolSchemaResult<T>`

### PreviewArtifactIdentity

- **Kind**: `interface`
- **Signature**: `interface PreviewArtifactIdentity { runId; snapshotDigest; subjectDigest; presentationDigest; captureId; frameId }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `snapshotDigest` | yes | `string` |
| `subjectDigest` | yes | `string` |
| `presentationDigest` | yes | `string` |
| `captureId` | yes | `string` |
| `frameId` | yes | `number` |

### PreviewArtifactKind

- **Kind**: `type`
- **Signature**: `type PreviewArtifactKind = (typeof PREVIEW_ROLE_KINDS)[PreviewArtifactRole]`

### PreviewArtifactManifest

- **Kind**: `interface`
- **Signature**: `interface PreviewArtifactManifest { schemaVersion; identity; artifacts }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'2.0.0'` |
| `identity` | yes | `PreviewArtifactIdentity` |
| `artifacts` | yes | `readonly PreviewArtifactManifestEntry[]` |

### PreviewArtifactManifestEntry

- **Kind**: `interface`
- **Signature**: `interface PreviewArtifactManifestEntry { owner; kind; role; uri; digest; byteLength; mediaType; derivedFrom }`

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `string` |
| `kind` | yes | `PreviewArtifactKind` |
| `role` | yes | `PreviewArtifactRole` |
| `uri` | yes | `string` |
| `digest` | yes | `string` |
| `byteLength` | yes | `number` |
| `mediaType` | yes | `string` |
| `derivedFrom` | yes | `readonly string[]` |

### PreviewArtifactManifestValidation

- **Kind**: `type`
- **Signature**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **Kind**: `type`
- **Signature**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### SnapshotRef

- **Kind**: `interface`
- **Signature**: `interface SnapshotRef { revision; digest }`

| Member | Required | Type |
|---|---|---|
| `revision` | yes | `number` |
| `digest` | yes | `string` |

### snapshotStaleError

- **Kind**: `const`
- **Signature**: `(expectedDigest: string, actualDigest: string) => ToolRuntimeError`

### terminalError

- **Kind**: `const`
- **Signature**: `(runId: string, outcome: "succeeded" | "failed") => ToolRuntimeError`

### terminalSnapshot

- **Kind**: `function`
- **Signature**: `<TResult>(terminal: ToolTerminal<TResult>) => SnapshotRef | undefined`

### timeoutError

- **Kind**: `const`
- **Signature**: `(deadlineMs: number) => ToolRuntimeError`

### TOOL_EVIDENCE_KINDS

- **Kind**: `const`
- **Signature**: `readonly ["rhi-tape", "profile-capture", "png"]`

### TOOL_REALMS

- **Kind**: `const`
- **Signature**: `readonly ["build", "host", "engine", "frontend"]`

### ToolApi

- **Kind**: `interface`
- **Signature**: `interface ToolApi { snapshot; list; describe; registerProvider; run; subscribe; dispose }`

| Member | Required | Type |
|---|---|---|
| `snapshot` | yes | `() => ToolApiSnapshot` |
| `list` | yes | `() => readonly ToolApiRecord[]` |
| `describe` | yes | `(id: string, sourceId?: string) => readonly ToolApiRecord[]` |
| `registerProvider` | yes | `(input: ToolApiProviderInput) => ToolApiProviderHandle` |
| `run` | yes | `<TResult = unknown>( id: string, args: unknown, options?: ToolApiRunOptions, ) => ToolRun<TResult>` |
| `subscribe` | yes | `(listener: (snapshot: ToolApiSnapshot) => void) => () => void` |
| `dispose` | yes | `() => Promise<void>` |

### ToolApiProviderHandle

- **Kind**: `interface`
- **Signature**: `interface ToolApiProviderHandle { owner; snapshot; activate; fail; revoke }`

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `ToolExecutionOwner` |
| `snapshot` | yes | `() => ToolApiProviderSnapshot` |
| `activate` | yes | `(fiberState?: string) => void` |
| `fail` | yes | `(reason?: string, fiberState?: string) => void` |
| `revoke` | yes | `(reason?: string) => Promise<void>` |

### ToolApiProviderInput

- **Kind**: `interface`
- **Signature**: `interface ToolApiProviderInput { generation?; fiberState?; initialState?; tools; authorize? }`

| Member | Required | Type |
|---|---|---|
| `generation` | no | `ToolExecutionOwner['generation']` |
| `fiberState` | no | `string` |
| `initialState` | no | `'pending' \| 'active'` |
| `tools` | yes | `readonly ToolContribution[]` |
| `authorize` | no | `( caller: ToolCallerIdentity \| undefined, operation: ToolDescriptor, ) => boolean` |

### ToolApiProviderSnapshot

- **Kind**: `interface`
- **Signature**: `interface ToolApiProviderSnapshot { owner; state; fiberState?; callable; operationIds }`

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `ToolExecutionOwner` |
| `state` | yes | `ToolApiProviderState` |
| `fiberState` | no | `string` |
| `callable` | yes | `boolean` |
| `operationIds` | yes | `readonly string[]` |

### ToolApiProviderState

- **Kind**: `type`
- **Signature**: `type ToolApiProviderState = 'pending' | 'active' | 'revoking' | 'revoked' | 'failed'`

### ToolApiRecord

- **Kind**: `interface`
- **Signature**: `interface ToolApiRecord { descriptor; owner; providerState; declared; callable; fiberState? }`

| Member | Required | Type |
|---|---|---|
| `descriptor` | yes | `ToolDescriptor` |
| `owner` | yes | `ToolExecutionOwner` |
| `providerState` | yes | `ToolApiProviderState` |
| `declared` | yes | `true` |
| `callable` | yes | `boolean` |
| `fiberState` | no | `string` |

### ToolApiRunOptions

- **Kind**: `type`
- **Signature**: `type ToolApiRunOptions = Omit<ToolRunOptions, 'owner'>`

### ToolApiSnapshot

- **Kind**: `interface`
- **Signature**: `interface ToolApiSnapshot { providers; operations }`

| Member | Required | Type |
|---|---|---|
| `providers` | yes | `readonly ToolApiProviderSnapshot[]` |
| `operations` | yes | `readonly ToolApiRecord[]` |

### ToolCallerIdentity

- **Kind**: `interface`
- **Signature**: `interface ToolCallerIdentity { connectionId; kind?; sourceId?; sourceGeneration? }`
- **Summary**: Identity attached by a Host connection, rather than supplied in payload.

| Member | Required | Type |
|---|---|---|
| `connectionId` | yes | `string` |
| `kind` | no | `'in-process' \| 'websocket' \| 'cli' \| 'frontend' \| 'unknown'` |
| `sourceId` | no | `string` |
| `sourceGeneration` | no | `number` |

### ToolCapability

- **Kind**: `interface`
- **Signature**: `interface ToolCapability { id; __toolCapability? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `__toolCapability` | no | `T` |

### ToolCapabilityResolver

- **Kind**: `type`
- **Signature**: `type ToolCapabilityResolver = <T>( capability: ToolCapability<T>, ) => ToolCapabilityResult<T> | undefined`

### ToolCapabilityResult

- **Kind**: `type`
- **Signature**: `type ToolCapabilityResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: ToolRuntimeError }`

### ToolCleanupCensus

- **Kind**: `interface`
- **Signature**: `interface ToolCleanupCensus { worlds; renderers; canvases; leases }`
- **Summary**: Resource census captured after a lexical ToolRun lease has terminated.

| Member | Required | Type |
|---|---|---|
| `worlds` | yes | `number` |
| `renderers` | yes | `number` |
| `canvases` | yes | `number` |
| `leases` | yes | `number` |

### toolCleanupFailure

- **Kind**: `function`
- **Signature**: `(report: ToolCleanupReport) => string | undefined`
- **Summary**: First cleanup failure, including a non-zero post-disposal resource census.

### ToolCleanupReport

- **Kind**: `interface`
- **Signature**: `interface ToolCleanupReport { census; failures }`

| Member | Required | Type |
|---|---|---|
| `census` | yes | `ToolCleanupCensus` |
| `failures` | yes | `readonly string[]` |

### ToolCommandContract

- **Kind**: `interface`
- **Signature**: `interface ToolCommandContract { schemaVersion; commands }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `commands` | yes | `readonly ToolCommandDeclaration[]` |

### ToolCommandDeclaration

- **Kind**: `interface`
- **Signature**: `interface ToolCommandDeclaration { argsSchema?; resultSchema?; evidence?; executor?; exportName? }`

| Member | Required | Type |
|---|---|---|
| `argsSchema` | no | `string` |
| `resultSchema` | no | `string` |
| `evidence` | no | `readonly ToolEvidenceKind[]` |
| `executor` | no | `string` |
| `exportName` | no | `string` |

### ToolCommandDescriptor

- **Kind**: `interface`
- **Signature**: `interface ToolCommandDescriptor { path }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `ToolCommandPath` |

### ToolCommandError

- **Kind**: `class`
- **Signature**: `class ToolCommandError`

### ToolCommandErrorCode

- **Kind**: `type`
- **Signature**: `type ToolCommandErrorCode = | 'tool-command-invalid-path' | 'tool-command-conflict' | 'tool-command-not-found'`

### ToolCommandHelp

- **Kind**: `interface`
- **Signature**: `interface ToolCommandHelp { path; summary?; nodes; leaf? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `summary` | no | `string` |
| `nodes` | yes | `readonly ToolCommandNode[]` |
| `leaf` | no | `ToolCommandNode['leaf']` |

### ToolCommandNode

- **Kind**: `interface`
- **Signature**: `interface ToolCommandNode { name; path; summary; children?; leaf? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `path` | yes | `string` |
| `summary` | yes | `string` |
| `children` | no | `readonly ToolCommandNode[]` |
| `leaf` | no | `Pick< ToolDescriptor, 'title' \| 'realm' \| 'inputSchema' \| 'outputSchema' \| 'example' > & { readonly…` |

### ToolCommandPath

- **Kind**: `type`
- **Signature**: `type ToolCommandPath = readonly string[]`

### ToolCommandRegistry

- **Kind**: `interface`
- **Signature**: `interface ToolCommandRegistry { contributions; list; tree; describe; help; get; run }`

| Member | Required | Type |
|---|---|---|
| `contributions` | yes | `readonly ToolContribution[]` |
| `list` | yes | `(path?: ToolCommandPath) => readonly ToolCommandNode[]` |
| `tree` | yes | `(path?: ToolCommandPath \| string) => readonly ToolCommandNode[]` |
| `describe` | yes | `(path: ToolCommandPath \| string) => ToolCommandDescriptor \| undefined` |
| `help` | yes | `(path?: ToolCommandPath \| string, tree?: boolean) => ToolCommandHelp` |
| `get` | yes | `(path: ToolCommandPath \| string) => ToolContribution \| undefined` |
| `run` | yes | `<TResult = unknown>( path: ToolCommandPath \| string, args: unknown, options?: ToolRunOptions, ) => …` |

### ToolContribution

- **Kind**: `interface`
- **Signature**: `interface ToolContribution { descriptor; execute }`

| Member | Required | Type |
|---|---|---|
| `descriptor` | yes | `ToolDescriptor<TArgs, TResult>` |
| `execute` | yes | `ToolExecutor<TArgs, TResult>` |

### ToolDescriptor

- **Kind**: `interface`
- **Signature**: `interface ToolDescriptor { id; path?; title; summary; realm; argsSchema; resultSchema; evidence, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `path` | no | `readonly string[]` |
| `title` | yes | `string` |
| `summary` | yes | `string` |
| `realm` | yes | `ToolRealm` |
| `argsSchema` | yes | `ToolSchema<TArgs>` |
| `resultSchema` | yes | `ToolSchema<TResult>` |
| `evidence` | yes | `readonly ToolEvidenceKind[]` |
| `inputSchema` | no | `JsonValue` |
| `outputSchema` | no | `JsonValue` |
| `capabilities` | no | `readonly string[]` |
| `errors` | no | `readonly string[]` |
| `example` | no | `JsonValue` |

### ToolDomainFailure

- **Kind**: `type`
- **Signature**: `type ToolDomainFailure = { readonly code: string; readonly expected?: string; readonly hint?: string; readonly detail?: JsonValue; }`

### ToolEvidenceKind

- **Kind**: `type`
- **Signature**: `type ToolEvidenceKind = (typeof TOOL_EVIDENCE_KINDS)[number]`

### ToolExecutionContext

- **Kind**: `interface`
- **Signature**: `interface ToolExecutionContext { runId; signal; owner?; caller?; snapshot?; emit; addCleanup; setCleanupReport, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `signal` | yes | `AbortSignal` |
| `owner` | no | `ToolExecutionOwner` |
| `caller` | no | `ToolCallerIdentity` |
| `snapshot` | no | `SnapshotRef` |
| `emit` | yes | `(event: ToolRunEvent) => void` |
| `addCleanup` | yes | `(cleanup: () => void \| Promise<void>) => void` |
| `setCleanupReport` | yes | `(report: ToolCleanupReport) => void` |
| `require` | yes | `<T>(capability: ToolCapability<T>) => ToolCapabilityResult<T>` |
| `runChild` | yes | `<TChildArgs, TChildResult>( contribution: ToolContribution<TChildArgs, TChildResult>, args: TChildA…` |

### ToolExecutionOwner

- **Kind**: `interface`
- **Signature**: `interface ToolExecutionOwner { providerId; sourceId; generation; realm; fiberId?; module? }`
- **Summary**: Trusted identity of the plugin fiber that owns a callable contribution.

| Member | Required | Type |
|---|---|---|
| `providerId` | yes | `string` |
| `sourceId` | yes | `string` |
| `generation` | yes | `number` |
| `realm` | yes | `ToolRealm` |
| `fiberId` | no | `string \| number` |
| `module` | no | `string` |

### ToolExecutor

- **Kind**: `type`
- **Signature**: `type ToolExecutor = ( args: TArgs, context: ToolExecutionContext, ) => ToolExecutorResult<TResult>`

### ToolExecutorResult

- **Kind**: `type`
- **Signature**: `type ToolExecutorResult = | ToolExecutorValue<TResult> | Promise<ToolExecutorValue<TResult>>`

### toolJsonSchema

- **Kind**: `function`
- **Signature**: `<T = unknown>(schema: ToolJsonSchema) => ToolSchema<T>`

### ToolJsonSchema

- **Kind**: `interface`
- **Signature**: `interface ToolJsonSchema { type?; properties?; required?; additionalProperties?; items?; enum?; const?; minLength?, … (+6) }`
- **Summary**: The small JSON Schema vocabulary shared by command contracts.

| Member | Required | Type |
|---|---|---|
| `type` | no | `JsonSchemaType \| readonly JsonSchemaType[]` |
| `properties` | no | `Readonly<Record<string, ToolJsonSchema>>` |
| `required` | no | `readonly string[]` |
| `additionalProperties` | no | `boolean` |
| `items` | no | `ToolJsonSchema` |
| `enum` | no | `readonly JsonValue[]` |
| `const` | no | `JsonValue` |
| `minLength` | no | `number` |
| `minItems` | no | `number` |
| `maxItems` | no | `number` |
| `uniqueItems` | no | `boolean` |
| `minimum` | no | `number` |
| `maximum` | no | `number` |
| `description` | no | `string` |

### ToolPhaseObservation

- **Kind**: `type`
- **Signature**: `type ToolPhaseObservation = | { readonly status: 'observed'; readonly durationMs: number; readonly workUnits?: number } | { readonly status: 'not-applicable' } | { readonly status: 'unavailable'; rea…`

### ToolRealm

- **Kind**: `type`
- **Signature**: `type ToolRealm = (typeof TOOL_REALMS)[number]`

### ToolRecoveryAction

- **Kind**: `interface`
- **Signature**: `interface ToolRecoveryAction { action; hint; operation? }`

| Member | Required | Type |
|---|---|---|
| `action` | yes | `'retry' \| 'switch-operation' \| 'repair-owner' \| 'inspect-evidence' \| 'stop'` |
| `hint` | yes | `string` |
| `operation` | no | `string` |

### ToolResourceKind

- **Kind**: `type`
- **Signature**: `type ToolResourceKind = 'node-rss' | 'browser-js-heap' | 'artifact-bytes' | 'gpu-memory'`

### ToolResourceObservation

- **Kind**: `type`
- **Signature**: `type ToolResourceObservation = | { readonly status: 'observed'; readonly bytes: number; readonly source: string } | { readonly status: 'not-applicable' } | { readonly status: 'unavailable'; readonly …`

### ToolRun

- **Kind**: `interface`
- **Signature**: `interface ToolRun { id; events; terminal; executorExited; cancel; disconnect; providerExit }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `events` | yes | `AsyncIterable<ToolRunEvent>` |
| `terminal` | yes | `Promise<ToolTerminal<TResult>>` |
| `executorExited` | yes | `Promise<void>` |
| `cancel` | yes | `(reason?: string) => void` |
| `disconnect` | yes | `(transport?: string) => void` |
| `providerExit` | yes | `(provider?: string) => void` |

### ToolRunEvent

- **Kind**: `type`
- **Signature**: `type ToolRunEvent = | { readonly kind: 'started'; readonly runId: string; readonly atMs: number } | { readonly kind: 'progress'; readonly runId: string; readonly message: string; readonly atMs: numbe…`

### ToolRunOptions

- **Kind**: `interface`
- **Signature**: `interface ToolRunOptions { signal?; deadlineMs?; evidence?; capabilityResolver?; providerId?; sourceId?; generation?; owner?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `signal` | no | `AbortSignal` |
| `deadlineMs` | no | `number` |
| `evidence` | no | `readonly ToolEvidenceKind[]` |
| `capabilityResolver` | no | `ToolCapabilityResolver` |
| `providerId` | no | `string` |
| `sourceId` | no | `string` |
| `generation` | no | `number` |
| `owner` | no | `ToolExecutionOwner` |
| `caller` | no | `ToolCallerIdentity` |

### ToolRuntime

- **Kind**: `interface`
- **Signature**: `interface ToolRuntime { list; describe; get; run }`

| Member | Required | Type |
|---|---|---|
| `list` | yes | `() => readonly ToolDescriptor[]` |
| `describe` | yes | `(id: string) => ToolDescriptor \| undefined` |
| `get` | yes | `(id: string) => ToolContribution<unknown, unknown> \| undefined` |
| `run` | yes | `<TArgs, TResult>( contribution: ToolContribution<TArgs, TResult>, args: TArgs, options?: ToolRunOpt…` |

### ToolRuntimeError

- **Kind**: `type`
- **Signature**: `type ToolRuntimeError = | ToolFailure<'tool-invalid-args', { readonly message: string; readonly value: JsonValue }> | ToolFailure< 'tool-capability-unavailable', { readonly capability: string; readon…`

### ToolRuntimeErrorCode

- **Kind**: `type`
- **Signature**: `type ToolRuntimeErrorCode = ToolRuntimeError['code']`

### ToolSchema

- **Kind**: `interface`
- **Signature**: `interface ToolSchema { parse; describe? }`

| Member | Required | Type |
|---|---|---|
| `parse` | yes | `(value: unknown) => ToolSchemaResult<T>` |
| `describe` | no | `string` |

### ToolSchemaFailure

- **Kind**: `interface`
- **Signature**: `interface ToolSchemaFailure { path; message }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `message` | yes | `string` |

### ToolSchemaResult

- **Kind**: `type`
- **Signature**: `type ToolSchemaResult = | { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: string }`

### ToolSnapshotInput

- **Kind**: `interface`
- **Signature**: `interface ToolSnapshotInput { snapshot?; projectRoot? }`

| Member | Required | Type |
|---|---|---|
| `snapshot` | no | `SnapshotRef` |
| `projectRoot` | no | `string` |

### ToolTerminal

- **Kind**: `type`
- **Signature**: `type ToolTerminal = | { readonly outcome: 'succeeded'; readonly result: TResult; readonly snapshotAfter?: SnapshotRef; readonly artifacts: readonly ArtifactRef[]; readonly cleanup?: ToolCleanupReport…`

### ToolTiming

- **Kind**: `interface`
- **Signature**: `interface ToolTiming { startedAtMs; endedAtMs; durationMs; phases?; unattributedMs?; resources? }`

| Member | Required | Type |
|---|---|---|
| `startedAtMs` | yes | `number` |
| `endedAtMs` | yes | `number` |
| `durationMs` | yes | `number` |
| `phases` | no | `Readonly<Record<ToolTimingPhase, ToolPhaseObservation>>` |
| `unattributedMs` | no | `number` |
| `resources` | no | `Readonly<Partial<Record<ToolResourceKind, ToolResourceObservation>>>` |

### ToolTimingPhase

- **Kind**: `type`
- **Signature**: `type ToolTimingPhase = | 'lookup' | 'lease' | 'transport' | 'execute' | 'capture' | 'finalize' | 'analyze'`

### validateArtifactRefs

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is readonly ArtifactRef[]`

### validatePreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`
