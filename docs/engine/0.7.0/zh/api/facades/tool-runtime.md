# @forgeax/engine/tool-runtime

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 157 个导出

Realm-neutral typed tool contributions and terminal contracts for AI authoring.

```ts
import { ... } from '@forgeax/engine/tool-runtime';
```

## 导出符号

### artifactIncompleteError

- **类型**: `const`
- **签名**: `(missing: readonly ToolEvidenceKind[], runId: string) => ToolRuntimeError`

### ArtifactManifestValidation

- **类型**: `type`
- **签名**: `type ArtifactManifestValidation = | { readonly ok: true; readonly value: ToolArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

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

### AuthenticatedCarrierTransport

- **类型**: `interface`
- **签名**: `interface AuthenticatedCarrierTransport { endpoint; connected; lease; started; execute; exit; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `connected` | 是 | `boolean` |
| `lease` | 是 | `(request: CarrierLeaseRequest) => Promise<CarrierResult<CarrierLease>>` |
| `started` | 是 | `(request: { readonly leaseId: string }) => Promise<CarrierResult<CarrierState>>` |
| `execute` | 是 | `(request: CarrierExecutionRequest) => Promise<{ readonly ok: true; readonly value: ToolTerminal<unk…` |
| `exit` | 是 | `(request: { readonly leaseId: string }) => Promise<CarrierResult<CarrierState>>` |
| `close` | 是 | `() => void` |

### AuthenticatedCarrierTransportOptions

- **类型**: `interface`
- **签名**: `interface AuthenticatedCarrierTransportOptions { endpoint; bearerToken }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `bearerToken` | 是 | `string` |

### AuthenticatedLoopbackTransport

- **类型**: `interface`
- **签名**: `interface AuthenticatedLoopbackTransport { endpoint; connected; request; close }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `connected` | 是 | `boolean` |
| `request` | 是 | `( request: ServiceWireRequest, bearerToken: string, options?: { readonly signal?: AbortSignal }, ) …` |
| `close` | 是 | `() => void` |

### AuthenticatedLoopbackTransportOptions

- **类型**: `interface`
- **签名**: `interface AuthenticatedLoopbackTransportOptions { endpoint; bearerToken }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 是 | `string` |
| `bearerToken` | 是 | `string` |

### cancellationError

- **类型**: `const`
- **签名**: `(reason: string) => ToolRuntimeError`

### CapabilityToken

- **类型**: `interface`
- **签名**: `interface CapabilityToken { kind; version; operation; source; target }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'forgeax-tool-capability'` |
| `version` | 是 | `'1.0.0'` |
| `operation` | 是 | `MigrationOperation` |
| `source` | 是 | `MigrationCapabilityProbe` |
| `target` | 是 | `MigrationCapabilityProbe` |

### capabilityUnavailableError

- **类型**: `const`
- **签名**: `(capability: string, realm: ToolRealm) => ToolRuntimeError`

### CarrierError

- **类型**: `interface`
- **签名**: `interface CarrierError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `CarrierErrorCode` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `Readonly<Record<string, unknown>>` |

### CarrierErrorCode

- **类型**: `type`
- **签名**: `type CarrierErrorCode = | 'carrier-consumer-mismatch' | 'carrier-token-invalid' | 'carrier-offer-expired' | 'carrier-started' | 'carrier-exited' | 'carrier-lease-required' | 'carrier-payload-live-sta…`

### CarrierExecutionRequest

- **类型**: `interface`
- **签名**: `interface CarrierExecutionRequest { leaseId; descriptorDigest; recipeDigest; args }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `leaseId` | 是 | `string` |
| `descriptorDigest` | 是 | `string` |
| `recipeDigest` | 是 | `string` |
| `args` | 是 | `unknown` |

### CarrierLease

- **类型**: `interface`
- **签名**: `interface CarrierLease { leaseId; offerId; consumerId; state }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `leaseId` | 是 | `string` |
| `offerId` | 是 | `string` |
| `consumerId` | 是 | `string` |
| `state` | 是 | `'leased'` |

### CarrierLeaseRequest

- **类型**: `interface`
- **签名**: `interface CarrierLeaseRequest { consumerId; bearerToken; now; descriptorDigest?; recipeDigest? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `consumerId` | 是 | `string` |
| `bearerToken` | 是 | `string` |
| `now` | 是 | `number` |
| `descriptorDigest` | 否 | `string` |
| `recipeDigest` | 否 | `string` |

### CarrierOffer

- **类型**: `interface`
- **签名**: `interface CarrierOffer { schemaVersion; projectId; consumerId; offerId; endpoint; bearerToken; livenessToken; expiresAt, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `projectId` | 是 | `string` |
| `consumerId` | 是 | `string` |
| `offerId` | 是 | `string` |
| `endpoint` | 是 | `string` |
| `bearerToken` | 是 | `string` |
| `livenessToken` | 是 | `string` |
| `expiresAt` | 是 | `number` |
| `descriptorDigest` | 否 | `string` |
| `recipeDigest` | 否 | `string` |
| `state` | 是 | `'offered'` |

### CarrierPhase

- **类型**: `type`
- **签名**: `type CarrierPhase = CarrierState['state']`

### CarrierResult

- **类型**: `type`
- **签名**: `type CarrierResult = | { readonly ok: true; readonly value: T; readonly state: CarrierPhase } | { readonly ok: false; readonly error: CarrierError }`

### CarrierState

- **类型**: `type`
- **签名**: `type CarrierState = | { readonly state: 'offered' | 'expired' | 'fallback' } | { readonly state: 'leased' | 'started' | 'exited'; readonly leaseId: string }`

### CarrierStateMachine

- **类型**: `interface`
- **签名**: `interface CarrierStateMachine { offer; lease; started; exit; fallback; snapshot }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offer` | 是 | `CarrierOffer` |
| `lease` | 是 | `{ (request: CarrierLeaseRequest): CarrierResult<CarrierLease>; (leaseId: string, request: CarrierLe…` |
| `started` | 是 | `(leaseId: string) => CarrierResult<CarrierState>` |
| `exit` | 是 | `(leaseId: string) => CarrierResult<CarrierState>` |
| `fallback` | 是 | `() => CarrierResult<CarrierState>` |
| `snapshot` | 是 | `() => CarrierState` |

### CarrierStateMachineOptions

- **类型**: `interface`
- **签名**: `interface CarrierStateMachineOptions { projectId; consumerId; endpoint; now; ttlMs; payload?; descriptorDigest?; recipeDigest? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `projectId` | 是 | `string` |
| `consumerId` | 是 | `string` |
| `endpoint` | 是 | `string` |
| `now` | 是 | `number` |
| `ttlMs` | 是 | `number` |
| `payload` | 否 | `unknown` |
| `descriptorDigest` | 否 | `string` |
| `recipeDigest` | 否 | `string` |

### CarrierTransportError

- **类型**: `class`
- **签名**: `class CarrierTransportError`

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

### createArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: ToolArtifactManifest) => ToolArtifactManifest`

### createArtifactRef

- **类型**: `function`
- **签名**: `(input: ArtifactRef) => ArtifactRef`

### createAuthenticatedCarrierTransport

- **类型**: `function`
- **签名**: `(options: AuthenticatedCarrierTransportOptions) => AuthenticatedCarrierTransport`

### createAuthenticatedLoopbackTransport

- **类型**: `function`
- **签名**: `(options: AuthenticatedLoopbackTransportOptions) => AuthenticatedLoopbackTransport`

### createCapabilityResolver

- **类型**: `function`
- **签名**: `(resolve: <T>(capability: ToolCapability<T>) => T | undefined) => ToolCapabilityResolver`

### createCapabilityToken

- **类型**: `function`
- **签名**: `(operation: MigrationOperation, source: MigrationCapabilityProbe, version: "1.0.0", target: MigrationCapabilityProbe) => CapabilityToken`

### createCarrierStateMachine

- **类型**: `function`
- **签名**: `(options: CarrierStateMachineOptions) => CarrierStateMachine`

### createExclusiveTiming

- **类型**: `function`
- **签名**: `(now?: () => number) => ExclusiveTiming`

### createLexicalLease

- **类型**: `function`
- **签名**: `(runId: string) => LexicalLease`

### createMigrationRecipe

- **类型**: `function`
- **签名**: `(input: { readonly operation: MigrationOperation; readonly args: JsonValue; readonly snapshot?: SnapshotRef; readonly artifacts?: readonly ArtifactRef[]; }) => MigrationRecipe`

### createPreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createRealmCapabilityMatrix

- **类型**: `function`
- **签名**: `(input: RealmCapabilityInput) => RealmCapabilityMatrix`

### createServiceCapability

- **类型**: `function`
- **签名**: `(admission: ServiceAdmissionRef | undefined, expected: ServiceAdmissionExpectation) => ServiceCapability`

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

### ExclusiveTiming

- **类型**: `interface`
- **签名**: `interface ExclusiveTiming { begin; end; record; finish }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `begin` | 是 | `(phase: ToolTimingPhase) => void` |
| `end` | 是 | `(phase: ToolTimingPhase) => void` |
| `record` | 是 | `(phase: ToolTimingPhase, durationMs: number) => void` |
| `finish` | 是 | `() => ExclusiveTimingResult` |

### ExclusiveTimingResult

- **类型**: `interface`
- **签名**: `interface ExclusiveTimingResult { startedAtMs; endedAtMs; totalMs; phases }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `startedAtMs` | 是 | `number` |
| `endedAtMs` | 是 | `number` |
| `totalMs` | 是 | `number` |
| `phases` | 是 | `Readonly<Record<ToolTimingPhase, ToolPhaseObservation>>` |

### finishToolTiming

- **类型**: `function`
- **签名**: `(startedAtMs: number, operationTiming?: ExclusiveTiming) => ToolTiming`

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

### LeaseCleanupFailure

- **类型**: `interface`
- **签名**: `interface LeaseCleanupFailure { owner; message }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `string` |
| `message` | 是 | `string` |

### LeaseTermination

- **类型**: `interface`
- **签名**: `interface LeaseTermination { terminalId; reason; failures }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `terminalId` | 是 | `string` |
| `reason` | 是 | `LeaseTerminationReason` |
| `failures` | 是 | `readonly LeaseCleanupFailure[]` |

### LeaseTerminationReason

- **类型**: `type`
- **签名**: `type LeaseTerminationReason = | 'terminal' | 'cancel' | 'timeout' | 'disconnect' | 'provider-exit'`

### LexicalLease

- **类型**: `interface`
- **签名**: `interface LexicalLease { state; register; terminate }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `state` | 是 | `'active' \| 'terminating' \| 'terminated'` |
| `register` | 是 | `(owner: string, cleanup: () => void \| Promise<void>) => boolean` |
| `terminate` | 是 | `(reason: LeaseTerminationReason) => Promise<LeaseTermination>` |

### MigrationCapabilityProbe

- **类型**: `interface`
- **签名**: `interface MigrationCapabilityProbe { realm; catalogDigest; rhiBackend; evidence; carrier; service }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `realm` | 是 | `ToolRealm` |
| `catalogDigest` | 是 | `string` |
| `rhiBackend` | 是 | `'webgpu' \| 'null' \| 'unknown'` |
| `evidence` | 是 | `readonly ToolEvidenceKind[]` |
| `carrier` | 是 | `boolean` |
| `service` | 是 | `boolean` |

### MigrationOperation

- **类型**: `type`
- **签名**: `type MigrationOperation = | 'project.build' | 'author.plugin-install' | 'preview.run' | 'project.preview' | 'asset.material.preview' | 'asset.mesh.preview' | 'asset.vfx.preview' | 'asset.texture.prev…`

### MigrationPayloadValidation

- **类型**: `type`
- **签名**: `type MigrationPayloadValidation = | { readonly ok: true } | { readonly ok: false; readonly error: ToolRuntimeError }`

### MigrationRecipe

- **类型**: `interface`
- **签名**: `interface MigrationRecipe { operation; args; snapshot?; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `operation` | 是 | `MigrationOperation` |
| `args` | 是 | `JsonValue` |
| `snapshot` | 否 | `SnapshotRef` |
| `artifacts` | 是 | `readonly ArtifactRef[]` |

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
- **签名**: `interface PreviewArtifactManifestEntry { kind; role; mediaType; derivedFrom }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `PreviewArtifactKind` |
| `role` | 是 | `PreviewArtifactRole` |
| `mediaType` | 是 | `string` |
| `derivedFrom` | 是 | `readonly string[]` |

### PreviewArtifactManifestValidation

- **类型**: `type`
- **签名**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **类型**: `type`
- **签名**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### probeMigrationTarget

- **类型**: `function`
- **签名**: `(token: CapabilityToken, target: MigrationCapabilityProbe) => { readonly ok: true; readonly value: MigrationCapabilityProbe; } | { readonly ok: false; readonly error: ToolRuntimeError; }`

### RealmBootstrapValidation

- **类型**: `type`
- **签名**: `type RealmBootstrapValidation = | { readonly ok: true } | { readonly ok: false; readonly error: ToolRuntimeError }`

### RealmCapability

- **类型**: `interface`
- **签名**: `interface RealmCapability { realm; supported; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `realm` | 是 | `ToolRealm` |
| `supported` | 是 | `boolean` |
| `reason` | 否 | `'realm-capability-unavailable'` |

### RealmCapabilityInput

- **类型**: `interface`
- **签名**: `interface RealmCapabilityInput { catalogDigest; supported }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `catalogDigest` | 是 | `string` |
| `supported` | 是 | `Readonly<Record<ToolRealm, boolean>>` |

### RealmCapabilityMatrix

- **类型**: `interface`
- **签名**: `interface RealmCapabilityMatrix { catalogDigest; realms }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `catalogDigest` | 是 | `string` |
| `realms` | 是 | `Readonly<Record<ToolRealm, RealmCapability>>` |

### ServiceAdmissionExpectation

- **类型**: `interface`
- **签名**: `interface ServiceAdmissionExpectation {  }`

### ServiceAdmissionRef

- **类型**: `interface`
- **签名**: `interface ServiceAdmissionRef { schema; reportDigest; toolId; descriptorDigest; recipeDigest; workloadClass; codeDigest; browserVersion, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schema` | 是 | `'forgeax.tool-service-admission-ref.v1'` |
| `reportDigest` | 是 | `string` |
| `toolId` | 是 | `string` |
| `descriptorDigest` | 是 | `string` |
| `recipeDigest` | 是 | `string` |
| `workloadClass` | 是 | `string` |
| `codeDigest` | 是 | `string` |
| `browserVersion` | 是 | `string` |
| `backend` | 是 | `'webgpu'` |
| `frameCount` | 是 | `number` |
| `samples` | 是 | `{ readonly privateCold: number; readonly privateWarm: number; readonly serviceCold: number; readonl…` |
| `correctness` | 是 | `{ readonly terminalEquivalent: boolean; readonly artifactIntegrity: boolean; readonly freshReplay: …` |
| `performance` | 是 | `{ readonly privateMedianMs: number; readonly privateP95Ms: number; readonly privateMaxMs: number; r…` |
| `cleanupPassed` | 是 | `boolean` |
| `evictionPassed` | 是 | `boolean` |

### ServiceCapability

- **类型**: `type`
- **签名**: `type ServiceCapability = | { readonly available: true; readonly reportDigest?: string } | { readonly available: false; readonly code: 'tool-service-capability-absent'; readonly expected: 'an admitted…`

### ServiceWireHandler

- **类型**: `type`
- **签名**: `type ServiceWireHandler = ( request: ServiceWireRequest, ) => Promise<ToolTerminal<unknown>> | ToolTerminal<unknown>`

### ServiceWireRequest

- **类型**: `interface`
- **签名**: `interface ServiceWireRequest { descriptorDigest; recipeDigest; args }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `descriptorDigest` | 是 | `string` |
| `recipeDigest` | 是 | `string` |
| `args` | 是 | `JsonValue` |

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

### startToolTiming

- **类型**: `function`
- **签名**: `() => number`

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

### ToolArtifactIdentity

- **类型**: `interface`
- **签名**: `interface ToolArtifactIdentity { runId; snapshotDigest; stepId; frameId; captureId }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `runId` | 是 | `string` |
| `snapshotDigest` | 是 | `string` |
| `stepId` | 是 | `string` |
| `frameId` | 是 | `number` |
| `captureId` | 是 | `string` |

### ToolArtifactManifest

- **类型**: `interface`
- **签名**: `interface ToolArtifactManifest { schemaVersion; identity; artifacts }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `'1.0.0'` |
| `identity` | 是 | `ToolArtifactIdentity` |
| `artifacts` | 是 | `readonly ToolArtifactManifestEntry[]` |

### ToolArtifactManifestEntry

- **类型**: `interface`
- **签名**: `interface ToolArtifactManifestEntry { owner; kind; uri; digest; byteLength; mediaType?; derivedFrom? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `owner` | 是 | `string` |
| `kind` | 是 | `ToolEvidenceKind` |
| `uri` | 是 | `string` |
| `digest` | 是 | `string` |
| `byteLength` | 是 | `number` |
| `mediaType` | 否 | `string` |
| `derivedFrom` | 否 | `readonly string[]` |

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
- **签名**: `interface ToolDescriptor { id; path?; title; summary; realm; argsSchema; resultSchema; evidence, … (+6) }`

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
| `preview` | 否 | `ToolPreviewContract` |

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

### ToolExecutorValue

- **类型**: `type`
- **签名**: `type ToolExecutorValue = | TResult | ToolTerminal<TResult> | { readonly ok: true; readonly value: TResult; readonly snapshotAfter?: SnapshotRef; readonly artifacts?: readonly ArtifactRef[]; readonly …`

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

### ToolPreviewContract

- **类型**: `interface`
- **签名**: `interface ToolPreviewContract { realm; subject; snapshot; requiredEvidence }`
- **说明**: The portable preview contract shared by descriptor, terminal and artifact readers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `realm` | 是 | `ToolRealm` |
| `subject` | 是 | `ToolSubjectRef` |
| `snapshot` | 是 | `SnapshotRef` |
| `requiredEvidence` | 是 | `readonly ToolEvidenceKind[]` |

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
- **签名**: `type ToolRuntimeError = | ToolFailure<'tool-bootstrap-not-clone-safe', { readonly message: string }> | ToolFailure<'tool-migration-live-state', { readonly path: string; readonly key: string }> | Tool…`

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

### ToolSubjectRef

- **类型**: `interface`
- **签名**: `interface ToolSubjectRef { kind; guid }`
- **说明**: Stable subject identity carried by a domain contribution, never a live handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `string` |
| `guid` | 是 | `string` |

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

### validateArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: ToolArtifactManifest, required: readonly ToolEvidenceKind[]) => ArtifactManifestValidation`

### validateArtifactRefs

- **类型**: `function`
- **签名**: `(value: unknown) => value is readonly ArtifactRef[]`

### validateMigrationPayload

- **类型**: `function`
- **签名**: `(value: unknown) => MigrationPayloadValidation`

### validatePreviewArtifactManifest

- **类型**: `function`
- **签名**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`

### validateRealmBootstrapPayload

- **类型**: `function`
- **签名**: `(value: unknown) => RealmBootstrapValidation`
