# @forgeax/engine/tool-runtime

> ForgeAX Engine 0.7.0 · Tier: `game` · 157 exports

Realm-neutral typed tool contributions and terminal contracts for AI authoring.

```ts
import { ... } from '@forgeax/engine/tool-runtime';
```

## Exports

### artifactIncompleteError

- **Kind**: `const`
- **Signature**: `(missing: readonly ToolEvidenceKind[], runId: string) => ToolRuntimeError`

### ArtifactManifestValidation

- **Kind**: `type`
- **Signature**: `type ArtifactManifestValidation = | { readonly ok: true; readonly value: ToolArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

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

### AuthenticatedCarrierTransport

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedCarrierTransport { endpoint; connected; lease; started; execute; exit; close }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `connected` | yes | `boolean` |
| `lease` | yes | `(request: CarrierLeaseRequest) => Promise<CarrierResult<CarrierLease>>` |
| `started` | yes | `(request: { readonly leaseId: string }) => Promise<CarrierResult<CarrierState>>` |
| `execute` | yes | `(request: CarrierExecutionRequest) => Promise<{ readonly ok: true; readonly value: ToolTerminal<unk…` |
| `exit` | yes | `(request: { readonly leaseId: string }) => Promise<CarrierResult<CarrierState>>` |
| `close` | yes | `() => void` |

### AuthenticatedCarrierTransportOptions

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedCarrierTransportOptions { endpoint; bearerToken }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `bearerToken` | yes | `string` |

### AuthenticatedLoopbackTransport

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedLoopbackTransport { endpoint; connected; request; close }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `connected` | yes | `boolean` |
| `request` | yes | `( request: ServiceWireRequest, bearerToken: string, options?: { readonly signal?: AbortSignal }, ) …` |
| `close` | yes | `() => void` |

### AuthenticatedLoopbackTransportOptions

- **Kind**: `interface`
- **Signature**: `interface AuthenticatedLoopbackTransportOptions { endpoint; bearerToken }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | yes | `string` |
| `bearerToken` | yes | `string` |

### cancellationError

- **Kind**: `const`
- **Signature**: `(reason: string) => ToolRuntimeError`

### CapabilityToken

- **Kind**: `interface`
- **Signature**: `interface CapabilityToken { kind; version; operation; source; target }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'forgeax-tool-capability'` |
| `version` | yes | `'1.0.0'` |
| `operation` | yes | `MigrationOperation` |
| `source` | yes | `MigrationCapabilityProbe` |
| `target` | yes | `MigrationCapabilityProbe` |

### capabilityUnavailableError

- **Kind**: `const`
- **Signature**: `(capability: string, realm: ToolRealm) => ToolRuntimeError`

### CarrierError

- **Kind**: `interface`
- **Signature**: `interface CarrierError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `CarrierErrorCode` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `Readonly<Record<string, unknown>>` |

### CarrierErrorCode

- **Kind**: `type`
- **Signature**: `type CarrierErrorCode = | 'carrier-consumer-mismatch' | 'carrier-token-invalid' | 'carrier-offer-expired' | 'carrier-started' | 'carrier-exited' | 'carrier-lease-required' | 'carrier-payload-live-sta…`

### CarrierExecutionRequest

- **Kind**: `interface`
- **Signature**: `interface CarrierExecutionRequest { leaseId; descriptorDigest; recipeDigest; args }`

| Member | Required | Type |
|---|---|---|
| `leaseId` | yes | `string` |
| `descriptorDigest` | yes | `string` |
| `recipeDigest` | yes | `string` |
| `args` | yes | `unknown` |

### CarrierLease

- **Kind**: `interface`
- **Signature**: `interface CarrierLease { leaseId; offerId; consumerId; state }`

| Member | Required | Type |
|---|---|---|
| `leaseId` | yes | `string` |
| `offerId` | yes | `string` |
| `consumerId` | yes | `string` |
| `state` | yes | `'leased'` |

### CarrierLeaseRequest

- **Kind**: `interface`
- **Signature**: `interface CarrierLeaseRequest { consumerId; bearerToken; now; descriptorDigest?; recipeDigest? }`

| Member | Required | Type |
|---|---|---|
| `consumerId` | yes | `string` |
| `bearerToken` | yes | `string` |
| `now` | yes | `number` |
| `descriptorDigest` | no | `string` |
| `recipeDigest` | no | `string` |

### CarrierOffer

- **Kind**: `interface`
- **Signature**: `interface CarrierOffer { schemaVersion; projectId; consumerId; offerId; endpoint; bearerToken; livenessToken; expiresAt, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `projectId` | yes | `string` |
| `consumerId` | yes | `string` |
| `offerId` | yes | `string` |
| `endpoint` | yes | `string` |
| `bearerToken` | yes | `string` |
| `livenessToken` | yes | `string` |
| `expiresAt` | yes | `number` |
| `descriptorDigest` | no | `string` |
| `recipeDigest` | no | `string` |
| `state` | yes | `'offered'` |

### CarrierPhase

- **Kind**: `type`
- **Signature**: `type CarrierPhase = CarrierState['state']`

### CarrierResult

- **Kind**: `type`
- **Signature**: `type CarrierResult = | { readonly ok: true; readonly value: T; readonly state: CarrierPhase } | { readonly ok: false; readonly error: CarrierError }`

### CarrierState

- **Kind**: `type`
- **Signature**: `type CarrierState = | { readonly state: 'offered' | 'expired' | 'fallback' } | { readonly state: 'leased' | 'started' | 'exited'; readonly leaseId: string }`

### CarrierStateMachine

- **Kind**: `interface`
- **Signature**: `interface CarrierStateMachine { offer; lease; started; exit; fallback; snapshot }`

| Member | Required | Type |
|---|---|---|
| `offer` | yes | `CarrierOffer` |
| `lease` | yes | `{ (request: CarrierLeaseRequest): CarrierResult<CarrierLease>; (leaseId: string, request: CarrierLe…` |
| `started` | yes | `(leaseId: string) => CarrierResult<CarrierState>` |
| `exit` | yes | `(leaseId: string) => CarrierResult<CarrierState>` |
| `fallback` | yes | `() => CarrierResult<CarrierState>` |
| `snapshot` | yes | `() => CarrierState` |

### CarrierStateMachineOptions

- **Kind**: `interface`
- **Signature**: `interface CarrierStateMachineOptions { projectId; consumerId; endpoint; now; ttlMs; payload?; descriptorDigest?; recipeDigest? }`

| Member | Required | Type |
|---|---|---|
| `projectId` | yes | `string` |
| `consumerId` | yes | `string` |
| `endpoint` | yes | `string` |
| `now` | yes | `number` |
| `ttlMs` | yes | `number` |
| `payload` | no | `unknown` |
| `descriptorDigest` | no | `string` |
| `recipeDigest` | no | `string` |

### CarrierTransportError

- **Kind**: `class`
- **Signature**: `class CarrierTransportError`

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

### createArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: ToolArtifactManifest) => ToolArtifactManifest`

### createArtifactRef

- **Kind**: `function`
- **Signature**: `(input: ArtifactRef) => ArtifactRef`

### createAuthenticatedCarrierTransport

- **Kind**: `function`
- **Signature**: `(options: AuthenticatedCarrierTransportOptions) => AuthenticatedCarrierTransport`

### createAuthenticatedLoopbackTransport

- **Kind**: `function`
- **Signature**: `(options: AuthenticatedLoopbackTransportOptions) => AuthenticatedLoopbackTransport`

### createCapabilityResolver

- **Kind**: `function`
- **Signature**: `(resolve: <T>(capability: ToolCapability<T>) => T | undefined) => ToolCapabilityResolver`

### createCapabilityToken

- **Kind**: `function`
- **Signature**: `(operation: MigrationOperation, source: MigrationCapabilityProbe, version: "1.0.0", target: MigrationCapabilityProbe) => CapabilityToken`

### createCarrierStateMachine

- **Kind**: `function`
- **Signature**: `(options: CarrierStateMachineOptions) => CarrierStateMachine`

### createExclusiveTiming

- **Kind**: `function`
- **Signature**: `(now?: () => number) => ExclusiveTiming`

### createLexicalLease

- **Kind**: `function`
- **Signature**: `(runId: string) => LexicalLease`

### createMigrationRecipe

- **Kind**: `function`
- **Signature**: `(input: { readonly operation: MigrationOperation; readonly args: JsonValue; readonly snapshot?: SnapshotRef; readonly artifacts?: readonly ArtifactRef[]; }) => MigrationRecipe`

### createPreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest) => PreviewArtifactManifest`

### createRealmCapabilityMatrix

- **Kind**: `function`
- **Signature**: `(input: RealmCapabilityInput) => RealmCapabilityMatrix`

### createServiceCapability

- **Kind**: `function`
- **Signature**: `(admission: ServiceAdmissionRef | undefined, expected: ServiceAdmissionExpectation) => ServiceCapability`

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

### ExclusiveTiming

- **Kind**: `interface`
- **Signature**: `interface ExclusiveTiming { begin; end; record; finish }`

| Member | Required | Type |
|---|---|---|
| `begin` | yes | `(phase: ToolTimingPhase) => void` |
| `end` | yes | `(phase: ToolTimingPhase) => void` |
| `record` | yes | `(phase: ToolTimingPhase, durationMs: number) => void` |
| `finish` | yes | `() => ExclusiveTimingResult` |

### ExclusiveTimingResult

- **Kind**: `interface`
- **Signature**: `interface ExclusiveTimingResult { startedAtMs; endedAtMs; totalMs; phases }`

| Member | Required | Type |
|---|---|---|
| `startedAtMs` | yes | `number` |
| `endedAtMs` | yes | `number` |
| `totalMs` | yes | `number` |
| `phases` | yes | `Readonly<Record<ToolTimingPhase, ToolPhaseObservation>>` |

### finishToolTiming

- **Kind**: `function`
- **Signature**: `(startedAtMs: number, operationTiming?: ExclusiveTiming) => ToolTiming`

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

### LeaseCleanupFailure

- **Kind**: `interface`
- **Signature**: `interface LeaseCleanupFailure { owner; message }`

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `string` |
| `message` | yes | `string` |

### LeaseTermination

- **Kind**: `interface`
- **Signature**: `interface LeaseTermination { terminalId; reason; failures }`

| Member | Required | Type |
|---|---|---|
| `terminalId` | yes | `string` |
| `reason` | yes | `LeaseTerminationReason` |
| `failures` | yes | `readonly LeaseCleanupFailure[]` |

### LeaseTerminationReason

- **Kind**: `type`
- **Signature**: `type LeaseTerminationReason = | 'terminal' | 'cancel' | 'timeout' | 'disconnect' | 'provider-exit'`

### LexicalLease

- **Kind**: `interface`
- **Signature**: `interface LexicalLease { state; register; terminate }`

| Member | Required | Type |
|---|---|---|
| `state` | yes | `'active' \| 'terminating' \| 'terminated'` |
| `register` | yes | `(owner: string, cleanup: () => void \| Promise<void>) => boolean` |
| `terminate` | yes | `(reason: LeaseTerminationReason) => Promise<LeaseTermination>` |

### MigrationCapabilityProbe

- **Kind**: `interface`
- **Signature**: `interface MigrationCapabilityProbe { realm; catalogDigest; rhiBackend; evidence; carrier; service }`

| Member | Required | Type |
|---|---|---|
| `realm` | yes | `ToolRealm` |
| `catalogDigest` | yes | `string` |
| `rhiBackend` | yes | `'webgpu' \| 'null' \| 'unknown'` |
| `evidence` | yes | `readonly ToolEvidenceKind[]` |
| `carrier` | yes | `boolean` |
| `service` | yes | `boolean` |

### MigrationOperation

- **Kind**: `type`
- **Signature**: `type MigrationOperation = | 'project.build' | 'author.plugin-install' | 'preview.run' | 'project.preview' | 'asset.material.preview' | 'asset.mesh.preview' | 'asset.vfx.preview' | 'asset.texture.prev…`

### MigrationPayloadValidation

- **Kind**: `type`
- **Signature**: `type MigrationPayloadValidation = | { readonly ok: true } | { readonly ok: false; readonly error: ToolRuntimeError }`

### MigrationRecipe

- **Kind**: `interface`
- **Signature**: `interface MigrationRecipe { operation; args; snapshot?; artifacts }`

| Member | Required | Type |
|---|---|---|
| `operation` | yes | `MigrationOperation` |
| `args` | yes | `JsonValue` |
| `snapshot` | no | `SnapshotRef` |
| `artifacts` | yes | `readonly ArtifactRef[]` |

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
- **Signature**: `interface PreviewArtifactManifestEntry { kind; role; mediaType; derivedFrom }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `PreviewArtifactKind` |
| `role` | yes | `PreviewArtifactRole` |
| `mediaType` | yes | `string` |
| `derivedFrom` | yes | `readonly string[]` |

### PreviewArtifactManifestValidation

- **Kind**: `type`
- **Signature**: `type PreviewArtifactManifestValidation = | { readonly ok: true; readonly value: PreviewArtifactManifest } | { readonly ok: false; readonly error: ReturnType<typeof artifactManifestError> }`

### PreviewArtifactRole

- **Kind**: `type`
- **Signature**: `type PreviewArtifactRole = keyof typeof PREVIEW_ROLE_KINDS`

### probeMigrationTarget

- **Kind**: `function`
- **Signature**: `(token: CapabilityToken, target: MigrationCapabilityProbe) => { readonly ok: true; readonly value: MigrationCapabilityProbe; } | { readonly ok: false; readonly error: ToolRuntimeError; }`

### RealmBootstrapValidation

- **Kind**: `type`
- **Signature**: `type RealmBootstrapValidation = | { readonly ok: true } | { readonly ok: false; readonly error: ToolRuntimeError }`

### RealmCapability

- **Kind**: `interface`
- **Signature**: `interface RealmCapability { realm; supported; reason? }`

| Member | Required | Type |
|---|---|---|
| `realm` | yes | `ToolRealm` |
| `supported` | yes | `boolean` |
| `reason` | no | `'realm-capability-unavailable'` |

### RealmCapabilityInput

- **Kind**: `interface`
- **Signature**: `interface RealmCapabilityInput { catalogDigest; supported }`

| Member | Required | Type |
|---|---|---|
| `catalogDigest` | yes | `string` |
| `supported` | yes | `Readonly<Record<ToolRealm, boolean>>` |

### RealmCapabilityMatrix

- **Kind**: `interface`
- **Signature**: `interface RealmCapabilityMatrix { catalogDigest; realms }`

| Member | Required | Type |
|---|---|---|
| `catalogDigest` | yes | `string` |
| `realms` | yes | `Readonly<Record<ToolRealm, RealmCapability>>` |

### ServiceAdmissionExpectation

- **Kind**: `interface`
- **Signature**: `interface ServiceAdmissionExpectation {  }`

### ServiceAdmissionRef

- **Kind**: `interface`
- **Signature**: `interface ServiceAdmissionRef { schema; reportDigest; toolId; descriptorDigest; recipeDigest; workloadClass; codeDigest; browserVersion, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `schema` | yes | `'forgeax.tool-service-admission-ref.v1'` |
| `reportDigest` | yes | `string` |
| `toolId` | yes | `string` |
| `descriptorDigest` | yes | `string` |
| `recipeDigest` | yes | `string` |
| `workloadClass` | yes | `string` |
| `codeDigest` | yes | `string` |
| `browserVersion` | yes | `string` |
| `backend` | yes | `'webgpu'` |
| `frameCount` | yes | `number` |
| `samples` | yes | `{ readonly privateCold: number; readonly privateWarm: number; readonly serviceCold: number; readonl…` |
| `correctness` | yes | `{ readonly terminalEquivalent: boolean; readonly artifactIntegrity: boolean; readonly freshReplay: …` |
| `performance` | yes | `{ readonly privateMedianMs: number; readonly privateP95Ms: number; readonly privateMaxMs: number; r…` |
| `cleanupPassed` | yes | `boolean` |
| `evictionPassed` | yes | `boolean` |

### ServiceCapability

- **Kind**: `type`
- **Signature**: `type ServiceCapability = | { readonly available: true; readonly reportDigest?: string } | { readonly available: false; readonly code: 'tool-service-capability-absent'; readonly expected: 'an admitted…`

### ServiceWireHandler

- **Kind**: `type`
- **Signature**: `type ServiceWireHandler = ( request: ServiceWireRequest, ) => Promise<ToolTerminal<unknown>> | ToolTerminal<unknown>`

### ServiceWireRequest

- **Kind**: `interface`
- **Signature**: `interface ServiceWireRequest { descriptorDigest; recipeDigest; args }`

| Member | Required | Type |
|---|---|---|
| `descriptorDigest` | yes | `string` |
| `recipeDigest` | yes | `string` |
| `args` | yes | `JsonValue` |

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

### startToolTiming

- **Kind**: `function`
- **Signature**: `() => number`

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

### ToolArtifactIdentity

- **Kind**: `interface`
- **Signature**: `interface ToolArtifactIdentity { runId; snapshotDigest; stepId; frameId; captureId }`

| Member | Required | Type |
|---|---|---|
| `runId` | yes | `string` |
| `snapshotDigest` | yes | `string` |
| `stepId` | yes | `string` |
| `frameId` | yes | `number` |
| `captureId` | yes | `string` |

### ToolArtifactManifest

- **Kind**: `interface`
- **Signature**: `interface ToolArtifactManifest { schemaVersion; identity; artifacts }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `'1.0.0'` |
| `identity` | yes | `ToolArtifactIdentity` |
| `artifacts` | yes | `readonly ToolArtifactManifestEntry[]` |

### ToolArtifactManifestEntry

- **Kind**: `interface`
- **Signature**: `interface ToolArtifactManifestEntry { owner; kind; uri; digest; byteLength; mediaType?; derivedFrom? }`

| Member | Required | Type |
|---|---|---|
| `owner` | yes | `string` |
| `kind` | yes | `ToolEvidenceKind` |
| `uri` | yes | `string` |
| `digest` | yes | `string` |
| `byteLength` | yes | `number` |
| `mediaType` | no | `string` |
| `derivedFrom` | no | `readonly string[]` |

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
- **Signature**: `interface ToolDescriptor { id; path?; title; summary; realm; argsSchema; resultSchema; evidence, … (+6) }`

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
| `preview` | no | `ToolPreviewContract` |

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

### ToolExecutorValue

- **Kind**: `type`
- **Signature**: `type ToolExecutorValue = | TResult | ToolTerminal<TResult> | { readonly ok: true; readonly value: TResult; readonly snapshotAfter?: SnapshotRef; readonly artifacts?: readonly ArtifactRef[]; readonly …`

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

### ToolPreviewContract

- **Kind**: `interface`
- **Signature**: `interface ToolPreviewContract { realm; subject; snapshot; requiredEvidence }`
- **Summary**: The portable preview contract shared by descriptor, terminal and artifact readers.

| Member | Required | Type |
|---|---|---|
| `realm` | yes | `ToolRealm` |
| `subject` | yes | `ToolSubjectRef` |
| `snapshot` | yes | `SnapshotRef` |
| `requiredEvidence` | yes | `readonly ToolEvidenceKind[]` |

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
- **Signature**: `type ToolRuntimeError = | ToolFailure<'tool-bootstrap-not-clone-safe', { readonly message: string }> | ToolFailure<'tool-migration-live-state', { readonly path: string; readonly key: string }> | Tool…`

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

### ToolSubjectRef

- **Kind**: `interface`
- **Signature**: `interface ToolSubjectRef { kind; guid }`
- **Summary**: Stable subject identity carried by a domain contribution, never a live handle.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `string` |
| `guid` | yes | `string` |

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

### validateArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: ToolArtifactManifest, required: readonly ToolEvidenceKind[]) => ArtifactManifestValidation`

### validateArtifactRefs

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is readonly ArtifactRef[]`

### validateMigrationPayload

- **Kind**: `function`
- **Signature**: `(value: unknown) => MigrationPayloadValidation`

### validatePreviewArtifactManifest

- **Kind**: `function`
- **Signature**: `(manifest: PreviewArtifactManifest, requiredRoles: readonly PreviewArtifactRole[]) => PreviewArtifactManifestValidation`

### validateRealmBootstrapPayload

- **Kind**: `function`
- **Signature**: `(value: unknown) => RealmBootstrapValidation`
