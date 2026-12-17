# @forgeax/engine/vfx-compiler

> ForgeAX Engine 0.7.0 · Tier: `game` · 40 exports

Build-time composition, validation, reflection, and deterministic cooking for authored VFX WGSL hooks.

```ts
import { ... } from '@forgeax/engine/vfx-compiler';
```

## Exports

### buildParticleStagePlan

- **Kind**: `function`
- **Signature**: `(source: string) => Result<ParticleManagedStagePlan, ParticleStagePlanError | ParticleCodeSourceError>`
- **Summary**: Validate and normalize compiler-owned particle stage declarations.

### cookParticleCodeEffect

- **Kind**: `function`
- **Signature**: `(sourceValue: unknown, modules: Readonly<Record<string, ParticleCodeModuleSet>>, materials?: ParticleMaterialInputCatalog) => Promise<Result<ParticleCodeCookProduct, ParticleCodeCookError>>`

### cookParticleCodeProgram

- **Kind**: `function`
- **Signature**: `(sourceValue: unknown, modules: Readonly<Record<string, ParticleCodeModuleSet>>, materials?: ParticleMaterialInputCatalog) => Promise<Result<ParticleCodeProgramArtifact, ParticleCodeCookError>>`
- **Summary**: Deterministic Program v3 cook path.

### createParticleCodeNativeCooker

- **Kind**: `function`
- **Signature**: `(modules: Readonly<Record<string, ParticleCodeModuleSet>>, materials?: ParticleMaterialInputCatalog) => NativeCooker<ParticleCodeEffectPayload, ParticleCodeNativeCookInput>`
- **Summary**: Native cooker adapter for the executable Program v3 payload.

### createParticleCodeNativeCookerFromRoots

- **Kind**: `function`
- **Signature**: `(roots: readonly string[], materials?: ParticleMaterialInputCatalog) => NativeCooker<ParticleCodeEffectPayload, ParticleCodeNativeCookInput>`

### createParticleStageManagedRuntime

- **Kind**: `function`
- **Signature**: `(plan: ParticleManagedStagePlan) => string`
- **Summary**: Generate a managed compute wrapper for every validated author stage.

### createVfxVectorFieldTexture

- **Kind**: `function`
- **Signature**: `(input: { readonly resolution: readonly [number, number, number]; readonly field: { readonly kind: "constant"; readonly value: readonly [number, number, number]; } | { readonly kind: "radial" | "vort…`
- **Summary**: Build-time ordinary texture producer.

### PARTICLE_CODE_DEFAULT_MODULE

- **Kind**: `const`
- **Signature**: `"#import forgeax_vfx::prelude::{VfxParticle, VfxSpawnContext, VfxUpdateContext, vfx_integrate}\nfn vfx_spawn(ctx: VfxSpawnContext, particle: ptr<function, VfxParticle>) {\n (*particle).position = vec…`
- **Summary**: Small v3-only default module for smoke fixtures and tooling examples.

### PARTICLE_CODE_PRELUDE

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Program v3 prelude generated from the Core layout.

### PARTICLE_CODE_PRELUDE_MODULE_ID

- **Kind**: `const`
- **Signature**: `"forgeax_vfx::prelude"`

### PARTICLE_CODE_PROGRAM_ARTIFACT_KEY

- **Kind**: `const`
- **Signature**: `"particle-effect/program.json"`

### PARTICLE_CODE_PROGRAM_FORMAT

- **Kind**: `const`
- **Signature**: `"forgeax-vfx-program-5"`
- **Summary**: The single public cooked-program ABI.

### PARTICLE_EVENT_MANAGED_RUNTIME

- **Kind**: `const`
- **Signature**: `"\nstruct ForgeaxVfxEvent {\n position: vec4<f32>,\n strength: f32,\n sequence: u32,\n channel: u32,\n reserved: u32,\n}\n\n@group(0) @binding(8) var<storage, read_write> forgeax_vfx_event_buffer: ar…`

### PARTICLE_MANAGED_RUNTIME_V3

- **Kind**: `const`
- **Signature**: `string`
- **Summary**: Single executable Program v3 GPU shell; no legacy-ABI rewrite step.

### ParticleAttributeRef

- **Kind**: `type`
- **Signature**: `type ParticleAttributeRef = | { readonly source: 'core'; readonly name: VfxParticleCoreAttribute } | { readonly source: 'custom'; readonly name: string }`

### ParticleCodeCompileError

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeCompileError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-hook-missing' \| 'vfx-hook-invalid' \| 'vfx-reserved-surface-conflict' \| 'vfx-module-missing' …` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly emitterId: string; readonly module?: string; readonly hook?: 'vfx_spawn' \| 'vfx_update';…` |

### ParticleCodeCookError

- **Kind**: `type`
- **Signature**: `type ParticleCodeCookError = | ParticleCodeSourceError | ParticleCodeCompileError | VfxReflectionError | ParticleStagePlanError`

### ParticleCodeCookProduct

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeCookProduct { asset; artifact; refs }`

| Member | Required | Type |
|---|---|---|
| `asset` | yes | `ParticleCodeEffectPayload` |
| `artifact` | yes | `ParticleCodeProgramArtifact` |
| `refs` | yes | `readonly string[]` |

### ParticleCodeCookSource

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeCookSource { effect; modules; materials? }`
- **Summary**: Serializable Pack Cook source; shader compilation belongs to Native Cook.

| Member | Required | Type |
|---|---|---|
| `effect` | yes | `ParticleEffectSourceV3` |
| `modules` | yes | `Readonly<Record<string, ParticleCodeModuleSet>>` |
| `materials` | no | `ParticleMaterialInputCatalog` |

### ParticleCodeEffectPayload

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeEffectPayload {  }`

### ParticleCodeModuleSet

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeModuleSet { entry; imports? }`

| Member | Required | Type |
|---|---|---|
| `entry` | yes | `string` |
| `imports` | no | `Readonly<Record<string, string>>` |

### ParticleCodeNativeCookInput

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeNativeCookInput { guid; source }`

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |
| `source` | yes | `unknown` |

### ParticleCodeProgram

- **Kind**: `type`
- **Signature**: `type ParticleCodeProgram = Omit<VfxGpuProgram, 'fingerprint'>`
- **Summary**: The runtime GPU program before its canonical bytes are fingerprinted.

### ParticleCodeProgramArtifact

- **Kind**: `interface`
- **Signature**: `interface ParticleCodeProgramArtifact { artifactKey; mimeType; bytes; fingerprint; program }`

| Member | Required | Type |
|---|---|---|
| `artifactKey` | yes | `typeof PARTICLE_CODE_PROGRAM_ARTIFACT_KEY` |
| `mimeType` | yes | `'application/vnd.forgeax.vfx-program+json'` |
| `bytes` | yes | `Uint8Array` |
| `fingerprint` | yes | `string` |
| `program` | yes | `ParticleCodeProgram` |

### ParticleEffectSourceV3

- **Kind**: `interface`
- **Signature**: `interface ParticleEffectSourceV3 { schemaVersion; parameters?; emitters }`

| Member | Required | Type |
|---|---|---|
| `schemaVersion` | yes | `3` |
| `parameters` | no | `Readonly<Record<string, ParticleEffectParameterSourceV3>>` |
| `emitters` | yes | `readonly ParticleEmitterSourceV3[]` |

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

### ParticleManagedStagePlan

- **Kind**: `interface`
- **Signature**: `interface ParticleManagedStagePlan { stages; fingerprint }`

| Member | Required | Type |
|---|---|---|
| `stages` | yes | `readonly VfxGpuStageReflection[]` |
| `fingerprint` | yes | `string` |

### ParticleMaterialInputCatalog

- **Kind**: `type`
- **Signature**: `type ParticleMaterialInputCatalog = Readonly< Record<string, readonly MaterialParticleInput[]> >`
- **Summary**: Material artifact metadata supplied to the VFX cook boundary.

### ParticleRendererReflection

- **Kind**: `type`
- **Signature**: `type ParticleRendererReflection = Omit< VfxGpuRendererReflection, | 'attributes' | 'materialInputs' | 'materialInputDefinitions' | 'lighting' | 'castShadows' | 'receiveShadows' >`
- **Summary**: Kind-derived renderer facts, before material inputs, attributes and lighting are reflected.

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

### ParticleStagePlanError

- **Kind**: `interface`
- **Signature**: `interface ParticleStagePlanError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-stage-entry-missing' \| 'vfx-stage-entry-invalid' \| 'vfx-stage-resource-unknown' \| 'vfx-stage…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `{ readonly stageId?: string; readonly dependency?: string; readonly resource?: string; readonly con…` |

### reflectVfxLayout

- **Kind**: `function`
- **Signature**: `(input: VfxReflectionInput) => Result<VfxEffectReflection, VfxReflectionError>`
- **Summary**: Reflect the canonical Program v3 scope.

### reflectVfxRenderer

- **Kind**: `function`
- **Signature**: `(renderers: readonly unknown[]) => Result<readonly ParticleRendererReflection[], VfxReflectionError>`
- **Summary**: Derive executable renderer resources and shader inputs from the authored renderer union.

### reflectVfxRendererV3

- **Kind**: `function`
- **Signature**: `(renderers: readonly ParticleRendererSourceV3[], materials?: Readonly<Record<string, readonly MaterialParticleInput[]>>, layout?: VfxEffectReflection) => Result<readonly VfxGpuRendererReflection[], V…`
- **Summary**: Reflection projection for Program v3 renderer semantics and Standard Mesh flags.

### VfxReflectionError

- **Kind**: `interface`
- **Signature**: `interface VfxReflectionError { code; expected; hint; detail }`

| Member | Required | Type |
|---|---|---|
| `code` | yes | `\| 'vfx-reflection-empty-struct' \| 'vfx-reflection-unknown-type' \| 'vfx-reflection-invalid-dimension…` |
| `expected` | yes | `string` |
| `hint` | yes | `string` |
| `detail` | yes | `VfxReflectionErrorDetail` |

### VfxReflectionErrorDetail

- **Kind**: `interface`
- **Signature**: `interface VfxReflectionErrorDetail { path; struct?; field?; module?; type? }`

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `struct` | no | `string` |
| `field` | no | `string` |
| `module` | no | `string` |
| `type` | no | `string` |

### VfxReflectionInput

- **Kind**: `interface`
- **Signature**: `interface VfxReflectionInput { root; imports? }`

| Member | Required | Type |
|---|---|---|
| `root` | yes | `string` |
| `imports` | no | `Readonly<Record<string, string>>` |
