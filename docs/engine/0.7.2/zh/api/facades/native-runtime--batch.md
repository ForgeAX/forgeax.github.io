# @forgeax/engine/native-runtime/batch

> ForgeAX Engine 0.7.2 · 层级：`game` · 共 18 个导出

ForgeAX Layer 1 unified Rust native aggregation runtime, single-source C-ABI schema/codegen, and FXC2/FXU1 binary batch encoders.

```ts
import { ... } from '@forgeax/engine/native-runtime/batch';
```

## 导出符号

### CANVAS2D_BATCH_MAGIC

- **类型**: `const`
- **签名**: `"FXC2"`

### CANVAS2D_BATCH_VERSION

- **类型**: `const`
- **签名**: `1`

### CANVAS2D_OP

- **类型**: `const`
- **签名**: `{ readonly SAVE: 1; readonly RESTORE: 2; readonly SET_TRANSFORM: 3; readonly RESET_TRANSFORM: 4; readonly TRANSFORM: 5; readonly TRANSLATE: 6; readonly ROTATE: 7; readonly SCALE: 8; readonly SET_GLOB…`

### Canvas2DBatchEncoder

- **类型**: `class`
- **签名**: `class Canvas2DBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putU64(), putF64(), putBytes() }`

### decodeWindowEventBatch

- **类型**: `function`
- **签名**: `(bytes: Uint8Array) => NativeWindowEventRecord[]`
- **说明**: Decodes one poll's events.

### FORGEAX_NATIVE_ABI_HASH

- **类型**: `const`
- **签名**: `16078294177064433001n`

### FORGEAX_NATIVE_ABI_HASH_HEX

- **类型**: `const`
- **签名**: `"0xdf21935e1a283569"`

### FORGEAX_NATIVE_ABI_VERSION

- **类型**: `const`
- **签名**: `2`

### ForgeaxNativeCAbiHost

- **类型**: `interface`
- **签名**: `interface ForgeaxNativeCAbiHost { abiVersion; abiHash; runtimeVersion; runtimeFeaturesJson; runtimeConfigure?; kernelCreate?; kernelCreateOffscreen?; kernelImportOffscreenTexture?, … (+133) }`

### HANDLE_TAG

- **类型**: `const`
- **签名**: `{ readonly Kernel: 1; readonly UiDoc: 2; readonly Canvas2D: 3; readonly Video: 4; readonly XrSession: 5; readonly XrUiLayer: 6; readonly PhysicsWorld: 7; }`

### NativeWindowEventRecord

- **类型**: `type`
- **签名**: `type NativeWindowEventRecord = { readonly kind: string } & { readonly [Field in (typeof EVENT_FIELDS)[number] as Field[0]]?: EventFieldType[Field[1]]; }`

### PHYSICS_BATCH_MAGIC

- **类型**: `const`
- **签名**: `"FXP1"`

### PHYSICS_BATCH_VERSION

- **类型**: `const`
- **签名**: `1`

### PHYSICS_OP

- **类型**: `const`
- **签名**: `{ readonly SET_WORLD_CONFIG: 1; readonly UPSERT_RIGID_BODY: 2; readonly REMOVE_RIGID_BODY: 3; readonly SET_BODY_POSE_VEL_BATCH: 4; readonly APPLY_FORCES_IMPULSES_BATCH: 5; readonly UPSERT_SHARED_GEOM…`

### UI_BATCH_MAGIC

- **类型**: `const`
- **签名**: `"FXU1"`

### UI_BATCH_VERSION

- **类型**: `const`
- **签名**: `1`

### UI_OP

- **类型**: `const`
- **签名**: `{ readonly SET_ATTRIBUTE: 1; readonly REMOVE_ATTRIBUTE: 2; readonly INSERT: 3; readonly REMOVE: 4; readonly SET_TEXT_CONTENT: 5; readonly SET_INNER_HTML: 6; readonly SET_STYLE: 7; readonly SET_VIEWPO…`

### UiMutationBatchEncoder

- **类型**: `class`
- **签名**: `class UiMutationBatchEncoder { writeHeader(), ensure(), op(), putU8(), putU32(), putI32(), putU64(), putF64() }`
