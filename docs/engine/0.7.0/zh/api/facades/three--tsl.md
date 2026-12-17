# @forgeax/engine/three/tsl

> ForgeAX Engine 0.7.0 · 层级：`compat` · 共 7 个导出

Three.js r187 object compatibility on the Forgeax renderer.

```ts
import { ... } from '@forgeax/engine/three/tsl';
```

## 导出符号

### compute

- **类型**: `const`
- **签名**: `(node: Node, count: number | number[], workgroupSize?: number[]) => ComputeNode`

### computeKernel

- **类型**: `const`
- **签名**: `(node: Node, workgroupSize?: number[]) => ComputeNode`

### materialReference

- **类型**: `const`
- **签名**: `<T extends string>(property: string, type: T, material?: Material | null) => MaterialReferenceNode<T>`

### reference

- **类型**: `const`
- **签名**: `<T extends string, O = object>(property: string, type: T, object?: O | null) => ReferenceNode<T, O>`

### storage

- **类型**: `const`
- **签名**: `StorageFactory`

### storageElement

- **类型**: `const`
- **签名**: `<T = unknown>(node: StorageBufferNode<T>, index: Node | number) => StorageArrayElementNode<T>`

### userData

- **类型**: `const`
- **签名**: `<T extends string>(property: string, type: T, data?: NodeUserData | null) => UserDataNode<T>`
