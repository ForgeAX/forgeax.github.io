# @forgeax/engine/water/caustics

> ForgeAX Engine 0.7.2 · Tier: `game` · 16 exports

```ts
import { ... } from '@forgeax/engine/water/caustics';
```

## Exports

### createWaterCausticsReceiverFeature

- **Kind**: `function`
- **Signature**: `(options: WaterCausticsReceiverOptions) => { feature: RenderFeature<readonly number[] | undefined>; readParameters: () => WaterCausticsReceiverSettings | undefined; configure(value: NonNullable<(() =…`
- **Summary**: Deferred opaque receivers, before water/transparent media, with optional TAA reactivity.

### createWaterGerstnerCausticsFeature

- **Kind**: `function`
- **Signature**: `(options?: WaterGerstnerCausticsOptions) => { feature: RenderFeature<Frame | undefined>; configure(value: NonNullable<{ assets: AssetRegistry; material: AssetHandle<"material">; body: (context: Rende…`
- **Summary**: Gerstner adapter for the shared Water optical field.

### DEFAULT_WATER_CAUSTICS_FIELD

- **Kind**: `const`
- **Signature**: `WaterCausticsField`

### WATER_CAUSTICS_ADDITIVE_BLEND

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly color: { readonly operation: "add"; readonly srcFactor: "one"; readonly dstFactor: "one"; }; readonly alpha: { readonly operation: "add"; readonly srcFactor: "one"; readonly dstFa…`

### WATER_CAUSTICS_REACTIVITY_OUTPUT

- **Kind**: `const`
- **Signature**: `Readonly<{ readonly name: "reactivity"; readonly format: "rgba16float"; readonly writeMask: 8; readonly blend: { readonly color: { readonly operation: "add"; readonly srcFactor: "zero"; readonly dstF…`
- **Summary**: Only the response lane is writable; geometry motion/depth keep their existing owner.

### WaterCausticsField

- **Kind**: `interface`
- **Signature**: `interface WaterCausticsField { name; resolution; sourceGrid; encoding }`
- **Summary**: Relative fields use one for a flat interface; light-scaled fields additionally carry sun intensity.

| Member | Required | Type |
|---|---|---|
| `name` | yes | `string` |
| `resolution` | yes | `number` |
| `sourceGrid` | yes | `number` |
| `encoding` | yes | `'relative-irradiance' \| 'light-scaled-irradiance'` |

### waterCausticsFieldPass

- **Kind**: `function`
- **Signature**: `(input: { readonly field: WaterCausticsField; readonly name: string; readonly program: string; readonly bindings: readonly string[]; readonly mode?: "dynamic" | "texture" | "off"; }) => RenderFeature…`
- **Summary**: A projected triangle grid, or a fullscreen texture producer, sharing the same field.

### waterCausticsFieldResource

- **Kind**: `function`
- **Signature**: `(field: WaterCausticsField) => RenderFeatureResourceDeclaration`
- **Summary**: Declares storage; the Render graph owns allocation, replacement and retirement.

### WaterCausticsMode

- **Kind**: `type`
- **Signature**: `type WaterCausticsMode = 'off' | 'texture' | 'dynamic'`

### WaterCausticsReceiverOptions

- **Kind**: `interface`
- **Signature**: `interface WaterCausticsReceiverOptions { producerIdentity; field; shaders; identity? }`

| Member | Required | Type |
|---|---|---|
| `producerIdentity` | yes | `string` |
| `field` | yes | `string` |
| `shaders` | yes | `{ readonly composite: string; readonly copy: string }` |
| `identity` | no | `string` |

### WaterCausticsReceiverSettings

- **Kind**: `interface`
- **Signature**: `interface WaterCausticsReceiverSettings { mode?; gain?; scale?; lineWidth?; softness?; visibleDistanceM?; maximumDepthM?; maximumConcentration?, … (+6) }`
- **Summary**: Receiving controls in metres, independent of the scene's UI and light selection.

| Member | Required | Type |
|---|---|---|
| `mode` | no | `'dynamic' \| 'texture'` |
| `gain` | no | `number` |
| `scale` | no | `number` |
| `lineWidth` | no | `number` |
| `softness` | no | `number` |
| `visibleDistanceM` | no | `number` |
| `maximumDepthM` | no | `number` |
| `maximumConcentration` | no | `number` |
| `incidentDirection` | yes | `readonly [number, number, number] \| Float32Array` |
| `lightIntensity` | yes | `number` |
| `referencePlaneY` | yes | `number` |
| `timeSeconds` | no | `number` |
| `visibilityDiagnostic` | no | `boolean` |
| `encoding` | no | `WaterCausticsField['encoding']` |

### waterCausticsReceiverValues

- **Kind**: `function`
- **Signature**: `(settings: WaterCausticsReceiverSettings) => readonly number[]`
- **Summary**: The stock receiver uniform ABI.

### WaterGerstnerCausticsOptions

- **Kind**: `interface`
- **Signature**: `interface WaterGerstnerCausticsOptions { identity?; field? }`

| Member | Required | Type |
|---|---|---|
| `identity` | no | `string` |
| `field` | no | `WaterCausticsField` |

### waterGerstnerSurfaceBindings

- **Kind**: `function`
- **Signature**: `(options: { readonly name: string; readonly program: string; readonly viewIdentity: string; readonly source: WaterGerstnerSurfaceSource; readonly contract: RenderFeatureMaterialShaderContract; }) => …`
- **Summary**: Public declarative binding: the receiver supplies current resources and time.

### waterGerstnerSurfaceSource

- **Kind**: `function`
- **Signature**: `(worldIdentity: string, body: WaterBodySnapshot) => Result<WaterGerstnerSurfaceSource, WaterError>`
- **Summary**: Render must additionally qualify its actual branch, frame and device inputs.

### WaterGerstnerSurfaceSource

- **Kind**: `interface`
- **Signature**: `interface WaterGerstnerSurfaceSource { model; bodyKey; bodyGeneration; zoneGeneration; waveSetDigest }`
- **Summary**: A logical read request, not another wave snapshot or a render/device handle.

| Member | Required | Type |
|---|---|---|
| `model` | yes | `'gerstner-fixed/1'` |
| `bodyKey` | yes | `string` |
| `bodyGeneration` | yes | `number` |
| `zoneGeneration` | yes | `number` |
| `waveSetDigest` | yes | `string` |
