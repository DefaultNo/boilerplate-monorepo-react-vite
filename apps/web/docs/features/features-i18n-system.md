# Internationalization (i18n) System

Complete internationalization system with TypeScript support, automatic type generation, and comprehensive utilities

---

## Contents

- [**Overview**](#overview) - System architecture and benefits
- [**Quick Start**](#quick-start) - Basic usage examples
- [**Configuration**](#configuration) - i18next setup and constants
- [**File Structure**](#file-structure) - Project organization
- [**Types and Interfaces**](#types-and-interfaces) - TypeScript definitions
- [**Hooks**](#hooks) - React hooks for i18n
- [**Utilities**](#utilities) - Helper functions and utilities
- [**Usage Examples**](#usage-examples) - Real-world scenarios
- [**Type Generation**](#type-generation) - Automatic type creation
- [**Adding New Languages and Namespaces**](#adding-new-languages-and-namespaces) - Step-by-step guide
- [**Backups**](#backups) - Automatic backup system for translations

---

## Overview

The i18n system provides a complete internationalization solution built 
on **i18next** with full TypeScript support and automatic type generation

### System Features

- **Type Safety** - All translation keys are typed at compile-time
- **Automatic Language Detection** - Browser, localStorage, URL parameters
- **Lazy Loading** - Translations loaded on demand
- **Auto-generated Types** - Types created automatically from JSON files
- **Namespace Support** - Organized translation structure
- **Comprehensive Utilities** - Helper functions for common tasks

---

## Quick Start

### 1. Basic Usage

```tsx
import { useI18n } from '@/shared/lib/hooks'

const MyComponent = () => {
  const { t, currentLanguage, setLanguage } = useI18n()
  
  return (
    <div>
      <h1>{t('common:welcome')}</h1>
      <p>Current language: {currentLanguage}</p>
      <button onClick={() => setLanguage('ru')}>
        Switch to Russian
      </button>
    </div>
  )
}
```

### 2. Working with Namespaces

```tsx
import { useI18n } from '@/shared/lib/hooks'

const AuthComponent = () => {
  const { tNamespace } = useI18n()
  
  // Get typed function for specific namespace
  const authT = tNamespace('auth')
  
  return (
    <div>
      <input placeholder={authT('example')} />
      <span>{authT('nested.one')}</span>
    </div>
  )
}
```

### 3. Language Switching

```tsx
import { useI18n } from '@/shared/lib/hooks'

const LanguageSelector = () => {
  const { currentLanguage, availableLanguages, setLanguage } = useI18n()
  
  return (
    <select 
      value={currentLanguage} 
      onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
    >
      {availableLanguages.map(lang => (
        <option key={lang} value={lang}>
          {lang.toUpperCase()}
        </option>
      ))}
    </select>
  )
}
```

---

## Configuration

### Main Configuration (`src/app/config/i18n/i18n.config.ts`)

```typescript
const i18nConfig: InitOptions = {
    lng:           undefined,
    fallbackLng:   I18N_CONFIG.LANGUAGE.fallback,
    supportedLngs: [...I18N_CONFIG.LANGUAGE.supported],

    ns:         [...I18N_CONFIG.NAMESPACES.list],
    defaultNS:  I18N_CONFIG.NAMESPACES.default,
    fallbackNS: I18N_CONFIG.NAMESPACES.default,

    load:    'languageOnly',
    preload: [I18N_CONFIG.LANGUAGE.default],

    debug: isDevelopment,

    react: {
        useSuspense:                true,
        bindI18n:                   'languageChanged loaded',
        bindI18nStore:              'added removed',
        transEmptyNodeValue:        '',
        transSupportBasicHtmlNodes: true,
        transKeepBasicHtmlNodesFor: ['br', 'strong', 'i', 'em', 'span'],
    },

    interpolation: {
        escapeValue:     false,
        formatSeparator: ',',
    },

    detection: I18N_CONFIG.LANGUAGE_DETECTOR_OPTIONS,
    backend:   I18N_CONFIG.BACKEND_OPTIONS,

    saveMissing:   isDevelopment,
    saveMissingTo: 'current',

    cleanCode:    true,
    keySeparator: '.',
    nsSeparator:  ':',

    returnEmptyString: false,
    returnNull:        false,
    returnObjects:     false,

    partialBundledLanguages: true,
}
```

### Constants (`src/app/config/i18n/constants/languages.constant.ts`)

```typescript
export const I18N_CONFIG = Object.freeze({
    LANGUAGE: {
        supported: ['en', 'ru'] as const,
        default:   'en' as const,
        fallback:  'en' as const,
        names:     {
            en: 'English',
            ru: 'Русский',
        } as const,
    },

    NAMESPACES: {
        list:    ['common', 'auth', 'user'] as const,
        default: 'common' as const,
    },

    LANGUAGE_DETECTOR_OPTIONS: {
        order: ['querystring', 'localStorage', 'navigator', 'htmlTag'],

        lookupQuerystring:  'lng',
        lookupLocalStorage: 'i18nextLng',
        caches:             ['localStorage'],
        excludeCacheFor:    ['cimode'],

        convertDetectedLanguage: (lng: string): string => {
            const [baseLang] = lng.split('-')

            return baseLang ?? lng
        },
    } satisfies DetectorOptions,

    BACKEND_OPTIONS: {
        loadPath:       '/locales/{{lng}}/{{ns}}.json',
        requestOptions: {
            cache:       'default',
            credentials: 'same-origin',
            mode:        'cors' as RequestMode,
        },
        reloadInterval: false,
        crossDomain:    false,
    } satisfies HttpBackendOptions,
})
```

---

## File Structure

```
src/
├── app/config/i18n/                         # Main configuration
│   ├── i18n.config.ts                       # i18next configuration
│   ├── constants/
│   │   └── languages.constant.ts            # Language and namespace constants
│   └── types/
│       ├── generated/
│       │   └── resources.types.ts           # Auto-generated types
│       ├── i18n.types.ts                    # Base types
│       └── index.ts
├── shared/lib/
│   ├── hooks/i18n/                          # React hooks
│   │   ├── use-i18n/                        # Main hook
│   │   ├── use-typed-translation/           # Typed translation hook
│   │   ├── use-typed-namespace-translation/ # Namespace-specific hook
│   │   ├── use-typed-multiple-translation/  # Multiple namespaces hook
│   │   └── index.ts
│   └── utils/i18n/                          # Utilities
│       ├── base/                            # Base utilities
│       ├── create-translation-key/          # Key creation
│       ├── parse-translation-key/           # Key parsing
│       ├── filter-keys-by-namespace/        # Key filtering
│       ├── define-translation-keys/         # Key constants
│       └── index.ts
└── public/locales/                          # JSON translation files
    ├── en/
    │   ├── common.json
    │   └── auth.json
    └── ru/
        ├── common.json
        └── auth.json
```

---

## Types and Interfaces

### Auto-generated Types (`src/app/config/i18n/types/generated/resources.types.ts`)

> **Important:** Do not edit manually!

```typescript
interface AuthResourcesNested {
  one: string
}

interface AuthResources {
  example: string
  some: string
  nested: AuthResourcesNested
}

interface CommonResources {
  welcome: string
  hello: string
}

interface Resources {
  auth: AuthResources
  common: CommonResources
}

export type AuthKeys = 'example' | 'some' | 'nested.one'
export type CommonKeys = 'welcome' | 'hello'
export type AllTranslationKeys = AuthKeys | CommonKeys
export type NamespacedTranslationKeys = 'auth:example' | 'auth:some' | 'auth:nested.one' | 'common:welcome' | 'common:hello'

export type ExtractNamespace<T extends NamespacedTranslationKeys> = 
  T extends `${infer NS}:${string}` ? NS : never

export type ExtractKeyPath<T extends NamespacedTranslationKeys> = 
  T extends `${string}:${infer K}` ? K : never

export type KeysForNamespace<NS extends keyof Resources> = 
  NS extends 'auth' ? AuthKeys :
  NS extends 'common' ? CommonKeys :
  never
```

---

## Hooks

### Main Hook `useI18n`

#### **Import**
```typescript
import { useI18n } from '@/shared/lib/hooks'
```

#### **Return Values**
```typescript
interface IUseI18nReturn {
  // Translation functions
  t: TypedNamespacedTFunction
  tNamespace: <NS>(namespace: NS) => TypedNamespaceTFunction<NS>
  getNamespaceT: <NS>(namespace: NS) => TypedNamespaceTFunction<NS>
  
  // i18n state
  i18n: i18nInstance
  isReady: boolean
  isLoading: boolean
  
  // Language management
  currentLanguage: SupportedLanguage
  availableLanguages: Array<SupportedLanguage>
  setLanguage: (language: SupportedLanguage) => Promise<void>
  switchLanguage: (language: SupportedLanguage) => Promise<void>
  toggleLanguage: () => Promise<void>
  
  // Key utilities
  createKey: <NS>(namespace: NS, key: KeysForNamespace<NS>) => NamespacedTranslationKeys
  parseKey: (key: NamespacedTranslationKeys) => { namespace: string; keyPath: string }
  isKeyFromNamespace: <NS>(key: NamespacedTranslationKeys, namespace: NS) => boolean
}
```

#### **Usage Examples**

**Basic Usage:**
```typescript
const MyComponent = () => {
  const { t, currentLanguage, setLanguage } = useI18n()
  
  return (
    <div>
      <h1>{t('common:welcome')}</h1>
      <p>Current language: {currentLanguage}</p>
      <button onClick={() => setLanguage('ru')}>
        Switch to Russian
      </button>
    </div>
  )
}
```

**Working with Namespaces:**
```typescript
const { tNamespace } = useI18n()

// Get typed function for specific namespace
const authT = tNamespace('auth')

// TypeScript knows all available keys for namespace 'auth'
const exampleText = authT('auth:example')
const nestedText = authT('auth:nested.one')
```

**Key Utilities:**
```typescript
const { createKey, parseKey, isKeyFromNamespace } = useI18n()

// Create key
const key = createKey('auth', 'example') // 'auth:example'

// Parse key
const { namespace, keyPath } = parseKey('auth:example')
// namespace: 'auth', keyPath: 'example'

// Check namespace
const isAuthKey = isKeyFromNamespace('auth:example', 'auth') // true
```

**Language Management:**
```typescript
const { 
  currentLanguage, 
  availableLanguages, 
  switchLanguage, 
  toggleLanguage 
} = useI18n()

// Switch to specific language
await switchLanguage('ru')

// Switch to next language in list
await toggleLanguage()

// Get available languages
console.log(availableLanguages) // ['en', 'ru']
```

### Specialized Hooks

#### **`useTypedTranslation`**
```typescript
import { useTypedTranslation } from '@/shared/lib/hooks'

const { t, i18n, isReady, isLoading } = useTypedTranslation()
```
**Description:** Basic typed translation hook

**Returns:** `t`, `i18n`, `isReady`, `isLoading`

#### **`useTypedNamespaceTranslation`**
```typescript
import { useTypedNamespaceTranslation } from '@/shared/lib/hooks'

const { t, i18n, namespace, isReady, isLoading } = useTypedNamespaceTranslation('auth')
```
**Description:** Hook for specific namespace

**Parameters:** `namespace: keyof Resources`

**Returns:** `t` for specific namespace + additional info

#### **`useTypedMultipleTranslation`**
```typescript
import { useTypedMultipleTranslation } from '@/shared/lib/hooks'

const { t, getNamespaceT, i18n, namespaces, isReady, isLoading } = 
  useTypedMultipleTranslation(['auth', 'common'])
```
**Description:** Hook for multiple namespaces

**Parameters:** `namespaces: Array<keyof Resources>`

**Returns:** `t` for all namespaces + `getNamespaceT` for specific ones

---

## Utilities

Most of the utilities are already used in hooks, but you can use them directly

### Base Utilities (`src/shared/lib/utils/i18n/base/`)

#### **`getCurrentLanguage()`**
```typescript
export const getCurrentLanguage = (): SupportedLanguage => {
  const currentLang = i18nInstance.language
  return getValidLanguage(currentLang)
}
```
**Description:** Gets current language from i18n instance

**Returns:** `SupportedLanguage` - current language

**Usage:** `const lang = getCurrentLanguage()`

---

#### **`getAvailableLanguages()`**
```typescript
export const getAvailableLanguages = (): Array<SupportedLanguage> => {
  return [...I18N_CONFIG.LANGUAGE.supported]
}
```
**Description:** Returns list of all supported languages

**Returns:** `Array<SupportedLanguage>` - language array

**Usage:** `const langs = getAvailableLanguages()`


---

#### **`changeLanguage(language)`**
```typescript
export const changeLanguage = async(language: SupportedLanguage): Promise<void> => {
  await i18nInstance.changeLanguage(language)
  localStorage.setItem('i18nextLng', language)
  document.documentElement.lang = language
}
```
**Description:** Asynchronously changes application language

**Parameters:** `language: SupportedLanguage` - target language

**Returns:** `Promise<void>`

**Usage:** `await changeLanguage('en')`

---

#### **`isSupportedLanguage(lang)`**
```typescript
export const isSupportedLanguage = (lang: undefined | string): lang is SupportedLanguage => {
  if (!lang) return false
  return I18N_CONFIG.LANGUAGE.supported.includes(lang as SupportedLanguage)
}
```
**Description:** Checks if language is supported

**Parameters:** `lang: undefined | string` - language to check

**Returns:** `lang is SupportedLanguage` - type guard

**Usage:** `if (isSupportedLanguage(lang)) { ... }`

---

#### **`getValidLanguage(lang?)`**
```typescript
export const getValidLanguage = (lang?: string): SupportedLanguage => {
  if (!lang) return I18N_CONFIG.LANGUAGE.default
  const [baseLang] = lang.split('-')
  return isSupportedLanguage(baseLang) ? baseLang : I18N_CONFIG.LANGUAGE.default
}
```
**Description:** Returns valid language or default

**Parameters:** `lang?: string` - optional language

**Returns:** `SupportedLanguage` - valid language

**Usage:** `const validLang = getValidLanguage('en-US')`

---

#### **`hasNamespaceLoaded(namespace, language?)`**
```typescript
export const hasNamespaceLoaded = (
  namespace: Namespace,
  language?: SupportedLanguage,
): boolean => {
  const lang = language ?? getCurrentLanguage()
  return i18nInstance.hasResourceBundle(lang, namespace)
}
```
**Description:** Checks if namespace is loaded for language

**Parameters:** 
- `namespace: Namespace` - namespace to check
- `language?: SupportedLanguage` - optional language
- 
**Returns:** `boolean` - loading status

**Usage:** `if (hasNamespaceLoaded('auth')) { ... }`

---

#### **`hasTranslationKey(key, namespace?, language?)`**
```typescript
export const hasTranslationKey = (
  key: string,
  namespace?: Namespace,
  language?: SupportedLanguage,
): boolean => {
  const lang = language ?? getCurrentLanguage()
  const fullKey = formatTranslationKey(key, namespace)
  return i18nInstance.exists(fullKey, { lng: lang })
}
```
**Description:** Checks if translation key exists
**Parameters:** 
- `key: string` - key to check
- `namespace?: Namespace` - optional namespace
- `language?: SupportedLanguage` - optional language
**Returns:** `boolean` - key existence
**Usage:** `if (hasTranslationKey('login.email', 'auth')) { ... }`

---

### Specialized Utilities

#### **`createTranslationKey(namespace, key)`**
```typescript
export const createTranslationKey = <TNamespace extends keyof Resources>(
  namespace: TNamespace,
  key: KeysForNamespace<TNamespace>,
): NamespacedTranslationKeys => {
  return `${namespace}:${key}` as NamespacedTranslationKeys
}
```
**Description:** Creates typed translation key

**Parameters:** 
- `namespace: TNamespace` - namespace
- `key: KeysForNamespace<TNamespace>` - key in namespace

**Returns:** `NamespacedTranslationKeys` - full key

**Usage:** `const key = createTranslationKey('auth', 'example')`

---

#### **`parseTranslationKey(key)`**
```typescript
export const parseTranslationKey = <T extends NamespacedTranslationKeys>(
  key: T,
): {
  namespace: ExtractNamespace<T>
  keyPath: ExtractKeyPath<T>
} => {
  const [namespace, keyPath] = key.split(':') as [ExtractNamespace<T>, ExtractKeyPath<T>]
  return { namespace, keyPath }
}
```
**Description:** Parses full key into namespace and path

**Parameters:** `key: T` - full translation key

**Returns:** object with `namespace` and `keyPath`

**Usage:** `const { namespace, keyPath } = parseTranslationKey('auth:example')`

---

#### **`defineTranslationKeys(keys)`**
```typescript
export const defineTranslationKeys = <T extends Record<string, NamespacedTranslationKeys>>(
  keys: T,
): T => {
  return keys
}
```
**Description:** Creates typed key constants

**Parameters:** `keys: T` - keys object

**Returns:** `T` - typed object

**Usage:** 
```typescript
export const AUTH_KEYS = defineTranslationKeys({
  EXAMPLE: 'auth:example',
  SOME: 'auth:some',
} as const)
```

---

## Usage Examples

### Forms with Validation
```typescript
const { t } = useI18n()

const validationMessages = {
  email: t('auth:example'),
  password: t('auth:some')
}

const FormComponent = () => (
  <form>
    <input 
      placeholder={t('auth:example')}
      aria-label={t('auth:example')}
    />
    <span>{validationMessages.email}</span>
  </form>
)
```

### Working with Multiple Namespaces
```typescript
const { getNamespaceT } = useI18n()

const authT = getNamespaceT('auth')
const commonT = getNamespaceT('common')

const componentText = {
  auth: authT('example'),
  common: commonT('welcome')
}
```

---

## Type Generation

### Automatic Generation
Translation types are generated automatically from JSON files using `i18next-scanner`.

### Two-Way Workflow

The i18n system works in both directions:

1. **Manual Key Addition** - Add keys manually to JSON files
```json
// public/locales/en/common.json
{
  "welcome": "Welcome",
  "hello": "Hello",
  "goodbye": "Goodbye"  // <- New key
}
```

2. **Automatic Key Extraction (i18n-scanner)** - Use keys in code, they will be added automatically
```typescript
const MyComponent = () => {
  const { t } = useI18n()
  
  return (
    <div>
      <h1>{t('common:welcome')}</h1>
      <p>{t('common:hello')}</p>
      <p>{t('common:newKey')}</p>  {/* /* <- New key used in code */ */}
    </div>
  )
}
```

After running `yarn i18n:extract`, the new key will be automatically added to all JSON files:
```json
// public/locales/en/common.json (after extraction)
{
  "welcome": "Welcome",
  "hello": "Hello",
  "newKey": "newKey"  // <- Automatically added
}
```

### Commands
```bash
# Scan files and extract keys
yarn i18n:scan

# Generate TypeScript types
yarn i18n:generate-types

# Full process (scanning + generation)
yarn i18n:extract
```

>**Important:** Use only `yarn i18n:extract`, it combines scanning and safe extraction with backup

---

## Adding New Languages and Namespaces

### Complete Workflow Example

#### Adding German Language and Dashboard Namespace

**Step 1: Update constants**
```typescript
// src/app/config/i18n/constants/languages.constant.ts
export const I18N_CONFIG = Object.freeze({
  LANGUAGE: {
    supported: ['en', 'ru', 'de'] as const, // <- New language
    // ...
    names: {
      en: 'English',
      ru: 'Русский',
      de: 'Deutsch',  // <- New language
    } as const,
  },
  NAMESPACES: {
    list: ['common', 'auth', 'dashboard'] as const,  // <- New namespace
    default: 'common' as const,
  },
})
```

**Step 2: Create files**
```text
public/locales/en/dashboard.json  // <- New namespace
public/locales/ru/dashboard.json // <- New namespace

public/locales/de/common.json        // <- New language
public/locales/de/auth.json         // <- New language
public/locales/de/user.json        // <- New language
public/locales/de/admin.json      // <- New language
public/locales/de/dashboard.json // <- New language
```

**Step 3: Add translations**
```json
// public/locales/de/dashboard.json
{
  "overview": "Übersicht",
  "analytics": "Analytik",
  "reports": "Berichte"
}
```

**Step 4: Update scanner config**
```javascript
// i18next-scanner.config.cjs
module.exports = {
  options: {
    lngs: ['en', 'ru', 'de'],
    ns: ['common', 'auth', 'dashboard'],
    // ...
  },
}
```

**Step 5: Regenerate and use**
```bash
yarn i18n:extract
```

---

## Backups

Automatic backup system for translation files to prevent data loss during extraction

### Overview

The backup system automatically creates copies of translation files before running `yarn run i18n:extract` to ensure data safety

### Structure

```
backups/
└── i18n/                                    # i18n translation backups
    ├── i18n-backup-2025-08-16T07-23-01/     # Backup from 2025-08-16 07:23:01
    │   ├── en/                              # English translations
    │   │   ├── auth.json
    │   │   └── common.json
    │   └── ru/                              
    │       ├── auth.json
    │       └── common.json
    ├── i18n-backup-2025-08-16T07-24-03/
    │   ├── en/
    │   └── ru/
    └── i18n-backup-2025-08-16T07-27-44/
        ├── en/
        └── ru/
```

### Automatic Cleanup

The system automatically keeps only the last 10 backups, removing older ones to save disk space

#### Configuring Backup Count

You can change the number of saved backups by setting an environment variable:

```dotenv
# Keep only 5 latest backups
I18N_MAX_BACKUPS=5
```

**Default**: 10 backups

### Recovery

If something goes wrong during translation extraction, you can restore files from the appropriate backup by copying the contents back to `public/locales/`.

### Notes

- This folder is not included in the git repository (added to .gitignore)
- Backups are created automatically before each script run
- Each backup contains a complete copy of all translations at the time of script execution

 
