# @forgeax/engine/geometry

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 156 个导出

Procedural mesh geometry factories + vertex attribute layout SSOT for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/geometry';
```

## 导出符号

### admitsMeshCardLayout

- **类型**: `function`
- **签名**: `(mesh: { readonly submeshes: readonly { readonly topology?: unknown; }[]; readonly morphTargets?: unknown; readonly skinIndex?: unknown; }) => boolean`
- **说明**: Card layouts describe static triangle-list geometry; the producer and every decoder admit them by this rule.

### applyMeshMaterialSlotTopology

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, reconciled: Extract<MeshMaterialSlotReconcileResult, { ok: true; }>, authoredDefaults?: Readonly<Record<string, unknown>>) => MeshAsset`
- **说明**: Apply accepted stable indices and author defaults; removed slots stay unbound.

### bakeClothSurface

- **类型**: `function`
- **签名**: `(meshGuid: string, mesh: MeshAsset, rest: readonly number[], triangles: readonly number[]) => Result<ClothAsset, AssetError>`
- **说明**: Bake a coplanar, non-overlapping triangular control surface.

### bakeSoftBody

- **类型**: `function`
- **签名**: `(meshGuid: string, mesh: MeshAsset, rest: readonly number[], tetrahedra: readonly number[]) => Result<SoftBodyAsset, AssetError>`

### buildMeshAttributeMapForUvSets

- **类型**: `function`
- **签名**: `(uvSetCount: number) => VertexAttributeMap`
- **说明**: Build a non-skin `VertexAttributeMap` carrying exactly `uvSetCount` UV sets (set 0 = `uv`, then `uv1..uv{uvSetCount-1}`).

### buildMeshCardLayout

- **类型**: `function`
- **签名**: `(positions: ArrayLike<number>, indices: ArrayLike<number>, settings?: { readonly resolution?: number; readonly maxCards?: number; readonly triangleSidedness?: ArrayLike<number>; }) => Promise<Result<…`
- **说明**: Offline six-axis, multiple-depth card fitting.

### buildMeshCollision

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => Result<MeshCollision, AssetError>`
- **说明**: Weld exact positions across material/UV seams; include only authored triangle coverage.

### buildMeshDistanceField

- **类型**: `function`
- **签名**: `(positions: ArrayLike<number>, indices: ArrayLike<number>, options?: { readonly resolution?: number; readonly twoSided?: boolean; }) => Promise<Result<GeometricDistanceField, DistanceFieldError>>`
- **说明**: Explicit preparation work.

### buildVisibilityDistanceField

- **类型**: `function`
- **签名**: `(positions: ArrayLike<number>, indices: ArrayLike<number>, options: VisibilityDistanceFieldOptions) => Promise<Result<SampledDistanceField, DistanceFieldError>>`
- **说明**: Build-time approximate scene visibility.

### captureVertexLayoutProjection

- **类型**: `function`
- **签名**: `(source: VertexLayoutProjection) => VertexLayoutProjection`
- **说明**: Bind physical layout facts to an issued draw.

### clothAssetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<ClothAsset, "cloth">`

### clothNodeFrame

- **类型**: `function`
- **签名**: `(asset: ClothAsset, positions: ArrayLike<number>, vectorStride?: 3 | 4) => Result<Float32Array, AssetError>`
- **说明**: Interleaved position and area-weighted unit normal for the GPU's control nodes.

### compute2dBounds

- **类型**: `function`
- **签名**: `(shape: Shape2d, pose?: Shape2dPose) => Result<Shape2dBounds, AssetError>`

### computeTangentVec4

- **类型**: `function`
- **签名**: `(positions: Float32Array, normals: Float32Array, uvs: Float32Array, indices?: Uint16Array | Uint32Array) => Result<Float32Array, AssetError>`
- **说明**: Compute per-vertex tangent (vec4) for a procedural mesh using path A (UV-derivative + face-area-weighted average + Gram-Schmidt + handedness).

### copyMeshAttribute

- **类型**: `function`
- **签名**: `{ (mesh: Pick<MeshAsset, "vertices" | "attributes" | "attributeStorage">, key: "tangentFrame", output?: Uint32Array): Uint32Array | undefined; (mesh: Pick<MeshAsset, "vertices" | "attributes" | "attr…`
- **说明**: Explicit temporary/output channel for algorithms requiring contiguous lanes.

### create2dGeometry

- **类型**: `function`
- **签名**: `(shape: Shape2d, options?: Shape2dMeshOptions) => Result<MeshAsset, AssetError>`

### create2dRingGeometry

- **类型**: `function`
- **签名**: `(shape: Shape2d, thickness: number, resolutionOverride?: number) => Result<MeshAsset, AssetError>`

### createBoxGeometry

- **类型**: `function`
- **签名**: `(width: number, height: number, depth: number, widthSegments?: number, heightSegments?: number, depthSegments?: number) => Result<MeshAsset, AssetError>`
- **说明**: Build a procedural box geometry aligned with Three.js r184 BoxGeometry.

### createCapsuleGeometry

- **类型**: `function`
- **签名**: `(radius: number, length: number, capSegments?: number, radialSegments?: number) => Result<MeshAsset, AssetError>`
- **说明**: Build a procedural capsule geometry aligned with Bevy Capsule3d / Three.js CapsuleGeometry.

### createConeGeometry

- **类型**: `function`
- **签名**: `(radius: number, height: number, radialSegments?: number, heightSegments?: number, openEnded?: boolean) => Result<MeshAsset, AssetError>`
- **说明**: A cone has one cylindrical side with a zero top radius.

### createCylinderGeometry

- **类型**: `function`
- **签名**: `(radiusTop: number, radiusBottom: number, height: number, radialSegments?: number, heightSegments?: number, openEnded?: boolean) => Result<MeshAsset, AssetError>`

### createDecalGeometry

- **类型**: `function`
- **签名**: `(source: MeshAsset, options: DecalGeometryOptions) => Result<MeshAsset | null, AssetError>`
- **说明**: Pure local-space mesh projection, suitable for Pack generation or occasional runtime placement.

### createDodecahedronGeometry

- **类型**: `function`
- **签名**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **说明**: Three.js DodecahedronGeometry(radius = 1, detail = 0): 12 pentagons (36 triangles) at detail 0.

### createEdgesGeometry

- **类型**: `function`
- **签名**: `(source: MeshAsset, thresholdAngleDegrees?: number) => Result<MeshAsset, AssetError>`
- **说明**: Convert boundary, non-manifold, and threshold-surviving surface edges into a line carrier.

### createExtrusionGeometry

- **类型**: `function`
- **签名**: `(contour: readonly Vec2Point[], depth: number, options?: ExtrusionOptions) => Result<MeshAsset, AssetError>`

### createIcosahedronGeometry

- **类型**: `function`
- **签名**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **说明**: Three.js IcosahedronGeometry(radius = 1, detail = 0): 20 faces at detail 0.

### createMeshBuilder

- **类型**: `function`
- **签名**: `{ (options?: MeshBuilderOptions): MeshBuilder; (options: MeshBuilderSectionsOptions): Pick<MeshBuilder, "build">; }`
- **说明**: Create a geometry-owned builder.

### createOctahedronGeometry

- **类型**: `function`
- **签名**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **说明**: Three.js OctahedronGeometry(radius = 1, detail = 0): 8 faces at detail 0.

### createPlaneGeometry

- **类型**: `function`
- **签名**: `(width: number, height: number, widthSegments?: number, heightSegments?: number) => Result<MeshAsset, AssetError>`

### createPrimitiveMesh

- **类型**: `function`
- **签名**: `(kind: PrimitiveMeshKind) => Result<MeshAsset, AssetError>`
- **说明**: Create one ordinary mesh payload for allocation or interning by an owning World.

### createProfileSweepGeometry

- **类型**: `function`
- **签名**: `(shape: PolygonShape, path: readonly Vec3Point[], options?: ProfileSweepOptions) => Result<MeshAsset, AssetError>`
- **说明**: Minimal-rotation transport, with distributed closure twist for a repeated endpoint.

### createRevolutionGeometry

- **类型**: `function`
- **签名**: `(profile: readonly Vec2Point[], radialSegments?: number) => Result<MeshAsset, AssetError>`
- **说明**: Revolve a (radius, height) profile around the Y axis.

### createSphereGeometry

- **类型**: `function`
- **签名**: `(radius: number, widthSegments?: number, heightSegments?: number) => Result<MeshAsset, AssetError>`

### createStagingMeshBuilder

- **类型**: `function`
- **签名**: `(options: StagingMeshBuilderOptions) => Result<StagingMeshBuilder, AssetError>`
- **说明**: Create a zero-copy staging builder backed by `@forgeax/modeling-kernel`.

### createSweepGeometry

- **类型**: `function`
- **签名**: `(path: readonly Vec3Point[], radius: number, radialSegments?: number, options?: Pick<ProfileSweepOptions, "capped">) => Result<MeshAsset, AssetError>`
- **说明**: Sweep a circular profile along a 3D path.

### createTeapotGeometry

- **类型**: `function`
- **签名**: `(size?: number, segments?: number, bottom?: boolean, lid?: boolean, body?: boolean, fitLid?: boolean, blinn?: boolean) => Result<TeapotMeshAsset, AssetError>`
- **说明**: Build an exact Three.js TeapotGeometry-compatible Utah teapot mesh.

### createTerrainGrids

- **类型**: `function`
- **签名**: `(vertices: number) => readonly MeshAsset[]`
- **说明**: One shared rule grid; all integer LODs retain the same vertex bytes.

### createTetrahedronGeometry

- **类型**: `function`
- **签名**: `(radius?: number, detail?: number, options?: PolyhedronOptions) => Result<MeshAsset, AssetError>`
- **说明**: Three.js TetrahedronGeometry(radius = 1, detail = 0): 4 faces at detail 0.

### createTorusGeometry

- **类型**: `function`
- **签名**: `(radius: number, tube: number, radialSegments?: number, tubularSegments?: number) => Result<MeshAsset, AssetError>`

### createWireframeGeometry

- **类型**: `function`
- **签名**: `(source: MeshAsset) => Result<MeshAsset, AssetError>`
- **说明**: Convert every unique exact triangle edge into a sorted non-indexed line carrier.

### DecalGeometryOptions

- **类型**: `interface`
- **签名**: `interface DecalGeometryOptions { transform; normalThreshold? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `transform` | 是 | `Mat4Like` |
| `normalThreshold` | 否 | `number` |

### decodeMeshBinary

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, refs: readonly string[], storage?: "channels" | "interleaved" | "native") => MeshAsset | undefined`

### decodeMeshCardLayout

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, expectedMeshDigest: string) => Result<MeshCardLayout, AssetError>`

### decodeMeshDistanceField

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, expectedMeshDigest: string) => Promise<Result<MeshDistanceField, DistanceFieldError>>`
- **说明**: Stale dense artifacts require a producer rebuild; no second runtime representation.

### decodeMeshDistanceFieldAttachment

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, descriptor: unknown, bytes: Uint8Array) => Promise<Result<NonNullable<MeshAsset["distanceField"]>, DistanceFieldError>>`
- **说明**: Decode one complete attachment from already admitted mesh source and artifact bytes.

### decodeTangentFrame32

- **类型**: `function`
- **签名**: `(word: number, out: Float32Array | number[], offset?: number) => void`
- **说明**: A complete orthonormal tangent frame in 32 bits: oct11x2, diamond9, and the original bitangent orientation in bit 31.

### DEFAULT_VERTEX_ATTRIBUTE_MAP

- **类型**: `const`
- **签名**: `VertexAttributeMap`
- **说明**: Canonical position/normal/uv/tangent map for ordinary interleaved meshes.

### deformationMeshSignature

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => string`

### deriveVertexBufferLayout

- **类型**: `function`
- **签名**: `(map: VertexAttributeMap, opts?: { shaderUvSetCount?: number; }) => GpuVertexBufferLayoutEntry[]`

### deriveVertexBufferLayoutFromProjection

- **类型**: `function`
- **签名**: `(projection: VertexLayoutProjection, opts?: { shaderUvSetCount?: number; }) => GpuVertexBufferLayoutEntry[]`
- **说明**: Build the GPU descriptor from an immutable projection, adding only shader UV aliases.

### deriveVertexCount

- **类型**: `function`
- **签名**: `(vertices: { readonly byteLength: number; }, projection: VertexLayoutProjection) => number | undefined`
- **说明**: Derive a vertex count from the geometry-owned projection.

### deriveVertexLayoutProjection

- **类型**: `function`
- **签名**: `(map: Readonly<Partial<Record<keyof VertexAttributeMap, unknown>>>) => VertexLayoutProjection`
- **说明**: Derive the one canonical immutable layout projection for a vertex map.

### deriveVertexLayoutProjectionFromMask

- **类型**: `function`
- **签名**: `(mask: number) => Result<VertexLayoutProjection, VertexLayoutProjectionMaskError>`
- **说明**: Rebuild the canonical projection from a packed wire mask without a second schema.

### describeMeshDraw

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => MeshDrawDescription`
- **说明**: Project a mesh's draw facts without reading or retaining its bulk payload.

### DistanceFieldError

- **类型**: `interface`
- **签名**: `interface DistanceFieldError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'distance-field-invalid' \| 'distance-field-unsupported' \| 'distance-field-limit'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly reason: string }` |

### distanceFieldMeshDigest

- **类型**: `function`
- **签名**: `(positions: ArrayLike<number>, indices: ArrayLike<number>) => Promise<string>`
- **说明**: Canonical derived-data identity; source validation belongs to buildMeshDistanceField.

### DistanceFieldPolicy

- **类型**: `type`
- **签名**: `type DistanceFieldPolicy = | { readonly kind: 'signed-solid' | 'two-sided'; readonly errorBound: number } | { readonly kind: 'sampled-visibility'; readonly sourceDigest: string; readonly mostlyTwoSid…`

### distanceFieldTexel

- **类型**: `function`
- **签名**: `(field: Pick<MeshDistanceField, "dimensions" | "bricks" | "values">, x: number, y: number, z: number) => number`
- **说明**: Exact lattice sample; callers use validated dimensions and coordinates.

### encodeMeshCardLayout

- **类型**: `function`
- **签名**: `(layout: MeshCardLayout) => Result<Uint8Array, AssetError>`
- **说明**: Pack/DDC owns byte integrity; this codec owns representation version and geometry identity.

### encodeMeshDistanceField

- **类型**: `function`
- **签名**: `(field: MeshDistanceField) => Promise<Result<Uint8Array, DistanceFieldError>>`
- **说明**: Version 5 stores exact samples and flat, source-closed triangle/BVH channels.

### encodeTangentFrame32

- **类型**: `function`
- **签名**: `(nx: number, ny: number, nz: number, tx: number, ty: number, tz: number, handedness: number) => number`
- **说明**: Scalar encode with no temporary vectors or retained numeric mirrors.

### ExtrusionOptions

- **类型**: `interface`
- **签名**: `interface ExtrusionOptions { holes?; bevelSize?; bevelSegments? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `holes` | 否 | `readonly (readonly Vec2Point[])[]` |
| `bevelSize` | 否 | `number` |
| `bevelSegments` | 否 | `number` |

### FieldBounds

- **类型**: `type`
- **签名**: `type FieldBounds = { readonly min: FieldVec3; readonly max: FieldVec3 }`

### FieldVec3

- **类型**: `type`
- **签名**: `type FieldVec3 = readonly [number, number, number]`

### GeometricDistanceField

- **类型**: `type`
- **签名**: `type GeometricDistanceField = Extract< MeshDistanceField, { readonly policy: Extract<DistanceFieldPolicy, { readonly errorBound: number }>; } >`

### GpuVertexBufferLayoutEntry

- **类型**: `interface`
- **签名**: `interface GpuVertexBufferLayoutEntry { arrayStride; attributes; stepMode? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `arrayStride` | 是 | `number` |
| `attributes` | 是 | `ReadonlyArray<{ readonly shaderLocation: number; readonly offset: number; readonly format: string; …` |
| `stepMode` | 否 | `'vertex' \| 'instance' \| undefined` |

### interleavedMesh

- **类型**: `function`
- **签名**: `<T extends MeshAsset>(mesh: T) => T`
- **说明**: Call after validation.

### interleavedMeshFiniteFailure

- **类型**: `function`
- **签名**: `(vertices: Float32Array, layout: Pick<VertexLayoutProjection, "arrayStride" | "attributes">) => MeshAttributeKey | undefined`
- **说明**: One sequential finite scan.

### interleaveStaticMeshVertexStreams

- **类型**: `function`
- **签名**: `(vertices: Float32Array, sourceLayout: VertexLayoutProjection, output?: Float32Array) => Float32Array`
- **说明**: Rebuild canonical rows explicitly for consumers that need that physical order.

### invalidMeshAttributeDeclaration

- **类型**: `function`
- **签名**: `(attributes: VertexAttributeMap, layout: VertexLayoutProjection) => MeshAttributeKey | undefined`
- **说明**: Return the first packed layout declaration that still owns data or has the wrong format.

### isFiniteAabb

- **类型**: `function`
- **签名**: `(aabb: unknown) => aabb is Float32Array`
- **说明**: Admit the complete finite, ordered six-value mesh bounds contract.

### isStandaloneStaticMesh

- **类型**: `function`
- **签名**: `(mesh: Pick<MeshAsset, "attributes" | "submeshes">) => boolean`
- **说明**: A standalone geometry body preserves the complete supported static Mesh shape.

### MESH_DISTANCE_FIELD_GENERATION_VERSION

- **类型**: `const`
- **签名**: `6`
- **说明**: Advance when the builder policy changes, independently of artifact encoding.

### MESH_GEOMETRIC_DISTANCE_FIELD_CODEC

- **类型**: `const`
- **签名**: `{ readonly profile: "geometric/6"; readonly name: "mesh-distance-field"; readonly version: string; }`

### MESH_VISIBILITY_DISTANCE_FIELD_CODEC

- **类型**: `const`
- **签名**: `{ readonly name: "mesh-distance-field"; readonly version: string; readonly profile: "sampled-visibility/6"; }`
- **说明**: Existing asset codec profile binds this builder policy without a second identity field.

### meshAssetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<MeshAsset, "mesh">`

### meshAssetDecoder

- **类型**: `const`
- **签名**: `AssetDecoder<MeshAsset>`
- **说明**: Geometry validates mesh payload shape before any render owner consumes it.

### meshAssetKind

- **类型**: `const`
- **签名**: `AssetKind<MeshAsset, "mesh">`

### meshAttributeChannels

- **类型**: `function`
- **签名**: `(mesh: MeshAsset) => VertexAttributeMap`
- **说明**: Authoring/cold conversion only; raster uploads and runtime edits use rows.

### MeshAttributeKey

- **类型**: `type`
- **签名**: `type MeshAttributeKey = keyof VertexAttributeMap`

### meshAttributeLayout

- **类型**: `function`
- **签名**: `(source: VertexAttributeMap | VertexLayoutProjection) => VertexAttributeMap`
- **说明**: One empty backing per mesh: transferring a declaration cannot detach another mesh's layout metadata, and empty subviews never pin vertex-sized storage.

### meshAttributeWindow

- **类型**: `function`
- **签名**: `(mesh: Pick<MeshAsset, "vertices" | "attributes" | "attributeStorage">, key: MeshAttributeKey) => MeshAttributeWindow | undefined`

### MeshAttributeWindow

- **类型**: `interface`
- **签名**: `interface MeshAttributeWindow { data }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `data` | 是 | `VertexAttributeArray` |

### MeshBinAssetError

- **类型**: `class`
- **签名**: `class MeshBinAssetError`

### MeshBinEncodeError

- **类型**: `type`
- **签名**: `type MeshBinEncodeError = | MeshBinContractError | { readonly code: 'mesh-bin-payload-invalid'; readonly subject: 'mesh-bin'; readonly sourceKey: string; readonly expected: string; readonly actual: s…`

### MeshBuilder

- **类型**: `interface`
- **签名**: `interface MeshBuilder { appendVertices; appendIndices; addSubmesh; build }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `appendVertices` | 是 | `(attributes: VertexAttributeMap) => Result<void, AssetError>` |
| `appendIndices` | 是 | `(indices: ArrayLike<number>) => Result<void, AssetError>` |
| `addSubmesh` | 是 | `(submesh: MeshBuilderSubmesh) => Result<void, AssetError>` |
| `build` | 是 | `() => Result<MeshAsset, AssetError>` |

### MeshBuilderOptions

- **类型**: `interface`
- **签名**: `interface MeshBuilderOptions { sections?; attributes?; indices?; submeshes?; materialSlots?; backend?; attributeStorage? }`
- **说明**: Mesh-global input for an already assembled stream or incremental authoring.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sections` | 否 | `never` |
| `attributes` | 否 | `VertexAttributeMap` |
| `indices` | 否 | `ArrayLike<number>` |
| `submeshes` | 否 | `readonly MeshBuilderSubmesh[]` |
| `materialSlots` | 否 | `readonly MeshMaterialSlot[]` |
| `backend` | 否 | `KernelBackendPolicy` |
| `attributeStorage` | 否 | `'interleaved'` |

### MeshBuilderSection

- **类型**: `type`
- **签名**: `type MeshBuilderSection = { readonly materialSlot: number } & ( | { readonly attributes: VertexAttributeMap; readonly indices: ArrayLike<number> } | { readonly attributes?: never; readonly indices?: …`
- **说明**: One indexed triangle section, or a reserved draw range with no geometry.

### MeshBuilderSectionsOptions

- **类型**: `interface`
- **签名**: `interface MeshBuilderSectionsOptions { sections; materialSlots?; attributes?; indices?; submeshes?; backend?; attributeStorage? }`
- **说明**: A batch of sections, each with its own zero-based vertex indices.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sections` | 是 | `readonly MeshBuilderSection[]` |
| `materialSlots` | 否 | `readonly MeshMaterialSlot[]` |
| `attributes` | 否 | `never` |
| `indices` | 否 | `never` |
| `submeshes` | 否 | `never` |
| `backend` | 否 | `KernelBackendPolicy` |
| `attributeStorage` | 否 | `'interleaved'` |

### MeshBuilderSubmesh

- **类型**: `type`
- **签名**: `type MeshBuilderSubmesh = Partial<Submesh>`
- **说明**: Input shape for one independently drawn submesh.

### MeshCardLayout

- **类型**: `interface`
- **签名**: `interface MeshCardLayout { meshDigest; bounds; cards; sidednessDigest; sampling }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `meshDigest` | 是 | `string` |
| `bounds` | 是 | `{ readonly min: readonly [number, number, number]; readonly max: readonly [number, number, number];…` |
| `cards` | 是 | `readonly MeshCardProjection[]` |
| `sidednessDigest` | 是 | `string` |
| `sampling` | 是 | `{ readonly resolution: number; readonly spacing: number; readonly rays: number; readonly surfels: n…` |

### MeshCardProjection

- **类型**: `interface`
- **签名**: `interface MeshCardProjection { origin; u; v; n; width; height; depth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `origin` | 是 | `readonly [number, number, number]` |
| `u` | 是 | `readonly [number, number, number]` |
| `v` | 是 | `readonly [number, number, number]` |
| `n` | 是 | `readonly [number, number, number]` |
| `width` | 是 | `number` |
| `height` | 是 | `number` |
| `depth` | 是 | `number` |

### meshCardSidednessDigest

- **类型**: `function`
- **签名**: `(flags: Uint8Array) => Promise<string>`
- **说明**: Representation policy identity; independent of geometry and material values.

### MeshDistanceField

- **类型**: `type`
- **签名**: `type MeshDistanceField = MeshDistanceFieldData & ( | { readonly policy: Extract< DistanceFieldPolicy, { readonly kind: 'signed-solid' | 'two-sided' } >; readonly surface?: never; } | { readonly polic…`
- **说明**: Sampled visibility requires the same canonical source surface as its samples.

### MeshDistanceFieldDescriptor

- **类型**: `interface`
- **签名**: `interface MeshDistanceFieldDescriptor { sectionSidedness }`
- **说明**: Geometry-independent source policy, carried once by the ordinary Mesh publication.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sectionSidedness` | 是 | `readonly (0 \| 1)[]` |

### meshDistanceFieldSource

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, descriptor: unknown) => Result<{ positions: Float32Array; indices: Uint16Array | Uint32Array; triangleSidedness: Uint8Array; descriptor: MeshDistanceFieldDescriptor; }, DistanceFiel…`
- **说明**: Canonical triangle coverage shared by the producer and the ordinary asset loader.

### MeshDistanceFieldSurface

- **类型**: `interface`
- **签名**: `interface MeshDistanceFieldSurface { positions; indices; triangleSidedness; nodes; primitiveOrder }`
- **说明**: Flat canonical source geometry and a complete derived BVH.

| 成员 | 必填 | 类型 |
|---|---|---|
| `positions` | 是 | `Float32Array` |
| `indices` | 是 | `Uint32Array` |
| `triangleSidedness` | 是 | `Uint32Array` |
| `nodes` | 是 | `Uint8Array` |
| `primitiveOrder` | 是 | `Uint32Array` |

### MeshDrawDescription

- **类型**: `interface`
- **签名**: `interface MeshDrawDescription { guid?; layout; indexFormat; submeshes; vertexWordCount; indexCount; aabb? }`
- **说明**: Draw metadata from a mesh revision.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 否 | `string` |
| `layout` | 是 | `VertexLayoutProjection` |
| `indexFormat` | 是 | `'none' \| 'uint16' \| 'uint32'` |
| `submeshes` | 是 | `readonly Submesh[]` |
| `vertexWordCount` | 是 | `number` |
| `indexCount` | 是 | `number` |
| `aabb` | 否 | `Float32Array` |

### meshFromInterleaved

- **类型**: `function`
- **签名**: `(vertices: Float32Array, indices: Uint16Array | Uint32Array) => Result<MeshAsset, AssetError>`
- **说明**: Shared helper: build MeshAsset POD from the factory-emitted 8-floats interleaved buffer (position + normal + uv) plus index list.

### meshMaterialSlotsFromTopology

- **类型**: `function`
- **签名**: `(slots: readonly MeshMaterialSlotTopologyEntry[]) => MeshMaterialSlot[]`
- **说明**: Project source topology into the runtime mesh; invalid defaults remain unbound.

### meshMaterialSlotsToTopology

- **类型**: `function`
- **签名**: `(slots: readonly MeshMaterialSlot[]) => MeshMaterialSlotTopologyEntry[]`

### MeshVertexStreamRange

- **类型**: `interface`
- **签名**: `interface MeshVertexStreamRange { offset; size }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `offset` | 是 | `number` |
| `size` | 是 | `number` |

### normalizeMeshPayload

- **类型**: `function`
- **签名**: `(payload: unknown, refs: readonly string[]) => MeshAsset | undefined`

### PackedVertexAttributes

- **类型**: `interface`
- **签名**: `interface PackedVertexAttributes { projection; vertices }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `projection` | 是 | `VertexLayoutProjection` |
| `vertices` | 是 | `Float32Array` |

### packInterleavedVertexAttributes

- **类型**: `function`
- **签名**: `(map: VertexAttributeMap, vertexCount: number) => Result<PackedVertexAttributes, VertexAttributePackError>`
- **说明**: Pack tightly-owned attributes into the projection's canonical interleaved bytes.

### packMeshBin

- **类型**: `function`
- **签名**: `(payload: MeshPayloadIn, sourceKey: string, refs?: readonly string[], storage?: "interleaved" | "static-streams") => Result<Uint8Array, MeshBinEncodeError>`
- **说明**: Encode file-backed mesh bytes with explicit physical stream versioning.

### packMeshTangentFrame32

- **类型**: `function`
- **签名**: `<T extends MeshAsset>(mesh: T) => Result<T, AssetError>`
- **说明**: Replace normal/tangent lanes with one canonical u32.

### packVertexAttributes

- **类型**: `function`
- **签名**: `(map: VertexAttributeMap, vertexCount: number, storage: "interleaved" | "static-streams") => Result<PackedVertexAttributes, VertexAttributePackError>`
- **说明**: Pack projected channels into their final mesh storage; single-stream layouts retain rows.

### PolygonShape

- **类型**: `interface`
- **签名**: `interface PolygonShape { contour; holes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `contour` | 是 | `readonly Vec2Point[]` |
| `holes` | 否 | `readonly (readonly Vec2Point[])[]` |

### PolyhedronOptions

- **类型**: `interface`
- **签名**: `interface PolyhedronOptions { normals? }`
- **说明**: Normal choice for a polyhedron: one normal per face, or the sphere normal per vertex.

| 成员 | 必填 | 类型 |
|---|---|---|
| `normals` | 否 | `'flat' \| 'smooth'` |

### prepareMeshData

- **类型**: `function`
- **签名**: `(payload: MeshPayloadIn, sourceKey: string) => Result<PreparedMeshData, MeshBinEncodeError>`
- **说明**: Canonical mesh validation shared by file encoding and runtime preparation.

### prepareStaticMeshVertexStreams

- **类型**: `function`
- **签名**: `(vertices: Float32Array, sourceLayout: VertexLayoutProjection) => { readonly layout: VertexLayoutProjection; readonly ranges: readonly MeshVertexStreamRange[]; pack(slot?: number, output?: Uint32Arra…`
- **说明**: Project and pack canonical rigid rows, with deferred allocation for residency reuse.

### PrimitiveMeshKind

- **类型**: `type`
- **签名**: `type PrimitiveMeshKind = | 'cube' | 'triangle' | 'quad' | 'sphere' | 'cylinder' | 'nine-slice-quad'`

### PROCEDURAL_FLOATS_PER_VERTEX

- **类型**: `const`
- **签名**: `12`
- **说明**: Floats per vertex emitted by the factories' final MeshAsset `vertices` Float32Array buffer: position(3) + normal(3) + uv(2) + tangent(4) = 12.

### ProfileSweepOptions

- **类型**: `interface`
- **签名**: `interface ProfileSweepOptions { capped?; closed?; up? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `capped` | 否 | `boolean` |
| `closed` | 否 | `boolean` |
| `up` | 否 | `Vec3Point` |

### projectStaticMeshVertexStreams

- **类型**: `function`
- **签名**: `(sourceLayout: VertexLayoutProjection, count: number) => { readonly layout: VertexLayoutProjection; readonly ranges: readonly MeshVertexStreamRange[]; } | undefined`
- **说明**: Position, tangent basis, UV and color ranges share the same word count as canonical rows.

### ReadonlyMeshAttributeWindow

- **类型**: `interface`
- **签名**: `interface ReadonlyMeshAttributeWindow { data; offset; stride; components; count }`
- **说明**: A numeric window, resolved once outside a CPU loop.

| 成员 | 必填 | 类型 |
|---|---|---|
| `data` | 是 | `ArrayLike<number>` |
| `offset` | 是 | `number` |
| `stride` | 是 | `number` |
| `components` | 是 | `number` |
| `count` | 是 | `number` |

### sampleMeshDistanceField

- **类型**: `function`
- **签名**: `(field: MeshDistanceField, p: FieldVec3) => number | null`
- **说明**: Trilinear local-space distance under the published sign policy; null means outside the volume.

### Shape2d

- **类型**: `type`
- **签名**: `type Shape2d = | { readonly kind: 'circle'; readonly radius: number; readonly resolution?: number } | { readonly kind: 'circular-sector'; readonly radius: number; readonly angle: number; readonly res…`

### Shape2dBounds

- **类型**: `type`
- **签名**: `type Shape2dBounds = { readonly aabb: box2.Box2; readonly circle: circle2.Circle2; }`

### Shape2dMeshOptions

- **类型**: `type`
- **签名**: `type Shape2dMeshOptions = { readonly uv?: { readonly kind: 'circular-mask'; readonly angle: number }; }`

### Shape2dPose

- **类型**: `type`
- **签名**: `type Shape2dPose = { readonly translation?: Vec2; readonly rotation?: number; }`

### SKIN_VERTEX_ATTRIBUTE_MAP

- **类型**: `const`
- **签名**: `VertexAttributeMap`
- **说明**: Canonical six-attribute map for skinned interleaved meshes.

### skinWeightDenominator

- **类型**: `function`
- **签名**: `(data: VertexAttributeArray) => 1 | 255 | 65535`

### softBodyAssetContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<SoftBodyAsset, "soft-body">`

### StagingMeshBuilder

- **类型**: `interface`
- **签名**: `interface StagingMeshBuilder { backend; disposed; allocateVertices; allocateIndices; addSubmesh; build; dispose }`
- **说明**: Zero-copy staging MeshBuilder over `@forgeax/modeling-kernel` returning a ForgeaX MeshAsset.

| 成员 | 必填 | 类型 |
|---|---|---|
| `backend` | 是 | `'rust' \| 'ts'` |
| `disposed` | 是 | `boolean` |
| `allocateVertices` | 是 | `(count: number) => Result<AllocatedVertexViews, AssetError>` |
| `allocateIndices` | 是 | `(count: number) => Result<AllocatedIndexView, AssetError>` |
| `addSubmesh` | 是 | `(submesh: MeshBuilderSubmesh) => Result<void, AssetError>` |
| `build` | 是 | `(options?: StagingMeshBuildOptions) => Result<MeshAsset, AssetError>` |
| `dispose` | 是 | `() => void` |

### StagingMeshBuilderOptions

- **类型**: `interface`
- **签名**: `interface StagingMeshBuilderOptions { layout; materialSlots?; vertexCapacity?; indexCapacity?; backend? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `layout` | 是 | `readonly (KernelAttributeKey \| VertexLayoutDeclaration)[]` |
| `materialSlots` | 否 | `readonly MeshMaterialSlot[]` |
| `vertexCapacity` | 否 | `number` |
| `indexCapacity` | 否 | `number` |
| `backend` | 否 | `KernelBackendPolicy` |

### StagingMeshBuildOptions

- **类型**: `interface`
- **签名**: `interface StagingMeshBuildOptions { attributeStorage?; dispose? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attributeStorage` | 否 | `'interleaved' \| 'channels'` |
| `dispose` | 否 | `boolean` |

### staticMeshVertexStreamsMatchRows

- **类型**: `function`
- **签名**: `(split: Float32Array, rows: Float32Array, layout: VertexLayoutProjection) => boolean`
- **说明**: Compare the two physical orders in place, preserving packed integer and float bits.

### TeapotMeshAsset

- **类型**: `type`
- **签名**: `type TeapotMeshAsset = MeshAsset & { readonly provenance: TeapotProvenance }`

### TeapotProvenance

- **类型**: `interface`
- **签名**: `interface TeapotProvenance { source; commit; path; license }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `source` | 是 | `'three.js'` |
| `commit` | 是 | `'ad005397bbd15b0a9fcd5159c782eba56e1cba2a'` |
| `path` | 是 | `'examples/jsm/geometries/TeapotGeometry.js'` |
| `license` | 是 | `'MIT'` |

### UnpackedMeshBin

- **类型**: `interface`
- **签名**: `interface UnpackedMeshBin { version; projection; vertices; attributes; attributeStorage?; indices?; submeshes; cardLayout?, … (+7) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `MeshBinHeader['version']` |
| `projection` | 是 | `VertexLayoutProjection` |
| `vertices` | 是 | `Float32Array` |
| `attributes` | 是 | `VertexAttributeMap` |
| `attributeStorage` | 否 | `'interleaved' \| 'static-streams'` |
| `indices` | 否 | `Uint16Array \| Uint32Array` |
| `submeshes` | 是 | `ReadonlyArray<Record<string, unknown>>` |
| `cardLayout` | 否 | `MeshCardLayout` |
| `collision` | 否 | `unknown` |
| `materialSlots` | 是 | `readonly { readonly slotName: string; readonly sourceKey?: string; readonly defaultMaterialRef?: nu…` |
| `aabb` | 否 | `Float32Array` |
| `morphTargets` | 否 | `ReadonlyArray<Record<string, Float32Array>>` |
| `morphWeights` | 否 | `Float32Array` |
| `lods` | 否 | `readonly MeshBinLod[]` |
| `lodHysteresis` | 否 | `number` |

### unpackInterleavedVertexAttributes

- **类型**: `function`
- **签名**: `(vertices: Float32Array, projection: VertexLayoutProjection) => VertexAttributeMap | undefined`
- **说明**: Copy canonical interleaved bytes to owned attributes; callers validate semantic values.

### unpackMeshBin

- **类型**: `function`
- **签名**: `(bytes: Uint8Array, sourceKey?: string, storage?: "channels" | "interleaved") => Result<UnpackedMeshBin, MeshBinAssetError>`

### validateMeshCardLayout

- **类型**: `function`
- **签名**: `(layout: MeshCardLayout) => Result<void, AssetError>`

### validateMeshCollisionAttachment

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, value: unknown) => Result<MeshCollision, AssetError>`
- **说明**: Binary/JSON admission refuses stale products rather than silently rebuilding them.

### validateMeshDistanceField

- **类型**: `function`
- **签名**: `(field: MeshDistanceField) => Result<void, DistanceFieldError>`
- **说明**: Structural admission is shared by decoded artifacts and direct query snapshots.

### validateMeshDistanceFieldAttachment

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, descriptor: unknown, field: MeshDistanceField) => Promise<Result<void, DistanceFieldError>>`

### Vec2

- **类型**: `type`
- **签名**: `type Vec2 = readonly [number, number]`

### Vec2Point

- **类型**: `interface`
- **签名**: `interface Vec2Point { x; y }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `x` | 是 | `number` |
| `y` | 是 | `number` |

### Vec3Point

- **类型**: `type`
- **签名**: `type Vec3Point = readonly [number, number, number]`

### VertexAttributePackDetail

- **类型**: `type`
- **签名**: `type VertexAttributePackDetail = | { readonly field: 'tangentFrame'; readonly reason: 'attribute-conflict'; readonly actualKeys: readonly string[]; } | { readonly field: 'vertexCount'; readonly reaso…`
- **说明**: Lossless detail for one rejected canonical vertex attribute pack.

### VertexAttributePackError

- **类型**: `class`
- **签名**: `class VertexAttributePackError`

### vertexLayoutHasColor

- **类型**: `function`
- **签名**: `(projection: VertexLayoutProjection) => boolean`

### VertexLayoutProjection

- **类型**: `interface`
- **签名**: `interface VertexLayoutProjection { schemaVersion; streams?; attributes; mask; arrayStride; digest }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `1` |
| `streams` | 否 | `readonly VertexStreamProjection[]` |
| `attributes` | 是 | `readonly VertexLayoutProjectionAttribute[]` |
| `mask` | 是 | `number` |
| `arrayStride` | 是 | `number` |
| `digest` | 是 | `string` |

### VertexLayoutProjectionAttribute

- **类型**: `interface`
- **签名**: `interface VertexLayoutProjectionAttribute { key; shaderLocation; offset; format; byteLength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `key` | 是 | `AttributeKey` |
| `shaderLocation` | 是 | `number` |
| `offset` | 是 | `number` |
| `format` | 是 | `AttributeFormat` |
| `byteLength` | 是 | `number` |

### VertexLayoutProjectionMaskError

- **类型**: `interface`
- **签名**: `interface VertexLayoutProjectionMaskError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `'vertex-layout-mask-invalid'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly mask: number; readonly knownMask: number; readonly unknownMask: number; readonly reason:…` |

### VisibilityDistanceFieldOptions

- **类型**: `interface`
- **签名**: `interface VisibilityDistanceFieldOptions { voxelSize; triangleSidedness; closestPointBudget?; signRayBudget? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `voxelSize` | 是 | `number` |
| `triangleSidedness` | 是 | `ArrayLike<number>` |
| `closestPointBudget` | 否 | `number` |
| `signRayBudget` | 否 | `number` |

### visibilityDistanceFieldSourceDigest

- **类型**: `function`
- **签名**: `(meshDigest: string, flags: Uint8Array) => Promise<string>`
- **说明**: Same canonical geometry and sidedness identity at cook and asset admission.

### visitStaticMeshWordSpans

- **类型**: `function`
- **签名**: `(layout: VertexLayoutProjection, count: number, visit: (from: number, to: number, width: number, streamStride: number, slot: number) => boolean) => boolean`
- **说明**: Visit corresponding word spans in split storage and canonical rows.

### visitVertexUvAliases

- **类型**: `function`
- **签名**: `(projection: VertexLayoutProjection, setCount: number, visit: (key: AttributeKey, location: number, stream: number, offset: number) => void) => void`
- **说明**: Visit only shader UV inputs supplied by aliasing bytes in an existing physical stream.

### withMeshAabb

- **类型**: `function`
- **签名**: `(asset: TypesMeshAsset) => TypesMeshAsset`

### withVertexColor

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, rgbaLinear: readonly [number, number, number, number]) => Result<MeshAsset, AssetError>`
- **说明**: Return a copy of `mesh` whose every vertex carries one constant linear RGBA `color`.

### withVertexColors

- **类型**: `function`
- **签名**: `(mesh: MeshAsset, colors: ArrayLike<number>, options?: WithVertexColorsOptions) => Result<MeshAsset, AssetError>`
- **说明**: Return a copy of `mesh` with per-vertex colours, the equivalent of Three's `geometry.setAttribute('color', ...)` + `vertexColors`.

### WithVertexColorsOptions

- **类型**: `interface`
- **签名**: `interface WithVertexColorsOptions { space? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `space` | 否 | `'linear' \| 'srgb'` |

### writeNormalPlaneTangent

- **类型**: `function`
- **签名**: `(out: Float32Array, offset: number, nx: number, ny: number, nz: number) => boolean`
- **说明**: Write a finite unit tangent in the normal plane; leave output unchanged on failure.
