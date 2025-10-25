# Theme System

Dynamic theming system with CSS variables, automatic utilities generation

[**Example Component**](../../src/shared/components/theme-example/ui/theme-example.component.tsx)

---

## Contents

- [**Overview**](#overview) - System architecture and benefits
- [**Quick Start**](#quick-start) - Basic usage examples
- [**Architecture**](#architecture) - File structure and organization
- [**Working with Themes**](#working-with-themes) - Theme management and switching
- [**API Reference**](#api-reference) - Complete API documentation
- [**Auto-generated Utilities**](#auto-generated-utilities) - Automatic TypeScript generation
- [**Advanced Features**](#advanced-features) - Extended capabilities
- [**Creating New Themes**](#creating-new-themes) - Adding custom themes
- [**Theme System Cleanup**](#theme-system-cleanup) - Complete removal guide

---

## Overview

The theme system provides a complete theming solution with automatic TypeScript utilities generation from SCSS variables.

### System Features

- **5 Сolor Scheme Templates** - System, Light, Dark, Solarized, Dracula
- **System Theme** - Automatic OS settings following
- **Automatic Switching** - Time-based theme switching (optional)
- **Lazy Loading** - Themes loaded on demand
- **Auto-generated Utilities** - TypeScript hooks from SCSS variables

---

## Quick Start

### 1. Basic Usage

```tsx
import { useTheme } from '@/shared/lib/hooks'

const MyComponent = () => {
  const { currentTheme, setTheme, isDark } = useTheme()
  
  return (
    <div>
      <p>Current theme: {currentTheme}</p>
      <button onClick={() => setTheme('dark')}>
        Switch to dark
      </button>
      {isDark && <span>Dark mode active</span>}
    </div>
  )
}
```

### 2. Using Auto-generated Colors

**Computed Mode (with actual RGB values):**
```tsx
import { useThemeColors } from '@/shared/lib/hooks'

const ThemedCard = () => {
  const colors = useThemeColors()
  
  return (
    <div style={{
      backgroundColor: colors.surfaceColor,         // rgb(255, 255, 255)
      color: colors.onSurfaceColor,                // rgb(0, 0, 0)
      border: `1px solid ${colors.primaryColor}`, // rgb(15, 131, 100)
    }}>
      Card content
    </div>
  )
}
```

**CSS Mode:**
```tsx
import { useThemeColorsCSS } from '@/shared/lib/hooks'

const ThemedCard = () => {
  const colors = useThemeColorsCSS()
  
  return (
    <div style={{
      backgroundColor: colors.surfaceColor,         // var(--surface-color)
      color: colors.onSurfaceColor,                // var(--on-surface-color)
      border: `1px solid ${colors.primaryColor}`, // var(--primary-color)
    }}>
      Card content
    </div>
  )
}
```

---

## Architecture

### File Structure

```
src/
├── app/
│   ├── config/theme/                       # Theme configuration
│   │   ├── types/                          # TypeScript types
│   │   │   ├── theme.types.ts              # Core theme types
│   │   │   ├── theme-auto.types.ts         # Auto mode types
│   │   │   └── theme-loader.types.ts       # Lazy loading types
│   │   ├── constants/                      # Constants and configurations
│   │   │   ├── theme.constant.ts           # All themes configuration
│   │   │   ├── theme-auto.constant.ts      # Auto mode settings
│   │   │   └── theme-loader.constant.ts    # Lazy loading settings
│   │   └── index.ts                        # Exports
│   ├── contexts/theme/                     # React contexts
│   │   └── theme-context/
│   │       ├── theme-context.types.ts      # Context types
│   │       ├── theme.context.tsx           # React Context
│   │       └── index.ts
│   ├── providers/theme/                    # React providers
│   │   └── theme-provider/
│   │       ├── theme-provider.types.ts     # Provider types
│   │       ├── theme.provider.tsx          # ThemeProvider component
│   │       └── index.ts
│   └── styles/themes/                      # SCSS theme files
│       ├── light.scss                      # Light theme (base)
│       ├── dark.scss                       # Dark theme
│       ├── solarized.scss                  # Solarized theme
│       └── dracula.scss                    # Dracula theme
├── shared/
│   ├── lib/
│   │   ├── hooks/
│   │   │   ├── theme/use-theme/            # Main theme hook
│   │   │   └── theme-utilities/            # Auto-generated hooks
│   │   │       ├── theme-colors.types.ts   # Color types (auto-gen)
│   │   │       ├── theme-colors.hooks.ts   # Color hooks (auto-gen)
│   │   │       └── index.ts
│   │   └── utils/theme/                    # Theme utilities
│   │       ├── theme-config/               # Configuration management
│   │       ├── theme-system/               # System theme
│   │       ├── theme-time-based/           # Automatic switching
│   │       ├── theme-load/                 # Lazy loading
│   │       ├── theme-preload/              # Preloading
│   │       └── theme-validate/             # Validation
│   └── components/
│       └── theme-example/                  # Demo component
└── scripts/theme/                          # Auto-generation scripts
    ├── utils/                              # Script utilities
    └── generate-theme-utilities.script.ts  # Main script
```

---

## Working with Themes

### Blank Available Themes

| Theme       | Description                    | Type  | Features                  |
|-------------|--------------------------------|-------|---------------------------|
| `light`     | Default light theme            | Light | Base theme, always loaded |
| `dark`      | Classic dark theme             | Dark  | Preloaded automatically   |
| `system`    | Follows OS settings            | Auto  | Dynamically determined    |
| `solarized` | Popular developer scheme       | Dark  | Loaded on demand          |
| `dracula`   | Dark theme with bright accents | Dark  | Loaded on demand          |

### Theme Switching

```tsx
const { setTheme, toggleTheme, togglePrevTheme } = useTheme()

// Set specific theme
await setTheme('dark')        // async (may load theme)

// Cycle through: light → dark → solarized → dracula → light
await toggleTheme()           // next theme

// Cycle backwards: dracula → solarized → dark → light → dracula  
await togglePrevTheme()       // previous theme
```

> The cycle order can be configured in the config file

### System Theme

```tsx
// Automatically follows OS settings
await setTheme('system')

// If OS in dark mode → applies 'dark'
// If OS in light mode → applies 'light'
// When OS settings change → automatically switches
```

### Automatic Time-based Switching

```tsx
const { autoTheme } = useTheme()

// Enable automatic mode
autoTheme.toggle() // Enable/Disable

// Configure switching times
autoTheme.setConfig({
  enabled: true,
  lightStart: '06:00',    // Light theme from 6 AM
  darkStart: '18:00',     // Dark theme from 6 PM
  lightTheme: 'light',    // Which light theme to use
  darkTheme: 'dark',      // Which dark theme to use
})
```

> **Important:** Automatic switching works only when `'system'` theme is selected!

---

## API Reference

### useTheme()

Main hook for theme management.

```typescript
interface IThemeContextValue {
  // Core functions
  currentTheme: ThemeName                         // Current theme
  setTheme: (theme: ThemeName) => Promise<void>   // Set theme (async)
  toggleTheme: () => Promise<void>                // Next theme (async)
  togglePrevTheme: () => Promise<void>            // Previous theme (async)
  
  // Theme information
  isDark: boolean                                 // Is dark theme
  availableThemes: readonly ThemeName[]           // All available themes
  
  // Automatic mode
  autoTheme: {
    config: IAutoThemeConfig                      // Current configuration
    setConfig: (config: IAutoThemeConfig) => void // Change configuration
    toggle: () => void                            // Enable/Disable auto mode
  }
}
```

### useThemeColors()

Auto-generated hook for accessing theme colors

> **Important:** Do not change manually

```typescript
interface IThemeColors {
  // Core colors
  primaryColor: string              // --primary-color
  onPrimaryColor: string            // --on-primary-color
  surfaceColor: string              // --surface-color
  onSurfaceColor: string            // --on-surface-color
  // ...
  
  // Neutral colors (from mixins)
  neutralColor50: string            // --neutral-color-50
  neutralColor100: string           // --neutral-color-100
  // ... up to neutralColor900

  // ... add others
}

// Two modes available:
const colors = useThemeColors()             // Default: computed RGB values
const colorsCSS = useThemeColors('css')    // CSS variables
const colorsCSS = useThemeColorsCSS()     // Alias for CSS mode
```

### Color Modes

**Computed Mode (default):**
```tsx
const colors = useThemeColors()
// Returns: { primaryColor: 'rgb(15, 131, 100)', ... }
// Use when you need actual color values for calculations
```

**CSS Mode:**
```tsx
const colors = useThemeColors('css')
// or
const colors = useThemeColorsCSS()
// Returns: { primaryColor: 'var(--primary-color)', ... }
```

---

## Auto-generated Utilities

### How Auto-generation Works

1. **SCSS File Scanning** in `src/app/styles/themes/`
2. **SCSS to CSS Compilation** with full import and mixin resolution
3. **CSS Variable Extraction** from compiled CSS
4. **TypeScript Generation** of types and hooks
5. **Automatic Formatting** through ESLint

### Auto-generation Commands

```bash
# Manual generation
yarn run theme:generate

# Automatic generation during development
yarn dev        # generation + start dev server

# Automatic generation during build  
yarn build      # generation + build project
```

### What Gets Generated

```typescript
// src/shared/lib/hooks/theme-utilities/theme-colors.types.ts
export interface IThemeColors {
  /** CSS variable: --primary-color */
  primaryColor: string
  /** CSS variable: --neutral-color-50 */
  neutralColor50: string
  /** CSS variable: --neutral-color-50-opacity-80 */
  neutralColor50Opacity80: string
  // ... all CSS variables from all themes
}

// src/shared/lib/hooks/theme-utilities/theme-colors.hooks.ts  
export const useThemeColors = (): IThemeColors => {
  return {
    primaryColor: getCSSVar('--primary-color'),
    neutralColor50: getCSSVar('--neutral-color-50'),
    // ... automatically synchronized with SCSS
  }
}
```

---

## Advanced Features

### 1. Lazy Loading Themes

Themes are automatically loaded on demand:

```typescript
// When first switching to 'solarized':
await setTheme('solarized')

// 1. Loads solarized.scss
// 2. Applies theme
// 3. Saves to cache
// 4. Later switches are instant
```

**Loading Configuration:**
```typescript
// src/app/config/theme/constants/theme-loader.constant.ts
export const THEME_MODULES = {
  dark: {
    loader: () => import('@/app/styles/themes/dark.scss'),
    preload: true,  // Preloaded at app start
  },
  solarized: {
    loader: () => import('@/app/styles/themes/solarized.scss'),
    preload: false, // Loaded only when used
  },
}
```

### 3. Automatic Time-based Switching

```tsx
const { autoTheme } = useTheme()

// Basic configuration
autoTheme.setConfig({
  enabled: true,
  lightStart: '06:00',     // Light theme from 6 AM
  darkStart: '18:00',      // Dark theme from 6 PM  
  lightTheme: 'light',     // Which light theme to use
  darkTheme: 'dark',       // Which dark theme to use
})

// Possible to add сustom configurations for different modes:
const PRESET_CONFIGS = {
  earlyBird: {
    lightStart: '05:00',
    darkStart: '20:00',
  },
  nightOwl: {
    lightStart: '08:00',
    darkStart: '22:00', 
  },
  developer: {
    lightTheme: 'light',
    darkTheme: 'solarized',
  },
}

// Apply preset
autoTheme.setConfig({
  ...autoTheme.config,
  ...PRESET_CONFIGS.developer,
  enabled: true,
})
```

> **Important:** Automatic switching works only when `'system'` theme is selected!

### 4. Control via utilities

```tsx
import { 
  getAllThemes, 
  getThemeConfig, 
  isValidTheme,
  loadTheme,
  preloadThemes,
} from '@/shared/lib/utils'

// Get all themes
const themes = getAllThemes()
// [{ name: 'light', displayName: 'Light', isDark: false, ... }, ...]

// Get specific theme configuration
const darkConfig = getThemeConfig('dark')
// { name: 'dark', displayName: 'Dark', isDark: true, order: 2 }

// Validate theme
if (isValidTheme(userInput)) {
  await setTheme(userInput)
}

// Preload themes
await preloadThemes(['solarized', 'dracula']) // load in advance

// Manual theme loading
const loaded = await loadTheme('solarized')

```

---

## Creating New Themes

### 1. Adding Theme

```typescript
// 1. Update types
// src/app/config/theme/types/theme.types.ts
export type ThemeName = 'solarized' | 'dracula' | 'system' | 'light' | 'dark' | 'nord' // <- add
```

```typescript
// 2. Add to configuration
// src/app/config/theme/constants/theme.constant.ts
export const THEME_CONFIG = {
  // ... existing themes
  nord: {
    name: 'nord',
    displayName: 'Nord',
    isDark: true,
    description: 'Minimal arctic theme',
    order: 5,
  },
}
```

```scss
// 3. Create SCSS file
// src/app/styles/themes/nord.scss
[data-theme='nord'] {
  --primary-color: #5e81ac
  --on-primary-color: #eceff4
  --surface-color: #3b4252
  --on-surface-color: #eceff4
  
  @include generate-color-vars($neutral-colors, 'neutral-color-')
}
```

```typescript
// 4. Add to loader (optional) (lazy loading)
// src/app/config/theme/constants/theme-loader.constant.ts
export const THEME_MODULES = {
  // ...
  nord: {
    loader: () => import('@/app/styles/themes/nord.scss'),
    preload: false, // Or true for preloading
  },
}
```

```bash
# 5. Regenerate utilities
yarn run theme:generate
```

New theme is available in all components

---

## Theme System Cleanup

Complete removal of the theme system from the project

### Overview

This cleanup system allows you to completely remove the built-in theming system when you want to:
- Use a different theming solution
- Simplify the project by removing theming capabilities
- Start with a custom theming approach from scratch

### Quick Start

**Cross-platform script:**

```bash
# Remove theme system
yarn tsx scripts/theme/cleanup/cleanup-theme-system.script.ts

# Preview what would be removed (Windows only)
yarn tsx scripts/theme/cleanup/cleanup-theme-system.script.ts --preview

# Show help
yarn tsx scripts/theme/cleanup/cleanup-theme-system.script.ts --help
```

### What Gets Removed Automatically

The cleanup scripts will remove these files and directories:

**Configuration & Providers:**
- `src/app/config/theme/` - All theme configuration files
- `src/app/contexts/theme/` - React theme contexts
- `src/app/providers/theme/` - Theme provider components

**Utilities & Hooks:**
- `src/shared/lib/utils/theme/` - Theme utility functions
- `src/shared/lib/hooks/theme/` - Theme-related React hooks
- `src/shared/lib/hooks/theme-utilities/` - Auto-generated theme utilities

**Components & Examples:**
- `src/shared/components/theme-example/` - Demo component showing theme usage

**Styles & Scripts:**
- `src/app/styles/themes/dark.scss` - Dark theme styles
- `src/app/styles/themes/solarized.scss` - Solarized theme styles
- `src/app/styles/themes/dracula.scss` - Dracula theme styles
- `scripts/theme/` - All theme generation and cleanup scripts

### Manual Steps Required

After running the cleanup script, you must manually update these files:

**1. Update `package.json`:**
```json
{
  "scripts": {
    // Remove this line:
    "theme:generate": "tsx scripts/theme/generate-theme-utilities.script.ts && yarn run eslint:fix src/shared/lib/hooks/theme-utilities",
    
    // Update these lines (remove theme:generate part):
    "dev": "vite --mode development",                    // was: "yarn run theme:generate && vite --mode development"
    "dev:prod": "vite --mode production",                // was: "yarn run theme:generate && vite --mode production"
    "build": "vite build --mode production"              // was: "yarn run theme:generate && vite build --mode production"
  }
}
```

**2. Update `src/main.tsx`:**
```tsx
// Remove this import:
// import { ThemeProvider } from '@/app/providers/theme'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary fallback={<div>[SET_HERE_FALLBACK]</div>}>
      {/* Remove ThemeProvider wrapper: */}
      <I18nProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </I18nProvider>
    </ErrorBoundary>
  </React.StrictMode>
)
```

**3. Update `src/app/styles/index.scss`:**
```scss
@use './fonts/fonts';

/* base */
@use './base/base';
@use './base/reset';

/* Remove theme imports: */
/* @use './themes/light'; */

/* variables */
@use './variables/spacing';
@use './variables/typography';

/* variables (components) */
@use './variables/components/button';
@use './variables/components/sidebar';
```

**4. Update Export Files:**

`src/shared/lib/hooks/index.ts`:
```typescript
// Remove these exports:
// export * from './theme'
// export * from './theme-utilities'

export * from './i18n'
// ... other exports
```

`src/shared/components/index.ts`:
```typescript
export * from './language-switcher'

// Remove this export:
// export * from './theme-example'

export * from './button'
```

**5. Update Local Storage Enum:**

`src/shared/model/enums/local-storage/local-storage.enum.ts`:
```typescript
export const enum LOCAL_STORAGE_KEYS {
  AUTH = 'auth-store',
  
  // Remove these entries:
  // THEME_AUTO_MODE = 'theme-auto-mode',
  // THEME = 'theme',
}
```
