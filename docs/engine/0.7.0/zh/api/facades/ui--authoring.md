# @forgeax/engine/ui/authoring

> ForgeAX Engine 0.7.0 · 层级：`game` · 共 15 个导出

```ts
import { ... } from '@forgeax/engine/ui/authoring';
```

## 导出符号

### classifyUiAuthoring

- **类型**: `function`
- **签名**: `(input: Omit<UiAuthoringInput, "readCompanion">) => UiAuthoringClassification`

### CssAuthoringOptions

- **类型**: `interface`
- **签名**: `interface CssAuthoringOptions { browserExtensions?; portableOnly?; context? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `browserExtensions` | 否 | `readonly UiBrowserExtension[]` |
| `portableOnly` | 否 | `boolean` |
| `context` | 否 | `'stylesheet' \| 'declarationList' \| 'declaration'` |

### HtmlAuthoringOptions

- **类型**: `interface`
- **签名**: `interface HtmlAuthoringOptions { browserExtensions?; portableOnly?; context?; contextElement? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `browserExtensions` | 否 | `readonly UiBrowserExtension[]` |
| `portableOnly` | 否 | `boolean` |
| `context` | 否 | `'fragment' \| 'document'` |
| `contextElement` | 否 | `string` |

### parseCssAuthoring

- **类型**: `function`
- **签名**: `(source: string, sourcePath: string, options?: CssAuthoringOptions) => UiAuthoringParse`
- **说明**: Parse once; grammar and the implementation profile are independent authorities.

### parseHtmlAuthoring

- **类型**: `function`
- **签名**: `(source: string, sourcePath: string, options?: HtmlAuthoringOptions) => UiAuthoringParse`

### serializeDiagnostics

- **类型**: `function`
- **签名**: `(diagnostics: readonly ImportDiagnostic[]) => string`

### UI_AUTHORING_PROFILE

- **类型**: `const`
- **签名**: `UiAuthoringProfile`

### UiAuthoringCategory

- **类型**: `type`
- **签名**: `type UiAuthoringCategory = UiAuthoringProfile['precedence'][number]`

### UiAuthoringClassification

- **类型**: `interface`
- **签名**: `interface UiAuthoringClassification { category; blocking; diagnostics }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `category` | 是 | `UiAuthoringCategory` |
| `blocking` | 是 | `boolean` |
| `diagnostics` | 是 | `readonly ImportDiagnostic[]` |

### UiAuthoringInput

- **类型**: `interface`
- **签名**: `interface UiAuthoringInput { browserExtensions?; sourcePath; html; css; readCompanion? }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `browserExtensions` | 否 | `readonly UiBrowserExtension[]` |
| `sourcePath` | 是 | `string` |
| `html` | 是 | `string` |
| `css` | 是 | `string` |
| `readCompanion` | 否 | `( path: string, ) => Promise< { readonly ok: true } \| { readonly ok: false; readonly path: string; …` |

### UiAuthoringParse

- **类型**: `interface`
- **签名**: `interface UiAuthoringParse { sourcePath; source; category; diagnostics; references }`
- **说明**: Common parser output; HTML and CSS retain their own grammar and source ranges.

| 成员 | 必填 | 类型 |
|---|---|---|
| `sourcePath` | 是 | `string` |
| `source` | 是 | `string` |
| `category` | 是 | `UiAuthoringCategory` |
| `diagnostics` | 是 | `readonly ImportDiagnostic[]` |
| `references` | 是 | `readonly { readonly value: string; readonly range: ImportSourceRange; }[]` |

### UiAuthoringProfile

- **类型**: `interface`
- **签名**: `interface UiAuthoringProfile { version; html; css; precedence }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `version` | 是 | `'1'` |
| `html` | 是 | `{ readonly nativeElements: readonly string[]; readonly documentElements: readonly string[]; readonl…` |
| `css` | 是 | `{ readonly nativeAtRules: readonly string[]; readonly nativeProperties: readonly string[]; readonly…` |
| `precedence` | 是 | `readonly ['runtime-bound', 'normalizable', 'native']` |

### UiAuthoringResult

- **类型**: `type`
- **签名**: `type UiAuthoringResult = | { readonly ok: true; readonly value: UiAuthoringValue } | { readonly ok: false; readonly error: ImportError }`

### UiAuthoringValue

- **类型**: `interface`
- **签名**: `interface UiAuthoringValue { html; css; category; diagnostics; references }`

| 成员 | 必填 | 类型 |
|---|---|---|
| `html` | 是 | `string` |
| `css` | 是 | `string` |
| `category` | 是 | `UiAuthoringCategory` |
| `diagnostics` | 是 | `readonly ImportDiagnostic[]` |
| `references` | 是 | `readonly string[]` |

### validateUiAuthoring

- **类型**: `function`
- **签名**: `(input: UiAuthoringInput) => Promise<UiAuthoringResult>`
