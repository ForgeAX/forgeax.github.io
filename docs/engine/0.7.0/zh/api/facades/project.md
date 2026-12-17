# @forgeax/engine/project

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 18 个导出

Game-project SSOT — zod schema + injectable loader + resolve layer for forge.json, the authoritative game manifest contract.

```ts
import { ... } from '@forgeax/engine/project';
```

## 导出符号

### AssetLibrarySpecifier

- **类型**: `const`
- **签名**: `any`

### FORGE_JSON

- **类型**: `const`
- **签名**: `"forge.json"`
- **说明**: The forge.json manifest filename, relative to a game root directory.

### ForgeGuidMalformedDetail

- **类型**: `interface`
- **签名**: `interface ForgeGuidMalformedDetail { field; rawInput; cause? }`
- **说明**: defaultScene GUID string is not a valid 36-char RFC 4122 dash-form UUID.

| 成员 | 必填 | 类型 |
|---|---|---|
| `field` | 是 | `string` |
| `rawInput` | 是 | `string` |
| `cause` | 否 | `unknown` |

### ForgeMissingDetail

- **类型**: `interface`
- **签名**: `interface ForgeMissingDetail { path }`
- **说明**: forge.json file not found at the expected path.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |

### ForgeParseFailedDetail

- **类型**: `interface`
- **签名**: `interface ForgeParseFailedDetail { path; rawMessage }`
- **说明**: forge.json exists but contains invalid JSON.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `rawMessage` | 是 | `string` |

### ForgeSceneUnresolvedDetail

- **类型**: `interface`
- **签名**: `interface ForgeSceneUnresolvedDetail { guid }`
- **说明**: defaultScene GUID is valid format but resolveGuid could not find it or found wrong kind.

| 成员 | 必填 | 类型 |
|---|---|---|
| `guid` | 是 | `string` |

### ForgeSchemaInvalidDetail

- **类型**: `interface`
- **签名**: `interface ForgeSchemaInvalidDetail { path; zodErrors }`
- **说明**: forge.json is valid JSON but fails zod schema validation (missing required fields, wrong types).

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `zodErrors` | 是 | `readonly z.ZodIssue[]` |

### ForgeUnknownFieldDetail

- **类型**: `interface`
- **签名**: `interface ForgeUnknownFieldDetail { path; fieldNames }`
- **说明**: forge.json has .strict() rejected an unknown field (e.g.

| 成员 | 必填 | 类型 |
|---|---|---|
| `path` | 是 | `string` |
| `fieldNames` | 是 | `string[]` |

### GameProject

- **类型**: `type`
- **签名**: `type GameProject = z.infer<typeof GameProjectSchema>`

### GameProjectError

- **类型**: `const`
- **签名**: `GameProjectErrorConstructor`

### GameProjectErrorCode

- **类型**: `type`
- **签名**: `type GameProjectErrorCode = keyof GameProjectErrorDetailByCode`

### GameProjectErrorDetail

- **类型**: `type`
- **签名**: `type GameProjectErrorDetail = GameProjectErrorDetailByCode[GameProjectErrorCode]`

### GameProjectRoots

- **类型**: `type`
- **签名**: `type GameProjectRoots = z.infer<typeof GameProjectRootsSchema>`

### GameProjectRootsSchema

- **类型**: `const`
- **签名**: `any`

### GameProjectSchema

- **类型**: `const`
- **签名**: `any`

### loadGameProject

- **类型**: `function`
- **签名**: `(read: (path: string) => Promise<string>) => Promise<GuidResult<GameProject, GameProjectError>>`
- **说明**: Read and validate forge.json through the host reader.

### loadGameProjectSync

- **类型**: `function`
- **签名**: `(read: (path: string) => string) => GuidResult<GameProject, GameProjectError>`
- **说明**: Synchronous counterpart for hosts that supply a synchronous reader.

### PluginRealmSchema

- **类型**: `const`
- **签名**: `any`
