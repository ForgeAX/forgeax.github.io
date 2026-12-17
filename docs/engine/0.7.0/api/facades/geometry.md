# @forgeax/engine/geometry

> ForgeAX Engine 0.7.0 · Tier: `game` · 156 exports

Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/geometry';
```

## Exports

### admitsMeshCardLayout

- **Kind**: `function`
- **Signature**: `(mesh: { readonly submeshes: readonly { readonly topology?: unknown; }[]; readonly morphTargets?: unknown; readonly skinIndex?: unknown; }) => boolean`
- **Summary**: Card layouts describe static triangle-list geometry; the producer and every decoder admit them by this rule.

### applyMeshMaterialSlotTopology

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, reconciled: Extract<MeshMaterialSlotReconcileResult, { ok: true; }>, authoredDefaults?: Readonly<Record<string, unknown>>) => MeshAsset`
- **Summary**: Apply accepted stable indices and author defaults; removed slots stay unbound.

### bakeClothSurface

- **Kind**: `function`
- **Signature**: `(meshGuid: string, mesh: MeshAsset, rest: readonly number[], triangles: readonly number[]) => Result<ClothAsset, AssetError>`
- **Summary**: Bake a coplanar, non-overlapping triangular control surface.

### bakeSoftBody

- **Kind**: `function`
- **Signature**: `(meshGuid: string, mesh: MeshAsset, rest: readonly number[], tetrahedra: readonly number[]) => Result<SoftBodyAsset, AssetError>`

### buildMeshAttributeMapForUvSets

- **Kind**: `function`
- **Signature**: `(uvSetCount: number) => VertexAttributeMap`
- **Summary**: Build a non-skin `VertexAttributeMap` carrying exactly `uvSetCount` UV sets (set 0 = `uv`, then `uv1..uv{uvSetCount-1}`).

### buildMeshCardLayout

- **Kind**: `function`
- **Signature**: `(positions: ArrayLike<number>, indices: ArrayLike<number>, settings?: { readonly resolution?: number; readonly maxCards?: number; readonly triangleSidedness?: ArrayLike<number>; }) => Promise<Result<…`
- **Summary**: Offline six-axis, multiple-depth card fitting.

### buildMeshCollision

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => Result<MeshCollision, AssetError>`
- **Summary**: Weld exact positions across material/UV seams; include only authored triangle coverage.

### buildMeshDistanceField

- **Kind**: `function`
- **Signature**: `(positions: ArrayLike<number>, indices: ArrayLike<number>, options?: { readonly resolution?: number; readonly twoSided?: boolean; }) => Promise<Result<GeometricDistanceField, DistanceFieldError>>`
- **Summary**: Explicit preparation work.

### buildVisibilityDistanceField

- **Kind**: `function`
- **Signature**: `(positions: ArrayLike<number>, indices: ArrayLike<number>, options: VisibilityDistanceFieldOptions) => Promise<Result<SampledDistanceField, DistanceFieldError>>`
- **Summary**: Build-time approximate scene visibility.

### captureVertexLayoutProjection

- **Kind**: `function`
- **Signature**: `(source: VertexLayoutProjection) => VertexLayoutProjection`
- **Summary**: Bind physical layout facts to an issued draw.

### clothAssetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<ClothAsset, "cloth">`

### clothNodeFrame

- **Kind**: `function`
- **Signature**: `(asset: ClothAsset, positions: ArrayLike<number>, vectorStride?: 3 | 4) => Result<Float32Array, AssetError>`
- **Summary**: Interleaved position and area-weighted unit normal for the GPU's control nodes.

### compute2dBounds

- **Kind**: `function`
- **Signature**: `(shape: Shape2d, pose?: Shape2dPose) => Result<Shape2dBounds, AssetError>`

### computeTangentVec4

- **Kind**: `function`
- **Signature**: `(positions: Float32Array, normals: Float32Array, uvs: Float32Array, indices?: Uint16Array | Uint32Array) => Result<Float32Array, AssetError>`
- **Summary**: Compute per-vertex tangent (vec4) for a procedural mesh using path A (UV-derivative + face-area-weighted average + Gram-Schmidt + handedness).

### copyMeshAttribute

- **Kind**: `function`
- **Signature**: `{ (mesh: Pick<MeshAsset, "vertices" | "attributes" | "attributeStorage">, key: "tangentFrame", output?: Uint32Array): Uint32Array | undefined; (mesh: Pick<MeshAsset, "vertices" | "attributes" | "attr…`
- **Summary**: Explicit temporary/output channel for algorithms requiring contiguous lanes.

### create2dGeometry

- **Kind**: `function`
- **Signature**: `(shape: Shape2d, options?: Shape2dMeshOptions) => Result<MeshAsset, AssetError>`

### create2dRingGeometry

- **Kind**: `function`
- **Signature**: `(shape: Shape2d, thickness: number, resolutionOverride?: number) => Result<MeshAsset, AssetError>`

### createBoxGeometry

- **Kind**: `function`
- **Signature**: `(width: number, height: number, depth: number, widthSegments?: number, heightSegments?: number, depthSegments?: number) => Result<MeshAsset, AssetError>`
- **Summary**: Build a procedural box geometry aligned with Three.js r184 BoxGeometry.

### createCapsuleGeometry

- **Kind**: `function`
- **Signature**: `(radius: number, length: number, capSegments?: number, radialSegments?: number) => Result<MeshAsset, AssetError>`
- **Summary**: Build a procedural capsule geometry aligned with Bevy Capsule3d / Three.js CapsuleGeometry.

### createConeGeometry

- **Kind**: `function`
- **Signature**: `(radius: number, height: number, radialSegments?: number, heightSegments?: number, openEnded?: boolean) => Result<MeshAsset, AssetError>`
- **Summary**: A cone has one cylindrical side with a zero top radius.

### createCylinderGeometry

- **Kind**: `function`
- **Signature**: `(radiusTop: number, radiusBottom: number, height: number, radialSegments?: number, heightSegments?: number, openEnded?: boolean) => Result<MeshAsset, AssetError>`

### createDecalGeometry

- **Kind**: `function`
- **Signature**: `(source: MeshAsset, options: DecalGeometryOptions) => Result<MeshAsset | null, AssetError>`
- **Summary**: Pure local-space mesh projection, suitable for Pack generation or occasional runtime placement.

### createDodecahedronGeometry

- **Kind**: `function`
- **Signature**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **Summary**: Three.js DodecahedronGeometry(radius = 1, detail = 0): 12 pentagons (36 triangles) at detail 0.

### createEdgesGeometry

- **Kind**: `function`
- **Signature**: `(source: MeshAsset, thresholdAngleDegrees?: number) => Result<MeshAsset, AssetError>`
- **Summary**: Convert boundary, non-manifold, and threshold-surviving surface edges into a line carrier.

### createExtrusionGeometry

- **Kind**: `function`
- **Signature**: `(contour: readonly Vec2Point[], depth: number, options?: ExtrusionOptions) => Result<MeshAsset, AssetError>`

### createIcosahedronGeometry

- **Kind**: `function`
- **Signature**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **Summary**: Three.js IcosahedronGeometry(radius = 1, detail = 0): 20 faces at detail 0.

### createMeshBuilder

- **Kind**: `function`
- **Signature**: `{ (options?: MeshBuilderOptions): MeshBuilder; (options: MeshBuilderSectionsOptions): Pick<MeshBuilder, "build">; }`
- **Summary**: Create a geometry-owned builder.

### createOctahedronGeometry

- **Kind**: `function`
- **Signature**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **Summary**: Three.js OctahedronGeometry(radius = 1, detail = 0): 8 faces at detail 0.

### createPlaneGeometry

- **Kind**: `function`
- **Signature**: `(width: number, height: number, widthSegments?: number, heightSegments?: number) => Result<MeshAsset, AssetError>`

### createPrimitiveMesh

- **Kind**: `function`
- **Signature**: `(kind: PrimitiveMeshKind) => Result<MeshAsset, AssetError>`
- **Summary**: Create one ordinary mesh payload for allocation or interning by an owning World.

### createProfileSweepGeometry

- **Kind**: `function`
- **Signature**: `(shape: PolygonShape, path: readonly Vec3Point[], options?: ProfileSweepOptions) => Result<MeshAsset, AssetError>`
- **Summary**: Minimal-rotation transport, with distributed closure twist for a repeated endpoint.

### createRevolutionGeometry

- **Kind**: `function`
- **Signature**: `(profile: readonly Vec2Point[], radialSegments?: number) => Result<MeshAsset, AssetError>`
- **Summary**: Revolve a (radius, height) profile around the Y axis.

### createSphereGeometry

- **Kind**: `function`
- **Signature**: `(radius: number, widthSegments?: number, heightSegments?: number) => Result<MeshAsset, AssetError>`

### createStagingMeshBuilder

- **Kind**: `function`
- **Signature**: `(options: StagingMeshBuilderOptions) => Result<StagingMeshBuilder, AssetError>`
- **Summary**: Create a zero-copy staging builder backed by `@forgeax/modeling-kernel`.

### createSweepGeometry

- **Kind**: `function`
- **Signature**: `(path: readonly Vec3Point[], radius: number, radialSegments?: number, options?: Pick<ProfileSweepOptions, "capped">) => Result<MeshAsset, AssetError>`
- **Summary**: Sweep a circular profile along a 3D path.

### createTeapotGeometry

- **Kind**: `function`
- **Signature**: `(size?: number, segments?: number, bottom?: boolean, lid?: boolean, body?: boolean, fitLid?: boolean, blinn?: boolean) => Result<TeapotMeshAsset, AssetError>`
- **Summary**: Build an exact Three.js TeapotGeometry-compatible Utah teapot mesh.

### createTerrainGrids

- **Kind**: `function`
- **Signature**: `(vertices: number) => readonly MeshAsset[]`
- **Summary**: One shared rule grid; all integer LODs retain the same vertex bytes.

### createTetrahedronGeometry

- **Kind**: `function`
- **Signature**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **Summary**: Three.js TetrahedronGeometry(radius = 1, detail = 0): 4 faces at detail 0.

### createTorusGeometry

- **Kind**: `function`
- **Signature**: `(radius: number, tube: number, radialSegments?: number, tubularSegments?: number) => Result<MeshAsset, AssetError>`

### createWireframeGeometry

- **Kind**: `function`
- **Signature**: `(source: MeshAsset) => Result<MeshAsset, AssetError>`
- **Summary**: Convert every unique exact triangle edge into a sorted non-indexed line carrier.

### DecalGeometryOptions

- **Kind**: `interface`
- **Signature**: `interface DecalGeometryOptions { transform; normalThreshold? }`

| Member | Required | Type |
|---|---|---|
| `transform` | yes | `Mat4Like` |
| `normalThreshold` | no | `number` |

### decodeMeshBinary

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, refs: readonly string[], storage?: "channels" | "interleaved" | "native") => MeshAsset | undefined`

### decodeMeshCardLayout

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, expectedMeshDigest: string) => Result<MeshCardLayout, AssetError>`

### decodeMeshDistanceField

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, expectedMeshDigest: string) => Promise<Result<MeshDistanceField, DistanceFieldError>>`
- **Summary**: Stale dense artifacts require a producer rebuild; no second runtime representation.

### decodeMeshDistanceFieldAttachment

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, descriptor: unknown, bytes: Uint8Array) => Promise<Result<NonNullable<MeshAsset["distanceField"]>, DistanceFieldError>>`
- **Summary**: Decode one complete attachment from already admitted mesh source and artifact bytes.

### decodeTangentFrame32

- **Kind**: `function`
- **Signature**: `(word: number, out: Float32Array | number[], offset?: number) => void`
- **Summary**: A complete orthonormal tangent frame in 32 bits: oct11x2, diamond9, and the original bitangent orientation in bit 31.

### DEFAULT_VERTEX_ATTRIBUTE_MAP

- **Kind**: `const`
- **Signature**: `VertexAttributeMap`
- **Summary**: Canonical position/normal/uv/tangent map for ordinary interleaved meshes.

### deformationMeshSignature

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => string`

### deriveVertexBufferLayout

- **Kind**: `function`
- **Signature**: `(map: VertexAttributeMap, opts?: { shaderUvSetCount?: number; }) => GpuVertexBufferLayoutEntry[]`

### deriveVertexBufferLayoutFromProjection

- **Kind**: `function`
- **Signature**: `(projection: VertexLayoutProjection, opts?: { shaderUvSetCount?: number; }) => GpuVertexBufferLayoutEntry[]`
- **Summary**: Build the GPU descriptor from an immutable projection, adding only shader UV aliases.

### deriveVertexCount

- **Kind**: `function`
- **Signature**: `(vertices: { readonly byteLength: number; }, projection: VertexLayoutProjection) => number | undefined`
- **Summary**: Derive a vertex count from the geometry-owned projection.

### deriveVertexLayoutProjection

- **Kind**: `function`
- **Signature**: `(map: Readonly<Partial<Record<keyof VertexAttributeMap, unknown>>>) => VertexLayoutProjection`
- **Summary**: Derive the one canonical immutable layout projection for a vertex map.

### deriveVertexLayoutProjectionFromMask

- **Kind**: `function`
- **Signature**: `(mask: number) => Result<VertexLayoutProjection, VertexLayoutProjectionMaskError>`
- **Summary**: Rebuild the canonical projection from a packed wire mask without a second schema.

### describeMeshDraw

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => MeshDrawDescription`
- **Summary**: Project a mesh's draw facts without reading or retaining its bulk payload.

### DistanceFieldError

- **Kind**: `interface`
- **Signature**: `interface DistanceFieldError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'distance-field-invalid' \| 'distance-field-unsupported' \| 'distance-field-limit'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly reason: string }` |

### distanceFieldMeshDigest

- **Kind**: `function`
- **Signature**: `(positions: ArrayLike<number>, indices: ArrayLike<number>) => Promise<string>`
- **Summary**: Canonical derived-data identity; source validation belongs to buildMeshDistanceField.

### DistanceFieldPolicy

- **Kind**: `type`
- **Signature**: `type DistanceFieldPolicy = | { readonly kind: 'signed-solid' | 'two-sided'; readonly errorBound: number } | { readonly kind: 'sampled-visibility'; readonly sourceDigest: string; readonly mostlyTwoSid…`

### distanceFieldTexel

- **Kind**: `function`
- **Signature**: `(field: Pick<MeshDistanceField, "dimensions" | "bricks" | "values">, x: number, y: number, z: number) => number`
- **Summary**: Exact lattice sample; callers use validated dimensions and coordinates.

### encodeMeshCardLayout

- **Kind**: `function`
- **Signature**: `(layout: MeshCardLayout) => Result<Uint8Array, AssetError>`
- **Summary**: Pack/DDC owns byte integrity; this codec owns representation version and geometry identity.

### encodeMeshDistanceField

- **Kind**: `function`
- **Signature**: `(field: MeshDistanceField) => Promise<Result<Uint8Array, DistanceFieldError>>`
- **Summary**: Version 5 stores exact samples and flat, source-closed triangle/BVH channels.

### encodeTangentFrame32

- **Kind**: `function`
- **Signature**: `(nx: number, ny: number, nz: number, tx: number, ty: number, tz: number, handedness: number) => number`
- **Summary**: Scalar encode with no temporary vectors or retained numeric mirrors.

### ExtrusionOptions

- **Kind**: `interface`
- **Signature**: `interface ExtrusionOptions { holes?; bevelSize?; bevelSegments? }`

| Member | Required | Type |
|---|---|---|
| `holes` | no | `readonly (readonly Vec2Point[])[]` |
| `bevelSize` | no | `number` |
| `bevelSegments` | no | `number` |

### FieldBounds

- **Kind**: `type`
- **Signature**: `type FieldBounds = { readonly min: FieldVec3; readonly max: FieldVec3 }`

### FieldVec3

- **Kind**: `type`
- **Signature**: `type FieldVec3 = readonly [number, number, number]`

### GeometricDistanceField

- **Kind**: `type`
- **Signature**: `type GeometricDistanceField = Extract< MeshDistanceField, { readonly policy: Extract<DistanceFieldPolicy, { readonly errorBound: number }>; } >`

### GpuVertexBufferLayoutEntry

- **Kind**: `interface`
- **Signature**: `interface GpuVertexBufferLayoutEntry { arrayStride; attributes; stepMode? }`

| Member | Required | Type |
|---|---|---|
| `arrayStride` | yes | `number` |
| `attributes` | yes | `ReadonlyArray<{ readonly shaderLocation: number; readonly offset: number; readonly format: string; …` |
| `stepMode` | no | `'vertex' \| 'instance' \| undefined` |

### interleavedMesh

- **Kind**: `function`
- **Signature**: `<T extends MeshAsset>(mesh: T) => T`
- **Summary**: Call after validation.

### interleavedMeshFiniteFailure

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, layout: Pick<VertexLayoutProjection, "arrayStride" | "attributes">) => MeshAttributeKey | undefined`
- **Summary**: One sequential finite scan.

### interleaveStaticMeshVertexStreams

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, sourceLayout: VertexLayoutProjection, output?: Float32Array) => Float32Array`
- **Summary**: Rebuild canonical rows explicitly for consumers that need that physical order.

### invalidMeshAttributeDeclaration

- **Kind**: `function`
- **Signature**: `(attributes: VertexAttributeMap, layout: VertexLayoutProjection) => MeshAttributeKey | undefined`
- **Summary**: Return the first packed layout declaration that still owns data or has the wrong format.

### isFiniteAabb

- **Kind**: `function`
- **Signature**: `(aabb: unknown) => aabb is Float32Array`
- **Summary**: Admit the complete finite, ordered six-value mesh bounds contract.

### isStandaloneStaticMesh

- **Kind**: `function`
- **Signature**: `(mesh: Pick<MeshAsset, "attributes" | "submeshes">) => boolean`
- **Summary**: A standalone geometry body preserves the complete supported static Mesh shape.

### MESH_DISTANCE_FIELD_GENERATION_VERSION

- **Kind**: `const`
- **Signature**: `6`
- **Summary**: Advance when the builder policy changes, independently of artifact encoding.

### MESH_GEOMETRIC_DISTANCE_FIELD_CODEC

- **Kind**: `const`
- **Signature**: `{ readonly profile: "geometric/6"; readonly name: "mesh-distance-field"; readonly version: string; }`

### MESH_VISIBILITY_DISTANCE_FIELD_CODEC

- **Kind**: `const`
- **Signature**: `{ readonly name: "mesh-distance-field"; readonly version: string; readonly profile: "sampled-visibility/6"; }`
- **Summary**: Existing asset codec profile binds this builder policy without a second identity field.

### meshAssetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<MeshAsset, "mesh">`

### meshAssetDecoder

- **Kind**: `const`
- **Signature**: `AssetDecoder<MeshAsset>`
- **Summary**: Geometry validates mesh payload shape before any render owner consumes it.

### meshAssetKind

- **Kind**: `const`
- **Signature**: `AssetKind<MeshAsset, "mesh">`

### meshAttributeChannels

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset) => VertexAttributeMap`
- **Summary**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshAttributeKey

- **Kind**: `type`
- **Signature**: `type MeshAttributeKey = keyof VertexAttributeMap`

### meshAttributeLayout

- **Kind**: `function`
- **Signature**: `(source: VertexAttributeMap | VertexLayoutProjection) => VertexAttributeMap`
- **Summary**: One empty backing per mesh: transferring a declaration cannot detach another mesh's layout metadata, and empty subviews never pin vertex-sized storage.

### meshAttributeWindow

- **Kind**: `function`
- **Signature**: `(mesh: Pick<MeshAsset, "vertices" | "attributes" | "attributeStorage">, key: MeshAttributeKey) => MeshAttributeWindow | undefined`

### MeshAttributeWindow

- **Kind**: `interface`
- **Signature**: `interface MeshAttributeWindow { data }`

| Member | Required | Type |
|---|---|---|
| `data` | yes | `VertexAttributeArray` |

### MeshBinAssetError

- **Kind**: `class`
- **Signature**: `class MeshBinAssetError`

### MeshBinEncodeError

- **Kind**: `type`
- **Signature**: `type MeshBinEncodeError = | MeshBinContractError | { readonly code: 'mesh-bin-payload-invalid'; readonly subject: 'mesh-bin'; readonly sourceKey: string; readonly expected: string; readonly actual: s…`

### MeshBuilder

- **Kind**: `interface`
- **Signature**: `interface MeshBuilder { appendVertices; appendIndices; addSubmesh; build }`

| Member | Required | Type |
|---|---|---|
| `appendVertices` | yes | `(attributes: VertexAttributeMap) => Result<void, AssetError>` |
| `appendIndices` | yes | `(indices: ArrayLike<number>) => Result<void, AssetError>` |
| `addSubmesh` | yes | `(submesh: MeshBuilderSubmesh) => Result<void, AssetError>` |
| `build` | yes | `() => Result<MeshAsset, AssetError>` |

### MeshBuilderOptions

- **Kind**: `interface`
- **Signature**: `interface MeshBuilderOptions { sections?; attributes?; indices?; submeshes?; materialSlots?; backend?; attributeStorage? }`
- **Summary**: Mesh-global input for an already assembled stream or incremental authoring.

| Member | Required | Type |
|---|---|---|
| `sections` | no | `never` |
| `attributes` | no | `VertexAttributeMap` |
| `indices` | no | `ArrayLike<number>` |
| `submeshes` | no | `readonly MeshBuilderSubmesh[]` |
| `materialSlots` | no | `readonly MeshMaterialSlot[]` |
| `backend` | no | `KernelBackendPolicy` |
| `attributeStorage` | no | `'interleaved'` |

### MeshBuilderSection

- **Kind**: `type`
- **Signature**: `type MeshBuilderSection = { readonly materialSlot: number } & ( | { readonly attributes: VertexAttributeMap; readonly indices: ArrayLike<number> } | { readonly attributes?: never; readonly indices?: …`
- **Summary**: One indexed triangle section, or a reserved draw range with no geometry.

### MeshBuilderSectionsOptions

- **Kind**: `interface`
- **Signature**: `interface MeshBuilderSectionsOptions { sections; materialSlots?; attributes?; indices?; submeshes?; backend?; attributeStorage? }`
- **Summary**: A batch of sections, each with its own zero-based vertex indices.

| Member | Required | Type |
|---|---|---|
| `sections` | yes | `readonly MeshBuilderSection[]` |
| `materialSlots` | no | `readonly MeshMaterialSlot[]` |
| `attributes` | no | `never` |
| `indices` | no | `never` |
| `submeshes` | no | `never` |
| `backend` | no | `KernelBackendPolicy` |
| `attributeStorage` | no | `'interleaved'` |

### MeshBuilderSubmesh

- **Kind**: `type`
- **Signature**: `type MeshBuilderSubmesh = Partial<Submesh>`
- **Summary**: Input shape for one independently drawn submesh.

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

### meshCardSidednessDigest

- **Kind**: `function`
- **Signature**: `(flags: Uint8Array) => Promise<string>`
- **Summary**: Representation policy identity; independent of geometry and material values.

### MeshDistanceField

- **Kind**: `type`
- **Signature**: `type MeshDistanceField = MeshDistanceFieldData & ( | { readonly policy: Extract< DistanceFieldPolicy, { readonly kind: 'signed-solid' | 'two-sided' } >; readonly surface?: never; } | { readonly polic…`
- **Summary**: Sampled visibility requires the same canonical source surface as its samples.

### MeshDistanceFieldDescriptor

- **Kind**: `interface`
- **Signature**: `interface MeshDistanceFieldDescriptor { sectionSidedness }`
- **Summary**: Geometry-independent source policy, carried once by the ordinary Mesh publication.

| Member | Required | Type |
|---|---|---|
| `sectionSidedness` | yes | `readonly (0 \| 1)[]` |

### meshDistanceFieldSource

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, descriptor: unknown) => Result<{ positions: Float32Array; indices: Uint16Array | Uint32Array; triangleSidedness: Uint8Array; descriptor: MeshDistanceFieldDescriptor; }, DistanceFiel…`
- **Summary**: Canonical triangle coverage shared by the producer and the ordinary asset loader.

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

### MeshDrawDescription

- **Kind**: `interface`
- **Signature**: `interface MeshDrawDescription { guid?; layout; indexFormat; submeshes; vertexWordCount; indexCount; aabb? }`
- **Summary**: Draw metadata from a mesh revision.

| Member | Required | Type |
|---|---|---|
| `guid` | no | `string` |
| `layout` | yes | `VertexLayoutProjection` |
| `indexFormat` | yes | `'none' \| 'uint16' \| 'uint32'` |
| `submeshes` | yes | `readonly Submesh[]` |
| `vertexWordCount` | yes | `number` |
| `indexCount` | yes | `number` |
| `aabb` | no | `Float32Array` |

### meshFromInterleaved

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, indices: Uint16Array | Uint32Array) => Result<MeshAsset, AssetError>`
- **Summary**: Shared helper: build MeshAsset POD from the factory-emitted 8-floats interleaved buffer (position + normal + uv) plus index list.

### meshMaterialSlotsFromTopology

- **Kind**: `function`
- **Signature**: `(slots: readonly MeshMaterialSlotTopologyEntry[]) => MeshMaterialSlot[]`
- **Summary**: Project source topology into the runtime mesh; invalid defaults remain unbound.

### meshMaterialSlotsToTopology

- **Kind**: `function`
- **Signature**: `(slots: readonly MeshMaterialSlot[]) => MeshMaterialSlotTopologyEntry[]`

### MeshVertexStreamRange

- **Kind**: `interface`
- **Signature**: `interface MeshVertexStreamRange { offset; size }`

| Member | Required | Type |
|---|---|---|
| `offset` | yes | `number` |
| `size` | yes | `number` |

### normalizeMeshPayload

- **Kind**: `function`
- **Signature**: `(payload: unknown, refs: readonly string[]) => MeshAsset | undefined`

### PackedVertexAttributes

- **Kind**: `interface`
- **Signature**: `interface PackedVertexAttributes { projection; vertices }`

| Member | Required | Type |
|---|---|---|
| `projection` | yes | `VertexLayoutProjection` |
| `vertices` | yes | `Float32Array` |

### packInterleavedVertexAttributes

- **Kind**: `function`
- **Signature**: `(map: VertexAttributeMap, vertexCount: number) => Result<PackedVertexAttributes, VertexAttributePackError>`
- **Summary**: Pack tightly-owned attributes into the projection's canonical interleaved bytes.

### packMeshBin

- **Kind**: `function`
- **Signature**: `(payload: MeshPayloadIn, sourceKey: string, refs?: readonly string[], storage?: "interleaved" | "static-streams") => Result<Uint8Array, MeshBinEncodeError>`
- **Summary**: Encode file-backed mesh bytes with explicit physical stream versioning.

### packMeshTangentFrame32

- **Kind**: `function`
- **Signature**: `<T extends MeshAsset>(mesh: T) => Result<T, AssetError>`
- **Summary**: Replace normal/tangent lanes with one canonical u32.

### packVertexAttributes

- **Kind**: `function`
- **Signature**: `(map: VertexAttributeMap, vertexCount: number, storage: "interleaved" | "static-streams") => Result<PackedVertexAttributes, VertexAttributePackError>`
- **Summary**: Pack projected channels into their final mesh storage; single-stream layouts retain rows.

### PolygonShape

- **Kind**: `interface`
- **Signature**: `interface PolygonShape { contour; holes? }`

| Member | Required | Type |
|---|---|---|
| `contour` | yes | `readonly Vec2Point[]` |
| `holes` | no | `readonly (readonly Vec2Point[])[]` |

### PolyhedronOptions

- **Kind**: `interface`
- **Signature**: `interface PolyhedronOptions { normals? }`
- **Summary**: Normal choice for a polyhedron: one normal per face, or the sphere normal per vertex.

| Member | Required | Type |
|---|---|---|
| `normals` | no | `'flat' \| 'smooth'` |

### prepareMeshData

- **Kind**: `function`
- **Signature**: `(payload: MeshPayloadIn, sourceKey: string) => Result<PreparedMeshData, MeshBinEncodeError>`
- **Summary**: Canonical mesh validation shared by file encoding and runtime preparation.

### prepareStaticMeshVertexStreams

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, sourceLayout: VertexLayoutProjection) => { readonly layout: VertexLayoutProjection; readonly ranges: readonly MeshVertexStreamRange[]; pack(slot?: number, output?: Uint32Arra…`
- **Summary**: Project and pack canonical rigid rows, with deferred allocation for residency reuse.

### PrimitiveMeshKind

- **Kind**: `type`
- **Signature**: `type PrimitiveMeshKind = | 'cube' | 'triangle' | 'quad' | 'sphere' | 'cylinder' | 'nine-slice-quad'`

### PROCEDURAL_FLOATS_PER_VERTEX

- **Kind**: `const`
- **Signature**: `12`
- **Summary**: Floats per vertex emitted by the factories' final MeshAsset `vertices` Float32Array buffer: position(3) + normal(3) + uv(2) + tangent(4) = 12.

### ProfileSweepOptions

- **Kind**: `interface`
- **Signature**: `interface ProfileSweepOptions { capped?; closed?; up? }`

| Member | Required | Type |
|---|---|---|
| `capped` | no | `boolean` |
| `closed` | no | `boolean` |
| `up` | no | `Vec3Point` |

### projectStaticMeshVertexStreams

- **Kind**: `function`
- **Signature**: `(sourceLayout: VertexLayoutProjection, count: number) => { readonly layout: VertexLayoutProjection; readonly ranges: readonly MeshVertexStreamRange[]; } | undefined`
- **Summary**: Position, tangent basis, UV and color ranges share the same word count as canonical rows.

### ReadonlyMeshAttributeWindow

- **Kind**: `interface`
- **Signature**: `interface ReadonlyMeshAttributeWindow { data; offset; stride; components; count }`
- **Summary**: A numeric window, resolved once outside a CPU loop.

| Member | Required | Type |
|---|---|---|
| `data` | yes | `ArrayLike<number>` |
| `offset` | yes | `number` |
| `stride` | yes | `number` |
| `components` | yes | `number` |
| `count` | yes | `number` |

### sampleMeshDistanceField

- **Kind**: `function`
- **Signature**: `(field: MeshDistanceField, p: FieldVec3) => number | null`
- **Summary**: Trilinear local-space distance under the published sign policy; null means outside the volume.

### Shape2d

- **Kind**: `type`
- **Signature**: `type Shape2d = | { readonly kind: 'circle'; readonly radius: number; readonly resolution?: number } | { readonly kind: 'circular-sector'; readonly radius: number; readonly angle: number; readonly res…`

### Shape2dBounds

- **Kind**: `type`
- **Signature**: `type Shape2dBounds = { readonly aabb: box2.Box2; readonly circle: circle2.Circle2; }`

### Shape2dMeshOptions

- **Kind**: `type`
- **Signature**: `type Shape2dMeshOptions = { readonly uv?: { readonly kind: 'circular-mask'; readonly angle: number }; }`

### Shape2dPose

- **Kind**: `type`
- **Signature**: `type Shape2dPose = { readonly translation?: Vec2; readonly rotation?: number; }`

### SKIN_VERTEX_ATTRIBUTE_MAP

- **Kind**: `const`
- **Signature**: `VertexAttributeMap`
- **Summary**: Canonical six-attribute map for skinned interleaved meshes.

### skinWeightDenominator

- **Kind**: `function`
- **Signature**: `(data: VertexAttributeArray) => 1 | 255 | 65535`

### softBodyAssetContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<SoftBodyAsset, "soft-body">`

### StagingMeshBuilder

- **Kind**: `interface`
- **Signature**: `interface StagingMeshBuilder { backend; disposed; allocateVertices; allocateIndices; addSubmesh; build; dispose }`
- **Summary**: Zero-copy staging MeshBuilder over `@forgeax/modeling-kernel` returning a ForgeaX MeshAsset.

| Member | Required | Type |
|---|---|---|
| `backend` | yes | `'rust' \| 'ts'` |
| `disposed` | yes | `boolean` |
| `allocateVertices` | yes | `(count: number) => Result<AllocatedVertexViews, AssetError>` |
| `allocateIndices` | yes | `(count: number) => Result<AllocatedIndexView, AssetError>` |
| `addSubmesh` | yes | `(submesh: MeshBuilderSubmesh) => Result<void, AssetError>` |
| `build` | yes | `(options?: StagingMeshBuildOptions) => Result<MeshAsset, AssetError>` |
| `dispose` | yes | `() => void` |

### StagingMeshBuilderOptions

- **Kind**: `interface`
- **Signature**: `interface StagingMeshBuilderOptions { layout; materialSlots?; vertexCapacity?; indexCapacity?; backend? }`

| Member | Required | Type |
|---|---|---|
| `layout` | yes | `readonly (KernelAttributeKey \| VertexLayoutDeclaration)[]` |
| `materialSlots` | no | `readonly MeshMaterialSlot[]` |
| `vertexCapacity` | no | `number` |
| `indexCapacity` | no | `number` |
| `backend` | no | `KernelBackendPolicy` |

### StagingMeshBuildOptions

- **Kind**: `interface`
- **Signature**: `interface StagingMeshBuildOptions { attributeStorage?; dispose? }`

| Member | Required | Type |
|---|---|---|
| `attributeStorage` | no | `'interleaved' \| 'channels'` |
| `dispose` | no | `boolean` |

### staticMeshVertexStreamsMatchRows

- **Kind**: `function`
- **Signature**: `(split: Float32Array, rows: Float32Array, layout: VertexLayoutProjection) => boolean`
- **Summary**: Compare the two physical orders in place, preserving packed integer and float bits.

### TeapotMeshAsset

- **Kind**: `type`
- **Signature**: `type TeapotMeshAsset = MeshAsset & { readonly provenance: TeapotProvenance }`

### TeapotProvenance

- **Kind**: `interface`
- **Signature**: `interface TeapotProvenance { source; commit; path; license }`

| Member | Required | Type |
|---|---|---|
| `source` | yes | `'three.js'` |
| `commit` | yes | `'ad005397bbd15b0a9fcd5159c782eba56e1cba2a'` |
| `path` | yes | `'examples/jsm/geometries/TeapotGeometry.js'` |
| `license` | yes | `'MIT'` |

### UnpackedMeshBin

- **Kind**: `interface`
- **Signature**: `interface UnpackedMeshBin { version; projection; vertices; attributes; attributeStorage?; indices?; submeshes; cardLayout?, … (+7) }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `MeshBinHeader['version']` |
| `projection` | yes | `VertexLayoutProjection` |
| `vertices` | yes | `Float32Array` |
| `attributes` | yes | `VertexAttributeMap` |
| `attributeStorage` | no | `'interleaved' \| 'static-streams'` |
| `indices` | no | `Uint16Array \| Uint32Array` |
| `submeshes` | yes | `ReadonlyArray<Record<string, unknown>>` |
| `cardLayout` | no | `MeshCardLayout` |
| `collision` | no | `unknown` |
| `materialSlots` | yes | `readonly { readonly slotName: string; readonly sourceKey?: string; readonly defaultMaterialRef?: nu…` |
| `aabb` | no | `Float32Array` |
| `morphTargets` | no | `ReadonlyArray<Record<string, Float32Array>>` |
| `morphWeights` | no | `Float32Array` |
| `lods` | no | `readonly MeshBinLod[]` |
| `lodHysteresis` | no | `number` |

### unpackInterleavedVertexAttributes

- **Kind**: `function`
- **Signature**: `(vertices: Float32Array, projection: VertexLayoutProjection) => VertexAttributeMap | undefined`
- **Summary**: Copy canonical interleaved bytes to owned attributes; callers validate semantic values.

### unpackMeshBin

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array, sourceKey?: string, storage?: "channels" | "interleaved") => Result<UnpackedMeshBin, MeshBinAssetError>`

### validateMeshCardLayout

- **Kind**: `function`
- **Signature**: `(layout: MeshCardLayout) => Result<void, AssetError>`

### validateMeshCollisionAttachment

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, value: unknown) => Result<MeshCollision, AssetError>`
- **Summary**: Binary/JSON admission refuses stale products rather than silently rebuilding them.

### validateMeshDistanceField

- **Kind**: `function`
- **Signature**: `(field: MeshDistanceField) => Result<void, DistanceFieldError>`
- **Summary**: Structural admission is shared by decoded artifacts and direct query snapshots.

### validateMeshDistanceFieldAttachment

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, descriptor: unknown, field: MeshDistanceField) => Promise<Result<void, DistanceFieldError>>`

### Vec2

- **Kind**: `type`
- **Signature**: `type Vec2 = readonly [number, number]`

### Vec2Point

- **Kind**: `interface`
- **Signature**: `interface Vec2Point { x; y }`

| Member | Required | Type |
|---|---|---|
| `x` | yes | `number` |
| `y` | yes | `number` |

### Vec3Point

- **Kind**: `type`
- **Signature**: `type Vec3Point = readonly [number, number, number]`

### VertexAttributePackDetail

- **Kind**: `type`
- **Signature**: `type VertexAttributePackDetail = | { readonly field: 'tangentFrame'; readonly reason: 'attribute-conflict'; readonly actualKeys: readonly string[]; } | { readonly field: 'vertexCount'; readonly reaso…`
- **Summary**: Lossless detail for one rejected canonical vertex attribute pack.

### VertexAttributePackError

- **Kind**: `class`
- **Signature**: `class VertexAttributePackError`

### vertexLayoutHasColor

- **Kind**: `function`
- **Signature**: `(projection: VertexLayoutProjection) => boolean`

### VertexLayoutProjection

- **Kind**: `interface`
- **Signature**: `interface VertexLayoutProjection { schemaVersion; streams?; attributes; mask; arrayStride; digest }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `1` |
| `streams` | no | `readonly VertexStreamProjection[]` |
| `attributes` | yes | `readonly VertexLayoutProjectionAttribute[]` |
| `mask` | yes | `number` |
| `arrayStride` | yes | `number` |
| `digest` | yes | `string` |

### VertexLayoutProjectionAttribute

- **Kind**: `interface`
- **Signature**: `interface VertexLayoutProjectionAttribute { key; shaderLocation; offset; format; byteLength }`

| Member | Required | Type |
|---|---|---|
| `key` | yes | `AttributeKey` |
| `shaderLocation` | yes | `number` |
| `offset` | yes | `number` |
| `format` | yes | `AttributeFormat` |
| `byteLength` | yes | `number` |

### VertexLayoutProjectionMaskError

- **Kind**: `interface`
- **Signature**: `interface VertexLayoutProjectionMaskError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `'vertex-layout-mask-invalid'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly mask: number; readonly knownMask: number; readonly unknownMask: number; readonly reason:…` |

### VisibilityDistanceFieldOptions

- **Kind**: `interface`
- **Signature**: `interface VisibilityDistanceFieldOptions { voxelSize; triangleSidedness; closestPointBudget?; signRayBudget? }`

| Member | Required | Type |
|---|---|---|
| `voxelSize` | yes | `number` |
| `triangleSidedness` | yes | `ArrayLike<number>` |
| `closestPointBudget` | no | `number` |
| `signRayBudget` | no | `number` |

### visibilityDistanceFieldSourceDigest

- **Kind**: `function`
- **Signature**: `(meshDigest: string, flags: Uint8Array) => Promise<string>`
- **Summary**: Same canonical geometry and sidedness identity at cook and asset admission.

### visitStaticMeshWordSpans

- **Kind**: `function`
- **Signature**: `(layout: VertexLayoutProjection, count: number, visit: (from: number, to: number, width: number, streamStride: number, slot: number) => boolean) => boolean`
- **Summary**: Visit corresponding word spans in split storage and canonical rows.

### visitVertexUvAliases

- **Kind**: `function`
- **Signature**: `(projection: VertexLayoutProjection, setCount: number, visit: (key: AttributeKey, location: number, stream: number, offset: number) => void) => void`
- **Summary**: Visit only shader UV inputs supplied by aliasing bytes in an existing physical stream.

### withMeshAabb

- **Kind**: `function`
- **Signature**: `(asset: TypesMeshAsset) => TypesMeshAsset`

### withVertexColor

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, rgbaLinear: readonly [number, number, number, number]) => Result<MeshAsset, AssetError>`
- **Summary**: Return a copy of `mesh` whose every vertex carries one constant linear RGBA `color`.

### withVertexColors

- **Kind**: `function`
- **Signature**: `(mesh: MeshAsset, colors: ArrayLike<number>, options?: WithVertexColorsOptions) => Result<MeshAsset, AssetError>`
- **Summary**: Return a copy of `mesh` with per-vertex colours, the equivalent of Three's `geometry.setAttribute('color', ...)` + `vertexColors`.

### WithVertexColorsOptions

- **Kind**: `interface`
- **Signature**: `interface WithVertexColorsOptions { space? }`

| Member | Required | Type |
|---|---|---|
| `space` | no | `'linear' \| 'srgb'` |

### writeNormalPlaneTangent

- **Kind**: `function`
- **Signature**: `(out: Float32Array, offset: number, nx: number, ny: number, nz: number) => boolean`
- **Summary**: Write a finite unit tangent in the normal plane; leave output unchanged on failure.
