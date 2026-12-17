# @forgeax/engine/vfx-render

> ForgeAX Engine 0.7.0 · Tier: `game` · 43 exports

Downstream persistent GPU simulation and indirect renderer for cooked code-first particle effects.

```ts
import { ... } from '@forgeax/engine/vfx-render';
```

## Exports

### createCameraProvider

- **Kind**: `function`
- **Signature**: `(source: VfxDataInterfaceAvailabilitySource) => VfxDataInterfaceProvider<"camera">`

### createSceneDepthProvider

- **Kind**: `function`
- **Signature**: `(source: VfxDataInterfaceAvailabilitySource) => VfxDataInterfaceProvider<"scene-depth">`

### createStructuredInputProvider

- **Kind**: `function`
- **Signature**: `(source: { readonly snapshot: (generation: number, context?: VfxDataInterfaceCaptureContext) => Uint8Array | undefined; }) => VfxDataInterfaceProvider<"structured-input">`
- **Summary**: Source POD snapshots, never caller-created GPU buffers.

### createTopologyResourcePlan

- **Kind**: `function`
- **Signature**: `(renderer: unknown) => Result<TopologyResourcePlan, TopologyResourceError>`

### createVfxDataInterfaceRegistry

- **Kind**: `function`
- **Signature**: `(initialProviders?: readonly VfxDataInterfaceProvider[]) => VfxDataInterfaceRegistry`

### createVfxRenderInspectSnapshot

- **Kind**: `function`
- **Signature**: `(input: VfxRenderInspectInput) => VfxRenderInspectSnapshot`

### createVfxRuntimeHost

- **Kind**: `function`
- **Signature**: `(options: VfxRuntimeHostOptions) => VfxRuntimeHost`

### createWaterSurfaceProvider

- **Kind**: `function`
- **Signature**: `(source: VfxWaterSurfaceAvailabilitySource) => VfxDataInterfaceProvider<"water-surface">`
- **Summary**: One provider atomically binds the Water grid and its matching solver-normal view.

### encodeEventBuffer

- **Kind**: `function`
- **Signature**: `(intent: Pick<VfxGpuTickIntent, "emitter" | "channelInputs">) => Uint8Array`
- **Summary**: Pack the tick inputs and GPU-produced events into one typed storage resource.

### encodeEventInputs

- **Kind**: `function`
- **Signature**: `(intent: Pick<VfxGpuTickIntent, "emitter" | "channelInputs">) => Uint8Array`

### eventCapacity

- **Kind**: `function`
- **Signature**: `(emitter: VfxGpuEmitterProgram) => number`

### eventInputCapacity

- **Kind**: `function`
- **Signature**: `(emitter: VfxGpuEmitterProgram) => number`

### gpuParticleRenderFeature

- **Kind**: `function`
- **Signature**: `(options: GpuParticleFeatureOptions) => VfxParticleRenderFeature`

### observeStagePlan

- **Kind**: `function`
- **Signature**: `(candidate: ReturnType<typeof validatedStagePlan>, generation: number, lastKnownGoodStage: VfxValidatedStagePlan | undefined) => VfxStagePlanObservation`

### PARTICLE_INPUT_SHADER_IDENTIFIERS

- **Kind**: `const`
- **Signature**: `Readonly<{ billboard: "forgeax::vfx-render.particles.billboard-inputs"; mesh: "forgeax::vfx-render.particles.mesh-inputs"; ribbon: "forgeax::vfx-render.particles.ribbon-inputs"; trail: "forgeax::vfx-…`
- **Summary**: Built-in shader variants with one explicit vec4 material-input lane block.

### PARTICLE_SHADER_IDENTIFIERS

- **Kind**: `const`
- **Signature**: `Readonly<{ billboard: "forgeax::vfx-render.particles.billboard"; mesh: "forgeax::vfx-render.particles.mesh"; ribbon: "forgeax::vfx-render.particles.ribbon"; trail: "forgeax::vfx-render.particles.trai…`

### ParticleMaterialInputPreparationError

- **Kind**: `interface`
- **Signature**: `interface ParticleMaterialInputPreparationError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-material-input-missing' \| 'vfx-material-input-wrong-type' \| 'vfx-material-input-stale' \| 'vf…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly material?: ParticleRendererSourceV3['material']; readonly name?: string; readonly lane?:…` |

### ParticleRenderCamera

- **Kind**: `interface`
- **Signature**: `interface ParticleRenderCamera { position; right; up; viewProjection }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `Float32Array` |
| `right` | yes | `Float32Array` |
| `up` | yes | `Float32Array` |
| `viewProjection` | yes | `Float32Array` |

### ParticleRenderCameraSource

- **Kind**: `interface`
- **Signature**: `interface ParticleRenderCameraSource { read }`

| Member | Required | Type |
|---|---|---|
| `read` | yes | `( world: World, views: readonly RenderFeatureExtractView[], ) => ParticleRenderCamera \| undefined` |

### PreparedParticleMaterialInputs

- **Kind**: `interface`
- **Signature**: `interface PreparedParticleMaterialInputs { definitions; lanes; stride }`

| Member | Required | Type |
|---|---|---|
| `definitions` | yes | `readonly MaterialParticleInput[]` |
| `lanes` | yes | `number` |
| `stride` | yes | `number` |

### prepareParticleMaterialInputs

- **Kind**: `function`
- **Signature**: `(renderer: ParticleRendererSourceV3, material: MaterialAsset | undefined, reflected?: readonly MaterialParticleInput[]) => Result<PreparedParticleMaterialInputs, ParticleMaterialInputPreparationError>`

### resolveBillboardAdvancedState

- **Kind**: `function`
- **Signature**: `(renderer: Extract<ParticleRendererSourceV3, { readonly kind: "billboard"; }>, sample: BillboardAdvancedSample) => ResultErr<{ code: "vfx-renderer-depth-missing"; expected: string; hint: string; deta…`

### stageDispatches

- **Kind**: `function`
- **Signature**: `(plan: VfxValidatedStagePlan, workgroups: number, bindings: RenderFeatureGpuBindingsRef) => readonly RenderFeatureGpuDispatch[]`

### topologyCapacitySnapshot

- **Kind**: `function`
- **Signature**: `(plan: TopologyResourcePlan, input: TopologyCapacityInput) => { readonly topology: "ribbon" | "trail" | "beam"; readonly capacity: number; readonly produced: number; readonly dropped: number; readonl…`

### topologyRecoveryHint

- **Kind**: `function`
- **Signature**: `(topology: ParticleTopologyKind, reason: "capacity" | "broken" | "degenerate" | "device") => string`

### validatedStagePlan

- **Kind**: `function`
- **Signature**: `(reflection: VfxGpuStageReflection[] | readonly VfxGpuStageReflection[] | undefined, generation: number) => { readonly ok: true; readonly value: VfxValidatedStagePlan; } | { readonly ok: false; reado…`
- **Summary**: Validate the compiler reflection before a RenderFeature can contribute it.

### VFX_EVENT_BYTES

- **Kind**: `const`
- **Signature**: `32`

### VFX_EVENT_INPUT_BYTES

- **Kind**: `const`
- **Signature**: `32`

### VfxDataInterfaceAvailabilitySource

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceAvailabilitySource { available; sampleCount?; resource?; recovery?; retainRecovery? }`

| Member | Required | Type |
|---|---|---|
| `available` | yes | `(generation: number, context?: VfxDataInterfaceCaptureContext) => boolean` |
| `sampleCount` | no | `1 \| 4` |
| `resource` | no | `( generation: number, context?: VfxDataInterfaceCaptureContext, ) => VfxDataInterfaceResource['reso…` |
| `recovery` | no | `( generation: number, context?: VfxDataInterfaceCaptureContext, ) => VfxDataInterfaceResource['reco…` |
| `retainRecovery` | no | `VfxDataInterfaceProvider['retainRecovery']` |

### VfxDataInterfaceProvider

- **Kind**: `type`
- **Signature**: `type VfxDataInterfaceProvider = { readonly id: string; readonly token: `vfx:${K}`; readonly kind: K; readonly bindingType: VfxDataInterfaceBindingTypeByKind[K]; readonly retainRecovery?: ( snapshot: …`

### VfxDataInterfaceRegistry

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceRegistry { providers; snapshot; register; retainRecovery; resolve }`

| Member | Required | Type |
|---|---|---|
| `providers` | yes | `readonly VfxDataInterfaceProvider[]` |
| `snapshot` | yes | `\| { readonly generation: number; readonly result: Result<VfxDataInterfaceResolution, VfxDataInterfa…` |
| `register` | yes | `(provider: VfxDataInterfaceProvider) => Result<void, VfxDataInterfaceError>` |
| `retainRecovery` | yes | `(resource: VfxDataInterfaceResource) => Result<VfxDataInterfaceRecoveryLease \| undefined, VfxDataIn…` |
| `resolve` | yes | `(requirements: readonly VfxDataInterfaceRequirement[], generation: number, conte…) => Result<VfxDataInterfaceResolution, VfxDataInterfaceError>` |

### VfxRenderObservation

- **Kind**: `interface`
- **Signature**: `interface VfxRenderObservation { frameNumber; dispatches; indirectDraws; subjectOutputs }`
- **Summary**: Bounded receipt of VFX work that reached render-graph submission.

| Member | Required | Type |
|---|---|---|
| `frameNumber` | yes | `number` |
| `dispatches` | yes | `number` |
| `indirectDraws` | yes | `number` |
| `subjectOutputs` | yes | `number` |

### VfxRuntimeHost

- **Kind**: `interface`
- **Signature**: `interface VfxRuntimeHost { feature; createRenderFeature; dataInterfaces; inspect; acquireControl; resolveDataInterfaces; attachWorld; detachWorld }`

| Member | Required | Type |
|---|---|---|
| `feature` | yes | `ReturnType<typeof gpuParticleRenderFeature>` |
| `createRenderFeature` | yes | `(providers?: readonly VfxDataInterfaceProvider[]) => ReturnType<typeof gpuParticleRenderFeature>` |
| `dataInterfaces` | yes | `VfxDataInterfaceRegistry` |
| `inspect` | yes | `(world: World) => VfxRuntimeHostInspectSnapshot \| undefined` |
| `acquireControl` | yes | `(world: World) => Result<VfxRuntimeHostControl, VfxRuntimeHostControlError>` |
| `resolveDataInterfaces` | yes | `(input: { readonly requirements: readonly VfxDataInterfaceRequirement[]; readonl…) => Result<VfxDataInterfaceResolution, VfxDataInterfaceError>` |
| `attachWorld` | yes | `(input: { readonly world: World; readonly assets: AssetRegistry; }) => Promise<Result<{ readonly state: 'attached' \| 'already-atta…` |
| `detachWorld` | yes | `(input: { readonly world: World; }) => Promise<Result<{ readonly state: 'detached' \| 'not-attached…` |

### VfxRuntimeHostControl

- **Kind**: `interface`
- **Signature**: `interface VfxRuntimeHostControl { generation; replay; setEmitterSessionEnabled; setPlayerRenderConsumption; patchPlayerParameters; submitChannel }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `replay` | yes | `(input: { readonly player: EntityHandle; readonly replayInput?: VfxReplayInput<V…) => Result<{ readonly state: 'queued'; readonly generation: num…` |
| `setEmitterSessionEnabled` | yes | `(input: { readonly player: EntityHandle; readonly emitterId: string; readonly en…) => Result< { readonly state: 'enabled' \| 'disabled'; readonly …` |
| `setPlayerRenderConsumption` | yes | `(input: { readonly player: EntityHandle; readonly enabled: boolean; }) => Result< { readonly state: 'enabled' \| 'paused'; readonly ge…` |
| `patchPlayerParameters` | yes | `(input: { readonly player: EntityHandle; readonly values: Partial<VfxValueMap>; }) => Result< { readonly state: 'queued'; readonly generation: nu…` |
| `submitChannel` | yes | `(input: { readonly player: EntityHandle; readonly channel: string; readonly payl…) => Result< { readonly state: 'queued'; readonly generation: nu…` |

### VfxRuntimeHostControlError

- **Kind**: `interface`
- **Signature**: `interface VfxRuntimeHostControlError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-host-control-world-detached' \| 'vfx-host-control-stale-generation' \| 'vfx-host-control-runti…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly requestedGeneration?: number; readonly currentGeneration?: number; readonly player?: Ent…` |

### VfxRuntimeHostError

- **Kind**: `interface`
- **Signature**: `interface VfxRuntimeHostError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-host-loader-install-failed' \| 'vfx-host-world-attach-failed' \| 'vfx-host-world-detach-failed'` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly cause: unknown }` |

### VfxRuntimeHostInspectSnapshot

- **Kind**: `interface`
- **Signature**: `interface VfxRuntimeHostInspectSnapshot { generation; renderGeneration; players; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `renderGeneration` | yes | `number` |
| `players` | yes | `readonly VfxGpuPlayerInspectSnapshot[]` |
| `diagnostics` | yes | `readonly VfxGpuRuntimeDiagnostic[]` |

### VfxRuntimeHostOptions

- **Kind**: `interface`
- **Signature**: `interface VfxRuntimeHostOptions { dependencies?; isolateViewGraph?; instanceArenas?; nativePlanning?; retainedResources?; camera; sceneSdf?; maxQueuedTicks?, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `dependencies` | no | `readonly string[]` |
| `isolateViewGraph` | no | `boolean` |
| `instanceArenas` | no | `boolean` |
| `nativePlanning` | no | `boolean` |
| `retainedResources` | no | `boolean` |
| `camera` | yes | `ParticleRenderCameraSource` |
| `sceneSdf` | no | `{ read( world: World, ): RenderFeatureSceneSdfDescriptor \| undefined; }` |
| `maxQueuedTicks` | no | `number` |
| `providers` | no | `readonly VfxDataInterfaceProvider[]` |
| `providersForWorld` | no | `(world: World) => readonly VfxDataInterfaceProvider[]` |

### VfxStagePlanError

- **Kind**: `interface`
- **Signature**: `interface VfxStagePlanError { code; stageId; hint }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'stage-id-invalid' \| 'stage-entry-point-invalid' \| 'stage-domain-invalid' \| 'stage-resource-inval…` |
| `stageId` | yes | `string` |
| `hint` | yes | `string` |

### VfxStagePlanObservation

- **Kind**: `interface`
- **Signature**: `interface VfxStagePlanObservation { validatedStagePlan; stageReadiness; stageOutput; lastKnownGoodStage }`

| Member | Required | Type |
|---|---|---|
| `validatedStagePlan` | yes | `VfxValidatedStagePlan` |
| `stageReadiness` | yes | `readonly VfxStageReadiness[]` |
| `stageOutput` | yes | `'active' \| 'last-known-good' \| 'empty'` |
| `lastKnownGoodStage` | yes | `\| { readonly fingerprint: string; readonly generation: number } \| undefined` |

### VfxStageReadiness

- **Kind**: `interface`
- **Signature**: `interface VfxStageReadiness { id; state; generation; lastKnownGoodGeneration?; retryable; error? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `state` | yes | `'ready' \| 'candidate-rejected'` |
| `generation` | yes | `number` |
| `lastKnownGoodGeneration` | no | `number` |
| `retryable` | yes | `boolean` |
| `error` | no | `string` |

### VfxValidatedStagePlan

- **Kind**: `interface`
- **Signature**: `interface VfxValidatedStagePlan { stages; fingerprint; generation }`

| Member | Required | Type |
|---|---|---|
| `stages` | yes | `readonly VfxGpuStageReflection[]` |
| `fingerprint` | yes | `string` |
| `generation` | yes | `number` |

### VfxWaterSurfaceAvailabilitySource

- **Kind**: `interface`
- **Signature**: `interface VfxWaterSurfaceAvailabilitySource { available; surface }`

| Member | Required | Type |
|---|---|---|
| `available` | yes | `(generation: number) => boolean` |
| `surface` | yes | `(generation: number) => \| { readonly identity: VfxWaterSurfaceIdentity; readonly grid: VfxDataInter…` |
