# @forgeax/engine/net

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 75 个导出

Memory network transport, replication session, and profile-driven ECS sync for forgeax Engine.

```ts
import { ... } from '@forgeax/engine/net';
```

## 导出符号

### applyReplicationPacket

- **类型**: `function`
- **签名**: `(replica: ReplicaCoordinator, packet: ReplicationDataPacket) => Result<ReplicaPacketOutcome, NetError>`

### AuthorityCoordinator

- **类型**: `class`
- **签名**: `class AuthorityCoordinator { idFor(), rebindSession(), resumeSession(), forgetSession(), publish(), publishFull(), nextPublicationEpoch(), #publish() }`

### createAuthorityCoordinator

- **类型**: `function`
- **签名**: `(world: World, profile: ReplicationProfile) => AuthorityCoordinator`

### createMemoryEndpointConnector

- **类型**: `function`
- **签名**: `(createEndpoint: () => NetEndpoint) => NetEndpointConnector`
- **说明**: Create a replaceable, realm-neutral connector over a deterministic endpoint factory.

### createMemoryEndpointPair

- **类型**: `function`
- **签名**: `() => [NetEndpoint, NetEndpoint]`

### createMemoryEndpointPairWithController

- **类型**: `function`
- **签名**: `() => { readonly endpoints: [NetEndpoint, NetEndpoint]; readonly controller: MemoryFaultController; }`

### createReplicaCoordinator

- **类型**: `function`
- **签名**: `(world: World, profile: ReplicationProfile, interpolation?: ReplicaInterpolation) => ReplicaCoordinator`

### createSessionId

- **类型**: `function`
- **签名**: `(value: number) => Result<SessionId, NetError>`
- **说明**: Create a positive application identity without allowing plain numbers to cross the seam.

### decodeAndApplyReplicationPacket

- **类型**: `function`
- **签名**: `(replica: ReplicaCoordinator, bytes: Uint8Array, limits: ReplicationLimits) => Result<ReplicaPacketOutcome, NetError>`

### decodeReplicationPacket

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, limits: ReplicationLimits) => Result<ReplicationPacket, NetError>`

### DEFAULT_NET_RECOVERY_POLICY

- **类型**: `const`
- **签名**: `NetRecoveryPolicy`
- **说明**: Finite, deterministic recovery bounds shared by every transport adapter.

### DEFAULT_REPLICATION_LIMITS

- **类型**: `const`
- **签名**: `ReplicationLimits`

### defineReplicaInterpolation

- **类型**: `function`
- **签名**: `(profile: ReplicationProfile, specs: readonly ReplicaInterpolationSpec[]) => Result<ReplicaInterpolation, NetError>`

### defineReplication

- **类型**: `function`
- **签名**: `(options: DefineReplicationOptions) => Result<ReplicationProfile, NetError>`

### DefineReplicationOptions

- **类型**: `interface`
- **签名**: `interface DefineReplicationOptions { name; entities; components; limits? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `entities` | 是 | `ReplicationEntityFilter` |
| `components` | 是 | `readonly Component[]` |
| `limits` | 否 | `Partial<ReplicationLimits>` |

### encodeReplicationPacket

- **类型**: `function`
- **签名**: `(packet: ReplicationPacket, limits: ReplicationLimits) => Result<Uint8Array, NetError>`

### EndpointError

- **类型**: `const`
- **签名**: `EndpointErrorConstructor`

### EndpointErrorCode

- **类型**: `type`
- **签名**: `type EndpointErrorCode = keyof EndpointErrorDetailByCode`
- **说明**: Transport-level endpoint error codes (requirements AC-02, AC-13).

### EndpointErrorDetail

- **类型**: `type`
- **签名**: `type EndpointErrorDetail = EndpointErrorDetailFor<EndpointErrorCode>`
- **说明**: Tagged union of all endpoint error detail variants.

### EndpointEvent

- **类型**: `type`
- **签名**: `type EndpointEvent = | { readonly kind: 'peer-connected'; readonly peerId: PeerId } | { readonly kind: 'peer-disconnected'; readonly peerId: PeerId } | { readonly kind: 'message'; readonly peerId: Pe…`
- **说明**: Transport-level event emitted by NetEndpoint.poll().

### isEndpointError

- **类型**: `function`
- **签名**: `(err: unknown) => err is EndpointError`
- **说明**: Type guard for narrowing unknown to EndpointError.

### isLegalNetSessionTransition

- **类型**: `function`
- **签名**: `(from: NetSessionStateKind, to: NetSessionStateKind) => boolean`

### isTerminalNetSessionState

- **类型**: `function`
- **签名**: `(state: Pick<NetSessionState, "kind">) => boolean`
- **说明**: `failed` and `retired` own no further transport work; only retirement may follow.

### MemoryFaultController

- **类型**: `interface`
- **签名**: `interface MemoryFaultController { delayNextDelivery; duplicateNextDelivery; malformNextDelivery; disconnectPeer }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `delayNextDelivery` | 是 | `(ms: number) => void` |
| `duplicateNextDelivery` | 是 | `() => void` |
| `malformNextDelivery` | 是 | `() => void` |
| `disconnectPeer` | 是 | `(endpoint: NetEndpoint) => void` |

### NetEndpoint

- **类型**: `interface`
- **签名**: `interface NetEndpoint { poll; send; disconnect; close }`
- **说明**: Transport-only endpoint contract.

| 成员 | 必填 | 类型 |
|---|---|---|
| `poll` | 是 | `() => EndpointEvent[]` |
| `send` | 是 | `(peerId: PeerId, data: Uint8Array) => Result<void, EndpointError>` |
| `disconnect` | 是 | `(peerId: PeerId) => Result<void, EndpointError>` |
| `close` | 是 | `() => Result<void, EndpointError>` |

### NetEndpointConnector

- **类型**: `interface`
- **签名**: `interface NetEndpointConnector { connect }`
- **说明**: Realm-neutral capability for creating a replacement endpoint.

| 成员 | 必填 | 类型 |
|---|---|---|
| `connect` | 是 | `(signal: AbortSignal) => Promise<Result<NetEndpoint, EndpointError>>` |

### NetError

- **类型**: `const`
- **签名**: `NetErrorConstructor`

### NetErrorCode

- **类型**: `type`
- **签名**: `type NetErrorCode = keyof NetErrorDetailByCode`

### NetErrorDetail

- **类型**: `type`
- **签名**: `type NetErrorDetail = NetErrorDetailFor<NetErrorCode>`

### NetErrorDetailFor

- **类型**: `type`
- **签名**: `type NetErrorDetailFor = NetErrorDetailByCode[C]`

### netPlugin

- **类型**: `function`
- **签名**: `(config: NetPluginConfig) => Plugin`

### NetPluginConfig

- **类型**: `type`
- **签名**: `type NetPluginConfig = Omit<NetSessionConfig, 'maxRawMessages'> & { readonly maxRawMessages?: NetSessionConfig['maxRawMessages']; }`

### NetRecoveryOutcome

- **类型**: `type`
- **签名**: `type NetRecoveryOutcome = | { readonly kind: 'started'; readonly sessionId: SessionId } | { readonly kind: 'already-recovering'; readonly sessionId: SessionId } | { readonly kind: 'already-active'; r…`
- **说明**: Stable result kinds for repeated recovery requests.

### NetRecoveryPolicy

- **类型**: `interface`
- **签名**: `interface NetRecoveryPolicy { maxSessions; maxPendingPackets; ackTimeoutMs; maxPacketRetries; maxReconnectAttempts; reconnectDeadlineMs; reconnectDelaysMs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxSessions` | 是 | `number` |
| `maxPendingPackets` | 是 | `number` |
| `ackTimeoutMs` | 是 | `number` |
| `maxPacketRetries` | 是 | `number` |
| `maxReconnectAttempts` | 是 | `number` |
| `reconnectDeadlineMs` | 是 | `number` |
| `reconnectDelaysMs` | 是 | `readonly number[]` |

### NetRecoverySnapshot

- **类型**: `interface`
- **签名**: `interface NetRecoverySnapshot { sessionId; state; pendingPackets; maxPendingPackets; acknowledgedSequence; reconnectAttempts; epoch; sequence, … (+2) }`
- **说明**: Observable bounded accounting for one logical recovery session.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sessionId` | 是 | `SessionId` |
| `state` | 是 | `NetSessionState` |
| `pendingPackets` | 是 | `number` |
| `maxPendingPackets` | 是 | `number` |
| `acknowledgedSequence` | 是 | `number` |
| `reconnectAttempts` | 是 | `number` |
| `epoch` | 是 | `number` |
| `sequence` | 是 | `number` |
| `ownedResources` | 是 | `{ readonly pendingConnects: number; readonly timers: number; readonly ledgers: number; readonly cal…` |
| `lastError` | 否 | `NetSessionFailure` |

### NetSession

- **类型**: `class`
- **签名**: `class NetSession { #dropRawFor(), #closeEndpoint(), #failPeer(), #failSession(), #attachReplicaPeer(), #setRecovering(), #canPublishAuthority(), #clearTransportState() }`

### NetSessionConfig

- **类型**: `interface`
- **签名**: `interface NetSessionConfig { endpoint?; connector?; sessionId?; recovery?; clock?; maxRawMessages }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `endpoint` | 否 | `NetEndpoint` |
| `connector` | 否 | `NetEndpointConnector` |
| `sessionId` | 否 | `SessionId \| number` |
| `recovery` | 否 | `Partial<NetRecoveryPolicy>` |
| `clock` | 否 | `NetSessionClock` |
| `maxRawMessages` | 是 | `number` |

### NetSessionFailure

- **类型**: `type`
- **签名**: `type NetSessionFailure = NetError | EndpointError`

### NetSessionResource

- **类型**: `resource`
- **签名**: `Resource<NetSession>`

### NetSessionState

- **类型**: `type`
- **签名**: `type NetSessionState = | { readonly kind: 'connecting'; readonly sessionId: SessionId } | { readonly kind: 'resyncing'; readonly sessionId: SessionId; readonly epoch: number } | { readonly kind: 'act…`
- **说明**: Public lifecycle state owned by one logical session.

### NetSessionStateKind

- **类型**: `type`
- **签名**: `type NetSessionStateKind = NetSessionState['kind']`

### PeerId

- **类型**: `type`
- **签名**: `type PeerId = number & { readonly [__peerIdBrand]: true }`
- **说明**: Opaque transport-level peer identity.

### PeerSnapshot

- **类型**: `interface`
- **签名**: `interface PeerSnapshot { peerIds; connected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `peerIds` | 是 | `ReadonlyArray<PeerId>` |
| `connected` | 是 | `boolean` |

### RawMessage

- **类型**: `interface`
- **签名**: `interface RawMessage { peerId; sessionId; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `peerId` | 是 | `PeerId` |
| `sessionId` | 是 | `SessionId` |
| `data` | 是 | `Uint8Array` |

### ReplicaCoordinator

- **类型**: `class`
- **签名**: `class ReplicaCoordinator { advance(), present(), entityFor(), readComponent(), snapshot(), clear(), #entityReferences(), #validate() }`

### ReplicaFieldBlend

- **类型**: `type`
- **签名**: `type ReplicaFieldBlend = 'linear' | 'rotation'`
- **说明**: `rotation` is a unit quaternion blended along the shorter arc.

### ReplicaInterpolation

- **类型**: `interface`
- **签名**: `interface ReplicaInterpolation { layouts }`
- **说明**: A validated presentation policy for one replica.

| 成员 | 必填 | 类型 |
|---|---|---|
| `layouts` | 是 | `ReadonlyMap<Component, ComponentLayout>` |

### ReplicaInterpolationSpec

- **类型**: `interface`
- **签名**: `interface ReplicaInterpolationSpec { component; fields; seconds; snapDistance? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `component` | 是 | `Component` |
| `fields` | 是 | `Readonly<Record<string, ReplicaFieldBlend>>` |
| `seconds` | 是 | `number` |
| `snapDistance` | 否 | `number` |

### ReplicaPacketOutcome

- **类型**: `type`
- **签名**: `type ReplicaPacketOutcome = 'accepted' | 'duplicate' | 'ignored-old-epoch'`

### ReplicaPresentedValue

- **类型**: `type`
- **签名**: `type ReplicaPresentedValue = Readonly<Record<string, number | readonly number[]>>`
- **说明**: A presented component: scalars as numbers, array fields as arrays reused between reads.

### REPLICATION_PROTOCOL_PREFIX

- **类型**: `const`
- **签名**: `"FXRP2"`
- **说明**: Fixed wire prefix used to reject non-v2 replication bytes before dispatch.

### REPLICATION_PROTOCOL_VERSION

- **类型**: `const`
- **签名**: `2`
- **说明**: The sole application replication protocol version published by net.

### ReplicationAckPacket

- **类型**: `interface`
- **签名**: `interface ReplicationAckPacket { version; kind; sessionId; epoch; acknowledgedSequence }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `kind` | 是 | `'ack'` |
| `sessionId` | 是 | `SessionId` |
| `epoch` | 是 | `number` |
| `acknowledgedSequence` | 是 | `number` |

### ReplicationApplicationPacket

- **类型**: `interface`
- **签名**: `interface ReplicationApplicationPacket { version; kind; sessionId; epoch; payload }`
- **说明**: Opaque application bytes for an accepted logical-session epoch; never ECS data or ACK work.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `kind` | 是 | `'application'` |
| `sessionId` | 是 | `SessionId` |
| `epoch` | 是 | `number` |
| `payload` | 是 | `readonly number[]` |

### ReplicationBaselinePacket

- **类型**: `interface`
- **签名**: `interface ReplicationBaselinePacket { kind; sequence }`
- **说明**: Complete authoritative baseline; sequence one is required for every epoch.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'baseline'` |
| `sequence` | 是 | `1` |

### ReplicationComponentRecord

- **类型**: `interface`
- **签名**: `interface ReplicationComponentRecord { name; operation?; data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `operation` | 否 | `'replace' \| 'remove'` |
| `data` | 是 | `Record<string, unknown>` |

### ReplicationDataPacket

- **类型**: `type`
- **签名**: `type ReplicationDataPacket = ReplicationBaselinePacket | ReplicationDeltaPacket`

### ReplicationDataPacketBase

- **类型**: `interface`
- **签名**: `interface ReplicationDataPacketBase { version; kind; sessionId; epoch; sequence; tick; fingerprint; entities }`
- **说明**: Shared fields for baseline and delta data packets.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `kind` | 是 | `'baseline' \| 'delta'` |
| `sessionId` | 是 | `SessionId` |
| `epoch` | 是 | `number` |
| `sequence` | 是 | `number` |
| `tick` | 是 | `number` |
| `fingerprint` | 是 | `string` |
| `entities` | 是 | `readonly ReplicationEntityRecord[]` |

### ReplicationDeltaPacket

- **类型**: `interface`
- **签名**: `interface ReplicationDeltaPacket { kind; sequence }`
- **说明**: Ordered authoritative delta after the accepted baseline.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'delta'` |
| `sequence` | 是 | `number` |

### ReplicationEntityKind

- **类型**: `type`
- **签名**: `type ReplicationEntityKind = 'upsert' | 'despawn'`
- **说明**: Replicated ECS entity operations owned by the protocol manifest.

### ReplicationEntityRecord

- **类型**: `interface`
- **签名**: `interface ReplicationEntityRecord { id; kind; components }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `number` |
| `kind` | 是 | `ReplicationEntityKind` |
| `components` | 是 | `readonly ReplicationComponentRecord[]` |

### ReplicationLimits

- **类型**: `interface`
- **签名**: `interface ReplicationLimits { maxMessageBytes; maxEntities; maxComponentOperations; maxStringBytes; maxBufferBytes; maxArrayElements }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxMessageBytes` | 是 | `number` |
| `maxEntities` | 是 | `number` |
| `maxComponentOperations` | 是 | `number` |
| `maxStringBytes` | 是 | `number` |
| `maxBufferBytes` | 是 | `number` |
| `maxArrayElements` | 是 | `number` |

### ReplicationPacket

- **类型**: `type`
- **签名**: `type ReplicationPacket = | ReplicationSessionPacket | ReplicationBaselinePacket | ReplicationDeltaPacket | ReplicationAckPacket | ReplicationApplicationPacket | ReplicationRejectionPacket`

### ReplicationPacketKind

- **类型**: `type`
- **签名**: `type ReplicationPacketKind = ReplicationPacket['kind']`

### ReplicationPeerSnapshot

- **类型**: `interface`
- **签名**: `interface ReplicationPeerSnapshot { peerId; sessionId; epoch; sequence; acknowledgedSequence; pendingPackets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `peerId` | 是 | `PeerId` |
| `sessionId` | 是 | `SessionId` |
| `epoch` | 是 | `number` |
| `sequence` | 是 | `number` |
| `acknowledgedSequence` | 是 | `number` |
| `pendingPackets` | 是 | `number` |

### ReplicationProfile

- **类型**: `interface`
- **签名**: `interface ReplicationProfile { name; entities; components; limits; fingerprint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `entities` | 是 | `ReplicationEntityFilter` |
| `components` | 是 | `readonly Component[]` |
| `limits` | 是 | `ReplicationLimits` |
| `fingerprint` | 是 | `string` |

### ReplicationRejectionPacket

- **类型**: `interface`
- **签名**: `interface ReplicationRejectionPacket { version; kind; sessionId; epoch; sequence; rejectedKind; reason }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `kind` | 是 | `'rejection'` |
| `sessionId` | 是 | `SessionId` |
| `epoch` | 是 | `number` |
| `sequence` | 是 | `number` |
| `rejectedKind` | 是 | `ReplicationPacketKind` |
| `reason` | 是 | `string` |

### ReplicationSessionPacket

- **类型**: `interface`
- **签名**: `interface ReplicationSessionPacket { version; kind; sessionId; epoch; sequence }`
- **说明**: Control packet that opens or resumes one application session.

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `2` |
| `kind` | 是 | `'session-open' \| 'session-resume'` |
| `sessionId` | 是 | `SessionId` |
| `epoch` | 是 | `number` |
| `sequence` | 是 | `0` |

### ReplicationVisibility

- **类型**: `type`
- **签名**: `type ReplicationVisibility = (entity: EntityHandle, sessionId: SessionId) => boolean`
- **说明**: Synchronous, pure receiver policy; it can only narrow the Profile query.

### resolveNetRecoveryPolicy

- **类型**: `function`
- **签名**: `(overrides?: Partial<NetRecoveryPolicy>) => Result<NetRecoveryPolicy, NetError>`
- **说明**: Merge caller overrides with the bounded defaults and validate the result.

### SessionId

- **类型**: `type`
- **签名**: `type SessionId = number & { readonly [sessionIdBrand]: true }`
- **说明**: Authority-issued application identity; it is distinct from transport PeerId.

### SessionSnapshot

- **类型**: `interface`
- **签名**: `interface SessionSnapshot { sessionIds; connected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `sessionIds` | 是 | `ReadonlyArray<SessionId>` |
| `connected` | 是 | `boolean` |

### transitionNetSessionState

- **类型**: `function`
- **签名**: `(from: NetSessionState, to: NetSessionState) => Result<NetSessionState, NetError>`
- **说明**: Validate an immutable state replacement before a session publishes it.

### validateHandshake

- **类型**: `function`
- **签名**: `(local: ReplicationProfile, remote: ReplicationProfile) => Result<void, NetError>`

### validateNetRecoveryPolicy

- **类型**: `function`
- **签名**: `(policy: NetRecoveryPolicy) => Result<void, NetError>`
- **说明**: Validate a complete policy without mutating it.
