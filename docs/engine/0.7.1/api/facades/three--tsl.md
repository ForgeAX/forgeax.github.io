# @forgeax/engine/three/tsl

> ForgeAX Engine 0.7.1 · Tier: `compat` · 7 exports

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/tsl';
```

## Exports

### compute

- **Kind**: `const`
- **Signature**: `(node: Node, count: number | number[], workgroupSize?: number[]) => ComputeNode`

### computeKernel

- **Kind**: `const`
- **Signature**: `(node: Node, workgroupSize?: number[]) => ComputeNode`

### materialReference

- **Kind**: `const`
- **Signature**: `<T extends string>(property: string, type: T, material?: Material | null) => MaterialReferenceNode<T>`

### reference

- **Kind**: `const`
- **Signature**: `<T extends string, O = object>(property: string, type: T, object?: O | null) => ReferenceNode<T, O>`

### storage

- **Kind**: `const`
- **Signature**: `StorageFactory`

### storageElement

- **Kind**: `const`
- **Signature**: `<T = unknown>(node: StorageBufferNode<T>, index: Node | number) => StorageArrayElementNode<T>`

### userData

- **Kind**: `const`
- **Signature**: `<T extends string>(property: string, type: T, data?: NodeUserData | null) => UserDataNode<T>`
