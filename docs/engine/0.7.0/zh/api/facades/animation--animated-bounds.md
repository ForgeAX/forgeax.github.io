# @forgeax/engine/animation/animated-bounds

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 6 个导出

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation/animated-bounds';
```

## 导出符号

### AnimatedBoundsChannel

- **类型**: `interface`
- **签名**: `interface AnimatedBoundsChannel { node; property; values; interpolation }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `node` | 是 | `number` |
| `property` | 是 | `'translation' \| 'rotation' \| 'scale'` |
| `values` | 是 | `ArrayLike<number>` |
| `interpolation` | 是 | `'LINEAR' \| 'STEP'` |

### AnimatedBoundsMesh

- **类型**: `interface`
- **签名**: `interface AnimatedBoundsMesh { node; positions; joints; weights; weightDenominator?; morphExtent? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `node` | 是 | `number` |
| `positions` | 是 | `ArrayLike<number>` |
| `joints` | 是 | `ArrayLike<number>` |
| `weights` | 是 | `ArrayLike<number>` |
| `weightDenominator` | 否 | `1 \| 255 \| 65535` |
| `morphExtent` | 否 | `ArrayLike<number> \| undefined` |

### AnimatedBoundsNode

- **类型**: `interface`
- **签名**: `interface AnimatedBoundsNode { parent; translation; rotation; scale }`
- **说明**: Import-time enclosure of linear/step TRS animation, including the intervals between keys.

| 成员 | 必填 | 类型 |
|---|---|---|
| `parent` | 是 | `number \| null` |
| `translation` | 是 | `ArrayLike<number>` |
| `rotation` | 是 | `ArrayLike<number>` |
| `scale` | 是 | `ArrayLike<number>` |

### cubicValueEnvelope

- **类型**: `function`
- **签名**: `(input: ArrayLike<number>, output: ArrayLike<number>, width: number) => Float32Array`
- **说明**: Cubic Hermite intervals lie inside the convex hull of their Bezier control points.

### deriveConservativeAnimatedBounds

- **类型**: `function`
- **签名**: `(input: { readonly nodes: readonly AnimatedBoundsNode[]; readonly channels: readonly AnimatedBoundsChannel[]; readonly jointNodes: readonly number[]; readonly inverseBindMatrices: ArrayLike<number>; …`
- **说明**: Encloses every imported clip and their convex TRS blends in each mesh's local coordinates.

### morphPositionExtent

- **类型**: `function`
- **签名**: `(components: number, targets: readonly { readonly position?: ArrayLike<number>; }[] | undefined, maxWeight: number) => Float32Array | undefined`
- **说明**: Absolute displacement per component, rounded once after summing the targets.
