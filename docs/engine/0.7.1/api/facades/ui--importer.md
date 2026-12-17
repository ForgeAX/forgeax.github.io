# @forgeax/engine/ui/importer

> ForgeAX Engine 0.7.1 · Tier: `game` · 3 exports

```ts
import { ... } from '@forgeax/engine/ui/importer';
```

## Exports

### createUiImporter

- **Kind**: `function`
- **Signature**: `() => { readonly key: "ui"; readonly capabilities: ImporterCapabilities; import(context: ImportContext): Promise<ImportResult<UiAsset>>; }`

### importUiSource

- **Kind**: `function`
- **Signature**: `(source: UiSource) => ImportResult<UiAsset>`

### UiSource

- **Kind**: `type`
- **Signature**: `type UiSource = Pick< UiAsset, 'guid' | 'html' | 'css' | 'browserExtensions' | 'localization' >`
