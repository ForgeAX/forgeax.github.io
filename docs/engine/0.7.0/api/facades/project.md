# @forgeax/engine/project

> ForgeAX Engine 0.7.0 · Tier: `game` · 18 exports

Game-project SSOT — zod schema + injectable loader + resolve layer for forge.json, the authoritative game manifest contract.

```ts
import { ... } from '@forgeax/engine/project';
```

## Exports

### AssetLibrarySpecifier

- **Kind**: `const`
- **Signature**: `any`

### FORGE_JSON

- **Kind**: `const`
- **Signature**: `"forge.json"`
- **Summary**: The forge.json manifest filename, relative to a game root directory.

### ForgeGuidMalformedDetail

- **Kind**: `interface`
- **Signature**: `interface ForgeGuidMalformedDetail { field; rawInput; cause? }`
- **Summary**: defaultScene GUID string is not a valid 36-char RFC 4122 dash-form UUID.

| Member | Required | Type |
|---|---|---|
| `field` | yes | `string` |
| `rawInput` | yes | `string` |
| `cause` | no | `unknown` |

### ForgeMissingDetail

- **Kind**: `interface`
- **Signature**: `interface ForgeMissingDetail { path }`
- **Summary**: forge.json file not found at the expected path.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |

### ForgeParseFailedDetail

- **Kind**: `interface`
- **Signature**: `interface ForgeParseFailedDetail { path; rawMessage }`
- **Summary**: forge.json exists but contains invalid JSON.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `rawMessage` | yes | `string` |

### ForgeSceneUnresolvedDetail

- **Kind**: `interface`
- **Signature**: `interface ForgeSceneUnresolvedDetail { guid }`
- **Summary**: defaultScene GUID is valid format but resolveGuid could not find it or found wrong kind.

| Member | Required | Type |
|---|---|---|
| `guid` | yes | `string` |

### ForgeSchemaInvalidDetail

- **Kind**: `interface`
- **Signature**: `interface ForgeSchemaInvalidDetail { path; zodErrors }`
- **Summary**: forge.json is valid JSON but fails zod schema validation (missing required fields, wrong types).

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `zodErrors` | yes | `readonly z.ZodIssue[]` |

### ForgeUnknownFieldDetail

- **Kind**: `interface`
- **Signature**: `interface ForgeUnknownFieldDetail { path; fieldNames }`
- **Summary**: forge.json has .strict() rejected an unknown field (e.g.

| Member | Required | Type |
|---|---|---|
| `path` | yes | `string` |
| `fieldNames` | yes | `string[]` |

### GameProject

- **Kind**: `type`
- **Signature**: `type GameProject = z.infer<typeof GameProjectSchema>`

### GameProjectError

- **Kind**: `const`
- **Signature**: `GameProjectErrorConstructor`

### GameProjectErrorCode

- **Kind**: `type`
- **Signature**: `type GameProjectErrorCode = keyof GameProjectErrorDetailByCode`

### GameProjectErrorDetail

- **Kind**: `type`
- **Signature**: `type GameProjectErrorDetail = GameProjectErrorDetailByCode[GameProjectErrorCode]`

### GameProjectRoots

- **Kind**: `type`
- **Signature**: `type GameProjectRoots = z.infer<typeof GameProjectRootsSchema>`

### GameProjectRootsSchema

- **Kind**: `const`
- **Signature**: `any`

### GameProjectSchema

- **Kind**: `const`
- **Signature**: `any`

### loadGameProject

- **Kind**: `function`
- **Signature**: `(read: (path: string) => Promise<string>) => Promise<GuidResult<GameProject, GameProjectError>>`
- **Summary**: Read and validate forge.json through the host reader.

### loadGameProjectSync

- **Kind**: `function`
- **Signature**: `(read: (path: string) => string) => GuidResult<GameProject, GameProjectError>`
- **Summary**: Synchronous counterpart for hosts that supply a synchronous reader.

### PluginRealmSchema

- **Kind**: `const`
- **Signature**: `any`
