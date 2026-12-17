# @forgeax/engine/vfx-compiler

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 40 个导出

Build-time composition, validation, reflection, and deterministic cooking for authored VFX WGSL hooks.

```ts
import { ... } from '@forgeax/engine/vfx-compiler';
```

## 导出符号

### buildParticleStagePlan

- **类型**: `function`
- **签名**: `(source: string) => Result<ParticleManagedStagePlan, ParticleStagePlanError | ParticleCodeSourceError>`
- **说明**: Validate and normalize compiler-owned particle stage declarations.

### cookParticleCodeEffect

- **类型**: `function`
- **签名**: `(sourceValue: unknown, modules: Readonly<Record<string, ParticleCodeModuleSet>>, materials?: ParticleMaterialInputCatalog) => Promise<Result<ParticleCodeCookProduct, ParticleCodeCookError>>`

### cookParticleCodeProgram

- **类型**: `function`
- **签名**: `(sourceValue: unknown, modules: Readonly<Record<string, ParticleCodeModuleSet>>, materials?: ParticleMaterialInputCatalog) => Promise<Result<ParticleCodeProgramArtifact, ParticleCodeCookError>>`
- **说明**: Deterministic Program v3 cook path.

### createParticleCodeNativeCooker

- **类型**: `function`
- **签名**: `(modules: Readonly<Record<string, ParticleCodeModuleSet>>, materials?: ParticleMaterialInputCatalog) => NativeCooker<ParticleCodeEffectPayload, ParticleCodeNativeCookInput>`
- **说明**: Native cooker adapter for the executable Program v3 payload.

### createParticleCodeNativeCookerFromRoots

- **类型**: `function`
- **签名**: `(roots: readonly string[], materials?: ParticleMaterialInputCatalog) => NativeCooker<ParticleCodeEffectPayload, ParticleCodeNativeCookInput>`

### createParticleStageManagedRuntime

- **类型**: `function`
- **签名**: `(plan: ParticleManagedStagePlan) => string`
- **说明**: Generate a managed compute wrapper for every validated author stage.

### createVfxVectorFieldTexture

- **类型**: `function`
- **签名**: `(input: { readonly resolution: readonly [number, number, number]; readonly field: { readonly kind: "constant"; readonly value: readonly [number, number, number]; } | { readonly kind: "radial" | "vort…`
- **说明**: Build-time ordinary texture producer.

### PARTICLE_CODE_DEFAULT_MODULE

- **类型**: `const`
- **签名**: `"#import forgeax_vfx::prelude::{VfxParticle, VfxSpawnContext, VfxUpdateContext, vfx_integrate}\nfn vfx_spawn(ctx: VfxSpawnContext, particle: ptr<function, VfxParticle>) {\n (*particle).position = vec…`
- **说明**: Small v3-only default module for smoke fixtures and tooling examples.

### PARTICLE_CODE_PRELUDE

- **类型**: `const`
- **签名**: `string`
- **说明**: Program v3 prelude generated from the Core layout.

### PARTICLE_CODE_PRELUDE_MODULE_ID

- **类型**: `const`
- **签名**: `"forgeax_vfx::prelude"`

### PARTICLE_CODE_PROGRAM_ARTIFACT_KEY

- **类型**: `const`
- **签名**: `"particle-effect/program.json"`

### PARTICLE_CODE_PROGRAM_FORMAT

- **类型**: `const`
- **签名**: `"forgeax-vfx-program-5"`
- **说明**: The single public cooked-program ABI.

### PARTICLE_EVENT_MANAGED_RUNTIME

- **类型**: `const`
- **签名**: `"\nstruct ForgeaxVfxEvent {\n position: vec4<f32>,\n strength: f32,\n sequence: u32,\n channel: u32,\n reserved: u32,\n}\n\n@group(0) @binding(8) var<storage, read_write> forgeax_vfx_event_buffer: ar…`

### PARTICLE_MANAGED_RUNTIME_V3

- **类型**: `const`
- **签名**: `string`
- **说明**: Single executable Program v3 GPU shell; no legacy-ABI rewrite step.

### ParticleAttributeRef

- **类型**: `type`
- **签名**: `type ParticleAttributeRef = | { readonly source: 'core'; readonly name: VfxParticleCoreAttribute } | { readonly source: 'custom'; readonly name: string }`

### ParticleCodeCompileError

- **类型**: `interface`
- **签名**: `interface ParticleCodeCompileError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-hook-missing' \| 'vfx-hook-invalid' \| 'vfx-reserved-surface-conflict' \| 'vfx-module-missing' …` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly emitterId: string; readonly module?: string; readonly hook?: 'vfx_spawn' \| 'vfx_update';…` |

### ParticleCodeCookError

- **类型**: `type`
- **签名**: `type ParticleCodeCookError = | ParticleCodeSourceError | ParticleCodeCompileError | VfxReflectionError | ParticleStagePlanError`

### ParticleCodeCookProduct

- **类型**: `interface`
- **签名**: `interface ParticleCodeCookProduct { asset; artifact; refs }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `asset` | 是 | `ParticleCodeEffectPayload` |
| `artifact` | 是 | `ParticleCodeProgramArtifact` |
| `refs` | 是 | `readonly string[]` |

### ParticleCodeCookSource

- **类型**: `interface`
- **签名**: `interface ParticleCodeCookSource { effect; modules; materials? }`
- **说明**: Serializable Pack Cook source; shader compilation belongs to Native Cook.

| 成员 | 必填 | 类型 |
|---|---|---|
| `effect` | 是 | `ParticleEffectSourceV3` |
| `modules` | 是 | `Readonly<Record<string, ParticleCodeModuleSet>>` |
| `materials` | 否 | `ParticleMaterialInputCatalog` |

### ParticleCodeEffectPayload

- **类型**: `interface`
- **签名**: `interface ParticleCodeEffectPayload {  }`

### ParticleCodeModuleSet

- **类型**: `interface`
- **签名**: `interface ParticleCodeModuleSet { entry; imports? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `entry` | 是 | `string` |
| `imports` | 否 | `Readonly<Record<string, string>>` |

### ParticleCodeNativeCookInput

- **类型**: `interface`
- **签名**: `interface ParticleCodeNativeCookInput { guid; source }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |
| `source` | 是 | `unknown` |

### ParticleCodeProgram

- **类型**: `type`
- **签名**: `type ParticleCodeProgram = Omit<VfxGpuProgram, 'fingerprint'>`
- **说明**: The runtime GPU program before its canonical bytes are fingerprinted.

### ParticleCodeProgramArtifact

- **类型**: `interface`
- **签名**: `interface ParticleCodeProgramArtifact { artifactKey; mimeType; bytes; fingerprint; program }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `artifactKey` | 是 | `typeof PARTICLE_CODE_PROGRAM_ARTIFACT_KEY` |
| `mimeType` | 是 | `'application/vnd.forgeax.vfx-program+json'` |
| `bytes` | 是 | `Uint8Array` |
| `fingerprint` | 是 | `string` |
| `program` | 是 | `ParticleCodeProgram` |

### ParticleEffectSourceV3

- **类型**: `interface`
- **签名**: `interface ParticleEffectSourceV3 { schemaVersion; parameters?; emitters }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `schemaVersion` | 是 | `3` |
| `parameters` | 否 | `Readonly<Record<string, ParticleEffectParameterSourceV3>>` |
| `emitters` | 是 | `readonly ParticleEmitterSourceV3[]` |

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

### ParticleManagedStagePlan

- **类型**: `interface`
- **签名**: `interface ParticleManagedStagePlan { stages; fingerprint }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `stages` | 是 | `readonly VfxGpuStageReflection[]` |
| `fingerprint` | 是 | `string` |

### ParticleMaterialInputCatalog

- **类型**: `type`
- **签名**: `type ParticleMaterialInputCatalog = Readonly< Record<string, readonly MaterialParticleInput[]> >`
- **说明**: Material artifact metadata supplied to the VFX cook boundary.

### ParticleRendererReflection

- **类型**: `type`
- **签名**: `type ParticleRendererReflection = Omit< VfxGpuRendererReflection, | 'attributes' | 'materialInputs' | 'materialInputDefinitions' | 'lighting' | 'castShadows' | 'receiveShadows' >`
- **说明**: Kind-derived renderer facts, before material inputs, attributes and lighting are reflected.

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

### ParticleStagePlanError

- **类型**: `interface`
- **签名**: `interface ParticleStagePlanError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-stage-entry-missing' \| 'vfx-stage-entry-invalid' \| 'vfx-stage-resource-unknown' \| 'vfx-stage…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `{ readonly stageId?: string; readonly dependency?: string; readonly resource?: string; readonly con…` |

### reflectVfxLayout

- **类型**: `function`
- **签名**: `(input: VfxReflectionInput) => Result<VfxEffectReflection, VfxReflectionError>`
- **说明**: Reflect the canonical Program v3 scope.

### reflectVfxRenderer

- **类型**: `function`
- **签名**: `(renderers: readonly unknown[]) => Result<readonly ParticleRendererReflection[], VfxReflectionError>`
- **说明**: Derive executable renderer resources and shader inputs from the authored renderer union.

### reflectVfxRendererV3

- **类型**: `function`
- **签名**: `(renderers: readonly ParticleRendererSourceV3[], materials?: Readonly<Record<string, readonly MaterialParticleInput[]>>, layout?: VfxEffectReflection) => Result<readonly VfxGpuRendererReflection[], V…`
- **说明**: Reflection projection for Program v3 renderer semantics and Standard Mesh flags.

### VfxReflectionError

- **类型**: `interface`
- **签名**: `interface VfxReflectionError { code; expected; hint; detail }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `code` | 是 | `\| 'vfx-reflection-empty-struct' \| 'vfx-reflection-unknown-type' \| 'vfx-reflection-invalid-dimension…` |
| `expected` | 是 | `string` |
| `hint` | 是 | `string` |
| `detail` | 是 | `VfxReflectionErrorDetail` |

### VfxReflectionErrorDetail

- **类型**: `interface`
- **签名**: `interface VfxReflectionErrorDetail { path; struct?; field?; module?; type? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `struct` | 否 | `string` |
| `field` | 否 | `string` |
| `module` | 否 | `string` |
| `type` | 否 | `string` |

### VfxReflectionInput

- **类型**: `interface`
- **签名**: `interface VfxReflectionInput { root; imports? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `root` | 是 | `string` |
| `imports` | 否 | `Readonly<Record<string, string>>` |
