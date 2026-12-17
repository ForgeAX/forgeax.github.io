# @forgeax/engine/render/internal/construct-renderer

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 11 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/render/internal/construct-renderer';
```

## 导出符号

### BundlerOptions

- **类型**: `interface`
- **签名**: `interface BundlerOptions { importTransport?; shaderManifestUrl?; readShaderManifest?; prepareShaderProgramCompiler?; build? }`
- **说明**: Host publication inputs and program services forwarded into renderer assembly.

| 成员 | 必填 | 类型 |
|---|---|---|
| `importTransport` | 否 | `ImportTransport \| undefined` |
| `shaderManifestUrl` | 否 | `string \| undefined` |
| `readShaderManifest` | 否 | `ShaderRegistryOptions['readText']` |
| `prepareShaderProgramCompiler` | 否 | `ShaderRegistryOptions['prepareProgramCompiler']` |
| `build` | 否 | `string \| undefined` |

### constructRendererHost

- **类型**: `function`
- **签名**: `(canvas: unknown, options?: RendererOptions, bundler?: RendererHostBundlerOptions, backend?: RhiBackendPack) => Promise<RenderResult<RendererHostAssembly, RenderError | EngineEnvironmentError>>`

### EngineEnvironmentError

- **类型**: `class`
- **签名**: `class EngineEnvironmentError`

### EngineEnvironmentErrorDetail

- **类型**: `interface`
- **签名**: `interface EngineEnvironmentErrorDetail { webgpuError?; wgpuError? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `webgpuError` | 否 | `RhiError \| Error \| undefined` |
| `wgpuError` | 否 | `RhiError \| Error \| undefined` |

### loadRhiPack

- **类型**: `function`
- **签名**: `(mod: Record<string, unknown>, instrumentation?: RhiBackendPack["instrumentation"]) => RhiBackendPack`
- **说明**: Project a backend module into the Render-owned injected pack contract.

### RendererFeatureAssemblyHost

- **类型**: `type`
- **签名**: `type RendererFeatureAssemblyHost = Pick< RendererLegacyHostAdapter, 'installRenderFeature' | 'uninstallRenderFeature' >`

### RendererHostAssembly

- **类型**: `interface`
- **签名**: `interface RendererHostAssembly { renderer; initialization; debugDrawHost; featureHost; assets }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `renderer` | 是 | `Renderer` |
| `initialization` | 是 | `Promise<RenderResult<void, RenderError>>` |
| `debugDrawHost` | 是 | `RendererHostImplementation` |
| `featureHost` | 是 | `RendererFeatureAssemblyHost` |
| `assets` | 是 | `AssetRegistry` |

### RendererHostBundlerOptions

- **类型**: `interface`
- **签名**: `interface RendererHostBundlerOptions { admittedShaderCatalog?; onDeviceAdmitted? }`
- **说明**: CPU publication already admitted by this exact renderer realm.

| 成员 | 必填 | 类型 |
|---|---|---|
| `admittedShaderCatalog` | 否 | `ShaderRegistry` |
| `onDeviceAdmitted` | 否 | `(device: Pick<RhiDevice, 'caps' \| 'limits'>) => void` |

### RendererLegacyHostAdapter

- **类型**: `interface`
- **签名**: `interface RendererLegacyHostAdapter { attachScene; detachScene; draw; observeCurrentFrame; getCurrentGraphTarget; requestGraphTargetCapture; cancelGraphTargetCapture; onLost, … (+19) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `attachScene` | 是 | `(world: World) => RenderResult<void, RhiError>` |
| `detachScene` | 是 | `(world: World) => void` |
| `draw` | 是 | `(input: RenderFrameInput \| PublishedRenderFrameInput) => RenderResult<void \| FrameReceipt, RhiError \| RenderError>` |
| `observeCurrentFrame` | 是 | `(options: FrameObservationOptions) => Promise<RenderResult<FrameObservation, ObservationUnavailab…` |
| `getCurrentGraphTarget` | 是 | `(name: string) => CurrentGraphTarget \| undefined` |
| `requestGraphTargetCapture` | 是 | `(request: GraphTargetCaptureRequest) => void` |
| `cancelGraphTargetCapture` | 是 | `(request: GraphTargetCaptureRequest) => void` |
| `onLost` | 是 | `(listener: RendererLostListener) => () => void` |
| `onError` | 是 | `(listener: RendererErrorListener) => () => void` |
| `health` | 是 | `() => HealthSnapshot` |
| `frustumStats` | 是 | `{ readonly culled: number; readonly total: number }` |
| `visibilityStats` | 是 | `{ readonly explicitlyHidden: number }` |
| `renderScene` | 是 | `RenderSceneInspection` |
| `meshMaterialBindings` | 是 | `readonly MeshMaterialBindingObservation[]` |
| `perFramePassNames` | 是 | `readonly string[]` |
| `renderFeatureDiagnostics` | 是 | `() => readonly RenderFeatureDiagnostics[]` |
| `configureStandard` | 是 | `(config: RenderPipelineAsset['config']) => void` |
| `setGtaoExecutionOverrideForConformance` | 是 | `(override: 'fragment' \| 'compute' \| undefined) => void` |
| `armGtaoCandidatePreparationFailureForConformance` | 是 | `() => void` |
| `setClusterWorkObservationForConformance` | 是 | `(enabled: boolean) => void` |
| `clusterWorkObservationForConformance` | 是 | `() => ClusterWorkObservation \| undefined` |
| `clusterWorkFrameTraceForConformance` | 是 | `() => ClusterWorkFrameTrace \| undefined` |
| `setFeatureGraphTraceForConformance` | 是 | `(featureIdentity: string \| undefined) => void` |
| `featureGraphTraceForConformance` | 是 | `() => ReturnType< typeof readFeatureGraphConformanceTrace >` |
| `installRenderFeature` | 是 | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |
| `uninstallRenderFeature` | 是 | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |
| `bindGroupCounts` | 是 | `{ readonly createBindGroup: number; readonly keys: readonly string[] }` |

### RhiBackendInstrumentation

- **类型**: `interface`
- **签名**: `interface RhiBackendInstrumentation { resolvePipelineReference?; isCaptureGenerationCurrent?; resolveSurfaceDevice?; beforeSubmit?; deviceLost?; onFrameBoundary?; onDeviceLost? }`
- **说明**: Optional host hooks for recorder and device-lifecycle capabilities.

| 成员 | 必填 | 类型 |
|---|---|---|
| `resolvePipelineReference` | 否 | `( device: RhiDevice, pipeline: RenderPipeline, ) => RecordedPipelineReference \| undefined` |
| `isCaptureGenerationCurrent` | 否 | `(generation: number) => boolean` |
| `resolveSurfaceDevice` | 否 | `(device: RhiDevice) => Result<RhiDevice, RhiError>` |
| `beforeSubmit` | 否 | `(device: RhiDevice) => RhiError \| undefined` |
| `deviceLost` | 否 | `(device: RhiDevice) => RhiDevice['lost']` |
| `onFrameBoundary` | 否 | `() => void` |
| `onDeviceLost` | 否 | `() => void` |

### RhiBackendPack

- **类型**: `interface`
- **签名**: `interface RhiBackendPack { rhi; createShaderModule?; prepareShaderModule?; createShaderModuleImmediate?; translateErrorEventToRhiError?; disposeDevice?; _internal_getRawDevice?; instrumentation? }`
- **说明**: Runtime-owned backend services injected into the render assembly.

| 成员 | 必填 | 类型 |
|---|---|---|
| `rhi` | 是 | `RhiInstance & { readonly acquireCanvasContext: (canvas: RhiCanvasTarget) => Result<RhiCanvasContext…` |
| `createShaderModule` | 否 | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Promise<Result<Shader…` |
| `prepareShaderModule` | 否 | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result< { readonly mo…` |
| `createShaderModuleImmediate` | 否 | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result<ShaderModule, …` |
| `translateErrorEventToRhiError` | 否 | `(event: unknown) => { readonly ok: false; readonly error: RhiError; }` |
| `disposeDevice` | 否 | `(device: RhiDevice) => void` |
| `_internal_getRawDevice` | 否 | `(device: RhiDevice) => unknown \| undefined` |
| `instrumentation` | 否 | `RhiBackendInstrumentation` |
