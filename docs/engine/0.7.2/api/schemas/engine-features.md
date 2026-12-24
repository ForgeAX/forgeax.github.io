# ForgeAX Engine Feature Tree

> ForgeAX Engine 0.7.2 · Source: `schemas/engine-features.schema.json`

Machine-readable hierarchical tree of ForgeAX Engine features, package ownership, audience classification, and required per-feature documentation paths.

## Top-level properties

| Property | Type | Required | Description |
|---|---|---|---|
| `schemaVersion` | `string` | yes |  |
| `docLineLimit` | `integer` | yes |  |
| `requiredSections` | `array` | yes |  |
| `features` | `array` | yes |  |

## Definitions

- `featureNode`
