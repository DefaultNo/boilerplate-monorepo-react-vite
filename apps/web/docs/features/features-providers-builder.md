# Providers Builder

System for managing providers

---

## Contents

- [**Overview**](#overview) - System architecture and benefits
- [**Quick Start**](#quick-start) - Basic usage examples
- [**API Reference**](#api-reference) - Components, utilities
- [**Provider Order**](#provider-order) - Provider hierarchy management
- [**Environment-Specific Configuration**](#environment-specific-configuration) - Different configurations for each env
- [**Standard Providers**](#standard-providers) - Default included providers
- [**Usage Examples**](#usage-examples) - Examples

---

## Overview

Composition to build provider trees

---

## Quick Start

### Basic Usage

```tsx
import React from 'react'
import { ProvidersTree } from '@/app/providers/builder'
import { App } from './App'

ReactDOM.render(
  <ProvidersTree>
    <App />
  </ProvidersTree>,
  document.getElementById('root')
)
```

### Extending Base Providers

```tsx
// Add new providers to base configuration
export const PROVIDERS_DEFINITIONS: Array<IProviderDefinition> = [
  // ... existing providers
  createProviderDefinition(MyCustomProvider, {
    config: 'base-config'
  }, 'my-custom', 5),
]

// Development will include the new provider
// Staging will include the new provider
// Production will include the new provider
```

### Adding Custom Providers

```tsx
import { createProviderDefinition, ProvidersTree } from '@/app/providers/builder'
import { MyCustomProvider } from './providers/my-custom-provider'

const customProviders = [
  createProviderDefinition(
    MyCustomProvider,
    { apiKey: 'your-api-key' },
    'custom-provider',
    5
  )
]

<ProvidersTree additionalProviders={customProviders}>
  <App />
</ProvidersTree>
```

### Custom Configuration

```tsx
const customConfig = [
  createProviderDefinition(ThemeProvider, { defaultTheme: 'dark' }, 'theme', 1),
  createProviderDefinition(I18nProvider, {}, 'i18n', 2),
]

<ProvidersTree customProviders={customConfig}>
  <App />
</ProvidersTree>
```

---

## API Reference

### Components

#### ProvidersTree

Main component for creating provider trees.

```tsx
interface IProvidersTreeProps {
  children: ReactNode
  additionalProviders?: IProviderDefinition[]
  customProviders?: IProviderDefinition[]
}
```

**Props:**
- `children` - React children to wrap with providers
- `additionalProviders` - Additional providers to add to default ones
- `customProviders` - Complete custom provider configuration (replaces defaults)

### Utilities

### createProviderDefinition()

Creates a typed provider definition.

```tsx
const providerDef = createProviderDefinition(
  Component,     // React provider component
  props,         // Provider props (without children)
  'provider-id', // Unique ID for debugging
  1              // Order in hierarchy (lower = higher)
)
```

**Parameters:**
- `component` - React component to use as provider
- `props` - Props to pass to the provider
- `id` - Unique identifier for debugging
- `order` - Order in provider hierarchy (lower numbers render first)

---

### createProviderFactory()

Creates a factory for creating definitions of a specific provider.

```tsx
const createThemeProvider = createProviderFactory(ThemeProvider)
const themeProviderDef = createThemeProvider(
  { defaultTheme: 'light' }, 
  'theme', 
  1
)
```

---

## Provider Order

Providers are sorted by the `order` field (lower = higher in hierarchy):

```tsx
// Resulting hierarchy:
// <ErrorBoundary> (order: 1)
//   <ThemeProvider> (order: 2)
//     <I18nProvider> (order: 3)
//       <BrowserRouter> (order: 4)
//         <App />

const providers = [
  createProviderDefinition(ErrorBoundary, {...}, 'error', 1),
  createProviderDefinition(ThemeProvider, {...}, 'theme', 2),
  createProviderDefinition(I18nProvider, {...}, 'i18n', 3),
  createProviderDefinition(BrowserRouter, {...}, 'router', 4),
]
```

---

## Environment-Specific Configuration

The system supports different provider configurations for different environments:

#### Base Providers (`PROVIDERS_DEFINITIONS`)
```tsx
// Base providers that are always included
export const PROVIDERS_DEFINITIONS: Array<IProviderDefinition> = [
  createProviderDefinition(ErrorBoundary, {...}, 'error-boundary', 1),
  createProviderDefinition(ThemeProvider, {...}, 'theme', 2),
  createProviderDefinition(I18nProvider, {...}, 'i18n', 3),
  createProviderDefinition(BrowserRouter, {...}, 'router', 4),
]
```

#### Development Providers (`DEV_PROVIDERS_DEFINITIONS`)
```tsx
// Development-specific providers
export const DEV_PROVIDERS_DEFINITIONS: Array<IProviderDefinition> = [
  ...PROVIDERS_DEFINITIONS,
  // Add development-specific providers here
  // Example: React DevTools, debugging providers, etc.
]
```

#### Staging Providers (`STAGE_PROVIDERS_DEFINITIONS`)
```tsx
// Staging-specific providers
export const STAGE_PROVIDERS_DEFINITIONS: Array<IProviderDefinition> = [
  ...PROVIDERS_DEFINITIONS,
  // Add staging-specific providers here
  // Example: monitoring, etc.
]
```

#### Production Providers (`PROD_PROVIDERS_DEFINITIONS`)
```tsx
// Production-specific providers
export const PROD_PROVIDERS_DEFINITIONS: Array<IProviderDefinition> = [
  ...PROVIDERS_DEFINITIONS,
  // Add production-specific providers here
  // Example: analytics, monitoring, etc.
]
```

### Automatic Environment Detection

The system automatically selects the appropriate provider configuration based on `import.meta.env.MODE`:

- `development` - `DEV_PROVIDERS_DEFINITIONS`
- `staging` -     `STAGE_PROVIDERS_DEFINITIONS`
- `production` -  `PROD_PROVIDERS_DEFINITIONS`

---

## Standard Providers

Project includes the following default providers:

1. **ErrorBoundary** (order: 1) -  Error catching
2. **ThemeProvider** (order: 2) -  Theme management
3. **I18nProvider** (order: 3) -   Internationalization
4. **BrowserRouter** (order: 4) -  App Routing

---

## Usage Examples

### Adding Redux Provider

```tsx
import { Provider as ReduxProvider } from 'react-redux'
import { store } from './store'

const reduxProviderDef = createProviderDefinition(
  ReduxProvider,
  { store },
  'redux',
  3 // Between ThemeProvider and I18nProvider
)

<ProvidersTree additionalProviders={[reduxProviderDef]}>
  <App />
</ProvidersTree>
```

### Creating Conditional Providers

```tsx
const conditionalProviders = []

if (import.meta.env.DEV) {
  conditionalProviders.push(
    createProviderDefinition(DevToolsProvider, {}, 'devtools', 10)
  )
}

<ProvidersTree additionalProviders={conditionalProviders}>
  <App />
</ProvidersTree>
```

### Typed Custom Provider

```tsx
interface IMyProviderProps {
  children: ReactNode
  config: MyConfig
  onError?: (error: Error) => void
}

const MyProvider: FC<IMyProviderProps> = ({ children, config, onError }) => {
  // Implementation
}

// Full typing will be preserved
const myProviderDef = createProviderDefinition(
  MyProvider,
  { 
    config: myConfig, 
    onError: handleError 
  },
  'my-provider',
  5
)
```

### Multiple Provider Configuration

```tsx
const complexProviders = [
  createProviderDefinition(ErrorBoundary, {}, 'error', 1),
  createProviderDefinition(ThemeProvider, { defaultTheme: 'dark' }, 'theme', 2),
  createProviderDefinition(ReduxProvider, { store }, 'redux', 3),
  createProviderDefinition(I18nProvider, {}, 'i18n', 4),
  createProviderDefinition(BrowserRouter, {}, 'router', 5),
  createProviderDefinition(QueryClientProvider, { client }, 'query', 6),
]

<ProvidersTree customProviders={complexProviders}>
  <App />
</ProvidersTree>
```

