# @forgeax/engine/net

> ForgeAX Engine 0.7.1 · Tier: `game` · 75 exports

Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine.

```ts
import { ... } from '@forgeax/engine/net';
```

## Exports

### applyReplicationPacket

- **Kind**: `function`
- **Signature**: `(replica: ReplicaCoordinator, packet: ReplicationDataPacket) => Result<ReplicaPacketOutcome, NetError>`

### AuthorityCoordinator

- **Kind**: `class`
- **Signature**: `class AuthorityCoordinator { idFor(), rebindSession(), resumeSession(), forgetSession(), publish(), publishFull(), nextPublicationEpoch(), #publish() }`

### createAuthorityCoordinator

- **Kind**: `function`
- **Signature**: `(world: World, profile: ReplicationProfile) => AuthorityCoordinator`

### createMemoryEndpointConnector

- **Kind**: `function`
- **Signature**: `(createEndpoint: () => NetEndpoint) => NetEndpointConnector`
- **Summary**: Create a replaceable, realm-neutral connector over a deterministic endpoint factory.

### createMemoryEndpointPair

- **Kind**: `function`
- **Signature**: `() => [NetEndpoint, NetEndpoint]`

### createMemoryEndpointPairWithController

- **Kind**: `function`
- **Signature**: `() => { readonly endpoints: [NetEndpoint, NetEndpoint]; readonly controller: MemoryFaultController; }`

### createReplicaCoordinator

- **Kind**: `function`
- **Signature**: `(world: World, profile: ReplicationProfile, interpolation?: ReplicaInterpolation) => ReplicaCoordinator`

### createSessionId

- **Kind**: `function`
- **Signature**: `(value: number) => Result<SessionId, NetError>`
- **Summary**: Create a positive application identity without allowing plain numbers to cross the seam.

### decodeAndApplyReplicationPacket

- **Kind**: `function`
- **Signature**: `(replica: ReplicaCoordinator, bytes: Uint8Array, limits: ReplicationLimits) => Result<ReplicaPacketOutcome, NetError>`

### decodeReplicationPacket

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, limits: ReplicationLimits) => Result<ReplicationPacket, NetError>`

### DEFAULT_NET_RECOVERY_POLICY

- **Kind**: `const`
- **Signature**: `NetRecoveryPolicy`
- **Summary**: Finite, deterministic recovery bounds shared by every transport adapter.

### DEFAULT_REPLICATION_LIMITS

- **Kind**: `const`
- **Signature**: `ReplicationLimits`

### defineReplicaInterpolation

- **Kind**: `function`
- **Signature**: `(profile: ReplicationProfile, specs: readonly ReplicaInterpolationSpec[]) => Result<ReplicaInterpolation, NetError>`

### defineReplication

- **Kind**: `function`
- **Signature**: `(options: DefineReplicationOptions) => Result<ReplicationProfile, NetError>`

### DefineReplicationOptions

- **Kind**: `interface`
- **Signature**: `interface DefineReplicationOptions { name; entities; components; limits? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `entities` | yes | `ReplicationEntityFilter` |
| `components` | yes | `readonly Component[]` |
| `limits` | no | `Partial<ReplicationLimits>` |

### encodeReplicationPacket

- **Kind**: `function`
- **Signature**: `(packet: ReplicationPacket, limits: ReplicationLimits) => Result<Uint8Array, NetError>`

### EndpointError

- **Kind**: `const`
- **Signature**: `EndpointErrorConstructor`

### EndpointErrorCode

- **Kind**: `type`
- **Signature**: `type EndpointErrorCode = keyof EndpointErrorDetailByCode`
- **Summary**: Transport-level endpoint error codes (requirements AC-02, AC-13).

### EndpointErrorDetail

- **Kind**: `type`
- **Signature**: `type EndpointErrorDetail = EndpointErrorDetailFor<EndpointErrorCode>`
- **Summary**: Tagged union of all endpoint error detail variants.

### EndpointEvent

- **Kind**: `type`
- **Signature**: `type EndpointEvent = | { readonly kind: 'peer-connected'; readonly peerId: PeerId } | { readonly kind: 'peer-disconnected'; readonly peerId: PeerId } | { readonly kind: 'message'; readonly peerId: Pe…`
- **Summary**: Transport-level event emitted by NetEndpoint.poll().

### isEndpointError

- **Kind**: `function`
- **Signature**: `(err: unknown) => err is EndpointError`
- **Summary**: Type guard for narrowing unknown to EndpointError.

### isLegalNetSessionTransition

- **Kind**: `function`
- **Signature**: `(from: NetSessionStateKind, to: NetSessionStateKind) => boolean`

### isTerminalNetSessionState

- **Kind**: `function`
- **Signature**: `(state: Pick<NetSessionState, "kind">) => boolean`
- **Summary**: `failed` and `retired` own no further transport work; only retirement may follow.

### MemoryFaultController

- **Kind**: `interface`
- **Signature**: `interface MemoryFaultController { delayNextDelivery; duplicateNextDelivery; malformNextDelivery; disconnectPeer }`

| Member | Required | Type |
|---|---|---|
| `delayNextDelivery` | yes | `(ms: number) => void` |
| `duplicateNextDelivery` | yes | `() => void` |
| `malformNextDelivery` | yes | `() => void` |
| `disconnectPeer` | yes | `(endpoint: NetEndpoint) => void` |

### NetEndpoint

- **Kind**: `interface`
- **Signature**: `interface NetEndpoint { poll; send; disconnect; close }`
- **Summary**: Transport-only endpoint contract.

| Member | Required | Type |
|---|---|---|
| `poll` | yes | `() => EndpointEvent[]` |
| `send` | yes | `(peerId: PeerId, data: Uint8Array) => Result<void, EndpointError>` |
| `disconnect` | yes | `(peerId: PeerId) => Result<void, EndpointError>` |
| `close` | yes | `() => Result<void, EndpointError>` |

### NetEndpointConnector

- **Kind**: `interface`
- **Signature**: `interface NetEndpointConnector { connect }`
- **Summary**: Realm-neutral capability for creating a replacement endpoint.

| Member | Required | Type |
|---|---|---|
| `connect` | yes | `(signal: AbortSignal) => Promise<Result<NetEndpoint, EndpointError>>` |

### NetError

- **Kind**: `const`
- **Signature**: `NetErrorConstructor`

### NetErrorCode

- **Kind**: `type`
- **Signature**: `type NetErrorCode = keyof NetErrorDetailByCode`

### NetErrorDetail

- **Kind**: `type`
- **Signature**: `type NetErrorDetail = NetErrorDetailFor<NetErrorCode>`

### NetErrorDetailFor

- **Kind**: `type`
- **Signature**: `type NetErrorDetailFor = NetErrorDetailByCode[C]`

### netPlugin

- **Kind**: `function`
- **Signature**: `(config: NetPluginConfig) => Plugin`

### NetPluginConfig

- **Kind**: `type`
- **Signature**: `type NetPluginConfig = Omit<NetSessionConfig, 'maxRawMessages'> & { readonly maxRawMessages?: NetSessionConfig['maxRawMessages']; }`

### NetRecoveryOutcome

- **Kind**: `type`
- **Signature**: `type NetRecoveryOutcome = | { readonly kind: 'started'; readonly sessionId: SessionId } | { readonly kind: 'already-recovering'; readonly sessionId: SessionId } | { readonly kind: 'already-active'; r…`
- **Summary**: Stable result kinds for repeated recovery requests.

### NetRecoveryPolicy

- **Kind**: `interface`
- **Signature**: `interface NetRecoveryPolicy { maxSessions; maxPendingPackets; ackTimeoutMs; maxPacketRetries; maxReconnectAttempts; reconnectDeadlineMs; reconnectDelaysMs }`

| Member | Required | Type |
|---|---|---|
| `maxSessions` | yes | `number` |
| `maxPendingPackets` | yes | `number` |
| `ackTimeoutMs` | yes | `number` |
| `maxPacketRetries` | yes | `number` |
| `maxReconnectAttempts` | yes | `number` |
| `reconnectDeadlineMs` | yes | `number` |
| `reconnectDelaysMs` | yes | `readonly number[]` |

### NetRecoverySnapshot

- **Kind**: `interface`
- **Signature**: `interface NetRecoverySnapshot { sessionId; state; pendingPackets; maxPendingPackets; acknowledgedSequence; reconnectAttempts; epoch; sequence, … (+2) }`
- **Summary**: Observable bounded accounting for one logical recovery session.

| Member | Required | Type |
|---|---|---|
| `sessionId` | yes | `SessionId` |
| `state` | yes | `NetSessionState` |
| `pendingPackets` | yes | `number` |
| `maxPendingPackets` | yes | `number` |
| `acknowledgedSequence` | yes | `number` |
| `reconnectAttempts` | yes | `number` |
| `epoch` | yes | `number` |
| `sequence` | yes | `number` |
| `ownedResources` | yes | `{ readonly pendingConnects: number; readonly timers: number; readonly ledgers: number; readonly cal…` |
| `lastError` | no | `NetSessionFailure` |

### NetSession

- **Kind**: `class`
- **Signature**: `class NetSession { #dropRawFor(), #closeEndpoint(), #failPeer(), #failSession(), #attachReplicaPeer(), #setRecovering(), #canPublishAuthority(), #clearTransportState() }`

### NetSessionConfig

- **Kind**: `interface`
- **Signature**: `interface NetSessionConfig { endpoint?; connector?; sessionId?; recovery?; clock?; maxRawMessages }`

| Member | Required | Type |
|---|---|---|
| `endpoint` | no | `NetEndpoint` |
| `connector` | no | `NetEndpointConnector` |
| `sessionId` | no | `SessionId \| number` |
| `recovery` | no | `Partial<NetRecoveryPolicy>` |
| `clock` | no | `NetSessionClock` |
| `maxRawMessages` | yes | `number` |

### NetSessionFailure

- **Kind**: `type`
- **Signature**: `type NetSessionFailure = NetError | EndpointError`

### NetSessionResource

- **Kind**: `resource`
- **Signature**: `Resource<NetSession>`

### NetSessionState

- **Kind**: `type`
- **Signature**: `type NetSessionState = | { readonly kind: 'connecting'; readonly sessionId: SessionId } | { readonly kind: 'resyncing'; readonly sessionId: SessionId; readonly epoch: number } | { readonly kind: 'act…`
- **Summary**: Public lifecycle state owned by one logical session.

### NetSessionStateKind

- **Kind**: `type`
- **Signature**: `type NetSessionStateKind = NetSessionState['kind']`

### PeerId

- **Kind**: `type`
- **Signature**: `type PeerId = number & { readonly [__peerIdBrand]: true }`
- **Summary**: Opaque transport-level peer identity.

### PeerSnapshot

- **Kind**: `interface`
- **Signature**: `interface PeerSnapshot { peerIds; connected }`

| Member | Required | Type |
|---|---|---|
| `peerIds` | yes | `ReadonlyArray<PeerId>` |
| `connected` | yes | `boolean` |

### RawMessage

- **Kind**: `interface`
- **Signature**: `interface RawMessage { peerId; sessionId; data }`

| Member | Required | Type |
|---|---|---|
| `peerId` | yes | `PeerId` |
| `sessionId` | yes | `SessionId` |
| `data` | yes | `Uint8Array` |

### ReplicaCoordinator

- **Kind**: `class`
- **Signature**: `class ReplicaCoordinator { advance(), present(), entityFor(), readComponent(), snapshot(), clear(), #entityReferences(), #validate() }`

### ReplicaFieldBlend

- **Kind**: `type`
- **Signature**: `type ReplicaFieldBlend = 'linear' | 'rotation'`
- **Summary**: `rotation` is a unit quaternion blended along the shorter arc.

### ReplicaInterpolation

- **Kind**: `interface`
- **Signature**: `interface ReplicaInterpolation { layouts }`
- **Summary**: A validated presentation policy for one replica.

| Member | Required | Type |
|---|---|---|
| `layouts` | yes | `ReadonlyMap<Component, ComponentLayout>` |

### ReplicaInterpolationSpec

- **Kind**: `interface`
- **Signature**: `interface ReplicaInterpolationSpec { component; fields; seconds; snapDistance? }`

| Member | Required | Type |
|---|---|---|
| `component` | yes | `Component` |
| `fields` | yes | `Readonly<Record<string, ReplicaFieldBlend>>` |
| `seconds` | yes | `number` |
| `snapDistance` | no | `number` |

### ReplicaPacketOutcome

- **Kind**: `type`
- **Signature**: `type ReplicaPacketOutcome = 'accepted' | 'duplicate' | 'ignored-old-epoch'`

### ReplicaPresentedValue

- **Kind**: `type`
- **Signature**: `type ReplicaPresentedValue = Readonly<Record<string, number | readonly number[]>>`
- **Summary**: A presented component: scalars as numbers, array fields as arrays reused between reads.

### REPLICATION_PROTOCOL_PREFIX

- **Kind**: `const`
- **Signature**: `"FXRP2"`
- **Summary**: Fixed wire prefix used to reject non-v2 replication bytes before dispatch.

### REPLICATION_PROTOCOL_VERSION

- **Kind**: `const`
- **Signature**: `2`
- **Summary**: The sole application replication protocol version published by net.

### ReplicationAckPacket

- **Kind**: `interface`
- **Signature**: `interface ReplicationAckPacket { version; kind; sessionId; epoch; acknowledgedSequence }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `kind` | yes | `'ack'` |
| `sessionId` | yes | `SessionId` |
| `epoch` | yes | `number` |
| `acknowledgedSequence` | yes | `number` |

### ReplicationApplicationPacket

- **Kind**: `interface`
- **Signature**: `interface ReplicationApplicationPacket { version; kind; sessionId; epoch; payload }`
- **Summary**: Opaque application bytes for an accepted logical-session epoch; never ECS data or ACK work.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `kind` | yes | `'application'` |
| `sessionId` | yes | `SessionId` |
| `epoch` | yes | `number` |
| `payload` | yes | `readonly number[]` |

### ReplicationBaselinePacket

- **Kind**: `interface`
- **Signature**: `interface ReplicationBaselinePacket { kind; sequence }`
- **Summary**: Complete authoritative baseline; sequence one is required for every epoch.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'baseline'` |
| `sequence` | yes | `1` |

### ReplicationComponentRecord

- **Kind**: `interface`
- **Signature**: `interface ReplicationComponentRecord { name; operation?; data }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `operation` | no | `'replace' \| 'remove'` |
| `data` | yes | `Record<string, unknown>` |

### ReplicationDataPacket

- **Kind**: `type`
- **Signature**: `type ReplicationDataPacket = ReplicationBaselinePacket | ReplicationDeltaPacket`

### ReplicationDataPacketBase

- **Kind**: `interface`
- **Signature**: `interface ReplicationDataPacketBase { version; kind; sessionId; epoch; sequence; tick; fingerprint; entities }`
- **Summary**: Shared fields for baseline and delta data packets.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `kind` | yes | `'baseline' \| 'delta'` |
| `sessionId` | yes | `SessionId` |
| `epoch` | yes | `number` |
| `sequence` | yes | `number` |
| `tick` | yes | `number` |
| `fingerprint` | yes | `string` |
| `entities` | yes | `readonly ReplicationEntityRecord[]` |

### ReplicationDeltaPacket

- **Kind**: `interface`
- **Signature**: `interface ReplicationDeltaPacket { kind; sequence }`
- **Summary**: Ordered authoritative delta after the accepted baseline.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'delta'` |
| `sequence` | yes | `number` |

### ReplicationEntityKind

- **Kind**: `type`
- **Signature**: `type ReplicationEntityKind = 'upsert' | 'despawn'`
- **Summary**: Replicated ECS entity operations owned by the protocol manifest.

### ReplicationEntityRecord

- **Kind**: `interface`
- **Signature**: `interface ReplicationEntityRecord { id; kind; components }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `number` |
| `kind` | yes | `ReplicationEntityKind` |
| `components` | yes | `readonly ReplicationComponentRecord[]` |

### ReplicationLimits

- **Kind**: `interface`
- **Signature**: `interface ReplicationLimits { maxMessageBytes; maxEntities; maxComponentOperations; maxStringBytes; maxBufferBytes; maxArrayElements }`

| Member | Required | Type |
|---|---|---|
| `maxMessageBytes` | yes | `number` |
| `maxEntities` | yes | `number` |
| `maxComponentOperations` | yes | `number` |
| `maxStringBytes` | yes | `number` |
| `maxBufferBytes` | yes | `number` |
| `maxArrayElements` | yes | `number` |

### ReplicationPacket

- **Kind**: `type`
- **Signature**: `type ReplicationPacket = | ReplicationSessionPacket | ReplicationBaselinePacket | ReplicationDeltaPacket | ReplicationAckPacket | ReplicationApplicationPacket | ReplicationRejectionPacket`

### ReplicationPacketKind

- **Kind**: `type`
- **Signature**: `type ReplicationPacketKind = ReplicationPacket['kind']`

### ReplicationPeerSnapshot

- **Kind**: `interface`
- **Signature**: `interface ReplicationPeerSnapshot { peerId; sessionId; epoch; sequence; acknowledgedSequence; pendingPackets }`

| Member | Required | Type |
|---|---|---|
| `peerId` | yes | `PeerId` |
| `sessionId` | yes | `SessionId` |
| `epoch` | yes | `number` |
| `sequence` | yes | `number` |
| `acknowledgedSequence` | yes | `number` |
| `pendingPackets` | yes | `number` |

### ReplicationProfile

- **Kind**: `interface`
- **Signature**: `interface ReplicationProfile { name; entities; components; limits; fingerprint }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `entities` | yes | `ReplicationEntityFilter` |
| `components` | yes | `readonly Component[]` |
| `limits` | yes | `ReplicationLimits` |
| `fingerprint` | yes | `string` |

### ReplicationRejectionPacket

- **Kind**: `interface`
- **Signature**: `interface ReplicationRejectionPacket { version; kind; sessionId; epoch; sequence; rejectedKind; reason }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `kind` | yes | `'rejection'` |
| `sessionId` | yes | `SessionId` |
| `epoch` | yes | `number` |
| `sequence` | yes | `number` |
| `rejectedKind` | yes | `ReplicationPacketKind` |
| `reason` | yes | `string` |

### ReplicationSessionPacket

- **Kind**: `interface`
- **Signature**: `interface ReplicationSessionPacket { version; kind; sessionId; epoch; sequence }`
- **Summary**: Control packet that opens or resumes one application session.

| Member | Required | Type |
|---|---|---|
| `version` | yes | `2` |
| `kind` | yes | `'session-open' \| 'session-resume'` |
| `sessionId` | yes | `SessionId` |
| `epoch` | yes | `number` |
| `sequence` | yes | `0` |

### ReplicationVisibility

- **Kind**: `type`
- **Signature**: `type ReplicationVisibility = (entity: EntityHandle, sessionId: SessionId) => boolean`
- **Summary**: Synchronous, pure receiver policy; it can only narrow the Profile query.

### resolveNetRecoveryPolicy

- **Kind**: `function`
- **Signature**: `(overrides?: Partial<NetRecoveryPolicy>) => Result<NetRecoveryPolicy, NetError>`
- **Summary**: Merge caller overrides with the bounded defaults and validate the result.

### SessionId

- **Kind**: `type`
- **Signature**: `type SessionId = number & { readonly [sessionIdBrand]: true }`
- **Summary**: Authority-issued application identity; it is distinct from transport PeerId.

### SessionSnapshot

- **Kind**: `interface`
- **Signature**: `interface SessionSnapshot { sessionIds; connected }`

| Member | Required | Type |
|---|---|---|
| `sessionIds` | yes | `ReadonlyArray<SessionId>` |
| `connected` | yes | `boolean` |

### transitionNetSessionState

- **Kind**: `function`
- **Signature**: `(from: NetSessionState, to: NetSessionState) => Result<NetSessionState, NetError>`
- **Summary**: Validate an immutable state replacement before a session publishes it.

### validateHandshake

- **Kind**: `function`
- **Signature**: `(local: ReplicationProfile, remote: ReplicationProfile) => Result<void, NetError>`

### validateNetRecoveryPolicy

- **Kind**: `function`
- **Signature**: `(policy: NetRecoveryPolicy) => Result<void, NetError>`
- **Summary**: Validate a complete policy without mutating it.
