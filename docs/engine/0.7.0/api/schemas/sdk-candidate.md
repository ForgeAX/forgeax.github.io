# ForgeAX SDK sealed candidate

> ForgeAX Engine 0.7.0 · Source: `schemas/sdk-candidate.schema.json`

## Top-level properties

| Property | Type | Required | Description |
|---|---|---|---|
| `schemaVersion` | `string` | yes |  |
| `candidateId` | `string` | yes |  |
| `sdkVersion` | `string` | yes |  |
| `engineCommit` | `string` | yes |  |
| `sourceWorkflowRunId` | `integer` | no |  |
| `origin` | `string` | no |  |
| `localRunId` | `string` | no |  |
| `artifacts` | `array` | yes |  |
| `npmPackages` | `array` | yes |  |
| `gates` | `array` | yes |  |
| `sealedAt` | `string` | yes |  |
| `viewCommit` | `string` | yes |  |

## Definitions

- `artifact`
- `npmPackage`
- `gate`
