# @forgeax/engine/input/controller-db

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 10 个导出

English · **简体中文**

```ts
import { ... } from '@forgeax/engine/input/controller-db';
```

## 导出符号

### buildGuidFromVidPid

- **类型**: `function`
- **签名**: `(vid: number, pid: number, bus?: number) => string`
- **说明**: Build a 32-char SDL GUID hex from a VID/PID pair (D-13 strategy 2): bus (default USB 0x03) + CRC=0 + VID + fill + PID + fill + version=0 + driver sig/data=0.

### ControllerDb

- **类型**: `type`
- **签名**: `type ControllerDb = Readonly<Record<string, readonly ControllerDbEntry[]>>`
- **说明**: Parsed controller DB: SDL GUID (32-char hex) -> one entry per platform section.

### ControllerDbEntry

- **类型**: `interface`
- **签名**: `interface ControllerDbEntry { platform; tokens }`
- **说明**: One controller-DB row: its platform section + parsed mapping tokens.

| 成员 | 必填 | 类型 |
|---|---|---|
| `platform` | 是 | `string \| undefined` |
| `tokens` | 是 | `MappingTokens` |

### ControllerPlatform

- **类型**: `type`
- **签名**: `type ControllerPlatform = (typeof CONTROLLER_PLATFORMS)[number]`

### extractGuidFromGamepadId

- **类型**: `function`
- **签名**: `(id: string) => string | undefined`

### MappingToken

- **类型**: `type`
- **签名**: `type MappingToken = | { readonly kind: 'button'; readonly index: number } | { readonly kind: 'axis'; readonly index: number; readonly half?: '+' | '-' } | { readonly kind: 'hat'; readonly index: numb…`
- **说明**: A single mapping token target: physical button / axis / hat index.

### MappingTokens

- **类型**: `type`
- **签名**: `type MappingTokens = Readonly<Record<string, MappingToken>>`
- **说明**: Parsed mapping tokens for one controller entry, keyed by the SDL logical name (`a`, `b`, `leftx`, `dpup`, `lefttrigger`, ...).

### parseControllerDb

- **类型**: `function`
- **签名**: `(txt: string) => ControllerDb`
- **说明**: Parse a gamecontrollerdb.txt string into a ControllerDb map.

### platformFromUserAgent

- **类型**: `function`
- **签名**: `(ua: string) => ControllerPlatform | undefined`

### selectBestMappingEntry

- **类型**: `function`
- **签名**: `(db: ControllerDb, guid: string, platform: string | undefined) => ControllerDbEntry | undefined`
