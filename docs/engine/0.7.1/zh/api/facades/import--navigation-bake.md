# @forgeax/engine/import/navigation-bake

> ForgeAX Engine 0.7.1 · 层级：`game` · 共 3 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/import/navigation-bake';
```

## 导出符号

### bakeNavigationMesh

- **类型**: `function`
- **签名**: `(source: NavigationBakeSource) => Promise<Result<NavigationMeshAsset, NavigationBakeError>>`
- **说明**: Explicit production operation.

### NavigationBakeError

- **类型**: `type`
- **签名**: `type NavigationBakeError = { readonly code: 'navigation-bake-invalid' | 'navigation-bake-limit' | 'navigation-bake-failed'; readonly expected: string; readonly hint: string; readonly detail: { readon…`

### NavigationBakeSource

- **类型**: `interface`
- **签名**: `interface NavigationBakeSource { geometry; settings; maxTriangles?; maxCells? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `geometry` | 是 | `readonly { readonly mesh: MeshAsset; readonly world: ArrayLike<number> }[]` |
| `settings` | 是 | `NavigationBakeSettings` |
| `maxTriangles` | 否 | `number` |
| `maxCells` | 否 | `number` |
