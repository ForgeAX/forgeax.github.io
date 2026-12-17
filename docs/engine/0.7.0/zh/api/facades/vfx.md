# @forgeax/engine/vfx

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 152 个导出

Runtime-safe code-first GPU VFX source, asset loading, player intent, and per-frame GPU work contracts.

```ts
import { ... } from '@forgeax/engine/vfx';
```

## 导出符号

### acquireVfxGpuEventChannel

- **类型**: `function`
- **签名**: `(world: World, channel: number, capacity: number) => ResultErr<{ code: "vfx-output-not-owned"; expected: string; hint: string; detail: { channel: number; }; }> | ResultErr<{ code: "vfx-output-channel…`
- **说明**: Channel contributions share the one native buffer/transport, with independent per-frame quotas.

### buildVfxRecoveryIntents

- **类型**: `function`
- **签名**: `<T extends Omit<VfxGpuTickIntent, "effect" | "forceFields">>(latest: T | undefined, exactInputs?: readonly T[]) => readonly T[]`

### createParticleEffectInstance

- **类型**: `function`
- **签名**: `<Values extends VfxValueMap>(contract: VfxEffectContract<Values>, options?: VfxInstanceOptions<Values>) => ParticleEffectInstance<Values>`

### createVfxEffectContract

- **类型**: `function`
- **签名**: `<Values extends VfxValueMap = Readonly<Record<string, VfxValue>>>(reflection: VfxEffectReflection) => VfxEffectContract<Values>`

### createVfxGpuEventOutput

- **类型**: `function`
- **签名**: `(world: World, capacity: number) => ResultErr<{ code: "vfx-output-capacity-invalid"; expected: string; hint: string; detail: { capacity: number; }; }> | ResultErr<{ code: "vfx-output-already-owned"; …`
- **说明**: A bounded stream of GPU-produced events, never a particle-state mirror.

### createVfxInspectSnapshot

- **类型**: `function`
- **签名**: `(input: VfxInspectSnapshotInput) => { readonly error?: { readonly code: string; readonly expected: string; readonly hint: string; readonly detail: unknown; } | undefined; readonly gpuTiming?: {} | nu…`

### createVfxStructuredInputBank

- **类型**: `function`
- **签名**: `(options: { readonly recordStrideBytes: number; readonly capacity: number; }) => Result<VfxStructuredInputBank, VfxDataInterfaceError>`
- **说明**: CPU author observations; allocation and upload of GPU storage stay in Render.

### defaultParticleRendererAttributes

- **类型**: `function`
- **签名**: `(kind: ParticleRendererSourceV3["kind"]) => ParticleRendererSemanticMap`
- **说明**: Default mapping for fields with implicit runtime behavior; overrides merge in the compiler.

### defineParticleEffectSourceV3

- **类型**: `function`
- **签名**: `<T extends ParticleEffectSourceV3>(source: T) => T`

### deriveVfxCustomLayout

- **类型**: `function`
- **签名**: `(struct: VfxReflectedStruct, maxLanes?: number) => VfxCustomLayout`
- **说明**: Re-derive custom offsets from reflected fields and reject the bounded renderer budget.

### describeVfxGpuEffect

- **类型**: `function`
- **签名**: `(effect: VfxGpuEffectAsset) => VfxAuthoringDescriptor`
- **说明**: Project the cooked runtime asset into a compiler-free, UI-neutral authoring read model.

### exactVfxRecoveryInputs

- **类型**: `function`
- **签名**: `<T extends Omit<VfxGpuTickIntent, "effect" | "forceFields">>(latest: T, inputs: readonly T[]) => Result<readonly T[], VfxGpuRecoveryError>`

### GpuSlotAllocatorSource

- **类型**: `interface`
- **签名**: `interface GpuSlotAllocatorSource { acquire?; control?; state; commands; maxCommandCount }`
- **说明**: Persistent GPU slots, independently of the ordinary scheduled spawn stream.

| 成员 | 必填 | 类型 |
|---|---|---|
| `acquire` | 否 | `string` |
| `control` | 否 | `string` |
| `state` | 是 | `{ readonly active: string; readonly priority: string; readonly cursor: string; readonly sequence: s…` |
| `commands` | 是 | `readonly { readonly sequence: string; readonly count: string }[]` |
| `maxCommandCount` | 是 | `number` |

### GpuSlotAllocatorSourceError

- **类型**: `interface`
- **签名**: `interface GpuSlotAllocatorSourceError { path; expected }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `expected` | 是 | `string` |

### isParticleRendererSortingV3

- **类型**: `function`
- **签名**: `(value: unknown) => value is ParticleRendererSortingV3`

### isParticleTopologyRenderer

- **类型**: `function`
- **签名**: `(renderer: ParticleRendererSourceV3) => renderer is ParticleTopologyRendererSourceV3`

### isVfxFieldTransform

- **类型**: `function`
- **签名**: `(value: unknown) => value is readonly number[] | Float32Array`
- **说明**: Affine transforms must remain representable and invertible in the GPU f32 ABI.

### isVfxGpuEffectAsset

- **类型**: `function`
- **签名**: `(value: unknown) => value is VfxGpuEffectAsset`
- **说明**: Narrow an AssetRegistry payload without making editor consumers duplicate the cooked program shape.

### isVfxStructuredInputData

- **类型**: `function`
- **签名**: `(value: unknown) => value is Uint8Array`

### loadVfxGpuEffect

- **类型**: `function`
- **签名**: `(registry: AssetRegistry, guid: string | AssetGuid) => Promise<Result<AssetHandle<"particle-effect", VfxGpuEffectAsset>, RuntimeAssetError>>`

### parseGpuSlotAllocatorSource

- **类型**: `function`
- **签名**: `(value: unknown) => Result<GpuSlotAllocatorSource, GpuSlotAllocatorSourceError>`

### parseParticleEffectSourceV3

- **类型**: `function`
- **签名**: `(value: unknown, runtimeReferences?: boolean) => Result<ParticleEffectSourceV3, ParticleCodeSourceError>`
- **说明**: Parse the single Program v3 source shape.

### parseVfxStageDeclarations

- **类型**: `function`
- **签名**: `(source: string) => Result<readonly ParticleStageSource[], ParticleCodeSourceError>`
- **说明**: Parse compiler-owned stage metadata from authored WGSL comments.

### PARTICLE_CODE_DEFAULT_MODULE_ID

- **类型**: `const`
- **签名**: `"forgeax_vfx::default"`
- **说明**: Engine-owned seed module used by newly-authored particle effects.

### PARTICLE_MANAGED_STAGE_IDS

- **类型**: `const`
- **签名**: `readonly ["spawn", "update", "scan", "compact"]`
- **说明**: Built-in managed dispatches a custom stage may depend on without declaring them.

### PARTICLE_RENDERER_SEMANTICS

- **类型**: `const`
- **签名**: `Readonly<Record<"mesh" | "billboard" | "ribbon" | "trail" | "beam", readonly ParticleRendererSemantic[]>>`
- **说明**: Renderer semantic vocabulary shared by source validation and compiler reflection.

### PARTICLE_STAGE_RESOURCE_NAMES

- **类型**: `const`
- **签名**: `readonly ["particles", "runtime", "aliveIndices", "counters", "indirect", "scratch", "billboardInstances", "channelInputs", "events", "eventCounters"]`

### ParticleAttributeRef

- **类型**: `type`
- **签名**: `type ParticleAttributeRef = | { readonly source: 'core'; readonly name: VfxParticleCoreAttribute } | { readonly source: 'custom'; readonly name: string }`

### ParticleBoundsSource

- **类型**: `type`
- **签名**: `type ParticleBoundsSource = | { readonly kind: 'aabb'; readonly min: readonly [number, number, number]; readonly max: readonly [number, number, number]; } | { readonly kind: 'sphere'; readonly center…`

### ParticleChannelOverflowPolicy

- **类型**: `type`
- **签名**: `type ParticleChannelOverflowPolicy = ParticleRendererOverflowPolicy`

### ParticleChannelSource

- **类型**: `interface`
- **签名**: `interface ParticleChannelSource { id; payload?; capacity; overflow }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `payload` | 否 | `'impact'` |
| `capacity` | 是 | `number` |
| `overflow` | 是 | `ParticleChannelOverflowPolicy` |

### ParticleCodeSourceError

- **类型**: `interface`
- **签名**: `interface ParticleCodeSourceError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-source-invalid' \| 'vfx-source-version-unsupported' \| 'vfx-source-channel-invalid' \| 'vfx-sou…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `ParticleCodeSourceInvalidDetail` |

### ParticleCodeSourceInvalidDetail

- **类型**: `interface`
- **签名**: `interface ParticleCodeSourceInvalidDetail { path; emitterId?; stageId?; resource? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `emitterId` | 否 | `string` |
| `stageId` | 否 | `string` |
| `resource` | 否 | `string` |

### ParticleEffectAsset

- **类型**: `interface`
- **签名**: `interface ParticleEffectAsset { kind; schemaVersion; programFingerprint; emitters; program }`
- **说明**: Cooked particle effect payload shared by asset and ECS consumers.

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'particle-effect'` |
| `schemaVersion` | 是 | `3` |
| `programFingerprint` | 是 | `string` |
| `emitters` | 是 | `readonly ParticleEmitterDefinition[]` |
| `program` | 是 | `ParticleEffectProgram` |

### ParticleEffectAssetV3

- **类型**: `interface`
- **签名**: `interface ParticleEffectAssetV3 { schemaVersion; program }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `3` |
| `program` | 是 | `ParticleEffectProgramV3` |

### particleEffectContribution

- **类型**: `const`
- **签名**: `AssetDecoderContribution<VfxGpuEffectAsset, "particle-effect">`
- **说明**: VFX owner decoder contribution for the core registry's typed map.

### ParticleEffectInstance

- **类型**: `class`
- **签名**: `class ParticleEffectInstance { setChannelCapacity(), submit(), patch(), commit(), replay() }`

### ParticleEffectParameterSourceV3

- **类型**: `interface`
- **签名**: `interface ParticleEffectParameterSourceV3 { type; default? }`
- **说明**: One effect-declared, per-Player overridable parameter (typed uniform field).

| 成员 | 必填 | 类型 |
|---|---|---|
| `type` | 是 | `VfxValueType` |
| `default` | 否 | `VfxValue` |

### ParticleEffectPlayer

- **类型**: `component`
- **签名**: `Component<"ParticleEffectPlayer", { readonly effect: "asset<particle-effect>"; readonly playing: "bool"; readonly preparePipelines: "bool"; readonly seed: "u32"; readonly renderLayers: "f64"; readonl…`
- **说明**: ECS author intent for one shared particle effect.

### ParticleEffectPlayerData

- **类型**: `type`
- **签名**: `type ParticleEffectPlayerData = ShapeOf<SchemaOf<typeof ParticleEffectPlayer>>`
- **说明**: The serializable fields stored by {@link ParticleEffectPlayer}.

### ParticleEffectProgramV3

- **类型**: `interface`
- **签名**: `interface ParticleEffectProgramV3 { format }`
- **说明**: Narrow Program v3 payload used by the new code-first compiler boundary.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'forgeax-vfx-program-5'` |

### ParticleEffectSourceV3

- **类型**: `interface`
- **签名**: `interface ParticleEffectSourceV3 { schemaVersion; parameters?; emitters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `3` |
| `parameters` | 否 | `Readonly<Record<string, ParticleEffectParameterSourceV3>>` |
| `emitters` | 是 | `readonly ParticleEmitterSourceV3[]` |

### ParticleEffectWorldBounds

- **类型**: `component`
- **签名**: `Component<"ParticleEffectWorldBounds", { readonly min: "array<f32, 3>"; readonly max: "array<f32, 3>"; }>`
- **说明**: Author-owned world visibility volume, independent of simulation coordinates.

### ParticleEmitterDefinition

- **类型**: `interface`
- **签名**: `interface ParticleEmitterDefinition { id; capacity }`
- **说明**: Runtime-ready definition for one cooked particle emitter.

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `capacity` | 是 | `number` |

### ParticleEmitterSourceV3

- **类型**: `interface`
- **签名**: `interface ParticleEmitterSourceV3 { pool?; renderers; waterGridEmission?; forceFields? }`
- **说明**: The structural emitter with its renderers refined to the v3 renderer vocabulary.

| 成员 | 必填 | 类型 |
|---|---|---|
| `pool` | 否 | `GpuSlotAllocatorSource` |
| `renderers` | 是 | `readonly ParticleRendererSourceV3[]` |
| `waterGridEmission` | 否 | `ParticleWaterGridEmissionSource` |
| `forceFields` | 否 | `readonly VfxForceField[]` |

### ParticleEventSource

- **类型**: `interface`
- **签名**: `interface ParticleEventSource { id; channel; subEmitter; fanOut; recursionDepth }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `channel` | 是 | `string` |
| `subEmitter` | 是 | `string` |
| `fanOut` | 是 | `number` |
| `recursionDepth` | 是 | `number` |

### ParticleRendererOverflowPolicy

- **类型**: `type`
- **签名**: `type ParticleRendererOverflowPolicy = 'drop-newest' | 'drop-oldest'`

### ParticleRendererSemantic

- **类型**: `type`
- **签名**: `type ParticleRendererSemantic = | 'position' | 'color' | 'size' | 'rotation' | 'subImage' | 'age' | 'sort' | 'orientation' | 'scale' | 'visibility' | 'width' | 'taper' | 'endpoint'`
- **说明**: Renderer fields with a concrete Program v3 projection.

### ParticleRendererSemanticMap

- **类型**: `type`
- **签名**: `type ParticleRendererSemanticMap = Readonly< Partial<Record<ParticleRendererSemantic, ParticleAttributeRef>> >`

### ParticleRendererSortingV3

- **类型**: `type`
- **签名**: `type ParticleRendererSortingV3 = (typeof PARTICLE_RENDERER_SORTING_MODES_V3)[number]`

### ParticleRendererSourceV3

- **类型**: `type`
- **签名**: `type ParticleRendererSourceV3 = | (ParticleRendererSourceV3Base & { readonly kind: 'billboard'; readonly blend?: 'additive' | 'alpha' | 'opaque-cutout'; readonly textureSheet?: ParticleTextureSheetSo…`

### ParticleStageDomain

- **类型**: `type`
- **签名**: `type ParticleStageDomain = 'particle'`

### ParticleStageResourceAccess

- **类型**: `type`
- **签名**: `type ParticleStageResourceAccess = 'read' | 'write' | 'read-write'`

### ParticleStageResourceSource

- **类型**: `interface`
- **签名**: `interface ParticleStageResourceSource { name; access }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `access` | 是 | `ParticleStageResourceAccess` |

### ParticleStageSource

- **类型**: `interface`
- **签名**: `interface ParticleStageSource { id; entry; domain; resources; dependsOn; iterationBudget }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `entry` | 是 | `string` |
| `domain` | 是 | `ParticleStageDomain` |
| `resources` | 是 | `readonly ParticleStageResourceSource[]` |
| `dependsOn` | 是 | `readonly string[]` |
| `iterationBudget` | 是 | `number` |

### ParticleTopologyRendererSourceV3

- **类型**: `type`
- **签名**: `type ParticleTopologyRendererSourceV3 = Extract< ParticleRendererSourceV3, { readonly capacity: number } >`
- **说明**: Strip renderers (ribbon/trail/beam) own a topology buffer sized by their required capacity.

### ParticleWaterGridCriterionSource

- **类型**: `interface`
- **签名**: `interface ParticleWaterGridCriterionSource { range; multiplier }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `range` | 是 | `readonly [number, number]` |
| `multiplier` | 是 | `number` |

### ParticleWaterGridEmissionSource

- **类型**: `interface`
- **签名**: `interface ParticleWaterGridEmissionSource { scanCellCapacity; maxParticlesPerFrame; minimumWaterDepthM; minimumEmissionAmount; globalEmissionMultiplier; maximumEmissionPerCell; criteria; depthRestrictionRangeM, … (+2) }`
- **说明**: Bounded GPU cell scan appended to the ordinary particle spawn lifecycle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `scanCellCapacity` | 是 | `number` |
| `maxParticlesPerFrame` | 是 | `number` |
| `minimumWaterDepthM` | 是 | `number` |
| `minimumEmissionAmount` | 是 | `number` |
| `globalEmissionMultiplier` | 是 | `number` |
| `maximumEmissionPerCell` | 是 | `number` |
| `criteria` | 是 | `Readonly<{ readonly curvature: ParticleWaterGridCriterionSource; readonly vorticity: ParticleWaterG…` |
| `depthRestrictionRangeM` | 是 | `readonly [number, number]` |
| `speedRestrictionRangeMPerSec` | 是 | `readonly [number, number]` |
| `particle` | 是 | `Readonly<{ readonly normalSpeedMPerSec: number; readonly randomSpeedMPerSec: number; readonly accel…` |

### prepareVfxGpuEffect

- **类型**: `function`
- **签名**: `(input: VfxProgramInput) => Promise<Result<VfxGpuEffectAsset, VfxGpuAssetError>>`
- **说明**: Validate cooked bytes before code-created or source-loaded effects are adopted.

### requiresExactVfxRecovery

- **类型**: `function`
- **签名**: `(intent: Pick<VfxGpuTickIntent, "emitter">) => boolean`
- **说明**: Pool recovery must consume exact inputs.

### resolveVfxDataInterfaces

- **类型**: `function`
- **签名**: `(requirements: readonly VfxDataInterfaceRequirement[], providers: readonly VfxDataInterfaceProvider[], generation: number, context?: VfxDataInterfaceCaptureContext) => Result<VfxDataInterfaceResoluti…`

### validateVfxForceFields

- **类型**: `function`
- **签名**: `(value: unknown, path?: string, runtime?: boolean) => Result<readonly VfxForceField[], VfxForceFieldError>`

### validateVfxPlayerParameters

- **类型**: `function`
- **签名**: `(text: string, fields: readonly Pick<VfxReflectedField, "name" | "type">[]) => Result<Readonly<Record<string, VfxValue>>, VfxPlayerParametersError>`
- **说明**: Parse and validate a Player `parameters` JSON text against an effect's declared parameter fields.

### VFX_FORCE_FIELD_BYTES_LIMIT

- **类型**: `const`
- **签名**: `number`

### VFX_FORCE_FIELD_LIMIT

- **类型**: `const`
- **签名**: `8`

### VFX_GPU_EVENT_OUTPUT

- **类型**: `resource`
- **签名**: `Resource<VfxGpuEventOutput>`

### VFX_GPU_OUTPUT_CHANNELS

- **类型**: `const`
- **签名**: `16`

### VFX_GPU_OUTPUT_HEADER_BYTES

- **类型**: `const`
- **签名**: `number`

### VFX_GPU_PROGRAM_ARTIFACT_KEY

- **类型**: `const`
- **签名**: `"particle-effect/program.json"`

### VFX_GPU_PROGRAM_FORMAT

- **类型**: `const`
- **签名**: `"forgeax-vfx-program-5"`
- **说明**: The only cooked GPU program ABI exposed by the runtime.

### VFX_GPU_RUNTIME_RESOURCE_KEY

- **类型**: `resource`
- **签名**: `Resource<VfxGpuRuntime>`

### VFX_PARAMETER_MAX

- **类型**: `const`
- **签名**: `32`

### VFX_PARAMETER_NAME

- **类型**: `const`
- **签名**: `RegExp`
- **说明**: Parameter names are WGSL identifiers outside the reserved `forgeax_` namespace.

### VFX_PARTICLE_CORE_LAYOUT

- **类型**: `const`
- **签名**: `VfxParticleCoreLayout`
- **说明**: Program v3 core layout.

### VFX_PARTICLE_CORE_STRIDE

- **类型**: `const`
- **签名**: `number`

### VFX_STRUCTURED_INPUT_BYTES_LIMIT

- **类型**: `const`
- **签名**: `number`

### VFX_VECTOR_FIELD_RESOLUTION_LIMIT

- **类型**: `const`
- **签名**: `64`

### VfxAuthoringCapabilityDescriptor

- **类型**: `interface`
- **签名**: `interface VfxAuthoringCapabilityDescriptor { id; state; reason? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `state` | 是 | `'executable' \| 'partial' \| 'unavailable'` |
| `reason` | 否 | `string` |

### VfxAuthoringDependencyDescriptor

- **类型**: `interface`
- **签名**: `interface VfxAuthoringDependencyDescriptor { kind; identity; sourcePath }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `kind` | 是 | `'asset' \| 'module' \| 'data-interface'` |
| `identity` | 是 | `string` |
| `sourcePath` | 是 | `string` |

### VfxAuthoringDescriptor

- **类型**: `interface`
- **签名**: `interface VfxAuthoringDescriptor { version; assetGuid; schemaVersion; artifactFingerprint; emitters; timeline; dependencies; capabilities }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `1` |
| `assetGuid` | 是 | `string` |
| `schemaVersion` | 是 | `3` |
| `artifactFingerprint` | 是 | `string` |
| `emitters` | 是 | `readonly VfxAuthoringEmitterDescriptor[]` |
| `timeline` | 是 | `readonly VfxAuthoringTimelineDescriptor[]` |
| `dependencies` | 是 | `readonly VfxAuthoringDependencyDescriptor[]` |
| `capabilities` | 是 | `readonly VfxAuthoringCapabilityDescriptor[]` |

### VfxAuthoringEmitterDescriptor

- **类型**: `interface`
- **签名**: `interface VfxAuthoringEmitterDescriptor { role; module }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `role` | 是 | `'emitter'` |
| `module` | 是 | `string` |

### VfxAuthoringFieldDescriptor

- **类型**: `interface`
- **签名**: `interface VfxAuthoringFieldDescriptor { path; label; value; valueType }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `label` | 是 | `string` |
| `value` | 是 | `VfxAuthoringValue` |
| `valueType` | 是 | `'text' \| 'number' \| 'boolean' \| 'vector' \| 'object'` |

### VfxAuthoringNodeDescriptor

- **类型**: `interface`
- **签名**: `interface VfxAuthoringNodeDescriptor { id; role; label; sourcePath; fields; children }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `role` | 是 | `VfxAuthoringNodeRole` |
| `label` | 是 | `string` |
| `sourcePath` | 是 | `string` |
| `fields` | 是 | `readonly VfxAuthoringFieldDescriptor[]` |
| `children` | 是 | `readonly VfxAuthoringNodeDescriptor[]` |

### VfxAuthoringNodeRole

- **类型**: `type`
- **签名**: `type VfxAuthoringNodeRole = | 'emitter' | 'program' | 'parameters' | 'custom' | 'stage' | 'channel' | 'event' | 'renderer'`

### VfxAuthoringTimelineDescriptor

- **类型**: `interface`
- **签名**: `interface VfxAuthoringTimelineDescriptor { emitterId; rate; bursts; loopDuration?; warmupSeconds?; randomness? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `emitterId` | 是 | `string` |
| `rate` | 是 | `number` |
| `bursts` | 是 | `readonly { readonly time: number; readonly count: number; readonly spreadSeconds?: number; }[]` |
| `loopDuration` | 否 | `number` |
| `warmupSeconds` | 否 | `number` |
| `randomness` | 否 | `number` |

### VfxAuthoringValue

- **类型**: `type`
- **签名**: `type VfxAuthoringValue = | null | string | number | boolean | readonly VfxAuthoringValue[] | { readonly [key: string]: VfxAuthoringValue }`

### VfxChannelCounters

- **类型**: `interface`
- **签名**: `interface VfxChannelCounters { queued; produced; consumed; dropped; overflow; fanOut; recursionDepth; lastSequence }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `queued` | 是 | `number` |
| `produced` | 是 | `number` |
| `consumed` | 是 | `number` |
| `dropped` | 是 | `number` |
| `overflow` | 是 | `number` |
| `fanOut` | 是 | `number` |
| `recursionDepth` | 是 | `number` |
| `lastSequence` | 是 | `number` |

### VfxChannelInput

- **类型**: `interface`
- **签名**: `interface VfxChannelInput { channel; payload; sequence; tick? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 是 | `string` |
| `payload` | 是 | `VfxChannelPayload` |
| `sequence` | 是 | `number` |
| `tick` | 否 | `number` |

### VfxChannelPayload

- **类型**: `interface`
- **签名**: `interface VfxChannelPayload { position; strength }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `position` | 是 | `readonly [number, number, number]` |
| `strength` | 是 | `number` |

### VfxCustomLayout

- **类型**: `interface`
- **签名**: `interface VfxCustomLayout { name; stride; lanes }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `'VfxCustom'` |
| `stride` | 是 | `number` |
| `lanes` | 是 | `number` |

### VfxDataInterfaceBindingType

- **类型**: `type`
- **签名**: `type VfxDataInterfaceBindingType = VfxDataInterfaceBindingTypeByKind[VfxDataInterfaceKind]`

### VfxDataInterfaceCaptureContext

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceCaptureContext { frameNumber }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameNumber` | 是 | `number` |

### VfxDataInterfaceError

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-data-interface-missing' \| 'vfx-data-interface-wrong-type' \| 'vfx-data-interface-stale' \| 'vf…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `VfxDataInterfaceErrorDetail` |

### VfxDataInterfaceErrorDetail

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceErrorDetail { token; providerId?; expectedGeneration?; actualGeneration?; expectedBindingType?; actualBindingType?; expectedResourceKind?; actualResourceKind? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `token` | 是 | `VfxDataInterfaceToken` |
| `providerId` | 否 | `string` |
| `expectedGeneration` | 否 | `number` |
| `actualGeneration` | 否 | `number` |
| `expectedBindingType` | 否 | `VfxDataInterfaceBindingType` |
| `actualBindingType` | 否 | `VfxDataInterfaceBindingType` |
| `expectedResourceKind` | 否 | `VfxDataInterfaceResourceKind` |
| `actualResourceKind` | 否 | `VfxDataInterfaceResourceKind` |

### VfxDataInterfaceKind

- **类型**: `type`
- **签名**: `type VfxDataInterfaceKind = keyof VfxDataInterfaceBindingTypeByKind`

### VfxDataInterfaceLifetime

- **类型**: `type`
- **签名**: `type VfxDataInterfaceLifetime = 'generation'`

### VfxDataInterfaceProvider

- **类型**: `type`
- **签名**: `type VfxDataInterfaceProvider = { readonly id: string; readonly token: `vfx:${K}`; readonly kind: K; readonly bindingType: VfxDataInterfaceBindingTypeByKind[K]; readonly retainRecovery?: ( snapshot: …`

### VfxDataInterfaceRecoveryLease

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceRecoveryLease { release }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `release` | 是 | `() => void` |

### VfxDataInterfaceRequirement

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceRequirement { token; kind; binding; solverNormalBinding?; domainBinding?; waterEmissionBinding?; bindingType; lifetime, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `token` | 是 | `VfxDataInterfaceToken` |
| `kind` | 是 | `VfxDataInterfaceKind` |
| `binding` | 是 | `number` |
| `solverNormalBinding` | 否 | `number` |
| `domainBinding` | 否 | `number` |
| `waterEmissionBinding` | 否 | `number` |
| `bindingType` | 是 | `VfxDataInterfaceBindingType` |
| `lifetime` | 是 | `VfxDataInterfaceLifetime` |
| `sampleCount` | 否 | `1` |

### VfxDataInterfaceResolution

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceResolution { generation; resources }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `generation` | 是 | `number` |
| `resources` | 是 | `readonly VfxDataInterfaceResource[]` |

### VfxDataInterfaceResource

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceResource { recovery?; token; kind; bindingType; generation; sampleCount?; waterSurface?; resource?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `recovery` | 否 | `{ readonly frameNumber: number; readonly version: string; readonly temporal?: { readonly timeline: …` |
| `token` | 是 | `VfxDataInterfaceToken` |
| `kind` | 是 | `VfxDataInterfaceKind` |
| `bindingType` | 是 | `VfxDataInterfaceBindingType` |
| `generation` | 是 | `number` |
| `sampleCount` | 否 | `number` |
| `waterSurface` | 否 | `VfxWaterSurfaceIdentity` |
| `resource` | 否 | `{ readonly kind: \| 'buffer' \| 'texture-view' \| 'sampler' \| 'feature-texture-reference' \| 'uniform-d…` |
| `textureViewPair` | 否 | `{ readonly grid: VfxDataInterfaceTextureView; readonly solverNormal: VfxDataInterfaceTextureView; }` |

### VfxDataInterfaceTextureView

- **类型**: `interface`
- **签名**: `interface VfxDataInterfaceTextureView { value; logicalTarget?; asset?; retainResidency? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `value` | 是 | `unknown` |
| `logicalTarget` | 否 | `unknown` |
| `asset` | 否 | `Readonly<{ guid: string; revision: number }>` |
| `retainResidency` | 否 | `() => { release(evict?: boolean): void }` |

### VfxDataInterfaceToken

- **类型**: `type`
- **签名**: `type VfxDataInterfaceToken = `vfx:${VfxDataInterfaceKind}``

### VfxEffectContract

- **类型**: `interface`
- **签名**: `interface VfxEffectContract { reflection; fingerprint; packedSize; parameterSize; customStride; defaults; createValues; validateValues, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `reflection` | 是 | `VfxEffectReflection` |
| `fingerprint` | 是 | `string` |
| `packedSize` | 是 | `number` |
| `parameterSize` | 是 | `number` |
| `customStride` | 是 | `number` |
| `defaults` | 是 | `Values` |
| `createValues` | 是 | `(initial?: Partial<Values>) => Result<Values, VfxEffectContractError>` |
| `validateValues` | 是 | `(values: VfxValueMap) => Result<Values, VfxEffectContractError>` |
| `pack` | 是 | `(values: Values) => Result<Uint8Array, VfxEffectContractError>` |
| `packParameters` | 是 | `(values: Values) => Result<Uint8Array, VfxEffectContractError>` |
| `packCustom` | 是 | `(values: VfxValueMap) => Result<Uint8Array, VfxEffectContractError>` |

### VfxEffectContractError

- **类型**: `interface`
- **签名**: `interface VfxEffectContractError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-value-unknown-field' \| 'vfx-value-type-mismatch' \| 'vfx-value-not-finite' \| 'vfx-reflection-…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `VfxEffectContractErrorDetail` |

### VfxEffectContractErrorDetail

- **类型**: `interface`
- **签名**: `interface VfxEffectContractErrorDetail { path; actual? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `actual` | 否 | `unknown` |

### VfxEffectReflection

- **类型**: `interface`
- **签名**: `interface VfxEffectReflection { version; parameters; custom; core; customLayout; dataInterfaces?; fingerprint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `3` |
| `parameters` | 是 | `VfxReflectedStruct` |
| `custom` | 是 | `VfxReflectedStruct` |
| `core` | 是 | `VfxParticleCoreLayout` |
| `customLayout` | 是 | `VfxCustomLayout` |
| `dataInterfaces` | 否 | `readonly VfxDataInterfaceRequirement[]` |
| `fingerprint` | 是 | `string` |

### VfxForceField

- **类型**: `type`
- **签名**: `type VfxForceField = | (VfxForceFieldBase & { readonly kind: 'sphere' | 'box' }) | (VfxForceFieldBase & { readonly kind: 'vector'; readonly texture: string | AssetHandle<'texture'>; readonly sampling…`

### VfxForceFieldError

- **类型**: `interface`
- **签名**: `interface VfxForceFieldError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-field-invalid' \| 'vfx-field-asset-missing' \| 'vfx-field-payload-invalid' \| 'vfx-field-capaci…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly path: string; readonly guid?: string }` |

### vfxForceFieldFailure

- **类型**: `function`
- **签名**: `(code: VfxForceFieldError["code"], path: string, expected: string, guid?: string) => Result<never, VfxForceFieldError>`

### VfxGpuAssetError

- **类型**: `interface`
- **签名**: `interface VfxGpuAssetError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-asset-version-unsupported' \| 'vfx-asset-v3-invalid' \| 'vfx-asset-v3-program-missing' \| 'vfx-…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly guid: string; readonly path: string }` |

### VfxGpuEffectAsset

- **类型**: `interface`
- **签名**: `interface VfxGpuEffectAsset { guid; program }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `program` | 是 | `VfxGpuProgram` |

### VfxGpuEmitterInspectSnapshot

- **类型**: `interface`
- **签名**: `interface VfxGpuEmitterInspectSnapshot { id; module; capacity; cameraVisible; sessionEnabled; phaseTick; tick; playCycle, … (+9) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `id` | 是 | `string` |
| `module` | 是 | `string` |
| `capacity` | 是 | `number` |
| `cameraVisible` | 是 | `boolean` |
| `sessionEnabled` | 是 | `boolean` |
| `phaseTick` | 是 | `number \| null` |
| `tick` | 是 | `number \| null` |
| `playCycle` | 是 | `number \| null` |
| `spawnCount` | 是 | `number` |
| `firstParticleId` | 是 | `number` |
| `reset` | 是 | `boolean` |
| `schedule` | 是 | `VfxGpuEmitterProgram['schedule']` |
| `bounds` | 是 | `VfxGpuEmitterProgram['bounds']` |
| `simulationWhenCulled` | 是 | `VfxGpuEmitterProgram['simulationWhenCulled']` |
| `renderers` | 是 | `readonly { readonly index: number; readonly kind: VfxGpuEmitterProgram['renderers'][number]['kind']…` |
| `stages` | 是 | `readonly string[]` |
| `dataInterfaces` | 是 | `readonly string[]` |

### VfxGpuEmitterProgram

- **类型**: `interface`
- **签名**: `interface VfxGpuEmitterProgram { schedule; bounds; waterGridEmission?; renderers; channels?; events?; simulationWhenCulled; instanceCompute?, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schedule` | 是 | `ParticleEmitterSourceV3['schedule']` |
| `bounds` | 是 | `ParticleEmitterSourceV3['bounds']` |
| `waterGridEmission` | 否 | `ParticleWaterGridEmissionSource` |
| `renderers` | 是 | `readonly ParticleRendererSourceV3[]` |
| `channels` | 否 | `readonly ParticleChannelSource[]` |
| `events` | 否 | `readonly ParticleEventSource[]` |
| `simulationWhenCulled` | 是 | `NonNullable<ParticleEmitterSourceV3['simulationWhenCulled']>` |
| `instanceCompute` | 否 | `VfxGpuInstanceComputeProgram` |
| `reflection` | 是 | `VfxGpuProgramReflection` |

### VfxGpuEmitterSource

- **类型**: `interface`
- **签名**: `interface VfxGpuEmitterSource { forceFields?; instanceGeneration; player; emitter; effect }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forceFields` | 否 | `Result<readonly VfxFieldTexture[], VfxForceFieldError>` |
| `instanceGeneration` | 是 | `number` |
| `player` | 是 | `EntityHandle` |
| `emitter` | 是 | `VfxGpuEmitterProgram` |
| `effect` | 是 | `VfxGpuEffectAsset` |

### VfxGpuEventOutput

- **类型**: `interface`
- **签名**: `interface VfxGpuEventOutput { epoch; capacity; channels; receive; acquire }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `epoch` | 是 | `number` |
| `capacity` | 是 | `number` |
| `channels` | 是 | `readonly VfxGpuOutputChannel[]` |
| `receive` | 是 | `(generation: number, sequence: number, events: readonly VfxGpuOutputEvent[]) => void` |
| `acquire` | 是 | `(channel: number, capacity: number) => ReturnType<typeof acquireChannel>` |

### VfxGpuInstanceComputeProgram

- **类型**: `interface`
- **签名**: `interface VfxGpuInstanceComputeProgram { format; jobBytes; wgsl; bindings }`
- **说明**: Explicit compiler-authored multi-instance compute contract.

| 成员 | 必填 | 类型 |
|---|---|---|
| `format` | 是 | `'forgeax-vfx-instance-compute-1'` |
| `jobBytes` | 是 | `352` |
| `wgsl` | 是 | `string` |
| `bindings` | 是 | `readonly BindGroupLayoutDescriptor[]` |

### VfxGpuOutputChannel

- **类型**: `interface`
- **签名**: `interface VfxGpuOutputChannel { channel; capacity; offset }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 是 | `number` |
| `capacity` | 是 | `number` |
| `offset` | 是 | `number` |

### VfxGpuOutputEvent

- **类型**: `interface`
- **签名**: `interface VfxGpuOutputEvent { channel; particleId; position; strength; tick }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `channel` | 是 | `number` |
| `particleId` | 是 | `number` |
| `position` | 是 | `readonly [number, number, number]` |
| `strength` | 是 | `number` |
| `tick` | 是 | `number` |

### VfxGpuPlayerInspectSnapshot

- **类型**: `interface`
- **签名**: `interface VfxGpuPlayerInspectSnapshot { player; assetGuid; programFingerprint; seed; delta; playing; values; queuedIntents, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `player` | 是 | `EntityHandle` |
| `assetGuid` | 是 | `string` |
| `programFingerprint` | 是 | `string` |
| `seed` | 是 | `number` |
| `delta` | 是 | `number` |
| `playing` | 是 | `boolean` |
| `values` | 是 | `{ readonly layoutFingerprint: string; readonly generation: number; readonly pendingPatchCount: numb…` |
| `queuedIntents` | 是 | `number` |
| `queuedTicks` | 是 | `number` |
| `lastCommitted` | 是 | `VfxGpuCommittedInspectSnapshot \| null` |
| `channels` | 是 | `VfxChannelCounters` |
| `emitters` | 是 | `readonly VfxGpuEmitterInspectSnapshot[]` |
| `diagnostics` | 是 | `readonly VfxGpuRuntimeDiagnostic[]` |

### VfxGpuProgram

- **类型**: `interface`
- **签名**: `interface VfxGpuProgram { emitters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `emitters` | 是 | `readonly VfxGpuEmitterProgram[]` |

### VfxGpuProgramReflection

- **类型**: `interface`
- **签名**: `interface VfxGpuProgramReflection { hooks; imports; resources; entryPoints; entryPointBindings?; bindings; layout; dataInterfaces, … (+5) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `hooks` | 是 | `readonly ['vfx_spawn', 'vfx_update']` |
| `imports` | 是 | `readonly string[]` |
| `resources` | 是 | `readonly string[]` |
| `entryPoints` | 是 | `readonly string[]` |
| `entryPointBindings` | 否 | `readonly ShaderEntryPointReads[]` |
| `bindings` | 是 | `readonly BindGroupLayoutDescriptor[]` |
| `layout` | 是 | `VfxEffectReflection` |
| `dataInterfaces` | 是 | `readonly VfxDataInterfaceRequirement[]` |
| `eventChannels` | 是 | `readonly ParticleChannelSource[]` |
| `events` | 是 | `readonly ParticleEventSource[]` |
| `eventEntryPoint` | 是 | `'forgeax_vfx_event_main'` |
| `stages` | 是 | `readonly VfxGpuStageReflection[]` |
| `renderers` | 是 | `readonly VfxGpuRendererReflection[]` |

### VfxGpuRecoveryContext

- **类型**: `interface`
- **签名**: `interface VfxGpuRecoveryContext { frameNumber; localToWorld; dataInterfaces; error? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `frameNumber` | 是 | `number` |
| `localToWorld` | 是 | `Float32Array` |
| `dataInterfaces` | 是 | `readonly VfxDataInterfaceResource[]` |
| `error` | 否 | `VfxDataInterfaceError` |

### VfxGpuRecoveryError

- **类型**: `interface`
- **签名**: `interface VfxGpuRecoveryError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-recovery-history-overflow' \| 'vfx-recovery-history-start-missing' \| 'vfx-recovery-history-in…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly player: EntityHandle; readonly emitterId: string; readonly maxRecords?: number; readonly…` |

### VfxGpuRendererReflection

- **类型**: `interface`
- **签名**: `interface VfxGpuRendererReflection { topology; resource; shaderInputs; materialInputDefinitions?; textureSheet?; pivot?; softParticle?; sorting?, … (+6) }`
- **说明**: Reflection of one executable renderer projection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `topology` | 是 | `ParticleRendererSourceV3['kind']` |
| `resource` | 是 | `string` |
| `shaderInputs` | 是 | `readonly string[]` |
| `materialInputDefinitions` | 否 | `readonly MaterialParticleInput[]` |
| `textureSheet` | 否 | `Required<ParticleTextureSheetSource>` |
| `pivot` | 否 | `readonly [number, number]` |
| `softParticle` | 否 | `ParticleSoftParticleSource & { readonly requiresDepth: true }` |
| `sorting` | 否 | `ParticleRendererSortingV3` |
| `stripKey` | 否 | `'alive-index'` |
| `historyLength` | 否 | `number` |
| `endpointField` | 否 | `'velocity'` |
| `lighting` | 否 | `'unlit' \| 'standard'` |
| `castShadows` | 是 | `boolean` |
| `receiveShadows` | 是 | `boolean` |

### VfxGpuRuntime

- **类型**: `class`
- **签名**: `class VfxGpuRuntime { effectVersion(), fieldTextureVersions(), #captureFields(), #releaseFields(), #releaseIntent(), #clearCommitted(), snapshot(), diagnostics() }`

### VfxGpuRuntimeDiagnostic

- **类型**: `interface`
- **签名**: `interface VfxGpuRuntimeDiagnostic { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-intent-queue-overflow' \| 'vfx-effect-unavailable' \| 'vfx-player-invalid' \| 'vfx-instance-com…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly player: EntityHandle; readonly emitterId?: string; readonly maxRecords?: number; readonl…` |

### VfxGpuRuntimeOptions

- **类型**: `interface`
- **签名**: `interface VfxGpuRuntimeOptions { maxQueuedTicks?; maxRecoveryRecords?; maxRecoveryPayloadBytes? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `maxQueuedTicks` | 否 | `number` |
| `maxRecoveryRecords` | 否 | `number` |
| `maxRecoveryPayloadBytes` | 否 | `number` |

### vfxGpuRuntimePlugin

- **类型**: `function`
- **签名**: `(options?: VfxGpuRuntimeOptions) => Plugin`

### VfxGpuStageReflection

- **类型**: `interface`
- **签名**: `interface VfxGpuStageReflection { entryPoint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entryPoint` | 是 | `string` |

### VfxGpuTickIntent

- **类型**: `interface`
- **签名**: `interface VfxGpuTickIntent { forceFields?; sequence; player; emitter; effect; programFingerprint; reset; recovering?, … (+21) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `forceFields` | 否 | `Result<readonly VfxFieldTexture[], VfxForceFieldError>` |
| `sequence` | 是 | `number` |
| `player` | 是 | `EntityHandle` |
| `emitter` | 是 | `VfxGpuEmitterProgram` |
| `effect` | 是 | `VfxGpuEffectAsset` |
| `programFingerprint` | 是 | `string` |
| `reset` | 是 | `boolean` |
| `recovering` | 否 | `true` |
| `recoveryContext` | 否 | `VfxGpuRecoveryContext` |
| `delta` | 是 | `number` |
| `initialDelta` | 是 | `number` |
| `warmup` | 否 | `boolean` |
| `warmupSteps` | 否 | `number` |
| `elapsed` | 是 | `number` |
| `worldElapsed` | 是 | `number` |
| `phaseTick` | 是 | `number` |
| `tick` | 是 | `number` |
| `seed` | 是 | `number` |
| `playCycle` | 是 | `number` |
| `spawnCount` | 是 | `number` |
| `waterGridEmission` | 否 | `VfxGpuEmitterProgram['waterGridEmission']` |
| `firstParticleId` | 是 | `number` |
| `instanceGeneration` | 是 | `number` |
| `instancePatchCount` | 是 | `number` |
| `parameterBlock` | 是 | `Uint8Array` |
| `canonicalPayload` | 是 | `Uint8Array` |
| `replayInput` | 是 | `VfxReplayInput<VfxValueMap>` |
| `channelInputs` | 是 | `VfxReplayInput<VfxValueMap>['channelInputs']` |
| `eventCounters` | 是 | `VfxChannelCounters` |

### VfxGpuUpdate

- **类型**: `system`
- **签名**: `SystemSet`

### VfxInstanceCommit

- **类型**: `interface`
- **签名**: `interface VfxInstanceCommit { seed; tick; generation; sequence; values; parameterBlock; canonicalPayload; replayInput, … (+3) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seed` | 是 | `number` |
| `tick` | 是 | `number` |
| `generation` | 是 | `number` |
| `sequence` | 是 | `number` |
| `values` | 是 | `Values` |
| `parameterBlock` | 是 | `Uint8Array` |
| `canonicalPayload` | 是 | `Uint8Array` |
| `replayInput` | 是 | `VfxReplayInput<Values>` |
| `patchCount` | 是 | `number` |
| `channelInputs` | 是 | `readonly VfxChannelInput[]` |
| `droppedCount` | 是 | `number` |

### VfxInstanceCommitOptions

- **类型**: `interface`
- **签名**: `interface VfxInstanceCommitOptions { seed; tick }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seed` | 是 | `number` |
| `tick` | 是 | `number` |

### VfxInstanceError

- **类型**: `interface`
- **签名**: `interface VfxInstanceError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| VfxEffectContractError['code'] \| 'vfx-instance-parent-mismatch' \| 'vfx-instance-replay-mismatch' …` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly path: string; readonly actual?: unknown }` |

### VfxInstanceOptions

- **类型**: `interface`
- **签名**: `interface VfxInstanceOptions { parent?; initialValues?; channels? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `parent` | 否 | `VfxInstanceParent<Values>` |
| `initialValues` | 否 | `Partial<Values>` |
| `channels` | 否 | `readonly ParticleChannelSource[]` |

### VfxInstanceParent

- **类型**: `interface`
- **签名**: `interface VfxInstanceParent { fingerprint; defaults }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `fingerprint` | 是 | `string` |
| `defaults` | 是 | `Values` |

### VfxParticleCoreAttribute

- **类型**: `type`
- **签名**: `type VfxParticleCoreAttribute = (typeof CORE_FIELDS)[number]['name']`
- **说明**: The particle core is a storage-buffer ABI, not a convenient object shape.

### vfxParticleCoreField

- **类型**: `function`
- **签名**: `(name: VfxParticleCoreAttribute) => VfxParticleCoreField`

### VfxParticleCoreField

- **类型**: `interface`
- **签名**: `interface VfxParticleCoreField { name; type; offset; size; alignment }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `VfxParticleCoreAttribute` |
| `type` | 是 | `VfxValueType \| 'u32'` |
| `offset` | 是 | `number` |
| `size` | 是 | `number` |
| `alignment` | 是 | `number` |

### VfxParticleCoreLayout

- **类型**: `interface`
- **签名**: `interface VfxParticleCoreLayout { name; fields; size; alignment; stride; fingerprint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `'VfxParticle'` |
| `fields` | 是 | `readonly VfxParticleCoreField[]` |
| `size` | 是 | `number` |
| `alignment` | 是 | `16` |
| `stride` | 是 | `number` |
| `fingerprint` | 是 | `string` |

### vfxPlayerParameters

- **类型**: `function`
- **签名**: `(values: Readonly<Record<string, number | readonly number[]>>) => string`
- **说明**: Serialize per-Player parameter overrides for `ParticleEffectPlayer.parameters`.

### VfxPlayerParametersError

- **类型**: `interface`
- **签名**: `interface VfxPlayerParametersError { expected; parameter?; actual?; validNames }`
- **说明**: Why a `ParticleEffectPlayer.parameters` text is not valid for an effect.

| 成员 | 必填 | 类型 |
|---|---|---|
| `expected` | 是 | `string` |
| `parameter` | 否 | `string` |
| `actual` | 否 | `unknown` |
| `validNames` | 是 | `readonly string[]` |

### VfxReflectedField

- **类型**: `interface`
- **签名**: `interface VfxReflectedField { name; type; offset; size; alignment; defaultValue? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `type` | 是 | `VfxValueType` |
| `offset` | 是 | `number` |
| `size` | 是 | `number` |
| `alignment` | 是 | `number` |
| `defaultValue` | 否 | `VfxValue` |

### VfxReflectedStruct

- **类型**: `interface`
- **签名**: `interface VfxReflectedStruct { name; fields; size; alignment }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `fields` | 是 | `readonly VfxReflectedField[]` |
| `size` | 是 | `number` |
| `alignment` | 是 | `number` |

### VfxReplayInput

- **类型**: `interface`
- **签名**: `interface VfxReplayInput { seed; tick; generation; sequence; fingerprint; payload; values; channelInputs, … (+1) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `seed` | 是 | `number` |
| `tick` | 是 | `number` |
| `generation` | 是 | `number` |
| `sequence` | 是 | `number` |
| `fingerprint` | 是 | `string` |
| `payload` | 是 | `Uint8Array` |
| `values` | 是 | `Values` |
| `channelInputs` | 是 | `readonly VfxChannelInput[]` |
| `droppedCount` | 是 | `number` |

### VfxStructuredInputBank

- **类型**: `interface`
- **签名**: `interface VfxStructuredInputBank { recordStrideBytes; capacity; write; clear; snapshot; dispose }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `recordStrideBytes` | 是 | `number` |
| `capacity` | 是 | `number` |
| `write` | 是 | `(index: number, bytes: Uint8Array) => Result<void, VfxDataInterfaceError>` |
| `clear` | 是 | `(index?: number) => Result<void, VfxDataInterfaceError>` |
| `snapshot` | 是 | `() => Uint8Array \| undefined` |
| `dispose` | 是 | `() => void` |

### VfxValue

- **类型**: `type`
- **签名**: `type VfxValue = number | readonly number[]`

### VfxValueMap

- **类型**: `type`
- **签名**: `type VfxValueMap = Readonly<Record<string, VfxValue>>`

### vfxValueMatches

- **类型**: `function`
- **签名**: `(type: VfxValueType, value: unknown) => boolean`
- **说明**: Whether `value` is a finite, range-checked WGSL value of `type`.

### VfxValueType

- **类型**: `type`
- **签名**: `type VfxValueType = keyof typeof WGSL_NUMERIC_LAYOUT`

### VfxWaterSurfaceIdentity

- **类型**: `interface`
- **签名**: `interface VfxWaterSurfaceIdentity { bodyGuid; bodyBindingGeneration; sourceBodyGeneration; source; sourceRecipeGuid; simulationGeneration; sequence; sourceFrame, … (+2) }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `bodyGuid` | 是 | `string` |
| `bodyBindingGeneration` | 是 | `number` |
| `sourceBodyGeneration` | 是 | `number` |
| `source` | 是 | `'live' \| 'baked'` |
| `sourceRecipeGuid` | 是 | `string` |
| `simulationGeneration` | 是 | `number` |
| `sequence` | 是 | `number` |
| `sourceFrame` | 是 | `Readonly<{ readonly generation: number; readonly sequence: number; readonly step: number; readonly …` |
| `completion` | 否 | `Readonly<{ readonly frameId: number; readonly deviceGeneration: number; readonly graphGeneration: n…` |
| `domain` | 是 | `Readonly<{ readonly originXZ: readonly [number, number]; readonly originY: number; readonly spacing…` |
