# @forgeax/engine/three

> ForgeAX Engine 0.7.2 · 层级：`compat` · 共 221 个导出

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

### DirectionalLightNode

- **类型**: `value`
- **签名**: `any`

### DirectKernelInspectResult

- **类型**: `type`
- **签名**: `type DirectKernelInspectResult = { readonly mode: 'direct-kernel'; readonly state: 'ready' | 'device-lost' | 'disposed'; readonly supportsScene4Bgl: boolean; readonly renderer: ReturnType<SR['stats']…`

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

### LightingContextNode

- **类型**: `value`
- **签名**: `any`

### LightingModel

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

### LineBasicNodeMaterial

- **类型**: `value`
- **签名**: `any`

### LineDashedNodeMaterial

- **类型**: `value`
- **签名**: `any`

### LoopNode

- **类型**: `value`
- **签名**: `any`

### markStaticDirty

- **类型**: `function`
- **签名**: `(t: Object3D | Material) => void`

### MaterialNode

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

### MeshLambertNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshMatcapNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshNormalNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshPhongNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshPhysicalNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshSSSNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshStandardNodeMaterial

- **类型**: `value`
- **签名**: `any`

### MeshToonNodeMaterial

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

### NodeLoader

- **类型**: `class`
- **签名**: `class NodeLoader { restoreIdentity(), hydrate(), parseNodes(), parse() }`

### NodeMaterial

- **类型**: `value`
- **签名**: `any`

### NodeMaterialInstance

- **类型**: `const`
- **签名**: `Omit<any, "prototype"> & { new <T extends NodeMaterial>(material: T): NodeMaterialInstance<T>; new (material: NodeMaterial): NodeMaterialInstance; readonly prototype: NodeMaterialInstance; }`

### NodeMaterialLoader

- **类型**: `class`
- **签名**: `class NodeMaterialLoader { parse() }`

### NodeMaterialObserver

- **类型**: `const`
- **签名**: `NodeConstructor<any, NodeMaterialObserver, [context: any]>`

### NodeMaterialObserverContext

- **类型**: `interface`
- **签名**: `interface NodeMaterialObserverContext { material; object; context }`

### NodeObjectLoader

- **类型**: `class`
- **签名**: `class NodeObjectLoader { parseMaterials(), parseNodes() }`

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

### PhongLightingModel

- **类型**: `value`
- **签名**: `any`

### PhysicalLightingModel

- **类型**: `value`
- **签名**: `any`

### PMREMGenerator

- **类型**: `class`
- **签名**: `class PMREMGenerator { fromCubemap(), fromScene(), fromEquirectangular(), compileCubemapShader(), compileEquirectangularShader(), dispose() }`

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

### PointUVNode

- **类型**: `value`
- **签名**: `any`

### PostProcessing

- **类型**: `class`
- **签名**: `class RenderPipeline { compilePlan(), render(), renderAsync(), dispose() }`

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

### RangeNode

- **类型**: `value`
- **签名**: `any`

### ReadbackBuffer

- **类型**: `value`
- **签名**: `any`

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

### ReflectorNode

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
- **签名**: `class RenderPipeline { compilePlan(), render(), renderAsync(), dispose() }`

### RotateNode

- **类型**: `value`
- **签名**: `any`

### RTTNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, RTTNode, any>`

### SampleNode

- **类型**: `value`
- **签名**: `any`

### ScreenNode

- **类型**: `value`
- **签名**: `any`

### SetNode

- **类型**: `const`
- **签名**: `NodeConstructor<any, SetNode, [sourceNode: Node, components: string | string[], targetNode: Node]>`

### setStatic

- **类型**: `function`
- **签名**: `(t: Object3D | Material, s?: boolean) => void`

### setStaticAuditMode

- **类型**: `const`
- **签名**: `(m: StaticAuditMode) => void`

### setThreeOutputEffects

- **类型**: `const`
- **签名**: `(r: WebGPURenderer, c: Cam, o: ThreeOutputEffectsOptions | null) => void`

### setThreeVolumetricFog

- **类型**: `const`
- **签名**: `(r: WebGPURenderer, s: THREE.Scene, o: readonly ThreeVolumetricFogOptions[]) => void`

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

### ShadowNodeMaterial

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

### StackNode

- **类型**: `value`
- **签名**: `any`

### StackTrace

- **类型**: `const`
- **签名**: `new (message?: string | null) => StackTrace`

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

- **类型**: `type`
- **签名**: `type ThreeFrameCapture = { readonly tape: EncodedTape; readonly receipt: FrameReceipt; readonly sources: readonly ThreeFrameSource[]; readonly observation: FrameReceiptObservation; }`

### ThreeOutputEffectsOptions

- **类型**: `interface`
- **签名**: `interface ThreeOutputEffectsOptions { fxaa?; temperature?; tint?; lens? }`

### ThreeVolumetricFogOptions

- **类型**: `interface`
- **签名**: `interface ThreeVolumetricFogOptions { light }`

### ToneMappingNode

- **类型**: `value`
- **签名**: `any`

### ToonOutlinePassNode

- **类型**: `value`
- **签名**: `any`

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

### WebGLCubeRenderTarget

- **类型**: `value`
- **签名**: `any`

### WebGLRenderer

- **类型**: `class`
- **签名**: `class WebGLRenderer { recordRenderCallInfo(), compile(), compileAsync(), render(), [renderThreePostProcessing](), clear(), setRenderTarget(), waitForGPU() }`

### WebGLRendererParameters

- **类型**: `interface`
- **签名**: `interface WebGLRendererParameters { alpha?; premultipliedAlpha?; preserveDrawingBuffer?; powerPreference?; failIfMajorPerformanceCaveat?; precision?; context? }`

### WebGPURenderer

- **类型**: `class`
- **签名**: `class WebGPURenderer { setFx(), setVf(), init(), clampCt(), checkCt(), getClearColor(), getClearColor(), getClearColor() }`

### WebGPURendererParameters

- **类型**: `interface`
- **签名**: `interface WebGPURendererParameters { canvas?; forgeax? }`

### WorkgroupInfoNode

- **类型**: `value`
- **签名**: `any`
