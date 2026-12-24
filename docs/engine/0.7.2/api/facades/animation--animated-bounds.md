# @forgeax/engine/animation/animated-bounds

> ForgeAX Engine 0.7.2 · Tier: `game` · 6 exports

Animation graph and playback domain.

```ts
import { ... } from '@forgeax/engine/animation/animated-bounds';
```

## Exports

### AnimatedBoundsChannel

- **Kind**: `interface`
- **Signature**: `interface AnimatedBoundsChannel { node; property; values; interpolation }`

| Member | Required | Type |
|---|---|---|
| `node` | yes | `number` |
| `property` | yes | `'translation' \| 'rotation' \| 'scale'` |
| `values` | yes | `ArrayLike<number>` |
| `interpolation` | yes | `'LINEAR' \| 'STEP'` |

### AnimatedBoundsMesh

- **Kind**: `interface`
- **Signature**: `interface AnimatedBoundsMesh { node; positions; joints; weights; weightDenominator?; morphExtent? }`

| Member | Required | Type |
|---|---|---|
| `node` | yes | `number` |
| `positions` | yes | `ArrayLike<number>` |
| `joints` | yes | `ArrayLike<number>` |
| `weights` | yes | `ArrayLike<number>` |
| `weightDenominator` | no | `1 \| 255 \| 65535` |
| `morphExtent` | no | `ArrayLike<number> \| undefined` |

### AnimatedBoundsNode

- **Kind**: `interface`
- **Signature**: `interface AnimatedBoundsNode { parent; translation; rotation; scale }`
- **Summary**: Import-time enclosure of linear/step TRS animation, including the intervals between keys.

| Member | Required | Type |
|---|---|---|
| `parent` | yes | `number \| null` |
| `translation` | yes | `ArrayLike<number>` |
| `rotation` | yes | `ArrayLike<number>` |
| `scale` | yes | `ArrayLike<number>` |

### cubicValueEnvelope

- **Kind**: `function`
- **Signature**: `(input: ArrayLike<number>, output: ArrayLike<number>, width: number) => Float32Array`
- **Summary**: Cubic Hermite intervals lie inside the convex hull of their Bezier control points.

### deriveConservativeAnimatedBounds

- **Kind**: `function`
- **Signature**: `(input: { readonly nodes: readonly AnimatedBoundsNode[]; readonly channels: readonly AnimatedBoundsChannel[]; readonly jointNodes: readonly number[]; readonly inverseBindMatrices: ArrayLike<number>; …`
- **Summary**: Encloses every imported clip and their convex TRS blends in each mesh's local coordinates.

### morphPositionExtent

- **Kind**: `function`
- **Signature**: `(components: number, targets: readonly { readonly position?: ArrayLike<number>; }[] | undefined, maxWeight: number) => Float32Array | undefined`
- **Summary**: Absolute displacement per component, rounded once after summing the targets.
