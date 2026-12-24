# @forgeax/engine/ui/importer

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 3 个导出

```ts
import { ... } from '@forgeax/engine/ui/importer';
```

## 导出符号

### createUiImporter

- **类型**: `function`
- **签名**: `() => { readonly key: "ui"; readonly capabilities: ImporterCapabilities; import(context: ImportContext): Promise<ImportResult<UiAsset>>; }`

### importUiSource

- **类型**: `function`
- **签名**: `(source: UiSource) => ImportResult<UiAsset>`

### UiSource

- **类型**: `type`
- **签名**: `type UiSource = Pick< UiAsset, 'guid' | 'html' | 'css' | 'browserExtensions' | 'localization' >`
