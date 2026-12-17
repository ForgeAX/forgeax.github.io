# @forgeax/engine/modeling/poly

> ForgeAX Engine 0.7.1 · Tier: `game` · 51 exports

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/poly';
```

## Exports

### captureModels

- **Kind**: `const`
- **Signature**: `<T>(body: () => T | Promise<T>, options?: BaseCaptureOptions) => Promise<Result<{ readonly value: T; readonly sessions: readonly BaseModel[]; readonly rigs: readonly Rig[]; }, BaseModelingError>>`

### CaptureOptions

- **Kind**: `type`
- **Signature**: `type CaptureOptions = BaseCaptureOptions`

### composeSurface

- **Kind**: `const`
- **Signature**: `<T>(body: (surface: BaseSurfaceSession) => T) => Result<T, BaseModelingError>`

### CurveSpec

- **Kind**: `type`
- **Signature**: `type CurveSpec = BaseCurveSpec`

### decodeSnapshot

- **Kind**: `const`
- **Signature**: `(bytes: Uint8Array) => Result<EditMesh, BaseModelingError>`

### Drawing

- **Kind**: `type`
- **Signature**: `type Drawing = BaseDrawing`

### DRAWING_ROLES

- **Kind**: `const`
- **Signature**: `readonly DrawingRole[]`

### EDGE_KIND

- **Kind**: `const`
- **Signature**: `{ readonly boundary: 1; readonly seam: 2; readonly hard: 4; readonly crease: 8; readonly smooth: 16; }`

### edgeKinds

- **Kind**: `const`
- **Signature**: `(mesh: EditMesh, normals: BaseNormalMode) => Uint8Array`

### edgeSel

- **Kind**: `const`
- **Signature**: `{ all(): BaseEdgeSelector; dihedral(compare: ">" | "<", degrees: number): BaseEdgeSelector; meshBoundary(): BaseEdgeSelector; parallel(axis: Axis, degrees?: number): BaseEdgeSelector; perpendicular(a…`

### EdgeSelector

- **Kind**: `type`
- **Signature**: `type EdgeSelector = BaseEdgeSelector`

### encodeSnapshot

- **Kind**: `const`
- **Signature**: `(source: EditMesh) => Uint8Array`

### exportMesh

- **Kind**: `const`
- **Signature**: `(mesh: EditMesh, options?: BaseExportOptions) => Result<BaseExportResult, BaseModelingError>`

### ExportOptions

- **Kind**: `type`
- **Signature**: `type ExportOptions = BaseExportOptions`

### ExportReport

- **Kind**: `type`
- **Signature**: `type ExportReport = BaseExportReport`

### ExportResult

- **Kind**: `type`
- **Signature**: `type ExportResult = BaseExportResult`

### faceSel

- **Kind**: `const`
- **Signature**: `{ all(): BaseFaceSelector; tag(name: string): BaseFaceSelector; createdBy(label: string, role?: string): BaseFaceSelector; material(slot: string): BaseFaceSelector; mirrored(): BaseFaceSelector; role…`

### FaceSelector

- **Kind**: `type`
- **Signature**: `type FaceSelector = BaseFaceSelector`

### FXEM_VERSION

- **Kind**: `const`
- **Signature**: `1`

### getLoadedModelingKernelTier

- **Kind**: `value`
- **Signature**: `any`

### initModelingKernelPolyWasm

- **Kind**: `value`
- **Signature**: `any`

### initModelingKernelPolyWasmSync

- **Kind**: `value`
- **Signature**: `any`

### loadModelingKernelPoly

- **Kind**: `value`
- **Signature**: `any`

### mipChain

- **Kind**: `const`
- **Signature**: `(texture: TextureAsset, options: MipChainOptions) => Result<MipChain, BaseModelingError>`

### model

- **Kind**: `const`
- **Signature**: `(options?: BaseModelOptions) => BaseModel`

### Model

- **Kind**: `type`
- **Signature**: `type Model = BaseModel`

### MODELING_ERROR_HINTS

- **Kind**: `const`
- **Signature**: `Readonly<Record<BaseModelingErrorCode, string>>`

### ModelingError

- **Kind**: `const`
- **Signature**: `typeof BaseModelingError`

### ModelingErrorCode

- **Kind**: `type`
- **Signature**: `type ModelingErrorCode = BaseModelingErrorCode`

### ModelingErrorDetail

- **Kind**: `type`
- **Signature**: `type ModelingErrorDetail = BaseModelingErrorDetail`

### ModelingKernelPolyWasmExports

- **Kind**: `value`
- **Signature**: `any`

### modelingKernelPolyWasmUrl

- **Kind**: `value`
- **Signature**: `any`

### ModelingKernelWasmTier

- **Kind**: `value`
- **Signature**: `any`

### ModelOptions

- **Kind**: `type`
- **Signature**: `type ModelOptions = BaseModelOptions`

### normalFromHeight

- **Kind**: `const`
- **Signature**: `(width: number, height: number, heightAt: (x: number, y: number) => number, strength: number, options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, BaseModelingError>`

### NormalMode

- **Kind**: `type`
- **Signature**: `type NormalMode = BaseNormalMode`

### PbrTextureAssets

- **Kind**: `type`
- **Signature**: `type PbrTextureAssets = BasePbrTextureAssets`

### proceduralMaterials

- **Kind**: `const`
- **Signature**: `{ carPaint: (o: CarPaintOptions) => Result<StandardMaterialOptions, BaseModelingError>; carbonFiber: (o: CarbonFiberOptions) => Result<StandardMaterialOptions, BaseModelingError>; metal: (o: MetalOpt…`

### resolveCurveSpec

- **Kind**: `const`
- **Signature**: `(spec: BaseCurveSpec, options?: { readonly closed?: boolean; readonly tolerance?: number; }) => Result<BaseResolvedCurve, BaseModelingError>`

### ResolvedCurve

- **Kind**: `type`
- **Signature**: `type ResolvedCurve = BaseResolvedCurve`

### ResolvedDrawing

- **Kind**: `type`
- **Signature**: `type ResolvedDrawing = BaseResolvedDrawing`

### resolveDrawing

- **Kind**: `const`
- **Signature**: `(d: BaseDrawing) => Result<BaseResolvedDrawing, BaseModelingError>`

### sel

- **Kind**: `const`
- **Signature**: `{ edges: { all(): BaseEdgeSelector; dihedral(compare: ">" | "<", degrees: number): BaseEdgeSelector; meshBoundary(): BaseEdgeSelector; parallel(axis: Axis, degrees?: number): BaseEdgeSelector; perpen…`

### Selector

- **Kind**: `type`
- **Signature**: `type Selector = BaseSelector<D>`

### SourceSite

- **Kind**: `type`
- **Signature**: `type SourceSite = BaseSourceSite`

### SurfaceImage

- **Kind**: `type`
- **Signature**: `type SurfaceImage = BaseSurfaceImage`

### SurfaceSession

- **Kind**: `type`
- **Signature**: `type SurfaceSession = BaseSurfaceSession`

### SurfaceStack

- **Kind**: `type`
- **Signature**: `type SurfaceStack = BaseSurfaceStack`

### SurfaceTextures

- **Kind**: `type`
- **Signature**: `type SurfaceTextures = BaseSurfaceTextures`

### unloadModelingKernelWasm

- **Kind**: `value`
- **Signature**: `any`

### VertSelector

- **Kind**: `type`
- **Signature**: `type VertSelector = BaseVertSelector`
