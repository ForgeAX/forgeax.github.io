# @forgeax/engine/vfx

> ForgeAX Engine 0.7.0 · Tier: `game` · 152 exports

Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts.

```ts
import { ... } from '@forgeax/engine/vfx';
```

## Exports

### acquireVfxGpuEventChannel

- **Kind**: `function`
- **Signature**: `(world: World, channel: number, capacity: number) => ResultErr<{ code: "vfx-output-not-owned"; expected: string; hint: string; detail: { channel: number; }; }> | ResultErr<{ code: "vfx-output-channel…`
- **Summary**: Channel contributions share the one native buffer/transport, with independent per-frame quotas.

### buildVfxRecoveryIntents

- **Kind**: `function`
- **Signature**: `<T extends Omit<VfxGpuTickIntent, "effect" | "forceFields">>(latest: T | undefined, exactInputs?: readonly T[]) => readonly T[]`

### createParticleEffectInstance

- **Kind**: `function`
- **Signature**: `<Values extends VfxValueMap>(contract: VfxEffectContract<Values>, options?: VfxInstanceOptions<Values>) => ParticleEffectInstance<Values>`

### createVfxEffectContract

- **Kind**: `function`
- **Signature**: `<Values extends VfxValueMap = Readonly<Record<string, VfxValue>>>(reflection: VfxEffectReflection) => VfxEffectContract<Values>`

### createVfxGpuEventOutput

- **Kind**: `function`
- **Signature**: `(world: World, capacity: number) => ResultErr<{ code: "vfx-output-capacity-invalid"; expected: string; hint: string; detail: { capacity: number; }; }> | ResultErr<{ code: "vfx-output-already-owned"; …`
- **Summary**: A bounded stream of GPU-produced events, never a particle-state mirror.

### createVfxInspectSnapshot

- **Kind**: `function`
- **Signature**: `(input: VfxInspectSnapshotInput) => { readonly error?: { readonly code: string; readonly expected: string; readonly hint: string; readonly detail: unknown; } | undefined; readonly gpuTiming?: {} | nu…`

### createVfxStructuredInputBank

- **Kind**: `function`
- **Signature**: `(options: { readonly recordStrideBytes: number; readonly capacity: number; }) => Result<VfxStructuredInputBank, VfxDataInterfaceError>`
- **Summary**: CPU author observations; allocation and upload of GPU storage stay in Render.

### defaultParticleRendererAttributes

- **Kind**: `function`
- **Signature**: `(kind: ParticleRendererSourceV3["kind"]) => ParticleRendererSemanticMap`
- **Summary**: Default mapping for fields with implicit runtime behavior; overrides merge in the compiler.

### defineParticleEffectSourceV3

- **Kind**: `function`
- **Signature**: `<T extends ParticleEffectSourceV3>(source: T) => T`

### deriveVfxCustomLayout

- **Kind**: `function`
- **Signature**: `(struct: VfxReflectedStruct, maxLanes?: number) => VfxCustomLayout`
- **Summary**: Re-derive custom offsets from reflected fields and reject the bounded renderer budget.

### describeVfxGpuEffect

- **Kind**: `function`
- **Signature**: `(effect: VfxGpuEffectAsset) => VfxAuthoringDescriptor`
- **Summary**: Project the cooked runtime asset into a compiler-free, UI-neutral authoring read model.

### exactVfxRecoveryInputs

- **Kind**: `function`
- **Signature**: `<T extends Omit<VfxGpuTickIntent, "effect" | "forceFields">>(latest: T, inputs: readonly T[]) => Result<readonly T[], VfxGpuRecoveryError>`

### GpuSlotAllocatorSource

- **Kind**: `interface`
- **Signature**: `interface GpuSlotAllocatorSource { acquire?; control?; state; commands; maxCommandCount }`
- **Summary**: Persistent GPU slots, independently of the ordinary scheduled spawn stream.

| Member | Required | Type |
|---|---|---|
| `acquire` | no | `string` |
| `control` | no | `string` |
| `state` | yes | `{ readonly active: string; readonly priority: string; readonly cursor: string; readonly sequence: s…` |
| `commands` | yes | `readonly { readonly sequence: string; readonly count: string }[]` |
| `maxCommandCount` | yes | `number` |

### GpuSlotAllocatorSourceError

- **Kind**: `interface`
- **Signature**: `interface GpuSlotAllocatorSourceError { path; expected }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `expected` | yes | `string` |

### isParticleRendererSortingV3

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is ParticleRendererSortingV3`

### isParticleTopologyRenderer

- **Kind**: `function`
- **Signature**: `(renderer: ParticleRendererSourceV3) => renderer is ParticleTopologyRendererSourceV3`

### isVfxFieldTransform

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is readonly number[] | Float32Array`
- **Summary**: Affine transforms must remain representable and invertible in the GPU f32 ABI.

### isVfxGpuEffectAsset

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is VfxGpuEffectAsset`
- **Summary**: Narrow an AssetRegistry payload without making editor consumers duplicate the cooked program shape.

### isVfxStructuredInputData

- **Kind**: `function`
- **Signature**: `(value: unknown) => value is Uint8Array`

### loadVfxGpuEffect

- **Kind**: `function`
- **Signature**: `(registry: AssetRegistry, guid: string | AssetGuid) => Promise<Result<AssetHandle<"particle-effect", VfxGpuEffectAsset>, RuntimeAssetError>>`

### parseGpuSlotAllocatorSource

- **Kind**: `function`
- **Signature**: `(value: unknown) => Result<GpuSlotAllocatorSource, GpuSlotAllocatorSourceError>`

### parseParticleEffectSourceV3

- **Kind**: `function`
- **Signature**: `(value: unknown, runtimeReferences?: boolean) => Result<ParticleEffectSourceV3, ParticleCodeSourceError>`
- **Summary**: Parse the single Program v3 source shape.

### parseVfxStageDeclarations

- **Kind**: `function`
- **Signature**: `(source: string) => Result<readonly ParticleStageSource[], ParticleCodeSourceError>`
- **Summary**: Parse compiler-owned stage metadata from authored WGSL comments.

### PARTICLE_CODE_DEFAULT_MODULE_ID

- **Kind**: `const`
- **Signature**: `"forgeax_vfx::default"`
- **Summary**: Engine-owned seed module used by newly-authored particle effects.

### PARTICLE_MANAGED_STAGE_IDS

- **Kind**: `const`
- **Signature**: `readonly ["spawn", "update", "scan", "compact"]`
- **Summary**: Built-in managed dispatches a custom stage may depend on without declaring them.

### PARTICLE_RENDERER_SEMANTICS

- **Kind**: `const`
- **Signature**: `Readonly<Record<"mesh" | "billboard" | "ribbon" | "trail" | "beam", readonly ParticleRendererSemantic[]>>`
- **Summary**: Renderer semantic vocabulary shared by source validation and compiler reflection.

### PARTICLE_STAGE_RESOURCE_NAMES

- **Kind**: `const`
- **Signature**: `readonly ["particles", "runtime", "aliveIndices", "counters", "indirect", "scratch", "billboardInstances", "channelInputs", "events", "eventCounters"]`

### ParticleAttributeRef

- **Kind**: `type`
- **Signature**: `type ParticleAttributeRef = | { readonly source: 'core'; readonly name: VfxParticleCoreAttribute } | { readonly source: 'custom'; readonly name: string }`

### ParticleBoundsSource

- **Kind**: `type`
- **Signature**: `type ParticleBoundsSource = | { readonly kind: 'aabb'; readonly min: readonly [number, number, number]; readonly max: readonly [number, number, number]; } | { readonly kind: 'sphere'; readonly center…`

### ParticleChannelOverflowPolicy

- **Kind**: `type`
- **Signature**: `type ParticleChannelOverflowPolicy = ParticleRendererOverflowPolicy`

### ParticleChannelSource

- **Kind**: `interface`
- **Signature**: `interface ParticleChannelSource { id; payload?; capacity; overflow }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `payload` | no | `'impact'` |
| `capacity` | yes | `number` |
| `overflow` | yes | `ParticleChannelOverflowPolicy` |

### ParticleCodeSourceError

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeSourceError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-source-invalid' \| 'vfx-source-version-unsupported' \| 'vfx-source-channel-invalid' \| 'vfx-sou…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `ParticleCodeSourceInvalidDetail` |

### ParticleCodeSourceInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeSourceInvalidDetail { path; emitterId?; stageId?; resource? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `emitterId` | no | `string` |
| `stageId` | no | `string` |
| `resource` | no | `string` |

### ParticleEffectAsset

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **Summary**: Cooked particle effect payload shared by asset and ECS consumers.

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'particle-effect'` |
| `schemaVersion` | yes | `3` |
| `programFingerprint` | yes | `string` |
| `emitters` | yes | `readonly ParticleEmitterDefinition[]` |
| `program` | yes | `ParticleEffectProgram` |

### ParticleEffectAssetV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectAssetV3 { schemaVersion; program }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `3` |
| `program` | yes | `ParticleEffectProgramV3` |

### particleEffectContribution

- **Kind**: `const`
- **Signature**: `AssetDecoderContribution<VfxGpuEffectAsset, "particle-effect">`
- **Summary**: VFX owner decoder contribution for the core registry's typed map.

### ParticleEffectInstance

- **Kind**: `class`
- **Signature**: `class ParticleEffectInstance { setChannelCapacity(), submit(), patch(), commit(), replay() }`

### ParticleEffectParameterSourceV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectParameterSourceV3 { type; default? }`
- **Summary**: One effect-declared, per-Player overridable parameter (typed uniform field).

| Member | Required | Type |
|---|---|---|
| `type` | yes | `VfxValueType` |
| `default` | no | `VfxValue` |

### ParticleEffectPlayer

- **Kind**: `component`
- **Signature**: `Component<"ParticleEffectPlayer", { readonly effect: "asset<particle-effect>"; readonly playing: "bool"; readonly preparePipelines: "bool"; readonly seed: "u32"; readonly renderLayers: "f64"; readonl…`
- **Summary**: ECS author intent for one shared particle effect.

### ParticleEffectPlayerData

- **Kind**: `type`
- **Signature**: `type ParticleEffectPlayerData = ShapeOf<SchemaOf<typeof ParticleEffectPlayer>>`
- **Summary**: The serializable fields stored by {@link ParticleEffectPlayer}.

### ParticleEffectProgramV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectProgramV3 { format }`
- **Summary**: Narrow Program v3 payload used by the new code-first compiler boundary.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'forgeax-vfx-program-5'` |

### ParticleEffectSourceV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectSourceV3 { schemaVersion; parameters?; emitters }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `3` |
| `parameters` | no | `Readonly<Record<string, ParticleEffectParameterSourceV3>>` |
| `emitters` | yes | `readonly ParticleEmitterSourceV3[]` |

### ParticleEffectWorldBounds

- **Kind**: `component`
- **Signature**: `Component<"ParticleEffectWorldBounds", { readonly min: "array<f32, 3>"; readonly max: "array<f32, 3>"; }>`
- **Summary**: Author-owned world visibility volume, independent of simulation coordinates.

### ParticleEmitterDefinition

- **Kind**: `interface`
- **Signature**: `interface ParticleEmitterDefinition { id; capacity }`
- **Summary**: Runtime-ready definition for one cooked particle emitter.

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `capacity` | yes | `number` |

### ParticleEmitterSourceV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEmitterSourceV3 { pool?; renderers; waterGridEmission?; forceFields? }`
- **Summary**: The structural emitter with its renderers refined to the v3 renderer vocabulary.

| Member | Required | Type |
|---|---|---|
| `pool` | no | `GpuSlotAllocatorSource` |
| `renderers` | yes | `readonly ParticleRendererSourceV3[]` |
| `waterGridEmission` | no | `ParticleWaterGridEmissionSource` |
| `forceFields` | no | `readonly VfxForceField[]` |

### ParticleEventSource

- **Kind**: `interface`
- **Signature**: `interface ParticleEventSource { id; channel; subEmitter; fanOut; recursionDepth }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `channel` | yes | `string` |
| `subEmitter` | yes | `string` |
| `fanOut` | yes | `number` |
| `recursionDepth` | yes | `number` |

### ParticleRendererOverflowPolicy

- **Kind**: `type`
- **Signature**: `type ParticleRendererOverflowPolicy = 'drop-newest' | 'drop-oldest'`

### ParticleRendererSemantic

- **Kind**: `type`
- **Signature**: `type ParticleRendererSemantic = | 'position' | 'color' | 'size' | 'rotation' | 'subImage' | 'age' | 'sort' | 'orientation' | 'scale' | 'visibility' | 'width' | 'taper' | 'endpoint'`
- **Summary**: Renderer fields with a concrete Program v3 projection.

### ParticleRendererSemanticMap

- **Kind**: `type`
- **Signature**: `type ParticleRendererSemanticMap = Readonly< Partial<Record<ParticleRendererSemantic, ParticleAttributeRef>> >`

### ParticleRendererSortingV3

- **Kind**: `type`
- **Signature**: `type ParticleRendererSortingV3 = (typeof PARTICLE_RENDERER_SORTING_MODES_V3)[number]`

### ParticleRendererSourceV3

- **Kind**: `type`
- **Signature**: `type ParticleRendererSourceV3 = | (ParticleRendererSourceV3Base & { readonly kind: 'billboard'; readonly blend?: 'additive' | 'alpha' | 'opaque-cutout'; readonly textureSheet?: ParticleTextureSheetSo…`

### ParticleStageDomain

- **Kind**: `type`
- **Signature**: `type ParticleStageDomain = 'particle'`

### ParticleStageResourceAccess

- **Kind**: `type`
- **Signature**: `type ParticleStageResourceAccess = 'read' | 'write' | 'read-write'`

### ParticleStageResourceSource

- **Kind**: `interface`
- **Signature**: `interface ParticleStageResourceSource { name; access }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `access` | yes | `ParticleStageResourceAccess` |

### ParticleStageSource

- **Kind**: `interface`
- **Signature**: `interface ParticleStageSource { id; entry; domain; resources; dependsOn; iterationBudget }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `entry` | yes | `string` |
| `domain` | yes | `ParticleStageDomain` |
| `resources` | yes | `readonly ParticleStageResourceSource[]` |
| `dependsOn` | yes | `readonly string[]` |
| `iterationBudget` | yes | `number` |

### ParticleTopologyRendererSourceV3

- **Kind**: `type`
- **Signature**: `type ParticleTopologyRendererSourceV3 = Extract< ParticleRendererSourceV3, { readonly capacity: number } >`
- **Summary**: Strip renderers (ribbon/trail/beam) own a topology buffer sized by their required capacity.

### ParticleWaterGridCriterionSource

- **Kind**: `interface`
- **Signature**: `interface ParticleWaterGridCriterionSource { range; multiplier }`

| Member | Required | Type |
|---|---|---|
| `range` | yes | `readonly [number, number]` |
| `multiplier` | yes | `number` |

### ParticleWaterGridEmissionSource

- **Kind**: `interface`
- **Signature**: `interface ParticleWaterGridEmissionSource { scanCellCapacity; maxParticlesPerFrame; minimumWaterDepthM; minimumEmissionAmount; globalEmissionMultiplier; maximumEmissionPerCell; criteria; depthRestrictionRangeM, … (+2) }`
- **Summary**: Bounded GPU cell scan appended to the ordinary particle spawn lifecycle.

| Member | Required | Type |
|---|---|---|
| `scanCellCapacity` | yes | `number` |
| `maxParticlesPerFrame` | yes | `number` |
| `minimumWaterDepthM` | yes | `number` |
| `minimumEmissionAmount` | yes | `number` |
| `globalEmissionMultiplier` | yes | `number` |
| `maximumEmissionPerCell` | yes | `number` |
| `criteria` | yes | `Readonly<{ readonly curvature: ParticleWaterGridCriterionSource; readonly vorticity: ParticleWaterG…` |
| `depthRestrictionRangeM` | yes | `readonly [number, number]` |
| `speedRestrictionRangeMPerSec` | yes | `readonly [number, number]` |
| `particle` | yes | `Readonly<{ readonly normalSpeedMPerSec: number; readonly randomSpeedMPerSec: number; readonly accel…` |

### prepareVfxGpuEffect

- **Kind**: `function`
- **Signature**: `(input: VfxProgramInput) => Promise<Result<VfxGpuEffectAsset, VfxGpuAssetError>>`
- **Summary**: Validate cooked bytes before code-created or source-loaded effects are adopted.

### requiresExactVfxRecovery

- **Kind**: `function`
- **Signature**: `(intent: Pick<VfxGpuTickIntent, "emitter">) => boolean`
- **Summary**: Pool recovery must consume exact inputs.

### resolveVfxDataInterfaces

- **Kind**: `function`
- **Signature**: `(requirements: readonly VfxDataInterfaceRequirement[], providers: readonly VfxDataInterfaceProvider[], generation: number, context?: VfxDataInterfaceCaptureContext) => Result<VfxDataInterfaceResoluti…`

### validateVfxForceFields

- **Kind**: `function`
- **Signature**: `(value: unknown, path?: string, runtime?: boolean) => Result<readonly VfxForceField[], VfxForceFieldError>`

### validateVfxPlayerParameters

- **Kind**: `function`
- **Signature**: `(text: string, fields: readonly Pick<VfxReflectedField, "name" | "type">[]) => Result<Readonly<Record<string, VfxValue>>, VfxPlayerParametersError>`
- **Summary**: Parse and validate a Player `parameters` JSON text against an effect's declared parameter fields.

### VFX_FORCE_FIELD_BYTES_LIMIT

- **Kind**: `const`
- **Signature**: `number`

### VFX_FORCE_FIELD_LIMIT

- **Kind**: `const`
- **Signature**: `8`

### VFX_GPU_EVENT_OUTPUT

- **Kind**: `resource`
- **Signature**: `Resource<VfxGpuEventOutput>`

### VFX_GPU_OUTPUT_CHANNELS

- **Kind**: `const`
- **Signature**: `16`

### VFX_GPU_OUTPUT_HEADER_BYTES

- **Kind**: `const`
- **Signature**: `number`

### VFX_GPU_PROGRAM_ARTIFACT_KEY

- **Kind**: `const`
- **Signature**: `"particle-effect/program.json"`

### VFX_GPU_PROGRAM_FORMAT

- **Kind**: `const`
- **Signature**: `"forgeax-vfx-program-5"`
- **Summary**: The only cooked GPU program ABI exposed by the runtime.

### VFX_GPU_RUNTIME_RESOURCE_KEY

- **Kind**: `resource`
- **Signature**: `Resource<VfxGpuRuntime>`

### VFX_PARAMETER_MAX

- **Kind**: `const`
- **Signature**: `32`

### VFX_PARAMETER_NAME

- **Kind**: `const`
- **Signature**: `RegExp`
- **Summary**: Parameter names are WGSL identifiers outside the reserved `forgeax_` namespace.

### VFX_PARTICLE_CORE_LAYOUT

- **Kind**: `const`
- **Signature**: `VfxParticleCoreLayout`
- **Summary**: Program v3 core layout.

### VFX_PARTICLE_CORE_STRIDE

- **Kind**: `const`
- **Signature**: `number`

### VFX_STRUCTURED_INPUT_BYTES_LIMIT

- **Kind**: `const`
- **Signature**: `number`

### VFX_VECTOR_FIELD_RESOLUTION_LIMIT

- **Kind**: `const`
- **Signature**: `64`

### VfxAuthoringCapabilityDescriptor

- **Kind**: `interface`
- **Signature**: `interface VfxAuthoringCapabilityDescriptor { id; state; reason? }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `state` | yes | `'executable' \| 'partial' \| 'unavailable'` |
| `reason` | no | `string` |

### VfxAuthoringDependencyDescriptor

- **Kind**: `interface`
- **Signature**: `interface VfxAuthoringDependencyDescriptor { kind; identity; sourcePath }`

| Member | Required | Type |
|---|---|---|
| `kind` | yes | `'asset' \| 'module' \| 'data-interface'` |
| `identity` | yes | `string` |
| `sourcePath` | yes | `string` |

### VfxAuthoringDescriptor

- **Kind**: `interface`
- **Signature**: `interface VfxAuthoringDescriptor { version; assetGuid; schemaVersion; artifactFingerprint; emitters; timeline; dependencies; capabilities }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `1` |
| `assetGuid` | yes | `string` |
| `schemaVersion` | yes | `3` |
| `artifactFingerprint` | yes | `string` |
| `emitters` | yes | `readonly VfxAuthoringEmitterDescriptor[]` |
| `timeline` | yes | `readonly VfxAuthoringTimelineDescriptor[]` |
| `dependencies` | yes | `readonly VfxAuthoringDependencyDescriptor[]` |
| `capabilities` | yes | `readonly VfxAuthoringCapabilityDescriptor[]` |

### VfxAuthoringEmitterDescriptor

- **Kind**: `interface`
- **Signature**: `interface VfxAuthoringEmitterDescriptor { role; module }`

| Member | Required | Type |
|---|---|---|
| `role` | yes | `'emitter'` |
| `module` | yes | `string` |

### VfxAuthoringFieldDescriptor

- **Kind**: `interface`
- **Signature**: `interface VfxAuthoringFieldDescriptor { path; label; value; valueType }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `label` | yes | `string` |
| `value` | yes | `VfxAuthoringValue` |
| `valueType` | yes | `'text' \| 'number' \| 'boolean' \| 'vector' \| 'object'` |

### VfxAuthoringNodeDescriptor

- **Kind**: `interface`
- **Signature**: `interface VfxAuthoringNodeDescriptor { id; role; label; sourcePath; fields; children }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `role` | yes | `VfxAuthoringNodeRole` |
| `label` | yes | `string` |
| `sourcePath` | yes | `string` |
| `fields` | yes | `readonly VfxAuthoringFieldDescriptor[]` |
| `children` | yes | `readonly VfxAuthoringNodeDescriptor[]` |

### VfxAuthoringNodeRole

- **Kind**: `type`
- **Signature**: `type VfxAuthoringNodeRole = | 'emitter' | 'program' | 'parameters' | 'custom' | 'stage' | 'channel' | 'event' | 'renderer'`

### VfxAuthoringTimelineDescriptor

- **Kind**: `interface`
- **Signature**: `interface VfxAuthoringTimelineDescriptor { emitterId; rate; bursts; loopDuration?; warmupSeconds?; randomness? }`

| Member | Required | Type |
|---|---|---|
| `emitterId` | yes | `string` |
| `rate` | yes | `number` |
| `bursts` | yes | `readonly { readonly time: number; readonly count: number; readonly spreadSeconds?: number; }[]` |
| `loopDuration` | no | `number` |
| `warmupSeconds` | no | `number` |
| `randomness` | no | `number` |

### VfxAuthoringValue

- **Kind**: `type`
- **Signature**: `type VfxAuthoringValue = | null | string | number | boolean | readonly VfxAuthoringValue[] | { readonly [key: string]: VfxAuthoringValue }`

### VfxChannelCounters

- **Kind**: `interface`
- **Signature**: `interface VfxChannelCounters { queued; produced; consumed; dropped; overflow; fanOut; recursionDepth; lastSequence }`

| Member | Required | Type |
|---|---|---|
| `queued` | yes | `number` |
| `produced` | yes | `number` |
| `consumed` | yes | `number` |
| `dropped` | yes | `number` |
| `overflow` | yes | `number` |
| `fanOut` | yes | `number` |
| `recursionDepth` | yes | `number` |
| `lastSequence` | yes | `number` |

### VfxChannelInput

- **Kind**: `interface`
- **Signature**: `interface VfxChannelInput { channel; payload; sequence; tick? }`

| Member | Required | Type |
|---|---|---|
| `channel` | yes | `string` |
| `payload` | yes | `VfxChannelPayload` |
| `sequence` | yes | `number` |
| `tick` | no | `number` |

### VfxChannelPayload

- **Kind**: `interface`
- **Signature**: `interface VfxChannelPayload { position; strength }`

| Member | Required | Type |
|---|---|---|
| `position` | yes | `readonly [number, number, number]` |
| `strength` | yes | `number` |

### VfxCustomLayout

- **Kind**: `interface`
- **Signature**: `interface VfxCustomLayout { name; stride; lanes }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `'VfxCustom'` |
| `stride` | yes | `number` |
| `lanes` | yes | `number` |

### VfxDataInterfaceBindingType

- **Kind**: `type`
- **Signature**: `type VfxDataInterfaceBindingType = VfxDataInterfaceBindingTypeByKind[VfxDataInterfaceKind]`

### VfxDataInterfaceCaptureContext

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceCaptureContext { frameNumber }`

| Member | Required | Type |
|---|---|---|
| `frameNumber` | yes | `number` |

### VfxDataInterfaceError

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-data-interface-missing' \| 'vfx-data-interface-wrong-type' \| 'vfx-data-interface-stale' \| 'vf…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `VfxDataInterfaceErrorDetail` |

### VfxDataInterfaceErrorDetail

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceErrorDetail { token; providerId?; expectedGeneration?; actualGeneration?; expectedBindingType?; actualBindingType?; expectedResourceKind?; actualResourceKind? }`

| Member | Required | Type |
|---|---|---|
| `token` | yes | `VfxDataInterfaceToken` |
| `providerId` | no | `string` |
| `expectedGeneration` | no | `number` |
| `actualGeneration` | no | `number` |
| `expectedBindingType` | no | `VfxDataInterfaceBindingType` |
| `actualBindingType` | no | `VfxDataInterfaceBindingType` |
| `expectedResourceKind` | no | `VfxDataInterfaceResourceKind` |
| `actualResourceKind` | no | `VfxDataInterfaceResourceKind` |

### VfxDataInterfaceKind

- **Kind**: `type`
- **Signature**: `type VfxDataInterfaceKind = keyof VfxDataInterfaceBindingTypeByKind`

### VfxDataInterfaceLifetime

- **Kind**: `type`
- **Signature**: `type VfxDataInterfaceLifetime = 'generation'`

### VfxDataInterfaceProvider

- **Kind**: `type`
- **Signature**: `type VfxDataInterfaceProvider = { readonly id: string; readonly token: `vfx:${K}`; readonly kind: K; readonly bindingType: VfxDataInterfaceBindingTypeByKind[K]; readonly retainRecovery?: ( snapshot: …`

### VfxDataInterfaceRecoveryLease

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceRecoveryLease { release }`

| Member | Required | Type |
|---|---|---|
| `release` | yes | `() => void` |

### VfxDataInterfaceRequirement

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceRequirement { token; kind; binding; solverNormalBinding?; domainBinding?; waterEmissionBinding?; bindingType; lifetime, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `token` | yes | `VfxDataInterfaceToken` |
| `kind` | yes | `VfxDataInterfaceKind` |
| `binding` | yes | `number` |
| `solverNormalBinding` | no | `number` |
| `domainBinding` | no | `number` |
| `waterEmissionBinding` | no | `number` |
| `bindingType` | yes | `VfxDataInterfaceBindingType` |
| `lifetime` | yes | `VfxDataInterfaceLifetime` |
| `sampleCount` | no | `1` |

### VfxDataInterfaceResolution

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceResolution { generation; resources }`

| Member | Required | Type |
|---|---|---|
| `generation` | yes | `number` |
| `resources` | yes | `readonly VfxDataInterfaceResource[]` |

### VfxDataInterfaceResource

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceResource { recovery?; token; kind; bindingType; generation; sampleCount?; waterSurface?; resource?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `recovery` | no | `{ readonly frameNumber: number; readonly version: string; readonly temporal?: { readonly timeline: …` |
| `token` | yes | `VfxDataInterfaceToken` |
| `kind` | yes | `VfxDataInterfaceKind` |
| `bindingType` | yes | `VfxDataInterfaceBindingType` |
| `generation` | yes | `number` |
| `sampleCount` | no | `number` |
| `waterSurface` | no | `VfxWaterSurfaceIdentity` |
| `resource` | no | `{ readonly kind: \| 'buffer' \| 'texture-view' \| 'sampler' \| 'feature-texture-reference' \| 'uniform-d…` |
| `textureViewPair` | no | `{ readonly grid: VfxDataInterfaceTextureView; readonly solverNormal: VfxDataInterfaceTextureView; }` |

### VfxDataInterfaceTextureView

- **Kind**: `interface`
- **Signature**: `interface VfxDataInterfaceTextureView { value; logicalTarget?; asset?; retainResidency? }`

| Member | Required | Type |
|---|---|---|
| `value` | yes | `unknown` |
| `logicalTarget` | no | `unknown` |
| `asset` | no | `Readonly<{ guid: string; revision: number }>` |
| `retainResidency` | no | `() => { release(evict?: boolean): void }` |

### VfxDataInterfaceToken

- **Kind**: `type`
- **Signature**: `type VfxDataInterfaceToken = `vfx:${VfxDataInterfaceKind}``

### VfxEffectContract

- **Kind**: `interface`
- **Signature**: `interface VfxEffectContract { reflection; fingerprint; packedSize; parameterSize; customStride; defaults; createValues; validateValues, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `reflection` | yes | `VfxEffectReflection` |
| `fingerprint` | yes | `string` |
| `packedSize` | yes | `number` |
| `parameterSize` | yes | `number` |
| `customStride` | yes | `number` |
| `defaults` | yes | `Values` |
| `createValues` | yes | `(initial?: Partial<Values>) => Result<Values, VfxEffectContractError>` |
| `validateValues` | yes | `(values: VfxValueMap) => Result<Values, VfxEffectContractError>` |
| `pack` | yes | `(values: Values) => Result<Uint8Array, VfxEffectContractError>` |
| `packParameters` | yes | `(values: Values) => Result<Uint8Array, VfxEffectContractError>` |
| `packCustom` | yes | `(values: VfxValueMap) => Result<Uint8Array, VfxEffectContractError>` |

### VfxEffectContractError

- **Kind**: `interface`
- **Signature**: `interface VfxEffectContractError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-value-unknown-field' \| 'vfx-value-type-mismatch' \| 'vfx-value-not-finite' \| 'vfx-reflection-…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `VfxEffectContractErrorDetail` |

### VfxEffectContractErrorDetail

- **Kind**: `interface`
- **Signature**: `interface VfxEffectContractErrorDetail { path; actual? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `actual` | no | `unknown` |

### VfxEffectReflection

- **Kind**: `interface`
- **Signature**: `interface VfxEffectReflection { version; parameters; custom; core; customLayout; dataInterfaces?; fingerprint }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `3` |
| `parameters` | yes | `VfxReflectedStruct` |
| `custom` | yes | `VfxReflectedStruct` |
| `core` | yes | `VfxParticleCoreLayout` |
| `customLayout` | yes | `VfxCustomLayout` |
| `dataInterfaces` | no | `readonly VfxDataInterfaceRequirement[]` |
| `fingerprint` | yes | `string` |

### VfxForceField

- **Kind**: `type`
- **Signature**: `type VfxForceField = | (VfxForceFieldBase & { readonly kind: 'sphere' | 'box' }) | (VfxForceFieldBase & { readonly kind: 'vector'; readonly texture: string | AssetHandle<'texture'>; readonly sampling…`

### VfxForceFieldError

- **Kind**: `interface`
- **Signature**: `interface VfxForceFieldError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-field-invalid' \| 'vfx-field-asset-missing' \| 'vfx-field-payload-invalid' \| 'vfx-field-capaci…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly path: string; readonly guid?: string }` |

### vfxForceFieldFailure

- **Kind**: `function`
- **Signature**: `(code: VfxForceFieldError["code"], path: string, expected: string, guid?: string) => Result<never, VfxForceFieldError>`

### VfxGpuAssetError

- **Kind**: `interface`
- **Signature**: `interface VfxGpuAssetError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-asset-version-unsupported' \| 'vfx-asset-v3-invalid' \| 'vfx-asset-v3-program-missing' \| 'vfx-…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly guid: string; readonly path: string }` |

### VfxGpuEffectAsset

- **Kind**: `interface`
- **Signature**: `interface VfxGpuEffectAsset { guid; program }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `program` | yes | `VfxGpuProgram` |

### VfxGpuEmitterInspectSnapshot

- **Kind**: `interface`
- **Signature**: `interface VfxGpuEmitterInspectSnapshot { id; module; capacity; cameraVisible; sessionEnabled; phaseTick; tick; playCycle, … (+9) }`

| Member | Required | Type |
|---|---|---|
| `id` | yes | `string` |
| `module` | yes | `string` |
| `capacity` | yes | `number` |
| `cameraVisible` | yes | `boolean` |
| `sessionEnabled` | yes | `boolean` |
| `phaseTick` | yes | `number \| null` |
| `tick` | yes | `number \| null` |
| `playCycle` | yes | `number \| null` |
| `spawnCount` | yes | `number` |
| `firstParticleId` | yes | `number` |
| `reset` | yes | `boolean` |
| `schedule` | yes | `VfxGpuEmitterProgram['schedule']` |
| `bounds` | yes | `VfxGpuEmitterProgram['bounds']` |
| `simulationWhenCulled` | yes | `VfxGpuEmitterProgram['simulationWhenCulled']` |
| `renderers` | yes | `readonly { readonly index: number; readonly kind: VfxGpuEmitterProgram['renderers'][number]['kind']…` |
| `stages` | yes | `readonly string[]` |
| `dataInterfaces` | yes | `readonly string[]` |

### VfxGpuEmitterProgram

- **Kind**: `interface`
- **Signature**: `interface VfxGpuEmitterProgram { schedule; bounds; waterGridEmission?; renderers; channels?; events?; simulationWhenCulled; instanceCompute?, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `schedule` | yes | `ParticleEmitterSourceV3['schedule']` |
| `bounds` | yes | `ParticleEmitterSourceV3['bounds']` |
| `waterGridEmission` | no | `ParticleWaterGridEmissionSource` |
| `renderers` | yes | `readonly ParticleRendererSourceV3[]` |
| `channels` | no | `readonly ParticleChannelSource[]` |
| `events` | no | `readonly ParticleEventSource[]` |
| `simulationWhenCulled` | yes | `NonNullable<ParticleEmitterSourceV3['simulationWhenCulled']>` |
| `instanceCompute` | no | `VfxGpuInstanceComputeProgram` |
| `reflection` | yes | `VfxGpuProgramReflection` |

### VfxGpuEmitterSource

- **Kind**: `interface`
- **Signature**: `interface VfxGpuEmitterSource { forceFields?; instanceGeneration; player; emitter; effect }`

| Member | Required | Type |
|---|---|---|
| `forceFields` | no | `Result<readonly VfxFieldTexture[], VfxForceFieldError>` |
| `instanceGeneration` | yes | `number` |
| `player` | yes | `EntityHandle` |
| `emitter` | yes | `VfxGpuEmitterProgram` |
| `effect` | yes | `VfxGpuEffectAsset` |

### VfxGpuEventOutput

- **Kind**: `interface`
- **Signature**: `interface VfxGpuEventOutput { epoch; capacity; channels; receive; acquire }`

| Member | Required | Type |
|---|---|---|
| `epoch` | yes | `number` |
| `capacity` | yes | `number` |
| `channels` | yes | `readonly VfxGpuOutputChannel[]` |
| `receive` | yes | `(generation: number, sequence: number, events: readonly VfxGpuOutputEvent[]) => void` |
| `acquire` | yes | `(channel: number, capacity: number) => ReturnType<typeof acquireChannel>` |

### VfxGpuInstanceComputeProgram

- **Kind**: `interface`
- **Signature**: `interface VfxGpuInstanceComputeProgram { format; jobBytes; wgsl; bindings }`
- **Summary**: Explicit compiler-authored multi-instance compute contract.

| Member | Required | Type |
|---|---|---|
| `format` | yes | `'forgeax-vfx-instance-compute-1'` |
| `jobBytes` | yes | `352` |
| `wgsl` | yes | `string` |
| `bindings` | yes | `readonly BindGroupLayoutDescriptor[]` |

### VfxGpuOutputChannel

- **Kind**: `interface`
- **Signature**: `interface VfxGpuOutputChannel { channel; capacity; offset }`

| Member | Required | Type |
|---|---|---|
| `channel` | yes | `number` |
| `capacity` | yes | `number` |
| `offset` | yes | `number` |

### VfxGpuOutputEvent

- **Kind**: `interface`
- **Signature**: `interface VfxGpuOutputEvent { channel; particleId; position; strength; tick }`

| Member | Required | Type |
|---|---|---|
| `channel` | yes | `number` |
| `particleId` | yes | `number` |
| `position` | yes | `readonly [number, number, number]` |
| `strength` | yes | `number` |
| `tick` | yes | `number` |

### VfxGpuPlayerInspectSnapshot

- **Kind**: `interface`
- **Signature**: `interface VfxGpuPlayerInspectSnapshot { player; assetGuid; programFingerprint; seed; delta; playing; values; queuedIntents, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `player` | yes | `EntityHandle` |
| `assetGuid` | yes | `string` |
| `programFingerprint` | yes | `string` |
| `seed` | yes | `number` |
| `delta` | yes | `number` |
| `playing` | yes | `boolean` |
| `values` | yes | `{ readonly layoutFingerprint: string; readonly generation: number; readonly pendingPatchCount: numb…` |
| `queuedIntents` | yes | `number` |
| `queuedTicks` | yes | `number` |
| `lastCommitted` | yes | `VfxGpuCommittedInspectSnapshot \| null` |
| `channels` | yes | `VfxChannelCounters` |
| `emitters` | yes | `readonly VfxGpuEmitterInspectSnapshot[]` |
| `diagnostics` | yes | `readonly VfxGpuRuntimeDiagnostic[]` |

### VfxGpuProgram

- **Kind**: `interface`
- **Signature**: `interface VfxGpuProgram { emitters }`

| Member | Required | Type |
|---|---|---|
| `emitters` | yes | `readonly VfxGpuEmitterProgram[]` |

### VfxGpuProgramReflection

- **Kind**: `interface`
- **Signature**: `interface VfxGpuProgramReflection { hooks; imports; resources; entryPoints; entryPointBindings?; bindings; layout; dataInterfaces, … (+5) }`

| Member | Required | Type |
|---|---|---|
| `hooks` | yes | `readonly ['vfx_spawn', 'vfx_update']` |
| `imports` | yes | `readonly string[]` |
| `resources` | yes | `readonly string[]` |
| `entryPoints` | yes | `readonly string[]` |
| `entryPointBindings` | no | `readonly ShaderEntryPointReads[]` |
| `bindings` | yes | `readonly BindGroupLayoutDescriptor[]` |
| `layout` | yes | `VfxEffectReflection` |
| `dataInterfaces` | yes | `readonly VfxDataInterfaceRequirement[]` |
| `eventChannels` | yes | `readonly ParticleChannelSource[]` |
| `events` | yes | `readonly ParticleEventSource[]` |
| `eventEntryPoint` | yes | `'forgeax_vfx_event_main'` |
| `stages` | yes | `readonly VfxGpuStageReflection[]` |
| `renderers` | yes | `readonly VfxGpuRendererReflection[]` |

### VfxGpuRecoveryContext

- **Kind**: `interface`
- **Signature**: `interface VfxGpuRecoveryContext { frameNumber; localToWorld; dataInterfaces; error? }`

| Member | Required | Type |
|---|---|---|
| `frameNumber` | yes | `number` |
| `localToWorld` | yes | `Float32Array` |
| `dataInterfaces` | yes | `readonly VfxDataInterfaceResource[]` |
| `error` | no | `VfxDataInterfaceError` |

### VfxGpuRecoveryError

- **Kind**: `interface`
- **Signature**: `interface VfxGpuRecoveryError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-recovery-history-overflow' \| 'vfx-recovery-history-start-missing' \| 'vfx-recovery-history-in…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly player: EntityHandle; readonly emitterId: string; readonly maxRecords?: number; readonly…` |

### VfxGpuRendererReflection

- **Kind**: `interface`
- **Signature**: `interface VfxGpuRendererReflection { topology; resource; shaderInputs; materialInputDefinitions?; textureSheet?; pivot?; softParticle?; sorting?, … (+6) }`
- **Summary**: Reflection of one executable renderer projection.

| Member | Required | Type |
|---|---|---|
| `topology` | yes | `ParticleRendererSourceV3['kind']` |
| `resource` | yes | `string` |
| `shaderInputs` | yes | `readonly string[]` |
| `materialInputDefinitions` | no | `readonly MaterialParticleInput[]` |
| `textureSheet` | no | `Required<ParticleTextureSheetSource>` |
| `pivot` | no | `readonly [number, number]` |
| `softParticle` | no | `ParticleSoftParticleSource & { readonly requiresDepth: true }` |
| `sorting` | no | `ParticleRendererSortingV3` |
| `stripKey` | no | `'alive-index'` |
| `historyLength` | no | `number` |
| `endpointField` | no | `'velocity'` |
| `lighting` | no | `'unlit' \| 'standard'` |
| `castShadows` | yes | `boolean` |
| `receiveShadows` | yes | `boolean` |

### VfxGpuRuntime

- **Kind**: `class`
- **Signature**: `class VfxGpuRuntime { effectVersion(), fieldTextureVersions(), #captureFields(), #releaseFields(), #releaseIntent(), #clearCommitted(), snapshot(), diagnostics() }`

### VfxGpuRuntimeDiagnostic

- **Kind**: `interface`
- **Signature**: `interface VfxGpuRuntimeDiagnostic { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-intent-queue-overflow' \| 'vfx-effect-unavailable' \| 'vfx-player-invalid' \| 'vfx-instance-com…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly player: EntityHandle; readonly emitterId?: string; readonly maxRecords?: number; readonl…` |

### VfxGpuRuntimeOptions

- **Kind**: `interface`
- **Signature**: `interface VfxGpuRuntimeOptions { maxQueuedTicks?; maxRecoveryRecords?; maxRecoveryPayloadBytes? }`

| Member | Required | Type |
|---|---|---|
| `maxQueuedTicks` | no | `number` |
| `maxRecoveryRecords` | no | `number` |
| `maxRecoveryPayloadBytes` | no | `number` |

### vfxGpuRuntimePlugin

- **Kind**: `function`
- **Signature**: `(options?: VfxGpuRuntimeOptions) => Plugin`

### VfxGpuStageReflection

- **Kind**: `interface`
- **Signature**: `interface VfxGpuStageReflection { entryPoint }`

| Member | Required | Type |
|---|---|---|
| `entryPoint` | yes | `string` |

### VfxGpuTickIntent

- **Kind**: `interface`
- **Signature**: `interface VfxGpuTickIntent { forceFields?; sequence; player; emitter; effect; programFingerprint; reset; recovering?, … (+21) }`

| Member | Required | Type |
|---|---|---|
| `forceFields` | no | `Result<readonly VfxFieldTexture[], VfxForceFieldError>` |
| `sequence` | yes | `number` |
| `player` | yes | `EntityHandle` |
| `emitter` | yes | `VfxGpuEmitterProgram` |
| `effect` | yes | `VfxGpuEffectAsset` |
| `programFingerprint` | yes | `string` |
| `reset` | yes | `boolean` |
| `recovering` | no | `true` |
| `recoveryContext` | no | `VfxGpuRecoveryContext` |
| `delta` | yes | `number` |
| `initialDelta` | yes | `number` |
| `warmup` | no | `boolean` |
| `warmupSteps` | no | `number` |
| `elapsed` | yes | `number` |
| `worldElapsed` | yes | `number` |
| `phaseTick` | yes | `number` |
| `tick` | yes | `number` |
| `seed` | yes | `number` |
| `playCycle` | yes | `number` |
| `spawnCount` | yes | `number` |
| `waterGridEmission` | no | `VfxGpuEmitterProgram['waterGridEmission']` |
| `firstParticleId` | yes | `number` |
| `instanceGeneration` | yes | `number` |
| `instancePatchCount` | yes | `number` |
| `parameterBlock` | yes | `Uint8Array` |
| `canonicalPayload` | yes | `Uint8Array` |
| `replayInput` | yes | `VfxReplayInput<VfxValueMap>` |
| `channelInputs` | yes | `VfxReplayInput<VfxValueMap>['channelInputs']` |
| `eventCounters` | yes | `VfxChannelCounters` |

### VfxGpuUpdate

- **Kind**: `system`
- **Signature**: `SystemSet`

### VfxInstanceCommit

- **Kind**: `interface`
- **Signature**: `interface VfxInstanceCommit { seed; tick; generation; sequence; values; parameterBlock; canonicalPayload; replayInput, … (+3) }`

| Member | Required | Type |
|---|---|---|
| `seed` | yes | `number` |
| `tick` | yes | `number` |
| `generation` | yes | `number` |
| `sequence` | yes | `number` |
| `values` | yes | `Values` |
| `parameterBlock` | yes | `Uint8Array` |
| `canonicalPayload` | yes | `Uint8Array` |
| `replayInput` | yes | `VfxReplayInput<Values>` |
| `patchCount` | yes | `number` |
| `channelInputs` | yes | `readonly VfxChannelInput[]` |
| `droppedCount` | yes | `number` |

### VfxInstanceCommitOptions

- **Kind**: `interface`
- **Signature**: `interface VfxInstanceCommitOptions { seed; tick }`

| Member | Required | Type |
|---|---|---|
| `seed` | yes | `number` |
| `tick` | yes | `number` |

### VfxInstanceError

- **Kind**: `interface`
- **Signature**: `interface VfxInstanceError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| VfxEffectContractError['code'] \| 'vfx-instance-parent-mismatch' \| 'vfx-instance-replay-mismatch' …` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly path: string; readonly actual?: unknown }` |

### VfxInstanceOptions

- **Kind**: `interface`
- **Signature**: `interface VfxInstanceOptions { parent?; initialValues?; channels? }`

| Member | Required | Type |
|---|---|---|
| `parent` | no | `VfxInstanceParent<Values>` |
| `initialValues` | no | `Partial<Values>` |
| `channels` | no | `readonly ParticleChannelSource[]` |

### VfxInstanceParent

- **Kind**: `interface`
- **Signature**: `interface VfxInstanceParent { fingerprint; defaults }`

| Member | Required | Type |
|---|---|---|
| `fingerprint` | yes | `string` |
| `defaults` | yes | `Values` |

### VfxParticleCoreAttribute

- **Kind**: `type`
- **Signature**: `type VfxParticleCoreAttribute = (typeof CORE_FIELDS)[number]['name']`
- **Summary**: The particle core is a storage-buffer ABI, not a convenient object shape.

### vfxParticleCoreField

- **Kind**: `function`
- **Signature**: `(name: VfxParticleCoreAttribute) => VfxParticleCoreField`

### VfxParticleCoreField

- **Kind**: `interface`
- **Signature**: `interface VfxParticleCoreField { name; type; offset; size; alignment }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `VfxParticleCoreAttribute` |
| `type` | yes | `VfxValueType \| 'u32'` |
| `offset` | yes | `number` |
| `size` | yes | `number` |
| `alignment` | yes | `number` |

### VfxParticleCoreLayout

- **Kind**: `interface`
- **Signature**: `interface VfxParticleCoreLayout { name; fields; size; alignment; stride; fingerprint }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `'VfxParticle'` |
| `fields` | yes | `readonly VfxParticleCoreField[]` |
| `size` | yes | `number` |
| `alignment` | yes | `16` |
| `stride` | yes | `number` |
| `fingerprint` | yes | `string` |

### vfxPlayerParameters

- **Kind**: `function`
- **Signature**: `(values: Readonly<Record<string, number | readonly number[]>>) => string`
- **Summary**: Serialize per-Player parameter overrides for `ParticleEffectPlayer.parameters`.

### VfxPlayerParametersError

- **Kind**: `interface`
- **Signature**: `interface VfxPlayerParametersError { expected; parameter?; actual?; validNames }`
- **Summary**: Why a `ParticleEffectPlayer.parameters` text is not valid for an effect.

| Member | Required | Type |
|---|---|---|
| `expected` | yes | `string` |
| `parameter` | no | `string` |
| `actual` | no | `unknown` |
| `validNames` | yes | `readonly string[]` |

### VfxReflectedField

- **Kind**: `interface`
- **Signature**: `interface VfxReflectedField { name; type; offset; size; alignment; defaultValue? }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `type` | yes | `VfxValueType` |
| `offset` | yes | `number` |
| `size` | yes | `number` |
| `alignment` | yes | `number` |
| `defaultValue` | no | `VfxValue` |

### VfxReflectedStruct

- **Kind**: `interface`
- **Signature**: `interface VfxReflectedStruct { name; fields; size; alignment }`

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `fields` | yes | `readonly VfxReflectedField[]` |
| `size` | yes | `number` |
| `alignment` | yes | `number` |

### VfxReplayInput

- **Kind**: `interface`
- **Signature**: `interface VfxReplayInput { seed; tick; generation; sequence; fingerprint; payload; values; channelInputs, … (+1) }`

| Member | Required | Type |
|---|---|---|
| `seed` | yes | `number` |
| `tick` | yes | `number` |
| `generation` | yes | `number` |
| `sequence` | yes | `number` |
| `fingerprint` | yes | `string` |
| `payload` | yes | `Uint8Array` |
| `values` | yes | `Values` |
| `channelInputs` | yes | `readonly VfxChannelInput[]` |
| `droppedCount` | yes | `number` |

### VfxStructuredInputBank

- **Kind**: `interface`
- **Signature**: `interface VfxStructuredInputBank { recordStrideBytes; capacity; write; clear; snapshot; dispose }`

| Member | Required | Type |
|---|---|---|
| `recordStrideBytes` | yes | `number` |
| `capacity` | yes | `number` |
| `write` | yes | `(index: number, bytes: Uint8Array) => Result<void, VfxDataInterfaceError>` |
| `clear` | yes | `(index?: number) => Result<void, VfxDataInterfaceError>` |
| `snapshot` | yes | `() => Uint8Array \| undefined` |
| `dispose` | yes | `() => void` |

### VfxValue

- **Kind**: `type`
- **Signature**: `type VfxValue = number | readonly number[]`

### VfxValueMap

- **Kind**: `type`
- **Signature**: `type VfxValueMap = Readonly<Record<string, VfxValue>>`

### vfxValueMatches

- **Kind**: `function`
- **Signature**: `(type: VfxValueType, value: unknown) => boolean`
- **Summary**: Whether `value` is a finite, range-checked WGSL value of `type`.

### VfxValueType

- **Kind**: `type`
- **Signature**: `type VfxValueType = keyof typeof WGSL_NUMERIC_LAYOUT`

### VfxWaterSurfaceIdentity

- **Kind**: `interface`
- **Signature**: `interface VfxWaterSurfaceIdentity { bodyGuid; bodyBindingGeneration; sourceBodyGeneration; source; sourceRecipeGuid; simulationGeneration; sequence; sourceFrame, … (+2) }`

| Member | Required | Type |
|---|---|---|
| `bodyGuid` | yes | `string` |
| `bodyBindingGeneration` | yes | `number` |
| `sourceBodyGeneration` | yes | `number` |
| `source` | yes | `'live' \| 'baked'` |
| `sourceRecipeGuid` | yes | `string` |
| `simulationGeneration` | yes | `number` |
| `sequence` | yes | `number` |
| `sourceFrame` | yes | `Readonly<{ readonly generation: number; readonly sequence: number; readonly step: number; readonly …` |
| `completion` | no | `Readonly<{ readonly frameId: number; readonly deviceGeneration: number; readonly graphGeneration: n…` |
| `domain` | yes | `Readonly<{ readonly originXZ: readonly [number, number]; readonly originY: number; readonly spacing…` |
