# @forgeax/engine/input/controller-db

> ForgeAX Engine 0.7.1 · Tier: `game` · 10 exports

Frame-start scanned, frozen InputSnapshot Resource (logical keyboard key and physical code held/press/release edges + mouse.position/movementDelta + mouse.button(0|1|2)) + browser PointerLock backend for forgeax-engine.

```ts
import { ... } from '@forgeax/engine/input/controller-db';
```

## Exports

### buildGuidFromVidPid

- **Kind**: `function`
- **Signature**: `(vid: number, pid: number, bus?: number) => string`
- **Summary**: Build a 32-char SDL GUID hex from a VID/PID pair (D-13 strategy 2): bus (default USB 0x03) + CRC=0 + VID + fill + PID + fill + version=0 + driver sig/data=0.

### ControllerDb

- **Kind**: `type`
- **Signature**: `type ControllerDb = Readonly<Record<string, readonly ControllerDbEntry[]>>`
- **Summary**: Parsed controller DB: SDL GUID (32-char hex) -> one entry per platform section.

### ControllerDbEntry

- **Kind**: `interface`
- **Signature**: `interface ControllerDbEntry { platform; tokens }`
- **Summary**: One controller-DB row: its platform section + parsed mapping tokens.

| Member | Required | Type |
|---|---|---|
| `platform` | yes | `string \| undefined` |
| `tokens` | yes | `MappingTokens` |

### ControllerPlatform

- **Kind**: `type`
- **Signature**: `type ControllerPlatform = (typeof CONTROLLER_PLATFORMS)[number]`

### extractGuidFromGamepadId

- **Kind**: `function`
- **Signature**: `(id: string) => string | undefined`

### MappingToken

- **Kind**: `type`
- **Signature**: `type MappingToken = | { readonly kind: 'button'; readonly index: number } | { readonly kind: 'axis'; readonly index: number; readonly half?: '+' | '-' } | { readonly kind: 'hat'; readonly index: numb…`
- **Summary**: A single mapping token target: physical button / axis / hat index.

### MappingTokens

- **Kind**: `type`
- **Signature**: `type MappingTokens = Readonly<Record<string, MappingToken>>`
- **Summary**: Parsed mapping tokens for one controller entry, keyed by the SDL logical name (`a`, `b`, `leftx`, `dpup`, `lefttrigger`, ...).

### parseControllerDb

- **Kind**: `function`
- **Signature**: `(txt: string) => ControllerDb`
- **Summary**: Parse a gamecontrollerdb.txt string into a ControllerDb map.

### platformFromUserAgent

- **Kind**: `function`
- **Signature**: `(ua: string) => ControllerPlatform | undefined`

### selectBestMappingEntry

- **Kind**: `function`
- **Signature**: `(db: ControllerDb, guid: string, platform: string | undefined) => ControllerDbEntry | undefined`
