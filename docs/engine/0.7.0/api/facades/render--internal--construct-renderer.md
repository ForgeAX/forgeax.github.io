# @forgeax/engine/render/internal/construct-renderer

> ForgeAX Engine 0.7.0 · Tier: `game` · 11 exports

Canonical ECS render schemas and renderer boundary.

```ts
import { ... } from '@forgeax/engine/render/internal/construct-renderer';
```

## Exports

### BundlerOptions

- **Kind**: `interface`
- **Signature**: `interface BundlerOptions { importTransport?; shaderManifestUrl?; readShaderManifest?; prepareShaderProgramCompiler?; build? }`
- **Summary**: Host publication inputs and program services forwarded into renderer assembly.

| Member | Required | Type |
|---|---|---|
| `importTransport` | no | `ImportTransport \| undefined` |
| `shaderManifestUrl` | no | `string \| undefined` |
| `readShaderManifest` | no | `ShaderRegistryOptions['readText']` |
| `prepareShaderProgramCompiler` | no | `ShaderRegistryOptions['prepareProgramCompiler']` |
| `build` | no | `string \| undefined` |

### constructRendererHost

- **Kind**: `function`
- **Signature**: `(canvas: unknown, options?: RendererOptions, bundler?: RendererHostBundlerOptions, backend?: RhiBackendPack) => Promise<RenderResult<RendererHostAssembly, RenderError | EngineEnvironmentError>>`

### EngineEnvironmentError

- **Kind**: `class`
- **Signature**: `class EngineEnvironmentError`

### EngineEnvironmentErrorDetail

- **Kind**: `interface`
- **Signature**: `interface EngineEnvironmentErrorDetail { webgpuError?; wgpuError? }`

| Member | Required | Type |
|---|---|---|
| `webgpuError` | no | `RhiError \| Error \| undefined` |
| `wgpuError` | no | `RhiError \| Error \| undefined` |

### loadRhiPack

- **Kind**: `function`
- **Signature**: `(mod: Record<string, unknown>, instrumentation?: RhiBackendPack["instrumentation"]) => RhiBackendPack`
- **Summary**: Project a backend module into the Render-owned injected pack contract.

### RendererFeatureAssemblyHost

- **Kind**: `type`
- **Signature**: `type RendererFeatureAssemblyHost = Pick< RendererLegacyHostAdapter, 'installRenderFeature' | 'uninstallRenderFeature' >`

### RendererHostAssembly

- **Kind**: `interface`
- **Signature**: `interface RendererHostAssembly { renderer; initialization; debugDrawHost; featureHost; assets }`

| Member | Required | Type |
|---|---|---|
| `renderer` | yes | `Renderer` |
| `initialization` | yes | `Promise<RenderResult<void, RenderError>>` |
| `debugDrawHost` | yes | `RendererHostImplementation` |
| `featureHost` | yes | `RendererFeatureAssemblyHost` |
| `assets` | yes | `AssetRegistry` |

### RendererHostBundlerOptions

- **Kind**: `interface`
- **Signature**: `interface RendererHostBundlerOptions { admittedShaderCatalog?; onDeviceAdmitted? }`
- **Summary**: CPU publication already admitted by this exact renderer realm.

| Member | Required | Type |
|---|---|---|
| `admittedShaderCatalog` | no | `ShaderRegistry` |
| `onDeviceAdmitted` | no | `(device: Pick<RhiDevice, 'caps' \| 'limits'>) => void` |

### RendererLegacyHostAdapter

- **Kind**: `interface`
- **Signature**: `interface RendererLegacyHostAdapter { attachScene; detachScene; draw; observeCurrentFrame; getCurrentGraphTarget; requestGraphTargetCapture; cancelGraphTargetCapture; onLost, … (+19) }`

| Member | Required | Type |
|---|---|---|
| `attachScene` | yes | `(world: World) => RenderResult<void, RhiError>` |
| `detachScene` | yes | `(world: World) => void` |
| `draw` | yes | `(input: RenderFrameInput \| PublishedRenderFrameInput) => RenderResult<void \| FrameReceipt, RhiError \| RenderError>` |
| `observeCurrentFrame` | yes | `(options: FrameObservationOptions) => Promise<RenderResult<FrameObservation, ObservationUnavailab…` |
| `getCurrentGraphTarget` | yes | `(name: string) => CurrentGraphTarget \| undefined` |
| `requestGraphTargetCapture` | yes | `(request: GraphTargetCaptureRequest) => void` |
| `cancelGraphTargetCapture` | yes | `(request: GraphTargetCaptureRequest) => void` |
| `onLost` | yes | `(listener: RendererLostListener) => () => void` |
| `onError` | yes | `(listener: RendererErrorListener) => () => void` |
| `health` | yes | `() => HealthSnapshot` |
| `frustumStats` | yes | `{ readonly culled: number; readonly total: number }` |
| `visibilityStats` | yes | `{ readonly explicitlyHidden: number }` |
| `renderScene` | yes | `RenderSceneInspection` |
| `meshMaterialBindings` | yes | `readonly MeshMaterialBindingObservation[]` |
| `perFramePassNames` | yes | `readonly string[]` |
| `renderFeatureDiagnostics` | yes | `() => readonly RenderFeatureDiagnostics[]` |
| `configureStandard` | yes | `(config: RenderPipelineAsset['config']) => void` |
| `setGtaoExecutionOverrideForConformance` | yes | `(override: 'fragment' \| 'compute' \| undefined) => void` |
| `armGtaoCandidatePreparationFailureForConformance` | yes | `() => void` |
| `setClusterWorkObservationForConformance` | yes | `(enabled: boolean) => void` |
| `clusterWorkObservationForConformance` | yes | `() => ClusterWorkObservation \| undefined` |
| `clusterWorkFrameTraceForConformance` | yes | `() => ClusterWorkFrameTrace \| undefined` |
| `setFeatureGraphTraceForConformance` | yes | `(featureIdentity: string \| undefined) => void` |
| `featureGraphTraceForConformance` | yes | `() => ReturnType< typeof readFeatureGraphConformanceTrace >` |
| `installRenderFeature` | yes | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |
| `uninstallRenderFeature` | yes | `(feature: RenderFeature<unknown>) => Promise<RenderResult<void, RenderError>>` |
| `bindGroupCounts` | yes | `{ readonly createBindGroup: number; readonly keys: readonly string[] }` |

### RhiBackendInstrumentation

- **Kind**: `interface`
- **Signature**: `interface RhiBackendInstrumentation { resolvePipelineReference?; isCaptureGenerationCurrent?; resolveSurfaceDevice?; beforeSubmit?; deviceLost?; onFrameBoundary?; onDeviceLost? }`
- **Summary**: Optional host hooks for recorder and device-lifecycle capabilities.

| Member | Required | Type |
|---|---|---|
| `resolvePipelineReference` | no | `( device: RhiDevice, pipeline: RenderPipeline, ) => RecordedPipelineReference \| undefined` |
| `isCaptureGenerationCurrent` | no | `(generation: number) => boolean` |
| `resolveSurfaceDevice` | no | `(device: RhiDevice) => Result<RhiDevice, RhiError>` |
| `beforeSubmit` | no | `(device: RhiDevice) => RhiError \| undefined` |
| `deviceLost` | no | `(device: RhiDevice) => RhiDevice['lost']` |
| `onFrameBoundary` | no | `() => void` |
| `onDeviceLost` | no | `() => void` |

### RhiBackendPack

- **Kind**: `interface`
- **Signature**: `interface RhiBackendPack { rhi; createShaderModule?; prepareShaderModule?; createShaderModuleImmediate?; translateErrorEventToRhiError?; disposeDevice?; _internal_getRawDevice?; instrumentation? }`
- **Summary**: Runtime-owned backend services injected into the render assembly.

| Member | Required | Type |
|---|---|---|
| `rhi` | yes | `RhiInstance & { readonly acquireCanvasContext: (canvas: RhiCanvasTarget) => Result<RhiCanvasContext…` |
| `createShaderModule` | no | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Promise<Result<Shader…` |
| `prepareShaderModule` | no | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result< { readonly mo…` |
| `createShaderModuleImmediate` | no | `( device: RhiDevice, desc: { code: string; label?: string \| undefined }, ) => Result<ShaderModule, …` |
| `translateErrorEventToRhiError` | no | `(event: unknown) => { readonly ok: false; readonly error: RhiError; }` |
| `disposeDevice` | no | `(device: RhiDevice) => void` |
| `_internal_getRawDevice` | no | `(device: RhiDevice) => unknown \| undefined` |
| `instrumentation` | no | `RhiBackendInstrumentation` |
