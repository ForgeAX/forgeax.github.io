# @forgeax/engine/three

> ForgeAX Engine 0.7.1 · 层级：`compat` · 共 270 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three';
```

## 导出符号

### AmbientLightNode

- **类型**: `value`
- **签名**: `any`

### AnalyticLightNode

- **类型**: `value`
- **签名**: `any`

### AnimationClip

- **类型**: `const`
- **签名**: `any`
- **说明**: r187 only reads target names; legacy vertex arrays are not required.

### AONode

- **类型**: `value`
- **签名**: `any`

### ArrayElementNode

- **类型**: `value`
- **签名**: `any`

### ArrayNode

- **类型**: `value`
- **签名**: `any`

### AssignNode

- **类型**: `const`
- **签名**: `any`

### AtomicFunctionNode

- **类型**: `value`
- **签名**: `any`

### AttributeNode

- **类型**: `const`
- **签名**: `{ new (name: string, nodeType?: string | null): AttributeNode; readonly type: string; readonly prototype: AttributeNode; }`

### BarrierNode

- **类型**: `value`
- **签名**: `any`

### BasicEnvironmentNode

- **类型**: `value`
- **签名**: `any`

### BasicLightMapNode

- **类型**: `value`
- **签名**: `any`

### BasicNodeLibrary

- **类型**: `const`
- **签名**: `NodeConstructor<any, BasicNodeLibrary, []>`
- **说明**: No matching CPU conversion returns null in r187.

### BitcastNode

- **类型**: `value`
- **签名**: `any`

### BitcountNode

- **类型**: `value`
- **签名**: `any`

### BlendMode

- **类型**: `value`
- **签名**: `any`

### BufferAttributeNode

- **类型**: `value`
- **签名**: `any`

### BufferNode

- **类型**: `value`
- **签名**: `any`

### BuiltinNode

- **类型**: `value`
- **签名**: `any`

### BumpMapNode

- **类型**: `value`
- **签名**: `any`

### BundleGroup

- **类型**: `value`
- **签名**: `any`

### BypassNode

- **类型**: `value`
- **签名**: `any`

### CanvasTarget

- **类型**: `value`
- **签名**: `any`

### ClippingGroup

- **类型**: `value`
- **签名**: `any`

### ClippingNode

- **类型**: `value`
- **签名**: `any`

### CodeNode

- **类型**: `const`
- **签名**: `any`

### CodeNodeInclude

- **类型**: `value`
- **签名**: `any`

### ColorSpaceNode

- **类型**: `value`
- **签名**: `any`

### ComputeBuiltinNode

- **类型**: `value`
- **签名**: `any`

### ComputeNode

- **类型**: `const`
- **签名**: `{ new (computeNode: Node, workgroupSize: number[]): ComputeNode; readonly prototype: ComputeNode; }`

### ConditionalNode

- **类型**: `value`
- **签名**: `any`

### ConstNode

- **类型**: `value`
- **签名**: `any`

### ContextNode

- **类型**: `value`
- **签名**: `any`

### ConvertNode

- **类型**: `value`
- **签名**: `any`

### createThreeSceneSource

- **类型**: `function`
- **签名**: `(renderer: KernelStandardSceneRenderer, options?: ThreeSceneSourceOptions) => Result<ThreeSceneSource, KernelError>`

### CubeCamera

- **类型**: `class`
- **签名**: `class CubeCamera { update() }`

### CubeMapNode

- **类型**: `value`
- **签名**: `any`

### CubeRenderTarget

- **类型**: `value`
- **签名**: `any`

### CubeTextureNode

- **类型**: `value`
- **签名**: `any`

### DebugNode

- **类型**: `value`
- **签名**: `any`

### defaultBuildStages

- **类型**: `value`
- **签名**: `any`

### defaultShaderStages

- **类型**: `value`
- **签名**: `any`

### DirectCompatibilityIssue

- **类型**: `interface`
- **签名**: `interface DirectCompatibilityIssue { key; severity; subsystem; code; detail; count; sampleOwners }`

### DirectCompatibilityReport

- **类型**: `interface`
- **签名**: `interface DirectCompatibilityReport { totalIssueBuckets; totalOccurrences; droppedBuckets; degradedBuckets; approximatedBuckets; truncated; issues }`

### DirectCompatibilitySeverity

- **类型**: `type`
- **签名**: `type DirectCompatibilitySeverity = 'dropped' | 'degraded' | 'approximated'`

### DirectCompatibilitySubsystem

- **类型**: `type`
- **签名**: `type DirectCompatibilitySubsystem = | 'tsl-material' | 'tsl-post' | 'glsl' | 'material-prop' | 'geometry' | 'texture' | 'light' | 'scene'`

### DirectionalLightNode

- **类型**: `value`
- **签名**: `any`

### DirectKernelInspectResult

- **类型**: `interface`
- **签名**: `interface DirectKernelInspectResult { mode; state; supportsScene4Bgl; renderer; graph; lastSync; compatibility }`

### EnvironmentNode

- **类型**: `value`
- **签名**: `any`

### EventNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, EventNode, [eventType: any, callback: (frame: NodeFrame) => void]>`

### EventNodeType

- **类型**: `type`
- **签名**: `type EventNodeType = | typeof UpstreamEventNode.OBJECT | typeof UpstreamEventNode.MATERIAL | typeof UpstreamEventNode.FRAME | typeof UpstreamEventNode.AFTER_OBJECT | typeof UpstreamEventNode.BEFORE_O…`

### ExpressionNode

- **类型**: `value`
- **签名**: `any`

### FlipNode

- **类型**: `value`
- **签名**: `any`

### FrontFacingNode

- **类型**: `value`
- **签名**: `any`

### FunctionCallNode

- **类型**: `value`
- **签名**: `any`

### FunctionNode

- **类型**: `const`
- **签名**: `{ new <P extends FunctionNodeArguments = FunctionNodeArguments>(code?: string, includes?: CodeNodeInclude[], language?: string): FunctionNode<P>; readonly type: string; readonly prototype: FunctionNo…`

### FunctionOverloadingNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, FunctionOverloadingNode, [functionNodes?: unknown[] | undefined, ...parametersNodes: Node[]]>`

### GLSLNodeParser

- **类型**: `const`
- **签名**: `NodeConstructor<any, GLSLNodeParser, []>`
- **说明**: Parsed inputs have the same real fields as the public CPU input descriptor.

### HemisphereLightNode

- **类型**: `value`
- **签名**: `any`

### IESSpotLight

- **类型**: `value`
- **签名**: `any`

### IESSpotLightNode

- **类型**: `value`
- **签名**: `any`

### IndexNode

- **类型**: `value`
- **签名**: `any`

### IndexNodeScope

- **类型**: `value`
- **签名**: `any`

### IndirectStorageBufferAttribute

- **类型**: `const`
- **签名**: `any`

### InputNode

- **类型**: `value`
- **签名**: `any`

### InspectorBase

- **类型**: `value`
- **签名**: `any`

### InspectorBaseEventMap

- **类型**: `value`
- **签名**: `any`

### InspectorNode

- **类型**: `value`
- **签名**: `any`

### IrradianceNode

- **类型**: `value`
- **签名**: `any`

### IsolateNode

- **类型**: `value`
- **签名**: `any`

### JoinNode

- **类型**: `const`
- **签名**: `{ new <TNodeType = unknown>(nodes?: Node[], nodeType?: string | null): JoinNode<TNodeType>; readonly type: "JoinNode"; readonly prototype: JoinNode; }`

### Lighting

- **类型**: `const`
- **签名**: `NodeConstructor<any, Lighting, []>`
- **说明**: r187 accepts Scene/Group and returns a default node for other objects.

### LightingContext

- **类型**: `value`
- **签名**: `any`

### LightingContextNode

- **类型**: `value`
- **签名**: `any`

### LightingModel

- **类型**: `value`
- **签名**: `any`

### LightingModelDirectInput

- **类型**: `value`
- **签名**: `any`

### LightingModelDirectRectAreaInput

- **类型**: `value`
- **签名**: `any`

### LightingModelReflectedLight

- **类型**: `value`
- **签名**: `any`

### LightingNode

- **类型**: `value`
- **签名**: `any`

### LightProbeNode

- **类型**: `value`
- **签名**: `any`

### LightsNode

- **类型**: `value`
- **签名**: `any`

### Line2NodeMaterial

- **类型**: `value`
- **签名**: `any`

### Line2NodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### LineBasicNodeMaterial

- **类型**: `value`
- **签名**: `any`

### LineBasicNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### LineDashedNodeMaterial

- **类型**: `value`
- **签名**: `any`

### LineDashedNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### LoopNode

- **类型**: `value`
- **签名**: `any`

### markStaticDirty

- **类型**: `function`
- **签名**: `(target: Object3D | Material) => void`
- **说明**: Marks a previously frozen static `Object3D` subtree or `Material` dirty so the next frame resyncs it once and automatically re-enters static retained state.

### MaterialNode

- **类型**: `value`
- **签名**: `any`

### MaterialNodeScope

- **类型**: `value`
- **签名**: `any`

### MaterialReferenceNode

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new <T extends string>(property: string, inputType: T, material?: Material | null): MaterialReferenceNode<T>; new (property: string, inputType: string, material?: Material …`

### MathNode

- **类型**: `value`
- **签名**: `any`

### MaxMipLevelNode

- **类型**: `value`
- **签名**: `any`

### MemberNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, MemberNode, [structNode: Node, property: string]>`

### MeshBasicNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshBasicNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshLambertNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshLambertNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshMatcapNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshMatcapNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshNormalNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshNormalNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshPhongNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshPhongNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshPhysicalNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshPhysicalNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshSSSNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshSSSNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshStandardNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshStandardNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### MeshToonNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshToonNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### ModelNode

- **类型**: `value`
- **签名**: `any`

### MRTNode

- **类型**: `value`
- **签名**: `any`

### Node

- **类型**: `value`
- **签名**: `any`

### NodeAccess

- **类型**: `value`
- **签名**: `any`

### NodeAttribute

- **类型**: `value`
- **签名**: `any`

### NodeCache

- **类型**: `value`
- **签名**: `any`

### NodeCode

- **类型**: `value`
- **签名**: `any`

### NodeError

- **类型**: `value`
- **签名**: `any`

### NodeFrame

- **类型**: `const`
- **签名**: `{ new (): NodeFrame; readonly prototype: NodeFrame; }`

### NodeFunctionInput

- **类型**: `const`
- **签名**: `{ new (type: string, name: string, count?: number | null, qualifier?: string, isConst?: boolean): NodeFunctionInput; readonly isNodeFunctionInput: true; }`
- **说明**: Actual r187 fields and nullable array count omitted by the pinned declarations.

### NodeJSONInputData

- **类型**: `value`
- **签名**: `any`

### NodeJSONIntermediateOutputData

- **类型**: `value`
- **签名**: `any`

### NodeLoader

- **类型**: `class`
- **签名**: `class NodeLoader { restoreIdentity(), hydrate(), parseNodes(), parse() }`
- **说明**: r187 Node.uuid is getter-only; restore its existing backing field during hydration.

### NodeMaterial

- **类型**: `value`
- **签名**: `any`

### NodeMaterialInstance

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new <T extends NodeMaterial>(material: T): NodeMaterialInstance<T>; new (material: NodeMaterial): NodeMaterialInstance; readonly prototype: NodeMaterialInstance; }`
- **说明**: Instances copy model data; shader methods stay on the shared definition.

### NodeMaterialLoader

- **类型**: `class`
- **签名**: `class NodeMaterialLoader { parse() }`

### NodeMaterialObserver

- **类型**: `const`
- **签名**: `NodeConstructor<any, NodeMaterialObserver, [context: any]>`

### NodeMaterialObserverContext

- **类型**: `interface`
- **签名**: `interface NodeMaterialObserverContext { material; object; context }`
- **说明**: The CPU constructor/containsNode path only reads these authored facts.

### NodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### NodeObjectLoader

- **类型**: `class`
- **签名**: `class NodeObjectLoader { parseMaterials(), parseNodes() }`
- **说明**: ObjectLoader still owns scene, geometry, texture and material hydration.

### NodeShaderStage

- **类型**: `value`
- **签名**: `any`

### NodeType

- **类型**: `value`
- **签名**: `any`

### NodeUniform

- **类型**: `value`
- **签名**: `any`

### NodeUpdateType

- **类型**: `value`
- **签名**: `any`

### NodeUserData

- **类型**: `value`
- **签名**: `any`

### NodeUtils

- **类型**: `value`
- **签名**: `any`

### NodeVar

- **类型**: `value`
- **签名**: `any`

### NodeVarying

- **类型**: `value`
- **签名**: `any`

### NormalMapNode

- **类型**: `value`
- **签名**: `any`

### Object3DNode

- **类型**: `value`
- **签名**: `any`

### OperatorNode

- **类型**: `value`
- **签名**: `any`

### OutputStructNode

- **类型**: `value`
- **签名**: `any`

### OverrideContextNode

- **类型**: `value`
- **签名**: `any`

### paceThreeDisplayFrames

- **类型**: `function`
- **签名**: `<Args extends unknown[]>(renderer: WebGPURenderer, draw: (...args: Args) => void, { maxFramesInFlight }?: ThreeFramePacingOptions) => (...args: Args) => boolean`
- **说明**: Admit a synchronous display draw on a host tick when a frame credit is available.

### Packed4x8IntegerNode

- **类型**: `value`
- **签名**: `any`

### PackFloatNode

- **类型**: `value`
- **签名**: `any`

### ParameterNode

- **类型**: `value`
- **签名**: `any`

### PassNode

- **类型**: `value`
- **签名**: `any`

### PassNodeOptions

- **类型**: `value`
- **签名**: `any`

### PassNodeScope

- **类型**: `value`
- **签名**: `any`

### PhongLightingModel

- **类型**: `value`
- **签名**: `any`

### PhysicalLightingModel

- **类型**: `value`
- **签名**: `any`

### PMREMGenerator

- **类型**: `class`
- **签名**: `class PMREMGenerator { fromCubemap(), fromScene(), fromEquirectangular(), compileCubemapShader(), compileEquirectangularShader(), dispose() }`
- **说明**: The r187 `PMREMGenerator` for ForgeaX `WebGLRenderer` and `WebGPURenderer`.

### PMREMNode

- **类型**: `value`
- **签名**: `any`

### PointLightNode

- **类型**: `value`
- **签名**: `any`

### PointShadowNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, PointShadowNode, [light: Light, shadow?: any]>`

### PointsNodeMaterial

- **类型**: `value`
- **签名**: `any`

### PointsNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### PointUVNode

- **类型**: `value`
- **签名**: `any`

### PostProcessing

- **类型**: `class`
- **签名**: `class RenderPipeline { refreshCacheIfNeeded(), render(), renderAsync(), dispose() }`

### ProjectorLight

- **类型**: `value`
- **签名**: `any`

### ProjectorLightNode

- **类型**: `value`
- **签名**: `any`

### PropertyNode

- **类型**: `value`
- **签名**: `any`

### QuadMesh

- **类型**: `class`
- **签名**: `class QuadMesh { render(), renderAsync() }`
- **说明**: Reusable fullscreen triangle using the ordinary supported material families.

### RangeNode

- **类型**: `value`
- **签名**: `any`

### ReadbackBuffer

- **类型**: `value`
- **签名**: `any`

### readThreeFrame

- **类型**: `function`
- **签名**: `(renderer: WebGPURenderer) => ThreeFrameObservation | undefined`
- **说明**: Snapshot the latest submission without gathering scene diagnostics or redrawing.

### RectAreaLightNode

- **类型**: `value`
- **签名**: `any`

### ReferenceAttributeNode

- **类型**: `value`
- **签名**: `any`

### ReferenceBaseNode

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new <O = object, T extends string = string>(property: string, type: T, object?: O | null, count?: number | null): ReferenceBaseNode<O, T>; readonly prototype: ReferenceBase…`

### ReferenceElementNode

- **类型**: `value`
- **签名**: `any`

### ReferenceNode

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new <T extends string, O = object>(property: string, type: T, object?: O | null, count?: number | null): ReferenceNode<T, O>; readonly prototype: ReferenceNode; }`
- **说明**: Original constructors; nullable source targets and inferred node types only.

### ReflectorNode

- **类型**: `value`
- **签名**: `any`

### ReflectorNodeParameters

- **类型**: `value`
- **签名**: `any`

### RendererErrorInfo

- **类型**: `interface`
- **签名**: `interface RendererErrorInfo { api; type; message; originalEvent }`
- **说明**: Actual r187 runtime payload;

### RendererParameters

- **类型**: `value`
- **签名**: `any`

### RendererReferenceNode

- **类型**: `value`
- **签名**: `any`

### RendererUtils

- **类型**: `const`
- **签名**: `typeof import("./renderer-utils")`

### RenderItem

- **类型**: `value`
- **签名**: `any`

### RenderOutputNode

- **类型**: `value`
- **签名**: `any`

### RenderPipeline

- **类型**: `class`
- **签名**: `class RenderPipeline { refreshCacheIfNeeded(), render(), renderAsync(), dispose() }`

### RotateNode

- **类型**: `value`
- **签名**: `any`

### RTTNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, RTTNode>`
- **说明**: The original constructor always owns a concrete target, including after dispose.

### RTTNodeOptions

- **类型**: `value`
- **签名**: `any`

### SampleNode

- **类型**: `value`
- **签名**: `any`

### ScreenNode

- **类型**: `value`
- **签名**: `any`

### ScreenNodeScope

- **类型**: `value`
- **签名**: `any`

### SetNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, SetNode, [sourceNode: Node, components: string | string[], targetNode: Node]>`

### setStatic

- **类型**: `function`
- **签名**: `(target: Object3D | Material, isStatic?: boolean) => void`
- **说明**: Declares an `Object3D` subtree (including `Group` / `Mesh` / `InstancedMesh`) or a `Material` as static for the renderer.

### setStaticAuditMode

- **类型**: `function`
- **签名**: `(mode: StaticAuditMode) => void`
- **说明**: Configures dev/QA audit verification for static contracts (`'off'` by default = zero overhead).

### setThreeOutputEffects

- **类型**: `function`
- **签名**: `(renderer: WebGPURenderer, camera: Camera, options: ThreeOutputEffectsOptions | null) => void`
- **说明**: Select native display effects for a Three camera in Standard output order.

### setThreeVolumetricFog

- **类型**: `function`
- **签名**: `(renderer: WebGPURenderer, scene: Scene, options: readonly ThreeVolumetricFogOptions[]) => void`
- **说明**: Replace the bounded native uniform media owned by this Three scene.

### ShaderChunk

- **类型**: `value`
- **签名**: `any`

### ShaderLib

- **类型**: `value`
- **签名**: `any`

### shaderStages

- **类型**: `value`
- **签名**: `any`

### ShadowBaseNode

- **类型**: `value`
- **签名**: `any`

### ShadowNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, ShadowNode, [light: Light, shadow?: any]>`
- **说明**: Actual CPU references; no native shadow target is created by construction.

### ShadowNodeMaterial

- **类型**: `value`
- **签名**: `any`

### ShadowNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### SplitNode

- **类型**: `value`
- **签名**: `any`

### SpotLightNode

- **类型**: `value`
- **签名**: `any`

### Sprite

- **类型**: `const`
- **签名**: `any`

### SpriteNodeMaterial

- **类型**: `value`
- **签名**: `any`

### SpriteNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### StackNode

- **类型**: `value`
- **签名**: `any`

### StackTrace

- **类型**: `const`
- **签名**: `new (message?: string | null) => StackTrace`
- **说明**: r187 calls split() on this input; its declared Error overload does not work.

### StandardNodeLibrary

- **类型**: `const`
- **签名**: `NodeConstructor<any, StandardNodeLibrary, []>`

### StaticAuditMode

- **类型**: `type`
- **签名**: `type StaticAuditMode = 'off' | 'sample' | 'strict'`

### Storage3DTexture

- **类型**: `value`
- **签名**: `any`

### StorageArrayElementNode

- **类型**: `const`
- **签名**: `{ new <T = unknown>(storageBufferNode: StorageBufferNode<T>, indexNode: Node): StorageArrayElementNode<T>; readonly prototype: StorageArrayElementNode; }`

### StorageArrayTexture

- **类型**: `value`
- **签名**: `any`

### StorageBufferAttribute

- **类型**: `const`
- **签名**: `any`

### StorageBufferNode

- **类型**: `const`
- **签名**: `{ new <T = unknown>(value: BufferAttribute, bufferType?: ConstructorParameters<typeof UpstreamStorageBufferNode>[1], bufferCount?: number): StorageBufferNode<T>; readonly prototype: StorageBufferNode…`

### StorageInstancedBufferAttribute

- **类型**: `const`
- **签名**: `any`

### StorageTexture

- **类型**: `value`
- **签名**: `any`

### StorageTexture3DNode

- **类型**: `value`
- **签名**: `any`

### StorageTextureNode

- **类型**: `value`
- **签名**: `any`

### StructNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, StructNode, [structTypeNode: StructTypeNode, values: Node[] | Record<string, Node>]>`

### StructTypeNode

- **类型**: `value`
- **签名**: `any`

### SubBuildNode

- **类型**: `value`
- **签名**: `any`

### SubgroupFunctionNode

- **类型**: `value`
- **签名**: `any`

### syncTransformBindings

- **类型**: `function`
- **签名**: `(world: World, bindings: readonly TransformBinding[]) => number`
- **说明**: Synchronizes all explicitly declared `TransformBinding` entries in a single pass.

### TempNode

- **类型**: `value`
- **签名**: `any`

### Texture3DNode

- **类型**: `value`
- **签名**: `any`

### TextureNode

- **类型**: `value`
- **签名**: `any`

### TextureSizeNode

- **类型**: `value`
- **签名**: `any`

### ThreeCompatibilityError

- **类型**: `class`
- **签名**: `class ThreeCompatibilityError`

### ThreeCompatibilityErrorCode

- **类型**: `type`
- **签名**: `type ThreeCompatibilityErrorCode = | 'three-unsupported' | 'three-migration-required' | 'three-invalid-value' | 'three-interop-invalid' | 'three-direct-kernel-unsupported' | 'three-owner-failed' | 'r…`

### ThreeExecutionMode

- **类型**: `type`
- **签名**: `type ThreeExecutionMode = 'direct-kernel'`

### ThreeFrameCapture

- **类型**: `interface`
- **签名**: `interface ThreeFrameCapture { tape; receipt; sources; observation }`

### ThreeFrameObservation

- **类型**: `interface`
- **签名**: `interface ThreeFrameObservation { receipt; observe }`

### ThreeFramePacingOptions

- **类型**: `interface`
- **签名**: `interface ThreeFramePacingOptions { maxFramesInFlight? }`

### ThreeOutputEffectsOptions

- **类型**: `interface`
- **签名**: `interface ThreeOutputEffectsOptions { fxaa?; temperature?; tint?; lens? }`

### ThreeSceneSource

- **类型**: `class`
- **签名**: `class ThreeSceneSource { create(), sync(), extractCamera(), extractFog(), compatibilityReport(), dispose() }`
- **说明**: Lightweight Three.js scene producer backed by an isolated `KernelSceneSource` partition.

### ThreeSceneSourceCameraOptions

- **类型**: `interface`
- **签名**: `interface ThreeSceneSourceCameraOptions { scene?; clearColor?; clearAlpha?; exposure?; toneMapping?; isRenderTarget? }`

### ThreeSceneSourceOptions

- **类型**: `interface`
- **签名**: `interface ThreeSceneSourceOptions { namespace?; ledger? }`

### ThreeSceneSourceSyncOptions

- **类型**: `interface`
- **签名**: `interface ThreeSceneSourceSyncOptions { shadowMapEnabled?; shadowMapAutoUpdate?; updateMatrices?; camera?; viewportWidth?; viewportHeight?; elapsedSeconds?; publishLights? }`

### ThreeVolumetricFogOptions

- **类型**: `interface`
- **签名**: `interface ThreeVolumetricFogOptions { light }`
- **说明**: A world-space native uniform medium lit by one source Three light.

### ToneMappingNode

- **类型**: `value`
- **签名**: `any`

### ToonOutlinePassNode

- **类型**: `value`
- **签名**: `any`

### TransformBinding

- **类型**: `interface`
- **签名**: `interface TransformBinding { entity; object; authority; instanceIndex? }`

### TransformBindingAuthority

- **类型**: `type`
- **签名**: `type TransformBindingAuthority = 'ecs-to-three' | 'three-to-ecs'`

### TSL

- **类型**: `const`
- **签名**: `typeof import("./tsl")`

### UniformArrayNode

- **类型**: `value`
- **签名**: `any`

### UniformGroupNode

- **类型**: `value`
- **签名**: `any`

### UniformNode

- **类型**: `value`
- **签名**: `any`

### UniformsUtils

- **类型**: `value`
- **签名**: `any`

### UnpackFloatNode

- **类型**: `value`
- **签名**: `any`

### UserDataNode

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new <T extends string>(property: string, type: T, userData?: NodeUserData | null): UserDataNode<T>; readonly prototype: UserDataNode; }`

### VarNode

- **类型**: `value`
- **签名**: `any`

### VaryingNode

- **类型**: `value`
- **签名**: `any`

### vectorComponents

- **类型**: `value`
- **签名**: `any`

### VelocityNode

- **类型**: `value`
- **签名**: `any`

### VertexColorNode

- **类型**: `value`
- **签名**: `any`

### ViewportDepthNode

- **类型**: `value`
- **签名**: `any`

### ViewportDepthNodeScope

- **类型**: `value`
- **签名**: `any`

### ViewportDepthTextureNode

- **类型**: `value`
- **签名**: `any`

### ViewportSharedTextureNode

- **类型**: `value`
- **签名**: `any`

### ViewportTextureNode

- **类型**: `value`
- **签名**: `any`

### VolumeNodeMaterial

- **类型**: `value`
- **签名**: `any`

### VolumeNodeMaterialParameters

- **类型**: `value`
- **签名**: `any`

### WebGLCubeRenderTarget

- **类型**: `value`
- **签名**: `any`

### WebGLRenderer

- **类型**: `class`
- **签名**: `class WebGLRenderer { compile(), compileAsync(), recordRenderCallInfo(), render(), [renderThreePostProcessing](), clear(), setRenderTarget(), waitForGPU() }`

### WebGLRendererParameters

- **类型**: `interface`
- **签名**: `interface WebGLRendererParameters { alpha?; premultipliedAlpha?; preserveDrawingBuffer?; powerPreference?; failIfMajorPerformanceCaveat?; precision?; context? }`

### WebGPURenderer

- **类型**: `class`
- **签名**: `class WebGPURenderer { [configureOutputEffects](), [configureVolumetricFog](), recordRenderCallInfo(), validateConstructorParameters(), resolveOwningKernelForInit(), initializeDirectKernel(), init(), [THREE_HOST_ADAPTER_INFO]() }`
- **说明**: Three.js r187 `WebGPURenderer` facade running directly on ForgeAX `RenderKernel`.

### WebGPURendererParameters

- **类型**: `interface`
- **签名**: `interface WebGPURendererParameters { canvas?; forgeax? }`

### WorkgroupInfoNode

- **类型**: `value`
- **签名**: `any`
