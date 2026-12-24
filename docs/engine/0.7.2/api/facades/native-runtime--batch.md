# @forgeax/engine/native-runtime/batch

> ForgeAX Engine 0.7.2 · Tier: `game` · 18 exports

ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders.

```ts
import { ... } from '@forgeax/engine/native-runtime/batch';
```

## Exports

### CANVAS2D_BATCH_MAGIC

- **Kind**: `const`
- **Signature**: `"FXC2"`

### CANVAS2D_BATCH_VERSION

- **Kind**: `const`
- **Signature**: `1`

### CANVAS2D_OP

- **Kind**: `const`
- **Signature**: `{ readonly SAVE: 1; readonly RESTORE: 2; readonly SET_TRANSFORM: 3; readonly RESET_TRANSFORM: 4; readonly TRANSFORM: 5; readonly TRANSLATE: 6; readonly ROTATE: 7; readonly SCALE: 8; readonly SET_GLOB…`

### Canvas2DBatchEncoder

- **Kind**: `class`
- **Signature**: `class Canvas2DBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putU64(), putF64(), putBytes() }`

### decodeWindowEventBatch

- **Kind**: `function`
- **Signature**: `(bytes: Uint8Array) => NativeWindowEventRecord[]`
- **Summary**: Decodes one poll's events.

### FORGEAX_NATIVE_ABI_HASH

- **Kind**: `const`
- **Signature**: `16078294177064433001n`

### FORGEAX_NATIVE_ABI_HASH_HEX

- **Kind**: `const`
- **Signature**: `"0xdf21935e1a283569"`

### FORGEAX_NATIVE_ABI_VERSION

- **Kind**: `const`
- **Signature**: `2`

### ForgeaxNativeCAbiHost

- **Kind**: `interface`
- **Signature**: `interface ForgeaxNativeCAbiHost { abiVersion; abiHash; runtimeVersion; runtimeFeaturesJson; runtimeConfigure?; kernelCreate?; kernelCreateOffscreen?; kernelImportOffscreenTexture?, … (+133) }`

### HANDLE_TAG

- **Kind**: `const`
- **Signature**: `{ readonly Kernel: 1; readonly UiDoc: 2; readonly Canvas2D: 3; readonly Video: 4; readonly XrSession: 5; readonly XrUiLayer: 6; readonly PhysicsWorld: 7; }`

### NativeWindowEventRecord

- **Kind**: `type`
- **Signature**: `type NativeWindowEventRecord = { readonly kind: string } & { readonly [Field in (typeof EVENT_FIELDS)[number] as Field[0]]?: EventFieldType[Field[1]]; }`

### PHYSICS_BATCH_MAGIC

- **Kind**: `const`
- **Signature**: `"FXP1"`

### PHYSICS_BATCH_VERSION

- **Kind**: `const`
- **Signature**: `1`

### PHYSICS_OP

- **Kind**: `const`
- **Signature**: `{ readonly SET_WORLD_CONFIG: 1; readonly UPSERT_RIGID_BODY: 2; readonly REMOVE_RIGID_BODY: 3; readonly SET_BODY_POSE_VEL_BATCH: 4; readonly APPLY_FORCES_IMPULSES_BATCH: 5; readonly UPSERT_SHARED_GEOM…`

### UI_BATCH_MAGIC

- **Kind**: `const`
- **Signature**: `"FXU1"`

### UI_BATCH_VERSION

- **Kind**: `const`
- **Signature**: `1`

### UI_OP

- **Kind**: `const`
- **Signature**: `{ readonly SET_ATTRIBUTE: 1; readonly REMOVE_ATTRIBUTE: 2; readonly INSERT: 3; readonly REMOVE: 4; readonly SET_TEXT_CONTENT: 5; readonly SET_INNER_HTML: 6; readonly SET_STYLE: 7; readonly SET_VIEWPO…`

### UiMutationBatchEncoder

- **Kind**: `class`
- **Signature**: `class UiMutationBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putI32(), putU64(), putF64() }`
