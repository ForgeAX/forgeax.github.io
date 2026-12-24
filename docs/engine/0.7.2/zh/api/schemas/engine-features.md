# ForgeAX Engine Feature Tree

> ForgeAX Engine 0.7.2 · 源码：`schemas/engine-features.schema.json`

Machine-readable hierarchical tree of ForgeAX Engine features, package ownership, audience classification, and required per-feature documentation paths.

## 顶层属性

| 属性 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `schemaVersion` | `string` | 是 |  |
| `docLineLimit` | `integer` | 是 |  |
| `requiredSections` | `array` | 是 |  |
| `features` | `array` | 是 |  |

## 内部定义

- `featureNode`
