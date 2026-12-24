# @forgeax/engine/import/navigation-bake

> ForgeAX Engine 0.7.2 · Tier: `game` · 3 exports

Asset import and Pack production: build-time filesystem/DDC adapters and a browser-safe, opt-in runtime producer share identity, output encoding and validation contracts.

```ts
import { ... } from '@forgeax/engine/import/navigation-bake';
```

## Exports

### bakeNavigationMesh

- **Kind**: `function`
- **Signature**: `(source: NavigationBakeSource) => Promise<Result<NavigationMeshAsset, NavigationBakeError>>`
- **Summary**: Explicit production operation.

### NavigationBakeError

- **Kind**: `type`
- **Signature**: `type NavigationBakeError = { readonly code: 'navigation-bake-invalid' | 'navigation-bake-limit' | 'navigation-bake-failed'; readonly expected: string; readonly hint: string; readonly detail: { readon…`

### NavigationBakeSource

- **Kind**: `interface`
- **Signature**: `interface NavigationBakeSource { geometry; settings; maxTriangles?; maxCells? }`

| Member | Required | Type |
|---|---|---|
| `geometry` | yes | `readonly { readonly mesh: MeshAsset; readonly world: ArrayLike<number> }[]` |
| `settings` | yes | `NavigationBakeSettings` |
| `maxTriangles` | no | `number` |
| `maxCells` | no | `number` |
