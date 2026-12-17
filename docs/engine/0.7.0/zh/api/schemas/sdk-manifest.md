# ForgeAX SDK archive manifest

> ForgeAX Engine 0.7.0 · 源码：`schemas/sdk-manifest.schema.json`

## 顶层属性

| 属性 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `schemaVersion` | `object` | 是 |  |
| `sdkVersion` | `string` | 是 |  |
| `engineCommit` | `string` | 是 |  |
| `requirements` | `object` | 是 |  |
| `capabilities` | `array` | 是 |  |
| `packages` | `array` | 是 |  |
| `templates` | `array` | 是 |  |
| `skills` | `array` | 是 |  |
| `resources` | `array` | 是 |  |
| `templateResources` | `array` | 是 |  |
| `source` | `#/$defs/source` | 是 |  |
| `artifacts` | `array` | 是 |  |
| `viewCommit` | `string` | 是 |  |

## 内部定义

- `source`
- `sourceWasm`
- `artifact`
- `package`
- `template`
- `skill`
- `resource`
- `templateResource`
