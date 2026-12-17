# @forgeax/engine/water/internal

> ForgeAX Engine 0.7.1 · Tier: `game` · 21 exports

```ts
import { ... } from '@forgeax/engine/water/internal';
```

## Exports

### acceptWaterMeshViewForRenderer

- **Kind**: `function`
- **Signature**: `(system: WaterSystem, candidate: WaterZoneMeshPublication) => boolean`
- **Summary**: Complete the exact scene-owned candidate retained by a submitted frame.

### buildWaterGpuMeshZone

- **Kind**: `function`
- **Signature**: `(worldIdentity: string, zone: WaterZoneSnapshot, snapshots: readonly WaterBodySnapshot[], view: Readonly<{ identity: string; position: Readonly<ArrayLike<number>>; window?: WaterZoneViewWindow; farTi…`

### buildWaterZoneMeshViewForRenderer

- **Kind**: `function`
- **Signature**: `(system: WaterSystem, zoneGuid: string, zoneGeneration: number, zone: WaterZoneAsset, view: WaterMeshViewInput) => Result<WaterZoneMeshPublication, WaterError>`
- **Summary**: Engine-only zero-copy candidate build path.

### createWaterMeshLayoutReceipt

- **Kind**: `function`
- **Signature**: `(instanceBytes: Uint8Array, coverageBytes: Uint8Array) => WaterMeshLayoutReceipt`

### createWaterRenderSource

- **Kind**: `function`
- **Signature**: `(water: WaterSystem) => WaterRenderSource`
- **Summary**: What a renderer asks this water system.

### isWaterBakedSourceAvailable

- **Kind**: `function`
- **Signature**: `(descriptors: Uint8Array, bodyIndex: number) => boolean`

### isWaterMeshContinuityPayloadValid

- **Kind**: `function`
- **Signature**: `(instanceBytes: Uint8Array, coverageBytes: Uint8Array) => boolean`
- **Summary**: Validates one draw-local v8 numeric support window before it enters an upload.

### isWaterMeshLayoutReceiptValid

- **Kind**: `function`
- **Signature**: `(receipt: WaterMeshLayoutReceipt, instanceBytes: Uint8Array, coverageBytes?: Uint8Array) => boolean`

### requireWaterValue

- **Kind**: `function`
- **Signature**: `<T>(value: T | null | undefined) => T`
- **Summary**: Runtime counterpart for values guaranteed by validated Water data invariants.

### WATER_MESH_INSTANCE_LAYOUT

- **Kind**: `const`
- **Signature**: `Readonly<{ schemaVersion: 8; strideBytes: 96; offsets: Readonly<{ originX: 0; originZ: 4; extentX: 8; extentZ: 12; waterYM: 16; yMinM: 20; yMaxM: 24; ownerRenderIndex: 28; transitionWaveIndexPlusOne:…`

### WATER_MESH_INSTANCE_LAYOUT_HASH

- **Kind**: `const`
- **Signature**: `string`

### WATER_MESH_INSTANCE_SCHEMA_VERSION

- **Kind**: `const`
- **Signature**: `8`

### WATER_MESH_INSTANCE_STRIDE_BYTES

- **Kind**: `const`
- **Signature**: `96`

### waterBodyReferences

- **Kind**: `function`
- **Signature**: `(asset: WaterBodyAsset, consumer: "registry" | "scene") => { guid: string; kind: string; field: string; }[]`

### waterDependencyMeshView

- **Kind**: `function`
- **Signature**: `(value: unknown, kinds: WaterDependencySnapshot["payloadArrayKinds"]) => WaterDependencyMeshView | undefined`
- **Summary**: Reads the immutable dependency backing directly, using Geometry's canonical layout.

### WaterDependencyMeshView

- **Kind**: `interface`
- **Signature**: `interface WaterDependencyMeshView { position; color?; indices; submeshes }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `ReadonlyMeshAttributeWindow` |
| `color` | no | `ReadonlyMeshAttributeWindow` |
| `indices` | yes | `readonly number[]` |
| `submeshes` | yes | `readonly Readonly<{ topology: string; indexOffset: number; indexCount: number; }>[]` |

### WaterGpuMeshZone

- **Kind**: `type`
- **Signature**: `type WaterGpuMeshZone = Readonly<{ key: string; worldIdentity: string; viewIdentity: string; zone: WaterZoneSnapshot; width: number; height: number; mipOffsets: readonly number[]; mipWidths: readonly…`

### waterMeshCandidateViewsForRenderer

- **Kind**: `function`
- **Signature**: `(system: WaterSystem, viewId: string) => readonly WaterZoneMeshPublication[]`
- **Summary**: Engine-only zero-copy candidate enumeration for WaterInfo closure acceptance.

### waterMeshFlatFarBoundaryMask

- **Kind**: `function`
- **Signature**: `(instances: readonly WaterMeshTileInstance[], ownerGuid: string, ownerGeneration: number, waterYM: number, nearBounds: Readonly<{ minM: Vec2; maxM: Vec2; }>) => number`

### WaterMeshLayoutReceipt

- **Kind**: `type`
- **Signature**: `type WaterMeshLayoutReceipt = Readonly<{ schemaVersion: typeof WATER_MESH_INSTANCE_SCHEMA_VERSION; strideBytes: typeof WATER_MESH_INSTANCE_STRIDE_BYTES; offsets: Readonly<Record<string, number>>; byt…`

### waterZoneMeshViewForRenderer

- **Kind**: `function`
- **Signature**: `(system: WaterSystem, zoneGuid: string, viewId: string) => WaterZoneMeshPublication | undefined`
- **Summary**: Engine-only zero-copy retained publication path.
