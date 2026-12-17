# forgeax.metrics

> ForgeAX Engine 0.7.1 · Source: `schemas/forgeax-metrics.schema.json`

Schema for package.json#forgeax.metrics declarations. Closed MetricKind union (5 members, declaration order locked): bundle-size / fps / bench / gate / spike-report. Each member must declare enabled (boolean). When enabled=false, reason (non-empty string) is required. Members may declare an optional baseline { source, threshold }. See AGENTS.md ## Metric registry for evolution contract (minor: add member only; major: rename / delete / reorder).

## Top-level properties

| Property | Type | Required | Description |
|---|---|---|---|
| `$schema` | `string` | no | Optional JSON Schema reference for IDE autocomplete; not interpreted by the drift detector. |
| `bundle-size` | `#/$defs/bundleSize` | yes | MetricKind 'bundle-size' (member 1/5). Reports built artifact size (gzip or brotli) for a workspace's dist entry; used by generic runner to compute status against baseline.threshold. Required fields when enabled: path, compression. |
| `fps` | `#/$defs/fps` | yes | MetricKind 'fps' (member 2/5). Reports steady-state frame rate from a vite preview run; only meaningful for apps with a runtime canvas. Most packages declare enabled=false with a reason. |
| `bench` | `#/$defs/bench` | yes | MetricKind 'bench' (member 3/5). Reports vitest bench JSON output for perf-critical surfaces (e.g. @forgeax/engine-math); status compares median ns/op against baseline.threshold. |
| `gate` | `#/$defs/gate` | yes | MetricKind 'gate' (member 4/5). Generalised gate-class metric covering smoke / grep / lockfile-equivalence and similar binary checks. Status reflects pass / fail of a sub-process invocation. Registered gates: dup-check, ci-perf-regression-guard. |
| `spike-report` | `#/$defs/spikeReport` | yes | MetricKind 'spike-report' (member 5/5). Reports persisted spike artefacts (research, dual-impl). Most workspaces declare enabled=false; spike apps declare enabled=true and point reportPath at the artefact tree. |

## Definitions

- `baseline`
- `memberCommon`
- `bundleSize`
- `fps`
- `bench`
- `gate`
- `spikeReport`
- `benchReportPixelParity`
