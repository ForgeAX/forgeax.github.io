# @forgeax/engine/modeling/poly

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 51 个导出

Editable n-gon mesh modeling kernel for ForgeaX: selectors, topology operators and exact export to MeshAsset.

```ts
import { ... } from '@forgeax/engine/modeling/poly';
```

## 导出符号

### captureModels

- **类型**: `const`
- **签名**: `<T>(body: () => T | Promise<T>, options?: BaseCaptureOptions) => Promise<Result<{ readonly value: T; readonly sessions: readonly BaseModel[]; readonly rigs: readonly Rig[]; }, BaseModelingError>>`

### CaptureOptions

- **类型**: `type`
- **签名**: `type CaptureOptions = BaseCaptureOptions`

### composeSurface

- **类型**: `const`
- **签名**: `<T>(body: (surface: BaseSurfaceSession) => T) => Result<T, BaseModelingError>`

### CurveSpec

- **类型**: `type`
- **签名**: `type CurveSpec = BaseCurveSpec`

### decodeSnapshot

- **类型**: `const`
- **签名**: `(bytes: Uint8Array) => Result<EditMesh, BaseModelingError>`

### Drawing

- **类型**: `type`
- **签名**: `type Drawing = BaseDrawing`

### DRAWING_ROLES

- **类型**: `const`
- **签名**: `readonly DrawingRole[]`

### EDGE_KIND

- **类型**: `const`
- **签名**: `{ readonly boundary: 1; readonly seam: 2; readonly hard: 4; readonly crease: 8; readonly smooth: 16; }`

### edgeKinds

- **类型**: `const`
- **签名**: `(mesh: EditMesh, normals: BaseNormalMode) => Uint8Array`

### edgeSel

- **类型**: `const`
- **签名**: `{ all(): BaseEdgeSelector; dihedral(compare: ">" | "<", degrees: number): BaseEdgeSelector; meshBoundary(): BaseEdgeSelector; parallel(axis: Axis, degrees?: number): BaseEdgeSelector; perpendicular(a…`

### EdgeSelector

- **类型**: `type`
- **签名**: `type EdgeSelector = BaseEdgeSelector`

### encodeSnapshot

- **类型**: `const`
- **签名**: `(source: EditMesh) => Uint8Array`

### exportMesh

- **类型**: `const`
- **签名**: `(mesh: EditMesh, options?: BaseExportOptions) => Result<BaseExportResult, BaseModelingError>`

### ExportOptions

- **类型**: `type`
- **签名**: `type ExportOptions = BaseExportOptions`

### ExportReport

- **类型**: `type`
- **签名**: `type ExportReport = BaseExportReport`

### ExportResult

- **类型**: `type`
- **签名**: `type ExportResult = BaseExportResult`

### faceSel

- **类型**: `const`
- **签名**: `{ all(): BaseFaceSelector; tag(name: string): BaseFaceSelector; createdBy(label: string, role?: string): BaseFaceSelector; material(slot: string): BaseFaceSelector; mirrored(): BaseFaceSelector; role…`

### FaceSelector

- **类型**: `type`
- **签名**: `type FaceSelector = BaseFaceSelector`

### FXEM_VERSION

- **类型**: `const`
- **签名**: `1`

### getLoadedModelingKernelTier

- **类型**: `value`
- **签名**: `any`

### initModelingKernelPolyWasm

- **类型**: `value`
- **签名**: `any`

### initModelingKernelPolyWasmSync

- **类型**: `value`
- **签名**: `any`

### loadModelingKernelPoly

- **类型**: `value`
- **签名**: `any`

### mipChain

- **类型**: `const`
- **签名**: `(texture: TextureAsset, options: MipChainOptions) => Result<MipChain, BaseModelingError>`

### model

- **类型**: `const`
- **签名**: `(options?: BaseModelOptions) => BaseModel`

### Model

- **类型**: `type`
- **签名**: `type Model = BaseModel`

### MODELING_ERROR_HINTS

- **类型**: `const`
- **签名**: `Readonly<Record<BaseModelingErrorCode, string>>`

### ModelingError

- **类型**: `const`
- **签名**: `typeof BaseModelingError`

### ModelingErrorCode

- **类型**: `type`
- **签名**: `type ModelingErrorCode = BaseModelingErrorCode`

### ModelingErrorDetail

- **类型**: `type`
- **签名**: `type ModelingErrorDetail = BaseModelingErrorDetail`

### ModelingKernelPolyWasmExports

- **类型**: `value`
- **签名**: `any`

### modelingKernelPolyWasmUrl

- **类型**: `value`
- **签名**: `any`

### ModelingKernelWasmTier

- **类型**: `value`
- **签名**: `any`

### ModelOptions

- **类型**: `type`
- **签名**: `type ModelOptions = BaseModelOptions`

### normalFromHeight

- **类型**: `const`
- **签名**: `(width: number, height: number, heightAt: (x: number, y: number) => number, strength: number, options?: Pick<TextureOptions, "mips">) => Result<TextureAsset, BaseModelingError>`

### NormalMode

- **类型**: `type`
- **签名**: `type NormalMode = BaseNormalMode`

### PbrTextureAssets

- **类型**: `type`
- **签名**: `type PbrTextureAssets = BasePbrTextureAssets`

### proceduralMaterials

- **类型**: `const`
- **签名**: `{ carPaint: (o: CarPaintOptions) => Result<StandardMaterialOptions, BaseModelingError>; carbonFiber: (o: CarbonFiberOptions) => Result<StandardMaterialOptions, BaseModelingError>; metal: (o: MetalOpt…`

### resolveCurveSpec

- **类型**: `const`
- **签名**: `(spec: BaseCurveSpec, options?: { readonly closed?: boolean; readonly tolerance?: number; }) => Result<BaseResolvedCurve, BaseModelingError>`

### ResolvedCurve

- **类型**: `type`
- **签名**: `type ResolvedCurve = BaseResolvedCurve`

### ResolvedDrawing

- **类型**: `type`
- **签名**: `type ResolvedDrawing = BaseResolvedDrawing`

### resolveDrawing

- **类型**: `const`
- **签名**: `(d: BaseDrawing) => Result<BaseResolvedDrawing, BaseModelingError>`

### sel

- **类型**: `const`
- **签名**: `{ edges: { all(): BaseEdgeSelector; dihedral(compare: ">" | "<", degrees: number): BaseEdgeSelector; meshBoundary(): BaseEdgeSelector; parallel(axis: Axis, degrees?: number): BaseEdgeSelector; perpen…`

### Selector

- **类型**: `type`
- **签名**: `type Selector = BaseSelector<D>`

### SourceSite

- **类型**: `type`
- **签名**: `type SourceSite = BaseSourceSite`

### SurfaceImage

- **类型**: `type`
- **签名**: `type SurfaceImage = BaseSurfaceImage`

### SurfaceSession

- **类型**: `type`
- **签名**: `type SurfaceSession = BaseSurfaceSession`

### SurfaceStack

- **类型**: `type`
- **签名**: `type SurfaceStack = BaseSurfaceStack`

### SurfaceTextures

- **类型**: `type`
- **签名**: `type SurfaceTextures = BaseSurfaceTextures`

### unloadModelingKernelWasm

- **类型**: `value`
- **签名**: `any`

### VertSelector

- **类型**: `type`
- **签名**: `type VertSelector = BaseVertSelector`
