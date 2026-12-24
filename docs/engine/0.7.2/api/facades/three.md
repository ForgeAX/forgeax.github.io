# @forgeax/engine/three

> ForgeAX Engine 0.7.2 · Tier: `compat` · 221 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three';
```

## Exports

### AmbientLightNode

- **Kind**: `value`
- **Signature**: `any`

### AnalyticLightNode

- **Kind**: `value`
- **Signature**: `any`

### AnimationClip

- **Kind**: `const`
- **Signature**: `any`

### AONode

- **Kind**: `value`
- **Signature**: `any`

### ArrayElementNode

- **Kind**: `value`
- **Signature**: `any`

### ArrayNode

- **Kind**: `value`
- **Signature**: `any`

### AssignNode

- **Kind**: `const`
- **Signature**: `any`

### AtomicFunctionNode

- **Kind**: `value`
- **Signature**: `any`

### AttributeNode

- **Kind**: `const`
- **Signature**: `{ new (name: string, nodeType?: string | null): AttributeNode; readonly type: string; readonly prototype: AttributeNode; }`

### BarrierNode

- **Kind**: `value`
- **Signature**: `any`

### BasicEnvironmentNode

- **Kind**: `value`
- **Signature**: `any`

### BasicLightMapNode

- **Kind**: `value`
- **Signature**: `any`

### BasicNodeLibrary

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, BasicNodeLibrary, []>`

### BitcastNode

- **Kind**: `value`
- **Signature**: `any`

### BitcountNode

- **Kind**: `value`
- **Signature**: `any`

### BlendMode

- **Kind**: `value`
- **Signature**: `any`

### BufferAttributeNode

- **Kind**: `value`
- **Signature**: `any`

### BufferNode

- **Kind**: `value`
- **Signature**: `any`

### BuiltinNode

- **Kind**: `value`
- **Signature**: `any`

### BumpMapNode

- **Kind**: `value`
- **Signature**: `any`

### BundleGroup

- **Kind**: `value`
- **Signature**: `any`

### BypassNode

- **Kind**: `value`
- **Signature**: `any`

### CanvasTarget

- **Kind**: `value`
- **Signature**: `any`

### ClippingGroup

- **Kind**: `value`
- **Signature**: `any`

### ClippingNode

- **Kind**: `value`
- **Signature**: `any`

### CodeNode

- **Kind**: `const`
- **Signature**: `any`

### ColorSpaceNode

- **Kind**: `value`
- **Signature**: `any`

### ComputeBuiltinNode

- **Kind**: `value`
- **Signature**: `any`

### ComputeNode

- **Kind**: `const`
- **Signature**: `{ new (computeNode: Node, workgroupSize: number[]): ComputeNode; readonly prototype: ComputeNode; }`

### ConditionalNode

- **Kind**: `value`
- **Signature**: `any`

### ConstNode

- **Kind**: `value`
- **Signature**: `any`

### ContextNode

- **Kind**: `value`
- **Signature**: `any`

### ConvertNode

- **Kind**: `value`
- **Signature**: `any`

### CubeCamera

- **Kind**: `class`
- **Signature**: `class CubeCamera { update() }`

### CubeMapNode

- **Kind**: `value`
- **Signature**: `any`

### CubeRenderTarget

- **Kind**: `value`
- **Signature**: `any`

### CubeTextureNode

- **Kind**: `value`
- **Signature**: `any`

### DebugNode

- **Kind**: `value`
- **Signature**: `any`

### defaultBuildStages

- **Kind**: `value`
- **Signature**: `any`

### defaultShaderStages

- **Kind**: `value`
- **Signature**: `any`

### DirectionalLightNode

- **Kind**: `value`
- **Signature**: `any`

### DirectKernelInspectResult

- **Kind**: `type`
- **Signature**: `type DirectKernelInspectResult = { readonly mode: 'direct-kernel'; readonly state: 'ready' | 'device-lost' | 'disposed'; readonly supportsScene4Bgl: boolean; readonly renderer: ReturnType<SR['stats']…`

### EnvironmentNode

- **Kind**: `value`
- **Signature**: `any`

### EventNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, EventNode, [eventType: any, callback: (frame: NodeFrame) => void]>`

### EventNodeType

- **Kind**: `type`
- **Signature**: `type EventNodeType = | typeof UpstreamEventNode.OBJECT | typeof UpstreamEventNode.MATERIAL | typeof UpstreamEventNode.FRAME | typeof UpstreamEventNode.AFTER_OBJECT | typeof UpstreamEventNode.BEFORE_O…`

### ExpressionNode

- **Kind**: `value`
- **Signature**: `any`

### FlipNode

- **Kind**: `value`
- **Signature**: `any`

### FrontFacingNode

- **Kind**: `value`
- **Signature**: `any`

### FunctionCallNode

- **Kind**: `value`
- **Signature**: `any`

### FunctionNode

- **Kind**: `const`
- **Signature**: `{ new <P extends FunctionNodeArguments = FunctionNodeArguments>(code?: string, includes?: CodeNodeInclude[], language?: string): FunctionNode<P>; readonly type: string; readonly prototype: FunctionNo…`

### FunctionOverloadingNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, FunctionOverloadingNode, [functionNodes?: unknown[] | undefined, ...parametersNodes: Node[]]>`

### GLSLNodeParser

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, GLSLNodeParser, []>`

### HemisphereLightNode

- **Kind**: `value`
- **Signature**: `any`

### IESSpotLight

- **Kind**: `value`
- **Signature**: `any`

### IESSpotLightNode

- **Kind**: `value`
- **Signature**: `any`

### IndexNode

- **Kind**: `value`
- **Signature**: `any`

### IndirectStorageBufferAttribute

- **Kind**: `const`
- **Signature**: `any`

### InputNode

- **Kind**: `value`
- **Signature**: `any`

### InspectorBase

- **Kind**: `value`
- **Signature**: `any`

### InspectorBaseEventMap

- **Kind**: `value`
- **Signature**: `any`

### InspectorNode

- **Kind**: `value`
- **Signature**: `any`

### IrradianceNode

- **Kind**: `value`
- **Signature**: `any`

### IsolateNode

- **Kind**: `value`
- **Signature**: `any`

### JoinNode

- **Kind**: `const`
- **Signature**: `{ new <TNodeType = unknown>(nodes?: Node[], nodeType?: string | null): JoinNode<TNodeType>; readonly type: "JoinNode"; readonly prototype: JoinNode; }`

### Lighting

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, Lighting, []>`

### LightingContextNode

- **Kind**: `value`
- **Signature**: `any`

### LightingModel

- **Kind**: `value`
- **Signature**: `any`

### LightingNode

- **Kind**: `value`
- **Signature**: `any`

### LightProbeNode

- **Kind**: `value`
- **Signature**: `any`

### LightsNode

- **Kind**: `value`
- **Signature**: `any`

### Line2NodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### LineBasicNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### LineDashedNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### LoopNode

- **Kind**: `value`
- **Signature**: `any`

### markStaticDirty

- **Kind**: `function`
- **Signature**: `(t: Object3D | Material) => void`

### MaterialNode

- **Kind**: `value`
- **Signature**: `any`

### MaterialReferenceNode

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new <T extends string>(property: string, inputType: T, material?: Material | null): MaterialReferenceNode<T>; new (property: string, inputType: string, material?: Material …`

### MathNode

- **Kind**: `value`
- **Signature**: `any`

### MaxMipLevelNode

- **Kind**: `value`
- **Signature**: `any`

### MemberNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, MemberNode, [structNode: Node, property: string]>`

### MeshBasicNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshLambertNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshMatcapNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshNormalNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshPhongNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshPhysicalNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshSSSNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshStandardNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### MeshToonNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### ModelNode

- **Kind**: `value`
- **Signature**: `any`

### MRTNode

- **Kind**: `value`
- **Signature**: `any`

### Node

- **Kind**: `value`
- **Signature**: `any`

### NodeAccess

- **Kind**: `value`
- **Signature**: `any`

### NodeAttribute

- **Kind**: `value`
- **Signature**: `any`

### NodeCache

- **Kind**: `value`
- **Signature**: `any`

### NodeCode

- **Kind**: `value`
- **Signature**: `any`

### NodeError

- **Kind**: `value`
- **Signature**: `any`

### NodeFrame

- **Kind**: `const`
- **Signature**: `{ new (): NodeFrame; readonly prototype: NodeFrame; }`

### NodeFunctionInput

- **Kind**: `const`
- **Signature**: `{ new (type: string, name: string, count?: number | null, qualifier?: string, isConst?: boolean): NodeFunctionInput; readonly isNodeFunctionInput: true; }`

### NodeLoader

- **Kind**: `class`
- **Signature**: `class NodeLoader { restoreIdentity(), hydrate(), parseNodes(), parse() }`

### NodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### NodeMaterialInstance

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new <T extends NodeMaterial>(material: T): NodeMaterialInstance<T>; new (material: NodeMaterial): NodeMaterialInstance; readonly prototype: NodeMaterialInstance; }`

### NodeMaterialLoader

- **Kind**: `class`
- **Signature**: `class NodeMaterialLoader { parse() }`

### NodeMaterialObserver

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, NodeMaterialObserver, [context: any]>`

### NodeMaterialObserverContext

- **Kind**: `interface`
- **Signature**: `interface NodeMaterialObserverContext { material; object; context }`

### NodeObjectLoader

- **Kind**: `class`
- **Signature**: `class NodeObjectLoader { parseMaterials(), parseNodes() }`

### NodeShaderStage

- **Kind**: `value`
- **Signature**: `any`

### NodeType

- **Kind**: `value`
- **Signature**: `any`

### NodeUniform

- **Kind**: `value`
- **Signature**: `any`

### NodeUpdateType

- **Kind**: `value`
- **Signature**: `any`

### NodeUtils

- **Kind**: `value`
- **Signature**: `any`

### NodeVar

- **Kind**: `value`
- **Signature**: `any`

### NodeVarying

- **Kind**: `value`
- **Signature**: `any`

### NormalMapNode

- **Kind**: `value`
- **Signature**: `any`

### Object3DNode

- **Kind**: `value`
- **Signature**: `any`

### OperatorNode

- **Kind**: `value`
- **Signature**: `any`

### OutputStructNode

- **Kind**: `value`
- **Signature**: `any`

### OverrideContextNode

- **Kind**: `value`
- **Signature**: `any`

### Packed4x8IntegerNode

- **Kind**: `value`
- **Signature**: `any`

### PackFloatNode

- **Kind**: `value`
- **Signature**: `any`

### ParameterNode

- **Kind**: `value`
- **Signature**: `any`

### PassNode

- **Kind**: `value`
- **Signature**: `any`

### PhongLightingModel

- **Kind**: `value`
- **Signature**: `any`

### PhysicalLightingModel

- **Kind**: `value`
- **Signature**: `any`

### PMREMGenerator

- **Kind**: `class`
- **Signature**: `class PMREMGenerator { fromCubemap(), fromScene(), fromEquirectangular(), compileCubemapShader(), compileEquirectangularShader(), dispose() }`

### PMREMNode

- **Kind**: `value`
- **Signature**: `any`

### PointLightNode

- **Kind**: `value`
- **Signature**: `any`

### PointShadowNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, PointShadowNode, [light: Light, shadow?: any]>`

### PointsNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### PointUVNode

- **Kind**: `value`
- **Signature**: `any`

### PostProcessing

- **Kind**: `class`
- **Signature**: `class RenderPipeline { compilePlan(), render(), renderAsync(), dispose() }`

### ProjectorLight

- **Kind**: `value`
- **Signature**: `any`

### ProjectorLightNode

- **Kind**: `value`
- **Signature**: `any`

### PropertyNode

- **Kind**: `value`
- **Signature**: `any`

### QuadMesh

- **Kind**: `class`
- **Signature**: `class QuadMesh { render(), renderAsync() }`

### RangeNode

- **Kind**: `value`
- **Signature**: `any`

### ReadbackBuffer

- **Kind**: `value`
- **Signature**: `any`

### RectAreaLightNode

- **Kind**: `value`
- **Signature**: `any`

### ReferenceAttributeNode

- **Kind**: `value`
- **Signature**: `any`

### ReferenceBaseNode

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new <O = object, T extends string = string>(property: string, type: T, object?: O | null, count?: number | null): ReferenceBaseNode<O, T>; readonly prototype: ReferenceBase…`

### ReferenceElementNode

- **Kind**: `value`
- **Signature**: `any`

### ReferenceNode

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new <T extends string, O = object>(property: string, type: T, object?: O | null, count?: number | null): ReferenceNode<T, O>; readonly prototype: ReferenceNode; }`

### ReflectorNode

- **Kind**: `value`
- **Signature**: `any`

### RendererErrorInfo

- **Kind**: `interface`
- **Signature**: `interface RendererErrorInfo { api; type; message; originalEvent }`
- **Summary**: Actual r187 runtime payload;

### RendererParameters

- **Kind**: `value`
- **Signature**: `any`

### RendererReferenceNode

- **Kind**: `value`
- **Signature**: `any`

### RendererUtils

- **Kind**: `const`
- **Signature**: `typeof import("./renderer-utils")`

### RenderItem

- **Kind**: `value`
- **Signature**: `any`

### RenderOutputNode

- **Kind**: `value`
- **Signature**: `any`

### RenderPipeline

- **Kind**: `class`
- **Signature**: `class RenderPipeline { compilePlan(), render(), renderAsync(), dispose() }`

### RotateNode

- **Kind**: `value`
- **Signature**: `any`

### RTTNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, RTTNode, any>`

### SampleNode

- **Kind**: `value`
- **Signature**: `any`

### ScreenNode

- **Kind**: `value`
- **Signature**: `any`

### SetNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, SetNode, [sourceNode: Node, components: string | string[], targetNode: Node]>`

### setStatic

- **Kind**: `function`
- **Signature**: `(t: Object3D | Material, s?: boolean) => void`

### setStaticAuditMode

- **Kind**: `const`
- **Signature**: `(m: StaticAuditMode) => void`

### setThreeOutputEffects

- **Kind**: `const`
- **Signature**: `(r: WebGPURenderer, c: Cam, o: ThreeOutputEffectsOptions | null) => void`

### setThreeVolumetricFog

- **Kind**: `const`
- **Signature**: `(r: WebGPURenderer, s: THREE.Scene, o: readonly ThreeVolumetricFogOptions[]) => void`

### ShaderChunk

- **Kind**: `value`
- **Signature**: `any`

### ShaderLib

- **Kind**: `value`
- **Signature**: `any`

### shaderStages

- **Kind**: `value`
- **Signature**: `any`

### ShadowBaseNode

- **Kind**: `value`
- **Signature**: `any`

### ShadowNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, ShadowNode, [light: Light, shadow?: any]>`

### ShadowNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### SplitNode

- **Kind**: `value`
- **Signature**: `any`

### SpotLightNode

- **Kind**: `value`
- **Signature**: `any`

### Sprite

- **Kind**: `const`
- **Signature**: `any`

### SpriteNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### StackNode

- **Kind**: `value`
- **Signature**: `any`

### StackTrace

- **Kind**: `const`
- **Signature**: `new (message?: string | null) => StackTrace`

### StandardNodeLibrary

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, StandardNodeLibrary, []>`

### StaticAuditMode

- **Kind**: `type`
- **Signature**: `type StaticAuditMode = 'off' | 'sample' | 'strict'`

### Storage3DTexture

- **Kind**: `value`
- **Signature**: `any`

### StorageArrayElementNode

- **Kind**: `const`
- **Signature**: `{ new <T = unknown>(storageBufferNode: StorageBufferNode<T>, indexNode: Node): StorageArrayElementNode<T>; readonly prototype: StorageArrayElementNode; }`

### StorageArrayTexture

- **Kind**: `value`
- **Signature**: `any`

### StorageBufferAttribute

- **Kind**: `const`
- **Signature**: `any`

### StorageBufferNode

- **Kind**: `const`
- **Signature**: `{ new <T = unknown>(value: BufferAttribute, bufferType?: ConstructorParameters<typeof UpstreamStorageBufferNode>[1], bufferCount?: number): StorageBufferNode<T>; readonly prototype: StorageBufferNode…`

### StorageInstancedBufferAttribute

- **Kind**: `const`
- **Signature**: `any`

### StorageTexture

- **Kind**: `value`
- **Signature**: `any`

### StorageTexture3DNode

- **Kind**: `value`
- **Signature**: `any`

### StorageTextureNode

- **Kind**: `value`
- **Signature**: `any`

### StructNode

- **Kind**: `const`
- **Signature**: `NodeConstructor<any, StructNode, [structTypeNode: StructTypeNode, values: Node[] | Record<string, Node>]>`

### StructTypeNode

- **Kind**: `value`
- **Signature**: `any`

### SubBuildNode

- **Kind**: `value`
- **Signature**: `any`

### SubgroupFunctionNode

- **Kind**: `value`
- **Signature**: `any`

### TempNode

- **Kind**: `value`
- **Signature**: `any`

### Texture3DNode

- **Kind**: `value`
- **Signature**: `any`

### TextureNode

- **Kind**: `value`
- **Signature**: `any`

### TextureSizeNode

- **Kind**: `value`
- **Signature**: `any`

### ThreeCompatibilityError

- **Kind**: `class`
- **Signature**: `class ThreeCompatibilityError`

### ThreeCompatibilityErrorCode

- **Kind**: `type`
- **Signature**: `type ThreeCompatibilityErrorCode = | 'three-unsupported' | 'three-migration-required' | 'three-invalid-value' | 'three-interop-invalid' | 'three-direct-kernel-unsupported' | 'three-owner-failed' | 'r…`

### ThreeExecutionMode

- **Kind**: `type`
- **Signature**: `type ThreeExecutionMode = 'direct-kernel'`

### ThreeFrameCapture

- **Kind**: `type`
- **Signature**: `type ThreeFrameCapture = { readonly tape: EncodedTape; readonly receipt: FrameReceipt; readonly sources: readonly ThreeFrameSource[]; readonly observation: FrameReceiptObservation; }`

### ThreeOutputEffectsOptions

- **Kind**: `interface`
- **Signature**: `interface ThreeOutputEffectsOptions { fxaa?; temperature?; tint?; lens? }`

### ThreeVolumetricFogOptions

- **Kind**: `interface`
- **Signature**: `interface ThreeVolumetricFogOptions { light }`

### ToneMappingNode

- **Kind**: `value`
- **Signature**: `any`

### ToonOutlinePassNode

- **Kind**: `value`
- **Signature**: `any`

### TSL

- **Kind**: `const`
- **Signature**: `typeof import("./tsl")`

### UniformArrayNode

- **Kind**: `value`
- **Signature**: `any`

### UniformGroupNode

- **Kind**: `value`
- **Signature**: `any`

### UniformNode

- **Kind**: `value`
- **Signature**: `any`

### UniformsUtils

- **Kind**: `value`
- **Signature**: `any`

### UnpackFloatNode

- **Kind**: `value`
- **Signature**: `any`

### UserDataNode

- **Kind**: `const`
- **Signature**: `Omit<any, "prototype"> & { new <T extends string>(property: string, type: T, userData?: NodeUserData | null): UserDataNode<T>; readonly prototype: UserDataNode; }`

### VarNode

- **Kind**: `value`
- **Signature**: `any`

### VaryingNode

- **Kind**: `value`
- **Signature**: `any`

### vectorComponents

- **Kind**: `value`
- **Signature**: `any`

### VelocityNode

- **Kind**: `value`
- **Signature**: `any`

### VertexColorNode

- **Kind**: `value`
- **Signature**: `any`

### ViewportDepthNode

- **Kind**: `value`
- **Signature**: `any`

### ViewportDepthTextureNode

- **Kind**: `value`
- **Signature**: `any`

### ViewportSharedTextureNode

- **Kind**: `value`
- **Signature**: `any`

### ViewportTextureNode

- **Kind**: `value`
- **Signature**: `any`

### VolumeNodeMaterial

- **Kind**: `value`
- **Signature**: `any`

### WebGLCubeRenderTarget

- **Kind**: `value`
- **Signature**: `any`

### WebGLRenderer

- **Kind**: `class`
- **Signature**: `class WebGLRenderer { recordRenderCallInfo(), compile(), compileAsync(), render(), [renderThreePostProcessing](), clear(), setRenderTarget(), waitForGPU() }`

### WebGLRendererParameters

- **Kind**: `interface`
- **Signature**: `interface WebGLRendererParameters { alpha?; premultipliedAlpha?; preserveDrawingBuffer?; powerPreference?; failIfMajorPerformanceCaveat?; precision?; context? }`

### WebGPURenderer

- **Kind**: `class`
- **Signature**: `class WebGPURenderer { setFx(), setVf(), init(), clampCt(), checkCt(), getClearColor(), getClearColor(), getClearColor() }`

### WebGPURendererParameters

- **Kind**: `interface`
- **Signature**: `interface WebGPURendererParameters { canvas?; forgeax? }`

### WorkgroupInfoNode

- **Kind**: `value`
- **Signature**: `any`
