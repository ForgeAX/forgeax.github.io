# ForgeAX SDK sealed candidate

> ForgeAX Engine 0.7.0 · 源码：`schemas/sdk-candidate.schema.json`

## 顶层属性

| 属性 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `schemaVersion` | `string` | 是 |  |
| `candidateId` | `string` | 是 |  |
| `sdkVersion` | `string` | 是 |  |
| `engineCommit` | `string` | 是 |  |
| `sourceWorkflowRunId` | `integer` | 否 |  |
| `origin` | `string` | 否 |  |
| `localRunId` | `string` | 否 |  |
| `artifacts` | `array` | 是 |  |
| `npmPackages` | `array` | 是 |  |
| `gates` | `array` | 是 |  |
| `sealedAt` | `string` | 是 |  |
| `viewCommit` | `string` | 是 |  |

## 内部定义

- `artifact`
- `npmPackage`
- `gate`
