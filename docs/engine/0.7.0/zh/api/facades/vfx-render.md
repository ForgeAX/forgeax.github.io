# @forgeax/engine/vfx-render

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 43 个导出

Downstream persistent GPU simulation and indirect renderer for cooked code-first particle effects.

```ts
import { ... } from '@forgeax/engine/vfx-render';
```

## 导出符号

### createCameraProvider

- **类型**: `function`
- **签名**: `(source: VfxDataInterfaceAvailabilitySource) => VfxDataInterfaceProvider<"camera">`

### createSceneDepthProvider

- **类型**: `function`
- **签名**: `(source: VfxDataInterfaceAvailabilitySource) => VfxDataInterfaceProvider<"scene-depth">`

### createStructuredInputProvider

- **类型**: `function`
- **签名**: `(source: { readonly snapshot: (generation: number, context?: VfxDataInterfaceCaptureContext) => Uint8Array | undefined; }) => VfxDataInterfaceProvider<"structured-input">`
- **说明**: Source POD snapshots, never caller-created GPU buffers.

### createTopologyResourcePlan

- **类型**: `function`
- **签名**: `(renderer: unknown) => Result<TopologyResourcePlan, TopologyResourceError>`

### createVfxDataInterfaceRegistry

- **类型**: `function`
- **签名**: `(initialProviders?: readonly VfxDataInterfaceProvider[]) => VfxDataInterfaceRegistry`

### createVfxRenderInspectSnapshot

- **类型**: `function`
- **签名**: `(input: VfxRenderInspectInput) => VfxRenderInspectSnapshot`

### createVfxRuntimeHost

- **类型**: `function`
- **签名**: `(options: VfxRuntimeHostOptions) => VfxRuntimeHost`

### createWaterSurfaceProvider

- **类型**: `function`
- **签名**: `(source: VfxWaterSurfaceAvailabilitySource) => VfxDataInterfaceProvider<"water-surface">`
- **说明**: One provider atomically binds the Water grid and its matching solver-normal view.

### encodeEventBuffer

- **类型**: `function`
- **签名**: `(intent: Pick<VfxGpuTickIntent, "emitter" | "channelInputs">) => Uint8Array`
- **说明**: Pack the tick inputs and GPU-produced events into one typed storage resource.

### encodeEventInputs

- **类型**: `function`
- **签名**: `(intent: Pick<VfxGpuTickIntent, "emitter" | "channelInputs">) => Uint8Array`

### eventCapacity

- **类型**: `function`
- **签名**: `(emitter: VfxGpuEmitterProgram) => number`

### eventInputCapacity

- **类型**: `function`
- **签名**: `(emitter: VfxGpuEmitterProgram) => number`

### gpuParticleRenderFeature

- **类型**: `function`
- **签名**: `(options: GpuParticleFeatureOptions) => VfxParticleRenderFeature`

### observeStagePlan

- **类型**: `function`
- **签名**: `(candidate: ReturnType<typeof validatedStagePlan>, generation: number, lastKnownGoodStage: VfxValidatedStagePlan | undefined) => VfxStagePlanObservation`

### PARTICLE_INPUT_SHADER_IDENTIFIERS

- **类型**: `const`
- **签名**: `Readonly<{ billboard: "forgeax::vfx-render.particles.billboard-inputs"; mesh: "forgeax::vfx-render.particles.mesh-inputs"; ribbon: "forgeax::vfx-render.particles.ribbon-inputs"; trail: "forgeax::vfx-…`
- **说明**: Built-in shader variants with one explicit vec4 material-input lane block.

### PARTICLE_SHADER_IDENTIFIERS

- **类型**: `const`
- **签名**: `Readonly<{ billboard: "forgeax::vfx-render.particles.billboard"; mesh: "forgeax::vfx-render.particles.mesh"; ribbon: "forgeax::vfx-render.particles.ribbon"; trail: "forgeax::vfx-render.particles.trai…`

### ParticleMaterialInputPreparationError

- **类型**: `interface`
- **签名**: `interface ParticleMaterialInputPreparationError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-material-input-missing' \| 'vfx-material-input-wrong-type' \| 'vfx-material-input-stale' \| 'vf…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly material?: ParticleRendererSourceV3['material']; readonly name?: string; readonly lane?:…` |

### ParticleRenderCamera

- **类型**: `interface`
- **签名**: `interface ParticleRenderCamera { position; right; up; viewProjection }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `Float32Array` |
| `right` | 是 | `Float32Array` |
| `up` | 是 | `Float32Array` |
| `viewProjection` | 是 | `Float32Array` |

### ParticleRenderCameraSource

- **类型**: `interface`
- **签名**: `interface ParticleRenderCameraSource { read }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `read` | 是 | `( world: World, views: readonly RenderFeatureExtractView[], ) => ParticleRenderCamera \| undefined` |

### PreparedParticleMaterialInputs

- **类型**: `interface`
- **签名**: `interface PreparedParticleMaterialInputs { definitions; lanes; stride }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `definitions` | 是 | `readonly MaterialParticleInput[]` |
| `lanes` | 是 | `number` |
| `stride` | 是 | `number` |

### prepareParticleMaterialInputs

- **类型**: `function`
- **签名**: `(renderer: ParticleRendererSourceV3, material: MaterialAsset | undefined, reflected?: readonly MaterialParticleInput[]) => Result<PreparedParticleMaterialInputs, ParticleMaterialInputPreparationError>`

### resolveBillboardAdvancedState

- **类型**: `function`
- **签名**: `(renderer: Extract<ParticleRendererSourceV3, { readonly kind: "billboard"; }>, sample: BillboardAdvancedSample) => ResultErr<{ code: "vfx-renderer-depth-missing"; expected: string; hint: string; deta…`

### stageDispatches

- **类型**: `function`
- **签名**: `(plan: VfxValidatedStagePlan, workgroups: number, bindings: RenderFeatureGpuBindingsRef) => readonly RenderFeatureGpuDispatch[]`

### topologyCapacitySnapshot

- **类型**: `function`
- **签名**: `(plan: TopologyResourcePlan, input: TopologyCapacityInput) => { readonly topology: "ribbon" | "trail" | "beam"; readonly capacity: number; readonly produced: number; readonly dropped: number; readonl…`

### topologyRecoveryHint

- **类型**: `function`
- **签名**: `(topology: ParticleTopologyKind, reason: "capacity" | "broken" | "degenerate" | "device") => string`

### validatedStagePlan

- **类型**: `function`
- **签名**: `(reflection: VfxGpuStageReflection[] | readonly VfxGpuStageReflection[] | undefined, generation: number) => { readonly ok: true; readonly value: VfxValidatedStagePlan; } | { readonly ok: false; reado…`
- **说明**: Validate the compiler reflection before a RenderFeature can contribute it.

### VFX_EVENT_BYTES

- **类型**: `const`
- **签名**: `32`

### VFX_EVENT_INPUT_BYTES

- **类型**: `const`
- **签名**: `32`

### VfxDataInterfaceAvailabilitySource

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceAvailabilitySource { available; sampleCount?; resource?; recovery?; retainRecovery? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `available` | 是 | `(generation: number, context?: VfxDataInterfaceCaptureContext) => boolean` |
| `sampleCount` | 否 | `1 \| 4` |
| `resource` | 否 | `( generation: number, context?: VfxDataInterfaceCaptureContext, ) => VfxDataInterfaceResource['reso…` |
| `recovery` | 否 | `( generation: number, context?: VfxDataInterfaceCaptureContext, ) => VfxDataInterfaceResource['reco…` |
| `retainRecovery` | 否 | `VfxDataInterfaceProvider['retainRecovery']` |

### VfxDataInterfaceProvider

- **类型**: `type`
- **签名**: `type VfxDataInterfaceProvider = { readonly id: string; readonly token: `vfx:${K}`; readonly kind: K; readonly bindingType: VfxDataInterfaceBindingTypeByKind[K]; readonly retainRecovery?: ( snapshot: …`

### VfxDataInterfaceRegistry

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceRegistry { providers; snapshot; register; retainRecovery; resolve }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `providers` | 是 | `readonly VfxDataInterfaceProvider[]` |
| `snapshot` | 是 | `\| { readonly generation: number; readonly result: Result<VfxDataInterfaceResolution, VfxDataInterfa…` |
| `register` | 是 | `(provider: VfxDataInterfaceProvider) => Result<void, VfxDataInterfaceError>` |
| `retainRecovery` | 是 | `(resource: VfxDataInterfaceResource) => Result<VfxDataInterfaceRecoveryLease \| undefined, VfxDataIn…` |
| `resolve` | 是 | `(requirements: readonly VfxDataInterfaceRequirement[], generation: number, conte…) => Result<VfxDataInterfaceResolution, VfxDataInterfaceError>` |

### VfxRenderObservation

- **类型**: `interface`
- **签名**: `interface VfxRenderObservation { frameNumber; dispatches; indirectDraws; subjectOutputs }`
- **说明**: Bounded receipt of VFX work that reached render-graph submission.

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameNumber` | 是 | `number` |
| `dispatches` | 是 | `number` |
| `indirectDraws` | 是 | `number` |
| `subjectOutputs` | 是 | `number` |

### VfxRuntimeHost

- **类型**: `interface`
- **签名**: `interface VfxRuntimeHost { feature; createRenderFeature; dataInterfaces; inspect; acquireControl; resolveDataInterfaces; attachWorld; detachWorld }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `feature` | 是 | `ReturnType<typeof gpuParticleRenderFeature>` |
| `createRenderFeature` | 是 | `(providers?: readonly VfxDataInterfaceProvider[]) => ReturnType<typeof gpuParticleRenderFeature>` |
| `dataInterfaces` | 是 | `VfxDataInterfaceRegistry` |
| `inspect` | 是 | `(world: World) => VfxRuntimeHostInspectSnapshot \| undefined` |
| `acquireControl` | 是 | `(world: World) => Result<VfxRuntimeHostControl, VfxRuntimeHostControlError>` |
| `resolveDataInterfaces` | 是 | `(input: { readonly requirements: readonly VfxDataInterfaceRequirement[]; readonl…) => Result<VfxDataInterfaceResolution, VfxDataInterfaceError>` |
| `attachWorld` | 是 | `(input: { readonly world: World; readonly assets: AssetRegistry; }) => Promise<Result<{ readonly state: 'attached' \| 'already-atta…` |
| `detachWorld` | 是 | `(input: { readonly world: World; }) => Promise<Result<{ readonly state: 'detached' \| 'not-attached…` |

### VfxRuntimeHostControl

- **类型**: `interface`
- **签名**: `interface VfxRuntimeHostControl { generation; replay; setEmitterSessionEnabled; setPlayerRenderConsumption; patchPlayerParameters; submitChannel }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `replay` | 是 | `(input: { readonly player: EntityHandle; readonly replayInput?: VfxReplayInput<V…) => Result<{ readonly state: 'queued'; readonly generation: num…` |
| `setEmitterSessionEnabled` | 是 | `(input: { readonly player: EntityHandle; readonly emitterId: string; readonly en…) => Result< { readonly state: 'enabled' \| 'disabled'; readonly …` |
| `setPlayerRenderConsumption` | 是 | `(input: { readonly player: EntityHandle; readonly enabled: boolean; }) => Result< { readonly state: 'enabled' \| 'paused'; readonly ge…` |
| `patchPlayerParameters` | 是 | `(input: { readonly player: EntityHandle; readonly values: Partial<VfxValueMap>; }) => Result< { readonly state: 'queued'; readonly generation: nu…` |
| `submitChannel` | 是 | `(input: { readonly player: EntityHandle; readonly channel: string; readonly payl…) => Result< { readonly state: 'queued'; readonly generation: nu…` |

### VfxRuntimeHostControlError

- **类型**: `interface`
- **签名**: `interface VfxRuntimeHostControlError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-host-control-world-detached' \| 'vfx-host-control-stale-generation' \| 'vfx-host-control-runti…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly requestedGeneration?: number; readonly currentGeneration?: number; readonly player?: Ent…` |

### VfxRuntimeHostError

- **类型**: `interface`
- **签名**: `interface VfxRuntimeHostError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-host-loader-install-failed' \| 'vfx-host-world-attach-failed' \| 'vfx-host-world-detach-failed'` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly cause: unknown }` |

### VfxRuntimeHostInspectSnapshot

- **类型**: `interface`
- **签名**: `interface VfxRuntimeHostInspectSnapshot { generation; renderGeneration; players; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `renderGeneration` | 是 | `number` |
| `players` | 是 | `readonly VfxGpuPlayerInspectSnapshot[]` |
| `diagnostics` | 是 | `readonly VfxGpuRuntimeDiagnostic[]` |

### VfxRuntimeHostOptions

- **类型**: `interface`
- **签名**: `interface VfxRuntimeHostOptions { dependencies?; isolateViewGraph?; instanceArenas?; nativePlanning?; retainedResources?; camera; sceneSdf?; maxQueuedTicks?, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `dependencies` | 否 | `readonly string[]` |
| `isolateViewGraph` | 否 | `boolean` |
| `instanceArenas` | 否 | `boolean` |
| `nativePlanning` | 否 | `boolean` |
| `retainedResources` | 否 | `boolean` |
| `camera` | 是 | `ParticleRenderCameraSource` |
| `sceneSdf` | 否 | `{ read( world: World, ): RenderFeatureSceneSdfDescriptor \| undefined; }` |
| `maxQueuedTicks` | 否 | `number` |
| `providers` | 否 | `readonly VfxDataInterfaceProvider[]` |
| `providersForWorld` | 否 | `(world: World) => readonly VfxDataInterfaceProvider[]` |

### VfxStagePlanError

- **类型**: `interface`
- **签名**: `interface VfxStagePlanError { code; stageId; hint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'stage-id-invalid' \| 'stage-entry-point-invalid' \| 'stage-domain-invalid' \| 'stage-resource-inval…` |
| `stageId` | 是 | `string` |
| `hint` | 是 | `string` |

### VfxStagePlanObservation

- **类型**: `interface`
- **签名**: `interface VfxStagePlanObservation { validatedStagePlan; stageReadiness; stageOutput; lastKnownGoodStage }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `validatedStagePlan` | 是 | `VfxValidatedStagePlan` |
| `stageReadiness` | 是 | `readonly VfxStageReadiness[]` |
| `stageOutput` | 是 | `'active' \| 'last-known-good' \| 'empty'` |
| `lastKnownGoodStage` | 是 | `\| { readonly fingerprint: string; readonly generation: number } \| undefined` |

### VfxStageReadiness

- **类型**: `interface`
- **签名**: `interface VfxStageReadiness { id; state; generation; lastKnownGoodGeneration?; retryable; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `state` | 是 | `'ready' \| 'candidate-rejected'` |
| `generation` | 是 | `number` |
| `lastKnownGoodGeneration` | 否 | `number` |
| `retryable` | 是 | `boolean` |
| `error` | 否 | `string` |

### VfxValidatedStagePlan

- **类型**: `interface`
- **签名**: `interface VfxValidatedStagePlan { stages; fingerprint; generation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stages` | 是 | `readonly VfxGpuStageReflection[]` |
| `fingerprint` | 是 | `string` |
| `generation` | 是 | `number` |

### VfxWaterSurfaceAvailabilitySource

- **类型**: `interface`
- **签名**: `interface VfxWaterSurfaceAvailabilitySource { available; surface }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `available` | 是 | `(generation: number) => boolean` |
| `surface` | 是 | `(generation: number) => \| { readonly identity: VfxWaterSurfaceIdentity; readonly grid: VfxDataInter…` |
