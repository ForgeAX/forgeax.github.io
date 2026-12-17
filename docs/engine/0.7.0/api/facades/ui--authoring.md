# @forgeax/engine/ui/authoring

> ForgeAX Engine 0.7.0 · Tier: `game` · 15 exports

```ts
import { ... } from '@forgeax/engine/ui/authoring';
```

## Exports

### classifyUiAuthoring

- **Kind**: `function`
- **Signature**: `(input: Omit<UiAuthoringInput, "readCompanion">) => UiAuthoringClassification`

### CssAuthoringOptions

- **Kind**: `interface`
- **Signature**: `interface CssAuthoringOptions { browserExtensions?; portableOnly?; context? }`

| Member | Required | Type |
|---|---|---|
| `browserExtensions` | no | `readonly UiBrowserExtension[]` |
| `portableOnly` | no | `boolean` |
| `context` | no | `'stylesheet' \| 'declarationList' \| 'declaration'` |

### HtmlAuthoringOptions

- **Kind**: `interface`
- **Signature**: `interface HtmlAuthoringOptions { browserExtensions?; portableOnly?; context?; contextElement? }`

| Member | Required | Type |
|---|---|---|
| `browserExtensions` | no | `readonly UiBrowserExtension[]` |
| `portableOnly` | no | `boolean` |
| `context` | no | `'fragment' \| 'document'` |
| `contextElement` | no | `string` |

### parseCssAuthoring

- **Kind**: `function`
- **Signature**: `(source: string, sourcePath: string, options?: CssAuthoringOptions) => UiAuthoringParse`
- **Summary**: Parse once; grammar and the implementation profile are independent authorities.

### parseHtmlAuthoring

- **Kind**: `function`
- **Signature**: `(source: string, sourcePath: string, options?: HtmlAuthoringOptions) => UiAuthoringParse`

### serializeDiagnostics

- **Kind**: `function`
- **Signature**: `(diagnostics: readonly ImportDiagnostic[]) => string`

### UI_AUTHORING_PROFILE

- **Kind**: `const`
- **Signature**: `UiAuthoringProfile`

### UiAuthoringCategory

- **Kind**: `type`
- **Signature**: `type UiAuthoringCategory = UiAuthoringProfile['precedence'][number]`

### UiAuthoringClassification

- **Kind**: `interface`
- **Signature**: `interface UiAuthoringClassification { category; blocking; diagnostics }`

| Member | Required | Type |
|---|---|---|
| `category` | yes | `UiAuthoringCategory` |
| `blocking` | yes | `boolean` |
| `diagnostics` | yes | `readonly ImportDiagnostic[]` |

### UiAuthoringInput

- **Kind**: `interface`
- **Signature**: `interface UiAuthoringInput { browserExtensions?; sourcePath; html; css; readCompanion? }`

| Member | Required | Type |
|---|---|---|
| `browserExtensions` | no | `readonly UiBrowserExtension[]` |
| `sourcePath` | yes | `string` |
| `html` | yes | `string` |
| `css` | yes | `string` |
| `readCompanion` | no | `( path: string, ) => Promise< { readonly ok: true } \| { readonly ok: false; readonly path: string; …` |

### UiAuthoringParse

- **Kind**: `interface`
- **Signature**: `interface UiAuthoringParse { sourcePath; source; category; diagnostics; references }`
- **Summary**: Common parser output; HTML and CSS retain their own grammar and source ranges.

| Member | Required | Type |
|---|---|---|
| `sourcePath` | yes | `string` |
| `source` | yes | `string` |
| `category` | yes | `UiAuthoringCategory` |
| `diagnostics` | yes | `readonly ImportDiagnostic[]` |
| `references` | yes | `readonly { readonly value: string; readonly range: ImportSourceRange; }[]` |

### UiAuthoringProfile

- **Kind**: `interface`
- **Signature**: `interface UiAuthoringProfile { version; html; css; precedence }`

| Member | Required | Type |
|---|---|---|
| `version` | yes | `'1'` |
| `html` | yes | `{ readonly nativeElements: readonly string[]; readonly documentElements: readonly string[]; readonl…` |
| `css` | yes | `{ readonly nativeAtRules: readonly string[]; readonly nativeProperties: readonly string[]; readonly…` |
| `precedence` | yes | `readonly ['runtime-bound', 'normalizable', 'native']` |

### UiAuthoringResult

- **Kind**: `type`
- **Signature**: `type UiAuthoringResult = | { readonly ok: true; readonly value: UiAuthoringValue } | { readonly ok: false; readonly error: ImportError }`

### UiAuthoringValue

- **Kind**: `interface`
- **Signature**: `interface UiAuthoringValue { html; css; category; diagnostics; references }`

| Member | Required | Type |
|---|---|---|
| `html` | yes | `string` |
| `css` | yes | `string` |
| `category` | yes | `UiAuthoringCategory` |
| `diagnostics` | yes | `readonly ImportDiagnostic[]` |
| `references` | yes | `readonly string[]` |

### validateUiAuthoring

- **Kind**: `function`
- **Signature**: `(input: UiAuthoringInput) => Promise<UiAuthoringResult>`
