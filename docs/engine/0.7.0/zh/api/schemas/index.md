# 数据 Schema

- [ForgeAX asset authority audit manifest](./asset-authority.md): Machine-readable audit input and output contract for asset authoring authority.
- [ForgeAX static game distribution](./forgeax-dist.md): forgeax-dist.schema.json
- [forgeax.metrics](./forgeax-metrics.md): Schema for package.json#forgeax.metrics declarations. Closed MetricKind union (5 members, declaration order locked): bundle-size / fps / bench / gate / spike-report. Each member must declare enabled (boolean). When enabled=false, reason (non-empty string) is required. Members may declare an optional baseline { source, threshold }. See AGENTS.md ## Metric registry for evolution contract (minor: add member only; major: rename / delete / reorder).
- [ForgeAX SDK sealed candidate](./sdk-candidate.md): sdk-candidate.schema.json
- [ForgeAX SDK archive manifest](./sdk-manifest.md): sdk-manifest.schema.json
