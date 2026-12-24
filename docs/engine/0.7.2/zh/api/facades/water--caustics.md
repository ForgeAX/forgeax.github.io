# @forgeax/engine/water/caustics

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 16 个导出

```ts
import { ... } from '@forgeax/engine/water/caustics';
```

## 导出符号

### createWaterCausticsReceiverFeature

- **类型**: `function`
- **签名**: `(options: WaterCausticsReceiverOptions) => { feature: RenderFeature<readonly number[] | undefined>; readParameters: () => WaterCausticsReceiverSettings | undefined; configure(value: NonNullable<(() =…`
- **说明**: Deferred opaque receivers, before water/transparent media, with optional TAA reactivity.

### createWaterGerstnerCausticsFeature

- **类型**: `function`
- **签名**: `(options?: WaterGerstnerCausticsOptions) => { feature: RenderFeature<Frame | undefined>; configure(value: NonNullable<{ assets: AssetRegistry; material: AssetHandle<"material">; body: (context: Rende…`
- **说明**: Gerstner adapter for the shared Water optical field.

### DEFAULT_WATER_CAUSTICS_FIELD

- **类型**: `const`
- **签名**: `WaterCausticsField`

### WATER_CAUSTICS_ADDITIVE_BLEND

- **类型**: `const`
- **签名**: `Readonly<{ readonly color: { readonly operation: "add"; readonly srcFactor: "one"; readonly dstFactor: "one"; }; readonly alpha: { readonly operation: "add"; readonly srcFactor: "one"; readonly dstFa…`

### WATER_CAUSTICS_REACTIVITY_OUTPUT

- **类型**: `const`
- **签名**: `Readonly<{ readonly name: "reactivity"; readonly format: "rgba16float"; readonly writeMask: 8; readonly blend: { readonly color: { readonly operation: "add"; readonly srcFactor: "zero"; readonly dstF…`
- **说明**: Only the response lane is writable; geometry motion/depth keep their existing owner.

### WaterCausticsField

- **类型**: `interface`
- **签名**: `interface WaterCausticsField { name; resolution; sourceGrid; encoding }`
- **说明**: Relative fields use one for a flat interface; light-scaled fields additionally carry sun intensity.

| 成员 | 必填 | 类型 |
|---|---|---|
| `name` | 是 | `string` |
| `resolution` | 是 | `number` |
| `sourceGrid` | 是 | `number` |
| `encoding` | 是 | `'relative-irradiance' \| 'light-scaled-irradiance'` |

### waterCausticsFieldPass

- **类型**: `function`
- **签名**: `(input: { readonly field: WaterCausticsField; readonly name: string; readonly program: string; readonly bindings: readonly string[]; readonly mode?: "dynamic" | "texture" | "off"; }) => RenderFeature…`
- **说明**: A projected triangle grid, or a fullscreen texture producer, sharing the same field.

### waterCausticsFieldResource

- **类型**: `function`
- **签名**: `(field: WaterCausticsField) => RenderFeatureResourceDeclaration`
- **说明**: Declares storage; the Render graph owns allocation, replacement and retirement.

### WaterCausticsMode

- **类型**: `type`
- **签名**: `type WaterCausticsMode = 'off' | 'texture' | 'dynamic'`

### WaterCausticsReceiverOptions

- **类型**: `interface`
- **签名**: `interface WaterCausticsReceiverOptions { producerIdentity; field; shaders; identity? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `producerIdentity` | 是 | `string` |
| `field` | 是 | `string` |
| `shaders` | 是 | `{ readonly composite: string; readonly copy: string }` |
| `identity` | 否 | `string` |

### WaterCausticsReceiverSettings

- **类型**: `interface`
- **签名**: `interface WaterCausticsReceiverSettings { mode?; gain?; scale?; lineWidth?; softness?; visibleDistanceM?; maximumDepthM?; maximumConcentration?, … (+6) }`
- **说明**: Receiving controls in metres, independent of the scene's UI and light selection.

| 成员 | 必填 | 类型 |
|---|---|---|
| `mode` | 否 | `'dynamic' \| 'texture'` |
| `gain` | 否 | `number` |
| `scale` | 否 | `number` |
| `lineWidth` | 否 | `number` |
| `softness` | 否 | `number` |
| `visibleDistanceM` | 否 | `number` |
| `maximumDepthM` | 否 | `number` |
| `maximumConcentration` | 否 | `number` |
| `incidentDirection` | 是 | `readonly [number, number, number] \| Float32Array` |
| `lightIntensity` | 是 | `number` |
| `referencePlaneY` | 是 | `number` |
| `timeSeconds` | 否 | `number` |
| `visibilityDiagnostic` | 否 | `boolean` |
| `encoding` | 否 | `WaterCausticsField['encoding']` |

### waterCausticsReceiverValues

- **类型**: `function`
- **签名**: `(settings: WaterCausticsReceiverSettings) => readonly number[]`
- **说明**: The stock receiver uniform ABI.

### WaterGerstnerCausticsOptions

- **类型**: `interface`
- **签名**: `interface WaterGerstnerCausticsOptions { identity?; field? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `identity` | 否 | `string` |
| `field` | 否 | `WaterCausticsField` |

### waterGerstnerSurfaceBindings

- **类型**: `function`
- **签名**: `(options: { readonly name: string; readonly program: string; readonly viewIdentity: string; readonly source: WaterGerstnerSurfaceSource; readonly contract: RenderFeatureMaterialShaderContract; }) => …`
- **说明**: Public declarative binding: the receiver supplies current resources and time.

### waterGerstnerSurfaceSource

- **类型**: `function`
- **签名**: `(worldIdentity: string, body: WaterBodySnapshot) => Result<WaterGerstnerSurfaceSource, WaterError>`
- **说明**: Render must additionally qualify its actual branch, frame and device inputs.

### WaterGerstnerSurfaceSource

- **类型**: `interface`
- **签名**: `interface WaterGerstnerSurfaceSource { model; bodyKey; bodyGeneration; zoneGeneration; waveSetDigest }`
- **说明**: A logical read request, not another wave snapshot or a render/device handle.

| 成员 | 必填 | 类型 |
|---|---|---|
| `model` | 是 | `'gerstner-fixed/1'` |
| `bodyKey` | 是 | `string` |
| `bodyGeneration` | 是 | `number` |
| `zoneGeneration` | 是 | `number` |
| `waveSetDigest` | 是 | `string` |
